{
const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const Z=s=>s.replace(/([一-鿿])([ㄅ-ㄩ]+)([ˊˇˋ˙]?)/g,(_,c,b,t)=>`<span class="z"><b>${c}</b><i>${[...b].map(x=>`<em style="font-style:normal">${x}</em>`).join('')}${t?`<u class="${t=='˙'?'n':''}">${t}</u>`:''}</i></span>`);
const plain=s=>s.replace(/[ㄅ-ㄩˊˇˋ˙]/g,'');
$$('[data-z]').forEach(e=>{e.setAttribute('aria-label',plain(e.dataset.z));e.innerHTML=Z(e.dataset.z)});
$$('.back').forEach(b=>b.innerHTML='<svg viewBox="0 0 24 24" width="30"><path d="M15 4 6 12l9 8" fill="none" stroke="#1d2025" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>');
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};


/* ---------- 車、車手、賽道 ---------- */
const CARS=[
 {n:'紅ㄏㄨㄥˊ箭ㄐㄧㄢˋ號ㄏㄠˋ',a:'#c4120c',d:'#7d0805',b:'#f2c200',no:1,p:1},
 {n:'藍ㄌㄢˊ鯨ㄐㄧㄥ號ㄏㄠˋ',a:'#0b4fb3',d:'#062a66',b:'#38c6f4',no:2,p:.94},
 {n:'黃ㄏㄨㄤˊ蜂ㄈㄥ號ㄏㄠˋ',a:'#f2b100',d:'#b97c00',b:'#1c1d20',no:3,p:1.1},
 {n:'綠ㄌㄩˋ龍ㄌㄨㄥˊ號ㄏㄠˋ',a:'#03583f',d:'#02362a',b:'#b7e334',no:4,p:.9},
 {n:'紫ㄗˇ電ㄉㄧㄢˋ號ㄏㄠˋ',a:'#4a1f96',d:'#2a0f5c',b:'#ff6db0',no:5,p:1.05},
 {n:'橘ㄐㄩˊ狐ㄏㄨˊ號ㄏㄠˋ',a:'#f06400',d:'#a84300',b:'#e9f2f7',no:6,p:.97}];
const DRV=[
 {n:'閃ㄕㄢˇ電ㄉㄧㄢˋ',e:'bolt',h:'#0d2a66',h2:'#1c63c9',s:'#ffd21f',v:'#d9a520',g:'#1558b8'},
 {n:'火ㄏㄨㄛˇ焰ㄧㄢˋ',e:'fire',h:'#16171a',h2:'#2a1a16',s:'#e0271b',v:'#c8461a',g:'#c9200f'},
 {n:'老ㄌㄠˇ虎ㄏㄨˇ',e:'tiger',h:'#f08a12',h2:'#f4a836',s:'#17130f',v:'#2f6fbe',g:'#e87a10'},
 {n:'老ㄌㄠˇ鷹ㄧㄥ',e:'eagle',h:'#8e1016',h2:'#5a070b',s:'#e6b422',v:'#a8b4c0',g:'#e9eaec'},
 {n:'鯊ㄕㄚ魚ㄩˊ',e:'shark',h:'#2f6f8f',h2:'#4d93ad',s:'#ffffff',v:'#22b8c8',g:'#1b7f95'},
 {n:'星ㄒㄧㄥ星ㄒㄧㄥ',e:'star',h:'#4a1c8c',h2:'#8c2f9e',s:'#ff7fc0',v:'#b060e8',g:'#7a35c0'}];
