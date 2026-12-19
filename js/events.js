// Qualisight events.js: moved out of index.html on 2026-12-08 so the page HTML stays small for search crawlers.
// Loaded with a normal (blocking) <script src> at the same spot, so it runs in exactly the same order as before.

// ══════════════════════════════════════════
// FIRST-PARTY USAGE EVENTS (no third parties, no dollar amounts, no names or emails)
// Each browser gets a random visitor id. Events go to our own Supabase table (site_events),
// which the public can only write to. Only the owner's account can read it (see analytics_setup.sql).
// Open the report at qualisight.ca/?insights=1 while signed in as the owner.
// ══════════════════════════════════════════
function QA_user(){ try{ return (typeof currentUser!=='undefined' && currentUser) || null; }catch(e){ return null; } }
// ── Activation: budget made + a debt added + the debt-free date seen with its assumptions ──
// Stored on the account (state.act) so it holds across devices. Events carry flags and counts only.
try{ if(/[?&]setup=1\b/.test(location.search)) localStorage.setItem('qs_assist','1'); }catch(e){}
function qaAssisted(){ try{ return localStorage.getItem('qs_assist')==='1' || !!(state.onb&&state.onb.assisted); }catch(e){ return false; } }
function qaAct(k, ev, fire, extra){
  const u=QA_user(); if(!u || u.isDemo || typeof state!=='object' || !state) return;
  if(!state.act) state.act={};
  if(!state.act[k]){ state.act[k]=new Date().toISOString(); if(fire!==false) try{ QA.log(ev,Object.assign({assist:qaAssisted()},extra||{})); }catch(e){} }
  const A=state.act;
  if(A.b && A.d && A.p && !A.done){
    A.done=new Date().toISOString();
    const t0=Date.parse((state.onb&&state.onb.at)||A.b)||Date.now(), mins=Math.max(0,Math.round((Date.now()-t0)/60000));
    try{ QA.log('activation_done',{assist:qaAssisted(), mins:Math.min(mins,100000), csv:!!A.c}); QA.reach('activated'); }catch(e){}
  }
}
// Fires once per account, only when the date and its assumptions line are actually on screen for a moment.
function qaProjWatch(el, src){
  try{
    const u=QA_user(); if(!el || !u || u.isDemo || (state.act&&state.act.p)) return;
    if(!(state.debts||[]).length || typeof IntersectionObserver!=='function') return;
    const io=new IntersectionObserver(es=>{ es.forEach(e=>{ if(!e.isIntersecting) return;
      setTimeout(()=>{ const r=el.getBoundingClientRect(); if(!el.isConnected || document.visibilityState!=='visible' || r.bottom<=0 || r.top>=innerHeight) return;
        io.disconnect(); if(state.act&&state.act.p) return; qaAct('p','debt_projection_viewed',true,{src:String(src).slice(0,12)}); save(); }, 900); }); }, {threshold:0.9});
    io.observe(el);
  }catch(e){}
}
const QA = (function(){
  const q=[]; let sent=0, errs=0, flushT=null;
  const store=(k,v)=>{ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(e){ return null; } };
  const sstore=(k,v)=>{ try{ if(v===undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k,v); }catch(e){ return null; } };
  const rid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
  try{ if(new URLSearchParams(location.search).get('notrack')==='1') store('qs_notrack','1'); }catch(e){}
  const off = ()=> store('qs_notrack')==='1' || /HeadlessChrome|bot|crawl|spider/i.test(navigator.userAgent||'');
  let vid=store('qs_vid'); if(!vid){ vid=rid(); store('qs_vid',vid); }
  // One session id per browser tab, kept in sessionStorage. Where that is blocked, the tab's window.name keeps it, so a reload is not a new session.
  const okSid=v=>typeof v==='string' && /^[a-z0-9]{6,20}$/.test(v);
  let sid=sstore('qs_tab'); if(!okSid(sid)) sid=null;
  if(!sid){ try{ const m=/(?:^|;)qs_sid=([a-z0-9]{6,20})(?:;|$)/.exec(window.name||''); if(m){ sid=m[1]; sstore('qs_tab',sid); } }catch(e){} }
  const newSession=!sid;
  if(!sid){ sid=rid(); sstore('qs_tab',sid); if(sstore('qs_tab')!==sid){ try{ if(!window.name || /^qs_sid=/.test(window.name)) window.name='qs_sid='+sid; }catch(e){} } }
  const t0=Date.now();
  let stage='landed';
  const RANK={landed:0,scrolled:1,tapped:2,demo:3,signup_open:4,signed_up:5,activated:6};
  function reach(s){ if((RANK[s]??-1)>(RANK[stage]??-1)) stage=s; }
  // signed-in user id on every event, so a sign-up can be traced back to how they found the site
  const uidNow=()=>{ try{ const u=QA_user(); return (u && !u.isDemo && u.id) ? String(u.id) : ''; }catch(e){ return ''; } };
  let ownerMarked='';
  function ownerMark(){ // owner devices (?notrack=1) send nothing, except this one row so their accounts drop out of reports
    try{ const u=uidNow(); if(!u || store('qs_notrack')!=='1' || ownerMarked===u) return; ownerMarked=u;
      if(typeof SUPABASE_URL==='undefined') return;
      fetch(SUPABASE_URL+'/rest/v1/site_events',{method:'POST',keepalive:true,headers:{'apikey':SUPABASE_ANON,'Authorization':'Bearer '+SUPABASE_ANON,'Content-Type':'application/json','Prefer':'return=minimal'},
        body:JSON.stringify([{vid, sid, name:'owner_mark', props:{u}}])}).catch(()=>{});
    }catch(e){}
  }
  function log(name, props){
    if(off() || sent>300) return;
    sent++;
    props=props||{}; const u=uidNow(); if(u && !props.u) props.u=u;
    q.push({vid, sid, name:String(name).slice(0,40), props});
    clearTimeout(flushT); flushT=setTimeout(flush, 4000);
  }
  function flush(){
    if(!q.length || typeof SUPABASE_URL==='undefined') return;
    const batch=q.splice(0,q.length);
    try{
      fetch(SUPABASE_URL+'/rest/v1/site_events',{method:'POST',keepalive:true,
        headers:{'apikey':SUPABASE_ANON,'Authorization':'Bearer '+SUPABASE_ANON,'Content-Type':'application/json','Prefer':'return=minimal'},
        body:JSON.stringify(batch)}).catch(()=>{});
    }catch(e){}
  }
  return { log, flush, reach, ownerMark, get stage(){return stage;}, t0, newSession, vid, off };
})();

