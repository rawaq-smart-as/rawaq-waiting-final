function sQBoxOf(q){return `<div style="padding:16px;border-radius:16px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.08);font-size:1.2rem;line-height:1.9;font-weight:700;color:var(--deep)">${q.q}</div>`;}
function tgStart(){const a=+$('tga').value,b=+$('tgb').value;if(a===b){toast('اختاري فريقين مختلفين');return;}tg={a,b,pos:0,over:false,res:'',t:15,cur:sNext()};tgTick();renderExt();}
function tgTick(){sClear();sTimer=setInterval(()=>{if(!tg||tg.res||!$('ext').classList.contains('on'))return;tg.t--;if(tg.t<=0){tg.res='⏱️ انتهى الوقت. الإجابة: <b>'+tg.cur.o[tg.cur.a]+'</b>';}renderExt();},1000);}
function tgAns(si,oi){if(tg.res)return;const ok=oi===tg.cur.a,fast=tg.t>=9;const dir=si===0?1:-1;
  const step=ok?(fast?2:1):1,move=ok?dir*step:-dir*step;tg.pos=Math.max(-5,Math.min(5,tg.pos+move));
  tg.res=(ok?'✅ إجابة صحيحة':'❌ إجابة خاطئة')+' من '+teams[si?tg.b:tg.a].name+': '+(ok?'شدّوا '+toAr(step)+' خطوة':'الخصم يشدّ خطوة')+'. الإجابة: <b>'+tg.cur.o[tg.cur.a]+'</b>';
  if(Math.abs(tg.pos)>=5){tg.over=true;sClear();}
  renderExt();}
function tgNext(){tg.cur=sNext();tg.res='';tg.t=15;renderExt();}

