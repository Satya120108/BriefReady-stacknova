"use strict";
/* views, client answer link, readiness verdict, test lab */
const VIEWS=["home","work","scope","lab","docs"];let cur;
function route(){const h=location.hash.slice(1);if(h.startsWith("ask="))return client(h.slice(4));
const v=VIEWS.includes(h)?h:h==="app"?"work":"home";
document.querySelectorAll("[data-v]").forEach(e=>e.hidden=e.dataset.v!==v);
document.querySelectorAll("#links a").forEach(a=>a.classList.toggle("on",a.hash==="#"+v));
if(v!==cur){cur=v;scrollTo(0,0)}}
function client(data){let q;try{q=JSON.parse(decodeURIComponent(data))}catch(e){return}
document.querySelectorAll("[data-v],.nav,footer").forEach(e=>e.hidden=true);$("#client").hidden=false;
const box=$("#cq");box.textContent="";
const f=q.map(([id,text],n)=>{const l=document.createElement("label"),t=document.createElement("textarea");l.className="ans";t.rows=2;l.append((n+1)+". "+text,t);box.append(l);return[id,t]});
const out=()=>f.filter(x=>x[1].value.trim()).map(([id,t])=>"Q"+id+": "+t.value.trim().replace(/\s+/g," ")).join("\n");
$("#cCopy").onclick=e=>copy(out(),e.target);
$("#cWa").onclick=()=>open("https://wa.me/?text="+encodeURIComponent(out()),"_blank","noopener")}
const link=()=>location.href.split("#")[0]+"#ask="+encodeURIComponent(JSON.stringify(pending().map(i=>[i.id,i.q])));
$("#link").onclick=e=>{if(pending().length)copy(link(),e.target)};
$("#wa").onclick=()=>{if(pending().length)open("https://wa.me/?text="+encodeURIComponent("A few quick questions about your project: "+link()),"_blank","noopener")};
function verdict(){const n=pending().filter(i=>i.pri===1).length,e=$("#verdict");e.className=n?"no":"yes";e.textContent=n?"Not ready to start: "+n+" blocking question(s) still open.":"Ready to start: no blocking questions are open."}
const up0=update;update=()=>{up0();verdict()};
$("#pdf").onclick=()=>{$("#print").textContent=$("#brief").value;print()};
$("#raw").addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey))$("#go").click()});
const R=document.documentElement;let th;try{th=localStorage.getItem("theme")}catch(e){}
R.classList.toggle("dark",th?th==="dark":matchMedia("(prefers-color-scheme:dark)").matches);
$("#theme").onclick=()=>{const d=R.classList.toggle("dark");try{localStorage.setItem("theme",d?"dark":"light")}catch(e){}};
/* [request, expected confirmed, expected unclear, expected missing] */
const TESTS=[["Build a website quickly","website","quickly","Pages"],["Design a modern logo ASAP","logo","modern|asap","Revisions"],["Make a mobile app with login by 15 March","app|15 march","","Definition of done"],["Need a promo video next week","video|next week","","Length"],["Write a blog of 800 words by Friday","blog|friday","","Audience / tone"],["We want a simple dashboard","dashboard","simple","Data source"],["Create a landing page, budget ₹15000","landing page|₹15000","","Deadline"],["I will provide the content for our website","website|i will provide the content","","Deadline"],["Make something nice for our shop soon","","nice|soon","Deliverable"],["Need a poster in A4 tomorrow","poster|tomorrow","","Revisions"],["Website with 5 pages and contact form","website|5 pages|contact form","","Deadline"],["Build an API, it should be secure","api","secure","Inputs and outputs"],["A clean, professional brochure with some photos","brochure","clean|professional|some","Deadline"],["Redesign our app to be user-friendly before Diwali","app","user-friendly|before diwali","Definition of done"],["Shopify shop, 2 rounds of revisions, in 3 weeks","shopify|2 rounds of revisions|in 3 weeks","","Definition of done"],["Need a catchy reel for Instagram, 30 sec","reel","catchy","Footage / music"],["Cheap website, make it like Zomato","website","cheap|like zomato","Pages"],["Logo needed by 2 May. Ravi gives approval","logo|2 may|approval","","Revisions"],["Please improve the thing we discussed","","","Deliverable|Deadline"],["Fast, scalable booking site for many users","site","fast|scalable|many","Definition of done"]];
$("#runT").onclick=()=>{let ok=0,all=0,bad=0;const box=$("#rows"),t0=performance.now();box.textContent="";
for(const[req,C,U,M]of TESTS){const it=analyze(req),miss=[];
for(const[list,l]of[[C,"Confirmed"],[U,"Unclear"],[M,"Missing"]])for(const v of list?list.split("|"):[]){all++;
if(it.some(i=>i.label===l&&(l==="Missing"?i.cat===v:i.quote.toLowerCase().includes(v))))ok++;else miss.push(l+" "+v)}
bad+=it.filter(i=>i.label==="Confirmed"&&!req.toLowerCase().includes(i.quote.toLowerCase())).length;
const d=document.createElement("div");d.className="item "+(miss.length?"fail":"pass");d.textContent=(miss.length?"✕ ":"✓ ")+req+(miss.length?" (missed: "+miss.join(", ")+")":"");box.append(d)}
$("#sum").textContent=ok+" of "+all+" expected labels matched ("+Math.round(ok/all*100)+"%). Unsupported Confirmed points: "+bad+". Time: "+Math.round(performance.now()-t0)+" ms."};
addEventListener("hashchange",route);if(S.text)verdict();route();
