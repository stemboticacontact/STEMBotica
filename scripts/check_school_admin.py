"""Exercise the isolated School Administrator dashboard on the loopback preview."""
import os
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

url = "http://127.0.0.1:3055/dashboard/school-admin/"
captures = os.getenv("SCHOOL_ADMIN_CAPTURES")
expect.set_options(timeout=30000)


def nav(label):
    if width < 1024:
        menu = page.get_by_role("button", name="Menu", exact=True)
        if menu.get_attribute("aria-expanded") == "false":
            menu.click()
    page.get_by_role("navigation", name="School workspace").get_by_role("link", name=label, exact=True).click()


def shot(name):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if captures and width in (1440,390):
        page.evaluate("document.fonts.ready")
        page.evaluate("scrollTo(0,0)")
        page.screenshot(path=Path(captures)/f"{name}-{width}.png", full_page=True)


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width in [1440,390,320,768,1024]:
        context=browser.new_context(viewport={"width":width,"height":930}, reduced_motion="reduce")
        page=context.new_page()
        page.set_default_timeout(45000)
        page.set_default_navigation_timeout(65000)
        errors=[]
        page.on("pageerror", lambda e:errors.append(str(e)))
        page.goto(url+"?school=cedar",wait_until="domcontentloaded")
        expect(page.get_by_role("heading",name="School Dashboard")).to_be_visible()
        expect(page.get_by_role("combobox",name="Preview account")).to_have_value("willow")
        expect(page.get_by_text("7 course enrolments · 5 students with assignments")).to_be_visible()
        for label,value in [("Total students","6"),("Assigned courses","3"),("Completed enrolments","3"),("Issued certificates","2")]:
            expect(page.get_by_role("heading",name=label,exact=True).locator("..").get_by_text(value,exact=True)).to_be_visible()
        expect(page.get_by_role("heading",name="Expiring in the next 30 days")).to_be_visible()
        assert not any(word in page.locator("main").inner_text() for word in ["Trainer assignments","Teachers","Attendance","Timetable"])
        shot("dashboard")
        nav("Students")
        expect(page.get_by_role("heading",name="Students",exact=True)).to_be_visible()
        shot("students")
        search=page.get_by_role("searchbox",name="Search students")
        search.fill("kavya")
        expect(page.get_by_text("No students match these filters.")).to_be_visible()
        search.fill("14")
        expect(page.get_by_role("link",name="Diya Verma")).to_be_visible()
        search.fill(" WGS-AARAV ")
        expect(page.get_by_role("link",name="Aarav Sharma")).to_be_visible()
        search.fill("")
        page.get_by_label("Sort by").select_option("reverse")
        expect(page.locator("ul li a").first).to_have_text("Zoya Kapoor")
        for label,value in [("Class","8"),("Section","B"),("Course","Introduction to Robotics"),("Completion status","Completed"),("Access validity","Active"),("Certificate status","Issued")]:
            page.get_by_label(label,exact=True).select_option(value)
        expect(page.get_by_role("status").filter(has_text="1 of 6 students")).to_be_visible()
        page.get_by_label("Access validity").select_option("Expired")
        expect(page.get_by_text("No students match these filters.")).to_be_visible()
        page.get_by_role("button",name="Clear Filters").click()
        expect(page.get_by_role("status").filter(has_text="6 of 6 students")).to_be_visible()
        page.get_by_role("link",name="Aarav Sharma",exact=True).click()
        expect(page.get_by_role("heading",name="Student Record")).to_be_visible()
        expect(page.get_by_text("wgs-aarav",exact=True)).to_be_visible()
        assert len(set(page.locator('time').evaluate_all("nodes=>nodes.map(node=>node.dateTime)"))) == 2
        expect(page.get_by_text("90%",exact=True)).to_be_visible()
        expect(page.get_by_text("Issued",exact=True)).to_be_visible()
        shot("student-record")
        for action in ["Request Password Reset","Request Profile Correction"]:
            page.get_by_role("button",name=action).click()
            expect(page.get_by_role("dialog").get_by_text("STEMBotica manages this request centrally",exact=False)).to_be_visible()
            assert not page.get_by_role("dialog").locator("input").count()
            page.keyboard.press("Escape")
        nav("Assigned Courses")
        expect(page.get_by_role("heading",name="Assigned Courses",exact=True)).to_be_visible()
        shot("assigned-courses")
        robotics=page.locator("article").filter(has=page.get_by_role("heading",name="Introduction to Robotics"))
        expect(robotics.get_by_text("3 students · 2 of 3 enrolments complete")).to_be_visible()
        expect(robotics.get_by_role("progressbar")).to_have_attribute("value","67")
        robotics.get_by_role("link",name="View Students").click()
        expect(page.get_by_label("Course",exact=True)).to_have_value("Introduction to Robotics")
        expect(page.get_by_role("status").filter(has_text="3 of 6 students")).to_be_visible()
        page.goto(url+"?view=students&student=cedar-01",wait_until="domcontentloaded")
        expect(page.get_by_text("This student record is unavailable for this school.")).to_be_visible()
        assert "Kavya" not in page.locator("main").inner_text()
        page.get_by_role("combobox",name="Preview account").select_option("cedar")
        expect(page.get_by_role("heading",name="School Dashboard")).to_be_visible()
        nav("Students")
        expect(page.get_by_role("link",name="Kavya Nair")).to_be_visible()
        assert not page.get_by_role("link",name="Aarav Sharma").count()
        page.get_by_role("combobox",name="Preview account").select_option("meadow")
        expect(page.get_by_text("No upcoming expiries.")).to_be_visible()
        nav("Students")
        expect(page.get_by_text("No students are assigned to this school yet.")).to_be_visible()
        nav("Assigned Courses")
        expect(page.get_by_text("No courses are assigned to this school yet.")).to_be_visible()
        for label in ["Reports","Certificates","Access & Renewals","Help & Support","Account Settings"]:
            nav(label)
            expect(page.get_by_role("heading",name=label,exact=True)).to_be_visible()
            expect(page.get_by_text("Part 8.6B",exact=False)).to_be_visible()
        if width<1024:
            page.get_by_role("button",name="Menu",exact=True).click()
        page.get_by_role("button",name="Sign out").click()
        expect(page.get_by_role("tab",name="School Account")).to_be_visible()
        assert not errors, errors
        print("School administrator passed",width,flush=True)
        context.close()
    browser.close()
