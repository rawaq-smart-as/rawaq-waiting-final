let teams=[{name:"الفريق الأول",pts:0},{name:"الفريق الثاني",pts:0},{name:"الفريق الثالث",pts:0}];
let start=null, timerId=null, log=[], qIndex=0, answered=false, hidden=[], curOpts=[], rot=0;
let questions=[
  {q:"عاصمة المملكة العربية السعودية هي؟", a:"الرياض", w:["جدة","الدمام","مكة المكرمة"]},
  {q:"ناتج 6 × 7 يساوي؟", a:"42", w:["36","48","49"]},
  {q:"أكمل: الكتاب مفيد ___ القراءة", a:"في", w:["على","من","إلى"]}
];
let letterSet="كتابمدرسةقلم", letterWords=["كتاب","قلم","مدرسة","درس","علم"], found=[];

const $=id=>document.getElementById(id);
/* حماية: خطأ في جزء واحد لا يوقف باقي الصفحة */
window.addEventListener('error',e=>{try{toast('حدث خلل بسيط في هذا الجزء، والبقية تعمل');}catch(_){}});
window.addEventListener('unhandledrejection',()=>{try{toast('حدث خلل بسيط، والبقية تعمل');}catch(_){}});
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.tab').forEach(t=>{t.setAttribute('role','button');t.setAttribute('tabindex','0');
    t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t.click();}});});
});
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function clean(w){return w.replace(/[^\u0600-\u06FF]/g,'');}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2200);}
function burst(){const e=['🎉','⭐','✨','🌟','🎊'];for(let i=0;i<24;i++){const s=document.createElement('span');s.className='confetti';s.textContent=e[i%e.length];s.style.left=Math.random()*100+'vw';s.style.animationDelay=(Math.random()*.4)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),2200);}}
function teamSelect(id){const prev=$(id)?$(id).value:'0';return `<select id="${id}">${teams.map((t,i)=>`<option value="${i}" ${String(i)===prev?'selected':''}>${t.name}</option>`).join('')}</select>`;}

function tab(id){
  document.querySelectorAll('.stage').forEach(s=>s.classList.toggle('on',s.id===id));
  document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.t===id));
  if(id==='evidence')renderEvidence();
  if(id==='rapid')renderRapid();
  if(id==='sched')renderSched();
  if(id==='trip')renderTrip();
  if(id==='lab')renderLab();
  if(id==='facts')renderFacts();
  if(id==='sims')renderSims();
  if(id==='skills')renderSkills();
  if(id==='nt'){ntReset();}
  if(id==='allx'){axStop();axS=null;renderAx();}
  if(id==='ext'){sClear();sMode='home';renderExt();}
  if(id==='reports')renderReports();
  if(window.innerWidth<=900){const el=$(id);if(el)setTimeout(()=>el.scrollIntoView({behavior:'smooth',block:'start'}),60);}
}

function renderScores(){
  const max=Math.max(1,...teams.map(t=>t.pts));
  $('scores').innerHTML=teams.map((t,i)=>`
    <div class="team" id="team${i}">
      <input value="${t.name}" onchange="teams[${i}].name=this.value;renderAll()">
      <div class="pts">${t.pts}</div>
      <div class="bar"><span style="width:${Math.round(t.pts/max*100)}%"></span></div>
    </div>`).join('');
}
function addPts(i,n){
  teams[i].pts+=n;
  log.push({time:new Date().toLocaleTimeString('ar-SA'),team:teams[i].name,pts:n});
  renderAll();
  const el=$('team'+i); if(el){el.classList.add('bump');setTimeout(()=>el.classList.remove('bump'),300);}
  if(n>=2)burst();
  onPoints(i,n);
}

/* المؤقت */
function startLesson(){
  if(start){toast('الحصة بدأت بالفعل');return;}
  start=new Date();
  const mins=Math.max(5,+$('dur').value||45);
  const end=start.getTime()+mins*60000;
  $('clockNote').textContent='بدأت الحصة: '+start.toLocaleTimeString('ar-SA');
  timerId=setInterval(()=>{
    const left=Math.max(0,end-Date.now());
    const m=Math.floor(left/60000), s=Math.floor(left%60000/1000);
    $('clock').firstChild.textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
    $('prog').style.width=Math.round((1-left/(mins*60000))*100)+'%';
    if(left===0){clearInterval(timerId);toast('انتهى وقت الحصة');finishLesson();}
  },500);
  toast('بدأت الحصة. بالتوفيق!');
}

/* من يربح المليون */
function renderQuiz(){
  const s=$('quiz');
  if(!questions.length){s.innerHTML='<p>لا توجد أسئلة بعد. أنشئيها من فاطمة.</p>';return;}
  if(qIndex>=questions.length){s.innerHTML='<h3>🎉 انتهت الأسئلة</h3><button class="btn" onclick="qIndex=0;renderQuiz()">إعادة الجولة</button>';return;}
  const Q=questions[qIndex]; answered=false; hidden=[];
  curOpts=shuffle([Q.a,...Q.w]);
  s.innerHTML=`
    <div class="row" style="justify-content:space-between"><b>من يربح المليون</b><span class="chip" style="background:var(--mint);color:var(--deep);border-color:var(--line)">سؤال ${qIndex+1} من ${questions.length}</span></div>
    <div class="q">${Q.q}</div>
    <div class="opts">${curOpts.map((o,i)=>`<button class="opt" data-i="${i}" onclick="answer(${i})">${o}</button>`).join('')}</div>
    <div class="lifelines">
      <span style="color:var(--muted)">فريق الإجابة:</span>${teamSelect('qteam')}
      <button class="life" onclick="lifeAudience()">👥 استعانة بالصف</button>
      <button class="life" onclick="lifeHalf()">✂️ حذف خيارين</button>
      <button class="life" onclick="qIndex++;renderQuiz()">⏭️ تخطي</button>
    </div>
    <div class="hint" id="hint"></div>`;
}
function answer(i){
  if(answered)return; answered=true;
  const Q=questions[qIndex];
  const ti=+$('qteam').value;
  const btns=document.querySelectorAll('#quiz .opt');
  if(curOpts[i]===Q.a){btns[i].classList.add('ok');addPts(ti,2);toast('إجابة صحيحة! +2 لـ '+teams[ti].name);}
  else{btns[i].classList.add('bad');btns.forEach((b,j)=>{if(curOpts[j]===Q.a)b.classList.add('ok');});toast('الإجابة الصحيحة مُظللة');}
  setTimeout(()=>{qIndex++;renderQuiz();},1400);
}
function lifeHalf(){
  if(answered)return;
  const Q=questions[qIndex];
  curOpts.forEach((o,i)=>{if(o!==Q.a&&hidden.length<2){hidden.push(i);document.querySelector(`.opt[data-i="${i}"]`).style.visibility='hidden';}});
}
function lifeAudience(){$('hint').textContent='اطلبي من الصف التصويت بالرفع، ثم سجّلي الخيار الأكثر تكراراً.';}

