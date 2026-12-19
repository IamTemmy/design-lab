const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),hint=document.querySelector('#hint'),btn=document.querySelector('#sound')
const {sin,cos,PI,min,max,exp,abs,hypot}=Math
let seed=478,rand=()=> (seed=seed*16807%2147483647)/2147483647
const clamp=(x,l=0,h=1)=>max(l,min(h,x))
function surface(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
function texture(c,strength){
 let pix=c.getImageData(0,0,c.canvas.width,c.canvas.height),p=pix.data
 for(let k=0;k<p.length;k+=4){let d=(rand()+rand()+rand()-1.5)*strength;for(let i=0;i<3;i++)p[k+i]+=d}
 c.putImageData(pix,0,0)
}
let grain=surface(384,384);grain.fillStyle='#888';grain.fillRect(0,0,384,384);texture(grain,114)
document.body.style.setProperty('--noise','url('+grain.canvas.toDataURL()+')')
let parts=[],side=1
const black='#172533',red='#ec572c',gold='#ffad37',ivory='#ffebba',blue='#77c9bd'
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
svg.style='position:absolute;visibility:hidden;width:0;height:0';document.body.append(svg)
function cut(d,color,layer=0,details=[]){
 let path=document.createElementNS(svg.namespaceURI,'path');svg.append(path);path.setAttribute('d',d)
 let {x,y,width:w,height:h}=path.getBBox(),len=path.getTotalLength()
 let c=surface(Math.ceil((w+8)*2),Math.ceil((h+8)*2));c.scale(2,2);c.translate(4-x,4-y)
 let shape=new Path2D()
 for(let i=0;i<len;i+=1.45){let v=path.getPointAtLength(i);shape.lineTo(v.x+rand()*.85-.43,v.y+rand()*.85-.43)}
 shape.closePath();c.fillStyle=color;c.fill(shape);c.save();c.clip(shape)
 for(let [col,p] of details){c.fillStyle=col;if(typeof p==='string')c.fill(new Path2D(p));else{c.beginPath();c.ellipse(...p,0,PI*2);c.fill()}}
 let grad=c.createLinearGradient(x,y,x+w,y+h);grad.addColorStop(0,'#fff6cf28');grad.addColorStop(.47,'#fff0');grad.addColorStop(1,'#270d0429');c.fillStyle=grad;c.fillRect(x,y,w,h)
 for(let i=0;i<w*h/77;i++){let u=x+w*rand(),v=y+h*rand();c.strokeStyle=rand()<.5?'#fff2':'#25090019';c.lineWidth=.48;c.beginPath();c.moveTo(u,v);c.lineTo(u+rand()*6-3,v+rand()*4-2);c.stroke()}
 c.restore();c.lineWidth=.82;c.strokeStyle='#fff2cd66';c.stroke(shape);texture(c,28)
 parts.push({img:c.canvas,x:side*(x+w/2),y:y+h/2,w:w+8,h:h+8,side,layer,phase:rand()*6.28,delay:layer*.09+rand()*.22,spin:(rand()-.5)*4,curve:rand()-.5,p:0,v:0,landed:false})
}
function spots(list,col=ivory){return list.map(([x,y,r,s=r,t=0])=>[col,[x,y,r,s,t]])}
for(side of [-1,1]){
 cut('M7 12 Q70 -24 177 8 C232 42 227 95 191 121 Q184 146 165 146 Q159 172 132 166 Q105 196 84 174 Q56 177 45 148 Q14 123 7 12',black,0,[...spots([[195,91,6],[177,121,5],[148,144,5],[115,159,6],[81,151,4],[57,132,3]],ivory)])
 cut('M6 18 Q94 -1 186 32 C209 59 181 108 150 116 Q127 148 96 135 Q58 141 37 98Z',red,1,[[gold,'M35 42Q170 113 184 40Q190 80 149 104Q89 126 35 42']])
 cut('M17 29 Q66 39 83 123 Q51 117 17 29',gold,2)
 cut('M31 32 Q123 49 127 121 Q97 145 31 32',black,2,spots([[104,98,12,21,-.67]],blue))
 cut('M45 25Q155 20 178 71Q143 114 45 25',black,2,spots([[147,67,15,9,.44]],ivory))
 cut('M5 21 C14 -54 133 -149 244 -193 Q300 -215 288 -158 L275 -94 Q280 -68 261 -52 Q267 -20 238 -11 Q228 16 199 15 Q177 43 145 33 Q90 51 5 21',black,2,[...spots([[269,-172,6],[263,-151,4],[257,-123,5],[251,-96,4],[243,-68,6],[229,-40,4],[210,-17,6],[182,5,4],[153,15,3]]),...spots([[250,-170,4],[236,-151,6],[224,-132,5],[210,-116,3]],blue)])
 cut('M12 6 Q84 -101 219 -159 Q189 -107 112 -64 Q42 -6 12 6',red,3,[[gold,'M84 -71Q134 -121 219 -159L176 -126Z']])
 cut('M14 7 Q130 -90 195 -98 Q163 -52 110 -36Z',gold,3)
 cut('M16 14Q163 -51 229 -92 Q226 -48 181 -37 Q105 -4 16 14',red,3,[[gold,'M150 -35L211 -70Q205 -48 150 -35']])
 cut('M18 19 Q152 -20 201 -28 Q185 11 105 12Z',red,3)
 cut('M26 23 Q121 11 151 20 Q107 42 26 23',blue,3)
 cut('M204 -100 Q212 -121 239 -132 Q241 -111 204 -100',ivory,4)
 cut('M196 -41 Q201 -55 227 -58 Q217 -38 196 -41',ivory,4)
 cut('M6 -34 Q21 -89 52 -110 C66 -129 78 -113 55 -106 Q24 -90 9 -30',black,4)
}
side=1
cut('M0 -48 C-26 -40 -15 17 -9 30 Q-10 88 0 102 Q10 88 9 30 C15 17 26 -40 0 -48',black,5,[...spots([[0,33,10,2],[0,46,10,2],[0,59,9,2],[0,72,8,2]],gold),[blue,'M-7 -22Q-11 -12 -4 18L-2 -18Z']])
cut('M0 -62 C20 -62 19 -35 0 -34 C-19 -35 -20 -62 0 -62',black,5,spots([[-7,-53,2],[7,-53,2]]))
svg.remove()
let W,H,S,D,cx,cy,mx,my,tx,ty,assembled=false,startTime=-10,flight=false,drag=false,down,dx=0,dy=0,flap=0
function scatter(){
 let placed=[]
 for(let p of [...parts].sort((a,b)=>b.w*b.h-a.w*a.h)){
 let best=-1e9,r=hypot(p.w,p.h)*S*.34
 for(let i=0;i<170;i++){
 let x=(rand()-.5)*(W*.95-2*r),y=(rand()-.5)*(H*.83-2*r)
 let score=min(hypot(x,y)-r-S*45,...placed.map(q=>hypot(x-q.x,y-q.y)-r-q.r))
 if(score>best){best=score;p.sx=x;p.sy=y}
 }
 placed.push({x:p.sx,y:p.sy,r});p.spin=(rand()-.5)*5
 }
}
function resize(){
 W=innerWidth;H=innerHeight;D=min(devicePixelRatio,2);S=min(W/700,H/630);cx=W*.5;cy=H*.46;mx=tx=cx;my=ty=cy
 canvas.width=W*D;canvas.height=H*D;scatter()
}
resize();onresize=resize
let ac,master,noise,muted=false
function enable(){
 if(muted)return
 try{
 if(!ac){
 ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.034;master.connect(ac.destination)
 noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate)
 let d=noise.getChannelData(0),crackle=0
 for(let i=0;i<d.length;i++){if(Math.random()<.0016)crackle=Math.random();crackle*=.973;d[i]=(Math.random()-.5)*(.36+crackle)}
 }
 ac.resume();master.gain.setTargetAtTime(.034,ac.currentTime,.02);btn.setAttribute('aria-pressed','true')
 }catch{}
}
function brush(strength,duration){
 if(!master||muted)return
 let s=ac.createBufferSource(),filter=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime
 s.buffer=noise;filter.type='bandpass';filter.frequency.value=850+Math.random()*1250;filter.Q.value=.65
 s.connect(filter).connect(g).connect(master);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(strength,t+duration*.18);g.gain.exponentialRampToValueAtTime(.0001,t+duration)
 s.start(t,Math.random()*.3,duration)
}
btn.onclick=()=>{muted=btn.getAttribute('aria-pressed')==='true';if(muted){btn.setAttribute('aria-pressed','false');master.gain.setTargetAtTime(0,ac.currentTime,.012)}else{enable();brush(.7,.18)}}
function toggle(){
 enable();assembled=!assembled;startTime=performance.now()/1000;flight=true
 if(!assembled&&!flight)scatter()
 for(let p of parts)p.landed=false
 hint.style.opacity=0;brush(1,.48);run()
}
hint.onclick=toggle
function move(x,y){
 tx=clamp(x,302*S,W-302*S);ty=clamp(y,214*S,H-214*S-45)
}
canvas.onpointerdown=e=>{
 if(down)return
 enable();canvas.setPointerCapture(e.pointerId);down={x:e.clientX,y:e.clientY,id:e.pointerId};drag=false
}
canvas.onpointermove=e=>{
 if(!down||down.id!==e.pointerId)return
 if(!drag&&hypot(e.clientX-down.x,e.clientY-down.y)>7){drag=true;if(!assembled)toggle()}
 if(drag){move(e.clientX,e.clientY);run()}
}
canvas.onpointerup=e=>{
 if(!down||down.id!==e.pointerId)return
 if(!drag)toggle();else{brush(.55,.26);tx=cx;ty=cy}
 down=null;drag=false;run()
}
canvas.onpointercancel=()=>{down=null;drag=false;tx=cx;ty=cy;run()}
let last=0,running=false
function run(){if(!running){running=true;last=performance.now()/1000;requestAnimationFrame(frame)}}
function frame(now){
 now/=1000;let dt=clamp(now-last,.001,.045);last=now
 let age=now-startTime,finished=true
 let speed=hypot(tx-mx,ty-my)/S
 mx+=(tx-mx)*(1-exp(-dt*9));my+=(ty-my)*(1-exp(-dt*9))
 flap+=((drag?1:0)-flap)*(1-exp(-dt*6))
 ctx.setTransform(D,0,0,D,0,0);ctx.clearRect(0,0,W,H)
 let flutter=flap*(.5+.5*sin(now*13))+(assembled&&age>1.13?.56*Math.sin(min(1,(age-1.13)/.71)*PI)**2:0)
 for(let p of parts){
 let target=+assembled,delay=assembled?p.delay:(.64-p.delay)*.43
 if(age>delay){
 for(let i=0;i<4;i++){let h=dt/4;p.v+=((target-p.p)*127-18.3*p.v)*h;p.p+=p.v*h}
 if(flight&&!p.landed&&abs(target-p.p)<.055){brush(.24+min(p.w/650,.35),.115+rand()*.09);p.landed=true}
 }
 if(abs(p.p-target)>.001||abs(p.v)>.01)finished=false
 else{p.p=target;p.v=0}
 let u=p.p,bow=sin(PI*clamp(u)),angle=p.spin*(1-u)+p.curve*bow*.65
 let wing=p.layer<5?min(1,flutter):0
 let x=(cx+p.sx)*(1-u)+(mx+p.x*S*(1-.26*wing))*u+bow*p.curve*S*148
 let y=(cy+p.sy)*(1-u)+(my+p.y*S-abs(p.x)*S*.14*wing)*u-bow*S*(34+25*p.curve)
 let sc=S*(.72+.28*u+.11*bow),lift=bow*18+abs(p.x)*wing*.075
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.transform(sc*p.side*(1-.26*wing),-sc*.14*wing,0,sc*(1-.085*bow*cos(p.phase+age*10)),0,0)
 ctx.shadowColor='rgba(4,14,14,.42)';ctx.shadowBlur=D*S*(3+lift*.83);ctx.shadowOffsetX=D*S*(1+lift*.28);ctx.shadowOffsetY=D*S*(2.6+lift)
 ctx.drawImage(p.img,-p.w/2,-p.h/2,p.w,p.h);ctx.restore()
 }
 if(flight&&finished){
 flight=false;hint.textContent=assembled?'Drag to fly · Tap to scatter':'Tap to draw the pieces together';hint.style.opacity=1
 }
 if(!finished||drag||flap>.001||speed>.05||age<1.92)requestAnimationFrame(frame);else running=false
}
onresize=()=>{resize();run()};run()
