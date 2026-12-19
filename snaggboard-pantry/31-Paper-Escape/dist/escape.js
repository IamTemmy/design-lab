const $=id=>document.getElementById(id),pi=Math.PI,{sin,cos}=Math,ink='#231e1b',ivory='#fff1d2',rust='#bf4627'
let g,W,H,X,Y,S,D,seed=6,r=()=> (seed=seed*16807%2147483647)/2147483647
function layer(w,h,s=1){let b=document.createElement('canvas');b.width=w*s;b.height=h*s;g=b.getContext('2d');g.scale(s,s);return b}
function path(d,fill,stroke,w=1){let p=typeof d==='string'?new Path2D(d):d;if(fill){g.fillStyle=fill;g.fill(p)}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}}
function oval(x,y,w,h,c,t=0){g.beginPath();g.ellipse(x,y,w,h,t,0,2*pi);g.fillStyle=c;g.fill()}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function grain(v){let b=g.canvas,m=g.getImageData(0,0,b.width,b.height),d=m.data;for(let i=0;i<d.length;i+=4){let k=(r()+r()-1)*v;for(let j=0;j<3;j++)d[i+j]+=k}g.putImageData(m,0,0)}
function label(t,x,y,n,font='Arial',c=ink){g.fillStyle=c;g.font=n+'px '+font;g.textAlign='center';g.fillText(t,x,y)}
const table=layer(540,540);rect(0,0,540,540,'#164d46');grain(26)
const wing=layer(250,390,3);g.translate(0,199);g.lineJoin='round'
const outer='M2 -26 C48 -99 156 -182 222 -187 Q247 -190 236 -148 Q226 -100 202 -61 Q183 -36 156 -16 Q147 -7 134 -5 C182 21 190 85 153 122 Q152 136 137 136 Q129 154 113 149 Q100 166 85 156 Q66 168 56 151 Q37 151 32 134 Q14 128 18 110 Q6 64 2 26Z'
path(outer,ink)
const amber='#fc961e',fire='#f96913',honey='#ffbc36'
path('M10 15Q76 -10 130 8Q188 65 137 117Q77 172 40 122Q18 94 10 15',fire)
for(let i=0;i<8;i++){
let u=i/7,x=91+64*cos(.19+u*2.8),y=64+71*sin(.19+u*2.8)
path('M14 12 Q'+(x*.64)+' '+(y*.4)+' '+x+' '+y,null,ink,4)
oval(x,y,3.8,5,honey,u*2)}
path('M14 11Q34 55 67 58Q84 58 92 36L95 7',null,ink,4)
for(let i=0;i<16;i++){let a=-.34+3.02*i/15,x=92+75*cos(a),y=63+84*sin(a);oval(x,y,3.1+r()*2,3+r()*2,ivory,a)}
for(let i=0;i<10;i++)oval(20+i*1.05,52+i*7.1,2.6,3,ivory)
path('M4 -21 Q114 -159 223 -177Q199 -65 139 -9Q66 5 4 32Z',ink)
let cells=[
'M12 -23 Q57 -81 136 -138 Q128 -102 87 -71L22 -21Z',
'M17 -10 Q89 -70 125 -93Q164 -86 136 -63Q98 -33 17 -6',
'M14 0 Q114 -33 137 -57 Q155 -55 154 -41Q111 -15 14 6',
'M14 12Q99 -6 155 -35Q150 -17 132 -13Q59 7 14 20',
'M22 -30Q96 -93 138 -141Q159 -151 176 -154Q168 -133 144 -106Q76 -71 22 -30',
'M153 -105L179 -145Q197 -154 202 -144L183 -109Z',
'M151 -99L182 -103L170 -76L156 -67Z',
'M161 -63L179 -76Q178 -62 162 -48Z']
cells.forEach((c,i)=>path(c,[amber,fire,fire,amber,honey,ivory,amber,honey][i]))
for(let i=0;i<14;i++){let u=i/13;oval(231-35*u-49*u*u,-165+146*u,2.6+r()*1.9,4.2,ivory,.6)}
for(let i=0;i<8;i++)oval(213-i*5-i*i*.43,-136+i*14,2.6,3.5,ivory,.5)
for(let [x,y,w,h] of [[211,-162,11,6],[188,-162,7,4],[158,-138,5,4],[147,-120,6,9],[133,-103,6,5],[202,-118,5,7],[185,-92,4,6],[164,-38,3,5]])oval(x,y,w,h,ivory,.51)
g.save();g.clip(new Path2D(outer));for(let i=0;i<11000;i++)oval(240*r(),-186+350*r(),r()*1.1,.6,r()<.5?'#330e0336':'#ffed9033');g.restore();grain(37)
const body=layer(120,250,3);g.translate(60,120)
for(let k of [-1,1]){
g.save();g.scale(k,1);path('M3 -38Q8 -79 43 -106',null,ink,2.8);oval(43,-106,3,6,ink,.7);g.restore()}
oval(0,28,10,58,ink);oval(0,-10,13,34,ink);oval(0,-43,10,10,ink)
for(let i=0;i<8;i++)for(let k of [-1,1])oval(k*(7-i*.32),-33+i*13,1.8,2.7,ivory)
const card=layer(640,792,2)
rect(0,0,640,792,'#f8e9c7')
for(let i=0;i<7200;i++){let x=r()*640,y=r()*792;path('M'+x+' '+y+'l'+(r()*6-3)+' '+(r()*4-2),null,'#89551c24',.45)}
g.strokeStyle='#55462e';g.lineWidth=1.5;g.strokeRect(23,23,594,746);g.lineWidth=.7;g.strokeRect(29,29,582,734)
label('S N A G G B O A R D    •    F I E L D   N O T E S',320,84,'bold 15')
rect(65,109,510,1,ink);label('PLATE   XII',320,142,'bold 15','Georgia',rust)
label('Monarch',320,659,'italic bold 87','Georgia')
label('D A N A U S    P L E X I P P U S',320,710,'bold 16','Arial',rust)
for(let k of [-1,1]){let x=320+k*206;rect(x-42,704,84,1,rust);oval(x,704,4,4,rust)}
grain(27)
g.save();g.translate(320,369);g.globalCompositeOperation='destination-out'
for(let k of [-1,1]){g.save();g.scale(k,1);path(outer,'black');g.restore()}
g.drawImage(body,-60,-120,120,250);g.restore()
function flowers(x,y,angle,l){
g.save();g.translate(x,y);g.rotate(angle);g.scale(l,l)
g.shadowColor='#041c1b70';g.shadowBlur=6;g.shadowOffsetY=5
for(let j=0;j<7;j++){g.rotate(2*pi/7);path('M0 0 Q-41 -67 0 -134 Q46 -62 0 0',['#71984c','#9cac57','#4d8049'][j%3]);path('M0 0Q-41 -67 0 -134Q-9 -70 0 0','#15483642')}
for(let j=0;j<13;j++){g.rotate(2*pi/13);oval(0,-38,13,34,'#fff5d6')}
oval(0,0,23,23,'#e59327');g.shadowColor='transparent'
for(let j=0;j<75;j++){let u=r()*6.28,v=r()*21;oval(cos(u)*v,sin(u)*v,1.6,1.7,'#924b1c99')}g.restore()}
let pos,trip=null,free=false,flower,raf,enabled=true,ac,gain
const rest=()=>({x:X,y:Y,s:S,a:-.061,z:0})
function resize(){
W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio,2);S=Math.min(W*.78/640,H*(W/H<1.18?.57:.71)/792)
for(let id of ['desk','flight']){let c=$(id);c.width=W*D;c.height=H*D}
g=$('desk').getContext('2d');g.setTransform(D,0,0,D,0,0);g.fillStyle=g.createPattern(table,'repeat');g.fillRect(0,0,W,H)
X=W*.5;Y=H*(W/H<1.18?.492:.435)
let mobile=W/H<1.18
flower=mobile?{x:.72*W,y:Math.max(H*.106,(Y-370*S)*.53)}:{x:W*.86,y:H*.255}
let L=Math.min(W,H)/800
flowers(flower.x,flower.y,.7,L);flowers(.085*W,H*.813,-.4,L*.82)
g.save();g.translate(X,Y);g.rotate(-.061);g.scale(S,S);g.shadowColor='#041b18ad';g.shadowBlur=18*S*D;g.shadowOffsetY=13*S*D;g.shadowOffsetX=6*S*D;g.drawImage(card,-320,-369,640,792);g.restore()
reset()}
function sound(){
if(!enabled||!window.AudioContext)return
if(!ac){ac=new AudioContext();let b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),v=b.getChannelData(0)
for(let i=0;i<v.length;i++)v[i]=(Math.random()*2-1)*(.65+.23*sin(i*.018))
let src=ac.createBufferSource(),f=ac.createBiquadFilter();src.buffer=b;src.loop=true;f.type='bandpass';f.frequency.value=1730;gain=ac.createGain();gain.gain.value=0;src.connect(f).connect(gain).connect(ac.destination);src.start()}
ac.resume()}
function butterfly(p,flap){
g=$('flight').getContext('2d');g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H)
for(let shadow of [true,false]){
if(shadow&&p.z<.01)continue
g.save();g.translate(p.x+(shadow?p.z*16:0),p.y+(shadow?p.z*32:0));g.rotate(p.a);g.scale(p.s,p.s)
if(shadow){g.globalAlpha=.27*p.z;g.filter='brightness(0) blur('+Math.max(1,p.z*4*D)+'px)'}
for(let k of [-1,1]){
let angle=flap*(1+k*.046),w=cos(angle),z=sin(angle)
g.save();g.scale(k,1)
if(shadow){g.drawImage(wing,0,-199,250*w,390)}else if(flap<.005)g.drawImage(wing,0,-199,250,390)
else{
for(let j=0;j<20;j++){
let u=j/20,v=(j+1)/20,depth=1/(1-.18*z*u),a=250*w*u*depth,b=250*w*v/(1-.18*z*v)
g.drawImage(wing,750*u,0,37.5,1170,a,-199*depth,b-a+.6,390*depth)
}}
g.restore()}
g.drawImage(body,-60,-120,120,250);g.restore()}}
const smooth=u=>u*u*(3-2*u),mix=(a,b,t)=>a+(b-a)*t
function frame(t){
if(!trip)return
let {start,dur,from,to,first,home}=trip,u=Math.min(1,Math.max(0,(t-start)/dur)),p=smooth(Math.max(0,(u-.09)/.91)),h=sin(pi*u),lift=Math.min(1,u*6,(1-u)*6)
let bow=first?Math.min(W*.15,H*.19):Math.min(W*.11,H*.12)
let x=mix(from.x,to.x,p)+bow*sin(p*pi)*(first?-cos(2*pi*p):sin(p*2*pi))
let y=mix(from.y,to.y,p)-bow*sin(pi*p)*(.6+.44*sin(p*2*pi))
let s=mix(from.s,to.s,p)*(1+.09*h)
let a=mix(from.a,to.a,p)+h*(first?1.1: .44)*sin(p*2*pi+.25)
let phase=u*pi*2*Math.round(dur/287)+.48*sin(u*10)
pos={x:Math.max(282*s,Math.min(W-282*s,x)),y:Math.max(149*s,Math.min(H-100*s,y)),s,a,z:Math.max(from.z*(1-u),lift)}
let flap=lift*(.68-.57*cos(phase))+(1-lift)*mix(from.flap||0,home?0:.14,p)
pos.flap=flap;butterfly(pos,flap)
if(gain){let t0=ac.currentTime;gain.gain.setTargetAtTime(enabled?.023*lift*Math.pow(Math.abs(sin(phase)),3):0,t0,.023)}
if(u<1){raf=requestAnimationFrame(frame);return}
trip=null;pos=to;pos.flap=home?0:.14;butterfly(pos,pos.flap)
if(home)reset()
}
function fly(x,y,home=false){
if(!free&&home)return
sound();cancelAnimationFrame(raf)
let first=!free;free=true
let s=Math.min(S*.65,W/1280,H/(W/H<1.18?2600:1480)),pad=s*282
let to=home?rest():{x:Math.min(W-pad,Math.max(pad,first?flower.x:x)),y:Math.min(H-pad,Math.max(pad,first?flower.y:y)),s,a:first?.52:Math.atan2(x-pos.x,pos.y-y)*.58,z:.19}
$('hint').textContent=home?'Returning…':'Tap to guide it'
trip={from:pos,to,home,first,dur:matchMedia('(prefers-reduced-motion: reduce)').matches?1:first?3350:home?2100:1650,start:performance.now()}
raf=requestAnimationFrame(frame)}
function reset(){cancelAnimationFrame(raf);trip=null;free=false;pos=rest();butterfly(pos,0);$('hint').textContent='Tap to set it free';if(gain)gain.gain.setTargetAtTime(0,ac.currentTime,.03)}
$('field').onclick=e=>{if(!e.target.closest('footer'))fly(e.clientX,e.clientY)}
$('hint').onclick=()=>fly(W*(.2+.6*r()),H*(.25+.47*r()))
$('home').onclick=()=>fly(X,Y,true)
$('sound').onclick=()=>{$('sound').setAttribute('aria-pressed',enabled=!enabled);if(!enabled&&gain)gain.gain.setTargetAtTime(0,ac.currentTime,.02);else sound()}
onresize=resize;resize()
