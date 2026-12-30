// Qualisight core.js (Dec 19, 2026): the small part of the app the landing page needs before js/app.js arrives.
// A signed-out visitor on the home page gets this file, js/landing.js and js/events.js first, so the hero works at once.
// js/app.js (with Supabase and js/hunt.js) loads on the first tap that needs it, or when the browser is idle after load.
// Signed-in and returning visitors, deep links and offline loads still get every file at once, in the old order
// (index.html decides which; see QS_EAGER in its head). Everything below the loader is moved from js/app.js unchanged.
// Load order is core.js, then the rest. Keep this file small: only what the first screen needs.

// ══════════════════════════════════════════
// MOVED FROM js/app.js, unchanged and in the same order: state, the Supabase address, the try-it and payday math,
// the tool-page hand-offs (lpMatchCalc), the debt storm engine (pitSim, pitData, pitDraw) and the money formatters.
// ══════════════════════════════════════════

const EMPTY_STATE = {
  income:   [],
  budgets: [
    {cat:'Rent/Mortgage',    goal:0},
    {cat:'Food & Groceries', goal:0},
    {cat:'Utilities',        goal:0},
    {cat:'Transportation',   goal:0},
    {cat:'Entertainment',    goal:0},
    {cat:'Shopping',         goal:0},
    {cat:'Insurance',        goal:0},
    {cat:'Debt Payment',     goal:0},
    {cat:'Other',            goal:0},
  ],
  expenses:    [],
  yearly:      [],
  debts:       [],
  portfolio:   [],
  allocations: [], // legacy, kept for backward compat
  accounts: [],    // new account-block allocator
  trades: [],
  rental: null,
  activeMonth: null,   // "YYYY-MM", used to detect month rollover
  onboardingDone: false,
  walkthroughStep: null,
  trial_start: null,
  premium: false,
  seenCCHint: false,
  // Engagement: streak + journey
  streakCount: 0,
  longestStreak: 0,
  lastActivityDate: null,
  journeyStage: 0,
  celebratedStages: [],
  celebratedStreaks: [],
  debtStrategy: 'snowball',
};

let state = JSON.parse(JSON.stringify(EMPTY_STATE));

const SUPABASE_URL  = 'https://bsjyqecneeptlfrsyesf.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJzanlxZWNuZWVwdGxmcnN5ZXNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1MDAwOTgsImV4cCI6MjA5MjA3NjA5OH0.Vth0k_1aQvfTCP6H9UaDXJvGMqZlIAexB7WPh4CIKNM';

let currentUser = null; // {id, name, email, isDemo}

// Typical rates used only until the person types their own. Student loan: 3% is our assumption for a mixed OSAP loan. The federal part
// charges 0% (Canada.ca, in force since April 1, 2023) and the Ontario part charges prime plus 1% (ontario.ca "Pay back OSAP"; prime was
// 4.95% on Dec 29, 2026, so 5.95%). It was 6.5% here until Dec 29, 2026, which was higher than any current government student loan rate.
const OB_DEBT_TYPES=[['credit_card','Credit card',20.99],['loc','Line of credit',9.5],['student_loan','Student loan',3],['car_loan','Car loan',7.9]];

// A typical payment when the person has not told us theirs. Cards: 3% of the balance. Lines of credit: 2%. Loans are paid on a schedule:
// a student loan over 114 months (the standard 9.5 years for a Canada Student Loan, checked Dec 29, 2026) and a car loan over 60 months (our assumption).
function qsTypicalPay(bal,rate,type){ const a=+bal||0, r=(+rate||0)/1200, interest=a*r;
  const amort=n=>r>0?a*r/(1-Math.pow(1+r,-n)):a/n;
  let p=type==='student_loan'?Math.round(amort(114)):type==='car_loan'?Math.round(amort(60)):type==='loc'?Math.round(a*0.02):Math.round(a*0.03);
  p=Math.max(25,p); if(p<=interest+1) p=Math.ceil(interest)+Math.max(25,Math.round(a*0.01)); return p; }
function obMoney(n){ return '$'+Math.round(n).toLocaleString('en-CA'); }
function obMonthOut(m){ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+Math.max(0,Math.round(m))); return d.toLocaleDateString('en-CA',{month:'long',year:'numeric'}); }

// A plan built on the public calculator page waits in this browser until sign-up.
function obCalcPlan(){
  try{ const p=JSON.parse(localStorage.getItem('qs_calc_plan')||'null');
    if(!p || !Array.isArray(p.debts) || Date.now()-(p.at||0) > 30*864e5) return null;
    const d=p.debts.filter(x=>x && +x.b>0 && +x.m>0).slice(0,8); return d.length ? {debts:d, method:p.method==='ava'?'avalanche':'snowball', extra:dtCleanExtra(+p.extra||0), ex:p.ex===true, src:String(p.src||'').replace(/[^a-z_]/gi,'').slice(0,12), est:p.est===true, at:+p.at||0, hk:p.hk===1 && p.src==='hero',   // hk: saved with the debt hook's Save button
      // how many of the debts the visitor typed themselves: a single-debt box (home page, card page, comparison page) is theirs; on the calculator only rows they changed (e:1)
      typed:/^(hero|card|compare)$/.test(String(p.src||''))?d.length:d.filter(x=>x.e===1||x.e===true).length} : null;
  }catch(e){ return null; }
}
function obHomePlan(){
  try{ const p=JSON.parse(localStorage.getItem('qs_home_plan')||'null');
    if(!p || !(+p.price>=50000) || Date.now()-(p.at||0) > 30*864e5) return null;
    return {price:Math.round(+p.price), saved:Math.max(0,Math.round(+p.saved||0)), monthly:Math.max(0,Math.round(+p.monthly||0)), at:+p.at||0};
  }catch(e){ return null; }
}
// A plan started on a date page (TFSA 2027, RRSP deadline, tax brackets) waits in this browser until sign-up.
// Benefit payment dates from the Government of Canada calendar (checked Nov 30, 2026), for plans from the payment-date pages
const PAY_BEN={"gst": ["GST payment", ["2027-01-05", "2027-04-05", "2027-07-05", "2027-10-05"]], "ccb": ["Canada child benefit", ["2026-12-11", "2027-01-20", "2027-02-19", "2027-03-19", "2027-04-20", "2027-05-20", "2027-06-18", "2027-07-20", "2027-08-20", "2027-09-20", "2027-10-20", "2027-11-19", "2027-12-13"]], "otb": ["Ontario Trillium Benefit", ["2026-12-10", "2027-01-08", "2027-02-10", "2027-03-10", "2027-04-09", "2027-05-10", "2027-06-10", "2027-07-09", "2027-08-10", "2027-09-10", "2027-10-08", "2027-11-10", "2027-12-10"]], "acwb": ["Canada workers benefit advance", ["2027-01-12", "2027-07-12", "2027-10-12"]], "cdb": ["Canada Disability Benefit", ["2026-12-17", "2027-01-21", "2027-02-18", "2027-03-18", "2027-04-15", "2027-05-20", "2027-06-17", "2027-07-15", "2027-08-19", "2027-09-16", "2027-10-21", "2027-11-18", "2027-12-16"]], "cpp": ["CPP and OAS payment", ["2026-12-22", "2027-01-27", "2027-02-24", "2027-03-25", "2027-04-28", "2027-05-27", "2027-06-28", "2027-07-28", "2027-08-27", "2027-09-27", "2027-10-27", "2027-11-26", "2027-12-22"]]};
function payNext(ben){ const t=new Date(); t.setHours(0,0,0,0); const d=(PAY_BEN[ben]||[null,[]])[1].find(x=>new Date(x+'T00:00:00')>=t); return d||null; }
function payDay(d){ return new Date(d+'T12:00:00').toLocaleDateString('en-CA',{weekday:'long',month:'long',day:'numeric'}); }
function obPagePlan(){
  try{ const p=JSON.parse(localStorage.getItem('qs_page_plan')||'null');
    if(p && p.src==='pay'){ if(!PAY_BEN[p.ben] || Date.now()-(p.at||0) > 30*864e5) return null; const d=payNext(p.ben); if(!d) return null;
      const amt=Math.max(0,Math.min(100000,Math.round(+p.amt||0))), bills=Math.max(0,Math.min(100000,Math.round(+p.bills||0)));
      return {src:'pay',ben:p.ben,name:PAY_BEN[p.ben][0],date:d,room:0,saved:0,amt,bills,left:amt-bills}; }
    if(!p || !/^(tfsa27|rrspdl|brk27)$/.test(p.src) || Date.now()-(p.at||0) > 30*864e5) return null;
    return {src:p.src, room:Math.max(0,Math.min(500000,Math.round(+p.room||0))), saved:Math.max(0,Math.min(100000,Math.round(+p.saved||0)))};
  }catch(e){ return null; }
}

// A budget made on /budget-calculator/, /biweekly-budget-calculator-canada/, /how-much-rent-can-i-afford-canada/ or
// /budget-irregular-income-canada/ waits in this browser (qs_budget_plan) until sign-up.
// v1: {income, at}. v2: {v:2, at, edited, src, income (monthly), freq ('w'|'2w'|'sm'|'m'|'irregular'), perPay, next (YYYY-MM-DD), lines:[{name, amt, group:'needs'|'wants'|'savings'}], left, saveRate}
const OB_CHQ_K={w:52/12,'2w':26/12,sm:2,m:1};
function obBudgetDrop(){ try{ localStorage.removeItem('qs_budget_plan'); }catch(e){} }
function obBudgetPlan(){
  let raw=null; try{ raw=localStorage.getItem('qs_budget_plan'); }catch(e){ return null; }
  if(!raw) return null;
  try{ const p=JSON.parse(raw);
    if(!p || typeof p!=='object' || !(+p.income>=100) || +p.income>200000 || !(+p.at>0) || Date.now()-(+p.at) > 30*864e5){ obBudgetDrop(); return null; }   // expired or not a plan: clear it
    const income=Math.round(+p.income);
    if(+p.v!==2) return {v:1, income, lines:[], edited:true, at:+p.at||0};
    const G=['needs','wants','savings'];
    const lines=(Array.isArray(p.lines)?p.lines:[]).slice(0,40).map(l=>({name:String((l&&l.name)||'').replace(/\s+/g,' ').trim().slice(0,40)||'Other', amt:Math.round(Math.min(1e6,Math.max(0,+(l&&l.amt)||0))*100)/100, group:G.includes(l&&l.group)?l.group:'needs'})).filter(l=>l.amt>0);
    const spent=lines.reduce((t,l)=>t+l.amt,0), saved=lines.filter(l=>l.group==='savings').reduce((t,l)=>t+l.amt,0);
    const freq=['w','2w','sm','m','irregular'].includes(p.freq)?p.freq:null;
    const next=/^\d{4}-\d{2}-\d{2}$/.test(String(p.next||''))?String(p.next):null;
    const src=String(p.src||'').replace(/[^a-z0-9_]/gi,'').slice(0,30), perPay=Math.max(0,Math.round(+p.perPay||0));
    // the home page's try-it box: one cheque, the bills before payday and the buffer it kept back (src lp_try)
    const chq=(src==='lp_try' && perPay>0 && perPay<=1e6 && pdKindOf(freq) && next) ? {per:perPay, bills:Math.max(0,Math.min(1e6,Math.round(+p.bills||0))), billsPer:p.billsPer==='month'?'month':'pay'} : null;
    // the box's bills are per cheque: bills that come every payday count once for each cheque in a month (weekly 52/12, every 2 weeks 26/12, twice a month 2)
    if(chq && chq.billsPer==='pay' && OB_CHQ_K[freq]>1){ const K=OB_CHQ_K[freq]; lines.forEach(l=>{ l.amt=Math.round(l.amt*K*100)/100; }); chq.k=K; }
    const spent2=lines.reduce((t,l)=>t+l.amt,0);
    return {v:2, income, lines, freq, next, perPay, left:Math.round(income-spent2), saveRate:income>0?Math.round(saved/income*100):0, saved:Math.round(saved), extra:Math.max(0,Math.min(6,Math.round(+p.extra||0))), edited:!!p.edited, src, chq, at:+p.at||0};
  }catch(e){ obBudgetDrop(); return null; }
}

// ── Safe to spend until payday, from one cheque (the home page's try-it box and the first pay period after it is saved) ──
// left = pay minus bills before payday; a buffer of 10% of that is kept back; the rest is spread over the days until pay lands.
function qsTryCalc(per, bills, days){
  per=Math.max(0,Math.round(+per||0)); bills=Math.max(0,Math.round(+bills||0));
  const left=per-bills, buf=left>0?Math.round(left*0.1):0, spend=Math.max(0,left-buf), d=Math.max(0,Math.round(+days||0));
  return {per, bills, left, buf, spend, days:d, daily:d>=1?Math.floor(spend/d):0};
}
// The day pay lands for a payday: a statutory holiday or weekend moves it to the business day before. Unlike pdLand this
// never falls back to the payday itself, so a Sunday payday whose pay landed on Friday counts as passed.
function qsLandRaw(d){ const x=new Date(d.getFullYear(),d.getMonth(),d.getDate(),12);
  for(let i=0;i<7 && (qsStatHoliday(x)||x.getDay()===0||x.getDay()===6);i++) x.setDate(x.getDate()-1); return x; }
