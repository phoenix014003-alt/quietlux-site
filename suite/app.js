{
/* ================= QUIET LUX ================= */
const N=36;
const QB=window.QB||'';
{const sy=document.getElementById('i-logo');if(sy){sy.setAttribute('viewBox','0 0 26 29');sy.innerHTML='<rect x="12" y="1" width="1.04" height="1.04" fill="#e55589"/><rect x="13" y="1" width="1.04" height="1.04" fill="#d26b76"/><rect x="7" y="2" width="1.04" height="1.04" fill="#7a4599"/><rect x="12" y="2" width="1.04" height="1.04" fill="#df4787"/><rect x="13" y="2" width="1.04" height="1.04" fill="#ce6366"/><rect x="18" y="2" width="1.04" height="1.04" fill="#ba995e"/><rect x="7" y="3" width="1.04" height="1.04" fill="#6a2895"/><rect x="8" y="3" width="1.04" height="1.04" fill="#692594"/><rect x="11" y="3" width="1.04" height="1.04" fill="#8f2d8e"/><rect x="12" y="3" width="1.04" height="1.04" fill="#dd4c8c"/><rect x="13" y="3" width="1.04" height="1.04" fill="#ca6c69"/><rect x="14" y="3" width="1.04" height="1.04" fill="#ddb45d"/><rect x="17" y="3" width="1.04" height="1.04" fill="#e3bf63"/><rect x="18" y="3" width="1.04" height="1.04" fill="#ca9b49"/><rect x="8" y="4" width="1.04" height="1.04" fill="#621b91"/><rect x="9" y="4" width="1.04" height="1.04" fill="#732296"/><rect x="10" y="4" width="1.04" height="1.04" fill="#89479c"/><rect x="11" y="4" width="1.04" height="1.04" fill="#87238f"/><rect x="12" y="4" width="1.04" height="1.04" fill="#d04c91"/><rect x="13" y="4" width="1.04" height="1.04" fill="#c17763"/><rect x="14" y="4" width="1.04" height="1.04" fill="#dbad4d"/><rect x="15" y="4" width="1.04" height="1.04" fill="#bd8f66"/><rect x="16" y="4" width="1.04" height="1.04" fill="#d3a655"/><rect x="17" y="4" width="1.04" height="1.04" fill="#e5c15d"/><rect x="8" y="5" width="1.04" height="1.04" fill="#6b2895"/><rect x="9" y="5" width="1.04" height="1.04" fill="#87439e"/><rect x="10" y="5" width="1.04" height="1.04" fill="#942d92"/><rect x="11" y="5" width="1.04" height="1.04" fill="#a94298"/><rect x="14" y="5" width="1.04" height="1.04" fill="#d8937e"/><rect x="15" y="5" width="1.04" height="1.04" fill="#c57061"/><rect x="16" y="5" width="1.04" height="1.04" fill="#d3ae72"/><rect x="17" y="5" width="1.04" height="1.04" fill="#efd680"/><rect x="8" y="7" width="1.04" height="1.04" fill="#a84596"/><rect x="9" y="7" width="1.04" height="1.04" fill="#b33d91"/><rect x="10" y="7" width="1.04" height="1.04" fill="#c54992"/><rect x="11" y="7" width="1.04" height="1.04" fill="#d84288"/><rect x="12" y="7" width="1.04" height="1.04" fill="#ef4a85"/><rect x="13" y="7" width="1.04" height="1.04" fill="#f35083"/><rect x="14" y="7" width="1.04" height="1.04" fill="#e8547f"/><rect x="15" y="7" width="1.04" height="1.04" fill="#df5879"/><rect x="16" y="7" width="1.04" height="1.04" fill="#d35e6d"/><rect x="17" y="7" width="1.04" height="1.04" fill="#cb7576"/><rect x="7" y="8" width="1.04" height="1.04" fill="#9a4097"/><rect x="8" y="8" width="1.04" height="1.04" fill="#9f2d8f"/><rect x="9" y="8" width="1.04" height="1.04" fill="#b2338f"/><rect x="10" y="8" width="1.04" height="1.04" fill="#c54790"/><rect x="11" y="8" width="1.04" height="1.04" fill="#d75791"/><rect x="12" y="8" width="1.04" height="1.04" fill="#f04a84"/><rect x="13" y="8" width="1.04" height="1.04" fill="#f45083"/><rect x="14" y="8" width="1.04" height="1.04" fill="#e95380"/><rect x="15" y="8" width="1.04" height="1.04" fill="#df5879"/><rect x="16" y="8" width="1.04" height="1.04" fill="#d35f6d"/><rect x="17" y="8" width="1.04" height="1.04" fill="#c86863"/><rect x="18" y="8" width="1.04" height="1.04" fill="#c5816d"/><rect x="6" y="9" width="1.04" height="1.04" fill="#8e3f9a"/><rect x="7" y="9" width="1.04" height="1.04" fill="#902891"/><rect x="8" y="9" width="1.04" height="1.04" fill="#a12e90"/><rect x="9" y="9" width="1.04" height="1.04" fill="#b3338f"/><rect x="10" y="9" width="1.04" height="1.04" fill="#c34891"/><rect x="12" y="9" width="1.04" height="1.04" fill="#ee6595"/><rect x="13" y="9" width="1.04" height="1.04" fill="#f25386"/><rect x="14" y="9" width="1.04" height="1.04" fill="#e9537f"/><rect x="15" y="9" width="1.04" height="1.04" fill="#df5979"/><rect x="16" y="9" width="1.04" height="1.04" fill="#d35e6d"/><rect x="17" y="9" width="1.04" height="1.04" fill="#c96863"/><rect x="18" y="9" width="1.04" height="1.04" fill="#bf7254"/><rect x="19" y="9" width="1.04" height="1.04" fill="#c09060"/><rect x="5" y="10" width="1.04" height="1.04" fill="#7c3398"/><rect x="6" y="10" width="1.04" height="1.04" fill="#812194"/><rect x="7" y="10" width="1.04" height="1.04" fill="#912892"/><rect x="8" y="10" width="1.04" height="1.04" fill="#a12e8f"/><rect x="9" y="10" width="1.04" height="1.04" fill="#b34293"/><rect x="14" y="10" width="1.04" height="1.04" fill="#e65a84"/><rect x="15" y="10" width="1.04" height="1.04" fill="#df5879"/><rect x="16" y="10" width="1.04" height="1.04" fill="#d35e6d"/><rect x="17" y="10" width="1.04" height="1.04" fill="#c96763"/><rect x="18" y="10" width="1.04" height="1.04" fill="#c07254"/><rect x="19" y="10" width="1.04" height="1.04" fill="#be8544"/><rect x="20" y="10" width="1.04" height="1.04" fill="#d7b264"/><rect x="4" y="11" width="1.04" height="1.04" fill="#703099"/><rect x="5" y="11" width="1.04" height="1.04" fill="#6f1c94"/><rect x="6" y="11" width="1.04" height="1.04" fill="#802194"/><rect x="7" y="11" width="1.04" height="1.04" fill="#902793"/><rect x="8" y="11" width="1.04" height="1.04" fill="#a33d97"/><rect x="15" y="11" width="1.04" height="1.04" fill="#db6583"/><rect x="16" y="11" width="1.04" height="1.04" fill="#d35d6e"/><rect x="17" y="11" width="1.04" height="1.04" fill="#c96763"/><rect x="18" y="11" width="1.04" height="1.04" fill="#c07254"/><rect x="19" y="11" width="1.04" height="1.04" fill="#bf8545"/><rect x="20" y="11" width="1.04" height="1.04" fill="#d9af52"/><rect x="21" y="11" width="1.04" height="1.04" fill="#f1da7e"/><rect x="3" y="12" width="1.04" height="1.04" fill="#702d98"/><rect x="4" y="12" width="1.04" height="1.04" fill="#631595"/><rect x="5" y="12" width="1.04" height="1.04" fill="#701b95"/><rect x="6" y="12" width="1.04" height="1.04" fill="#802193"/><rect x="7" y="12" width="1.04" height="1.04" fill="#923494"/><rect x="16" y="12" width="1.04" height="1.04" fill="#ce727f"/><rect x="17" y="12" width="1.04" height="1.04" fill="#c76765"/><rect x="18" y="12" width="1.04" height="1.04" fill="#c07254"/><rect x="19" y="12" width="1.04" height="1.04" fill="#bf8645"/><rect x="20" y="12" width="1.04" height="1.04" fill="#daaf50"/><rect x="21" y="12" width="1.04" height="1.04" fill="#f1d065"/><rect x="22" y="12" width="1.04" height="1.04" fill="#debc64"/><rect x="2" y="13" width="1.04" height="1.04" fill="#712e99"/><rect x="3" y="13" width="1.04" height="1.04" fill="#611493"/><rect x="4" y="13" width="1.04" height="1.04" fill="#621494"/><rect x="5" y="13" width="1.04" height="1.04" fill="#701a95"/><rect x="6" y="13" width="1.04" height="1.04" fill="#842f98"/><rect x="18" y="13" width="1.04" height="1.04" fill="#be785b"/><rect x="19" y="13" width="1.04" height="1.04" fill="#bf8644"/><rect x="20" y="13" width="1.04" height="1.04" fill="#daaf51"/><rect x="21" y="13" width="1.04" height="1.04" fill="#f1d064"/><rect x="22" y="13" width="1.04" height="1.04" fill="#d9ab46"/><rect x="23" y="13" width="1.04" height="1.04" fill="#c99f4a"/><rect x="1" y="14" width="1.04" height="1.04" fill="#712e99"/><rect x="2" y="14" width="1.04" height="1.04" fill="#611393"/><rect x="3" y="14" width="1.04" height="1.04" fill="#611394"/><rect x="4" y="14" width="1.04" height="1.04" fill="#621494"/><rect x="5" y="14" width="1.04" height="1.04" fill="#752c9b"/><rect x="19" y="14" width="1.04" height="1.04" fill="#c29253"/><rect x="20" y="14" width="1.04" height="1.04" fill="#d8ae50"/><rect x="21" y="14" width="1.04" height="1.04" fill="#f1cf67"/><rect x="22" y="14" width="1.04" height="1.04" fill="#d9ab44"/><rect x="23" y="14" width="1.04" height="1.04" fill="#c38925"/><rect x="24" y="14" width="1.04" height="1.04" fill="#af823c"/><rect x="0" y="15" width="1.04" height="1.04" fill="#7a3e9f"/><rect x="1" y="15" width="1.04" height="1.04" fill="#6e2998"/><rect x="2" y="15" width="1.04" height="1.04" fill="#682496"/><rect x="3" y="15" width="1.04" height="1.04" fill="#6a2497"/><rect x="4" y="15" width="1.04" height="1.04" fill="#6e2d97"/><rect x="20" y="15" width="1.04" height="1.04" fill="#dec070"/><rect x="21" y="15" width="1.04" height="1.04" fill="#f0d372"/><rect x="22" y="15" width="1.04" height="1.04" fill="#daaf4f"/><rect x="23" y="15" width="1.04" height="1.04" fill="#c79235"/><rect x="24" y="15" width="1.04" height="1.04" fill="#a7752a"/><rect x="25" y="15" width="1.04" height="1.04" fill="#926e41"/><rect x="0" y="16" width="1.04" height="1.04" fill="#733998"/><rect x="1" y="16" width="1.04" height="1.04" fill="#621692"/><rect x="2" y="16" width="1.04" height="1.04" fill="#611393"/><rect x="3" y="16" width="1.04" height="1.04" fill="#621394"/><rect x="4" y="16" width="1.04" height="1.04" fill="#651a95"/><rect x="12" y="16" width="1.04" height="1.04" fill="#b4609f"/><rect x="21" y="16" width="1.04" height="1.04" fill="#f0d473"/><rect x="22" y="16" width="1.04" height="1.04" fill="#dab04d"/><rect x="23" y="16" width="1.04" height="1.04" fill="#c89336"/><rect x="24" y="16" width="1.04" height="1.04" fill="#a06c1d"/><rect x="25" y="16" width="1.04" height="1.04" fill="#937143"/><rect x="1" y="17" width="1.04" height="1.04" fill="#78399f"/><rect x="2" y="17" width="1.04" height="1.04" fill="#631494"/><rect x="3" y="17" width="1.04" height="1.04" fill="#621294"/><rect x="4" y="17" width="1.04" height="1.04" fill="#621395"/><rect x="5" y="17" width="1.04" height="1.04" fill="#712096"/><rect x="12" y="17" width="1.04" height="1.04" fill="#b64390"/><rect x="13" y="17" width="1.04" height="1.04" fill="#d05897"/><rect x="19" y="17" width="1.04" height="1.04" fill="#cba571"/><rect x="20" y="17" width="1.04" height="1.04" fill="#dfc173"/><rect x="21" y="17" width="1.04" height="1.04" fill="#f1d164"/><rect x="22" y="17" width="1.04" height="1.04" fill="#daab44"/><rect x="23" y="17" width="1.04" height="1.04" fill="#c58b26"/><rect x="24" y="17" width="1.04" height="1.04" fill="#b88e4b"/><rect x="2" y="18" width="1.04" height="1.04" fill="#76379d"/><rect x="3" y="18" width="1.04" height="1.04" fill="#641494"/><rect x="4" y="18" width="1.04" height="1.04" fill="#631495"/><rect x="5" y="18" width="1.04" height="1.04" fill="#6f1b94"/><rect x="6" y="18" width="1.04" height="1.04" fill="#812595"/><rect x="13" y="18" width="1.04" height="1.04" fill="#d8448a"/><rect x="14" y="18" width="1.04" height="1.04" fill="#ee5e8e"/><rect x="18" y="18" width="1.04" height="1.04" fill="#c48b6f"/><rect x="19" y="18" width="1.04" height="1.04" fill="#c69565"/><rect x="20" y="18" width="1.04" height="1.04" fill="#d8b052"/><rect x="21" y="18" width="1.04" height="1.04" fill="#f1cf67"/><rect x="22" y="18" width="1.04" height="1.04" fill="#d9ab48"/><rect x="23" y="18" width="1.04" height="1.04" fill="#cfa85b"/><rect x="4" y="19" width="1.04" height="1.04" fill="#641696"/><rect x="5" y="19" width="1.04" height="1.04" fill="#6f1b95"/><rect x="6" y="19" width="1.04" height="1.04" fill="#802194"/><rect x="7" y="19" width="1.04" height="1.04" fill="#902b93"/><rect x="13" y="19" width="1.04" height="1.04" fill="#df538e"/><rect x="14" y="19" width="1.04" height="1.04" fill="#f54e82"/><rect x="15" y="19" width="1.04" height="1.04" fill="#e05d81"/><rect x="17" y="19" width="1.04" height="1.04" fill="#c67f76"/><rect x="18" y="19" width="1.04" height="1.04" fill="#c07a60"/><rect x="19" y="19" width="1.04" height="1.04" fill="#c49253"/><rect x="20" y="19" width="1.04" height="1.04" fill="#daaf51"/><rect x="21" y="19" width="1.04" height="1.04" fill="#f1d06a"/><rect x="22" y="19" width="1.04" height="1.04" fill="#e1c173"/><rect x="4" y="20" width="1.04" height="1.04" fill="#7a3da1"/><rect x="5" y="20" width="1.04" height="1.04" fill="#701c94"/><rect x="6" y="20" width="1.04" height="1.04" fill="#7f2193"/><rect x="7" y="20" width="1.04" height="1.04" fill="#902592"/><rect x="8" y="20" width="1.04" height="1.04" fill="#a03092"/><rect x="14" y="20" width="1.04" height="1.04" fill="#f44f82"/><rect x="15" y="20" width="1.04" height="1.04" fill="#e2567b"/><rect x="16" y="20" width="1.04" height="1.04" fill="#cc656d"/><rect x="17" y="20" width="1.04" height="1.04" fill="#c68379"/><rect x="18" y="20" width="1.04" height="1.04" fill="#c2836a"/><rect x="19" y="20" width="1.04" height="1.04" fill="#c08743"/><rect x="20" y="20" width="1.04" height="1.04" fill="#d9af52"/><rect x="21" y="20" width="1.04" height="1.04" fill="#f3dd8b"/><rect x="5" y="21" width="1.04" height="1.04" fill="#8843a0"/><rect x="6" y="21" width="1.04" height="1.04" fill="#812393"/><rect x="7" y="21" width="1.04" height="1.04" fill="#902692"/><rect x="8" y="21" width="1.04" height="1.04" fill="#a12c90"/><rect x="9" y="21" width="1.04" height="1.04" fill="#b1378f"/><rect x="14" y="21" width="1.04" height="1.04" fill="#eb608e"/><rect x="15" y="21" width="1.04" height="1.04" fill="#e1567b"/><rect x="16" y="21" width="1.04" height="1.04" fill="#cd6167"/><rect x="17" y="21" width="1.04" height="1.04" fill="#bd7855"/><rect x="18" y="21" width="1.04" height="1.04" fill="#c28254"/><rect x="19" y="21" width="1.04" height="1.04" fill="#bf8647"/><rect x="20" y="21" width="1.04" height="1.04" fill="#d7b46f"/><rect x="7" y="22" width="1.04" height="1.04" fill="#902892"/><rect x="8" y="22" width="1.04" height="1.04" fill="#a12c8f"/><rect x="9" y="22" width="1.04" height="1.04" fill="#b3328d"/><rect x="10" y="22" width="1.04" height="1.04" fill="#c33c8c"/><rect x="14" y="22" width="1.04" height="1.04" fill="#e06f94"/><rect x="15" y="22" width="1.04" height="1.04" fill="#dd6887"/><rect x="16" y="22" width="1.04" height="1.04" fill="#cd6167"/><rect x="17" y="22" width="1.04" height="1.04" fill="#bd754e"/><rect x="18" y="22" width="1.04" height="1.04" fill="#d2a24e"/><rect x="19" y="22" width="1.04" height="1.04" fill="#c5996b"/><rect x="7" y="23" width="1.04" height="1.04" fill="#9f4b9e"/><rect x="8" y="23" width="1.04" height="1.04" fill="#a12e8f"/><rect x="9" y="23" width="1.04" height="1.04" fill="#b3318c"/><rect x="10" y="23" width="1.04" height="1.04" fill="#c5378a"/><rect x="11" y="23" width="1.04" height="1.04" fill="#d64489"/><rect x="13" y="23" width="1.04" height="1.04" fill="#e76892"/><rect x="14" y="23" width="1.04" height="1.04" fill="#e9537f"/><rect x="15" y="23" width="1.04" height="1.04" fill="#de5e7e"/><rect x="16" y="23" width="1.04" height="1.04" fill="#ca7378"/><rect x="17" y="23" width="1.04" height="1.04" fill="#bc754d"/><rect x="18" y="23" width="1.04" height="1.04" fill="#dcb151"/><rect x="19" y="23" width="1.04" height="1.04" fill="#ebcf7a"/><rect x="8" y="24" width="1.04" height="1.04" fill="#ae4e9b"/><rect x="9" y="24" width="1.04" height="1.04" fill="#b4348f"/><rect x="10" y="24" width="1.04" height="1.04" fill="#c5388a"/><rect x="11" y="24" width="1.04" height="1.04" fill="#d84086"/><rect x="12" y="24" width="1.04" height="1.04" fill="#ee4e88"/><rect x="13" y="24" width="1.04" height="1.04" fill="#f25182"/><rect x="14" y="24" width="1.04" height="1.04" fill="#e8537f"/><rect x="15" y="24" width="1.04" height="1.04" fill="#dc5f7f"/><rect x="16" y="24" width="1.04" height="1.04" fill="#ce6775"/><rect x="17" y="24" width="1.04" height="1.04" fill="#c7816c"/><rect x="18" y="24" width="1.04" height="1.04" fill="#ddb65b"/><rect x="19" y="24" width="1.04" height="1.04" fill="#e1b955"/><rect x="10" y="25" width="1.04" height="1.04" fill="#c53b8b"/><rect x="11" y="25" width="1.04" height="1.04" fill="#d84087"/><rect x="12" y="25" width="1.04" height="1.04" fill="#f14984"/><rect x="13" y="25" width="1.04" height="1.04" fill="#f55083"/><rect x="14" y="25" width="1.04" height="1.04" fill="#e75380"/><rect x="15" y="25" width="1.04" height="1.04" fill="#d8728b"/><rect x="19" y="25" width="1.04" height="1.04" fill="#dbb353"/><rect x="20" y="25" width="1.04" height="1.04" fill="#c49843"/><rect x="10" y="26" width="1.04" height="1.04" fill="#cb5b9a"/><rect x="11" y="26" width="1.04" height="1.04" fill="#d94287"/><rect x="12" y="26" width="1.04" height="1.04" fill="#f14984"/><rect x="13" y="26" width="1.04" height="1.04" fill="#f54e82"/><rect x="14" y="26" width="1.04" height="1.04" fill="#e2668f"/><rect x="20" y="26" width="1.04" height="1.04" fill="#b4893e"/><rect x="11" y="27" width="1.04" height="1.04" fill="#da6598"/><rect x="12" y="27" width="1.04" height="1.04" fill="#f04c85"/><rect x="13" y="27" width="1.04" height="1.04" fill="#f05788"/><rect x="12" y="28" width="1.04" height="1.04" fill="#ea6996"/>'}}
const HQ=k=>`${QB}img/hq/${k}.jpg`;
const CUT=k=>`${QB}img/cut/${k}.webp`;
const F=(k,i)=>`${QB}img/${k}/${String(i).padStart(2,'0')}.jpg`;
const S=(k,i)=>`${QB}img/${k}/s/${String(i).padStart(2,'0')}.jpg`;
const PH=k=>`${QB}img/sp/${k}.jpg`;
const TH=p=>p.sample?ART(p):p.g?S(p.id,1):`${QB}img/sp/c/${p.id}.jpg`;
const BRN=b=>b.live?'Quiet Lux':b.n;
const BLOGO=(b,cls='')=>b.live?`<span class="blg ql ${cls}"><svg class="lq"><use href="#i-logo"/></svg></span>`:`<span class="blg ${cls}" style="--lb:${b.c.bg};--la:${b.c.a};--lf:'${b.font}'">${b.no}</span>`;
const MIX=['cobalt','b2-1','palm','b5-3','crimson','b3-2','vortex','b4-1','neon','b6-3','ribbon','b2-3','fuchsia','b5-1','lagoon','b3-1','noirhood','b4-3','sunset','b6-1'];
const PRB=[['u6','Under ₹6,000',p=>p.p<6000],['6to9','₹6,000 to ₹9,000',p=>p.p>=6000&&p.p<=9000],['9p','Above ₹9,000',p=>p.p>9000]];
const LCAT={hoodies:'Hoodies',tees:'Tees',bags:'Bags',accessories:'Accessories'};
const LINK=p=>p.sample?'#b-'+p.b:'#p-'+p.id;
const SPIN=p=>!!(p.g||p.v);
const P=[
 {id:'palm',g:1,coll:'gta',cut:1,q:'Q/01',n:'Velvet Palm Hoodie',c:'hoodies',p:11111,col:['Aubergine','#4b2a55'],t:['new','sig'],ed:111,d:'Our signature piece. A tonal palm-boulevard print engineered across 240 GSM brushed fleece, from hood to hem, with a Q tag sewn into the side seam.'},
 {id:'neon',g:1,coll:'gta',cut:1,q:'Q/02',n:'Neon Bay Hoodie',c:'hoodies',p:9999,col:['Midnight','#2a1d4a'],t:['new'],ed:222,d:'Night skyline in electric magenta and violet, placement-printed so the city wraps from chest to sleeves. Heavyweight fleece, double-layer hood.'},
 {id:'lagoon',g:1,coll:'gta',cut:1,q:'Q/03',n:'Lagoon Hour Hoodie',c:'hoodies',p:8888,col:['Lagoon','#6fd3c7'],t:['new'],ed:222,d:'Turquoise sky melting into a coral sunset over the bay. All-over print on brushed-back fleece with a relaxed, dropped shoulder.'},
 {id:'sunset',g:1,coll:'gta',cut:1,q:'Q/04',n:'Sunset Strip Hoodie',c:'hoodies',p:8888,col:['Coral','#f0a48d'],t:['best'],ed:222,d:'Golden-hour palms and a glassy shoreline in peach and coral. Oversized fit, ribbed cuffs and a Q tag in the side seam.'},
 {id:'tee',g:1,coll:'gta',cut:1,q:'Q/05',n:'Shoreline Box Tee',c:'tees',p:5555,col:['Ivory','#efe6d6'],t:['best'],ed:333,d:'A boxy, heavyweight tee with a seafront panorama in soft ivory and blush. 240 GSM combed cotton with a mock collar.'}
];
const SPX=[
 ['lime','Lime Prism Hoodie','hoodies',9999,['Lime','#a6c943'],1,0,'a blue-to-magenta spectrum haze sprayed across the chest'],
 ['vortex','Grey Vortex Hoodie','hoodies',11111,['Heather Grey','#a9a9a9'],0,0,'a hand-blended coral and violet vortex across the chest'],
 ['melt','Bone Melt Tee','tees',6666,['Bone','#ece4d3'],0,0,'a liquid sunset melt printed large across the back'],
 ['coral','Coral Aurora Tee','tees',5555,['Coral','#e8796b'],1,0,'a lime and sky-blue aurora running down the back'],
 ['violet','Violet Heat Tee','tees',5555,['Violet','#8e5fd0'],1,0,'a heat-map wave of orange and pink across the front'],
 ['crimson','Crimson Flare Tee','tees',6666,['Crimson','#b8282b'],1,1,'an orange-to-violet flare sprayed diagonally across the front'],
 ['teal','Teal Dusk Hoodie','hoodies',8888,['Teal','#1f9aa0'],1,0,'a coral-to-violet dusk band across the chest'],
 ['wave','Navy Wave Tee','tees',6666,['Navy','#1f2a4f'],0,0,'a single spectrum wave that runs shoulder to shoulder'],
 ['ultra','Ultraviolet Hoodie','hoodies',8888,['Ultraviolet','#5b2bb5'],1,0,'a lime and cyan glow rising through the front panel'],
 ['noirtee','Noir Spectrum Tee','tees',7777,['Washed Black','#262626'],0,0,'a full-spectrum smoke trail across the chest and sleeve'],
 ['fuchsia','Fuchsia Glow Hoodie','hoodies',8888,['Fuchsia','#d8287a'],1,0,'a peach-to-violet glow sweeping across the front'],
 ['ribbon','Bone Ribbon Hoodie','hoodies',11111,['Bone','#e8e1d2'],0,0,'a sculpted 3D ribbon in sunrise tones on the chest'],
 ['jade','Jade Haze Tee','tees',5555,['Jade','#3fae6a'],1,0,'a violet and cyan haze across the chest'],
 ['saffron','Saffron Glow Tee','tees',5555,['Saffron','#e5c046'],1,0,'a coral-to-magenta glow down the front'],
 ['cobalt','Cobalt Prism Hoodie','hoodies',9999,['Cobalt','#2a49b8'],1,1,'a magenta-to-lime prism sprayed across the front'],
 ['onyx','Onyx Orbit Hoodie','hoodies',11111,['Washed Onyx','#3a3a3c'],0,0,'an iridescent orbit ribbon and planet on the chest'],
 ['sage','Sage Drift Tee','tees',6666,['Sage','#8fa58a'],0,0,'a violet-to-aqua drift printed across the chest'],
 ['tangerine','Tangerine Bloom Hoodie','hoodies',8888,['Tangerine','#ec7a2a'],1,0,'a magenta and violet bloom across the front'],
 ['noirhood','Noir Spectrum Hoodie','hoodies',11111,['Black','#151515'],0,0,'a full-spectrum smoke trail across the chest and sleeve']];
SPX.forEach((x,i)=>P.push({id:x[0],q:'S/'+String(i+1).padStart(2,'0'),n:x[1],c:x[2],p:x[3],col:x[4],cut:x[5],v:x[6],coll:'spectrum',t:[],ed:199,
 d:x[2]==='hoodies'?`A ${x[4][0].toLowerCase()} 240 GSM brushed-fleece hoodie with ${x[7]}. Oversized fit, dropped shoulders and a Q tag sewn into the hem.`:`A boxy ${x[4][0].toLowerCase()} 240 GSM heavyweight cotton tee with ${x[7]}. Dropped shoulders and a Q tag sewn into the hem.`}));
const COLL={gta:{n:'GTA 6 Exclusive Edition',sh:'GTA 6 Exclusive',lbl:'Collection 01',d:'Five numbered pieces drawn from neon nights and sunset boulevards. Strictly limited.'},spectrum:{n:'Spectrum',sh:'Spectrum',lbl:'Collection 02',d:'Nineteen pieces, one idea: the colours of the Q tag, sprayed, blended and worn. Hoodies and heavyweight tees across a full spectrum of base colours.'}};
const RING=['palm','cobalt','neon','fuchsia','lagoon','lime','sunset','crimson','tee','ultra','palm','tangerine','neon','teal','lagoon','saffron'];
const FEAT=['cobalt','crimson','vortex','ribbon','noirhood','wave','fuchsia','melt'];
const TITLE={gta:'GTA 6 Exclusive Edition',spectrum:'Spectrum',hoodies:'Hoodies',tees:'Tees'};
const inCat=(p,c)=>p.b==='ql'&&(!c||p.c===c||p.coll===c);
P.forEach(p=>p.b='ql');
const BR=[
 {id:'ql',no:'01',n:'Quiet Lux',live:1,font:'Pixelify Sans',pal:'Spectrum on black',tag:'Numbered streetwear with a private 10 TB vault in every tag.',c:{bg:'#07050B',fg:'#F4EFE6',a:'#FF3D8B',a2:'#9B4DFF',s1:'#1a1022',s2:'#07050B'}},
 {id:'b2',no:'02',n:'Brand 02',font:'Cormorant Garamond',pal:'Forest & Ivory',tag:'Name to be confirmed. Shown in a preview palette.',c:{bg:'#ECE6D8',fg:'#1E3328',a:'#2F5D46',a2:'#B89B5E',s1:'#F4EFE3',s2:'#DCD3BF'}},
 {id:'b3',no:'03',n:'Brand 03',font:'Space Grotesk',pal:'Terracotta & Sand',tag:'Name to be confirmed. Shown in a preview palette.',c:{bg:'#E8DCCB',fg:'#3A2318',a:'#C0582F',a2:'#E3B587',s1:'#F2E8DA',s2:'#D9C6AE'}},
 {id:'b4',no:'04',n:'Brand 04',font:'Big Shoulders Display',pal:'Cobalt & Porcelain',tag:'Name to be confirmed. Shown in a preview palette.',c:{bg:'#EEF1F7',fg:'#0B1F5C',a:'#1F49E0',a2:'#9FB4FF',s1:'#F7F9FD',s2:'#D8DFEE'}},
 {id:'b5',no:'05',n:'Brand 05',font:'Playfair Display',pal:'Bordeaux & Blush',tag:'Name to be confirmed. Shown in a preview palette.',c:{bg:'#F5E7E3',fg:'#4A1022',a:'#8C1D3A',a2:'#E7A9B5',s1:'#FBF1EE',s2:'#EBD2CC'}},
 {id:'b6',no:'06',n:'Brand 06',font:'Unbounded',pal:'Chrome & Graphite',tag:'Name to be confirmed. Shown in a preview palette.',c:{bg:'#131314',fg:'#E9E9EA',a:'#C4C8CC',a2:'#6E7378',s1:'#2a2b2d',s2:'#121213'}}];
const brById=id=>BR.find(b=>b.id===id);
BR.filter(b=>!b.live).forEach(b=>[1,2,3,4].forEach(i=>P.push({id:b.id+'-'+i,b:b.id,sample:1,n:['Sample tee','Sample tote','Sample tee','Sample accessory'][i-1]+' 0'+i,q:'House '+b.no+' · S/0'+i,p:[4999,6499,7999,8999][i-1],col:['Sample'],c:['tees','bags','tees','accessories'][i-1]})));
const CAT={hoodies:'Hoodies',tees:'Tees',bags:'Bags',accessories:'Accessories'};
const SIZES=['S','M','L','XL','XXL'];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ic=n=>`<svg class="ico"><use href="#i-${n}"/></svg>`;
const byId=id=>P.find(p=>p.id===id);
const inr=n=>'₹'+n.toLocaleString('en-IN');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let user=store.get('six-user',null),orders=store.get('six-orders',[]);
let cart=store.get('ql-cart',[]).filter(l=>byId(l.id)),wish=new Set(store.get('ql-wish',[]).filter(byId));

/* ================= 360 spinner ================= */
const cache={};
function frames(k){if(!cache[k]){cache[k]=[];for(let i=1;i<=N;i++){const im=new Image();im.decoding='async';im.src=F(k,i);cache[k].push(im)}}return cache[k]}
let spinners=[];
function spinner(box,key,opt={}){
 const cv=box.querySelector('canvas'),ctx=cv.getContext('2d');let k=key,pk=null,fade=1,pos=0,alive=true,last=performance.now();frames(k);
 const speed=opt.speed||3.2;let W=0,H=0;
 const fit=()=>{const r=box.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=cv.width=Math.max(1,r.width*d);H=cv.height=Math.max(1,r.height*d)};fit();const ro=new ResizeObserver(fit);ro.observe(box);
 const ok=im=>im&&im.complete&&im.naturalWidth;
 const put=(im,a)=>{if(!ok(im))return;const s=Math.min(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;ctx.globalAlpha=a;ctx.drawImage(im,(W-w)/2,(H-h)/2,w,h)};
 const drawK=(kk,a)=>{const A=cache[kk],f=Math.floor(pos),i=((f%N)+N)%N,jn=(i+1)%N,t=pos-f;put(A[i],a);put(A[jn],a*t)};
 const loop=t=>{if(!alive||!document.body.contains(box)){ro.disconnect();return}const dt=Math.min(.05,(t-last)/1000);last=t;pos+=dt*speed;
  ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
  if(pk&&fade<1){fade=Math.min(1,fade+dt*2.2);drawK(pk,1-fade);drawK(k,fade)}else drawK(k,1);ctx.globalAlpha=1;requestAnimationFrame(loop)};
 requestAnimationFrame(loop);
 const api={set(nk){if(nk===k)return;pk=k;k=nk;fade=0;frames(k)},kill(){alive=false},get key(){return k}};
 spinners.push(api);return api}

/* ================= QR (decorative Q code) ================= */
function qrSVG(seed=7,sz=25){let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;const m=[];for(let y=0;y<sz;y++){m[y]=[];for(let x=0;x<sz;x++)m[y][x]=r()>.52}
 const fin=(ox,oy)=>{for(let y=-1;y<8;y++)for(let x=-1;x<8;x++){const X=ox+x,Y=oy+y;if(X<0||Y<0||X>=sz||Y>=sz)continue;const on=(x>=0&&x<=6&&y>=0&&y<=6)&&(x==0||x==6||y==0||y==6||(x>=2&&x<=4&&y>=2&&y<=4));m[Y][X]=on}};
 fin(0,0);fin(sz-7,0);fin(0,sz-7);for(let y=sz-9;y<sz-4;y++)for(let x=sz-9;x<sz-4;x++){const a=x-(sz-9),b=y-(sz-9);m[y][x]=(a==0||a==4||b==0||b==4||(a==2&&b==2))}
 for(let y=9;y<16;y++)for(let x=9;x<16;x++)m[y][x]=false;
 let d='';for(let y=0;y<sz;y++)for(let x=0;x<sz;x++)if(m[y][x])d+=`M${x} ${y}h1v1h-1z`;
 return `<svg viewBox="-1 -1 ${sz+2} ${sz+2}" shape-rendering="crispEdges"><defs><linearGradient id="qgr${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6b13a"/><stop offset=".38" stop-color="#ef3f73"/><stop offset=".7" stop-color="#a744d6"/><stop offset="1" stop-color="#3f73f2"/></linearGradient></defs><path d="${d}" fill="url(#qgr${seed})"/><g transform="translate(9.6 9.6)"><rect width="5.8" height="5.8" fill="var(--qbg,#fff)"/><path transform="translate(.9 .9) scale(.444)" d="M2 0h5v1H2zM1 1h1v1H1zM7 1h1v1H7zM0 2h1v4H0zM8 2h1v4H8zM1 6h1v1H1zM7 6h1v1H7zM2 7h5v1H2zM5 5h1v1H5zM6 6h1v1H6zM7 7h1v1H7zM8 8h1v1H8z" fill="currentColor"/></g></svg>`}

/* ================= card ================= */
function card(p){return `<article class="pc" data-id="${p.id}">
 <a class="pimg qimg${p.g?' gsp':''}" href="#p-${p.id}"><img src="${TH(p)}" alt="${p.n}" loading="lazy" draggable="false"><span class="bdg">${p.q}</span>${SPIN(p)?`<span class="spinhint">${ic('rotate')}360°</span>`:''}</a>
 <button class="wl" aria-label="Add to wishlist">${ic('heart')}</button>
 
 <div class="pinfo"><a href="#p-${p.id}"><h3>${p.n}</h3></a><div class="prow"><span class="price">${inr(p.p)}</span><span class="tb">${ic('cloud')}10 TB</span></div>
 <div class="dots"><i style="--c:${p.col[1]}" title="${p.col[0]}" class="on"></i><small>${p.col[0]} · Edition of ${p.ed}</small></div></div>
 <button class="atc">Add to basket ${ic('arrow')}</button></article>`}
function bindCardSpin(root=document){$$('.qimg.gsp',root).forEach(a=>{if(a.dataset.b)return;a.dataset.b=1;const id=a.closest('.pc').dataset.id,img=a.querySelector('img');let t,i=0;
 const pre=()=>{for(let k=1;k<=34;k+=3){const im=new Image();im.src=S(id,k)}};
 a.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;pre();clearInterval(t);t=setInterval(()=>{i=(i+1)%12;img.src=S(id,i*3+1)},90)});
 a.addEventListener('pointerleave',()=>{clearInterval(t);i=0;img.src=S(id,1)})})}

