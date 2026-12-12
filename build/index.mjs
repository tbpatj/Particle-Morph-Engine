let e;let t=(e,t)=>Math.min(Math.max(~~(e+t/2*Math.random()-t/2)),255);var r=class{constructor({R:e=0,G:t=0,B:r=0,A:i=255}){this.R=e,this.G=t,this.B=r,this.A=i}toObject(){return{R:this.R,G:this.G,B:this.B,A:this.A}}toObjectWNoise(e){return{R:t(this.R,e),G:t(this.G,e),B:t(this.B,e),A:this.A}}toString(){return`rgba(${this.R},${this.G},${this.B},${this.A/255})`}interpolate(e,t){this.R=e.R+(this.R-e.R)*t,this.G=e.G+(this.G-e.G)*t,this.B=e.B+(this.B-e.B)*t,e.A!==this.A&&(this.A=e.A+(this.A-e.A)*t)}},i=class e{constructor(e,t){this.x=e,this.y=t}subScalar(t){return new e(this.x-t,this.y-t)}addScalar(t){return new e(this.x+t,this.y+t)}divScalar(t){return new e(this.x/t,this.y/t)}mulScalar(t){return new e(this.x*t,this.y*t)}selfSubScalar(e){return this.x-=e,this.y-=e,this}selfAddScalar(e){return this.x+=e,this.y+=e,this}selfDivScalar(e){return this.x/=e,this.y/=e,this}selfMulScalar(e){return this.x*=e,this.y*=e,this}sub(t){return new e(this.x-t.x,this.y-t.y)}add(t){return new e(this.x+t.x,this.y+t.y)}mul(t){return new e(this.x*t.x,this.y*t.y)}div(t){return new e(this.x/t.x,this.y/t.y)}selfSub(e){return this.x-=e.x,this.y-=e.y,this}selfAdd(e){return this.x+=e.x,this.y+=e.y,this}selfDiv(e){return this.x/=e.x,this.y/=e.y,this}selfMul(e){return this.x*=e.x,this.y*=e.y,this}};let o=(e,t,r)=>e?"number"==typeof e?e:(e.trim(),e.includes("px"))?parseFloat(e.split("px")[0])*r:e.includes("%")?parseFloat(e.split("%")[0])/100*(t?particles.glSize.height*r:particles.glSize.width*r):parseFloat(e):0,l=(e,t,r)=>{let i=a(e),o=i.find(e=>"calc"===e);return i=s(i=d(i).layer),o&&(i=c(i)),n(i,t,r??1)},s=e=>{for(let t=0;t<e.length;t++)"object"==typeof e[t]&&(e[t]=s(e[t])),("calc"===e[t]||"min"===e[t])&&("object"==typeof e[t+1]&&(e[t+1]=s(e[t+1])),e.length>2&&(e[t]=[e[t],e[t+1]],e=e.slice(0,t).concat([e[t]]).concat(e.slice(t+2,e.length))));return e},a=e=>e?e.trim().replace(/\s/g,"").split(/(-)|(\+)|(\/)|(\*)|(\()|(\))|(\,)/).filter(e=>void 0!==e&&""!==e):[],n=(e,t,r,i)=>{for(;e.length>2;)"object"==typeof e[0]&&(e[0]=n(e[0],t,r)),"object"==typeof e[2]&&(e[2]=n(e[2],t,r)),"+"===e[1]&&(e[0]=o(e[0],t,r)+o(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"-"===e[1]&&(e[0]=o(e[0],t,r)-o(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"/"===e[1]&&(e[0]=o(e[0],t,r)/o(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"*"===e[1]&&(e[0]=o(e[0],t,r)*o(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),","===e[1]&&("min"===i&&(e[0]=Math.min(o(e[0],t,r),o(e[2],t,r))),"max"===i&&(e[0]=Math.max(o(e[0],t,r),o(e[2],t,r))),e=[e[0]].concat(e.slice(3,e.length)));return 2===e.length&&("min"===e[0]?e[0]=n(e[1],t,r,"min"):"calc"===e[0]?e[0]=n(e[1],t,r):"max"===e[0]&&(e[0]=n(e[1],t,r,"max"))),1===e.length&&"string"==typeof e[0]&&(e[0]=o(e[0],t,r)),e[0]},c=e=>{for(let t=0;t<e.length;t++){for(;("*"===e[t]||"/"===e[t])&&e.length>3;){let r=e[t-1],i=e[t];"object"==typeof e[t+1]&&(e[t+1]=c(e[t+1]));let o=e[t+1];e=e.slice(0,Math.max(t-1,0)).concat([[r,i,o]]).concat(e.slice(t+2,e.length))}"object"==typeof e[t]&&(e[t]=c(e[t]))}return e},d=e=>{let t=0;for(let r=0;r<e.length;r++){if(")"===e[r])return{layer:e.slice(0,r),index:r+t};if("("===e[r]){let{layer:i,index:o}=d(e.slice(r+1,e.length));e=e.slice(0,r).concat([i]).concat(e.slice(r+o+2,e.length)),t+=o+1}}return{layer:e,index:e.length}},p=(e,t,r,i,o,s,a)=>{let{xOffset:n,yOffset:c}={xOffset:l(t?.xPos??"50%",!1,o)-(s??0),yOffset:l(t?.yPos??"50%",!0,o)-(a??0)};e.translate(n,c),t.rotDeg&&e.rotate(t.rotDeg*Math.PI/180)},u=(e,t,r,i,l)=>{t.save(),t.font=`${e?.fontWeight??"bold"} ${e?.fontSize?o(e?.fontSize,!1,l)+"px":`${70*l}px`} ${e?.font??"sans-serif"}`,t.textAlign=e?.align??"center",e.filter&&(t.filter=e.filter);if(e.color?.image){var s=e.color;if(s.image){let e=t.createPattern(s.image,s.repetition);e&&(t.fillStyle=e)}}else e?.color?.stops?e?.color?.r0!==void 0?t.fillStyle=((e,t)=>{let r=e.createRadialGradient(t.x0,t.y0,t.r0,t.x1,t.y1,t.r1);for(let e=0;e<t.stops.length;e++){let i=t.stops[e];r.addColorStop(i.offset,i.color)}return r})(t,e.color):e?.color?.startAngle!==void 0?t.fillStyle=((e,t)=>{let r=e.createConicGradient(t.startAngle,t.x,t.y);for(let e=0;e<t.stops.length;e++){let i=t.stops[e];r.addColorStop(i.offset,i.color)}return r})(t,e.color):t.fillStyle=((e,t)=>{let r=e.createLinearGradient(t.x0,t.y0,t.x1,t.y1);for(let e=0;e<t.stops.length;e++){let i=t.stops[e];r.addColorStop(i.offset,i.color)}return r})(t,e.color):"string"==typeof e.color?t.fillStyle=e.color:t.fillStyle=`rgba(${Math.round(255*Math.random())},${Math.round(255*Math.random())},${Math.round(255*Math.random())},${.25*Math.random()+.75})`;p(t,e,r,i,l),t.translate(e.fillOffset?.x??0,e.fillOffset?.y??0),t.fillText(e.text,-(e.fillOffset?.x??0),-(e.fillOffset?.y??0)),t.restore()},f=(e,t,r,i,o)=>{t.save();let{image:l,xPos:s,yPos:a,scaleX:n,scaleY:c}=e,d=l.height/l.width,u=(e?.width??200)*o,f=(e?.height??200)*o;d<1?(u*=n??1,f=f*d*(c??1)):(u=u/d*(n??1),f*=c??1);let m=u/2,h=f/2;e.filter&&(t.filter=e.filter),p(t,e,r,i,o,m,h),t.drawImage(l,0,0,u,f),t.restore()},m=()=>{let e=particles.glCE;if(!e)return;let t=e.clientWidth,r=e.clientHeight;t>0&&r>0&&(particles.glSize.width=t,particles.glSize.height=r);let i=particles.dpi,o=Math.max(1,Math.round(particles.glSize.width*i)),l=Math.max(1,Math.round(particles.glSize.height*i));e.width!==o&&(e.width=o),e.height!==l&&(e.height=l),particles.gl&&particles.gl.viewport(0,0,o,l),particles.readerCE&&(particles.readerCE.width=o,particles.readerCE.height=l,particles.readerSize.width=o,particles.readerSize.height=l)},h=e=>{particles.glCE&&e>0&&(e!==particles.dpi&&(particles.dpi=e,particles.lastDPIUpdate=Date.now()),m())},g=(e,t,r,i)=>{let{gl:o,deps:l,startIndx:s,amountOfParticles:a}=e,n=Math.max(0,s);o.bindBuffer(o.ARRAY_BUFFER,l.buffers[`${t}0`].buffer),o.bufferSubData(o.ARRAY_BUFFER,4*i*n,r,0,a*i),o.bindBuffer(o.ARRAY_BUFFER,l.buffers[`${t}1`].buffer),o.bufferSubData(o.ARRAY_BUFFER,4*i*n,r,0,a*i)},y=(e,t)=>e.includes("%")?_(e,t??1):e.includes("px")?x(e):v(e),x=e=>{let t=Number(e?.split("px")?.[0]);return isNaN(t)?0:t},v=e=>{let t=Number(e);return isNaN(t)?0:t},_=(e,t)=>{let r=Number(e.split("%")?.[0]);return isNaN(r)?0:r/100*t},w=(e,t)=>{let r=Number(e.split("%")?.[0]);return isNaN(r)?{percent:0,number:0}:{percent:r,number:r/100*t}},b={resolutionPercent:50,particleCount:5e4,backgroundParticleCount:500,mapParticlesToClosestPoint:!1,prtclDstRng:.5,usePreciseMouseDetection:!0,mouseInteractionFieldDistance:1e4,mouseInteractionFieldIntensity:10,edgeInteractionType:"teleport",mouseInteractionType:"drag",mouseClickInteractionFieldDistance:1e4,mouseClickInteractionFieldIntensity:.003,mouseClickInteractionType:"orbit",edgeRestitution:.8,useParticleQueue:!0,particleScrollType:"scrollY",lifetimeOffsetRng:10,maxGroups:10,debug:!1,autoDegrade:!1,degradeFps:35,disableFps:30},P=(...e)=>{globalThis.particles?.options?.debug&&console.log("[particles]",...e)},M=(...e)=>{console.warn("[particles]",...e)},S={projection:function(e,t){return[2/e,0,0,0,-2/t,0,-1,1,1]},identity:function(){return[1,0,0,0,1,0,0,0,1]},translation:function(e,t){return[1,0,0,0,1,0,e,t,1]},rotation:function(e){var t=Math.cos(e),r=Math.sin(e);return[t,-r,0,r,t,0,0,0,1]},scaling:function(e,t){return[e,0,0,0,t,0,0,0,1]},multiplyVec3:function(e,t){let r=e[0],i=e[1],o=e[2],l=e[3],s=e[4],a=e[5],n=e[6],c=e[7],d=e[8],p={x:0,y:0,z:0};return p.x=r*t.x+l*t.y+n*t.z,p.y=i*t.x+s*t.y+c*t.z,p.z=o*t.x+a*t.y+d*t.z,p},multiply:function(e,t){let r=e[0],i=e[1],o=e[2],l=e[3],s=e[4],a=e[5],n=e[6],c=e[7],d=e[8],p=t[0],u=t[1],f=t[2],m=t[3],h=t[4],g=t[5],y=t[6],x=t[7],v=t[8];return[p*r+u*l+f*n,p*i+u*s+f*c,p*o+u*a+f*d,m*r+h*l+g*n,m*i+h*s+g*c,m*o+h*a+g*d,y*r+x*l+v*n,y*i+x*s+v*c,y*o+x*a+v*d]},translate:function(e,t,r){return S.multiply(e,S.translation(t,r))},rotate:function(e,t){return S.multiply(e,S.rotation(t))},scale:function(e,t,r){return S.multiply(e,S.scaling(t,r))}},I=(e,t,r,i,o,l)=>{let s=S.multiplyVec3(e,{x:i.x-o,y:i.y-l,z:1}),a=s.x-(r.hitbox?.offsetX+o),n=s.y-(r.hitbox?.offsetY+l);if(Math.abs(a)<(r.hitbox?.width??0)/2&&Math.abs(n)<(r.hitbox?.height??0)/2){r.lastMouseEvent=void 0;let e={coords:{x:a,y:n},group:{...r},mouse:structuredClone(i),groupKey:t};return i.leftClick?(r.held=!0,r?.clickCallback?.(e)):i.leftMouseUp&&(r.held=!1,r?.clickUpCallback?.(e)),r.lastMouseEvent=e,!0}return!1},D={container:null,resizeObserver:null,usingWindowResize:!1,rafId:0,cursorOverClickable:!1,fps:{frames:0,sampleStart:0,samples:0}},A=e=>{D.fps.frames=0,D.fps.sampleStart=0,e&&(D.fps.samples=0)},C=(e,t,r,i,o,l)=>{let s=y(r,l),a=t,n=e;return o&&"shift"!==o?(n=s,("both"===i||"dest"===i||"bothIndividual"===i)&&(a=r)):(n+=s,("both"===i||"dest"===i||"bothIndividual"===i)&&(a=((e,t,r)=>{if(e.includes("%")){let{percent:i}=w(e,r);if(t.includes("%")){let{percent:e}=w(t,r);return`${i+e}%`}if(!t.includes("px"))return`${i}%`;{let e=x(t);return`${i+e/r*100}%`}}if(!e.includes("px"))return"0px";{let i=x(e);if(t.includes("%")){let e=_(t,r);return`${i+e}px`}if(!t.includes("px"))return`${i}px`;{let e=x(t);return`${i+e}px`}}})(t,r,l))),{returnVal:n,newGroupVal:a}},E=(e,t,r)=>{let i=y(e.xPos,t),o=y(e.yPos,r),l=e.rot,s=y(e.scaleX,1),a=y(e.scaleY,1),n=e.radius,c=0;if(e.action){let d=e.action;if("both"===d.type||"dest"===d.type||"point"===d.type){let{type:p,mode:u}=d;if(("both"===p||"point"===p)&&(c=1),d?.xPos){let{returnVal:r,newGroupVal:o}=C(i,e.xPos,d.xPos,d.type,d.mode,t);e.xPos=o,i=r}if(d?.yPos){let{returnVal:t,newGroupVal:i}=C(o,e.yPos,d.yPos,d.type,d.mode,r);e.yPos=i,o=t}if(d?.rot!==void 0&&d?.rot!==null&&(u&&"shift"!==u?l=d.rot/180*3.14:l+=d.rot/180*3.14,("both"===p||"dest"===p)&&(e.rot=l)),d?.scaleX){let{returnVal:t,newGroupVal:r}=C(s,e.scaleX,d.scaleX,d.type,d.mode,1);e.scaleX=r,s=t}if(d?.scaleY){let{returnVal:t,newGroupVal:r}=C(a,e.scaleY,d.scaleY,d.type,d.mode,1);e.scaleY=r,a=t}d?.radius&&("shift"!==d.mode&&d.mode?n=d.radius:n+=d.radius,("both"===d.type||"dest"===d.type)&&(e.radius=n),c=(d?.xPos||d?.yPos)&&("both"===d.type||"point"===d.type)?2:3)}else if("bothIndividual"===d.type){c=1;let n=i+0;if(d.pXPos){let{returnVal:r,newGroupVal:o}=C(i,e.xPos,d.pXPos,d.type,d.pMode,t);i=r}if(d.dXPos){let{returnVal:r,newGroupVal:i}=C(n,e.xPos,d.dXPos,d.type,d.dMode,t);e.xPos=i}let p=o+0;if(d.pYPos){let{returnVal:t,newGroupVal:i}=C(o,e.yPos,d.pYPos,d.type,d.pMode,r);o=t}if(d.dYPos){let{returnVal:t,newGroupVal:i}=C(p,e.yPos,d.dYPos,d.type,d.dMode,r);e.yPos=i}if(void 0!==d.dRot&&null!==d.dRot){let t=l;d.dMode&&"shift"!==d.dMode?t=d.dRot/180*3.14:t+=d.dRot/180*3.14,e.rot=t}void 0!==d.pRot&&null!==d.pRot&&(d.pMode&&"shift"!==d.pMode?l=d.pRot/180*3.14:l+=d.pRot/180*3.14);let u=s+0;if(d.pScaleX){let{returnVal:t,newGroupVal:r}=C(s,e.scaleX,d.pScaleX,d.type,d.pMode,1);s=t}if(d.dScaleX){let{returnVal:t,newGroupVal:r}=C(u,e.scaleX,d.dScaleX,d.type,d.dMode,1);e.scaleX=r}let f=a+0;if(d.pScaleY){let{returnVal:t,newGroupVal:r}=C(a,e.scaleY,d.pScaleY,d.type,d.pMode,1);a=t}if(d.dScaleY){let{returnVal:t,newGroupVal:r}=C(f,e.scaleY,d.dScaleY,d.type,d.dMode,1);e.scaleY=r}}}return e.action=void 0,{xPos:i,yPos:o,rot:l,scaleX:s,scaleY:a,uniformAction:c,radius:n}},R=()=>{!D.rafId&&"u">typeof requestAnimationFrame&&(D.rafId=requestAnimationFrame(T),particles.animFrameCBNum=D.rafId)},F=()=>{D.rafId&&"u">typeof cancelAnimationFrame&&cancelAnimationFrame(D.rafId),D.rafId=0,particles.animFrameCBNum=0},T=()=>{D.rafId=0,O()},z=()=>{particles.enabled=!1,F(),A(!1)},O=()=>{var e,t;e=particles.mouse,new Date().getTime()-e.lastRecordedTime.getTime()>100&&(e={...e,dx:0,dy:0,mag:0,magSqr:0}),particles.gl&&particles.glDeps&&((e,t,r,i,o,l,s,a)=>{let{vaos:n,tfbs:c,currentVAO:d,programs:p,buffers:u,uniforms:f}=t,m=d+1>=Object.keys(n).length?0:d+1,h=t.vaos[`vao${d}`].vao,g=t.tfbs["tfb"+m].tfb,y=performance.now(),x=y-t.lastRenderTime;t.lastRenderTime=y,e.bindVertexArray(h),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,g),e.uniform4f(f.mpc.loc,i.x,i.y,i.dx,i.dy),e.uniform4f(f.md.loc,i.lastX,i.lastY,i.nDx,i.nDy),e.uniform4f(f.md2.loc,i.mag,i.magSqr,+!!i.leftMouseDown,0),e.uniform1f(f.u_time.loc,performance.now()),e.uniform1f(f.dpi.loc,a),e.uniform2f(f.scroll.loc,i.scrollDX,i.scrollDY/7);let v="push"===r.mouseClickInteractionType?0:"orbit"===r.mouseClickInteractionType?1:2,_="bounce"===r.edgeInteractionType?2:(r.edgeInteractionType,0);e.uniform4f(f.additional_opts.loc,v,_,0,0),e.uniform4f(f.interaction_props.loc,r.mouseInteractionFieldDistance,r.mouseInteractionFieldIntensity,r.mouseClickInteractionFieldDistance,r.mouseClickInteractionFieldIntensity),e.uniform2f(f.u_resolution.loc,o,l),e.uniform1f(f.dt.loc,x/10);let w=((e,t,r,i,o,l,s)=>{let{uniforms:a}=t,n=Object.keys(r),c=Array(9*l.maxGroups).fill(0),d=Array(l.maxGroups).fill(0),p=Array(l.maxGroups).fill(0),u=0,f=!1;for(let e in n){if(particles.glDeps!==t)break;let a=n[e],m=r[a],{xPos:h,yPos:g,rot:y,scaleX:x,scaleY:v,uniformAction:_,radius:w}=E(m,i,o),b=S.translation(h,g),P=S.rotation(y),M=S.scaling(x,v),D=S.multiply(b,P);D=S.multiply(D,M);let A=9*Number(a);for(let e=0;e<9;e++)c[A+e]=D[e];if(d[Number(a)]=m.enabled?_:-2,u=Math.max(u,m.endIndx),p[Number(a)]=w,m?.onDrag&&m.dragging&&m.onDrag({...m.lastMouseEvent,mouse:structuredClone(s),groupKey:e,group:{...m},coords:m?.lastMouseEvent?.coords??{x:0,y:0}}),m?.clickCallback||m?.clickUpCallback||m?.onDragStart||m?.onDragEnd){!s.leftMouseDown&&m.held&&(m.held=!1,m.dragging&&m?.onDragEnd&&m.onDragEnd({...m.lastMouseEvent,mouse:structuredClone(s),groupKey:e,group:{...m},coords:m?.lastMouseEvent?.coords??{x:0,y:0}}),m.dragging=!1,m.lastMouseEvent=void 0),m.held&&m?.lastMouseEvent&&!1===m.dragging&&(s.x-m.lastMouseEvent.mouse.x)**2+(s.y-m.lastMouseEvent.mouse.y)**2>10&&(m.dragging=!0,m?.onDragStart&&m.onDragStart({...m.lastMouseEvent,groupKey:e,group:{...m}}));let t=S.translation(h,g),r=S.rotation(-y),i=S.scaling(1/x,1/v),o=S.multiply(t,r);I(o=S.multiply(o,i),e,m,s,h,g)&&(f=!0)}_>=4&&_<=7&&(_>=6?m.lifetime=w+1.25*l.lifetimeOffsetRng:m.lifetime=(10*w-Math.floor(10*w))*1e7+1.25*l.lifetimeOffsetRng),m.lifetime&&m?.lifetime>0?m.lifetime-=1:void 0!==m.lifetime&&m.lifetime<=0&&delete r[a]}return particles.glDeps!==t?0:(f!==D.cursorOverClickable&&(D.cursorOverClickable=f,document.body.style.cursor=f?"pointer":""),e.uniform1fv(a.u_matrices.loc,c),e.uniform1iv(a.group_actions.loc,d),e.uniform1fv(a.group_rads.loc,p),Math.max(u-l.backgroundParticleCount,0))})(e,t,s,o,l,r,i);particles.glDeps===t&&(e.beginTransformFeedback(e.POINTS),e.drawArraysInstanced(e.POINTS,0,1,r.backgroundParticleCount+w),e.endTransformFeedback(),e.bindVertexArray(null),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,null),t.currentVAO=d+1>=Object.keys(n).length?0:d+1)})(particles.gl,particles.glDeps,particles.options,particles.mouse,particles.glCE?.offsetWidth??particles.glSize.width,particles.glCE?.offsetHeight??particles.glSize.height,particles.pGroups,particles.dpi),particles.mouse.scrollDY=0,(t=particles.mouse).leftClick&&(t.leftClick=!1),t.leftMouseUp&&(t.leftMouseUp=!1),t.rightClick&&(t.rightClick=!1),t.rightMouseUp&&(t.rightMouseUp=!1),(()=>{let e=performance.now(),t=D.fps;if(!t.sampleStart){t.sampleStart=e,t.frames=0;return}t.frames++;let r=e-t.sampleStart;if(r<1e3)return;let i=1e3*t.frames/r;t.frames=0,t.sampleStart=e,t.samples++,particles.fps=i;let o=particles.options;if(o.onFps?.(i),!o.autoDegrade||t.samples<3||t.samples>12)return;let l=o.disableFps??30,s=o.degradeFps??35;if(i<l)particles.dpi>1?(P(`fps ${i.toFixed(1)} < ${l}, dropping dpi to 1`),h(1)):(P(`fps ${i.toFixed(1)} < ${l}, stopping`),z(),o.onAutoDisable?.());else if(i<s&&particles.dpi>1&&Date.now()-particles.lastDPIUpdate>1e3){let e=Math.max(1,particles.dpi-.25);P(`fps ${i.toFixed(1)} < ${s}, lowering dpi to ${e}`),h(e)}})(),particles.enabled&&R()},k=()=>{m()},Y=()=>{"visible"===document.visibilityState?particles.enabled&&particles.glDeps&&(particles.glDeps.lastRenderTime=performance.now(),A(!1),R()):(F(),A(!1))},G=e=>{e.persisted||particles.destroy()},B=(e,t,r,i,o)=>{let l=0,s=(s,a,n,c)=>{let d=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,r[s].data,n),e.vertexAttribPointer(l,a,e.FLOAT,!1,0,0),e.enableVertexAttribArray(l),c&&e.vertexAttribDivisor(l,c),d&&(t[s+o]={buffer:d,numComponents:a,attribLoc:l,divisor:c,drawType:n,type:"Float32Array",associatedProgram:"particles",associatedVAO:i.name},i.buffers.push(s+o)),l++};s("verts",2,e.STATIC_DRAW),s("offset_vels",4,e.DYNAMIC_COPY,1),s("dest",3,e.DYNAMIC_COPY,1),s("color",4,e.DYNAMIC_COPY,1),s("dest_color",4,e.DYNAMIC_COPY,1),s("radius",1,e.DYNAMIC_COPY,1),s("lifetime",1,e.DYNAMIC_COPY,1),e.bindBuffer(e.ARRAY_BUFFER,null)},N=(e,t,r)=>{let i=e.createShader(t);return i&&(e.shaderSource(i,r),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS))?i:(i&&console.warn("[particles] shader compile failed:",e.getShaderInfoLog(i)),e.deleteShader(i),null)},$=(e,t,r,i,o)=>{let l=e.createTransformFeedback(),s=0,a=t=>{e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,s,r[t].buffer),s++};e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,l),a("offset_vels"+o),a("color"+o),a("radius"+o),a("lifetime"+o),l&&(t["tfb"+o]={tfb:l,associatedProgram:"particles",associatedVAO:i.name},i.tfbs.push("tfb"+o))},L=(e,t,r,i=!0)=>{let o=e.createVertexArray();o&&(t[r]={vao:o,associatedProgram:"particles",tfbs:[],buffers:[],name:r}),i&&e.bindVertexArray(o)},V={x:0,y:0,lastX:0,lastY:0,dx:0,dy:0,magSqr:0,mag:0,nDx:0,nDy:0,scrollDX:0,scrollDY:0,scrollPosY:0,leftMouseDown:!1,leftClick:!1,rightMouseDown:!1,rightClick:!1,lastRecordedTime:new Date,tx:0,ty:0},X=(e,t)=>{let r=0,i=0,o=new Date;o.getTime()-particles.mouse.lastRecordedTime.getTime()<100&&(r=e-particles.mouse.x,i=t-particles.mouse.y);let l=particles.mouse.x,s=particles.mouse.y,a=r*r+i*i,n=Math.sqrt(a),c=0===n?n:r/n,d=0===n?n:i/n;particles.mouse={...particles.mouse,x:e,y:t,lastX:l,lastY:s,dx:r,dy:i,magSqr:a,mag:n,nDx:c,nDy:d,lastRecordedTime:o}},U=e=>{if(particles.glCE){let t=particles.glCE.getBoundingClientRect();X(e.clientX-t.left,e.clientY-t.top)}},j=e=>{particles.mouse.scrollDY=particles.mouse.scrollPosY-window.scrollY,particles.mouse.scrollPosY=window.scrollY},W=e=>{0===e.button?particles.mouse={...particles.mouse,leftMouseDown:!1,leftMouseUp:!0}:2===e.button&&(particles.mouse={...particles.mouse,rightMouseDown:!1,rightMouseUp:!0})},H=e=>{0===e.button?particles.mouse={...particles.mouse,leftMouseDown:!0,leftClick:!0}:2===e.button&&(particles.mouse={...particles.mouse,rightMouseDown:!0,rightClick:!0})},q=e=>{X(e.touches[0].clientX,e.touches[0].clientY)},K=()=>({...V,lastRecordedTime:new Date}),Q=()=>"u">typeof window&&"u">typeof document,J=()=>{if(!Q())return!1;if(void 0!==e)return e;let t=!1;try{let e=document.createElement("canvas"),r=e.getContext("webgl2");r&&(t="function"==typeof r.createTransformFeedback&&"function"==typeof r.createVertexArray,r.getExtension("WEBGL_lose_context")?.loseContext()),e.width=0,e.height=0}catch{t=!1}return t&&(e=!0),t},Z=()=>{F(),particles.enabled=!1,particles.ready=!1,particles.glReady=!1,"u">typeof document&&(document.removeEventListener("mousemove",U),document.removeEventListener("mousedown",H),document.removeEventListener("mouseup",W),window.removeEventListener("scroll",j),document.removeEventListener("touchmove",q)),"u">typeof window&&(D.resizeObserver?.disconnect(),D.resizeObserver=null,window.removeEventListener("resize",k),D.usingWindowResize=!1,window.removeEventListener("visibilitychange",Y),window.removeEventListener("pagehide",G));let e=particles.gl;e&&(particles.glDeps&&((e,t)=>{for(let r in e.isContextLost()||(e.clear(e.DEPTH_BUFFER_BIT|e.COLOR_BUFFER_BIT),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,null),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindBuffer(e.TRANSFORM_FEEDBACK_BUFFER,null),e.useProgram(null)),t.tfbs)e.deleteTransformFeedback(t.tfbs[r].tfb);for(let r in t.vaos)e.deleteVertexArray(t.vaos[r].vao);for(let r in t.buffers)e.deleteBuffer(t.buffers[r].buffer);for(let r in t.programs){let i=t.programs[r].program;for(let t of e.getAttachedShaders(i)??[])e.detachShader(i,t),e.deleteShader(t);e.deleteProgram(i)}for(let e of["tfbs","vaos","buffers","programs","data","uniforms"]){let r=t[e];for(let e in r)delete r[e]}})(e,particles.glDeps),e.isContextLost()||e.getExtension("WEBGL_lose_context")?.loseContext()),particles.glCE?.remove(),particles.readerCE?.remove(),D.cursorOverClickable&&"u">typeof document&&(document.body.style.cursor=""),particles.gl=null,particles.glDeps=null,particles.glCE=null,particles.readerCE=null,particles.ctx=null,particles.readerSize={width:0,height:0},particles.pGroups={},particles.mouse=K(),particles.options={...b},particles.fps=0,D.container=null,D.cursorOverClickable=!1,A(!0),P("destroyed")},ee=e=>(M(e),Z(),!1),et={deleteAllGroups:e=>console.error("Particles not initialized"),setGroupLifetime:(e,t,r)=>console.error("Particles not initialized"),addFromPoints:(e,t)=>console.error("Particles not initialized"),enableGroups:e=>console.error("Particles not initialized"),addInputGroup:e=>console.error("Particles not initialized"),disableGroups:e=>console.error("Particles not initialized"),groupAction:(e,t)=>console.error("Particles not initialized"),init:(e,t)=>{let o,l,s,a;if(!Q())return M("init called outside the browser, skipping."),!1;let n=particles.enabled&&!particles.ready;(particles.ready||particles.glCE||particles.readerCE)&&Z();let c=document.getElementById(e);if(null===c)return M(`The particle container element with id: ${e} was not found.`),particles.enabled=!1,!1;if(!J())return M("WebGL2 is not supported in this browser."),particles.enabled=!1,!1;particles.options={...particles.options,...t},particles.dpi="u"<typeof window?1:window.innerWidth<1e3&&window.devicePixelRatio||1,particles.lastDPIUpdate=Date.now(),D.container=c;let d=document.createElement("canvas");d.style.display="block",d.style.width="100%",d.style.height="100%",d.style.contain="size",c.appendChild(d);let p=document.createElement("canvas");p.style.width="0px",p.style.height="0px",p.style.display="block",c.appendChild(p),particles.glCE=d,particles.readerCE=p;let x=((l=d.getContext("webgl2"))&&l.viewport(0,0,l.canvas.width,l.canvas.height),l);if(!x)return ee("A WebGL2 context could not be created for the particle canvas.");particles.gl=x,particles.glSize={width:d.clientWidth||c.clientWidth||window.innerWidth,height:d.clientHeight||c.clientHeight||window.innerHeight},d.clientWidth&&d.clientHeight||M(`The particle container #${e} has no width or height, the particles will not be visible until it has a size (e.g. height: 100vh).`);let v=Math.max(1,Math.round(particles.glSize.width*particles.dpi)),_=Math.max(1,Math.round(particles.glSize.height*particles.dpi));d.width=v,d.height=_,x.viewport(0,0,v,_);try{o=((e,t,r,i)=>{let o,l=(t.lifetimeOffsetRng,o=t.maxGroups,`#version 300 es
  //setup the input variables
  layout(location=0) in vec2 vert_pos;
  layout(location=1) in vec4 offset_vel; //offset is x,y. Velocity is z,w
  layout(location=2) in vec3 dest; // x,y are position coords, z is a group definition, so -1 is no group. 0 can be a group defined later on... etc
  layout(location=3) in vec4 color;
  layout(location=4) in vec4 dest_color;
  layout(location=5) in float radius; //x is radius, y is lifetime
  layout(location=6) in float lifetime;
  
  //uniforms
  uniform vec2 u_resolution;
  uniform vec4 mpc; //  mousePosChange   - x=mousePos,y=mousePosY, z=mouseDX, w=mouseDY
  uniform vec4 md; //   mouseData        - x=lastMousePos, y=lastMousePosY,z = normalizedX,w = normalizedY
  uniform vec4 md2;//   mouseData2       - x=mouseMag, y = mouseMagSqrd, z=mouseDown
  uniform vec4 additional_opts;//   mouseData2       - x=click_interaction_type, y = edgeInteractionType
  uniform vec2 scroll;
  uniform vec4 interaction_props; // mouse interaction props  - x=interactionDis, y=interactionIntensity
  uniform float u_matrices[${9*o}];
  uniform int group_actions[${o}];
  uniform float group_rads[${o}];
  uniform float u_time;
  uniform float dpi;

  uniform float dt; 

  //transform feedbacks
  out vec4 v_offset_vel;
  out vec4 v_p_color;
  out float v_radius;
  out float v_lifetime;

  //fragment shader outputs
  out vec4 v_color;

  highp float random(vec2 co) {
    highp float a = 12.9898;
    highp float b = 78.233;
    highp float c = 43758.5453;
    highp float dt = dot(co.xy,vec2(a,b));
    highp float sn = mod(dt,3.14);
    return fract(sin(sn) * c);
  }
  
  void main() {


// --------------- MOUSE COLLISION ----------------

    //initialize needed varaibles
    vec2 new_vel = vec2(offset_vel.z,offset_vel.w);
    vec2 new_pos = vec2(offset_vel.x,offset_vel.y);
    float new_rad = radius;
    vec4 new_color = vec4(color);
    float velMag = dot(new_vel,new_vel);
        //initialize closest point by default as the lastMousePos
    vec2 closestPoint = vec2(md.x,md.y);
    vec2 p2pos = vec2(0,0);
    float dis = -1.0;
    float new_lifetime = lifetime;
    //MAKE NOTE OF THIS WHICH CARRIES TO THE COLLISION RESPONSE
    //check if the mouse button is not being clicked
    if(md2.z <= 0.5){
      //check if the magnitude of the mouse velocity is equal to zero, if so lets use a different quicker method to figure out the distance.
      if(md2.x != 0.0){
            //get the vector from the last mouse pos to the current particle position
        vec2 mToP = vec2(offset_vel.x - md.x, offset_vel.y - md.y);

            //take the dot product of the mouse velocity vector and the vector from the last mouse pos to the current particle position
        float projMag = (mpc.z * mToP.x + mpc.w * mToP.y) / md2.x;
            //make sure that the projected point is within the bounds of the mouse vector
        projMag = clamp(projMag,0.0,md2.x);

            //get the new closest point by completing the projection then offseting the vector into the world space.
        closestPoint = vec2(md.z * projMag + md.x,md.w * projMag + md.y);
        p2pos = vec2(closestPoint.x - offset_vel.x, closestPoint.y - offset_vel.y);
        dis = dot(p2pos, p2pos);
      
      }

      // ---------------------- COLLISION RESPONSE ----------------------
      if (dis < interaction_props.x && dis != -1.0) {
        float vDotM = (new_vel.x * mpc.z + new_vel.y * mpc.w) / dis;
        if (dis < 1000.0) dis = 1000.0;
        if (velMag < md2.y || (vDotM < 0.01 && md2.y > 10.0)) {
          float dx = mpc.z - offset_vel.z;
          float dy = mpc.w - offset_vel.w;
          new_vel.x += dx / (dis / interaction_props.y);
          new_vel.y += dy / (dis / interaction_props.y);
        }
      }
    } else if(md2.z == 1.0){
      // vec2 mToP = vec2(offset_vel.x - md.x, offset_vel.y - md.y);
      // dis = dot(mToP, mToP);
      //get the vector from the last mouse pos to the current particle position
      vec2 mToP = vec2(offset_vel.x - md.x, offset_vel.y - md.y);

      //take the dot product of the mouse velocity vector and the vector from the last mouse pos to the current particle position
      float projMag = (mpc.z * mToP.x + mpc.w * mToP.y) / md2.x;
      //make sure that the projected point is within the bounds of the mouse vector
      projMag = clamp(projMag,0.0,md2.x);

      //get the new closest point by completing the projection then offseting the vector into the world space.
      closestPoint = vec2(md.z * projMag + md.x,md.w * projMag + md.y);
      p2pos = vec2(closestPoint.x - offset_vel.x, closestPoint.y - offset_vel.y);
      dis = dot(p2pos, p2pos);

      if (dis < interaction_props.z) {
        if(additional_opts.x == 0.0){
          new_vel.x += mToP.x * (1.0 - dis / interaction_props.z) * interaction_props.w;
          new_vel.y += mToP.y * (1.0 - dis / interaction_props.z) * interaction_props.w;
        } else {
          new_vel.x -= (mToP.x) / max(dis,1.0) * interaction_props.w;
          new_vel.y -= (mToP.y) / max(dis,1.0) * interaction_props.w;
        }
      }
    }
// ---------------------- EDGE DETECTION ----------------------
  if(additional_opts.y == 0.0){
   if(dest.z < 0.0){
      if(offset_vel.x < 0.0 - (radius * 2.0)) {
        new_pos.x = u_resolution.x + radius * 4.0 + new_pos.x;
        float rand = random(vec2(gl_InstanceID,u_time));
        new_pos.y = clamp(rand * u_resolution.y,0.0,u_resolution.y);
      }
      if(offset_vel.x > u_resolution.x + radius * 2.0 ) {
        new_pos.x = new_pos.x - (u_resolution.x + radius * 4.0);
        float rand = random(vec2(gl_InstanceID,u_time));
        new_pos.y = clamp(rand * u_resolution.y,0.0,u_resolution.y);
      }
      if(offset_vel.y > u_resolution.y + radius * 2.0 ) {
        new_pos.y = new_pos.y - (u_resolution.y + radius * 4.0);
        float rand = random(vec2(gl_InstanceID,u_time));
        new_pos.x = clamp(rand * u_resolution.x,0.0,u_resolution.x);
      }
      if(offset_vel.y < 0.0 - (radius * 2.0)) {
        new_pos.y = new_pos.y + (u_resolution.y + radius * 4.0);
        float rand = random(vec2(gl_InstanceID,u_time));
        new_pos.x = clamp(rand * u_resolution.x,0.0,u_resolution.x);
      }
    } 
  } else if(additional_opts.y == 1.0 || additional_opts.y == 2.0){
    if(offset_vel.x < 0.0 + (radius * 2.0)) {
      new_pos.x = 0.0 + radius * 2.0;
      new_vel.x = additional_opts.y == 2.0 ? new_vel.x * -1.0 : 0.0;
    }
    if(offset_vel.y < 0.0 + (radius * 2.0)) {
      new_pos.y = 0.0 + radius * 2.0;
      new_vel.y = additional_opts.y == 2.0 ? new_vel.y * -1.0 : 0.0;;
    }
    if(offset_vel.x > u_resolution.x - radius * 2.0) {
      new_pos.x = u_resolution.x - radius * 2.0;
      new_vel.x = additional_opts.y == 2.0 ? new_vel.x * -1.0 : 0.0;;
    }
    if(offset_vel.y > u_resolution.y - radius * 2.0) {
      new_pos.y = u_resolution.y - radius * 2.0;
      new_vel.y = additional_opts.y == 2.0 ? new_vel.y * -1.0 : 0.0;;
    }
  }

// ---------------------- DRAG ----------------------
    if (velMag > 0.02) {
      new_vel.x *= 0.985;
      new_vel.y *= 0.985;
    }

// ---------------------- PARTICLE DESTINATIONS ----------------------
    //if the particle is assigned a group get its current position to it's new one
    if(dest.z >= 0.0){
      int g_i = int(dest.z);
      int indx = g_i * 9;
      int action = group_actions[g_i];
      float group_rad = group_rads[g_i];
      if(action != -2){
        mat3 u_matrix = mat3(u_matrices[indx],u_matrices[indx + 1],u_matrices[indx + 2], u_matrices[indx + 3], u_matrices[indx + 4], u_matrices[indx + 5], u_matrices[indx + 6], u_matrices[indx + 7], u_matrices[indx + 8]);
        
        vec2 proj_dest = (u_matrix * vec3(dest.x,dest.y, 1)).xy;
        if(action == 0){
          vec2 toDest = vec2(proj_dest.x - offset_vel.x, proj_dest.y - offset_vel.y);
          toDest /= 200.1;
          new_vel.x = (new_vel.x + toDest.x * clamp(dt,0.0,2.0)) * 0.93;
          new_vel.y = (new_vel.y + toDest.y * clamp(dt,0.0,2.0)) * 0.93;

          vec4 to_color = vec4(dest_color - color) / 10.0;
          new_color = vec4(new_color + to_color);

          float to_rad = (group_rad - new_rad) / 10.0;
          new_rad = new_rad + to_rad;
          
          //moving destination
        }
        else if(action == 1) {
          new_pos.x = proj_dest.x;
          new_pos.y = proj_dest.y;
        }else if(action == 2){
          new_pos.x = proj_dest.x;
          new_pos.y = proj_dest.y;
          new_rad = group_rad;
        } else if(action == 3){
          new_rad = group_rad;
        }
      }
    } else {
      new_pos.y = new_pos.y + scroll.y * radius;
    }
// ---------------------- LIFETIME ----------------------
    if(new_lifetime > 0.999){
      new_lifetime = new_lifetime - 1.0;
    } else if(new_lifetime > -0.999){
      new_lifetime = 0.0;
      if(new_rad > 0.0){
        new_rad -= 1.0;
      } else {
        new_rad = 0.0;
      }
    }
    // if(new_lifetime > -0.999 && new_lifetime < 0.99999 && new_rad > -0.999 && new_rad < 0.22222){}
//---------------- CLIP SPACE ----------------
    vec2 zeroToOne = vec2(new_pos.x / u_resolution.x, new_pos.y / u_resolution.y);
    vec2 zeroToTwo = zeroToOne * 2.0;
    vec2 clipSpace = vec2(zeroToTwo.x - 1.0, zeroToTwo.y - 1.0);

// --------------- OUTPUTS ---------------
    gl_Position = vec4(clipSpace*vec2(1,-1), 0, 1) + vec4(vert_pos.x,vert_pos.y,0,0);
    v_color = vec4(new_color.x,new_color.y,new_color.z,new_color.w);
    //make sure to not return a negative here or else it breaks on some devices
    gl_PointSize = max(new_rad,0.0) * dpi;

    //Transform feedbacks
    v_offset_vel = vec4(new_pos.x + new_vel.x * dt,new_pos.y + new_vel.y * dt,new_vel.x,new_vel.y);
    v_p_color = vec4(new_color.x,new_color.y,new_color.z,new_color.w);
    v_radius = new_rad;
    v_lifetime = new_lifetime;

  }
    `),s=N(e,e.VERTEX_SHADER,l),a=`#version 300 es
  precision mediump float;
  // in vec2 v_texcoord;
  in vec4 v_color;
  // in float v_rad;
  out vec4 outColor;
  
  // float circle(in vec2 st, in float radius) {
  //   vec2 dist = st - vec2(0.5);
  //   return 1.0 - smoothstep(
  //      radius - (radius * 0.01),
  //      radius + (radius * 0.01),
  //      dot(dist, dist) * 4.0);
  // }
  
  // void main() {
  //   if (circle(v_texcoord, v_rad) < 0.5) {
  //     discard;
  //   }
  //   outColor = v_color;
  // }


  void main() {
    vec2 delta = gl_PointCoord - vec2(0.5,0.5);
    float lenSqr = abs(dot(delta,delta));
    float a = smoothstep(0.25,0.24,lenSqr);
      outColor = v_color * a;
    }
    `,n=N(e,e.FRAGMENT_SHADER,a);if(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),s&&n){var c,d,p,u;let o,l=(c=e,d=s,p=n,u=["v_offset_vel","v_p_color","v_radius","v_lifetime"],(o=c.createProgram())&&(c.attachShader(o,d),c.attachShader(o,p),u&&c.transformFeedbackVaryings(o,u,c.SEPARATE_ATTRIBS),c.linkProgram(o),c.getProgramParameter(o,c.LINK_STATUS))?o:(o&&console.warn("[particles] program link failed:",c.getProgramInfoLog(o)),c.deleteProgram(o),null));if(l){let o,s,a,n,c={},d={},p={},u=((s={}).verts={instances:(o=new Float32Array([0,-.01])).length/2,data:o},((e,t,r,i)=>{let o=new Float32Array(4*i);for(let e=0;e<4*i;e+=4)o[e]=Math.random()*t,o[e+1]=Math.random()*r,o[e+2]=.2*Math.random()-.1,o[e+3]=.2*Math.random()-.1;e.offset_vels={instances:i,data:o}})(s,r,i,t.particleCount),((e,t)=>{let r=new Float32Array(3*t);for(let e=0;e<3*t;e+=3)r[e]=0,r[e+1]=0,r[e+2]=-1;e.dest={instances:t,data:r}})(s,t.particleCount),((e,t)=>{let r=new Float32Array(4*t),i=new Float32Array(4*t);for(let e=0;e<4*t;e+=4)r[e]=0,r[e+1]=0,r[e+2]=0,r[e+3]=.9,i[e]=0,i[e+1]=0,i[e+2]=0,i[e+3]=.4;e.color={instances:t,data:r},e.dest_color={instances:t,data:i}})(s,t.particleCount),((e,t)=>{let r=new Float32Array(t);for(let e=0;e<t;e++)r[e]=e/4<1e3?2*Math.random()+1:0;e.radius={instances:t,data:r}})(s,t.particleCount),((e,t)=>{let r=new Float32Array(t);for(let e=0;e<t;e++)r[e]=-1;e.lifetime={instances:t,data:r}})(s,t.particleCount),s);for(let t=0;t<2;t++)L(e,c,`vao${t}`),B(e,d,u,c[`vao${t}`],`${t}`),$(e,p,d,c[`vao${t}`],`${t}`),e.bindVertexArray(null);let f=(a={},(n=(t,r,i)=>{let o=e.getUniformLocation(l,t);o?a[t]={loc:o,type:r,associatedProgram:"particles"}:console.error(`Could not find uniform location for ${t}`,o)})("mpc","4f"),n("md","4f"),n("md2","4f"),n("additional_opts","4f"),n("scroll","2f"),n("interaction_props","4f"),n("u_resolution","2f"),n("dt","f"),n("u_matrices","1fv"),n("group_actions","1iv"),n("group_rads","1fv"),n("u_time","1f"),n("dpi","1f"),a);return e.useProgram(l),{programs:{particles:{program:l}},buffers:d,vaos:c,tfbs:p,data:u,uniforms:f,currentVAO:0,lastRenderTime:performance.now()}}}return s&&e.deleteShader(s),n&&e.deleteShader(n),null})(x,particles.options,v,_)}catch(e){return ee(`WebGL setup failed: ${e}`)}return o?(particles.glDeps=o,particles.glReady=!0,s=p.getContext("2d",{willReadFrequently:!0}),particles.readerCE=p,particles.readerCE.width=Math.max(1,Math.round(particles.glSize.width*particles.dpi)),particles.readerCE.height=Math.max(1,Math.round(particles.glSize.height*particles.dpi)),particles.readerSize.width=p.width,particles.readerSize.height=p.height,s&&(particles.ctx=s),particles.addInputGroup=e=>{if(particles.ctx){let{inputs:t}=e;if(t.length>0&&(e=>{let t=!1;if(particles.ctx){particles.ctx.clearRect(0,0,particles.readerSize.width,particles.readerSize.height);for(let r=0;r<e.length;r++){let i=e[r];i?.text?(u(i,particles.ctx,particles.readerSize.width,particles.readerSize.height,particles.dpi),t=!0):i?.image&&(f(i,particles.ctx,particles.readerSize.width,particles.readerSize.height,particles.dpi),t=!0)}}return t})(t)){let t=((e,t,o,l,s=50,a=!1)=>{let n=[],c=null,d=null,p=null,u=null,f=null,m=null,h=0,g=0,y=0,x=0,v=0,_=0;for(var w=0;w<t;w+=Math.round(t/(s/100*t)))for(var b=0;b<o;b+=Math.round(o/(s/100*o))){let o=(w+b*t)*4,s=255===e[o]&&255===e[o+1]&&255===e[o+2]&&255===e[o+3]&&a;e[o+3]>150&&!s&&(h=e[o],g=e[o+1],y=e[o+2],x=e[o+3],v=w/l,_=b/l,n.push({pos:new i(v,_),color:new r({R:h,G:g,B:y,A:x}),assignedPxls:0}),p=Math.max(p??v,v),u=Math.max(u??_,_),f=Math.min(f??v,v),m=Math.min(m??_,_),c||d?c&&d&&(c+=v,d+=_):(c=v,d=_))}return{points:n,centerX:c/n.length,centerY:d/n.length,maxX:p,maxY:u,minX:f,minY:m}})(particles.ctx.getImageData(0,0,particles.readerSize.width,particles.readerSize.height).data,particles.readerSize.width,particles.readerSize.height,particles.dpi,Math.min(Math.max(e?.resPerc??particles.options.resolutionPercent,5),100),e?.removeWhite??!1);particles.ctx.clearRect(0,0,particles.readerSize.width,particles.readerSize.height),e.shufflePoints&&(t.points=function(e){let t=e.length,r;for(;0!==t;)r=Math.floor(Math.random()*t),t--,[e[t],e[r]]=[e[r],e[t]];return e}(t.points)),particles.addFromPoints(t,e)}}},a=(e,t,r)=>{if(particles.gl&&particles.glDeps){let i=((e,t)=>{let r=[],i=-1,o=-1;for(let l in e)if(t[e[l]]){let s=t[e[l]];-1===i?i=s.startIndx:o===s.startIndx||(r.push({startIndx:i,endIndx:o}),i=s.startIndx),o=s.endIndx}return r.push({startIndx:i,endIndx:o}),r})(e,particles.pGroups).filter(e=>e.startIndx>=0&&e.endIndx>e.startIndx),o=r??particles.options.lifetimeOffsetRng;for(let e in i){let r=i[e],l=new Float32Array(r.endIndx-r.startIndx).map(()=>t+(2*o*Math.random()-o));g({gl:particles.gl,deps:particles.glDeps,startIndx:r.startIndx,amountOfParticles:r.endIndx-r.startIndx},"lifetime",l,1)}for(let r in particles.gl.bindBuffer(particles.gl.ARRAY_BUFFER,null),e){let i=e[r];particles.pGroups[i]&&(particles.pGroups[i].lifetime=t+2*o)}}},particles.addFromPoints=(e,t)=>{if(particles.gl&&particles.glDeps&&particles.pGroups){let{points:r}=e,i=y("50%",(particles.glCE?.width??particles.glSize.width*particles.dpi)/particles.dpi),o=y("50%",(particles.glCE?.height??particles.glSize.height*particles.dpi)/particles.dpi),l=t?.allocatedParticles??1e3,s=t.group,a=particles.gl,n=particles.glDeps,c=((e,t,r,i,o)=>{let l=[],s=o.backgroundParticleCount,a=Object.keys(e).sort((t,r)=>e[Number(t)]?.startIndx>e[Number(r)]?.startIndx?1:-1);for(let t in a){let o=a[t],n=e[Number(o)];if(Number(o)===i){l=[{startIndx:n.startIndx,endIndx:n.endIndx}],s=r-1;break}l.push({startIndx:s,endIndx:n.startIndx}),s=n.endIndx}return(l.push({startIndx:s,endIndx:r-1}),0===(l=l.filter(e=>e.endIndx-e.startIndx!=0&&e.endIndx+1-e.startIndx>=t)).length)?null:{startIndx:l[0].startIndx,endIndx:l[0].startIndx+t-1}})(particles.pGroups,l,particles.options.particleCount,s,particles.options);if(c){let{startIndx:d}=c,p=r.length/l,u=e=>{let t=Math.floor(Math.random()*p+e);return Math.floor(t>=r.length?e:t)},f=new Float32Array(3*l),m=new Float32Array(4*l),h=new Float32Array(l).fill(-1),y=t.prtclDstRng??particles.options.prtclDstRng;for(let e=0;e<l;e++){let t=r[u(Math.floor(e*p))],l=3*e,a=4*e,n=Math.random()*y*2-y,c=Math.random()*y*2-y;f[l]=(t?.pos?.x??0)-i+n,f[l+1]=(t?.pos?.y??0)-o+c,f[l+2]=s,m[a]=(t?.color?.R??0)/255,m[a+1]=(t?.color?.G??0)/255,m[a+2]=(t?.color?.B??0)/255,m[a+3]=1}let x={gl:a,deps:n,startIndx:d,amountOfParticles:l},v={offsetX:(e.maxX+e.minX)/2-i,offsetY:(e.maxY+e.minY)/2-o,width:e.maxX-e.minX,height:e.maxY-e.minY};g(x,"dest",f,3),g(x,"dest_color",m,4),g(x,"lifetime",h,1),a.bindBuffer(a.ARRAY_BUFFER,null),particles.pGroups[s]={startIndx:d,endIndx:l+d,xPos:t.xPos??"50%",yPos:t.yPos??"50%",scaleX:t?.scaleX??"100%",scaleY:t?.scaleY??"100%",rot:(t?.rot??0)/180*3.14,action:t?.action,enabled:t?.enabled??!0,radius:t?.radius??6,hitbox:v,held:!1,dragging:!1,clickCallback:t?.clickCallback,clickUpCallback:t?.clickUpCallback,onDragStart:t?.onDragStart,onDragEnd:t?.onDragEnd,onDrag:t?.onDrag}}}},particles.deleteAllGroups=e=>{let t=Object.keys(particles.pGroups).map(Number);if(0!==t.length){if(e&&particles.gl&&particles.glDeps)return void a(t,0);if(particles.gl&&particles.glDeps){let e=particles.gl;for(let r of t){let t=particles.pGroups[r],i=t.endIndx-t.startIndx;if(i<=0)continue;let o=new Float32Array(3*i);for(let e=2;e<o.length;e+=3)o[e]=-1;let l={gl:e,deps:particles.glDeps,startIndx:t.startIndx,amountOfParticles:i};g(l,"dest",o,3),g(l,"lifetime",new Float32Array(i).fill(-1),1)}e.bindBuffer(e.ARRAY_BUFFER,null)}for(let e of t)delete particles.pGroups[e]}},particles.setGroupLifetime=a,particles.enableGroups=e=>{for(let t in e){let r=e[t];particles.pGroups[r]&&(particles.pGroups[r].enabled=!0)}},particles.disableGroups=e=>{for(let t in e){let r=e[t];particles.pGroups[r]&&(particles.pGroups[r].enabled=!1)}},particles.groupAction=(e,t)=>{particles.pGroups[t]&&(particles.pGroups[t].action=e)},particles.setDpi=h,particles.mouse=K(),particles.mouse.scrollPosY=window.scrollY,window.addEventListener("scroll",j),document.addEventListener("mousemove",U),document.addEventListener("mousedown",H),document.addEventListener("mouseup",W),document.addEventListener("touchmove",q),window.addEventListener("visibilitychange",Y),window.addEventListener("pagehide",G),"u">typeof ResizeObserver?(D.resizeObserver=new ResizeObserver(k),D.resizeObserver.observe(c),D.usingWindowResize=!1):(window.addEventListener("resize",k),D.usingWindowResize=!0),particles.loop=O,m(),particles.ready=!0,P("initialized",e),n&&(particles.enabled=!0,o.lastRenderTime=performance.now(),R()),!0):ee("The WebGL program/buffers could not be created.")},start:()=>{particles.enabled=!0,!particles.ready||D.rafId||(particles.glDeps&&(particles.glDeps.lastRenderTime=performance.now()),A(!0),O())},stop:z,destroy:Z,isSupported:J,setDpi:h,loadImageURL:async function(e,t){let r=t?`${e}?cacheBuster=${Date.now()}`:e;return new Promise((e,t)=>{let i=new Image;return i.crossOrigin="Anonymous",i.onload=()=>e(i),i.onerror=t,i.src=r,i})},loop:()=>console.error("Particles not initialized"),animFrameCBNum:0,enabled:!1,ready:!1,gl:null,glCE:null,glDeps:null,glReady:!1,glSize:{width:0,height:0},readerCE:null,ctx:null,readerSize:{width:0,height:0},pGroups:{},options:{...b},mouse:{...V},dpi:1,fps:0,lastDPIUpdate:Date.now()};if(globalThis.particles){let e=globalThis.particles;for(let[t,r]of Object.entries(et))t in e||(e[t]=r)}else globalThis.particles=et;let er=globalThis.particles;var ei=er;export{er as particles,ei as default};