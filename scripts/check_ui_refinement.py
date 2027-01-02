"""Check interaction changes in Part 8.9A against the loopback preview."""
import os
from playwright.sync_api import expect, sync_playwright

ROOT = "http://127.0.0.1:3055"
expect.set_options(timeout=22000)


def verify(page, width):
    def button(name):
        return page.get_by_role("button", name=name, exact=True)

    def visit(route):
        page.goto(ROOT + route, wait_until="networkidle", timeout=65000)

    visit("/courses/")
    trigger = button("Search courses and STEM kits")
    trigger.click()
    dialog = page.get_by_role("dialog", name="Search courses and STEM kits")
    expect(dialog.get_by_role("textbox")).to_be_focused()
    page.keyboard.press("Escape")
    expect(dialog).to_have_count(0)
    expect(trigger).to_be_focused()
    button("Filters").click()
    expect(page.locator("#catalogue-options")).to_be_visible()
    button("Filters").click()
    expect(page.locator("#catalogue-options")).to_be_hidden()

    visit("/dashboard/student/?preview=personal&learn=course-intro-robotics")
    lesson = page.locator("#lesson-title")
    expect(lesson).to_have_text("Testing the ultrasonic sensor")
    page.wait_for_function("document.querySelector('video').readyState >= 1")
    page.locator("video").dispatch_event("waiting")
    expect(page.get_by_text("Loading video…", exact=True)).to_be_hidden()
    if width < 1024:
        curriculum = page.locator("details").filter(has_text="Course Curriculum")
        summary = curriculum.locator("summary")
        assert summary.bounding_box()["y"] < lesson.bounding_box()["y"]
        summary.click()
        expect(curriculum).to_have_attribute("open", "")
        curriculum.get_by_role("button", name="Checking the output Video · Completed").click()
        expect(curriculum).not_to_have_attribute("open", "")
        expect(lesson).to_have_text("Checking the output")
        expect(lesson).to_be_focused()
    else:
        assert page.locator("#desktop-curriculum").evaluate("e => getComputedStyle(e).position") == "sticky"

    visit("/cart/")
    button("Load sample course and kit").click()
    page.get_by_role("link", name="Proceed to checkout").click()
    page.get_by_role("link", name="Sign in to continue").click()
    button("Use sample personal account").click()
    button("Fill sample details").click()
    button("Review payment handoff").click()
    heading = page.get_by_role("heading", name="Payment handoff preview ready")
    expect(heading).to_be_focused()
    expect(page.get_by_role("complementary", name="Order summary").get_by_label("Sample payment outcome")).to_be_visible()
    page.get_by_role("textbox", name="Billing name").fill("Sample Billing Change")
    expect(heading).to_have_count(0)
    expect(button("Review payment handoff")).to_be_visible()

    visit("/dashboard/super-admin/?view=reports")
    table = page.get_by_role("table").first
    expect(table).to_be_visible()
    assert table.get_by_role("columnheader").first.evaluate("e => getComputedStyle(e).position") == "sticky"
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

    visit("/dashboard/super-admin/?view=inventory")
    trigger = button("Adjust stock").first
    trigger.click()
    dialog = page.get_by_role("dialog")
    expect(dialog.get_by_role("button", name="Close dialog")).to_be_focused()
    page.keyboard.press("Escape")
    expect(dialog).to_have_count(0)
    expect(trigger).to_be_focused()


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in (320, 390, 768, 1024, 1440):
        page = browser.new_page(viewport={"width": width, "height": 900}, reduced_motion="reduce")
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        verify(page, width)
        assert not errors, errors
        page.close()
        print("UI refinement passed", width, flush=True)
    browser.close()