/* ================= views ================= */
const app=$('#app');
function home(){const h=byId('palm');return `
<section class="hx" id="hero">
 <div class="hxbg"></div><div class="hxword" aria-hidden="true">QUIET LUX</div>
 <div class="ringwrap" id="ringwrap"><div class="ring" id="ring">${RING.map(byId).map(p=>`<a class="ri" href="#p-${p.id}" data-id="${p.id}"><img src="${CUT(p.id)}" alt="${p.n}" draggable="false"></a>`).join('')}</div></div>
 <div class="hxfloor"></div>
 <div class="hxtxt wrap"><small class="lbl">Wear the cloud · Two collections</small><h1 class="vault"><span class="va">A private</span><span class="vb">10<i> </i>TB</span><span class="vc">vault in every tag.</span></h1><p>Scan the Q tag sewn into every piece and the vault is yours. Two collections, 24 numbered pieces, from ₹5,555.</p>
  <div class="hbtns"><a class="btn red" href="#shop">Shop the collection ${ic('arrow')}</a><a class="btn ghost" href="#the-q">Discover Q</a></div></div>
 <div class="hxnow" id="hxnow"><small class="lbl" id="nowC">In focus</small><b id="nowN">${h.n}</b><span id="nowP">${h.q} · ${inr(h.p)}</span></div>
</section>
<section class="strip"><div class="wrap sg"><span>${ic('cloud')}10 TB private cloud in every tag</span><span>${ic('truck')}Insured white-glove delivery, pan-India</span><span>${ic('gem')}Numbered limited editions</span><span>${ic('chat')}Personal concierge on WhatsApp</span></div></section>
<section class="sec"><div class="wrap">
 <div class="sh"><div><small class="lbl">Collection 01 · Strictly limited</small><h2>GTA 6 Exclusive Edition</h2></div><a class="more" href="#shop-gta">Shop the edition ${ic('arrow')}</a></div>
 <div class="grid g5">${P.filter(p=>p.coll==='gta').map(card).join('')}</div>
</div></section>
<section class="sec spsec" id="spectrum"><div class="wrap">
 <div class="sh"><div><small class="lbl">Collection 02 · New</small><h2>Spectrum</h2><p class="shd">${COLL.spectrum.d}</p></div><a class="more" href="#shop-spectrum">View all 19 pieces ${ic('arrow')}</a></div>
 <div class="grid g4">${FEAT.map(byId).map(card).join('')}</div>
 
</div></section>
<section class="qsec" id="the-q"><div class="wrap qgrid">
 <div class="qtx"><small class="lbl">The Q</small><h2>10 TB in<br>every tag.</h2><p>Sewn into the side seam of every Quiet Lux garment is a Q tag. Scan it once and a private 10 TB vault opens in your name, for photos, files and memories. The more you collect, the more space you own.</p>
  <ol class="steps"><li><b>Scan</b><span>Point your phone camera at the Q tag.</span></li><li><b>Claim</b><span>Verify your number. The vault is now yours.</span></li><li><b>Connect</b><span>Join Q Circle, the private network for owners.</span></li></ol>
  <div class="qmeter"><div class="qm"><b id="tbc">0</b><span>TB</span></div><div class="qbar"><i id="qbar"></i></div><small>Storage unlocked by one Q tag</small></div></div>
 <div class="qstage" id="qstage"><div class="pulse"><i></i><i></i><i></i></div><div class="qchips" id="chips">${[["cloud","10 TB","Private vault"],["shield","Encrypted","Yours alone"],["users","Q Circle","Owners network"],["gem","No. 027","Of 111"]].map(c=>`<div class="chip">${ic(c[0])}<span><b>${c[1]}</b>${c[2]}</span></div>`).join("")}</div>
  <div class="tag3d" id="tag3d"><div class="tbody">${[...Array(10)].map((_,i)=>`<div class="tl" style="--z:${-i*1.2}px"></div>`).join('')}
   <div class="tf front"><div class="thole"></div><span class="tlogo"><svg><use href="#i-logo"/></svg>QUIET LUX</span><div class="qr">${qrSVG(31)}<i class="laser"></i></div><div class="tfoot"><b>Q · 10 TB</b><span>No. 027 / 111</span></div></div>
   <div class="tf back"><div class="thole"></div><span class="tlogo">Care &amp; ownership</span><p>240 GSM cotton fleece<br>Cold wash, inside out<br>Do not tumble dry</p><p>This tag is your key. Scan to claim your private 10 TB vault and join Q Circle.</p><b class="tser">QL-01-027-PALM</b></div>
  </div></div>
  <div class="string"></div></div>
</div></section>
<section class="sec studio" id="studio"><div class="wrap">
 <div class="sh"><div><small class="lbl">360 Studio</small><h2>See every angle</h2></div><div class="stabs" id="stabs">${P.filter(SPIN).map((p,k)=>`<button data-k="${p.id}" class="${k?'':'on'}">${p.q}</button>`).join('')}</div></div>
 <div class="stg"><div class="sview"><div class="spin" id="sspin"><canvas></canvas></div><div class="drag dark">${ic('rotate')}360° view</div><div class="sring"></div></div>
  <div class="sinfo" id="sinfo" data-id="palm"></div></div>
</div></section>
<section class="circle"><div class="wrap cg">
 <div><small class="lbl">Q Circle</small><h2>A network<br>you wear.</h2></div>
 <div class="cl"><p>Owning a Quiet Lux piece makes you a member of Q Circle: a private, invite-only network of collectors across India. Members-only drops, early access, and introductions to people worth knowing.</p>
 <ul class="cfeat"><li>${ic('users')}<span><b>Private member directory</b>Connect with owners by city and interest.</span></li><li>${ic('gem')}<span><b>First access</b>Numbered editions reserved for members 48 hours early.</span></li><li>${ic('shield')}<span><b>Yours, privately</b>Your vault and profile stay private until you share them.</span></li></ul></div>
</div></section>
<section class="sec"><div class="wrap">
 <div class="sh"><div><small class="lbl">The prints, up close</small><h2>Up close</h2></div><a class="more" href="#shop-spectrum">Shop Spectrum ${ic('arrow')}</a></div>
 <div class="detail">${[['boulevard','palm','GTA 6 · Palm Boulevard'],['backpanel','palm','GTA 6 · Back panel'],['neon','neon','GTA 6 · Neon skyline'],['d_vortex','vortex','Spectrum · Vortex'],['d_ribbon','ribbon','Spectrum · Ribbon'],['d_melt','melt','Spectrum · Melt']].map(([k,id,l])=>`<a class="dt" href="#p-${id}"><img src="${HQ(k)}" alt="${l}" loading="lazy"><small>${l}</small></a>`).join('')}</div>
</div></section>
<section class="promise"><div class="wrap pg">${[['truck','White-glove delivery','Insured, signature-on-delivery shipping to every pin code in India.'],['chat','Private concierge','A real person on WhatsApp for sizing, gifting and styling.'],['repeat','14-day exchanges','Size not right? We collect it from your door.'],['cloud','Lifetime Q vault','Your 10 TB stays with you for as long as you own the piece.']].map(([i,b,s])=>`<div>${ic(i)}<b>${b}</b><span>${s}</span></div>`).join('')}</div></section>
${nlBlock()}`}
const nlBlock=()=>`<section class="nlsec dark"><div class="wrap nlg2">
 <div><small class="lbl">Private list</small><h2>Request early access</h2><p>Collection 03 releases to the list first. Leave your email and we'll be in touch before it goes public.</p></div>
 <div class="nlc"><form class="nl" id="nl"><input type="email" required placeholder="Your email address" aria-label="Email"><button class="btn red">Request access</button></form><p class="nlok">You're on the list. We'll be in touch.</p><small class="fine">By joining you agree to receive emails from Quiet Lux. Unsubscribe anytime.</small></div>
</div></section>`;

