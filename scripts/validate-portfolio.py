from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = 'http://127.0.0.1:4173/portfolio/'
OUT = Path('docs/screenshots')
OUT.mkdir(parents=True, exist_ok=True)
VIEWPORTS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560]
DETAILS = {
    'brainogram': 'Brainogram', 'bank-of-jordan': 'Bank of Jordan', 'taxik': 'Taxi K',
    'crm-application': 'CRM Application', 'black-iris': 'Black Iris',
    'expert-world': 'Experts World', 'nicknamelab': 'Nickname Lab',
}
ALL_ROUTES = list(DETAILS) + [
    'bookly', 'pulse', 'haven', 'orbit', 'vyro', 'medora', 'nova', 'driveon',
    'gamecard', 'elegant-flower', 'masrafji', 'washapp',
]

def assert_no_overflow(page, label):
    result = page.evaluate("({width: document.documentElement.scrollWidth, client: document.documentElement.clientWidth})")
    assert result['width'] <= result['client'], f'{label}: horizontal overflow {result}'

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(viewport={'width': 1440, 'height': 1000}, device_scale_factor=1)
    console_errors = []
    page = context.new_page()
    page.on('console', lambda msg: console_errors.append(msg.text) if msg.type == 'error' else None)
    page.on('pageerror', lambda error: console_errors.append(str(error)))

    for width in VIEWPORTS:
        page.set_viewport_size({'width': width, 'height': 1000 if width > 700 else 844})
        page.goto(ROOT, wait_until='networkidle')
        assert_no_overflow(page, f'homepage-{width}')
        assert page.locator('.navbar').bounding_box()['y'] == 0
        assert page.locator('[data-skill-grid] .skill-card').count() == 12
        assert page.locator('#tools').count() == 0
        assert page.locator('.btn-store[href="#"]').count() == 0
        if width in (320, 390, 1440, 2560):
            page.screenshot(path=str(OUT / f'homepage-{width}.png'), full_page=True)

    page.set_viewport_size({'width': 390, 'height': 844})
    page.goto(ROOT, wait_until='networkidle')
    page.locator('#skills').screenshot(path=str(OUT / 'technical-skills-mobile.png'))
    page.locator('#experience').screenshot(path=str(OUT / 'experience-mobile.png'))
    page.locator('#projects').screenshot(path=str(OUT / 'featured-projects-mobile.png'))
    page.locator('#langToggle').click()
    assert page.locator('html').get_attribute('dir') == 'rtl'
    assert 'مهندس برمجيات أول' in page.locator('.hero-subtitle').inner_text()
    unresolved = page.locator('[data-i18n]').evaluate_all("els => els.filter(el => el.textContent.trim() === el.dataset.i18n).map(el => el.dataset.i18n)")
    assert not unresolved, f'Arabic localization gaps: {unresolved}'
    assert_no_overflow(page, 'homepage-arabic-390')
    page.screenshot(path=str(OUT / 'homepage-arabic-390.png'), full_page=True)
    page.locator('#themeToggle').click()
    assert 'theme-light' not in page.locator('body').get_attribute('class')
    page.screenshot(path=str(OUT / 'homepage-dark-390.png'), full_page=True)

    missing_assets = []
    for image in page.locator('img').all():
        src = image.get_attribute('src')
        if src and not src.startswith(('data:', 'http')):
            response = context.request.get(ROOT + src.lstrip('/'), fail_on_status_code=False)
            if response.status != 200:
                missing_assets.append((page.url, src, response.status))
    cv_response = context.request.get(ROOT + 'Khaled_Almahamid_Senior_Flutter_Developer_CV.pdf', fail_on_status_code=False)
    assert cv_response.status == 200, f'CV download failed: {cv_response.status}'
    with page.expect_download() as download_info:
        page.locator('a[download][href*="Khaled_Almahamid_Senior_Flutter_Developer_CV.pdf"]').click()
    cv_download = download_info.value
    assert cv_download.suggested_filename == 'Khaled_Almahamid_Senior_Flutter_Developer_CV.pdf', cv_download.suggested_filename

    detail_results = {}
    for slug in ALL_ROUTES:
        detail = context.new_page()
        detail.set_viewport_size({'width': 390, 'height': 844})
        detail.goto(ROOT + f'projects/{slug}/', wait_until='networkidle')
        detail.evaluate("localStorage.setItem('portfolio-lang', 'en')")
        detail.reload(wait_until='networkidle')
        assert_no_overflow(detail, f'{slug}-390')
        assert detail.locator('.project-page__title').is_visible(), f'{slug}: missing heading'
        assert detail.locator('.project-page__intro').is_visible(), f'{slug}: missing intro'
        assert detail.locator('.project-page__tech').is_visible(), f'{slug}: missing technologies'
        assert detail.locator('a[href*="#tools"]').count() == 0, f'{slug}: obsolete Tools navigation'
        detail.set_viewport_size({'width': 1440, 'height': 1000})
        detail.reload(wait_until='networkidle')
        assert_no_overflow(detail, f'{slug}-1440')
        if slug in DETAILS:
            detail.screenshot(path=str(OUT / f'{slug}-detail.png'), full_page=True)
        detail_results[slug] = {'title': detail.locator('.project-page__title').inner_text(), 'shots': detail.locator('.project-shot').count(), 'external_links': detail.locator('a[href^="http"]').count()}
        detail.close()

    arabic_detail = context.new_page()
    arabic_detail.set_viewport_size({'width': 390, 'height': 844})
    arabic_detail.goto(ROOT + 'projects/brainogram/', wait_until='networkidle')
    arabic_detail.locator('#langToggle').click()
    assert arabic_detail.locator('html').get_attribute('dir') == 'rtl'
    assert arabic_detail.locator('.project-page__title').is_visible()
    assert_no_overflow(arabic_detail, 'brainogram-arabic-390')
    arabic_detail.close()

    known_external = [
        'https://github.com/khaledalmahamid', 'https://www.linkedin.com/in/khaled-almahamid',
        'https://bankofjordan.com/', 'https://play.google.com/store/apps/details?id=com.blackiris.app',
        'https://play.google.com/store/apps/details?id=com.expertsworldmarketing.app',
        'https://apps.apple.com/us/app/experts-world/id6670723134',
        'https://play.google.com/store/apps/details?id=fun.gamecard.gamecard',
    ]
    external_results = {}
    for url in known_external:
        try:
            response = context.request.get(url, timeout=15000, fail_on_status_code=False)
            external_results[url] = response.status
        except Exception as error:
            external_results[url] = str(error)

    print({'viewports': VIEWPORTS, 'details': detail_results, 'missing_assets': missing_assets, 'cv_status': cv_response.status, 'external_results': external_results, 'console_errors': console_errors, 'screenshots': sorted(str(path) for path in OUT.glob('*.png'))})
    assert not missing_assets, missing_assets
    assert not console_errors, console_errors
    browser.close()
