const boards=[]
const visualSet={id:'visual',title:'Visual reasoning',minutes:30,description:'Drag answers into place or select an item and then its destination. Each fully correct board earns one point.',questions:boards}
function board(label,ctx,q,items,slots,key,why,extra={}){
 const v={items,slots,key,...extra}
 boards.push([label,ctx,q,[describe(v,key),'Incorrect placement'],0,why,v])
}
function describe(v,a){return a.map((x,i)=>v.items[i]+' → '+(v.slots[x]??'—')).join(' · ')}
const colours=['#2967af','#e16831','#258476','#7953a5']
for(const [topic,labels,values,total] of [
 ['Orders','Web Store Phone Partner',[40,25,20,15],800],
 ['Budget','People Rent Travel Tools',[50,30,15,5],2000],
 ['Enquiries','Billing Returns Delivery Other',[15,35,40,10],600],
 ['Hours','Design Testing Build Review',[20,10,45,25],400],
 ['Stock','Leeds Bristol York Bath',[30,15,20,35],1200]
]){
 const names=labels.split(' '),items=values.map(x=>x*total/100).sort((a,b)=>a-b).map(String)
 board('Pie chart',topic+' · '+total+' in total','Match each amount to its slice.',items,names,items.map(x=>values.indexOf(x*100/total)),values.map((x,i)=>names[i]+' is '+x+'% × '+total+' = '+x*total/100).join('. '),{values})
}
for(const [names,order] of [['Uma Bo Sam Jo Kai','20314'],['Ria Tim Ash Eve Ali','34201'],['Ben Kim Zak Mel Roy','12430'],['Ivy Mo Jan Lee Leo','43102']]){
 const people=names.split(' '),[a,b,c,d,e]=[...order].map(x=>people[x])
 board('Deduction · arrival order',a+' arrives first. Two people arrive between '+a+' and '+d+'. '+b+' arrives immediately before '+c+'. '+e+' arrives after '+d+'.','Rank the arrivals from first to last.',['1','2','3','4','5'],people,[...order].map(Number),a+' is first, so '+d+' is fourth and '+e+' fifth. The middle pair must be '+b+' then '+c+'.')
}
for(const [names,teams,k] of [['Ava Sol Dan Ina Jay',['Studio','Lab'],0],['Sal Eli Mei Ada Bea',['North','South'],1],['Zoe Val Joe Lou Max',['Audit','Tax'],1],['Tom Amy Rob Ida Pam',['Day','Night'],0]]){
 const [a,b,c,d,e]=names.split(' ')
 board('Deduction · teams',c+' works in '+teams[k]+'. '+a+' works apart from '+c+'. '+e+' joins '+a+'. '+b+' works apart from '+e+'. '+d+' joins '+b+'.','Assign everyone to a team.',names.split(' '),teams,[1-k,k,k,k,1-k],a+' and '+e+' are together in '+teams[1-k]+'. That puts '+b+' and '+d+' with '+c+'.',{multi:true})
}
for(const [name,start,days,delay] of [['Lia',4,4,1],['Cam',10,5,2],['Dev',16,3,3],['Ana',18,6,1]]){
 const workdays=Array.from({length:28},(_,i)=>i+1).filter(d=>d%7!==0&&d%7!==6)
 const from=workdays.indexOf(start)+delay,span=workdays.slice(from,from+days)
 board('Calendar','Weekends are shaded. The previous rota ends on day '+start+'. '+name+' starts '+delay+' working day(s) later and covers '+days+' working days including the start.','Mark the first and last dates.',['Start','End'],Array.from({length:28},(_,i)=>String(i+1)),[span[0]-1,span.at(-1)-1],'Skip Saturdays and Sundays. The working dates are '+span.join(', ')+'.',{calendar:true,blocked:[5,6,12,13,19,20,26,27]})
}
for(const [busy,offset] of [[[1,4,7],9],[[0,2,6],10],[[3,4,8],8],[[0,1,5],11]]){
 const slots=Array.from({length:10},(_,i)=>(offset+Math.floor(i/2))+(i%2?':30':':00'))
 const free=slots.map((_,i)=>i).filter(i=>!busy.includes(i))
 const pair=free.find(i=>i>free[0]&&free.includes(i+1))
 board('Scheduling','Each slot lasts 30 minutes. Briefing must precede the test. Review starts immediately after the test. Use the earliest possible test, then the earliest possible briefing.','Schedule all three activities.',['Review','Briefing','Test'],slots,[pair+1,free[0],pair],'Brief at '+slots[free[0]]+'. The first consecutive free pair afterwards starts at '+slots[pair]+'.',{blocked:busy})
}
for(const [start,step] of [[0,1],[1,2],[2,-1],[3,1],[1,-1],[0,3]]){
 const frames=Array.from({length:5},(_,i)=>[(start+i*step+16)%4,(i+start)%2])
 const [pos,fill]=frames.pop(),tiles=[[pos,fill],[pos,1-fill],[(pos+1)%4,fill],[(pos+2)%4,1-fill]]
 const key=(start+step+4)%4
 tiles.splice(key,0,tiles.shift())
 board('Shape sequence','Follow the marker position and the fill of the centre diamond.','Complete the sequence.',['A','B','C','D'],['Missing tile'],tiles.map((_,i)=>i===key?0:-1),'The marker moves '+(step===2?'half a turn':step===1?'one corner clockwise':'one corner anticlockwise')+' each step. The diamond alternates between solid and outline. Choose '+ 'ABCD'[key]+'.',{tiles,frames})
}
function tile([p,f]){
 const x=[14,56,56,14][p],y=[14,14,56,56][p]
 return `<svg viewBox="0 0 70 70" role=img aria-label="${['Top left','Top right','Bottom right','Bottom left'][p]}, ${f?'solid':'outline'} diamond"><rect x="1" y="1" width="68" height="68" rx="7" fill="white" stroke="#bdc5c0"/><circle cx="${x}" cy="${y}" r="7" fill="#ec5924"/><path d="M35 18L52 35 35 52 18 35Z" fill="${f?'#214d73':'white'}" stroke="#214d73" stroke-width="3"/></svg>`
}
function diagram(v){
 if(v.frames)return '<div class=frames>'+v.frames.map(tile).join('')+'<b>?</b></div>'
 if(!v.values)return ''
 let sum=0
 return '<svg class=pie viewBox="-105 -105 210 210">'+v.values.map((x,i)=>{
 const a=sum*Math.PI/50,b=(sum+=x)*Math.PI/50,m=(a+b)/2
 const pt=t=>[100*Math.sin(t),-100*Math.cos(t)].join(' ')
 return `<path d="M0 0L${pt(a)}A100 100 0 0 1 ${pt(b)}Z" fill="${colours[i]}" stroke="white" stroke-width="2"/><text x="${68*Math.sin(m)}" y="${-68*Math.cos(m)+4}" font-size="12" text-anchor="middle" fill="white">${x}%</text>`
 }).join('')+'</svg>'
}
function displayAnswer(v,a){return v.tiles?v.items[a.indexOf(0)]||'Skipped':describe(v,a)}
function renderBoard(s,i,locked){
 const v=s.questions[i][6]
 s.boards??={}
 const a=s.boards[i]??=v.items.map(()=>-1)
 let picked=-1
 const el=$('board')
 function paint(){
 const token=j=>`<button class="piece" data-piece="${j}" aria-pressed="${j===picked}" ${locked?'disabled':''}>${v.tiles?tile(v.tiles[j]):''}${v.items[j]}</button>`
 el.innerHTML=`<div class="flex quiet"><span>Drag an item or select it, then choose a destination.</span><button class=textlink id=resetBoard ${locked?'disabled':''}>Reset</button></div><div class="workspace ${v.values?'chart':''}">${diagram(v)}<div class="rack">${v.items.map((_,j)=>a[j]<0?token(j):'').join('')||'All items placed'}</div><div class="drops ${v.calendar?'dates':''}">${v.calendar?'Mon Tue Wed Thu Fri Sat Sun'.split(' ').map(x=>'<small>'+x+'</small>').join(''):''}${v.slots.map((x,k)=>`<div class="target ${v.blocked?.includes(k)?'busy':''}" ${v.blocked?.includes(k)?'':'data-slot="'+k+'"'}><button ${locked||v.blocked?.includes(k)?'disabled':''} style="border-left:5px solid ${v.values?colours[k]:'transparent'}">${x}${v.values?' · '+v.values[k]+'%':''}</button>${a.map((z,j)=>z===k?token(j):'').join('')}</div>`).join('')}</div></div>`
 if(locked)return
 $('resetBoard').onclick=()=>{a.fill(-1);picked=-1;commit()}
 el.querySelectorAll('[data-slot]>button:first-child').forEach(btn=>btn.onclick=()=>{if(picked>=0)place(picked,+btn.parentNode.dataset.slot)})
 el.querySelectorAll('[data-piece]').forEach(btn=>{
 const j=+btn.dataset.piece
 btn.onclick=()=>{picked=picked===j?-1:j;paint();el.querySelector('[data-piece="'+j+'"]').focus({preventScroll:true})}
 btn.onpointerdown=e=>{
 if(e.button!==0)return
 btn.setPointerCapture(e.pointerId)
 let ghost,over
 function cleanup(){ghost?.remove();over?.classList.remove('over');btn.onpointermove=null;btn.onpointerup=null}
 btn.onpointercancel=cleanup
 btn.onpointermove=m=>{
 if(!ghost&&Math.hypot(m.clientX-e.clientX,m.clientY-e.clientY)<5)return
 if(!ghost){ghost=btn.cloneNode(true);ghost.classList.add('ghost');document.body.append(ghost)}
 ghost.style.left=m.clientX+'px';ghost.style.top=m.clientY+'px'
 over?.classList.remove('over')
 over=document.elementFromPoint(m.clientX,m.clientY)?.closest('[data-slot]')
 over?.classList.add('over')
 }
 btn.onpointerup=()=>{cleanup();if(ghost&&over&&el.isConnected)place(j,+over.dataset.slot)}
 }
 })
 }
 function place(j,k){
 const prev=a.indexOf(k)
 if(!v.multi&&prev>=0)a[prev]=a[j]
 a[j]=k;picked=-1;commit()
 }
 function commit(){
 const complete=v.tiles?a.includes(0):!a.includes(-1)
 s.answers[i]=complete?Number(a.some((x,j)=>x!==v.key[j])):-1
 if($('check'))$('check').disabled=!complete
 if($('next'))$('next').textContent=(i===s.questions.length-1?'Finish round':complete?'Next question':'Skip')+' →'
 if($('left'))$('left').textContent=s.answers.filter(x=>x<0).length
 paint()
 }
 paint()
}
for(const q of boards)q[3][0]=displayAnswer(q[6],q[6].key)
