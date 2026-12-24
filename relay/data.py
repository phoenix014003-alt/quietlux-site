import pickle,json,numpy as np,cv2,math
from shapely.geometry import LineString,Point,Polygon,MultiPolygon
from shapely.ops import unary_union
S,U,C=pickle.load(open('geo.pkl','rb'));rd=pickle.load(open('rd.pkl','rb'))
X0,X1,Y0,Y1=67.7,97.8,6.2,37.5
my=lambda la:math.degrees(math.log(math.tan(math.pi/4+math.radians(la)/2)))
MW=X1-X0;m0,m1=my(Y0),my(Y1);MH=m1-m0
# height map
h=np.load('elev.npy');px=lambda lo:((lo+180)/360*64-44)*128;py=lambda m:((1-m/180)/2*64-24)*128
W=512;H=int(round(W*MH/MW));u=np.linspace(X0,X1,W);v=np.linspace(m1,m0,H)
mx=np.array([[px(a) for a in u]]*H,np.float32);myy=np.array([[py(b)]*W for b in v],np.float32)
hh=cv2.remap(cv2.GaussianBlur(h.astype(np.float32),(0,0),.7),mx,myy,cv2.INTER_LINEAR);e=np.sqrt(np.clip(hh/7600,0,1))*255
cv2.imwrite('../site/d/h.png',np.round(e).astype(np.uint8),[cv2.IMWRITE_PNG_COMPRESSION,9]);print('grid',W,H)
q=lambda lo,la:(int(round((lo-X0)/MW*20000)),int(round((m1-my(la))/MW*20000)))
def pack(pts):
    o=[];p=(0,0)
    for a in pts:
        b=q(*a[:2])
        if o and b==p:continue
        o+=[b[0]-p[0],b[1]-p[1]];p=b
    return o
def polys(g,t,mn):
    g=g.simplify(t);r=[]
    for p in getattr(g,'geoms',[g]):
        if p.geom_type!='Polygon' or p.area<mn:continue
        r.append(pack(p.exterior.coords))
    return r
land=polys(U,.012,.004);names=sorted(S)
b=unary_union([s.boundary for s in S.values()]).simplify(.012);edge=U.boundary.buffer(.03);inn=b.difference(edge);st=[pack(l.coords) for l in getattr(inn,'geoms',[inn]) if l.length>.05]
# road graph
G=U.buffer(.03);L=[]
for t,s,l in rd:
    x=LineString([p[:2] for p in l]).intersection(G)
    for g in getattr(x,'geoms',[x]):
        if g.geom_type=='LineString' and g.length>.01:L.append((3 if t=='Major Highway' else 2 if t=='Road' else 1,g))
uu=unary_union([g for _,g in L]);seg=list(uu.geoms);import shapely
tree=shapely.STRtree([g for _,g in L]);E=[]
for g in seg:
    m=g.interpolate(.5,normalized=True);c=[L[i][0] for i in tree.query(m.buffer(.002)) if L[i][1].distance(m)<.001];E.append((max(c) if c else 1,g))
N=[];nid={}
def node(p):
    for i,n in enumerate(N):
        if abs(n[0]-p[0])<.035 and abs(n[1]-p[1])<.035:return i
    N.append(p);return len(N)-1
ed=[]
for c,g in E:
    a,b2=node(g.coords[0]),node(g.coords[-1])
    if a==b2:continue
    k=[N[a]]+list(g.simplify(.006).coords)[1:-1]+[N[b2]];ed.append([a,b2,c,k])
# components
par=list(range(len(N)))
def f(i):
    while par[i]!=i:i=par[i]
    return i
for a,b2,*_ in ed:par[f(a)]=f(b2)
def comps():
    d={}
    for i in range(len(N)):d.setdefault(f(i),[]).append(i)
    return sorted(d.values(),key=len,reverse=True)
cs=comps();print('nodes',len(N),'edges',len(ed),'comps',[len(c) for c in cs][:12])
A=np.array(N)
while len(cs)>1:
    small=cs[-1];big=[i for c in cs[:-1] for i in c];D=np.hypot(A[small][:,None,0]-A[big][None,:,0],A[small][:,None,1]-A[big][None,:,1]);i,j2=np.unravel_index(D.argmin(),D.shape);a,b2=small[i],big[j2]
    if D.min()>1.2 or not LineString([N[a],N[b2]]).within(G.buffer(.1)):
        ed=[x for x in ed if f(x[0])!=f(small[0])];cs=cs[:-1];continue
    ed.append([a,b2,1,[N[a],N[b2]]]);par[f(a)]=f(b2);cs=comps()
