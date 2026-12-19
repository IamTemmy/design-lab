const $=s=>document.getElementById(s),canvas=$('board'),c=canvas.getContext('2d'),paper=document.createElement('canvas'),ctx=paper.getContext('2d')
canvas.before(paper);paper.style.pointerEvents="none"
const {sin,cos,PI,hypot,atan2,min,max,abs,random}=Math,clamp=(x,a,b)=>min(b,max(a,x)),turn=a=>atan2(sin(a),cos(a)),lerp=(a,b,t)=>a+(b-a)*t
let W,H,S,d,mode='idle',p,b,goal,phase,elapsed=0,parts=[],last=0,record=0,enabled=true,ac,bus,keys=new Set(),finish=0,flap=0
try{record=+localStorage.getItem('flightBest')||0}catch{}
const fmt=t=>t.toFixed(1)+'s'
function reset(){
 mode='idle';document.body.className='';elapsed=0;parts=[];phase=.25;keys.clear()
 p={x:W*.45,y:H*.515,a:-.22};b={x:W*.716,y:H*.435,a:.39};goal={...b}
 $('status').innerHTML='Keep the butterfly safe.<small>Drag anywhere to fly</small>'
 $('best').textContent=fmt(record);$('score').textContent=fmt(0)
 paper.style.width=W+"px";paper.style.height=H+"px";paper.width=canvas.width;paper.height=canvas.height;ctx.setTransform(d,0,0,d,0,0)
 let gr=ctx.createLinearGradient(0,0,W*.6,H);gr.addColorStop(0,'#fff9e9');gr.addColorStop(1,'#eee3ca');ctx.fillStyle=gr;ctx.fillRect(0,0,W,H)
 ctx.fillStyle='#305f981d'
 let grid=clamp(W/32,24,46)
 for(let x=W/2%grid;x<W;x+=grid)ctx.fillRect(x,0,.85,H)
 for(let y=H/2%grid;y<H;y+=grid)ctx.fillRect(0,y,W,.85)
 let img=ctx.getImageData(0,0,paper.width,paper.height),a=img.data
 for(let i=0;i<a.length;i+=4){let v=(random()+random()-1)*21;a[i]+=v;a[i+1]+=v;a[i+2]+=v}
 ctx.putImageData(img,0,0)
 for(let i=0;i<W*H/36;i++){ctx.fillStyle=random()<.5?'#50270e11':'#ffffff40';ctx.fillRect(random()*W,random()*H,random()*4,.6)}
}
function resize(){
 W=innerWidth;H=innerHeight;d=min(2,devicePixelRatio);S=min(W/645,H/435,1.68)
 canvas.width=W*d;canvas.height=H*d;canvas.style.width=W+'px';canvas.style.height=H+'px';c.setTransform(d,0,0,d,0,0);reset()
}
function shade(x,y,X,Y,...colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function draw(path,fill,line,width=1){
 let q=new Path2D(path)
 if(fill){c.fillStyle=fill;c.fill(q,'evenodd')}
 if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke(q)}
}
function oval(x,y,r,col){c.beginPath();c.arc(x,y,r,0,PI*2);c.fillStyle=col;c.fill()}
function shadow(n){c.shadowBlur=n*d*S;c.shadowOffsetX=n*.35*d*S;c.shadowOffsetY=n*.82*d*S;c.shadowColor=n?'#43210d54':'transparent'}
function scissors(open){
 c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(S,S);c.translate(-58,0)
 for(let k of [1,-1]){
 c.save();c.scale(1,k);c.rotate(-open)
 shadow(k===1?6:3)
 draw('M-65 22 Q-32 1 -14 -7 L0 -10 Q83 -9 139 -2 Q144 -1 143 1 L9 8 Q-22 7 -56 37Z',shade(0,-10,2,10,'#616574','#fafafa','#b4bdc2','#808790','#d9e2e3'),'#515255',.8)
 shadow(0)
 draw('M9 8L143 1 L128 -1 L15 3Z','#fbfbf6')
 draw('M17 -9L124 -4L25 -6Z','#ffffffbb')
 draw('M-28 3Q-47 8 -69 11 C-130 4 -148 63 -99 71 C-64 76 -52 49 -42 33 Q-34 21 -16 15Z M-66 27 C-96 13 -131 52 -98 57 C-78 61 -61 41 -66 27Z',shade(-92,11,-74,71,'#9e1e17','#fd522b','#e72f15','#c31811','#86190e'),'#911d10',1.3)
 draw('M-119 43C-112 25 -93 16 -69 17 Q-48 16 -33 9',null,'#ffab7f',2)
 draw('M-111 49 C-106 70 -65 58 -64 31',null,'#ff6a41',2)
 draw('M-116 59 Q-99 77 -71 62',null,'#7f0e0c99',2.4)
 c.restore()
 }
 shadow(3);oval(0,0,10,'#554333');shadow(0);oval(0,0,8.7,shade(-5,-6,6,8,'#fff2b9','#ce8e32','#8e5322','#f8d483'))
 draw('M-4 -3L4 3',null,'#523317',2.4);c.restore()
}
function butterfly(t){
 c.save();c.translate(b.x,b.y);c.rotate(b.a);c.scale(S,S)
 for(let k of [-1,1]){
 c.save();c.scale(k*(.76+.22*cos(flap)),1)
 shadow(5+2*sin(flap))
 draw('M0 0L34 -36L68 -43L59 -9L40 6L50 27L25 40L3 21Z','#133886')
 shadow(0)
 draw('M1 1 L34 -36L68 -43Z','#70cbff')
 draw('M1 1L68 -43L59 -9Z','#2977ef')
 draw('M1 1L59 -9L40 6Z','#1b51b7')
 draw('M1 1L40 6L50 27Z','#559dff')
 draw('M1 1L50 27L25 40Z','#2365dc')
 draw('M1 1L25 40L3 21Z','#123b99')
 draw('M1 1L68 -43M1 1L50 27',null,'#cbedff9e',.8)
 draw('M0 -9Q4 -23 13 -28',null,'#102853',1.3)
 c.restore()
 }
 draw('M0 -17L4 -6L0 29L-4 -6Z','#0b265b');c.restore()
}
function unlock(){
 if(!enabled||!window.AudioContext)return
 if(!ac){ac=new AudioContext();bus=ac.createGain();bus.gain.value=.038;bus.connect(ac.destination)}
 ac.resume()
}
function snip(){
 if(!enabled||!ac)return
 let t=ac.currentTime,buf=ac.createBuffer(1,Math.floor(ac.sampleRate*.105),ac.sampleRate),data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++){let x=i/data.length;data[i]=(random()*2-1)*sin(PI*x)**2}
 let src=ac.createBufferSource(),filter=ac.createBiquadFilter()
 src.buffer=buf;filter.type='bandpass';filter.frequency.setValueAtTime(3100,t);filter.frequency.exponentialRampToValueAtTime(800,t+.1)
 src.connect(filter).connect(bus);src.start()
 let osc=ac.createOscillator(),env=ac.createGain();osc.frequency.value=1390+random()*80;env.gain.setValueAtTime(.22,t+.075);env.gain.exponentialRampToValueAtTime(.0001,t+.115);osc.connect(env).connect(bus);osc.start(t+.075);osc.stop(t+.12)
}
function chip(x,y,color,speed){
 let a=random()*PI*2;parts.push({x,y,dx:cos(a)*speed*S,dy:sin(a)*speed*S-65*S,a,color,r:(color?9:3)*S*(1+random()),life:1})
}
function slit(x,y,X,Y){
 ctx.lineCap='round'
 for(let [off,col,w] of [[3,'#fffdf2',4],[0,'#a69678',4],[-.5,'#3f3830',1.9]]){
 ctx.beginPath();ctx.moveTo(x,y+off*S);ctx.lineTo(X,Y+off*S);ctx.strokeStyle=col;ctx.lineWidth=S*w;ctx.stroke()
 }
}
function start(){
 if(mode==='end'){if(performance.now()-finish<400)return;reset()}
 if(mode==='idle'){last=performance.now();mode='go';document.body.className='play';$('status').textContent='';unlock()}
}
function aim(x,y){goal.x=clamp(x,32*S,W-32*S);goal.y=clamp(y,44*S,H-42*S)}
function point(e){if(e.isPrimary)aim(e.clientX,e.clientY-(e.pointerType==='touch'?55:0))}
canvas.onpointerdown=e=>{if(!e.isPrimary||e.button)return;canvas.setPointerCapture(e.pointerId);start();point(e)}
canvas.onpointermove=e=>{if(mode==='go')point(e)}
canvas.oncontextmenu=e=>e.preventDefault()
$('restart').onclick=reset
$('sound').onclick=()=>{enabled=!enabled;$('sound').setAttribute('aria-pressed',enabled);if(bus)bus.gain.setTargetAtTime(enabled?.038:0,ac.currentTime,.01)}
window.onkeydown=e=>{if(e.target.tagName==='BUTTON'&&e.code==='Space')return
 if(e.code==='Space'||e.key.startsWith('Arrow')){e.preventDefault();if(!e.repeat)start();keys.add(e.key)}}
