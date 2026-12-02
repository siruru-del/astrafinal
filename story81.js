/* V8.1 - narrative and location cinematics. No science or arena changes. */
'use strict';
const location81={
 photo:{title:'별빛 사진관',tag:'1F · 기록사의 작업실',desc:'카메라와 음화가 놓인 작은 작업실. 시엘이 기록을 정리할 자리.',focus:'49% 62%',who:'assistant',line:'이곳이 네 자리야. 관장님의 메모가 있는 첫 번째 봉투를 살펴봐. 첫 기록은 동쪽 관측관 너머 일식 투영실에 남아 있어.'},
 lunar:{title:'달빛 관측실',tag:'2F · 달 관측 구역',desc:'달의 궤적과 위상을 관측하는 독립된 작은 방.',focus:'57% 49%',who:'guide',line:'이곳은 달빛만을 기록하는 방이야. 보름과 월식의 차이를 장비로 확인해 보자.'},
 lobby:{title:'별빛사진관',tag:'1F · 중앙홀',desc:'잊힌 밤의 기록이 모이는 천문관의 심장.',focus:'50% 55%',who:'manager',line:'왼편은 기록 구역, 오른편은 관측 구역이야. 두 계단은 같은 상층 회랑에서 만난단다.'},
 passage:{title:'서쪽 발코니',tag:'2F · 기록 회랑',desc:'난간 너머로 아래층의 천구의가 보인다. 오래된 액자들이 천문관의 시간을 기억하고 있다.',focus:'35% 48%',who:'archivist',line:'창가에서 쉬어 가도 좋아. 안쪽 아치로 들어가면 기록 보관소, 그 너머에는 하린의 암실이 있단다.'},
 archive:{title:'별빛 기록 보관소',tag:'2F · 서쪽 기록 구역',desc:'날짜와 장소를 잃은 사진, 별의 위치를 적은 장부가 남아 있는 곳.',focus:'50% 43%',who:'archivist',line:'사진 한 장만으로는 그날의 하늘을 다 알 수 없어. 관측한 시각과 장소도 함께 남겨 줘. 빛의 기록 네 장이 돌아오면 이곳의 행성 장비를 살펴보자.'},
 darkroom:{title:'기억 복원 암실',tag:'2F · 기록 보관소 안쪽',desc:'붉은 안전등 아래 필름을 현상하고, 서로 다른 사진의 단서를 대조한다.',focus:'67% 54%',who:'technician',line:'시엘, 여기 네 장갑과 작업 수첩을 준비했어. 그림자 관측대와 필름 확대 기록대를 같이 살펴보자. 같은 하늘의 사진도 다르게 찍힐 수 있거든.'},
 roof:{title:'주 관측관',tag:'2F · 관측 구역',desc:'넓은 돔과 망원경 아래, 시간에 따라 달라지는 밤하늘을 기록한다.',focus:'68% 43%',who:'guide',line:'어서 와. 왼편에는 달빛 관측실, 오른편에는 일식 투영실이 있어. 첫 네 기록을 모으면 연속 촬영과 이각 측정도 할 수 있어. 안쪽 문은 일식 투영실로 이어져.'},
 solar:{title:'일식 투영실',tag:'2F · 동쪽 관측관 안쪽',desc:'빛의 방향과 달의 그림자를 비교하는 작은 상영관.',focus:'56% 40%',who:'manager',line:'여기 남은 첫 번째 음화의 봉투에는 삭이라는 말이 적혀 있어. 그날의 관측 조건을 직접 비교해 보렴.'},
 corridor:{title:'은빛 기억의 회랑',tag:'봉인 구역 · 외전',desc:'따뜻한 등불이 멀어진다. 발소리 너머, 거대한 봉인문이 기다리고 있다.',focus:'50% 41%',who:'',line:'아홉 기록과 마지막 상영의 해석을 마치면 문이 응답한다. 아직 돌아가지 못한 기억이 있을지도 모른다.'},
 temple:{title:'고요의 성소',tag:'외전 I · 기억의 끝',desc:'은빛 기둥과 고요한 빛. 잊힌 관측자들의 흔적이 이곳에 모인다.',focus:'50% 40%',who:'player',line:'그날의 질문들이 여기까지 이어졌구나. 이제는 기억을 잃지 않도록, 우리가 기록을 지켜 갈 차례야. 이곳의 왼편에서는 TARGET RUSH에 도전할 수 있고, 오른편 아치는 혼돈의 회랑으로 이어져.'},
 east:{title:'동쪽 발코니',tag:'2F · 관측 회랑',desc:'아래층 천구의 너머로 관측관의 문이 보인다.',focus:'50% 48%',who:'guide',line:'난간을 따라 걸으면 주 관측관이 나와. 중앙홀로 돌아가는 계단도 이곳에 있어.'},
 chaosCorridor:{title:'혼돈으로 향하는 회랑',tag:'외전 II · 경계',desc:'은빛이 사라지고 부서진 궤도 사이로 검은 문이 드러난다.',focus:'50% 44%',who:'',line:'빛을 잃은 이 문 너머에는 CHAOS의 기록이 기다린다.'},
 secret:{title:'혼돈의 심연',tag:'외전 II · CHAOS',desc:'고요한 성소 너머, 검은 공간과 부서진 궤적이 끝없이 펼쳐진다.',focus:'65% 45%',who:'',line:'이곳에서는 더 이상 사진을 복원하지 않는다. 관측자의 손과 집중력을 시험하는 CHAOS 도전이 시작된다. TARGET RUSH는 고요의 성소에서 진행할 수 있다. 왔던 길로 돌아갈 수도 있다.'}
};
const trail81={e1:'중앙홀 오른쪽 계단 → 동쪽 발코니 → 주 관측관 → 일식 투영실',e2:'중앙홀의 왼쪽 계단 → 서쪽 발코니 → 기록 보관소 → 암실의 그림자 관측대',e3:'중앙홀의 오른쪽 계단 → 주 관측관 왼쪽 달빛 관측실의 관측 장비',e4:'기록 보관소 안쪽 암실의 필름 확대 기록대',p1:'동쪽 관측관의 연속 촬영 기록',p2:'서쪽 기록 보관소의 화성 궤도 연구 장비',p3:'동쪽 관측관의 이각 측정 장치',p4:'서쪽 기록 보관소의 천체 배치 대조 장치',p5:'서쪽 기록 보관소의 행성 도감'};
const act81=()=>progress().finished?'외전 · 이어지는 밤':doneCount()===9?'제3막 · 마지막 상영':chapter1()?'제2막 · 잃어버린 궤적':'제1막 · 빛의 기록';
function nextTrail81(){let m=nextMission();return progress().finished?'상층 중앙의 봉인된 회랑을 찾아가 보자.':doneCount()===9?'중앙홀 천구의 앞 최종 상영기를 조사하자.':m?`다음 기록 ${M7.indexOf(m)+1}/9: ${m.title}. ${trail81[m.id]}에서 찾을 수 있어.`:'안내도와 관측 수첩을 살펴보자.';}
const sceneDialog81=document.createElement('dialog');sceneDialog81.id='scene81';sceneDialog81.setAttribute('aria-labelledby','scene-title81');document.body.append(sceneDialog81);
let cinematic81=null,fadeBusy81=false;
const fade81=document.createElement('div');fade81.id='fade81';fade81.setAttribute('aria-hidden','true');document.body.append(fade81);
const cue81=(r,title,text,person='',tag='',focus='50% 50%')=>({r,title,text,person,tag,focus});
function showScene81(steps,{flag='',after=null}={}){
 if(cinematic81||!steps.length)return false;
 world7.keys.clear();world7.route=[];world7.pending=null;world7.walk=false;
 if(dlg.open)dlg.close();cinematic81={steps,i:0,flag,after};renderScene81();
 if(!sceneDialog81.open)sceneDialog81.showModal();return true;
}
function renderScene81(){const s=cinematic81,b=s.steps[s.i],place=location81[b.r],name=who74(b.person);const source=WORLD80[b.r]?.src||WORLD80.lobby.src;
 sceneDialog81.className='scene81 '+(SPECIAL.has(b.r)?'scene-mono81':'')+(saved.settings.reduce?' scene-still81':'');
 sceneDialog81.innerHTML=`<div class="scene-art81" style="--scene:url('${source}');--focus:${b.focus||'50% 50%'}"></div><div class="scene-shade81"></div><div class="scene-top81"><span>${esc(b.tag||act81())}</span><h2 id="scene-title81">${esc(b.title)}</h2><div class="scene-rule81"></div></div><div class="scene-bottom81">${b.person?`<div class="scene-portrait81"><img src="${portrait(b.person)}" alt="${esc(name)}"></div>`:''}<div class="scene-copy81">${b.person?`<strong>${esc(name)} <small>${esc(staff74[b.person]?.[1]||'')}</small></strong>`:''}<p>${esc(b.text)}</p><div class="scene-controls81"><span>${s.i+1} / ${s.steps.length}</span><button type="button" id="sceneSkip81">건너뛰기</button><button type="button" id="sceneNext81">${s.i+1===s.steps.length?'계속하기':'다음'} <span aria-hidden="true">›</span></button></div></div></div>`;
 $7('#sceneNext81').onclick=advanceScene81;$7('#sceneSkip81').onclick=endScene81;$7('#sceneNext81').focus({preventScroll:true});}
