import * as T from 'three';
import {Z} from './art.js';import {NAK,RASHI,GRAHA} from './data.js';
const PI=Math.PI,TAU=PI*2,RAD=3.1;
export function studio(renderer){ // light tent for the metal
 const s=new T.Scene(),P=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.add(new T.Mesh(new T.SphereGeometry(30,24,16),new T.MeshBasicMaterial({color:0x1a130d,side:1})));
 P('#ffe2b0',6,8,3,-7,9,8);P('#d9a765',1.5,16,7,3,-13,4);P('#ffd9a0',4,2,12,11,2,7);P('#8a9cc8',2.2,10,5,-12,-6,5);P('#ffb070',3,14,2,0,-12,9);P('#fff3dc',1.7,5,3,4,5,14);P('#ffd79a',2.6,16,9,0,13,-3);P('#d2a066',1.05,16,12,0,3,17);P('#6b4a28',1.6,16,16,0,0,-14);
 const g=new T.PMREMGenerator(renderer),t=g.fromScene(s,.03).texture;g.dispose();return t}
function face(S){ // engraving: colour, height, (rough,metal)
 const mk=n=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.scale(n/(2*RAD),n/(2*RAD));x.translate(RAD,RAD);return [c,x]};
 const [cC,c]=mk(S),[cB,b]=mk(S),[cM,m]=mk(S/2),all=[c,b,m];
 c.fillStyle='#ae7f3d';b.fillStyle='#a8a8a8';m.fillStyle='rgb(0,92,255)';all.forEach(x=>x.fillRect(-RAD,-RAD,2*RAD,2*RAD));
 // age: blotches and wear
 let sd=7;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let i=0;i<2600;i++){const a=r()*TAU,q=Math.sqrt(r())*3.1,x=q*Math.cos(a),y=q*Math.sin(a),z=.015+r()*r()*.2;c.fillStyle=r()<.55?`rgba(70,42,16,${.03+r()*.07})`:`rgba(255,214,140,${.03+r()*.05})`;c.beginPath();c.ellipse(x,y,z,z*(.4+r()*.6),r()*3,0,TAU);c.fill();if(i%3==0){m.fillStyle=`rgba(0,${r()<.5?150:60},255,.12)`;m.beginPath();m.arc(x,y,z,0,TAU);m.fill()}}
 for(let i=0;i<1500;i++){const a=r()*TAU,q=Math.sqrt(r())*3.05,l=.02+r()*.1,o=r()*TAU;b.strokeStyle=r()<.5?'rgba(90,90,90,.3)':'rgba(195,195,195,.22)';b.lineWidth=.003;b.beginPath();b.moveTo(q*Math.cos(a),q*Math.sin(a));b.lineTo(q*Math.cos(a)+l*Math.cos(o),q*Math.sin(a)+l*Math.sin(o));b.stroke()}
 const ink=(w,f,k=1)=>{c.strokeStyle=c.fillStyle=`rgba(34,18,8,${.92*k})`;b.strokeStyle=b.fillStyle='#1c1c1c';m.strokeStyle=m.fillStyle='rgb(0,190,150)';all.forEach(x=>{x.lineWidth=w;x.lineCap='round';x.lineJoin='round';f(x)})};
 const raise=(w,f)=>{c.strokeStyle=c.fillStyle='#e0b264';b.strokeStyle=b.fillStyle='#f4f4f4';m.strokeStyle=m.fillStyle='rgb(0,70,255)';all.forEach(x=>{x.lineWidth=w;x.lineCap='round';x.lineJoin='round';f(x)})};
 const enamel=(col,r0,r1,a0,a1)=>all.forEach((x,i)=>{x.fillStyle=i==0?col:i==1?'#6a6a6a':'rgb(0,74,20)';x.beginPath();x.arc(0,0,r1,-a0,-a1,true);x.arc(0,0,r0,-a1,-a0);x.closePath();x.fill()});
 const circ=q=>x=>{x.beginPath();x.arc(0,0,q,0,TAU);x.stroke()};
 const rad=(a,q0,q1)=>x=>{x.beginPath();x.moveTo(q0*Math.cos(a),-q0*Math.sin(a));x.lineTo(q1*Math.cos(a),-q1*Math.sin(a));x.stroke()};
 const at=(a,q,f)=>x=>{x.save();x.rotate(-a+PI/2);x.translate(0,-q);f(x);x.restore()};
 // rim: 360 degrees and 108 beads
 for(let i=0;i<360;i++)ink(i%5?.007:.014,rad(i*PI/180,2.79,i%30==0?2.96:i%10==0?2.91:i%5==0?2.875:2.845));
 [2.79,2.975].forEach(q=>ink(.012,circ(q)));
 for(let i=0;i<36;i++)ink(0,at((i*10+5)*PI/180,2.925,x=>{x.beginPath();x.arc(0,0,.012,0,TAU);x.fill()}));
 // 27 nakshatras
 [2.3,2.33,2.7,2.725].forEach((q,i)=>ink(i%3?.007:.014,circ(q)));
 NAK.forEach((n,i)=>{const a0=i*TAU/27,a=a0+TAU/54;ink(.014,rad(a0,2.33,2.7));for(let k=1;k<4;k++)ink(.006,rad(a0+k*TAU/108,2.655,2.7));
  ink(0,at(a,2.5,x=>{x.font='.142px TD';x.textAlign='center';x.textBaseline='middle';const w=n[1].split(' ');w.length>1?(x.font='.118px TD',x.fillText(w[0],0,-.055),x.fillText(w[1],0,.075)):x.fillText(w[0],0,.01)}));
  ink(.007,at(a0,2.5,x=>{x.beginPath();x.moveTo(0,-.05);x.lineTo(.022,0);x.lineTo(0,.05);x.lineTo(-.022,0);x.closePath();x.fill()}))});
 // 12 rashis in enamel
 RASHI.forEach((n,i)=>{const a0=i*TAU/12,a=a0+TAU/24;enamel(i%2?'#7c1710':'#17254f',1.71,2.2,a0+.012,a0+TAU/12-.012);
  raise(.02,at(a,2.03,x=>{x.save();x.scale(.0033,.0033);x.translate(-50,-50);x.lineWidth=4.6;x.stroke(new Path2D(Z[i]));x.restore()}));
  raise(0,at(a,1.785,x=>{x.font='.105px TD';x.textAlign='center';x.textBaseline='middle';x.fillText(n[1],0,0)}));
  for(const s of [-1,1])raise(0,at(a+s*.21,1.955,x=>{for(let k=0;k<6;k++){x.save();x.rotate(k*PI/3);x.beginPath();x.ellipse(0,-.032,.011,.026,0,0,TAU);x.fill();x.restore()}}))});
 [1.69,2.215].forEach(q=>ink(.012,circ(q)));
 // graha track
 [1.43,1.6].forEach(q=>ink(.012,circ(q)));for(let i=0;i<108;i++)ink(.006,rad(i*TAU/108,1.565,1.6));for(let i=0;i<54;i++)ink(0,at(i*TAU/54,1.465,x=>{x.beginPath();x.arc(0,0,.01,0,TAU);x.fill()}));
 // hub ring + spokes
 [.92,1.03].forEach(q=>ink(.01,circ(q)));for(let i=0;i<48;i++)ink(.008,at(i*TAU/48,.975,x=>{x.beginPath();x.arc(0,.02,.034,PI,TAU);x.stroke()}));
 for(let i=0;i<8;i++){ink(.01,at(i*TAU/8,1.2,x=>{x.beginPath();x.arc(0,0,.075,0,TAU);x.stroke();for(let k=0;k<8;k++){x.save();x.rotate(k*PI/4);x.beginPath();x.ellipse(0,-.036,.012,.03,0,0,TAU);x.stroke();x.restore()}}))}
 // the sun, with the moustache of the old Mewar crest
 const F=x=>{x.save();x.scale(.0082,.0082);x.lineWidth=1.9;x.stroke(new Path2D('M-34 -9Q-21 -21 -8 -8Q-21 -1 -34 -9M34 -9Q21 -21 8 -8Q21 -1 34 -9M-38 -20Q-22 -31 -6 -20M38 -20Q22 -31 6 -20M-5 -16Q-3 3 -9 9Q0 16 9 9Q3 3 5 -16M0 14Q-12 9 -24 16Q-34 20 -38 11Q-36 26 -22 26Q-8 26 0 19Q8 26 22 26Q36 26 38 11Q34 20 24 16Q12 9 0 14M-9 30Q0 35 9 30M-12 27Q0 31 12 27M-7 -46Q0 -30 7 -46M0 -50V-34M-42 0Q-40 34 0 46Q40 34 42 0'));x.beginPath();x.arc(-21,-10,4.2,0,TAU);x.arc(21,-10,4.2,0,TAU);x.fill();x.restore()};ink(.016,F);[.43,.46].forEach(q=>ink(.01,circ(q)));
 for(let i=0;i<72;i++)ink(.007,rad(i*TAU/72,.43,.46));
 for(let i=0;i<16;i++){const a=i*TAU/16;ink(.008,rad(a,.52,.8))}
 return [cC,cB,cM]}
