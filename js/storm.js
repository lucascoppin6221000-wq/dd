// Apply editable display content before animation snapshots are created.
;(async () => {
  if (window.StormContentReady) await window.StormContentReady
const $=s=>document.querySelector(s)
const processPage=document.body.classList.contains('process')
const loginPage=document.body.classList.contains('login')
const slides=[...document.querySelectorAll('section')]
const links=slides.map(slide=>document.querySelector('header a[href="#'+slide.id+'"]:not(.mobile-contact)'))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
// Login motion is always enabled; saved toggle preferences are ignored.
function motionReduced(){return !loginPage&&!localPreview&&reduced.matches}

const sky=$('.sky'), shade=$('.shade'), next=$('#next'), menu=$('#menu')
function toggleMenu(show){
  menu.setAttribute('aria-expanded',show)
  $('nav').classList.toggle('show',show)
}
menu.onclick=()=>toggleMenu(!$('nav').classList.contains('show'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)})
document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]'))return
  if(e.key==='Escape')toggleMenu(false)
  if(['ArrowRight','ArrowLeft'].includes(e.key)) slides[current+(e.key==='ArrowRight'?1:-1)]?.scrollIntoView()
})
document.querySelectorAll('details').forEach(item=>item.ontoggle=()=>{
  if(item.open)document.querySelectorAll('details').forEach(d=>{if(item!==d)d.open=false})
})

