const W=1000,H=1250,{cos,sin,min,max,PI,abs,hypot,floor}=Math,$=s=>document.querySelector(s)
const [sheet,dust]=document.querySelectorAll('canvas'),hint=$('span'),sound=$('#sound')
function surface(canvas=document.createElement('canvas'),w=W,h=H){canvas.width=w;canvas.height=h;return canvas.getContext('2d',{willReadFrequently:true})}
const out=surface(sheet),dc=surface(dust),g=surface(undefined,340,340)
let seed=427,rand=()=> (seed=seed*16807%2147483647)/2147483647
function grain(c,n){let im=c.getImageData(0,0,c.canvas.width,c.canvas.height),p=im.data
for(let i=0;i<p.length;i+=4){let d=(rand()+rand()+rand()-1.5)*n;for(let j=0;j<3;j++)p[i+j]+=d}c.putImageData(im,0,0);return im}
g.fillStyle='#888';g.fillRect(0,0,340,340);grain(g,114);document.body.style.setProperty('--grain','url('+g.canvas.toDataURL()+')')
function scene(n){
 const c=surface(),ink=n?'#0b162f':'#153546',cream=n?'#c4d9dc':'#fff2cd',red=n?'#8e3e45':'#c73e26',sun=n?'#ffefb1':'#fa5329'
 const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},path=(d,f)=>{c.fillStyle=f;c.fill(new Path2D(d))},circle=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()}
 const dot=(x,y,r,f)=>{c.save();c.translate(x,y);c.scale(r,r);path('M0 -1Q.06 -.05 .76 0Q.05 .04 0 1Q-.06 .04 -.76 0Q-.06 -.04 0 -1',f);c.restore()}
 rect(0,0,W,H,'#f9edcf');c.save();c.beginPath();c.rect(51,51,898,1148);c.clip()
 let sky=c.createLinearGradient(0,50,0,797);sky.addColorStop(0,n?'#0c1944':'#ee9d74');sky.addColorStop(.74,n?'#284d8c':'#ffd495');sky.addColorStop(1,n?'#658aab':'#ffdfac');rect(0,0,W,800,sky)
 if(n){
 for(let i=0;i<590;i++){let x=rand()*W,y=rand()*670;circle(x,y,rand()*1.9+.4,'#fff9d5b0');if(i%21===0)dot(x,y,5+rand()*10,cream)}
 let halo=c.createRadialGradient(310,339,85,310,339,288);halo.addColorStop(0,'#fff0b530');halo.addColorStop(1,'#fff8da00');rect(0,0,680,670,halo)
 }
 circle(310,339,144,sun)
 if(!n){
 for(let [x,y,w] of [[-40,233,286],[290,449,280],[-52,473,446],[713,202,333],[815,249,209],[15,520,223]]){
 c.save();c.translate(x,y);c.scale(w/300,1);path('M0 0Q30 -8 61 -8 Q91 -46 136 -28 Q172 -80 211 -24 Q245 -30 261 -10L310 0Z','#ffeab6');rect(37,6,205,3,'#fff1c1');c.restore()}
 for(let [x,y,r] of [[445,182,1],[526,251,.65],[355,222,.52],[236,568,.7],[174,526,.44]]){
 c.save();c.translate(x,y);c.scale(r,r);c.rotate(-.22);path('M-49 -13Q-15 -16 0 0 Q21 -22 54 -13 Q16 -11 0 10 Q-21 -9 -49 -13',ink);c.restore()}
 }
 seed=63
 path('M0 623 L85 650L159 635L224 679L269 670L371 709L417 699L580 765L1000 730V800H0Z',n?'#253663':'#af7470')
 path('M0 670L113 703L169 696L264 728L314 725L422 765H0Z',n?'#18284b':'#527680')
 rect(0,761,1000,450,n?'#133465':'#18798a')
 for(let i=0;i<1250;i++){let x=rand()*W,y=762+rand()*448,w=rand()**2*99+3
 rect(x,y,w,1+rand()*4,abs(x-280)<rand()*(y-740)*.47+17?(n?'#feec9bcb':'#ffcf82'):(rand()<.45?'#fff9d84d':'#031e4040'))}
 // Headland and weathered stone
 path('M395 842L475 770L527 732L610 683L792 659L1000 612V1100L846 1001L745 977L631 904L552 887Z',ink)
 path('M423 827L528 730L604 681L852 650L1000 611L881 707L664 754L574 743Z',n?'#23606a':'#536e48')
 for(let i=0;i<48;i++){
 let x=474+rand()*516,y=804+(x-474)*.35+rand()*98,w=25+rand()*85
 c.save();c.translate(x,y);c.scale(w/100,w/100);path('M-65 20L-38 -26L20 -54L65 -6L74 51L-18 42Z',ink);path('M-65 20L-38 -26L20 -54L-19 -13Z',n?'#314566':'#6c6761');c.restore()
 }
 function pine(x,y,h){c.save();c.translate(x,y);c.scale(h/180,h/180);rect(-4,-150,8,160,ink);for(let i=0;i<12;i++){let w=11+i*3;path('M0 '+(-185+i*11)+'l'+w+' 43 -'+w+' -8 -'+w+' 8Z',ink)}c.restore()}
 for(let i=0;i<21;i++)pine(811+rand()*164,671+rand()*25,57+rand()*105)
 pine(915,661,271);pine(855,650,193)
 // Keeper's cottage
 rect(673,593,132,95,cream);rect(749,595,56,93,n?'#4c6783':'#dba174')
 path('M668 600L701 552H785L817 600Z',red);path('M742 600L781 550L817 600Z',ink);rect(765,633,19,55,ink)
 for(let x of [708,733])rect(x,621,14,25,n?sun:ink)
 // Tower
 path('M620 360H695L730 702H584Z',cream)
 path('M610 451H704L712 523H602ZM596 589H719L725 650H590Z',red)
 path('M666 361H696L731 703H678Z','#11234452')
 for(let y of [415,542,646]){rect(646,y,15,y===646?57:24,ink);if(n)rect(648,y+2,11,19,sun)}
 rect(577,352,161,11,ink);path('M583 362L611 384H707L732 362Z',ink);rect(579,317,157,5,ink)
 for(let x=579;x<740;x+=17)rect(x,319,4,38,ink)
 rect(611,266,94,84,ink);rect(618,274,80,57,n?sun:'#f9bf69')
 for(let x of [635,678])rect(x,273,5,62,ink)
 path('M592 269L658 220L724 269Z',ink);rect(655,195,6,39,ink);circle(658,195,7,ink)
 if(n){let beam=c.createLinearGradient(30,0,658,0);beam.addColorStop(0,'#ffe69b05');beam.addColorStop(1,'#ffed9ca1');path('M658 290L0 361V613L658 312Z',beam);circle(658,301,16,'#fffcce');dot(658,301,58,'#fffbc2')}
 // Rolling surf
 for(let i=0;i<5;i++){
 let y=926+i*67
 c.save();c.translate(0,y);c.rotate((i%2?-.04:.045))
 for(let j=-1;j<5;j++){c.save();c.translate(j*261+(i%2)*112,rand()*26)
 path('M0 3C86 15 164 -107 237 -38Q211 -46 205 -24 Q242 5 287 2V162H0Z',n?['#153667','#205982','#113359','#0d2749','#0b1b39'][i]:['#236a79','#369294','#155668','#103c51','#102f40'][i])
 path('M0 3C86 15 164 -107 237 -38Q211 -46 205 -24Q195 -40 172 -34Q177 -44 192 -46Q115 -38 57 1Z',cream)
 for(let k=0;k<23;k++)circle(145+rand()*101,-47-rand()**3*45,rand()*3,cream)
 for(let k=0;k<5;k++){let u=rand()*115,v=rand()*41;c.strokeStyle='#bbe4d38a';c.lineWidth=rand()*3;c.beginPath();c.moveTo(u,v+33);c.quadraticCurveTo(u+38,v+9,u+105,v+4);c.stroke()}
 c.restore()}
 c.restore()}
 c.restore()
 for(let i=0;i<67000;i++){let x=rand()*W,y=rand()*H;rect(x,y,rand()**4*6+.6,rand()*2+.4,rand()<.66?'#fff6d425':'#451e101c')}
 return grain(c,35)
}
const day=scene(false),night=scene(true),paper=new ImageData(day.data.slice(),W,H)
out.putImageData(paper,0,0)
let ac,vol,filter,muted=false
function enable(){
 if(muted)return
 try{
 if(!ac){
 ac=new (window.AudioContext||window.webkitAudioContext)()
 let src=ac.createBufferSource(),buf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),b=buf.getChannelData(0),r=0
 for(let i=0;i<b.length;i++){if(rand()<.001)r=rand();r*=.982;b[i]=(rand()-.5)*(.48+r)}
 src.buffer=buf;src.loop=true;filter=ac.createBiquadFilter();filter.type='bandpass';filter.Q.value=.65;vol=ac.createGain();vol.gain.value=0;src.connect(filter).connect(vol).connect(ac.destination);src.start()
 }
 ac.resume();sound.setAttribute('aria-pressed','true')
 }catch{}
}
function rub(v){
 if(!vol||muted)return
 const t=ac.currentTime;filter.frequency.setTargetAtTime(720+v*850,t,.02);vol.gain.cancelScheduledValues(t);vol.gain.setTargetAtTime(v*.029,t,.015);vol.gain.setTargetAtTime(0,t+.035,.022)
}
sound.onclick=()=>{muted=sound.getAttribute('aria-pressed')==='true';if(muted){vol.gain.cancelScheduledValues(ac.currentTime);vol.gain.setTargetAtTime(0,ac.currentTime,.012);sound.setAttribute('aria-pressed','false')}else{enable();rub(.42)}}
const resistance=new Float32Array(W*H),wear=new Float32Array(W*H)
for(let i=0;i<wear.length;i++)resistance[i]=.74+rand()*.32
for(let size of [4,12,31]){
 let w=Math.ceil(W/size)+1,grid=Float32Array.from({length:w*(Math.ceil(H/size)+1)},()=>rand()-.5)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 let i=floor(y/size)*w+floor(x/size),u=x/size%1,v=y/size%1
 resistance[y*W+x]+=.25*((grid[i]*(1-u)+grid[i+1]*u)*(1-v)+(grid[i+w]*(1-u)+grid[i+w+1]*u)*v)
 }}
