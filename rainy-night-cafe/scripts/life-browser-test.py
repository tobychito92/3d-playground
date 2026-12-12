"""Exercise the actual shipping build with a clean browser profile and no external services."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
errors = []
def serve(route):
    url = urlsplit(route.request.url)
    path = (root / url.path.lstrip('/')).resolve()
    if url.hostname == 'test.invalid' and path.is_relative_to(root) and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

with sync_playwright() as w:
    browser = w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':390,'height':844},has_touch=True)
    page.route('**/*',serve)
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.goto('https://test.invalid/rainy-night-cafe/index.html?software3d=1')
    page.set_default_timeout(12000)
    page.click('#btn-settings')
    for sel in ['#floor-plan button','#booth-plan button']:
        page.locator(sel).nth(0).click()
        page.locator(sel).nth(1).click()
    page.click('#cafe-controls header button')
    page.reload()
    page.click('#btn-career')
    def click(k):
        page.locator('[data-cmd="'+k+'"]').first.click()
    click('slot:0')
    for i in range(7):
        click('tab:'+str(i))
    click('tab:3')
    click('job:0')
    click('job:1')
    click('tab:4')
    click('design:2')
    click('open')
    page.evaluate('game.sim(15)')
    print(page.evaluate('[game.state.dineInOrders,document.body.dataset.day]'))
    page.click('#delegate-order')
    page.evaluate('game.sim(22)')
    print(page.inner_text('#delegate-order'))
    page.click('#delegate-order')
    page.evaluate('game.sim(.1)')
    assert page.evaluate('game.state.heldItem?.recipe')=='hot_milk_tea'
    page.evaluate('game.sim(400)')
    assert page.evaluate('JSON.parse(localStorage.hk_cafe_life_v1_0).day')==2
    page.reload()
    page.click('#btn-career')
    click('slot:0')
    click('open')
    assert page.evaluate('document.body.dataset.day')=='2'
    assert page.evaluate('document.body.dataset.theme')=='2'
    assert not errors,errors
    print('PASS: mobile layout, staff, delegated tea, settlement, reload, day two')
    browser.close()
