// id, name, price, category, species (d/c/b), line, art, where the price was checked
export const P=[
['rc','Royal Canin Maxi Adult, 4 kg',3610,'eat','d','Dry food for big dogs over 26 kg, from 15 months.','kibble','Supertails'],
['bis','Bone biscuits, 500 g',349,'eat','d','Crunchy, oven baked, and gone in a minute.','biscuit',''],
['wk','Whiskas Ocean Fish, 1.2 kg',499,'eat','c','Dry food for adult cats, from one year.','whiskas','Supertails'],
['bowl','Steel paw bowl',549,'eat','b','Rubber base, so it stays where you put it.','bowl',''],
['leash','Waterproof leash, 5 ft',799,'walk','d','Wipes clean. Steel clip.','leash','~Nykaa'],
['har','Harness and lead set',1599,'walk','d','Padded H-harness with a matching lead and bag pouch.','harness','~Nykaa'],
['col','Red leather collar',1299,'walk','d','Hand stitched, gold lined, solid buckle.','collar',''],
['kong','KONG Goodie Bone',1899,'play','d','Tough red rubber. Stuff treats in both ends.','kong','Heads Up For Tails'],
['ball','Felt fetch ball, set of 3',399,'play','d','High bounce, easy to spot in grass.','ball',''],
['plush','Striped elephant',499,'play','d','Soft knit with a squeaker inside.','plush',''],
['wand','Wriggly worm wand',299,'play','c','A bell, a worm and a very busy evening.','teaser',''],
['yarn','Wool ball',199,'play','c','Tightly wound. For play while you watch.','yarn',''],
['post','Sisal scratching post',1416,'walk','c','Save the sofa. Heavy base, natural sisal.','post','~Supertails'],
['jute','Braided jute bed',3200,'sleep','d','Hand braided, with a washable cotton cushion.','jute','~bigbasket'],
['donut','Donut bed',1799,'sleep','c','Deep faux fur sides to curl into.','donut',''],
['sher','Sherpa cuddle bed',1999,'sleep','c','High walls, thick base, machine washable.','sherpa',''],
['groom','Grooming at home',1299,'groom','b','Bath, blow-dry, nails, ears and a brush-out.','poodle',''],
['vet','Vet visit at home',699,'groom','b','A calm check-up on your own sofa.','butter','']
].map(([id,n,p,c,s,d,a,src])=>({id,n,p,c,s,d,a,src}));
export const BY=Object.fromEntries(P.map(p=>[p.id,p]));
export const DEPT={
eat:{w:'EAT',bg:'#ffe0b3',fg:'#e9560c',pet:{d:'bull',c:'tabby'},h:'Breakfast is not a joke.',t:'Food the vet would nod at, and biscuits for no reason at all.',hang:{d:['rc','bis','bowl'],c:['wk','bowl']}},
walk:{w:'WALK',bg:'#dfeec0',fg:'#4a2310',pet:{d:'pointer',c:'angora'},h:'He heard you say it.',t:'Leads, harnesses and collars that survive the word “walk”.',hang:{d:['leash','col','har'],c:['post']},cat:{w:'CLIMB',h:'Down is your problem.',t:'For cats who prefer to look at you from above.'}},
play:{w:'PLAY',bg:'#ffd0c2',fg:'#e9560c',pet:{d:'manet',c:'lady'},h:'Throw it. Again. Again.',t:'Toys tested by professionals with a short attention span.',hang:{d:['kong','ball','plush'],c:['wand','yarn']}},
sleep:{w:'SLEEP',bg:'#f3dcc8',fg:'#a24a12',pet:{d:'pug',c:'nap'},h:'Eighteen hours, minimum.',t:'Beds good enough that you might get your own back.',hang:{d:['jute'],c:['donut','sher']}},
groom:{w:'GROOM',bg:'#cfe6ea',fg:'#4a2310',pet:{d:'poodle',c:'butter'},h:'Bath day, at home.',t:'A groomer or a vet comes to your door. No car, no carrier, no drama.',hang:{d:['groom','vet'],c:['groom','vet']}}};
export const room=(k,sp)=>({k,...DEPT[k],...(sp==='c'&&DEPT[k].cat||{})});
export const COATS={cream:['Cream','#ffe9c6','#e9560c'],ginger:['Ginger tabby','#e58a3a','#fff4e2'],golden:['Golden','#d99a45','#4a2310'],spots:['Spotty','#faf3e8','#e9560c'],choc:['Chocolate','#5b3019','#ffb057']};
export const ART=[['The golden terrier','Carl Reichert, 1871'],['Pug Dog in an Armchair','Alfred de Dreux, 1857'],['White Poodle in a Punt','George Stubbs, about 1780'],['Misse, the leaping greyhound','Jean-Baptiste Oudry, 1729'],['On the Way to Market, the hound with our cart','Carl Reichert'],['A King Charles Spaniel','Édouard Manet, about 1866'],['Dog and Cats, the bulldog','Arthur Heyer'],['Cat with Ladybird','Arthur Heyer'],['Young Angora Cat','Arthur Heyer'],['White Cat and Butterflies','Arthur Heyer'],['Cat Nap','Henriëtte Ronner-Knip'],['Lying Cat','Julius Adam, 1905']];
