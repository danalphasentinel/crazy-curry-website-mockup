// node build.mjs -> ../site : only the V2 homepage, for showing the client. No menu, no way to the other pages.
import {readFileSync as R,writeFileSync as W,cpSync,rmSync,existsSync,readdirSync,mkdirSync} from 'node:fs';import {fileURLToPath} from 'node:url';import {dirname,join} from 'node:path';
const here=dirname(fileURLToPath(import.meta.url)),v2=join(here,'../../website-v2'),out=join(here,'../site');
// Swap that must match exactly once, so a change in V2 can never slip through unnoticed.
const swap=(s,re,to,name)=>{const n=(s.match(new RegExp(re.source,re.flags+'g'))||[]).length;if(n!==1)throw Error(`${name}: found ${n}, expected 1`);return s.replace(re,to)};
let html=R(join(v2,'index.html'),'utf8');
html=swap(html,/\s*<nav class="head-nav"[\s\S]*?<\/nav>/,'','menu');                       // header = logo only
html=swap(html,/\s*<div>\s*<h4>Explore<\/h4>[\s\S]*?<\/ul>\s*<\/div>/,'','footer page list');
html=html.replace(/href="index\.html/g,'href="./');
// Buttons stay as designed. From another section they scroll to the matching one here; inside it they do nothing.
const off='role="link" aria-disabled="true"';
html=swap(html,/href="branches\.html"(?=><span class="roll">Find a branch near you)/,'href="#branches"','Find a branch near you');
html=swap(html,/href="branches\.html"(?=><svg[^\n]*Find a Store)/,'href="#branches"','Find a Store');
html=swap(html,/href="franchise\.html"(?=><svg[^\n]*Franchise With Us)/,'href="#franchise"','Franchise With Us');
html=html.replace(/href="(?:about|branches|careers|faq|franchise)\.html[^"]*"/g,off);
const js=swap(R(join(v2,'main.js'),'utf8'),/href="branches\.html#\$\{esc\(b\.slug\)\}"/,off,'See this branch');
const css=R(join(v2,'styles.css'),'utf8')+`
/* Homepage-only copy: footer without the page list, and buttons that lead nowhere */
.foot-grid { grid-template-columns: 1.4fr 1fr 1fr; }
@media (max-width: 1080px) { .foot-grid { grid-template-columns: 1fr 1fr; } .foot-grid > :first-child { grid-column: 1 / -1; } }
@media (max-width: 520px) { .foot-grid { grid-template-columns: 1fr; } }
a[aria-disabled] { pointer-events: none; }
`,data=R(join(v2,'data/branches.js'),'utf8');
const left=(html+js).match(/href="[^"]*(?:about|branches|careers|faq|franchise)\.html|crazy-curry-v2\.vercel/g);if(left)throw Error('still leaves the homepage: '+left);
mkdirSync(out,{recursive:true});for(const f of readdirSync(out))if(f!=='.vercel')rmSync(join(out,f),{recursive:true});
W(join(out,'index.html'),html);W(join(out,'main.js'),js);W(join(out,'styles.css'),css);
const used=new Set(['data/branches.js','mascot.js',...[html,js,css,data].join('\n').match(/(?:img|media|fonts)\/[\w./-]+\.\w+/g)]);
for(const f of used){if(!existsSync(join(v2,f))){console.log('MISSING',f);continue}cpSync(join(v2,f),join(out,f),{recursive:true})}
console.log(used.size,'files copied');
