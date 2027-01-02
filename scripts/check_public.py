"""Public UI regression checks. No messages, purchases or authentication."""
import os
import sys
from playwright.sync_api import sync_playwright, expect

base = sys.argv[1].rstrip("/") + "/"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in [1440, 320, 390, 768, 1024]:
        p = browser.new_page(viewport={"width":width,"height":800}, reduced_motion="reduce")
        p.set_default_timeout(18000)
        errors = []
        p.on("pageerror",lambda err: errors.append((p.url,str(err))))
        p.add_init_script("""Object.defineProperty(navigator,'clipboard',{value:{
          writeText:async t=>{if(window.failCopy)throw Error();window.saved=t}}})""")
        def visit(path):
            assert p.goto(base+path,wait_until="networkidle").ok
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"), (width,path)
        def btn(name):
            return p.get_by_role("button",name=name,exact=True)
        def check_topic(category,field=None,value=None):
            expect(p.locator("main form select").first).to_have_value(category)
            if field:
                expect(p.locator(f'main form [name="{field}"]')).to_have_value(value)
            assert p.locator('textarea[name=Message]').get_attribute("placeholder")
        visit("")
        assert not p.locator('header a[href*="/cart"]').count()
        if width<1024:
            btn("Open navigation menu").click()
        nav = p.get_by_role("navigation",name="Primary navigation")
        expect(nav.locator(":scope > *")).to_have_count(6)
        if width<1024:
            p.keyboard.press("Escape")
        search = btn("Search courses and STEM kits")
        search.click()
        d=p.get_by_role("dialog")
        q=d.get_by_role("textbox")
        q.fill("Arduino")
        expect(d.get_by_role("heading", name="Courses", exact=True)).to_be_visible()
        expect(d.get_by_role("heading", name="STEM Kits", exact=True)).to_be_visible()
        d.locator("img").first.evaluate("img=>img.decode()")
        q.press("ArrowDown")
        expect(d.locator("a").first).to_be_focused()
        p.keyboard.press("ArrowUp")
        expect(q).to_be_focused()
        q.fill("zzznothing")
        expect(d.get_by_role("status")).to_contain_text("No matches")
        btn("Clear search").click()
        expect(q).to_have_value("")
        q.fill("Intro to Robotics")
        q.press("Enter")
        p.wait_for_url("**/courses/intro-to-robotics/**")
        p.locator('main a[href*="topic=course"]:visible').first.click()
        check_topic("Course Enquiries","Interested course","Introduction to Robotics")
        btn("Copy Email").click()
        expect(p.get_by_text("Copied",exact=True)).to_be_visible()
        assert p.evaluate("window.saved")=="stembotica@gmail.com"
        p.evaluate("window.failCopy=true")
        btn("Copy WhatsApp").click()
        expect(p.get_by_label("WhatsApp to copy")).to_have_value("+91 95205 59669")
        p.locator("footer").get_by_text("Student Support",exact=True).click()
        check_topic("Student Support")
        p.locator("footer").get_by_text("Kit Support",exact=True).click()
        check_topic("STEM Kits")
        p.locator("footer").get_by_text("School Enquiries",exact=True).click()
        p.wait_for_url("**/for-schools/#school-enquiry")
        visit("legal/refund/")
        assert "TEMPLATE NOTICE" in p.locator("main").inner_text()
        p.get_by_text("Ask about a refund").click()
        check_topic("Orders & Payments","Issue type","Refund")
        for suffix in ["","guide/"]:
            visit("kits/arduino-starter-kit/"+suffix)
            p.locator('main a[href*="topic=kit"]').first.click()
            check_topic("STEM Kits","Kit name","STEMBotica Arduino Starter Kit")
        for section,query in [("courses","category=Robotics&q=robot"),("kits","q=arduino&category=Electronics&sort=name")]:
            visit(section+"/?"+query)
            box=p.locator("main input[type=search]")
            expect(box).to_have_value(query.split("q=")[1].split("&")[0])
            link=p.locator("main article a").first
            for back in [False,True]:
                link.evaluate("a=>a.scrollIntoView({block:'center'})")
                y=p.evaluate("scrollY")
                url=p.url
                link.click()
                p.wait_for_url("**/"+section+"/*/**")
                crumb=p.locator('main nav[aria-label=Breadcrumb] a').last
                crumb.wait_for()
                if back:
                    p.go_back()
                else:
                    crumb.click()
                p.wait_for_url(url)
                expect(box).to_have_value(query.split("q=")[1].split("&")[0])
                p.wait_for_function("y=>Math.abs(scrollY-y)<6",arg=y)
            box.fill("zzznothing")
            btn("Clear Filters").click()
            expect(box).to_have_value("")
            assert p.locator("main article").count()>1
        assert not errors,errors
        print("Passed",width,flush=True)
        p.close()
    browser.close()
