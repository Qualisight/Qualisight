// Qualisight landing.js: moved out of index.html on 2026-12-08 so the page HTML stays small for search crawlers.
// Loaded with a normal (blocking) <script src> at the same spot, so it runs in exactly the same order as before.

// ── LANDING PAGE ──
function lpShowSignup(){
  if(window._qsHeld && typeof qsOpenHeld==='function'){ qsOpenHeld('signup'); return; }   // already signed in: open the app instead
  try{ lpCarryFlush(); }catch(e){}   // a number typed a moment ago is saved before the form names it
  document.getElementById('landing-page').classList.add('hidden');
  document.getElementById('auth-screen').style.display='flex';
  showCreate();
}
// ── Investments page: tabs ──
function ivTab(t, quiet){
  const pg=document.getElementById('page-investments'); if(!pg) return;
  if(!['grove','holdings','analysis','trades'].includes(t)) t='holdings';   // Holdings first; the grove is one tap away
  pg.dataset.ivtab=t; try{ sessionStorage.setItem('qs_ivtab',t); }catch(e){}
  pg.querySelectorAll('.iv-tabs button').forEach(b=>{ const on=b.dataset.t===t; b.classList.toggle('on',on); b.setAttribute('aria-selected',on?'true':'false'); b.tabIndex=on?0:-1; });
  if(t==='trades') document.getElementById('iv-trades')?.classList.add('open');
  if(t==='grove'){ try{ groveSize(); groveStart(); }catch(e){} }
  if(t==='analysis'){ try{ ivAnalysisRender(); if(currentUser && !currentUser.isDemo && Date.now()-(_grove.priceSyncedAt||0)>4.5*60e3) groveSyncPrices().then(()=>ivAnalysisRender()).catch(()=>{}); }catch(e){ console.warn('analysis', e); } }
  if(!quiet){ const bar=pg.querySelector('.iv-tabs'); if(bar && bar.getBoundingClientRect().top<0) window.scrollTo({top:bar.getBoundingClientRect().top+window.scrollY-70}); try{ if(typeof QA!=='undefined') QA.log('iv_tab',{t}); }catch(e){} }
}
// ── Live: market hours and new prices while the page is open ──
function ivToday(){
  const day=groveMarketDay(); let base=0, now=0, n=0;
  (state.portfolio||[]).forEach(h=>{ const sh=+h.shares||0, p=+h.price||0; if(!(sh>0)||!(p>0)) return;
    const m=h.marks||[]; let prev=null; for(let i=m.length-1;i>=0;i--){ if(m[i][0]<day){ prev=m[i][1]; break; } }
    if(!(prev>0)) return; const fx=hFx(h); base+=sh*prev*fx; now+=sh*p*fx; n++; });
  return n ? {chg:now-base, pct:base>0?(now-base)/base*100:0, n} : null;
}
function ivMarketOpen(){
  try{ const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Toronto',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date());
    const g=k=>(p.find(x=>x.type===k)||{}).value; const mins=(+g('hour'))*60+(+g('minute'));
    return !['Sat','Sun'].includes(g('weekday')) && mins>=570 && mins<960; }catch(e){ return false; }
}
function ivLastPriceTime(){ let t=0; (state.portfolio||[]).forEach(h=>{ const x=Date.parse(h.lastRefreshed||''); if(x>t) t=x; }); return t; }
// The header no longer leads with today's move: a calm page, and "today" is never the headline number.
// What is left of this is keeping the one-line price note fresh.
function ivTodayRender(){ const el=document.getElementById('iv-today'); if(el && el.innerHTML) el.innerHTML=''; try{ ivPriceNoteRender(); }catch(e){} }

// ══════════════════════════════════════════
// INVESTMENTS HEADER: total value, since your last visit, one chart, where the money came from
// ══════════════════════════════════════════
const _ivh={range:'1y', base:null, visitAt:0, stored:false, uid:undefined, scrub:false, sig:'', S:null, ch:null};
const IV_RANGES={'1m':30,'1y':365,'all':100000};
// money as plain text (safe in aria-labels): CA$ by default, cents only under $1,000, a real minus sign
function ivM(n,o){ o=o||{}; const v=+n||0, a=Math.abs(v), c=o.cents!=null?o.cents:a<1000;
  const r=c?Math.round(a*100)/100:Math.round(a);
  return (v<0&&r>0?'−':'')+(o.cur!=null?o.cur:'CA$')+r.toLocaleString('en-CA',{minimumFractionDigits:c?2:0,maximumFractionDigits:c?2:0}); }
function ivSM(n,o){ const v=+n||0; return (v<0?'−':'+')+ivM(Math.abs(v),o); }
function ivSP(p){ return (p<0?'−':'+')+Math.abs(p).toFixed(1)+'%'; }
function ivUD(v){ return v<0?'down':'up'; }
function ivAr(v){ return v<0?'▼':'▲'; }
function ivCompact(n){ const a=Math.abs(n); return a>=1e6?'$'+(n/1e6).toFixed(a>=1e7?0:1)+'M':a>=1e4?'$'+(n/1e3).toFixed(Math.round(n/100)%10?1:0)+'k':a>=1e3?'$'+(n/1e3).toFixed(1)+'k':a>=10?'$'+Math.round(n):'$'+n.toFixed(2); }
function ivWhen(t){ const d=new Date(t), o={month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}; if(d.getFullYear()!==new Date().getFullYear()) o.year='numeric'; return d.toLocaleString('en-CA',o); }
function ivDayToDate(d){ const t=new Date(); t.setHours(12,0,0,0); return new Date(t.getTime()-(groveMarketDay()-d)*864e5); }
function ivDateLbl(dt,yr){ return dt.toLocaleDateString('en-CA',yr?{month:'short',day:'numeric',year:'numeric'}:{month:'short',day:'numeric'}); }
function ivValidH(){ const ids=new Set((state.accounts||[]).map(a=>a.id)); return (state.portfolio||[]).filter(h=>h && hNum(h.shares)>0 && h.accountId && ids.has(h.accountId)); }
function ivTotals(){
  const H=ivValidH(), usd=H.filter(h=>hCur(h)==='USD');
  return {H, mv:H.reduce((s,h)=>s+hMV(h),0), put:H.reduce((s,h)=>s+hBV(h),0), gs:qsGainSums(H), usd, usdPaidUsd:usd.filter(h=>costCurOf(h)==='USD').length};
}
// ── Stale prices: older than one trading day (weekends, New Year's Day, Christmas and Boxing Day have no close) ──
function ivIsTradeDay(dt){ const w=dt.getDay(), md=(dt.getMonth()+1)*100+dt.getDate(); return w>0 && w<6 && ![101,1225,1226].includes(md); }
function ivStaleCut(){
  let p=null; try{ p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()); }catch(e){}
  const g=k=>+((p||[]).find(x=>x.type===k)||{}).value;
  const d=p?new Date(g('year'),g('month')-1,g('day'),12):new Date(), hr=p?g('hour'):12;
  if(!(ivIsTradeDay(d) && hr>=16)){ do{ d.setDate(d.getDate()-1); }while(!ivIsTradeDay(d)); }   // the newest day with a close
  do{ d.setDate(d.getDate()-1); }while(!ivIsTradeDay(d));                                     // one trading day of grace
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function ivIsStale(day){ return !!day && String(day).slice(0,10) < ivStaleCut(); }
function ivStaleTag(day){ return `<span class="iv-stale" title="This price has not updated in more than one trading day">Stale · ${escHtml(ivDayLabel(day))}</span>`; }

// ── Since your last visit: state.ivSeen = {t, v, c, f: US$ rate, h:{key:[shares, value in CA$]}} ──
// Each holding is compared with itself, so a holding added, removed or bought more of since then counts as money in or out
// at today's price, and an exchange-rate move is part of the market move. Answering the currency question changes neither.
function ivHKey(h){ return String(h.accountId||'')+'|'+String(h.ticker||h.name||'').toUpperCase(); }
function ivSeenSnap(T){ const m={}; T.H.forEach(h=>{ const k=ivHKey(h), o=m[k]||(m[k]=[0,0]); o[0]+=hNum(h.shares); o[1]+=hMV(h); });
  Object.keys(m).forEach(k=>{ m[k]=[+m[k][0].toFixed(8), Math.round(m[k][1]*100)/100]; }); return m; }
function ivSeenOk(b){ return !!b && isFinite(b.t) && b.t>1.6e12 && b.t<=Date.now()+864e5 && isFinite(b.v) && b.v>0 && b.h && typeof b.h==='object'; }
// A new visit starts after 4 hours away, or on a new day after at least 30 minutes away. Anything shorter (a look at the bank app, a reload,
// another page) is the same visit, so the comparison stays. state.ivVisit is what this visit is compared with; null: the first visit ever.
const IV_VISIT_GAP=4*36e5, IV_VISIT_DAYGAP=30*60e3;
function ivNewVisit(last, now){ const gap=now-last; return !(gap>=0) || gap>=IV_VISIT_GAP || (gap>=IV_VISIT_DAYGAP && new Date(last).toDateString()!==new Date(now).toDateString()); }
function ivVisitStart(){
  const now=Date.now(), seen=ivSeenOk(state.ivSeen)?state.ivSeen:null, v=state.ivVisit, copy=x=>JSON.parse(JSON.stringify(x));
  let base=null;
  if(seen){ if(v===undefined || ivNewVisit(seen.t, now)) base=copy(seen); else base=ivSeenOk(v)?copy(v):null; }
  if(!window._lpSandbox && currentUser && !currentUser.isDemo) state.ivVisit=base;
  _ivh.visitAt=now; _ivh.stored=false; _ivh.uid=currentUser&&currentUser.id; _ivh.st=state; _ivh.base=base;
}
function ivSeenStore(why, at){
  if(window._lpSandbox || typeof currentUser==='undefined' || !currentUser || currentUser.isDemo) return;
  const T=ivTotals(); if(!T.H.length || !(T.mv>0)) return;
  if(state.ivVisit===undefined) state.ivVisit=_ivh.base||null;
  state.ivSeen={t:at||Date.now(), v:Math.round(T.mv*100)/100, c:Math.round(T.gs.bv*100)/100, f:qsFxRate(), h:ivSeenSnap(T)};
  _ivh.stored=true; try{ save(); }catch(e){}
  try{ QA.log('iv_seen_saved',{why}); }catch(e){}
}
// by: each ticker's own part of the move. atNow: some of the money in or out is counted at today's price, because no buy was logged for it.
function ivSinceCalc(b,T){
  const now=ivSeenSnap(T), by={}, usd={}; let move=0, flow=0, base=0, atNow=false, fxOnly=+b.f>0;
  T.H.forEach(h=>{ if(hCur(h)==='USD') usd[ivHKey(h)]=1; });
  const add=(k,d)=>{ const t=k.slice(k.indexOf('|')+1); by[t]=(by[t]||0)+d; };
  new Set([...Object.keys(now),...Object.keys(b.h)]).forEach(k=>{
    const a=b.h[k], n=now[k];
    if(!a || !(a[1]>0)){ if(n){ const c=ivLoggedCost(T,k,n[0],b.t); if(c==null){ atNow=true; flow+=n[1]; } else { flow+=c; move+=n[1]-c; add(k,n[1]-c); } } return; }   // new since then: money in
    if(!n){ flow-=a[1]; atNow=true; return; }                    // gone since then: money out
    const px=n[0]>0?n[1]/n[0]:0, dSh=n[0]-a[0]; let f=dSh*px;    // bought or sold more: what the logged buys cost, else at today's price
    if(Math.abs(dSh)>1e-7){ const c=dSh>0?ivLoggedCost(T,k,dSh,b.t):null; if(c==null) atNow=true; else f=c; }
    if(a[0]>0 && Math.abs(px-a[1]/a[0]*(usd[k]?qsFxRate()/b.f:1))*n[0] > 0.02+n[1]*2e-5) fxOnly=false;   // its own price moved, not only the exchange rate
    const m=(n[1]-a[1])-f; flow+=f; move+=m; base+=a[1]; add(k,m); });
  return {move, flow, atNow, fxOnly, pct:base>0?move/base*100:null, by:Object.keys(by).map(t=>({t, d:by[t]})).sort((x,y)=>Math.abs(y.d)-Math.abs(x.d))};
}
// what the newest logged buys of a holding cost, in C$, when they are exactly the shares added since then and dated since then. Else null.
function ivLoggedCost(T,k,sh,since){
  const from=ivIsoOf(new Date(since)), L=[]; T.H.forEach(h=>{ if(ivHKey(h)===k && Array.isArray(h.lots)) h.lots.forEach(l=>L.push([h,l])); });
  let left=sh, c=0; for(let i=L.length-1;i>=0 && left>1e-6;i--){ const [h,l]=L[i]; if(!l || !l.d || l.d<from) return null; left-=hNum(l.sh); c+=ivLotCad(h,l); }
  return Math.abs(left)<=1e-6 ? c : null;
}
function ivIsoOf(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
// what one saved buy cost in C$, at the exchange rate saved with it
function ivLotCad(h,l){ return hNum(l&&l.sh)*hNum(l&&l.px)*(((l&&l.cur)||costCurOf(h))==='USD' ? (qsFxOk(l.fx)?+l.fx:hCostFx(h)) : 1); }
// a US$ buy with no exchange rate anywhere yet
function ivNoFx(h,l){ try{ return ((l&&l.cur)||costCurOf(h))==='USD' && !qsFxOk(l&&l.fx) && !(qsFxRate()>0); }catch(e){ return false; } }
function ivOnPage(){ const p=document.getElementById('page-investments'); return !!(p && p.classList.contains('active')); }
qsAfterApp(function(){   // [L2] wraps an app function, so it waits for js/app.js
  const _sp=showPage;
  showPage=function(id){
    const was=ivOnPage();
    if(was && id!=='investments'){ try{ ivSeenStore('leave'); }catch(e){} try{ asClose(); }catch(e){} }
    const r=_sp.apply(this,arguments);
    if(id==='investments' && !was && ivOnPage()){ ivVisitStart(); try{ ivHeaderRender(); }catch(e){} }
    return r;
  };
  document.addEventListener('visibilitychange',()=>{ try{ if(document.hidden && ivOnPage()) ivSeenStore('hide'); else if(!document.hidden && ivOnPage()){ ivVisitStart(); ivHeaderRender(); } }catch(e){} });
  window.addEventListener('pagehide',()=>{ try{ if(ivOnPage()) ivSeenStore('leave'); }catch(e){} });
  // a computer that slept with the page open wakes up without any page event: a long gap between two ticks starts a new visit
  setInterval(()=>{ try{ const n=Date.now(), was=_ivh.tick||n; _ivh.tick=n; if(n-was>=IV_VISIT_DAYGAP && ivOnPage() && ivNewVisit(was,n)){ ivSeenStore('wake', was); ivVisitStart(); ivHeaderRender(); return; }
    if(ivOnPage() && !document.hidden && !_ivh.stored && _ivh.visitAt && Date.now()-_ivh.visitAt>=10*60e3) ivSeenStore('10min'); }catch(e){} }, 60e3);
});
// "What moved it": the change since the last visit, the holdings behind most of it, and the money added. Facts only, never a reason.
function ivSinceHtml(T){
  if(currentUser && currentUser.isDemo) return `<span class="ivhd-since-l">Sample prices for the demo. With your own holdings, this line shows how your total changed since your last visit, and what moved it.</span>`;
  const b=_ivh.base;
  if(!ivSeenOk(b)) return `<span class="ivhd-since-l">Next time you visit, you will see here how your total changed.</span>`;
  const bd=new Date(b.t), today=bd.toDateString()===new Date().toDateString();
  const when=today?bd.toLocaleTimeString('en-CA',{hour:'numeric',minute:'2-digit'})+' today':ivDateLbl(bd, bd.getFullYear()!==new Date().getFullYear());
  const {move,flow,pct,by,atNow,fxOnly}=ivSinceCalc(b,T), m0=v=>ivSM(v,{cents:Math.abs(v)<10});
  const typed=T.gs.named && !T.gs.known && !T.gs.skip && !T.gs.unknown, still=Math.abs(move)<0.5 && !by.some(x=>Math.abs(x.d)>=0.5);
  const added=Math.abs(flow)>=0.5 ? `You ${flow>0?'added':'took out'} ${ivB0(Math.abs(flow))}${atNow?', at today\'s prices':''}.` : '';
  const lab=`<span class="ivhd-since-l">Since <span class="iv-sr">your last visit, </span>${escHtml(when)}:</span>`;
  if(still) return `${lab} <b class="ivhd-flat">${typed?'these are the amounts you typed':'prices have not changed'}.</b>${added?`<span class="ivhd-since-add">${added}</span>`:''}`;
  if(fxOnly && !typed) return `${lab} <b class="ivhd-flat">prices have not changed.</b><span class="ivhd-since-add">The US dollar exchange rate moved your total by ${m0(move)}.${added?' '+added:''}</span>`;
  let most='';
  if(new Set(T.H.map(h=>String(h.ticker||h.name||'').toUpperCase())).size>1){
    const same=by.filter(x=>x.d*move>0 && Math.abs(x.d)>=0.5), other=by.filter(x=>x.d*move<0).reduce((t,x)=>t+Math.abs(x.d),0), top=[]; let sum=0;
    for(const x of same){ if(top.length>=3 || sum>Math.abs(move)*0.6) break; top.push(x); sum+=Math.abs(x.d); }
    const isMost=Math.abs(move)>=0.5 && top.length && sum>Math.abs(move)/2 && other<Math.abs(move)/2, L=isMost?top:by.filter(x=>Math.abs(x.d)>=0.5).slice(0,2);
    if(L.length) most=`${isMost?'Most of it':'Biggest moves'}: ${L.map(x=>`${escHtml(x.t)} ${m0(x.d)}`).join(', ')}. `;
  }
  const head=Math.abs(move)<0.5?`<b class="ivhd-flat">about the same.</b>`
    :`<b class="${ivUD(move)}"><i class="iv-ar" aria-hidden="true">${ivAr(move)}</i> ${move<0?'down':'up'} ${ivM(Math.abs(move))}${pct!=null&&isFinite(pct)?` (${ivSP(pct)})`:''}</b>`;
  return `${lab} ${head}<span class="ivhd-since-add">${most}${added||'You added CA$0.'}</span>`;
}

// ── Saved history for the chart: one point per day you visit, state.ivDaily = [[day, value, put in], ...] ──
function ivRecordDay(T){
  if(window._lpSandbox || !currentUser || currentUser.isDemo || !T.H.length || !(T.mv>0)) return;
  if(T.H.some(h=>h.priceSymbol || h.priceDay) && !_grove.priceSyncedAt) return;   // wait until this visit's prices are in
  const day=groveMarketDay(), v=Math.round(T.mv*100)/100, c=ivPutIn(T)==null?null:Math.round(ivPutIn(T)*100)/100;
  const L=Array.isArray(state.ivDaily)?state.ivDaily:(state.ivDaily=[]), last=L[L.length-1];
  if(last && last[0]===day){ last[1]=v; last[2]=c; return; }
  L.push([day,v,c]); while(L.length>400) L.shift();
  try{ save(); }catch(e){}
}
// what you put in, the same number as "You put in" below the chart. Null while a holding is unpriced or waits for its currency.
function ivPutIn(T){ return (T.gs.unknown+T.gs.skip)>0 ? null : T.gs.bv+(T.gs.namedV||0); }   // amounts tracked by name count as put in
// The chart's one line: points saved on the days you visited, joined to what is worked out from daily closing prices. The worked-out
// parts (before the first saved day, and gaps of 5 days or more) keep the shape of the prices and are scaled to meet the saved totals at
// each end, so a buy never shows up as a jump in the past. Points are [day, value, put in or null, 1 when worked out].
// state.ivPre = [[day, value], ...] keeps the part before the first saved day, because prices older than about 4 months are not kept.
function ivPrePoints(a0,R,n){
  const S=(Array.isArray(state.ivPre)?state.ivPre:[]).filter(p=>Array.isArray(p) && isFinite(p[0]) && p[1]>0 && p[0]<a0[0]), r0=R.get(a0[0]), C=[];
  if(r0>0) R.forEach((v,d)=>{ if(d<a0[0] && v>0) C.push([d, Math.round(v*a0[1]/r0*100)/100]); });
  if(C.length && (!S.length || C[0][0]<S[0][0] || (n<3 && C[0][0]===S[0][0]))){ if(!window._lpSandbox) state.ivPre=C.slice(-200); return C; }
  return S;
}
function ivJoined(T){
  const today=groveMarketDay(), demo=!!(currentUser && currentUser.isDemo), A=[];
  const daily=(Array.isArray(state.ivDaily)?state.ivDaily:[]).filter(p=>Array.isArray(p) && isFinite(p[0]) && p[1]>0 && p[0]<today).sort((a,b)=>a[0]-b[0]);
  const first=daily.length?daily[0][0]:Infinity;
  if(!demo){
    const now=new Date(), thisMonth=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0'), hist=(state.grove&&state.grove.history)||{};
    Object.keys(hist).sort().forEach(k=>{ const r=hist[k]; if(k>=thisMonth || !r || !(r.v>0)) return;
      const [y,m]=k.split('-').map(Number), end=new Date(y,m,0,12), d=today-Math.round((Date.now()-end.getTime())/864e5);
      if(d<first) A.push([d,+r.v,null,0]); });   // the grove's monthly record counts put-in differently, so no grey line from it
    daily.forEach(p=>A.push([p[0],+p[1],p[2]>0?+p[2]:null,0]));
  }
  const H=ivaHoldings(), R=new Map(H.some(h=>(h.marks||[]).length>1)?ivaSeries(H,100000):[]);
  if(!A.length) return {mode:R.size>1?'rebuilt':'none', pts:[...R].map(([d,v])=>[d,v,null,1])};   // nothing saved before today
  A.push([today,T.mv,ivPutIn(T),0]);
  const P=ivPrePoints(A[0],R,daily.length).map(p=>[p[0],p[1],null,1]);
  A.forEach((p,i)=>{ const q=i?A[i-1]:null;
    if(q && p[0]-q[0]>=5 && R.get(p[0])>0){ const rb=p[1]/R.get(p[0]), ra=R.get(q[0])>0?q[1]/R.get(q[0]):rb;
      for(let d=q[0]+1; d<p[0]; d++){ const v=R.get(d); if(v>0) P.push([d, v*(ra+(rb-ra)*(d-q[0])/(p[0]-q[0])), null, 1]); } }
    P.push(p); });
  return {mode:'saved', pts:P};
}
function ivSeries(range,T){
  const J=ivJoined(T), from=groveMarketDay()-IV_RANGES[range]; let P=J.pts.filter(p=>p[0]>=from);
  if(J.mode==='saved' && P.length<J.pts.length && P.length && P[0][0]-from>0){   // the range starts between two points: begin the line where it crosses
    const b=P[0], a=J.pts[J.pts.length-P.length-1]; P=[[from, a[1]+(b[1]-a[1])*(from-a[0])/(b[0]-a[0]), null, 1], ...P]; }
  const S=P.filter(p=>!p[3]);
  return {mode:P.length<2?'none':J.mode, pts:P, put:S.length>0 && S.some((p,i)=>i<S.length-1 && p[2]>0) && S[S.length-1][2]>0};
}
function ivRange(r){ if(!IV_RANGES[r]) return; _ivh.range=r; _ivh.sig=''; try{ QA.log('iv_chart_range',{r}); }catch(e){} ivChartRender(ivTotals(),true); }
function ivNiceTicks(lo,hi){ const raw=(hi-lo)/3||1, mag=Math.pow(10,Math.floor(Math.log10(raw))), st=[1,2,2.5,5,10].map(x=>x*mag).find(x=>x>=raw)||raw, out=[]; for(let v=Math.ceil(lo/st)*st; v<=hi+1e-9; v+=st) out.push(v); return out; }
function ivChartRender(T, force){
  const box=document.getElementById('ivhd-chart'); if(!box) return;
  if(_ivh.scrub && !force) return;
  const S=ivSeries(_ivh.range,T);
  const sig=_ivh.range+'|'+S.mode+'|'+S.pts.map(p=>p[0]+':'+Math.round(p[1])+':'+Math.round(p[2])).join(',');
  if(!force && sig===_ivh.sig && box.firstChild) return; _ivh.sig=sig; _ivh.S=S;
  const seg=`<div class="ivhd-seg" role="group" aria-label="Chart range">${[['1m','1M'],['1y','1Y'],['all','All']].map(([k,l])=>`<button type="button" class="${_ivh.range===k?'on':''}" aria-pressed="${_ivh.range===k}" onclick="ivRange('${k}')">${l}</button>`).join('')}</div>`;
  const pts=S.pts, n=pts.length;
  if(n<2){ _ivh.ch=null; box.innerHTML=`<div class="ivhd-chart-top"><div class="ivhd-read"><span class="d">Value over time</span></div>${seg}</div><div class="ivhd-chart-empty">${T && T.gs && T.gs.named && !T.gs.known && !T.gs.skip && !T.gs.unknown ? 'Your chart fills in day by day, from the amounts you typed.' : 'Your chart fills in as prices are saved each day.'}</div>`; return; }
  // the grey "put in" line is drawn only when it is near the value: far away, it would squash the shape of the prices into a flat line
  const vv=pts.map(p=>p[1]).filter(x=>x>0), pv=pts.map(p=>p[2]).filter(x=>x>0), vlo=Math.min(...vv), vhi=Math.max(...vv), room=Math.max(vhi-vlo, vhi*0.02);
  const drawPut=!!S.put && Math.min(...pv)>=vlo-room*0.8 && Math.max(...pv)<=vhi+room*0.8;
  const W=640, H=200, vals=drawPut?vv.concat(pv):vv, saved=pts.filter(p=>!p[3]), mixed=saved.length>0 && saved.length<n;
  let lo=Math.min(...vals), hi=Math.max(...vals); if(hi-lo<hi*0.02){ lo*=0.985; hi*=1.015; }
  const pad=(hi-lo)*0.12; lo=Math.max(0,lo-pad); hi=hi+pad;
  const t0=pts[0][0], t1=pts[n-1][0], X=d=>t1>t0?(d-t0)/(t1-t0)*W:W, Y=v=>H-(v-lo)/(hi-lo)*H;
  _ivh.ch={pts,X,Y,W,H,put:drawPut};
  const ticks=ivNiceTicks(lo,hi).filter(v=>v>lo && v<hi);
  const grid=ticks.map(v=>`<line x1="0" x2="${W}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="g" vector-effect="non-scaling-stroke"/>`).join('');
  const ylab=ticks.map(v=>`<span style="top:${(Y(v)/H*100).toFixed(2)}%">${ivCompact(v)}</span>`).join('');
  const line=pts.map((p,i)=>`${i?'L':'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('');
  // the worked-out parts are drawn lighter than the parts between two saved days
  let own='', est='', pen=null; if(mixed) for(let i=1;i<n;i++){ const e=pts[i][3]||pts[i-1][3]?1:0, a=pts[i-1], b=pts[i], seg1=(pen===e?'':`M${X(a[0]).toFixed(1)} ${Y(a[1]).toFixed(1)}`)+`L${X(b[0]).toFixed(1)} ${Y(b[1]).toFixed(1)}`; if(e) est+=seg1; else own+=seg1; pen=e; }
  let put=''; if(drawPut) pts.filter(p=>p[2]>0).forEach((p,i)=>{ const x=X(p[0]).toFixed(1), y=Y(p[2]).toFixed(1); put+=i?`H${x}V${y}`:`M${x} ${y}`; });   // steps: money goes in on a day, not gradually
  const dots=S.mode==='saved'&&saved.length<=40?saved.map(p=>`<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="2.4" class="pt"/>`).join(''):'';
  const d0=ivDayToDate(t0), long=(t1-t0)>200, from=groveMarketDay()-IV_RANGES[_ivh.range];
  const startL=(t0>from+3?'Since ':'')+ivDateLbl(d0, long || d0.getFullYear()!==new Date().getFullYear());
  const early=mixed && pts[0][3], gaps=mixed && pts.some((p,i)=>p[3] && pts.slice(0,i).some(q=>!q[3]));
  const lined=`worked out from your holdings and each day's closing price`;
  const note=S.mode==='rebuilt'?'This uses what you hold now, at each day\'s closing price. Your own history, with what you put in, fills in as your total is saved each day you visit.'
    :`${dots?'Dots are days your total was saved.':`The ${mixed?'brighter ':''}line joins the days your total was saved.`} ${early&&!gaps?`The lighter line before ${escHtml(ivDateLbl(ivDayToDate(saved[0][0])))} is ${lined}. `:mixed?`The lighter parts are ${lined}. `:''}${drawPut?'The grey line is what you put in.':S.put?'':'What you put in shows once every holding has a price and a currency.'}`;
  const first=pts[0], last=pts[n-1];
  box.innerHTML=`<div class="ivhd-chart-top"><div class="ivhd-read" id="ivhd-read" aria-live="polite"></div>${seg}</div>
    <div class="ivc" id="ivc" tabindex="0" role="group" aria-roledescription="chart" aria-label="Chart of your total value${drawPut?' and what you put in':''}, in Canadian dollars, from ${escHtml(ivDateLbl(d0,true))} to today. Value went from ${ivM(first[1])} to ${ivM(last[1])}. Use the left and right arrow keys to read each day.">
      <div class="ivc-plot" id="ivc-plot"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="ivc-g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4ade80" stop-opacity="0.32"/><stop offset="1" stop-color="#4ade80" stop-opacity="0"/></linearGradient></defs>
        ${grid}<path d="${line}L${X(t1).toFixed(1)} ${H}L${X(t0).toFixed(1)} ${H}Z" fill="url(#ivc-g)"/>
        ${put?`<path d="${put}" class="c" vector-effect="non-scaling-stroke"/>`:''}${mixed?`<path d="${est}" class="v e" vector-effect="non-scaling-stroke"/><path d="${own}" class="v" vector-effect="non-scaling-stroke"/>`:`<path d="${line}" class="v" vector-effect="non-scaling-stroke"/>`}${dots}</svg>
        <div class="ivc-x" id="ivc-x" hidden><i class="v"></i><i class="c"></i></div></div>
      <div class="ivc-y" aria-hidden="true">${ylab}</div>
    </div>
    <div class="ivc-foot"><span>${escHtml(startL)}</span><span class="ivc-hint">Press and drag to read a day</span><span>Today</span></div>
    <p class="ivc-note">${note}</p>`;
  ivReadShow(n-1); ivScrubBind();
}
function ivReadShow(i){
  const ch=_ivh.ch, el=document.getElementById('ivhd-read'); if(!ch||!el) return; const p=ch.pts[i]; if(!p) return;
  const isToday=i===ch.pts.length-1, dt=ivDayToDate(p[0]);
  el.innerHTML=`<span class="d">${isToday?'Today':escHtml(ivDateLbl(dt, dt.getFullYear()!==new Date().getFullYear()))}</span><span class="k v"><i></i>${p[3]&&!isToday?'Worked out':'Value'} <b>${ivM(p[1])}</b></span>${p[2]>0?`<span class="k c">${ch.put?'<i></i>':''}Put in <b>${ivM(p[2])}</b></span>`:''}`;
}
function ivScrubAt(i){
  const ch=_ivh.ch, x=document.getElementById('ivc-x'); if(!ch||!x) return; const p=ch.pts[i]; if(!p) return;
  x.hidden=false; x.style.left=(ch.X(p[0])/ch.W*100)+'%';
  x.querySelector('.v').style.top=(ch.Y(p[1])/ch.H*100)+'%'; const ci=x.querySelector('.c'); ci.hidden=!(ch.put&&p[2]>0); if(!ci.hidden) ci.style.top=(ch.Y(p[2])/ch.H*100)+'%';
  ivReadShow(i);
}
function ivScrubEnd(){ _ivh.scrub=false; const x=document.getElementById('ivc-x'); if(x) x.hidden=true; if(_ivh.ch) ivReadShow(_ivh.ch.pts.length-1); try{ ivChartRender(ivTotals()); }catch(e){} }
function ivScrubBind(){
  const el=document.getElementById('ivc'); if(!el || el.dataset.b) return; el.dataset.b='1';
  const plot=el.querySelector('.ivc-plot');
  const idx=cx=>{ const ch=_ivh.ch, r=plot.getBoundingClientRect(), fx=(cx-r.left)/r.width*ch.W; let b=0, bd=1e9; ch.pts.forEach((p,i)=>{ const d=Math.abs(ch.X(p[0])-fx); if(d<bd){ bd=d; b=i; } }); return b; };
  let down=false, kb=null, logged=false;
  const show=i=>{ if(!_ivh.ch) return; _ivh.scrub=true; ivScrubAt(i); if(!logged){ logged=true; try{ QA.log('iv_chart_scrub',{r:_ivh.range}); }catch(e){} } };
  el.addEventListener('pointerdown',e=>{ down=true; try{ el.setPointerCapture(e.pointerId); }catch(_){} show(idx(e.clientX)); });
  el.addEventListener('pointermove',e=>{ if(down || e.pointerType==='mouse') show(idx(e.clientX)); });
  el.addEventListener('pointerup',e=>{ down=false; if(e.pointerType!=='mouse') ivScrubEnd(); });
  el.addEventListener('pointercancel',()=>{ down=false; ivScrubEnd(); });
  el.addEventListener('pointerleave',e=>{ if(e.pointerType==='mouse' && !down) ivScrubEnd(); });
  el.addEventListener('keydown',e=>{ if(!_ivh.ch) return; const n=_ivh.ch.pts.length;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){ e.preventDefault(); kb=kb==null?n-1:Math.max(0,Math.min(n-1,kb+(e.key==='ArrowRight'?1:-1))); show(kb); }
    else if(e.key==='Escape'){ kb=null; ivScrubEnd(); } });
  el.addEventListener('blur',()=>{ kb=null; if(_ivh.scrub) ivScrubEnd(); });
}
// ── Where your money came from: what you put in, what prices added, and the exchange rate's part ──
function ivSourcesRender(T){
  const el=document.getElementById('ivhd-src'); if(!el) return;
  const gs=T.gs, growth=gs.mv-gs.bv, pct=gs.bv>0?growth/gs.bv*100:0, flat=Math.abs(growth)<0.005, miss=gs.unknown+gs.skip;
  const it=[];
  const nV=gs.namedV||0, onlyNamed=!!gs.named && !gs.known && !miss;
  it.push(['You put in', (gs.known||onlyNamed)?ivM(gs.bv+nV):'After your answer', onlyNamed?'The amounts you typed':'Your estimate, from what you entered', '']);
  if(onlyNamed) it.push(['Price growth','Not tracked','These are amounts you typed, so there is no market price to follow','']);
  if(gs.known) it.push(['Price growth', flat?'No change':`<i class="iv-ar" aria-hidden="true">${ivAr(growth)}</i> ${ivSM(growth)}`, flat?'Prices have not moved since you bought':`${ivSP(pct)} on what you put ${gs.named?'into priced holdings':'in'}. Real only when you sell.`, flat?'':ivUD(growth)]);
  if(T.usd.length){ const paidCad=T.usd.some(h=>costCurOf(h)==='CAD');
    const est=T.usd.filter(h=>costCurOf(h)==='USD' && h.costFxEst).length;
    it.push(T.usdPaidUsd?['Currency','Part of price growth',`US$ buys keep the exchange rate saved with them.${est?` For ${est===1?'1 older holding':est+' older holdings'}, that rate is an estimate.`:''}`,'txt']
      : paidCad?['Currency','Part of price growth','You paid C$ for your US$ holdings, so exchange rate moves are part of price growth','txt']
      : ['Currency','After your answer','Tell us the currency you paid in and this fills in','']); }
  const note=miss?`<p class="ivs-note">${gs.unknown?`${gs.unknown} holding${gs.unknown===1?' needs':'s need'} a quick answer about the currency you paid in before ${gs.unknown===1?'it counts':'they count'} here. `:''}${gs.skip?`${gs.skip} holding${gs.skip===1?' has':'s have'} no market price yet, so ${gs.skip===1?'it is':'they are'} left out here.`:''}</p>`:'';
  const namedNote=gs.named && !onlyNamed?`<p class="ivs-note">${gs.named} holding${gs.named===1?' is':'s are'} tracked by name (${ivM(nV)}). ${gs.named===1?'It counts':'They count'} as put in at the amount you typed, and ${gs.named===1?'is':'are'} left out of price growth and its percent.</p>`:'';
  const html=`<div class="ivs-h">Where your money came from</div><div class="ivs-grid">${it.map(([l,v,s,c])=>`<div class="ivs-i"><span>${l}</span><b class="${c}">${v}</b><em>${s}</em></div>`).join('')}</div>${note}${namedNote}`;
  if(el.dataset.h!==html){ el.innerHTML=html; el.dataset.h=html; }
}
// ── Your buys: every buy logged with a date, from the lots saved on each holding ──
function ivBuys(){
  const out=[], today=ivIsoOf(new Date()), acc=Object.fromEntries((state.accounts||[]).map(a=>[a.id,a]));
  (state.portfolio||[]).forEach(h=>{ const a=h && acc[h.accountId]; if(!a || !Array.isArray(h.lots)) return;
    h.lots.forEach((l,i)=>{ if(!l || !/^\d{4}-\d{2}-\d{2}$/.test(l.d||'') || l.d>today || !(hNum(l.sh)*hNum(l.px)>0) || hNum(l.sh)*hNum(l.px)>1e12) return;
      const usd=(l.cur||costCurOf(h))==='USD';
      out.push({h, l, i, d:l.d, tk:String(h.ticker||''), acct:a.unsure?'Not sure':ivAcctLabel(a), cad:ivLotCad(h,l), est:usd && (!!l.fe || !qsFxOk(l.fx)), usd}); }); });
  return out.map((b,n)=>[b,n]).sort((x,y)=>x[0].d<y[0].d?1:x[0].d>y[0].d?-1:y[1]-x[1]).map(x=>x[0]);
}
function ivBuySum(L){ const by={}; let cad=0, est=false, cash=false; L.forEach(b=>{ cad+=b.cad; if(b.l.nm===0) cash=true; by[b.acct]=(by[b.acct]||0)+b.cad; if(b.est) est=true; }); return {n:L.length, cad, by, est, cash}; }   // cash: some of it was bought with money already in the account, so it is not called put in
function ivMonthName(k,now){ const [y,m]=k.split('-').map(Number); return GROVE_MONTHS[m-1]+(y!==now.getFullYear()?' '+y:''); }
function ivBuyWhat(b){ return b.h.byName ? `${ivB0(b.cad)} of ${escHtml(b.tk)}` : `${hShares(b.l.sh)} ${escHtml(b.tk)}`; }
function ivB0(v){ return ivM(v,{cents:Math.abs(v)<10 && Math.abs(v)>=0.005}); }
function ivBuysN(n){ return `${n} buy${n===1?'':'s'}`; }
// this month in a few words, for the message right after a buy: "January so far: CA$862 over 2 buys."
function ivBuysNow(){ try{ const now=new Date(), k=ivIsoOf(now).slice(0,7), S=ivBuySum(ivBuys().filter(b=>b.d.slice(0,7)===k)); return S.n?`${ivMonthName(k,now)} so far: ${S.est?'about ':''}${ivB0(S.cad)} over ${ivBuysN(S.n)}.`:''; }catch(e){ return ''; } }
function ivBuysCardHtml(){
  const L=ivBuys(), now=new Date(), k=ivIsoOf(now).slice(0,7), mo=ivMonthName(k,now);
  if(!L.length) return `<p class="ivb-none"><b>Your buys.</b> Tap Log a buy the next time you buy, and your total for each month starts here.</p>`;
  const S=ivBuySum(L.filter(b=>b.d.slice(0,7)===k)), last=L[0];
  const types=[...new Set((state.accounts||[]).filter(a=>a && a.type!=='Gold').map(a=>a.unsure?'Not sure':ivAcctLabel(a)))].sort((a,b)=>(S.by[b]||0)-(S.by[a]||0)), show=types.filter((t,i)=>S.by[t]>0 || i<3);
  const split=S.n && show.length>1 ? show.map(t=>`${escHtml(t)} ${ivB0(S.by[t]||0)}`).join(', ')+'. ' : '';
  return `<button type="button" class="ivb-main" onclick="ivBuysOpen()" aria-label="Your buys. See the full list by month"><span class="ivb-h"><b>Your buys</b><i>See all</i></span>
    <span class="ivb-l">${S.n?`${mo}: ${S.cash?'you bought':'you put in'} <b>${S.est?'about ':''}${ivB0(S.cad)}</b> over ${ivBuysN(S.n)}.`:`${mo}: no buys logged yet.`}</span>
    <span class="ivb-s">${split}Last buy: ${ivBuyWhat(last)} on ${escHtml(ivDateLbl(new Date(last.d+'T12:00:00'), last.d.slice(0,4)!==String(now.getFullYear())))}.</span></button>`;
}
function ivBuysOpen(quiet){
  if(window._lpSandbox) return;
  const sh=document.getElementById('inv-sheet'), ov=document.getElementById('inv-overlay'); if(!sh||!ov) return;
  const L=ivBuys(), now=new Date(), M=new Map(); L.forEach(b=>{ const k=b.d.slice(0,7); if(!M.has(k)) M.set(k,[]); M.get(k).push(b); });
  if(!quiet){ try{ QA.log('iv_buys_open',{n:L.length, months:M.size}); }catch(e){} window._ivbBack=document.activeElement; }
  window._ivBuyL=L; sh.classList.remove('iv-quick','iv-own'); sh.setAttribute('aria-label','Your buys');
  let n=0;
  const body=[...M].map(([k,bs])=>{ const S=ivBuySum(bs), sp=Object.keys(S.by).length>1?Object.keys(S.by).map(t=>`${escHtml(t)} ${ivM(S.by[t])}`).join(', '):escHtml(Object.keys(S.by)[0]||'');
    return `<section class="ivb-mo"><h3><span>${ivMonthName(k,now)}</span><b>${S.est?'about ':''}${ivM(S.cad)}</b></h3><p>${ivBuysN(S.n)}. ${sp}</p>${bs.map(b=>{ const i=n++;
      return `<div class="ivb-row" data-i="${i}"><span class="ivb-w"><b>${ivBuyWhat(b)}</b><small>${escHtml(ivDateLbl(new Date(b.d+'T12:00:00')))} · ${escHtml(b.acct)}${b.h.byName?'':` · ${ivPxTxt(b.l.px,(b.l.cur||costCurOf(b.h))||'CAD')} each`}${b.l.nm===1?' · new money':b.l.nm===0?' · cash already there':''}</small></span><b class="ivb-a">${b.est?'about ':''}${ivM(b.cad)}</b><button type="button" class="ivb-x" onclick="ivBuyAsk(${i})" aria-label="Remove the ${escHtml(ivDateLbl(new Date(b.d+'T12:00:00')))} buy of ${escHtml(b.tk)}">Remove</button></div>`; }).join('')}</section>`; }).join('');
  sh.innerHTML=`<div class="inv-head"><div class="inv-title">Your buys</div><button type="button" class="inv-x" data-first onclick="closeInvest()" aria-label="Close">×</button></div>
    ${body||'<p class="ivb-none">No buys logged with a date yet. Tap Log a buy the next time you buy.</p>'}
    <p class="ivb-note">Buys you logged with a date, in Canadian dollars, across all your accounts.${L.some(b=>b.usd)?' US$ buys use the exchange rate saved with each one.':''}${L.some(b=>b.est)?' "About" means that rate is an estimate, because it was not saved on the day of the buy.':''} If you delete a holding, its buys leave this list.</p>`;
  ov.classList.add('open'); if(!quiet) setTimeout(()=>{ const f=sh.querySelector('[data-first]'); if(f) f.focus(); },50);
}
// Remove one buy that was logged by mistake: asks first, takes its shares back out of the holding, and can be undone
function ivBuyAsk(i){
  const b=(window._ivBuyL||[])[i], row=document.querySelector(`#inv-sheet .ivb-row[data-i="${i}"]`); if(!b || !row) return;
  const left=hNum(b.h.shares)-hNum(b.l.sh), more=left>1e-6 ? `Your ${escHtml(b.tk)} goes down by the same amount.` : left<-1e-6 ? `Your ${escHtml(b.tk)} stays as it is, because you now hold less than this buy.` : `This is all of your ${escHtml(b.tk)}, so the holding goes too.`;
  row.classList.add('ask'); row.innerHTML=`<p>Logged by mistake? This takes ${ivBuyWhat(b)} out. ${more}</p><button type="button" class="ivb-x" onclick="ivBuysOpen(1)">Keep it</button><button type="button" class="ivb-x del" onclick="ivBuyRemove(${i})">Remove</button>`;
  row.querySelector('button').focus();
}
function ivBuyRemove(i){
  const b=(window._ivBuyL||[])[i]; if(!b || window._lpSandbox) return; const {h,l}=b;
  if(!(state.portfolio||[]).includes(h) || !(h.lots||[]).includes(l)){ ivBuysOpen(1); return; }
  const snap=ivSnap(), usd=costCurOf(h)==='USD', c0=hBV(h), sh=parseFloat((hNum(h.shares)-hNum(l.sh)).toFixed(6));
  try{ groveTrack(groveTotals()); }catch(e){} let before=null; try{ before=ivPlotContribs(); }catch(e){}
  h.lots=h.lots.filter(x=>x!==l);
  if(l.nk && Array.isArray(state.tfsaIn)) state.tfsaIn=state.tfsaIn.filter(x=>!x || x.k!==l.nk);
  if(Math.abs(sh)<=1e-6) state.portfolio=state.portfolio.filter(x=>x!==h);
  else if(sh>0 && h.byName) h.shares=parseFloat(sh.toFixed(2));
  else if(sh>0){ const lc=b.cad, own=usd?((l.cur||'USD')==='USD'?hNum(l.sh)*hNum(l.px):lc/(qsFxRate()||1)):((l.cur||'CAD')==='USD'?lc:hNum(l.sh)*hNum(l.px)), left=hNum(h.cost)*hNum(h.shares)-own;
    if(left>0){ h.cost=parseFloat((left/sh).toFixed(4)); const r=(c0-lc)/(h.cost*sh); if(usd && qsFxOk(r)) h.costFx=parseFloat(r.toFixed(6)); } h.shares=sh; }
  try{ groveRebase(before); }catch(e){}
  save(); renderPortfolio(); renderAllocator(); ivBuysOpen(1);
  try{ QA.log('iv_buy_removed',{}); }catch(e){}
  ivUndoOffer(`<strong>Removed that ${escHtml(b.tk)} buy.</strong>`, snap);
}
// ── Is this new money into your TFSA? ── Only the person knows, so it is asked, never worked out from what holdings cost.
// state.tfsaIn = [{k, d, a (C$), t (when it was logged)}] is kept apart from the holdings: selling or deleting a holding never gives room back.
let _ivNm=null;
function ivNmHtml(){ return `<div class="iv-nm" id="iv-nm" role="group" aria-labelledby="iv-nm-q"><div class="iv-nm-q" id="iv-nm-q">Is this new money into your TFSA?</div><div class="iv-nm-b">${[[1,'New money'],[0,'Cash already there']].map(([v,t])=>`<button type="button" data-nm="${v}" class="${_ivNm===v?'on':''}" aria-pressed="${_ivNm===v}" onclick="ivNmPick(${v})">${t}</button>`).join('')}</div></div>`; }
function ivNmPick(v){ _ivNm=v?1:0; document.querySelectorAll('#iv-nm [data-nm]').forEach(b=>{ const on=+b.dataset.nm===_ivNm; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false'); }); ['inv-err','ivo-err'].forEach(id=>{ const e=document.getElementById(id); if(e && /TFSA/.test(e.textContent)) e.textContent=''; }); }
// asked for every TFSA buy, and for any new TFSA holding once a room amount for this year is saved
function ivNmAsk(accType, buy){ if(accType!=='TFSA') return false; if(buy) return true; try{ const r=groveTfsaRoomOf(); return !!(r && r.y===new Date().getFullYear()); }catch(e){ return false; } }
const IV_NM_ERR='One tap first: is this new money into your TFSA, or cash that was already there?';
// us: the US$ amount, given only when no exchange rate had loaded yet. Until one does, the buy counts at a high rate, so the room shown is never too big.
const IV_FX_SAFE=1.6;
function ivTfsaNew(d, cad, lot, us){
  if(us>0 && isFinite(us)) cad=us*IV_FX_SAFE; else us=0;
  if(window._lpSandbox || !(cad>0) || !isFinite(cad)) return; const k=Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);
  if(!Array.isArray(state.tfsaIn)) state.tfsaIn=[]; state.tfsaIn.push(Object.assign({k, d, a:Math.round(cad*100)/100, t:Date.now()}, us?{us:Math.round(us*100)/100}:null)); if(state.tfsaIn.length>600) state.tfsaIn=state.tfsaIn.slice(-600);
  if(lot) lot.nk=k;
}
function ivTfsaMarks(){ try{ const fx=qsFxRate(); if(fx>0 && Array.isArray(state.tfsaIn)) state.tfsaIn.forEach(x=>{ if(x && +x.us>0){ x.a=Math.round(+x.us*fx*100)/100; delete x.us; } }); }catch(e){} return (Array.isArray(state.tfsaIn)?state.tfsaIn:[]).filter(x=>x && +x.a>0 && isFinite(+x.a) && +x.a<1e10 && /^\d{4}-\d{2}-\d{2}$/.test(x.d||'')); }

// ── True facts for the upgrade screen: what this person has saved here. {holdings, buys, since:'Dec 17'}; zeros and '' when there is nothing ──
function ivTrialUse(){
  const none={holdings:0, buys:0, since:''};
  try{
    if(!currentUser || currentUser.isDemo || window._lpSandbox) return none;
    const H=ivValidH(), days=[]; if(!H.length) return none;
    H.forEach(h=>{ if(+h.gAdded>0) days.push(+h.gAdded); }); (Array.isArray(state.ivDaily)?state.ivDaily:[]).forEach(p=>{ if(Array.isArray(p) && p[0]>0) days.push(p[0]); });
    let since=''; if(days.length){ let d=new Date(Math.min(...days)*864e5+5*36e5); const c=new Date(currentUser.createdAt||NaN); if(+c>+d || (d-c>0 && d-c<36*36e5)) d=c;   // saved days are counted in UTC: an evening sign-up is the day before
      since=ivDateLbl(d, d.getFullYear()<new Date().getFullYear()-1); }
    return {holdings:H.length, buys:ivBuys().length, since};
  }catch(e){ return none; }
}
function ivHeroValueHtml(v){ const s=ivM(v,{cur:''}); return `<span class="ivhd-cur">CA$</span>${s.replace(/\.(\d\d)$/,'<span class="cents">.$1</span>')}`; }
function ivHeaderRender(){
  const hero=document.getElementById('iv-hero'); if(!hero) return;
  const T=ivTotals(), has=T.H.length>0;
  hero.classList.toggle('iv-empty',!has);
  const hv=document.getElementById('iv-hero-value'); if(hv){ const t=ivHeroValueHtml(T.mv); if(hv.dataset.v!==t){ hv.innerHTML=t; hv.dataset.v=t; } }
  if(!has) return;
  if(!window._lpSandbox && (!_ivh.visitAt || _ivh.uid!==(currentUser&&currentUser.id) || _ivh.st!==state)) ivVisitStart();   // also when the saved data arrived after the page opened
  ivRecordDay(T);
  const s=document.getElementById('ivhd-since'); if(s){ const h=ivSinceHtml(T); if(s.dataset.h!==h){ s.innerHTML=h; s.dataset.h=h; } }
  ivChartRender(T);
  ivSourcesRender(T);
}
// ── The one-line price note and its details ──
function ivPriceDetails(F){
  const out=[], n=(k,a,b)=>k===1?a:b;
  if(currentUser && currentUser.isDemo){ out.push('Sample prices for the demo, not live market prices.'); return out; }
  if(_grove.priceErr) out.push("We couldn't reach the price feed just now, so these are the last prices we have.");
  out.push(ivMarketOpen()?'Markets are open now.':'Markets are closed now, so these are the latest closing prices.');
  out.push('Prices update about every 20 minutes while markets are open, delayed at least 15 minutes. Prices from market data feeds.');
  if(F.stale.length) out.push(`Stale: ${F.stale.slice(0,4).map(h=>`${escHtml(String(h.ticker))} (last price ${escHtml(ivDayLabel(h.priceDay))})`).join(', ')}${F.stale.length>4?` and ${F.stale.length-4} more`:''}. ${n(F.stale.length,'It has','They have')} not updated in more than one trading day.`);
  if(F.manual.length) out.push(`${F.manual.length} ${n(F.manual.length,'holding uses','holdings use')} the price you entered.`);
  if(F.named && F.named.length) out.push(`${F.named.length} ${n(F.named.length,'holding is','holdings are')} tracked by name, at the amount you typed. ${n(F.named.length,'It does','They do')} not move with the market.`);
  if(F.noPrice.length) out.push(`${F.noPrice.length} ${n(F.noPrice.length,'holding has','holdings have')} no price yet, so ${n(F.noPrice.length,'it counts','they count')} at what you paid.`);
  if(F.usd.length) out.push(F.rate?`US$ holdings are shown in CA$ at 1 US$ = ${F.rate.toFixed(4)} CA$${F.fx&&F.fx.day?` (${escHtml(ivDayLabel(F.fx.day))})`:''}.`:'No exchange rate yet, so US$ holdings count as if 1 US$ = 1 CA$. Tap Refresh prices to fix this.');
  { const e=F.usd.filter(h=>costCurOf(h)==='USD' && h.costFxEst), all=e.filter(h=>h.costFxEst===true), rs=[...new Set(all.map(h=>hCostFx(h).toFixed(4)))];
    if(e.length) out.push(`What you put in for ${e.length<=4?e.map(h=>escHtml(String(h.ticker))).join(', '):e.length+' US$ holdings'} uses an estimated exchange rate${rs.length===1&&all.length===e.length?`, 1 US$ = ${rs[0]} CA$`:''}, because the rate was not saved when you bought. New US$ buys save it.`); }
  if(F.other.length) out.push(`${F.other.length} ${n(F.other.length,'holding is','holdings are')} priced in another currency and counted without conversion.`);
  return out;
}
function ivNoteExtras(){
  const F=ivPriceFacts(), demo=!!(currentUser&&currentUser.isDemo), row=document.querySelector('#iv-hero .ivhd-note');
  if(row) row.hidden=!F.H.length;
  const st=document.getElementById('ivhd-stale');
  if(st){ const h=!demo&&F.stale.length?`<span class="iv-stale" title="Not updated in more than one trading day">Stale · ${escHtml(String(F.stale[0].ticker))} ${escHtml(ivDayLabel(F.stale[0].priceDay))}${F.stale.length>1?` +${F.stale.length-1}`:''}</span>`:''; if(st.innerHTML!==h) st.innerHTML=h; }
  const L=document.getElementById('ivhd-more-list'); if(L){ const h=ivPriceDetails(F).map(x=>`<li>${x}</li>`).join(''); if(L.innerHTML!==h) L.innerHTML=h; }
}
function ivNoteToggle(){
  const b=document.getElementById('ivhd-more-btn'), m=document.getElementById('ivhd-more'); if(!b||!m) return;
  const open=m.hidden; m.hidden=!open; b.setAttribute('aria-expanded',open?'true':'false'); b.textContent=open?'Hide details':'Details';
  try{ QA.log('iv_price_details',{open}); }catch(e){}
}
// Price moves no longer touch the scenes: no sparks when prices rise and no falling leaves when they drop.
// The grove only answers to money put in and months of saving. Kept so older callers still work.
function ivGroveMoveFx(tot){
  const now={}; Object.keys(_grove.plots||{}).forEach(id=>{ now[id]=((tot||{})[id]||{}).value||0; }); _grove.lastV=now;
}
// while the investing page is open, pick up new prices as the server stores them
setInterval(()=>{
  try{
    if(!currentUser || currentUser.isDemo || document.hidden) return;
    const pg=document.getElementById('page-investments'); if(!pg || pg.offsetParent===null) return;
    if(Date.now()-(_grove.priceSyncedAt||0) < 4.5*60e3){ ivTodayRender(); return; }
    groveSyncPrices().then(()=>ivTodayRender()).catch(()=>{});
  }catch(e){}
}, 60e3);
document.addEventListener('visibilitychange',()=>{ try{ if(!document.hidden && currentUser && !currentUser.isDemo && Date.now()-(_grove.priceSyncedAt||0) > 4.5*60e3 && document.getElementById('page-investments')?.offsetParent) groveSyncPrices().then(()=>ivTodayRender()).catch(()=>{}); }catch(e){} });

// ── Planting: after new money goes in, the grove shows it growing ──
function ivPlotContribs(){ const o={}; try{ const t=groveTotals(); Object.keys(t).forEach(k=>{ o[k]=t[k].contrib||0; }); }catch(e){} return o; }
function ivAfterAdd(before){
  let best=null;
  const after=groveTotals();
  Object.keys(after).forEach(id=>{ const d=(after[id].contrib||0)-(before[id]||0); if(d>0.5 && (!best || d>best.d)) best={id, d}; });
  if(!best) return;
  try{ QA.log('iv_planted',{plot:best.id, demo:!!currentUser?.isDemo}); }catch(e){}
  _grove.celebrate={id:best.id, amt:best.d, from:before[best.id]||0};
  if(document.getElementById('page-investments')?.dataset.ivtab==='grove') setTimeout(groveCelebrate, 500);   // the grove is in view: the leaves grow in place
}
// The saved message after a buy has "See it grow": the full-screen moment opens only when someone asks for it, and the page stays where it was.
function ivGrowBtn(){ const c=_grove.celebrate; return c && (_grove.plots||{})[c.id] && document.getElementById('page-investments')?.dataset.ivtab!=='grove' ? ' <button type="button" class="ivb-grow" onclick="ivSeeGrow()">See it grow</button>' : ''; }
function ivSeeGrow(){ try{ QA.log('iv_grow_tap',{}); }catch(e){} try{ dismissToast(); }catch(e){} groveCelebrateBig(); }
// A calm growth moment: the new leaves grow in over about 400 ms and one soft ring of light. No confetti, no coins.
function groveCelebrate(){
  const c=_grove.celebrate; _grove.celebrate=null; if(!c) return;
  const P=(_grove.plots||{})[c.id]; if(!P || !P.cv) return;
  const reduce=typeof groveReduce!=='undefined' && groveReduce;
  P.visible=true; P.flash=reduce?0:0.6;
  if(!reduce){ P.growFrom=c.from; P.disp=c.from; P.growAt=performance.now()+120; }
  if(!reduce && P.w) groveSpawn(P,{type:'ring',x:P.w/2,y:P.h*0.62,r:6,col:'rgba(74,222,128,0.55)'});
  try{ groveWake(); }catch(e){}
  const host=P.cv.parentElement;
  if(host){
    if(getComputedStyle(host).position==='static') host.style.position='relative';
    const d=document.createElement('div'); d.className='grove-plant';
    d.textContent='+$'+Math.round(c.amt).toLocaleString('en-CA')+' planted';
    host.appendChild(d); setTimeout(()=>d.remove(), 2700);
  }
}

// ── Planting, full screen: the new money grows the scene in front of you, and a level up gets its own moment ──
function groveLvlName(def,c){ return def.kind==='house' ? def.stages[groveStage(def,c)][1] : def.levels[groveLevel(c)]; }
function groveBanner(html,cls,ms){
  const b=document.getElementById('gf-banner'); if(!b) return;
  b.className='gf-banner'+(cls?' '+cls:''); b.innerHTML=html; requestAnimationFrame(()=>b.classList.add('on'));
  clearTimeout(_grove.bannerT); _grove.bannerT=setTimeout(()=>b.classList.remove('on'), ms||3600);
}
function groveCelebrateBig(){
  const c=_grove.celebrate; _grove.celebrate=null; if(!c) return;
  groveFocus(c.id); const F=_grove.focusP; if(!F) return;
  const def=F.def, to=c.from+c.amt, l0=groveLvlOf(def,c.from), l1=groveLvlOf(def,to);
  F.disp=c.from; F.growFrom=c.from; F.growAt=performance.now()+500; F.flash=0.5;   // the leaves grow in over about 400 ms
  setTimeout(()=>{ if(_grove.focusP!==F || !F.w) return; groveSpawn(F,{type:'ring',x:F.w/2,y:F.h*0.62,r:6,col:'rgba(74,222,128,0.55)'}); },500);
  const amt='+$'+Math.round(c.amt).toLocaleString('en-CA')+' planted';
  let line;
  if(def.kind==='house'){ const nx=def.stages[l1+1]; line=nx?`${groveFmt(Math.max(0,nx[0]*GROVE_FHSA_GOAL-to))} to "${nx[1].toLowerCase()}"`:'Down payment ready'; }
  else { const hi=GROVE_MILESTONES[l1], lo=l1?GROVE_MILESTONES[l1-1]:0; line=hi?`${Math.round((to-lo)/(hi-lo)*100)}% of the way to ${def.levels[l1+1].toLowerCase()}`:'Fully grown'; }
  groveBanner(`<b>${amt}</b><span>${escHtml(line)}</span>`,'',3200);
  if(l1>l0) setTimeout(()=>{ if(_grove.focusP!==F) return; F.flash=0.6;
    groveSpawn(F,{type:'ring',x:F.w/2,y:F.h*0.5,r:8,col:'rgba(251,191,36,0.6)'});
    groveBanner(`<b>It grew</b><span>${escHtml(groveLvlName(def,c.from))} grew into ${escHtml(groveLvlName(def,to).toLowerCase())}</span>`,'lvl',4200);
    try{ QA.log('grove_levelup',{plot:def.id, lvl:l1}); }catch(e){} }, 3400);
}

// ── Fast-forward: ten years in a few seconds, at the monthly amount you choose ──
// An illustration at a fixed 5% a year, labelled as such. Never a prediction or advice.
const GROVE_TL_PLOTS=['tfsa','rrsp','fhsa','taxable'], GROVE_TL_RATE=0.05, GROVE_TL_YEARS=10, GROVE_TL_SECS_PER_YEAR=0.65;
function groveTLAt(F,y){
  const n=Math.round(y*12), r=Math.pow(1+GROVE_TL_RATE,1/12)-1, T=F.tl; let c=T.c0, v=T.v0;   // exactly 5% a year, compounded monthly
  for(let i=0;i<n;i++){ let add=T.plan; if(F.def.id==='fhsa') add=Math.max(0,Math.min(add,8000/12,GROVE_FHSA_GOAL-c)); c+=add; v=(v+add)*(1+r); }
  return {contrib:c, value:v};
}
function groveTLFrame(F,t){
  const T=F.tl; if(T.t0==null) T.t0=t;
  const y=Math.min(GROVE_TL_YEARS,(t-T.t0)/GROVE_TL_SECS_PER_YEAR), d=groveTLAt(F,y);
  _grove.tlMonth=(new Date().getMonth()+Math.floor(y*12))%12;
  if(!T.done && (t-(T.drawn||0)>0.08 || y>=GROVE_TL_YEARS)){ T.drawn=t;
    const el=document.getElementById('gf-tl-now');
    if(el) el.innerHTML=`<span class="tl-yr">${new Date().getFullYear()+Math.floor(y)}</span><span>Put in <b>${groveFmt(d.contrib)}</b></span><span>Example worth <b>${groveFmt(d.value)}</b></span><span>${escHtml(groveLvlName(F.def,d.contrib))}</span>`;
    const lv=groveLvlOf(F.def,d.contrib); if(T.lvl!=null && lv>T.lvl){ F.pulse=1; F.flash=0.6; groveBanner(`<b>${escHtml(groveLvlName(F.def,d.contrib))}</b><span>${new Date().getFullYear()+Math.floor(y)}</span>`,'lvl',1300); } T.lvl=lv;
  }
  if(!T.done && y>=GROVE_TL_YEARS){ T.done=true; T.end=d; groveTLPanel(); try{ QA.log('grove_tl_done',{plot:F.def.id, plan:T.plan>0}); }catch(e){} }
  return d;
}
function groveTLStart(monthly){
  const F=_grove.focusP; if(!F) return;
  const tot=(_grove.tot||{})[F.def.id]||{contrib:0,value:0}, g=state.grove||{};
  const plan=monthly!=null?monthly:((g.plan&&g.plan[F.def.id]!=null)?g.plan[F.def.id]:F.def.defPlan);
  F.tl={c0:tot.contrib, v0:Math.max(0,tot.value), plan:Math.max(0,+plan||0), t0:null, done:false, lvl:null};
  try{ QA.log('grove_tl',{plot:F.def.id, plan:F.tl.plan>0}); }catch(e){}
  groveTLPanel();
}
function groveTLStop(){ const F=_grove.focusP; if(F){ F.tl=null; F.slow=true; } _grove.tlMonth=null; groveTLPanel(); }
function groveTLPanel(){
  const el=document.getElementById('gf-tl'), F=_grove.focusP; if(!el) return;
  if(!F || !GROVE_TL_PLOTS.includes(F.def.id)){ el.innerHTML=''; return; }
  const g=state.grove||{}, plan=(g.plan&&g.plan[F.def.id]!=null)?g.plan[F.def.id]:F.def.defPlan, T=F.tl;
  { const st=document.getElementById('gf-stats'); if(st) st.hidden=!!T; }   // today's worth and price change stay out of the example
  const note=`<small><b>Example at 5% a year, not a prediction.</b> A steady 5% a year, before fees and inflation. Real returns go up and down, and some years lose money. This is not a promise or advice.${F.def.id==='tfsa'?' Stay within your own TFSA room.':''}${F.def.id==='fhsa'?' Capped at the $8,000 yearly and $40,000 lifetime FHSA limits.':''}</small>`;
  if(!T){ el.innerHTML=`<button type="button" class="tl-go" onclick="groveTLStart()">Fast-forward 10 years</button><small><b>Example at 5% a year, not a prediction.</b> ${groveFmt(plan)} a month for ten years.</small>`; return; }
  if(!T.done){ el.innerHTML=`<div class="tl-now" id="gf-tl-now"></div>${note}`; return; }
  const e=T.end, growth=Math.max(0,e.value-e.contrib);
  const chips=[100,300,500].map(a=>`<button type="button" class="${Math.abs(T.plan-a)<1?'on':''}" onclick="groveTLStart(${a})">${groveFmt(a)} a month</button>`).join('');
  el.innerHTML=`<p class="tl-sum">Example at 5% a year, not a prediction. ${GROVE_TL_YEARS} years at ${groveFmt(T.plan)} a month: put in <b>${groveFmt(e.contrib)}</b>, worth about <b>${groveFmt(e.value)}</b> in this example. About <b>${groveFmt(growth)}</b> of that is growth, not money you put in. That is why growth looks slow at first and fast later.</p>
    <div class="tl-acts">${chips}<button type="button" onclick="groveTLStop()">Back to today</button></div>${note}`;
}

// ── Analysis tab: plain facts about what you hold. Never advice on what to buy or sell. ──
const _iva={range:30};
const IVA_TYPE_COLORS={'ETFs':'#4ade80','Stocks':'#60a5fa','Bonds':'#a78bfa','Crypto':'#f59e0b','Metals':'#fbbf24','Other':'#64748b'};
function ivaType(h,byId){
  try{ if(groveHoldingPlot(h,byId)==='metals') return 'Metals'; }catch(e){}
  return {ETF:'ETFs',Stocks:'Stocks',Stock:'Stocks',Bond:'Bonds',Crypto:'Crypto',Gold:'Metals',Metal:'Metals'}[h.type] || 'Other';
}
function ivaHoldings(){ return (state.portfolio||[]).filter(h=>h && +h.shares>0 && hPrice(h)>0 && (state.accounts||[]).some(a=>a.id===h.accountId)); }
function ivaSeries(H,days){
  const day=groveMarketDay();
  const first=Math.min(...H.map(h=>(h.marks&&h.marks.length)?h.marks[0][0]:day));
  const start=Math.max(first, day-days), pts=[];
  for(let d=start; d<=day; d++){
    let v=0; H.forEach(h=>{ let p=d===day?hPrice(h):grovePriceOn(h,d); if(!(p>0)){ const f=(h.marks||[])[0]; p=f?f[1]:hPrice(h); } v+=p*(+h.shares)*hFx(h); });
    pts.push([d,v]);
  }
  return pts;
}
function ivAnalysisRender(){
  const el=document.getElementById('iv-analysis'); if(!el) return;
  const H=ivaHoldings();
  if(!H.length){ el.innerHTML=`<div class="iva-card"><div class="iva-h">Your analysis shows up here</div><div class="iva-sub" style="margin-bottom:0.9rem">Add a holding and you will see how your money is spread out and what is moving it.</div><button class="btn" type="button" onclick="addPortfolioEntry()">+ Add holding</button></div>`; return; }
  const byId=Object.fromEntries((state.accounts||[]).map(a=>[a.id,a]));
  const val=h=>hMV(h), total=H.reduce((s,h)=>s+val(h),0)||1;
  const day=groveMarketDay();
  // groups
  const group=(keyFn,colorFn)=>{ const m={}; H.forEach(h=>{ const k=keyFn(h); m[k]=(m[k]||0)+val(h); }); return Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([k,v])=>({k,v,c:colorFn(k)})); };
  const types=group(h=>ivaType(h,byId), k=>IVA_TYPE_COLORS[k]||'#64748b');
  const accts=group(h=>{ const t=byId[h.accountId]?.type||'Other'; return t==='Cash'?'Taxable':t==='Gold'?'Metals':t; }, k=>(typeof ACCOUNT_COLORS!=='undefined'&&ACCOUNT_COLORS[k==='Taxable'?'Cash':k])||'#94a3b8');
  const curs=group(h=>{ const c=hCur(h); return c==='USD'?'Priced in US$':c==='CAD'?'Priced in CA$':'Other currency'; }, k=>({'Priced in CA$':'#a78bfa','Priced in US$':'#60a5fa'})[k]||'#94a3b8');
  const rows=list=>{ const ps=qsPctSplit(list.map(g=>g.v)); return `<div class="iva-bar" aria-hidden="true">${list.map(g=>`<span style="width:${(g.v/total*100).toFixed(2)}%;background:${g.c}"></span>`).join('')}</div>`+list.map((g,i)=>`<div class="iva-row"><i class="iva-sw" style="background:${g.c}"></i><span>${escHtml(g.k)}</span><span class="v">${ivM(g.v)}</span><span class="p">${ps[i].toFixed(1)}%</span></div>`).join(''); };
  // movers, with the same ticker in two accounts counted once
  const byT={}; H.forEach(h=>{ const k=String(h.ticker||h.name||'').toUpperCase(); const o=byT[k]||(byT[k]={t:h.ticker||h.name||'',v:0,b:0,prev:0,now:0,hasPrev:false}); o.v+=val(h); o.b+=hBV(h); if(!hGainShow(h) || h.byName) o.unk=true;   // tracked by name: no gain to rank
    const m=h.marks||[]; let pv=null; for(let i=m.length-1;i>=0;i--){ if(m[i][0]<day){ pv=m[i][1]; break; } } if(pv>0 && !h.byName){ o.prev+=pv*(+h.shares)*hFx(h); o.now+=val(h); o.hasPrev=true; } });
  const T=Object.values(byT);
  const since=T.filter(o=>o.b>0 && !o.unk).map(o=>({t:o.t, r:(o.v-o.b)/o.b*100, d:o.v-o.b})).sort((a,b)=>b.r-a.r);
  const today=T.filter(o=>o.hasPrev && o.prev>0).map(o=>({t:o.t, r:(o.now-o.prev)/o.prev*100, d:o.now-o.prev})).sort((a,b)=>b.r-a.r);
  const mrow=o=>`<div class="iva-m"><span>${escHtml(o.t)}</span><span class="${ivUD(o.r)}"><i class="iv-ar" aria-hidden="true">${ivAr(o.r)}</i> ${ivSP(o.r)} <small style="display:inline">(${ivSM(o.d)})</small></span></div>`;
  const best=since.filter(o=>o.r>0).slice(0,3), worst=since.filter(o=>o.r<0).slice(-3).reverse();   // a gain is never listed as a drop
  const todayList=today.length?[...today.slice(0,2),...(today.length>2?today.slice(-2).reverse():[])].filter((o,i,a)=>a.findIndex(x=>x.t===o.t)===i):[];
  // facts
  const sorted=[...T].sort((a,b)=>b.v-a.v), top=sorted[0], top3=sorted.slice(0,3).reduce((s,o)=>s+o.v,0);
  const nAcc=new Set(H.map(h=>h.accountId)).size;
  const facts=[
    `Your largest holding is <b>${escHtml(top.t)}</b>, at <b>${(top.v/total*100).toFixed(0)}%</b> of everything you hold.`,
    sorted.length>3?`Your top 3 holdings make up <b>${(top3/total*100).toFixed(0)}%</b>.`:'',
    `You hold <b>${sorted.length}</b> investment${sorted.length===1?'':'s'} across <b>${nAcc}</b> account${nAcc===1?'':'s'}.`,
    types[0]?`The biggest share of your money is in <b>${escHtml(types[0].k==='Other'?'other investments':types[0].k)}</b> (${(types[0].v/total*100).toFixed(0)}%).`:''
  ].filter(Boolean);
  const coach = (typeof coachAllowed==='function' && coachAllowed()) ? `<div class="coach-ask" style="margin:0.7rem 0 0"><span class="ca-label">Ask the coach</span><button type="button" onclick="askCoach('In plain words, how is my portfolio spread across accounts and types, and what stands out? Facts only, no buy or sell advice.','analysis')">What stands out in my portfolio?</button></div>` : '';
  const html=`
    <div class="iva-card" data-k="mix">
      <div class="iva-h">Your mix</div>
      <div class="iva-sub">Values in CA$<span class="iva-asof">${ivaAsOf()}</span></div>
      <div class="iva-three">
        <div><div class="iva-lab">By type</div>${rows(types)}</div>
        <div><div class="iva-lab">By account</div>${rows(accts)}</div>
        <div><div class="iva-lab">By currency</div>${rows(curs)}</div>
      </div>
    </div>
    ${ivaEarningsHtml()}
    <div class="iva-card" data-k="movers">
      <div class="iva-h">What is moving</div>
      <div class="iva-two" style="margin-top:0.6rem">
        <div><div class="iva-lab">Since you bought</div>${best.length?`<div class="iva-sub" style="margin:0 0 0.1rem">Biggest gains</div>${best.map(mrow).join('')}`:''}${worst.length?`<div class="iva-sub" style="margin:${best.length?'0.7rem':'0'} 0 0.1rem">Biggest drops</div>${worst.map(mrow).join('')}`:since.length?`<div class="iva-fact" style="color:var(--muted)">${best.length?'Drops: none. No holding we can compare is below what you paid.':'No change yet from what you paid.'}</div>`:'<div class="iva-fact" style="color:var(--muted)">Shows once a holding has a market price and what you paid.</div>'}</div>
        <div><div class="iva-lab">Last market day</div>${todayList.length?'<div class="iva-sub" style="margin:0 0 0.1rem">Up and down the most</div>':''}${todayList.length?todayList.map(mrow).join(''):'<div class="iva-fact" style="color:var(--muted)">Shows up after the first full day of prices.</div>'}</div>
      </div>
      <div class="iva-note">Gains are in CA$, from what you entered. They are only real when you sell.</div>
    </div>
    <div class="iva-card" data-k="facts">
      <div class="iva-h">Quick facts</div>
      ${facts.map(f=>`<div class="iva-fact">${f}</div>`).join('')}
      ${coach}
      <div class="iva-note">Facts about what you hold, not advice on what to buy or sell.</div>
    </div>`;
  ivaPatch(el, html);
  ivaEarnLoad();
}
// Update only the parts that changed, so a price tick never rebuilds the tab, the chart or what you are touching
function ivaPatch(el, html){
  const tmp=document.createElement('div'); tmp.innerHTML=html;
  const nw=[...tmp.children], old=[...el.children];
  const same=old.length===nw.length && nw.every((n,i)=>old[i].dataset.k===n.dataset.k);
  if(!same){ el.replaceChildren(...nw); return; }
  nw.forEach((n,i)=>{ const o=old[i]; if(o.isEqualNode(n)) return;
    if(n.dataset.k==='move' && !!o.querySelector('#iva-chart')===!!n.querySelector('#iva-chart')){
      ['.iva-big','.iva-sub','.iva-range'].forEach(sel=>{ const a=o.querySelector(sel), b=n.querySelector(sel);
        if(a&&b){ if(!a.isEqualNode(b)) a.replaceWith(b); } else if(a||b){ o.replaceWith(n); } });
      return; }
    o.replaceWith(n); });
}
function ivaAsOf(){
  if(currentUser?.isDemo) return 'Sample prices for the demo';
  const t=ivLastPriceTime(); if(!t) return '';
  let stale=0; try{ stale=ivPriceFacts().stale.length; }catch(e){}
  return 'Prices delayed at least 15 min, as of '+ivWhen(t)+(stale?` · ${stale===1?'1 price is':stale+' prices are'} stale`:'');
}
// ── Earnings: when each stock you hold reports next, and what it reported last. Facts only. ──
const _ivaE={rows:{}, at:0, sig:'', busy:false, failed:false};
function ivaEarnTargets(){
  // key (as the check-up uses) -> symbol on the US earnings calendar, or null when we cannot match it safely
  const owned=(typeof ckOwned==='function')?ckOwned():{}, out=[];
  Object.keys(owned).forEach(k=>{
    const m=k.match(/^(.*)\.(TO|NE|V|CN)$/);
    let sym=null;
    if(!m) sym=k;
    else { const f=_ck.rows[k]; if(f && f.data && !f.data.unsupported && !f.data.receipt) sym=m[1]; } // a Toronto listing of a company that files with the SEC
    out.push({key:k, ticker:owned[k].ticker, sym, us:!m});
  });
  return out;
}
async function ivaEarnLoad(force){
  const T=ivaEarnTargets(); if(!T.length) return;
  const keys=T.map(t=>t.key), syms=[...new Set(T.map(t=>t.sym).filter(Boolean))];
  const missing=keys.filter(k=>!_ck.rows[k]);
  if(missing.length && !_ck.loading && !_ivaE.ckAsked){ _ivaE.ckAsked=1; try{ await ckLoad(keys); }catch(e){} return ivaEarnLoad(force); }
  const sig=syms.sort().join(',');
  if(_ivaE.busy || (!force && sig===_ivaE.sig && Date.now()-_ivaE.at<30*60e3)) return;
  _ivaE.busy=true;
  try{
    if(syms.length){
      const from=new Date(Date.now()-10*864e5).toISOString().slice(0,10);
      const r=await sb.from('earnings_calendar').select('symbol,report_date,time,fiscal_quarter,eps_forecast,n_ests,eps_actual,surprise_pct,last_year_eps').in('symbol',syms).gte('report_date',from).order('report_date');
      if(r.error) throw r.error;
      const rows={}; (r.data||[]).forEach(x=>{ (rows[x.symbol]=rows[x.symbol]||[]).push(x); });
      _ivaE.rows=rows;
    }
    _ivaE.sig=sig; _ivaE.at=Date.now(); _ivaE.failed=false;
  }catch(e){ console.warn('earnings', e); _ivaE.failed=true; _ivaE.sig=sig; _ivaE.at=Date.now(); }
  _ivaE.busy=false;
  try{ if(document.getElementById('page-investments')?.dataset.ivtab==='analysis') ivAnalysisRender(); }catch(e){}
}
function ivaDay(d){ return new Date(d+'T12:00:00').toLocaleDateString('en-CA',{weekday:'short',month:'short',day:'numeric'}); }
function ivaEps(n,c){ return n==null?'n/a':(n<0?'−':'')+(c==='CAD'?'CA$':(c==='US'||c==='USD')?'US$':'$')+Math.abs(n).toFixed(2); }
function ivaLastQuarter(key){
  const f=_ck.rows[key], q=f&&f.data&&ckClean(f.data).quarterly; if(!q||!q.length) return null;
  const last=q[q.length-1], yr=+last.end.slice(0,4), mo=last.end.slice(5,7);
  if(ckDaysSince(last.end)>550) return null;   // years old, so not the latest results
  const prev=q.find(x=>+x.end.slice(0,4)===yr-1 && Math.abs(+x.end.slice(5,7)-+mo)<=1);
  const c=f.data.currency||'USD';
  const chg=(a,b)=>a!=null&&b!=null&&b!==0?(a-b)/Math.abs(b)*100:null;
  return {label:last.label, eps:last.eps, rev:last.revenue, epsChg:chg(last.eps,prev&&prev.eps), revChg:chg(last.revenue,prev&&prev.revenue), cur:c, end:last.end};
}
function ivaEarningsHtml(){
  const T=ivaEarnTargets();
  const note='<div class="iva-note">Dates and analyst estimates from the Nasdaq earnings calendar, which lists U.S. listings in US$. Results from company filings with the U.S. SEC (SEC EDGAR). Dates can move. Facts only, not advice.</div>';
  if(!T.length) return `<div class="iva-card" data-k="earn"><div class="iva-h">Coming up</div><div class="iva-sub">Companies report their results every three months. ETFs, funds and crypto do not, so report dates show up here once you hold a company stock.</div></div>`;
  const _d=new Date(), today=`${_d.getFullYear()}-${String(_d.getMonth()+1).padStart(2,'0')}-${String(_d.getDate()).padStart(2,'0')}`, soon=[], just=[], none=[];
  T.forEach(t=>{
    const list=(t.sym&&_ivaE.rows[t.sym])||[];
    const next=list.find(x=>x.report_date>=today || (x.eps_actual==null && x.report_date>=today.slice(0,8)+'00' && Date.parse(x.report_date)>=Date.now()-2*864e5)), past=[...list].reverse().find(x=>x.report_date<today && x.eps_actual!=null);
    if(next) soon.push({t,x:next}); if(past) just.push({t,x:past});
    if(!next && !past) none.push(t);
  });
  soon.sort((a,b)=>a.x.report_date<b.x.report_date?-1:1);
  const when=x=>{ const n=Math.round((Date.parse(x.report_date+'T12:00:00')-Date.parse(today+'T12:00:00'))/864e5);
    return n<0?'Results coming':n===0?'Today':n===1?'Tomorrow':`In ${n} days`; };
  const tm={before_open:'before the market opens',after_close:'after the market closes'};
  // the calendar is in US$ for every company on it; a Toronto holding is matched to its U.S. listing
  const us=t=>t.us?'':` <span class="iva-e-us">(U.S. listing ${escHtml(t.sym)})</span>`;
  const soonHtml=soon.map(({t,x})=>`<div class="iva-e"><div class="iva-e-top"><b>${escHtml(t.ticker)}</b><span class="iva-e-when">${when(x)}</span></div>
      <div class="iva-e-l">${x.report_date<today?'Reported':'Reports'} ${ivaDay(x.report_date)}${tm[x.time]?', '+tm[x.time]:''}${x.fiscal_quarter?` (quarter ending ${escHtml(x.fiscal_quarter.replace('/',' '))})`:''}.</div>
      ${x.eps_forecast!=null?`<div class="iva-e-s">Analysts expect ${ivaEps(x.eps_forecast,'USD')} a share${us(t)}${x.n_ests?`, ${x.n_ests} estimate${x.n_ests===1?'':'s'}`:''}${x.last_year_eps!=null?`. A year ago it was ${ivaEps(x.last_year_eps,'USD')}`:''}.</div>`:''}</div>`).join('');
  const justHtml=just.map(({t,x})=>{ const beat=x.eps_forecast!=null?(x.eps_actual>=x.eps_forecast):null;
    return `<div class="iva-e"><div class="iva-e-top"><b>${escHtml(t.ticker)}</b><span class="iva-e-when">${beat==null?'Reported':beat?'Above estimate':'Below estimate'}</span></div>
      <div class="iva-e-l">Reported ${ivaDay(x.report_date)}: ${ivaEps(x.eps_actual,'USD')} a share${x.eps_forecast!=null?` vs ${ivaEps(x.eps_forecast,'USD')} expected`:''}${us(t)}.</div></div>`; }).join('');
  const endL=e=>new Date(e+'T12:00:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'});
  const lastHtml=T.map(t=>{ const q=ivaLastQuarter(t.key); if(!q) return '';
    const ch=(v,w)=>v==null?'':`<span class="${ivUD(v)}">${ivAr(v)} ${v<0?'−':'+'}${Math.abs(v).toFixed(Math.abs(v)<10?1:0)}%</span>${w?' '+w:''}`;
    const old=ckDaysSince(q.end)>150;
    return `<div class="iva-e"><div class="iva-e-top"><b>${escHtml(t.ticker)}</b><span class="iva-e-when">Quarter ended ${endL(q.end)}</span></div>
      <div class="iva-e-l">Earned ${ivaEps(q.eps,q.cur)} a share${q.epsChg!=null?`, ${ch(q.epsChg,'from a year earlier')}`:''}.${q.rev!=null?` Sales ${ckBig(q.rev,q.cur)}${q.revChg!=null?`, ${ch(q.revChg,'')}`:''}.`:''}</div>
      ${old?`<div class="iva-e-s">Newer results may be out. ${t.us?'They are not in SEC filings yet.':'Many Canadian companies file their quarterly results in Canada, not with the SEC.'}</div>`:''}</div>`; }).filter(Boolean).join('');
  const loading=_ivaE.busy && !_ivaE.at;
  const missing=none.filter(t=>!t.sym || !_ivaE.at ? true : !(_ivaE.rows[t.sym]||[]).length);
  return `<div class="iva-card" data-k="earn"><div class="iva-h">Coming up</div>
    <div class="iva-sub">When the companies you hold report next, and what they reported last.</div>
    ${loading?'<div class="iva-fact" style="color:var(--muted)">Loading report dates…</div>':''}
    ${_ivaE.failed?'<div class="iva-fact" style="color:var(--muted)">Could not load report dates right now. They will show up next time.</div>':''}
    ${soon.length?`<div class="iva-lab" style="margin-top:0.8rem">Next reports</div>${soonHtml}`:''}
    ${just.length?`<div class="iva-lab" style="margin-top:0.8rem">Just reported</div>${justHtml}`:''}
    ${lastHtml?`<div class="iva-lab" style="margin-top:0.8rem">Latest results in SEC filings</div>${lastHtml}`:''}
    ${_ivaE.at&&missing.length?`<div class="iva-fact" style="color:var(--muted);font-size:0.84rem">No date on file yet for ${missing.map(t=>escHtml(t.ticker)).join(', ')}. ${missing.some(t=>!t.sym)?'Toronto-only companies are not on the U.S. calendar we use.':'Dates usually appear a few weeks before a report.'}</div>`:''}
    ${note}</div>`;
}

function ivJump(id){ ivTab({grove:'grove','alloc-accounts':'holdings','ck-mount':'holdings','iv-trades':'trades'}[id]||'grove'); }
function ivGlancePick(id){
  ivTab('grove');
  setTimeout(()=>{ const el=document.getElementById('gp-'+id); if(!el) return;
    const row=el.parentElement; if(row && row.scrollWidth>row.clientWidth) row.scrollLeft=el.offsetLeft-row.offsetLeft-12;
    window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+window.scrollY-130), behavior:pitReduce?'auto':'smooth'}); },60);
}
// The per-account tiles that sat under the header are gone: the header shows the total, the chart and where the money
// came from, and the grove below shows each account. Kept so older callers still work.
function ivGlance(){ const m=document.getElementById('iv-glance'); if(m){ if(m.innerHTML) m.innerHTML=''; m.hidden=true; m.dataset.sig=''; } }
function lpBackHome(){
  try{ localStorage.removeItem('qs_next_page'); localStorage.removeItem('qs_next'); }catch(e){}
  document.getElementById('auth-screen').style.display='none';
  const lp=document.getElementById('landing-page'); lp.classList.remove('hidden'); lp.scrollTop=0;
  try{ lpWbShow(); }catch(e){}
}
// page: open the demo on that page (the hero's "See a sample plan first" opens the debt page, where the debt-free date is)
function lpTryDemo(page){
  document.getElementById('landing-page').classList.add('hidden');
  startDemo();
  if(typeof page==='string' && page){ try{ showPage(page); window.scrollTo(0,0); }catch(e){} }
  // came from a tool page link to a company: go straight to it
  try{ if(sessionStorage.getItem('qs_lookup')) setTimeout(()=>{ try{ showPage('investments'); }catch(e){} },350); }catch(e){}
}
function lpScrollTo(id){
  const el=document.getElementById(id);
  if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
}
function lpToggleFaq(btn){
  const item=btn.closest('.lp-faq-item');
  const wasOpen=item.classList.contains('open');
  document.querySelectorAll('#landing-page .lp-faq-item').forEach(i=>i.classList.remove('open'));
  if(!wasOpen) item.classList.add('open');
}
function lpFmt(n){return '$'+Math.round(n).toLocaleString('en-CA');}



// ══════════════════════════════════════════
// COMPANY CHECK-UP: real figures and news for the stocks you own
// ══════════════════════════════════════════
// A stock can only be opened here if it is in your holdings. Numbers come from the fundamentals table,
// which a server job fills from each company's own SEC filings (and which checks ownership again
// before fetching anything new). This shows facts only. It never says whether to buy or sell.
const _ck={ rows:{}, sig:null, loading:false, failed:false, sel:null, open:null, metric:'revenue', period:'annual', news:{}, asked:{} };
// one key per stock, the same rule the server uses (stockKey)
function ckKey(raw){
  let t=String(raw||'').toUpperCase().replace(/\s+/g,''), suf='';
  const pre=t.match(/^(TSX|TSXV|NEO|CSE|NYSE|NASDAQ|AMEX|ARCA|BATS):(.+)$/);
  if(pre){ t=pre[2]; suf=({TSX:'TO',TSXV:'V',NEO:'NE',CSE:'CN'})[pre[1]]||''; }
  const m=t.match(/^(.*)\.(TO|NE|V|CN|TRT|TSX|TSXV|US)$/);
  if(m){ t=m[1]; const map={TRT:'TO',TSX:'TO',TSXV:'V',US:''}; suf=(m[2] in map)?map[m[2]]:m[2]; }
  t=t.replace(/\./g,'-');
  const key=suf?`${t}.${suf}`:t;
  return /^[A-Z][A-Z0-9\-]{0,9}(\.(TO|NE|V|CN))?$/.test(key) ? key : null;
}
// the stocks this person holds: key -> { shares, ticker }
function ckOwned(){
  const out={};
  (state.portfolio||[]).forEach(h=>{
    if(!h || !(Number(h.shares)>0) || h.type!=='Stocks') return;
    const k=ckKey(h.ticker); if(!k) return;
    const o=out[k]||(out[k]={shares:0,ticker:String(h.ticker).toUpperCase(),px:0}); o.shares+=Number(h.shares); if(Number(h.price)>0) o.px=Number(h.price);
  });
  return out;
}
function ckCur(c){ return c==='CAD'?'CA$':c==='USD'?'US$':(c||'')+' '; }
// Filed figures can be wrong or old. An EPS whose sign disagrees with the profit it came from is dropped
// (a share split mixed into a derived quarter once showed -13.58), and figures more than about 18 months old are flagged.
function ckClean(d){
  if(!d || d.unsupported) return d;
  const fix=r=>{ if(!r) return r; const o={...r}; if(o.eps!=null && o.netIncome!=null && o.netIncome!==0 && o.eps!==0 && Math.sign(o.eps)!==Math.sign(o.netIncome)) o.eps=null; return o; };
  return {...d, annual:(d.annual||[]).map(fix), quarterly:(d.quarterly||[]).map(fix)};
}
function ckDaysSince(iso){ const t=Date.parse(String(iso||'')+'T12:00:00'); return isFinite(t) ? (Date.now()-t)/864e5 : Infinity; }
// EPS for the price to earnings figure: the last four quarters when they are recent, else the last full year when it is recent, else none
function ckTtm(A,Q){
  const last=A[A.length-1], qOk=Q.length>=4 && ckDaysSince(Q[Q.length-1].end)<200 && Q.slice(-4).every(q=>q.eps!=null);
  if(qOk) return {eps:Q.slice(-4).reduce((s,q)=>s+q.eps,0), how:'share price ÷ last 12 months of EPS'};
  if(last && last.eps!=null && ckDaysSince(last.end)<=550) return {eps:last.eps, how:`share price ÷ EPS for ${last.label}`};
  return {eps:null, how:'no recent profit figures'};
}
function ckBig(n,c){ if(n==null||!isFinite(n)) return 'n/a'; const a=Math.abs(n), sg=n<0?'-':'', u=ckCur(c);
  return a>=1e12? sg+u+(a/1e12).toFixed(2)+'T' : a>=1e9? sg+u+(a/1e9).toFixed(1)+'B' : a>=1e6? sg+u+(a/1e6).toFixed(0)+'M' : sg+u+a.toLocaleString('en-CA',{maximumFractionDigits:0}); }
function ckAmt(n,c){ return n==null||!isFinite(n) ? 'n/a' : (n<0?'-':'')+ckCur(c)+Math.abs(n).toLocaleString('en-CA',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function ckPct(a,b){ if(a==null||b==null||!(b>0)) return null; return (a-b)/b*100; }
function ckChange(p){ if(p==null) return ''; const up=p>=0; return `<em class="${up?'up':'down'}">${up?'▲ +':'▼ −'}${Math.abs(p).toFixed(Math.abs(p)<10?1:0)}% vs the year before</em>`; }
async function ckLoad(keys){
  if(_ck.loading) return; _ck.loading=true; _ck.failed=false;
  try{
    const r=await sb.from('fundamentals').select('symbol,name,data,updated_at').in('symbol',keys);
    if(r.error || !Array.isArray(r.data)) throw new Error(r.error?r.error.message:'no data');
    r.data.forEach(x=>{ if(x && x.data && keys.includes(x.symbol)) _ck.rows[x.symbol]=x; });
    // anything not on file yet: ask the server, which checks these are really in your saved holdings
    const missing=keys.filter(k=>!_ck.rows[k] && !_ck.asked[k]);
    if(missing.length && currentUser && !currentUser.isDemo){
      missing.forEach(k=>_ck.asked[k]=1);
      for(let i=0;i<missing.length;i+=6){
        const f=await sb.functions.invoke('refresh-fundamentals',{ body:{ symbols:missing.slice(i,i+6) } });
        ((f.data&&f.data.rows)||[]).forEach(x=>{ if(x && x.data) _ck.rows[x.symbol]=x; });
      }
    }
  }catch(e){ console.warn('check-up load', e); _ck.failed=true; }
  _ck.loading=false; ckRender();
}
function ckToggle(key, acc){
  const same=_ck.open && _ck.open.key===key && _ck.open.acc===acc;
  _ck.open = same ? null : {key, acc}; _ck.sel = same ? null : key; _ck.sig=null;
  if(!same){ _ivOpen[acc]=true; try{ if(typeof QA!=='undefined') QA.log('stock_check',{s:key}); }catch(e){} }
  renderAllocator(); ckRender();
  if(!same) ckNews(key);
  if(!same) setTimeout(()=>{ const m=document.getElementById('ck-mount'); if(m){ const top=m.getBoundingClientRect().top; if(top<110 || top>window.innerHeight*0.7) window.scrollTo({top:Math.max(0,top+window.scrollY-170), behavior:pitReduce?'auto':'smooth'}); } },60);
}
function ckPick(key){ _ck.sel=key; ckRender(); }
function ckSet(k,v){ _ck[k]=v; ckRender(); }
// News loads by itself when a check-up opens. Headlines are kept for six hours so reopening costs nothing.
async function ckNews(key, force){
  const own=ckOwned(); if(!own[key]) return;                      // news is for stocks you own
  if(_ck.news[key] && !force) return;
  try{ const c=JSON.parse(sessionStorage.getItem('qs_news_'+key)||'null'); if(!force && c && Date.now()-c.t<6*3600e3 && Array.isArray(c.list) && c.list.length){ _ck.news[key]={list:c.list}; ckRender(); return; } }catch(e){}
  _ck.news[key]={loading:true}; ckRender();
  const sym=key.split('.')[0].replace(/-/g,'.');
  let list=[]; try{ list=await fetchNewsForTicker(sym) || []; }catch(e){ list=[]; }
  list=list.slice(0,4).map(a=>{ const ts=(a.ticker_sentiment||[]).find(t=>t.ticker===sym);
    return { title:String(a.title||'Untitled'), url:String(a.url||''), source:String(a.source||''), time:a.time_published||'', score: ts?ts.ticker_sentiment_score:a.overall_sentiment_score }; });
  _ck.news[key]={list};
  try{ if(list.length) sessionStorage.setItem('qs_news_'+key, JSON.stringify({t:Date.now(), list})); }catch(e){}
  ckRender();
}
function ckNewsHtml(key){
  const n=_ck.news[key];
  if(!n || n.loading) return `<div class="ck-wait" style="padding:0.4rem 0">Finding the latest headlines…</div>`;
  if(!n.list.length) return `<div class="ck-fact">No recent headlines found right now. <button type="button" class="ck-link" onclick="ckNews('${key}',true)">Try again</button></div>`;
  return n.list.map(a=>{ const tag='';   // no Bullish or Bearish labels on a company you own: that reads like a call to buy or sell
    const safe=/^https?:\/\//i.test(a.url)?a.url:'#';
    return `<a class="ck-news" href="${escHtml(safe)}" target="_blank" rel="noopener"><b>${escHtml(a.title)}</b><span>${tag}${escHtml(a.source)}${a.time?' · '+formatNewsDate(a.time):''}</span></a>`; }).join('');
}
function ckRender(){
  const m=document.getElementById('ck-mount'); if(!m) return;
  const own=ckOwned();
  if(!_ck.open || !own[_ck.open.key]){ _ck.open=null; m.remove(); return; }
  _ck.sel=_ck.open.key;
  const keys=[_ck.sel];
  const head=`<div class="ck-head"><div class="ck-title">Company check-up</div><button type="button" class="ck-x" onclick="ckToggle(${jsq(_ck.sel)},${jsq(_ck.open.acc)})" aria-label="Close check-up">×</button></div>`;
  const sig=keys.join(',');
  if(_ck.sig!==sig){ _ck.sig=sig; _ck.failed=false; if(!_ck.rows[_ck.sel]) ckLoad(keys); }
  const key=_ck.sel, row=_ck.rows[key], o=own[key];
  // the row this was opened from: its account, its shares, and the price in the currency that listing trades in
  const all=(state.portfolio||[]).filter(h=>h && Number(h.shares)>0 && h.type==='Stocks' && ckKey(h.ticker)===key);
  const inAcc=all.filter(h=>h.accountId===_ck.open.acc), acc=(state.accounts||[]).find(a=>a.id===_ck.open.acc);
  const hh=inAcc[0]||all[0]||{}, shAcc=(inAcc.length?inAcc:all).reduce((s,h)=>s+Number(h.shares),0);
  const lc=hCur(hh), lpx=Number(hh.price)>0?Number(hh.price):0, lday=hh.priceDay||null;
  const fmtSh=n=>(+(+n).toFixed(4)).toLocaleString('en-CA');
  const accName=acc?escHtml(String(acc.name||acc.type||'this account')):'this account';
  const shell=inner=>{ m.innerHTML=`<div class="ck">${head}${inner}</div>`; };
  const newsBlock=`<div class="ck-newswrap"><div class="ck-newshead">Latest news on ${escHtml(o.ticker)}</div>${ckNewsHtml(key)}</div>`;
  const pxLine=lpx?`${ckAmt(lpx,lc)} a share${lday?` on ${escHtml(ivDayLabel(lday))}`:hh.priceSymbol?'':' (the price you entered)'}${lday&&ivIsStale(lday)?' '+ivStaleTag(lday):''}`:'';
  const worth=lpx?`At ${ckAmt(lpx,lc)} a share, ${inAcc.length?'those are':'they are'} worth about ${ckAmt(shAcc*lpx,lc)}${lc==='USD'&&qsFxRate()?` (${ivM(shAcc*lpx*qsFxRate())})`:''}.`:'';
  const ownHead=`<b>You own ${fmtSh(shAcc)} share${shAcc===1?'':'s'}${inAcc.length?` in ${accName}`:''}</b>${o.shares>shAcc+1e-9?` (${fmtSh(o.shares)} across all your accounts)`:''}.`;
  if(!row){
    const msg=_ck.loading?'Loading company numbers…'
      : _ck.failed?`Couldn't load company numbers right now. <button type="button" class="ck-link" onclick="_ck.sig=null;_ck.asked={};ckRender()">Try again</button>`
      : (currentUser&&currentUser.isDemo)?'Company figures load once you have your own account.'
      : 'Loading company numbers…';
    return shell(`<div class="ck-name"><b>${escHtml(o.ticker)}</b><span>${pxLine}</span></div><div class="ck-own">${ownHead} ${worth}</div><div class="ck-wait">${msg}</div>${newsBlock}`);
  }
  const d=ckClean(row.data);
  if(d.unsupported){
    const why=d.reason==='different_company'?'That ticker in Canada is a different company from the one filing under the same letters in the US, so we can\'t match its reports.'
      : d.reason==='no_figures'?'This company files in the US, but not in a format we can read sales and profit from.'
      : 'It doesn\'t file company reports with the U.S. regulator. That is normal for funds, ETFs and many companies listed only in Canada.';
    return shell(`<div class="ck-name"><b>${escHtml(String(row.name||o.ticker))}</b><span>${escHtml(o.ticker)}${pxLine?' · '+pxLine:''}</span></div><div class="ck-own">${ownHead} ${worth}</div><div class="ck-note">Not in SEC filings. ${why}</div>${newsBlock}`);
  }
  const A=d.annual, Q=d.quarterly||[], cur=d.currency||'USD', curName=cur==='CAD'?'Canadian':'US';
  const last=A[A.length-1], prev=A[A.length-2]||{};
  const price=d.price ? {amount:d.price.amount??d.price.usd, day:d.price.day, cur:d.price.currency||cur} : null;
  const T=ckTtm(A,Q), ttm=T.eps, oldYear=ckDaysSince(last.end)>550;
  const pe=price&&price.amount>0&&ttm>0&&price.cur===cur ? price.amount/ttm : null;   // price and profit in the same currency, or no P/E
  const margin=last.revenue>0&&last.netIncome!=null ? last.netIncome/last.revenue*100 : null;
  const yieldPct=!oldYear&&price&&price.cur===cur&&last.dps>0 ? last.dps/price.amount*100 : null;
  const endL=e=>new Date(e+'T12:00:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'});
  // a Canadian listing priced far below the US share is a CDR (a small fraction of one share), whatever its name says
  const isCdr = !!d.receipt || (key.includes('.') && cur==='USD' && price && lc==='CAD' && lpx>0 && lpx < price.amount*(qsFxRate()||1.35)*0.6);   // 1.35: a rough rate, only to tell a CDR from the real share
  const ownLine = isCdr
    ? `<div class="ck-own"><b>You own ${fmtSh(shAcc)} of the Canadian CDR${inAcc.length?` in ${accName}`:''}.</b> It tracks this same company, but one CDR is a small fraction of one US share, so the per-share figures here don't apply one-for-one. ${worth}</div>`
    : `<div class="ck-own">${ownHead} ${worth}${last.eps!=null&&!oldYear?` Their slice of the profit for the year ended ${endL(last.end)} was about ${ckAmt(shAcc*last.eps,cur)} (${ckAmt(last.eps,cur)} a share).`:''}</div>`;
  const oneOff=last.opIncome>0 && last.netIncome>last.opIncome*1.08;
  const tile=(lbl,val,sub)=>`<div class="ck-tile"><span>${lbl}</span><b>${val}</b>${sub||''}</div>`;
  const tiles=[
    tile('Sales (revenue)', ckBig(last.revenue,cur), ckChange(ckPct(last.revenue,prev.revenue))),
    tile('Profit (net income)', ckBig(last.netIncome,cur), ckChange(ckPct(last.netIncome,prev.netIncome))),
    tile('Earnings per share', ckAmt(last.eps,cur), ckChange(ckPct(last.eps,prev.eps))),
    tile('Profit margin', margin==null?'n/a':margin.toFixed(1)+'%', '<em>of each sales dollar kept as profit</em>'),
    tile('Price to earnings', pe==null?'n/a':pe.toFixed(1), `<em>${pe==null&&price&&price.cur!==cur?'price and profit are in different currencies':T.how}${pe!=null&&key.includes('.')&&cur==='USD'?', using the US$ share price':''}</em>`),
    tile('Dividend per share', last.dps>0?ckAmt(last.dps,cur):(last.dps===0?'None':'Not in SEC filings'), yieldPct?`<em>about ${yieldPct.toFixed(1)}% of the share price a year</em>`:last.dps>0||last.dps===0?'<em>paid over the year</em>':'<em>check the company\'s own reports</em>'),
  ].join('');
  const hasQ=Q.length>=2; if(!hasQ && _ck.period==='quarterly') _ck.period='annual';
  const rows=(_ck.period==='annual'?A:Q), fkey=_ck.metric==='profit'?'netIncome':_ck.metric;
  const vals=rows.map(r=>r[fkey]), max=Math.max(1e-9,...vals.map(v=>Math.abs(v||0)));
  const fmtV=v=>fkey==='eps'?ckAmt(v,cur):ckBig(v,cur);
  const bars=rows.map((r,i)=>{ const v=vals[i], h=v==null?0:Math.max(3,Math.abs(v)/max*100);
    return `<div class="ck-bar"><span class="ck-bar-v">${v==null?'n/a':fmtV(v)}</span><div class="ck-bar-fill${v<0?' neg':''}${i===rows.length-1?' cur':''}" style="height:${h}%"></div><span class="ck-bar-l">${_ck.period==='annual'?r.label.replace('FY20',"'"):r.label.replace(' 20'," '")}</span></div>`; }).join('');
  const seg=(k,opts)=>`<div class="ck-seg" role="group">${opts.map(([v,l])=>`<button type="button" class="${_ck[k]===v?'on':''}" onclick="ckSet('${k}','${v}')" aria-pressed="${_ck[k]===v}">${l}</button>`).join('')}</div>`;
  const revYears=A.slice(1).filter((r,i)=>r.revenue!=null&&A[i].revenue!=null);
  const upYears=A.slice(1).filter((r,i)=>r.revenue!=null&&A[i].revenue!=null&&r.revenue>A[i].revenue).length;
  const lastQ=Q[Q.length-1], newerQ=lastQ && lastQ.end>last.end;
  shell(`
    <div class="ck-name"><b>${escHtml(String(row.name))}</b><span>${escHtml(o.ticker)}${pxLine?' · '+pxLine:''}</span></div>
    ${ownLine}
    ${oldYear?`<div class="ck-note"><b>These figures are old.</b> The newest full year we could read ended ${endL(last.end)}. The company may now file under a different name, so check its latest report before relying on them.</div>`:''}
    <div class="ck-cap">Results for the year ended ${endL(last.end)} (${escHtml(last.label)}), in ${curName} dollars${newerQ?`. The latest quarter on file ended ${endL(lastQ.end)}`:''}</div>
    <div class="ck-tiles">${tiles}</div>
    ${oneOff?`<div class="ck-note">Profit this year was higher than what the main business earned (${ckBig(last.opIncome,cur)}). The rest came from things like investment gains, which may not repeat.</div>`:''}
    <div class="ck-chart-head">${seg('metric',[['revenue','Sales'],['profit','Profit'],['eps','EPS']])}${hasQ?seg('period',[['annual','Yearly'],['quarterly','Quarterly']]):''}</div>
    <div class="ck-chart" role="img" aria-label="${_ck.metric} by ${_ck.period==='annual'?'year':'quarter'} for ${escHtml(String(row.name))}, in ${curName} dollars">${bars}</div>
    ${revYears.length?`<div class="ck-fact">Sales grew in ${upYears} of the last ${revYears.length} year${revYears.length===1?'':'s'}.</div>`:''}
    ${newsBlock}
    <details class="ck-learn"><summary>What do these numbers mean?</summary>
      <p><b>Sales (revenue)</b> is all the money the company took in from customers.</p>
      <p><b>Profit (net income)</b> is what was left after every cost and tax.</p>
      <p><b>Earnings per share (EPS)</b> is the profit divided by the number of shares. If you own one share, this is your slice of the year's profit.</p>
      <p><b>Profit margin</b> is profit as a share of sales. Higher means the company keeps more of each dollar.</p>
      <p><b>Price to earnings (P/E)</b> is how many dollars people pay today for each dollar of yearly profit. A higher number means buyers expect more growth. It is not a score for good or bad.</p>
      <p><b>Dividend</b> is cash the company pays out to shareholders. Many growing companies pay little or none.</p>
    </details>
    <div class="ck-foot">Company figures are in ${curName} dollars, from SEC EDGAR filings (U.S.-listed companies only). They update daily. Each company's year ends in a different month. ${lc!==cur&&lpx?`Your share price is in ${lc==='CAD'?'CA$':lc==='USD'?'US$':escHtml(lc)}, the currency ${escHtml(o.ticker)} trades in. `:''}Prices from market data feeds, delayed at least 15 minutes. This is information, not advice to buy or sell.</div>`);
}

// ══════════════════════════════════════════
// LOOK UP ANY ASSET: search, price history, analysis and company figures
// Data: the company-lookup function (Yahoo prices and search, SEC filings). Information only, never advice.
// ══════════════════════════════════════════
// Plain shortcuts to common Canadian ETFs and big Canadian companies. Listed in a fixed order, never ranked by anything.
const AS_POPULAR=[['XEQT.TO','XEQT'],['VEQT.TO','VEQT'],['XGRO.TO','XGRO'],['VGRO.TO','VGRO'],['VFV.TO','VFV'],['XIC.TO','XIC'],['ZSP.TO','ZSP'],['RY.TO','RBC'],['TD.TO','TD'],['ENB.TO','Enbridge']];
let _as={q:'',t:null,res:[],sel:-1,seq:0,view:null,range:'1y',busy:false};
// a heatmap tile's "Track it in Qualisight" link carries ?lookup=TICKER: open it once the Investments page shows
try{ const lk=new URLSearchParams(location.search).get('lookup');
  if(lk && /^[A-Za-z0-9.\-]{1,12}$/.test(lk)) sessionStorage.setItem('qs_lookup', lk.toUpperCase());
  else if(lk && /^([A-Za-z0-9.\-]{1,12},){1,7}[A-Za-z0-9.\-]{1,12}$/.test(lk)){ const set=lk.toUpperCase().split(','); sessionStorage.setItem('qs_lookup', set[0]); sessionStorage.setItem('qs_lookup_set', set.join(',')); }
}catch(e){}
const AS_NAMES={'RY.TO':'RBC','TD.TO':'TD','BNS.TO':'Scotiabank','BMO.TO':'BMO','CM.TO':'CIBC','NA.TO':'National Bank'};
// already signed in: once the app is showing, go to Investments so the company opens
(function(){ let n=0; const t=setInterval(()=>{ n++; try{
  const lk=sessionStorage.getItem('qs_lookup'), lp=document.getElementById('landing-page');
  if(!lk || n>24){ clearInterval(t); return; }
  if(typeof currentUser!=='undefined' && currentUser && !currentUser.isDemo && lp && lp.classList.contains('hidden')){ clearInterval(t); showPage('investments'); }
}catch(e){ clearInterval(t); } },500); })();
function asInit(){
  try{ const lk=sessionStorage.getItem('qs_lookup'); const pg=document.getElementById('page-investments');
    if(lk && pg && pg.classList.contains('active') && typeof currentUser!=='undefined' && currentUser){ sessionStorage.removeItem('qs_lookup');
      setTimeout(()=>asOpen(lk),300); } }catch(e){}
  asSheetBind();
  const c=document.getElementById('as-chips'); if(!c) return;
  let set=[]; try{ set=(sessionStorage.getItem('qs_lookup_set')||'').split(',').filter(x=>/^[A-Z0-9.\-]{1,12}$/.test(x)); }catch(e){}
  if(set.length>1){ if(c.dataset.done==='set') return; c.dataset.done='set';
    const big=set.every(x=>/^(RY|TD|BNS|BMO|CM|NA)\.TO$/.test(x));
    c.innerHTML=`<span>${big?'The Big Six:':'Your list:'}</span>`+set.map(x=>`<button type="button" onclick="asOpen('${x}')">${escHtml(AS_NAMES[x]||x)}</button>`).join('');
    return; }
  if(c.dataset.done==='2') return; c.dataset.done='2';
  c.innerHTML='<div class="as-chips-h">Common Canadian ETFs and stocks people track</div><div class="as-chips-row">'+AS_POPULAR.map(([s,n])=>`<button type="button" onclick="asOpen('${s}');try{QA.log('as_chip',{s:'${s}'})}catch(e){}">${escHtml(n)}</button>`).join('')+'</div><div class="as-chips-n">Shortcuts, not suggestions.</div>';
}
// ── The company view opens as a sheet over the page (from the bottom on a phone), not in the middle of the page ──
function asSheetBind(){
  const v=document.getElementById('as-view'); if(!v || v.dataset.sheet) return; v.dataset.sheet='1';
  v.addEventListener('click',e=>{ if(e.target===v) asClose(); });
  // Esc closes only the top sheet: if the add sheet was open when the key went down, it is the one that closes
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') _as.escUnder=!!document.getElementById('inv-overlay')?.classList.contains('open'); },true);
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && !e.defaultPrevented && !_as.escUnder && v.classList.contains('open')) asClose(); });
  v.addEventListener('keydown',e=>{ if(e.key!=='Tab' || !v.classList.contains('open')) return;   // keep Tab inside the sheet
    const f=[...v.querySelectorAll('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled && x.offsetParent!==null); if(!f.length) return;
    const first=f[0], last=f[f.length-1];
    if(e.shiftKey && (document.activeElement===first || !v.contains(document.activeElement))){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); } });
  const ov=document.getElementById('inv-overlay');
  if(ov && 'MutationObserver' in window) new MutationObserver(()=>{ if(!ov.classList.contains('open') && v.classList.contains('open') && _as.view && _as.view.a){ try{ asRender(); }catch(e){} } }).observe(ov,{attributes:true,attributeFilter:['class']});
}
function asSheetOpen(){
  const v=document.getElementById('as-view'); if(!v) return;
  if(!v.classList.contains('open')){ _as.ret=document.activeElement; v.classList.add('open'); v.setAttribute('role','dialog'); v.setAttribute('aria-modal','true'); v.setAttribute('aria-label','Company details'); document.body.classList.add('as-lock'); }
}
// "I own this": opens the one-number add sheet with this asset filled in. A shortcut for your own records, never a suggestion.
function ivOwnFallback(o){
  const cls=o.type==='crypto'?'Crypto':o.type==='etf'?'ETF':o.type==='metal'?'Metal':'Stocks';
  window._asPrefill={tk:String(o.ticker||''), name:o.name||'', price:o.price>0?+(+o.price).toFixed(2):null, cur:String(o.cur||'').toUpperCase()};
  if(cls==='Metal') openInvest({prefill:o, accType:'Gold', cls});
  else if(cls==='Crypto') openInvest({prefill:o, accType:'Crypto', cls});
  else { const acc=(state.accounts||[]).find(x=>['TFSA','RRSP','FHSA','Cash'].includes(invTypeOf(x))); openInvest(acc?{prefill:o, accountId:acc.id, cls}:{prefill:o, cls}); }
}
function ivOwn(o, src){
  if(!o || !o.ticker) return;
  if(typeof ivOwnSheet==='function') ivOwnSheet({...o, src}); else ivOwnFallback(o);
}
// the one primary action on an empty Investments page
function ivStartGo(){ if(typeof ivOwnSheet==='function') ivOwnSheet({src:'empty'}); else addPortfolioEntry(); }
function asTypeOf(type, sym){ if(/^(GC|SI|PL|PA)=F$/.test(String(sym||''))) return 'metal'; return {EQUITY:'stock',ETF:'etf',CRYPTOCURRENCY:'crypto'}[type]; }
function asOwnTicker(sym, type){ sym=String(sym||'').toUpperCase(); return type==='CRYPTOCURRENCY'?sym.replace(/-(CAD|USD)$/,''):sym; }
function asOwnFromResult(i){
  const r=_as.res[i]; if(!r) return;
  const usx=['NMS','NYQ','NGM','NCM','ASE','PCX','BTS','NAS','NYS','PNK'];
  const cur=r.canadian?'CAD':/-CAD$/.test(r.symbol)?'CAD':/-USD$/.test(r.symbol)||usx.includes(r.exchange)?'USD':null;
  ivOwn({ticker:asOwnTicker(r.symbol,r.type), name:r.name||'', price:null, cur, type:asTypeOf(r.type,r.symbol)}, 'search');
}
function asOwnFromView(){
  const a=_as.view&&_as.view.a; if(!a) return;
  ivOwn({ticker:asOwnTicker(a.symbol,a.type), name:a.name||'', price:a.price>0?+a.price:null, cur:String(a.currency||'').toUpperCase()||null, type:asTypeOf(a.type,a.symbol)}, 'asset');
}
async function asCall(body){
  if(typeof sb==='undefined' || !sb.functions) throw new Error('offline');
  const r=await sb.functions.invoke('company-lookup',{ body });
  if(r.error) throw r.error; return r.data||{};
}
function asType(v){
  _as.q=v.trim(); clearTimeout(_as.t);
  const list=document.getElementById('as-list');
  if(_as.q.length<1){ list.hidden=true; list.innerHTML=''; return; }
  list.hidden=false; list.innerHTML='<div class="as-msg">Searching…</div>';
  _as.t=setTimeout(()=>asSearch(_as.q),280);
}
async function asSearch(q){
  const my=++_as.seq, list=document.getElementById('as-list');
  let res=[];
  try{ res=(await asCall({action:'search',q})).results||[]; }catch(e){ if(my===_as.seq) list.innerHTML='<div class="as-msg">Search is not reachable right now. Check your connection and try again.</div>'; return; }
  if(my!==_as.seq) return;
  // Canadian listings first: this is a Canadian app
  res.sort((a,b)=>(b.canadian?1:0)-(a.canadian?1:0));
  _as.res=res; _as.sel=-1;
  try{ QA.log('as_search',{n:res.length}); }catch(e){}
  if(!res.length){ list.innerHTML=`<div class="as-msg">Nothing found for "${escHtml(q)}". Try the ticker, like RY.TO or AAPL.</div>`; return; }
  const kind={EQUITY:'Stock',ETF:'ETF',CRYPTOCURRENCY:'Crypto',MUTUALFUND:'Fund',INDEX:'Index'};
  const canOwn=t=>['EQUITY','ETF','CRYPTOCURRENCY','MUTUALFUND'].includes(t);
  list.innerHTML=res.map((r,i)=>`<div class="as-row"><button type="button" class="as-opt" id="as-o${i}" onclick="asOpen(${jsq(r.symbol)})" aria-label="${escHtml(r.symbol+', '+(r.name||'')+'. See details')}"><b>${escHtml(r.symbol)}</b><span>${escHtml(r.name)}</span><i class="${r.canadian?'ca':''}">${r.canadian?'Canada':escHtml(r.exchange||'')}${kind[r.type]?' · '+kind[r.type]:''}</i></button>${canOwn(r.type)?`<button type="button" class="as-own" onclick="asOwnFromResult(${i})" aria-label="${escHtml('I own '+r.symbol)}">I own this</button>`:''}</div>`).join('');
}
function asKey(e){
  const n=_as.res.length; if(document.getElementById('as-list').hidden) return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); if(!n) return; _as.sel=(_as.sel+(e.key==='ArrowDown'?1:-1)+n)%n;
    document.querySelectorAll('.as-opt').forEach((o,i)=>o.classList.toggle('on',i===_as.sel)); return; }
  if(e.key==='Enter'){ e.preventDefault(); const r=_as.res[_as.sel<0?0:_as.sel]; if(r) asOpen(r.symbol); else if(/^[A-Za-z0-9.\-]{1,12}$/.test(_as.q)) asOpen(_as.q.toUpperCase()); }
  if(e.key==='Escape'){ document.getElementById('as-list').hidden=true; }
}
async function asOpen(sym){
  sym=String(sym||'').toUpperCase(); if(!sym) return;
  const list=document.getElementById('as-list'); if(list){ list.hidden=true; }
  const inp=document.getElementById('as-in'); if(inp) inp.value='';
  const v=document.getElementById('as-view'); if(!v) return;
  asSheetBind();
  _as.view={sym, loading:true}; _as.range='1y';
  v.innerHTML=`<div class="av"><div class="av-top"><div class="av-name"><h3>${escHtml(sym)}</h3></div><button type="button" class="av-x" onclick="asClose()" aria-label="Close">×</button></div><div class="av-wait">Loading ${escHtml(sym)}…</div></div>`;
  asSheetOpen();
  try{ v.querySelector('.av-x').focus({preventScroll:true}); }catch(e){}
  try{ QA.log('as_open',{s:sym}); }catch(e){}
  let d;
  try{ d=await asCall({action:'lookup',symbol:sym}); }catch(e){ d={error:'down'}; }
  if(!_as.view || _as.view.sym!==sym) return;
  if(d.error){
    const msg=d.error==='signin'?`${escHtml(d.message)} <button type="button" class="ck-link" onclick="exitDemo()">Make a free account</button>`
      : d.error==='not_found'?'No prices found for that ticker. Canadian listings end in .TO, like RY.TO.'
      : 'Couldn\'t reach the market data right now. Try again in a minute.';
    v.innerHTML=`<div class="av"><div class="av-top"><div class="av-name"><h3>${escHtml(sym)}</h3></div><button type="button" class="av-x" onclick="asClose()" aria-label="Close">×</button></div><div class="av-wait">${msg}</div></div>`;
    return;
  }
  _as.view={sym, a:d.asset, f:d.fund};
  asRender();
  try{ v.querySelector('.av-x').focus({preventScroll:true}); }catch(e){}
  asExtrasLoad(sym);
}
// ── Earnings and news for any company you look up ──
const _asx={};   // sym -> {earn:[...]|null, news:[...]|null, earnErr, newsErr}
function asCalSym(){
  const v=_as.view; if(!v||!v.a) return null;
  const a=v.a, sym=(a.symbol||v.sym).toUpperCase(), fd=v.f&&v.f.data;
  const m=sym.match(/^(.*)\.(TO|NE|V|CN)$/);
  if(!m) return sym.replace(/\./g,'-');
  return fd && !fd.unsupported && !fd.receipt ? m[1].replace(/\./g,'-') : null;   // a Toronto listing of a company that also files in the US
}
async function asExtrasLoad(sym){
  const v=_as.view; if(!v||!v.a) return;
  const x=_asx[sym]=_asx[sym]&&Date.now()-_asx[sym].at<15*60e3?_asx[sym]:{at:Date.now(), earn:null, news:null};
  const done=()=>{ if(_as.view&&_as.view.sym===sym){ const el=document.getElementById('av-extra'); if(el) el.innerHTML=asExtrasHtml(); } };
  const jobs=[];
  if(v.a.type==='EQUITY' && x.earn===null){
    const cs=asCalSym();
    if(!cs) x.earn=[];
    else jobs.push((async()=>{ try{ const from=new Date(Date.now()-10*864e5).toISOString().slice(0,10);
      const r=await sb.from('earnings_calendar').select('report_date,time,fiscal_quarter,eps_forecast,n_ests,eps_actual,last_year_eps').eq('symbol',cs).gte('report_date',from).order('report_date');
      if(r.error) throw r.error; x.earn=r.data||[]; }catch(e){ x.earn=[]; x.earnErr=true; } done(); })());
  }
  if(x.news===null) jobs.push((async()=>{ try{ const r=await asCall({action:'news', symbol:(v.a.symbol||sym), name:v.a.name||''});
      const seen=new Set(); x.news=(r.news||[]).filter(n=>{ const k=String(n.title||'').toLowerCase(); if(!k||seen.has(k)) return false; seen.add(k); return true; }); }
    catch(e){ x.news=[]; x.newsErr=true; } done(); })());
  done(); await Promise.all(jobs);
}
function asAgo(t){ if(!t) return ''; const s=Date.now()/1000-t; if(s<3600) return Math.max(1,Math.round(s/60))+' min ago'; if(s<86400) return Math.round(s/3600)+' h ago'; if(s<7*86400) return Math.round(s/86400)+' d ago';
  return new Date(t*1000).toLocaleDateString('en-CA',{month:'short',day:'numeric'}); }
function asExtrasHtml(){
  const v=_as.view; if(!v||!v.a) return '';
  const a=v.a, sym=(a.symbol||v.sym).toUpperCase(), x=_asx[v.sym]||{}, fd=ckClean(v.f&&v.f.data);
  let out='';
  if(a.type==='EQUITY'){
    const _d=new Date(), today=`${_d.getFullYear()}-${String(_d.getMonth()+1).padStart(2,'0')}-${String(_d.getDate()).padStart(2,'0')}`;
    const usd='US';   // the earnings calendar is in US dollars for every company on it
    const E=x.earn||[], next=E.find(r=>r.report_date>=today), past=[...E].reverse().find(r=>r.report_date<today && r.eps_actual!=null);
    const pendingToday=!next && [...E].reverse().find(r=>r.report_date<today && r.eps_actual==null && Date.parse(r.report_date)>=Date.now()-2*864e5);
    const tm={before_open:'before the market opens',after_close:'after the market closes'};
    const days=d=>Math.round((Date.parse(d+'T12:00:00')-Date.parse(today+'T12:00:00'))/864e5);
    let cal='';
    if(x.earn===null) cal='<div class="av-wait" style="padding:0.3rem 0">Checking the earnings calendar…</div>';
    else {
      if(next){ const n=days(next.report_date);
        cal+=`<div class="ax-next"><span class="ax-pill">${n===0?'Today':n===1?'Tomorrow':'In '+n+' days'}</span><div><b>Next report: ${ivaDay(next.report_date)}</b>${tm[next.time]?`, ${tm[next.time]}`:''}.${next.fiscal_quarter?` Quarter ending ${escHtml(next.fiscal_quarter.replace('/',' '))}.`:''}
          ${next.eps_forecast!=null?`<small>Analysts expect ${ivaEps(next.eps_forecast,usd)} a share${next.n_ests?` (${next.n_ests} estimate${next.n_ests===1?'':'s'})`:''}${next.last_year_eps!=null?`. Same quarter last year: ${ivaEps(next.last_year_eps,usd)}`:''}.</small>`:''}</div></div>`; }
      if(pendingToday) cal+=`<div class="ax-next"><span class="ax-pill">Just out</span><div><b>Reported ${ivaDay(pendingToday.report_date)}</b>. The result shows here within a day.${pendingToday.eps_forecast!=null?`<small>Analysts expected ${ivaEps(pendingToday.eps_forecast,usd)} a share.</small>`:''}</div></div>`;
      if(past){ const beat=past.eps_forecast!=null?past.eps_actual>=past.eps_forecast:null;
        cal+=`<div class="ax-next"><span class="ax-pill ${beat==null?'':beat?'up':'down'}">${beat==null?'Reported':beat?'Above estimate':'Below estimate'}</span><div><b>Reported ${ivaDay(past.report_date)}: ${ivaEps(past.eps_actual,usd)} a share</b>${past.eps_forecast!=null?` vs ${ivaEps(past.eps_forecast,usd)} expected`:''}.</div></div>`; }
      if(sym.includes('.') && asCalSym()) cal+=`<p class="av-note" style="margin-top:0.2rem">Report dates and estimates are for the U.S. listing, ${escHtml(asCalSym())}, in US$.</p>`;
      if(!next && !past && !pendingToday) cal+=`<p class="av-note" style="margin-top:0.2rem">${asCalSym()?'No report date on the calendar yet. Dates usually appear 4 to 8 weeks before a report.':'Report dates come from a US calendar, so Toronto-only companies do not have one here yet.'}</p>`;
    }
    // last quarters from the filings
    let qs='';
    const Q=(fd&&!fd.unsupported&&fd.quarterly)||[];
    if(Q.length>=2){
      const fc=fd.currency||'USD', last=Q.slice(-6);
      const yoy=(r,key)=>{ const y=+r.end.slice(0,4), mo=+r.end.slice(5,7); const p=Q.find(q=>+q.end.slice(0,4)===y-1 && Math.abs(+q.end.slice(5,7)-mo)<=1); return p&&p[key]!=null&&r[key]!=null&&p[key]!==0?(r[key]-p[key])/Math.abs(p[key])*100:null; };
      const mx=Math.max(1e-9,...last.map(r=>Math.abs(r.eps||0)));
      const pc=v2=>v2==null?'<td></td>':`<td class="${v2>=0?'up':'down'}">${v2>=0?'▲ +':'▼ −'}${Math.abs(v2).toFixed(Math.abs(v2)<10?1:0)}%</td>`;
      qs=`<div class="av-bars ax-q" role="img" aria-label="Earnings per share by quarter">${last.map((r,i)=>{ const hh=r.eps==null?0:Math.max(3,Math.abs(r.eps)/mx*100); return `<div class="av-bar"><small>${r.eps==null?'':ckAmt(r.eps,fc)}</small><div class="${i===last.length-1?'cur':''}${r.eps<0?' neg':''}" style="height:${hh}%"></div><span>${escHtml(r.label.replace(' 20',"'"))}</span></div>`; }).join('')}</div>
        <table class="ax-t"><thead><tr><th>Quarter</th><th>EPS</th><th>vs year before</th><th>Sales</th><th>vs year before</th></tr></thead><tbody>
        ${last.slice().reverse().slice(0,4).map(r=>`<tr><td>${escHtml(r.label)}</td><td>${ckAmt(r.eps,fc)}</td>${pc(yoy(r,'eps'))}<td>${ckBig(r.revenue,fc)}</td>${pc(yoy(r,'revenue'))}</tr>`).join('')}</tbody></table>
        <p class="av-note">Earnings per share (EPS) and sales by quarter, in ${fc==='CAD'?'Canadian':'US'} dollars, from SEC EDGAR filings.</p>`;
    } else if(fd && fd.unsupported){ qs=''; }
    else if(!fd){ qs=`<p class="av-note">${currentUser&&!currentUser.isDemo?'Quarterly results are not available for this one right now.':'Quarterly results load once you have a free account.'}</p>`; }
    out+=`<div class="av-sec">Earnings</div>${cal}${qs}`;
  }
  // news
  let nw;
  if(x.news===null || x.news===undefined) nw='<div class="av-wait" style="padding:0.3rem 0">Finding the latest headlines…</div>';
  else if(!x.news.length) nw=`<p class="av-note">${x.newsErr?'Could not reach the news feed right now. Try again in a minute.':a.type==='ETF'||a.type==='MUTUALFUND'?'Funds rarely make the news on their own. Check the news on the companies they hold.':'No recent headlines found for this one.'}</p>`;
  else nw=x.news.slice(0,6).map(n=>`<a class="ck-news" href="${escHtml(/^https:\/\//.test(n.link)?n.link:'#')}" target="_blank" rel="noopener noreferrer"><b>${escHtml(n.title)}</b><span>${escHtml(n.publisher||'')}${n.time?', '+asAgo(n.time):''}</span></a>`).join('');
  out+=`<div class="av-sec">Latest news</div><div class="ax-news">${nw}</div><p class="av-note">Headlines from news feeds. Each one opens the publisher's page.</p>`;
  return out;
}
function asClose(){
  _as.view=null; const v=document.getElementById('as-view');
  if(v){ const was=v.classList.contains('open'); v.innerHTML=''; v.classList.remove('open'); v.removeAttribute('role'); v.removeAttribute('aria-modal'); v.removeAttribute('aria-label');
    if(was){ try{ if(_as.ret && _as.ret.isConnected) _as.ret.focus({preventScroll:true}); }catch(e){} } }
  _as.ret=null; document.body.classList.remove('as-lock');
}
function asRange(r){ _as.range=r; asRender(); }
try{ if(localStorage.getItem('qs_chart_mode')==='candle') _as.mode='candle'; }catch(e){}
// numbers from a year of daily closes, in plain words
function asStats(h){
  const c=h.map(x=>x.c), n=c.length; if(n<2) return null;
  const rets=[]; for(let i=1;i<n;i++) rets.push(Math.log(c[i]/c[i-1]));
  const mean=rets.reduce((a,b)=>a+b,0)/rets.length, sd=Math.sqrt(rets.reduce((a,b)=>a+(b-mean)**2,0)/Math.max(1,rets.length-1));
  let peak=c[0], dd=0, ddFrom=0, ddTo=0, pk=0; c.forEach((x,i)=>{ if(x>peak){peak=x;pk=i;} const d=(x-peak)/peak; if(d<dd){dd=d;ddFrom=pk;ddTo=i;} });
  const up=rets.filter(r=>r>0).length;
  return { yr:(c[n-1]-c[0])/c[0]*100, daily:sd*100, annVol:sd*Math.sqrt(252)*100, dd:dd*100, ddFrom:h[ddFrom].d, ddTo:h[ddTo].d, upDays:up/rets.length*100, days:n };
}
// Price chart: line or candles. Press and drag to read any day; two fingers (or click and drag
// with a mouse) to see the change between two days. Information only, never advice.
function asBars(h){
  // a year of daily candles is too thin on a phone, so long ranges use one candle per week
  if(h.length<=130) return {bars:h,weekly:false};
  const out=[]; let cur=null, wk='';
  h.forEach(x=>{ const d=new Date(x.d+'T12:00:00'), m=new Date(d); m.setDate(d.getDate()-((d.getDay()+6)%7)); const k=m.toISOString().slice(0,10);
    const o=x.o??x.c, hi=x.h??x.c, lo=x.l??x.c;
    if(k!==wk){ if(cur) out.push(cur); wk=k; cur={d:x.d,d0:x.d,o,h:hi,l:lo,c:x.c}; }
    else { cur.h=Math.max(cur.h,hi); cur.l=Math.min(cur.l,lo); cur.c=x.c; cur.d=x.d; } });
  if(cur) out.push(cur); return {bars:out,weekly:true};
}
function asChart(h,cur){
  const W=640,H=200,P=6; if(h.length<2) return '';
  const hasBars=h.every(x=>x.o!=null&&x.h!=null&&x.l!=null), candle=_as.mode==='candle'&&hasBars;
  const B=candle?asBars(h):{bars:h,weekly:false}, bars=B.bars, n=bars.length;
  const lo0=candle?Math.min(...bars.map(x=>x.l)):Math.min(...bars.map(x=>x.c)), hi0=candle?Math.max(...bars.map(x=>x.h)):Math.max(...bars.map(x=>x.c));
  const pad=(hi0-lo0)*0.06||hi0*0.01||1, lo=lo0-pad, hi=hi0+pad, span=hi-lo;
  const step=(W-2*P)/(candle?n:Math.max(1,n-1)), X=i=>candle?P+(i+0.5)*step:P+i*step, Y=x=>P+(1-(x-lo)/span)*(H-2*P);
  const up=bars[n-1].c>=(candle?bars[0].o:bars[0].c), col=up?'#4ade80':'#fbbf24';
  _as.ch={bars,n,X,Y,W,H,cur,candle,weekly:B.weekly};
  // 3 price gridlines with labels
  const nice=(()=>{ const raw=(hi0-lo0)/3||hi0*0.01||1, mag=Math.pow(10,Math.floor(Math.log10(raw))), st=[1,2,2.5,5,10].map(k=>k*mag).find(k=>k>=raw)||raw; const out=[]; for(let v=Math.ceil(lo0/st)*st; v<=hi0+1e-9; v+=st) out.push(v); return out.slice(0,5); })();
  const grid=nice.map(v=>`<line x1="0" x2="${W}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="rgba(255,255,255,0.07)" stroke-width="1" vector-effect="non-scaling-stroke"/>`).join('');
  const glab=nice.map(v=>`<span style="top:${(Y(v)/H*100).toFixed(2)}%">${ckAmt(v,cur).replace(/^CA\$|^US\$|^\$/,'$')}</span>`).join('');
  let body;
  if(candle){
    const bw=Math.max(1,step*0.66);
    body=bars.map((x,i)=>{ const c=x.c>=x.o?'#4ade80':'#fbbf24', cx=X(i), y1=Y(Math.max(x.o,x.c)), y2=Y(Math.min(x.o,x.c));
      return `<line x1="${cx.toFixed(2)}" x2="${cx.toFixed(2)}" y1="${Y(x.h).toFixed(1)}" y2="${Y(x.l).toFixed(1)}" stroke="${c}" stroke-width="1" vector-effect="non-scaling-stroke"/><rect x="${(cx-bw/2).toFixed(2)}" y="${y1.toFixed(1)}" width="${bw.toFixed(2)}" height="${Math.max(0.8,y2-y1).toFixed(1)}" fill="${c}"/>`; }).join('');
  } else {
    const line=bars.map((x,i)=>`${i?'L':'M'}${X(i).toFixed(1)} ${Y(x.c).toFixed(1)}`).join('');
    body=`<defs><linearGradient id="avg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity="0.28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
    <path d="${line}L${X(n-1)} ${H}L${X(0)} ${H}Z" fill="url(#avg)"/><path d="${line}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
  }
  const long=h.length>40, fmtD=d=>new Date(d+'T12:00:00').toLocaleDateString('en-CA',long?{month:'short',year:'numeric'}:{month:'short',day:'numeric'});
  return `<div class="avc" id="avc" aria-label="Price chart. Press and drag to see the price on any day. Use the left and right arrow keys to step through days." tabindex="0" role="img">
    <div class="avc-plot" id="avc-plot"><svg class="av-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${grid}${body}</svg>
    <div class="avc-band" id="avc-band" hidden></div>
    <div class="avc-x" id="avc-x1" hidden><i></i></div><div class="avc-x" id="avc-x2" hidden><i></i></div></div>
    <div class="avc-y" aria-hidden="true">${glab}</div>
  </div><div class="av-range-l avc-foot"><span>${fmtD(h[0].d)}</span><span class="avc-tip">${candle&&B.weekly?'Each candle is one week. ':''}Press and drag the chart to see any day</span><span>${fmtD(h[h.length-1].d)}</span></div>`;
}
function asChartMode(m){
  const v=_as.view, ok=v&&v.a&&v.a.hist.every(x=>x.o!=null);
  if(m==='candle'&&!ok){ showToast('Candles will show once this price data refreshes. Try again in a minute.'); return; }
  _as.mode=m; try{ localStorage.setItem('qs_chart_mode',m); }catch(e){} try{ QA.log('as_chart',{mode:m}); }catch(e){} asRender();
}
// scrubbing
function asScrubIdx(el,clientX){ const ch=_as.ch, r=(document.getElementById('avc-plot')||el).getBoundingClientRect(); const fx=(clientX-r.left)/r.width*ch.W;
  let best=0,bd=Infinity; for(let i=0;i<ch.n;i++){ const d=Math.abs(ch.X(i)-fx); if(d<bd){bd=d;best=i;} } return best; }
function asScrubShow(i1,i2){
  const ch=_as.ch, el=document.getElementById('avc'); if(!ch||!el) return;
  const pb=document.getElementById('av-pb'), pe=document.getElementById('av-pe'), ps=document.getElementById('av-ps'), ohlc=document.getElementById('av-ohlc');
  const put=(id,i)=>{ const m=document.getElementById(id); if(i==null){ m.hidden=true; return; } const x=ch.bars[i]; m.hidden=false; m.style.left=(ch.X(i)/ch.W*100)+'%'; m.querySelector('i').style.top=(ch.Y(x.c)/ch.H*100)+'%'; };
  put('avc-x1',i1); put('avc-x2',i2);
  const band=document.getElementById('avc-band');
  const dl=(x,yr)=>{ const o={month:'short',day:'numeric'}; if(yr) o.year='numeric'; return ch.weekly?'Week of '+new Date((x.d0||x.d)+'T12:00:00').toLocaleDateString('en-CA',o):new Date(x.d+'T12:00:00').toLocaleDateString('en-CA',o); };
  const pct=(a,b)=>(b-a)/a*100;
  if(i2==null){
    band.hidden=true; const x=ch.bars[i1], base=ch.candle?ch.bars[0].o:ch.bars[0].c, c=pct(base,x.c);
    pb.innerHTML=ckAmt(x.c,ch.cur); pe.className=c>=0?'up':'down'; pe.textContent=`${c>=0?'▲ +':'▼ −'}${Math.abs(c).toFixed(2)}% vs start`; ps.textContent=dl(x,true);
    if(ohlc){ if(x.o!=null){ ohlc.classList.add('on'); ohlc.innerHTML=`<span>Open <b>${ckAmt(x.o,ch.cur)}</b></span><span>High <b>${ckAmt(x.h,ch.cur)}</b></span><span>Low <b>${ckAmt(x.l,ch.cur)}</b></span><span>Close <b>${ckAmt(x.c,ch.cur)}</b></span>`; } else ohlc.classList.remove('on'); }
  } else {
    const a=Math.min(i1,i2), b=Math.max(i1,i2), A=ch.bars[a], Bx=ch.bars[b], c=pct(A.c,Bx.c), d=Bx.c-A.c;
    band.hidden=false; band.style.left=(ch.X(a)/ch.W*100)+'%'; band.style.width=((ch.X(b)-ch.X(a))/ch.W*100)+'%'; band.className='avc-band '+(c>=0?'up':'down');
    pb.innerHTML=(d>=0?'+':'−')+ckAmt(Math.abs(d),ch.cur); pe.className=c>=0?'up':'down'; pe.textContent=`${c>=0?'▲ +':'▼ −'}${Math.abs(c).toFixed(2)}%`; ps.textContent=`${dl(A,false)} to ${dl(Bx,true)}`;
    if(ohlc) ohlc.classList.remove('on');
  }
  document.querySelector('.av-price')?.classList.add('scrub');
}
function asScrubEnd(){
  const ch=_as.ch; if(!ch) return; ['avc-x1','avc-x2','avc-band'].forEach(id=>{ const m=document.getElementById(id); if(m) m.hidden=true; });
  const pb=document.getElementById('av-pb'), pe=document.getElementById('av-pe'), ps=document.getElementById('av-ps'), o=document.getElementById('av-ohlc');
  if(pb&&_as.head){ pb.innerHTML=_as.head.b; pe.className=_as.head.ec; pe.textContent=_as.head.e; ps.textContent=_as.head.s; } if(o) o.classList.remove('on');
  document.querySelector('.av-price')?.classList.remove('scrub');
}
function asScrubBind(){
  const el=document.getElementById('avc'); if(!el||el.dataset.b) return; el.dataset.b='1';
  const pts=new Map(); let anchor=null, logged=false, kbd=null;
  const draw=()=>{ const v=[...pts.values()]; if(!v.length) return;
    if(v.length>=2) asScrubShow(asScrubIdx(el,v[0]),asScrubIdx(el,v[1]));
    else if(anchor!=null && Math.abs(v[0]-anchor)>6) asScrubShow(asScrubIdx(el,anchor),asScrubIdx(el,v[0]));
    else asScrubShow(asScrubIdx(el,v[0]),null);
    if(!logged){ logged=true; try{ QA.log('as_scrub',{n:v.length,mode:_as.ch.candle?'candle':'line'}); }catch(e){} } };
  el.addEventListener('pointerdown',e=>{ pts.set(e.pointerId,e.clientX); if(e.pointerType==='mouse') anchor=e.clientX; try{ el.setPointerCapture(e.pointerId); }catch(_){} draw(); });
  el.addEventListener('pointermove',e=>{
    if(pts.has(e.pointerId)){ pts.set(e.pointerId,e.clientX); draw(); if(e.pointerType!=='mouse') e.preventDefault(); }
    else if(e.pointerType==='mouse'&&!pts.size) asScrubShow(asScrubIdx(el,e.clientX),null); });
  const up=e=>{ pts.delete(e.pointerId); if(e.pointerType==='mouse') anchor=null; if(!pts.size){ if(e.pointerType==='mouse'&&e.type==='pointerup'&&el.matches(':hover')) asScrubShow(asScrubIdx(el,e.clientX),null); else asScrubEnd(); } else draw(); };
  el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);
  el.addEventListener('pointerleave',e=>{ if(e.pointerType==='mouse'&&!pts.size) asScrubEnd(); });
  el.addEventListener('keydown',e=>{ const n=_as.ch.n; if(e.key==='ArrowLeft'||e.key==='ArrowRight'){ e.preventDefault(); kbd=kbd==null?n-1:Math.max(0,Math.min(n-1,kbd+(e.key==='ArrowRight'?1:-1))); asScrubShow(kbd,null); } else if(e.key==='Escape'){ kbd=null; asScrubEnd(); } });
  el.addEventListener('blur',()=>{ kbd=null; asScrubEnd(); });
}
function asRender(){ asRender0(); try{ const pb=document.getElementById('av-pb'), pe=document.getElementById('av-pe'), ps=document.getElementById('av-ps'); if(pb) _as.head={b:pb.innerHTML,e:pe.textContent,ec:pe.className,s:ps.textContent}; asScrubBind(); const o=document.getElementById('av-ohlc'), ch=_as.ch; if(o&&ch){ const x=ch.bars[ch.n-1]; o.innerHTML=x.o!=null?`<span>Open <b>${ckAmt(x.o,ch.cur)}</b></span><span>High <b>${ckAmt(x.h,ch.cur)}</b></span><span>Low <b>${ckAmt(x.l,ch.cur)}</b></span><span>Close <b>${ckAmt(x.c,ch.cur)}</b></span>`:''; } }catch(e){} }
function asRender0(){
  const v=document.getElementById('as-view'); if(!v || !_as.view || !_as.view.a) return;
  const {a,f,sym}=_as.view, cur=a.currency||'', money=n=>ckAmt(n,cur);
  const days={'1m':23,'3m':65,'6m':128,'1y':9999}[_as.range]||9999, h=a.hist.slice(-days);
  const st=asStats(a.hist), stR=asStats(h);
  const chg=a.prev?(a.price-a.prev)/a.prev*100:null;
  const kind={EQUITY:'Stock',ETF:'ETF',CRYPTOCURRENCY:'Crypto',MUTUALFUND:'Fund',INDEX:'Index'}[a.type]||'';
  const asOf=new Date(a.day+'T12:00:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'});
  const curL=cur==='CAD'?'CA$':cur==='USD'?'US$':escHtml(cur);
  const stale=a.type!=='CRYPTOCURRENCY' && ivIsStale(a.day);
  // owned?
  const owned=(state.portfolio||[]).filter(x=>x && Number(x.shares)>0 && String(x.ticker||'').toUpperCase().replace(/-(CAD|USD)$/,'')===sym.replace(/-(CAD|USD)$/,''));
  const ownSh=owned.reduce((s,x)=>s+Number(x.shares),0);
  const hi=a.hi52||Math.max(...a.hist.map(x=>x.c)), lo=a.lo52||Math.min(...a.hist.map(x=>x.c));
  const pos=hi>lo?Math.max(0,Math.min(100,(a.price-lo)/(hi-lo)*100)):50;
  const bump=st?(st.annVol<20?['Calm','it moves less than most stocks']:st.annVol<35?['Medium','it is about as bumpy as a typical stock']:st.annVol<70?['Bumpy','it swings more than most stocks']:['Very bumpy','big swings are normal for it']):null;
  const fmtD=d=>new Date(d+'T12:00:00').toLocaleDateString('en-CA',{month:'short',year:'numeric'});
  const endL=e=>new Date(e+'T12:00:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'});
  const tile=(l,val,sub,cls)=>`<div class="av-tile"><span>${l}</span><b>${val}</b>${sub?`<em class="${cls||''}">${sub}</em>`:''}</div>`;
  const pct=x=>`<i class="iv-ar" aria-hidden="true">${ivAr(x)}</i> ${(x<0?'−':'+')}${Math.abs(x).toFixed(Math.abs(x)<10?1:0)}%`;
  const says=[];
  if(st){
    says.push(`Over the last year the price ${st.yr>=0?'rose':'fell'} ${Math.abs(st.yr).toFixed(0)}%.`);
    says.push(`On a typical day it moves about ${st.daily.toFixed(1)}% up or down, so ${bump[1]}.`);
    if(st.dd<-5) says.push(`Its biggest drop in the last year was ${Math.abs(st.dd).toFixed(0)}%, from ${fmtD(st.ddFrom)} to ${fmtD(st.ddTo)}. Anyone holding it then saw that fall on paper.`);
    says.push(`Today's price sits ${pos<33?'near the low':pos>67?'near the high':'in the middle'} of its range for the past year.`);
  }
  // company figures
  let fundHtml='';
  const fd=ckClean(f&&f.data);
  if(a.type==='EQUITY'){
    if(!fd){ fundHtml=`<div class="av-sec">Company figures</div><p class="av-note">${currentUser&&!currentUser.isDemo?'Company figures are not available for this one right now.':'Company figures load for any company once you have a free account.'}</p>`; }
    else if(fd.unsupported){
      const why=fd.reason==='different_company'?'This Toronto ticker is a different company from the US one with the same letters, so its reports can\'t be matched.':fd.reason==='no_figures'?'It files in the US, but not in a format we can read sales and profit from.':'It doesn\'t file reports with the U.S. regulator, which is normal for many companies listed only in Canada.';
      fundHtml=`<div class="av-sec">Company figures</div><p class="av-note">Not in SEC filings. ${why}</p>`;
    } else if(fd.annual && fd.annual.length>=2){
      const A=fd.annual, Q=fd.quarterly||[], fc=fd.currency||'USD', last=A[A.length-1], prev=A[A.length-2];
      const pr=fd.price?(fd.price.amount??fd.price.usd):null, prc=(fd.price&&fd.price.currency)||fc;
      const T=ckTtm(A,Q), ttm=T.eps, oldYear=ckDaysSince(last.end)>550;
      const pe=pr>0&&ttm>0&&prc===fc?pr/ttm:null, margin=last.revenue>0&&last.netIncome!=null?last.netIncome/last.revenue*100:null;
      const yld=!oldYear&&pr>0&&prc===fc&&last.dps>0?last.dps/pr*100:null;
      if(oldYear) says.push(`These company figures are old: the newest full year we could read ended ${endL(last.end)}.`);
      const g=(x,y)=>{ const p=ckPct(x,y); return p==null?'':`${ivAr(p)} ${p<0?'−':'+'}${Math.abs(p).toFixed(Math.abs(p)<10?1:0)}% vs the year before`; };
      const gc=(x,y)=>{ const p=ckPct(x,y); return p==null?'':ivUD(p); };
      const max=Math.max(1e-9,...A.map(r=>Math.abs(r.revenue||0)));
      const upYears=A.slice(1).filter((r,i)=>r.revenue!=null&&A[i].revenue!=null&&r.revenue>A[i].revenue).length, yrs=A.slice(1).filter((r,i)=>r.revenue!=null&&A[i].revenue!=null).length;
      if(yrs) says.push(`Sales grew in ${upYears} of the last ${yrs} year${yrs===1?'':'s'}${margin!=null?`, and it kept about ${margin.toFixed(0)} cents of each sales dollar as profit last year`:''}.`);
      if(pe) says.push(`Buyers pay about ${pe.toFixed(0)} dollars today for each dollar of yearly profit (P/E). A high number means people expect growth; it is not a score.`);
      const lastQ=Q[Q.length-1];
      fundHtml=`<div class="av-sec">Company figures for the year ended ${endL(last.end)}</div>
        <p class="av-note" style="margin:-0.3rem 0 0.6rem">${escHtml(last.label)}, in ${fc==='CAD'?'Canadian':'US'} dollars${lastQ&&lastQ.end>last.end?`. The latest quarter on file ended ${endL(lastQ.end)}`:''}.</p>
        <div class="av-tiles">
          ${tile('Sales',ckBig(last.revenue,fc),g(last.revenue,prev.revenue),gc(last.revenue,prev.revenue))}
          ${tile('Profit',ckBig(last.netIncome,fc),g(last.netIncome,prev.netIncome),gc(last.netIncome,prev.netIncome))}
          ${tile('Earnings per share',ckAmt(last.eps,fc),g(last.eps,prev.eps),gc(last.eps,prev.eps))}
          ${tile('Profit margin',margin==null?'n/a':margin.toFixed(1)+'%','of each sales dollar')}
          ${tile('Price to earnings',pe==null?'n/a':pe.toFixed(1),pe==null&&pr>0&&prc!==fc?'price and profit are in different currencies':T.how.replace('share price','price'))}
          ${tile('Dividend',last.dps>0?ckAmt(last.dps,fc):last.dps===0?'None':'Not in SEC filings',last.dps>0?(yld?`about ${yld.toFixed(1)}% a year`:'per share, last year'):last.dps===0?'per share, last year':'check the company\'s own reports')}
        </div>
        <div class="av-bars" role="img" aria-label="Sales by year, in ${fc==='CAD'?'Canadian':'US'} dollars">${A.map((r,i)=>{ const hh=r.revenue==null?0:Math.max(3,Math.abs(r.revenue)/max*100); return `<div class="av-bar"><small>${r.revenue==null?'':ckBig(r.revenue,fc)}</small><div class="${i===A.length-1?'cur':''}${r.revenue<0?' neg':''}" style="height:${hh}%"></div><span>${escHtml(r.label.replace('FY20',"'"))}</span></div>`; }).join('')}</div>
        <p class="av-note">Sales by year, in ${fc==='CAD'?'Canadian':'US'} dollars, from SEC EDGAR filings.</p>`;
    }
  }
  const canAdd=['EQUITY','ETF','CRYPTOCURRENCY','MUTUALFUND'].includes(a.type);
  const range=stR?`<div class="av-tiles">${tile(_as.range==='1y'?'Past year':_as.range==='6m'?'Past 6 months':_as.range==='3m'?'Past 3 months':'Past month',pct(stR.yr),'price change',ivUD(stR.yr))}${tile('How bumpy',bump?bump[0]:'n/a',st?`about ${st.daily.toFixed(1)}% on a typical day`:'')}${tile('Biggest drop',st?'−'+Math.abs(st.dd).toFixed(0)+'%':'n/a','from a high, past year')}</div>`:'';
  v.innerHTML=`<div class="av">
    <div class="av-top"><div class="av-name"><h3>${escHtml(a.name||sym)}</h3><small>${escHtml(a.symbol||sym)}${a.exchange&&a.exchange!=='CCC'?' · '+escHtml(a.exchange):''}${kind?' · '+kind:''}</small></div><button type="button" class="av-x" onclick="asClose()" aria-label="Close">×</button></div>
    <div class="av-price"><b id="av-pb">${money(a.price)}</b><em id="av-pe" class="${chg==null?'':ivUD(chg)}">${chg!=null?`${ivAr(chg)} ${(chg<0?'−':'+')}${Math.abs(chg).toFixed(2)}% on the day`:''}</em><span id="av-ps">as of ${asOf}</span></div>
    <div class="av-data">Prices in ${curL}, delayed at least 15 minutes${stale?' '+ivStaleTag(a.day):''}</div>
    <div class="av-ohlc" id="av-ohlc" aria-live="off"></div>
    <div class="av-ctl"><div class="av-seg" role="group" aria-label="Chart range">${[['1m','1M'],['3m','3M'],['6m','6M'],['1y','1Y']].map(([k,l])=>`<button type="button" class="${_as.range===k?'on':''}" aria-pressed="${_as.range===k}" onclick="asRange('${k}')">${l}</button>`).join('')}</div><div class="av-seg" role="group" aria-label="Chart type">${[['line','Line'],['candle','Candles']].map(([k,l])=>{ const eff=(_as.mode==='candle'&&h.every(x=>x.o!=null))?'candle':'line'; return `<button type="button" class="${eff===k?'on':''}" aria-pressed="${eff===k}" onclick="asChartMode('${k}')">${l}</button>`; }).join('')}</div></div>
    ${asChart(h,cur)}
    ${ownSh>0?`<div class="av-own">You own ${(+ownSh.toFixed(4)).toLocaleString('en-CA')} of this, worth about ${money(ownSh*a.price)} at the latest price.</div>`:''}
    <div class="av-act">${canAdd?`<button type="button" class="btn av-own-btn" onclick="asOwnFromView()">I own this</button>`:''}<button type="button" class="btn-ghost" onclick="asAsk()">Ask the coach about ${escHtml(a.symbol||sym)}</button></div>
    ${canAdd?`<p class="av-own-n">${ownSh>0?'Add another account or buy to your own records.':'Add it to your own records in a few seconds.'} Not a suggestion to buy.</p>`:''}
    ${range}
    <div class="av-sec">Where the price sits in its 1-year range</div>
    <div class="av-range"><div class="av-range-bar"><i style="left:${pos}%"></i></div><div class="av-range-l"><span>Low ${money(lo)}</span><span>High ${money(hi)}</span></div></div>
    ${says.length?`<div class="av-sec">What the numbers say</div><div class="av-says"><ul>${says.map(x=>`<li>${escHtml(x)}</li>`).join('')}</ul></div>`:''}
    ${fundHtml}
    <div id="av-extra">${asExtrasHtml()}</div>
    <div class="av-foot">Prices from market data feeds, delayed at least 15 minutes. Prices are in ${curL}. Company figures from SEC EDGAR filings (U.S.-listed companies only), updated daily. Report dates from the Nasdaq calendar. This is information to help you understand an investment, not advice to buy, sell or hold it.</div>
  </div>`;
}
function asAdd(){ asOwnFromView(); }   // older name for the "I own this" button
function acc_hasTicker(){ return !!document.getElementById('inv-ticker'); }
// fill the add sheet from a looked-up asset as soon as its ticker box exists
function asPrefill(){
  const p=window._asPrefill, t=document.getElementById('inv-ticker'); if(!p || !t) return;
  window._asPrefill=null; if(p.cur) window._asCur={tk:p.tk, cur:p.cur}; t.value=p.tk; t.dispatchEvent(new Event('input'));
  const n=document.getElementById('inv-name'); if(n && !n.value) n.value=p.name;
  const pr=document.getElementById('inv-price'); if(pr && !pr.value && p.price) pr.value=p.price;
}
function asAsk(){
  const a=_as.view&&_as.view.a; if(!a) return;
  try{ askCoach(`Explain ${a.name} (${a.symbol}) to me in plain words: what it is, what moves its price, and what someone should understand before owning it. No buy or sell advice.`,'investments'); }catch(e){ showToast('The coach is not available right now.'); }
}

// ══════════════════════════════════════════
// LANDING: live hero demo, the four worlds, message match
// ══════════════════════════════════════════
// Runs the real debt storm on sample numbers. It borrows the app's drawing code by swapping
// the global state and the storm's fields in for each frame, then puts everything back.
const LP_DEBTS=[
  {name:'Credit card',    type:'credit_card', balance:6800,  origBalance:6800,  min:200, rate:20.99, transactions:[]},
  {name:'Line of credit', type:'loc',         balance:4200,  origBalance:4200,  min:110, rate:9.5,   transactions:[]},
  {name:'Car loan',       type:'auto',        balance:14500, origBalance:14500, min:330, rate:7.9,   transactions:[]},
];
const LP_KEYS=['cv','ctx','W','H','D','share','r','rT','c','cT','flash','bolt','nextBolt','drops','parts','floats','banner','confetti','bx','extra','prevBal','outPct'];
const _lpp={ extra:0, m:0, auto:true, touched:false, r:1, rT:1, c:1, cT:1, drops:[], parts:[], floats:[], banner:null, bolt:null, flash:0, nextBolt:2, confetti:0, bx:undefined, prevBal:null, share:false, visible:true, raf:null, last:0, tick:0, path:null, base:null, prevBals:null };
function lpWithState(st, fn){ const keep=state; try{ state=st; return fn(); } finally{ state=keep; } }
function lpWithPit(fn){
  const keep={}; LP_KEYS.forEach(k=>keep[k]=_pit[k]);
  try{ LP_KEYS.forEach(k=>_pit[k]=_lpp[k]); window._lpMonthOff=_lpp.m; return lpWithState(_lpp.state, fn); }
  finally{ window._lpMonthOff=0; LP_KEYS.forEach(k=>_lpp[k]=_pit[k]); LP_KEYS.forEach(k=>_pit[k]=keep[k]); }
}
// month-by-month balances for each debt (smallest first, freed-up minimums roll forward)
function lpPath(extra, debts){
  // The same steps as pitSim (the app's one payoff engine), kept per debt so the preview can draw each cloud:
  // snowball order is fixed by the starting balances (ties: higher rate first), and the part of a minimum
  // a nearly paid debt does not need moves on in the same month.
  const d=(debts||LP_DEBTS).map(x=>({...x})), out=[d.map(x=>x.balance)];
  const ord=d.slice().sort((a,b)=>(a.balance-b.balance)||(b.rate-a.rate));
  for(let m=0; m<240 && d.some(x=>x.balance>0.01); m++){
    let pool=extra;
    ord.forEach(x=>{ if(x.balance<=0.01){ pool+=x.min; return; } x.balance+=x.balance*x.rate/1200; const p=Math.min(x.min,x.balance); x.balance-=p; pool+=x.min-p; });
    ord.forEach(x=>{ if(pool<=0.01 || x.balance<=0.01) return; const p=Math.min(pool,x.balance); x.balance-=p; pool-=p; });
    out.push(d.map(x=>x.balance>0.01?x.balance:0));
  }
  return out;
}
function lppUpdate(){
  const P=_lpp.path, m=Math.min(_lpp.m, P.length-1), bals=P[m];
  const LD=_lpp.debts||LP_DEBTS;
  _lpp.state={ debts:LD.map((d,i)=>({...d, balance:bals[i]})), debtStrategy:'snowball' };
  lpWithPit(()=>{ const D=pitData(); _pit.D=D; _pit.rT=D.r; _pit.cT=D.chaos; if(pitReduce){ _pit.r=D.r; _pit.c=D.chaos; } });
  if(_lpp.prevBals && m>0){
    LD.forEach((d,i)=>{ if(_lpp.prevBals[i]>0.5 && bals[i]<=0.5){ _lpp.banner={txt: bals.every(b=>b<=0.5)?'Debt-free. Calm waters!':`${d.name} paid off!`, life:2.6}; _lpp.confetti=2; } });
  }
  _lpp.prevBals=bals;
  const left=bals.reduce((s,b)=>s+b,0), months=P.length-1, sooner=(_lpp.base.length-1)-months;
  const set=(id,h)=>{ const e=document.getElementById(id); if(e) e.innerHTML=h; };
  set('lpp-val', m===0 ? 'Today' : pitShortDate(m));
  { const tg=document.getElementById('lpp-tag'); if(tg){ const mine=!!_lpp.debts; tg.textContent=mine?'Your numbers':'Sample: $25,500 owed, not your numbers'; tg.classList.toggle('mine',mine); } }
  set('lpp-read', `<div class="lpp-date"><span>Debt-free by</span><b>${pitShortDate(months)}</b>${sooner>0?`<em>${sooner} month${sooner===1?'':'s'} sooner</em>`:''}</div>
    <div><span>Left to pay</span><b>${left<=0.5?'$0':lpFmt(left)}</b></div>
    <div><span>Storm</span><b>${left<=0.5?'Calm':dsLevel(_lpp.D?_lpp.D.chaos:1)}</b></div>`);
  document.querySelectorAll('#lpp-chips button').forEach(b=>{ const on=+b.dataset.x===_lpp.extra; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
}
function lpHeroKindSafe(){ return window.QS_HV_KIND || 'pay'; }
function lppTouch(){
  if(_lpp.touched) return; _lpp.touched=true; _lpp.auto=false;
  try{ if(typeof QA!=='undefined') QA.log('hero_play',{}); }catch(e){}
}
function lppSize(){
  const cv=_lpp.cv; if(!cv) return; const st=cv.parentElement, dpr=Math.min(2,window.devicePixelRatio||1);
  _lpp.W=st.clientWidth; _lpp.H=st.clientHeight; if(!_lpp.W) return;
  cv.width=Math.round(_lpp.W*dpr); cv.height=Math.round(_lpp.H*dpr); _lpp.ctx.setTransform(dpr,0,0,dpr,0,0);
}
function lppStart(){
  if(pitReduce){ lpWithPit(()=>pitDraw(0)); return; }
  if(_lpp.raf) return; _lpp.last=performance.now();
  const loop=now=>{
    if(!_lpp.visible || !_lpp.cv.offsetWidth){ _lpp.raf=null; return; }
    const dt=Math.min(0.05,(now-_lpp.last)/1000); _lpp.last=now;
    if(_lpp.auto){ // play the story on its own until the visitor takes over
      _lpp.tick+=dt; const end=_lpp.path.length-1, step=_lpp.m>=end?3.2:0.42;
      if(_lpp.tick>step){ _lpp.tick=0; _lpp.m = _lpp.m>=end ? 0 : _lpp.m+1; if(_lpp.m===0) _lpp.prevBals=null;
        const r=document.getElementById('lpp-range'); if(r) r.value=_lpp.m; lppUpdate(); }
    }
    lpWithPit(()=>pitDraw(dt));
    _lpp.raf=requestAnimationFrame(loop);
  };
  _lpp.raf=requestAnimationFrame(loop);
}
(function(){
  const cv=document.getElementById('lpp-cv'); if(!cv) return;
  _lpp.cv=cv; _lpp.ctx=cv.getContext('2d');
  _lpp.base=lpPath(0); _lpp.path=_lpp.base;
  const range=document.getElementById('lpp-range'); range.max=_lpp.base.length-1;
  const chips=document.getElementById('lpp-chips');
  const chipTxt=(window.QS_HERO&&window.QS_HERO[window.QS_HV]&&window.QS_HERO[window.QS_HV].chip)||'Pay $50 more a month';
  chips.innerHTML=`<button type="button" class="lpp-one" data-x="50" aria-pressed="false">${chipTxt}</button>`;
  chips.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; lppTouch(); const x=+b.dataset.x; _lpp.extra=(_lpp.extra===x?0:x);
    try{ QA.log('hero_extra_tap',{v:window.QS_HV||'',on:_lpp.extra>0}); QA.reach('tapped'); }catch(err){}
    _lpp.path=lpPath(_lpp.extra,_lpp.debts); _lpp.m=0; _lpp.tick=0; _lpp.auto=!pitReduce; _lpp.prevBals=null; lppUpdate(); if(pitReduce) lppStart(); });
  range.addEventListener('input',()=>{ lppTouch(); _lpp.m=+range.value; lppUpdate(); if(pitReduce) lppStart(); });
  if(pitReduce || lpHeroKindSafe()!=='debt') _lpp.auto=false;
  lppSize(); lppUpdate();
  lpWithPit(()=>{ _pit.r=_pit.rT; _pit.c=_pit.cT; });
  if('ResizeObserver' in window) new ResizeObserver(()=>{ lppSize(); lpWithPit(()=>pitDraw(0)); }).observe(cv.parentElement);
  if('IntersectionObserver' in window) new IntersectionObserver(en=>{ _lpp.visible=en[0].isIntersecting; if(_lpp.visible) lppStart(); }).observe(cv.parentElement);
  lppStart();
})();

// Tour card: a silent loop of the four worlds plays while it is on screen; tapping opens the full tour
(function(){
  const v=document.getElementById('lp-tour-loop'); if(!v) return;
  const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(en=>{ en.forEach(e=>{ if(e.isIntersecting){ if(v.preload!=='auto'){ v.preload='auto'; } const p=v.play(); if(p&&p.catch) p.catch(()=>{}); } else v.pause(); }); },{threshold:0.35}).observe(v);
})();




// ══════════════════════════════════════════
// HOME BUYING GUIDE: what you can afford, every cost, programs, and the steps to the keys.
// Rules checked November 23, 2026 against OSFI, CMHC, Finance Canada, the CRA, Ontario and Toronto.
// Uses the same mortgage helpers as the road home: minDownPayment, cmhcPremium, monthlyMortgage, qualifyingRate.
// ══════════════════════════════════════════
const HG_CHECKED='November 23, 2026';
const HG_SRC={
  osfi:['OSFI, minimum qualifying rate','https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages'],
  cmhcRatio:['CMHC, debt service ratios','https://www.cmhc-schl.gc.ca/en/consumers/home-buying/calculators/debt-service-calculator'],
  amort:['Finance Canada, 30-year mortgages and the $1.5 million cap','https://www.canada.ca/en/department-finance/news/2024/12/boldest-mortgage-reforms-in-decades-come-into-force-today.html'],
  down:['FCAC, minimum down payment','https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html'],
  cmhc:['CMHC, mortgage loan insurance explained','https://www.cmhc-schl.gc.ca/observer/2025/cmhc-mortgage-loan-insurance-explained'],
  ltt:['Ontario Ministry of Finance, land transfer tax','https://www.ontario.ca/document/land-transfer-tax/calculating-land-transfer-tax'],
  lttRef:['Ontario, refunds for first-time homebuyers','https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers'],
  mltt:['City of Toronto, land transfer tax rates','https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax/'],
  mlttRef:['City of Toronto, first-time buyer rebate','https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax/'],
  fhsa:['CRA, First Home Savings Account','https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html'],
  hbp:['CRA, Home Buyers\' Plan','https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html'],
  hbtc:['CRA, line 31270 home buyers\' amount','https://www.cra-arc.gc.ca/hbtc/'],
  gst:['CRA, first-time home buyers\' GST/HST rebate','https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-rebates/first-time-home-buyers-gst-hst-rebate'],
  onhst:['Ontario, HST relief on new homes','https://www.ontario.ca/housinginnovation'],
  onENHR:['CRA Notice 346, Ontario Enhanced New Housing Rebate','https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/notice346/ontario-enhanced-new-housing-rebate.html'],
  pre:['FCAC, getting preapproved','https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html']
};
function hgSrc(k){ const x=HG_SRC[k]; return x?`<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`:''; }
function hgG(){
  if(!state.homeGuide||typeof state.homeGuide!=='object'){
    const hf=(typeof hqFund==='function')?hqFund():{}, debts=(state.debts||[]).reduce((t,d)=>t+((+d.balance||0)>0?(+d.min||0):0),0);
    state.homeGuide={income:state.grossIncome||(hqIsDemo()?92000:0), debts:Math.round(debts), down:Math.round((hf.saved||0)+(typeof hqFhsaBalance==='function'?hqFhsaBalance():0)), rate:4.5, amort:30, first:true, newBuild:false, toronto:false,
      price:hf.price||(hqIsDemo()?650000:0), taxPct:1.0, heat:120, condo:0, steps:{}, tab:'road'};
  }
  const G=state.homeGuide; G.steps=G.steps||{}; return G;
}
let _hgT=null; function hgSave(){ clearTimeout(_hgT); _hgT=setTimeout(()=>{ try{ save(); }catch(e){} },700); }
function hgSet(k,v,rerender){ const G=hgG(); G[k]=v; if(k==='income') state.grossIncome=v; hgSave(); if(rerender!==false) hgRender(true); }
function hgNum(id,k){ const el=document.getElementById(id); const v=parseFloat(String(el&&el.value||'').replace(/[, $%]/g,'')); hgSet(k, isFinite(v)&&v>=0?v:0); }
// A small "Premium" cue on links in free tabs that lead to a locked tool
function hgPl(t){ try{ return (typeof hgLocked==='function' && hgLocked(t)) ? ' <span class="hg-pl">Premium</span>' : ''; }catch(e){ return ''; } }
// Afford's "See every cost": the price is saved only when Costs is open to this person
function hgGoCosts(p){ try{ if(typeof hgLocked==='function' && hgLocked('costs')){ hgTab('costs'); return; } }catch(e){} hgSet('price',p,false); hgTab('costs'); }
function hgTab(t){
  // Practice, Costs and Programs are Premium after the trial: say so and stay on the free tab you were on
  try{ if(typeof hgLocked==='function' && hgLocked(t)){ try{ QA.log('hg_locked',{t}); }catch(e){} showPaywall('housing_'+t); return; } }catch(e){}
  const G=hgG(); G.tab=t; hgSave(); try{ QA.log('hg_tab',{t}); }catch(e){} hgRender(); try{ document.getElementById('hg-tabs').scrollIntoView({block:'nearest'}); }catch(e){} }
function hgLTT(p,toronto){
  const ON=[[55000,0.005],[250000,0.01],[400000,0.015],[2000000,0.02],[Infinity,0.025]];
  const TO=[[55000,0.005],[250000,0.01],[400000,0.015],[2000000,0.02],[3000000,0.025],[4000000,0.044],[5000000,0.0545],[10000000,0.065],[20000000,0.0755],[Infinity,0.086]];
  const t=b=>{ let x=0,lo=0; for(const [hi,r] of b){ if(p<=lo) break; x+=(Math.min(p,hi)-lo)*r; lo=hi; } return x; };
  return {on:t(ON), to:toronto?t(TO):0};
}
// One price, every number a lender looks at
function hgAt(G,P){
  const down=Math.min(G.down,P), minD=minDownPayment(P), insured=down<P*0.2;
  const amort=insured&&!G.first&&!G.newBuild?25:G.amort, loan=Math.max(0,P-down), prem=insured?cmhcPremium(P,down)+(amort>25?0.002:0):0, L=loan*(1+prem);
  const q=qualifyingRate(G.rate);
  const payQ=monthlyMortgage(L,q,amort), pay=monthlyMortgage(L,G.rate,amort), inc=G.income/12;
  const housing=payQ+P*G.taxPct/1200+G.heat+0.5*G.condo, gds=inc>0?housing/inc*100:999, tds=inc>0?(housing+G.debts)/inc*100:999;
  return {P,down,minD,insured,loan,prem,L,amort,q,payQ,pay,gds,tds,okDown:down>=minD-0.5&&!(insured&&P>=INSURED_PRICE_CAP)};
}
function hgMax(G,gMax,tMax){
  let best=null, why='';
  for(let P=20000;P<=4000000;P+=1000){ const a=hgAt(G,P); const ok=a.okDown&&a.gds<=gMax&&a.tds<=tMax;
    if(ok){ best=a; continue; } if(best){ why=!a.okDown?'down':a.gds>gMax?'gds':'tds'; break; } }
  return {a:best, why};
}
function hgAfford(G){
  const ins=(id,k,label,ph,suf,step)=>`<div class="hg-f"><label for="${id}">${label}</label><div class="hg-in"><input id="${id}" type="number" inputmode="decimal" min="0" step="${step||1}" value="${G[k]||''}" placeholder="${ph}" onchange="hgNum('${id}','${k}')">${suf?`<span>${suf}</span>`:''}</div></div>`;
  const form=`<div class="hg-card"><div class="hg-h">How much house can you afford?</div><p class="hg-p">This is how a Canadian lender works it out: your income, your debts, your down payment, and the stress test. Change any number and the answer updates.</p>
    <div class="hg-grid">${ins('hg-inc','income','Household income before tax, a year','e.g. 92000')}${ins('hg-debt','debts','Other debt payments, a month','car, cards, loans')}${ins('hg-down','down','Down payment you have','e.g. 60000')}${ins('hg-rate','rate','Mortgage rate','4.5','%',0.05)}</div>
    <div class="hg-row"><span>Amortization</span><div class="hg-seg">${[25,30].map(y=>`<button type="button" aria-pressed="${G.amort===y}" onclick="hgSet('amort',${y})">${y} years</button>`).join('')}</div></div>
    <label class="hg-chk"><input type="checkbox" ${G.first?'checked':''} onchange="hgSet('first',this.checked)"> I am a first-time buyer</label>
    <details class="hg-more"><summary>Property tax, heat and condo fees</summary><div class="hg-grid">${ins('hg-tax','taxPct','Property tax, % of price a year','1.0','%',0.05)}${ins('hg-heat','heat','Heating, a month','120')}${ins('hg-condo','condo','Condo fees, a month','0')}</div><p class="hg-s">Ontario property tax is often under 1% of the price a year, but it varies by city. Check your city's tax rate and change it here.</p></details></div>`;
  if(!(G.income>0)){ return form+`<div class="hg-card hg-empty">Add your household income before tax to see your number.</div>`; }
  let h='';
  const M=hgMax(G,GDS_MAX,TDS_MAX), C=hgMax(G,32,40);
  if(!M.a){ return form+`<div class="hg-card hg-warn">With these numbers, a lender would not approve a mortgage yet. The usual fixes: pay down other debts, add to your down payment, or add a co-borrower's income.</div>`; }
  const a=M.a, why={down:'your down payment',gds:'your income (housing costs can be up to 39% of it)',tds:'your income and other debts (all debt payments up to 44% of it)'}[M.why]||'the numbers you entered';
  const more=hgMax({...G,down:G.down+10000},GDS_MAX,TDS_MAX), less=hgMax({...G,debts:G.debts+100},GDS_MAX,TDS_MAX);
  const bar=(v,max,l)=>`<div class="hg-ratio"><div class="hg-rl"><span>${l}</span><b>${v.toFixed(1)}%</b><em>limit ${max}%</em></div><div class="hg-rb"><i style="width:${Math.min(100,v/max*100).toFixed(1)}%" class="${v>max*0.95?'hot':''}"></i></div></div>`;
  h+=`<div class="hg-card hg-hero"><span>A lender could approve up to about</span><b>${fmtW(Math.floor(a.P/1000)*1000)}</b>
    <p>Held back by <b>${why}</b>. Mortgage of ${fmtW(a.L)}${a.insured?' including insurance':''}, about <b>${fmtW(a.pay)} a month</b> at ${G.rate}% over ${a.amort} years. You are tested at <b>${a.q.toFixed(2)}%</b>, the higher of your rate plus 2% or 5.25%.</p>
    ${bar(a.gds,GDS_MAX,'Housing costs (GDS)')}${bar(a.tds,TDS_MAX,'All debts (TDS)')}
    ${C.a?`<div class="hg-comfy"><b>A more comfortable target: ${fmtW(Math.floor(C.a.P/1000)*1000)}</b><small>Keeps housing near 32% of income and all debts near 40%, so there is room for life. Lenders allow more, but you do not have to borrow it all.</small></div>`:''}
    <ul class="hg-tips">${more.a&&more.a.P>a.P+1000?`<li>Add $10,000 to your down payment and the limit rises to about <b>${fmtW(Math.floor(more.a.P/1000)*1000)}</b>.</li>`:''}${less.a?`<li>Every extra $100 a month of other debt payments lowers it to about <b>${fmtW(Math.floor(less.a.P/1000)*1000)}</b>.</li>`:''}
    ${G.amort===30&&a.amort===25?'<li>30-year insured mortgages are only for first-time buyers or new builds, so this uses 25 years.</li>':''}${G.down>0&&a.insured?`<li>Under 20% down, mortgage insurance is added to the loan, and the home must cost under $1.5 million.</li>`:''}</ul>
    <button type="button" class="hg-go" onclick="hgGoCosts(${Math.floor((C.a||a).P/1000)*1000})">See every cost at ${fmtW(Math.floor((C.a||a).P/1000)*1000)}${hgPl('costs')}</button></div>
    <p class="hg-src">An estimate, not a pre-approval. Lenders also look at your credit and job history. Rules checked ${HG_CHECKED}: ${hgSrc('osfi')}, ${hgSrc('cmhcRatio')}, ${hgSrc('amort')}.</p>`;
  return h.replace('<div class="hg-card hg-hero">','<div class="hg-card hg-hero"><div class="hg-kick">How much house can you afford?</div>')+form.replace('How much house can you afford?','Your numbers');
}
function hgCostsCalc(G){
  const P=G.price||0, a=hgAt(G,P), cashDown=Math.max(a.minD,Math.min(G.down,P)), ltt=hgLTT(P,G.toronto);
  const onRef=G.first?Math.min(4000,ltt.on):0, toRef=G.first&&G.toronto?Math.min(4475,ltt.to):0;
  const premAmt=a.insured?a.loan*a.prem:0, pst=premAmt*0.08;
  const one=[['Down payment',cashDown,a.insured?`At least ${fmtW(a.minD)} on this price. Under 20% needs mortgage insurance.`:'20% or more, so no mortgage insurance.'],
    ['Ontario land transfer tax',ltt.on-onRef,G.first?`${fmtW(ltt.on)} minus up to ${fmtW(4000)} first-time buyer refund.`:'Paid to Ontario at closing.'],
    G.toronto?['Toronto land transfer tax',ltt.to-toRef,G.first?`${fmtW(ltt.to)} minus up to ${fmtW(4475)} first-time buyer rebate.`:'Only inside the City of Toronto.']:null,
    a.insured?['Sales tax on mortgage insurance',pst,`8% Ontario sales tax on the ${fmtW(premAmt)} premium. The premium goes on the mortgage, but this tax is due in cash.`]:null,
    ['Lawyer and title fees',2000,'Usually about $1,500 to $2,500 with title insurance and registration. Get two quotes.'],
    ['Home inspection',500,'Usually about $400 to $700. Skip it only if you truly have to.'],
    ['Appraisal',350,'Some lenders pay it. Ask yours.'],
    ['Adjustments and moving',1500,'Paying back the seller for prepaid property tax or utilities, plus movers or a truck.']].filter(Boolean);
  const cash=one.reduce((t,x)=>t+x[1],0);
  const tax=P*G.taxPct/1200, ins=P>0?(G.condo>0?40:Math.max(100,P*0.0025/12)):0, util=G.condo>0?90:G.heat+130, maint=P*(G.condo>0?0.005:0.01)/12;
  const mon=[['Mortgage payment',a.pay,`${fmtW(a.L)} at ${G.rate}% over ${a.amort} years.`],['Property tax',tax,`${G.taxPct}% of the price a year. Check your city's rate.`],G.condo>0?['Condo fees',G.condo,'Set by the building.']:null,
    ['Home insurance',ins,'A rough guide. Get a quote before you buy.'],['Utilities',util,'Heat, hydro and water. Ask the seller for last year\'s bills.'],['Repairs and upkeep',maint,G.condo>0?'About 0.5% of the price a year for a condo.':'About 1% of the price a year for a house.']].filter(Boolean);
  return {P,a,one,cash,mon,monthly:mon.reduce((t,x)=>t+x[1],0),ltt,onRef,toRef};
}
function hgCosts(G){
  const form=`<div class="hg-card"><div class="hg-h">Every cost, from offer to keys</div><p class="hg-p">What you need in cash on closing day, and what owning costs every month after.</p>
    <div class="hg-grid"><div class="hg-f"><label for="hg-price">Home price</label><div class="hg-in"><input id="hg-price" type="number" inputmode="decimal" min="0" step="5000" value="${G.price||''}" placeholder="e.g. 650000" onchange="hgNum('hg-price','price')"></div></div>
    <div class="hg-f"><label for="hg-down2">Down payment you have</label><div class="hg-in"><input id="hg-down2" type="number" inputmode="decimal" min="0" step="1000" value="${G.down||''}" placeholder="e.g. 60000" onchange="hgNum('hg-down2','down')"></div></div></div>
    <div class="hg-row"><span>Where</span><div class="hg-seg"><button type="button" aria-pressed="${!G.toronto}" onclick="hgSet('toronto',false)">Ontario</button><button type="button" aria-pressed="${G.toronto}" onclick="hgSet('toronto',true)">City of Toronto</button></div></div>
    <div class="hg-row"><span>Type</span><div class="hg-seg"><button type="button" aria-pressed="${!(G.condo>0)}" onclick="hgSet('condo',0)">House</button><button type="button" aria-pressed="${G.condo>0}" onclick="hgSet('condo',${G.condo>0?G.condo:450})">Condo</button></div></div>
    <label class="hg-chk"><input type="checkbox" ${G.first?'checked':''} onchange="hgSet('first',this.checked)"> I am a first-time buyer</label>
    <label class="hg-chk"><input type="checkbox" ${G.newBuild?'checked':''} onchange="hgSet('newBuild',this.checked)"> It is a brand new home from a builder</label></div>`;
  if(!(G.price>=50000)) return form+`<div class="hg-card hg-empty">Add a home price to see every cost.</div>`;
  const R=hgCostsCalc(G); let h='';
  if(!R.a.okDown) h+=`<div class="hg-card hg-warn">You need at least <b>${fmtW(R.a.minD)}</b> down on a ${fmtW(R.P)} home${R.P>=INSURED_PRICE_CAP?' (20% at $1.5 million or more)':''}. The costs below use that minimum.</div>`;
  h+=`<div class="hg-card hg-hero"><div class="hg-kick">Every cost, from offer to keys</div><span>Cash you need by closing day</span><b>${fmtW(R.cash)}</b><p>On a ${fmtW(R.P)} ${G.condo>0?'condo':'home'}${G.toronto?' in Toronto':' in Ontario'}. Closing costs on top of the down payment: <b>${fmtW(R.cash-R.one[0][1])}</b>, or ${((R.cash-R.one[0][1])/R.P*100).toFixed(1)}% of the price.</p>
    <table class="hg-t">${R.one.map(([n,v,why])=>`<tr><td><b>${n}</b><small>${why}</small></td><td>${fmtW(v)}</td></tr>`).join('')}</table></div>
    <div class="hg-card"><div class="hg-h2">Every month after you move in</div><div class="hg-big2">${fmtW(R.monthly)}<small> a month</small></div>
    <table class="hg-t">${R.mon.map(([n,v,why])=>`<tr><td><b>${n}</b><small>${why}</small></td><td>${fmtW(v)}</td></tr>`).join('')}</table>
    ${G.income>0?`<p class="hg-p">That is ${(R.monthly/(G.income/12)*100).toFixed(0)}% of your income before tax.</p>`:''}</div>
    ${G.newBuild?`<div class="hg-card hg-note"><b>Buying new?</b> HST is usually built into the price, and in Ontario large rebates may apply. See <button type="button" class="hg-lnk" onclick="hgTab('help')">Programs${hgPl('help')}</button>. New homes can also have extra closing charges such as utility hookups and development fees. Ask the builder for a full list before you sign.</div>`:''}
    <p class="hg-src">Taxes and insurance follow the official rules; lawyer, inspection, insurance, utilities and upkeep are typical ranges, so get real quotes. Checked ${HG_CHECKED}: ${hgSrc('ltt')}, ${hgSrc('mltt')}, ${hgSrc('lttRef')}, ${hgSrc('cmhc')}, ${hgSrc('down')}.</p>`;
  const cut=h.indexOf('<div class="hg-card"><div class="hg-h2">');
  return h.slice(0,cut)+form.replace('Every cost, from offer to keys','Change the home')+h.slice(cut);
}
function hgHelpEst(G){
  const P=G.price||0, out=[];
  if(!(P>0)) return out;
  const L=hgLTT(P,G.toronto);
  if(G.first){ out.push(['Ontario land transfer tax refund',Math.min(4000,L.on)]); if(G.toronto) out.push(['Toronto land transfer tax rebate',Math.min(4475,L.to)]); out.push(['Home buyers\' tax credit',1400]); }
  if(G.newBuild){ const now=new Date(), win=now<new Date(2027,3,1);
    let hst=0; if(win){ hst=P<=1000000?P*0.13:P<=1500000?130000:P<1850000?130000-(P-1500000)/350000*106000:24000; }
    else if(G.first){ const fed=P<=1000000?Math.min(50000,P*0.05):P<1500000?50000*(1500000-P)/500000:0, on=P<=1000000?Math.min(80000,P*0.08):0; hst=fed+on; }
    if(hst>0) out.push([win?'HST relief on a new home (if you sign by March 31, 2027)':'First-time buyer GST/HST rebates',Math.round(hst)]); }
  return out;
}
function hgHelp(G){
  const est=hgHelpEst(G), tot=est.reduce((t,x)=>t+x[1],0);
  const card=(t,amt,who,how,src)=>`<details class="hg-prog"><summary><span><b>${t}</b><em>${amt}</em></span></summary><p><b>Who:</b> ${who}</p><p><b>How:</b> ${how}</p><p class="hg-src">Source: ${src}</p></details>`;
  return `<div class="hg-card"><div class="hg-h">Programs for buyers</div><p class="hg-p">Every federal, Ontario and Toronto program that can lower what you pay, in plain words. Checked ${HG_CHECKED}. Tap one to see who qualifies and how to get it.</p>
    ${est.length?`<div class="hg-est"><span>Based on your Costs tab (${fmtW(G.price)}${G.first?', first-time buyer':''}${G.newBuild?', new build':''}${G.toronto?', Toronto':''}), you could get about</span><b>${fmtW(tot)}</b><ul>${est.map(([n,v])=>`<li>${n}<em>${fmtW(v)}</em></li>`).join('')}</ul><small>An estimate. The final amounts are set by the CRA, Ontario, Toronto or your builder.</small></div>`:`<div class="hg-est"><span>Add a price on the <button type="button" class="hg-lnk" onclick="hgTab('costs')">Every cost${hgPl('costs')}</button> tab to see what you could get.</span></div>`}</div>
  <div class="hg-sec">Saving for the down payment</div>
  ${card('First Home Savings Account (FHSA)','Up to $8,000 a year, $40,000 total','First-time buyers 18 or older who live in Canada. Room starts the year you open one, and up to $8,000 unused carries forward.','Open one at your bank or brokerage. What you put in lowers your taxable income, and money taken out for a qualifying first home is not taxed.',hgSrc('fhsa'))}
  ${card('RRSP Home Buyers\' Plan','Borrow up to $60,000 from your RRSP','First-time buyers, or anyone who has not lived in a home they or their spouse owned in the last four years. A couple can each take $60,000.','Ask your RRSP provider for form T1036. You pay it back to your RRSP over 15 years, starting a few years after you withdraw. Missed payments are added to your taxable income.',hgSrc('hbp'))}
  <div class="hg-sec">At closing</div>
  ${card('Ontario land transfer tax refund','Up to $4,000','First-time buyers 18 or older who never owned a home anywhere and live in it within nine months. Citizens or permanent residents.','Your lawyer usually claims it at closing. If not, apply within 18 months.',hgSrc('lttRef'))}
  ${card('Toronto land transfer tax rebate','Up to $4,475','The same first-time rules, for homes in the City of Toronto.','Your lawyer claims it at closing, or apply to the City within 18 months.',hgSrc('mlttRef'))}
  ${card('Mortgage insurance with as little as 5% down','Homes under $1.5 million','Anyone buying a home under $1.5 million. Under 20% down needs insurance, which adds a premium to the mortgage.','Your lender arranges it. Premiums are 2.80% to 4.00% of the mortgage, a little more on a 30-year amortization.',hgSrc('cmhc'))}
  ${card('30-year insured mortgage','Lower monthly payments','First-time buyers and anyone buying a newly built home.','Ask your lender. Payments are lower, but you pay more interest over time.',hgSrc('amort'))}
  <div class="hg-sec">Taxes and new homes</div>
  ${card('Home buyers\' tax credit','$10,000 claim, worth about $1,400 for 2026','First-time buyers, or people with a disability buying a more accessible home.','Claim $10,000 on line 31270 of your tax return for the year you buy. A couple shares one $10,000.',hgSrc('hbtc'))}
  ${card('First-time buyers\' GST/HST rebate','Up to $50,000 on a new home','First-time buyers of a newly built or substantially renovated home under $1.5 million. Full rebate up to $1 million, then less up to $1.5 million.','The builder can credit it at closing, or you apply to the CRA within two years.',hgSrc('gst'))}
  ${card('Ontario HST relief on new homes','Up to $130,000','Any buyer of an eligible new home in Ontario with a purchase agreement from April 1, 2026 to March 31, 2027: the full 13% HST up to $1 million, a flat $130,000 up to $1.5 million, then less up to $1.85 million. First-time buyers also get the 8% Ontario part back on new homes up to $1 million through 2030.','Usually credited by the builder in the price. Confirm in writing before you sign.',hgSrc('onhst')+', '+hgSrc('onENHR'))}
  <p class="hg-src">Information only, not tax or legal advice. Rules change; each card links to the official page.</p>`;
}
const HG_STEPS=[
  {id:'credit',t:'Check your credit',w:'6 to 12 months before',d:'Get your free credit report from Equifax and TransUnion. Fix mistakes, pay every bill on time, and keep card balances low. Most lenders want a score in the mid 600s or higher.'},
  {id:'save',t:'Save the down payment and closing costs',w:'Months to years',d:'Use an FHSA first, then the RRSP Home Buyers\' Plan if you need more. Keep closing costs (often 1.5% to 4% of the price) separate from the down payment.',go:'costs'},
  {id:'budget',t:'Know your number',w:'Before you shop',d:'Work out what a lender would approve and what is comfortable for you. Pick a price range from the comfortable number, not the maximum.',go:'afford'},
  {id:'pre',t:'Get pre-approved',w:'Before you view homes',d:'A lender or mortgage broker checks your income, debts and credit, and usually holds a rate for 90 to 120 days. Compare at least two offers. A pre-approval is not a final approval.'},
  {id:'team',t:'Pick your team',w:'Before you view homes',d:'A real estate agent who knows the area, a real estate lawyer, and a home inspector. Ask friends for names and compare fees.'},
  {id:'search',t:'Search and view homes',w:'Weeks to months',d:'Check the street at night, the commute, nearby schools and what similar homes sold for. For a condo, ask for the status certificate and reserve fund.'},
  {id:'offer',t:'Make an offer with conditions',w:'Offer day',d:'Make it conditional on financing and a home inspection when you can. You usually pay a deposit within 24 hours, often a few percent of the price, held in trust.'},
  {id:'inspect',t:'Inspect and firm up',w:'About 5 to 10 days',d:'Get the home inspected and your mortgage approved before the conditions end. Once you waive conditions, the deal is firm.'},
  {id:'close',t:'Prepare for closing',w:'30 to 90 days',d:'Your lawyer does the title search and gets closing funds from you. Arrange home insurance, book movers, and set up hydro, water and internet.'},
  {id:'keys',t:'Closing day: get your keys',w:'Closing day',d:'The money moves, the deed is registered, and your lawyer hands you the keys. Do a final walk-through if your agreement allows one.'}
];
function hgSteps(G){
  const done=HG_STEPS.filter(x=>G.steps[x.id]).length, nxt=HG_STEPS.find(x=>!G.steps[x.id]);
  return `<div class="hg-card"><div class="hg-h">Steps to the keys</div><p class="hg-p">The whole process in order. Tick each step as you finish it.</p>
    <div class="hg-prog-bar"><i style="width:${done/HG_STEPS.length*100}%"></i></div><div class="hg-s">${done} of ${HG_STEPS.length} done${nxt?`. Next: <b>${nxt.t}</b>`:'. Enjoy your new home!'}</div></div>
    <ol class="hg-steps">${HG_STEPS.map((x,i)=>`<li class="${G.steps[x.id]?'done':''}${nxt&&nxt.id===x.id?' next':''}"><label class="hg-tick"><input type="checkbox" ${G.steps[x.id]?'checked':''} onchange="hgStep('${x.id}',this.checked)" aria-label="${escHtml(x.t)} done"><span>${i+1}</span></label>
      <div><b>${x.t}</b><em>${x.w}</em><p>${x.d}</p>${x.go?`<button type="button" class="hg-lnk" onclick="hgTab('${x.go}')">${x.go==='afford'?'Work out your number':'See every cost'+hgPl(x.go)}</button>`:''}${x.id==='pre'?`<p class="hg-src">${hgSrc('pre')}</p>`:''}</div></li>`).join('')}</ol>`;
}
function hgStep(id,on){ const G=hgG(); const was=!!G.steps[id]; G.steps[id]=on?todayStr():0; if(!on) delete G.steps[id];
  if(on && !was){ try{ dqAddXp(20); }catch(e){} try{ QA.log('hg_step',{id}); }catch(e){} showToast(`<strong>Step done.</strong> +20 XP for your budget game.`); }
  hgSave(); hgRender(true); }
// ── Renewal: for people who already own. What the payment does at renewal, and the ways to soften it. ──
function hgPay(L,rate,yrs){ const r=Math.pow(1+rate/200,1/6)-1, n=Math.round(yrs*12); if(!(L>0)||n<=0) return 0; return r===0?L/n:L*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1); }
function hgOwn(){ const G=hgG(); if(!G.own||typeof G.own!=='object'){
    if(hqIsDemo()){ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+7); G.own={bal:385000,rate:2.29,years:21,renew:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),newRate:4.19,demo:1}; }
    else G.own={bal:0,rate:0,years:0,renew:'',newRate:0}; }
  return G.own; }
function hgOwnSet(k,id){ const el=document.getElementById(id); const O=hgOwn();
  if(k==='renew'){ O.renew=String(el&&el.value||'').slice(0,7); }
  else { const v=parseFloat(String(el&&el.value||'').replace(/[, $%]/g,'')); O[k]=isFinite(v)&&v>=0?v:0; }
  hgSave(); try{ if(!O.logged&&O.bal>0&&O.rate>0&&O.newRate>0){ O.logged=1; QA.log('hg_renew',{}); } }catch(e){} hgRender(true); }
function hgRenewCalc(O){
  const now=new Date(), p=String(O.renew||'').split('-').map(Number);
  const mTo=p[0]?Math.max(0,(p[0]-now.getFullYear())*12+(p[1]-1-now.getMonth())):0;
  const r=Math.pow(1+O.rate/200,1/6)-1, payNow=hgPay(O.bal,O.rate,O.years);
  let balR=O.bal; for(let i=0;i<mTo && balR>0;i++) balR=balR*(1+r)-payNow; balR=Math.max(0,balR);
  const yrsLeft=Math.max(1,O.years-mTo/12), payNew=hgPay(balR,O.newRate,yrsLeft);
  const keepBal=payNow/hgPay(1,O.newRate,yrsLeft), lump=Math.max(0,balR-keepBal);
  let S=0; for(let k=0;k<mTo;k++) S+=Math.pow(1+r,k); let extra=mTo>0?lump/S:null; if(extra!==null && extra>payNow*0.5) extra=null; // only when it is a realistic amount
  const quarter=hgPay(balR,O.newRate+0.25,yrsLeft)-payNew;
  // Accelerated bi-weekly after renewal: half the monthly payment every two weeks
  const rb=Math.pow(1+O.newRate/200,1/13)-1, half=payNew/2; let b=balR, n=0, I=0;
  if(half>balR*rb){ while(b>0.01 && n<26*40){ const i=b*rb; I+=i; b=b+i-half; n++; } }
  const rm=Math.pow(1+O.newRate/200,1/6)-1; let bm=balR, nm=0, Im=0; while(bm>0.01 && nm<12*40){ const i=bm*rm; Im+=i; bm=bm+i-payNew; nm++; }
  return {mTo,payNow,balR,yrsLeft,payNew,diff:payNew-payNow,lump,extra,quarter,bwYears:n/26,bwSaved:Math.max(0,Im-I),mYears:nm/12};
}
function hgRenewSummary(){ try{ const O=(state.homeGuide||{}).own; if(!O||!(O.bal>0&&O.rate>0&&O.years>0&&O.newRate>0)) return '';
  const R=hgRenewCalc(O), m=v=>'$'+Math.round(v).toLocaleString('en-CA');
  return `\n\nMORTGAGE RENEWAL (entered by the user on the Housing page; worked out by the app):\n  Balance now ${m(O.bal)} at ${O.rate}% | ${O.years} years left | renews ${O.renew||'date not set'}${R.mTo?` (in ${R.mTo} months)`:''}\n  Payment now ${m(R.payNow)} a month | at ${O.newRate}% after renewal: ${m(R.payNew)} a month (${R.diff>=0?'up':'down'} ${m(Math.abs(R.diff))})\n  Balance at renewal about ${m(R.balR)} | each 0.25% on the new rate changes the payment by about ${m(R.quarter)}`+
    (R.diff>0?`\n  To keep the same payment: a lump sum of about ${m(R.lump)} at renewal${R.extra?`, or about ${m(R.extra)} extra a month until then`:''}`:''); }catch(e){ return ''; } }
function hgRenew(G){
  const O=hgOwn(), m=v=>fmtW(Math.round(v));
  const inp=(id,k,label,ph,step,suf)=>`<div class="hg-f"><label for="${id}">${label}</label><div class="hg-in"><input id="${id}" type="number" inputmode="decimal" min="0" step="${step}" value="${O[k]||''}" placeholder="${ph}" onchange="hgOwnSet('${k}','${id}')">${suf?`<i>${suf}</i>`:''}</div></div>`;
  const form=`<div class="hg-card"><div class="hg-h">Your mortgage renewal</div>${O.demo&&hqIsDemo()?'<p class="hg-p"><b>Sample numbers.</b> Change any of them to try your own.</p>':''}<p class="hg-p">Already own? See what your payment does when your term ends, and the ways to keep it down. Find these numbers on your mortgage statement or your lender's app.</p>
    <div class="hg-grid">${inp('hr-bal','bal','Balance left','e.g. 420000',1000)}${inp('hr-rate','rate','Your rate now (%)','e.g. 2.39',0.05)}
    ${inp('hr-years','years','Years left to pay it off','e.g. 22',1)}
    <div class="hg-f"><label for="hr-renew">Term ends (renewal)</label><div class="hg-in"><input id="hr-renew" type="month" value="${escHtml(O.renew||'')}" onchange="hgOwnSet('renew','hr-renew')"></div></div>
    ${inp('hr-new','newRate','Rate you expect at renewal (%)','e.g. 4.2',0.05)}</div>
    <p class="hg-p" style="margin-top:6px">For the renewal rate, use the offer from your lender if you have it, or a posted rate for the term you want. Rates change, so check before you sign.</p></div>`;
  if(!(O.bal>0&&O.rate>0&&O.years>0&&O.newRate>0)) return form+`<div class="hg-card hg-empty">Add your balance, both rates and the years left to see your renewal payment.</div>`;
  const R=hgRenewCalc(O), up=R.diff>0.5, down=R.diff<-0.5;
  let h=`<div class="hg-card hg-hero"><div class="hg-kick">At renewal${R.mTo?`, in ${R.mTo} month${R.mTo===1?'':'s'}`:''}</div><span>Your payment goes from ${m(R.payNow)} to</span><b>${m(R.payNew)}<small> a month</small></b>
    <p>${up?`That is <b>${m(R.diff)} more a month</b>, or ${m(R.diff*12)} a year.`:down?`That is <b>${m(-R.diff)} less a month</b>.`:'About the same as now.'} About ${m(R.balR)} will be left to renew at ${O.newRate}% over the ${R.yrsLeft.toFixed(R.yrsLeft%1?1:0)} years left. Each 0.25% on the new rate changes it by about <b>${m(R.quarter)}</b> a month.</p></div>`;
  const ways=[];
  if(up){
    if(R.extra) ways.push(['Pay a little extra until then',`About <b>${m(R.extra)} a month</b> on top of your payment from now until renewal brings the balance down enough that your new payment stays at ${m(R.payNow)}. Most mortgages allow some prepayment each year without a penalty. Check your limit.`]);
    ways.push(['Pay a lump sum at renewal',`About <b>${m(R.lump)}</b> put down when you renew keeps the payment at ${m(R.payNow)}. Lenders usually let you pay down any amount at renewal without a penalty. Ask yours.`]);
  }
  ways.push(['Switch to accelerated bi-weekly',R.bwYears>0?`Pay half of ${m(R.payNew)} every two weeks instead of monthly. That adds up to one extra monthly payment a year, so it would be paid off in about <b>${R.bwYears.toFixed(1)} years</b> instead of ${R.mYears.toFixed(1)}, saving about <b>${m(R.bwSaved)}</b> in interest.`:'Pay half your monthly payment every two weeks to make one extra payment a year.']);
  ways.push(['Shop around before you sign',`Your lender's first renewal offer is not always its best. You can switch to another lender at renewal, and since November 2024 switching without borrowing more does not need the stress test again. ${hgSrc('osfi')||''}`]);
  h+=`<div class="hg-card"><div class="hg-h2">${up?'Ways to soften it':'Ways to save more'}</div>${ways.map(([t,d])=>`<div class="hr-way"><b>${t}</b><p>${d}</p></div>`).join('')}</div>`;
  h+=`<div class="hg-card hg-note"><b>Next step:</b> about four months before your term ends, ask your lender for its renewal offer in writing, then compare it with at least one other lender. <button type="button" class="hg-lnk" onclick="askCoach('My mortgage renews soon. What should I do before renewal?','renew')">Ask the coach about my renewal</button></div>
    <p class="hg-p">Want to share this with someone? The free <a href="/mortgage-renewal-calculator/" target="_blank" rel="noopener">mortgage renewal calculator</a> works without an account.</p>
    <p class="hg-src">Estimates. Payments use Canadian half-yearly compounding. Your lender's numbers are the real ones. Not financial advice.</p>`;
  return form+h;
}
// Rent or buy is Premium after the trial. Locked, its summary names that and opens the paywall instead of the calculators.
function hgRvbLock(){
  const w=document.getElementById('rvb-wrap'); if(!w) return;
  const lk=typeof housingDeepOk==='function' && !housingDeepOk();
  w.classList.toggle('hg-lk',lk);
  const sm=w.querySelector('summary small'); if(sm){ if(!sm.dataset.txt) sm.dataset.txt=sm.textContent; sm.textContent = lk ? 'Part of Premium. Two calculators on Canadian rules: what a rent leaves you, and what owning really costs each month.' : sm.dataset.txt; }
  if(lk && w.open) w.open=false;
  if(!w.dataset.lkBound){ w.dataset.lkBound='1';
    const su=w.querySelector('summary'); if(su) su.addEventListener('click',e=>{ if(w.classList.contains('hg-lk')){ e.preventDefault(); try{ QA.log('hg_locked',{t:'rvb'}); }catch(x){} showPaywall('housing_rvb'); } }); }
}
// One line under the tabs, only once the trial is over, so the split is never a surprise
function hgFreeLine(){
  const tabs=document.getElementById('hg-tabs'); if(!tabs) return;
  let el=document.getElementById('hg-free-line');
  const lk=typeof housingDeepOk==='function' && !housingDeepOk();
  // During the trial: the same line names the 3 Premium tabs and the day Premium stops being free (the tabs carry a small tag)
  let I=null; if(!lk){ try{ I=typeof premTagInfo==='function' ? premTagInfo() : null; }catch(e){ I=null; } }
  if(!lk && !(I && I.until)){ if(el) el.remove(); return; }
  if(!el){ el=document.createElement('p'); el.id='hg-free-line'; el.className='hg-free-line'; tabs.insertAdjacentElement('afterend',el); }
  if(!lk){ el.innerHTML=`<span class="ptag-key" aria-hidden="true"></span>Practice, Costs and Programs are part of Premium, free until ${I.until}.`; return; }
  el.innerHTML='Road, Afford, Steps and Renew are free for good. Practice, Costs, Programs and Rent or buy are part of <button type="button" class="hg-lnk" onclick="showPaywall(\'housing\')">Premium</button>.';
}
function hgRender(keepFocus){
  const panel=document.getElementById('hg-panel'), page=document.getElementById('page-rental'); if(!panel||!page) return;
  const G=hgG(), act=keepFocus&&document.activeElement&&document.activeElement.id;
  // A tab saved during the trial that is now Premium opens on the free road instead (the saved tab is kept)
  const lockedNow=t0=>{ try{ return typeof hgLocked==='function' && hgLocked(t0); }catch(e){ return false; } };
  let t=G.tab||'road'; if(lockedNow(t)) t='road';
  document.querySelectorAll('#hg-tabs button').forEach(b=>{ const on=b.dataset.t===t, lk=lockedNow(b.dataset.t); b.classList.toggle('on',on); b.setAttribute('aria-selected',on); b.classList.toggle('hg-lk',lk);
    if(!b.dataset.label) b.dataset.label=b.textContent.trim();
    b.innerHTML=escHtml(b.dataset.label)+(typeof premHgTag==='function'?premHgTag(b.dataset.t,lk):'')+(lk?'<svg class="hg-lk-ic" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>':'');
    if(lk) b.setAttribute('aria-label',b.dataset.label+', part of Premium'); else b.removeAttribute('aria-label'); });
  try{ hgRvbLock(); }catch(e){}
  page.classList.toggle('hg-guide',t!=='road');
  try{ hgFreeLine(); }catch(e){}
  panel.innerHTML = t==='hunt'?(typeof hhRender==='function'?hhRender(G):''):t==='renew'?hgRenew(G):t==='afford'?hgAfford(G):t==='costs'?hgCosts(G):t==='help'?hgHelp(G):t==='steps'?hgSteps(G):'';
  if(act){ const el=document.getElementById(act); if(el) try{ el.focus({preventScroll:true}); }catch(e){} }
}

// ══════════════════════════════════════════
// BRING IN FROM YOUR BANK: paste what you copied from online banking, or upload the CSV file.
// Read on this device, reviewed before anything is saved. No bank login.
// ══════════════════════════════════════════
const IMP_MON_RE=/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:,?\s+(\d{4}))?\b/i;
function impLineDate(l){
  const m=l.match(IMP_MON_RE); if(m){ const now=new Date(); let y=m[3]?+m[3]:now.getFullYear(); const mo=IMP_MON[m[1].slice(0,3).toLowerCase()];
    if(!m[3] && mo>now.getMonth()+1) y--; return {iso:y+'-'+String(mo).padStart(2,'0')+'-'+String(+m[2]).padStart(2,'0'), rest:l.slice(m[0].length)}; }
  const r=/^\d/.test(l)?impDateRaw(l):null; if(r){ return {iso:r.y+'-'+String(r.a).padStart(2,'0')+'-'+String(r.b).padStart(2,'0'), rest:l.replace(/^\S+\s*/,'')}; }
  if(/^today\b/i.test(l)) return {iso:bmToday(), rest:l.replace(/^today\b[,\s]*/i,'')};
  if(/^yesterday\b/i.test(l)) return {iso:bmYesterday(), rest:l.replace(/^yesterday\b[,\s]*/i,'')};
  return null;
}
// Text copied from a bank page or app: dates, descriptions and amounts on one line or spread over a few
function impReadLines(text){
  const AMT=/(-|−|\u2013)?\s*\$\s?(\d{1,3}(?:,\d{3})*|\d+)\.(\d{2})\b|(-|−)?\b(\d{1,3}(?:,\d{3})*|\d+)\.(\d{2})\b(?!\s*%)/g;
  const lines=String(text).split(/\r?\n/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean);
  let date=null, desc=[]; const out=[];
  lines.forEach(l=>{
    const dl=impLineDate(l); let rest=l;
    if(dl){ date=dl.iso; rest=dl.rest.trim(); if(!rest){ desc=[]; return; } }
    const ms=[...rest.matchAll(AMT)];
    if(!ms.length){ if(/[a-z]{3}/i.test(rest) && !/balance|available|pending|transactions?$/i.test(rest)) desc.push(rest); return; }
    const m=ms[0], v=parseFloat((m[2]||m[5]).replace(/,/g,'')+'.'+(m[3]||m[6]));
    let name=rest.slice(0,m.index).trim(); if(!/[a-z]{2}/i.test(name)) name=desc.join(' ');
    desc=[];
    if(!date || !(v>0) || !/[a-z]{2}/i.test(name)) return;
    out.push({d:date, name:impClean(name), amt:Math.round(v*100)/100, raw:name});
  });
  return out.length?{rows:out}:{err:'none'};
}
function bringOpen(from){
  try{ QA.log('bring_open',{from:from||''}); }catch(e){}
  document.getElementById('bring-ov')?.remove();
  const ov=document.createElement('div'); ov.id='bring-ov'; ov.className='imp-ov';
  ov.innerHTML=`<div class="imp-box bring" role="dialog" aria-modal="true" aria-labelledby="bring-t">
    <div class="imp-head"><h3 id="bring-t">Bring in this month's spending</h3><p>No typing and no bank login. Everything is read on this device, and you check it before anything is saved.</p></div>
    <div class="bring-body">
      <div class="bring-opt"><b>Paste from online banking</b><small>On your bank's website, select your list of transactions, copy it, and paste it here.</small>
        <textarea id="bring-txt" rows="6" placeholder="Nov 20  TIM HORTONS #1234  4.50&#10;Nov 19  LOBLAWS  86.12" aria-label="Pasted transactions"></textarea>
        <button type="button" class="go" onclick="bringPaste()">Read what I pasted</button></div>
      <div class="bring-or">or</div>
      <div class="bring-opt"><b>Upload your bank's CSV file</b><small>Most banks have a "Download transactions" button. Pick CSV. Made for the usual layouts from RBC, TD, Scotiabank, BMO, CIBC, Tangerine, Simplii, Wealthsimple, Amex and Desjardins. <a href="/download-bank-transactions-csv/" target="_blank" rel="noopener">Steps for your bank</a></small>
        <button type="button" class="x" onclick="document.getElementById('bring-ov').remove(); impOpen()">Choose a file</button></div>
    </div>
    <div class="imp-foot"><button type="button" class="x" onclick="document.getElementById('bring-ov').remove()">Cancel</button></div></div>`;
  ov.addEventListener('click',e=>{ if(e.target===ov) ov.remove(); });
  document.body.appendChild(ov); setTimeout(()=>{ try{ document.getElementById('bring-txt').focus(); }catch(e){} },50);
}
function bringPaste(){
  const t=(document.getElementById('bring-txt')||{}).value||''; if(t.trim().length<8){ showToast('Paste your list of transactions first.'); return; }
  document.getElementById('bring-ov')?.remove(); impLoad(t,'paste');
}

// ══════════════════════════════════════════
// THIS WEEK: what you can still spend through Sunday and stay on plan, and where this week's money went
// ══════════════════════════════════════════
function swIso(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function swData(){
  const now=new Date(), y=now.getFullYear(), m=now.getMonth(), dim=new Date(y,m+1,0).getDate(), dom=now.getDate(), left=dim-dom+1, ym=swIso(now).slice(0,7);
  const dow=(now.getDay()+6)%7, ws=new Date(y,m,dom-dow), wsIso=swIso(ws), today=swIso(now);
  const fx=c=>typeof bmFixedCat==='function'?bmFixedCat(c):BM_FIXED.test(c||''), wkLeft=Math.min(7-dow,left), every=e=>e && !e.billId && !fx(e.cat||'');
  let goal=0; (state.budgets||[]).forEach(b=>{ if(b.goal>0 && !fx(b.cat)) goal+=b.goal; });
  const ex=(state.expenses||[]).filter(every), monthSpent=ex.filter(e=>!e.d || e.d.slice(0,7)===ym).reduce((t,e)=>t+(+e.actual||0),0);
  const wk=ex.filter(e=>e.d && e.d>=wsIso && e.d<=today), wkSpent=wk.reduce((t,e)=>t+(+e.actual||0),0);
  const byCat={}; wk.forEach(e=>{ byCat[e.cat]=(byCat[e.cat]||0)+(+e.actual||0); });
  const top=Object.entries(byCat).sort((a,b)=>b[1]-a[1]).slice(0,4);
  let remain=goal-monthSpent, perDay=remain>0?remain/left:0; const spentOver=goal>0 && monthSpent>=goal;
  // the same number the Budget page hero shows: plan minus spending, bills still due and fixed costs still to come
  try{ if(typeof bdSafe==='function'){ const S=bdSafe(); if(S.plan>0){ goal=Math.max(goal,S.plan); remain=S.avail; perDay=Math.max(0,S.perDay); } } }catch(e){}
  let cap=Infinity, span=null; try{ if(typeof bdSafe==='function'){ const S=bdSafe(); if(S.plan>0){ cap=Math.max(0,+S.safe||0); if(S.avail>=0 && typeof bdSpan==='function') span=bdSpan(S,Math.min(S.days,7-dow)); } } }catch(e){}
  const safe=span!=null?Math.max(0,span):Math.min(perDay*wkLeft, cap);   // never more than what is safe until payday or month end
  return {goal, remain, safe, wkLeft, wkSpent, top, perDay, dated:ex.some(e=>e.d), spentOver, income:(state.income||[]).reduce((t,x)=>t+(+x.actual||0),0)};
}
function swRender(fresh){
  const el=document.getElementById('sw-card'); if(!el) return;
  if(fresh===true){ el.innerHTML=''; return; }
  const W=swData(), endTxt=W.wkLeft<=1?'today':'through Sunday';
  const bring=`<button type="button" class="sw-bring" onclick="bringOpen('week')">Bring in from my bank</button>`;
  if(!(W.goal>0)){
    el.innerHTML=`<div class="sw-card"><div class="sw-k">This week</div><div class="sw-q">How much can you spend this week?</div>
      <p class="sw-p">Type what you take home in a month. We split it into a simple plan you can change any time.</p>
      <div class="sw-setup"><input id="sw-pay" type="number" inputmode="decimal" min="0" placeholder="Take-home a month, e.g. 3200" aria-label="Take-home pay a month"><button type="button" onclick="swSetup()">Show my week</button></div>
      <div class="sw-err" id="sw-err" aria-live="polite"></div></div>`; return;
  }
  const over=W.remain<=0, max=Math.max(W.safe+W.wkSpent,1);
  const bars=W.top.length?`<div class="sw-where"><div class="sw-wh">Where it went this week</div>${W.top.map(([c,v])=>`<div class="sw-row"><span>${escHtml(bgShort(c))}</span><i><b style="width:${Math.max(4,v/Math.max(...W.top.map(t=>t[1]))*100).toFixed(0)}%"></b></i><em>${fmtW(v)}</em></div>`).join('')}</div>`
    :`<p class="sw-p">${W.dated?'Nothing logged yet this week.':'Bring in your bank list to see where this week went.'}</p>`;
  el.innerHTML=`<div class="sw-card${over?' over':''}"><div class="sw-k">This week</div>
    ${over?`<div class="sw-big neg">${fmtW(-W.remain)} ${W.spentOver?'over':'short'}</div><p class="sw-p">${W.spentOver?`Everyday spending is past this month's plan. Keep the rest of the week quiet, or move money between jars on the Budget page.`:`Bills and fixed costs still to come use up this month's plan. Check your goals on the Budget page.`}</p>`
      :`<div class="sw-big">${fmtW(W.safe)}</div><p class="sw-p">safe to spend ${endTxt}${W.wkLeft>1?`, about <b>${fmtW(W.perDay)} a day</b>`:''}. That keeps your everyday jars on track. Bills and rent are planned for separately.</p>`}
    <div class="sw-bar" aria-hidden="true"><i style="width:${Math.min(100,W.wkSpent/max*100).toFixed(1)}%"></i></div>
    <div class="sw-sub"><span>Spent this week <b>${fmtW(W.wkSpent)}</b></span><button type="button" class="sw-link" onclick="showPage('monthly')">Budget</button></div>
    ${bars}<div class="sw-acts">${bring}<button type="button" class="sw-log" onclick="dqGo('log')">Log one</button></div></div>`;
}
// ══════════════════════════════════════════
// MONTHLY CHECK-IN: once a month, update balances in one screen and see the date move.
// People can opt in to a Monday note and a check-in on the 1st. The emails hold dates, a streak count and a pace word, never dollar amounts.
// ══════════════════════════════════════════
const MC_CONSENT='Email me a short note every Monday about my week (streak, spending pace, dates) and a check-in on the 1st of each month, with a link back. No dollar amounts. I can stop any time.';
function mcMonth(d){ d=d||new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); }
function mcS(){ if(!state.mc||typeof state.mc!=='object') state.mc={}; return state.mc; }
function mcReal(){ return typeof currentUser!=='undefined' && currentUser && !currentUser.isDemo && currentUser.id; }
function mcLiveDebts(){ return (state.debts||[]).map((d,i)=>({d,i})).filter(x=>(x.d.balance||0)>0.01); }
function mcHasPlan(){ return mcLiveDebts().length>0 || !!(state.homeFund&&state.homeFund.price>0); }
function mcAbs(m){ if(!isFinite(m)) return null; const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+m); return d.getFullYear()*12+d.getMonth(); }
function mcDebt(){ if(!mcLiveDebts().length) return null; try{ const P=pitSim(dtPlanExtra()); return P.canFinish?{m:P.months,t:monthsToDateLabel(P.months),a:dtPlanYm(P.months)}:{m:Infinity,t:null,a:null}; }catch(e){ return null; } }   // the calendar month, by the date rule (dtShift)
// The home numbers come from the Housing page (hqData): savings count the FHSA once, and the date follows hqMonthsTo.
function mcHome(){ const h=state.homeFund; if(!h||!(h.price>0)) return null;
  try{ const D=hqData(); if(D.saved>=D.minD-0.5) return {m:0,t:'reached',a:mcAbs(0)};
    const m=hqMonthsTo(D.minD,D); if(m==null) return null; return {m,t:monthsFromNowLabel(m),a:mcAbs(m)}; }catch(e){ return null; } }
// Words for the check-in by what the person tracks: debts, a home fund, or both.
function mcCopy(){
  const debt=mcLiveDebts().length>0, home=!!(state.homeFund&&state.homeFund.price>0);
  if(debt && home) return {q:'30 seconds: update what you owe and what you have saved', p:mn=>`See where your debt-free date and your down payment date land for ${mn}. No typing every purchase, just a few numbers.`, s:'30 seconds: update what you owe and what you have saved, and see where your dates land this month.'};
  if(home) return {q:'30 seconds: update what you have saved', p:mn=>`See where your down payment date lands for ${mn}. No typing every purchase, just what you have saved now.`, s:'30 seconds: update what you have saved and see where your down payment date lands this month.'};
  return {q:'30 seconds: update your balances', p:mn=>`See where your debt-free date lands for ${mn}. No typing every purchase, just what you owe now.`, s:'30 seconds: update what you owe and see where your date lands this month.'};
}
// For the Next step ordering: the day this month's check-in became due ("YYYY-MM-01"), or null when none is due,
// and how many whole days ago that was (0 on the 1st). The check-in itself stays reachable either way.
function mcDueSince(){ try{ return mcDue() ? mcMonth()+'-01' : null; }catch(e){ return null; } }
function mcDueDays(){ return mcDueSince() ? new Date().getDate()-1 : null; }
// A person with debts gets one question a month, the month check (dcAsk in app.js), so this one is only for a home fund without debts.
function mcDue(){ const S=mcS(), now=mcMonth(); if(typeof dcAsk==='function' && mcLiveDebts().length) return false; return mcHasPlan() && S.since && S.since<now && S.last!==now && S.later!==now; }
function mcRender(fresh){
  const el=document.getElementById('mc-card'); if(!el) return;
  if(fresh===true || (typeof currentUser!=='undefined' && currentUser && currentUser.isDemo)){ el.innerHTML=''; return; }
  const S=mcS(), now=mcMonth();
  if(mcHasPlan() && !S.since) S.since=now;
  mcParam(); mcRefresh();
  if(mcDue()){
    const mn=new Date().toLocaleDateString('en-CA',{month:'long'});
    const W=mcCopy();
    el.innerHTML=`<div class="mc-card"><div class="mc-k">New month check-in</div><div class="mc-q">${W.q}</div>
      <p class="mc-p">${W.p(mn)}</p>
      <div class="mc-acts"><button type="button" class="mc-go" onclick="mcOpen('card')">Start my check-in</button><button type="button" class="mc-x" onclick="mcLater()">Not now</button></div></div>`; return;
  }
  const hasData=mcHasPlan() || (state.expenses||[]).length>0;
  if(mcReal() && hasData && !S.email && !S.noRemind && _mcReady && !(S.frAt && Date.now()-S.frAt<864e5) && !(typeof qsOffersHeld==='function' && qsOffersHeld()) && (typeof smCardShow!=='function' || smCardShow('mcOffer',3))){   // offered on at most 3 days; after that it lives in Settings, Monthly email check-in
    if(!window._mcCardLogged){ window._mcCardLogged=true; try{ QA.log('mc_offer',{from:'card'}); }catch(e){} }
    el.innerHTML=`<div class="mc-card"><div class="mc-k">Stay on track</div><div class="mc-q">Get a Monday money note?</div>
      <p class="mc-p">A short email each Monday with your streak, how your spending is pacing, and your dates, plus a check-in on the 1st. No dollar amounts. Stop any time.</p>
      <div class="mc-acts"><button type="button" class="mc-go" onclick="mcEmail(true,'card')">Yes, email me</button><button type="button" class="mc-x" onclick="mcNoRemind()">No thanks</button></div>
      <div class="mc-err" id="mc-card-err" aria-live="polite"></div></div>`; return;
  }
  el.innerHTML='';
}
function mcLater(){ mcS().later=mcMonth(); try{ QA.log('mc_later',{}); }catch(e){} try{ save(); }catch(e){} mcRender(); }
function mcNoRemind(){ mcS().noRemind=true; try{ QA.log('mc_email',{on:false,from:'card'}); }catch(e){} try{ save(); }catch(e){} mcRender(); }
let _mcParamDone=false;
function mcParam(){ if(_mcParamDone) return; _mcParamDone=true;
  try{ const q=new URLSearchParams(location.search); if(q.get('checkin')!=='1') return; q.delete('checkin'); history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash);
    if(mcHasPlan() && !(typeof dcDue==='function' && dcDue())) setTimeout(()=>mcOpen('email'),300); }catch(e){} }
let _mc=null;
function mcOpen(from){
  try{ QA.log('mc_open',{from:from||''}); }catch(e){}
  document.getElementById('mc-ov')?.remove();
  const ds=mcLiveDebts(), h=state.homeFund&&state.homeFund.price>0?state.homeFund:null;
  const n2=v=>(Math.round((+v||0)*100)/100);
  // The home box holds the whole total: money outside the FHSA plus the FHSA (from Investments when it has holdings, otherwise the typed amount; never both).
  let fh=0, linked=false; try{ if(h){ fh=n2(hqFhsaBalance()); linked=hqFhsaLinked(); } }catch(e){}
  const homeTot=h?n2((+h.saved||0)+fh):0;
  _mc={before:mcDebt(), owedWas:mcLiveDebts().reduce((t,x)=>t+(+x.d.balance||0),0), beforeHome:mcHome(), from:from||'', fhsa:fh, linked, homeWas:homeTot};
  const homeNote=fh>0 ? `Everything set aside for the down payment. This already counts the ${fmtPlain(fh)} in your FHSA${linked?' from your Investments page':''}, so do not add it again.`
    : 'Everything set aside for the down payment. Have an FHSA? Add it on the Housing page, not here.';
  const rows=ds.map(({d,i})=>`<div class="mc-row"><label for="mc-d${i}">${escHtml(d.name||'Debt')}</label><div class="mc-in"><span aria-hidden="true">$</span><input id="mc-d${i}" type="number" inputmode="decimal" min="0" step="0.01" value="${n2(d.balance)}"></div><small>Owed now. Check your app or statement. Type 0 if it is paid off.</small></div>`).join('')
    + (h?`<div class="mc-row"><label for="mc-home">Saved for your home</label><div class="mc-in"><span aria-hidden="true">$</span><input id="mc-home" type="number" inputmode="decimal" min="0" step="1" value="${homeTot}"></div><small>${homeNote}</small></div>`:'');
  const ov=document.createElement('div'); ov.id='mc-ov'; ov.className='imp-ov';
  ov.innerHTML=`<div class="imp-box" role="dialog" aria-modal="true" aria-labelledby="mc-t">
    <div class="imp-head"><h3 id="mc-t">Your monthly check-in</h3><p>Change any number that moved since last time. Leave the rest.</p></div>
    <div class="mc-body" id="mc-body">${rows}<div class="mc-err" id="mc-err" aria-live="polite"></div></div>
    <div class="imp-foot" id="mc-foot"><button type="button" class="x" onclick="mcClose()">Cancel</button><button type="button" class="go" onclick="mcSave()">Save and see my date</button></div></div>`;
  ov.addEventListener('click',e=>{ if(e.target===ov) mcClose(); });
  document.body.appendChild(ov);
  setTimeout(()=>{ const f=ov.querySelector('input'); if(f) f.focus(); },50);
}
function mcClose(){ document.getElementById('mc-ov')?.remove(); _mc=null; }
function mcSave(){
  if(!_mc) return;
  const err=document.getElementById('mc-err'), today=dpTodayIso(), vals=[];
  for(const {d,i} of mcLiveDebts()){
    const inp=document.getElementById('mc-d'+i); if(!inp) continue;
    const raw=String(inp.value).replace(/[, $]/g,''), v=raw===''?NaN:parseFloat(raw);
    if(!isFinite(v)||v<0||v>10000000){ if(err) err.textContent=`Check the number for ${d.name||'that debt'}. Use 0 if it is paid off.`; inp.focus(); return; }
    vals.push({d,v:Math.round(v*100)/100});
  }
  let hv=null; const hi=document.getElementById('mc-home');
  if(hi){ const v=parseFloat(String(hi.value).replace(/[, $]/g,'')); if(!isFinite(v)||v<0||v>10000000){ if(err) err.textContent='Check the home savings number.'; hi.focus(); return; } hv=Math.round(v*100)/100;
    // an FHSA read from Investments cannot be changed here, so the total cannot be lower than it
    if(_mc.linked && hv<_mc.fhsa-0.005 && Math.abs(hv-_mc.homeWas)>=0.005){ if(err) err.textContent=`Your FHSA on the Investments page holds ${fmtPlain(_mc.fhsa)}, so your total cannot be less than that. If the FHSA changed, update it on the Investments page.`; hi.focus(); return; } }
  let changed=0, cleared=0;
  // A check-in sets the balance to the statement (the same "match my statement" the debt cards use). It is not a payment:
  // nothing is added to this month's payment tally, and the Log buttons stay.
  const lower=[];
  vals.forEach(({d,v})=>{ const old=Math.round((d.balance||0)*100)/100;
    if(Math.abs(old-v)<0.005){ dtSeen(d); return; }      // confirmed as it is: nothing about the plan changes
    changed++; dtSetBalance(d, v<=0.01?0:v, 'Monthly check-in', true); if(d.balance<=0) cleared++; if(v<old) lower.push(d); });
  // Lowered a balance but this month's payment is not logged: maybe it was paid at the bank. Offer to count it, once.
  let paidOff=[]; try{ const P=lower.length?dtMonthPlan(dtPlanExtra()):null;
    if(P) paidOff=P.rows.filter(r=>lower.indexOf(r.d)>=0 && r.left>0 && dtBal(r.d)>0 && !!dtBankPaid(r.d, r)).map(r=>({d:r.d, left:r.left})); }catch(e){ paidOff=[]; }   // only when the check-ins this month show a payment (dtBankPaid)
  window._mcPaid=paidOff.length?{rows:paidOff, before:_mc.before}:null;
  const ask=!!window._mcPaid;
  // The typed home total includes the FHSA, so only the part outside it is stored (never below zero).
  // A total below a typed FHSA lowers the typed FHSA instead.
  if(hv!==null && state.homeFund && Math.abs(hv-_mc.homeWas)>=0.005){ const hf=state.homeFund, f=_mc.fhsa||0;
    if(hv<f && !_mc.linked){ hf.fhsa=hv; hf.saved=0; } else hf.saved=Math.max(0, Math.round((hv-f)*100)/100);
    changed++; }
  const S=mcS(), after=mcDebt(), afterHome=mcHome(), b=_mc.before;
  let sooner=0; if(b&&b.a!=null&&after&&after.a!=null) sooner=b.a-after.a;
  const hadDebt=!!b, nowClear=hadDebt&&!after;
  S.last=mcMonth(); S.sooner=nowClear||ask?0:sooner; S.cleared=nowClear; if(!S.since) S.since=S.last;
  S.hist=(S.hist||[]).filter(x=>x.m!==S.last).concat([{m:S.last, a:after?after.a:null}]).slice(-24);
  try{ recordActivity(); }catch(e){}
  try{ QA.log('mc_done',{from:_mc.from, changed, sooner, cleared:nowClear}); }catch(e){}
  try{ if(typeof dcTyped==='function') dcTyped(_mc.owedWas); }catch(e){}   // balances typed here answer the month check too
  // The welcome back compares with the date at the last visit. With the paid offer open, the date counts this month's payment
  // as still to come although the typed balance may already include it, so take the date as it stands now: Done without
  // marking never shows up later as "moved closer".
  if(ask){ try{ const w=wbSnap(), o=state.wb; if(w && o && typeof o==='object'){ window._mcPaid.wb={ym:o.ym, label:o.label}; const S0=mcS(); if(!(S0.wbWas && S0.wbWas.m===mcMonth())) S0.wbWas={m:mcMonth(), ym:o.ym, label:o.label}; o.ym=w.ym; o.label=w.label; } }catch(e){} }
  try{ save(); }catch(e){}
  try{ renderAll(); }catch(e){}
  let big, line;
  if(nowClear){ big='Debt-free'; line='Every debt is at $0. That is a huge milestone.'; }
  else if(after&&after.t&&ask){ big=after.t; line=`Paid ${new Date().toLocaleDateString('en-CA',{month:'long'})} at your bank? Tap Mark it as logged so your date counts it.`; }
  else if(after&&after.t){ big=after.t; line=sooner>0?`${sooner} month${sooner===1?'':'s'} sooner than before. Keep it going.`:sooner<0?`${-sooner} month${sooner===-1?'':'s'} later than before. One extra payment can pull it back.`:'Same date as before. Steady is good.'; }
  else if(after){ big='Not yet'; line='At the minimum payments the balance is not going down. Raise a payment on the Debt page to get a date.'; }
  else { const bh=_mc.beforeHome, hs=bh&&bh.a!=null&&bh.t!=='reached'&&afterHome&&afterHome.a!=null?bh.a-afterHome.a:0;
    if(afterHome&&afterHome.t==='reached'){ big='Reached'; line='Your savings cover the minimum down payment.'; }
    else if(afterHome&&afterHome.t){ big=afterHome.t; line=(hs>0?`${hs} month${hs===1?'':'s'} sooner than before. `:hs<0?`${-hs} month${hs===-1?'':'s'} later than before. A little more each month pulls it back. `:'')+'That is when you could have the minimum down payment.'; }
    else { big='Saved'; line='Your numbers are up to date.'; } }
  const mnNow=new Date().toLocaleDateString('en-CA',{month:'long'}), pd=window._mcPaid&&window._mcPaid.rows;
  const paidLine=pd?`<div class="mc-opt mc-paid" id="mc-paid"><p>Already paid ${escHtml(mnNow)} at your bank? We can count ${pd.length===1?`your ${escHtml(String(pd[0].d.name||'debt'))} payment`:'those payments'} as logged. Your balance${pd.length===1?' stays':'s stay'} as you typed ${pd.length===1?'it':'them'}.</p>
    <div class="mc-acts"><button type="button" class="mc-x" onclick="mcMarkPaid()">Mark it as logged</button></div></div>`:'';
  const homeLine=after&&afterHome&&afterHome.t?`<p>Down payment: <b>${escHtml(afterHome.t==='reached'?'you have it':afterHome.t)}</b></p>`:'';
  const opt=mcReal()&&!S.email&&_mcReady?`<div class="mc-opt"><p>Want a short email each Monday with your streak and dates, plus this check-in on the 1st? No dollar amounts. Stop any time.</p>
    <div class="mc-acts"><button type="button" class="mc-x" onclick="mcEmail(true,'checkin')">Yes, email me</button></div><div class="mc-err" id="mc-opt-err" aria-live="polite"></div></div>`:'';
  const body=document.getElementById('mc-body'), foot=document.getElementById('mc-foot');
  if(body) body.innerHTML=`<div class="mc-res"><span>${nowClear?'You are':(after?'Debt-free by':(afterHome&&afterHome.t==='reached'?'Minimum down payment':afterHome&&afterHome.t?'Down payment by':'Home fund'))}</span><b>${escHtml(big)}</b><p>${escHtml(line)}</p>${homeLine}</div>${paidLine}${opt}`;
  if(foot) foot.innerHTML=`<button type="button" class="go" onclick="mcClose()">Done</button>`;
  _mc=null;
}
function mcMarkPaid(){
  const W=window._mcPaid; window._mcPaid=null; const pd=W&&W.rows; if(!pd || !pd.length) return;
  // What is left is read again now, so a payment logged since the result was drawn (or a second tap) is never counted twice.
  let P=null; try{ P=dtMonthPlan(dtPlanExtra()); }catch(e){ P=null; }
  // only what the check-in shows was paid counts (the drop plus the month's interest, up to the plan: see dtBankPaid)
  let n=0, part=[], open=[]; pd.forEach(({d})=>{ if((state.debts||[]).indexOf(d)<0 || !(dtBal(d)>0)) return;
    const r=P&&P.rows.find(x=>x.d===d), B=r&&typeof dtBankPaid==='function'?dtBankPaid(d,r):null, amt=B?B.cnt:0;
    if(amt>0 && dtMarkPaidOut(d,amt,B)){ n++; if(B.part) part.push({d, done:dtR2(r.pay-r.left+amt), pay:r.pay, rest:dtR2(r.left-amt), int:B.int}); } else if(r && r.left>0) open.push(d); });
  // The date in the result counted this month's payment as still to come. Now it is counted once, so show the date again.
  const S=mcS(), b=W.before, after=mcDebt(); let sooner=0; if(b&&b.a!=null&&after&&after.a!=null) sooner=b.a-after.a;
  // the date at the last visit comes back, so the next welcome back compares the true date with it
  try{ const o=state.wb; if(W.wb && o && typeof o==='object'){ o.ym=W.wb.ym; o.label=W.wb.label; } }catch(e){}
  if(after){ S.sooner=sooner; S.hist=(S.hist||[]).filter(x=>x.m!==S.last).concat([{m:S.last||mcMonth(), a:after.a}]).slice(-24); }
  try{ QA.log('mc_paid_mark',{n}); }catch(e){}
  try{ save(); }catch(e){} try{ renderAll(); }catch(e){}
  try{ const r=document.querySelector('#mc-body .mc-res'); if(r && after && after.t){ const bb=r.querySelector('b'), pp=r.querySelector('p'); if(bb) bb.textContent=after.t;
    if(pp) pp.textContent=sooner>0?`${sooner} month${sooner===1?'':'s'} sooner than before. Keep it going.`:sooner<0?`${-sooner} month${sooner===-1?'':'s'} later than before. One extra payment can pull it back.`:'Same date as before. Steady is good.'; } }catch(e){}
  const mnP=escHtml(new Date().toLocaleDateString('en-CA',{month:'long'})), partTxt=part.map(x=>` On ${escHtml(String(x.d.name||'your debt'))}, ${fmtPlain(x.done)} of ${fmtPlain(x.pay)} is counted: what your balance went down${x.int>0?`, plus about ${fmtPlain(x.int)} of interest`:''}. Log the other ${fmtPlain(x.rest)} when you pay it.`).join('');
  const el=document.getElementById('mc-paid'); if(el) el.innerHTML=n?`<p style="margin:0">Done. ${part.length===n?`Counted for ${mnP}.`:`${n===1?'That payment counts':'Those payments count'} as logged for ${mnP}.`}${partTxt}</p>`:open.length?`<p style="margin:0">Nothing was counted, because your check-in does not show a payment yet. Log ${mnP}'s payment when you make it.</p>`:`<p style="margin:0">This month's payment is already logged. Nothing more to add.</p>`;
}
function mcSummary(){
  const d=mcDebt(), h=mcHome(), S=mcS();
  let streak=0, pace=''; try{ streak=typeof currentStreak==='function'?(currentStreak()||0):0; }catch(e){}
  try{ const W=swData(); if(W.goal>0){ const now=new Date(), dim=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(), used=1-W.remain/W.goal, due=now.getDate()/dim;
    pace=W.remain<=0?'over':(used>due+0.1?'tight':'ok'); } }catch(e){}
  return {first:String((currentUser&&currentUser.name)||'').split(' ')[0].slice(0,30), date:d&&d.t?d.t:null, sooner:S.sooner||0, cleared:!!S.cleared&&!d, homeDate:h&&h.t&&h.t!=='reached'?h.t:null, streak, pace};
}
let _mcPushAt=0;
function mcPush(force){
  if(!mcReal() || !mcS().email || typeof sb==='undefined') return;
  if(!force && Date.now()-_mcPushAt<600000) return; _mcPushAt=Date.now();
  sb.from('checkin_subs').update({summary:mcSummary(), summary_at:new Date().toISOString()}).eq('user_id',currentUser.id).then(()=>{},()=>{});
}
async function mcEmail(on, from){
  const errId=from==='card'?'mc-card-err':from==='checkin'?'mc-opt-err':from==='fr'?'mc-fr-err':from==='debt'?'mc-debt-err':'mc-set-err', err=document.getElementById(errId);
  if(!mcReal()){ showToast('Create a free account to get the Monday money note.'); return; }
  try{
    const row=on?{user_id:currentUser.id, opted_in_at:new Date().toISOString(), consent_text:MC_CONSENT, unsubscribed_at:null, summary:mcSummary(), summary_at:new Date().toISOString()}
              :{user_id:currentUser.id, unsubscribed_at:new Date().toISOString()};
    const {error}=await sb.from('checkin_subs').upsert(row,{onConflict:'user_id'});
    if(error) throw error;
  }catch(e){ console.warn('check-in email',e); if(err) err.textContent='That did not save. Check your connection and try again.'; return; }
  const S=mcS(); S.email=!!on; if(on) S.noRemind=false;
  try{ QA.log('mc_email',{on:!!on, from:from||''}); }catch(e){}
  try{ save(); }catch(e){}
  if(from==='checkin'){ const o=document.querySelector('#mc-body .mc-opt'); if(o) o.innerHTML='<p style="margin:0">Done. Your first note comes Monday. You can stop it any time in Settings.</p>'; }
  else if(from==='settings'){ mcSettings(); }
  else if(from==='fr'){ try{ frMailFill(); }catch(e){} }
  else if(from==='signup'){ showToast('You are set. Your first Monday money note is on its way. Stop it any time in Settings.'); }
  else if(from==='debt'){ try{ renderDebt(); }catch(e){} showToast('Done. Your debt-free date comes on the 1st, and a short note every Monday.'); }
  else showToast(on?'Done. Your first money note comes Monday.':'Qualisight emails are off.');
  mcRender();
  try{ renderDashboardPlus(); }catch(e){}
}
let _mcRefreshed=false;
function mcRefresh(){ if(_mcRefreshed || !mcReal() || typeof sb==='undefined') return; _mcRefreshed=true;
  sb.from('checkin_subs').select('opted_in_at,unsubscribed_at').eq('user_id',currentUser.id).maybeSingle().then(({data})=>{
    const on=!!(data&&data.opted_in_at&&!data.unsubscribed_at), S=mcS();
    if(S.email!==on){ S.email=on; try{ save(); }catch(e){} mcRender(); }
  },()=>{}); }
function mcSettings(){
  if(!mcReal()){ showToast('Create a free account to get the Monday money note.'); return; }
  document.getElementById('mc-ov')?.remove();
  const on=!!mcS().email, ov=document.createElement('div'); ov.id='mc-ov'; ov.className='imp-ov';
  ov.innerHTML=`<div class="imp-box" role="dialog" aria-modal="true" aria-labelledby="mc-st"><div class="imp-head"><h3 id="mc-st">Money emails</h3>
    <p>${on?'On. Every Monday you get a short note about your week, and on the 1st a check-in with your debt-free date. They never include dollar amounts.':'Off. Turn it on to get a short note every Monday about your week (streak, spending pace, dates) and a check-in on the 1st. They never include dollar amounts.'}</p></div>
    <div class="mc-body"><div class="mc-err" id="mc-set-err" aria-live="polite"></div></div>
    <div class="imp-foot"><button type="button" class="x" onclick="mcClose()">Close</button><button type="button" class="go" onclick="mcEmail(${!on},'settings')">${on?'Turn it off':'Turn it on'}</button></div></div>`;
  ov.addEventListener('click',e=>{ if(e.target===ov) mcClose(); });
  document.body.appendChild(ov);
}

// ══════════════════════════════════════════
// ASK: one-tap questions that tell us what the numbers cannot. Each one shows once, never on top of the check-in card.
// ══════════════════════════════════════════
const ASK_HEARD=[['google','Google search'],['ai','ChatGPT or another AI'],['instagram','Instagram'],['tiktok','TikTok'],['facebook','Facebook'],['friend','A friend'],['campus','Campus or a poster'],['other','Somewhere else']];
function askS(){ if(!state.ask||typeof state.ask!=='object') state.ask={}; return state.ask; }
function askRender(fresh){
  const el=document.getElementById('ask-card'); if(!el) return;
  if(fresh===true || !mcReal()){ el.innerHTML=''; return; }
  const A=askS(), today=new Date().toISOString().slice(0,10);
  if(!Array.isArray(A.days)) A.days=[]; if(!A.days.includes(today)){ A.days.push(today); A.days=A.days.slice(-30); }
  if((document.getElementById('mc-card')||{}).innerHTML){ el.innerHTML=''; return; }
  // one feedback prompt per account per 7 days, and a waiting first-result or second-visit question goes first
  const fbOk=k=>{ try{ return typeof fbCan!=='function' || (!fbPending() && fbCan(k) && !document.getElementById('fb-sheet')); }catch(e){ return true; } };
  const fbSeen=k=>{ try{ if(typeof fbMark==='function') fbMark(k); }catch(e){} };
  const hasData=mcHasPlan() || (state.expenses||[]).length>0;
  if(hasData && !A.heard && fbOk('heard')){
    fbSeen('heard');
    el.innerHTML=`<div class="mc-card"><div class="mc-k">Quick question</div><div class="mc-q">How did you hear about Qualisight?</div>
      <p class="mc-p">One tap. It helps a one-person app know where to show up.</p>
      <div class="ask-chips">${ASK_HEARD.map(([k,l])=>`<button type="button" onclick="askHeard('${k}')">${l}</button>`).join('')}</div>
      <button type="button" class="ask-skip" onclick="askHeard('skip')">Skip</button></div>`; return;
  }
  const due=A.days.length>=3 && (!A.pulseAt || Date.now()-A.pulseAt>90*864e5);
  if(due && fbOk('pulse')){
    fbSeen('pulse');
    el.innerHTML=`<div class="mc-card"><div class="mc-k">Be honest</div><div class="mc-q">How useful is Qualisight so far?</div>
      <div class="ask-scale" role="group" aria-label="1 is not useful, 5 is very useful">${[1,2,3,4,5].map(n=>`<button type="button" onclick="askPulse(${n})" aria-label="${n} out of 5">${n}</button>`).join('')}</div>
      <div class="ask-ends"><span>Not useful</span><span>Very useful</span></div>
      <button type="button" class="ask-skip" onclick="askPulse(0)">Not now</button></div>`; return;
  }
  el.innerHTML='';
}
function askHeard(k){
  const A=askS(); A.heard=k;
  try{ QA.log('heard',{how:k}); }catch(e){}
  try{ save(); }catch(e){}
  const el=document.getElementById('ask-card');
  if(el && k!=='skip'){ el.innerHTML='<div class="mc-card"><div class="mc-q" style="margin:0">Thanks, that helps a lot.</div></div>'; setTimeout(()=>askRender(),1800); } else askRender();
}
function askPulse(n){
  const A=askS(); A.pulseAt=Date.now();
  try{ QA.log('pulse',{s:n}); }catch(e){}
  try{ save(); }catch(e){}
  const el=document.getElementById('ask-card'); if(!el) return;
  if(!n){ askRender(); return; }
  el.innerHTML=`<div class="mc-card"><div class="mc-q">${n>=4?'Glad it helps! What would make it a 5?':'Thanks for being straight. What would make it more useful?'}</div>
    <p class="mc-p">Optional. Please leave out personal details like account numbers.</p>
    <textarea id="ask-msg" class="ask-ta" maxlength="1000" aria-label="What would make it more useful"></textarea>
    <div class="mc-acts"><button type="button" class="mc-go" onclick="askSend('app',${n},'ask-msg','ask-card')">Send</button><button type="button" class="mc-x" onclick="askRender()">Done</button></div></div>`;
}
async function askSend(kind, score, taId, boxId){
  const ta=document.getElementById(taId), msg=((ta&&ta.value)||'').trim().slice(0,1000);
  if(msg){ try{ const {error}=await sb.from('site_feedback').insert({vid:(QA&&QA.vid)||null, page:'app', kind, score:score||null, msg}); if(error) throw error; }
    catch(e){ console.warn('feedback',e); showToast('That did not send. Try again in a moment.'); return; } }
  try{ QA.log('feedback',{kind, len:msg.length}); }catch(e){}
  const box=document.getElementById(boxId);
  if(boxId==='mc-ov'){ mcClose(); showToast(msg?'Sent. Thank you!':'Closed.'); return; }
  if(box) box.innerHTML='<div class="mc-card"><div class="mc-q" style="margin:0">Thank you. Every message gets read.</div></div>';
  setTimeout(()=>askRender(),2200);
}
function askFeedback(){
  document.getElementById('mc-ov')?.remove();
  const ov=document.createElement('div'); ov.id='mc-ov'; ov.className='imp-ov';
  ov.innerHTML=`<div class="imp-box" role="dialog" aria-modal="true" aria-labelledby="fb-t"><div class="imp-head"><h3 id="fb-t">Send feedback</h3>
    <p>A bug, an idea, something confusing, anything. Lucas reads every one. Please leave out personal details like account numbers.</p></div>
    <div class="mc-body"><textarea id="fb-msg" class="ask-ta" maxlength="1000" aria-label="Your feedback"></textarea></div>
    <div class="imp-foot"><button type="button" class="x" onclick="mcClose()">Cancel</button><button type="button" class="go" onclick="askSend('general',null,'fb-msg','mc-ov')">Send</button></div></div>`;
  ov.addEventListener('click',e=>{ if(e.target===ov) mcClose(); });
  document.body.appendChild(ov); setTimeout(()=>document.getElementById('fb-msg')?.focus(),50);
}

function swSetup(){
  const v=parseFloat(String((document.getElementById('sw-pay')||{}).value||'').replace(/[, $]/g,''))||0, err=document.getElementById('sw-err');
  if(!(v>0) || v>1000000){ if(err) err.textContent='Type roughly what you take home each month, for example 3,200.'; return; }
  try{ obFillJars(v); recordActivity(); }catch(e){ console.warn(e); }
  try{ QA.log('sw_setup',{}); }catch(e){}
  try{ save(); }catch(e){} renderAll();
}

// ══════════════════════════════════════════
// DAILY QUEST AND CHEST: one small task a day, checked against what you really did.
// Finishing it opens a chest with XP and a collectible charm. Charms are just for fun: no money involved.
// ══════════════════════════════════════════
const DQ_CHARMS=[
  {id:'coin',  e:'🪙', n:'Copper Coin',     r:'common'}, {id:'piggy', e:'🐷', n:'Piggy Bank',  r:'common'},
  {id:'maple', e:'🍁', n:'Maple Leaf',      r:'common'}, {id:'acorn', e:'🌰', n:'Acorn',       r:'common'},
  {id:'boat',  e:'⛵', n:'Paper Boat',      r:'common'}, {id:'jar',   e:'🫙', n:'Glass Jar',   r:'common'},
  {id:'clover',e:'🍀', n:'Lucky Clover',    r:'rare'},   {id:'compass',e:'🧭',n:'Compass',     r:'rare'},
  {id:'rainbow',e:'🌈',n:'Rainbow',         r:'rare'},   {id:'beaver',e:'🦫', n:'Busy Beaver', r:'rare'},
  {id:'bull',  e:'🐂', n:'Golden Bull',     r:'epic'},   {id:'gem',   e:'💎', n:'Diamond Jar', r:'epic'},
  {id:'snow',  e:'❄️', n:'Snowflake',       r:'event', how:'Log 15 days in December'},
  {id:'aurora',e:'🌌', n:'Northern Lights', r:'event', how:'Log 25 days in December'}
];
function dqState(){ if(!state.daily||typeof state.daily!=='object') state.daily={seen:{},od:'',cs:0,charms:{},ev:{},log:[]}; const D=state.daily; D.seen=D.seen||{}; D.charms=D.charms||{}; D.ev=D.ev||{}; D.log=D.log||[]; return D; }
function dqSeen(page){ const D=dqState(); D.seen[page]=todayStr(); }
function dqRand(salt){ return (bgSeed(todayStr()+'|'+((currentUser&&currentUser.id)||'demo')+'|'+salt)%100000)/100000; }
function dqHasDebt(){ return (state.debts||[]).some(d=>(+d.balance||0)>0.01); }
function dqPaidToday(){ const t=todayStr(); return (state.debts||[]).some(d=>(d.transactions||[]).some(x=>x&&x.type==='payment'&&x.date===t)); }
// A quest is only offered when it can be done: no payment quest once this month's payments are all logged, no grove visit when Investments is locked
function dqMonthPaid(){ try{ const P=dtMonthPlan(); if(!P) return false; const act=P.rows.filter(r=>r.pay>0); return act.length>0 && act.every(r=>r.done); }catch(e){ return false; } }
function dqCanInvest(){ try{ return canAccessPremium(); }catch(e){ return true; } }
function dqPool(){
  const t=todayStr(), D=dqState(), P=[
    {id:'log', w:3, name:'Log today', desc:'Log something you spent today, or mark it a no-spend day.', go:'log', done:()=>loggedToday()},
    {id:'jars', w:1, name:'Check your jars', desc:'Open the budget and see how full your coin jars are.', go:'monthly', done:()=>D.seen.monthly===t},
  ];
  if(dqHasDebt()){ P.push({id:'storm', w:1, name:'Check the storm', desc:'Open your debt storm and see your debt-free month.', go:'debt', done:()=>D.seen.debt===t});
                   if(!dqMonthPaid()) P.push({id:'pay', w:1, name:'Strike the storm', desc:'Log a payment on any debt today. Even a small one counts.', go:'debt', done:()=>dqPaidToday()}); }
  if((state.accounts||[]).length && dqCanInvest()) P.push({id:'grove', w:1, name:'Water the grove', desc:'Visit your money grove and see how your trees are doing.', go:'investments', done:()=>D.seen.investments===t});
  if(!loggedToday()) P.push({id:'quiet', w:1, name:'A quiet day', desc:'Try to spend nothing today, then mark it a no-spend day.', go:'quiet', done:()=>(typeof bdNsDays==='function'?bdNsDays(t.slice(0,7)):(state.noSpendDays||[])).includes(t)});
  return P;
}
function dqToday(){
  const D=dqState(), t=todayStr();
  if(D.qd===t && D.q){ const q=dqPool().find(x=>x.id===D.q); if(q) return q; }
  const P=dqPool(), tot=P.reduce((s,x)=>s+x.w,0); let r=dqRand('quest')*tot, pick=P[0];
  for(const x of P){ if((r-=x.w)<0){ pick=x; break; } }
  D.qd=t; D.q=pick.id; return pick;
}
function dqGo(where){
  try{ QA.log('dq_go',{q:where}); }catch(e){}
  dqGoTo(where);
}
// The move itself, without the quest event: the dashboard's Spent button uses it too
function dqGoTo(where){
  if(where==='log'||where==='quiet'){ showPage('monthly'); setTimeout(()=>{ const el=where==='quiet'?(document.querySelector('#page-monthly .streak-nospend')||document.getElementById('ql-in')):document.getElementById('ql-in'); try{ el.scrollIntoView({behavior:'smooth',block:'center'}); if(where==='log') el.focus({preventScroll:true}); }catch(e){} },350); return; }
  showPage(where); window.scrollTo({top:0,behavior:'smooth'});
}
// chest streak: days in a row a chest was opened
function dqStreakNow(){ const D=dqState(); if(!D.od) return 0; const gap=dayDiff(D.od,todayStr()); return gap<=1?D.cs||0:0; }
function dqRoll(){
  const D=dqState(), day=(dqStreakNow()+(D.od===todayStr()?0:1));
  const r=dqRand('rarity'); let rar=r<0.06?'epic':r<0.32?'rare':'common';
  if(day%7===0) rar='epic'; else if(day%3===0 && rar==='common') rar='rare';
  const pool=DQ_CHARMS.filter(c=>c.r===rar), owned=pool.filter(c=>!D.charms[c.id]);
  const from=(owned.length && dqRand('new')<0.7)?owned:pool;
  const c=from[Math.floor(dqRand('charm')*from.length)%from.length];
  let xp=25+Math.round(dqRand('xp')*30); if(day%7===0) xp*=2;
  return {c, xp, day, rar};
}
function dqGrant(c){ const D=dqState(); D.charms[c.id]=(D.charms[c.id]||0)+1; }
function dqAddXp(n){ if(state.bgame) state.bgame.xp=(state.bgame.xp||0)+n; else state.dqXpPending=(state.dqXpPending||0)+n; }
function dqOpen(){
  const D=dqState(), t=todayStr(), q=dqToday(); if(D.od===t || !q.done()) return;
  const R=dqRoll(); D.cs=R.day; D.od=t; dqGrant(R.c); dqAddXp(R.xp); D.log=[{d:t,c:R.c.id,xp:R.xp}].concat(D.log).slice(0,30);
  try{ save(); }catch(e){}
  try{ QA.log('dq_open',{q:q.id, rar:R.rar, day:R.day}); }catch(e){}
  dqReveal(R); dqRender();
}
function dqModal(){ let el=document.getElementById('dq-ov'); if(el) return el;
  el=document.createElement('div'); el.id='dq-ov'; el.className='dq-ov'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true');
  el.innerHTML='<div class="dq-sheet" id="dq-sheet"></div>'; el.addEventListener('click',e=>{ if(e.target===el) dqClose(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && el.classList.contains('open')) dqClose(); });
  document.body.appendChild(el); return el; }
function dqClose(){ document.getElementById('dq-ov')?.classList.remove('open'); }
function dqReveal(R){
  const el=dqModal(), sh=document.getElementById('dq-sheet');
  const lab={common:'Common',rare:'Rare',epic:'Epic',event:'Event'}[R.c.r];
  sh.innerHTML=`<div class="dq-chest" aria-hidden="true">🎁</div>
    <div class="dq-reveal"><div class="dq-big dq-${R.c.r}">${R.c.e}</div><div class="dq-rar dq-${R.c.r}">${lab} charm</div><div class="dq-name">${R.c.n}</div>
    <p class="dq-p">Plus <b>+${R.xp} XP</b> for your budget game${R.ev?'. You earned it by logging on '+(R.c.id==='aurora'?25:15)+' days in December':R.day%7===0?'. A full week of daily rewards doubles it':''}.</p>
    ${R.ev?'':`<p class="dq-p dq-dim">${dqStreakText(R.day)}</p>`}
    <div class="dq-acts"><button type="button" class="dq-btn primary" onclick="dqClose()">Nice</button><button type="button" class="dq-btn" onclick="dqBook()">See my charms</button></div></div>`;
  sh.className='dq-sheet opening'; el.classList.add('open');
  const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(()=>{ sh.className='dq-sheet opened'; },still?0:900);
}
function dqStreakText(day){ const to7=7-(day%7||7); return day%7===0?'A full week of daily rewards. Your next epic charm comes in 7 days.':(to7?`${to7} more day${to7===1?'':'s'} in a row for a guaranteed epic charm.`:''); }
function dqBook(){
  const el=dqModal(), sh=document.getElementById('dq-sheet'), D=dqState(), got=DQ_CHARMS.filter(c=>D.charms[c.id]).length;
  try{ QA.log('dq_book',{got}); }catch(e){}
  sh.className='dq-sheet opened';
  sh.innerHTML=`<div class="dq-bookh"><div><b>Your charms</b><small>${got} of ${DQ_CHARMS.length} found. Finish today's quest to open a daily reward.</small></div><button type="button" class="dq-x" onclick="dqClose()" aria-label="Close">×</button></div>
    <div class="dq-grid">${DQ_CHARMS.map(c=>{ const n=D.charms[c.id]||0; return `<div class="dq-slot ${n?'got dq-'+c.r:''}" title="${n?c.n:'Not found yet'}"><span class="dq-e">${n?c.e:'?'}</span><b>${n?c.n:c.r==='event'?'Event':'???'}</b><small>${n?(n>1?'x'+n:{common:'Common',rare:'Rare',epic:'Epic',event:'Event'}[c.r]):c.how||{common:'Common',rare:'Rare',epic:'Epic'}[c.r]}</small></div>`; }).join('')}</div>`;
  el.classList.add('open');
}
// December event: light a square for each day you log
function dqSnow(){
  const now=new Date(), y=now.getFullYear(), m=now.getMonth();
  const live=m===11, soon=m===10&&now.getDate()>=20; if(!live&&!soon) return null;
  const pre=`${y}-12-`, days=new Set();
  (state.expenses||[]).forEach(e=>{ if(e&&e.d&&String(e.d).startsWith(pre)) days.add(e.d); });
  (typeof bdNsDays==='function'?bdNsDays(`${y}-12`):(state.noSpendDays||[])).forEach(d=>{ if(String(d).startsWith(pre)) days.add(d); }); // only no-spend days that really had no spending
  // someone who joined part way through December only sees a goal they can still reach
  let max=31; try{ const c=typeof currentUser!=='undefined' && currentUser && !currentUser.isDemo ? Date.parse(currentUser.createdAt) : 0; if(c>0){ const cd=new Date(c); if(cd.getFullYear()===y && cd.getMonth()===11) max=31-cd.getDate()+1; } }catch(e){}
  if(live && max<15) return null;
  return {live, n:days.size, days, y, today:live?now.getDate():0, top:max>=25?25:15};
}
function dqSnowAwards(S){
  if(!S||!S.live) return; const D=dqState();
  // earned quietly: the card shows a small "new charm" button, and the reveal opens only when tapped
  [[15,'s15','snow'],[25,'s25','aurora']].forEach(([need,k,id])=>{ if(S.n>=need && !D.ev[k+S.y] && !window._lpSandbox){ D.ev[k+S.y]=1; const c=DQ_CHARMS.find(x=>x.id===id); dqGrant(c); dqAddXp(100); D.unseen=(D.unseen||[]).filter(x=>x!==id).concat(id); try{ save(); QA.log('snow_award',{c:id}); }catch(e){} } });
}
function dqCharmOpen(){
  const D=dqState(), id=(D.unseen||[])[0], c=id&&DQ_CHARMS.find(x=>x.id===id); if(!c){ dqBook(); return; }
  D.unseen=(D.unseen||[]).slice(1); try{ save(); }catch(e){}
  try{ QA.log('bd_charm_open',{c:id}); }catch(e){}
  dqReveal({c, xp:100, day:dqStreakNow()||1, rar:'event', ev:true}); dqRender();
}
function dqRender(fresh){
  const el=document.getElementById('dq-card'); if(!el) return;
  if(fresh===true || (fresh===undefined && typeof dbFresh==='function' && dbFresh())){ el.innerHTML=''; return; }
  const D=dqState(), q=dqToday(), t=todayStr(), opened=D.od===t, done=q.done(), cs=dqStreakNow(), got=DQ_CHARMS.filter(c=>D.charms[c.id]).length;
  if(done && !D['done'+t]){ D['done'+t]=1; try{ QA.log('dq_done',{q:q.id}); }catch(e){} }
  Object.keys(D).forEach(k=>{ if(/^done\d{4}-/.test(k) && k!=='done'+t) delete D[k]; });
  const dots=Array.from({length:7},(_,i)=>{ const day=(cs%7===0&&cs&&opened?7:cs%7); return `<i class="${i<day?'on':''}${i===6?' ep':''}"></i>`; }).join('');
  let body;
  if(opened){ const last=D.log[0], c=last&&DQ_CHARMS.find(x=>x.id===last.c);
    body=`<div class="dq-row"><span class="dq-ic done">✓</span><div class="dq-txt"><b>Today's reward is open</b><small>${c?`You found ${c.e} ${c.n} and +${last.xp} XP. `:''}A new quest is waiting tomorrow.</small></div></div>`; }
  else if(done) body=`<div class="dq-row"><span class="dq-ic done">✓</span><div class="dq-txt"><b>${q.name}: done</b><small>${q.desc}</small></div></div><button type="button" class="dq-open" onclick="dqOpen()"><span aria-hidden="true">🎁</span> Open today's reward</button>`;
  else body=`<div class="dq-row"><span class="dq-ic">!</span><div class="dq-txt"><b>${q.name}</b><small>${q.desc}</small></div><button type="button" class="dq-go" onclick="dqGo('${q.go}')">Go</button></div>`;
  const S=dqSnow(); let snow='';
  if(S && document.querySelector('.streak-mount')){ if(S.live) dqSnowAwards(S); }
  else if(S){ if(S.live){ dqSnowAwards(S); const dim=31; snow=`<details class="dq-snow"><summary class="dq-snowh"><b>❄️ December Snow Streak</b><span>${S.n}/${S.top} days</span></summary>
      <div class="dq-cal">${Array.from({length:dim},(_,i)=>{ const d=`${S.y}-12-${String(i+1).padStart(2,'0')}`; return `<i class="${S.days.has(d)?'lit':''}${i+1===S.today?' now':''}${i+1===15||(i+1===25&&S.top===25)?' goal':''}" title="December ${i+1}"></i>`; }).join('')}</div>
      <small>Check in on any 15 days for the ${'❄️'} Snowflake charm${S.top===25?`, 25 for ${'🌌'} Northern Lights`:''}. ${S.n>=25&&S.top===25?'You got both!':S.n>=15?(S.top===25?'Snowflake earned. Keep going.':'Snowflake earned.'):''}</small></details>`; }
    else snow=`<div class="dq-snow soon"><b>❄️ December Snow Streak starts December 1</b><small>Log 15 days in December for a rare Snowflake charm, 25 for Northern Lights.</small></div>`; }
  const un=(D.unseen||[]).map(id=>DQ_CHARMS.find(x=>x.id===id)).filter(Boolean)[0];
  const newc=un?`<button type="button" class="dq-new" onclick="dqCharmOpen()"><span aria-hidden="true">${un.e}</span> New charm: ${un.n}. Tap to see it</button>`:'';
  const book=(typeof qsFirstWeek==='function'&&qsFirstWeek())?'':`<button type="button" class="dq-bookbtn" onclick="dqBook()">Charms ${got}/${DQ_CHARMS.length}</button>`;   // the charms book waits until after the first week
  el.innerHTML=`<div class="dq-card">${newc}<div class="dq-head"><span>Today's quest</span><span class="dq-right">${book}</span></div>${body}${snow}</div>`;
}

// ══════════════════════════════════════════
// MONEY WRAPPED: a year in review you tap through, and a share card with no dollar amounts
// ══════════════════════════════════════════
const _wr={i:0, slides:[], timer:null, data:null, from:''};
function wrYear(){ const d=new Date(); return d.getMonth()>=10 ? d.getFullYear() : d.getFullYear()-1; }
// Shown from November 15 to January 31
function wrSeason(){ const d=new Date(), m=d.getMonth(); return (m===10 && d.getDate()>=15) || m===11 || m===0; }
function wrData(){
  const Y=String(wrYear()), debts=state.debts||[];
  const orig=debts.reduce((s,d)=>s+Math.max(+d.origBalance||0,+d.balance||0),0), bal=debts.reduce((s,d)=>s+(+d.balance||0),0);
  const pct=orig>0?Math.max(0,Math.min(100,Math.round((1-bal/orig)*100))):null;
  const cleared=debts.filter(d=>(+d.origBalance||0)>0 && (+d.balance||0)<=0.01).length;
  let payments=0; debts.forEach(d=>(d.transactions||[]).forEach(t=>{ if(t && t.type==='payment' && String(t.date||'').startsWith(Y)) payments++; }));
  let freeM=null; try{ if(bal>0.01){ const P=pitSim(dtPlanExtra()); if(P && P.canFinish) freeM=P.months; } }catch(e){}
  const streak=Math.max(+state.longestStreak||0, (typeof currentStreak==='function'?currentStreak():0)||0);
  let level=null, badges=0, golds=0; const totalBadges=(typeof BG_ACH!=='undefined'?BG_ACH.length:0);
  try{ const g=(typeof _bg!=='undefined'&&_bg.game)||state.bgame;
    if(g){ level=bgLevel(g.xp||0); badges=Object.keys(g.ach||{}).length; golds=(g.trophies||[]).filter(t=>t.tier==='gold').length; }
    if(bgIsDemo()){ const S=bgMonthStats(); level=bgLevel(2400); const a=bgAchCheck(S,level); badges=Object.keys(a).filter(k=>a[k]).length; golds=Math.max(golds,2); }
  }catch(e){}
  let trees=0, groveMonths=0; try{ const T=groveTotals(); trees=GROVE_PLOTS.filter(p=>T[p.id]&&T[p.id].has).length; if(state.grove && trees) groveMonths=groveStreak()||0; }catch(e){}
  const jars=(state.budgets||[]).filter(b=>b.goal>0).length;
  return {Y, pct, cleared, payments, freeM, hasDebt:orig>0, streak, level, badges, totalBadges, golds, trees, groveMonths, jars};
}
const WR_TYPES={
  storm:{name:'The Storm Chaser', line:'You went straight at your debt, and the clouds are breaking.'},
  steady:{name:'The Steady One', line:'You showed up day after day. That is the whole secret.'},
  grove:{name:'The Grove Grower', line:'You planted early and kept watering. Future you says thanks.'},
  jars:{name:'The Jar Keeper', line:'You gave your money a plan and kept your jars in line.'},
  fresh:{name:'The Fresh Start', line:'You started. Most people never do. Next year is yours.'}
};
function wrType(D){
  const sc={storm:(D.pct||0)/40+(D.payments>=3?0.3:0)+D.cleared*0.4, steady:D.streak/21, grove:D.trees/3+(D.groveMonths>=3?0.3:0), jars:D.badges/7+D.jars/12};
  const best=Object.entries(sc).sort((a,b)=>b[1]-a[1])[0];
  return best && best[1]>=0.35 ? best[0] : 'fresh';
}
function wrSlides(D){
  const t=WR_TYPES[wrType(D)], S=[];
  S.push({k:'intro', h:`<div class="wr-kicker">Your year in money</div><div class="wr-big wr-year">${D.Y}</div><p class="wr-p">A look back at your year. Tap to go on.</p>`});
  if(D.hasDebt){
    const free=D.freeM!=null?`On track to be debt-free by <b>${monthsToDateLabel(D.freeM)}</b>.`:(D.pct>=100?'Every debt is gone.':'');
    S.push({k:'debt', h:`<div class="wr-kicker">The debt storm</div><div class="wr-big"><span data-count="${D.pct||0}">0</span>%</div><div class="wr-mid">of your debt paid off</div><p class="wr-p">${D.payments?`${D.payments} payment${D.payments===1?'':'s'} logged in ${D.Y}. `:''}${D.cleared?`${D.cleared} debt${D.cleared===1?'':'s'} cleared for good. `:''}${free}</p>`});
  }
  if(D.streak<2 && D.level){
    S.push({k:'habit', h:`<div class="wr-kicker">Showing up</div><div class="wr-big"><span data-count="${D.badges}">0</span></div><div class="wr-mid">badge${D.badges===1?'':'s'} earned</div><p class="wr-p">Budget game level <b>${D.level}</b>. Log a few days in a row next year to start a streak.</p>`});
  } else if(D.streak>=2){
    S.push({k:'habit', h:`<div class="wr-kicker">Showing up</div><div class="wr-big"><span data-count="${D.streak}">0</span></div><div class="wr-mid">day best streak</div><p class="wr-p">${D.level?`Budget game level <b>${D.level}</b>. `:''}${D.totalBadges?`<b>${D.badges}</b> of ${D.totalBadges} badges earned.`:''}${D.golds?` ${D.golds} gold month${D.golds===1?'':'s'}.`:''}</p>`});
  }
  if(D.trees>0){
    S.push({k:'grove', h:`<div class="wr-kicker">Your money grove</div><div class="wr-big"><span data-count="${D.trees}">0</span></div><div class="wr-mid">tree${D.trees===1?'':'s'} growing</div><p class="wr-p">${D.groveMonths>1?`${D.groveMonths} months in a row of adding money.`:'Every dollar you add makes it grow.'}</p>`});
  }
  S.push({k:'type', h:`<div class="wr-kicker">Your money type</div><div class="wr-type">${t.name}</div><p class="wr-p">${t.line}</p>`});
  const cu=chalUrl();
  S.push({k:'share', h:`<div class="wr-kicker">Share your year</div><div class="wr-mid">The card shows percents, streaks and levels. Never dollar amounts.</div>
    <div class="wr-acts"><button type="button" class="wr-btn primary" onclick="event.stopPropagation();wrShare()">Share my ${D.Y}</button>
    ${cu?`<button type="button" class="wr-btn" onclick="event.stopPropagation();chalCopy(this)">Challenge a friend to beat my date</button>`:''}
    <button type="button" class="wr-btn ghost" onclick="event.stopPropagation();wrClose()">Back to my money</button></div>`});
  return S;
}
function wrEnsure(){
  if(document.getElementById('wr-ov')) return;
  const el=document.createElement('div'); el.id='wr-ov'; el.className='wr-ov'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','Your year in money');
  el.innerHTML=`<div class="wr-card" id="wr-card"><div class="wr-bars" id="wr-bars"></div>
    <button type="button" class="wr-x" onclick="event.stopPropagation();wrClose()" aria-label="Close">×</button>
    <div class="wr-body" id="wr-body" aria-live="polite"></div>
    <div class="wr-nav"><button type="button" class="wr-prev" onclick="event.stopPropagation();wrGo(-1)" aria-label="Back"></button><button type="button" class="wr-next" onclick="event.stopPropagation();wrGo(1)" aria-label="Next"></button></div></div>`;
  el.addEventListener('click',e=>{ if(e.target===el) wrClose(); });
  document.addEventListener('keydown',e=>{ if(!el.classList.contains('open')) return; if(e.key==='Escape') wrClose(); if(e.key==='ArrowRight') wrGo(1); if(e.key==='ArrowLeft') wrGo(-1); });
  document.body.appendChild(el);
}
function wrOpen(from){
  wrEnsure(); _wr.data=wrData(); _wr.slides=wrSlides(_wr.data); _wr.i=0; _wr.from=from||'';
  document.getElementById('wr-bars').innerHTML=_wr.slides.map(()=>'<i><b></b></i>').join('');
  document.getElementById('wr-ov').classList.add('open'); document.body.classList.add('wr-lock');
  try{ QA.log('wrapped_open',{from:_wr.from, demo:!!(currentUser&&currentUser.isDemo), type:wrType(_wr.data)}); }catch(e){}
  wrShow();
}
function wrShow(){
  const sl=_wr.slides[_wr.i], body=document.getElementById('wr-body'), card=document.getElementById('wr-card'); if(!sl) return;
  card.dataset.k=sl.k; body.innerHTML=sl.h; body.classList.remove('in'); void body.offsetWidth; body.classList.add('in');
  document.querySelectorAll('#wr-bars i').forEach((b,j)=>{ b.className=j<_wr.i?'done':j===_wr.i?'on':''; });
  const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  body.querySelectorAll('[data-count]').forEach(el=>{ const to=+el.dataset.count||0; if(still||to<2){ el.textContent=to; return; } const t0=performance.now(), dur=900;
    const step=n=>{ const f=Math.min(1,(n-t0)/dur), e=1-Math.pow(1-f,3); el.textContent=Math.round(to*e); if(f<1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
  clearTimeout(_wr.timer); if(!still && sl.k!=='share') _wr.timer=setTimeout(()=>wrGo(1),6500);
  if(sl.k==='share'){ try{ QA.log('wrapped_end',{type:wrType(_wr.data)}); }catch(e){} }
}
function wrGo(d){ const n=_wr.i+d; if(n<0) return; if(n>=_wr.slides.length) return; _wr.i=n; wrShow(); }
function wrClose(){ clearTimeout(_wr.timer); document.getElementById('wr-ov')?.classList.remove('open'); document.body.classList.remove('wr-lock'); }
function wrCaption(){ const D=_wr.data||wrData(), t=WR_TYPES[wrType(D)], bits=[];
  if(D.hasDebt && D.pct) bits.push(`${D.pct}% of my debt paid off`); if(D.streak>1) bits.push(`${/^(8|11|18)$|^8\d$/.test(String(D.streak))?'an':'a'} ${D.streak}-day streak`); if(D.trees) bits.push(`${D.trees} tree${D.trees===1?'':'s'} in my money grove`);
  return `My ${D.Y} in money: I'm ${t.name}${bits.length?`. ${bits.join(', ')}`:''}. Get your Money Wrapped at qualisight.ca/wrapped`; }
async function wrShareImage(){
  try{ await document.fonts.ready; }catch(e){}
  const D=_wr.data||wrData(), t=WR_TYPES[wrType(D)], W=1080, H=1350, pad=72;
  const cv=document.createElement('canvas'); cv.width=W; cv.height=H; const x=cv.getContext('2d');
  const disp="'Bricolage Grotesque', Geist, sans-serif", body="Geist, Inter, sans-serif";
  const g=x.createLinearGradient(0,0,W,H); g.addColorStop(0,'#0b0f17'); g.addColorStop(1,'#0f2a1b'); x.fillStyle=g; x.fillRect(0,0,W,H);
  [[W*0.85,170,330,'rgba(74,222,128,0.16)'],[110,H-260,280,'rgba(250,204,21,0.10)']].forEach(([cx,cy,r,c])=>{ const rg=x.createRadialGradient(cx,cy,0,cx,cy,r); rg.addColorStop(0,c); rg.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=rg; x.fillRect(0,0,W,H); });
  x.fillStyle='#4ade80'; dsRR(x,pad,pad,54,54,14); x.fill(); x.fillStyle='#06140b'; x.font=`800 34px ${disp}`; x.textAlign='center'; x.textBaseline='middle'; x.fillText('Q',pad+27,pad+29);
  x.textAlign='left'; x.fillStyle='#e8edf8'; x.font=`700 30px ${disp}`; x.fillText('Qualisight',pad+72,pad+28); x.textBaseline='alphabetic';
  x.fillStyle='#9aa4b8'; x.font=`600 38px ${body}`; x.fillText(`My ${D.Y} in money`,pad,250);
  x.fillStyle='#4ade80'; let fs=104; x.font=`800 ${fs}px ${disp}`; while(x.measureText(t.name).width>W-pad*2 && fs>60){ fs-=4; x.font=`800 ${fs}px ${disp}`; } x.fillText(t.name,pad-4,360);
  x.fillStyle='#c4ccdb'; x.font=`500 34px ${body}`; wrWrap(x,t.line,pad,420,W-pad*2,46);
  const rows=[]; if(D.hasDebt) rows.push([`${D.pct||0}%`,'of my debt paid off']); if(D.streak>=2) rows.push([`${D.streak}`,`day best streak`]);
  if(D.level) rows.push([`Lv ${D.level}`,`budget game, ${D.badges} badge${D.badges===1?'':'s'}`]); if(D.trees) rows.push([`${D.trees}`,`tree${D.trees===1?'':'s'} in my money grove`]);
  if(D.freeM!=null && rows.length<4) rows.push(['Calm',`by ${monthsToDateLabel(D.freeM)}`]);
  let y=560; rows.slice(0,4).forEach(([a,b])=>{ x.fillStyle='rgba(255,255,255,0.05)'; dsRR(x,pad,y,W-pad*2,150,26); x.fill(); x.strokeStyle='rgba(255,255,255,0.09)'; x.lineWidth=2; x.stroke();
    x.fillStyle='#ffffff'; x.font=`800 76px ${disp}`; x.fillText(a,pad+36,y+102); const aw=x.measureText(a).width; x.fillStyle='#aab4c6'; x.font=`500 34px ${body}`; x.fillText(b,pad+36+aw+28,y+96); y+=172; });
  x.fillStyle='#ffffff'; x.font=`800 38px ${disp}`; x.fillText('Get yours at qualisight.ca/wrapped',pad,H-70);
  return cv;
}
function wrWrap(x,txt,X,Y,maxW,lh){ const words=txt.split(' '); let line='', y=Y; words.forEach(w=>{ const t=line?line+' '+w:w; if(x.measureText(t).width>maxW && line){ x.fillText(line,X,y); line=w; y+=lh; } else line=t; }); if(line) x.fillText(line,X,y); }
async function wrShare(){
  groveShareEnsureModal(); clearTimeout(_wr.timer);
  const ov=document.getElementById('gs-overlay'), img=document.getElementById('gs-img');
  _grove.shareVariant='wrapped';
  document.getElementById('gs-title').textContent=`Share your ${(_wr.data||wrData()).Y}`;
  document.getElementById('gs-sub').textContent='Percents, streaks and levels only. No dollar amounts or debt names.';
  document.getElementById('gs-cap').textContent=wrCaption(); chalButton(true);
  document.getElementById('gs-loading').textContent='Wrapping your year…'; img.removeAttribute('src'); img.alt='Your year in money share image'; document.getElementById('gs-loading').hidden=false;
  ov.classList.add('open');
  const cv=await wrShareImage(); _grove.shareBlob=await new Promise(r=>cv.toBlob(r,'image/png'));
  if(_grove.shareUrl) URL.revokeObjectURL(_grove.shareUrl); _grove.shareUrl=URL.createObjectURL(_grove.shareBlob); img.src=_grove.shareUrl;
  document.getElementById('gs-loading').hidden=true;
  const file=new File([_grove.shareBlob],shareFileName(),{type:'image/png'}); document.getElementById('gs-share').hidden=!(navigator.canShare&&navigator.canShare({files:[file]}));
  try{ QA.log('wrapped_share',{type:wrType(_wr.data||wrData())}); }catch(e){}
}
function shareFileName(){ const v=_grove.shareVariant; return v==='mecha'?'mecha-bull.png':v==='pit'?'my-debt-storm.png':v==='wrapped'?`my-${wrYear()}-in-money.png`:'my-money-grove.png'; }
function wrEntryRender(fresh){
  const el=document.getElementById('wr-entry'); if(!el) return;
  if(fresh || !wrSeason()){ el.innerHTML=''; return; }
  const Y=wrYear();
  el.innerHTML=`<button type="button" class="wr-entry" onclick="wrOpen('dashboard')"><span class="wr-entry-y">${Y}</span><span class="wr-entry-t"><b>Your ${Y} in money is ready</b><small>Tap through your year and find your money type. Share cards never show dollar amounts.</small></span><span class="wr-entry-go" aria-hidden="true">▶</span></button>`;
  try{ if(!_wr.auto && new URLSearchParams(location.search).get('wrapped')==='1'){ _wr.auto=true; setTimeout(()=>wrOpen('link'),500); } }catch(e){}
}

// ══════════════════════════════════════════
// BEAT MY DATE: a link that challenges a friend to beat your debt-free month
// ══════════════════════════════════════════
function chalUrl(){
  try{ const bal=(state.debts||[]).reduce((s,d)=>s+(+d.balance||0),0); if(bal<=0.01) return null; const P=pitSim(dtPlanExtra()); if(!P||!P.canFinish||!(P.months>0)) return null;
    const d=dtPlanDate(P.months); return `https://qualisight.ca/?beat=${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`; }catch(e){ return null; }
}
function chalButton(on){ const b=document.getElementById('gs-chal'); if(b) b.hidden=!(on && chalUrl()); }
async function chalCopy(btn, url, label){
  url=url||chalUrl(); if(!url) return; const m=url.match(/beat=(\d{4})-(\d{2})/);
  label=label||(m?new Date(+m[1],+m[2]-1,1).toLocaleDateString('en-CA',{month:'long',year:'numeric'}):'');
  const txt=`I'll be debt-free by ${label}. Can you beat my date? Try yours free, no sign-up: ${url}`;
  try{ QA.log('challenge_send',{from:_grove.shareVariant||'', back:!!btn&&btn.dataset.back==='1'}); }catch(e){}
  try{ if(navigator.share && /Mobi|Android|iPhone/i.test(navigator.userAgent)){ await navigator.share({text:txt}); return; } }catch(e){ return; }
  try{ await navigator.clipboard.writeText(txt); if(btn){ const o=btn.textContent; btn.textContent='Link copied'; setTimeout(()=>{ btn.textContent=o; },1800); } else showToast('Challenge link copied. Send it to a friend.'); }catch(e){ showToast('Copy this: '+escHtml(url)); }
}
// Landing: someone opened a friend's link
function lpChallengeInit(){
  let b=null; try{ b=new URLSearchParams(location.search).get('beat'); }catch(e){} if(!b || !/^\d{4}-\d{2}$/.test(b)) return;
  const [y,m]=b.split('-').map(Number), now=new Date(), months=(y-now.getFullYear())*12+(m-1-now.getMonth());
  if(!(m>=1&&m<=12) || months<1 || months>600) return;
  const label=new Date(y,m-1,1).toLocaleDateString('en-CA',{month:'long',year:'numeric'});
  window._qsBeat={months, label};
  const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.getElementById('lp-hero-primary');
  if(h) h.innerHTML=`Your friend will be debt-free by <span class="grad">${escHtml(label)}.</span> Can you beat it?`;
  if(sub) sub.textContent='Type what you owe and see your own month in 10 seconds. Free, no sign-up, and nothing you type leaves your device.';
  if(btn){ btn.textContent='See my date'; btn.dataset.base='See my date'; btn.onclick=e=>{ e.preventDefault(); try{ QA.log('hero_primary_tap',{v:'beat', act:'mine'}); }catch(_){} const w=document.getElementById('lp-mine-wrap'); try{ w.scrollIntoView({behavior:'smooth',block:'center'}); }catch(_){} setTimeout(()=>{ try{ document.getElementById('lpm-owe').focus({preventScroll:true}); }catch(_){} },550); }; }
  const lead=document.querySelector('.lp-mine-lead'); if(lead) lead.textContent=`Beat ${label}. Type what you owe.`;
  try{ QA.log('challenge_land',{months}); }catch(e){}
}
function lpChalLine(out, months, debts, capped){
  const B=window._qsBeat; if(!B) return;
  if(!_lpm.chal){ _lpm.chal=true; try{ QA.log('challenge_play',{}); }catch(e){} }
  let h;
  if(capped) h=`<div class="lpm-chal">Your friend is ahead for now. Try a bigger monthly payment and watch your date move.</div>`;
  else if(months<=B.months){ const diff=B.months-months;
    if(!_lpm.won){ _lpm.won=true; try{ QA.log('challenge_win',{by:diff}); }catch(e){} }
    const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+months); const url=`https://qualisight.ca/?beat=${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
    h=`<div class="lpm-chal win"><b>${diff?`You beat your friend by ${diff} month${diff===1?'':'s'}!`:'A tie with your friend!'}</b> <button type="button" data-back="1" onclick="chalCopy(this,'${url}','${obMonthOut(months)}')">Challenge them back</button></div>`; }
  else { let need=null; for(let x=10;x<=3000;x+=10){ if(lpPath(x,debts).length-1<=B.months){ need=x; break; } }
    const gap=months-B.months, gapT=gap>=24?`about ${Math.round(gap/12)} years`:`${gap} month${gap===1?'':'s'}`;
    h=`<div class="lpm-chal">Your friend is ${gapT} ahead. ${need?`Add <b>${obMoney(need)} a month</b> and you beat them.`:'A bigger payment is the only way to catch them.'}</div>`; }
  out.insertAdjacentHTML('beforeend',h);
}
if(typeof qsDomReady==='function') qsDomReady(()=>setTimeout(lpChallengeInit,30)); else if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>setTimeout(lpChallengeInit,30)); else setTimeout(lpChallengeInit,30);

// Hero buttons: one main action. The main button always opens sign-up ('Start free', or 'Save my ... plan' once there is a plan);
// the second button is the sample: the demo, opened on the page that shows what the headline promises.
function heroSaveMode(b){ return !!b && /^(save|plan my|set my|start free|start from|track my)\b/i.test((b.textContent||'').trim()); }
function heroPrimary(b){
  const save=!!(b && b.dataset.try==='1');   // after they type in the payday box the button saves that plan
  try{ QA.log('hero_primary_tap',{v:window.QS_HV||'', act:save?'save':'signup'}); }catch(e){}
  if(save) return lpTrySave();
  lpShowSignup();
}
function lpHeroKind(){ return window.QS_HV_KIND || 'pay'; }
function heroDemoPage(){
  try{ const h=document.querySelector('.lp-hero'), src=(h&&h.dataset.plan)||'';
    if(!src && lpHeroKind()==='pay') return 'monthly';   // the payday headline: the sample opens on the budget
    if(src==='budget' || src==='pay' || src==='brk27') return 'monthly';
    if(src==='home' || src==='renew') return 'rental';
    if(src==='tfsa27' || src==='rrspdl') return 'investments'; }catch(e){}
  return 'debt';
}
function heroSecondary(){
  const pg=heroDemoPage();
  try{ QA.log('hero_secondary_tap',{v:window.QS_HV||'', act:'demo'}); QA.log('lp_demo_secondary',{page:pg}); }catch(e){}
  lpTryDemo(pg);
}
function heroScrollHint(){
  try{ QA.log('hero_scroll_hint',{v:window.QS_HV||''}); }catch(e){}
  const t=document.getElementById('lp-tour')||document.getElementById('lp-features');
  try{ t.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){}
}
// keep the second button sensible when the main one turns into a Save button
(function(){
  const p=document.getElementById('lp-hero-primary'), sc=document.getElementById('lp-hero-secondary'); if(!p||!sc||!('MutationObserver' in window)) return;
  const sync=()=>{ const t=sc.dataset.base||'Try the demo'; if(sc.textContent!==t) sc.textContent=t; };
  new MutationObserver(sync).observe(p,{childList:true,characterData:true,subtree:true}); sync();
})();
// Any "see my date" button below the fold brings the visitor back to the number box at the top
function lpToMine(where){
  try{ QA.log('cta',{where:where||'mine'}); }catch(e){}
  const lp=document.getElementById('landing-page'), box=document.getElementById('lp-mine'), inp=document.getElementById('lpm-owe');
  if(!box) return lpShowSignup();
  try{ box.scrollIntoView({behavior:'smooth', block:'center'}); }catch(e){ if(lp) lp.scrollTop=0; }
  setTimeout(()=>{ try{ inp && inp.focus({preventScroll:true}); }catch(e){} }, 550);
}
function lpMineSave(){ try{ QA.log('cta',{where:'mine_result'}); }catch(e){} lpShowSignup(); }
// ── "Your number": one debt typed into the first screen drives the storm and the sign-up ──
const _lpm={type:0, logged:false, rate:null, est:false, res:null};   // rate, est: set by the debt hook (hkWhen); res: the last result, read by it
function lpMineUpdate(){
  const el=id=>document.getElementById(id), out=el('lpm-out'); if(!out) return;
  const num=id=>Math.max(0,parseFloat(String(el(id).value).replace(/[, $]/g,''))||0);
  const owe=Math.min(num('lpm-owe'),5000000), payIn=num('lpm-pay'), T0=OB_DEBT_TYPES[_lpm.type]||OB_DEBT_TYPES[0];
  const T=(_lpm.rate!=null && isFinite(_lpm.rate)) ? [T0[0],T0[1],Math.min(60,Math.max(0,+_lpm.rate))] : T0;   // the hook's typed rate, else the debt type's typical rate
  _lpm.res=null;
  const btn=document.querySelector('.lp-hero-actions .lp-btn-primary'), range=el('lpp-range'), title=el('lpp-title');
  const apply=(debts)=>{ _lpp.debts=debts; _lpp.extra=0; _lpp.base=lpPath(0,debts); _lpp.path=_lpp.base; _lpp.m=0; _lpp.prevBals=null; _lpp.tick=0;
    if(range){ range.max=_lpp.base.length-1; range.value=0; } if(!pitReduce) _lpp.auto=true; try{ lppUpdate(); if(pitReduce) lppStart(); }catch(e){} };
  const unstash=()=>{ try{ const p=JSON.parse(localStorage.getItem('qs_calc_plan')||'null'); if(p&&p.src==='hero') localStorage.removeItem('qs_calc_plan'); }catch(e){} };
  // The debt waits in this browser for sign-up as it is typed. It never replaces a plan of several debts from the calculator (qsCalcKeep in js/core.js).
  const stash=(m,est)=>{ try{ if(!qsCarryOk() || qsCalcKeep()) return; const p={debts:[{n:T[1], b:owe, r:T[2], m}], extra:0, method:'snow', at:Date.now(), src:'hero'}; if(est) p.est=true; localStorage.setItem('qs_calc_plan', JSON.stringify(p)); }catch(e){} };
  if(!(owe>0)){ _lpm.when=''; out.innerHTML=''; out.classList.remove('has'); document.querySelector('.lp-hero')?.classList.remove('mine-on'); if(_lpp.debts){ apply(null); if(title) title.textContent='Sample plan: $25,500 owed'; } unstash(); if(btn&&btn.dataset.mine){ btn.textContent=btn.dataset.base||'Start free'; delete btn.dataset.mine; try{ if(_lpt.wrote && lpTryFirst()) lpTryBtn(true); lpPlansBtn(); }catch(e){} } return; }
  const interest=owe*T[2]/1200, pay=payIn>0?payIn:qsTypicalPay(owe,T[2],T[0]);   // the same typical payment setup uses, by debt type
  if(pay<=interest+1){ _lpm.res={low:true, interest, pay}; out.innerHTML=`At about ${T[2]}% interest, ${obMoney(owe)} grows by ${obMoney(interest)} a month. Type a payment above that and the plan can finish.`; out.classList.remove('has'); document.querySelector('.lp-hero')?.classList.remove('mine-on');
    // the payment is too low for a date, but the debt they typed is kept (with a typical payment, marked as an estimate) so sign-up can still offer it
    stash(qsTypicalPay(owe,T[2],T[0]),true);
    _lpm.when=''; if(btn){ btn.textContent='Save my plan free'; btn.dataset.mine='1'; delete btn.dataset.try; } return; }
  const debts=[{name:T[1], type:T[0]==='car_loan'?'auto':T[0], balance:owe, origBalance:owe, min:pay, rate:T[2], transactions:[]}];
  apply(debts); if(title) title.textContent='Your storm';
  const months=_lpp.base.length-1, m50=lpPath(50,debts).length-1, capped=months>=240;
  _lpm.res={months, m50, capped, pay, when:capped?'':obMonthOut(months), sooner:Math.max(0,months-m50)};
  out.innerHTML = capped ? `<strong>More than 20 years</strong>At ${obMoney(pay)} a month this takes a very long time. Try a bigger payment and watch the date move.`
    : `<strong class="lpm-date">Debt-free by <b>${obMonthOut(months)}</b></strong><span class="lpm-50">${months-m50>0?`Add $50 a month and it becomes <b>${obMonthOut(m50)}</b>, ${months-m50} month${months-m50===1?'':'s'} sooner.`:'You are on a fast plan already.'}</span><small>Estimate at about ${T[2]}% interest${payIn>0?'':`, paying ${obMoney(pay)} a month`}. Change it any time.</small>`;
  stash(pay, !(payIn>0) || !!_lpm.est);
  try{ if(window._qsBeat) lpChalLine(out, months, debts, capped); }catch(e){ console.warn('challenge',e); }
  if(!capped){ out.insertAdjacentHTML('beforeend',`<button type="button" class="lpm-save" onclick="lpMineSave()">Save my ${obMonthOut(months)} plan free</button><span class="lpm-safe">No card. No bank login.</span>`);
    _lpm.when=obMonthOut(months); document.querySelector('.lp-hero')?.classList.add('mine-on'); if(!out.classList.contains('has')){ out.classList.add('has'); out.classList.remove('pop'); void out.offsetWidth; out.classList.add('pop'); } }
  else document.querySelector('.lp-hero')?.classList.remove('mine-on');
  if(btn){ btn.textContent=capped?'Save my plan free':`Save my ${obMonthOut(months)} plan`; btn.dataset.mine='1'; delete btn.dataset.try; }   // the button now opens sign-up, which names both plans (heroPrimary saves the box only while dataset.try is set)
  if(!_lpm.logged){ _lpm.logged=true; try{ QA.log('hero_mine',{type:T[0]}); QA.reach('tapped'); }catch(e){} }
}
(function(){
  const box=document.getElementById('lpm-types'); if(!box) return;
  box.innerHTML=OB_DEBT_TYPES.map((t,i)=>`<button type="button" data-i="${i}" class="${i===0?'on':''}" aria-pressed="${i===0}">${t[1]}</button>`).join('');
  box.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; _lpm.type=+b.dataset.i; box.querySelectorAll('button').forEach(x=>{ const on=x===b; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on); }); lpMineUpdate(); });
  const mineBox=document.getElementById('lp-mine');
  ['lpm-owe','lpm-pay'].forEach(id=>{ const i=document.getElementById(id); if(!i) return; let t;
    i.addEventListener('focus',()=>{ if(_lpm.focused) return; _lpm.focused=true; try{ QA.log('hero_mine_focus',{f:id==='lpm-owe'?'owe':'pay'}); }catch(e){} });
    i.addEventListener('input',()=>{ try{ const o=document.getElementById('lpm-owe'), p=document.getElementById('lpm-pay'); mineBox&&mineBox.classList.toggle('typed', !!(o.value.trim()||p.value.trim())); }catch(e){} clearTimeout(t); _lpm.pend=true; t=setTimeout(()=>{ _lpm.pend=false; lpMineUpdate(); },180); });
    i.addEventListener('blur',()=>{ const v=parseFloat(String(i.value).replace(/[, $]/g,'')); if(v>0) i.value=Math.round(v).toLocaleString('en-CA'); }); });
})();

// ── The debt hook: the first screen for plain visits and debt campaigns (html.qs-hv-hook, set by QS_HP in index.html) ──
// The cost box updates as they type (balance x rate: a day, a month, a year). The button then shows the debt-free date with the storm's own
// machinery (lpMineUpdate: lpPath, the plan saved for sign-up, the storm below), asking for the monthly payment only then, prefilled.
// After the date, the same button saves the plan and opens sign-up. Events never carry an amount: hk_view, hk_edit (which field), hk_tap (which step).
const _hk={shown:false, payEdited:false, edited:{}, viewed:false};
const HK_MAX=5000000, HK_RMAX=60;
function hkOn(){ return document.documentElement.classList.contains('qs-hv-hook') && !!document.getElementById('lp-hook'); }
// A typed amount: null when empty, NaN when it is not a number, else the number. Commas, spaces, $ and % are fine; a minus sign is kept so it can be named.
function hkNum(id){ const el=document.getElementById(id); const t=String(el&&el.value||'').replace(/[\s,$%]/g,''); if(!t) return null; if(!/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return NaN; return parseFloat(t); }
function hkMoney(n,c){ const r=c?Math.round(n*100)/100:Math.round(n); return '$'+r.toLocaleString('en-CA',{minimumFractionDigits:c?2:0,maximumFractionDigits:c?2:0}); }
function hkRead(){
  const owe=hkNum('hk-owe'), rate=hkNum('hk-rate'); let err='', f='';
  if(owe===null){ err='Type what you owe, like 5,000.'; f='hk-owe'; }
  else if(isNaN(owe)){ err='Type a number, like 5,000.'; f='hk-owe'; }
  else if(owe<=0){ err='Type an amount above $0.'; f='hk-owe'; }
  else if(owe>HK_MAX){ err='Type an amount up to $5,000,000.'; f='hk-owe'; }
  else if(rate===null || isNaN(rate)){ err='Type the yearly interest rate, like 20.99.'; f='hk-rate'; }
  else if(rate<0 || rate>HK_RMAX){ err='Type a yearly rate from 0 to 60, like 20.99.'; f='hk-rate'; }
  return {owe, rate, err, f};
}
function hkCost(){
  const box=document.getElementById('hk-cost'), R=hkRead(); if(!box) return R;
  const bad=id=>{ const el=document.getElementById(id); if(el){ if(R.f===id) el.setAttribute('aria-invalid','true'); else el.removeAttribute('aria-invalid'); } };
  bad('hk-owe'); bad('hk-rate');
  let h;
  if(R.err) h=`<strong class="hk-err">${R.err}</strong><span>Your cost shows here.</span>`;
  else { const yr=Math.round(R.owe*R.rate*100)/10000, day=yr/365, mo=yr/12;   // the year to the cent first, so $5,000 at 20.99% is $1,049.50 and shows as $1,050
    h = day<0.005 ? `<strong>It costs you <b>$0</b> a day</strong><span>No interest. Every dollar you pay comes off the debt.</span>`
      : `<strong>It costs you <b>${hkMoney(day, day<100)}</b> a day</strong><span>${hkMoney(mo, mo<10)} a month, ${hkMoney(yr, yr<10)} a year</span>`; }
  if(box.innerHTML!==h) box.innerHTML=h;
  box.classList.toggle('bad', !!R.err);
  return R;
}
// The payment to start from: 3% of the balance, at least $25, and always more than a month of interest (the same as the storm box's guess for a credit card)
function hkDefPay(owe, rate){ const i=owe*rate/1200; let p=Math.max(25, Math.round(owe*0.03)); if(p<=i+1) p=Math.ceil(i)+Math.max(25, Math.round(owe*0.01)); return p; }
function hkWhen(){
  const out=document.getElementById('hk-when'); if(!out || !_hk.shown) return;
  const R=hkRead(), payEl=document.getElementById('hk-pay');
  if(R.err){ out.innerHTML=''; return; }
  let pay=hkNum('hk-pay');
  if(!_hk.payEdited){ pay=hkDefPay(R.owe, R.rate); if(payEl) payEl.value=pay.toLocaleString('en-CA'); }
  if(pay===null || isNaN(pay) || pay<=0){ if(payEl) payEl.setAttribute('aria-invalid','true'); out.innerHTML='<strong class="hk-err">Type what you pay each month, like 150.</strong>'; return; }
  if(payEl) payEl.removeAttribute('aria-invalid');
  pay=Math.min(pay, HK_MAX);
  // the storm box's machinery: its storm, the plan kept for sign-up, and the date the sign-up form names
  const o=document.getElementById('lpm-owe'), p=document.getElementById('lpm-pay'); if(!o || !p) return;
  o.value=String(R.owe); p.value=String(pay); _lpm.type=0; _lpm.rate=R.rate; _lpm.est=!_hk.payEdited;
  try{ lpMineUpdate(); }catch(e){ console.warn('hook',e); }
  const r=_lpm.res; if(!r){ out.innerHTML=''; return; }
  const guess=_hk.payEdited?'':`<small>We guessed ${hkMoney(pay)} a month. Change it to what you pay.</small>`;
  if(r.low) out.innerHTML=`<strong class="hk-err">${hkMoney(pay)} a month does not cover the interest.</strong><span>Pay at least ${hkMoney(Math.floor(r.interest+1)+1)} a month to get a date.</span>`;
  else if(r.capped) out.innerHTML=`<strong>More than 20 years</strong><span>At ${hkMoney(pay)} a month this takes a very long time. Try a bigger payment.</span>${guess}`;
  else out.innerHTML=`<strong>Debt-free by <b>${escHtml(r.when)}</b></strong><span>${r.sooner>0?`Pay $50 more a month and you are free ${r.sooner} month${r.sooner===1?'':'s'} sooner.`:'You are on a fast plan already.'}</span>${guess}`;
}
function hkGo(){
  if(_hk.shown) return hkSave();
  const R=hkCost();
  try{ QA.log('hk_tap',{step:'date', ok:!R.err}); QA.reach('tapped'); }catch(e){}
  if(R.err){ try{ document.getElementById(R.f).focus(); }catch(e){} return; }
  _hk.shown=true;
  const card=document.getElementById('lp-hook'), plan=document.getElementById('hk-plan'), btn=document.getElementById('hk-go');
  if(card) card.classList.add('hk-done'); if(plan) plan.hidden=false;
  hkWhen();
  if(btn) btn.textContent='Save my plan free';
  // the date and the save button stay in view on a small phone
  try{ const still=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(()=>{ const r=btn.getBoundingClientRect(); if(r.bottom>innerHeight-8) btn.scrollIntoView({block:'end', behavior:still?'auto':'smooth'}); }); }catch(e){}
}
function hkSave(){
  if(window._lpSandbox) return;
  try{ QA.log('hk_tap',{step:'save'}); QA.log('hero_primary_tap',{v:'hook', act:'save'}); QA.log('cta',{where:'hook'}); }catch(e){}
  hkWhen();   // the newest numbers on screen are the ones kept
  // a plan saved from the hook goes straight to its result after sign-up (showOnboarding in js/app.js)
  try{ const p=JSON.parse(localStorage.getItem('qs_calc_plan')||'null'); if(p && p.src==='hero'){ p.hk=1; localStorage.setItem('qs_calc_plan', JSON.stringify(p)); } }catch(e){}
  lpShowSignup();
}
function hkEdit(f){ if(_hk.edited[f]) return; _hk.edited[f]=true; try{ QA.log('hk_edit',{f}); QA.reach('tapped'); }catch(e){} }
(function hkInit(){
  if(!hkOn()) return;
  const map={'hk-owe':'owe','hk-rate':'rate','hk-pay':'pay'};
  Object.keys(map).forEach(id=>{ const i=document.getElementById(id); if(!i) return;
    // once they touch the payment it is theirs: an emptied box asks for a number instead of filling the guess back in mid-edit
    i.addEventListener('input',()=>{ hkEdit(map[id]); if(id==='hk-pay') _hk.payEdited=true; hkCost(); hkWhen(); });
    // Enter shows the date; once it shows, Enter only closes the keyboard (saving is the button's job, never a stray key)
    i.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); if(_hk.shown) i.blur(); else hkGo(); } });
    if(id!=='hk-rate') i.addEventListener('blur',()=>{ const v=hkNum(id); if(v>0 && v<=HK_MAX) i.value=(Math.round(v*100)/100).toLocaleString('en-CA'); }); });
  hkCost();   // the browser may have kept numbers typed before a reload
  try{ const lp=document.getElementById('landing-page');
    if(!_hk.viewed && lp && !lp.classList.contains('hidden') && !document.documentElement.classList.contains('qs-returning')){ _hk.viewed=true; QA.log('hk_view',{dev:innerWidth<700?'mobile':'desktop', h:window.QS_HK_SEASON||'base'}); } }catch(e){}
})();

// ── Try it, no account: what is safe to spend each day until payday. The math is qsTryCalc and qsTryNext in js/core.js,
// the same functions the app uses for the first pay period after this plan is saved, so both show the same number. ──
const _lpt={f:'2w', dSet:false, rent:false, bp:'pay', edited:false, shown:false, n:0, saved:false};   // LPT_K and LPT_FN are in js/core.js
function lpTryNum(id){ const el=document.getElementById(id); const v=parseFloat(String(el&&el.value||'').replace(/[^0-9.]/g,'')); return isFinite(v)?Math.max(0,Math.min(1000000,v)):0; }
// A minus sign in pay or bills is a mistake, not a smaller number: show no result and no save until it is fixed
function lpTryNeg(){ return ['lpt-pay','lpt-bills'].some(id=>{ const el=document.getElementById(id); return /-\s*\$?\s*[\d.]/.test(String(el&&el.value||'')) && parseFloat(String(el.value).replace(/[^0-9.]/g,''))>0; }); }
function lpTryDefDate(){ try{ return _lpt.f==='m'?pdMonthEnd():payNextFriday(); }catch(e){ return ''; } }   // a holiday payday lands the business day before (qsTryNext)
// How often the bills come: asked only when there is more than one cheque a month
function lpTryBp(v){ if(v!=='pay' && v!=='month') return; _lpt.bp=v; document.querySelectorAll('#lpt-bp button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.b===v?'true':'false')); lpTryEdit(); lpTryUpdate(); }
function lpTryBpShow(){ const w=document.getElementById('lpt-bpw'); if(w) w.hidden=_lpt.f==='m'; }
function lpTryFreq(f){
  if(!LPT_K[f]) return; _lpt.f=f;
  document.querySelectorAll('#lpt-freq button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.f===f?'true':'false'));
  const dl=document.getElementById('lpt-dl'), sm=document.getElementById('lpt-sm'), di=document.getElementById('lpt-date');
  if(dl) dl.hidden=f==='sm'; if(sm) sm.hidden=f!=='sm'; lpTryBpShow();
  if(di && !_lpt.dSet) di.value=lpTryDefDate();
  lpTryEdit(); lpTryUpdate();
}
function lpTryEdit(){ if(_lpt.edited) return; _lpt.edited=true; try{ QA.log('lp_try_edit',{}); QA.reach('tapped'); }catch(e){} }
function lpTryState(){
  const pay=Math.round(lpTryNum('lpt-pay')), bills=Math.round(lpTryNum('lpt-bills')), di=document.getElementById('lpt-date');
  if(!(pay>0) || lpTryNeg()) return null;
  const N=qsTryNext(_lpt.f, di&&di.value); if(!N) return null;
  return {pay, bills, N, T:qsTryCalc(pay, bills, N.days)};
}
// Is the box the first thing in the hero (plain, AI and budget visitors), or showing a saved plan? Then the hero's green button saves it: one save button.
function lpTryFirst(){ const h=document.querySelector('.lp-hero'); return _lpt.saved || !!(h && h.classList.contains('lp-try-first')); }
function lpTryTyped(){ return ['lpt-pay','lpt-bills'].some(id=>{ const el=document.getElementById(id); return !!(el && String(el.value).trim()); }); }
// The hero button: "Start free" until they type a number that works, then it saves their payday plan
function lpTryBtn(ok){
  const b=document.getElementById('lp-hero-primary'); if(!b || !lpTryFirst() || b.dataset.mine) return;
  if(ok){ if(b.dataset.try!=='1'){ b.dataset.try='1'; b.textContent='Save my payday plan free'; } }
  else if(b.dataset.try==='1'){ delete b.dataset.try; b.textContent=b.dataset.base||'Start free'; }
}
// The plan the box would save, from lpTryState's numbers. One builder: the Save button (lpTrySave) and save-as-you-type (lpTryStash) both use it.
function lpTryPlanOf(X){
  const income=Math.round(X.pay*LPT_K[_lpt.f]);
  return {v:2, at:Date.now(), edited:true, src:'lp_try', income, freq:_lpt.f, perPay:X.pay, next:frIso(X.N.real), bills:X.bills, billsPer:_lpt.f==='m'?'month':_lpt.bp,
    lines:X.bills>0?[{name:_lpt.rent?'Rent and bills':'Utilities and bills', amt:X.bills, group:'needs'}]:[], left:Math.round(income-X.bills), saveRate:0};
}
// Save as they type: only numbers the visitor changed, only when the box shows a real result, never in a preview or when signed in.
// If they clear or break what they typed on this visit, the plan this box wrote is taken back, so sign-up never names a number that is no longer on screen.
function lpTryStash(){
  try{ if(!_lpt.edited || !qsCarryOk() || qsBudgetKeep()) return;
    let X=null; if(lpTryTyped() && !lpTryNeg()) X=lpTryState();
    const income=X?Math.round(X.pay*LPT_K[_lpt.f]):0;
    if(X && income>=100 && income<=200000){ localStorage.setItem('qs_budget_plan', JSON.stringify(lpTryPlanOf(X))); _lpt.wrote=true; if(_lpt.filled) lpPlansBtn(); return; }
    if(_lpt.wrote){ const p=JSON.parse(localStorage.getItem('qs_budget_plan')||'null'); if(p && p.src==='lp_try') localStorage.removeItem('qs_budget_plan'); _lpt.wrote=false;
      if(_lpt.saved) lpHeadPlain(); lpPlansBtn(); }
  }catch(e){}
}
// A saved payday box cleared: the headline that named it goes back to the one with no plan (kept by QS_HP.head in index.html)
function lpHeadPlain(){ try{ const H=window._qsH0, h=document.getElementById('lp-h1'), s=document.getElementById('lp-sub'); if(!H || !h) return; h.innerHTML=H.h; if(s) s.textContent=H.s; }catch(e){} }
// A returning visitor whose payday box was filled from a saved plan, lower on the page behind a newer plan: one save button,
// the hero's, labelled for both, and sign-up names both. Back to its own label when the box is cleared.
function lpPlansBtn(){
  try{ const b=document.getElementById('lp-hero-primary'); if(!b) return;
    const on=!!_lpt.filled && !b.dataset.mine && !!obBudgetPlan() && qsOtherPlan();
    if(on){ if(b.dataset.plans!=='1'){ b.dataset.prev=b.textContent; b.dataset.plans='1'; } delete b.dataset.try; if(b.textContent!=='Save my plans free') b.textContent='Save my plans free'; }
    else if(b.dataset.plans==='1'){ if(!b.dataset.mine) b.textContent=b.dataset.prev||b.dataset.base||'Start free'; delete b.dataset.plans; delete b.dataset.prev; }
  }catch(e){}
}
// A tap on any sign-up button right after typing: finish the pending update first
function lpCarryFlush(){
  try{ if(_lpt.pend){ _lpt.pend=false; lpTryUpdate(); } }catch(e){}
  try{ if(_lpm.pend){ _lpm.pend=false; lpMineUpdate(); } }catch(e){}
}
function lpTryUpdate(){
  const out=document.getElementById('lpt-out'); if(!out) return;
  lpTryStash();
  const first=lpTryFirst(), di=document.getElementById('lpt-date'), sum=document.getElementById('lpt-sum');
  // the line above "Change": how often and the day pay lands, from the same rules as the result
  try{ const t=qsTrySum(_lpt.f, di&&di.value); if(sum && t && sum.textContent!==t) sum.textContent=t; }catch(e){}
  const tag=t=>`<span class="lpt-tag${t?' mine':''}">${t?'Your numbers':'Example'}</span>`;
  if(lpTryNeg()){ out.innerHTML=tag(1)+'<strong class="lpt-big">Type an amount above 0</strong><span class="lpt-why">Pay and bills are amounts, like 1,600 and 900, with no minus sign.</span>'; out.classList.add('has'); lpTryBtn(true); return; }
  if(!lpTryTyped()){
    // nothing typed yet: a worked example with the same math, labelled, so the box is never empty
    try{ const N=qsTryNext(_lpt.f, _lpt.f==='sm'?'':di&&di.value), T=N&&qsTryCalc(1600, 900, N.days);
      if(T){ const day=`<span class="lpt-nw">${escHtml(qsShortDay(N.land))}</span>`;
        out.innerHTML=tag(0)+`<strong class="lpt-big">${T.spend>0&&T.daily>=1?`About <b>${obMoney(T.daily)}</b> a day until ${day}`:`Less than <b>$1</b> a day until ${day}`}</strong><span class="lpt-why">Paid $1,600 ${LPT_FN[_lpt.f]}, with $900 of bills to cover first.</span>`;
        out.classList.add('has'); } }catch(e){ console.warn('try example',e); }
    lpTryBtn(false); return;
  }
  let X=null; try{ X=lpTryState(); }catch(e){ console.warn('try',e); }
  if(!X){ out.innerHTML=tag(1)+'<strong class="lpt-big">Type your take-home pay</strong><span class="lpt-why">The amount from one cheque, like 1,600. Your number shows here.</span>'; out.classList.add('has'); lpTryBtn(true); return; }
  // the words come from qsTryResult (js/core.js), the same ones the first-screen script shows for a saved plan
  const R=qsTryResult(_lpt.f, di&&di.value, X.pay, X.bills, !first && !_lpt.filled), T=R?R.T:X.T;   // filled from a saved plan: the hero button saves it (lpPlansBtn)
  if(!R) return;
  if(out.innerHTML!==R.html) out.innerHTML=R.html;
  if(R.over){ out.classList.add('has'); lpTryBtn(true); return; }
  out.classList.add('has'); lpTryBtn(true);
  if(!_lpt.shown){ _lpt.shown=true; try{ QA.log('lp_try_result',{f:_lpt.f, short:!(T.spend>0), rent:_lpt.rent}); }catch(e){} }
}
function lpTryDebt(e, at){ try{ if(e) e.preventDefault(); QA.log('lp_try_debt',{has:!!(typeof _lpm!=='undefined'&&_lpm.when), at:at||'box'}); }catch(_){}
  // payday visitors: the debt storm waits under the hero until asked for; this opens it and goes to its number box
  document.documentElement.classList.add('qs-debt-open');
  const box=document.getElementById('lp-mine');
  if(box && box.offsetParent){ lpToMine('try_debt'); return false; }
  location.href='/debt-payoff-calculator/'; return false; }
function lpTrySave(){
  if(window._lpSandbox) return;
  if(typeof currentUser!=='undefined' && currentUser && !currentUser.isDemo) return;   // a signed-in person never saves a sign-up plan
  const X=lpTryState(), out=document.getElementById('lpt-out');
  if(lpTryNeg()){ lpTryUpdate(); return; }
  const income=X?Math.round(X.pay*LPT_K[_lpt.f]):0;
  if(X && income>200000){ if(out) out.insertAdjacentHTML('afterbegin','<small class="lpt-err" role="alert">That looks too big. Type the take-home pay for one cheque.</small>'); return; }
  if(!X || income<100){ try{ document.getElementById('lpt-pay').focus(); }catch(e){} if(out) out.insertAdjacentHTML('afterbegin','<small class="lpt-err" role="alert">Type your take-home pay for one cheque, like 1,600.</small>'); return; }
  const plan=lpTryPlanOf(X);
  try{ localStorage.setItem('qs_budget_plan', JSON.stringify(plan)); }catch(e){}
  try{ QA.log('lp_try_save',{f:_lpt.f, rent:_lpt.rent, bills:X.bills>0, bp:plan.billsPer, short:!(X.T.spend>0)}); QA.log('cta',{where:'lp_try'}); }catch(e){}
  lpShowSignup();
}
// Where the box sits: first for visitors from a budget or payday campaign or with no campaign; after the debt storm's buttons
// for debt campaigns (and other campaigns); out of the way when the visitor came back for a different saved plan.
// Put a saved payday plan's numbers back in the box
function lpTryFill(tp){
  const set=(id,v)=>{ const el=document.getElementById(id); if(el) el.value=v; }, di=document.getElementById('lpt-date'), rent=document.getElementById('lpt-rent');
  set('lpt-pay', tp.chq.per.toLocaleString('en-CA')); if(tp.chq.bills>0) set('lpt-bills', tp.chq.bills.toLocaleString('en-CA'));
  _lpt.rent=(tp.lines||[]).some(l=>/rent/i.test(l.name)); rent?.setAttribute('aria-pressed',_lpt.rent?'true':'false');
  if(tp.next && di){ di.value=tp.next; _lpt.dSet=true; }
  _lpt.f=tp.freq; document.querySelectorAll('#lpt-freq button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.f===tp.freq?'true':'false'));
  const dl=document.getElementById('lpt-dl'), sm=document.getElementById('lpt-sm'); if(dl) dl.hidden=tp.freq==='sm'; if(sm) sm.hidden=tp.freq!=='sm';
  _lpt.bp=tp.chq.billsPer==='month'?'month':'pay'; document.querySelectorAll('#lpt-bp button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.b===_lpt.bp?'true':'false')); lpTryBpShow();
}
function lpTryInit(){
  const card=document.getElementById('lp-try'), hero=document.querySelector('.lp-hero'); if(!card || !hero) return;
  const di=document.getElementById('lpt-date');
  try{ if(di){ di.min=frIso(frToday()); if(!di.value) di.value=lpTryDefDate(); } }catch(e){}
  document.getElementById('lpt-freq')?.addEventListener('click',e=>{ const b=e.target.closest('button[data-f]'); if(b) lpTryFreq(b.dataset.f); });
  di?.addEventListener('change',()=>{ _lpt.dSet=true; lpTryEdit(); lpTryUpdate(); });
  document.getElementById('lpt-bp')?.addEventListener('click',e=>{ const b=e.target.closest('button[data-b]'); if(b) lpTryBp(b.dataset.b); });
  const chg=document.getElementById('lpt-chg'), more=document.getElementById('lpt-more');
  chg?.addEventListener('click',()=>{ const open=more.hidden; more.hidden=!open; chg.setAttribute('aria-expanded',open?'true':'false'); chg.classList.toggle('on',open);
    if(open){ try{ QA.log('lp_try_change',{}); }catch(e){} } });
  const rent=document.getElementById('lpt-rent');
  rent?.addEventListener('click',()=>{ _lpt.rent=!_lpt.rent; rent.setAttribute('aria-pressed',_lpt.rent?'true':'false'); lpTryEdit(); lpTryUpdate(); });
  ['lpt-pay','lpt-bills'].forEach(id=>{ const i=document.getElementById(id); if(!i) return; let t;
    i.addEventListener('input',()=>{ lpTryEdit(); clearTimeout(t); _lpt.pend=true; t=setTimeout(()=>{ _lpt.pend=false; lpTryUpdate(); },150); });
    i.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); lpTryUpdate(); } });
    i.addEventListener('blur',()=>{ if(/-/.test(i.value)) return; const v=parseFloat(String(i.value).replace(/[^0-9.]/g,'')); if(v>0) i.value=Math.round(Math.min(v,1000000)).toLocaleString('en-CA'); }); });   // a minus sign stays, so the box can say what is wrong
  let camp=''; try{ camp=(new URLSearchParams(location.search).get('utm_campaign')||sessionStorage.getItem('qs_camp')||'').toLowerCase(); }catch(e){}
  let tp=null; try{ tp=obTryPlan(); }catch(e){}
  let lookup=''; try{ lookup=sessionStorage.getItem('qs_lookup')||''; }catch(e){}
  const plan=hero.dataset.plan||'';
  let at='first';
  if(tp && plan==='budget'){
    // their saved try-it plan: the same numbers, ready to save
    lpTryFill(tp);
    _lpt.shown=true; _lpt.saved=true; _lpt.wrote=true; lpTryUpdate(); at='saved';
  }
  else if(plan || lookup){ card.hidden=true; at='hidden'; }
  else if(/(^|_)nospend(_|$)/.test(camp) || /grove/.test(camp)){ card.hidden=true; at='hidden'; }
  else {
    // Where it sits was decided before the page painted (QS_HP in index.html): first for budget and payday campaigns and saved budget plans (plain visits get the storm first), after the
    // debt storm and its button for debt visitors and other campaigns. CSS puts it there; nothing moves now.
    if(lpHeroKind()!=='pay'){ card.classList.add('lpt-late'); at='late';
      // a payday plan they typed is still waiting behind a newer plan (a debt typed after it): the box shows their numbers, not the example
      let bp=null; try{ bp=obBudgetPlan(); }catch(e){}
      if(bp && bp.chq){ lpTryFill(bp); _lpt.shown=true; _lpt.wrote=true; _lpt.filled=true; lpPlansBtn(); } }
    else { hero.classList.add('lp-try-first'); const al=hero.querySelector('.lp-alt'); if(al) al.hidden=true; }
  }
  if(at!=='saved' && at!=='hidden') lpTryUpdate();
  setTimeout(()=>{ try{ QA.log('lp_try_view',{at, camp:camp?1:0}); }catch(e){} },1200);
}
if(typeof qsDomReady==='function') qsDomReady(()=>setTimeout(lpTryInit,40)); else setTimeout(lpTryInit,40);

// ── A tap that opens one part of the app in the demo (the investor campaign button uses it) ──
function lpOpenWorld(id){
  try{ if(typeof QA!=='undefined') QA.log('cta',{w:'world_'+id, at:'features'}); }catch(e){}
  lpTryDemo(); setTimeout(()=>{ showPage(id); window.scrollTo({top:0,behavior:'instant'}); },300);
}

// ── Visitors from an AI assistant: one plain line at the top. A visit from its link means it linked to Qualisight, nothing more is claimed. ──
const LP_AI=[[/chatgpt|openai/,'ChatGPT','chatgpt'],[/perplexity/,'Perplexity','perplexity'],[/copilot|bing\.com\/chat/,'Copilot','copilot'],[/gemini|bard\.google/,'Gemini','gemini'],[/claude\.ai|anthropic/,'Claude','claude']];
function lpAiSource(){
  let u='', r='';
  try{ u=(new URLSearchParams(location.search).get('utm_source')||'').toLowerCase(); }catch(e){}
  try{ r=(document.referrer||'').toLowerCase(); }catch(e){}
  for(const [re,name,id] of LP_AI){ if(re.test(u)) return {name,id,how:'utm'}; }
  for(const [re,name,id] of LP_AI){ if(re.test(r.replace(/^https?:\/\/[^/]*qualisight\.ca.*/,''))) return {name,id,how:'ref'}; }
  return null;
}
(function(){
  try{ const A=lpAiSource(); if(!A) return;
    setTimeout(()=>{ try{ QA.log('lp_ai',{src:A.id, how:A.how}); }catch(e){} },1500);
  }catch(e){}
})();

// ── Message match: the headline answers the ad they clicked ──
(function(){
  let camp=''; try{ camp=(new URLSearchParams(location.search).get('utm_campaign')||sessionStorage.getItem('qs_camp')||'').toLowerCase(); }catch(e){}
  if(!camp || /grove/.test(camp)) return;
  // the headline, subhead and storm title are set in index.html (QS_HP) before the page paints, so nothing changes once it shows
  const V = /invest/.test(camp) ? {inv:true} : {};
  if(/budget|spend|tfsa|rrsp|emergency|safety|invest/.test(camp)){ const al=document.querySelector('.lp-alt'); if(al) al.hidden=true; }
  if(V.inv){ try{ const b=document.getElementById('lp-hero-primary');
    if(b){ b.textContent='See investments in the demo'; b.dataset.base='See investments in the demo'; b.onclick=e=>{ e.preventDefault(); if(heroSaveMode(b)) lpShowSignup(); else lpOpenWorld('investments'); }; }
    if(typeof QA!=='undefined') QA.log('lp_match',{src:'invest'}); }catch(e){} }
})();

// ── Phones: a "Start for free" bar sticks to the bottom once you've scrolled past the main button ──
(function(){
  const lp=document.getElementById('landing-page'); if(!lp) return;
  const bar=document.createElement('div'); bar.className='lp-sticky'; bar.id='lp-sticky';
  bar.innerHTML='<span>Budgeting and debt payoff are free<br><small>No card. No bank login.</small></span><button class="lp-btn-primary" onclick="lpShowSignup()">Start free</button>';
  lp.appendChild(bar);
  const target=lp.querySelector('.lp-hero-actions'); if(!target || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(es=>es.forEach(e=>{ bar.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top<0); })).observe(target);
})();

// ── In the demo: after a little while, a friendly nudge to start your own ──
qsAfterApp(function(){   // [L2] wraps app functions, so it waits for js/app.js
  const _start=startDemo;
  startDemo=function(){
    const r=_start.apply(this,arguments);
    clearTimeout(window._qsNudgeT);
    window._qsNudgeT=setTimeout(()=>{ try{ demoNudge('time'); }catch(e){}
    },25000);
    return r;
  };
  const _exit=exitDemo; exitDemo=function(){ clearTimeout(window._qsNudgeT); const n=document.getElementById('demo-nudge'); if(n) n.classList.remove('show'); return _exit.apply(this,arguments); };
});


// ── Ad visitors: the page matches the ad they tapped, and we count (anonymously) what they do ──
// Only visits that arrive with a utm_campaign are counted: no names, emails or devices, just
// "someone from test1-grove landed / opened the demo / opened signup", once per visit.
(function(){
  let camp='', sid='';
  try{
    camp=(new URLSearchParams(location.search).get('utm_campaign')||'').replace(/[^a-z0-9_-]/gi,'').slice(0,60);
    if(camp) sessionStorage.setItem('qs_camp',camp); else camp=sessionStorage.getItem('qs_camp')||'';
    sid=sessionStorage.getItem('qs_sid')||''; if(!sid){ sid=Math.random().toString(36).slice(2,12); sessionStorage.setItem('qs_sid',sid); }
  }catch(e){}
  const sent={};
  window.qsEvent=function(ev){
    if(!camp || sent[ev]) return; try{ if(typeof QA!=='undefined' && QA.off()) return; }catch(e){ return; } sent[ev]=1;   // Don't count me, Do Not Track and the owner: not counted
    qsAfterApp(()=>{ try{ if(typeof sb!=='undefined') sb.from('lp_events').insert({campaign:camp, event:ev, sid}).then(()=>{},()=>{}); }catch(e){} });   // [L2] sb arrives with js/app.js
  };
  // count demo and signup opens
  const _demo=lpTryDemo, _signup=lpShowSignup;
  lpTryDemo=function(){ qsEvent('demo'); return _demo.apply(this,arguments); };
  lpShowSignup=function(){ qsEvent('signup_open'); return _signup.apply(this,arguments); };
  if(camp) setTimeout(()=>qsEvent('land'),400);

  // grove ad: lead with the grove instead of the dashboard
  if(!/grove/i.test(camp)) return;
  const hero=document.querySelector('#landing-page .lp-hero'); if(!hero) return;
  const badge=hero.querySelector('.lp-badge'); if(badge) badge.innerHTML='<span class="lp-badge-dot"></span>Built in Canada. Budgeting is free forever.';
  const h1=hero.querySelector('h1'); if(h1) h1.innerHTML='Watch your TFSA<br><span class="grad">grow.</span>';
  const sub=hero.querySelector('.lp-hero-sub'); if(sub) sub.textContent='Every dollar you put in grows your tree. Your RRSP builds a skyline and your FHSA builds your first home. Plus budgeting and debt payoff, free forever.';
  const btn2=hero.querySelector('.lp-hero-actions .lp-btn-secondary');
  if(btn2){ btn2.textContent='See the grove in the demo'; btn2.onclick=function(){ lpTryDemo(); setTimeout(()=>{ showPage('investments'); const g=document.getElementById('grove'); window.scrollTo({top:g?Math.max(0,g.getBoundingClientRect().top+window.scrollY-72):0,behavior:'instant'}); },450); }; }
  const note=hero.querySelector('.lp-hero-note'); if(note) note.textContent='No credit card needed. The grove and investing tools are part of Premium, free for 30 days from sign-up, then CA$12 a month.';
  const url=hero.querySelector('.lp-preview-url'); if(url) url.textContent='qualisight.ca/investments';
  // on phones, show the tree right under the headline so the first screen has the tree and the button
  hero.classList.add('lp-hero--grove');
  if(window.innerWidth<760){
    if(h1) h1.innerHTML='Watch your TFSA <span class="grad">grow.</span>';
    const wrap=hero.querySelector('.lp-preview-wrap'); if(wrap && h1){ h1.after(wrap); wrap.classList.add('lp-preview-early'); }
    if(sub) sub.textContent='Every dollar you put in grows your tree. Budgeting and debt payoff are free forever.';
  }
  const body=hero.querySelector('.lp-preview-body');
  if(body){
    const poster='grove-tour-poster.jpg';
    body.innerHTML='<video src="grove-loop.mp4"'+(poster?' poster="'+poster+'"':'')+' autoplay muted loop playsinline preload="auto" style="width:100%;display:block;border-radius:10px;background:#0b0f18" aria-label="A money grove tree growing as money is added"></video>';
  }
})();

// ── The money grove tour: plays on desktop where the dashboard preview was, and opens full screen with sound ──
// Phones get a button instead, so a 5 MB video never slows the first screen down.
(function(){
  const hero=document.querySelector('#landing-page .lp-hero'); if(!hero) return;
  const EXPAND='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  function closeTour(){ const ov=document.getElementById('tour-overlay'); if(!ov) return; ov.classList.remove('open'); const v=ov.querySelector('video'); try{ v.pause(); }catch(e){} }
  function openTour(){
    let ov=document.getElementById('tour-overlay');
    if(!ov){
      ov=document.createElement('div'); ov.id='tour-overlay'; ov.className='tour-overlay';
      ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','Product tour');
      const gv=hero.classList.contains('lp-hero--grove');
      ov.innerHTML='<div class="tour-box"><div class="tour-head"><span>'+(gv?'The money grove, in 50 seconds':'Qualisight in 40 seconds')+'</span><button type="button" class="tour-x" aria-label="Close">×</button></div>'
        +'<video controls playsinline preload="auto" poster="'+(gv?'grove-tour-poster.jpg':'site-tour-poster.jpg')+'" src="'+(gv?'grove-tour.mp4':'site-tour.mp4?v=2')+'"></video>'
        +'<div class="tour-cta"><button type="button" class="lp-btn-primary">Start free, no card</button><span>No bank login needed</span></div></div>';
      ov.querySelector('video').addEventListener('ended',()=>{ try{ QA.log('tour_done',{}); }catch(e){} });
      ov.querySelector('.tour-x').onclick=closeTour;
      ov.addEventListener('click',e=>{ if(e.target===ov) closeTour(); });
      ov.querySelector('.tour-cta button').onclick=()=>{ closeTour(); lpShowSignup(); };
      document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeTour(); });
      document.body.appendChild(ov);
    }
    try{ if(typeof QA!=='undefined') QA.log('tour_open',{}); }catch(e){}
    ov.classList.add('open'); const v=ov.querySelector('video'); v.currentTime=0; v.muted=false; v.play().catch(()=>{});
  }
  window.qsOpenTour=openTour;
  window.qsPlayYT=function(b){ try{ const id=b.getAttribute('data-id'); const f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&modestbranding=1'; f.title='Qualisight 2-minute walkthrough';
  f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'; f.allowFullscreen=true; f.loading='lazy';
  f.className='lp-yt-frame'; b.replaceWith(f); try{ QA.log('yt_play',{src:'landing'}); }catch(e){} }catch(e){ window.open('https://www.youtube.com/watch?v='+b.getAttribute('data-id'),'_blank','noopener'); } };
  if(window.innerWidth>=760 && hero.classList.contains('lp-hero--grove')){
    const body=hero.querySelector('.lp-preview-body'), url=hero.querySelector('.lp-preview-url');
    if(body){
      body.innerHTML='<div class="tour-inline"><video src="grove-tour.mp4" poster="grove-tour-poster.jpg" autoplay muted loop playsinline preload="auto" aria-label="A tour of the money grove: a TFSA tree, an RRSP tower, an FHSA house, a farm, crypto and a gold vault"></video>'
        +'<button type="button" class="tour-expand">'+EXPAND+'Full screen with sound</button></div>';
      body.querySelector('video').onclick=openTour; body.querySelector('.tour-expand').onclick=openTour;
      if(url) url.textContent='qualisight.ca/investments';
    }
  } else {
    const btn=document.createElement('button'); btn.type='button'; btn.className='tour-open-btn';
    btn.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>'+(hero.classList.contains('lp-hero--grove')?'Watch the 50-second tour':'Watch the 40-second tour');
    btn.onclick=openTour;
    const early=hero.querySelector('.lp-preview-early'), note=hero.querySelector('.lp-hero-note');
    if(hero.classList.contains('lp-hero--grove')){ if(early) early.after(btn); else if(note) note.after(btn); }
  }
})();

// Slider fill visual
function lpFill(el){
  const min=+el.min,max=+el.max,v=+el.value;
  const pct=((v-min)/(max-min))*100;
  el.style.setProperty('--fill',pct+'%');
}
function lpBind(el,fn){
  el.addEventListener('input',()=>{lpFill(el);fn();});
  lpFill(el);
}

// TFSA
(function(){
  const monthly=document.getElementById('lp-tfsa-monthly');
  const rate=document.getElementById('lp-tfsa-rate');
  const years=document.getElementById('lp-tfsa-years');
  if(!monthly)return;
  function calc(){
    const m=+monthly.value,r=+rate.value/100/12,n=+years.value*12;
    const fv=m*((Math.pow(1+r,n)-1)/r);
    const contrib=m*n;
    document.getElementById('lp-tfsa-monthly-val').textContent=lpFmt(m);
    document.getElementById('lp-tfsa-rate-val').textContent=rate.value+'%';
    document.getElementById('lp-tfsa-years-val').textContent=years.value+' yrs';
    document.getElementById('lp-tfsa-result').textContent=lpFmt(fv);
    document.getElementById('lp-tfsa-contributed').textContent=lpFmt(contrib);
    const barsEl=document.getElementById('lp-tfsa-bars');
    barsEl.innerHTML='';
    const steps=Math.min(+years.value,10);
    const step=Math.max(1,Math.floor(+years.value/steps));
    let maxFV=0;const vals=[];
    for(let y=step;y<=+years.value;y+=step){
      const nn=y*12;const v=m*((Math.pow(1+r,nn)-1)/r);
      vals.push({fv:v,contrib:m*nn});if(v>maxFV)maxFV=v;
    }
    vals.forEach(({fv:v,contrib:c})=>{
      const col=document.createElement('div');
      col.className='lp-bar green';
      col.style.height=Math.max(3,Math.round((v/maxFV)*48))+'px';
      barsEl.appendChild(col);
      const dc=document.createElement('div');
      dc.className='lp-bar dark';
      dc.style.height=Math.max(3,Math.round((c/maxFV)*48))+'px';
      barsEl.appendChild(dc);
    });
  }
  [monthly,rate,years].forEach(el=>lpBind(el,calc));
  calc();
})();

// DEBT
(function(){
  const bal=document.getElementById('lp-debt-balance');
  const rate=document.getElementById('lp-debt-rate');
  const extra=document.getElementById('lp-debt-extra');
  if(!bal)return;
  function calc(){
    const b=+bal.value,r=+rate.value/100/12,minP=Math.max(25,b*0.02),extraP=minP+(+extra.value);
    function months(balance,rr,pmt){if(pmt<=balance*rr)return 999;return Math.ceil(-Math.log(1-(balance*rr)/pmt)/Math.log(1+rr));}
    function totalInt(balance,rr,pmt){let bb=balance,i=0,m=0;while(bb>0.01&&m<1000){const ii=bb*rr;i+=ii;bb=bb+ii-pmt;if(bb<0)bb=0;m++;}return i;}
    const mExtra=months(b,r,extraP);
    const saved=Math.max(0,totalInt(b,r,minP)-totalInt(b,r,extraP));
    document.getElementById('lp-debt-balance-val').textContent=lpFmt(b);
    document.getElementById('lp-debt-rate-val').textContent=(+rate.value).toFixed(2)+'%';
    document.getElementById('lp-debt-extra-val').textContent='+'+lpFmt(+extra.value);
    document.getElementById('lp-debt-result').textContent=mExtra>=999?'Never':mExtra+' months';
    document.getElementById('lp-debt-saved').textContent=lpFmt(saved);
  }
  [bal,rate,extra].forEach(el=>lpBind(el,calc));
  calc();
})();

// HOUSING
(function(){
  const income=document.getElementById('lp-house-income');
  const down=document.getElementById('lp-house-down');
  const rate=document.getElementById('lp-house-rate');
  if(!income)return;
  function calc(){
    const inc=+income.value,dn=+down.value,r=+rate.value/100/12;
    const stressR=Math.max(+rate.value+2,5.25)/100/12,n=25*12;
    const maxGDS=inc/12*0.32,avail=maxGDS-250-150;
    const maxMortgage=avail*(1-Math.pow(1+stressR,-n))/stressR;
    const maxPrice=Math.round((maxMortgage+dn)/5000)*5000;
    const actualM=Math.max(0,maxPrice-dn);
    const pmt=actualM*r/(1-Math.pow(1+r,-n));
    document.getElementById('lp-house-income-val').textContent='$'+Math.round(inc/1000)+'K';
    document.getElementById('lp-house-down-val').textContent='$'+Math.round(dn/1000)+'K';
    document.getElementById('lp-house-rate-val').textContent=(+rate.value).toFixed(2)+'%';
    document.getElementById('lp-house-result').textContent=lpFmt(Math.max(0,maxPrice));
    document.getElementById('lp-house-payment').textContent=lpFmt(Math.max(0,pmt))+'/mo';
  }
  [income,down,rate].forEach(el=>lpBind(el,calc));
  calc();
})();

// CAR vs INVEST
(function(){
  const pmt=document.getElementById('lp-car-payment');
  const yrs=document.getElementById('lp-car-years');
  const rate=document.getElementById('lp-car-rate');
  if(!pmt)return;
  function calc(){
    const p=+pmt.value,y=+yrs.value,r=+rate.value/100/12,n=y*12;
    const total=p*n;
    const invested=p*((Math.pow(1+r,n)-1)/r);
    document.getElementById('lp-car-payment-val').textContent=lpFmt(p);
    document.getElementById('lp-car-years-val').textContent=y+' yrs';
    document.getElementById('lp-car-rate-val').textContent=rate.value+'%';
    document.getElementById('lp-car-result').textContent=lpFmt(total);
    document.getElementById('lp-car-invested').textContent=lpFmt(invested);
  }
  [pmt,yrs,rate].forEach(el=>lpBind(el,calc));
  calc();
})();

// Landing pricing: monthly or yearly Premium
function lpBill(b){
  const y=b==='y', n=document.getElementById('lp-pnum'), per=document.getElementById('lp-pper');
  document.querySelectorAll('.lp-bill button').forEach(x=>x.setAttribute('aria-checked',String(x.dataset.b===b)));
  if(n) n.textContent=y?'$99':'$12'; if(per) per.textContent=y?'/ year CAD':'/ month CAD';
  try{ QA.log('lp_bill',{b}); }catch(e){}
}
