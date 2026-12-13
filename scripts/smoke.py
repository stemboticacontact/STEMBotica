"""Smoke-test static GitHub Pages export. Run after building with NEXT_PUBLIC_BASE_PATH=/STEMBotica."""
import os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

base = sys.argv[1] if len(sys.argv)>1 else "http://127.0.0.1:8765/STEMBotica/"
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"), args=["--no-sandbox"])
    for width in (1440, 390, 320):
        page = browser.new_page(viewport={"width":width,"height":900})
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
        page.get_by_role("link",name="Explore coding courses",exact=False).click()
        page.wait_for_url("**/courses/**")
        page.wait_for_timeout(300)
        assert page.get_by_text("Showing 1 of 6 courses").count()==1, page.locator("main").inner_text()[:1000]
        page.get_by_role("button",name="Clear all filters").click()
        page.get_by_role("button",name="Robotics",exact=True).click()
        assert page.get_by_role("heading",name="Intro to Robotics").count()==1
        page.get_by_role("link",name="View Course",exact=True).click()
        page.wait_for_url("**/intro-to-robotics/**")
        assert page.get_by_role("heading",name="Intro to Robotics",exact=True).count()==1
        page.get_by_role("button",name="Course Only",exact=False).click()
        page.get_by_role("button",name="Add to Cart",exact=True).first.click()
        page.get_by_role("link",name="Cart (1 items)").click()
        page.wait_for_url("**/cart/**")
        assert page.get_by_text("Intro to Robotics",exact=False).count()>0
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), f"Cart overflow {width}"
        page.goto(base+"courses/intro-to-robotics/",wait_until="networkidle")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), f"Detail overflow {width}"
        page.screenshot(path=f"/tmp/stembotica-detail-{width}.png")
        page.locator("footer").scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        broken = page.evaluate("Array.from(document.images).filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)")
        assert not broken, broken
        assert not errors, errors
        print(f"PASS {width}px: homepage, pathways, filters, course, format selection, cart, images, no JS errors")
        page.close()
    page=browser.new_page()
    routes=["","courses/","kits/","about/","for-schools/","contact/","login/","cart/","checkout/","dashboard/","legal/privacy/","legal/terms/","legal/refund/"]
    for route in routes:
        r=page.goto(base+route,wait_until="domcontentloaded")
        assert r and r.ok, route
        assert "kiet" not in page.content().lower(), route
    print("PASS all 13 public route responses and branding scan")
    browser.close()