(function(){
  const $=id=>document.getElementById(id);
  const mobile = ()=> (window.innerWidth||1000) <= 700;
  const wrap=(name, before, after)=>{
    const orig=window[name]; if(typeof orig!=='function') return;
    window[name]=function(){ try{ before && before.apply(this, arguments); }catch(e){}
      const r=orig.apply(this, arguments);
      if(after){ Promise.resolve(r).then(v=>{ try{ after.call(this, v, arguments); }catch(e){} }); }
      return r; };
  };
  const sectionOf=el=>{ const s=el && el.closest && el.closest('section,.lp-sticky,.lp-nav,nav'); if(!s) return 'other';
    if(s.classList.contains('lp-hero')) return 'hero'; if(s.classList.contains('lp-sticky')) return 'sticky_bar';
    if(s.tagName==='NAV'||s.classList.contains('lp-nav')) return 'top_nav'; return (s.id||'how').replace('lp-',''); };
  const clickWhere=()=>{ try{ const e=window.event; return sectionOf(e && e.target); }catch(_){ return 'other'; } };

  // ── Visit (once per tab session) ──
  if(QA.newSession){
    let src={}; try{ src=JSON.parse(localStorage.getItem('qs_source')||'{}'); }catch(e){}
    const p=new URLSearchParams(location.search);
    let ref=''; try{ const r=document.referrer?new URL(document.referrer).hostname:''; ref=r&&r!==location.hostname?r:''; }catch(e){}
    QA.log('visit',{src:(p.get('utm_source')||ref||src.source||'direct').slice(0,60), med:(p.get('utm_medium')||'').slice(0,40), camp:(p.get('utm_campaign')||'').slice(0,60),
      demo:p.get('demo')||'', dev:mobile()?'mobile':'desktop', back:!!localStorage.getItem('qs_seen')});
    try{ localStorage.setItem('qs_seen','1'); }catch(e){}
  }

  // ── Landing page: shown, how far they scroll ──
  let lpLogged=false;
  const checkLanding=()=>{ const lp=$('landing-page'); if(!lp||lpLogged) return; if(!lp.classList.contains('hidden') && getComputedStyle(lp).display!=='none'){ lpLogged=true; QA.log('lp_view',{dev:mobile()?'mobile':'desktop', hv:window.QS_HV||''}); watchSections(); } };
  [0,300,1000,2500].forEach(ms=>setTimeout(checkLanding,ms));
  function watchSections(){
    if(!('IntersectionObserver' in window)) return;
    const seen=new Set();
    const io=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; const k=sectionOf(e.target); if(seen.has(k)) return; seen.add(k);
      QA.log('lp_section',{s:k, secs:Math.round((Date.now()-QA.t0)/1000)}); if(k!=='hero') QA.reach('scrolled'); }),{threshold:0.35});
    document.querySelectorAll('#landing-page section').forEach(s=>io.observe(s));
  }

  // ── Buttons and steps ──
  wrap('lpShowSignup', ()=>{ QA.reach('tapped'); QA.log('cta',{w:'signup',at:clickWhere()}); });
  wrap('showSignIn',   ()=>{ QA.log('cta',{w:'signin',at:clickWhere()}); });
  wrap('lpTryDemo',    ()=>{ QA.reach('tapped'); QA.log('cta',{w:'demo',at:clickWhere()}); });
  wrap('startDemo',    ()=>{ QA.reach('demo'); QA.log('demo_start',{}); });
  wrap('exitDemo',     ()=>{ QA.log('demo_exit',{secs:Math.round((Date.now()-QA.t0)/1000)}); });
  wrap('showCreate',   ()=>{
    QA.reach('signup_open'); QA.log('signup_open',{demo:!!(QA_user()&&QA_user().isDemo)}); });
  wrap('acceptTermsAndCreate', null, ()=>{
    const verify = $('auth-verify') && $('auth-verify').style.display==='block';
    const u=QA_user(); if(verify || (u && !u.isDemo)){ QA.reach('signed_up'); QA.log('signup_done',{verify:!!verify}); QA.flush(); }
  });
  // A signed-in user: log once, and remember which kinds of data were empty so we can spot their first real entry.
  // init() can sign someone in before this script runs, so also poll for a little while.
  let seenUser=null;
  const onUser=()=>{ const u=QA_user(); if(!u || u.isDemo || seenUser===u.id) return; if(window._qsLoadedFor!==u.id) return; /* data still loading: judging now would call every returning user new */ seenUser=u.id; QA.ownerMark();
    // the owner's own accounts switch tracking off on this device by themselves, no special link needed
    try{ if(typeof sb!=='undefined' && sb.rpc) sb.rpc('am_i_internal').then(r=>{ try{ if(r && r.data===true){ localStorage.setItem('qs_notrack','1'); QA.ownerMark(); } }catch(e){} }).catch(()=>{}); }catch(e){}
    const fresh = typeof isNewAccount==='function' && isNewAccount();
    let d=null, tl=null, pd=false;
    try{ d=Math.floor((Date.now()-new Date(u.createdAt).getTime())/864e5); }catch(e){}
    try{ tl=getTrialDaysLeft(); }catch(e){}
    try{ pd=!!isPremium(); }catch(e){}
    QA.log('signin',{fresh:!!fresh, d, tl, pd}); window._qaBase=qaCounts(); if(!fresh) setTimeout(()=>{ try{ wbCheck(); }catch(e){} },1200); else setTimeout(()=>{ try{ if(!state.wb){ state.wb=wbSnap(); save(); } }catch(e){} },1500); };
  wrap('handleSignedInUser', null, onUser);
  let polls=0; const poll=setInterval(()=>{ onUser(); if(++polls>40) clearInterval(poll); },750);
  wrap('showOnboarding', ()=>QA.log('onboard_open',{}));
  // how comes from the caller: finished (saw a result), skipped, to_budget or tour. skip stays for older reports and is now true only for a skip.
  wrap('dismissOnboarding', (sw,how)=>{ const h=['finished','skipped','to_budget','tour'].includes(how)?how:'other'; QA.log('onboard_close',{skip:h==='skipped', how:h}); });
  wrap('showPaywall', (src)=>QA.log('paywall',{src:(typeof src==='string'&&src)?src.slice(0,16):'other'}));
  wrap('startCheckout', ()=>{ QA.log('checkout',{}); QA.flush(); });
  let lastPage='';
  wrap('showPage', (id)=>{ if(id===lastPage) return; lastPage=id; QA.log('page',{p:String(id).slice(0,20),demo:!!(QA_user()&&QA_user().isDemo)}); });
  const premUsed={}; const premUse=f=>{ try{ const u=QA_user(); if(!u||u.isDemo||premUsed[f]) return; premUsed[f]=1;
      let tl=null, pd=false; try{ tl=getTrialDaysLeft(); pd=!!isPremium(); }catch(e){}
      QA.log('premium_use',{f, tl, pd}); }catch(e){} };
  wrap('showPage', (id)=>{ if(id==='investments') premUse('grove'); else if(id==='rental') premUse('home'); });
  wrap('toggleAI', ()=>{ premUse('coach'); });

  // ── First real data a user adds (counts only, never amounts) ──
  // real:false when nothing came from the person: the calculator's unchanged example budget, or typical numbers filled in after a skip.
  // est:true when some typical numbers were filled in where they skipped a question.
  // k 'debts': the debt calculator's own example debts (state.onb.exDebt) are not the person's numbers either
  function qaRealData(k){ try{ const F=state.fr||{}, O=state.onb||{};
    if(O.exBudget || F.skipFill) return {real:false, est:true};
    if(k==='debts' && O.exDebt) return {real:false, est:true};
    return {real:true, est:!!F.est}; }catch(e){ return {real:true, est:false}; } }
  function qaCounts(){ try{ return {income:(state.income||[]).length, expenses:(state.expenses||[]).filter(e=>!(e&&e.pre)).length, debts:(state.debts||[]).length, holdings:(state.portfolio||[]).length, accounts:(state.accounts||[]).length}; }catch(e){ return {}; } }
  wrap('save', ()=>{
    const u=QA_user(); if(!u || u.isDemo || !window._qaBase) return;
    const c=qaCounts();
    // Activation steps. A step already done before this session is recorded silently, so old accounts are not counted as new events.
    try{ if(c.income>0) qaAct('b','budget_created', !(window._qaBase.income>0)); const exD=(()=>{ try{ const O=state.onb||{}; return !!(O.exDebt && typeof dtExSig==='function' && O.exDebtSig===dtExSig()); }catch(e){ return false; } })();   // the calculator's untouched example debts are not activation
    if(c.debts>0 && !exD) qaAct('d','debt_added', !(window._qaBase.debts>0)); }catch(e){}
    Object.keys(c).forEach(k=>{
      const key='qs_fd_'+u.id.slice(0,8)+'_'+k;
      if(c[k]>0 && !(window._qaBase[k]>0) && !localStorage.getItem(key)){ try{ localStorage.setItem(key,'1'); }catch(e){} window._qaBase[k]=c[k]; const r=qaRealData(k); if(r.real) QA.reach('activated'); QA.log('first_data',{k, real:r.real, est:r.est}); }
    });
  });

  // ── Errors people see on forms ──
  const watchText=(id,name)=>{ const el=$(id); if(!el||!('MutationObserver' in window)) return; let last='';
    new MutationObserver(()=>{ const t=(el.textContent||'').trim(); if(t && t!==last){ last=t; QA.log(name,{m:t.slice(0,90)}); } }).observe(el,{childList:true,characterData:true,subtree:true}); };
  // signup_error {code, m} is logged once by acceptTermsAndCreate itself, so the sign-up error box is not watched here
  watchText('si-error','signin_error');

  // ── JavaScript errors (capped) ──
  let jsErr=0;
  const jsNoise=m=>/ResizeObserver loop|^Script error\.?$/i.test(String(m||''));
  window.addEventListener('error', e=>{ if(jsNoise(e.message)) return; if(++jsErr>8) return; QA.log('js_error',{m:String(e.message||'').slice(0,120), l:e.lineno||0}); });
  window.addEventListener('unhandledrejection', e=>{ if(++jsErr>8) return; QA.log('js_error',{m:('promise: '+String(e.reason&&e.reason.message||e.reason||'')).slice(0,120)}); });

  // ── Leaving: how long they stayed and how far they got ──
  let left=false;
  (function(){ let vis=0, lt=Date.now(), done=false; const tick=()=>{ if(done) return; if(document.visibilityState==='visible') vis+=Date.now()-lt; lt=Date.now(); if(vis>=5000){ done=true; QA.log('pg_live',{p:'/'}); } else setTimeout(tick,1000); };
    document.addEventListener('visibilitychange',()=>{ lt=Date.now(); }); setTimeout(tick,1000); })();
  const bye=()=>{ if(left) return; left=true; QA.log('leave',{secs:Math.round((Date.now()-QA.t0)/1000), stage:QA.stage, pg:(window._qsPg||'').slice(0,30)}); QA.flush(); };
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden') bye(); else left=false; });
  window.addEventListener('pagehide', bye);
})();

