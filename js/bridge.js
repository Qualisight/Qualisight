/* Privacy choice (Dec 24, 2026). window.QSC: the first-visit notice and the "Count my visits" switches (privacy page, app Settings).
   qs_notrack='1' turns counting off. qs_notrack_by='you' marks a visitor's own choice (it also deletes qs_vid, and no new one is made while it lasts); any other qs_notrack (the owner, the team, ?notrack=1)
   stays on for good and its switch shows off. Do Not Track or Global Privacy Control: nothing is ever counted and no notice is shown.
   The choice: qs_consent ('ok' or 'no') and qs_consent_at (when). Runs on the home page, the app and every content page; not in embeds or frames. */
(function(){try{
var W=window,D=document;if(W.QSC)return;
function g(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function s(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}}
function dnt(){try{var n=navigator;return n.doNotTrack==='1'||W.doNotTrack==='1'||n.globalPrivacyControl===true;}catch(e){return false;}}
function bot(){return /HeadlessChrome|bot|crawl|spider/i.test(navigator.userAgent||'');}
function team(){return g('qs_notrack')==='1'&&g('qs_notrack_by')!=='you';}
function locked(){return dnt()||bot()||team();}
function counting(){return !dnt()&&!bot()&&g('qs_notrack')!=='1';}
var NOTE={on:'On. We count your visits with a random ID, never your name.',off:'Off. This browser sends no visit counts.',
dnt:'Off. Your browser asks sites not to track you, so we never count you.',team:'Off. This device is marked as the Qualisight team\'s, so it is never counted.',bot:'Off. Automated browsers are never counted.'};
function note(){return dnt()?NOTE.dnt:bot()?NOTE.bot:team()?NOTE.team:counting()?NOTE.on:NOTE.off;}
var nid=0,hooks=[],cn=null;
function paint(el){var b=el.querySelector('[role=switch]'),n=el.querySelector('.qs-cs-note');if(!b)return;
b.setAttribute('aria-checked',counting()?'true':'false');if(locked())b.setAttribute('aria-disabled','true');else b.removeAttribute('aria-disabled');
if(n){if(!n.id)n.id='qs-cs-n'+(++nid)+'-'+Math.random().toString(36).slice(2,6);b.setAttribute('aria-describedby',n.id);n.textContent=note();}}
function paintAll(){[].forEach.call(D.querySelectorAll('[data-qs-count]'),paint);}
function answer(v){s('qs_consent',v);s('qs_consent_at',new Date().toISOString());close();paintAll();}
/* on: count again. off: stop now (every tracker reads qs_notrack before each send). Never turns counting on where it is locked. */
function set(on){if(locked()){paintAll();close();return false;}if(on){s('qs_notrack',null);s('qs_notrack_by',null);}else{s('qs_notrack','1');s('qs_notrack_by','you');s('qs_vid',null);}answer(on?'ok':'no');return true;}
function close(){if(!cn)return;var f=cn.contains(D.activeElement);cn.remove();cn=null;clearInterval(tk);try{if(mo)mo.disconnect();}catch(e){}
if(f){var m=D.querySelector('main,h1');if(m){if(!m.hasAttribute('tabindex'))m.setAttribute('tabindex','-1');try{m.focus({preventScroll:true});}catch(e){}}}
hooks.forEach(function(h){try{h();}catch(e){}});}
D.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-qs-count] [role=switch]');if(!b)return;e.preventDefault();set(!counting());});
W.QSC={dnt:dnt,locked:locked,counting:counting,set:set,paintAll:paintAll,isOpen:function(){return!!cn;},onClose:function(f){hooks.push(f);}};
if(D.readyState=='loading')D.addEventListener('DOMContentLoaded',paintAll);else paintAll();

/* The notice: once per browser, never in an embed or a frame, never where counting is already off for good */
if(g('qs_consent')||locked()||/[?&]embed=1/.test(location.search)||/^\/live\//.test(location.pathname))return;try{if(W.top!==W)return;}catch(e){return;}
var home=location.pathname=='/'||location.pathname=='/index.html',st=D.createElement('style'),tk=0,lift=0,mo=null;
st.textContent='.qs-cn{position:fixed;left:0;right:0;bottom:0;z-index:420;box-sizing:border-box;margin:0;padding:.7rem .9rem calc(.7rem + env(safe-area-inset-bottom));background:#0b0d12;border-top:1px solid rgba(74,222,128,.5);color:#e8edf8;font:inherit;font-size:.9rem;line-height:1.4;text-align:left;box-shadow:0 -6px 24px rgba(0,0,0,.35);transition:transform .2s,opacity .2s}'
+'.qs-cn p{margin:0 0 .55rem;padding:0;color:#e8edf8;font-size:.9rem;line-height:1.4;font-weight:500}.qs-cn a{color:#4ade80;font-weight:700;text-decoration:underline;text-underline-offset:2px}'
+'.qs-cn-b{display:flex;gap:.5rem}.qs-cn button{flex:1 1 auto;min-height:44px;min-width:44px;margin:0;padding:0 1rem;border-radius:12px;font:inherit;font-size:.95rem;font-weight:700;line-height:1.2;cursor:pointer;border:1px solid #4ade80;background:#4ade80;color:#0b0d12}'
+'.qs-cn button.qs-cn-no{background:transparent;color:#e8edf8;border-color:rgba(232,237,248,.5)}.qs-cn a:focus-visible,.qs-cn button:focus-visible{outline:2px solid #fff;outline-offset:2px}'
+'.qs-cn.away{visibility:hidden;opacity:0;transition:transform .2s,opacity .2s,visibility 0s .2s}'
+'@media(min-width:701px){.qs-cn{left:auto;right:16px;bottom:16px;max-width:380px;border:1px solid rgba(74,222,128,.5);border-radius:14px;padding:.85rem 1rem}.qs-cn button{flex:0 0 auto}}'
+'@media(prefers-reduced-motion:reduce){.qs-cn,.qs-cn.away{transition:none}}';
/* Bars it sits above (the app tab bar, the home page "Start free" bar, a page's own result bar, the content-page bridge bar) */
var BARS='#mobile-nav,#lp-sticky,.qbar,#sticky,.qsb-bar.on';
/* What it never covers: on the home page the hero calculator and its buttons, elsewhere a page's own form fields and the bridge card button.
   While one of them is under it, or someone is typing, or a full-screen step (sign-up, onboarding, a policy) is open, it steps out of the way. */
var AVOID=home?'#landing-page .lp-hook,#landing-page .lp-try,#landing-page .lp-hero-actions':'input:not([type=hidden]),select,textarea,.qsb-go,[data-qs-count]';
function tools(){var TOOLS=[];if(!home)[].forEach.call(D.querySelectorAll('input:not([type=hidden]),select,textarea'),function(i){var t=i.closest('.card,section,aside')||i.closest('form');if(t&&TOOLS.indexOf(t)<0&&!(cn&&cn.contains(t)))TOOLS.push(t);});return TOOLS;}
var COVER='#auth-screen,#onboarding-overlay,.tos-overlay.open,#qs-boot,.ai-panel';
function top_(b,r){var x=Math.max(1,Math.min(innerWidth-2,r.left+r.width/2)),y=Math.max(1,Math.min(innerHeight-2,r.top+r.height/2)),l=D.elementsFromPoint?D.elementsFromPoint(x,y):[];
for(var i=0;i<l.length;i++){if(cn.contains(l[i]))continue;return b.contains(l[i]);}return false;}
function vis(el){if(!el)return false;var c=getComputedStyle(el);return c.display!='none'&&c.visibility!='hidden'&&+c.opacity>0;}
function place(){if(!cn)return;var H=innerHeight,L=0;
[].forEach.call(D.querySelectorAll(BARS),function(b){if(cn.contains(b)||!vis(b))return;var r=b.getBoundingClientRect();if(r.height>0&&r.top<H-1&&r.bottom>=H-2&&H-r.top<H/2&&top_(b,r))L=Math.max(L,H-r.top);});
if(L!=lift){lift=L;cn.style.transform=L?'translateY(-'+Math.round(L)+'px)':'';}
var r=cn.getBoundingClientRect(),away=false,a=D.activeElement;
if(!cn.contains(a)){
if(a&&/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)&&a.type!='checkbox'&&a.type!='radio'&&a.type!='range')away=true;
if(!away)[].some.call(D.querySelectorAll(COVER),function(o){var c=getComputedStyle(o);return away=c.display!='none'&&c.visibility!='hidden'&&o.getBoundingClientRect().height>0;});
if(!away){var list=tools().concat([].slice.call(D.querySelectorAll(AVOID)));for(var i=0;i<list.length&&i<200&&!away;i++){var el=list[i];if(cn.contains(el))continue;var q=el.getBoundingClientRect();
if(q.height>0&&q.width>0&&q.bottom>r.top+2&&q.top<r.bottom-2&&q.right>r.left&&q.left<r.right&&vis(el))away=true;}}}
if(away!=cn.classList.contains('away')){cn.classList.toggle('away',away);if(away)cn.setAttribute('aria-hidden','true');else cn.removeAttribute('aria-hidden');}}
var pend=0;function soon(){if(!pend){pend=1;requestAnimationFrame(function(){pend=0;place();});}}
function show(){if(cn||g('qs_consent')||locked()||!D.body)return;
cn=D.createElement('div');cn.className='qs-cn';cn.id='qs-cn';cn.setAttribute('role','region');cn.setAttribute('aria-label','Privacy choice');
cn.innerHTML='<p>We count visits with a random ID to improve Qualisight. No ads, no tracking across sites. <a href="/privacy/">Privacy</a></p><div class="qs-cn-b"><button type="button" class="qs-cn-ok">OK</button><button type="button" class="qs-cn-no">Don\'t count me</button></div>';
cn.querySelector('.qs-cn-ok').addEventListener('click',function(){answer('ok');});
cn.querySelector('.qs-cn-no').addEventListener('click',function(){set(false);});W.QSC.place=soon;
D.head.appendChild(st);D.body.insertBefore(cn,D.body.firstChild);place();
addEventListener('scroll',soon,{passive:true,capture:true});addEventListener('resize',soon);D.addEventListener('focusin',soon);D.addEventListener('focusout',function(){setTimeout(soon,60);});
tk=setInterval(place,400);
/* a bar that appears or a step that opens moves it at once, not on the next tick */
try{if(W.MutationObserver){mo=new MutationObserver(function(l){for(var i=0;i<l.length;i++){if(!cn||!cn.contains(l[i].target)){soon();return;}}});mo.observe(D.body,{attributes:true,attributeFilter:['class','style','hidden','open'],subtree:true});}}catch(e){}}
/* The home page waits until the page or the app has decided what to show (a returning visitor sees a short loader first) */
var tries=0;function go(){if(g('qs_consent')||locked())return;if(home&&D.documentElement.classList.contains('qs-returning')&&++tries<40)return setTimeout(go,400);show();}
if(D.readyState=='loading')D.addEventListener('DOMContentLoaded',go);else go();
}catch(e){}})();
/* Bridge: a card and a phone bar on content pages, matched to the page topic, leading readers into the app.
   Anonymous counts only (br_view, br_tap, br_close, br_calc). Nothing typed is sent. Fails silently. */
