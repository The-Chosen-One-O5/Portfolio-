import React, { useState, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { HapticPresets } from '../utils/haptics';

const PARTICLE_MORPH_HTML = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Particles</title></head><body><style>body{margin:0;overflow:hidden;background:#000;color:white;font-family:'Courier New',monospace}canvas{display:block;width:100%;height:100%}#loading{position:fixed;width:100%;height:100%;background:#000;display:flex;flex-direction:column;justify-content:center;align-items:center;z-index:1000;transition:opacity 0.6s ease-out}#loading span{font-size:14px;letter-spacing:2px;margin-bottom:10px}#progress-container{width:60%;max-width:200px;height:4px;background:rgba(255,255,255,0.1);border-radius:3px;overflow:hidden}#progress{height:100%;width:0%;background:linear-gradient(90deg,#00a2ff,#00ffea);transition:width 0.3s ease;border-radius:3px}</style><div id="loading"><span>Loading...</span><div id="progress-container"><div id="progress"></div></div></div><canvas id="webglCanvas"></canvas><script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.163.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.163.0/examples/jsm/","animejs":"https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.es.js","simplex-noise":"https://cdn.skypack.dev/simplex-noise@4.0.1"}}</script><script type="module">import*as THREE from'three';import{OrbitControls}from'three/addons/controls/OrbitControls.js';import{EffectComposer}from'three/addons/postprocessing/EffectComposer.js';import{RenderPass}from'three/addons/postprocessing/RenderPass.js';import{UnrealBloomPass}from'three/addons/postprocessing/UnrealBloomPass.js';import anime from'animejs';import{createNoise3D,createNoise4D}from'simplex-noise';let scene,camera,renderer,controls,clock,composer,bloomPass,particlesGeometry,particlesMaterial,particleSystem,currentPositions,sourcePositions,targetPositions,swarmPositions,particleSizes,particleOpacities,particleEffectStrengths,noise3D,noise4D,morphTimeline=null,isInitialized=false,isMorphing=false;const CONFIG={particleCount:12000,shapeSize:12,swarmDistanceFactor:1.5,swirlFactor:4,noiseFrequency:0.1,noiseTimeScale:0.04,noiseMaxStrength:2.8,colorScheme:'fire',morphDuration:4000,particleSizeRange:[0.08,0.25],starCount:10000,bloomStrength:1.3,bloomRadius:0.5,bloomThreshold:0.05,idleFlowStrength:0.25,idleFlowSpeed:0.08,idleRotationSpeed:0.02,morphSizeFactor:0.5,morphBrightnessFactor:0.6};const SHAPES=[{name:'Sphere',generator:generateSphere},{name:'Cube',generator:generateCube},{name:'Torus',generator:generateTorus},{name:'Galaxy',generator:generateGalaxy},{name:'Wave',generator:generateWave}];let currentShapeIndex=0;const morphState={progress:0};const COLOR_SCHEMES={fire:{startHue:0,endHue:45,saturation:0.95,lightness:0.6},neon:{startHue:300,endHue:180,saturation:1,lightness:0.65},nature:{startHue:90,endHue:160,saturation:0.85,lightness:0.55},rainbow:{startHue:0,endHue:360,saturation:0.9,lightness:0.6}};const tempVec=new THREE.Vector3(),sourceVec=new THREE.Vector3(),targetVec=new THREE.Vector3(),swarmVec=new THREE.Vector3(),noiseOffset=new THREE.Vector3(),flowVec=new THREE.Vector3(),bezPos=new THREE.Vector3(),swirlAxis=new THREE.Vector3(),currentVec=new THREE.Vector3();function generateSphere(count,size){const pts=new Float32Array(count*3),phi=Math.PI*(Math.sqrt(5)-1);for(let i=0;i<count;i++){const y=1-(i/(count-1))*2,r=Math.sqrt(1-y*y),t=phi*i;pts[i*3]=Math.cos(t)*r*size;pts[i*3+1]=y*size;pts[i*3+2]=Math.sin(t)*r*size;}return pts;}function generateCube(count,size){const pts=new Float32Array(count*3),h=size/2;for(let i=0;i<count;i++){const f=Math.floor(Math.random()*6),u=Math.random()*size-h,v=Math.random()*size-h;switch(f){case 0:pts.set([h,u,v],i*3);break;case 1:pts.set([-h,u,v],i*3);break;case 2:pts.set([u,h,v],i*3);break;case 3:pts.set([u,-h,v],i*3);break;case 4:pts.set([u,v,h],i*3);break;case 5:pts.set([u,v,-h],i*3);break;}}return pts;}function generateTorus(count,size){const pts=new Float32Array(count*3),R=size*0.7,r=size*0.3;for(let i=0;i<count;i++){const t=Math.random()*Math.PI*2,p=Math.random()*Math.PI*2;pts[i*3]=(R+r*Math.cos(p))*Math.cos(t);pts[i*3+1]=r*Math.sin(p);pts[i*3+2]=(R+r*Math.cos(p))*Math.sin(t);}return pts;}function generateGalaxy(count,size){const pts=new Float32Array(count*3),arms=4,armWidth=0.6;for(let i=0;i<count;i++){const t=Math.pow(Math.random(),1.5),radius=t*size,armIndex=Math.floor(Math.random()*arms),armOffset=(armIndex/arms)*Math.PI*2,rotAmt=radius/size*6,angle=armOffset+rotAmt,spread=(Math.random()-0.5)*armWidth*(1-radius/size),theta=angle+spread;pts[i*3]=radius*Math.cos(theta);pts[i*3+1]=(Math.random()-0.5)*size*0.1*(1-radius/size*0.3);pts[i*3+2]=radius*Math.sin(theta);}return pts;}function generateWave(count,size){const pts=new Float32Array(count*3),waveScale=size*0.4,freq=3;for(let i=0;i<count;i++){const u=Math.random()*2-1,v=Math.random()*2-1,x=u*size,z=v*size,dist=Math.sqrt(u*u+v*v),angle=Math.atan2(v,u),y=Math.sin(dist*Math.PI*freq)*Math.cos(angle*2)*waveScale*(1-dist);pts[i*3]=x;pts[i*3+1]=y;pts[i*3+2]=z;}return pts;}function init(){let progress=0;const progressBar=document.getElementById('progress'),loadingScreen=document.getElementById('loading');function updateProgress(inc){progress+=inc;progressBar.style.width=Math.min(100,progress)+'%';if(progress>=100){setTimeout(()=>{loadingScreen.style.opacity='0';setTimeout(()=>{loadingScreen.style.display='none';},600);},200);}}clock=new THREE.Clock();noise3D=createNoise3D(()=>Math.random());noise4D=createNoise4D(()=>Math.random());scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x000308,0.03);updateProgress(5);camera=new THREE.PerspectiveCamera(70,window.innerWidth/window.innerHeight,0.1,1000);camera.position.set(0,6,24);camera.lookAt(scene.position);updateProgress(5);const canvas=document.getElementById('webglCanvas');renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});renderer.setSize(window.innerWidth,window.innerHeight);renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;updateProgress(10);controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=0.05;controls.minDistance=5;controls.maxDistance=60;controls.autoRotate=true;controls.autoRotateSpeed=0.4;controls.enableZoom=false;updateProgress(5);scene.add(new THREE.AmbientLight(0x404060));const dl1=new THREE.DirectionalLight(0xffffff,1.5);dl1.position.set(15,20,10);scene.add(dl1);const dl2=new THREE.DirectionalLight(0x88aaff,0.9);dl2.position.set(-15,-10,-15);scene.add(dl2);updateProgress(10);composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));bloomPass=new UnrealBloomPass(new THREE.Vector2(window.innerWidth,window.innerHeight),CONFIG.bloomStrength,CONFIG.bloomRadius,CONFIG.bloomThreshold);composer.addPass(bloomPass);updateProgress(10);createStarfield();updateProgress(15);setupParticleSystem();updateProgress(25);window.addEventListener('resize',onWindowResize);window.addEventListener('click',onCanvasClick);updateProgress(15);isInitialized=true;animate();}function createStarTexture(){const size=64,canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(0.2,'rgba(255,255,255,0.8)');g.addColorStop(0.5,'rgba(255,255,255,0.3)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,size,size);return new THREE.CanvasTexture(canvas);}function createStarfield(){const verts=[],sizes=[],colors=[],geo=new THREE.BufferGeometry();for(let i=0;i<CONFIG.starCount;i++){tempVec.set(THREE.MathUtils.randFloatSpread(400),THREE.MathUtils.randFloatSpread(400),THREE.MathUtils.randFloatSpread(400));if(tempVec.length()<100)tempVec.setLength(100+Math.random()*300);verts.push(tempVec.x,tempVec.y,tempVec.z);sizes.push(Math.random()*0.15+0.05);const c=new THREE.Color();Math.random()<0.1?c.setHSL(Math.random(),0.7,0.65):c.setHSL(0.6,Math.random()*0.1,0.8+Math.random()*0.2);colors.push(c.r,c.g,c.b);}geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.setAttribute('size',new THREE.Float32BufferAttribute(sizes,1));const mat=new THREE.ShaderMaterial({uniforms:{pointTexture:{value:createStarTexture()}},vertexShader:'attribute float size;varying vec3 vColor;void main(){vColor=color;vec4 mvp=modelViewMatrix*vec4(position,1.0);gl_PointSize=size*(400.0/-mvp.z);gl_Position=projectionMatrix*mvp;}',fragmentShader:'uniform sampler2D pointTexture;varying vec3 vColor;void main(){float a=texture2D(pointTexture,gl_PointCoord).a;if(a<0.1)discard;gl_FragColor=vec4(vColor,a*0.9);}',blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,vertexColors:true});scene.add(new THREE.Points(geo,mat));}function setupParticleSystem(){targetPositions=SHAPES.map(s=>s.generator(CONFIG.particleCount,CONFIG.shapeSize));particlesGeometry=new THREE.BufferGeometry();currentPositions=new Float32Array(targetPositions[0]);sourcePositions=new Float32Array(targetPositions[0]);swarmPositions=new Float32Array(CONFIG.particleCount*3);particlesGeometry.setAttribute('position',new THREE.BufferAttribute(currentPositions,3));particleSizes=new Float32Array(CONFIG.particleCount);particleOpacities=new Float32Array(CONFIG.particleCount);particleEffectStrengths=new Float32Array(CONFIG.particleCount);for(let i=0;i<CONFIG.particleCount;i++){particleSizes[i]=THREE.MathUtils.randFloat(CONFIG.particleSizeRange[0],CONFIG.particleSizeRange[1]);particleOpacities[i]=1;}particlesGeometry.setAttribute('size',new THREE.BufferAttribute(particleSizes,1));particlesGeometry.setAttribute('opacity',new THREE.BufferAttribute(particleOpacities,1));particlesGeometry.setAttribute('aEffectStrength',new THREE.BufferAttribute(particleEffectStrengths,1));const colors=new Float32Array(CONFIG.particleCount*3);updateColorArray(colors,currentPositions);particlesGeometry.setAttribute('color',new THREE.BufferAttribute(colors,3));particlesMaterial=new THREE.ShaderMaterial({uniforms:{pointTexture:{value:createStarTexture()}},vertexShader:'attribute float size;attribute float opacity;attribute float aEffectStrength;varying vec3 vColor;varying float vOpacity;varying float vEffectStrength;void main(){vColor=color;vOpacity=opacity;vEffectStrength=aEffectStrength;vec4 mvp=modelViewMatrix*vec4(position,1.0);float ss=1.0-vEffectStrength*0.5;gl_PointSize=size*ss*(400.0/-mvp.z);gl_Position=projectionMatrix*mvp;}',fragmentShader:'uniform sampler2D pointTexture;varying vec3 vColor;varying float vOpacity;varying float vEffectStrength;void main(){float a=texture2D(pointTexture,gl_PointCoord).a;if(a<0.05)discard;vec3 fc=vColor*(1.0+vEffectStrength*0.6);gl_FragColor=vec4(fc,a*vOpacity);}',blending:THREE.AdditiveBlending,depthTest:true,depthWrite:false,transparent:true,vertexColors:true});particleSystem=new THREE.Points(particlesGeometry,particlesMaterial);scene.add(particleSystem);}function updateColorArray(colors,positionsArray){const cs=COLOR_SCHEMES[CONFIG.colorScheme],center=new THREE.Vector3(0,0,0),maxR=CONFIG.shapeSize*1.1;for(let i=0;i<CONFIG.particleCount;i++){const i3=i*3;tempVec.fromArray(positionsArray,i3);const dist=tempVec.distanceTo(center);let hue;if(CONFIG.colorScheme==='rainbow'){const nx=(tempVec.x/maxR+1)/2,ny=(tempVec.y/maxR+1)/2,nz=(tempVec.z/maxR+1)/2;hue=(nx*120+ny*120+nz*120)%360;}else{hue=THREE.MathUtils.mapLinear(dist,0,maxR,cs.startHue,cs.endHue);}const nv=(noise3D(tempVec.x*0.2,tempVec.y*0.2,tempVec.z*0.2)+1)*0.5,sat=THREE.MathUtils.clamp(cs.saturation*(0.9+nv*0.2),0,1),lit=THREE.MathUtils.clamp(cs.lightness*(0.85+nv*0.3),0.1,0.9);new THREE.Color().setHSL(hue/360,sat,lit).toArray(colors,i3);}}function triggerMorph(){if(isMorphing)return;isMorphing=true;controls.autoRotate=false;sourcePositions.set(currentPositions);const nextIdx=(currentShapeIndex+1)%SHAPES.length,nextTarget=targetPositions[nextIdx],coa=CONFIG.shapeSize*CONFIG.swarmDistanceFactor;for(let i=0;i<CONFIG.particleCount;i++){const i3=i*3;sourceVec.fromArray(sourcePositions,i3);targetVec.fromArray(nextTarget,i3);swarmVec.lerpVectors(sourceVec,targetVec,0.5);const od=tempVec.set(noise3D(i*0.05,10,10),noise3D(20,i*0.05,20),noise3D(30,30,i*0.05)).normalize(),df=sourceVec.distanceTo(targetVec)*0.1+coa;swarmVec.addScaledVector(od,df*(0.5+Math.random()*0.8));swarmPositions[i3]=swarmVec.x;swarmPositions[i3+1]=swarmVec.y;swarmPositions[i3+2]=swarmVec.z;}currentShapeIndex=nextIdx;morphState.progress=0;if(morphTimeline)morphTimeline.pause();morphTimeline=anime({targets:morphState,progress:1,duration:CONFIG.morphDuration,easing:'cubicBezier(0.4,0.0,0.2,1.0)',complete:()=>{currentPositions.set(targetPositions[currentShapeIndex]);particlesGeometry.attributes.position.needsUpdate=true;particleEffectStrengths.fill(0);particlesGeometry.attributes.aEffectStrength.needsUpdate=true;sourcePositions.set(targetPositions[currentShapeIndex]);updateColors();isMorphing=false;controls.autoRotate=true;}});}function animate(){requestAnimationFrame(animate);if(!isInitialized)return;const et=clock.getElapsedTime(),dt=clock.getDelta();controls.update();const positions=particlesGeometry.attributes.position.array,effectStrengths=particlesGeometry.attributes.aEffectStrength.array;if(isMorphing){updateMorphAnimation(positions,effectStrengths,et,dt);}else{updateIdleAnimation(positions,effectStrengths,et,dt);}particlesGeometry.attributes.position.needsUpdate=true;composer.render(dt);}function updateMorphAnimation(positions,effectStrengths,et,dt){const t=morphState.progress,targets=targetPositions[currentShapeIndex],es=Math.sin(t*Math.PI),cs=es*CONFIG.swirlFactor*dt*50,cn=es*CONFIG.noiseMaxStrength;for(let i=0;i<CONFIG.particleCount;i++){const i3=i*3;sourceVec.fromArray(sourcePositions,i3);swarmVec.fromArray(swarmPositions,i3);targetVec.fromArray(targets,i3);const ti=1-t,ti2=ti*ti,t2=t*t;bezPos.copy(sourceVec).multiplyScalar(ti2);bezPos.addScaledVector(swarmVec,2*ti*t);bezPos.addScaledVector(targetVec,t2);if(cs>0.01){tempVec.subVectors(bezPos,sourceVec);swirlAxis.set(noise3D(i*0.02,et*0.1,0),noise3D(0,i*0.02,et*0.1+5),noise3D(et*0.1+10,0,i*0.02)).normalize();tempVec.applyAxisAngle(swirlAxis,cs*(0.5+Math.random()*0.5));bezPos.copy(sourceVec).add(tempVec);}if(cn>0.01){const nt=et*CONFIG.noiseTimeScale;noiseOffset.set(noise4D(bezPos.x*CONFIG.noiseFrequency,bezPos.y*CONFIG.noiseFrequency,bezPos.z*CONFIG.noiseFrequency,nt),noise4D(bezPos.x*CONFIG.noiseFrequency+100,bezPos.y*CONFIG.noiseFrequency+100,bezPos.z*CONFIG.noiseFrequency+100,nt),noise4D(bezPos.x*CONFIG.noiseFrequency+200,bezPos.y*CONFIG.noiseFrequency+200,bezPos.z*CONFIG.noiseFrequency+200,nt));bezPos.addScaledVector(noiseOffset,cn);}positions[i3]=bezPos.x;positions[i3+1]=bezPos.y;positions[i3+2]=bezPos.z;effectStrengths[i]=es;}particlesGeometry.attributes.aEffectStrength.needsUpdate=true;}function updateIdleAnimation(positions,effectStrengths,et,dt){const bs=1+Math.sin(et*0.5)*0.015,ts=et*CONFIG.idleFlowSpeed,freq=0.1;let needsReset=false;for(let i=0;i<CONFIG.particleCount;i++){const i3=i*3;sourceVec.fromArray(sourcePositions,i3);tempVec.copy(sourceVec).multiplyScalar(bs);flowVec.set(noise4D(tempVec.x*freq,tempVec.y*freq,tempVec.z*freq,ts),noise4D(tempVec.x*freq+10,tempVec.y*freq+10,tempVec.z*freq+10,ts),noise4D(tempVec.x*freq+20,tempVec.y*freq+20,tempVec.z*freq+20,ts));tempVec.addScaledVector(flowVec,CONFIG.idleFlowStrength);currentVec.fromArray(positions,i3);currentVec.lerp(tempVec,0.05);positions[i3]=currentVec.x;positions[i3+1]=currentVec.y;positions[i3+2]=currentVec.z;if(effectStrengths[i]!==0){effectStrengths[i]=0;needsReset=true;}}if(needsReset)particlesGeometry.attributes.aEffectStrength.needsUpdate=true;}function updateColors(){const colors=particlesGeometry.attributes.color.array;updateColorArray(colors,particlesGeometry.attributes.position.array);particlesGeometry.attributes.color.needsUpdate=true;}function onCanvasClick(e){if(!e.target.closest||!e.target.closest('#controls'))triggerMorph();}function onWindowResize(){camera.aspect=window.innerWidth/window.innerHeight;camera.updateProjectionMatrix();renderer.setSize(window.innerWidth,window.innerHeight);composer.setSize(window.innerWidth,window.innerHeight);}init();</script></body></html>`;

// Helper to generate random number
const random = (min: number, max: number) => Math.random() * (max - min) + min;

// Helper to generate a jagged crack path
const generateCrackPath = (width: number, height: number) => {
  const startX = random(0, width);
  const startY = random(0, height);
  let path = `M ${startX} ${startY}`;
  
  const segments = Math.floor(random(3, 6));
  let currentX = startX;
  let currentY = startY;

  for (let i = 0; i < segments; i++) {
    currentX += random(-20, 20);
    currentY += random(-20, 20);
    path += ` L ${currentX} ${currentY}`;
  }
  return path;
};

const About: React.FC = () => {
  const [clickCount, setClickCount] = useState(0);
  const [cracks, setCracks] = useState<string[]>([]);
  const [isExploded, setIsExploded] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [particles, setParticles] = useState<Array<{id: number, tx: string, ty: string, rot: string, x: number, y: number, w: number, h: number}>>([]);
  
  const buttonRef = useRef<HTMLButtonElement>(null);
  const MAX_CLICKS = 5;

  const handleButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();

    if (isExploded) return;

    // Haptic feedback on click
    HapticPresets.click();

    // Trigger Shake
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);

    const newCount = clickCount + 1;
    setClickCount(newCount);

    // Add visual cracks
    if (buttonRef.current) {
       const rect = buttonRef.current.getBoundingClientRect();
       const newCrack = generateCrackPath(rect.width, rect.height);
       setCracks(prev => [...prev, newCrack]);
    }

    // Explosion Threshold
    if (newCount >= MAX_CLICKS) {
      triggerExplosion();
    }
  };

  const triggerExplosion = () => {
    if (!buttonRef.current) return;

    // Heavy impact for explosion moment
    HapticPresets.impact();

    const rect = buttonRef.current.getBoundingClientRect();
    const particleCount = 30;
    const newParticles = [];

    // Generate particles
    for (let i = 0; i < particleCount; i++) {
        // Random starting positions within the button
        const startX = random(0, rect.width);
        const startY = random(0, rect.height);

        // Random trajectories
        const tx = `${random(-150, 150)}px`;
        const ty = `${random(-150, 150)}px`;
        const rot = `${random(-720, 720)}deg`;

        // Random sizes for debris
        const w = random(4, 12);
        const h = random(4, 12);

        newParticles.push({
            id: i,
            tx, ty, rot,
            x: startX,
            y: startY,
            w, h
        });
    }

    setParticles(newParticles);
    setIsExploded(true);
  };

  return (
    <section id="about" className="py-16 max-w-5xl mx-auto px-6">
       {/* Section Header */}
       <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-medium text-header">
            <span className="text-primary">#</span>About-me
          </h2>
          <div className="h-[1px] bg-primary w-32 md:w-64"></div>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2 text-secondary space-y-6">
                <p>
                    Hello, i’m Shakthinathan!
                </p>
                <p>
                    I’m a self-taught full stack developer based in the cloud. I specialize in building web applications 
                    from scratch, exclusively leveraging AI tools to accelerate development and creativity.
                </p>
                <p>
                    Transforming complex problems into simple, beautiful, and intuitive designs is my passion. 
                    I describe myself as a "Vibe coder" because I prioritize the flow and feel of the development process 
                    just as much as the final output.
                </p>
                <p>
                     At 17, I've already launched multiple apps ranging from productivity tools to language learning platforms.
                </p>
                
                 <div className="mt-4 relative h-12 w-48">
                    {!isExploded ? (
                        <button 
                            ref={buttonRef}
                            onClick={handleButtonClick}
                            className={`
                                relative overflow-hidden inline-flex items-center gap-2 px-6 py-2 
                                border border-primary text-header transition-colors select-none
                                hover:bg-primary/10
                                ${isShaking ? 'animate-shake-hard' : ''}
                            `}
                        >
                            <span>Read more</span>
                            <ArrowRight size={16} />
                            
                            {/* Cracks Overlay */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                                {cracks.map((d, i) => (
                                    <path 
                                        key={i} 
                                        d={d} 
                                        stroke="rgb(var(--color-primary))" 
                                        strokeWidth="1.5" 
                                        fill="none" 
                                    />
                                ))}
                            </svg>
                        </button>
                    ) : (
                        /* Particle Explosion System */
                        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                            {particles.map((p) => (
                                <div
                                    key={p.id}
                                    className="absolute bg-primary particle"
                                    style={{
                                        left: p.x,
                                        top: p.y,
                                        width: `${p.w}px`,
                                        height: `${p.h}px`,
                                        '--tx': p.tx,
                                        '--ty': p.ty,
                                        '--rot': p.rot,
                                    } as React.CSSProperties}
                                ></div>
                            ))}
                        </div>
                    )}
                 </div>
            </div>

            {/* Right Side Graphic - Particle Morph */}
            <div className="md:w-1/2 flex justify-center items-center relative">
                <div className="w-72 h-80 border-b border-primary relative">
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-72 overflow-hidden border border-secondary">
                        <iframe
                            srcDoc={PARTICLE_MORPH_HTML}
                            title="Interactive Particle Morph"
                            className="w-full h-full"
                            style={{ border: 'none', background: '#000' }}
                            sandbox="allow-scripts"
                        />
                    </div>
                    {/* Floating elements */}
                    <div className="absolute top-10 right-0 w-2 h-2 bg-primary animate-ping"></div>
                    <div className="absolute bottom-1/2 left-0 w-16 h-[1px] bg-primary"></div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default About;