import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';import {LOGO} from './logo.js';
export const PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
export const small=innerWidth<=820||matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<=820;
export const C=s=>new T.Color(s),night={v:0,to:0};
// a colour that has a day and a night version
// (last argument 1 = follows the room lights, which only dim once the box is open and the map is up)
export const lit={v:0};const duo=[],duoL=[];export const dn=(m,k,a,b,L)=>{(L?duoL:duo).push([m[k],C(a),C(b)]);m[k].copy(C(a));return m};export const duoNum=(o,k,a,b,L)=>(L?duoL:duo).push([o,k,a,b]);
const put=(A,v)=>{for(const d of A)d.length===3?d[0].copy(d[1]).lerp(d[2],v):d[0][d[1]]=lerp(d[2],d[3],v)};export const applyNight=()=>put(duo,night.v),applyLit=()=>put(duoL,lit.v);
export const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
export const tex=(c,srgb=1,rep)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t};
export const logoPath=new Path2D(LOGO);export const drawLogo=(x,cx,cy,w,col)=>{const k=w/2524;x.save();x.translate(cx-w/2-30*k,cy-309*k-30*k);x.scale(k,k);x.fillStyle=col;x.fill(logoPath);x.restore()};
let sd=7;export const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
export const fibre=(x,w,h,base='#c89a66',n=2600)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){x.strokeStyle=['#7a4e24','#f0cfa0','#94652f','#e2b67f'][i%4];x.globalAlpha=.06+.1*rnd();x.lineWidth=.6+rnd();const a=rnd()*w,b=rnd()*h,l=6+rnd()*26,t=(rnd()-.5)*.9;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+l*.5,b+l*t+rnd()*4,a+l,b+l*t);x.stroke()}x.globalAlpha=1};
export const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.7,metalness:0,...o});
export const mesh=(g,m,p,r,cast=1)=>{const o=new T.Mesh(g,m);if(p)o.position.set(...p);if(r)o.rotation.set(...r);o.castShadow=!!cast;o.receiveShadow=true;return o};
export const rbox=(w,h,d,r=.05,s=3)=>new RoundedBoxGeometry(w,h,d,s,Math.min(r,w/2.01,h/2.01,d/2.01));
export const tube=(pts,r=.02,seg=120,rs=8,closed=false)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:new T.Vector3(...p)),closed,'centripetal'),seg,r,rs,closed);
export const extr=(pts,d,b=.03)=>{const s=new T.Shape();pts.forEach((p,i)=>i?p.length===2?s.lineTo(...p):s.quadraticCurveTo(...p):s.moveTo(...p));const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:10});g.translate(0,0,-(d-2*b)/2);return g};
// swipe sideways on something that still scrolls up and down
export const swipe=(el,{go,drag,end,skip})=>{let s=0;el.addEventListener('pointerdown',e=>{if(e.button||skip?.(e))return;s={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,on:0}});el.addEventListener('pointermove',e=>{if(!s||e.pointerId!==s.id)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;if(!s.on){if(Math.abs(dx)<9||Math.abs(dx)<Math.abs(dy)*1.2){if(Math.abs(dy)>14)s=0;return}s.on=1;try{el.setPointerCapture(s.id)}catch{}}drag?.(dx)});const up=e=>{if(!s||e.pointerId!==s.id)return;const dx=e.clientX-s.x,v=dx/Math.max(1,performance.now()-s.t),o=s.on;s=0;if(!o)return;el.dataset.sw=1;setTimeout(()=>delete el.dataset.sw,60);const d=e.type==='pointercancel'?0:Math.abs(dx)>Math.min(70,innerWidth*.16)||Math.abs(v)>.35&&Math.abs(dx)>24?-Math.sign(dx):0;d?go(d):end?.()};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('click',e=>{if(el.dataset.sw){e.stopPropagation();e.preventDefault()}},true)};
