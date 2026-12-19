const screenCanvas=document.querySelector('canvas'),ctx=screenCanvas.getContext('2d')
const pi=Math.PI,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ink='#101e44',white='#fff9eb',gold='#ffcc34',orange='#ff6338'
function tile(n){const c=document.createElement('canvas');c.width=c.height=n;return c}
const noise=tile(320),ng=noise.getContext('2d'),data=ng.createImageData(320,320)
for(let i=0;i<data.data.length;i+=4){data.data.fill(Math.random()*255,i,i+3);data.data[i+3]=255}
ng.putImageData(data,0,0);document.body.style.setProperty('--grain','url('+noise.toDataURL()+')')
const face=tile(1200),reward=tile(1200),back=tile(1200)
let g
function begin(c){
 g=c.getContext('2d');g.setTransform(3,0,0,3,600,600);g.clearRect(-200,-200,400,400)
 g.lineCap=g.lineJoin='round';g.textAlign='center'
}
function shape(s,color,stroke,width=1){
 let path=new Path2D(s)
 if(color){g.fillStyle=color;g.fill(path)}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(path)}
}
function disk(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
function lettering(str,x,y,size,font,c){g.fillStyle=c;g.font=size+'px '+font;g.fillText(str,x,y)}
function arcText(str,r,size,span,down=false){
 g.font=size+'px block';g.fillStyle=ink;g.strokeStyle=ink;g.lineWidth=1.25
 const widths=[...str].map(l=>g.measureText(l).width/r)
 const gap=(span-widths.reduce((a,b)=>a+b,0))/(str.length-1)
 let a=-span/2
 for(let i=0;i<str.length;i++){
  g.save();g.rotate((a+widths[i]/2)*(down?-1:1))
  g.strokeText(str[i],0,down?r:-r);g.fillText(str[i],0,down?r:-r)
  g.restore();a+=widths[i]+gap
 }
}
function glint(x,y,r,c){g.save();g.translate(x,y);g.scale(r/10,r/10);shape('M0 -13 Q2 -2 10 0 Q2 2 0 13 Q-2 2 -10 0 Q-2 -2 0 -13',c);g.restore()}
function grain(amount){
 g.save();g.globalCompositeOperation='source-atop';g.globalAlpha=amount;g.scale(.36,.36);g.fillStyle=g.createPattern(noise,'repeat');g.fillRect(-600,-600,1200,1200);g.restore()
}
function art(){
 begin(face)
 disk(0,0,199.6,white);disk(0,0,188,ink);disk(0,0,184,gold)
 arcText('SNAGGBOARD',135,44,2.29)
 arcText('FINDERS KEEPERS',144,29,1.92,true)
 for(let j of [-1,1]){
  glint(151*j,-22,14,ink);glint(145*j,58,15,ink);glint(154*j,32,7,white)
 }
 g.save();g.translate(0,3);g.rotate(-.08);g.scale(.91,.91)
 // Mask, ears and cheeks of the raccoon emblem
 for(let j of [-1,1]){
  g.save();g.scale(j,1)
  shape('M40 -64 Q112 -135 101 -55 Q100 -29 85 -17Z',white,ink,8)
  shape('M58 -61 Q97 -99 87 -47 L83 -36Z',ink)
  g.restore()
 }
 shape('M0 -80 C65 -80 83 -42 101 -20 L119 5 L105 4 L124 27 L106 26 L111 40 Q93 66 51 73 Q28 82 0 95 Q-26 82 -51 73 Q-93 66 -111 40 L-106 26 L-124 27 L-105 4 L-119 5 L-101 -20 Q-66 -82 0 -80Z',white,ink,7)
 shape('M-101 -13 Q-59 -87 0 -77 Q62 -81 101 -13 Q53 -52 0 9 Q-50 -52 -101 -13','#a1b8c8')
 shape('M-18 -61 L-5 -47 L3 -58 L15 -45',null,ink,4)
 for(let j of [-1,1]){
  g.save();g.scale(j,1)
  shape('M-1 13 C31 -36 77 -43 102 7 L89 4 L101 21 Q70 65 24 36 L0 28Z',ink)
  shape('M28 35 Q54 58 91 39 Q66 67 29 64Z','#c1d3d6')
  shape('M77 45 L100 46 M73 52 L89 58',null,ink,3)
  g.restore()
 }
 disk(-48,9,16,white);disk(-45,10,11,ink);disk(-48,6,3.6,white)
 shape('M32 14 Q46 -4 62 10',null,white,7)
 shape('M-47 55 Q0 -5 47 55 Q6 103 -47 55',white)
 shape('M-19 31 C-23 14 23 14 19 31 Q0 55 -19 31',ink)
 shape('M-9 25 L-3 24',null,white,3)
 shape('M0 43 L0 48 M-23 51 Q-10 60 0 48 Q12 61 26 46',null,ink,4.5)
 shape('M-13 55 Q3 90 22 52 Q9 59 0 49Z',ink)
 shape('M-5 59 Q4 72 13 57Z',orange)
 g.restore()
 g.save();g.beginPath();g.arc(0,0,199,0,pi*2);g.clip()
 const shine=g.createLinearGradient(-135,-155,120,180)
 for(let [x,c] of [[0,'#ffffff45'],[.25,'#ffffff00'],[.47,'#ffffff04'],[.5,'#ffffff22'],[.76,'#ffffff00'],[1,'#87400822']])shine.addColorStop(x,c)
 g.fillStyle=shine;g.fillRect(-200,-200,400,400);g.restore();grain(.088)
 begin(back);disk(0,0,199.6,'#f5efdc');g.globalAlpha=.055;g.drawImage(face,-200,-200,400,400);g.globalAlpha=1;grain(.11)
 begin(reward)
 disk(0,0,166,white);disk(0,0,161,ink);disk(0,0,158,'#ffab9c')
 g.strokeStyle=ink;g.lineWidth=1.5;g.setLineDash([3,6]);g.beginPath();g.arc(0,0,147,0,pi*2);g.stroke();g.setLineDash([])
 lettering('You snagged',0,-83,33,'pen',ink)
 shape('M-35 -45 L-25 17 Q-1 27 26 17 L35 -45Z',white,ink,4)
 shape('M-31 -20 L-28 6 Q0 12 29 6 L32 -20Z',gold,ink,3)
 shape('M-40 -43 L-39 -52 L-33 -53 L-29 -60 L30 -60 L33 -53 L39 -52 L40 -43Z',ink)
 disk(-5,-11,1.8,ink);disk(5,-11,1.8,ink);shape('M-6 -6 Q0 2 6 -6',null,ink,2)
 for(let j of [-1,1]){glint(67*j,-31,15,ink);glint(85*j,-6,8,white)}
 lettering('FREE COFFEE',0,78,43,'block',ink)
 lettering('SAMPLE PERK',0,109,13,'round',ink);grain(.09)
}
const home=.076,defaultAngle=.76,reduce=matchMedia('(prefers-reduced-motion: reduce)')
let cx,cy,scale,dpr,w,h,p=home,angle=defaultAngle,drag=null,anim=null,open=false,raf=0,velocity=0
function resize(){
 w=innerWidth;h=innerHeight;dpr=Math.min(2.5,devicePixelRatio,Math.sqrt(5000000/(w*h)))
 screenCanvas.width=Math.round(w*dpr);screenCanvas.height=Math.round(h*dpr)
 scale=Math.min(w/552,h/660,1.14);cx=w*.5;cy=h*.475
 draw()
}
function paint(c){ctx.save();ctx.rotate(-angle);ctx.drawImage(c,-200,-200,400,400);ctx.restore()}
function shadow(x,y,blur,opacity){
 ctx.shadowOffsetX=x*scale*dpr;ctx.shadowOffsetY=y*scale*dpr;ctx.shadowBlur=blur*scale*dpr;ctx.shadowColor='rgba(0,10,50,'+opacity+')'
}
function draw(){
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
 ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale)
 ctx.save();shadow(1,3,5,.25);ctx.drawImage(reward,-200,-200,400,400);ctx.restore()
 if(p<1.5){
  ctx.save();ctx.rotate(angle)
  const q=200-400*p,r=Math.min(12+Math.min(1,Math.abs(velocity)*200)*6,400*p*.46)
  // Along the pulling axis, the peeled edge bends around a cylinder and doubles back.
  const project=s=>q-r*(1-Math.cos(Math.min(pi/2,(s-q)/r)))-Math.max(0,s-q-pi*r/2)
  if(q>-200){
   ctx.save();ctx.beginPath();ctx.rect(-201,-202,201+q,404);ctx.clip()
   shadow(1,5,8,.38);paint(face);ctx.restore()
  }
  if(p>.001){
   let alpha=Math.acos(clamp(q/200,-1,1)),outline=new Path2D()
   for(let i=0;i<=200;i++){
    let a=alpha*(2*i/200-1),x=project(200*Math.cos(a)),y=200*Math.sin(a)
    i?outline.lineTo(x,y):outline.moveTo(x,y)
   }
   outline.closePath()
   ctx.save()
   const fly=clamp((p-1)*2)
   ctx.globalAlpha=1-fly
   if(fly>0){ctx.translate(-230*fly,-80*fly);ctx.rotate(.4*fly)}
   shadow(3,8+16*p,10+24*p,.36);ctx.fillStyle='#e9e4d8';ctx.fill(outline)
   shadow(0,0,0,0);ctx.clip(outline)
   ctx.save();ctx.translate(q*2+r*(pi/2-1),0);ctx.scale(-1,1);paint(back);ctx.restore()
   let tint=ctx.createLinearGradient(q-Math.max(1,r*5),0,q,0)
   for(let [pos,c] of [[0,'#402b1800'],[.56,'#73552a11'],[.79,'#fffef8b5'],[.91,'#fffefaef'],[.98,'#bfb59fa6'],[1,'#645644b0']])tint.addColorStop(pos,c)
   ctx.fillStyle=tint;ctx.fillRect(-660,-205,870,410)
   ctx.strokeStyle='#fffdf1cd';ctx.lineWidth=1.25;ctx.stroke(outline)
   ctx.restore()
  }
  ctx.restore()
 }
 ctx.restore()
 // Hand-lettered prompt
 const k=Math.max(scale,Math.min(.89,w/440,h/570))
 ctx.save();ctx.translate(cx,cy);ctx.scale(k,k);ctx.fillStyle=ctx.strokeStyle=white;ctx.textAlign='center';ctx.lineJoin=ctx.lineCap='round';ctx.lineWidth=2.5
 const s=scale/k
 if(!drag&&!open&&p<.19){
  ctx.globalAlpha=clamp((.19-p)/.07)
  ctx.translate(136*s,134*s)
  ctx.stroke(new Path2D('M48 69 C78 40 29 28 31 46 C33 62 81 28 1 4 M15 2 L0 4 L8 17'))
  ctx.translate(9,96);ctx.rotate(-.09);ctx.font='37px pen';ctx.fillText('peel me',0,0)
 }else if(open&&p>1.35){
  ctx.globalAlpha=clamp((p-1.35)/.15);ctx.translate(0,175*s+46);ctx.rotate(-.04)
  ctx.font='33px pen';ctx.fillText('↶  stick it back',0,0)
 }
 ctx.restore()
}
// Very short grains, driven by actual travel. Silence while held still.
let ac,master,buffer,owed=0
function audioOn(){
 try{
  if(!ac){
   ac=new AudioContext();master=ac.createGain();master.gain.value=.078;master.connect(ac.destination)
   buffer=ac.createBuffer(1,Math.floor(ac.sampleRate*.5),ac.sampleRate)
   const data=buffer.getChannelData(0);let lo=0,hi=0
   for(let i=0;i<data.length;i++){const n=Math.random()*2-1;lo+=(n-lo)*.56;hi+=(lo-hi)*.1;data[i]=lo-hi}
  }
  if(ac.state!=='running')ac.resume().catch(()=>{})
 }catch{}
}
function grainSound(level,rate,len,delay=0){
 if(!ac||!buffer||ac.state!=='running')return
 const src=ac.createBufferSource(),vol=ac.createGain(),now=ac.currentTime+delay
 src.buffer=buffer;src.playbackRate.value=rate;src.connect(vol).connect(master)
 vol.gain.setValueAtTime(0,now);vol.gain.linearRampToValueAtTime(level,now+.0015);vol.gain.exponentialRampToValueAtTime(.0001,now+len)
 src.start(now,Math.random()*.26);src.stop(now+len+.002)
}
function advance(v){
 let amount=Math.min(1,v)-Math.min(1,p)
 if(amount>0&&v>home){
  owed+=amount*225
  for(let i=0;i<10&&owed>=1;i++,owed--)grainSound(.12+Math.random()**3*.62,.58+Math.random()*.92,.009+Math.random()*.024,Math.random()*.014)
  owed%=1
  grainSound(.11,.64,.061)
  if(v>=1&&p<1)grainSound(.79,.45,.075)
 }else if(amount<0){grainSound(.18,.34,.079);if(v<=home&&p>home)grainSound(.65,.22,.085)}
 p=v
}
function redraw(){if(!raf)raf=requestAnimationFrame(update)}
function update(now){
 raf=0
 if(anim){
  let t=clamp((now-anim.start)/anim.time),ease=t*t*(3-2*t)
  let next=anim.from+(anim.to-anim.from)*ease
  advance(next);velocity*=.86
  angle=anim.angle+anim.turn*ease**3
  if(t<1)redraw();else if(anim.restore){
   p=0;velocity=0;angle=defaultAngle
   anim={start:now,from:0,to:home,angle,turn:0,time:reduce.matches?1:200};redraw()
  }else{p=anim.to;anim=null;velocity=0;if(!open)angle=defaultAngle}
 }
 draw()
}
function settle(reveal){
 open=reveal;drag=null
 screenCanvas.setAttribute('aria-label',open?'You snagged free coffee. Sample perk. Stick it back.':'Peel sticker to reveal a sample reward')
 let to=open?1.5:home
 let turn=open?0:Math.atan2(Math.sin(defaultAngle-angle),Math.cos(defaultAngle-angle))
 if(!reveal&&Math.abs(turn)>.35){
  anim={start:performance.now(),from:p,to:0,angle,turn:0,time:reduce.matches?1:325,restore:true};redraw();return
 }
 anim={start:performance.now(),from:p,to,angle,turn,time:reduce.matches?1:(open?640:515)*Math.sqrt(Math.abs(to-p)/1.38)+65}
 redraw()
}
function point(e){return [(e.clientX-cx)/scale,(e.clientY-cy)/scale]}
screenCanvas.onpointerdown=e=>{
 if(drag||e.button!==0)return
 let [x,y]=point(e)
 if(Math.hypot(x,y)>230&&!(y>120&&y<320&&Math.abs(x)<250))return
 if(open&&Math.hypot(x,y)>226&&y<130)return
 audioOn()
 if(open||anim){settle(!open);return}
 screenCanvas.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x,y,last:performance.now(),a:Math.atan2(y,x),r:Math.hypot(x,y),moved:false}
}
screenCanvas.onpointermove=e=>{
 let [x,y]=point(e)
 screenCanvas.style.cursor=drag?'grabbing':Math.hypot(x,y)<210||y>120&&y<310&&Math.abs(x)<220?'pointer':'default'
 if(!drag||drag.id!==e.pointerId)return
 let dx=drag.x-x,dy=drag.y-y,d=Math.hypot(dx,dy)
 if(d<5&&!drag.moved)return
 drag.moved=true
 let a=Math.atan2(dy,dx)
 if(drag.r>110&&dx*drag.x+dy*drag.y<0){advance(home);redraw();return}
 if(drag.r>110){
  let delta=Math.atan2(Math.sin(a-drag.a),Math.cos(a-drag.a))
  a=drag.a+.64*delta
 }
 let delta=Math.atan2(Math.sin(a-angle),Math.cos(a-angle))
 angle+=delta*(drag.started ? .37 : 1);drag.started=true
 let pull=Math.max(0,dx*Math.cos(angle)+dy*Math.sin(angle))
 let v=clamp(home+pull/695,home,1)
 const now=performance.now()
 velocity=.45*velocity+.55*(v-p)/Math.max(8,now-drag.last)
 drag.last=now;advance(v);redraw()
}
function end(e,cancel=false){
 if(!drag||drag.id!==e.pointerId)return
 settle(!cancel&&(!drag.moved||p>=.51))
 screenCanvas.style.cursor='pointer'
}
screenCanvas.onpointerup=e=>end(e)
screenCanvas.onpointercancel=screenCanvas.onlostpointercapture=e=>end(e,true)
screenCanvas.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();audioOn();settle(!open)}}
window.onresize=resize
art();resize()
Promise.all(['block','pen','round'].map(f=>document.fonts.load('32px '+f))).then(()=>{art();draw()})
