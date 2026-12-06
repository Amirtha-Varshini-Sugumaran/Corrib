/* Helpers that extend the higher-level weeks into full Monday-to-Friday weeks without changing existing tasks.
   CDEEP(weekId, topics, days): adds topics to the week and merges each day by name (Mon..Fri), appending calendar items in time order. */
(function(){
const ORDER=['Mon','Tue','Wed','Thu','Fri'];
window.CDEEP=function(id,topics,days){
  const entry=(window.CROLE||[]).find(r=>r.week&&r.week.id===id);
  if(!entry){console.warn('CDEEP: week not found',id);return}
  entry.topics=Object.assign(entry.topics||{},topics||{});
  const w=entry.week;
  for(const d of days){
    let cur=w.days.find(x=>x.name===d.name);
    if(!cur){cur={name:d.name,title:d.title,cal:[]};w.days.push(cur)}
    else if(d.title&&d.retitle)cur.title=d.title;
    cur.cal=cur.cal.concat(d.cal).sort((a,b)=>a.time.localeCompare(b.time));
  }
  w.days.sort((a,b)=>ORDER.indexOf(a.name)-ORDER.indexOf(b.name));
};
/* compact task builders */
const K=window.CK={};
K.P=(id,app,title,topics,brief,q,ok,okFb,bad,why,msgs)=>({id,type:'pick',app,title,topics,brief,msgs,q,opts:[{t:ok,ok:1,fb:okFb}].concat(bad.map(b=>({t:b[0],fb:b[1]}))),why});
K.M=(id,app,title,topics,brief,q,good,bad,why)=>({id,type:'multi',app,title,topics,brief,q,opts:good.map(t=>({t,ok:1})).concat(bad.map(b=>({t:b[0],fb:b[1]}))),why});
K.O=(id,app,title,topics,brief,items,why)=>({id,type:'order',app,title,topics,brief,items,why});
K.W=(id,app,title,topics,brief,q,ph,rub,model)=>({id,type:'write',app,title,topics,brief,q,ph,rub:rub.map(r=>({re:r[0],l:r[1]})),model});
K.R=(id,app,title,topics,brief,file,lines,issues,why)=>({id,type:'review',app,title,topics,brief,file,lines,issues,why});
K.S=(id,app,title,topics,q,s,sWhy,o,oWhy,w,wWhy,secs)=>({id,type:'say',app,title,topics,secs:secs||90,q,opts:[{g:'s',t:s,why:sWhy},{g:'o',t:o,why:oWhy},{g:'w',t:w,why:wWhy}]});
/* code tasks: Python (runs in the browser), SQL on SQLite, JavaScript, and Java (run in an online compiler, paste the output) */
K.L=(...l)=>l.join('\n');
K.C=(id,app,title,topics,meta,brief,starter,tests,steps,ref,why,setup)=>({id,type:'code',app,title,topics,meta,brief,setup,starter,tests,hints:[{h:'The logic in plain English',steps}],ref,why});
K.Q=(id,app,title,topics,brief,setup,starter,expectRows,steps,ref,why)=>({id,type:'sql',app,title,topics,brief,setup,starter,tests:[['Matches the expected result','got=_rows(SQL)\nassert got=='+expectRows+', got']],hints:[{h:'The logic in plain English',steps}],ref,why});
K.J=(id,app,title,topics,meta,brief,setup,starter,tests,steps,ref,why)=>({id,type:'js',app,title,topics,meta,brief,setup,starter,tests,hints:[{h:'The logic in plain English',steps}],ref,why});
K.V=(id,app,title,topics,meta,brief,starter,expected,steps,ref,why)=>({id,type:'java',app,title,topics,meta,brief,starter,expected,hints:[{h:'The logic in plain English',steps}],ref,why});
K.DB=(...sql)=>['import sqlite3','db = sqlite3.connect(":memory:")','db.executescript("""'].concat(sql,['""")','def _rows(q):','    return [tuple(r) for r in db.execute(q).fetchall()]','']).join('\n');
/* a new week: CWEEK(topics, week) */
window.CWEEK=(topics,week)=>{(window.CROLE=window.CROLE||[]).push({topics,week})};
K.ev=(time,ev)=>({time,ev});
K.t=(time,task)=>({time,task});
})();