const r2=Math.PI/180,SUN={day:[-50,38],fair:[60,50],desert:[40,44],sunset:[-24,9],rain:[20,55],night:[30,68]};
const th=(n,o)=>({n,sc:'#fff1da',si:3.1,hemi:['#bcd6f2','#6b6a52',.62],fog:['#b3c7d8',.0012],amp:16,far:120,trees:[],den:0,gc:'#3c4a2a',exp:.92,...o,sun:SUN[o.sky].map(a=>a*r2)});
const TR=[
 th('海ㄏㄞˇ邊ㄅㄧㄢ',{sky:'day',ground:'g_sand',sh:'g_sand',mode:'sea',trees:[['palm',7,12,6],['bush',1.2,2.6,2]],den:1,gc:'#8f7c58',amp:12,far:70,d:[[60,0,0],[90,1.3,200],[60,0,0],[90,-1.3,-200]]}),
 th('草ㄘㄠˇ原ㄩㄢˊ',{sky:'fair',ground:'g_grass',trees:[['oak',8,14,3],['ash',8,13,2],['bush',1.5,3,2]],den:1,tuft:2,amp:26,far:150,off:18,d:[[60,0,400],[80,-1.6,300],[60,1,-400],[80,1.4,-300]]}),
 th('森ㄙㄣ林ㄌㄧㄣˊ',{sky:'fair',ground:'g_forest',sh:'g_grass',trees:[['pine',12,22,4],['pine2',13,24,4],['oak',8,13,1]],den:4,tuft:1,fog:['#a9bcc2',.0021],amp:22,far:170,d:[[50,0,0],[80,-2.1,600],[70,2,-300],[80,2,-300],[60,-1.8,0]]}),
 th('沙ㄕㄚ漠ㄇㄛˋ',{sky:'desert',ground:'g_sand',trees:[['cactus',4,9,3],['bush',.8,1.7,2]],den:1,trC:'#f0e0c0',fog:['#d3c4a8',.0016],amp:30,far:130,gc:'#8f7450',hemi:['#dcd8cc','#a5875c',.7],d:[[60,0,700],[80,2.3,-700],[50,0,0],[90,-2.4,600],[50,1.2,-600]]}),
 th('櫻ㄧㄥ花ㄏㄨㄚ',{sky:'day',ground:'g_sakura',sh:'g_sakura',trees:[['sak',7,11,3],['sak2',7,12,3]],den:3,off:13,tuft:1,amp:20,far:170,d:[[40,0,0],[70,2.3,500],[70,-2.6,-500],[60,2,400],[50,-1.6,-400]]}),
 th('秋ㄑㄧㄡ天ㄊㄧㄢ',{sky:'fair',ground:'g_autumn',trees:[['mred',8,14,3],['mora',8,14,3],['aspen',10,16,2],['pine',12,20,1]],den:3,fog:['#c3bfb4',.0017],gc:'#5a3a20',amp:30,far:190,d:[[40,0,600],[70,-2.6,-300],[60,2.6,500],[40,0,-400],[60,-2.2,-400],[60,2.3,0]]}),
 th('雪ㄒㄩㄝˇ山ㄕㄢ',{sky:'day',ground:'g_snow',trees:[['spine',11,20,3],['spine2',12,22,3]],den:3,snow:1,shC:'#e4e9f0',rockC:'#5d6068',gc:'#b8c2d0',hemi:['#c8dcf5','#b9c4d4',.6],si:2.3,fog:['#bfd0e2',.0016],amp:40,far:420,d:[[50,0,900],[80,-2.7,-400],[80,2.9,500],[40,0,-1000],[50,2.2,300],[50,-2.3,-300]]}),
 th('夕ㄒㄧˋ陽ㄧㄤˊ',{sky:'sunset',ground:'g_dry',trees:[['palm',8,13,2],['oak',8,13,2],['bush',1.3,2.6,2]],den:1,tuft:2,tuC:'#d8a868',trC:'#c69a78',sc:'#ff9a4a',si:3.4,hemi:['#a58bb4','#6e5138',.75],fog:['#b58a78',.0016],gc:'#4a3324',amp:24,far:150,exp:1,d:[[40,0,0],[70,2.8,600],[70,-2.9,-600],[50,0,500],[70,2.6,-500],[60,-2.6,0]]}),
 th('雨ㄩˇ天ㄊㄧㄢ',{sky:'rain',ground:'g_grass',mode:'rain',trees:[['pine',12,21,2],['oak',8,14,2],['ash',8,13,2]],den:2,trC:'#7d8a8c',sc:'#cfd8e0',si:.7,hemi:['#c2ccd6','#4c5248',1.05],fog:['#8b959d',.0046],shC:'#8f9a94',gc:'#2d3430',amp:24,far:120,exp:1,d:[[50,0,400],[70,-2.8,-400],[60,3,300],[50,-2.6,-300],[60,2.6,300],[40,0,-300]]}),
 th('夜ㄧㄝˋ晚ㄨㄢˇ城ㄔㄥˊ市ㄕˋ',{sky:'night',ground:'g_stone',sh:'g_gravel',mode:'city',night:1,trees:[['ash',6,9,1]],den:0,sc:'#fff1d6',si:1.9,hemi:['#8d97b5','#4a4844',.5],fog:['#14161f',.0022],shC:'#777b86',gc:'#1a1b20',amp:0,far:0,exp:1.05,view:420,d:[[40,0,0],[60,3,0],[45,-3.1,300],[40,0,0],[60,3,-300],[60,-3,0]]}),
 th('峽ㄒㄧㄚˊ谷ㄍㄨˇ',{sky:'desert',ground:'g_red',mode:'canyon',trees:[['cactus',3,6,1],['bush',.7,1.5,2]],den:1,off:11.4,trC:'#f0d8b8',fog:['#cda283',.0021],gc:'#7a4a30',hemi:['#d8c8bc','#a5673f',.75],rockC:'#9a6a4c',amp:14,far:60,d:[[40,0,600],[60,-3.3,-600],[60,3.4,500],[50,-3.2,-500],[60,3.3,500],[60,-3.2,-500]]}),
 th('冠ㄍㄨㄢˋ軍ㄐㄩㄣ賽ㄙㄞˋ',{sky:'night',ground:'g_sand',mode:'city',night:1,trees:[['palm',8,13,1]],den:1,off:14,trC:'#8c8a86',sc:'#fff4e0',si:2.2,hemi:['#9aa0b8','#6b5c48',.5],fog:['#15151b',.002],shC:'#a09684',gc:'#2c2721',amp:0,far:0,exp:1.05,view:420,d:[[30,0,500],[50,-3.6,-500],[50,3.6,600],[40,-3.5,-600],[60,3.5,400],[60,-3.4,-400],[30,0,0]]})];
const LVN=['新手','簡單','普通','困難','職業'],KMH=[40,60,90,130,180,240,300,350];
const PRE=[{assist:0,riv:5,cone:1,slow:1,os:2,hint:2},{assist:0,riv:5,cone:2,slow:1,os:1,hint:2},{assist:1,riv:5,cone:2,slow:1,os:1,hint:2},{assist:2,riv:5,cone:3,slow:0,os:0,hint:2},{assist:3,riv:7,cone:3,slow:0,os:0,hint:1}];
const FR=[[.86,.95],[.84,.94],[.87,.95],[.82,.95],[.78,.95]],SECS=[38,52,70,95];
const B=(id,n)=>({id,n,src:`p_${id}.jpg`});
const BASE=[B('apple','蘋果'),B('banana','香蕉'),B('orange','橘子'),B('strawberry','草莓'),B('carrot','紅蘿蔔'),B('mush','香菇'),B('tomato','番茄'),B('pepper','甜椒'),B('pear','西洋梨'),B('avocado','酪梨'),B('fish','魚'),B('cat','貓'),B('coffee','咖啡'),B('rocket','火箭'),B('toy','玩具車'),B('boom','收音機'),B('cam','相機'),B('chair','椅子'),B('lantern','路燈'),B('bottle','水壺')];
const ALL=BASE.map(b=>b.id),N0=[2,2,2,3,3,3,4,4,4,5,5,6],OLDT=[0,2,3,6,9];
const DEF=()=>({ver:4,lv:0,...PRE[0],kmh:90,len:1,goal:3,star:1,halo:0,gas:0,steer:'btn',say:0,voice:1,ev:55,fv:70,tracks:TR.map((_,i)=>({n:N0[i],order:'random',pics:shuf(ALL).slice(0,12)}))});
const fix=o=>{const d=DEF();if(!o)return d;if(o.ver==2){o={...o,kmh:[130,180,240,300,350][o.speed]||130,ver:3,riv:+o.riv?5:0,cone:Math.max(1,+o.cone||0)};delete o.speed}if(o.ver==3){const z=PRE[o.lv]||PRE[0];o={...o,ver:4,halo:0,os:z.os,hint:z.hint}}if(o.ver!=4){for(const k of['gas','steer','say','voice','ev','fv'])if(o[k]!=null)d[k]=o[k];(o.tracks||[]).forEach((t,i)=>{const j=OLDT[i];if(j==null||!t)return;const keep=(t.pics||[]).filter(p=>p[0]=='u'||ALL.includes(p));d.tracks[j]={n:t.n??d.tracks[j].n,order:t.order||'random',pics:[...new Set([...keep,...d.tracks[j].pics])].slice(0,Math.max(12,keep.length))}});return d}
 const r={...d,...o};r.tracks=d.tracks.map((t,i)=>({...t,...(o.tracks?.[i]||{})}));return r};
