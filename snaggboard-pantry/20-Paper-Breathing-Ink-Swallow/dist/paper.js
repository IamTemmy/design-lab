const $=s=>document.querySelector(s),page=$('#page'),shadow=$('#shadow'),shade=shadow.getContext('2d'),btn=$('button'),hint=$('span')
const {sin,cos,exp,PI,min,max,abs,pow}=Math
let seed=207,rand=()=> (seed=seed*16807%2147483647)/2147483647
function surface(n){let c=document.createElement('canvas');c.width=c.height=n;return c.getContext('2d')}
let g=surface(320),a=surface(1536)
function grain(c,n,amount){
 let pixels=c.getImageData(0,0,n,n),p=pixels.data
 for(let i=0;i<p.length;i+=4){
 let d=(rand()+rand()+rand()-1.5)*amount
 for(let k=0;k<3;k++)p[i+k]+=d
 }
 c.putImageData(pixels,0,0)
}
g.fillStyle='#888';g.fillRect(0,0,320,320);grain(g,320,96)
document.body.style.setProperty('--grain','url('+g.canvas.toDataURL()+')')
a.fillStyle='#fff9e9';a.fillRect(0,0,1536,1536)
for(let i=0;i<44000;i++){
 let x=rand()*1536,y=rand()*1536,r=rand()*PI,l=rand()**4*17+1
 a.strokeStyle=rand()<.65?'#78512a14':'#ffffffbd';a.lineWidth=rand()*1.5;a.beginPath();a.moveTo(x,y);a.quadraticCurveTo(x+cos(r)*l*.5+1,y+sin(r)*l*.5,x+cos(r)*l,y+sin(r)*l);a.stroke()
}
// Indigo linocut, with individually tapered primary feathers
a.save();a.translate(870,700);a.rotate(-.63);a.scale(.91,.91)
const ink='#194578',deep='#103460',white='#fff8e4'
function paint(path,color=ink){a.fillStyle=color;a.fill(new Path2D(path))}
paint('M-64 -9Q-210 -80 -361 -173Q-287 -92 -189 -18Q-269 29 -417 89Q-229 60 -83 29L-18 14Z',deep)
paint('M-87 -10Q-244 -71 -327 -146L-149 -23L-342 70Q-208 24 -95 17Z','#326298')
function wing(flip){
 a.save();a.scale(1,flip)
 paint('M92 1 Q94 -155 -74 -237 Q-153 -276 -334 -303 Q-139 -216 -129 -119 Q-127 -49 -62 1Z')
 for(let i=0;i<12;i++){
 let x=-350+i*28-(i*i*.53),y=-308+i*12+i*i*.79
 let u=38-i*10,v=-135+i*10
 paint('M'+u+' '+v+' Q'+(u-94)+' '+(y+18)+' '+x+' '+y+' Q'+(x+72)+' '+(y+44)+' '+(u-50)+' '+(v+29)+' Z',i%3===0?deep:'#1b487c')
 paint('M'+(u-48)+' '+(v+20)+' Q'+(u-84)+' '+(y+62)+' '+(x+17)+' '+(y+8)+' Q'+(u-87)+' '+(y+62)+' '+(u-48)+' '+(v+21.8)+'Z',white)
 }
 paint('M85 -12Q77 -165 -145 -238Q-76 -194 -93 -151Q-127 -60 -46 -4Z',ink)
 for(let i=0;i<190;i++){
 let x=rand()*134-79,y=-28-rand()*130
 if(y< x*.76-113||x>45+y*.24)continue
 a.fillStyle=rand()<.5?'#fff8e479':'#102f5f';a.beginPath();a.ellipse(x,y,rand()*10+2,rand()*1.4,.89,0,2*PI);a.fill()
 }
 a.restore()
}
wing(1);a.save();a.rotate(-.14);a.scale(.91,1.04);wing(-1);a.restore()
paint('M-175 -12 Q-54 -47 45 -48 C110 -80 145 -54 164 -32 L217 -20 L165 -9 Q146 31 85 41 Q-8 65 -175 -12Z',deep)
paint('M-122 -6 Q4 25 109 3 L137 14 Q72 81 -122 -6Z',white)
paint('M100 4Q118 -12 163 -13Q152 9 132 20Z','#b85936')
paint('M88 -40 Q121 -63 150 -37 Q120 -49 88 -40Z','#7193aa')
a.fillStyle=white;a.beginPath();a.arc(137,-28,5,0,PI*2);a.fill();a.fillStyle=deep;a.beginPath();a.arc(138,-28,3.3,0,PI*2);a.fill()
a.restore();grain(a,1536,15)
let audio,gain,muted=false
function sound(){
 if(muted)return
 try{
 if(!audio){
 audio=new (window.AudioContext||window.webkitAudioContext)()
 const sr=audio.sampleRate,b=audio.createBuffer(1,sr*7,sr),d=b.getChannelData(0)
 let grit=0,soft=0
 for(let i=0;i<d.length;i++){if(Math.random()<.00055)grit=Math.random()*1.4;grit*=.987;soft=.92*soft+.08*(Math.random()-.5);d[i]=(Math.random()-.5)*(.22+grit+abs(soft))+soft}
 let s=audio.createBufferSource(),filter=audio.createBiquadFilter();gain=audio.createGain();gain.gain.value=0;s.buffer=b;s.loop=true;filter.type='bandpass';filter.frequency.value=1300;filter.Q.value=.58;s.connect(filter).connect(gain).connect(audio.destination);s.start()
 }
 audio.resume();btn.setAttribute('aria-pressed','true')
 }catch{}
}
btn.onclick=()=>{muted=btn.getAttribute('aria-pressed')==='true';if(!muted)sound();else{btn.setAttribute('aria-pressed','false');gain.gain.setTargetAtTime(0,audio.currentTime,.025)}}
let W,H,S,D,ox,oy,angle=-.065,px=0,py=0,pressure=0,held=false
const gl=page.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false})
const N=64,L=N+1,verts=new Float32Array(L*L*5),indices=[]
for(let j=0;j<N;j++)for(let i=0;i<N;i++){let k=j*L+i;indices.push(k,k+1,k+L,k+1,k+1+L,k+L)}
let buffer
if(gl){
 const p=gl.createProgram()
 function shader(type,code){let s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
 shader(gl.VERTEX_SHADER,'attribute vec2 xy,uv;attribute float light;varying vec2 v;varying float f;void main(){v=uv;f=light;gl_Position=vec4(xy,0.,1.);}')
 shader(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v;varying float f;uniform sampler2D paper;void main(){vec3 c=texture2D(paper,v).rgb;vec2 q=min(v,1.-v);float noise=fract(sin(dot(floor(v*1300.),vec2(15.421,6.33)))*3125.7);float d=min(q.x,q.y)-noise*.0016;gl_FragColor=vec4(c*f+vec3(.015,.025,.054)*max(0.,1.-f)*3.+.055*(1.-smoothstep(.001,.003,d)),smoothstep(0.,.0009,d));}')
 gl.linkProgram(p);gl.useProgram(p);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
 ;['xy','uv','light'].forEach((s,i)=>{let k=gl.getAttribLocation(p,s);gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,i===2?1:2,gl.FLOAT,false,20,i*8)})
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,a.canvas)
 for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
}else{page.style.background='url('+a.canvas.toDataURL()+') center/contain no-repeat'}
function resize(){
 W=innerWidth;H=innerHeight;D=min(devicePixelRatio,2);S=min(W*.83,H*.69);ox=W*.5;oy=H*.465
 page.width=W*D;page.height=H*D;shadow.width=W;shadow.height=H
 if(gl)gl.viewport(0,0,page.width,page.height)
 else page.style.backgroundSize=S+'px'
}
resize();onresize=resize
function point(e){let x=(e.clientX-ox)/S,y=(e.clientY-oy)/S;px=max(-.49,min(.49,x*cos(angle)+y*sin(angle)));py=max(-.49,min(.49,y*cos(angle)-x*sin(angle)))}
function start(){held=true;sound();hint.style.opacity=0}
page.onpointerdown=e=>{page.setPointerCapture(e.pointerId);point(e);start()}
page.onpointermove=e=>{if(held)point(e)}
page.onpointerup=page.onpointercancel=onblur=()=>held=false
onkeydown=e=>{if(e.code==='Space'&&e.target!==btn){e.preventDefault();px=py=0;start()}}
onkeyup=e=>{if(e.code==='Space')held=false}
document.onvisibilitychange=()=>{if(document.hidden){held=false;if(gain)gain.gain.setTargetAtTime(0,audio.currentTime,.04)}}
const z=new Float32Array(L*L),X=new Float32Array(L*L),Y=new Float32Array(L*L)
let last=performance.now(),t=.55,before=0
function breath(time){
 let u=(time%5.9)/5.9
 return u<.41?.5-.5*cos(PI*u/.41):u<.46?1:u<.98?.5+.5*cos(PI*(u-.46)/.52):0
}
function frame(now){
 let dt=min(.065,(now-last)/1000);last=now;t+=dt*(1+.045*sin(t*.55))
 let b=breath(t),speed=abs(b-before)/max(.001,dt);before=b
 let old=pressure;pressure+=((held?1:0)-pressure)*(1-exp(-dt*(held?15:5.6)))
 if(gain&&!muted&&!document.hidden)gain.gain.setTargetAtTime(.052*min(1,speed+abs(old-pressure)*8),audio.currentTime,.055)
 for(let j=0;j<=N;j++){
 let y=j/N-.5
 for(let i=0;i<=N;i++){
 let x=i/N-.5,k=j*L+i,r=(x-px)**2+(y-py)**2
 let lift=breath(t-.36*y-.21*x),q=x+.13*y+.05*sin(6*y+t*.45)
 let arch=.5+.5*cos(5.65*q+.16)
 let h=.006+(.014+.128*lift)*arch*(.92-.73*y*y+.08*sin(5*y-.6))+.009*cos(8*x+4*y+.6)*sin(6*y+1)+.014*(x-y)**4
 h+=lift*(.009*sin(11*x-5*y+1)+.004*cos(12*y+8*x))+.006*(1-b)*cos(10*x+y)*y
 h=max(.002,h)*(1-pressure*exp(-r*22))+.003*pressure*exp(-r*10)*sin(23*(x-px)+12*(y-py))
 z[k]=h
 let xx=x*(1-.042*lift*lift)+h*.054+.005*lift*sin(6*y),yy=y*(1-.014*lift)-h*.49
 X[k]=ox+S*(xx*cos(angle)-yy*sin(angle));Y[k]=oy+S*(xx*sin(angle)+yy*cos(angle))
 }}
 shade.clearRect(0,0,W,H)
 for(let pass=0;pass<2;pass++){
 shade.beginPath()
 function edge(k){shade.lineTo(X[k]+S*(.003+z[k]*(pass?.43:.18)),Y[k]+S*(.007+z[k]*(pass?1.4:.86)))}
 for(let i=0;i<=N;i++)edge(i)
 for(let j=1;j<=N;j++)edge(j*L+N)
 for(let i=N-1;i>=0;i--)edge(N*L+i)
 for(let j=N-1;j>=0;j--)edge(j*L)
 shade.closePath();shade.fillStyle=pass?'rgba(6,16,33,.39)':'rgba(7,17,31,.55)';shade.filter='blur('+S*(pass?.027+.018*b:.007+.009*b)+'px)';shade.fill()
 }
 if(gl){
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
 let k=j*L+i,m=k*5,dx=(z[k+(i<N?1:0)]-z[k-(i?1:0)])*N/(i&&i<N?2:1),dy=(z[k+(j<N?L:0)]-z[k-(j?L:0)])*N/(j&&j<N?2:1)
 let light=(.98+.36*dx+.28*dy)/Math.sqrt(1+.87*(dx*dx+dy*dy))
 verts[m]=X[k]*2/W-1;verts[m+1]=1-Y[k]*2/H;verts[m+2]=i/N;verts[m+3]=j/N;verts[m+4]=light>1?1+(light-1)*.28:light
 }
 gl.clear(gl.COLOR_BUFFER_BIT);gl.bufferData(gl.ARRAY_BUFFER,verts,gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0)
 }else page.style.transform='translateY(-'+(H*.035+S*b*.045)+'px) rotate(-3.7deg) scale('+(1-.033*b+.016*pressure)+')'
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
