'use strict';
// V7.5 — scene graph, separate props, and an in-world observation partner.
// No edits to data.js, models.js or the original arena are needed.
const PROPS75={};
const propSpecs75={
 lobby:[['case',315,735,'첫 방문객의 전시함','아주 오래된 입장권과 운석 표본이 남아 있다. 사진관이 처음 문을 열었던 밤의 기록이다.',.94],['case',1333,735,'마지막 방문객의 전시함','표본 옆에 아직 날짜가 적히지 않은 작은 기록 카드가 있다. 새로운 상영이 시작되면 채워 넣을 자리다.',.94],['plant',260,826,'창가의 화분','누군가 마지막으로 물을 준 날짜가 19:47의 일지 옆에 적혀 있다.',.84],['plant',1388,826,'창가의 별꽃','빛이 돌아오면 잎의 끝이 조금씩 밝아지는 것 같다.',.84]],
 darkroom:[['filmcan',445,770,'하린의 필름 통','같은 날에 찍어도 관측 위치가 다르면 다른 기록이 될 수 있다. 두 통의 라벨을 따로 붙여 두었다.',.84],['film',1190,700,'필름 건조대','아직 마르지 않은 한 장에는 관측 장소를 적을 빈칸이 남아 있다.',1],['camera',640,337,'현상 전 촬영 장치','필름을 분류할 때 원본 날짜를 지우지 않겠다는 하린의 약속이 적혀 있다.',.8]],
 roof:[['telescope',900,760,'보조 망원경','주 망원경이 사용 중인 날에도 별을 관측할 수 있도록 준비한 작은 장비다.',.95],['lantern',470,590,'옥상 바람등','이 작은 등불은 관측 기록을 쓰는 손만 밝혀 준다.',.72],['bookstand',1080,684,'밤하늘 안내표','관측 일지에는 방향과 날짜, 관측 위치를 함께 남긴다.',.77]],
 archive:[['crate',600,520,'미분류 사진 상자','관측 시각과 장소를 아직 확인하지 못한 사진을 이 상자에 따로 보관한다.',.74],['bookstand',910,650,'새 기록사 열람석','시엘이라는 이름이 붙은 작은 열람대. 새 기록이 쌓일 때마다 민이 정리해 둘 자리다.',.8]],
 prep:[['camera',765,735,'시엘의 촬영 키트','필름 두 통과 카메라, 작은 수첩. 오늘부터 이 장비의 주인은 시엘이다.',.85],['crate',1180,586,'여분 장비 상자','오래 사용한 렌즈도 깨끗이 닦으면 다시 쓸 수 있다.',.8]],
 passage:[['photo',650,700,'첫 사진관 액자','이 액자는 V6 시대의 사진을 기억하기 위해 놓아 두었다. 가까운 회랑의 옛 사진도 살펴보자.',.8],['lantern',1175,535,'회랑의 오래된 등불','아직 어두운 사진 앞에서 누군가 한참 멈춰 섰던 흔적.',.8]],
 stairs:[['plant',1075,820,'계단참 별꽃','계단을 오르던 사람들은 여기에서 잠시 숨을 골랐다고 한다.',.68],['lantern',485,551,'난간의 안내등','발밑을 밝히는 낮은 조명. 밤의 관측관으로 가는 길이다.',.7]],
 corridor:[['shard',700,770,'빛이 지워진 파편','표면에서 어떤 색도 찾을 수 없다. 가만히 바라보면 희미한 별 모양만 남는다.',.66]],
 temple:[['monolith',1075,800,'문 앞의 무명 비석','아홉 기록과 세 해석이 연결될 때까지 문은 침묵한다.',.78],['monolith',573,800,'대칭의 비석','이곳에서는 설명보다 오래 바라보는 일이 먼저다.',.78]],
 secret:[['shard',575,760,'떠 있는 기억 조각','정답도 점수도 없는 빛의 조각. 이제 이 공간은 너의 선택을 기다린다.',.9],['shard',1073,760,'또 하나의 기억 조각','잊힌 천문관의 기록은 끝났지만, 너의 탐험은 끝나지 않았다.',.9]],
 solar:[['orrery',610,685,'달과 태양의 모형','관측 위치에서 달과 태양을 바라보는 방향을 다시 생각해 보자.',.68]],
 shadow:[['filmcan',665,690,'두 필름의 보관함','어느 관측자의 필름도 버리지 않았다. 관측 장소부터 확인하자.',.72]],
 lunar:[['photo',625,670,'붉은 달의 액자','망인 날의 달 사진과 월식 사진을 함께 전시하려던 자리다.',.72]],
 lens:[['camera',650,700,'렌즈 교체대','겉보기 크기와 실제 크기를 구별하기 위한 사진 장치.',.7]],
 motion:[['clock',620,682,'촬영 시각의 시계','연속 촬영의 날짜와 간격을 확인할 수 있도록 마련했다.',.7]],
 mars:[['orrery',650,687,'이중 공전 모형','두 행성은 계속 같은 방향으로 공전한다. 관측자의 자리가 달라질 수 있다.',.76]],
 elongation:[['telescope',620,675,'방향 비교 장치','태양에서의 방향과 지구에서 바라본 방향을 혼동하지 않도록 만든 작은 모형이다.',.72]],
 alignment:[['orrery',650,690,'배치 기록대','관측자의 자리를 먼저 확인하면 사진 이름표를 올바르게 분류할 수 있다.',.73]],
 atlas:[['bookstand',640,685,'행성 도감 열람대','행성의 궤도를 기준으로 다시 정리할 새 장부가 놓여 있다.',.72]],
 lounge:[['plant',640,688,'미라의 별꽃 화분','일이 끝난 뒤 미라는 이 화분 옆에서 차를 마신다. 지금은 시엘의 자리도 비어 있다.',.74]]
};
function addProp75(r,spec,i){let [type,tx,ty,label,desc,sz]=spec;const map=ROOMMAP[r];if(!map)return;let spots=[];for(let d=0;d<=100;d+=10)for(let a=0;a<12;a++){let q=[tx+Math.cos(a*Math.PI/6)*d,ty+Math.sin(a*Math.PI/6)*d];spots.push(q);}
 const used=PROPS75[r]||[];const pos=spots.find(([x,y])=>walkable(x,y,r)&&walkable(x,y+15,r)&&walkable(x-12,y,r)&&walkable(x+12,y,r)&&map.objects.every(o=>dist(x,y,o[1],o[2])>53)&&(!map.npc||dist(x,y,...map.npc)>54)&&used.every(o=>dist(x,y,o.x,o.y)>70));
 if(!pos)return;let [x,y]=pos;let id=`prop75-${r}-${i}`,mono=SPECIAL.has(r);const item={id,type,x,y,size:sz,src:`art/props75/${type==='film'?'film-stand':type}.png`,mono,flip:r==='lobby'&&x>824};(PROPS75[r]??=[]).push(item);
 // Adjacent interaction point. Collision only for furniture in open rooms; small corridor decor stays nonblocking.
 const q=nearestValid(x,y+26,r);map.objects.push([id,q[0],q[1],label,'detail',desc]);
 if(!SPECIAL.has(r)&&!LINK73.has(r)&&!['archive','roof'].includes(r)&&[[-17,0],[17,0],[0,-10],[0,10]].every(([dx,dy])=>walkable(x+dx,y+dy,r)))map.holes=(map.holes||[]).concat([[[x-16,y],[x,y-10],[x+16,y],[x,y+10]]]);
}
for(const [r,items] of Object.entries(propSpecs75))if(!LAYERS75[r])items.forEach((s,i)=>addProp75(r,s,i));
// The architecture is static; furniture, props, characters, and motion are separate scene nodes.
function roomLight75(r){let tasks=M7.filter(m=>m.room===r);return tasks.length?tasks.filter(m=>progress().done[m.id]).length/tasks.length:doneCount()/9;}
function glow75(c,x,y,radius,col,alpha){c.save();c.globalAlpha=alpha;let g=c.createRadialGradient(x,y,1,x,y,radius);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-radius,y-radius,2*radius,2*radius);c.restore();}
function tinyStar75(c,x,y,s,col){c.fillStyle=col;c.fillRect(x-s,y,2*s+1,1.6);c.fillRect(x,y-s,1.6,2*s+1);}
function atmosphere75(c,r,t,light){const tt=saved.settings.reduce?0:t/1000;
 if(r==='lobby'){
  let x=824,y=246;glow75(c,x,y,88,'#ffd8a4',.20+.13*light+.06*Math.sin(tt*1.4));
  c.save();c.strokeStyle=`rgba(253,223,150,${.18+.25*light})`;c.lineWidth=1.6;c.beginPath();c.ellipse(x,y,96,31,-.36+tt*.13,0,Math.PI*2);c.stroke();for(let j=0;j<3;j++){let a=tt*.52+j*Math.PI*2/3;tinyStar75(c,x+Math.cos(a)*92,y+Math.sin(a)*37,2,'#f9dfaf');}c.restore();
 }
 if(r==='darkroom'){for(let [x,y] of [[1069,251],[1250,314],[1342,372]])glow75(c,x,y,46,'#fb5b43',.11+.05*Math.sin(tt*1.4+x));}
 if(SPECIAL.has(r)){
  if(r==='secret'){c.save();c.strokeStyle=`rgba(231,233,241,${.18+.15*Math.sin(tt*.8)})`;c.lineWidth=2;c.translate(824,710);c.rotate(tt*.10);c.beginPath();c.ellipse(0,0,153,42,0,0,Math.PI*2);c.stroke();for(let i=0;i<6;i++){let a=i*Math.PI/3;tinyStar75(c,153*Math.cos(a),42*Math.sin(a),3,'#d6d7df');}c.restore();}
  if(r==='temple')glow75(c,824,401,120,'#ffffff',.09+.065*Math.sin(tt*.7));
 }
 if(!saved.settings.reduce){c.save();c.globalAlpha= SPECIAL.has(r)?.28:.30+.24*light;for(let i=0;i<(SPECIAL.has(r)?12:24);i++){let x=(i*149+91+tt*(4+i%4))%W,y=(i*83+150+Math.sin(tt*.24+i)*24)%H;let v=(Math.sin(tt*.7+i*2)+1)*.5;if(v>.5)tinyStar75(c,x,y,i%7===0?2:1,SPECIAL.has(r)?'#ccd0d9':'#efcf9f');}c.restore();}
}
function drawProp75(c,o,t,ratio){let im=loadImage(o.src);if(!imgReady(im))return;let h=112*o.size,w=h*86/104,tt=saved.settings.reduce?0:t/1000;let y=o.y-(o.type==='shard'?5+5*Math.sin(tt*.85+o.x):0);
 c.save();c.globalAlpha=.35;c.fillStyle='#171321';c.beginPath();c.ellipse(o.x,o.y,21*o.size,7*o.size,0,0,Math.PI*2);c.fill();c.restore();
 c.save();c.imageSmoothingEnabled=false;c.filter=o.mono?'grayscale(1)':ratio<1?`brightness(${.77+.23*ratio}) saturate(${.80+.20*ratio})`:'none';if(o.flip){c.translate(o.x,y);c.scale(-1,1);c.drawImage(im,-w/2,-h*101/104,w,h);}else c.drawImage(im,o.x-w/2,y-h*101/104,w,h);c.restore();
 if(o.type==='lantern')glow75(c,o.x,y-h*.32,30*o.size,o.mono?'#eeeeee':'#ffc581',.18+.08*Math.sin(tt*1.4+o.x));
 if(o.type==='orrery'){let cx=o.x,cy=y-h*.64;c.save();c.strokeStyle=`rgba(245,211,150,${.35+.22*ratio})`;c.beginPath();c.ellipse(cx,cy,w*.26,w*.11,tt*.20,0,Math.PI*2);c.stroke();tinyStar75(c,cx+Math.cos(tt*.9)*w*.22,cy+Math.sin(tt*.9)*w*.09,2,'#ffe4ad');c.restore();}
 if(o.type==='shard'||o.type==='monolith')glow75(c,o.x,y-h*.57,37*o.size,'#e5e8f3',.14+.11*Math.sin(tt*1.1));
 if(o.type==='film'){for(let j=0;j<3;j++){let pic=loadImage(`art/props75/film-photo-${j}.png`);if(!imgReady(pic))continue;c.save();c.translate(o.x-w/2+(23+j*15+7)*w/86,y-h*101/104+36*h/104);c.rotate(saved.settings.reduce?0:Math.sin(tt*1.25+j*1.2)*.09);c.filter=ratio<1?`brightness(${.77+.23*ratio}) saturate(${.80+.20*ratio})`:'none';c.drawImage(pic,-7*w/86,0,14*w/86,21*h/104);c.restore();}}
}
function renderDepth75(c,r,actors,t){const layer=LAYERS75[r],ratio=SPECIAL.has(r)?1:roomLight75(r);atmosphere75(c,r,t,ratio);
 let nodes=actors.map(a=>({depth:a.y,draw:()=>drawSprite(c,a.name,a.x,a.y,a.dir,a.step,scaleAt(a.y))}));
 if(layer)for(const o of layer.objects){nodes.push({depth:o.depth,draw:()=>{let src=o.src;if(o.animated&&o.type==='detail'){let n=saved.settings.reduce?0:Math.floor(t/650)%3;let orbital=src.includes('orbit1');src=orbital?`art/detail751/orbit${n+1}.png`:`art/detail751/orb${n+1}.png`;}let im=loadImage(src);if(!imgReady(im))return;if(src.startsWith('art/props753/')){c.save();c.globalAlpha=.19;c.fillStyle='#151120';c.beginPath();c.ellipse(o.anchor[0],o.anchor[1]-1,Math.max(10,o.w*.29),Math.max(3,o.h*.035),0,0,Math.PI*2);c.fill();c.restore();}c.save();c.imageSmoothingEnabled=false;if(ratio<1)c.filter=`brightness(${.77+.23*ratio}) saturate(${.80+.20*ratio})`;c.drawImage(im,o.x,o.y,o.w,o.h);c.restore();if(o.type==='device'||o.type==='tea'||o.type==='desk'){let px=o.x+o.w*.62,py=o.y+o.h*.21;glow75(c,px,py,35,o.type==='device'?'#fad18a':'#efb780',.13+.12*ratio+(saved.settings.reduce?0:.045*Math.sin(t/700+px)));if(o.type==='device'&&['mars','alignment','atlas','elongation','motion'].includes(r)){let a=saved.settings.reduce?0:t/1500;let cx=o.x+o.w*.53,cy=o.y+o.h*.45;c.save();c.strokeStyle='#efca8755';c.beginPath();c.ellipse(cx,cy,25,10,-.3,0,Math.PI*2);c.stroke();tinyStar75(c,cx+25*Math.cos(a),cy+10*Math.sin(a),2,'#f8d6a0');c.restore();}}}});}
 for(const o of PROPS75[r]||[])nodes.push({depth:o.y,draw:()=>drawProp75(c,o,t,ratio)});
 nodes.sort((a,b)=>a.depth-b.depth).forEach(n=>n.draw());
}
// NPC entry and actual movement. Reuse the existing collision-aware route solver without changing the player's route.
let companion75=null;
function routeNPC75(a,b){if(dist(...a,...b)<5)return [];if(lineOK(a,b))return [b];const savedRoute=world7.route,savedPending=world7.pending,savedX=world7.x,savedY=world7.y,savedKeys=new Set(world7.keys),oldToast=toast7;let result=[];try{world7.x=a[0];world7.y=a[1];toast7=()=>{};routeTo(...b);result=world7.route.slice();}finally{toast7=oldToast;world7.x=savedX;world7.y=savedY;world7.route=savedRoute;world7.pending=savedPending;world7.keys.clear();for(const k of savedKeys)world7.keys.add(k);}return result;}
function initCompanion75(r){if(companion75?.room===r)return;if(companion75)delete roomObjectCache[companion75.room];companion75=null;if(!INFO74[r]?.mid)return;delete roomObjectCache[r];let n=roomObjects().find(o=>o.id==='npc');if(!n)return;let target=[n.x,n.y],sp=ROOMMAP[r].spawn,port=roomObjects().find(o=>o.type==='portal');let a=null,path=[];const ex=port?.x||sp[0],ey=port?.y||sp[1];for(const off of [[-105,0],[105,0],[-125,18],[125,18],[-85,40],[85,40],[-90,-10],[90,-10],[-56,0],[56,0],[-25,8]]){let q=nearestValid(ex+off[0],ey+off[1],r);if(dist(...q,world7.x,world7.y)<Math.max(72,47*scaleAt(ey)))continue;let rt=routeNPC75(q,target);if(rt.length){a=q;path=rt;break;}}if(!a){a=nearestValid(ex-25,ey+8,r);path=routeNPC75(a,target);if(!path.length)a=target;}
 n.x=a[0];n.y=a[1];companion75={room:r,npc:n,x:a[0],y:a[1],dir:0,step:1,moving:!!path.length,route:path,pending:null,elapsed:0,entry:true,callUntil:0};}
