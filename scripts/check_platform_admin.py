"""Check the two loopback-only administration previews and capture review images."""
import io
import os
import re
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET
from playwright.sync_api import expect, sync_playwright

BASE = "http://127.0.0.1:3055/dashboard/"
CAPTURES = os.environ.get("PLATFORM_ADMIN_CAPTURES")
WIDTHS = (320, 390, 768, 1024, 1440)
expect.set_options(timeout=22000)


def fixture(template, rows):
    """Fill the real download sample with fictional records."""
    tag = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
    target = "xl/worksheets/sheet1.xml"
    output = io.BytesIO()
    with ZipFile(io.BytesIO(template)) as source, ZipFile(output, "w") as result:
        sheet = ET.fromstring(source.read(target))
        data = sheet.find(tag + "sheetData")
        data.remove(list(data)[1])
        for number, values in enumerate(rows, 2):
            row = ET.SubElement(data, tag + "row", r=str(number))
            for column, value in enumerate(values):
                cell = ET.SubElement(row, tag + "c", r=f"{chr(column+65)}{number}", t="inlineStr")
                ET.SubElement(ET.SubElement(cell, tag + "is"), tag + "t").text = value
        for name in source.namelist():
            result.writestr(name, ET.tostring(sheet) if name == target else source.read(name))
    return output.getvalue()


