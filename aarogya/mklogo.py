# client's mark, redrawn flat: two silver strokes of the A, a mint leaf, the molecule. Wordmark in Figtree.
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
f=TTFont('node_modules/@fontsource/figtree/files/figtree-latin-500-normal.woff2');gs=f.getGlyphSet();cm=f.getBestCmap()
S='M313 204C327 220 332 240 327 262C303 322 264 366 218 403C236 340 272 262 313 204Z M303 180C340 176 353 191 364 208C378 230 391 250 401 272L357 288C346 250 331 212 303 180Z M441 371C452 402 480 442 516 474C478 477 448 472 430 455C414 437 405 416 397 402Z M163 474C190 451 214 426 240 405C258 395 274 390 291 391C287 419 271 446 249 463C224 474 192 477 163 474Z'
L='M484 238C441 260 371 289 336 320C303 353 300 384 286 420C300 392 352 352 414 324C362 356 316 392 294 428C322 396 342 392 368 393C414 393 450 364 465 330C475 302 480 268 484 238Z'
def c(x,y,r):return f'M{x-r} {y}a{r} {r} 0 1 0 {2*r} 0a{r} {r} 0 1 0 {-2*r} 0Z'
M=c(507,209,33)+c(420,211,14)+c(525,306,20)+c(487,301,7)+'M430 208H478V214H430Z M514 238L521 236L529 290L522 292Z M492 299L508 302V307L492 304Z'
def text(t,x,y,s):
    o='';
    for ch in t:
        n=cm[ord(ch)];p=SVGPathPen(gs,ntos=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.'));gs[n].draw(TransformPen(p,(s,0,0,-s,x,y)));o+=p.getCommands();x+=gs[n].width*s-3
    return o,x
a,x=text('Aarogya ',560+30,420,.215);b,x=text('La',x-6,420,.215);d,x1=text('b',x,420,.215);e,x2=text('s',x1,420,.215)
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="158 170 {x2-158:.0f} 312"><path class="s" fill="currentColor" d="{S}{M}{a}{b}{e}"/><path class="l" fill="#5fd39a" d="{L}{d}"/></svg>'
open('site/logo.svg','w').write(svg);open('site/icon.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="120 110 450 450"><rect x="120" y="110" width="450" height="450" rx="100" fill="#ff7426"/><path fill="#1d0b05" d="{S}{M}"/><path fill="#c9ffdf" d="{L}"/></svg>');print(x2)