const oldHub75=hub7;hub7=function(){const out=oldHub75();if(mode==='story'&&isExplore())initCompanion75(world7.room);else companion75=null;return out;};
function nearDevice75(o,a){let candidates=[];for(let radius of [95,118,145,78,62])for(let ang of [Math.PI,Math.PI/2,0,-Math.PI/2,2.4,.6,-.6,-2.4]){let p=[o.x+Math.cos(ang)*radius,o.y+Math.sin(ang)*radius*.68];if(walkable(...p)&&dist(...p,world7.x,world7.y)>Math.max(62,42*scaleAt(p[1])))candidates.push(p);}
 candidates.sort((p,q)=>dist(...p,a.x,a.y)-dist(...q,a.x,a.y));for(let p of candidates){let path=routeNPC75([a.x,a.y],p);if(path.length||dist(...p,a.x,a.y)<6)return path;}return [];}
const oldInspect75=inspectObj;inspectObj=function(o){const a=companion75;if(o?.type==='mission'&&mode==='story'&&a?.room===world7.room){const m=M7.find(m=>m.id===o.id);if(m&&unlocked(m)){world7.route=[];world7.pending=null;world7.keys.clear();let path=nearDevice75(o,a);if(path.length&&dist(a.x,a.y,o.x,o.y)>95){a.pending=o.id;a.route=path;a.elapsed=0;a.moving=true;a.entry=false;return;}a.pending=null;a.route=[];a.moving=false;flag7('paired_'+m.id);return oldInspect75(o);}}
 if(a?.pending){a.pending=null;a.route=[];a.moving=false;}return oldInspect75(o);};
