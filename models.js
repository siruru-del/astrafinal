'use strict';
const rad=x=>x*Math.PI/180,deg=x=>x*180/Math.PI,clamp7=(x,a,b)=>Math.max(a,Math.min(b,x));
const planets7={mercury:['수성',.387,'#b7b4af'],venus:['금성',.723,'#e3b77d'],mars:['화성',1.524,'#e88f72'],jupiter:['목성',5.203,'#d9b18c'],saturn:['토성',9.537,'#dcc78d']};
const SVG7=(content,label,w=640,h=330)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="sun"><stop stop-color="#fff1b8"/><stop offset="1" stop-color="#f4ba62"/></radialGradient><radialGradient id="earth"><stop stop-color="#9cdbdf"/><stop offset="1" stop-color="#4784b7"/></radialGradient><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5 0 10z" fill="#b9dbe5"/></marker></defs>${content}</svg>`;
const txt=(x,y,t,cls='',align='middle')=>`<text x="${x}" y="${y}" text-anchor="${align}" class="${cls}">${t}</text>`;
const circ=(x,y,r,fill,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const line=(x1,y1,x2,y2,cls='axis',extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" ${extra}/>`;
const orb=(x,y,r)=>circ(x,y,r,'none','class="orbit"');
const sun7=(x,y,r=32)=>circ(x,y,r,'url(#sun)');const earth7=(x,y,r=20)=>circ(x,y,r,'url(#earth)');
const poly=(p,fill,op=1)=>`<polygon points="${p}" fill="${fill}" opacity="${op}"/>`;
const result7=(svg,title,detail,slot=null,value='')=>({svg,title,detail,slot,value:value||title});
function marsPos(t){let e=rad(t*360/365.25),m=rad(t*360/686.98);return {e:[Math.cos(e),Math.sin(e)],m:[1.524*Math.cos(m),1.524*Math.sin(m)]};}
function lon7(t){let p=marsPos(t);return deg(Math.atan2(p.m[1]-p.e[1],p.m[0]-p.e[0]));}
function diff7(a,b){return ((b-a+540)%360)-180;}
function evaluate7(id,v){let x=Number(v.offset),g='',slot=null,title='',detail='',val='';
if(id==='e1'||id==='e3'){
 const lunar=id==='e3', y=165,dy=x*1.04,sy=lunar?530:300,ey=lunar?300:530,my=y-dy;
 g+=txt(22,27,'옆에서 본 모형 · '+(lunar?'망':'삭')+' 고정','tiny','start')+line(45,y,600,y,'faint')+txt(45,y+24,'황도면','tiny','start');
 if(lunar){g+=poly(`300,143 620,90 620,240 300,187`,'#a1aabc',.16)+poly(`300,133 620,148 620,182 300,197`,'#050a11',.8);g+=sun7(90,y,40)+earth7(300,y,24)+circ(530,my,13,x<=5?'#b36f56':'#d7d7d3','stroke="#f0ddc7" stroke-width="1"');title=x<=5?'개기월식 모형':x<=22?'부분월식 가능 모형':x<=60?'반영 영향 가능 모형':'월식 없음';slot=x<=5?1:x>=70?0:null;detail=`망을 유지하고 교점 지표를 ${x}로 변경했다. ${x<=5?'달 전체가 본영에 놓인다.':x>=70?'달이 지구의 그림자를 지나지 않는다.':'본영·반영과 달의 겹침 정도가 달라진다.'}`;g+=txt(90,225,'태양')+txt(300,225,'지구')+txt(530,my-20,'달','label')+txt(437,204,'지구 그림자','tiny');}
 else{let endY=my+(my-y)*.57;g+=poly(`300,${my-13} 620,${endY-44} 620,${endY+44} 300,${my+13}`,'#a3adba',.16)+poly(`300,${my-13} 620,${endY-3} 620,${endY+3} 300,${my+13}`,'#050a11',.85)+sun7(90,y,40)+circ(300,my,13,'#c4c4c5')+earth7(530,y,25)+txt(90,225,'태양')+txt(300,my-20,'달','label')+txt(530,225,'지구')+txt(455,270,'달의 그림자가 지구와 겹치는지 비교','tiny');title=x<=10?'일식 가능 배치':x>=45?'일식이 생기지 않는 배치':'교점에서 어긋난 배치';slot=x<=10?1:x>=60?0:null;detail=`삭을 유지한 채 교점 지표 ${x}. ${x<=10?'달의 그림자가 지구에 닿을 수 있다.':x>=45?'그림자가 지구를 빗나간다.':'그림자와 지구의 상대 위치를 비교한다.'}`;}
 g+=line(35,52,160,52,'ray','marker-end="url(#arrow)"')+txt(97,43,'태양빛','tiny');val=`${lunar?'망':'삭'} · 교점 지표 ${x} · ${title}`;return result7(SVG7(g,lunar?'지구 그림자와 달의 위치':'달 그림자와 지구의 위치'),title,detail,slot,val);
}
if(id==='e2'){
 let p=Number(v.position),occ=p<=15?1:p<=65?.65:0,oy=165-p*.72;
 g=txt(20,26,'공간 배치 · 본영이 지표에 닿는 경우','tiny','start')+sun7(77,165,36)+circ(220,165,14,'#c4c4c5')+poly('220,151 430,95 430,235 220,179','#98aabf',.22)+poly('220,147 430,151 430,179 220,183','#040810',.95)+earth7(430,165,76)+circ(430-Math.sqrt(Math.max(0,76*76-(oy-165)**2)),oy,6,'#ffde91','stroke="#111" stroke-width="2"')+txt(77,220,'태양')+txt(220,198,'달')+txt(430,263,'지구')+txt(335,134,'본영','tiny')+txt(330,93,'반영','tiny')+txt(529,26,'관측 화면','tiny')+sun7(540,150,51)+(occ?circ(540+(occ===1?0:39),150,51,'#111923','stroke="#6c8296" stroke-width="1"'):'');
 title=p<=15?'개기일식':p<=65?'부분일식':'일식 없음';slot=p<=15?1:p>=25&&p<=60?0:null;detail=`관측 위치 지표 ${p} · ${title}. 위치에 따라 태양의 가려지는 정도가 달라진다.`;return result7(SVG7(g,'본영·반영과 관측자의 위치'),title,detail,slot,detail);
}
if(id==='e4'){
 let r=Number(v.ratio);g=txt(20,27,'지구에서 본 원반 · 중심 정렬 고정','tiny','start')+sun7(320,155,94)+circ(320,155,94*r,'#121b25','stroke="#8794a1" stroke-width="1"')+circ(320,155,94,'none','stroke="#ffd894" stroke-width="1" stroke-dasharray="5 5"')+line(320-94,278,320+94,278)+txt(320,298,'태양 시지름 = 1.00','tiny')+txt(320,324,`달 시지름 = ${r.toFixed(2)}`,'label');title=r<1?'금환일식':r>1?'개기일식':'시지름이 같음';slot=r<.99?0:r>1.01?1:null;detail=`중심 정렬 상태, 달/태양 시지름 비율 ${r.toFixed(2)}. ${r<1?'태양 가장자리가 고리처럼 남는다.':r>1?'달이 태양 원반 전체를 가린다.':'두 원반의 크기가 같다.'}`;return result7(SVG7(g,'중심이 정렬된 태양과 달 원반'),title,detail,slot,detail);
}
if(id==='p1'){
 const a=[100,106,111,111,106,102,105],i=Number(v.interval),d=a[i+1]-a[i],xx=j=>85+j*80,yy=n=>260-(n-98)*13;g=txt(20,27,'연속 황경 예시 · 실제 날짜 아님','tiny','start');for(let n=100;n<=112;n+=4)g+=line(60,yy(n),588,yy(n),'gridline')+txt(50,yy(n)+4,n+'°','tiny','end');g+=line(60,60,60,270)+line(60,270,590,270)+`<path d="${a.map((n,j)=>(j?'L':'M')+xx(j)+' '+yy(n)).join(' ')}" fill="none" stroke="#8298b5" stroke-width="2"/>`+line(xx(i),yy(a[i]),xx(i+1),yy(a[i+1]),'sight','marker-end="url(#arrow)"');a.forEach((n,j)=>g+=circ(xx(j),yy(n),j===i||j===i+1?7:4,j===i||j===i+1?'#f6cd90':'#8fa5bc')+txt(xx(j),292,`${j+1}`,'tiny'));g+=txt(325,318,'관측 순서','tiny');title=d>0?'순행':d<0?'역행':'유에 가까운 상태';slot=d>0?0:d<0?1:null;detail=`관측 ${i+1} → ${i+2}: ${a[i]}° → ${a[i+1]}° (변화량 ${d>0?'+':''}${d}°). ${title}.`;return result7(SVG7(g,'관측 순서별 황경 변화 그래프'),title,detail,slot,detail);
}
if(id==='p2'){
 const t=Number(v.day),p=marsPos(t),cx=182,cy=170,k=76,ep=[cx+p.e[0]*k,cy-p.e[1]*k],mp=[cx+p.m[0]*k,cy-p.m[1]*k],rate=diff7(lon7(t-1),lon7(t+1))/2;
 g=txt(20,27,'북쪽에서 내려다본 공전 모형','tiny','start')+orb(cx,cy,k)+orb(cx,cy,k*1.524)+sun7(cx,cy,17)+earth7(...ep,9)+circ(...mp,8,'#e38e73')+line(...ep,...mp,'sight','marker-end="url(#arrow)"')+txt(ep[0],ep[1]-15,'지구','label')+txt(mp[0],mp[1]+23,'화성','label')+txt(182,308,'두 행성의 공전 방향: 반시계','tiny')+line(340,35,340,310,'faint')+txt(490,27,'충 기준 연속 황경 변화율','tiny');
 const mapx=d=>365+(d+180)/360*250,mapy=r=>175-r*80;g+=line(365,175,615,175,'gridline')+txt(363,166,'0','tiny','start');let ds=[];for(let d=-180;d<=180;d+=3)ds.push([mapx(d),mapy(diff7(lon7(d-1),lon7(d+1))/2)]);g+=`<path d="${ds.map((a,i)=>(i?'L':'M')+a.join(' ')).join(' ')}" fill="none" stroke="#e6b67b" stroke-width="2.5"/>`+line(mapx(t),52,mapx(t),285,'faint')+circ(mapx(t),mapy(rate),6,'#98d7de')+txt(365,301,'-180일','tiny','start')+txt(490,301,'충 0일','tiny')+txt(615,301,'180일','tiny','end')+txt(490,322,'황경 변화율 (도/일)','tiny');title=rate>.02?'순행':rate<-.02?'역행':'유에 가까운 상태';slot=rate>.02?0:rate<-.02?1:null;detail=`충 기준 ${t}일 · 황경 변화율 ${rate>=0?'+':''}${rate.toFixed(3)}°/일 · ${title}. 지구와 화성은 동일한 공전 방향을 유지한다.`;return result7(SVG7(g,'지구·화성 공전과 화성 황경 변화율'),title,detail,slot,detail);
}
if(id==='p3'){
 const p=planets7[v.planet],a=rad(Number(v.angle)),r=p[1],ex=485,ey=204,cx=305,cy=204,scale=180,px=cx+scale*r*Math.cos(a),py=cy-scale*r*Math.sin(a),theta=deg(Math.atan2(Math.abs(py-ey),ex-px)),max=deg(Math.asin(r));
 g=txt(20,27,'지구를 꼭짓점으로 측정한 이각','tiny','start')+orb(cx,cy,scale)+orb(cx,cy,scale*r)+sun7(cx,cy,20)+earth7(ex,ey,13)+circ(px,py,10,p[2])+line(ex,ey,cx,cy,'ray')+line(ex,ey,px,py,'sight')+txt(cx,cy+35,'태양')+txt(ex,ey+35,'지구')+txt(px,py-18,p[0],'label')+txt(485,45,`현재 이각 ${theta.toFixed(1)}°`,'label')+txt(485,65,`모형 최대 ${max.toFixed(1)}°`,'tiny');
 const ang=Math.atan2(py-ey,px-ex),dist=48,sx=ex-dist,sy=ey,tx=ex+Math.cos(ang)*dist,ty=ey+Math.sin(ang)*dist;g+=`<path d="M${sx} ${sy} A${dist} ${dist} 0 0 ${py<ey?1:0} ${tx} ${ty}" fill="none" stroke="#f7d195" stroke-width="2.5"/>`;slot=Math.abs(max-theta)<=.5?(v.planet==='mercury'?0:1):null;title=`${p[0]} · 이각 ${theta.toFixed(1)}°`;detail=`공전 위치 ${v.angle}° · 원궤도 최대 이각 ${max.toFixed(1)}°. ${slot!==null?'최대 이각 부근에 도달했다.':'시선과 태양 방향 사이의 각을 비교한다.'}`;return result7(SVG7(g,'지구에서 본 내행성 이각 모형',640,410),title,detail,slot,`${title} (최대 ${max.toFixed(1)}°)`);
}
if(id==='p4'){
 const k=['inferior','superior','conj','opp'].indexOf(v.position),label=['내합','외합','합','충'][k],names=k===0?['태양','내행성','지구']:k===1?['내행성','태양','지구']:k===2?['외행성','태양','지구']:['태양','지구','외행성'],pos=[120,320,520],ey=160,e=pos[names.indexOf('지구')],s=pos[names.indexOf('태양')],pp=pos[names.findIndex(x=>x.endsWith('행성'))];g=txt(20,27,'위에서 본 단순화 배치 · 관측 기준은 지구','tiny','start')+line(e,ey-15,s,ey-15,'ray','marker-end="url(#arrow)"')+line(e,ey+19,pp,ey+19,'sight','marker-end="url(#arrow)"');names.forEach((n,i)=>g+=(n==='태양'?sun7(pos[i],ey,32):n==='지구'?earth7(pos[i],ey,20):circ(pos[i],ey,14,'#e09a77'))+txt(pos[i],ey+61,n,'label'));g+=txt(320,267,k===3?'지구에서 반대 방향으로 관측':'지구에서 같은 방향으로 관측','label')+txt(320,291,'황색 점선: 태양 방향 / 청색 점선: 행성 방향','tiny');return result7(SVG7(g,label+' 모형'),label,names.join(' — ')+' · '+(k===3?'태양과 행성은 반대 방향':'태양과 행성은 같은 방향'),k,names.join(' — ')+' / '+label);
}
if(id==='p5'){
 const p=planets7[v.planet],map=r=>90+(Math.log10(r)-Math.log10(.3))/(Math.log10(11)-Math.log10(.3))*480,ex=map(1);g=txt(20,27,'공전 궤도 반지름(반장축 근사) · 로그 위치','tiny','start')+`<rect x="90" y="72" width="${ex-90}" height="160" fill="#34535b" opacity=".65"/><rect x="${ex}" y="72" width="${570-ex}" height="160" fill="#4d3f39" opacity=".65"/>`+line(90,170,570,170)+line(ex,55,ex,252,'sight')+txt(ex,46,'지구 1 AU','label')+txt((ex+90)/2,93,'내행성','tiny')+txt((ex+570)/2,93,'외행성','tiny');Object.entries(planets7).forEach(([key,a],i)=>{let x=map(a[1]),y=i%2?206:135;g+=line(x,170,x,y,'faint')+circ(x,y,key===v.planet?12:7,a[2],key===v.planet?'stroke="#ffebbd" stroke-width="2"':'')+txt(x,y+(i%2?25:-17),a[0],'tiny');});[.3,1,3,10].forEach(n=>g+=txt(map(n),265,n+' AU','tiny'));title=`${p[0]} · ${p[1]<1?'내행성':'외행성'}`;detail=`${p[0]} ${p[1].toFixed(3)} AU, 지구 1 AU. ${p[1]<1?'지구 궤도 안쪽':'지구 궤도 바깥쪽'}에서 공전한다.`;return result7(SVG7(g,'지구 공전 궤도 기준 행성 분류'),title,detail,p[1]<1?0:1,detail);
}
throw Error('Unknown model '+id);
}
