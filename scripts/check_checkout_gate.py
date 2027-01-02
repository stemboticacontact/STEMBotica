"""Confirm static Pages neither activates preview commerce nor accepts account state."""
import os
import sys
from playwright.sync_api import expect, sync_playwright

BASE = sys.argv[1].rstrip("/") + "/"
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in (390, 1440):
        page = browser.new_page(viewport={"width": width, "height": 850})
        page.add_init_script("""
          sessionStorage.setItem("stembotica-demo-account", "student");
          sessionStorage.setItem("stembotica.checkout.sample-account", "personal");
          localStorage.setItem("stembotica_learn_cart_v1", JSON.stringify([{
            id: "course-arduino-ldr", slug: "arduino-basics-smart-street-light",
            itemType: "course", purchaseMode: "course-only", quantity: 1, unitPrice: 999
          }]));
        """)
        for route in ("cart/", "checkout/", "checkout/?preview=true"):
            response = page.goto(BASE + route)
            assert response.ok
            expect(page.get_by_text("Online orders are closed.", exact=False)).to_be_visible()
            expect(page.get_by_role("button", name="Review payment handoff")).to_have_count(0)
            expect(page.get_by_role("link", name="Proceed to checkout")).to_have_count(0)
        page.goto(BASE + "login/?returnTo=%2Fcheckout%2F")
        expect(page.get_by_role("button", name="Sign in", exact=True)).to_be_disabled()
        expect(page.get_by_role("button", name="Use sample personal account")).to_have_count(0)
        page.goto(BASE + "courses/arduino-basics-smart-street-light/")
        expect(page.get_by_role("link", name="Enquire about this course", exact=False)).to_be_visible()
        expect(page.get_by_role("button", name="Add selection to cart")).to_have_count(0)
        page.goto(BASE + "kits/arduino-starter-kit/")
        expect(page.get_by_role("link", name="Enquire about this kit", exact=False)).to_be_visible()
        expect(page.get_by_role("button", name="Add kit to cart")).to_have_count(0)
        print("Public commerce gate passed", width, flush=True)
        page.close()
