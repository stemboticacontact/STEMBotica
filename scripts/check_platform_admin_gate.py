"""Verify the published administrator routes never load development fixtures."""
import os
import sys
from playwright.sync_api import expect, sync_playwright

BASE = sys.argv[1].rstrip("/") + "/"
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for role in ("platform-admin", "super-admin"):
        for width in (390, 1440):
            page = browser.new_page(viewport={"width": width, "height": 850})
            page.add_init_script(f"""sessionStorage.setItem('stembotica-demo-account','{role}');
              new MutationObserver(() => {{
                if (document.querySelector('[aria-label="Platform administration workspace"]'))
                  sessionStorage.setItem('administration-visible','yes');
              }}).observe(document,{{childList:true,subtree:true}});""")
            for suffix in ("", "?view=students&student=willow-01", "?view=school-access", "?view=onboarding&scenario=empty", "?view=courses&course=course-arduino-ldr", "?view=certificates", "?view=inventory", "?view=staff", "?view=pricing", "?view=settings"):
                response = page.goto(BASE + "dashboard/" + role + "/" + suffix)
                assert response.ok and "Opening your workspace" in response.text()
                assert "Willow Grove School" not in response.text()
                page.wait_for_url(BASE + "login/", timeout=25000)
                expect(page.get_by_role("tab", name="Personal Account")).to_be_visible()
                assert not page.evaluate("sessionStorage.getItem('administration-visible')")
            print("Public admin access gate passed", role, width, flush=True)
            page.close()
    browser.close()
