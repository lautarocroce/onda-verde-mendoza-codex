const fs=require('node:fs'), assert=require('node:assert/strict');
const html=fs.readFileSync('app.html','utf8');
const core=source=>source.split('<script id="core">')[1].split('</script>')[0];
for(const file of ['app.html','index.html']){
 for(const [,js] of fs.readFileSync(file,'utf8').matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new Function(js);
}
const load=source=>new Function('module',core(source)+';return module.exports')({});
const codex=load(html), original=process.argv[2]?load(fs.readFileSync(process.argv[2],'utf8')):null;
const dep=+new Date(2026,11,14,12);
const m={t:dep,ref:dep,C:60000,G:30000,Y:3000,R:27000,dir:0};
const event=(min,t=0)=>({type:'m',brg:0,t,cr:{med:[{...m,t:dep-min*60000}]}});
const route=(...events)=>({dur:100,events});
for(const delta of [0,90,-90,91,-91,1440,2880,10080]){
 const rt=route(event(delta));
 assert.equal(codex.evalRoute(rt,dep,12).delay,[91,-91,1440,2880].includes(delta)?12:0);
 assert.equal(codex.evalRoute(rt,dep,12,false).delay,0);
}
assert.equal(codex.evalRoute(route(event(0,45)),dep,12).delay,18);
assert.equal(codex.evalRoute(route(event(200,0),event(0,23)),dep,12).delay,40);
if(original)for(let i=0;i<500;i++){
 const rt=route(event(i*6,15),event(i-100,42),{type:'u',t:60});
 assert.deepEqual(codex.evalRoute(rt,dep+i*1000,i%30,false),original.evalRoute(rt,dep+i*1000,i%30));
}
assert(!html.includes("setItem('semaforos-mza-v1'"));
console.log('OK');
