'use strict';
// V7.4: place each existing investigation in its own walkable room.
// M7's scientific controls, evaluation logic, questions and evidence are untouched.
const parentNames74={lobby:'중앙홀',darkroom:'붉은 암실',roof:'천체 관측관',archive:'기록 보관소',prep:'암실 준비실'};
const staff74={manager:['윤','관장'],technician:['하린','현상 담당'],guide:['서준','관측 담당'],archivist:['민','기록 보존 담당'],assistant:['미라','전시 안내'],player:['시엘','신입 기록사']};
const oldStoryRoom74={};
for(const [key,info] of Object.entries(INFO74)){
 ROOMMAP[key]=MAPS74[key]; ISO73.add(key);
 ROOMS7[key]={name:info.name,short:info.name,npc:info.npc,who:info.who,description:info.hook,music:info.parent==='prep'?'lobby':info.parent};
 if(info.mid){const m=M7.find(m=>m.id===info.mid);oldStoryRoom74[m.id]=m.room;m.room=key;const parent=ROOMMAP[info.parent];const index=parent.objects.findIndex(o=>o[0]===info.mid);if(index>=0){let o=parent.objects[index];parent.objects[index]=[key,o[1],o[2],info.name+' 입구','portal'];}}
 NARRATIVE7[key]={first:[info.who,info.name,info.hook,info.npc],hint:info.hook};
}
ROOMMAP.prep.objects.push(['lounge',902,659,'별빛 휴게실 입구','portal']);
NARRATIVE7.prep.first=['','작은 준비실','네 이름이 적힌 여분의 필름과 장갑이 놓여 있다. 오른쪽 안쪽에 붉은 암실이 있고, 창가 쪽에는 미라가 차를 준비하는 휴게실이 있다. 아무 일도 하지 않고 잠깐 쉬어 가도 좋다.'];
// Reword the original parent rooms as meeting places and clues, not direct lab menus.
NARRATIVE7.lobby={first:['윤','신입 기록사의 첫날','잘 왔어, 시엘. 네 자리에 놓인 이름표와 수첩을 확인했니? 마지막 상영이 멈춘 뒤로 이곳의 사진들은 빛을 잃었어. 네가 오늘부터 이곳의 기록사란다.','manager'],hint:'왼쪽의 일식 투영실부터 둘러보렴. 암실 준비실, 오른쪽 계단, 전시 회랑은 다른 기록을 찾는 길이야.'};
NARRATIVE7.darkroom={first:['하린','작업실에 잘 왔어','앗, 새 기록사구나! 네 자리에 맞춰 여분의 필름도 준비했어. 그림자 실험실과 필름 확대실에 남은 사진을 같이 살펴보자.','technician'],hint:'그림자 실험실과 필름 확대실로 이어지는 입구가 있어. 같은 시각의 사진을 비교하고, 끝나면 내게 이야기를 들려줘.'};
NARRATIVE7.roof={first:['서준','별빛을 기다리는 밤','오늘부터 여기서 함께 일한다고 들었어. 망원경을 조정해 둔 곳은 달빛 관측실이야. 이각 관측실에도 나중에 찾아와 줘.','guide'],hint:'달빛 관측실은 먼저 조사할 수 있어. 이각 관측실 장치는 빛의 기록 네 장이 돌아오면 작동해.'};
NARRATIVE7.archive={first:['민','도서관의 조용한 약속','책을 읽고 가도 좋아. 네가 관측한 내용을 기록으로 남겨 주면 내가 보존할게. 화성 궤도 연구실, 천체 배치실, 행성 도감실로 길이 이어져.','archivist'],hint:'빛의 기록 네 장을 복원한 뒤에는 화성 궤도 연구실, 천체 배치실, 행성 도감실의 장치를 차례로 이용할 수 있어.'};
ROOMMAP.lobby.objects.push(['badge74',884,742,'기록사 이름표','detail','시엘 — 별빛 천문관 신입 기록사. 오늘의 담당: 잊힌 관측 기록의 복원.']);
ROOMMAP.darkroom.objects.push(['staffnote74',900,735,'하린의 메모','detail','시엘에게: 첫 실험이 마음대로 되지 않아도 괜찮아. 조건을 하나씩 바꾸는 게 우리의 일인걸!']);
ROOMMAP.archive.objects.push(['staffnote74b',792,633,'빈 기록 파일','detail','신입 기록사 시엘의 이름이 쓰인 새 보존 파일. 관측의 근거를 차곡차곡 채워 넣는 곳이다.']);
// Dialogue state is deliberately temporary. Only seen/optional conversation flags persist.
let dialogue74=null;
const who74=(id)=>staff74[id]?.[0]||'';
const makeLine74=(person,text,title='')=>({person,text,title});
function beginTalk74(lines,choices=[],onDone=null){
 world7.keys.clear();world7.route=[];world7.pending=null;dialogue74={lines,index:0,choices,onDone};renderTalk74();
}
function renderTalk74(){
 if(!dialogue74)return;const state=dialogue74,line=state.lines[state.index],last=state.index===state.lines.length-1;
 const id=line.person,name=who74(id)||line.name||'기록',role=staff74[id]?.[1]||'';
 dlg.className='speech-dialog74 '+(id==='player'?'is-player74':'');$7('#dialogTitle').textContent=name;
 $7('#dialogBody').innerHTML=`<div class="talk-layout74 ${id?'with-character74':''}">${id?`<div class="portrait74"><img src="${portrait(id)}" alt="${esc(name)}"></div>`:''}<div class="talk-bubble74"><div class="speaker74"><span class="speaker-icon74">✦</span><strong>${esc(name)}</strong>${role?`<small>${esc(role)}</small>`:''}</div>${line.title?`<div class="talk-topic74">${esc(line.title)}</div>`:''}<p>${esc(line.text)}</p><div class="talk-tail74"><small>${state.lines.length>1?`${state.index+1} / ${state.lines.length}`:''}</small>${(!last||!state.choices.length)?button(last?'대화 마치기 ▸':'계속 ▸','d74:next','next74'):''}</div></div></div>${last&&state.choices.length?`<div class="choice74" aria-label="시엘의 대답"><div class="choice-label74"><span>✦</span> 시엘의 대답</div>${state.choices.map((c,i)=>`<button data-action="d74:choice:${i}"><span class="choice-mark74">›</span><span>${esc(c.label)}</span></button>`).join('')}${button('나중에 이야기할게','d74:close','choice-close74')}</div>`:''}`;
 if(!dlg.open)dlg.showModal();
}
const oldShow74=showMessage;
showMessage=function(name,title,desc,portraitId){
 if(mode!=='story')return oldShow74(name,title,desc,portraitId);
 beginTalk74([{person:portraitId,name:name||'기록',title,text:desc}]);
};
const firstReply74={e1:'그러고 보니 필름 봉투에는 삭이라고만 적혀 있네. 달의 위치를 조금씩 바꾸어 볼게.',e2:'둘 중 하나가 잘못 찍힌 줄 알았어. 지구 위에서 서 있는 자리를 바꾸어 비교해 보자.',e3:'붉은 달의 사진도, 평범한 달의 사진도 모두 남겨 두고 싶어. 그림자를 자세히 살펴볼게.',e4:'달과 태양의 크기가 아니라 사진 속에서 보이는 크기를 재는 거구나. 렌즈를 조절해 볼게.',p1:'사진 순서는 그대로 두고 배경 별을 기준으로 위치를 이어 봐야겠다.',p2:'화성을 직접 따라가는 대신 지구 위에 내가 서 있다고 상상해 볼게.',p3:'망원경을 태양 쪽으로 너무 가까이 돌리면 안 되겠지. 모형에서 방향을 비교해 볼게.',p4:'사진의 이름을 다시 붙일 때는 지구에서 바라보는 방향부터 확인할게.',p5:'크기가 작은 행성과 안쪽 궤도를 도는 행성은 같은 말이 아니구나. 궤도를 비교해 볼게.'};
const restoredReply74={e1:'삭일 때도 달의 그림자가 지구를 비켜갈 수 있다는 기록을 남겼어. 이제 필름 날짜가 헷갈리지 않겠지.',e2:'두 사람이 서 있던 장소가 달랐어. 어느 한 사람의 사진도 지울 필요가 없네.',e3:'보름달이라고 항상 월식은 아니었어. 붉은 달의 사진에도 다른 날짜를 적어 둘게.',e4:'빛의 고리가 남은 필름도 잘못된 사진이 아니었어. 시지름의 차이를 함께 기록했어.',p1:'황경이 감소하는 구간을 찾았어. 행성이 실제로 방향을 바꾼 것은 아니야.',p2:'지구가 화성을 추월할 때의 시선 변화를 기록했어. 이제 두 궤도가 왜 뒤집힐 필요가 없는지 알겠어.',p3:'수성과 금성의 최대 이각이 다르다는 걸 모형에서 확인했어. 지구에서 바라본 방향도 적어 둘게.',p4:'합과 충, 내합과 외합의 이름표를 다시 붙였어. 관측자가 있는 자리를 빼놓으면 안 되겠네.',p5:'지구 공전 궤도를 기준으로 장부를 정리했어. 이젠 마지막 상영기로 돌아갈 수 있겠지.'};
onRoomStory=function(r){
 if(mode!=='story'||saved.storyFlags['visited_'+r])return;
 const info=INFO74[r],s=NARRATIVE7[r];if(!s)return;flag7('visited_'+r);
 if(r==='lobby')return beginTalk74([makeLine74('manager',s.first[2],'첫날의 약속'),makeLine74('player','내가 이곳의 기록사라니… 이 사진들은 왜 모두 빛을 잃은 거야?'),makeLine74('manager','누군가 서로 다른 날과 장소의 사진을 같은 밤의 기록으로 묶어 버렸어. 하늘이 아니라 우리의 기록이 멈춘 거지. 일식 투영실부터 가 보렴. 먼저 네가 본 것을 믿고, 그 이유를 확인해 보자.')]);
 if(info){return beginTalk74([makeLine74(info.npc,info.hook,info.name),makeLine74('player',info.mid?firstReply74[info.mid]:'이곳이 예전에는 어떤 곳이었는지 궁금해.')]);}
 const [name,title,desc,person]=s.first;showMessage(name,title,desc,person);
};
function relevant74(r){const info=INFO74[r];if(info?.mid)return M7.find(m=>m.id===info.mid);return M7.find(m=>INFO74[m.room]?.parent===r&&unlocked(m)&&!progress().done[m.id]);}
const lore74={
 manager:'첫 상영을 준비하던 날, 아이들은 서로 다른 관측 조건을 기록했어. 그 기록들이 잘못 묶이는 바람에 상영을 미뤘지. 난 네가 그날의 질문을 다시 살려 주면 좋겠어.',
 technician:'예전 사진관에서는 작은 현상 트레이 하나로 밤을 지새우기도 했어. 회랑의 오래된 사진을 보면 우리 작업실이 어떻게 달라졌는지 알 수 있단다.',
 guide:'나는 처음 별을 봤을 때 행성이 왜 뒤로 움직이는지 몰랐어. 답을 외우는 것보다 내 눈으로 위치가 달라지는 걸 본 게 더 오래 기억에 남더라.',
 archivist:'기록에 이름과 장소를 남기는 이유는 나중에 다른 사람이 같은 근거를 확인할 수 있게 하기 위해서야. 네 수첩도 이곳의 역사가 될 거야.',
 assistant:'예전 사진관의 벽에는 관람객들이 남긴 작은 사진이 가득했대. 지금도 준비실과 회랑에 옛 사진이 남아 있어. 네가 찾으면 꼭 이야기를 들려줘.'};