(function(){try{
var W=window,D=document,P=location.pathname,slug=P.split('/').filter(Boolean)[0]||'';
/* the renewal page carries its own plan into the app (qs_renew_plan, on its own links) and its readers already own a home */
if(!slug||/[?&]embed=1/.test(location.search)||/renewal/.test(slug))return;try{if(W.top!==W)return;}catch(e){return;}
var T=[['pay',/^(gst|ccb|cpp-oas|ontario-trillium|(january|february|march)-2027-pay|canada-workers|canada-disability|ei-max|tax-refund)/],['debt',/debt|credit-card|line-of-credit|proposal|bank-of-canada/],['invest',/earnings|heatmap|tsx|tfsa|money-limits|prescribed|rrsp|hbp/],['home',/mortgage|down-payment|land-transfer|buy-a-home|fhsa/],['budget',/budget|transactions|alternatives|monarch|no-spend|emergency|broke|rent-can|cpp-ei|carbon|^t4|^tax-|file-taxes|year-end|ai-money/]],kind='';
for(var i=0;i<T.length&&!kind;i++)if(T[i][1].test(slug))kind=T[i][0];if(!kind)return;
var rr=/rrsp|hbp/.test(slug),fh=/fhsa/.test(slug);
var HREF='/?'+(kind=='budget'?'demo=1&':'')+'utm_source=organic&utm_campaign='+{pay:'budget',debt:'debt',budget:'budget',invest:rr?'rrsp_tfsa':'tfsa',home:fh?'fhsa_home':'home'}[kind]+'_bridge&utm_content='+slug;
/* the same anonymous row the page's pg_view sends */
var ok=true,vid='anon',sid='anon',n=0,sent={},KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJzanlxZWNuZWVwdGxmcnN5ZXNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1MDAwOTgsImV4cCI6MjA5MjA3NjA5OH0.Vth0k_1aQvfTCP6H9UaDXJvGMqZlIAexB7WPh4CIKNM';
try{if(localStorage.getItem('qs_notrack')==='1')ok=false;vid=localStorage.getItem('qs_vid')||vid;sid=sessionStorage.getItem('qs_tab')||sid;}catch(e){}
if(/HeadlessChrome|bot|crawl|spider/i.test(navigator.userAgent||''))ok=false;
/* Do Not Track or Global Privacy Control: never counted */
try{var nv=navigator;if(nv.doNotTrack==='1'||W.doNotTrack==='1'||nv.globalPrivacyControl===true)ok=false;}catch(e){ok=false;}
function ev(name,where){if(!ok||(W.QSC&&!QSC.counting())||sent[name+where]||n>8)return;sent[name+where]=1;n++;
try{fetch('https://bsjyqecneeptlfrsyesf.supabase.co/rest/v1/site_events',{method:'POST',keepalive:true,headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({vid:vid,sid:sid,name:name,props:{slug:slug,kind:kind,where:where,p:P}})}).catch(function(){});}catch(e){}}
/* the next payment date, only when the page's own heading names it */
var h1=D.querySelector('h1'),days=-1,when='';
if(kind=='pay'&&h1){var m=/next one is ([A-Z][a-z]+) (\d{1,2})\b/.exec(h1.textContent);if(m){var t=new Date();t.setHours(0,0,0,0);var d=new Date(m[1]+' '+m[2]+', '+t.getFullYear());if(d>0){if(d<t)d.setFullYear(d.getFullYear()+1);days=Math.round((d-t)/864e5);when=m[1]+' '+(+m[2]);}}}
var BEN={gst:'GST payment',ccb:'CCB payment',cpp:'CPP or OAS payment',ontario:'Trillium payment',canada:/workers/.test(slug)?'workers benefit payment':'disability benefit payment',ei:'EI payment',tax:'tax refund'}[slug.split('-')[0]]||'next payment';
var DN=days==1?'1 day':days+' days',DL=days==0?'Your '+BEN+' lands today.':days>0?DN+' until your '+BEN+' on '+when+'.':'';
var C={
pay:[DL?'See what is safe to spend until it lands.':'See what is safe to spend until your '+BEN+' lands.','Type your pay and your bills. Qualisight gives you one safe amount to spend each day.','Find my safe amount','Budgeting is free forever. No bank login, no card.',days>0?DN+' to your '+BEN+'.':'Plan your next payment free.','Plan it'],
debt:['Your debt is charging you every day.','Save your plan in Qualisight and watch your debt-free date move closer each time you pay.','Show my debt-free date','Debt payoff is free forever. No bank login, no card.','Your debt costs you every day.','See my date'],
budget:['Try it with sample numbers in 10 seconds, no sign-up.','The demo opens a full budget and debt plan with made-up numbers. Look around, then start your own if you like it.','Open the demo','Budgeting and debt payoff are free forever. No bank login.','Try a sample budget, no sign-up.','Open demo'],
invest:['Track your '+(rr?'RRSP, TFSA':'TFSA')+' and see your net worth in one place.','Add what you hold in each account and see it next to your cash and debts on one screen.','Start my 30 free days','Investment tracking is Premium: free for 30 days, then CA$12 a month. Budgeting and debt payoff are free forever. No card to start.','Track your '+(rr?'RRSP':'TFSA')+': 30 days free.','Try it'],
home:['See the month you could get your keys.','Put your savings, '+(fh?'FHSA, ':'')+'down payment and what the bank needs to see on one road home.','Map my road home','The road home is free, like budgeting and debt payoff. No bank login, no card.','See the month you could buy.','See it']}[kind];
var JOIN=kind=='budget'||kind=='debt';
var G='var(--green)',M='var(--muted)',st=D.createElement('style');
st.textContent='.qsb{margin:1.6rem 0;padding:1.1rem;border:1px solid rgba(74,222,128,.35);border-radius:16px;background:var(--surface);color:var(--text)}.qsb h2{margin:0 0 .35rem;font-size:1.2rem;line-height:1.3}.qsb p{margin:.3rem 0;color:#c4ccdb}.qsb .qsb-d,.qsb .qsb-w{color:'+G+';font-weight:700}.qsb small{display:block;margin-top:.55rem;color:'+M+';font-size:.84rem}.qsb-go,.qsb-bar a{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 1.2rem;border-radius:12px;background:'+G+';color:#0b0d12;font-weight:700;text-decoration:none;margin-top:.75rem}.qsb a:focus-visible,.qsb-bar a:focus-visible,.qsb-bar button:focus-visible{outline:2px solid #fff;outline-offset:2px}.qsb-f{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-top:.7rem}.qsb-l{display:block;font-size:.84rem;color:#aeb8cb;font-weight:600;margin-bottom:.25rem}.qsb-in{display:flex;align-items:center;gap:.25rem;min-height:46px;padding:0 .65rem;background:#0e121a;border:1px solid var(--border);border-radius:10px}.qsb-in:focus-within{outline:2px solid '+G+';outline-offset:1px}.qsb-in em{font-style:normal;color:'+M+'}.qsb-in input{flex:1;min-width:0;width:100%;min-height:44px;border:0;background:none;color:inherit;font:inherit;font-weight:600;outline:0}.qsb-o{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;margin-top:.7rem}.qsb-o div{padding:.55rem .6rem;border:1px solid rgba(251,146,60,.35);border-radius:12px;background:rgba(251,146,60,.07)}.qsb-o b{display:block;color:#fb923c;font-size:1.2rem;font-variant-numeric:tabular-nums;white-space:nowrap}.qsb-o span{font-size:.8rem;color:'+M+'}.qsb-o.ex b{color:#fdba74}.qsb .qsb-w.ex{color:'+M+';font-weight:400}.qsb-bar{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;align-items:center;gap:.5rem;padding:.5rem .3rem calc(.5rem + env(safe-area-inset-bottom)) .9rem;background:rgba(11,13,18,.97);border-top:1px solid rgba(74,222,128,.35);color:var(--text);transform:translateY(110%);visibility:hidden;transition:transform .25s,visibility 0s .25s}.qsb-bar.on{transform:none;visibility:visible;transition:transform .25s}.qsb-bar p{flex:1;min-width:0;margin:0;font-size:.92rem;font-weight:600;line-height:1.3}.qsb-bar a{margin:0;min-height:44px;padding:0 1rem;white-space:nowrap}.qsb-bar button{flex:none;width:44px;height:44px;border:0;background:none;color:'+M+';font-size:1.5rem;cursor:pointer;border-radius:10px}@media(max-width:420px){.qsb-f{grid-template-columns:1fr}.qsb-go{width:100%}}@media(min-width:701px){.qsb-bar{display:none}}@media(prefers-reduced-motion:reduce){.qsb-bar,.qsb-bar.on{transition:none}}';
D.head.appendChild(st);
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';';});}
var OFFER='.ptry,.inv,.demob,.qnext,.cta,.dv-cta,.qs-plan',APP='a[href^="/?"],a[href="/"]';
function app(el){return!!el.querySelector(APP);}
function low(el){return el.getBoundingClientRect().top>innerHeight+40;}
function boxed(el){for(el=el.parentElement;el&&!el.contains(h1);el=el.parentElement){var c=getComputedStyle(el);if(parseFloat(c.borderTopWidth)||c.backgroundColor!='rgba(0, 0, 0, 0)')return true;}return false;}
function solo(el){while(el.previousElementSibling&&/^(STYLE|SCRIPT|LINK)$/.test(el.previousElementSibling.tagName))el=el.previousElementSibling;return!el.previousElementSibling;}
/* The card goes before a section heading after the answer, climbing out of wrappers that start with it: the first one that is
   below the screen (so nothing the reader sees moves) and at least 500px from the page's own app offers (so offers never stack).
   If the page already has its own topic offer near the top (a try-it box, a stock or demo offer), it gets no card. */
