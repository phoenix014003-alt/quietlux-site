import * as T from 'three';import {PI,TAU,V,lerp,cl,ss,C,rnd,seed,cvs,mesh,rb,cyl,lathe,drum,phys,glow,blob,rim} from './kit.js';
export class Micro{
 constructor(small){const S=this.s=new T.Scene(),G=this.g=new T.Group();S.add(G);
  const W=phys('#ffffff',{roughness:.26,clearcoat:.8,clearcoatRoughness:.16}),N=phys('#0d2b38',{roughness:.24,clearcoat:1,clearcoatRoughness:.12}),K=phys('#14161a',{roughness:.42,clearcoat:.4}),R=new T.MeshStandardMaterial({color:'#1b1c20',roughness:.85}),Cr=new T.MeshStandardMaterial({color:'#e6e8ea',metalness:1,roughness:.16}),St=new T.MeshStandardMaterial({color:'#aeb4ba',metalness:1,roughness:.34});const GL=this.gl=glow('#5ff5cf',1.7),LP=this.lp=glow('#fff0d2',2.6);
  const add=(g,m,x,y,z,p=G)=>{const o=mesh(g,m,x,y,z);p.add(o);return o};
  // base: a rounded foot seen from above, in two layers
  const foot=(x0,x1,w,r)=>{const s=new T.Shape(),h=w/2;s.moveTo(x0+r,-h);s.lineTo(x1-r,-h);s.quadraticCurveTo(x1,-h,x1,-h+r);s.lineTo(x1,h-r);s.quadraticCurveTo(x1,h,x1-r,h);s.lineTo(x0+r,h);s.quadraticCurveTo(x0,h,x0,h-r);s.lineTo(x0,-h+r);s.quadraticCurveTo(x0,-h,x0+r,-h);return s};
  const slab=(s,d,b,m,y)=>add(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:6,curveSegments:24}).rotateX(-PI/2),m,0,y,0);
  slab(foot(-1.75,2.15,2.1,.5),.1,.05,N,.06);slab(foot(-1.68,2.1,2.0,.48),.26,.09,W,.24);slab(foot(-.95,.85,1.5,.42),.05,.03,N,.64);
  add(rb(.9,.03,.05,.014),GL,-1.05,.5,1.06).rotation.x=0;
  // illuminator
  add(drum(.62,.2,.05),K,0,.7,0);add(drum(.5,.22,.05),N,0,.82,0);const rg=add(new T.TorusGeometry(.43,.026,16,80).rotateX(PI/2),GL,0,1.045,0);add(new T.SphereGeometry(.36,48,20,0,TAU,0,PI/2).scale(1,.42,1),LP,0,1.03,0);
  // arm: one sweeping C, white, with a dark inlay and a line of light
  const band=(o,i,z,b,m)=>{const s=new T.Shape();s.moveTo(...o[0]);for(let k=1;k<o.length;k+=3)s.bezierCurveTo(...o[k],...o[k+1],...o[k+2]);s.lineTo(...i[0]);for(let k=1;k<i.length;k+=3)s.bezierCurveTo(...i[k],...i[k+1],...i[k+2]);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:z-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:7,curveSegments:40});g.translate(0,0,-(z-2*b)/2);return add(g,m,0,0,0)};
  band([[2.02,.3],[2.25,1.3],[2.5,2.5],[2.12,3.5],[1.85,4.25],[1.1,4.72],[.1,4.72]],[[.1,4.02],[.8,4.02],[1.28,3.72],[1.42,3.1],[1.62,2.3],[1.3,1.4],[.98,.3]],.78,.12,W);
  band([[1.46,.62],[1.72,1.5],[1.96,2.4],[1.72,3.18],[1.52,3.86],[1.0,4.24],[.35,4.28]],[[.35,4.1],[.86,4.06],[1.3,3.72],[1.47,3.1],[1.68,2.3],[1.38,1.42],[1.12,.62]],.9,.03,N);
  const ln=new T.CatmullRomCurve3([V(1.62,.8,0),V(1.86,1.7,0),V(1.88,2.7,0),V(1.6,3.55,0),V(1.0,4.1,0)]);for(const z of[-.47,.47])add(new T.TubeGeometry(ln,80,.017,10),GL,0,0,z);
  // focus knobs, both sides
  this.kn=[];for(const z of[-1,1]){const k=new T.Group();k.position.set(1.42,1.22,z*.42);k.rotation.x=z*PI/2;G.add(k);this.kn.push(k);add(drum(.43,.26,.05),N,0,0,0,k);for(let i=0;i<40;i++){const a=i/40*TAU,o=add(rb(.022,.17,.03,.008,2),K,Math.cos(a)*.432,.13,Math.sin(a)*.432,k);o.rotation.y=-a}add(new T.TorusGeometry(.31,.014,12,64).rotateX(PI/2),GL,0,.262,0,k);add(drum(.23,.2,.04),W,0,.25,0,k);add(drum(.12,.05,.02),Cr,0,.44,0,k)}
  // stage, slide and clips
  add(rb(.5,.5,.62,.08),K,1.18,2.02,0);add(rb(2.3,.13,1.9,.05),K,-.02,2.2,0);add(rb(2.1,.07,1.7,.03),N,-.02,2.1,0);add(rb(.12,.08,1.5,.03),St,.72,2.3,0);
  const sl=new T.Group();sl.position.set(-.05,2.285,0);G.add(sl);add(rb(.62,.025,1.66,.01,2),phys('#eafff7',{transparent:true,opacity:.42,roughness:.04,clearcoat:1}),0,0,0,sl);add(new T.CircleGeometry(.17,48).rotateX(-PI/2).scale(1,1,1.5),new T.MeshBasicMaterial({color:C('#ff2e63').multiplyScalar(1.15),transparent:true,opacity:.85}),0,.018,0,sl);add(rb(.6,.027,.36,.01,2),W,0,.001,-.64,sl);
  for(const z of[-.5,.5]){const c=add(rb(.7,.025,.09,.01,2),Cr,-.28,2.32,z);c.rotation.y=z*.6}
  for(const[y,h]of[[1.52,.5]]){const kb=add(cyl(.11,.11,h),K,-.72,y+.2,.92);add(cyl(.15,.15,.16),R,-.72,y-.1,.92)}
  // condenser
  add(drum(.36,.3,.04),K,0,1.74,0);add(drum(.46,.14,.04),St,0,1.6,0);add(drum(.3,.18,.04),K,0,1.45,0);
  // head and turret
  const H=new T.Group();H.position.set(-.02,3.98,0);G.add(H);add(drum(.66,.5,.08),W,0,.18,0,H);add(drum(.7,.1,.03),N,0,.12,0,H);add(new T.TorusGeometry(.685,.018,12,90).rotateX(PI/2),GL,0,.245,0,H);
  const tu=this.tu=new T.Group();tu.position.set(-.3,-.02,0);tu.rotation.z=-.27;H.add(tu);add(lathe([[0,.14],[.5,.14],[.56,.1],[.6,0],[.56,-.1],[.42,-.2],[0,-.24]]),K,0,0,0,tu);const spin=this.spin=new T.Group();tu.add(spin);
  const RC=['#ffd23c','#ff3b30','#ffffff','#2f7bff'];for(let i=0;i<4;i++){const a=i/4*TAU+PI,o=new T.Group();o.position.set(Math.cos(a)*.3,-.12,Math.sin(a)*.3);o.rotation.set(-Math.sin(a)*.27*-1,0,Math.cos(a)*.27);o.rotation.order='YXZ';spin.add(o);const l=[.52,.7,.84,.8][i],b=new T.Group();b.scale.y=-1;o.add(b);const m=new T.Group();o.add(m);
   const pr=(r0,r1,y0,y1,mt)=>{const h=y1-y0;const q=add(cyl(r0,r1,h,48),mt,0,-y0-h/2,0,m);return q};pr(.2,.2,0,.12,Cr);pr(.185,.185,.12,l*.62,Cr);pr(.19,.19,l*.36,l*.36+.05,glow(RC[i],.95));pr(.185,.11,l*.62,l*.86,Cr);pr(.1,.07,l*.86,l,K)}
  // twin eyepieces
  const B=new T.Group();B.position.set(-.18,.62,0);B.rotation.z=.82;H.add(B);add(rb(.86,.62,1.12,.2,8),W,0,.22,0,B);add(rb(.88,.1,1.14,.05),N,0,.42,0,B);this.eye=[];for(const z of[-.31,.31]){const e=new T.Group();e.position.set(0,.5,z);B.add(e);add(drum(.235,.16,.03),W,0,0,0,e);add(drum(.2,.82,.02),N,0,.1,0,e);add(cyl(.206,.206,.05,64),GL,0,.4,0,e);add(drum(.235,.2,.04),K,0,.74,0,e);add(lathe([[.15,.92],[.22,.92],[.255,1.0],[.265,1.1],[.24,1.13],[.2,1.08],[.17,.98]]),R,0,0,0,e);add(new T.CircleGeometry(.165,48).rotateX(-PI/2),phys('#1a5a5a',{roughness:.03,clearcoat:1,envMapIntensity:2.4}),0,.955,0,e);const t=new T.Object3D();t.position.y=1.1;e.add(t);this.eye.push(t)}
  // light going up through the slide
  this.bm=new T.Mesh(cyl(.13,.3,1.1,48,true),new T.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:T.AdditiveBlending,uniforms:{k:{value:.4}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float k;void main(){gl_FragColor=vec4(vec3(1.,.86,.6)*k*(1.-v.y*.7),1.);}'}));this.bm.position.y=1.42;G.add(this.bm);
  this.bl=blob(7.4,4.6,.5);this.bl.position.set(.25,.012,.1);G.add(this.bl);
  // specks in the air
  seed(11);const n=small?26:54;this.pt=new T.InstancedMesh(new T.SphereGeometry(1,16,12),rim(phys('#fff1e4',{roughness:.3,transparent:true,opacity:.55}),'#ffffff',2,.9),n);this.pt.castShadow=false;this.pd=Array.from({length:n},()=>({x:rnd()*13-6,y:rnd()*7.5-.6,z:rnd()*9-5,r:.018+.07*Math.pow(rnd(),3),s:rnd()*9}));S.add(this.pt);
  const k=this.key=new T.DirectionalLight('#fff4e8',2.3);k.position.set(-4,8,6);k.castShadow=true;k.shadow.mapSize.set(small?1024:2048,small?1024:2048);Object.assign(k.shadow.camera,{left:-4,right:4,top:6,bottom:-2,near:1,far:22});k.shadow.bias=-.0004;k.shadow.normalBias=.03;k.shadow.radius=5;S.add(k,this.hm=new T.HemisphereLight('#fff','#ffd9bd',.6));this.rl=new T.DirectionalLight('#ffb27a',.8);this.rl.position.set(6,4,-6);S.add(this.rl);this.pl=new T.PointLight('#ffd9a0',4,3.2,1.6);this.pl.position.set(0,1.5,.2);S.add(this.pl)}
 night(n){this.key.intensity=lerp(2.3,.85,n);this.key.color.set('#fff4e8').lerp(C('#ffd6b0'),n);this.hm.intensity=lerp(.5,.1,n);this.s.environmentIntensity=lerp(.95,.34,n);this.rl.intensity=lerp(.8,2.6,n);this.gl.color.set('#5ff5cf').multiplyScalar(lerp(1.05,1.75,n));this.lp.color.set('#fff0d2').multiplyScalar(lerp(1.7,3.2,n));this.bm.material.uniforms.k.value=lerp(.16,.5,n);this.pl.intensity=lerp(2,14,n);this.bl.material.opacity=lerp(.5,.8,n)}
 tick(t,dt,o){this.g.rotation.y=o.sp||0;const M=this.m||=new T.Matrix4();this.pd.forEach((q,i)=>{M.makeScale(q.r,q.r,q.r);M.setPosition(q.x+Math.sin(t*.13+q.s)*.5,q.y+Math.sin(t*.17+q.s*2)*.4,q.z);this.pt.setMatrixAt(i,M)});this.pt.instanceMatrix.needsUpdate=true;this.sp=lerp(this.sp||0,o.turn||0,1-Math.exp(-dt*4));this.spin.rotation.y=this.sp;for(const k of this.kn)k.children.forEach(()=>0)}
}