function endScene81(){let s=cinematic81;if(!s)return;cinematic81=null;if(s.flag)flag7(s.flag);if(sceneDialog81.open)sceneDialog81.close();world7.keys.clear();if(isExplore())canvas7?.focus({preventScroll:true});if(s.after)s.after();}
function advanceScene81(){if(!cinematic81)return;if(++cinematic81.i>=cinematic81.steps.length)endScene81();else renderScene81();}
sceneDialog81.addEventListener('cancel',e=>{e.preventDefault();endScene81();});sceneDialog81.addEventListener('close',()=>{if(cinematic81&&!sceneDialog81.open)endScene81();});
// First visits are establishing shots with one short local introduction. Re-visits retain the existing location banner.
function visitSteps81(r){let p=location81[r];let line=p.line;if(r==='archive'&&chapter1())line='빛의 기록이 돌아왔구나. 이제 이곳의 화성 궤도 연구, 천체 배치 대조, 행성 도감을 함께 살펴볼 수 있어.';if(r==='roof'&&chapter1())line='빛의 기록을 모두 찾았구나. 연속 촬영 기록과 이각 측정 장치도 이제 사용할 수 있어.';if(r==='corridor'&&canGate())line='모든 기록이 돌아왔다. 문 앞에 서면 아홉 기억에 새겨진 빛이 응답할 것이다.';
 return [cue81(r,p.title,p.desc,'',p.tag,p.focus),cue81(r,p.title,line,p.who,p.tag,p.focus)];}
