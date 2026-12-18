'use strict';
(function(){
 const BANK_URL='bank-soal.json';
 const STORAGE='pendamping_akademik_sas_genap_matlan_xii_v1';
 const LEVEL_W={C2:15,C3:25,C4:30,C5:30};
 const $=id=>document.getElementById(id);
 let bank=[],byId=new Map(),session=null,ticker=null;
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const safeGet=()=>{try{return JSON.parse(localStorage.getItem(STORAGE)||'null')}catch(e){return null}};
 const safeSave=()=>{try{localStorage.setItem(STORAGE,JSON.stringify(session))}catch(e){/* storage disabled */}};
 const safeClear=()=>{try{localStorage.removeItem(STORAGE)}catch(e){}};
 const picked=()=>session.ids.map(id=>byId.get(id)).filter(Boolean);
 function alloc(total){let codes=Object.keys(LEVEL_W), raw=codes.map(l=>total*LEVEL_W[l]/100), out=raw.map(Math.floor), gap=total-out.reduce((a,b)=>a+b,0);let idx=codes.map((x,i)=>i).sort((i,j)=>(raw[j]-out[j])-(raw[i]-out[i]));for(let i=0;i<gap;i++)out[idx[i]]++;return Object.fromEntries(codes.map((k,i)=>[k,out[i]]))}
 function takeForForm(form,n,topic,level){
   let pool=bank.filter(q=>q.jenis===form && (topic==='all'||q.bab.includes(topic)) && (level==='all'||q.level===level));
   if(pool.length<n)throw new Error('Jumlah soal tidak mencukupi untuk pilihan ini.');
   if(level!=='all')return shuffle(pool.slice()).slice(0,n);
   let quotas=alloc(n),pickedItems=[],used=new Set();
   for(let lev of Object.keys(quotas)){
      let available=pool.filter(q=>q.level===lev);if(available.length<quotas[lev])throw new Error('Kombinasi materi dan level tidak mencukupi.');
      for(let q of shuffle(available).slice(0,quotas[lev])){used.add(q.id);pickedItems.push(q)}
   }
   return pickedItems;
 }
 function enforceImages(arr,topic,lev){
    const target=Math.min(5,Math.ceil(arr.length*0.12)), current=arr.filter(q=>q.bergambar).length;
    if(current>=target)return arr;
    let existing=new Set(arr.map(q=>q.id));let need=target-current;
    for(let k=0;k<need;k++){
      let victims=shuffle(arr.filter(q=>!q.bergambar));
      let found=false;
      for(let victim of victims){
        let replacements=bank.filter(q=>q.bergambar && !existing.has(q.id) && q.jenis===victim.jenis && q.level===victim.level && (topic==='all'||q.bab.includes(topic)) && (topic!=='all'||q.bab===victim.bab));
        if(replacements.length){const next=shuffle(replacements)[0],where=arr.indexOf(victim);arr[where]=next;existing.delete(victim.id);existing.add(next.id);found=true;break}
      }
      if(!found)break;
    }
    return arr;
 }
 function start(){
    if(session&&!session.completed && !confirm('Sesi yang belum selesai akan diganti. Mulai sesi baru?'))return;
    let parts=$('size').value.split(',').map(Number), [pg,isi,duration]=parts;
    let topic=$('topic').value,level=$('level').value;
    try{
       let selected=[...takeForForm('PG',pg,topic,level),...takeForForm('Isian',isi,topic,level)];
       enforceImages(selected,topic,level);shuffle(selected);
       session={ids:selected.map(q=>q.id),responses:{},current:0,startedAt:Date.now(),duration:duration*60,completed:false,config:{pg,isi,minutes:duration,topic,level}};
       safeSave();showExam();
    }catch(e){alert(e.message||'Tidak dapat membuat sesi ujian.');}
 }
 function updateTimer(){
    if(!session||session.completed)return;
    let left=Math.max(0,session.duration-Math.floor((Date.now()-session.startedAt)/1000));
    $('timer').textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
    $('timer').classList.toggle('warn',left<=300);
    if(left<=0)finish(true);
 }
 function view(name){for(let a of ['setup','exam','result'])$(a).hidden=(a!==name);}
 function showExam(){
    view('exam');$('loading').hidden=true;
    if(ticker)clearInterval(ticker);ticker=setInterval(updateTimer,1000);
    renderQuestion();updateTimer();window.scrollTo({top:$('exam').getBoundingClientRect().top+window.scrollY-10,behavior:'smooth'});
 }
 function renderQuestion(){
    if(!session)return;let list=picked(),index=session.current,q=list[index];if(!q)return;
    $('qnum').textContent=`Soal ${index+1}`;$('qmeta').textContent=`${q.bab} · ${q.level} · ${q.materi}`;
    $('qtype').textContent=q.jenis==='PG'?'Pilihan ganda':'Isian singkat';$('stem').textContent=q.stem;
    $('qpos').textContent=`${index+1} / ${list.length}`;
    let fig=$('figure'),img=$('question-image'),caption=fig.querySelector('figcaption');
    fig.hidden=!q.bergambar;
    if(q.bergambar){img.src=q.gambar;img.alt=q.alt_gambar||'Informasi matematika dalam gambar';caption.textContent='Jika gambar tidak dapat dibuka, informasi data: '+(q.alt_gambar||'')}
    else{img.removeAttribute('src');img.alt='';}
    $('answers').replaceChildren();
    if(q.jenis==='PG'){
      for(let [letter,value] of Object.entries(q.opsi)){
        let label=document.createElement('label');label.className='choice';
        let input=document.createElement('input');input.type='radio';input.name='jawaban';input.value=letter;input.checked=session.responses[q.id]===letter;
        input.addEventListener('change',()=>answer(q.id,letter));
        let strong=document.createElement('strong');strong.textContent=letter+'.';let text=document.createElement('span');text.textContent=value;
        label.append(input,strong,text);$('answers').append(label);
      }
    }else{
      let wrap=document.createElement('div');wrap.className='answer-field';
      let label=document.createElement('label');label.htmlFor='isian-input';label.textContent='Tuliskan jawaban dalam angka (contoh: 2,5 atau 5/2)';
      let input=document.createElement('input');input.id='isian-input';input.type='text';input.autocomplete='off';input.inputMode='decimal';input.placeholder='Masukkan angka atau pecahan';input.value=session.responses[q.id]||'';
      input.addEventListener('input',()=>answer(q.id,input.value));wrap.append(label,input);$('answers').append(wrap);
    }
    $('prev').disabled=index===0;$('next').textContent=index===list.length-1?'Kumpulkan jawaban':'Berikutnya';
    $('progress-text').textContent=`Terjawab ${countAnswered()} dari ${list.length}`;
    $('progressbar').style.width=(100*countAnswered()/list.length)+'%';renderGrid();
 }
 function countAnswered(){return picked().filter(q=>!!String(session.responses[q.id]||'').trim()).length}
 function renderGrid(){let g=$('number-grid');g.replaceChildren();picked().forEach((q,i)=>{let b=document.createElement('button');b.className='num';b.type='button';b.textContent=String(i+1);b.setAttribute('aria-label',`Buka soal nomor ${i+1}`);if(String(session.responses[q.id]||'').trim())b.classList.add('done');if(i===session.current)b.classList.add('current');b.addEventListener('click',()=>go(i));g.append(b)})}
 function answer(id,value){if(!session||session.completed)return;session.responses[id]=value;safeSave();$('progress-text').textContent=`Terjawab ${countAnswered()} dari ${session.ids.length}`;$('progressbar').style.width=(100*countAnswered()/session.ids.length)+'%';renderGrid()}
 function go(i){if(!session||session.completed)return;session.current=Math.min(Math.max(0,i),session.ids.length-1);safeSave();renderQuestion()}
 function parseNumeric(s){
   if(s===null||s===undefined)return null;let raw=String(s).trim().replace(/\s/g,'').replace(/,/g,'.').replace(/^\+/,'');
   if(!raw)return null;
   if(/^[-+]?(?:\d+\.?\d*|\.\d+)\/(?:(?:\d+\.?\d*)|\.\d+)$/.test(raw)){
     let v=raw.split('/'),den=Number(v[1]);return den!==0?Number(v[0])/den:null;
   }
   if(/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw))return Number(raw);
   return null;
 }
 function check(q,value){
   if(q.jenis==='PG')return value===q.kunci;
   const got=parseNumeric(value),expected=Number(q.jawaban_numerik);
   return got!==null&&Number.isFinite(got)&&Math.abs(got-expected)<=Math.max(Number(q.toleransi)||0,1e-8);
 }
 function finish(forced=false){
    if(!session||session.completed)return;
    let left=session.ids.length-countAnswered();
    if(!forced&&!confirm(left?`Ada ${left} soal belum dijawab. Tetap kumpulkan dan hitung nilai?`:'Kumpulkan semua jawaban dan tampilkan nilai?'))return;
    session.completed=true;session.forced=!!forced;session.finishedAt=Date.now();safeSave();if(ticker){clearInterval(ticker);ticker=null}showResults();
 }
 function showResults(){
    view('result');$('loading').hidden=true;
    let qs=picked();if(!qs.length)return;
    let results=qs.map(q=>({q,answer:String(session.responses[q.id]||'').trim(),correct:check(q,session.responses[q.id])}));
    let correct=results.filter(x=>x.correct).length,unanswered=results.filter(x=>!x.answer).length;
    $('score').textContent=(100*correct/results.length).toFixed(1).replace('.',',');
    const stats=[['Benar',`${correct} soal`],['Salah',`${results.length-correct-unanswered} soal`],['Belum dijawab',`${unanswered} soal`],['Durasi',`${Math.ceil((session.finishedAt-session.startedAt)/60000)} menit`]];
    $('result-summary').replaceChildren();for(let [lab,val] of stats){let div=document.createElement('div'),s=document.createElement('strong'),t=document.createElement('span');s.textContent=val;t.textContent=lab;div.append(s,t);$('result-summary').append(div)}
    $('review').replaceChildren();results.forEach((res,i)=>{
      let q=res.q,article=document.createElement('article');article.className='review-item '+(res.correct?'good':'bad');
      let h=document.createElement('h4');h.textContent=`Nomor ${i+1} · ${q.level} · ${q.materi} — ${res.correct?'Benar':'Belum tepat'}`;
      let stem=document.createElement('p');stem.textContent=q.stem;
      article.append(h,stem);
      if(q.bergambar){let im=document.createElement('img');im.src=q.gambar;im.alt=q.alt_gambar||'';im.loading='lazy';article.append(im)}
      let key=document.createElement('p');const answerKey=q.jenis==='PG'?`${q.kunci}. ${q.opsi[q.kunci]}`:q.kunci;
      key.textContent=`Jawaban Anda: ${res.answer?(q.jenis==='PG'?`${res.answer}. ${q.opsi[res.answer]||''}`:res.answer):'(kosong)'} | Kunci: ${answerKey}`;
      let explan=document.createElement('p');explan.className='solution';explan.textContent='Pembahasan: '+q.pembahasan;
      article.append(key,explan);$('review').append(article);
    });window.scrollTo({top:$('result').getBoundingClientRect().top+window.scrollY-15,behavior:'smooth'});
 }
 function reset(){if(session&&!session.completed&&!confirm('Hapus sesi yang belum selesai dan mulai dari awal?'))return;
    session=null;safeClear();if(ticker){clearInterval(ticker);ticker=null}view('setup');$('resume').hidden=true;window.scrollTo({top:$('setup').getBoundingClientRect().top+window.scrollY-20,behavior:'smooth'})}
 function restore(){let x=safeGet();if(!x||!Array.isArray(x.ids)||!x.ids.every(id=>byId.has(id))||typeof x.startedAt!=='number')return;
    session=x;
    if(session.completed){$('resume').hidden=false;$('resume').textContent='Lihat hasil sesi terakhir';}
    else{$('resume').hidden=false;$('resume').textContent='Lanjutkan sesi tersimpan';}
 }
 function bind(){
   $('start').addEventListener('click',start);
   $('resume').addEventListener('click',()=>{if(!session)return;if(session.completed)showResults();else showExam()});
   $('prev').addEventListener('click',()=>go(session.current-1));$('next').addEventListener('click',()=>session.current===session.ids.length-1?finish():go(session.current+1));
   $('finish').addEventListener('click',()=>finish());$('finish-top').addEventListener('click',()=>finish());
   $('new-session').addEventListener('click',reset);$('print-results').addEventListener('click',()=>window.print());
   document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateTimer()});
 }
 async function init(){bind();try{let response=await fetch(BANK_URL,{cache:'no-store'});if(!response.ok)throw new Error('Bank soal tidak dapat diakses (HTTP '+response.status+').');
    bank=await response.json();if(!Array.isArray(bank)||bank.length!==1000)throw new Error('Bank soal tidak lengkap: ditemukan '+(bank.length||0)+' butir.');
    byId=new Map(bank.map(q=>[q.id,q]));
    if(bank.filter(q=>q.jenis==='PG').length!==800||bank.filter(q=>q.jenis==='Isian').length!==200)throw new Error('Komposisi soal dalam berkas tidak sesuai.');
    $('loading').hidden=true;view('setup');restore();
   }catch(err){$('loading').textContent='Aplikasi belum dapat memuat bank soal. Pastikan seluruh file paket diunggah ke GitHub Pages, termasuk bank-soal.json dan folder images/. Detail: '+err.message;}
 }
 init();
})();