/* مسابقة الحروف */
function renderLetters(){
  const s=$('letters');
  const tiles=[...letterSet].map(c=>`<div class="letter">${c}</div>`).join('');
  s.innerHTML=`
    <h3 style="margin:0 0 6px;color:var(--deep)">🔤 مسابقة الحروف</h3>
    <div class="letters">${tiles}</div>
    <div class="row" style="justify-content:center">${teamSelect('lteam')}
      <input id="lword" placeholder="اكتبي كلمة" style="max-width:220px">
      <button class="btn" onclick="checkWord()">تحقق</button></div>
    <div class="hint" id="lmsg"></div>
    <div class="found">${found.map(w=>`<span>${w}</span>`).join('')||'<span style="background:none;border:none;color:var(--muted)">لم تُكتشف كلمات بعد</span>'}</div>
    <details style="margin-top:14px"><summary style="cursor:pointer;color:var(--muted)">إعدادات الحروف والكلمات</summary>
      <div class="row" style="margin-top:8px"><input id="lset" value="${letterSet}" placeholder="الحروف"><input id="lwords" value="${letterWords.join('، ')}" placeholder="الكلمات بفواصل"><button class="btn ghost" onclick="saveLetters()">حفظ</button></div>
    </details>`;
}
function saveLetters(){
  letterSet=$('lset').value.trim();
  letterWords=$('lwords').value.split(/[،,]/).map(w=>w.trim()).filter(Boolean);
  found=[]; renderLetters(); toast('حُفظت الحروف والكلمات');
}
function checkWord(){
  const w=$('lword').value.trim(); const msg=$('lmsg');
  if(!w)return;
  if(!letterWords.includes(w)){msg.textContent='الكلمة غير مقبولة';return;}
  if(found.includes(w)){msg.textContent='سبق أن وُجدت هذه الكلمة';return;}
  const avail={}; for(const ch of letterSet)avail[ch]=(avail[ch]||0)+1;
  for(const ch of w){if(!avail[ch]){msg.textContent='الحروف لا تكفي لتكوين هذه الكلمة';return;} avail[ch]--;}
  found.push(w);
  addPts(+$('lteam').value,w.length);
  renderLetters();
  $('lmsg').textContent='🌟 أحسنتِ! +'+w.length+' نقاط';
}

/* عجلة الحظ */
function renderWheel(){
  $('wheel').innerHTML=`
    <div class="wheelbox">
      <div class="pointer"></div>
      <div id="wh" class="wheel">${teams.map(t=>t.name).slice(0,3).join(' · ')}</div>
      <button class="btn amber" onclick="spin()">🎡 تدوير العجلة</button>
      <div class="wres" id="wres"></div>
    </div>`;
}
function spin(){
  const i=Math.floor(Math.random()*teams.length);
  rot+=1440+Math.random()*360;
  $('wh').style.transform=`rotate(${rot}deg)`;
  $('wres').textContent='...';
  setTimeout(()=>{addPts(i,1);$('wres').textContent='الفريق المختار: '+teams[i].name+' (+1 نقطة)';},2300);
}

/* فاطمة */
function renderNabih(){
  $('nabih').innerHTML=`
    <div class="nabih">
      <div class="nbubble"><div class="avatar">🧕</div><div><b>أهلاً، أنا فاطمة.</b><br>الصقي نص الدرس، وسأنشئ لكِ أسئلة وكلمات للعبتين، ثم أقترح ما يناسب الحصة التالية.</div></div>
      <textarea id="ntext" placeholder="نص الدرس هنا..."></textarea>
      <div class="row">
        <button class="btn" onclick="makeQuestions()">✨ أنشئ أسئلة</button>
        <button class="btn" onclick="makeWords()">🔤 اقترح كلمات للحروف</button>
        <button class="btn ghost" onclick="suggestNext()">💡 اقتراح للحصة التالية</button>
      </div>
      <div class="hint" id="nout"></div>
      <p class="hint"><a href="https://magickpen-nuxt.pages.dev/templates/83" target="_blank" rel="noopener">🧩 صانع الألعاب MagickPen (رابط خارجي اختياري، قد يتطلب اشتراكاً)</a></p>
    </div>`;
}
function makeQuestions(){
  const text=$('ntext').value;
  const sentences=text.split(/[.\n،؛!؟]/).map(s=>s.trim()).filter(s=>s.split(/\s+/).length>=5);
  const words=[...new Set(text.split(/\s+/).map(clean).filter(w=>w.length>=3))];
  if(!sentences.length){$('nout').textContent='النص قصير، أضيفي جملاً أطول.';return;}
  const made=[];
  for(const s of sentences.slice(0,10)){
    const ws=s.split(/\s+/).map(clean).filter(Boolean);
    const cands=ws.map((w,i)=>[w,i]).filter(([w,i])=>i>0&&w.length>=3);
    if(!cands.length)continue;
    const [a,idx]=cands[Math.floor(Math.random()*cands.length)];
    const d=shuffle(words.filter(w=>w!==a)).slice(0,3);
    if(d.length<3)continue;
    made.push({q:'أكمل: '+ws.map((w,i)=>i===idx?'_____':w).join(' '),a,w:d});
  }
  if(!made.length){$('nout').textContent='لم أستطع إنشاء أسئلة كافية من هذا النص.';return;}
  questions=made; qIndex=0; renderQuiz(); tab('quiz');
  toast('أنشأ فاطمة '+made.length+' سؤالاً');
}
function makeWords(){
  const text=$('ntext').value;
  const words=[...new Set(text.split(/\s+/).map(clean).filter(w=>w.length>=3&&w.length<=6))].slice(0,8);
  if(words.length<3){$('nout').textContent='أحتاج كلمات أكثر في النص.';return;}
  letterWords=words; letterSet=words.slice(0,3).join(''); found=[];
  renderLetters(); tab('letters');
  toast('حُدّثت مسابقة الحروف بـ '+words.length+' كلمة');
}
function suggestNext(){
  const total=teams.reduce((s,t)=>s+t.pts,0);
  if(total===0){$('nout').textContent='لم تُسجَّل نقاط بعد. ابدئي بلعبة من يربح المليون.';return;}
  const weakest=[...teams].sort((a,b)=>a.pts-b.pts)[0];
  $('nout').textContent='الفريق الأضعف هذه الحصة: '+weakest.name+'. اقتراح: ابدئي الحصة القادمة بمراجعة سريعة لمفهوم من درسه، ثم اجعليه يقود الجولة الأولى.';
}

