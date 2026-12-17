const mockKey='counsel-mock-v1:'
let mock=null,mockTimer=null,memory={},storageOK=true
const slug=name=>'#mock-'+name.toLowerCase().replaceAll(' ','-')
const getMock=name=>{
 if(memory[name])return memory[name]
 try{return JSON.parse(localStorage.getItem(mockKey+name))}catch{storageOK=false;return null}
}
function storeMock(){
 memory[mock.name]=mock
 try{localStorage.setItem(mockKey+mock.name,JSON.stringify(mock))}catch{storageOK=false}
 if($('saved'))$('saved').textContent=storageOK?'Saved on this device':'Storage unavailable · Keep this tab open'
}
function mockLink(name){
 const saved=getMock(name)
 return `<a class="black mocklink" href="${slug(name)}">${saved?saved.index===routes[name].length?'Review mock':'Resume mock':'Firm mock'} →</a>`
}
function mockHistory(){
 return firms.filter(f=>getMock(f[0])).map(([name])=>{
 const s=getMock(name)
 return `<div class="review flex"><div><b>${name}</b><p class=quiet>${s.index} of ${routes[name].length} stages complete</p></div>${mockLink(name)}</div>`
 }).join('')
}
function stopMock(){clearInterval(mockTimer);mock=null}
function showMock(f){
 const [name,sector,role,desc,url]=f
 const plan=routes[name],last=getMock(name)
 mock=last||{name,index:0,work:[],timed:false}
 if(last&&last.work[last.index]){drawStage();return}
 if(mock.index===plan.length){mockReport();return}
 const mins=plan.reduce((a,t)=>a+t.min,0)
 app.innerHTML=`<div class=play><div class=flex><a href="#firms">← Firms</a><a class=textlink href="${esc(url)}" target=_blank rel=noopener>Employer guide ↗</a></div>
 <div class=page><span class=eyebrow>${sector} / ${esc(role)}</span><h1>${name}</h1><p>${esc(desc)}</p></div>
 <div class=flex><h2>Mock assessment</h2><small>${plan.length} stages · ${mins} min</small></div>
 <p class=quiet>Independent, shortened rehearsal. The activities and times below are our practice plan. Your actual invitation takes precedence.</p>
 ${plan.map((t,i)=>`<div class="review flex"><div><small>${i<mock.index?'✓ Completed':i===mock.index?'Up next':'Stage '+(i+1)}</small><h3>${t.name}</h3></div><span class=quiet>${t.draw?Object.values(t.draw).reduce((a,b)=>a+b)+' questions':'Self-review'} · ${t.min} min</span></div>`).join('')}
 <div class=panel>${last?`<p>${mock.timed?'Timed':'Untimed'} · Stage ${mock.index+1} of ${plan.length}</p>`:'<label><input type=checkbox id=timedMock> Time each stage</label>'}
 <p class=quiet>Timed stages run even if you leave. Take breaks between stages. Drafts stay in this browser. Use fictional details. For spoken tasks, rehearse aloud and enter notes. No audio or video is recorded and code is not executed.</p>
 <button class=black id=begin onclick="beginStage()">${last?'Start next stage':'Start mock'} →</button></div>
 ${last?'<button class=textlink onclick="clearMock()">Delete attempt</button>':''}</div>`
 scrollTo(0,0)
}
function clearMock(){
 if(!confirm('Remove this firm’s saved answers and feedback from this browser?'))return
 try{localStorage.removeItem(mockKey+mock.name)}catch{}
 delete memory[mock.name];route()
}
function drawQuestions(draw){
 return Object.entries(draw||{}).flatMap(([id,count])=>{
 let bank=id==='mental'?mental():byId[id].questions
 if(id==='critical'){
 const groups=[...new Set(bank.map(q=>q[0].toLowerCase().replace('evaluation of arguments','arguments').replace('recognition of assumptions','assumptions')))]
 const type=q=>q[0].toLowerCase().replace('evaluation of arguments','arguments').replace('recognition of assumptions','assumptions')
 const bins=groups.map(l=>shuffle(bank.filter(q=>type(q)===l)))
 return Array.from({length:count},(_,j)=>(bins[j%bins.length].length?bins[j%bins.length]:bins.find(b=>b.length)).pop())
 }
 if(id==='code'&&mock.name==='Lloyds Banking Group')return bank.slice(-3).concat(shuffle(bank.slice(0,-3)).slice(0,count-3))
 return shuffle(bank).slice(0,count)
 })
}
function beginStage(){
 if($('timedMock'))mock.timed=$('timedMock').checked
 const t=routes[mock.name][mock.index],qs=drawQuestions(t.draw).map(arrange)
 mock.work.push({qs,answers:qs.map(()=>-1),note:'',end:mock.timed?Date.now()+60000*t.min:0})
 storeMock();drawStage()
}
function drawStage(){
 clearInterval(mockTimer)
 const plan=routes[mock.name],t=plan[mock.index],w=mock.work[mock.index]
 app.innerHTML=`<div class=play><div class="flex clockline"><a href="#firms">← Save & leave</a><b>${mock.name}</b><span class=mono id=remaining>Untimed</span></div><div class=bar><div style="width:${100*mock.index/plan.length}%"></div></div>
 <small>Stage ${mock.index+1} / ${plan.length}</small><h2>${t.name}</h2><p class=quiet id=saved>${storageOK?'Saved on this device':'Storage unavailable · Keep this tab open'}</p>
 ${t.draw?w.qs.map(([l,c,q,o],i)=>`<section class=panel><small>${i+1} / ${w.qs.length} · ${esc(l)}</small>${c?`<div class=context>${esc(c)}</div>`:''}<h3>${esc(q)}</h3><br>${o.map((a,j)=>`<label class=answer><input type=radio name="q${i}" ${w.answers[i]===j?'checked':''} onchange="mock.work[mock.index].answers[${i}]=${j};storeMock()">${esc(a)}</label>`).join('')}</section>`).join(''):`<div class=context>${esc(t.prompt)}</div><label for=draft>Response or rehearsal notes</label><textarea id=draft rows=10 maxlength=5000 oninput="mock.work[mock.index].note=this.value;storeMock()">${esc(w.note)}</textarea><p class=quiet>Use anonymous examples. Compare your answer with the checklist after the final stage.</p>`}
 <button class=black id=submitStage onclick="submitStage(false)">Submit stage →</button></div>`
 scrollTo(0,0)
 if(w.end){
 const tickMock=()=>{const seconds=Math.ceil((w.end-Date.now())/1000);if(seconds<=0)submitStage(true);else $('remaining').textContent=time(seconds)}
 mockTimer=setInterval(tickMock,250);tickMock()
 }
}
function submitStage(expired){
 const w=mock.work[mock.index]
 if(!expired&&(w.qs.length?w.answers.includes(-1):!w.note.trim())&&!confirm('Submit this stage with unanswered items? You cannot edit it later.'))return
 clearInterval(mockTimer);w.expired=expired;mock.index++;storeMock()
 showMock(firms.find(f=>f[0]===mock.name))
}
function mockReport(){
 const plan=routes[mock.name],tot=mock.work.flatMap(w=>w.qs).length
 const right=w=>w.qs.filter((q,j)=>q[4]===w.answers[j]).length
 const score=mock.work.reduce((n,w)=>n+right(w),0)
 app.innerHTML=`<div class=play><div class=flex><a href="#firms">← Firms</a><button class=border onclick="printReport()">Print report</button></div>
 <h2>${mock.name} · Mock review</h2><div class=stat>${tot?score+' / '+tot+' correct':'Written review'}</div><p>${plan.length} stages complete · ${mock.timed?'Timed':'Untimed'}</p><p>Only multiple-choice items earn points. Open each stage to review the reasoning or tick the criteria your answer covered. No pass mark is inferred.</p>
 ${mock.work.map((w,i)=>{
 const t=plan[i]
 return `<details><summary>${i+1}. ${t.name} · ${w.qs.length?right(w)+'/'+w.qs.length:'Self-review'}${w.expired?' · Time up':''}</summary>
 ${w.qs.length?w.qs.map(([l,c,q,o,k,why],j)=>`<div class=review><small>${k===w.answers[j]?'Correct':w.answers[j]<0?'Skipped':'Incorrect'}</small><p class=preserve>${esc(c)}</p><b>${esc(q)}</b><p>Your choice · ${esc(o[w.answers[j]]??'Skipped')}</p><b>Answer · ${esc(o[k])}</b><p>${esc(why)}</p></div>`).join(''):`<p>${esc(t.prompt)}</p><div class="context preserve">${esc(w.note||'No response recorded')}</div>${t.rubric.map((r,j)=>`<label class=criterion><input type=checkbox ${w.checks?.[j]?'checked':''} onchange="(mock.work[${i}].checks??=[])[${j}]=this.checked;storeMock()"> ${esc(r)}</label>`).join('')}`}</details>`
 }).join('')}<div class=actions><button class=border onclick="clearMock()">Clear & restart</button><a class=black href="#progress">Progress →</a></div></div>`
 scrollTo(0,0)
}
function printReport(){document.querySelectorAll('details').forEach(d=>d.open=true);window.print()}
