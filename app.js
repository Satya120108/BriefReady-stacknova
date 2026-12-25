"use strict";
const $=s=>document.querySelector(s);
const SAMPLE="Hi, I need a website built quickly for my bakery. It should look modern and simple, with an online ordering page and a contact form, something like Zomato. Call me on +91 98765 43210 or mail ravi@bakery.com. Need it ASAP, before Diwali.";
const MON="(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";
const DATE=new RegExp("\\b(?:\\d{1,2}(?:st|nd|rd|th)?\\s+"+MON+"(?:\\s+\\d{4})?|"+MON+"\\s+\\d{1,2}(?:st|nd|rd|th)?(?:,?\\s+\\d{4})?|\\d{1,2}[\\/-]\\d{1,2}(?:[\\/-]\\d{2,4})?|(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:in|within)\\s+\\d+\\s+(?:days?|weeks?|months?)|(?:next|this)\\s+(?:week|month)|tomorrow|tonight)\\b","gi");
const VAGUE_DATE=/\b(?:before|by|until|around|after|end of|early|mid|late)\s+(?:the\s+)?(?:[A-Z][a-z]+|month|year|summer|winter|week|quarter)\b/g;
const TYPES={website:/\b(?:web ?site|web ?page|landing page|web app|online store|e-?commerce)\b/i,app:/\b(?:mobile app|android app|ios app|app)\b/i,logo:/\b(?:logo|branding|brand identity)\b/i,design:/\b(?:poster|brochure|banner|flyer|mockup|ui|ux)\b/i,video:/\b(?:video|reel|animation|promo)\b/i,writing:/\b(?:blog|article|copywriting|ebook|newsletter|content)\b/i,dashboard:/\b(?:dashboard|report|analytics)\b/i,api:/\b(?:api|backend|integration|automation|bot|script)\b/i};
const UNCLEAR=[
[/\b(?:asap|quick(?:ly)?|urgent(?:ly)?|soon|fast|immediately|shortly|rush)\b/gi,"Timing","has no date attached; it means different things to different people.","What is the exact deadline date, and are there earlier milestones?"],
[/\b(?:modern|sleek|clean|minimal(?:ist)?|beautiful|attractive|stylish|elegant|cool|fancy|premium|catchy|eye-catching|professional|polished)\b/gi,"Style","is a taste word, not a specification.","Can you share 2–3 examples you like (links or screenshots) and any brand colours or fonts?"],
[/\b(?:simple|easy|user-friendly|intuitive|seamless|smooth)\b/gi,"Usability","cannot be tested as written.","What should a user be able to do, and in roughly how many steps?"],
[/\b(?:few|some|several|couple|many|lots|etc|and so on|stuff|things|various|multiple)\b/gi,"Quantity","gives no number or list.","Can you list exactly what is included (names and counts)?"],
[/\b(?:good|nice|great|better|best|high[- ]quality|awesome|amazing)\b/gi,"Quality","cannot be checked against anything.","What would make you say this is good enough to approve?"],
[/\b(?:cheap|affordable|low[- ]cost|reasonable|budget[- ]friendly)\b/gi,"Budget","has no figure.","What budget range do you have in mind?"],
[/\b(?:scalable|robust|secure|responsive|optimi[sz]ed|high[- ]performance)\b/gi,"Performance","has no measurable target.","What target should this meet (users, load time, devices)?"],
[/\b(?:like|similar to|same as)\s+(?:the\s+)?[A-Z][\w.]+(?:\s[A-Z][\w.]+)?/g,"Reference","points to something external without saying what to copy.","Which parts of that reference should we follow (look, features, flow)?"]];
const CONF=[
["Page count",/\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+pages?\b/gi],
["Page",/\b(?:home|about|contact|pricing|blog|gallery|portfolio|services|shop|faq|booking|login)\s+page\b/gi],
["Platform / tech",/\b(?:wordpress|shopify|wix|react native|react|next\.?js|flutter|django|laravel|figma|webflow|squarespace|python|node\.?js)\b/gi],
["Budget stated",/(?:₹|\$|€|£|rs\.?|inr|usd)\s?\d[\d,.]*[kK]?|\b\d[\d,.]*\s?(?:rupees|dollars|usd|inr)\b/gi],
["Content owner",/\b(?:i|we|you|client)\s+(?:will|’ll|'ll|can|shall)?\s*(?:provide|supply|send|write)\s+[^.,;]{0,40}\b(?:content|copy|text|images|photos|logo|assets)\b|\bcontent\s+(?:is|will be)?\s*(?:provided|ready|supplied)\b/gi],
["Definition of done",/\b(?:acceptance criteria|done when|complete when|definition of done|success (?:means|criteria)|passes? tests?)\b/gi],
["Approver",/\b(?:final say|decision[- ]maker|approv(?:e|al|ed|er)|sign[- ]?off)\b/gi],
["Revisions",/\b(?:\d+|one|two|three)\s+(?:rounds?\s+of\s+)?(?:revisions?|rounds?|edits?)\b/gi]];
const T=(re)=>(t)=>re.test(t);
const COMMON=[
{k:"Definition of done",re:CONF[5][1],why:"No way to tell when the work is finished.",q:"How will you decide the work is done and approved?",p:1},
{k:"Content owner",re:CONF[4][1],types:["website","app","writing","design","video","logo"],why:"Nobody is named as supplying text, images or assets.",q:"Who provides the text, images and other content, and by when?",p:1},
{k:"Approver",re:CONF[6][1],why:"No named person approves or gives feedback.",q:"Who gives final approval, and is anyone else involved in feedback?",p:2},
{k:"Revisions",re:CONF[7][1],why:"Number of revision rounds not stated.",q:"How many rounds of changes are expected?",p:2}];
const BY={
website:[{k:"Pages",re:/\bpages?\b/i,why:"No pages are listed.",q:"Which pages do you need (e.g. home, about, contact)?",p:1},{k:"Hosting and domain",re:/\b(?:host|hosting|domain|deploy|server)\b/i,why:"Hosting and domain ownership not mentioned.",q:"Do you already have a domain and hosting, or should we set them up?",p:2},{k:"Brand assets",re:/\b(?:brand|logo|colou?rs?|inspired|reference)\b/i,why:"No brand or visual references provided.",q:"Do you have a logo, colours or fonts we must use?",p:2}],
app:[{k:"Platforms",re:/\b(?:android|ios|iphone|web)\b/i,why:"Target platforms not stated.",q:"Which platforms: Android, iOS, web?",p:1},{k:"Accounts / login",re:/\b(?:login|sign ?up|account|auth)\b/i,why:"Not stated whether users need accounts.",q:"Do users need to sign in? How?",p:2},{k:"Data / backend",re:/\b(?:database|backend|api|server|data)\b/i,why:"Where data lives is not mentioned.",q:"What data is stored, and does a backend or API already exist?",p:2}],
logo:[{k:"File formats",re:/\b(?:png|svg|pdf|vector|print|web)\b/i,why:"Output formats not stated.",q:"Which file formats and uses (print, web, social)?",p:2},{k:"Concepts",re:/\b(?:\d+|one|two|three)\s+(?:concepts?|options?|variations?|versions?)\b/i,why:"Number of concepts not stated.",q:"How many initial concepts do you expect?",p:2}],
design:[{k:"File formats",re:/\b(?:png|svg|pdf|print|web|a4|a3)\b/i,why:"Size and formats not stated.",q:"What size and file formats do you need?",p:2}],
video:[{k:"Length",re:/\b\d+\s*(?:sec|second|min|minute)s?\b/i,why:"Video length not stated.",q:"How long should the video be?",p:1},{k:"Platform / format",re:/\b(?:youtube|instagram|reels?|tiktok|1080|4k|vertical)\b/i,why:"Where it will be shown is not stated.",q:"Where will it be published, and in what format?",p:2},{k:"Footage / music",re:/\b(?:footage|music|voice ?over|narrat)/i,why:"Source footage, music and voiceover not mentioned.",q:"Who supplies footage, music or voiceover?",p:2}],
writing:[{k:"Length",re:/\b\d+\s*(?:words?|pages?)\b/i,why:"Length not stated.",q:"What word count do you expect?",p:1},{k:"Audience / tone",re:/\b(?:audience|tone|readers?)\b/i,why:"Audience and tone not stated.",q:"Who is the audience, and what tone should we use?",p:2}],
dashboard:[{k:"Data source",re:/\b(?:data ?base|csv|excel|sheet|api|source)\b/i,why:"Where the data comes from is not stated.",q:"Where does the data live, and who can give access?",p:1},{k:"Metrics",re:/\b(?:metrics?|kpis?|charts?)\b/i,why:"Metrics to show are not listed.",q:"Which metrics or charts must appear?",p:1}],
api:[{k:"Inputs and outputs",re:/\b(?:input|output|json|csv|payload)\b/i,why:"Inputs and outputs not described.",q:"What goes in and what should come out?",p:1},{k:"Systems to connect",re:/\b(?:stripe|slack|whatsapp|zapier|webhook|crm)\b/i,why:"Systems to connect not named.",q:"Which systems or services must it connect to?",p:1}]};
let S={raw:"",text:"",items:[],red:0,stats:{checked:0,down:0},edited:{},texts:{}},nid=0;

function redact(t){let n=0;t=t.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g,()=>{n++;return"[EMAIL]"});t=t.replace(/\+?\d[\d\s().-]{8,}\d/g,m=>m.replace(/\D/g,"").length<10?m:(n++,"[PHONE]"));return[t,n]}
function analyze(text){
const it=[];const add=(label,cat,value,quote,reason,q,pri)=>it.push({id:++nid,label,cat,value,quote:quote||"",reason,q:q||"",pri:pri||3,dismissed:false});
const seen=new Set();const once=(k)=>{k=k.toLowerCase();if(seen.has(k))return false;seen.add(k);return true};
const kinds=[];
for(const [k,re] of Object.entries(TYPES)){const m=text.match(re);if(m){kinds.push(k);if(once("d"+k))add("Confirmed","Deliverable",k,m[0],"Named directly in the request.")}}
const trig=(text.match(TYPES[kinds[0]]||/$^/)||[""])[0];
const feat=/\b(?:with|including|includes?|must have|should have|also need|plus)\s+(?:an?\s+|the\s+|some\s+)?([^.;!?\n]{3,70})/gi;
for(const m of text.matchAll(feat)){for(let p of m[1].split(/,\s*|\s+and\s+/)){p=p.trim().replace(/^(?:an?|the)\s+/i,"");if(p.length>2&&text.includes(p)&&once("f"+p))add("Confirmed","Feature",p,p,"Listed by the client.")}}
for(const [cat,re] of CONF)for(const m of text.matchAll(re)){const v=m[0].trim();if(once(cat+v))add("Confirmed",cat,v,v,"Stated by the client.")}
let hasDate=false;DATE.lastIndex=0;
for(const m of text.matchAll(DATE)){hasDate=true;if(once("dt"+m[0]))add("Confirmed","Deadline",m[0],m[0],"A concrete date or time frame was given.")}
for(const m of text.matchAll(VAGUE_DATE)){DATE.lastIndex=0;if(!DATE.test(m[0])&&once("vd"+m[0]))add("Unclear","Timing",m[0],m[0],"names an event or period, not an exact date.","What is the exact date for this?",1)}
for(const [re,cat,why,q] of UNCLEAR)for(const m of text.matchAll(re)){const v=m[0].trim();if(once("u"+v))add("Unclear",cat,v,v,"“"+v+"” "+why,q,cat==="Timing"||cat==="Quantity"?1:2)}
const has=(re)=>{re.lastIndex=0;const r=re.test(text);re.lastIndex=0;return r};
const miss=(o)=>{if(has(o.re)||it.some(x=>x.label!=="Missing"&&x.cat===o.k))return;add("Missing",o.k,"",trig||"",o.why,o.q,o.p)};
if(!kinds.length)add("Missing","Deliverable","","","The request never says what should be delivered.","What exactly do you want delivered?",1);
if(!it.some(x=>x.cat==="Feature")&&kinds.some(k=>["website","app"].includes(k)))add("Missing","Features","",trig,"No features are listed.","What must it do? List the must-have features.",1);
if(!hasDate&&!it.some(x=>x.cat==="Timing"))add("Missing","Deadline","",trig,"No deadline is given.","What is the deadline?",1);
for(const o of COMMON)if(!o.types||o.types.some(t=>kinds.includes(t)))miss(o);
for(const k of kinds)for(const o of BY[k]||[])miss(o);
return it}
function verify(items,text){const n=s=>s.replace(/\s+/g," ").toLowerCase();const hay=n(text);let c=0,d=0;
for(const i of items){if(i.quote){c++;if(!hay.includes(n(i.quote))){d++;if(i.label==="Confirmed"){i.label="Unclear";i.reason="Quote not found in the request, so it was downgraded. "+i.reason}}}}
return{checked:c,down:d}}
function render(){
const text=S.text,items=S.items;$("#res").hidden=false;
const cnt=l=>items.filter(i=>i.label===l&&!i.dismissed).length;
$("#stats").innerHTML="";
for(const l of["Confirmed","Unclear","Missing"]){const s=document.createElement("span");s.innerHTML='<b class="badge b-'+l+'"></b>';s.firstChild.textContent=cnt(l);s.append(" "+l);$("#stats").append(s)}
$("#msg").textContent="Verifier: "+S.stats.checked+" quotes checked against your text, "+S.stats.down+" downgraded. "+S.red+" contact detail(s) redacted before analysis.";
// annotated request
const rg=[];for(const i of items){if(i.dismissed||!i.quote||i.label==="Missing")continue;const p=text.toLowerCase().indexOf(i.quote.toLowerCase());if(p>=0)rg.push([p,p+i.quote.length,i.label])}
rg.sort((a,b)=>a[0]-b[0]);const A=$("#annot");A.textContent="";let pos=0;
for(const [s,e,l] of rg){if(s<pos)continue;A.append(text.slice(pos,s));const m=document.createElement("mark");m.className=l;m.textContent=text.slice(s,e);A.append(m);pos=e}
A.append(text.slice(pos));
// findings
const box=$("#items");box.textContent="";
const order={Confirmed:0,Unclear:1,Missing:2};
for(const i of[...items].sort((a,b)=>order[a.label]-order[b.label])){
const d=document.createElement("div");d.className="item"+(i.dismissed?" off":"");
const h=document.createElement("div");const b=document.createElement("span");b.className="badge b-"+i.label;b.textContent=(i.label==="Confirmed"?"✓ ":i.label==="Unclear"?"? ":"✕ ")+i.label;h.append(b);
const t=document.createElement("strong");t.textContent=i.cat+(i.value&&i.value.toLowerCase()!==i.cat.toLowerCase()?": "+i.value:"");h.append(t);d.append(h);
if(i.quote&&i.label!=="Missing"){const q=document.createElement("blockquote");q.textContent="“"+i.quote+"”";d.append(q)}
const w=document.createElement("div");w.className="why";w.textContent=(i.label==="Missing"&&i.quote?"Related to “"+i.quote+"”. ":"")+i.reason;d.append(w);
const r=document.createElement("div");r.className="row";
const sel=document.createElement("select");sel.setAttribute("aria-label","Label for "+i.cat);for(const l of["Confirmed","Unclear","Missing"]){const o=document.createElement("option");o.value=l;o.textContent=l;if(l===i.label)o.selected=true;sel.append(o)}
sel.onchange=()=>{if(sel.value==="Confirmed"&&(!i.quote||i.label==="Missing")){$("#msg").textContent="Can’t mark “"+i.cat+"” as Confirmed: the client never said it, so there is no quote to support it.";sel.value=i.label;$("#msg").className="warn";return}$("#msg").className="note";i.label=sel.value;i.q=i.q||"Please confirm: "+i.cat;update()};
const x=document.createElement("button");x.textContent=i.dismissed?"Restore":"Dismiss";x.onclick=()=>{i.dismissed=!i.dismissed;update()};
r.append(sel,x);d.append(r);box.append(d)}
}
function gen(){
const a=S.items.filter(i=>!i.dismissed),conf=a.filter(i=>i.label==="Confirmed"),tbc=a.filter(i=>i.label!=="Confirmed");
const val=i=>i.value||i.cat;
let b="PROJECT BRIEF (DRAFT)\nStatus: Draft built only from the client’s own words. Not yet agreed with the client.\n\nCONFIRMED (client’s words in quotes)\n";
b+=conf.length?conf.map(i=>"- "+i.cat+": "+val(i)+(i.quote&&i.quote!==val(i)?'  ["'+i.quote+'"]':"")).join("\n"):"- Nothing confirmed yet.";
b+="\n\nTO BE CONFIRMED (not assumed)\n"+(tbc.length?tbc.map(i=>"- "+i.cat+(i.value?" ("+i.value+")":"")+": "+(i.label==="Missing"?"not mentioned":"unclear")+". "+i.reason).join("\n"):"- None.");
b+="\n\nORIGINAL REQUEST (contact details redacted)\n"+S.text;
let c="DELIVERABLES CHECKLIST\n";const dl=conf.filter(i=>["Deliverable","Feature","Page","Page count","Platform / tech","Deadline","Content owner"].includes(i.cat));
c+=dl.length?dl.map(i=>"[ ] "+i.cat+": "+val(i)).join("\n"):"[ ] (no confirmed deliverables)";
c+="\n\nOPEN ITEMS (do not start these until answered)\n"+(tbc.length?tbc.map(i=>"[ ] "+i.cat+(i.value?" ("+i.value+")":"")).join("\n"):"[ ] None");
const qs=tbc.filter(i=>i.q).sort((x,y)=>x.pri-y.pri),P=["","MUST ANSWER BEFORE QUOTING OR STARTING","NEEDED SOON","NICE TO CLARIFY"];
let q="QUESTIONS FOR THE CLIENT\n",n=0,last=0;
for(const i of qs){const p=Math.min(i.pri,3);if(p!==last){q+="\n"+P[p]+"\n";last=p}q+=(++n)+". "+i.q+(i.quote&&i.label==="Unclear"?' (you wrote "'+i.quote+'")':"")+"\n"}
if(!qs.length)q+="\nNo open questions.";
return{brief:b,check:c,qs:q}}
function update(){render();meter();const g=gen();for(const k of["brief","check","qs"])if(!S.edited[k])$("#"+k).value=g[k];save()}
function run(){const raw=$("#raw").value.trim();if(!raw){$("#raw").focus();return}
S.raw=raw;const[t,n]=redact(raw);S.text=t;S.red=n;S.items=analyze(t);S.stats=verify(S.items,t);S.edited={};update();$("#res").scrollIntoView({behavior:"smooth"})}
function save(){try{S.texts={brief:$("#brief").value,check:$("#check").value,qs:$("#qs").value};localStorage.setItem("briefready",JSON.stringify({S,nid}))}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem("briefready")||"null");if(!d||!d.S||!d.S.text)return;S=d.S;nid=d.nid||0;$("#raw").value=S.raw;render();for(const k of["brief","check","qs"])$("#"+k).value=S.texts[k]||""}catch(e){}}
async function copy(txt,btn){try{await navigator.clipboard.writeText(txt)}catch(e){const t=document.createElement("textarea");t.value=txt;document.body.append(t);t.select();try{document.execCommand("copy")}catch(_){}t.remove()}
const o=btn.textContent;btn.textContent="Copied ✓";setTimeout(()=>btn.textContent=o,1300)}
$("#go").onclick=run;$("#sample").onclick=()=>{$("#raw").value=SAMPLE;run()};
$("#clear").onclick=()=>{$("#raw").value="";$("#res").hidden=true;S={raw:"",text:"",items:[],red:0,stats:{checked:0,down:0},edited:{},texts:{}};try{localStorage.removeItem("briefready")}catch(e){}};
document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>copy($("#"+b.dataset.copy).value,b));
document.querySelectorAll("[data-regen]").forEach(b=>b.onclick=()=>{const k=b.dataset.regen;S.edited[k]=false;$("#"+k).value=gen()[k];save()});
["brief","check","qs"].forEach(k=>$("#"+k).addEventListener("input",()=>{S.edited[k]=true;save()}));
$("#all").onclick=()=>copy(["brief","check","qs"].map(k=>$("#"+k).value).join("\n\n----------\n\n"),$("#all"));
const SAMPLES={1:"Need a logo for my new cafe. Make it fresh and professional, something like Starbucks but unique. Send a few options soon.",2:"We want a mobile app for our gym members with booking and a simple dashboard. It should be fast and secure. Budget is around 2 lakh rupees. Need it by 15 March.",3:"Please make a promo video for our product launch. Keep it short and catchy with nice music. I will send the footage. Deadline next week."};
function meter(){const a=S.items.filter(i=>!i.dismissed),c=a.filter(i=>i.label==="Confirmed").length,p=a.length?Math.round(c/a.length*100):0;$("#ring").style.setProperty("--p",p);$("#pct").textContent=p+"%";$("#mtxt").textContent=c+" of "+a.length+" points are backed by the client’s own words. The rest need answers.";document.querySelectorAll(".steps li").forEach((l,i)=>l.classList.toggle("on",i<=1))}
document.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{$("#raw").value=SAMPLES[b.dataset.s];run()});
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-tab]").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-selected",x===b)});document.querySelectorAll(".pane").forEach(p=>p.hidden=p.id!=="p-"+b.dataset.tab)});
$("#clear").addEventListener("click",()=>document.querySelectorAll(".steps li").forEach((l,i)=>l.classList.toggle("on",i===0)));
document.documentElement.classList.add("js");
(function(){const els=document.querySelectorAll(".reveal");if(!("IntersectionObserver"in window)){els.forEach(e=>e.classList.add("in"));return}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:0});els.forEach(e=>io.observe(e))})();
$("#menu").onclick=()=>{const o=$("#links").classList.toggle("open");$("#menu").setAttribute("aria-expanded",o)};
document.querySelectorAll("#links a").forEach(a=>a.addEventListener("click",()=>{$("#links").classList.remove("open");$("#menu").setAttribute("aria-expanded","false")}));
$("#heroTry").onclick=()=>{location.hash="work";route();$("#sample").click()};
if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&matchMedia("(hover:hover)").matches)document.querySelectorAll(".mag").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform="translate("+(e.clientX-r.left-r.width/2)*.18+"px,"+(e.clientY-r.top-r.height/2)*.25+"px)"});b.addEventListener("mouseleave",()=>b.style.transform="")});
load();
