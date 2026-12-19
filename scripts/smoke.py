"""Smoke-test static GitHub Pages export. Run after building with NEXT_PUBLIC_BASE_PATH=/STEMBotica."""
import os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

base = sys.argv[1] if len(sys.argv)>1 else "http://127.0.0.1:8765/STEMBotica/"
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"), args=["--no-sandbox"])
    for width in (1440, 390, 320):
        page = browser.new_page(reduced_motion="reduce",viewport={"width":width,"height":900})
        page.set_default_timeout(6000)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(base, wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        assert page.get_by_role("heading",level=1).count()==1
        assert "Young minds" in page.get_by_role("heading",level=1).inner_text()
        page.locator("footer").scroll_into_view_if_needed()
        page.wait_for_timeout(350)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), f"Homepage overflow {width}"
        page.evaluate("window.scrollTo(0,0)")
        page.screenshot(path=f"/tmp/stembotica-home-{width}.png")
        challenge=page.locator("#challenge")
        def action(name):
            challenge.get_by_role("button",name=name,exact=True).click()
        challenge.locator("input").press("Home")
        action("Try another activity")
        for command,n in [("Move Forward",2),("Turn Left",1),("Move Forward",4),("Turn Right",1),("Move Forward",2)]:
            challenge.locator("select").select_option(str(n))
            action(command)
        action("Run")
        challenge.get_by_text("Mission accomplished!",exact=False).wait_for()
        action("Try another activity")
        for i,label in [(1,"Apple"),(3,"Banana"),(5,"Apple")]:
            challenge.locator(f'button[aria-label^="Example {i},"]').click()
            challenge.locator("button").filter(has_text=label+" (").click()
            if i>1:
                action("Train AI")
                action("Test Model")
                challenge.get_by_text("My prediction is "+("Banana" if i==3 else "Apple"),exact=False).wait_for()
        assert challenge.locator('[role=tab] [aria-label=Completed]').count()==3
        assert "Restart all" not in challenge.inner_text() and "of 3 complete" not in challenge.inner_text()
        assert page.locator("#hardware-steps + #challenge + section #parent-outcomes-heading").count()==1
        assert challenge.locator("h2").inner_text()=="Experience STEM in Action"
        page.locator("#hero").get_by_role("link",name="Explore Courses").click()
        page.wait_for_url("**/courses/**")
        page.get_by_role("button",name="Robotics",exact=True).click()
        assert page.get_by_role("heading",name="Intro to Robotics").count()==1
        page.locator("article h3 a").click()
        page.wait_for_url("**/intro-to-robotics/**")
        page.get_by_role("button",name="Hardware Practical",exact=True).click()
        page.get_by_role("link",name="Explore Compatible Kit").click()
        page.wait_for_url("**/kits/2wd-obstacle-rover-kit/**")
        assert not page.get_by_role("button",name="Add kit only").count()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), f"Kit overflow {width}"
        page.goto(base+"courses/intro-to-robotics/",wait_until="networkidle")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), f"Detail overflow {width}"
        page.screenshot(path=f"/tmp/stembotica-detail-{width}.png")
        page.locator("footer").scroll_into_view_if_needed()
        page.evaluate("Promise.all(Array.from(document.images, i=>{i.loading='eager';return i.decode()}))")
        broken = page.evaluate("Array.from(document.images).filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)")
        assert not broken, broken
        assert not errors, errors
        print(f"PASS {width}px: homepage, three challenges, filters, course, practicals, kit, images, no JS errors")
        page.close()
    page=browser.new_page()
    routes=["","courses/","kits/","about/","for-schools/","contact/","login/","cart/","checkout/","dashboard/","legal/privacy/","legal/terms/","legal/refund/"]
    for route in routes:
        r=page.goto(base+route,wait_until="domcontentloaded")
        assert r and r.ok, route
        assert "kiet" not in page.content().lower(), route
    print("PASS all 13 public route responses and branding scan")
    browser.close()
