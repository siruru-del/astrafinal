/* V8.7 - one-pass physical-pixel map and sprite rendering. Geometry and game logic remain in V8.6. */
'use strict';
// Crop the source to the visible viewport, including a small sampling margin.
// All calculations use the exact camera transform used by the input system.
function visibleDraw87(c,im,x,y,w,h){
 const t=c.getTransform(),s=t.a,sy=t.d;if(s<=0||sy<=0||t.b||t.c){c.drawImage(im,x,y,w,h);return;}
 const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;if(!iw||!ih)return;
 const left=Math.max(0,Math.floor(((-t.e/s-x)/w)*iw)-4),right=Math.min(iw,Math.ceil((((c.canvas.width-t.e)/s-x)/w)*iw)+4);
 const top=Math.max(0,Math.floor(((-t.f/sy-y)/h)*ih)-4),bottom=Math.min(ih,Math.ceil((((c.canvas.height-t.f)/sy-y)/h)*ih)+4);
 if(right<=left||bottom<=top)return;
 c.drawImage(im,left,top,right-left,bottom-top,x+left*w/iw,y+top*h/ih,(right-left)*w/iw,(bottom-top)*h/ih);
}
function grade87(r){const q=restorationRatio84(r);return SPECIAL.has(r)||q>=.9999?'none':`brightness(${(.86+.14*q).toFixed(3)}) saturate(${(.83+.17*q).toFixed(3)})`;}
const frame87={canvas:document.createElement('canvas'),im:null,key:'',hits:0,misses:0};
function background87(c,im,r){
 const t=c.getTransform(),cv=frame87.canvas,w=c.canvas.width,h=c.canvas.height,grade=grade87(r),key=[w,h,t.a,t.d,t.e,t.f,grade].join('/');
 if(frame87.im===im&&frame87.key===key){frame87.hits++;return cv;}
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
 const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.setTransform(t.a,0,0,t.d,t.e,t.f);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.filter=grade;visibleDraw87(g,im,0,0,W,H);g.filter='none';g.setTransform(1,0,0,1,0,0);
 frame87.im=im;frame87.key=key;frame87.misses++;return cv;
}
// At a given camera position use exactly the same sampled pixels for base and clipped foreground.
// During a gate slide, the transformed door panels need a separate cropped draw.
drawMapImage80=function(c,im,x,y,w,h,r){if(!imgReady(im))return;const t=c.getTransform(),cam=world7.cam;const base=im===loadImage(WORLD80[r].src)&&x===0&&y===0&&w===W&&h===H&&cam&&Math.abs(t.a-cam.s)<1e-7&&Math.abs(t.e-cam.ox)<1e-7&&Math.abs(t.f-cam.oy)<1e-7;
 c.save();if(base){const cv=background87(c,im,r);c.setTransform(1,0,0,1,0,0);c.filter='none';c.imageSmoothingEnabled=false;c.drawImage(cv,0,0);}else{c.filter=grade87(r);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';visibleDraw87(c,im,x,y,w,h);}c.restore();};
foreground83=function(c,o,m,r){if(!o.poly){if(o.src)drawMapImage80(c,loadImage(o.src),o.x,o.y,o.w,o.h,r);return;}const im=loadImage(m.src);if(!imgReady(im))return;
 const cv=background87(c,im,r);c.save();c.beginPath();o.poly.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();c.setTransform(1,0,0,1,0,0);c.filter='none';c.imageSmoothingEnabled=false;c.drawImage(cv,0,0);c.restore();};
// Limit decoded 24MP images and release the old full-map color-grade canvas.
const load87=loadImage;loadImage=function(path){const im=load87(path);if(mapPaths86.has(path)){while(mapCache86.size>2){const k=mapCache86.keys().next().value;mapCache86.delete(k);delete images7[k];}if(graded85)graded85=null;}return im;};
// Pre-sample each sprite to its physical destination size once; place it on the device pixel grid.
// The visible shoe row is 375 of 384 for every frame. No detached leg drawing.
const spriteRaster87=new Map();let spriteBytes87=0;
function spriteFrame87(im,name,dir,step,w,h,tone){const key=[name,dir,step,w,h,tone].join('/');let obj=spriteRaster87.get(key);if(obj&&obj.im===im){spriteRaster87.delete(key);spriteRaster87.set(key,obj);return obj.cv;}if(obj){spriteBytes87-=obj.bytes;spriteRaster87.delete(key);}
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d'),sw=im.naturalWidth/3,sh=im.naturalHeight/4;g.imageSmoothingEnabled=w<=sw&&h<=sh;g.imageSmoothingQuality='high';g.filter=tone;g.drawImage(im,step*sw,dir*sh,sw,sh,0,0,w,h);obj={cv,im,bytes:w*h*4};spriteRaster87.set(key,obj);spriteBytes87+=obj.bytes;while((spriteRaster87.size>180||spriteBytes87>24000000)&&spriteRaster87.size>1){const k=spriteRaster87.keys().next().value;spriteBytes87-=spriteRaster87.get(k).bytes;spriteRaster87.delete(k);}return cv;}
drawSprite=function(c,name,x,y,dir,step,scale){const im=sprite(name),h=88*scale,w=h*80/96,r=world7.room;if(!imgReady(im))return;const t=c.getTransform(),sx=x*t.a+t.e,sy=y*t.d+t.f,ww=Math.max(1,Math.round(w*t.a)),hh=Math.max(1,Math.round(h*t.d));
 if(sx+ww/2<0||sx-ww/2>c.canvas.width||sy+12<0||sy-hh>c.canvas.height)return;
 const mono=SPECIAL.has(r);c.save();c.translate(x,y);c.scale(1,.36);const g=c.createRadialGradient(0,-2,0,0,-2,22*scale);g.addColorStop(0,mono?'rgba(0,0,0,.46)':'rgba(27,19,35,.40)');g.addColorStop(.55,'rgba(13,10,22,.20)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-24*scale,-25*scale,48*scale,50*scale);c.restore();
 const tone=mono?(r==='secret'||r==='chaosCorridor'?'saturate(.72) brightness(.91)':'saturate(.84)'):'none',frame=saved.settings.reduce?1:step,cv=spriteFrame87(im,name,dir,frame,ww,hh,tone);
 c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.filter='none';c.drawImage(cv,Math.round(sx-ww/2),Math.round(sy-hh*376/384));c.restore();};
if(window.qa80)window.qa87={raster:()=>({width:frame87.canvas.width,height:frame87.canvas.height,hits:frame87.hits,misses:frame87.misses,maps:mapCache86.size,sprites:spriteRaster87.size,spriteBytes:spriteBytes87}),map:()=>({w:loadImage(map80().src).naturalWidth,h:loadImage(map80().src).naturalHeight}),sprite:()=>({w:sprite('player').naturalWidth,h:sprite('player').naturalHeight})};