function shop(cat){const list=P.filter(p=>inCat(p,cat));const title=cat?TITLE[cat]:'All pieces';const cd=COLL[cat];
 return `<section class="phead"><div class="wrap"><nav class="crumb"><a href="#home">Home</a><span>/</span><a href="#shop">Shop</a>${cat?`<span>/</span><b>${title}</b>`:''}</nav>${cd?`<small class="lbl">${cd.lbl}</small>`:''}<h1>${title}</h1>${cd?`<p class="cdesc">${cd.d}</p>`:''}
 <div class="chips">${[['','All pieces'],['gta','GTA 6 Exclusive'],['spectrum','Spectrum'],['hoodies','Hoodies'],['tees','Tees']].map(([k,l])=>`<a href="#shop${k?'-'+k:''}" class="${(cat||'')===k?'on':''}">${l}</a>`).join('')}</div></div></section>
 <section class="wrap pb"><div class="cbar"><span>${list.length} piece${list.length>1?'s':''} · each with a 10 TB Q tag</span><label class="sort">Sort<select id="sort"><option value="f">Featured</option><option value="hl">Price: high to low</option><option value="lh">Price: low to high</option></select></label></div>
 <div class="grid g3" id="cgrid">${list.map(card).join('')}</div></section>`}

function infoHTML(p,full){return `<a class="pbrand" href="#brand-${p.b}">${BLOGO(brById(p.b))}<span>${BRN(brById(p.b))}</span><small>Visit brand store ${ic('arrow')}</small></a><small class="lbl">${p.q} · ${COLL[p.coll].sh} · ${CAT[p.c]}</small><h1>${p.n}</h1>
 <div class="pp"><b>${inr(p.p)}</b><span>Inclusive of all taxes · No-cost EMI</span></div>
 <div class="qchip">${ic('cloud')}<span>Includes a <b>10 TB Q vault</b> · Edition of ${p.ed}</span></div>
 <p class="desc">${p.d}</p>
 <div class="opt"><div class="oh"><span>Colour: <b>${p.col[0]}</b></span></div><div class="sw"><button style="--c:${p.col[1]}" class="on" aria-label="${p.col[0]}"></button></div></div>
 <div class="opt onesize"><div class="oh"><span>Size: <b>One size</b></span></div><p class="osnote">One size fits all. A relaxed, oversized cut designed to drape on every frame.</p></div>
 <div class="buy"><button class="btn red big addbtn">${ic('bag')}Add to basket</button><button class="btn sq wl" aria-label="Wishlist">${ic('heart')}</button></div>
 ${full?`<button class="btn big full outline" id="buynow">Buy it now</button>
 <ul class="perks"><li>${ic('truck')}<span><b>White-glove delivery</b>Insured, pan-India</span></li><li>${ic('repeat')}<span><b>14-day exchanges</b>Free doorstep pickup</span></li><li>${ic('shield')}<span><b>Secure payment</b>UPI, cards &amp; EMI</span></li></ul>
 <div class="acc"><details open><summary>Details</summary><ul><li>One size fits all: relaxed, oversized cut.</li><li>240 GSM brushed fleece with an all-over print.</li><li>Q tag sewn into the side seam.</li><li>Numbered edition, designed in India.</li></ul></details><details><summary>The Q tag</summary><p>Scan the tag to claim a private 10 TB cloud vault and membership of Q Circle. One tag, one owner.</p></details><details><summary>Care</summary><p>Cold wash inside out. Do not tumble dry. Iron on reverse, away from the print.</p></details><details><summary>Delivery &amp; exchanges</summary><p>Dispatched within 24 hours, delivered in 2 to 5 working days across India. Free exchanges within 14 days.</p></details></div>`:`<a class="more" href="#p-${p.id}">Full details ${ic('arrow')}</a>`}`}