/* ===== رحلة فاطمة المستكشف: عرض سينمائي بست محطات؛ المعلمة تعدّل الأسئلة فقط ===== */
let NTS=[
 {n:'الرياض',ic:'🏙️',sky:['#0f2a5c','#f59e0b'],f:'الرياض عاصمة المملكة، وفيها قصر المصمك وبرج المملكة.',q:'ما عاصمة المملكة العربية السعودية؟',o:['الرياض','جدة','الدمام'],a:0},
 {n:'الدرعية',ic:'🏰',sky:['#7c2d12','#fbbf24'],f:'حي الطريف في الدرعية مسجّل في قائمة التراث العالمي لليونسكو.',q:'الدرعية هي عاصمة أي دولة سعودية؟',o:['الأولى','الثانية','الثالثة'],a:0},
 {n:'العلا',ic:'🪨',sky:['#78350f','#fcd34d'],f:'في العلا الحِجر (مدائن صالح) وجبال رملية منحوتة بفعل الرياح.',q:'أول موقع سعودي سُجّل في قائمة التراث العالمي لليونسكو هو:',o:['الحِجر (مدائن صالح)','جدة التاريخية','الدرعية'],a:0},
 {n:'جدة التاريخية',ic:'🕌',sky:['#0e7490','#fde68a'],f:'تشتهر جدة التاريخية (البلد) بمبانيها القديمة ورواشينها الخشبية.',q:'تشتهر البيوت القديمة في جدة التاريخية بـ:',o:['الرواشين الخشبية','الأبراج الزجاجية','القباب الذهبية'],a:0},
 {n:'عسير',ic:'⛰️',sky:['#14532d','#bbf7d0'],f:'منطقة عسير جبلية خضراء وأجواؤها معتدلة صيفًا، وفيها مدينة أبها.',q:'أي منطقة تشتهر بجبالها الخضراء وأجوائها المعتدلة صيفًا؟',o:['عسير','الشرقية','الجوف'],a:0},
 {n:'مكة المكرمة',ic:'🕋',sky:['#1e1b4b','#a5b4fc'],f:'مكة المكرمة قبلة المسلمين ومقصد الحجاج والمعتمرين.',q:'في أي مدينة تقع الكعبة المشرفة؟',o:['مكة المكرمة','المدينة المنورة','الطائف'],a:0}
];
let NT={ph:'intro',i:0,keys:0,tries:0,first:true,t0:0,raf:0,editing:false,wrong:[]};
function ntReset(){cancelAnimationFrame(NT.raf);NT={ph:'intro',i:0,keys:0,tries:0,first:true,t0:performance.now(),raf:0,editing:false,wrong:[]};renderNT();}
function renderNT(){
  const E=$('nt');cancelAnimationFrame(NT.raf);
  if(NT.editing){
   E.innerHTML=`<div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0;color:var(--deep)">✏️ أسئلة رحلة فاطمة</h3><button class="btn ghost" onclick="NT.editing=false;renderNT()">↩ رجوع</button></div>
   <p style="margin:6px 0 10px;color:var(--muted)">لكل أثر: اسم المكان، وسؤال، وثلاثة اختيارات، وحدّدي الصحيح. الأسئلة المعبأة مسبقًا أمثلة عن معالم المملكة، فعدّليها لتناسب درسك. لا يتم الحفظ بعد إغلاق الصفحة.</p>
   ${NTS.map((s,i)=>`<div style="padding:10px;border-radius:14px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.08);margin-bottom:8px;border-right:6px solid #f59e0b"><b>الأثر ${toAr(i+1)} ${s.ic}</b>
     <input id="ntn${i}" value="${s.n}" placeholder="اسم المكان" style="width:100%;box-sizing:border-box;margin:4px 0">
     <input id="ntf${i}" value="${s.f}" placeholder="معلومة قصيرة (اختياري)" style="width:100%;box-sizing:border-box;margin:4px 0">
     <input id="ntq${i}" value="${s.q}" placeholder="السؤال" style="width:100%;box-sizing:border-box;margin:4px 0">
     ${s.o.map((o,j)=>`<div class="row" style="align-items:center;margin:2px 0"><input type="radio" name="nta${i}" value="${j}" ${j===s.a?'checked':''}><input id="nto${i}_${j}" value="${o}" style="flex:1" placeholder="الاختيار ${toAr(j+1)}"></div>`).join('')}</div>`).join('')}
   <button class="btn" onclick="ntSave()">💾 حفظ الأسئلة</button>`;return;}
  const s=NTS[Math.min(NT.i,5)];
  E.innerHTML=`<div class="row" style="justify-content:space-between;align-items:center;flex-wrap:wrap"><h3 style="margin:0;color:var(--deep)">🐿️ رحلة فاطمة المستكشف</h3><button class="btn ghost" onclick="NT.editing=true;renderNT()">✏️ تعديل الأسئلة</button></div>
   <div style="margin:8px 0;display:flex;gap:6px;align-items:center;flex-wrap:wrap"><b>المفاتيح:</b>${[0,1,2,3,4,5].map(i=>`<span style="font-size:1.6rem;opacity:${i<NT.keys?1:.2};transition:.4s">🔑</span>`).join('')}<span style="margin-right:auto;color:var(--muted)">الأثر ${toAr(Math.min(NT.i+1,6))} من ٦</span></div>
   <canvas id="ntcv" width="640" height="300" style="width:100%;border-radius:18px;box-shadow:0 4px 14px rgba(0,0,0,.15)"></canvas>
   <div id="ntp" style="margin-top:10px"></div>`;
  ntPanel();NT.t0=performance.now();ntLoop();
}
function ntPanel(){
  const P=$('ntp');if(!P)return;const s=NTS[Math.min(NT.i,5)];
  if(NT.ph==='intro'){P.innerHTML=`<div style="text-align:center;padding:10px;line-height:2"><div style="font-size:1.4rem;font-weight:800;color:var(--deep)">انضمي إلى فاطمة في رحلة عبر معالم المملكة!</div><div>٦ آثار متسلسلة، وكل إجابة صحيحة تفتح مفتاحًا 🔑 وتكمل الرحلة.</div><div class="row" style="justify-content:center;align-items:center;margin-top:6px">${teamSelect('ntteam')}<button class="btn" onclick="ntGo()">🚀 ابدئي الرحلة</button></div></div>`;return;}
  if(NT.ph==='travel'){P.innerHTML=`<div style="text-align:center;color:var(--muted);padding:10px">🐿️ فاطمة في الطريق إلى ${s.n}...</div>`;return;}
  if(NT.ph==='q'){P.innerHTML=`<div style="padding:12px;border-radius:16px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.08)"><div style="color:#b45309;font-weight:800">${s.ic} ${s.n}</div><div style="color:var(--muted);margin:4px 0">${s.f||''}</div>
    <div style="font-size:1.25rem;font-weight:800;color:var(--deep);line-height:1.9;margin:6px 0">${s.q}</div>
    <div style="display:grid;gap:8px">${s.o.map((o,j)=>`<button class="btn ${NT.wrong.includes(j)?'ghost':''}" style="text-align:right" ${NT.wrong.includes(j)?'disabled':''} onclick="ntAns(${j})">${['أ','ب','ج'][j]}) ${o}</button>`).join('')}</div>
    <div id="ntmsg" style="margin-top:8px">${NT.wrong.length?'🤔 حاولي مرة أخرى، ففاطمة تنتظر!':''}</div></div>`;return;}
  if(NT.ph==='win'){P.innerHTML=`<div style="text-align:center;padding:12px;border-radius:16px;background:#f0fdf4"><div style="font-size:2.4rem">🔑</div><div style="font-weight:800;color:#047857;font-size:1.2rem">أحسنتم! حصلتم على المفتاح ${toAr(NT.keys)}</div><button class="btn" style="margin-top:8px" onclick="ntNext()">${NT.i>=5?'🏁 افتحي صندوق الرحلة':'تابعي الرحلة ▶'}</button></div>`;return;}
  if(NT.ph==='done'){P.innerHTML=`<div style="text-align:center;padding:14px;border-radius:16px;background:linear-gradient(135deg,#fef3c7,#dcfce7)"><div style="font-size:2.6rem">🏆🐿️🔑</div><h3 style="color:var(--deep);margin:4px 0">أكملت فاطمة الرحلة وجمعتم المفاتيح الستة!</h3><p>🎁 +٣ لـ ${teams[NT.team].name} (ومعها +١ عن كل مفتاح من أول محاولة)</p><button class="btn" onclick="ntReset()">🔁 رحلة جديدة</button></div>`;return;}
}
function ntGo(){NT.team=+$('ntteam').value;NT.ph='travel';NT.t0=performance.now();ntPanel();setTimeout(()=>{if(NT.ph==='travel'){NT.ph='q';ntPanel();}},2400);}
function ntAns(j){const s=NTS[NT.i];
  if(j===s.a){NT.keys++;if(NT.wrong.length===0){addPts(NT.team,1);}NT.ph='win';NT.wrong=[];burst();ntPanel();renderKeysOnly();}
  else{NT.wrong.push(j);ntPanel();}}
