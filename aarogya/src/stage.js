import * as T from 'three';import {PI,V,lerp,cl,ss,C,NOISE,NG} from './kit.js';import {Micro} from './micro.js';import {Cells} from './cells.js';import {Dna} from './dna.js';import {Rack} from './rack.js';import {Slide} from './slide.js';
// the washes, light then dark: [edge, middle]
const BG={micro:[['#cf5a2a','#eda15c'],['#180a07','#5b2817']],cells:[['#e39a70','#f4dcbc'],['#220907','#74251a']],dna:[['#1d5557','#5d9f90'],['#07191d','#1c514f']],rack:[['#e2b583','#f5e4c5'],['#170c08','#4d2c19']],slide:[['#9dbd97','#e2ebcd'],['#0b1a13','#2b4d37']]};
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
// the edge of a spreading wash. the same sum of waves is used for the words, so paint and text part along one line
export const edge=a=>1+.055*Math.sin(a*3+.7)+.038*Math.sin(a*5+2.1)+.026*Math.sin(a*8+4.2)+.016*Math.sin(a*13+1.3);
export class Stage{
 constructor(cv,{small,font}){this.small=small;const r=this.r=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});r.toneMapping=T.NoToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.autoClear=false;this.font=font;this.w={};this.cam=new T.PerspectiveCamera(30,1,.1,90);this.t=0;this.bo=0;
  const q=this.q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;this.qs=new T.Scene();this.qs.add(q);this.qc=new T.Camera();const n=v=>({value:v}),M=(f,u,o={})=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false,...o});
  const side=()=>({s:n(null),d:n(null),bg:n(new T.Color()),f:n(8)}),a=side(),b=side();this.sd=[a,b];
  // 1. lay the drawing down: colour in rgb, how hard the pen presses in alpha
  this.lay=M(`varying vec2 v;uniform sampler2D s0,d0,s1,d1;uniform vec3 g0,g1;uniform vec2 c,px;uniform float f0,f1,r,on,bo,ui;${NOISE}
   float lz(sampler2D d,vec2 u){float x=texture2D(d,u).r;return .1*90./(90.-x*89.9);}
   vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
   vec4 one(sampler2D s,sampler2D d,vec3 g,float f,vec2 u0){vec2 q=u0*px/ui;vec2 u=u0+(vec2(n2(q*.013+bo*3.1),n2(q*.013+40.+bo*1.7))-.5)*3.4*ui/px+(vec2(n2(q*.09+bo),n2(q*.09+70.))-.5)*1.7*ui/px;
     vec3 k=srgb(min(texture2D(s,u).rgb,1.));float z=lz(d,u);float w=(.75+1.25*n2(q*.021+5.))*ui;vec2 e=w/px;float l=lz(d,u-vec2(e.x,0.)),R=lz(d,u+vec2(e.x,0.)),t=lz(d,u+vec2(0.,e.y)),B=lz(d,u-vec2(0.,e.y));
     float m=min(min(l,R),min(t,B)),lap=max(0.,abs(l+R+t+B-4.*z)-.45*max(abs(l-R),abs(t-B)))/min(z,m);float far=smoothstep(f*1.12,f*2.1,min(z,m));float ink=smoothstep(.012,.04,lap)*(1.-far*.92)*(.55+.45*smoothstep(.25,.5,n2(q*.035+17.)));
     float hz=z>80.?0.:far;k=mix(k,srgb(g),hz*.52);return vec4(k,ink);}
   void main(){vec4 o=one(s0,d0,g0,f0,v);if(on>.5){vec2 q=(v-c)*px;float a=atan(q.y,q.x),d=length(q),E=1.+.055*sin(a*3.+.7)+.038*sin(a*5.+2.1)+.026*sin(a*8.+4.2)+.016*sin(a*13.+1.3);
      float R=r*E,m=min(px.x,px.y);float fz=(fb(v*px/ui*.012)-.5)*.05*m+(fb(v*px/ui*.05+9.)-.5)*.018*m;float e=(R+fz-d)/m;
      if(e>0.){vec4 p=one(s1,d1,g1,f1,v);float rimp=exp(-e*46.)*.55+exp(-e*160.)*.35;p.rgb*=1.-rimp*vec3(.35,.5,.55);p.a*=smoothstep(0.,.03,e);o=p;}
      else{float bl=exp(e*30.);o.rgb=mix(o.rgb,o.rgb*mix(vec3(1.),srgb(g1)*.75+.2,.8),bl*.75);float sp=n2(v*px/ui*.055+31.);o.rgb=mix(o.rgb,srgb(g1)*.92,smoothstep(.80,.84,sp)*smoothstep(-.2,-.02,e));}}
    gl_FragColor=o;}`,{s0:a.s,d0:a.d,g0:a.bg,f0:a.f,s1:b.s,d1:b.d,g1:b.bg,f1:b.f,c:n(new T.Vector2()),px:n(new T.Vector2()),r:n(0),on:n(0),bo:n(0),ui:n(1)});
  // 2. which way does the form run here
  this.ten=M(`varying vec2 v;uniform sampler2D t;uniform vec2 p;float l(vec2 o){return dot(texture2D(t,v+o*p).rgb,vec3(.3,.59,.11));}void main(){float a=l(vec2(-1,-1)),b=l(vec2(0,-1)),c=l(vec2(1,-1)),d=l(vec2(-1,0)),e=l(vec2(1,0)),f=l(vec2(-1,1)),g=l(vec2(0,1)),h=l(vec2(1,1));float x=c+2.*e+h-a-2.*d-f,y=f+2.*g+h-a-2.*b-c;gl_FragColor=vec4(x*x,y*y,x*y,1.);}`,{t:n(null),p:n(new T.Vector2())});
  this.sm=M(`varying vec2 v;uniform sampler2D t;uniform vec2 p;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float g=exp(-float(i*i)/12.);s+=texture2D(t,v+p*float(i)).rgb*g;w+=g;}gl_FragColor=vec4(s/w,1.);}`,{t:n(null),p:n(new T.Vector2())});
  // 3. the brush: each dab takes the calmest patch beside it, laid along the form
  this.kuw=M(`varying vec2 v;uniform sampler2D t,g;uniform vec2 px;uniform float R;${NOISE}
   void main(){vec3 T3=texture2D(g,v).rgb;float dl=sqrt(max((T3.x-T3.y)*(T3.x-T3.y)+4.*T3.z*T3.z,0.));float an=dl/(T3.x+T3.y+.0004);float ph=.5*atan(2.*T3.z,T3.x-T3.y)+1.5708;float flat_=smoothstep(.0002,.004,T3.x+T3.y);ph=mix(-.42+(n2(v*px/R*.02)-.5)*1.1,ph,flat_);
    vec2 A=vec2(cos(ph),sin(ph))/px*R*(1.+1.15*max(an,1.-flat_)),B=vec2(-sin(ph),cos(ph))/px*R*(1.-.38*an);vec3 best=vec3(0.);float tw=0.;
    for(int k=0;k<4;k++){vec2 sg=vec2(k==0||k==3?1.:-1.,k<2?1.:-1.);vec3 m=vec3(0.),q=vec3(0.);for(int i=0;i<=NK;i++)for(int j=0;j<=NK;j++){vec2 o=sg*vec2(float(i),float(j))/float(NK);vec3 c=texture2D(t,v+A*o.x+B*o.y).rgb;m+=c;q+=c*c;}float n=float((NK+1)*(NK+1));m/=n;q=abs(q/n-m*m);float w=1./(1.+pow(900.*(q.r+q.g+q.b),4.));w+=1e-5;best+=m*w;tw+=w;}
    gl_FragColor=vec4(best/tw,texture2D(t,v).a);}`,{t:n(null),g:n(null),px:n(new T.Vector2()),R:n(5)},{defines:{NK:small?3:4}});
  // 4. pen, bristles, paper, and the bare edge of the sheet
  this.fin=M(`varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float n,ui,bo,mg;${NOISE}
   void main(){vec2 q=v*px/ui;vec4 k=texture2D(t,v);vec3 c=k.rgb;float an=-.42;vec2 r=vec2(cos(an)*q.x-sin(an)*q.y,sin(an)*q.x+cos(an)*q.y);
    float br=n2(r*vec2(.022,.42))*.6+n2(r*vec2(.05,.95)+7.)*.4;c*=1.+(br-.5)*mix(.07,.12,n);
    float lu=dot(c,vec3(.3,.59,.11));float pp=fb(q*.33)*.55+fb(q*.95+4.)*.45;c*=1.-(.5-pp)*mix(.17,.12,n)*(1.-lu*.35);c=mix(c,c*c*1.06+.0,smoothstep(.52,.36,pp)*.12);
    vec3 pen=mix(vec3(.17,.075,.06),vec3(.035,.012,.012),n);float ink=0.;vec2 e=.75*ui/px;ink=(k.a*2.+texture2D(t,v+vec2(e.x,0.)).a+texture2D(t,v-vec2(e.x,0.)).a+texture2D(t,v+vec2(0.,e.y)).a+texture2D(t,v-vec2(0.,e.y)).a)/6.;c=mix(c,pen,clamp(ink*1.5,0.,1.)*(.72+.28*pp));
    vec2 b=min(q,px/ui-q);float ed=min(b.x,b.y)+(fb(q*.018)-.5)*mg*1.25+(n2(r*vec2(.03,.6))-.5)*mg*.55;vec3 paper=mix(vec3(.957,.914,.827),vec3(.105,.068,.05),n)*(.95+.1*pp);float on=smoothstep(mg*.62,mg*.62+1.6,ed);c*=1.-exp(-max(ed-mg*.62,0.)*.09)*.16;c=mix(paper,c,on);
    gl_FragColor=vec4(c,1.);}`,{t:n(null),px:n(new T.Vector2()),n:n(0),ui:n(1),bo:n(0),mg:n(20)});
  const S=()=>{const s=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4});s.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);return s},o={depthBuffer:false};this.T=[S(),S()];this.A=new T.WebGLRenderTarget(4,4,o);this.B=new T.WebGLRenderTarget(4,4,o);this.G=[0,0].map(()=>new T.WebGLRenderTarget(4,4,{...o,type:T.HalfFloatType}))}
 world(k){if(this.w[k])return this.w[k];const o=k==='micro'?new Micro(this.small):k==='cells'?new Cells(this.small):k==='dna'?new Dna(this.small):k==='rack'?new Rack(this.small,this.font):new Slide(this.small,this.font);
  o.bg={a:{value:C('#000')},b:{value:C('#000')},c:{value:new T.Vector2(.66,.56)},as:{value:1},s:{value:Object.keys(BG).indexOf(k)*7.3}};const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:o.bg,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:`varying vec2 v;uniform vec3 a,b;uniform vec2 c;uniform float as,s;${NOISE}vec3 g(vec3 x){return pow(x,vec3(1./2.2));}
   void main(){vec2 q=(v-c)*vec2(as,1.);float d=length(q);vec2 p=v*vec2(as,1.);float k0=exp(-d*d*(as>1.?2.1:3.));
     // a big flat brush first, a smaller one over it. every dab carries one mixed colour
     vec3 A=g(a),B=g(b);float kk=k0;vec3 col=mix(A,B,k0);for(int l=0;l<3;l++){float S=l==0?.19:l==1?.115:.07;vec2 id=floor(p/S);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c2=id+vec2(float(x),float(y));float h=h2(c2+s+float(l)*17.),h1=h2(c2.yx+s*2.+3.),h3=h2(c2+9.7+s);if(l==2&&h3<.45)continue;vec2 o=(c2+.5+(vec2(h,h1)-.5)*.8)*S;float an=-.62+(h1-.5)*1.5+sin(o.x*2.+s)*.5;vec2 q2=p-o;q2=vec2(cos(an)*q2.x-sin(an)*q2.y,sin(an)*q2.x+cos(an)*q2.y)/S;float br=n2(vec2(q2.x*1.4+h*40.,q2.y*17.+h1*40.));float e=smoothstep(1.12,.98,abs(q2.x)+(br-.5)*.55)*smoothstep(.52,.44,abs(q2.y)+(br-.5)*.1);
       vec2 oc=(o/vec2(as,1.)-c)*vec2(as,1.);float ko=exp(-dot(oc,oc)*(as>1.?2.1:3.))+(h3-.5)*(l==0?.34:.42);vec3 cc=mix(A,B,clamp(ko,-.15,1.12));cc+=(h-.5)*vec3(.045,.0,-.045);cc*=.965+.07*br;col=mix(col,cc,e*(l==0?1.:.82));}}
     gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}`}));m.frustumCulled=false;m.renderOrder=-1000;o.s.add(m);o.n=-1;this.w[k]=o;return o}
 size(w,h,d){this.W=w;this.H=h;this.d=d;this.r.setPixelRatio(d);this.r.setSize(w,h,false);const x=Math.round(w*d),y=Math.round(h*d);for(const t of this.T)t.setSize(x,y);this.A.setSize(x,y);this.B.setSize(x,y);for(const g of this.G)g.setSize(x>>1,y>>1);for(const m of[this.lay,this.kuw,this.fin])m.uniforms.px.value.set(x,y);const ui=d*(this.small?.86:1);this.lay.uniforms.ui.value=ui;this.fin.uniforms.ui.value=d;this.kuw.uniforms.R.value=(this.small?4.4:6)*d;this.fin.uniforms.mg.value=this.small?11:22;this.ten.uniforms.p.value.set(1.5*d/x,1.5*d/y)}
 pass(m,to){this.q.material=m;this.r.setRenderTarget(to);this.r.render(this.qs,this.qc)}
 place(o){const c=this.cam,ce=Math.cos(o.el);c.fov=o.fov||30;c.aspect=this.W/this.H;c.position.set(o.t[0]+Math.sin(o.az)*ce*o.r,o.t[1]+Math.sin(o.el)*o.r,o.t[2]+Math.cos(o.az)*ce*o.r);c.lookAt(...o.t);if(o.up)c.rotateZ(o.up);c.setViewOffset(this.W,this.H,-o.ox*this.W,-o.oy*this.H,this.W,this.H);c.updateMatrixWorld()}
 draw(i,k,o,n){const w=this.world(k),t=this.T[i],r=this.r;NG.value=n;const b=BG[k];if(w.n!==n){w.n=n;w.night(n);w.bg.a.value.set(b[0][0]).lerp(C(b[1][0]),n);w.bg.b.value.set(b[0][1]).lerp(C(b[1][1]),n)}w.bg.as.value=this.W/this.H;w.bg.c.value.set(.5+o.ox,.5-o.oy+.02);this.place(o);r.setRenderTarget(t);r.clear();r.render(w.s,this.cam);const s=this.sd[i];s.s.value=t.texture;s.d.value=t.depthTexture;s.f.value=o.r;s.bg.value.copy(w.bg.a.value).lerp(w.bg.b.value,.6)}
 show(iris,n){const u=this.lay.uniforms;u.on.value=iris?1:0;u.bo.value=this.bo;if(iris){u.c.value.set(iris.x/this.W,1-iris.y/this.H);u.r.value=iris.r*this.d}this.pass(this.lay,this.A);this.ten.uniforms.t.value=this.A.texture;this.pass(this.ten,this.G[0]);const s=this.sm.uniforms,g=this.G[0];s.t.value=this.G[0].texture;s.p.value.set(1.3/g.width,0);this.pass(this.sm,this.G[1]);s.t.value=this.G[1].texture;s.p.value.set(0,1.3/g.height);this.pass(this.sm,this.G[0]);
  const k=this.kuw.uniforms;k.t.value=this.A.texture;k.g.value=this.G[0].texture;this.pass(this.kuw,this.B);const f=this.fin.uniforms;f.t.value=this.B.texture;f.n.value=n;f.bo.value=this.bo;this.pass(this.fin,null)}
 proj(o,p){this.place(o);const v=p.isObject3D?p.getWorldPosition(V()):V(...p);v.project(this.cam);return{x:(v.x*.5+.5)*this.W,y:(.5-v.y*.5)*this.H}}
}
