"""Run against npm run preview:student with fictional student accounts."""
import base64
import os
from datetime import date
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root = "http://127.0.0.1:3055"
home = root + "/dashboard/student/"
captures = os.getenv("SERVICES_CAPTURES")
expect.set_options(timeout=30000)


def navigate(scenario, section=""):
    page.goto(home+"?preview="+scenario+"&section="+section, wait_until="domcontentloaded")
    expect(page.get_by_role("combobox", name="Preview")).to_be_visible()


def nav(label):
    if width<1024:
        page.get_by_role("button", name="More", exact=True).click()
    page.get_by_role("link", name=label, exact=True).click()


def capture(label):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if captures and width in [1440,390]:
        page.evaluate("document.fonts.ready")
        page.screenshot(path=Path(captures)/f"{label}-{width}.png", full_page=True)


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width in map(int, os.getenv("SERVICES_WIDTHS", "1440,390,320,768,1024").split(",")):
        context=browser.new_context(viewport={"width":width,"height":900},accept_downloads=True)
        page=context.new_page()
        page.set_default_timeout(45000)
        errors=[]
        page.on("pageerror", lambda error:errors.append(str(error)))
        navigate("personal")
        nav("My Certificates")
        expect(page.get_by_role("heading", name="My Certificates")).to_be_visible()
        expect(page.get_by_text("Issued sample",exact=True)).to_be_visible()
        capture("certificates")
        page.get_by_role("button",name="View Certificate").click()
        dialog=page.get_by_role("dialog",name="View Certificate")
        art=dialog.get_by_role("img")
        expect(art).to_be_visible()
        expect(art).to_have_attribute("alt","Watermarked certificate sample for Ananya Rao · Build an RGB Mood Lamp")
        capture("certificate-preview")
        with page.expect_download() as download:
            dialog.get_by_role("button",name="Download PDF").click()
        pdf=download.value
        assert pdf.suggested_filename=="SB-DEMO-P-RGB-PWM-sample.pdf"
        assert pdf.path().read_bytes().startswith(b"%PDF")
        if captures and width==1440:
            Path(captures,"issued-sample.pdf").write_bytes(pdf.path().read_bytes())
            Path(captures,"certificate-artwork.png").write_bytes(base64.b64decode(art.get_attribute("src").split(",",1)[1]))
        expect(dialog.get_by_role("link",name="Open verification page")).to_have_attribute("href","/verify-certificate/?id=SB-DEMO-P-RGB-PWM")
        dialog.get_by_role("link", name="Open verification page").click()
        expect(page.get_by_role("status").filter(has_text="cannot verify a credential")).to_be_visible()
        assert "Ananya" not in page.locator("main").inner_text()
        page.get_by_label("Certificate ID").fill("sb-unknown-0001")
        page.get_by_role("button",name="Check ID").click()
        expect(page.get_by_role("status").filter(has_text="currently unavailable")).to_be_visible()

        navigate("certificate+eligible","My+certificates")
        expect(page.get_by_text("Eligible",exact=True)).to_be_visible()
        page.get_by_role("button",name="Review certificate name").click()
        page.get_by_label("Name on certificate").fill("Ananya Sample")
        page.get_by_role("button",name="Apply Sample Name").click()
        expect(page.get_by_text("Ananya Sample",exact=True)).to_be_visible()
        page.reload(wait_until="domcontentloaded")
        expect(page.get_by_text("Ananya Sample",exact=True)).to_be_visible()
        assert not page.get_by_role("button",name="Download PDF").count()

        navigate("certificate+pending","My+certificates")
        expect(page.get_by_text("Pending issuance",exact=True)).to_be_visible()
        assert not page.get_by_role("button",name="Download PDF").count()
        navigate("archived+certificate","My+certificates")
        expect(page.get_by_role("button",name="Download PDF")).to_be_visible()
        expect(page.get_by_text("Ananya Rao",exact=True)).to_be_visible()
        page.get_by_role("link", name="Request an issued certificate correction").click()
        expect(page.locator('select[name="Issue type"]')).to_have_value("Certificate")
        expect(page.locator('select[name="Course"]')).to_have_value("Build an RGB Mood Lamp")
        issues = page.locator('select[name="Issue type"] option').all_text_contents()
        assert set(["Course access","Lesson playback","Practical activity","Technical issue","Assessment","Certificate","Account or renewal","Kit or components"]).issubset(issues)
        navigate("new+personal","My+certificates")
        expect(page.get_by_role("heading",name="No certificates yet")).to_be_visible()

        navigate("personal")
        nav("Account Settings")
        expect(page.get_by_role("heading",name="Account Settings")).to_be_visible()
        capture("personal-settings")
        page.get_by_label("Email",exact=True).fill("another@example.invalid")
        page.get_by_role("button",name="Review Profile Changes").click()
        expect(page.get_by_role("dialog",name="Verify email change")).to_be_visible()
        page.keyboard.press("Escape")
        page.get_by_role("button",name="Change Password").click()
        expect(page.get_by_role("dialog",name="Change password")).to_be_visible()
        page.keyboard.press("Escape")
        page.get_by_role("button",name="Request Account Deletion").click()
        expect(page.get_by_role("link",name="Open Email Draft")).to_have_attribute("href","mailto:stembotica@gmail.com?subject=Account%20deletion%20request")
        page.keyboard.press("Escape")

        navigate("expiring+soon","My+courses")
        card=page.locator("article").first
        expiry=card.locator("time").get_attribute("datetime")
        card.get_by_role("button",name="Renew Access").click()
        expected=date.fromisoformat(expiry).replace(year=date.fromisoformat(expiry).year+1)
        expect(page.get_by_role("dialog").get_by_text(expected.strftime("%-d %b %Y"),exact=False)).to_be_visible()
        page.keyboard.press("Escape")
        expect(card.locator("time")).to_have_attribute("datetime",expiry)

        navigate("expired","My+courses")
        page.get_by_role("button",name="Renew Access").click()
        next_year=date.today().replace(year=date.today().year+1)
        expect(page.get_by_role("dialog").get_by_text(next_year.strftime("%-d %b %Y"),exact=False)).to_be_visible()
        page.get_by_role("link",name="Get renewal assistance").click()
        expect(page.locator('select[name="Issue type"]')).to_have_value("Account or renewal")
        expect(page.locator('select[name="Course"]')).to_have_value("Introduction to IoT")

        navigate("school","Account+settings")
        expect(page.get_by_text("sample-student-08b",exact=True)).to_be_visible()
        assert not page.get_by_label("Email",exact=True).count()
        assert not page.get_by_role("heading",name="Order history").count()
        capture("school-settings")
        page.get_by_role("button", name="Change Password").click()
        expect(page.get_by_role("dialog").get_by_text("school coordinator",exact=False)).to_be_visible()
        page.keyboard.press("Escape")
        navigate("school","My+courses")
        page.get_by_role("tab",name="Expired").click()
        page.get_by_role("button",name="Contact School").click()
        expect(page.get_by_role("dialog").get_by_text("Willow Grove School",exact=False)).to_be_visible()
        assert not page.get_by_role("link",name="Get renewal assistance").count()
        page.keyboard.press("Escape")
        navigate("school","My+certificates")
        expect(page.get_by_text("Aarav Sharma",exact=True)).to_be_visible()
        assert not page.get_by_role("button",name="Review certificate name").count()
        navigate("school","Account+settings")
        page.locator('section[aria-label="Student account details"]').get_by_role("button",name="Sign out").click()
        expect(page.get_by_role("tab",name="School Account")).to_be_visible()
        assert not errors, errors
        print("Student services passed",width,flush=True)
        context.close()
    browser.close()