// The longest one pay period can be, in days
const QS_PERIOD={w:7,'2w':14,sm:16,sm1:16,m:31};
// From how often and one payday: the real payday that ends this pay period, the day that pay likely lands, and the days until then.
// No date: next Friday (or the month end), and a holiday payday lands the business day before. A date more than one pay period
// away rolls back to the next payday on the same schedule (far). A payday whose pay lands today, or already landed, starts a new
// period, so the count runs to the payday after (rolled; first and firstLand are the payday it skipped).
function qsTryNext(f, iso){
  const k=pdKindOf(f); if(!k) return null;
  const t=frToday(); let d=null, md=0, far=false;
  if(k==='sm') d=frNextSemi();
  else { const s=/^\d{4}-\d{2}-\d{2}$/.test(String(iso||''))?new Date(iso+'T12:00:00'):null;
    if(!s || isNaN(s)){ d=new Date((k==='m'?pdMonthEnd():payNextFriday())+'T12:00:00'); if(k==='m') md=31; }
    else { md=k==='m'?pdMdayFor(s):0; d=pdAdvance(s,k,md,t,false);
      if(d && !isNaN(d) && frDaysTo(d)>QS_PERIOD[k]){ far=true;
        if(k==='m') d=pdAdvance(new Date(t.getFullYear()-1,0,1,12),'m',md,t,false);
        else { const st=k==='w'?7:14, n=Math.ceil(Math.round((d-t)/864e5)/st); d=pdAdvance(new Date(d.getFullYear(),d.getMonth(),d.getDate()-n*st,12),k,0,t,false); } } } }
  if(!d || isNaN(d)) return null;
  const first=d, firstLand=qsLandRaw(d);
  for(let i=0;i<4 && d && frDaysTo(qsLandRaw(d))<1;i++) d=pdAdvance(d,k,md,d,true);
  if(!d || isNaN(d)) return null;
  const land=qsLandRaw(d); return {real:d, land, days:frDaysTo(land), md, far, rolled:frIso(first)!==frIso(d), first, firstLand};
}
// The payday box's words for typed numbers: one place, used by lpTryUpdate (js/landing.js) and, for a saved plan, by the first-screen script in index.html.
const LPT_K={w:52/12,'2w':26/12,sm:2,m:1};
const LPT_FN={w:'every week','2w':'every 2 weeks',sm:'twice a month',m:'once a month'};
function qsTrySum(f, iso){ try{ const N=qsTryNext(f, f==='sm'?'':iso); return N?`${LPT_FN[f].replace(/^./,c=>c.toUpperCase())}. Next pay ${qsShortDay(N.land)}.`:''; }catch(e){ return ''; } }
function qsTryResult(f, iso, pay, bills, ownBtn){
  const N=qsTryNext(f, iso); if(!N || !LPT_K[f]) return null;
  const T=qsTryCalc(pay, bills, N.days), tag='<span class="lpt-tag mine">Your numbers</span>', day=`<span class="lpt-nw">${escHtml(qsShortDay(N.land))}</span>`;
  if(pay*LPT_K[f]>200000) return {N, T, over:true, html:tag+'<strong class="lpt-big">Check the amount</strong><span class="lpt-why">That is more than most people take home in a year. Type the take-home pay for one cheque, like 1,600.</span>'};
  let notes='';
  try{ const typed=f!=='sm' && /^\d{4}-\d{2}-\d{2}$/.test(String(iso||'')) ? new Date(iso+'T12:00:00') : null;
    const nm=`<span class="lpt-nw">${escHtml(qsShortDay(N.real))}</span>`;
    if(N.far) notes+=`<small class="lpt-note">That date is more than one pay period away, so this uses your next payday, ${nm}.</small>`;
    else if(typed && frDaysTo(typed)<0) notes+=`<small class="lpt-note">That payday has passed, so this runs to the next one, ${nm}.</small>`;
    else if(N.rolled) notes+=`<small class="lpt-note">${frDaysTo(N.firstLand)===0?'Your pay lands today':`Your pay for ${escHtml(qsShortDay(N.first))} likely landed ${escHtml(qsShortDay(N.firstLand))}`}, so this runs to the payday after.</small>`;
    const h=pdHolNote(N.real); if(h) notes+=`<small class="lpt-note">${escHtml(h)}</small>`; }catch(e){}
  const head = T.spend>0
    ? (T.daily>=1?`About <b>${obMoney(T.daily)}</b> a day until ${day}`:`Less than <b>$1</b> a day until ${day}`)
    : (T.bills>T.per?`Your bills are <b>${obMoney(T.bills-T.per)}</b> more than this cheque`:'Your bills use up this cheque');
  const why = T.spend>0
    ? `That is ${obMoney(T.spend)} ${T.days===1?'for today':`for the next ${T.days} days`}, after ${obMoney(T.bills)} of bills${T.buf>0?` and a ${obMoney(T.buf)} buffer kept back`:''}.`
    : `Nothing is left to spend until ${day}. A plan shows where the money goes.`;
  // first in the hero, or a saved plan: the hero's green button saves it. Lower on the page (debt visitors): the box has its own button.
  return {N, T, over:false, html:`${tag}<strong class="lpt-big">${head}</strong><span class="lpt-why">${why}</span>${T.spend>0?'<span class="lpt-carry">Anything you do not spend carries forward.</span>':''}${notes}`
    + (ownBtn?`<button type="button" class="lpt-save" onclick="lpTrySave()">Save my payday plan free</button><span class="lpt-safe">Free. No card. No bank login.</span>`:'')};
}
function qsShortDay(d){ try{ return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]+', '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]+' '+d.getDate(); }catch(e){ return ''; } }
// A try-it plan from the home page, when it is the newest plan waiting in this browser
function obTryPlan(){
  try{ const bp=obBudgetPlan(); if(!bp || !bp.chq) return null;
    const atOf=k=>{ try{ return +((JSON.parse(localStorage.getItem(k)||'null')||{}).at)||0; }catch(e){ return 0; } };
    return ['qs_page_plan','qs_renew_plan','qs_calc_plan','qs_home_plan'].every(k=>atOf(k)<=bp.at) ? bp : null; }catch(e){ return null; }
}
// ── Numbers carry to sign-up as people type (friction round, Dec 2026) ──
// A plan is written to this browser while the visitor types, not only on a Save tap, so every way into sign-up finds it.
// Nothing is written in the demo, in a landing preview, or for someone who is signed in. Plans still expire after 30 days,
// and the app only ever offers them: nothing is added to an account without a tap.
function qsCarryOk(){ try{ return !window._lpSandbox && !window._qsHeld && !(typeof currentUser!=='undefined' && currentUser); }catch(e){ return false; } }
// The rule for one debt typed in the hero box (or the credit card page) after a plan from the debt calculator:
// a plan in which the visitor changed two or more debts themselves (rows marked e:1), in the last 30 days, is never replaced
// by a single number typed later. It is the richer plan and cannot be rebuilt from one box. Any other waiting plan (one typed
// debt beside the page's examples, a page's example, an expired plan, an earlier hero number) is replaced, so the newest single debt wins.
function qsCalcKeep(){
  try{ const p=JSON.parse(localStorage.getItem('qs_calc_plan')||'null');
    return !!(p && p.src!=='hero' && p.src!=='card' && p.ex!==true && Array.isArray(p.debts) && Date.now()-(p.at||0)<=30*864e5 && p.debts.filter(x=>x && +x.b>0 && +x.m>0 && (x.e===1||x.e===true)).length>=2);
  }catch(e){ return false; }
}
// The same idea for budgets: the payday box never overwrites or removes a budget the visitor made on a calculator page
// (their own numbers, in the last 30 days). It has more in it than two boxes can rebuild. A tap on the box's Save button still does.
function qsBudgetKeep(){
  try{ const p=JSON.parse(localStorage.getItem('qs_budget_plan')||'null');
    return !!(p && p.src!=='lp_try' && p.edited===true && +p.income>=100 && +p.at>0 && Date.now()-(+p.at)<=30*864e5);
  }catch(e){ return false; }
}
// Another plan waiting beside the payday box (a debt, home, renewal or date-page plan): the landing page then has one save button for both
function qsOtherPlan(){ try{ return !!(obCalcPlan()||obHomePlan()||obPagePlan()||obRenewPlan()); }catch(e){ return false; } }
function obTryNums(bp){ try{ const N=qsTryNext(bp.freq, bp.next); if(!N) return null; return Object.assign(qsTryCalc(bp.chq.per, bp.chq.bills, N.days), {land:N.land}); }catch(e){ return null; } }

// One line for the first screen and the landing page: the same numbers the page showed.
function obBudgetLine(bp){ if(!bp || bp.v!==2 || !bp.lines.length) return '';
  const per=bp.src==='biweekly'?'in a normal month':'each month';
  return bp.left>=0 ? `You have ${obMoney(bp.left)} left ${per}${bp.saveRate>0?`, saving ${bp.saveRate}%`:''}` : `Your plan is ${obMoney(-bp.left)} more than your pay ${per}`; }
// Plans the person did not change on the page are the page's example, and are named that way
function obBudgetEx(bp){ return !!bp && !bp.edited; }
// A renewal worked out on /mortgage-renewal-calculator/ waits in this browser until sign-up, then fills the Housing Renew tab.
function obRenewPlan(){
  try{ const p=JSON.parse(localStorage.getItem('qs_renew_plan')||'null');
    if(!p || Date.now()-(p.at||0) > 30*864e5) return null;
    const bal=+p.bal, rate=+p.rate, years=+p.years, months=Math.round(+p.months||0), newRate=+p.newrate;
    if(!(bal>=1000&&bal<=5e6&&rate>0&&rate<=25&&years>=1&&years<=40&&months>=0&&months<=60&&newRate>0&&newRate<=25)) return null;
    return {bal:Math.round(bal), rate, years, months, newRate};
  }catch(e){ return null; }
}

// Message match: someone arriving from the calculator sees their plan named in the first screen.
// A visitor with a budget, home, renewal or date-page plan waiting gets this file before the first paint (QS_CORE_EARLY in index.html),
// and the first-screen script there runs lpMatchCalc as the headline and the button are parsed, so nothing changes once the page shows.
function lpMatchLog(p){ if(window._qsMatchLogged) return; window._qsMatchLogged=true; try{ QA.log('lp_match',p); }catch(e){} }
function lpMatchCalc(){
  // a link like /?lookup=RY.TO from a tool page: name the company and open it in the demo, no sign-up
  try{ const lk=sessionStorage.getItem('qs_lookup');
    if(lk){ const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary');
      let setN=0; try{ setN=(sessionStorage.getItem('qs_lookup_set')||'').split(',').filter(Boolean).length; }catch(e){}
      if(h&&sub&&setN>1){ h.innerHTML=`The Big Six banks: charts, earnings <span class="grad">and news.</span>`;
        sub.textContent='Open all six in the free demo, no sign-up. Tap between RBC, TD, Scotiabank, BMO, CIBC and National Bank. Make a free account later to save the ones you own.';
        if(btn){ btn.textContent='Open all six now'; btn.onclick=e=>{ e.preventDefault(); try{ QA.log('cta',{where:'lookup_set'}); }catch(_){} lpTryDemo(); }; }
        lpMatchLog({src:'lookup_set',n:setN});
        return; }
      if(h&&sub){ h.innerHTML=`${escHtml(lk)}: chart, earnings <span class="grad">and news.</span>`;
        sub.textContent='Open it now in the free demo, no sign-up. Make a free account later to save it to your holdings.';
        if(btn){ btn.textContent=`Open ${lk} now`; btn.onclick=e=>{ e.preventDefault(); try{ QA.log('cta',{where:'lookup'}); }catch(_){} lpTryDemo(); }; }
        lpMatchLog({src:'lookup'});
        return; } } }catch(e){}
  // A visit from the No-Spend page keeps its own campaign headline
  try{ if(/(^|_)nospend(_|$)/.test((new URLSearchParams(location.search).get('utm_campaign')||sessionStorage.getItem('qs_camp')||'').toLowerCase())) return; }catch(e){}
  // A budget from a budget page wins when the visit came from one, or when it is the newest saved plan
  try{ const bp=obBudgetPlan();
    if(bp){ let camp=''; try{ camp=(new URLSearchParams(location.search).get('utm_campaign')||sessionStorage.getItem('qs_camp')||'').toLowerCase(); }catch(e){}
      const atOf=k=>{ try{ return +((JSON.parse(localStorage.getItem(k)||'null')||{}).at)||0; }catch(e){ return 0; } };
      const newest=['qs_page_plan','qs_renew_plan','qs_calc_plan','qs_home_plan'].every(k=>atOf(k)<=bp.at);
      if(/(^|_)(budget|biweekly|rent)(_|$)/.test(camp) || newest){ if(lpBudgetMatch(bp)) return; } } }catch(e){ console.warn('budget match',e); }
  const pp=obPagePlan();
  if(pp){ const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary');
    if(h&&sub){
      if(pp.src==='tfsa27'){ h.innerHTML=(pp.room>0?`Your ${obMoney(pp.room)} of TFSA room.`:'Your TFSA room for 2027.')+' <span class="grad">Track it as you fill it.</span>'; sub.textContent='Watch your TFSA grow as a tree with every deposit. Investment tracking is part of Premium, free for 30 days from sign-up, then CA$12 a month. No bank login. No card to start.'; if(btn) btn.textContent='Track my TFSA room'; }
      else if(pp.src==='pay'){ h.innerHTML=pp.amt>0&&pp.bills>0&&pp.left>=0?`${obMoney(pp.left)} left from your ${escHtml(pp.name)} on ${payDay(pp.date).replace(/^\w+, /,'')}. <span class="grad">Give it a job.</span>`:`Your ${escHtml(pp.name)} lands ${payDay(pp.date).replace(/^\w+, /,'')}. <span class="grad">Give it a job.</span>`; sub.textContent='Split your income into coin jars so every payment goes somewhere on purpose. Budgeting is free forever. No bank login. No card.'; if(btn) btn.textContent='Plan my budget free'; }
      else if(pp.src==='rrspdl'){ h.innerHTML='Your RRSP goal for March 1. <span class="grad">Track it as you fill it.</span>'; sub.textContent='Pick a monthly amount, count down to the deadline and watch your RRSP grow with every deposit. Investment tracking is part of Premium, free for 30 days from sign-up, then CA$12 a month. No bank login. No card to start.'; if(btn) btn.textContent='Track my RRSP room'; }
      else { h.innerHTML=(pp.saved>0?`You pay ${obMoney(pp.saved)} less tax in 2027.`:'Your 2027 budget.')+' <span class="grad">Give it a job.</span>'; sub.textContent='Turn your pay into coin jars so the money you keep goes somewhere on purpose. Budgeting is free forever. No bank login. No card.'; if(btn) btn.textContent='Plan my 2027 budget free'; }
      lpMatchLog({src:pp.src});
      lpStormOff(pp.src);
    }
    return; }
  const rp=obRenewPlan();
  if(rp){ const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary');
    if(h&&sub){ h.innerHTML='Your renewal, planned. <span class="grad">Save it free.</span>';
      sub.textContent='Keep your new payment, the lump sum that holds it steady, and a countdown to your renewal date. Your renewal plan and road home are free forever, like budgeting and debt payoff. No bank login. No card.';
      if(btn) btn.textContent='Save my renewal plan';
      lpMatchLog({src:'renew'}); lpStormOff('renew'); }
    return; }
  const plan=obCalcPlan();
  if(!plan){ const hp=obHomePlan();
    if(!hp){ const bp=obBudgetPlan(); if(!bp) return; lpBudgetMatch(bp); return; }
    const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary');
    if(!h||!sub) return;
    h.innerHTML='Your home plan is ready. <span class="grad">Save it free.</span>';
    sub.textContent=`Save your ${obMoney(hp.price)} home plan and watch your down payment date get closer every month. No bank login. No card.`;
    if(btn) btn.textContent='Save my plan free';
    lpMatchLog({src:'home'});
    lpStormOff('home');
    return; }
  const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary'), n=plan.debts.length;
  if(!h||!sub) return;
  h.innerHTML=plan.ex?'Start from the example debt plan. <span class="grad">Make it yours, free.</span>':'Your debt plan is ready. <span class="grad">Save it free.</span>';
  sub.textContent=plan.ex?'The calculator\'s example debts become your storm, and you change them to your own numbers. No bank login. No card.':`Save the ${n===1?'debt':n+' debts'} you typed in and watch the storm clear with every payment. No bank login. No card.`;
  if(btn) btn.textContent=plan.ex?'Start from the example':'Save my plan free';
  lpMatchLog({src:'calc',n});
}
// Someone who arrives with a budget, home, renewal or date-page plan sees their own headline without a sample debt storm under it
function lpStormOff(src){
  try{ const p=document.getElementById('lp-play'); if(p) p.style.display='none';
    const h=document.querySelector('.lp-hero'); if(h){ h.classList.add('lp-hero-noplay'); h.dataset.plan=String(src||''); } }catch(e){}
}
// The landing headline for a budget made on a calculator page: the same numbers, and what is free.
function lpBudgetMatch(bp){
  const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary');
  if(!h||!sub) return false;
  let nd=null; try{ if(bp.next && pdKindOf(bp.freq)) nd=frRoll(bp.next, pdKindOf(bp.freq)); }catch(e){}
  const ex=obBudgetEx(bp);
  if(bp.chq){ const T=obTryNums(bp);
    h.innerHTML=T&&T.spend>0?`About ${obMoney(T.daily)} a day until ${escHtml(qsShortDay(T.land))}. <span class="grad">Save it free.</span>`:'Your payday plan. <span class="grad">Save it free.</span>';
    sub.textContent='Your numbers from the box below are saved on this device. Make a free account and the app opens on the same number, and you can add a payday reminder to your calendar. Budgeting is free forever. No bank login. No card.';
    if(btn){ btn.textContent='Save my payday plan free'; btn.dataset.try='1'; }   // the one save button: it saves the box (heroPrimary)
    lpStormOff('budget'); lpMatchLog({src:'budget', v:bp.v, s:'lp_try'});
    return true; }
  if(ex) h.innerHTML='Start from the example budget. <span class="grad">Make it yours, free.</span>';
  else if(bp.src==='biweekly' && nd) h.innerHTML=`Your next pay lands ${escHtml(frDayLabel(nd).replace(/^\w+, /,''))}. <span class="grad">Give it a job, free.</span>`;
  else if(bp.v===2 && bp.lines.length) h.innerHTML=bp.left>=0?`You have ${obMoney(bp.left)} left each month. <span class="grad">Save it free.</span>`:`Your plan is ${obMoney(-bp.left)} more than your pay each month. <span class="grad">Fix it free.</span>`;
  else h.innerHTML='Your budget is ready. <span class="grad">Save it free.</span>';
  sub.textContent = ex
    ? `The calculator's example${obBudgetLine(bp)?` (${obBudgetLine(bp).replace(/^You have /,'').replace(/^Your plan is /,'')})`:` of ${obMoney(bp.income)} a month`} becomes coin jars you can change to your own numbers. Budgeting is free forever. No bank login. No card.`
    : bp.v===2 && bp.lines.length
    ? `${bp.src==='biweekly'&&nd?obBudgetLine(bp)+'. ':''}${bp.lines.length===1?'Your budget line becomes a coin jar with the same amount':'Your '+bp.lines.length+' budget lines become coin jars with the same amounts'}, and what you do not spend fills a treasure chest. Budgeting is free forever. No bank login. No card.`
    : `Save your ${obMoney(bp.income)} a month budget as coin jars and watch what you keep fill a treasure chest. Budgeting is free forever. No bank login. No card.`;
  if(btn) btn.textContent=ex?'Start from the example':'Save my budget free';
  lpStormOff('budget');   // the sample debt storm is not about this budget, so it stays out of their first screen
  lpMatchLog({src:'budget', v:bp.v, s:bp.src||''});
  return true;
}
// Run fn once the page is parsed and every script file has run. Scripts loaded with "defer" run while readyState is
// already "interactive" but before DOMContentLoaded, so readyState alone cannot tell; ask whether that event has fired yet.
function qsDomReady(fn){
  let fired=document.readyState==='complete';
  if(!fired && document.readyState!=='loading'){ try{ fired=performance.getEntriesByType('navigation')[0].domContentLoadedEventStart>0; }catch(e){ fired=true; } }
  if(fired) fn(); else document.addEventListener('DOMContentLoaded',fn);
}
qsDomReady(()=>setTimeout(()=>{ if(!window._qsMatchPre) lpMatchCalc(); },0));