const thanks74={manager:'네가 직접 비교한 기록이 전시 시계의 의미를 되찾아 주었어. 이제 이곳의 일은 너와 함께 하는 일이란다.',technician:'잘했어! 관측 조건을 기록해 둔 덕분에 두 필름을 함부로 지우지 않아도 되겠네. 오늘의 첫 사진을 우리가 함께 되살렸어.',guide:'좋아. 네가 바라본 자리까지 기록에 남겼구나. 그런 관측자가 있으면 망원경도 제 역할을 다하는 셈이지.',archivist:'근거가 빠지지 않았구나. 네가 직접 작성한 기록을 보관함에 넣어 둘게. 다음 관측자도 네 기록을 읽을 수 있을 거야.',assistant:'돌아온 빛이 하나하나 늘어나는 게 정말 좋다! 네가 오고 나서 이곳이 조금 덜 조용해졌어.'};
function nextHint74(r){const info=INFO74[r],m=relevant74(r);if(info?.mid){if(progress().done[info.mid])return '이 방의 사진은 돌아왔어. 문을 통해 '+parentNames74[info.parent]+'로 돌아가 다른 기록을 살펴보자.';if(!unlocked(m))return '지금은 장치에 전력이 들어오지 않아. 일식 투영실, 그림자 실험실, 달빛 관측실, 필름 확대실의 네 기록을 먼저 되찾아 줘.';return info.hook+' 중앙 작업대의 관측 장치를 조사해 봐.';}if(r==='lounge')return '여기서는 아무것도 해결하지 않아도 돼. 차를 마시거나 오래된 사진을 살펴보고 준비실로 돌아가면 돼.';if(m)return INFO74[m.room].name+' 입구로 들어가 봐. '+INFO74[m.room].hook;if(doneCount()===9)return '모든 사진이 돌아왔어. 중앙홀의 최종 상영기를 찾아가 보자.';const n=nextMission();return n?`${parentNames74[INFO74[n.room]?.parent]||'중앙홀'}의 ${INFO74[n.room]?.name||n.title}에 아직 기록이 남아 있어.`:'중앙홀의 사진 전시대를 확인해 봐.';}
function talkNPC7(){const r=world7.room,n=ROOMS7[r],person=n?.npc;if(!person)return;const info=INFO74[r],complete=info?.mid?!!progress().done[info.mid]:false;const visited=!!saved.storyFlags['talked_'+r];flag7('talked_'+r);
 let greet=progress().finished?'네가 되찾아 준 빛 덕분에 다시 관람객을 맞이할 수 있겠어. 오늘은 천천히 둘러보렴.':complete?thanks74[person]:r==='lounge'?'시엘! 잠깐 앉았다 가. 네가 여기 와서 천문관이 예전처럼 활기를 찾고 있어.':visited?'다시 왔구나, 시엘. 무엇을 더 알아보고 싶어?':`나는 ${staff74[person][0]}${person==='assistant'?'야':'이야'}. 우리가 이곳의 기록을 함께 되찾는 동료라는 걸 잊지 마.`;
 const choices=[{label:info?.mid?'이 방의 기록을 어떻게 조사할까?':'다음에는 어디를 살펴볼까?',reply:nextHint74(r),flag:'hint_'+r},{label:'예전 사진관 이야기를 들려줘.',reply:(saved.storyFlags['found_photo_'+r]||saved.storyFlags.found_lostphoto||saved.storyFlags.found_v6hall?'그 오래된 사진을 발견했구나. 사진 속 공간이 지금과 달라도 우리가 지켜 온 관측 기록은 같아. ':'')+lore74[person],flag:'lore_'+person},{label:'우리 천문관을 꼭 다시 열자.',reply:complete||progress().finished?thanks74[person]:'그래. 네가 관측한 것을 차분히 남겨 주는 것만으로도 충분해. 서두르지 않아도 돼.',flag:'promise_'+person}];
 if(r==='lounge')choices.push({label:'미라와 차 한 잔 마시기.',reply:'차가 따뜻하지? 예전에 마지막 상영을 기다리던 아이들도 이 창가에 앉았대. 네가 기록을 모두 모으면 그 이야기도 다시 이어질 거야.',flag:'tea_with_mira'});
 if(info?.mid&&!complete&&unlocked(M7.find(m=>m.id===info.mid)))choices.push({label:'함께 관측 장치에 가 보자.',reply:'좋아. 네가 직접 조작하고, 나는 기록을 확인할게.',flag:'assist_'+info.mid,go:info.mid});
 beginTalk74([makeLine74(person,greet)],choices);
}
const origMarker74=drawMarker;
drawMarker=function(c,o,t){if(o.type!=='npc')return origMarker74(c,o,t);const r=world7.room,m=relevant74(r),important=m&&unlocked(m)&&!progress().done[m.id],near=dist(world7.x,world7.y,o.x,o.y)<230;if(!near&&!important)return;let scale=scaleAt(o.y),yy=o.y-103*scale+Math.sin(t/580)*1.2;c.save();c.translate(o.x,yy);c.fillStyle=important?'#f4d3a0':'#f8e9dd';c.strokeStyle='#4a345b';c.lineWidth=1.5;c.beginPath();c.roundRect(-16,-13,32,24,8);c.fill();c.stroke();c.beginPath();c.moveTo(-5,11);c.lineTo(0,17);c.lineTo(5,11);c.fill();c.stroke();c.fillStyle='#442f54';c.font='bold 17px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(important?'!':'…',0,-1);c.restore();};
const actionBefore74=action;
action=function(a){if(!a)return;const [k,x,y]=a.split(':');if(k==='d74'){
 const d=dialogue74;if(!d)return;if(x==='close'){dlg.close();return;}
 if(x==='next'){if(d.index+1<d.lines.length){d.index++;renderTalk74();}else{const after=d.onDone;dlg.close();if(after)after();}return;}
 if(x==='choice'){const choice=d.choices[Number(y)];if(!choice)return;const person=d.lines[d.index].person;flag7(choice.flag);beginTalk74([makeLine74('player',choice.label),makeLine74(person,choice.reply)],[],choice.go?()=>{let o=roomObjects().find(o=>o.id===choice.go);if(o)routeTo(o.x,o.y,o.id);}:null);return;}
 }
 if(k==='hub'&&mode==='story'&&view==='lab'&&lab?.phase===3){const m=lab.m,info=INFO74[m.room];actionBefore74(a);if(info&&!saved.storyFlags['after_'+m.id]){flag7('after_'+m.id);beginTalk74([makeLine74(info.npc,thanks74[info.npc],'복원된 기록'),makeLine74('player',restoredReply74[m.id]+(doneCount()===9?' 아홉 장이 모두 돌아왔어. 중앙홀로 가 볼게.':''))]);}return;}
 return actionBefore74(a);
};
dlg.addEventListener('close',()=>{dialogue74=null;});
