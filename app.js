const $=id=>document.getElementById(id)
const app=$('app'),modal=$('modal')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
expandBank([...db.flatMap(d=>d.sets),...additional.sets]);db.push(engineering,expansion,moreEmployers)
const order=['critical','numerical','verbal','patterns','judgement','probability','mental','code',...Object.keys(spec)]
const sets=[...db.flatMap(d=>d.sets),...additional.sets].sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))
sets.push(visualSet,shapes,matrices)
const byId=Object.fromEntries(sets.map(s=>[s.id,s]))
const firms=db.flatMap(d=>d.firms).map(f=>f[0]==='Deloitte'?[f[0],f[1],...additional.firms[0].slice(2)]:f)
firms.find(f=>f[0]==='HSBC')[4]='https://www.hsbc.com/careers/students-and-graduates/application-guide'
firms.sort((a,b)=>a[0].localeCompare(b[0],'en'))
const normalise=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')
const industries=['All','Law','Banking','Finance','Quant','Tech','Engineering','Consulting','Consumer']
let discipline=''
const skills={Consumer:["numerical","judgement","verbal"],Consulting:['numerical','patterns','verbal','judgement'],Engineering:Object.keys(disciplines),Law:['critical','verbal','judgement'],Banking:['numerical','verbal','patterns','judgement','code','probability'],Finance:['numerical','patterns','judgement','verbal'],Quant:['probability','mental','code','numerical','patterns'],Tech:['code','patterns','judgement']}
const subtitles=['Watson Glaser · Five reasoning skills','SHL style · Tables, rates and percentages','SHL style · True, false or cannot say','SHL style · Logic and sequences','Work scenarios · Priorities and communication','Quant interviews · Odds and expected value','Speed drill · Fresh numbers each round','Tech interviews · Algorithms and tracing']
subtitles.push(...Object.keys(spec).map(k=>disciplines[k][1]))
const icons=[
'<circle cx="11" cy="14" r="8"/><circle cx="19" cy="14" r="8"/>',
'<path d="M4 25V15h5v10zM13 25V5h5v20zM22 25V10h5v15z"/>',
'<path d="M4 6h22v15H14l-6 5v-5H4zM9 11h12M9 16h7"/>',
'<circle cx="8" cy="8" r="4"/><path d="M17 4h8v8h-8zM4 25l5-9 5 9zM21 16l5 5-5 5-5-5z"/>',
'<path d="M15 26V4M5 8h20M4 18l4-10 4 10a5 5 0 01-8 0M18 18l4-10 4 10a5 5 0 01-8 0M9 26h12"/>',
'<rect x="4" y="4" width="22" height="22" rx="5"/><path stroke-width="3" d="M10 10h.1M20 20h.1M15 15h.1M10 20h.1M20 10h.1"/>',
'<path d="M4 9h9M8.5 4v10M18 9h9M5 19l7 7M5 26l7-7M18 20h9M18 25h9"/>',
'<path d="M10 8l-7 7 7 7M20 8l7 7-7 7M17 4l-4 22"/>']
icons.push(
 '<circle cx="15" cy="15" r="9"/><circle cx="15" cy="15" r="4"/><path d="M15 2v4m0 18v4M2 15h4m18 0h4M6 6l3 3m12 12 3 3M6 24l3-3M21 9l3-3"/>',
 '<path d="M15 2q3 1 3 10l10 7v2l-10-3-1 6 4 3H9l4-3-1-6-10 3v-2l10-7q0-9 3-10z"/>',
 '<path d="M10 3h10M12 3v8L4 25q0 2 3 2h16q3 0 3-2l-8-14V3M9 17h12M14 22h1"/>',
 '<path d="M2 16h26M4 16v10m22-10v10M8 16V5m14 11V5M2 14l6-9q7 15 14 0l6 9M6 26h18"/>',
 '<path d="M18 2 5 17h9l-2 11 13-16h-9z"/>')