function pdp(id){const p=byId(id);if(!p)return notFound();const rel=P.filter(x=>x.id!==id&&x.coll===p.coll).slice(0,4);
 return `<section class="wrap pdpw"><nav class="crumb"><a href="#home">Home</a><span>/</span><a href="#shop-${p.coll}">${COLL[p.coll].sh}</a><span>/</span><b>${p.n}</b></nav>
 <div class="pdp2"><div class="sview tall">${SPIN(p)?`<div class="spin${p.g?'':' sv'}" id="pspin"><canvas></canvas></div><div class="drag dark">${ic('rotate')}360° view</div>`:`<div class="spin still"><img class="fl3d${p.cut?'':' framed'}" src="${p.cut?CUT(p.id):PH(p.id)}" alt="${p.n}"></div><div class="drag dark">${ic('rotate')}Studio view</div>`}<span class="bdg big">${p.q}</span></div>
 <div class="info" data-id="${p.id}">${infoHTML(p,true)}</div></div></section>
 <section class="sec"><div class="wrap"><div class="sh"><div><small class="lbl">Complete the collection</small><h2>You may also like</h2></div></div><div class="grid g4">${rel.map(card).join('')}</div></div></section>`}
function wishView(){const list=[...wish].map(byId);return `<section class="phead"><div class="wrap"><nav class="crumb"><a href="#home">Home</a><span>/</span><b>Wishlist</b></nav><h1>Wishlist</h1></div></section><section class="wrap pb">${list.length?`<div class="grid g4">${list.map(card).join('')}</div>`:`<div class="none"><b>Your wishlist is empty</b><p>Tap the heart on any piece to save it here.</p><a class="btn" href="#shop">Explore the collection</a></div>`}</section>`}
function notFound(){return `<section class="wrap none big"><b>Page not found</b><a class="btn" href="#home">Back to home</a></section>`}
function checkout(){if(!cart.length)return `<section class="wrap none big"><b>Your basket is empty</b><a class="btn red" href="#suite">Explore the suite</a></section>`;const u=user||{},fn=(u.name||'').split(' ')[0],ln=(u.name||'').split(' ').slice(1).join(' '),em=(u.id||'').includes('@')?u.id:'',ph=(u.id||'').includes('@')?'':(u.id||'');const sub=cart.reduce((a,l)=>a+l.q*byId(l.id).p,0);
 return `<section class="wrap co"><nav class="crumb"><a href="#home">Home</a><span>/</span><b>Secure checkout</b></nav><h1>Checkout</h1>
 ${user?`<div class="cibar on">${ic('check')}<span>Checked in as <b>${user.name}</b>. One checkout for every house in your basket.</span><a href="#account">Account</a></div>`:`<div class="cibar">${ic('user')}<span><b>Check in once</b> to save your details for every house in the suite.</span><a class="btn sm red" href="#checkin">Check in</a></div>`}
 <div class="cog"><form id="coform" novalidate>
  <fieldset><legend><span>1</span>Contact</legend><div class="fr"><label>Email<input name="email" type="email" required autocomplete="email" value="${em}"></label><label>Phone<input name="phone" type="tel" required pattern="[0-9 +]{10,14}" autocomplete="tel" value="${ph}"></label></div></fieldset>
  <fieldset><legend><span>2</span>Delivery address</legend><div class="fr"><label>First name<input name="fn" required value="${fn}"></label><label>Last name<input name="ln" required value="${ln}"></label></div><label>Address<input name="addr" required></label><div class="fr three"><label>City<input name="city" required></label><label>State<select name="state" required><option value="">Select</option>${['Delhi','Maharashtra','Karnataka','Haryana','Tamil Nadu','Telangana','Gujarat','West Bengal','Uttar Pradesh','Rajasthan','Punjab','Kerala','Goa'].map(s=>`<option>${s}</option>`).join('')}</select></label><label>PIN code<input name="pin" required pattern="[0-9]{6}" inputmode="numeric"></label></div></fieldset>
  <fieldset><legend><span>3</span>Delivery</legend><label class="rad"><input type="radio" name="ship" checked><i></i><span><b>White-glove insured</b>2 to 5 working days</span><em>Free</em></label><label class="rad"><input type="radio" name="ship"><i></i><span><b>Priority same-day</b>Delhi NCR, Mumbai, Bengaluru</span><em>₹999</em></label></fieldset>
  <fieldset><legend><span>4</span>Payment</legend><label class="rad"><input type="radio" name="pay" checked><i></i><span><b>UPI</b>GPay, PhonePe, Paytm</span></label><label class="rad"><input type="radio" name="pay"><i></i><span><b>Credit / debit card</b>Visa, Mastercard, Amex, RuPay</span></label><label class="rad"><input type="radio" name="pay"><i></i><span><b>No-cost EMI</b>3, 6 or 9 months on major cards</span></label></fieldset>
  <p class="cerr" id="cerr">Please fill in the highlighted fields.</p>
  <button class="btn red big full">Place order · ${inr(sub)} ${ic('arrow')}</button><p class="demo">Design preview: no payment is taken.</p>
 </form>
 <aside class="sum"><h3>Order summary</h3>${BR.map(b=>{const ls=cart.filter(l=>byId(l.id).b===b.id);if(!ls.length)return '';return `<div class="sgp"><div class="cgh"><span class="cgm" style="--ga:${b.c.a};--gb:${b.c.bg}">${b.live?`<svg class="lq"><use href="#i-logo"/></svg>`:b.no}</span><b>${b.n}</b><small>Ships separately</small></div>${ls.map(l=>{const p=byId(l.id);return `<div class="sl"><span class="si"><img src="${TH(p)}" alt=""><b>${l.q}</b></span><div><b>${p.n}</b><small>${p.q} · One size</small></div><span>${inr(p.p*l.q)}</span></div>`}).join('')}</div>`}).join('')}
 ${cart.some(l=>byId(l.id).b==='ql')?`<div class="qsum">${ic('cloud')}<span>Unlocks <b>${cart.filter(l=>byId(l.id).b==='ql').reduce((a,l)=>a+l.q,0)*10} TB</b> of private Q cloud</span></div>`:''}
 <div class="tl"><span>Subtotal</span><span>${inr(sub)}</span></div><div class="tl"><span>Delivery</span><span>Free</span></div><div class="tl tot"><span>Total</span><span>${inr(sub)}</span></div></aside></div></section>`}
