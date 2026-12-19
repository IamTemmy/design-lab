const el=id=>document.getElementById(id),c=document.querySelector('canvas'),g=c.getContext('2d',{willReadFrequently:true}),pi=Math.PI,cl=x=>Math.min(1,Math.max(0,x)),smooth=x=>cl(x)**2*(3-2*cl(x));
let seed=453,r=()=> (seed=seed*16807%2147483647)/2147483647
function surface(w,h){let b=document.createElement('canvas');b.width=w;b.height=h;return b.getContext('2d',{willReadFrequently:true})}
function grain(a,v){let {width:w,height:h}=a.canvas,I=a.getImageData(0,0,w,h),d=I.data;for(let i=0;i<d.length;i+=4){let n=(r()+r()-1)*v;for(let j=0;j<3;j++)d[i+j]+=n}a.putImageData(I,0,0)}
const bg=surface(480,480);bg.fillStyle='#302c2b';bg.fillRect(0,0,480,480);grain(bg,16)
const a=surface(1440,1800);a.scale(2,2)
function box(x,y,w,h,color){a.fillStyle=color;a.fillRect(x,y,w,h)}
function poly(pts,col){a.fillStyle=col;a.beginPath();pts.forEach(p=>a.lineTo(...p));a.fill()}
function circle(x,y,r,col,ctx=a){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.fill()}
const paper='#faedd1',ink='#132e38',red='#e4522f'
box(0,0,720,900,paper);a.save();a.beginPath();a.rect(35,35,650,830);a.clip()
let sky=a.createLinearGradient(0,35,0,470);sky.addColorStop(0,'#ebb893');sky.addColorStop(.75,'#ffdfaf');box(0,0,720,500,sky)
circle(443,253,138,red)
for(let i=0;i<58;i++){let x=r()*720,y=90+r()*300;box(x,y,r()*160,r()*3,'#ffe6bd70')}
function ridge(pts,color,amp){let path=[[0,500]];for(let i=1;i<pts.length;i++){let [x,y]=pts[i-1],[u,v]=pts[i];for(let t=x;t<u;t++){let h=y+(v-y)*(t-x)/(u-x)+amp*(Math.sin(t*.08)+.6*Math.cos(t*.25)+r()*2);path.push([t,h])}}poly([...path,[720,500]],color)}
ridge([[0,252],[158,191],[327,329],[415,289],[510,334],[684,219],[720,236]],'#c98160',3)
ridge([[0,308],[110,238],[340,379],[502,311],[560,333],[720,266]],'#90635a',4)
ridge([[0,294],[132,332],[285,402],[385,385],[467,410],[720,321]],'#455662',3)
function pine(x,y,h,col){box(x-h*.009,y-h,h*.019,h,col);for(let i=0;i<36;i++){let t=i/43,w=h*(.017+t*.20)*(.5+r()*.6),b=y-h+t*h;for(let s of [-1,1])poly([[x,b-8],[x+s*w,b+h*.084],[x+s*w*.43,b+h*.068],[x,b+h*.082]],col)}}
for(let i=0;i<185;i++){let x=r()*720;pine(x,470,14+(r()*70+50)*Math.abs(x-380)/330,ink)}
for(let [x,h] of [[42,332],[87,253],[130,160],[164,209],[209,114],[639,156],[598,96],[684,225]])pine(x,477,h,ink)
for(let [x,y,w] of [[200,139,25],[251,108,16],[294,134,12],[561,161,15],[601,141,10]]){a.beginPath();a.moveTo(x-w,y-7);a.quadraticCurveTo(x-5,y-6,x,y+4);a.quadraticCurveTo(x+4,y-5,x+w,y-10);a.quadraticCurveTo(x+6,y,x,y+9);a.fillStyle=ink;a.fill()}
box(0,474,720,420,'#38616a')
for(let y=474;y<870;y+=2){let z=y-474;a.globalAlpha=.59;a.drawImage(a.canvas,0,Math.max(0,(471-z)*2),1440,4,(r()-.5)*(12+z*.18),y,720,2);a.globalAlpha=1}
for(let i=0;i<2600;i++){let y=r()*400,x=r()*720;box(x,y+474,r()*63,r()*3,Math.abs(x-423)<r()*(35+y*.28)?(r()<.58?'#ffa16f':'#ffda99'):r()<.55?'#14394a62':'#fce4b144')}
poly([[206,705],[315,705],[299,718],[218,718]],ink);box(259,606,3,105,ink);poly([[255,615],[255,698],[214,698]],paper);poly([[266,631],[266,698],[301,698]],'#f8cf95');poly([[262,607],[289,613],[262,618]],red)
for(let j=0;j<30;j++)box(217+r()*65,719+r()*51,r()*35,2,r()<.5?ink:'#ffe8c8ab')
a.restore();grain(a,37)
const cut=Array.from({length:721},(_,i)=>474+8*Math.sin(i*.031)+4*Math.sin(i*.09)+2*Math.sin(i*.25)+r()*4)
const halves={}
for(let sign of [-1,1]){
let h=surface(1440,1800);h.scale(2,2);h.beginPath();cut.forEach((y,x)=>h.lineTo(x,y));let end=sign<0?0:900;h.lineTo(720,end);h.lineTo(0,end);h.closePath();h.clip();h.drawImage(a.canvas,0,0,720,900);h.beginPath();cut.forEach((y,x)=>h.lineTo(x,y));h.lineWidth=7;h.strokeStyle=sign>0?'#fff5de':'#eedfbd';h.stroke();halves[sign]=h.canvas
}
const N=17,X=i=>40+40*i
let pos=0,target=0,drag=false,bx,by,s,dpr,ac,enabled=true,last=0,active=false,auto=false
function sound(){if(!enabled||!window.AudioContext)return;ac??=new AudioContext();if(ac.state==='suspended')ac.resume()}
function tick(){if(!enabled||!ac)return;let b=ac.createBuffer(1,Math.floor(ac.sampleRate*.12),ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/d.length*5);let src=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();src.buffer=b;f.type='bandpass';f.frequency.value=1150+Math.random()*700;v.gain.value=.032;src.connect(f).connect(v).connect(ac.destination);src.start()}
function gap(x){return (54+20*x/720)*(1-smooth(pos/2)*smooth((X(pos)-x+178)/225))*(1-smooth((pos-16)/1))}
function line(points,color,w){g.strokeStyle=color;g.lineWidth=w;g.beginPath();for(let p of points)g.lineTo(...p);g.stroke()}
function draw(){
g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle=g.createPattern(bg.canvas,'repeat');g.fillRect(0,0,innerWidth,innerHeight)
g.translate(bx,by);g.scale(s,s);g.rotate(-.021);g.lineCap='round';g.lineJoin='round'
for(let sign of [-1,1]){
let edge=Array.from({length:91},(_,i)=>[i*8,cut[i*8]+sign*(gap(i*8)/2+8)]),end=sign<0?0:900
g.save();g.beginPath();edge.forEach(p=>g.lineTo(...p));for(let x=720;x>=0;x-=4)g.lineTo(x,end+sign*gap(x)/2);g.closePath()
g.shadowColor='#100908ad';g.shadowBlur=s*dpr*18;g.shadowOffsetY=9*s*dpr;g.fillStyle=paper;g.fill();g.shadowColor='transparent'; 
for(let x=0;x<720;){
let w=4
if(gap(x)===0)w=Math.max(3,Math.floor(X(pos)-x-48))
if(x>X(pos)+180||!pos)w=720-x
w=Math.min(w,720-x)
g.drawImage(halves[sign],x*2,0,w*2+1,1800,x,sign*gap(x)/2,w+.5,900);x+=w
}
g.restore()
}
let hole=(i,k)=>[X(i),cut[X(i)]+k*(gap(X(i))/2+23)]
for(let i=0;i<=N-1;i++)for(let k of [-1,1]){let [x,y]=hole(i,k);circle(x,y+1,5,'#fff5d679',g);circle(x,y,4,'#211912',g)}
function thread(p,q,t){let v=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];let pts=[p,v];line(pts.map(([x,y])=>[x+1,y+3]),'#25120687',8);line(pts,'#a9540e',7);line(pts,'#ffaf21',5.6);line(pts.map(([x,y])=>[x-1,y-1]),'#ffed98',1.8);return v}
for(let i=0;i<Math.min(16,pos);i++){let t=cl(pos-i);thread(hole(i,1),hole(i+1,-1),smooth(t*1.8));thread(hole(i,-1),hole(i+1,1),smooth(t*1.8-.8))}
if(pos<17){let i=Math.min(16,Math.floor(pos)),p=hole(i,1),x=X(pos),y=cut[Math.min(720,Math.round(x))]+gap(x)*.5+23
g.save();g.translate(x,y);g.scale(1-smooth(pos-16),1-smooth(pos-16));g.beginPath();g.moveTo(p[0]-x,p[1]-y);g.bezierCurveTo(-37,99,114,80,64,4);g.bezierCurveTo(49,-17,20,18,24,38);for(let [w,col] of [[7,'#985316'],[5,'#ffb425'],[1.6,'#ffe58a']]){g.strokeStyle=col;g.lineWidth=w;g.stroke()}
g.translate(24,38);g.rotate(-.95);g.shadowColor='#0009';g.shadowBlur=4;g.shadowOffsetY=4;line([[-10,0],[100,0]],'#626365',7);g.shadowColor='transparent';line([[-10,-1],[100,-1]],'#fffef8',4);line([[-7,0],[4,0]],'#915219',2);g.restore()}
el('hint').textContent=pos===17?'Mended  ·  Stitch again':pos>0?'Keep stitching →':'Slide along the tear →'
}
function frame(now){let dt=Math.min(.32,(now-last)/1000);last=now;let prev=pos;pos=Math.min(target,pos+dt*(auto?5:12));if(Math.floor(pos)>Math.floor(prev))tick();draw();active=pos<target;if(active)requestAnimationFrame(frame)}
function start(){if(!active){active=true;last=performance.now();requestAnimationFrame(frame)}}
function size(){dpr=Math.min(2,devicePixelRatio);c.width=innerWidth*dpr;c.height=innerHeight*dpr;s=Math.min(innerWidth*.88/720,innerHeight*.78/970);bx=innerWidth/2-369*s;by=innerHeight*.455-442*s;draw()}
function clear(){target=pos=0;auto=drag=false;draw()}
function follow(e){if(!drag)return;let x=(e.clientX-bx)/s-10;target=Math.max(target,Math.min(17,Math.round((x-14)/40)));if(target>=15.8)target=17;start()}
c.onpointerdown=e=>{sound();if(pos===17)return;drag=true;auto=false;c.setPointerCapture(e.pointerId);follow(e)}
c.onpointermove=follow;c.onlostpointercapture=()=>drag=false
el('hint').onclick=()=>{sound();if(pos===17)return clear();auto=true;target=17;start()}
el('reset').onclick=clear;el('sound').onclick=()=>{enabled=!enabled;el('sound').setAttribute('aria-pressed',enabled);sound();tick()}
onresize=size;size()