let S=fix(ld('gp-set',null)),PICS=ld('gp-pics',[]),db=null,ready=false,st0='';
let GH=[];const lib=()=>[...PICS,...GH,...BASE],pic=id=>lib().find(p=>p.id==id);
const sync=t=>{$('sync').textContent=t};sync('存在這台裝置');
/* GitHub 共享圖庫：檔名以「看板-」開頭的圖片，所有人打開都看得到 */
(async()=>{let n=[];try{const q=await fetch('pics.json',{cache:'no-store'});if(q.ok)n=await q.json()}catch{}
 if(!n.length&&/\.github\.io$/.test(location.hostname)){const own=location.hostname.split('.')[0],rp=location.pathname.split('/').filter(Boolean)[0]||location.hostname;try{const q=await fetch(`https://api.github.com/repos/${own}/${rp}/contents/`);if(q.ok)n=(await q.json()).map(f=>f.name).filter(f=>/^看板[-_ ]/.test(f))}catch{}}
 n=n.filter(f=>typeof f=='string'&&/\.(jpe?g|png|webp|gif)$/i.test(f));if(!n.length)return;
 GH=n.map(f=>({id:'g_'+f,n:f.replace(/\.[^.]+$/,'').replace(/^看板[-_ ]*/,'').replace(/^\d+[-_ .]*/,''),src:encodeURIComponent(f),gh:1}));
 const seen=new Set(ld('gp-ghseen',[])),nw=GH.filter(p=>!seen.has(p.id)).map(p=>p.id);if(nw.length){S.tracks.forEach(t=>t.pics=[...nw,...t.pics]);sv('gp-ghseen',[...seen,...nw]);sv('gp-set',S)}
 if($('set').classList.contains('on'))drawSet()})();
let tmr;const save=()=>{sv('gp-set',S);clearTimeout(tmr);tmr=setTimeout(()=>{if(!ready)return;sync('儲存中…');db.doc('settings/main').set(JSON.parse(JSON.stringify(S))).then(()=>sync('已同步到其他裝置'),()=>sync('只存在這台裝置'))},500)};
const pushPic=p=>{if(!ready)return;db.doc('pics/'+p.id).set({n:p.n,src:p.src,t:p.t}).then(()=>{delete p.loc;sv('gp-pics',PICS)},()=>sync('圖片只存在這台裝置'))};
(async()=>{try{
 db=await window.claude?.use?.('db');if(!db)return;
 db.doc('settings/main').onSnapshot(s=>{if(s.metadata?.fromCache)return;ready=true;sync('已同步到其他裝置');
  PICS.filter(p=>p.loc).forEach(pushPic);
  if(s.exists&&!s.metadata?.hasPendingWrites){const v=JSON.stringify(s.data());if(v!=st0){st0=v;S=fix(JSON.parse(v));sv('gp-set',S);if($('set').classList.contains('on')&&document.activeElement?.tagName!='INPUT')drawSet()}}},()=>sync('只存在這台裝置'));
 db.collection('pics').onSnapshot(q=>{if(q.metadata?.fromCache)return;
  const got=q.docs.map(d=>({id:d.id,...d.data()})).filter(p=>/^data:image\//.test(p.src||''));
  PICS=[...PICS.filter(p=>p.loc&&!got.some(g=>g.id==p.id)),...got].sort((a,b)=>(b.t||0)-(a.t||0));sv('gp-pics',PICS);
  if($('set').classList.contains('on')&&document.activeElement?.tagName!='INPUT')drawLib()},()=>{});
}catch{sync('只存在這台裝置')}})();

/* ---------- 聲音 ---------- */
let A=null;
const audio=()=>{if(A){A.c.resume();return}
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=new C,out=c.createDynamicsCompressor();out.connect(c.destination);
 const G=(v,to)=>{const g=c.createGain();g.gain.value=v;g.connect(to);return g};
 const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 const eng=G(0,out),lp=c.createBiquadFilter();lp.type='lowpass';lp.Q.value=2.5;lp.connect(eng);
 const ws=c.createWaveShaper(),cu=new Float32Array(257);for(let i=0;i<257;i++)cu[i]=Math.tanh((i-128)/128*3.2);ws.curve=cu;ws.connect(lp);
 const am=G(.75,ws),os=[['sawtooth',1,.38],['sawtooth',1.503,.24],['square',.5,.3],['sawtooth',3.01,.1]].map(([t,m,v])=>{const o=c.createOscillator();o.type=t;o.connect(G(v,am));o.start();return{o,m}});
 const lfo=c.createOscillator();lfo.connect(G(.28,am.gain));lfo.start();
 const loop=(f,q,ty)=>{const s=c.createBufferSource();s.buffer=nb;s.loop=true;const b=c.createBiquadFilter();b.type=ty;b.frequency.value=f;b.Q.value=q;s.connect(b);const g=G(0,out);b.connect(g);s.start();return g};
 A={c,out,G,nb,eng,lp,os,lfo,wind:loop(900,.5,'bandpass'),kerb:loop(130,1.5,'lowpass'),skid:loop(1900,9,'bandpass')};c.resume()};
const gearOf=r=>clamp(Math.floor(r*8)+1,1,8);let lastG=1;const setEng=(r,rev,p,on,kerb=false,skid=0)=>{if(!A)return;const t=A.c.currentTime,g=gearOf(r);
 const fr=r*8-(g-1),rpm=rev!=null?rev:(g==1?.12+.8*fr:.5+.42*clamp(fr,0,1)),f=(52+rpm*215)*p;
 A.os.forEach(o=>o.o.frequency.setTargetAtTime(f*o.m,t,.045));A.lfo.frequency.setTargetAtTime(f/4,t,.05);
 A.lp.frequency.setTargetAtTime(420+rpm*2900,t,.05);A.eng.gain.setTargetAtTime(on?S.ev/100*(.13+.2*rpm):0,t,.06);
 if(on&&rev==null&&g!=lastG){if(g<lastG)burst(170,.12,.5);A.eng.gain.setTargetAtTime(.02,t,.008);A.eng.gain.setTargetAtTime(S.ev/100*(.13+.2*rpm),t+.06,.03);lastG=g}
 A.wind.gain.setTargetAtTime(on?S.ev/100*r*r*.2:0,t,.1);A.kerb.gain.setTargetAtTime(on&&kerb?S.fv/100*.5:0,t,.04);A.skid.gain.setTargetAtTime(on?S.fv/100*skid*.14:0,t,.08)};
const tone=(f,d=.18,w=0,ty='triangle',v=.35)=>{if(!A)return;const t=A.c.currentTime+w,o=A.c.createOscillator(),g=A.G(0,A.out);o.type=ty;o.frequency.value=f;o.connect(g);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*S.fv/100,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d+.05)};
const burst=(f,d,v)=>{if(!A)return;const t=A.c.currentTime,s=A.c.createBufferSource(),b=A.c.createBiquadFilter(),g=A.G(.0001,A.out);s.buffer=A.nb;s.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=.7;s.connect(b);b.connect(g);g.gain.linearRampToValueAtTime(v*S.fv/100+.0002,t+d*.25);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.start(t);s.stop(t+d)};
const sfx={star(){tone(988,.12);tone(1319,.25,.07)},ok(){tone(659,.15);tone(880,.15,.1);tone(1175,.3,.2)},no(){tone(260,.18,0,'sine');tone(210,.25,.14,'sine')},tap(){tone(620,.09)},hit(){burst(240,.4,1);tone(120,.25,0,'sine',.6)},win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,.32,i*.15));burst(1500,2.6,.4)},pass(){burst(700,.6,.4)}};
const say=t=>{if(!S.voice)return;sayX(t)};
const sayX=t=>{try{const s=window.speechSynthesis;if(!s)return;s.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='zh-TW';u.rate=.9;const v=s.getVoices().find(v=>/zh[-_]TW|Hant/i.test(v.lang));if(v)u.voice=v;s.speak(u)}catch{}};


