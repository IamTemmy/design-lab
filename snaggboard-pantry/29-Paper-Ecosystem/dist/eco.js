const $=id=>document.getElementById(id),main=document.querySelector('main'),pi=Math.PI,{sin,cos}=Math
let seed=692,r=()=> (seed=seed*16807%2147483647)/2147483647
const tex=document.createElement('canvas');tex.width=tex.height=512
let a=tex.getContext('2d'),im=a.createImageData(512,512)
for(let i=3;i<im.data.length;i+=4)im.data[i]=r()**3*52
a.putImageData(im,0,0)
for(let i=0;i<3200;i++){let x=r()*512,y=r()*512;a.strokeStyle='#67471424';a.lineWidth=.6;a.beginPath();a.moveTo(x,y);a.lineTo(x+r()*7-3,y+r()*4-2);a.stroke()}
$('grain').style.backgroundImage='url('+tex.toDataURL()+')'
let W,H,B,E,Y,S,G,pixel
const path=(d,c)=>{G.fillStyle=c;G.fill(new Path2D(d))}
function oval(x,y,w,h,col){G.fillStyle=col;G.beginPath();G.ellipse(x,y,w,h,0,0,2*pi);G.fill()}
function leaf(x,y,l,t,col){
G.save();G.translate(x,y);G.rotate(t);G.scale(l/100,l/100)
path('M0 0 Q36 -56 100 0 Q51 41 0 0',col);path('M0 0 Q36 -56 100 0 Q60 -8 0 0','#ffffff26');path('M0 0Q39 -7 89 0Q48 -4 0 2','#273e245e');G.restore()}
function garden(){
seed=306;G=$('garden').getContext('2d');G.setTransform(pixel,0,0,pixel,0,0)
let L=Math.min(W*.195,H*.234),colors=['#35583b','#658135','#899832','#285737','#97aa46']
for(let k=0;k<4;k++){
G.save();G.translate(k%2?W:0,k>1?H:0);G.scale(k%2?-1:1,k>1?-1:1)
G.shadowColor='#4b240539';G.shadowBlur=6;G.shadowOffsetY=5
for(let i=0;i<14;i++){let ang=i*1.68/14;leaf(L*(r()-.35)*.44,L*(r()-.35)*.45,L*(.52+r()*.65),ang,colors[i%5])}
G.translate(L*.54,L*.42);G.rotate(k);for(let j=0;j<9;j++){G.rotate(pi*2/9);oval(0,L*.15,L*.066,L*.14,k%2?'#ffad42':'#fffdf1')}
oval(0,0,L*.113,L*.113,k%2?'#8f3921':'#ffad18');G.restore()}
for(let j=0;j<44;j++){let x=r()*W,y=r()*H;if(x<W*.14||x>W*.86){G.save();G.translate(x,y);G.rotate(r()*6);oval(0,0,S*3,S*1.35,'#a8754270');G.restore()}}}
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const events=[['Vinyl Night','FRI  /  8 PM','Union Lounge','#f6a4c4',-7],['Yard Market','SAT  /  NOON','The Plaza','#ffd951',3],['3 on 3','SUN  /  5 PM','Payton Center','#9acafa',-4]]
const art=[
'<circle r="65" fill="#252126"/>'+many(7,i=>'<circle r="'+(29+i*5)+'" fill="none" stroke="#55424f"/>')+'<circle r="23" fill="#fc6231"/><circle r="5" fill="#fff5d4"/><path fill="#fff9d6" d="M45 -74Q48 -46 72 -45Q48 -42 45 -16Q41 -42 17 -45Q41 -47 45 -74"/>',
many(10,i=>'<ellipse rx="15" ry="34" cy="-36" fill="#fffbdf" transform="rotate('+i*36+')"/>')+'<circle r="28" fill="#ff7a32"/><path d="M-13 5Q0 22 13 5M-9 -9v5M9 -9v5" stroke="#29201c" stroke-width="4" stroke-linecap="round" fill="none"/>',
'<g transform="rotate(-33)" stroke="#302323" stroke-width="4"><circle r="62" fill="#ff6535"/><path d="M0 -62V62M-62 0H62M-44 -44Q-4 0 -44 44M44 -44Q4 0 44 44" fill="none"/></g>']
let jobs=[],saved=[],enabled=true,ac
try{saved=JSON.parse(localStorage.getItem('paper-colony')||'[]')}catch{}
events.forEach(([name,date,place,bg,angle],i)=>{
let svg='<svg viewBox="0 0 240 286"><rect width="240" height="286" fill="'+bg+'"/><g fill="#29211e" text-anchor="middle"><text x="120" y="26" font-family="Arial" font-weight="bold" font-size="14" letter-spacing="2">'+date+'</text><g transform="translate(120 110)">'+art[i]+'</g><text x="120" y="223" letter-spacing="-1.5" font-size="'+[42,37,54][i]+'" font-weight="bold" font-style="italic">'+name+'</text><path d="M19 240H221" stroke="#33241c" stroke-dasharray="5 4"/><text x="120" y="268" font-family="Arial" font-size="15" font-weight="bold">'+place.toUpperCase()+'</text></g></svg>'
let card=document.createElement('button'),slot=document.createElement('div');card.className='card';slot.className='slot';slot.textContent='✓ Saved';slot.setAttribute('aria-hidden','true');card.innerHTML=svg;card.setAttribute('aria-label','Save '+name);main.append(slot,card);card.onclick=()=>dispatch(i);events[i]={name,date,place,bg,angle,svg,card,slot}})
function pose(x,y,t,s=1){return 'translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate('+t+'deg) scale('+s+')'}
function resize(){
W=main.clientWidth;H=main.clientHeight;pixel=Math.min(2,devicePixelRatio);for(let id of ['ants','garden']){$(id).width=W*pixel;$(id).height=H*pixel}
B=Math.min(W*.245,H*.24);S=Math.min(B*.0058+0.07,1.22);E=Math.min(W*.51,H*.365);Y=$('back').getBoundingClientRect().top+$('back').getBoundingClientRect().height/2
for(let id of ['back','pocket'])$(id).style.width=E+'px'
Y=$('pocket').getBoundingClientRect().top+E*115/330
events.forEach((o,i)=>{o.x=W*.5+(i-1)*Math.min(B*1.43,W*.312);o.y=H*(i===1?.302:.336);for(let el of [o.card,o.slot]){el.style.width=B+'px';el.style.transform=pose(o.x,o.y,o.angle)}})
garden()}
function refresh(){
try{localStorage.setItem('paper-colony',JSON.stringify(saved))}catch{}
$('count').textContent=saved.length;$('pocket').setAttribute('aria-label','My Board, '+saved.length+' saved')
$('hint').textContent=saved.length===3?'Open My Board to see your flyers':'Tap a flyer to save it'
$('stack').innerHTML=''
events.forEach((o,i)=>{
let has=saved.includes(i),moving=jobs.some(j=>j.i===i)
o.card.disabled=has;o.card.hidden=has&&!moving;o.slot.hidden=!has
if(!has){o.card.style.filter="";o.card.style.zIndex="";o.card.style.transform=pose(o.x,o.y,o.angle)}
if(has&&!moving)$('stack').innerHTML+='<g transform="translate('+(43+i*52)+' '+(56-i*8)+') rotate('+(i*10-10)+')"><rect width="130" height="90" fill="'+o.bg+'"/><text x="65" y="26" text-anchor="middle" font-size="18" font-weight="bold">'+o.name+'</text></g>'})}
function rustle(k=1){
if(!enabled||!window.AudioContext)return
ac??=new AudioContext();ac.resume()
let b=ac.createBuffer(1,ac.sampleRate*.29,ac.sampleRate),d=b.getChannelData(0)
for(let i=0;i<d.length;i++){let t=i/d.length;d[i]=(Math.random()*2-1)*sin(pi*t)**2*(.7+.3*sin(37*t))}
let s=ac.createBufferSource(),v=ac.createGain(),f=ac.createBiquadFilter();s.buffer=b;v.gain.value=.025*k;f.type='bandpass';f.frequency.value=1550*k;s.connect(f).connect(v).connect(ac.destination);s.start()}
function ant(x,y,t,angle,size,carry=false){
let c='#35231e';G.save();G.translate(x,y);G.rotate(angle);G.scale(size,size);G.lineCap='round'
for(let k of [-1,1]){
for(let j=-1;j<=1;j++){
let p=sin(t*31+j*pi+k*pi*.5)
G.beginPath();G.moveTo(j*3,0);G.lineTo(j*7+p*2,k*6);G.lineTo(j*10+p*3,k*(9-p));G.strokeStyle=c;G.lineWidth=1.35;G.stroke()}
G.beginPath();G.moveTo(8,0);G.quadraticCurveTo(10,k*6,16,k*(5+sin(t*15)));G.stroke()}
oval(-8,0,6.5,4.7,c);oval(0,0,4,3,c);oval(7,0,4.8,4.1,c);oval(-9,-2,2.4,.7,'#ac7050')
if(carry)leaf(8,1,26,-1+sin(t*9)*.13,'#80a135')
G.restore()}
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),mix=(x,y,f)=>x+(y-x)*f
const teams=events.map((o,i)=>[-1,1].flatMap(k=>[-1,1].map(m=>({k,m,phase:r()*6.28,feet:r(),dir:k>0?pi:0,pace:.91+r()*.14}))))
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const turn=(a,b)=>Math.atan2(sin(b-a),cos(b-a))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let prev=0,trail=[0,0,0,0]
function body(o){return {x:o.x,y:o.y,angle:o.angle*pi/180,s:1}}
function point(o,x,y){
return {x:o.x+x*cos(o.angle)-y*sin(o.angle),y:o.y+x*sin(o.angle)+y*cos(o.angle)}
}
function grip(o,a){
return point(o,a.k*(B*.5*o.s+10*S),a.m*B*.35*o.s)
}
function patrol(o,a,t){
let q=t*.77+a.phase
return point(body(o),B*a.k*(.34+.23*sin(q)),a.m*(B*(.742+.047*cos(q*2)) + S*10))
}
function stride(a,to,dt,speed){
let dx=to.x-a.x,dy=to.y-a.y,d=Math.hypot(dx,dy)
if(d<.25)return
let angle=Math.atan2(dy,dx),diff=turn(a.dir,angle)
a.dir+=Math.sign(diff)*Math.min(Math.abs(diff),dt*10)
let move=Math.min(d,dt*speed*a.pace*Math.max(0,cos(diff)))
a.x+=dx*move/d;a.y+=dy*move/d;a.feet+=move/(S*43)
}
function dispatch(i){
if(saved.includes(i))return
saved.push(i)
if(!reduced.matches){
let o=events[i],b=body(o),job={i,stage:'fetch',age:0}
for(let a of teams[i]){
if(a.x==null)Object.assign(a,patrol(o,a,performance.now()/1000))
a.wait=r()*.17
let edge=point(b,a.k*(B*.5+13*S),a.m*(B*.6+12*S))
a.route=[edge,grip(b,a)]
}
jobs.push(job)}
rustle(.7);refresh()
}
function release(job){
for(let a of teams[job.i]){
a.route=[];a.wait=0
}
jobs=jobs.filter(j=>j!==job)
}
function work(job,dt,t){
let o=events[job.i],workers=teams[job.i],b=body(o)
job.age+=dt
if(job.stage==='fetch'){
let ready=true
for(let a of workers){
a.wait-=dt
if(a.route.length){
ready=false
if(a.wait>0)continue
let goal=a.route[0]
stride(a,goal,dt,B*.74+S*28)
if(distance(a,goal)<.6)a.route.shift()
}else{
let diff=turn(a.dir,b.angle+(a.k===1?pi:0))
a.dir+=diff*(1-Math.exp(-14*dt))
if(Math.abs(diff)>.07)ready=false
}}
if(ready){job.stage='wait';job.age=0}
return
}
if(job.stage==='wait'){
if(job.age<.18||jobs.some(j=>j.stage==='carry'))return
job.stage='carry';job.age=0;rustle(.76)
job.end=Y-E*.13-B*.46
job.duration=Math.max(1.55,Math.hypot(o.x-W/2,job.end-o.y)/(B*.76+S*42)*1.23)
o.card.style.zIndex=4
}
let age=job.age,lift=ease(age/.28),p=clamp((age-.28)/job.duration),q=ease(p)
let drop=ease((age-.28-job.duration)/.57)
let step=sin(p*pi),sway=sin(age*14)*step
b.x=mix(o.x,W/2,ease((p-.1)/.9))+sway*1.4*S
b.y=mix(o.y,job.end,ease(p*(job.i===1?1:1.26)))-lift*4*S+cos(age*19)*step*S
b.angle=b.angle*(1-q)+sway*.014
b.s=1+.016*lift-.09*q
let shadow=lift*(1-drop)
o.card.style.filter='drop-shadow(1px 2px 1px #4b240547) drop-shadow(3px '+(7+shadow*7)+'px '+(5+shadow*4)+'px #54290c45)'
for(let a of workers){
if(!drop){
let g=grip(b,a)
a.feet+=distance(g,a)/(S*43);a.x=g.x;a.y=g.y
a.dir=b.angle+(a.k===1?pi:0)
}else{
stride(a,{x:W/2+a.k*(B*.61+20*S),y:job.end+a.m*.39*B-14*S},dt,B*.44)
}}
job.box=b
o.card.style.transform=pose(b.x,b.y+drop*(Y+E*.12-b.y),b.angle*180/pi,b.s*(1-drop*.64))
if(drop>.18&&!job.hit){job.hit=true;rustle(.86);$('pocket').animate([{scale:'1'},{scale:'1.035'},{scale:'1'}],{duration:390})}
if(drop>=1){release(job);refresh()}
}
function frame(now){
let t=now*.001,dt=Math.min(.14,(now-prev)/1000);prev=now
G=$('ants').getContext('2d');G.setTransform(pixel,0,0,pixel,0,0);G.clearRect(0,0,W,H)
for(let job of [...jobs])work(job,dt,t)
let load=jobs.find(j=>j.box)?.box
function yieldSpace(goal,a){
 if(!load)return goal
 let margin=B*load.s*.63+16*S
 let dx=a.x-load.x,dy=a.y-load.y
 if(Math.abs(dx)>margin || Math.abs(dy)>margin)return goal
 return {x:load.x+Math.sign(dx||1)*margin,y:load.y+Math.sign(dy||1)*margin}
}
if(!reduced.matches){
for(let i=0;i<3;i++){
let o=events[i],busy=jobs.some(j=>j.i===i)
for(let a of teams[i]){
if(!busy){
let goal=patrol(o,a,t)
if(a.x==null)Object.assign(a,goal)
stride(a,yieldSpace(goal,a),dt,load?B*1.2:B*.65+S*15)
}
ant(a.x,a.y,a.feet,a.dir,S*.86)
}}
for(let n=0;n<4;n++){
let q=(t*.046+n*.054)%1,u=q*1.18-.1
let x=u*W,y=H*(.58+.026*sin(u*8))+3*sin(15*u+n)
let bend=load?Math.max(0,load.y+B*.66-y)*ease((B*.85-Math.abs(x-load.x))/(B*.3)):0
trail[n]+=Math.max(-dt*B*.46,Math.min(dt*B*.84,bend-trail[n]))
y+=trail[n]
ant(x,y,t*.5+n,Math.atan2(H*.208*cos(u*8),W),S*.65,n%2===1)
}}
requestAnimationFrame(frame)}
function list(){
$('list').replaceChildren()
if(!saved.length)$('list').textContent='Tap a flyer to bring it here.'
for(let i of saved){let o=events[i],row=document.createElement('article');row.innerHTML=o.svg+'<div><b>'+o.name+'</b><small>'+o.date+'<br>'+o.place+'</small></div><button>Return</button>';row.querySelector('button').onclick=()=>{saved=saved.filter(k=>k!==i);jobs=jobs.filter(j=>j.i!==i);rustle();refresh();list()};$('list').append(row)}}
$('pocket').onclick=()=>{list();rustle();$('panel').showModal()}
$('close').onclick=()=>$('panel').close()
$('panel').onclick=e=>{if(e.target===$('panel'))$('panel').close()}
$('reset').onclick=()=>{saved=[];jobs=[];rustle();refresh()}
$('sound').onclick=()=>{$('sound').setAttribute('aria-pressed',enabled=!enabled);rustle()}
onresize=()=>{resize();jobs=[];teams.flat().forEach(a=>a.x=null);refresh()};resize();refresh();requestAnimationFrame(frame)
