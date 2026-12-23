import {Body,MakeTime,SunPosition,EclipticGeoMoon,GeoVector,Ecliptic,SiderealTime,Observer,SearchRiseSet} from 'astronomy-engine';
const D=Math.PI/180,m=x=>((x%360)+360)%360;
const cent=d=>(d.getTime()/86400000+2440587.5-2451545)/36525;
export const ayan=d=>23.853056+1.396971*cent(d)+0.000309*cent(d)**2;   // Lahiri
export function lons(d){const t=MakeTime(d),a=ayan(d),T=cent(d),e=b=>Ecliptic(GeoVector(b,t,true)).elon;
 const node=125.04452-1934.136261*T+.0020708*T*T;
 return [SunPosition(t).elon,EclipticGeoMoon(t).lon,e(Body.Mars),e(Body.Mercury),e(Body.Jupiter),e(Body.Venus),e(Body.Saturn),node,node+180].map(x=>m(x-a))}
export function asc(d,lat,lon){const th=(SiderealTime(MakeTime(d))*15+lon)*D,e=(23.4392911-.0130042*cent(d))*D;
 return m(Math.atan2(Math.cos(th),-(Math.sin(th)*Math.cos(e)+Math.tan(lat*D)*Math.sin(e)))/D-ayan(d))}
export const nak=l=>Math.floor(m(l)/(360/27)),pada=l=>Math.floor((m(l)%(360/27))/(360/108))+1,sign=l=>Math.floor(m(l)/30);
export function local(y,mo,da,h,mi,tz){let u=Date.UTC(y,mo-1,da,h,mi);for(let i=0;i<2;i++){const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(new Date(u)).map(x=>[x.type,+x.value]));
  u-=Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-Date.UTC(y,mo-1,da,h,mi)}return new Date(u)}
export const parts=(d,tz)=>Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(d).map(x=>[x.type,+x.value]));
export function sun(d,c){const p=parts(d,c[3]),mid=local(p.year,p.month,p.day,0,0,c[3]),o=new Observer(c[1],c[2],0);
 return {rise:SearchRiseSet(Body.Sun,o,1,mid,1).date,set:SearchRiseSet(Body.Sun,o,-1,mid,1.2).date,dow:new Date(Date.UTC(p.year,p.month-1,p.day)).getUTCDay(),mid}}
const elong=d=>{const l=lons2(d);return m(l[1]-l[0])};const lons2=d=>{const t=MakeTime(d);const a=ayan(d);return [m(SunPosition(t).elon-a),m(EclipticGeoMoon(t).lon-a)]};
export const tithi=d=>Math.floor(elong(d)/12);
export function until(d,f){const k=f(d);let a=d.getTime(),b=a;do b+=36e5;while(f(new Date(b))===k&&b-a<2*864e5);a=b-36e5;for(let i=0;i<14;i++){const c=(a+b)/2;f(new Date(c))===k?a=c:b=c}return new Date(b)}
export const moonNak=d=>nak(lons2(d)[1]);
