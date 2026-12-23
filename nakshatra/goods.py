from playwright.sync_api import sync_playwright
import base64,io,sys
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.set_default_timeout(240000)
    g.goto('http://localhost:8123/goods.html');g.wait_for_function('window.ok')
    for n in (sys.argv[1:] or g.evaluate('names')):
        im=Image.open(io.BytesIO(base64.b64decode(g.evaluate(f'draw("{n}")').split(',')[1])));print(n,im.getbbox());b2=im.getbbox();im=im.crop((max(0,b2[0]-6),max(0,b2[1]-6 if b2[1] else 0),min(700,b2[2]+6),min(700,b2[3]+6)));im.save(f'site/p/{n}.webp',quality=86,method=6)