// ── Owner account: Insights button, all grove invite upgrades, never tracked ──
const QS_OWNER_HASH='43fa04184cca01f1be098a24745eba0e4f229cb763d78691efecf73d02ad608c';
// Team members who may open Insights (hashed emails). The database enforces the same list (site_events read policy).
const QS_TEAM_HASHES=[QS_OWNER_HASH,'2ea70dde5629911dc5797e4cea09745309ecbc4ebc0322e06e159411a2ce6ffd'];
window._qsOwner=false; window._qsTeam=false; let _qsOwnerFor=null;
async function qsCheckOwner(){
  const u=QA_user(), key=u ? (u.isDemo?'demo':u.id) : 'none';
  if(key===_qsOwnerFor) return; _qsOwnerFor=key;
  let owner=false, team=false;
  if(u && !u.isDemo && u.email && window.crypto && crypto.subtle){
    try{ const buf=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(u.email).trim().toLowerCase()));
      const h=[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join(''); owner=h===QS_OWNER_HASH; team=QS_TEAM_HASHES.includes(h); }catch(e){}
  }
  window._qsOwner=owner; window._qsTeam=team;
  const hb=document.getElementById('qi-head-btn'), mb=document.getElementById('qi-menu-btn');
  if(hb) hb.style.display=team?'inline-flex':'none'; if(mb) mb.style.display=team?'flex':'none';
  if(team){ try{ localStorage.setItem('qs_notrack','1'); }catch(e){} }
  try{ if(typeof groveRefRender==='function') groveRefRender(); }catch(e){}
}
setInterval(qsCheckOwner, 1200); setTimeout(qsCheckOwner, 300);

// ══════════════════════════════════════════
// INSIGHTS (owner only): qualisight.ca/?insights=1
// ══════════════════════════════════════════
const QI = { days:30, rows:null };
// Names for the feedback prompts in the app. Before the database accepts these kinds they arrive as general feedback with page "app:<kind>".
const QI_FB_KINDS={first_result:'First result question', second_visit:'Second visit question', delete:'Delete reason'};
function qiFbKind(f){ if(!f) return ''; if(QI_FB_KINDS[f.kind]) return QI_FB_KINDS[f.kind]; const m=/^app:(\w+)$/.exec(f.page||''); return (f.kind==='general' && m && QI_FB_KINDS[m[1]]) || ''; }
(function(){
  let want=false; try{ want=new URLSearchParams(location.search).has('insights'); }catch(e){}
  if(!want) return;
  try{ localStorage.setItem('qs_notrack','1'); }catch(e){} // never count the owner
  let tries=0; const wait=()=>{ const u=QA_user(); if(u && !u.isDemo) return qiOpen(); if(++tries<600) setTimeout(wait,500); };
  setTimeout(wait,800);
})();

async function qiFetch(days){
  const since=new Date(Date.now()-days*864e5).toISOString(); const all=[]; const step=1000;
  for(let from=0; from<60000; from+=step){
    const {data,error}=await sb.from('site_events').select('created_at,vid,sid,name,props').gte('created_at',since).order('created_at',{ascending:true}).range(from,from+step-1);
    if(error) throw error;
    all.push(...data); if(data.length<step) break;
  }
  return all;
}

