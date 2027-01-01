"""Exercise the development purchase flow with fictional checkout details."""
import os
import re
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

ROOT = "http://127.0.0.1:3055"
COURSE = "/courses/arduino-basics-smart-street-light/"
DIGITAL = "/courses/coding-for-kids-with-python/"
HARDWARE = "/courses/rgb-led-and-pwm-mood-lamp/"
KIT = "/kits/arduino-starter-kit/"
CAPTURES = os.environ.get("CHECKOUT_CAPTURES")
expect.set_options(timeout=25000)


def verify(page, width):
    page.goto(ROOT + "/cart/")
    calls = []
    page.on("request", lambda request: calls.append(request.url) if request.method == "POST" and "/api/" in request.url else None)

    def button(name):
        return page.get_by_role("button", name=name, exact=True)

    def link(name):
        return page.get_by_role("link", name=name, exact=True)

    def shot(label):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, label)
        if CAPTURES and width in (390, 1440):
            page.evaluate("document.fonts.ready")
            page.evaluate("window.scrollTo(0,0)")
            page.screenshot(path=Path(CAPTURES, f"{label}-{width}.png"), full_page=True)

    def cart_items():
        return page.get_by_role("list", name="Cart items")

    def coupon(code, message):
        page.get_by_label("Coupon code").fill(code)
        button("Apply").click()
        expect(page.get_by_role("status").filter(has_text=message)).to_be_visible()

    expect(page.get_by_role("heading", name="Your cart is empty", exact=True)).to_be_visible()
    shot("empty-cart")
    page.goto(ROOT + COURSE)
    purchase = page.get_by_label("Course purchase preview")
    expect(purchase.get_by_role("heading", name="12 months of course access")).to_be_visible()
    expect(purchase.get_by_text("Hardware Optional", exact=True)).to_be_visible()
    expect(purchase.get_by_role("radio", name="No kit", exact=True)).to_be_checked()
    purchase.get_by_role("radio", name=re.compile("Arduino Starter Kit")).check()
    expect(purchase.get_by_text("Sample bundle discount", exact=True)).to_be_visible()
    shot("course-purchase")
    button("Add selection to cart").click()
    expect(button("Add selection to cart")).to_be_disabled()
    link("View cart").click()
    expect(cart_items().get_by_role("listitem")).to_have_count(2)
    expect(cart_items().get_by_text("Digital course · 12 months", exact=True)).to_be_visible()
    expect(cart_items().get_by_text("Physical STEM kit", exact=True)).to_be_visible()
    increase = page.get_by_role("button", name=re.compile("Increase quantity for .* Starter Kit"))
    increase.click()
    expect(cart_items().get_by_label("Quantity", exact=True)).to_have_text("2")
    coupon("PENDING10", "inactive")
    coupon("EXPIRED10", "expired")
    coupon("UNKNOWN", "not recognised")
    coupon("STEM10", "Coupon applied")
    expect(page.get_by_text("Coupon · STEM10", exact=True)).to_be_visible()
    page.reload()
    expect(cart_items().get_by_label("Quantity", exact=True)).to_have_text("2")
    expect(page.get_by_text("Coupon · STEM10", exact=True)).to_be_visible()
    shot("combined-cart")

    link("Proceed to checkout").click()
    expect(page.get_by_role("heading", name="Continue with a personal account")).to_be_visible()
    expect(page.get_by_label("Delivery address", exact=True)).to_have_count(0)
    expect(page.get_by_role("button", name="Review payment handoff")).to_have_count(0)
    if width in (390, 320):
        link("Create a personal account").click()
        expect(page).to_have_url(re.compile(r"/register/\?returnTo=%2Fcheckout%2F"))
        button("Continue with sample registration").click()
    else:
        link("Sign in to continue").click()
        expect(page).to_have_url(re.compile(r"/login/\?returnTo=%2Fcheckout%2F"))
        page.get_by_role("tab", name="School Account").click()
        expect(link("School purchase assistance")).to_have_attribute("href", "/for-schools/#school-enquiry")
        page.get_by_role("tab", name="Personal Account").click()
        button("Use sample personal account").click()
    expect(page).to_have_url(ROOT + "/checkout/")
    expect(page.get_by_role("heading", name="Learner account", exact=True)).to_be_visible()
    expect(cart_items().get_by_label("Quantity", exact=True)).to_have_text("2")
    button("Review payment handoff").click()
    expect(page.get_by_label("Billing name", exact=True)).to_be_focused()
    expect(page.get_by_text("Enter a billing name.", exact=True)).to_be_visible()
    button("Fill sample details").click()
    page.get_by_label("Delivery PIN code").fill("999999")
    expect(page.get_by_text("Delivery is unavailable for this sample PIN code.", exact=True)).to_be_visible()
    button("Review payment handoff").click()
    expect(page.get_by_label("Delivery PIN code")).to_be_focused()
    page.get_by_label("Delivery PIN code").fill("201206")
    page.get_by_role("radio", name=re.compile("Express delivery")).check()
    expect(page.get_by_text("Final payable (preview)", exact=True)).to_be_visible()
    shot("combined-checkout")
    button("Review payment handoff").click()
    expect(page.get_by_role("heading", name="Payment handoff preview ready")).to_be_visible()
    assert page.evaluate("!localStorage.getItem('stembotica-preview-orders-v1')")
    assert "Sample Recipient" not in page.evaluate("JSON.stringify(localStorage)")
    assert "Sample Payer" not in page.evaluate("JSON.stringify(localStorage)")
    expect(cart_items().get_by_role("listitem")).to_have_count(2)

    link("Back to cart").click()
    scenario = page.get_by_label("Preview scenario")
    scenario.select_option("price")
    expect(page.get_by_text("Review updated prices", exact=True)).to_be_visible()
    expect(link("Proceed to checkout")).to_have_count(0)
    button("Accept updated prices").click()
    expect(link("Proceed to checkout")).to_be_visible()
    scenario.select_option("stock")
    expect(page.get_by_text("Out of stock. Remove this kit to continue.", exact=True)).to_be_visible()
    shot("stock-change")
    scenario.select_option("standard")
    button("Accept updated prices").click()
    scenario.select_option("active")
    expect(page.get_by_text("Already enrolled. Remove this course to continue.", exact=True)).to_be_visible()
    scenario.select_option("expired")
    expect(link("Get renewal assistance")).to_be_visible()
    page.get_by_role("button", name=re.compile("Remove Smart Street Light")).click()
    expect(cart_items().get_by_role("listitem")).to_have_count(1)
    coupon("KIT100", "Coupon applied")
    page.goto(ROOT + KIT)
    expect(page.get_by_role("button", name="Add kit to cart", exact=True)).to_be_disabled()
    page.goto(ROOT + COURSE)
    expect(page.get_by_role("link", name="Get renewal assistance")).to_be_visible()
    expect(page.get_by_role("button", name="Add selection to cart")).to_have_count(0)
    page.goto(ROOT + "/checkout/")
    expect(page.get_by_label("Delivery address", exact=True)).to_be_visible()
    expect(cart_items().get_by_text("Digital course", exact=True)).to_have_count(0)
    button("Fill sample details").click()
    shot("kit-checkout")
    page.get_by_role("button", name=re.compile("Remove STEMBotica Arduino Starter Kit")).click()
    expect(page.get_by_role("heading", name="Your cart is empty", exact=True)).to_be_visible()

    page.goto(ROOT + KIT)
    button("Add kit to cart").click()
    expect(button("Add kit to cart")).to_be_disabled()
    page.goto(ROOT + "/cart/")
    expect(cart_items().get_by_role("listitem")).to_have_count(1)
    page.get_by_role("button", name=re.compile("Remove STEMBotica Arduino Starter Kit")).click()
    scenario.select_option("standard")
    page.goto(ROOT + HARDWARE)
    expect(page.get_by_label("Course purchase preview").get_by_text("Hardware Required", exact=True)).to_be_visible()
    expect(page.get_by_role("radio", name="No kit", exact=True)).to_be_checked()
    page.goto(ROOT + DIGITAL)
    expect(page.get_by_label("Course purchase preview").get_by_text("No Hardware Needed", exact=True)).to_be_visible()
    button("Add selection to cart").click()
    page.goto(ROOT + "/checkout/")
    expect(cart_items().get_by_role("listitem")).to_have_count(1)
    expect(page.get_by_label("Delivery address", exact=True)).to_have_count(0)
    expect(page.get_by_role("group", name="Shipping options")).to_have_count(0)
    expect(page.get_by_text("No shipping needed", exact=True)).to_be_visible()
    expect(page.get_by_text("This coupon does not apply to the current items.", exact=True)).to_be_visible()
    button("Fill sample details").click()
    button("Review payment handoff").click()
    expect(page.get_by_role("heading", name="Payment handoff preview ready")).to_be_visible()
    shot("course-checkout")
    assert not calls, calls
    print("Checkout preview passed", width, flush=True)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in map(int, os.environ.get("CHECKOUT_WIDTHS", "320,390,768,1024,1440").split(",")):
        page = browser.new_page(viewport={"width": width, "height": 960}, accept_downloads=True)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        verify(page, width)
        assert not errors, errors
        page.close()
