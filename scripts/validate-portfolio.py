from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = 'http://127.0.0.1:4173/portfolio/'
OUT = Path('docs/screenshots')

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 1440, 'height': 1000}, device_scale_factor=1)
    errors = []
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)

    page.goto(ROOT, wait_until='networkidle')
    page.screenshot(path=str(OUT / 'homepage-desktop.png'), full_page=True)
    assert 'Senior Software Engineer | Flutter Specialist' in page.locator('.hero-subtitle').inner_text()
    assert page.locator('[data-skill-grid] .skill-card').count() == 12
    assert page.locator('#tools').count() == 0
    assert page.locator('.projects-group-label').count() == 2
    assert page.locator('.btn-store[href="#"]').count() == 0
    assert page.locator('body').evaluate('(el) => el.scrollWidth <= window.innerWidth')

    page.set_viewport_size({'width': 390, 'height': 844})
    page.screenshot(path=str(OUT / 'homepage-mobile.png'), full_page=True)
    assert page.locator('body').evaluate('(el) => el.scrollWidth <= window.innerWidth')
    page.locator('#langToggle').click()
    assert page.locator('html').get_attribute('dir') == 'rtl'
    page.screenshot(path=str(OUT / 'homepage-arabic.png'), full_page=True)
    page.locator('#themeToggle').click()
    page.screenshot(path=str(OUT / 'homepage-dark.png'), full_page=True)

    detail = browser.new_page(viewport={'width': 1440, 'height': 1000})
    detail.goto(ROOT + 'projects/brainogram/', wait_until='networkidle')
    detail.screenshot(path=str(OUT / 'brainogram-detail.png'), full_page=True)
    assert detail.locator('.project-page__title').is_visible()
    assert detail.locator('.project-page__intro').is_visible()
    assert detail.locator('.project-page__tech').is_visible()
    assert detail.locator('body').evaluate('(el) => el.scrollWidth <= window.innerWidth')

    print({'console_errors': errors, 'screenshots': sorted(str(p) for p in OUT.glob('*.png'))})
    browser.close()
