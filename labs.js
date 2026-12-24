/* Seravyn labs: only where the chosen learning sites have no hands-on practice (Linux shell, Git). Pure browser, no install. */
(function(){const S=window.SVL;if(!S)return;

/* ---------- Linux terminal ---------- */
function makeLog(){const out=[],paths=['/login','/accounts/7','/transfer','/health','/statements'];let t=9*3600+2*60;let e500=0;
 for(let i=0;i<60;i++){t+=7+(i*13)%23;const hh=String(Math.floor(t/3600)).padStart(2,'0'),mm=String(Math.floor(t/60)%60).padStart(2,'0'),ss=String(t%60).padStart(2,'0');const ts=`2026-12-24 ${hh}:${mm}:${ss}`;
  if(i>=38&&i<=46&&i%2===0){e500++;out.push(`${ts} ERROR TransferService - DB connection pool exhausted (max=10) for POST /transfer status=500`)}
  else if(i===37)out.push(`${ts} WARN  HikariPool - Connection is not available, request timed out after 30000ms`);
  else out.push(`${ts} INFO  ${['LoginController','AccountController','TransferService','HealthCheck','StatementJob'][i%5]} - GET ${paths[i%5]} status=200`)}
 return {text:out.join('\n'),e500}}
S.lab({id:'l-term',title:'Linux terminal: find the error',group:'Linux and support',level:'Basics → production support',
 blurb:'A pretend Linux server for the Nimbrel banking app. Customers say transfers failed this morning. Use real commands to find out why. Type `help` to see what works.',
 challenges:[{id:'pwd',t:'Find out where you are (pwd)'},{id:'cd',t:'Go to the log folder /var/log/nimbrel'},{id:'tail',t:'Look at the last lines of app.log'},{id:'grep',t:'Show only the ERROR lines'},{id:'count',t:'Count how many requests failed with status=500'},{id:'cause',t:'Name the root cause in the answer box'}],
 mount(el,api){const L=makeLog();
  const FS={'/':['home','var','etc'],'/home':['amirtha'],'/home/amirtha':['notes.txt'],'/var':['log'],'/var/log':['nimbrel','syslog'],'/var/log/nimbrel':['app.log','access.log'],'/etc':['nimbrel'],'/etc/nimbrel':['application.yml']};
  const FILES={'/home/amirtha/notes.txt':'Ticket INC-2041: customers cannot send transfers since about 09:07.\nStart in /var/log/nimbrel.','/var/log/nimbrel/app.log':L.text,'/var/log/nimbrel/access.log':L.text.split('\n').map(l=>{const m=l.match(/(GET|POST) (\S+) status=(\d+)/);return m?`10.0.0.${(l.length%40)+2} - - [${l.slice(0,19)}] "${m[1]} ${m[2]} HTTP/1.1" ${m[3]} 512`:''}).filter(Boolean).join('\n'),'/var/log/syslog':'Dec 24 09:00:01 nimbrel-01 systemd[1]: Started nimbrel.service.','/etc/nimbrel/application.yml':'spring:\n  datasource:\n    url: jdbc:postgresql://db:5432/nimbrel\n    hikari:\n      maximum-pool-size: 10'};
  let cwd='/home/amirtha';const hist=[];let hi=0;
  const ch=(id,why)=>{if(!api.isDone(id)){api.done(id);say(`<span class="ok">✓ ${api.esc(why)}</span>`);draw()}};
  el.innerHTML=`<ol class="lab-ch"></ol><div class="term" role="log" aria-live="polite"><div class="tout"></div><label class="tin"><span class="pr"></span><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Command"></label></div><div class="row lab-ans"><input type="text" class="in" placeholder="Root cause in your own words" aria-label="Root cause"><button class="btn sm">Check answer</button></div>`;
  const out=el.querySelector('.tout'),inp=el.querySelector('.tin input'),pr=el.querySelector('.pr');
  function draw(){el.querySelector('.lab-ch').innerHTML=this_ch.map(c=>`<li class="${api.isDone(c.id)?'dn':''}">${api.esc(c.t)}</li>`).join('');pr.textContent=`amirtha@nimbrel-01:${cwd.replace('/home/amirtha','~')}$ `}
  const this_ch=S.labs.find(x=>x.id==='l-term').challenges;
  function say(h){out.insertAdjacentHTML('beforeend',`<div>${h}</div>`);out.parentNode.scrollTop=out.parentNode.scrollHeight}
  const abs=p=>{if(!p||p==='~')return '/home/amirtha';if(p.startsWith('~/'))p='/home/amirtha/'+p.slice(2);let parts=(p.startsWith('/')?p:cwd+'/'+p).split('/');const st=[];parts.forEach(x=>{if(!x||x==='.')return;if(x==='..')st.pop();else st.push(x)});return '/'+st.join('/')};
  const read=p=>{const a=abs(p);if(FILES[a]!==undefined)return FILES[a];if(FS[a])throw new Error(`${p}: Is a directory`);throw new Error(`${p}: No such file or directory`)};
  function run1(cmd,input){const a=cmd.trim().split(/\s+/).filter(Boolean);const c=a[0];const args=a.slice(1);const opt=args.filter(x=>x.startsWith('-')),pos=args.filter(x=>!x.startsWith('-'));
   const N=()=>{const i=args.indexOf('-n');if(i>=0)return +args[i+1]||10;const m=opt.find(o=>/^-\d+$/.test(o));return m?+m.slice(1):10};
   const src=f=>f!==undefined?read(f):(input??'');
   switch(c){
    case 'help':return 'Commands: pwd, ls [-l] [dir], cd <dir>, cat <file>, head/tail [-n N] <file>, grep [-c] [-i] <word> <file>, wc -l <file>, ps, systemctl status nimbrel, clear. Pipes work: grep ERROR app.log | wc -l';
    case 'pwd':ch('pwd','You are in your home folder.');return cwd;
    case 'ls':{const d=abs(pos[0]||cwd);if(!FS[d])throw new Error(`ls: cannot access '${pos[0]}': No such file or directory`);return FS[d].map(n=>opt.includes('-l')?`${FS[d+'/'+n]||FS[(d==='/'?'':d)+'/'+n]?'drwxr-xr-x':'-rw-r-----'} nimbrel nimbrel ${n}`:n).join(opt.includes('-l')?'\n':'  ')}
    case 'cd':{const d=abs(pos[0]);if(!FS[d])throw new Error(`cd: ${pos[0]}: No such file or directory`);cwd=d;if(d==='/var/log/nimbrel')ch('cd','This is where the app writes its logs.');return ''}
    case 'cat':return src(pos[0]);
    case 'head':return src(pos.find(x=>!/^\d+$/.test(x))).split('\n').slice(0,N()).join('\n');
    case 'tail':{const f=pos.find(x=>!/^\d+$/.test(x));const r=src(f).split('\n').slice(-N()).join('\n');if(f&&abs(f).endsWith('app.log'))ch('tail','The newest lines are at the end of a log.');return r}
    case 'grep':{const w=pos[0];if(!w)throw new Error('usage: grep [-c] [-i] WORD FILE');const word=w.replace(/^["']|["']$/g,'');const f=pos[1];const ci=opt.includes('-i');const lines=src(f).split('\n').filter(l=>ci?l.toLowerCase().includes(word.toLowerCase()):l.includes(word));
      if(/^ERROR$/i.test(word)&&lines.length)ch('grep','grep keeps only the lines you care about.');
      if(opt.includes('-c')){if(lines.length===L.e500&&/500/.test(word))ch('count',`${L.e500} transfers failed.`);return String(lines.length)}return lines.join('\n')}
    case 'wc':{const r=src(pos[0]).split('\n').filter(x=>x!=='').length;if(r===L.e500&&/500|ERROR/.test(input||''))ch('count',`${L.e500} transfers failed.`);return String(r)}
    case 'ps':return 'PID   USER     CMD\n4211  nimbrel  java -jar /opt/nimbrel/app.jar\n4380  postgres postgres: nimbrel db';
    case 'systemctl':return '● nimbrel.service - Nimbrel banking API\n   Active: active (running) since 09:00:01';
    case 'clear':out.innerHTML='';return '';
    case 'sudo':case 'rm':case 'reboot':throw new Error(`${c}: not allowed here. In real support you would ask for approval first.`);
    default:throw new Error(`${c}: command not found (type help)`)}}
  function run(line){say(`<span class="pr">${api.esc(pr.textContent)}</span>${api.esc(line)}`);if(!line.trim())return;hist.push(line);hi=hist.length;
   try{let input;const parts=line.split('|');let r='';parts.forEach((p,i)=>{const lastIn=r;r=run1(p,i?lastIn:undefined);if(i)input=lastIn});
     if(parts.length>1&&/grep/.test(parts[0])){const n=+r;if(n===L.e500&&/500/.test(parts[0]))ch('count',`${L.e500} transfers failed.`)}
     if(r)say(`<pre>${api.esc(r)}</pre>`)}catch(err){say(`<span class="er">${api.esc(err.message)}</span>`)}draw()}
  inp.addEventListener('keydown',ev=>{if(ev.key==='Enter'){run(inp.value);inp.value=''}else if(ev.key==='ArrowUp'){if(hi>0){hi--;inp.value=hist[hi]}ev.preventDefault()}else if(ev.key==='ArrowDown'){if(hi<hist.length-1){hi++;inp.value=hist[hi]}else{hi=hist.length;inp.value=''}ev.preventDefault()}});
  el.querySelector('.term').addEventListener('click',()=>inp.focus());
  const ab=el.querySelector('.lab-ans');ab.querySelector('button').addEventListener('click',()=>{const v=ab.querySelector('input').value.toLowerCase();if(/pool|connection/.test(v)&&/db|database|connection|hikari|pool/.test(v)){ch('cause','Right: the database connection pool (max 10) ran out, so transfers timed out with 500. Next step: escalate to L2 with the log lines, and check for a slow query or a connection leak.')}else say('<span class="er">Not yet. Read the WARN line just before the first ERROR.</span>')});
  say('Ticket INC-2041 is open. Type <b>help</b> to start, or <b>cat notes.txt</b>.');draw();setTimeout(()=>inp.focus(),0)}});

/* ---------- Git branches ---------- */
S.lab({id:'l-git',title:'Git: branch, commit, merge',group:'Git and DevOps',level:'Basics → team work',
 blurb:'Type real Git commands and watch the commit graph change. Work on ticket LOG-12 the way a team does.',
 challenges:[{id:'commit',t:'Make a commit on main: git commit -m "message"'},{id:'branch',t:'Create and switch to branch feature/LOG-12'},{id:'work',t:'Make two commits on your branch'},{id:'back',t:'Switch back to main'},{id:'merge',t:'Merge feature/LOG-12 into main'}],
 mount(el,api){let n=1;const C=[{id:'c1',p:[],m:'Initial commit',br:'main'}];const B={main:'c1'};let head='main';const hist=[];let hi=0;
  el.innerHTML=`<ol class="lab-ch"></ol><div class="gitg"></div><div class="term"><div class="tout"></div><label class="tin"><span class="pr">$ </span><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Git command"></label></div>`;
  const out=el.querySelector('.tout'),inp=el.querySelector('input');const chs=S.labs.find(x=>x.id==='l-git').challenges;
  const say=h=>{out.insertAdjacentHTML('beforeend',`<div>${h}</div>`);out.parentNode.scrollTop=out.parentNode.scrollHeight};
  const ch=(id,why)=>{if(!api.isDone(id)){api.done(id);say(`<span class="ok">✓ ${api.esc(why)}</span>`)}};
  function graph(){const lane={main:0};let ln=1;C.forEach(c=>{if(lane[c.br]===undefined)lane[c.br]=ln++});const X=i=>52+i*80,Y=c=>30+lane[c.br]*56;const idx={};C.forEach((c,i)=>idx[c.id]=i);
   const w=Math.max(360,X(C.length-1)+170),h=30+ln*56;
   let s=`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Commit graph">`;
   C.forEach((c,i)=>c.p.forEach(p=>{const a=C[idx[p]];s+=`<path d="M${X(idx[p])} ${Y(a)} C${X(idx[p])+30} ${Y(a)} ${X(i)-30} ${Y(c)} ${X(i)} ${Y(c)}" fill="none" stroke="currentColor" stroke-width="2" opacity=".55"/>`}));
   C.forEach((c,i)=>{const isH=B[head]===c.id;s+=`<circle cx="${X(i)}" cy="${Y(c)}" r="11" fill="${c.br==='main'?'var(--t-bd)':'var(--t-gd)'}" stroke="currentColor" stroke-width="${isH?3:1.4}"/><text x="${X(i)}" y="${Y(c)+28}" text-anchor="middle" font-size="11">${api.esc(c.m.length>11?c.m.slice(0,10)+'…':c.m)}</text>`});
   Object.entries(B).forEach(([b,id])=>{const c=C[idx[id]];const off=Object.entries(B).filter(([x,v])=>v===id).map(x=>x[0]).indexOf(b);s+=`<text x="${X(idx[id])+16}" y="${Y(c)-14-off*13}" font-size="12" font-weight="${b===head?700:400}">${api.esc(b)}${b===head?' ← HEAD':''}</text>`});
   el.querySelector('.gitg').innerHTML=s+'</svg>';el.querySelector('.lab-ch').innerHTML=chs.map(c=>`<li class="${api.isDone(c.id)?'dn':''}">${api.esc(c.t)}</li>`).join('')}
  function run(line){say(`<span class="pr">$ </span>${api.esc(line)}`);hist.push(line);hi=hist.length;const m=line.trim();let r;
   try{
    if(/^git commit\b/.test(m)){const msg=(m.match(/-m\s+["'](.+?)["']/)||m.match(/-m\s+(\S+)/)||[])[1];if(!msg)throw new Error('Add a message: git commit -m "LOG-12 fix login"');n++;const id='c'+n;C.push({id,p:[B[head]],m:msg,br:head});B[head]=id;r=`[${head} ${id}] ${msg}`;
      if(head==='main'&&n>=2)ch('commit','A commit is a saved snapshot.');if(head==='feature/LOG-12'&&C.filter(c=>c.br===head).length>=2)ch('work','Your branch moved; main stayed safe.')}
    else if(/^git (switch -c|checkout -b|branch) /.test(m)){const name=m.split(/\s+/).pop();if(B[name])throw new Error(`fatal: a branch named '${name}' already exists`);B[name]=B[head];if(!/^git branch /.test(m))head=name;r=/^git branch /.test(m)?'':`Switched to a new branch '${name}'`;if(name==='feature/LOG-12'&&head===name)ch('branch','One branch per ticket.')}
    else if(/^git (switch|checkout) /.test(m)){const name=m.split(/\s+/).pop();if(!B[name])throw new Error(`fatal: invalid reference: ${name}`);head=name;r=`Switched to branch '${name}'`;if(name==='main'&&api.isDone('work'))ch('back','Now you are on main, ready to merge.')}
    else if(/^git merge /.test(m)){const name=m.split(/\s+/).pop();if(!B[name])throw new Error(`merge: ${name} - not something we can merge`);if(name===head)throw new Error('Already up to date.');
      const anc=id=>{const s=new Set();const st=[id];while(st.length){const x=st.pop();if(s.has(x))continue;s.add(x);C.find(c=>c.id===x).p.forEach(p=>st.push(p))}return s};
      if(anc(B[head]).has(B[name]))r='Already up to date.';else if(anc(B[name]).has(B[head])){B[head]=B[name];r=`Fast-forward\n${head} now points to ${B[name]}`}else{n++;const id='c'+n;C.push({id,p:[B[head],B[name]],m:`Merge ${name}`,br:head});B[head]=id;r=`Merge made by the 'ort' strategy.`}
      if(head==='main'&&name==='feature/LOG-12')ch('merge','Merged. In a real team this happens through a reviewed pull request.')}
    else if(/^git log/.test(m)){const seen=[];let x=B[head];while(x){const c=C.find(k=>k.id===x);seen.push(`${c.id}  ${c.m}`);x=c.p[0]}r=seen.join('\n')}
    else if(/^git status/.test(m))r=`On branch ${head}\nnothing to commit, working tree clean`;
    else if(/^git branch$/.test(m))r=Object.keys(B).map(b=>(b===head?'* ':'  ')+b).join('\n');
    else if(m==='help')r='git commit -m "msg" · git switch -c <name> · git switch <name> · git merge <name> · git log · git branch · git status';
    else throw new Error('Try: git commit -m "...", git switch -c feature/LOG-12, git switch main, git merge feature/LOG-12 (type help)');
    if(r)say(`<pre>${api.esc(r)}</pre>`)}catch(err){say(`<span class="er">${api.esc(err.message)}</span>`)}graph()}
  inp.addEventListener('keydown',ev=>{if(ev.key==='Enter'){if(inp.value.trim())run(inp.value);inp.value=''}else if(ev.key==='ArrowUp'){if(hi>0){hi--;inp.value=hist[hi]}ev.preventDefault()}});
  el.querySelector('.term').addEventListener('click',()=>inp.focus());
  say('You are on <b>main</b>. Type <b>help</b> for the commands.');graph()}});
})();