// Statutory holidays every province shares (New Year's Day, Good Friday, Canada Day, Christmas, Boxing Day): pay comes the business day before
function qsGoodFriday(y){ const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;
  const t=new Date(y,mo-1,da,12); t.setDate(t.getDate()-2); return t; }
function qsStatHoliday(d){ const m=d.getMonth()+1, day=d.getDate();
  if((m===1&&day===1)||(m===7&&day===1)||(m===12&&(day===25||day===26))) return true;
  const g=qsGoodFriday(d.getFullYear()); return g.getMonth()+1===m && g.getDate()===day; }
function payNextFriday(){ const d=new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()+((5-d.getDay()+7)%7||7)); return frIso(d); }
// The day pay likely lands: a payday on a statutory holiday or weekend comes the business day before. The saved payday (state.fr.next,
// the calendar file) stays the real one; only what is shown and the days counted to it use this.
function pdLand(d){ if(!(d instanceof Date) || isNaN(d)) return d; const x=new Date(d.getFullYear(),d.getMonth(),d.getDate(),12);
  for(let i=0;i<7 && (qsStatHoliday(x)||x.getDay()===0||x.getDay()===6);i++) x.setDate(x.getDate()-1);
  return x<frToday()?d:x; }

// "Payday Fri Dec 25 is a holiday, so your pay likely lands Thu Dec 24."
function pdHolNote(d){ try{ if(typeof d==='string') d=new Date(d+'T12:00:00'); if(!(d instanceof Date) || isNaN(d)) return ''; const l=pdLand(d); if(frIso(l)===frIso(d)) return '';
    const f=x=>x.toLocaleDateString('en-CA',{weekday:'short',month:'short',day:'numeric'});
    return `Payday ${f(d)} is a ${qsStatHoliday(d)?'holiday':'weekend'}, so your pay likely lands ${f(l)}.`; }catch(e){ return ''; } }

function pdMonthEnd(){ const t=frToday(); return frIso(new Date(t.getFullYear(),t.getMonth()+1,0,12)); }

// One rule for every reader of state.fr: a known kind or no reminder at all.
// Twice a month: new setups (smLast) use the 15th and the last day; settings saved before Dec 17, 2026 keep the 1st and the 15th.
function pdKindOf(f){ return ['w','2w','sm','sm1','m'].includes(f)?f:null; }

function pdMday(v){ v=Number(v); return Number.isInteger(v)&&v>=1&&v<=31?v:0; }
function pdLast(y,m){ return new Date(y,m+1,0).getDate(); }
function pdMdayFor(d){ return d.getDate()===pdLast(d.getFullYear(),d.getMonth())?31:d.getDate(); }   // a last-day pick means "the last day of every month"
// The first payday on or after t (strictly after t when strict), counted straight from one known payday d.
function pdAdvance(d,k,md,t,strict){
  if(!(d instanceof Date) || isNaN(d) || !pdKindOf(k)) return null;
  const late=x=>strict?x<=t:x<t;
  if(!late(d)) return d;
  if(k==='w'||k==='2w'){
    const st=k==='w'?7:14, diff=Math.round((t-d)/864e5), n=strict?Math.floor(diff/st)+1:Math.ceil(diff/st);
    const r=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n*st,12); return isNaN(r)?null:r;
  }
  const y=t.getFullYear(), m=t.getMonth(), mdx=pdMday(md)||d.getDate();
  const days=(yy,mm)=>k==='m'?[Math.min(mdx,pdLast(yy,mm))]:k==='sm1'?[1,15]:[15,pdLast(yy,mm)];
  for(const [yy,mm] of [[y,m],[y,m+1]]) for(const dd of days(yy,mm)){ const c=new Date(yy,mm,dd,12); if(!late(c)) return c; }
  return null;
}

function frIso(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function frToday(){ const t=new Date(); t.setHours(12,0,0,0); return t; }
function frDayLabel(d){ return d.toLocaleDateString('en-CA',{weekday:'long',month:'long',day:'numeric'}); }
function frDaysTo(d){ return Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate(),12)-frToday())/864e5); }

// The next payday on or after today, from one known payday and how often it repeats.
function frRoll(iso,f,mday){
  const d=new Date(String(iso||'')+'T12:00:00'); if(isNaN(d)) return null;
  return pdAdvance(d, pdKindOf(f), pdMday(mday), frToday(), false);
}
function frNextSemi(){ const t=frToday(); return t.getDate()<=15 ? new Date(t.getFullYear(),t.getMonth(),15,12) : new Date(t.getFullYear(),t.getMonth()+1,0,12); }

function escHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

// Renders currency with the cents portion styled smaller + raised, so the main
// digits of every number share a baseline (no "jumping" between $4,000 and $19,949.68).
function fmt(n){
  const v = parseFloat(n||0);
  if(!isFinite(v)) return 'n/a';
  const abs = Math.round(Math.abs(v) * 100) / 100;
  const neg = v < 0 && abs > 0;
  const whole = Math.floor(abs);
  const cents = Math.round((abs - whole) * 100);
  const wholeStr = whole.toLocaleString('en-CA');
  if(cents === 0){
    return (neg?'-':'')+'$'+wholeStr;
  }
  const centsStr = cents.toString().padStart(2,'0');
  return (neg?'-':'')+'$'+wholeStr+'<span class="cents">.'+centsStr+'</span>';
}

// For large headline numbers - always whole dollars, no cents
function fmtW(n){
  return '$'+Math.round(parseFloat(n||0)).toLocaleString('en-CA');
}

// Order debts per strategy. Returns [{d, idx, bal, rate, min}] in payoff priority order, debts that still owe money only.
// bal, rate and min are the cleaned numbers the plan uses (see the limits beside pitSim).
function orderedDebts(){
  const arr = (state.debts||[]).map((d,idx)=>({d, idx, bal:dtBal(d), rate:dtRate(d), min:dtMin(d)})).filter(x=>x.bal>0);
  arr.sort(dtCmp(state.debtStrategy==='avalanche'?'avalanche':'snowball'));
  return arr;
}

const _pit = { built:false, extra:0, r:1, rT:1, c:1, cT:1, drops:[], parts:[], floats:[], visible:true, raf:null, last:0, W:0, H:380, prevBal:null, banner:null, share:false, bolt:null, flash:0, nextBolt:2, confetti:0 };
const pitReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const DS_FONT = 'Geist,Inter,system-ui,sans-serif';
function pitRand(n){ let t=(n*2654435761)>>>0; t^=t>>>15; t=Math.imul(t,2246822519)>>>0; t^=t>>>13; return (t>>>0)/4294967296; }
function pitShortDate(m){ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+m+(window._lpMonthOff||0)+(typeof dtShift==='function'?dtShift():0));   // dtShift: the date rule in app.js (0 on the landing page)
  return d.toLocaleDateString('en-CA',{month:'short',year:'numeric'}); }
function dsMix(a,b,t){ t=Math.max(0,Math.min(1,t)); const pa=parseInt(a.slice(1),16), pb=parseInt(b.slice(1),16); const c=s=>Math.round(((pa>>s)&255)+(((pb>>s)&255)-((pa>>s)&255))*t); return `rgb(${c(16)},${c(8)},${c(0)})`; }
function dsRR(ctx,x,y,w,h,r){ ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(x,y,w,h,r); else ctx.rect(x,y,w,h); }

// ── Debt plan rules. One place, used by the forms, the plan and the Debt Pro request. The server uses the same limits:
// a balance above $0, a minimum of $0 or more, a rate from 0% to 100%. Anything stored outside them is read as the nearest allowed value. ──
const DT_MAX_BAL=1e8, DT_MAX_MIN=1e7, DT_MAX_RATE=100;
function dtR2(n){ return Math.round(n*100)/100; }
function dtClamp(v,lo,hi){ const x=Number(v); return Number.isFinite(x) ? Math.min(hi,Math.max(lo,x)) : 0; }
function dtBal(d){ return dtClamp(d&&d.balance,0,DT_MAX_BAL); }
function dtMin(d){ return dtClamp(d&&d.min,0,DT_MAX_MIN); }
function dtRate(d){ return dtClamp(d&&d.rate,0,DT_MAX_RATE); }
function dtCleanExtra(v){ return Math.min(100000, Math.max(0, Math.round(Number(v)||0))); }
// state.debtExtra is the extra a month the person chose to put in their plan. It is saved with the account.
// _pit.extra is the amount on screen: the same number, or a what-if being tried (labelled as one until it is saved).
function dtPlanExtra(){ try{ return dtCleanExtra(state && state.debtExtra); }catch(e){ return 0; } }

function dtCmp(strat){ return strat==='avalanche' ? (a,b)=>(b.rate-a.rate)||(a.bal-b.bal) : (a,b)=>(a.bal-b.bal)||(b.rate-a.rate); }

// ── Freed payments: when a debt is paid off, its monthly payment stays in the plan and moves to the next debt,
// so paying a debt off never makes the date later. d.freed (optional) overrides the amount for one paid-off debt;
// state.debtFreed holds the freed payments of paid-off debts that were removed from the list. ──
function dtFreedOf(d){ if(!d || dtBal(d)>0) return 0; return dtClamp(d.freed!=null?d.freed:d.min,0,DT_MAX_MIN); }
function dtFreed(){ try{ return dtR2((state.debts||[]).reduce((s,d)=>s+dtFreedOf(d),0)+dtClamp(state.debtFreed,0,DT_MAX_MIN)); }catch(e){ return 0; } }

