
/* ===== دروس بالأسئلة فقط (لا تحتاج معملًا) ===== */
function simTheory(){}
const THEORY=[
 [1,'أسلوب العلم','العلم وعملياته',[['أول خطوة في الطريقة العلمية عادةً...',['تحديد المشكلة وطرح سؤال','نشر النتائج','كتابة الاستنتاج'],0,'نبدأ بسؤال أو مشكلة قابلة للبحث.'],['الفرضية هي...',['تفسير مبدئي قابل للاختبار','نتيجة نهائية مؤكدة','رأي شخصي'],0,'تُختبر بالتجربة فتُقبل أو تُرفض.'],['المتغير الذي نغيّره عمدًا هو...',['المستقل','التابع','الثابت'],0,'نغيّر المستقل ونقيس أثره في التابع.'],['الملاحظة الكمية تتضمن...',['أرقامًا وقياسات','أوصافًا فقط','آراء'],0,'مثل الطول والكتلة والزمن.']]],
 [1,'النماذج العلمية','النماذج العلمية',[['النموذج العلمي هو...',['تمثيل يساعد على فهم شيء','الشيء الحقيقي نفسه','تجربة فاشلة'],0,'يبسّط ما يصعب مشاهدته مباشرة.'],['لماذا نستخدم نموذج الذرة؟',['لأننا لا نراها بالعين','لأنها كبيرة','لتزيين الدرس'],0,'الذرة صغيرة جدًا فنستعين بنموذج.'],['الخريطة تُعد...',['نموذجًا','دليلًا مخبريًا','فرضية'],0,'تمثّل الأرض أو جزءًا منها بشكل مصغّر.']]],
 [1,'تقويم التفسيرات العلمية','تقويم التفسيرات العلمية',[['التفسير العلمي الجيد يعتمد على...',['أدلة وملاحظات','رأي مشهور','الحظ'],0,'تدعمه بيانات يمكن التحقق منها.'],['إذا ظهرت بيانات جديدة تخالف التفسير...',['يُراجَع التفسير ويُعدَّل','نتجاهل البيانات','نعتبره صحيحًا دائمًا'],0,'العلم يتطور بتجدد الأدلة.'],['الرأي دون دليل يُعد...',['غير علمي','قانونًا علميًا','نظرية'],0,'العلم يحتاج إلى دليل.']]],
 [1,'المعادن (جواهر الأرض)','المعادن - جواهر الأرض',[['المعدن مادة...',['صلبة طبيعية غير عضوية ذات تركيب محدد','سائلة دائمًا','حية'],0,'وله بنية بلورية.'],['مقياس موس يقيس...',['الصلادة','الكثافة','اللون'],0,'يرتّب المعادن من الأقل إلى الأعلى صلادة.'],['أصلد معدن في مقياس موس...',['الألماس','التلك','الكوارتز'],0,'الألماس درجته 10.'],['لون مسحوق المعدن يُسمى...',['الخط (المخدش)','البريق','التشقق'],0,'يساعد في تمييز المعادن.']]],
 [1,'أنواع الصخور','أنواع الصخور',[['الصخور النارية تتكوّن من...',['تبريد الصهير','ترسّب الرواسب','الضغط والحرارة'],0,'مثل الجرانيت والبازلت.'],['الصخور الرسوبية تتكوّن من...',['ترسّب الرواسب وتماسكها','تبريد الصهير','تحوّل الصخور بالحرارة فقط'],0,'مثل الحجر الجيري والحجر الرملي.'],['الصخور المتحولة تنتج عن...',['حرارة وضغط','تبخر الماء','الرياح فقط'],0,'مثل الرخام (من الحجر الجيري).'],['الجرانيت صخر...',['ناري','رسوبي','متحول'],0,'يتكوّن من تبريد الصهير ببطء.']]],
 [1,'التجوية والتعرية وأثرهما','التجوية والتعرية وأثرهما',[['التجوية هي...',['تفتت الصخور وتحللها في مكانها','نقل المواد بالماء','تكوين البراكين'],0,'قد تكون ميكانيكية أو كيميائية.'],['التعرية هي...',['نقل المواد المتفتتة بالماء أو الرياح','تبريد الصهير','تحرك الصفائح'],0,'تنقل الرواسب من مكان لآخر.'],['مثال على التجوية الميكانيكية...',['تجمّد الماء في شقوق الصخر','صدأ الحديد','تفاعل الحمض مع الحجر الجيري'],0,'يتمدد الماء المتجمد ويكسر الصخر.'],['مثال على التجوية الكيميائية...',['تأثير المطر الحمضي في الصخور','كسر الصخر بالمطرقة','انجراف الرمل'],0,'يتغير تركيب الصخر.']]],
 [2,'حل المشكلات بطريقة علمية','أسلوب العلم / حل المشكلات بطريقة علمية',[['أول خطوة لحل مشكلة بطريقة علمية...',['تحديد المشكلة','كتابة التقرير','الاستنتاج'],0,'نبدأ بتحديدها بوضوح.'],['لاختبار عادل نغيّر...',['متغيرًا واحدًا فقط','كل المتغيرات','لا شيء'],0,'حتى نعرف سبب التغير.'],['المجموعة الضابطة تُستخدم...',['للمقارنة','للزينة','لتغيير النتائج'],0,'تبقى دون التغيير المختبر.']]],
 [2,'المادة','المادة',[['المادة هي كل ما...',['له كتلة ويشغل حيزًا','له لون فقط','يمكن لمسه فقط'],0,'مثل الهواء والماء والصخور.'],['وحدة الكثافة...',['جم/سم³','م/ث','نيوتن'],0,'الكثافة = الكتلة ÷ الحجم.'],['الوزن يختلف عن الكتلة لأن الوزن...',['قوة جاذبية الأرض على الجسم','كمية المادة','حجم الجسم'],0,'الكتلة ثابتة، والوزن يتغير بتغير الجاذبية.']]],
 [2,'المناعة والمرض','المناعة والمرض',[['الأمراض المعدية تسببها...',['كائنات دقيقة كالبكتيريا والفيروسات','نقص الماء فقط','التعرض للشمس'],0,'تنتقل من شخص لآخر.'],['اللقاح يعمل على...',['تحفيز الجهاز المناعي','قتل الخلايا السليمة','إيقاف الدورة الدموية'],0,'يعرّف الجسم بالجرثومة قبل الإصابة.'],['وظيفة كريات الدم البيضاء...',['مقاومة الأمراض','نقل الأكسجين','تخثر الدم'],0,'هي جند الجهاز المناعي.'],['غسل اليدين يساعد على...',['منع انتقال الجراثيم','زيادة الجراثيم','لا أثر له'],0,'من أبسط وسائل الوقاية.']]],
 [2,'الجهاز الهضمي والمواد الغذائية','الجهاز الهضمي والمواد الغذائية',[['يبدأ الهضم الكيميائي في...',['الفم','المعدة فقط','الأمعاء الغليظة'],0,'يحتوي اللعاب على إنزيمات.'],['يتم امتصاص معظم الغذاء في...',['الأمعاء الدقيقة','المريء','الفم'],0,'سطحها الداخلي واسع ومملوء بالزغابات.'],['وظيفة البروتينات الأساسية...',['بناء الجسم وإصلاحه','إعطاء الماء','تخزين الأكسجين'],0,'تأتي من اللحوم والبقوليات.'],['الأمعاء الغليظة تمتص...',['الماء','البروتينات','السكريات فقط'],0,'ويتكوّن البراز بعد ذلك.']]],
 [2,'جهازا التنفس والإخراج','جهازا التنفس والإخراج',[['يحدث تبادل الغازات في...',['الحويصلات الهوائية','القصبة الهوائية','الأنف'],0,'يدخل الأكسجين ويخرج ثاني أكسيد الكربون.'],['وظيفة الكلية...',['تنقية الدم وتكوين البول','هضم الغذاء','ضخ الدم'],0,'تخلّص الجسم من الفضلات الزائدة.'],['عند الشهيق الحجاب الحاجز...',['ينقبض','يرتخي','لا يتحرك'],0,'فيتسع التجويف الصدري ويدخل الهواء.'],['الغاز الذي نخرجه بكثرة بالزفير...',['ثاني أكسيد الكربون','الأكسجين فقط','الهيدروجين'],0,'ناتج التنفس الخلوي.']]],
 [3,'العلوم والتقنية والمجتمع','العلوم والتقنية والمجتمع',[['التقنية هي...',['تطبيق المعرفة العلمية في حل المشكلات','نظرية علمية','مرض'],0,'مثل الهاتف والأجهزة الطبية.'],['قبل استخدام تقنية جديدة نوازن بين...',['الفوائد والمخاطر','اللون والشكل','السعر فقط'],0,'لكل تقنية أثر إيجابي وآخر محتمل سلبي.'],['من أمثلة أثر التقنية في المجتمع...',['تحسين الاتصال والرعاية الصحية','إلغاء الحاجة إلى العلم','وقف الاختراع'],0,'التقنية تغيّر نمط الحياة.']]],
 [3,'مادة الوراثة DNA','مادة الوراثة DNA',[['يوجد الـDNA غالبًا في...',['نواة الخلية','جدار الخلية','الفجوة'],0,'وفي الميتوكوندريا والبلاستيدات كميات أقل.'],['شكل الـDNA...',['حلزون مزدوج','خط مستقيم','كرة'],0,'اكتُشف عام 1953 تقريبًا.'],['القواعد النيتروجينية في DNA هي...',['A وT وG وC','A وB وC وD','R وr فقط'],0,'أدينين، ثايمين، جوانين، سيتوسين.'],['الجين هو...',['جزء من DNA يحمل معلومات صفة','خلية كاملة','عضية'],0,'ينتقل من الآباء إلى الأبناء.']]]
];
THEORY.forEach(t=>LABS.push({k:'th'+LABS.length,s:'q',qonly:true,g:[t[0]],les:t[2],ic:'📝',n:t[1],goal:'درس نظري لا يحتاج معملًا: أجيبي عن الأسئلة لمراجعة المفاهيم.',pre:'',f:()=>{$('simbox').innerHTML='';},qs:t[3]}));