def admin_checks(page, width, role, extensive):
    page.goto(BASE + role + "/")
    expect(page.get_by_role("heading", name="Administration Dashboard")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

    def heading(name):
        expect(page.get_by_role("heading", name=name, exact=True)).to_be_visible()

    def btn(name):
        return page.get_by_role("button", name=name, exact=True)

    def navigate(name):
        if width < 1024 and btn("Menu").get_attribute("aria-expanded") == "false":
            btn("Menu").click()
        page.get_by_role("navigation", name="Administration").get_by_role("link", name=name, exact=True).click()
        heading(name if name != "Dashboard" else "Administration Dashboard")

    def capture(view):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        if CAPTURES and width in (390, 1440):
            page.evaluate("document.fonts.ready")
            page.screenshot(path=Path(CAPTURES, f"{role}-{view}-{width}.png"), full_page=True)

    capture("dashboard")
    if width >= 1024:
        btn("Collapse sidebar").click()
        expect(btn("Expand sidebar")).to_be_visible()
        btn("Expand sidebar").click()
    if role == "super-admin":
        navigate("School Administrator Access")
        expect(btn("Manage access").first).to_be_visible()
    else:
        assert not page.get_by_role("link", name="School Administrator Access").count()
        page.goto(BASE + role + "/?view=school-access")
        heading("Administration Dashboard")
    navigate("Students")
    page.get_by_label("Account type").select_option("Personal")
    expect(page.get_by_text("2 students", exact=True)).to_be_visible()
    page.get_by_label("Search students").fill("DEMO NO MATCH")
    expect(page.get_by_text("No students match these filters.")).to_be_visible()
    btn("Clear filters").click()
    page.get_by_label("School", exact=True).select_option("willow")
    page.get_by_label("Class", exact=True).select_option("8")
    page.get_by_label("Course", exact=True).select_option("course-intro-robotics")
    page.get_by_label("Sort students").select_option("Name Z–A")
    page.get_by_role("link", name=re.compile("Aarav Sharma")).click()
    heading("Student Record")
    expect(page.get_by_text("SB-SAMPLE-1", exact=True)).to_be_visible()
    capture("student-record")
    assert btn("Archive account").count() == int(role == "super-admin")
    btn("Prepare password reset").click()
    expect(page.get_by_role("dialog")).to_be_visible()
    assert not page.locator("input[type=password]").count()
    btn("Prepare sample request").click()
    expect(page.get_by_role("status").filter(has_text="Sample password reset")).to_be_visible()
    btn("Assign courses").click()
    page.get_by_role("checkbox", name="Introduction to Robotics", exact=True).check()
    expect(page.get_by_role("alert").filter(has_text="An active enrolment already exists.")).to_be_visible()
    expect(btn("Review assignments")).to_be_disabled()
    page.keyboard.press("Escape")
    expect(page.get_by_role("dialog")).to_have_count(0)
    navigate("Schools")
    assert btn("Create school").count() == int(role == "super-admin")
    if role == "super-admin" and extensive:
        btn("Create school").click()
        school_form = page.get_by_role("dialog")
        school_form.get_by_label("School ID").fill("demo-school")
        school_form.get_by_label("School name").fill("Demo School")
        school_form.get_by_label("Coordinator name").fill("Sample Coordinator")
        school_form.get_by_label("Coordinator email").fill("coordinator@example.invalid")
        school_form.get_by_label("Administrator username").fill("demo-school-admin")
        btn("Save preview school").click()
        expect(page.get_by_role("link", name=re.compile("Demo School"))).to_be_visible()
    page.get_by_role("link", name=re.compile("Willow Grove School")).first.click()
    heading("School Record")
    expect(page.get_by_text("DEMO-SCHOOL-001", exact=False)).to_be_visible()
    assert btn("Manage school administrator").count() == int(role == "super-admin")
    if role == "super-admin" and extensive:
        btn("Manage school administrator").click()
        page.get_by_label("Administrator username").fill("sample-willow-admin")
        btn("Save preview school").click()
        expect(page.get_by_text("sample-willow-admin", exact=False)).to_be_visible()
    navigate("Enrolments")
    page.get_by_label("Enrolment source").select_option("Personal purchase")
    expect(page.get_by_text("DEMO-ORDER-1042", exact=True)).to_be_visible()
    btn("Clear filters").click()
    page.get_by_label("Access validity").select_option("Expired")
    btn("Renew Access").first.click()
    expect(page.get_by_text("Proposed expiry")).to_be_visible()
    btn("Confirm preview renewal").click()
    expect(page.get_by_role("status").filter(has_text="Access renewed in preview")).to_be_visible()
    btn("Clear filters").click()
    page.get_by_label("Access validity").select_option("Expiring soon")
    btn("Renew Access").first.click()
    btn("Confirm preview renewal").click()
    expect(page.get_by_role("status").filter(has_text="Access renewed in preview")).to_be_visible()
    btn("Clear filters").click()
    capture("enrolments")
    if extensive:
        btn("Assign courses in bulk").click()
        page.get_by_role("checkbox", name=re.compile("^Aarav Sharma")).check()
        page.get_by_role("checkbox", name=re.compile("^Meera Singh")).check()
        page.get_by_role("checkbox", name="AI Fundamentals", exact=True).check()
        btn("Review assignments").click()
        expect(page.get_by_text("1 courses for 2 students", exact=False)).to_be_visible()
        btn("Confirm preview assignments").click()
        expect(page.get_by_role("status").filter(has_text="Course assignments added in preview")).to_be_visible()
    navigate("Bulk Onboarding")
    if extensive:
        page.get_by_label("School for import").select_option("willow")
        with page.expect_download() as req:
            btn("Download registration template").click()
        template = req.value.path().read_bytes()

        def load(workbook):
            page.get_by_label("Registration workbook").set_input_files(
                {"name": "registration.xlsx", "mimeType": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "buffer": workbook}
            )

        load(b"invalid")
        expect(page.get_by_role("alert").filter(has_text="invalid zip data")).to_be_visible()
        load(fixture(template, [
            ("WILLOW", "Aarav Sharma", "8", "B", "08", "course-intro-robotics"),
            ("CEDAR", "Sample Learner", "7", "B", "22", "Nonexistent course"),
        ]))
        expect(page.get_by_text("Duplicate student in the workbook or school roster.")).to_be_visible()
        expect(page.get_by_text("School ID does not match the selected school.")).to_be_visible()
        expect(page.get_by_text("Unknown course.", exact=False)).to_be_visible()
        expect(btn("Review and confirm import")).to_be_disabled()
        load(fixture(template, [
            ("WILLOW", "Sample Learner", "7", "C", "007", "course-intro-robotics; course-coding-python"),
            ("WILLOW", "Sample Learner", "7", "C", "007", ""),
        ]))
        expect(page.get_by_text("Duplicate student in the workbook or school roster.")).to_be_visible()
        load(fixture(template, [
            ("WILLOW", "Sample Learner", "7", "C", "007", "course-intro-robotics; course-coding-python"),
            ("WILLOW", "Second Learner", "7", "C", "008", ""),
        ]))
        expect(btn("Review and confirm import")).to_be_disabled()
        page.get_by_role("group", name="Assignments for Second Learner").get_by_role("checkbox", name="Build an RGB Mood Lamp").check()
        capture("onboarding")
        btn("Review and confirm import").click()
        expect(page.get_by_text("3 course assignments", exact=False)).to_be_visible()
        btn("Confirm sample import").click()
        with page.expect_download() as req:
            btn("Download sample distribution sheet").click()
        text = req.value.path().read_text()
        assert "DEMO ONLY" in text and "Sample Learner" in text and "password" not in text.lower()
        expect(btn("Sample sheet downloaded")).to_be_disabled()
        navigate("Students")
        page.get_by_label("Search students").fill("Sample Learner")
        page.get_by_role("link", name=re.compile("Sample Learner")).click()
        heading("Student Record")
        expect(page.get_by_text("Introduction to Robotics", exact=True)).to_be_visible()
        expect(page.get_by_text("Python Programming for Beginners", exact=True)).to_be_visible()
        btn("Suspend account").click()
        btn("Confirm preview change").click()
        expect(btn("Assign courses")).to_be_disabled()
        btn("Reactivate account").click()
        btn("Confirm preview change").click()
        expect(btn("Assign courses")).to_be_enabled()
    if extensive:
        navigate("Students")
        btn("Create student").click()
        form = page.get_by_role("dialog")
        form.get_by_label("Full name").fill("Demo Personal Student")
        form.get_by_label("Fictional email").fill("demo-personal@example.invalid")
        btn("Create sample student").click()
        page.get_by_role("link", name=re.compile("Demo Personal Student")).click()
        heading("Student Record")
        btn("Correct profile").click()
        page.get_by_role("dialog").get_by_label("Full name").fill("Corrected Demo Student")
        btn("Save preview correction").click()
        expect(page.get_by_role("heading", name="Corrected Demo Student")).to_be_visible()
        if role == "super-admin":
            btn("Archive account").click()
            btn("Confirm preview change").click()
            expect(btn("Assign courses")).to_be_disabled()
    page.get_by_role("link", name="Empty workspace", exact=True).click()
    heading("Administration Dashboard")
    expect(page.get_by_text("Course statistics appear after the first assignment.")).to_be_visible()
    navigate("Bulk Onboarding")
    expect(page.get_by_text("Add an active school", exact=False)).to_be_visible()
    print("Admin preview passed", role, width, flush=True)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in map(int, os.environ.get("PLATFORM_ADMIN_WIDTHS", ",".join(map(str, WIDTHS))).split(",")):
        for role in ("super-admin", "platform-admin"):
            page = browser.new_page(viewport={"width": width, "height": 920}, accept_downloads=True)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            admin_checks(page, width, role, width in (390, 1440))
            assert not errors, errors
            page.close()
    browser.close()
