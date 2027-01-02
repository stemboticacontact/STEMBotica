"""Verify production excludes sample orders, results and renewals."""
import os
import sys
from playwright.sync_api import expect, sync_playwright

base = sys.argv[1].rstrip("/") + "/"
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in (390, 1440):
        page = browser.new_page(viewport={"width":width,"height":850})
        page.add_init_script("""
            sessionStorage.setItem("stembotica-demo-account","student");
            sessionStorage.setItem("stembotica.checkout.sample-account","personal");
            sessionStorage.setItem("stembotica.preview.purchase-results-v1", JSON.stringify([{reference:"SB-PREVIEW-1044",payment:"Successful",lines:[]}]));
        """)
        page.goto(base + "payment-result/?reference=SB-PREVIEW-1044&payment=Successful")
        expect(page.get_by_text("Online orders are closed.",exact=False)).to_be_visible()
        expect(page.get_by_text("SB-PREVIEW-1044",exact=False)).to_have_count(0)
        for query in ("preview=personal&section=My%20orders&view=SB-PREVIEW-1044","preview=personal&section=Renew%20access&view=course-arduino-ldr",
                      "preview=school&section=My%20orders"):
            page.goto(base + "dashboard/student/?" + query)
            page.wait_for_url(base + "login/", timeout=25000)
            expect(page.get_by_role("heading",name="Sign in",exact=True)).to_be_visible()
            expect(page.get_by_role("heading",name="My Orders",exact=True)).to_have_count(0)
        page.close()
        print("Public post-purchase gate passed",width,flush=True)
    browser.close()
