"""Run against a Pages export. Only inspect WhatsApp links, never send a message."""
import os
from datetime import date, timedelta
import sys
from urllib.parse import parse_qs, urlparse

from playwright.sync_api import sync_playwright

base = sys.argv[1].rstrip("/") + "/for-schools/"
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in (1440, 1024, 768, 390, 320):
        page = browser.new_page(reduced_motion="reduce", viewport={"width": width, "height": 880})
        page.set_default_timeout(7000)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(base, wait_until="networkidle")
        main = page.locator("main")
        assert "Bring Hands-On STEM Learning to Your School" in main.locator("h1").inner_text().replace("\n", " ")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert main.locator("article").count() == 8
        assert main.get_by_text("What Happens Next?", exact=True).count() == 1
        assert main.get_by_text("Simplify school administration", exact=False).count() == 1
        assert main.get_by_text("Manage digital lessons", exact=False).count() == 1
        assert main.locator("details").count() == 10
        assert main.locator("form input[type=checkbox]").count() == 9
        if os.environ.get("SCHOOL_SCREENSHOTS"):
            page.screenshot(path=f"/tmp/schools-{width}.png", full_page=True)
        main.get_by_text("Explore Our Programmes").click()
        assert page.url.endswith("#programmes")
        main.get_by_text("View Gallery").click()
        dialog = main.get_by_role("dialog")
        first = dialog.locator("img").get_attribute("src")
        if dialog.get_by_label("Next image").count():
            page.keyboard.press("ArrowRight")
            assert first != dialog.locator("img").get_attribute("src")
            dialog.get_by_label("Previous image").click()
            assert first == dialog.locator("img").get_attribute("src")
        visited = []
        while dialog.locator("img").get_attribute("src") not in visited:
            photo = dialog.locator("img")
            photo.evaluate("img=>img.decode()")
            visited.append(photo.get_attribute("src"))
            if not dialog.get_by_label("Next image").count():
                break
            dialog.get_by_label("Next image").click()
        assert [path.split("/")[-1] for path in visited] == [
            "testing-led.webp", "arduino-session.webp", "circuit.webp",
            "powered-project.webp", "discovery.webp", "classroom.webp",
        ]
        hero = main.locator("img").first
        assert hero.get_attribute("src").endswith("/led-practical.webp")
        assert hero.evaluate("img => img.naturalWidth >= 1300")
        page.keyboard.press("Escape")
        assert not dialog.count()
        assert main.get_by_text("View Gallery").evaluate("e=>e===document.activeElement")
        for question in main.locator("summary").all():
            question.click()
            assert question.evaluate("e=>e.parentElement.open")
        form = main.locator("form")
        review = form.get_by_text("Review enquiry")
        review.click()
        assert not dialog.count()
        for key, value in [("Contact person","Test Contact"),("School name","A & B"),
                           ("City","Test City"),("Phone number","1234567890")]:
            form.get_by_label(key).fill(value)
        review.click()
        assert not dialog.count()
        service = form.get_by_label("STEM Lab Development")
        service.check()
        demo = form.get_by_label("Demo Workshop")
        preferred = form.get_by_label("Preferred workshop date")
        topic = form.get_by_label("Preferred topic")
        assert not preferred.is_visible() and not topic.is_visible()
        links = main.get_by_text("Request a Demo Workshop", exact=True)
        assert links.count() == 2
        for link in links.all():
            demo.uncheck()
            link.click()
            assert preferred.is_visible() and topic.is_visible()
            assert page.url.endswith("#school-enquiry") and demo.is_checked() and service.is_checked()
        for label, invalid, valid in [("Email", "bad", "test@example.org"),
                                      ("Phone number","123","9876543210"),
                                      ("Approximate student count","-1","30"),
                                      ("City","  ","Test City")]:
            field = form.get_by_label(label)
            field.fill(invalid)
            review.click()
            assert not dialog.count()
            field.fill(valid)
        form.get_by_label("Additional requirements").fill("Robots & circuits?")
        review.click()
        link = urlparse(dialog.get_by_text("Open WhatsApp").get_attribute("href"))
        assert (link.scheme, link.netloc, link.path) == ("https", "wa.me", "/919520559669")
        draft = parse_qs(link.query)["text"][0]
        assert all(term in draft for term in ["A & B","Demo Workshop","STEM Lab Development",
                                              "Robots & circuits?", "test@example.org", "9876543210"])
        assert "Designation" not in draft
        dialog.get_by_text("Edit details").click()
        assert service.is_checked() and demo.is_checked()
        assert "Preferred" not in draft
        today = date.fromisoformat(preferred.get_attribute("min"))
        assert today.isoformat() == page.evaluate("""() => new Intl.DateTimeFormat('sv-SE').format(new Date())""")
        preferred.fill((today - timedelta(days=1)).isoformat())
        review.click()
        assert preferred.evaluate("input=>input.validity.rangeUnderflow") and not dialog.count()
        topic.fill("Sensors & LEDs")
        for choice in (today, today + timedelta(days=5)):
            preferred.fill(choice.isoformat())
            review.click()
            text = parse_qs(urlparse(dialog.get_by_text("Open WhatsApp").get_attribute("href")).query)["text"][0]
            for detail in ("Preferred workshop date: " + choice.isoformat(), "Preferred topic: Sensors & LEDs"):
                assert detail in text and detail in dialog.inner_text()
            dialog.get_by_text("Edit details").click()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        demo.uncheck()
        assert not preferred.is_visible() and not topic.is_visible()
        review.click()
        assert "Preferred" not in dialog.inner_text() and "Demo Workshop" not in dialog.inner_text()
        dialog.get_by_text("Edit details").click()
        assert main.locator("img").evaluate_all("imgs=>imgs.every(i=>i.naturalWidth>0)")
        assert not errors, errors
        print("Passed", width, flush=True)
        page.close()
    browser.close()
