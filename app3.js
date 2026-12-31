function renderLabQs(){
  const c=LABS[simCur];labDone[c.k]=labDone[c.k]||{};
  $('labqs').innerHTML=c.qs.map((q,i)=>{const st=labDone[c.k][i];
    return `<div style="margin:8px 0;padding:12px;border-radius:16px;background:#fff;box-shadow:0 4px 12px rgba(20,48,92,.08)"><div style="font-weight:700">${toAr(i+1)}) ${q[0]}</div>
    <div class="row" style="margin-top:6px;flex-wrap:wrap">${q[1].map((o,j)=>`<button class="btn ${st&&st.sel===j?(j===q[2]?'amber':'ghost'):'ghost'}" style="${st&&j===q[2]&&st.done?'outline:3px solid #4caf6a':''}" onclick="labAns(${i},${j})">${o}</button>`).join('')}</div>
    ${st&&st.done?`<div style="margin-top:6px;color:#1d7a3b;font-weight:700">✅ ${q[3]}</div>`:st?'<div style="margin-top:6px;color:#b3261e;font-weight:700">❌ حاولي مرة أخرى ولاحظي المحاكاة.</div>':''}</div>`;}).join('');
}
function labAns(i,j){
  const c=LABS[simCur],q=c.qs[i];labDone[c.k]=labDone[c.k]||{};const st=labDone[c.k][i]||{tries:0};
  if(st.done)return;st.tries++;st.sel=j;
  if(j===q[2]){st.done=true;if(st.tries===1){addPts(+$('smteam').value,1);toast('✅ صحيح! +1 للفريق');}else toast('✅ صحيح بعد المحاولة');}
  else toast('❌ ليست الإجابة، جرّبي المحاكاة');
  labDone[c.k][i]=st;renderLabQs();
}
function simUI(sliders){return `<canvas id="simcv" width="640" height="300" style="width:100%;border-radius:14px;background:linear-gradient(#eaf5ff,#fff)"></canvas>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:8px">${sliders.map(x=>`<label style="font-weight:700">${x[1]}: <span id="${x[0]}v"></span><input type="range" id="${x[0]}" min="${x[2]}" max="${x[3]}" step="${x[4]}" value="${x[5]}"></label>`).join('')}</div>
  <div id="simout" style="margin-top:8px;font-weight:700;color:var(--deep)"></div>`;}