/* ---------- 選單 ---------- */
let pk=ld('gp-pick',{c:0,d:0}),cups=ld('gp-cups2',null),log=ld('gp-log',[]),scr='home',R=null,ok3=false;
if(!cups){cups={};const o=ld('gp-cups',{});OLDT.forEach((j,i)=>{if(o[i])cups[j]=1})}
const ON=['海邊','森林','沙漠','雪山','夜晚城市','樂園'];log.forEach(l=>{if(l.k!=null){l.m=ON[l.k];delete l.k}});
const go=id=>{scr=id;$$('.scr').forEach(s=>s.classList.toggle('on',s.id==id));$('gl').style.visibility=id=='track'||id=='set'?'hidden':'visible';
 if(id=='car'||id=='home'||id=='done')show3('car');if(id=='driver')show3('drv');
 if(id=='car')drawCar();if(id=='driver')drawDrv();if(id=='track')drawTracks();if(id=='set')drawSet();
 const t={car:'選一台你喜歡的賽車',driver:'選一個車手',track:'選一個賽道'}[id];if(t)say(t)};
const show3=m=>{if(ok3)World.setShow(m,CARS[pk.c],DRV[pk.d])};
const th3={};const thumbs=(mode,box)=>{const L=mode=='car'?CARS:DRV;const step=i=>{if(i>=L.length){show3(mode);return}const b=box.children[i];if(!b)return;if(!th3[mode+i]&&ok3&&!R)th3[mode+i]=World.thumb(mode,mode=='car'?L[i]:CARS[pk.c],mode=='car'?DRV[0]:L[i],320,200);if(th3[mode+i])b.innerHTML=`<img alt="" src="${th3[mode+i]}">`;setTimeout(()=>step(i+1),th3[mode+i]?0:30)};step(0)};
const drawCar=()=>{$('carnm').innerHTML=Z(CARS[pk.c].n);const b=$('cars');if(!b.children.length)b.innerHTML=CARS.map((c,i)=>`<button data-i="${i}" aria-label="${plain(c.n)}"></button>`).join('');[...b.children].forEach((x,i)=>x.setAttribute('aria-pressed',i==pk.c));if(!b.querySelector('img'))thumbs('car',b)};
const drawDrv=()=>{$('drvnm').innerHTML=Z(DRV[pk.d].n);const b=$('drivers');if(!b.children.length)b.innerHTML=DRV.map((d,i)=>`<button data-i="${i}" aria-label="${plain(d.n)}"></button>`).join('');[...b.children].forEach((x,i)=>x.setAttribute('aria-pressed',i==pk.d));if(!b.querySelector('img'))thumbs('drv',b)};
$('cars').onclick=e=>{const b=e.target.closest('button');if(!b)return;pk.c=+b.dataset.i;sv('gp-pick',pk);drawCar();show3('car');audio();say(plain(CARS[pk.c].n));revDemo(.9)};
$('drivers').onclick=e=>{const b=e.target.closest('button');if(!b)return;pk.d=+b.dataset.i;sv('gp-pick',pk);drawDrv();show3('drv');sfx.tap();say(plain(DRV[pk.d].n))};
let demo=0;const revDemo=sec=>{const id=++demo,t0=performance.now();const f=()=>{if(id!=demo)return;const t=(performance.now()-t0)/1000/sec;if(t>1||R){if(!R)setEng(0,0,1,false);return}setEng(0,.15+.8*Math.sin(Math.PI*Math.min(1,t*1.1))**2,CARS[pk.c].p,true);requestAnimationFrame(f)};f()};
const CUP='<svg class="cup" viewBox="0 0 100 100"><path d="M28 8h44v26q0 26-22 28-22-2-22-28z" fill="url(#gd)"/><path d="M28 15H12q0 26 20 28M72 15h16q0 26-20 28" fill="none" stroke="#e0a21a" stroke-width="6"/><path d="M46 60h8v18h-8zM30 78h40v12H30z" fill="url(#gd)"/></svg>';
const drawTracks=()=>{$('tracks').innerHTML=TR.map((t,i)=>`<button data-i="${i}" aria-label="${plain(t.n)}"><img alt="" src="t_${i}.jpg">${cups[i]?CUP:''}<span class="nm">${Z(t.n)}</span></button>`).join('');drawLv();drawSpd()};
const drawSpd=()=>{const i=KMH.indexOf(+S.kmh);$$('.spd').forEach(d=>d.innerHTML=`<span>${Z('速ㄙㄨˋ度ㄉㄨˋ')}</span><button data-s="-1" aria-label="慢一點" ${i==0?'disabled':''}>−</button><output>${S.kmh}<small>公里</small></output><button data-s="1" aria-label="快一點" ${i==KMH.length-1?'disabled':''}>+</button>`)};
$$('.spd').forEach(d=>d.onclick=e=>{const b=e.target.closest('button');if(!b)return;S.kmh=KMH[clamp(KMH.indexOf(+S.kmh)+ +b.dataset.s,0,KMH.length-1)];save();audio();sfx.tap();drawSpd()});
const drawLv=()=>{$('lv').innerHTML=`<span>${Z('難ㄋㄢˊ度ㄉㄨˋ')}</span>`+LVN.map((n,i)=>`<button data-i="${i}" aria-pressed="${i==S.lv}"><b>${i+1}</b>${n}</button>`).join('')};
const setLv=i=>{S.lv=i;Object.assign(S,PRE[i]);save()};
$('lv').onclick=e=>{const b=e.target.closest('button');if(!b)return;setLv(+b.dataset.i);audio();sfx.tap();say('難度'+(S.lv+1));drawLv()};
$('tracks').onclick=e=>{const b=e.target.closest('button');if(b)startRace(+b.dataset.i)};
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>{audio();sfx.tap();go(b.dataset.go)}));
$('start').onclick=()=>{audio();revDemo(1.6);go('car')};
const holdB=(b,ms,f)=>{let t;const e=()=>{clearTimeout(t);b.classList.remove('h')};b.addEventListener('pointerdown',()=>{b.classList.add('h');t=setTimeout(()=>{e();f()},ms)});['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,e));b.addEventListener('click',x=>{if(x.detail===0)f()})};
holdB($('gear'),1200,()=>{audio();go('set')});holdB($('leave'),1200,()=>go('track'));holdB($('show'),1200,()=>$('ans').classList.toggle('on'));
document.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- 比賽 ---------- */
const L=World.STEP;let cur=0,busy=0;const key={l:0,r:0,g:0,b:0};
const msg=h=>{const m=$('msg');m.innerHTML=h;m.style.display=h?'block':'none'};
const plan=(ti,pics)=>{const VX=S.kmh/3.6,spw=VX/L,len=Math.round(clamp(SECS[S.len]*.82*spw,140+pics.length*46,1700)),r={ti,fin:len,pos:5,v:0,x:0,st:0,boards:[],ob:[],rows:[],riv:[],stars:0,hits:0,hO:0,hC:0,dod:0,wob:0,t:0};
 const side=Math.random()<.5?1:-1;pics.forEach((p,i)=>r.boards.push({at:Math.round(len*(.15+.71*(pics.length>1?i/(pics.length-1):.4))),p,sd:i%2?side:-side}));
 const ln=[-.62,0,.62],gap=Math.max(26,[0,6.5,5,3.8][S.cone]*spw),far=i=>r.boards.every(b=>i<b.at-24||i>b.at+3);let sf=1,u=0;
 if(+S.cone)for(let i=Math.max(72,Math.round(4.5*spw));i<len-26;i+=gap){const a=Math.round(i);if(!far(a))continue;
   // 安全車道要常常換邊，孩子才需要一直操控
   const bl=S.cone==3&&Math.random()<.5?2:1;let next;if(bl==2)next=shuf([0,1,2].filter(x=>x!=sf))[0];let hit;if(bl==2)hit=[0,1,2].filter(x=>x!=next);else if(sf==1){hit=[1];next=Math.random()<.5?0:2}else if(Math.random()<.4){hit=[sf];next=1}else{hit=[1];next=2-sf}
   const k=['cone','tyre','bar'][u++%3];hit.forEach(x=>r.ob.push({k,at:a,x:ln[x]}));sf=next;r.rows.push({at:a,hit:hit.map(x=>ln[x]),safe:ln[sf]});if(+S.star)for(const j of[-5,0,5])r.ob.push({k:'star',at:a+j,x:ln[sf]})}
 else if(+S.star)for(let i=64;i<len-40;i+=46){const l=ln[Math.random()*3|0];for(let j=0;j<3;j++)r.ob.push({k:'star',at:i+j*5,x:l})}
 const n=+S.riv,[lo,hi]=FR[S.lv],oc=shuf(CARS.filter((_,j)=>j!=pk.c)),od=shuf(DRV.filter((_,j)=>j!=pk.d));for(let i=0;i<n;i++){const x=ln[(i+1)%3];r.riv.push({p:14+i*8,x,lane:x,f:lo+(hi-lo)*(n>1?i/(n-1):.5),v:0,c:oc[i%5],d:od[i%5]})}
 r.x=0;return r};
const startRace=async ti=>{if(busy)return;if(!ok3){say('這台裝置無法顯示立體畫面');return}busy=1;audio();demo++;cur=ti;const tk=S.tracks[ti],av=tk.pics.filter(pic),ids=(tk.order=='fixed'?av:shuf(av)).slice(0,tk.n);
 $('load').style.display='grid';msg('');setEng(0,0,1,false);await new Promise(f=>setTimeout(f,60));const me=plan(ti,ids.map(pic));
 try{await World.build(TR[ti],{len:me.fin,boards:me.boards,ob:me.ob,riv:me.riv,noHalo:!+S.halo,rows:me.rows,hint:+S.hint,lead:clamp(S.kmh/3.6*3.2,45,150),car:CARS[pk.c],drv:DRV[pk.d],seed:ti*31+7})}catch(e){console.error(e);busy=0;$('load').style.display='none';return}
 R=me;R.state='wait';R.lt=3.4;R.li=0;key.l=key.r=key.g=key.b=0;key.w=null;go('race');const b=S.steer=='btn';$('race').classList.toggle('gas',!!+S.gas);$('bl').classList.toggle('on',b);$('br').classList.toggle('on',b);$('wz').classList.toggle('on',!b);['gas','brk'].forEach(i=>$(i).classList.toggle('on',!!+S.gas));$$('.ctl').forEach(c=>c.classList.remove('dn'));
 $('pause').style.display='none';$('stars').textContent=0;$('starc').style.display=+S.star?'':'none';const li=$('lights');li.style.display='flex';$$('i',li).forEach(i=>i.className='');
 R.face={gear:'N',kmh:0,pos:'',prog:0,thr:0,brk:0,rpm:.2};const gl=me.riv.length&&+S.goal;msg((gl?`<div>${Z('衝ㄔㄨㄥ進ㄐㄧㄣˋ前ㄑㄧㄢˊ')} ${S.goal} ${Z('名ㄇㄧㄥˊ')}！</div>`:'')+(ids.length?`<div>${Z('記ㄐㄧˋ住ㄓㄨˋ看ㄎㄢˋ板ㄅㄢˇ')}！</div>`:gl?'':Z('準ㄓㄨㄣˇ備ㄅㄟˋ！')));say((gl?`閃開障礙物和別的賽車，${S.goal==1?'跑第一名':'衝進前'+S.goal+'名'}。`:'')+(ids.length?'也要記住看板上的圖喔':'準備出發'));
 await new Promise(f=>setTimeout(f,50));$('load').style.display='none';busy=0};
const nearO=(r,at)=>{if(!+S.os)return 1;const z=S.kmh/3.6/L;return r.rows.some(o=>o.at>at-.5&&o.at-at<1.7*z)?[1,.75,.58][S.os]:1};
const pass=(r,k)=>!r.riv.length||!+S.goal||k<=S.goal;
const upd=dt=>{const r=R,p=CARS[pk.c].p,VX=S.kmh/3.6,w=World.w,fast=clamp((S.kmh-90)/260,0,1);r.t+=dt;const rank=1+r.riv.filter(o=>o.p>r.pos).length;
 if(r.state=='wait'){r.lt-=dt;const rv=.12+.1*Math.max(0,Math.sin(r.t*5))+(r.li>2?.32+.06*Math.sin(r.t*21):0);setEng(0,rv,p,true);r.face.rpm=rv;r.face.pos=rank;$('posc').innerHTML=`${rank}<small>/ ${r.riv.length+1}</small>`;$('posc').style.display=r.riv.length?'':'none';$('posc').classList.toggle('top3',pass(r,rank));
  if(r.lt<=0){const li=$('lights');if(r.li<5){li.children[r.li++].className='on';tone(440,.2,0,'square',.15);r.lt=r.li==5?1+Math.random()*.7:.75;if(r.li==1)msg('')}else{$$('i',li).forEach(i=>i.className='');tone(880,.6,0,'square',.2);r.state='go';r.t0=r.t;say('出發');setTimeout(()=>li.style.display='none',500)}}return}
 const at=r.pos/L,s=r.v/VX,fin=r.state=='end',c=w.p.c[clamp(at|0,0,w.p.c.length-1)]||0,man=!!+S.gas;
 const nb=r.boards.find(b=>b.at>at-1&&b.at-at<44);let tv=VX*Math.min((+S.slow&&S.kmh>60&&nb)?.58:1,nearO(r,at));if(!man)tv*=1-.26*fast*Math.min(1,Math.abs(c)/3);
 const thr=man?key.g:(r.v<tv?1:.25),brk=man?key.b:(r.v>tv*1.08?.6:0);if(man&&!key.g&&!fin)tv=0;if(man&&key.b)tv=0;const off=Math.abs(r.x)>1.04;if(off)tv*=S.lv>2?.4:.55;if(fin)tv=VX*.4;
 r.v+=clamp(tv-r.v,-VX*(man&&key.b?.95:man&&!key.g?.22:.6)*dt,VX*.3*(1.2-.6*s)*dt);r.v=Math.max(0,r.v);
 const ts=fin?clamp(-r.x*2,-1,1):S.steer=='wheel'&&key.w!=null?key.w:key.r-key.l;r.st+=(ts-r.st)*Math.min(1,dt*(S.lv>2?6:8));
 r.x+=r.st*dt*1.5*Math.min(1,s*1.7)-(fin?0:c/3*s*s*[0,.32,.68,1][S.assist]*dt);const lim=S.assist==0?1.03:1.62;if(Math.abs(r.x)>lim){if(lim>1.5&&r.v>14&&!r.gr){r.gr=.5;r.hits++;r.wob=.4;sfx.hit();r.v*=.6}r.x=clamp(r.x,-lim,lim)}r.gr=Math.max(0,(r.gr||0)-dt);
 const p0=r.pos;r.pos+=r.v*dt;r.wob=Math.max(0,r.wob-dt);const n1=r.pos/L,n0=p0/L;
 r.ob.forEach(o=>{if(o.got||o.ps)return;const st=o.k=='star',W=st?.34:o.k=='cone'?.33:.36;if(o.at>=n0-.4&&o.at<=n1+.9&&Math.abs(o.x-r.x)<W){o.got=1;if(st){r.stars++;$('stars').textContent=r.stars;sfx.star()}else{r.hO++;bump([.25,.2,.15,.15,.15][S.lv])}}else if(o.at<n0-.5){o.ps=1;if(!st)r.dod++}});
 const PW=.36;r.riv.forEach((o,oi)=>{const a=o.p-p0,q=w.p.c[clamp(o.p/L|0,0,w.p.c.length-1)]||0,oa=o.p/L,bd=+S.slow&&S.kmh>60&&r.boards.some(b=>b.at>oa-1&&b.at-oa<44);let t=VX*o.f*Math.min(bd?.58:1,nearO(r,oa))*(1-.26*fast*Math.min(1,Math.abs(q)/3))*(fin?.8:1);if(a<0&&a>-9&&Math.abs(o.x-r.x)<PW)t=Math.min(t,r.v*.92);
  // 對手也會閃障礙物、彼此保持距離
  const ho=r.ob.find(b=>b.k!='star'&&!b.got&&b.at>oa-1&&b.at-oa<18&&Math.abs(b.x-o.lane)<.35);if(ho){const f=[-.62,0,.62].filter(x=>!r.ob.some(b=>b.k!='star'&&!b.got&&b.at==ho.at&&Math.abs(b.x-x)<.35));if(f.length)o.lane=f.sort((x,y)=>Math.abs(x-o.x)-Math.abs(y-o.x))[0]}
  const ah=[{p:r.pos,x:r.x,v:r.v},...r.riv.filter(z=>z!=o)],slow=ah.find(z=>z.p>o.p&&z.p-o.p<Math.max(15,o.v*.8)&&z.v<VX*o.f*.97&&Math.abs(z.x-o.lane)<.42);
  o.lc=Math.max(0,(o.lc||0)-dt);if(slow&&!ho&&!o.lc){const f=[-.62,0,.62].filter(x=>!ah.some(z=>z.p>o.p-8&&z.p-o.p<14&&Math.abs(z.x-x)<.42)&&!r.ob.some(b=>b.k!='star'&&!b.got&&b.at>oa-1&&b.at-oa<16&&Math.abs(b.x-x)<.35));if(f.length){o.lane=f.sort((x,y)=>Math.abs(x-o.x)-Math.abs(y-o.x))[0];o.lc=1.2}}
  for(const z of r.riv)if(z!=o&&z.p>o.p&&z.p-o.p<8&&Math.abs(z.x-o.x)<.36)t=Math.min(t,z.v*.97);
  o.v+=clamp(t-o.v,-VX*.8*dt,VX*.26*dt);o.p+=Math.max(0,o.v)*dt;const dx=clamp(o.lane-o.x,-1,1);o.yaw=dx*.12;o.x+=clamp(dx*2,-.75,.75)*dt;
  // 賽車是實心的：正後方撞上會被擋住，旁邊擦撞會被推開
  const d=o.p-r.pos,ax=r.x-o.x;o.cd=Math.max(0,(o.cd||0)-dt);if(Math.abs(d)<5.1&&Math.abs(ax)<PW&&!fin){if(a>=4.7){r.pos=Math.min(r.pos,o.p-5.1);if(!o.cd){o.cd=1;r.hC++;bump(.55)}r.v=Math.min(r.v,o.v*.9)}else if(a<=-4.7){o.p=Math.min(o.p,r.pos-5.1);o.v=Math.min(o.v,r.v*.9)}else{r.x=o.x+(ax>=0?1:-1)*PW;if(Math.abs(r.x)>1.02){r.x=clamp(r.x,-1.02,1.02);o.x=r.x-(ax>=0?1:-1)*PW;o.lane=o.x>0?.0:0}if(!o.cd){o.cd=1;r.hC++;bump(.85)}}}
  if(a>0&&d<=0||a<=0&&d>0)sfx.pass()});
 r.boards.forEach(b=>{if(+S.say&&!b.said&&b.at-n1<24){b.said=1;if(b.p.n)sayX(b.p.n)}});
 const rr=clamp(r.v/VX,0,1),kr=clamp(r.v/97*1.02,0,1);setEng(Math.max(kr,rr*.75),man&&r.v<2?.14:null,p,true,Math.abs(r.x)>.94&&r.v>6,clamp(Math.abs(r.st)*s*s-.45,0,.5)*1.6);
 const gr=gearOf(Math.max(kr,rr*.75)),pc=clamp(n1/r.fin,0,1);$('prog').firstChild.style.width=pc*100+'%';$('prog').querySelector('b').style.left=pc*100+'%';Object.assign(r.face,{gear:r.v<2?'N':gr,kmh:Math.round(r.v*3.6),pos:rank,prog:pc,thr,brk,rpm:clamp(Math.max(kr,rr*.75)*8-(gr-1),0,1)*.7+.3});
 if(rank!=r.rk){r.rk=rank;$('posc').innerHTML=`${rank}<small>/ ${r.riv.length+1}</small>`;$('posc').classList.toggle('top3',pass(r,rank))}
 if(!fin&&n1>=r.fin){r.state='end';r.rank=rank;r.sec=Math.round(r.t-r.t0);r.et=r.t;sfx.win();msg(Z('到ㄉㄠˋ終ㄓㄨㄥ點ㄉㄧㄢˇ了ㄌㄜ˙！'));say('到終點了');$$('.ctl').forEach(c=>c.classList.remove('on'));$('wz').classList.remove('on')}
 if(fin&&(r.t-r.et>3||n1>r.fin+150)){msg('');setEng(0,0,1,false);R=null;World.dispose();done(r)}};
const bump=k=>{R.hits++;R.v*=k;R.wob=.6;sfx.hit()};
const bind=(id,k)=>{const b=$(id),up=()=>{key[k]=0;b.classList.remove('dn')};b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}key[k]=1;b.classList.add('dn')});['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,up))};
bind('bl','l');bind('br','r');bind('gas','g');bind('brk','b');
{const w=$('wz');let x0=null;w.addEventListener('pointerdown',e=>{e.preventDefault();try{w.setPointerCapture(e.pointerId)}catch{}x0=e.clientX;key.w=0});w.addEventListener('pointermove',e=>{if(x0==null)return;key.w=clamp((e.clientX-x0)/Math.max(70,innerWidth*.1),-1,1)});['pointerup','pointercancel','lostpointercapture'].forEach(n=>w.addEventListener(n,()=>{x0=null;key.w=null}))}
const km={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'g',ArrowDown:'b'};addEventListener('keydown',e=>{if(R&&km[e.key]){key[km[e.key]]=1;e.preventDefault()}});addEventListener('keyup',e=>{if(km[e.key])key[km[e.key]]=0});
const pause=()=>{if(!R||R.ps)return;R.ps=1;key.l=key.r=key.g=key.b=0;setEng(0,0,1,false);drawSpd();$('pause').style.display='grid'};
$('pz').onclick=pause;document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();setEng(0,0,1,false)}});
$('resume').onclick=()=>{audio();if(R)R.ps=0;$('pause').style.display='none'};$('quit').onclick=()=>{R=null;World.dispose();msg('');go('track')};$('again').onclick=()=>startRace(cur);
const done=r=>{const ok=pass(r,r.rank);if(ok){cups[r.ti]=1;sv('gp-cups2',cups)}log.unshift({t:Date.now(),m:plain(TR[r.ti].n),q:S.kmh,v:S.lv+1,r:r.rank+'/'+(r.riv.length+1),p:ok?1:0,o:r.dod,ho:r.hO,hc:r.hC,h:r.hits,b:r.boards.map(b=>b.p.n||'自訂圖片').join('、'),s:r.stars,c:r.sec});log.length=Math.min(60,log.length);sv('gp-log',log);
 go('done');const z=ok?'過ㄍㄨㄛˋ關ㄍㄨㄢ了ㄌㄜ˙！':'再ㄗㄞˋ試ㄕˋ一ㄧˊ次ㄘˋ！';$('dh').innerHTML=Z(z);$('dh').setAttribute('aria-label',plain(z));
 $('sum').innerHTML=(r.riv.length?`<div class="chip">${ok?CUP.replace('class="cup"',''):''}${Z('第ㄉㄧˋ')} ${r.rank} ${Z('名ㄇㄧㄥˊ')}</div>`:'')+(+S.star?`<div class="chip"><svg viewBox="0 0 100 100"><use href="#star"/></svg>${r.stars}</div>`:'')+(ok?'':`<div class="chip goal">${Z('要ㄧㄠˋ跑ㄆㄠˇ進ㄐㄧㄣˋ前ㄑㄧㄢˊ')} ${S.goal} ${Z('名ㄇㄧㄥˊ')}</div>`);
 $('again').innerHTML=Z(ok?'再ㄗㄞˋ玩ㄨㄢˊ一ㄧˊ次ㄘˋ':'重ㄔㄨㄥˊ新ㄒㄧㄣ比ㄅㄧˇ賽ㄙㄞˋ');$('again').className='big'+(ok?' w':'');$('next').style.display=ok?'':'none';$('leave').style.display=ok?'none':'';
 $('ans').classList.remove('on');$('ans').innerHTML=r.boards.map((b,i)=>`<figure><img alt="" src="${esc(b.p.src)}">${i+1} ${esc(b.p.n||'')}</figure>`).join('');$('show').style.display=r.boards.length?'':'none';if(ok)sfx.win();else sfx.tap();say(ok?(r.rank==1&&r.riv.length?'太棒了，第一名，過關了':'太棒了，過關了'):`差一點點，這次是第${r.rank}名。閃開障礙物，再試一次`)};