// The ONE payoff engine. Every date, total and plan in the app comes from here, and the debt-pro server function runs the same steps.
// Each month: interest is added, every debt gets its minimum (or what is left on it), and the rest of the monthly budget
// goes to the first debt in snowball or avalanche order. The budget is every minimum + the extra + the payments freed by
// debts already paid off, and it stays the same until the last debt is gone. Month 1 is the payment one month from today.
// opt.freed overrides the freed amount. opt.cum (an array) gets the interest added so far at the end of each month. why: null when it finishes, 'long' when it would take over 50 years, 'never' when it is not shrinking.
function pitSim(extra, opt){
  opt=opt||{};
  const ex=dtCleanExtra(extra), freed=opt.freed!=null ? dtClamp(opt.freed,0,DT_MAX_MIN) : dtFreed();
  const debts = orderedDebts().map(o=>({idx:o.idx, bal:o.bal, rate:o.rate/100/12, min:o.min}));
  const start=debts.reduce((s,x)=>s+x.bal,0), series=[start], clearAt={};
  if(!debts.length) return {months:0, interest:0, canFinish:true, why:null, series, clearAt, freed};
  let months=0, interest=0;
  while(debts.some(x=>x.bal>0.01) && months<600){
    let pool=ex+freed, progress=false;
    debts.forEach(x=>{
      if(x.bal<=0.01){ pool+=x.min; return; }
      const i=x.bal*x.rate; interest+=i; x.bal+=i;
      const p=Math.min(x.min,x.bal); x.bal-=p; pool+=x.min-p;   // the part of a minimum a nearly paid debt did not need moves on in the same month
      if(x.min>=i) progress=true;
    });
    for(let k=0;k<debts.length && pool>0.01;k++){
      if(debts[k].bal>0.01){ const p=Math.min(pool,debts[k].bal); debts[k].bal-=p; pool-=p; progress=true; }
    }
    // opt.lump(n): extra that arrives only in some months (the payday split), after the month's own payments, to the first debt in order
    if(opt.lump){ let L=Number(opt.lump(months+1))||0; for(let k=0;k<debts.length && L>0.004;k++){ if(debts[k].bal>0.01){ const p=Math.min(L,debts[k].bal); debts[k].bal-=p; L-=p; } } progress=true; }
    months++;
    if(opt.cum) opt.cum.push(interest);
    if(opt.bal) opt.bal.push(debts.reduce((t,x)=>t+Math.max(0,x.bal),0));   // what is owed at the end of each month, for the first plan (ppCalc)
    debts.forEach(x=>{ if(x.bal<=0.01 && clearAt[x.idx]===undefined) clearAt[x.idx]=months; });
    if(months<=12) series.push(Math.max(0,debts.reduce((s,x)=>s+x.bal,0)));
    if(!progress) return {months:Infinity, interest:Infinity, canFinish:false, why:'never', series, clearAt, freed};
  }
  while(series.length<13) series.push(Math.max(0,debts.reduce((s,x)=>s+x.bal,0)));
  const done = !debts.some(x=>x.bal>0.01);
  const why = done ? null : debts.reduce((s,x)=>s+x.bal,0) < start-0.01 ? 'long' : 'never';
  return {months:done?months:Infinity, interest:done?interest:Infinity, canFinish:done, why, series, clearAt, freed};
}

function pitData(){
  const order = orderedDebts();
  const all = state.debts||[];
  const bal = all.reduce((s,d)=>s+Math.max(0,d.balance||0),0);
  const orig = all.reduce((s,d)=>s+Math.max(d.origBalance||0,d.balance||0),0);
  const denom = Math.max(orig, bal, 1);
  const base = pitSim(0), plan = pitSim(_pit.extra);
  const saved = dtPlanExtra(), promise = saved>0 ? pitSim(saved) : base;   // promise: the saved plan, the date the hero shows
  // storm strength: how much is left, pushed up by expensive debt, maxed out if interest is winning
  const r = bal/denom;
  const wRate = bal>0 ? all.reduce((s,d)=>s+Math.max(0,d.balance||0)*(d.rate||0),0)/bal : 0;
  let chaos = bal<=0 ? 0 : Math.pow(r,0.8)*(0.72+0.28*Math.min(1,wRate/20));
  if(bal>0 && !plan.canFinish) chaos = Math.max(chaos, 0.92);
  if(bal>0) chaos = Math.max(chaos, 0.08);
  return { order, all, bal, orig, denom, base, plan, promise, saved, r, chaos, wRate };
}
function dsLevel(c){ return c<=0 ? 'Calm' : c<0.2 ? 'Clearing' : c<0.42 ? 'Light' : c<0.62 ? 'Moderate' : 'Heavy'; }

// soft cloud made of overlapping puffs, lit from above (and rimmed with gold when the sun is out)
const DS_PUFFS=[[-1.0,0.18,0.46],[-0.55,-0.12,0.6],[0.02,-0.34,0.72],[0.6,-0.12,0.6],[1.02,0.16,0.44],[-0.3,0.22,0.56],[0.38,0.24,0.56]];
function dsCloud(ctx,x,y,R,opt){
  const {top,bot,rim=0,glow=0,flat=1}=opt;
  const path=()=>{ ctx.beginPath(); DS_PUFFS.forEach(([dx,dy,rr])=>{ ctx.moveTo(x+dx*R+rr*R,y+dy*R*flat); ctx.arc(x+dx*R,y+dy*R*flat,rr*R,0,Math.PI*2); }); };
  const g=ctx.createLinearGradient(0,y-R*1.05,0,y+R*0.8); g.addColorStop(0,top); g.addColorStop(1,bot);
  path(); ctx.fillStyle=g; ctx.fill();
  // shaded underside
  ctx.save(); path(); ctx.clip();
  const u=ctx.createLinearGradient(0,y+R*0.05,0,y+R*0.8); u.addColorStop(0,'rgba(0,0,0,0)'); u.addColorStop(1,'rgba(0,0,0,0.28)'); ctx.fillStyle=u; ctx.fillRect(x-R*1.6,y,R*3.2,R);
  // highlight puffs on top
  ctx.fillStyle='rgba(255,255,255,0.10)'; ctx.beginPath(); [[-0.5,-0.3,0.42],[0.05,-0.5,0.5],[0.55,-0.3,0.4]].forEach(([dx,dy,rr])=>{ ctx.moveTo(x+dx*R+rr*R,y+dy*R*flat); ctx.arc(x+dx*R,y+dy*R*flat,rr*R,0,Math.PI*2); }); ctx.fill();
  if(rim>0){ const rg=ctx.createLinearGradient(0,y-R*1.05,0,y-R*0.2); rg.addColorStop(0,`rgba(255,205,130,${0.75*rim})`); rg.addColorStop(1,'rgba(255,205,130,0)'); ctx.fillStyle=rg; ctx.fillRect(x-R*1.6,y-R*1.1,R*3.2,R); }
  if(glow>0){ const gg=ctx.createRadialGradient(x,y,2,x,y,R*1.2); gg.addColorStop(0,`rgba(230,235,255,${0.75*glow})`); gg.addColorStop(1,'rgba(230,235,255,0)'); ctx.fillStyle=gg; ctx.fillRect(x-R*1.6,y-R*1.2,R*3.2,R*2.4); }
  ctx.restore();
}

