const $=id=>document.getElementById(id),pi=Math.PI,cl=x=>Math.max(0,Math.min(1,x))
let seed=15,r=()=> (seed=seed*16807%2147483647)/2147483647
function ctx(w,h,c=document.createElement('canvas')){c.width=w;c.height=h;return c.getContext('2d')}
function grain(a,v){let {width:w,height:h}=a.canvas,I=a.getImageData(0,0,w,h),d=I.data;for(let i=0;i<d.length;i+=4){let n=(r()+r()-1)*v;for(let j=0;j<3;j++)d[i+j]+=n}a.putImageData(I,0,0)}
let desk=ctx(380,380);desk.fillStyle='#536c65';desk.fillRect(0,0,380,380);grain(desk,20);document.body.style.backgroundImage='url('+desk.canvas.toDataURL()+')'
const d=ctx(1440,1800,$('dry')),art=ctx(1440,1800),out=ctx(1080,1350,$('wet')),W=360,H=450,mask=ctx(W,H),map=mask.createImageData(W,H)
let a,ink='#183f43',cream='#fff1ce',scarlet='#e84a23'
function path(p,f,l,w=1){let z=typeof p==='string'?new Path2D(p):p;if(f){a.fillStyle=f;a.fill(z)}if(l){a.strokeStyle=l;a.lineWidth=w;a.stroke(z)}return z}
function dot(x,y,r,col){a.fillStyle=col;a.beginPath();a.arc(x,y,r,0,2*pi);a.fill()}
function koi(x,y,s,angle,alt){
a.save();a.translate(x,y);a.rotate(angle);a.scale(s,s)
let fin=alt?'#f19943':'#fff0cf'
for(let k of [-1,1]){a.save();a.scale(k,1);path('M34 62 Q115 88 89 143 Q41 132 30 90Z',fin,ink,1.5)
for(let i=0;i<8;i++)path('M39 78 Q'+(55+i*6)+' 97 '+(53+i*5)+' '+(115+i*3),null,'#8b7256',.8);a.restore()}
path('M-52 270 C-81 318 -83 363 -44 404 Q-45 353 -22 334 Q23 370 65 364 Q-2 319 -26 276Z',fin,ink,1.5)
for(let i=0;i<10;i++)path('M-39 287 Q'+(-78+i*9)+' 334 '+(i<5?-56+i*4:12+(i-5)*8)+' '+(i<5?375-i*6:328+i*3),null,'#97634599',1)
let body=path('M0 0 C51 0 70 82 43 145 S-40 226 -28 282 L-52 286 C-79 221 -32 207 -49 131 C-67 44 -41 0 0 0Z',alt?'#f7a235':cream,ink,2)
a.save();a.clip(body)
for(let [u,v,b,c] of [[-14,32,33,scarlet],[37,93,34,alt?cream:scarlet],[-35,143,42,alt?ink:scarlet],[-9,220,28,scarlet],[-54,277,13,ink],[33,61,9,ink],[-39,85,12,ink],[9,155,13,ink]]){
for(let i=0;i<19;i++){let t=i*2.4;dot(u+b*.59*Math.cos(t)*r(),v+b*.63*Math.sin(t)*r(),b*(.36+r()*.35),c)}}
for(let j=0;j<25;j++)for(let i=-6;i<6;i++){let u=i*13+j%2*6.5,v=78+j*9;path('M'+u+' '+v+' q6.5 10 13 0',null,'#884e353f',1)}
path('M-5 72Q15 113 -18 176Q-28 134 -5 72','#ffefc68a','#93633d99')
path('M-40 43Q-19 77 0 61Q18 76 41 43',null,'#663c2c88',1.5);a.restore()
for(let k of [-1,1]){dot(38*k,35,6,cream);dot(38*k,35,4.5,'#12272d');dot(38*k-1,33,1.4,'white');path('M'+(17*k)+' 6 q'+(34*k)+' -14 '+(41*k)+' 14',null,cream,2)}
a.restore()}
function pad(x,y,s,t,col){a.save();a.translate(x,y);a.scale(s,s);a.rotate(t)
let z=new Path2D();z.moveTo(0,0);for(let i=0;i<=120;i++){let b=.21+i*.049,rad=102+3*Math.sin(7*b)+2*Math.sin(17*b);z.lineTo(rad*Math.cos(b),rad*.87*Math.sin(b))}z.closePath();path(z,col,ink,1.5)
for(let i=0;i<16;i++){a.rotate(.369);path('M0 0 Q39 -7 83 0',null,'#f1e59977',1.4)}a.restore()}
function flower(x,y,s){a.save();a.translate(x,y);a.scale(s,s);for(let j=0;j<3;j++){for(let i=0;i<11;i++){a.rotate(2*pi/11);path('M0 0Q-29 -32 0 -77Q29 -32 0 0',j===0?'#f9a493':'#ffe3c6','#b76350',1);path('M0 0L0 -59',null,'#f1987b',1.5)}a.scale(.74,.74);a.rotate(.32)}dot(0,0,37,'#ffb52e');for(let i=0;i<24;i++)dot(r()*44-22,r()*44-22,3,'#a75423');a.restore()}
function print(){
a=art;a.scale(2,2);a.fillStyle='#e1cfaa';a.fillRect(0,0,720,900);a.save();a.beginPath();a.rect(30,30,660,840);a.clip()
let grad=a.createLinearGradient(90,0,580,900);grad.addColorStop(0,'#418d88');grad.addColorStop(.55,'#13606c');grad.addColorStop(1,'#103f52');a.fillStyle=grad;a.fillRect(0,0,720,900)
for(let i=0;i<140;i++)dot(r()*720,r()*900,10+r()*85,r()<.5?'#a1dfbe0e':'#072c470e')
for(let [x,y,n] of [[258,273,13],[465,648,12],[647,130,7],[80,760,8]])for(let j=0;j<n;j++){a.beginPath();a.arc(x,y,30+j*14+r()*5,r()*3,pi+r()*3);a.strokeStyle='#c5f1d889';a.lineWidth=r()*2+.5;a.stroke()}
for(let i=0;i<80;i++){let x=r()*720,y=r()*900,b=r()*5;dot(x,y,b,'#cef9da77');dot(x,y,b*.72,'#266878')}
pad(94,217,.76,1.2,'#759552');pad(183,58,1,-.3,'#a5ad4e');pad(62,83,1.1,.6,'#437852');flower(140,147,.91)
pad(660,704,.8,2.4,'#47794f');pad(501,865,.82,-1.5,'#698e43');pad(641,849,1.1,3.7,'#98a34a');flower(579,774,.8)
koi(222,256,1.11,-.19,false);koi(498,653,1.13,pi-.19,true)
a.restore()
let I=art.getImageData(0,0,1440,1800),v=I.data,L=new Float32Array(v.length/4)
for(let i=0;i<L.length;i++)L[i]=v[4*i]*.32+v[4*i+1]*.57+v[4*i+2]*.11
for(let i=0;i<L.length;i++){let z=L[i],e=Math.max(Math.abs(z-L[i+3]),Math.abs(z-L[i+4320]),Math.abs(z-L[i-3]),Math.abs(z-L[i-4320]))||0
let n=cl(e/72)*.58+cl((190-z)/130)*.115
v[i*4]=252-192*n;v[i*4+1]=241-152*n;v[i*4+2]=213-126*n}
d.putImageData(I,0,0);grain(d,28);grain(art,36)
}
print()
const noise=new Float32Array(W*H),level=new Float32Array(W*H)
for(let i=0;i<noise.length;i++){let x=i%W,y=i/W;noise[i]=Math.sin(x*.13+Math.sin(y*.12)*2)*2+Math.sin(y*.22+x*.08)*1.7+Math.cos(x*.34-y*.32)*.85+(r()-.5)*5}
let drops=[],last=null,enabled=true,ac,then=-999,run=false,soaked=false,full=0
function plip(){let t=performance.now();if(!enabled||t-then<145||!window.AudioContext)return;then=t;ac??=new AudioContext();if(ac.state==='suspended')ac.resume()
let o=ac.createOscillator(),v=ac.createGain(),u=ac.currentTime,f=380+r()*170;o.frequency.setValueAtTime(f,u);o.frequency.exponentialRampToValueAtTime(f*1.8,u+.08);v.gain.setValueAtTime(0,u);v.gain.linearRampToValueAtTime(.012,u+.006);v.gain.exponentialRampToValueAtTime(.00001,u+.21);o.connect(v).connect(ac.destination);o.start();o.stop(u+.23)}
function add(x,y,R){drops.push({x,y,R,start:performance.now()});if(!run){run=true;requestAnimationFrame(frame)}}
function frame(t){
let live=[]
for(let p of drops){
let {x,y,R,start}=p,k=cl((t-start)/1900),b=5+(R-5)*(1-Math.pow(1-Math.sqrt(k),2)),m=b+10
if(k<1)live.push(p)
for(let j=Math.max(0,Math.floor(y-m));j<Math.min(H,y+m);j++)for(let l=Math.max(0,Math.floor(x-m));l<Math.min(W,x+m);l++){
let i=j*W+l;if(level[i]>=1)continue
let q=cl((b-Math.sqrt((l-x)**2+(j-y)**2)+noise[i]*Math.min(1,b/28))/9)
if(q>level[i]){if(q===1)full++;level[i]=q;map.data[4*i+3]=255*Math.sqrt(q)}
}}
drops=live;mask.putImageData(map,0,0);out.globalCompositeOperation='source-over';out.clearRect(0,0,1080,1350);out.drawImage(art.canvas,0,0,1080,1350);out.globalCompositeOperation='destination-in';out.drawImage(mask.canvas,0,0,1080,1350)
out.globalCompositeOperation='source-over'
for(let p of live){let k=cl((t-p.start)/620);if(k===1)continue;out.strokeStyle='rgba(255,251,219,'+(.75*(1-k))+')';out.lineWidth=3*(1-k);out.beginPath();out.arc(p.x*3,p.y*3,5+98*Math.sqrt(k),0,2*pi);out.stroke()}
if(full>W*H*.995)soaked=true
$('hint').textContent=soaked?'Dry the paper':full?'Soak the whole print':'Touch to add water'
run=live.length>0;if(run)requestAnimationFrame(frame)
}
function drop(e){let box=$('sheet').getBoundingClientRect(),x=e.clientX-box.left-box.width/2,y=e.clientY-box.top-box.height/2,t=pi/100,s=W/$('sheet').offsetWidth,u=180+(x*Math.cos(t)-y*Math.sin(t))*s,v=225+(x*Math.sin(t)+y*Math.cos(t))*s
if(last&&Math.hypot(last[0]-u,last[1]-v)<21)return
add(u,v,last?49+r()*16:80+r()*15);last=[u,v];plip()}
let sheet=$('sheet');sheet.onpointerdown=e=>{sheet.setPointerCapture(e.pointerId);last=null;drop(e)}
sheet.onpointermove=e=>{if(sheet.hasPointerCapture(e.pointerId))drop(e)}
function dry(){level.fill(0);map.data.fill(0);full=0;soaked=false;drops=[];out.clearRect(0,0,1080,1350);$('hint').textContent='Touch to add water'}
$('hint').onclick=()=>{if(soaked)return dry();plip();add(182,221,318)}
$('reset').onclick=dry;$('sound').onclick=()=>{$('sound').setAttribute('aria-pressed',enabled=!enabled);plip()}
