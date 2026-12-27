const fs=require('fs'),vm=require('vm'),assert=require('assert')
for(let file of ['index.html','zh.html']){
let els={rate:{value:'2'},stress:{value:'25'}},blob
function element(){return {set value(v){this.val=String(v)},get value(){return this.val},append(){},replaceChildren(){},insertRow:element,click(){}}}
const c={document:{createElement:element,getElementById(k){return els[k]??=element()}},URL:{createObjectURL(b){blob=b}},Blob,setTimeout(){}}
vm.createContext(c)
let run=s=>vm.runInContext(s,c)
run(fs.readFileSync(file,'utf8').split('<script>')[1].split('</script>')[0])
assert(els.result.innerHTML.includes('169.72'))
assert.equal(els.ceiling.textContent,'1.79');els.rate.value='0';els.rate.oninput();assert(els.ceiling.textContent.length>5)
run("inputs[2].value='100';show()");assert(!els.result.textContent);assert(els.warn.textContent.length>10)
run('resetDummy=0;$("reset").onclick()')
if(els.rows){
 assert(run('out[2][12]')<0);assert.equal(run('out[1][16]'),'3.38')
 els.save.onclick();blob.text().then(s=>assert(s.includes('B02')))
 els.rows.value='=1+1,1,2,3,4,5,6,7,8,9,0';els.rows.oninput();assert(els.save.disabled)
}
let seed=1,r=n=>(seed=seed*16807%2147483647)%n
for(let i=0;i<10000;i++){
let a=[r(2000),r(95),r(95),...Array.from({length:7},()=>r(500))],v=c.calc(a),sum=a.slice(3).reduce((a,b)=>a+b),den=(100-a[1])*(100-a[2])
assert.equal(v[3],Math.ceil(sum*10000/den));assert(Math.abs(v[1]-(a[0]*den/10000-sum+a[9]))<1e-6)}
console.log(file,'PASS')}
{
const d={}
vm.runInNewContext(fs.readFileSync('catalog.html','utf8').split('<script>')[1].split('</script>')[0],{document:{getElementById(id){return d[id]??={value:'',style:{}}}}})
d.bad.onclick();assert.equal(d.out.textContent.split('\n').length,3)
d.ok.onclick();assert(d.out.textContent.includes('No listed'))
d.zh.onclick();assert.equal(d.out.textContent.split('\n').length,2)
console.log('catalog sample checks PASS')
}