/* ---------- 主迴圈 ---------- */
let last=performance.now();const loop=now=>{requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(!ok3||busy)return;if(R){World.size(innerWidth,innerHeight);if(!R.ps)upd(dt);if(R)World.frame(R,R.ps?0:dt)}else if(scr!='track'&&scr!='set'){World.size(innerWidth,innerHeight);World.drawShow(now/1000)}};

/* ---------- 老師設定 ---------- */
let tt=0;
const drawSet=()=>{$$('[data-k]').forEach(d=>$$('button',d).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==String(S[d.dataset.k]))));$('ev').value=S.ev;$('fv').value=S.fv;
 $('ttabs').innerHTML=TR.map((t,i)=>`<button data-i="${i}" aria-pressed="${i==tt}">${plain(t.n)}（${S.tracks[i].n}）</button>`).join('');drawLib();
 $('log').innerHTML=log.map(l=>{const d=new Date(l.t);return`<tr><td>${d.getMonth()+1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2,0)}<td>${esc(l.m||'')}<td>${l.q??'–'}<td>${l.v??'–'}<td>${l.r??'–'}<td>${l.p==null?'–':l.p?'過關':'未過'}<td>${l.o==null?'–':l.o+'/'+(l.o+l.ho)}<td>${l.ho??'–'}<td>${l.hc??l.h}<td>${l.s}<td>${l.c}<td>${esc(l.b??l.n+' 個')}`}).join('')||'<tr><td colspan="12">玩完一場就會出現在這裡。'};