intro80=function(r){if(mode!=='story'||saved.storyFlags['intro81_'+r])return;let steps=visitSteps81(r);if(r==='lobby'&&!doneCount()&&!saved.storyFlags.opening81){steps=[cue81('lobby','19:47, 멈춘 상영','별을 함께 바라보던 사람들의 마지막 상영은 열리지 못했다. 아홉 장의 사진은 날짜와 장소를 잃은 채 천문관에 남았다.','','프롤로그','50% 32%'),cue81('lobby','새로운 기록사','잘 왔어, 시엘. 오늘부터 이곳은 네 작업실이자 머물 곳이야. 하늘이 멈춘 게 아니라 우리가 남긴 관측 기록이 뒤섞였단다.','manager','제1막 · 빛의 기록','45% 58%'),cue81('lobby','첫 번째 밤','나도 이곳의 기록을 지켜 가고 싶어. 먼저 사진관과 관측관을 둘러보고, 일식 투영실의 음화를 찾아볼게.','player','제1막 · 빛의 기록','54% 52%')];}
 else if(r==='lobby'&&doneCount())steps=[cue81(r,'돌아온 기록사',`복원한 사진 ${doneCount()} / 9. ${nextTrail81()}`,'manager',act81(),'50% 55%')];
 showScene81(steps,{flag:'intro81_'+r,after:()=>{if(r==='lobby')flag7('opening81');}});};
