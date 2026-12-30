"""Run against npm run preview:student. No account or purchase is needed."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

url = "http://127.0.0.1:3055/dashboard/student/"
folder = os.getenv("STUDENT_CAPTURES")
axe = os.getenv("AXE_PATH")


def check(label):
    assert p.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, label)
    p.evaluate("document.fonts.ready")
    if axe and width in [320,1440]:
        if not p.evaluate("!!window.axe"):
            p.add_script_tag(path=axe)
        issues = p.evaluate("async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])")
        assert not issues, issues
    if folder and width in [390,1440]:
        p.evaluate("window.scrollTo(0,0)")
        p.evaluate("Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))")
        p.screenshot(path=Path(folder)/f"{label}-{width}.png", full_page=width==1440)


def open_lesson(name):
    p.get_by_role("link",name=name,exact=True).first.click()
    expect(p.locator("#lesson-title")).to_be_visible()
    p.go_back()
    expect(p.get_by_role("combobox",name="Preview")).to_be_visible()


def click(name):
    p.get_by_role("button",name=name,exact=True).first.click()
    expect(p.get_by_role("dialog")).to_be_visible()
    p.keyboard.press("Escape")
    expect(p.get_by_role("dialog")).to_have_count(0)


with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width in (1440,390,320,768,1024):
        p=b.new_page(viewport={"width":width,"height":900 if width!=390 else 844}, reduced_motion="reduce")
        p.set_default_timeout(45000)
        errors=[]
        p.on("pageerror",lambda e:errors.append(str(e)))
        select=p.get_by_role("combobox",name="Preview")
        for account in ["personal","school"]:
            school=account=="school"
            p.goto(url+"?preview="+account)
            select.wait_for()
            expect(select).to_have_value(account.title())
            check(account+"-dashboard")
            if width>=1024:
                p.get_by_label("Collapse sidebar").click()
                p.get_by_label("Expand sidebar").click()
            else:
                click("More")
            featured = p.locator("main section").filter(has=p.get_by_role("link",name="Resume Learning",exact=True))
            title = featured.locator("h3").inner_text()
            assert not p.locator("article").get_by_role("heading",name=title,exact=True).count()
            open_lesson("Resume Learning")
            p.get_by_role("link",name="View All").click()
            tabs=p.get_by_role("tab")
            expect(tabs).to_have_count(4,timeout=30000)
            expect(select).to_have_value(account.title())
            expect(p.locator("article")).to_have_count(4 if school else 5)
            expect(p.locator("article").get_by_role("heading",name=title,exact=True)).to_have_count(1)
            assert ("Willow Grove School" in p.locator("body").inner_text()) == school
            p.get_by_text("Expires in 18 days").first.wait_for()
            check(account+"-courses")
            open_lesson("Start Learning")
            tabs.first.press("ArrowRight")
            expect(tabs.nth(1)).to_be_focused()
            open_lesson("Continue Learning")
            tabs.nth(2).click()
            expect(p.get_by_text("Congratulations on completing this course!")).to_be_visible()
            p.get_by_role("link",name="View Certificate").click()
            expect(p.get_by_role("dialog")).to_be_visible()
            p.keyboard.press("Escape")
            p.go_back()
            expect(tabs).to_have_count(4)
            open_lesson("Review Course")
            tabs.last.click()
            assert not p.get_by_text("Renew Access" if school else "Contact School").count()
            click("Contact School" if school else "Renew Access")
            p.get_by_role("link",name="Dashboard",exact=True).click()
            expect(tabs).to_have_count(0,timeout=30000)
        for state,count in [("One course",0),("Ready to start",0),("Expiring soon",0),("New personal",0),("New school",0),("All completed",1),("Completed without certificate",1),("Expired",1),("Renewed",0)]:
            select.select_option(state)
            expect(p.locator("article")).to_have_count(count)
            assert p.evaluate("document.documentElement.scrollWidth <= innerWidth")
            if state.startswith("New"):
                assert p.get_by_text("Explore Courses").count()==int(state=="New personal")
            if state=="Ready to start":
                open_lesson("Start Learning")
            if state=="Expiring soon":
                expect(p.get_by_text("Expires in 5 days")).to_have_class("mt-2 inline-block rounded-lg bg-[#ffedd5] px-2.5 py-1.5 font-bold text-[#822b0c]")
            if state=="One course":
                expect(p.get_by_role("link",name="View All Courses")).to_be_visible()
            if state=="Completed without certificate":
                assert not p.get_by_role("link",name="View Certificate").count()
            if state=="Expired":
                click("Renew Access")
            if state=="Renewed":
                expect(p.locator("main [role=progressbar]")).to_have_attribute("aria-valuenow","40")
        if width<1024:
            p.get_by_role("button",name="More").click()
        assert "topic=student" in p.get_by_role("link",name="Help & Support").get_attribute("href")
        p.get_by_role("button",name="Sign out").click()
        p.wait_for_url("**/login/")
        assert not errors,errors
        print("Passed",width,flush=True)
        p.close()
    b.close()