function renderKeysOnly(){const r=$('nt');if(!r)return;const k=r.querySelectorAll('span[style*="1.6rem"]');k.forEach((e,i)=>e.style.opacity=i<NT.keys?1:.2);}
function ntNext(){if(NT.i>=5){NT.ph='done';NT.bonus=false;addPts(NT.team,3);burst();ntPanel();return;}NT.i++;NT.ph='travel';NT.t0=performance.now();NT.wrong=[];renderNT();NT.ph='travel';ntPanel();setTimeout(()=>{if(NT.ph==='travel'){NT.ph='q';ntPanel();}},2400);}
function ntSave(){const N=[];for(let i=0;i<6;i++){const o=[0,1,2].map(j=>$('nto'+i+'_'+j).value.trim());const q=$('ntq'+i).value.trim(),n=$('ntn'+i).value.trim();
  if(!q||!n||o.some(x=>!x)){toast('أكملي الأثر '+toAr(i+1)+': المكان والسؤال والاختيارات الثلاثة');return;}
  const r=document.querySelector('input[name=nta'+i+']:checked');N.push({...NTS[i],n,f:$('ntf'+i).value.trim(),q,o,a:r?+r.value:0});}
  NTS=N;toast('تم الحفظ');ntReset();}
function ntLoop(){
  const cv=$('ntcv');if(!cv)return;const x=cv.getContext('2d');x.direction='ltr';
  const s=NTS[Math.min(NT.i,5)],t=(performance.now()-NT.t0)/1000;
  const g=x.createLinearGradient(0,0,0,300);g.addColorStop(0,s.sky[0]);g.addColorStop(.75,s.sky[1]);g.addColorStop(1,s.sky[1]);x.fillStyle=g;x.fillRect(0,0,640,300);
  x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(560,60,26,0,7);x.fill();
  for(let i=0;i<4;i++){const cx=((i*190+t*14)%800)-80;x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(cx,50+i*22,44,13,0,0,7);x.ellipse(cx+26,44+i*22,28,11,0,0,7);x.fill();}
  const par=NT.ph==='travel'?t*30:0;
  x.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<6;i++){const bx=((i*140-par*.4)%840+840)%840-100;x.beginPath();x.moveTo(bx,220);x.lineTo(bx+70,150+(i%3)*18);x.lineTo(bx+140,220);x.fill();}
  x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,230,640,70);x.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<10;i++){const px=((i*80-par)%800+800)%800-60;x.fillRect(px,262,36,5);}
  const lm=NT.ph==='intro'?0:1,reveal=NT.ph==='travel'?Math.min(1,t/2):1;
  x.textAlign='center';x.textBaseline='alphabetic';
  if(lm){x.globalAlpha=reveal;x.font='96px serif';x.fillStyle='#fff';x.fillText(s.ic,500,238-Math.sin(t*1.5)*3);x.globalAlpha=1;
    x.font='bold 22px sans-serif';x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=6;x.fillText(s.n,500,278);x.shadowBlur=0;}
  let sx=120;if(NT.ph==='travel')sx=-40+Math.min(1,t/2.2)*230;else if(NT.ph==='intro')sx=300;else sx=230;
  const bob=NT.ph==='travel'?Math.abs(Math.sin(t*9))*9:Math.sin(t*3)*2;
  x.font='58px serif';x.fillText('🐿️',sx,240-bob);
  if(NT.ph==='win'||NT.ph==='done'){x.font='34px serif';x.fillText('🔑',sx+30,190-Math.abs(Math.sin(t*4))*14);}
  NT.raf=requestAnimationFrame(()=>{if($('nt').classList.contains('on'))ntLoop();});
}
