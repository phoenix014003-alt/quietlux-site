import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export const PI=Math.PI,TAU=PI*2,V=(x,y,z)=>new T.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},C=h=>new T.Color(h);
let sd=7;export const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},seed=n=>{sd=n};
export const cvs=(w,h,f,srgb=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export const h3=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
export const vn=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),s=t=>t*t*(3-2*t),f=s(x-i),g=s(y-j),h=s(z-k),q=(a,b,c)=>h3(i+a,j+b,k+c);return lerp(lerp(lerp(q(0,0,0),q(1,0,0),f),lerp(q(0,1,0),q(1,1,0),f),g),lerp(lerp(q(0,0,1),q(1,0,1),f),lerp(q(0,1,1),q(1,1,1),f),g),h)};
export const mesh=(g,m,x=0,y=0,z=0,s=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);if(s){o.castShadow=true;o.receiveShadow=true}return o};
export const rb=(w,h,d,r=.06,s=5)=>new RoundedBoxGeometry(w,h,d,s,r);
export const cyl=(a,b,h,n=64,open=false)=>new T.CylinderGeometry(a,b,h,n,1,open);
// turned part with soft edges: [radius, y] pairs
export const lathe=(p,n=72)=>new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);
export const drum=(r,h,e=.03,n=72)=>lathe([[0,0],[r-e,0],[r-e*.3,e*.3],[r,e],[r,h-e],[r-e*.3,h-e*.3],[r-e,h],[0,h]],n);
export const phys=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.35,...o});
export const glow=(c,k=2.4)=>{const m=new T.MeshBasicMaterial({color:C(c).multiplyScalar(k)});return m};
// light that wraps round a soft edge
export const rim=(m,c,p=2.4,k=.8,al=0)=>{m.userData.rim={c:{value:C(c)},k:{value:k}};m.onBeforeCompile=s=>{s.uniforms.rC=m.userData.rim.c;s.uniforms.rK=m.userData.rim.k;s.fragmentShader='uniform vec3 rC;uniform float rK;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`float rf=pow(1.-saturate(abs(dot(normalize(vViewPosition),normal))),${p.toFixed(2)});outgoingLight+=rC*rf*rK;${al?`diffuseColor.a=min(1.,diffuseColor.a+rf*${al.toFixed(2)});`:''}\n#include <opaque_fragment>`)};return m};
export const blob=(w,h,o=.4)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h).rotateX(-PI/2),new T.MeshBasicMaterial({map:blob.t||=cvs(256,256,(x,n)=>{const g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);g.addColorStop(0,'rgba(20,4,0,1)');g.addColorStop(.5,'rgba(20,4,0,.42)');g.addColorStop(1,'rgba(20,4,0,0)');x.fillStyle=g;x.fillRect(0,0,n,n)}),transparent:true,opacity:o,depthWrite:false}));m.renderOrder=-5;return m};
