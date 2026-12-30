"""Exercise isolated lesson player fixtures in the loopback development server."""
import os
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
expect.set_options(timeout=15000)

root = "http://127.0.0.1:3055/dashboard/student/"
captures = os.getenv("LESSON_CAPTURES")


def capture(label):
    if captures and width in (390, 1440):
        page.evaluate("document.fonts.ready")
        page.evaluate("scrollTo(0,0)")
        page.screenshot(path=Path(captures) / f"{label}-{width}.png")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width in (1440, 390, 320, 768, 1024):
        context = browser.new_context(viewport={"width": width, "height": 900}, accept_downloads=True,
                                      permissions=["clipboard-read", "clipboard-write"])
        page = context.new_page()
        page.set_default_navigation_timeout(60000)
        page.set_default_timeout(45000)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(root+"?preview=personal")
        page.get_by_role("link", name="Resume Learning").click()
        title = page.locator("#lesson-title")
        expect(title).to_have_text("Testing the ultrasonic sensor")
        expect(page.get_by_label("Autoplay next lesson")).not_to_be_checked()
        page.get_by_role("button", name="Course Overview").click()
        expect(page.get_by_role("link",name="Watch the public course introduction")).to_have_attribute("href", "/courses/intro-to-robotics/#overview")
        page.get_by_role("button", name="Hide Course Overview").click()
        video = page.locator("video")
        expect(video).to_have_attribute("controls", "")
        page.wait_for_function("document.querySelector('video').readyState >= 1")
        page.get_by_label("Speed").select_option("1.5")
        assert video.evaluate("e=>e.playbackRate") == 1.5
        page.get_by_role("button", name="Forward 10 seconds").click()
        page.wait_for_function("document.querySelector('video').currentTime >= 9")
        page.reload()
        expect(title).to_have_text("Testing the ultrasonic sensor")
        page.wait_for_function("document.querySelector('video').currentTime >= 9")
        expect(page.locator("track")).to_have_attribute("kind", "captions")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        if width >= 1024:
            page.get_by_role("button", name="Hide curriculum").click()
            expect(page.locator("#desktop-curriculum")).to_be_hidden()
            page.get_by_role("button", name="Show curriculum").click()
        else:
            expect(page.get_by_role("button", name="Hide curriculum", include_hidden=True)).to_be_hidden()
            page.locator("summary").get_by_text("Course Curriculum").click()
            expect(page.locator("details").get_by_text("Complete the project first")).to_be_visible()
        capture("lesson-video")
        page.get_by_role("button",name="Complete & Next").click()
        expect(title).to_have_text("Test an input")
        expect(page.get_by_role("tab",name="Virtual Practical")).to_have_attribute("aria-selected","true")
        expect(page.get_by_role("link",name="Open Wokwi")).to_have_attribute("target","_blank")
        page.get_by_role("tab",name="Virtual Practical").press("ArrowRight")
        expect(page.get_by_role("tab",name="Hardware Practical")).to_have_attribute("aria-selected","true")
        expect(page.get_by_role("link",name="View optional compatible kit")).to_be_visible()
        capture("lesson-hardware")
        page.get_by_role("button",name="Copy Code").click()
        expect(page.get_by_role("status").filter(has_text="Code copied.")).to_be_visible()
        with page.expect_download() as download:
            page.get_by_role("button",name="Download Code").click()
        assert download.value.suggested_filename=="sample-readings.py"
        with page.expect_download() as worksheet:
            page.get_by_role("button",name="Observation worksheet").click()
        assert worksheet.value.suggested_filename=="observation-worksheet.txt"
        for label in ["I ran the test.","I recorded the results.","I checked the results against my prediction."]:
            page.get_by_label(label).check()
        page.get_by_role("button",name="Complete & Next").click()
        expect(title).to_have_text("Build a repeatable test")
        expect(page.get_by_role("progressbar")).to_have_attribute("value","10")
        expect(page.get_by_role("button",name="Next Lesson",exact=True)).to_be_disabled()
        page.get_by_role("button",name="Previous Lesson").click()
        page.get_by_role("tab",name="Hardware Practical").click()
        page.get_by_role("button",name="Complete & Next").click()
        expect(page.get_by_role("progressbar")).to_have_attribute("value","10")
        page.get_by_role("button",name="Next Question").click()
        page.get_by_label("True",exact=True).check()
        page.get_by_role("button",name="Submit Assessment").click()
        page.get_by_role("button",name="Confirm Submission").click()
        page.get_by_role("button",name="Continue",exact=True).click()
        expect(title).to_have_text("Check your understanding")
        expect(page.get_by_role("link",name="Student Support")).to_have_attribute("href","/contact/?topic=student&product=intro-to-robotics&issue=assessment#enquiry")
        page.get_by_role("link",name="Back to My Courses").click()
        expect(page.get_by_role("heading",name="My Courses")).to_be_visible()
        page.goto(root+"?preview=ready+to+start")
        page.get_by_role("link",name="Start Learning").click()
        expect(title).to_have_text("Your first Python program")
        page.get_by_label("One input at a time").check()
        page.get_by_role("button",name="Check Answer").click()
        page.get_by_label("Autoplay next lesson").check()
        page.locator("video").evaluate("v=>v.dispatchEvent(new Event('ended',{bubbles:true}))")
        expect(title).to_have_text("Reading a sensor")
        for flavor,course in [("ready+to+start","course-coding-python"),("renewed","course-iot-beginners")]:
            page.goto(root+f"?preview={flavor}&learn={course}")
            if width<1024:
                page.locator("summary").get_by_text("Course Curriculum").click()
            target = page.get_by_role("button",name=re.compile("^Test an input"))
            module = page.get_by_role("button",name=re.compile("Module 2 · (Getting started|Connectivity)"))
            if module.get_attribute("aria-expanded") == "false":
                module.click()
            target.click()
            expect(page.get_by_role("tab")).to_have_count(0)
            expect(page.get_by_role("link",name="Open the Python shell" if flavor.startswith("ready") else "View optional compatible kit")).to_be_visible()
        page.goto(root+"?preview=all+completed")
        page.get_by_role("link",name="Review Course").click()
        expect(title).to_have_text("Check your understanding")
        for query in ("preview=expired&learn=course-iot-beginners","preview=school&learn=course-intro-robotics"):
            page.goto(root+"?"+query)
            expect(page.get_by_role("heading",name="Course unavailable")).to_be_visible()
        page.goto(root+"?preview=school")
        page.get_by_role("link",name="Resume Learning").click()
        expect(title).to_have_text("Reading light levels")
        expect(page.get_by_role("progressbar")).to_have_attribute("value","3")
        capture("school-lesson")
        assert not errors, errors
        print("Player passed",width,flush=True)
        context.close()
    browser.close()