const ring=(r0,r1,h,teeth)=>{const s=new T.Shape();if(teeth){for(let i=0;i<=teeth*4;i++){const a=i/(teeth*4)*TAU,q=r1+((i%4)<2?.035:0);i?s.lineTo(q*Math.cos(a),q*Math.sin(a)):s.moveTo(q,0)}}else s.absarc(0,0,r1,0,TAU);const o=new T.Path(Array.from({length:181},(_,i)=>new T.Vector2(r0*Math.cos(-i/180*TAU),r0*Math.sin(-i/180*TAU))));s.holes.push(o);return s2g(s,h,teeth?6:150)};
const s2g=(s,h,seg=24)=>{const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:.012,bevelThickness:.014,bevelSegments:2,curveSegments:seg});return uv(g)};
const uv=g=>{const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/(2*RAD)+.5,p.getY(i)/(2*RAD)+.5);return g};
export class Wheel{
 constructor(cv,{small,glyphs=true}={}){
  this.small=small;const r=this.r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});
  r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;
  this.s=new T.Scene();this.s.environment=studio(r);this.cam=new T.PerspectiveCamera(28,1,.1,80);this.cam.position.z=20;
  const key=this.key=new T.DirectionalLight(0xffe0ac,2.6);key.position.set(-4,6,7);this.s.add(key);
  const [a,b,m]=face(small?2048:3072).map((c,i)=>{const t=new T.CanvasTexture(c);t.anisotropy=8;if(!i)t.colorSpace=T.SRGBColorSpace;return t});
  const M=this.m=new T.MeshStandardMaterial({map:a,bumpMap:b,bumpScale:small?2.2:3,roughnessMap:m,metalnessMap:m,metalness:1,roughness:1,envMapIntensity:1.15});
  const add=(k,g,z)=>{const o=new T.Group(),e=new T.Mesh(g,M);o.add(e);e.position.z=z;this[k]=o;this.root.add(o);return o};
  this.root=new T.Group();this.s.add(this.root);
  add('rim',ring(2.76,3.0,.09,108),-.045);add('nak',ring(2.27,2.745,.09),-.045);add('rashi',ring(1.67,2.235,.1),-.05);add('track',ring(1.41,1.62,.07),-.035);
  // Konark spokes
  const sp=new T.Group();sp.add(new T.Mesh(ring(.9,1.05,.1),M));
  for(let i=0;i<8;i++){const sh=new T.Shape([[.05,.3],[.05,.9],[.062,1.03],[.05,1.08],[.1,1.2],[.05,1.32],[.075,1.42],[-.075,1.42],[-.05,1.32],[-.1,1.2],[-.05,1.08],[-.062,1.03],[-.05,.9],[-.05,.3]].map(q=>new T.Vector2(...q).rotateAround(new T.Vector2(),i*PI/4)));sp.add(new T.Mesh(s2g(sh,.09),M));
   const t=new T.Mesh(new T.CylinderGeometry(.018,.018,1.12,8),M);t.rotation.z=(i+.5)*PI/4;t.position.set(-.86*Math.sin((i+.5)*PI/4),.86*Math.cos((i+.5)*PI/4),.05);sp.add(t);
   for(const q of [1.14,1.22,1.3]){const d=new T.Mesh(new T.SphereGeometry(q==1.22?.05:.032,14,10),M);d.position.set(-q*Math.sin((i+.5)*PI/4),q*Math.cos((i+.5)*PI/4),.05);sp.add(d)}}
  sp.children.forEach(o=>o.position.z||=-.05);this.sp=new T.Group();this.sp.add(sp);this.root.add(this.sp);
  // sun
  const su=this.sun=new T.Group();this.root.add(su);
  for(let i=0;i<16;i++){const A=i*PI/8,q=(rr,a)=>new T.Vector2(rr*Math.cos(A+a),rr*Math.sin(A+a)),s=new T.Shape();
   if(i%2){s.moveTo(...q(.4,-.13).toArray());s.quadraticCurveTo(...q(.58,-.02).toArray(),...q(.7,-.1).toArray());s.quadraticCurveTo(...q(.8,-.08).toArray(),...q(.87,.03).toArray());s.quadraticCurveTo(...q(.75,.02).toArray(),...q(.68,.07).toArray());s.quadraticCurveTo(...q(.55,.18).toArray(),...q(.4,.13).toArray())}
   else{s.moveTo(...q(.4,-.16).toArray());s.lineTo(...q(.9,0).toArray());s.lineTo(...q(.4,.16).toArray())}
   const o=new T.Mesh(s2g(s,.05,8),M);o.position.z=.07;su.add(o)}
  const dome=new T.SphereGeometry(1.1,64,24,0,TAU,0,.44);dome.rotateX(PI/2);dome.translate(0,0,-1.1*Math.cos(.44)+.13);su.add(new T.Mesh(uv(dome),M));
  const cap=new T.Mesh(ring(.42,.475,.1),M);cap.position.z=.07;su.add(cap);
  // nine stones
  this.gems=GRAHA.map((g,i)=>{const o=new T.Group(),op=[1,2,8].includes(i),mat=new T.MeshPhysicalMaterial({color:g[4],roughness:op?.28:.06,metalness:0,clearcoat:1,envMapIntensity:2.2,emissive:g[4],emissiveIntensity:op?.05:.28,flatShading:!op});
   const ge=op?new T.SphereGeometry(.088,28,20):new T.CylinderGeometry(.062,.1,.05,8);if(!op)ge.rotateX(PI/2);const k=new T.Mesh(ge,mat);k.position.z=.07;if(op)k.scale.z=.7;
   const bz=new T.Mesh(new T.TorusGeometry(.1,.018,10,30),M);bz.position.z=.05;o.add(k,bz);this.track.add(o);return o});
  // the pointer
  const pt=new T.Shape([[0,2.98],[.075,3.2],[.03,3.24],[0,3.36],[-.03,3.24],[-.075,3.2]].map(q=>new T.Vector2(...q)));this.pt=new T.Mesh(s2g(pt,.06),M);this.pt.position.z=.08;this.root.add(this.pt);
  if(glyphs)this.letters();
  this.set([0,40,80,120,160,200,240,280,320],0);this.spin=0;this.zod=0;this.t=0;this.state={x:.5,y:.5,r:.4,g:1,e:0,rx:0,ry:0,l:1};this.intro=0}
 letters(){const N=8,c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d'),A='ABCDEFGHIJKLMNOPQRSTUVWXYZ·';x.fillStyle='#fff';x.font='104px FD';x.textAlign='center';x.textBaseline='middle';[...A].forEach((q,i)=>x.fillText(q,(i%N+.5)*128,(Math.floor(i/N)+.5)*128+4));
  const tx=new T.CanvasTexture(c);tx.anisotropy=4;const str=NAK.map(n=>n[0].toUpperCase().replace(' ','·')).join('·')+'·';const a=[],g=[];let k=0;
  for(let q=3.3;q<(this.small?7.2:10.5);q*=1.062){const w=.105*Math.pow(q/3.3,.8),n=Math.floor(TAU*q/w);for(let i=0;i<n;i++){const u=str[(k+i)%str.length];a.push(q,-i/n*TAU,Math.random(),w*1.25);g.push(A.indexOf(u))}k+=n+11}
  const G=new T.InstancedBufferGeometry();G.index=new T.PlaneGeometry(1,1).index;G.attributes.position=new T.PlaneGeometry(1,1).attributes.position;G.attributes.uv=new T.PlaneGeometry(1,1).attributes.uv;
  G.setAttribute('a',new T.InstancedBufferAttribute(new Float32Array(a),4));G.setAttribute('g',new T.InstancedBufferAttribute(new Float32Array(g),1));G.instanceCount=g.length;
  this.lu={t:{value:0},i:{value:0},o:{value:1},tx:{value:tx},c:{value:new T.Color('#e8cf98')}};
  const m=new T.ShaderMaterial({uniforms:this.lu,transparent:true,depthWrite:false,vertexShader:`attribute vec4 a;attribute float g;uniform float t,i;varying vec2 v;varying float al;
  void main(){float k=smoothstep(a.z*.45,.55+a.z*.45,i);float r=a.x*mix(1.9+a.z*1.6,1.,k);float th=a.y+t*(.22/a.x)*(1.+.0*a.z)*step(0.,1.)+(1.-k)*(2.6+a.z*3.);
  vec3 c=vec3(r*cos(th),r*sin(th),-.6+sin(a.x*1.7-t*.5)*.28+(1.-k)*(a.z-.5)*9.);float w=th-1.5707963;vec2 q=position.xy*a.w;q=vec2(q.x*cos(w)-q.y*sin(w),q.x*sin(w)+q.y*cos(w));
  v=(uv+vec2(mod(g,8.),7.-floor(g/8.)))/8.;al=smoothstep(3.25,3.7,a.x)*(1.-smoothstep(5.,10.5,a.x))*(.55+.45*sin(a.z*40.+t*.7));gl_Position=projectionMatrix*modelViewMatrix*vec4(c+vec3(q,0.),1.);float ny=gl_Position.y/gl_Position.w;al*=smoothstep(-.5,-.02,ny);}`,
  fragmentShader:`uniform sampler2D tx;uniform float o;uniform vec3 c;varying vec2 v;varying float al;void main(){float a=texture2D(tx,v).a*al*o;if(a<.01)discard;gl_FragColor=vec4(c,a);}`});
  this.let=new T.Mesh(G,m);this.let.frustumCulled=false;this.let.renderOrder=-1;this.lg=new T.Group();this.lg.add(this.let);this.s.add(this.lg)}
 set(lons,asc,snap=true){ // stones at true sidereal longitudes; ascendant under the pointer
  const near=lons.map((l,i)=>lons.reduce((n,o,j)=>n+(j<i&&Math.abs(((l-o+540)%360)-180)<9?1:0),0));
  this.tg=lons.map((l,i)=>({a:l*PI/180,q:1.515-(near[i]%3)*.2,z:near[i]?.09*near[i]:0}));this.tz=PI/2-asc*PI/180;
  if(snap){this.cg=this.tg.map(o=>({...o}));this.zodA=this.tz}else{const turn=TAU*2;this.cg.forEach((o,i)=>{while(this.tg[i].a<o.a+TAU*(1+(i%3)))this.tg[i].a+=TAU});while(this.tz<this.zodA+turn)this.tz+=TAU}}
 size(w,h){this.w=w;this.h=h;this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.small?1.8:1.75));this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.H=2*Math.tan(14*PI/180)*20;this.W=this.H*w/h}
 render(dt,st,px=0,py=0){const s=st;this.t+=dt;this.spin+=dt*.06;
  const k=1-Math.exp(-dt*1.6);this.zodA+=(this.tz-this.zodA)*k;this.cg.forEach((o,i)=>{const g=this.tg[i];o.a+=(g.a-o.a)*k;o.q+=(g.q-o.q)*k;o.z+=(g.z-o.z)*k;const m=this.gems[i];m.position.set(o.q*Math.cos(o.a),o.q*Math.sin(o.a),o.z)});
  const R=s.r*this.H/3.0,X=(s.x-.5)*this.W,Y=(.5-s.y)*this.H;this.root.scale.setScalar(R);this.root.position.set(X,Y,0);this.root.rotation.set(s.rx+py*.05,s.ry+px*.07,0);
  const g=s.g,e=s.e,t=this.t,z=this.zodA+(s.sp||0);
  const gim=(o,ax,ay,sx,sy,rz,ez)=>{o.rotation.set(g*(ax+t*sx),g*(ay+t*sy),0);o.rotation.order='XYZ';o.children[0].parent.position.z=ez*e;o.userData.z=rz;o.rotateZ(rz)};
  // unwind gimbal angles to the nearest half turn as g falls
  const nr=v=>v-Math.round(v/TAU)*TAU;
  const gi=(o,ax,ay,rz,ez)=>{o.rotation.set(g*nr(ax),g*nr(ay),0);o.rotateZ(rz);o.position.z=ez*e};
  gi(this.rim,.12*Math.sin(t*.3),.25+.1*Math.sin(t*.22),this.spin*.8,-1.1);
  gi(this.nak,1.12+.14*Math.sin(t*.27),.5*Math.sin(t*.16),z,-.45);
  gi(this.rashi,-.5+.2*Math.sin(t*.21+1),.95+.18*Math.sin(t*.19),z,.25);
  gi(this.track,.35+.3*Math.sin(t*.25),-.85+.2*Math.sin(t*.3+2),z,.95);
  gi(this.sp,.1*Math.sin(t*.4),.2*Math.sin(t*.31),-this.spin*1.6,1.45);gi(this.sun,.1*Math.sin(t*.4),.24*Math.sin(t*.31),this.spin*.0,1.95);
  this.pt.visible=g<.02&&e<.02;
  if(this.lg){this.lg.scale.setScalar(R);this.lg.position.set(X,Y,0);this.lg.rotation.set(s.rx*.7+py*.03,s.ry*.7+px*.04,0);this.lu.t.value=t;this.lu.i.value=this.intro;this.lu.o.value=s.l;this.let.visible=s.l>.01}
  this.key.position.set(-4+px*5+Math.sin(t*.3)*2,6-py*3,7);this.r.render(this.s,this.cam)}
}
