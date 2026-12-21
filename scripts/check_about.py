"""Check the exported About page or its live Pages URL with Python Playwright."""
import os
import sys
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright

base = sys.argv[1].rstrip("/") + "/"
steps = {
    "Observe": "judging distance",
    "Imagine": "warns the driver",
    "Build": "ultrasonic sensor, Arduino and buzzer",
    "Test": "Move the obstacle closer",
    "Improve": "warning distance and buzzer pitch",
}
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in [1440, 1024, 768, 390, 320]:
        page = browser.new_page(viewport={"width": width, "height": 900}, reduced_motion="reduce")
        page.set_default_timeout(8000)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        assert page.goto(base + "about/", wait_until="networkidle").ok
        main = page.locator("main")
        assert " ".join(main.locator("h1").inner_text().split()) == "From Roots to Rockets"
        assert main.locator("section").count() == 8
        assert page.locator("head link[rel=canonical]").get_attribute("href").endswith("/STEMBotica/about/")
        assert not any(x in main.inner_text().lower() for x in ("ghaziabad", "shipping", "muradnagar"))
        assert main.locator("img").count() == 5
        assert main.locator("img").first.get_attribute("src").endswith("/about/circuit-team.webp")
        assert page.locator('meta[property="og:image"]').first.get_attribute("content").endswith("/about/circuit-team.webp")
        assert main.locator("img").nth(1).get_attribute("src").endswith("/about/instruction.webp")
        assert main.locator("img").nth(3).get_attribute("src").endswith("/about/student-project.webp")
        for photo in main.locator("img").all():
            photo.scroll_into_view_if_needed()
            photo.evaluate("img=>img.decode()")
            assert photo.get_attribute("alt")
        assert page.locator("footer").is_visible()
        links = main.locator("section a:not(nav a)").all()
        assert [urljoin(base, link.get_attribute("href")).rstrip("/") for link in links] == [
            base + path for path in ["courses","courses","for-schools","kits","contact"]
        ]
        stages = main.locator("ol li")
        assert stages.locator("h3").all_text_contents() == ["Discover","Explore","Create","Innovate","Achieve"]
        assert stages.locator("svg:visible").count() >= 5
        start, end = (x.bounding_box() for x in (stages.first, stages.last))
        assert end["y"] > start["y"] if width < 768 else end["x"] > start["x"]
        assert "Strong foundations. Limitless possibilities." in main.inner_text()
        assert len(set(main.locator("img").evaluate_all("imgs=>imgs.map(i=>i.currentSrc)"))) == 5
        skills = main.locator("section").nth(5).locator("ul li")
        assert skills.locator("svg").count() == 6
        assert len({item.bounding_box()["y"] for item in skills.all()}) == (1 if width >= 1024 else 2 if width >= 640 else 3)
        status = main.locator("figcaption")
        for name, description in steps.items():
            button = main.get_by_role("button", name=name, exact=True)
            button.press("Enter")
            assert button.get_attribute("aria-pressed") == "true"
            assert main.locator('button[aria-pressed="true"]').count() == 1
            assert description in main.locator("#step-description").inner_text()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            if name == "Test":
                distance = main.get_by_role("slider", name="Obstacle distance")
                distance.press("End")
                assert "Buzzer off" in status.inner_text()
                distance.press("Home")
                assert "Buzzer on" in status.inner_text()
                distance.press("ArrowRight")
            if name == "Improve":
                threshold = main.get_by_role("slider", name="Warning distance")
                threshold.press("Home")
                assert "Buzzer off" in status.inner_text()
                threshold.press("ArrowRight")
                assert "Buzzer on" in status.inner_text()
                main.get_by_role("slider", name="Buzzer frequency").press("End")
                assert "2400 Hz" in status.inner_text()
        restart = main.get_by_role("button", name="Start Again")
        restart.press("Enter")
        assert main.locator('[data-state=visited]').count() == 0
        assert main.locator('[data-state=active]').inner_text() == "Observe"
        assert main.get_by_role("slider").count() == 0
        main.get_by_role("button", name="Improve", exact=True).click()
        assert main.locator('[data-state=visited]').count() == 1
        assert main.locator('[data-state=upcoming]').count() == 3
        assert [control.input_value() for control in main.get_by_role("slider").all()] == ["85", "45", "1000"]
        assert "Buzzer off" in status.inner_text()
        restart.click()
        for index, name in enumerate(list(steps)[1:], 1):
            main.get_by_role("button", name="Next Step").press("Enter")
            assert main.locator('[data-state=active]').inner_text() == name
            assert main.locator('[data-state=visited]').count() == index
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        restart.click()
        assert main.get_by_role("slider").count() == 0
        assert not errors, errors
        print("Passed", width, flush=True)
        page.close()
    browser.close()
