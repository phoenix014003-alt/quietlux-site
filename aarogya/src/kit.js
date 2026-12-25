import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export const PI=Math.PI,TAU=PI*2,V=(x,y,z)=>new T.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},C=h=>new T.Color(h);
let sd=7;export const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},seed=n=>{sd=n};
export const cvs=(w,h,f,srgb=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export const h3=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
export const vn=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),s=t=>t*t*(3-2*t),f=s(x-i),g=s(y-j),h=s(z-k),q=(a,b,c)=>h3(i+a,j+b,k+c);return lerp(lerp(lerp(q(0,0,0),q(1,0,0),f),lerp(q(0,1,0),q(1,1,0),f),g),lerp(lerp(q(0,0,1),q(1,0,1),f),lerp(q(0,1,1),q(1,1,1),f),g),h)};
export const mesh=(g,m,x=0,y=0,z=0,s=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);if(s){o.castShadow=true;o.receiveShadow=true}return o};
export const rb=(w,h,d,r=.06,s=5)=>new RoundedBoxGeometry(w,h,d,s,r);
export const cyl=(a,b,h,n=64,open=false)=>new T.CylinderGeometry(a,b,h,n,1,open);
export const lathe=(p,n=72)=>new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);
export const drum=(r,h,e=.03,n=72)=>lathe([[0,0],[r-e,0],[r-e*.3,e*.3],[r,e],[r,h-e],[r-e*.3,h-e*.3],[r-e,h],[0,h]],n);
export const NOISE=`float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}float fb(vec2 p){return n2(p)*.5+n2(p*2.1+7.)*.27+n2(p*4.3+3.)*.15+n2(p*9.1+1.)*.08;}
`;
/* gouache: a light is not a gradient, it is four mixed pots of paint with a brushed edge between them.
   sc = size of the brush on this thing, hi = how much a wet highlight it gets, wb = how unsteady the hand is */
export const NG={value:0};
export const phys=(c,o={})=>{const {map,transparent,opacity,side,depthWrite,emissive,emissiveIntensity,sc=2.2,hi=.8,wb=.02,flat=0}=o;const q={color:c};for(const[k,v]of Object.entries({map,transparent,opacity,side,depthWrite,emissive,emissiveIntensity}))if(v!==undefined)q[k]=v;const m=new T.MeshLambertMaterial(q);m.onBeforeCompile=s=>{const r=m.userData.rim;s.uniforms.rC=r?r.c:{value:C('#fff')};s.uniforms.rK=r?r.k:{value:0};s.uniforms.uN=NG;
 s.vertexShader='varying vec3 vP;\n'+NOISE+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\nvP=position*${sc.toFixed(2)};transformed+=(vec3(n3(position*1.7+3.),n3(position*1.7+19.),n3(position*1.7+41.))-.5)*${(wb*2).toFixed(3)};`);
 s.fragmentShader='varying vec3 vP;uniform vec3 rC;uniform float rK,uN;\n'+NOISE+s.fragmentShader.replace('#include <lights_lambert_pars_fragment>','#include <lights_lambert_pars_fragment>').replace('#include <opaque_fragment>',`
 vec3 b=diffuseColor.rgb;float L=dot(reflectedLight.directDiffuse,vec3(.3333))/max(dot(b,vec3(.3333)),.004)*1.12;
 float br=n3(vP*vec3(1.6,5.5,1.6))*.6+n3(vP*vec3(4.,15.,4.)+9.)*.4;float v=${flat?'max(L,.62)':'L'}+(br-.5)*${flat?'.06':'.34'};
 vec3 cool=mix(vec3(.50,.36,.44),vec3(.20,.15,.24),uN);vec3 sh=b*cool+vec3(.012,.004,.012),md=b*mix(.80,.50,uN),lt=b*mix(1.,.86,uN),tp=mix(b,vec3(1.,.93,.80),mix(.42,.34,uN));
 vec3 col=mix(sh,md,smoothstep(.13,.19,v));col=mix(col,lt,smoothstep(.36,.43,v));col=mix(col,tp,smoothstep(.84,.90,v)*${flat?'0.':'1.'});
 col*=.93+.14*n3(vP*vec3(9.,34.,9.));
 #if NUM_DIR_LIGHTS>0
 vec3 Hh=normalize(directionalLights[0].direction+normalize(vViewPosition));float sp=pow(max(dot(normal,Hh),0.),26.)+(br-.5)*.55;col=mix(col,vec3(1.,.95,.84),smoothstep(.66,.72,sp)*${hi.toFixed(2)}*step(.2,L));
 #endif
 float rf=1.-saturate(abs(dot(normalize(vViewPosition),normal)));col=mix(col,rC,smoothstep(.62,.72,rf+(br-.5)*.3)*min(rK,1.)*.42);
 outgoingLight=col+totalEmissiveRadiance*.6;
 #include <opaque_fragment>`)};return m};
export const glow=(c,k=2.4)=>new T.MeshBasicMaterial({color:C(c).multiplyScalar(Math.min(k,1.05))});
export const rim=(m,c,p=2.4,k=.8)=>{m.userData.rim={c:{value:C(c)},k:{value:k}};return m};
export const blob=(w,h,o=.4)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{o:{value:o}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float o;'+NOISE+'void main(){vec2 p=(v-.5)*2.;float d=length(p)+(n2(v*vec2(9.,26.))-.5)*.28+(n2(v*vec2(30.,90.))-.5)*.12;float a=smoothstep(.86,.78,d)*.55+smoothstep(.6,.52,d)*.45;gl_FragColor=vec4(.035,.008,.008,a*o*.8);}'}));m.material.opacity=o;Object.defineProperty(m.material,'opacity',{get(){return this.uniforms?.o.value??1},set(v){if(this.uniforms)this.uniforms.o.value=v}});m.renderOrder=-5;return m};
export const std=o=>phys(o.color||'#fff',o);
