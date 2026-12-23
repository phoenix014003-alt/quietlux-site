const S='spectrum',G='gta';
export const P=[
['palm','Velvet Palm Hoodie','hoodie',11111,111,G,'Aubergine','#5d2f6d','A tonal palm boulevard printed from hood to hem on 240 GSM brushed fleece.',1],
['neon','Neon Bay Hoodie','hoodie',9999,222,G,'Midnight','#c2268f','A night skyline in magenta and violet that wraps from chest to sleeves.',1],
['lagoon','Lagoon Hour Hoodie','hoodie',8888,222,G,'Lagoon','#6fd3c7','A turquoise sky melting into a coral sunset over the bay.',1],
['sunset','Sunset Strip Hoodie','hoodie',8888,222,G,'Coral','#f0a48d','Golden-hour palms and a glassy shoreline in peach and coral.',1],
['tee','Shoreline Box Tee','tee',5555,333,G,'Ivory','#efe6d6','A boxy tee with a seafront panorama and a mock collar. 240 GSM combed cotton.',0],
['crimson','Crimson Flare Tee','tee',6666,199,S,'Crimson','#c22b2e','An orange-to-violet flare sprayed across the front.',1],
['coral','Coral Aurora Tee','tee',5555,199,S,'Coral','#e8796b','A lime and sky-blue aurora running down the back.',0],
['tangerine','Tangerine Bloom Hoodie','hoodie',8888,199,S,'Tangerine','#ec7a2a','A magenta and violet bloom across the front.',0],
['saffron','Saffron Glow Tee','tee',5555,199,S,'Saffron','#e5c046','A coral-to-magenta glow down the front.',0],
['lime','Lime Prism Hoodie','hoodie',9999,199,S,'Lime','#a6c943','A blue-to-magenta haze sprayed across the chest.',0],
['jade','Jade Haze Tee','tee',5555,199,S,'Jade','#3fae6a','A violet and cyan haze across the chest.',0],
['sage','Sage Drift Tee','tee',6666,199,S,'Sage','#8fa58a','A violet-to-aqua drift printed across the chest.',0],
['teal','Teal Dusk Hoodie','hoodie',8888,199,S,'Teal','#1f9aa0','A coral-to-violet dusk band across the chest.',0],
['wave','Navy Wave Tee','tee',6666,199,S,'Navy','#2a3c78','One spectrum wave, shoulder to shoulder.',0],
['cobalt','Cobalt Prism Hoodie','hoodie',9999,199,S,'Cobalt','#2a49b8','A magenta-to-lime prism sprayed across the front.',1],
['ultra','Ultraviolet Hoodie','hoodie',8888,199,S,'Ultraviolet','#5b2bb5','A lime and cyan glow rising through the front panel.',0],
['violet','Violet Heat Tee','tee',5555,199,S,'Violet','#8e5fd0','A heat-map wave of orange and pink.',0],
['fuchsia','Fuchsia Glow Hoodie','hoodie',8888,199,S,'Fuchsia','#d8287a','A peach-to-violet glow sweeping across the front.',0],
['melt','Bone Melt Tee','tee',6666,199,S,'Bone','#ece4d3','A liquid sunset melt printed large across the back.',0],
['ribbon','Bone Ribbon Hoodie','hoodie',11111,199,S,'Bone','#e8e1d2','A sculpted ribbon in sunrise tones on the chest.',0],
['vortex','Grey Vortex Hoodie','hoodie',11111,199,S,'Heather grey','#a9a9a9','A hand-blended coral and violet vortex.',0],
['onyx','Onyx Orbit Hoodie','hoodie',11111,199,S,'Washed onyx','#55555a','An iridescent orbit ribbon and planet on the chest.',0],
['noirhood','Noir Spectrum Hoodie','hoodie',11111,199,S,'Black','#2c2c2e','A full-spectrum smoke trail across the chest and sleeve.',0],
['noirtee','Noir Spectrum Tee','tee',7777,199,S,'Washed black','#3a3a3c','A full-spectrum smoke trail across the chest and sleeve.',0]
].map(([id,n,t,p,ed,c,col,hex,d,spin])=>({id,n,t,p,ed,c,col,hex,d,spin}));
export const by=Object.fromEntries(P.map(p=>[p.id,p])),COL={gta:'GTA 6 Exclusive',spectrum:'Spectrum'},inr=n=>'₹'+n.toLocaleString('en-IN');
