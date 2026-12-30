"""Check fictional student assessments against npm run preview:student."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
expect.set_options(timeout=15000)

root = "http://127.0.0.1:3055/dashboard/student/"
captures = os.getenv("ASSESSMENT_CAPTURES")
widths = [int(width) for width in os.getenv("ASSESSMENT_WIDTHS", "1440,390,320,768,1024").split(",")]


def button(name):
    return page.get_by_role("button", name=name, exact=True)


def submit(keep_reviewing=False):
    button("Submit Assessment").click()
    dialog = page.get_by_role("dialog")
    expect(dialog).to_be_visible()
    if keep_reviewing:
        dialog.get_by_role("button", name="Keep Reviewing").click()
        expect(dialog).to_have_count(0)
    else:
        dialog.get_by_role("button", name="Confirm Submission").click()
        expect(dialog).to_have_count(0)


def capture(label):
    if captures and width in (1440, 390):
        page.evaluate("document.fonts.ready")
        page.screenshot(path=Path(captures) / f"{label}-{width}.png", full_page=True)


with sync_playwright() as play:
    browser = play.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width in widths:
        context = browser.new_context(viewport={"width": width, "height": 900}, reduced_motion="reduce")
        page = context.new_page()
        page.set_default_timeout(25000)
        page.set_default_navigation_timeout(60000)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(root+"?preview=personal&learn=course-intro-robotics", wait_until="domcontentloaded")
        expect(page.locator("#lesson-title")).to_have_text("Testing the ultrasonic sensor")
        progress = page.get_by_role("progressbar")
        expect(progress).to_have_attribute("value", "8")
        page.get_by_label("One input at a time").check()
        button("Check Answer").click()
        expect(page.get_by_text("Correct.", exact=True)).to_be_visible()
        expect(progress).to_have_attribute("value", "8")
        button("Course Overview").click()
        expect(page.get_by_role("heading", name="Learning outcomes")).to_be_visible()
        expect(page.get_by_text("Certificate eligibility pending", exact=False)).to_be_visible()
        button("Hide Course Overview").click()
        button("Complete & Next").click()
        expect(page.locator("#lesson-title")).to_have_text("Test an input")
        expect(button("Complete & Next")).to_be_disabled()
        for label in ["I ran the test.", "I recorded the results.", "I checked the results against my prediction."]:
            page.get_by_label(label).check()
        button("Complete & Next").click()
        expect(progress).to_have_attribute("value", "10")
        button("Previous Lesson").click()
        page.get_by_role("tab", name="Hardware Practical").click()
        for label in ["I ran the test.", "I recorded the results.", "I checked the results against my prediction."]:
            page.get_by_label(label).check()
        button("Complete & Next").click()
        expect(progress).to_have_attribute("value", "10")
        expect(button("Complete & Next")).to_be_disabled()
        page.get_by_label("The input values").check()
        page.get_by_label("The order of your steps").check()
        button("Next Question").click()
        page.get_by_label("True", exact=True).check()
        submit()
        expect(page.get_by_role("heading", name="100% · Passed")).to_be_visible()
        button("Continue").click()
        expect(page.get_by_role("heading", name="Final Course Assessment")).to_be_visible()
        capture("final-assessment")
        button("Submit Assessment").click()
        expect(page.get_by_role("dialog").get_by_text("3 unanswered", exact=False)).to_be_visible()
        page.get_by_role("button", name="Keep Reviewing").click()
        expect(page.get_by_role("dialog")).to_have_count(0)
        page.get_by_label("Every input together").check()
        submit()
        expect(page.get_by_role("heading", name="0% · Not passed")).to_be_visible()
        expect(progress).to_have_attribute("value", "11")
        button("Retake Assessment").click()
        page.get_by_label("One input at a time").check()
        button("Next Question").click()
        page.get_by_label("The input values").check()
        page.get_by_label("The order of your steps").check()
        page.get_by_role("button", name="Question 3, unanswered").click()
        page.get_by_label("False", exact=True).check()
        submit()
        expect(page.get_by_role("heading", name="67% · Passed")).to_be_visible()
        expect(progress).to_have_attribute("value", "12")
        expect(page.get_by_text("Congratulations on completing the course!")).to_be_visible()
        expect(page.get_by_text("Certificate eligible", exact=True)).to_be_visible()
        capture("completion")
        page.get_by_role("link",name="View Certificate").click()
        expect(page.get_by_role("dialog")).to_be_visible()
        page.keyboard.press("Escape")
        expect(page.get_by_role("dialog")).to_have_count(0)
        page.go_back()
        button("Retake Assessment").click()
        submit()
        expect(page.get_by_text("Your earlier pass still counts", exact=False)).to_be_visible()
        expect(progress).to_have_attribute("value", "12")
        page.reload(wait_until="domcontentloaded")
        expect(page.get_by_text("Certificate eligible", exact=True)).to_be_visible()
        page.get_by_role("link", name="Back to My Courses").click()
        card = page.locator("article").filter(has=page.get_by_role("heading", name="Introduction to Robotics"))
        expect(card.get_by_role("link", name="Review Course")).to_be_visible()
        expect(card.get_by_role("link", name="View Certificate")).to_be_visible()

        page.goto(root+"?preview=ready+to+start&learn=course-coding-python", wait_until="domcontentloaded")
        expect(button("Complete & Next")).to_be_disabled()
        page.get_by_label("Autoplay next lesson").check()
        page.locator("video").evaluate("video=>video.dispatchEvent(new Event('ended',{bubbles:true}))")
        expect(page.get_by_text("Pass the knowledge check before autoplay can continue.")).to_be_visible()
        expect(progress).to_have_attribute("value", "0")
        page.get_by_label("One input at a time").check()
        button("Check Answer").click()
        expect(button("Complete & Next")).to_be_enabled()
        page.locator("video").evaluate("video=>video.dispatchEvent(new Event('ended',{bubbles:true}))")
        expect(page.locator("#lesson-title")).to_have_text("Reading a sensor")
        expect(progress).to_have_attribute("value", "0")

        page.goto(root+"?preview=school&learn=course-arduino-ldr", wait_until="domcontentloaded")
        expect(page.locator("#lesson-title")).to_have_text("Reading light levels")
        page.route("**/videos/arduino-basics-smart-street-light.mp4", lambda route: route.fulfill(status=404, body="Preview media unavailable"))
        page.reload(wait_until="domcontentloaded")
        expect(button("Retry Video")).to_be_visible(timeout=30000)
        page.unroute("**/videos/arduino-basics-smart-street-light.mp4")
        button("Retry Video").click()
        page.wait_for_function("document.querySelector('video')?.readyState >= 1")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert not errors, errors
        print("Assessments passed", width, flush=True)
        context.close()
    browser.close()
