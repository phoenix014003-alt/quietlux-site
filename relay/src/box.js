import * as T from 'three';import {PI,cl,lerp,ss,canvas,tex,fibre,drawLogo,std,mesh,tube,dn,duoNum,small,rnd} from './kit.js';import {ll} from './geo.js';
export const BW=5.8,BD=6.6,BH=3.7,TH=.07;
const flute=()=>tex(canvas(256,16,(x)=>{x.fillStyle='#b98a55';x.fillRect(0,0,256,16);x.strokeStyle='#6e4520';x.lineWidth=2;x.beginPath();for(let i=0;i<=256;i++)x.lineTo(i,8+Math.sin(i/256*PI*2*16)*4.6);x.stroke();x.fillStyle='#d9b080';x.fillRect(0,0,256,2);x.fillRect(0,14,256,2)}),1,[10,1]);
const crease=(x,w,h)=>{x.fillStyle='#5d3a18';x.globalAlpha=.14;x.fillRect(0,0,w,5);x.fillRect(0,h-5,w,5);x.fillRect(0,0,5,h);x.fillRect(w-5,0,5,h);x.globalAlpha=1};
const INK='#1236ff';
const icons=(x,X,Y,s)=>{x.save();x.translate(X,Y);x.scale(s,s);x.strokeStyle=x.fillStyle=INK;x.lineWidth=5;x.strokeRect(0,0,70,86);x.beginPath();x.moveTo(20,14);x.lineTo(50,14);x.quadraticCurveTo(50,42,37,44);x.lineTo(37,64);x.lineTo(49,72);x.lineTo(21,72);x.lineTo(33,64);x.lineTo(33,44);x.quadraticCurveTo(20,42,20,14);x.fill();x.strokeRect(86,0,70,86);for(const d of[104,130]){x.beginPath();x.moveTo(d,12);x.lineTo(d+11,32);x.lineTo(d+4,32);x.lineTo(d+4,64);x.lineTo(d-4,64);x.lineTo(d-4,32);x.lineTo(d-11,32);x.fill()}x.fillRect(94,68,54,6);x.restore()};
export class Box{
 constructor(){this.g=new T.Group();const g=this.g,Q=small?512:1024,ed=std('#fff',{map:flute(),roughness:.9});
  const out=(w,h,f)=>std('#fff',{roughness:.86,map:tex(canvas(Q,Math.round(Q*h/w),(x,a,b)=>{fibre(x,a,b,'#c99b67',small?1400:4200);crease(x,a,b);f?.(x,a,b)}))});
  // blue lining with real latitude and longitude lines
  const lin=(w,h,f)=>{const c=canvas(Q,Math.round(Q*h/w),(x,a,b)=>{x.fillStyle='#000';x.fillRect(0,0,a,b);f(x,a,b)});return tex(c)};
  const grid=(x,a,b)=>{x.strokeStyle='#fff';x.globalAlpha=.55;x.lineWidth=1.5;const n=a/14;for(let i=0;i<=a;i+=n){x.beginPath();x.moveTo(i,0);x.lineTo(i,b);x.stroke()}for(let i=0;i<=b;i+=n){x.beginPath();x.moveTo(0,i);x.lineTo(a,i);x.stroke()}x.globalAlpha=1};
  this.lining=t=>{const m=new T.MeshPhysicalMaterial({color:'#0a2cff',roughness:.85,specularIntensity:.12,emissiveMap:t,emissive:'#fff'});dn(m,'color','#0526ff','#0a1444');dn(m,'emissive','#3f62ff','#1c36a8');return m};
  this.floorC=canvas(Q*2,Math.round(Q*2*BD/BW),(x,a,b)=>{x.fillStyle='#000';x.fillRect(0,0,a,b)});this.floorT=tex(this.floorC);
  const side=this.lining(lin(BW,BH,grid)),sd2=this.lining(lin(BD,BH,grid));const kr=out(BW,BD);
  const panel=(w,h,o,i)=>{const m=mesh(new T.BoxGeometry(w,h,TH),[ed,ed,ed,ed,o,i]);m.position.set(0,h/2,0);return m};
  const bot=mesh(new T.BoxGeometry(BW,TH,BD),[ed,ed,this.lining(this.floorT),kr,ed,ed],[0,TH/2,0]);g.add(bot);this.bot=bot;
  this.labelC=canvas(880,1120,()=>{});this.labelT=tex(this.labelC);
  const F={f:out(BW,BH,(x,a,b)=>{drawLogo(x,a*.29,b*.3,a*.42,INK);x.font=`600 ${a*.018}px "Hanken Grotesk"`;x.fillStyle=INK;x.fillText('DELIVERED BEYOND SPEED',a*.085,b*.47);icons(x,a*.085,b*.68,a/1024*1.25)}),b:out(BW,BH,(x,a,b)=>{drawLogo(x,a*.5,b*.5,a*.66,INK)}),l:out(BD,BH,(x,a,b)=>{drawLogo(x,a*.5,b*.42,a*.7,INK);icons(x,a*.72,b*.72,a/1024*1.1)}),r:out(BD,BH,(x,a,b)=>{drawLogo(x,a*.5,b*.42,a*.7,INK);icons(x,a*.72,b*.72,a/1024*1.1)})};
  const tape=std('#1438ff',{roughness:.3,map:tex(canvas(1024,128,(x)=>{x.fillStyle='#fff';x.fillRect(0,0,1024,128);for(let i=0;i<4;i++)drawLogo(x,128+i*256,64,170,'#9db0ff')}),1,[1,1])});this.tapeM=tape;
  this.w=[];const flO=out(BW,BD/2),flI=out(BD,BW/2),lf=this.lining(lin(BW,BD/2,grid)),lf2=this.lining(lin(BD,BW/2,grid));
  [['f',BW,0,BD/2,0],['b',BW,PI,-BD/2,0],['r',BD,PI/2,0,BW/2],['l',BD,-PI/2,0,-BW/2]].forEach(([k,w,ry,z,x],i)=>{const a=new T.Group();a.position.set(x,TH/2,z);a.rotation.y=ry;const p=new T.Group();a.add(p);const long=i<2;p.add(panel(w-(long?0:TH*2),BH,F[k],long?side:sd2));const fp=new T.Group();fp.position.y=BH;p.add(fp);const fh=(long?BD:BW)/2-.01;fp.add(panel(w-(long?.02:TH*2+.02),fh,long?flO:flI,long?lf:lf2));
   if(long){const t=mesh(new T.PlaneGeometry(BW,.34),tape.clone(),[0,fh-.17,TH/2+.004],0,0);t.material.map=tape.map;fp.add(t);const e=mesh(new T.PlaneGeometry(.68,.9),t.material,[0,0,0],0,0);e.visible=false;this.tm=(this.tm||[]).concat(t.material)}
   if(k==='f'){const l=mesh(new T.PlaneGeometry(1.92,2.44),std('#fff',{map:this.labelT,roughness:.55}),[1.62,BH*.5,TH/2+.008],0,0);p.add(l);this.label=l}
   g.add(a);this.w.push({p,fp,long})});
  // string
  const sm=this.strM=std('#ff4a1c',{roughness:.55});duoNum(sm,'emissiveIntensity',0,.9,1);sm.emissive.set('#ff4a1c');const R=.045,x=BW/2+.06,z=BD/2+.06,y0=.0,y1=BH+TH+.08;const loop=(a,ax)=>{const c=.12,P=[];const pt=(u,v)=>P.push(ax?new T.Vector3(.0,v,u):new T.Vector3(u,v,0));const e=(u0,v0,u1,v1)=>{for(let i=0;i<=10;i++)pt(lerp(u0,u1,i/10),lerp(v0,v1,i/10))};e(0,y1,a-c,y1);e(a,y1-c,a,y0+c);e(a-c,y0,-a+c,y0);e(-a,y0+c,-a,y1-c);e(-a+c,y1,-.02,y1);return P};
  this.st=[];const add=(pts,r=R,seg=220)=>{const m=mesh(tube(pts,r,seg,8),sm);m.userData.n=m.geometry.index.count;this.st.push(m);g.add(m)};add(loop(x,0));add(loop(z,1));
  for(const s of[-1,1]){add([[0,y1+.03,0],[s*.35,y1+.36,.12],[s*.95,y1+.46,.3],[s*1.12,y1+.2,.12],[s*.6,y1+.06,-.08],[0,y1+.08,0]],R,70);add([[0,y1+.05,0],[s*.3,y1+.1,.4],[s*.55,y1+.05,.85],[s*.5,y1+.03,1.25]],R,40)}g.add(this.kn=mesh(new T.SphereGeometry(.1,16,12),sm,[0,y1+.07,0]));
  this.open(0)}
 floor(b){const c=this.floorC,x=c.getContext('2d'),W=c.width,H=c.height,S=W/BW;const w=(X,Y)=>[((X/20000-.5)*5+BW/2)*S,((Y/20000-.5*5.6934/5)*5+BD/2)*S];x.fillStyle='#000';x.fillRect(0,0,W,H);x.strokeStyle='#888';x.lineWidth=S*.007;x.fillStyle='#fff';x.font=`${S*.075}px Cinzel`;x.textAlign='center';
  const my=la=>Math.log(Math.tan(PI/4+la*PI/360))*180/PI,X=lo=>(lo-b[0])/(b[1]-b[0])*20000,Y=la=>(my(b[3])-my(la))/(b[1]-b[0])*20000;for(let lo=65;lo<=100;lo+=5){const p=w(X(lo),0)[0];x.beginPath();x.moveTo(p,0);x.lineTo(p,H);x.stroke();if(p>30&&p<W-30)x.fillText(lo+'° E',p,H-S*.05)}for(let la=5;la<=40;la+=5){const p=w(0,Y(la))[1];x.beginPath();x.moveTo(0,p);x.lineTo(W,p);x.stroke();if(p>30&&p<H-30){x.textAlign='left';x.fillText(la+'° N',S*.05,p-S*.03);x.textAlign='center'}}
  this.floorT.needsUpdate=true}
 // 0 shut and tied, 1 lying flat
 open(k){this.k=k;const tie=1-ss(0,.16,k);this.st.forEach((m,i)=>{m.visible=tie>.01;m.geometry.setDrawRange(0,Math.floor(m.userData.n*tie/48)*48)});this.kn.visible=tie>.5;this.w.forEach(({p,fp,long},i)=>{const f=long?ss(.14,.46,k):ss(.22,.54,k),w=ss(.42+i*.025,.9+i*.025,k);p.rotation.x=w*(PI/2-.012);fp.rotation.x=lerp(-PI/2,.35*(1-ss(.6,1,k))+.03,f);fp.position.z=long?0:-TH*1.05*(1-f)});this.w.forEach(({fp,long})=>{fp.position.y=BH+(long?TH/2:-TH*.6)*(1-ss(.14,.4,k))})}
}
/* the shipping label, redrawn as you type */
export const label=(B,d)=>{const x=B.labelC.getContext('2d'),W=880,H=1120;x.fillStyle='#fbfbf9';x.fillRect(0,0,W,H);const k='#0b1020';x.fillStyle=k;x.strokeStyle=k;x.lineWidth=5;x.strokeRect(22,22,W-44,H-44);const ln=y=>{x.fillRect(22,y,W-44,4)};drawLogo(x,240,98,360,'#1236ff');x.textAlign='right';x.font='600 30px "Hanken Grotesk"';x.fillText(d.svc||'Next day',W-52,92);x.font='500 24px "Hanken Grotesk"';x.fillText(d.date||'',W-52,128);ln(168);x.textAlign='left';
 const fit=(t,X,Y,s,w,f='Cinzel',b=700)=>{do{x.font=`${b} ${s}px ${f}`;s-=2}while(x.measureText(t).width>w&&s>16);x.fillText(t,X,Y)};
 x.font='600 24px "Hanken Grotesk"';x.fillText('From',52,212);fit((d.a||'Gurugram').toUpperCase(),52,268,52,W-104);x.font='500 28px "Hanken Grotesk"';x.fillText(d.an||'',52,308);ln(338);x.font='600 24px "Hanken Grotesk"';x.fillText('To',52,382);fit((d.b||'Mumbai').toUpperCase(),52,478,96,W-104,'Cinzel',800);x.font='500 30px "Hanken Grotesk"';x.fillText(d.bn||'',52,524);x.fillText(d.bs||'',52,562);ln(592);
 [['Weight',d.kg||'1 kg'],['Size',d.dim||'30 × 22 × 14'],['Pay',d.pay||'Prepaid']].forEach(([a,b],i)=>{const X=52+i*270;x.font='600 22px "Hanken Grotesk"';x.fillText(a,X,634);x.font='700 32px "Hanken Grotesk"';x.fillText(b,X,676)});ln(708);
 const id=d.id||'RLY 0000 0000',s=[...id].map(c=>c.charCodeAt(0));let X=62,i=0;while(X<W-66){const v=(s[i%s.length]*(i+7)*31)%97,w=3+v%4*3;if(i%2===0)x.fillRect(X,744,w,220);X+=w+(i%2?1:0);i++}x.textAlign='center';x.font='700 44px "Hanken Grotesk"';x.fillText(id,W/2,1026);x.font='500 24px "Hanken Grotesk"';x.fillText('Scan or type this number to follow it',W/2,1068);B.labelT.needsUpdate=true};