const drawLib=()=>{const T=S.tracks[tt];$('nn').textContent=T.n;$$('[data-tk=order] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==T.order));
 const have=T.pics.filter(pic);$('warn').textContent=have.length<T.n?`只勾選了 ${have.length} 張圖，所以會出現 ${have.length} 個看板。再多選幾張就可以了。`:'';
 $('lib').innerHTML=lib().map(p=>{const i=have.indexOf(p.id),u=p.id[0]=='u'&&PICS.includes(p);return`<div class="p ${i<0?'':'on'}" data-n="${T.order=='fixed'?i+1:'✓'}" data-id="${esc(p.id)}"><button aria-pressed="${i>=0}" aria-label="${esc(p.n||'自訂圖片')}"><img alt="" src="${esc(p.src)}"></button>${u?`<input id="n-${esc(p.id)}" value="${esc(p.n)}" placeholder="名稱" aria-label="圖片名稱" maxlength="12"><button class="del">刪</button>`:`<span>${esc(p.n)}</span>`}</div>`}).join('')};
$('ttabs').onclick=e=>{const b=e.target.closest('button');if(b){tt=+b.dataset.i;drawSet()}};
const addN=d=>{const T=S.tracks[tt];T.n=clamp(T.n+d,0,10);save();drawSet()};$('nm').onclick=()=>addN(-1);$('np').onclick=()=>addN(1);
$$('[data-tk=order] button').forEach(b=>b.onclick=()=>{S.tracks[tt].order=b.dataset.v;save();drawLib()});
$('none').onclick=()=>{S.tracks[tt].pics=[];save();drawLib()};
$('allt').onclick=e=>{S.tracks=S.tracks.map(()=>JSON.parse(JSON.stringify(S.tracks[tt])));save();drawSet();e.target.textContent='已套用';setTimeout(()=>e.target.textContent='這個設定套用到全部賽道',1500)};
$('lib').onclick=e=>{const b=e.target.closest('button'),w=e.target.closest('.p');if(!b||!w)return;const id=w.dataset.id,T=S.tracks[tt];
 if(b.className=='del'){if(b.textContent=='刪'){b.textContent='確定刪除';setTimeout(()=>{if(b.isConnected)b.textContent='刪'},2500);return}PICS=PICS.filter(p=>p.id!=id);sv('gp-pics',PICS);S.tracks.forEach(t=>t.pics=t.pics.filter(x=>x!=id));if(ready)db.doc('pics/'+id).delete().catch(()=>{})}
 else T.pics=T.pics.includes(id)?T.pics.filter(x=>x!=id):[...T.pics,id];save();drawLib()};
$('lib').addEventListener('change',e=>{const w=e.target.closest('.p'),p=w&&PICS.find(p=>p.id==w.dataset.id);if(p){p.n=e.target.value.trim();p.loc=1;sv('gp-pics',PICS);pushPic(p)}});
$('up').onchange=async e=>{let bad=0;for(const f of[...e.target.files]){try{const u=URL.createObjectURL(f),im=new Image;im.src=u;await im.decode();const k=Math.min(1,360/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,im.naturalWidth*k);c.height=Math.max(1,im.naturalHeight*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
  const p={id:'u'+Date.now().toString(36)+(Math.random()*1e6|0).toString(36),n:'',src:c.toDataURL('image/jpeg',.82),t:Date.now(),loc:1};PICS.unshift(p);S.tracks[tt].pics.push(p.id);pushPic(p)}catch{bad++}}
 e.target.value='';sv('gp-pics',PICS);save();drawLib();if(bad)$('warn').textContent=`有 ${bad} 張圖片打不開，請改用 JPG 或 PNG。`};
$$('[data-k]').forEach(d=>d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;if(d.dataset.k=='lv')setLv(+v);else{S[d.dataset.k]=isNaN(v)?v:+v;save()}drawSet()});
['ev','fv'].forEach(k=>$(k).oninput=e=>{S[k]=+e.target.value;save()});$('ev').onchange=()=>{audio();revDemo(1.5)};$('fv').onchange=()=>{audio();sfx.ok()};
$('testsnd').onclick=()=>{audio();const id=++demo,t0=performance.now(),f=()=>{const t=(performance.now()-t0)/5000;if(id!=demo||R)return;if(t>1){setEng(0,0,1,false);return}setEng(Math.min(1,t*1.15),null,CARS[pk.c].p,true);requestAnimationFrame(f)};f()};
$('setx').onclick=()=>{demo++;setEng(0,0,1,false);go('home')};
$('cplog').onclick=e=>{const x=['時間\t賽道\t時速\t等級\t名次\t過關\t閃過障礙物\t撞障礙物\t撞賽車\t星星\t秒數\t看板',...log.map(l=>[new Date(l.t).toLocaleString('zh-TW'),l.m,l.q??'',l.v??'',l.r??'',l.p==null?'':l.p?'過關':'未過',l.o??'',l.ho??'',l.hc??l.h,l.s,l.c,l.b??l.n].join('\t'))].join('\n');navigator.clipboard.writeText(x).then(()=>e.target.textContent='已複製',()=>e.target.textContent='這裡無法複製').finally(()=>setTimeout(()=>e.target.textContent='複製紀錄',1500))};
$('clr').onclick=e=>{const b=e.target;if(b.textContent!='再按一次確定清除'){b.textContent='再按一次確定清除';setTimeout(()=>b.textContent='清除紀錄和獎盃',2500);return}log=[];cups={};sv('gp-log',log);sv('gp-cups2',cups);b.textContent='清除紀錄和獎盃';drawSet()};

(async()=>{try{await Promise.race([document.fonts.load('40px "Racing Sans One"'),new Promise(f=>setTimeout(f,1800))])}catch{}
 try{World.init($('gl'));ok3=true;World.size(innerWidth,innerHeight)}catch(e){console.error(e);$('home').insertAdjacentHTML('beforeend','<p style="padding:0 20px 20px;text-align:center">這台裝置的瀏覽器無法顯示 3D 畫面，請更新瀏覽器或換一台裝置。</p>')}
 go('home');requestAnimationFrame(loop)})();
/*DBG*/
}
