function $parcel$defineInteropFlag(e){Object.defineProperty(e,"__esModule",{value:!0,configurable:!0})}function $parcel$export(e,t,r,a){Object.defineProperty(e,t,{get:r,set:a,enumerable:!0,configurable:!0})}function $b59a55add28844ea$export$448332262467e042(e){let t=e.length,r;for(;0!==t;)r=Math.floor(Math.random()*t),t--,[e[t],e[r]]=[e[r],e[t]];return e}$parcel$defineInteropFlag(module.exports),$parcel$export(module.exports,"particles",()=>$21c822c13fb6c262$export$2096b54ada1e6fa4),$parcel$export(module.exports,"default",()=>$21c822c13fb6c262$export$2e2bcd8739ae039);const $d50051278a22a252$var$shfflClr=(e,t)=>Math.min(Math.max(~~(e+t/2*Math.random()-t/2)),255);class $d50051278a22a252$var$ColorRGB{constructor({R:e=0,G:t=0,B:r=0,A:a=255}){this.R=e,this.G=t,this.B=r,this.A=a}toObject(){return{R:this.R,G:this.G,B:this.B,A:this.A}}toObjectWNoise(e){return{R:$d50051278a22a252$var$shfflClr(this.R,e),G:$d50051278a22a252$var$shfflClr(this.G,e),B:$d50051278a22a252$var$shfflClr(this.B,e),A:this.A}}toString(){return`rgba(${this.R},${this.G},${this.B},${this.A/255})`}interpolate(e,t){this.R=e.R+(this.R-e.R)*t,this.G=e.G+(this.G-e.G)*t,this.B=e.B+(this.B-e.B)*t,e.A!==this.A&&(this.A=e.A+(this.A-e.A)*t)}}var $d50051278a22a252$export$2e2bcd8739ae039=$d50051278a22a252$var$ColorRGB;class $0c1a2c65a90c44c4$var$Vector2D{constructor(e,t){this.x=e,this.y=t}subScalar(e){return new $0c1a2c65a90c44c4$var$Vector2D(this.x-e,this.y-e)}addScalar(e){return new $0c1a2c65a90c44c4$var$Vector2D(this.x+e,this.y+e)}divScalar(e){return new $0c1a2c65a90c44c4$var$Vector2D(this.x/e,this.y/e)}mulScalar(e){return new $0c1a2c65a90c44c4$var$Vector2D(this.x*e,this.y*e)}selfSubScalar(e){return this.x-=e,this.y-=e,this}selfAddScalar(e){return this.x+=e,this.y+=e,this}selfDivScalar(e){return this.x/=e,this.y/=e,this}selfMulScalar(e){return this.x*=e,this.y*=e,this}sub(e){return new $0c1a2c65a90c44c4$var$Vector2D(this.x-e.x,this.y-e.y)}add(e){return new $0c1a2c65a90c44c4$var$Vector2D(this.x+e.x,this.y+e.y)}mul(e){return new $0c1a2c65a90c44c4$var$Vector2D(this.x*e.x,this.y*e.y)}div(e){return new $0c1a2c65a90c44c4$var$Vector2D(this.x/e.x,this.y/e.y)}selfSub(e){return this.x-=e.x,this.y-=e.y,this}selfAdd(e){return this.x+=e.x,this.y+=e.y,this}selfDiv(e){return this.x/=e.x,this.y/=e.y,this}selfMul(e){return this.x*=e.x,this.y*=e.y,this}}var $0c1a2c65a90c44c4$export$2e2bcd8739ae039=$0c1a2c65a90c44c4$var$Vector2D;const $1ef352144596ceb2$export$4ba62d411387299b=(e,t,r,a,o=50,i=!1)=>{let l=[],c=null,s=null,n=null,d=null,f=null,p=null,$=0,u=0,b=0,m=0,x=0,h=0;for(var g=0;g<t;g+=Math.round(t/(o/100*t)))for(var v=0;v<r;v+=Math.round(r/(o/100*r))){let r=(g+v*t)*4,o=255===e[r]&&255===e[r+1]&&255===e[r+2]&&255===e[r+3]&&i;e[r+3]>150&&!o&&($=e[r],u=e[r+1],b=e[r+2],m=e[r+3],x=g/a,h=v/a,l.push({pos:new $0c1a2c65a90c44c4$export$2e2bcd8739ae039(x,h),color:new $d50051278a22a252$export$2e2bcd8739ae039({R:$,G:u,B:b,A:m}),assignedPxls:0}),n=Math.max(n??x,x),d=Math.max(d??h,h),f=Math.min(f??x,x),p=Math.min(p??h,h),c||s?c&&s&&(c+=x,s+=h):(c=x,s=h))}return{points:l,centerX:c/l.length,centerY:s/l.length,maxX:n,maxY:d,minX:f,minY:p}},$04720fba8b958d12$export$247e7c31c0385b84=(e,t,r)=>e?"number"==typeof e?e:(e.trim(),e.includes("px"))?parseFloat(e.split("px")[0])*r:e.includes("%")?parseFloat(e.split("%")[0])/100*(t?particles.glSize.height*r:particles.glSize.width*r):parseFloat(e):0,$04720fba8b958d12$export$9e98694894af2b6c=(e,t,r)=>{let a=$04720fba8b958d12$export$ba2d6f449d78182f(e),o=a.find(e=>"calc"===e);return a=$04720fba8b958d12$export$6b9d25511386687c(a=$04720fba8b958d12$var$Parentheses(a).layer),o&&(console.log("seperating div"),a=$04720fba8b958d12$var$MulDivSeperation(a)),$04720fba8b958d12$var$RunCalcOnLayer(a,t,r??1)},$04720fba8b958d12$export$6b9d25511386687c=e=>{for(let t=0;t<e.length;t++)"object"==typeof e[t]&&(e[t]=$04720fba8b958d12$export$6b9d25511386687c(e[t])),("calc"===e[t]||"min"===e[t])&&("object"==typeof e[t+1]&&(e[t+1]=$04720fba8b958d12$export$6b9d25511386687c(e[t+1])),e.length>2&&(e[t]=[e[t],e[t+1]],e=e.slice(0,t).concat([e[t]]).concat(e.slice(t+2,e.length))));return e},$04720fba8b958d12$export$ba2d6f449d78182f=e=>e?e.trim().replace(/\s/g,"").split(/(-)|(\+)|(\/)|(\*)|(\()|(\))|(\,)/).filter(e=>void 0!==e&&""!==e):[],$04720fba8b958d12$var$RunCalcOnLayer=(e,t,r,a)=>{for(;e.length>2;)"object"==typeof e[0]&&(e[0]=$04720fba8b958d12$var$RunCalcOnLayer(e[0],t,r)),"object"==typeof e[2]&&(e[2]=$04720fba8b958d12$var$RunCalcOnLayer(e[2],t,r)),"+"===e[1]&&(e[0]=$04720fba8b958d12$export$247e7c31c0385b84(e[0],t,r)+$04720fba8b958d12$export$247e7c31c0385b84(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"-"===e[1]&&(e[0]=$04720fba8b958d12$export$247e7c31c0385b84(e[0],t,r)-$04720fba8b958d12$export$247e7c31c0385b84(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"/"===e[1]&&(e[0]=$04720fba8b958d12$export$247e7c31c0385b84(e[0],t,r)/$04720fba8b958d12$export$247e7c31c0385b84(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"*"===e[1]&&(e[0]=$04720fba8b958d12$export$247e7c31c0385b84(e[0],t,r)*$04720fba8b958d12$export$247e7c31c0385b84(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),","===e[1]&&("min"===a&&(e[0]=Math.min($04720fba8b958d12$export$247e7c31c0385b84(e[0],t,r),$04720fba8b958d12$export$247e7c31c0385b84(e[2],t,r))),"max"===a&&(e[0]=Math.max($04720fba8b958d12$export$247e7c31c0385b84(e[0],t,r),$04720fba8b958d12$export$247e7c31c0385b84(e[2],t,r))),e=[e[0]].concat(e.slice(3,e.length)));return 2===e.length&&("min"===e[0]?e[0]=$04720fba8b958d12$var$RunCalcOnLayer(e[1],t,r,"min"):"calc"===e[0]?e[0]=$04720fba8b958d12$var$RunCalcOnLayer(e[1],t,r):"max"===e[0]&&(e[0]=$04720fba8b958d12$var$RunCalcOnLayer(e[1],t,r,"max"))),1===e.length&&"string"==typeof e[0]&&(e[0]=$04720fba8b958d12$export$247e7c31c0385b84(e[0],t,r)),e[0]},$04720fba8b958d12$var$MulDivSeperation=e=>{for(let t=0;t<e.length;t++){for(;("*"===e[t]||"/"===e[t])&&e.length>3;){let r=e[t-1],a=e[t];"object"==typeof e[t+1]&&(e[t+1]=$04720fba8b958d12$var$MulDivSeperation(e[t+1]));let o=e[t+1];e=e.slice(0,Math.max(t-1,0)).concat([[r,a,o]]).concat(e.slice(t+2,e.length))}"object"==typeof e[t]&&(e[t]=$04720fba8b958d12$var$MulDivSeperation(e[t]))}return e},$04720fba8b958d12$var$Parentheses=e=>{let t=0;for(let r=0;r<e.length;r++){if(")"===e[r])return{layer:e.slice(0,r),index:r+t};if("("===e[r]){let{layer:a,index:o}=$04720fba8b958d12$var$Parentheses(e.slice(r+1,e.length));e=e.slice(0,r).concat([a]).concat(e.slice(r+o+2,e.length)),t+=o+1}}return{layer:e,index:e.length}},$31930f09b474766f$var$createLinearGradient=(e,t)=>{let r=e.createLinearGradient(t.x0,t.y0,t.x1,t.y1);for(let e=0;e<t.stops.length;e++){let a=t.stops[e];r.addColorStop(a.offset,a.color)}return r},$31930f09b474766f$var$createConicGradient=(e,t)=>{let r=e.createConicGradient(t.startAngle,t.x,t.y);for(let e=0;e<t.stops.length;e++){let a=t.stops[e];r.addColorStop(a.offset,a.color)}return r},$31930f09b474766f$var$createPattern=(e,t)=>{if(t.image){let r=e.createPattern(t.image,t.repetition);r&&(e.fillStyle=r)}},$31930f09b474766f$var$createRadialGradient=(e,t)=>{let r=e.createRadialGradient(t.x0,t.y0,t.r0,t.x1,t.y1,t.r1);for(let e=0;e<t.stops.length;e++){let a=t.stops[e];r.addColorStop(a.offset,a.color)}return r},$31930f09b474766f$var$getFillStyle=(e,t)=>{t.color?.image?$31930f09b474766f$var$createPattern(e,t.color):t?.color?.stops?t?.color?.r0!==void 0?e.fillStyle=$31930f09b474766f$var$createRadialGradient(e,t.color):t?.color?.startAngle!==void 0?e.fillStyle=$31930f09b474766f$var$createConicGradient(e,t.color):e.fillStyle=$31930f09b474766f$var$createLinearGradient(e,t.color):"string"==typeof t.color?e.fillStyle=t.color:e.fillStyle=`rgba(${Math.round(255*Math.random())},${Math.round(255*Math.random())},${Math.round(255*Math.random())},${.25*Math.random()+.75})`},$31930f09b474766f$var$getRenderPos=(e,t,r,a,o,i)=>({xOffset:$04720fba8b958d12$export$9e98694894af2b6c(e?.xPos??"50%",!1,a)-(o??0),yOffset:$04720fba8b958d12$export$9e98694894af2b6c(e?.yPos??"50%",!0,a)-(i??0)}),$31930f09b474766f$var$adjustRenderPosition=(e,t,r,a,o,i,l)=>{let{xOffset:c,yOffset:s}=$31930f09b474766f$var$getRenderPos(t,r,a,o,i,l);e.translate(c,s),t.rotDeg&&e.rotate(t.rotDeg*Math.PI/180)},$31930f09b474766f$export$9568c1ca27873c43=(e,t,r,a,o)=>{t.save(),t.font=`${e?.fontWeight??"bold"} ${e?.fontSize?$04720fba8b958d12$export$247e7c31c0385b84(e?.fontSize,!1,o)+"px":`${70*o}px`} ${e?.font??"sans-serif"}`,t.textAlign=e?.align??"center",e.filter&&(t.filter=e.filter),$31930f09b474766f$var$getFillStyle(t,e),$31930f09b474766f$var$adjustRenderPosition(t,e,r,a,o),t.translate(e.fillOffset?.x??0,e.fillOffset?.y??0),t.fillText(e.text,-(e.fillOffset?.x??0),-(e.fillOffset?.y??0)),t.restore()},$31930f09b474766f$export$cfd4ebe24ed1762d=(e,t,r,a,o)=>{t.save();let{image:i,xPos:l,yPos:c,scaleX:s,scaleY:n}=e,d=i.height/i.width,f=(e?.width??200)*o,p=(e?.height??200)*o;d<1?(f*=s??1,p=p*d*(n??1)):(f=f/d*(s??1),p*=n??1);let $=f/2,u=p/2;e.filter&&(t.filter=e.filter),$31930f09b474766f$var$adjustRenderPosition(t,e,r,a,o,$,u),t.drawImage(i,0,0,f,p),t.restore()},$5e2e23ab238a28c6$export$80c6a6d5389972de=e=>{let t=e.getContext("2d",{willReadFrequently:!0});return particles.readerCE=e,particles.readerCE.width=particles.glSize.width*particles.dpi,particles.readerCE.height=particles.glSize.height*particles.dpi,particles.readerSize.width=e.width,particles.readerSize.height=e.height,t&&(particles.ctx=t),console.log("adding canvas reader input group function"),particles.addInputGroup=e=>{if(particles.ctx){let{inputs:t}=e;if(t.length>0&&(e=>{let t=!1;if(particles.ctx){particles.ctx.clearRect(0,0,particles.readerSize.width,particles.readerSize.height);for(let r=0;r<e.length;r++){let a=e[r];a?.text?($31930f09b474766f$export$9568c1ca27873c43(a,particles.ctx,particles.readerSize.width,particles.readerSize.height,particles.dpi),t=!0):a?.image&&($31930f09b474766f$export$cfd4ebe24ed1762d(a,particles.ctx,particles.readerSize.width,particles.readerSize.height,particles.dpi),t=!0)}}return t})(t)){let t=$1ef352144596ceb2$export$4ba62d411387299b(particles.ctx.getImageData(0,0,particles.readerSize.width,particles.readerSize.height).data,particles.readerSize.width,particles.readerSize.height,particles.dpi,Math.min(Math.max(e?.resPerc??particles.options.resolutionPercent,5),100),e?.removeWhite??!1);particles.ctx.clearRect(0,0,particles.readerSize.width,particles.readerSize.height),e.shufflePoints&&(t.points=$b59a55add28844ea$export$448332262467e042(t.points)),particles.addFromPoints(t,e)}}},!0},$ee1f22f1e0309b0e$export$ae13f218d77f4aa5=()=>{particles.setDpi=e=>{if(!particles?.glCE)return;let t=particles.glCE.parentElement;t&&(particles.glSize.width=t.clientWidth,particles.glSize.height=t.clientHeight),particles.gl&&particles.glCE&&(particles.glCE.width=particles.glSize.width*e,particles.glCE.height=particles.glSize.height*e,particles.gl.viewport(0,0,particles.glSize.width*e,particles.glSize.height*e),e!==particles.dpi&&(particles.dpi=e,particles.lastDPIUpdate=new Date().getTime()))}},$df502a87c6294395$export$7d59a95b08a31ddb=(e,t,r,a,o)=>{let i=[],l=o.backgroundParticleCount,c=Object.keys(e).sort((t,r)=>e[Number(t)]?.startIndx>e[Number(r)]?.startIndx?1:-1);for(let t in c){let o=c[t],s=e[Number(o)];if(Number(o)===a){i=[{startIndx:s.startIndx,endIndx:s.endIndx}],l=r-1;break}i.push({startIndx:l,endIndx:s.startIndx}),l=s.endIndx}return(i.push({startIndx:l,endIndx:r-1}),0===(i=i.filter(e=>e.endIndx-e.startIndx!=0&&e.endIndx+1-e.startIndx>=t)).length)?null:{startIndx:i[0].startIndx,endIndx:i[0].startIndx+t-1}},$df502a87c6294395$export$5756766be247d04a=(e,t)=>{let r=[],a=-1,o=-1;for(let i in e)if(t[e[i]]){let l=t[e[i]];-1===a?a=l.startIndx:o===l.startIndx||(r.push({startIndx:a,endIndx:o}),a=l.startIndx),o=l.endIndx}return r.push({startIndx:a,endIndx:o}),r},$df502a87c6294395$export$b43e6018b4251d8=(e,t,r,a)=>{let{gl:o,deps:i,startIndx:l,amountOfParticles:c}=e,s=Math.max(0,l);o.bindBuffer(o.ARRAY_BUFFER,i.buffers[`${t}0`].buffer),o.bufferSubData(o.ARRAY_BUFFER,4*a*s,r,0,c*a),o.bindBuffer(o.ARRAY_BUFFER,i.buffers[`${t}1`].buffer),o.bufferSubData(o.ARRAY_BUFFER,4*a*s,r,0,c*a)},$679927ce65c00bc8$export$79681a703695403c=(e,t)=>e.includes("%")?$679927ce65c00bc8$export$3e0fb0d8b73ffa72(e,t??1):e.includes("px")?$679927ce65c00bc8$var$convertPx(e):$679927ce65c00bc8$var$stringToNum(e),$679927ce65c00bc8$var$convertPx=e=>{let t=Number(e?.split("px")?.[0]);return isNaN(t)?0:t},$679927ce65c00bc8$var$stringToNum=e=>{let t=Number(e);return isNaN(t)?0:t},$679927ce65c00bc8$export$3e0fb0d8b73ffa72=(e,t)=>{let r=Number(e.split("%")?.[0]);return isNaN(r)?0:r/100*t},$679927ce65c00bc8$export$34e7c61dc139093c=(e,t)=>{let r=Number(e.split("%")?.[0]);return isNaN(r)?{percent:0,number:0}:{percent:r,number:r/100*t}},$679927ce65c00bc8$export$7f975da9ac28e521=(e,t,r)=>{if(e.includes("%")){let{percent:a}=$679927ce65c00bc8$export$34e7c61dc139093c(e,r);if(t.includes("%")){let{percent:e}=$679927ce65c00bc8$export$34e7c61dc139093c(t,r);return`${a+e}%`}if(!t.includes("px"))return`${a}%`;{let e=$679927ce65c00bc8$var$convertPx(t);return`${a+e/r*100}%`}}if(!e.includes("px"))return"0px";{let a=$679927ce65c00bc8$var$convertPx(e);if(t.includes("%")){let e=$679927ce65c00bc8$export$3e0fb0d8b73ffa72(t,r);return`${a+e}px`}if(!t.includes("px"))return`${a}px`;{let e=$679927ce65c00bc8$var$convertPx(t);return`${a+e}px`}}},$679927ce65c00bc8$export$68a8a9dfa699b192=e=>{for(let t in e[0].xPos,e[0].yPos,e)e[t]},$878dd308ec4be6cb$export$98a5a3f45f7b7cf2=()=>{let e=(e,t,r)=>{if(particles.gl&&particles.glDeps){let a=$df502a87c6294395$export$5756766be247d04a(e,particles.pGroups),o=r??particles.options.lifetimeOffsetRng;for(let e in a){let r=a[e],i=new Float32Array(r.endIndx-r.startIndx).map(()=>t+(2*o*Math.random()-o));$df502a87c6294395$export$b43e6018b4251d8({gl:particles.gl,deps:particles.glDeps,startIndx:r.startIndx,amountOfParticles:r.endIndx-r.startIndx},"lifetime",i,1)}for(let r in particles.gl.bindBuffer(particles.gl.ARRAY_BUFFER,null),e){let a=e[r];particles.pGroups[a]&&(particles.pGroups[a].lifetime=t+2*o)}}};return particles.addFromPoints=(e,t)=>{if(particles.gl&&particles.glDeps&&particles.pGroups){let{points:r}=e,a=$679927ce65c00bc8$export$79681a703695403c("50%",(particles.glCE?.width??particles.glSize.width*particles.dpi)/particles.dpi),o=$679927ce65c00bc8$export$79681a703695403c("50%",(particles.glCE?.height??particles.glSize.height*particles.dpi)/particles.dpi),i=t?.allocatedParticles??1e3,l=t.group,c=particles.gl,s=particles.glDeps,n=$df502a87c6294395$export$7d59a95b08a31ddb(particles.pGroups,i,particles.options.particleCount,l,particles.options);if(n){let{startIndx:d}=n,f=r.length/i,p=e=>{let t=Math.floor(Math.random()*f+e);return Math.floor(t>=r.length?e:t)},$=new Float32Array(3*i),u=new Float32Array(4*i),b=new Float32Array(i).fill(-1),m=t.prtclDstRng??particles.options.prtclDstRng;for(let e=0;e<i;e++){let t=r[p(Math.floor(e*f))],i=3*e,c=4*e,s=Math.random()*m*2-m,n=Math.random()*m*2-m;$[i]=(t?.pos?.x??0)-a+s,$[i+1]=(t?.pos?.y??0)-o+n,$[i+2]=l,u[c]=(t?.color?.R??0)/255,u[c+1]=(t?.color?.G??0)/255,u[c+2]=(t?.color?.B??0)/255,u[c+3]=1}let x={gl:c,deps:s,startIndx:d,amountOfParticles:i},h={offsetX:(e.maxX+e.minX)/2-a,offsetY:(e.maxY+e.minY)/2-o,width:e.maxX-e.minX,height:e.maxY-e.minY};$df502a87c6294395$export$b43e6018b4251d8(x,"dest",$,3),$df502a87c6294395$export$b43e6018b4251d8(x,"dest_color",u,4),$df502a87c6294395$export$b43e6018b4251d8(x,"lifetime",b,1),c.bindBuffer(c.ARRAY_BUFFER,null),particles.pGroups[l]={startIndx:d,endIndx:i+d,xPos:t.xPos??"50%",yPos:t.yPos??"50%",scaleX:t?.scaleX??"100%",scaleY:t?.scaleY??"100%",rot:(t?.rot??0)/180*3.14,action:t?.action,enabled:t?.enabled??!0,radius:t?.radius??6,hitbox:h,held:!1,dragging:!1,clickCallback:t?.clickCallback,clickUpCallback:t?.clickUpCallback,onDragStart:t?.onDragStart,onDragEnd:t?.onDragEnd,onDrag:t?.onDrag}}}},particles.deleteAllGroups=t=>{t&&e(Array(particles.options.maxGroups).map((e,t)=>t),0)},particles.setGroupLifetime=e,particles.enableGroups=e=>{for(let t in e){let r=e[t];particles.pGroups[r]&&(particles.pGroups[r].enabled=!0)}},particles.disableGroups=e=>{for(let t in e){let r=e[t];particles.pGroups[r]&&(particles.pGroups[r].enabled=!1)}},particles.groupAction=(e,t)=>{particles.pGroups[t]&&(particles.pGroups[t].action=e)},!0},$3a2345a2214a9fa1$var$adjustSize=()=>{if(!particles.glCE)return;let e=particles.glCE.parentElement;e&&(particles.glSize.width=e.clientWidth,particles.glSize.height=e.clientHeight),particles.gl&&particles.glCE&&(particles.glCE.width=particles.glSize.width*particles.dpi,particles.glCE.height=particles.glSize.height*particles.dpi,particles.gl.viewport(0,0,particles.glSize.width*particles.dpi,particles.glSize.height*particles.dpi)),particles.ctx&&particles.readerCE&&(particles.readerCE.width=particles.glSize.width*particles.dpi,particles.readerCE.height=particles.glSize.height*particles.dpi,particles.readerSize.width=particles.readerCE.width,particles.readerSize.height=particles.readerCE.height)},$3a2345a2214a9fa1$var$handleWindowVisibility=e=>{particles.enabled&&("visible"===document.visibilityState?particles.glDeps&&(particles.glDeps.lastRenderTime=performance.now(),particles.loop()):cancelAnimationFrame(particles.animFrameCBNum))},$3a2345a2214a9fa1$export$67fe4b7c347780bf=()=>{window.addEventListener("visibilitychange",$3a2345a2214a9fa1$var$handleWindowVisibility),window.addEventListener("resize",$3a2345a2214a9fa1$var$adjustSize)},$3a2345a2214a9fa1$export$8b60ad1407aa78d4=()=>{window.removeEventListener("resize",$3a2345a2214a9fa1$var$adjustSize),window.removeEventListener("visibilitychange",$3a2345a2214a9fa1$var$handleWindowVisibility)},$93f1dd80dbd42d25$export$4436b5a83ca0ea9a=(e,t)=>{for(let r in e.clear(e.DEPTH_BUFFER_BIT),e.clear(e.DEPTH_BUFFER_BIT|e.COLOR_BUFFER_BIT),console.log(t),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,null),t.tfbs){let a=t.tfbs[r].tfb;e.deleteTransformFeedback(a)}for(let r in t.buffers){let a=t.buffers[r];e.bindBuffer(e.ARRAY_BUFFER,a.buffer),e.bufferData(e.ARRAY_BUFFER,1,a.drawType),e.deleteBuffer(a.buffer)}for(let r in e.bindVertexArray(null),t.vaos){let a=t.vaos[r];e.deleteVertexArray(a.vao)}for(let r in e.useProgram(null),t.programs){let a=t.vaos[r];e.deleteProgram(a)}for(let e in t.data)t.data[e],delete t.data[e]},$92d3848705f0f14a$export$d7038d569a79a421=e=>{let t=e.getContext("webgl2")||e.getContext("experimental-webgl");return t&&t.viewport(0,0,t.canvas.width,t.canvas.height),t},$0de748d15514238c$export$6a8b948c2f92957b=e=>`#version 300 es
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
    `,$79b4b5a2ee1c71a2$var$drag=.985,$79b4b5a2ee1c71a2$var$destDrag=.93,$79b4b5a2ee1c71a2$var$destIntensity=200.1,$79b4b5a2ee1c71a2$export$e053446e67b15e98=e=>{e.lifetimeOffsetRng;let t=e.maxGroups;return`#version 300 es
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
  uniform float u_matrices[${9*t}];
  uniform int group_actions[${t}];
  uniform float group_rads[${t}];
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
    `},$4b7e95331b3cb9eb$export$ec5db564352962b=(e,t,r,a,o)=>{let i=0,l=(l,c,s,n)=>{let d=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,r[l].data,s),e.vertexAttribPointer(i,c,e.FLOAT,!1,0,0),e.enableVertexAttribArray(i),n&&e.vertexAttribDivisor(i,n),d&&(t[l+o]={buffer:d,numComponents:c,attribLoc:i,divisor:n,drawType:s,type:"Float32Array",associatedProgram:"particles",associatedVAO:a.name},a.buffers.push(l+o)),i++};l("verts",2,e.STATIC_DRAW),l("offset_vels",4,e.DYNAMIC_COPY,1),l("dest",3,e.DYNAMIC_COPY,1),l("color",4,e.DYNAMIC_COPY,1),l("dest_color",4,e.DYNAMIC_COPY,1),l("radius",1,e.DYNAMIC_COPY,1),l("lifetime",1,e.DYNAMIC_COPY,1),e.bindBuffer(e.ARRAY_BUFFER,null)},$b3499ec3956232e4$export$719578037a5e3556=(e,t,r)=>{let a={};return $b3499ec3956232e4$var$createVertexData(a),$b3499ec3956232e4$var$createOffsetVelocities(a,e,t,r.particleCount),$b3499ec3956232e4$var$createDestData(a,r.particleCount),$b3499ec3956232e4$var$createColorDataWDest(a,r.particleCount),$b3499ec3956232e4$var$createRadiusData(a,r.particleCount),$b3499ec3956232e4$var$createLifetimeData(a,r.particleCount),a},$b3499ec3956232e4$var$createVertexData=e=>{let t=new Float32Array([0,-.01]);e.verts={instances:t.length/2,data:t}},$b3499ec3956232e4$var$createDestData=(e,t)=>{let r=new Float32Array(3*t);for(let e=0;e<3*t;e+=3)r[e]=0,r[e+1]=0,r[e+2]=-1;e.dest={instances:t,data:r}},$b3499ec3956232e4$var$createColorDataWDest=(e,t)=>{let r=new Float32Array(4*t),a=new Float32Array(4*t);for(let e=0;e<4*t;e+=4)r[e]=0,r[e+1]=0,r[e+2]=0,r[e+3]=.9,a[e]=0,a[e+1]=0,a[e+2]=0,a[e+3]=.4;e.color={instances:t,data:r},e.dest_color={instances:t,data:a}},$b3499ec3956232e4$var$createRadiusData=(e,t)=>{let r=new Float32Array(t);for(let e=0;e<t;e++)r[e]=e/4<1e3?2*Math.random()+1:0;e.radius={instances:t,data:r}},$b3499ec3956232e4$var$createLifetimeData=(e,t)=>{let r=new Float32Array(t);for(let e=0;e<t;e++)r[e]=-1;e.lifetime={instances:t,data:r}},$b3499ec3956232e4$var$createOffsetVelocities=(e,t,r,a)=>{let o=new Float32Array(4*a);for(let e=0;e<4*a;e+=4)o[e]=Math.random()*t,o[e+1]=Math.random()*r,o[e+2]=.2*Math.random()-.1,o[e+3]=.2*Math.random()-.1;e.offset_vels={instances:a,data:o}},$2bb276d86ac5ad31$export$327d24a04cd0dc17=(e,t,r,a)=>{let o=e.createProgram();return o&&(e.attachShader(o,t),e.attachShader(o,r),a&&e.transformFeedbackVaryings(o,a,e.SEPARATE_ATTRIBS),e.linkProgram(o),e.getProgramParameter(o,e.LINK_STATUS))?o:(o&&console.log(e.getProgramInfoLog(o)),e.deleteProgram(o),null)},$79f3c606baeb803b$export$1750aa77609e1fb=(e,t,r)=>{let a=e.createShader(t);return a&&(e.shaderSource(a,r),e.compileShader(a),e.getShaderParameter(a,e.COMPILE_STATUS))?a:(a&&console.log(e.getShaderInfoLog(a)),e.deleteShader(a),null)},$1eb2c88d3686f63c$export$6435946297662bf9=(e,t,r,a,o)=>{let i=e.createTransformFeedback(),l=0,c=t=>{e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,l,r[t].buffer),l++};e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,i),c("offset_vels"+o),c("color"+o),c("radius"+o),c("lifetime"+o),i&&(t["tfb"+o]={tfb:i,associatedProgram:"particles",associatedVAO:a.name},a.tfbs.push("tfb"+o))},$8d25364b9a93440f$export$15b5ce5fc6765dda=(e,t,r)=>{let a={},o=(r,o,i)=>{let l=e.getUniformLocation(t,r);l?a[r]={loc:l,type:o,associatedProgram:"particles"}:console.error(`Could not find uniform location for ${r}`,l)};return o("mpc","4f"),o("md","4f"),o("md2","4f"),o("additional_opts","4f"),o("scroll","2f"),o("interaction_props","4f"),o("u_resolution","2f"),o("dt","f"),o("u_matrices","1fv"),o("group_actions","1iv"),o("group_rads","1fv"),o("u_time","1f"),o("dpi","1f"),a},$1009002049ff4e76$export$4494167e2ac2e123=(e,t,r,a=!0)=>{let o=e.createVertexArray();o&&(t[r]={vao:o,associatedProgram:"particles",tfbs:[],buffers:[],name:r}),a&&e.bindVertexArray(o)},$1b8af3cbed4fa862$export$7be957360bb71a13=(e,t,r,a)=>{let o=$79b4b5a2ee1c71a2$export$e053446e67b15e98(t),i=$79f3c606baeb803b$export$1750aa77609e1fb(e,e.VERTEX_SHADER,o),l=$0de748d15514238c$export$6a8b948c2f92957b(t),c=$79f3c606baeb803b$export$1750aa77609e1fb(e,e.FRAGMENT_SHADER,l);if(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),i&&c){let o=$2bb276d86ac5ad31$export$327d24a04cd0dc17(e,i,c,["v_offset_vel","v_p_color","v_radius","v_lifetime"]);if(o){let i={},l={},c={},s=$b3499ec3956232e4$export$719578037a5e3556(r,a,t);for(let t=0;t<2;t++)$1009002049ff4e76$export$4494167e2ac2e123(e,i,`vao${t}`),$4b7e95331b3cb9eb$export$ec5db564352962b(e,l,s,i[`vao${t}`],`${t}`),$1eb2c88d3686f63c$export$6435946297662bf9(e,c,l,i[`vao${t}`],`${t}`),e.bindVertexArray(null);let n=$8d25364b9a93440f$export$15b5ce5fc6765dda(e,o,t);return e.useProgram(o),{programs:{particles:{program:o}},buffers:l,vaos:i,tfbs:c,data:s,uniforms:n,currentVAO:0,lastRenderTime:performance.now()}}}return null},$e6aaa008f1651dbe$export$bcc055cbeafc94cf=e=>{new Date().getTime()-e.lastRecordedTime.getTime()>100&&(e={...e,dx:0,dy:0,mag:0,magSqr:0})},$e6aaa008f1651dbe$export$31401a4d76061686=e=>{e.leftClick&&(e.leftClick=!1),e.leftMouseUp&&(e.leftMouseUp=!1),e.rightClick&&(e.rightClick=!1),e.rightMouseUp&&(e.rightMouseUp=!1)};let $0d33f9d3d2b8d861$var$m3={projection:function(e,t){return[2/e,0,0,0,-2/t,0,-1,1,1]},identity:function(){return[1,0,0,0,1,0,0,0,1]},translation:function(e,t){return[1,0,0,0,1,0,e,t,1]},rotation:function(e){var t=Math.cos(e),r=Math.sin(e);return[t,-r,0,r,t,0,0,0,1]},scaling:function(e,t){return[e,0,0,0,t,0,0,0,1]},multiplyVec3:function(e,t){let r=e[0],a=e[1],o=e[2],i=e[3],l=e[4],c=e[5],s=e[6],n=e[7],d=e[8],f={x:0,y:0,z:0};return f.x=r*t.x+i*t.y+s*t.z,f.y=a*t.x+l*t.y+n*t.z,f.z=o*t.x+c*t.y+d*t.z,f},multiply:function(e,t){let r=e[0],a=e[1],o=e[2],i=e[3],l=e[4],c=e[5],s=e[6],n=e[7],d=e[8],f=t[0],p=t[1],$=t[2],u=t[3],b=t[4],m=t[5],x=t[6],h=t[7],g=t[8];return[f*r+p*i+$*s,f*a+p*l+$*n,f*o+p*c+$*d,u*r+b*i+m*s,u*a+b*l+m*n,u*o+b*c+m*d,x*r+h*i+g*s,x*a+h*l+g*n,x*o+h*c+g*d]},translate:function(e,t,r){return $0d33f9d3d2b8d861$var$m3.multiply(e,$0d33f9d3d2b8d861$var$m3.translation(t,r))},rotate:function(e,t){return $0d33f9d3d2b8d861$var$m3.multiply(e,$0d33f9d3d2b8d861$var$m3.rotation(t))},scale:function(e,t,r){return $0d33f9d3d2b8d861$var$m3.multiply(e,$0d33f9d3d2b8d861$var$m3.scaling(t,r))}};var $0d33f9d3d2b8d861$export$2e2bcd8739ae039=$0d33f9d3d2b8d861$var$m3;const $191e60b31a9e9078$export$d8a83fc4206582ff=(e,t,r,a,o,i)=>{let l=$0d33f9d3d2b8d861$export$2e2bcd8739ae039.multiplyVec3(e,{x:a.x-o,y:a.y-i,z:1}),c=l.x-(r.hitbox?.offsetX+o),s=l.y-(r.hitbox?.offsetY+i);if(Math.abs(c)<(r.hitbox?.width??0)/2&&Math.abs(s)<(r.hitbox?.height??0)/2){r.lastMouseEvent=void 0;let e={coords:{x:c,y:s},group:{...r},mouse:structuredClone(a),groupKey:t};return a.leftClick?(r.held=!0,r?.clickCallback?.(e)):a.leftMouseUp&&(r.held=!1,r?.clickUpCallback?.(e)),r.lastMouseEvent=e,!0}return!1},$4febd7c4b236cf84$var$getNewAttribute=(e,t,r,a,o,i)=>{let l=$679927ce65c00bc8$export$79681a703695403c(r,i),c=t,s=e;return o&&"shift"!==o?(s=l,("both"===a||"dest"===a||"bothIndividual"===a)&&(c=r)):(s+=l,("both"===a||"dest"===a||"bothIndividual"===a)&&(c=$679927ce65c00bc8$export$7f975da9ac28e521(t,r,i))),{returnVal:s,newGroupVal:c}},$4febd7c4b236cf84$export$405d30a0f40971da=(e,t,r)=>{let a=$679927ce65c00bc8$export$79681a703695403c(e.xPos,t),o=$679927ce65c00bc8$export$79681a703695403c(e.yPos,r),i=e.rot,l=$679927ce65c00bc8$export$79681a703695403c(e.scaleX,1),c=$679927ce65c00bc8$export$79681a703695403c(e.scaleY,1),s=e.radius,n=0;if(e.action){let d=e.action;if("both"===d.type||"dest"===d.type||"point"===d.type){let{type:f,mode:p}=d;if(("both"===f||"point"===f)&&(n=1),d?.xPos){let{returnVal:r,newGroupVal:o}=$4febd7c4b236cf84$var$getNewAttribute(a,e.xPos,d.xPos,d.type,d.mode,t);e.xPos=o,a=r}if(d?.yPos){let{returnVal:t,newGroupVal:a}=$4febd7c4b236cf84$var$getNewAttribute(o,e.yPos,d.yPos,d.type,d.mode,r);e.yPos=a,o=t}if(d?.rot!==void 0&&d?.rot!==null&&(p&&"shift"!==p?i=d.rot/180*3.14:i+=d.rot/180*3.14,("both"===f||"dest"===f)&&(e.rot=i)),d?.scaleX){let{returnVal:t,newGroupVal:r}=$4febd7c4b236cf84$var$getNewAttribute(l,e.scaleX,d.scaleX,d.type,d.mode,1);e.scaleX=r,l=t}if(d?.scaleY){let{returnVal:t,newGroupVal:r}=$4febd7c4b236cf84$var$getNewAttribute(c,e.scaleY,d.scaleY,d.type,d.mode,1);e.scaleY=r,c=t}d?.radius&&("shift"!==d.mode&&d.mode?s=d.radius:s+=d.radius,("both"===d.type||"dest"===d.type)&&(e.radius=s),n=(d?.xPos||d?.yPos)&&("both"===d.type||"point"===d.type)?2:3)}else if("bothIndividual"===d.type){n=1;let s=a+0;if(d.pXPos){let{returnVal:r,newGroupVal:o}=$4febd7c4b236cf84$var$getNewAttribute(a,e.xPos,d.pXPos,d.type,d.pMode,t);a=r}if(d.dXPos){let{returnVal:r,newGroupVal:a}=$4febd7c4b236cf84$var$getNewAttribute(s,e.xPos,d.dXPos,d.type,d.dMode,t);e.xPos=a}let f=o+0;if(d.pYPos){let{returnVal:t,newGroupVal:a}=$4febd7c4b236cf84$var$getNewAttribute(o,e.yPos,d.pYPos,d.type,d.pMode,r);o=t}if(d.dYPos){let{returnVal:t,newGroupVal:a}=$4febd7c4b236cf84$var$getNewAttribute(f,e.yPos,d.dYPos,d.type,d.dMode,r);e.yPos=a}if(void 0!==d.dRot&&null!==d.dRot){let t=i;d.dMode&&"shift"!==d.dMode?t=d.dRot/180*3.14:t+=d.dRot/180*3.14,e.rot=t}void 0!==d.pRot&&null!==d.pRot&&(d.pMode&&"shift"!==d.pMode?i=d.pRot/180*3.14:i+=d.pRot/180*3.14);let p=l+0;if(d.pScaleX){let{returnVal:t,newGroupVal:r}=$4febd7c4b236cf84$var$getNewAttribute(l,e.scaleX,d.pScaleX,d.type,d.pMode,1);l=t}if(d.dScaleX){let{returnVal:t,newGroupVal:r}=$4febd7c4b236cf84$var$getNewAttribute(p,e.scaleX,d.dScaleX,d.type,d.dMode,1);e.scaleX=r}let $=c+0;if(d.pScaleY){let{returnVal:t,newGroupVal:r}=$4febd7c4b236cf84$var$getNewAttribute(c,e.scaleY,d.pScaleY,d.type,d.pMode,1);c=t}if(d.dScaleY){let{returnVal:t,newGroupVal:r}=$4febd7c4b236cf84$var$getNewAttribute($,e.scaleY,d.dScaleY,d.type,d.dMode,1);e.scaleY=r}}}return e.action=void 0,{xPos:a,yPos:o,rot:i,scaleX:l,scaleY:c,uniformAction:n,radius:s}},$b827aadf67be0092$export$bb02d42927c12121=(e,t,r,a,o,i,l)=>{let{uniforms:c}=t,s=Object.keys(r),n=Array(9*i.maxGroups).fill(0),d=Array(i.maxGroups).fill(0),f=Array(i.maxGroups).fill(0),p=0,$=!1;for(let e in s){let t=s[e],c=r[t],{xPos:u,yPos:b,rot:m,scaleX:x,scaleY:h,uniformAction:g,radius:v}=$4febd7c4b236cf84$export$405d30a0f40971da(c,a,o),y=$0d33f9d3d2b8d861$export$2e2bcd8739ae039.translation(u,b),_=$0d33f9d3d2b8d861$export$2e2bcd8739ae039.rotation(m),w=$0d33f9d3d2b8d861$export$2e2bcd8739ae039.scaling(x,h),P=$0d33f9d3d2b8d861$export$2e2bcd8739ae039.multiply(y,_);P=$0d33f9d3d2b8d861$export$2e2bcd8739ae039.multiply(P,w);let S=9*Number(t);for(let e=0;e<9;e++)n[S+e]=P[e];if(d[Number(t)]=c.enabled?g:-2,p=Math.max(p,c.endIndx),f[Number(t)]=v,c?.onDrag&&c.dragging&&c.onDrag({...c.lastMouseEvent,mouse:structuredClone(l),groupKey:e,group:{...c},coords:c?.lastMouseEvent?.coords??{x:0,y:0}}),c?.clickCallback||c?.clickUpCallback||c?.onDragStart||c?.onDragEnd){!l.leftMouseDown&&c.held&&(c.held=!1,c.dragging&&c?.onDragEnd&&c.onDragEnd({...c.lastMouseEvent,mouse:structuredClone(l),groupKey:e,group:{...c},coords:c?.lastMouseEvent?.coords??{x:0,y:0}}),c.dragging=!1,c.lastMouseEvent=void 0),c.held&&c?.lastMouseEvent&&!1===c.dragging&&(l.x-c.lastMouseEvent.mouse.x)**2+(l.y-c.lastMouseEvent.mouse.y)**2>10&&(c.dragging=!0,c?.onDragStart&&c.onDragStart({...c.lastMouseEvent,groupKey:e,group:{...c}}));let t=$0d33f9d3d2b8d861$export$2e2bcd8739ae039.translation(u,b),r=$0d33f9d3d2b8d861$export$2e2bcd8739ae039.rotation(-m),a=$0d33f9d3d2b8d861$export$2e2bcd8739ae039.scaling(1/x,1/h),o=$0d33f9d3d2b8d861$export$2e2bcd8739ae039.multiply(t,r);$191e60b31a9e9078$export$d8a83fc4206582ff(o=$0d33f9d3d2b8d861$export$2e2bcd8739ae039.multiply(o,a),e,c,l,u,b)&&($=!0)}g>=4&&g<=7&&(g>=6?c.lifetime=v+1.25*i.lifetimeOffsetRng:c.lifetime=(10*v-Math.floor(10*v))*1e7+1.25*i.lifetimeOffsetRng),c.lifetime&&c?.lifetime>0?c.lifetime-=1:void 0!==c.lifetime&&c.lifetime<=0&&delete r[t]}return $?document.body.style.cursor="pointer":document.body.style.cursor="default",e.uniform1fv(c.u_matrices.loc,n),e.uniform1iv(c.group_actions.loc,d),e.uniform1fv(c.group_rads.loc,f),Math.max(p-i.backgroundParticleCount,0)},$95af800542ab1ca8$export$2c7c73aa854b0614=(e,t,r,a,o,i,l,c)=>{let{vaos:s,tfbs:n,currentVAO:d,programs:f,buffers:p,uniforms:$}=t,u=d+1>=Object.keys(s).length?0:d+1,b=t.vaos[`vao${d}`].vao,m=t.tfbs["tfb"+u].tfb,x=performance.now(),h=x-t.lastRenderTime;t.lastRenderTime=x,e.bindVertexArray(b),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,m),e.uniform4f($.mpc.loc,a.x,a.y,a.dx,a.dy),e.uniform4f($.md.loc,a.lastX,a.lastY,a.nDx,a.nDy),e.uniform4f($.md2.loc,a.mag,a.magSqr,+!!a.leftMouseDown,0),e.uniform1f($.u_time.loc,performance.now()),e.uniform1f($.dpi.loc,c),e.uniform2f($.scroll.loc,a.scrollDX,a.scrollDY/7);let g="push"===r.mouseClickInteractionType?0:"orbit"===r.mouseClickInteractionType?1:2,v="bounce"===r.edgeInteractionType?2:(r.edgeInteractionType,0);e.uniform4f($.additional_opts.loc,g,v,0,0),e.uniform4f($.interaction_props.loc,r.mouseInteractionFieldDistance,r.mouseInteractionFieldIntensity,r.mouseClickInteractionFieldDistance,r.mouseClickInteractionFieldIntensity),e.uniform2f($.u_resolution.loc,o,i),e.uniform1f($.dt.loc,h/10);let y=$b827aadf67be0092$export$bb02d42927c12121(e,t,l,o,i,r,a);e.beginTransformFeedback(e.POINTS),e.drawArraysInstanced(e.POINTS,0,1,r.backgroundParticleCount+y),e.endTransformFeedback(),e.bindVertexArray(null),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,null),t.currentVAO=d+1>=Object.keys(s).length?0:d+1},$18d5e011fd950660$export$f9ef67375ddc185=()=>{$e6aaa008f1651dbe$export$bcc055cbeafc94cf(particles.mouse),new Date().getTime(),particles.gl&&particles.glDeps&&$95af800542ab1ca8$export$2c7c73aa854b0614(particles.gl,particles.glDeps,particles.options,particles.mouse,particles.glCE?.offsetWidth??particles.glSize.width,particles.glCE?.offsetHeight??particles.glSize.height,particles.pGroups,particles.dpi),particles.mouse.scrollDY=0,$e6aaa008f1651dbe$export$31401a4d76061686(particles.mouse),particles.enabled&&(particles.animFrameCBNum=requestAnimationFrame($18d5e011fd950660$export$f9ef67375ddc185))},$4751dec0c7d78e16$export$200c484eadc8a1a7=(e,t)=>{let r=0,a=0,o=new Date;o.getTime()-particles.mouse.lastRecordedTime.getTime()<100&&(r=e-particles.mouse.x,a=t-particles.mouse.y);let i=particles.mouse.x,l=particles.mouse.y,c=r*r+a*a,s=Math.sqrt(c),n=0===s?s:r/s,d=0===s?s:a/s;particles.mouse={...particles.mouse,x:e,y:t,lastX:i,lastY:l,dx:r,dy:a,magSqr:c,mag:s,nDx:n,nDy:d,lastRecordedTime:o}},$4751dec0c7d78e16$var$handleMouseMove=e=>{if(particles.glCE){let t=particles.glCE.getBoundingClientRect();$4751dec0c7d78e16$export$200c484eadc8a1a7(e.clientX-t.left,e.clientY-t.top)}},$4751dec0c7d78e16$var$handleScrolling=e=>{particles.mouse.scrollDY=particles.mouse.scrollPosY-window.scrollY,particles.mouse.scrollPosY=window.scrollY},$4751dec0c7d78e16$var$handleMouseUp=e=>{0===e.button?particles.mouse={...particles.mouse,leftMouseDown:!1,leftMouseUp:!0}:2===e.button&&(particles.mouse={...particles.mouse,rightMouseDown:!1,rightMouseUp:!0})},$4751dec0c7d78e16$var$handleMouseDown=e=>{0===e.button?particles.mouse={...particles.mouse,leftMouseDown:!0,leftClick:!0}:2===e.button&&(particles.mouse={...particles.mouse,rightMouseDown:!0,rightClick:!0})},$4751dec0c7d78e16$var$handleTouchMove=e=>{$4751dec0c7d78e16$export$200c484eadc8a1a7(e.touches[0].clientX,e.touches[0].clientY)},$4751dec0c7d78e16$export$3f231b944b3a8628=()=>{window.addEventListener("scroll",$4751dec0c7d78e16$var$handleScrolling),document.addEventListener("mousemove",$4751dec0c7d78e16$var$handleMouseMove),document.addEventListener("mousedown",$4751dec0c7d78e16$var$handleMouseDown),document.addEventListener("mouseup",$4751dec0c7d78e16$var$handleMouseUp),document.addEventListener("touchmove",$4751dec0c7d78e16$var$handleTouchMove)},$4751dec0c7d78e16$export$f41068b587f3c406=()=>{document.removeEventListener("mousemove",$4751dec0c7d78e16$var$handleMouseMove),document.removeEventListener("mousedown",$4751dec0c7d78e16$var$handleMouseDown),document.removeEventListener("mouseup",$4751dec0c7d78e16$var$handleMouseUp),window.removeEventListener("scroll",$4751dec0c7d78e16$var$handleScrolling),document.removeEventListener("touchmove",$4751dec0c7d78e16$var$handleTouchMove)},$29b5ad3555cc5c64$export$dfb9fdde960d9663=(e,t)=>{particles.options={...particles.options,...t};let r=document.getElementById(e);if(null===r||null===e)throw Error(`The particle container element with id: ${e} was not found.`);let a=document.createElement("canvas");a.style.width="100%",a.style.height="100%",r.appendChild(a);let o=document.createElement("canvas");o.style.width="0px",o.style.height="0px",r.appendChild(o);let i=$92d3848705f0f14a$export$d7038d569a79a421(a);if(i){particles.gl=i,particles.glCE=a;let e=particles.glCE.parentElement;particles.glSize.width=window.innerWidth,particles.glSize.height=window.innerHeight,e&&(particles.glSize.width=e.clientWidth,particles.glSize.height=e.clientHeight);let t=particles.glSize.width,r=particles.glSize.height,o=t*particles.dpi,l=r*particles.dpi;particles.glCE.width=o,particles.glCE.height=l,particles.gl.viewport(0,0,o,l);let c=$1b8af3cbed4fa862$export$7be957360bb71a13(i,particles.options,o,l);if(c)particles.glDeps=c,particles.glReady=!0;else throw Error("GLDeps was not able to be created.")}else throw Error("WebGL2RenderingContext was not able to be created from the particleCanvasId provided.");return $5e2e23ab238a28c6$export$80c6a6d5389972de(o),$878dd308ec4be6cb$export$98a5a3f45f7b7cf2(),$ee1f22f1e0309b0e$export$ae13f218d77f4aa5(),$4751dec0c7d78e16$export$3f231b944b3a8628(),$3a2345a2214a9fa1$export$67fe4b7c347780bf(),particles.loop=$18d5e011fd950660$export$f9ef67375ddc185,window.addEventListener("beforeunload",()=>{console.log("cleaning"),cancelAnimationFrame(particles.animFrameCBNum),$4751dec0c7d78e16$export$f41068b587f3c406(),particles.gl&&particles.glDeps&&$93f1dd80dbd42d25$export$4436b5a83ca0ea9a(particles.gl,particles.glDeps),$3a2345a2214a9fa1$export$8b60ad1407aa78d4()}),particles.ready=!0,!0},$b6c77a308f7d8563$export$f3b5caa4a00c3279=50,$b6c77a308f7d8563$export$51605c39c230c251=5e4,$b6c77a308f7d8563$export$503ac9bfa7c5b1a5=500,$b6c77a308f7d8563$export$74c9c08f3b99908b=.5,$b6c77a308f7d8563$export$7d7bb43632a67c08=!1,$b6c77a308f7d8563$export$51efc29cf0e38b8e=!0,$b6c77a308f7d8563$export$487aef396aa81c49=1e4,$b6c77a308f7d8563$export$5cb3add2e48bc41c=10,$b6c77a308f7d8563$export$9d590174a2f0e0cc="drag",$b6c77a308f7d8563$export$e60d2b4fcd97fa8f="orbit",$b6c77a308f7d8563$export$7d2d298d1912af8d=1e4,$b6c77a308f7d8563$export$e1b79dea9cd2cacf=.003,$b6c77a308f7d8563$export$5f1debfa778f9e72="teleport",$b6c77a308f7d8563$export$f5a0f96f49718453=.8,$b6c77a308f7d8563$export$ce10ae0621aa613f=!0,$b6c77a308f7d8563$export$22786881a418d7e5="scrollY",$b6c77a308f7d8563$export$6ea01257f58c7a8a=10,$b6c77a308f7d8563$export$9b952a292e69455b=10,$b6c77a308f7d8563$export$93ca5d3f8675ae4c={resolutionPercent:50,particleCount:5e4,backgroundParticleCount:500,mapParticlesToClosestPoint:!1,prtclDstRng:.5,usePreciseMouseDetection:!0,mouseInteractionFieldDistance:1e4,mouseInteractionFieldIntensity:10,edgeInteractionType:"teleport",mouseInteractionType:"drag",mouseClickInteractionFieldDistance:1e4,mouseClickInteractionFieldIntensity:.003,mouseClickInteractionType:"orbit",edgeRestitution:.8,useParticleQueue:!0,particleScrollType:"scrollY",lifetimeOffsetRng:10,maxGroups:10},$fa14389a6a5f1cf6$export$b2ea4c4663464735={x:0,y:0,lastX:0,lastY:0,dx:0,dy:0,magSqr:0,mag:0,nDx:0,nDy:0,scrollDX:0,scrollDY:0,scrollPosY:0,leftMouseDown:!1,leftClick:!1,rightMouseDown:!1,rightClick:!1,lastRecordedTime:new Date,tx:0,ty:0},$f51edf55c59e7a72$export$42369a38bcfedcf5=()=>{particles.enabled=!0,$18d5e011fd950660$export$f9ef67375ddc185()};async function $136a15575755146e$export$7c2bbd6fc40874b4(e,t){let r=t?`${e}?cacheBuster=${Date.now()}`:e;return new Promise((e,t)=>{let a=new Image;return a.crossOrigin="Anonymous",a.onload=()=>e(a),a.onerror=t,a.src=r,a})}const $21c822c13fb6c262$var$hasWindow="u">typeof window;globalThis.particles||(globalThis.particles={deleteAllGroups:e=>console.error("Particles not initialized"),setGroupLifetime:(e,t,r)=>console.error("Particles not initialized"),addFromPoints:(e,t)=>console.error("Particles not initialized"),enableGroups:e=>console.error("Particles not initialized"),addInputGroup:e=>console.error("Particles not initialized"),disableGroups:e=>console.error("Particles not initialized"),groupAction:(e,t)=>console.error("Particles not initialized"),init:$29b5ad3555cc5c64$export$dfb9fdde960d9663,start:$f51edf55c59e7a72$export$42369a38bcfedcf5,loadImageURL:$136a15575755146e$export$7c2bbd6fc40874b4,loop:()=>console.error("Particles not initialized"),enabled:!1,ready:!1,gl:null,glCE:null,glReady:!1,glSize:{width:$21c822c13fb6c262$var$hasWindow?window.innerWidth:0,height:$21c822c13fb6c262$var$hasWindow?window.innerHeight:0},readerCE:null,ctx:null,readerSize:{width:0,height:0},pGroups:{},options:$b6c77a308f7d8563$export$93ca5d3f8675ae4c,mouse:$fa14389a6a5f1cf6$export$b2ea4c4663464735,dpi:$21c822c13fb6c262$var$hasWindow&&window.innerWidth<1e3&&window.devicePixelRatio||1,lastDPIUpdate:new Date().getTime()});const $21c822c13fb6c262$export$2096b54ada1e6fa4=globalThis.particles;var $21c822c13fb6c262$export$2e2bcd8739ae039=$21c822c13fb6c262$export$2096b54ada1e6fa4;