subtitles.push("Drag and drop · Pie charts, shapes, calendars and deduction")
icons.push('<path d="M14 3v13h13A12 12 0 1 1 14 3ZM18 2v10h10A11 11 0 0 0 18 2Z"/>')
subtitles.push('Visual reasoning · Click to colour nested shapes','Visual reasoning · Find the missing tile')
icons.push('<path d="M3 3h24v24H3zM15 6l9 8-4 9H10L6 14Z"/>','<path d="M3 3h24v24H3zM11 3v24M19 3v24M3 11h24M3 19h24"/>')
function icon(i){return `<span class=icon style="background:${['#ffe1cf','#dfebff','#e4edda','#eee3ff','#fbeac1','#e2e9f0','#f8dfde','#d7eeed','#f9e5ca','#dbe9f7','#dcebd5','#eddff6','#fff0bd','#ffe3d1','#dfebff','#e4edda'][i]}"><svg width=29 height=29 viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden=true>${icons[i]}</svg></span>`}
function art(){
let blocks=''
for(let i=0;i<8;i++){
 const x=22+i*42,y=232-i*23
 blocks+=`<g transform="translate(${x} ${y})"><path fill="#fffef7" d="M0 0l42-14 100 34-42 14z"/><path fill="#e0ded4" d="M100 34l42-14v224h-42z"/><path fill="url(#hatch)" d="M0 0l100 34v224H0z"/></g>`
}
return `<svg viewBox="0 0 480 250" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#99988c"/></pattern><pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#eeede4"/><path d="M1 0v5" stroke="#68695e" stroke-width=".85"/></pattern></defs><path fill="url(#dots)" d="M92 10h388v240H92z"/><circle cx="219" cy="109" r="74" fill="#ff5a24"/><g stroke="#242623" stroke-width="1.3" stroke-linejoin="round">${blocks}</g></svg>`
}
let industry='All',query='',page='practice',session=null,timer=null,historyList=[],persistent=true
try{historyList=JSON.parse(localStorage.getItem('counsel-attempts-v1')||'[]');if(!Array.isArray(historyList))historyList=[]}catch{persistent=false}
function save(){try{localStorage.setItem('counsel-attempts-v1',JSON.stringify(historyList))}catch{persistent=false}}
function route(){
 stopMock()
 if(session){clearInterval(timer);session=null}
 modal.close()
 const target=firms.find(f=>encodeURI(slug(f[0]))===location.hash)
 page=target?'firms':['firms','progress','sources'].includes(location.hash.slice(1))?location.hash.slice(1):'practice'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+page))
 document.title='Counsel — '+({practice:'Assessment practice',firms:'Firm directory',progress:'Progress',sources:'Sources'})[page]
 query=''
 if(target){showMock(target);return}
 if(['#matrix','#sections'].includes(location.hash)){industry='All';query=byId[location.hash.slice(1)].title.toLowerCase()}
 if(location.hash==='#visual'){industry='All';query='visual reasoning'}
 if(location.hash==='#engineering'){industry='Engineering';discipline=''}
 if(page==='progress')progress()
 else if(page==='sources')sources()
 else library()
 window.scrollTo(0,0)
}
function library(){
 app.innerHTML=(page==='practice'?`<div class=hero>${art()}<span class=eyebrow>Graduate recruitment</span><h1>Assessment practice</h1><p><a class=inline href="#visual">Visual reasoning</a> or <a class=inline href="#firms">try a firm mock →</a><br>Practise at your own pace or against the clock.</p></div>`:`<div class=page><h1>Firm mocks</h1><p>Rehearse a hiring process at one of ${firms.length} employers. Each guide links to the employer’s own hiring information.</p><p class=quiet>Search for a role or stage, such as video, SQL or case study. Practice plans are independent. Check your invitation for the exact format.</p></div>`)+`
 <div class="tools flex"><div class=chipline id=filters></div><label class=search><svg width=18 height=18 viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M12 12l6 6"/></svg><input id=search type=search placeholder="Search firms, roles or tests" aria-label="Search firms, roles or tests" oninput="query=this.value.trim().toLowerCase();renderList()"></label></div><div id=branches></div><div id=list></div>`
 $('search').value=query;filtersDraw();renderList()
}
function filtersDraw(){$('filters').innerHTML=industries.map(s=>`<button class="${industry===s?'on':''}" aria-pressed="${industry===s}" onclick="if(['visual reasoning','shape sequences','3×3 shape matrices'].includes(query)){query='';$('search').value=''}industry='${s}';discipline='';filtersDraw();renderList()">${s}</button>`).join('')}
function renderList(){
 $('branches').innerHTML=industry==='Engineering'?'<div class="chipline disciplines">'+['',...Object.keys(disciplines)].map(d=>`<button class="${discipline===d?'on':''}" aria-pressed="${discipline===d}" onclick="discipline='${d}';renderList()">${d?disciplines[d][0]:'All disciplines'}</button>`).join('')+'</div>':''
 const match=x=>normalise(x).includes(normalise(query)),allowed=f=>industry==='Engineering'?(f[1]==='Engineering'||(f[1]==='Tech'&&f[5].includes('code')))&&(!discipline||f[5].includes(discipline)):industry==='All'||f[1]===industry
 const relevant=firms.filter(f=>allowed(f)&&match(f.slice(0,page==='firms'?4:3).join(' ')))
 let html=''
 if(page==='practice'){
 const rows=sets.map((s,i)=>{
 if(industry==='Engineering'&&(s.id==='visual'||discipline&&s.id!==discipline))return ''
 if(!['visual','matrix','sections'].includes(s.id)&&industry!=='All'&&!skills[industry].includes(s.id))return ''
 if(!match((disciplines[s.id]?.[0]||'')+' '+s.title+' '+subtitles[i]+' '+s.description)&&!relevant.some(f=>f[5].includes(s.id)))return ''
 return `<button class=item onclick="setup('${s.id}')"><span class=label>${icon(i)}<span><b>${s.title}</b><p>${subtitles[i]}</p></span></span><span>${s.id==='mental'?24:s.questions.length} questions</span><span>${s.minutes} min</span><span class=launch>Practise <i>→</i></span></button>`
 }).join('')
 if(query&&relevant.length&&relevant.length<5)html+=relevant.map(f=>`<div class="flex review"><b>${esc(f[0])}</b>${mockLink(f[0])}</div>`).join('')
 if(industry==='Engineering'&&discipline&&!query)html+=relevant.map(f=>`<div class="flex review"><b>${esc(f[0])}</b>${mockLink(f[0])}</div>`).join('')
 if(rows)html+=`<div class=head><span>Assessment</span><span>Length</span><span>Timed round</span><span></span></div>`+rows
 if((industry==='Law'||industry==='All')&&(!query||match('law counsel friday launch commercial pricing')))html+=`<div class="ctaRow flex"><div><small>LAW / CASE STUDY</small><h3>Friday launch</h3><p>Advise a music venue on three pricing decisions and prepare a portfolio.</p></div><a class=black href="counsel.html">Open simulation ↗</a></div>`
 }else{
 const matches=firms.filter(f=>allowed(f)&&(relevant.includes(f)||f[5].some(id=>match(byId[id].title+' '+subtitles[order.indexOf(id)]))))
 const rows=matches.map(([name,sector,role,desc,url,ids])=>`<article class=card><small>${sector} / ${esc(role)}</small><h2>${esc(name)}</h2><p>${esc(desc)}</p><div class="flex firmActions">${mockLink(name)}<a href="${esc(url)}" target=_blank rel=noopener>Hiring guide ↗</a></div><details style="width:100%;padding:12px;margin:6px 0"><summary>Mock plan · ${routes[name].reduce((sum,t)=>sum+t.min,0)} min</summary>${routes[name].map(t=>`<p class=quiet>${esc(t.name)} · ${t.min} min</p>`).join('')}<p class=quiet>Individual rehearsal · Open responses are self-reviewed.</p></details><small>Suggested practice</small><div class=chipline>${ids.map(id=>`<button onclick="setup('${id}')">${byId[id].title} →</button>`).join('')}</div></article>`).join('')
 if(rows)html=`<div class="flex jump"><span role=status>${matches.length} of ${firms.length} employers</span><select aria-label="Jump to employer" onchange="if(this.value)location.hash=this.value"><option value="">Jump to a mock…</option>${matches.map(f=>'<option value="'+esc(slug(f[0]))+'">'+esc(f[0])+'</option>').join('')}</select></div><div class=cards>${rows}</div><button class=border onclick="scrollTo(0,0)">Back to filters ↑</button>`
 }
 $('list').innerHTML=html||'<div class=empty><h2>No matches</h2><p>Try a different firm or skill.</p><button class=border onclick="industry=\'All\';query=\'\';library()">Clear filters</button></div>'
}
function sources(){
 app.innerHTML=`<div class="play sources"><h1>Sources</h1><p>We reviewed these provider and employer guides in December 2026. Hiring stages can differ by location, programme and intake. Check the invitation for your role.</p><h2>How practice works</h2><p>All questions are original. Watson Glaser and SHL are references to skill families. Our multiple-choice sets, suggested times and raw scores are independent of official tests. There is no percentile conversion or pass mark.</p><p>Each correct answer earns one point. Skipped questions and timeouts score zero. Judgement answers reflect a suggested approach. Coding questions test reasoning without running code.</p><h2>Firm mocks</h2><p>Our mock stages combine public guidance with original prompts. Technical warm-ups are practice choices, not confirmed employer exams. Video, group and interview tasks use individual written rehearsal. Only multiple-choice responses count towards accuracy.</p><h2>Test providers and learning resources</h2>${db.flatMap(d=>d.sources||[]).map(([a,b])=>`<a href="${esc(b)}" target=_blank rel=noopener>${esc(a)} ↗</a>`).join('')}<h2>Employer guides</h2>${firms.map(([a,b,c,d,e])=>`<a href="${esc(e)}" target=_blank rel=noopener>${esc(a)} · ${esc(c)} ↗</a>`).join('')}</div>`
}
function shuffle(arr){let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function arrange(q){
 if(q[6])return q
 if(q[3].length<4||q[0]==='Inference')return q
 const opts=shuffle(q[3])
 return [...q.slice(0,3),opts,opts.indexOf(q[3][q[4]]),q[5]]
}
function setup(id,qs){
 if(mock){location.hash='practice';window.addEventListener('hashchange',()=>setup(id,qs),{once:true});return}
 if(session){if(!confirm('Leave this round? Unfinished answers will be lost.'))return;route()}
 const s=byId[id]||{title:qs?'Review mistakes':'Quick practice',description:qs?'Revisit unanswered and incorrect questions from this attempt.':'Try one question each from five randomly selected assessments.',minutes:qs?Math.max(2,qs.length):5}
 const questions=qs?.slice()|| (id==='mixed'?shuffle(sets).slice(0,5).map(x=>shuffle(x.id==='mental'?mental():x.questions)[0]):id==='mental'?shuffle(mental()):shuffle(s.questions))
 modal.innerHTML=`<div class=flex><small>${questions.length} QUESTIONS</small><button class=close aria-label="Close" onclick="modal.close()">×</button></div><h2>${esc(s.title)}</h2><p>${esc(s.description)}</p>${questions.length>10?'<label>Round length <select id=lengthChoice><option value="'+questions.length+'">Full bank · '+questions.length+'</option><option value="10">10 questions</option><option value="5">5 questions</option></select></label>':''}<label><input name=mode type=radio checked value=study> Study<small>Check each answer and see the reasoning.</small></label><label><input type=radio name=mode value=timed> Timed · <span id=limit>${s.minutes}</span> min<small>Review answers at the end. The timer runs continuously.</small></label><button class=black id=start>Start practice →</button>`
 if($('lengthChoice'))$('lengthChoice').onchange=e=>$('limit').textContent=Math.ceil(s.minutes*Number(e.target.value)/questions.length)
 $('start').onclick=()=>{
 const timed=modal.querySelector('input:checked').value==='timed'
 const n=Number($('lengthChoice')?.value||questions.length),minutes=Math.ceil(s.minutes*n/questions.length)
 questions.splice(n);questions.forEach((q,i)=>questions[i]=arrange(q))
 session={title:s.title,id,questions,answers:questions.map(()=>-1),checked:[],idx:0,timed,start:Date.now(),end:timed?Date.now()+minutes*60000:null}
 modal.close();play()
 if(timed)timer=setInterval(tick,250)
 }
 modal.showModal()
}
function time(n){return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function tick(){
 if(!session||!session.timed)return
 const seconds=Math.ceil((session.end-Date.now())/1000)
 if(seconds<=0){finish(true);return}
 $('timer').textContent=time(seconds)
}
function play(){
 const s=session,i=s.idx,[label,ctx,q,opts,k,why]=s.questions[i],p=s.answers[i],done=s.checked[i],last=i===s.questions.length-1
 app.innerHTML=`<div class=play><div class=flex><button class=link onclick="leave()">← Exit</button><b>${esc(s.title)}</b><span class=mono id=timer>Study</span></div><div class=bar><div style="width:${100*(i+1)/s.questions.length}%"></div></div><small>Question ${i+1} of ${s.questions.length} · ${esc(label)}</small>${ctx?`<div class=context style="${label==='Matrix'?'font-family:monospace':''}">${esc(ctx)}</div>`:''}<h2>${esc(q)}</h2>${s.questions[i][6]?'<div id=board></div>':opts.map((o,j)=>`<button class="answer ${done?(k===j?'yes':p===j?'no':''):p===j?'selected':''}" aria-pressed="${p===j}" ${done?'disabled':''} onclick="choose(${j})"><span>${'ABCDEF'[j]}</span>${esc(o)}</button>`).join('')}${done?`<div role=status class="${p===k?'yes':'no'}"><b>${p===k?'Correct':s.questions[i][6]?.kind==='matrix'?'Correct tile · '+'ABCD'[k]:s.questions[i][6]?'Correct placement · '+esc(opts[0])+'':'Correct answer · '+'ABCDEF'[k]}</b><br>${esc(why)}</div>`:''}<div class=actions>${i?'<button class=border onclick="move(-1)">Previous</button>':''}${!s.timed&&!done?`<button class=black id=check ${p<0?'disabled':''} onclick="session.checked[session.idx]=true;play();document.querySelector('[role=status]').scrollIntoView({block:'nearest'})">Check answer</button>`:`<button class=black id=next onclick="move(1)">${last?'Finish round':p<0?'Skip':'Next question'} →</button>`}</div>${s.timed?`<p class=quiet><span id=left>${s.answers.filter(x=>x<0).length}</span> unanswered · You can go back before finishing.</p>`:''}</div>`
 if(s.questions[i][6])renderBoard(s,i,done)
 tick()
}
function leave(){if(confirm('Exit without saving this round?'))route()}
function choose(j){const s=session;if(s.checked[s.idx])return;s.answers[s.idx]=j;play();document.querySelectorAll('.answer')[j]?.focus({preventScroll:true})}
function move(delta){
 const s=session
 if(s.idx+delta===s.questions.length){
 if(s.answers.includes(-1)&&!confirm('Finish with unanswered questions? These will score zero.'))return
 finish(false)
 }else{s.idx+=delta;play();scrollTo(0,0)}
}
function finish(expired){
 clearInterval(timer)
 const s=session;session=null
 s.score=s.questions.filter((q,i)=>q[4]===s.answers[i]).length
 s.date=Date.now();s.elapsed=Math.round((Math.min(s.end||s.date,s.date)-s.start)/1000);s.expired=expired
 historyList.unshift(s);historyList.length=Math.min(historyList.length,50);save();results(0)
}
function results(n){
 const s=historyList[n],missed=s.questions.filter((q,i)=>q[4]!==s.answers[i])
 app.innerHTML=`<div class=play><small>${s.expired?'Time expired':'Round complete'} · ${s.timed?'Timed':'Study'} · ${time(s.elapsed)}</small><h2>${esc(s.title)}</h2><div class=stat>${s.score} / ${s.questions.length} correct</div><p>${s.answers.filter(x=>x<0).length} unanswered · ${Math.round(s.score/s.questions.length*100)}% accuracy</p><div class=actions><button class=border onclick="route()">Back</button><button class=border onclick="progress()">Progress</button>${missed.length?'<button class=black id=retry>Retry missed →</button>':'<button class=black onclick="setup(\'mixed\')">Quick practice →</button>'}</div><br><h3>Answer review</h3>${s.questions.map(([label,ctx,q,o,k,why],i)=>`<details ${k!==s.answers[i]?'open':''}><summary>${i+1}. ${esc(label)} · ${k===s.answers[i]?'Correct':s.answers[i]<0?'Unanswered':'Incorrect'}</summary>${ctx?`<div class=context>${esc(ctx)}</div>`:''}<p>${esc(q)}</p>${s.questions[i][6]?.kind?puzzle(s.questions[i][6],s.questions[i][6].kind==='matrix'?s.answers[i]:s.boards?.[i]||[0,0,0]):s.questions[i][6]?diagram(s.questions[i][6]):''}<p>Your answer · ${esc(s.questions[i][6]&&s.boards?.[i]?displayAnswer(s.questions[i][6],s.boards[i]):o[s.answers[i]]??'Skipped')}</p><b>Answer · ${esc(o[k])}</b><p>${esc(why)}</p></details>`).join('')}</div>`
 if(missed.length)$('retry').onclick=()=>setup('retry',missed)
 scrollTo(0,0)
}
function progress(){
 if(page!=='progress'){location.hash='progress';return}
 const total=historyList.reduce((x,s)=>x+s.questions.length,0),correct=historyList.reduce((x,s)=>x+s.score,0)
 app.innerHTML=`<div class=play><h1>Progress</h1>${mockHistory()?'<h2>Firm mocks</h2>'+mockHistory():''}<h2>Practice rounds</h2><p>${persistent?'Your last 50 rounds are saved in this browser.':'Storage unavailable. Results last for this session only.'}</p>${total?`<div class="panel flex"><div><div class=stat>${historyList.length}</div>Rounds</div><div><div class=stat>${correct}/${total}</div>Correct</div><div><div class=stat>${Math.round(100*correct/total)}%</div>Accuracy</div></div><h2>Recent rounds</h2>${historyList.map((s,i)=>`<div class="review flex"><div><b>${esc(s.title)}</b><p class=quiet>${new Date(s.date).toLocaleDateString('en-GB')} · ${s.timed?'Timed':'Study'} · ${s.score}/${s.questions.length}</p></div><button class=border onclick="results(${i})">Review →</button></div>`).join('')}<br><button class=textlink onclick="if(confirm('Clear all saved rounds on this browser?')){historyList=[];save();progress()}">Clear practice rounds</button>`:'<div class=empty><h2>No rounds yet</h2><p>Your first result will appear here.</p><a href="#practice" class=black>Browse assessments →</a></div>'}</div>`
 scrollTo(0,0)
}
window.addEventListener('hashchange',route)
document.querySelectorAll('header a,footer a').forEach(a=>a.addEventListener('click',e=>{
 if(session&&!confirm('Leave this unfinished round?')){e.preventDefault();return}
 if(location.hash===a.hash){e.preventDefault();route()}
}))
window.addEventListener('beforeunload',e=>{if(session){e.preventDefault();e.returnValue=''}})
route()
