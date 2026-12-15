'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Adapted from the supplied Asteroid Belt Planet: seeded irregular rocks,
// GPU Kepler orbits, crater relief, shared depth and monochrome stipple.
const COMMON = `
uniform vec3 uLight;
uniform float uIn;
uniform float uOut;
float hash13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float noise3(vec3 p){vec3 i=floor(p),f=fract(p);vec3 u=f*f*(3.-2.*f);
float a=mix(mix(hash13(i),hash13(i+vec3(1,0,0)),u.x),mix(hash13(i+vec3(0,1,0)),hash13(i+vec3(1,1,0)),u.x),u.y);
float b=mix(mix(hash13(i+vec3(0,0,1)),hash13(i+vec3(1,0,1)),u.x),mix(hash13(i+vec3(0,1,1)),hash13(i+vec3(1,1,1)),u.x),u.y);return mix(a,b,u.z);}
float beltDensity(float r){float t=(r-uIn)/(uOut-uIn);if(t<0.||t>1.)return 0.;float e=smoothstep(0.,.12,t)*(1.-smoothstep(.72,1.,t));e*=1.-.45*exp(-pow((t-.38)/.035,2.));e*=1.-.3*exp(-pow((t-.63)/.02,2.));return e;}
float planetShadow(vec3 p){float b=dot(p,uLight);if(b>0.)return 1.;return smoothstep(.96,1.04,sqrt(max(dot(p,p)-b*b,0.)));}
`;
const QUAD = `void main(){gl_Position=vec4(position.xy,0.,1.);}`;
const BAKE = `
uniform vec2 uSize;
vec4 hash43(vec3 p){vec4 q=fract(vec4(p.xyzx)*vec4(.1031,.103,.0973,.1099));q+=dot(q,q.wzxy+33.33);return fract((q.xxyz+q.yzzw)*q.zywx);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float craterLayer(vec3 p,float scale,float dens,float seed){vec3 g=p*scale+seed,i=floor(g),f=g-i;float h=0.;
for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
vec3 o=vec3(float(x),float(y),float(z));vec4 rnd=hash43(i+o+seed*1.37);if(rnd.w>dens)continue;
float rad=.16+.3*fract(rnd.w*91.7+rnd.x*3.1);float q=length(f-(o+.15+rnd.xyz*.7))/rad;if(q>1.9)continue;
float age=fract(rnd.x*17.3+rnd.y*5.1);float rimX=min(q-1.75,0.);float rim=(.18+.3*age)*rimX*rimX;
float s=-smin(-(q*q-1.),.3+.2*age,.3);s=smin(s,rim,.32);h+=s*rad*(.35+.65*age);}return h/scale;}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise3(p);p=p*2.03+11.7;a*=.5;}return s;}
void main(){vec2 uv=gl_FragCoord.xy/uSize;float lon=(uv.x-.5)*6.2831853,lat=(uv.y-.5)*3.14159265;
vec3 d=vec3(cos(lat)*cos(lon),sin(lat),cos(lat)*sin(lon)),p=d+7.31;
float mare=smoothstep(.47,.6,fbm(p*1.4+3.))*.6;
float terrain=(fbm(p*4.)-.5)*.07+(fbm(p*16.)-.5)*.012;
float cr=craterLayer(d,2.6,.22,7.)*1.3+craterLayer(d,6.,.36,14.)+craterLayer(d,13.,.45,20.)+craterLayer(d,29.,.5,36.)*.9;
float h=terrain*(1.-.7*mare)+cr*(1.-.45*mare)*.5;
gl_FragColor=vec4(h,clamp(.86-.32*mare+.1*(fbm(p*9.)-.5),.2,1.),0.,1.);}
`;
const PLANET_VERT = `varying vec3 vObj;varying vec3 vWorld;void main(){vObj=position;vec4 w=modelMatrix*vec4(position,1.);vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const PLANET_FRAG = `
uniform sampler2D uSurf;uniform vec3 uBeltN;uniform mat3 uRot;
varying vec3 vObj;varying vec3 vWorld;
vec4 surf(vec3 d){return texture2D(uSurf,vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5));}
void main(){vec3 d=normalize(vObj),a=abs(d.y)<.9?vec3(0,1,0):vec3(1,0,0);vec3 t1=normalize(cross(a,d)),t2=cross(d,t1);float e=.0024;
vec4 s=surf(d);vec3 g=((surf(normalize(d+t1*e)).r-s.r)*t1+(surf(normalize(d+t2*e)).r-s.r)*t2)/e;
vec3 n=normalize(uRot*normalize(d-g)),ng=normalize(uRot*d),V=normalize(cameraPosition-vWorld);
float ci=max(dot(n,uLight),0.)*smoothstep(-.06,.16,dot(ng,uLight));float co=max(dot(ng,V),0.);
float lit=mix(ci,ci/(ci+co+.05),.3),shade=1.,den=dot(uLight,uBeltN);
if(abs(den)>.001){float t=-dot(vWorld,uBeltN)/den;if(t>0.){vec3 q=vWorld+uLight*t;shade=1.-.85*beltDensity(length(q))*(.55+.45*noise3(q*9.));}}
gl_FragColor=vec4(vec3(s.g*(1.45*lit*shade+.012)),1.);}
`;
const ROCK_VERT = `
attribute vec4 aOrbit;attribute vec4 aSpin;attribute vec4 aShape;uniform float uTime;
varying vec3 vWorld;varying vec3 vNormal;varying float vTone;
mat3 axisAngle(vec3 a,float t){float c=cos(t),s=sin(t),k=1.-c;return mat3(c+a.x*a.x*k,a.y*a.x*k+a.z*s,a.z*a.x*k-a.y*s,a.x*a.y*k-a.z*s,c+a.y*a.y*k,a.z*a.y*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,c+a.z*a.z*k);}
void main(){float r=aOrbit.x,ang=aOrbit.y+uTime*.24*pow(r,-1.5);vec3 c=vec3(cos(ang)*r,aOrbit.z,-sin(ang)*r);
mat3 R=axisAngle(normalize(aSpin.xyz),aSpin.w*uTime+aOrbit.y*7.);vec3 lp=R*(position*aShape.xyz)*aOrbit.w;
vec4 w=modelMatrix*vec4(c+lp,1.);vWorld=w.xyz;vNormal=normalize(mat3(modelMatrix)*R*(normal/aShape.xyz));vTone=aShape.w;gl_Position=projectionMatrix*viewMatrix*w;}
`;
const ROCK_FRAG = `varying vec3 vWorld;varying vec3 vNormal;varying float vTone;void main(){float lit=max(dot(normalize(vNormal),uLight),0.)*planetShadow(vWorld);gl_FragColor=vec4(vec3(vTone*(1.7*lit+.025)),1.);}`;
const DUST_VERT = `attribute vec4 aOrbit;uniform float uTime;uniform float uPx;varying float vLum;void main(){float r=aOrbit.x,ang=aOrbit.y+uTime*.24*pow(r,-1.5);vec4 w=modelMatrix*vec4(cos(ang)*r,aOrbit.z,-sin(ang)*r,1.);vec4 mv=viewMatrix*w;float px=aOrbit.w*uPx/-mv.z;vLum=planetShadow(w.xyz)*min(px*px,1.)*.7;gl_PointSize=max(px,1.);gl_Position=projectionMatrix*mv;}`;
const DUST_FRAG = `varying float vLum;void main(){float a=1.-smoothstep(.2,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(vec3(vLum*a),1.);}`;
const POST = `uniform sampler2D uScene;uniform vec2 uRes;uniform float uCell;uniform vec3 uInk;
float hash12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){vec2 cell=floor(gl_FragCoord.xy/uCell);float x=texture2D(uScene,(cell+.5)*uCell/uRes).r;
float L=pow(clamp(1.-exp(-x*2.6),0.,1.),1.2);float ign=fract(52.9829189*fract(dot(cell,vec2(.06711056,.00583715))));
float v=clamp(floor(L*3.+mix(ign,hash12(cell),.45))/3.,0.,1.);gl_FragColor=vec4(uInk*v,1.);}`;

function rng(seed:number){let a=seed>>>0;return()=>{a=(a+0x6d2b79f5)>>>0;let t=Math.imul(a^(a>>>15),a|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function density(r:number){const t=(r-1.22)/(2.45-1.22);return t<0||t>1?0:Math.sin(Math.PI*t)*(1-.45*Math.exp(-(((t-.38)/.035)**2)))*(1-.3*Math.exp(-(((t-.63)/.02)**2)));}

export default function AsteroidBeltPlanet(){
  const root=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null);
  const paused=useRef(false);const [isPaused,setPaused]=useState(false);const [failed,setFailed]=useState(false);
  useEffect(()=>{
    const el=root.current,node=canvas.current;if(!el||!node)return;
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    let renderer:THREE.WebGLRenderer;
    try{renderer=new THREE.WebGLRenderer({canvas:node,antialias:false,powerPreference:'low-power'});}catch{setFailed(true);return;}
    const resources:{dispose:()=>void}[]=[];
    const keep=<T extends {dispose:()=>void}>(resource:T)=>{resources.push(resource);return resource;};
    const rand=rng(7),scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(28,1,.1,200);
    const shared={uLight:{value:new THREE.Vector3(-.69,.58,.22).normalize()},uIn:{value:1.22},uOut:{value:2.45},uTime:{value:18}};
    const material=(v:string,f:string,extra:Record<string,THREE.IUniform>={},options:THREE.ShaderMaterialParameters={})=>keep(new THREE.ShaderMaterial({uniforms:{...shared,...extra},vertexShader:COMMON+v,fragmentShader:COMMON+f,...options}));
    let raf=0,disposed=false,onScreen=false,lost=false,time=18,last=0,w=1,h=1,dpr=1,quality=1,samples=0,slow=0;
    const pointer=new THREE.Vector2(),par=new THREE.Vector2();let drag:{x:number;y:number}|null=null,fling=0,tilt=0;
    try{
      const quad=keep(new THREE.PlaneGeometry(2,2)),ortho=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
      const bake=keep(new THREE.WebGLRenderTarget(768,384,{type:THREE.HalfFloatType,wrapS:THREE.RepeatWrapping,depthBuffer:false}));
      const bakeScene=new THREE.Scene();bakeScene.add(new THREE.Mesh(quad,material(QUAD,BAKE,{uSize:{value:new THREE.Vector2(768,384)}})));
      renderer.setRenderTarget(bake);renderer.render(bakeScene,ortho);renderer.setRenderTarget(null);
      const planetMat=material(PLANET_VERT,PLANET_FRAG,{uSurf:{value:bake.texture},uBeltN:{value:new THREE.Vector3()},uRot:{value:new THREE.Matrix3()}});
      const planet=new THREE.Mesh(keep(new THREE.SphereGeometry(1,96,64)),planetMat);scene.add(planet);
      const belt=new THREE.Group();scene.add(belt);const rockMat=material(ROCK_VERT,ROCK_FRAG);
      const mobile=el.clientWidth<640,count=mobile?2600:5200;
      for(let shape=0;shape<6;shape++){
        const base=keep(new THREE.IcosahedronGeometry(1,1));const p=base.getAttribute('position');
        const planes=Array.from({length:6},()=>({n:new THREE.Vector3(rand()-.5,rand()-.5,rand()-.5).normalize(),off:.65+rand()*.2}));
        const v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=1+.16*Math.sin(v.x*7+shape)*Math.cos(v.y*9+v.z*4);v.multiplyScalar(n);for(const plane of planes){const d=v.dot(plane.n)-plane.off;if(d>0)v.addScaledVector(plane.n,-d*.92);}p.setXYZ(i,v.x,v.y,v.z);}base.computeVertexNormals();
        const g=keep(new THREE.InstancedBufferGeometry());g.setAttribute('position',base.getAttribute('position'));g.setAttribute('normal',base.getAttribute('normal'));
        const n=Math.floor(count/6),orbit=new Float32Array(n*4),spin=new Float32Array(n*4),form=new Float32Array(n*4);
        for(let i=0;i<n;i++){let r=1.22;for(let k=0;k<40;k++){r=1.22+rand()*1.23;if(rand()<density(r))break;}const s=.006*Math.pow(1-rand()*(1-Math.pow(.13/.006,-1.55)),-1/1.55);orbit.set([r,rand()*Math.PI*2,(rand()+rand()-1)*.13,s],i*4);v.set(rand()-.5,rand()-.5,rand()-.5).normalize();spin.set([v.x,v.y,v.z,(rand()-.5)*1.2],i*4);form.set([1+rand()*.6,.55+rand()*.45,.75+rand()*.35,.5+rand()*.5],i*4);}
        g.setAttribute('aOrbit',new THREE.InstancedBufferAttribute(orbit,4));g.setAttribute('aSpin',new THREE.InstancedBufferAttribute(spin,4));g.setAttribute('aShape',new THREE.InstancedBufferAttribute(form,4));g.instanceCount=n;const mesh=new THREE.Mesh(g,rockMat);mesh.frustumCulled=false;belt.add(mesh);
      }
      const dustCount=mobile?10000:24000,orbits=new Float32Array(dustCount*4);
      for(let i=0;i<dustCount;i++)orbits.set([1.22+rand()*1.23,rand()*Math.PI*2,(rand()+rand()-1)*.15,.003+rand()*rand()*.012],i*4);
      const dustGeo=keep(new THREE.BufferGeometry());dustGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(dustCount*3),3));dustGeo.setAttribute('aOrbit',new THREE.BufferAttribute(orbits,4));
      const dustMat=material(DUST_VERT,DUST_FRAG,{uPx:{value:500}},{transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});const dust=new THREE.Points(dustGeo,dustMat);dust.frustumCulled=false;belt.add(dust);
      const target=keep(new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType}));
      const post=material(QUAD,POST,{uScene:{value:target.texture},uRes:{value:new THREE.Vector2()},uCell:{value:1},uInk:{value:new THREE.Vector3(216/255,1,0)}},{depthTest:false,depthWrite:false});
      const postScene=new THREE.Scene();postScene.add(new THREE.Mesh(quad,post));
      const draw=()=>{if(disposed||lost)return;const sw=Math.max(1,Math.round(w*dpr*quality)),sh=Math.max(1,Math.round(h*dpr*quality));if(target.width!==sw||target.height!==sh)target.setSize(sw,sh);
        camera.aspect=w/h;const dist=2.45*h/(Math.tan(28*Math.PI/360)*.94*Math.min(w,h));camera.position.set(par.x*.13*dist,par.y*.08*dist,dist);camera.lookAt(0,0,0);camera.updateProjectionMatrix();
        belt.rotation.set((22+tilt)*Math.PI/180,0,30*Math.PI/180,'ZXY');belt.updateMatrixWorld();planet.rotation.set(-.25,time*.018,.38);planet.updateMatrixWorld();planetMat.uniforms.uRot.value.setFromMatrix4(planet.matrixWorld);planetMat.uniforms.uBeltN.value.set(0,1,0).applyQuaternion(belt.quaternion);shared.uTime.value=time;dustMat.uniforms.uPx.value=sh/(2*Math.tan(28*Math.PI/360));
        renderer.setRenderTarget(target);renderer.setClearColor(0,1);renderer.render(scene,camera);renderer.setRenderTarget(null);post.uniforms.uRes.value.set(w*dpr,h*dpr);post.uniforms.uCell.value=Math.max(1,Math.round(dpr));renderer.render(postScene,ortho);
      };
      const running=()=>onScreen&&!document.hidden&&!media.matches&&!paused.current&&!lost;
      const frame=(now:number)=>{raf=0;if(!running())return;const raw=last?now-last:16,dt=Math.min(raw/1000,.05);last=now;time+=dt*(1+fling);fling*=Math.exp(-dt*.9);if(!drag)tilt*=Math.exp(-dt*.9);par.lerp(pointer,1-Math.exp(-dt*1.8));if(samples<180){samples++;if(raw>30)slow++;if(samples%60===0){if(slow>30)quality=Math.max(.55,quality*.8);slow=0;}}draw();raf=requestAnimationFrame(frame);};
      const wake=()=>{if(running()&&!raf){last=0;raf=requestAnimationFrame(frame);}else if(!running()){cancelAnimationFrame(raf);raf=0;}};
      const resize=()=>{w=Math.max(1,el.clientWidth);h=Math.max(1,el.clientHeight);dpr=Math.min(devicePixelRatio||1,1.5);renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false);draw();};
      const ro=new ResizeObserver(resize);ro.observe(el);const io=new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;wake();});io.observe(el);
      const move=(e:PointerEvent)=>{if(media.matches||paused.current)return;const r=el.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);if(drag){fling=THREE.MathUtils.clamp(fling+(e.clientX-drag.x)*.35,-60,60);tilt=THREE.MathUtils.clamp(tilt+(e.clientY-drag.y)*.09,-16,16);drag={x:e.clientX,y:e.clientY};}};
      const down=(e:PointerEvent)=>{if(e.pointerType==='touch'||e.button!==0||paused.current||media.matches)return;drag={x:e.clientX,y:e.clientY};node.setPointerCapture(e.pointerId);};
      const up=()=>{drag=null;};const leave=()=>{if(!drag)pointer.set(0,0);};const motion=()=>{wake();draw();};const loss=(e:Event)=>{e.preventDefault();lost=true;wake();setFailed(true);};
      node.addEventListener('pointermove',move);node.addEventListener('pointerdown',down);node.addEventListener('pointerup',up);node.addEventListener('pointercancel',up);node.addEventListener('pointerleave',leave);node.addEventListener('webglcontextlost',loss);
      el.addEventListener('planet-pause',wake);document.addEventListener('visibilitychange',wake);media.addEventListener('change',motion);resize();
      return()=>{disposed=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',wake);media.removeEventListener('change',motion);el.removeEventListener('planet-pause',wake);node.removeEventListener('pointermove',move);node.removeEventListener('pointerdown',down);node.removeEventListener('pointerup',up);node.removeEventListener('pointercancel',up);node.removeEventListener('pointerleave',leave);node.removeEventListener('webglcontextlost',loss);resources.forEach(r=>r.dispose());renderer.dispose();};
    }catch{resources.forEach(r=>r.dispose());renderer.dispose();setFailed(true);}
  },[]);
  return <div className="asteroid-visual" ref={root}>
    <div className="asteroid-caption"><span>FIG. 02 / SYSTEMS IN ORBIT</span><span>ONE CENTRE. COUNTLESS CONNECTIONS.</span></div>
    <canvas ref={canvas} aria-hidden="true" style={{visibility:failed?'hidden':'visible'}}/>
    {failed&&<svg className="asteroid-fallback" viewBox="0 0 600 400" aria-hidden="true"><circle cx="300" cy="200" r="70" fill="#d8ff00"/><ellipse cx="300" cy="200" rx="210" ry="50" fill="none" stroke="#d8ff00" strokeWidth="20" strokeDasharray="1 6" transform="rotate(-30 300 200)"/></svg>}
    <p className="sr-only">A cratered planet surrounded by a tilted belt of orbiting asteroids, illustrating connected systems.</p>
    <div className="asteroid-controls"><span>MOVE TO EXPLORE · DRAG TO SPIN</span><button type="button" aria-pressed={isPaused} onClick={()=>{paused.current=!paused.current;setPaused(paused.current);root.current?.dispatchEvent(new Event('planet-pause'));}}>{isPaused?'Play orbit':'Pause orbit'}</button></div>
  </div>;
}