var spot=null,ex=null,Y=function(el){return el.getBoundingClientRect().top+scrollY;},offs=[].filter.call(D.querySelectorAll(OFFER),app);
if(h1){var hs=D.querySelectorAll('h2');for(var i=0;i<hs.length&&!spot&&!ex;i++){var h=hs[i];if(!(h1.compareDocumentPosition(h)&4)||h.closest('aside,details,footer,nav,table,form,'+OFFER)||boxed(h))continue;
var nd=h;while(nd.parentElement&&!nd.parentElement.contains(h1)&&solo(nd))nd=nd.parentElement;
var y=Y(nd),far=true;offs.forEach(function(o){var t=Y(o),b=t+o.offsetHeight;if(!ex&&b<=y&&o.matches('.ptry,.inv,.demob'))ex=o;if(y-b<500&&t-y<800)far=false;});
if(!ex&&far&&low(nd))spot=nd;}}
if(!spot&&!ex)ex=offs[0]||null;
var card=null;
if(spot){card=D.createElement('aside');card.className='qsb';card.setAttribute('aria-labelledby','qsb-h');
var calc=kind=='debt'&&!D.querySelector('input:not([type=checkbox]):not([type=radio]):not([type=search]):not([type=hidden]),select');
card.innerHTML=(DL?'<p class="qsb-d">'+esc(DL)+'</p>':'')+'<h2 id="qsb-h">'+esc(C[0])+'</h2>'+(calc?'<p>Type what you owe to see what the interest costs you now.</p><div class="qsb-f"><label><span class="qsb-l">I owe</span><span class="qsb-in"><em>$</em><input id="qsb-owe" inputmode="decimal" autocomplete="off" placeholder="5,000"></span></label><label><span class="qsb-l">Interest rate</span><span class="qsb-in"><input id="qsb-rate" inputmode="decimal" autocomplete="off" value="20.99"><em>%</em></span></label></div><div id="qsb-o" aria-live="polite"></div><p class="qsb-w" id="qsb-w"></p>':'<p>'+esc(C[1])+'</p>')+'<a class="qsb-go" href="'+HREF+'">'+esc(C[2])+'</a><small>'+esc(C[3])+(calc?' Nothing you type here leaves this page.':'')+'</small>';
spot.parentNode.insertBefore(card,spot);
if(calc){var O=D.getElementById('qsb-o'),Wn=D.getElementById('qsb-w'),typed=0;
/* a typed number, or NaN when empty, negative or not a number (the same rules as the home page box: up to $5,000,000 and 60%) */
var num=function(id,max){var t=String(D.getElementById(id).value).replace(/[\s,$%]/g,'');if(!/^(\d+\.?\d*|\.\d+)$/.test(t))return NaN;var v=parseFloat(t);return v>max?NaN:v;};
var $$=function(x,c){return'$'+(Math.round(x*(c?100:1))/(c?100:1)).toLocaleString('en-CA',{minimumFractionDigits:c,maximumFractionDigits:c});};
var upd=function(){var b=num('qsb-owe',5e6),r=num('qsb-rate',60),e=!(b>0&&r>=0);if(e){b=5000;r=r>=0?r:20.99;}var y=Math.round(b*r)/100;
O.className='qsb-o'+(e?' ex':'');O.innerHTML='<div><b>'+$$(y/365,2)+'</b><span>a day</span></div><div><b>'+$$(y/12,0)+'</b><span>a month</span></div><div><b>'+$$(y,0)+'</b><span>a year</span></div>';
Wn.className='qsb-w'+(e?' ex':'');Wn.textContent=e?'Example: $5,000 at '+r+'%. Type your balance above.':r==0?'No interest. Every dollar you pay comes off the debt. See the month you could be done.':'Every extra dollar you pay cuts this. See the month you could be done.';};
['qsb-owe','qsb-rate'].forEach(function(id){D.getElementById(id).addEventListener('input',function(){if(!typed++)ev('br_calc','card');upd();});});upd();}
card.querySelector('.qsb-go').addEventListener('click',function(){ev('br_tap','card');});
}
/* Dec 29, 2026: budget and debt pages can start an account right here. The email is kept in this tab only (sessionStorage)
   and the home page opens account creation with it filled in. Nothing is sent from this page. The box goes in the card, or,
   on a page that has its own offer instead of a card, at the end of that page's last app offer. */
