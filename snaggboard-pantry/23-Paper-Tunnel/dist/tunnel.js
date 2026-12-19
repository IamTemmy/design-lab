const $=s=>document.querySelector(s),stage=$('#stage'),scene=$('#scene'),hint=$('#hint'),tilt=$('#tilt'),sound=$('#sound')
const {PI,sin,cos,abs,min,max,exp,hypot}=Math
let seed=245,rand=()=> (seed=seed*16807%2147483647)/2147483647
let c,layers=[],navy='#172445',ink='#101932',gold='#ffda80',paper='#ffefd1'
function path(d,f){c.fillStyle=f;c.fill(new Path2D(d),'evenodd')}
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(x,y,w,h,f,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,PI*2);c.fillStyle=f;c.fill()}
function round(x,y,r,f){oval(x,y,r,r,f)}
function grad(y,Y,...cols){let g=c.createLinearGradient(0,y,0,Y);cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s));return g}
function local(x,y,s,a,fn){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()}
function grain(s){
 let {width:w,height:h}=c.canvas,p=c.getImageData(0,0,w,h),d=p.data
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;let v=(rand()+rand()+rand()-1.5)*s;d[i]+=v;d[i+1]+=v;d[i+2]+=v}
 c.putImageData(p,0,0)
}
function layer(fn){
 let el=document.createElement('canvas');el.width=el.height=1200;c=el.getContext('2d');c.scale(1.2,1.2)
 c.beginPath();c.roundRect(0,0,1000,1000,9);c.clip();fn()
 c.globalCompositeOperation='source-atop'
 for(let j=0;j<12500;j++){let x=rand()*1000,y=rand()*1000;oval(x,y,.45,rand()*4,rand()<.5?'#fff4e41c':'#17081a13',rand()*PI)}
 grain(29);layers.push(el)
}
function ring(r,f,phase=0){
 let d='M-5 -5H1005V1005H-5Z'
 for(let j=0;j<300;j++){let a=j*PI/150,b=r*(1+.041*sin(5*a+phase)+.029*cos(3*a-1+phase)+.015*sin(9*a+phase))
 d+=(j?'L':'M')+(500+b*cos(a))+' '+(496+b*sin(a))}
 path(d+'Z',f)
}
function star(x,y,s,f){local(x,y,s,0,()=>path('M0 -1Q.09 -.08 .8 0Q.08 .09 0 1Q-.09 .08 -.8 0Q-.08 -.1 0 -1',f))}
function leaves(x,y,s,a,f){
 local(x,y,s,a,()=>{path('M0 0Q0 -50 14 -96Q4 -46 3 0Z',f)
 for(let i=0;i<5;i++)for(let sign of [-1,1]){let t=i*16;local(t*.12,-10-t+(sign>0?6:0),1-i*.095,sign*.91+.16,()=>path('M0 0Q-16 -15 0 -40Q13 -17 0 0',f))}
 oval(14,-96,6,18,f,.3)})
}
function trees(x,y,w,s,f){
 for(let i=0;i<w/8;i++){let u=x+rand()*w,h=(.3+rand())*s;rect(u,y-h,5,h+30,f);for(let j=0;j<10;j++)round(u+(rand()-.5)*h*.53,y-h+rand()*h*.64,h*(.1+rand()*.19),f)}
}
function shine(x,y,r){let g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,'#fff5aeaf');g.addColorStop(.34,'#ffba573a');g.addColorStop(1,'#ffae4400');round(x,y,r,g)}
c=document.createElement('canvas').getContext('2d');c.canvas.width=c.canvas.height=300;rect(0,0,300,300,'#888');grain(107);document.body.style.setProperty('--grain','url('+c.canvas.toDataURL()+')')
// Twilight
layer(()=>{
 rect(0,0,1000,1000,grad(65,606,'#243364','#88558b','#f78872','#ffd37c'))
 for(let i=0;i<310;i++){let x=rand()*1000,y=rand()*430;round(x,y,rand()*1.7,'#fff3c9b0');if(i%13===0)star(x,y,rand()*6+3,paper)}
 shine(387,337,148);round(387,337,63,'#fff4be')
 for(let [x,y,s] of [[200,354,1],[315,381,.65],[572,309,.87],[670,343,.6],[280,421,.7],[612,403,1.3]])local(x,y,s,0,()=>path('M0 0Q30 -8 55 -7 Q80 -30 97 -16Q124 -46 150 -11Q183 -14 196 0Z','#ffd5a9b0'))
 for(let [x,y,s] of [[572,295,1],[604,269,.74],[629,304,.57]])local(x,y,s,-.21,()=>path('M-20 -6Q-6 -6 0 0Q9 -10 22 -7Q9 -5 0 5Q-8 -4 -20 -6',navy))
})
layer(()=>{
 path('M0 440 Q170 388 326 490 T670 454 Q812 350 1000 452V1000H0Z','#b55a72')
 trees(0,545,1000,65,'#854565')
 rect(0,529,1000,500,'#854565')
 balloons()
})
// Brick campus and clock
layer(()=>{
 for(let x of [664]){
 rect(x,492,216,131,'#9b4351');path('M'+(x-9)+' 495l40 -45h160l36 45Z',navy)
 for(let i=0;i<6;i++)for(let y of [514,555])rect(x+17+i*32,y,13,24,rand()<.7?gold:navy)
 }
 let brick='#bc5140',trim='#ffcf91'
 rect(304,473,392,156,brick);path('M288 471L344 417H656L712 471Z',navy)
 rect(298,468,404,8,trim)
 for(let x of [324,358,392,594,628,662])for(let y of [493,545]){
 rect(x-2,y-4,21,38,'#743140');rect(x,y,17,31,gold);rect(x+7,y,2,31,navy);rect(x,y+12,17,2,navy);rect(x-3,y+31,23,4,trim)}
 rect(456,358,88,99,'#9c4142');rect(464,322,72,72,brick)
 rect(460,314,80,10,trim);rect(460,387,80,7,trim)
 path('M453 315L481 278L500 214L519 278L547 315Z',navy)
 path('M500 214V315H469L486 278Z','#344369')
 rect(498,199,4,30,navy);round(500,199,5,gold)
 round(500,355,27,navy);round(500,355,22,paper)
 for(let i=0;i<12;i++)round(500+18*sin(i*PI/6),355+18*cos(i*PI/6),1.25,navy)
 path('M488 347L500 353L511 340L514 342L501 358L487 350Z',navy)
 rect(407,470,186,130,'#743342')
 for(let x of [433,500,567]){round(x,544,21,gold);rect(x-21,544,42,47,gold);rect(x-1,525,3,67,brick);rect(x-21,544,42,3,brick)}
 for(let x of [410,454,534,578]){
 rect(x,476,12,118,trim);rect(x-4,476,20,12,paper);rect(x-4,582,20,12,paper);rect(x,488,4,94,paper)}
 path('M390 479L500 408L610 479Z',paper);path('M412 472L500 419L588 472Z',brick);round(500,452,12,trim)
 for(let j=0;j<5;j++)rect(398-j*6,594+j*7,204+j*12,6,trim)
 rect(0,628,1000,382,'#537d73');trees(225,640,65,108,"#365268");trees(718,637,40,110,"#365268")
 fair()
})
layer(()=>{
 path('M0 545Q300 620 467 630C660 659 634 558 1000 571V1000H0Z','#346965')
 path('M466 627C701 685 208 689 480 862L762 870C304 706 769 669 540 627Z','#f2ae68')
 path('M502 628C695 681 268 710 592 862H631C293 710 715 681 502 628','#ffd68c')
 for(let [x,y,s] of [[385,659,1],[652,647,.85],[600,705,1.39],[344,734,1.54]]){
 local(x,y,s,0,()=>{rect(-3,-85,6,88,navy);rect(-7,-17,14,20,navy);round(0,-92,11,gold);path('M-14 -99L0 -110L14 -99Z',navy);shine(0,-91,37)})}
 pond()
 
})
layer(()=>{
 const f='#154356'
 ring(398,f,1)
 for(let s of [-1,1]){
 c.save();c.translate(500,0);c.scale(s,1)
 path('M255 820Q333 536 208 413Q283 452 294 521Q317 357 246 243Q306 288 325 402L441 247L361 437L321 746Z',f)
 for(let j=0;j<80;j++){
 let a=rand()*1.66,r=345+rand()*56
 round(r*cos(a),480-r*sin(a),16+rand()*33,f)}
 for(let i=0;i<16;i++)leaves(260+rand()*105,717+rand()*81,.55+rand()*.74,rand()*2-1.5,f)
 c.restore()}
 path('M0 622Q248 685 455 832L691 819Q818 674 1000 652V1000H0Z',f)
})
layer(()=>{
 let f='#142b48'
 ring(425,f,3.4)
 for(let s of [-1,1]){
 c.save();c.translate(500,0);c.scale(s,1)
 path('M316 745Q431 388 161 214Q279 260 355 373Q360 266 305 165Q454 265 409 586L420 809Z',f)
 for(let j=0;j<26;j++){
 let a=rand()*1.48
 leaves(407*cos(a),490-407*sin(a),.52+rand()*.68,-PI*.5-a+rand()*.81,f)}
 for(let j=0;j<37;j++){
 let x=62+rand()*321,y=874-x*.34+rand()*35
 leaves(x,y,.5+rand()*.94,rand()*1.7-1.1,f)}
 c.restore()}
 path('M0 712Q480 928 1000 698V1000H0Z',f)
 for(let i=0;i<50;i++){let x=rand()*790+105,y=700+rand()*117;round(x,y,rand()*2.3+1,gold);if(i%4===0)shine(x,y,13)}
})
layer(()=>{
 ring(404,grad(0,920,'#173051','#0e1a35'),1.1)
 for(let i=0;i<60;i++){let a=rand()*PI*2
 leaves(500+425*cos(a),500+425*sin(a),.45+rand()*.67,-PI/2+a+rand()-.5,ink)}
})
layer(()=>{
 ring(394,grad(0,1000,'#fff7df','#eedab6'),.7)
})
let audio,gain,mute=false
function enable(){
 if(mute)return
 try{if(!audio){
 audio=new (window.AudioContext||window.webkitAudioContext)()
 let src=audio.createBufferSource(),buf=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate),b=buf.getChannelData(0),r=0
 for(let i=0;i<b.length;i++){if(rand()<.001)r=rand();r*=.98;b[i]=(rand()-.5)*(.38+r)}
 src.buffer=buf;src.loop=true;let filter=audio.createBiquadFilter();filter.type='bandpass';filter.frequency.value=1280;filter.Q.value=.64;gain=audio.createGain();gain.gain.value=0;src.connect(filter).connect(gain).connect(audio.destination);src.start()
 }
 audio.resume();sound.setAttribute('aria-pressed','true')
 }catch{}
}
function hush(v){
 if(!gain||mute)return
 let t=audio.currentTime;gain.gain.cancelScheduledValues(t);gain.gain.setTargetAtTime(v*.031,t,.025);gain.gain.setTargetAtTime(0,t+.055,.045)
}
sound.onclick=()=>{mute=sound.getAttribute('aria-pressed')==='true';if(mute){hush(0);sound.setAttribute('aria-pressed','false')}else{enable();hush(.45)}}
function line(x,y,X,Y,w,f){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function balloons(){
 for(let [x,y,s] of [[817,254,1],[710,167,.48],[891,366,.36],[185,247,.46]]){
 local(x,y,s,0,()=>{
 path('M-12 61C-20 41 -62 21 -62 -23A62 62 0 0 1 62 -23C62 21 20 41 12 61Z','#ce493b')
 path('M-7 61C-72 -37 -19 -85 0 -85C19 -85 72 -37 7 61Z',gold)
 path('M-3 61Q-23 -51 0 -85Q23 -51 3 61Z','#e25633')
 line(-11,60,-8,76,2,ink);line(11,60,8,76,2,ink);rect(-10,75,20,14,navy);rect(-12,74,24,4,paper)
 })}
}
function fair(){
 local(143,511,1,0,()=>{
 for(let i=0;i<2;i++){c.beginPath();c.arc(0,0,89-i*17,0,PI*2);c.lineWidth=4;c.strokeStyle=navy;c.stroke()}
 for(let i=0;i<12;i++){let a=i*PI/6,u=89*cos(a),v=89*sin(a);line(0,0,u,v,2,navy)
 round(u,v,4,paper);rect(u-9,v+4,18,16,gold);rect(u-11,v+14,22,8,'#d1463b');rect(u-12,v+2,24,4,navy)}
 for(let s of [-1,1])line(0,0,s*38,119,9,navy)
 round(0,0,14,'#f95436');star(0,0,11,gold)
 })
 for(let x of [84,216,876]){
 rect(x-36,591,72,39,navy);rect(x-27,599,54,17,gold)
 local(x,591,1,0,()=>{path('M-46 0L0 -48L46 0Z','#f95333');path('M-22 0L0 -48L22 0Z',paper);path('M0 -48V-66L26 -59Z',gold)})
 }
}
function pond(){
 path('M0 844Q270 705 536 865Q731 711 1000 795V1000H0Z','#133a50')
 for(let i=0;i<200;i++){let x=rand()*1000;rect(x,843+rand()*157,rand()*46,1.4,'#97d4cd69')}
 for(let [x,y,a] of [[430,892,.32],[585,931,-.26],[261,912,-.12],[816,866,.05]]){
 local(x,y,1,a,()=>{path('M-52 -14L-24 0L-52 14Q-44 0 -52 -14',gold);oval(0,0,34,13,paper);oval(19,0,12,11,'#f2653a');round(25,-4,2,ink);oval(-9,-3,10,8,'#f2653a');path('M-6 4L-20 20L3 10Z',gold)})}
 for(let x of [118,353,714,934]){oval(x,854,39,10,'#478775');for(let i=-2;i<=2;i++)oval(x+i*5,845,6,15,'#ffa593',i*.53)}
}
function arch(x,y,w,h){
 let p=new Path2D();p.moveTo(x-w/2,y+h/2);p.lineTo(x-w/2,y-h/2+w/2);p.arc(x,y-h/2+w/2,w/2,PI,2*PI);p.lineTo(x+w/2,y+h/2);p.closePath();return p
}
function panel(p,f){c.fillStyle=f;c.fill(p)}
// Library
layer(()=>{
 rect(0,0,1000,1000,grad(0,1000,'#311a2d','#a05132','#351927'))
 for(let i=0;i<9;i++)panel(arch(500,454,850-i*72,1100-i*78),i%2?'#622c2a':'#c47a42')
 panel(arch(500,450,245,423),ink)
 rect(0,640,1000,360,'#804029')
 for(let i=-8;i<=8;i++)line(500+i*32,640,500+i*143,1000,4,'#331727')
 path('M424 646H576L814 1000H186Z','#a12d31');path('M437 646H563L773 1000H227Z','#e8a555');path('M445 646H555L750 1000H250Z','#7c2434')
 for(let i=0;i<6;i++)local(500,669+i*32+i*i*5,.6+i*.21,0,()=>star(0,0,16,gold))
 for(let s of [-1,1]){
 c.save();c.translate(500,0);c.scale(s,1)
 for(let j=0;j<3;j++){
 let x=146+j*123,y=164-j*92,b=699+j*95
 rect(x,y,130,b-y,'#301c2a')
 for(let v=b-22;v>y+36;v-=71){
 for(let u=x+8;u<x+113;){let w=8+rand()*11,h=25+rand()*37
 rect(u,v-h,w-1,h,['#b14c35','#537473','#9e6935','#81323a','#d99042'][floorRand(5)])
 rect(u,v-h+6,w-1,2,gold);rect(u,v-7,w-1,1,gold);u+=w}
 rect(x,v,127,10,'#834124');rect(x,v,127,3,'#efaa62')}
 rect(x-4,y,12,b-y,'#ae6130');rect(x-4,y,3,b-y,gold)
 }
 c.restore()
 }
 for(let [x,y,r] of [[312,245,30],[688,245,30],[500,143,37],[130,399,43],[870,399,43]]){
 line(x,0,x,y,4,ink);shine(x,y,r*4);round(x,y,r,'#ffdc7e');rect(x-r*.74,y-r,1.48*r,10,ink);star(x,y,r,paper)}
})
function floorRand(n){return Math.floor(rand()*n)}
layer(()=>{
 for(let s of [-1,1]){
 c.save();c.translate(500,0);c.scale(s,1)
 rect(193,787,307,213,'#2b1421');rect(165,757,335,36,'#a9502a');rect(165,757,335,7,gold)
 for(let j=0;j<5;j++){let u=200+rand()*25,v=728-j*29;rect(u,v,112,29,j%2?'#2c5158':'#903243');rect(u+7,v+5,105,18,paper)}
 rect(409,587,10,170,gold);oval(414,750,50,10,ink);round(414,587,25,gold);shine(414,587,116);path('M323 582C323 480 505 480 505 582Z','#24665b');rect(323,580,182,6,gold)
 c.restore()
 }
})
// Beyond the window
layer(()=>{
 rect(0,0,1000,1000,grad(0,650,'#081039','#203c77','#795586','#fdad82'))
 for(let i=0;i<1200;i++){let x=rand()*1000,y=rand()*547;round(x,y,rand()*1.85,paper);if(i%49===0)star(x,y,rand()*12+4,paper)}
 for(let i=0;i<3;i++){let u=129+i*110,v=300-i*62;line(u,v,u+129,v-96,2,'#ffedd084');star(u,v,10,paper)}
 shine(665,335,252);round(665,335,93,'#ffefbe')
 path('M0 550L140 359L208 441L263 389L423 538L528 428L695 564L893 386L1000 503V650H0Z','#373467')
 path('M79 444L140 359L187 416L139 389L144 409Z M842 433L893 386L944 443L894 410Z','#de94a3')
 rect(0,589,1000,411,grad(589,1000,'#86618b','#1e4573','#0c1b42'))
 for(let i=0;i<850;i++){let x=rand()*1000,y=590+rand()*410;rect(x,y,rand()*49,rand()*3,abs(x-646)<rand()*117?'#ffcb7b':'#aeaadc74')}
})
layer(()=>{
 for(let s of [-1,1]){c.save();c.translate(500,0);c.scale(s,1);path('M130 609L500 424V644Z',ink)
 for(let i=0;i<75;i++){let x=rand()*331+170,y=609-(x-130)*.49;local(x,y,rand()*.83+.34,0,()=>path('M0 -125L-25 0H25Z',ink))}
 c.restore()}
 local(117,570,.86,0,()=>{
 path('M-39 0L-24 -174H24L39 0Z',paper)
 path('M-28 -140H28L31 -103H-31Z M-34 -72H34L37 -35H-37Z','#df5139')
 rect(-39,-184,78,12,ink);rect(-24,-222,48,38,gold);path('M-37 -222L0 -254L37 -222Z',ink)
 path('M0 -215L102 -246L102 -221L0 -194Z','#ffe39255');shine(0,-202,88);star(0,-202,29,paper)
 })
 local(903,535,1,0,()=>{rect(-61,-74,123,97,'#9a4434');path('M-80 -74L0 -146L80 -74Z',ink);rect(-42,-55,21,29,gold);rect(22,-55,21,29,gold);rect(-12,-35,24,58,ink);shine(30,-42,41)})
 local(445,707,1,0,()=>{path('M-132 0H119L78 38H-91Z',ink);rect(-4,-255,6,261,ink);path('M-13 -244L-13 -12H-139Q-84 -133 -13 -244',paper);path('M9 -209L99 -12H9Z','#f16440');path('M0 -255H-64L0 -233Z',gold);shine(0,0,41)})
})
const screen=document.createElement('canvas');scene.append(screen)
const ctx=screen.getContext('2d'),back=$('#back')
for(let i of [1,2,3,4,5,6,7,9,11]){
 let tmp=document.createElement('canvas');tmp.width=tmp.height=1200;let b=tmp.getContext('2d')
 b.shadowColor='#0e0b27ae';b.shadowBlur=13;b.shadowOffsetY=9;b.drawImage(layers[i],0,0)
 b.shadowBlur=0;b.shadowOffsetY=1.4;b.shadowColor='#ffd3a7';b.drawImage(layers[i],0,0);layers[i]=tmp
}
let x=0,y=0,tx=0,ty=0,level=0,down,origin,tilted=false,transition=null,running=false,last=0
let levels=[1,2.45,24,99],depth=1
const clamp=v=>max(-1,min(1,v))
function draw(i,k,u=500,v=500){
 if(k>10&&i>=4&&i<=7)return
 c.drawImage(layers[i],500-u*k,500-v*k,1000*k,1000*k)
}
function view(scale,u,v,fn){
 c.save();c.translate(500,500);c.scale(scale,scale);c.translate(-u,-v);fn();c.restore()
}
function portal(px,py,w,h,fn){
 c.save();c.clip(arch(px,py,w,h));c.translate(px,py);c.scale(w/1000,w/1000);c.translate(-500,-500);fn();c.restore()
}
function render(){
 c=ctx;c.setTransform(screen.width/1000,0,0,screen.width/1000,0,0)
 const q=min(1,max(0,(depth-1)/1.45)),move=max(0,1-abs(Math.log(depth/2.45))*1.2)
 let outside=max(0,min(1,(7-depth)/4)),a=x*(40+move*244)*outside,b=y*(38+move*245)*outside,center=500+55*min(1,max(0,(depth-2.45)/6))
 c.fillStyle=ink;c.fillRect(0,0,1000,1000)
 view(depth,500+a,center+b,()=>{
 if(depth<26){draw(0,1.14,500-a*.13,500-b*.15);draw(1,1.05);draw(2,1.02);draw(3,1.02)}
 // The entrance is continuous through the tower, bookshelves and lake.
 let w=42+max(0,min(1,(depth-3)/16))*17
 panel(arch(500,555,w+7,72),gold)
 portal(500,555,w,68,()=>{
 rect(-10,-400,1020,1800,'#391e28')
 let s=depth*w/1000,advance=min(1,max(0,(s-1.9)/3.8)),pan=1-advance
 view(1.08,500+x*98*pan,500-56*advance+y*95*pan,()=>{
 draw(8,1)
 portal(500,444,210,350,()=>{
 let k=1.9-.57*advance
 draw(10,k,500+x*208*advance,500+y*165*advance)
 draw(11,k,500+x*210*advance,500+y*190*advance)
 })
 draw(9,1+advance*1.3,500+x*40,500+y*30)
 })
 })
 })
 for(let i=4;i<8;i++){
 let near=(i-3)/4,k=(1.09+near*.02)*depth**(1.62+.45*near)
 if(k<5.2)draw(i,k,500-x*near*46/k,500-y*near*46/k)
 }
}
function resize(){screen.width=screen.height=min(1500,Math.round(stage.clientWidth*min(devicePixelRatio,2)));render()}
function run(){if(!running){running=true;last=performance.now();requestAnimationFrame(frame)}}
function frame(t){
 let dt=min(.08,(t-last)/1000);last=t
 let speed=hypot(x-tx,y-ty)
 x+=(tx-x)*(1-exp(-dt*10));y+=(ty-y)*(1-exp(-dt*10))
 if(transition){
 let u=min(1,(t-transition.time)/transition.duration),s=u*u*(3-2*u)
 depth=transition.from*(levels[level]/transition.from)**s
 hush(.65*sin(PI*u))
 if(u===1){transition=null;origin=null}
 }else if(down)hush(min(1,speed*1.45))
 render()
 if(transition||speed>.0005)requestAnimationFrame(frame);else running=false
}
let labels=['Tap to enter · Drag to look','Drag to look · Tap for library','Tap through the window','Drag to look · Tap to return']
function go(n){
 enable();level=n;tx=ty=0;origin=null
 transition={from:depth,time:performance.now(),duration:n===0?1700:n===1&&depth<2?1150:1950}
 hint.textContent=labels[level];back.hidden=!level;run()
}
back.onclick=()=>go(level-1)
hint.onclick=()=>go((level+1)%4)
stage.onpointerdown=e=>{if(transition||down)return;enable();stage.setPointerCapture(e.pointerId);down={id:e.pointerId,x:e.clientX,y:e.clientY,ox:tx,oy:ty}}
stage.onpointermove=e=>{
 if(!down||down.id!==e.pointerId)return
 let u=e.clientX-down.x,v=e.clientY-down.y
 if(hypot(u,v)>5)down.moved=true
 if(down.moved){let r=(level===1?1.8:3)/stage.clientWidth;tx=clamp(down.ox-u*r);ty=clamp(down.oy-v*r);run()}
}
stage.onpointerup=e=>{if(!down)return;if(!down.moved)go((level+1)%4);down=null}
stage.onpointercancel=()=>down=null
function orientation(e){
 if(!tilted||down||transition||e.gamma==null||e.beta==null)return
 if(!origin)origin=[e.gamma,e.beta]
 tx=clamp((e.gamma-origin[0])/18);ty=clamp((e.beta-origin[1])/18);run()
}
function off(){tilted=false;origin=null;tilt.setAttribute('aria-pressed','false');removeEventListener('deviceorientation',orientation);tx=ty=0;run()}
tilt.onclick=async()=>{
 if(tilted){off();return}
 try{
 if(!window.DeviceOrientationEvent)throw Error()
 if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')throw Error()
 tilted=true;tilt.setAttribute('aria-pressed','true');addEventListener('deviceorientation',orientation)
 setTimeout(()=>{if(tilted&&!origin){off();fallback()}},1900)
 }catch{fallback()}
}
function fallback(){hint.textContent='Tilt unavailable · Drag to explore';setTimeout(()=>hint.textContent=labels[level],2000)}
onresize=resize;resize()
