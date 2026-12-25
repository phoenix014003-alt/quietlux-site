from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for n,w,h,d,size in(('aarogya',1440,900,1,(1020,638)),('aarogya-m',390,844,2,(546,1182))):
        g=b.new_context(viewport={'width':w,'height':h},is_mobile=d>1,has_touch=d>1,device_scale_factor=d).new_page();g.set_default_timeout(60000)
        g.on('pageerror',lambda e:print('ERR',e));g.add_init_script("window.requestAnimationFrame=f=>0")
        g.goto('http://localhost:8140/site/');g.wait_for_function('window.__a',polling=200)
        g.evaluate("()=>{__a.jump(0);const S=__a.S,d=S.draw,h=S.show;S.draw=()=>{};S.show=()=>{};for(let k=0;k<50;k++)__a.step(.05);S.draw=d;S.show=h;__a.step(.016)}");g.wait_for_timeout(700)
        g.screenshot(path=f'/tmp/{n}.png');Image.open(f'/tmp/{n}.png').convert('RGB').resize(size,Image.LANCZOS).save(f'/tmp/quietlux/library/shots/{n}.webp',quality=86)
    b.close()