/* شاهد الحصة */
function renderEvidence(){
  const now=new Date();
  const dur=start?Math.max(0,Math.round((now-start)/60000)):0;
  const active=teams.filter(t=>t.pts>0).length;
  const part=Math.round(active/teams.length*100);
  const id=Math.random().toString(36).slice(2,8).toUpperCase();
  const bars=[...id].map(c=>`<i style="height:${26+(c.charCodeAt(0)%34)}px;width:${1+(c.charCodeAt(0)%3)}px"></i>`).join('');
  $('evidence').innerHTML=`
    <div class="evidence">
      <h3>🎖️ شاهد حصة · رواق</h3>
      <div class="evgrid">
        <div><b>المعلمة</b>${$('teacher').value||'—'}</div>
        <div><b>الصف</b>${$('klass').value||'—'}</div>
        <div><b>التاريخ</b>${now.toLocaleDateString('ar-SA')}</div>
        <div><b>وقت البدء</b>${start?start.toLocaleTimeString('ar-SA'):'لم تبدأ'}</div>
        <div><b>المدة</b>${dur} دقيقة</div>
        <div><b>مشاركة الفرق</b>${part}%</div>
      </div>
      <table style="width:100%;border-collapse:collapse;margin-top:8px">
        <tr style="color:var(--muted);font-size:13px"><th style="text-align:right;padding:6px">الفريق</th><th style="text-align:right;padding:6px">النقاط</th></tr>
        ${teams.map(t=>`<tr><td style="border-top:1px solid var(--line);padding:8px 6px">${t.name}</td><td style="border-top:1px solid var(--line);padding:8px 6px;font-weight:800;color:var(--teal)">${t.pts}</td></tr>`).join('')}
      </table>
      <div class="code">${bars}</div>
      <div style="text-align:center;font-weight:700;color:var(--deep)">رمز الحصة: ${id}</div>
      <p style="font-size:12px;color:var(--muted);text-align:center;margin:6px 0 0">الشريط تمثيل بصري لرمز الحصة، وليس باركوداً قابلاً للمسح بعد.</p>
    </div>
    <div class="row noprint" style="margin-top:12px"><button class="btn" onclick="window.print()">🖨️ طباعة / حفظ PDF</button></div>`;
}

