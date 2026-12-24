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
function ev(name,where){if(!ok||sent[name+where]||n>8)return;sent[name+where]=1;n++;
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
card.querySelector('.qsb-go').addEventListener('click',function(){ev('br_tap','card');});}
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
[].forEach.call(D.querySelectorAll(OFFER+',footer'),function(el){obs(el,io);});[].slice.call(D.querySelectorAll('.warn,input:not([type=hidden]),select,textarea,button'),0,150).forEach(function(el){if(!bar.contains(el))obs(el,band);});
addEventListener('scroll',sync,{passive:true});D.addEventListener('focusin',sync);D.addEventListener('focusout',function(){setTimeout(sync,50);});setTimeout(sync,8100);}
function fixedLow(){var el=D.elementFromPoint(innerWidth/2,innerHeight-30);for(;el&&el!=D.body;el=el.parentElement){var p=getComputedStyle(el).position;if(p=='fixed'||p=='sticky')return true;}return false;}
var tm;function want_(){var a=D.activeElement,c=false;for(var k in vis)if(vis[k])c=true;return mq.matches&&!(a&&/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))&&!c&&(scrollY>innerHeight||Date.now()-t0>8000);}
sync.ok=function(){return want_()&&!fixedLow();};
function sync(){if(!bar)return;var on=bar.classList.contains('on'),want=want_();
clearTimeout(tm);if(want&&!on)tm=setTimeout(function(){if(bar&&sync.ok()){bar.classList.add('on');bar.setAttribute('aria-hidden','false');if(!shown++)ev('br_view','bar');}},350);else if(!want&&on){bar.classList.remove('on');bar.setAttribute('aria-hidden','true');}}
}catch(e){}})();
