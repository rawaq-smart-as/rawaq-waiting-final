function startStation(i){
  if(stTimer)clearInterval(stTimer);
  stActive=i; stLeft=STATIONS[i].m*60;
  stTimer=setInterval(()=>{
    stLeft--;
    if(stLeft<=0){
      clearInterval(stTimer); stTimer=null;
      schedEvidence.push({p:'محطة '+(i+1),teacher:$('teacher').value.trim()||'—',cls:$('klass').value.trim()||'—',act:STATIONS[i].n,time:new Date().toLocaleTimeString('ar-SA'),pts:'انتهت المحطة وسُجّل الشاهد'});
      stActive=-1; toast('انتهت المحطة وسُجّل الشاهد');
    }
    renderTrip();
  },1000);
  renderTrip();
}
function addNafes(idx){
  const free=stGame.findIndex(g=>!g);
  if(free<0){toast('كل المحطات فيها لعبة');return;}
  stGame[free]=NAFES[idx].t; renderTrip(); toast('أُدرجت اللعبة في المحطة '+(free+1));
}

/* المختبر */
function renderLab(){
  $('lab').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">🧪 المختبر الافتراضي</h3>
    <p class="hint" style="margin-top:0">تمثيل تفاعلي تبسيطي، وليس نموذجاً ثلاثي الأبعاد حقيقياً بعد.</p>
    <div class="atom"><div class="orbit"></div><div class="orbit o2"></div><div class="nucleus"></div></div>
    <div class="row" style="justify-content:center">
      <button class="btn" onclick="circuit=!circuit;renderLab()">${circuit?'افتحي المفتاح':'أغلقي المفتاح'}</button>
      <button class="btn ghost" onclick="batt=Math.max(0,batt-1);renderLab()">− بطارية</button>
      <span class="chip" style="background:var(--mint);color:var(--deep);border-color:var(--line)">البطاريات: ${batt}</span>
      <button class="btn ghost" onclick="batt=Math.min(4,batt+1);renderLab()">+ بطارية</button>
    </div>
    <div class="hint" style="text-align:center;margin-top:10px">${circuit&&batt>0?'💡 المصباح مضيء':'المصباح مطفأ: يضيء عند اكتمال المسار ووجود بطارية'}</div>`;
}

/* التقارير */
function renderReports(){
  const cards=[1,2,3,4,5,6,7].map(p=>{const r=sched.find(x=>x.p===p); return `<div class="station"><b>الحصة ${p}</b><div class="hint" style="margin-top:6px">${r?r.teacher+' · '+r.cls:'لا حصة انتظار في هذه الفترة'}</div></div>`;}).join('');
  $('reports').innerHTML=`<h3 style="margin:0 0 10px;color:var(--deep)">📊 الشواهد والتقارير</h3>
    <div class="scores">
      <div class="team"><b>جداول مؤرشفة</b><div class="pts">${archives.length}</div></div>
      <div class="team"><b>شواهد موثّقة</b><div class="pts">${schedEvidence.length}</div></div>
      <div class="team"><b>عناصر نافس المعروضة</b><div class="pts">${NAFES.length}</div></div>
      <div class="team"><b>نقاط الهدوء</b><div class="pts">${quietPts}</div></div>
    </div>
    <h4 style="color:var(--deep);margin:14px 0 6px">إنفوجرافيك الحصص</h4>
    <div class="stations">${cards}</div>
    <div class="row" style="margin-top:12px"><button class="btn" onclick="window.print()">🖨️ طباعة / حفظ PDF</button></div>`;
}

/* مقياس الضجيج: يُحفظ المستوى فقط، ولا يُسجَّل الصوت */
let noiseStream=null, noiseCtx=null, noiseTimer=null, noiseLevel=0, quietPts=0;
async function micOn(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('المتصفح لا يدعم الميكروفون هنا');return;}
  try{
    noiseStream=await navigator.mediaDevices.getUserMedia({audio:true});
    noiseCtx=new (window.AudioContext||window.webkitAudioContext)();
    const an=noiseCtx.createAnalyser(); an.fftSize=512;
    noiseCtx.createMediaStreamSource(noiseStream).connect(an);
    const buf=new Uint8Array(an.fftSize);
    clearInterval(noiseTimer);
    noiseTimer=setInterval(()=>{
      an.getByteTimeDomainData(buf);
      let s=0; for(const v of buf){const x=(v-128)/128; s+=x*x;}
      noiseLevel=Math.min(100,Math.round(Math.sqrt(s/buf.length)*300));
      paintNoise();
    },300);
    toast('الميكروفون مفعّل. يُحفظ المستوى فقط، ولا يُسجَّل الصوت');
  }catch(e){toast('تعذّر تفعيل الميكروفون. تحقّقي من إذن المتصفح');}
}
function micOff(){
  clearInterval(noiseTimer); noiseTimer=null;
  if(noiseStream)noiseStream.getTracks().forEach(t=>t.stop()); noiseStream=null;
  if(noiseCtx)noiseCtx.close(); noiseCtx=null;
  noiseLevel=0; paintNoise();
}
function setSim(v){noiseLevel=v; paintNoise();}
function paintNoise(){
  const b=$('noisebar'); if(!b)return;
  b.style.width=noiseLevel+'%';
  b.style.background=noiseLevel>60?'#d96b6b':noiseLevel>35?'var(--amber)':'var(--lime)';
  $('noiseTxt').textContent=noiseLevel>60?'ضجيج مرتفع':noiseLevel>35?'ضجيج متوسط':'هدوء';
}
function calmPoint(){
  if(noiseLevel>35){toast('المستوى غير هادئ بعد');return;}
  quietPts++; renderReports(); toast('سُجّلت نقطة هدوء');
}

/* تجربة تشويقية */
let soundOn=true, actx=null, badges={};
function beep(f,d,t){
  if(!soundOn)return;
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    const o=actx.createOscillator(), g=actx.createGain();
    o.type=t||'sine'; o.frequency.value=f; g.gain.value=.08;
    o.connect(g); g.connect(actx.destination);
    o.start(); g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+d); o.stop(actx.currentTime+d);
  }catch(e){}
}
function fanfare(){[523,659,784,1047].forEach((f,k)=>setTimeout(()=>beep(f,.25),k*120));}
function toggleSound(){soundOn=!soundOn;$('sndbtn').textContent=soundOn?'🔊 الأصوات':'🔇 صامت';}
const QUOTES=['من جدّ وجد، ومن زرع حصد.','الوقت كالسيف، فاجعليه فرصة للتعلّم.','كل سؤال تتعلمين منه خطوة نحو الريادة.','معاً نصنع جيلاً مبدعاً يسعى للريادة.','التعاون يجعل الفريق أقوى من كل فرد.'];
function enter(){
  $('welcome').classList.remove('show'); beep(660,.2); setTimeout(()=>beep(880,.25),150);
}
const LEVELS=[{n:'مستكشفات',min:0},{n:'مغامرات',min:5},{n:'نجمات',min:15},{n:'بطلات الرواق',min:30}];
function renderLevel(){
  const total=teams.reduce((s,t)=>s+t.pts,0);
  let li=0; LEVELS.forEach((l,k)=>{if(total>=l.min)li=k;});
  const nxt=LEVELS[li+1];
  const pct=nxt?Math.round((total-LEVELS[li].min)/(nxt.min-LEVELS[li].min)*100):100;
  $('levelbox').innerHTML='<div class="row" style="justify-content:space-between"><b>⭐ مستوى الصف: '+LEVELS[li].n+'</b><span style="color:var(--muted)">'+total+' نقطة'+(nxt?' · تبقّى '+(nxt.min-total)+' للمستوى «'+nxt.n+'»':' · أعلى مستوى!')+'</span></div><div class="bar"><span style="width:'+pct+'%"></span></div>';
}
let lastLevel=0;
function onPoints(i,n){
  beep(n>=2?880:660,.2);
  renderLevel();
  const total=teams.reduce((s,t)=>s+t.pts,0);
  let li=0; LEVELS.forEach((l,k)=>{if(total>=l.min)li=k;});
  if(li>lastLevel){lastLevel=li;fanfare();burst();toast('🎊 ارتقى الصف إلى مستوى: '+LEVELS[li].n);}
  [5,10,20].forEach(m=>{
    const key=i+'-'+m;
    if(teams[i].pts>=m&&!badges[key]){badges[key]=1;setTimeout(()=>{burst();toast('🏅 '+teams[i].name+' وصل إلى '+m+' نقاط!');},400);}
  });
}
function finishLesson(){
  const r=[...teams].sort((a,b)=>b.pts-a.pts);
  if(r[0].pts===0){return;}
  fanfare(); burst();
  $('fwin').textContent='الفريق المتصدر: '+r[0].name+' بـ '+r[0].pts+' نقطة';
  const order=[r[1],r[0],r[2]];
  const hs=[110,150,80];
  $('fpod').innerHTML=order.map((t,k)=>'<div class="pod '+(k===1?'g':'')+'" style="height:'+hs[k]+'px">'+(k===1?'🥇':k===0?'🥈':'🥉')+'<br>'+t.name+'<br>'+t.pts+'</div>').join('');
  $('finish').classList.add('show');
}
function closeFinish(){$('finish').classList.remove('show');}
(function init(){
  $('wquote').textContent='💡 '+QUOTES[Math.floor(Math.random()*QUOTES.length)];
  const h=document.querySelector('.hero');
  for(let k=0;k<8;k++){const b=document.createElement('i');b.className='bub';const s=14+Math.random()*34;b.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(Math.random()*100)+'%;animation-duration:'+(7+Math.random()*8)+'s;animation-delay:'+(Math.random()*6)+'s';h.appendChild(b);}
})();

function renderAll(){renderScores();renderLevel();}
renderAll(); renderQuiz(); renderLetters(); renderWheel(); renderNabih();
renderBingo(); renderGuess(); renderProverbs(); renderPic(); renderPodcast();
renderSched(); renderDict(); renderTalk();
renderTrip(); renderLab(); renderReports();

/* ===== المهارات ===== */
const SKILLS=[
 {k:'critical',ic:'🔍',n:'التفكير الناقد',c:'#0f766e',q:['اذكري سببين يجعلان هذه المعلومة صحيحة وسببًا يجعلها غير دقيقة.','ما الدليل الذي يدعم رأي الفريق؟','هل هناك رأي آخر؟ ولماذا قد يختلف؟','ميّزي بين الحقيقة والرأي في هذه العبارة: «الرياض أجمل مدينة».']},
 {k:'comm',ic:'🗣️',n:'التواصل',c:'#b45309',q:['اشرحي فكرة الدرس لزميلتك في 30 ثانية دون تكرار.','لخّصي ما قيل قبل قليل في جملتين.','اطرحي سؤالًا مفتوحًا لفريق آخر عن موضوع الحصة.','قدّمي رأيك بعبارة تبدأ بـ «أرى أن … لأن …».']},
 {k:'team',ic:'🤝',n:'التعاون',c:'#1d4ed8',q:['وزّعوا الأدوار (قارئة، كاتبة، متحدثة) وأجيبوا معًا عن سؤال واحد.','كل عضوة تضيف جملة واحدة لتكوين فقرة قصيرة عن الدرس.','اتفقوا على إجابة واحدة بعد سماع رأي الجميع.','اختاروا اسمًا وشعارًا للفريق في دقيقة.']},
 {k:'create',ic:'💡',n:'الإبداع',c:'#a21caf',q:['اقترحي استخدامًا جديدًا لقلم الرصاص غير الكتابة.','ابتكري عنوانًا مشوّقًا لدرس اليوم.','ارسمي بالكلمات مشهدًا يوضح مفهومًا من الدرس.','صمّمي لعبة قصيرة تراجع بها زميلاتك درس اليوم.']},
 {k:'solve',ic:'🧩',n:'حل المشكلات',c:'#be123c',q:['الباب مغلق والمفتاح مفقود: اذكري ثلاثة حلول.','مجموعتك تأخرت عن الوقت المحدد: ماذا تفعلون؟','خطوات حل مسألة: افهمي، خططي، نفذي، راجعي، طبّقيها على مسألة من الدرس.','ما أبسط حل لمشكلة ازدحام المقصف؟']},
 {k:'digital',ic:'💻',n:'الثقافة الرقمية',c:'#4338ca',q:['كيف تتأكدين من صحة خبر وصلك في مجموعة واتساب؟','اذكري ثلاث قواعد لكلمة مرور قوية.','متى يجوز نشر صورة شخص آخر؟ (بعد إذنه)','ما الفرق بين البحث عن معلومة ونسخها؟']}
];
let skillCur=0,skillQ=0;const skillCount={};SKILLS.forEach(x=>skillCount[x.k]=0);
function renderSkills(){
  const s=SKILLS[skillCur];
  $('skills').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">🧠 مهارات الحصة</h3>
  <p style="margin:0 0 10px;color:var(--muted)">اختاري مهارة ثم تحدّي الفريق. كل تحدٍّ ناجح يمنح نقطة ويُسجَّل في عدّاد المهارة. التقييم على مستوى الفريق وليس الفرد.</p>
  <div class="row" style="flex-wrap:wrap">${SKILLS.map((x,i)=>`<button class="btn ${i===skillCur?'':'ghost'}" onclick="skillCur=${i};skillQ=0;renderSkills()">${x.ic} ${x.n}</button>`).join('')}</div>
  <div style="margin:12px 0;padding:16px;border-radius:16px;border-top:6px solid ${s.c};background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.08)">
    <div style="font-weight:800;color:${s.c};margin-bottom:6px">${s.ic} ${s.n}</div>
    <div style="font-size:1.15rem;line-height:1.8">${s.q[skillQ]}</div>
  </div>
  <div class="row">${teamSelect('skteam')}
    <button class="btn" onclick="skillDone()">✅ أنجز الفريق التحدي (+1)</button>
    <button class="btn ghost" onclick="skillQ=(skillQ+1)%SKILLS[skillCur].q.length;renderSkills()">تحدٍّ آخر</button></div>
  <div style="margin-top:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">
    ${SKILLS.map(x=>`<div style="padding:8px 10px;border-radius:12px;background:#f8fafc;border-right:5px solid ${x.c}"><b>${x.ic} ${x.n}</b><div style="color:var(--muted)">تحديات منجزة: ${skillCount[x.k]}</div></div>`).join('')}
  </div>`;
}
function skillDone(){const s=SKILLS[skillCur];skillCount[s.k]++;addPts(+$('skteam').value,1);toast('أحسنتم! +1 في '+s.n);skillQ=(skillQ+1)%s.q.length;renderSkills();}

