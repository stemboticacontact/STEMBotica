"""Account UI checks. Only exercise private fixtures on a local testing build."""
import os
import sys
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

base = sys.argv[1].rstrip("/") + "/"
internal = "--testing" in sys.argv
if internal and urlsplit(base).hostname not in {"localhost", "127.0.0.1"}:
    raise ValueError("Use a loopback testing build")


def open_page(route):
    assert p.goto(base + route, wait_until="networkidle").ok
    assert p.get_by_text("Back to home").is_visible()
    assert p.locator("main aside").is_visible() == (width >= 768)
    assert p.get_by_text("Internal states").count() == int(internal)
    assert "demo" not in p.locator("body").inner_text().lower()
    assert submit.is_disabled() != internal
    assert p.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if "--capture" in sys.argv:
        p.screenshot(path=f"/tmp/{route.split('/')[0]}-{width}.png", full_page=True)


def passwords():
    p.fill("#newPassword", "short")
    p.fill("#confirm", "different")
    p.locator("#confirm").blur()
    expect(p.locator("[aria-invalid=true]")).to_have_count(2)
    for selector in ["#newPassword", "#confirm"]:
        p.fill(selector, "fictional test input")
    expect(p.locator("[aria-invalid=true]")).to_have_count(0)


def paste_code():
    code = p.locator("#otp")
    assert code.get_attribute("autocomplete") == "one-time-code"
    code.fill("1abc")
    code.blur()
    expect(code).to_have_attribute("aria-invalid", "true")
    code.evaluate("""el=>{const data=new DataTransfer();data.setData("text/plain","123 456");
        el.dispatchEvent(new ClipboardEvent("paste",{clipboardData:data,bubbles:true}))}""")
    expect(code).to_have_value("123456")
    assert p.get_by_text("Resend in", exact=False).is_disabled()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for width in [1440, 1024, 768, 390, 320]:
        p = browser.new_page(viewport={"width": width, "height": 900}, reduced_motion="reduce")
        p.set_default_timeout(10000)
        errors = []
        p.on("pageerror", lambda error: errors.append((p.url, str(error))))
        p.on("request", lambda r: errors.append(r.method) if r.method != "GET" or "fictional" in r.url else None)
        submit = p.locator("button[type=submit]")
        open_page("login/?returnTo=%2Fkits%2F")
        assert p.locator("#personal").get_attribute("aria-selected") == "true"
        assert p.get_by_text("Continue with Google").is_disabled()
        assert "returnTo=%2Fkits%2F" in p.get_by_text("Create an account").get_attribute("href")
        p.fill("#email", "bad")
        p.locator("#password").focus()
        expect(p.locator("#email")).to_have_attribute("aria-invalid", "true")
        p.get_by_label("Show password", exact=True).click()
        assert p.locator("#password").get_attribute("type") == "text"
        p.locator("#personal").press("ArrowRight")
        expect(p.locator("#school")).to_be_focused()
        assert p.locator("#username").is_visible()
        assert p.locator("#password").get_attribute("type") == "password"
        assert "coordinator" in p.locator("main").inner_text()
        assert not p.locator("main a, #email").count()
        assert not p.get_by_text("Continue with Google").count()
        if internal:
            submit.click()
            expect(p.locator("#username")).to_be_focused()
            p.fill("#username", "fictional")
            p.fill("#password", "fictional test input")
            for action in ["Cancel", "Continue here"]:
                submit.click()
                p.get_by_role("dialog").get_by_text(action).click()
                expect(p.locator("dialog")).to_have_count(0)
            p.locator("summary").click()
            for state in ["ended", "expired", "suspended"]:
                p.get_by_text(state, exact=True).click()
                expect(p.locator("main [role=status]")).to_contain_text(state)
            for disabled in [True, False]:
                p.get_by_text("Loading").click()
                assert submit.is_disabled() == disabled
        p.locator("#school").press("ArrowLeft")
        assert p.locator("#email").input_value() == ""
        open_page("register/?returnTo=https://example.org")
        assert "returnTo" not in p.get_by_text("Back to sign in").get_attribute("href")
        p.fill("#fullName","Fictional Learner")
        p.fill("#email","fictional@example.invalid")
        p.fill("#mobile","bad")
        p.locator("#mobile").blur()
        expect(p.locator("#mobile")).to_have_attribute("aria-invalid", "true")
        p.fill("#mobile","")
        passwords()
        if internal:
            submit.click()
            expect(p.locator("[name=terms]")).to_be_focused()
            p.check("[name=terms]")
            submit.click()
            paste_code()
            submit.click()
            expect(p.locator("h1")).to_have_text("Email verified")
        open_page("forgot-password/")
        p.fill("#email","fictional@example.invalid")
        if internal:
            submit.click()
            p.get_by_text("Change email").click()
            p.fill("#email","fictional2@example.invalid")
            submit.click()
            paste_code()
            if width == 1440:
                p.get_by_text("Resend code").click(timeout=40000)
                expect(p.locator("#otp")).to_have_value("")
                paste_code()
            submit.click()
            passwords()
            submit.click()
            expect(p.locator("h1")).to_have_text("Password updated")
        else:
            p.locator("#email").press("Enter")
            assert p.url.endswith("/forgot-password/")
            assert p.goto(base+"contact/",wait_until="networkidle").ok
            category = p.locator("form select").first
            category.select_option(label="Course Enquiries")
            chosen = p.locator("select[name='Interested course']").select_option(index=1)[0]
            category.select_option(label="General Enquiries")
            category.select_option(label="Student Support")
            expect(p.locator("select[name=Course]")).to_have_value(chosen)
        assert not errors, errors
        print("Passed", width, flush=True)
        p.close()
    browser.close()