/* لوحة الكلمات (بينغو الفرق) */
const BTOPICS={
 'علوم':[["الشمس","نجم يمنح الأرض الضوء والحرارة"],["الماء","سائل لا لون له ولا طعم ولا رائحة"],["الجاذبية","القوة التي تجذب الأشياء نحو الأرض"],["الذرة","أصغر وحدة بناء للمادة"],["القمر","تابع طبيعي يدور حول الأرض"],["النبات","كائن حي يصنع غذاءه بالضوء"],["الهواء","غاز نتنفسه ونحتاجه للحياة"],["الجذر","جزء النبات الذي يمتص الماء من التربة"],["البركان","جبل تخرج منه الحمم"],["المغناطيس","جسم يجذب الحديد"],["الصوت","ينتقل بالاهتزازات إلى آذاننا"],["الطاقة","القدرة على إنجاز شغل"],["الخلية","وحدة بناء الكائن الحي"],["الغيمة","بخار ماء متجمع في السماء"],["الدورة الدموية","نظام ينقل الدم في الجسم"],["الكوكب","جرم كبير يدور حول نجم"]],
 'لغتي':[["الفاعل","من قام بالفعل"],["المبتدأ","اسم مرفوع يبدأ به الجملة الاسمية"],["الضد","كلمة عكس معناها كلمة أخرى"],["المرادف","كلمة تشبه أخرى في المعنى"],["الجمع","ما دلّ على أكثر من اثنين"],["الفعل","كلمة تدل على حدث وزمن"],["الحرف","كلمة لا يظهر معناها إلا مع غيرها"],["الشعر","كلام موزون مقفّى"],["القصة","سرد أحداث لها بداية وعقدة ونهاية"],["الخاتمة","آخر جزء في الموضوع"],["المقدمة","أول جزء في الموضوع"],["الهمزة","حرف يُكتب على ألف أو واو أو ياء أو سطر"],["التاء المربوطة","تاء تُنطق هاء عند الوقف"],["السؤال","جملة نطلب بها معلومة"],["الفقرة","مجموعة جمل تدور حول فكرة"],["المثل","قول موجز مشهور يُضرب في موقف"]],
 'عامة ووطن':[["الرياض","عاصمة المملكة العربية السعودية"],["الكعبة","قبلة المسلمين"],["الصقر","طائر جارح رمز للشجاعة"],["النخلة","شجرة التمر"],["اليوم الوطني","يوم توحيد المملكة"],["الملك عبدالعزيز","مؤسس المملكة"],["جدة","مدينة ساحلية على البحر الأحمر"],["البحر الأحمر","بحر يمتد على غرب المملكة"],["القهوة","مشروب عربي يرمز للكرم"],["الخريطة","رسم يمثل الأرض أو جزءًا منها"],["العلم","راية البلد وعليها الشهادتان"],["رؤية 2030","خطة وطنية لمستقبل المملكة"],["الدمام","مدينة كبيرة على الخليج العربي"],["الكرم","أن تعطي بسخاء"],["الأمانة","أداء الحقوق لأصحابها"],["المدرسة","مكان التعلم والمعرفة"]]
};
const BCOL=['#0f766e','#b45309','#7c3aed'];
let bTopic='علوم',bWords=[],bClues=[],bOwner=[],bCur=0,bBonus=new Set(),bMsg='';
const BLINES=(()=>{const L=[];for(let r=0;r<4;r++)L.push([0,1,2,3].map(c=>r*4+c));for(let c=0;c<4;c++)L.push([0,1,2,3].map(r=>r*4+c));L.push([0,5,10,15],[3,6,9,12]);return L;})();
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function newBingo(){const d=BTOPICS[bTopic];bWords=shuf(d.map(x=>x[0]));bClues=shuf(d.map((x,i)=>i));bOwner=Array(16).fill(-1);bCur=0;bBonus=new Set();bMsg='';renderBingo();}
function renderBingo(){
  if(!bWords.length){const d=BTOPICS[bTopic];bWords=shuf(d.map(x=>x[0]));bClues=shuf(d.map((x,i)=>i));bOwner=Array(16).fill(-1);}
  const d=BTOPICS[bTopic];const done=bCur>=16;
  const clue=done?null:d.find(x=>x[0]===d[bClues[bCur]][0]);
  const counts=teams.map((t,i)=>bOwner.filter(o=>o===i).length);
  $('bingo').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">📋 لوحة الكلمات (بينغو الفرق)</h3>
  <div style="background:#f0fdf4;border-radius:14px;padding:10px 14px;line-height:1.9">
    <b>طريقة اللعب (3 خطوات):</b><br>
    ١) تقرأ المعلمة <b>التلميح</b> الظاهر أدناه.<br>
    ٢) الفرق تبحث عن <b>الكلمة</b> التي يصفها التلميح على اللوحة، وأول فريق يعرفها يرفع يده.<br>
    ٣) تختار المعلمة اسم الفريق ثم تضغط الكلمة الصحيحة: تتلوّن الخانة بلون الفريق ويأخذ <b>نقطة</b>. من يكمّل <b>4 خانات متجاورة في صف أو عمود أو قطر</b> بلونه يأخذ <b>3 نقاط إضافية</b>.</div>
  <div class="row" style="margin-top:10px;flex-wrap:wrap">${Object.keys(BTOPICS).map(k=>`<button class="btn ${k===bTopic?'':'ghost'}" onclick="bTopic='${k}';newBingo()">${k}</button>`).join('')}<button class="btn ghost" onclick="newBingo()">🔄 لوحة جديدة</button></div>
  <div style="margin:12px 0;padding:14px;border-radius:16px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.08);border-top:6px solid ${done?'#16a34a':'#f59e0b'}">
    ${done?'<b>انتهت اللوحة! 🏁</b>':`<div style="color:var(--muted)">التلميح ${bCur+1} من 16</div><div style="font-size:1.25rem;font-weight:800;line-height:1.7">${clue[1]}</div>`}
  </div>
  <div class="row">${teamSelect('bteam')}${done?'':'<button class="btn ghost" onclick="bCur++;renderBingo()">⏭️ تخطي التلميح</button>'}</div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px">${bWords.map((w,i)=>{const o=bOwner[i];return `<button onclick="bPick(${i})" style="padding:16px 4px;border-radius:14px;border:2px solid ${o<0?'var(--line)':BCOL[o]};background:${o<0?'#fff':BCOL[o]};color:${o<0?'var(--deep)':'#fff'};font-weight:800;font-size:16px;cursor:pointer">${w}</button>`}).join('')}</div>
  <div class="row" style="margin-top:10px;flex-wrap:wrap">${teams.map((t,i)=>`<span style="padding:6px 12px;border-radius:999px;background:${BCOL[i]};color:#fff;font-weight:700">${t.name}: ${counts[i]} خانة</span>`).join('')}</div>
  <div class="hint" id="bmsg" style="font-weight:700">${bMsg}</div>`;
}
function bPick(i){
  if(bCur>=16||bOwner[i]>=0)return;
  const d=BTOPICS[bTopic];const target=d[bClues[bCur]][0];
  if(bWords[i]!==target){bMsg='❌ ليست هذه الكلمة، حاولي مرة أخرى.';renderBingo();return;}
  const t=+$('bteam').value;bOwner[i]=t;bCur++;addPts(t,1);bMsg='✅ صحيح! +1 لـ '+teams[t].name;
  BLINES.forEach((l,li)=>{if(!bBonus.has(li)&&l.every(k=>bOwner[k]===t)){bBonus.add(li);addPts(t,3);bMsg='🎉 بينغو! أكمل '+teams[t].name+' خطًا كاملًا: +3 نقاط إضافية';}});
  if(bCur>=16){const c=teams.map((x,k)=>bOwner.filter(o=>o===k).length);const m=Math.max(...c);bMsg+=' — الأكثر خانات: '+teams.filter((x,k)=>c[k]===m).map(x=>x.name).join(' و ');}
  renderBingo();
}
function resetBingo(){newBingo();}

/* من الجبين */
const guessItems=[
  {w:"المكتبة",h:["مكان فيه كتب تُعار وتُقرأ","نذهب إليها للبحث والمطالعة","تبدأ بحرف الميم"]},
  {w:"السبورة",h:["نكتب عليها بالطباشير أو الماركر","توجد في كل فصل","تبدأ بحرف السين"]},
  {w:"الواجب",h:["مهمة تكلّفك بها المعلمة للمنزل","نحلّها لنتدرب على الدرس","تبدأ بحرف الواو"]}
];
let gIndex=0,gHints=0;
function renderGuess(){
  const g=guessItems[gIndex];
  const shown=g.h.slice(0,gHints+1);
  $('guess').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">🎭 من الجبين</h3>
    <p class="hint" style="margin-top:0">اكتبي الكلمة بعد قراءة التلميحات. كلما زاد التلميح قلّت النقاط.</p>
    <div class="q" style="font-size:18px">${shown.map((x,i)=>`${i+1}. ${x}`).join('<br>')}</div>
    <div class="row"><input id="gword" placeholder="الكلمة" style="max-width:240px">${teamSelect('gteam')}
      <button class="btn" onclick="checkGuess()">تحقق</button>
      <button class="btn ghost" onclick="nextHint()">تلميح آخر</button>
      <button class="btn ghost" onclick="nextGuess()">كلمة تالية</button></div>
    <div class="hint" id="gmsg"></div>`;
}
function checkGuess(){
  const g=guessItems[gIndex];
  if($('gword').value.trim()===g.w){
    addPts(+$('gteam').value,Math.max(1,4-gHints));
    $('gmsg').textContent='✅ صحيح!';
    setTimeout(nextGuess,1500);
  } else $('gmsg').textContent='ليست هذه الكلمة، جربي مرة أخرى أو اطلبي تلميحاً.';
}
function nextHint(){if(gHints<guessItems[gIndex].h.length-1){gHints++;renderGuess();}}
function nextGuess(){gIndex=(gIndex+1)%guessItems.length;gHints=0;renderGuess();}