used=sorted({i for x in ed for i in x[:2]});rm={n:i for i,n in enumerate(used)};print('final',len(used),len(ed),sum(len(x[3]) for x in ed))
roads=[[rm[a],rm[b2],c]+pack(k) for a,b2,c,k in ed]
# cities
import geonamescache;gg=geonamescache.GeonamesCache(min_city_population=500);CT=[x for x in gg.get_cities().values() if x['countrycode']=='IN']
ST=shapely.STRtree([S[n] for n in names]);cit=[]
for x in sorted(CT,key=lambda x:-x['population']):
    p=Point(x['longitude'],x['latitude']);i=ST.nearest(p);cit.append([x['name'],i,*q(x['longitude'],x['latitude']),round(x['population']/1000,1)])

import unicodedata,re
na=lambda t:''.join(c for c in unicodedata.normalize('NFD',t) if unicodedata.category(c)!='Mn').strip()
MJ='Delhi,Mumbai,Bengaluru,Kolkata,Chennai,Hyderabad,Pune,Ahmedabad,Gurugram,Noida,Jaipur,Lucknow,Surat,Kochi,Chandigarh,Indore,Bhopal,Nagpur,Patna,Guwahati,Bhubaneswar,Visakhapatnam,Coimbatore,Thiruvananthapuram,Goa,Dehradun,Shimla,Srinagar,Leh,Itanagar,Ranchi,Raipur,Varanasi,Amritsar,Ludhiana,Agra,Kanpur,Vadodara,Nashik,Madurai,Mysuru,Mangaluru,Siliguri,Shillong,Imphal,Aizawl,Kohima,Agartala,Gangtok,Tawang,Port Blair,Jodhpur,Udaipur,Rajkot,Vijayawada,Rohtak,Faridabad,Ghaziabad,Panaji,Jammu,Kargil,Dibrugarh,Silchar,Bikaner,Kota,Jaisalmer,Bhuj,Prayagraj,Gorakhpur,Jamshedpur,Cuttack,Hubballi,Tiruchirappalli,Puducherry,Rameswaram,Kanyakumari'.split(',')
FX={'Visakhapatnam':(83.30,17.72,1),'Goa':(73.83,15.49,None),'Panaji':(73.83,15.49,None),'Gorakhpur':(83.373,26.76,None),'Kochi':(76.27,9.97,None),'Prayagraj':(81.84,25.44,None),'Mysuru':(76.65,12.30,None),'Mangaluru':(74.86,12.87,None),'Hubballi':(75.12,15.36,None),'Kanyakumari':(77.545,8.09,None),'Puducherry':(79.83,11.93,None),'Tawang':(91.86,27.59,None),'Thiruvananthapuram':(76.95,8.51,None),'Tiruchirappalli':(78.69,10.80,None),'Bhuj':(69.67,23.25,None),'Siliguri':(88.43,26.71,None),'Rameswaram':(79.31,9.29,None),'Kargil':(76.13,34.56,None)}
D={};cc=[]
for c in cit:
    n=re.sub(r'\s+',' ',na(c[0]).replace(' City','' if na(c[0]) not in('Salt Lake City',) else ' City'));c=[n]+[int(v) if not isinstance(v,float) else v for v in c[1:]]
    if n in('Rasapudipalem','Kallakurichi','Nowrangapur') or (n=='Gorakhpur'):continue
    k=(n.lower(),c[1])
    if k in D:continue
    D[k]=1;cc.append(c)
top=[]
for m in MJ:
    if m in FX:
        lo,la,_=FX[m];c=[m,int(ST.nearest(Point(lo,la))),*q(lo,la),500]
        cc=[x for x in cc if not(x[0].lower()==m.lower() and x[1]==c[1])]
    else:
        c=next((x for x in cc if x[0].lower()==m.lower()),None)
        if not c:print('missing',m);continue
        cc.remove(c)
    top.append(c)
cc=top+cc;print(len(top),len(cc),[c for c in cc[80:110]])
json.dump({'b':[X0,X1,Y0,Y1],'land':land,'st':st,'names':names,'n':len(used),'roads':[[int(v) for v in r] for r in roads]},open('../site/d/india.json','w'),separators=(',',':'))
t=open('node_modules/pincode-lat-long/pincode.js').read();P=json.loads(t[t.index('{'):t.rindex('}')+1]);out=[];l=0;px_=0;py_=0;bad=0
for k in sorted(P):
    a=P[k];la,lo=float(a['lat']),float(a['long'])
    if not(6<la<37.6 and 67.9<lo<97.7):bad+=1;continue
    x,y=q(lo,la);x=round(x/2);y=round(y/2);n=int(k);out+=[n-l,x-px_,y-py_];l,px_,py_=n,x,y
print('pins',len(out)//3,'bad',bad)
json.dump({'n':len(top),'c':cc},open('../site/d/places.json','w'),separators=(',',':'),ensure_ascii=False);json.dump(out,open('../site/d/pins.json','w'),separators=(',',':'))
