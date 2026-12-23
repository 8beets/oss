from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(permissions=['clipboard-read','clipboard-write'])
 p.on('pageerror',lambda e: print(e))
 p.goto('http://127.0.0.1:8765/index.html')
 p.set_default_timeout(1200)
 for w in [1280,375]:
  p.set_viewport_size(dict(width=w,height=820))
  for i,n in enumerate([6,4,2]):
   p.locator('button').nth(i).click()
   assert p.locator('.card').count()==n
  p.locator('nav a').nth(2).click()
  for i in range(6):
   p.locator('.card').nth(i).click()
   p.locator('button').first.click()
   p.wait_for_selector('text=Copied')
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   p.locator('article a').first.click()
  p.locator('nav a').nth(1).click()
 print('passed')