function qiAnalyse(rows){
  const V=new Map();
  rows.forEach(r=>{ let v=V.get(r.vid); if(!v){ v={vid:r.vid,ev:[],days:new Set(),src:null,dev:null,sec:new Set(),errs:[],leave:null}; V.set(r.vid,v); }
    v.ev.push(r); v.days.add(r.created_at.slice(0,10));
    const p=r.props||{};
    if(r.name==='visit' && !v.src){ v.src=(p.src||'direct').toLowerCase(); v.dev=p.dev; v.camp=p.camp||''; }
    if(r.name==='lp_view' && !v.dev) v.dev=p.dev;
    if(r.name==='lp_section') v.sec.add(p.s);
    if(r.name==='js_error'&&!/ResizeObserver loop|^Script error\.?$/i.test(p.m||'')) v.errs.push(p.m);
    if(r.name==='leave' && !v.leave) v.leave=p;
  });
  const has=(v,n,f)=>v.ev.some(e=>e.name===n && (!f||f(e.props||{})));
  const list=[...V.values()].map(v=>{
    const lp=has(v,'lp_view');
    const signedUp=has(v,'signup_done') || has(v,'signin',p=>p.fresh);
    return { ...v, lp,
      scrolled: [...v.sec].some(s=>s!=='hero') || has(v,'cta') || has(v,'demo_start'),
      tapped: has(v,'cta',p=>p.w!=='signin'),
      demo: has(v,'demo_start'),
      signupOpen: has(v,'signup_open'),
      signedUp, verifyWait: has(v,'signup_done',p=>p.verify) && !has(v,'signin'),
      activated: has(v,'first_data'),
      returned: signedUp && v.days.size>=2,
      onbSkip: has(v,'onboard_close',p=>p.skip), onbOpen: has(v,'onboard_open'),
      paywall: has(v,'paywall'), checkout: has(v,'checkout'),
      signupErr: v.ev.filter(e=>e.name==='signup_error').map(e=>(e.props||{}).m),
      lastSec: (()=>{ const order=['hero','features','grove','tips','how','pricing','faq']; let m='hero'; v.sec.forEach(s=>{ if(order.indexOf(s)>order.indexOf(m)) m=s; }); return m; })(),
      dev: v.dev||'unknown', src: v.src||'direct' };
  });
  const L=list.filter(v=>v.lp); // people who saw the landing page
  const n=a=>a.length, pct=(a,b)=>b?a/b:0;
  const steps=[
    ['Saw the landing page', L],
    ['Looked past the first screen', L.filter(v=>v.scrolled)],
    ['Tapped a button (sign up or demo)', L.filter(v=>v.tapped)],
    ['Opened the sign-up form', list.filter(v=>v.signupOpen)],
    ['Created an account', list.filter(v=>v.signedUp)],
    ['Added their own data', list.filter(v=>v.activated)],
    ['Added a debt', list.filter(v=>has(v,'debt_added'))],
    ['Saw their debt-free date', list.filter(v=>has(v,'debt_projection_viewed'))],
    [(()=>{ const h=list.filter(v=>has(v,'activation_done',p=>p.assist)).length; return 'Activated: budget, debt and date'+(h?` (${h} with your help)`:''); })(), list.filter(v=>has(v,'activation_done'))],
    ['Came back another day', list.filter(v=>v.returned)],
  ].map(([label,a])=>({label,count:n(a)}));
  steps.forEach((s,i)=>{ s.ofPrev = i? pct(s.count, steps[i-1].count) : 1; s.ofTop = pct(s.count, steps[0].count); });
  let worst=null; steps.forEach((s,i)=>{ if(i && steps[i-1].count>=5 && (!worst || s.ofPrev<worst.ofPrev)) worst={...s,i}; });

  const groupBy=(arr,key)=>{ const m=new Map(); arr.forEach(v=>{ const k=v[key]; const g=m.get(k)||{k,vis:0,su:0,tap:0}; g.vis++; if(v.signedUp) g.su++; if(v.tapped) g.tap++; m.set(k,g); }); return [...m.values()].sort((a,b)=>b.vis-a.vis); };
  const sources=groupBy(L,'src'), devices=groupBy(L,'dev');
  const bounced=L.filter(v=>!v.scrolled && !v.tapped && v.leave);
  const med=a=>{ if(!a.length) return null; const s=[...a].sort((x,y)=>x-y); return s[Math.floor(s.length/2)]; };
  const bounceSecs=med(bounced.map(v=>v.leave.secs||0));
  const stopAt={}; L.filter(v=>!v.tapped).forEach(v=>{ stopAt[v.lastSec]=(stopAt[v.lastSec]||0)+1; });
  const ctaAt={}; rows.filter(r=>r.name==='cta').forEach(r=>{ const k=((r.props||{}).w||'')+' · '+((r.props||{}).at||''); ctaAt[k]=(ctaAt[k]||0)+1; });
  const errMap={}; rows.filter(r=>r.name==='js_error'&&!/ResizeObserver loop|^Script error\.?$/i.test((r.props||{}).m||'')).forEach(r=>{ const m=(r.props||{}).m||'?'; errMap[m]=errMap[m]||new Set(); errMap[m].add(r.vid); });
  const errors=Object.entries(errMap).map(([m,s])=>({m,people:s.size})).sort((a,b)=>b.people-a.people);
  const suErr={}; list.forEach(v=>v.signupErr.forEach(m=>{ suErr[m]=(suErr[m]||0)+1; }));
  const signupErrors=Object.entries(suErr).sort((a,b)=>b[1]-a[1]);
  const pages={}; rows.filter(r=>r.name==='page').forEach(r=>{ const p=r.props||{}; const k=(p.demo?'demo: ':'')+p.p; pages[k]=(pages[k]||0)+1; });

  // ── Diagnoses: what's driving people away, and what to do about it ──
  const F=[]; const add=(impact,title,why,fix)=>F.push({impact,title,why,fix});
  const sScroll=pct(steps[1].count,steps[0].count), sTap=pct(steps[2].count,steps[1].count);
  if(steps[0].count>=15 && sScroll<0.5) add(0.4+0.6*(1-sScroll),'Most visitors leave from the first screen',
    `${Math.round((1-sScroll)*100)}% of visitors never scrolled or tapped anything${bounceSecs!=null?`, and the typical one left after about ${bounceSecs} seconds`:''}.`,
    'The top of the page has a few seconds to make one promise. Lead with a single clear line (for example "See the date you will be debt-free"), show the app moving right away (the debt hole or the grove), and make sure it matches exactly what the ad said.');
  if(steps[1].count>=15 && sTap<0.2) add(0.8*(1-sTap),'People scroll but don\'t tap anything',
    `Only ${Math.round(sTap*100)}% of people who scrolled tapped Start or the demo.`,
    'Most people won\'t make an account before they see it work. Put a big "Try it with sample numbers, no sign-up" button near the top and repeat it after each section.');
  const demoers=list.filter(v=>v.demo), demoSU=pct(demoers.filter(v=>v.signedUp).length, demoers.length);
  if(demoers.length>=10 && demoSU<0.08) add(0.7,'The demo isn\'t turning into sign-ups',
    `${demoers.length} people tried the demo, and ${Math.round(demoSU*100)}% of them made an account.`,
    'Give demo users one obvious next step while they are excited: after they move a slider or log a payment, show "Do this with your real numbers" with a one-tap sign-up.');
  const op=list.filter(v=>v.signupOpen), opDone=pct(op.filter(v=>v.signedUp).length, op.length);
  if(op.length>=5 && opDone<0.6) add(0.9*(1-opDone),'People open the sign-up form and quit',
    `${op.length} people opened sign-up and ${Math.round(opDone*100)}% finished.${signupErrors.length?` Most common message they saw: "${signupErrors[0][0].replace(/[.!]+$/,'')}".`:''}`,
    'Make the form as short as possible: email and password only, "No card needed" right on the button, and add "Continue with Google" if you can.');
  const waiting=list.filter(v=>v.verifyWait).length;
  if(waiting>=2) add(0.85,'Accounts stuck waiting on email confirmation',
    `${waiting} people signed up but never came back through the confirmation email.`,
    'Let people into the app right away and confirm their email later, or turn off email confirmation in Supabase. Every extra step loses people.');
  const su=list.filter(v=>v.signedUp), act=pct(su.filter(v=>v.activated).length, su.length);
  if(su.length>=3 && act<0.5) add(0.95,'New accounts leave without adding anything',
    `${su.length} people made an account, and ${Math.round(act*100)}% added any of their own numbers.${su.filter(v=>v.onbSkip).length?` ${su.filter(v=>v.onbSkip).length} skipped the welcome steps.`:''}`,
    'Ask for one thing first, like their biggest debt, and show something rewarding instantly (their debt-free date and the hole). Save the rest of setup for later.');
  const ac=list.filter(v=>v.activated), ret=pct(ac.filter(v=>v.returned).length, ac.length);
  if(ac.length>=5 && ret<0.3) add(0.6,'People try it once and don\'t come back',
    `${Math.round(ret*100)}% of people who added data came back on another day.`,
    'Give them a reason to return: a weekly email with their progress ("You are 36% out, up 2% this week"), or a reminder to log this month\'s payment.');
  const mob=devices.find(d=>d.k==='mobile'), desk=devices.find(d=>d.k==='desktop');
  if(mob && desk && mob.vis>=20 && desk.vis>=10){ const mr=pct(mob.tap,mob.vis), dr=pct(desk.tap,desk.vis); if(mr<dr*0.5) add(0.7,'Phone visitors do much worse than computer visitors',
    `${Math.round(mr*100)}% of phone visitors tapped a button, compared to ${Math.round(dr*100)}% on computers.`,
    'Ads send mostly phone traffic. Open the site on your phone as a stranger would and fix anything slow, cramped or hard to tap on the first screen.'); }
  sources.filter(s=>s.vis>=25 && s.su===0).slice(0,2).forEach(s=>add(0.5,`Traffic from ${s.k} isn't signing up`,
    `${s.vis} visitors from ${s.k}, no accounts.`,
    'Check that the ad or post promises the same thing the page shows first. If someone clicked for the grove video, they should land on the grove.'));
  if(errors.length) add(Math.min(0.9, 0.3+3*errors.reduce((a,e)=>a+e.people,0)/Math.max(1,list.length)),'Visitors are hitting errors',
    `${errors.reduce((a,e)=>a+e.people,0)} people saw a JavaScript error. Most common: "${errors[0].m.replace(/[.!]+$/,'')}".`,
    'Send me the error text and I can track it down and fix it.');
  const pw=list.filter(v=>v.paywall); if(pw.length>=5 && !pw.some(v=>v.checkout)) add(0.4,'People hit the paywall and turn around',
    `${pw.length} people saw the subscribe screen and none tapped subscribe.`,
    'Show what they get for $12 in their own numbers right on the paywall, and remind them the free tools stay free.');
  F.sort((a,b)=>b.impact-a.impact);
  const back7=v=>has(v,'signin',p=>p.d!=null && p.d>=1 && p.d<=7);
  const acc=list.filter(v=>v.signedUp);
  const rev=[
    ['Real visitors', list],
    ['Created an account', acc],
    ['Activated: added a debt and saw their date', list.filter(v=>has(v,'activation_done'))],
    ['Came back within 7 days', list.filter(back7)],
    ['Used premium in their trial (grove, home or coach)', list.filter(v=>has(v,'premium_use',p=>!p.pd))],
    ['Saw the subscribe screen', list.filter(v=>v.paywall)],
    ['Started checkout', list.filter(v=>v.checkout)],
  ].map(([label,a])=>({label,count:n(a)}));
  return { list, L, steps, rev, worst, sources, devices, bounceSecs, stopAt, ctaAt, errors, signupErrors, pages, F, total:rows.length };
}