const baseOpen81=openMission;
openMission=function(id){let m=M7.find(x=>x.id===id);if(teacher82||mode!=='story'||!isExplore()||!m||!unlocked(m)||progress().done[id]||saved.storyFlags['brief81_'+id])return baseOpen81(id);let r=world7.room,p=ROOMS7[m.room].npc;
 showScene81([cue81(r,m.title,m.story+' '+ '장치 앞에서 직접 확인한 조건을 수첩에 남겨 보자.',p,`${act81()} · 관측 준비`,'50% 55%')],{flag:'brief81_'+id,after:()=>baseOpen81(id)});};
const baseRestore81=restore;restore=function(){let id=lab?.m?.id,was=!!progress().done[id];baseRestore81();if(!teacher82&&mode==='story'&&id&&!was&&lab?.phase===3&&progress().done[id])flag7('pending81_'+id);};
function restoredScene81(id){let m=M7.find(x=>x.id===id),r=world7.room,p=ROOMS7[m.room].npc;
 let n=doneCount(),steps=[cue81(r,'한 장의 기억이 돌아왔다',restoredReply74[id]||m.memory,'player',`기록 복원 · ${n} / 9`,'50% 55%')];
 if(n===4)steps.push(cue81(r,'제2막 · 잃어버린 궤적','빛과 그림자의 네 기록이 모두 돌아왔어. 이제 서로 다른 날짜에 남긴 행성 사진을 비교해 보자. 동쪽 관측관과 서쪽 기록 보관소의 장비가 열렸단다.','manager','새 탐구 장비 개방','50% 48%'));
 else if(n===9)steps.push(cue81(r,'제3막 · 마지막 상영','아홉 장의 사진이 모두 모였어. 아직 전시 시계는 멈춰 있지. 중앙홀 천구의 뒤 상영기로 돌아가 관측 기록을 대조하자.','manager','최종 상영 개방','50% 48%'));
 else steps.push(cue81(r,'다음 기록을 찾아서',nextTrail81(),p,act81(),'50% 50%'));
 return showScene81(steps,{flag:'after81_'+id,after:()=>{delete saved.storyFlags['pending81_'+id];store();}});}
const oldFinale81=finale7;finale7=function(){oldFinale81();if(!teacher82&&mode==='story'&&progress().finished&&!saved.storyFlags.finale81)showScene81([cue81('lobby','19:47','서로 다른 시각과 장소에서 관측한 사진들은 이제 각각의 근거와 함께 자리로 돌아왔다.','','마지막 상영','50% 44%'),cue81('lobby','19:48, 다시 흐르는 시간','기록사 시엘, 네가 되찾은 것은 단순히 사진 아홉 장이 아니야. 그 하늘을 바라보던 사람들의 질문이란다. 고맙구나.','manager','본편 · 기억의 복원','50% 55%'),cue81('corridor','끝나지 않은 밤','상층 끝의 회랑에서 희미한 울림이 전해진다. 닫혀 있던 문 너머로, 색이 없는 또 다른 길이 기다린다.','','외전 · 봉인의 끝','50% 40%')],{flag:'finale81'});};
// Preserve physical room while a logical science mission owns the lab view.
const oldMusic81=updateMusic;updateMusic=function(){if(mode==='story'&&view==='lab'&&return80){let logical=room;try{room=return80.r;return oldMusic81();}finally{room=logical;}}return oldMusic81();};
const baseDoor81=useDoor80;useDoor80=function(o){if(!o||cinematic81||fadeBusy81)return;const e=o.exit;if(!e||saved.settings.reduce||['temple','secret','chaosCorridor'].includes(e.target)&&!canGate()||(world7.room==='corridor'&&e.target==='temple'||world7.room==='chaosCorridor'&&e.target==='secret')&&!gateDone80)return baseDoor81(o);
 fadeBusy81=true;transition80=true;world7.keys.clear();world7.route=[];world7.pending=null;fade81.classList.add('opaque81');setTimeout(()=>{try{baseDoor81(o);}finally{fade81.classList.remove('opaque81');fadeBusy81=false;transition80=false;}},190);};
