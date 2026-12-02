/* V8.1 - unified music mix. Original reference and arena music files are untouched. */
'use strict';
const tracks81={
 lobby:{path:'art/audio82/bgm.mp3',gain:10**(-5/20)},
 archive:{path:'art/audio85/archive.wav',gain:1},
 darkroom:{path:'art/audio85/darkroom.wav',gain:1},
 roof:{path:'art/audio85/roof.wav',gain:1},
 temple:{path:'art/audio82/secret.mp3',gain:10**(-7/20)},
 secret:{path:'art/audio82/chaos-loop-v881a.wav',gain:.77},
 photo:{path:'art/audio85/studio.wav',gain:1}
};
let musicSeq81=0,musicFade81=0,musicTarget81=null,musicActual81=null,musicSwitching81=false;
function track81(){const r=mode==='story'&&view==='lab'&&return80?return80.r:room;
 return ['corridor','chaosCorridor'].includes(r)?null:tracks81[['solar','lunar'].includes(r)?'roof':['passage','east'].includes(r)?'lobby':r]||tracks81.lobby;}
function level81(t){return clamp7(Number(saved.settings.volume)||0,0,1)*(t?.gain??1);}
function tweenVolume81(a,to,ms,seq,done){cancelAnimationFrame(musicFade81);let from=a.volume,t0=performance.now();function frame(t){if(seq!==musicSeq81)return;let p=Math.min(1,Math.max(0,(t-t0)/ms));a.volume=clamp7(from+(to-from)*p,0,1);if(p<1)musicFade81=requestAnimationFrame(frame);else if(done)done();}musicFade81=requestAnimationFrame(frame);}
updateMusic=function(){const a=$7('#music'),target=track81();musicTarget81=target;musicPath=target?.path||'';syncSettings();
 if(!saved.settings.music||document.hidden){++musicSeq81;cancelAnimationFrame(musicFade81);musicSwitching81=false;a.pause();return;}
 if(target?.path===musicActual81?.path&&!musicSwitching81){if(!target)return;a.volume=level81(target);if(a.paused)a.play().catch(()=>{});return;}
 if(musicSwitching81&&(target?.path||'')===a.dataset.nextTrack)return;
 const seq=++musicSeq81;cancelAnimationFrame(musicFade81);musicSwitching81=true;a.dataset.nextTrack=target?.path||'';
 const switchTrack=()=>{if(seq!==musicSeq81)return;if(!target){a.pause();musicActual81=null;musicSwitching81=false;return;}
  if(musicActual81?.path!==target.path){a.pause();a.src=target.path;musicActual81=target;}
  a.volume=0;let play;try{play=a.play();}catch(e){musicSwitching81=false;return;}
  Promise.resolve(play).then(()=>{if(seq!==musicSeq81)return;tweenVolume81(a,level81(target),450,seq,()=>{musicSwitching81=false;a.volume=level81(target);});}).catch(()=>{if(seq===musicSeq81){musicSwitching81=false;a.volume=level81(target);}});
 };
 // Avoid restarting the track during puzzle view changes and when entering the same music zone.
 if(!a.paused&&musicActual81)tweenVolume81(a,0,260,seq,switchTrack);else switchTrack();
};
const settingsMusic81=settings7;settings7=function(){settingsMusic81();const slider=$7('#volumeSetting');if(slider)slider.oninput=e=>{saved.settings.volume=Number(e.target.value);store();updateMusic();};};
$7('#settingsBtn').onclick=settings7;
if(window.qa81)window.qa81.audio=()=>({path:musicPath,room,source:$7('#music').getAttribute('src'),paused:$7('#music').paused,volume:$7('#music').volume,target:musicTarget81?.path||'',switching:musicSwitching81});
updateMusic();
