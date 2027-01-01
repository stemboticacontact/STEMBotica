"""Exercise development-only commerce, reporting and staff controls."""
import csv
import io
import os
import re
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

ROOT = "http://127.0.0.1:3055/dashboard/"
CAPTURES = os.environ.get("OPERATIONS_CAPTURES")
expect.set_options(timeout=25000)


def verify(page, role, width):
    owner = role == "super-admin"
    root = ROOT + role + "/"
    page.goto(root + "?view=inventory")

    def button(name):
        return page.get_by_role("button", name=name, exact=True)

    def title(name):
        expect(page.get_by_role("heading", name=name, exact=True, level=1)).to_be_visible()

    def nav(name):
        if width < 1024:
            menu = button("Menu")
            if menu.get_attribute("aria-expanded") == "false":
                menu.click()
        page.get_by_role("navigation", name="Administration").get_by_role("link", name=name, exact=True).click()
        title(name)

    def shot(name):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        if CAPTURES and width in (390, 1440):
            page.evaluate("document.fonts.ready")
            page.evaluate("scrollTo(0,0)")
            page.screenshot(path=Path(CAPTURES, f"{role}-{name}-{width}.png"), full_page=True)

    title("Inventory")
    shot("inventory")
    page.get_by_label("Availability").select_option("Low stock")
    expect(page.get_by_text("KIT-DEMO-001", exact=False)).to_be_visible()
    page.get_by_label("Search inventory").fill("KIT-DEMO-001")
    button("Adjust stock").click()
    page.get_by_label("Unit adjustment").fill("-9")
    page.get_by_label("Reason", exact=True).fill("Sample count correction")
    button("Confirm adjustment").click()
    expect(page.get_by_text("keeps stock at zero", exact=False)).to_be_visible()
    page.get_by_label("Unit adjustment").fill("-2")
    button("Confirm adjustment").click()
    expect(page.get_by_text("1 available", exact=False)).to_be_visible()
    page.get_by_text("Contents and inventory history").click()
    expect(page.get_by_text("Sample count correction", exact=False)).to_be_visible()
    if width in (390, 1440):
        button("Create product").click()
        page.get_by_label("Product name").fill("Sample Mini Lab")
        page.get_by_label("SKU").fill("DEMO-MINI-001")
        page.get_by_label("Product description").fill("Fictional kit listing.")
        button("Add component").click()
        page.get_by_label("Component 1", exact=True).fill("Sample LED")
        page.get_by_label("Quantity 1").fill("2")
        button("Save preview product").click()
        page.get_by_label("Availability").select_option("")
        page.get_by_label("Search inventory").fill("DEMO-MINI-001")
        expect(page.get_by_role("heading", name="Sample Mini Lab")).to_be_visible()
        button("Archive product").click()
        page.get_by_label("Reason", exact=True).fill("Sample listing retired")
        button("Confirm archive").click()
        expect(page.get_by_role("strong").filter(has_text="Archived")).to_be_visible()

    nav("Orders")
    shot("orders")
    page.get_by_label("Order type").select_option("Institutional")
    expect(page.get_by_role("button", name=re.compile("ORDER-DEMO-004"))).to_be_visible()
    page.get_by_label("Order type").select_option("Bundle")
    page.get_by_role("button", name=re.compile("ORDER-DEMO-003")).click()
    expect(page.get_by_text("Course activation · Active", exact=True)).to_be_visible()
    expect(page.get_by_text("Kit delivery · Dispatched", exact=True)).to_be_visible()
    button("Record sample delivery").click()
    button("Confirm preview delivery update").click()
    expect(page.get_by_text("Kit delivery · Delivered", exact=True)).to_be_visible()
    expect(page.get_by_text("Course activation · Active", exact=True)).to_be_visible()
    if owner:
        button("Request refund").click()
        page.get_by_label("Amount (INR)").fill("99.90")
        page.get_by_label("Reason", exact=True).fill("Fictional partial refund reason")
        button("Confirm preview request").click()
        expect(page.get_by_text("Partial request", exact=False)).to_be_visible()
        button("Request refund").click()
        page.get_by_label("Refund type").select_option("Full")
        page.get_by_label("Reason", exact=True).fill("Fictional remaining balance request")
        button("Confirm preview request").click()
        expect(button("Request refund")).to_be_disabled()
        expect(page.get_by_text("Successful · PAY-DEMO-003", exact=True)).to_be_visible()
    else:
        expect(button("Request refund")).to_have_count(0)
    if width in (390, 1440):
        button("Preview invoice").click()
        with page.expect_download() as invoice:
            button("Download sample invoice").click()
        assert "SAMPLE INVOICE" in invoice.value.path().read_text()
        page.keyboard.press("Escape")
    nav("Payments")
    page.get_by_label("Payment status").select_option("Failed")
    expect(page.get_by_role("button", name=re.compile("PAY-DEMO-005"))).to_be_visible()
    page.get_by_label("Payment status").select_option("Refunded")
    expect(page.get_by_role("button", name=re.compile("PAY-DEMO-006"))).to_be_visible()
    page.get_by_role("button", name=re.compile("PAY-DEMO-006")).click()
    button("Review reconciliation").click()
    button("Confirm preview reconciliation").click()
    expect(page.get_by_text("Reconciled in preview", exact=True)).to_be_visible()
    shot("payments")

    if owner:
        nav("Pricing and Discounts")
        page.get_by_label("Price item").select_option("course/course-arduino-ldr")
        page.get_by_label("Preview price (INR)").fill("799.95")
        button("Save preview price").click()
        expect(page.get_by_text("Current preview price ₹799.95", exact=True)).to_be_visible()
        button("Add promotion").click()
        page.get_by_label("Promotional code").fill("LAB-10")
        page.get_by_label("Discount percentage").fill("10")
        page.get_by_label("Customer eligibility").select_option("Personal customers")
        button("Save preview discount").click()
        button("Check offer").click()
        expect(page.get_by_text("₹1,800.00 preview total", exact=False)).to_be_visible()
        page.get_by_label("Sample buyer").select_option("Schools")
        expect(page.get_by_text("does not meet the offer", exact=False)).to_be_visible()
        page.keyboard.press("Escape")
        button("Add school arrangement").click()
        page.get_by_label("Eligible school").select_option("willow")
        page.get_by_label("Per-student price (INR)").fill("450")
        page.get_by_label("Minimum seats").fill("12")
        button("Save preview discount").click()
        expect(page.get_by_text("Minimum 12 seats", exact=False)).to_be_visible()
        shot("pricing")
        nav("Platform Settings")
        expect(page.get_by_text("12 months", exact=True)).to_be_visible()
        page.get_by_label("Organisation name").fill("STEMBotica Sample")
        page.get_by_role("checkbox", name="Mark payment integration for review").check()
        button("Save preview settings").click()
        expect(page.get_by_role("status").filter(has_text="Preview settings saved")).to_be_visible()
        shot("settings")

    nav("Reports")
    for report in ("Course completion", "Schools", "Certificates", "Sales", "Payments", "Kit inventory", "Enrolments"):
        page.get_by_label("Report type").select_option(report)
        expect(page.get_by_role("table")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.get_by_label("From date").fill("2099-01-01")
    expect(button("Export Excel-compatible CSV")).to_be_disabled()
    page.get_by_label("From date").clear()
    page.get_by_label("Report type").select_option("Payments")
    shot("reports")
    with page.expect_download() as download:
        button("Export Excel-compatible CSV").click()
    data = list(csv.DictReader(io.StringIO(download.value.path().read_text(encoding="utf-8-sig"))))
    assert any(row["State"] == "Refunded" and row["Reconciled"] == "Yes" for row in data)

    nav("Activity Log")
    expect(page.get_by_role("list").get_by_text("Stock adjusted", exact=True)).to_be_visible()
    expect(page.get_by_role("list").get_by_text("Report exported", exact=True)).to_be_visible()
    if owner:
        page.get_by_label("Action", exact=True).select_option("Refund requested")
        expect(page.get_by_text("2 preview events", exact=True)).to_be_visible()
        page.get_by_label("Action", exact=True).select_option("")
    shot("activity")

    if owner:
        nav("Staff and Permissions")
        shot("staff")
        button("Manage Platform Admin").click()
        page.get_by_role("checkbox", name="Pricing", exact=True).check()
        page.get_by_role("checkbox", name="Refunds", exact=True).check()
        page.get_by_role("checkbox", name="Publishing", exact=True).uncheck()
        page.get_by_role("checkbox", name="Reporting", exact=True).uncheck()
        page.get_by_role("checkbox", name="Account management", exact=True).uncheck()
        button("Save staff preview").click()
        page.get_by_role("link", name="Preview Platform Admin", exact=True).click()
        title("Administration Dashboard")
        nav("Pricing and Discounts")
        nav("Orders")
        page.get_by_role("button", name=re.compile("ORDER-DEMO-001")).click()
        expect(button("Request refund")).to_be_enabled()
        page.goto(ROOT + "platform-admin/?view=settings")
        expect(page.get_by_text("does not have permission", exact=False)).to_be_visible()
        page.goto(ROOT + "platform-admin/?view=reports")
        expect(page.get_by_text("does not have permission", exact=False)).to_be_visible()
        page.goto(ROOT + "platform-admin/?view=courses&course=course-coding-python")
        expect(button("Submit for review")).to_be_disabled()
        page.goto(ROOT + "platform-admin/?view=students")
        button("Create student").click()
        expect(page.get_by_text("Account management permission is required", exact=False)).to_be_visible()
        assert not page.get_by_role("dialog").count()
        page.goto(root + "?view=staff")
        button("Manage Platform Admin").click()
        page.get_by_label("Account status", exact=True).select_option("Suspended")
        button("Save staff preview").click()
        page.get_by_role("link", name="Preview Platform Admin", exact=True).click()
        title("Platform Admin preview unavailable")
    else:
        nav("Support")
        expect(page.get_by_role("link", name="stembotica@gmail.com")).to_have_attribute("href", "mailto:stembotica@gmail.com")
        page.get_by_label("Support workflow").select_option("Certificate correction")
        page.get_by_label("Sample reason").fill("Sample name correction for preview")
        button("Open Contact draft").click()
        expect(page.locator('textarea[name="Message"]')).to_have_value(re.compile("Certificate correction"))
        assert "Sample" not in page.url and page.url.endswith("#enquiry")
        for view in ("pricing", "settings", "staff"):
            page.goto(root + "?view=" + view)
            expect(page.get_by_text("does not have permission", exact=False)).to_be_visible()
    print("Platform operations passed", role, width, flush=True)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in map(int, os.environ.get("OPERATIONS_WIDTHS", "320,390,768,1024,1440").split(",")):
        for role in os.environ.get("OPERATIONS_ROLES", "super-admin,platform-admin").split(","):
            page = browser.new_page(viewport={"width": width, "height": 940}, accept_downloads=True)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            verify(page, role, width)
            assert not errors, errors
            page.close()
