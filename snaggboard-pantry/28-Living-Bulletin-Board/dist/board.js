const $=id=>document.getElementById(id),board=$('board'),rand=Math.random
function texture(cork){
let c=document.createElement('canvas'),a=c.getContext('2d'),n=c.width=c.height=600
if(cork){
a.fillStyle='#be8958';a.fillRect(0,0,n,n)
for(let j=0;j<65000;j++){let x=rand()*n,y=rand()*n,h=rand()**4*6+.6;a.fillStyle=rand()<.54?'rgba(80,32,9,'+rand()*.45+')':'rgba(255,216,153,'+rand()*.51+')';a.beginPath();a.moveTo(x-h,y);a.lineTo(x,y-h*.6);a.lineTo(x+h*1.4,y-h*.4);a.lineTo(x+h*.5,y+h*.8);a.fill()}
for(let i=0;i<32;i++){let x=rand()*n,y=rand()*n;a.fillStyle='#ffcf9c';a.fillRect(x,y+1,2,2);a.fillStyle='#542715';a.fillRect(x,y,2,2)}
}
let im=a.getImageData(0,0,n,n),d=im.data;for(let i=0;i<d.length;i+=4){let v=(rand()-.5)*34;if(cork){for(let j=0;j<3;j++)d[i+j]+=v}else d[i+3]=rand()**3*43}
a.putImageData(im,0,0);return 'url('+c.toDataURL()+')'}
document.body.style.backgroundImage=texture(true);document.body.style.backgroundSize='425px';document.body.style.setProperty('--grain',texture(false))
const ink='#181923',cream='#fff4cd',pink='#ffaed2',lime='#e6fc71',blue='#203cbb',orange='#ff5629'
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const txt=(s,y,size,col,x=180,extra='',font='Arial')=>'<text x="'+x+'" y="'+y+'" fill="'+col+'" font-family="'+font+'" font-weight="900" font-size="'+size+'" text-anchor="middle" '+extra+'>'+s+'</text>'
const circle=(x,y,r,c,ex='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+ex+'/>'
const path=(d,c,ex='')=>'<path d="'+d+'" fill="'+c+'" '+ex+'/>'
const star=(x,y,s,c)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+path('M0 -1Q.1 -.1 1 0Q.1 .1 0 1Q-.1 .1 -1 0Q-.1 -.1 0 -1',c)+'</g>'
const daisy=(x,y,s,c)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+many(10,i=>'<ellipse cy="-57" rx="23" ry="49" fill="'+c+'" transform="rotate('+i*36+')"/>')+circle(0,0,39,'#ffae21')+circle(-13,-6,4,ink)+circle(13,-6,4,ink)+path('M-16 8Q0 29 16 8','none','stroke="#171717" stroke-width="4"')+'</g>'
function design(i){
let body='',bg,fg,name,when,where,top
if(i===0){
bg=blue;fg=cream;top='REC SPORTS';name='3 on 3';when='FRI  •  5 PM';where='PAYTON CENTER'
body=txt('3 ON 3',147,93,cream,180,'letter-spacing="-6" font-style="italic"')+txt('B A S K E T B A L L',174,18,lime)
+'<g transform="translate(180 279) rotate(-27)">'+circle(0,0,91,orange)+path('M-91 0H91 M0 -91V91 M-62 -67Q-4 0 -62 67 M62 -67Q4 0 62 67','none','stroke="#131930" stroke-width="6"')+'</g>'+star(55,305,25,lime)+star(296,222,21,lime)+star(73,202,12,lime)
}else if(i===1){
bg=pink;fg=ink;top='CAMPUS RADIO';name='Vinyl Night';when='SAT  •  8 PM';where='UNION LOUNGE'
body=circle(180,222,144,ink)+many(13,k=>circle(180,222,62+k*6,'none','stroke="#494150" stroke-width="1.6"'))+circle(180,222,49,orange)+circle(180,222,7,pink)+star(289,232,31,cream)+star(73,307,23,cream)+'<g transform="rotate(-11 180 228)">'+txt('Vinyl',177,92,cream,167,'font-style="italic" letter-spacing="-6" stroke="#181923" stroke-width="3" paint-order="stroke"','Georgia')+txt('Night',315,89,cream,177,'font-style="italic" letter-spacing="-5" stroke="#181923" stroke-width="3" paint-order="stroke"','Georgia')+'</g>'
}else if(i===2){
bg='#ffdf68';fg='#1b462f';top='SHOP STUDENT MADE';name='Yard Market';when='SUN  •  12 PM';where='THE PLAZA'
body=txt('Yard',132,78,fg,180,'letter-spacing="-5"','Georgia')+txt('Market',201,77,fg,180,'letter-spacing="-5"','Georgia')+daisy(178,291,.85,'#fff8de')+daisy(66,266,.43,'#ff8056')+daisy(291,323,.46,'#ff8056')
}else if(i===3){
bg='#163f39';fg='#fff2c6';top='FILM SOCIETY';name='Movie on the Lawn';when='THU  •  7 PM';where='WEST LAWN'
body=txt('MOVIE',124,77,fg,180,'letter-spacing="-4"')+txt('on the Lawn',174,43,'#f9b7c7',180,'font-style="italic"','Georgia')
+path('M182 300L345 200V366Z','#ffda72')+'<rect x="44" y="267" width="124" height="77" rx="10" fill="'+fg+'"/>'+path('M154 294L201 269V337L154 313Z',fg)+many(2,j=>circle(82+79*j,233,39,fg)+many(5,k=>circle(82+j*79+21*Math.sin(1.257*k),233+21*Math.cos(1.257*k),8,bg)))+star(256,288,34,bg)+star(313,251,15,bg)+star(305,323,11,bg)
}else if(i===4){
bg='#ff5b32';fg='#281529';top='POETRY CLUB';name='Open Mic';when='WED  •  6 PM';where='THE ATRIUM'
body=many(20,j=>'<path d="M180 215L180 57" stroke="#ffb55e" stroke-width="6" transform="rotate('+j*18+' 180 215)"/>')+txt('OPEN',202,107,fg,180,'letter-spacing="-8"')+txt('MIC',310,139,fg,180,'letter-spacing="-8"')+txt('Poetry  /  Comedy  /  Soul',359,20,fg)
}else if(i===5){
bg='#addcfb';fg='#2239a1';top='OUTDOOR CLUB';name='Kite Day';when='SAT  •  2 PM';where='CAMPUS GREEN'
body=many(4,j=>'<g transform="translate('+(j%2?296:48)+' '+(94+72*j)+')">'+circle(0,0,31,cream)+circle(33,6,25,cream)+circle(-30,9,22,cream)+'</g>')+path('M185 65L253 119L198 226L126 132Z',orange)+path('M185 65L198 226L126 132Z',pink)+path('M185 65L253 119L126 132Z','#ffce37')+path('M198 225Q180 249 219 256T237 289','none','stroke="#2239a1" stroke-width="3"')+txt('Kite Day',346,76,fg,180,'font-style="italic" letter-spacing="-5"','Georgia')
}else{
let items=[['Jazz','Jam','#bfa8ff','#231747','MUSIC DEPT','FRI  •  7 PM','RECITAL HALL'],['Plant','Swap','#cce675','#244032','GREEN CLUB','TUE  •  4 PM','THE QUAD'],['Art','Fair','#ffb98b','#b02239','ART SOCIETY','MON  •  2 PM','GALLERY']]
let [one,two,b,f,t,w,l]=items[(i-6)%3];bg=b;fg=f;top=t;when=w;where=l;name=one+' '+two
body=star(180,217,177,cream)+txt(one,191,108,fg,180,'font-style="italic" letter-spacing="-7"','Georgia')+txt(two,286,96,fg,180,'letter-spacing="-6"','Georgia')+star(59,97,25,fg)+star(289,334,29,fg)
}
return {name,html:'<svg viewBox="0 0 360 450" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="450" fill="'+bg+'"/>'+txt(top,51,13,fg,180,'letter-spacing="2"')+body+path('M20 387H340','none','stroke="'+fg+'" stroke-width="2"')+txt(when,423,16,fg,79)+txt(where,423,15,fg,248)+'</svg>'}}
let cards=[],z=0,ac,enabled=true,count=6,grab=null,w,h,B,H,portrait
const clamp=(x,l,u)=>Math.max(l,Math.min(u,x)),pinColors=['#fd5541','#f8cd35','#3284ef','#ff7733','#ffedbf','#ef4132']
function rustle(strength=1,pin=false){
if(!window.AudioContext||!enabled)return
ac??=new AudioContext();ac.resume()
let len=pin?.06:.23,b=ac.createBuffer(1,len*ac.sampleRate,ac.sampleRate),d=b.getChannelData(0)
for(let i=0;i<d.length;i++){let t=i/d.length;d[i]=(rand()*2-1)*(pin?Math.exp(-9*t):Math.sin(Math.PI*t)**2*(.65+.23*Math.sin(31*t)+.12*Math.sin(100*t)))}
let f=ac.createBiquadFilter(),s=ac.createBufferSource(),v=ac.createGain();f.type='bandpass';f.frequency.value=pin?950:1250+rand()*540;s.buffer=b;v.gain.value=(pin?.062:.027)*strength;s.connect(f).connect(v).connect(ac.destination);s.start()}
function paint(o){
o.el.style.width=w+'px';o.el.style.height=h+'px'
o.el.style.transform='translate3d('+Math.round(o.x-w/2)+'px,'+Math.round(o.y-h/2)+'px,0) rotate('+o.a+'deg)'}
function layout(){
B=board.clientWidth;H=board.clientHeight;portrait=B/H<1.02
let cols=portrait?2:3,rows=6/cols
w=Math.min(B/(cols+.14),H/((rows+.18)*1.25));h=w*1.25
let dx=Math.min(w*1.15,(B-w*1.01)/(cols-1)),dy=Math.min(h*1.094,(H-h*.98)/(rows-1))
cards.forEach((o,i)=>{
let j=i%6
o.x=o.fx!=null?o.fx*B:B/2+(j%cols-(cols-1)/2)*dx+[.02,-.045,-.045,.04,.05,-.03][j]*w
o.y=o.fy!=null?o.fy*H:H/2+(Math.floor(j/cols)-(rows-1)/2)*dy+[.015,-.025,.015,-.015,.005,-.02][j]*h
paint(o)})}
function flutter(o,p=1){
if(grab?.o===o||!o.el.isConnected)return
o.paper.animate([0,1,-.58,.22,0].map(v=>({transform:'rotate('+v*p*2.7+'deg) rotateX('+(-Math.abs(v)*12*p)+'deg)'})),{duration:610,easing:'ease-in-out'})}
function drop(o){o.el.classList.remove('held');flutter(o);rustle(.74,true)}
function read(o){rustle();$('print').innerHTML=o.html;$('modal').showModal()}
function make(i){
let o=design(i);o.a=[-6,3.5,-4,4.5,-3,6,-7,4,-4][i%9];let el=o.el=document.createElement('button')
el.className='fly';el.setAttribute('aria-label',o.name+' flyer');el.innerHTML='<span class="sheet">'+o.html+'</span><span class="pin"></span>';o.paper=el.firstChild;el.style.setProperty('--pin',pinColors[i%6]);el.style.zIndex=++z;board.append(el);cards.push(o)
el.onpointerdown=e=>{
if(grab||e.button!==0)return
el.setPointerCapture(e.pointerId);el.style.zIndex=++z;grab={o,id:e.pointerId,x:e.clientX,y:e.clientY,l:o.x,t:o.y,a:o.a}
for(let a of [...el.getAnimations(),...o.paper.getAnimations()])a.cancel()
el.classList.add('held');rustle(.65)}
el.onpointermove=e=>{
if(grab?.o!==o||e.pointerId!==grab.id)return
let u=e.clientX-grab.x,v=e.clientY-grab.y
if(!grab.drag&&Math.hypot(u,v)<6)return
grab.drag=true;o.x=clamp(grab.l+u,w*.37,B-w*.37);o.y=clamp(grab.t+v,h*.41,H-h*.39);o.fx=o.x/B;o.fy=o.y/H;o.a=clamp(grab.a+u/w*5,-12,12);paint(o)}
el.onpointerup=e=>{if(grab?.o!==o||grab.id!==e.pointerId)return
let drag=grab.drag;grab=null;el.classList.remove('held');if(drag)drop(o);else read(o)}
el.onlostpointercapture=()=>{if(grab?.o===o){grab=null;drop(o)}}
el.onclick=e=>{if(!e.detail)read(o)}
return o}
function reset(){grab=null;cards=[];z=0;count=6;board.replaceChildren();for(let i=0;i<6;i++)make(i);layout()}
function add(){
let i=count++%3
if(cards.length===9){let old=cards.splice(6,1)[0];old.el.remove()}
let o=make(6+i);o.fx=portrait?[.5,.67,.33][i]:[.5,.72,.28][i];o.fy=[.49,.63,.35][i];layout();rustle()
o.el.animate([{translate:'-18vw 85vh',rotate:'-22deg'},{translate:'3vw -2vh',rotate:'4deg',offset:.79},{translate:'0 0',rotate:'0deg'}],{duration:655,easing:'cubic-bezier(.25,.7,.34,1)'})
o.el.lastChild.animate([{opacity:0,transform:'translateY(-70px) scale(2)'},{opacity:1,transform:'none'}],{duration:170,delay:548,fill:'backwards'})
setTimeout(()=>{if(!o.el.isConnected)return;rustle(.84,true);cards.forEach(c=>flutter(c,c===o?1.3:.44))},660)}
$('reset').onclick=()=>{rustle();reset()};$('add').onclick=add
$('sound').onclick=()=>{$('sound').setAttribute('aria-pressed',enabled=!enabled);rustle()}
$('close').onclick=()=>$('modal').close()
$('modal').onclick=e=>{if(e.target===$('modal'))$('modal').close()}
$('modal').onclose=()=>rustle(.55)
window.onresize=layout;reset()
setInterval(()=>{if(!document.hidden&&!grab&&!$('modal').open)flutter(cards[Math.floor(rand()*cards.length)],.47)},3900)
