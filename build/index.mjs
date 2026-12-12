let e=(e,t)=>Math.min(Math.max(~~(e+t/2*Math.random()-t/2)),255);var t=class{constructor({R:e=0,G:t=0,B:r=0,A:i=255}){this.R=e,this.G=t,this.B=r,this.A=i}toObject(){return{R:this.R,G:this.G,B:this.B,A:this.A}}toObjectWNoise(t){return{R:e(this.R,t),G:e(this.G,t),B:e(this.B,t),A:this.A}}toString(){return`rgba(${this.R},${this.G},${this.B},${this.A/255})`}interpolate(e,t){this.R=e.R+(this.R-e.R)*t,this.G=e.G+(this.G-e.G)*t,this.B=e.B+(this.B-e.B)*t,e.A!==this.A&&(this.A=e.A+(this.A-e.A)*t)}};class r{constructor(e,t){this.x=e,this.y=t}subScalar(e){return new r(this.x-e,this.y-e)}addScalar(e){return new r(this.x+e,this.y+e)}divScalar(e){return new r(this.x/e,this.y/e)}mulScalar(e){return new r(this.x*e,this.y*e)}selfSubScalar(e){return this.x-=e,this.y-=e,this}selfAddScalar(e){return this.x+=e,this.y+=e,this}selfDivScalar(e){return this.x/=e,this.y/=e,this}selfMulScalar(e){return this.x*=e,this.y*=e,this}sub(e){return new r(this.x-e.x,this.y-e.y)}add(e){return new r(this.x+e.x,this.y+e.y)}mul(e){return new r(this.x*e.x,this.y*e.y)}div(e){return new r(this.x/e.x,this.y/e.y)}selfSub(e){return this.x-=e.x,this.y-=e.y,this}selfAdd(e){return this.x+=e.x,this.y+=e.y,this}selfDiv(e){return this.x/=e.x,this.y/=e.y,this}selfMul(e){return this.x*=e.x,this.y*=e.y,this}}let i=(e,i,o,l,a=50,s=!1)=>{let n=[],c=null,d=null,p=null,u=null,f=null,m=null,h=0,g=0,y=0,x=0,_=0,v=0;for(var w=0;w<i;w+=Math.round(i/(a/100*i)))for(var b=0;b<o;b+=Math.round(o/(a/100*o))){let o=(w+b*i)*4,a=255===e[o]&&255===e[o+1]&&255===e[o+2]&&255===e[o+3]&&s;e[o+3]>150&&!a&&(h=e[o],g=e[o+1],y=e[o+2],x=e[o+3],_=w/l,v=b/l,n.push({pos:new r(_,v),color:new t({R:h,G:g,B:y,A:x}),assignedPxls:0}),p=Math.max(p??_,_),u=Math.max(u??v,v),f=Math.min(f??_,_),m=Math.min(m??v,v),c||d?c&&d&&(c+=_,d+=v):(c=_,d=v))}return{points:n,centerX:c/n.length,centerY:d/n.length,maxX:p,maxY:u,minX:f,minY:m}},o=(e,t,r)=>e?"number"==typeof e?e:(e.trim(),e.includes("px"))?parseFloat(e.split("px")[0])*r:e.includes("%")?parseFloat(e.split("%")[0])/100*(t?particles.glSize.height*r:particles.glSize.width*r):parseFloat(e):0,l=(e,t,r)=>{let i=s(e),o=i.find(e=>"calc"===e);return i=a(i=d(i).layer),o&&(console.log("seperating div"),i=c(i)),n(i,t,r??1)},a=e=>{for(let t=0;t<e.length;t++)"object"==typeof e[t]&&(e[t]=a(e[t])),("calc"===e[t]||"min"===e[t])&&("object"==typeof e[t+1]&&(e[t+1]=a(e[t+1])),e.length>2&&(e[t]=[e[t],e[t+1]],e=e.slice(0,t).concat([e[t]]).concat(e.slice(t+2,e.length))));return e},s=e=>e?e.trim().replace(/\s/g,"").split(/(-)|(\+)|(\/)|(\*)|(\()|(\))|(\,)/).filter(e=>void 0!==e&&""!==e):[],n=(e,t,r,i)=>{for(;e.length>2;)"object"==typeof e[0]&&(e[0]=n(e[0],t,r)),"object"==typeof e[2]&&(e[2]=n(e[2],t,r)),"+"===e[1]&&(e[0]=o(e[0],t,r)+o(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"-"===e[1]&&(e[0]=o(e[0],t,r)-o(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"/"===e[1]&&(e[0]=o(e[0],t,r)/o(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),"*"===e[1]&&(e[0]=o(e[0],t,r)*o(e[2],t,r),e=[e[0]].concat(e.slice(3,e.length))),","===e[1]&&("min"===i&&(e[0]=Math.min(o(e[0],t,r),o(e[2],t,r))),"max"===i&&(e[0]=Math.max(o(e[0],t,r),o(e[2],t,r))),e=[e[0]].concat(e.slice(3,e.length)));return 2===e.length&&("min"===e[0]?e[0]=n(e[1],t,r,"min"):"calc"===e[0]?e[0]=n(e[1],t,r):"max"===e[0]&&(e[0]=n(e[1],t,r,"max"))),1===e.length&&"string"==typeof e[0]&&(e[0]=o(e[0],t,r)),e[0]},c=e=>{for(let t=0;t<e.length;t++){for(;("*"===e[t]||"/"===e[t])&&e.length>3;){let r=e[t-1],i=e[t];"object"==typeof e[t+1]&&(e[t+1]=c(e[t+1]));let o=e[t+1];e=e.slice(0,Math.max(t-1,0)).concat([[r,i,o]]).concat(e.slice(t+2,e.length))}"object"==typeof e[t]&&(e[t]=c(e[t]))}return e},d=e=>{let t=0;for(let r=0;r<e.length;r++){if(")"===e[r])return{layer:e.slice(0,r),index:r+t};if("("===e[r]){let{layer:i,index:o}=d(e.slice(r+1,e.length));e=e.slice(0,r).concat([i]).concat(e.slice(r+o+2,e.length)),t+=o+1}}return{layer:e,index:e.length}},p=(e,t)=>{let r=e.createLinearGradient(t.x0,t.y0,t.x1,t.y1);for(let e=0;e<t.stops.length;e++){let i=t.stops[e];r.addColorStop(i.offset,i.color)}return r},u=(e,t)=>{let r=e.createConicGradient(t.startAngle,t.x,t.y);for(let e=0;e<t.stops.length;e++){let i=t.stops[e];r.addColorStop(i.offset,i.color)}return r},f=(e,t)=>{if(t.image){let r=e.createPattern(t.image,t.repetition);r&&(e.fillStyle=r)}},m=(e,t)=>{let r=e.createRadialGradient(t.x0,t.y0,t.r0,t.x1,t.y1,t.r1);for(let e=0;e<t.stops.length;e++){let i=t.stops[e];r.addColorStop(i.offset,i.color)}return r},h=(e,t)=>{t.color?.image?f(e,t.color):t?.color?.stops?t?.color?.r0!==void 0?e.fillStyle=m(e,t.color):t?.color?.startAngle!==void 0?e.fillStyle=u(e,t.color):e.fillStyle=p(e,t.color):"string"==typeof t.color?e.fillStyle=t.color:e.fillStyle=`rgba(${Math.round(255*Math.random())},${Math.round(255*Math.random())},${Math.round(255*Math.random())},${.25*Math.random()+.75})`},g=(e,t,r,i,o,a)=>({xOffset:l(e?.xPos??"50%",!1,i)-(o??0),yOffset:l(e?.yPos??"50%",!0,i)-(a??0)}),y=(e,t,r,i,o,l,a)=>{let{xOffset:s,yOffset:n}=g(t,r,i,o,l,a);e.translate(s,n),t.rotDeg&&e.rotate(t.rotDeg*Math.PI/180)},x=(e,t,r,i,l)=>{t.save(),t.font=`${e?.fontWeight??"bold"} ${e?.fontSize?o(e?.fontSize,!1,l)+"px":`${70*l}px`} ${e?.font??"sans-serif"}`,t.textAlign=e?.align??"center",e.filter&&(t.filter=e.filter),h(t,e),y(t,e,r,i,l),t.translate(e.fillOffset?.x??0,e.fillOffset?.y??0),t.fillText(e.text,-(e.fillOffset?.x??0),-(e.fillOffset?.y??0)),t.restore()},_=(e,t,r,i,o)=>{t.save();let{image:l,xPos:a,yPos:s,scaleX:n,scaleY:c}=e,d=l.height/l.width,p=(e?.width??200)*o,u=(e?.height??200)*o;d<1?(p*=n??1,u=u*d*(c??1)):(p=p/d*(n??1),u*=c??1);let f=p/2,m=u/2;e.filter&&(t.filter=e.filter),y(t,e,r,i,o,f,m),t.drawImage(l,0,0,p,u),t.restore()},v=e=>{let t=e.getContext("2d",{willReadFrequently:!0});particles.readerCE=e,particles.readerCE.width=particles.glSize.width*particles.dpi,particles.readerCE.height=particles.glSize.height*particles.dpi,particles.readerSize.width=e.width,particles.readerSize.height=e.height,t&&(particles.ctx=t);let r=e=>{let t=!1;if(particles.ctx){particles.ctx.clearRect(0,0,particles.readerSize.width,particles.readerSize.height);for(let r=0;r<e.length;r++){let i=e[r];i?.text?(x(i,particles.ctx,particles.readerSize.width,particles.readerSize.height,particles.dpi),t=!0):i?.image&&(_(i,particles.ctx,particles.readerSize.width,particles.readerSize.height,particles.dpi),t=!0)}}return t};return console.log("adding canvas reader input group function"),particles.addInputGroup=e=>{if(particles.ctx){let{inputs:t}=e;if(t.length>0&&r(t)){let t=i(particles.ctx.getImageData(0,0,particles.readerSize.width,particles.readerSize.height).data,particles.readerSize.width,particles.readerSize.height,particles.dpi,Math.min(Math.max(e?.resPerc??particles.options.resolutionPercent,5),100),e?.removeWhite??!1);particles.ctx.clearRect(0,0,particles.readerSize.width,particles.readerSize.height),e.shufflePoints&&(t.points=function(e){let t=e.length,r;for(;0!==t;)r=Math.floor(Math.random()*t),t--,[e[t],e[r]]=[e[r],e[t]];return e}(t.points)),particles.addFromPoints(t,e)}}},!0},w=()=>{particles.setDpi=e=>{if(!particles?.glCE)return;let t=particles.glCE.parentElement;t&&(particles.glSize.width=t.clientWidth,particles.glSize.height=t.clientHeight),particles.gl&&particles.glCE&&(particles.glCE.width=particles.glSize.width*e,particles.glCE.height=particles.glSize.height*e,particles.gl.viewport(0,0,particles.glSize.width*e,particles.glSize.height*e),e!==particles.dpi&&(particles.dpi=e,particles.lastDPIUpdate=new Date().getTime()))}},b=(e,t,r,i,o)=>{let l=[],a=o.backgroundParticleCount,s=Object.keys(e).sort((t,r)=>e[Number(t)]?.startIndx>e[Number(r)]?.startIndx?1:-1);for(let t in s){let o=s[t],n=e[Number(o)];if(Number(o)===i){l=[{startIndx:n.startIndx,endIndx:n.endIndx}],a=r-1;break}l.push({startIndx:a,endIndx:n.startIndx}),a=n.endIndx}return(l.push({startIndx:a,endIndx:r-1}),0===(l=l.filter(e=>e.endIndx-e.startIndx!=0&&e.endIndx+1-e.startIndx>=t)).length)?null:{startIndx:l[0].startIndx,endIndx:l[0].startIndx+t-1}},P=(e,t)=>{let r=[],i=-1,o=-1;for(let l in e)if(t[e[l]]){let a=t[e[l]];-1===i?i=a.startIndx:o===a.startIndx||(r.push({startIndx:i,endIndx:o}),i=a.startIndx),o=a.endIndx}return r.push({startIndx:i,endIndx:o}),r},S=(e,t,r,i)=>{let{gl:o,deps:l,startIndx:a,amountOfParticles:s}=e,n=Math.max(0,a);o.bindBuffer(o.ARRAY_BUFFER,l.buffers[`${t}0`].buffer),o.bufferSubData(o.ARRAY_BUFFER,4*i*n,r,0,s*i),o.bindBuffer(o.ARRAY_BUFFER,l.buffers[`${t}1`].buffer),o.bufferSubData(o.ARRAY_BUFFER,4*i*n,r,0,s*i)},E=(e,t)=>e.includes("%")?A(e,t??1):e.includes("px")?M(e):C(e),M=e=>{let t=Number(e?.split("px")?.[0]);return isNaN(t)?0:t},C=e=>{let t=Number(e);return isNaN(t)?0:t},A=(e,t)=>{let r=Number(e.split("%")?.[0]);return isNaN(r)?0:r/100*t},I=(e,t)=>{let r=Number(e.split("%")?.[0]);return isNaN(r)?{percent:0,number:0}:{percent:r,number:r/100*t}},D=(e,t,r)=>{if(e.includes("%")){let{percent:i}=I(e,r);if(t.includes("%")){let{percent:e}=I(t,r);return`${i+e}%`}if(!t.includes("px"))return`${i}%`;{let e=M(t);return`${i+e/r*100}%`}}if(!e.includes("px"))return"0px";{let i=M(e);if(t.includes("%")){let e=A(t,r);return`${i+e}px`}if(!t.includes("px"))return`${i}px`;{let e=M(t);return`${i+e}px`}}},R=()=>{let e=(e,t,r)=>{if(particles.gl&&particles.glDeps){let i=P(e,particles.pGroups),o=r??particles.options.lifetimeOffsetRng;for(let e in i){let r=i[e],l=new Float32Array(r.endIndx-r.startIndx).map(()=>t+(2*o*Math.random()-o));S({gl:particles.gl,deps:particles.glDeps,startIndx:r.startIndx,amountOfParticles:r.endIndx-r.startIndx},"lifetime",l,1)}for(let r in particles.gl.bindBuffer(particles.gl.ARRAY_BUFFER,null),e){let i=e[r];particles.pGroups[i]&&(particles.pGroups[i].lifetime=t+2*o)}}};return particles.addFromPoints=(e,t)=>{if(particles.gl&&particles.glDeps&&particles.pGroups){let{points:r}=e,i=E("50%",(particles.glCE?.width??particles.glSize.width*particles.dpi)/particles.dpi),o=E("50%",(particles.glCE?.height??particles.glSize.height*particles.dpi)/particles.dpi),l=t?.allocatedParticles??1e3,a=t.group,s=particles.gl,n=particles.glDeps,c=b(particles.pGroups,l,particles.options.particleCount,a,particles.options);if(c){let{startIndx:d}=c,p=r.length/l,u=e=>{let t=Math.floor(Math.random()*p+e);return Math.floor(t>=r.length?e:t)},f=new Float32Array(3*l),m=new Float32Array(4*l),h=new Float32Array(l).fill(-1),g=t.prtclDstRng??particles.options.prtclDstRng;for(let e=0;e<l;e++){let t=r[u(Math.floor(e*p))],l=3*e,s=4*e,n=Math.random()*g*2-g,c=Math.random()*g*2-g;f[l]=(t?.pos?.x??0)-i+n,f[l+1]=(t?.pos?.y??0)-o+c,f[l+2]=a,m[s]=(t?.color?.R??0)/255,m[s+1]=(t?.color?.G??0)/255,m[s+2]=(t?.color?.B??0)/255,m[s+3]=1}let y={gl:s,deps:n,startIndx:d,amountOfParticles:l},x={offsetX:(e.maxX+e.minX)/2-i,offsetY:(e.maxY+e.minY)/2-o,width:e.maxX-e.minX,height:e.maxY-e.minY};S(y,"dest",f,3),S(y,"dest_color",m,4),S(y,"lifetime",h,1),s.bindBuffer(s.ARRAY_BUFFER,null),particles.pGroups[a]={startIndx:d,endIndx:l+d,xPos:t.xPos??"50%",yPos:t.yPos??"50%",scaleX:t?.scaleX??"100%",scaleY:t?.scaleY??"100%",rot:(t?.rot??0)/180*3.14,action:t?.action,enabled:t?.enabled??!0,radius:t?.radius??6,hitbox:x,held:!1,dragging:!1,clickCallback:t?.clickCallback,clickUpCallback:t?.clickUpCallback,onDragStart:t?.onDragStart,onDragEnd:t?.onDragEnd,onDrag:t?.onDrag}}}},particles.deleteAllGroups=t=>{t&&e(Array(particles.options.maxGroups).map((e,t)=>t),0)},particles.setGroupLifetime=e,particles.enableGroups=e=>{for(let t in e){let r=e[t];particles.pGroups[r]&&(particles.pGroups[r].enabled=!0)}},particles.disableGroups=e=>{for(let t in e){let r=e[t];particles.pGroups[r]&&(particles.pGroups[r].enabled=!1)}},particles.groupAction=(e,t)=>{particles.pGroups[t]&&(particles.pGroups[t].action=e)},!0},z=()=>{if(!particles.glCE)return;let e=particles.glCE.parentElement;e&&(particles.glSize.width=e.clientWidth,particles.glSize.height=e.clientHeight),particles.gl&&particles.glCE&&(particles.glCE.width=particles.glSize.width*particles.dpi,particles.glCE.height=particles.glSize.height*particles.dpi,particles.gl.viewport(0,0,particles.glSize.width*particles.dpi,particles.glSize.height*particles.dpi)),particles.ctx&&particles.readerCE&&(particles.readerCE.width=particles.glSize.width*particles.dpi,particles.readerCE.height=particles.glSize.height*particles.dpi,particles.readerSize.width=particles.readerCE.width,particles.readerSize.height=particles.readerCE.height)},T=e=>{particles.enabled&&("visible"===document.visibilityState?particles.glDeps&&(particles.glDeps.lastRenderTime=performance.now(),particles.loop()):cancelAnimationFrame(particles.animFrameCBNum))},F=()=>{window.addEventListener("visibilitychange",T),window.addEventListener("resize",z)},Y=()=>{window.removeEventListener("resize",z),window.removeEventListener("visibilitychange",T)},k=(e,t)=>{for(let r in e.clear(e.DEPTH_BUFFER_BIT),e.clear(e.DEPTH_BUFFER_BIT|e.COLOR_BUFFER_BIT),console.log(t),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,null),t.tfbs){let i=t.tfbs[r].tfb;e.deleteTransformFeedback(i)}for(let r in t.buffers){let i=t.buffers[r];e.bindBuffer(e.ARRAY_BUFFER,i.buffer),e.bufferData(e.ARRAY_BUFFER,1,i.drawType),e.deleteBuffer(i.buffer)}for(let r in e.bindVertexArray(null),t.vaos){let i=t.vaos[r];e.deleteVertexArray(i.vao)}for(let r in e.useProgram(null),t.programs){let i=t.vaos[r];e.deleteProgram(i)}for(let e in t.data)t.data[e],delete t.data[e]},G=e=>{let t=e.getContext("webgl2")||e.getContext("experimental-webgl");return t&&t.viewport(0,0,t.canvas.width,t.canvas.height),t},O=e=>`#version 300 es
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
    `,B=e=>{e.lifetimeOffsetRng;let t=e.maxGroups;return`#version 300 es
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
    `},N=(e,t,r,i,o)=>{let l=0,a=(a,s,n,c)=>{let d=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,r[a].data,n),e.vertexAttribPointer(l,s,e.FLOAT,!1,0,0),e.enableVertexAttribArray(l),c&&e.vertexAttribDivisor(l,c),d&&(t[a+o]={buffer:d,numComponents:s,attribLoc:l,divisor:c,drawType:n,type:"Float32Array",associatedProgram:"particles",associatedVAO:i.name},i.buffers.push(a+o)),l++};a("verts",2,e.STATIC_DRAW),a("offset_vels",4,e.DYNAMIC_COPY,1),a("dest",3,e.DYNAMIC_COPY,1),a("color",4,e.DYNAMIC_COPY,1),a("dest_color",4,e.DYNAMIC_COPY,1),a("radius",1,e.DYNAMIC_COPY,1),a("lifetime",1,e.DYNAMIC_COPY,1),e.bindBuffer(e.ARRAY_BUFFER,null)},V=(e,t,r)=>{let i={};return L(i),H(i,e,t,r.particleCount),X(i,r.particleCount),$(i,r.particleCount),U(i,r.particleCount),j(i,r.particleCount),i},L=e=>{let t=new Float32Array([0,-.01]);e.verts={instances:t.length/2,data:t}},X=(e,t)=>{let r=new Float32Array(3*t);for(let e=0;e<3*t;e+=3)r[e]=0,r[e+1]=0,r[e+2]=-1;e.dest={instances:t,data:r}},$=(e,t)=>{let r=new Float32Array(4*t),i=new Float32Array(4*t);for(let e=0;e<4*t;e+=4)r[e]=0,r[e+1]=0,r[e+2]=0,r[e+3]=.9,i[e]=0,i[e+1]=0,i[e+2]=0,i[e+3]=.4;e.color={instances:t,data:r},e.dest_color={instances:t,data:i}},U=(e,t)=>{let r=new Float32Array(t);for(let e=0;e<t;e++)r[e]=e/4<1e3?2*Math.random()+1:0;e.radius={instances:t,data:r}},j=(e,t)=>{let r=new Float32Array(t);for(let e=0;e<t;e++)r[e]=-1;e.lifetime={instances:t,data:r}},H=(e,t,r,i)=>{let o=new Float32Array(4*i);for(let e=0;e<4*i;e+=4)o[e]=Math.random()*t,o[e+1]=Math.random()*r,o[e+2]=.2*Math.random()-.1,o[e+3]=.2*Math.random()-.1;e.offset_vels={instances:i,data:o}},W=(e,t,r,i)=>{let o=e.createProgram();return o&&(e.attachShader(o,t),e.attachShader(o,r),i&&e.transformFeedbackVaryings(o,i,e.SEPARATE_ATTRIBS),e.linkProgram(o),e.getProgramParameter(o,e.LINK_STATUS))?o:(o&&console.log(e.getProgramInfoLog(o)),e.deleteProgram(o),null)},q=(e,t,r)=>{let i=e.createShader(t);return i&&(e.shaderSource(i,r),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS))?i:(i&&console.log(e.getShaderInfoLog(i)),e.deleteShader(i),null)},K=(e,t,r,i,o)=>{let l=e.createTransformFeedback(),a=0,s=t=>{e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,a,r[t].buffer),a++};e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,l),s("offset_vels"+o),s("color"+o),s("radius"+o),s("lifetime"+o),l&&(t["tfb"+o]={tfb:l,associatedProgram:"particles",associatedVAO:i.name},i.tfbs.push("tfb"+o))},Q=(e,t,r)=>{let i={},o=(r,o,l)=>{let a=e.getUniformLocation(t,r);a?i[r]={loc:a,type:o,associatedProgram:"particles"}:console.error(`Could not find uniform location for ${r}`,a)};return o("mpc","4f"),o("md","4f"),o("md2","4f"),o("additional_opts","4f"),o("scroll","2f"),o("interaction_props","4f"),o("u_resolution","2f"),o("dt","f"),o("u_matrices","1fv"),o("group_actions","1iv"),o("group_rads","1fv"),o("u_time","1f"),o("dpi","1f"),i},J=(e,t,r,i=!0)=>{let o=e.createVertexArray();o&&(t[r]={vao:o,associatedProgram:"particles",tfbs:[],buffers:[],name:r}),i&&e.bindVertexArray(o)},Z=(e,t,r,i)=>{let o=B(t),l=q(e,e.VERTEX_SHADER,o),a=O(t),s=q(e,e.FRAGMENT_SHADER,a);if(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),l&&s){let o=W(e,l,s,["v_offset_vel","v_p_color","v_radius","v_lifetime"]);if(o){let l={},a={},s={},n=V(r,i,t);for(let t=0;t<2;t++)J(e,l,`vao${t}`),N(e,a,n,l[`vao${t}`],`${t}`),K(e,s,a,l[`vao${t}`],`${t}`),e.bindVertexArray(null);let c=Q(e,o,t);return e.useProgram(o),{programs:{particles:{program:o}},buffers:a,vaos:l,tfbs:s,data:n,uniforms:c,currentVAO:0,lastRenderTime:performance.now()}}}return null},ee=e=>{new Date().getTime()-e.lastRecordedTime.getTime()>100&&(e={...e,dx:0,dy:0,mag:0,magSqr:0})},et=e=>{e.leftClick&&(e.leftClick=!1),e.leftMouseUp&&(e.leftMouseUp=!1),e.rightClick&&(e.rightClick=!1),e.rightMouseUp&&(e.rightMouseUp=!1)},er={projection:function(e,t){return[2/e,0,0,0,-2/t,0,-1,1,1]},identity:function(){return[1,0,0,0,1,0,0,0,1]},translation:function(e,t){return[1,0,0,0,1,0,e,t,1]},rotation:function(e){var t=Math.cos(e),r=Math.sin(e);return[t,-r,0,r,t,0,0,0,1]},scaling:function(e,t){return[e,0,0,0,t,0,0,0,1]},multiplyVec3:function(e,t){let r=e[0],i=e[1],o=e[2],l=e[3],a=e[4],s=e[5],n=e[6],c=e[7],d=e[8],p={x:0,y:0,z:0};return p.x=r*t.x+l*t.y+n*t.z,p.y=i*t.x+a*t.y+c*t.z,p.z=o*t.x+s*t.y+d*t.z,p},multiply:function(e,t){let r=e[0],i=e[1],o=e[2],l=e[3],a=e[4],s=e[5],n=e[6],c=e[7],d=e[8],p=t[0],u=t[1],f=t[2],m=t[3],h=t[4],g=t[5],y=t[6],x=t[7],_=t[8];return[p*r+u*l+f*n,p*i+u*a+f*c,p*o+u*s+f*d,m*r+h*l+g*n,m*i+h*a+g*c,m*o+h*s+g*d,y*r+x*l+_*n,y*i+x*a+_*c,y*o+x*s+_*d]},translate:function(e,t,r){return er.multiply(e,er.translation(t,r))},rotate:function(e,t){return er.multiply(e,er.rotation(t))},scale:function(e,t,r){return er.multiply(e,er.scaling(t,r))}},ei=(e,t,r,i,o,l)=>{let a=er.multiplyVec3(e,{x:i.x-o,y:i.y-l,z:1}),s=a.x-(r.hitbox?.offsetX+o),n=a.y-(r.hitbox?.offsetY+l);if(Math.abs(s)<(r.hitbox?.width??0)/2&&Math.abs(n)<(r.hitbox?.height??0)/2){r.lastMouseEvent=void 0;let e={coords:{x:s,y:n},group:{...r},mouse:structuredClone(i),groupKey:t};return i.leftClick?(r.held=!0,r?.clickCallback?.(e)):i.leftMouseUp&&(r.held=!1,r?.clickUpCallback?.(e)),r.lastMouseEvent=e,!0}return!1},eo=(e,t,r,i,o,l)=>{let a=E(r,l),s=t,n=e;return o&&"shift"!==o?(n=a,("both"===i||"dest"===i||"bothIndividual"===i)&&(s=r)):(n+=a,("both"===i||"dest"===i||"bothIndividual"===i)&&(s=D(t,r,l))),{returnVal:n,newGroupVal:s}},el=(e,t,r)=>{let i=E(e.xPos,t),o=E(e.yPos,r),l=e.rot,a=E(e.scaleX,1),s=E(e.scaleY,1),n=e.radius,c=0;if(e.action){let d=e.action;if("both"===d.type||"dest"===d.type||"point"===d.type){let{type:p,mode:u}=d;if(("both"===p||"point"===p)&&(c=1),d?.xPos){let{returnVal:r,newGroupVal:o}=eo(i,e.xPos,d.xPos,d.type,d.mode,t);e.xPos=o,i=r}if(d?.yPos){let{returnVal:t,newGroupVal:i}=eo(o,e.yPos,d.yPos,d.type,d.mode,r);e.yPos=i,o=t}if(d?.rot!==void 0&&d?.rot!==null&&(u&&"shift"!==u?l=d.rot/180*3.14:l+=d.rot/180*3.14,("both"===p||"dest"===p)&&(e.rot=l)),d?.scaleX){let{returnVal:t,newGroupVal:r}=eo(a,e.scaleX,d.scaleX,d.type,d.mode,1);e.scaleX=r,a=t}if(d?.scaleY){let{returnVal:t,newGroupVal:r}=eo(s,e.scaleY,d.scaleY,d.type,d.mode,1);e.scaleY=r,s=t}d?.radius&&("shift"!==d.mode&&d.mode?n=d.radius:n+=d.radius,("both"===d.type||"dest"===d.type)&&(e.radius=n),c=(d?.xPos||d?.yPos)&&("both"===d.type||"point"===d.type)?2:3)}else if("bothIndividual"===d.type){c=1;let n=i+0;if(d.pXPos){let{returnVal:r,newGroupVal:o}=eo(i,e.xPos,d.pXPos,d.type,d.pMode,t);i=r}if(d.dXPos){let{returnVal:r,newGroupVal:i}=eo(n,e.xPos,d.dXPos,d.type,d.dMode,t);e.xPos=i}let p=o+0;if(d.pYPos){let{returnVal:t,newGroupVal:i}=eo(o,e.yPos,d.pYPos,d.type,d.pMode,r);o=t}if(d.dYPos){let{returnVal:t,newGroupVal:i}=eo(p,e.yPos,d.dYPos,d.type,d.dMode,r);e.yPos=i}if(void 0!==d.dRot&&null!==d.dRot){let t=l;d.dMode&&"shift"!==d.dMode?t=d.dRot/180*3.14:t+=d.dRot/180*3.14,e.rot=t}void 0!==d.pRot&&null!==d.pRot&&(d.pMode&&"shift"!==d.pMode?l=d.pRot/180*3.14:l+=d.pRot/180*3.14);let u=a+0;if(d.pScaleX){let{returnVal:t,newGroupVal:r}=eo(a,e.scaleX,d.pScaleX,d.type,d.pMode,1);a=t}if(d.dScaleX){let{returnVal:t,newGroupVal:r}=eo(u,e.scaleX,d.dScaleX,d.type,d.dMode,1);e.scaleX=r}let f=s+0;if(d.pScaleY){let{returnVal:t,newGroupVal:r}=eo(s,e.scaleY,d.pScaleY,d.type,d.pMode,1);s=t}if(d.dScaleY){let{returnVal:t,newGroupVal:r}=eo(f,e.scaleY,d.dScaleY,d.type,d.dMode,1);e.scaleY=r}}}return e.action=void 0,{xPos:i,yPos:o,rot:l,scaleX:a,scaleY:s,uniformAction:c,radius:n}},ea=(e,t,r,i,o,l,a)=>{let{uniforms:s}=t,n=Object.keys(r),c=Array(9*l.maxGroups).fill(0),d=Array(l.maxGroups).fill(0),p=Array(l.maxGroups).fill(0),u=0,f=!1;for(let e in n){let t=n[e],s=r[t],{xPos:m,yPos:h,rot:g,scaleX:y,scaleY:x,uniformAction:_,radius:v}=el(s,i,o),w=er.translation(m,h),b=er.rotation(g),P=er.scaling(y,x),S=er.multiply(w,b);S=er.multiply(S,P);let E=9*Number(t);for(let e=0;e<9;e++)c[E+e]=S[e];if(d[Number(t)]=s.enabled?_:-2,u=Math.max(u,s.endIndx),p[Number(t)]=v,s?.onDrag&&s.dragging&&s.onDrag({...s.lastMouseEvent,mouse:structuredClone(a),groupKey:e,group:{...s},coords:s?.lastMouseEvent?.coords??{x:0,y:0}}),s?.clickCallback||s?.clickUpCallback||s?.onDragStart||s?.onDragEnd){!a.leftMouseDown&&s.held&&(s.held=!1,s.dragging&&s?.onDragEnd&&s.onDragEnd({...s.lastMouseEvent,mouse:structuredClone(a),groupKey:e,group:{...s},coords:s?.lastMouseEvent?.coords??{x:0,y:0}}),s.dragging=!1,s.lastMouseEvent=void 0),s.held&&s?.lastMouseEvent&&!1===s.dragging&&(a.x-s.lastMouseEvent.mouse.x)**2+(a.y-s.lastMouseEvent.mouse.y)**2>10&&(s.dragging=!0,s?.onDragStart&&s.onDragStart({...s.lastMouseEvent,groupKey:e,group:{...s}}));let t=er.translation(m,h),r=er.rotation(-g),i=er.scaling(1/y,1/x),o=er.multiply(t,r);ei(o=er.multiply(o,i),e,s,a,m,h)&&(f=!0)}_>=4&&_<=7&&(_>=6?s.lifetime=v+1.25*l.lifetimeOffsetRng:s.lifetime=(10*v-Math.floor(10*v))*1e7+1.25*l.lifetimeOffsetRng),s.lifetime&&s?.lifetime>0?s.lifetime-=1:void 0!==s.lifetime&&s.lifetime<=0&&delete r[t]}return f?document.body.style.cursor="pointer":document.body.style.cursor="default",e.uniform1fv(s.u_matrices.loc,c),e.uniform1iv(s.group_actions.loc,d),e.uniform1fv(s.group_rads.loc,p),Math.max(u-l.backgroundParticleCount,0)},es=(e,t,r,i,o,l,a,s)=>{let{vaos:n,tfbs:c,currentVAO:d,programs:p,buffers:u,uniforms:f}=t,m=d+1>=Object.keys(n).length?0:d+1,h=t.vaos[`vao${d}`].vao,g=t.tfbs["tfb"+m].tfb,y=performance.now(),x=y-t.lastRenderTime;t.lastRenderTime=y,e.bindVertexArray(h),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,g),e.uniform4f(f.mpc.loc,i.x,i.y,i.dx,i.dy),e.uniform4f(f.md.loc,i.lastX,i.lastY,i.nDx,i.nDy),e.uniform4f(f.md2.loc,i.mag,i.magSqr,i.leftMouseDown?1:0,0),e.uniform1f(f.u_time.loc,performance.now()),e.uniform1f(f.dpi.loc,s),e.uniform2f(f.scroll.loc,i.scrollDX,i.scrollDY/7);let _="push"===r.mouseClickInteractionType?0:"orbit"===r.mouseClickInteractionType?1:2,v="bounce"===r.edgeInteractionType?2:(r.edgeInteractionType,0);e.uniform4f(f.additional_opts.loc,_,v,0,0),e.uniform4f(f.interaction_props.loc,r.mouseInteractionFieldDistance,r.mouseInteractionFieldIntensity,r.mouseClickInteractionFieldDistance,r.mouseClickInteractionFieldIntensity),e.uniform2f(f.u_resolution.loc,o,l),e.uniform1f(f.dt.loc,x/10);let w=ea(e,t,a,o,l,r,i);e.beginTransformFeedback(e.POINTS),e.drawArraysInstanced(e.POINTS,0,1,r.backgroundParticleCount+w),e.endTransformFeedback(),e.bindVertexArray(null),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,null),t.currentVAO=d+1>=Object.keys(n).length?0:d+1},en=()=>{ee(particles.mouse),new Date().getTime(),particles.gl&&particles.glDeps&&es(particles.gl,particles.glDeps,particles.options,particles.mouse,particles.glCE?.offsetWidth??particles.glSize.width,particles.glCE?.offsetHeight??particles.glSize.height,particles.pGroups,particles.dpi),particles.mouse.scrollDY=0,et(particles.mouse),particles.enabled&&(particles.animFrameCBNum=requestAnimationFrame(en))},ec=(e,t)=>{let r=0,i=0,o=new Date;o.getTime()-particles.mouse.lastRecordedTime.getTime()<100&&(r=e-particles.mouse.x,i=t-particles.mouse.y);let l=particles.mouse.x,a=particles.mouse.y,s=r*r+i*i,n=Math.sqrt(s),c=0===n?n:r/n,d=0===n?n:i/n;particles.mouse={...particles.mouse,x:e,y:t,lastX:l,lastY:a,dx:r,dy:i,magSqr:s,mag:n,nDx:c,nDy:d,lastRecordedTime:o}},ed=e=>{if(particles.glCE){let t=particles.glCE.getBoundingClientRect();ec(e.clientX-t.left,e.clientY-t.top)}},ep=e=>{particles.mouse.scrollDY=particles.mouse.scrollPosY-window.scrollY,particles.mouse.scrollPosY=window.scrollY},eu=e=>{0===e.button?particles.mouse={...particles.mouse,leftMouseDown:!1,leftMouseUp:!0}:2===e.button&&(particles.mouse={...particles.mouse,rightMouseDown:!1,rightMouseUp:!0})},ef=e=>{0===e.button?particles.mouse={...particles.mouse,leftMouseDown:!0,leftClick:!0}:2===e.button&&(particles.mouse={...particles.mouse,rightMouseDown:!0,rightClick:!0})},em=e=>{ec(e.touches[0].clientX,e.touches[0].clientY)},eh=()=>{window.addEventListener("scroll",ep),document.addEventListener("mousemove",ed),document.addEventListener("mousedown",ef),document.addEventListener("mouseup",eu),document.addEventListener("touchmove",em)},eg=()=>{document.removeEventListener("mousemove",ed),document.removeEventListener("mousedown",ef),document.removeEventListener("mouseup",eu),window.removeEventListener("scroll",ep),document.removeEventListener("touchmove",em)},ey={x:0,y:0,lastX:0,lastY:0,dx:0,dy:0,magSqr:0,mag:0,nDx:0,nDy:0,scrollDX:0,scrollDY:0,scrollPosY:0,leftMouseDown:!1,leftClick:!1,rightMouseDown:!1,rightClick:!1,lastRecordedTime:new Date,tx:0,ty:0};async function ex(e,t){let r=t?`${e}?cacheBuster=${Date.now()}`:e;return new Promise((e,t)=>{let i=new Image;return i.crossOrigin="Anonymous",i.onload=()=>e(i),i.onerror=t,i.src=r,i})}let e_="undefined"!=typeof window;globalThis.particles||(globalThis.particles={deleteAllGroups:e=>console.error("Particles not initialized"),setGroupLifetime:(e,t,r)=>console.error("Particles not initialized"),addFromPoints:(e,t)=>console.error("Particles not initialized"),enableGroups:e=>console.error("Particles not initialized"),addInputGroup:e=>console.error("Particles not initialized"),disableGroups:e=>console.error("Particles not initialized"),groupAction:(e,t)=>console.error("Particles not initialized"),init:(e,t)=>{particles.options={...particles.options,...t};let r=document.getElementById(e);if(null===r||null===e)throw Error(`The particle container element with id: ${e} was not found.`);let i=document.createElement("canvas");i.style.width="100%",i.style.height="100%",r.appendChild(i);let o=document.createElement("canvas");o.style.width="0px",o.style.height="0px",r.appendChild(o);let l=G(i);if(l){particles.gl=l,particles.glCE=i;let e=particles.glCE.parentElement;particles.glSize.width=window.innerWidth,particles.glSize.height=window.innerHeight,e&&(particles.glSize.width=e.clientWidth,particles.glSize.height=e.clientHeight);let t=particles.glSize.width,r=particles.glSize.height,o=t*particles.dpi,a=r*particles.dpi;particles.glCE.width=o,particles.glCE.height=a,particles.gl.viewport(0,0,o,a);let s=Z(l,particles.options,o,a);if(s)particles.glDeps=s,particles.glReady=!0;else throw Error("GLDeps was not able to be created.")}else throw Error("WebGL2RenderingContext was not able to be created from the particleCanvasId provided.");return v(o),R(),w(),eh(),F(),particles.loop=en,window.addEventListener("beforeunload",()=>{console.log("cleaning"),cancelAnimationFrame(particles.animFrameCBNum),eg(),particles.gl&&particles.glDeps&&k(particles.gl,particles.glDeps),Y()}),particles.ready=!0,!0},start:()=>{particles.enabled=!0,en()},loadImageURL:ex,loop:()=>console.error("Particles not initialized"),enabled:!1,ready:!1,gl:null,glCE:null,glReady:!1,glSize:{width:e_?window.innerWidth:0,height:e_?window.innerHeight:0},readerCE:null,ctx:null,readerSize:{width:0,height:0},pGroups:{},options:{resolutionPercent:50,particleCount:5e4,backgroundParticleCount:500,mapParticlesToClosestPoint:!1,prtclDstRng:.5,usePreciseMouseDetection:!0,mouseInteractionFieldDistance:1e4,mouseInteractionFieldIntensity:10,edgeInteractionType:"teleport",mouseInteractionType:"drag",mouseClickInteractionFieldDistance:1e4,mouseClickInteractionFieldIntensity:.003,mouseClickInteractionType:"orbit",edgeRestitution:.8,useParticleQueue:!0,particleScrollType:"scrollY",lifetimeOffsetRng:10,maxGroups:10},mouse:ey,dpi:e_&&window.innerWidth<1e3&&window.devicePixelRatio||1,lastDPIUpdate:new Date().getTime()});let ev=globalThis.particles;var ew=ev;export{ev as particles,ew as default};