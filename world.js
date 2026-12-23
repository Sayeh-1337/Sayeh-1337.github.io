// Vector scenery is cached at display resolution. Actors are drawn in depth order.
const canvas = document.querySelector('canvas');
const pen = canvas.getContext('2d');
const backdrop = document.createElement('canvas');
let g = pen, W, H, scale, tone, narrow;
const tau = Math.PI*2;
const ink = '#060e1b';
const red = '#ff466e';
const paths = new Map();
function shape(d,fill,edge,width=1) {
  if (!paths.has(d)) paths.set(d,new Path2D(d));
  const path = paths.get(d);
  if (fill) { g.fillStyle=fill; g.fill(path); }
  if (edge) { g.lineWidth=width; g.strokeStyle=edge; g.stroke(path); }
}
function rect(x,y,w,h,color) {
  g.fillStyle=color; g.fillRect(x,y,w,h);
}
function oval(x,y,w,h,color,edge) {
  g.beginPath(); g.ellipse(x,y,w,h,0,0,tau);
  if (color) { g.fillStyle=color; g.fill(); }
  if (edge) { g.strokeStyle=edge; g.lineWidth=1.5; g.stroke(); }
}
function line(x,y,u,v,color,width=1) {
  g.beginPath(); g.moveTo(x,y); g.lineTo(u,v);
  g.strokeStyle=color; g.lineWidth=width; g.stroke();
}
function glow(x,y,size,color) {
  const light = g.createRadialGradient(x,y,0,x,y,size);
  light.addColorStop(0,color); light.addColorStop(1,color.slice(0,7)+'00');
  rect(x-size,y-size,2*size,2*size,light);
}
function fade(top,bottom,a,b) {
  const gradient=g.createLinearGradient(0,top,0,bottom);
  gradient.addColorStop(0,a); gradient.addColorStop(1,b);
  return gradient;
}
function place(x,y,s=1) {
  g.save(); g.translate(x,y); g.scale(s,s);
}
function text(str,x,y,color,size=14) {
  g.font='bold '+size+'px Consolas,monospace'; g.textAlign='center'; g.fillStyle=color; g.fillText(str,x,y);
}
function buildScene(index,color) {
  tone=color;
  const box=canvas.getBoundingClientRect();
  narrow=innerWidth<=720 && innerHeight>550;
  H=narrow?825:600;
  W=H*box.width/box.height;
  scale=Math.min(devicePixelRatio,2)*box.height/H;
  canvas.width=backdrop.width=Math.round(W*scale);
  canvas.height=backdrop.height=Math.round(H*scale);
  g=backdrop.getContext('2d');
  g.setTransform(scale,0,0,scale,0,0);
  let seed=71;
  function random() { seed=seed*16807%2147483647; return seed/2147483647; }
  rect(0,0,W,250,fade(0,250,'#030923',['#185487','#aa4739','#512591','#116578'][index]));
  const horizon=W*.72;
  glow(horizon,110,250,tone+'87');
  for(let i=0;i<140;i++) rect(random()*W,random()*165,1.5,1.5,'#ffffff80');
  if(index<2) {
    oval(horizon,102,62,62,fade(40,162,'#fff8c7',index?'#ff6243':'#57ecff'));
    for(let y=101;y<165;y+=8) rect(horizon-62,y,124,(y-90)/13,'#142542aa');
  }
  for(let layer=0;layer<3;layer++) {
    for(let x=-15;x<W;) {
      const width=15+random()*45;
      const y=60+layer*39+random()*74;
      rect(x,y,width,253-y,['#182c4b','#101e37','#091628'][layer]);
      rect(x+width*.67,y,width*.33,253-y,'#050f2066');
      if(random()<.32) {
        line(x+9,y,x+9,y-27,'#415576',2);
        oval(x+9,y-27,2,2,red);
      }
      for(let a=x+4;a<x+width-4;a+=8) for(let b=y+6;b<243;b+=10) {
        if(random()<.4) rect(a,b,4,3,random()<.8?tone+'76':'#ffaa68');
      }
      if(random()<.42) rect(x+1,y+3,2,32,tone);
      x+=width+3;
    }
  }
  if(index===1) {
    for(let x=50;x<W+70;x+=360) {
      place(x,243);
      shape('M-60 0Q-22-85-38-151H38Q22-85 60 0Z','#222433','#b67f59',2);
      for(let i=-3;i<=3;i++) line(i*10,-145,i*15,-2,'#533540',3);
      oval(0,-151,38,6,ink,tone);
      for(let i=0;i<8;i++) oval(i*6,-164-i*11,20+i*4,13+i*2,'#ffeaca24');
      for(let i=0;i<3;i++) {
        const y=-130-i*26;
        rect(92+i*32,y,18,-y,'#1d2636');
        rect(92+i*32,y+10,18,8,'#e25b4b');
        rect(92+i*32,y,18,3,tone);
      }
      g.restore();
    }
    for(let y=190;y<=224;y+=17) {
      rect(0,y,W,13,'#233348'); rect(0,y,W,3,'#94765a');
      for(let x=10;x<W;x+=70) rect(x,y-2,7,17,'#0b1323');
    }
  }
  if(index===2) {
    for(let x=W/2-360*Math.floor(W/720);x<W+100;x+=360) {
      place(x,123);
      glow(0,0,126,tone+'aa');
      for(let i=0;i<8;i++) { g.rotate(Math.PI/8); oval(0,0,83,36,null,'#e4d4ff99'); }
      shape('M0-52 40 0 0 52-40 0Z','#341877',tone,3);
      shape('M0-52 0 52-40 0Z','#a674fc');
      shape('M-40 0 0-17 40 0 0 52Z','#321658aa','#f5cfff');
      oval(0,100,85,12,'#211848',tone);
      g.restore();
    }
  }
  if(index===3) {
    rect(0,0,W,247,'#092338b5');
    for(let x=55;x<W+60;x+=180) {
      place(x,125);
      rect(-59,-102,118,212,'#0b1d31');
      rect(-47,-86,94,173,fade(-86,87,'#116b80','#1a4259'));
      glow(0,0,73,'#51f7be99');
      for(let y=-74;y<74;y+=7) {
        const v=Math.sin(y/19)*30;
        line(-v,y,v,y,'#9affe7aa',2);
        oval(v,y,3,3,'#ffffff'); oval(-v,y,3,3,tone);
      }
      for(const y of [-87,88]) rect(-47,y,94,4,tone);
      rect(-42,-84,7,170,'#e0ffff33');
      rect(73,-8,22,7,tone); rect(81,-15,7,22,tone);
      g.restore();
    }
  }
  rect(0,242,W,H-242,fade(242,H,'#142c44','#060e20'));
  rect(0,239,W,4,tone);
  rect(0,243,W,34,fade(243,277,tone+'45',tone+'00'));
  for(let i=-25;i<=25;i++) line(W/2+i*42,244,W/2+i*165,H,tone+'29');
  for(let y=257;y<H;y+=(y-215)*.28) line(0,y,W,y,tone+'34');
  for(let x=0;x<W;x+=115) {
    rect(x,218,6,23,'#081421'); rect(x,216,6,4,tone);
    rect(x,H-14,68,3,tone+'88');
  }
  rect(0,222,W,3,'#071427');
  g=pen;
  g.setTransform(scale,0,0,scale,0,0);
  g.lineJoin='round'; g.lineCap='round';
}

