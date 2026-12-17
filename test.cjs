const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const read=file=>fs.readFileSync(file,'utf8')
const src=read('index.html').split('<script>')[1].split('function icon')[0]
const {sets,firms,mental}=vm.runInNewContext(src+';({sets,firms,mental})',{document:{getElementById:()=>null}})
assert.equal(sets.length,8)
assert.equal(new Set(firms.map(x=>x[0])).size,15)
for(const [,sector,role,detail,url,ids] of firms){
 assert(sector&&role&&detail&&new URL(url).protocol==='https:')
 assert(ids.length&&ids.every(id=>sets.some(s=>s.id===id)))
}
function check([label,context,prompt,opts,k,why]){
 assert(label&&typeof context==='string'&&prompt&&why)
 assert(Number.isInteger(k)&&opts[k]&&opts.length>=2&&new Set(opts).size===opts.length)
}
for(const s of sets){assert(s.minutes>0);s.questions.forEach(check)}
for(let j=0;j<100;j++) for(const q of mental()){
 check(q)
 const [, ,prompt,opts,k]=q
 const [a,op,b,,c]=prompt.replace('%','').split(' ')
 const answer=op==='of'?a*b/100:op==='×'?a*b:op==='÷'?a/b:a-b+Number(c)
 assert.equal(+opts[k],answer)
}
console.log('Validated all sets, employer mappings and 1,200 generated calculations.')
