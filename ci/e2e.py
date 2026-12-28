import os, time, urllib.request
from playwright.sync_api import sync_playwright

for url in ("http://localhost:8000/api/health", "http://localhost:5173"):
    for _ in range(60):
        try:
            urllib.request.urlopen(url)
            break
        except Exception:
            time.sleep(0.5)

with sync_playwright() as p:
    browser = p.chromium.launch(channel=os.environ.get("E2E_CHANNEL", "chrome") or None)
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto("http://localhost:5173")
    title = f"e2e task {int(time.time())}"
    page.fill("input[name=title]", title)
    page.click("form:has(input[name=title]) button[type=submit]")
    page.get_by_text(title).first.wait_for(timeout=10000)
    page.reload()
    page.get_by_text(title).first.wait_for(timeout=10000)
    assert not errors, errors
    browser.close()
print("e2e passed")
