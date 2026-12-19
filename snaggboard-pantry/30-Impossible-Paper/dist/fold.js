const $=id=>document.getElementById(id),card=$('card'),pi=Math.PI
let a,seed=723,r=()=> (seed=seed*16807%2147483647)/2147483647
function paper(n){let c=document.createElement('canvas');c.width=c.height=n;a=c.getContext('2d');a.scale(n/800,n/800)}
function box(x,y,w,h,c){a.fillStyle=c;a.fillRect(x,y,w,h)}
function path(d,c,l,w=2){let p=new Path2D(d);if(c){a.fillStyle=c;a.fill(p)}if(l){a.strokeStyle=l;a.lineWidth=w;a.stroke(p)}}
function dot(x,y,R,c){a.fillStyle=c;a.beginPath();a.arc(x,y,R,0,pi*2);a.fill()}
function text(t,x,y,size,c,font='Arial',style='bold',max=700){a.font=style+' '+size+'px '+font;a.textAlign='center';a.fillStyle=c;a.fillText(t,x,y,max)}
function grain(v){let n=a.canvas.width,m=a.getImageData(0,0,n,n),d=m.data
for(let i=0;i<d.length;i+=4){let k=(r()+r()-1)*v;for(let j=0;j<3;j++)d[i+j]+=k}
a.putImageData(m,0,0)
for(let j=0;j<11000;j++){let x=r()*800,y=r()*800;a.save();a.translate(x,y);a.rotate(r()*6);box(0,0,r()*5,.65,r()>.5?'#ffffdf33':'#351e0c21');a.restore()}
return 'url('+a.canvas.toDataURL('image/jpeg',.94)+')'}
paper(512);box(0,0,800,800,'#294659');document.body.style.backgroundImage=grain(18)
const ink='#182d47',cream='#fff1cf',red='#e44b2d',yellow='#ffc344',green='#144e40',pink='#ffc1bc'
function star(x,y,s,c){a.save();a.translate(x,y);a.scale(s,s);path('M0 -1 Q.08 -.09 .82 0 Q.09 .1 0 1 Q-.1 .09 -.82 0 Q-.09 -.1 0 -1',c);a.restore()}
function campus(){
dot(400,349,219,red)
for(let j=0;j<10;j++)box(170,390+j*16,460,2+j*.6,cream)
for(let k of [1,-1]){a.save();a.translate(400,0);a.scale(k,1)
for(let j=0;j<3;j++){let x=212+j*34,y=394+j*9;path('M'+x+' '+y+'q-65 142 0 123q58 12 0 -123',green);box(x-4,y+104,8,55,green)}
box(0,450,201,105,ink);box(0,459,204,6,cream)
for(let j=0;j<5;j++){let x=60+j*29;box(x,483,12,50,yellow);dot(x+6,483,6,yellow)}
a.restore()}
box(331,314,138,163,ink);box(324,310,152,11,ink);box(326,325,148,5,cream)
box(351,244,98,65,ink);path('M337 245Q390 212 399 156Q411 213 463 245Z',ink);dot(400,153,6,ink)
for(let j=0;j<4;j++){box(363+j*21,268,11,31,cream);dot(368+j*21,268,5.5,cream)}
dot(400,376,39,cream);dot(400,376,34,ink);dot(400,376,31,cream);path('M382 366L400 376L410 354',null,ink,5)
path('M274 466L400 408L526 466Z',cream);path('M296 460L400 415L504 460Z',ink);box(294,465,212,90,ink)
for(let j=0;j<6;j++)box(309+j*34,471,12,80,cream)
box(272,548,256,6,cream);box(91,554,618,9,ink)
for(let [x,y] of [[133,295],[206,214],[599,182],[644,255]])path('M'+x+' '+y+'q22 -2 31 15q9 -22 32 -22q-22 9 -30 33'+'q-11 -20 -33 -26',ink)
}
function record(){
for(let i=0;i<26;i++){a.save();a.translate(400,346);a.rotate(i*pi/13);box(0,223,4,i%2?18:34,yellow);a.restore()}
dot(400,346,211,ink)
for(let j=0;j<18;j++){a.beginPath();a.arc(400,346,89+j*6.4,0,pi*2);a.strokeStyle='#536075';a.lineWidth=2;a.stroke()}
dot(400,346,80,yellow);dot(400,346,13,ink)
star(272,232,67,cream);star(516,446,47,pink)
for(let [x,y] of [[132,300],[637,462],[637,245],[102,460]])text('♪',x,y,103,cream,'Georgia')
}
function market(){
path('M245 288Q253 136 350 136Q442 136 445 276 M337 277Q344 171 429 174Q521 177 528 284',null,ink,19)
path('M156 284L521 256L616 309L642 540L223 564Z',red)
path('M521 256L546 523L642 540L616 309Z','#9c3023')
path('M156 284L521 256L616 309L257 330Z',ink)
path('M156 284L520 299L546 523L223 564Z',cream)
path('M269 314Q304 465 386 431Q449 409 440 316',null,ink,15)
dot(271,317,12,ink);dot(440,317,12,ink)
star(568,174,65,red);star(184,213,41,green);star(678,379,26,ink)
text('SNAGGBOARD',376,494,29,red,'Arial','900')
}
function groups(){
for(let j=0;j<3;j++){let x=400+(j-1)*178,y=j===1?287:355
a.save();a.translate(x,y);a.rotate((j-1)*.23)
for(let k=0;k<11;k++){a.rotate(2*pi/11);a.beginPath();a.ellipse(0,-90,30,66,0,0,2*pi);a.fillStyle=[pink,yellow,cream][j];a.fill()}
dot(0,0,72,red);dot(-22,-10,8,ink);dot(22,-10,8,ink);path('M-32 13Q0 56 32 13',null,ink,7);a.restore()}
path('M400 559V407M400 560Q357 480 215 478M400 560Q466 485 601 487',null,cream,9)
star(595,167,37,yellow);star(172,156,24,pink)}
const names=['The Yard','Events','Market','Groups'],images=names.map((name,i)=>{
paper(1400);let bg=[cream,red,yellow,green][i],fg=[ink,cream,ink,cream][i]
box(0,0,800,800,bg);a.strokeStyle=fg;a.lineWidth=3;a.strokeRect(26,26,748,748)
text('S N A G G B O A R D',400,85,23,fg);text('0'+(i+1),85,86,30,fg,'Georgia');star(716,76,19,fg)
;[campus,record,market,groups][i]()
text(name,400,718,148,fg,'Georgia','italic bold',663)
return grain(38)})
let index=0,axis,parts=[],progress=0,playing=false,drag=null,forward=true,enabled=true,ac,vol
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
function audio(){
if(!enabled||!window.AudioContext)return
if(!ac){
ac=new AudioContext();let b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),v=b.getChannelData(0)
for(let i=0;i<v.length;i++)v[i]=(Math.random()*2-1)*(.65+.21*Math.sin(i*.0027)+.14*Math.sin(i*.011))
let src=ac.createBufferSource(),f=ac.createBiquadFilter();vol=ac.createGain();vol.gain.value=0;f.type='bandpass';f.frequency.value=1550;src.buffer=b;src.loop=true;src.connect(f).connect(vol).connect(ac.destination);src.start()}
ac.resume()}
function sound(power){if(!vol)return;let t=ac.currentTime,v=vol.gain;v.cancelScheduledValues(t);v.setTargetAtTime(enabled?Math.min(.027,power):0,t,.019);v.setTargetAtTime(0,t+.047,.04)}
function node(parent,cls){let e=document.createElement('div');e.className=cls;parent.appendChild(e);return e}
function setup(dir){
forward=dir;let dst=(index+(dir?1:3))%4
axis=(dir?index:dst)%2===0?'Y':'X'
let vert=axis==='Y',dim=vert?'width':'height',pos=vert?'left':'top'
card.replaceChildren();parts=[];card.setAttribute('aria-label',names[index]+'. Unfold to '+names[dst])
function strip(cls,j){let el=node(card,cls);el.style[dim]='25.06%';el.style[pos]=25*j+'%';return el}
function print(el,j,id){el.style.backgroundImage=images[id];el.style.backgroundSize=vert?'400% 100%':'100% 400%';el.style.backgroundPosition=vert?(j*100/3)+'% center':'center '+(j*100/3)+'%'}
for(let k of [-1,1]){
let j=k<0?1:2,edge=k<0?0:3
let below=strip('pane',j),outer=strip('pane',edge)
print(below,j,dst);print(outer,edge,index)
parts.push({k,j,edge,below:node(below,'shade'),outer:node(outer,'shade')})}
for(let part of parts){
let {k,j,edge}=part,leaf=part.leaf=strip('leaf',j)
leaf.style.transformOrigin=vert?(k<0?'left':'right'):(k<0?'top':'bottom')
let f=node(leaf,'face'),b=node(leaf,'face');print(f,j,index);print(b,edge,dst)
b.style.transform='rotate'+axis+'(180deg)'
part.front=node(f,'shade');part.back=node(b,'shade')
part.dir=vert?(k<0?'to right':'to left'):(k<0?'to bottom':'to top')
part.rev=vert?(k<0?'to left':'to right'):(k<0?'to top':'to bottom')
}
render(0)}
function render(p){
progress=p
for(let o of parts){
let q=Math.max(0,Math.min(1,p+o.k*.023*Math.sin(p*pi))),s=Math.sin(q*pi),deg=180*q*o.k*(axis==='Y'?1:-1)
o.leaf.style.transform='rotate'+axis+'('+deg+'deg)'
let dark=.22+s*.36,edge=.06+.15*s
o.front.style.background='linear-gradient('+o.dir+',#40240538,transparent 5%,rgba(42,19,0,'+(s*(o.k>0?.27:.09))+') 96%,rgba(47,26,6,'+dark+'))'
o.back.style.background='linear-gradient('+o.rev+',#49230733,transparent 7%,rgba(65,35,8,'+(s*(o.k>0?.09:.27))+'))'
o.outer.style.background='linear-gradient('+o.dir+',transparent,rgba(44,20,4,'+(edge+s*.17)+'))'
o.below.style.background='linear-gradient('+o.dir+',rgba(44,20,4,'+(.15+s*.43)+'),rgba(44,20,4,'+(s*.12)+') 70%,#51280119)'
}}
function settle(goal){
playing=true;let start=performance.now(),from=progress,duration=reduce.matches?1:Math.max(140,830*Math.abs(goal-from))
function frame(t){
let u=Math.max(0,Math.min(1,(t-start)/duration)),p=from+(goal-from)*(.5-.5*Math.cos(pi*u))
if(!reduce.matches)sound(Math.abs(progress-p)*.8+.008*Math.sin(pi*u))
render(p)
if(u<1)return requestAnimationFrame(frame)
if(goal)index=(index+(forward?1:3))%4
playing=false;setup(true)}
requestAnimationFrame(frame)}
function go(dir){if(playing||drag)return;audio();setup(dir);settle(1)}
card.onpointerdown=e=>{if(playing||drag||e.button!==0)return;audio();card.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,id:e.pointerId,max:0}}
card.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return
let dx=e.clientX-drag.x,dy=e.clientY-drag.y,len=Math.hypot(dx,dy)
drag.max=Math.max(drag.max,len)
if(drag.max<6)return
let p=Math.min(1,len/(card.clientWidth*.48));sound(Math.abs(p-progress)*.48);render(p)}
card.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return;let tap=drag.max<6;drag=null;settle(tap||progress>.36?1:0)}
card.onlostpointercapture=()=>{if(drag){drag=null;settle(0)}}
card.onclick=e=>{if(!e.detail)go(true)}
card.onkeydown=e=>{if(['Enter',' ','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(e.key!=='ArrowLeft')}}
$('next').onclick=()=>go(true);$('prev').onclick=()=>go(false)
$('sound').onclick=()=>{enabled=!enabled;$('sound').setAttribute('aria-pressed',enabled);if(!enabled)sound(0)}
setup(true)
