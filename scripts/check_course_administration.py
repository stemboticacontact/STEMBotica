"""Use fictional data to exercise the development-only 8.7B workspace."""
import os
import re
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

ROOT = "http://127.0.0.1:3055/dashboard/"
CAPTURES = os.environ.get("COURSE_ADMIN_CAPTURES")
expect.set_options(timeout=18000)


def verify(page, role, width):
    owner = role == "super-admin"
    base = ROOT + role + "/?view="

    def button(name):
        return page.get_by_role("button", name=name, exact=True)

    def capture(label):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        if CAPTURES and width in (390, 1440):
            page.evaluate("document.fonts.ready")
            page.evaluate("scrollTo(0, 0)")
            page.screenshot(path=Path(CAPTURES, f"{role}-{label}-{width}.png"), full_page=True)

    page.goto(base + "courses")
    expect(page.get_by_role("heading", name="Course Management")).to_be_visible()
    page.get_by_label("Search courses").fill("Smart Street Light")
    expect(page.get_by_role("link", name=re.compile("Smart Street Light with Arduino"))).to_be_visible()
    page.get_by_label("Publication status").select_option("Draft")
    expect(page.get_by_text("No courses match these filters.")).to_be_visible()
    page.get_by_label("Publication status").select_option("")
    page.get_by_label("Search courses").clear()
    capture("directory")
    page.get_by_role("link", name=re.compile("Smart Street Light with Arduino")).click()
    button("Version history").click()
    button("Open version 1").click()
    button("Mark lesson complete").click()
    button("Test an input and observe its output").click()
    button("Complete virtual method").click()
    button("Hardware method").click()
    button("Complete hardware method").click()
    expect(page.get_by_text("2 of 3 activities completed", exact=False)).to_be_visible()
    button("Review your investigation").click()
    page.get_by_role("radio", name="True", exact=True).check()
    button("Submit preview attempt").click()
    page.get_by_role("radio", name="False", exact=True).check()
    button("Submit preview attempt").click()
    expect(page.get_by_text("Last score 0% · Best score 100% · Passed", exact=True)).to_be_visible()
    expect(page.get_by_text("Certificate requirements met", exact=False)).to_be_visible()
    capture("enrolled")
    button("Public page preview").click()
    expect(page.get_by_label("Public course page preview")).to_be_visible()
    assert not page.get_by_text("An input change can affect the system output.", exact=True).count()
    assert not page.get_by_text("Sample input reading", exact=True).count()
    capture("public")
    button("Create draft revision").click()
    expect(page.get_by_text("Draft · Working version 2", exact=True)).to_be_visible()
    button("Curriculum editor").click()
    button("Move module 2 up").click()
    button("Validate course").click()
    expect(page.get_by_text("prerequisite that appears earlier", exact=False)).to_be_visible()
    button("Move module 1 down").click()
    button("Validate course").click()
    expect(page.get_by_text("Course validation passed.", exact=True)).to_be_visible()
    if width == 1440:
        handle = page.get_by_test_id("module-handle-0")
        handle.evaluate("(element) => scrollBy(0, element.getBoundingClientRect().top - 100)")
        handle.drag_to(page.get_by_test_id("module-handle-1"))
        expect(page.get_by_label("Module 1 title")).to_have_value("Review")
        button("Move module 1 down").click()
    page.get_by_role("button", name=re.compile("Test an input and observe its output.*Virtual practical")).click()
    button("Practical").click()
    expect(page.get_by_label("Hardware model")).to_have_value("Hardware optional")
    capture("curriculum")
    button("Resources").click()
    expect(page.get_by_label("Inline code")).to_have_value("print(42)  # fictional reading")
    page.get_by_role("button", name=re.compile("Review your investigation.*Final assessment")).click()
    button("Assessment").click()
    expect(page.get_by_role("spinbutton", name="Passing score (%)")).to_be_visible()
    if width in (390, 1440):
        button("Add question").click()
        group = page.get_by_role("group", name="Question 2")
        group.get_by_label("Question type").select_option("Multiple select")
        group.get_by_label("Question prompt").fill("Choose the inputs.")
        group.get_by_label("Option 1", exact=True).fill("Sensor")
        group.get_by_label("Option 2", exact=True).fill("Motor")
        group.get_by_role("checkbox", name="Correct option 1").check()
        group.get_by_label("Answer explanation").fill("The sensor provides input.")
        group.get_by_role("spinbutton", name="Points").fill("3")
        capture("assessment")
    button("Submit for review").click()
    expect(page.get_by_text("Under Review · Working version 2", exact=True)).to_be_visible()
    if owner:
        button("Mark ready to publish").click()
        button("Publish sample version").click()
        expect(page.get_by_text("Published · Working version 2", exact=True)).to_be_visible()
        button("Version history").click()
        expect(button("Open version 2")).to_be_visible()
        button("Open version 1").click()
        expect(page.get_by_text("Certificate requirements met", exact=False)).to_be_visible()
    else:
        assert not button("Mark ready to publish").count()
        assert not button("Archive course").count()
        page.goto(base + "courses&course=course-iot-beginners")
        expect(page.get_by_text("Super Admin approval is required to publish.", exact=True)).to_be_visible()
        assert not button("Publish sample version").count()

    page.goto(base + "courses")
    button("Create course").click()
    button("Validate course").click()
    expect(page.get_by_text("Title is required.", exact=True)).to_be_visible()
    page.get_by_label("Course title").fill("Fictional Design Lab")
    page.get_by_label("Course description (English)").fill("Explore a sample concept.")
    page.get_by_label("Learning outcomes").fill("Test a prototype.")
    page.get_by_label("Category").select_option("Robotics")
    page.get_by_label("Difficulty").select_option("Beginner")
    page.get_by_label("Duration").fill("1 hour")
    page.get_by_label("Thumbnail", exact=True).select_option("intro-to-robotics")
    page.get_by_label("Overview video").select_option("intro-to-robotics")
    button("Curriculum editor").click()
    button("Add module").click()
    page.get_by_label("Module 1 title").fill("Explore")
    page.get_by_label("New lesson type in module 1").select_option("Project")
    button("Add lesson").click()
    page.get_by_label("Lesson title").fill("Plan a sample project")
    page.get_by_label("Lesson content and instructions").fill("Write two steps to test a sample idea.")
    button("Validate course").click()
    expect(page.get_by_text("Course validation passed.")).to_be_visible()
    button("Duplicate course").click()
    expect(page.get_by_label("Course title")).to_have_value("Fictional Design Lab (copy)")
    if owner:
        button("Archive course").click()
        expect(page.get_by_text("Archived · Working version 1")).to_be_visible()

    page.goto(base + "certificates")
    expect(page.get_by_role("heading", name="Certificates", exact=True)).to_be_visible()
    page.get_by_label("Certificate status").select_option("Issued")
    page.get_by_label("School", exact=True).select_option("willow")
    expect(page.get_by_role("heading", name="Aarav Sharma", exact=True)).to_be_visible()
    capture("certificates")
    page.get_by_role("checkbox", name="Select Aarav Sharma certificate").check()
    page.get_by_role("checkbox", name="Select Meera Singh certificate").check()
    if width in (390, 1440):
        with page.expect_download() as download:
            button("Download selected (2)").click()
        assert download.value.path().read_bytes().startswith(b"%PDF")
        if owner and width == 1440 and CAPTURES:
            Path(CAPTURES, "bulk-certificate-samples.pdf").write_bytes(download.value.path().read_bytes())
    page.get_by_label("Search student or certificate ID").fill("Aarav")
    button("Correct name").click()
    expect(button("Confirm correct")).to_be_disabled()
    page.get_by_label("Corrected learner name").fill("Aarav Sample")
    page.get_by_label("Reason", exact=True).fill("Preview spelling correction")
    button("Confirm correct").click()
    expect(page.get_by_role("heading", name="Aarav Sample", exact=True)).to_be_visible()
    if owner:
        button("Revoke sample").click()
        page.get_by_label("Reason", exact=True).fill("Preview reissue workflow")
        button("Confirm revoke").click()
        page.get_by_label("Certificate status").select_option("Revoked")
        expect(page.get_by_role("heading", name="Aarav Sample", exact=True)).to_be_visible()
        assert not button("Download PDF").count()
        button("Reissue sample").click()
        page.get_by_label("Reason", exact=True).fill("Approved sample replacement")
        button("Confirm reissue").click()
        page.get_by_label("Certificate status").select_option("Issued")
        expect(page.get_by_role("heading", name="Aarav Sample", exact=True)).to_be_visible()
        page.get_by_label("Search student or certificate ID").clear()
        page.get_by_label("Certificate status").select_option("Eligible")
        button("Issue sample").first.click()
        page.get_by_label("Reason", exact=True).fill("Confirmed fictional completion")
        button("Confirm issue").click()
        expect(page.get_by_text("Issue recorded for a sample certificate.", exact=False)).to_be_visible()
    else:
        assert not button("Revoke sample").count() and not button("Issue sample").count() and not button("Reissue sample").count()
    print("Course administration passed", role, width, flush=True)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in map(int, os.environ.get("COURSE_ADMIN_WIDTHS", "320,390,768,1024,1440").split(",")):
        for role in os.environ.get("COURSE_ADMIN_ROLES", "super-admin,platform-admin").split(","):
            page = browser.new_page(viewport={"width": width, "height": 920}, accept_downloads=True)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            verify(page, role, width)
            assert not errors, errors
            page.close()