const oldUpdate81=updateWorld;updateWorld=function(t,dt){if(cinematic81||fadeBusy81){world7.walk=false;world7.keys.clear();return;}return oldUpdate81(t,dt);};
// The same low-glare grading is applied to the background and extracted foreground pixels.
drawMapImage80=function(c,im,x,y,w,h,r){if(!imgReady(im))return;c.save();let f=dim80(r);let ratio=SPECIAL.has(r)?1:clamp80((f-.76)/.24,0,1);c.filter=SPECIAL.has(r)?(r==='secret'?'grayscale(1) brightness(.90) contrast(.96)':'grayscale(1) brightness(.98) contrast(.92)'):`brightness(${(.88+.07*ratio).toFixed(3)}) saturate(${(.64+.12*ratio).toFixed(3)}) contrast(.90)`;c.imageSmoothingEnabled=true;c.drawImage(im,x,y,w,h);c.restore();};
const oldPause81=pause7;pause7=function(){oldPause81();if(mode==='story'&&isExplore()){$7('#dialogBody .pause-list')?.insertAdjacentHTML('beforeend',button('이 장소 소개 다시 보기','replay81','ghost'));}};
const oldAction81=action;action=function(a){if(cinematic81||fadeBusy81)return;if(a==='replay81'&&isExplore()){if(dlg.open)dlg.close();return showScene81(visitSteps81(world7.room));}let id=mode==='story'&&view==='lab'&&lab?.phase===3&&['hub','leaveDevice'].includes(a)?lab.m.id:null;if(id&&saved.storyFlags['pending81_'+id])saved.storyFlags['after_'+id]=true;let result=oldAction81(a);if(id&&isExplore()&&saved.storyFlags['pending81_'+id]&&!saved.storyFlags['after81_'+id])restoredScene81(id);return result;};
window.addEventListener('keydown',e=>{if(!cinematic81&&!fadeBusy81)return;if(cinematic81&&(e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();advanceScene81();}else if(cinematic81&&e.key==='Escape'){e.preventDefault();endScene81();}else if(e.key==='Tab'&&cinematic81)return;else e.preventDefault();e.stopImmediatePropagation();},true);
// Dialogue on repeat visits still points to the player's actual next accessible record.
talk80=function(person){let todo=jobs80[world7.room].find(id=>unlocked(M7.find(m=>m.id===id))&&!progress().done[id]);let text=progress().finished?'이제 이 천문관은 네가 함께 지키는 곳이야. 편하게 둘러보렴.':todo?`여기에는 ${M7.find(m=>m.id===todo).title}의 기록이 남아 있어. 가까운 장비를 같이 살펴보자.`:nextTrail81();let choices=[{label:'다음 탐구 장소가 궁금해.',reply:nextTrail81(),flag:'hint81_'+person},{label:'예전 천문관 이야기를 들려줘.',reply:lore74[person]||'예전에는 관람객과 함께 별을 보곤 했단다.',flag:'lore81_'+person}];if(todo)choices.push({label:'함께 관측하자.',reply:'좋아. 장치 가까이 가서 네 생각을 먼저 수첩에 적어 보자.',flag:'assist81_'+todo,go:todo});beginTalk74([makeLine74(person,text)],choices);};
if(new URLSearchParams(location.search).has('qa'))window.qa81={scene:()=>cinematic81?{i:cinematic81.i,len:cinematic81.steps.length,title:cinematic81.steps[cinematic81.i].title,flag:cinematic81.flag}:null,advance:advanceScene81,skip:endScene81,enter:(r,p)=>{mode='story';return enter80(r,p,true);},guide:nextTrail81,restore:()=>({phase:lab?.phase,id:lab?.m?.id}),story:()=>JSON.parse(JSON.stringify(saved.storyFlags)),replay:()=>showScene81(visitSteps81(world7.room)),state:()=>({busy:fadeBusy81,room:world7.room,view,lab:lab?.m?.id,done:doneCount()})};

// Separate challenge stations and audio, retaining the original arena iframe.
const oldMark81=mark80;mark80=function(c,o){oldMark81(c,o);if(o.type==='arena'&&dist(world7.x,world7.y,o.x,o.y)<230){label76(c,o.name,o.x,o.y-27,120,'#e4d09e');}};
if(window.qa81)window.qa81.audio=()=>({path:musicPath,paused:$7('#music').paused,room,arena:activeArena,source:$7('#music').getAttribute('src')});
