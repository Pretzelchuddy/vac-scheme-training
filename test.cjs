const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const read=file=>fs.readFileSync(file,'utf8')
const src=read('index.html').split('<script>')[1].split('function icon')[0]
const {sets,firms,mental,routes}=vm.runInNewContext(src+';({sets,firms,mental,routes})',{document:{getElementById:()=>null}})
assert.equal(sets.length,16)
assert.equal(new Set(firms.map(x=>x[0])).size,148)
for(const [name,sector,role,detail,url,ids] of firms){
 assert(routes[name].length>=3)
 for(const t of routes[name]){
  assert(t.min>0 && (t.draw||t.rubric.length>=3))
  for(const [id,n] of Object.entries(t.draw||{})) assert(n<=(id==='mental'?24:sets.find(x=>x.id===id).questions.length))
 }
 assert(sector&&role&&detail&&new URL(url).protocol==='https:')
 assert(ids.length&&ids.every(id=>sets.some(s=>s.id===id)))
}
function check([label,context,prompt,opts,k,why]){
 assert(label&&typeof context==='string'&&prompt&&why)
 assert(Number.isInteger(k)&&opts[k]&&opts.length>=2&&new Set(opts).size===opts.length)
}
for(const s of sets){assert(s.minutes>0);s.questions.forEach(check)}
for(let j=0;j<100;j++) for(const [i,q] of mental().entries()){
 check(q)
 const [, ,prompt,opts,k]=q
 const [a,op,b,,c]=prompt.replace('%','').split(' ')
 const answer=[a*b,a*b/100,a/b,a-b+Number(c),parseInt(a)**2,+a+b*c,a/4+Number(c),a*b-c][i%8]
 assert.equal(+opts[k],answer)
}
console.log(sets.map(s=>[s.id,s.questions.length]),sets.reduce((n,s)=>n+s.questions.length,0),Object.values(routes).flat().length)
for(const [label,ctx,prompt,opts,k,why,v] of sets.find(x=>x.id==='visual').questions){
 assert(v.key.every(x=>x<0||v.slots[x]&&!v.blocked?.includes(x)))
 if(v.values) v.key.forEach((x,j)=>assert.equal(Number(v.items[j])*100,Number(ctx.split(' · ')[1].split(' ')[0])*v.values[x]))
 if(label==='Scheduling'){
 const free=v.slots.map((_,i)=>i).filter(i=>!v.blocked.includes(i))
 assert.equal(v.key[1],free[0])
 assert.equal(v.key[2],free.slice(1).find(x=>free.includes(x+1)))
 assert.equal(v.key[0],v.key[2]+1)
 }
 if(v.tiles)assert.equal(new Set(v.tiles.map(String)).size,4)
}