/* ===== استوديو الألعاب: أفكار مستوحاة من منصات الألعاب المعروفة، مبنية داخل المنصة بلا روابط خارجية ===== */
let BANK=[
 {q:'ما العضو المسؤول عن ضخ الدم في الجسم؟',o:['القلب','الرئة','المعدة','الكبد'],a:0},
 {q:'ماذا نسمي تحول الماء السائل إلى بخار؟',o:['تبخر','تجمد','انصهار','تكاثف'],a:0},
 {q:'أي مما يلي مصدر للطاقة المتجددة؟',o:['الفحم','الشمس','البترول','الغاز'],a:1},
 {q:'الفاعل في جملة «كتبت الطالبة الدرس» هو:',o:['الطالبة','الدرس','كتبت','الجملة'],a:0},
 {q:'ما عاصمة المملكة العربية السعودية؟',o:['جدة','الرياض','الدمام','مكة'],a:1},
 {q:'ناتج ٧ × ٨ يساوي:',o:['٥٤','٥٦','٦٣','٤٨'],a:1},
 {q:'ما الغاز الذي تأخذه النباتات في البناء الضوئي؟',o:['الأكسجين','النيتروجين','ثاني أكسيد الكربون','الهيليوم'],a:2},
 {q:'ضد كلمة «كرم» هو:',o:['بخل','جود','عطاء','سخاء'],a:0}
];
let PAIRS=[['القلب','يضخ الدم'],['الرئتان','تبادل الغازات'],['الجذر','يمتص الماء'],['الورقة','تصنع الغذاء'],['الأنف','حاسة الشم'],['الأذن','حاسة السمع']];
let sMode='home',sQueue=[],sCur=null,sTurn=0,sLock=false,sRound=0,sTimer=null,sTiles=[],sMatch=null,sPoll={tot:0,ok:0,n:0};
function sNext(){
  if(!sQueue.length)sQueue=shuf(BANK.map((_,i)=>i));
  const b=BANK[sQueue.pop()];const idx=shuf(b.o.map((_,i)=>i));
  return {q:b.q,o:idx.map(i=>b.o[i]),a:idx.indexOf(b.a)};
}
function sClear(){clearInterval(sTimer);sTimer=null;}
function sGo(m){sClear();tg=null;sMode=m;sLock=false;sCur=null;if(m==='tiles')sMakeTiles();if(m==='match')sMakeMatch();if(m==='race'||m==='chest'||m==='poll'){sCur=sNext();}renderExt();if(m==='race')sStartRace();}
function sHead(title,desc){return `<div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0;color:var(--deep)">${title}</h3><button class="btn ghost" onclick="sGo('home')">↩ الرجوع للاستوديو</button></div><p style="margin:6px 0 10px;color:var(--muted)">${desc}</p>`;}
function sQBox(){return `<div style="padding:16px;border-radius:16px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.08);font-size:1.2rem;line-height:1.9;font-weight:700;color:var(--deep)">${sCur.q}</div>`;}
const SCOL=['#e21b3c','#1368ce','#d89e00','#26890c'],SSH=['▲','◆','●','■'];
function renderExt(){
  const E=$('ext');
  if(sMode==='home'){
   E.innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">🎮 استوديو الألعاب</h3>
   <p style="margin:0 0 12px;color:var(--muted)">أفكار مأخوذة من أشهر منصات الألعاب التعليمية، ومبنية هنا بالكامل: مجانية، بلا روابط ولا حسابات ولا بيانات طالبات. كل الألعاب تلعبها <b>الفرق</b> على شاشة واحدة، وتذهب النقاط إلى لوحة الفرق.</p>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px">
    ${[['tiles','🧩','بطاقات المفاجآت','فكرة ألعاب الفرق على لوحة بطاقات مرقمة. بعضها أسئلة وبعضها مضاعفة أو سرقة أو هدية.','#d97706'],
       ['race','🏁','سباق السرعة','فكرة المسابقات الحية: سؤال بمؤقت، وكل فريق يجيب بزر ملوّن، والأسرع يحصل على مكافأة.','#7c3aed'],
       ['chest','🎁','صناديق الكنوز','أجيبي بشكل صحيح لتفتحي صندوقًا فيه نقاط أو سرقة أو حظ.','#0e9f6e'],
       ['poll','📇','تصويت الصف','فكرة بطاقات الإجابة: تسجلين كم طالبة اختارت كل خيار فيظهر إتقان الصف دون أي اسم.','#be123c'],
       ['match','🎴','مطابقة الأزواج','فكرة المطابقة والذاكرة: اقلبي بطاقتين وطابقي المصطلح مع تعريفه.','#1f6fb5'],
       ['tug','🪢','شد الحبل','فريقان يتنافسان على السؤال نفسه: الإجابة الصحيحة تشدّ الحبل نحوكم، والخطأ يشدّه نحو الخصم. أول من يوصل العلم إلى جهته يفوز.','#b45309'],
       ['edit','✏️','أسئلتي','عدّلي بنك الأسئلة والأزواج بنفسك، أو خذي أسئلة المختبر الافتراضي.','#14305c']
      ].map(x=>`<div style="padding:14px;border-radius:16px;background:#fff;border-top:6px solid ${x[4]};box-shadow:0 4px 14px rgba(0,0,0,.08)"><div style="font-weight:800;color:${x[4]};font-size:1.1rem">${x[1]} ${x[2]}</div><p style="margin:8px 0;line-height:1.8">${x[3]}</p><button class="btn" onclick="sGo('${x[0]}')">ابدئي</button></div>`).join('')}
   </div>
   <div style="margin-top:14px;padding:12px 14px;border-radius:14px;background:#f0fdf4;border-right:6px solid var(--lime);line-height:1.9">📚 بنك الأسئلة الحالي: <b>${toAr(BANK.length)}</b> سؤالًا و<b>${toAr(PAIRS.length)}</b> أزواج مطابقة. عدّليها من «أسئلتي» لتناسب درس اليوم.</div>`;
   return;}
  if(sMode==='edit'){
   E.innerHTML=sHead('✏️ أسئلتي','اكتبي كل سؤال في سطر بهذا الشكل: السؤال | الإجابة الصحيحة | خطأ ١ | خطأ ٢ | خطأ ٣ (خيار الخطأ اختياري، من خيارين إلى ثلاثة).')+`
   <textarea id="sbank" rows="9" style="width:100%;box-sizing:border-box;border-radius:12px;padding:10px;font:inherit;line-height:1.7">${BANK.map(b=>[b.q,b.o[b.a],...b.o.filter((_,i)=>i!==b.a)].join(' | ')).join('\n')}</textarea>
   <p style="margin:10px 0 4px"><b>أزواج المطابقة</b> (مصطلح = تعريف، في كل سطر):</p>
   <textarea id="spairs" rows="6" style="width:100%;box-sizing:border-box;border-radius:12px;padding:10px;font:inherit;line-height:1.7">${PAIRS.map(p=>p.join(' = ')).join('\n')}</textarea>
   <div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn" onclick="sSave()">💾 حفظ</button><button class="btn ghost" onclick="sFromLabs()">🔬 أضيفي أسئلة المختبر الافتراضي</button></div>`;return;}
  if(sMode==='tug'){renderTug();return;}
  if(sMode==='tiles'){
   E.innerHTML=sHead('🧩 بطاقات المفاجآت','الفريق صاحب الدور يختار بطاقة. «سؤال» يمنح ٢، «×٢» يضاعف نقاط سؤال، «سرقة» تأخذ نقطة من المتصدر إن أجبتم صح، «هدية» +٢ مباشرة، و«فقدان دور» يضيّع الدور.')+`
   <div style="margin-bottom:8px">الدور الآن: <b style="color:var(--teal)">${teams[sTurn].name}</b></div>
   <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${sTiles.map((t,i)=>`<button class="btn ${t.used?'ghost':''}" style="padding:18px 0;font-size:1.4rem" ${t.used||sCur?'disabled':''} onclick="sTile(${i})">${t.used?'✔':toAr(i+1)}</button>`).join('')}</div>
   <div id="sqa" style="margin-top:12px">${sCur?sQA():''}</div>`;return;}
  if(sMode==='race'){
   E.innerHTML=sHead('🏁 سباق السرعة','لكل فريق أزرار ملوّنة. اضغطي زر إجابة فريقك قبل انتهاء الوقت. الإجابة الصحيحة تمنح نقطة، والأسرع يزيد مكافأة (حتى +٢).')+`
   <div class="row" style="align-items:center"><div id="stime" style="font-size:2rem;font-weight:900;color:var(--teal);min-width:56px">${toAr(sRound?sT:0)}</div><div style="flex:1">${sQBox()}</div></div>
   <div style="display:grid;gap:8px;margin-top:10px">${teams.map((t,ti)=>`<div style="padding:8px;border-radius:12px;background:#f8fafc"><b>${t.name}</b><span id="sans${ti}" style="margin-right:8px;color:var(--muted)">${sAns[ti]!=null?'✔ أجاب':''}</span>
     <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:6px">${sCur.o.map((o,oi)=>`<button style="border:0;border-radius:10px;padding:10px;color:#fff;font:inherit;font-weight:700;background:${SCOL[oi]};opacity:${sAns[ti]!=null||sLock?.5:1}" ${sAns[ti]!=null||sLock?'disabled':''} onclick="sRaceAns(${ti},${oi})">${SSH[oi]} ${o}</button>`).join('')}</div></div>`).join('')}</div>
   <div id="sres" style="margin-top:10px">${sLock?sRaceRes():''}</div>
   ${sLock?'<button class="btn" style="margin-top:8px" onclick="sStartRace(true)">السؤال التالي ⏭</button>':''}`;return;}
  if(sMode==='chest'){
   E.innerHTML=sHead('🎁 صناديق الكنوز','اختاري الفريق ثم الإجابة. إن أصبتم تفتحون صندوقًا من ثلاثة، وفيه نقاط أو سرقة أو حظ سيئ.')+`
   <div class="row" style="align-items:center">${teamSelect('cteam')}<span style="color:var(--muted)">الفريق المجيب</span></div>
   <div style="margin-top:8px">${sQBox()}</div>
   <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:10px">${sCur.o.map((o,oi)=>`<button class="btn ghost" ${sLock?'disabled':''} onclick="sChestAns(${oi})">${o}</button>`).join('')}</div>
   <div id="sres" style="margin-top:10px">${sChest||''}</div>`;return;}
  if(sMode==='poll'){
   E.innerHTML=sHead('📇 تصويت الصف','اعرضي السؤال، واطلبي من الطالبات رفع يدٍ لكل خيار، وسجّلي <b>العدد فقط</b> بلا أسماء.')+`
   ${sQBox()}
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-top:10px">${sCur.o.map((o,oi)=>`<div style="padding:8px;border-radius:12px;border:2px solid ${SCOL[oi]}"><div style="font-weight:700">${SSH[oi]} ${o}</div><input type="number" min="0" value="0" id="pc${oi}" style="width:100%;box-sizing:border-box;margin-top:4px"></div>`).join('')}</div>
   <div class="row" style="margin-top:8px"><button class="btn" onclick="sPollShow()">📊 اعرضي النتيجة</button><button class="btn ghost" onclick="sCur=sNext();sPollOut='';renderExt()">سؤال آخر</button></div>
   <div id="sres" style="margin-top:10px">${sPollOut||''}</div>
   <div style="margin-top:8px;color:var(--muted)">إتقان الصف التراكمي: <b>${sPoll.tot?toAr(Math.round(sPoll.ok/sPoll.tot*100)):'٠'}٪</b> (${toAr(sPoll.n)} أسئلة)</div>`;return;}
  if(sMode==='match'){
   E.innerHTML=sHead('🎴 مطابقة الأزواج','اقلبي بطاقتين: إن كانتا مصطلحًا وتعريفه تبقيان مكشوفتين. أكملوا كل الأزواج بأقل محاولات.')+`
   <div class="row" style="align-items:center">${teamSelect('mteam')}<span>المحاولات: <b>${toAr(sMatch.moves)}</b></span><button class="btn ghost" onclick="sGo('match')">لعبة جديدة</button></div>
   <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px">${sMatch.cards.map((c,i)=>`<button class="btn ${c.done||c.up?'':'ghost'}" style="min-height:64px;${c.done?'background:#16a34a;color:#fff':''}" onclick="sFlip(${i})">${c.done||c.up?c.t:'❓'}</button>`).join('')}</div>
   <div id="sres" style="margin-top:10px">${sMatch.cards.every(c=>c.done)?'🎉 أكملتم الأزواج!':''}</div>`;return;}
}
function sSave(){
  const nb=$('sbank').value.split('\n').map(l=>l.split('|').map(s=>s.trim()).filter(Boolean)).filter(a=>a.length>=3).map(a=>({q:a[0],o:a.slice(1,5),a:0}));
  const np=$('spairs').value.split('\n').map(l=>l.split('=').map(s=>s.trim())).filter(a=>a.length>=2&&a[0]&&a[1]).map(a=>[a[0],a[1]]);
  if(nb.length<3||np.length<3){toast('يلزم ٣ أسئلة على الأقل و٣ أزواج');return;}
  BANK=nb;PAIRS=np;sQueue=[];toast('تم الحفظ');sMode='home';renderExt();
}
function sFromLabs(){
  let n=0;LABS.forEach(l=>(l.qs||[]).forEach(x=>{if(x[1].length>=3&&n<60){BANK.push({q:x[0],o:x[1].slice(),a:x[2]});n++;}}));
  sQueue=[];toast('أضيف '+toAr(n)+' سؤالًا من المختبر');sMode='home';renderExt();
}
/* بطاقات المفاجآت */
function sMakeTiles(){const T=['q','q','q','q','q','q','x2','x2','steal','gift','skip','q'];sTiles=shuf(T).map(t=>({t,used:false}));sTurn=0;sCur=null;sCurTile=-1;}
let sCurTile=-1;
function sTile(i){const t=sTiles[i];t.used=true;
  if(t.t==='gift'){addPts(sTurn,2);toast('🎁 هدية +٢ لـ '+teams[sTurn].name);sTurn=(sTurn+1)%teams.length;renderExt();return;}
  if(t.t==='skip'){toast('⏭ فقدان دور');sTurn=(sTurn+1)%teams.length;renderExt();return;}
  sCur=sNext();sCurTile=i;renderExt();}
function sQA(){const t=sTiles[sCurTile];const lab={q:'سؤال',x2:'×٢ مضاعفة',steal:'سرقة'}[t.t];
  return `<div style="font-weight:800;color:#d97706;margin-bottom:6px">بطاقة: ${lab}</div>${sQBox()}<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:10px">${sCur.o.map((o,oi)=>`<button class="btn ghost" onclick="sTileAns(${oi})">${o}</button>`).join('')}</div>`;}
function sTileAns(oi){const t=sTiles[sCurTile];const ok=oi===sCur.a;
  if(ok){let n=t.t==='x2'?4:2;addPts(sTurn,n);
    if(t.t==='steal'){const o=teams.map((x,i)=>i).filter(i=>i!==sTurn).sort((a,b)=>teams[b].pts-teams[a].pts)[0];if(teams[o].pts>0){addPts(o,-1);addPts(sTurn,1);toast('🕵️ سرقتم نقطة من '+teams[o].name);}}
    else toast('✅ صحيح +'+toAr(n));}
  else toast('❌ الإجابة: '+sCur.o[sCur.a]);
  sCur=null;sTurn=(sTurn+1)%teams.length;renderExt();}
/* سباق السرعة */
let sT=15,sAns=[];
function sStartRace(next){sClear();if(next)sCur=sNext();sRound++;sT=15;sAns=teams.map(()=>null);sLock=false;renderExt();
  sTimer=setInterval(()=>{sT--;const e=$('stime');if(e)e.textContent=toAr(Math.max(sT,0));if(sT<=0||!$('ext').classList.contains('on')){sRaceEnd();}},1000);}
function sRaceAns(ti,oi){sAns[ti]={oi,t:sT};if(sAns.every(a=>a))sRaceEnd();else{const e=$('sans'+ti);if(e)e.textContent='✔ أجاب';renderExt();}}
function sRaceEnd(){if(sLock)return;sClear();sLock=true;sRes=teams.map((t,i)=>{const a=sAns[i];if(!a||a.oi!==sCur.a)return 0;const n=1+Math.round(a.t/15*2);addPts(i,n);return n;});renderExt();}
let sRes=[];
function sRaceRes(){return `<div style="padding:10px;border-radius:12px;background:#f0f9ff">✅ الإجابة الصحيحة: <b>${sCur.o[sCur.a]}</b><br>${teams.map((t,i)=>t.name+': '+(sRes[i]?'+'+toAr(sRes[i]):(sAns[i]?'خطأ':'لم يجب'))).join(' · ')}</div>`;}
/* صناديق الكنوز */
let sChest='';
function sChestAns(oi){if(sLock)return;const ti=+$('cteam').value;
  if(oi!==sCur.a){sChest=`<div style="color:#b91c1c">❌ الإجابة الصحيحة: <b>${sCur.o[sCur.a]}</b></div><button class="btn" style="margin-top:8px" onclick="sChest='';sCur=sNext();sLock=false;renderExt()">سؤال آخر</button>`;sLock=true;renderExt();return;}
  sLock=true;sChestTeam=ti;sChest=`<div style="color:#047857;font-weight:700">✅ صحيح! اختاري صندوقًا:</div><div class="row" style="margin-top:8px">${[0,1,2].map(i=>`<button class="btn" style="font-size:2rem;padding:14px 22px" onclick="sOpen()">🎁</button>`).join('')}</div>`;renderExt();}
let sChestTeam=0;
function sOpen(){const R=[['+١ نقطة',1],['+٢ نقطتان',2],['+٣ نقاط',3],['🕵️ سرقة نقطة',-1],['😅 حظ سيئ',0]];const r=R[rnd(0,R.length-1)];const ti=sChestTeam;
  if(r[1]>0)addPts(ti,r[1]);
  else if(r[1]<0){const o=teams.map((x,i)=>i).filter(i=>i!==ti).sort((a,b)=>teams[b].pts-teams[a].pts)[0];if(teams[o].pts>0){addPts(o,-1);addPts(ti,1);}}
  sChest=`<div style="font-size:1.3rem;font-weight:800">${r[0]}</div><button class="btn" style="margin-top:8px" onclick="sChest='';sCur=sNext();sLock=false;renderExt()">سؤال آخر</button>`;renderExt();}
/* تصويت الصف */
let sPollOut='';
function sPollShow(){const c=sCur.o.map((_,i)=>Math.max(0,+$('pc'+i).value||0));const tot=c.reduce((a,b)=>a+b,0);if(!tot){toast('سجّلي الأعداد أولًا');return;}
  sPoll.tot+=tot;sPoll.ok+=c[sCur.a];sPoll.n++;const pc=Math.round(c[sCur.a]/tot*100);
  sPollOut=`<div style="padding:10px;border-radius:12px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.08)">${sCur.o.map((o,i)=>`<div style="margin:4px 0">${SSH[i]} ${o}${i===sCur.a?' ✅':''}<div style="height:14px;border-radius:7px;background:#e5e7eb;overflow:hidden"><div style="height:100%;width:${Math.round(c[i]/tot*100)}%;background:${SCOL[i]}"></div></div></div>`).join('')}
   <b>${toAr(pc)}٪ أجابوا صحيحًا.</b> ${pc>=70?'🌟 أتقن الصف الفكرة.':'🔁 تحتاج الفكرة إعادة شرح قبل المتابعة.'}</div>
   ${pc>=70?'<button class="btn" style="margin-top:8px" onclick="teams.forEach((t,i)=>addPts(i,1));toast(\'نقطة لكل الفرق\')">🎉 نقطة لكل الفرق</button>':''}`;renderExt();}
/* مطابقة */
function sMakeMatch(){const P=shuf(PAIRS).slice(0,6);sMatch={moves:0,open:[],cards:shuf(P.flatMap((p,i)=>[{t:p[0],k:i},{t:p[1],k:i}]).map(c=>({...c,up:false,done:false})))};}
function sFlip(i){const m=sMatch,c=m.cards[i];if(c.done||c.up||m.open.length>=2)return;c.up=true;m.open.push(i);
  if(m.open.length===2){m.moves++;const[a,b]=m.open.map(x=>m.cards[x]);
    if(a.k===b.k&&a.t!==b.t){a.done=b.done=true;a.up=b.up=false;m.open=[];renderExt();
      if(m.cards.every(c=>c.done)){const n=m.moves<=m.cards.length/2+2?3:2;addPts(+$('mteam').value,n);toast('🎉 +'+toAr(n));}}
    else{renderExt();setTimeout(()=>{a.up=b.up=false;m.open=[];renderExt();},900);}return;}
  renderExt();}


/* ===== تحدي الحقائق لكل المراحل: لعبة تكيفية (حقائق مترابطة) من الابتدائي إلى المتوسط ===== */
const AXST=[
 {k:1,ic:'🌱',n:'ابتدائي دنيا',d:'جمع وطرح حتى ٢٠ وعائلات الحقائق',c:'#16a34a'},
 {k:2,ic:'🌿',n:'ابتدائي عليا',d:'الضرب والقسمة وعائلاتهما',c:'#0e9f6e'},
 {k:3,ic:'🔷',n:'متوسط أول',d:'الأعداد الصحيحة والمعادلات',c:'#1f6fb5'},
 {k:4,ic:'🚀',n:'متوسط متقدم',d:'النسب والكسور والجذور',c:'#7c3aed'}
];
let axS=null,axBest={},axTimer=null;
const axF=n=>(n<0?'−':'')+toAr(Math.abs(n));
function axStop(){clearInterval(axTimer);axTimer=null;}
function axGen(st,d){
  const R=rnd,T=[];
  if(st===1){
    const mx=d===1?10:20,a=R(1,mx-1),b=R(1,mx-a),c=a+b;
    const fam=`${axF(a)} + ${axF(b)} = ${axF(c)} ، ${axF(b)} + ${axF(a)} = ${axF(c)} ، ${axF(c)} − ${axF(a)} = ${axF(b)} ، ${axF(c)} − ${axF(b)} = ${axF(a)}`;
    const t=R(0,d===1?1:3);
    if(t===0)return{q:`${axF(a)} + ${axF(b)} = ؟`,a:c,fam,h:'عدّي إلى الأمام من العدد الأكبر.'};
    if(t===1)return{q:`${axF(c)} − ${axF(a)} = ؟`,a:b,fam,h:'فكّري: ما العدد الذي إذا أُضيف إلى '+axF(a)+' أعطى '+axF(c)+'؟'};
    if(t===2)return{q:`${axF(a)} + ؟ = ${axF(c)}`,a:b,fam,h:'استخدمي عملية الطرح العكسية.'};
    return{q:`إذا كان ${axF(a)} + ${axF(b)} = ${axF(c)} فإن ${axF(c)} − ${axF(b)} = ؟`,a:a,fam,h:'الطرح عكس الجمع في نفس العائلة.'};
  }
  if(st===2){
    const mx=d===1?5:d===2?9:12,a=d===1?[2,5,10][R(0,2)]:R(2,mx),b=R(2,mx),c=a*b;
    const fam=`${axF(a)} × ${axF(b)} = ${axF(c)} ، ${axF(b)} × ${axF(a)} = ${axF(c)} ، ${axF(c)} ÷ ${axF(a)} = ${axF(b)} ، ${axF(c)} ÷ ${axF(b)} = ${axF(a)}`;
    const t=R(0,d===1?0:3);
    if(t===0)return{q:`${axF(a)} × ${axF(b)} = ؟`,a:c,fam,h:'اجمعي '+axF(a)+' عددًا من المرات: '+axF(b)+'.'};
    if(t===1)return{q:`${axF(c)} ÷ ${axF(a)} = ؟`,a:b,fam,h:'القسمة عكس الضرب.'};
    if(t===2)return{q:`${axF(a)} × ؟ = ${axF(c)}`,a:b,fam,h:'اقسمي '+axF(c)+' على '+axF(a)+'.'};
    return{q:`إذا كان ${axF(a)} × ${axF(b)} = ${axF(c)} فإن ${axF(c)} ÷ ${axF(b)} = ؟`,a:a,fam,h:'القسمة عكس الضرب في نفس العائلة.'};
  }
  if(st===3){
    if(d===1){const a=R(-9,9),b=R(-9,9),op=R(0,1);return{q:`${axF(a)} ${op?'−':'+'} (${axF(b)}) = ؟`,a:op?a-b:a+b,fam:'',h:'الطرح من سالب يعني إضافة عكسه، والعدد السالب يتجه يسار خط الأعداد.'};}
    if(d===2){const x=R(2,12),a=R(2,9);return{q:`س + ${axF(a)} = ${axF(x+a)} ، فكم س؟`,a:x,fam:'',h:'اطرحي '+axF(a)+' من الطرفين.'};}
    const x=R(2,9),a=R(2,6),b=R(1,9);return{q:`${axF(a)}س + ${axF(b)} = ${axF(a*x+b)} ، فكم س؟`,a:x,fam:'',h:'اطرحي '+axF(b)+' أولًا ثم اقسمي على '+axF(a)+'.'};
  }
  if(d===1){const n=[20,40,60,80,100,200][R(0,5)],pc=[10,25,50][R(0,2)];return{q:`${axF(pc)}٪ من ${axF(n)} = ؟`,a:n*pc/100,fam:'',h:'١٠٪ = العدد ÷ ١٠ ، ٢٥٪ = ربع العدد ، ٥٠٪ = نصف العدد.'};}
  if(d===2){const b=R(2,6),a=R(1,b-1),k=R(2,9),n=b*k;return{q:`${axF(a)}/${axF(b)} من ${axF(n)} = ؟`,a:a*k,fam:'',h:'اقسمي '+axF(n)+' على '+axF(b)+' ثم اضربي في '+axF(a)+'.'};}
  const r=R(3,15);return R(0,1)?{q:`√${axF(r*r)} = ؟`,a:r,fam:'',h:'ابحثي عن عدد إذا ضُرب في نفسه أعطى '+axF(r*r)+'.'}:{q:`${axF(r)}² = ؟`,a:r*r,fam:'',h:'اضربي العدد في نفسه.'};
}
function axOpts(a,st){const s=new Set([a]);const cand=[a+1,a-1,a+2,a-2,a+10,a-10,a*2,Math.round(a/2),-a];
  for(const c of shuf(cand)){if(s.size>=4)break;if(c===a||(st<3&&c<0))continue;s.add(c);}
  let k=3;while(s.size<4){s.add(a+k);k++;}return shuf([...s]);}
function renderAx(){
  const E=$('allx');
  if(!axS){
   E.innerHTML=`<h3 style="margin:0 0 6px;color:var(--deep)">🚀 تحدي الحقائق لكل المراحل</h3>
   <p style="margin:0 0 12px;color:var(--muted)">لعبة تكيفية: الصعوبة ترتفع مع النجاح وتنخفض مع التعثر. فيها عائلات الحقائق المترابطة (مثل ٧+٨=١٥ وما يرتبط بها)، ثلاث أرواح، سلسلة إجابات متتالية، وتلميح. اختاري المرحلة وفريقًا:</p>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">${AXST.map(s=>`<button onclick="axStart(${s.k})" style="text-align:right;border:0;border-radius:16px;padding:14px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.1);border-top:6px solid ${s.c};font:inherit;cursor:pointer"><div style="font-weight:800;color:${s.c};font-size:1.1rem">${s.ic} ${s.n}</div><div style="color:var(--muted);margin-top:4px">${s.d}</div><div style="margin-top:6px;font-size:.85rem">أفضل نتيجة: ${axBest[s.k]?toAr(axBest[s.k])+' ⭐':'—'}</div></button>`).join('')}</div>
   <div class="row" style="margin-top:12px;align-items:center">${teamSelect('axteam')}<span style="color:var(--muted)">الفريق الذي يلعب</span></div>`;return;}
  const g=axS;
  if(g.over){const acc=g.n?Math.round(g.ok/g.n*100):0,stars=g.lives>0&&acc>=90?3:acc>=70?2:acc>=40?1:0;
   if(!g.paid){g.paid=1;const pts=1+stars;addPts(g.team,pts);axBest[g.st]=Math.max(axBest[g.st]||0,stars);g.stars=stars;g.pts=pts;}
   E.innerHTML=`<div style="text-align:center;padding:20px"><div style="font-size:3rem">${'⭐'.repeat(g.stars)||'💪'}</div><h3 style="color:var(--deep)">${g.lives>0?'أنهيتم الجولة!':'انتهت الأرواح'}</h3>
   <p style="line-height:2">الإجابات الصحيحة: <b>${toAr(g.ok)}</b> من <b>${toAr(g.n)}</b> (${toAr(acc)}٪)<br>أطول سلسلة: <b>${toAr(g.maxS)}</b> · أعلى مستوى: <b>${toAr(g.maxD)}</b><br>🎁 +${toAr(g.pts)} لـ ${teams[g.team].name}</p>
   <div class="row" style="justify-content:center"><button class="btn" onclick="axStart(${g.st})">🔁 جولة جديدة</button><button class="btn ghost" onclick="axStop();axS=null;renderAx()">المراحل</button></div></div>`;return;}
  const st=AXST[g.st-1],q=g.cur;
  E.innerHTML=`<div class="row" style="justify-content:space-between;align-items:center"><b style="color:${st.c}">${st.ic} ${st.n} · المستوى ${toAr(g.d)}/٣</b><span style="font-size:1.3rem">${'❤️'.repeat(g.lives)}${'🖤'.repeat(3-g.lives)}</span><span>🔥 ${toAr(g.s)}</span></div>
   <div style="height:8px;border-radius:4px;background:#e5e7eb;margin:8px 0;overflow:hidden"><div style="height:100%;width:${g.n/10*100}%;background:${st.c}"></div></div>
   <div style="height:6px;border-radius:3px;background:#fee2e2;overflow:hidden"><div id="axbar" style="height:100%;width:${g.t/g.tmax*100}%;background:#ef4444;transition:width 1s linear"></div></div>
   <div style="margin:12px 0;padding:22px;border-radius:18px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.1);font-size:1.8rem;font-weight:800;color:var(--deep);text-align:center;direction:rtl">${q.q}</div>
   <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">${g.o.map((o,i)=>`<button style="border:0;border-radius:14px;padding:16px;color:#fff;font:inherit;font-size:1.4rem;font-weight:800;background:${g.res==null?SCOL[i]:(o===q.a?'#16a34a':(o===g.pick?'#6b7280':'#cbd5e1'))}" ${g.res!=null?'disabled':''} onclick="axAns(${o})">${SSH[i]} ${axF(o)}</button>`).join('')}</div>
   ${g.res!=null?`<div style="margin-top:12px;padding:12px;border-radius:14px;background:${g.res?'#f0fdf4':'#fef2f2'};line-height:1.9"><b>${g.res?'✅ أحسنتم!':'❌ الإجابة الصحيحة: '+axF(q.a)}</b>${q.fam?`<br>🧩 عائلة الحقائق: ${q.fam}`:''}</div><button class="btn" style="margin-top:8px" onclick="axNext()">التالي ⏭</button>`
   :`<div class="row" style="margin-top:10px"><button class="btn ghost" onclick="axHint()">💡 تلميح</button></div><div id="axh" style="margin-top:6px;color:#b45309">${g.hint?q.h:''}</div>`}`;
}
function axStart(st){axStop();const team=$('axteam')?+$('axteam').value:(axS?axS.team:0);axS={st,team,d:1,lives:3,s:0,maxS:0,maxD:1,ok:0,n:0,w:0,res:null,pick:null,hint:false,over:false,tmax:20};axQ();}
function axQ(){const g=axS;g.cur=axGen(g.st,g.d);g.o=axOpts(g.cur.a,g.st);g.res=null;g.pick=null;g.hint=false;g.t=g.tmax;axStop();renderAx();
  axTimer=setInterval(()=>{if(!axS||g.res!=null||!$('allx').classList.contains('on')){return;}g.t--;const b=$('axbar');if(b)b.style.width=g.t/g.tmax*100+'%';if(g.t<=0)axAns(null);},1000);}
function axHint(){axS.hint=true;const e=$('axh');if(e)e.textContent=axS.cur.h;}
function axAns(o){const g=axS;if(g.res!=null)return;axStop();g.n++;g.pick=o;const ok=o===g.cur.a;g.res=ok;
  if(ok){g.ok++;g.s++;g.w=0;g.maxS=Math.max(g.maxS,g.s);if(g.s%3===0&&g.d<3){g.d++;g.maxD=Math.max(g.maxD,g.d);toast('⬆ ارتفع المستوى');}}
  else{g.lives--;g.s=0;g.w++;if(g.w>=2&&g.d>1){g.d--;g.w=0;}}
  renderAx();}
function axNext(){const g=axS;if(g.lives<=0||g.n>=10){g.over=true;renderAx();return;}axQ();}

/* ===== شد الحبل ===== */
let tg=null;
function renderTug(){
  const E=$('ext');
  if(!tg){
   E.innerHTML=sHead('🪢 شد الحبل','اختاري فريقين. يظهر السؤال نفسه للفريقين، والإجابة الصحيحة تشدّ الحبل نحو فريقها (والأسرع يشدّ خطوتين)، والخطأ يمنح الخصم خطوة. أول من يوصل العلم إلى جهته (٥ خطوات) يفوز.')+`
   <div class="row" style="align-items:center;flex-wrap:wrap"><span>🔴 الفريق الأيمن:</span><select id="tga">${teams.map((t,i)=>`<option value="${i}" ${i===0?'selected':''}>${t.name}</option>`).join('')}</select>
   <span>🔵 الفريق الأيسر:</span><select id="tgb">${teams.map((t,i)=>`<option value="${i}" ${i===1?'selected':''}>${t.name}</option>`).join('')}</select>
   <button class="btn" onclick="tgStart()">ابدئي المنافسة</button></div>`;return;}
  const x=50+tg.pos*9;
  const rope=`<div style="direction:ltr;position:relative;height:90px;margin:10px 0;border-radius:16px;background:linear-gradient(90deg,#dbeafe 0 50%,#fee2e2 50%);overflow:hidden">
    <div style="position:absolute;left:4%;top:8px;font-weight:800;color:#1d4ed8">🔵 ${teams[tg.b].name}</div><div style="position:absolute;right:4%;top:8px;font-weight:800;color:#dc2626">${teams[tg.a].name} 🔴</div>
    <div style="position:absolute;left:5%;right:5%;top:52px;height:8px;border-radius:4px;background:repeating-linear-gradient(90deg,#92400e 0 10px,#b45309 10px 20px)"></div>
    <div style="position:absolute;left:50%;top:20px;bottom:10px;width:0;border-left:2px dashed #94a3b8"></div>
    <div style="position:absolute;left:${x}%;top:26px;transform:translateX(-50%);font-size:2.2rem;transition:left .6s">🚩</div>
    <div style="position:absolute;left:14%;top:0;bottom:0;width:0;border-left:3px solid #1d4ed8"></div><div style="position:absolute;left:86%;top:0;bottom:0;width:0;border-left:3px solid #dc2626"></div></div>`;
  if(tg.over){const w=tg.pos>0?tg.a:tg.b,l=tg.pos>0?tg.b:tg.a;
   if(!tg.paid){tg.paid=1;addPts(w,3);addPts(l,1);}
   E.innerHTML=sHead('🪢 شد الحبل','')+rope+`<div style="text-align:center;padding:12px"><div style="font-size:2.4rem">🏆</div><h3 style="color:var(--deep)">فاز ${teams[w].name}!</h3><p>+٣ للفائز و+١ لـ ${teams[l].name} على الروح الرياضية.</p><button class="btn" onclick="tg=null;renderExt()">منافسة جديدة</button></div>`;return;}
  const q=tg.cur;
  E.innerHTML=sHead('🪢 شد الحبل','أول فريق يضغط إجابة يحسم السؤال.')+rope+`
   <div class="row" style="align-items:center"><div style="font-size:1.8rem;font-weight:900;color:var(--teal);min-width:50px">${toAr(Math.max(tg.t,0))}</div><div style="flex:1">${sQBoxOf(q)}</div></div>
   ${[tg.a,tg.b].map((ti,si)=>`<div style="margin-top:8px;padding:8px;border-radius:12px;background:${si?'#eff6ff':'#fef2f2'}"><b>${si?'🔵':'🔴'} ${teams[ti].name}</b>
     <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:6px">${q.o.map((o,oi)=>`<button style="border:0;border-radius:10px;padding:10px;color:#fff;font:inherit;font-weight:700;background:${SCOL[oi]};opacity:${tg.res?.5:1}" ${tg.res?'disabled':''} onclick="tgAns(${si},${oi})">${SSH[oi]} ${o}</button>`).join('')}</div></div>`).join('')}
   ${tg.res?`<div style="margin-top:10px;padding:10px;border-radius:12px;background:#f0f9ff">${tg.res}</div><button class="btn" style="margin-top:8px" onclick="tgNext()">السؤال التالي ⏭</button>`:''}`;
}
