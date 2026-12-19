const cv=document.querySelector('canvas'),c=cv.getContext('2d'),PI=Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b))
const navy='#141f3a',red='#f04626',cream='#fff4d7',gold='#ffbe2b'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let g=c,w,h,d,s,ac,noise,master,last=-100
function surface(w,h){let el=document.createElement('canvas');el.width=w;el.height=h;return el}
const grain=surface(240,240),gc=grain.getContext('2d'),px=gc.createImageData(240,240)
for(let i=0;i<px.data.length;i+=4){px.data.fill(Math.random()*255,i,i+3);px.data[i+3]=255}
gc.putImageData(px,0,0);document.body.style.setProperty('--grain','url('+grain.toDataURL()+')')
function path(str,fill,edge,size=3){
 let shape=new Path2D(str);if(fill){g.fillStyle=fill;g.fill(shape)}if(edge){g.strokeStyle=edge;g.lineWidth=size;g.stroke(shape)}
}
function box(x,y,a,b,k,r=0,line){g.beginPath();g.roundRect(x,y,a,b,r);g.fillStyle=k;g.fill();if(line){g.strokeStyle=line;g.lineWidth=3;g.stroke()}}
function dot(x,y,r,k){g.beginPath();g.arc(x,y,r,0,PI*2);g.fillStyle=k;g.fill()}
function type(t,x,y,size,font,col=navy,align='left',max=430){g.font=size+'px '+font;g.textAlign=align;g.fillStyle=col;g.fillText(t,x,y,max)}
function star(x,y,r,k){g.save();g.translate(x,y);g.scale(r,r);path('M0 -1.25 Q.1 -.1 1 0 Q.1 .1 0 1.25 Q-.1 .1 -1 0 Q-.1 -.1 0 -1.25',k);g.restore()}
function unlock(){
 try{
 if(!ac){ac=new AudioContext();master=ac.createGain();master.gain.value=.025;master.connect(ac.destination)
 noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=noise.getChannelData(0);let x=0,y=0
 for(let j=0;j<a.length;j++){x+=.45*(Math.random()*2-1-x);y+=.09*(x-y);a[j]=x-y}}
 if(ac.state!=='running')ac.resume().catch(()=>{})
 }catch{}
}
function rustle(crease){
 if(!ac||!noise||performance.now()-last<38)return
 last=performance.now()
 for(let j=0;j<(crease?3:1);j++){
 let n=ac.createBufferSource(),vol=ac.createGain(),t=ac.currentTime+j*.017
 n.buffer=noise;n.playbackRate.value=.48+Math.random()*.38;n.connect(vol).connect(master)
 vol.gain.setValueAtTime(0,t);vol.gain.linearRampToValueAtTime(crease?.42:.27,t+(crease?.005:.021));vol.gain.exponentialRampToValueAtTime(.0001,t+.116)
 n.start(t,Math.random()*.65,.16)
 }
}
const green='#24785f',mint='#a7d6a3',blue='#1c439e',white='#fffcec',brick='#cb4831',roof='#274270'
const cover=surface(900,1590),land=surface(2700,1590)
function paint(){
 g=cover.getContext('2d');g.scale(3,3)
 box(0,0,300,530,cream);box(10,0,2,530,'#cfb897')
 type('SNAGGBOARD',28,36,15,'mono',blue);type('Nº 18',273,36,15,'mono',blue,'right');box(28,48,245,2,blue)
 type('CAMPUS',150,125,78,'block',blue,'center',250);type('MAP',149,224,111,'block',red,'center',213)
 dot(150,342,105,gold)
 for(let x of [57,194])path('M'+x+' 272q10 -2 14 6q5 -13 17 -11',null,blue,3)
 for(let i=0;i<4;i++)box(18,363+i*14,262,2,cream)
 path('M23 425Q45 376 146 393Q249 378 280 433H23',green)
 for(let i of [44,68,225,254]){
 dot(i,380,21,green);box(i-2,373,4,49,navy);path('M'+i+' 391l-10 -10',null,navy,3)
 }
 box(80,345,140,68,brick);box(120,298,60,80,cream)
 path('M113 300L150 262L187 300ZM66 351L81 332H218L234 351',blue)
 box(149,240,2,27,navy);path('M151 240l30 6-30 8',red)
 dot(150,319,15,blue);dot(150,319,12,white);path('M150 310V319L158 323',null,blue,2)
 for(let x=88;x<220;x+=21)for(let y of [359,384])box(x,y,9,16,cream,1)
 box(116,352,68,65,navy)
 for(let x of [115,132,162,179])box(x,359,7,55,white)
 path('M101 359L150 331L199 359Z',cream);path('M116 355L150 337L184 355Z',blue)
 for(let i=0;i<4;i++)box(107-i*5,412+i*5,86+i*10,4,cream)
 box(25,433,250,2,blue);type('Jackson State',150,474,37,'pen',blue,'center');type('UNIVERSITY   •   JACKSON, MS',150,507,14,'mono',blue,'center')
 g=land.getContext('2d');g.scale(3,3);box(0,0,900,530,cream);box(14,14,872,502,mint)
 for(let i=0;i<4200;i++)dot(19+Math.random()*862,19+Math.random()*492,Math.random()*2,'#316c442e')
 g.save();g.beginPath();g.rect(12,12,876,506);g.clip()
 g.transform(.71,0,0,.86,-21,-129)
 box(40,160,1195,580,'#d9e3bf')
 path('M43 425L137 389L193 230L279 180H678V324H849V432H1207L1151 573L1007 730H683V590H38Z','#91bd80')
 for(let i=0;i<5000;i++)dot(49+rand()*1170,174+rand()*548,rand()*1.4,'#31534424')
 for(let [x,y,a,b] of [[266,193,55,34],[279,304,45,61],[450,225,43,97],[504,225,18,85],[688,325,63,40],[608,348,67,25],[154,434,48,120],[389,454,32,47],[341,516,24,51],[374,550,133,23],[270,544,46,26],[761,492,56,55],[711,532,44,41],[691,586,45,48],[881,630,36,32],[963,658,39,38]]){
 box(x,y,a,b,'#b2b9af',3);for(let i=5;i<a-3;i+=6)for(let j=3;j<b-8;j+=19)box(x+i,y+j,1,10,'#fff7ddcc')
 }
 let lanes='M39 410Q132 406 150 333L179 243Q206 175 282 175H744Q774 175 803 190L910 235Q924 241 956 241H1240M335 175V425M38 426H328M680 427H1203L1240 402M683 175L677 739M1210 425L1162 557L1004 741M825 580L1046 682M39 580L675 590M128 424V550Q128 579 161 579M331 428L330 582M341 216H680M501 215V337H678M165 584L133 704H36M682 582H767Q828 582 828 529V427M951 241V428M684 222H832V329H952M683 275H830M759 223V327M952 340H1211M1038 243V426M1127 246V382M1201 244V423M952 383H1201M856 329V425M687 372H845M1033 427V675'
 path(lanes,null,cream,12);path(lanes,null,'#8a9697',7)
 for(let [x,y,r] of [[335,175,19],[126,395,19],[681,175,15],[335,425,15],[948,241,13]]){dot(x,y,r,cream);dot(x,y,r-3,'#8a9697');dot(x,y,r-7,green)}
 path('M205 426V569H325M267 500H333M284 432H317V567M259 508L319 452M383 431V506H675M508 427V574M533 429V569M641 429V576M389 341H598M435 425V346M480 425V347M608 345V425M556 416V368M674 541H788M701 430V530M723 427V511M265 329V419M285 303H330M604 417V355M750 429V493M449 454V570M536 503L599 437M537 436L599 504M526 472H668M570 429V511M339 515H441',null,cream,5)
 box(355,417,325,17,'#f3d4a0',4);dot(624,486,12,white);dot(624,486,8,'#6cb0b5')
 box(850,524,72,56,green)
 for(let x of [854,876,898])for(let y of [527,552]){box(x,y,19,23,'#518bc1');box(x,y+11,19,1,white);path('M'+x+' '+y+'h19v23h-19Z',null,white,.6)}
 function field(x,y,a,b){
 box(x,y,a,b,green);box(x+5,y+5,a-10,b-10,'#5a9c5d',0,cream)
 for(let i=1;i<10;i++)box(x+5+(a-10)*i/10,y+5,1,b-10,cream)
 type('JSU',x+a/2,y+b/2+7,15,'block',white,'center')
 }
 field(1039,441,86,88);field(1039,534,86,54)
 g.save();g.translate(862,688);g.rotate(.76);box(-58,-30,116,60,brick,24);field(-50,-23,100,46);g.restore()
 for(let [x,y,k,ang] of [[979,485,1,-.9],[992,602,.64,.1]]){
 g.save();g.translate(x,y);g.rotate(ang);g.scale(k,k)
 g.beginPath();g.moveTo(0,41);g.arc(0,41,78,-PI*.69,-PI*.31);g.closePath();g.fillStyle=green;g.fill();g.strokeStyle=brick;g.lineWidth=5;g.stroke()
 g.translate(0,19);g.rotate(PI/4);box(-15,-15,30,30,'#d9a272');box(-10,-10,20,20,mint);g.restore()
 }
 function label(str,x,y,ang=0,n=12){g.save();g.translate(x,y);g.rotate(ang);g.font=n+'px mono';let wid=g.measureText(str).width+12;box(-wid/2,-n*.78,wid,n+6,cream,3);type(str,0,n*.38,n,'mono',navy,'center');g.restore()}
 label('DR. ROBERT SMITH PARKWAY',1100,241);label('PRENTISS ST',335,266,-1.57);label('J.R. LYNCH ST',1077,427);label('GIBBS-GREEN PLAZA',472,426);label('DALTON ST',677,646,-1.57);label('UNIVERSITY BLVD',1100,624,-.83);label('JACKSON  /  MS',293,702)
 path('M1193 603L1176 642L1193 633L1210 642Z',blue);type('N',1193,597,18,'mono',navy,'center')
 g.restore()
 for(let x of [300,600]){
 let q=g.createLinearGradient(x-30,0,x+22,0);q.addColorStop(0,'#0000');q.addColorStop(.55,'#36261638');q.addColorStop(.6,'#fff8');q.addColorStop(1,'#fff0');box(x-30,0,52,530,q)
 }
 g=c
}
let tilt,rise=0,selected=0,pins=[],t=0,running=false,ready=false
function pt(x,y,z=0){return [x-450-.12*tilt*(y-265),(y-265)*(1-.14*tilt)+(.105*tilt-.055)*(x-450)-.76*tilt*z]}
function poly(a,k){g.beginPath();a.forEach(p=>g.lineTo(...p));g.closePath();g.fillStyle=k;g.fill()}
function sheet(side,angle){
 const x=side<0?300:600,b=side*300*Math.cos(angle),z=300*Math.sin(angle)
 let a=pt(x,0),u=pt(x+b,0,z),v=pt(x,530)
 g.save();g.transform((u[0]-a[0])/300,(u[1]-a[1])/300,(v[0]-a[0])/530,(v[1]-a[1])/530,...a)
 if(angle>PI/2){
 if(side===1){g.translate(300,0);g.scale(-1,1);g.drawImage(cover,0,0,300,530)}
 else{box(0,0,300,530,cream);for(let i=0;i<18;i++)box(15,i*27+25,270,1,'#98a0a7');type('Field notes',150,67,37,'pen',blue,'center')}
 }else{
 if(side===-1){g.translate(300,0);g.scale(-1,1)}
 g.drawImage(land,side<0?0:1800,0,900,1590,0,0,300,530)
 }
 box(0,0,300,530,'rgba(32,26,53,'+.25*Math.sin(angle)+')');g.restore()
}
let lift
function P(x,y,z=0){return pt(.71*x-21,.86*y-129-z*.47*(1-lift),z*lift)}
function face(k,...a){poly(a.map(p=>P(...p)),k)}
function block(x,y,z,w,d,h,f,side,top){
 face(side,[x+w,y,z],[x+w,y-d,z],[x+w,y-d,z+h],[x+w,y,z+h])
 face(f,[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h])
 face(top,[x,y,z+h],[x+w,y,z+h],[x+w,y-d,z+h],[x,y-d,z+h])
}
function tree(x,y,r,i){
 block(x-4,y,0,8,5,r*1.6,'#774333','#492f29',cream)
 let a=P(x,y,r*1.63)
 g.save();g.translate(...a);g.transform(1,.115,.12*(1-lift),.47+.53*lift,0,0)
 let k=[green,'#549846','#f39032','#177563'][i%4]
 dot(0,0,r,k);dot(-r*.24,-r*.22,r*.74,['#39986a','#86b850',gold,'#2d966b'][i%4])
 path('M0 '+r+'V0M0 '+r*.65+'l-'+r*.4+' -'+r*.4,null,'#17393588',2)
 g.restore()
}
function smooth(u){u=clamp(u);return u*u*(3-2*u)}
// Centers in the JSU campus map reference, simplified paper footprints.
const sites=[
[0,'Gibbs-Green Plaza',548,425,0,0,0],[48,'JSU Student Center',649,398,55,37,26,1],[1,'Ayer Hall',536,485,16,26,24,2],[10,'H.T. Sampson Library',579,538,35,37,25,1],[15,'CSET',227,538,15,32,19,1],[47,'School of Engineering',221,351,42,19,26,1],[31,'Lee E. Williams Arena',286,261,56,61,25,3],[7,'Rose E. McCoy Auditorium',295,385,32,31,20,2],[43,'Walter Payton Center',778,631,59,62,25,3],[49,'Tennis Courts',886,550,0,0,0],[39,'College of Business',786,468,42,36,28,1],[28,'F.D. Hall Center of Music',361,473,30,46,23,2],
[50,'Undergraduate Recruitment',574,204,27,12,10],[44,'Transitional Hall Laundry',390,237,20,10,11],[41,'University Health Center',363,320,24,13,13],[42,'Public Safety',661,327,22,16,12],[37,'Transitional Hall',425,254,21,39,24],[45,'Campbell North',457,354,42,12,24],[21,'Dixon Hall',348,359,15,54,25],[35,'ID Center',526,361,20,11,12],[32,'McAllister-Whiteside Hall',391,283,42,17,25],[29,'Heritage Dining Hall',422,386,20,33,18],[20,'Alexander Hall',567,385,44,54,25],[17,'Stewart Hall',389,399,19,25,21],[19,'Reddix Building',511,393,34,26,21],[46,'Campbell South',457,406,42,12,24],[27,'Jacobs Administration Tower',616,450,20,20,37,1],[58,'One University Place',735,410,65,14,22],[52,'COFO Building',931,444,20,12,10],[8,'B.F. Roberts Hall',526,451,19,18,16],[12,'International Programs',214,451,11,19,10],[13,'ROTC',221,476,15,15,10],[9,'E.E. Just Hall',424,479,20,23,18],[14,'Alumni Affairs',214,505,10,12,12],[24,'President’s House',174,455,22,24,15],[11,'Blackburn Language Arts',470,485,49,14,17],[36,'Robinson Building',708,490,22,48,22],[30,'Peoples Science Building',245,494,37,55,24],[3,'Z.T. Hubert',658,521,22,22,13],[5,'Old Industrial Arts',492,527,14,34,14],[51,'Johnson Hall',611,531,20,36,18],[22,'Woodard Building',461,530,22,16,16],[25,'Joseph H. Jackson Building',395,535,46,24,23,1],[38,'Structures Lab',475,546,37,11,12],[16,'Alcohol & Drug Studies',216,560,11,14,10],[18,'Plant Science',181,562,43,10,10],[2,'e-City Center',653,562,23,18,11],[40,'Weight Room',954,575,15,15,12],[4,'Sally Barksdale',618,569,14,13,10],[6,'Jones-Sampson Hall',550,577,66,10,12],[61,'University Pointe',94,647,78,54,25],[34,'Facilities',936,654,25,17,11],[53,'Transportation',961,674,28,14,13],[23,'T.B. Ellis Building',717,678,36,65,20],[33,'T.B. Ellis Annex',745,656,11,38,16]]
const stops=sites.slice(0,12)
function building([id,name,x,y,b,d,h,k=0]){
 let u=x-b/2,v=y+d/2
 let f=['#c35b3f','#e0a561','#b5422a','#f5dcaf'][k],r=k===2?blue:k===1?'#526d83':'#425269'
 block(u,v,0,b,d,h,f,k===3?'#b88d58':'#873e30',r)
 let cols=Math.max(2,Math.floor(b/9)),rows=Math.max(1,Math.floor(h/9))
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
 let a=u+(i+.5)*b/cols,z=3+j*(h-1)/rows,ww=b/cols*.52
 face(k===1?'#224e6e':cream,[a-ww/2,v,z],[a+ww/2,v,z],[a+ww/2,v,z+5],[a-ww/2,v,z+5])
 }
 for(let i=5;i<d-2;i+=9)face('#ffd49f',[u+b,v-i,5],[u+b,v-i-4,5],[u+b,v-i-4,h-4],[u+b,v-i,h-4])
 block(u-1,v+1,h,b+2,d+2,2,white,cream,r)
 if(k===2||k===0){
 face(r,[u-1,v+1,h+2],[u+b+1,v+1,h+2],[u+b-4,y,h+8],[u+4,y,h+8])
 face(navy,[u+b+1,v+1,h+2],[u+b+1,v-d-1,h+2],[u+b-4,y,h+8])
 }else{
 block(x-b*.29,y+d*.24,h+2,b*.58,d*.48,3,roof,navy,k===3?'#91b6bd':'#8196a6')
 }
 if(b>30){
 block(x-6,v+3,0,12,4,9,navy,navy,white)
 block(x-8,v+5,0,16,3,2,cream,cream,white)
 }
 if(k===2){
 for(let i=-9;i<=9;i+=6)block(x+i-1,v+4,1,2,2,h-3,white,cream,cream)
 face(white,[x-15,v+5,h-2],[x+15,v+5,h-2],[x,v+5,h+8])
 }
}
const items=sites.filter(a=>a[4]).map(a=>[a[2],a[3]+a[5]/2,a[4],()=>building(a)])
for(const a of [[47,"",187,376,22,39,24,1],[47,"",255,367,21,70,25,1],[45,"",441,380,12,37,24],[46,"",473,380,12,37,24],[36,"",722,522,55,12,18],[58,"",784,398,40,35,22],[32,"",361,251,23,18,20],[9,"",446,449,64,10,13],[37,"",552,242,53,18,20],[37,"",550,295,48,25,22],[37,"",536,266,13,39,20]])items.push([a[2],a[3]+a[5]/2,a[4],()=>building(a)])
let seed=53
function rand(){return (seed=seed*16807%2147483647)/2147483647}
for(let i=0;i<360;i++){
 let x=151+rand()*686,y=222+rand()*348
 if(sites.some(a=>Math.abs(a[2]-x)<a[4]/2+13&&Math.abs(a[3]-y)<a[5]/2+13)||Math.abs(y-426)<17||Math.abs(x-335)<11||Math.abs(x-680)<13||y<340&&x>440||x<220&&y<340||x>690&&y<379||x<195&&y<400)continue
 let r=4+rand()*3;items.push([x,y,r*2,()=>tree(x,y,r,i%7===2?2:i%2)])
}
items.sort((a,b)=>a[1]-b[1]+.06*(a[0]-b[0]))
function point(a){return pt(a[2]*.71-21,a[3]*.86-129,a[6]+4)}
function scene(){
 g.fillStyle='#19384738'
 for(let [x,y,b] of items){g.beginPath();g.ellipse(...pt(x*.71-21+b*.06,y*.86-129),b*.48,b*.14,.08,0,PI*2);g.fill()}
 for(let [x,y,b,draw] of items){
 lift=smooth((rise-.18*x/1150-.08*y/650)/.75)
 g.globalAlpha=clamp(lift*5);draw()
 }
 g.globalAlpha=1
 pins=[]
 const order=[...stops.keys()].filter(i=>i!==selected).concat(selected)
 for(let i of order){
 let [u,v]=point(stops[i]),r=(i===selected?16:13)*clamp(s*1.32,.65,1)/s; if(s<.78){const k=clamp((.78-s)/.36);u+=([6,7,-6,7,0,-4,0,3,0,0,0,0][i])*k/s;v+=([-8,-4,0,7,0,0,0,2,0,0,0,0][i])*k/s}
 pins[i]=[u,v-r]
 g.save();g.translate(u,v-r);g.scale(r/25,r/25);g.globalAlpha=clamp((rise-.77)*5)
 g.shadowColor='#08193177';g.shadowBlur=4*d;g.shadowOffsetY=2*d
 path('M0 29C-5 21 -24 8 -24 -5A24 24 0 1 1 24 -5C24 8 5 21 0 29',selected===i?red:blue,white,3)
 g.shadowColor='transparent';type(i+1,0,5,26,'block',white,'center');g.restore()
 }
}
let cy,cx,zoomLevel=1,dx=0,dy=0
function fit(){return Math.min(w/990,(h-(h<500?120:208))/514)}
function limit(){
 let k=fit()*zoomLevel
 let mx=Math.max(0,k*485-w/2+20),my=Math.max(0,k*255-(h-(h<500?120:208))/2+20)
 dx=clamp(dx,-mx,mx);dy=clamp(dy,-my,my)
}
function render(){
 let m=smooth(t/.63);tilt=m;rise=clamp((t-.57)/.43)
 let a=PI*(1-smooth((t-.02)/.39)),b=PI*(1-smooth((t-.235)/.36))
 let zoom=smooth(t/.34),focus=smooth((t-.63)/.37)
 s=Math.min(w/393,h*.72/530)*(1-zoom)+zoom*fit()*(1+(zoomLevel-1)*focus)
 cy=h*.465*(1-m)+(h/2-(h<500?10:28))*m+dy*focus;cx=w/2+dx*focus
 g=c;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.translate(cx,cy);g.scale(s,s)
 let p=pt(300,0)
 g.save();g.transform(1,.105*m-.055,-.12*m,1-.14*m,...p);g.shadowColor='#0912368c';g.shadowOffsetY=12*d;g.shadowBlur=22*d
 let left=300*Math.max(0,Math.cos(b)),span=300+left+300*Math.max(0,Math.cos(a));box(-left,5,span,530,'#cba678');g.shadowColor='transparent';box(-left,2,span,530,cream)
 g.drawImage(land,900,0,900,1590,0,0,300,530);g.restore()
 sheet(-1,b);sheet(1,a)
 if(rise>0)scene()
}
const fold=document.querySelector('#fold')
const events=['Yard market','Club fair','History walk','Study jam','Science showcase','Robotics demo','Pep rally','Open mic','Group fitness','Doubles mixer','Pitch night','Jazz rehearsal']
function select(i,recenter=true){
 selected=(i+stops.length)%stops.length
 document.querySelector('small').textContent=String(selected+1).padStart(2,'0')+' / '+events[selected]+' · Sample event'
 document.querySelector('strong').textContent=stops[selected][1]
 if(recenter){let [x,y]=point(stops[selected]);dx=-x*s;dy=-y*s;limit()}
 render()
}
function home(){
 zoomLevel=clamp(Math.max(1.01,Math.min((h-165)/465,w/320)/fit()),1,3.6)
 dx=60*fit()*zoomLevel;dy=20*fit()*zoomLevel;limit()
}
function toggle(){
 if(running||!ready)return
 unlock();running=true;let opening=t===0,start=performance.now(),old=t
 document.body.classList.remove('open');fold.style.visibility='hidden'
 rustle(true)
 function frame(now){
 let u=clamp((now-start)/(reduced.matches?1:opening?1710:1390))
 t=opening?u:1-u
 for(let mark of [.1,.29,.51,.68,.83])if((old-mark)*(t-mark)<=0&&old!==t)rustle(mark===.29||mark===.68)
 old=t;render()
 if(u<1)requestAnimationFrame(frame)
 else{running=false;document.body.classList.toggle('open',opening);fold.textContent=opening?'Fold map ↙':'Tap to unfold ↗';fold.style.visibility='visible'}
 }
 requestAnimationFrame(frame)
}
fold.onclick=toggle
function zoomAt(n,x=w/2,y=h/2-28){
 let q=clamp(n,1,6)/zoomLevel
 dx+=(x-cx)*(1-q);dy+=(y-cy)*(1-q);zoomLevel*=q;limit();render()
}
document.querySelectorAll('nav button').forEach((el,i)=>el.onclick=()=>{if(i===1){dx=dy=0;zoomLevel=1;render()}else zoomAt(zoomLevel*(i===2?1.4:1/1.4))})
document.querySelectorAll('article button').forEach((el,i)=>el.onclick=()=>{unlock();rustle(false);select(selected+(i?1:-1))})
cv.onwheel=e=>{if(t===1){e.preventDefault();zoomAt(zoomLevel*Math.exp(-e.deltaY*.002),e.clientX,e.clientY)}}
const pointers=new Map()
let moved=false,travel=0
function gesture(){
 let [[x,y],b]=[...pointers.values()]
 return b?[(x+b[0])/2,(y+b[1])/2,Math.hypot(x-b[0],y-b[1])]:[x,y,0]
}
cv.onpointerdown=e=>{
 if(running)return
 cv.setPointerCapture(e.pointerId)
 moved=pointers.size>0;travel=0;pointers.set(e.pointerId,[e.clientX,e.clientY])
}
cv.onpointermove=e=>{
 if(!pointers.has(e.pointerId)||t!==1)return
 let [x,y,k]=gesture();pointers.set(e.pointerId,[e.clientX,e.clientY]);let [a,b,l]=gesture()
 travel+=Math.hypot(a-x,b-y);if(travel>5)moved=true
 dx+=a-x;dy+=b-y
 if(k&&l)zoomAt(zoomLevel*l/k,x,y);else{limit();render()}
}
cv.onpointercancel=cv.onlostpointercapture=e=>pointers.delete(e.pointerId)
cv.onpointerup=e=>{
 if(!pointers.delete(e.pointerId)||running||moved)return
 if(!t)return toggle()
 let best=27,i=-1
 pins.forEach(([x,y],j)=>{let dist=Math.hypot(e.clientX-cx-x*s,e.clientY-cy-y*s);if(dist<best){best=dist;i=j}})
 if(i>=0){unlock();rustle(false);select(i,false)}
}
function resize(){w=innerWidth;h=innerHeight;d=Math.min(2.5,devicePixelRatio);cv.width=w*d;cv.height=h*d;home();render()}
Promise.all(['block','mono','pen'].map(f=>document.fonts.load('26px '+f))).then(()=>{paint();ready=true;resize();select(0,false);onresize=resize})