function simLive(id,fn){const e=$(id);const u=()=>{$(id+'v').textContent=e.value;fn();};e.addEventListener('input',u);$(id+'v').textContent=e.value;}
function simAlive(cv){return cv.isConnected&&cv.offsetParent!==null;}
function simLoop(draw){const cv=$('simcv');const f=t=>{if(!simAlive(cv))return;draw(t);simRaf=requestAnimationFrame(f);};simRaf=requestAnimationFrame(f);}
/* 1) المقذوف */
function simProj(){
  $('simbox').innerHTML=simUI([['pa','الزاوية (°)',5,85,1,45],['pv','السرعة (م/ث)',5,30,1,20]])+'<div style="margin-top:8px"><button class="btn amber" id="pfire">🚀 أطلقي</button> <button class="btn ghost" id="pclr">مسح المسارات</button></div>';
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const g=9.8;let shots=[],cur=null;
  const W=640,H=300,sc=W/70;
  function calc(){const a=+$('pa').value*Math.PI/180,v=+$('pv').value;const T=2*v*Math.sin(a)/g;return{T,R:v*v*Math.sin(2*a)/g,Hm:Math.pow(v*Math.sin(a),2)/(2*g),a,v};}
  function out(){const r=calc();$('simout').innerHTML=`المدى: ${r.R.toFixed(1)} م · أقصى ارتفاع: ${r.Hm.toFixed(1)} م · زمن الطيران: ${r.T.toFixed(1)} ث`;}
  simLive('pa',out);simLive('pv',out);out();
  $('pfire').onclick=()=>{const r=calc();cur={r,t0:performance.now(),pts:[]};};
  $('pclr').onclick=()=>{shots=[];};
  function draw(now){
    if(!simAlive(cv))return;
    x.clearRect(0,0,W,H);x.fillStyle='#bfe3a0';x.fillRect(0,H-30,W,30);
    x.strokeStyle='#cde';x.lineWidth=1;x.fillStyle='#678';x.font='11px sans-serif';
    for(let m=0;m<=70;m+=10){x.beginPath();x.moveTo(m*sc,0);x.lineTo(m*sc,H-30);x.stroke();x.fillText(m+' م',m*sc+2,H-34);}
    const col=['#1f6fb5','#e67e22','#7cc242','#c0392b'];
    shots.forEach((s,i)=>{x.strokeStyle=col[i%4];x.lineWidth=2;x.beginPath();s.pts.forEach((p,k)=>k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();});
    if(cur){const t=Math.min((now-cur.t0)/1000*1.5,cur.r.T);const px=cur.r.v*Math.cos(cur.r.a)*t,py=cur.r.v*Math.sin(cur.r.a)*t-g*t*t/2;
      cur.pts.push([px*sc,H-30-py*sc]);
      x.strokeStyle='#1f6fb5';x.lineWidth=2;x.beginPath();cur.pts.forEach((p,k)=>k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();
      x.font='22px sans-serif';x.fillText('⚽',px*sc-10,H-30-py*sc+8);
      if(t>=cur.r.T){shots.push(cur);if(shots.length>4)shots.shift();cur=null;}}
    x.fillStyle='#456';x.font='24px sans-serif';x.fillText('🎯',2,H-8);
    simRaf=requestAnimationFrame(draw);
  }
  simRaf=requestAnimationFrame(draw);
}
/* 2) السيارة */
function simCar(){
  $('simbox').innerHTML=simUI([['cv_','السرعة (م/ث)',-5,10,1,4],['cx','الموضع الابتدائي (م)',0,30,1,0]])+'<div style="margin-top:8px"><button class="btn amber" id="crun">▶ ابدئي</button></div>';
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;let t0=0,run=false,tr=[];
  function out(){const v=+$('cv_').value,p=+$('cx').value;$('simout').innerHTML=`الموضع = ${p} + ${v} × الزمن  ·  ${v>0?'تتحرك إلى الأمام':v<0?'تتحرك للخلف':'ساكنة'}`;}
  simLive('cv_',out);simLive('cx',out);out();
  $('crun').onclick=()=>{t0=performance.now();run=true;tr=[];};
  function draw(now){
    if(!simAlive(cv))return;
    x.clearRect(0,0,W,H);const v=+$('cv_').value,p0=+$('cx').value;
    const t=run?Math.min((now-t0)/1000,10):0;const pos=p0+v*t;
    // الطريق
    x.fillStyle='#9aa7b4';x.fillRect(0,70,W,36);x.strokeStyle='#fff';x.setLineDash([12,10]);x.beginPath();x.moveTo(0,88);x.lineTo(W,88);x.stroke();x.setLineDash([]);
    const mx=m=>20+(m+20)/90*600; x.font='28px sans-serif';x.fillText(v>=0?'🚗':'🚙',Math.max(5,Math.min(W-35,mx(pos)-14)),96);
    x.fillStyle='#456';x.font='11px sans-serif';for(let m=-20;m<=70;m+=10)x.fillText(m,mx(m)-6,122);
    // الرسم
    const gx=40,gy=140,gw=570,gh=140;x.strokeStyle='#789';x.lineWidth=1.5;x.strokeRect(gx,gy,gw,gh);
    x.fillStyle='#456';x.fillText('الموضع',2,gy+10);x.fillText('الزمن (ث) ←',gx+gw-80,gy+gh+12);
    const gp=p=>gy+gh-(p+20)/90*gh, gt=s=>gx+s/10*gw;
    x.strokeStyle='#e3ebf4';for(let s=0;s<=10;s+=2){x.beginPath();x.moveTo(gt(s),gy);x.lineTo(gt(s),gy+gh);x.stroke();}
    x.strokeStyle='#cfe0f3';x.setLineDash([5,5]);x.beginPath();x.moveTo(gx,gp(p0));x.lineTo(gx+gw,gp(p0));x.stroke();x.setLineDash([]);
    if(run){tr.push([gt(t),gp(pos)]);x.strokeStyle='#e67e22';x.lineWidth=3;x.beginPath();tr.forEach((q,k)=>k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();}
    else{x.strokeStyle='#bcd';x.lineWidth=2;x.beginPath();x.moveTo(gt(0),gp(p0));x.lineTo(gt(10),gp(p0+v*10));x.stroke();}
    simRaf=requestAnimationFrame(draw);
  }
  simRaf=requestAnimationFrame(draw);
}
/* 3) الموجة */
function simWave(){
  $('simbox').innerHTML=simUI([['wa','السعة',10,70,1,40],['wf','التردد (هرتز)',1,6,1,2]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300,v=4;
  function out(){const f=+$('wf').value;$('simout').innerHTML=`الزمن الدوري = ${(1/f).toFixed(2)} ث · طول الموجة = ${(v/f).toFixed(2)} م (سرعة الموجة ثابتة ${v} م/ث)`;}
  simLive('wa',out);simLive('wf',out);out();
  function draw(now){
    if(!simAlive(cv))return;
    x.clearRect(0,0,W,H);const A=+$('wa').value,f=+$('wf').value,lam=v/f,t=now/1000,k=2*Math.PI/lam,sc=70;
    x.strokeStyle='#cfe0f3';x.beginPath();x.moveTo(0,H/2);x.lineTo(W,H/2);x.stroke();
    x.strokeStyle='#1f6fb5';x.lineWidth=3;x.beginPath();
    for(let px=0;px<=W;px+=3){const m=px/sc;const y=H/2-A*Math.sin(k*m-2*Math.PI*f*t*0.25);px?x.lineTo(px,y):x.moveTo(px,y);}x.stroke();
    // بيان طول الموجة
    x.strokeStyle='#e67e22';x.lineWidth=2;const L=lam*sc;if(L<W-60){x.beginPath();x.moveTo(30,H-30);x.lineTo(30+L,H-30);x.stroke();x.fillStyle='#e67e22';x.font='13px sans-serif';x.fillText('طول الموجة',30+L/2-30,H-38);}
    simRaf=requestAnimationFrame(draw);
  }
  simRaf=requestAnimationFrame(draw);
}

/* 4) الدائرة الكهربائية */
function simCirc(){
  $('simbox').innerHTML=simUI([['cvv','الجهد (فولت)',1,12,1,6],['crr','المقاومة (أوم)',1,20,1,6]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;
  function out(){const V=+$('cvv').value,R=+$('crr').value;$('simout').innerHTML=`التيار = الجهد ÷ المقاومة = ${V} ÷ ${R} = ${(V/R).toFixed(2)} أمبير`;}
  simLive('cvv',out);simLive('crr',out);out();
  simLoop(now=>{const V=+$('cvv').value,R=+$('crr').value,I=V/R;x.clearRect(0,0,W,H);
    x.strokeStyle='#345';x.lineWidth=4;x.strokeRect(120,60,400,180);
    x.fillStyle='#fff';x.fillRect(100,120,40,60);x.strokeStyle='#345';x.lineWidth=3;x.beginPath();x.moveTo(104,135);x.lineTo(136,135);x.moveTo(112,150);x.lineTo(128,150);x.moveTo(104,165);x.lineTo(136,165);x.stroke();
    x.fillStyle='#345';x.font='13px sans-serif';x.fillText(V+' V',60,155);
    // المقاومة
    x.fillStyle='#fff';x.fillRect(260,50,120,20);x.beginPath();x.moveTo(260,60);for(let i=0;i<8;i++)x.lineTo(260+15*i+7,60+(i%2?-12:12));x.lineTo(380,60);x.stroke();x.fillText(R+' Ω',300,40);
    // المصباح
    const br=Math.min(1,I/4);x.fillStyle=`rgba(255,${200+Math.floor(55*br)},60,${.15+.85*br})`;x.beginPath();x.arc(320,240,34+br*14,0,7);x.fill();x.strokeStyle='#345';x.beginPath();x.arc(320,240,26,0,7);x.stroke();x.font='24px sans-serif';x.fillText('💡',308,248);
    // حركة الشحنات
    x.fillStyle='#e67e22';const n=12;for(let i=0;i<n;i++){const t=((now/1000*I*0.25+i/n)%1);const per=2*(400+180);let d=t*per,px,py;
      if(d<400){px=120+d;py=60}else if(d<580){px=520;py=60+(d-400)}else if(d<980){px=520-(d-580);py=240}else{px=120;py=240-(d-980)}
      x.beginPath();x.arc(px,py,4,0,7);x.fill();}
  });
}
/* 5) بناء الذرة */
function simAtom(){
  $('simbox').innerHTML=simUI([['ap','البروتونات',1,10,1,6],['an','النيوترونات',0,12,1,6],['ae','الإلكترونات',0,10,1,6]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;
  const EL=['','الهيدروجين H','الهيليوم He','الليثيوم Li','البيريليوم Be','البورون B','الكربون C','النيتروجين N','الأكسجين O','الفلور F','النيون Ne'];
  function out(){const p=+$('ap').value,n=+$('an').value,e=+$('ae').value,ch=p-e;$('simout').innerHTML=`العنصر: <b>${EL[p]}</b> · العدد الذري ${p} · الكتلة العددية ${p+n} · الشحنة: ${ch===0?'متعادلة':ch>0?'+'+ch+' (أيون موجب)':ch+' (أيون سالب)'}`;}
  ['ap','an','ae'].forEach(id=>simLive(id,out));out();
  simLoop(now=>{const p=+$('ap').value,n=+$('an').value,e=+$('ae').value;x.clearRect(0,0,W,H);const cx=W/2,cy=H/2;
    [[55,2],[100,8]].forEach(r=>{x.strokeStyle='#cfe0f3';x.lineWidth=2;x.beginPath();x.arc(cx,cy,r[0],0,7);x.stroke();});
    const tot=p+n;for(let i=0;i<tot;i++){const a=i*2.4,rr=4+Math.sqrt(i)*5.2;x.fillStyle=i<p?'#e74c3c':'#95a5a6';x.beginPath();x.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,6,0,7);x.fill();}
    x.fillStyle='#1f6fb5';let k=0;[[55,2,1],[100,8,.6]].forEach(r=>{for(let i=0;i<r[1]&&k<e;i++,k++){const a=now/1000*r[2]+i*2*Math.PI/r[1];x.beginPath();x.arc(cx+Math.cos(a)*r[0],cy+Math.sin(a)*r[0],6,0,7);x.fill();}});
    x.font='13px sans-serif';x.fillStyle='#e74c3c';x.fillText('● بروتون +',10,20);x.fillStyle='#95a5a6';x.fillText('● نيوترون',10,38);x.fillStyle='#1f6fb5';x.fillText('● إلكترون −',10,56);});
}
/* 6) حالات المادة */
function simStates(){
  $('simbox').innerHTML=simUI([['st','درجة حرارة الماء (°م)',-20,130,1,-10]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;
  const N=48,P=[];for(let i=0;i<N;i++){const c=i%8,r=Math.floor(i/8);P.push({lx:220+c*30,ly:150+r*28,x:220+c*30,y:150+r*28,vx:Math.random()*2-1,vy:Math.random()*2-1});}
  function stt(T){return T<=0?'صلب (جليد)':T<100?'سائل (ماء)':'غاز (بخار)';}
  function out(){$('simout').innerHTML=`الحالة: <b>${stt(+$('st').value)}</b> · ينصهر عند 0°م ويغلي عند 100°م`;}
  simLive('st',out);out();
  simLoop(()=>{const T=+$('st').value;x.clearRect(0,0,W,H);x.strokeStyle='#789';x.lineWidth=3;x.strokeRect(140,20,360,260);
    const sp=Math.max(.2,(T+30)/40);
    P.forEach(q=>{
      if(T<=0){q.x=q.lx+(Math.random()-.5)*2*(1+T/40+0.5);q.y=q.ly+(Math.random()-.5)*2*(1+T/40+.5);}
      else{const k=T<100?1.4:3.2;q.x+=q.vx*sp*k;q.y+=q.vy*sp*k;const top=T<100?120:24,bot=276,l=144,r=496;
        if(q.x<l||q.x>r)q.vx*=-1;if(q.y<top||q.y>bot)q.vy*=-1;q.x=Math.max(l,Math.min(r,q.x));q.y=Math.max(top,Math.min(bot,q.y));
        if(Math.random()<.02){q.vx=Math.random()*2-1;q.vy=Math.random()*2-1;}}
      x.fillStyle=T<=0?'#7ec8e3':T<100?'#1f6fb5':'#e67e22';x.beginPath();x.arc(q.x,q.y,7,0,7);x.fill();});
    x.fillStyle='#345';x.font='14px sans-serif';x.fillText(stt(T)+' — '+T+'°م',10,30);
  });
}
/* 7) الأحماض والقواعد */
function simPH(){
  $('simbox').innerHTML=simUI([['ph','قيمة pH',0,14,.5,7]])+`<div class="row" style="margin-top:8px;flex-wrap:wrap">${[['🍋 الليمون',2],['🥗 الخل',3],['☕ القهوة',5],['💧 الماء',7],['🥄 بيكربونات الصودا',8.5],['🧼 الصابون',10],['🧴 منظف الأرضيات',12]].map(a=>`<button class="btn ghost" style="font-size:13px" onclick="$('ph').value=${a[1]};$('ph').dispatchEvent(new Event('input'))">${a[0]}</button>`).join('')}</div>`;
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;
  const col=v=>v<=2?'#e53935':v<=4?'#fb8c00':v<=6?'#fdd835':v<=7.5?'#7cc242':v<=9?'#26a69a':v<=11?'#1e88e5':'#7e57c2';
  function out(){const v=+$('ph').value;$('simout').innerHTML=`pH = ${v} · المحلول <b>${v<7?'حمضي':v>7?'قاعدي':'متعادل'}</b>`;}
  simLive('ph',out);out();
  simLoop(()=>{const v=+$('ph').value;x.clearRect(0,0,W,H);
    // أنبوب
    x.fillStyle=col(v);x.beginPath();x.moveTo(90,110);x.lineTo(190,110);x.lineTo(190,230);x.arc(140,230,50,0,Math.PI);x.lineTo(90,110);x.fill();
    x.strokeStyle='#345';x.lineWidth=4;x.beginPath();x.moveTo(90,60);x.lineTo(90,230);x.arc(140,230,50,Math.PI,0,true);x.lineTo(190,60);x.stroke();
    // المقياس
    for(let i=0;i<=14;i++){x.fillStyle=col(i);x.fillRect(240+i*26,90,26,40);x.fillStyle='#345';x.font='12px sans-serif';x.fillText(i,248+i*26,148);}
    x.fillStyle='#345';x.font='13px sans-serif';x.fillText('حمض ←',240,75);x.fillText('→ قاعدة',560,75);
    const mx=240+v*26+13;x.fillStyle='#000';x.beginPath();x.moveTo(mx,160);x.lineTo(mx-9,180);x.lineTo(mx+9,180);x.fill();x.font='16px sans-serif';x.fillText('pH '+v,mx-20,200);
  });
}
/* 8) التمثيل الضوئي */
function simPhoto(){
  $('simbox').innerHTML=simUI([['pl','شدة الضوء',0,10,1,6],['pc','ثاني أكسيد الكربون',0,10,1,6]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;let B=[],acc=0,last=0,cnt=0;
  function out(){const r=Math.min(+$('pl').value,+$('pc').value);$('simout').innerHTML=`معدل إنتاج الأكسجين: <b>${r}</b> من ١٠ · العامل المحدِّد: <b>${+$('pl').value===+$('pc').value?'متساويان':(+$('pl').value<+$('pc').value?'الضوء':'ثاني أكسيد الكربون')}</b>`;}
  simLive('pl',out);simLive('pc',out);out();
  simLoop(now=>{const L=+$('pl').value,C=+$('pc').value,r=Math.min(L,C);const dt=Math.min(.05,(now-last)/1000||0);last=now;x.clearRect(0,0,W,H);
    x.fillStyle='rgba(255,214,64,'+(.2+L/12)+')';x.beginPath();x.arc(70,60,18+L*3,0,7);x.fill();x.font='30px sans-serif';x.fillText('☀️',54,72);
    x.fillStyle='#cfeaff';x.fillRect(220,90,200,190);x.strokeStyle='#789';x.lineWidth=3;x.strokeRect(220,90,200,190);
    x.font='64px sans-serif';x.fillText('🌿',290,270);
    x.fillStyle='#345';x.font='12px sans-serif';x.fillText('CO₂ '+'▪'.repeat(C),450,120);
    acc+=dt*r*1.2;while(acc>=1){acc--;B.push({x:300+Math.random()*60,y:250});cnt++;}
    B.forEach(b=>{b.y-=1.6;b.x+=Math.sin(b.y/12)*.5;});B=B.filter(b=>b.y>95);
    x.strokeStyle='#4aa3df';x.lineWidth=1.5;B.forEach(b=>{x.beginPath();x.arc(b.x,b.y,5,0,7);x.stroke();});
    x.fillStyle='#345';x.font='14px sans-serif';x.fillText('فقاعات O₂ المتكوّنة: '+cnt,440,270);
  });
}
/* 9) الأسموزية */
function simOsm(){
  $('simbox').innerHTML=simUI([['oc','تركيز المحلول الخارجي',0,10,1,0]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;let r=60;
  function out(){const o=+$('oc').value;$('simout').innerHTML=`داخل الخلية تركيز 5 · الخارج ${o} → المحلول ${o<5?'<b>منخفض التركيز</b>: يدخل الماء وتنتفخ الخلية':o>5?'<b>مرتفع التركيز</b>: يخرج الماء وتنكمش الخلية':'<b>متساوي التركيز</b>: لا تغير'}`;}
  simLive('oc',out);out();
  simLoop(now=>{const o=+$('oc').value;const tgt=o<5?60+(5-o)*7:o>5?60-(o-5)*5:60;r+=(tgt-r)*.04;x.clearRect(0,0,W,H);
    x.fillStyle=`rgba(31,111,181,${.08+o*.05})`;x.fillRect(0,0,W,H);
    for(let i=0;i<o*4;i++){x.fillStyle='#c0392b';x.beginPath();x.arc((i*97)%W,(i*53+now/40)%H,3,0,7);x.fill();}
    x.fillStyle='#ffe0b2';x.strokeStyle='#e67e22';x.lineWidth=4;x.beginPath();x.arc(320,150,r,0,7);x.fill();x.stroke();
    x.fillStyle='#8e44ad';x.beginPath();x.arc(320,150,r*.22,0,7);x.fill();
    for(let i=0;i<5;i++){x.fillStyle='#c0392b';x.beginPath();x.arc(320+Math.cos(i*1.3)*r*.55,150+Math.sin(i*1.3)*r*.55,3,0,7);x.fill();}
    if(o!==5){x.fillStyle='#1565c0';x.font='28px sans-serif';const d=o<5?1:-1;for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;const rr=r+30+(now/60+k*10)%25*(-d);x.fillText('💧',320+Math.cos(a)*rr-10,150+Math.sin(a)*rr+10);}}
    x.fillStyle='#345';x.font='14px sans-serif';x.fillText('الخلية الحيوانية',20,24);
  });
}
/* 10) الخلية النباتية */
const ORG=[['الجدار الخلوي','يدعم الخلية النباتية ويحميها','#7cb342'],['الغشاء الخلوي','يتحكم فيما يدخل الخلية ويخرج منها','#fb8c00'],['النواة','تتحكم في أنشطة الخلية وتحمل المادة الوراثية','#8e44ad'],['الفجوة العصارية','تخزن الماء والمواد','#4aa3df'],['البلاستيدات الخضراء','يحدث فيها التمثيل الضوئي','#2e7d32'],['الميتوكوندريا','تنتج الطاقة للخلية','#e53935']];
let orgSel=2;
function simCell(){
  $('simbox').innerHTML=`<canvas id="simcv" width="640" height="300" style="width:100%;border-radius:14px;background:#f4fbf0"></canvas><div class="row" style="margin-top:8px;flex-wrap:wrap">${ORG.map((o,i)=>`<button class="btn ghost" onclick="orgSel=${i};simCell()" style="${i===orgSel?'outline:3px solid '+o[2]:''}">${o[0]}</button>`).join('')}</div><div id="simout" style="margin-top:8px;font-weight:700;color:var(--deep)">${ORG[orgSel][0]}: ${ORG[orgSel][1]}</div>`;
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';
  const hl=i=>i===orgSel?5:2;
  x.lineWidth=hl(0);x.strokeStyle=ORG[0][2];x.fillStyle='#e8f5e9';x.fillRect(110,20,420,260);x.strokeRect(110,20,420,260);
  x.lineWidth=hl(1);x.strokeStyle=ORG[1][2];x.strokeRect(122,32,396,236);
  x.fillStyle='#e3f2fd';x.strokeStyle=ORG[3][2];x.lineWidth=hl(3);x.beginPath();x.ellipse(400,150,85,100,0,0,7);x.fill();x.stroke();
  x.fillStyle='#ede7f6';x.strokeStyle=ORG[2][2];x.lineWidth=hl(2);x.beginPath();x.arc(210,120,38,0,7);x.fill();x.stroke();x.fillStyle=ORG[2][2];x.beginPath();x.arc(210,120,10,0,7);x.fill();
  [[190,215],[260,60],[300,230]].forEach(p=>{x.fillStyle='#a5d6a7';x.strokeStyle=ORG[4][2];x.lineWidth=hl(4);x.beginPath();x.ellipse(p[0],p[1],26,14,.4,0,7);x.fill();x.stroke();});
  [[150,70],[270,160]].forEach(p=>{x.fillStyle='#ffcdd2';x.strokeStyle=ORG[5][2];x.lineWidth=hl(5);x.beginPath();x.ellipse(p[0],p[1],17,9,-.4,0,7);x.fill();x.stroke();});
}

/* ===== معامل الفصل الأول ١٤٤٨ ===== */
function simNewton(){
  $('simbox').innerHTML=simUI([['nf','القوة (نيوتن)',0,50,1,20],['nm','الكتلة (كجم)',1,10,1,4]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;let pos=40,vel=0,last=0;
  function out(){const F=+$('nf').value,m=+$('nm').value;$('simout').innerHTML=`العجلة = القوة ÷ الكتلة = ${F} ÷ ${m} = <b>${(F/m).toFixed(2)} م/ث²</b>`;}
  simLive('nf',out);simLive('nm',out);out();
  simLoop(now=>{const F=+$('nf').value,m=+$('nm').value,a=F/m;const dt=Math.min(.05,(now-last)/1000||0);last=now;vel+=a*dt*1.5;pos+=vel*dt*12;if(pos>W-120){pos=40;vel=0;}
    x.clearRect(0,0,W,H);x.fillStyle='#b0bec5';x.fillRect(0,200,W,10);
    const bw=40+m*7,bh=30+m*4;x.fillStyle='#ff9800';x.fillRect(pos,200-bh-14,bw,bh);x.fillStyle='#455';x.beginPath();x.arc(pos+12,198,10,0,7);x.arc(pos+bw-12,198,10,0,7);x.fill();
    x.fillStyle='#fff';x.font='14px sans-serif';x.fillText(m+' كجم',pos+6,200-bh/2-8);
    x.strokeStyle='#d32f2f';x.fillStyle='#d32f2f';x.lineWidth=5;const L=F*3;if(L>2){x.beginPath();x.moveTo(pos-L,200-bh/2-14);x.lineTo(pos,200-bh/2-14);x.stroke();x.beginPath();x.moveTo(pos,200-bh/2-14);x.lineTo(pos-10,200-bh/2-22);x.lineTo(pos-10,200-bh/2-6);x.fill();}
    x.fillStyle='#345';x.font='14px sans-serif';x.fillText('السرعة: '+vel.toFixed(1)+' م/ث',10,24);x.fillText('القوة: '+F+' N',10,44);});
}
function simLever(){
  $('simbox').innerHTML=simUI([['lw','وزن الحمل (نيوتن)',10,100,5,60],['ld','بُعد الحمل عن الارتكاز (م)',.5,2,.5,1],['le','بُعد القوة عن الارتكاز (م)',.5,3,.5,3]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;
  function out(){const L=+$('lw').value,d=+$('ld').value,e=+$('le').value;$('simout').innerHTML=`القوة اللازمة = (${L} × ${d}) ÷ ${e} = <b>${(L*d/e).toFixed(1)} نيوتن</b> · الفائدة الآلية = ${(e/d).toFixed(2)}`;}
  ['lw','ld','le'].forEach(i=>simLive(i,out));out();
  simLoop(()=>{const L=+$('lw').value,d=+$('ld').value,e=+$('le').value,E=L*d/e;x.clearRect(0,0,W,H);const cx=320,u=70;
    x.fillStyle='#8d6e63';x.beginPath();x.moveTo(cx,190);x.lineTo(cx-20,240);x.lineTo(cx+20,240);x.fill();
    x.fillStyle='#d7a86e';x.fillRect(cx-3*u-10,180,6*u+20,12);
    x.fillStyle='#455';x.fillRect(cx-d*u-20,150,40,30);x.fillStyle='#fff';x.font='13px sans-serif';x.fillText(L+'N',cx-d*u-14,170);
    x.strokeStyle='#d32f2f';x.fillStyle='#d32f2f';x.lineWidth=4;const ex=cx+e*u;x.beginPath();x.moveTo(ex,110);x.lineTo(ex,176);x.stroke();x.beginPath();x.moveTo(ex,180);x.lineTo(ex-8,166);x.lineTo(ex+8,166);x.fill();x.fillStyle='#345';x.font='14px sans-serif';x.fillText(E.toFixed(1)+' N',ex-20,100);
    x.fillStyle='#345';x.fillText('نقطة الارتكاز',cx-34,260);});
}
const CHG=[['✂️ قصّ ورقة','فيزيائي','تغيّر الشكل فقط، والمادة ما زالت ورقًا.',['لا','لا','لا','لا']],['🔥 حرق ورقة','كيميائي','يتصاعد دخان وغاز، ويتكوّن رماد.',['نعم','نعم','نعم','نعم']],['🧊 انصهار جليد','فيزيائي','تغيّرت الحالة من صلب إلى سائل، والمادة ما زالت ماءً.',['لا','لا','لا','لا']],['🔩 صدأ الحديد','كيميائي','يتكوّن أكسيد الحديد بلون بني محمر.',['نعم','لا','لا','نعم']],['🥚 قلي بيضة','كيميائي','تتغير الخواص بالحرارة ولا تعود البيضة نيئة.',['نعم','لا','نعم','نعم']],['💧 غليان الماء','فيزيائي','يتحول الماء إلى بخار ويمكن تكثيفه ماءً.',['لا','لا','لا','لا']]];
let chgSel=1,chgShow=false;
function simChanges(){
  $('simbox').innerHTML=`<div class="row" style="flex-wrap:wrap">${CHG.map((c,i)=>`<button class="btn ${i===chgSel?'amber':'ghost'}" onclick="chgSel=${i};chgShow=false;simChanges()">${c[0]}</button>`).join('')}</div>
  <div style="margin:10px 0;padding:14px;border-radius:16px;background:#fff7ed"><b>${CHG[chgSel][0]}</b><div style="margin-top:6px">هل تتوقعين أنه تغير فيزيائي أم كيميائي؟</div><button class="btn" style="margin-top:6px" onclick="chgShow=true;simChanges()">اكشفي النتيجة</button></div>
  ${chgShow?`<div style="padding:12px;border-radius:16px;background:#e8f5e9"><b>النتيجة: تغير ${CHG[chgSel][1]}</b><br>${CHG[chgSel][2]}<table style="margin-top:8px;border-collapse:collapse;width:100%;text-align:center"><tr style="background:#eaf3fc"><td>تغيّر اللون</td><td>غاز</td><td>حرارة/ضوء</td><td>مادة جديدة</td></tr><tr>${CHG[chgSel][3].map(v=>`<td style="padding:6px;border:1px solid #cfe0f3">${v==='نعم'?'✅':'➖'}</td>`).join('')}</tr></table></div>`:''}<div id="simout"></div>`;
}
const MIXES=[['🧂 ملح + ماء','tab'],['🏖️ رمل + ماء','fil'],['🧲 برادة حديد + رمل','mag'],['🫗 زيت + ماء','sep']];
const METH=[['fil','ترشيح'],['tab','تبخير'],['mag','مغناطيس'],['sep','قمع فصل']];
let mixSel=0,mixRes='';
function simMix(){
  $('simbox').innerHTML=`<div style="font-weight:700">١) اختاري المخلوط:</div><div class="row" style="flex-wrap:wrap">${MIXES.map((m,i)=>`<button class="btn ${i===mixSel?'amber':'ghost'}" onclick="mixSel=${i};mixRes='';simMix()">${m[0]}</button>`).join('')}</div>
  <div style="font-weight:700;margin-top:10px">٢) اختاري طريقة الفصل:</div><div class="row" style="flex-wrap:wrap">${METH.map(m=>`<button class="btn" onclick="mixTry('${m[0]}')">${m[1]}</button>`).join('')}</div>
  <div style="margin-top:10px;padding:12px;border-radius:14px;background:#f1f8ff;font-weight:700">${mixRes||'اختاري طريقة لترين النتيجة.'}</div><div id="simout"></div>`;
}
function mixTry(m){const ok=MIXES[mixSel][1]===m;const why={fil:'الترشيح يفصل صلبًا غير ذائب عن سائل.',tab:'التبخير يفصل صلبًا ذائبًا عن السائل.',mag:'المغناطيس يجذب الحديد فقط.',sep:'القمع يفصل سائلين لا يمتزجان.'};
  mixRes=ok?`✅ نجح الفصل! ${why[m]}`:`❌ لا تصلح هذه الطريقة هنا. ${why[m]}`;simMix();}
function simPlates(){
  $('simbox').innerHTML=simUI([['pt','نوع الحدود: 1 تباعد · 2 تقارب · 3 انزلاقي',1,3,1,2]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;
  const T=['','حدود تباعدية: تتحرك الصفيحتان مبتعدتين → صدع وبراكين وقاع محيط جديد','حدود تقاربية: تصطدم الصفيحتان → جبال وبراكين وزلازل','حدود انزلاقية: تنزلق الصفيحتان جانبيًا → زلازل'];
  function out(){$('simout').innerHTML=T[+$('pt').value];}simLive('pt',out);out();
  simLoop(now=>{const t=+$('pt').value,ph=(Math.sin(now/700)+1)/2;x.clearRect(0,0,W,H);
    x.fillStyle='#fdd835';x.fillRect(0,230,W,70);x.fillStyle='#ff7043';x.font='13px sans-serif';x.fillText('الستار (صخور منصهرة جزئيًا)',10,270);
    x.fillStyle='#8d6e63';
    if(t===1){const g=ph*40;x.fillRect(40,170,250-g,60);x.fillRect(350+g,170,250-g,60);x.fillStyle='#ff5722';x.beginPath();x.moveTo(300,230);x.lineTo(300-g/2,170);x.lineTo(340+g/2,170);x.lineTo(340,230);x.fill();x.fillText('🌋',308,160);
      x.fillStyle='#345';x.fillText('←',250,200);x.fillText('→',380,200);}
    else if(t===2){const m=ph*30;x.fillRect(40+m,170,250,60);x.fillRect(350-m,170-0,250,60);x.fillStyle='#6d4c41';x.beginPath();x.moveTo(250+m,170);x.lineTo(320,100-ph*10);x.lineTo(390-m,170);x.fill();x.fillText('⛰️',303,98-ph*10);x.fillText('🌋',420,160);x.fillStyle='#345';x.fillText('→',190,200);x.fillText('←',440,200);}
    else{const m=ph*30;x.fillRect(40,170-0,280,60);x.fillRect(330,170+m*0-0,270,60);x.fillStyle='#345';x.fillText('↑',200,200+0);x.fillText('↓',460,200);
      x.save();x.translate(0,(ph-.5)*10);x.restore();x.font='24px sans-serif';if(ph>.85)x.fillText('💥',305,160);}
  });
}
function simSol(){
  $('simbox').innerHTML=simUI([['st_','درجة الحرارة (°م)',10,90,5,20],['sa','كمية السكر (جم / ١٠٠ مل ماء)',20,300,10,100],['sm','التحريك (0 لا، 1 نعم)',0,1,1,0]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;const P=Array.from({length:60},()=>({x:260+Math.random()*120,y:60+Math.random()*160,vx:Math.random()-.5,vy:Math.random()-.5}));
  function sat(T){return 204+2.1*(T-20);}
  function out(){const T=+$('st_').value,a=+$('sa').value,S=sat(T);$('simout').innerHTML=`الذائبية ≈ ${S.toFixed(0)} جم/١٠٠ مل · ${a<=S?'المحلول <b>غير مشبع</b>: يذوب كل السكر':'المحلول <b>مشبع</b> ويتبقى راسب '+(a-S).toFixed(0)+' جم'} (قيم تقريبية)`;}
  ['st_','sa','sm'].forEach(i=>simLive(i,out));out();
  simLoop(()=>{const T=+$('st_').value,a=+$('sa').value,m=+$('sm').value,S=sat(T);const sp=(T/30)*(1+m);x.clearRect(0,0,W,H);
    x.strokeStyle='#789';x.lineWidth=3;x.strokeRect(240,40,160,200);x.fillStyle='rgba(120,190,255,.35)';x.fillRect(241,70,158,169);
    const dissolved=Math.min(a,S)/300;P.forEach((q,i)=>{if(i/60>dissolved)return;q.x+=q.vx*sp;q.y+=q.vy*sp;if(q.x<246||q.x>394)q.vx*=-1;if(q.y<76||q.y>232)q.vy*=-1;x.fillStyle='#e67e22';x.beginPath();x.arc(q.x,q.y,4,0,7);x.fill();});
    const rest=Math.max(0,a-S)/300*60;x.fillStyle='#fff';x.fillRect(242,238-rest,156,rest);x.strokeStyle='#ccc';x.strokeRect(242,238-rest,156,rest);
    x.fillStyle='#345';x.font='14px sans-serif';x.fillText('السكر المذاب',420,100);x.fillText('الراسب',420,230);x.fillText(T+'°م',10,24);});
}
function simBuoy(){
  $('simbox').innerHTML=simUI([['bm','كتلة الجسم (جم)',10,500,10,100],['bv','حجم الجسم (سم³)',10,300,10,100],['bf','كثافة المائع (جم/سم³)',.8,1.3,.1,1]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;let y=60;
  function out(){const m=+$('bm').value,v=+$('bv').value,f=+$('bf').value,d=m/v;$('simout').innerHTML=`كثافة الجسم = ${m} ÷ ${v} = <b>${d.toFixed(2)} جم/سم³</b> · كثافة المائع ${f} → <b>${d<f?'يطفو':d>f?'يغرق':'معلّق في المائع'}</b>`;}
  ['bm','bv','bf'].forEach(i=>simLive(i,out));out();
  simLoop(()=>{const m=+$('bm').value,v=+$('bv').value,f=+$('bf').value,d=m/v;const size=30+v/6;x.clearRect(0,0,W,H);
    const lv=110;x.fillStyle='rgba(60,150,230,.35)';x.fillRect(180,lv,280,170);x.strokeStyle='#789';x.lineWidth=3;x.strokeRect(180,40,280,240);
    const bottom=280-size,tgt=d>f?bottom:d<f?lv-size+size*(d/f):lv-size/2;y+=(tgt-y)*.08;
    x.fillStyle=d<f?'#8bc34a':'#8d6e63';x.fillRect(320-size/2,y,size,size);x.fillStyle='#fff';x.font='13px sans-serif';x.fillText(d.toFixed(2),320-12,y+size/2+4);});
}
function simEnergy(){
  $('simbox').innerHTML=simUI([['ea','زاوية الإفلات (°)',10,80,5,50],['em','كتلة الكرة (كجم)',1,5,1,2]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;
  function out(){$('simout').innerHTML='الطاقة الكلية ثابتة؛ ترتفع الكامنة وتنخفض الحركية، والعكس.';}simLive('ea',out);simLive('em',out);out();
  simLoop(now=>{const A=+$('ea').value*Math.PI/180,m=+$('em').value,th=A*Math.cos(now/700);const L=170,px=200,py=30;x.clearRect(0,0,W,H);
    const bx=px+Math.sin(th)*L,by=py+Math.cos(th)*L;x.strokeStyle='#345';x.lineWidth=3;x.beginPath();x.moveTo(px,py);x.lineTo(bx,by);x.stroke();x.fillStyle='#1f6fb5';x.beginPath();x.arc(bx,by,12+m*3,0,7);x.fill();
    const tot=1-Math.cos(A),pe=1-Math.cos(th),ke=Math.max(0,tot-pe);const bar=(xx,v,c,t)=>{x.fillStyle=c;const h=v*(tot||1)>0?v/(tot||1)*150:0;x.fillRect(xx,260-h,50,h);x.fillStyle='#345';x.font='13px sans-serif';x.fillText(t,xx-4,278);};
    bar(380,pe,'#e67e22','كامنة');bar(450,ke,'#43a047','حركية');bar(520,tot,'#7e57c2','الكلية');});
}
function simHeart(){
  $('simbox').innerHTML=simUI([['ha','مستوى النشاط (0 راحة ← 10 جري سريع)',0,10,1,0]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;let ph=0,last=0;
  function out(){const hr=70+(+$('ha').value)*10;$('simout').innerHTML=`معدل النبض ≈ <b>${hr}</b> نبضة/دقيقة`;}simLive('ha',out);out();
  simLoop(now=>{const hr=70+(+$('ha').value)*10;const dt=Math.min(.05,(now-last)/1000||0);last=now;ph+=dt*hr/60;x.clearRect(0,0,W,H);
    x.strokeStyle='#e57373';x.lineWidth=5;x.beginPath();x.ellipse(320,150,230,100,0,0,7);x.stroke();
    const beat=Math.pow(Math.max(0,Math.sin(ph*2*Math.PI)),6);x.font=(60+beat*24)+'px sans-serif';x.fillText('❤️',290-beat*10,175);
    for(let i=0;i<24;i++){const t=((ph*.35+i/24)%1)*2*Math.PI;x.fillStyle=Math.cos(t)>0?'#c62828':'#5c6bc0';x.beginPath();x.arc(320+230*Math.cos(t),150+100*Math.sin(t),6,0,7);x.fill();}
    x.fillStyle='#345';x.font='13px sans-serif';x.fillText('🫁 الرئتان',250,36);x.fillText('💪 الجسم',270,270);x.fillText('● دم مؤكسج',10,20);x.fillStyle='#5c6bc0';x.fillText('● دم غير مؤكسج',10,38);});
}
function simQuake(){
  $('simbox').innerHTML=simUI([['qm','قوة الزلزال (ريختر)',3,9,.5,6],['qd','بُعد المركز عن المحطة (كم)',20,500,20,200]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;const noise=Array.from({length:640},()=>Math.random()-.5);
  function out(){const d=+$('qd').value;$('simout').innerHTML=`وصول P بعد ${(d/8).toFixed(0)} ث · وصول S بعد ${(d/4.5).toFixed(0)} ث · الفارق S−P = <b>${(d/4.5-d/8).toFixed(0)} ث</b>`;}simLive('qm',out);simLive('qd',out);out();
  simLoop(now=>{const M=+$('qm').value,d=+$('qd').value,tP=d/8,tS=d/4.5,tmax=Math.max(120,tS+40);const prog=((now/6000)%1)*tmax;x.clearRect(0,0,W,H);
    x.strokeStyle='#cfe0f3';x.beginPath();x.moveTo(0,150);x.lineTo(W,150);x.stroke();const base=Math.pow(10,M-6)*60*(120/(d+60));
    x.strokeStyle='#1f6fb5';x.lineWidth=1.5;x.beginPath();for(let px=0;px<W;px++){const t=px/W*tmax;if(t>prog)break;let a=noise[px]*3;if(t>tP)a+=Math.sin(t*3)*base*.5*Math.exp(-(t-tP)/12);if(t>tS)a+=Math.sin(t*1.7)*base*Math.exp(-(t-tS)/25);a=Math.max(-135,Math.min(135,a));px?x.lineTo(px,150-a):x.moveTo(px,150-a);}x.stroke();
    x.fillStyle='#e67e22';x.font='13px sans-serif';x.fillText('P',tP/tmax*W,30);x.fillStyle='#c62828';x.fillText('S',tS/tmax*W,30);x.fillStyle='#345';x.fillText('الزمن (ث) ←',W-90,290);});
}
function simVolc(){
  $('simbox').innerHTML=simUI([['vv','لزوجة الصهير (1 منخفضة ← 10 عالية)',1,10,1,3],['vg','كمية الغازات (1 قليلة ← 10 كثيرة)',1,10,1,3]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;let P=[];
  function out(){const e=(+$('vv').value+ +$('vg').value)/2;$('simout').innerHTML=`نوع الثوران: <b>${e<4?'هادئ (سيلان حمم)':e<7?'متوسط':'انفجاري (عمود رماد)'}</b>`;}simLive('vv',out);simLive('vg',out);out();
  simLoop(()=>{const v=+$('vv').value,g=+$('vg').value,e=(v+g)/2;x.clearRect(0,0,W,H);x.fillStyle='#795548';x.beginPath();x.moveTo(120,280);x.lineTo(280+(10-v)*0,100+v*4);x.lineTo(360,100+v*4);x.lineTo(520,280);x.fill();
    if(Math.random()<.5+e/5){P.push({x:320,y:100+v*4,vx:(Math.random()-.5)*(2+(10-v)*.6),vy:-(2+e*1.3)*(Math.random()*.6+.7),t:0,ash:e>=6});}
    P.forEach(q=>{q.x+=q.vx;q.y+=q.vy;q.vy+=.13;q.t++;});P=P.filter(q=>q.t<110&&q.y<285);
    P.forEach(q=>{x.fillStyle=q.ash?'rgba(90,90,90,'+(1-q.t/110)+')':'#ff5722';x.beginPath();x.arc(q.x,q.y,q.ash?7:4,0,7);x.fill();});
  });
}
let mitoSt=0;const MIT=['الطور البيني (تضاعف المادة الوراثية)','الطور التمهيدي (تظهر الكروموسومات)','الطور الاستوائي (تصطف في الوسط)','الطور الانفصالي (تنفصل الكروماتيدات)','الطور النهائي (تتكون نواتان)'];
function simMitosis(){
  $('simbox').innerHTML=simUI([['ms','الطور (0 بيني ← 4 نهائي)',0,4,1,mitoSt]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;
  function out(){mitoSt=+$('ms').value;$('simout').innerHTML=MIT[mitoSt];}simLive('ms',out);out();
  const chr=(cx,cy,c)=>{x.strokeStyle=c;x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(cx-8,cy-14);x.lineTo(cx+8,cy+14);x.moveTo(cx+8,cy-14);x.lineTo(cx-8,cy+14);x.stroke();};
  const one=(cx,cy,c)=>{x.strokeStyle=c;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(cx,cy-12);x.lineTo(cx,cy+12);x.stroke();};
  simLoop(()=>{const s=+$('ms').value;x.clearRect(0,0,W,H);x.fillStyle='#fff3e0';x.strokeStyle='#e67e22';x.lineWidth=4;
    if(s===4){[190,450].forEach(cx=>{x.beginPath();x.arc(cx,150,85,0,7);x.fill();x.stroke();});}else{x.beginPath();x.ellipse(320,150,s===3?220:130,110,0,0,7);x.fill();x.stroke();}
    const cols=['#7b1fa2','#c62828'];
    if(s===0){x.fillStyle='#ede7f6';x.strokeStyle='#8e44ad';x.beginPath();x.arc(320,150,55,0,7);x.fill();x.stroke();for(let i=0;i<8;i++){x.strokeStyle='#b39ddb';x.beginPath();x.arc(320+Math.cos(i)*22,150+Math.sin(i*1.7)*22,6,0,7);x.stroke();}}
    if(s===1){[[290,120],[350,130],[300,175],[345,180]].forEach((p,i)=>chr(p[0],p[1],cols[i%2]));}
    if(s===2){for(let i=0;i<4;i++)chr(320,90+i*38,cols[i%2]);x.strokeStyle='#90a4ae';x.setLineDash([4,4]);x.beginPath();x.moveTo(320,60);x.lineTo(320,240);x.stroke();x.setLineDash([]);}
    if(s===3){for(let i=0;i<4;i++){one(230,90+i*38,cols[i%2]);one(410,90+i*38,cols[i%2]);}}
    if(s===4){[190,450].forEach(cx=>{x.fillStyle='#ede7f6';x.strokeStyle='#8e44ad';x.lineWidth=3;x.beginPath();x.arc(cx,150,45,0,7);x.fill();x.stroke();});}
  });
}
const GT=['RR','Rr','rr'];
function simPunnett(){
  $('simbox').innerHTML=simUI([['g1','الأب (0=RR · 1=Rr · 2=rr)',0,2,1,1],['g2','الأم (0=RR · 1=Rr · 2=rr)',0,2,1,1]]);
  const cv=$('simcv'),x=cv.getContext('2d');x.direction='ltr';const W=640,H=300;
  function cnt(){const a=GT[+$('g1').value],b=GT[+$('g2').value];const o=[];for(const i of a)for(const j of b)o.push([i,j].sort((u,v)=>(u==='R'?0:1)-(v==='R'?0:1)).join(''));return{a,b,o};}
  function out(){const {a,b,o}=cnt();const dom=o.filter(g=>g.includes('R')).length;$('simout').innerHTML=`الأبوان: ${a} × ${b} · الصفة السائدة: <b>${dom*25}%</b> · المتنحية: <b>${(4-dom)*25}%</b>`;}simLive('g1',out);simLive('g2',out);out();
  simLoop(()=>{const {a,b,o}=cnt();x.clearRect(0,0,W,H);x.font='22px sans-serif';x.textAlign='center';x.fillStyle='#345';
    x.fillText(b[0],300,70);x.fillText(b[1],420,70);x.fillText(a[0],200,135);x.fillText(a[1],200,215);
    o.forEach((g,i)=>{const cx=300+(i%2)*120,cy=100+Math.floor(i/2)*80;x.fillStyle=g.includes('R')?'#c8e6c9':'#ffe0b2';x.fillRect(cx-50,cy-8,100,64);x.strokeStyle='#789';x.strokeRect(cx-50,cy-8,100,64);x.fillStyle='#14305c';x.fillText(g,cx,cy+32);});
    x.textAlign='start';x.font='13px sans-serif';x.fillStyle='#2e7d32';x.fillText('R سائد',20,260);x.fillStyle='#e65100';x.fillText('r متنحٍّ',20,280);});
}
const PT=[['H','هيدروجين',1,1,1,'لا فلز'],['He','هيليوم',2,18,1,'غاز نبيل'],['Li','ليثيوم',3,1,2,'فلز قلوي'],['Be','بيريليوم',4,2,2,'فلز قلوي أرضي'],['B','بورون',5,13,2,'شبه فلز'],['C','كربون',6,14,2,'لا فلز'],['N','نيتروجين',7,15,2,'لا فلز'],['O','أكسجين',8,16,2,'لا فلز'],['F','فلور',9,17,2,'هالوجين'],['Ne','نيون',10,18,2,'غاز نبيل'],['Na','صوديوم',11,1,3,'فلز قلوي'],['Mg','مغنيسيوم',12,2,3,'فلز قلوي أرضي'],['Al','ألومنيوم',13,13,3,'فلز'],['Si','سيليكون',14,14,3,'شبه فلز'],['P','فوسفور',15,15,3,'لا فلز'],['S','كبريت',16,16,3,'لا فلز'],['Cl','كلور',17,17,3,'هالوجين'],['Ar','أرجون',18,18,3,'غاز نبيل'],['K','بوتاسيوم',19,1,4,'فلز قلوي'],['Ca','كالسيوم',20,2,4,'فلز قلوي أرضي'],['Fe','حديد',26,8,4,'فلز انتقالي'],['Cu','نحاس',29,11,4,'فلز انتقالي'],['Zn','خارصين',30,12,4,'فلز انتقالي']];
const PTC={'لا فلز':'#fff59d','غاز نبيل':'#ce93d8','فلز قلوي':'#ef9a9a','فلز قلوي أرضي':'#ffcc80','هالوجين':'#80deea','شبه فلز':'#c5e1a5','فلز':'#b0bec5','فلز انتقالي':'#90caf9'};
let ptSel=0;
function simPT(){
  const cells=PT.map((e,i)=>`<button onclick="ptSel=${i};simPT()" style="grid-column:${e[3]};grid-row:${e[4]};background:${PTC[e[5]]};border:${i===ptSel?'3px solid #14305c':'1px solid #789'};border-radius:8px;padding:6px 0;cursor:pointer;font-weight:800;font-size:13px">${e[0]}<div style="font-size:9px;font-weight:400">${e[2]}</div></button>`).join('');
  const e=PT[ptSel];
  $('simbox').innerHTML=`<div style="direction:ltr;display:grid;grid-template-columns:repeat(18,minmax(0,1fr));gap:3px">${cells}</div>
  <div style="margin-top:10px;padding:12px;border-radius:14px;background:#f1f8ff"><b style="font-size:20px">${e[0]} — ${e[1]}</b><br>العدد الذري: ${e[2]} · المجموعة: ${e[3]} · الدورة: ${e[4]} · النوع: <b>${e[5]}</b></div>
  <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">${Object.keys(PTC).map(k=>`<span style="background:${PTC[k]};padding:3px 8px;border-radius:999px;font-size:12px">${k}</span>`).join('')}</div><div id="simout"></div>`;
}
