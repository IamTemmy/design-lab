const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),screen=canvas.getContext('2d'),PI=Math.PI,{cos,sin}=Math
let W,H=800,g,seed=144,r=()=> (seed=seed*16807%2147483647)/2147483647,cl=x=>Math.min(1,Math.max(0,x))
function layer(draw){let b=document.createElement('canvas');b.width=W*2;b.height=1600;g=b.getContext('2d');g.scale(2,2);draw();return b}
function shape(d,f,l,w){let p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(l){g.strokeStyle=l;g.lineWidth=w;g.stroke(p)}}
function line(x,y,u,v,w,c){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
function oval(x,y,rx,ry,c,t=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,t,0,2*PI);g.fill()}
function ring(x,y,r,w,c){g.beginPath();g.arc(x,y,r,0,PI*2);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function star(x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);shape('M0 -1Q.1 -.1 .73 0Q.1 .1 0 1Q-.1 .1 -.73 0Q-.1 -.1 0 -1',col);g.restore()}
const gold='#e8ac58',dark='#1b101b',sil='#211522',lit='#ffdb87'
let sky,town,wings,grain,x,y,tx,ty,places,zoom
function city(){
const brick='#803830',glass='#ffbc66'
for(let j=-90;j<W+100;j+=50){let h=45+r()*100;box(j,550-h,53,h,'#ab5539');for(let u=6;u<47;u+=12)for(let k=9;k<h;k+=17)if(r()>.53)box(j+u,550-h+k,5,8,glass)}
g.save();g.translate(W/2,0)
for(let k=-2;k<=2;k++){
g.save();g.translate(k*201,0);let h=k===0?362:398+Math.abs(k)*15
box(-100,h,201,540-h,brick);shape('M-110 '+h+' l110 -43 110 43Z',brick)
box(-106,h+4,212,4,glass)
for(let i=-4;i<=4;i++){let u=i*21;box(u-5,h+26,10,65,glass);oval(u,h+26,5,7,glass);line(u,h+23,u,h+91,1.5,brick);box(u-6,h+49,12,2,brick)}
g.restore()}
box(-39,254,78,109,brick);box(-47,253,94,8,brick);box(-44,309,88,6,brick)
box(-26,211,52,42,brick);box(-32,210,64,5,brick)
for(let i=-1;i<=1;i++){box(i*15-4,224,8,23,glass);oval(i*15,224,4,6,glass)}
shape('M-33 210 Q-29 195 -15 188L0 144L15 188Q29 195 33 210Z',brick);oval(0,150,4,4,brick)
oval(0,284,20,20,lit);ring(0,284,17,1.5,brick);line(0,284,-10,278,2,brick);line(0,284,5,271,2,brick)
g.restore()
for(let i=0;i<58;i++){let xx=r()*(W+150)-75,yy=524+r()*45;oval(xx,yy,52,47,'#592833');for(let j=0;j<20;j++)oval(xx+90*r()-45,yy-25-r()*33,10+r()*11,12,'#592833')}
box(-100,540,W+200,260,'#592833')}
function stage(){
let m=W/2,side=W*.111
box(0,657,W,143,dark)
for(let k of [1,-1]){
g.save();g.translate(k===1?0:W,0);g.scale(k,1)
for(let i=0;i<7;i++){
g.save();g.scale((side/110)*(1-i*.116),1)
shape('M0 0 H245 Q207 295 92 450 Q158 607 134 704 Q52 731 0 706Z',['#411124','#b44b39','#781e2d','#491427','#942737','#651a30','#3e1024'][i]);g.restore()}
g.save();g.scale(side/110,1)
shape('M0 412 Q42 449 104 433L103 451 Q48 467 0 435Z',gold)
shape('M95 446Q136 473 103 512',null,gold,4);oval(103,514,7,8,gold);shape('M103 519 L91 559 Q103 563 116 559Z',gold);g.restore()
g.restore()}
for(let j=0;j<3;j++){let h=124-j*24;for(let i=0;i<3;i++){let u=W*i/3,v=W/3
shape('M'+u+' 0 h'+v+' V51 q'+(-v*.5)+' '+(h*1.55)+' '+(-v)+' 0Z',['#631832','#8e2834','#ae4037'][j],j===0?gold:'#691e30',j===0?5:2)}}
box(0,0,W,37,'#481329');box(0,33,W,3,gold)
for(let i=-12;i<13;i++)star(m+38*i,17,8,gold)
for(let i=0;i<3;i++){g.strokeStyle=i===0?'#32101d':gold;g.lineWidth=i===0?20:2;g.strokeRect(8+i*6,8+i*6,W-16-i*12,H-16-i*12)}
box(20,705,W-40,74,'#481329');box(20,703,W-40,4,gold)
g.textAlign='center';g.font='bold 24px Georgia';g.fillStyle=lit;g.fillText('A F T E R   H O U R S',m,752)
for(let k of [-1,1]){star(m+147*k,744,13,gold);line(m+170*k,744,m+k*(m-48),744,1.5,gold)}
}
function resize(){
W=innerWidth/innerHeight<=.8?648:1000
let size=Math.min(2,devicePixelRatio);canvas.width=Math.ceil(canvas.clientWidth*size);canvas.height=canvas.width*800/W;canvas.style.height=canvas.width*800/W/size+'px'
seed=144;places=[W*.237,W*.546,W*.766];zoom=W/1000*.96
x=tx=W*.5;y=ty=354
sky=layer(()=>{for(let i=0;i<106;i++){let u=20+r()*(W-40),v=100+r()*330;star(u,v,r()*7+1,'#ffe99c')}})
town=layer(city);wings=layer(stage)
grain=layer(()=>{let d=g.createImageData(W*2,1600),v=d.data;for(let i=0;i<v.length;i+=4){let k=r()<.5?255:0;v[i]=v[i+1]=v[i+2]=k;v[i+3]=r()*42}g.putImageData(d,0,0);for(let i=0;i<6000;i++){let xx=r()*W,yy=r()*800;line(xx,yy,xx+r()*5,yy+2*r()-1,.6,'#ffe7ab25')}})
}
function player(i,t,p,c,detail){
let b=sin(t*7.6+i*.3)*p
g.save();g.scale(i===2?-1:1,1);g.lineCap='round';g.lineJoin='round'
for(let k of [-1,1]){
let h=Math.max(0,b*k),foot=k*33+25*h,knee=k*18+40*h
line(k*11,-106,knee,-58-h*29,24,c);line(knee,-58-h*29,foot,-10-24*h,20,c);line(foot-5,-7-24*h,foot+18,-7-24*h,14,c)
if(detail)line(knee,-55-h*29,foot,-16-24*h,2,gold)}
g.translate(0,-Math.abs(b)*6);g.rotate(.035*b)
shape('M-18 -182Q0 -196 21 -179L17 -130L26 -94H-31L-21 -133Z',c)
box(-11,-204,22,26,c);oval(2,-210,23,26,c);shape('M19 -220 L31 -209 L20 -207Z',c)
box(-24,-257,49,38,c);line(-21,-220,39,-220,7,c)
g.save();g.translate(-3,-253);g.rotate(.14*b)
shape('M0 0Q-38 -22 -9 -71Q-8 -57 6 -50L5 -58Q31 -32 0 0',c);g.restore()
if(detail){box(-24,-233,49,5,gold);star(1,-243,8,lit);box(-23,-125,45,5,gold);for(let u=0;u<3;u++)line(-13,-173+13*u,13,-165+13*u,3,gold)}
if(i===0){
g.save();g.translate(24,-202);g.rotate(-.16-.23*p+.06*b)
line(0,0,90,0,6,c);shape('M64 -3Q103 -4 119 -30V30Q98 4 64 3Z',c);oval(119,0,6,32,c)
shape('M29 0 C15 0 13 19 29 19 H76 Q89 19 86 0',null,c,6)
for(let j=0;j<3;j++)line(36+j*10,-8,36+j*10,14,5,c)
line(-36,22,2,56,18,c);line(2,56,39,5,16,c);line(-1,34,61,4,13,c)
if(detail)line(12,33,18,40,4,gold);g.restore()
}else if(i===1){
ring(-16,-144,56,14,c);shape('M-70 -149Q-105 -229 -70 -253L-52 -244Q-86 -214 -58 -150Z',c)
g.save();g.translate(-65,-245);g.rotate(-.38+b*.11);shape('M-12 22Q-17 -5 -61 -31H61Q18 -6 12 22Z',c);oval(0,-31,62,26,c)
if(detail){oval(0,-31,53,19,gold);oval(0,-29,45,14,c)}
g.restore();shape('M20 -202Q66 -211 46 -138',null,c,7);line(-15,-170,0,-136,19,c);line(0,-136,43,-157,17,c)
}else{
for(let k of [-1,1]){let h=-145+k*b*18;line(k*16,-175,k*42,-139,17,c);line(k*42,-139,k*56+14,h,15,c);line(k*56+14,h,k*10+26,-155+k*b*28,4,c)}
box(-22,-133,107,55,c);oval(31,-133,54,10,c);oval(31,-78,54,9,c)
if(detail){line(-18,-132,81,-132,4,gold);line(-18,-81,81,-81,4,gold);for(let j=0;j<5;j++)line(-17+j*19,-128+(j%2)*43,2+j*19,-85-(j%2)*43,2,gold)}}
g.restore()}
let auto=false,enabled=true,ac,start=0,last=0,beat=-1,energy=[0,0,0],until=0
function audio(){if(enabled&&window.AudioContext){ac??=new AudioContext();ac.resume()}}
function note(i,n){
if(!ac||!enabled||ac.state!=='running')return
let u=ac.currentTime,v=ac.createGain(),o=ac.createOscillator(),freq=[[392,466,523,587,523,466,392,349],[98,98,147,147,131,131,117,117],[185,105,175,110,185,105,180,120]][i][n%8]
o.type=i===0?'triangle':'sine';o.frequency.value=freq
if(i===2)o.frequency.exponentialRampToValueAtTime(55,u+.07)
v.gain.setValueAtTime(0,u);v.gain.linearRampToValueAtTime(.016*energy[i],u+.012);v.gain.exponentialRampToValueAtTime(.00001,u+(i===2?.13:.39));o.connect(v).connect(ac.destination);o.start();o.stop(u+.41)}
function frame(ms){
let t=ms*.001,dt=Math.min(.1,t-last);last=t
if(auto&&t-start>8)play(false);if(auto){tx=W*(.5-.28*cos((t-start)*.79));ty=466+70*sin((t-start)*1.58)}
x+=(tx-x)*(1-Math.exp(-dt*11));y+=(ty-y)*(1-Math.exp(-dt*11))
g=screen;g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
let dx=W*.5-x,dy=400-y
let light=g.createRadialGradient(x,y,0,x,y,W*.69);['#ffffd6','#ffda82','#e18540','#822f32','#391425'].forEach((c,i)=>light.addColorStop([0,.19,.4,.72,1][i],c));box(0,0,W,H,light)
g.globalAlpha=.7;g.drawImage(sky,0,0,W,800);g.globalAlpha=1
oval(x,y,W*.071,W*.071,'#fffcc6bd')
g.globalAlpha=.82;g.drawImage(town,dx*.12,dy*.05,W,800);g.globalAlpha=1
box(0,653,W,100,dark)
let n=Math.floor(t*7.6/PI)
for(let i=0;i<3;i++){
let u=places[i],v=657,dist=Math.hypot((x-u)/W,(y-(v-185*zoom))/770)
energy[i]+=(cl(1.7-dist*6.8)*(auto?1:cl((until-t)*3))-energy[i])*(1-Math.exp(-dt*9))
if((auto||t<until)&&energy[i]>.3&&n!==beat)note(i,n)
for(let j=0;j<2;j++){g.save();g.translate(u,v);g.scale(zoom,zoom)
if(!j){g.globalAlpha=.30;g.transform(1,0,(x-u)*.0011,1.05+(y-400)*.00039,0,0)}
player(i,t,energy[i],j?sil:'#381224',!!j)
if(j&&energy[i]>.1){g.globalAlpha=energy[i];for(let k=0;k<3;k++){let h=(t*.75+k/3)%1;g.globalAlpha=energy[i]*sin(h*PI);g.font='bold 37px Georgia';g.fillStyle=dark;g.fillText(k===1?'♫':'♪',(i===2?-1:1)*(74+24*sin(h*6)),-270-h*103)}}
g.restore()}}
beat=n;g.drawImage(wings,0,0,W,800);g.drawImage(grain,0,0,W,800);requestAnimationFrame(frame)}
function play(on){auto=on;until=0;start=performance.now()/1000;$('auto').setAttribute('aria-pressed',on);$('auto').setAttribute('aria-label',on?'Pause the show':'Play the show');$('hint').textContent=on?'Take the light':'Drag the light across the band'}
function move(e){until=performance.now()/1000+1.6;let b=canvas.getBoundingClientRect();tx=cl((e.clientX-b.left)/b.width)*W;ty=cl((e.clientY-b.top)/b.height)*800}
canvas.onpointerdown=e=>{audio();play(false);canvas.setPointerCapture(e.pointerId);move(e)}
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)||(!auto&&e.pointerType==='mouse'))move(e)}
canvas.onkeydown=e=>{let k=e.key;if(!k.startsWith('Arrow'))return;e.preventDefault();audio();play(false);until=performance.now()/1000+1.6;tx=Math.min(W,Math.max(0,tx+60*((k==='ArrowRight')-(k==='ArrowLeft'))));ty=Math.min(800,Math.max(0,ty+60*((k==='ArrowDown')-(k==='ArrowUp'))))}
$('sound').onclick=()=>{enabled=!enabled;$('sound').setAttribute('aria-pressed',enabled);audio()}
$('auto').onclick=$('hint').onclick=()=>{audio();play(!auto)}
onresize=resize;resize();requestAnimationFrame(frame)
