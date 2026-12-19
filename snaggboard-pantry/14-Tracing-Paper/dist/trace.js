const cv=document.querySelector('canvas'),c=cv.getContext('2d'),PI=Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b))
const navy='#141f3a',red='#f04626',cream='#fff4d7',gold='#ffbe2b',W=440,H=550
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let g,w,h,d,s,drag,frame,ac,noise,master,last=-100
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
const green='#17695b',blue='#23479d',chalk='#fffbee',marker='#d62621'
const M=406,T=407,Y=100,base=surface(W*3,H*3),vellum=surface(M*3,T*3),blur=surface(W*2,H*2)
function tree(x,y,r){
 g.save();g.translate(x,y);g.scale(r,r)
 path('M0 0L17 -4L30 0L4 4Z','#85ae61')
 box(-2,-15,4,16,navy)
 path('M0 -34C-12 -34 -18 -8 -1 -7C16 -6 10 -35 0 -34',green)
 path('M0 -34C-12 -34 -18 -8 -1 -7Z','#3a9a5e');g.restore()
}
function hall(x,y,a,b){
 g.save();g.translate(x,y);g.scale(a,a)
 path('M-48 0L-23 -15H72L48 0Z','#7ea963')
 box(-48,-35,96,35,b)
 path('M48 0L62 -10V-43L48 -35Z','#9c3624')
 for(let x=-41;x<48;x+=15){box(x,-26,7,16,cream);box(x+1,-25,5,11,navy)}
 path('M-53 -34L-35 -51H44L67 -43L50 -34Z',navy)
 path('M-53 -34L-35 -51H44L28 -34Z','#365998')
 box(-52,-35,102,4,cream)
 box(-13,-28,26,28,navy);box(-19,-28,6,28,cream);box(13,-28,6,28,cream)
 path('M-29 -26L0 -47L29 -26Z',cream)
 path('M-18 -29L0 -41L18 -29Z',b)
 box(-24,-3,48,5,cream)
 g.restore()
}
function truck(x,y,k){
 g.save();g.translate(x,y);g.rotate(-.1)
 box(-28,-24,51,28,k,3,navy);path('M23 -15H33L41 -4V4H23Z',cream,navy,2)
 box(-20,-17,33,13,navy)
 for(let j=0;j<6;j++)box(-22+j*6,-20,6,7,j%2?k:cream,1)
 for(let x of [-17,28]){dot(x,5,6,navy);dot(x,5,2,cream)}
 g.restore()
}
function printMap(){
 g=base.getContext('2d');g.scale(3,3);g.lineCap=g.lineJoin='round'
 box(0,0,W,H,cream)
 type('SNAGGBOARD   /   JSU',19,28,15,'mono')
 type('Yard Fest',15,84,66,'serifPoster',blue,'left',282)
 type('APR 17',419,52,26,'block',navy,'right')
 type('SATURDAY',419,76,14,'mono',navy,'right')
 star(316,56,14,red)
 g.save();g.translate(17,Y);g.beginPath();g.rect(0,0,M,T);g.clip()
 box(0,0,M,T,'#b9d77c')
 path('M-18 119Q140 89 231 0H420V66Q232 68 110 188Z','#9fc86c')
 path('M0 286Q163 292 198 405H0Z','#a1ca6a')
 path('M414 232Q314 235 295 309T221 420H420Z','#83c6d7')
 path('M-25 345L118 345Q159 345 159 300V154Q159 126 188 126H423M69 429V276Q69 236 107 236H263Q338 236 338 175V-10M-10 78H160M212 234Q210 310 300 361L380 410',null,'#fff1c8',19)
 path('M-10 355H123Q169 355 169 300V253M200 126H410',null,'#e1cd96',2)
 path('M277 335L316 360',null,'#9b5a33',29)
 for(let i=0;i<7;i++)path('M'+(269+i*6)+' '+(346+i*3.9)+'l15 -23',null,'#ffbc56',4)
 for(let [x,y,r] of [[20,55,1],[38,63,.7],[115,66,1.2],[130,56,.8],[380,58,.9],[355,44,.68],[108,144,1],[130,166,.85],[25,264,1.1],[39,281,.7],[106,310,.9],[123,316,.69],[201,374,1.4],[228,384,.84],[249,392,.6],[15,395,1.2],[43,388,.8],[370,195,1.1],[384,212,.8],[289,185,.8],[264,182,.65],[234,159,1],[215,166,.63],[28,168,.8],[34,187,.6],[281,276,.96],[259,285,.65]])tree(x,y,r)
 hall(212,86,1.14,'#e85d36');hall(71,216,.79,'#ef8844')
 hall(357,314,.65,'#ea5754')
 truck(297,79,gold);truck(364,100,red)
 for(let i=0;i<3;i++){
 let x=40+i*40
 box(x-17,303,34,23,cream)
 path('M'+(x-21)+' 306l21 -19l21 19Z',[red,blue,gold][i]);box(x-10,313,20,13,navy)
 }
 g.save();g.translate(207,236);g.scale(1,.63);dot(0,0,43,'#eac999');dot(0,0,36,cream);dot(0,0,31,'#378ec2');dot(0,0,24,'#7cd8e7');g.restore()
 box(204,210,6,29,cream);path('M187 211Q207 245 227 211Z',chalk)
 path('M190 211Q198 188 206 211Q217 187 224 211M207 211V188',null,'#faffff',3)
 g.save();g.translate(310,209)
 box(-45,-44,92,48,navy,2);box(-32,-38,66,34,'#ff8964')
 for(let x of [-39,40])for(let y of [-30,-13]){dot(x,y,6,cream);dot(x,y,4,navy)}
 box(-48,-1,99,9,blue);star(0,-21,15,cream)
 for(let j=0;j<6;j++)dot(-26+j*11,-43,3,gold)
 g.restore()
 for(let i=0;i<10;i++)star(312+i*9,381+Math.sin(i*12)*9,2,cream)
 g.restore()
 type('FESTIVAL MAP',18,534,15,'mono');type('JACKSON, MS',422,534,15,'mono',navy,'right')
 path('M145 529H295',null,navy,1.4)
 const b=blur.getContext('2d');b.filter='blur(4px)';b.drawImage(base,0,0,2*W,2*H)
}
function trace(){
 g=vellum.getContext('2d');g.scale(3,3);g.lineCap=g.lineJoin='round'
 box(0,0,M,T,'rgba(255,254,241,.38)')
 const a=g.getImageData(0,0,M*3,T*3)
 for(let j=3;j<a.data.length;j+=4)a.data[j]+=(Math.random()-.5)*40
 g.putImageData(a,0,0)
 for(let i=0;i<1800;i++){
 let x=Math.random()*M,y=Math.random()*T
 path('M'+x+' '+y+'l'+(Math.random()*6-3)+' '+(Math.random()*4-2),null,'#fff9ef60',.44)}
 g.setLineDash([8,8])
 path('M72 346Q165 359 158 286Q157 243 156 219Q149 121 188 124Q239 121 296 126Q372 123 371 181Q373 238 313 237',null,marker,4.4)
 g.setLineDash([])
 path('M145 284L158 272L169 284M246 115L260 124L246 134M321 227L308 237L320 245',null,marker,4)
 for(let [x,y,n] of [[71,346,1],[300,126,2],[287,236,3]]){
 dot(x,y,15,marker);type(n,x,y+7,21,'pen',cream,'center')}
 for(let [x,y,label,angle] of [[94,385,'meet here',-.06],[288,38,'lunch!',-.08],[240,283,'live music',-.09]]){
 g.save();g.translate(x,y);g.rotate(angle)
 g.textAlign='left';g.font='31px pen';g.lineWidth=4;g.strokeStyle='#fff9e4d9';g.strokeText(label,0,0)
 type(label,0,0,31,'pen',navy);g.restore()}
 path('M112 390Q157 383 199 383M304 40Q282 38 287 60L280 53M287 60L295 50M259 289Q301 276 348 277',null,marker,2.6)
 path('M48 108Q75 90 89 115Q92 133 74 137L60 140Q32 135 48 108Z',null,marker,2)
 path('M54 117H72Q72 131 63 131Q54 131 54 117M72 119Q82 118 77 124L71 125M52 132H76M59 113L58 109M65 113L64 108',null,navy,2.3)
 type('coffee?',18,168,25,'pen',navy)
 path('M160 71Q210 71 242 56',null,navy,1.7)
 type('the yard',156,53,25,'pen',navy)
 for(let x of [13,M-13])for(let y of [13,T-13])path('M'+(x-6)+' '+y+'h12M'+x+' '+(y-6)+'v12',null,navy,1)
 g.strokeStyle='#fffcf0e0';g.lineWidth=2;g.strokeRect(0,0,M,T)
 g=c
}
let x=0,y=0,lift=0,ready=false
const angle=-.036
function paint(){
 if(!ready)return
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
 c.save();c.translate(w/2,h*.464);c.rotate(angle);c.scale(s,s);c.translate(-W/2,-H/2)
 c.shadowColor='#08173d80';c.shadowBlur=d*s*16;c.shadowOffsetY=11*d*s;c.shadowOffsetX=5*d*s
 c.drawImage(base,0,0,W,H);c.shadowColor='transparent'
 const theta=clamp(x*.00021+y*.0001,-.11,.11)+lift*.024
 const bend=lift*13
 c.save();c.translate(17+x+M/2,Y+y+T/2);c.rotate(theta);c.translate(-M/2,-T/2)
 const outline=new Path2D()
 outline.moveTo(0,0);outline.lineTo(M,0);outline.quadraticCurveTo(M-bend,T*.49,M,T-bend)
 outline.quadraticCurveTo(M*.55,T+bend*.5,0,T);outline.quadraticCurveTo(-bend,T*.48,0,0);outline.closePath()

 c.save()
 const region=new Path2D();region.rect(-600,-600,1800,1800);region.addPath(outline);c.clip(region,'evenodd')
 c.shadowColor='rgba(10,21,51,.47)';c.shadowBlur=d*s*(4+lift*17);c.shadowOffsetY=d*s*(3+lift*17);c.shadowOffsetX=d*s*(3+lift*8)
 c.fillStyle='#fff';c.fill(outline);c.restore()
 c.save();c.clip(outline)
 c.translate(M/2,T/2);c.rotate(-theta);c.translate(-17-x-M/2,-Y-y-T/2)
 c.globalAlpha=.42+lift*.55;c.drawImage(blur,0,0,W,H);c.globalAlpha=1
 c.restore()
 c.save();c.clip(outline)
 c.drawImage(vellum,-bend*.5,0,M+bend*.5,T)
 let light=c.createLinearGradient(0,T*.46,M*.18,T)
 light.addColorStop(0,'#ffffff00');light.addColorStop(.69,'rgba(255,255,255,'+(.03+lift*.19)+')');light.addColorStop(.89,'rgba(85,73,66,'+lift*.08+')');light.addColorStop(1,'#ffffff38')
 box(-15,0,M+30,T+10,light)
 c.restore();c.strokeStyle='#fff9';c.lineWidth=.9;c.stroke(outline)
 box(M-24,T*.5-33,47,66,red,[1,8,8,1])
 path('M391 202H415M398 195L391 202L398 209M408 195L415 202L408 209',null,cream,2.6)
 c.restore();c.restore()
 type(Math.hypot(x,y)>35?'tap to line it up':'slide the tracing paper',w/2,h*.464+s*H/2+Math.min(65,h*.085),Math.min(33,w*.065,h*.043),'pen',cream,'center',w*.91)
}
function layout(){
 w=innerWidth;h=innerHeight;d=Math.min(2.5,devicePixelRatio);s=Math.min(w*.79/W,h*.718/H,1.18)
 cv.width=w*d;cv.height=h*d;paint()
}
function glide(tx,ty){
 cancelAnimationFrame(frame);let a=x,b=y,l=lift,t=performance.now(),ms=reduced.matches?1:310+Math.hypot(tx-x,ty-y)*.76
 function step(now){
 let v=clamp((now-t)/ms),q=.5-.5*Math.cos(v*PI)
 x=a+(tx-a)*q;y=b+(ty-b)*q;lift=l*(1-v)+(.96-l)*Math.sin(v*PI)
 if(Math.hypot(tx-a,ty-b)>10&&v>.09&&v<.89&&now-last>92)rustle(false)
 paint();if(v<1)frame=requestAnimationFrame(step);else{rustle(true);lift=0;paint()}
 }
 frame=requestAnimationFrame(step)
}
function toggle(){if(Math.hypot(x,y)>35)glide(0,0);else glide(-370,-19)}
cv.onpointerdown=e=>{
 if(!ready||drag||e.button!==0)return
 unlock();cancelAnimationFrame(frame);cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:x,b:y,moved:false}
 let t=performance.now(),v=lift
 function rise(now){lift=reduced.matches?1:v+(1-v)*clamp((now-t)/155);paint();if(lift<1)frame=requestAnimationFrame(rise)}
 frame=requestAnimationFrame(rise)
}
cv.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 let dx=(e.clientX-drag.x)/s,dy=(e.clientY-drag.y)/s
 if(Math.hypot(dx,dy)>6)drag.moved=true
 if(!drag.moved)return
 x=clamp(drag.a+dx,-378,378);y=clamp(drag.b+dy,-267,245)
 if(performance.now()-last>74)rustle(false);paint()
}
cv.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return
 const a=drag;drag=null;cv.style.cursor='grab'
 if(!a.moved)toggle()
 else if(Math.hypot(x,y)<38)glide(0,0)
 else glide(x,y)
}
cv.onpointercancel=()=>{drag=null;glide(0,0)}
cv.onkeydown=e=>{
 if(e.repeat)return
 if(['Enter',' ','Home','ArrowLeft','ArrowRight'].includes(e.key)){
 e.preventDefault();unlock()
 if(e.key==='Home')glide(0,0);else if(e.key.startsWith('Arrow'))glide(e.key==='ArrowLeft'?-370:370,-20);else toggle()
 }}
cv.onclick=e=>{if(!e.detail&&!drag){unlock();toggle()}}
Promise.all(['mono','pen','block','serifPoster'].map(f=>document.fonts.load('30px '+f))).then(()=>{
 printMap();trace();ready=true;layout();window.onresize=layout
})
