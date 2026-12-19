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
 if(!ac){ac=new AudioContext();master=ac.createGain();master.gain.value=.029;master.connect(ac.destination)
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
const colors=['#ff816a','#ffdc58','#8cdeba','#c3adf7'],names=['Coral','Gold','Mint','Lilac']
const tips=[
 ['Thrift swap','Pick one thing you never wear.','Trade it with a friend on the Yard.'],
 ['Snack roulette','Meet at the food court and let','a friend pick your next snack.'],
 ['Photo walk','Find three things on campus in','your chosen color. Make a triptych.'],
 ['Pass the aux','Invite two friends to the Yard.','Each of you gets one no-skip song.'],
 ['Golden hour','Catch the sunset on campus.','Bring someone who needs a break.'],
 ['Study shuffle','Trade study spots with a friend','for one 25-minute focus sprint.'],
 ['Pickup game','Head to the rec center and ask','who needs one more player.'],
 ['Postcard club','Sketch your favorite campus spot.','Send it to someone back home.']]
let state='color',open=0,chosen=0,number=0,selected=0,flap=0,card=0,busy=false,hover=-1,result=0,previous=-1,clock=0
const statusBox=document.querySelector('#status')
const ease=t=>(1-Math.cos(PI*clamp(t)))/2
const mix=(a,b,t)=>a+(b-a)*t
function poly(pts,fill,stroke,width=1){
 let shape=new Path2D()
 pts.forEach(([x,y])=>shape.lineTo(x,y));shape.closePath()
 if(fill){c.fillStyle=fill;c.fill(shape)}
 if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(shape)}
 return shape
}
function wash(x,y,u,v,a,b){let k=c.createLinearGradient(x,y,u,v);k.addColorStop(0,a);k.addColorStop(1,b);return k}
function stamp(i){
 c.save();c.rotate([-.14,.13,-.18,.1][i])
 if(i===0){
 path('M-22 10Q-16 -25 18 -40Q5 -18 21 12',null,navy,5)
 path('M12 -36Q-12 -51 -34 -32Q-13 -15 12 -36Z',navy)
 for(let x of [-23,22]){dot(x,18,22,navy);path('M'+(x-13)+' 16q0 -8 9 -11',null,cream,4)}
 }else if(i===1){
 for(let j=0;j<10;j++){c.rotate(PI/5);path('M0 -54L-6 -36L6 -36Z',navy)}
 dot(0,0,32,navy);dot(0,0,28,cream)
 path('M-31 -12H31L25 2Q13 16 4 0L0 -7L-5 1Q-14 14 -26 3Z',navy)
 path('M-12 12Q0 23 13 10',null,navy,3)
 }else if(i===2){
 for(let k=0;k<8;k++){c.rotate(PI/4);dot(0,-28,16,navy)}
 dot(0,0,24,cream);dot(-8,-5,3,navy);dot(8,-5,3,navy);path('M-12 6Q0 22 12 6',null,navy,3)
 }else{
 c.rotate(-.48);dot(0,0,33,navy)
 path('M-32 -8C-84 -4 -41 16 0 14S84 -4 32 -8',null,navy,4)
 path('M-33 4Q0 19 33 4',null,cream,4)
 path('M-19 -12Q-14 -22 -4 -23',null,cream,3)
 star(45,-17,10,navy);star(-43,23,6,navy)
 }
 c.restore()
}
const pairs=[[-1,-1],[1,-1],[-1,1],[1,1]]
const digits=()=>open>0?[1,2,5,6]:[3,4,7,8]
let hits=[]
function geometry(i){
 const [a,b]=pairs[i],x=Math.max(open,0),y=Math.max(-open,0)
 let A=[a*(2+152*x),b*(2+152*y)],B=[a*(3-2*x),b*(206-10*x+10*y)],D=[a*(206-10*y+10*x),b*(3-2*y)],E=[a*(194+14*x-46*y),b*(194+14*y-46*x)]
 return {A,B,D,E,a,b}
}
function pocket(i){
 const {A,B,D,E,a,b}=geometry(i),v=Math.abs(open)
 let tint=colors[i]
 c.save()
 c.shadowColor='#10193996';c.shadowBlur=d*s*12;c.shadowOffsetY=8*d*s;c.shadowOffsetX=3*d*s
 const shape=poly([A,B,E,D],tint);c.restore()
 c.save();c.clip(shape)
 poly([A,E,D],wash(...A,...D,'#2d12262b','#ffffff22'))
 poly([A,B,E],wash(...A,...B,'#fff7da50','#36172d12'))
 poly([B,E,D],wash(...E,...A,'#ffffff0a','#41172e23'))
 path('M'+B+'L'+D,null,'#49252223',1.2)
 path('M'+A+'L'+E,null,'#fffbe873',1.2)
 path('M'+B+'L'+A+'L'+D,null,'#50243d51',3)
 const cx=(E[0]+A[0])*.5,cy=(E[1]+A[1])*.5
 c.translate(cx,cy);c.scale(1-Math.max(open,0)*.66,1+Math.min(open,0)*.66)
 c.globalAlpha=1-ease(v/.86)
 c.save();c.translate(0,-15);c.scale(.9,.9);stamp(i);c.restore()
 type(names[i],0,62,33,'pen',navy,'center')
 star(-62,-38,7,navy);star(56,12,5,navy)
 c.restore()
 c.lineWidth=1.3;c.strokeStyle='#fffad88a';c.stroke(shape)
 if(state==='color'&&hover===i&&!busy){c.fillStyle='#fff9e41e';c.fill(shape)}
 if(state==='color')hits[i]=shape
}
function inside(i,top){
 let {a,b,A,B,D}=geometry(i)
 let P=open>0?[0,B[1]]:[D[0],0],Q=open>0?[A[0],0]:[0,A[1]],O=[0,0]
 if(!top){
 const piece=poly([O,P,Q],flap>0&&i===selected?colors[chosen]:cream,'#917755',1.2)
 if(i===selected&&flap>0)star((P[0]+Q[0])/3,(P[1]+Q[1])/3,18,navy)
 hits[i]=piece
 }
 if((i===selected&&flap>0)!==top)return
 let f=top?flap:0
 let x=P[0]+Q[0],y=P[1]+Q[1],den=x*x+y*y
 let t=(1-Math.cos(f*PI))*x*y/den
 let tip=[t*y,t*x]
 c.save()
 if(top){c.shadowColor='#28163966';c.shadowBlur=13*d*s;c.shadowOffsetY=8*d*s}
 let piece=poly([tip,P,Q],f>.5?colors[chosen]:i===hover&&!busy?'#fff0a9':cream,'#ae947488',1.4)
 c.clip(piece)
 poly([tip,P,Q],wash(...tip,x*.5,y*.5,'#30113625','#ffffff38'))
 const u=(P[0]+Q[0]+tip[0])*.333,v=(P[1]+Q[1]+tip[1])*.333
 c.translate(u,v)
 if(f<.5){
 c.globalAlpha=clamp(Math.abs(open)*1.6-.6)*clamp(1-f*2)
 type(digits()[i],0,17,54,'serifPoster',navy,'center')
 }else star(0,0,18,navy)
 c.restore()
}
function note(){
 c.save()
 c.translate(0,15*(1-card));c.rotate(-.058*card)
 c.scale(.8+.2*card,card)
 c.shadowColor='#07194777';c.shadowOffsetX=6*s*d;c.shadowOffsetY=13*s*d;c.shadowBlur=21*s*d
 box(-208,-147,416,294,cream);c.shadowColor='transparent'
 box(-208,-147,416,12,colors[chosen]);box(-208,135,416,12,colors[chosen])
 type('S N A G G B O A R D    /    '+String(result+1).padStart(2,'0'),0,-106,13,'mono',navy,'center')
 c.save();c.translate(0,-59);c.scale(.65,.65);stamp(chosen);c.restore()
 star(-85,-60,9,red);star(83,-54,7,red)
 type(tips[result][0],0,17,45,'serifPoster',red,'center',376)
 type(tips[result][1],0,65,26,'pen',navy,'center',366)
 type(tips[result][2],0,98,26,'pen',navy,'center',366)
 c.restore()
}
function paint(){
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
 c.save();c.translate(w/2,h/2);c.scale(s,s)
 type('S N A G G B O A R D    ✳    J S U',0,-291,14,'mono',cream,'center')
 type('Campus Fortune',0,-240,53,'serifPoster',cream,'center',433)
 c.save();c.rotate(-.047+.047*Math.abs(open))
 hits=[]
 c.lineJoin='round';c.lineCap='round'
 c.save();c.globalAlpha=1-.5*card
 const backing=[]
 for(let i of [0,1,3,2]){
  const {B,D,E}=geometry(i)
  backing.push(...(i===0||i===3?[D,E,B]:[B,E,D]))
 }
 poly(backing,'#ae9e82')
 if(Math.abs(open)>.01)for(let i=0;i<4;i++)inside(i,false)
 for(let i=0;i<4;i++)pocket(i)
 if(flap>0)inside(selected,true)
 c.restore()
 c.restore()
 if(card>.001)note()
 let label=busy?clock:state==='color'?'pick a color':state==='number'?'choose a number':state==='flap'?'lift a flap':'tap to play again'
 type(label,0,276,38,'pen',cream,'center',420)
 if(!busy){let delta=c.measureText(label).width/2+27;star(-delta,265,6,gold);star(delta,265,6,gold)}
 c.restore()
}
function layout(){w=innerWidth;h=innerHeight;d=Math.min(devicePixelRatio,2.5);s=Math.min(w/524,h/664,1.33);cv.width=w*d;cv.height=h*d;paint()}
function announce(){
 const text=state==='color'?'Pick a color. 1 Coral, 2 Gold, 3 Mint, 4 Lilac.':state==='result'?tips[result].join(' ')+' Tap to play again.':(state==='number'?'Choose a number. ':'Lift a flap. ')+digits().join(', ')
 statusBox.textContent=text;cv.setAttribute('aria-label',text)
}
function tween(duration,step){
 return new Promise(resolve=>{
 if(reduced.matches){step(1);paint();resolve();return}
 const t=performance.now()
 function run(now){let q=clamp((now-t)/duration);step(q);paint();if(q<1)requestAnimationFrame(run);else resolve()}
 requestAnimationFrame(run)
 })
}
async function count(list){
 for(let j=0;j<list.length;j++){
 let a=open,b=a>0?-1:1
 clock=list[j];rustle(true)
 await tween(a===0?410:334,q=>{open=mix(a,b,ease(q))})
 }
}
async function choose(i){
 if(busy||i<0)return
 unlock();busy=true;hover=-1;clock=''
 if(state==='color'){
 chosen=i;await count(names[i].toUpperCase().split(''));state='number'
 }else if(state==='number'){
 number=digits()[i];await count(Array.from({length:number},(_,j)=>String(j+1)));state='flap'
 }else if(state==='flap'){
 selected=i
 result=(Math.floor(Math.random()*8)+chosen+number+digits()[i])%8
 if(result===previous)result=(result+1)%8
 previous=result;rustle(true)
 await tween(550,q=>flap=ease(q));rustle(false)
 await tween(435,q=>card=ease(q));state='result'
 }else{
 rustle(true);const old=open
 await tween(630,q=>{card=1-ease(q*2);flap=1-ease(q*2);open=old*(1-ease(q*2-1))})
 state='color'
 }
 busy=false;paint();announce()
}
function hit(e){
 if(state==='result')return 0
 const x=(e.clientX-w/2)/s,y=(e.clientY-h/2)/s,a=.047*(1-Math.abs(open))
 let u=x*Math.cos(a)-y*Math.sin(a),v=x*Math.sin(a)+y*Math.cos(a)
 if(Math.abs(u)>232||Math.abs(v)>228)return -1
 return (u>=0?1:0)+(v>=0?2:0)
}
cv.onpointermove=e=>{if(!busy&&e.pointerType==='mouse'){let i=hit(e);if(i!==hover){hover=i;paint()}cv.style.cursor=i<0?'default':'pointer'}}
cv.onclick=e=>choose(e.detail?hit(e):0)
cv.onkeydown=e=>{
 if(e.repeat||busy)return
 let i=state==='color'?+e.key-1:digits().indexOf(+e.key)
 if(e.key===' '||e.key==='Enter'){e.preventDefault();choose(hover>=0?hover:0)}
 else if(i>=0&&i<4)choose(i)
}
Promise.all(['pen','mono','serifPoster'].map(f=>document.fonts.load('30px '+f))).then(()=>{layout();announce();window.onresize=layout})