// ── Insights, the wider view: every page, every source (AI included), what people use, and what they told us ──
const QI_PAGES={calc:['Debt payoff calculator','/debt-payoff-calculator/'],card:['Credit card payoff','/credit-card-payoff-calculator/'],hol:['Holiday debt calculator','/holiday-debt-calculator/'],tfsa:['TFSA room calculator','/tfsa-contribution-room-calculator/'],
  home:['Down payment calculator','/down-payment-calculator/'],afford:['Mortgage affordability','/mortgage-affordability-calculator/'],ltt:['Land transfer tax','/ontario-land-transfer-tax-calculator/'],
  bud:['Budget calculator','/budget-calculator/'],ef:['Emergency fund','/emergency-fund-calculator/'],limits:['2027 money limits','/money-limits-2027/'],tfsa27:['TFSA limit 2027','/tfsa-limit-2027/'],
  rrsp27:['RRSP limit 2027','/rrsp-limit-2027/'],fhsa27:['FHSA limit 2027','/fhsa-limit-2027/'],bank:['Bank earnings dates','/canadian-bank-earnings/'],hm:['Market heatmaps','/tsx-heatmap/'],
  brk27:['Tax brackets 2027','/tax-brackets-2027/'],taxdl:['Tax deadline 2027','/tax-deadline-2027/'],gst:['GST payment dates 2027','/gst-payment-dates-2027/'],ccb:['CCB payment dates 2027','/ccb-payment-dates-2027/'],cppoas:['CPP and OAS dates 2027','/cpp-oas-payment-dates-2027/'],otb:['Trillium dates 2027','/ontario-trillium-benefit-payment-dates-2027/'],nd:['Pay off debt or invest','/pay-off-debt-or-invest-calculator/'],nbl:['No bank login budgeting','/budget-app-no-bank-login/'],irr:['Irregular income budget','/budget-irregular-income-canada/'],cp:['Consumer proposal calculator','/consumer-proposal-calculator/'],loc:['Line of credit calculator','/line-of-credit-calculator/'],yal:['YNAB alternatives','/ynab-alternatives-canada/'],cmp:['Budgeting apps compared','/canadian-budgeting-apps-compared/'],tr:['Tax refund calculator','/tax-refund-calculator-ontario/'],rrspdl:['RRSP deadline 2027','/rrsp-deadline-2027/'],boc:['Bank of Canada dates','/bank-of-canada-rate-announcement-dates/']};
const QI_STATIC={'/security/':'Security','/year-end-money-deadlines-2026/':'Year-end deadlines 2026','/download-bank-transactions-csv/':'Download bank CSV guide','/ai-money-coach/':'AI money coach','/about/':'About','/how-we-check/':'How we check','/privacy/':'Privacy policy','/terms/':'Terms'};
const QI_FEATURES=[['bm_quickstart','Started a budget'],['bm_log','Logged spending'],['imp_done','Imported a bank paste'],['debt_try','Tried an extra debt payment'],['mc_done','Did a monthly check-in'],
  ['mc_email','Turned on money emails',p=>p.on],['sw_setup','Set up This week'],['dq_done','Finished a daily quest'],['iv_planted','Added an investment'],['grove_tl','Fast-forwarded the grove'],
  ['hg_tab','Used the home guide'],['ai_ask','Asked the AI coach'],['wrapped_open','Opened Money Wrapped'],['challenge_send','Sent a challenge'],['cal_add','Added a calendar check-in'],['bank_signup','Joined the bank results list'],['bank_ics','Saved a bank earnings date'],['ye_ics','Saved the year-end deadlines'],
  ['paywall','Saw the paywall'],['checkout','Started checkout']];