function done(no){const o=orders.find(x=>x.no===no),hs=o?new Set(o.items.map(l=>byId(l.id)?.b)).size:1;return `<section class="wrap none big ok">${ic('check')}<small class="lbl">Order ${no}</small><b>Checked out. One order, ${hs} house${hs>1?'s':''}.</b><p>You paid once. Each house ships its own pieces, and every update lands in your account and on WhatsApp.</p><div class="okb"><a class="btn red" href="#account">View in your account</a><a class="btn ghost-d" href="#suite">Back to the suite</a></div></section>`}

/* ================= router (#name hashes) ================= */
function route(){
 spinners.forEach(s=>s.kill());spinners=[];
 let h=(location.hash||'#suite').slice(1)||'suite';
 const SH={'shop':'store?b=ql','shop-gta':'store?k=gta','shop-spectrum':'store?k=spectrum','shop-hoodies':'store?c=hoodies','shop-tees':'store?c=tees'};if(SH[h])h=SH[h];
 let html,v='other',br='suite',tab='suite';
 if(h==='suite'||h.startsWith('suite')||h==='store-brands')html=storeHome(),v='store';
 else if(h==='store'||h.startsWith('store?'))html=listView(h),v='list';
 else if((h.startsWith('brand-')||h.startsWith('b-'))&&brById(h.split('-')[1]))html=brandStore(h.split('-')[1]),v='list',tab=h.split('-')[1];
 else if(h==='ql'||h==='home'||h==='the-q'||h==='studio')html=home(),v='home',br='ql',tab='ql';
 else if(h.startsWith('p-')&&byId(h.slice(2))&&!byId(h.slice(2)).sample){const p=byId(h.slice(2));html=pdp(p.id)+pdpExtra(p);v='p';tab=p.b}
 else if(h==='wishlist')html=wishView(),v='w';
 else if(h==='checkout')html=checkout(),v='c';
 else if(h.startsWith('done-'))html=done(h.slice(5)),v='d';
 else if(h==='checkin')html=checkinView(),v='ci';
 else if(h==='account')html=accountView(),v='acc';
 else if(h==='circle')html=circleView(),v='circle';
 else if(h==='about')html=aboutView(),v='about';
 else html=storeHome(),v='store';
 app.innerHTML=html;closeAll();setChrome(br,tab);document.body.classList.toggle('is-home',v==='home');document.body.classList.toggle('is-store',v==='store');
 const aid=v==='home'&&(h==='the-q'||h==='studio')?h:h==='store-brands'?'brands':null,anchor=aid&&document.getElementById(aid);
 anchor?setTimeout(()=>anchor.scrollIntoView({behavior:'smooth'}),60):scrollTo({top:0,behavior:'instant'});
 const pp=h.startsWith('p-')&&byId(h.slice(2));document.title=(pp?pp.n+' · '+BRN(brById(pp.b))+' · ':'')+(br==='ql'?'Quiet Lux · QLUX':'QLUX · One store, six brands');
 $$('#nav a').forEach(x=>x.classList.toggle('on',x.getAttribute('href')==='#'+h));
 if(v==='home')initHome();if(v==='p')initPdp(h.slice(2));if(v==='store')initStore();if(v==='list')initList();
 bindCardSpin();syncWish();reveal();onScroll()}
addEventListener('hashchange',route);

function initHome(){
 const ring=$('#ring'),items=$$('.ri',ring),wrap=$('#ringwrap');let a=0,last=performance.now(),front=-1,tx=0,ty=0,mx=0,my=0;
 let hov=false;$('#hero').addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;hov=!!hitRi(e)});
 const hitRi=e=>{if(e.target.closest('.hxtxt a,.hxtxt .btn'))return null;let hit=null,hz=-1e9;items.forEach(el=>{const r=el.querySelector('img').getBoundingClientRect();if(e.clientX>=r.left+r.width*.12&&e.clientX<=r.right-r.width*.12&&e.clientY>=r.top+r.height*.05&&e.clientY<=r.bottom-r.height*.05){const z=+el.style.zIndex;if(z>hz){hz=z;hit=el}}});return hit};
 $('#hero').addEventListener('click',e=>{const el=hitRi(e);if(el){e.preventDefault();location.hash='p-'+el.dataset.id}});
 const loop=t=>{if(!document.body.contains(ring))return;const dt=Math.min(.05,(t-last)/1000);last=t;a+=dt*(hov?.05:.16);$('#hero').style.cursor=hov?'pointer':'';
  const R=Math.min(innerWidth*(innerWidth<900?.36:.2),360),n=items.length;let best=-1,bz=-1e9;
  tx+=(mx-tx)*.04;ty+=(my-ty)*.04;ring.style.transform=`rotateX(${-6+ty*-6}deg) rotateY(${tx*10}deg)`;
  items.forEach((el,i)=>{const th=a+i*2*Math.PI/n,x=Math.sin(th)*R*1.2,z=Math.cos(th)*R,y=Math.sin(t/1400+i*1.3)*8;const d=(z/R+1)/2;
   el.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px)`;el.style.opacity=(.25+.75*d).toFixed(3);el.style.filter=`brightness(${(.35+.65*d).toFixed(3)})`;el.style.zIndex=Math.round(z+1000);if(z>bz){bz=z;best=i}});
  if(best!==front){front=best;const p=byId(items[best].dataset.id);$('#nowN').textContent=p.n;$('#nowP').textContent=p.q+' · '+inr(p.p);$('#nowC').textContent='In focus · '+COLL[p.coll].sh;const nb=$('#hxnow');nb.classList.remove('in');void nb.offsetWidth;nb.classList.add('in')}
  requestAnimationFrame(loop)};requestAnimationFrame(loop);
 const ss=spinner($('#sspin'),'palm',{speed:3});const si=$('#sinfo');const setS=id=>{const p=byId(id);si.dataset.id=id;si.innerHTML=infoHTML(p,false);bindInfo(si,p);syncWish()};setS('palm');
 $('#stabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#stabs button').forEach(x=>x.classList.toggle('on',x===b));ss.set(b.dataset.k);$('#sspin').classList.toggle('sv',!byId(b.dataset.k).g);setS(b.dataset.k)};
 initTag()}
function initTag(){const tg=$('#tag3d'),chips=$$('#chips .chip');let ry=-20,last=performance.now();
 const loop=t=>{if(!document.body.contains(tg))return;const dt=Math.min(.05,(t-last)/1000);last=t;ry+=dt*28;const rx=-8+Math.sin(t/2200)*6;
  tg.style.transform=`rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(${(Math.sin(t/1600)*8).toFixed(1)}px)`;
  const R=innerWidth<900?150:230;chips.forEach((c,i)=>{const th=t/5200+i*Math.PI/2,x=Math.sin(th)*R,z=Math.cos(th)*R,y=(i%2?-1:1)*(70+Math.sin(t/1800+i)*10);const d=(z/R+1)/2;c.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px)`;c.style.opacity=(.35+.65*d).toFixed(2);c.style.zIndex=z>0?3:0});
  requestAnimationFrame(loop)};requestAnimationFrame(loop);
 const io2=new IntersectionObserver(([en])=>{if(!en.isIntersecting)return;io2.disconnect();let t0=null;const step=t=>{if(!$('#tbc'))return;t0??=t;const k=Math.min(1,(t-t0)/1800),e=1-Math.pow(1-k,3);$('#tbc').textContent=(10*e).toFixed(e<1?1:0);$('#qbar').style.width=(e*100)+'%';if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)},{threshold:.4});io2.observe($('.qmeter'))}
function bindInfo(root,p){
 
 const doAdd=()=>{addToCart(p.id,'OS');return true};
 $('.addbtn',root).onclick=()=>{if(doAdd())openP('#cart')};
 const bn=$('#buynow',root);if(bn)bn.onclick=()=>{if(doAdd())location.hash='#checkout'}}
function initPdp(id){const p=byId(id);if(!p)return;if(SPIN(p))spinner($('#pspin'),id,{speed:3});bindInfo($('.info'),p)}

