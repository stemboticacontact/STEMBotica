"""Exercise the exported Contact page without opening a mail or WhatsApp draft."""
import os
import sys
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright

base = sys.argv[1].rstrip("/") + "/"
address = "stembotica@gmail.com"
wa = "https://wa.me/919520559669"
topics = {
    "Course Enquiries": ["Interested course"],
    "Student Support": ["Course", "Lesson", "Issue type"],
    "STEM Kits": ["Kit name", "Issue type"],
    "Orders & Payments": ["Order ID", "Issue type"],
    "General Enquiries": ["Subject"],
}
message = "Can I use A+B & C? #1 50%\nSensors — café"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in [1440, 1024, 768, 390, 320]:
        p = browser.new_page(viewport={"width": width, "height": 900}, reduced_motion="reduce")
        p.set_default_timeout(10000)
        errors = []
        p.on("pageerror", lambda error: errors.append(str(error)))
        p.add_init_script("""Object.defineProperty(navigator,'clipboard',{value:{
            writeText:async text=>{if(window.failCopy)throw Error();window.copied=text}}})""")
        assert p.goto(base+"contact/", wait_until="networkidle").ok
        main = p.locator("main")
        assert main.locator("h1").inner_text() == "How Can We Help You?"
        assert main.get_by_text("Chat on WhatsApp").get_attribute("href") == wa
        assert main.locator("aside").get_by_text("+91 95205 59669").get_attribute("href") == wa
        assert main.locator("aside nav a").count() == 4
        for area in ["aside","footer"]:
            assert p.locator(area).get_by_text(address).get_attribute("href") == "mailto:"+address
        main.get_by_role("link",name="Send an Enquiry",exact=True).first.click()
        p.wait_for_url("**/#enquiry")
        form = main.locator("form")
        dialog = main.locator("dialog")
        review = form.get_by_text("Review Enquiry")
        name = form.locator("input[name=Name]")
        phone = form.locator("input[type=tel]")
        email = form.locator("input[type=email]")
        category = form.locator("select").first
        review.click()
        assert not dialog.is_visible() and name.evaluate("x=>!x.validity.valid")
        name.fill("Test Learner")
        assert category.evaluate("x=>!x.validity.valid")
        category.select_option("Student Support")
        form.locator("textarea").fill("  ")
        review.click()
        assert not dialog.is_visible()
        form.locator("textarea").fill(message)
        review.click()
        assert not dialog.is_visible()
        email.fill("bad@host")
        review.click()
        assert not dialog.is_visible()
        email.fill("")
        phone.fill("123abc")
        review.click()
        assert not dialog.is_visible()
        phone.fill("+91 90000 00000")
        for index,(topic,fields) in enumerate(topics.items()):
            main.get_by_role("button",name=topic).click()
            assert category.input_value() == topic
            assert main.locator("#enquiry").evaluate("e=>document.activeElement===e")
            assert form.locator("input,select").count() == 4+len(fields)
            if index == 1:
                email.fill("test+learn@example.org")
                phone.fill("")
            expected = []
            for field in fields:
                control = form.locator(f'[name="{field}"]')
                if control.evaluate("x=>x.tagName") == "SELECT":
                    assert control.locator("option").count() > 1
                    control.select_option(index=1)
                else:
                    control.fill("Example #7 & A+B")
                expected.append(field+": "+control.input_value())
            review.click()
            dialog.wait_for()
            draft = dialog.locator("textarea").input_value()
            assert topic in draft and message in draft and all(x in draft for x in expected)
            assert ("Phone number" in draft) == (index == 0)
            assert ("test+learn@example.org" in draft) == (index > 0)
            assert ("Lesson: " in draft) == (index == 1)
            chat = dialog.get_by_text("Continue on WhatsApp").get_attribute("href")
            mail = dialog.get_by_text("Send via Email").get_attribute("href")
            assert chat.split("?")[0] == wa and parse_qs(urlsplit(chat).query)["text"] == [draft]
            assert mail.split("?")[0] == "mailto:"+address
            params = parse_qs(urlsplit(mail).query)
            assert params["body"] == [draft] and topic in params["subject"][0]
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
            assert dialog.evaluate("d=>d.scrollWidth<=d.clientWidth")
            dialog.get_by_text("Copy Enquiry").click()
            assert p.evaluate("window.copied") == draft
            if index == 4:
                p.evaluate("window.failCopy=true")
                dialog.get_by_text("Copy Enquiry").click()
                assert "highlighted" in dialog.get_by_role("status").inner_text()
            dialog.get_by_text("Edit Details").click()
            assert not dialog.is_visible() and form.locator("textarea").input_value() == message
        assert main.locator("details").count() == 7
        for question in main.locator("summary").all():
            question.click()
            assert question.evaluate("s=>s.parentElement.open")
        main.get_by_role("link",name="School Partnerships").click()
        p.wait_for_url("**/for-schools/#school-enquiry")
        assert p.locator("#school-enquiry").is_visible()
        assert not errors, errors
        print("Passed",width,flush=True)
        p.close()
    p = browser.new_page()
    for policy in ["terms","privacy","refund"]:
        assert p.goto(base+"legal/"+policy+"/").ok
        assert p.locator("main").get_by_text(address).get_attribute("href") == "mailto:"+address
    browser.close()