window.onkeyup=e=>keys.delete(e.key)
window.onblur=()=>keys.clear()
document.addEventListener('visibilitychange',()=>{last=performance.now()})
function update(dt,t){
 elapsed+=dt
 const dx=keys.has('ArrowRight')-keys.has('ArrowLeft'),dy=keys.has('ArrowDown')-keys.has('ArrowUp')
 if(dx||dy)aim(goal.x+dx*dt*500*S,goal.y+dy*dt*500*S)
 let vx=goal.x-b.x,vy=goal.y-b.y,dist=hypot(vx,vy)
 let travel=min(1-Math.exp(-dt*13),dt*790*S/max(.1,dist))
 b.x+=vx*travel;b.y+=vy*travel
 if(dist>5)b.a+=turn(atan2(vy,vx)+PI/2-b.a)*(1-Math.exp(-dt*10))
 let u=b.x-p.x,v=b.y-p.y,delta=turn(atan2(v,u)-p.a),rate=min(3.8,1.85+.10*elapsed)
 let before=phase;phase=(phase+dt*rate)%1
 let steering=dt*min(6.8,4.4+elapsed*.1)
 p.a+=clamp(delta,-steering,steering)
 let push=dt*S*min(590,172+elapsed*15)*(.44+1.12*sin(PI*phase)**2)*max(0,cos(delta))
 let oldX=p.x,oldY=p.y
 p.x+=push*cos(p.a);p.y+=push*sin(p.a)
 if(push>.02)slit(oldX,oldY,p.x,p.y)
 if(before<.51&&phase>=.51){snip();for(let i=0;i<4;i++)chip(p.x,p.y,null,60)}
 let forward=(u*cos(p.a)+v*sin(p.a))/S,across=abs(v*cos(p.a)-u*sin(p.a))/S
 if(phase>=.6&&phase<.82&&forward>=-24&&forward<=83&&across<25&&elapsed>.62){
 mode='end';finish=t;document.body.className='caught';record=max(record,elapsed);$('best').textContent=fmt(record)
 try{localStorage.setItem('flightBest',record)}catch{}
 for(let i=0;i<23;i++)chip(b.x,b.y,['#1543ab','#71caff','#286def'][i%3],60+random()*175)
 $('status').innerHTML='Snipped at '+fmt(elapsed)+'<small>Tap to fly again</small>'
 }
}
function render(t){
 let dt=clamp((t-last)/1000,0,.5);last=t
 if(mode==='go'){let n=Math.ceil(dt/.009);for(let i=0;i<n&&mode==='go';i++)update(dt/n,t);$('score').textContent=fmt(elapsed)}
 c.clearRect(0,0,W,H)
 flap+=dt*(mode==='go'?16:4)
 if(mode==='idle'){
 b.y=H*.435+5*S*sin(t*.002)
 c.save();c.setLineDash([7*S,7*S]);c.lineCap='round'
 draw('M'+p.x+' '+p.y+' C'+W*.58+' '+H*.51+' '+W*.56+' '+H*.32+' '+b.x+' '+b.y,null,'#25427499',1.8*S);c.restore()
 }
 for(let a of parts){
 a.life-=dt*1.32;a.x+=dt*a.dx;a.y+=dt*a.dy;a.dy+=dt*330*S;a.a+=dt*6
 c.save();c.translate(a.x,a.y);c.rotate(a.a);c.scale(a.r*cos(a.life*6),a.r);c.globalAlpha=clamp(a.life*2,0,1)
 draw('M-1 -.6L1 -.25L-.3 1Z',a.color||'#fffce7');c.restore()
 }
 parts=parts.filter(a=>a.life>0)
 let open=mode==='idle'?.218+.028*sin(t*.003):mode==='end'?0:.243*(.5+.5*cos((phase-.16)*PI*2))
 scissors(open)
 if(mode!=='end')butterfly(t)
 requestAnimationFrame(render)
}
window.addEventListener('resize',resize);resize();requestAnimationFrame(render)