/* ===== مغامرة الحقائق المترابطة (رياضيات - ثاني ابتدائي) ===== */
const FSTAGES=['جمع حتى ١٠','جمع حتى ٢٠','طرح حتى ١٠','العائلة الكاملة'];
const toAr=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
let fQs=[],fI=0,fCoins=0,fStars=0,fFirst=true,fHint='',fDone=false,fAnsw=false;
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function fMake(stage){
  let a,b,c;
  if(stage===0){c=rnd(4,10);a=rnd(1,c-1);b=c-a;}
  else if(stage===1){c=rnd(11,20);a=rnd(2,c-2);b=c-a;}
  else if(stage===2){c=rnd(5,10);a=rnd(1,c-1);b=c-a;}
  else{c=rnd(8,20);do{a=rnd(1,c-1);b=c-a;}while(a===b);}
  let q,ans,hint;
  if(stage<2){q=`${toAr(a)} + ${toAr(b)} = ؟`;ans=c;hint=`عدّي معي: ${'🔵'.repeat(a)} و ${'🟠'.repeat(b)}`;}
  else if(stage===2){q=`${toAr(c)} − ${toAr(a)} = ؟`;ans=b;hint=`فكّري: ${toAr(a)} + ؟ = ${toAr(c)}  ${'🔵'.repeat(a)}${'⬜'.repeat(b)}`;}
  else{q=`${toAr(a)} + ${toAr(b)} = ${toAr(c)}\n${toAr(b)} + ${toAr(a)} = ${toAr(c)}\n${toAr(c)} − ${toAr(a)} = ${toAr(b)}\n${toAr(c)} − ${toAr(b)} = ؟`;ans=a;hint=`العائلة: ${toAr(a)} ، ${toAr(b)} ، ${toAr(c)}. اطرحي ${toAr(b)} من ${toAr(c)}`;}
  const set=new Set([ans]);[ans+1,ans-1,ans+2,ans-2,a+b===ans?c+1:a+b,Math.abs(a-b)].forEach(x=>{if(set.size<3&&x>=0&&x!==ans)set.add(x);});
  while(set.size<3)set.add(rnd(0,20));
  return {q,ans,hint,opts:shuf([...set])};
}
function newFacts(){fQs=[];for(let s=0;s<4;s++){fQs.push(fMake(s),fMake(s));}fI=0;fCoins=0;fStars=0;fFirst=true;fHint='';fDone=false;fAnsw=false;renderFacts();}
function renderFacts(){
  if(!fQs.length){for(let s=0;s<4;s++){fQs.push(fMake(s),fMake(s));}}
  const st=Math.floor(fI/2);
  const path=Array.from({length:8},(_,i)=>`<div style="flex:1 1 0;min-width:0;text-align:center;padding:8px 2px;border-radius:12px;background:${i<fI?'#fde68a':i===fI?'#bbf7d0':'#f1f5f9'};border:2px solid ${i===fI?'#16a34a':'transparent'};font-size:22px">${i<fI?'🪙':i===fI&&!fDone?'🦸‍♀️':'🎁'}<div style="font-size:11px;color:var(--muted)">${toAr(i+1)}</div></div>`).join('');
  let body='';
  if(fDone){body=`<div style="text-align:center;padding:18px"><div style="font-size:48px">🏆</div><h3 style="color:var(--deep)">أتمّت بطلة الحقائق المغامرة!</h3><p>العملات: ${toAr(fCoins)} · النجوم: ${toAr(fStars)}</p><button class="btn" onclick="newFacts()">🔄 مغامرة جديدة</button></div>`;}
  else{const q=fQs[fI];body=`<div style="margin:10px 0;padding:16px;border-radius:16px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.08);border-top:6px solid #f59e0b">
    <div style="color:var(--muted)">المرحلة ${toAr(st+1)}: ${FSTAGES[st]} — السؤال ${toAr(fI+1)} من ٨</div>
    <div style="font-size:2rem;font-weight:800;line-height:1.7;white-space:pre-line;text-align:center;direction:rtl;margin:8px 0">${q.q}</div>
    ${fHint?`<div style="background:#fff7ed;border-radius:12px;padding:8px 12px;font-size:1.1rem">💡 ${fHint}</div>`:''}</div>
    <div class="row" style="justify-content:center;gap:12px">${q.opts.map(o=>`<button class="btn" style="font-size:1.8rem;min-width:84px" onclick="fPick(${o})">${toAr(o)}</button>`).join('')}</div>`;}
  $('facts').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">🔢 مغامرة الحقائق المترابطة <span style="font-size:.8rem;color:var(--muted)">(رياضيات · ثاني ابتدائي)</span></h3>
  <p class="hint" style="margin-top:0">أربع مراحل وثمانية أسئلة. كل إجابة صحيحة تقفز بها البطلة إلى الصندوق التالي وتجمع عملة. من أنهت المرحلة تنل نجمة. الإجابة من أول محاولة تمنح الفريق نقطة، وإنهاء المغامرة +٣.</p>
  <div class="row"><span style="font-weight:700">الفريق:</span>${teamSelect('fteam')}<span style="padding:6px 12px;border-radius:999px;background:#fef3c7;font-weight:700">🪙 ${toAr(fCoins)}</span><span style="padding:6px 12px;border-radius:999px;background:#e0f2fe;font-weight:700">⭐ ${toAr(fStars)}</span></div>
  <div style="display:flex;gap:6px;margin:10px 0">${path}</div>${body}
  <div class="row noprint" style="margin-top:12px;flex-wrap:wrap"><a class="btn ghost" href="https://phenomenal-valkyrie-832162.netlify.app" target="_blank" rel="noopener" style="text-decoration:none">🎮 افتحي لعبتك الأصلية «مغامرة الحقائق» في نافذة جديدة</a><button class="btn ghost" onclick="var f=$('fframe');if(!f.getAttribute('src'))f.src=f.dataset.src;f.style.display=f.style.display==='none'?'block':'none'">🖼️ عرضها هنا داخل الصفحة</button></div>
  <iframe id="fframe" src="" data-src="https://phenomenal-valkyrie-832162.netlify.app" style="display:none;width:100%;height:560px;border:2px solid var(--line);border-radius:16px;margin-top:10px" loading="lazy" allow="autoplay"></iframe>`;
  const fr=$('fframe');if(fr&&!fr.src)fr.dataset.ready='1';
}
function fPick(o){
  if(fDone)return;const q=fQs[fI];const t=+$('fteam').value;
  if(o!==q.ans){fFirst=false;fHint=q.hint;toast('حاولي مرة أخرى، نظري إلى التلميح 💡');renderFacts();return;}
  fCoins++;if(fFirst)addPts(t,1);
  if(fI%2===1){fStars++;toast('⭐ أنهيتِ المرحلة!');burst();}else toast('✅ أحسنتِ! +🪙');
  fI++;fFirst=true;fHint='';
  if(fI>=8){fDone=true;addPts(t,3);burst();}
  renderFacts();
}

/* ===== محاكاة علمية (روابط simulations.run) ===== */
const SIMS=[
 {ic:'🚗',t:'حركة السيارة والموضع والزمن',s:'فيزياء · الحركة',u:'https://simulations.run/physics/kinematics/car-motion',q:'ماذا يحدث لخط الموضع–الزمن إذا زادت السرعة؟'},
 {ic:'📈',t:'منحنيات الحركة',s:'فيزياء · الحركة',u:'https://simulations.run/physics/kinematics/motion-graphs',q:'كيف يبدو الرسم حين تتوقف السيارة؟'},
 {ic:'⏩',t:'تغيير التسارع',s:'فيزياء · الحركة',u:'https://simulations.run/physics/kinematics/adjust-acceleration',q:'ماذا يتغير عند زيادة التسارع؟'},
 {ic:'➡️',t:'جمع المتجهات',s:'فيزياء · الحركة',u:'https://simulations.run/physics/kinematics/vector-addition',q:'هل يتغير الناتج إذا بدّلنا ترتيب المتجهين؟'},
 {ic:'🏹',t:'حركة المقذوف',s:'فيزياء · الحركة',u:'https://simulations.run/physics/kinematics/projectile-motion',q:'أي زاوية تجعل المقذوف يصل أبعد؟'},
 {ic:'💧',t:'الخاصية الأسموزية',s:'أحياء',u:'https://simulations.run/biology/osmosis',q:'إلى أين يتحرك الماء عبر الغشاء؟'},
 {ic:'👁️',t:'تركيز العين',s:'أحياء',u:'https://simulations.run/biology/eye-focus',q:'ماذا يحدث للعدسة عند النظر إلى شيء قريب؟'},
 {ic:'🫀',t:'أطلس جسم الإنسان ثلاثي الأبعاد',s:'أحياء',u:'https://simulations.run/biology/anatomy',q:'اختاري جهازًا واذكري ثلاثة أعضاء فيه.'},
 {ic:'🌀',t:'مستكشف مجموعة ماندلبروت (للفضوليات)',s:'رياضيات',u:'https://simulations.run/maths/applied-math/fractal-mandelbrot-set-explorer',q:'ماذا تلاحظين عند التكبير؟'}
];
function renderSimLinks(){
  $('simlinks').innerHTML=`<h3 style="margin:18px 0 6px;color:var(--deep)">🌐 محاكاة خارجية إضافية (simulations.run)</h3>
  <p class="hint" style="margin-top:0">مختبرات مجانية على موقع simulations.run، تفتح في نافذة جديدة. استخدميها على جهاز المعلمة أمام الصف: <b>تنبّأ ← جرّبي ← فسّري</b>.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin-top:12px">
  ${SIMS.map(x=>`<div style="padding:14px;border-radius:20px;background:#fff;box-shadow:0 8px 20px rgba(20,48,92,.1);border-top:5px solid var(--teal)">
    <div style="font-size:30px">${x.ic}</div><div style="font-weight:800;margin:4px 0">${x.t}</div>
    <div style="color:var(--muted);font-size:13px">${x.s}</div>
    <div style="margin:8px 0;background:#eaf3fc;border-radius:12px;padding:8px 10px">🤔 ${x.q}</div>
    <a class="btn" style="text-decoration:none;display:inline-block;font-size:14px" href="${x.u}" target="_blank" rel="noopener">افتحي المحاكاة ↗</a></div>`).join('')}</div>
  <p class="hint" style="margin-top:12px;color:var(--muted);font-weight:400">ملاحظة: الموقع خارجي وواجهته بالإنجليزية غالبًا. افتحي صفحة المحاكاة مباشرة بدل الصفحة الرئيسية، فالرئيسية فيها إعلان عن عملة رقمية وروابط تبرّع.</p>`;
}

let simCur=0,simRaf=0,simSubj='phys',simGrade=1,labDone={};
const SUBJ={phys:'⚡ فيزياء',chem:'🧪 كيمياء',bio:'🌱 أحياء',earth:'🌍 علوم الأرض'};
const LABS=[
 {k:'proj',s:'phys',ic:'🏹',n:'المقذوف',goal:'تعرّفي أثر الزاوية والسرعة في مدى المقذوف.',pre:'تنبّئي: أي زاوية تجعل الكرة تصل أبعد مسافة؟',f:()=>simProj(),
  qs:[['عند ثبات السرعة، أي زاوية تعطي أكبر مدى؟',['30°','45°','80°'],1,'المدى يكون أكبر ما يمكن عند 45° تقريبًا.'],['ماذا يحدث لزمن الطيران عند زيادة السرعة مع ثبات الزاوية؟',['يزداد','يقل','لا يتغير'],0,'السرعة الأكبر ترفع الكرة أعلى فتبقى في الهواء وقتًا أطول.'],['زاويتان مجموعهما 90° (مثل 30° و60°) تعطيان مدى...',['متساويًا تقريبًا','الأولى أبعد دائمًا','الثانية أبعد دائمًا'],0,'جيب ضعف الزاوية متساوٍ للزاويتين المتتامتين.']]},
 {k:'car',s:'phys',ic:'🚗',n:'الحركة والرسم البياني',goal:'اربطي حركة السيارة بخط الموضع–الزمن.',pre:'تنبّئي: كيف يبدو خط الموضع–الزمن إذا زادت السرعة؟',f:()=>simCar(),
  qs:[['ميل خط الموضع–الزمن يمثل...',['التسارع','السرعة','الكتلة'],1,'الميل = التغير في الموضع ÷ الزمن = السرعة.'],['السرعة السالبة تعني أن السيارة...',['ساكنة','تتحرك للأمام','تتحرك للخلف'],2,'الإشارة السالبة تدل على عكس الاتجاه الموجب.'],['إذا كانت السيارة ساكنة فالخط في الرسم يكون...',['أفقيًا','مائلًا للأعلى','مائلًا للأسفل'],0,'الموضع لا يتغير مع الزمن فيبقى الخط أفقيًا.']]},
 {k:'wave',s:'phys',ic:'🌊',n:'الموجة',goal:'اكتشفي العلاقة بين التردد وطول الموجة.',pre:'تنبّئي: ماذا يحدث لطول الموجة إذا زاد التردد؟',f:()=>simWave(),
  qs:[['عند زيادة التردد مع ثبات سرعة الموجة، طول الموجة...',['يزداد','يقل','لا يتغير'],1,'سرعة الموجة = التردد × طول الموجة، فإذا زاد التردد قلّ الطول.'],['السعة الأكبر تدل على موجة...',['أبطأ','أكثر طاقة','أطول'],1,'ارتفاع الموجة (السعة) يرتبط بالطاقة التي تنقلها.'],['الزمن الدوري هو مقلوب...',['السعة','التردد','طول الموجة'],1,'T = 1 ÷ f.']]},
 {k:'circ',s:'phys',ic:'💡',n:'الدائرة الكهربائية',goal:'اكتشفي قانون أوم: التيار = الجهد ÷ المقاومة.',pre:'تنبّئي: ماذا يحدث لإضاءة المصباح إذا زادت المقاومة؟',f:()=>simCirc(),
  qs:[['إذا تضاعف الجهد مع ثبات المقاومة فإن التيار...',['يتضاعف','يقل للنصف','لا يتغير'],0,'I = V ÷ R، فالتيار يتناسب طرديًا مع الجهد.'],['زيادة المقاومة مع ثبات الجهد تجعل التيار...',['أكبر','أصغر','ثابتًا'],1,'المقاومة الأكبر تعيق مرور التيار.'],['جهد 12 فولت ومقاومة 4 أوم، التيار = ...',['3 أمبير','48 أمبير','8 أمبير'],0,'12 ÷ 4 = 3 أمبير.']]},
 {k:'atom',s:'chem',ic:'⚛️',n:'بناء الذرة',goal:'ابني ذرة وحدّدي العنصر وشحنتها.',pre:'تنبّئي: ماذا يتغير إذا أضفنا نيوترونًا فقط؟',f:()=>simAtom(),
  qs:[['ما الذي يحدد نوع العنصر؟',['عدد النيوترونات','عدد البروتونات','عدد الإلكترونات فقط'],1,'العدد الذري (عدد البروتونات) يحدد العنصر.'],['ذرة فيها 6 بروتونات هي ذرة...',['الكربون','الأكسجين','الهيليوم'],0,'العدد الذري للكربون 6.'],['الذرة المتعادلة فيها عدد الإلكترونات...',['أقل من البروتونات','يساوي البروتونات','أكثر من النيوترونات دائمًا'],1,'الشحنات الموجبة والسالبة متساوية فتتعادل.'],['إضافة نيوترون فقط تغيّر...',['نوع العنصر','الكتلة العددية (نظير)','الشحنة'],1,'يتكوّن نظير لنفس العنصر بكتلة أكبر.']]},
 {k:'states',s:'chem',ic:'🧊',n:'حالات المادة',goal:'لاحظي حركة جسيمات الماء عند تغيّر الحرارة.',pre:'تنبّئي: ماذا يحدث لحركة الجسيمات عند تسخين الماء؟',f:()=>simStates(),
  qs:[['عند 0°م تقريبًا ينصهر الجليد، أي أن المادة تتحول من...',['سائل إلى غاز','صلب إلى سائل','غاز إلى سائل'],1,'الانصهار تحول من الصلب إلى السائل.'],['عند التسخين، حركة الجسيمات...',['تزداد','تقل','تتوقف'],0,'الحرارة طاقة تزيد حركة الجسيمات.'],['في الحالة الغازية الجسيمات...',['متلاصقة ومرتبة','متباعدة وسريعة','ساكنة'],1,'قوى الترابط ضعيفة فتتحرك بحرية.']]},
 {k:'ph',s:'chem',ic:'🧪',n:'الأحماض والقواعد',goal:'اقرئي لون الكاشف وقيمة pH لمواد من حياتنا.',pre:'تنبّئي: هل عصير الليمون حمض أم قاعدة؟',f:()=>simPH(),
  qs:[['المادة التي pH لها أقل من 7 تكون...',['حمضية','قاعدية','متعادلة'],0,'pH أقل من 7 يدل على حمض.'],['الماء النقي pH له تقريبًا...',['2','7','12'],1,'الماء النقي متعادل.'],['أي مادة أكثر قاعدية؟',['الخل','الماء','منظف الأرضيات'],2,'pH المنظف نحو 12 وهو الأعلى.']]},
 {k:'photo',s:'bio',ic:'🌿',n:'التمثيل الضوئي',goal:'اكتشفي العوامل المؤثرة في إنتاج الأكسجين.',pre:'تنبّئي: ماذا يحدث لفقاعات الأكسجين إذا أطفأنا الضوء؟',f:()=>simPhoto(),
  qs:[['الغاز الناتج من التمثيل الضوئي هو...',['الأكسجين','ثاني أكسيد الكربون','النيتروجين'],0,'تنتج النباتات الأكسجين والسكر.'],['عند انعدام الضوء، معدل التمثيل الضوئي...',['يزداد','يتوقف تقريبًا','لا يتغير'],1,'الضوء مصدر الطاقة اللازمة للعملية.'],['المعدل تحدده العوامل...',['الأكثر وفرة','الأقل وفرة','لا أثر لها'],1,'العامل الأقل هو العامل المحدِّد.']]},
 {k:'osm',s:'bio',ic:'💧',n:'الأسموزية',goal:'لاحظي انتقال الماء عبر غشاء الخلية.',pre:'تنبّئي: ماذا يحدث للخلية الحيوانية في ماء مقطر؟',f:()=>simOsm(),
  qs:[['الأسموزية هي انتقال...',['الأملاح فقط','الماء عبر غشاء شبه منفذ','الغازات فقط'],1,'ينتقل الماء من التركيز الأقل للمذاب إلى الأعلى.'],['في محلول خارجي أقل تركيزًا من الخلية، الخلية...',['تنتفخ','تنكمش','لا تتغير'],0,'يدخل الماء إلى الخلية.'],['في محلول خارجي أعلى تركيزًا، الخلية...',['تنتفخ','تنكمش','تنقسم'],1,'يخرج الماء من الخلية.']]},
 {k:'cell',s:'bio',ic:'🔬',n:'الخلية النباتية',goal:'تعرّفي عضيات الخلية ووظائفها.',pre:'تنبّئي: أي عضية تختص بها الخلية النباتية دون الحيوانية؟',f:()=>simCell(),
  qs:[['العضية التي تتحكم في أنشطة الخلية...',['النواة','الفجوة','الغشاء'],0,'النواة تحمل المادة الوراثية وتنظم عمل الخلية.'],['أين يحدث التمثيل الضوئي؟',['الميتوكوندريا','البلاستيدات الخضراء','النواة'],1,'البلاستيدات تحتوي الكلوروفيل.'],['عضية توجد في النباتية وتغيب عن الحيوانية...',['الجدار الخلوي','الغشاء الخلوي','السيتوبلازم'],0,'الجدار الخلوي يدعم الخلية النباتية.']]}
];

const GRADES={1:'🥇 الأول المتوسط',2:'🥈 الثاني المتوسط',3:'🥉 الثالث المتوسط',0:'✨ إثراء'};
(function(){const M={proj:[[0],'إثراء: الحركة في بعدين'],car:[[1],'الحركة'],wave:[[0],'إثراء: الموجات'],circ:[[0],'إثراء: الكهرباء'],atom:[[3],'نماذج الذرة والنواة'],states:[[2],'الحرارة وتحولات المادة'],ph:[[2],'المحاليل الحمضية والقاعدية'],photo:[[3],'أنشطة الخلية'],osm:[[3],'أنشطة الخلية'],cell:[[3],'أنشطة الخلية']};LABS.forEach(l=>{const m=M[l.k];if(m){l.g=m[0];l.les=m[1];}});})();
LABS.push(
 {k:'newton',s:'phys',g:[1],les:'قوانين نيوتن للحركة',ic:'🛒',n:'قانون نيوتن الثاني',goal:'اكتشفي كيف تتغير عجلة العربة بتغير القوة والكتلة.',pre:'تنبّئي: ماذا يحدث لعجلة العربة إذا زادت كتلتها؟',f:()=>simNewton(),
  qs:[['إذا زادت القوة مع ثبات الكتلة فإن العجلة...',['تزداد','تقل','لا تتغير'],0,'العجلة = القوة ÷ الكتلة، فهي تتناسب طرديًا مع القوة.'],['إذا زادت الكتلة مع ثبات القوة فإن العجلة...',['تزداد','تقل','لا تتغير'],1,'الكتلة الأكبر تحتاج قوة أكبر لنفس العجلة.'],['قوة 20 نيوتن على كتلة 4 كجم تعطي عجلة...',['5 م/ث²','80 م/ث²','16 م/ث²'],0,'20 ÷ 4 = 5 م/ث².']]},
 {k:'lever',s:'phys',g:[1],les:'الشغل والآلات البسيطة',ic:'⚖️',n:'الرافعة',goal:'احسبي القوة اللازمة لرفع حمل بالرافعة.',pre:'تنبّئي: ماذا يحدث للقوة المطلوبة إذا ابتعدنا عن نقطة الارتكاز؟',f:()=>simLever(),
  qs:[['لتقليل القوة اللازمة نزيد...',['بُعد القوة عن الارتكاز','وزن الحمل','بُعد الحمل عن الارتكاز'],0,'كلما بعدت القوة عن الارتكاز قلّت القوة اللازمة.'],['الرافعة تتزن عندما...',['القوة × بعدها = الحمل × بعده','القوة = الحمل دائمًا','البعدان متساويان فقط'],0,'عزمان متساويان يحققان الاتزان.'],['حمل 60 نيوتن على بعد 1 م، والقوة على بعد 3 م، القوة =',['20 نيوتن','180 نيوتن','60 نيوتن'],0,'60×1 ÷ 3 = 20 نيوتن.']]},
 {k:'changes',s:'chem',g:[1],les:'الخواص والتغيرات الفيزيائية والكيميائية',ic:'🔥',n:'تغير فيزيائي أم كيميائي؟',goal:'ميّزي بين التغير الفيزيائي والكيميائي من دلائله.',pre:'تنبّئي: هل حرق الورقة تغير فيزيائي أم كيميائي؟',f:()=>simChanges(),
  qs:[['من دلائل التغير الكيميائي...',['تكوّن مادة جديدة','تغيّر الشكل فقط','تغير الحجم فقط'],0,'التغير الكيميائي ينتج مادة جديدة بخواص مختلفة.'],['انصهار الجليد تغير...',['فيزيائي','كيميائي','نووي'],0,'يبقى الماء ماءً وتتغير الحالة فقط.'],['صدأ الحديد تغير...',['فيزيائي','كيميائي','لا تغير'],1,'يتكون أكسيد الحديد وهو مادة جديدة.']]},
 {k:'mix',s:'chem',g:[1],les:'العناصر والمركبات والمخاليط',ic:'🥣',n:'فصل المخاليط',goal:'اختاري الطريقة المناسبة لفصل كل مخلوط.',pre:'تنبّئي: كيف نفصل الملح عن الماء؟',f:()=>simMix(),
  qs:[['يُفصل الرمل عن الماء بـ...',['الترشيح','المغناطيس','التبخير'],0,'الرمل صلب غير ذائب فيحتجزه ورق الترشيح.'],['يُفصل الملح عن ماء الملح بـ...',['التبخير','الترشيح','المغناطيس'],0,'يتبخر الماء ويبقى الملح.'],['المخلوط يختلف عن المركب في أن مكوناته...',['تحتفظ بخواصها','ترتبط كيميائيًا','تفقد خواصها'],0,'في المخلوط لا تتكون مادة جديدة.']]},
 {k:'plates',s:'earth',g:[1,3],les:'صفائح الأرض المتحركة / الصفائح وعلاقتها بالزلازل والبراكين',ic:'🌋',n:'حدود الصفائح',goal:'تعرّفي ما يحدث عند أنواع حدود الصفائح.',pre:'تنبّئي: ماذا يحدث عند اصطدام صفيحتين؟',f:()=>simPlates(),
  qs:[['عند تباعد صفيحتين تتكوّن...',['صدوع وقاع محيط جديد','جبال عالية فقط','لا شيء'],0,'يخرج الصهير ويتكوّن قشرة جديدة.'],['التقارب بين الصفائح قد يُكوّن...',['جبالًا وبراكين','صحراء فقط','نهرًا فقط'],0,'تنثني الصخور أو تغوص صفيحة تحت أخرى.'],['الحدود الانزلاقية تسبب غالبًا...',['زلازل','براكين ضخمة','جبالًا عالية'],0,'تنزلق الصفيحتان وتتراكم الطاقة ثم تتحرر.']]},
 {k:'sol',s:'chem',g:[2],les:'المحاليل الذائبية',ic:'🥤',n:'الذائبية',goal:'اكتشفي أثر الحرارة والتحريك في ذوبان السكر.',pre:'تنبّئي: هل يذوب السكر أسرع في الماء الساخن؟',f:()=>simSol(),
  qs:[['ارتفاع درجة الحرارة غالبًا...',['يزيد ذوبان السكر في الماء','يقلله','لا يؤثر'],0,'ترتفع الذائبية ويسرع الذوبان.'],['التحريك يجعل الذوبان...',['أسرع','أبطأ','مستحيلًا'],0,'يزيد التلامس بين المذيب والمذاب.'],['المحلول المشبع هو الذي...',['لا يذيب مزيدًا من المذاب','فيه مذيب فقط','فيه كمية قليلة من المذاب'],0,'بلغ أقصى كمية مذابة عند الحرارة المعطاة.']]},
 {k:'buoy',s:'phys',g:[2],les:'سلوك الموائع',ic:'🛟',n:'الطفو والغرق',goal:'اكتشفي متى يطفو الجسم أو يغرق.',pre:'تنبّئي: هل يطفو جسم كثافته أكبر من كثافة الماء؟',f:()=>simBuoy(),
  qs:[['يطفو الجسم إذا كانت كثافته...',['أقل من كثافة المائع','أكبر من كثافة المائع','لا علاقة'],0,'الجسم الأخف نسبيًا يطفو.'],['الكثافة = ...',['الكتلة ÷ الحجم','الحجم ÷ الكتلة','الكتلة × الحجم'],0,'ρ = m ÷ V.'],['جسم كتلته 100 جم وحجمه 50 سم³ كثافته...',['2 جم/سم³','0.5 جم/سم³','5 جم/سم³'],0,'100 ÷ 50 = 2 فيغرق في الماء.']]},
 {k:'energy',s:'phys',g:[2],les:'ما الطاقة؟ وتحولات الطاقة',ic:'🎢',n:'تحولات الطاقة (البندول)',goal:'تتبّعي تحول الطاقة الكامنة إلى حركية.',pre:'تنبّئي: أين تكون الطاقة الحركية أكبر ما يمكن؟',f:()=>simEnergy(),
  qs:[['الطاقة الحركية أكبر ما تكون عند...',['أسفل المسار','أعلى نقطة','الأعلى والأسفل معًا'],0,'تتحول الطاقة الكامنة كلها إلى حركية عند الأسفل.'],['عند أعلى نقطة تكون الطاقة...',['كامنة غالبًا','حركية غالبًا','معدومة'],0,'السرعة تكاد تنعدم فتبقى الطاقة كامنة.'],['مجموع الطاقتين (دون احتكاك)...',['ثابت','يزداد','يقل'],0,'الطاقة تتحول ولا تفنى (حفظ الطاقة).']]},
 {k:'heart',s:'bio',g:[2],les:'جهاز الدوران',ic:'❤️',n:'القلب والدورة الدموية',goal:'اربطي نشاط الجسم بمعدل نبض القلب.',pre:'تنبّئي: ماذا يحدث لنبض القلب أثناء الجري؟',f:()=>simHeart(),
  qs:[['أثناء الجري ينبض القلب...',['أسرع','أبطأ','بالسرعة نفسها'],0,'تحتاج العضلات أكسجين وغذاء أكثر.'],['الدم الغني بالأكسجين تضخه الأذين والبطين الأيسر إلى...',['الجسم','الرئتين فقط','الكلى فقط'],0,'يمر الدم المؤكسج إلى أنحاء الجسم.'],['وظيفة الدم تشمل...',['نقل الغذاء والأكسجين','الهضم فقط','التفكير'],0,'ينقل المواد إلى الخلايا ويخلصها من الفضلات.']]},
 {k:'quake',s:'earth',g:[3],les:'الزلازل',ic:'📈',n:'جهاز رصد الزلازل',goal:'اقرئي سجل الزلزال وحدّدي بُعد مركزه.',pre:'تنبّئي: أي الموجتين تصل أولًا إلى المحطة؟',f:()=>simQuake(),
  qs:[['الموجة التي تصل أولًا هي...',['الموجة الأولية P','الموجة الثانوية S','موجة السطح فقط'],0,'الموجة P أسرع من S.'],['كلما بعد مركز الزلزال زاد الفارق الزمني بين S وP...',['صحيح','خطأ','لا علاقة'],0,'يتسع الفارق مع المسافة، وبه نقدّر البعد.'],['زيادة قوة الزلزال تزيد...',['سعة السجل','سرعة الموجة P','بعد المحطة'],0,'السعة الأكبر تدل على طاقة أكبر.']]},
 {k:'volc',s:'earth',g:[3],les:'البراكين',ic:'🌋',n:'ثوران البركان',goal:'اكتشفي كيف تحدد لزوجة الصهير والغازات نوع الثوران.',pre:'تنبّئي: متى يكون الثوران أعنف؟',f:()=>simVolc(),
  qs:[['الثوران العنيف يرتبط بـ...',['لزوجة عالية وغازات كثيرة','لزوجة منخفضة وغازات قليلة','لا علاقة'],0,'الغازات المحبوسة في صهير لزج تنفجر.'],['الصهير قليل اللزوجة يتدفق...',['بهدوء على السفوح','كسحابة رماد فقط','لا يتدفق'],0,'يسيل بسهولة فيكوّن بركانًا درعيًا.'],['يُسمى الصهير بعد خروجه إلى السطح...',['حممًا (لابة)','ماجما','صخرًا رسوبيًا'],0,'ماجما تحت الأرض، ولابة على السطح.']]},
 {k:'mitosis',s:'bio',g:[3],les:'انقسام الخلية وتكاثرها',ic:'🧬',n:'أطوار الانقسام المتساوي',goal:'تتبّعي سلوك الكروموسومات في أطوار الانقسام.',pre:'تنبّئي: ماذا يحدث للكروموسومات في الطور الانفصالي؟',f:()=>simMitosis(),
  qs:[['تصطف الكروموسومات في وسط الخلية في الطور...',['الاستوائي','التمهيدي','النهائي'],0,'تتوزع على خط الاستواء.'],['تنفصل الكروماتيدات المتماثلة في الطور...',['الانفصالي','التمهيدي','البيني'],0,'تُسحب إلى قطبي الخلية.'],['ينتج عن الانقسام المتساوي...',['خليتان متماثلتان','أربع خلايا مختلفة','خلية واحدة'],0,'نفس عدد الكروموسومات في الخليتين الجديدتين.']]},
 {k:'punnett',s:'bio',g:[3],les:'علم الوراثة',ic:'🧬',n:'مربع بانيت',goal:'تنبّأي بصفات الأبناء من تركيب الأبوين الجيني.',pre:'تنبّئي: ما نسبة الأبناء ذوي الصفة السائدة من أبوين هجينين؟',f:()=>simPunnett(),
  qs:[['أبوان هجينان (Rr × Rr) نسبة الصفة السائدة بين الأبناء...',['75%','50%','25%'],0,'RR وRr وRr تظهر الصفة السائدة، أي 3 من 4.'],['الأليل السائد يظهر أثره عندما يكون الفرد...',['RR أو Rr','rr فقط','لا يظهر أبدًا'],0,'يكفي أليل سائد واحد.'],['RR × rr ينتج أبناء جميعهم...',['Rr','RR','rr'],0,'يرث كل ابن R من أحد الأبوين وr من الآخر.']]},
 {k:'ptable',s:'chem',g:[3],les:'مقدمة في الجدول الدوري والعناصر الممثلة والانتقالية',ic:'🧱',n:'الجدول الدوري',goal:'استكشفي موقع العنصر ونوعه وخواصه.',pre:'تنبّئي: ما الذي تشترك فيه عناصر العمود الواحد؟',f:()=>simPT(),
  qs:[['العناصر في المجموعة (العمود) الواحدة تتشابه في...',['الخواص الكيميائية','عدد الأغلفة فقط','الحالة الفيزيائية'],0,'لها عدد إلكترونات التكافؤ نفسه.'],['الصوديوم Na والبوتاسيوم K من...',['الفلزات القلوية','الغازات النبيلة','الهالوجينات'],0,'المجموعة الأولى (عدا الهيدروجين).'],['عناصر الغازات النبيلة مثل He وNe...',['خاملة غالبًا','شديدة النشاط','فلزات قلوية'],0,'غلافها الأخير مكتمل.']]}
);
function renderSims(){
  cancelAnimationFrame(simRaf);
  const list=LABS.filter(x=>(x.g||[]).includes(simGrade));
  if(!LABS[simCur]||!list.includes(LABS[simCur]))simCur=LABS.indexOf(list[0]);
  const c=LABS[simCur];
  $('sims').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">🔬 المختبر الافتراضي — علوم المرحلة المتوسطة (الفصل الأول ١٤٤٨)</h3>
  <p class="hint" style="margin-top:0">غيّري المتغيّرات بالمنزلقات وراقبي النتيجة، ثم أجيبي عن أسئلة المختبر. الطريقة: <b>تنبّأ ← جرّبي ← فسّري</b>.</p>
  <div class="row" style="flex-wrap:wrap">${Object.keys(GRADES).map(k=>`<button class="btn ${+k===simGrade?'':'ghost'}" onclick="simGrade=${k};simCur=-1;renderSims()">${GRADES[k]}</button>`).join('')}</div>
  <div style="font-weight:700;margin-top:10px;color:var(--deep)">🔬 معامل تفاعلية</div><div class="row" style="flex-wrap:wrap;margin-top:4px">${list.filter(x=>!x.qonly).map(x=>`<button class="btn ${x===c?'amber':'ghost'}" onclick="simCur=${LABS.indexOf(x)};renderSims()">${x.ic} ${x.n}</button>`).join('')||'<span class="hint">لا معامل في هذا القسم.</span>'}</div>
  ${list.some(x=>x.qonly)?`<div style="font-weight:700;margin-top:10px;color:var(--deep)">📝 دروس بالأسئلة فقط</div><div class="row" style="flex-wrap:wrap;margin-top:4px">${list.filter(x=>x.qonly).map(x=>`<button class="btn ${x===c?'amber':'ghost'}" onclick="simCur=${LABS.indexOf(x)};renderSims()">📝 ${x.n}</button>`).join('')}</div>`:''}
  <div style="margin:10px 0;padding:10px 14px;border-radius:14px;background:#eef7e8"><b>📚 الدرس:</b> ${c.les}<br><b>🎯 الهدف:</b> ${c.goal}</div>
  ${c.pre?`<div style="margin:10px 0;padding:10px 14px;border-radius:14px;background:#fff7ed;font-weight:700">🤔 ${c.pre}</div>`:''}
  <div id="simbox" style="background:#fff;border-radius:20px;padding:12px;box-shadow:0 8px 20px rgba(20,48,92,.1)${c.qonly?';display:none':''}"></div>
  <h4 style="margin:16px 0 6px;color:var(--deep)">📋 أسئلة المختبر</h4>
  <div class="row"><b>الفريق المجيب:</b>${teamSelect('smteam')}</div>
  <div id="labqs"></div>
  <div id="simlinks"></div>`;
  renderLabQs();renderSimLinks();c.f();
}