const QI_HEARD={google:'Google search',ai:'ChatGPT or another AI',instagram:'Instagram',tiktok:'TikTok',facebook:'Facebook',friend:'A friend',campus:'Campus or a poster',other:'Somewhere else'};
function qiChannel(s){ s=String(s||'').toLowerCase();
  if(!s||s==='direct') return 'Direct or unknown';
  if(/chatgpt|openai|perplexity|claude\.ai|copilot|gemini|you\.com|phind|meta\.ai|grok/.test(s)) return 'AI assistants';
  if(/google/.test(s)) return 'Google';
  if(/bing|duckduckgo|yahoo|ecosia|brave|qwant/.test(s)) return 'Bing and other search';
  if(/facebook|^fb|instagram|^ig$|tiktok|reddit|youtube|t\.co$|twitter|x\.com|linkedin|threads|pinterest/.test(s)) return 'Social';
  if(/flyer|business_card|offline|qr/.test(s)) return 'Flyers and cards';
  if(/outreach|email|mail/.test(s)) return 'Email and outreach';
  if(/short_?link/.test(s)) return 'Short links';
  if(/organic/.test(s)) return 'Search (tagged links)';
  if(/stripe/.test(s)) return 'Back from checkout';
  return 'Other: '+s.slice(0,30);
}
async function qiFetchFb(days){
  const since=new Date(Date.now()-days*864e5).toISOString();
  const {data,error}=await sb.from('site_feedback').select('created_at,page,kind,score,msg').gte('created_at',since).order('created_at',{ascending:false}).limit(200);
  if(error) throw error; return data||[];
}
function qiRealSet(rows){
  // A real person kept the page open 5 seconds (pg_live), stayed, scrolled for a while, or tapped something.
  // Robots that render a page fire page views, the landing headline match, instant section views and auto picks, so none of those count.
  const views=/^(visit|lp_view|pg_view|js_error|leave)$|_view$/, auto=/^(lp_match|lpm_pick|hero_scroll_hint|lp_section)$/;
  const r=new Set(); rows.forEach(e=>{ const p=e.props||{};
    if(e.name==='leave'){ if((p.secs||0)>=5) r.add(e.vid); return; }
    if(e.name==='pg_read'){ if((+p.s||0)>=10) r.add(e.vid); return; }
    if(e.name==='lp_section'){ if((+p.secs||0)>=5) r.add(e.vid); return; }
    if(!views.test(e.name) && !auto.test(e.name)) r.add(e.vid); });
  return r;
}
function qiWide(rows, fb, A){
  const real=qiRealSet(rows);
  const acct=new Set(A.list.filter(v=>v.signedUp || v.ev.some(e=>e.name==='signin')).map(v=>v.vid));
  // first touch per visitor, across the app and every public page
  const first=new Map(), pageOf=n=>{ const m=n.match(/^([a-z0-9]+)_view$/); return m&&QI_PAGES[m[1]]?QI_PAGES[m[1]][0]:null; };
  rows.forEach(r=>{ if(first.has(r.vid)) return; const p=r.props||{};
    if(r.name==='visit') first.set(r.vid,{src:p.src,land:'Homepage'});
    else if(r.name==='pg_view') first.set(r.vid,{src:p.src||p.ref,land:QI_STATIC[p.p]||p.p});
    else if(/_view$/.test(r.name) && r.name!=='lp_view' && pageOf(r.name)) first.set(r.vid,{src:p.src||p.ref,land:pageOf(r.name)});
  });
  const ch=new Map(); first.forEach((f,vid)=>{ const k=qiChannel(f.src); const g=ch.get(k)||{k,vis:0,real:0,acc:0,land:{}}; g.vis++; if(real.has(vid)) g.real++; if(acct.has(vid)) g.acc++; g.land[f.land]=(g.land[f.land]||0)+1; ch.set(k,g); });
  const channels=[...ch.values()].sort((a,b)=>b.vis-a.vis).map(g=>({...g,top:Object.entries(g.land).sort((a,b)=>b[1]-a[1])[0][0]}));
  // public pages
  const ppl=(f)=>new Set(rows.filter(f).map(r=>r.vid)).size;
  const helpful=(path)=>{ const h=rows.filter(r=>r.name==='helpful'&&(r.props||{}).p===path||(path==='/tsx-heatmap/'&&r.name==='helpful'&&(r.props||{}).p==='/sp500-heatmap/'));
    return {y:h.filter(r=>(r.props||{}).v===1).length, n:h.filter(r=>(r.props||{}).v===0).length}; };
  const readOn=(path)=>ppl(r=>r.name==='pg_read'&&((r.props||{}).p===path||(path==='/tsx-heatmap/'&&(r.props||{}).p==='/sp500-heatmap/')));
  const pplReal=(f)=>new Set(rows.filter(f).map(r=>r.vid).filter(v=>real.has(v))).size;
  const pages=Object.entries(QI_PAGES).map(([k,[label,path]])=>({label, vis:ppl(r=>r.name===k+'_view'), realv:pplReal(r=>r.name===k+'_view'), used:ppl(r=>r.name.startsWith(k+'_')&&!/_view$|_cta$/.test(r.name)),
      cta:ppl(r=>r.name===k+'_cta'), read:readOn(path), h:helpful(path)}))
    .concat(Object.entries(QI_STATIC).map(([path,label])=>({label, vis:ppl(r=>r.name==='pg_view'&&(r.props||{}).p===path), realv:pplReal(r=>r.name==='pg_view'&&(r.props||{}).p===path), used:null, cta:null, read:readOn(path), h:helpful(path)})))
    .filter(p=>p.vis||p.read).sort((a,b)=>b.vis-a.vis);
  // inside the app
  const features=QI_FEATURES.map(([n,label,f])=>{ const vs=new Set(rows.filter(r=>r.name===n&&(!f||f(r.props||{}))).map(r=>r.vid)); return {label, ppl:vs.size, acc:[...vs].filter(v=>acct.has(v)).length}; }).filter(x=>x.ppl);
  // what people told us
  const heardBy=new Map(); rows.filter(r=>r.name==='heard').forEach(r=>heardBy.set(r.vid,(r.props||{}).how));
  const heard={}; heardBy.forEach(h=>{ if(h&&h!=='skip') heard[h]=(heard[h]||0)+1; });
  const pulses=rows.filter(r=>r.name==='pulse'&&(r.props||{}).s>0).map(r=>r.props.s);
  const pulseAvg=pulses.length?pulses.reduce((a,b)=>a+b,0)/pulses.length:null;
  const hy=rows.filter(r=>r.name==='helpful'&&(r.props||{}).v===1).length, hn=rows.filter(r=>r.name==='helpful'&&(r.props||{}).v===0).length;
  return {channels, pages, features, heard, pulses, pulseAvg, hy, hn, fb:fb||[], all:first.size, real:[...first.keys()].filter(v=>real.has(v)).length, realAI:[...first].filter(([v,f])=>real.has(v)&&qiChannel(f.src)==='AI assistants').length, ai:(ch.get('AI assistants')||{vis:0}).vis};
}
function qiWideHtml(W){
  const P=x=>Math.round(x*100)+'%', t=(rows,cols)=>`<table class="qi-t"><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr>${rows.join('')}</table>`;
  const none=s=>`<div class="qi-empty small">${s}</div>`;
  const chan=W.channels.length?t(W.channels.map(c=>`<tr><td>${escHtml(c.k)}</td><td>${c.vis}</td><td>${c.real}</td><td>${c.acc}</td><td>${escHtml(c.top)}</td></tr>`),['Came from','Visitors','Real people','Accounts','Landed on most']):none('No visits yet.');
  const pages=W.pages.length?t(W.pages.map(p=>`<tr><td>${escHtml(p.label)}</td><td>${p.vis}</td><td>${p.realv}</td><td>${p.used==null?'':p.used}</td><td>${p.read}</td><td>${p.cta==null?'':p.cta}</td><td>${p.h.y||p.h.n?`${p.h.y} yes, ${p.h.n} no`:''}</td></tr>`),['Page','Visitors','Real people','Used it','Read it','To the app','Helpful?'])
    :none('No visits to the free pages in this range.');
  const feat=W.features.length?t(W.features.map(f=>`<tr><td>${escHtml(f.label)}</td><td>${f.ppl}</td><td>${f.acc}</td></tr>`),['Feature','People','With an account']):none('Nobody has used these yet in this range.');
  const heard=Object.keys(W.heard).length?t(Object.entries(W.heard).sort((a,b)=>b[1]-a[1]).map(([k,c])=>`<tr><td>${escHtml(QI_HEARD[k]||k)}</td><td>${c}</td></tr>`),['How they heard','People']):none('No answers yet. Signed-in users see this question once.');
  const pulse=W.pulses.length?`<div class="qi-kpis"><div><span>Usefulness, 1 to 5</span><b>${W.pulseAvg.toFixed(1)}</b></div><div><span>Answers</span><b>${W.pulses.length}</b></div><div><span>Gave 4 or 5</span><b>${P(W.pulses.filter(s=>s>=4).length/W.pulses.length)}</b></div></div>`:none('No ratings yet. People are asked on their third day using the app.');
  const fb=W.fb.filter(f=>f.msg).slice(0,15);
  const msgs=fb.length?fb.map(f=>{ const lab=qiFbKind(f); return `<div class="qi-fb"><div class="qi-sm">${new Date(f.created_at).toLocaleDateString('en-CA',{month:'short',day:'numeric'})} · ${escHtml(lab||(f.kind==='page'?(QI_STATIC[f.page]||(Object.values(QI_PAGES).find(x=>x[1]===f.page)||[f.page])[0]):f.kind==='app'?'In the app':'Feedback button'))}${f.score!=null?` · ${f.kind==='page'?(f.score?'found it helpful':'not helpful'):`rated ${f.score}/5`}`:''}</div><p>${escHtml(f.msg)}</p></div>`; }).join(''):none('No written feedback yet.');
  return `<div class="qi-h">Where people come from (every page)</div><div class="qi-sm">First page each visitor saw, grouped by source. Real people stayed at least 5 seconds or did something (scrolled, typed, tapped). The rest are mostly link previews and bots. AI assistants means ChatGPT, Perplexity, Copilot, Gemini and similar.</div>${chan}
    <div class="qi-h">Free pages</div><div class="qi-sm">Used it: typed a number or used the tool. Read it: at least 10 seconds and most of the page scrolled, or 45 seconds.</div>${pages}
    <div class="qi-h">Inside the app</div>${feat}
    <div class="qi-h">What people told you</div><div class="qi-grid"><div>${heard}</div><div>${pulse}${W.hy||W.hn?`<div class="qi-sm" style="margin-top:0.6rem">Free pages rated helpful: ${W.hy} yes, ${W.hn} no.</div>`:''}</div></div>
    <div class="qi-sm" style="margin-top:0.8rem">Written feedback</div>${msgs}`;
}
function qiWideReport(W){
  let t=`\nReal people (5s+ or did something): ${W.real}. All visits incl. bots: ${W.all}. From AI assistants: ${W.ai}.\n\nWhere people came from:\n`;
  W.channels.forEach(c=>t+=`- ${c.k}: ${c.vis} visits, ${c.real} real people, ${c.acc} accounts, landed most on ${c.top}\n`);
  t+=`\nFree pages (visits / real people / used / read / to app / helpful):\n`; W.pages.forEach(p=>t+=`- ${p.label}: ${p.vis} / ${p.realv} / ${p.used??'-'} / ${p.read} / ${p.cta??'-'} / ${p.h.y} yes ${p.h.n} no\n`);
  t+=`\nApp features (people, with account):\n`; W.features.forEach(f=>t+=`- ${f.label}: ${f.ppl}, ${f.acc}\n`);
  t+=`\nHow they heard:\n`; Object.entries(W.heard).forEach(([k,c])=>t+=`- ${QI_HEARD[k]||k}: ${c}\n`);
  if(W.pulses.length) t+=`\nUsefulness: ${W.pulseAvg.toFixed(1)}/5 from ${W.pulses.length} answers\n`;
  const fb=W.fb.filter(f=>f.msg); if(fb.length){ t+=`\nWritten feedback:\n`; fb.slice(0,15).forEach(f=>t+=`- (${qiFbKind(f)||f.kind}${f.score!=null?', '+f.score:''}) ${f.msg.replace(/\s+/g,' ').slice(0,300)}\n`); }
  return t;
}

