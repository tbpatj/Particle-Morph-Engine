let e;let t=(e,t)=>Math.min(Math.max(~~(e+t/2*Math.random()-t/2)),255);var r=class{constructor({R:e=0,G:t=0,B:r=0,A:o=255}){this.R=e,this.G=t,this.B=r,this.A=o}toObject(){return{R:this.R,G:this.G,B:this.B,A:this.A}}toObjectWNoise(e){return{R:t(this.R,e),G:t(this.G,e),B:t(this.B,e),A:this.A}}toString(){return`rgba(${this.R},${this.G},${this.B},${this.A/255})`}interpolate(e,t){this.R=e.R+(this.R-e.R)*t,this.G=e.G+(this.G-e.G)*t,this.B=e.B+(this.B-e.B)*t,e.A!==this.A&&(this.A=e.A+(this.A-e.A)*t)}},o=class e{constructor(e,t){this.x=e,this.y=t}subScalar(t){return new e(this.x-t,this.y-t)}addScalar(t){return new e(this.x+t,this.y+t)}divScalar(t){return new e(this.x/t,this.y/t)}mulScalar(t){return new e(this.x*t,this.y*t)}selfSubScalar(e){return this.x-=e,this.y-=e,this}selfAddScalar(e){return this.x+=e,this.y+=e,this}selfDivScalar(e){return this.x/=e,this.y/=e,this}selfMulScalar(e){return this.x*=e,this.y*=e,this}sub(t){return new e(this.x-t.x,this.y-t.y)}add(t){return new e(this.x+t.x,this.y+t.y)}mul(t){return new e(this.x*t.x,this.y*t.y)}div(t){return new e(this.x/t.x,this.y/t.y)}selfSub(e){return this.x-=e.x,this.y-=e.y,this}selfAdd(e){return this.x+=e.x,this.y+=e.y,this}selfDiv(e){return this.x/=e.x,this.y/=e.y,this}selfMul(e){return this.x*=e.x,this.y*=e.y,this}};let i=(e,t,r)=>e?"number"==typeof e?e:(e.trim(),e.includes("px"))?parseFloat(e.split("px")[0])*r:e.includes("%")?parseFloat(e.split("%")[0])/100*(t?particles.glSize.height*r:particles.glSize.width*r):parseFloat(e):0,l=(e,t,r)=>{let o=a(e),i=o.find(e=>"calc"===e);return o=s(o=d(o).layer),i&&(o=c(o)),n(o,t,r??1)},s=e=>{for(let t=0;t<e.length;t++)"object"==typeof e[t]&&(e[t]=s(e[t])),("calc"===e[t]||"min"===e[t])&&("object"==typeof e[t+1]&&(e[t+1]=s(e[t+1])),e.length>2&&(e[t]=[e[t],e[t+1]],e=e.slice(0,t).concat([e[t]]).concat(e.slice(t+2,e.length))));return e},a=e=>e?e.trim().replace(/\s/g,"").split(/(-)|(\+)|(\/)|(\*)|(\()|(\))|(\,)/).filter(e=>void 0!==e&&""!==e):[],n=(e,t,r,o)=>{for(;e.length>2;)"object"==typeof e[0]&&(e[0]=n(e[0],t,r)),"object"==typeof e[2]&&(e[2]=n(e[2],t,r)),"+"===e[1]&&(e[0]=i(e[0],t,r)+i(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"-"===e[1]&&(e[0]=i(e[0],t,r)-i(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"/"===e[1]&&(e[0]=i(e[0],t,r)/i(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"*"===e[1]&&(e[0]=i(e[0],t,r)*i(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),","===e[1]&&("min"===o&&(e[0]=Math.min(i(e[0],t,r),i(e[2],t,r))),"max"===o&&(e[0]=Math.max(i(e[0],t,r),i(e[2],t,r))),e=[e[0]].concat(e.slice(3,e.length)));return 2===e.length&&("min"===e[0]?e[0]=n(e[1],t,r,"min"):"calc"===e[0]?e[0]=n(e[1],t,r):"max"===e[0]&&(e[0]=n(e[1],t,r,"max"))),1===e.length&&"string"==typeof e[0]&&(e[0]=i(e[0],t,r)),e[0]},c=e=>{for(let t=0;t<e.length;t++){for(;("*"===e[t]||"/"===e[t])&&e.length>3;){let r=e[t-1],o=e[t];"object"==typeof e[t+1]&&(e[t+1]=c(e[t+1]));let i=e[t+1];e=e.slice(0,Math.max(t-1,0)).concat([[r,o,i]]).concat(e.slice(t+2,e.length))}"object"==typeof e[t]&&(e[t]=c(e[t]))}return e},d=e=>{let t=0;for(let r=0;r<e.length;r++){if(")"===e[r])return{layer:e.slice(0,r),index:r+t};if("("===e[r]){let{layer:o,index:i}=d(e.slice(r+1,e.length));e=e.slice(0,r).concat([o]).concat(e.slice(r+i+2,e.length)),t+=i+1}}return{layer:e,index:e.length}},p=(e,t,r,o,i,s,a)=>{let{xOffset:n,yOffset:c}={xOffset:l(t?.xPos??"50%",!1,i)-(s??0),yOffset:l(t?.yPos??"50%",!0,i)-(a??0)};e.translate(n,c),t.rotDeg&&e.rotate(t.rotDeg*Math.PI/180)},u=(e,t,r,o,l)=>{t.save(),t.font=`${e?.fontWeight??"bold"} ${e?.fontSize?i(e?.fontSize,!1,l)+"px":`${70*l}px`} ${e?.font??"sans-serif"}`,t.textAlign=e?.align??"center",e.filter&&(t.filter=e.filter);if(e.color?.image){var s=e.color;if(s.image){let e=t.createPattern(s.image,s.repetition);e&&(t.fillStyle=e)}}else e?.color?.stops?e?.color?.r0!==void 0?t.fillStyle=((e,t)=>{let r=e.createRadialGradient(t.x0,t.y0,t.r0,t.x1,t.y1,t.r1);for(let e=0;e<t.stops.length;e++){let o=t.stops[e];r.addColorStop(o.offset,o.color)}return r})(t,e.color):e?.color?.startAngle!==void 0?t.fillStyle=((e,t)=>{let r=e.createConicGradient(t.startAngle,t.x,t.y);for(let e=0;e<t.stops.length;e++){let o=t.stops[e];r.addColorStop(o.offset,o.color)}return r})(t,e.color):t.fillStyle=((e,t)=>{let r=e.createLinearGradient(t.x0,t.y0,t.x1,t.y1);for(let e=0;e<t.stops.length;e++){let o=t.stops[e];r.addColorStop(o.offset,o.color)}return r})(t,e.color):"string"==typeof e.color?t.fillStyle=e.color:t.fillStyle=`rgba(${Math.round(255*Math.random())},${Math.round(255*Math.random())},${Math.round(255*Math.random())},${.25*Math.random()+.75})`;p(t,e,r,o,l),t.translate(e.fillOffset?.x??0,e.fillOffset?.y??0),t.fillText(e.text,-(e.fillOffset?.x??0),-(e.fillOffset?.y??0)),t.restore()},f=(e,t,r,o,i)=>{t.save();let{image:l,xPos:s,yPos:a,scaleX:n,scaleY:c}=e,d=l.height/l.width,u=(e?.width??200)*i,f=(e?.height??200)*i;d<1?(u*=n??1,f=f*d*(c??1)):(u=u/d*(n??1),f*=c??1);let m=u/2,h=f/2;e.filter&&(t.filter=e.filter),p(t,e,r,o,i,m,h),t.drawImage(l,0,0,u,f),t.restore()},m=()=>{let e=particles.glCE;if(!e)return;let t=e.clientWidth,r=e.clientHeight;t>0&&r>0&&(particles.glSize.width=t,particles.glSize.height=r);let o=particles.dpi,i=Math.max(1,Math.round(particles.glSize.width*o)),l=Math.max(1,Math.round(particles.glSize.height*o));e.width!==i&&(e.width=i),e.height!==l&&(e.height=l),particles.gl&&particles.gl.viewport(0,0,i,l),particles.readerCE&&(particles.readerCE.width=i,particles.readerCE.height=l,particles.readerSize.width=i,particles.readerSize.height=l)},h=e=>{particles.glCE&&e>0&&(e!==particles.dpi&&(particles.dpi=e,particles.lastDPIUpdate=Date.now()),m())},g=(e,t)=>{let r=[],o=-1,i=-1;for(let l in e)if(t[e[l]]){let s=t[e[l]];-1===o?o=s.startIndx:i===s.startIndx||(r.push({startIndx:o,endIndx:i}),o=s.startIndx),i=s.endIndx}return r.push({startIndx:o,endIndx:i}),r},y=(e,t,r,o)=>{let{gl:i,deps:l,startIndx:s,amountOfParticles:a}=e,n=Math.max(0,s);i.bindBuffer(i.ARRAY_BUFFER,l.buffers[`${t}0`].buffer),i.bufferSubData(i.ARRAY_BUFFER,4*o*n,r,0,a*o),i.bindBuffer(i.ARRAY_BUFFER,l.buffers[`${t}1`].buffer),i.bufferSubData(i.ARRAY_BUFFER,4*o*n,r,0,a*o)},x=(e,t)=>e.includes("%")?w(e,t??1):e.includes("px")?_(e):v(e),_=e=>{let t=Number(e?.split("px")?.[0]);return isNaN(t)?0:t},v=e=>{let t=Number(e);return isNaN(t)?0:t},w=(e,t)=>{let r=Number(e.split("%")?.[0]);return isNaN(r)?0:r/100*t},b=(e,t)=>{let r=Number(e.split("%")?.[0]);return isNaN(r)?{percent:0,number:0}:{percent:r,number:r/100*t}},S="#000000",M={resolutionPercent:50,particleCount:5e4,backgroundParticleCount:500,mapParticlesToClosestPoint:!1,prtclDstRng:.5,usePreciseMouseDetection:!0,mouseInteractionFieldDistance:1e4,mouseInteractionFieldIntensity:10,edgeInteractionType:"teleport",mouseInteractionType:"drag",mouseClickInteractionFieldDistance:1e4,mouseClickInteractionFieldIntensity:.003,mouseClickInteractionType:"orbit",edgeRestitution:.8,useParticleQueue:!0,particleScrollType:"scrollY",lifetimeOffsetRng:10,maxGroups:10,particleColor:S,particleColorVariance:0,particleOpacity:.9,particleSoftness:0,debug:!1,autoDegrade:!1,degradeFps:35,disableFps:30},P=(...e)=>{globalThis.particles?.options?.debug&&console.log("[particles]",...e)},A=(...e)=>{console.warn("[particles]",...e)},I=null,C=e=>{!I&&"u">typeof document&&(I=document.createElement("canvas").getContext("2d"));let t=I;if(!t)return[0,0,0,1];t.fillStyle="#000000",t.fillStyle=e;let r=String(t.fillStyle);if("u">typeof CSS&&CSS.supports&&!CSS.supports("color",e)&&A(`Could not parse particle color "${e}", using black.`),r.startsWith("#")){let e=parseInt(r.slice(1,7),16);return[(e>>16&255)/255,(e>>8&255)/255,(255&e)/255,1]}let o=r.match(/[\d.]+/g)?.map(Number)??[0,0,0,1];return[o[0]/255,o[1]/255,o[2]/255,o[3]??1]},D=e=>e<0?0:e>1?1:e,R=(e,t)=>{let r=t.particleColor??S,o=(Array.isArray(r)?r:[r]).filter(Boolean),i=(o.length?o:[S]).map(C),l=D(t.particleColorVariance??0),s=D(t.particleOpacity??.9),a=new Float32Array(4*e);for(let t=0;t<e;t++){let e=i[0];if(i.length>1){let t=Math.random()*(i.length-1),r=Math.min(Math.floor(t),i.length-2),o=t-r,l=i[r],s=i[r+1];e=[l[0]+(s[0]-l[0])*o,l[1]+(s[1]-l[1])*o,l[2]+(s[2]-l[2])*o,l[3]+(s[3]-l[3])*o]}let r=l?(2*Math.random()-1)*l:0,o=4*t;for(let t=0;t<3;t++)a[o+t]=D(r>=0?e[t]+(1-e[t])*r:e[t]*(1+r));a[o+3]=e[3]*s}return a},E={base:null},F=()=>{let e=particles.gl,t=particles.glDeps,r=E.base;if(!e||!t||!r)return;let o=r.length/4,i=new Uint8Array(o);for(let e of g(Object.keys(particles.pGroups).map(Number),particles.pGroups))for(let t=Math.max(0,e.startIndx);t<Math.min(o,e.endIndx);t++)i[t]=1;let l=(o,i)=>{for(let l of["dest_color0","dest_color1"])e.bindBuffer(e.ARRAY_BUFFER,t.buffers[l].buffer),e.bufferSubData(e.ARRAY_BUFFER,16*o,r,4*o,(i-o)*4)},s=-1;for(let e=0;e<=o;e++){let t=e<o&&!i[e];t&&s<0?s=e:!t&&s>=0&&(l(s,e),s=-1)}e.bindBuffer(e.ARRAY_BUFFER,null)},z={projection:function(e,t){return[2/e,0,0,0,-2/t,0,-1,1,1]},identity:function(){return[1,0,0,0,1,0,0,0,1]},translation:function(e,t){return[1,0,0,0,1,0,e,t,1]},rotation:function(e){var t=Math.cos(e),r=Math.sin(e);return[t,-r,0,r,t,0,0,0,1]},scaling:function(e,t){return[e,0,0,0,t,0,0,0,1]},multiplyVec3:function(e,t){let r=e[0],o=e[1],i=e[2],l=e[3],s=e[4],a=e[5],n=e[6],c=e[7],d=e[8],p={x:0,y:0,z:0};return p.x=r*t.x+l*t.y+n*t.z,p.y=o*t.x+s*t.y+c*t.z,p.z=i*t.x+a*t.y+d*t.z,p},multiply:function(e,t){let r=e[0],o=e[1],i=e[2],l=e[3],s=e[4],a=e[5],n=e[6],c=e[7],d=e[8],p=t[0],u=t[1],f=t[2],m=t[3],h=t[4],g=t[5],y=t[6],x=t[7],_=t[8];return[p*r+u*l+f*n,p*o+u*s+f*c,p*i+u*a+f*d,m*r+h*l+g*n,m*o+h*s+g*c,m*i+h*a+g*d,y*r+x*l+_*n,y*o+x*s+_*c,y*i+x*a+_*d]},translate:function(e,t,r){return z.multiply(e,z.translation(t,r))},rotate:function(e,t){return z.multiply(e,z.rotation(t))},scale:function(e,t,r){return z.multiply(e,z.scaling(t,r))}},T=(e,t,r,o,i,l)=>{let s=z.multiplyVec3(e,{x:o.x-i,y:o.y-l,z:1}),a=s.x-(r.hitbox?.offsetX+i),n=s.y-(r.hitbox?.offsetY+l);if(Math.abs(a)<(r.hitbox?.width??0)/2&&Math.abs(n)<(r.hitbox?.height??0)/2){r.lastMouseEvent=void 0;let e={coords:{x:a,y:n},group:{...r},mouse:structuredClone(o),groupKey:t};return o.leftClick?(r.held=!0,r?.clickCallback?.(e)):o.leftMouseUp&&(r.held=!1,r?.clickUpCallback?.(e)),r.lastMouseEvent=e,!0}return!1},O={container:null,resizeObserver:null,usingWindowResize:!1,rafId:0,cursorOverClickable:!1,fps:{frames:0,sampleStart:0,samples:0}},k=e=>{O.fps.frames=0,O.fps.sampleStart=0,e&&(O.fps.samples=0)},Y=(e,t,r,o,i,l)=>{let s=x(r,l),a=t,n=e;return i&&"shift"!==i?(n=s,("both"===o||"dest"===o||"bothIndividual"===o)&&(a=r)):(n+=s,("both"===o||"dest"===o||"bothIndividual"===o)&&(a=((e,t,r)=>{if(e.includes("%")){let{percent:o}=b(e,r);if(t.includes("%")){let{percent:e}=b(t,r);return`${o+e}%`}if(!t.includes("px"))return`${o}%`;{let e=_(t);return`${o+e/r*100}%`}}if(!e.includes("px"))return"0px";{let o=_(e);if(t.includes("%")){let e=w(t,r);return`${o+e}px`}if(!t.includes("px"))return`${o}px`;{let e=_(t);return`${o+e}px`}}})(t,r,l))),{returnVal:n,newGroupVal:a}},G=(e,t,r)=>{let o=x(e.xPos,t),i=x(e.yPos,r),l=e.rot,s=x(e.scaleX,1),a=x(e.scaleY,1),n=e.radius,c=0;if(e.action){let d=e.action;if("both"===d.type||"dest"===d.type||"point"===d.type){let{type:p,mode:u}=d;if(("both"===p||"point"===p)&&(c=1),d?.xPos){let{returnVal:r,newGroupVal:i}=Y(o,e.xPos,d.xPos,d.type,d.mode,t);e.xPos=i,o=r}if(d?.yPos){let{returnVal:t,newGroupVal:o}=Y(i,e.yPos,d.yPos,d.type,d.mode,r);e.yPos=o,i=t}if(d?.rot!==void 0&&d?.rot!==null&&(u&&"shift"!==u?l=d.rot/180*3.14:l+=d.rot/180*3.14,("both"===p||"dest"===p)&&(e.rot=l)),d?.scaleX){let{returnVal:t,newGroupVal:r}=Y(s,e.scaleX,d.scaleX,d.type,d.mode,1);e.scaleX=r,s=t}if(d?.scaleY){let{returnVal:t,newGroupVal:r}=Y(a,e.scaleY,d.scaleY,d.type,d.mode,1);e.scaleY=r,a=t}d?.radius&&("shift"!==d.mode&&d.mode?n=d.radius:n+=d.radius,("both"===d.type||"dest"===d.type)&&(e.radius=n),c=(d?.xPos||d?.yPos)&&("both"===d.type||"point"===d.type)?2:3)}else if("bothIndividual"===d.type){c=1;let n=o+0;if(d.pXPos){let{returnVal:r,newGroupVal:i}=Y(o,e.xPos,d.pXPos,d.type,d.pMode,t);o=r}if(d.dXPos){let{returnVal:r,newGroupVal:o}=Y(n,e.xPos,d.dXPos,d.type,d.dMode,t);e.xPos=o}let p=i+0;if(d.pYPos){let{returnVal:t,newGroupVal:o}=Y(i,e.yPos,d.pYPos,d.type,d.pMode,r);i=t}if(d.dYPos){let{returnVal:t,newGroupVal:o}=Y(p,e.yPos,d.dYPos,d.type,d.dMode,r);e.yPos=o}if(void 0!==d.dRot&&null!==d.dRot){let t=l;d.dMode&&"shift"!==d.dMode?t=d.dRot/180*3.14:t+=d.dRot/180*3.14,e.rot=t}void 0!==d.pRot&&null!==d.pRot&&(d.pMode&&"shift"!==d.pMode?l=d.pRot/180*3.14:l+=d.pRot/180*3.14);let u=s+0;if(d.pScaleX){let{returnVal:t,newGroupVal:r}=Y(s,e.scaleX,d.pScaleX,d.type,d.pMode,1);s=t}if(d.dScaleX){let{returnVal:t,newGroupVal:r}=Y(u,e.scaleX,d.dScaleX,d.type,d.dMode,1);e.scaleX=r}let f=a+0;if(d.pScaleY){let{returnVal:t,newGroupVal:r}=Y(a,e.scaleY,d.pScaleY,d.type,d.pMode,1);a=t}if(d.dScaleY){let{returnVal:t,newGroupVal:r}=Y(f,e.scaleY,d.dScaleY,d.type,d.dMode,1);e.scaleY=r}}}return e.action=void 0,{xPos:o,yPos:i,rot:l,scaleX:s,scaleY:a,uniformAction:c,radius:n}},B=()=>{!O.rafId&&"u">typeof requestAnimationFrame&&(O.rafId=requestAnimationFrame($),particles.animFrameCBNum=O.rafId)},N=()=>{O.rafId&&"u">typeof cancelAnimationFrame&&cancelAnimationFrame(O.rafId),O.rafId=0,particles.animFrameCBNum=0},$=()=>{O.rafId=0,V()},L=()=>{particles.enabled=!1,N(),k(!1)},V=()=>{var e,t;e=particles.mouse,new Date().getTime()-e.lastRecordedTime.getTime()>100&&(e={...e,dx:0,dy:0,mag:0,magSqr:0}),particles.gl&&particles.glDeps&&((e,t,r,o,i,l,s,a)=>{let{vaos:n,tfbs:c,currentVAO:d,programs:p,buffers:u,uniforms:f}=t,m=d+1>=Object.keys(n).length?0:d+1,h=t.vaos[`vao${d}`].vao,g=t.tfbs["tfb"+m].tfb,y=performance.now(),x=y-t.lastRenderTime;t.lastRenderTime=y,e.bindVertexArray(h),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,g),e.uniform4f(f.mpc.loc,o.x,o.y,o.dx,o.dy),e.uniform4f(f.md.loc,o.lastX,o.lastY,o.nDx,o.nDy),e.uniform4f(f.md2.loc,o.mag,o.magSqr,+!!o.leftMouseDown,0),e.uniform1f(f.u_time.loc,performance.now()),e.uniform1f(f.dpi.loc,a);let _=r.particleSoftness??0;e.uniform1f(f.u_softness.loc,_<0?0:_>1?1:_),e.uniform2f(f.scroll.loc,o.scrollDX,o.scrollDY/7);let v="push"===r.mouseClickInteractionType?0:"orbit"===r.mouseClickInteractionType?1:2,w="bounce"===r.edgeInteractionType?2:(r.edgeInteractionType,0);e.uniform4f(f.additional_opts.loc,v,w,0,0),e.uniform4f(f.interaction_props.loc,r.mouseInteractionFieldDistance,r.mouseInteractionFieldIntensity,r.mouseClickInteractionFieldDistance,r.mouseClickInteractionFieldIntensity),e.uniform2f(f.u_resolution.loc,i,l),e.uniform1f(f.dt.loc,x/10);let b=((e,t,r,o,i,l,s)=>{let{uniforms:a}=t,n=Object.keys(r),c=Array(9*l.maxGroups).fill(0),d=Array(l.maxGroups).fill(0),p=Array(l.maxGroups).fill(0),u=Array(l.maxGroups).fill(-1),f=0,m=!1;for(let e in n){if(particles.glDeps!==t)break;let a=n[e],h=r[a],{xPos:g,yPos:y,rot:x,scaleX:_,scaleY:v,uniformAction:w,radius:b}=G(h,o,i),S=z.translation(g,y),M=z.rotation(x),P=z.scaling(_,v),A=z.multiply(S,M);A=z.multiply(A,P);let I=9*Number(a);for(let e=0;e<9;e++)c[I+e]=A[e];if(d[Number(a)]=h.enabled?w:-2,f=Math.max(f,h.endIndx),p[Number(a)]=b,"number"==typeof h.softness&&(u[Number(a)]=Math.min(1,Math.max(0,h.softness))),h?.onDrag&&h.dragging&&h.onDrag({...h.lastMouseEvent,mouse:structuredClone(s),groupKey:e,group:{...h},coords:h?.lastMouseEvent?.coords??{x:0,y:0}}),h?.clickCallback||h?.clickUpCallback||h?.onDragStart||h?.onDragEnd){!s.leftMouseDown&&h.held&&(h.held=!1,h.dragging&&h?.onDragEnd&&h.onDragEnd({...h.lastMouseEvent,mouse:structuredClone(s),groupKey:e,group:{...h},coords:h?.lastMouseEvent?.coords??{x:0,y:0}}),h.dragging=!1,h.lastMouseEvent=void 0),h.held&&h?.lastMouseEvent&&!1===h.dragging&&(s.x-h.lastMouseEvent.mouse.x)**2+(s.y-h.lastMouseEvent.mouse.y)**2>10&&(h.dragging=!0,h?.onDragStart&&h.onDragStart({...h.lastMouseEvent,groupKey:e,group:{...h}}));let t=z.translation(g,y),r=z.rotation(-x),o=z.scaling(1/_,1/v),i=z.multiply(t,r);T(i=z.multiply(i,o),e,h,s,g,y)&&(m=!0)}w>=4&&w<=7&&(w>=6?h.lifetime=b+1.25*l.lifetimeOffsetRng:h.lifetime=(10*b-Math.floor(10*b))*1e7+1.25*l.lifetimeOffsetRng),h.lifetime&&h?.lifetime>0?h.lifetime-=1:void 0!==h.lifetime&&h.lifetime<=0&&delete r[a]}return particles.glDeps!==t?0:(m!==O.cursorOverClickable&&(O.cursorOverClickable=m,document.body.style.cursor=m?"pointer":""),e.uniform1fv(a.u_matrices.loc,c),e.uniform1iv(a.group_actions.loc,d),e.uniform1fv(a.group_rads.loc,p),e.uniform1fv(a.group_softness.loc,u),Math.max(f-l.backgroundParticleCount,0))})(e,t,s,i,l,r,o);particles.glDeps===t&&(e.beginTransformFeedback(e.POINTS),e.drawArraysInstanced(e.POINTS,0,1,r.backgroundParticleCount+b),e.endTransformFeedback(),e.bindVertexArray(null),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,null),t.currentVAO=d+1>=Object.keys(n).length?0:d+1)})(particles.gl,particles.glDeps,particles.options,particles.mouse,particles.glCE?.offsetWidth??particles.glSize.width,particles.glCE?.offsetHeight??particles.glSize.height,particles.pGroups,particles.dpi),particles.mouse.scrollDY=0,(t=particles.mouse).leftClick&&(t.leftClick=!1),t.leftMouseUp&&(t.leftMouseUp=!1),t.rightClick&&(t.rightClick=!1),t.rightMouseUp&&(t.rightMouseUp=!1),(()=>{let e=performance.now(),t=O.fps;if(!t.sampleStart){t.sampleStart=e,t.frames=0;return}t.frames++;let r=e-t.sampleStart;if(r<1e3)return;let o=1e3*t.frames/r;t.frames=0,t.sampleStart=e,t.samples++,particles.fps=o;let i=particles.options;if(i.onFps?.(o),!i.autoDegrade||t.samples<3||t.samples>12)return;let l=i.disableFps??30,s=i.degradeFps??35;if(o<l)particles.dpi>1?(P(`fps ${o.toFixed(1)} < ${l}, dropping dpi to 1`),h(1)):(P(`fps ${o.toFixed(1)} < ${l}, stopping`),L(),i.onAutoDisable?.());else if(o<s&&particles.dpi>1&&Date.now()-particles.lastDPIUpdate>1e3){let e=Math.max(1,particles.dpi-.25);P(`fps ${o.toFixed(1)} < ${s}, lowering dpi to ${e}`),h(e)}})(),particles.enabled&&B()},U=()=>{m()},X=()=>{"visible"===document.visibilityState?particles.enabled&&particles.glDeps&&(particles.glDeps.lastRenderTime=performance.now(),k(!1),B()):(N(),k(!1))},j=e=>{e.persisted||particles.destroy()},W=(e,t,r,o,i)=>{let l=0,s=(s,a,n,c)=>{let d=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,r[s].data,n),e.vertexAttribPointer(l,a,e.FLOAT,!1,0,0),e.enableVertexAttribArray(l),c&&e.vertexAttribDivisor(l,c),d&&(t[s+i]={buffer:d,numComponents:a,attribLoc:l,divisor:c,drawType:n,type:"Float32Array",associatedProgram:"particles",associatedVAO:o.name},o.buffers.push(s+i)),l++};s("verts",2,e.STATIC_DRAW),s("offset_vels",4,e.DYNAMIC_COPY,1),s("dest",3,e.DYNAMIC_COPY,1),s("color",4,e.DYNAMIC_COPY,1),s("dest_color",4,e.DYNAMIC_COPY,1),s("radius",1,e.DYNAMIC_COPY,1),s("lifetime",1,e.DYNAMIC_COPY,1),e.bindBuffer(e.ARRAY_BUFFER,null)},H=(e,t,r)=>{let o=e.createShader(t);return o&&(e.shaderSource(o,r),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(o&&console.warn("[particles] shader compile failed:",e.getShaderInfoLog(o)),e.deleteShader(o),null)},K=(e,t,r,o,i)=>{let l=e.createTransformFeedback(),s=0,a=t=>{e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,s,r[t].buffer),s++};e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,l),a("offset_vels"+i),a("color"+i),a("radius"+i),a("lifetime"+i),l&&(t["tfb"+i]={tfb:l,associatedProgram:"particles",associatedVAO:o.name},o.tfbs.push("tfb"+i))},q=(e,t,r,o=!0)=>{let i=e.createVertexArray();i&&(t[r]={vao:i,associatedProgram:"particles",tfbs:[],buffers:[],name:r}),o&&e.bindVertexArray(i)},Q={x:0,y:0,lastX:0,lastY:0,dx:0,dy:0,magSqr:0,mag:0,nDx:0,nDy:0,scrollDX:0,scrollDY:0,scrollPosY:0,leftMouseDown:!1,leftClick:!1,rightMouseDown:!1,rightClick:!1,lastRecordedTime:new Date,tx:0,ty:0},J=(e,t)=>{let r=0,o=0,i=new Date;i.getTime()-particles.mouse.lastRecordedTime.getTime()<100&&(r=e-particles.mouse.x,o=t-particles.mouse.y);let l=particles.mouse.x,s=particles.mouse.y,a=r*r+o*o,n=Math.sqrt(a),c=0===n?n:r/n,d=0===n?n:o/n;particles.mouse={...particles.mouse,x:e,y:t,lastX:l,lastY:s,dx:r,dy:o,magSqr:a,mag:n,nDx:c,nDy:d,lastRecordedTime:i}},Z=e=>{if(particles.glCE){let t=particles.glCE.getBoundingClientRect();J(e.clientX-t.left,e.clientY-t.top)}},ee=e=>{particles.mouse.scrollDY=particles.mouse.scrollPosY-window.scrollY,particles.mouse.scrollPosY=window.scrollY},et=e=>{0===e.button?particles.mouse={...particles.mouse,leftMouseDown:!1,leftMouseUp:!0}:2===e.button&&(particles.mouse={...particles.mouse,rightMouseDown:!1,rightMouseUp:!0})},er=e=>{0===e.button?particles.mouse={...particles.mouse,leftMouseDown:!0,leftClick:!0}:2===e.button&&(particles.mouse={...particles.mouse,rightMouseDown:!0,rightClick:!0})},eo=e=>{J(e.touches[0].clientX,e.touches[0].clientY)},ei=()=>({...Q,lastRecordedTime:new Date}),el=()=>"u">typeof window&&"u">typeof document,es=()=>{if(!el())return!1;if(void 0!==e)return e;let t=!1;try{let e=document.createElement("canvas"),r=e.getContext("webgl2");r&&(t="function"==typeof r.createTransformFeedback&&"function"==typeof r.createVertexArray,r.getExtension("WEBGL_lose_context")?.loseContext()),e.width=0,e.height=0}catch{t=!1}return t&&(e=!0),t},ea=()=>{N(),particles.enabled=!1,particles.ready=!1,particles.glReady=!1,"u">typeof document&&(document.removeEventListener("mousemove",Z),document.removeEventListener("mousedown",er),document.removeEventListener("mouseup",et),window.removeEventListener("scroll",ee),document.removeEventListener("touchmove",eo)),"u">typeof window&&(O.resizeObserver?.disconnect(),O.resizeObserver=null,window.removeEventListener("resize",U),O.usingWindowResize=!1,window.removeEventListener("visibilitychange",X),window.removeEventListener("pagehide",j));let e=particles.gl;e&&(particles.glDeps&&((e,t)=>{for(let r in e.isContextLost()||(e.clear(e.DEPTH_BUFFER_BIT|e.COLOR_BUFFER_BIT),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,null),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindBuffer(e.TRANSFORM_FEEDBACK_BUFFER,null),e.useProgram(null)),t.tfbs)e.deleteTransformFeedback(t.tfbs[r].tfb);for(let r in t.vaos)e.deleteVertexArray(t.vaos[r].vao);for(let r in t.buffers)e.deleteBuffer(t.buffers[r].buffer);for(let r in t.programs){let o=t.programs[r].program;for(let t of e.getAttachedShaders(o)??[])e.detachShader(o,t),e.deleteShader(t);e.deleteProgram(o)}for(let e of["tfbs","vaos","buffers","programs","data","uniforms"]){let r=t[e];for(let e in r)delete r[e]}})(e,particles.glDeps),e.isContextLost()||e.getExtension("WEBGL_lose_context")?.loseContext()),particles.glCE?.remove(),particles.readerCE?.remove(),O.cursorOverClickable&&"u">typeof document&&(document.body.style.cursor=""),particles.gl=null,particles.glDeps=null,particles.glCE=null,particles.readerCE=null,particles.ctx=null,particles.readerSize={width:0,height:0},particles.pGroups={},particles.mouse=ei(),particles.options={...M},particles.fps=0,E.base=null,O.container=null,O.cursorOverClickable=!1,k(!0),P("destroyed")},en=e=>(A(e),ea(),!1),ec={deleteAllGroups:e=>console.error("Particles not initialized"),setGroupLifetime:(e,t,r)=>console.error("Particles not initialized"),addFromPoints:(e,t)=>console.error("Particles not initialized"),enableGroups:e=>console.error("Particles not initialized"),addInputGroup:e=>console.error("Particles not initialized"),disableGroups:e=>console.error("Particles not initialized"),groupAction:(e,t)=>console.error("Particles not initialized"),init:(e,t)=>{let i,l,s,a;if(!el())return A("init called outside the browser, skipping."),!1;let n=particles.enabled&&!particles.ready;(particles.ready||particles.glCE||particles.readerCE)&&ea();let c=document.getElementById(e);if(null===c)return A(`The particle container element with id: ${e} was not found.`),particles.enabled=!1,!1;if(!es())return A("WebGL2 is not supported in this browser."),particles.enabled=!1,!1;particles.options={...particles.options,...t},particles.dpi="u"<typeof window?1:window.innerWidth<1e3&&window.devicePixelRatio||1,particles.lastDPIUpdate=Date.now(),O.container=c;let d=document.createElement("canvas");d.style.display="block",d.style.width="100%",d.style.height="100%",d.style.contain="size",c.appendChild(d);let p=document.createElement("canvas");p.style.width="0px",p.style.height="0px",p.style.display="block",c.appendChild(p),particles.glCE=d,particles.readerCE=p;let _=((l=d.getContext("webgl2"))&&l.viewport(0,0,l.canvas.width,l.canvas.height),l);if(!_)return en("A WebGL2 context could not be created for the particle canvas.");particles.gl=_,particles.glSize={width:d.clientWidth||c.clientWidth||window.innerWidth,height:d.clientHeight||c.clientHeight||window.innerHeight},d.clientWidth&&d.clientHeight||A(`The particle container #${e} has no width or height, the particles will not be visible until it has a size (e.g. height: 100vh).`);let v=Math.max(1,Math.round(particles.glSize.width*particles.dpi)),w=Math.max(1,Math.round(particles.glSize.height*particles.dpi));d.width=v,d.height=w,_.viewport(0,0,v,w);try{i=((e,t,r,o)=>{let i,l=(t.lifetimeOffsetRng,i=t.maxGroups,`#version 300 es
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
  uniform float u_matrices[${9*i}];
  uniform int group_actions[${i}];
  uniform float group_rads[${i}];
  uniform float group_softness[${i}]; // -1 = use u_softness
  uniform float u_softness;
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
  out float v_softness;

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
      //particles without a group ease back to their base color
      new_color = new_color + (dest_color - new_color) / 30.0;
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
    float softness = u_softness;
    if(dest.z >= 0.0){
      float g_soft = group_softness[int(dest.z)];
      if(g_soft >= 0.0) softness = g_soft;
    }
    v_softness = softness;
    //make sure to not return a negative here or else it breaks on some devices
    gl_PointSize = max(new_rad,0.0) * dpi;

    //Transform feedbacks
    v_offset_vel = vec4(new_pos.x + new_vel.x * dt,new_pos.y + new_vel.y * dt,new_vel.x,new_vel.y);
    v_p_color = vec4(new_color.x,new_color.y,new_color.z,new_color.w);
    v_radius = new_rad;
    v_lifetime = new_lifetime;

  }
    `),s=H(e,e.VERTEX_SHADER,l),a=`#version 300 es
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


  // 0 = crisp edge, 1 = fades from the center all the way to the edge
  // (the group's softness, or the global one, picked in the vertex shader)
  in float v_softness;

  void main() {
    // 0 at the center of the point, 1 at its edge
    float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
    float inner = clamp(1.0 - v_softness, 0.0, 0.98);
    float a = 1.0 - smoothstep(inner, 1.0, d);
    // the blend func expects premultiplied alpha
    outColor = vec4(v_color.rgb * v_color.a, v_color.a) * a;
  }
    `,n=H(e,e.FRAGMENT_SHADER,a);if(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),s&&n){var c,d,p,u,f,m;let i,l=(c=e,d=s,p=n,u=["v_offset_vel","v_p_color","v_radius","v_lifetime"],(i=c.createProgram())&&(c.attachShader(i,d),c.attachShader(i,p),u&&c.transformFeedbackVaryings(i,u,c.SEPARATE_ATTRIBS),c.linkProgram(i),c.getProgramParameter(i,c.LINK_STATUS))?i:(i&&console.warn("[particles] program link failed:",c.getProgramInfoLog(i)),c.deleteProgram(i),null));if(l){let i,s,a,n,c,d,p={},u={},h={},g=((n={}).verts={instances:(i=new Float32Array([0,-.01])).length/2,data:i},((e,t,r,o)=>{let i=new Float32Array(4*o);for(let e=0;e<4*o;e+=4)i[e]=Math.random()*t,i[e+1]=Math.random()*r,i[e+2]=.2*Math.random()-.1,i[e+3]=.2*Math.random()-.1;e.offset_vels={instances:o,data:i}})(n,r,o,t.particleCount),((e,t)=>{let r=new Float32Array(3*t);for(let e=0;e<3*t;e+=3)r[e]=0,r[e+1]=0,r[e+2]=-1;e.dest={instances:t,data:r}})(n,t.particleCount),f=n,s=(m=t).particleCount,E.base=a=R(s,m),f.color={instances:s,data:new Float32Array(a)},f.dest_color={instances:s,data:new Float32Array(a)},((e,t)=>{let r=new Float32Array(t);for(let e=0;e<t;e++)r[e]=e/4<1e3?2*Math.random()+1:0;e.radius={instances:t,data:r}})(n,t.particleCount),((e,t)=>{let r=new Float32Array(t);for(let e=0;e<t;e++)r[e]=-1;e.lifetime={instances:t,data:r}})(n,t.particleCount),n);for(let t=0;t<2;t++)q(e,p,`vao${t}`),W(e,u,g,p[`vao${t}`],`${t}`),K(e,h,u,p[`vao${t}`],`${t}`),e.bindVertexArray(null);let y=(c={},(d=(t,r,o)=>{let i=e.getUniformLocation(l,t);i?c[t]={loc:i,type:r,associatedProgram:"particles"}:console.error(`Could not find uniform location for ${t}`,i)})("mpc","4f"),d("md","4f"),d("md2","4f"),d("additional_opts","4f"),d("scroll","2f"),d("interaction_props","4f"),d("u_resolution","2f"),d("dt","f"),d("u_matrices","1fv"),d("group_actions","1iv"),d("group_rads","1fv"),d("group_softness","1fv"),d("u_time","1f"),d("dpi","1f"),d("u_softness","1f"),c);return e.useProgram(l),{programs:{particles:{program:l}},buffers:u,vaos:p,tfbs:h,data:g,uniforms:y,currentVAO:0,lastRenderTime:performance.now()}}}return s&&e.deleteShader(s),n&&e.deleteShader(n),null})(_,particles.options,v,w)}catch(e){return en(`WebGL setup failed: ${e}`)}return i?(particles.glDeps=i,particles.glReady=!0,s=p.getContext("2d",{willReadFrequently:!0}),particles.readerCE=p,particles.readerCE.width=Math.max(1,Math.round(particles.glSize.width*particles.dpi)),particles.readerCE.height=Math.max(1,Math.round(particles.glSize.height*particles.dpi)),particles.readerSize.width=p.width,particles.readerSize.height=p.height,s&&(particles.ctx=s),particles.addInputGroup=e=>{if(particles.ctx){let{inputs:t}=e;if(t.length>0&&(e=>{let t=!1;if(particles.ctx){particles.ctx.clearRect(0,0,particles.readerSize.width,particles.readerSize.height);for(let r=0;r<e.length;r++){let o=e[r];o?.text?(u(o,particles.ctx,particles.readerSize.width,particles.readerSize.height,particles.dpi),t=!0):o?.image&&(f(o,particles.ctx,particles.readerSize.width,particles.readerSize.height,particles.dpi),t=!0)}}return t})(t)){let t=((e,t,i,l,s=50,a=!1)=>{let n=[],c=null,d=null,p=null,u=null,f=null,m=null,h=0,g=0,y=0,x=0,_=0,v=0;for(var w=0;w<t;w+=Math.round(t/(s/100*t)))for(var b=0;b<i;b+=Math.round(i/(s/100*i))){let i=(w+b*t)*4,s=255===e[i]&&255===e[i+1]&&255===e[i+2]&&255===e[i+3]&&a;e[i+3]>150&&!s&&(h=e[i],g=e[i+1],y=e[i+2],x=e[i+3],_=w/l,v=b/l,n.push({pos:new o(_,v),color:new r({R:h,G:g,B:y,A:x}),assignedPxls:0}),p=Math.max(p??_,_),u=Math.max(u??v,v),f=Math.min(f??_,_),m=Math.min(m??v,v),c||d?c&&d&&(c+=_,d+=v):(c=_,d=v))}return{points:n,centerX:c/n.length,centerY:d/n.length,maxX:p,maxY:u,minX:f,minY:m}})(particles.ctx.getImageData(0,0,particles.readerSize.width,particles.readerSize.height).data,particles.readerSize.width,particles.readerSize.height,particles.dpi,Math.min(Math.max(e?.resPerc??particles.options.resolutionPercent,5),100),e?.removeWhite??!1);particles.ctx.clearRect(0,0,particles.readerSize.width,particles.readerSize.height),e.shufflePoints&&(t.points=function(e){let t=e.length,r;for(;0!==t;)r=Math.floor(Math.random()*t),t--,[e[t],e[r]]=[e[r],e[t]];return e}(t.points)),particles.addFromPoints(t,e)}}},a=(e,t,r)=>{if(particles.gl&&particles.glDeps){let o=g(e,particles.pGroups).filter(e=>e.startIndx>=0&&e.endIndx>e.startIndx),i=r??particles.options.lifetimeOffsetRng;for(let e in o){let r=o[e],l=new Float32Array(r.endIndx-r.startIndx).map(()=>t+(2*i*Math.random()-i));y({gl:particles.gl,deps:particles.glDeps,startIndx:r.startIndx,amountOfParticles:r.endIndx-r.startIndx},"lifetime",l,1)}for(let r in particles.gl.bindBuffer(particles.gl.ARRAY_BUFFER,null),e){let o=e[r];particles.pGroups[o]&&(particles.pGroups[o].lifetime=t+2*i)}}},particles.addFromPoints=(e,t)=>{if(particles.gl&&particles.glDeps&&particles.pGroups){let{points:r}=e,o=x("50%",(particles.glCE?.width??particles.glSize.width*particles.dpi)/particles.dpi),i=x("50%",(particles.glCE?.height??particles.glSize.height*particles.dpi)/particles.dpi),l=t?.allocatedParticles??1e3,s=t.group,a=particles.gl,n=particles.glDeps,c=((e,t,r,o,i)=>{let l=[],s=i.backgroundParticleCount,a=Object.keys(e).sort((t,r)=>e[Number(t)]?.startIndx>e[Number(r)]?.startIndx?1:-1);for(let t in a){let i=a[t],n=e[Number(i)];if(Number(i)===o){l=[{startIndx:n.startIndx,endIndx:n.endIndx}],s=r-1;break}l.push({startIndx:s,endIndx:n.startIndx}),s=n.endIndx}return(l.push({startIndx:s,endIndx:r-1}),0===(l=l.filter(e=>e.endIndx-e.startIndx!=0&&e.endIndx+1-e.startIndx>=t)).length)?null:{startIndx:l[0].startIndx,endIndx:l[0].startIndx+t-1}})(particles.pGroups,l,particles.options.particleCount,s,particles.options);if(c){let{startIndx:d}=c,p=r.length/l,u=e=>{let t=Math.floor(Math.random()*p+e);return Math.floor(t>=r.length?e:t)},f=new Float32Array(3*l),m=new Float32Array(4*l),h=new Float32Array(l).fill(-1),g=t.prtclDstRng??particles.options.prtclDstRng;for(let e=0;e<l;e++){let t=r[u(Math.floor(e*p))],l=3*e,a=4*e,n=Math.random()*g*2-g,c=Math.random()*g*2-g;f[l]=(t?.pos?.x??0)-o+n,f[l+1]=(t?.pos?.y??0)-i+c,f[l+2]=s,m[a]=(t?.color?.R??0)/255,m[a+1]=(t?.color?.G??0)/255,m[a+2]=(t?.color?.B??0)/255,m[a+3]=1}let x={gl:a,deps:n,startIndx:d,amountOfParticles:l},_={offsetX:(e.maxX+e.minX)/2-o,offsetY:(e.maxY+e.minY)/2-i,width:e.maxX-e.minX,height:e.maxY-e.minY};y(x,"dest",f,3),y(x,"dest_color",m,4),y(x,"lifetime",h,1),a.bindBuffer(a.ARRAY_BUFFER,null),particles.pGroups[s]={startIndx:d,endIndx:l+d,xPos:t.xPos??"50%",yPos:t.yPos??"50%",scaleX:t?.scaleX??"100%",scaleY:t?.scaleY??"100%",rot:(t?.rot??0)/180*3.14,action:t?.action,enabled:t?.enabled??!0,radius:t?.radius??6,softness:t?.softness,hitbox:_,held:!1,dragging:!1,clickCallback:t?.clickCallback,clickUpCallback:t?.clickUpCallback,onDragStart:t?.onDragStart,onDragEnd:t?.onDragEnd,onDrag:t?.onDrag}}}},particles.deleteAllGroups=e=>{let t=Object.keys(particles.pGroups).map(Number);if(0!==t.length){if(e&&particles.gl&&particles.glDeps)return void a(t,0);if(particles.gl&&particles.glDeps){let e=particles.gl;for(let r of t){let t=particles.pGroups[r],o=t.endIndx-t.startIndx;if(o<=0)continue;let i=new Float32Array(3*o);for(let e=2;e<i.length;e+=3)i[e]=-1;let l={gl:e,deps:particles.glDeps,startIndx:t.startIndx,amountOfParticles:o};y(l,"dest",i,3),y(l,"lifetime",new Float32Array(o).fill(-1),1)}e.bindBuffer(e.ARRAY_BUFFER,null)}for(let e of t)delete particles.pGroups[e];F()}},particles.setGroupLifetime=a,particles.enableGroups=e=>{for(let t in e){let r=e[t];particles.pGroups[r]&&(particles.pGroups[r].enabled=!0)}},particles.disableGroups=e=>{for(let t in e){let r=e[t];particles.pGroups[r]&&(particles.pGroups[r].enabled=!1)}},particles.groupAction=(e,t)=>{particles.pGroups[t]&&(particles.pGroups[t].action=e)},particles.setDpi=h,particles.mouse=ei(),particles.mouse.scrollPosY=window.scrollY,window.addEventListener("scroll",ee),document.addEventListener("mousemove",Z),document.addEventListener("mousedown",er),document.addEventListener("mouseup",et),document.addEventListener("touchmove",eo),window.addEventListener("visibilitychange",X),window.addEventListener("pagehide",j),"u">typeof ResizeObserver?(O.resizeObserver=new ResizeObserver(U),O.resizeObserver.observe(c),O.usingWindowResize=!1):(window.addEventListener("resize",U),O.usingWindowResize=!0),particles.loop=V,m(),particles.ready=!0,P("initialized",e),n&&(particles.enabled=!0,i.lastRenderTime=performance.now(),B()),!0):en("The WebGL program/buffers could not be created.")},start:()=>{particles.enabled=!0,!particles.ready||O.rafId||(particles.glDeps&&(particles.glDeps.lastRenderTime=performance.now()),k(!0),V())},stop:L,destroy:ea,isSupported:es,setDpi:h,setParticleColor:e=>{particles.options.particleColor=e,particles.glDeps&&E.base&&(E.base=R(E.base.length/4,particles.options),F())},loadImageURL:async function(e,t){let r=t?`${e}?cacheBuster=${Date.now()}`:e;return new Promise((e,t)=>{let o=new Image;return o.crossOrigin="Anonymous",o.onload=()=>e(o),o.onerror=t,o.src=r,o})},loop:()=>console.error("Particles not initialized"),animFrameCBNum:0,enabled:!1,ready:!1,gl:null,glCE:null,glDeps:null,glReady:!1,glSize:{width:0,height:0},readerCE:null,ctx:null,readerSize:{width:0,height:0},pGroups:{},options:{...M},mouse:{...Q},dpi:1,fps:0,lastDPIUpdate:Date.now()};if(globalThis.particles){let e=globalThis.particles;for(let[t,r]of Object.entries(ec))t in e||(e[t]=r)}else globalThis.particles=ec;let ed=globalThis.particles;var ep=ed;export{ed as particles,ep as default};