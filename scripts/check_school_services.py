"""Browser coverage for fictional school service reports and exports."""
import csv
import io
import os
import re
from pathlib import Path
from zipfile import ZipFile
from playwright.sync_api import expect, sync_playwright

root="http://127.0.0.1:3055/dashboard/school-admin/"
captures=os.getenv("SCHOOL_SERVICES_CAPTURES")
expect.set_options(timeout=25000)


def button(name):
    return page.get_by_role("button",name=name,exact=True)


def nav(name):
    if width<1024:
        menu=button("Menu")
        if menu.get_attribute("aria-expanded")=="false":
            menu.click()
    page.get_by_role("navigation",name="School workspace").get_by_role("link",name=name,exact=True).click()
    expect(page.get_by_role("heading",name=name,exact=True)).to_be_visible()


def shot(label):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if captures and width in (1440,390):
        page.evaluate("document.fonts.ready")
        page.evaluate("scrollTo(0,0)")
        page.screenshot(path=Path(captures)/f"{label}-{width}.png",full_page=True)


def download(name):
    with page.expect_download(timeout=40000) as request:
        button(name).click()
    return request.value.path().read_bytes()


def request_draft(name):
    button(name).click()
    expect(page.get_by_role("dialog").get_by_label("Request draft")).to_be_visible()


def close():
    page.keyboard.press("Escape")
    expect(page.get_by_role("dialog")).to_have_count(0)


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width in map(int,os.getenv("SCHOOL_SERVICES_WIDTHS","1440,390,320,768,1024").split(",")):
        context=browser.new_context(viewport={"width":width,"height":930},accept_downloads=True,reduced_motion="reduce")
        page=context.new_page()
        page.set_default_timeout(38000)
        page.set_default_navigation_timeout(65000)
        errors=[]
        page.on("pageerror",lambda error:errors.append(str(error)))
        page.goto(root+"?school=cedar",wait_until="domcontentloaded")
        expect(page.get_by_role("heading",name="School Dashboard")).to_be_visible()
        nav("Reports")
        shot("reports")
        page.get_by_label("Class",exact=True).select_option("8")
        page.get_by_label("Section",exact=True).select_option("B")
        page.get_by_label("Course",exact=True).select_option("Introduction to Robotics")
        data=list(csv.DictReader(io.StringIO(download("Export CSV for Excel").decode("utf-8-sig"))))
        assert {row["Student"] for row in data}=={"Aarav Sharma","Zoya Kapoor"}
        assert next(row for row in data if row["Student"]=="Zoya Kapoor")["Completion"]=="In progress"
        page.get_by_role("link",name="Zoya Kapoor",exact=True).click()
        expect(page.get_by_text("12 of 12",exact=True)).to_be_visible()
        expect(page.get_by_text("Requirements outstanding")).to_be_visible()
        expect(page.get_by_text("33%",exact=True)).to_be_visible()
        shot("academic-record")
        nav("Reports")
        for kind,key in [("Class-wise","Class and section"),("Course-wise","Course"),("Certificate","Certificate")]:
            page.get_by_label("Report type").select_option(kind)
            rows=list(csv.DictReader(io.StringIO(download("Export CSV for Excel").decode("utf-8-sig"))))
            assert rows and key in rows[0] and not any("Kavya" in repr(row) for row in rows)
        nav("Certificates")
        shot("certificates")
        expect(page.get_by_role("status").filter(has_text="2 issued certificates")).to_be_visible()
        expect(page.get_by_text("Diya Verma",exact=True)).to_have_count(0)
        pdf=page.get_by_role("button",name="Download PDF",exact=True).first
        with page.expect_download(timeout=40000) as request:
            pdf.click()
        assert request.value.path().read_bytes().startswith(b"%PDF")
        page.get_by_role("checkbox",name=re.compile("^Select Aarav")).check()
        page.get_by_role("checkbox",name=re.compile("^Select Meera")).check()
        selected=download("Download Selected (2)")
        assert selected.startswith(b"%PDF")
        if captures and width==1440:
            Path(captures,"bulk-certificate-sample.pdf").write_bytes(selected)
        page.get_by_label("Class",exact=True).select_option("7")
        expect(page.get_by_role("status").filter(has_text="1 issued certificates")).to_be_visible()
        expect(button("Download Selected (0)")).to_be_disabled()
        nav("Access & Renewals")
        shot("renewals")
        page.get_by_label("Status",exact=True).select_option("Expired")
        expect(page.get_by_role("status").filter(has_text="1 enrolments")).to_be_visible()
        request_draft("Request Renewal")
        expect(page.get_by_role("dialog").get_by_text("Proposed",exact=False)).to_be_visible()
        close()
        page.get_by_label("Status",exact=True).select_option("Expiring soon")
        page.get_by_role("checkbox",name=re.compile("^Select Aarav")).check()
        page.get_by_role("checkbox",name=re.compile("^Select Diya")).check()
        request_draft("Request Selected Renewals (2)")
        expect(page.get_by_role("dialog").get_by_text("Proposed",exact=False)).to_have_count(2)
        page.get_by_label("Request draft").fill("Edited sample renewal request")
        button("Open Contact Draft").click()
        expect(page.locator('textarea[name="Message"]')).to_have_value("Edited sample renewal request")
        assert "Aarav" not in page.url and "Diya" not in page.url and "willow-" not in page.url
        expect(page.locator('select[name="Issue type"]')).to_have_value("Account or renewal")
        page.goto(root+"?view=settings",wait_until="domcontentloaded")
        expect(page.get_by_role("heading",name="Account Settings")).to_be_visible()
        expect(page.get_by_text("school-admin-willow",exact=True)).to_be_visible()
        expect(page.get_by_role("link",name="stembotica@gmail.com")).to_have_attribute("href","mailto:stembotica@gmail.com")
        shot("settings")
        template=download("Download Excel Template")
        with ZipFile(io.BytesIO(template)) as workbook:
            assert workbook.testzip() is None
            assert b"Requested courses" in workbook.read("xl/worksheets/sheet1.xml")
            assert b"Aarav" not in workbook.read("xl/worksheets/sheet1.xml")
        if captures and width==1440:
            Path(captures,"registration-template.xlsx").write_bytes(template)
        for name in ("Change Password","Request Profile Correction","Request Student Password Reset","Renewal Assistance"):
            request_draft(name)
            assert not page.locator('input[type="password"]').count()
            close()
        page.get_by_role("combobox",name="Preview account").select_option("cedar")
        expect(page.get_by_role("heading",name="School Dashboard")).to_be_visible()
        nav("Reports")
        export=download("Export CSV for Excel").decode("utf-8-sig")
        assert "Kavya Nair" in export and "Aarav" not in export and "Willow" not in export
        nav("Certificates")
        expect(page.get_by_text("No records match this view.")).to_be_visible()
        assert not page.get_by_text("Meera Singh",exact=True).count()
        assert not errors,errors
        print("School services passed",width,flush=True)
        context.close()
    browser.close()