// Trend, search-page hand-offs and each new account, all from anonymous events. No personal data is read.
const QI_PLAN={pay:'Payment-date pages',tfsa27:'TFSA limit 2027',rrspdl:'RRSP deadline',brk27:'Tax brackets 2027',calc:'Debt calculator',home:'Down payment calculator',budget:'Budget calculator',lookup:'Bank and stock pages',hero:'Home page number box'};
function qiExtra(rows, prev, days){
  const real=qiRealSet(rows), realPrev=qiRealSet(prev);
  const day=r=>new Date(r.created_at).toLocaleDateString('en-CA',{timeZone:'America/Toronto'});
  const per=new Map(); for(let i=days-1;i>=0;i--){ per.set(new Date(Date.now()-i*864e5).toLocaleDateString('en-CA',{timeZone:'America/Toronto'}),new Set()); }
  rows.forEach(r=>{ if(real.has(r.vid)&&per.has(day(r))) per.get(day(r)).add(r.vid); });
  const trend=[...per.entries()].map(([d,s])=>({d,n:s.size}));
  const by=new Map(); rows.forEach(r=>{ let v=by.get(r.vid); if(!v){ v=[]; by.set(r.vid,v);} v.push(r); });
  // search page to app: who arrived carrying a plan, and how far they got
  const hand={}; by.forEach((ev,vid)=>{ const m=ev.find(e=>e.name==='lp_match'); if(!m) return; const k=(m.props||{}).src||'other';
    const g=hand[k]||(hand[k]={k,label:QI_PLAN[k]||k,arr:0,open:0,acct:0,imp:0}); g.arr++;
    if(ev.some(e=>e.name==='signup_open')) g.open++;
    if(ev.some(e=>e.name==='signup_done')) g.acct++;
    if(ev.some(e=>e.name==='onb_import')) g.imp++; });
  // each new account: where from, what they did, whether they came back
  const firstSrc=ev=>{ const v=ev.find(e=>e.name==='visit'||e.name==='pg_view'||/_view$/.test(e.name)&&e.name!=='lp_view'); const p=(v&&v.props)||{}; return qiChannel(p.src||p.ref); };
  const accts=[]; by.forEach((ev,vid)=>{ const su=ev.find(e=>e.name==='signup_done'); if(!su) return;
    const t0=new Date(su.created_at), pick=(ev.find(e=>e.name==='onb_pick')||{}).props;
    const days=new Set(ev.map(day)), later=[...days].filter(d=>d>day(su)).length;
    accts.push({when:t0, from:firstSrc(ev), quest:ev.some(e=>e.name==='onb_import')?'plan from a free page':pick&&pick.q?pick.q:(ev.some(e=>e.name==='onb_skip')?'skipped':'none'),
      own:ev.some(e=>e.name==='first_data'), coach:ev.some(e=>e.name==='ai_ask'), paywall:ev.some(e=>e.name==='paywall'||e.name==='paywall_view'),
      checkout:ev.some(e=>e.name==='checkout'), back:later, mins:Math.max(1,Math.round((new Date(ev[ev.length-1].created_at)-t0)/6e4)) }); });
  accts.sort((a,b)=>b.when-a.when);
  return {trend, real:real.size, realPrev:realPrev.size, hand:Object.values(hand).sort((a,b)=>b.arr-a.arr), accts, days};
}
function qiExtraHtml(X){
  const max=Math.max(1,...X.trend.map(t=>t.n)), w=100/X.trend.length;
  const bars=X.trend.map((t,i)=>`<rect x="${(i*w+w*0.12).toFixed(2)}" y="${(40-36*t.n/max).toFixed(2)}" width="${(w*0.76).toFixed(2)}" height="${Math.max(0.6,36*t.n/max).toFixed(2)}" rx="0.6" fill="${t.n?'#4ade80':'#1e2833'}"><title>${t.d}: ${t.n} real ${t.n===1?'person':'people'}</title></rect>`).join('');
  const ch=X.realPrev?Math.round((X.real-X.realPrev)/X.realPrev*100):null;
  const trend=`<div class="qi-h">Real people per day</div><div class="qi-sm">${X.real} real people in the last ${X.days} days${X.realPrev?`, ${ch>=0?'up':'down'} ${Math.abs(ch)}% from ${X.realPrev} the ${X.days} days before`:''}. Tap or hover a bar for the day.</div>
    <svg viewBox="0 0 100 42" preserveAspectRatio="none" style="width:100%;height:90px;display:block;margin:0.4rem 0 0.2rem">${bars}</svg>
    <div class="qi-sm" style="display:flex;justify-content:space-between"><span>${X.trend[0].d}</span><span>${X.trend[X.trend.length-1].d}</span></div>`;
  const t=(rows,cols,mw)=>`<div style="overflow-x:auto;max-width:100%;min-width:0;-webkit-overflow-scrolling:touch"><table class="qi-t"${mw?` style="min-width:${mw}px"`:''}><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr>${rows.join('')}</table></div>`;
  const hand=X.hand.length?t(X.hand.map(h=>`<tr><td>${escHtml(h.label)}</td><td>${h.arr}</td><td>${h.open}</td><td>${h.acct}</td><td>${h.imp}</td></tr>`),['Arrived from','People','Opened sign-up','Made an account','Brought their plan in'])
    :'<div class="qi-empty small">Nobody has arrived from a free page with a saved plan in this range yet.</div>';
  const yes=b=>b?'<span style="color:var(--green)">Yes</span>':'No';
  const acc=X.accts.length?t(X.accts.map(a=>`<tr><td>${a.when.toLocaleDateString('en-CA',{month:'short',day:'numeric'})} ${a.when.toLocaleTimeString('en-CA',{hour:'numeric',minute:'2-digit'})}</td><td>${escHtml(a.from)}</td><td>${escHtml(a.quest)}</td><td>${yes(a.own)}</td><td>${yes(a.coach)}</td><td>${a.back?`<span style="color:var(--green)">${a.back} day${a.back===1?'':'s'}</span>`:'Not yet'}</td><td>${a.checkout?'Opened checkout':a.paywall?'Saw it':''}</td></tr>`),['Signed up','Came from','Picked','Own numbers','Asked the coach','Came back','Paywall'],620)
    :'<div class="qi-empty small">No new accounts in this range.</div>';
  return `${trend}<div class="qi-h">New accounts, one row each</div><div class="qi-sm">From anonymous events only: no names, emails or amounts. Came back counts later days with any visit. A note from you in the first day helps most.</div>${acc}
    <div class="qi-h">Free pages that hand people to the app</div><div class="qi-sm">People who tapped a button on a free page and arrived with their plan saved, and how far they got.</div>${hand}`;
}
function qiExtraReport(X){
  let t=`\nReal people: ${X.real} in ${X.days} days (previous ${X.days} days: ${X.realPrev})\nPer day: ${X.trend.map(d=>d.n).join(' ')}\n\nNew accounts:\n`;
  X.accts.forEach(a=>t+=`- ${a.when.toISOString().slice(0,16)} from ${a.from}, picked ${a.quest}, own numbers ${a.own?'yes':'no'}, coach ${a.coach?'yes':'no'}, came back ${a.back} days, paywall ${a.checkout?'checkout':a.paywall?'seen':'no'}\n`);
  t+=`\nFree page hand-offs (arrived / opened sign-up / account / imported):\n`; X.hand.forEach(h=>t+=`- ${h.label}: ${h.arr} / ${h.open} / ${h.acct} / ${h.imp}\n`);
  return t;
}
function qiEnsure(){
  if($q('qi-overlay')) return;
  const el=document.createElement('div'); el.id='qi-overlay'; el.className='qi-overlay';
  el.innerHTML=`<div class="qi-sheet">
    <div class="qi-head"><div><div class="qi-title">Site insights</div><div class="qi-sub">Who visits, where they drop off, and what to fix. Only you can see this. Your own visits are never counted.</div></div>
      <button class="qi-x" onclick="qiClose()" aria-label="Close">×</button></div>
    <div class="qi-tools"><div class="qi-range" id="qi-range">${[7,30,90].map(d=>`<button data-d="${d}" onclick="qiLoad(${d})">${d} days</button>`).join('')}</div>
      <button class="qi-copy" onclick="qiCopy()" id="qi-copy">Copy report</button></div>
    <div id="qi-body" class="qi-body">Loading…</div></div>`;
  document.body.appendChild(el);
}
function $q(id){ return document.getElementById(id); }
function qiOpen(){ qiEnsure(); $q('qi-overlay').classList.add('open'); qiLoad(QI.days); }
function qiClose(){ $q('qi-overlay')?.classList.remove('open'); }
async function qiLoad(days){
  QI.days=days; document.querySelectorAll('#qi-range button').forEach(b=>b.classList.toggle('on', +b.dataset.d===days));
  const body=$q('qi-body'); body.innerHTML='<div class="qi-empty">Loading…</div>';
  try{ const both=await qiFetch(days*2), cut=new Date(Date.now()-days*864e5).toISOString(); QI.prev=both.filter(r=>r.created_at<cut); QI.rows=both.filter(r=>r.created_at>=cut); QI.fb=await qiFetchFb(days).catch(()=>[]); QI.list=await sb.from('email_list').select('list,created_at,unsubscribed_at').then(r=>r.data||[],()=>[]); }catch(e){ body.innerHTML=`<div class="qi-empty">Couldn't load events: ${escHtml(e.message||String(e))}. Make sure you ran analytics_setup.sql in Supabase and you're signed in with the owner account.</div>`; return; }
  if(!QI.rows.length && !(QI.fb||[]).length){ body.innerHTML='<div class="qi-empty">No visits recorded yet in this range. Tracking starts once the update is live, so check back after some traffic comes in.</div>'; QI.A=null; return; }
  QI.paying=null; try{ const r=await sb.rpc('qi_revenue'); if(!r.error) QI.paying=r.data; }catch(e){}
  const A=QI.A=qiAnalyse(QI.rows); const W=QI.W=qiWide(QI.rows,QI.fb,A); const X=QI.X=qiExtra(QI.rows,QI.prev||[],days);
  const P=x=>Math.round(x*100)+'%';
  const top=A.steps[0].count;
  const small = top<30 ? `<div class="qi-note">Only ${top} visitor${top===1?'':'s'} so far, so treat these numbers as early hints. They get reliable after about 100.</div>` : '';
  const fixes = A.F.length ? A.F.map((f,i)=>`<div class="qi-fix ${i===0?'top':''}"><div class="qi-fix-n">${i+1}</div><div><b>${f.title}</b><p>${f.why}</p><p class="qi-do"><span>What to do:</span> ${f.fix}</p></div></div>`).join('')
    : '<div class="qi-empty small">Nothing stands out yet. Either things look fine or there isn\'t enough traffic to tell.</div>';
  const maxC=Math.max(1,top);
  const funnel=A.steps.map((s,i)=>`<div class="qi-step ${A.worst&&A.worst.i===i?'bad':''}">
      <div class="qi-step-top"><span>${s.label}</span><b>${s.count}</b></div>
      <div class="qi-step-bar"><i style="width:${Math.max(2,s.count/maxC*100)}%"></i></div>
      ${i?`<div class="qi-step-sub">${P(s.ofPrev)} of the step before${A.worst&&A.worst.i===i?' · biggest drop':''}</div>`:''}</div>`).join('');
  const table=(rows,cols)=>`<table class="qi-t"><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr>${rows.join('')}</table>`;
  const src=table(A.sources.slice(0,8).map(s=>`<tr><td>${escHtml(s.k)}</td><td>${s.vis}</td><td>${P(s.tap/s.vis)}</td><td>${s.su}</td></tr>`),['Came from','Visitors','Tapped','Accounts']);
  const dev=table(A.devices.map(s=>`<tr><td>${escHtml(s.k)}</td><td>${s.vis}</td><td>${P(s.tap/s.vis)}</td><td>${s.su}</td></tr>`),['Device','Visitors','Tapped','Accounts']);
  const order=['hero','features','grove','tips','how','pricing','faq'], names={hero:'Top of page',features:'Features',grove:'Money grove',tips:'Calculators',how:'How it works',pricing:'Pricing',faq:'FAQ'};
  const stopTot=Object.values(A.stopAt).reduce((a,b)=>a+b,0)||1;
  const stop=order.filter(k=>A.stopAt[k]).map(k=>`<div class="qi-mini"><span>${names[k]}</span><div class="qi-step-bar"><i style="width:${A.stopAt[k]/stopTot*100}%"></i></div><b>${A.stopAt[k]}</b></div>`).join('') || '<div class="qi-empty small">No data yet.</div>';
  const ctas=Object.entries(A.ctaAt).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,c])=>`<tr><td>${escHtml(k)}</td><td>${c}</td></tr>`);
  const errs=A.errors.slice(0,5).map(e=>`<tr><td>${escHtml(e.m)}</td><td>${e.people}</td></tr>`);
  body.innerHTML=`${small}
    <div class="qi-kpis"><div><span>Real people</span><b>${W.real}</b></div><div><span>All visits, bots included</span><b>${W.all}</b></div><div><span>From AI tools</span><b>${W.ai}</b></div><div><span>Email list</span><b>${(QI.list||[]).filter(x=>!x.unsubscribed_at).length}</b></div><div><span>Homepage visitors</span><b>${top}</b></div><div><span>New accounts</span><b>${A.steps[4].count}</b></div><div><span>Visitor to account</span><b>${top?P(A.steps[4].count/top):'0%'}</b></div><div><span>Typical bounce</span><b>${A.bounceSecs!=null?A.bounceSecs+'s':'n/a'}</b></div></div>
    ${qiExtraHtml(X)}
    <div class="qi-h">What's driving people away</div>${fixes}
    <div class="qi-h">The funnel</div><div class="qi-funnel">${funnel}</div>
    ${qiRevHtml(A, QI.paying)}
    ${qiWideHtml(W)}
    <div class="qi-grid"><div><div class="qi-h">Where people stopped scrolling</div><div class="qi-sm">People who left without tapping anything, by the furthest section they reached.</div>${stop}</div>
      <div><div class="qi-h">Buttons tapped</div>${ctas.length?table(ctas,['Button · where','Taps']):'<div class="qi-empty small">None yet.</div>'}</div></div>
    <div class="qi-grid"><div><div class="qi-h">Traffic sources</div>${src}</div><div><div class="qi-h">Phone vs computer</div>${dev}</div></div>
    ${errs.length?`<div class="qi-h">Errors visitors hit</div>${table(errs,['Error','People'])}`:''}
    ${A.signupErrors.length?`<div class="qi-h">Messages shown on the sign-up form</div>${table(A.signupErrors.slice(0,5).map(([m,c])=>`<tr><td>${escHtml(m)}</td><td>${c}</td></tr>`),['Message','Times'])}`:''}`;
}
function qiRevHtml(A,paying){
  const steps=[...A.rev, {label:'Paying now (all time, from Stripe)', count:(paying&&paying.paying!=null)?paying.paying:null}];
  const maxC=Math.max(1,steps[0].count); let prev=null;
  const rows=steps.map((s,i)=>{ const c=s.count; const sub=(i&&prev)? `<div class="qi-step-sub">${c==null?'':Math.round((c/prev)*100)+'% of the step before'}</div>`:''; if(c!=null) prev=c||prev;
    return `<div class="qi-step"><div class="qi-step-top"><span>${s.label}</span><b>${c==null?'n/a':c}</b></div><div class="qi-step-bar"><i style="width:${c==null?0:Math.max(2,c/maxC*100)}%"></i></div>${i&&c!=null&&steps[i-1].count?`<div class="qi-step-sub">${Math.round(c/steps[i-1].count*100)}% of the step before</div>`:''}</div>`; }).join('');
  return `<div class="qi-h">Revenue path</div><div class="qi-sm">Every account gets free trials: 14 days of Investments and the Housing extras from sign-up (the road home is free), 35 days of Debt Pro and the coach from the first logged payment or check-in. This shows where people drop between visiting and paying. Steps are counted in this date range; paying counts all time. Your team is never counted.</div><div class="qi-funnel">${rows}</div>`;
}
function qiReport(){
  const A=QI.A; if(!A) return 'No data yet.';
  const P=x=>Math.round(x*100)+'%';
  let t=`Qualisight site report, last ${QI.days} days (${new Date().toLocaleDateString('en-CA')})\n\nFunnel:\n`;
  A.steps.forEach((s,i)=>{ t+=`- ${s.label}: ${s.count}${i?` (${P(s.ofPrev)} of previous)`:''}\n`; });
  t+=`\nTypical bounce: ${A.bounceSecs!=null?A.bounceSecs+'s':'n/a'}\n\nSources:\n`; A.sources.slice(0,8).forEach(s=>t+=`- ${s.k}: ${s.vis} visitors, ${P(s.tap/s.vis)} tapped, ${s.su} accounts\n`);
  t+=`\nDevices:\n`; A.devices.forEach(s=>t+=`- ${s.k}: ${s.vis} visitors, ${P(s.tap/s.vis)} tapped, ${s.su} accounts\n`);
  t+=`\nStopped scrolling at:\n`; Object.entries(A.stopAt).forEach(([k,c])=>t+=`- ${k}: ${c}\n`);
  t+=`\nButtons tapped:\n`; Object.entries(A.ctaAt).forEach(([k,c])=>t+=`- ${k}: ${c}\n`);
  t+=`\nApp pages opened:\n`; Object.entries(A.pages).sort((a,b)=>b[1]-a[1]).slice(0,12).forEach(([k,c])=>t+=`- ${k}: ${c}\n`);
  if(A.errors.length){ t+=`\nErrors:\n`; A.errors.slice(0,8).forEach(e=>t+=`- ${e.m} (${e.people} people)\n`); }
  if(A.signupErrors.length){ t+=`\nSign-up form messages:\n`; A.signupErrors.slice(0,5).forEach(([m,c])=>t+=`- ${m} (${c})\n`); }
  if(QI.X) t+=qiExtraReport(QI.X);
  if(QI.W) t+=qiWideReport(QI.W);
  if(QI.list) t+=`\nEmail list (bank earnings recap): ${QI.list.filter(x=>!x.unsubscribed_at).length} subscribed, ${QI.list.filter(x=>x.unsubscribed_at).length} unsubscribed\n`;
  t+=`\nProblems found:\n`; A.F.forEach((f,i)=>t+=`${i+1}. ${f.title}. ${f.why}\n`);
  return t;
}
async function qiCopy(){ const b=$q('qi-copy'); try{ await navigator.clipboard.writeText(qiReport()); b.textContent='Copied, paste it to Claude'; }catch(e){ b.textContent='Copy failed'; } setTimeout(()=>b.textContent='Copy report',2500); }
