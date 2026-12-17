const shapes={id:'sections',title:'Shape sequences',minutes:12,description:'Click the background, pentagon or centre to cycle its colour. Match the next figure.',questions:[]}
const matrices={id:'matrix',title:'3×3 shape matrices',minutes:14,description:'Read across and down. Click the tile that belongs in the empty cell.',questions:[]}
const paints=['white','blue','orange'],inks=['#fff','#3266ad','#f58b46']
function figure(a,edit=false){
 const region=i=>'fill="'+inks[a[i]]+'" '+(edit?'data-region="'+i+'" tabindex="0" role="button" aria-label="'+['Square','Pentagon','Centre'][i]+' '+paints[a[i]]+'"':'')
 return `<svg viewBox="0 0 100 100" stroke="#243944" stroke-width="2"><rect x="2" y="2" width="96" height="96" rx="6" ${region(0)}/><path d="M50 13L88 41 73 85H27L12 41Z" ${region(1)}/><circle cx="50" cy="53" r="16" ${region(2)}/></svg>`
}
function glyph([shape,shade,count]){
 const mark=['<circle cx="0" cy="0" r="11"/>','<rect x="-10" y="-10" width="20" height="20"/>','<path d="M0 -12L12 10H-12Z"/>'][shape]
 return `<svg viewBox="0 0 100 68" aria-label="${count+1} ${['outline','blue','orange'][shade]} ${['circle','square','triangle'][shape]}"><g stroke="#213e50" stroke-width="2" fill="${inks[shade]}">${Array.from({length:count+1},(_,j)=>'<g transform="translate('+(50+28*(j-count/2))+' 34)">'+mark+'</g>').join('')}</g></svg>`
}
function shapeText(a){return a.map(x=>paints[x]).join(' / ')}
for(let n=0;n<12;n++){
 const steps=[[1,0,2],[0,2,1],[2,1,0],[1,2,1]][n%4]
 const line=Array.from({length:5},(_,t)=>steps.map((d,j)=>(n+j+t*d)%3))
 const key=line.pop()
 shapes.questions.push(['Section sequence','','Colour the next figure.',[shapeText(key),'Other colours'],0,['Square','Pentagon','Centre'].map((x,j)=>x+' '+['stays fixed','cycles white → blue → orange','cycles white → orange → blue'][steps[j]]).join('. ')+'.',{kind:'sections',line,key}])
 const delta=[[1,1,0],[1,0,2],[0,2,1],[2,1,1]][n%4],down=[1,2,1]
 const grid=Array.from({length:9},(_,i)=>delta.map((d,j)=>(n+j+d*(i%3)+down[j]*Math.floor(i/3))%3))
 const answer=grid.pop(),choices=[answer,...answer.map((_,j)=>answer.map((x,k)=>(x+Number(j===k))%3))]
 const k=(n*3+1)%4;choices.splice(k,0,choices.shift())
 matrices.questions.push(['Shape matrix','','Which tile completes the grid?', ['A','B','C','D'],k,'Across each row, '+delta.map((d,j)=>['shape','fill','count'][j]+' '+['stays fixed','moves forward','moves backwards'][d]).join(', ')+'. The cycles are circle–square–triangle, white–blue–orange and 1–2–3.',{kind:'matrix',grid,choices}])
}
function puzzle(v,a,edit=false){
 if(v.kind==='sections')return '<div class="figline">'+v.line.map(x=>figure(x)).join('')+'</div><div class="bigfig">'+figure(a,edit)+'</div>'
 return '<div class="matrixbox"><div class="nine">'+v.grid.map(glyph).join('')+(a<0?'<b>?</b>':glyph(v.choices[a]))+'</div><div class="four">'+v.choices.map((x,j)=>'<button '+(edit?'onclick="choose('+j+')"':'disabled')+' aria-pressed="'+(j===a)+'">'+glyph(x)+'ABCD'[j]+'</button>').join('')+'</div></div>'
}
function drawPuzzle(s,i,locked){
 const q=s.questions[i],v=q[6],box=$('board')
 if(v.kind==='matrix'){box.innerHTML=puzzle(v,s.answers[i],!locked);return}
 s.boards??={}
 const a=s.boards[i]??=[0,0,0]
 box.innerHTML='<p class=quiet>Click each section to cycle white → blue → orange.</p>'+puzzle(v,a,!locked)+(locked?'':'<div class="flex"><button class=border id=white>Use current colours</button><button id=clearFig>Reset</button></div>')
 if(locked)return
 function commit(){s.answers[i]=Number(String(a)!==String(v.key));play()}
 $('white').onclick=commit
 $('clearFig').onclick=()=>{a.fill(0);s.answers[i]=-1;play()}
 box.querySelectorAll('[data-region]').forEach(el=>{
 const j=+el.dataset.region
 el.onclick=()=>{a[j]=(a[j]+1)%3;commit();document.querySelector('[data-region="'+j+'"]')?.focus({preventScroll:true})}
 el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}}
 })
}
