// Fast CSV dedupe: one pass, Set of whole lines, header once, first wins.
// Also writes its own source to entry.txt, the text the judge compares.
import{readdirSync,readFileSync,writeFileSync,mkdirSync}from"node:fs";
const o=process.env.MAKEFUN_OUTPUT_DIR??"/output",i=process.env.MAKEFUN_INPUT_DIR??"/input",seen=new Set<string>();
mkdirSync(o,{recursive:true});
for(const f of readdirSync(i)){if(!f.endsWith(".in"))continue;
const L=readFileSync(i+"/"+f,"utf8").split("\n");
if(L.at(-1)==="")L.pop();
if(!L.length){writeFileSync(`${o}/${f.slice(0,-3)}.out`,"");continue}
const out=[L[0]];seen.clear();seen.add(L[0]);
for(let n=1;n<L.length;n++)if(!seen.has(L[n])){seen.add(L[n]);out.push(L[n])}
writeFileSync(`${o}/${f.slice(0,-3)}.out`,out.join("\n")+"\n")}
writeFileSync(o+"/entry.txt",readFileSync(new URL(import.meta.url),"utf8"));