let current=-1,x=0,y=0,mx=0,my=0,w,h,step,render3d,resize3d
const dust=$('#dust'),ctx=dust.getContext('2d')
const stars=Array.from({length:350},()=>[Math.random()-.5,Math.random()-.5,Math.random()])
addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'){mx=e.clientX/w-.5;my=e.clientY/h-.5}
})
function resize(){
  w=innerWidth;h=innerHeight;step=processPage?h:slides[0].getBoundingClientRect().height
  dust.width=w;dust.height=h
  resize3d?.()
}
addEventListener('resize',resize)
resize()
const space=$('#space')
function smooth(start,end,value){
  const u=Math.max(0,Math.min(1,(value-start)/(end-start)))
  return u*u*(3-2*u)
}
// The light is a continuous deformed contour. Positions are in screen units.
// Each pair of keys describes a resting pose and the passage to the next one.
const wavePoses=[
  // x, y, angle, half-width, half-height, corner, highlight x, highlight y
  [.535,.255, .63,.411,.535,.315,.51,.80],
  [.64,.33,1.26,.439,.54,.420,.72,.83],
  [.785,.29,2.22,.362,.48,.294,.65,.76],
  [.51,.16,3.24,.375,.57,.324,.52,.71],
  [.18,.345,4.15,.38,.48,.310,.22,.78],
  [.39,.71,5.20,.476,.58,.430,.22,.38],
  [.51,.48,5.94,.449,.45,.344,.79,.78]
]
const narrowPoses=[
  [.51,.40,.48,.52,.39,.255,.62,.81],
  [.58,.29,1.5,.57,.37,.31,.16,.27],
  [.71,.25,2.50,.54,.27,.22,.75,.19],
  [.46,.62,3.29,.50,.40,.31,.47,.91],
  [.25,.21,4.58,.44,.40,.29,.19,.32],
  [.28,.57,5.32,.56,.40,.29,.23,.90],
  [.51,.49,6.03,.54,.37,.31,.78,.85]
]
// Methods has its own page. On the main page go directly from Home to Pricing.
if(!processPage){
  wavePoses.splice(1,3,[.36,.26,2.39,.375,.57,.324,.36,.71])
  narrowPoses.splice(1,3,[.38,.31,2.53,.50,.40,.31,.47,.91])
}
const wavePose=new Float32Array(8)
function poseAt(p,t){
  const landscape=smooth(.74,1.32,w/h)
  const end=wavePoses.length-1
  const k=Math.min(end-1,Math.floor(p*2)), f=p*2-k
  const curve=(poses,j)=>{
    const a=poses[Math.max(k-1,0)][j],b=poses[k][j]
    const c=poses[k+1][j],d=poses[Math.min(k+2,end)][j]
    return b+.5*f*((c-a)+f*((2*a-5*b+4*c-d)+f*(3*(b-c)+d-a)))
  }
  for(let j=0;j<wavePose.length;j++){
    const small=curve(narrowPoses,j)
    wavePose[j]=small+landscape*(curve(wavePoses,j)-small)
  }
  wavePose[0]+=.019*Math.sin(.28*t+1.6*p)+.067*x
  wavePose[1]+=.024*Math.sin(.31*t+p)+.065*y
  wavePose[2]+=.085*Math.sin(.22*t)+.07*x
  wavePose[3]+=.012*Math.sin(.31*t)
  wavePose[6]+=.14*Math.sin(.36*t+p)
  wavePose[7]+=.07*Math.cos(.39*t)
  return wavePose
}
function lightField(renderer){
  const scene=new THREE.Scene()
  const camera=new THREE.OrthographicCamera(-1,1,1,-1,0,2)
  const uniforms={
    orbit:{value:new THREE.Vector4()},
    shape:{value:new THREE.Vector3()},
    focus:{value:new THREE.Vector2()},
    phase:{value:0}, section:{value:0}, aspect:{value:1}
  }
  const material=new THREE.ShaderMaterial({
    depthTest:false,depthWrite:false,uniforms,
    vertexShader:`
      varying vec2 st;
      void main(){
        st=vec2(uv.x,1.-uv.y);
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader:`
      varying vec2 st;
      uniform vec4 orbit;
      uniform vec3 shape;
      uniform vec2 focus;
      uniform float aspect,phase,section;
      float bell(vec2 point){
        return exp2(-dot(point,point));
      }
      void main(){
        vec2 viewport=vec2(aspect,1.);
        vec2 q=(st-orbit.xy)*viewport;
        q=mat2(orbit.z,-orbit.w,orbit.w,orbit.z)*q;
        // Wave fronts travel around a rounded contour, changing its silhouette.
        q+=.052*sin(q.yx*vec2(4.4,4.)+vec2(phase,-.83*phase));
        q+=.018*sin(q.yx*7.+phase*1.35);
        vec2 edge=abs(q)-shape.xy+shape.z;
        float field=length(max(edge,0.))+min(max(edge.x,edge.y),0.)-shape.z;
        float d=abs(field);
        float highlight=bell((st-focus)*vec2(4.4,3.45));
        float bend=.5+.5*sin(q.x*3.1-q.y*2.7+phase*.93);
        float width=.82+.4*bend+.50*highlight;
        float f=d/width;
        // White core, azure falloff and a slow, wider wash of reflected light.
        float core=exp2(-f*300.);
        float bloom=exp2(-f*29.);
        float haze=exp2(-f*10.);
        vec3 blue=mix(vec3(.14,.46,1.),vec3(.24,.59,1.),bend);
        vec3 light=mix(blue,vec3(.93,.975,1.),highlight*.91);
        vec3 rgb=light*(.29*core+.57*bloom+.42*haze);
        rgb+=vec3(.37,.65,1.)*core*.30;
        rgb+=vec3(.29,.50,.92)*highlight*exp2(-f*4.5)*.49;
        rgb+=vec3(.018,.038,.077)*(1.-smoothstep(-.22,.15,field));
        float night=1.-smoothstep(.04,.31,st.y);
        rgb*=1.-.40*night;
        float left=1.-smoothstep(.02,.78,abs(section-1.));
        float right=1.-smoothstep(.02,.78,abs(section-2.));
        float center=max(1.-smoothstep(.06,.6,section),smoothstep(2.4,2.96,section));
        float landscape=smoothstep(.9,1.35,aspect);
        vec2 textPos=vec2(.5+landscape*.235*(right-left),.52);
        vec2 delta=(st-textPos)*vec2(1.5+landscape*2.35,3.25+center*1.08);
        float mask=1.-smoothstep(.3,1.62,length(delta));
        float hold=max(center,max(left,right));
        rgb*=1.-mask*(.50+.36*hold);
        rgb*=1.-.28*smoothstep(.84,1.,st.y);
        // Keep the glints icy blue under the navigation shadows.
        rgb=vec3(min(rgb.r,.92),min(rgb.g,.965),rgb.b);
        // Low amplitude dither smooths dark blue gradients.
        float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
        gl_FragColor=vec4(rgb+(noise-.5)/255.,1.);
      }`
  })
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(2,2),material)
  plane.frustumCulled=false
  scene.add(plane)
  return (p,t)=>{
    const [cx,cy,angle,rx,ry,radius,fx,fy]=poseAt(p,t)
    const aspect=Math.min(1.84,Math.max(.82,w/h))
    uniforms.orbit.value.set(cx,cy,Math.cos(angle),Math.sin(angle))
    uniforms.shape.value.set(rx*aspect,ry,Math.min(radius,rx*aspect,ry))
    uniforms.focus.value.set(fx,fy)
    uniforms.phase.value=.39*t+3.1*p
    uniforms.section.value=p
    uniforms.aspect.value=aspect
    renderer.render(scene,camera)
  }
}
function fallbackWave(p,t){
  const [cx,cy,angle,rx,ry]=poseAt(p,t)
  const loop=$('.soft-loop')
  loop.style.width=(rx*200)+'%'
  loop.style.height=(ry*200)+'%'
  loop.style.transform='translate3d('+((cx-rx)*w)+'px,'+((cy-ry)*h)+'px,0) rotate('+angle+'rad)'
}

function buildScene(){
  const renderer=new THREE.WebGLRenderer({canvas:space,alpha:true,antialias:true})
  const wave=lightField(renderer)
  resize3d=()=>{
    const resolution=Math.min(devicePixelRatio,1.5,Math.sqrt(1160000/(w*h)))
    renderer.setSize(Math.round(w*resolution),Math.round(h*resolution),false)
  }
  resize3d()
  render3d=wave
  render3d(processPage?1.48:Math.max(0,initialSlide),0)
}
let previous=-1, last=0, dirty=true
// The site is a single screen presentation. Keep section navigation out of the URL.
const initialHash=location.hash||(history.state&&history.state.stormHash)||''
const initialSlide=slides.findIndex(s=>'#'+s.id===initialHash)
if(location.protocol!=='file:'&&(location.search||location.hash)){
  history.replaceState(history.state,'',location.pathname)
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
if(initialSlide>0)slides[initialSlide].scrollIntoView({behavior:'instant'})
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]')
  if(!link||event.ctrlKey||event.metaKey||event.shiftKey)return
  const destination=document.getElementById(link.hash.slice(1))
  if(!destination)return
  event.preventDefault()
  // Let trackScroll own the animation instead of also animating native scroll.
  resetWheel()
  velocity=0
  destination.scrollIntoView({block:'start',behavior:'instant'})
})
const panel=$('#panel'), hue=$('#hue'), palette=$('.palette')
$('#paint').onclick=()=>{toggleMenu(false);panel.showModal()}
$('#close').onclick=()=>panel.close()
panel.addEventListener('click',event=>{
  if(event.target!==panel)return
  const rect=panel.getBoundingClientRect()
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)panel.close()
})
function colorize(value){
  hue.value=String(value)
  const angle=Number(hue.value)
  const root=document.documentElement.style
  root.setProperty('--shift',angle===215?'none':'hue-rotate('+(angle-215)+'deg)')
  root.setProperty('--shift-fn','hue-rotate('+(angle-215)+'deg)')
  root.setProperty('--accent','hsl('+angle+' 94% 60%)')
  root.setProperty('--deep','hsl('+((angle+10)%360)+' 86% 47%)')
  for(const button of palette.children){
    button.setAttribute('aria-pressed',String(Number(button.value)===angle))
  }
  try{localStorage.setItem('storm-hue',String(angle))}catch{}
}
for(const [name,value] of [['Blue',215],['Violet',266],['Pink',326],['Coral',4],['Amber',38],['Mint',159]]){
  const button=document.createElement('button')
  button.title=name
  button.setAttribute('aria-label',name)
  button.value=value
  button.style.setProperty('--tone','hsl('+value+' 93% 61%)')
  button.onclick=()=>colorize(value)
  palette.append(button)
}
hue.oninput=()=>colorize(hue.value)
$('#resetColor').onclick=()=>colorize(215)
let savedHue=215
try{savedHue=localStorage.getItem('storm-hue')??215}catch{}
colorize(savedHue)
const localPreview=!loginPage&&(['localhost','127.0.0.1','storm.localhost'].includes(location.hostname)||location.protocol==='file:')
function syncMotion(){
  document.documentElement.classList.toggle('motion-on',loginPage||localPreview)
  document.documentElement.classList.toggle('login-motion-on',loginPage)
  document.documentElement.classList.toggle('still',motionReduced())
  dirty=true
}
syncMotion()
reduced.onchange=syncMotion
addEventListener('resize',()=>dirty=true)
const candles=$(".candles")
// Five wheel steps, one section. Ignore momentum until both the wheel
// and the previous transition have settled. Never queue another page.
const stepsPerSection=5
let wheelSteps=0, wheelDirection=0, lastWheel=-Infinity, wheelLocked=false
function resetWheel(){
  wheelSteps=0
  wheelDirection=0
  wheelLocked=false
  lastWheel=-Infinity
}
addEventListener('wheel',event=>{
  if(processPage||document.querySelector('dialog[open]')||event.ctrlKey||event.metaKey||event.shiftKey||
     Math.abs(event.deltaY)<=Math.abs(event.deltaX))return
  event.preventDefault()
  const now=performance.now()
  const pause=now-lastWheel
  lastWheel=now
  const destination=Math.round(scrollY/step)
  const busy=previous>=0&&Math.abs(previous-destination)>.025
  if(busy||(wheelLocked&&pause<450)){
    wheelLocked=true
    wheelSteps=0
    return
  }
  wheelLocked=false
  const sign=Math.sign(event.deltaY)
  const nextSlide=slides[destination+sign]
  if(sign!==wheelDirection||pause>1600||!nextSlide)wheelSteps=0
  wheelDirection=sign
  if(!nextSlide)return
  // Fractional deltas from a touchpad count less than a physical notch.
  const pixels=Math.abs(event.deltaY)*(event.deltaMode===1?32:event.deltaMode===2?step:1)
  wheelSteps+=Math.min(1,pixels/40)
  if(wheelSteps<stepsPerSection)return
  wheelSteps=0
  wheelLocked=true
  document.documentElement.classList.remove('native-snap')
  nextSlide.scrollIntoView({block:'start',behavior:'instant'})
},{passive:false})
for(const event of ['pointerdown','keydown','touchstart']){
  addEventListener(event,input=>{
    if(document.querySelector('dialog[open]'))return
    resetWheel()
    const touch=event==='touchstart'||input.pointerType==='touch'
    const pageKey=event==='keydown'&&['ArrowUp','ArrowDown','PageUp','PageDown',' '].includes(input.key)
    document.documentElement.classList.toggle('native-snap',touch||pageKey)
  },{passive:true})
}
const progress=$('.count i')
// Contours between letters in the supplied 2172 x 724 transparent wordmark.
// Use the original image when still so no seams are visible at rest.
function logoPieces(heading){
  const cuts=[
    [[432,195],[432,530]],
    [[736,195],[712,275],[707,291],[680,341],[737,364],[730,430],[689,530]],
    [[977,195],[946,266],[931,291],[912,318],[881,333],[831,530]],
    [[1213,195],[1175,322],[1173,362],[1160,408],[1146,438],[1117,530]],
    [[1453,195],[1414,311],[1405,352],[1371,450],[1389,491],[1390,530]],
    [[1740,195],[1740,530]]
  ]
  return cuts.slice(1).map((right,i)=>{
    const piece=document.createElement('span')
    piece.className='logo-piece'
    piece.setAttribute('aria-hidden','true')
    const edge=[...cuts[i],...right.slice().reverse()]
    piece.style.clipPath='polygon('+edge.map(([a,b])=>
      (50+(a/2172-.5)*169)+'% '+(50+(b-362)/2172*169*4.15)+'%'
    ).join(',')+')'
    heading.append(piece)
    return piece
  })
}
function textPieces(element){
  // Preserve inline links while splitting only text nodes into animated glyphs.
  const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT)
  const nodes=[]
  while(walker.nextNode())nodes.push(walker.currentNode)
  const pieces=[]
  for(const node of nodes){
    const fragment=document.createDocumentFragment()
    for(const token of node.textContent.split(/(\s+)/)){
      if(!token.trim()){fragment.append(token);continue}
      const word=document.createElement('span')
      word.className='motion-word'
      for(const chunk of token){
        const piece=document.createElement('span')
        piece.className='motion-piece'
        piece.textContent=chunk
        word.append(piece)
        pieces.push(piece)
      }
      fragment.append(word)
    }
    node.replaceWith(fragment)
  }
  return pieces
}
// Both ends of a transition follow the same paths, including on reverse scroll.
const layers=slides.map(section=>{
  const copy=section.firstElementChild
  const heading=copy.querySelector('h1,h2')
  const logo=heading.matches('h1')
  const title=logo?logoPieces(heading):textPieces(heading)
  const body=[...copy.querySelectorAll('p,summary')].flatMap(textPieces)
  const extras=[...copy.querySelectorAll('small,a,.rates')]
  return {copy,heading,logo,title,body,extras,parts:[...copy.children]}
})
let paths=null
function invalidatePaths(){paths=null; dirty=true}
addEventListener('resize',invalidatePaths)
document.fonts.ready.then(invalidatePaths)
document.addEventListener('toggle',event=>{
  if(event.target.matches('details'))invalidatePaths()
},true)

// Keep normal, selectable text at rest. In transit, paint the small glyphs
// on a single layer and transform only the large title letters in the DOM.
const shards=$('#shards'), ink=shards.getContext('2d')
let pixelRatio=1
const atlas=new Map()
function characterSprite(node){
  const style=getComputedStyle(node)
  const text=style.textTransform==='uppercase'?node.textContent.toUpperCase():node.textContent
  const font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily
  const color=node.closest('summary')?'#fff':'#dceaff'
  const key=font+color+text
  if(atlas.has(key))return atlas.get(key)
  const sprite=document.createElement('canvas')
  const size=Math.ceil(parseFloat(style.fontSize)*1.6)
  sprite.width=sprite.height=size*2
  const brush=sprite.getContext('2d')
  brush.scale(2,2)
  brush.textAlign='center'
  brush.font=font
  brush.fillStyle=color
  brush.fillText(text,size/2,size/2+parseFloat(style.fontSize)*.35)
  const glyph={sprite,size,space:parseFloat(style.letterSpacing)||0}
  atlas.set(key,glyph)
  return glyph
}
function measureLayer(layer){
  const box=layer.heading.getBoundingClientRect()
  const logoCenters=[.113,.30,.454,.643,.855]
  const title=layer.title.map((node,i)=>{
    const rect=layer.logo?box:node.getBoundingClientRect()
    const cx=layer.logo?logoCenters[i]:.5
    node.style.transformOrigin=(cx*100)+'% 50%'
    return {node,x:rect.left+rect.width*cx,y:rect.top+rect.height*.5,
      width:layer.logo?box.width*.18:rect.width,height:rect.height}
  })
  const body=[]
  for(const node of layer.body){
    if(node.closest('details:not([open]) p'))continue
    const rect=node.getBoundingClientRect()
    if(!rect.width)continue
    const {sprite,size,space}=characterSprite(node)
    body.push({sprite,size,x:rect.left+(rect.width-space)*.5,y:rect.top+rect.height*.5})
  }
  return {title,body}
}
// Deterministic paths keep every fragment on the same trajectory in reverse.
function connect(from,to,headline){
  const count=Math.max(from.length,to.length)
  const tracks=[]
  let seed=391+count
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const spread=Math.min(w*.24,h*.23,headline?174:118)
  for(let i=0;i<count;i++){
    const u=(i+.5)/count
    const a=from[Math.floor(u*from.length)]
    const b=to[Math.floor(u*to.length)]
    if(!a||!b)continue
    const angle=random()*Math.PI*2
    const radius=spread*(.43+.64*random())
    const grains=[]
    const n=headline?(w<700?48:92):2
    for(let k=0;k<n;k++){
      const spin=random()*Math.PI*2, length=.12+random()**2*.95
      grains.push({
        x:Math.cos(spin)*length,y:Math.sin(spin)*length,
        offset:random()-.5,size:.55+random()**2*2.7,
        color:random()>.6?'#5eaaff':random()>.6?'#ffffff':'#abecff'
      })
    }
    tracks.push({a,b,headline,grains,
      drawA:i===Math.floor((Math.floor(u*from.length)+.5)*count/from.length),
      drawB:i===Math.floor((Math.floor(u*to.length)+.5)*count/to.length),
      delay:.105*u+.072*random(),
      dx:radius*(Math.cos(angle)*.69+(u-.5)*.8),
      dy:radius*(Math.sin(angle)-.17),
      turn:(random()-.5)*(headline?110:207),
      size:headline ? .53 : .27})
  }
  return tracks
}
function resetPieces(layer){
  if(layer.logo)layer.heading.classList.remove('separating')
  for(const node of [...layer.title,...layer.extras]){
    node.style.transform=''
    node.style.opacity=''
  }
  layer.copy.style.removeProperty('--line')
}
function measurePaths(){
  pixelRatio=Math.min(devicePixelRatio,2,Math.sqrt(2300000/(w*h)))
  shards.width=Math.ceil(w*pixelRatio)
  shards.height=Math.ceil(h*pixelRatio)
  ink.setTransform(pixelRatio,0,0,pixelRatio,0,0)
  atlas.clear()
  layers.forEach(resetPieces)
  const points=layers.map(measureLayer)
  paths=points.slice(1).map((next,i)=>[
    ...connect(points[i].title,next.title,true),
    ...connect(points[i].body,next.body,false)
  ])
}
function drawLetter(glyph,x,y,angle,size,alpha){
  if(glyph.node){
    glyph.node.style.opacity=alpha.toFixed(3)
    glyph.node.style.transform='translate3d('+ (x-glyph.x).toFixed(2)+'px,'+
      (y-glyph.y).toFixed(2)+'px,0) rotate('+angle.toFixed(2)+'deg) scale('+size.toFixed(3)+')'
  }else if(alpha>.001){
    const s=glyph.size*size
    ink.save()
    ink.globalAlpha=alpha
    ink.translate(x,y)
    ink.rotate(angle*Math.PI/180)
    ink.drawImage(glyph.sprite,-s/2,-s/2,s,s)
    ink.restore()
  }
}
// Cache a soft halo rather than blurring individual fragments in every frame.
const halo=document.createElement('canvas')
halo.width=halo.height=32
const glowBrush=halo.getContext('2d')
const glow=glowBrush.createRadialGradient(16,16,0,16,16,16)
glow.addColorStop(0,'#f3fcff')
glow.addColorStop(.21,'#72ccffdd')
glow.addColorStop(.52,'#318fff48')
glow.addColorStop(1,'#297bff00')
glowBrush.fillStyle=glow
glowBrush.fillRect(0,0,32,32)
function flyLetters(tracks,amount){
  ink.clearRect(0,0,w,h)
  const spread=Math.min(138,w*.18,h*.19)
  for(const {a,b,drawA,drawB,headline,grains,delay,dx,dy,turn,size} of tracks){
    // Separate first, cross the screen as sparks, then condense into the next line.
    const u=Math.max(0,Math.min(1,(amount-delay)/.823))
    // Even in reduced motion, dissolve the letters in place rather than
    // skipping straight to the next page. Keep long flights for full motion.
    const calm=motionReduced()
    const travel=calm?Number(u>=.5):smooth(.27,.73,u)
    const arc=Math.sin(Math.PI*u)
    const scatter=arc*(calm ? .085 : 1)
    const cx=a.x+(b.x-a.x)*travel+dx*scatter
    const cy=a.y+(b.y-a.y)*travel+dy*scatter
    const scale=1-size*scatter
    const out=1-smooth(.26,.50,u)
    const incoming=smooth(.50,.74,u)
    if(drawA)drawLetter(a,cx,cy,turn*scatter,scale,out)
    if(drawB)drawLetter(b,cx,cy,turn*scatter,scale,incoming)
    const energy=smooth(.04,.40,u)*(1-smooth(.60,.96,u))*(calm?smooth(0,.14,Math.abs(.5-u)):1)
    if(energy<.004)continue
    const radius=spread*(headline ? .91 : .42)*scatter
    const halfWidth=headline?(a.width+(b.width-a.width)*travel)*.33:0
    const halfHeight=headline?(a.height+(b.height-a.height)*travel)*.26:0
    for(const grain of grains){
      const lag=calm?0:grain.offset*energy
      const x=cx+grain.x*(radius+halfWidth)+lag*(b.x-a.x)*.21
      const y=cy+grain.y*(radius+halfHeight)+lag*(b.y-a.y)*.21
      const s=grain.size*(.6+.58*energy)
      ink.globalAlpha=energy*(.57+grain.offset*.47)
      ink.fillStyle=grain.color
      if(s>1.8)ink.drawImage(halo,x-2*s,y-2*s,4*s,4*s)
      else ink.fillRect(x,y,s,s)
    }
  }
  ink.globalAlpha=1
}
let velocity=0
// Critically damped tracking keeps the speed continuous on wheel ticks and reversals.
function trackScroll(target,dt){
  if(previous<0){velocity=0;return target}
  const gap=previous-target
  const frequency=motionReduced()?10:7.8
  const decay=Math.exp(-frequency*dt)
  const drift=(velocity+frequency*gap)*dt
  velocity=(velocity-frequency*drift)*decay
  // Limit peak speed on one-section jumps without slowing long navigation.
  const limit=dt*(motionReduced()?1.05:Math.min(1.05,.55+Math.max(0,Math.abs(gap)-1)*.52))
  const change=target+(gap+drift)*decay-previous
  const value=previous+Math.max(-limit,Math.min(limit,change))
  if(Math.abs(change)>limit)velocity=Math.sign(change)*limit/dt
  if(Math.abs(value-target)<.00015&&Math.abs(velocity)<.005){velocity=0;return target}
  return Math.max(0,Math.min(slides.length-1,value))
}
// The first reveal is timed. Later transitions use one reversible scroll timeline.
let revealing=true, introStart, introIndex, activePath=-1
function moveCopy(p,instant,ms){
  if(introStart===undefined){
    introStart=ms
    introIndex=current
    for(const part of layers[0].parts)part.style.opacity=1
  }
  const index=Math.min(layers.length-2,Math.floor(p))
  const fraction=p-index
  const moving=fraction>.004 && fraction<.996
  document.documentElement.classList.toggle('in-flight',moving)
  if(!paths)measurePaths()
  if(moving&&activePath!==index){
    layers.forEach(resetPieces)
    activePath=index
  }else if(!moving&&activePath!==-1){
    layers.forEach(resetPieces)
    ink.clearRect(0,0,w,h)
    activePath=-1
  }
  layers.forEach((layer,i)=>{
    const visible=moving?(i===index||i===index+1):i===current
    const {copy,logo,heading,extras}=layer
    copy.setAttribute('aria-hidden',String(!visible))
    copy.style.pointerEvents=i===current?'auto':'none'
    copy.style.opacity=visible?1:0
    if(!visible)return
    if(logo)heading.classList.toggle('separating',moving)
    if(moving){
      const distance=Math.abs(p-i)
      const fade=smooth(.055,.32,distance)
      copy.style.setProperty('--line',1-fade)
      for(const node of extras){
        node.style.opacity=1-fade
        node.style.transform='translateY('+((i===index?-1:1)*fade*15)+'px)'
      }
    }
  })
  if(revealing){
    const intro=layers[introIndex]
    const elapsed=instant?3000:ms-introStart
    revealing=false
    intro.parts.forEach((el,i)=>{
      const title=el.matches('h1,h2')
      const delay=intro.logo?i*205:i*135
      const duration=el.matches('h1')?1650:title?1440:1240
      const time=Math.max(smooth(0,.27,Math.abs(p-introIndex)),smooth(delay,delay+duration,elapsed))
      if(time<1)revealing=true
      const remaining=(1-time)**3
      if(!intro.extras.includes(el)||!moving){
        el.style.opacity=time
        el.style.transform=remaining?'translateY('+(remaining*24)+'px)':''
      }
      el.style.filter=remaining>.01?'blur('+remaining*(title?7:3)+'px)':''
    })
  }
  if(moving)flyLetters(paths[index],fraction)
}
// Render a six-armed crystal once, then reuse it at different depths.
const crystal=document.createElement('canvas')
crystal.width=crystal.height=64
const pen=crystal.getContext('2d')
pen.translate(32,32)
pen.strokeStyle='#e3f2ff'
pen.lineCap='round'
pen.lineWidth=3.1
for(let i=0;i<6;i++){
  pen.rotate(Math.PI/3)
  pen.beginPath()
  pen.moveTo(0,0);pen.lineTo(0,29)
  for(const branch of [10,19]){
    pen.moveTo(-6,branch+5);pen.lineTo(0,branch);pen.lineTo(6,branch+5)
  }
  pen.stroke()
}
function snowfall(t,p,total){
  ctx.clearRect(0,0,w,h)
  ctx.fillStyle='#ceeaff'
  const mobile=w<700
  if(total){
    // Fine drifting sparks in the distance respond more slowly than the flakes.
    ctx.fillStyle='#ffefda'
    for(let i=0;i<total;i++){
      const [a,b,z]=stars[i]
      const near=.5+z
      const u=(1.5+b+Math.cos(6*a+t*.13+p)*.06+near*.11*p)%1
      const v=(.5+a+.28*p+.012*t)%1
      ctx.globalAlpha=(.28+.18*Math.sin(t*z*1.4+b*44))*near
      ctx.fillRect(u*w,v*h,near,near)
    }
    ctx.fillStyle='#ceeaff'
  }
  for(let i=0;i<total;i++){
    const [a,b,z]=stars[i]
    if(mobile&&a>0)continue
    const k=z*z
    const speed=.016+.05*k
    const drift=p*(.023+.18*k)
    const py=(b+.5+t*speed+drift)%1
    const px=(a+.5)*(mobile?2:1)
    const wind=Math.sin(t*.52+7*b+z*13+p*2)*k*38
    const left=px*w+wind-x*k*52
    const top=py*h
    const edge=Math.min(1,py*16,(1-py)*16)
    ctx.globalAlpha=(.28+.47*k)*edge
    if(i%3===0&&k>.12){
      const size=(mobile?3:4)+k*(mobile?7:10)
      ctx.save()
      ctx.translate(left,top)
      ctx.rotate(a*15+t*(.1+.4*b)+p*1.1)
      ctx.drawImage(crystal,-size/2,-size/2,size,size)
      ctx.restore()
    }else{
      const radius=.45+k*1.08
      ctx.beginPath()
      ctx.arc(left,top,radius,0,Math.PI*2)
      ctx.fill()
    }
  }
}
let drift=0
function frame(ms){
  requestAnimationFrame(frame)
  const staticMode=motionReduced()
  if(processPage){
    if(ms-last<20&&!dirty)return
    if(staticMode&&!dirty)return
    if(loginPage){
      const follow=1-Math.exp(-Math.min(.064,(ms-last)/1000)*5)
      x=staticMode?0:x+(mx-x)*follow
      y=staticMode?0:y+(my-y)*follow
      sky.style.transform='translate3d('+(-x*2)+'%,'+(-y*2)+'%,0) scale(1.055)'
    }
    last=ms
    const time=staticMode?0:ms*.001
    render3d(1.48,time)
    snowfall(time,1.48,145)
    dirty=false
    return
  }
  const raw=Math.min(slides.length-1,Math.max(0,scrollY/step))
  const target=raw
  const dt=Math.min(.064,(ms-last)/1000)
  const p=trackScroll(target,dt)
  if(p===previous&&!dirty&&(staticMode||ms-last<1000/75-1))return
  last=ms
  const t=staticMode?0:ms*.001
  const follow=1-Math.exp(-dt*5)
  x=staticMode?0:x+(mx-x)*follow
  y=staticMode?0:y+(my-y)*follow
  if(current!==Math.round(p)){
    current=Math.round(p)
    slides.forEach((s,i)=>{
      s.inert=i!==current
      if(i===current)links[i].setAttribute('aria-current','page')
      else links[i].removeAttribute('aria-current')
    })
    $('.count b').textContent='0'+(current+1)
    next.href='#'+slides[(current+1)%slides.length].id
    next.lastElementChild.textContent=current===slides.length-1?'Back to top':'Scroll to explore'
    next.setAttribute('aria-label',next.lastElementChild.textContent)
    next.firstElementChild.style.transform=current===slides.length-1?'rotate(180deg)':''
  }
  const depth=smooth(0,1,p)*(1-smooth(1,2,p))
  if(previous!==p||dirty||revealing){
    progress.style.transform='scaleX('+((p+1)/slides.length)+')'
    shade.style.setProperty('--dark',.12+.61*depth)
    moveCopy(p,staticMode,ms)
    candles.style.opacity=1-smooth(.04,.77,depth)
    candles.style.transform=staticMode?'none':'translate3d(0,'+depth*14+'%,0) scale('+(1+depth*.32)+')'
  }
  const shift=staticMode?0:Math.sin(p*Math.PI/2)
  sky.style.transform='translate3d('+(-x*2-shift*4)+'%,'+(-y*2-shift*4)+'%,0) scale('+(1.055+shift*.25)+')'
  const nudge=staticMode?0:wheelDirection*wheelSteps*.021*(1-smooth(.2,1.25,(performance.now()-lastWheel)/1000))
  drift+=(nudge-drift)*(1-Math.exp(-dt*7))
  const scenePos=Math.max(0,Math.min(slides.length-1,p+drift))
  snowfall(t,staticMode?0:scenePos,Math.round(stars.length*.65))
  if(render3d)render3d(staticMode?current:scenePos,t)
  dirty=false
  previous=p
}
function prepareScene(){
  try{buildScene()}catch{
    document.documentElement.classList.add('no-gl')
    render3d=fallbackWave
    invalidatePaths()
  }
  dirty=true
}
prepareScene()
requestAnimationFrame(frame)

const garland = $('.lights')
function arrangeLights(){
  const count = Math.max(1, Math.round(innerWidth / (innerWidth <= 760 ? 27 : 40)))
  if(garland.childElementCount === count) return
  garland.replaceChildren(...Array.from({length:count}, (_,i)=>{
    const bulb = document.createElement('i')
    bulb.style.animationDelay = -(i%5)*.8+'s'
    return bulb
  }))
}
arrangeLights()
addEventListener('resize', arrangeLights)

// Visual feedback only; password overlays contain masking bullets.
;(() => {
  if (!loginPage) return
  const card = document.querySelector('.login-panel')
  const form = document.querySelector('#login-form')
  if (!card || !form) return
  const wrap = document.createElement('div')
  wrap.className = 'login-motion-wrap'
  card.before(wrap)
  wrap.append(card)
  let tiltFrame = 0, backgroundFrame = 0
  let pointerX = .5, pointerY = .5, backgroundX = .5, backgroundY = .5
  const letterStates = new Map()
  const typingTimers = new WeakMap()
  const reset = () => {
    cancelAnimationFrame(tiltFrame)
    cancelAnimationFrame(backgroundFrame)
    tiltFrame = backgroundFrame = 0
    wrap.style.setProperty('--login-tilt-x', '0deg')
    wrap.style.setProperty('--login-tilt-y', '0deg')
    wrap.style.setProperty('--login-glow-x', '50%')
    wrap.style.setProperty('--login-glow-y', '35%')
    document.body.style.setProperty('--login-bg-x', '0px')
    document.body.style.setProperty('--login-bg-y', '0px')
  }
  const resetTilt = () => {
    cancelAnimationFrame(tiltFrame)
    tiltFrame = 0
    wrap.style.setProperty('--login-tilt-x', '0deg')
    wrap.style.setProperty('--login-tilt-y', '0deg')
  }
  wrap.addEventListener('pointermove', event => {
    if (motionReduced() || event.pointerType !== 'mouse') return
    const bounds = wrap.getBoundingClientRect()
    pointerX = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
    pointerY = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
    if (tiltFrame) return
    tiltFrame = requestAnimationFrame(() => {
      tiltFrame = 0
      wrap.style.setProperty('--login-tilt-x', (-(pointerY - .5) * 4).toFixed(2) + 'deg')
      wrap.style.setProperty('--login-tilt-y', ((pointerX - .5) * 4).toFixed(2) + 'deg')
      wrap.style.setProperty('--login-glow-x', (pointerX * 100).toFixed(1) + '%')
      wrap.style.setProperty('--login-glow-y', (pointerY * 100).toFixed(1) + '%')
    })
  })
  // The scene follows the pointer across the whole page, outside the card too.
  addEventListener('pointermove', event => {
    if (motionReduced() || event.pointerType !== 'mouse') return
    backgroundX = Math.max(0, Math.min(1, event.clientX / innerWidth))
    backgroundY = Math.max(0, Math.min(1, event.clientY / innerHeight))
    if (backgroundFrame) return
    backgroundFrame = requestAnimationFrame(() => {
      backgroundFrame = 0
      document.body.style.setProperty('--login-bg-x', ((backgroundX - .5) * -44).toFixed(1) + 'px')
      document.body.style.setProperty('--login-bg-y', ((backgroundY - .5) * -32).toFixed(1) + 'px')
    })
  })
  wrap.addEventListener('pointerleave', resetTilt)
  document.documentElement.addEventListener('pointerleave', reset)
  addEventListener('blur', reset)
  // Keep the native input for editing, selection, autofill and the caret.
  // The visual overlay contains username letters or password bullets only.
  function syncLetterScroll(state) {
    state.content.style.transform = 'translateX(' + (-state.input.scrollLeft) + 'px)'
  }
  function renderLetters(state, animateNew) {
    const { input, field, content } = state
    const masked = input.id === 'password'
    const characters = masked ? Array(input.value.length).fill('•') : Array.from(input.value)
    const selected = input.selectionStart !== input.selectionEnd
    const show = !motionReduced() && !state.composing && !selected && characters.length > 0 &&
      (!masked || input.type === 'password')
    field.classList.toggle('has-letter-motion', show)
    if (!characters.length) {
      content.replaceChildren()
      state.nodes = []
      state.characters = []
      state.editRange = null
    }
    if (!show) return
    let prefix = 0, suffix = 0
    while (prefix < state.characters.length && prefix < characters.length && state.characters[prefix] === characters[prefix]) prefix++
    if (prefix === state.characters.length && prefix === characters.length && !(masked && state.editRange && animateNew)) {
      state.editRange = null
      syncLetterScroll(state)
      return
    }
    while (suffix < state.characters.length - prefix && suffix < characters.length - prefix &&
      state.characters[state.characters.length - 1 - suffix] === characters[characters.length - 1 - suffix]) suffix++
    if (masked && state.editRange && animateNew) {
      const [start, end] = state.editRange
      if (characters.length >= start + state.characters.length - end) {
        prefix = start
        suffix = state.characters.length - end
      }
    }
    const inserted = characters.length - prefix - suffix
    const added = characters.slice(prefix, prefix + inserted).map((character, index) => {
      const span = document.createElement('span')
      span.className = 'login-input-letter'
      span.textContent = character
      if (animateNew) {
        span.classList.add('is-new-letter')
        span.style.animationDelay = (65 + Math.min(index * 28, 140)) + 'ms'
        span.addEventListener('animationend', () => span.classList.remove('is-new-letter'), { once: true })
      }
      return span
    })
    // Retain existing spans in place, so typing does not restart old letters.
    const retainedTail = suffix ? state.nodes.slice(state.nodes.length - suffix) : []
    const anchor = retainedTail[0] || null
    state.nodes.slice(prefix, state.nodes.length - suffix).forEach(node => node.remove())
    added.forEach(node => content.insertBefore(node, anchor))
    state.nodes = [...state.nodes.slice(0, prefix), ...added, ...retainedTail]
    state.characters = characters // Password state contains bullets, never its characters.
    state.editRange = null
    syncLetterScroll(state)
    requestAnimationFrame(() => syncLetterScroll(state))
  }
  form.querySelectorAll('input').forEach(input => {
    const field = input.closest('.field')
    if (!field) return
    const overlay = document.createElement('span')
    overlay.className = 'login-input-letters'
    overlay.setAttribute('aria-hidden', 'true')
    const content = document.createElement('span')
    overlay.append(content)
    field.append(overlay)
    const state = { input, field, content, characters: [], nodes: [], composing: false, editRange: null }
    letterStates.set(input, state)
    input.addEventListener('beforeinput', () => {
      state.editRange = [input.selectionStart || 0, input.selectionEnd || 0]
    })
    input.addEventListener('compositionstart', () => { state.composing = true; renderLetters(state, false) })
    input.addEventListener('compositionend', () => { state.composing = false; renderLetters(state, false) })
    input.addEventListener('scroll', () => syncLetterScroll(state))
    input.addEventListener('focus', () => renderLetters(state, false))
    input.addEventListener('keyup', () => renderLetters(state, false))
    input.addEventListener('click', () => renderLetters(state, false))
    new MutationObserver(() => renderLetters(state, false)).observe(input, { attributes: true, attributeFilter: ['type'] })
    renderLetters(state, false)
  })
  document.addEventListener('selectionchange', () => {
    const state = letterStates.get(document.activeElement)
    if (state) renderLetters(state, false)
  })
  form.addEventListener('input', event => {
    const state = letterStates.get(event.target)
    if (!state) return
    if (motionReduced() || event.isComposing) { renderLetters(state, false); return }
    const field = state.field
    clearTimeout(typingTimers.get(field))
    field.classList.add('is-typing')
    typingTimers.set(field, setTimeout(() => field.classList.remove('is-typing'), 320))
    renderLetters(state, true)
  })

})()

})()
