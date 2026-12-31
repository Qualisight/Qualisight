// ══════════════════════════════════════════
// PRACTICE: shop for a home and buy it, start to finish, with no money at risk.
// Listings are made up, but priced from real TRREB sold data (October 2026 Market Watch, released November 2026):
// average sold price, sale-to-list ratio and days on market by region and home type.
// Every dollar figure uses the same rules as the rest of the Housing page: hgAt, hgLTT, minDownPayment, cmhcPremium.
// Nothing here is a real home, a real offer or advice.
// ══════════════════════════════════════════
const HH_DATA_NOTE='TRREB Market Watch, October 2026';
const HH_TYPES={
  condo:{n:'Condo apartment', s:'condo', beds:[1,2], baths:[1,2], sq:[520,980], yr:[2003,2024], heat:0},
  ctown:{n:'Condo townhouse', s:'condo townhouse', beds:[2,3], baths:[2,3], sq:[950,1450], yr:[1985,2022], heat:110},
  town:{n:'Freehold townhouse', s:'townhouse', beds:[3,3], baths:[2,3], sq:[1300,1900], yr:[1990,2023], heat:120},
  semi:{n:'Semi-detached house', s:'semi', beds:[3,4], baths:[2,3], sq:[1200,1850], yr:[1950,2020], heat:125},
  det:{n:'Detached house', s:'detached house', beds:[3,4], baths:[2,4], sq:[1500,2800], yr:[1955,2022], heat:140}
};
// Average sold price, sale-to-list % and average listing days on market, October 2026 (TRREB)
const HH_AREAS={
  toronto:{n:'City of Toronto', tax:0.767311, taxNote:'Toronto 2026 residential rate', toronto:true,
    p:{det:1603886,semi:1225229,town:1244686,ctown:742764,condo:659214}, sl:{det:97,semi:102,town:100,ctown:97,condo:97}, dom:{det:24,semi:18,town:23,ctown:40,condo:36},
    towns:['Leslieville','North York','Etobicoke','Scarborough','The Junction','East York','Willowdale','Danforth']},
  york:{n:'York Region', tax:1.0, taxNote:'a typical York Region rate; check your town',
    p:{det:1413877,semi:936170,town:961875,ctown:698336,condo:549951}, sl:{det:96,semi:99,town:99,ctown:99,condo:96}, dom:{det:32,semi:25,town:27,ctown:37,condo:41},
    towns:['Newmarket','Aurora','Richmond Hill','Markham','Vaughan','East Gwillimbury','Stouffville']},
  peel:{n:'Peel Region', tax:0.95, taxNote:'a typical Peel rate; check your city',
    p:{det:1126231,semi:826306,town:769571,ctown:652742,condo:485658}, sl:{det:97,semi:98,town:99,ctown:97,condo:96}, dom:{det:30,semi:29,town:32,ctown:36,condo:44},
    towns:['Mississauga','Brampton','Caledon']},
  halton:{n:'Halton Region', tax:0.9, taxNote:'a typical Halton rate; check your town',
    p:{det:1473177,semi:867720,town:870512,ctown:713451,condo:647687}, sl:{det:96,semi:98,town:97,ctown:97,condo:97}, dom:{det:32,semi:20,town:28,ctown:40,condo:50},
    towns:['Oakville','Burlington','Milton','Halton Hills']},
  durham:{n:'Durham Region', tax:1.2, taxNote:'a typical Durham rate; check your town',
    p:{det:875260,semi:617652,town:694156,ctown:524852,condo:466698}, sl:{det:98,semi:100,town:99,ctown:98,condo:97}, dom:{det:28,semi:21,town:30,ctown:36,condo:38},
    towns:['Oshawa','Whitby','Ajax','Pickering','Clarington']},
  simcoe:{n:'Simcoe County', tax:1.1, taxNote:'a typical Simcoe rate; check your town',
    p:{det:865052,semi:736429,town:726016,ctown:579875,condo:412500}, sl:{det:96,semi:97,town:98,ctown:96,condo:94}, dom:{det:36,semi:27,town:29,ctown:36,condo:108},
    towns:['Barrie','Innisfil','Bradford','Orillia']}
};
const HH_STREETS=['Maple Crest','Birchwood','Harbour View','Elm Ridge','Cedar Hollow','Willow Bend','Pine Glen','Orchard Park','Stonegate','Foxfield','Juniper','Ashbury','Kingsmere','Silverbirch','Meadowlark','Oak Hollow'];
const HH_SUFFIX=['Dr','Cres','Ave','Ct','Rd','Blvd'];
// Hidden issues an inspection (houses) or a status certificate (condos) would find
const HH_ISSUES_HOUSE=[
  {t:'Roof shingles near the end of their life',c:[9000,14000],w:'Roofs last about 20 to 25 years.'},
  {t:'Furnace is 19 years old',c:[5500,7500],w:'Most furnaces last 15 to 20 years.'},
  {t:'Signs of past water in the basement',c:[6000,15000],w:'Grading, eavestroughs or a sump pump are the usual fixes.'},
  {t:'Older galvanized water pipes',c:[8000,15000],w:'They rust from the inside and lower water pressure.'},
  {t:'Original windows, drafty',c:[12000,20000],w:'Not urgent, but heating costs run higher.'},
  {t:'Small fixes: loose railings, old caulking, a dripping tap',c:[500,1500],w:'Normal for any home.'}
];
const HH_ISSUE_KNOB={t:'Knob-and-tube wiring in part of the house',c:[10000,25000],w:'Many insurers will not cover it until it is replaced.'};
const HH_ISSUES_CONDO=[
  {t:'Special assessment planned for garage repairs',c:[4000,12000],w:'Found in the status certificate. Every owner pays a share.'},
  {t:'Reserve fund is low, so fees will likely rise about 8% a year',c:[3000,6000],w:'Found in the status certificate. The cost shown is about 3 years of higher fees.'},
  {t:'Leaking dishwasher in the unit',c:[700,1200],w:'Found on the walk-through.'},
  {t:'Building is suing the builder over window leaks',c:[2000,8000],w:'Found in the status certificate. Results are uncertain.'}
];
const HH_PROS={house:['Walk to a GO station','Finished basement','Big backyard','New kitchen','Quiet crescent','Close to schools','Double garage'],
  condo:['Parking spot included','Locker included','Walk to the subway','Gym and party room','Big balcony','South view, lots of light','Pet friendly']};