function pitDraw(dt){
  const ctx=_pit.ctx, D=_pit.D; if(!ctx || !D || !_pit.W) return;
  const W=_pit.W, H=_pit.H, share=_pit.share, still=pitReduce||share;
  const k = Math.max(0.8, Math.min(1.35, H/380)), small=W<520;
  const t = still ? 12.3 : performance.now()/1000;
  const ease = still?1:Math.min(1,dt*1.6);
  _pit.r += (_pit.rT-_pit.r)*ease; _pit.c += (_pit.cT-_pit.c)*ease;
  const c=Math.max(0,Math.min(1,_pit.c)), calm=1-c, prog=Math.max(0,Math.min(1,1-_pit.r));
  const free = D.bal<=0;
  const seaY = Math.round(H*0.69);
  const flash=_pit.flash||0;
  ctx.clearRect(0,0,W,H);

  // ── Sky ──
  const sky=ctx.createLinearGradient(0,0,0,seaY);
  sky.addColorStop(0,   dsMix('#3570b8','#090c12',c));
  sky.addColorStop(0.45,dsMix('#8fb2d6','#141a25',c));
  sky.addColorStop(0.78,dsMix('#f6c08a','#1e2533',c));
  sky.addColorStop(1,   dsMix('#ffdba6','#2a3242',c));
  ctx.fillStyle=sky; ctx.fillRect(0,0,W,seaY+2);
  const sunX=W*0.70, sunY=seaY-(12+50*calm)*k, sa=calm>0.15?Math.pow((calm-0.15)/0.85,1.4):0;
  if(sa>0){
    const g=ctx.createRadialGradient(sunX,sunY,4,sunX,sunY,200*k); g.addColorStop(0,`rgba(255,214,140,${0.7*sa})`); g.addColorStop(0.4,`rgba(255,190,120,${0.25*sa})`); g.addColorStop(1,'rgba(255,190,120,0)');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,seaY);
    // god rays breaking through
    if(c>0.08 && c<0.75){ const ra=Math.sin(Math.PI*Math.min(1,(c-0.08)/0.67))*0.5;
      ctx.save(); ctx.globalCompositeOperation='lighter';
      for(let i=0;i<7;i++){ const a0=-Math.PI*0.95+i*0.22+(still?0:Math.sin(t*0.15+i)*0.03); const L=W*0.9;
        ctx.fillStyle=`rgba(255,220,160,${0.06*ra})`; ctx.beginPath(); ctx.moveTo(sunX,sunY); ctx.lineTo(sunX+Math.cos(a0)*L,sunY+Math.sin(a0)*L); ctx.lineTo(sunX+Math.cos(a0+0.08)*L,sunY+Math.sin(a0+0.08)*L); ctx.closePath(); ctx.fill(); }
      ctx.restore(); }
    ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,seaY); ctx.clip();
    const sd=ctx.createRadialGradient(sunX,sunY-6*k,2,sunX,sunY,26*k); sd.addColorStop(0,`rgba(255,247,220,${sa})`); sd.addColorStop(1,`rgba(255,200,110,${sa})`);
    ctx.fillStyle=sd; ctx.beginPath(); ctx.arc(sunX,sunY,25*k,0,Math.PI*2); ctx.fill(); ctx.restore();
  }
  if(flash>0){ ctx.fillStyle=`rgba(210,222,255,${flash*0.9})`; ctx.fillRect(0,0,W,seaY); }

  // ── Far storm deck: the worse it is, the more sky it covers ──
  {
    const nBg=Math.round(3+10*c);
    for(let i=0;i<nBg;i++){
      const span=W+300*k, sp=(still?0:t)*(6+20*c)*k*(0.6+pitRand(i+5)*0.8);
      const x=((pitRand(i+11)*span+sp)%span)-150*k, y=H*(0.03+0.2*pitRand(i+12)), R=(30+34*pitRand(i+13))*k*(small?0.8:1);
      const a=Math.min(1,0.15+c*1.1);
      const top = c>0.3 ? dsMix('#596273','#2b3240',c) : 'rgba(255,255,255,0.9)';
      ctx.globalAlpha = c>0.3 ? a*0.95 : Math.max(0,0.55*(1-c*2))*(0.4+0.6*pitRand(i+3));
      if(ctx.globalAlpha>0.02) dsCloud(ctx,x,y,R,{top: c>0.3?top:'#ffffff', bot: c>0.3?dsMix('#3a4150','#161a22',c):'#f3e3d0', rim: sa*0.8, glow: flash*1.4, flat:0.75});
      ctx.globalAlpha=1;
    }
  }

  // ── Distant shore with haze ──
  ctx.fillStyle=dsMix('#7e9d8f','#1a2029',c); ctx.beginPath(); ctx.moveTo(0,seaY);
  for(let x=0;x<=W*0.5;x+=10) ctx.lineTo(x, seaY-(7+Math.sin(x*0.02)*4+Math.sin(x*0.051+1)*2)*k*(1-x/(W*0.5)*0.7));
  ctx.lineTo(W*0.5,seaY); ctx.fill();
  const hz=ctx.createLinearGradient(0,seaY-40*k,0,seaY); hz.addColorStop(0,'rgba(0,0,0,0)'); hz.addColorStop(1,c>0.4?`rgba(60,70,85,${0.5*c})`:`rgba(255,225,185,${0.35*calm})`); ctx.fillStyle=hz; ctx.fillRect(0,seaY-40*k,W,40*k);

  // ── Island: rocks, lighthouse, cottage, palm, dock, flag ──
  const isW=Math.min(190*k, W*0.30), isX=W-isW, dockX=isX-28*k;
  ctx.fillStyle=dsMix('#5f9e62','#1e2a2a',c*0.92);
  ctx.beginPath(); ctx.moveTo(isX-14*k,seaY+3*k); ctx.bezierCurveTo(isX+20*k,seaY-26*k,isX+isW*0.55,seaY-34*k,W+12,seaY-30*k); ctx.lineTo(W+12,seaY+3*k); ctx.closePath(); ctx.fill();
  ctx.fillStyle=dsMix('#7cbf6e','#253330',c*0.92); ctx.beginPath(); ctx.moveTo(isX+4*k,seaY-6*k); ctx.bezierCurveTo(isX+24*k,seaY-24*k,isX+isW*0.5,seaY-31*k,W+12,seaY-28*k); ctx.lineTo(W+12,seaY-22*k); ctx.bezierCurveTo(isX+isW*0.5,seaY-24*k,isX+30*k,seaY-16*k,isX+4*k,seaY-6*k); ctx.fill();
  ctx.fillStyle=dsMix('#ead8ab','#2c3034',c*0.9); ctx.beginPath(); ctx.moveTo(isX-18*k,seaY+3*k); ctx.quadraticCurveTo(isX+8*k,seaY-7*k,isX+50*k,seaY-5*k); ctx.lineTo(isX+50*k,seaY+3*k); ctx.fill();
  [[isX+isW*0.88,seaY-6*k,10],[isX+isW*0.95,seaY-2*k,7],[isX+isW*0.8,seaY-1*k,6]].forEach(([rx,ry,rr])=>{ ctx.fillStyle=dsMix('#8a8f98','#2a2e35',c*0.85); ctx.beginPath(); ctx.ellipse(rx,ry,rr*k*1.3,rr*k*0.8,0,Math.PI,0); ctx.fill(); });
  // lighthouse
  const lhX=isX+isW*0.82, lhB=seaY-28*k, lhH=58*k;
  ctx.fillStyle=dsMix('#f8fafc','#9aa3b2',c*0.6); ctx.beginPath(); ctx.moveTo(lhX-7*k,lhB); ctx.lineTo(lhX-4.5*k,lhB-lhH); ctx.lineTo(lhX+4.5*k,lhB-lhH); ctx.lineTo(lhX+7*k,lhB); ctx.closePath(); ctx.fill();
  ctx.fillStyle=dsMix('#dc2626','#7f1d1d',c*0.5); [0.2,0.55].forEach(f=>{ const y0=lhB-lhH*f, y1=y0-lhH*0.16, w0=7-2.5*f, w1=7-2.5*(f+0.16); ctx.beginPath(); ctx.moveTo(lhX-w0*k,y0); ctx.lineTo(lhX-w1*k,y1); ctx.lineTo(lhX+w1*k,y1); ctx.lineTo(lhX+w0*k,y0); ctx.fill(); });
  ctx.fillStyle='#334155'; ctx.fillRect(lhX-6*k,lhB-lhH-2*k,12*k,2.5*k);
  const lampY=lhB-lhH-7*k; ctx.fillStyle='#fde68a'; ctx.fillRect(lhX-3.5*k,lampY-2.5*k,7*k,7*k);
  ctx.fillStyle='#334155'; ctx.beginPath(); ctx.moveTo(lhX-5.5*k,lampY-2.5*k); ctx.lineTo(lhX,lampY-9*k); ctx.lineTo(lhX+5.5*k,lampY-2.5*k); ctx.fill();
  const lg=ctx.createRadialGradient(lhX,lampY,1,lhX,lampY,28*k); lg.addColorStop(0,`rgba(253,230,138,${0.55+0.35*c})`); lg.addColorStop(1,'rgba(253,230,138,0)'); ctx.fillStyle=lg; ctx.fillRect(lhX-30*k,lampY-30*k,60*k,60*k);
  if(c>0.25 && !share){ // sweeping beam
    const sw2=Math.sin(t*0.7), L=W*0.8, ex=lhX-L*Math.abs(Math.cos(sw2*0.6)), ey=lampY+sw2*H*0.16, spread=(46+30*Math.abs(sw2))*k;
    const ba=0.32*Math.min(1,(c-0.25)*2)*(0.55+0.45*Math.abs(Math.cos(sw2*0.6)));
    const bg=ctx.createLinearGradient(lhX,lampY,ex,ey); bg.addColorStop(0,`rgba(253,240,185,${ba})`); bg.addColorStop(0.6,`rgba(253,240,185,${ba*0.35})`); bg.addColorStop(1,'rgba(253,240,185,0)');
    ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.fillStyle=bg; ctx.beginPath(); ctx.moveTo(lhX,lampY-2*k); ctx.lineTo(ex,ey-spread); ctx.lineTo(ex,ey+spread); ctx.lineTo(lhX,lampY+2*k); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  // cottage
  const hx=isX+isW*0.42, hy=seaY-30*k;
  ctx.fillStyle=dsMix('#f5efe3','#3d434c',c*0.85); ctx.fillRect(hx,hy-17*k,26*k,17*k);
  ctx.fillStyle=dsMix('#b4432f','#2d3037',c*0.8); ctx.beginPath(); ctx.moveTo(hx-4*k,hy-17*k); ctx.lineTo(hx+13*k,hy-30*k); ctx.lineTo(hx+30*k,hy-17*k); ctx.fill();
  ctx.fillStyle=dsMix('#8a5a3a','#2a2d33',c*0.8); ctx.fillRect(hx+19*k,hy-30*k,5*k,9*k);
  ctx.fillStyle=`rgba(255,196,90,${0.65+0.35*c})`; ctx.fillRect(hx+4*k,hy-12*k,7*k,6*k); ctx.fillRect(hx+15*k,hy-12*k,7*k,6*k);
  ctx.fillStyle=dsMix('#6b4a32','#22252b',c*0.8); ctx.fillRect(hx+10*k,hy-8*k,5*k,8*k);
  if(calm>0.5 && !share){ for(let i=0;i<5;i++){ const ph=((t*0.35+i/5)%1); ctx.fillStyle=`rgba(240,240,245,${0.4*(1-ph)*(calm-0.5)*2})`; ctx.beginPath(); ctx.arc(hx+21.5*k+Math.sin(ph*6+i)*4*k+ph*10*k, hy-31*k-ph*34*k, (2+ph*5)*k,0,Math.PI*2); ctx.fill(); } }
  // palm
  const px=isX+isW*0.18, py=seaY-14*k, sway=(still?0:Math.sin(t*(1+c*3)))*(1.5+7*c)*k;
  ctx.strokeStyle=dsMix('#7a5232','#2a2622',c*0.8); ctx.lineWidth=3.4*k; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(px,py); ctx.quadraticCurveTo(px-5*k,py-22*k,px+sway,py-42*k); ctx.stroke();
  [-2.7,-2.1,-1.4,-0.7,0.0,0.5].forEach((a,i)=>{ const ax=px+sway, ay=py-42*k, L=(17+(i%2)*5)*k, aa=a+sway*0.025;
    ctx.strokeStyle=dsMix(i%2?'#2f9e56':'#25804a','#1b2a26',c*0.85); ctx.lineWidth=3.2*k; ctx.beginPath(); ctx.moveTo(ax,ay); ctx.quadraticCurveTo(ax+Math.cos(aa)*L*0.6,ay+Math.sin(aa)*L*0.6-6*k,ax+Math.cos(aa)*L,ay+Math.sin(aa)*L+6*k); ctx.stroke(); });
  // dock
  ctx.fillStyle=dsMix('#a77a4f','#3a332c',c*0.8); ctx.fillRect(dockX,seaY-5*k,(isX-dockX)+12*k,4*k);
  ctx.fillStyle=dsMix('#7c5636','#2a2520',c*0.8); for(let i=0;i<4;i++) ctx.fillRect(dockX+2*k+i*10*k,seaY-5*k,2.6*k,15*k);
  // flag + date
  const fX=isX+isW*0.62, fBase=seaY-33*k;
  ctx.strokeStyle='#e5e7eb'; ctx.lineWidth=1.8*k; ctx.beginPath(); ctx.moveTo(fX,fBase); ctx.lineTo(fX,fBase-30*k); ctx.stroke();
  const wv=still?0:Math.sin(t*(3+c*6))*(2+4*c)*k;
  ctx.fillStyle='#4ade80'; ctx.beginPath(); ctx.moveTo(fX,fBase-30*k); ctx.quadraticCurveTo(fX+10*k,fBase-30*k+wv,fX+20*k,fBase-26*k); ctx.quadraticCurveTo(fX+10*k,fBase-20*k-wv,fX,fBase-19*k); ctx.fill();
  // the date pill by the flag is drawn at the end, on top of the clouds, so it is never cut off
  let datePill=null;
  {
    const pl = (_pit.share || _pit.extra===D.saved) ? D.promise : D.plan;   // the share card always shows the saved plan, never a what-if
    const lbl = free ? 'Debt-free!' : pl.canFinish ? `${pl===D.promise?'Calm by':'With +$'+_pit.extra+':'} ${pitShortDate(pl.months)}` : pl.why==='long' ? 'Over 50 years away' : 'Not in sight yet';
    ctx.font=`700 ${11*k}px ${DS_FONT}`; const tw=ctx.measureText(lbl).width+16*k;
    datePill={lbl, x:Math.max(6, Math.min(W-tw-6, fX-tw+12*k)), y:Math.max(4, fBase-56*k), w:tw, h:21*k};
  }

  // ── Debt clouds ──
  const maxOrig=Math.max(1,...D.all.map(d=>Math.max(d.origBalance||0,d.balance||0)));
  const clouds=[]; const n=D.all.length;
  const x0=W*0.07, x1=W*0.86;
  const focusIdx = D.order[0] ? D.order[0].idx : -1;
  D.all.forEach((d,i)=>{
    const done=(d.balance||0)<=0;
    const R=(done?13:17+40*Math.sqrt(Math.max(0,d.balance||0)/maxOrig))*k*(small?0.8:1);
    const baseX = n===1 ? W*0.40 : x0+(x1-x0)*(i+0.5)/n;
    const drift = still?0:Math.sin(t*(0.22+c*0.55)+i*1.7)*(6+14*c)*k;
    const cy = (done? H*0.11 : H*0.14+(i%2)*H*0.06) + (still?0:Math.sin(t*0.8+i)*2*k);
    clouds.push({d,i,done,R,x:baseX+drift,y:cy,focus:i===focusIdx});
  });

  // lightning (rare, gentle, never with reduced motion)
  if(!pitReduce && !share && c>0.5){
    _pit.nextBolt-=dt;
    if(_pit.nextBolt<=0){
      const live=clouds.filter(cl=>!cl.done), hot=live.filter(cl=>(cl.d.rate||0)>=15), pool=(hot.length&&Math.random()<0.75)?hot:live;
      const src=pool[Math.floor(Math.random()*pool.length)];
      if(src){ const pts=[[src.x+(Math.random()-0.5)*src.R*0.6,src.y+src.R*0.4]], br=[]; let bx=pts[0][0], by=pts[0][1];
        while(by<seaY){ bx+=(Math.random()-0.5)*28*k; by+=(10+Math.random()*16)*k; pts.push([bx,Math.min(by,seaY)]); if(Math.random()<0.3 && by<seaY-30*k){ const b2=[[bx,by]]; let ex=bx, ey=by; for(let j=0;j<3;j++){ ex+=(Math.random()<0.5?-1:1)*(8+Math.random()*12)*k; ey+=(8+Math.random()*10)*k; b2.push([ex,ey]); } br.push(b2); } }
        _pit.bolt={pts,br,life:0.26,src:src.i}; _pit.flash=0.17*Math.min(1,(c-0.4)*2); }
      _pit.nextBolt = 1.8 + Math.random()*4.5/(c+0.1);
    }
  }
  if(!share) _pit.flash=Math.max(0,(_pit.flash||0)-dt*1.1);
  if(_pit.bolt){ const B=_pit.bolt; B.life-=dt; if(B.life<=0) _pit.bolt=null; else {
    const a=Math.min(1,B.life*6), stroke=(pts,w)=>{ ctx.beginPath(); pts.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.lineWidth=w; ctx.stroke(); };
    ctx.save(); ctx.lineJoin='round'; ctx.lineCap='round'; ctx.shadowColor='rgba(190,210,255,0.9)'; ctx.shadowBlur=14*k;
    ctx.strokeStyle=`rgba(200,215,255,${a*0.6})`; stroke(B.pts,5*k); B.br.forEach(b=>stroke(b,2.4*k));
    ctx.shadowBlur=0; ctx.strokeStyle=`rgba(255,255,255,${a})`; stroke(B.pts,1.8*k); B.br.forEach(b=>stroke(b,1*k)); ctx.restore(); } }

  // rain behind and in front of the clouds
  const wind=-(30+260*c*c)*k;
  if(!share && !pitReduce){
    clouds.filter(cl=>!cl.done).forEach(cl=>{ let nD=c*c*cl.R*6*dt; while(nD>0){ if(Math.random()<nD) _pit.drops.push({x:cl.x+(Math.random()-0.5)*cl.R*1.7,y:cl.y+cl.R*0.4,vy:(520+Math.random()*200)*k,z:Math.random()<0.6?0:1}); nD-=1; } });
    let amb=Math.max(0,c-0.32)**2*W*1.9*dt; while(amb>0){ if(Math.random()<amb) _pit.drops.push({x:Math.random()*(W+240*k),y:-10,vy:(600+Math.random()*260)*k,z:Math.random()<0.55?0:1}); amb-=1; }
  }
  const drawRain=(z)=>{ ctx.strokeStyle=z?`rgba(205,220,245,${0.45+0.3*c})`:`rgba(160,178,205,${0.25+0.25*c})`; ctx.lineWidth=(z?1.4:0.9)*k; ctx.beginPath();
    if(share){ if(c>0.25){ const nn=Math.round((c-0.2)*W*(z?0.35:0.5)); for(let j=0;j<nn;j++){ const rx=pitRand(j*7+z*999)*W, ry=pitRand(j*7+1+z*999)*seaY; ctx.moveTo(rx,ry); ctx.lineTo(rx-wind*0.02,ry-(z?13:9)*k); } } }
    else _pit.drops.forEach(dr=>{ if(dr.z!==z) return; ctx.moveTo(dr.x,dr.y); ctx.lineTo(dr.x-wind*(z?0.022:0.016),dr.y-(z?13:9)*k); });
    ctx.stroke(); };
  drawRain(0);
  // the clouds themselves
  clouds.forEach(cl=>{
    const lit = _pit.bolt && _pit.bolt.src===cl.i ? 1 : 0;
    if(cl.done) dsCloud(ctx,cl.x,cl.y,cl.R,{top:'#ffffff',bot:'#e7edf5',rim:sa,flat:0.8});
    else dsCloud(ctx,cl.x,cl.y,cl.R,{top:dsMix('#a3adbd','#3a4150',0.2+0.8*c),bot:dsMix('#6c7688','#191d25',0.2+0.8*c),rim:sa*0.9,glow:Math.max(lit,flash)*0.9,flat:0.82});
    if(!cl.done && (cl.d.rate||0)>=15 && c>0.3){ const bx=cl.x+cl.R*0.42, by=cl.y+cl.R*0.12, a=0.6+0.3*Math.sin(t*4+cl.i); ctx.save(); ctx.shadowColor='rgba(253,224,71,0.8)'; ctx.shadowBlur=8*k; ctx.fillStyle=`rgba(253,224,71,${a})`; ctx.beginPath(); ctx.moveTo(bx+1*k,by-8*k); ctx.lineTo(bx-5*k,by+1*k); ctx.lineTo(bx-0.5*k,by+1*k); ctx.lineTo(bx-2.5*k,by+8*k); ctx.lineTo(bx+5*k,by-1.5*k); ctx.lineTo(bx+0.5*k,by-1.5*k); ctx.closePath(); ctx.fill(); ctx.restore(); }
    if(cl.done){ ctx.strokeStyle='#22c55e'; ctx.lineWidth=2.4*k; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(cl.x-4.5*k,cl.y); ctx.lineTo(cl.x-1*k,cl.y+3.5*k); ctx.lineTo(cl.x+5.5*k,cl.y-4.5*k); ctx.stroke(); }
  });

  // ── Sea ──
  const amp=(1.2+24*c*c+4*c)*k, spd=0.7+2.4*c;
  const wave=(x,L)=>seaY+L*11*k + amp*(0.5+L*0.28)*(Math.sin(x*0.017/k*(1-L*0.12)+t*spd*(1+L*0.3)+L*2) + 0.42*Math.sin(x*0.043/k+t*spd*1.7+L) + 0.18*c*Math.sin(x*0.11/k+t*spd*3+L*3));
  const seaTop=[dsMix('#3b84b4','#1b2836',c),dsMix('#2f74a3','#17222e',c),dsMix('#29699a','#131c27',c)];
  const seaBot=[dsMix('#2b6590','#121b25',c),dsMix('#22577f','#0f161f',c),dsMix('#1b4a6e','#0b1118',c)];
  for(let L=0;L<3;L++){
    const g=ctx.createLinearGradient(0,seaY+L*10*k,0,H); g.addColorStop(0,seaTop[L]); g.addColorStop(1,seaBot[L]);
    ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(0,H); for(let x=0;x<=W+6;x+=6) ctx.lineTo(x,wave(x,L)); ctx.lineTo(W,H); ctx.closePath(); ctx.fill();
    // crest highlight
    ctx.strokeStyle=c>0.4?`rgba(190,210,230,${0.06+0.08*L})`:`rgba(255,230,190,${0.12+0.1*L})`; ctx.lineWidth=1.2*k; ctx.beginPath(); for(let x=0;x<=W+6;x+=6) x?ctx.lineTo(x,wave(x,L)+0.5):ctx.moveTo(x,wave(x,L)+0.5); ctx.stroke();
    if(L===2 && sa>0){ // sun path glitter
      for(let j=0;j<18;j++){ const yy=seaY+5*k+j*((H-seaY)/18); const ww=(10+j*7)*k*(0.55+0.45*Math.sin(t*2.2+j*1.3)); ctx.fillStyle=`rgba(255,222,165,${0.55*sa*(1-j/20)})`; ctx.fillRect(sunX-ww/2+Math.sin(t+j)*3*k,yy,ww,1.8*k); }
      if(!still) for(let j=0;j<10;j++){ const ph=(t*0.7+j*0.37)%1; if(ph<0.15){ const gx=sunX+(pitRand(j+Math.floor(t*0.7+j*0.37)*13)-0.5)*90*k, gy=seaY+6*k+pitRand(j+Math.floor(t*0.7)*7)*(H-seaY)*0.7; ctx.fillStyle=`rgba(255,250,230,${(0.15-ph)/0.15*sa})`; ctx.fillRect(gx-1.5*k,gy-0.5*k,3*k,1*k); ctx.fillRect(gx-0.5*k,gy-1.5*k,1*k,3*k); } }
    }
    if(c>0.3){ // foam on the crests
      ctx.strokeStyle=`rgba(240,246,252,${(c-0.3)*0.85})`; ctx.lineCap='round';
      for(let x=6;x<W;x+=4){ const y=wave(x,L), yl=wave(x-4,L), yr=wave(x+4,L); if(y<yl && y<=yr){ const w=(8+10*c)*k;
        ctx.lineWidth=(1.6+1.6*c)*k; ctx.beginPath(); ctx.moveTo(x-w,wave(x-w,L)+0.5); for(let xx=x-w;xx<=x+w*0.7;xx+=3) ctx.lineTo(xx,wave(xx,L)+0.6); ctx.stroke();
        ctx.lineWidth=0.9*k; ctx.globalAlpha=0.6; ctx.beginPath(); ctx.moveTo(x+w*0.2,wave(x+w*0.2,L)+3*k); ctx.lineTo(x+w*0.9,wave(x+w*0.9,L)+4*k); ctx.stroke(); ctx.globalAlpha=1; } }
    }
  }
  if(sa>0){ const wr=ctx.createLinearGradient(0,seaY,0,seaY+(H-seaY)*0.6); wr.addColorStop(0,`rgba(255,200,140,${0.32*sa})`); wr.addColorStop(1,'rgba(255,200,140,0)'); ctx.fillStyle=wr; ctx.fillRect(0,seaY-2,W,(H-seaY)*0.6); }
  // rain splashes
  if(!still && c>0.3){ const nS=Math.round((c-0.3)*28); for(let j=0;j<nS;j++){ const ph=(t*1.8+j*0.61)%1; const sx=pitRand(j*31+Math.floor(t*1.8+j*0.61)*7)*W, sy=wave(sx,2)+2*k; ctx.strokeStyle=`rgba(220,232,245,${0.5*(1-ph)})`; ctx.lineWidth=1*k; ctx.beginPath(); ctx.ellipse(sx,sy,ph*7*k,ph*2*k,0,0,Math.PI*2); ctx.stroke(); } }

  // ── Your boat ──
  const startX=Math.min(W*0.16, 90*k), endX=dockX-30*k;
  const bxT = free ? endX : startX + (endX-startX-44*k)*Math.pow(prog,0.85);
  if(_pit.bx===undefined || share) _pit.bx=bxT; else _pit.bx += (bxT-_pit.bx)*Math.min(1,dt*1.5);
  const bx=_pit.bx, by=wave(bx,1)-1*k;
  const tilt=Math.atan2(wave(bx+8*k,1)-wave(bx-8*k,1),16*k)*(0.6+0.8*c) + (still?0:Math.sin(t*spd*1.3)*0.16*c*c);
  const bs=k*(small?1.3:1.5);
  // ghost: you, 1 year from now
  if(!free && !share && D.plan.canFinish){
    const p12=1-Math.max(0,D.plan.series[12]??0)/D.denom;
    const gx = D.plan.months<=12 ? endX : startX+(endX-startX-44*k)*Math.pow(Math.max(0,p12),0.85);
    if(gx-bx>28*k){
      const gy=wave(gx,1);
      ctx.save(); ctx.globalAlpha=0.55; ctx.translate(gx,gy); ctx.scale(bs,bs); ctx.setLineDash([2.4,2]); ctx.strokeStyle='#ffffff'; ctx.lineWidth=1;
      ctx.beginPath(); ctx.moveTo(-21,-7); ctx.lineTo(22,-7); ctx.lineTo(11,6); ctx.lineTo(-13,6); ctx.closePath(); ctx.moveTo(2,-7); ctx.lineTo(2,-39); ctx.moveTo(1,-37); ctx.quadraticCurveTo(-9,-22,-13,-8.5); ctx.lineTo(1,-8.5); ctx.moveTo(3,-33); ctx.quadraticCurveTo(13,-20,19,-7.5); ctx.stroke(); ctx.restore();
      const txt = D.plan.months<=12 ? `Docked in ${D.plan.months} mo` : (small?'In 1 year':'You, 1 year from now');
      ctx.font=`600 ${10.5*k}px ${DS_FONT}`; const tw=ctx.measureText(txt).width+14*k;
      const tx=Math.max(4,Math.min(W-tw-4,gx-tw/2)), ty=gy+14*k;
      ctx.fillStyle='rgba(255,255,255,0.9)'; dsRR(ctx,tx,ty,tw,19*k,9.5*k); ctx.fill(); ctx.fillStyle='#0b1220'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(txt,tx+7*k,ty+9.8*k); ctx.textBaseline='alphabetic';
    }
  }
  // wake behind the boat
  {
    const moving = !free && Math.abs(bxT-bx)>1 ? 1 : 0.35;
    ctx.strokeStyle=`rgba(240,248,255,${(0.25+0.25*c)*moving+ (free?0:0.1)})`; ctx.lineWidth=1.3*k; ctx.lineCap='round';
    for(let j=1;j<=4;j++){ const wx=bx-(14+j*11)*bs, wy=wave(wx,1)+(2+j*0.8)*k; const spread=j*2.4*k; ctx.beginPath(); ctx.moveTo(wx+8*k,wy-spread*0.3); ctx.quadraticCurveTo(wx,wy+spread,wx-8*k,wy+spread*0.6); ctx.stroke(); }
    if(calm>0.6 && !still){ for(let j=0;j<2;j++){ const ph=(t*0.6+j*0.5)%1; ctx.strokeStyle=`rgba(255,255,255,${0.35*(1-ph)})`; ctx.beginPath(); ctx.ellipse(bx,by+5*k,(18+ph*30)*k,(2+ph*4)*k,0,0,Math.PI*2); ctx.stroke(); } }
  }
  dsBoat(ctx,bx,by,tilt,bs,c,free,t,still);
  if(!pitReduce && !share && c>0.55 && Math.random()<(c-0.5)*dt*9){ for(let j=0;j<7;j++) _pit.parts.push({x:bx+(Math.random()-0.2)*30*k,y:by,vx:(Math.random()-0.5)*90*k,vy:-(90+Math.random()*130)*k,life:0.8,c:'rgba(230,240,255,0.85)',s:(1.5+Math.random()*1.5)*k,spray:1}); }
  drawRain(1);
  // fish jumping and gulls when it's calm
  if(calm>0.75 && !still){ const ph=(t*0.25)%1; if(ph<0.12){ const fx=W*0.3+Math.floor(t*0.25)%3*W*0.12, u=ph/0.12, fy=seaY+6*k-Math.sin(u*Math.PI)*22*k; ctx.save(); ctx.translate(fx+u*26*k,fy); ctx.rotate(-Math.PI/3+u*Math.PI*0.66); ctx.fillStyle='#94a3b8'; ctx.beginPath(); ctx.ellipse(0,0,6*k,2.6*k,0,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.moveTo(-5*k,0); ctx.lineTo(-10*k,-3*k); ctx.lineTo(-10*k,3*k); ctx.fill(); ctx.restore(); } }
  if(c<0.35 && !share){ ctx.strokeStyle=`rgba(45,45,58,${0.75*(1-c/0.35)})`; ctx.lineWidth=1.6*k; ctx.lineCap='round'; for(let j=0;j<3;j++){ const gx=((t*16*k+j*60*k)%(W+80))-40, gy=H*0.22+j*10*k+Math.sin(t*1.7+j)*4*k, f=Math.sin(t*7+j)*3.5*k; ctx.beginPath(); ctx.moveTo(gx-7*k,gy-f); ctx.quadraticCurveTo(gx-2.5*k,gy-3*k,gx,gy); ctx.quadraticCurveTo(gx+2.5*k,gy-3*k,gx+7*k,gy-f); ctx.stroke(); } }

  // ── Mist and vignette that close in with the storm ──
  if(c>0.35){ const mg=ctx.createLinearGradient(0,seaY-50*k,0,seaY+20*k); mg.addColorStop(0,'rgba(120,135,155,0)'); mg.addColorStop(0.6,`rgba(120,135,155,${0.22*(c-0.35)/0.65})`); mg.addColorStop(1,'rgba(120,135,155,0)'); ctx.fillStyle=mg; ctx.fillRect(0,seaY-50*k,W,70*k); }
  const vg=ctx.createRadialGradient(W/2,H*0.45,Math.min(W,H)*0.35,W/2,H*0.45,Math.max(W,H)*0.8); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,`rgba(0,0,0,${0.12+0.45*c})`); ctx.fillStyle=vg; ctx.fillRect(0,0,W,H);

  // ── Particles: spray, confetti ──
  const confN = free ? 0.1 : (_pit.confetti>0 ? 0.85 : 0);
  if(_pit.confetti>0) _pit.confetti-=dt;
  if(confN && !pitReduce && !share && Math.random()<confN){ for(let j=0;j<(free?1:3);j++) _pit.parts.push({conf:1,x:Math.random()*W,y:-10,vx:(Math.random()-0.5)*80*k,vy:(40+Math.random()*80)*k,life:4,c:['#4ade80','#fbbf24','#60a5fa','#f472b6','#ffffff'][Math.floor(Math.random()*5)],s:(5+Math.random()*4)*k,spin:Math.random()*6}); }
  _pit.drops=_pit.drops.filter(dr=>{ dr.y+=dr.vy*dt; dr.x+=wind*dt; return dr.y<seaY+8*k && dr.x>-30; });
  _pit.parts=_pit.parts.filter(p=>{ p.life-=dt; if(p.life<=0||p.y>H) return false;
    if(p.conf){ p.vy+=500*k*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.spin+t*6); ctx.fillStyle=p.c; ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); ctx.restore(); return true; }
    p.vy+=600*k*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.vy>0 && p.y>seaY+6*k) return false; ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(p.x,p.y,p.s,0,Math.PI*2); ctx.fill(); return true; });

  // ── Labels on the clouds, with a ring showing how much of that debt is paid ──
  // Labels never sit on top of each other or the date pill: a label that would overlap slides sideways, or else moves down.
  const placed = datePill ? [{x:datePill.x, y:datePill.y, w:datePill.w, h:datePill.h}] : [];
  const hits=(x,y,w,h)=>placed.find(b=>x<b.x+b.w+4*k && x+w+4*k>b.x && y<b.y+b.h+3*k && y+h+3*k>b.y);
  if(!share){
    const maxLabels=Math.max(2,Math.floor(W/125));
    const live=clouds.filter(cl=>!cl.done).sort((a,b)=>(b.focus-a.focus)||(b.d.balance-a.d.balance)).slice(0,maxLabels);
    live.forEach(cl=>{
      const d=cl.d, name=d.name, amt=fmtW(d.balance), orig=Math.max(d.origBalance||0,d.balance||0), pc=orig>0?Math.max(0,Math.min(1,(orig-d.balance)/orig)):0;
      const fs=11*k; ctx.font=`700 ${fs}px ${DS_FONT}`; const aw=ctx.measureText(amt).width;
      ctx.font=`600 ${fs}px ${DS_FONT}`;
      const maxW=Math.min(W/Math.max(1,Math.min(n,maxLabels))-8,200*k);
      let nm=name; while(nm.length>2 && ctx.measureText(nm).width+aw+40*k>maxW) nm=nm.slice(0,-1); if(nm!==name) nm=nm.replace(/\s+$/,'')+'…';
      const nw=ctx.measureText(nm).width, th=22*k, tw=nw+aw+38*k;
      let tx=Math.max(4,Math.min(W-tw-4,cl.x-tw/2)), ty=cl.y+cl.R*0.6+5*k;
      const bh=th+(cl.focus?15*k:0);
      for(let tries=0; tries<6; tries++){ const b=hits(tx,ty,tw,bh); if(!b) break;
        const right=b.x+b.w+6*k, left=b.x-tw-6*k;
        if(right+tw<=W-4 && !hits(right,ty,tw,bh)) { tx=right; break; }
        if(left>=4 && !hits(left,ty,tw,bh)) { tx=left; break; }
        ty=b.y+b.h+4*k; }
      placed.push({x:tx,y:ty,w:tw,h:bh});
      ctx.save(); ctx.shadowColor='rgba(0,0,0,0.35)'; ctx.shadowBlur=8*k; ctx.shadowOffsetY=2*k;
      ctx.fillStyle=cl.focus?'#fbbf24':'rgba(10,14,20,0.82)'; dsRR(ctx,tx,ty,tw,th,th/2); ctx.fill(); ctx.restore();
      if(!cl.focus){ ctx.strokeStyle='rgba(255,255,255,0.12)'; ctx.lineWidth=1; dsRR(ctx,tx+0.5,ty+0.5,tw-1,th-1,th/2); ctx.stroke(); }
      const rx=tx+12*k, ry=ty+th/2;
      ctx.lineWidth=2.4*k; ctx.strokeStyle=cl.focus?'rgba(26,18,6,0.25)':'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(rx,ry,5.5*k,0,Math.PI*2); ctx.stroke();
      if(pc>0){ ctx.strokeStyle=cl.focus?'#1a1206':'#4ade80'; ctx.beginPath(); ctx.arc(rx,ry,5.5*k,-Math.PI/2,-Math.PI/2+pc*Math.PI*2); ctx.stroke(); }
      ctx.textBaseline='middle'; ctx.textAlign='left';
      ctx.fillStyle=cl.focus?'#1a1206':'#f1f5f9'; ctx.font=`600 ${fs}px ${DS_FONT}`; ctx.fillText(nm,tx+23*k,ty+th/2+0.5);
      ctx.fillStyle=cl.focus?'rgba(26,18,6,0.75)':'rgba(241,245,249,0.65)'; ctx.font=`700 ${fs}px ${DS_FONT}`; ctx.fillText(amt,tx+23*k+nw+6*k,ty+th/2+0.5);
      ctx.textBaseline='alphabetic';
      if(cl.focus){ ctx.font=`800 ${8.5*k}px ${DS_FONT}`; ctx.fillStyle='#fbbf24'; ctx.textAlign='center'; ctx.fillText('PAYING THIS FIRST',tx+tw/2,ty+th+11*k); }
    });
  }
  if(datePill){ const P=datePill;
    ctx.font=`700 ${11*k}px ${DS_FONT}`;
    ctx.fillStyle='rgba(8,12,18,0.82)'; dsRR(ctx,P.x,P.y,P.w,P.h,P.h/2); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,0.12)'; ctx.lineWidth=1; ctx.stroke();
    ctx.fillStyle=free?'#bbf7d0':'#f1f5f9'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(P.lbl,P.x+8*k,P.y+10.8*k); ctx.textBaseline='alphabetic'; }

  // ── Storm level, payments, banners ──
  if(!share){
    const lvl=dsLevel(_pit.cT), col=free?'#4ade80':_pit.cT>=0.82?'#f87171':_pit.cT>=0.62?'#fb923c':_pit.cT>=0.42?'#fbbf24':'#86efac';
    if(free){
    ctx.font=`700 ${11*k}px ${DS_FONT}`; const txt='Calm waters'; const tw=ctx.measureText(txt).width+32*k;
    ctx.fillStyle='rgba(8,12,18,0.74)'; dsRR(ctx,10*k,10*k,tw,24*k,12*k); ctx.fill(); ctx.strokeStyle='rgba(255,255,255,0.12)'; ctx.lineWidth=1; ctx.stroke();
    const pulse=still?1:0.75+0.25*Math.sin(t*(2+4*c));
    ctx.fillStyle=col; ctx.globalAlpha=pulse; ctx.beginPath(); ctx.arc(22*k,22*k,4.2*k,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1;
    ctx.fillStyle='#f1f5f9'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(txt,32*k,22.5*k); ctx.textBaseline='alphabetic';
    }
    _pit.floats=_pit.floats.filter(f=>{ f.life-=dt; if(f.life<=0) return false; const u=1-f.life/f.max; ctx.globalAlpha=Math.min(1,f.life/0.5); ctx.font=`800 ${19*k}px ${DS_FONT}`; ctx.textAlign='center'; ctx.lineWidth=4*k; ctx.strokeStyle='rgba(6,20,11,0.6)'; ctx.strokeText(f.txt,bx,by-68*k-u*36*k); ctx.fillStyle='#4ade80'; ctx.fillText(f.txt,bx,by-68*k-u*36*k); ctx.globalAlpha=1; return true; });
    if(_pit.banner){ const B=_pit.banner; B.life-=dt; if(B.life<=0) _pit.banner=null; else {
      ctx.globalAlpha=Math.max(0,Math.min(1,B.life/0.4,(3-B.life)/0.25));
      ctx.font=`800 ${15*k}px ${DS_FONT}`; const tw2=ctx.measureText(B.txt).width+34*k;
      ctx.save(); ctx.shadowColor='rgba(0,0,0,0.35)'; ctx.shadowBlur=12*k; ctx.fillStyle='#4ade80'; dsRR(ctx,W/2-tw2/2,H*0.38,tw2,36*k,18*k); ctx.fill(); ctx.restore();
      ctx.fillStyle='#06140b'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(B.txt,W/2,H*0.38+18.5*k); ctx.textBaseline='alphabetic'; ctx.globalAlpha=1; } }
  }
}

