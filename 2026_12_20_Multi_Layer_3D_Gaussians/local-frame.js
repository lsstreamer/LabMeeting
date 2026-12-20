// Orthographic 3D demonstrations of §4.2. World vectors use a right-handed frame.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const add=(a,b)=>a.map((v,i)=>v+b[i]);
  const mul=(a,s)=>a.map(v=>v*s);
  const sub=(a,b)=>add(a,mul(b,-1));
  const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
  const len=a=>Math.sqrt(dot(a,a));
  const unit=a=>mul(a,1/len(a));
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  const mix=(basis,w)=>basis.reduce((p,v,i)=>add(p,mul(v,w[i])),[0,0,0]);
  const weights=[.2,.3,.5];
  const {cos,sin,PI}=Math;
  const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
  const compensation=(a,b)=>[a,b,clamp(1/(a*b),.5,1.5)];
  function geometry(t) {
    const tilt=t*.77, roll=t*.53, twist=t*.10;
    function rotate([x,y,z]) {
      const b=y*cos(roll)-z*sin(roll), c=y*sin(roll)+z*cos(roll);
      const a=x*cos(tilt)+c*sin(tilt);
      return [a*cos(twist)-b*sin(twist),a*sin(twist)+b*cos(twist),c*cos(tilt)-x*sin(tilt)];
    }
    const vertices=[[-2.55,-1.24,0],[2.55+1.2*t,-1.24,0],[-.66+.58*t,1.38+.4*t,0]].map(rotate);
    const edge=sub(vertices[1],vertices[0]), other=sub(vertices[2],vertices[0]);
    const faceNormal=unit(cross(edge,other));
    // Sample smooth normals at the 3 corners. These stand for adjacent surface information.
    const normals=[[-.23,-.08,1],[.17,-.09,1],[.015,.16+.09*t,1]].map(v=>unit(rotate(v)));
    const p=mix(vertices,weights);
    const z=unit(mix(normals,weights)), y=unit(cross(z,edge)), x=cross(y,z);
    const L=len(edge), H=len(cross(edge,other))/L;
    return {vertices,normals,p,basis:[x,y,z],scale:compensation(L/5.1,H/2.62),faceNormal};
  }
  const mesh=$('mesh'), ctx=mesh.getContext('2d'), pose=$('pose');
  const ink='#182c3c',colors=['#ae492c','#00796c','#355ab3'];
  const w=860,h=430;
  const rest=geometry(0);
  let yaw=.47, pitch=.65, fixed=false, profile=false;
  function segment(a,b,color,width=1,dash=[]) {
    ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.strokeStyle=color;
    ctx.lineWidth=width;ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([]);
  }
  function disk(a,r,color,border='white'){
    ctx.beginPath();ctx.arc(...a,r,0,2*PI);ctx.fillStyle=color;ctx.fill();
    ctx.strokeStyle=border;ctx.lineWidth=1.5;ctx.stroke();
  }
  function arrow(a,b,color,width){
    const d=sub(b,a), length=len(d), tip=width>3?15:11;
    if(length<tip){disk(b,4,color);return;}
    const n=unit(d), end=sub(b,mul(n,tip*.85)), flap=mul([-n[1],n[0]],tip*.38);
    segment(a,end,color,width);
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(...b);ctx.lineTo(...add(end,flap));ctx.lineTo(...sub(end,flap));ctx.closePath();ctx.fill();
  }
  // Intersect parallel camera rays with the 3D ellipsoid in its own unit sphere
  // coordinates. Shading and latitude/longitude contours use the front intersection.
  const tile=document.createElement('canvas'), shade=tile.getContext('2d');
  function ellipsoid(origin,radii,basis,cam,zoom) {
    const [u,v,eye]=cam.map(axis=>basis.map((axis3,i)=>dot(axis3,axis)/radii[i]));
    const size=Math.ceil(zoom*Math.max(...radii))+2;
    const ratio=origin?1:3, res=2*size*ratio;
    tile.width=tile.height=res;
    const pixels=shade.createImageData(res,res), rgba=pixels.data;
    const A=dot(eye,eye), light=unit(add(add(mul(cam[0],-.42),mul(cam[1],-.72)),cam[2]));
    const lamp=basis.map(n=>dot(n,light));
    for(let i=0;i<res;i++)for(let j=0;j<res;j++){
      const a=(j-res/2+.5)/(zoom*ratio), b=(i-res/2+.5)/(zoom*ratio);
      let x=a*u[0]+b*v[0], y=a*u[1]+b*v[1], z=a*u[2]+b*v[2];
      const B=x*eye[0]+y*eye[1]+z*eye[2], D=B*B-A*(x*x+y*y+z*z-1);
      if(D<0)continue;
      const depth=(Math.sqrt(D)-B)/A;
      x+=depth*eye[0]; y+=depth*eye[1]; z+=depth*eye[2];
      const nx=x/radii[0],ny=y/radii[1],nz=z/radii[2];
      const diffuse=Math.max(0,(nx*lamp[0]+ny*lamp[1]+nz*lamp[2])/Math.sqrt(nx*nx+ny*ny+nz*nz));
      const wire=zoom>1 && (Math.abs(z)<.023 || Math.abs(y)<.012 || Math.abs(x)<.009 || Math.abs(Math.abs(z)-.59)<.015);
      const spec=35*diffuse**9, k=(i*res+j)*4;
      rgba[k]=wire?154:189+65*diffuse+spec;
      rgba[k+1]=wire?75:85+90*diffuse+spec;
      rgba[k+2]=wire?36:34+56*diffuse+spec;
      rgba[k+3]=wire?234:211;
    }
    shade.putImageData(pixels,0,0);
    if(origin)ctx.drawImage(tile,origin[0]-size,origin[1]-size,res,res);
  }
  function draw(){
    const {vertices:vs,normals:ns,p,basis,scale}=geometry(+pose.value/100);
    const horizontal=[cos(yaw),-sin(yaw),0];
    const eye=[-sin(yaw)*cos(pitch),-cos(yaw)*cos(pitch),sin(pitch)];
    const down=cross(horizontal,eye);
    const view=[horizontal,down,eye];
    const projection=q=>[dot(horizontal,q),dot(down,q)];
    const normalTips=vs.map((v,i)=>add(v,mul(ns[i],.78)));
    const axisTips=basis.map((n,i)=>add(p,mul(n,[1.72,1.36,1.56][i])));
    const all=[...vs,...normalTips,...axisTips,p].map(projection);
    const bounds=[0,1].map(i=>[Math.min(...all.map(q=>q[i])),Math.max(...all.map(q=>q[i]))]);
    const zoom=Math.min(117,...bounds.map(([a,b],i)=>(i?326:742)/(b-a)));
    const center=bounds.map(([a,b])=>(a+b)/2);
    const proj=q=>add([w/2,h/2],mul(sub(projection(q),center),zoom));
    const screen=vs.map(proj), origin=proj(p);
    ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,w,h);
    // Fine subdivisions on the current face share its vertex transformations.
    ctx.beginPath();screen.forEach((v,i)=>i?ctx.lineTo(...v):ctx.moveTo(...v));ctx.closePath();
    ctx.fillStyle='#d3e6dd';ctx.fill();
    const interp=(a,b,t)=>add(mul(a,1-t),mul(b,t));
    screen.forEach((a,i)=>{
      const b=screen[(i+1)%3], c=screen[(i+2)%3];
      for(let k=1;k<8;k++)segment(interp(a,b,k/8),interp(a,c,k/8),'#b1cdc0',.9);
    });
    screen.forEach((a,i)=>{
      segment(a,screen[(i+1)%3],'#40766c',i===0?3.5:2);
      segment(a,origin,'#75988f',1.5,[5,5]);
      arrow(a,proj(normalTips[i]),'#6884b8',2.4);
      disk(a,5.5,ink);
    });
    ellipsoid(origin,[.97*scale[0],.54*scale[1],.225*scale[2]],fixed?rest.basis:basis,view,zoom);
    const ends=axisTips.map(proj);
    ends.forEach((e,i)=>{segment(origin,e,'#fff9',6);arrow(origin,e,colors[i],3.8)});
    disk(origin,6,ink);
    // Keep labels away from endpoints and other text while orbiting.
    const occupied=[...screen, ...normalTips.map(proj), ...ends, origin].map(q=>[q[0],q[1],10]);
    function label(q,dir,txt,color,sz=24){
      let best, lowest=Infinity;
      const angle=Math.atan2(dir[1],dir[0]);
      for(const delta of [0,.52,-.52,1.05,-1.05,1.58,-1.58,2.6,-2.6,3.14]){
        const x=clamp(q[0]+cos(angle+delta)*25,25,w-25);
        const y=clamp(q[1]+sin(angle+delta)*24,17,h-17);
        let cost=Math.abs(delta)*3;
        for (const [a,b,r] of occupied)cost+=Math.max(0,r+12-Math.hypot(x-a,y-b))*5;
        if(cost<lowest){best=[x,y];lowest=cost;}
      }
      occupied.push([...best,20]);
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=sz+'px "Cambria Math", math';
      txt=String.fromCodePoint(0x1d482+txt.charCodeAt(0)-97)+txt.slice(1);
      ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='#f0f3eeed';ctx.strokeText(txt,...best);
      ctx.fillStyle=color;ctx.fillText(txt,...best);
    }
    label(origin,[-.5,1],'p',ink);
    ends.forEach((e,i)=>label(e,sub(e,origin),'xyz'[i],colors[i],27));
    const ids=['₁','₂','₃'];
    screen.forEach((v,i)=>{
      label(v,sub(v,origin),'v'+ids[i],ink);
      const e=proj(normalTips[i]);
      label(e,sub(e,v),'n'+ids[i],'#496b9e',22);
    });
    $('scale').textContent=['底边','高','法向'].map((s,i)=>s+' × '+scale[i].toFixed(2)).join('  ');
    $('orientation').textContent=fixed?'对照：椭球保留初始朝向，三轴仍随网格更新。':'橙色椭球随局部轴旋转，细蓝箭头为顶点法线。';
  }
  const modes=[...document.querySelectorAll('[data-rotation]')];
  function setMode(lock) {
    fixed=lock;
    modes.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.rotation==='fixed')===lock)));
    draw();
  }
  modes.forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.rotation==='fixed')));
  function camera(side) {
    profile=side; yaw=side ? .25 : .47;pitch=side ? .05 : .65;
    $('profile').textContent=side?'斜视':'侧视';draw();
  }
  $('profile').onclick=()=>camera(!profile);
  $('reset-pose').onclick=()=>{pose.value=0;camera(false);setMode(false)};
  mesh.ondblclick=()=>camera(false);
  let drag=null;
  mesh.addEventListener('pointerdown',e=>{
    if(drag)return;
    mesh.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch};
  });
  mesh.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return;
    const sensitivity=4.5/mesh.getBoundingClientRect().width;
    yaw=drag.yaw+(e.clientX-drag.x)*sensitivity;
    pitch=clamp(drag.pitch+(e.clientY-drag.y)*sensitivity,-1.47,1.47);
    draw();
  });
  mesh.addEventListener('lostpointercapture',()=>{drag=null});
  for(const type of ['touchstart','touchend']) mesh.addEventListener(type,e=>e.stopPropagation(),{passive:true});
  pose.addEventListener('input',draw);
  pose.addEventListener('pointerup',()=>pose.blur());
  draw();


  // Two identical triangular patches, seen with the same orthographic camera.
  // A finite isodensity surface visualizes coverage, not the final splat opacity.
  const patch=$('patch'), pen=patch.getContext('2d');
  const length=$('length'), height=$('altitude');
  function drawPatch() {
    const sx=length.valueAsNumber/100,sy=height.valueAsNumber/100;
    const ratios=compensation(sx,sy);
    const sz=ratios[2],raw=1/(sx*sy);
    $('ratio-x').value=sx.toFixed(2)+' ×';
    $('ratio-y').value=sy.toFixed(2)+' ×';
    $('normal-ratio').textContent=sz.toFixed(2)+' ×';
    $('inverse-area').textContent=raw.toFixed(2);
    $('limit-state').textContent=raw<.5?'取下限':raw>1.5?'取上限':'范围内';
    $('area').textContent=(sx*sy).toFixed(2)+' ×';
    pen.setTransform(2,0,0,2,0,0);
    pen.clearRect(0,0,860,342);
    const angle=.85;
    const camera=[[1,0,0],[0,-sin(angle),-cos(angle)],[0,-cos(angle),sin(angle)]];
    function sample(center,axes){
      const width=214*sx, h=180*sy*sin(angle);
      const top=133-h/2;
      const positions=[];
      for(let j=0;j<=8;j++){
        for(let i=0;i<=j;i++){
          positions.push([center+(i-j/2)*width/8,top+j*h/8]);
        }
      }
      pen.beginPath();pen.moveTo(center,top);pen.lineTo(center-width/2,top+h);
      pen.lineTo(center+width/2,top+h);pen.closePath();
      pen.fillStyle='#75b8ad';pen.fill();pen.strokeStyle='#49877b';pen.lineWidth=2;pen.stroke();
      const radii=[16.1*axes[0],16.1*axes[1],5.8*axes[2]];
      // Render the kernel once for this layer and reuse it at each projected center.
      const shift=Math.ceil(Math.max(...radii))+2;


      ellipsoid(null,radii,[[1,0,0],[0,1,0],[0,0,1]],camera,1);

      for(const [x,y] of positions)pen.drawImage(tile,x-shift,y-shift,2*shift,2*shift);
      pen.fillStyle='#172f3d';
      for(const [x,y] of positions){pen.beginPath();pen.arc(x,y,1.6,0,2*PI);pen.fill();}
      pen.beginPath();pen.moveTo(center-154,302);pen.lineTo(center+155,302);pen.strokeStyle='#aabdb3';pen.lineWidth=1;pen.stroke();
      pen.setLineDash([4,3]);pen.beginPath();pen.ellipse(center,302,50,17,0,0,2*PI);
      pen.strokeStyle='#627e73';pen.lineWidth=1.5;pen.stroke();pen.setLineDash([]);
      pen.beginPath();pen.ellipse(center,302,50*axes[0],17*axes[2],0,0,2*PI);
      pen.fillStyle='#e6a06390';pen.fill();pen.strokeStyle='#aa5326';pen.lineWidth=2;pen.stroke();
      pen.textBaseline='middle';pen.fillStyle='#455f61';pen.font='16px "Lab Sans SC",sans-serif';
      pen.textAlign='left';pen.fillText('侧面',center-160,286);
      pen.textAlign='right';pen.fillText('厚度 × '+axes[2].toFixed(2),center+164,286);
    }
    sample(215,[1,1,1]);sample(645,ratios);
    pen.beginPath();pen.moveTo(430,14);pen.lineTo(430,328);pen.strokeStyle='#ccd7d0';pen.lineWidth=1;pen.stroke();
  }
  [length,height].forEach(el=>{
    el.addEventListener('input',drawPatch);
    el.addEventListener('pointerup',()=>el.blur());
  });
  document.querySelectorAll('[data-strain]').forEach(button=>{
    button.onclick=()=>{
      const [x,y]=button.dataset.strain.split(',');
      length.value=x; height.value=y; drawPatch();
    };
  });
  drawPatch();
})();
