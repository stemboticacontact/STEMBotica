"""The public static site must never render a student preview."""
import sys
import os
from playwright.sync_api import sync_playwright, expect

base=sys.argv[1].rstrip("/")+"/"
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width in (320,390,768,1024,1440):
        p=browser.new_page(viewport={"width":width,"height":820})
        errors=[]
        p.on("pageerror", lambda error:errors.append(str(error)))
        p.add_init_script("""sessionStorage.setItem('stembotica-demo-account','student');
          new MutationObserver(()=>{
            if(document.querySelector('[aria-label="Learning summary"],[aria-label="Course status"],#lesson-title'))
              sessionStorage.setItem('dashboard-visible','yes');
          }).observe(document,{childList:true,subtree:true});""")
        for query in ("?preview=personal","?preview=school&section=My%20courses","?preview=personal&learn=course-intro-robotics"):
            response=p.goto(base+"dashboard/student/"+query)
            assert response.ok and "Opening your workspace" in response.text()
            p.wait_for_url(base+"login/", timeout=25000)
            expect(p.get_by_role("tab",name="Personal Account")).to_be_visible()
            assert not p.evaluate("sessionStorage.getItem('dashboard-visible')")
            assert p.locator("button[type=submit]").is_disabled()
        assert not errors, errors
        print("Student gate passed",width,flush=True)
        p.close()
    browser.close()
