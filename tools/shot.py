# Chạy trang trong Chrome headless (swiftshader), chụp ảnh, in lỗi console.
# python3 tools/shot.py trang.html out.png [chờ_ms] [js_trước_khi_chụp] [w h]
import sys, os, threading, http.server, functools, json
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
page, out = sys.argv[1], sys.argv[2]; wait = int(sys.argv[3]) if len(sys.argv) > 3 else 6000; js = sys.argv[4] if len(sys.argv) > 4 else ''
W, H = (int(sys.argv[5]), int(sys.argv[6])) if len(sys.argv) > 6 else (1280, 720)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.glb': 'model/gltf-binary'}
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=1)
    pre = os.environ.get('PRE')
    if pre: ctx.add_init_script(pre)
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERR ' + str(e)[:400]))
    pg.on('console', lambda m: errs.append(m.type + ' ' + m.text[:400]) if m.type in ('error', 'warning') or m.text.startswith('LOG') else None)
    pg.goto(f'http://127.0.0.1:{port}/{page}'); pg.wait_for_timeout(wait)
    for step in [s for s in js.split('|||') if s.strip()]:
        if step.startswith('WAIT'): pg.wait_for_timeout(int(step[4:])); continue
        if step.startswith('SHOT'): pg.screenshot(path=step[4:]); continue
        try: r = pg.evaluate(step); print('eval ->', json.dumps(r, ensure_ascii=False)[:1500] if r is not None else None)
        except Exception as e: print('EVAL ERR', str(e)[:500])
    pg.screenshot(path=out)
    for e in errs[:30]: print(e)
    b.close()