const HH_CONS={house:['Backs onto a busy road','Needs paint and floors','One parking spot','Small bedrooms','Long commute to downtown'],
  condo:['No parking','Fees on the high side','Faces another building','Busy street below','Older finishes']};

function hhRng(seed){ let s=seed>>>0; return ()=>{ s=(s+0x6D2B79F5)>>>0; let t=Math.imul(s^(s>>>15),1|s); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }; }
function hhHash(str){ let h=2166136261; for(let i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
function hhPick(r,a){ return a[Math.floor(r()*a.length)%a.length]; }
function hhBetween(r,a,b){ return a+(b-a)*r(); }
function hhListPrice(v){ return v>=500000?Math.round(v/10000)*10000-100:Math.round(v/5000)*5000-100; }
function hhS(){ const G=hgG(); if(!G.hunt||typeof G.hunt!=='object') G.hunt={area:'york', type:'condo', seed:1, stage:'search', hist:[], runs:0}; const H=G.hunt; H.hist=H.hist||[]; return H; }
function hhSave(){ try{ hgSave(); }catch(e){} }
function hhLog(n,p){ try{ QA.log(n,p||{}); }catch(e){} }

// The buyer's own numbers, from the Afford tab
function hhBuyer(){ const G=hgG(); return {income:+G.income||0, cash:+G.down||0, debts:hgDebts(G), rate:+G.rate||HG_RATE, amort:+G.amort||25, first:!!G.first}; }
function hhComfy(){ const G=hgG(); if(!(G.income>0)) return 0; try{ const C=hgMax(G,32,40); return C.a?C.a.P:0; }catch(e){ return 0; } }

// Six practice listings for an area and type. Fixed for a given search, so coming back shows the same homes.
function hhListings(){
  const H=hhS(), A=HH_AREAS[H.area]||HH_AREAS.york, T=HH_TYPES[H.type]||HH_TYPES.condo, avg=A.p[H.type], sl=A.sl[H.type], dom=A.dom[H.type];
  const r=hhRng(hhHash(H.area+'|'+H.type+'|'+H.seed)), comfy=hhComfy(), out=[];
  const isCondo=H.type==='condo'||H.type==='ctown';
  for(let i=0;i<6;i++){
    let f=hhBetween(r,0.72,1.32);
    if(comfy>0 && i<3){ const want=comfy*hhBetween(r,0.85,1.04)/avg; f=Math.max(0.55,Math.min(1.6,want)); }
    const kind=i===4?'hot':i===5?'stale':(r()<0.25?'hot':r()<0.3?'stale':'normal');
    // Bidding-war listings are priced low to draw offers; stale ones were priced too high
    const value=avg*f*(0.97+0.06*r());
    const list=hhListPrice(kind==='hot'?value*hhBetween(r,0.86,0.93):kind==='stale'?value*hhBetween(r,1.06,1.12):value/(sl/100)*hhBetween(r,0.99,1.03));
    const sq=Math.round((T.sq[0]+(T.sq[1]-T.sq[0])*Math.min(1,Math.max(0,(f-0.6)/0.8))*hhBetween(r,0.85,1.15))/10)*10;
    const yr=Math.round(hhBetween(r,T.yr[0],T.yr[1])), beds=Math.round(hhBetween(r,T.beds[0],T.beds[1]+0.49)), baths=Math.max(1,Math.min(beds,Math.round(hhBetween(r,T.baths[0],T.baths[1]+0.49))));
    const days=kind==='hot'?Math.round(hhBetween(r,2,6)):kind==='stale'?Math.round(dom*hhBetween(r,2.2,3.5)):Math.round(dom*hhBetween(r,0.4,1.3));
    const fee=H.type==='condo'?Math.round(sq*hhBetween(r,0.72,1.02)/5)*5:H.type==='ctown'?Math.round(hhBetween(r,300,560)/5)*5:0;
    const tax=Math.round(list*A.tax/100/10)*10;
    const town=hhPick(r,A.towns), street=hhPick(r,HH_STREETS), num=Math.round(hhBetween(r,8,240)), suf=hhPick(r,HH_SUFFIX);
    const addr=H.type==='condo'?`Unit ${Math.round(hhBetween(r,3,28))}${String(Math.round(hhBetween(r,1,12))).padStart(2,'0')}, ${num} ${street} ${suf}`:`${num} ${street} ${suf}`;
    const pool=(isCondo?HH_ISSUES_CONDO:HH_ISSUES_HOUSE).slice(); if(!isCondo&&yr<1955) pool.push(HH_ISSUE_KNOB);
    const nIss=(kind==='stale'||yr<1980)?(r()<0.7?2:1):(r()<0.55?1:0), issues=[];
    for(let k=0;k<nIss;k++){ const x=pool.splice(Math.floor(r()*pool.length),1)[0]; if(x) issues.push({t:x.t,w:x.w,cost:Math.round(hhBetween(r,x.c[0],x.c[1])/100)*100}); }
    const pros=[], cons=[], P=HH_PROS[isCondo?'condo':'house'].slice(), C=HH_CONS[isCondo?'condo':'house'].slice();
    pros.push(P.splice(Math.floor(r()*P.length),1)[0], P.splice(Math.floor(r()*P.length),1)[0]); cons.push(C.splice(Math.floor(r()*C.length),1)[0]);
    const comps=[0,1,2].map(j=>({p:Math.round(value*hhBetween(r,0.95,1.05)/1000)*1000, d:Math.round(hhBetween(r,8,85)), sq:Math.round(sq*hhBetween(r,0.88,1.12)/10)*10, b:beds}));
    const others=kind==='hot'?Math.round(hhBetween(r,2,7)):0;
    out.push({i, kind, list, value:Math.round(value), sq, yr, beds, baths, days, fee, tax, town, addr, issues, pros, cons, comps, others,
      floor:Math.round(kind==='hot'?value*hhBetween(r,1.0,1.06):kind==='stale'?value*hhBetween(r,0.97,1.0):value*hhBetween(r,0.98,1.01)),
      appraise:Math.round(value*(kind==='hot'?hhBetween(r,0.97,1.02):hhBetween(r,1.0,1.05))/1000)*1000, hue:Math.round(hhBetween(r,0,360))});
  }
  return out;
}
function hhNow(){ const H=hhS(); const L=hhListings(); return (H.pick!=null&&L[H.pick])?L[H.pick]:null; }

// The money side of one home at one price: same rules as Afford and Costs
function hhMath(price, L){
  const B=hhBuyer(), H=hhS(), A=HH_AREAS[H.area], T=HH_TYPES[H.type];
  const ltt=hgLTT(price,!!A.toronto), onRef=B.first?Math.min(4000,ltt.on):0, toRef=B.first&&A.toronto?Math.min(4475,ltt.to):0;
  const fixed=2000+500+1500, lttNet=Math.max(0,ltt.on-onRef)+Math.max(0,ltt.to-toRef);
  const minD=minDownPayment(price);
  // Put in what is left after closing costs, at least the minimum
  // (the 8% sales tax on mortgage insurance is a closing cost too, and it depends on the down payment, so step down until both fit)
  const premAt=d=>{ const p=cmhcPremium(price,d); return p>0&&B.first&&B.amort>25?p+0.002:p; }, pstAt=d=>(price-d)*premAt(d)*0.08, room=B.cash-lttNet-fixed;
  let down=Math.max(minD, Math.min(price, room));
  for(let k=0;k<12&&down>minD&&down+pstAt(down)>room;k++) down=Math.max(minD, Math.floor(room-pstAt(down)));
  const prem=premAt(down), amort=prem>0&&!B.first?25:B.amort, pst=pstAt(down), closing=lttNet+fixed+pst, cashNeed=down+closing;
  const mort=(price-down)*(1+prem), pay=monthlyMortgage(mort,B.rate,amort), payQ=monthlyMortgage(mort,qualifyingRate(B.rate),amort);
  const tax=(L?L.tax:price*A.tax/100)/12, fee=L?L.fee:0, heat=T.heat||0, ins=fee>0?40:Math.max(100,price*0.0025/12);
  const inc=B.income/12, gdsQ=inc>0?(payQ+tax+heat+fee*0.5)/inc*100:999, tdsQ=inc>0?(payQ+tax+heat+fee*0.5+B.debts)/inc*100:999;
  const monthly=pay+tax+fee+heat+ins, short=Math.max(0,cashNeed-B.cash), capped=prem===0&&price>=INSURED_PRICE_CAP&&down<price*0.2;
  const fit=!(inc>0)?'unknown':(short>0||gdsQ>GDS_MAX||tdsQ>TDS_MAX||capped)?'over':(gdsQ>32||tdsQ>40)?'stretch':'fits';
  return {price, down, minD, prem, amort, mort, pay, payQ, tax, fee, heat, ins, monthly, ltt, onRef, toRef, lttNet, pst, fixed, closing, cashNeed, short, gdsQ, tdsQ, fit, left:B.cash-cashNeed};
}
const HH_FIT={fits:['Fits your budget','ok'],stretch:['A stretch','warn'],over:['Over budget','bad'],unknown:['Add your income','mute']};

// A simple drawing of each home, so the list is easy to scan
function hhArt(L,type){
  const h=L.hue, wall=`hsl(${h},22%,${type==='condo'?34:40}%)`, roof=`hsl(${(h+25)%360},18%,22%)`, win='#f6d98a';
  if(type==='condo') return `<svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="120" height="80" fill="#0f1a14"/><rect x="38" y="8" width="44" height="72" rx="2" fill="${wall}"/>${[0,1,2,3,4,5].map(y=>[0,1,2].map(x=>`<rect x="${43+x*13}" y="${13+y*11}" width="8" height="6" fill="${(x+y+L.i)%3?win:'#1c2b22'}" opacity="0.9"/>`).join('')).join('')}<rect x="10" y="40" width="22" height="40" fill="hsl(${h},10%,24%)"/><rect x="88" y="30" width="24" height="50" fill="hsl(${h},10%,26%)"/></svg>`;
  const w=type==='det'?70:type==='semi'?44:34, n=type==='det'?1:type==='semi'?2:3;
  let s=`<svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="120" height="80" fill="#0f1a14"/><rect y="70" width="120" height="10" fill="#1d3324"/>`;
  for(let k=0;k<n;k++){ const x=(120-w*n)/2+k*w; s+=`<rect x="${x+2}" y="38" width="${w-4}" height="32" fill="${wall}"/><polygon points="${x},40 ${x+w/2},${type==='det'?16:22} ${x+w},40" fill="${roof}"/><rect x="${x+w/2-5}" y="54" width="10" height="16" fill="#2a1d14"/><rect x="${x+6}" y="45" width="9" height="8" fill="${win}"/><rect x="${x+w-15}" y="45" width="9" height="8" fill="${win}"/>`; }
  return s+'</svg>';
}

// ── Screens ──
function hhRender(G){
  // The demo's sample saver has too little for any GTA home, so the practice uses friendlier sample numbers there
  try{ if(hqIsDemo() && !hhS().demoSet){ hhS().demoSet=1; G.income=Math.max(G.income||0,92000); G.down=Math.max(G.down||0,60000); } }catch(e){}
  const H=hhS(), B=hhBuyer();
  const head=`<div class="hg-card hh-intro"><div class="hg-h">Practice buying a home</div><p class="hg-p">Shop, judge a fair price, make an offer, get through the inspection and close, using your own numbers. The homes are made up, but prices, bidding and days on market follow real GTA sales from ${HH_DATA_NOTE}. No money moves.</p>${H.runs?`<div class="hg-s">Practice buys so far: <b>${H.runs}</b>${H.hist.length?`. Best grade: <b>${H.hist.map(x=>x.g).sort()[0]}</b>`:''}</div>`:''}</div>`;
  if(!(B.income>0) || !(B.cash>0)){
    return head+`<div class="hg-card"><div class="hg-h2">First, your numbers</div><p class="hg-p">The practice uses what a lender would look at. You can change these any time on the Afford tab.</p>
      <div class="hg-grid"><div class="hg-f"><label for="hh-inc">Household income before tax, a year</label><div class="hg-in"><input id="hh-inc" type="number" inputmode="decimal" min="0" step="1000" value="${G.income||''}" placeholder="e.g. 92000" onchange="hgNum('hh-inc','income')"></div></div>
      <div class="hg-f"><label for="hh-cash">Savings for the down payment and closing</label><div class="hg-in"><input id="hh-cash" type="number" inputmode="decimal" min="0" step="1000" value="${G.down||''}" placeholder="e.g. 60000" onchange="hgNum('hh-cash','down')"></div></div></div>
      <button type="button" class="hg-go" onclick="hhDemoNumbers()">Or practice with sample numbers ($92,000 income, $60,000 saved)</button></div>`;
  }
  const st=H.stage||'search';
  if(st==='view'&&hhNow()) return head+hhView();
  if(st==='offer'&&hhNow()) return head+hhOfferForm();
  if(st==='answer'&&hhNow()) return head+hhAnswer();
  if(st==='cond'&&hhNow()) return head+hhCond();
  if(st==='close'&&hhNow()) return head+hhClose();
  return head+hhSearch();
}
function hhDemoNumbers(){ const G=hgG(); G.income=92000; G.down=60000; state.grossIncome=92000; hhLog('hh_sample',{}); hhSave(); hgRender(); }
function hhSet(k,v){ const H=hhS(); H[k]=v; if(k==='area'||k==='type'){ H.pick=null; H.stage='search'; } hhSave(); hhLog('hh_search',{a:H.area,t:H.type}); hgRender(); }
function hhNew(){ const H=hhS(); H.seed=(H.seed||1)+1; H.pick=null; H.stage='search'; hhSave(); hhLog('hh_new',{}); hgRender(); }
function hhGo(stage,pick){ const H=hhS(); if(pick!=null) H.pick=pick; H.stage=stage; hhSave(); hgRender(); try{ document.getElementById('hg-tabs').scrollIntoView({block:'start',behavior:'smooth'}); }catch(e){} }

function hhSearch(){
  const H=hhS(), B=hhBuyer(), comfy=hhComfy(), A=HH_AREAS[H.area];
  const sel=(k,opts)=>`<div class="hh-chips" role="group">${opts.map(([v,l])=>`<button type="button" aria-pressed="${H[k]===v}" onclick="hhSet('${k}','${v}')">${l}</button>`).join('')}</div>`;
  const L=hhListings();
  const cards=L.map(x=>{ const M=hhMath(x.list,x), F=HH_FIT[M.fit];
    return `<button type="button" class="hh-card" onclick="hhGo('view',${x.i});hhLog('hh_view',{k:'${x.kind}',f:'${M.fit}'})">
      <div class="hh-art">${hhArt(x,H.type)}${x.kind==='hot'?'<span class="hh-flag hot">Offers on Tuesday</span>':x.days>=60?'<span class="hh-flag">On the market '+x.days+' days</span>':x.days<=7?'<span class="hh-flag new">New</span>':''}</div>
      <div class="hh-body"><b>${fmtW(x.list)}</b><span>${x.beds} bed, ${x.baths} bath, ${x.sq.toLocaleString('en-CA')} sq ft</span><span>${escHtml(x.addr)}, ${escHtml(x.town)}</span>
      <em class="hh-fit ${F[1]}">${F[0]}</em><small>About ${fmtW(M.monthly)} a month to own</small></div></button>`; }).join('');
  return `<div class="hg-card"><div class="hg-h2">Where and what</div>
      ${sel('area',Object.keys(HH_AREAS).map(k=>[k,HH_AREAS[k].n.replace(' Region','').replace('City of ','')]))}
      ${sel('type',[['condo','Condo'],['ctown','Condo townhouse'],['town','Townhouse'],['semi','Semi'],['det','Detached']])}
      <p class="hg-s">Average ${HH_TYPES[H.type].n.toLowerCase()} sold in ${A.n} in October 2026: <b>${fmtW(A.p[H.type])}</b>, at ${A.sl[H.type]}% of the asking price, after about ${A.dom[H.type]} days. ${comfy?`Your comfortable budget is about <b>${fmtW(comfy)}</b>, and you have <b>${fmtW(B.cash)}</b> saved.`:''}</p></div>
    ${L.filter(x=>hhMath(x.list,x).fit==='over').length>=4?`<div class="hg-warn hh-note">Most of these are over your budget. Try a condo, another area, or raise your savings and income on the <button type="button" class="hg-lnk" onclick="hgTab('afford')">Afford</button> tab.</div>`:''}
    <div class="hh-grid">${cards}</div>
    <button type="button" class="hg-go hh-ghost" onclick="hhNew()">Show me six different homes</button>
    <p class="hg-src">Practice listings only: made-up homes priced from ${HH_DATA_NOTE} averages. Property tax uses ${A.taxNote}. Real listings are on realtor.ca.</p>`;
}

function hhView(){
  const H=hhS(), L=hhNow(), M=hhMath(L.list,L), F=HH_FIT[M.fit], T=HH_TYPES[H.type], A=HH_AREAS[H.area], B=hhBuyer();
  const avgComp=L.comps.reduce((t,c)=>t+c.p,0)/3, ppsf=Math.round(avgComp/L.sq);
  const isCondo=H.type==='condo'||H.type==='ctown';
  const checks=(isCondo?['Ask for the status certificate and read the reserve fund study','What do the condo fees cover? Hydro, heat, water?','Any special assessments or lawsuits?','Parking and locker: owned or leased?','Rules on pets, rentals and renovations']
    :['Age of the roof, furnace and windows','Any water in the basement, ever? Look for stains','Electrical panel size and type of wiring','What did the seller pay for utilities last year?','Walk the street at night and do your commute once'])
    .map(x=>`<li>${x}</li>`).join('');
  return `<button type="button" class="hg-lnk hh-back" onclick="hhGo('search')">Back to the listings</button>
  <div class="hg-card hh-detail"><div class="hh-art big">${hhArt(L,H.type)}</div>
    <div class="hg-kick">${T.n} in ${escHtml(L.town)}</div><div class="hh-price">${fmtW(L.list)}</div>
    <div class="hg-s">${escHtml(L.addr)}. ${L.beds} bed, ${L.baths} bath, ${L.sq.toLocaleString('en-CA')} sq ft, built ${L.yr}. On the market ${L.days} day${L.days===1?'':'s'}.</div>
    <ul class="hh-pc">${L.pros.map(p=>`<li class="pro">${p}</li>`).join('')}${L.cons.map(p=>`<li class="con">${p}</li>`).join('')}</ul>
    ${L.kind==='hot'?`<div class="hg-warn hh-note"><b>The seller is holding offers until Tuesday.</b> Homes priced like this often get several offers. Expect to compete, and know that offers with conditions are weaker in a bidding war.</div>`:''}
    ${L.days>=60?`<div class="hh-note hg-note"><b>${L.days} days with no sale</b> usually means it is priced too high. Sellers here are often ready to deal.</div>`:''}</div>

  <div class="hg-card"><div class="hg-h2">What similar homes sold for</div><p class="hg-p">The best guide to a fair price. Ask your agent for these on any home you like.</p>
    <table class="hg-t">${L.comps.map((c,j)=>`<tr><td><b>Similar ${T.s} nearby</b><small>${c.b} bed, ${c.sq.toLocaleString('en-CA')} sq ft, sold ${c.d} days ago</small></td><td>${fmtW(c.p)}</td></tr>`).join('')}</table>
    <div class="hh-fair"><span>Average of these sales</span><b>${fmtW(avgComp)}</b><small>About ${fmtW(ppsf)} a square foot. This home is listed ${L.list>avgComp?fmtW(L.list-avgComp)+' above':fmtW(avgComp-L.list)+' below'} that.</small></div></div>

  <div class="hg-card"><div class="hg-h2">Your numbers at the asking price</div><em class="hh-fit ${F[1]}">${F[0]}</em>
    <table class="hg-t"><tr><td><b>Cash you need by closing</b><small>${fmtW(M.down)} down plus ${fmtW(M.closing)} in closing costs</small></td><td>${fmtW(M.cashNeed)}</td></tr>
    <tr><td><b>You have</b><small>${M.short>0?`Short by ${fmtW(M.short)}`:`${fmtW(M.left)} left over for emergencies and moving`}</small></td><td>${fmtW(B.cash)}</td></tr>
    <tr><td><b>Mortgage</b><small>${M.prem>0?`Includes ${(M.prem*100).toFixed(2)}% mortgage insurance. `:''}${B.rate}% over ${M.amort} years</small></td><td>${fmtW(M.mort)}</td></tr>
    <tr><td><b>Every month to own</b><small>Mortgage ${fmtW(M.pay)}, tax ${fmtW(M.tax)}${M.fee?`, condo fees ${fmtW(M.fee)}`:''}${M.heat?`, heat ${fmtW(M.heat)}`:''}, insurance ${fmtW(M.ins)}</small></td><td>${fmtW(M.monthly)}</td></tr>
    <tr><td><b>Lender's test</b><small>Housing ${M.gdsQ.toFixed(0)}% of income (limit 39%), all debts ${M.tdsQ.toFixed(0)}% (limit 44%), at ${qualifyingRate(B.rate).toFixed(2)}%</small></td><td>${M.gdsQ<=GDS_MAX&&M.tdsQ<=TDS_MAX?'Pass':'Fail'}</td></tr></table></div>

  <div class="hg-card"><div class="hg-h2">Questions to ask before you offer</div><ul class="hg-tips">${checks}</ul></div>
  <button type="button" class="hg-go" onclick="hhStartOffer()">Make an offer</button>`;
}
function hhStartOffer(){ const H=hhS(), L=hhNow(); H.offer={price:L.list, dep:5, fin:true, insp:true, close:60}; H.round=0; H.askedC=0; H.askedA=0; H.counter=null; H.res=null; H.trail=[]; hhLog('hh_offer_open',{k:L.kind}); hhGo('offer'); }
function hhOfferSet(k,v){ const H=hhS(); H.offer[k]=v; hhSave(); }
function hhOfferForm(){
  const H=hhS(), L=hhNow(), O=H.offer, isCondo=H.type==='condo'||H.type==='ctown';
  const ck=(k,label,help)=>`<label class="hg-chk hh-cond"><input type="checkbox" ${O[k]?'checked':''} onchange="hhOfferSet('${k}',this.checked)"><span><b>${label}</b><small>${help}</small></span></label>`;
  const M=hhMath(O.price,L), warn=M.short>0?`<div class="hg-warn hh-note">At ${fmtW(O.price)} you would need <b>${fmtW(M.cashNeed)}</b> in cash to close and you have ${fmtW(hhBuyer().cash)}. You can still practise, but in real life you could not close.</div>`:M.fit==='over'?`<div class="hg-warn hh-note">At this price a lender would likely say no: housing would be ${M.gdsQ.toFixed(0)}% of your income on the stress test (limit 39%).</div>`:'';
  return `<button type="button" class="hg-lnk hh-back" onclick="hhGo('view')">Back to the home</button>${warn}
  <div class="hg-card"><div class="hg-h2">Your offer on ${escHtml(L.addr)}</div><p class="hg-p">Asking ${fmtW(L.list)}. Similar homes sold for about ${fmtW(L.comps.reduce((t,c)=>t+c.p,0)/3)}.${H.counter?` <b>The seller countered at ${fmtW(H.counter)}.</b>`:''}</p>
    <div class="hg-grid"><div class="hg-f"><label for="hh-op">Offer price</label><div class="hg-in"><input id="hh-op" type="number" inputmode="decimal" min="0" step="1000" value="${Math.round(O.price)}" onchange="hhOfferSet('price',Math.max(0,+this.value||0));hgRender(true)"></div></div>
    <div class="hg-f"><label for="hh-dep">Deposit, % of the price</label><div class="hg-in"><input id="hh-dep" type="number" inputmode="decimal" min="0" max="20" step="0.5" value="${O.dep}" onchange="hhOfferSet('dep',Math.max(0,Math.min(20,+this.value||0)))"><span>%</span></div></div></div>
    <p class="hg-s">The deposit is paid within 24 hours and held in trust. It counts toward your down payment. In the GTA it is often about 5%.</p>
    <div class="hg-sec">Conditions (they protect you, but make your offer weaker)</div>
    ${ck('fin','Conditional on financing','5 business days for your lender to approve the mortgage and appraise the home.')}
    ${ck('insp',isCondo?'Conditional on the status certificate and a walk-through':'Conditional on a home inspection',isCondo?'Your lawyer reviews the condo\'s finances and rules within 5 days.':'5 days to get the home inspected, about $500.')}
    <div class="hg-row"><span>Closing in</span><div class="hg-seg">${[30,60,90].map(d=>`<button type="button" aria-pressed="${O.close===d}" onclick="hhOfferSet('close',${d});hgRender(true)">${d} days</button>`).join('')}</div></div></div>
  <button type="button" class="hg-go" onclick="hhSubmit()">Send the offer</button>
  <button type="button" class="hg-go hh-ghost" onclick="hhGo('view')">Not yet</button>`;
}
// The seller decides. Hot listings take the best of several offers; others accept, counter or say no.
function hhSubmit(){
  const H=hhS(), L=hhNow(), O=H.offer, el=document.getElementById('hh-op'); if(el) O.price=Math.max(0,+el.value||0);
  const dEl=document.getElementById('hh-dep'); if(dEl) O.dep=Math.max(0,Math.min(20,+dEl.value||0));
  if(!(O.price>=L.list*0.5)){ showToast('That offer is far too low to send. Try something near what similar homes sold for.'); return; }
  const conds=(O.fin?1:0)+(O.insp?1:0); H.round=(H.round||0)+1; H.trail.push({p:O.price, c:conds, d:O.dep});
  let res;
  if(L.kind==='hot'){
    const r=hhRng(hhHash(L.addr+'|bid|'+H.seed)), best=Math.round(L.floor*hhBetween(r,1.0,1.04)/1000)*1000;
    const mine=O.price*(1-0.025*conds)*(O.dep<3?0.99:1);
    res=mine>=best?{k:'won', why:`You beat ${L.others} other offers.${conds?' Your offer had conditions, which sellers dislike in a bidding war, but your price made up for it.':''}`}
      :{k:'lost', why:`The seller had ${L.others+1} offers and took one at <b>${fmtW(best)}</b>${r()<0.7?' with no conditions':''}. Your offer${conds?' had conditions and':''} was ${fmtW(Math.max(1000,best-O.price))} short.`, best};
  } else {
    const floor=L.floor*(1+0.01*conds*(L.kind==='stale'?0:0.5));
    if(O.price>=floor) res={k:'won', why:L.kind==='stale'?'The seller was glad to finally have an offer.':'The seller accepted your offer.'};
    else if(O.price>=floor*0.93 && H.round<3){ const cp=Math.max(Math.round(floor/1000)*1000, Math.round(((L.list+O.price)/2)/1000)*1000); const c=Math.min(L.list,Math.max(cp,Math.round(floor/1000)*1000)); H.counter=c; res={k:'counter', why:`The seller signed it back at <b>${fmtW(c)}</b>.`, c}; }
    else res={k:'no', why:H.round>=3?'After three rounds the seller stopped answering. Sellers lose patience too.':'The seller did not respond. Offers far below what similar homes sold for usually get ignored.'};
  }
  H.res=res; hhLog('hh_offer',{k:L.kind, r:res.k, round:H.round, conds, vs:Math.round((O.price/L.list-1)*100)});
  hhGo('answer');
}
function hhAnswer(){
  const H=hhS(), L=hhNow(), R=H.res||{}, O=H.offer;
  if(R.k==='counter') return `<div class="hg-card hg-hero"><div class="hg-kick">Round ${H.round}</div><span>The seller countered</span><b>${fmtW(R.c)}</b><p>${R.why} You offered ${fmtW(O.price)}. You can take it, offer something in between, or walk away.</p>
      <button type="button" class="hg-go" onclick="hhTakeCounter()">Accept ${fmtW(R.c)}</button><button type="button" class="hg-go hh-ghost" onclick="hhOfferSet('price',${Math.round((R.c+O.price)/2/1000)*1000});hhGo('offer')">Offer ${fmtW(Math.round((R.c+O.price)/2/1000)*1000)} instead</button><button type="button" class="hg-go hh-ghost" onclick="hhWalk('counter')">Walk away</button></div>`;
  if(R.k==='lost'||R.k==='no') return `<div class="hg-card hg-warn"><div class="hg-h2">${R.k==='lost'?'Another buyer got it':'No deal'}</div><p class="hg-p">${R.why}</p>
      <p class="hg-p"><b>What to take from this:</b> ${R.k==='lost'?'Homes priced low with an offer date usually sell above asking. Decide your true top price before offer night and do not go past it. Never drop the inspection on a home you cannot afford to fix.':'Start near what similar homes sold for, not far below. A fair first offer gets a counter; a low one gets silence.'}</p></div>
      <button type="button" class="hg-go" onclick="hhGo('search')">Back to the listings</button>${R.k==='no'?`<button type="button" class="hg-go hh-ghost" onclick="hhRetry()">Try a better offer</button>`:''}`;
  // Won
  const conds=O.fin||O.insp;
  return `<div class="hg-card hg-hero"><div class="hg-kick">Offer accepted</div><span>${conds?'You have a deal, with conditions':'You have a firm deal'}</span><b>${fmtW(O.price)}</b><p>${R.why} Your ${fmtW(O.price*O.dep/100)} deposit is due within 24 hours.${conds?' Now you have 5 days to check the home and the mortgage before it is final.':' With no conditions, the deal is firm right now.'}</p>
    <button type="button" class="hg-go" onclick="hhGo('${conds?'cond':'close'}')">${conds?'Start the 5 days':'Go to closing'}</button></div>`;
}
function hhRetry(){ const H=hhS(); H.round=Math.max(0,(H.round||1)-1); hhGo('offer'); }
function hhTakeCounter(){ const H=hhS(); H.offer.price=H.res.c; H.res={k:'won', why:'You accepted the seller\'s counter.'}; hhLog('hh_offer',{r:'took_counter'}); hhGo('answer'); }
function hhWalk(from){ const H=hhS(); hhLog('hh_walk',{from}); H.res=null; H.counter=null; showToast('You walked away. Knowing your limit is a skill.'); hhGo('search'); }

function hhCond(){
  const H=hhS(), L=hhNow(), O=H.offer, B=hhBuyer(), isCondo=H.type==='condo'||H.type==='ctown';
  const found=O.insp?L.issues:[], fix=found.reduce((t,x)=>t+x.cost,0);
  const gap=O.fin?Math.max(0,O.price-L.appraise):0, M=hhMath(O.price,L), extra=gap>0?gap:0;
  H.fix=fix; H.gap=gap;
  return `<div class="hg-card"><div class="hg-h2">Day 1 to 5: checking everything</div>
    ${O.insp?`<div class="hg-sec">${isCondo?'Status certificate and walk-through':'Home inspection ($500)'}</div>${found.length?`<table class="hg-t">${found.map(x=>`<tr><td><b>${x.t}</b><small>${x.w}</small></td><td>${fmtW(x.cost)}</td></tr>`).join('')}</table><p class="hg-s">Estimated total: <b>${fmtW(fix)}</b>.</p>`:`<p class="hg-p">Nothing serious found. That is worth $500 of peace of mind.</p>`}`:'<p class="hg-p">You skipped the inspection, so you will find out what is wrong after you move in.</p>'}
    ${O.fin?`<div class="hg-sec">Mortgage and appraisal</div><p class="hg-p">The lender's appraiser values the home at <b>${fmtW(L.appraise)}</b>.${gap>0?` That is <b>${fmtW(gap)} less</b> than your price. Lenders lend on the lower number, so you would need that much more cash.`:' That supports your price, so the mortgage is approved.'}</p>
      ${M.short+extra>0?`<div class="hg-warn hh-note">You would be <b>${fmtW(M.short+extra)}</b> short of the cash needed to close.</div>`:''}`:''}</div>
  <div class="hg-card"><div class="hg-h2">Your move</div>
    <button type="button" class="hg-go" onclick="hhFirm()">Firm up the deal${fix||gap?' as it is':''}</button>
    ${fix>0&&!H.askedC?`<button type="button" class="hg-go hh-ghost" onclick="hhAskCredit()">Ask the seller for ${fmtW(fix)} off for repairs</button>`:''}
    ${gap>0&&!H.askedA?`<button type="button" class="hg-go hh-ghost" onclick="hhAskAppraisal()">Ask the seller to come down to the appraisal</button>`:''}
    <button type="button" class="hg-go hh-ghost" onclick="hhWalkCond()">Walk away and get the deposit back</button>
    <p class="hg-s">Because your offer had conditions, walking away now costs you nothing but the inspection. Without them, you would be stuck.</p></div>`;
}
function hhAskCredit(){ const H=hhS(), L=hhNow(), r=hhRng(hhHash(L.addr+'|credit|'+H.round)); const share=L.kind==='stale'?1:L.kind==='hot'?(r()<0.4?0.5:0):(r()<0.7?0.6:0.3);
  const cut=Math.round(H.fix*share/500)*500; if(cut>0){ H.offer.price-=cut; H.credit=(H.credit||0)+cut; showToast(`The seller agreed to take ${fmtW(cut)} off. New price: ${fmtW(H.offer.price)}.`); } else showToast('The seller said no. They had other interest in the home.');
  hhLog('hh_credit',{got:cut>0, share}); H.askedC=1; hhSave(); hgRender(); }
function hhAskAppraisal(){ const H=hhS(), L=hhNow(), r=hhRng(hhHash(L.addr+'|appr')); const ok=L.kind!=='hot'&&r()<0.6;
  if(ok){ const cut=H.offer.price-L.appraise; H.offer.price=L.appraise; showToast(`The seller came down ${fmtW(cut)} to the appraised value.`); } else showToast('The seller would not move. You need the cash, or you walk away.');
  hhLog('hh_appraisal',{ok}); H.askedA=1; hhSave(); hgRender(); }
function hhWalkCond(){ hhLog('hh_walk',{from:'conditions'}); hhFinish(true); }
function hhFirm(){ hhLog('hh_firm',{}); hhGo('close'); }

function hhClose(){
  const H=hhS(), L=hhNow(), O=H.offer, B=hhBuyer(), M=hhMath(O.price,L), A=HH_AREAS[H.area];
  const gap=O.fin?Math.max(0,O.price-L.appraise):0, hidden=O.insp?0:L.issues.reduce((t,x)=>t+x.cost,0), insp=O.insp&&!(H.type==='condo'||H.type==='ctown')?500:0;
  const cashNeed=M.cashNeed+gap, short=Math.max(0,cashNeed-B.cash);
  const rows=[['Down payment',M.down+gap,gap?`Includes ${fmtW(gap)} because the appraisal came in low.`:`${(M.down/O.price*100).toFixed(1)}% of the price.`],
    ['Ontario land transfer tax',M.ltt.on-M.onRef,B.first?`${fmtW(M.ltt.on)} minus the first-time buyer refund.`:''],
    A.toronto?['Toronto land transfer tax',M.ltt.to-M.toRef,B.first?`${fmtW(M.ltt.to)} minus the first-time buyer rebate.`:'']:null,
    M.pst?['Sales tax on mortgage insurance',M.pst,'8% Ontario tax, paid in cash.']:null,
    ['Lawyer and title insurance',2000,'Typical; get two quotes.'],['Inspection and appraisal',500,''],['Adjustments and moving',1500,'Prepaid tax back to the seller, plus movers.']].filter(Boolean);
  const avgComp=L.comps.reduce((t,c)=>t+c.p,0)/3, vsValue=O.price-L.value, pctInc=B.income>0?M.monthly/(B.income/12)*100:0, cushion=B.cash-cashNeed;
  // Grade the buy
  let score=100; const notes=[];
  if(vsValue>L.value*0.03){ score-=20; notes.push(`You paid about ${fmtW(vsValue)} more than the home's market value.${L.kind==='hot'?' Bidding wars do that; decide your ceiling before offer night.':' Check what similar homes sold for before you offer, and start there.'}`); }
  else if(vsValue< -L.value*0.02){ notes.push(`You paid ${fmtW(-vsValue)} under market value. Well negotiated.`); score+=5; }
  else notes.push('You paid close to fair market value.');
  if(pctInc>40){ score-=20; notes.push(`Owning costs ${pctInc.toFixed(0)}% of your income before tax. That leaves little room for saving or surprises.`); } else if(pctInc>32){ score-=8; notes.push(`Owning costs ${pctInc.toFixed(0)}% of your income. Workable, but tight.`); } else notes.push(`Owning costs ${pctInc.toFixed(0)}% of your income. Comfortable.`);
  if(short>0){ score-=35; notes.push(`You would be ${fmtW(short)} short on closing day. In real life you could lose your deposit and be sued for the difference.`); }
  else if(cushion<5000){ score-=10; notes.push(`Only ${fmtW(cushion)} left after closing. Aim to keep at least three months of costs as a cushion.`); }
  else notes.push(`${fmtW(cushion)} left after closing for emergencies. Good.`);
  if(hidden>0){ score-=15; notes.push(`You skipped the inspection. After moving in you found: ${L.issues.map(x=>x.t.toLowerCase()).join('; ')}. About ${fmtW(hidden)} to fix.`); }
  if(H.credit) notes.push(`You got ${fmtW(H.credit)} off for repairs after the inspection.`);
  const g=score>=90?'A':score>=75?'B':score>=60?'C':'D';
  if(!H.graded){ H.graded=1; H.runs=(H.runs||0)+1; H.hist.unshift({g, p:O.price, a:H.area, t:H.type, d:todayStr()}); H.hist=H.hist.slice(0,10); try{ dqAddXp(40); }catch(e){} hhLog('hh_close',{g, k:L.kind, short:short>0, insp:!!O.insp}); hhSave(); }
  return `<div class="hg-card ${short>0?'hg-warn':'hg-hero'} hh-closecard"><div class="hg-kick">Closing day, ${O.close} days later</div><span>${short>0?'You could not close':'You got the keys'}</span><b>${fmtW(O.price)}</b><p>${escHtml(L.addr)}, ${escHtml(L.town)}. Grade: <b class="hh-grade g${g}">${g}</b></p>
    <ul class="hg-tips">${notes.map(n=>`<li>${n}</li>`).join('')}</ul></div>
  <div class="hg-card"><div class="hg-h2">Your closing statement</div><table class="hg-t">${rows.map(([n,v,w])=>`<tr><td><b>${n}</b>${w?`<small>${w}</small>`:''}</td><td>${fmtW(v)}</td></tr>`).join('')}
    <tr><td><b>Total cash on closing day</b></td><td>${fmtW(cashNeed)}</td></tr><tr><td><b>Mortgage</b><small>${B.rate}% over ${M.amort} years${M.prem>0?', with mortgage insurance':''}</small></td><td>${fmtW(M.mort)}</td></tr>
    <tr><td><b>Every month to own</b></td><td>${fmtW(M.monthly)}</td></tr></table></div>
  <button type="button" class="hg-go" onclick="hhFinish(false)">Practice another home</button>
  <button type="button" class="hg-go hh-ghost" onclick="hgTab('steps')">See the real steps to buying</button>
  <p class="hg-src">A practice run with made-up homes. Taxes and mortgage rules are real; lawyer, moving and repair costs are typical ranges. Not advice.</p>`;
}
function hhFinish(walked){ const H=hhS(); H.stage='search'; H.pick=null; H.offer=null; H.res=null; H.counter=null; H.graded=0; H.credit=0; H.fix=0; H.gap=0; H.seed=(H.seed||1)+1; if(walked) showToast('You walked away and got your deposit back. That is what conditions are for.'); hhSave(); hgRender(); }
