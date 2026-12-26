{
const C=GateCore,LET=C.LET;
// ===== Config =====
const CFG={owner:'GreatDevD',repo:'GATE_CS',branch:'main',examStart:'2027-02-06'};
const V={topicMinutesPerMark:1.8,mockMinutes:180,weak:60};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=(n,cls='i')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||IC.notebook}</svg>`;
const COL={'01':'#4338ca','02':'#b45309','03':'#0e7490','04':'#15803d','05':'#be185d','06':'#7c3aed','07':'#a16207','08':'#c2410c','09':'#0f766e','10':'#1d4ed8','11':'#64748b'};
const col=no=>COL[no]||'#4f46e5';
const pl=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const hms=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${x}`:`${m}:${x}`};
const m2=x=>{const r=Math.round(x*100)/100;return (r<0?'−':'')+(Number.isInteger(r)?Math.abs(r):Math.abs(r).toFixed(2))};
const ymd=t=>{const d=new Date(t);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const dshort=t=>new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'short'});
const wide=()=>matchMedia('(min-width:1024px)').matches;
const url=p=>p.split('/').map(encodeURIComponent).join('/');
const loading=t=>`<div class="wrap"><p class="mut" style="padding:40px 0">${t}</p></div>`;
function toast(m){$('toast').innerHTML=`<div class="toast">${esc(m)}</div>`;clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').innerHTML='',3800)}

// ===== Storage. Every key starts with "gate_": other sites on the same github.io address share localStorage. =====
const LS={get(k,d){try{return JSON.parse(localStorage.getItem('gate_'+k))??d}catch(e){return d}},
 set(k,v){try{localStorage.setItem('gate_'+k,JSON.stringify(v));return true}catch(e){toast('Could not save: this browser\'s storage is full or blocked. Export your progress.');return false}},
 del(k){try{localStorage.removeItem('gate_'+k)}catch(e){}}};
let attempts=LS.get('attempts',[]),mist=LS.get('mistakes',{}),pages=LS.get('pages',{}),live=LS.get('live',null);
const saveMist=()=>LS.set('mistakes',mist);

// ===== Content index: index.json made at deploy time, or the GitHub file list when that is missing =====
let SYL=null,IDX=null;
async function getText(p){let r;try{r=await fetch(url(p),{cache:'no-cache'})}catch(e){throw new Error('Could not load '+p+'. Check the internet connection.')}
 if(!r.ok)throw new Error(r.status===404?`${p} was not found. If it was just added, wait a minute and reload.`:`Could not load ${p} (${r.status}).`);return r.text()}
async function loadIndex(){if(IDX)return IDX;
 SYL=C.parseSyllabus(await getText('SYLLABUS.md'));
 let files=null,meta={};
 try{const r=await fetch('index.json',{cache:'no-cache'});if(r.ok){const j=await r.json();files=j.files;meta=j.tests||{}}}catch(e){}
 if(!files){try{const r=await fetch(`https://api.github.com/repos/${CFG.owner}/${CFG.repo}/git/trees/${CFG.branch}?recursive=1`);if(!r.ok)throw 0;files=(await r.json()).tree.filter(x=>x.type==='blob').map(x=>x.path);LS.set('files',files)}
  catch(e){files=LS.get('files',null);if(!files)throw new Error('Could not load the list of notes and tests. Try again in a few minutes.')}}
 const page={},tests=[];
 for(const f of files.slice().sort()){const p=C.pageInfo(f);if(p){page[p.root+'/'+p.code]={path:f,...p};continue}
  const t=C.testInfo(f,SYL);if(t)tests.push({path:f,...t,...(meta[f]||{}),name:t.name})}
 tests.sort((a,b)=>(a.code||'').localeCompare(b.code||'')||a.num-b.num);
 return IDX={page,tests}}
const topicName=c=>C.findTopic(SYL,c)?.name||c;
const subjOf=c=>SYL.find(s=>s.no===String(c).slice(0,2));
const pageOf=(root,code)=>IDX.page[root+'/'+code];
const isRead=p=>!!pages[p]?.read;

// ===== Markdown, maths, code, tables, SVG =====
const CALLS={WARNING:['trap','Exam trap','flame'],CAUTION:['trap','Exam trap','flame'],TIP:['tip','Memory trick','sparkles'],IMPORTANT:['pyq','In the exam','target'],NOTE:['note','Note','bookmark']};
let svgN=0;
function cleanSvg(src){const n='g'+(++svgN)+'-';
 src=src.replace(/\sid=(["'])(.*?)\1/g,(m,q,v)=>` id=${q}${n}${v}${q}`).replace(/url\(\s*(["']?)#([^)"']+)\1\s*\)/g,(m,q,v)=>`url(#${n}${v})`).replace(/href=(["'])#/g,(m,q)=>`href=${q}#${n}`);
 return DOMPurify.sanitize(src,{USE_PROFILES:{svg:true,svgFilters:true},FORBID_TAGS:['style','a']})}
function tex(p){try{return katex.renderToString(p.src,{displayMode:p.display,throwOnError:false,strict:'ignore',trust:false})}catch(e){return `<span class="bigm">${esc(p.src)}</span>`}}
function md(src,path){
 const {text,parts}=C.splitMath(String(src));
 let h=DOMPurify.sanitize(marked.parse(text,{gfm:true}),{FORBID_TAGS:['style','form','input','button','textarea','select','iframe','svg'],FORBID_ATTR:['style','id','name']});
 h=h.replace(/="[^"]*"/g,a=>a.replace(/\uE000(\d+)\uE001/g,(m,i)=>esc(parts[i].src)));
 const put=p=>p.kind==='svg'?`<div class="fig">${cleanSvg(p.src)}</div>`:tex(p);
 h=h.replace(/<p>\s*\uE000(\d+)\uE001\s*<\/p>/g,(m,i)=>parts[i].kind==='svg'||parts[i].display?put(parts[i]):m).replace(/\uE000(\d+)\uE001/g,(m,i)=>put(parts[i]));
 const box=document.createElement('template');box.innerHTML=h;const d=box.content;
 const base=new URL(url(path.split('/').slice(0,-1).join('/'))+'/',location.href.split('#')[0]);
 d.querySelectorAll('img').forEach(img=>{const s=img.getAttribute('src')||'';if(!/^(https?:|data:)/i.test(s))img.src=new URL(s,base).href;img.loading='lazy';
  const w=document.createElement('div');w.className='fig';img.replaceWith(w);w.appendChild(img);if(img.alt){const c=document.createElement('span');c.className='cap';c.textContent=img.alt;w.after(c)}});
 d.querySelectorAll('.fig').forEach(f=>{const s=f.querySelector('svg'),vb=s&&(s.getAttribute('viewBox')||'').split(/[\s,]+/).map(Number);if(s&&!vb[2]&&+s.getAttribute('width')&&+s.getAttribute('height'))s.setAttribute('viewBox',`0 0 ${+s.getAttribute('width')} ${+s.getAttribute('height')}`);
  const w=s?(+s.getAttribute('width')||vb[2]||0):0;if(w>620)f.classList.add('wide');if(s&&!s.getAttribute('width')&&vb[2])s.style.width=vb[2]+'px'});
 d.querySelectorAll('a[href]').forEach(a=>{const x=a.getAttribute('href');if(/^https?:/i.test(x)){a.target='_blank';a.rel='noopener'}else if(!x.startsWith('#')){const f=decodeURIComponent(new URL(x,base).pathname),i=f.search(/\/(notes|quick)\//);a.href=i>=0&&/\.md$/.test(f)?'#/page/'+encodeURIComponent(f.slice(i+1)):new URL(x,base).href}});
 d.querySelectorAll('blockquote').forEach(bq=>{const p=bq.querySelector('p');if(!p)return;const m=p.innerHTML.match(/^\s*\[!(\w+)\]\s*(<br>)?\s*/i);if(!m)return;
  const [c,l,i]=CALLS[m[1].toUpperCase()]||['note',m[1],'bookmark'];p.innerHTML=p.innerHTML.slice(m[0].length);bq.classList.add('call',c);const e=document.createElement('div');e.className='cl';e.innerHTML=ic(i)+esc(l);bq.prepend(e)});
 d.querySelectorAll('table').forEach(t=>{if(t.closest('.katex'))return;const w=document.createElement('div');w.className='scroll';t.replaceWith(w);w.appendChild(t)});
 d.querySelectorAll('pre code[class*="language-"]').forEach(c=>{const l=c.className.match(/language-([\w+#-]+)/)[1];if(hljs.getLanguage(l))c.innerHTML=hljs.highlight(c.textContent,{language:l}).value});
 return box.innerHTML}
const MD=(s,p)=>`<div class="md">${md(s,p)}</div>`;

// ===== Navigation =====
const SECTIONS=[['notes','Notes','notebook','var(--notes)'],['quick','Quick Revision','sparkles','var(--quick)','Quick'],['tests','Topic Tests','clipboard-check','var(--tests)','Tests'],['mocks','Full Mocks','trophy','var(--mocks)','Mocks'],['mistakes','Mistake Book','bookmark','var(--mist)','Mistakes'],['progress','Progress','chart-bar','var(--prog)']];
let tick=null,cur=null,rv=null,rvf='all';
const stop=()=>{clearInterval(tick);tick=null};
function nav(on){document.body.classList.remove('bare');$('hdr').style.display=$('tabbar').style.display='';calcOpen(false);
 $('nav').innerHTML=$('tabs').innerHTML=SECTIONS.map(([k,n,i,c,s])=>`<a href="#/${k}" class="${on===k?'on':''}"${on===k?' aria-current="page"':''} aria-label="${n}" style="--tc:${c}">${ic(i)}${s||n}</a>`).join('')}
function bare(){document.body.classList.add('bare');$('hdr').style.display=$('tabbar').style.display='none'}
function err(e){nav('');$('app').innerHTML=`<div class="wrap"><div class="card"><h2>Something went wrong</h2><p class="notice bad">${esc(e.message||e)}</p><div class="row"><button class="btn p" data-act="reload">Reload</button><a class="btn" href="#/">Home</a></div></div></div>`}
const hero=(k,t,sub,extra='')=>`<section class="hero ${k}"><div class="wrap"><h1>${t}</h1><p style="opacity:.92;margin:6px 0 0">${sub}</p>${extra}</div></section>`;
let routeN=0;
async function route(){stop();closeSheet();const my=++routeN;
 let h=location.hash.slice(1)||'/';try{h=decodeURIComponent(h)}catch(e){}
 const p=h.split('/').filter(Boolean),rest=p.slice(1).join('/');
 try{await loadIndex();if(my!==routeN)return;scrollTo(0,0);
  if(p[0]==='notes'||p[0]==='quick')return vPages(p[0],p[1]);
  if(p[0]==='page')return await vPage(rest,my);
  if(p[0]==='tests')return vTests(p[1]);
  if(p[0]==='mocks')return vMocks();
  if(p[0]==='test')return await vStart(rest,my);
  if(p[0]==='result')return await vResult(p[1],my);
  if(p[0]==='mistakes')return vMistakes();
  if(p[0]==='progress')return vProgress();
  return vHome();
 }catch(e){if(my===routeN){console.error(e);err(e)}}}
const taking=()=>!!(cur&&cur.taking&&live);
const liveHash=()=>live?(live.practice?'#/test/practice':'#/test/'+encodeURIComponent(live.file)):'#/';
addEventListener('hashchange',()=>{if(taking()){if(location.hash!==liveHash()){history.pushState(null,'',liveHash());toast('A test is running. Submit it to leave this page.')}return}route()});

// ===== Home =====
const scored=()=>attempts.filter(a=>a.kind!=='mistakes');
function streakOf(){const days=new Set([...attempts.map(a=>ymd(a.submittedAt)),...Object.values(pages).filter(p=>p.read&&p.t).map(p=>ymd(p.t))]);let n=0;const d=new Date();if(!days.has(ymd(d)))d.setDate(d.getDate()-1);while(days.has(ymd(d))){n++;d.setDate(d.getDate()-1)}return n}
const openMist=()=>Object.values(mist).filter(m=>m.open);
function vHome(){nav('');document.title='GATE CS 2027';
 const all=SYL.flatMap(s=>s.topics),nP=r=>Object.values(IDX.page).filter(p=>p.root===r),read=nP('notes').filter(p=>isRead(p.path)).length;
 const days=Math.ceil((new Date(CFG.examStart+'T00:00')-Date.now())/864e5),T=IDX.tests.filter(t=>t.kind==='topic'),K=IDX.tests.filter(t=>t.kind==='mock');
 const card=(k,sub)=>{const s=SECTIONS.find(x=>x[0]===k);return `<a class="secc" href="#/${k}" style="--sc:${s[3]}"><span class="ico">${ic(s[2])}</span><span><h3>${s[1]}</h3><p>${sub}</p></span></a>`};
 const last=pages._last,ln=last&&Object.values(IDX.page).find(p=>p.path===last);
 $('app').innerHTML=hero('','GATE CS 2027','One topic, its questions, then its mistakes.',`<div class="pills">${days>0?`<span>${ic('clock')}${pl(days,'day')} to the exam window</span>`:''}<span>${ic('notebook')}${read} of ${all.length} topics read</span><span>${ic('flame')}${streakOf()} day streak</span></div>`)+
 `<div class="wrap lift">${liveCard()}${ln?`<a class="nextc" href="#/page/${encodeURIComponent(ln.path)}" style="--sc:${col(ln.code.slice(0,2))};margin-bottom:14px"><span class="tile" style="background:#ffffff2e;color:#fff">${ic('book')}</span><span class="tx"><small>Continue ${ln.root==='quick'?'revising':'reading'}</small><b>${esc(ln.topic)}</b><small>${esc(ln.subject)}</small></span>${ic('arrow-right')}</a>`:''}
 <div class="sec">${card('notes',`${nP('notes').length} of ${all.length} topics added`)}${card('quick',`${nP('quick').length} of ${all.length} topics added`)}${card('tests',pl(T.length,'test'))}${card('mocks',pl(K.length,'mock'))}${card('mistakes',`${openMist().length} to re-attempt`)}${card('progress',pl(scored().length,'attempt'))}</div>
 <div class="shd"><h2>Subjects</h2></div><div class="sgrid">${SYL.map(s=>{const r=s.topics.filter(t=>{const p=pageOf('notes',t.code);return p&&isRead(p.path)}).length;return `<a class="scard" href="#/notes/${s.no}" style="--sc:${col(s.no)}"><span class="row" style="flex-wrap:nowrap;gap:12px"><span class="tile"><b>${esc(s.short)}</b></span><b>${esc(s.name)}</b></span><div class="prog"><i style="width:${r/s.topics.length*100}%"></i></div><span class="mut small">${r} of ${s.topics.length} topics read</span></a>`}).join('')}</div><div style="height:30px"></div></div>`}

// ===== Notes and Quick Revision =====
let OPEN=new Set(LS.get('open',[]));
const setOpen=(k,on)=>{on?OPEN.add(k):OPEN.delete(k);LS.set('open',[...OPEN])};
const matchQ=(s,t,q)=>!q||(s.name+' '+t.name+' '+t.scope).toLowerCase().includes(q);
const Q={notes:'',quick:'',tests:''};
function group(root,s,rows,sub,q){const k=root+s.no,open=q||OPEN.has(k);return `<div class="subj${open?' open':''}" style="--sc:${col(s.no)}"><button class="shead" data-act="tog" data-k="${k}" aria-expanded="${!!open}"><span class="tile"><b>${esc(s.short)}</b></span><span class="tx"><b>${esc(s.name)}</b><span class="mut small">${sub}</span></span><span class="chev">${ic('chevron-right')}</span></button>${open?`<div class="sbody">${rows}</div>`:''}</div>`}
function pageRows(root,curPath){const q=Q[root];
 return SYL.map(s=>{const L=s.topics.filter(t=>matchQ(s,t,q));if(!L.length)return '';const has=s.topics.map(t=>pageOf(root,t.code)).filter(Boolean),r=has.filter(p=>isRead(p.path)).length;
  return group(root,s,L.map(t=>{const p=pageOf(root,t.code);return p?`<a class="trow${p.path===curPath?' cur':''}" href="#/page/${encodeURIComponent(p.path)}"><span class="no">${t.no}</span><span class="tx"><b>${esc(t.name)}</b></span>${pages[p.path]?.revise?`<span class="rv-t">${ic('star')}</span>`:''}${isRead(p.path)?`<span class="ok-t">${ic('check')}</span>`:''}</a>`:`<div class="trow off"><span class="no">${t.no}</span><span class="tx"><b>${esc(t.name)}</b></span><span class="small">Not added</span></div>`}).join(''),`${has.length} of ${s.topics.length} topics added · ${r} read`,q)}).join('')||'<p class="mut" style="padding:8px">No topic matches.</p>'}
const srch=(root)=>`<div class="srch">${ic('search')}<input id="q" data-root="${root}" type="search" placeholder="Search topics" aria-label="Search topics" autocomplete="off" value="${esc(Q[root])}"></div>`;
let listCur='';
function drawList(){const e=$('list');if(!e)return;const r=e.dataset.root;e.innerHTML=r==='tests'?testRows():pageRows(r,listCur)}
function vPages(root,no){nav(root);const s=SECTIONS.find(x=>x[0]===root);document.title=s[1]+' · GATE CS 2027';listCur='';Q[root]='';
 if(no)setOpen(root+no,true);
 const P=Object.values(IDX.page).filter(p=>p.root===root),r=P.filter(p=>isRead(p.path)).length,rev=P.filter(p=>pages[p.path]?.revise);
 $('app').innerHTML=hero(root,s[1],root==='notes'?'Full concept notes for every topic of the syllabus.':'Formulas, facts and traps, for the last days.',`<div class="pills"><span>${ic('check')}${r} read</span><span>${ic('file-text')}${pl(P.length,'page')}</span></div>`)+
 `<div class="wrap lift"><div class="card" style="margin-top:0">${srch(root)}</div>${rev.length?`<details class="card"><summary style="cursor:pointer"><b>Revise later (${rev.length})</b></summary>${rev.map(p=>`<a class="trow" href="#/page/${encodeURIComponent(p.path)}"><span class="tx"><b>${esc(p.topic)}</b><br><span class="mut small">${esc(p.subject)}</span></span></a>`).join('')}</details>`:''}<div id="list" data-root="${root}"></div><div style="height:30px"></div></div>`;
 drawList();if(no){const e=document.querySelector(`[data-k="${CSS.escape(root+no)}"]`);if(e&&no!=='01')e.scrollIntoView({block:'start'})}}
let curPage=null;
async function vPage(path,my){const p=Object.values(IDX.page).find(x=>x.path===path);if(!p)throw new Error('This page was not found.');
 nav(p.root);$('app').innerHTML=loading('Loading…');
 let {meta,body}=C.frontMatter(await getText(path));if(my!==routeN)return;
 const t=C.findTopic(SYL,p.code),s=subjOf(p.code),name=t?t.name:p.topic;let title=meta.title||name;
 const h1=body.match(/^\s*#\s+(.+)\n/);if(h1){if(!meta.title)title=h1[1].trim();body=body.slice(h1[0].length)}
 curPage=path;pages._last=path;LS.set('pages',pages);setOpen(p.root+p.code.slice(0,2),true);document.title=name+' · GATE CS 2027';
 let n=0;const toc=[],html=md(body,path).replace(/<h2>([\s\S]*?)<\/h2>/g,(m,x)=>{toc.push(x);return `<h2 id="sec-${n++}">${x}</h2>`});
 const seq=SYL.flatMap(x=>x.topics).map(x=>pageOf(p.root,x.code)).filter(Boolean),i=seq.indexOf(p),prev=seq[i-1],next=seq[i+1];
 const o=p.root==='notes'?'quick':'notes',other=pageOf(o,p.code),T=IDX.tests.filter(x=>x.code===p.code);
 const mins=Math.max(1,Math.round(body.split(/\s+/).length/180));
 const main=`<p class="crumb">${esc(s?s.name:p.subject)}</p><article class="card nmd" style="margin-top:6px"><div class="row mut small" style="gap:6px">${ic('clock')}${mins} min read</div><h1>${md(title,path).replace(/^<p>|<\/p>\s*$/g,'')}</h1>${html}</article>
 <div class="row nbtns" id="nbtn"></div>
 ${other||T.length?`<div class="row nbtns">${other?`<a class="btn" href="#/page/${encodeURIComponent(other.path)}">${ic(o==='quick'?'sparkles':'notebook')}${o==='quick'?'Quick revision':'Full notes'}</a>`:''}${T.map(x=>`<a class="btn p" href="#/test/${encodeURIComponent(x.path)}">${ic('player-play')}${T.length>1?'Test '+x.num:'Topic test'}</a>`).join('')}</div>`:''}
 ${next?`<a class="nextc" href="#/page/${encodeURIComponent(next.path)}"><span class="tx"><small>Next · ${esc(next.subject)}</small><b>${esc(next.topic)}</b></span>${ic('arrow-right')}</a>`:''}
 <div class="row" style="justify-content:space-between;margin:14px 0 40px">${prev?`<a class="btn s" href="#/page/${encodeURIComponent(prev.path)}">${ic('arrow-left')}${esc(prev.topic)}</a>`:'<span></span>'}<a class="btn s" href="#/${p.root}">All topics</a></div>`;
 const sc=`--sc:${col(p.code.slice(0,2))}`;
 if(wide()){listCur=path;Q[p.root]='';$('app').innerHTML=`<div class="npane"><aside class="naside" id="naside">${srch(p.root)}<div id="list" data-root="${p.root}" style="margin-top:12px"></div></aside><section class="nmain"><div class="nwt" style="${sc}"><div class="ncol">${main}</div>${toc.length>1?`<nav class="toc" aria-label="On this page"><b>On this page</b>${toc.map((x,k)=>`<a href="#" data-act="toc" data-k="${k}">${x.replace(/<a[^>]*>|<\/a>/g,'')}</a>`).join('')}</nav>`:''}</div></section></div>`;
  drawList();const a=$('naside'),c=a.querySelector('.cur');if(c)a.scrollTop=c.offsetTop-a.clientHeight/2}
 else $('app').innerHTML=`<div class="wrap" style="${sc};padding-top:14px"><a class="btn s" href="#/${p.root}">${ic('arrow-left')}Back</a>${main}</div>`;
 drawPageBtns();scrollTo(0,0)}
function drawPageBtns(){const e=$('nbtn'),s=pages[curPage]||{};if(!e)return;
 e.innerHTML=`<button class="btn" data-act="pset" data-k="read" aria-pressed="${!!s.read}" style="${s.read?'background:#15803d;border-color:#15803d;color:#fff':''}">${ic('check')}${s.read?'Read':'Mark as read'}</button><button class="btn" data-act="pset" data-k="revise" aria-pressed="${!!s.revise}" style="${s.revise?'border-color:var(--warn);color:var(--warn)':''}">${ic('star')}${s.revise?'In revise list':'Revise later'}</button>`}

// ===== Test lists =====
const attOf=p=>attempts.filter(a=>a.file===p).sort((a,b)=>b.submittedAt-a.submittedAt);
function testRow(t){const A=attOf(t.path),best=A.length?Math.max(...A.map(a=>a.score)):0;
 return `<div class="trow">${t.code?`<span class="no">${t.code.slice(3)}</span>`:`<span class="${A.length?'ok-t':'dot'}">${A.length?ic('check'):''}</span>`}<span class="tx"><b>${esc(t.name)}</b>${t.n||A.length?`<br><span class="mut small">${[t.n?`${pl(t.n,'question')} · ${pl(t.marks,'mark')} · ${t.dur} min`:'',A.length?`best ${m2(best)} of ${A[0].max}`:''].filter(Boolean).join(' · ')}</span>`:''}</span>${A.length?`<a class="btn s" href="#/result/${encodeURIComponent(A[0].id)}">Result</a>`:''}<a class="btn s${A.length?'':' p'}" href="#/test/${encodeURIComponent(t.path)}">${A.length?'Retake':'Start'}</a></div>`}
const liveCard=()=>live?`<div class="card" style="border:2px solid var(--acc);margin-top:0"><div class="row" style="justify-content:space-between"><span><b>${esc(live.title)}</b><br><span class="mut small">In progress${live.dur?` · ${hms(left())} left`:''}</span></span><a class="btn a" href="${liveHash()}">Resume</a></div></div>`:'';
function testRows(){const q=Q.tests;return SYL.map(s=>{const L=s.topics.filter(t=>matchQ(s,t,q));if(!L.length)return '';const T=IDX.tests.filter(t=>t.kind==='topic'&&t.code.slice(0,2)===s.no),done=T.filter(t=>attOf(t.path).length).length;
 return group('tests',s,L.map(t=>T.filter(x=>x.code===t.code).map(testRow).join('')||`<div class="trow off"><span class="no">${t.no}</span><span class="tx"><b>${esc(t.name)}</b></span><span class="small">Not added</span></div>`).join(''),`${pl(T.length,'test')} · ${done} done`,q)}).join('')||'<p class="mut" style="padding:8px">No topic matches.</p>'}
function vTests(no){nav('tests');document.title='Topic Tests · GATE CS 2027';Q.tests='';if(no)setOpen('tests'+no,true);
 $('app').innerHTML=hero('tests','Topic Tests','Previous year questions and practice, topic by topic.')+`<div class="wrap lift">${liveCard()}<div class="card" style="margin-top:0">${srch('tests')}</div><div id="list" data-root="tests"></div><div style="height:30px"></div></div>`;drawList()}
function vMocks(){nav('mocks');document.title='Full Mocks · GATE CS 2027';const T=IDX.tests.filter(t=>t.kind==='mock');
 $('app').innerHTML=hero('mocks','Full Mocks','65 questions, 100 marks, 180 minutes.')+`<div class="wrap lift">${liveCard()}<div class="card" style="margin-top:0;--sc:var(--mocks)">${T.map(testRow).join('')||`<div class="empty"><span class="tile">${ic('trophy')}</span><h3>No mocks yet</h3><p class="mut">Full mocks appear here once they are added.</p></div>`}</div></div>`}

// ===== Loading tests =====
const cache={};
async function loadTest(path){if(cache[path])return cache[path];
 let j;const raw=await getText(path);try{j=JSON.parse(raw)}catch(e){throw new Error(`${path} is not valid JSON: ${e.message}`)}
 const info=C.testInfo(path,SYL)||{kind:'topic',name:path},problems=[],qs=[],seen=new Set();
 (Array.isArray(j.questions)?j.questions:[]).forEach((r,i)=>{const {q,errs}=C.normQuestion(r,j.topic);if(q&&seen.has(q.no)){errs.push('question number is used twice')}
  if(errs.length){problems.push(`Question ${r&&r.no||i+1}: ${errs.join('; ')}`);return}seen.add(q.no);q.file=path;q.key=path+'#'+q.no;qs.push(q)});
 const marks=qs.reduce((s,q)=>s+q.marks,0);
 return cache[path]={path,kind:info.kind,code:j.topic||info.code,title:info.name,instructions:j.instructions||'',dur:j.durationMinutes>0?j.durationMinutes:info.kind==='mock'?V.mockMinutes:Math.max(5,Math.round(marks*V.topicMinutesPerMark)),qs,marks,problems}}
// Questions for a list of keys "file#no", e.g. from the Mistake Book. Missing ones are skipped.
async function loadKeys(keys){const by={},miss=[];await Promise.all([...new Set(keys.map(k=>k.slice(0,k.lastIndexOf('#'))))].map(async f=>{try{(await loadTest(f)).qs.forEach(q=>by[q.key]=q)}catch(e){miss.push(e)}}));
 return {by,offline:miss.length&&!Object.keys(by).length?miss[0]:null}}

// ===== Taking a test =====
const left=()=>(live.startedAt+live.dur*60000-Date.now())/1000;
const saveLive=()=>LS.set('live',live);
const chips=q=>`<span class="chip">${q.type}</span><span class="chip">${pl(q.marks,'mark')}</span>`;
async function vStart(path,my){nav('tests');
 if(path==='practice'){if(!live||!live.practice){location.replace('#/mistakes');return}
  const {by,offline}=await loadKeys(live.practice);if(offline)throw offline;const qs=live.practice.map(k=>by[k]).filter(Boolean);if(my!==routeN)return;
  if(qs.length!==live.practice.length||!qs.length){live=null;LS.del('live');toast('Some of these questions were removed, so this practice was closed.');location.replace('#/mistakes');return}
  cur={t:{title:live.title,kind:'mistakes',qs},taking:true};live.enteredAt=Date.now();return drawQ()}
 if(live&&live.file!==path){$('app').innerHTML=`<div class="wrap"><div class="card"><h2>Another test is in progress</h2><p>Submit <b>${esc(live.title)}</b> before you start a new one.</p><div class="row"><a class="btn a" href="${liveHash()}">Resume it</a><button class="btn" data-act="discard">Discard it</button></div></div></div>`;return}
 $('app').innerHTML=loading('Loading test…');const t=await loadTest(path);if(my!==routeN)return;
 if(live){cur={t,taking:true};if(live.i>=t.qs.length)live.i=0;live.enteredAt=Date.now();return left()<=0?submit(true):drawQ()}
 nav(t.kind==='mock'?'mocks':'tests');document.title=t.title+' · GATE CS 2027';const A=attOf(path),cnt=C.TYPES.map(y=>[y,t.qs.filter(q=>q.type===y).length]).filter(x=>x[1]);
 $('app').innerHTML=hero(t.kind==='mock'?'mocks':'tests',esc(t.title),t.kind==='mock'?'Full Mock':esc(subjOf(t.code||'')?.name||''),`<div class="pills"><span>${ic('file-text')}${pl(t.qs.length,'question')}</span><span>${ic('target')}${pl(t.marks,'mark')}</span><span>${ic('clock')}${t.dur} minutes</span></div>`)+
 `<div class="wrap lift"><div class="card" style="margin-top:0">${t.instructions?MD(t.instructions,path):''}
 <div style="margin-bottom:12px">${cnt.map(([y,n])=>`<div class="tl"><span><b>${y}</b> · ${pl(n,'question')}<br><span class="mut small">${{MCQ:'One option is correct. Wrong answer: −1/3 for 1 mark, −2/3 for 2 marks.',MSQ:'One or more options are correct. No partial marks, no negative marks.',NAT:'Type a number. No negative marks.'}[y]}</span></span></div>`).join('')}</div>
 <p class="mut small">The timer keeps running if you close the page. Open the test again to resume. It is submitted automatically when time runs out.</p>
 ${t.problems.length?`<div class="notice bad">${pl(t.problems.length,'question')} left out because of errors in the file:<br>${t.problems.slice(0,6).map(esc).join('<br>')}</div>`:''}
 ${A.length?`<p class="small">Attempted ${pl(A.length,'time')}. Best score: <b>${m2(Math.max(...A.map(a=>a.score)))}</b> of ${A[0].max}.</p>`:''}
 <div class="row"><button class="btn p" data-act="begin"${t.qs.length?'':' disabled'}>${ic('player-play')}Start test</button><a class="btn" href="#/${t.kind==='mock'?'mocks':'tests'}">Back</a></div></div></div>`;
 cur={t,taking:false}}
function begin(practice){const t=cur.t;live={file:practice?null:t.path,practice:practice||null,title:t.title,dur:practice?0:t.dur,startedAt:Date.now(),ans:{},flag:{},spent:{},seen:{},i:0,enteredAt:Date.now()};
 if(practice)live.practice=t.qs.map(q=>q.key);saveLive();cur.taking=true;if(location.hash!==liveHash())history.pushState(null,'',liveHash());drawQ()}
function account(){if(!live)return;const now=Date.now();live.spent[live.i]=(live.spent[live.i]||0)+Math.max(0,(now-(live.enteredAt||now))/1000);live.enteredAt=now}
function moveTo(i){account();live.i=i;saveLive();drawQ()}
const state=i=>{const a=C.answered(cur.t.qs[i],live.ans[i]);return live.flag[i]?(a?'mr am':'mr'):a?'an':live.seen[i]?'na':'nv'};
function palHtml(){const qs=cur.t.qs,n={nv:0,na:0,an:0,mr:0,'mr am':0};qs.forEach((q,i)=>n[state(i)]++);
 const ga=qs.map((q,i)=>i).filter(i=>qs[i].topic.startsWith('11.')),cs=qs.map((q,i)=>i).filter(i=>!qs[i].topic.startsWith('11.'));
 const L=l=>`<div class="pal">${l.map(i=>`<button class="${state(i)}${i===live.i?' c':''}" data-act="jump" data-k="${i}" aria-label="Question ${i+1}">${i+1}</button>`).join('')}</div>`;
 const groups=cur.t.kind==='mock'&&ga.length&&cs.length?`<b>General Aptitude</b>${L(ga)}<b>Computer Science</b>${L(cs)}`:L(qs.map((q,i)=>i));
 return `<div class="leg"><span><i class="an">${n.an}</i>Answered</span><span><i class="na">${n.na}</i>Not answered</span><span><i>${n.nv}</i>Not visited</span><span><i class="mr">${n.mr}</i>Marked for review</span><span style="grid-column:1/-1"><i class="mr am">${n['mr am']}</i>Answered and marked for review (is evaluated)</span></div>${groups}`}
function answerHtml(q,i){const a=live.ans[i];
 if(q.type==='NAT')return `<div class="nat"><label class="mut small" for="nat">Your answer</label><input id="nat" inputmode="decimal" autocomplete="off" value="${esc(a||'')}"><div class="npad">${['1','2','3','4','5','6','7','8','9','.','0','-'].map(k=>`<button data-act="npad" data-k="${k}">${k==='-'?'−':k}</button>`).join('')}<button data-act="npad" data-k="back" style="grid-column:1/-1">Backspace</button></div></div>`;
 const on=k=>q.type==='MSQ'?(a||[]).includes(LET[k]):a===LET[k];
 return `<p class="mut small" style="margin:12px 0 4px">${q.type==='MSQ'?'Choose every correct option.':'Choose one option.'}</p>`+q.options.map((o,k)=>`<button class="opt${on(k)?' on':''}" data-act="opt" data-k="${LET[k]}" aria-pressed="${on(k)}"><span class="o${q.type==='MSQ'?' sq':''}">${LET[k]}</span>${MD(o,q.file)}</button>`).join('')}
function drawQ(keep){stop();bare();const t=cur.t,qs=t.qs,i=live.i,q=qs[i];live.seen[i]=1;saveLive();document.title=t.title;
 $('app').innerHTML=`<div class="tbar"><div class="wrap"><button class="btn s" data-act="pal">Q ${i+1}/${qs.length} ▾</button><span class="ttl">${esc(t.title)}</span><span id="tm" class="tm" role="timer"></span><button class="btn s" data-act="calc" aria-label="Calculator">${ic('calculator')}<span class="hide-sm">Calculator</span></button><button class="btn s a" data-act="askSub">Submit</button></div></div>
 <div class="wrap twrap"><div class="tgrid"><div><article class="card"><div class="row" style="gap:6px;margin-bottom:10px"><b>Question ${i+1}</b>${chips(q)}${live.flag[i]?'<span class="chip" style="color:var(--warn)">Marked for review</span>':''}</div>${MD(q.question,q.file)}<div id="ans">${answerHtml(q,i)}</div></article>
 <div class="tfoot"><button class="btn" data-act="prv"${i?'':' disabled'}>${ic('arrow-left')}Previous</button><button class="btn" data-act="clr">Clear response</button><span class="sp"></span><button class="btn" data-act="flg">${live.flag[i]?'Unmark':'Mark for review'}</button><button class="btn p" data-act="nxt">${i<qs.length-1?'Save and next':'Finish'}</button></div></div>
 <aside class="tside card" id="side"></aside></div></div>`;
 $('side').innerHTML=palHtml();
 const up=()=>{const e=$('tm');if(!e||!live)return;if(!live.dur){e.textContent=hms((Date.now()-live.startedAt)/1000);return}const s=left();e.textContent=hms(s);e.classList.toggle('low',s<300);if(s<=0){stop();submit(true)}};up();if(live)tick=setInterval(up,1000);
 if(!keep)scrollTo(0,0)}
function redrawAns(){saveLive();const q=cur.t.qs[live.i];$('ans').innerHTML=answerHtml(q,live.i);$('side').innerHTML=palHtml()}
function setNat(v){v=v.replace(/[\u2212\u2013]/g,'-').replace(/[^0-9.\-]/g,'').replace(/(?!^)-/g,'').replace(/(\..*)\./g,'$1').slice(0,20);if(v)live.ans[live.i]=v;else delete live.ans[live.i];saveLive();$('side').innerHTML=palHtml();return v}
function askSub(){const n=cur.t.qs.length,a=cur.t.qs.filter((q,i)=>C.answered(q,live.ans[i])).length,f=Object.keys(live.flag).length;
 sheet(`<h2>Submit the test?</h2><p>${a} answered, <b>${n-a} not answered</b>, ${f} marked for review.${live.dur?`<br><span class="mut">${hms(left())} left.</span>`:''}</p><div class="row"><button class="btn a" data-act="doSub">Submit</button><button class="btn" data-act="close">Continue test</button></div>`)}
function submit(auto){closeSheet();stop();if(!live)return;account();const t=cur.t,now=live.dur?Math.min(Date.now(),live.startedAt+live.dur*60000):Date.now();
 let m3=0,n={correct:0,wrong:0,skipped:0};
 const responses=t.qs.map((q,i)=>{const g=C.grade(q,live.ans[i]);n[g.st]++;m3+=g.m3;return {k:q.key,st:g.st,a:g.st==='skipped'?null:live.ans[i],m3:g.m3,marks:q.marks,type:q.type,topic:q.topic,t:Math.round(live.spent[i]||0),f:live.flag[i]?1:0}});
 const a={id:'a'+now.toString(36)+Math.random().toString(36).slice(2,5),file:t.path||null,title:t.title,kind:t.kind,startedAt:live.startedAt,submittedAt:now,auto:!!auto,timeSec:Math.round((now-live.startedAt)/1000),score:Math.round(m3/3*100)/100,max:t.qs.reduce((s,q)=>s+q.marks,0),...n,responses};
 let added=0;t.qs.forEach((q,i)=>{const r=responses[i],m=mist[q.key];
  if(r.st==='wrong'){if(!m||!m.open)added++;mist[q.key]={...(m||{note:'',wrong:0,addedAt:now}),topic:q.topic,type:q.type,marks:q.marks,open:true,wrong:(m?.wrong||0)+1,t:now}}
  else if(r.st==='correct'&&m&&m.open)mist[q.key]={...m,open:false,t:now}});
 attempts.push(a);const ok=LS.set('attempts',attempts);saveMist();if(ok){LS.del('live')}live=null;cur=null;
 if(auto)toast('Time is up. The test was submitted.');else if(added)toast(`${pl(added,'question')} added to the Mistake Book.`);
 rv={a,by:Object.fromEntries(t.qs.map(q=>[q.key,q]))};rvf='all';history.replaceState(null,'','#/result/'+a.id);drawResult();scrollTo(0,0)}

// ===== Result =====
async function vResult(id,my){const a=attempts.find(x=>x.id===id);if(!a)throw new Error('This attempt is not saved on this device.');
 nav('');$('app').innerHTML=loading('Loading result…');const {by}=await loadKeys(a.responses.map(r=>r.k));if(my!==routeN)return;rv={a,by};rvf='all';drawResult()}
function agg(rs,key){const o={};for(const r of rs){const k=key(r),x=o[k]=o[k]||{c:0,w:0,s:0,t:0,m3:0,max:0};x[r.st[0]]++;x.t+=r.t;x.m3+=r.m3;x.max+=r.marks}return o}
const acc=v=>v.c+v.w?Math.round(v.c/(v.c+v.w)*100):null;
function bars(o,name){return Object.entries(o).map(([k,v])=>({k,v,p:acc(v)})).sort((a,b)=>(a.p??101)-(b.p??101)).map(({k,v,p})=>`<div class="bar"><span>${esc(name(k))}</span><span class="t"><i class="${p===null?'':p<50?'lo':p<70?'mid':''}" style="width:${p||0}%"></i></span><span class="num">${p===null?'–':p+'%'} <span class="mut small">${v.c}/${v.c+v.w+v.s}</span></span></div>`).join('')||'<p class="mut">No data yet.</p>'}
const weakLinks=c=>{const L=[['notes','Notes'],['quick','Quick revision']].map(([r,n])=>{const p=pageOf(r,c);return p?`<a class="btn s" href="#/page/${encodeURIComponent(p.path)}">${n}</a>`:''}).join('');return L?`<span class="row">${L}</span>`:''};
function weakList(o,minAtt){return Object.entries(o).map(([k,v])=>({k,v,p:acc(v),lost:v.max-v.m3/3})).filter(x=>x.p!==null?x.p<V.weak&&x.v.c+x.v.w>=minAtt:x.v.s&&minAtt===1).sort((a,b)=>b.lost-a.lost)}
const weakHtml=L=>L.map(x=>`<div class="tl" style="flex-wrap:wrap"><span><b>${esc(topicName(x.k))}</b><br><span class="mut small">${esc(subjOf(x.k)?.name||'')} · ${x.p===null?'not attempted':x.p+'% accuracy'} · ${m2(x.lost)} of ${pl(x.v.max,'mark')} lost</span></span>${weakLinks(x.k)}</div>`).join('');
function drawResult(){const {a,by}=rv,R=a.responses;nav(a.kind==='mock'?'mocks':a.kind==='mistakes'?'mistakes':'tests');document.title='Result · '+a.title;
 const att=a.correct+a.wrong,mx=Math.max(1,...R.map(r=>r.t)),neg=R.reduce((s,r)=>s+Math.min(0,r.m3),0)/3,topics=agg(R,r=>r.topic),weak=weakList(topics,1),subs=agg(R,r=>r.topic.slice(0,2));
 const keep=r=>rvf==='all'||r.st===rvf||(rvf==='f'&&r.f);
 $('app').innerHTML=`<section class="hero ${a.kind==='mock'?'mocks':a.kind==='mistakes'?'mistakes':'tests'}"><div class="wrap"><p class="kick">${esc(a.title)} · ${dshort(a.submittedAt)}</p><div class="row" style="align-items:flex-end;gap:10px"><span class="big">${m2(a.score)}</span><span style="font-size:22px;opacity:.9;padding-bottom:8px">of ${a.max}</span></div>
 <div class="res"><div><b>${att?Math.round(a.correct/att*100)+'%':'–'}</b>Accuracy</div><div><b>${a.correct}</b>Correct</div><div><b>${a.wrong}</b>Wrong</div><div><b>${a.skipped}</b>Not answered</div><div><b>${m2(neg)}</b>Negative marks</div><div><b>${hms(a.timeSec)}</b>Time taken</div></div></div></section>
 <div class="wrap"><div class="card"><h2>Weak topics</h2>${weak.length?weakHtml(weak):'<p class="mut" style="margin:6px 0 0">None in this test. Topics below 60% accuracy are listed here.</p>'}</div>
 ${Object.keys(subs).length>1?`<div class="card"><h2>Subject accuracy</h2>${bars(subs,k=>subjOf(k)?.name||k)}</div>`:''}
 <div class="card"><h2>Question type</h2>${bars(agg(R,r=>r.type),k=>k)}</div>
 <div class="card"><h2>Time per question</h2><p class="mut small" style="margin:2px 0 0">Average ${hms(R.reduce((s,r)=>s+r.t,0)/R.length)}. Green is correct, red is wrong, grey is not answered. Tap a bar to open the question.</p><div class="tq">${R.map((r,i)=>`<a href="#" data-act="goq" data-k="${i}" class="${r.st}" title="Question ${i+1}: ${hms(r.t)}" aria-label="Question ${i+1}, ${hms(r.t)}"><i style="height:${Math.round(r.t/mx*96)}px"></i>${i+1}</a>`).join('')}</div></div>
 <div class="shd"><h2>Solutions</h2></div><div class="row" id="rvb">${[['all','All'],['wrong','Wrong'],['skipped','Not answered'],['correct','Correct'],['f','Marked']].map(([k,n])=>`<button class="btn s${rvf===k?' p':''}" data-act="rvf" data-k="${k}">${n}</button>`).join('')}</div>
 ${R.map((r,i)=>keep(r)?solCard(r,i,by[r.k]):'').join('')||'<p class="mut">No questions in this filter.</p>'}
 <div class="row" style="margin:20px 0 40px">${a.file?`<a class="btn p" href="#/test/${encodeURIComponent(a.file)}">Retake</a>`:''}<a class="btn" href="#/mistakes">Mistake Book</a><a class="btn" href="#/progress">Progress</a></div></div>`}
const showAns=(q,r)=>r.a==null?'Not answered':Array.isArray(r.a)?[...r.a].sort().join(', '):r.a;
const qReview=(q,r)=>MD(q.question,q.file)+optHtml(q,r);
function optHtml(q,r){return (q.type==='NAT'?'':q.options.map((o,k)=>{const L=LET[k],cor=[].concat(q.ans).includes(L),me=r&&[].concat(r.a||[]).includes(L);return `<div class="opt${cor?' ok':me?' no':''}" style="cursor:default"><span class="o${q.type==='MSQ'?' sq':''}">${L}</span>${MD(o,q.file)}</div>`}).join(''))}
const solution=q=>`<div class="sol"><b>Correct answer: ${esc(C.ansText(q))}</b>${q.solution?MD(q.solution,q.file):'<span class="mut">No solution was added for this question.</span>'}</div>`;
function solCard(r,i,q){const c=r.st==='correct'?'var(--ok)':r.st==='wrong'?'var(--bad)':'var(--mut)',m=mist[r.k];
 return `<article class="card" id="q-${i}"><div class="row" style="gap:6px;margin-bottom:10px"><b>Question ${i+1}</b><span class="chip" style="color:${c}">${r.st==='skipped'?'Not answered':r.st==='correct'?'Correct':'Wrong'} · ${r.m3>0?'+':''}${m2(r.m3/3)}</span><span class="chip">${r.type}</span><span class="chip">${hms(r.t)}</span></div>
 <p class="mut small" style="margin:-4px 0 8px">${esc(topicName(r.topic))}${q&&q.source?' · '+esc(q.source):''}</p>
 ${q?`${qReview(q,r)}<p style="margin:10px 0 0">Your answer: <b>${esc(showAns(q,r))}</b></p>${solution(q)}<button class="lnk" data-act="madd" data-k="${esc(r.k)}"${m&&m.open?' disabled style="color:var(--mut);text-decoration:none"':''}>${m&&m.open?'In the Mistake Book':'Add to the Mistake Book'}</button>`:`<p class="notice bad">This question is no longer on the site, so only your answer is shown: ${esc(showAns(null,r))}</p>`}</article>`}

// ===== Mistake Book =====
let mTab='open',mSub='';
async function vMistakes(){nav('mistakes');document.title='Mistake Book · GATE CS 2027';
 const E=Object.entries(mist).filter(([k,m])=>m.open===(mTab==='open')),subs=[...new Set(E.map(([k,m])=>m.topic.slice(0,2)))].sort();if(mSub&&!subs.includes(mSub))mSub='';
 const L=E.filter(([k,m])=>!mSub||m.topic.startsWith(mSub+'.')).sort((a,b)=>b[1].t-a[1].t),nO=openMist().length,nF=Object.keys(mist).length-nO;
 $('app').innerHTML=hero('mistakes','Mistake Book','Every wrong answer lands here. Answer it correctly once and it moves to Fixed.')+`<div class="wrap lift">${liveCard()}<div class="seg"><button class="${mTab==='open'?'on':''}" data-act="mtab" data-k="open">To re-attempt (${nO})</button><button class="${mTab==='fixed'?'on':''}" data-act="mtab" data-k="fixed">Fixed (${nF})</button></div>
 ${E.length?`<div class="row" style="margin:14px 0"><select id="msub" aria-label="Subject"><option value="">All subjects</option>${subs.map(s=>`<option value="${s}"${s===mSub?' selected':''}>${esc(subjOf(s)?.name||s)}</option>`).join('')}</select><button class="btn p" data-act="mprac">${ic('player-play')}Re-attempt ${pl(Math.min(L.length,30),'question')}</button></div><div id="ml">${loading('Loading questions…')}</div>`:
 `<div class="card empty"><span class="tile" style="--sc:var(--mist)">${ic('bookmark')}</span><h3>${mTab==='open'?'Nothing to re-attempt':'Nothing fixed yet'}</h3><p class="mut">${mTab==='open'?'Wrong answers from tests and mocks are saved here automatically.':'Questions you answer correctly on a re-attempt move here.'}</p></div>`}</div>`;
 if(!E.length)return;const my=routeN,{by,offline}=await loadKeys(L.map(x=>x[0])),e=$('ml');if(my!==routeN||!e)return;
 if(offline){e.innerHTML=`<p class="notice bad">${esc(offline.message)}</p>`;return}
 mList=L.map(x=>x[0]);
 e.innerHTML=L.map(([k,m],i)=>{const q=by[k];return `<article class="card"><div class="row" style="gap:6px;margin-bottom:8px"><span class="chip">${esc(m.type)}</span><span class="chip">${pl(m.marks,'mark')}</span><span class="chip" style="color:var(--bad)">Wrong ${pl(m.wrong,'time')}</span></div><p class="mut small" style="margin:0 0 8px">${esc(topicName(m.topic))}${q&&q.source?' · '+esc(q.source):''}</p>
 ${q?`${MD(q.question,q.file)}<details><summary class="lnk" style="text-decoration:none">Show options and solution</summary>${optHtml(q,null)}${solution(q)}</details>`:'<p class="notice bad">This question is no longer on the site.</p>'}
 <label class="mut small" for="mn${i}" style="display:block;margin-top:10px">My note: what went wrong, and the right idea</label><textarea id="mn${i}" data-note="${esc(k)}">${esc(m.note||'')}</textarea>
 <div class="row"><button class="lnk" data-act="mfix" data-k="${esc(k)}">${m.open?'Move to Fixed':'Move back to re-attempt'}</button><button class="lnk" data-act="mdel" data-k="${esc(k)}" style="color:var(--bad)">Remove</button></div></article>`}).join('')}
let mList=[];
async function practise(){if(live){toast('Submit the running test first.');return}
 const keys=mList.slice(),{by}=await loadKeys(keys),qs=keys.map(k=>by[k]).filter(Boolean).slice(0,30);if(!qs.length){toast('These questions could not be loaded.');return}
 cur={t:{title:'Mistake Book re-attempt',kind:'mistakes',qs},taking:false};begin(true)}

// ===== Progress =====
function vProgress(){nav('progress');document.title='Progress · GATE CS 2027';
 const A=scored().sort((a,b)=>a.submittedAt-b.submittedAt),R=A.flatMap(a=>a.responses),c=R.filter(r=>r.st==='correct').length,w=R.filter(r=>r.st==='wrong').length,T=attempts.reduce((s,a)=>s+a.timeSec,0),mk=A.filter(a=>a.kind==='mock');
 const days={};attempts.forEach(a=>{const d=ymd(a.submittedAt);days[d]=(days[d]||0)+1});const last=Array.from({length:28},(_,i)=>{const d=new Date();d.setDate(d.getDate()-27+i);return ymd(d)});
 const weak=weakList(agg(R,r=>r.topic),3).slice(0,8),nT=SYL.reduce((s,x)=>s+x.topics.length,0),read=SYL.flatMap(s=>s.topics).filter(t=>{const p=pageOf('notes',t.code);return p&&isRead(p.path)}).length;
 $('app').innerHTML=hero('progress','Progress','Saved only in this browser. Export a file to back it up or move it.')+`<div class="wrap lift"><div class="stats">
 ${[['Tests taken',A.length],['Accuracy',c+w?Math.round(c/(c+w)*100)+'%':'–'],['Questions answered',c+w],['Topics read',`${read}/${nT}`],['To re-attempt',openMist().length],['Test time',T<3600?Math.round(T/60)+' min':(T/3600).toFixed(1)+' h']].map(([l,v])=>`<div class="stat"><span class="mut small">${l}</span><b>${v}</b></div>`).join('')}</div>
 <div class="card"><h2>Back up or move progress</h2><p class="mut" style="margin:4px 0 12px">The file holds attempts, the Mistake Book with your notes, and reading status. Importing adds to what is already here.</p><div class="row"><button class="btn p" data-act="export">${ic('download')}Export</button><button class="btn" data-act="import">${ic('upload')}Import</button><input type="file" id="imp" accept=".json,application/json" hidden></div></div>
 <div class="card"><h2>Weak topics</h2>${weak.length?weakHtml(weak):'<p class="mut" style="margin:6px 0 0">Topics below 60% accuracy appear here after at least 3 answered questions.</p>'}</div>
 <div class="card"><h2>Full mock scores</h2>${mk.length?`<div class="cols">${mk.slice(-30).map(a=>`<div title="${esc(a.title)}"><span class="num">${m2(Math.round(a.score))}</span><i style="height:${Math.round(Math.max(0,a.score/a.max)*100)}%"></i><span class="mut">${esc(a.title.replace('Full Mock ','M'))}</span></div>`).join('')}</div>`:'<p class="mut" style="margin:6px 0 0">Scores appear after the first full mock.</p>'}</div>
 <div class="card"><h2>Subject accuracy</h2>${bars(agg(R,r=>r.topic.slice(0,2)),k=>subjOf(k)?.name||k)}</div>
 <div class="card"><h2>Question type accuracy</h2>${bars(agg(R,r=>r.type),k=>k)}</div>
 <div class="card"><h2>Last 4 weeks</h2><p class="mut small" style="margin:2px 0 8px">Each square is a day. Darker means more tests.</p><div class="days">${last.map(d=>`<i class="${days[d]>1?'l2':days[d]?'l1':''}" title="${d}: ${pl(days[d]||0,'test')}"></i>`).join('')}</div></div>
 <div class="card"><h2>All attempts</h2>${attempts.slice().sort((a,b)=>b.submittedAt-a.submittedAt).slice(0,60).map(a=>`<div class="tl"><span>${esc(a.title)}<br><span class="mut small">${dshort(a.submittedAt)} · ${a.correct} correct · ${a.wrong} wrong · ${a.skipped} not answered · ${hms(a.timeSec)}</span></span><a class="btn s" href="#/result/${encodeURIComponent(a.id)}">${m2(a.score)} / ${a.max}</a></div>`).join('')||'<p class="mut" style="margin:6px 0 0">No attempts yet.</p>'}</div></div>`}
function exportFile(){const b=new Blob([JSON.stringify({app:'gate-cs',version:1,exportedAt:new Date().toISOString(),attempts,mistakes:mist,pages})],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`gate-cs-progress-${ymd(Date.now())}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
// Import merges: attempts by id; mistakes and pages keep whichever copy changed last.
function importData(j){const num=x=>typeof x==='number'&&Number.isFinite(x),str=x=>typeof x==='string';
 if(!j||j.app!=='gate-cs'||!Array.isArray(j.attempts))throw new Error('This is not a progress file from this site.');
 const okR=r=>r&&str(r.k)&&r.k.includes('#')&&['correct','wrong','skipped'].includes(r.st)&&num(r.m3)&&num(r.marks)&&num(r.t)&&C.TYPES.includes(r.type)&&/^\d\d\.\d\d$/.test(r.topic);
 const okA=a=>a&&str(a.id)&&str(a.title)&&['topic','mock','mistakes'].includes(a.kind)&&(a.file===null||str(a.file))&&['submittedAt','startedAt','timeSec','score','max','correct','wrong','skipped'].every(k=>num(a[k]))&&Array.isArray(a.responses)&&a.responses.length&&a.responses.every(okR);
 const have=new Set(attempts.map(a=>a.id)),add=j.attempts.filter(a=>okA(a)&&!have.has(a.id));
 const A=[...attempts,...add],M={...mist},P={...pages};
 for(const [k,m] of Object.entries(j.mistakes||{}))if(k.includes('#')&&m&&num(m.t)&&num(m.wrong)&&num(m.marks)&&/^\d\d\.\d\d$/.test(m.topic)&&(!M[k]||m.t>M[k].t))M[k]={...m,open:!!m.open,note:str(m.note)?m.note:''};
 for(const [k,p] of Object.entries(j.pages||{}))if(k!=='_last'&&p&&num(p.t)&&(!P[k]||p.t>P[k].t))P[k]={read:!!p.read,revise:!!p.revise,t:p.t};
 if(!(LS.set('attempts',A)&&LS.set('mistakes',M)&&LS.set('pages',P))){LS.set('attempts',attempts);LS.set('mistakes',mist);LS.set('pages',pages);throw new Error('Not enough browser storage for this file. Nothing was changed.')}
 attempts=A;mist=M;pages=P;return add.length}

// ===== Calculator =====
const calc=new GateCalc.Calc();
const KEYS=[['deg','Deg'],['rad','Rad'],['MC','MC'],['MR','MR'],['MS','MS'],['M+','M+'],['M-','M−'],
 ['sin','sin'],['cos','cos'],['tan','tan'],['asin','sin<sup>−1</sup>'],['acos','cos<sup>−1</sup>'],['atan','tan<sup>−1</sup>'],['mod','mod'],
 ['sinh','sinh'],['cosh','cosh'],['tanh','tanh'],['asinh','sinh<sup>−1</sup>'],['acosh','cosh<sup>−1</sup>'],['atanh','tanh<sup>−1</sup>'],['EXP','Exp'],
 ['ln','ln'],['log','log'],['log2','log<sub>2</sub>'],['logy','log<sub>y</sub>x'],['exp','e<sup>x</sup>'],['pow10','10<sup>x</sup>'],['^','x<sup>y</sup>','o'],
 ['fact','n!'],['(','(','o'],[')',')','o'],['back','⌫','r'],['C','C','r'],['neg','+/−'],['yroot','<sup>y</sup>√x'],
 ['abs','|x|'],['pi','π'],['7','7','n'],['8','8','n'],['9','9','n'],['÷','÷','o'],['sqrt','√x'],
 ['inv','1/x'],['e','e'],['4','4','n'],['5','5','n'],['6','6','n'],['×','×','o'],['cbrt','<sup>3</sup>√x'],
 ['sq','x<sup>2</sup>'],['pct','%'],['1','1','n'],['2','2','n'],['3','3','n'],['−','−','o'],['cube','x<sup>3</sup>'],
 ['0','0','n'],['.','.','n'],['+','+','o'],['=','=','eq']];
function calcOpen(on){const c=$('calc');if(on===undefined)on=c.hidden;c.hidden=!on;if(!on)return;
 c.innerHTML=`<div class="chd" id="chd"><span>Scientific calculator</span><button class="btn s" data-act="calc" aria-label="Close calculator">Close</button></div><div class="cx"><bdi id="cx"></bdi></div><div class="cd" id="cd" aria-live="polite"></div><div class="ck">${KEYS.map(([k,l,x])=>`<button data-act="ck" data-k="${k}" class="${x||''}"${k==='0'||k==='='?' style="grid-column:span 2"':k==='+'?' style="grid-column:span 2"':''}>${l}</button>`).join('')}</div>`;drawCalc()}
function drawCalc(){$('cd').textContent=calc.cur;$('cx').textContent=(calc.mem?'M  ':'')+calc.expr;document.querySelectorAll('#calc [data-k=deg],#calc [data-k=rad]').forEach(b=>b.classList.toggle('on',(b.dataset.k==='deg')===calc.deg))}
{let d=null;addEventListener('pointerdown',e=>{if(!e.target.closest('#chd')||e.target.closest('button'))return;const r=$('calc').getBoundingClientRect();d={x:e.clientX-r.left,y:e.clientY-r.top,w:r.width,h:r.height}});
 addEventListener('pointermove',e=>{if(!d)return;const s=$('calc').style;s.right=s.bottom='auto';s.left=Math.max(0,Math.min(innerWidth-d.w,e.clientX-d.x))+'px';s.top=Math.max(0,Math.min(innerHeight-60,e.clientY-d.y))+'px'});
 for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>d=null)}

// ===== Dialog =====
let dlgBack=null;
function sheet(h){dlgBack=document.activeElement;$('ov').innerHTML=`<div class="sheet" data-act="bg"><div role="dialog" aria-modal="true" tabindex="-1">${h}</div></div>`;$('ov').querySelector('[role=dialog]').focus()}
function closeSheet(){if(!$('ov').innerHTML)return;$('ov').innerHTML='';if(dlgBack&&dlgBack.isConnected)dlgBack.focus()}

// ===== Events =====
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const act=b.dataset.act,k=b.dataset.k;
 if(act==='bg'){if(e.target===b)closeSheet();return}
 switch(act){
  case 'reload':location.reload();break;
  case 'tog':setOpen(k,!OPEN.has(k));drawList();document.querySelector(`[data-k="${CSS.escape(k)}"]`)?.focus({preventScroll:true});break;
  case 'toc':e.preventDefault();$('sec-'+k)?.scrollIntoView({behavior:'smooth'});break;
  case 'pset':pages[curPage]={...pages[curPage],[k]:!pages[curPage]?.[k],t:Date.now()};LS.set('pages',pages);drawPageBtns();drawList();break;
  case 'begin':begin();break;
  case 'discard':sheet(`<h2>Discard this test?</h2><p>Your answers in <b>${esc(live.title)}</b> will be deleted. This cannot be undone.</p><div class="row"><button class="btn a" data-act="doDiscard">Discard</button><button class="btn" data-act="close">Keep it</button></div>`);break;
  case 'doDiscard':live=null;cur=null;LS.del('live');route();break;
  case 'opt':{const q=cur.t.qs[live.i],i=live.i;if(q.type==='MCQ')live.ans[i]=k;else{const s=new Set(live.ans[i]||[]);s.has(k)?s.delete(k):s.add(k);if(s.size)live.ans[i]=[...s].sort();else delete live.ans[i]}redrawAns();document.querySelector(`.opt[data-k="${k}"]`)?.focus({preventScroll:true});break}
  case 'npad':{const n=$('nat');n.value=setNat(k==='back'?n.value.slice(0,-1):k==='-'?(n.value[0]==='-'?n.value.slice(1):'-'+n.value):n.value+k);break}
  case 'clr':delete live.ans[live.i];redrawAns();break;
  case 'flg':live.flag[live.i]?delete live.flag[live.i]:live.flag[live.i]=1;drawQ(1);break;
  case 'prv':moveTo(live.i-1);break;
  case 'nxt':if(live.i<cur.t.qs.length-1)moveTo(live.i+1);else askSub();break;
  case 'pal':sheet(`<div class="row" style="justify-content:space-between"><h3>Question palette</h3><button class="btn s" data-act="close">Close</button></div>${palHtml()}`);break;
  case 'jump':closeSheet();moveTo(+k);break;
  case 'askSub':askSub();break;
  case 'doSub':submit(false);break;
  case 'close':closeSheet();break;
  case 'calc':calcOpen();break;
  case 'ck':calc.press(k);drawCalc();break;
  case 'rvf':{rvf=k;const y=scrollY;drawResult();scrollTo(0,y);break}
  case 'goq':e.preventDefault();if(rvf!=='all'){rvf='all';drawResult()}$('q-'+k)?.scrollIntoView({behavior:'smooth'});break;
  case 'madd':{const r=rv.a.responses.find(x=>x.k===k),m=mist[k];mist[k]={...(m||{note:'',wrong:0,addedAt:Date.now()}),topic:r.topic,type:r.type,marks:r.marks,open:true,t:Date.now()};if(saveMist()){b.disabled=true;b.textContent='In the Mistake Book';b.style.cssText='color:var(--mut);text-decoration:none'}break}
  case 'mtab':mTab=k;vMistakes();break;
  case 'mprac':practise();break;
  case 'mfix':mist[k]={...mist[k],open:!mist[k].open,t:Date.now()};saveMist();vMistakes();break;
  case 'mdel':sheet(`<h2>Remove this question?</h2><p>It leaves the Mistake Book, along with your note.</p><div class="row"><button class="btn a" data-act="doDel" data-k="${esc(k)}">Remove</button><button class="btn" data-act="close">Keep it</button></div>`);break;
  case 'doDel':delete mist[k];saveMist();closeSheet();vMistakes();break;
  case 'export':exportFile();break;
  case 'import':$('imp').click();break;
 }});
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='q'){Q[t.dataset.root]=t.value.trim().toLowerCase();drawList()}
 else if(t.id==='nat'){const v=setNat(t.value);if(v!==t.value)t.value=v}
 else if(t.dataset.note&&mist[t.dataset.note]){mist[t.dataset.note]={...mist[t.dataset.note],note:t.value,t:Date.now()};clearTimeout(saveMist.t);saveMist.t=setTimeout(saveMist,400)}});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.id==='msub'){mSub=t.value;vMistakes()}
 if(t.id==='imp'&&t.files[0]){let m;try{let j;try{j=JSON.parse(await t.files[0].text())}catch(x){throw new Error('This file could not be read.')}const n=importData(j);vProgress();m=`Import finished. ${pl(n,'new attempt')} added.`}catch(x){m=x.message;t.value=''}toast(m)}});
addEventListener('keydown',e=>{if(e.key==='Escape')return closeSheet();if(!taking()||$('ov').innerHTML||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight'&&live.i<cur.t.qs.length-1)moveTo(live.i+1);else if(e.key==='ArrowLeft'&&live.i>0)moveTo(live.i-1)});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(saveMist.t)saveMist();if(taking()){account();saveLive()}}else if(taking())live.enteredAt=Date.now()});
{let was=wide(),t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(wide()!==was){was=wide();if(!taking()&&location.hash.startsWith('#/page/'))route()}},250)})}
// Another tab of the site saved something: use the newer copy.
addEventListener('storage',e=>{if(e.key==='gate_attempts')attempts=LS.get('attempts',[]);if(e.key==='gate_mistakes')mist=LS.get('mistakes',{});if(e.key==='gate_pages')pages=LS.get('pages',{});if(e.key==='gate_live'&&!taking())live=LS.get('live',null)});
route();
}
