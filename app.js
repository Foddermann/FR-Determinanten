(function(){
"use strict";
const {lessons,questions,groups,labels}=window.DET;
const byId=Object.fromEntries(questions.map(q=>[q.id,q]));
const KEY="parler-francais-determinants-v1";
const MODES=[["mixed","Gemischt","Auswahl & freie Eingabe"],["mc","Multiple Choice","Vier Antwortmöglichkeiten"],["type","Freie Eingabe","Lösung selbst erinnern"],["listen","Hörtraining","Hören und Form erkennen"]];
const INTERVALS=[1,3,7,14,30,60];
const main=document.getElementById("main");
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const normalize=x=>String(x??"").normalize("NFC").toLowerCase().trim().replace(/[‘’ʼ`´]/g,"'").replace(/\s+/g," ").replace(/\s*'\s*/g,"'");
const dateKey=(date=new Date())=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
function after(days,from=new Date()){const d=new Date(from);d.setDate(d.getDate()+days);return dateKey(d);}
function blankState(){return {schema:1,items:{},daily:{},settings:{goal:10,length:10,mode:"mixed",rate:.85,showHint:false}};}
const nat=(x,max=1000000)=>Number.isInteger(x)&&x>=0&&x<=max?x:0;
const validDate=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x);
function sanitized(src,strict=false){
 if(!src||src.schema!==1||typeof src.items!=="object"||!src.items||Array.isArray(src.items)||typeof src.daily!=="object"||!src.daily||Array.isArray(src.daily)){if(strict)throw Error("Keine gültige Lernstand-Datei für diese App.");return blankState();}
 const s=blankState();
 for(const [id,r] of Object.entries(src.items)){
  if(!byId[id]||!r||typeof r!=="object"||!validDate(r.due)||!validDate(r.last)||!nat(r.attempts)||typeof r.lastCorrect!=="boolean")continue;
  const attempts=nat(r.attempts),correct=Math.min(attempts,nat(r.correct)),mistakes=Math.min(attempts,nat(r.mistakes));
  s.items[id]={attempts,correct,mistakes,stage:nat(r.stage,INTERVALS.length),due:r.due,last:r.last,lastCorrect:r.lastCorrect};
 }
 for(const [day,r] of Object.entries(src.daily)){
  if(!validDate(day)||!r||typeof r!=="object"||!Array.isArray(r.ids))continue;
  const ids=[...new Set(r.ids.filter(id=>typeof id==="string"&&byId[id]))];
  const attempts=Math.max(ids.length,nat(r.attempts));s.daily[day]={ids,attempts,correct:Math.min(attempts,nat(r.correct))};
 }
 const a=src.settings||{};
 if([5,10,15,20,30].includes(a.goal))s.settings.goal=a.goal;
 if([5,10,15,20,30].includes(a.length))s.settings.length=a.length;
 if(MODES.some(m=>m[0]===a.mode))s.settings.mode=a.mode;
 if([.65,.85,1].includes(a.rate))s.settings.rate=a.rate;
 s.settings.showHint=!!a.showHint;
 return s;
}
let state=blankState(),storageError=false;
try{const raw=localStorage.getItem(KEY);if(raw)state=sanitized(JSON.parse(raw));}catch(e){storageError=true;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));storageError=false;}catch(e){storageError=true;}updateStatus();}
function updateStatus(){
 const el=document.getElementById("offline-status");
 if(el)el.textContent=storageError?"Speichern fehlgeschlagen":navigator.onLine?"Lokal gespeichert":"Offline · lokal gespeichert";
}
window.addEventListener("online",updateStatus);window.addEventListener("offline",updateStatus);updateStatus();
let view="home",session=null,setupLevel=1,setupMode=state.settings.mode,setupLength=state.settings.length,setupSource="normal",hintOpen=false;
const countLevel=l=>questions.filter(q=>q.level===l).length;
const records=()=>Object.entries(state.items).filter(([id])=>byId[id]);
const seen=(l)=>records().filter(([id])=>!l||byId[id].level===l).length;
const secure=(l)=>records().filter(([id,r])=>(!l||byId[id].level===l)&&r.stage>=4&&r.lastCorrect).length;
const dueQuestions=()=>questions.filter(q=>state.items[q.id]&&state.items[q.id].due<=dateKey());
const mistakes=()=>questions.filter(q=>{const r=state.items[q.id];return r&&r.mistakes>0&&(!r.lastCorrect||r.stage<3);});
const todayCount=()=>state.daily[dateKey()]?.ids.length||0;
const ratio=(a,b)=>b?Math.round(a/b*100):0;
const percent=(n,d)=>Math.min(100,ratio(n,d));
const shuffle=items=>{let a=items.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function progress(p){return '<div class="progress" role="progressbar" aria-valuenow="'+p+'" aria-valuemin="0" aria-valuemax="100"><span style="width:'+p+'%"></span></div>';}
function heading(kicker,title,desc){return '<header class="heading"><div class="eyebrow">'+esc(kicker)+'</div><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p></header>';}
function btn(text,action,cls="button",more=""){return '<button class="'+cls+'" data-action="'+action+'" '+more+'>'+esc(text)+'</button>';}
function metrics(values){return '<div class="metrics">'+values.map(([value,label])=>'<div class="card metric"><strong>'+esc(value)+'</strong><span class="small">'+esc(label)+'</span></div>').join("")+'</div>';}
function storageNotice(){return storageError?'<p role="alert" class="notice">Der lokale Speicher ist nicht verfügbar. Exportiere deinen Lernstand, bevor du die App schließt.</p>':"";}
function renderHome(){
 const today=todayCount(),goal=state.settings.goal,due=dueQuestions().length,done=seen(),mastered=secure();
 const pct=percent(today,goal), circumference=2*Math.PI*47;
 const chapterCards=lessons.map(l=>'<button class="chapter" data-action="setup" data-level="'+l.id+'"><div class="row spread"><span class="level">LEVEL '+l.id+'</span><span class="mini muted">'+seen(l.id)+' / '+countLevel(l.id)+'</span></div><h3>'+esc(l.title)+'</h3><p>'+esc(l.subtitle)+'</p>'+progress(percent(seen(l.id),countLevel(l.id)))+'</button>').join("");
 main.innerHTML=heading("PARLER FRANÇAIS / GRAMMATIK","Les déterminants","Kleine Wörter. Große Wirkung. Lerne die französischen Nomenbegleiter Schritt für Schritt.")+storageNotice()+
 '<section class="card hero"><div><div class="eyebrow">DEIN TÄGLICHES TRAINING</div><h2>'+(today>=goal?"Tagesziel erreicht. Bien joué !":due?"Bereit für deine Wiederholung?":"Zehn Minuten für dein Französisch.")+'</h2><p>'+(due?due+' Aufgaben sind heute zur Wiederholung fällig.':'Starte mit den Grundlagen oder wähle ein Kapitel.')+'</p>'+btn(due?"Jetzt wiederholen":"Training starten","recommended")+'</div><div class="ring"><svg viewBox="0 0 106 106" aria-hidden="true"><circle cx="53" cy="53" r="47" fill="none" stroke="#505349" stroke-width="5"/><circle cx="53" cy="53" r="47" fill="none" stroke="#e5e3d8" stroke-linecap="round" stroke-width="5" stroke-dasharray="'+circumference+'" stroke-dashoffset="'+(circumference*(1-pct/100))+'"/></svg><div><b>'+today+' / '+goal+'</b><small>heute gelernt</small></div></div></section>'+
 metrics([[questions.length,"Aufgaben"],[done,"Kennengelernt"],[mastered,"Gefestigt"]])+
 '<div class="section-title"><h2>Deine Lernpfade</h2><span class="muted small">7 Kapitel</span></div><div class="grid">'+chapterCards+
 '<button class="chapter" data-action="setup" data-level="0"><div class="row spread"><span class="level">LEVEL 8</span><span class="mini muted">Alle Kapitel</span></div><h3>Gemischtes Training</h3><p>Formen im Wechsel anwenden</p>'+progress(percent(done,questions.length))+'</button></div>'+
 '<div class="section-title"><h2>Gezielt üben</h2></div><div class="grid"><div class="card"><h3>Fällige Aufgaben</h3><p class="muted small">'+due+' zur Wiederholung bereit</p>'+btn("Wiederholen","due","button secondary full",due?"":"disabled")+'</div><div class="card"><h3>Fehlertraining</h3><p class="muted small">'+mistakes().length+' unsichere Formen</p>'+btn("Fehler üben","errors","button secondary full",mistakes().length?"":"disabled")+'</div></div>';
}
function renderLearn(){
 main.innerHTML=heading("NACHSCHLAGEN & VERSTEHEN","Lernstoff","Vor dem Training kannst du die Regeln und Beispiele jedes Kapitels ansehen.")+
 '<div class="stack">'+lessons.map(l=>'<details class="card lesson-card" id="lesson-'+l.id+'"><summary><div class="row spread"><div><div class="eyebrow">LEVEL '+l.id+' · '+esc(l.subtitle)+'</div><h3>'+esc(l.title)+'</h3></div><span class="muted" aria-hidden="true">＋</span></div><p class="small muted">'+esc(l.forms)+'</p></summary><p>'+esc(l.rule)+'</p><div class="example-list">'+l.examples.map(e=>'<div>'+esc(e)+'</div>').join("")+'</div><div class="row spread">'+btn("Dieses Kapitel üben","setup","button",'data-level="'+l.id+'"')+'<a class="small muted" href="https://eduscol.education.gouv.fr/sites/default/files/document/guide-la-grammaire-du-francais-terminologie-grammaticale-67998.pdf#page='+l.source.match(/\d+/)[0]+'" target="_blank" rel="noopener">Quelle: '+esc(l.source)+'</a></div></details>').join("")+'</div><p class="notice">Hinweis: Nomenbegleiter werden je nach Grammatiktradition etwas unterschiedlich eingeteilt. Der Trainer folgt der französischen Schulgrammatik. Seltene relative Begleiter wie lequel in juristischen/formellen Wendungen sind nicht Bestandteil dieses Grundkurses.</p>';
}
function renderSetup(){
 let title=setupSource==="due"?"Fällige Wiederholungen":setupSource==="errors"?"Fehlertraining":setupLevel===0?"Gemischtes Training":lessons.find(l=>l.id===setupLevel).title;
 let count=setupSource==="due"?dueQuestions().length:setupSource==="errors"?mistakes().length:setupLevel===0?questions.length:countLevel(setupLevel);
 const l=lessons.find(x=>x.id===setupLevel);
 main.innerHTML='<div class="exercise">'+btn("‹ Zur Übersicht","back","button subtle")+
 heading("TRAINING VORBEREITEN",title,count+" verfügbare Aufgaben")+
 (l&&setupSource==="normal"?'<div class="card"><div class="eyebrow">MERKREGEL</div><p>'+esc(l.rule)+'</p><div class="example-list">'+l.examples.slice(0,3).map(e=>'<div>'+esc(e)+'</div>').join("")+'</div></div>':"")+
 '<section class="card setup"><div class="control"><label>Aufgabentyp</label><div class="mode-grid">'+MODES.map(m=>'<button class="'+(setupMode===m[0]?"selected":"")+'" data-action="mode" data-mode="'+m[0]+'" aria-pressed="'+(setupMode===m[0])+'"><strong>'+m[1]+'</strong><small>'+m[2]+'</small></button>').join("")+'</div></div>'+
 '<div class="control"><label for="session-length">Aufgaben pro Runde</label><select id="session-length">'+[5,10,15,20,30].map(n=>'<option value="'+n+'" '+(n===setupLength?"selected":"")+'>'+n+' Aufgaben</option>').join("")+'</select></div>'+
 '<p class="small muted">Bei Fehlern erscheint die Aufgabe nach einigen weiteren Aufgaben erneut. Korrekt gelöste Aufgaben werden mit zeitlichem Abstand eingeplant.</p>'+btn("Runde starten","begin","button full",count?"":"disabled")+'</section></div>';
 document.getElementById("session-length").onchange=e=>{setupLength=Number(e.target.value);};
}
function openSetup(level,source="normal"){setupLevel=level;setupSource=source;setupMode=state.settings.mode;setupLength=state.settings.length;go("setup");}
function pickQueue(){
 let pool=setupSource==="due"?dueQuestions():setupSource==="errors"?mistakes():questions.filter(q=>!setupLevel||q.level===setupLevel);
 const now=dateKey();
 const due=shuffle(pool.filter(q=>state.items[q.id]?.due<=now)).sort((a,b)=>state.items[a.id].due.localeCompare(state.items[b.id].due)||state.items[a.id].stage-state.items[b.id].stage);
 const fresh=shuffle(pool.filter(q=>!state.items[q.id]));
 const early=shuffle(pool.filter(q=>state.items[q.id]&&state.items[q.id].due>now)).sort((a,b)=>state.items[a.id].due.localeCompare(state.items[b.id].due));
 // In targeted errors, prioritize due mistakes; then earlier review of mistakes.
 const ordered=setupSource==="errors"?[...due,...early]:setupSource==="due"?due:[...due,...fresh,...early];
 return ordered.slice(0,setupLength);
}
function optionsFor(q,random=Math.random){
 const answer=normalize(q.a),possible=[...new Set(groups[q.group])].filter(x=>normalize(x)!==answer);
 const mix=xs=>{let a=xs.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 // Every set contains the canonical correct answer, without replacement.
 return mix([q.a,...mix(possible).slice(0,3)]);
}
function startSession(){
 const pool=pickQueue();if(!pool.length){alert("Aktuell sind keine Aufgaben für diese Auswahl verfügbar.");return;}
 session={queue:pool.map(q=>({id:q.id,repeat:false})),total:pool.length,index:0,correctFirst:0,answeredFirst:0,repeated:0,repeatIds:new Set(),answered:null,mode:setupMode,title:setupSource==="due"?"Wiederholung":setupSource==="errors"?"Fehlertraining":setupLevel?lessons.find(l=>l.id===setupLevel).title:"Gemischtes Training",retry:false};
 loadQuestion();go("quiz");
}
function loadQuestion(){
 hintOpen=state.settings.showHint;
 const item=session.queue[session.index];const q=byId[item.id];
 session.answered=null;session.q=q;session.choices=optionsFor(q);
 session.currentMode=session.mode==="mixed"?(item.repeat?"type":(state.items[q.id]?.stage>=1||Math.random()<.30?"type":"mc")):session.mode;
}
function record(q,correct){
 const old=state.items[q.id];
 const r=old||{attempts:0,correct:0,mistakes:0,stage:0,due:dateKey(),last:"",lastCorrect:false};
 const now=dateKey();
 r.attempts++;if(correct)r.correct++;else r.mistakes++;
 if(!correct){r.stage=0;r.due=now;}
 else if(!old||r.stage===0){r.stage=1;r.due=after(INTERVALS[0]);}
 else if(r.due<=now&&r.last!==now){r.stage=Math.min(INTERVALS.length,r.stage+1);r.due=after(INTERVALS[r.stage-1]);}
 r.last=now;r.lastCorrect=correct;
 state.items[q.id]=r;
 const daily=state.daily[now]||(state.daily[now]={ids:[],attempts:0,correct:0});
 if(!daily.ids.includes(q.id))daily.ids.push(q.id);daily.attempts++;if(correct)daily.correct++;save();
}
function submit(value,skip=false){
 if(!session||session.answered)return;
 if(!skip&&!String(value).trim())return;
 const q=session.q,correct=!skip&&normalize(value)===normalize(q.a),item=session.queue[session.index];
 session.answered={value,correct,skip};
 record(q,correct);
 if(!item.repeat){session.answeredFirst++;if(correct)session.correctFirst++;}
 else session.repeated++;
 if(!correct&&!session.repeatIds.has(q.id)){
  session.repeatIds.add(q.id);session.queue.splice(Math.min(session.queue.length,session.index+4),0,{id:q.id,repeat:true});
 }
 renderQuiz();
 const next=document.querySelector('[data-action="next"]');if(next)next.focus({preventScroll:true});
}
function speech(text){
 if(!("speechSynthesis" in window)||typeof SpeechSynthesisUtterance==="undefined"){alert("Sprachausgabe wird von diesem Browser nicht unterstützt. Nutze das Texttraining.");return;}
 try{
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="fr-FR";u.rate=state.settings.rate;
  const voices=speechSynthesis.getVoices();const v=voices.find(v=>v.lang.toLowerCase().startsWith("fr")&&v.localService&&v.lang.toLowerCase()==="fr-fr")||voices.find(v=>v.lang.toLowerCase().startsWith("fr")&&v.localService)||voices.find(v=>v.lang.toLowerCase()==="fr-fr")||voices.find(v=>v.lang.toLowerCase().startsWith("fr"));
  if(v)u.voice=v;
  u.onerror=e=>{if(!["canceled","interrupted"].includes(e.error))alert("Französische Sprachausgabe ist gerade nicht verfügbar. Texttraining funktioniert weiterhin.");};
  speechSynthesis.speak(u);
 }catch(e){alert("Sprachausgabe nicht verfügbar.");}
}
function displayPrompt(q){return esc(q.template).replace("___",'<span class="blank" aria-label="Lücke">…</span>');}
function renderQuiz(){
 if(!session)return go("home");
 const q=session.q,a=session.answered,item=session.queue[session.index],type=session.currentMode==="type",listen=session.currentMode==="listen";
 const instruction=listen?"Höre die französische Form. Wähle den Begleiter, der zur Lücke passt.":type?"Ergänze nur den fehlenden Begleiter.":"Wähle den passenden Begleiter.";
 let controls=type&&!a?'<form class="answer-form" id="answer-form"><label class="mini muted" for="answer-input">Deine Antwort</label><input id="answer-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="z. B. cette"><button class="button full" type="submit">Prüfen</button></form>':
 type&&a?'<div class="notice" style="margin-top:18px">Deine Antwort: <strong>'+esc(a.skip?"Nicht gewusst":a.value)+'</strong></div>':
 '<div class="choice-list">'+session.choices.map((x,i)=>'<button class="choice '+(a?(normalize(x)===normalize(q.a)?"correct":normalize(x)===normalize(a.value)?"incorrect":""):"")+'" data-action="choice" data-choice="'+i+'" '+(a?"disabled":"")+'><span>'+esc(x)+'</span><span class="key">'+(a&&normalize(x)===normalize(q.a)?"✓":i+1)+'</span></button>').join("")+'</div>';
 const feedback=a?'<div class="feedback '+(a.correct?"":"bad")+'" role="status"><strong>'+(a.correct?"Richtig! Très bien.":"Noch nicht ganz richtig.")+'</strong><div class="solution" lang="fr">'+esc(q.full)+'</div><p>'+esc(q.why)+'</p><div class="small">'+esc(q.de)+'</div><button class="button secondary" style="margin-top:10px" data-action="speak">◖ Laut anhören</button></div>':"";
 main.innerHTML='<div class="exercise"><div class="row spread topbar">'+btn("‹ Runde verlassen","quit","button subtle")+'<span class="pill">'+esc(session.title)+'</span></div><div class="row spread small"><strong>'+Math.min(session.answeredFirst,session.total)+' / '+session.total+' reguläre Aufgaben</strong><span class="muted">'+(item.repeat?"Fehlerwiederholung":"Aufgabe "+(session.answeredFirst+(a?0:1))+'</span></div>')+(item.repeat?"</span></div>":"")+progress(percent(session.answeredFirst,session.total))+
 '<section class="card question"><div class="row spread"><span class="eyebrow">LEVEL '+q.level+' · '+esc(labels[q.group])+'</span><span class="pill">'+(type?"EINGABE":listen?"HÖREN":"AUSWAHL")+'</span></div><p class="small muted" style="margin-top:18px">'+instruction+'</p><div class="prompt" lang="fr">'+displayPrompt(q)+'</div><p class="translation">'+esc(q.de)+'</p>'+
 (listen?btn("◖ Satz anhören","speak","button secondary"):"")+
 (!a?'<div class="row">'+btn(hintOpen?"Hinweis ausblenden":"Hinweis anzeigen","hint","button subtle")+'</div>'+(hintOpen?'<div class="hint">'+esc(q.hint)+'</div>':""):"")+
 controls+feedback+
 '<div class="next">'+(a?btn(session.index===session.queue.length-1?"Ergebnis anzeigen":"Weiter","next","button full"):btn("Weiß ich nicht","skip","button subtle"))+'</div></section><p class="small muted" style="text-align:center">Lernstand wird nach jeder Antwort gespeichert.</p>'+storageNotice()+'</div>';
 const form=document.getElementById("answer-form");if(form)form.addEventListener("submit",e=>{e.preventDefault();submit(document.getElementById("answer-input").value);});
}
function nextQuestion(){
 if(!session||!session.answered)return;
 session.index++;
 if(session.index>=session.queue.length){go("result");return;}
 loadQuestion();renderQuiz();
}
function renderResult(){
 const score=ratio(session.correctFirst,session.answeredFirst);
 main.innerHTML='<div class="exercise">'+heading("RUNDE ABGESCHLOSSEN","Bien joué !","Du hast die Trainingsrunde beendet. Der Lernstand wurde aktualisiert.")+
 '<div class="card hero"><div><div class="eyebrow">ERSTER VERSUCH</div><h2>'+score+' % richtig</h2><p>'+session.correctFirst+' von '+session.answeredFirst+' regulären Aufgaben korrekt beantwortet.</p></div><div class="ring"><b>'+score+'%</b></div></div>'+
 metrics([[session.answeredFirst,"Aufgaben"],[session.repeated,"Fehlerwiederholungen"],[todayCount(),"Heute gelernt"]])+
 '<div class="card setup"><h3>Was kommt als Nächstes?</h3><p class="muted">Richtige Antworten werden mit wachsenden Abständen wiederholt. Falsch beantwortete Aufgaben sind sofort wieder fällig – oder morgen, wenn die Fehlerwiederholung gelang.</p><div class="stack">'+btn("Noch eine Runde","again","button full")+btn("Zum Lernfortschritt","stats","button secondary full")+btn("Zur Übersicht","back","button secondary full")+'</div></div></div>';
}
function renderStats(){
 const rr=records(),total=rr.reduce((s,[id,r])=>s+r.attempts,0),right=rr.reduce((s,[id,r])=>s+r.correct,0);
 const days=Array.from({length:7},(_,i)=>after(i-6)),dayValues=days.map(d=>state.daily[d]?.ids.length||0);
 const max=Math.max(1,state.settings.goal,...dayValues);
 const weakest=lessons.map(l=>{const r=rr.filter(([id])=>byId[id].level===l.id),a=r.reduce((s,[id,x])=>s+x.attempts,0),c=r.reduce((s,[id,x])=>s+x.correct,0);return {l,a,c};}).filter(x=>x.a>0).sort((a,b)=>(a.c/a.a)-(b.c/b.a))[0];
 main.innerHTML=heading("DEIN LERNFORTSCHRITT","Fortschritt","Miss nicht nur die Antworten, sondern auch, welche Formen nach einer Pause wieder abrufbar bleiben.")+
 metrics([[total?ratio(right,total)+" %":"–","Trefferquote"],[seen(),"Kennengelernt"],[secure(),"Gefestigt"]])+
 '<div class="section-title"><h2>Letzte 7 Tage</h2><span class="small muted">Unterschiedliche Aufgaben / Tag</span></div><div class="card"><div class="chart">'+days.map((d,i)=>'<div class="bar-group" title="'+d+': '+dayValues[i]+' Aufgaben"><div class="bar-wrap"><span style="height:'+percent(dayValues[i],max)+'%" aria-label="'+dayValues[i]+' Aufgaben"></span></div><small>'+d.slice(8)+'.'+d.slice(5,7)+'. · '+dayValues[i]+'</small></div>').join("")+'</div><p class="muted small" style="margin:15px 0 0">Tagesziel: '+state.settings.goal+' unterschiedliche Aufgaben. Wiederholungen derselben Aufgabe am selben Tag zählen dafür nur einmal.</p></div>'+
 '<div class="section-title"><h2>Nach Kapitel</h2></div><div class="card">'+lessons.map(l=>'<div class="stat-row"><div><strong>'+esc(l.title)+'</strong><div class="mini muted">'+secure(l.id)+' gefestigt</div></div>'+progress(percent(seen(l.id),countLevel(l.id)))+'<span>'+seen(l.id)+' / '+countLevel(l.id)+'</span></div>').join("")+'</div>'+
 '<div class="section-title"><h2>Empfehlung</h2></div><div class="card"><h3>'+(weakest?esc(weakest.l.title):"Beginne mit den Artikeln")+'</h3><p class="muted">'+(weakest?"Niedrigste bisherige Trefferquote: "+ratio(weakest.c,weakest.a)+" % (inklusive Wiederholungen).":"Noch keine Antworten ausgewertet.")+'</p>'+btn("Kapitel trainieren","setup","button secondary",'data-level="'+(weakest?weakest.l.id:1)+'"')+'</div><p class="notice">Als gefestigt gilt eine Aufgabe ab Lernstufe 4 (mindestens vier erfolgreiche, über mehrere Tage verteilte Abrufe ohne erneuten Fehler). Dies ist ein Lernindikator, kein Nachweis dauerhafter Beherrschung.</p>';
}
function renderSettings(){
 main.innerHTML=heading("DEINE APP","Einstellungen","Passe den Trainer an deinen Alltag an und sichere deine Lerndaten.")+storageNotice()+
 '<section class="card"><h3>Training</h3><div class="control"><label for="goal">Tagesziel (unterschiedliche Aufgaben)</label><select data-setting="goal" id="goal">'+[5,10,15,20,30].map(n=>'<option value="'+n+'" '+(state.settings.goal===n?"selected":"")+'>'+n+'</option>').join("")+'</select></div>'+
 '<div class="control"><label for="length">Standard-Rundenlänge</label><select data-setting="length" id="length">'+[5,10,15,20,30].map(n=>'<option value="'+n+'" '+(state.settings.length===n?"selected":"")+'>'+n+'</option>').join("")+'</select></div>'+
 '<div class="control"><label for="mode">Standard-Aufgabentyp</label><select id="mode" data-setting="mode">'+MODES.map(m=>'<option value="'+m[0]+'" '+(state.settings.mode===m[0]?"selected":"")+'>'+m[1]+'</option>').join("")+'</select></div>'+
 '<div class="control"><label for="rate">Sprechtempo</label><select id="rate" data-setting="rate">'+[[.65,"Langsam"],[.85,"Moderat"],[1,"Normal"]].map(([n,s])=>'<option value="'+n+'" '+(state.settings.rate===n?"selected":"")+'>'+s+'</option>').join("")+'</select></div>'+
 '<label class="row"><input type="checkbox" id="showHint" '+(state.settings.showHint?"checked":"")+'> Hinweise standardmäßig anzeigen</label><p class="small muted">Französische Audioausgabe benötigt eine vom Gerät bereitgestellte französische Stimme. Offline-Verfügbarkeit ist vom Gerät abhängig.</p>'+btn("Sprachausgabe testen","voice-test","button secondary")+'</section>'+
 '<div class="section-title"><h2>Datensicherung</h2></div><section class="card"><p class="muted">Speichere eine JSON-Sicherung und importiere sie später auf demselben oder einem anderen Gerät. Import ersetzt den vorhandenen Lernstand.</p><div class="stack">'+btn("Lernstand exportieren","export","button secondary full")+btn("Lernstand importieren","import","button secondary full")+'<input id="import-file" class="skip" type="file" accept=".json,application/json">'+btn("Lernstand zurücksetzen","reset","button secondary danger full")+'</div></section>'+
 '<div class="section-title"><h2>Installation</h2></div><section class="card"><p>Einmal online über HTTPS in Safari öffnen. Danach: Teilen → Zum Home-Bildschirm hinzufügen. Starte die App online vom Home-Bildschirm, warte auf den geladenen Offline-Cache und teste im Flugmodus.</p><p id="cache-state" class="notice">Offline-Status wird geprüft …</p><p class="small muted">Der Lernstand wird im Gerätespeicher des Browsers gesichert. Ein Export schützt vor Verlust durch Löschen von Website-Daten oder Gerätewechsel.</p></section>'+
 '<div class="section-title"><h2>Quellen & Lernmethode</h2></div><section class="card"><ul class="quiet-list sources"><li><a href="https://eduscol.education.gouv.fr/sites/default/files/document/guide-la-grammaire-du-francais-terminologie-grammaticale-67998.pdf" target="_blank" rel="noopener">Ministère de l’Éducation nationale: Terminologie grammaticale</a>, S. 30–32 und 107–114.</li><li><a href="https://vitrinelinguistique.oqlf.gouv.qc.ca/24157/la-grammaire/les-determinants/determinants-possessifs/mon-ton-et-son-devant-des-mots-feminins" target="_blank" rel="noopener">OQLF: mon, ton, son vor femininen Wörtern</a>.</li><li><a href="https://doi.org/10.1111/j.1467-9280.2006.01693.x" target="_blank" rel="noopener">Roediger &amp; Karpicke (2006)</a> – aktiver Wissensabruf.</li><li><a href="https://doi.org/10.1037/0033-2909.132.3.354" target="_blank" rel="noopener">Cepeda et al. (2006)</a> – zeitlich verteiltes Lernen.</li></ul><p class="small muted">Die konkrete Folge 1 / 3 / 7 / 14 / 30 / 60 Tage ist eine pragmatische Implementierungsentscheidung und keine exakt validierte optimale Lernkurve für französische Determinanten.</p></section>';
 document.querySelectorAll("[data-setting]").forEach(el=>el.onchange=e=>{const k=el.dataset.setting;state.settings[k]=k==="mode"?el.value:Number(el.value);save();});
 document.getElementById("showHint").onchange=e=>{state.settings.showHint=e.target.checked;save();};
 document.getElementById("import-file").onchange=importFile;
 showCacheState();
}
async function showCacheState(){
 const el=document.getElementById("cache-state");if(!el)return;
 if(!("serviceWorker" in navigator)||!window.isSecureContext){el.textContent="Offline-Cache benötigt eine HTTPS-Adresse (z. B. GitHub Pages).";return;}
 try{const reg=await navigator.serviceWorker.getRegistration();el.textContent=reg?.active?"Offline-Cache aktiv – bitte zusätzlich im Flugmodus testen.":"Offline-Cache wird beim ersten Online-Aufruf eingerichtet."; }catch(e){el.textContent="Offline-Cache konnte nicht geprüft werden.";}
}
function exportState(){
 const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="determinanten-lernstand-"+dateKey()+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
async function importFile(e){
 const f=e.target.files[0];if(!f)return;
 try{if(f.size>10000000)throw Error("Die Datei ist größer als 10 MB.");const next=sanitized(JSON.parse(await f.text()),true);
  if(!confirm("Vorhandenen Lernstand durch die Sicherung ersetzen?"))return;state=next;save();renderSettings();alert("Lernstand importiert.");
 }catch(ex){alert("Import fehlgeschlagen: "+ex.message);}finally{e.target.value="";}
}
function go(next){
 if("speechSynthesis" in window)speechSynthesis.cancel();view=next;
 for(const n of document.querySelectorAll("[data-view]")){n.classList.toggle("active",n.dataset.view===view||(view==="setup"||view==="quiz"||view==="result")&&n.dataset.view==="home");}
 ({home:renderHome,learn:renderLearn,setup:renderSetup,quiz:renderQuiz,result:renderResult,stats:renderStats,settings:renderSettings}[view]||renderHome)();
 window.scrollTo(0,0);main.focus({preventScroll:true});
}
function canLeave(){return view!=="quiz"||!session||confirm("Diese Runde beenden? Bereits beantwortete Aufgaben bleiben gespeichert.");}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-view]");if(nav){if(canLeave())go(nav.dataset.view);return;}
 const b=e.target.closest("[data-action]");if(!b||b.disabled)return;
 switch(b.dataset.action){
 case "setup":openSetup(Number(b.dataset.level));break;
 case "recommended":if(dueQuestions().length)openSetup(0,"due");else {const l=lessons.find(l=>seen(l.id)<countLevel(l.id));openSetup(l?.id||0);}break;
 case "due":openSetup(0,"due");break;
 case "errors":openSetup(0,"errors");break;
 case "mode":setupMode=b.dataset.mode;renderSetup();break;
 case "begin":startSession();break;
 case "choice":submit(session.choices[Number(b.dataset.choice)]);break;
 case "skip":submit("",true);break;
 case "hint":hintOpen=!hintOpen;{const input=document.getElementById("answer-input");const val=input?.value;renderQuiz();if(input&&val)document.getElementById("answer-input").value=val;}break;
 case "speak":speech(session.q.full);break;
 case "next":nextQuestion();break;
 case "again":startSession();break;
 case "stats":go("stats");break;
 case "quit":if(canLeave())go("home");break;
 case "back":go("home");break;
 case "voice-test":speech("Bonjour ! Voici mon livre. Quelle belle journée !");break;
 case "export":exportState();break;
 case "import":document.getElementById("import-file").click();break;
 case "reset":if(confirm("Wirklich alle Lernstände und Einstellungen auf diesem Gerät löschen?")){state=blankState();save();renderSettings();}break;
 }
});
document.addEventListener("keydown",e=>{
 if(view!=="quiz"||session.answered||session.currentMode==="type"||e.target.matches("input,textarea,button,select"))return;
 if(["1","2","3","4"].includes(e.key)){const choice=session.choices[Number(e.key)-1];if(choice){e.preventDefault();submit(choice);}}
});
if("serviceWorker" in navigator&&window.isSecureContext){navigator.serviceWorker.register("./sw.js").then(()=>{navigator.serviceWorker.ready.then(showCacheState);}).catch(()=>{});}
go("home");
// Test-only access without storing data outside the browser.
window.DET_TEST={normalize,optionsFor,sanitized,dateKey,after};
})();