// Hood, illuminated eyes and segmented respirator reference the portfolio portrait.
function defender(x,y,s,t,walk,dir) {
  place(x,y,s);
  oval(0,0,34,7,'#00091899');
  g.scale(dir,1);
  const stride=walk?Math.sin(t*15)*10:0;
  for(const side of [-1,1]) {
    const foot=side*(15+stride);
    line(side*10,-38,foot,-7,ink,17);
    line(side*10,-34,foot,-12,'#284260',8);
    line(foot-3,-4,foot+9,-4,'#101829',10);
    line(foot-4,0,foot+12,0,tone,1.4);
  }
  g.translate(0,walk?Math.abs(stride)*.42:Math.sin(t*2.5)*1.5);
  shape('M-19-79Q-38-60-44-17L-30-24-26-14-7-48Z','#101831','#427396',1.6);
  shape('M-26-71-10-79H13L26-69 19-30 0-24-19-31Z','#17243c','#5281a1',2);
  shape('M-23-69 0-58 24-69 12-48 1-42-12-48Z','#35506c','#6985a8');
  shape('M-17-59 1-52 17-59 1-48Z',tone);
  for(const side of [-1,1]) {
    place(side*24,-63);
    g.scale(side,1);
    shape('M-7-6 6-7 14 8 9 28-2 26-6 12Z','#122137','#486482',1.5);
    line(0,15,9,17,tone,2);
    oval(3,27,7,7,'#080e20');
    g.restore();
  }
  shape('M-34-73-29-100Q-18-123 0-129Q19-125 29-101L34-76 16-61 0-58-20-63Z',fade(-129,-61,'#365578','#0c192b'),'#85cced',2);
  shape('M-26-88-17-102 1-114 22-100 28-87 17-66 1-60-17-69Z','#030812');
  shape('M-30-90-14-112 0-126-8-108Z','#7396bb');
  shape('M-20-87 0-81 21-87 16-69 1-61-15-69Z','#19293c','#b69762',1.5);
  for(let i=-2;i<=2;i++) line(i*5,-78,i*4,-67-Math.abs(i)*2,'#b28a52',2);
  g.shadowColor='#2573ff'; g.shadowBlur=12;
  shape('M-19-97-3-92-6-87-16-90ZM20-97 4-92 7-87 17-90Z','#a5faff','#1474ff',2);
  g.shadowBlur=0;
  rect(-33,-61,10,3,'#ef3650'); rect(-33,-58,10,3,'white'); rect(-33,-55,10,3,'#040611');
  g.restore();
}
function drone(x,y,t) {
  place(x,y+Math.sin(t*5)*4);
  glow(0,11,29,tone+'aa');
  for(const side of [-1,1]) {
    rect(side*20-5,-7,10,15,'#bfdfef');
    rect(side*20-4,9,8,5,tone);
    line(side*20-10,-10,side*20+10,-10,tone,2);
  }
  oval(0,0,17,14,'#ddecff','#245476');
  oval(0,1,13,8,ink);
  oval(2,1,5,5,tone); oval(3,0,2,2,'white');
  g.restore();
}
function foe(e,t) {
  place(e.x,e.y,e.size);
  oval(0,0,23,6,'#03091399');
  g.translate(0,-26+Math.sin(t*5+e.x/40)*3);
  const c=e.hit>0?'#fff':red;
  if(e.kind==='bot') {
    shape('M-21-14-11-23H12L21-14V13L12 20H-12L-21 13Z','#431b39',c,2);
    for(const sign of [-1,1]) {
      rect(sign*24-5,-8,10,24,'#823052'); rect(sign*24-4,15,8,5,c);
      line(sign*12,-22,sign*19,-33,c,2);
    }
    rect(-17,-12,34,16,ink); rect(-12,-7,24,5,c);
    for(let i=-1;i<=1;i++) rect(i*6,9,3,5,'#ffaf80');
  } else if(e.kind==='worm') {
    for(let i=5;i>=0;i--) {
      const x=(e.vx>0?-1:1)*i*8;
      oval(x,Math.sin(i+t*6)*7,16-i,16-i,'#441d53',i?'#d868ff':c);
    }
    rect(-8,Math.sin(t*6)*7-4,16,5,c);
  } else {
    g.rotate(t*.65);
    for(let i=0;i<10;i++) {
      g.rotate(tau/10);
      line(0,14,0,25,c,3); oval(0,25,4,4,c);
    }
    oval(0,0,18,18,'#72204b',c);
    oval(0,0,10,10,ink); oval(0,0,6,6,c);
  }
  g.restore();
}