function dsBoat(ctx,x,y,tilt,s,c,free,t,still){
  ctx.save(); ctx.translate(x,y); ctx.rotate(tilt); ctx.scale(s,s); ctx.lineCap='round'; ctx.lineJoin='round';
  const storm=c>=0.45, billow=still?0:Math.sin(t*2.2)*(1+3*c);
  // rigging
  ctx.strokeStyle='rgba(226,232,240,0.7)'; ctx.lineWidth=0.5; ctx.beginPath(); ctx.moveTo(2,-38); ctx.lineTo(19,-6); ctx.moveTo(2,-38); ctx.lineTo(-18,-6); ctx.stroke();
  // mast + boom
  ctx.strokeStyle='#d6d3d1'; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(2,-3); ctx.lineTo(2,-39); ctx.stroke();
  ctx.strokeStyle='#a8a29e'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(2,-7); ctx.lineTo(17,-7); ctx.stroke();
  // jib (front sail)
  const jg=ctx.createLinearGradient(2,-34,20,-8); jg.addColorStop(0,'#ffffff'); jg.addColorStop(1,'#dbe3ec');
  ctx.fillStyle=jg; ctx.beginPath(); ctx.moveTo(3,-33); ctx.quadraticCurveTo(13+billow*0.6,-20,19,-7.5); ctx.lineTo(4,-7.5); ctx.closePath(); ctx.fill();
  // main sail with green stripe and seams
  const mg=ctx.createLinearGradient(-14,-36,2,-8); mg.addColorStop(0,'#ffffff'); mg.addColorStop(1,'#e2e8f0');
  ctx.fillStyle=mg; ctx.beginPath(); ctx.moveTo(1,-37); ctx.quadraticCurveTo(-9-billow,-22,-13,-8.5); ctx.lineTo(1,-8.5); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle='#22c55e'; ctx.fillRect(-16,-20,20,4.5); ctx.fillStyle='#4ade80'; ctx.fillRect(-16,-20,20,1.4);
  ctx.strokeStyle='rgba(100,116,139,0.25)'; ctx.lineWidth=0.4; for(let i=0;i<4;i++){ ctx.beginPath(); ctx.moveTo(1,-34+i*7); ctx.lineTo(-12,-30+i*7); ctx.stroke(); } ctx.restore();
  // pennant
  const pw=still?0:Math.sin(t*(6+c*8))*1.6;
  ctx.fillStyle='#4ade80'; ctx.beginPath(); ctx.moveTo(2,-39); ctx.quadraticCurveTo(6,-39.5+pw,10,-38+pw*0.5); ctx.lineTo(2,-36.5); ctx.fill();
  // sailor
  const coat=storm?'#facc15':'#22c55e', coat2=storm?'#eab308':'#16a34a';
  ctx.fillStyle=coat; dsRR(ctx,-10,-16,10,11,4); ctx.fill(); ctx.fillStyle=coat2; ctx.fillRect(-10,-9,10,1.4);
  ctx.fillStyle='#f5c9a0'; ctx.beginPath(); ctx.arc(-5,-19.6,4.3,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#1f2937'; ctx.beginPath(); ctx.arc(-3.4,-20,0.7,0,Math.PI*2); ctx.arc(-6.4,-20,0.7,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(244,114,182,0.4)'; ctx.beginPath(); ctx.arc(-1.9,-18.4,1,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#9a4f2c'; ctx.lineWidth=0.8; ctx.beginPath();
  if(c<0.5) ctx.arc(-4.7,-18.5,1.6,0.25,Math.PI-0.25); else { ctx.moveTo(-6.2,-17.4); ctx.quadraticCurveTo(-4.8,-18.6,-3.4,-17.4); }
  ctx.stroke();
  if(storm){ ctx.fillStyle='#facc15'; ctx.beginPath(); ctx.ellipse(-5,-22.6,6.8,1.9,-0.08,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(-5,-22.8,4.4,Math.PI,0); ctx.fill(); ctx.fillStyle='#eab308'; ctx.fillRect(-9,-23.2,8,0.9); }
  else { ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.arc(-5,-22.4,4.5,Math.PI,0); ctx.fill(); ctx.fillRect(-5,-23,7,1.7); }
  if(free){ const w=still?0:Math.sin(t*6)*2; ctx.strokeStyle=coat; ctx.lineWidth=2.4; ctx.beginPath(); ctx.moveTo(-8,-14); ctx.lineTo(-13,-25+w); ctx.moveTo(-2,-14); ctx.lineTo(3,-25-w); ctx.stroke(); ctx.fillStyle='#f5c9a0'; ctx.beginPath(); ctx.arc(-13,-25.5+w,1.5,0,Math.PI*2); ctx.arc(3,-25.5-w,1.5,0,Math.PI*2); ctx.fill(); }
  else { ctx.strokeStyle=coat; ctx.lineWidth=2.4; ctx.beginPath(); ctx.moveTo(-3,-13); ctx.lineTo(3,-10); ctx.stroke(); ctx.fillStyle='#f5c9a0'; ctx.beginPath(); ctx.arc(3.3,-9.8,1.4,0,Math.PI*2); ctx.fill(); }
  // hull
  const hg=ctx.createLinearGradient(0,-7,0,6); hg.addColorStop(0,'#ea580c'); hg.addColorStop(1,'#9a3412');
  ctx.fillStyle=hg; ctx.beginPath(); ctx.moveTo(-21,-7); ctx.lineTo(22,-7); ctx.quadraticCurveTo(18,4,11,6); ctx.lineTo(-13,6); ctx.quadraticCurveTo(-18,3,-21,-7); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#7c2d12'; ctx.fillRect(-21,-7.6,43,1.6);
  ctx.fillStyle='#f8fafc'; ctx.beginPath(); ctx.moveTo(-19.6,-3.4); ctx.lineTo(20.6,-3.4); ctx.lineTo(20.2,-1.9); ctx.lineTo(-19.2,-1.9); ctx.fill();
  ctx.fillStyle='#e2e8f0'; ctx.beginPath(); ctx.arc(10,0.8,1.3,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#7c2d12'; ctx.lineWidth=0.5; ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,0.18)'; ctx.fillRect(-18,-6,36,0.8);
  ctx.restore();
}

// ── Signup source (first-party, no third-party trackers) ──
// Remembers where a visitor first came from, e.g. ?utm_source=reddit, and saves it
// to their account when they sign up, so you can see which channel brings paying users.
function captureSignupSource(){
  try{
    if(localStorage.getItem('qs_source')) return; // keep the first touch
    const p = new URLSearchParams(window.location.search);
    let ref = '';
    try{ const r = document.referrer ? new URL(document.referrer).hostname : ''; ref = r && r !== location.hostname ? r : ''; }catch(e){}
    const src = {
      source:   (p.get('utm_source')   || ref || 'direct').slice(0,60),
      medium:   (p.get('utm_medium')   || '').slice(0,60),
      campaign: (p.get('utm_campaign') || '').slice(0,80),
      landedAt: new Date().toISOString(),
    };
    localStorage.setItem('qs_source', JSON.stringify(src));
  }catch(e){}
}
function getSignupSource(){
  try{
    const src = JSON.parse(localStorage.getItem('qs_source') || 'null');
    if(!src) return { signup_source:'direct' };
    return { signup_source:src.source, signup_medium:src.medium, signup_campaign:src.campaign, first_visit_at:src.landedAt };
  }catch(e){ return { signup_source:'unknown' }; }
}
captureSignupSource();

// ══════════════════════════════════════════
// FIRST-PARTY USAGE EVENTS: the logger (moved from js/events.js so the landing view is counted at once)
// Each browser gets a random visitor id. Events go to our own Supabase table (site_events),
// which the public can only write to. No third parties, no dollar amounts, nothing a visitor types.
// ══════════════════════════════════════════
function QA_user(){ try{ return (typeof currentUser!=='undefined' && currentUser) || null; }catch(e){ return null; } }
const QA = (function(){
  const q=[]; let sent=0, errs=0, flushT=null;
  const store=(k,v)=>{ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(e){ return null; } };
  const sstore=(k,v)=>{ try{ if(v===undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k,v); }catch(e){ return null; } };
  const rid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
  // Do Not Track or Global Privacy Control: nothing is ever sent and no visitor id is made
  const dnt=()=>{ try{ const n=navigator; return n.doNotTrack==='1' || window.doNotTrack==='1' || n.globalPrivacyControl===true; }catch(e){ return false; } };
  // ?notrack=1 marks an owner or team device (qs_notrack_by 'owner'). A visitor's own "Don't count me" is qs_notrack_by 'you' (js/bridge.js, QSC).
  try{ if(new URLSearchParams(location.search).get('notrack')==='1'){ store('qs_notrack','1'); store('qs_notrack_by','owner'); } }catch(e){}
  const off = ()=> dnt() || store('qs_notrack')==='1' || /HeadlessChrome|bot|crawl|spider/i.test(navigator.userAgent||'');
  // The random visitor id. None under Do Not Track, and none while a visitor's own "Don't count me" lasts (that choice deletes it); a new one after they switch counting back on.
  let vid=null;
  function idNow(){ const s=store('qs_vid'); if(s) return (vid=s); if(dnt() || store('qs_notrack_by')==='you') return (vid=null); if(!vid) vid=rid(); store('qs_vid',vid); return vid; }
  idNow();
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
    try{ const u=uidNow(); if(!u || store('qs_notrack')!=='1' || store('qs_notrack_by')==='you' || dnt() || ownerMarked===u) return; ownerMarked=u; const vid=idNow();   // a visitor who chose "Don't count me" is not the owner
      if(typeof SUPABASE_URL==='undefined') return;
      fetch(SUPABASE_URL+'/rest/v1/site_events',{method:'POST',keepalive:true,headers:{'apikey':SUPABASE_ANON,'Authorization':'Bearer '+SUPABASE_ANON,'Content-Type':'application/json','Prefer':'return=minimal'},
        body:JSON.stringify([{vid, sid, name:'owner_mark', props:{u}}])}).catch(()=>{});
    }catch(e){}
  }
  function log(name, props){
    if(off() || sent>300) return;
    sent++;
    props=props||{}; const u=uidNow(); if(u && !props.u) props.u=u;
    q.push({vid:idNow(), sid, name:String(name).slice(0,40), props});
    clearTimeout(flushT); flushT=setTimeout(flush, 4000);
  }
  function flush(){
    if(!q.length || typeof SUPABASE_URL==='undefined') return;
    if(off()){ q.length=0; return; }   // counting was switched off after these were queued: drop them
    const batch=q.splice(0,q.length);
    try{
      fetch(SUPABASE_URL+'/rest/v1/site_events',{method:'POST',keepalive:true,
        headers:{'apikey':SUPABASE_ANON,'Authorization':'Bearer '+SUPABASE_ANON,'Content-Type':'application/json','Prefer':'return=minimal'},
        body:JSON.stringify(batch)}).catch(()=>{});
    }catch(e){}
  }
  return { log, flush, reach, ownerMark, get stage(){return stage;}, t0, newSession, get vid(){ return off()?null:idNow(); }, off };
})();

// ── The first moments on the home page: the visit, the landing view and the first sign of interest, counted before
// the rest of the page's code has loaded, so people who leave fast are counted too ──
(function(){
  const mobile=()=>(window.innerWidth||1000)<=700;
  // Visit (once per tab session)
  if(QA.newSession){
    let src={}; try{ src=JSON.parse(localStorage.getItem('qs_source')||'{}'); }catch(e){}
    const p=new URLSearchParams(location.search);
    let ref=''; try{ const r=document.referrer?new URL(document.referrer).hostname:''; ref=r&&r!==location.hostname?r:''; }catch(e){}
    QA.log('visit',{src:(p.get('utm_source')||ref||src.source||'direct').slice(0,60), med:(p.get('utm_medium')||'').slice(0,40), camp:(p.get('utm_campaign')||'').slice(0,60),
      demo:p.get('demo')||'', dev:mobile()?'mobile':'desktop', back:!!localStorage.getItem('qs_seen')});
    try{ localStorage.setItem('qs_seen','1'); }catch(e){}
  }
  let lp=document.getElementById('landing-page');   // not there yet when this file runs in the head (a visitor with a saved plan)
  const shown=()=>{ if(!lp) lp=document.getElementById('landing-page'); return !!lp && !lp.classList.contains('hidden') && !document.documentElement.classList.contains('qs-returning') && getComputedStyle(lp).display!=='none'; };
  // Landing view: logged now and sent at once. events.js logs it later instead when the landing shows up later (a returning visitor).
  const view=()=>{ if(!window._qsLpView && shown()){ window._qsLpView=true; QA.log('lp_view',{dev:mobile()?'mobile':'desktop', hv:window.QS_HV||'', t:Math.round(performance.now())}); QA.flush(); } };
  if(lp) view(); else window._qsLpViewNow=view;   // run from the head: the first-screen script in index.html calls it once the hero is parsed
  // Engaged: the first hero input focus, chip tap, link or button tap, or scroll past 300px, once per page view. Never what was typed.
  let engaged=false, scrolled=false;
  const engage=how=>{ if(engaged || !shown()) return; engaged=true; QA.log('lp_engage',{how, secs:Math.round((Date.now()-QA.t0)/1000)}); };
  document.addEventListener('focusin',e=>{ const t=e.target; if(t && t.matches && t.matches('input,select,textarea') && t.closest('#landing-page .lp-hero')) engage('input'); },true);
  document.addEventListener('click',e=>{ const t=e.target && e.target.closest && e.target.closest('#landing-page a,#landing-page button,#landing-page [role=button]'); if(!t) return;
    if(t.tagName==='A') return engage('link');
    engage(t.closest('.lpt-chips,.lpp-chips,.lp-mine-types,[role=group]') ? 'chip' : 'button'); },true);
  const onScroll=()=>{ if(scrolled) return; if(!lp) lp=document.getElementById('landing-page'); if(!lp || lp.classList.contains('hidden')) return; const y=Math.max(lp.scrollTop||0, window.scrollY||0); if(y>300){ scrolled=true; QA.reach('scrolled'); engage('scroll'); } };
  document.addEventListener('scroll',onScroll,{capture:true, passive:true});
  // leaving before events.js has loaded: send what is waiting
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden') QA.flush(); });
})();

// ══════════════════════════════════════════
// APP LOADER: signed-out visitors get js/app.js on first need or when idle
// window.QS_APP (index.html head) lists the files in order; window.QS_EAGER is true when they were loaded at once.
// ══════════════════════════════════════════
// Run fn once js/app.js has run (at once if it already has). Code that wraps or calls app functions at load uses this.
function qsAfterApp(fn){
  if(window._qsAppReady){ try{ fn(); }catch(e){ console.warn('after app', e); } return; }
  (window._qsAppHooks=window._qsAppHooks||[]).push(fn);
}
// Called by the app.js script tag's onload, in both modes
function qsAppLoaded(){
  if(window._qsAppReady) return; window._qsAppReady=true;
  const hs=window._qsAppHooks||[]; window._qsAppHooks=[];
  hs.forEach(f=>{ try{ f(); }catch(e){ console.warn('after app', e); } });
}
// Resolves once the app has started up (its init has decided signed in or not), so a queued tap never races it
function qsWhenInit(){
  if(window._qsInitDone) return Promise.resolve();
  return new Promise(res=>{ const t=setTimeout(res, 15000); window.addEventListener('qs:init',()=>{ clearTimeout(t); res(); },{once:true}); });
}
// Resolves once app.css has loaded. Signed-out visitors get it without blocking after the page loads (qsCssStart, index.html head), so the app waits
// for it and never shows unstyled; a tap before then asks for it now. An older page with no QS_CSS had app.css blocking: nothing to wait for.
// A failed app.css counts as done, and 20 s is the last resort.
function qsCssReady(){
  if(window._qsCssOk || !window.QS_CSS) return Promise.resolve();
  try{ if(typeof window.qsCssStart==='function') window.qsCssStart(); }catch(e){}
  return new Promise(res=>{ const t=setTimeout(res, 20000); window.addEventListener('qs:css',()=>{ clearTimeout(t); res(); },{once:true}); });
}
let _qsLoadP=null;
function qsLoadApp(why){
  if(window._qsInitDone) return Promise.resolve();
  if(_qsLoadP) return _qsLoadP;
  const t0=performance.now();
  if(window.QS_EAGER!==false){ _qsLoadP=qsWhenInit(); return _qsLoadP; }   // the files are already on their way
  const L=(window.QS_APP||[]).filter(o=>o && o.src);
  // fetch them all now, run them one after another (Supabase before the app, the app before hunt.js)
  // after a failed try the browser keeps the failure for that address, so a retry asks again with a new one
  const n=window._qsLoadTry||0, addr=o=>n?o.src+(o.src.indexOf('?')<0?'?':'&')+'retry='+n:o.src;
  window._qsLoadDone=window._qsLoadDone||{};
  L.forEach(o=>{ try{ if(window._qsLoadDone[o.src] || document.querySelector('link[data-qs-pre="'+addr(o)+'"]')) return; const l=document.createElement('link'); l.rel='preload'; l.as='script'; l.href=addr(o); if(o.i) l.integrity=o.i; l.dataset.qsPre=addr(o); document.head.appendChild(l); }catch(e){} });
  const one=o=>new Promise((res,rej)=>{
    const s=document.createElement('script'); s.src=addr(o); s.async=false; if(o.i) s.integrity=o.i;
    s.onload=()=>{ if(o.app) qsAppLoaded(); res(); };
    s.onerror=()=>{ s.remove(); if(!o.opt){ window._qsLoadTry=n+1; try{ document.querySelectorAll('link[data-qs-pre]').forEach(l=>l.remove()); }catch(e){} } rej(new Error('load '+o.src)); };
    document.body.appendChild(s);
  });
  _qsLoadP=(async()=>{
    await qsCssReady();
    for(const o of L){ if(window._qsLoadDone[o.src]) continue;
      if(o.opt){   // an extra (hunt.js): the app starts without it, and it gets one more try a little later
        one(o).then(()=>{ window._qsLoadDone[o.src]=1; }).catch(()=>{ setTimeout(()=>{ const s=document.createElement('script'); s.src=o.src+(o.src.indexOf('?')<0?'?':'&')+'retry=x'; s.onload=()=>{ window._qsLoadDone[o.src]=1; }; s.onerror=()=>s.remove(); document.body.appendChild(s); },5000); });
        continue; }
      await one(o); window._qsLoadDone[o.src]=1; }
    await qsWhenInit();
    try{ QA.log('app_load',{why:String(why||'').slice(0,20), ms:Math.round(performance.now()-t0), at:Math.round(performance.now())}); }catch(e){}
  })();
  _qsLoadP.catch(()=>{ _qsLoadP=null; });   // a failed file can be tried again on the next tap
  return _qsLoadP;
}
// A tap that needs the app before it has loaded: show it is working, then do exactly that tap once the app is ready.
// Only the latest tap is kept. Taps to sign in or sign up are dropped if the app finds the person is already signed in.
function qsBusy(el, on){ if(!el) return; try{ if(on){ el.classList.add('qs-wait'); el.setAttribute('aria-busy','true'); } else { el.classList.remove('qs-wait'); el.removeAttribute('aria-busy'); } }catch(e){} }
function qsTapEl(){ try{ const e=window.event, t=e && e.target; return (t && t.closest) ? t.closest('button,a,[role=button],input[type=button],input[type=submit]') : null; }catch(e){ return null; } }
function qsLoadNote(){
  let n=document.getElementById('qs-load-note');
  if(!n){ n=document.createElement('div'); n.id='qs-load-note'; n.className='qs-load-note'; n.setAttribute('role','alert');
    n.textContent='Could not load the app. Check your connection, then tap again.'; document.body.appendChild(n); }
  n.hidden=false; clearTimeout(n._t); n._t=setTimeout(()=>{ n.hidden=true; },6000);
}
function qsQueue(name, self, args, el){
  const p={name, self, args:Array.prototype.slice.call(args||[]), el:el||qsTapEl(), ev:window.event};
  const prev=window._qsPend; if(prev && prev.el && prev.el!==p.el) qsBusy(prev.el,false);
  window._qsPend=p; qsBusy(p.el,true);
  qsLoadApp('tap:'+name).then(()=>{
    if(window._qsPend!==p) return; window._qsPend=null; qsBusy(p.el,false);
    if(/^(lpShowSignup|showSignIn|lpWbSignIn|lpTrySave|lpMineSave|heroPrimary)$/.test(name) && typeof currentUser!=='undefined' && currentUser && !currentUser.isDemo) return;
    const fn=window[name]; if(typeof fn!=='function' || fn._qsStub){ console.warn('no app function', name); return; }
    window._qsReplayEv=p.ev;   // events.js reads where the tap was from it
    try{ fn.apply(p.self, p.args); }catch(e){ console.warn('replay', name, e); } finally{ window._qsReplayEv=null; }
  }).catch(e=>{ console.warn('app load', e); if(window._qsPend===p){ window._qsPend=null; qsBusy(p.el,false); qsLoadNote(); } });
}
// App functions the landing page calls straight from its buttons: until app.js replaces them, they queue the tap
['showSignIn','showTerms','showPrivacy','qsOpenHeld','lpWbSignIn'].forEach(n=>{
  if(typeof window[n]==='function') return;
  const f=function(){ return qsQueue(n, this, arguments); }; f._qsStub=true; window[n]=f;
});
// Landing functions that reach into the app: wrapped once landing.js has run (events.js calls this; DOMContentLoaded is the fallback)
function qsGuardLanding(){
  if(window._qsAppReady || window._qsGuarded) return; window._qsGuarded=true;
  ['lpShowSignup','lpTryDemo','lpOpenWorld'].forEach(n=>{
    const f=window[n]; if(typeof f!=='function' || f._qsGuard) return;
    const g=function(){ if(window._qsInitDone) return f.apply(this,arguments); return qsQueue(n, this, arguments); };
    g._qsGuard=true; window[n]=g;
  });
}
// Taps made before the landing scripts ran (kept by index.html): do them now, after lpTryInit and the other first-screen setup
qsDomReady(()=>{ window._qsLanded=true; setTimeout(()=>{ const L=window._qsEarly||[]; window._qsEarly=[]; L.forEach(b=>{ try{ if(b.isConnected && !b.disabled) b.click(); }catch(e){} }); },45); });
// Safety net for any other inline onclick that names a function the page does not have yet: wait for the app, then click again
function qsNeedsApp(el){
  const a=el && el.getAttribute && el.getAttribute('onclick'); if(!a) return false;
  const ids=[]; a.replace(/(^|[^\w$.])([A-Za-z_$][\w$]*)\s*\(/g,(m,p,n)=>{ ids.push(n); return m; });
  return ids.some(n=>!/^(return|if|try|catch|function|typeof|event|this|document|window|setTimeout)$/.test(n) && typeof window[n]!=='function');
}
if(window.QS_EAGER===false){
  document.addEventListener('click',e=>{
    if(window._qsInitDone) return;
    const el=e.target && e.target.closest && e.target.closest('[onclick]'); if(!el || !qsNeedsApp(el)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const p={el}; window._qsPend=p; qsBusy(el,true);
    qsLoadApp('net').then(()=>{ if(window._qsPend!==p) return; window._qsPend=null; qsBusy(el,false); if(el.isConnected) el.click(); })
      .catch(()=>{ if(window._qsPend===p){ window._qsPend=null; qsBusy(el,false); qsLoadNote(); } });
  }, true);
  // start fetching the app as soon as a finger or pointer heads for a button that needs it
  const warm=e=>{ try{ if(window._qsInitDone) return; const el=e.target && e.target.closest && e.target.closest('[onclick],#lp-hero-primary,#lp-hero-secondary');
    if(el && (/lpShowSignup|lpTryDemo|lpOpenWorld|showSignIn|heroPrimary|heroSecondary|lpTrySave|lpMineSave/.test(el.getAttribute('onclick')||'') || el.id==='lp-hero-primary' || el.id==='lp-hero-secondary' || qsNeedsApp(el))) qsLoadApp('warm').catch(()=>{}); }catch(err){} };
  ['pointerdown','mouseover','focusin'].forEach(t=>document.addEventListener(t, warm, {capture:true, passive:true}));
  // otherwise, when the browser is idle a little after the page has loaded
  const idle=()=>{ const go=()=>qsLoadApp('idle').catch(()=>{}); if('requestIdleCallback' in window) requestIdleCallback(go,{timeout:4000}); else setTimeout(go,1000); };
  if(document.readyState==='complete') setTimeout(idle,2500); else window.addEventListener('load',()=>setTimeout(idle,2500),{once:true});
  document.addEventListener('DOMContentLoaded', qsGuardLanding);
}
