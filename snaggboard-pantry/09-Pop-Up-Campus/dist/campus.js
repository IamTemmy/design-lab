const cv=document.querySelector('canvas'),c=cv.getContext('2d'),PI=Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n))
function surface(w,h=w){let el=document.createElement('canvas');el.width=w;el.height=h;return el}
const grain=surface(320),gc=grain.getContext('2d'),pixels=gc.createImageData(320,320)
for(let i=0;i<pixels.data.length;i+=4){pixels.data.fill(Math.random()*255,i,i+3);pixels.data[i+3]=255}
gc.putImageData(pixels,0,0);document.body.style.setProperty('--grain','url('+grain.toDataURL()+')')
const ink='#101931',cream='#fff8de',orange='#f45323' 
let g=c
function type(text,x,y,size,font,color=ink,width=355){
 g.fillStyle=color;g.font=size+'px '+font;g.textAlign='center';g.fillText(text,x,y,width)
}
function path(d,color,line,width=2){
 let p=new Path2D(d);if(color){g.fillStyle=color;g.fill(p)}if(line){g.strokeStyle=line;g.lineWidth=width;g.stroke(p)}
}
function dot(x,y,r,col){g.beginPath();g.arc(x,y,r,0,PI*2);g.fillStyle=col;g.fill()}
function star(x,y,r,col){
 g.save();g.translate(x,y);g.scale(r,r)
 path('M0 -1.18 Q.1 -.12 1 0 Q.09 .13 0 1.18 Q-.1 .13 -1 0 Q-.12 -.13 0 -1.18',col)
 g.restore()
}
let ac,noise,gain
function unlock(){
 try{
 if(!ac){
  ac=new AudioContext();gain=ac.createGain();gain.gain.value=.032;gain.connect(ac.destination)
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=noise.getChannelData(0)
  let slow=0,fast=0
  for(let i=0;i<a.length;i++){fast+=.4*(Math.random()*2-1-fast);slow+=.055*(fast-slow);a[i]=fast-slow}
 }
 if(ac.state!=='running')ac.resume().catch(()=>{})
 }catch{}
}
function rustle(t,power,pin=false){
 if(!ac||ac.state!=='running'||!noise)return
 let now=ac.currentTime+t
 for(let i=0;i<(pin?1:5);i++){
  let n=ac.createBufferSource(),e=ac.createGain(),start=now+i*.045+Math.random()*.018
  n.buffer=noise;n.playbackRate.value=pin?.94:.4+Math.random()*.5;n.connect(e).connect(gain)
  e.gain.setValueAtTime(0,start);e.gain.linearRampToValueAtTime(pin?.44:power*(.19+Math.random()*.34),start+(pin?.002:.028))
  e.gain.exponentialRampToValueAtTime(.0001,start+(pin?.051:.195))
  n.start(start,Math.random()*.6,.23)
 }
}
const navy='#112c54',red='#db482b',gold='#ffbc32',ivory='#fff1cc',jade='#147369',dark='#10434a',W=520,H=354
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let w,h,u,d,p=0,opened=false,drag=null,frame=0,anim=null,look=0,target=0,heard=0
function rect(x,y,a,b,k){g.fillStyle=k;g.fillRect(x,y,a,b)}
function grad(y,b,...cols){let v=g.createLinearGradient(0,y,0,b);cols.forEach((col,i)=>v.addColorStop(i/(cols.length-1),col));return v}
function birds(x,y){
 for(let i=0;i<3;i++){g.save();g.translate(x+i*20,y+Math.cos(i*2)*6);g.rotate(-.2);path('M-9 -3Q-3 -4 0 0Q3 -4 9 -3Q3 -1 0 4Q-3 -1 -9 -3',navy);g.restore()}
}
function cloud(x,y,s){
 g.save();g.translate(x,y);g.scale(s,s)
 path('M-59 0Q-56 -9 -35 -8Q-29 -25 -12 -20Q6 -46 26 -15Q43 -16 45 -6Q62 -5 63 0Z',cream);g.restore()
}
function banner(x,y){
 g.save();g.translate(x,y)
 rect(-2,-53,4,54,navy);dot(0,-54,3,gold)
 path('M1 -51L45 -39L1 -27Z',red);type('JSU',15,-36,10,'mono',cream);g.restore()
}
function tower(){
 rect(-30,-126,60,126,red);rect(18,-126,12,126,'#ae392b')
 rect(-32,-129,64,8,ivory);rect(-21,-160,42,31,ivory)
 for(let i=-1;i<=1;i++){dot(i*13,-148,5,navy);rect(i*13-5,-148,10,16,navy)}
 path('M-29 -160L-12 -174L0 -201L12 -174L29 -160Z',navy)
 path('M0 -201L12 -174L29 -160H6Z','#285579')
 dot(0,-201,3,gold);rect(-1,-220,2,20,navy);path('M1 -220Q15 -226 35 -216L28 -209L33 -203Q18 -212 1 -205Z',red)
 dot(0,-95,21,navy);dot(0,-95,17,cream)
 for(let i=0;i<12;i++)dot(Math.sin(i*PI/6)*14,-95+Math.cos(i*PI/6)*14,1,navy)
 path('M-8 -101L0 -95L7 -105',null,navy,2.5);dot(0,-95,2,red)
}
function cover(){
 rect(-260,-354,520,354,ivory)
 g.strokeStyle=navy;g.lineWidth=1.4;g.strokeRect(-247,-341,494,328)
 for(let s of [-1,1]){
 for(let j=0;j<3;j++)rect(s*155-64,-308+j*5,128,1,red)
 star(s*217,-248,10,red);star(s*200,-260,5,navy)
 star(s*199,-108,10,red);star(s*219,-122,5,navy)
 }
 type('S N A G G B O A R D',0,-297,13,'mono',navy)
 type('Greetings from',0,-247,47,'pen',navy)
 type('Jackson State',0,-183,72,'serifPoster',red,433)
 g.save();g.beginPath();g.rect(-190,-178,380,126);g.clip()
 dot(0,-64,100,gold)
 for(let j=0;j<7;j++)rect(-105,-125+j*12,210,j*1.2+1,ivory)
 cloud(-108,-108,.69);birds(83,-137)
 g.save();g.translate(0,-76);g.scale(.44,.44);tower();g.restore()
 path('M-169 -46 Q-161 -92 -120 -74 Q-107 -110 -73 -80 Q-48 -125 -26 -60 L30 -66 Q53 -130 78 -86 Q118 -114 135 -74 Q168 -76 172 -44Z',jade)
 rect(-71,-79,142,36,red);rect(-76,-83,152,5,navy)
 for(let j=-4;j<=4;j++)rect(j*15-3,-72,6,16,ivory)
 path('M-44 -76L0 -100L44 -76Z',cream);path('M-31 -79L0 -95L31 -79Z',navy)
 g.restore();rect(-190,-53,380,2,navy);type('J A C K S O N   •   M I S S I S S I P P I',0,-27,12,'mono',navy)
}
function sky(){
 rect(-260,-354,520,354,ivory)
 rect(-251,-345,502,345,grad(-345,0,'#66c9db','#ffce8e','#ff9267'))
 dot(-105,-222,66,'#ffdf65')
 for(let i=0;i<6;i++)rect(-173,-218+i*10,136,1+i*.72,'#ffc585')
 cloud(-175,-236,.83);cloud(-63,-189,.62);cloud(112,-242,.84);cloud(202,-200,.62);birds(60,-277)
 type('J A C K S O N   S T A T E',0,-310,16,'mono',navy)
 for(let s of [-1,1])star(s*147,-316,6,cream)
 for(let i=-12;i<=12;i++){
 let y=-78-49*Math.sin(i*74)**2
 rect(20*i-10,y,20,-y,'#c07663')
 for(let j=0;j<3;j++)rect(i*20-7+j*5,y+7,3,6,'#ffda8d')
 }
 for(let i=-11;i<=11;i++)dot(21*i,-48,18+Math.sin(i*32)**2*13,'#26706c')
 rect(-251,-52,502,52,jade)
 rect(-251,-46,502,46,grad(-46,0,'#10163200','#11183155'))
}
function quad(){
 rect(-260,0,520,354,ivory);rect(-251,0,502,298,'#9cc364')
 for(let x=-251;x<240;x+=84)rect(x,0,42,298,'#aaca6a')
 path('M-29 87L-62 298H62L29 87Z','#ffdf9b')
 for(let side of [-1,1]){
 g.save();g.scale(side,1)
 path('M20 199 L147 126 H193 L32 242Z','#ffdf9b')
 path('M104 298L239 172L251 196L143 298Z','#ffdf9b')
 g.restore()}
 rect(-251,0,502,68,grad(0,68,'#22301566','#11222100'))
 type('Jackson State',0,338,40,'serifPoster',navy)
 for(let s of [-1,1]){star(s*165,326,8,red);rect(s*210-26,325,52,2,red)}
}
function hall(){
 g.save();g.translate(0,-22);tower();g.restore()
 rect(-104,-67,208,67,'#bd3f2a');rect(-108,-71,216,7,cream)
 for(let i=-6;i<=6;i++)for(let y of [-56,-29]){rect(i*16-5,y,10,20,ivory);rect(i*16-4,y+1,8,16,navy);rect(i*16-4,y+7,8,1,gold)}
}
function front(){
 rect(-62,-72,124,72,'#a93524')
 for(let j=-1;j<=1;j++){rect(j*33-10,-33,20,33,navy);dot(j*33,-33,10,navy);rect(j*33-1,-42,2,42,gold)}
 for(let x of [-55,-23,23,55]){
 rect(x-5,-68,10,65,ivory);rect(x+2,-68,3,65,'#e2bc86')
 for(let y of [-67,-9])rect(x-8,y,16,7,cream)}
 path('M-73 -66V-74L0 -108L73 -74V-66Z',cream)
 path('M-57 -74L0 -101L57 -74Z',navy)
 type('JSU',0,-78,16,'serifPoster',ivory)
 rect(-67,-5,134,5,cream)
}
function dorm(){
 rect(-47,-90,94,90,'#c34a30');rect(-51,-92,102,6,ivory)
 for(let x=-36;x<=36;x+=18)for(let y=-76;y<=-12;y+=25){
 rect(x-5,y,10,18,navy);rect(x-5,y+5,10,1,ivory);rect(x-6,y+17,12,2,ivory)}
 rect(-9,-27,18,27,navy);rect(-13,-28,26,4,gold)
}
function tree(color,light){
 rect(-4,-50,8,50,'#613527')
 path('M0 -99C-23 -98 -33 -59 -27 -39Q-23 -23 0 -23Q24 -23 27 -43C32 -68 18 -100 0 -99Z',color)
 path('M0 -99C-23 -98 -33 -59 -27 -39Q-23 -23 0 -23Z',light)
 path('M0 -8L-2 -41L-15 -58L-1 -47L0 -79L2 -56L14 -69L2 -49L3 -8Z',dark)
}
function lamp(){
 rect(-2,-50,4,50,navy);rect(-5,-5,10,5,navy)
 path('M-10 -59L0 -69L10 -59L7 -42H-7Z',navy)
 path('M-6 -57H6L4 -46H-4Z',gold)
}
function sheet(a,b,x,y,paint){
 g.save();g.transform(a[0],a[1],b[0],b[1],x,y);paint();g.restore()
}
function add(a,b,k=1){return [a[0]+b[0]*k,a[1]+b[1]*k]}
function panel(o,a,b,paint){sheet(a,b,...o,paint)}
function shadow(t){
 g.shadowColor='rgba(6,18,62,.43)';g.shadowBlur=d*u*t*19;g.shadowOffsetX=d*u*t*7;g.shadowOffsetY=d*u*t*14
}
function draw(){
 g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
 const pitch=.25+.32*p,yaw=-.085-.14*p+look*.54*p,theta=p*PI/2
 const X=[Math.cos(yaw),-Math.sin(yaw)*Math.sin(pitch)],Y=[0,Math.cos(pitch)],Z=[Math.sin(yaw),Math.cos(yaw)*Math.sin(pitch)]
 const F=add(Y.map(a=>-a*Math.cos(theta)),Z,Math.sin(theta))
 const offset=H*(Y[1]-Math.max(0,F[1]))/2
 g.save();g.translate(w/2-H*F[0]*u*.4,h/2+u*(offset-35));g.translate(0,u*(1-p)*38);g.scale(u*(1.22-.22*p),u*(1.22-.22*p))
 const O=[0,0],at=(x,z)=>add(add(O,X,x),F,z)
 shadow(1);panel(O,X,Y,()=>rect(-260,-354,520,354,'#c4a778'));shadow(0)
 panel(O,X,Y,sky)
 if(F[1]-X[1]*F[0]/X[0]>0){
 shadow(.65);panel([0,4],X,F,()=>rect(-260,0,520,354,'#bc9864'));shadow(0)
 panel(O,X,F,quad)
 }
 // Each upright follows the front leaf. Return folds join it to the back.
 function stand(x,z,size,paint,height,width,depth=0){
 const base=at(x,z),A=X.map(t=>t*size),B=Y.map(t=>t*size)
 if(p>.05){
 g.save();g.globalAlpha=.18*Math.sin(theta)
 panel(base,A,add(F.map(v=>v*.23*size),A,-.23),paint);g.restore()
 }
 if(depth){
 const top=add(base,B,-height),D=F.map(a=>a*size)
 const side=yaw<0?1:-1
 if(Math.abs(yaw)>.001)panel(add(base,A,side*width),D,B,()=>rect(-depth,-height,depth,height,'#883c35'))
 panel(top,A,D,()=>{rect(-width,-depth,width*2,depth,navy);rect(-width,-4,width*2,4,'#395b79')})
 }else if(p>.2){
 panel(base,A,F.map(a=>a*size),()=>{rect(-8,0,16,5,'#ffefb4');rect(-8,5,16,1,'#647643')})
 }
 panel(base,A,B,paint)
 }
 if(p>.001){
 for(let sign of [-1,1]){
 stand(sign*213,48,1.22,()=>tree(jade,'#319c79'),100,31)
 stand(sign*161,81,1,dorm,91,47,55)
 }
 stand(0,99,1,hall,70,104,69)
 stand(0,127,1,front,69,62,28)
 panel(at(0,127),X,F,()=>{for(let k=0;k<4;k++){rect(-68-k*2,k*6,136+4*k,6,cream);rect(-68-k*2,k*6+4,136+4*k,2,'#ba884e')}})
 for(let s of [-1,1]){
 stand(s*206,155,1.17,()=>tree(dark,jade),100,28)
 stand(s*125,164,.88,()=>tree(jade,'#41a966'),100,28)
 stand(s*79,189,1.32,()=>banner(0,0),54,5)
 stand(s*171,212,.95,()=>tree('#df5728','#ffab2b'),99,28)
 stand(s*78,248,1,lamp,68,10)
 stand(s*218,266,.78,()=>tree(dark,jade),100,28)
 }
 }
 if(F[1]-X[1]*F[0]/X[0]<=0){
 let reverse=F.map(t=>-t)
 shadow(.35);panel([0,4],X,reverse,()=>rect(-260,-354,520,354,'#c8a775'));shadow(0)
 panel(O,X,reverse,()=>{cover();rect(-260,-354,520,354,'rgba(68,27,8,'+(.16*Math.sin(theta))+')')})
 }
 g.restore()
 g.save();g.translate(w/2,h/2);g.scale(u,u)
 type(opened?'drag sideways to look around  ·  tap to close':'pull down or tap to open',0,245+53*p,opened?Math.max(26,15/u):Math.max(31,19/u),'pen',cream,520)
 g.restore();cv.setAttribute('aria-expanded',String(opened))
}
function layout(){
 w=innerWidth;h=innerHeight;d=Math.min(devicePixelRatio,2.5)
 u=Math.min(w/754,h/710,1.53);cv.width=w*d;cv.height=h*d;draw()
}
function set(v){
 p=clamp(v)
 if(Math.abs(p-heard)>.095){heard=p;rustle(0,.22)}
}
function animate(now){
 frame=0
 if(anim){
 let q=clamp((now-anim.time)/anim.duration)
 set(anim.a+(anim.b-anim.a)*(.5-.5*Math.cos(PI*q)))
 if(q>=1){opened=!!anim.b;anim=null;heard=p;rustle(0,.2,true)}
 }
 look+=(target-look)*.17;draw()
 if(anim||Math.abs(target-look)>.001)wake()
}
function wake(){if(!frame)frame=requestAnimationFrame(animate)}
function settle(value){
 target=0;anim={a:p,b:+value,time:performance.now(),duration:reduced.matches?1:190+970*Math.abs(+value-p)};wake()
}
cv.onpointerdown=e=>{
 if(drag||e.button!==0)return
 unlock();anim=null;cv.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:p,mode:''}
}
cv.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 const x=e.clientX-drag.x,y=e.clientY-drag.y
 if(!drag.mode&&Math.hypot(x,y)>5)drag.mode=opened&&p>.98&&Math.abs(x)>Math.abs(y)?'look':'fold'
 if(drag.mode==='look')target=clamp(x/(180*u),-1,1)
 if(drag.mode==='fold')set(drag.start+y/(260*u))
 wake()
}
cv.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(drag.mode==='look'){target=0;wake()}
 else settle(drag.mode?p>.49:!opened)
 drag=null
}
cv.onpointercancel=()=>{drag=null;settle(opened)}
cv.onkeydown=e=>{if(['Enter',' '].includes(e.key)&&!e.repeat){e.preventDefault();unlock();settle(!opened)}}
cv.onclick=e=>{if(!e.detail&&!anim){unlock();settle(!opened)}}
cv.style.cursor='grab'
Promise.all(['serifPoster','mono','pen'].map(f=>document.fonts.load('30px '+f))).then(()=>{layout();window.onresize=layout})
