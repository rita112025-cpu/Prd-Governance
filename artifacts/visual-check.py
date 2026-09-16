import os
from pathlib import Path
from playwright.sync_api import sync_playwright


ARTIFACTS = Path(__file__).resolve().parent
BASE_URL = f"http://127.0.0.1:{os.environ.get('PRD_TEST_PORT', '3200')}"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
    console_errors: list[str] = []
    bad_responses: list[str] = []
    page.on("console", lambda message: console_errors.append(message.text) if message.type == "error" else None)
    page.on("response", lambda response: bad_responses.append(f"{response.status} {response.url}") if response.status >= 400 else None)
    page.goto(BASE_URL, wait_until="networkidle")

    page.locator(".project-intro h1").wait_for()
    page.screenshot(path=ARTIFACTS / "desktop-overview.png", full_page=True)

    requirements_nav = page.locator(".sidebar nav button").nth(1)
    requirements_nav.click()
    page.wait_for_timeout(350)
    if page.locator(".page-heading h1").count() == 0:
        raise AssertionError(
            f"Navigation did not change view; active={requirements_nav.get_attribute('class')}; "
            f"console_errors={console_errors}; bad_responses={bad_responses}"
        )
    page.locator(".requirements-table tbody tr").first.click()
    page.get_by_role("dialog").wait_for()
    assert page.locator(".criteria-list strong", has_text="AC-001").is_visible()
    page.screenshot(path=ARTIFACTS / "requirement-drawer.png", full_page=True)
    page.locator(".drawer .icon-button").click()

    page.locator(".sidebar nav button").nth(2).click()
    page.locator(".matrix-table").wait_for()
    assert page.locator("table.matrix-table tbody tr").count() == 8

    page.locator(".sidebar nav button").nth(3).click()
    run_button = page.locator(".gate-result .primary-button")
    run_button.click()
    run_button.wait_for(timeout=3000)
    page.wait_for_timeout(1100)
    assert page.locator(".gate-result > small").inner_text().strip()

    with page.expect_download() as download_info:
        page.locator(".export-button").click()
    download = download_info.value
    assert download.suggested_filename == "payment-platform-prd.md"

    mobile = browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=1)
    mobile.goto(BASE_URL, wait_until="networkidle")
    overflow = mobile.evaluate("""
      () => {
        const width = document.documentElement.clientWidth;
        return [...document.querySelectorAll('*')]
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return { tag: element.tagName, cls: element.className, left: rect.left, right: rect.right, width: rect.width };
          })
          .filter((item) => item.right > width + 1 || item.left < -1)
          .slice(0, 12);
      }
    """)
    assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), overflow
    mobile.locator(".mobile-menu").click()
    assert mobile.locator(".sidebar nav button").nth(1).is_visible()
    mobile.screenshot(path=ARTIFACTS / "mobile-navigation.png", full_page=True)
    mobile.locator(".mobile-close").click()
    mobile.wait_for_timeout(300)
    mobile.screenshot(path=ARTIFACTS / "mobile-overview.png", full_page=True)

    assert not console_errors, f"Browser console errors: {console_errors}"
    browser.close()

print("UI checks passed: desktop, drawer, navigation, gate review, export, mobile")