if(JOIN){var host=card,where='card';if(!host){var cs=[].filter.call(D.querySelectorAll('.cta'),app);host=cs[cs.length-1]||null;where='cta';}
if(host&&!D.getElementById('qsb-em')){var js2=D.createElement('style');
js2.textContent='.qsb-j{margin-top:.9rem;padding-top:.8rem;border-top:1px solid rgba(255,255,255,.1);text-align:left;flex-basis:100%;width:100%}.qsb-j .qsb-l{display:block;font-weight:700;font-size:1rem;margin-bottom:.4rem;color:var(--text)}.qsb-jr{display:flex;gap:.5rem;flex-wrap:wrap}.qsb-jr input{flex:1 1 12rem;min-width:0;min-height:46px;padding:0 .8rem;border-radius:10px;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.25);color:var(--text);font:inherit;font-size:16px}.qsb-jr input:focus-visible{outline:2px solid var(--green);outline-offset:2px}.qsb-jr button{flex:0 0 auto;min-height:46px;padding:0 1.1rem;border-radius:10px;border:1px solid var(--green);background:transparent;color:var(--green);font:inherit;font-weight:700;cursor:pointer}.qsb-j .qsb-je{margin:.4rem 0 0;color:#fca5a5;font-size:.9rem;min-height:0}.qsb-j .qsb-je:empty{margin:0}.qsb-jr button:focus-visible{outline:2px solid #fff;outline-offset:2px}.qsb-j small{display:block;margin-top:.55rem;color:var(--muted);font-size:.84rem}';D.head.appendChild(js2);
var jf=D.createElement('form');jf.className='qsb-j';jf.noValidate=true;
jf.innerHTML='<label class="qsb-l" for="qsb-em">Or start your own free account</label><div class="qsb-jr"><input id="qsb-em" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="you@example.com" aria-describedby="qsb-je"><button type="submit">Continue</button></div><p class="qsb-je" id="qsb-je" role="alert"></p><small>Next you pick a password. Your email is not sent anywhere until you do.</small>';
host.appendChild(jf);
var je=jf.querySelector('.qsb-je'),jm=jf.querySelector('input'),jt=0;
jm.addEventListener('input',function(){je.textContent='';jm.removeAttribute('aria-invalid');if(!jt++)ev('br_join_type',where);});
jf.addEventListener('submit',function(e){e.preventDefault();var v=String(jm.value||'').trim().toLowerCase();
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)||v.length>200){je.textContent='Check your email address. It needs an @ and a dot, like you@example.com.';jm.setAttribute('aria-invalid','true');jm.focus();return;}
try{sessionStorage.setItem('qs_join_email',v);}catch(x){}ev('br_join',where);
setTimeout(function(){location.href='/?signup=1&utm_source=organic&utm_campaign='+kind+'_join&utm_content='+slug;},120);});}}
/* seen: the card, or the page's own offer where no card was added */
var wt=card||ex,vis={},bar=null,shown=0,t0=Date.now(),nid=0;
var IO=W.IntersectionObserver,cb=function(es){es.forEach(function(e){vis[e.target.qsbId]=e.isIntersecting;if(e.target===wt&&e.intersectionRatio>=.5)ev('br_view',card?'card':'page');});sync();};
var io=IO&&new IO(cb,{threshold:[0,.5]}),band=IO&&new IO(cb,{rootMargin:'-'+Math.max(0,innerHeight-90)+'px 0px 0px 0px'});
function obs(el,o){if(o&&el&&!el.qsbId){el.qsbId=++nid;o.observe(el);}}
obs(wt,io);if(ex)ex.addEventListener('click',function(e){if(e.target.closest(APP))ev('br_tap','page');});
/* phone bar: after the first screen or 8 seconds. Hidden while the card, an offer or the footer is on screen, while one of the
   page's own controls or notices is where the bar would sit, and while typing. Closed for 7 days. */