/* ================= cart ================= */
function save(){store.set('ql-cart',cart);store.set('ql-wish',[...wish])}
function addToCart(id,s){const p=byId(id);const l=cart.find(x=>x.id===id&&x.s===s);l?l.q=Math.min(5,l.q+1):cart.push({id,s,q:1});save();renderCart();toast(`${ic('check')}<span><b>${p.n}</b> added${p.b==='ql'?' <i>+10 TB</i>':' <i>'+brById(p.b).n+'</i>'}</span><a href="#checkout">Checkout</a>`);const b=$('#cn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function renderCart(){const n=cart.reduce((a,l)=>a+l.q,0),sub=cart.reduce((a,l)=>a+l.q*byId(l.id).p,0);$('#cn').textContent=n;$('#cn').hidden=!n;$('#ccount').textContent=n?`(${n})`:'';$('#csub').textContent=inr(sub);$('#ctb').textContent=n*10+' TB';
 const row=(l,k)=>{const p=byId(l.id);return `<div class="ci"><a href="${LINK(p)}"><img src="${TH(p)}" alt=""></a><div class="cid"><a href="${LINK(p)}"><b>${p.n}</b></a><small>${p.q} · ${p.col[0]} · One size</small><div class="ciq"><div class="qtyb s"><button data-k="${k}" data-d="-1" aria-label="Less">−</button><span>${l.q}</span><button data-k="${k}" data-d="1" aria-label="More">+</button></div><button class="rm" data-rm="${k}">Remove</button></div></div><span class="cip">${inr(p.p*l.q)}</span></div>`};
 $('#citems').innerHTML=cart.length?BR.map(b=>{const ls=cart.map((l,k)=>[l,k]).filter(([l])=>byId(l.id).b===b.id);if(!ls.length)return '';const st=ls.reduce((a,[l])=>a+l.q*byId(l.id).p,0);return `<div class="cgp"><div class="cgh"><span class="cgm" style="--ga:${b.c.a};--gb:${b.c.bg}">${b.live?`<svg class="lq"><use href="#i-logo"/></svg>`:b.no}</span><b>${b.n}</b><small>${ls.length} item${ls.length>1?'s':''}</small><em>${inr(st)}</em></div>${ls.map(([l,k])=>row(l,k)).join('')}</div>`}).join(''):`<div class="cempty">${ic('bag')}<b>Your basket is empty</b><p>One basket for all six houses.</p><a class="btn red" href="#suite">Explore the suite</a></div>`;
 const nq=cart.filter(l=>byId(l.id).b==='ql').reduce((a,l)=>a+l.q,0);$('#ctb').textContent=nq*10+' TB';$('.qnote').hidden=!nq;$('#chouses').textContent=new Set(cart.map(l=>byId(l.id).b)).size;
 $('#cfoot').hidden=!cart.length}
$('#citems').addEventListener('click',e=>{const d=e.target.closest('[data-d]');if(d){const l=cart[+d.dataset.k];l.q+= +d.dataset.d;if(l.q<1)cart.splice(+d.dataset.k,1);else l.q=Math.min(5,l.q);save();renderCart();return}const r=e.target.closest('[data-rm]');if(r){cart.splice(+r.dataset.rm,1);save();renderCart()}});
function syncWish(){$('#wn').textContent=wish.size;$('#wn').hidden=!wish.size;$$('[data-id] .wl').forEach(w=>{const id=w.closest('[data-id]').dataset.id;w.classList.toggle('on',wish.has(id))})}

/* ================= events ================= */
document.addEventListener('click',e=>{
 const w=e.target.closest('.wl');if(w){const id=w.closest('[data-id]').dataset.id;wish.has(id)?wish.delete(id):wish.add(id);save();syncWish();toast(`${ic('heart')}<span>${wish.has(id)?'Saved to wishlist':'Removed from wishlist'}</span>`);if(location.hash==='#wishlist')route();return}
 const atc=e.target.closest('.atc');if(atc){const pc=atc.closest('.pc');addToCart(pc.dataset.id,'OS');atc.classList.add('ok');atc.innerHTML=ic('check')+'Added';setTimeout(()=>{atc.classList.remove('ok');atc.innerHTML='Add to basket '+ic('arrow')},1500);return}
 const ps=e.target.closest('.pick [data-size]');if(ps){const pc=ps.closest('.pc');addToCart(pc.dataset.id,ps.dataset.size);pc.classList.remove('picking');const a=$('.atc',pc);a.classList.add('ok');a.innerHTML=ic('check')+'Added';setTimeout(()=>{a.classList.remove('ok');a.innerHTML='Add to basket '+ic('arrow')},1500);return}
 if(!e.target.closest('.pc'))$$('.pc.picking').forEach(x=>x.classList.remove('picking'));
 
 if(e.target.closest('[data-close]'))closeAll()});
document.addEventListener('change',e=>{if(e.target.id==='sort'){const v=e.target.value,g=$('#cgrid');const cat=(location.hash.split('-')[1]);let l=P.filter(p=>inCat(p,cat));if(v==='hl')l=[...l].sort((a,b)=>b.p-a.p);if(v==='lh')l=[...l].sort((a,b)=>a.p-b.p);g.innerHTML=l.map(card).join('');bindCardSpin(g);syncWish()}});
document.addEventListener('submit',e=>{
 if(e.target.id==='nl'){e.preventDefault();(e.target.closest('.nlc')||e.target).classList.add('done');return}
 if(e.target.id==='coform'){e.preventDefault();const f=e.target;let ok=true;$$('input[required],select[required]',f).forEach(i=>{const v=i.checkValidity();i.closest('label').classList.toggle('bad',!v);if(!v)ok=false});$('#cerr').classList.toggle('on',!ok);if(!ok){$('.bad input,.bad select',f)?.focus();return}
  const no='QX'+Math.floor(100000+Math.random()*899999);const total=cart.reduce((a,l)=>a+l.q*byId(l.id).p,0);orders.unshift({no,at:Date.now(),items:cart.map(l=>({...l})),total});store.set('six-orders',orders);if(!user){user={name:(f.fn.value+' '+f.ln.value).trim(),id:f.email.value};store.set('six-user',user)}cart=[];save();renderCart();location.hash='#done-'+no}});
document.addEventListener('input',e=>{const l=e.target.closest('label.bad');if(l&&e.target.checkValidity())l.classList.remove('bad')});
function openP(id){closeAll();document.body.classList.add('lock');$(id).classList.add('open');if(id==='#search')setTimeout(()=>$('#sq').focus(),200)}
function closeAll(){document.body.classList.remove('lock');$$('.panel.open,.modal.open').forEach(x=>x.classList.remove('open'))}
$('#cartBtn').onclick=()=>openP('#cart');$('#burger').onclick=()=>openP('#mnav');$('#searchBtn').onclick=()=>{openP('#search');srch($('#sq').value)};
$('#scrim').onclick=closeAll;$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeAll()}));addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#gocheck').onclick=()=>{closeAll();location.hash='#checkout'};
function srch(v){v=v.trim().toLowerCase();const r=P.filter(p=>!v||(p.n+' '+p.c+' '+p.q+' '+p.col[0]+' '+brById(p.b).n).toLowerCase().includes(v));$('#sres').innerHTML=`<small class="lbl">${v?r.length+' result'+(r.length===1?'':'s'):'Across the suite'}</small>`+(r.length?`<div class="srg">${r.map(p=>`<a href="${LINK(p)}"><img src="${TH(p)}" alt=""><b>${p.n}</b><small class="sbr">${brById(p.b).n}</small><span>${inr(p.p)}</span></a>`).join('')}</div>`:'<p class="empty">No results. Try "hoodie".</p>')}
$('#sq').addEventListener('input',e=>srch(e.target.value));
let tt;function toast(m){const t=$('#toast');t.innerHTML=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
const hdr=$('#hdr');let lastY=0;function onScroll(){const y=scrollY;hdr.classList.toggle('solid',y>40||!document.body.classList.contains('is-home'));if(Math.abs(y-lastY)>6){hdr.classList.toggle('hide',y>lastY&&y>260&&!document.body.classList.contains('lock'));lastY=y}}addEventListener('scroll',onScroll,{passive:true});
let io;function reveal(){io?.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});$$('.sh,.pc,.qtx,.cg>*,.dt,.promise .pg>div').forEach(el=>{el.classList.add('rv');io.observe(el)})}
renderCart();route();

/* ================= 6-IN-1 SUITE LAYER ================= */
function ART(p){const b=brById(p.b),c=b.c,i=+p.id.split('-')[1];
 const tee='M30 20 L42 15 Q50 24 58 15 L70 20 L87 34 L77 45 L70 39 L70 86 L30 86 L30 39 L23 45 L13 34 Z';
 const tote='M26 38 H74 L78 88 H22 Z';const handle='M39 38 V30 A11 11 0 0 1 61 30 V38';
 const box='M24 30 H76 V84 H24 Z';const lid='M20 22 H80 V32 H20 Z';
 const shape=[tee,tote,tee,box][i-1],extra=i===2?`<path d="${handle}" fill="none" stroke="${c.a}" stroke-width="3"/>`:i===4?`<path d="${lid}" fill="${c.a2}"/>`:'';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 125"><defs><radialGradient id="g" cx="50%" cy="42%" r="70%"><stop offset="0" stop-color="${c.s1}"/><stop offset="1" stop-color="${c.s2}"/></radialGradient></defs><rect width="100" height="125" fill="url(#g)"/><g transform="translate(0 12)">${extra}<path d="${shape}" fill="${c.a}"/><path d="${shape}" fill="none" stroke="${c.fg}" stroke-opacity=".18" stroke-width=".6"/></g></svg>`;
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}


function setChrome(br,tab){tab=tab||br;document.body.dataset.brand=br;const b=brById(br);
 $$('#bsw a[data-b]').forEach(a=>a.classList.toggle('on',a.dataset.b===tab));
 const lg=$('#logo');if(br==='suite'){lg.href='#suite';lg.innerHTML=`<svg class="lq"><use href="#i-logo"/></svg><span class="sw">QLUX</span><em>Store</em>`}
 else if(b&&b.live){lg.href='#ql';lg.innerHTML=`<svg class="lq"><use href="#i-logo"/></svg>QUIET LUX`}
 else if(b){lg.href='#b-'+b.id;lg.innerHTML=`<span class="bmk" style="--ba:${b.c.a};--bf:${b.c.bg}">${b.no}</span><span class="bwn">${b.n}</span>`}
 const nv=$('#nav');nv.innerHTML=br==='suite'?`<a href="#store?s=new">New in</a><a href="#store?c=hoodies">Hoodies</a><a href="#store?c=tees">Tees</a><a href="#store?c=bags">Bags</a><a href="#store?c=accessories">Accessories</a><span class="mm"><a href="#store-brands">Brands</a><span class="mmp">${BR.map(x=>`<a href="#brand-${x.id}">${BLOGO(x)}<span><b>${BRN(x)}</b><small>${x.live?'Live now':'Opening soon'}</small></span></a>`).join('')}</span></span><a href="#circle">Q Circle</a>`
  :b&&b.live?`<a href="#shop-gta">GTA 6 Exclusive</a><a href="#shop-spectrum">Spectrum</a><a href="#shop-hoodies">Hoodies</a><a href="#shop-tees">Tees</a><a href="#the-q">The Q</a>`
  :`<a href="#b-${br}" data-go="bw-top">Overview</a><a href="#b-${br}" data-go="bw-pieces">Sample pieces</a><a href="#b-${br}" data-go="bw-wait">Waitlist</a><a href="#suite">Back to suite</a>`;
 if(b&&!b.live)document.body.style.cssText=`--bb:${b.c.bg};--bfg:${b.c.fg};--ba:${b.c.a};--ba2:${b.c.a2};--bfont:'${b.font}'`;else document.body.style.cssText='';
 syncUser()}
function syncUser(){const c=$('#cin');if(c){c.innerHTML=user?`<i>${user.name[0].toUpperCase()}</i>Hi, ${user.name.split(' ')[0]}`:`${ic('user')}Check in`;c.href=user?'#account':'#checkin'}
 const ua=$('#userBtn');if(ua)ua.href=user?'#account':'#checkin'}

function portal(b,k){const live=b.live;return `<a class="ptl${live?' live':''}" href="${live?'#ql':'#b-'+b.id}" style="--pb:${b.c.bg};--pf:${b.c.fg};--pa:${b.c.a};--pa2:${b.c.a2};--pfont:'${b.font}'" data-k="${k}">
 ${live?`<div class="ptl-glow"></div><img class="ptl-img" src="${CUT('cobalt')}" alt=""><img class="ptl-img b" src="${CUT('palm')}" alt="">`:`<div class="ptl-num">${b.no}</div>`}
 <div class="ptl-in"><small>House ${b.no}${live?' · Live now':' · Opening soon'}</small><b>${live?'<span class="pxw">QUIET LUX</span>':b.n}</b><p>${b.tag}</p><span class="ptl-go">${live?'Enter the store':'Preview the world'} ${ic('arrow')}</span></div></a>`}

function suiteHome(){const ql=P.filter(p=>p.b==='ql');const drops=['cobalt','palm','crimson','vortex'].map(byId);
 return `<section class="su-hero"><div class="wrap su-ht">
  <small class="su-k">QLUX · 6-in-1 Suite</small>
  <h1>Six houses.<br><em>One check-in.</em></h1>
  <p>Six independent Indian labels under one roof. Step into each house's own world, then check out once: one account, one basket, one payment.</p>
  <div class="su-cta"><a class="btn red big" href="#ql">Enter Quiet Lux ${ic('arrow')}</a><a class="btn ghost-d big" href="#suite-houses">Meet the houses</a></div></div>
  <div class="ptls" id="houses">${BR.map(portal).join('')}</div></section>
 <section class="su-proto" id="protocol"><div class="wrap"><small class="su-k light">The check-in / check-out protocol</small><h2>Browse six stores.<br>Pay once.</h2>
  <div class="su-steps">${[['user','Check in','Log in once with your email or phone. One profile, recognised in every house.'],['bag','Shop across houses','Add a Quiet Lux hoodie and a piece from any other house to the same basket. It sorts itself by house.'],['shield','Check out once','One secure checkout, one payment, one order history. Each house ships its own pieces.']].map(([i,t,d],n)=>`<div class="su-step"><span class="su-n">0${n+1}</span>${ic(i)}<b>${t}</b><p>${d}</p></div>`).join('')}</div>
  <a class="btn light" href="${user?'#account':'#checkin'}">${user?'Your account':'Check in now'} ${ic('arrow')}</a></div></section>
 <section class="sec" id="drops"><div class="wrap"><div class="sh"><div><small class="lbl">New across the suite</small><h2>Latest drops</h2></div><a class="more" href="#shop">All Quiet Lux pieces ${ic('arrow')}</a></div>
  <div class="grid g4">${drops.map(card).join('')}</div>
  <p class="su-note">Drops from houses 02 to 06 appear here automatically as each house opens.</p></div></section>
 <section class="su-circle"><div class="wrap"><div class="su-cin"><small class="su-k light">Q Circle</small><h2>First in line,<br>in every house.</h2><p>Members get 48-hour early access to every new edition, across all six houses, plus a personal concierge on WhatsApp.</p><a class="btn light" href="#circle">Join Q Circle ${ic('arrow')}</a></div><div class="su-cq">${qrSVG(77)}</div></div></section>
 <section class="su-trust"><div class="wrap">${[['truck','White-glove delivery','Insured, pan-India'],['repeat','Easy exchanges','Doorstep pickup'],['shield','Secure payment','UPI, cards, EMI'],['users','One account','Across all six houses']].map(([i,t,d])=>`<div>${ic(i)}<b>${t}</b><small>${d}</small></div>`).join('')}</div></section>`}
function initSuite(){const ps=$$('.ptl');let k=0,hov=false;const set=i=>ps.forEach((p,j)=>p.classList.toggle('open',j===i));set(0);
 ps.forEach((p,i)=>{p.addEventListener('mouseenter',()=>{hov=true;k=i;set(i)});p.addEventListener('mouseleave',()=>hov=false)});
 const t=setInterval(()=>{if(!document.body.contains(ps[0]))return clearInterval(t);if(!hov){k=(k+1)%ps.length;set(k)}},3800)}

function sCard(p){return `<article class="sc" data-id="${p.id}"><div class="sci"><img src="${ART(p)}" alt="${p.n}"><span class="bdg">Sample</span></div><div class="scd"><div><b>${p.n}</b><small>${p.q}</small></div><span>${inr(p.p)}</span></div><button class="btn sm full" data-add="${p.id}">${ic('bag')}Add to basket</button></article>`}
function brandWorld(id){const b=brById(id),ps=P.filter(p=>p.b===id);
 return `<section class="bw-hero" id="bw-top"><div class="wrap bw-ht"><div><small class="bw-k">House ${b.no} of 06 · Opening soon</small><h1>${b.n}</h1><p>Name, story and collections to be confirmed by the client. This world is already wired into the suite: its own colours, type and pages, sharing the same check-in, basket and checkout as every other house.</p>
  <div class="bw-cta"><button class="btn bw-b" data-go="bw-wait">Join the waitlist</button><a class="btn bw-g" href="#suite">Back to the suite</a></div></div><div class="bw-num" aria-hidden="true">${b.no}</div></div></section>
 <section class="bw-tok"><div class="wrap"><small class="bw-k">Theme preview · ${b.pal}</small><div class="bw-tg">
  <div class="bw-sw">${[['Background',b.c.bg],['Text',b.c.fg],['Accent',b.c.a],['Accent 2',b.c.a2]].map(([l,c])=>`<div><i style="background:${c}"></i><b>${l}</b><small>${c.toUpperCase()}</small></div>`).join('')}</div>
  <div class="bw-ty"><span class="bw-aa">Aa</span><div><b>${b.font}</b><small>Display typeface preview. Swapped for the brand's own fonts at launch.</small></div></div></div>
  <p class="bw-note">Every colour and font here comes from one brand entry in the admin. Change the entry and this whole world repaints itself.</p></div></section>
 <section class="bw-pcs" id="bw-pieces"><div class="wrap"><div class="bw-sh"><small class="bw-k">Sample pieces</small><h2>How products will sit here</h2><p>Placeholders only. Add one to the basket with a Quiet Lux piece to see the shared basket at work.</p></div>
  <div class="bw-grid">${ps.map(sCard).join('')}</div></div></section>
 <section class="bw-wait" id="bw-wait"><div class="wrap"><div class="nlc bw-nl"><div><small class="bw-k">Waitlist</small><h2>Be first through the door.</h2><p>Q Circle members get 48 hours' early access when ${b.n} opens.</p></div>
  <form class="nlf" id="nl"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn bw-b">Notify me</button></form><div class="nlok">${ic('check')}You're on the list.</div></div></div></section>`}
function initBrand(){}

function checkinView(){return `<section class="ci-w"><div class="ci-card"><div class="ci-l"><small class="su-k">Check in</small><h1>One check-in.<br>Six houses.</h1><p>Log in once and you're recognised everywhere in the suite: one basket, one checkout, one order history, and Q Circle perks in every house.</p>
  <ul>${['Shared basket across all six houses','Saved address for one-tap checkout','Every order, from every house, in one place','Q Circle early access'].map(x=>`<li>${ic('check')}${x}</li>`).join('')}</ul></div>
 <form class="ci-f" id="ciform" novalidate>${user?`<p class="ci-already">You're checked in as <b>${user.name}</b>.</p><a class="btn red big full" href="#account">Go to your account</a><button type="button" class="btn ghost-d full" data-out>Check out of this device</button>`:`
  <label>Full name<input name="name" required autocomplete="name" placeholder="Your name"></label>
  <label>Email or mobile number<input name="ident" required autocomplete="email" placeholder="you@email.com or 98XXXXXXXX"></label>
  <button class="btn red big full">Check in ${ic('arrow')}</button>
  <div class="ci-or"><span>or</span></div>
  <button type="button" class="btn ghost-d full" data-wa>${ic('wa')}Continue with WhatsApp OTP</button>
  <p class="demo">Design preview: no real account is created. On launch this uses Shopify customer accounts.</p>`}</form></div></section>`}
function initCheckin(){}

function accountView(){if(!user)return checkinView();
 return `<section class="phead"><div class="wrap"><nav class="crumb"><a href="#suite">Suite</a><span>/</span><b>Account</b></nav><small class="lbl">Checked in</small><h1>Hi, ${user.name.split(' ')[0]}.</h1></div></section>
 <section class="wrap accw"><div class="acc-g"><aside class="acc-p"><div class="acc-av">${user.name[0].toUpperCase()}</div><b>${user.name}</b><small>${user.id}</small>
  <div class="acc-q">${ic('cloud')}<span>Q Circle<br><b>${orders.length?'Member':'Not yet a member'}</b></span></div>
  <a class="btn ghost-d full" href="#wishlist">${ic('heart')}Wishlist</a><button class="btn ghost-d full" data-out>Check out of this device</button></aside>
 <div class="acc-o"><h3>Order history <small>All houses</small></h3>${orders.length?orders.map(o=>`<div class="ord"><div class="ordh"><b>Order ${o.no}</b><small>${new Date(o.at).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})} · ${inr(o.total)}</small><span class="ost">Confirmed</span></div>
  ${BR.filter(b=>o.items.some(l=>byId(l.id)?.b===b.id)).map(b=>`<div class="ordg"><div class="cgh"><span class="cgm" style="--ga:${b.c.a};--gb:${b.c.bg}">${b.live?`<svg class="lq"><use href="#i-logo"/></svg>`:b.no}</span><b>${b.live?'Quiet Lux':b.n}</b><small>Ships separately</small></div>${o.items.filter(l=>byId(l.id)?.b===b.id).map(l=>{const p=byId(l.id);return `<div class="ordl"><img src="${TH(p)}" alt=""><span><b>${p.n}</b><small>${p.q} · Qty ${l.q}</small></span><em>${inr(p.p*l.q)}</em></div>`}).join('')}</div>`).join('')}</div>`).join(''):`<div class="cempty">${ic('bag')}<b>No orders yet</b><p>Orders from every house will appear here, together.</p><a class="btn red" href="#suite">Explore the suite</a></div>`}</div></div></section>`}
