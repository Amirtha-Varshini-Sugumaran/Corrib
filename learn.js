/* Seravyn Learn: step-by-step visual lessons. Courses live in data/learn-*.js and register with SVL.course(). */
(function(){
const A=()=>window.SVAPP;                       // set by app.js: {S(),save(),render(),esc,fmt}
const esc=s=>A().esc(s),fmt=s=>A().fmt(s);
const TR=[];const CO={};                         // tracks, courses
const SVL=window.SVL={tracks:TR,courses:CO,labs:[]};
const NS='http://www.w3.org/2000/svg';

/* ---------- authoring helpers (used by data/learn-*.js) ---------- */
const H=SVL.h={
 // a box. kinds: box, cell, round, db, pill, note, user, server, doc, cloud
 b:(id,x,y,t,o={})=>Object.assign({id,x,y,t},o),
 // a row (or column) of cells, e.g. an array; hi:{index:tone}, lab:{index:'text under'}
 cells:(p,vals,x,y,o={})=>vals.map((v,i)=>({id:p+(o.keys?o.keys[i]:i),x:o.col?x:x+i*(o.w||48),y:o.col?y+i*(o.h||40):y,w:(o.w||48)-6,h:(o.h||40)-4,t:String(v),k:'cell',c:(o.hi||{})[i]||o.c||'',sub:o.idx===false?'':((o.lab||{})[i]!==undefined?o.lab[i]:(o.col?'':String(i)))})),
 // an edge f→t
 e:(f,t,l,o={})=>Object.assign({f,t,l:l||''},o),
 // a small table: rows[0] is the header
 table:(p,x,y,rows,o={})=>{const out=[],cw=o.cw||96,rh=30;rows.forEach((r,i)=>r.forEach((c,j)=>out.push({id:p+i+'_'+j,x:x+j*cw,y:y+i*rh,w:cw-2,h:rh-2,t:String(c),k:'cell',c:i===0?'h':((o.hi||{})[i]||''),sm:1})));return out},
 // a binary tree laid out automatically: t = [value, left, right]
 tree:(p,t,x,y,o={})=>{const out=[],gap=o.gap||56,lv=o.lv||64;let col=0;const walk=(n,d,path)=>{if(!n)return null;const L=walk(n[1],d+1,path+'l');const me={id:p+path,x:0,y:y+d*lv,w:40,h:40,t:String(n[0]),k:'round',c:(o.hi||{})[n[0]]||''};me.x=x+(col++)*gap;out.push(me);const R=walk(n[2],d+1,path+'r');if(L)out.push({f:me.id,t:L.id});if(R)out.push({f:me.id,t:R.id});return me};walk(t,0,'');return out},
 note:(id,x,y,t,o={})=>Object.assign({id,x,y,t,k:'note'},o)
};

SVL.track=(id,title,blurb)=>{if(!TR.find(t=>t.id===id))TR.push({id,title,blurb,courses:[]})};
SVL.course=(track,c)=>{CO[c.id]=c;c.track=track;const t=TR.find(x=>x.id===track);if(t&&!t.courses.includes(c.id))t.courses.push(c.id);c.lessons.forEach((l,i)=>{l.course=c.id;l.n=i;l.key=c.id+'/'+l.id})};
SVL.lab=l=>SVL.labs.push(l);
const tabNums=()=>{const a=document.querySelector('[data-tab=learn] small'),b=document.querySelector('[data-tab=labs] small');if(a)a.textContent=SVL.count();if(b)b.textContent=SVL.labCount();const h=document.querySelector('.lx-side h3');if(h&&/^Labs/.test(h.textContent))h.textContent=`Labs · ${SVL.labCount()} challenges`};
/* study guide: links to the chosen learning sites, then practice in Seravyn */
const SITES=SVL.sites={},GT=SVL.guide=[];
SVL.site=(k,o)=>{SITES[k]=o};
SVL.gtrack=t=>{t.stages.forEach(st=>st[1]=st[1].map(([k,slug,title,note])=>{const si=SITES[k];return {k,title,note:note||'',u:/^https?:/.test(slug)?slug:si.b+slug+(si.x||'')}}));GT.push(t)};

/* ---------- progress ---------- */
const P=()=>{const S=A().S();S.lp=S.lp||{};S.lab=S.lab||{};return S};
const allLessons=()=>Object.values(CO).flatMap(c=>c.lessons);
const lessonDone=l=>!!P().lp[l.key];
const courseDone=c=>c.lessons.filter(lessonDone).length;
const P2=()=>{const S=P();S.lst=S.lst||{};return S};
const gItems=t=>t.stages.flatMap(x=>x[1]);const gDone=t=>gItems(t).filter(i=>P2().lst[i.u]).length;
SVL.count=()=>{const a=allLessons(),seen={},g=[];GT.forEach(t=>gItems(t).forEach(i=>{if(!seen[i.u]){seen[i.u]=1;g.push([t.id,i])}}));return `${a.filter(lessonApplied).length+g.filter(([tid,i])=>itemApplied(tid,i)).length}/${a.length+g.length}`};
/* ---------- study → use it in work ---------- */
const USE={};let PATH=[];
SVL.use=m=>{Object.entries(m).forEach(([k,v])=>{USE[k]=Object.assign(USE[k]||{},v)})};
SVL.path=p=>{PATH=p};
const usesOf=(tid,title)=>(USE[tid]||{})[title]||[];
const lessonUses=l=>usesOf(l.course,l.title);
function tgt(code){const a=A(),S=a.S(),i=code.indexOf(':'),kind=code.slice(0,i),id=code.slice(i+1);
 if(kind==='t'){const t=a.tById&&a.tById(id);if(!t)return null;const x=a.DAYS[t.gd],w=x.w;const done=!!S.done[id];const first=a.DAYS.findIndex(y=>y.wi===x.wi);const lvOpen=a.dayOpen(first),open=a.dayOpen(t.gd);
  const where=`${w.level||'Intern'} · ${w.role==='All roles'?'Week 1':w.role} · ${(w.company||w.name||'').split(' · ')[0]}`;
  return {code,kind:'Work task',title:t.title,sub:where+' · '+(x.d.name||x.d.day||'')+' '+(t.time||''),done,open,why:open?'':lvOpen?`Opens on ${x.d.name||x.d.day||'a later day'} of this week: finish the days before it in Work first`:'Opens when you reach '+(w.level||'Intern'),attrs:`data-t="${esc(id)}" data-gt="1"`}}
 if(kind==='g'||kind==='k'){const tid=(kind==='g'?'G-':'')+id;const T=(a.TESTS||{})[tid];if(!T)return null;
  return {code,kind:kind==='g'?'GitHub ticket':'Skill test',title:(kind==='g'?id+': ':'')+T.title,sub:kind==='g'?((T.steps[0]||{}).repo||'')+' · '+((T.steps[0]||{}).level||''):'Pass at 95%',done:!!a.ready(tid),open:true,why:'',attrs:`data-gotest="${esc(tid)}"`}}
 if(kind==='l'){const lab=SVL.labs.find(x=>x.id===id);if(!lab)return null;const ch=lab.challenges||[];const d=ch.filter(c=>S.lab&&S.lab[lab.id+':'+c.id]).length;
  return {code,kind:'Lab',title:lab.title,sub:`${d}/${ch.length} challenges`,done:ch.length>0&&d===ch.length,open:true,why:'',attrs:`data-lxgo="${esc(id)}"`}}
 return null}
const usedIn=codes=>codes.map(tgt).filter(Boolean);
const anyDone=codes=>usedIn(codes).some(x=>x.done);
const itemApplied=(tid,i)=>!!P2().lst[i.u]&&anyDone(usesOf(tid,i.title));
const lessonApplied=l=>lessonDone(l)&&anyDone(lessonUses(l));
function useHTML(codes,studied,label){const xs=usedIn(codes);if(!xs.length)return '';const ok=xs.some(x=>x.done);
 const head=ok?'<b class="use-ok">Done ✓ You studied it and used it in real work.</b>':studied?'<b class="use-now">Now use it. Finish one of these to complete the lesson:</b>':`<span class="mut">${label||'Where you will use it:'}</span>`;
 return `<div class="use${studied&&!ok?' now':''}${ok?' ok':''}">${head}<div class="use-row">${xs.map(x=>`<button class="use-c${x.done?' dn':''}${x.open?'':' lk'}" ${x.open?x.attrs:'disabled'} title="${esc(x.why||'Open it')}"><small>${esc(x.kind)}${x.done?' · done ✓':x.open?'':' · 🔒'}</small><b>${esc(x.title)}</b><small>${esc(x.open?x.sub:x.why)}</small></button>`).join('')}</div></div>`}
/* lessons that a task or ticket needs: shown as "Study first" on the Work task */
const reverse={};let revBuilt=false;
function buildRev(){if(revBuilt)return;revBuilt=true;
 GT.forEach(t=>gItems(t).forEach(i=>usesOf(t.id,i.title).forEach(c=>{(reverse[c]=reverse[c]||[]).push({g:t,i})})));
 Object.values(CO).forEach(c=>c.lessons.forEach(l=>lessonUses(l).forEach(code=>{(reverse[code]=reverse[code]||[]).push({c,l})})))}
SVL.studyFirst=code=>{buildRev();const rs=reverse[code]||[];if(!rs.length)return '';const S=P2();const seen={};
 const li=rs.filter(r=>{const k=r.i?r.i.u:r.l.key;if(seen[k])return false;seen[k]=1;return true}).slice(0,6).map(r=>{
  if(r.i){const on=!!S.lst[r.i.u];return `<li class="${on?'dn':''}"><span class="lg-site">${esc(SITES[r.i.k].n)}</span><a href="${esc(r.i.u)}" target="_blank" rel="noopener">${esc(r.i.title)}</a><button class="lg-tick${on?' on':''}" data-lxg="${esc(r.i.u)}">${on?'Studied ✓':'Mark studied'}</button></li>`}
  const on=lessonDone(r.l);return `<li class="${on?'dn':''}"><span class="lg-site">Seravyn lesson</span><span>${esc(r.c.title)}: ${esc(r.l.title)}</span><button class="lg-tick${on?' on':''}" data-lxo="${esc(r.l.key)}">${on?'Studied ✓':'Open lesson'}</button></li>`}).join('');
 const all=rs.every(r=>r.i?S.lst[r.i.u]:lessonDone(r.l));
 return `<section class="pre sf"><h3>Study first ${all?'✓':''}</h3><p class="mut" style="margin:2px 0 6px">Learn the idea, then come back and do this task. Finishing the task completes these lessons in Learn.</p><ol class="lg-list sm">${li}</ol></section>`};
/* the beginner's path, Git to production */
function stepInfo(s){if(s[0]==='c'){const [cid,n]=s[1].split('/');const c=CO[cid];const l=c&&c.lessons[+n];if(!l)return null;return {title:`${c.title}: ${l.title}`,site:'Seravyn lesson',studied:lessonDone(l),codes:lessonUses(l),open:`<button class="btn sm" data-lxo="${esc(l.key)}">${lessonDone(l)?'Open again':'Start the lesson'}</button>`,done:lessonApplied(l)}}
 const t=GT.find(x=>x.id===s[1]);const i=t&&gItems(t).find(x=>x.title===s[2]);if(!i)return null;const st=!!P2().lst[i.u];
 return {title:i.title,site:SITES[i.k].n,studied:st,codes:usesOf(t.id,i.title),open:`<a class="btn sm ghost" href="${esc(i.u)}" target="_blank" rel="noopener">Open on ${esc(SITES[i.k].n)} ↗</a><button class="lg-tick${st?' on':''}" data-lxg="${esc(i.u)}">${st?'Studied ✓':'Mark studied'}</button>`,done:itemApplied(t.id,i)}}
function pathView(){const w=document.querySelector('#win');const steps=PATH.flatMap((st,si)=>st[1].map(s=>({si,s,inf:stepInfo(s)}))).filter(x=>x.inf);const d=steps.filter(x=>x.inf.done).length;const cur=steps.findIndex(x=>!x.inf.done);let n=0;
 w.innerHTML=`<div class="lx-body"><h2>Start here: from Git to production</h2><p>Never used Git, servers or the cloud? Follow these steps in order. Each step is <b>learn it</b>, then <b>use it in a real task</b>. A step is done only when the task is finished.</p><div class="lx-prog">${steps.map(x=>`<i class="${x.inf.done?'on':''}"></i>`).join('')}</div><p class="mut">${d} of ${steps.length} steps done.</p>
 ${PATH.map((st,si)=>`<section class="lg-st"><h3>${si+1}. ${esc(st[0])}</h3><ol class="pth">${steps.filter(x=>x.si===si).map(x=>{const k=steps.indexOf(x),inf=x.inf;n++;return `<li class="${inf.done?'dn':''}${k===cur?' cur':''}"><div class="pth-h"><span class="pth-n">${inf.done?'✓':n}</span><div><b>${esc(inf.title)}</b><small>${esc(inf.site)}${k===cur?' · you are here':''}</small></div></div><div class="pth-a"><span class="pth-l">1. Learn it</span>${inf.open}</div><div class="pth-a"><span class="pth-l">2. Use it</span>${useHTML(inf.codes,inf.studied,'Study it first, then do one of these:')}</div></li>`}).join('')}</ol></section>`).join('')}
 <div class="lx-nav"><span></span><span></span><button class="btn" data-lxt="${(GT[0]||{}).id}">Then: the full study guide →</button></div></div>`}
SVL.labCount=()=>{const S=P();let d=0,n=0;SVL.labs.forEach(l=>(l.challenges||[]).forEach(c=>{n++;if(S.lab[l.id+':'+c.id])d++}));return `${d}/${n}`};

/* ---------- SVG stage ---------- */
const DIM={box:[124,46],cell:[42,36],round:[44,44],db:[96,64],pill:[112,30],note:[160,20],user:[64,64],server:[84,60],doc:[80,56],cloud:[150,74]};
function size(n){const d=DIM[n.k||'box']||DIM.box;return [n.w||d[0],n.h||d[1]]}
function shape(n,w,h){const k=n.k||'box';
 if(k==='round')return `<ellipse class="dp" cx="${w/2+3}" cy="${h/2+4}" rx="${w/2}" ry="${h/2}"/><ellipse class="fc" cx="${w/2}" cy="${h/2}" rx="${w/2}" ry="${h/2}"/>`;
 if(k==='db'){const r=10;return `<path class="dp" d="M4 ${r+4} v${h-2*r} a${w/2} ${r} 0 0 0 ${w} 0 v-${h-2*r}"/><path class="fc" d="M0 ${r} v${h-2*r} a${w/2} ${r} 0 0 0 ${w} 0 v-${h-2*r} a${w/2} ${r} 0 0 0 -${w} 0z"/><path class="ln" d="M0 ${r} a${w/2} ${r} 0 0 0 ${w} 0"/>`}
 if(k==='pill')return `<rect class="dp" x="3" y="4" width="${w}" height="${h}" rx="${h/2}"/><rect class="fc" width="${w}" height="${h}" rx="${h/2}"/>`;
 if(k==='note')return '';
 if(k==='user')return `<circle class="fc" cx="${w/2}" cy="18" r="14"/><path class="fc" d="M${w/2-24} ${h} q0 -28 24 -28 q24 0 24 28z"/>`;
 if(k==='server')return `<rect class="dp" x="5" y="6" width="${w}" height="${h}" rx="6"/><rect class="fc" width="${w}" height="${h}" rx="6"/><path class="ln" d="M10 ${h/3} h${w-20} M10 ${2*h/3} h${w-20}"/>`;
 if(k==='doc')return `<path class="dp" d="M4 5 h${w-14} l14 14 v${h-14} h-${w} z"/><path class="fc" d="M0 0 h${w-14} l14 14 v${h-14} h-${w} z"/>`;
 if(k==='cloud')return `<path class="fc" d="M${w*.22} ${h} a${h*.3} ${h*.3} 0 0 1 0 -${h*.6} a${h*.38} ${h*.38} 0 0 1 ${w*.5} -${h*.12} a${h*.28} ${h*.28} 0 0 1 ${w*.28} ${h*.72} z"/>`;
 const r=k==='cell'?4:8;return `<rect class="dp" x="4" y="5" width="${w}" height="${h}" rx="${r}"/><rect class="fc" width="${w}" height="${h}" rx="${r}"/>`}
function nodeInner(n){const [w,h]=size(n);const k=n.k||'box',ty=k==='user'?h+14:k==='db'?h/2+8:k==='cloud'?h*.62:h/2;const lines=String(n.t==null?'':n.t).split('\n');const fs=n.sm||k==='cell'?13:k==='note'?14:14;
 const tx=lines.map((t,i)=>`<text x="${k==='note'?0:w/2}" y="${ty+(i-(lines.length-1)/2)*16+5}" text-anchor="${k==='note'?'start':'middle'}" class="${k==='cell'||n.mono?'mono':''}${k==='note'?' nt':''}" font-size="${fs}">${esc(t)}</text>`).join('');
 const sub=n.sub?`<text x="${w/2}" y="${k==='user'?h+30:h+15}" text-anchor="middle" class="sub">${esc(n.sub)}</text>`:'';
 return shape(n,w,h)+tx+sub}
function center(n){const [w,h]=size(n);return [n.x+w/2,n.y+h/2,w,h]}
function clip(n,tx,ty){const [cx,cy,w,h]=center(n);const dx=tx-cx,dy=ty-cy;if(!dx&&!dy)return [cx,cy];if((n.k||'box')==='round'){const d=Math.hypot(dx,dy);return [cx+dx/d*w/2,cy+dy/d*h/2]}const s=Math.min(Math.abs((w/2+4)/(dx||1e-9)),Math.abs((h/2+4)/(dy||1e-9)));return [cx+dx*s,cy+dy*s]}
function edgePath(a,b,e){const [ax,ay]=center(a),[bx,by]=center(b);let [x1,y1]=clip(a,bx,by),[x2,y2]=clip(b,ax,ay);if(e.bend){const mx=(x1+x2)/2-(y2-y1)*e.bend,my=(y1+y2)/2+(x2-x1)*e.bend;return [`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`,mx,my]}return [`M${x1} ${y1} L${x2} ${y2}`,(x1+x2)/2,(y1+y2)/2]}

function drawStage(el,items,anim){
 const nodes=items.filter(i=>!i.f),edges=items.filter(i=>i.f);let W=0,Hh=0;nodes.forEach(n=>{const [w,h]=size(n);W=Math.max(W,n.x+w+(n.k==='note'?(String(n.t).length*7.6-w):0)+12);Hh=Math.max(Hh,n.y+h+(n.sub?20:8)+(n.k==='user'?30:0))});
 W=Math.max(W,320);Hh=Math.max(Hh,120);
 let svg=el.querySelector('svg');if(!svg){el.innerHTML=`<svg xmlns="${NS}" role="img" aria-label="Diagram"><defs><marker id="sva" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" class="ah"/></marker></defs><g class="E"></g><g class="N"></g></svg>`;svg=el.querySelector('svg')}
 svg.setAttribute('viewBox',`-8 -8 ${W+16} ${Hh+16}`);svg.style.maxWidth=Math.min(W+16,900)+'px';
 const G=svg.querySelector('.N'),have={};[...G.children].forEach(g=>have[g.dataset.id]=g);const seen={};
 nodes.forEach(n=>{seen[n.id]=1;let g=have[n.id];const fresh=!g;if(fresh){g=document.createElementNS(NS,'g');g.dataset.id=n.id;g.style.opacity=anim?0:1;g.style.transform=`translate(${n.x}px,${n.y+(anim?10:0)}px)`;G.appendChild(g)}
  g.setAttribute('class','nd k-'+(n.k||'box')+' t-'+(n.c||'n')+(n.pulse?' pulse':''));const inner=nodeInner(n);if(g.__h!==inner){g.innerHTML=inner;g.__h=inner}
  const tr=`translate(${n.x}px,${n.y}px)`;if(fresh&&anim)requestAnimationFrame(()=>requestAnimationFrame(()=>{g.style.opacity=1;g.style.transform=tr}));else{g.style.opacity=1;g.style.transform=tr}});
 Object.keys(have).forEach(id=>{if(!seen[id]){const g=have[id];if(g.__gone)return;g.__gone=1;g.style.opacity=0;setTimeout(()=>g.remove(),anim?380:0)}});
 const byId={};nodes.forEach(n=>byId[n.id]=n);
 svg.querySelector('.E').innerHTML=edges.filter(e=>byId[e.f]&&byId[e.t]).map((e,i)=>{const [d,mx,my]=edgePath(byId[e.f],byId[e.t],e);const id='svp'+i+Math.random().toString(36).slice(2,6);
  return `<g class="ed t-${e.c||'n'}${anim?' fade':''}"><path id="${id}" d="${d}" class="${e.d?'dash':''}" ${e.na?'':'marker-end="url(#sva)"'}/>${e.flow?`<circle r="5" class="pk"><animateMotion dur="${e.flow===true?1.6:e.flow}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`:''}${e.l?`<g transform="translate(${mx},${my})"><rect class="lb" x="${-e.l.length*3.6-6}" y="-11" width="${e.l.length*7.2+12}" height="20" rx="4"/><text text-anchor="middle" y="4" font-size="12">${esc(e.l)}</text></g>`:''}</g>`}).join('')}
SVL.draw=drawStage;

/* ---------- views ---------- */
const UI={q:{},sel:null,lab:null};
function curLesson(){const S=P();const c=CO[S.lc]||CO[(TR[0]||{courses:[]}).courses[0]];if(!c)return {};S.lc=c.id;const l=c.lessons.find(x=>x.id===S.ll)||c.lessons[0];S.ll=l.id;return {c,l}}
function sideHTML(cur){const S=P2();
 const g=`${PATH.length?`<button class="lx-c lx-start${cur==='p'?' on':''}" data-lxp="1"><b>Start here: Git to production</b><small>Learn it, then use it in a real task</small></button>`:''}<h3>Study guide</h3><p class="note">Study on your chosen sites, tick it, then finish the task that uses it. Only then is it done.</p>${GT.map(t=>{const n=gItems(t).length,d=gItems(t).filter(i=>itemApplied(t.id,i)).length;return `<button class="lx-c${cur==='g:'+t.id?' on':''}" data-lxt="${t.id}"><b>${esc(t.title)}</b><small>${d}/${n} done · ${gDone(t)} studied</small><span class="lx-bar"><i style="width:${n?100*d/n:0}%"></i></span></button>`}).join('')}`;
 const own=TR.length?`<h3 style="margin-top:18px">Seravyn lessons</h3><p class="note">Moving lessons for topics the sites do not teach: Git, Linux, Docker and CI/CD, Spring and Hibernate, IT support.</p>${TR.map(t=>{const cs=t.courses.map(id=>CO[id]);return cs.map(x=>`<button class="lx-c${cur==='c:'+x.id?' on':''}" data-lxc="${x.id}"><b>${esc(x.title)}</b><small>${esc(x.level)} · ${x.lessons.filter(lessonApplied).length}/${x.lessons.length} done</small><span class="lx-bar"><i style="width:${100*x.lessons.filter(lessonApplied).length/x.lessons.length}%"></i></span></button>`).join('')}).join('')}`:'';
 return `<div class="lx-side">${g}${own}</div>`}
function guideView(t){const S=P2();const w=document.querySelector('#win');const all=gItems(t),d=gDone(t);
 w.innerHTML=`<div class="lx-body"><h2>${esc(t.title)}</h2><p>${fmt(t.why)}</p><div class="lx-prog">${all.map(i=>`<i class="${itemApplied(t.id,i)?'on':S.lst[i.u]?'half':''}"></i>`).join('')}</div><p class="mut">${d} of ${all.length} studied · <b>${all.filter(i=>itemApplied(t.id,i)).length} done</b> (studied and used in a task). Each link opens in a new tab. Some sites need a bigger screen; the transformer one needs a recent Chrome or Firefox.</p>
 ${t.stages.map(([name,items])=>`<section class="lg-st"><h3>${esc(name)}</h3><ol class="lg-list">${items.map(i=>{const on=!!S.lst[i.u];return `<li class="${itemApplied(t.id,i)?'dn':''}"><span class="lg-site">${esc(SITES[i.k].n)}</span><a href="${esc(i.u)}" target="_blank" rel="noopener">${esc(i.title)}</a>${i.note?`<small>${esc(i.note)}</small>`:''}<button class="lg-tick${on?' on':''}" data-lxg="${esc(i.u)}" aria-pressed="${on}">${on?'Studied ✓':'Mark studied'}</button>${useHTML(usesOf(t.id,i.title),on)}</li>`}).join('')}</ol></section>`).join('')}
 <section class="lg-st lg-pr"><h3>Practise it in Seravyn</h3><p class="mut">Reading is not enough. Prove it with real work.</p><div class="row">${t.practise.map(([lab,kind,v])=>kind==='tab'?`<button class="btn sm" data-tab="${v}">${esc(lab)}</button>`:kind==='course'?`<button class="btn sm" data-lxc="${v}">${esc(lab)}</button>`:`<button class="btn sm" data-lxgo="${v}">${esc(lab)}</button>`).join('')}</div></section>
 ${(()=>{const i=GT.indexOf(t),nx=GT[i+1];return nx?`<div class="lx-nav"><span></span><span></span><button class="btn" data-lxt="${nx.id}">Next topic: ${esc(nx.title)} →</button></div>`:''})()}</div>`}
SVL.view=function(){const S=P2();if(!S.lpv&&PATH.length){S.lpv=1;S.lm='p'}if(!S.lm||(S.lm==='g'&&!GT.find(t=>t.id===S.lg))){S.lm='g';S.lg=(GT[0]||{}).id}
 if(S.lm==='p'&&PATH.length){document.querySelector('#view').innerHTML=`<div class="grid"><aside class="side">${sideHTML('p')}</aside><section class="win" id="win" aria-live="polite"></section></div>`;pathView();return}
 if(S.lm==='g'&&GT.length){const t=GT.find(x=>x.id===S.lg);document.querySelector('#view').innerHTML=`<div class="grid"><aside class="side">${sideHTML('g:'+t.id)}</aside><section class="win" id="win" aria-live="polite"></section></div>`;guideView(t);return}
 const {c,l}=curLesson();if(!c){document.querySelector('#view').innerHTML='<p class="note">No lessons yet.</p>';return}
 document.querySelector('#view').innerHTML=`<div class="grid"><aside class="side">${sideHTML('c:'+c.id)}</aside><section class="win" id="win" aria-live="polite"></section></div>`;lessonView(c,l,false)};
function lessonView(c,l,anim){const S=P();const k=l.key;const st=(S.ls=S.ls||{})[k]||0;const steps=l.steps,n=steps.length;const atQ=st>=n;const w=document.querySelector('#win');
 const nav=`<div class="lx-top"><div class="lx-crumb">${esc(c.title)} · lesson ${l.n+1} of ${c.lessons.length}</div><div class="lx-ls">${c.lessons.map((x,i)=>`<button class="lx-dot${x.id===l.id?' on':''}${lessonApplied(x)?' dn':''}" data-lxl="${x.id}" title="${esc(x.title)}" aria-label="Lesson ${i+1}: ${esc(x.title)}">${i+1}</button>`).join('')}</div></div>`;
 const prog=`<div class="lx-prog">${steps.map((_,i)=>`<i class="${i<=st?'on':''}"></i>`).join('')}<i class="${atQ?'on':''} q"></i></div>`;
 if(!atQ){const s=steps[st];w.innerHTML=`${nav}<div class="lx-body"><h2>${esc(l.title)}</h2>${prog}<div class="lx-stage" id="lxs"></div><div class="lx-cap"><p>${fmt(s.p)}</p>${s.code?`<pre class="lx-code">${esc(s.code)}</pre>`:''}${s.tip?`<p class="lx-tip"><b>In real jobs</b> ${fmt(s.tip)}</p>`:''}</div><div class="lx-nav"><button class="btn ghost" data-lxs="-1" ${st?'':'disabled'}>← Back</button><span class="mut">Step ${st+1} of ${n}</span><button class="btn" data-lxs="1">${st===n-1?'Quick check →':'Next →'}</button></div></div>`;
  const stage=w.querySelector('#lxs');if(s.s&&s.s.length){const keep=UI.stageKey===k&&UI.stageEl;if(keep){stage.replaceWith(UI.stageEl);UI.stageEl.id='lxs'}const el=keep?UI.stageEl:stage;drawStage(el,s.s,anim&&keep);UI.stageEl=el;UI.stageKey=k}else{stage.remove();UI.stageEl=null;UI.stageKey=null}
  return}
 UI.stageEl=null;UI.stageKey=null;
 const qs=l.q||[];const ans=UI.q[k]||(UI.q[k]={});const all=qs.every((q,i)=>ans[i]===0);
 w.innerHTML=`${nav}<div class="lx-body"><h2>${esc(l.title)} · quick check</h2>${prog}${qs.map((q,i)=>{const ord=q.a.map((_,j)=>j).sort((a,b)=>((a*7+i*3+k.length)%5)-((b*7+i*3+k.length)%5));return `<div class="lx-q"><p><b>${i+1}.</b> ${fmt(q.q)}</p><div class="opts">${ord.map(j=>{const picked=ans[i]===j,done=ans[i]===0;const cls='opt'+(picked&&j===0?' good':'')+(picked&&j!==0?' bad':'');return `<button class="${cls}" data-lxq="${i}:${j}" ${done?'disabled':''}>${fmt(q.a[j])}${picked&&q.why&&j===0?`<span class="fb">${fmt(q.why)}</span>`:''}${picked&&j!==0?`<span class="fb">Not quite. Try again.</span>`:''}</button>`}).join('')}</div></div>`}).join('')}
 ${all?`<div class="res"><div class="verdict ${lessonApplied(l)?'r':''}">${lessonApplied(l)?'Lesson done':'Studied. One more step'}</div><p>${esc(l.done||'')}</p>${useHTML(lessonUses(l),true)}</div>`:''}<div class="lx-nav"><button class="btn ghost" data-lxs="-1">← Back to the lesson</button><span></span>${all?nextBtn(c,l):''}</div></div>`;
 if(all&&!lessonDone(l)){P().lp[k]=Date.now();A().save();tabNums()}}
function nextBtn(c,l){const nx=c.lessons[l.n+1];if(nx)return `<button class="btn" data-lxl="${nx.id}">Next lesson →</button>`;const t=TR.find(x=>x.id===c.track);const i=t.courses.indexOf(c.id);const nc=CO[t.courses[i+1]];return nc?`<button class="btn" data-lxc="${nc.id}">Next course: ${esc(nc.title)} →</button>`:'<span class="mut">Track complete</span>'}

/* ---------- labs view ---------- */
SVL.labsView=function(){const S=P();const lab=SVL.labs.find(x=>x.id===S.lb)||SVL.labs[0];if(!lab){document.querySelector('#view').innerHTML='';return}S.lb=lab.id;
 const groups=[...new Set(SVL.labs.map(x=>x.group))];
 const side=`<div class="lx-side"><h3>Labs · ${SVL.labCount()} challenges</h3><p class="note">Play with real things in your browser. No install, no login: they work on the shared study computer too.</p>${groups.map(g=>`<p class="lx-g">${esc(g)}</p>`+SVL.labs.filter(x=>x.group===g).map(x=>{const ch=x.challenges||[];const d=ch.filter(c=>S.lab[x.id+':'+c.id]).length;return `<button class="lx-c${x.id===lab.id?' on':''}" data-lxb="${x.id}"><b>${esc(x.title)}</b><small>${esc(x.level)}${ch.length?` · ${d}/${ch.length}`:''}</small>${ch.length?`<span class="lx-bar"><i style="width:${100*d/ch.length}%"></i></span>`:''}</button>`}).join('')).join('')}</div>`;
 if(UI.lab&&UI.lab.stop)try{UI.lab.stop()}catch(e){}
 document.querySelector('#view').innerHTML=`<div class="grid"><aside class="side">${side}</aside><section class="win" id="win"><div class="lx-body"><h2>${esc(lab.title)}</h2><p class="mut">${fmt(lab.blurb)}</p><div id="labroot" class="lab"></div></div></section></div>`;
 UI.lab={};try{lab.mount(document.querySelector('#labroot'),{done:(cid)=>{const S=P();if(!S.lab[lab.id+':'+cid]){S.lab[lab.id+':'+cid]=Date.now();A().save();tabNums();const b=document.querySelector(`[data-lxb="${lab.id}"] small`);if(b){const ch=lab.challenges||[];b.textContent=`${lab.level} · ${ch.filter(c=>S.lab[lab.id+':'+c.id]).length}/${ch.length}`}}},isDone:cid=>!!P().lab[lab.id+':'+cid],ui:UI.lab,esc,fmt})}catch(e){document.querySelector('#labroot').innerHTML=`<p class="hint">This lab could not start: ${esc(e.message)}</p>`}};

/* ---------- events ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-lxc],[data-lxl],[data-lxs],[data-lxq],[data-lxb],[data-lxt],[data-lxg],[data-lxgo],[data-lxp],[data-lxo]');if(!b||b.disabled)return;const S=P2(),d=b.dataset;
 if(d.lxt){S.lm='g';S.lg=d.lxt;A().save();SVL.view();document.querySelector('#win').scrollIntoView({block:'start',behavior:'smooth'});return}
 if(d.lxg){if(S.lst[d.lxg])delete S.lst[d.lxg];else S.lst[d.lxg]=Date.now();A().save();const y=window.scrollY;if(S.tab==='learn')SVL.view();else A().render();tabNums();window.scrollTo(0,y);return}
 if(d.lxp){S.lm='p';S.tab='learn';A().save();A().render();window.scrollTo(0,0);return}
 if(d.lxo){const [cid,lid]=d.lxo.split('/');if(!CO[cid])return;S.lm='c';S.tab='learn';S.lc=cid;S.ll=lid;A().save();A().render();window.scrollTo(0,0);return}
 if(d.lxgo){S.lb=d.lxgo;S.tab='labs';A().save();A().render();window.scrollTo(0,0);return}
 if(d.lxc){S.lm='c';S.tab='learn';S.lc=d.lxc;S.ll=CO[d.lxc].lessons[0].id;A().save();A().render();document.querySelector('#win').scrollIntoView({block:'start',behavior:'smooth'});return}
 if(d.lxl){S.ll=d.lxl;A().save();const {c,l}=curLesson();UI.stageEl=null;lessonView(c,l,false);document.querySelector('#win').scrollIntoView({block:'start',behavior:'smooth'});SVL.view();return}
 if(d.lxs){const {c,l}=curLesson();S.ls=S.ls||{};const v=Math.max(0,Math.min(l.steps.length,(S.ls[l.key]||0)+(+d.lxs)));S.ls[l.key]=v;A().save();lessonView(c,l,true);return}
 if(d.lxq){const {c,l}=curLesson();const [i,j]=d.lxq.split(':').map(Number);const a=UI.q[l.key]||(UI.q[l.key]={});a[i]=j;const was=lessonDone(l);lessonView(c,l,false);if(!was&&lessonDone(l))SVL.view();return}
 if(d.lxb){S.lb=d.lxb;A().save();SVL.labsView();return}});
document.addEventListener('keydown',e=>{const S=window.SVAPP&&A().S();if(!S||S.tab!=='learn'||/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||'')))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const b=document.querySelector(`[data-lxs="${e.key==='ArrowRight'?1:-1}"]`);if(b&&!b.disabled){e.preventDefault();b.click()}}});
/* shared with tasklearn.js */
SVL._={revOf:code=>{buildRev();return reverse[code]||[]},SITES,CO,GT,gItems,drawStage,tgt,tabNums,lessonDone,P2};
})();
