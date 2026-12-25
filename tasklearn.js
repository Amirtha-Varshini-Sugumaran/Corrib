/* Seravyn: learn first, inside the task.
   Every Work task and GitHub ticket starts with what you need for it: the lessons for its topics
   (Java, Spring Boot, Git, SQL…), the Seravyn moving lessons and notes for the lessons on the chosen sites.
   Read, pass the quick check, then the task opens. Lessons that no task uses stay in the Learn tab, by level. */
(function(){
const SVL=window.SVL;if(!SVL||!SVL._)return;
const A=()=>window.SVAPP,esc=s=>A().esc(s),fmt=s=>A().fmt(s);
const I=SVL._;
const LES={},NOTES={},EXTRA={};                    // topic lessons, notes for site lessons, extra lessons by level
SVL.lesson=(id,o)=>{LES[id]=o};
SVL.lessons=m=>Object.entries(m).forEach(([k,v])=>{LES[k]=v});
SVL.notes=m=>Object.assign(NOTES,m);
SVL.extras=m=>Object.assign(EXTRA,m);
const LV=['Intern','Graduate','Engineer I','Engineer II','Senior','Staff','Principal'];
const St=()=>{const S=I.P2();S.lq=S.lq||{};return S};
const UIQ={};                                      // answers picked in this visit

/* ---------- what a task needs ---------- */
function itemsFor(st){const out=[],seen={};const add=x=>{if(!seen[x.key]){seen[x.key]=1;out.push(x)}};
 (st.topics||[]).forEach(k=>{if(LES[k])add({kind:'topic',key:'tp:'+k,id:k,les:LES[k]})});
 const code=st.ticket?'g:'+st.ticket:'t:'+st.id;
 const rs=I.revOf(code);
 rs.filter(r=>r.l).forEach(r=>add({kind:'course',key:r.l.key,c:r.c,l:r.l}));
 rs.filter(r=>r.i).forEach(r=>add({kind:'site',key:r.i.u,i:r.i,n:NOTES[r.i.title]}));
 return out}
const passed=x=>{const S=St();return !!(S.lq[x.key]||(x.kind==='site'&&S.lst[x.key])||(x.kind==='course'&&I.lessonDone(x.l)))};
const qsOf=x=>x.kind==='topic'?(x.les.q||[]):x.kind==='course'?(x.l.q||[]).map(q=>[q.q,...q.a,q.why||'']):x.n&&x.n.q?[x.n.q]:[];
const titleOf=x=>x.kind==='topic'?x.les.t:x.kind==='course'?`${x.c.title}: ${x.l.title}`:x.i.title;
const srcOf=x=>x.kind==='topic'?'Lesson':x.kind==='course'?'Seravyn moving lesson':I.SITES[x.i.k].n;

/* ---------- quick check ---------- */
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h};
const shuffle=(n,seed)=>{const a=[...Array(n).keys()];let h=hash(seed);for(let i=n-1;i>0;i--){h=(Math.imul(h,1103515245)+12345)>>>0;const j=(h>>>8)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function checkHTML(x,done){const qs=qsOf(x);if(!qs.length)return done?'':`<div class="tl-q"><button class="btn sm" data-tlok="${esc(x.key)}">I have studied it</button></div>`;
 const ans=UIQ[x.key]||{};
 return `<div class="tl-q"><h4>Quick check</h4>${qs.map((q,qi)=>{const n=q.length-2;const ord=shuffle(n,x.key+'|'+qi);
  const got=done||ans[qi]===0;
  return `<div class="lx-q"><p><b>${qs.length>1?(qi+1)+'. ':''}</b>${fmt(q[0])}</p><div class="opts">${ord.map(j=>{const picked=ans[qi]===j;const good=j===0&&(picked||done);
   return `<button class="opt${good?' good':''}${picked&&j?' bad':''}" data-tlq="${esc(x.key)}|${qi}|${j}" ${got?'disabled':''}>${fmt(q[1+j])}${good&&q[n+1]?`<span class="fb">${fmt(q[n+1])}</span>`:''}${picked&&j?'<span class="fb">Not quite. Read the lesson part again and try another answer.</span>':''}</button>`}).join('')}</div></div>`}).join('')}</div>`}

/* ---------- one lesson ---------- */
const list=(h,a)=>a&&a.length?`<h4>${h}</h4><ul>${a.map(p=>`<li>${fmt(p)}</li>`).join('')}</ul>`:'';
function bodyHTML(x){
 if(x.kind==='topic'){const L=x.les;return `${L.why?`<p class="tl-why">${fmt(L.why)}</p>`:''}${list('What to learn',L.s)}${L.code?`<pre class="lx-code">${esc(L.code)}</pre>`:''}${list('Important',L.imp)}${L.il?`<p class="tl-il"><b>Say it in an interview</b> ${fmt(L.il)}</p>`:''}${L.links&&L.links.length?`<h4>Study more</h4><p class="tl-links">${L.links.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join('')}</p>`:''}`}
 if(x.kind==='course'){return x.l.steps.map((s,i)=>`<div class="tl-step">${s.s&&s.s.length?`<div class="lx-stage" data-stg="${esc(x.key)}|${i}"></div>`:''}<p>${fmt(s.p)}</p>${s.code?`<pre class="lx-code">${esc(s.code)}</pre>`:''}${s.tip?`<p class="lx-tip"><b>In real jobs</b> ${fmt(s.tip)}</p>`:''}</div>`).join('')}
 const n=x.n||{};const site=I.SITES[x.i.k].n;
 return `${list('What to study',n.s)}${list('Important',n.i)}${!n.s&&x.i.note?`<p>${esc(x.i.note)}</p>`:''}<p class="tl-links"><a class="btn sm ghost" href="${esc(x.i.u)}" target="_blank" rel="noopener">Study it on ${esc(site)} ↗</a></p>`}
function cardHTML(x,open,done){const ok=passed(x);
 return `<details class="tl-l${ok?' ok':''}" ${open?'open':''}><summary><span class="tl-src">${esc(srcOf(x))}</span><b>${esc(titleOf(x))}</b><span class="tl-st">${ok?'Learned ✓':'To learn'}</span></summary><div class="tl-b">${bodyHTML(x)}${checkHTML(x,ok)}</div></details>`}

/* ---------- the panel at the top of a task ---------- */
SVL.taskLearn=(st,done)=>{if(!st||st.type==='learn')return {html:'',open:true};const xs=itemsFor(st);if(!xs.length)return {html:'',open:true};
 const left=xs.filter(x=>!passed(x));const open=done||!left.length;const first=left[0];
 const html=`<section class="tlx${open?' tlx-open':''}"><div class="tl-h"><h3>Learn first</h3><span class="tl-n">${xs.length-left.length} of ${xs.length} learned</span></div>
 <p class="mut">${open?(done?'You did this task. The lessons stay here to read again.':'All learned. The task is open below.'):'Read each lesson and pass its quick check. Then the task opens.'}</p>
 <div class="lx-prog">${xs.map(x=>`<i class="${passed(x)?'on':''}"></i>`).join('')}</div>
 ${xs.map(x=>cardHTML(x,!done&&x===first,done)).join('')}</section>${open?'':`<div class="tl-lock">🔒 The task opens when the ${left.length===1?'lesson above is':left.length+' lessons above are'} learned.</div>`}`;
 return {html,open}};

/* ---------- draw the moving diagrams of Seravyn lessons ---------- */
function hydrate(root){(root||document).querySelectorAll('[data-stg]:not([data-drawn])').forEach(el=>{const [k,i]=el.dataset.stg.split('|');const [cid,lid]=k.split('/');const c=I.CO[cid];const l=c&&c.lessons.find(y=>y.id===lid);const s=l&&l.steps[+i];if(!s)return;el.dataset.drawn=1;try{I.drawStage(el,s.s,false)}catch(e){}})}
SVL.hydrate=hydrate;
new MutationObserver(()=>hydrate()).observe(document.documentElement,{childList:true,subtree:true});

/* ---------- counting ---------- */
function allKeys(){const keys={};const a=A(),T=a.T();const put=(xs,id)=>xs.forEach(x=>{(keys[x.key]=keys[x.key]||{x,tasks:[]}).tasks.push(id)});
 T.forEach(t=>put(itemsFor(t),t.id));
 Object.entries(a.TESTS||{}).forEach(([id,te])=>{if(te.repo&&te.steps&&te.steps[0])put(itemsFor(te.steps[0]),id)});
 return keys}
const used=id=>{const a=A();return id.startsWith('G-')?!!a.ready(id):!!a.S().done[id]};
let KC=null;const keysCached=()=>KC||(KC=allKeys());
function extraItems(){const out=[];I.GT.forEach(t=>I.gItems(t).forEach(i=>{if(EXTRA[i.title]&&!out.find(o=>o.key===i.u))out.push({kind:'site',key:i.u,i,n:NOTES[i.title],lv:EXTRA[i.title]})}));return out}
SVL.count=()=>{const K=keysCached(),S=A().S();const ks=Object.values(K);const d=ks.filter(k=>passed(k.x)&&k.tasks.some(used)).length;const ex=extraItems();return `${d+ex.filter(passed).length}/${ks.length+ex.length}`};

/* ---------- Learn tab ---------- */
function nextTasks(n){const a=A(),S=a.S(),T=a.T();const out=[];for(const t of T){if(S.done[t.id]||!a.dayOpen(t.gd))continue;const xs=itemsFor(t);if(!xs.length)continue;out.push({t,xs});if(out.length>=n)break}return out}
function flowView(w){const a=A(),S=a.S(),K=keysCached();const T=a.T();
 const byLv=LV.map(lv=>{const ks=Object.values(K).filter(k=>{const t=a.tById(k.tasks[0]);return t&&(a.DAYS[t.gd].w.level||'Intern')===lv});return {lv,n:ks.length,l:ks.filter(k=>passed(k.x)).length,d:ks.filter(k=>passed(k.x)&&k.tasks.some(used)).length}}).filter(x=>x.n);
 const nx=nextTasks(6);
 w.innerHTML=`<div class="lx-body"><h2>How you learn in Seravyn</h2>
 <ol class="tl-how"><li><b>Open your next Work task.</b> It starts with <b>Learn first</b>: the lessons for exactly what the task uses (Java, Spring Boot, Git, SQL, support tools…).</li><li><b>Read the lesson and pass the quick check.</b> Some lessons link to a good site to practise more.</li><li><b>Do the task.</b> It opens when its lessons are learned. A lesson is <b>done</b> when you have learned it and finished a task that uses it.</li></ol>
 <h3>Next tasks and what you learn in them</h3>${nx.length?`<div class="tl-next">${nx.map(({t,xs})=>{const d=a.DAYS[t.gd];return `<button class="tl-nt" data-t="${esc(t.id)}" data-gt="1"><small>${esc((d.w.name||'').includes(d.w.level||'Intern')?d.w.name:(d.w.level||'Intern')+' · '+d.w.name)} · ${esc(d.w.company||'')} · ${esc(d.d.name)} ${esc(t.time||'')}</small><b>${esc(t.title)}</b><span>${xs.map(x=>`<i class="${passed(x)?'on':''}">${esc(titleOf(x))}</i>`).join('')}</span></button>`}).join('')}</div>`:'<p class="note">No open task needs a lesson right now.</p>'}
 <h3>Your lessons by level</h3><table class="tl-tab"><thead><tr><th>Level</th><th>Learned</th><th>Done (used in a task)</th></tr></thead><tbody>${byLv.map(r=>`<tr><td>${esc(r.lv)}</td><td>${r.l}/${r.n}</td><td>${r.d}/${r.n}</td></tr>`).join('')}</tbody></table>
 <p class="mut">Extra study (left) is for lessons no task uses yet. They are in order, from Intern up.</p></div>`}
function extraView(w,lv){const xs=extraItems().filter(x=>x.lv===lv);
 w.innerHTML=`<div class="lx-body"><h2>Extra study · ${esc(lv)}</h2><p class="mut">No Work task uses these yet, but interviews at this level ask about them. Read, practise on the site, pass the check.</p><div class="lx-prog">${xs.map(x=>`<i class="${passed(x)?'on':''}"></i>`).join('')}</div>${xs.map((x,i)=>cardHTML(x,!passed(x)&&xs.findIndex(y=>!passed(y))===i,false)).join('')}</div>`}
SVL.view=function(){const S=St();const ex=extraItems();const lvs=LV.filter(l=>ex.some(x=>x.lv===l));if(S.tlv&&S.tlv!=='flow'&&!lvs.includes(S.tlv))S.tlv='flow';const cur=S.tlv||'flow';
 const side=`<div class="lx-side"><button class="lx-c${cur==='flow'?' on':''}" data-tlv="flow"><b>Learning in your Work</b><small>${SVL.count()} lessons done</small></button><h3>Extra study</h3><p class="note">Lessons no task uses yet, from Intern up.</p>${lvs.map(l=>{const a=ex.filter(x=>x.lv===l);return `<button class="lx-c${cur===l?' on':''}" data-tlv="${esc(l)}"><b>${esc(l)}</b><small>${a.filter(passed).length}/${a.length} learned</small><span class="lx-bar"><i style="width:${100*a.filter(passed).length/a.length}%"></i></span></button>`}).join('')}</div>`;
 document.querySelector('#view').innerHTML=`<div class="grid"><aside class="side">${side}</aside><section class="win" id="win" aria-live="polite"></section></div>`;
 const w=document.querySelector('#win');if(cur==='flow')flowView(w);else extraView(w,cur)};

/* ---------- events ---------- */
function rerender(){const y=window.scrollY;const S=A().S();if(S.tab==='learn')SVL.view();else A().render();I.tabNums();window.scrollTo(0,y)}
function learned(key){const S=St();S.lq[key]=Date.now();if(/^https?:/.test(key))S.lst[key]=S.lst[key]||Date.now();else if(key.includes('/')&&!key.startsWith('tp:'))S.lp[key]=S.lp[key]||Date.now();A().save()}
function findItem(key){const K=keysCached();if(K[key])return K[key].x;return extraItems().find(x=>x.key===key)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tlq],[data-tlok],[data-tlv]');if(!b||b.disabled)return;
 if(b.dataset.tlv){St().tlv=b.dataset.tlv;A().save();SVL.view();return}
 if(b.dataset.tlok){learned(b.dataset.tlok);rerender();return}
 const [key,qi,j]=b.dataset.tlq.split('|');const x=findItem(key);if(!x)return;const a=UIQ[key]||(UIQ[key]={});a[+qi]=+j;
 const qs=qsOf(x);if(qs.every((_,i)=>a[i]===0)){learned(key);delete UIQ[key]}
 rerender()});
})();
