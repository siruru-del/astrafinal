/* ASTRA IX - final integration. Stable geometry, explicit restoration, durable story saves. */
'use strict';
const VERSION90='9.1 SUBMISSION';
// A versioned Cache Storage cache is an optimization, not a condition for play.
let assetCache90=null,cacheHits90=0,cacheMisses90=0,cacheErrors90=0;
async function assetResponse90(path,signal){
 if(assetCache90===null){assetCache90=(async()=>{try{return typeof caches!=='undefined'&&window.isSecureContext?await caches.open('astra7-v91-image-cache'):false;}catch(_){return false;}})();}
 const cache=await Promise.race([assetCache90,new Promise(ok=>setTimeout(()=>ok(false),800))]);let url=null;try{url=new URL(path,location.href);}catch(_){}
 if(cache&&url&&/^https?:$/.test(url.protocol)){try{const hit=await Promise.race([cache.match(url.href),new Promise(ok=>setTimeout(()=>ok(null),800))]);if(hit&&hit.ok){cacheHits90++;return hit;}}catch(_){cacheErrors90++;}}
 cacheMisses90++;const response=await fetch(path,{cache:'default',signal});
 if(cache&&url&&response.ok&&/^https?:$/.test(url.protocol)){try{cache.put(url.href,response.clone()).catch(()=>cacheErrors90++);}catch(_){cacheErrors90++;}}
 return response;
}
// Reuse prepared image URLs in books, portraits and ending panels as well as the world canvas.
const preparedURL90=path=>blobs88.get(path)||path;
const art90=art;art=function(...args){return preparedURL90(art90(...args));};
const portrait90=portrait;portrait=function(...args){return preparedURL90(portrait90(...args));};
const background90=background;background=function(path){return background90(preparedURL90(path));};
// Persist only the story profile's safe floor position; old V8 records migrate automatically.
function validPosition90(p){return !!p&&Object.hasOwn(WORLD80,p.r)&&Array.isArray(p.p)&&p.p.length===2&&p.p.every(Number.isFinite)&&p.p[0]>=0&&p.p[0]<=W&&p.p[1]>=0&&p.p[1]<=H&&walkable(...p.p,p.r)&&(!['corridor','temple','chaosCorridor','secret'].includes(p.r)||storySaved82.finished);}
if(validPosition90(storySaved82.position90))profilePositions82.story={r:storySaved82.position90.r,p:storySaved82.position90.p.slice()};else delete storySaved82.position90;
let lastCheckpoint90=0,resetting90=false;
function capturePosition90(){if(resetting90||teacher82||mode!=='story')return false;let q=null;
 if(view==='lab'&&return80)q={r:return80.r,p:[return80.x,return80.y]};
 else if(isExplore()||['case','finale','arena'].includes(view))q={r:world7.room,p:[world7.x,world7.y]};
 if(!validPosition90(q))return false;
 const old=storySaved82.position90; if(old&&old.r===q.r&&dist80(old.p,q.p)<.05)return false;
 profilePositions82.story=q;storySaved82.position90=q;return true;
}
const persist90=store;store=function(){capturePosition90();return persist90();};
const profile90=useProfile82;useProfile82=function(next){const old=resetting90;resetting90=true;try{return profile90(next);}finally{resetting90=old;}};
const switch90=switchProfile82;switchProfile82=function(next){checkpoint90(true);return switch90(next);};
function checkpoint90(force=false){const t=performance.now();if(!force&&t-lastCheckpoint90<1600)return;lastCheckpoint90=t;if(capturePosition90())persist90();}
const view90=setView;setView=function(v,html){if(v!==view)checkpoint90(true);return view90(v,html);};
const enter90=enter80;enter80=function(...args){const ret=enter90(...args);if(ret)checkpoint90(true);return ret;};
const tick90=updateWorld;updateWorld=function(t,dt){const ret=tick90(t,dt);if(isExplore()&&!loadBusy88&&!cinematic81&&!gate80)checkpoint90();return ret;};
window.addEventListener('pagehide',()=>checkpoint90(true));document.addEventListener('visibilitychange',()=>{if(document.hidden)checkpoint90(true);});
const title90=title7;title7=function(){checkpoint90(true);title90();const label=$7('.hero-inner .series');if(label)label.textContent='✦  ASTRA IX / THE LAST OBSERVATION';const b=$7('.hero-actions [data-action="start"]');if(b&&!teacher82&&(validPosition90(storySaved82.position90)||doneCount()||saved.storyFlags.opening82))b.textContent='기록 이어하기';const profile=$7('.title-profile82');if(profile&&!teacher82&&validPosition90(storySaved82.position90))profile.insertAdjacentHTML('beforeend',`<small class="resume90">마지막 위치 · ${esc(region80[storySaved82.position90.r])} · ${doneCount()}/9</small>`);};
$7('#brand').onclick=()=>title7();
// Reset must clear the position too. The existing confirmation and profile reset remain authoritative.
const action90=action;action=function(a){if(a==='reset'){
 const wasTeacher=teacher82,old=wasTeacher?teacherSaved82:storySaved82,done=old.done;resetting90=true;
 try{const result=action90(a),now=wasTeacher?teacherSaved82:storySaved82;if(now!==old||now.done!==done){delete profilePositions82[wasTeacher?'teacher':'story'];if(!wasTeacher){delete storySaved82.position90;persist90();}title7();}return result;}finally{resetting90=false;}}
 if(loadBusy88)return;
 if(a==='credits90'){if(!teacher82&&progress().finished){if(dlg.open)dlg.close();return finalScreen90();}return;}
 if(a==='gallery90'){if(!isExplore())return;return openGallery7();}
 return action90(a);
};
// Keep keyboard input from traversing maps while a preload shield is visible; retry remains keyboard accessible.
window.addEventListener('keydown',e=>{if(!loadBusy88)return;if(e.key==='Tab'||e.target===$7('#loadRetry88')&&['Enter',' '].includes(e.key))return;e.preventDefault();e.stopImmediatePropagation();},true);
// If a required device and an NPC overlap, the required interaction wins (both sprites remain passable).
const near90=currentNear;currentNear=function(){const g=mainGoal851();if(g&&isExplore()){const o=g.r===world7.room?points80[g.r].find(p=>p.id===g.id):firstDoor85(world7.room,g.r);if(o&&dist(world7.x,world7.y,o.x,o.y)<reach(o))return o;}return near90();};
// The recovered prints are based on actual saved observations. Match a stored evidence string to the original model.
const printCache90=new Map();
function evidenceModel90(m,a){const target=a?.evidence?.[0];if(!target)return '';const key=m.id+'|'+target;if(printCache90.has(key))return printCache90.get(key);
 let svg='';const values={};function visit(i){if(svg)return;if(i===m.controls.length){const r=evaluate7(m.id,values);if(r.slot===0&&r.value===target)svg=r.svg;return;}const c=m.controls[i],options=c.options?c.options.map(o=>o[0]):Array.from({length:Math.floor((c.max-c.min)/(c.step||1)+1e-7)+1},(_,n)=>Number((c.min+n*(c.step||1)).toFixed(8)));for(const v of options){values[c.key]=v;visit(i+1);if(svg)return;}}visit(0);
 // Scoped SVG definition IDs prevent one print from affecting the colors of another.
 if(svg){const prefix='record90-'+m.id+'-';svg=svg.replace(/id="([\w-]+)"/g,(_,id)=>`id="${prefix}${id}"`).replace(/url\(#([\w-]+)\)/g,(_,id)=>`url(#${prefix}${id})`);}
 printCache90.set(key,svg);return svg;
}
function prints90(){return `<div class="print-grid90">${M7.map((m,i)=>{const a=progress().done[m.id],num=String(i+1).padStart(2,'0');return `<article class="print90 ${a?'recovered90':''}"><div class="print-art90">${a?(evidenceModel90(m,a)||`<span>${esc(m.symbol)}</span>`):`<span class="empty-print90">${num}</span>`}</div><div class="print-caption90"><small>${num} / ${a?'복원 기록':'미복원'}</small><b>${a?esc(m.title):'빛을 잃은 기록'}</b>${a?`<details><summary>관측 근거</summary><ul>${a.evidence.map(v=>`<li>${esc(v)}</li>`).join('')}</ul><p>${esc(m.why)}</p><small>${esc(m.limit)}</small></details>`:''}</div></article>`;}).join('')}</div>`;}
const stage90=()=>doneCount()===9?'완전한 복원':doneCount()>=6?'되살아나는 기억':doneCount()>=3?'돌아오는 빛':'잊혀진 사진관';
openGallery7=function(){dlg.className='inworld-book gallery-dialog90';$7('#dialogTitle').textContent='별빛 전시 · '+stage90();$7('#dialogBody').innerHTML=`<p class="record-intro">${doneCount()} / 9 · ${progress().finished?'마지막 상영을 마쳤다. 관측 조건과 근거가 사진마다 기록되었다.':'기록을 복원할 때마다 전시대와 천구의의 빛이 돌아온다.'}</p><p class="print-note90">복원된 모형 기록과 직접 수집한 근거를 확인할 수 있습니다. 실제 천체 촬영 사진은 아닙니다.</p>${prints90()}<div class="row" style="margin-top:16px">${button('전시대에서 물러나기','closeInspect','primary')}${button('관측 기록 내려받기','report','ghost')}</div>`;if(!dlg.open)dlg.showModal();};
// Add an exhibition inspection point in the existing photo studio, not a new room.
const photoPoint90=nearestValid(1060,683,'photo');if(photoPoint90&&path80(nearestValid(...WORLD80.photo.spawn,'photo'),photoPoint90,'photo')){points80.photo.push({id:'gallery90',x:photoPoint90[0],y:photoPoint90[1],name:'복원 기록 전시대',type:'gallery'});}
// Each recovered record lights a small in-world inlay. Ring highlights move on a separate procedural layer.
const oldRestoration90=restoration84;restoration84=function(c,t,r){oldRestoration90(c,t,r);if(r!=='lobby')return;
 const center=[824,716],n=doneCount();c.save();for(let i=0;i<9;i++){const a=Math.PI*(.12+.76*i/8),x=center[0]+220*Math.cos(a),y=center[1]+45*Math.sin(a),on=!!progress().done[M7[i].id];if(on)pulse83(c,x,y,13,7,'255,224,150',.20);c.beginPath();c.moveTo(x,y-4);c.lineTo(x+5,y);c.lineTo(x,y+4);c.lineTo(x-5,y);c.closePath();c.fillStyle=on?'#f3d99d':'#494152';c.strokeStyle=on?'#fff0c1':'#a39480';c.lineWidth=.8;c.fill();c.stroke();}c.restore();
 if(n===9&&progress().finished)pulse83(c,824,716,230,64,'255,231,175',.08);
};
const ambient90=ambient83;ambient83=function(c,t,r){ambient90(c,t,r);if(saved.settings.reduce)return;
 const q=restorationRatio84(r);if(r==='lobby'&&q<.34)return;const a={lobby:[824,418,107,43,-.34,'255,228,174'],temple:[824,289,141,42,-.24,'245,245,245'],secret:[824,365,154,38,-.32,'209,209,221']}[r];if(!a)return;
 const [x,y,rx,ry,angle,color]=a,phase=t/(r==='secret'?3200:6500);c.save();c.translate(x,y);c.rotate(angle);c.lineCap='round';c.strokeStyle=`rgba(${color},${r==='secret'?.23:.32})`;c.lineWidth=1.5;c.beginPath();c.ellipse(0,0,rx,ry,0,phase,phase+.68);c.stroke();for(let i=0;i<3;i++){let p=phase+i*.22,xx=rx*Math.cos(p),yy=ry*Math.sin(p);pulse83(c,xx,yy,8,8,color,.12+i*.06);}c.restore();
};
// Keep the four-science / five-science order; insert a story turning point after six without changing pedagogy.
restoredScene81=function(id){const m=M7.find(x=>x.id===id);if(!m)return false;const r=world7.room,n=doneCount(),p=ROOMS7[m.room].npc;const steps=[roomCue82(r,'한 장의 기억이 돌아왔다',restoredReply74[id]||m.memory,'player',`기록 복원 · ${n} / 9`,1.12)];
 if(n===3)steps.push(roomCue82(r,'돌아오는 빛','서로 다른 사진도 모두 진실일 수 있다는 걸 알게 되었어. 관측한 장소와 달의 위치를 함께 기록하자. 세 장의 기록이 돌아왔으니 중앙홀의 전시대도 다시 빛나기 시작했어.',p,'복원 03 / 09',1.25));
 if(n===4)steps.push(roomCue82(r,'제2막 · 잃어버린 궤적','빛과 그림자의 네 기록을 모두 찾았구나. 이제 행성이 하늘에서 왜 방향을 바꾸어 보였는지 관측 시각과 공전 운동을 연결해 보렴.','manager','제2막',1.24));
 if(n===6)steps.push(roomCue82(r,'같은 하늘, 다른 기록','지구도 화성도 공전을 계속했어. 움직이는 관측자가 남긴 기록을 시간순으로 맞추면 모순이 풀리는구나. 마지막 세 기록으로 그날의 보고서를 검증하자.','archivist','복원 06 / 09',1.25));
 if(n===9)steps.push(roomCue82(r,'제3막 · 마지막 상영','아홉 장 모두 돌아왔어. 중앙홀의 상영기에서 세 가지 해석을 검증해야 해. 그때 비로소 19:47의 마지막 상영이 이어질 거야.','manager','복원 09 / 09',1.25));
 steps.push(roomCue82(r,'다음 기록을 찾아서',nextTrail81(),p,act81(),1.12));return showScene81(steps,{flag:'after81_'+id,after:()=>{delete saved.storyFlags['pending81_'+id];store();}});
};
// A live-camera final scene, followed by a permanent exhibition and a compact, skippable credits view.
const previousFinale90=finale7;
function finalScreen90(){room='lobby';setView('finale',`<section class="final90" ${background(WORLD80.lobby.src)}><div class="final-inner90"><div class="eyebrow">ASTRA IX · THE LAST OBSERVATION</div><div class="final-clock90">19:48</div><h1>다시 흐르는 별빛</h1><p>아홉 장의 관측 기록과 세 개의 종합 해석이 돌아왔다. 시엘과 동료들은 서로 다른 시각과 장소에서 바라본 하늘을 올바른 조건으로 다시 연결했다.</p><div class="final-seal90">✦　본편 완료　·　09 / 09　·　03 / 03　✦</div><div class="row final-actions90">${button('빛이 돌아온 중앙홀로','hub','primary')}${button('관측 수첩 저장','report','ghost')}</div><h2>아홉 장의 기록</h2><p class="print-note90">복원한 관측 모형 및 근거</p>${prints90()}<section class="credits90"><div class="eyebrow">END CREDITS</div><h2>별빛사진관</h2><p>기획 및 제작 · ASTRA7 프로젝트</p><p>등장인물 · 시엘, 윤, 미라, 서준, 민, 하린</p><p>교육 모형 · 천체의 식과 겉보기 운동</p><p>음악 · 기존 메인홀 / TARGET RUSH 음원, 오리지널 공간 음악, Astronaut - 13 (Rukkus Remix) 편집 루프</p><small>모형은 학습용으로 단순화했으며 실제 천문력이나 관측 예보용이 아닙니다.</small></section><p>상층 중앙의 봉인된 회랑이 열렸다. 두 성소와 도전 콘텐츠를 자유롭게 탐색할 수 있다.</p>${button('외전과 자유 탐색 시작 →','hub','primary')}</div></section>`);checkpoint90(true);}
finale7=function(){if(teacher82||mode!=='story'||!progress().finished)return previousFinale90();if(saved.storyFlags.finale90||saved.storyFlags.finale81)return finalScreen90();room='lobby';hub7();if(world7.room!=='lobby')enter80('lobby',null,false);
 return showScene81([roomCue82('lobby','19:47 · 마지막 상영','모든 기록에는 관측한 시각과 장소, 그리고 관측 결과를 설명하는 근거가 함께 남았다. 이제 아홉 장을 한 자리에 놓아 보자.','manager','마지막 상영',1.2,'50% 45%'),roomCue82('lobby','다시 흐르는 시간','시엘, 네가 되찾은 것은 사진만이 아니야. 하늘을 바라보고 왜 그렇게 보이는지 질문하던 사람들의 마음이란다.','manager','19:48',1.35),roomCue82('lobby','새로운 관측자에게','이제는 다른 사람이 남긴 하늘도 이해할 수 있을 것 같아. 이곳의 불을 지키면서, 다음 기록을 만들어 갈게.','player','본편 · 기억의 복원',1.35),roomCue82('lobby','끝나지 않은 밤','상층의 봉인이 풀렸다. 은빛 성소와 그 너머의 혼돈의 심연으로 향하는 길은 이제 네 선택이야.','','외전 · 두 성소',1.18,'50% 20%')],{flag:'finale90',after:()=>{saved.storyFlags.finale81=true;store();finalScreen90();}});
};
function resumeStory90(){if(teacher82||mode!=='story')return false;if(progress().finished&&!saved.storyFlags.finale90&&!saved.storyFlags.finale81){finale7();return true;}const m=[...M7].reverse().find(m=>progress().done[m.id]&&saved.storyFlags['pending81_'+m.id]&&!saved.storyFlags['after81_'+m.id]);if(m){restoredScene81(m.id);return true;}return false;}
const pause90=pause7;pause7=function(){pause90();if(!teacher82&&progress().finished)$7('#dialogBody .pause-list')?.insertAdjacentHTML('beforeend',button('마지막 상영 · 엔딩 크레딧','credits90','ghost'));};
// Drop the last full-resolution source reference when the destination changes; preserve the two-map LRU.
const draw90=draw7;draw7=function(t){if(isExplore()&&frame87.im&&frame87.im!==loadImage(WORLD80[world7.room].src)){frame87.im=null;frame87.key='';}return draw90(t);};
if(window.qa80)window.qa90={checkpoint:()=>{checkpoint90(true);return storySaved82.position90||null;},valid:validPosition90,stage:stage90,prints:()=>M7.filter(m=>progress().done[m.id]).map(m=>!!evidenceModel90(m,progress().done[m.id])),cache:()=>({hits:cacheHits90,misses:cacheMisses90,errors:cacheErrors90}),credits:()=>!!$7('.credits90')};
title7();
