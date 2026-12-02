/* V8.3: original-image foreground masks, restrained ambient light, and two gate animations. */
'use strict';
function foreground83(c,o,m,r){
 if(!o.poly){if(o.src)drawMapImage80(c,loadImage(o.src),o.x,o.y,o.w,o.h,r);return;}
 const im=loadImage(m.src);if(!imgReady(im))return;
 c.save();c.beginPath();o.poly.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();drawMapImage80(c,im,0,0,W,H,r);c.restore();
}
const gates83={
 corridor:{x:824,y:438,poly:[[764,519],[764,435],[774,408],[794,386],[824,370],[854,386],[874,408],[884,435],[884,519]],tone:'#e7e7e7',duration:2400},
 chaosCorridor:{x:832,y:365,poly:[[743,466],[743,343],[755,299],[781,270],[829,243],[876,270],[901,299],[917,343],[917,466]],tone:'#d2d2d2',duration:2400}
};
function pathPoly83(c,p){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();}
function pulse83(c,x,y,rx,ry,color,a){c.save();c.translate(x,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(${color},${a})`);g.addColorStop(.35,`rgba(${color},${a*.45})`);g.addColorStop(1,`rgba(${color},0)`);c.fillStyle=g;c.fillRect(-rx,-rx,rx*2,rx*2);c.restore();}
function gateVisual83(c,t){const r=world7.room,g=gates83[r];if(!g||gateDone80||!gate80)return;const im=loadImage(map80().src);if(!imgReady(im))return;const p=clamp80((t-gate80)/(saved.settings.reduce?1:g.duration),0,1),e=p*p*(3-2*p),shift=(r==='corridor'?61:87)*e;let xs=g.poly.map(v=>v[0]),ys=g.poly.map(v=>v[1]),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys),mid=(xmin+xmax)/2;
 c.save();pathPoly83(c,g.poly);c.clip();
 const gradient=c.createLinearGradient(0,ymin,0,ymax);gradient.addColorStop(0,'#111114');gradient.addColorStop(.7,r==='corridor'?'#434348':'#09090b');gradient.addColorStop(1,r==='corridor'?'#99999b':'#303032');c.fillStyle=gradient;c.fillRect(xmin,ymin,xmax-xmin,ymax-ymin);
 pulse83(c,mid,ymax-14,90,115,r==='corridor'?'230,230,230':'159,159,166',e*.52);
 for(const side of [-1,1]){c.save();c.translate(side*shift,0);pathPoly83(c,g.poly);c.clip();c.beginPath();c.rect(side<0?xmin:mid,ymin,(xmax-xmin)/2,ymax-ymin);c.clip();drawMapImage80(c,im,0,0,W,H,r);c.restore();}
 c.restore();
}
gateVisual80=gateVisual83;
function ambient83(c,t,r){if(saved.settings.reduce)return;let phase=(Math.sin(t/1350)+1)/2,slow=t/8000;
 if(r==='lobby'){pulse83(c,824,421,105,101,'231,206,255',.035+phase*.064);const a=slow;let x=824+111*Math.cos(a),y=421+43*Math.sin(a);pulse83(c,x,y,13,13,'255,231,184',.17);}
 else if(r==='roof'){pulse83(c,1040,164,57,46,'252,216,157',.036+phase*.064);}
 else if(r==='darkroom'){for(const [x,y] of [[1110,210],[1236,244],[1358,276]])pulse83(c,x,y,55,44,'254,114,89',.024+phase*.044);}
 else if(r==='temple'){pulse83(c,824,289,89,140,'245,245,245',.03+phase*.075);pulse83(c,824,451,105,23,'238,238,238',.022+phase*.06);}
 else if(r==='secret'){pulse83(c,824,455,103,83,'202,202,206',.014+phase*.055);}
 else if(gates83[r]&&!gate80){const g=gates83[r],d=dist(world7.x,world7.y,g.x,g.poly[0][1]);if(d<240){pulse83(c,g.x,g.y,32,58,'232,232,232',(.02+phase*.03)*(1-d/260));}}
}
// World positions correspond to the visible floor, not window or wall coordinates.
scaleAt=function(y){let r=world7.room;
 if(r==='lobby')return (y<305?56:y<620?56+(y-305)*.045:72+(y-620)*.052)/88;
 if(r==='corridor'||r==='chaosCorridor')return clamp80(37+(y-475)*.112,36,89)/88;
 if(r==='passage'||r==='east')return clamp80(73+(y-420)*.043,67,96)/88;
 if(r==='darkroom')return clamp80(66+(y-280)*.05,63,96)/88;
 return clamp80(68+(y-500)*.055,60,94)/88;
};
