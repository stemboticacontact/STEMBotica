"""Smoke-test static GitHub Pages export. Run after building with NEXT_PUBLIC_BASE_PATH=/STEMBotica."""
import os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

base = sys.argv[1] if len(sys.argv)>1 else "http://127.0.0.1:8765/STEMBotica/"
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"), args=["--no-sandbox"])
    for width in (1440, 768, 390, 320):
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
        assert challenge.get_by_role("tab").count() == 0
        assert challenge.get_by_role("heading", name="Can you light up the street?").count() == 1
        page.locator("#hero").get_by_role("link",name="Try a STEM Challenge").click()
        page.wait_for_url("**/#challenge")
        slider = challenge.get_by_role("slider")
        challenge.get_by_text("Lamp OFF", exact=True).wait_for()
        slider.press("Home")
        challenge.get_by_text("Lamp ON", exact=True).wait_for()
        challenge.get_by_text("Great job! A light sensor detects darkness and automatically switches on the street light.", exact=True).wait_for()
        slider.press("End")
        challenge.get_by_text("Lamp OFF", exact=True).wait_for()
        assert "/courses/arduino-basics-smart-street-light" in challenge.get_by_role("link", name="Explore Related Course").get_attribute("href")
        faq = page.locator("#faq")
        assert "For learners and families" not in faq.inner_text()
        faq.get_by_role("heading", name="Frequently Asked Questions").wait_for()
        faq.get_by_role("button", name="Show More Questions").click()
        question = faq.get_by_role("button", name="Can I purchase a kit without enrolling in a course?")
        question.click()
        assert question.get_attribute("aria-expanded") == "true"
        faq.get_by_role("button", name="Show Fewer Questions").click()
        assert page.locator("#hardware-steps + #challenge + section #parent-outcomes-heading").count()==1
        assert challenge.locator("h2").inner_text()=="Experience STEM in Action"
        featured = page.locator("#featured article")
        assert "Kit guide" not in page.locator("#featured").inner_text()
        featured_titles = featured.locator("h3").all_text_contents()
        assert featured.locator("a svg").count() == 2 * len(featured_titles)
        page.locator("#hero").get_by_role("link",name="Explore Courses").click()
        page.wait_for_url("**/courses/**")
        assert set(featured_titles) <= set(page.locator("main article h3").all_text_contents())
        page.get_by_role("button",name="Robotics",exact=True).click()
        assert page.get_by_role("heading",name="Introduction to Robotics").count()==1
        page.locator("article h3 a").click()
        page.wait_for_url("**/intro-to-robotics/**")
        assert page.locator("#overview video").count() == 1
        assert page.locator("main form, main input, main progress").count() == 0
        assert page.get_by_role("link",name="Course Overview",exact=True).count() > 0
        page.locator("#curriculum summary").first.click()
        assert page.locator("#curriculum details[open]").count() == 1
        page.get_by_role("link",name="View Kit",exact=True).click()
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
        print(f"PASS {width}px: homepage, street-light experiment, FAQ, filters, course, overview, curriculum, kit, images, no JS errors")
        page.close()
    page=browser.new_page()
    routes=["","courses/","kits/","about/","for-schools/","contact/","login/","cart/","checkout/","dashboard/","legal/privacy/","legal/terms/","legal/refund/"]
    for route in routes:
        r=page.goto(base+route,wait_until="domcontentloaded")
        assert r and r.ok, route
        assert "kiet" not in page.content().lower(), route
    print("PASS all 13 public route responses and branding scan")
    browser.close()
