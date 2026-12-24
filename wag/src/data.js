export const SRV=['groom','vet'];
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
['vet','Vet visit at home',699,'groom','b','A calm check-up on your own sofa.','butter',''],
['pnut','Peanut butter, no xylitol, 340 g',399,'eat','d','Just peanuts. The human kind can hide xylitol, which is toxic to dogs.','peanut',''],
['jerky','Chicken jerky, 70 g',314,'eat','d','One ingredient. He can hear the pack from upstairs.','jerky','~bigbasket'],
['farm','Farmina N&D Prime Chicken, 1.5 kg',1649,'eat','c','Dry food for adult cats with opinions.','farmina','Supertails'],
['drool','Drools Ocean Fish, 4.2 kg',1547,'eat','c','The big everyday bag, for grown-up cats.','pouch','Supertails'],
['rck','Royal Canin Kitten, 2 kg',1999,'eat','c','For small cats with large plans.','kitten','Supertails'],
['salm','Freeze-dried salmon bites',449,'eat','b','Fish, and nothing else. Crumble it over dinner.','salmon',''],
['cera','Stoneware bowl',699,'eat','b','Wide and heavy. Kind to whiskers.','ceramic',''],
['flask','Steel walk flask, 750 ml',899,'walk','d','Cold water for the long way home.','flask',''],
['perch','Two-floor cat tree',2397,'walk','c','Sisal post, plush deck, one dangling pom-pom.','perch','~Supertails'],
['tree','Tall cat tree with a bed',2891,'walk','c','Three levels, all of them higher than you.','tree','~Supertails'],
['rain','Hooded raincoat',520,'wear','d','For July. He will still find the puddle.','raincoat','~Heads Up For Tails'],
['suit','All-weather suit',1799,'wear','d','Four sleeves. Nothing left for you to towel.','suit',''],
['hood','Mustard sweatshirt',999,'wear','d','Press studs down the front, so no wrestling.','hoodie',''],
['jump','Cotton jumper',1049,'wear','d','Soft, plain, and warmer than it looks.','cable',''],
['vars','Striped sleeve tee',899,'wear','d','Made the team. Has never seen a ball.','varsity',''],
['leop','Leopard shirt',799,'wear','d','For the dog who is already the main character.','leopard','~Supertails'],
['band','Red bandana',439,'wear','d','Ties on in two seconds. Works on everyone.','bandana','~Supertails'],
['flor','Floral bandana',349,'wear','d','For weddings, birthdays and Tuesdays.','floral',''],
['bow','Party bow tie',399,'wear','d','Clips to the collar. Comes off before cake.','bow','~Nykaa'],
['cbow','Bow tie collar with bell',299,'wear','c','He did not ask for this. He looks superb.','catbow',''],
['bell','Collar with a pink bell',249,'wear','c','Now you will hear the ambush coming.','bell',''],
['rope','Knotted rope ball',99,'play','d','Tug one end. Good luck with the other.','ropeball','~Supertails'],
['duck','Squeaky duck',275,'play','d','You will hide it by Thursday.','duck','~Supertails'],
['disc','Flying disc',219,'play','d','For parks, beaches and show-offs.','discs','~Supertails'],
['bear','Plush bear',270,'play','d','To cuddle or to gut. His choice.','bear','~Supertails'],
['feat','Feather wand',299,'play','c','Hold one end. Lose the other.','feather',''],
['rain2','Rainbow tail teaser',249,'play','c','Long, fluffy, and never quite caught.','rainbow',''],
['box','The box it came in',0,'play','c','She will like this more than anything else here.','box',''],
['nest','Canvas bolster bed',3999,'sleep','d','Four soft walls and somewhere to rest a chin.','nest','~Heads Up For Tails'],
['card','Cardboard lounger',1499,'sleep','c','Bed, scratcher and throne in one bowl.','ropebed',''],
['sea','Seagrass basket',2199,'sleep','c','Handwoven, with handles for moving the monarch.','seagrass',''],
['blan','Knitted blanket',1199,'sleep','b','Leave it on the sofa. They will find it.','blanket',''],
['oat','Oatmeal shampoo, 710 ml',643,'groom','d','For itchy skin and one dramatic bath.','oat','~Supertails'],
['soap','Neem and tulsi soap',249,'groom','d','A gentle bar for muddy evenings.','soap',''],
['brush','Wooden pin brush',549,'groom','b','Rounded pins. Ten minutes a day saves the sofa.','brush',''],
['towel','Quick-dry towel',499,'groom','b','So he dries here, and not on your bed.','towel','']
].map(([id,n,p,c,s,d,a,src])=>({id,n,p,c,s,d,a,src}));
export const BY=Object.fromEntries(P.map(p=>[p.id,p]));
export const DEPT={
eat:{w:'EAT',bg:'#ffe0b3',fg:'#e9560c',pet:{d:'bull',c:'tabby'},h:'Breakfast is not a joke.',t:'Food the vet would nod at, and biscuits for no reason at all.',hang:{d:['rc','bis','bowl'],c:['wk','bowl']}},
walk:{w:'WALK',bg:'#dfeec0',fg:'#4a2310',pet:{d:'pointer',c:'angora'},h:'He heard you say it.',t:'Leads, harnesses and collars that survive the word “walk”.',hang:{d:['leash','col','har'],c:['post']},cat:{w:'CLIMB',h:'Down is your problem.',t:'For cats who prefer to look at you from above.'}},
play:{w:'PLAY',bg:'#ffd0c2',fg:'#e9560c',pet:{d:'manet',c:'lady'},h:'Throw it. Again. Again.',t:'Toys tested by professionals with a short attention span.',hang:{d:['kong','ball','plush'],c:['wand','yarn']}},
sleep:{w:'SLEEP',bg:'#f3dcc8',fg:'#a24a12',pet:{d:'pug',c:'nap'},h:'Eighteen hours, minimum.',t:'Beds good enough that you might get your own back.',hang:{d:['jute'],c:['donut','sher']}},
groom:{w:'GROOM',bg:'#cfe6ea',fg:'#4a2310',pet:{d:'poodle',c:'butter'},h:'Bath day, at home.',t:'A groomer or a vet comes to your door. No car, no carrier, no drama.',hang:{d:['groom','vet'],c:['groom','vet']}}};
export const WEAR={w:'WEAR',bg:'#ffe48f',fg:'#a24a12',pet:{d:'manet',c:'lady'},h:'Dressed for the lift.',t:'Raincoats for July, jumpers for January, bow ties for weddings.'};
export const ROOMS=['eat','walk','wear','play','sleep','groom'];
export const room=(k,sp)=>{const d=k==='wear'?WEAR:DEPT[k];return{k,...d,...(sp==='c'&&d.cat||{})}};
export const FEAT={eat:['farm','rc'],walk:['har','tree'],wear:['rain','cbow'],play:['rope','box'],sleep:['nest','sea'],groom:['groom']};
export const WORDS={eat:'food treat snack kibble dinner bowl',walk:'lead leash collar harness outdoor climb scratch tree tower water bottle',wear:'clothes clothing jacket coat sweater hoodie dress outfit winter rain',play:'toy fetch chew tug game',sleep:'bed basket cushion nap blanket',groom:'bath wash clean hair fur shampoo doctor'};
export const COATS={cream:['Cream','#ffe9c6','#e9560c'],ginger:['Ginger tabby','#e58a3a','#fff4e2'],golden:['Golden','#d99a45','#4a2310'],spots:['Spotty','#faf3e8','#e9560c'],choc:['Chocolate','#5b3019','#ffb057']};
export const ART=[['The golden terrier','Carl Reichert, 1871'],['Pug Dog in an Armchair','Alfred de Dreux, 1857'],['White Poodle in a Punt','George Stubbs, about 1780'],['Misse, the leaping greyhound','Jean-Baptiste Oudry, 1729'],['On the Way to Market, the hound with our cart','Carl Reichert'],['A King Charles Spaniel','Édouard Manet, about 1866'],['Dog and Cats, the bulldog','Arthur Heyer'],['Cat with Ladybird','Arthur Heyer'],['Young Angora Cat','Arthur Heyer'],['White Cat and Butterflies','Arthur Heyer'],['Cat Nap','Henriëtte Ronner-Knip'],['Lying Cat','Julius Adam, 1905']];
