import os, threading, http.server, functools
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript'}
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width': 256, 'height': 256}); pg.on('pageerror', lambda e: print('ERR', e))
    import sys
    pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/tools/portraits.html' + ('?only=' + sys.argv[1] if len(sys.argv) > 1 else '')); pg.wait_for_function('window.READY', timeout=120000)
    for i in pg.evaluate('LIST'):
        pg.evaluate(f'show("{i}")'); pg.wait_for_timeout(1800)
        pg.locator('#c').screenshot(path=f'{ROOT}/assets/portraits/{i}.png', omit_background=True)
    b.close()
print('ok')