/* الأمثال والحكم */
const proverbs=[
  {a:"من جدّ",opts:["وجد","نجح","سافر"],ok:"وجد"},
  {a:"الصبر",opts:["مفتاح الفرج","مفتاح الباب","مفتاح الدار"],ok:"مفتاح الفرج"},
  {a:"اطلبوا العلم ولو",opts:["في الصين","في البحر","في الجبل"],ok:"في الصين"},
  {a:"العلم في الصغر",opts:["كالنقش على الحجر","كالماء في النهر","كالسحاب في السماء"],ok:"كالنقش على الحجر"}
];
let pIndex=0;
function renderProverbs(){
  const p=proverbs[pIndex];
  $('proverbs').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">📜 الأمثال والحكم</h3>
    <p class="hint" style="margin-top:0">أكملي المثل المناسب.</p>
    <div class="q">${p.a} ___</div>
    <div class="opts">${shuffle(p.opts).map(o=>`<button class="opt" onclick="pickProverb(this,'${o}')">${o}</button>`).join('')}</div>
    <div class="row" style="margin-top:10px">${teamSelect('pteam')}<button class="btn ghost" onclick="pIndex=(pIndex+1)%proverbs.length;renderProverbs()">مثل آخر</button></div>
    <div class="hint" id="pmsg"></div>`;
}
function pickProverb(btn,o){
  const p=proverbs[pIndex];
  if(o===p.ok){
    btn.classList.add('ok');addPts(+$('pteam').value,2);
    $('pmsg').textContent='أحسنتِ! +2';
    setTimeout(()=>{pIndex=(pIndex+1)%proverbs.length;renderProverbs();},1400);
  } else {btn.classList.add('bad');$('pmsg').textContent='جربي خياراً آخر';}
}

/* أسئلة سريعة: 20 ثانية لكل سؤال */
let rIndex=0, rLeft=20, rTimer=null;
function curRapid(){return questions[rIndex%Math.max(1,questions.length)];}
function renderRapid(){
  if(!questions.length){$('rapid').innerHTML='<p>لا توجد أسئلة. أنشئيها من فاطمة.</p>';return;}
  $('rapid').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">⚡ أسئلة سريعة</h3>
    <div class="timer" style="font-size:36px"><span id="rnum">${rLeft}</span><small>ثانية</small></div>
    <div class="q">${curRapid().q}</div>
    <div class="row"><button class="btn amber" onclick="revealRapid()">اكشفي الإجابة</button><button class="btn ghost" onclick="nextRapid()">السؤال التالي</button></div>
    <div class="hint" id="rans"></div>`;
  clearInterval(rTimer); rLeft=20;
  rTimer=setInterval(()=>{
    rLeft--; if($('rnum'))$('rnum').textContent=rLeft;
    if(rLeft<=0){clearInterval(rTimer);toast('انتهى الوقت');}
  },1000);
}
function revealRapid(){clearInterval(rTimer);$('rans').textContent='الإجابة: '+curRapid().a;}
function nextRapid(){rIndex++;renderRapid();}

/* تعرّف على الصورة (رموز تُستبدل بالصور) */
const pics=[
  {e:"🌍",w:"الأرض",o:["القمر","الأرض","الشمس"]},
  {e:"🌳",w:"الشجرة",o:["الزهرة","الشجرة","الغيمة"]},
  {e:"📚",w:"الكتاب",o:["القلم","الكتاب","الحقيبة"]}
];
let picIndex=0;
function renderPic(){
  const p=pics[picIndex];
  $('picture').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">🖼️ تعرّف على الصورة</h3>
    <p class="hint" style="margin-top:0">اختاري الاسم المناسب للصورة. يمكن استبدال الرمز بصورة من الدرس.</p>
    <div style="font-size:96px;text-align:center;margin:10px 0">${p.e}</div>
    <div class="opts">${shuffle(p.o).map(o=>`<button class="opt" onclick="pickPic(this,'${o}')">${o}</button>`).join('')}</div>
    <div class="row" style="margin-top:10px">${teamSelect('ppteam')}<button class="btn ghost" onclick="picIndex=(picIndex+1)%pics.length;renderPic()">صورة تالية</button></div>
    <div class="hint" id="picmsg"></div>`;
}
function pickPic(btn,o){
  const p=pics[picIndex];
  if(o===p.w){
    btn.classList.add('ok');addPts(+$('ppteam').value,2);
    $('picmsg').textContent='أحسنتِ! +2';
    setTimeout(()=>{picIndex=(picIndex+1)%pics.length;renderPic();},1200);
  } else {btn.classList.add('bad');$('picmsg').textContent='جربي خياراً آخر';}
}

/* بودكاست مسموع */
function renderPodcast(){
  $('podcast').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">🎧 بودكاست مسموع</h3>
    <p class="hint" style="margin-top:0">تُقرأ ملخصات الدرس بصوت المتصفح العربي إن توفّر. يُنسخ النص تلقائياً من فاطمة.</p>
    <textarea id="ptext" placeholder="الصقي ملخص الدرس هنا..."></textarea>
    <div class="row" style="margin-top:10px"><button class="btn" onclick="playPodcast()">▶️ استمعي</button><button class="btn ghost" onclick="window.speechSynthesis&&speechSynthesis.cancel()">⏹️ إيقاف</button></div>
    <div class="hint" id="pod"></div>`;
  $('ptext').value=$('ntext')?$('ntext').value:'';
}
function playPodcast(){
  const t=$('ptext').value.trim();
  if(!t){$('pod').textContent='أضيفي نصاً أولاً';return;}
  if(!('speechSynthesis' in window)){$('pod').textContent='المتصفح لا يدعم القراءة الصوتية';return;}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(t); u.lang='ar-SA'; u.rate=0.95;
  speechSynthesis.speak(u); $('pod').textContent='يتم التشغيل...';
}

