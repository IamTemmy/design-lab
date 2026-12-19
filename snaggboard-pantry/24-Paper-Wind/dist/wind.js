const $=s=>document.querySelector(s),canvas=$('canvas'),c=canvas.getContext('2d'),sound=$('#sound'),hint=$('#hint')
const {PI,cos,sin,abs,hypot,min,max,exp,sqrt,atan2}=Math,clamp=(x,l=0,h=1)=>max(l,min(h,x))
let seed=138,rand=()=> (seed=seed*16807%2147483647)/2147483647
function surface(w,h){let el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d')}
function grain(ctx,n){
 let w=ctx.canvas.width,h=ctx.canvas.height,img=ctx.getImageData(0,0,w,h),d=img.data
 for(let i=0;i<d.length;i+=4){let f=(rand()+rand()+rand()-1.5)*n;d[i]+=f;d[i+1]+=f;d[i+2]+=f}
 ctx.putImageData(img,0,0)
}
let g=surface(340,340);g.fillStyle='#888';g.fillRect(0,0,340,340);grain(g,116);document.body.style.setProperty('--grain','url('+g.canvas.toDataURL()+')')
const w=720,h=870,ink='#14335a',rust='#cc4f28'
const paper=surface(w*2,h*2);paper.scale(2,2);paper.fillStyle='#fff6df';paper.fillRect(0,0,w,h)
for(let i=0;i<47000;i++){
 let x=rand()*w,y=rand()*h,r=rand()*PI,l=rand()**3*9+1
 paper.strokeStyle=rand()<.62?'#70532e12':'#fff9';paper.lineWidth=.7*rand();paper.beginPath();paper.moveTo(x,y);paper.quadraticCurveTo(x+cos(r)*l*.5+1,y+sin(r)*l*.5,x+cos(r)*l,y+sin(r)*l);paper.stroke()
}
grain(paper,19)
let W,H,D,S,ox,oy,alpha=-.063,base=-.063,spin=0,wx=0,wy=0,wind=0,t=0,down=null,moving=false,then=0
function resize(){
 W=innerWidth;H=innerHeight;D=min(2,devicePixelRatio);S=min(W*.82/w,H*(H<530?.66:.735)/h);ox=W/2;oy=H*(H<530?.416:.453)
 canvas.width=W*D;canvas.height=H*D;run()
}
const N=32,L=N+1,Z=new Float32Array(L*L),V=Z.slice(),U=Z.slice(),Y=Z.slice(),light=surface(N,N)
const shade=light.createImageData(N,N)
function tick(dt){
 let next=V.slice()
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
 let k=j*L+i,x=i/N-.5,y=j/N-.066,z=Z[k],pin=clamp((x*x+y*y)*32)
 let wave=(Z[i?k-1:k]+Z[i<N?k+1:k]+Z[j?k-L:k]+Z[j<N?k+L:k]-4*z)
 let edge=clamp(.28+1.5*(x*x+y*y)-.55*(x*wx+(y-.42)*wy))
 let target=(2.5+10*(x+y*.58)**4+wind*edge*(69+26*sin(10*t-6*(wx*x+wy*y))+21*cos(8*y+3*x-6*t)))*pin
 next[k]=(V[k]+dt*(wave*1420+(target-z)*135))*exp(-dt*7.3)*pin
 }
 V.set(next)
 for(let k=0;k<Z.length;k++){Z[k]=max(0,Z[k]+V[k]*dt);if(!Z[k])V[k]=max(0,V[k])}
}
function coords(){
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
 let k=j*L+i,z=Z[k],x=i/N,y=j/N
 U[k]=x*w+z*(wx*.19-(x-.5)*.24);Y[k]=y*h-z*(.42-wy*.11+y*.1)
 if(i*j){
 let dx=(z-Z[k-1])*N/w,dy=(z-Z[k-L])*N/h
 let b=(1+.39*dx+.29*dy)/sqrt(1+dx*dx+dy*dy),m=((j-1)*N+i-1)*4,d=shade.data
 d[m]=b>1?255:37;d[m+1]=b>1?255:43;d[m+2]=b>1?255:72;d[m+3]=clamp(abs(b-1)*.92)*226
 }}
 light.putImageData(shade,0,0)
}
function map(x,y){
 let u=clamp(x/w)*N,v=clamp(y/h)*N,i=min(N-1,u|0),j=min(N-1,v|0),k=j*L+i;u-=i;v-=j
 const interp=a=>(a[k]*(1-u)+a[k+1]*u)*(1-v)+(a[k+L]*(1-u)+a[k+L+1]*u)*v
 return [interp(U),interp(Y)]
}
function outline(sh){
 c.beginPath()
 function point(k){c.lineTo(U[k]+(sh?Z[k]*.25+5:0),Y[k]+(sh?Z[k]*.87+10:0))}
 for(let i=0;i<=N;i++)point(i)
 for(let j=1;j<=N;j++)point(j*L+N)
 for(let i=N-1;i>=0;i--)point(N*L+i)
 for(let j=N-1;j>0;j--)point(j*L)
 c.closePath()
}
function sheet(){
 c.save();outline(true);c.fillStyle='#091c38a6';c.filter='blur('+max(2,D*S*(8+wind*15))+'px)';c.fill();c.restore()
 outline(false);c.save();c.clip();c.fillStyle='#fff6df';c.fillRect(-150,-180,w+300,h+360);c.drawImage(paper.canvas,-60,-140,w+120,h+200)
 c.drawImage(light.canvas,0,-13,w,h+13)
 c.strokeStyle='#fff9eb';c.lineWidth=2;c.stroke()
 const [a,b]=map(322,382)
 let [x1,y1]=map(279,566),[x2,y2]=map(515,688),[x3,y3]=map(465,870)
 c.fillStyle=ink;c.beginPath();c.moveTo(a-3,b);c.bezierCurveTo(x1-4,y1,x2-9,y2,x3-10,y3+30);c.lineTo(x3+10,y3+30);c.bezierCurveTo(x2+12,y2,x1+6,y1,a+3,b);c.fill()
 for(let [px,py,r,s] of [[453,763,-1.19,.93],[411,672,.95,.85]]){
 let [x,y]=map(px,py);c.save();c.translate(x,y);c.rotate(r+wind*.14*wx);c.scale(r<0?-s:s,s)
 c.fillStyle=ink;c.fill(new Path2D('M-14 10Q-3 -34 -18 -83L-36 -64L-20 -132L-51 -112L-19 -188L-42 -175Q-25 -238 19 -259L11 -208L36 -224L14 -148L44 -173L16 -91L33 -110Q25 -52 -14 10'))
 c.fillStyle='#f7e7bd';c.fill(new Path2D('M-9 -9Q7 -146 7 -219Q-1 -110 -9 -9'));c.restore()
 }
 c.restore()
}
function dot(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}
function pin(){
 c.save();c.translate(360,57);c.shadowColor='#49231b88';c.shadowBlur=7*D*S;c.shadowOffsetY=6*D*S
 dot(1,2,18,'#922d17');c.shadowColor='transparent'
 let g=c.createRadialGradient(-7,-10,1,0,0,19);g.addColorStop(0,'#ffab6c');g.addColorStop(.29,'#ff6031');g.addColorStop(.85,'#cd3317');g.addColorStop(1,'#941c13');dot(0,0,18,g);dot(-6,-8,3,'#fff6dbab');c.restore()
}
const seeds=[]
function makeSeeds(){
 seeds.length=0
 for(let [n,r,s] of [[31,183,1.02],[25,140,.9],[17,98,.82],[10,62,.6]]){
 for(let i=0;i<n;i++){
 let a=(i+rand()*.29)*PI*2/n+r,len=r+rand()*23
 seeds.push({a,len,s:s*(.9+.23*rand()),phase:rand()*6,weight:.65+rand()*.7,limit:rand()*.94+.12,free:false,color:rand()<.12?rust:ink})
 }}
}
makeSeeds()
function tuft(x,y,a,s,col,fold=1){
 c.save();c.translate(x,y);c.rotate(a+PI/2);c.scale(s*fold,s)
 c.fillStyle=col;c.strokeStyle=col;c.lineWidth=1.55
 c.beginPath()
 for(let i=-5;i<=5;i++){
 let q=i*.27,u=sin(q)*25,v=-cos(q)*25
 c.moveTo(0,0);c.quadraticCurveTo(u*.38,v*.62-2,u,v)
 }
 c.stroke()
 for(let i=-5;i<=5;i++){
 let q=i*.27;c.beginPath();c.ellipse(sin(q)*25,-cos(q)*25,1.45,4,q,0,PI*2);c.fill()
 }
 c.restore()
}
function flower(){
 let [a,b]=map(322,382)
 for(let p of seeds){
 if(p.free)continue
 let r=p.a,shift=wind*15*sin(7*t+p.phase),u=cos(r)*p.len,v=sin(r)*p.len
 let [x,y]=map(322+u,382+v)
 x+=wx*(wind*36+shift);y+=wy*(wind*36+shift)
 let qx=(a+x)/2+sin(r)*5+wind*wx*18,qy=(b+y)/2+wind*wy*19
 c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(qx,qy,x,y);c.lineWidth=1.75*p.s;c.strokeStyle=p.color;c.stroke()
 let angle=atan2(y-qy,x-qx)
 tuft(x,y,angle,p.s,p.color)
 p.x=x;p.y=y;p.angle=angle
 }
 dot(a,b,23,ink)
 for(let i=0;i<47;i++){let q=i*2.4,r=sqrt(i)*2.86;dot(a+r*cos(q),b+r*sin(q),2.15,i%3?'#f4b659':'#fce6ad')}
}
function release(p,power){
 p.free=true;p.life=0;p.hs=power;p.z=0;p.vz=160+rand()*260
 p.vx=wx*power*490+p.weight*55*cos(p.a);p.vy=wy*power*490+55*sin(p.a)-82
 p.twist=(rand()-.5)*5;p.start=p.angle
}
function float(p,dt){
 if(p.gone)return
 p.life+=dt;let z=p.life,lift=sin(z*4+p.phase)
 p.vx+=(wx*wind*1400+75*lift-p.vx*.95)*dt
 p.vy+=(wy*wind*1400+104+60*cos(z*3+p.phase)-p.vy*1.05)*dt
 p.x+=p.vx*dt;p.y+=p.vy*dt
 p.vz+=(-p.vz*2.5-54+wind*110)*dt;p.z=max(0,p.z+p.vz*dt)
 p.angle+=dt*(p.twist*exp(-z*1.3)+lift*1.25+sin(-PI/2-p.angle)*2)
 if(z>6.5){p.gone=true;return}
 c.save();c.globalAlpha=clamp((6.5-z)*1.2);c.translate(p.x,p.y-p.z*.47)
 let folded=.72+.28*sin(z*5+p.phase),s=p.s*(1+p.z*.002),col=p.color
 let onPaper=p.x>0&&p.x<w&&p.y-p.z*.47>0&&p.y-p.z*.47<h
 if(!onPaper)col='#ffefd0'
 c.shadowBlur=S*D*min(18,p.z*.12);c.shadowOffsetY=S*D*p.z*.46;c.shadowOffsetX=S*D*p.z*.16;c.shadowColor='#13254248'
 c.rotate(p.angle+PI/2);c.scale(s,s)
 c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(lift*6,35,0,69);c.stroke()
 c.fillStyle=col;c.beginPath();c.ellipse(0,69,3.5,10,0,0,2*PI);c.fill()
 c.shadowColor='transparent';tuft(0,0,-PI/2,1,col,folded);c.restore()
}
let ac,vol,filter,mute=false
function enable(){
 if(mute)return
 try{
 if(!ac){
 ac=new (window.AudioContext||window.webkitAudioContext)()
 let src=ac.createBufferSource(),buf=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),b=buf.getChannelData(0),r=0
 for(let i=0;i<b.length;i++){if(rand()<.0009)r=rand();r*=.982;b[i]=(rand()-.5)*(.48+r)}
 src.buffer=buf;src.loop=true;filter=ac.createBiquadFilter();filter.type='bandpass';filter.Q.value=.63;vol=ac.createGain();vol.gain.value=0;src.connect(filter).connect(vol).connect(ac.destination);src.start()
 }
 ac.resume();sound.setAttribute('aria-pressed','true')
 }catch{}
}
function rustle(v){
 if(!vol||mute)return
 const t=ac.currentTime;filter.frequency.setTargetAtTime(410+v*930,t,.05);vol.gain.cancelScheduledValues(t);vol.gain.setTargetAtTime(v*.027,t,.045);vol.gain.setTargetAtTime(0,t+.07,.15)
}
sound.onclick=()=>{mute=sound.getAttribute('aria-pressed')==='true';if(mute){vol.gain.cancelScheduledValues(ac.currentTime);vol.gain.setTargetAtTime(0,ac.currentTime,.03);sound.setAttribute('aria-pressed','false')}else{enable();rustle(.46)}}
let impulse=0,lastGust=-10
function gust(x,y,dx,dy,velocity){
 let d=hypot(dx,dy);if(d<.01)return
 let strength=clamp(velocity/1600,.09,1.15)
 let u=dx/d,v=dy/d
 wx=u;wy=v;wind=min(1.16,wind+d*.005*(strength+.33));spin+=clamp((x-360)*v-(y-57)*u,-490,490)*d*.000004*strength
 impulse+=d*strength
 if(impulse>12){
 for(let p of seeds){
 if(p.free||p.x===undefined)continue
 let rx=p.x-x,ry=p.y-y,forward=rx*u+ry*v,dist=abs(rx*v-ry*u)
 let impact=exp(-dist*dist/100000)*clamp(1+forward/400,.23,1)*clamp(1.5-forward/1000,.35,1)
 if(rand()<min(.67,impulse*.0017*(impact+.085)/p.limit))release(p,.27+strength*(.55+rand()*.55))
 }
 impulse=0
 }
 rustle(min(1,strength*.8+wind*.23));lastGust=t;run()
}
function local(e){
 let x=(e.clientX-ox)/S,y=(e.clientY-oy)/S
 return {x:x*cos(alpha)+y*sin(alpha)+360,y:y*cos(alpha)-x*sin(alpha)+h/2,time:e.timeStamp}
}
canvas.onpointerdown=e=>{enable();canvas.setPointerCapture(e.pointerId);down=local(e);impulse=0}
canvas.onpointermove=e=>{
 if(!down)return
 let p=local(e),dx=p.x-down.x,dy=p.y-down.y,d=hypot(dx,dy)
 if(d<3)return
 gust(down.x,down.y,dx,dy,1000*d/max(7,p.time-down.time));down=p
}
canvas.onpointerup=canvas.onpointercancel=()=>down=null
function reset(){makeSeeds();wind=0;spin=0;alpha=base;hint.textContent='Swipe to stir the wind';run()}
$('#reset').onclick=reset
hint.onclick=()=>{if(seeds.every(p=>p.free)){reset();return}enable();gust(200,410,315,-100,1150)}
function run(){if(!moving){moving=true;then=performance.now();requestAnimationFrame(frame)}}
function frame(now){
 let dt=min(.065,(now-then)/1000);then=now;t+=dt
 wind*=exp(-dt*2.15)
 let steps=Math.ceil(dt/.007)
 for(let i=0;i<steps;i++)tick(dt/steps)
 spin+=dt*((base-alpha)*27-spin*4.3);alpha=clamp(alpha+spin*dt,-.29,.21)
 coords()
 c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);c.translate(ox,oy);c.scale(S,S);c.rotate(base);c.translate(0,57-h/2);c.rotate(alpha-base);c.translate(-360,-57)
 sheet();flower();pin()
 let flying=false
 for(let p of seeds)if(p.free&&!p.gone){float(p,dt);flying=true}
 if(seeds.every(p=>p.free))hint.textContent='Bring the seeds back'
 if(flying||t-lastGust<3||t<1.1)requestAnimationFrame(frame);else moving=false
}
window.onresize=resize;resize()
