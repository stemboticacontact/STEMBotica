"""End-to-end development-only payment, order and renewal previews."""
import os
import re
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

ROOT = "http://127.0.0.1:3055"
CAPTURES = os.environ.get("ORDER_CAPTURES")
expect.set_options(timeout=22000)

def dashboard(scenario, view="My%20orders", record=""):
    return ROOT + f"/dashboard/student/?preview={scenario}&section={view}" + ("&view=" + record if record else "")

def verify(page, width):
    def button(name):
        return page.get_by_role("button", name=name, exact=True)
    def link(name):
        return page.get_by_role("link", name=name, exact=True)
    def capture(name):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, name)
        if CAPTURES and width in (390, 1440):
            page.evaluate("document.fonts.ready")
            page.evaluate("scrollTo(0,0)")
            page.screenshot(path=Path(CAPTURES, f"{name}-{width}.png"), full_page=True)
    def outcome(state):
        button("Fill sample details").click()
        button("Review payment handoff").click()
        page.get_by_label("Sample payment outcome", exact=True).select_option(state)
        button("Open sample payment result").click()
        expect(page).to_have_url(re.compile("/payment-result/"))
    page.goto(ROOT + "/payment-result/?reference=SB-PREVIEW-1041&payment=Successful")
    expect(page.get_by_role("heading", name="Payment result unavailable")).to_be_visible()

    page.goto(dashboard("school", record="SB-PREVIEW-1041"))
    expect(page.get_by_text("Willow Grove School")).to_be_visible()
    assert not page.get_by_role("heading", name="My Orders").count()
    if width < 1024:
        button("More").click()
        assert not link("My Orders").count()
        page.keyboard.press("Escape")
    else:
        assert not link("My Orders").count()
    page.goto(dashboard("new%20personal"))
    expect(page.get_by_role("heading", name="No orders yet")).to_be_visible()
    page.goto(dashboard("personal", "My%20courses"))
    if width < 1024:
        button("More").click()
    link("My Orders").click()
    expect(page.get_by_role("heading", name="My Orders", exact=True)).to_be_visible()
    capture("my-orders")
    if width in (390,1440):
        for i, stage in enumerate(("Order Confirmed", "Processing", "Shipped", "Out for Delivery", "Delivered"),1042):
            page.get_by_role("link", name=f"View order SB-PREVIEW-{i}",exact=True).click()
            expect(page.locator('[aria-current="step"]')).to_contain_text(stage)
            if stage == "Shipped":
                expect(link("Open courier website")).to_have_attribute("href", "https://www.indiapost.gov.in/")
                expect(page.get_by_text("India Post · SAMPLE-TRACK-1044",exact=True)).to_be_visible()
                capture("shipment")
                with page.expect_download() as dl:
                    button("Download sample receipt").click()
                data = dl.value.path().read_bytes()
                assert data.startswith(b"%PDF")
                if CAPTURES and width == 1440:
                    Path(CAPTURES, "sample-receipt.pdf").write_bytes(data)
                expect(link("Email order support")).to_have_attribute("href",re.compile("mailto:stembotica@gmail.com.*SB-PREVIEW-1044"))
            link("Back to My Orders").click()
    page.get_by_role("link",name="View order SB-PREVIEW-1041",exact=True).click()
    assert not page.get_by_role("heading",name="Shipment tracking").count()

    page.goto(ROOT + "/cart/")
    button("Load sample course and kit").click()
    link("Proceed to checkout").click()
    link("Sign in to continue").click()
    button("Use sample personal account").click()
    expect(page.get_by_role("heading", name="Learner account")).to_be_visible()
    for state, heading in (("Pending","Sample payment pending"),("Failed","Sample payment failed"),("Cancelled","Sample payment cancelled")):
        outcome(state)
        expect(page.get_by_role("heading", name=heading)).to_be_visible()
        assert not link("Start Learning").count()
        assert not page.get_by_role("heading",name="Shipment tracking").count()
        capture(state.lower())
        if state == "Pending":
            button("Check Payment Status").click()
            expect(page.get_by_role("status").filter(has_text="still pending")).to_be_visible()
            link("Return to Cart").click()
            link("Proceed to checkout").click()
        else:
            link("Retry Payment").click()
        expect(page.get_by_role("list", name="Cart items").get_by_role("listitem")).to_have_count(2)
    outcome("Successful")
    expect(page.get_by_role("heading", name="Sample order confirmed")).to_be_visible()
    expect(page.get_by_text("Course access is available independently",exact=False)).to_be_visible()
    expect(page.locator('[aria-current="step"]')).to_contain_text("Order Confirmed")
    capture("combined-confirmation")
    link("Start Learning").click()
    expect(page.locator("#lesson-title")).to_be_visible()

    if width in (390,1440):
        page.goto(ROOT + "/kits/arduino-starter-kit/")
        button("Add kit to cart").click()
        page.goto(ROOT + "/checkout/")
        outcome("Successful")
        expect(page.get_by_role("heading", name="Sample order confirmed")).to_be_visible()
        assert not link("Start Learning").count()
        capture("kit-confirmation")
        page.goto(ROOT + "/courses/coding-for-kids-with-python/")
        button("Add selection to cart").click()
        page.goto(ROOT + "/checkout/")
        outcome("Successful")
        expect(link("Start Learning")).to_be_visible()
        assert not page.get_by_role("heading",name="Shipment tracking").count()
        capture("course-confirmation")

    page.goto(dashboard("expiring%20soon", "My%20courses"))
    page.get_by_role("article").filter(has_text="Smart Street Light").get_by_role("button", name="Renew Access", exact=True).click()
    link("Review renewal checkout").click()
    expect(page.get_by_text("Renewing early adds 12 months",exact=False)).to_be_visible()
    capture("early-renewal")
    page.get_by_label("Sample payment outcome").select_option("Successful")
    button("Preview renewal result").click()
    expect(page.get_by_role("heading",name="Sample renewal confirmed")).to_be_visible()

    page.goto(dashboard("archived%20certificate", "My%20courses"))
    archived = page.get_by_role("article").filter(has_text="Build an RGB Mood Lamp")
    archived.get_by_role("button", name="Renew Access", exact=True).click()
    link("Review renewal checkout").click()
    expect(page.get_by_text("For an expired course",exact=False)).to_be_visible()
    capture("expired-renewal")
    page.get_by_label("Sample payment outcome").select_option("Successful")
    button("Preview renewal result").click()
    expect(page.get_by_role("heading",name="Sample renewal confirmed")).to_be_visible()
    page.goto(dashboard("archived%20certificate", "My%20courses"))
    expect(link("View Certificate")).to_be_visible()
    expect(link("Review Course")).to_be_visible()
    page.evaluate("sessionStorage.setItem('stembotica.preview.purchase-results-v1','invalid JSON')")
    page.goto(dashboard("personal"))
    expect(page.get_by_role("alert").filter(has_text="could not be read")).to_be_visible()
    expect(button("Try again")).to_be_visible()
    print("Post-purchase preview passed", width, flush=True)

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in map(int, os.environ.get("ORDER_WIDTHS", "320,390,768,1024,1440").split(",")):
        page = browser.new_page(viewport={"width":width,"height":940},accept_downloads=True)
        errors=[]
        page.on("pageerror",lambda error:errors.append(str(error)))
        verify(page,width)
        assert not errors,errors
        page.close()