/* جدول الحصص اليومي: كل معلمة تعدّل حصتها فقط */
let sched=[], archives=[], schedEvidence=[], activeRow=-1, mgrMode=false, adminOpen=false;
function owned(r){return mgrMode || (!!r.teacher && r.teacher===$('teacher').value.trim());}
function escH(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toggleAdmin(){adminOpen=!adminOpen; if(!adminOpen){mgrMode=false;} renderSched();}
function setMgr(v){mgrMode=!!v; renderSched();}
function renderSched(){
  const rows=sched.map((r,i)=>{const ok=owned(r); return `<div class="panel" style="padding:14px;margin-top:8px;${activeRow===i?'border:2px solid var(--amber)':''}">
      <div class="row" style="justify-content:space-between"><b>الحصة ${r.p} · ${r.cls}</b>${ok?'<span class="chip" style="background:var(--mint);color:var(--deep);border-color:var(--line)">حصتكِ</span>':'<span style="color:var(--muted)">🔒 حصة مقفلة</span>'}</div>
      <div style="color:var(--muted);margin:6px 0">المعلمة: ${r.teacher} · النشاط: ${r.act||'—'}</div>
      <div class="row">
        <button class="btn amber" ${ok?'':'disabled'} onclick="startRow(${i})">▶ ابدأ الحصة (45د)</button>
        <button class="btn" ${ok?'':'disabled'} onclick="docRow(${i})">🎖️ توثيق شاهد</button>
        <button class="btn" ${ok?'':'disabled'} onclick="endRow(${i})">🏁 إنهاء الحصة والتقرير</button>
        <button class="btn ghost" onclick="infoRow(${i})">📊 إنفوجرافيك الحصة</button>
        ${ok?`<button class="btn ghost" onclick="removeRow(${i})">🗑️ حذف</button>`:''}
      </div></div>`;}).join('');
  const me=($('teacher').value||'').trim();
  const mine=archives.map((a,k)=>({a,k})).filter(x=>x.a.evidence&&x.a.rows&&x.a.rows[0]&&(mgrMode||x.a.rows[0].teacher===me)).reverse();
  const admin=adminOpen?`<div class="panel" id="adminbox" style="padding:14px;margin-top:12px;border:2px solid var(--amber)">
      <b style="color:var(--deep)">🔐 لوحة الإدارة</b>
      <div class="row" style="margin-top:8px"><label style="display:flex;gap:6px;align-items:center;color:var(--deep);font-weight:700"><input type="checkbox" id="mgr" ${mgrMode?'checked':''} onchange="setMgr(this.checked)" style="width:auto"> وضع المديرة (تعديل كل الحصص)</label></div>
      <div class="panel" style="padding:14px;margin-top:12px"><b>ملفات الإدارة</b>
        <ul class="hint" style="margin:6px 0 0;padding-inline-start:18px"><li>خطة الإطار التنظيمي لحصص الانتظار</li><li>مكتبة نافس</li><li>نموذج تدريب نافس للصف الثالث المتوسط (بانتظار التأكيد)</li><li>تدريبات نافس للعلوم</li><li>توقيت الحصص الشتوي 1448ه</li></ul>
        <span class="hint">الروابط بانتظار إضافتها.</span></div>
      <div class="row" style="margin-top:12px"><button class="btn ghost" onclick="archiveDay()">💾 حفظ وأرشفة الجدول كاملًا</button><span class="hint">أرشيف هذه الجلسة: ${archives.length} نسخة</span></div>
    </div>`:'';
  $('sched').innerHTML=`<div class="row noprint" style="justify-content:space-between;align-items:center">
      <h3 style="margin:0;color:var(--deep)">📅 جدول الحصص اليومي</h3>
      <button class="btn ghost" aria-expanded="${adminOpen}" aria-controls="adminbox" onclick="toggleAdmin()">${mgrMode?'🔓':'🔐'} للإدارة</button>
    </div>
    <p class="hint" style="margin-top:6px">اكتبي اسمكِ والصف والنشاط ثم أضيفي حصتكِ. بعد انتهاء الحصة اضغطي «إنهاء الحصة والتقرير» لتحصلي على التقرير والشواهد وتُحفظ في الأرشيف.</p>
    <div class="row" style="margin-top:10px">
      <select id="sp" aria-label="رقم الحصة">${[1,2,3,4,5,6,7].map(n=>`<option value="${n}">الحصة ${n}</option>`).join('')}</select>
      <input id="st" placeholder="اسم المعلمة" value="${escH(me)}" style="max-width:200px">
      <input id="sc" placeholder="الصف والفصل" style="max-width:180px">
      <input id="sa" placeholder="النشاط أو المادة" style="max-width:200px">
      <button class="btn" onclick="addRow()">+ إضافة للجدول</button>
    </div>
    ${rows||'<p class="hint">لا توجد حصص بعد.</p>'}
    <div id="schedInfo"></div>
    ${mine.length?`<div class="panel noprint" style="padding:14px;margin-top:12px"><b>📁 أرشيف الحصص المنتهية</b>
      ${mine.map(({a,k})=>`<div class="row" style="justify-content:space-between;align-items:center;margin-top:8px"><span>${escH(a.date)} · الحصة ${escH(a.rows[0].p)} · ${escH(a.rows[0].teacher)} · ${escH(a.rows[0].cls)}</span><button class="btn ghost" onclick="showReport(${k})">عرض التقرير</button></div>`).join('')}</div>`:''}
    ${admin}`;
}
function addRow(){
  const p=+$('sp').value, t=$('st').value.trim(), c=$('sc').value.trim(), a=$('sa').value.trim();
  if(!t||!c){toast('اكتبي اسم المعلمة والصف');return;}
  sched.push({p,teacher:t,cls:c,act:a}); sched.sort((x,y)=>x.p-y.p);
  renderSched(); toast('أُضيفت الحصة إلى الجدول');
}
function removeRow(i){if(!owned(sched[i]))return; sched.splice(i,1); activeRow=-1; renderSched();}
function startRow(i){
  const r=sched[i]; if(!owned(r))return;
  if(start){toast('الحصة بدأت بالفعل');return;}
  activeRow=i; $('teacher').value=r.teacher; $('klass').value=r.cls;
  startLesson(); renderSched();
}
function docRow(i){
  const r=sched[i]; if(!owned(r))return;
  schedEvidence.push({p:r.p,teacher:r.teacher,cls:r.cls,act:r.act,time:new Date().toLocaleTimeString('ar-SA'),pts:teams.map(t=>t.name+': '+t.pts).join(' · ')});
  toast('حُفظ الشاهد في سجل الحصة');
}
function infoRow(i){
  const r=sched[i]; const list=schedEvidence.filter(e=>e.p===r.p);
  $('schedInfo').innerHTML=`<div class="panel" style="padding:14px;margin-top:10px;border:2px dashed var(--teal)"><b>إنفوجرافيك الحصة ${r.p}</b>
    <div style="color:var(--muted)">المعلمة: ${r.teacher} · الصف: ${r.cls} · النشاط: ${r.act||'—'}</div>
    ${list.length?list.map(e=>`<div style="margin-top:6px">🎖️ ${e.time} — ${e.pts}</div>`).join(''):'<div class="hint">لا توجد شواهد لهذه الحصة بعد.</div>'}</div>`;
}
function endRow(i){
  const r=sched[i]; if(!r||!owned(r))return;
  const wasActive=activeRow===i&&!!start;
  const mins=wasActive?Math.max(1,Math.round((Date.now()-start.getTime())/60000)):0;
  const evidence=schedEvidence.filter(e=>e.p===r.p&&e.teacher===r.teacher).map(e=>({...e}));
  const pts=teams.map(t=>t.name+': '+t.pts).join(' · ');
  if(wasActive){
    clearInterval(timerId); timerId=null; start=null;
    $('clock').firstChild.textContent=String(Math.max(5,+$('dur').value||45)).padStart(2,'0')+':00';
    $('clockNote').textContent='لم تبدأ الحصة بعد'; $('prog').style.width='0%';
  }
  archives.push({date:new Date().toLocaleString('ar-SA'),rows:[{...r}],evidence,mins,pts});
  const k=archives.length-1;
  sched.splice(i,1); activeRow=-1;
  renderSched(); showReport(k);
  toast('أُنهيت الحصة وحُفظ التقرير في الأرشيف');
}
function showReport(k){
  const a=archives[k]; if(!a||!a.rows||!a.rows[0])return;
  const r=a.rows[0], ev=a.evidence||[];
  $('schedInfo').innerHTML=`<div class="panel" style="padding:14px;margin-top:10px;border:2px dashed var(--teal)"><b>📄 تقرير الحصة ${escH(r.p)}</b>
    <div style="color:var(--muted);margin-top:6px">المعلمة: ${escH(r.teacher)} · الصف: ${escH(r.cls)} · النشاط: ${escH(r.act)||'—'}</div>
    <div style="color:var(--muted)">التاريخ: ${escH(a.date)}${a.mins?' · المدة: '+escH(a.mins)+' دقيقة':''}</div>
    ${a.pts?`<div style="margin-top:6px">نقاط الفرق: ${escH(a.pts)}</div>`:''}
    <div style="margin-top:8px"><b>الشواهد (${ev.length})</b></div>
    ${ev.length?ev.map(e=>`<div style="margin-top:4px">🎖️ ${escH(e.time)} — ${escH(e.pts)}</div>`).join(''):'<div class="hint">لم تُوثَّق شواهد لهذه الحصة.</div>'}
    <div class="row noprint" style="margin-top:10px"><button class="btn" onclick="window.print()">🖨️ طباعة / حفظ PDF</button></div></div>`;
  $('schedInfo').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function archiveDay(){
  if(!sched.length){toast('لا توجد حصص لحفظها');return;}
  archives.push({date:new Date().toLocaleString('ar-SA'),rows:sched.map(r=>({...r}))});
  renderSched(); toast('حُفظ جدول اليوم في الأرشيف لهذه الجلسة');
}

/* قاموس الفريق */
const DICT=[{w:"الحصة",d:"الوقت المحدد للدرس، وهنا مدتها 45 دقيقة"},{w:"الشاهد",d:"دليل موثّق على ما تم في الحصة"},{w:"الأرشيف",d:"حفظ نسخ من الجداول والشواهد للرجوع إليها"}];
let dictIndex=0, dictDone=false;
function renderDict(){
  const d=DICT[dictIndex];
  $('dict').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">📚 قاموس الفريق</h3>
    <p class="hint" style="margin-top:0">اقرئي الكلمة ثم اكشفي المعنى. إن عرف الفريق المعنى تُحتسب نقطتان.</p>
    <div class="q">${d.w}</div>
    <div class="row">${teamSelect('dteam')}<button class="btn amber" onclick="revealDict()">اكشفي المعنى</button><button class="btn" onclick="dictPoint()">✅ عرف الفريق</button><button class="btn ghost" onclick="dictIndex=(dictIndex+1)%DICT.length;dictDone=false;renderDict()">الكلمة التالية</button></div>
    <div class="hint" id="dmsg"></div>`;
}
function revealDict(){$('dmsg').textContent='المعنى: '+DICT[dictIndex].d;}
function dictPoint(){
  if(!$('dmsg').textContent){toast('اكشفي المعنى أولاً');return;}
  if(dictDone){toast('سُجّلت النقاط لهذه الكلمة');return;}
  dictDone=true; addPts(+$('dteam').value,2); $('dmsg').textContent+=' — +2 نقاط';
}

/* المحادثة الموجهة */
const TALK=[
  {t:"الصحة والنظافة",e:"🧼",q:["ما أهم عادات النظافة اليومية؟","لماذا نغسل أيدينا قبل الطعام؟","ماذا يحدث إذا أهملنا النظافة؟"]},
  {t:"البيئة",e:"♻️",q:["ما الفرق بين المواد القابلة للتدوير وغيرها؟","كيف نقلل النفايات في مدرستنا؟","ما دورنا في حماية البيئة؟"]},
  {t:"القراءة",e:"📖",q:["ما الكتاب الذي أعجبك ولماذا؟","كيف تختارين ما تقرئين؟","ما فائدة القراءة اليومية؟"]}
];
let talkTopic=0, talkQ=0;
function renderTalk(){
  const T=TALK[talkTopic];
  $('talk').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">💬 المحادثة الموجهة</h3>
    <p class="hint" style="margin-top:0">اختاري موضوعاً ثم اطرحي الأسئلة الموجهة على الصف. الرمز يُستبدل بصورة من الدرس عند التوفر.</p>
    <div class="row">${TALK.map((x,i)=>`<button class="btn ${i===talkTopic?'':'ghost'}" onclick="talkTopic=${i};talkQ=0;renderTalk()">${x.e} ${x.t}</button>`).join('')}</div>
    <div style="font-size:72px;text-align:center;margin:10px 0">${T.e}</div>
    <div class="q" style="font-size:19px">${T.q[talkQ]}</div>
    <div class="row"><button class="btn" onclick="talkQ=(talkQ+1)%${T.q.length};renderTalk()">السؤال التالي</button></div>`;
}

/* رحلة المحطات ومكتبة نافس */
const STATIONS=[{n:"التهيئة",m:10,b:"التذكر والفهم",k:4},{n:"التطبيق",m:15,b:"التطبيق",k:6},{n:"التحليل",m:13,b:"التحليل",k:5},{n:"الختام",m:7,b:"التقويم والإبداع",k:3}];
const NAFES=[
  {t:"المهارات الأساسية (رياضيات)",s:"رياضيات",ty:"مهارات"},
  {t:"المهارات الأساسية (علوم)",s:"علوم",ty:"مهارات"},
  {t:"المهارات الأساسية (قراءة)",s:"قراءة",ty:"مهارات"},
  {t:"نماذج اختبار محاكية إلكترونية (رياضيات)",s:"رياضيات",ty:"اختبار"},
  {t:"نماذج اختبار محاكية إلكترونية (علوم)",s:"علوم",ty:"اختبار"},
  {t:"نماذج اختبار محاكية ورقية (قراءة)",s:"قراءة",ty:"اختبار"},
  {t:"نموذج اختبار محاكي ورقي (قراءة ورياضيات وعلوم)",s:"متعددة",ty:"اختبار شامل"},
  {t:"مرجع شامل (قراءة)",s:"قراءة",ty:"مرجع"}
];
let stGame=["","","",""], stTimer=null, stLeft=0, stActive=-1, nSub="الكل";
let circuit=false, batt=1;
function mmss(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function renderTrip(){
  $('trip').innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">🗺️ رحلة المحطات على زمن الحصة</h3>
    <p class="hint" style="margin-top:0">أربع محطات تكمل 45 دقيقة. عند انتهاء المحطة يُسجّل الشاهد تلقائياً.</p>
    <div class="stations">${STATIONS.map((s,i)=>`<div class="station ${stActive===i?'on':''}">
      <b>المحطة ${i+1}: ${s.n}</b>
      <div class="hint" style="margin:4px 0">${s.m} دقيقة · بلوم: ${s.b} · ${s.k} مراحل</div>
      <div style="font-size:26px;font-weight:800;color:var(--teal)">${stActive===i?mmss(stLeft):mmss(s.m*60)}</div>
      <div class="row" style="margin-top:8px"><button class="btn amber" onclick="startStation(${i})">▶ ابدئي المحطة</button></div>
      <div class="hint" style="margin-top:6px">${stGame[i]?'🎲 '+stGame[i]:'لم تُدرج لعبة نافس في هذه المحطة'}</div>
    </div>`).join('')}</div>
    <h3 style="margin:18px 0 6px;color:var(--deep)">🔇 مقياس الضجيج والهدوء الصفي</h3>
    <p class="hint" style="margin-top:0">يُحفظ مستوى الضجيج فقط ولا يُسجَّل أي صوت. تفعيل الميكروفون يحتاج موافقة المعلمة.</p>
    <div class="row"><button class="btn" onclick="micOn()">🎤 تفعيل الميكروفون</button><button class="btn ghost" onclick="micOff()">إيقاف</button><button class="btn ghost" onclick="setSim(20)">محاكاة هادئة</button><button class="btn ghost" onclick="setSim(70)">محاكاة مرتفعة</button><button class="btn amber" onclick="calmPoint()">سجّلي نقطة هدوء</button></div>
    <div style="background:var(--mint);border-radius:999px;height:16px;overflow:hidden;margin-top:10px"><span id="noisebar" style="display:block;height:100%;width:${noiseLevel}%;background:var(--lime);transition:width .3s"></span></div>
    <div class="hint" id="noiseTxt">${noiseLevel>60?'ضجيج مرتفع':noiseLevel>35?'ضجيج متوسط':'هدوء'}</div>
    <h3 style="margin:18px 0 6px;color:var(--deep)">📚 مكتبة نافس · الصف الثالث المتوسط</h3>
    <p class="hint" style="margin-top:0">المصدر: مكتبة نماذج المراجعات من إدارة الإشراف التربوي بجازان. الأسئلة لا تُعرض قبل رفع الملف.</p>
    <div class="row">${['الكل','رياضيات','قراءة','علوم','متعددة'].map(x=>`<button class="btn ${nSub===x?'':'ghost'}" onclick="nSub='${x}';renderTrip()">${x}</button>`).join('')}</div>
    <div class="stations" style="margin-top:10px">${NAFES.filter(x=>nSub==='الكل'||x.s===nSub).map(x=>`<div class="station">
      <b>${x.t}</b>
      <div class="hint" style="margin:6px 0">النوع: ${x.ty} · المادة: ${x.s}</div>
      <span class="chip" style="background:var(--mint);color:var(--deep);border-color:var(--line)">بانتظار الملف</span>
      <div class="row" style="margin-top:8px"><button class="btn ghost" onclick="addNafes(${NAFES.indexOf(x)})">+ إدراج في رحلة المحطات</button></div>
    </div>`).join('')}</div>`;
}