for(let j=0;j<19000;j++){
 let x=rand()*W,y=rand()*H,r=rand()*PI,l=rand()*22
 for(let k=0;k<l;k++)resistance[floor(x+k*cos(r))+floor(y+k*sin(r))*W]+=.18
}
let crumbs=[],active=null,last,anim=false,count=0
function flakes(){
 dc.clearRect(0,0,W,H);crumbs=crumbs.filter(p=>p.life>0)
 for(let p of crumbs){
 p.x+=p.vx;p.y+=p.vy;p.vx*=.86;p.vy*=.86;p.life-=.019;p.a+=p.vx*.04
 dc.save();dc.globalAlpha=min(1,max(0,p.life*2));dc.translate(p.x,p.y);dc.rotate(p.a);dc.fillStyle='#160e065c';dc.fillRect(1,3,p.w,3);dc.fillStyle='#ffedc8';dc.fillRect(0,0,p.w,3);dc.restore()
 }
 anim=crumbs.length>0;if(anim)requestAnimationFrame(flakes)
}
const clamp=x=>max(0,min(1,x))
function stroke(a,b,force=1){
 let dx=b.x-a.x,dy=b.y-a.y,len=hypot(dx,dy),r=112
 if(len>125){let n=Math.ceil(len/120),prev=a;for(let k=1;k<=n;k++){let next={x:a.x+dx*k/n,y:a.y+dy*k/n};stroke(prev,next,len*.0063/n)}return}
 let x0=max(51,floor(min(a.x,b.x)-r)),x1=min(949,Math.ceil(max(a.x,b.x)+r)),y0=max(51,floor(min(a.y,b.y)-r)),y1=min(1199,Math.ceil(max(a.y,b.y)+r))
 if(x1<=x0||y1<=y0)return
 let A=day.data,B=night.data,P=paper.data,changed=0
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
 let i=y*W+x;if(wear[i]>=1.8)continue
 let u=clamp(((x-a.x)*dx+(y-a.y)*dy)/(len*len||1)),xx=x-a.x-u*dx,yy=y-a.y-u*dy
 let f=1-(xx*xx+yy*yy)/(r*r);if(f<=0)continue
 let fall=1-((x-a.x-dx*.5)**2+(y-a.y-dy*.5)**2)/((r+len*.12)**2)
 if(fall<=0)continue
 let v=wear[i]+=force*fall*fall
 let d=v-resistance[i],k=i*4
 if(d>.04){wear[i]=2;count++;P[k]=B[k];P[k+1]=B[k+1];P[k+2]=B[k+2]}
 else{
 let fade=clamp(v*.57)*(.57+resistance[i]*.5)+.4*clamp(1+d*5),edge=clamp((d+.045)*12)
 for(let j=0;j<3;j++)P[k+j]=(A[k+j]*(1-fade)+(251-14*j)*fade)*(1-edge)+B[k+j]*edge*.71
 changed++
 }
 }
 out.putImageData(paper,0,0,x0,y0,x1-x0,y1-y0)
 if(changed>100&&len>0){
 for(let j=0;j<min(8,len/12)&&crumbs.length<95;j++){
 let a=rand()*PI*2,s=rand()*75
 crumbs.push({x:b.x+s*cos(a),y:b.y+s*sin(a),vx:dx/len*4+cos(a)*6,vy:dy/len*4+sin(a)*6,w:3+rand()*10,a,life:.5+rand()*.7})
 }
 if(!anim)flakes()
 }
}
function point(e){let rect=sheet.getBoundingClientRect(),x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2,s=W/sheet.clientWidth,r=PI/60
 return {x:500+s*(x*cos(r)-y*sin(r)),y:625+s*(y*cos(r)+x*sin(r)),t:e.timeStamp}}
sheet.onpointerdown=e=>{
 if(active!==null)return
 active=e.pointerId;sheet.setPointerCapture(active);enable();last=point(e);stroke(last,last,.22);rub(.25);hint.style.opacity=0
}
sheet.onpointermove=e=>{
 if(e.pointerId!==active)return
 let p=point(e),d=hypot(p.x-last.x,p.y-last.y)
 if(d<1)return
 stroke(last,p,min(d,120)*.0063);rub(min(1,d/max(1,p.t-last.t)*.28));last=p
}
sheet.onlostpointercapture=sheet.onpointerup=sheet.onpointercancel=e=>{if(active===e.pointerId){active=null;rub(0)}}
$('#reset').onclick=()=>{active=null;count=0;wear.fill(0);crumbs=[];paper.data.set(day.data);out.putImageData(paper,0,0);hint.style.opacity=1;rub(.3)}
sheet.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enable();let p={x:500,y:625};stroke(p,p,.62);rub(.52)}}