function initAccount(){}

function circleView(){return `<section class="cv-hero"><div class="wrap cv-g"><div><small class="su-k light">Q Circle membership</small><h1>The inner circle<br>of the suite.</h1><p>Every Q tag is also a key. Scan it once and you're in: early access, a private network of owners, and a concierge who knows your size and taste.</p>
  <form class="cv-f" id="nl"><input type="email" required placeholder="Email for early access" aria-label="Email"><button class="btn light">Join the waitlist</button></form><div class="nlok cv-ok">${ic('check')}You're on the list.</div></div><div class="cv-tag">${qrSVG(31)}</div></div></section>
 <section class="sec"><div class="wrap"><div class="cv-p">${[['gem','48-hour early access','Every new edition, in every house, opens to members two days before anyone else.'],['cloud','10 TB private vault','Each Q tag unlocks a private 10 TB cloud vault in your name.'],['users','Owners-only network','Meet other members through Q Circle events and drops.'],['chat','Personal concierge','Sizing, styling and delivery on WhatsApp, across all six houses.']].map(([i,t,d])=>`<div>${ic(i)}<b>${t}</b><p>${d}</p></div>`).join('')}</div>
  <div class="cv-next"><small class="lbl">Next drop</small><b>Date to be announced</b><p>Members are notified first. A live countdown appears here once the date is set.</p></div></div></section>`}

function aboutView(){return `<section class="phead"><div class="wrap"><nav class="crumb"><a href="#suite">Suite</a><span>/</span><b>About</b></nav><small class="lbl">About the suite</small><h1>One roof. Six houses.</h1></div></section>
 <section class="wrap ab"><div class="ab-g"><div><p class="ab-lead">QLUX is a 6-in-1 suite: six independent Indian D2C labels living inside one website. Each house keeps its own identity, while you keep one account, one basket and one checkout.</p>
  <p>Quiet Lux is the first house, with numbered streetwear and a private 10 TB vault in every tag. The next five houses are being confirmed and will open here one by one.</p></div>
  <div class="ab-c"><h3>Concierge</h3><p>Questions about sizing, delivery or an order from any house? One team handles it all.</p><a class="btn red full" href="#about">${ic('wa')}Chat on WhatsApp</a><small>Concierge number to be added at launch.</small>
  <h3>Policies</h3><ul><li>Shipping: insured, pan-India</li><li>Exchanges within 14 days</li><li>Privacy and terms</li></ul><small>Full policy pages are added before launch.</small></div></div></section>`}