const oldUpdate75=updateWorld;updateWorld=function(t,dt){oldUpdate75(t,dt);let a=companion75;if(!a||a.room!==world7.room||!isExplore()||dlg.open)return;if(world7.pending==='npc'){a.moving=false;return;}
 if(a.pending&&(world7.keys.size||world7.route.length)){a.pending=null;a.route=[];a.moving=false;}
 if(a.route.length){let [tx,ty]=a.route[0],d=dist(a.x,a.y,tx,ty),speed=(a.pending?220:166)*dt;let dx=tx-a.x,dy=ty-a.y;if(d<=speed+1){a.x=tx;a.y=ty;a.route.shift();}else{a.x+=dx/d*speed;a.y+=dy/d*speed;}a.dir=Math.abs(dx)>Math.abs(dy)?dx>0?2:1:dy>0?0:3;a.step+=dt*8;a.moving=true;a.npc.x=a.x;a.npc.y=a.y;}else a.moving=false;
 if(a.pending){a.elapsed+=dt;if(!a.route.length||a.elapsed>5.5){let id=a.pending;a.pending=null;a.route=[];a.moving=false;flag7('paired_'+id);openMission(id);}}
};
function companionBubble75(c,t){let a=companion75;if(!a||a.room!==world7.room||!a.pending)return;let scale=scaleAt(a.y),y=a.y-128*scale;c.save();c.font='bold 16px Gowun Dodum, sans-serif';c.textAlign='center';let msg='같이 살펴보자!';let w=c.measureText(msg).width+22;c.fillStyle='#fff1dc';c.strokeStyle='#684f73';c.lineWidth=1.5;c.beginPath();c.roundRect(a.x-w/2,y-18,w,27,8);c.fill();c.stroke();c.fillStyle='#49334d';c.fillText(msg,a.x,y);c.restore();}
// Collaborative journal: each partner gives staged prompts; no answers or evidence are auto-filled.
const HELP75={
 e1:['삭이라는 날짜만 보고 일식을 판단할 수 있을까?','달이 지구와 태양 사이에 있을 때와 교점에서 벗어났을 때의 그림자를 비교해 봐.','두 기록에서 달의 그림자가 지구에 닿았는지 확인하자.'],
 e2:['같은 시각의 두 사진이 모두 맞을 가능성은 없을까?','그림자 속 관측자의 위치를 바꾸어, 태양 원반이 얼마나 가려지는지 살펴보자.','두 관측자의 위치와 보이는 모양을 한 쌍으로 읽어 보자.'],
 e3:['보름달 사진과 붉은 달 사진을 같은 날로 분류해도 될까?','달이 지구 그림자에 들어갈 때와 비켜갈 때를 차례로 기록해 줘.','망과 월식이 항상 동시에 생기는지, 두 장면을 근거로 판단하자.'],
 e4:['이 필름의 빛 고리는 왜 남아 있었을까?','시지름의 비를 바꾸어 어떤 원반이 더 커 보이는지 비교해 보자.','실제 크기와 사진 속 겉보기 크기를 구분해 기록하자.'],
 p1:['행성의 이동을 어떤 기준으로 비교해야 할까?','날짜를 바꾸어 배경 별에 대한 황경 변화의 방향을 기록해 보자.','황경이 증가하는 때와 감소하는 때를 나누어 읽어 보자.'],
 p2:['지구와 화성의 공전 방향은 변하지 않았는데, 사진 속 방향이 달라 보이는 이유는 뭘까?','지구에 선 관측자의 시선을 따라 두 시기의 화성 위치를 비교해 줘.','공전 방향과 지구에서 관측한 겉보기 방향을 구분해 설명하자.'],
 p3:['수성과 금성을 볼 수 있는 방향에는 어떤 차이가 있을까?','각 행성에서 지구 기준 이각을 비교해 보자. 실제 태양을 직접 관측하는 활동은 아니야.','두 행성의 최대 이각과 관측 방향을 구분해 보자.'],
 p4:['이름표가 떨어진 배치 사진을 어떻게 분류할까?','지구에서 태양과 행성을 잇는 시선이 어떤 관계인지 확인해 보자.','합·충과 내합·외합의 관측 방향을 기록과 대조하자.'],
 p5:['크기가 작다는 것과 지구보다 안쪽을 돈다는 것은 같은 뜻일까?','각 행성의 공전 궤도를 지구의 공전 궤도와 비교해 보자.','행성 분류의 기준을 네가 남긴 기록으로 설명하자.']
};
function partnerText75(){const m=lab.m,h=HELP75[m.id],n=lab.evidence.filter(Boolean).length;if(lab.phase===0)return m.story+' '+h[0];if(lab.phase===1)return n===m.slots.length?'필요한 장면이 모두 수첩에 남았어. 이제 두 기록의 차이가 왜 생겼는지 함께 읽어 보자.':n?`좋아, ${n}장 기록했어. ${h[1]}`:h[1];if(lab.phase===2)return lab.checked?(lab.wrong?'괜찮아. 틀린 답을 지우는 것보다, 관측 근거와 맞지 않는 부분을 찾는 게 중요해. '+h[2]:'관측과 해석이 연결됐어. 네 이름으로 기록을 남기자.'):h[2];return '오늘의 사진은 네가 직접 비교하고 설명해 되살린 기록이야.';}
function mountPartner75(){if(mode!=='story'||view!=='lab'||!lab||lab.phase===3)return;let box=main.querySelector('.partner75');if(!box){box=document.createElement('aside');box.className='partner75';box.setAttribute('aria-label','함께 관측하는 동료');const target=lab.phase===1?main.querySelector('.pad-leaf741 .evidence'):lab.phase===0?main.querySelector('.margin-letter741'):main.querySelector('.book-leaf741 .evidence');if(!target)return;if(lab.phase===0)target.replaceWith(box);else target.insertAdjacentElement('beforebegin',box);}
 let q=ROOMS7[lab.m.room];box.innerHTML=`<img src="${portrait(q.npc)}" alt=""><div class="partner-copy75"><strong>${esc(q.who)} <small>함께 관측 중</small></strong><p class="partner-speech75">${esc(partnerText75())}</p><button class="partner-button75" data-action="partner75:ask">동료에게 의견 묻기 <span>›</span></button></div>`;
}
const oldRender75=renderLab;renderLab=function(){const out=oldRender75();mountPartner75();return out;};
const oldCapture75=capture;capture=function(){const before=lab?.evidence.filter(Boolean).length;const out=oldCapture75();if(mode==='story'&&lab&&view==='lab'){if(lab.evidence.filter(Boolean).length>before)flag7('paired_record_'+lab.m.id);mountPartner75();}return out;};
const oldAction75=action;action=function(a){if(a==='partner75:ask'&&mode==='story'&&view==='lab'&&lab){let m=lab.m,p=ROOMS7[m.room].npc,h=HELP75[m.id],q=lab.phase===0?'내 생각을 먼저 남겨도 괜찮을까?':lab.phase===1?'어떤 조건부터 비교하면 좋을까?':'내 기록을 어떻게 읽어야 할까?';flag7('consulted_'+m.id);beginTalk74([makeLine74('player',q),makeLine74(p,lab.phase===0?h[0]+' 네 예상은 틀려도 괜찮아. 장비를 켜고 비교해 보자.':lab.phase===1?h[1]+' '+m.hint:h[2]+' '+m.hint,'함께 읽는 관측 수첩')]);return;}return oldAction75(a);};