var mq=W.matchMedia&&W.matchMedia('(max-width:700px)'),cl=0;
try{cl=Date.now()-(+localStorage.getItem('qs_br_x')||0)<7*864e5;}catch(e){}
if(mq&&!cl&&!D.querySelector('.qbar,#sticky')){bar=D.createElement('div');bar.className='qsb-bar';bar.setAttribute('role','region');bar.setAttribute('aria-label','Qualisight');
bar.innerHTML='<p>'+esc(C[4])+'</p><a href="'+HREF+'">'+esc(C[5])+'</a><button type="button" aria-label="Close">&times;</button>';D.body.appendChild(bar);
bar.querySelector('a').addEventListener('click',function(){ev('br_tap','bar');});
bar.querySelector('button').addEventListener('click',function(){ev('br_close','bar');try{localStorage.setItem('qs_br_x',''+Date.now());}catch(e){}bar.remove();bar=null;});
[].forEach.call(D.querySelectorAll(OFFER+',footer'),function(el){obs(el,io);});[].slice.call(D.querySelectorAll('.warn,input:not([type=hidden]),select,textarea,button'),0,150).forEach(function(el){if(!bar.contains(el)&&!(el.closest&&el.closest('#qs-cn')))obs(el,band);});
addEventListener('scroll',sync,{passive:true});D.addEventListener('focusin',sync);D.addEventListener('focusout',function(){setTimeout(sync,50);});setTimeout(sync,8100);if(W.QSC)QSC.onClose(function(){setTimeout(sync,60);});}
function fixedLow(){var l=D.elementsFromPoint?D.elementsFromPoint(innerWidth/2,innerHeight-30):[D.elementFromPoint(innerWidth/2,innerHeight-30)],el=null;for(var i=0;i<l.length;i++){if(!(l[i]&&l[i].closest&&l[i].closest('#qs-cn'))){el=l[i];break;}}for(;el&&el!=D.body;el=el.parentElement){var p=getComputedStyle(el).position;if(p=='fixed'||p=='sticky')return true;}return false;}
var tm;function want_(){var a=D.activeElement,c=false;for(var k in vis)if(vis[k])c=true;return mq.matches&&!(a&&/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))&&!c&&(scrollY>innerHeight||Date.now()-t0>8000);}
sync.ok=function(){return want_()&&!fixedLow();};
function sync(){if(!bar)return;var on=bar.classList.contains('on'),want=want_();
clearTimeout(tm);if(want&&!on)tm=setTimeout(function(){if(bar&&sync.ok()){bar.classList.add('on');bar.setAttribute('aria-hidden','false');try{if(W.QSC&&QSC.place)QSC.place();}catch(e){}if(!shown++)ev('br_view','bar');}},350);else if(!want&&on){bar.classList.remove('on');bar.setAttribute('aria-hidden','true');}}
}catch(e){}})();