document.addEventListener('click',e=>{
 const g=e.target.closest('[data-go]');if(g){const el=document.getElementById(g.dataset.go);if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'})}return}
 const ad=e.target.closest('[data-add]');if(ad){addToCart(ad.dataset.add,'OS');ad.innerHTML=ic('check')+'Added';setTimeout(()=>ad.innerHTML=ic('bag')+'Add to basket',1500);return}
 if(e.target.closest('[data-out]')){user=null;store.set('six-user',null);syncUser();toast(`${ic('check')}<span>Checked out of this device</span>`);location.hash='#suite';return}
 if(e.target.closest('[data-wa]')){toast(`${ic('wa')}<span>WhatsApp OTP sign-in is added at launch</span>`);return}});
document.addEventListener('submit',e=>{if(e.target.id==='ciform'){e.preventDefault();const f=e.target;let ok=true;$$('input[required]',f).forEach(i=>{const v=i.value.trim().length>1;i.closest('label').classList.toggle('bad',!v);if(!v)ok=false});if(!ok)return;
 user={name:f.name.value.trim(),id:f.ident.value.trim()};store.set('six-user',user);syncUser();toast(`${ic('check')}<span>Checked in as <b>${user.name}</b>. Welcome to the suite.</span>`);location.hash=cart.length?'#checkout':'#account'}},true);


/* ================= MARKETPLACE STORE (AJIO Luxe / Myntra style) ================= */
function mCard(p){const b=brById(p.b);return `<article class="mc" data-id="${p.id}">
 <div class="mcw"><a class="mci${p.sample?' smp':''}" href="${LINK(p)}"><img src="${TH(p)}" alt="${p.n}" loading="lazy" draggable="false">${p.sample?'<span class="mtag">Image coming soon</span>':p.ed?`<span class="mtag">Edition of ${p.ed}</span>`:''}${SPIN(p)?`<span class="m360">${ic('rotate')}360°</span>`:''}</a>
 <button class="wl" aria-label="Add to wishlist">${ic('heart')}</button>
 <button class="mqa" data-add="${p.id}">${ic('bag')}Add to bag</button></div>
 <a class="mcd" href="${LINK(p)}"><b class="mbr">${BRN(b)}</b><span class="mnm">${p.n}</span><span class="mpr">${inr(p.p)}${p.b==='ql'?'<em>+10 TB vault</em>':''}</span></a></article>`}
function rail(title,lbl,ids,more){return `<section class="st-sec"><div class="wrap"><div class="st-h"><div><small class="lbl">${lbl}</small><h2>${title}</h2></div><div class="rnav"><button data-rail="-1" aria-label="Previous">${ic('arrow')}</button><button data-rail="1" aria-label="Next">${ic('arrow')}</button>${more?`<a class="more" href="${more}">View all ${ic('arrow')}</a>`:''}</div></div>
 <div class="rail">${ids.map(byId).filter(Boolean).map(mCard).join('')}</div></div></section>`}
function storeHome(){const ql=BR[0];
 const slides=[
  {k:'spectrum',cls:'s1',kick:'Quiet Lux · Collection 02',t:'Spectrum',d:'19 hoodies and heavyweight tees, sprayed in the colours of the Q tag. Each an edition of 199.',cta:'Shop Spectrum',href:'#store?k=spectrum',imgs:['fuchsia','cobalt','lime']},
  {k:'gta',cls:'s2',kick:'Quiet Lux · Collection 01',t:'GTA 6 Exclusive',d:'Five numbered pieces drawn from neon nights and sunset boulevards. Strictly limited.',cta:'Shop the edition',href:'#store?k=gta',imgs:['neon','palm','sunset']},
  {k:'houses',cls:'s3',kick:'New on QLUX',t:'Five more houses',d:'Five more labels are joining the store. Same check-in, same bag, one checkout.',cta:'Meet the brands',href:'#store-brands',imgs:[]}];
 return `<section class="hb" id="hb"><div class="hbs">${slides.map((s,i)=>`<div class="hbi ${s.cls}${i?'':' on'}" data-k="${i}"><div class="wrap hbg"><div class="hbt"><small>${s.kick}</small><h1>${s.t}</h1><p>${s.d}</p><a class="btn ${i===2?'red':'light'} big" href="${s.href}">${s.cta} ${ic('arrow')}</a></div>
  <div class="hba">${s.imgs.length?s.imgs.map((k,j)=>`<img class="hbc c${j}" src="${CUT(k)}" alt="">`).join(''):`<div class="hbbars">${BR.slice(1).map(b=>`<a href="#brand-${b.id}" style="--bb:${b.c.bg};--ba:${b.c.a};--bf:'${b.font}'"><b>${b.no}</b><span>${b.n}</span></a>`).join('')}</div>`}</div></div></div>`).join('')}</div>
  <div class="hbd">${slides.map((s,i)=>`<button data-hb="${i}" class="${i?'':'on'}" aria-label="Slide ${i+1}"><i></i></button>`).join('')}</div></section>
 <section class="st-sec" id="brands"><div class="wrap"><div class="st-h"><div><small class="lbl">Six labels, one store</small><h2>Shop by brand</h2></div></div>
  <div class="brow">${BR.map(b=>`<a class="bt${b.live?' live':''}" href="#brand-${b.id}" style="--bb:${b.c.bg};--bf:${b.c.fg};--ba:${b.c.a};--bfont:'${b.font}'">${b.live?`<img src="${CUT('cobalt')}" alt=""><span class="bt-n pxw">QUIET LUX</span>`:`<span class="bt-num">${b.no}</span><span class="bt-n">${b.n}</span>`}<small>${b.live?P.filter(p=>p.b==='ql').length+' pieces':'Opening soon'}</small></a>`).join('')}</div></div></section>
 <section class="st-sec"><div class="wrap"><div class="st-h"><div><small class="lbl">Shop by category</small><h2>What are you looking for?</h2></div></div>
  <div class="ctl">${[['hoodies','Hoodies',TH(byId('cobalt'))],['tees','Tees',TH(byId('crimson'))],['bags','Bags',TH(byId('b3-2'))],['accessories','Accessories',TH(byId('b4-4'))]].map(([c,l,img])=>`<a href="#store?c=${c}"><img src="${img}" alt="" loading="lazy"><span><b>${l}</b><small>${P.filter(p=>p.c===c).length} pieces ${ic('arrow')}</small></span></a>`).join('')}</div></div></section>
 ${rail('Trending across the store','Every brand, one bag',MIX.slice(0,12),'#store')}
 <section class="st-sec"><div class="wrap"><div class="spot"><a class="spot-b" href="#brand-ql"><small>Brand spotlight</small><b class="pxw">QUIET LUX</b><p>Numbered streetwear with a private 10 TB vault sewn into every tag.</p><span class="btn light">Visit the brand store ${ic('arrow')}</span><img src="${CUT('ultra')}" alt=""></a>
  <div class="spot-g">${['ribbon','wave','melt','onyx'].map(byId).map(mCard).join('')}</div></div></div></section>
 <section class="st-sec"><div class="wrap"><div class="st-h"><div><small class="lbl">Just landed</small><h2>New in</h2></div><a class="more" href="#store?s=new">Shop new in ${ic('arrow')}</a></div>
  <div class="mgrid">${MIX.slice(8,20).map(byId).map(mCard).join('')}</div></div></section>
 <section class="su-circle"><div class="wrap"><div class="su-cin"><small class="su-k light">Q Circle</small><h2>First in line,<br>for every brand.</h2><p>Members get 48-hour early access to new editions across the whole store, plus a personal concierge on WhatsApp.</p><a class="btn light" href="#circle">Join Q Circle ${ic('arrow')}</a></div><div class="su-cq">${qrSVG(77)}</div></div></section>
 <section class="su-trust"><div class="wrap">${[['users','One check-in','One account for every brand'],['bag','One bag, one checkout','Mix brands, pay once'],['truck','White-glove delivery','Insured, pan-India'],['repeat','Easy exchanges','Doorstep pickup']].map(([i,t,d])=>`<div>${ic(i)}<b>${t}</b><small>${d}</small></div>`).join('')}</div></section>`}
function initStore(){const sl=$$('.hbi'),ds=$$('.hbd button');let k=0,t;const go=i=>{k=(i+sl.length)%sl.length;sl.forEach((s,j)=>s.classList.toggle('on',j===k));ds.forEach((d,j)=>d.classList.toggle('on',j===k))};
 const auto=()=>{clearInterval(t);t=setInterval(()=>{if(!document.body.contains(sl[0]))return clearInterval(t);go(k+1)},5500)};auto();
 ds.forEach(d=>d.onclick=()=>{go(+d.dataset.hb);auto()})}

/* listing */
function parseQ(h){const q={b:[],c:[],k:'',pr:[],s:''};const qs=(h.split('?')[1]||'');qs.split('&').forEach(kv=>{const [k,v]=kv.split('=');if(!v)return;if(k==='b'||k==='c'||k==='pr')q[k]=v.split(',');else q[k]=decodeURIComponent(v)});return q}
function filtered(q){let l=P.filter(p=>(!q.b.length||q.b.includes(p.b))&&(!q.c.length||q.c.includes(p.c))&&(!q.k||p.coll===q.k)&&(!q.pr.length||PRB.some(([id,,f])=>q.pr.includes(id)&&f(p))));
 if(q.s==='lh')l=[...l].sort((a,b)=>a.p-b.p);else if(q.s==='hl')l=[...l].sort((a,b)=>b.p-a.p);else if(q.s==='new')l=[...l].reverse();else{const o=MIX;l=[...l].sort((a,b)=>{const x=o.indexOf(a.id),y=o.indexOf(b.id);return (x<0?99:x)-(y<0?99:y)})}
 return l}
function listView(h,lock){const q=parseQ(h);if(lock)q.b=[lock];const title=lock?BRN(brById(lock)):q.k?COLL[q.k].n:q.c.length===1?LCAT[q.c[0]]:q.s==='new'?'New in':'All products';
 const box=(name,val,label,n,on)=>`<label class="fck"><input type="checkbox" name="${name}" value="${val}"${on?' checked':''}><i></i><span>${label}</span><small>${n}</small></label>`;
 const base=P.filter(p=>!lock||p.b===lock);
 return `<section class="lv"><div class="wrap"><nav class="crumb"><a href="#suite">Home</a><span>/</span>${lock?`<a href="#store">Brands</a><span>/</span>`:''}<b>${title}</b></nav>
 <div class="lvh"><h1>${title}</h1><span id="lvc"></span></div>
 <div class="lvg"><aside class="flt" id="flt" data-lock="${lock||''}"><div class="flh"><b>Filters</b><button type="button" data-clear>Clear all</button></div>
  ${lock?'':`<fieldset><legend>Brand</legend>${BR.map(b=>box('b',b.id,BRN(b),P.filter(p=>p.b===b.id).length,q.b.includes(b.id))).join('')}</fieldset>`}
  <fieldset><legend>Category</legend>${Object.entries(LCAT).filter(([c])=>base.some(p=>p.c===c)).map(([c,l])=>box('c',c,l,base.filter(p=>p.c===c).length,q.c.includes(c))).join('')}</fieldset>
  ${(!lock||lock==='ql')?`<fieldset><legend>Collection</legend>${Object.entries(COLL).map(([k,v])=>`<label class="fck"><input type="radio" name="k" value="${k}"${q.k===k?' checked':''}><i class="r"></i><span>${v.sh}</span><small>${P.filter(p=>p.coll===k).length}</small></label>`).join('')}<label class="fck"><input type="radio" name="k" value=""${q.k?'':' checked'}><i class="r"></i><span>Any</span></label></fieldset>`:''}
  <fieldset><legend>Price</legend>${PRB.map(([id,l,f])=>box('pr',id,l,base.filter(f).length,q.pr.includes(id))).join('')}</fieldset>
  <button type="button" class="btn red full fdone" data-close-flt>Show results</button></aside>
 <div><div class="lvbar"><button type="button" class="fbtn" data-open-flt>${ic('repeat')}Filters</button><div class="chips2" id="achips"></div><label class="srt">Sort by<select id="lsort"><option value="">Recommended</option><option value="new"${q.s==='new'?' selected':''}>What's new</option><option value="lh"${q.s==='lh'?' selected':''}>Price: low to high</option><option value="hl"${q.s==='hl'?' selected':''}>Price: high to low</option></select></label></div>
 <div class="mgrid g4" id="mgrid"></div></div></div></div></section>`}
function readQ(){const f=$('#flt');const q={b:[],c:[],k:'',pr:[],s:$('#lsort').value};$$('input:checked',f).forEach(i=>{if(i.name==='k')q.k=i.value;else q[i.name].push(i.value)});if(f.dataset.lock)q.b=[f.dataset.lock];return q}
function renderList(push){const q=readQ(),l=filtered(q),f=$('#flt');$('#mgrid').innerHTML=l.length?l.map(mCard).join(''):`<div class="none"><b>No products match</b><button class="btn red" data-clear>Clear filters</button></div>`;
 $('#lvc').textContent=l.length+' product'+(l.length===1?'':'s');
 const ch=[...q.b.filter(()=>!f.dataset.lock).map(b=>['b',b,BRN(brById(b))]),...q.c.map(c=>['c',c,LCAT[c]]),...(q.k?[['k',q.k,COLL[q.k].sh]]:[]),...q.pr.map(x=>['pr',x,PRB.find(r=>r[0]===x)[1]])];
 $('#achips').innerHTML=ch.map(([n,v,l])=>`<button type="button" data-unf="${n}:${v}">${l}${ic('x')}</button>`).join('');
 syncWish();
 if(push){const base=location.hash.split('?')[0];const parts=[];if(!f.dataset.lock&&q.b.length)parts.push('b='+q.b.join(','));if(q.c.length)parts.push('c='+q.c.join(','));if(q.k)parts.push('k='+q.k);if(q.pr.length)parts.push('pr='+q.pr.join(','));if(q.s)parts.push('s='+q.s);history.replaceState(null,'',base+(parts.length?'?'+parts.join('&'):''))}}
function initList(){renderList();const f=$('#flt');f.addEventListener('change',()=>renderList(1));$('#lsort').addEventListener('change',()=>renderList(1))}
function brandStore(id){const b=brById(id);
 const ban=b.live?`<section class="bs-ban ql"><div class="wrap bs-g"><div>${BLOGO(b,'xl')}<small>Brand store · House 01</small><h1 class="pxw">QUIET LUX</h1><p>Numbered, limited-edition hoodies and heavyweight tees. A private 10 TB vault sewn into every tag.</p><div class="bs-cta"><a class="btn light" href="#ql">Enter the 3D flagship ${ic('arrow')}</a><a class="btn ghost-l" href="#the-q">How the Q tag works</a></div></div><div class="bs-img"><img src="${CUT('palm')}" alt=""><img src="${CUT('cobalt')}" alt=""></div></div></section>`
 :`<section class="bs-ban" style="--bb:${b.c.bg};--bf:${b.c.fg};--ba:${b.c.a};--bfont:'${b.font}'"><div class="wrap bs-g"><div>${BLOGO(b,'xl')}<small>Brand store · House ${b.no} · Opening soon</small><h1>${b.n}</h1><p>Name, story and products to be confirmed by the client. Shown with placeholder products and a preview palette, so you can see how a brand store sits inside QLUX.</p><div class="bs-cta"><button class="btn bs-b" data-go="bs-wait">Join the waitlist</button></div></div><div class="bs-num">${b.no}</div></div></section>`;
 return ban+listView('store',id)+(b.live?'':`<section class="wrap" id="bs-wait"><div class="nlc"><div><small class="lbl">Waitlist</small><h2>Be first when ${b.n} opens.</h2><p>Q Circle members get 48 hours' early access.</p></div><form class="nlf" id="nl"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn red">Notify me</button></form><div class="nlok">${ic('check')}You're on the list.</div></div></section>`)}
function pdpExtra(p){const b=brById(p.b);return rail('You may also like','Across the store',MIX.filter(x=>x!==p.id&&byId(x)?.b!==p.b).slice(0,10),'#store')}

document.addEventListener('click',e=>{
 const r=e.target.closest('[data-rail]');if(r){const rl=r.closest('.st-sec').querySelector('.rail');rl.scrollBy({left:+r.dataset.rail*rl.clientWidth*.8,behavior:'smooth'});return}
 const u=e.target.closest('[data-unf]');if(u){const [n,v]=u.dataset.unf.split(':');const i=$(`#flt input[name="${n}"][value="${v}"]`);if(i){i.checked=false;if(n==='k')$('#flt input[name="k"][value=""]').checked=true}renderList(1);return}
 if(e.target.closest('[data-clear]')&&$('#flt')){$$('#flt input').forEach(i=>i.checked=i.name==='k'&&i.value==='');renderList(1);return}
 if(e.target.closest('[data-open-flt]')){$('#flt').classList.add('open');document.body.classList.add('lock');return}
 if(e.target.closest('[data-close-flt]')){$('#flt').classList.remove('open');document.body.classList.remove('lock');return}});

$('#hsearch').onclick=()=>{openP('#search');srch($('#sq').value)};
}
