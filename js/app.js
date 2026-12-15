// Qualisight app.js: moved out of index.html on 2026-12-08 so the page HTML stays small for search crawlers.
// Loaded with a normal (blocking) <script src> at the same spot, so it runs in exactly the same order as before.

// ══════════════════════════════════════════
// STATE
// ══════════════════════════════════════════
// ══════════════════════════════════════════
// DEMO STATE - pre-loaded Canadian sample data
// ══════════════════════════════════════════
const DEMO_STATE = {
  income: [
    {name:'Salary (Bi-weekly)', actual:3200},
    {name:'Freelance Work',     actual:650},
    {name:'TFSA Dividends',     actual:150},
  ],
  budgets: [
    {cat:'Rent/Mortgage',    goal:1400},
    {cat:'Food & Groceries', goal:500},
    {cat:'Utilities',        goal:150},
    {cat:'Transportation',   goal:300},
    {cat:'Entertainment',    goal:150},
    {cat:'Shopping',         goal:120},
    {cat:'Insurance',        goal:220},
    {cat:'Debt Payment',     goal:700},
    {cat:'Other',            goal:150},
  ],
  bills: [{id:'bdemo1',cat:'Rent/Mortgage',name:'Rent',amt:1400},{id:'bdemo2',cat:'Utilities',name:'Phone Bill',amt:65},{id:'bdemo3',cat:'Other',name:'Gym membership',amt:40}],
  expenses: [
    {cat:'Rent/Mortgage',    name:'Rent',              actual:1400, billId:'bdemo1'},
    {cat:'Food & Groceries', name:'Groceries',         actual:340},
    {cat:'Food & Groceries', name:'Restaurants',       actual:120},
    {cat:'Utilities',        name:'Phone Bill',        actual:65, billId:'bdemo2'},
    {cat:'Utilities',        name:'Internet',          actual:55},
    {cat:'Entertainment',    name:'Spotify + Netflix', actual:28},
    {cat:'Entertainment',    name:'Nights Out',        actual:87},
    {cat:'Shopping',         name:'Clothing',          actual:94},
    {cat:'Transportation',   name:'Gas',               actual:95},
    {cat:'Transportation',   name:'Parking',           actual:40},
    {cat:'Insurance',        name:'Car Insurance',     actual:215},
    {cat:'Debt Payment',     name:'TD Credit Card',    actual:200, debtName:'TD Credit Card'},
    {cat:'Debt Payment',     name:'Student LOC',       actual:250, debtName:'Student Line of Credit'},
  ],
  yearly: [
    {cat:'Salary',           type:'Income',     monthly:[3200,3200,3200,3200,3200,3200,3200,3200,3200,3200,3200,3200]},
    {cat:'Freelance',        type:'Income',     monthly:[400,650,800,0,500,650,0,300,700,550,0,900]},
    {cat:'TFSA Dividends',   type:'Income',     monthly:[0,0,150,0,0,150,0,0,150,0,0,150]},
    {cat:'Rent',             type:'Expense',    monthly:[1400,1400,1400,1400,1400,1400,1400,1400,1400,1400,1400,1400]},
    {cat:'Food & Dining',    type:'Expense',    monthly:[480,520,460,550,490,570,440,510,480,530,460,620]},
    {cat:'Debt Payments',    type:'Expense',    monthly:[677,677,677,677,677,677,677,677,677,677,677,677]},
    {cat:'TFSA Contribution',type:'Investment', monthly:[400,400,400,400,400,400,400,400,400,400,400,400]},
    {cat:'Emergency Fund',   type:'Investment', monthly:[200,200,200,200,200,200,200,200,200,200,200,200]},
  ],
  debts: [
    {
      name: 'TD Credit Card',
      type: 'credit_card',
      balance: 3240,
      origBalance: 4800,
      min: 65,
      rate: 19.99,
      transactions: [
        { type:'payment', amount:200, date:'2026-04-01', note:'Budget payment', balance:3240 },
        { type:'charge',  amount:87,  date:'2026-03-28', note:'Restaurants',   balance:3440 },
        { type:'payment', amount:200, date:'2026-03-01', note:'Budget payment', balance:3353 },
        { type:'payment', amount:200, date:'2026-02-01', note:'Budget payment', balance:3553 },
        { type:'charge',  amount:120, date:'2026-01-18', note:'Shopping',       balance:3753 },
        { type:'payment', amount:180, date:'2026-01-03', note:'Budget payment', balance:3633 },
      ],
    },
    {
      name: 'Student Line of Credit',
      type: 'loc',
      balance: 8400,
      origBalance: 12000,
      min: 120,
      rate: 6.45,
      transactions: [
        { type:'payment', amount:250, date:'2026-04-01', note:'Monthly payment', balance:8400 },
        { type:'payment', amount:250, date:'2026-03-01', note:'Monthly payment', balance:8650 },
        { type:'payment', amount:250, date:'2026-02-01', note:'Monthly payment', balance:8900 },
        { type:'payment', amount:200, date:'2026-01-01', note:'Monthly payment', balance:9100 },
      ],
    },
    {
      name: 'Car Loan',
      type: 'car_loan',
      balance: 11200,
      origBalance: 18000,
      min: 312,
      rate: 7.9,
      transactions: [
        { type:'payment', amount:312, date:'2026-04-15', note:'Auto-payment', balance:11200 },
        { type:'payment', amount:312, date:'2026-03-15', note:'Auto-payment', balance:11512 },
        { type:'payment', amount:312, date:'2026-02-15', note:'Auto-payment', balance:11824 },
        { type:'payment', amount:312, date:'2026-01-15', note:'Auto-payment', balance:12136 },
      ],
    },
  ],
  portfolio: [
    {ticker:'XEQT', type:'ETF', shares:42, cost:26.10, price:28.74},
    {ticker:'VFV', type:'ETF', shares:15, cost:118.20, price:134.50},
    {ticker:'AAPL', type:'Stocks', shares:8, cost:172.40, price:196.20},
    {ticker:'BTC', type:'Crypto', shares:0.08, cost:54000, price:87400},
    {ticker:'RY.TO', type:'Stocks', shares:12, cost:128.60, price:141.30},
  ],
  allocations: [], // legacy
  accounts: [
    {
      id:'acc-1', type:'TFSA', name:'TFSA, WealthSimple',
      holdings:[] // balance auto-calculated from state.portfolio
    },
    {
      id:'acc-2', type:'Cash', name:'Cash Account',
      holdings:[]
    },
    {
      id:'acc-3', type:'RRSP', name:'RRSP, Questrade',
      holdings:[]
    },
    {
      id:'acc-4', type:'FHSA', name:'FHSA, WealthSimple',
      holdings:[]
    },
    {
      id:'acc-5', type:'Gold', name:'Precious metals',
      holdings:[]
    },
    {
      id:'acc-6', type:'Crypto', name:'Crypto wallet',
      holdings:[]
    },
  ],
  portfolio: [
    {ticker:'XEQT', type:'ETF',    shares:197, cost:25.10, price:28.74, accountId:'acc-1', targetPct:60, live:false, lastRefreshed:null},
    {ticker:'VFV',  type:'ETF',    shares:26,  cost:118.20,price:134.50,accountId:'acc-1', targetPct:25, live:false, lastRefreshed:null},
    {ticker:'AAPL', type:'Stocks', shares:10,  cost:172.40,price:196.20,accountId:'acc-2', targetPct:50, live:false, lastRefreshed:null},
    {ticker:'RY.TO',type:'Stocks', shares:13,  cost:128.60,price:141.30,accountId:'acc-2', targetPct:50, live:false, lastRefreshed:null},
    {ticker:'BTC',  type:'Crypto', shares:0.08,cost:54000, price:87400, accountId:'acc-6', targetPct:0, live:false, lastRefreshed:null},
    {ticker:'VFV',  type:'ETF',    shares:30,  cost:121.40,price:134.50,accountId:'acc-3', targetPct:100, live:false, lastRefreshed:null},
    {ticker:'XEQT', type:'ETF',    shares:340, cost:26.20, price:28.74, accountId:'acc-4', targetPct:100, live:false, lastRefreshed:null},
    {ticker:'1 oz Gold Maple Leaf', type:'Gold', metal:'gold', shares:1, cost:3200, price:3200, qty:1, unit:'oz', accountId:'acc-5', targetPct:0, live:false, lastRefreshed:null},
    {ticker:'10 oz silver bar', type:'Gold', metal:'silver', shares:10, cost:45, price:45, qty:10, unit:'oz', accountId:'acc-5', targetPct:0, live:false, lastRefreshed:null},
    {ticker:'ETH', type:'Crypto', shares:0.6, cost:2400, price:2650, accountId:'acc-6', targetPct:0, live:false, lastRefreshed:null},
  ],
  trades: [
    {date:'2026-03-19', sym:'BTC', buy:67000, sell:87400, shares:0.03, profit:612, wl:'W'},
    {date:'2026-03-13', sym:'RCL', buy:272, sell:286, shares:9, profit:126, wl:'W'},
    {date:'2026-02-08', sym:'ETH', buy:2800, sell:2681, shares:0.5, profit:-59.5, wl:'L'},
    {date:'2026-01-22', sym:'AAPL', buy:178, sell:196, shares:8, profit:144, wl:'W'},
    {date:'2026-01-10', sym:'BTC', buy:92000, sell:87000, shares:0.02, profit:-100, wl:'L'},
    {date:'2026-01-05', sym:'NVDA', buy:118, sell:131, shares:5, profit:65, wl:'W'},
  ],
  rental: null,
  streakCount: 6,
  longestStreak: 11,
  lastActivityDate: new Date().toLocaleDateString('en-CA'),
  journeyStage: 1,
  celebratedStages: [0],
  celebratedStreaks: [3],
  debtStrategy: 'snowball',
  safety: {months:3, monthly:250, cash:[{id:'cdemo1',name:'Chequing',bal:2400,ef:false},{id:'cdemo2',name:'High-interest savings',bal:6500,ef:true}], goals:[{id:'gdemo1',name:'Car repairs and tires',target:1500,saved:900,by:''},{id:'gdemo2',name:'Trip to Montreal',target:2000,saved:350,by:''}]},
};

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

// ══════════════════════════════════════════
// SUPABASE CONFIG  paste your values here
// ══════════════════════════════════════════
const SUPABASE_URL  = 'https://bsjyqecneeptlfrsyesf.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJzanlxZWNuZWVwdGxmcnN5ZXNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1MDAwOTgsImV4cCI6MjA5MjA3NjA5OH0.Vth0k_1aQvfTCP6H9UaDXJvGMqZlIAexB7WPh4CIKNM';
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON);

// ══════════════════════════════════════════
// AUTH & PERSISTENCE
// ══════════════════════════════════════════
let currentUser = null; // {id, name, email, isDemo}

// ── Data helpers ──────────────────────────
async function loadUserData(){
  const { data, error } = await sb
    .from('user_data')
    .select('data, name')
    .eq('user_id', currentUser.id)
    .maybeSingle();
  if(error){ console.error('loadUserData', error); return null; }
  return data;
}

function save(){
  try{ qaActivated(); }catch(e){}
  if(!currentUser || currentUser.isDemo) return;
  (async()=>{
    const { error } = await sb
      .from('user_data')
      .upsert({
        user_id:    currentUser.id,
        name:       currentUser.name,
        data:       state,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' });
    if(error) console.error('save error', error); else { try{ mcPush(); }catch(e){} }
  })();
}

// ── App show/hide ─────────────────────────
function showApp(){
  document.getElementById('auth-screen').style.display='none';
  document.getElementById('landing-page').classList.add('hidden');
  document.getElementById('app-header').style.display='flex';
  document.getElementById('demo-banner').style.display=currentUser.isDemo?'flex':'none';
  document.getElementById('app-main').style.display='block';
  // Show mobile nav on small screens, hide on large
  const nav = document.getElementById('mobile-nav');
  nav.style.display = window.innerWidth <= 700 ? 'grid' : 'none';
  document.getElementById('user-label').textContent=currentUser.isDemo?'Demo':currentUser.name;
  const gearBtn = document.getElementById('settings-gear-btn');
  if(gearBtn) gearBtn.style.display = currentUser.isDemo ? 'none' : '';
  const td=document.getElementById('t-date');
  if(td) td.valueAsDate=new Date();
  chatHistory=[];
  const msgs=document.getElementById('ai-messages');
  msgs.innerHTML='';
  const greeting=document.createElement('div');
  greeting.className='msg bot';
  greeting.textContent = currentUser.isDemo
    ? 'Hi! I\'m the Qualisight coach. I\'m reading the sample account on screen, so my answers use its real numbers. Tap a question or type your own.'
    : `Hi ${String(currentUser.name||'').split(' ')[0]}! I'm your Qualisight coach. I read the numbers you have entered here, so ask me anything about your budget, debt or savings. I explain and suggest. I do not give investment advice.`;
  msgs.appendChild(greeting);
  // Restore the starter suggestions for a fresh session
  const sug=document.getElementById('ai-suggestions');
  if(sug) sug.style.display='flex';
}

async function logout(){
  currentUser=null;
  state=JSON.parse(JSON.stringify(EMPTY_STATE));
  document.getElementById('app-header').style.display='none';
  document.getElementById('demo-banner').style.display='none';
  document.getElementById('trial-banner').style.display='none';
  document.getElementById('app-main').style.display='none';
  document.getElementById('mobile-nav').style.display='none';
  document.getElementById('ai-panel').classList.remove('open');
  document.getElementById('auth-screen').style.display='none';
  document.getElementById('landing-page').classList.remove('hidden');
  document.getElementById('landing-page').scrollTop=0;
  await sb.auth.signOut();
}

// ── Auth UI ───────────────────────────────
function showPanel(id){
  ['auth-signin','auth-create','auth-verify','auth-forgot','auth-reset'].forEach(p=>{
    document.getElementById(p).style.display = p===id ? 'block' : 'none';
  });
}
function showSignIn(){
  document.getElementById('landing-page').classList.add('hidden');
  document.getElementById('auth-screen').style.display='flex';
  showPanel('auth-signin');
  document.getElementById('si-email').value='';
  document.getElementById('si-pass').value='';
  document.getElementById('si-error').textContent='';
  try{ document.getElementById('si-magic-ok').textContent=''; const m=document.getElementById('si-magic'); m.style.display=''; m.disabled=false; m.textContent='Email me a sign-in link'; }catch(e){}
  setTimeout(()=>document.getElementById('si-email').focus(),50);
}
// Passwordless sign-in: emails a one-time link that signs the person in on whatever device they open it on.
// Never creates an account, and shows the same message whether or not the email has one, so it cannot be used to check who is a user.
let _magicAt=0;
async function submitMagicLink(){
  const email=(document.getElementById('si-email').value||'').trim().toLowerCase();
  const err=document.getElementById('si-error'), ok=document.getElementById('si-magic-ok'), btn=document.getElementById('si-magic');
  err.textContent=''; ok.textContent='';
  if(!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ err.textContent='Type your email above first, then tap this again.'; try{ document.getElementById('si-email').focus(); }catch(e){} return; }
  if(Date.now()-_magicAt<60000){ ok.textContent='A link was just sent. Check your inbox and spam folder. You can ask for another in a minute.'; return; }
  btn.disabled=true; btn.textContent='Sending...';
  let limited=false, failed=false;
  try{
    const { error } = await sb.auth.signInWithOtp({ email, options:{ shouldCreateUser:false, emailRedirectTo:'https://qualisight.ca/' } });
    if(error){ const m=String(error.message||'').toLowerCase(); const st=error.status||0;
      if(st===429 || m.includes('rate') || m.includes('seconds')) limited=true;
      else if(st>=500 || m.includes('fetch') || m.includes('network')) failed=true; /* any other error (such as no account with this email) gets the same neutral message */ }
  }catch(e){ failed=true; }
  btn.disabled=false; btn.textContent='Email me a sign-in link';
  try{ QA.log('magic_send',{ok:!limited&&!failed, lim:limited}); }catch(e){}
  if(limited){ err.textContent='Too many tries. Wait a minute, then try again.'; return; }
  if(failed){ err.textContent='That did not send. Check your connection and try again.'; return; }
  _magicAt=Date.now();
  ok.textContent='If that email has an account, a sign-in link is on its way. Open it on this device. It works once and expires soon.';
}
function showCreate(){
  showPanel('auth-create');
  // Name what they are about to save, so the form finishes something they started
  try{ const plan=document.getElementById('cr-plan'), tag=document.getElementById('cr-tag');
    let t='';
    if(typeof _lpm!=='undefined' && _lpm.when && document.querySelector('.lp-hero.mine-on')) t=`Save your debt-free date: <b>${escHtml(_lpm.when)}</b>`;
    else if(typeof obPagePlan==='function' && obPagePlan()) t=obPageLabel(obPagePlan());
    else if(typeof obRenewPlan==='function' && obRenewPlan()) t='Save your mortgage renewal plan';
    else if(typeof obCalcPlan==='function' && obCalcPlan()) t='Save the debt plan you just made';
    else if(typeof obHomePlan==='function' && obHomePlan()) t=`Save your <b>${obMoney(obHomePlan().price)}</b> home plan`;
    else if(typeof obBudgetPlan==='function' && obBudgetPlan()) t='Save the budget you just made';
    if(plan&&tag){ plan.hidden=!t; plan.innerHTML=t; tag.textContent=t?'One free account and it is yours. Takes about a minute.':'Create your free account. Takes about a minute.'; }
  }catch(e){}
  ['cr-name','cr-email','cr-pass'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
  document.getElementById('cr-error').textContent='';
  setTimeout(()=>document.getElementById('cr-name').focus(),50);
}
function showForgot(){
  showPanel('auth-forgot');
  document.getElementById('fp-email').value='';
  document.getElementById('fp-error').textContent='';
  document.getElementById('fp-success').textContent='';
  setTimeout(()=>document.getElementById('fp-email').focus(),50);
}
async function submitForgot(){
  const email = document.getElementById('fp-email').value.trim().toLowerCase();
  const err   = document.getElementById('fp-error');
  const ok    = document.getElementById('fp-success');
  const btn   = document.querySelector('#auth-forgot .auth-btn');
  if(!email||!email.includes('@')){ err.textContent='Please enter your email address.'; return; }
  btn.textContent='Sending...'; btn.disabled=true;
  const { error } = await sb.auth.resetPasswordForEmail(email, {
    redirectTo: 'https://qualisight.ca/',
  });
  btn.textContent='Send Reset Link'; btn.disabled=false;
  if(error){ err.textContent=error.message; return; }
  err.textContent='';
  ok.textContent='✓ Reset link sent, check your inbox.';
  btn.style.display='none';
}

async function submitResetPassword(){
  const pass  = document.getElementById('rp-pass').value;
  const pass2 = document.getElementById('rp-pass2').value;
  const err   = document.getElementById('rp-error');
  const btn   = document.querySelector('#auth-reset .auth-btn');
  if(pass.length < 8){ err.textContent='Password must be at least 8 characters.'; return; }
  if(pass !== pass2){ err.textContent='Passwords do not match.'; return; }
  btn.textContent='Saving...'; btn.disabled=true;
  const { error } = await sb.auth.updateUser({ password: pass });
  btn.textContent='Save New Password'; btn.disabled=false;
  if(error){ err.textContent=error.message; return; }
  // Success - sign out the recovery session, show sign in with message
  await sb.auth.signOut();
  showSignIn();
  document.getElementById('si-error').textContent='';
  // Show a one-time success message in the sign in error area (styled green)
  const successEl = document.getElementById('si-error');
  successEl.style.color='var(--accent)';
  successEl.textContent='✓ Password updated, please sign in with your new password.';
}

async function submitSignIn(){
  const email = document.getElementById('si-email').value.trim().toLowerCase();
  const pass  = document.getElementById('si-pass').value;
  const err   = document.getElementById('si-error');
  const btn   = document.querySelector('#auth-signin .auth-btn');
  if(!email||!pass){ err.textContent='Please enter your email and password.'; return; }

  btn.textContent='Signing in...'; btn.disabled=true;
  try{
    const { data, error } = await sb.auth.signInWithPassword({email, password:pass});
    if(error){
      err.textContent = error.message.includes('not confirmed')
        ? 'Please verify your email first, check your inbox.'
        : 'Incorrect email or password. Or tap "Email me a sign-in link" below.';
      return;
    }
    await handleSignedInUser(data.user);
  } catch(e){
    err.textContent='Something went wrong. Please try again.';
  } finally {
    btn.textContent='Sign In'; btn.disabled=false;
  }
}

// Step 1: validate form, then show ToS
function validateAndShowTos(){
  const name  = document.getElementById('cr-name').value.trim();
  const email = document.getElementById('cr-email').value.trim().toLowerCase();
  const pass  = document.getElementById('cr-pass').value;
  const err   = document.getElementById('cr-error');
  if(!name)                        { err.textContent='Enter your first name.'; return; }
  if(!email||!email.includes('@')) { err.textContent='Enter a valid email address.'; return; }
  if(pass.length<8)                { err.textContent='Password must be at least 8 characters.'; return; }
  err.textContent='';
  // The button itself is the agreement (the terms line sits right under it), so create the account now
  const btn=document.getElementById('cr-btn'); if(btn){ if(btn.disabled) return; btn.disabled=true; btn.textContent='Creating your account...'; }
  Promise.resolve(acceptTermsAndCreate()).finally(()=>{ if(btn){ btn.disabled=false; btn.textContent='Create my free account'; } });
}

function tosCheckChanged(){
  document.getElementById('tos-accept-btn').disabled =
    !document.getElementById('tos-checkbox').checked;
}

function closeTos(){
  document.getElementById('tos-overlay').classList.remove('open');
}

// Step 2: user accepted ToS - now actually create the account
async function acceptTermsAndCreate(){
  closeTos();
  // Monday note opt-in from the sign-up form: unchecked by default, applied once the account exists.
  try{ const mc=!!(document.getElementById('cr-mc')||{}).checked; if(mc) localStorage.setItem('qs_mc_opt','1'); else localStorage.removeItem('qs_mc_opt'); QA.log('signup_mc',{on:mc}); }catch(e){}
  const name  = document.getElementById('cr-name').value.trim();
  const email = document.getElementById('cr-email').value.trim().toLowerCase();
  const pass  = document.getElementById('cr-pass').value;
  const err   = document.getElementById('cr-error');

  const { data, error } = await sb.auth.signUp({
    email, password: pass,
    options: { data: { name, termsAcceptedAt: new Date().toISOString(), ...getSignupSource() } }
  });
  if(error){ err.textContent=error.message; showCreate(); return; }

  // Email confirmation is OFF - Supabase returns a session immediately
  if(data.session){
    // Set trial start for new accounts
    await handleSignedInUser(data.user);
    // Trial starts from the account creation date (server side)
    return;
  }

  // Email confirmation is ON - show the check inbox screen
  document.getElementById('verify-email-display').textContent=email;
  try{ QA.log('verify_shown',{}); }catch(e){}
  showPanel('auth-verify');
}

async function resendVerify(){
  const email=(document.getElementById('verify-email-display').textContent||'').trim(), msg=document.getElementById('verify-msg'), btn=document.getElementById('verify-resend');
  if(!email) return;
  if(btn){ btn.disabled=true; btn.textContent='Sending...'; }
  try{ const { error } = await sb.auth.resend({ type:'signup', email });
    if(msg) msg.textContent = error ? 'Could not send it just now. Wait a minute and try again.' : 'Sent. Give it a minute, and check junk too.';
    try{ QA.log('verify_resend',{ok:!error}); }catch(e){}
  }catch(e){ if(msg) msg.textContent='Could not send it just now. Wait a minute and try again.'; }
  if(btn){ setTimeout(()=>{ btn.disabled=false; btn.textContent='Send it again'; }, 20000); btn.textContent='Sent'; }
}
// Kept as stub so any lingering references don't crash
async function submitCreate(){ validateAndShowTos(); }

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function currentMonthKey(){ // "YYYY-MM"
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
}

function monthIndexFromKey(key){ // "YYYY-MM" 0-11
  return parseInt(key.split('-')[1]) - 1;
}

function showToast(msg){
  const toast = document.getElementById('rollover-toast');
  document.getElementById('rollover-toast-text').innerHTML = msg;
  toast.classList.add('show');
  // Auto-dismiss after 7 seconds
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(dismissToast, 7000);
}
function dismissToast(){
  document.getElementById('rollover-toast').classList.remove('show');
}

function checkAndRollover(){
  if(!currentUser || currentUser.isDemo) return false;

  const now      = currentMonthKey();
  const lastKey  = state.activeMonth;

  // First login ever - just stamp the month, nothing to archive
  if(!lastKey){
    state.activeMonth = now;
    return false;
  }

  // Same month - nothing to do
  if(lastKey === now) return false;

  // Different month - archive last month's data into yearly
  const archiveMonthIdx  = monthIndexFromKey(lastKey);
  const archiveMonthName = MONTH_NAMES[archiveMonthIdx];
  const archiveYear      = parseInt(lastKey.split('-')[0]);

  // Only archive if there's something to archive
  const hasIncome   = state.income.length > 0;
  const hasExpenses = state.expenses.length > 0;
  if(!hasIncome && !hasExpenses){
    state.activeMonth = now;
    return false;
  }

  if(!state.yearly) state.yearly = [];

  // Archive income - one row per income source name
  state.income.forEach(inc=>{
    let row = state.yearly.find(r=>r.cat===inc.name && r.type==='Income' && r.year===archiveYear);
    if(!row){
      row = {cat:inc.name, type:'Income', year:archiveYear, monthly:Array(12).fill(0)};
      state.yearly.push(row);
    }
    row.monthly[archiveMonthIdx] = inc.actual;
  });

  // Archive expenses - one row per category (summed)
  const expCats = [...new Set(state.expenses.map(e=>e.cat))];
  expCats.forEach(cat=>{
    const total = state.expenses.filter(e=>e.cat===cat).reduce((s,e)=>s+e.actual, 0);
    let row = state.yearly.find(r=>r.cat===cat && r.type==='Expense' && r.year===archiveYear);
    if(!row){
      row = {cat, type:'Expense', year:archiveYear, monthly:Array(12).fill(0)};
      state.yearly.push(row);
    }
    row.monthly[archiveMonthIdx] = total;
  });

  // Last month's trophy, judged on the month that just ended
  let trophyMsg='';
  try{
    const S=bgMonthStats(), g=state.bgame||(state.bgame={xp:0, month:now, qdone:[], ach:{}, seenExp:0, seenNS:0});
    const tier = S.tg>0 && S.te<=S.tg && S.ti>0 && S.sr>=0.2 ? 'gold' : S.tg>0 && S.te<=S.tg ? 'silver' : S.expCount>=10 ? 'bronze' : null;
    if(tier){ g.trophies=(g.trophies||[]).filter(t=>t.mk!==lastKey); g.trophies.push({mk:lastKey, tier}); g.xp=(g.xp||0)+({gold:150,silver:100,bronze:50}[tier]);
      trophyMsg=` You earned a ${tier} trophy for ${archiveMonthName}.`; }
  }catch(e){}
  // A wrap-up of the month that just ended, shown once the next time the budget opens
  try{
    const S=bgMonthStats(), byCat={};
    (state.expenses||[]).forEach(e=>{ byCat[e.cat]=(byCat[e.cat]||0)+e.actual; });
    const pm=(archiveMonthIdx+11)%12, py=archiveMonthIdx===0?archiveYear-1:archiveYear;
    const prevTe=(state.yearly||[]).filter(r=>r.type==='Expense' && (r.year||py)===py).reduce((t,r)=>t+(+(r.monthly||[])[pm]||0),0);
    const tier=((state.bgame||{}).trophies||[]).find(t=>t.mk===lastKey)?.tier||null;
    state.wrap={mk:lastKey, name:archiveMonthName, next:nowName0(now), te:S.te, tg:S.tg, ti:S.ti, net:S.net, sr:S.sr, tier, top:Object.entries(byCat).sort((a,b)=>b[1]-a[1]).slice(0,3), prevTe, n:S.expCount, streak:state.longestStreak||0, seen:false};
  }catch(e){}
  // Reset monthly income and expenses, keep budget goals. Income marked "every month" carries over.
  const carried = state.income.filter(x=>x.rec!==false).map(x=>({name:x.name, actual:x.actual, rec:true}));
  state.income    = carried;
  state.expenses  = [];
  state.activeMonth = now;

  const nowName = MONTH_NAMES[monthIndexFromKey(now)];
  const nBills=(state.bills||[]).length;
  showToast(
    `<strong>${archiveMonthName} is saved.</strong><br>
     ${nowName} is ready.${trophyMsg}${carried.length?` Your income carried over (${fmt(carried.reduce((t,x)=>t+x.actual,0))}), change it if it is different.`:''}${nBills?` ${nBills} monthly bill${nBills===1?' is':'s are'} waiting to be marked paid.`:''}`
  );

  return true; // rollover happened
}

// ── Onboarding ────────────────────────────
function isNewAccount(){
  // New if no income, expenses, debts, portfolio, trades, AND onboardingDone is false
  return !state.onboardingDone
    && !state.income.length
    && !state.expenses.length
    && !state.debts.length
    && !state.portfolio.length
    && !state.trades.length;
}

// ── Onboarding v2: pick a quest, give one number, see your future ──
// Three short screens. Everything typed here is saved as real data, so the app is never empty afterwards.
const OB_QUESTS=[
  {id:'debt',   world:'debt',   page:'debt',        title:'Get out of debt',            sub:'See the exact month you will be debt-free'},
  {id:'budget', world:'budget', page:'monthly',     title:'Know where my money goes',   sub:'Turn your pay into jars of coins'},
  {id:'home',   world:'home',   page:'rental',      title:'Buy my first home',          sub:'Map every step to the keys'},
  {id:'grow',   world:'grove',  page:'investments', title:'Grow my savings',            sub:'Watch a TFSA grow into a tree'},
];
const OB_DEBT_TYPES=[['credit_card','Credit card',20.99],['loc','Line of credit',9.5],['student_loan','Student loan',6.5],['car_loan','Car loan',7.9]];
const _ob={ step:1, quest:null, v:{} };
function obNum(id){ const el=document.getElementById(id); return el ? Math.max(0, parseFloat(String(el.value).replace(/[, $]/g,''))||0) : 0; }
function obMoney(n){ return '$'+Math.round(n).toLocaleString('en-CA'); }
function obMonthOut(m){ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+Math.max(0,Math.round(m))); return d.toLocaleDateString('en-CA',{month:'long',year:'numeric'}); }
// draw one of the four worlds into a canvas, from a given state, without touching the real one
function obDraw(world, cv, st){
  if(!cv) return;
  const keepTot=_grove.tot; window._lpSandbox=true;
  try{ lpWithState(st, ()=>{ _grove.tot=null; dbThumb(world, cv); }); }
  catch(e){ console.warn('onboarding art', world, e); }
  finally{ window._lpSandbox=false; _grove.tot=keepTot; }
}
function obSampleState(world){
  if(world==='debt'){ const b=lpPath(200)[6]; return {debts:LP_DEBTS.map((d,i)=>({...d,balance:b[i]})), debtStrategy:'snowball'}; }
  const d=JSON.parse(JSON.stringify(DEMO_STATE)); d.homeFund={price:650000,saved:42000,monthly:900,reached:[]}; if(!d.grove) d.grove={history:{},badges:[],levels:{},plan:{}};
  return d;
}
function obDots(){ return `<div class="ob2-dots" aria-label="Step ${_ob.step} of 3">${[1,2,3].map(i=>`<i class="${i===_ob.step?'on':i<_ob.step?'done':''}"></i>`).join('')}</div>`; }
function obRender(){
  const box=document.querySelector('#onboarding-overlay .ob-box'); if(!box) return;
  const first=(typeof currentUser!=='undefined'&&currentUser&&currentUser.name&&!currentUser.isDemo)?String(currentUser.name).split(' ')[0]:'';
  if(_ob.step===1){ _fr.step=1; _fr.goal=null; frRender(); return; }   // the first screen is now the first-result flow
  const q=OB_QUESTS.find(x=>x.id===_ob.quest);
  if(_ob.step===2){
    const chips=(id,vals,fmtFn)=>`<div class="ob2-chips">${vals.map(v=>`<button type="button" onclick="obChip('${id}',${v})">${(fmtFn||obMoney)(v)}</button>`).join('')}</div>`;
    const field=(id,label,ph,help)=>`<label class="ob2-field" for="${id}"><span>${label}</span><div class="ob2-input"><em>$</em><input id="${id}" type="text" inputmode="decimal" placeholder="${ph}" autocomplete="off" oninput="obErr('')"></div>${help?`<small>${help}</small>`:''}</label>`;
    let body='';
    if(q.id==='debt') body=`
      <button type="button" class="ob2-go ob2-import shot-ob" onclick="shotOpen('onboard')">Snap a screenshot instead of typing</button>
      <div class="ob2-safe" style="margin:-0.2rem 0 0.9rem">Screenshot your card or loan in your bank's app. We read the numbers. The picture is never saved.</div>
      <div class="ob2-field"><span>Which debt bugs you most?</span><div class="ob2-pick" id="ob-dtype">${OB_DEBT_TYPES.map(([v,l],i)=>`<button type="button" data-v="${v}" class="${i===0?'on':''}" onclick="obSeg(this)">${l}</button>`).join('')}</div></div>
      ${field('ob-a','About how much do you owe on it?','5,000')}${chips('ob-a',[2000,5000,10000,20000])}
      ${field('ob-b','What do you pay on it each month?','150','A rough guess is fine. You can change everything later.')}`;
    if(q.id==='budget') body=`
      ${field('ob-a','What lands in your bank account each month?','3,500','Your pay after tax. A rough guess is fine.')}${chips('ob-a',[2500,3500,4500,6000])}`;
    if(q.id==='home') body=`
      ${field('ob-a','What price of home are you aiming for?','650,000')}${chips('ob-a',[500000,650000,800000,1000000],v=>'$'+(v/1000)+'k')}
      ${field('ob-b','How much have you saved for it so far?','0')}
      ${field('ob-c','How much can you save each month?','500','Zero is fine. We will show what a little would do.')}`;
    if(q.id==='grow') body=`
      ${field('ob-a','How much could you put away each month?','200','Even $25 counts. This is a plan, not a payment.')}${chips('ob-a',[50,100,250,500])}`;
    box.innerHTML=`<div class="ob2">${obDots()}
      <div class="ob2-kicker">${q.title}</div>
      <h2 class="ob2-title">${q.id==='budget'?'One number and your jars are filled':q.id==='grow'?'One number to plant your tree':'A few quick numbers'}</h2>
      <div class="ob2-form">${body}</div>
      <div class="ob2-err" id="ob-err" role="alert"></div>
      <button type="button" class="ob2-go" onclick="obSubmit()">Show me my future</button>
      <div class="ob2-safe">No bank login. Only you can see this.</div>
      <div class="ob2-row"><button type="button" class="ob2-skip" onclick="_ob.step=1;obRender()">Back</button><button type="button" class="ob2-skip" onclick="obSkip()">Skip for now</button></div></div>`;
    setTimeout(()=>document.getElementById('ob-a')?.focus(), 250);
    return;
  }
  // step 3: the reveal
  const R=_ob.reveal;
  box.innerHTML=`<div class="ob2">${obDots()}
    <div class="ob2-kicker">Here is what is possible</div>
    <h2 class="ob2-title">${R.head}</h2>
    <div class="ob2-ba">
      <figure><div class="ob2-pic"><canvas id="ob-now"></canvas></div><figcaption>Today</figcaption></figure>
      <span class="ob2-arrow" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg></span>
      <figure><div class="ob2-pic"><canvas id="ob-then"></canvas></div><figcaption>${R.thenLabel}</figcaption></figure>
    </div>
    ${R.proj&&R.note?`<div class="ob2-safe ob2-assume" id="ob-assume">${R.note}</div>`:''}
    <p class="ob2-sub ob2-boost">${R.boost}</p>
    <div class="ob2-plan"><b>Your first three steps</b>${R.steps.map((t,i)=>`<div><i>${i+1}</i>${t}</div>`).join('')}</div>
    ${q.id==='debt' && !(state.income||[]).length ? `<label class="ob2-field ob2-pay" for="ob-pay"><span>One more number, optional: what lands in your bank each month after tax?</span><div class="ob2-input"><em>$</em><input id="ob-pay" type="text" inputmode="decimal" placeholder="3,500" autocomplete="off"></div><small>We split it into coin jars, so your budget is ready too. Leave it blank to skip.</small></label>` : ''}
    <button type="button" class="ob2-go" onclick="obFinish()">Start my quest</button>
    ${q.id==='debt' && R.proj ? payCalHtml('ob') : `<button type="button" class="ob2-cal" id="ob-cal" onclick="calCheckin();this.textContent='Added. See you on the 1st';this.disabled=true">Remind me monthly: add a check-in to my calendar</button>`}
    ${R.note&&!R.proj?`<div class="ob2-safe">${R.note}</div>`:''}</div>`;
  setTimeout(()=>{ obDraw(q.world, document.getElementById('ob-now'), R.now); obDraw(q.world, document.getElementById('ob-then'), R.then); }, 60);
  if(R.proj && typeof qaProjWatch==='function') qaProjWatch(document.getElementById('ob-assume'),'onboarding');
}
// A plan built on the public calculator page waits in this browser until sign-up.
function obCalcPlan(){
  try{ const p=JSON.parse(localStorage.getItem('qs_calc_plan')||'null');
    if(!p || !Array.isArray(p.debts) || Date.now()-(p.at||0) > 30*864e5) return null;
    const d=p.debts.filter(x=>x && +x.b>0 && +x.m>0).slice(0,8); return d.length ? {debts:d, method:p.method==='ava'?'avalanche':'snowball'} : null;
  }catch(e){ return null; }
}
function obHomePlan(){
  try{ const p=JSON.parse(localStorage.getItem('qs_home_plan')||'null');
    if(!p || !(+p.price>=50000) || Date.now()-(p.at||0) > 30*864e5) return null;
    return {price:Math.round(+p.price), saved:Math.max(0,Math.round(+p.saved||0)), monthly:Math.max(0,Math.round(+p.monthly||0))};
  }catch(e){ return null; }
}
// A plan started on a date page (TFSA 2027, RRSP deadline, tax brackets) waits in this browser until sign-up.
// Benefit payment dates from the Government of Canada calendar (checked Nov 30, 2026), for plans from the payment-date pages
const PAY_BEN={"gst": ["GST payment", ["2027-01-05", "2027-04-05", "2027-07-05", "2027-10-05"]], "ccb": ["Canada child benefit", ["2026-12-11", "2027-01-20", "2027-02-19", "2027-03-19", "2027-04-20", "2027-05-20", "2027-06-18", "2027-07-20", "2027-08-20", "2027-09-20", "2027-10-20", "2027-11-19", "2027-12-13"]], "otb": ["Ontario Trillium Benefit", ["2026-12-10", "2027-01-08", "2027-02-10", "2027-03-10", "2027-04-09", "2027-05-10", "2027-06-10", "2027-07-09", "2027-08-10", "2027-09-10", "2027-10-08", "2027-11-10", "2027-12-10"]], "acwb": ["Canada workers benefit advance", ["2027-01-12", "2027-07-12", "2027-10-12"]], "cdb": ["Canada Disability Benefit", ["2026-12-17", "2027-01-21", "2027-02-18", "2027-03-18", "2027-04-15", "2027-05-20", "2027-06-17", "2027-07-15", "2027-08-19", "2027-09-16", "2027-10-21", "2027-11-18", "2027-12-16"]], "cpp": ["CPP and OAS payment", ["2026-12-22", "2027-01-27", "2027-02-24", "2027-03-25", "2027-04-28", "2027-05-27", "2027-06-28", "2027-07-28", "2027-08-27", "2027-09-27", "2027-10-27", "2027-11-26", "2027-12-22"]]};
function payNext(ben){ const t=new Date(); t.setHours(0,0,0,0); const d=(PAY_BEN[ben]||[null,[]])[1].find(x=>new Date(x+'T00:00:00')>=t); return d||null; }
function payDay(d){ return new Date(d+'T12:00:00').toLocaleDateString('en-CA',{weekday:'long',month:'long',day:'numeric'}); }
function obPagePlan(){
  try{ const p=JSON.parse(localStorage.getItem('qs_page_plan')||'null');
    if(p && p.src==='pay'){ if(!PAY_BEN[p.ben] || Date.now()-(p.at||0) > 30*864e5) return null; const d=payNext(p.ben); return d?{src:'pay',ben:p.ben,name:PAY_BEN[p.ben][0],date:d,room:0,saved:0}:null; }
    if(!p || !/^(tfsa27|rrspdl|brk27)$/.test(p.src) || Date.now()-(p.at||0) > 30*864e5) return null;
    return {src:p.src, room:Math.max(0,Math.min(500000,Math.round(+p.room||0))), saved:Math.max(0,Math.min(100000,Math.round(+p.saved||0)))};
  }catch(e){ return null; }
}
function obPageLabel(pp){
  if(!pp) return '';
  if(pp.src==='tfsa27') return pp.room>0?`Plan your <b>${obMoney(pp.room)}</b> of TFSA room`:'Plan your TFSA room';
  if(pp.src==='rrspdl') return 'Set your RRSP goal for March 1';
  if(pp.src==='pay') return `Plan your ${escHtml(pp.name)} before ${payDay(pp.date).replace(/^\w+, /,'')}`;
  return pp.saved>0?`Give your <b>${obMoney(pp.saved)}</b> tax saving a job`:'Plan your 2027 budget';
}
function obImportPage(){
  const pp=obPagePlan(); if(!pp) return;
  _ob.fromPage=pp.src; _ob.acct = pp.src==='rrspdl' ? 'RRSP' : 'TFSA';
  _ob.quest = (pp.src==='brk27'||pp.src==='pay') ? 'budget' : 'grow'; _ob.step=2; obRender();
  const form=document.querySelector('#onboarding-overlay .ob2-form'), el=document.getElementById('ob-a');
  let msg='';
  if(pp.src==='tfsa27'){
    const m=Math.min(1000, Math.max(25, Math.ceil(Math.min(pp.room||7500,7500)/12/25)*25));
    msg=pp.room>0?`From the TFSA page: <b>${obMoney(pp.room)}</b> of TFSA room on January 1, 2027. Filling the new $7,500 over 2027 takes about <b>${obMoney(m)}</b> a month. Change it to any amount.`:`Filling the new $7,500 of 2027 TFSA room takes about <b>${obMoney(m)}</b> a month. Change it to any amount.`;
    if(el) el.value=String(m);
  } else if(pp.src==='rrspdl'){
    const d=Math.max(0,Math.ceil((new Date(2027,2,1)-new Date(new Date().toDateString()))/864e5));
    msg=d>0?`From the RRSP page: <b>${d} day${d===1?'':'s'}</b> until the March 1, 2027 deadline for your 2026 tax year. How much could you put in your RRSP each month?`:'How much could you put in your RRSP each month?';
  } else if(pp.src==='pay'){
    msg=`Your next ${escHtml(pp.name)} lands <b>${payDay(pp.date)}</b>. Type what lands in your bank account each month, counting this payment, and we will split it into jars so it has a job before it arrives.`;
  } else {
    msg=pp.saved>0?`From the tax page: you pay about <b>${obMoney(pp.saved)}</b> less federal tax in 2027 than in 2026. Type your pay after tax and we will fill your jars, so that money goes somewhere on purpose.`:'Type your pay after tax and we will fill your jars.';
  }
  if(form){ const b=document.createElement('div'); b.className='ob2-safe'; b.style.margin='0 0 0.8rem'; b.innerHTML=msg; form.prepend(b); }
  try{ QA.log('onb_import',{src:pp.src}); }catch(e){}
}
function obBudgetPlan(){
  try{ const p=JSON.parse(localStorage.getItem('qs_budget_plan')||'null');
    if(!p || !(+p.income>=100) || +p.income>200000 || Date.now()-(p.at||0) > 30*864e5) return null;
    return {income:Math.round(+p.income)};
  }catch(e){ return null; }
}
function obImportBudget(){
  const bp=obBudgetPlan(); if(!bp) return;
  _ob.quest='budget'; _ob.step=2; obRender();
  const el=document.getElementById('ob-a'); if(el) el.value=String(bp.income);
  try{ localStorage.removeItem('qs_budget_plan'); }catch(e){}
  try{ QA.log('onb_import',{src:'budget'}); }catch(e){}
  if(!state.onb) state.onb={}; state.onb.fromBudgetCalc=true;
  obSubmit();
}
// A renewal worked out on /mortgage-renewal-calculator/ waits in this browser until sign-up, then fills the Housing Renew tab.
function obRenewPlan(){
  try{ const p=JSON.parse(localStorage.getItem('qs_renew_plan')||'null');
    if(!p || Date.now()-(p.at||0) > 30*864e5) return null;
    const bal=+p.bal, rate=+p.rate, years=+p.years, months=Math.round(+p.months||0), newRate=+p.newrate;
    if(!(bal>=1000&&bal<=5e6&&rate>0&&rate<=25&&years>=1&&years<=40&&months>=0&&months<=60&&newRate>0&&newRate<=25)) return null;
    return {bal:Math.round(bal), rate, years, months, newRate};
  }catch(e){ return null; }
}
function obImportRenew(){
  const rp=obRenewPlan(); if(!rp) return;
  const G=hgG(), d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+rp.months);
  G.own={bal:rp.bal, rate:rp.rate, years:rp.years, renew:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'), newRate:rp.newRate, logged:1};
  G.tab='renew';
  try{ localStorage.removeItem('qs_renew_plan'); }catch(e){}
  try{ QA.log('onb_import',{src:'renew'}); }catch(e){}
  if(!state.onb) state.onb={}; if(!state.onb.quest) state.onb.quest='home'; state.onb.fromRenewCalc=true;
  dismissOnboarding(true); renderAll(); showPage('rental'); window.scrollTo(0,0);
  if(typeof showToast==='function') showToast(`<strong>Your renewal plan is saved.</strong> Your new payment, what keeps it steady, and a countdown to your renewal are all here.${(_mcReady && typeof mcReal==='function' && mcReal() && !mcS().email)?`<br><button type="button" class="toast-btn" onclick="mcEmail(true,'onboard')">Email me a Monday money note</button>`:''}`);
}
function obImportHome(){
  const hp=obHomePlan(); if(!hp) return;
  _ob.quest='home'; _ob.step=2; obRender();
  const set=(id,v)=>{ const el=document.getElementById(id); if(el) el.value=String(v); };
  set('ob-a',hp.price); set('ob-b',hp.saved); set('ob-c',hp.monthly);
  try{ localStorage.removeItem('qs_home_plan'); }catch(e){}
  try{ QA.log('onb_import',{src:'home'}); }catch(e){}
  if(!state.onb) state.onb={}; state.onb.fromHomeCalc=true;
  obSubmit();
}
// Message match: someone arriving from the calculator sees their plan named in the first screen.
function lpMatchCalc(){
  // a link like /?lookup=RY.TO from a tool page: name the company and open it in the demo, no sign-up
  try{ const lk=sessionStorage.getItem('qs_lookup');
    if(lk){ const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary');
      let setN=0; try{ setN=(sessionStorage.getItem('qs_lookup_set')||'').split(',').filter(Boolean).length; }catch(e){}
      if(h&&sub&&setN>1){ h.innerHTML=`The Big Six banks: charts, earnings <span class="grad">and news.</span>`;
        sub.textContent='Open all six in the free demo, no sign-up. Tap between RBC, TD, Scotiabank, BMO, CIBC and National Bank. Make a free account later to save the ones you own.';
        if(btn){ btn.textContent='Open all six now'; btn.onclick=e=>{ e.preventDefault(); try{ QA.log('cta',{where:'lookup_set'}); }catch(_){} lpTryDemo(); }; }
        try{ QA.log('lp_match',{src:'lookup_set',n:setN}); }catch(e){}
        return; }
      if(h&&sub){ h.innerHTML=`${escHtml(lk)}: chart, earnings <span class="grad">and news.</span>`;
        sub.textContent='Open it now in the free demo, no sign-up. Make a free account later to save it to your holdings.';
        if(btn){ btn.textContent=`Open ${lk} now`; btn.onclick=e=>{ e.preventDefault(); try{ QA.log('cta',{where:'lookup'}); }catch(_){} lpTryDemo(); }; }
        try{ QA.log('lp_match',{src:'lookup'}); }catch(e){}
        return; } } }catch(e){}
  const pp=obPagePlan();
  if(pp){ const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary');
    if(h&&sub){
      if(pp.src==='tfsa27'){ h.innerHTML=(pp.room>0?`Your ${obMoney(pp.room)} of TFSA room.`:'Your TFSA room for 2027.')+' <span class="grad">Plan it free.</span>'; sub.textContent='See what filling it could grow into, and watch your TFSA grow as a tree with every deposit. No bank login. No card.'; if(btn) btn.textContent='Plan my TFSA room free'; }
      else if(pp.src==='pay'){ h.innerHTML=`Your ${escHtml(pp.name)} lands ${payDay(pp.date).replace(/^\w+, /,'')}. <span class="grad">Give it a job.</span>`; sub.textContent='Split your income into coin jars so every payment goes somewhere on purpose. Budgeting is free forever. No bank login. No card.'; if(btn) btn.textContent='Plan my budget free'; }
      else if(pp.src==='rrspdl'){ h.innerHTML='Your RRSP goal for March 1. <span class="grad">Set it free.</span>'; sub.textContent='Pick a monthly amount, count down to the deadline and watch your RRSP grow with every deposit. No bank login. No card.'; if(btn) btn.textContent='Set my RRSP goal free'; }
      else { h.innerHTML=(pp.saved>0?`You pay ${obMoney(pp.saved)} less tax in 2027.`:'Your 2027 budget.')+' <span class="grad">Give it a job.</span>'; sub.textContent='Turn your pay into coin jars so the money you keep goes somewhere on purpose. Budgeting is free forever. No bank login. No card.'; if(btn) btn.textContent='Plan my 2027 budget free'; }
      try{ QA.log('lp_match',{src:pp.src}); }catch(e){}
    }
    return; }
  const rp=obRenewPlan();
  if(rp){ const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary');
    if(h&&sub){ h.innerHTML='Your renewal, planned. <span class="grad">Save it free.</span>';
      sub.textContent='Keep your new payment, the lump sum that holds it steady, and a countdown to your renewal date. Housing tools are free for 14 days. Budgeting and debt stay free forever. No bank login. No card.';
      if(btn) btn.textContent='Save my renewal plan';
      try{ QA.log('lp_match',{src:'renew'}); }catch(e){} }
    return; }
  const plan=obCalcPlan();
  if(!plan){ const hp=obHomePlan();
    if(!hp){ const bp=obBudgetPlan(); if(!bp) return;
      const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary');
      if(!h||!sub) return;
      h.innerHTML='Your budget is ready. <span class="grad">Save it free.</span>';
      sub.textContent=`Save your ${obMoney(bp.income)} a month budget as coin jars and watch what you keep fill a treasure chest. No bank login. No card.`;
      if(btn) btn.textContent='Save my budget free';
      try{ QA.log('lp_match',{src:'budget'}); }catch(e){}
      return; }
    const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary');
    if(!h||!sub) return;
    h.innerHTML='Your home plan is ready. <span class="grad">Save it free.</span>';
    sub.textContent=`Save your ${obMoney(hp.price)} home plan and watch your down payment date get closer every month. No bank login. No card.`;
    if(btn) btn.textContent='Save my plan free';
    try{ QA.log('lp_match',{src:'home'}); }catch(e){}
    return; }
  const h=document.getElementById('lp-h1'), sub=document.getElementById('lp-sub'), btn=document.querySelector('.lp-hero-actions .lp-btn-primary'), n=plan.debts.length;
  if(!h||!sub) return;
  h.innerHTML='Your debt plan is ready. <span class="grad">Save it free.</span>';
  sub.textContent=`Save the ${n===1?'debt':n+' debts'} you typed in and watch the storm clear with every payment. No bank login. No card.`;
  if(btn) btn.textContent='Save my plan free';
  try{ QA.log('lp_match',{src:'calc',n}); }catch(e){}
}
// Run fn once the page is parsed and every script file has run. Scripts loaded with "defer" run while readyState is
// already "interactive" but before DOMContentLoaded, so readyState alone cannot tell; ask whether that event has fired yet.
function qsDomReady(fn){
  let fired=document.readyState==='complete';
  if(!fired && document.readyState!=='loading'){ try{ fired=performance.getEntriesByType('navigation')[0].domContentLoadedEventStart>0; }catch(e){ fired=true; } }
  if(fired) fn(); else document.addEventListener('DOMContentLoaded',fn);
}
qsDomReady(()=>setTimeout(lpMatchCalc,0));
function obImportCalc(){
  const plan=obCalcPlan(); if(!plan) return;
  if(!state.onb) state.onb={};
  const typeOf=n=>/card|visa|master|amex/i.test(n)?'credit_card':/line/i.test(n)?'loc':/student|osap/i.test(n)?'student_loan':/car|auto|truck/i.test(n)?'car_loan':'other';
  dtFreshStart(); plan.debts.forEach(x=>{ const bal=Math.round(+x.b*100)/100; state.debts.push({name:String(x.n||'Debt').slice(0,40), type:typeOf(String(x.n||'')), balance:bal, origBalance:bal, min:Math.round(+x.m*100)/100, rate:Math.min(60,Math.max(0,+x.r||0))}); });
  state.debtStrategy=plan.method;
  if(Array.isArray(state.budgets) && !state.budgets.some(x=>x.cat==='Debt Payment')) state.budgets.push({cat:'Debt Payment',goal:0});
  try{ localStorage.removeItem('qs_calc_plan'); }catch(e){}
  const p0=pitSim(0), p1=pitSim(100), sooner=(p0.months-p1.months), saved=Math.max(0,p0.interest-p1.interest), n=plan.debts.length;
  _ob.quest='debt';
  _ob.reveal={ head: p0.canFinish===false?`Your ${n} debt${n===1?' is':'s are'} in. Let us find a plan that finishes`:`You could be debt-free by <span>${obMonthOut(p0.months)}</span>`, thenLabel: p0.canFinish===false?'Debt-free':obMonthOut(p0.months),
    now:{debts:JSON.parse(JSON.stringify(state.debts)), debtStrategy:state.debtStrategy}, then:{debts:[], debtStrategy:'snowball'},
    boost: sooner>0?`Your ${n===1?'debt is':n+' debts are'} saved. Add just $100 a month and you finish <b>${sooner} month${sooner===1?'':'s'} sooner</b>, keeping about <b>${obMoney(saved)}</b>.`:`Your ${n===1?'debt is':n+' debts are'} saved. Every extra dollar clears the storm sooner.`,
    steps:['Log your next payment and watch the storm calm','Put a monthly check-in in your calendar','Set up your coin jars to find extra money'],
    note:'These are the numbers you typed into the calculator. Change any of them on the Debt page.' };
  state.onb.quest='debt'; state.onb.at=new Date().toISOString(); state.onb.fromCalc=true;
  try{ recordActivity(); }catch(e){}
  try{ QA.log('onb_import',{n}); }catch(e){}
  save(); _ob.step=3; obRender();
}

// ── Payday reminder: a repeating event in the person's own calendar, set when they first see their date ──
function payNextFriday(){ const d=new Date(); d.setDate(d.getDate()+((5-d.getDay()+7)%7||7)); return d.toISOString().slice(0,10); }
function payCalHtml(where){
  if(typeof currentUser==='undefined' || !currentUser || currentUser.isDemo) return '';
  if(state.onb && state.onb.payCal) return `<div class="pay-cal done">Payday reminder is in your calendar. Log each payment and watch your date move.</div>`;
  try{ if(!window._payOffer){ window._payOffer=1; QA.log('pay_cal_offer',{w:where}); } }catch(e){}
  return `<div class="pay-cal" id="pay-cal-${where}">
    <div class="pay-cal-t"><b>Get a reminder on payday</b><span>Log the payment and see your date move. It goes in your own calendar, no email.</span></div>
    <div class="pay-cal-row">
      <label><span>How often</span><select id="pay-f-${where}" onchange="payFreqChange('${where}')"><option value="2w">Every 2 weeks</option><option value="sm">Twice a month (1st and 15th)</option><option value="m">Once a month</option></select></label>
      <label id="pay-dl-${where}"><span>Next payday</span><input type="date" id="pay-d-${where}" value="${payNextFriday()}"></label>
      <button type="button" class="pay-cal-go" onclick="payCalAdd('${where}')">Add to my calendar</button>
    </div></div>`;
}
function payFreqChange(w){ const f=document.getElementById('pay-f-'+w), dl=document.getElementById('pay-dl-'+w); if(f&&dl) dl.style.display=f.value==='sm'?'none':''; }
function payCalAdd(where){
  try{
    const f=(document.getElementById('pay-f-'+where)||{}).value||'2w';
    let ds=(document.getElementById('pay-d-'+where)||{}).value||payNextFriday();
    const pad=n=>String(n).padStart(2,'0'); let start=new Date(ds+'T12:00:00'); if(isNaN(start)) start=new Date(payNextFriday()+'T12:00:00');
    let rule;
    if(f==='sm'){ const t=new Date(); start=new Date(t.getFullYear(), t.getMonth()+(t.getDate()>=15?1:0), t.getDate()>=15?1:15, 12); rule='RRULE:FREQ=MONTHLY;BYMONTHDAY=1,15'; }
    else if(f==='m'){ rule='RRULE:FREQ=MONTHLY;BYMONTHDAY='+start.getDate(); }
    else if(f==='w'){ rule='RRULE:FREQ=WEEKLY'; }
    else { rule='RRULE:FREQ=WEEKLY;INTERVAL=2'; }
    const day=`${start.getFullYear()}${pad(start.getMonth()+1)}${pad(start.getDate())}`, now=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
    let dateTxt=''; try{ const sm=dtHeroSim(); if(sm && sm.canFinish && (state.debts||[]).length) dateTxt=' Right now your debt-free date is '+monthsToDateLabel(sm.months)+'.'; }catch(e){}
    const link='https://qualisight.ca/?utm_source=calendar&utm_campaign=payday', owes=(state.debts||[]).some(d=>(d.balance||0)>0.01);
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Qualisight//Payday//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT',
      'UID:payday-'+Date.now()+'@qualisight.ca','DTSTAMP:'+now,'DTSTART:'+day+'T090000','DURATION:PT10M',rule,
      'SUMMARY:'+(owes?'Payday: log a debt payment (Qualisight)':'Payday: plan this pay (Qualisight)'),'DESCRIPTION:'+(owes?'Two minutes. Log what you paid and see your debt-free date move.'+dateTxt.replace(/,/g,'\\,'):'Two minutes. Log what you spent and see what is safe to spend until next payday.')+' '+link,'URL:'+link,
      'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+(owes?'Payday: log a debt payment':'Payday: plan this pay'),'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
    const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'})); a.download='qualisight-payday-reminder.ics'; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500);
    if(!state.onb) state.onb={}; state.onb.payCal=f; state.onb.cal=true;
    try{ frCalSaved(f,start,where); }catch(e){}
    save();
    try{ QA.log('pay_cal_add',{f, w:where}); QA.log('cal_add',{kind:'payday'}); }catch(e){}
    const box=document.getElementById('pay-cal-'+where); if(box) box.outerHTML=payCalHtml(where);
    if(typeof showToast==='function') showToast('<strong>Payday reminder downloaded.</strong> Open the file to add it to your calendar.');
  }catch(e){ console.warn('payday reminder',e); }
}
// ── Welcome back: on a return visit, show what moved since last time ──
function wbSnap(){ try{ const sm=dtHeroSim(); const owed=(state.debts||[]).reduce((t,d)=>t+Math.max(0,d.balance||0),0);
  const dt=new Date(); dt.setDate(1); dt.setMonth(dt.getMonth()+(sm.canFinish?sm.months:0));
  return {t:Date.now(), owed:Math.round(owed), ym:sm.canFinish&&(state.debts||[]).length?dt.getFullYear()*12+dt.getMonth():null, label:sm.canFinish&&(state.debts||[]).length?monthsToDateLabel(sm.months):null}; }catch(e){ return null; } }
function wbCheck(){
  try{
    if(typeof currentUser==='undefined' || !currentUser || currentUser.isDemo || window._lpSandbox) return;
    const prev=state.wb, cur=wbSnap(); if(!cur) return;
    const sameDay=prev && new Date(prev.t).toDateString()===new Date().toDateString();
    if(!prev){ state.wb=cur; save(); return; }
    if(sameDay) return;
    const days=Math.max(1,Math.round((Date.now()-prev.t)/864e5));
    const paid=Math.max(0,(prev.owed||0)-(cur.owed||0));
    const moved=(prev.ym!=null && cur.ym!=null)? prev.ym-cur.ym : 0;
    const when=days===1?'since yesterday':`in the last ${days} days`;
    let head, sub, kind='none', page=cur.label?'debt':'monthly', btn=cur.label?'Log a payment':'Log spending';
    const closer=days>=45?`${Math.round(days/30)} months`:days>=28?'1 month':`${days} day${days===1?'':'s'}`;
    if(moved>0){ kind='moved'; head=`Your debt-free date moved ${moved} month${moved===1?'':'s'} closer`; sub=`It is now ${cur.label}.${paid>0?` You paid off ${fmt(paid)} ${when}.`:''}`; }
    else if(paid>0){ kind='paid'; head=`You paid off ${fmt(paid)} ${when}`; sub=cur.label?`Your debt-free date is ${cur.label}. Keep going and it moves closer.`:'Keep going.'; }
    else if(cur.label && moved<0){ kind='later'; head=`Your debt-free date is now ${cur.label}`; sub=`That is ${-moved} month${moved===-1?'':'s'} later than on your last visit. Log the payments you have made and it comes back.`; }
    else if(cur.label){ kind='still'; head=`You are ${closer} closer. Your debt-free date is still ${cur.label}`; sub='Log this month\'s payment and watch it move closer.'; }
    else {
      let H=null, W=null; try{ H=frHomeFacts(); }catch(e){} try{ W=swData(); }catch(e){}
      if(H && H.ok && H.label){ kind='home'; page='rental'; btn='Update my savings'; head=`Welcome back. Your down payment month is ${H.label}`; sub='Update what you have saved since last time and see if it moved closer.'; }
      else if(W && W.goal>0 && (state.income||[]).length){ kind='payday'; let nd=null; try{ if(state.fr&&state.fr.next) nd=frRoll(state.fr.next,state.fr.f||'2w'); }catch(e){}
        head=W.remain>0?`Welcome back. About ${fmtW(W.perDay)} a day is safe to spend`:'Welcome back. Everyday spending is past this month\'s plan';
        sub=(nd?`Your next payday is ${frDayLabel(nd)}. `:'')+'Log what you spent since last time and this stays true.'; }
      else { head='Welcome back'; sub='Log what you spent today to keep your jars and streak up to date.'; }
    }
    window._wb={head,sub,debt:!!cur.label,page,btn};
    state.wb=cur; save();
    QA.log('wb_shown',{d:days, moved, paid:paid>0});
    QA.log('return_card',{d:Math.min(days,999), k:kind, g:(state.fr&&state.fr.goal)||''});
    wbRender();
  }catch(e){ console.warn('welcome back',e); }
}
function wbRender(){
  const W=window._wb; const pg=document.getElementById('page-dashboard'); if(!W||!pg) return;
  let el=document.getElementById('wb-card'); if(!el){ el=document.createElement('div'); el.id='wb-card'; el.className='wb-card'; pg.insertBefore(el, pg.firstElementChild); }
  el.innerHTML=`<div class="wb-txt"><b>${W.head}</b><span>${W.sub}</span></div>
    <button type="button" class="wb-go" onclick="wbGo()">${W.btn||(W.debt?'Log a payment':'Log spending')}</button>
    <button type="button" class="wb-x" aria-label="Close" onclick="document.getElementById('wb-card').remove();window._wb=null">×</button>`;
}
function wbGo(){ try{ QA.log('wb_click',{}); }catch(e){} const W=window._wb; const el=document.getElementById('wb-card'); if(el) el.remove(); window._wb=null; showPage((W&&W.page)||(W&&W.debt?'debt':'monthly')); }

// A monthly check-in that lives in the person's own calendar. No email system needed.
function nudgeCheckin(what){
  try{
    if(!currentUser || currentUser.isDemo) return false;
    if(!state.onb) state.onb={};
    if(state.onb.cal || state.onb.calAsked) return false;
    state.onb.calAsked=true; save();
    setTimeout(()=>{ if(typeof showToast==='function') showToast(`<strong>${what} That is how it starts.</strong><br>Want a nudge to come back?<br>${_mcReady?`<button type="button" class="toast-btn" onclick="mcEmail(true,'toast')">Email me Mondays</button> `:''}<button type="button" class="toast-btn" onclick="calCheckin()">${_mcReady?'Use my calendar':'Add a monthly check-in'}</button>`); try{ QA.log('cal_nudge',{}); }catch(e){} }, 1200);
    return true;
  }catch(e){ return false; }
}
function calCheckin(){
  const d=new Date(); d.setMonth(d.getMonth()+1, 1);
  const pad=n=>String(n).padStart(2,'0'), day=`${d.getFullYear()}${pad(d.getMonth()+1)}01`, now=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Qualisight//Check-in//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT',
    'UID:checkin-'+Date.now()+'@qualisight.ca','DTSTAMP:'+now,'DTSTART:'+day+'T090000','DURATION:PT15M','RRULE:FREQ=MONTHLY;BYMONTHDAY=1',
    'SUMMARY:Money check-in (Qualisight)','DESCRIPTION:Fifteen minutes. Log your payments\\, check your jars\\, and see how far you have come. https://qualisight.ca','URL:https://qualisight.ca',
    'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Money check-in','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  try{ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'})); a.download='qualisight-check-in.ics'; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500); }catch(e){}
  if(!state.onb) state.onb={}; state.onb.cal=true;
  try{ QA.log('cal_add',{}); }catch(e){}
  save(); if(typeof renderDashboardPlus==='function') renderDashboardPlus();
  if(typeof showToast==='function') showToast('<strong>Check-in downloaded.</strong> Open the file to add it to your calendar. It repeats on the 1st of each month.');
}
// One take-home number becomes income plus nine starting jar goals. Existing goals are never overwritten.
function obFillJars(a){
  if(!Array.isArray(state.income)) state.income=[];
  state.income.push({name:'Paycheque', actual:Math.round(a*100)/100});
  const split={'Rent/Mortgage':0.30,'Food & Groceries':0.12,'Utilities':0.05,'Transportation':0.08,'Entertainment':0.05,'Shopping':0.05,'Insurance':0.04,'Debt Payment':0.06,'Other':0.05};
  if(!Array.isArray(state.budgets)) state.budgets=[];
  Object.entries(split).forEach(([cat,p])=>{ const g=Math.round(a*p/10)*10; const ex=state.budgets.find(x=>x.cat===cat); if(ex){ if(!(ex.goal>0)) ex.goal=g; } else state.budgets.push({cat,goal:g}); });
}
function bmStartHtml(){
  return `<div class="bm-qs"><b>Start with one number</b>
    <p>What lands in your bank account each month, after tax? We split it into nine coin jars as a starting point. Change any of them later.</p>
    <div class="bm-qs-row"><label class="bm-qs-in"><em>$</em><input id="bm-qs-pay" type="text" inputmode="decimal" placeholder="3,500" autocomplete="off" aria-label="Monthly take-home pay" onkeydown="if(event.key==='Enter')bmQuickStart()" oninput="document.getElementById('bm-qs-err').textContent=''"></label>
      <button type="button" class="bm-qs-go" onclick="bmQuickStart()">Fill my jars</button></div>
    <div class="bm-qs-chips">${[2500,3500,4500,6000].map(v=>`<button type="button" onclick="document.getElementById('bm-qs-pay').value='${v.toLocaleString('en-CA')}'">${obMoney(v)}</button>`).join('')}</div>
    <div class="bm-qs-err" id="bm-qs-err" role="alert"></div>
    <small>A rough guess is fine. No bank login.</small></div>`;
}
function bmQuickStart(){
  const el=document.getElementById('bm-qs-pay'), err=document.getElementById('bm-qs-err');
  const a=Math.max(0, parseFloat(String(el&&el.value||'').replace(/[, $]/g,''))||0);
  if(!(a>0) || a>1000000){ if(err) err.textContent='Type roughly what you take home each month, for example 3,500.'; return; }
  obFillJars(a);
  try{ recordActivity(); }catch(e){}
  try{ QA.log('bm_quickstart',{}); }catch(e){}
  save(); renderAll(); showPage('monthly');
  if(typeof showToast==='function') showToast(`<strong>Your jars are ready.</strong> Keep about ${obMoney(a*0.2)} a month and your chest fills. Now log one thing you bought today.`);
  setTimeout(()=>{ const n=document.getElementById('exp-name'); if(n){ try{ n.scrollIntoView({behavior:'smooth',block:'center'}); n.focus({preventScroll:true}); }catch(e){} } }, 400);
}
function obPick(id){ _ob.quest=id; _ob.step=2; try{ QA.log('onb_pick',{q:id}); }catch(e){} obRender(); }
function obChip(id,v){ const el=document.getElementById(id); if(el){ el.value=Number(v).toLocaleString('en-CA'); obErr(''); } }
function obSeg(b){ b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); }
function obErr(t){ const e=document.getElementById('ob-err'); if(e) e.textContent=t; }
function obSubmit(){
  const q=_ob.quest, a=obNum('ob-a'), b=obNum('ob-b'), c=obNum('ob-c');
  if(!state.onb) state.onb={};
  if(q==='debt'){
    if(!(a>0)) return obErr('Type roughly how much you owe. A guess is fine.');
    const pick=document.querySelector('#ob-dtype button.on'), T=OB_DEBT_TYPES.find(x=>x[0]===(pick&&pick.dataset.v))||OB_DEBT_TYPES[0];
    const interest=a*T[2]/1200, min=b>0?b:Math.max(25,Math.round(a*0.03));
    if(min<=interest+1) return obErr(`At about ${T[2]}% interest, ${obMoney(a)} grows by ${obMoney(interest)} a month. Enter a payment above that so the plan can finish.`);
    dtFreshStart(); state.debts.push({name:T[1], type:T[0], balance:a, origBalance:a, min, rate:T[2]});
    if(Array.isArray(state.budgets) && !state.budgets.some(x=>x.cat==='Debt Payment')) state.budgets.push({cat:'Debt Payment',goal:0});
    const p0=pitSim(0), p1=pitSim(100);
    const sooner=(p0.months-p1.months), saved=Math.max(0,p0.interest-p1.interest);
    _ob.reveal={ head:`You could be debt-free by <span>${obMonthOut(p0.months)}</span>`, thenLabel:obMonthOut(p0.months),
      now:{debts:JSON.parse(JSON.stringify(state.debts)), debtStrategy:state.debtStrategy||'snowball'}, then:{debts:[], debtStrategy:'snowball'},
      boost: sooner>0?`Add just $100 a month and you finish <b>${sooner} month${sooner===1?'':'s'} sooner</b>, keeping about <b>${obMoney(saved)}</b> that would have gone to interest.`:`You are already on a fast plan. Every extra dollar clears the storm sooner.`,
      steps:['Log your next payment and watch the storm calm','Add any other debts so the date is exact','Set up your coin jars to find extra money'],
      note:`This is an estimate. It assumes about ${T[2]}% interest (typical for a ${T[1].toLowerCase()}), your ${obMoney(min)} a month payment, and no new borrowing. Fix the rate on the Debt page for an exact date.`, proj:true };
  }
  if(q==='budget'){
    if(!(a>0)) return obErr('Type roughly what you take home each month.');
    obFillJars(a);
    const keep=Math.round(a*0.20), nowS=JSON.parse(JSON.stringify(state));
    const thenS=JSON.parse(JSON.stringify(state)); thenS.expenses=[];
    _ob.reveal={ head:`Keep 20% and that is <span>${obMoney(keep*12)}</span> saved in a year`, thenLabel:'A full treasure chest',
      now:nowS, then:obSampleState('budget'),
      boost:`We split your ${obMoney(a)} into nine jars as a starting point. What you do not spend, about <b>${obMoney(keep)} a month</b>, fills your treasure chest.`,
      steps:['Log one thing you bought today','Change any jar that does not fit your life','Come back tomorrow to start your streak'],
      note:'The split is a common starting point, not a rule. Every jar can be changed.' };
  }
  if(q==='home'){
    if(!(a>=50000)) return obErr('Type the price of a home you would like, for example 650,000.');
    state.homeFund={price:a, saved:b, monthly:c}; // no 'reached' list yet, so stops already true are not celebrated as new
    const need=minDownPayment(a), gap=Math.max(0,need-b), m=c>0?Math.ceil(gap/c):null, m2=Math.ceil(gap/((c||0)+200));
    const nowS=JSON.parse(JSON.stringify(state)), thenS=JSON.parse(JSON.stringify(state)); thenS.homeFund={price:a, saved:a, monthly:c, reached:[]};
    _ob.reveal={ head: gap<=0?`You already have the <span>minimum down payment</span>`: m?`Your minimum down payment by <span>${obMonthOut(m)}</span>`:`You need <span>${obMoney(need)}</span> to get started`, thenLabel:'Keys in hand',
      now:nowS, then:thenS,
      boost: gap<=0?`${obMoney(need)} is the least a lender accepts on a ${obMoney(a)} home. Next come closing costs and the stress test, and the road shows both.`
        : `The least a lender accepts on a ${obMoney(a)} home is <b>${obMoney(need)}</b>. Saving $200 more a month gets you there by <b>${obMonthOut(m2)}</b>.`,
      steps:['Open the road and see all eight stops','Add your FHSA if you have one','Set up your coin jars to find more to save'],
      note:'Uses Canadian minimum down payment rules: 5% of the first $500,000 and 10% of the rest.' };
  }
  if(q==='grow'){
    if(!(a>0)) return obErr('Type any amount, even 25.');
    if(!state.grove) state.grove={history:{},badges:[],levels:{},plan:{}}; if(!state.grove.plan) state.grove.plan={};
    const acct=_ob.acct==='RRSP'?'RRSP':'TFSA', pk=acct==='RRSP'?'rrsp':'tfsa';
    state.grove.plan[pk]=Math.min(acct==='RRSP'?1500:1000, Math.round(a/25)*25||25);
    if(!Array.isArray(state.accounts)) state.accounts=[];
    if(!state.accounts.some(x=>x.type===acct)) state.accounts.push({id:'acc-'+Date.now(), type:acct, name:acct, holdings:[]});
    const r=0.05/12, n=120, fv=a*((Math.pow(1+r,n)-1)/r), put=a*n;
    const nowS=JSON.parse(JSON.stringify(state));
    const thenS={accounts:[{id:'t',type:acct,name:acct,holdings:[]}], portfolio:[{ticker:'XEQT',type:'ETF',shares:1,cost:put,price:fv,accountId:'t'}], grove:{history:{},badges:[],levels:{},plan:{}}};
    _ob.reveal={ head:`${obMoney(a)} a month could become about <span>${obMoney(fv)}</span>`, thenLabel:'In 10 years',
      now:nowS, then:thenS,
      boost:`That is <b>${obMoney(put)}</b> from you and about <b>${obMoney(fv-put)}</b> of growth. `+(acct==='RRSP'?'In an RRSP, what you put in lowers your taxable income, and the growth is not taxed until you take it out.':'In a TFSA, the growth is yours tax-free.'),
      steps:['Add your first holding to plant the tree','Set up your coin jars to find the money','Check back each month and watch it grow'],
      note:'Assumes 5% growth a year for illustration. Real returns go up and down and are never guaranteed.' };
  }
  state.onb.quest=q; state.onb.at=new Date().toISOString();
  if(_ob.fromPage){ state.onb.fromPage=_ob.fromPage; try{ localStorage.removeItem('qs_page_plan'); }catch(e){} _ob.fromPage=null; }
  _ob.acct=null;
  try{ recordActivity(); }catch(e){}
  try{ QA.log('onb_number',{q}); }catch(e){}
  save(); _ob.step=3; obRender();
}
function obFinish(){
  const q=OB_QUESTS.find(x=>x.id===_ob.quest);
  const pay=obNum('ob-pay');
  if(pay>0 && pay<1000000 && !(state.income||[]).length){ obFillJars(pay); try{ QA.log('bm_quickstart',{src:'onb'}); }catch(e){} save(); }
  try{ const g=({debt:'debt',budget:'payday',home:'home'})[_ob.quest]; if(g && !(state.fr&&state.fr.goal)){ const F=frS(); F.goal=g; F.at=new Date().toISOString(); } }catch(e){}
  dismissOnboarding(true);
  try{ QA.log('onb_done',{q:_ob.quest}); }catch(e){}
  renderAll(); showPage(q?q.page:'dashboard'); window.scrollTo(0,0);
  const first=(_ob.reveal&&_ob.reveal.steps&&_ob.reveal.steps[0])||'';
  if(typeof showToast==='function') showToast(`<strong>Your quest has started.</strong>${first?` First step: ${first.charAt(0).toLowerCase()+first.slice(1)}.`:''} Your full checklist is on the Dashboard.${(_mcReady && typeof mcReal==='function' && mcReal() && !mcS().email)?`<br><button type="button" class="toast-btn" onclick="mcEmail(true,'onboard')">Email me a Monday money note</button>`:''}`);
}
function obSkip(){ try{ QA.log('onb_skip',{step:_ob.step}); }catch(e){} if(!state.onb) state.onb={skipped:true}; dismissOnboarding(true); renderAll(); }

// ── The starter checklist: carries the first week, so people use the whole app ──
function obChecklist(){
  const o=state.onb||{}, q=o.quest;
  const hasJars=(state.income||[]).length>0 && (state.budgets||[]).some(b=>b.goal>0);
  const items=[ {t:'Pick your first quest', done:true} ];
  if(q==='debt')  items.push((state.debts||[]).length||o.noDebt ? {t:'Log a debt payment', done:(state.debts||[]).some(d=>(d.transactions||[]).length>0), go:"showPage('debt')"} : {t:'Add your debts', done:false, go:"showPage('debt')", alt:["I have none","obMark('noDebt')"]});
  if(q==='home')  items.push({t:'Visit the road home', done:!!o.sawHome, go:"obMark('sawHome');showPage('rental')"});
  if(q==='grow')  items.push({t:'Add your first holding', done:(state.portfolio||[]).length>0, go:"showPage('investments');addPortfolioEntry()"});
  items.push({t:'Fill your coin jars', done:hasJars, go:"showPage('monthly')"});
  items.push({t:'Log something you bought', done:(state.expenses||[]).length>0, go:"showPage('monthly')", alt:["Bring in from my bank","showPage('monthly');bringOpen('checklist')"]});
  if(q!=='debt') items.push({t:'Add a debt, or say you have none', done:(state.debts||[]).length>0 || !!o.noDebt, go:"showPage('debt')", alt:["I have none","obMark('noDebt')"]});
  const mcOn=typeof mcS==='function'&&!!mcS().email;
  if(_mcReady && !o.cal) items.push({t:'Get a Monday money note', done:mcOn, go:"mcEmail(true,'checklist')", alt:['Use my calendar','calCheckin()'], hint:'A short email each Monday with your streak and dates, plus a check-in on the 1st. No dollar amounts. Stop any time.'});
  else items.push({t:'Put a monthly check-in in your calendar', done:!!o.cal||mcOn, go:"calCheckin()"});
  items.push({t:'Come back tomorrow', done:(state.longestStreak||0)>=2, hint:'Open the app two days in a row to start a streak'});
  return items;
}
// Is the monthly check-in email set up on the server? Until it is, the app offers the calendar instead, so no one is promised an email that will not come.
let _mcReady=false, _mcReadyAsked=false;
function mcReadyCheck(){ if(_mcReadyAsked || typeof sb==='undefined') return; _mcReadyAsked=true;
  try{ sb.rpc('checkin_ready').then(({data})=>{ if(data===true){ _mcReady=true; try{ renderDashboardPlus(); }catch(e){} try{ frMailFill(); }catch(e){} } },()=>{}); }catch(e){} }
function obMark(k){ if(!state.onb) state.onb={}; state.onb[k]=true; save(); renderDashboardPlus(); }
function obChecklistHtml(){
  const o=state.onb; if(!o || o.hidden || (typeof currentUser!=='undefined'&&currentUser&&currentUser.isDemo)) return '';
  const items=obChecklist(), done=items.filter(i=>i.done).length, all=done===items.length;
  if(all && o.cheered) return '';
  if(all && !o.cheered){ o.cheered=true; save(); setTimeout(()=>{ if(typeof showToast==='function') showToast('<strong>Starter quests complete.</strong> You know your way around now.'); },400); }
  const next=items.find(i=>!i.done);
  return `<div class="obc card"><div class="obc-top"><div><div class="obc-title">${all?'Starter quests complete':'Your starter quests'}</div>
      <div class="obc-sub">${all?'Nice work. This card will tuck itself away.':`${done} of ${items.length} done. Next: <b>${next.t}</b>`}</div></div>
      <button type="button" class="obc-x" onclick="obMark('hidden')" aria-label="Hide starter quests">×</button></div>
    <div class="obc-bar"><i style="width:${Math.round(done/items.length*100)}%"></i></div>
    <div class="obc-list">${items.map(i=>`<div class="obc-item${i.done?' done':''}${i===next?' next':''}">
      <span class="obc-check">${i.done?'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>':''}</span>
      <span class="obc-t">${i.t}${i.hint&&!i.done?`<small>${i.hint}</small>`:''}</span>
      ${!i.done&&i.alt?`<button type="button" class="obc-alt" onclick="${i.alt[1]}">${i.alt[0]}</button>`:''}
      ${!i.done&&i.go?`<button type="button" class="obc-go" onclick="${i.go}">${i===next?'Do it':'Go'}</button>`:''}</div>`).join('')}</div>
    ${all?'':setupOfferHtml('checklist')}</div>`;
}
// A free 15-minute setup with Lucas, offered inside the app to people who are setting up. Opens an email to him; nothing is sent until they press send.
function setupOfferHtml(src){
  const u=(typeof currentUser!=='undefined'&&currentUser)||null; if(!u || u.isDemo) return '';
  const first=String(u.name||'').split(' ')[0];
  const body=encodeURIComponent(`Hi Lucas,\n\nI'd like the free 15-minute setup.\n\nWhat I want help with: \nTimes that work for me: \n\n${first}`);
  return `<div class="setup-offer"><span>Want a hand setting up? Lucas, who built Qualisight, does free 15-minute calls to help you get started.</span>
    <a class="setup-offer-btn" href="mailto:hello@qualisight.ca?subject=${encodeURIComponent('Free 15-minute setup')}&body=${body}" onclick="try{QA.log('setup_offer_click',{src:'${src}'})}catch(e){}">Email Lucas</a></div>`;
}

// ══════════════════════════════════════════
// FIRST RESULT: three taps to one number about your own money, then one reason to come back.
// Shown once, right after sign-up, in place of the old first onboarding screen. It asks what the person wants
// help with, then the one or two numbers that answer it, and shows the result with the app's own math
// (pitSim for debt, obFillJars and swData for payday, minDownPayment and mcHome for a home).
// Every question can be skipped, and a skip lands on a worked example with a one-number shortcut, never an empty app.
// Events are step names and counts only. Nothing the person types is ever sent.
// ══════════════════════════════════════════
const FR_GOALS=[
  {id:'debt',   quest:'debt',   page:'debt',    t:'Pay off debt',                   s:'See the month you will be debt-free',
   ic:'<path d="M12 3v18"/><path d="M17 7.5c0-1.9-2.2-3-5-3s-5 1.1-5 3 2.2 3 5 3.5 5 1.6 5 3.5-2.2 3-5 3-5-1.1-5-3"/>'},
  {id:'payday', quest:'budget', page:'monthly', t:'Stop running out before payday', s:'See what is safe to spend each day',
   ic:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M9 15l2 2 4-4"/>'},
  {id:'home',   quest:'home',   page:'rental',  t:'Save for a home',                s:'See your down payment and the month you reach it',
   ic:'<path d="M3 11.5L12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/>'}
];
// how often people are paid: [id, label, paycheques in a month]
const FR_FREQ=[['w','Every week',52/12],['2w','Every 2 weeks',26/12],['sm','Twice a month',2],['m','Once a month',1]];
const _fr={ step:1, goal:null, v:{}, t0:0, ex:false };
function frLog(n,p){ try{ QA.log(n,p||{}); }catch(e){} }
function frGoal(){ return FR_GOALS.find(g=>g.id===_fr.goal)||null; }
function frSecs(){ return Math.max(0,Math.min(3600,Math.round((Date.now()-(_fr.t0||Date.now()))/1000))); }
function frIso(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function frToday(){ const t=new Date(); t.setHours(12,0,0,0); return t; }
function frDayLabel(d){ return d.toLocaleDateString('en-CA',{weekday:'long',month:'long',day:'numeric'}); }
function frDaysTo(d){ return Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate(),12)-frToday())/864e5); }
function frInDays(n){ return n<=0?'today':n===1?'tomorrow':'in '+n+' days'; }
// The next payday on or after today, from one known payday and how often it repeats.
function frRoll(iso,f){
  let d=new Date(String(iso||'')+'T12:00:00'); const t=frToday(); if(isNaN(d)) return null;
  const anchor=d.getDate(); let n=0;
  while(d<t && n++<800){
    if(f==='w') d.setDate(d.getDate()+7);
    else if(f==='2w') d.setDate(d.getDate()+14);
    else if(f==='sm') d = d.getDate()<15 ? new Date(d.getFullYear(),d.getMonth(),15,12) : new Date(d.getFullYear(),d.getMonth()+1,1,12);
    else { const y=d.getFullYear(), m=d.getMonth()+1; d=new Date(y,m,Math.min(anchor,new Date(y,m+1,0).getDate()),12); }
  }
  return d;
}
function frNextSemi(){ const t=frToday(); return t.getDate()<=1 ? new Date(t.getFullYear(),t.getMonth(),1,12) : t.getDate()<=15 ? new Date(t.getFullYear(),t.getMonth(),15,12) : new Date(t.getFullYear(),t.getMonth()+1,1,12); }
function frFirstOfNext(){ const t=frToday(); return new Date(t.getFullYear(),t.getMonth()+1,1,12); }
function frS(){ if(!state.fr||typeof state.fr!=='object') state.fr={v:1}; return state.fr; }

// Old step 1 used to live in obRender. Plans typed on a public calculator page still get their one-tap button here.
function frImportBtns(){
  try{
    const or='<div class="ob2-safe" style="margin:-0.2rem 0 0.9rem">Or pick a different place to start below.</div>';
    const pp=obPagePlan(); if(pp) return `<button type="button" class="ob2-go ob2-import" onclick="frImport('page')">${obPageLabel(pp).replace(/<\/?b>/g,'')}</button>${or}`;
    const rp=obRenewPlan(); if(rp && !((state.homeGuide||{}).own||{}).bal) return `<button type="button" class="ob2-go ob2-import" onclick="frImport('renew')">Use my mortgage renewal plan</button>${or}`;
    const cp=(!(state.debts||[]).length && obCalcPlan()); if(cp) return `<button type="button" class="ob2-go ob2-import" onclick="frImport('calc')">Use the ${cp.debts.length===1?'debt':cp.debts.length+' debts'} I already typed in</button>${or}`;
    const hp=(!(state.homeFund&&state.homeFund.price) && obHomePlan()); if(hp) return `<button type="button" class="ob2-go ob2-import" onclick="frImport('home')">Use my ${obMoney(hp.price)} home plan</button>${or}`;
    const bp=(!(state.expenses||[]).length && obBudgetPlan()); if(bp) return `<button type="button" class="ob2-go ob2-import" onclick="frImport('budget')">Use my ${obMoney(bp.income)} a month budget</button>${or}`;
  }catch(e){ console.warn('saved plan',e); }
  return '';
}
function frImport(k){
  frLog('fr_import',{k});
  try{ ({page:obImportPage, renew:obImportRenew, calc:obImportCalc, home:obImportHome, budget:obImportBudget})[k](); }catch(e){ console.warn('import',e); }
}

function showOnboarding(){
  _ob.step=1; _ob.quest=null; _ob.v={};
  _fr.step=1; _fr.goal=null; _fr.v={}; _fr.ex=false; _fr.noGoal=false; _fr.t0=Date.now();
  let hint=''; try{ hint=sessionStorage.getItem('qs_fr_hint')||''; sessionStorage.removeItem('qs_fr_hint'); }catch(e){}
  _fr.hint=FR_GOALS.some(g=>g.id===hint)?hint:'';
  document.getElementById('onboarding-overlay').classList.add('open');
  frLog('fr_open',{hint:_fr.hint||'none'});
  frRender();
}
function frDots(n){ return `<div class="ob2-dots" aria-label="Step ${Math.min(n,3)} of 3">${[1,2,3].map(i=>`<i class="${i===n?'on':i<n?'done':''}"></i>`).join('')}</div>`; }
function frField(id,label,ph,help,unit){
  return `<label class="ob2-field" for="${id}"><span>${label}</span><div class="ob2-input${unit==='%'?' fr-pct':''}"><em>${unit||'$'}</em><input id="${id}" type="text" inputmode="decimal" placeholder="${ph}" autocomplete="off" oninput="obErr('')" onkeydown="if(event.key==='Enter'){event.preventDefault();frNext()}"></div>${help?`<small>${help}</small>`:''}</label>`;
}
function frChips(id,vals,fmtFn){ return `<div class="ob2-chips">${vals.map(v=>`<button type="button" onclick="obChip('${id}',${v})">${(fmtFn||obMoney)(v)}</button>`).join('')}</div>`; }
function frBox(){ return document.querySelector('#onboarding-overlay .ob-box'); }
function frFoot(skipLabel){
  return `<div class="ob2-err" id="ob-err" role="alert"></div>
    <button type="button" class="ob2-go" id="fr-go" onclick="frNext()">${_fr.step===3?'Show my result':'Next'}</button>
    <div class="ob2-safe">No bank login. Only you can see this.</div>
    <div class="ob2-row"><button type="button" class="ob2-skip" onclick="frBack()">Back</button><button type="button" class="ob2-skip" onclick="frSkip()">${skipLabel||'Skip this question'}</button></div>`;
}
function frRender(){
  const box=frBox(); if(!box) return;
  const first=(typeof currentUser!=='undefined'&&currentUser&&currentUser.name&&!currentUser.isDemo)?String(currentUser.name).split(' ')[0]:'';
  const G=frGoal();
  if(_fr.step===1 || !G){
    _fr.step=1;
    box.innerHTML=`<div class="ob2 fr">${frDots(1)}
      <div class="ob2-kicker">Welcome${first?', '+escHtml(first):''}</div>
      <h2 class="ob2-title">What do you want help with first?</h2>
      <p class="ob2-sub">Three quick taps and you see a real number about your own money.</p>
      ${frImportBtns()}
      <div class="fr-goals">${FR_GOALS.map(g=>`<button type="button" class="fr-goal${g.id===_fr.hint?' pick':''}" onclick="frPick('${g.id}')">
        <span class="fr-goal-ic" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${g.ic}</svg></span>
        <span class="fr-goal-t"><b>${g.t}</b><i>${g.s}</i></span></button>`).join('')}</div>
      <div class="ob2-row fr-row1"><button type="button" class="ob2-skip" onclick="frSkip()">Skip for now</button><button type="button" class="ob2-skip" onclick="frGrow()">I want to track my TFSA or RRSP</button></div></div>`;
    return;
  }
  let body='', title='', skip='';
  if(G.id==='debt' && _fr.step===2){
    title='How much do you owe on your biggest debt?';
    body=`<div class="ob2-field"><span>What kind of debt is it?</span><div class="ob2-pick" id="ob-dtype">${OB_DEBT_TYPES.map(([v,l],i)=>`<button type="button" data-v="${v}" class="${(_fr.v.type?_fr.v.type===v:i===0)?'on':''}" onclick="obSeg(this)">${l}</button>`).join('')}</div></div>
      ${frField('ob-a','About how much do you owe on it?','5,000','A rough guess is fine. You can fix it later.')}${frChips('ob-a',[2000,5000,10000,20000])}
      <button type="button" class="fr-shot" onclick="shotOpen('onboard')">Or snap a screenshot of it in your bank's app</button>`;
  }
  if(G.id==='debt' && _fr.step===3){
    const T=OB_DEBT_TYPES.find(x=>x[0]===_fr.v.type)||OB_DEBT_TYPES[0];
    title='What do you pay on it each month?';
    skip='I am not sure, use typical numbers';
    body=`${frField('ob-b','Your monthly payment',String(frTypicalPay(_fr.v.bal,T[2])),'What you really pay, not just the minimum.')}
      ${frField('ob-c','Interest rate, percent a year',String(T[2]),`Your statement shows it. Leave it blank and we use ${T[2]}%, a typical rate for a ${T[1].toLowerCase()}.`,'%')}`;
  }
  if(G.id==='payday' && _fr.step===2){
    title='How often are you paid?';
    skip='Skip, use every 2 weeks';
    body=`<div class="fr-opts" id="fr-freq">${FR_FREQ.map(([v,l])=>`<button type="button" class="fr-opt${_fr.v.f===v?' on':''}" onclick="frFreq('${v}')">${l}</button>`).join('')}</div>`;
  }
  if(G.id==='payday' && _fr.step===3){
    const f=_fr.v.f||'2w';
    title='How much is each paycheque?';
    body=`${frField('ob-a','What lands in your bank each payday, after tax?','1,600','A rough guess is fine.')}${frChips('ob-a',f==='w'?[600,800,1000,1300]:f==='m'?[2500,3500,4500,6000]:[1200,1600,2000,2600])}
      ${f==='sm'?`<div class="ob2-safe fr-left">We use the 1st and the 15th as your paydays.</div>`:`<label class="ob2-field" for="fr-payday"><span>When is your next payday?</span><input class="fr-date" id="fr-payday" type="date" value="${payNextFriday()}" min="${frIso(frToday())}"></label>`}`;
  }
  if(G.id==='home' && _fr.step===2){
    title='What price of home are you aiming for?';
    body=`${frField('ob-a','Home price','650,000','A rough guess is fine. You can change it later.')}${frChips('ob-a',[500000,650000,800000,1000000],v=>v>=1000000?'$1 million':'$'+(v/1000)+'k')}`;
  }
  if(G.id==='home' && _fr.step===3){
    title='How much have you saved so far?';
    skip='Skip, I am starting from zero';
    body=`${frField('ob-b','Saved for it so far','0','Count your FHSA and anything set aside for the down payment.')}
      ${frField('ob-c','How much can you save each month?','500','Zero is fine. We will show what a little would do.')}`;
  }
  box.innerHTML=`<div class="ob2 fr">${frDots(_fr.step)}
    <div class="ob2-kicker">${G.t}</div>
    <h2 class="ob2-title">${title}</h2>
    <div class="ob2-form">${body}</div>
    ${G.id==='payday'&&_fr.step===2 ? `<div class="ob2-err" id="ob-err" role="alert"></div><div class="ob2-row"><button type="button" class="ob2-skip" onclick="frBack()">Back</button><button type="button" class="ob2-skip" onclick="frSkip()">${skip}</button></div>` : frFoot(skip)}</div>`;
  if(!(G.id==='payday'&&_fr.step===2)) setTimeout(()=>{ try{ document.getElementById(_fr.step===2||G.id==='payday'?'ob-a':'ob-b').focus(); }catch(e){} }, 250);
}
function frTypicalPay(bal,rate){ const a=+bal||0, interest=a*(+rate||0)/1200; let p=Math.max(25,Math.round(a*0.03)); if(p<=interest+1) p=Math.ceil(interest)+Math.max(25,Math.round(a*0.01)); return p; }
function frPick(id){ _fr.goal=id; _fr.step=2; _fr.v={}; _fr.noGoal=false; frLog('fr_goal',{g:id}); frLog('onb_pick',{q:(frGoal()||{}).quest}); frRender(); }
function frGrow(){ frLog('fr_goal',{g:'grow'}); obPick('grow'); }
function frBack(){ if(_fr.ex){ _fr.ex=false; _fr.step=1; _fr.goal=null; } else _fr.step=Math.max(1,_fr.step-1); frRender(); }
function frFreq(v){ _fr.v.f=v; frLog('fr_number',{g:'payday',step:2}); _fr.step=3; frRender(); }
// A typed value that is not a usable number: letters, zero, negative or far too large.
function frBad(n,max){ return !(n>0) || n>max; }
function frNext(){
  const G=frGoal(); if(!G) return;
  const a=obNum('ob-a'), b=obNum('ob-b'), c=obNum('ob-c');
  if(G.id==='debt' && _fr.step===2){
    if(frBad(a,9999999)) return obErr(a>9999999?'That looks too high for one debt. Type what you owe on your biggest one, for example 5,000.':'Type roughly how much you owe, for example 5,000. A guess is fine.');
    const pick=document.querySelector('#ob-dtype button.on'); _fr.v.type=(pick&&pick.dataset.v)||OB_DEBT_TYPES[0][0]; _fr.v.bal=Math.round(a*100)/100;
    frLog('fr_number',{g:'debt',step:2}); _fr.step=3; return frRender();
  }
  if(G.id==='debt' && _fr.step===3){
    const T=OB_DEBT_TYPES.find(x=>x[0]===_fr.v.type)||OB_DEBT_TYPES[0];
    const rEl=document.getElementById('ob-c'), rTxt=rEl?String(rEl.value).trim():'';
    let rate=T[2], est=false;
    if(rTxt!==''){ const r=parseFloat(rTxt.replace(/[%,\s]/g,'')); if(!(r>=0) || r>60) return obErr('Type the yearly interest rate as a number from 0 to 60, for example 20.99. Or leave it blank to use a typical rate.'); rate=Math.round(r*100)/100; } else est=true;
    const bTxt=String((document.getElementById('ob-b')||{}).value||'').trim();
    let pay;
    if(bTxt===''){ pay=frTypicalPay(_fr.v.bal,rate); est=true; }
    else { if(frBad(b,9999999)) return obErr('Type what you pay each month, for example 150. Or leave it blank and we will use a typical payment.');
      const interest=_fr.v.bal*rate/1200; if(b<=interest+1) return obErr(`At ${rate}% interest, ${obMoney(_fr.v.bal)} grows by about ${obMoney(interest)} a month. Type a payment above that so the plan can finish.`);
      pay=Math.round(b*100)/100; }
    frLog('fr_number',{g:'debt',step:3,est});
    return frCommitDebt(rate,pay,est);
  }
  if(G.id==='payday' && _fr.step===3){
    if(frBad(a,250000)) return obErr(a>250000?'That looks too high for one paycheque. Type what lands in your bank each payday, for example 1,600.':'Type roughly what lands in your bank each payday, for example 1,600.');
    const f=_fr.v.f||'2w'; let nd=null;
    if(f==='sm') nd=frNextSemi(); else { const el=document.getElementById('fr-payday'); nd=frRoll((el&&el.value)||payNextFriday(), f)||frRoll(payNextFriday(), f); }
    frLog('fr_number',{g:'payday',step:3});
    return frCommitPay(a,f,nd);
  }
  if(G.id==='home' && _fr.step===2){
    if(!(a>=50000) || a>50000000) return obErr(a>50000000?'That looks too high. Type the price of a home you would like, for example 650,000.':'Type the price of a home you would like, for example 650,000.');
    _fr.v.price=Math.round(a); frLog('fr_number',{g:'home',step:2}); _fr.step=3; return frRender();
  }
  if(G.id==='home' && _fr.step===3){
    if(b>50000000 || c>1000000) return obErr('One of those looks too high. Type what you have saved and what you can save each month.');
    frLog('fr_number',{g:'home',step:3});
    return frCommitHome(_fr.v.price, b, c, false);
  }
}
// Skipping never ends on an empty screen. With enough to go on we fill in typical numbers, otherwise we show a worked example.
function frSkip(){
  const G=frGoal();
  frLog('fr_skip',{g:G?G.id:'none',step:_fr.step}); frLog('onb_skip',{step:_fr.step});
  if(!G || _fr.step===1){ _fr.noGoal=true; return frExample('debt'); }
  if(G.id==='debt'){ if(_fr.step===3 && _fr.v.bal>0){ const T=OB_DEBT_TYPES.find(x=>x[0]===_fr.v.type)||OB_DEBT_TYPES[0]; return frCommitDebt(T[2], frTypicalPay(_fr.v.bal,T[2]), true); } return frExample('debt'); }
  if(G.id==='payday'){ if(_fr.step===2){ _fr.v.f='2w'; _fr.step=3; return frRender(); } return frExample('payday'); }
  if(G.id==='home'){ if(_fr.step===3 && _fr.v.price>0) return frCommitHome(_fr.v.price,0,0,true); return frExample('home'); }
}

// ── Saving the answers as real data, with the same rules the rest of the app uses ──
function frMark(goal,est){
  if(!state.onb) state.onb={};
  const G=FR_GOALS.find(g=>g.id===goal);
  state.onb.quest=G?G.quest:goal; state.onb.at=new Date().toISOString();
  const F=frS(); F.goal=goal; F.at=F.at||new Date().toISOString(); F.est=!!est; delete F.skipped;
  try{ recordActivity(); }catch(e){}
  frLog('onb_number',{q:state.onb.quest});
}
function frCommitDebt(rate,pay,est){
  const T=OB_DEBT_TYPES.find(x=>x[0]===_fr.v.type)||OB_DEBT_TYPES[0];
  dtFreshStart(); state.debts.push({name:T[1], type:T[0], balance:_fr.v.bal, origBalance:_fr.v.bal, min:pay, rate});
  if(Array.isArray(state.budgets) && !state.budgets.some(x=>x.cat==='Debt Payment')) state.budgets.push({cat:'Debt Payment',goal:0});
  _fr.goal='debt'; frMark('debt',est); save(); frResult();
}
function frCommitPay(per,f,nextDate){
  const F=FR_FREQ.find(x=>x[0]===f)||FR_FREQ[1], monthly=Math.round(per*F[2]*100)/100;
  if(!(state.income||[]).length) obFillJars(monthly);
  _fr.goal='payday'; frMark('payday',false);
  const S=frS(); S.f=F[0]; if(nextDate) S.next=frIso(nextDate);
  save(); frResult();
}
function frCommitHome(price,saved,monthly,est){
  state.homeFund={price, saved:Math.round((+saved||0)*100)/100, monthly:Math.round((+monthly||0)*100)/100};
  _fr.goal='home'; frMark('home',est); save(); frResult();
}
// Called when debts arrive another way during the flow (a screenshot), so they land on the same result screen.
function frAfterImport(goal){ _fr.goal=goal; frMark(goal,false); save(); frResult(); }

// ── The numbers shown on the result screen. All of it comes from existing app functions. ──
function frDebtFacts(){
  const P0=pitSim(0), P50=pitSim(50);
  if(!P0.canFinish) return {ok:false};
  const sooner=P50.canFinish?P0.months-P50.months:0, saved=P50.canFinish?Math.max(0,P0.interest-P50.interest):0;
  return {ok:true, months:P0.months, label:monthsToDateLabel(P0.months), sooner, saved, label50:P50.canFinish?monthsToDateLabel(P50.months):null, after:P0.series&&P0.series.length>1?P0.series[1]:null, now:P0.series?P0.series[0]:null};
}
function frPayFacts(){
  const W=swData(); const S=state.fr||{};
  let nd=null; if(S.next) nd=frRoll(S.next,S.f||'2w');
  const days=nd?frDaysTo(nd):null;
  const t=new Date(), left=new Date(t.getFullYear(),t.getMonth()+1,0).getDate()-t.getDate()+1;   // the daily amount is for this month, so only total it up to month end
  return {ok:W.goal>0, perDay:W.perDay, over:W.remain<=0, goal:W.goal, income:W.income, next:nd, days, total:(nd&&days>1&&days<=left)?W.perDay*days:null};
}
function frHomeFacts(){
  const h=state.homeFund; if(!h||!(h.price>0)) return {ok:false};
  const need=minDownPayment(h.price), gap=Math.max(0,need-(h.saved||0)), M=mcHome();
  const m50=gap>0?Math.ceil(gap/((h.monthly||0)+50)):0;
  // a month more than 30 years out is not a plan, so no date is shown for it
  const far=m=>!(m>=0) || m>360;
  return {ok:true, need, gap, price:h.price, saved:h.saved||0, monthly:h.monthly||0, months:M&&!far(M.m)?M.m:null, label:M&&M.t!=='reached'&&!far(M.m)?M.t:null, m50, label50:gap>0&&!far(m50)?monthsToDateLabel(m50):null, twenty:Math.abs(need-h.price*0.20)<0.5};
}
function frCalHtml(){
  if(typeof currentUser==='undefined' || !currentUser || currentUser.isDemo) return '';
  const g=_fr.goal, S=state.fr||{};
  if(state.onb && (state.onb.payCal||state.onb.cal)) return `<div class="pay-cal done" id="pay-cal-fr">It is in your calendar. See you then.</div>`;
  if(g==='payday' && S.next){
    const nd=frRoll(S.next,S.f)||frToday();
    return `<div class="pay-cal" id="pay-cal-fr"><div class="pay-cal-t"><b>Come back on payday: ${frDayLabel(nd)}</b><span>Add it to your own calendar. Two minutes each payday keeps you ahead of your money. No email.</span></div>
      <input type="hidden" id="pay-f-fr" value="${S.f}"><input type="hidden" id="pay-d-fr" value="${frIso(nd)}">
      <div class="pay-cal-row"><button type="button" class="pay-cal-go" onclick="payCalAdd('fr')">Add payday to my calendar</button></div></div>`;
  }
  if(g==='home'){
    return `<div class="pay-cal" id="pay-cal-fr"><div class="pay-cal-t"><b>Come back on the 1st: ${frDayLabel(frFirstOfNext())}</b><span>Add a monthly check-in to your own calendar. Update what you have saved and watch the month move closer. No email.</span></div>
      <div class="pay-cal-row"><button type="button" class="pay-cal-go" onclick="frCalMonthly()">Add it to my calendar</button></div></div>`;
  }
  return payCalHtml('fr');
}
function frCalMonthly(){ try{ calCheckin(); }catch(e){} frLog('fr_cal',{g:_fr.goal||(state.fr||{}).goal||'', f:'m1'}); const b=document.getElementById('pay-cal-fr'); if(b) b.outerHTML=frCalHtml(); try{ frNextRender(); }catch(e){} }
// The email reminder is offered right where the first result lands, since that is when people want to come back to it.
function frMailHtml(){
  if(typeof currentUser==='undefined' || !currentUser || currentUser.isDemo) return '';
  if(!_mcReady || typeof mcReal!=='function' || !mcReal()) return '';
  if(mcS().email) return `<div class="pay-cal done" id="mc-fr">Done. Your first money note comes Monday. You can stop it any time in Settings.</div>`;
  const g=_fr.goal||(state.fr||{}).goal, what=g==='debt'?'your debt-free date':g==='home'?'your down payment date':'what is safe to spend';
  return `<div class="pay-cal" id="mc-fr"><div class="pay-cal-t"><b>Want a reminder by email?</b><span>A short note every Monday and a check-in on the 1st with ${what}. No dollar amounts. Stop any time.</span></div>
    <div class="pay-cal-row"><button type="button" class="pay-cal-go" onclick="mcEmail(true,'fr')">Yes, email me</button></div><div class="mc-err" id="mc-fr-err" aria-live="polite"></div></div>`;
}
function frMailFill(){ const el=document.getElementById('mc-fr-slot'); if(el) el.innerHTML=frMailHtml(); }
function frResult(){
  const box=frBox(); if(!box) return;
  const g=_fr.goal, est=!!(state.fr&&state.fr.est);
  let head='', big='', bigL='', extra='', note='', go='See my dashboard';
  if(g==='debt'){
    const D=frDebtFacts(), n=(state.debts||[]).length;
    if(!D.ok){ head=`Your ${n===1?'debt is':n+' debts are'} in. <span>Let us find a plan that finishes</span>`; extra='Right now the payment does not cover the interest, so there is no end date yet. Raise the payment on the Debt page and your date appears.'; }
    else { head=`You could be debt-free by <span id="fr-date">${D.label}</span>`; big=monthsToDuration(D.months); bigL='from today, if you keep paying the same';
      extra=D.sooner>0?`Add <b>$50 a month</b> and you finish <b>${D.sooner} month${D.sooner===1?'':'s'} sooner</b>, in ${D.label50}, and keep about <b>${obMoney(D.saved)}</b> that would have gone to interest.`:D.saved>=1?`Add <b>$50 a month</b> and you keep about <b>${obMoney(D.saved)}</b> that would have gone to interest.`:'You are already on a fast plan. Every extra dollar finishes it sooner.';
      const d0=(state.debts||[])[0]||{};
      note=n>1?'This is an estimate from the numbers you gave. It assumes the same payments each month and no new borrowing.':`This is an estimate. It assumes ${d0.rate}% interest, a payment of ${obMoney(d0.min)} a month and no new borrowing.${est?' We used typical numbers where you skipped, so fix them on the Debt page for an exact date.':''}`; }
  }
  if(g==='payday'){
    const P=frPayFacts();
    head=`About <span id="fr-day">${obMoney(P.perDay)} a day</span> is safe to spend${P.next?' until payday':''}`;
    big=P.next?frDayLabel(P.next):''; bigL=P.next?`Your next payday, ${frInDays(P.days)}`:'';
    extra=`${P.total!=null?`That is about <b>${obMoney(P.total)}</b> for the next ${P.days} day${P.days===1?'':'s'}. `:''}We split your pay of about <b>${obMoney(P.income)} a month</b> into nine jars. This number is the everyday jars: food, getting around, fun, shopping and other. Rent and bills are planned for separately.`;
    note='The split is a common starting point, not a rule, and you can change any jar. It assumes you have not spent on everyday things yet this month. Log what you spend and the number updates.';
  }
  if(g==='home'){
    const H=frHomeFacts();
    if(H.ok){
      head=H.gap<=0?`You already have the <span>minimum down payment</span>`:H.label?`Your minimum down payment by <span id="fr-date">${H.label}</span>`:`You need <span>${obMoney(H.need)}</span> to get started`;
      big=obMoney(H.need); bigL=`the least a lender accepts on a ${obMoney(H.price)} home`;
      extra=H.gap<=0?'Next come closing costs and the mortgage stress test. The road home shows both.'
        : H.label && H.label50 ? `Save <b>$50 more a month</b> and you get there ${H.m50<H.months?`<b>${H.months-H.m50} month${H.months-H.m50===1?'':'s'} sooner</b>, in ${H.label50}`:'a little sooner'}.`
        : H.label50 ? `You have ${obMoney(H.saved)} of it. Saving <b>$50 a month</b> gets you there by <b>${H.label50}</b>. More gets you there sooner.`
        : `You have ${obMoney(H.saved)} of it so far. At this price the gap is big, so the monthly amount matters most. Set what you can save each month on the Housing page and you will see the month you get there.`;
      note=(H.twenty?'At this price a lender needs at least 20% down.':'Uses Canadian minimum down payment rules: 5% of the first $500,000 and 10% of the rest.')+' Closing costs are extra. The home planner is part of the 14-day free trial, then Premium at $12 a month. Budget and debt tools stay free.';
    }
  }
  const coach=(typeof canUseCoach==='function' && canUseCoach()) ? `<div class="fr-coach"><span>Faster than typing: tell the coach what you spent and it adds it for you.</span><button type="button" onclick="frCoach()">Try: I spent $40 on gas</button></div>` : '';
  box.innerHTML=`<div class="ob2 fr fr-res">${frDots(4)}
    <div class="ob2-kicker">Your first result</div>
    <h2 class="ob2-title">${head}</h2>
    ${big?`<div class="fr-big"><b>${big}</b><span>${bigL}</span></div>`:''}
    <p class="ob2-sub ob2-boost">${extra}</p>
    ${note?`<div class="ob2-safe ob2-assume" id="fr-assume">${note}</div>`:''}
    <div class="fr-back">${frCalHtml()}</div>
    <div id="mc-fr-slot">${frMailHtml()}</div>
    <button type="button" class="ob2-go" onclick="frDone()">${go}</button>
    ${coach}</div>`;
  try{ box.scrollTop=0; const ov=document.getElementById('onboarding-overlay'); if(ov) ov.scrollTop=0; }catch(e){}
  frLog('fr_result',{g, real:true, est, secs:frSecs()});
  if(!_mcReady){ try{ mcReadyCheck(); }catch(e){} }
  try{ if(g==='debt' && typeof qaProjWatch==='function') qaProjWatch(document.getElementById('fr-assume'),'first'); }catch(e){}
}
// A worked example with sample numbers, clearly labelled, plus one box to swap in their own.
function frExample(goal){
  const box=frBox(); if(!box) return;
  _fr.ex=true; _fr.goal=goal; _fr.step=2;
  const S=frS(); if(!S.goal){ S.skipped=true; }
  let head='', extra='', field='', go='';
  const sandbox=fn=>{ const was=window._lpSandbox; window._lpSandbox=true; try{ return fn(); } finally{ window._lpSandbox=was; } };
  if(goal==='debt'){
    const X=sandbox(()=>lpWithState({debts:[{name:'Credit card',type:'credit_card',balance:5000,origBalance:5000,min:150,rate:20.99}],debtStrategy:'snowball'}, frDebtFacts));
    head=`A $5,000 credit card at 20.99%, paying $150 a month, is gone by <span>${X.label}</span>`;
    extra=`Add $50 a month and it is gone <b>${X.sooner} months sooner</b>, with about <b>${obMoney(X.saved)}</b> less interest.`;
    field=frField('ob-a','What do you owe on your biggest debt?','5,000','One number shows your own date.'); go='Show my date';
  }
  if(goal==='payday'){
    const X=sandbox(()=>lpWithState(JSON.parse(JSON.stringify(EMPTY_STATE)), ()=>{ obFillJars(3500); return frPayFacts(); }));
    head=`With $3,500 a month coming in, about <span>${obMoney(X.perDay)} a day</span> is safe to spend for the rest of this month`;
    extra='That covers food, getting around, fun, shopping and other everyday things. Rent and bills are planned for separately.';
    field=frField('ob-a','What lands in your bank each month, after tax?','3,500','One number shows your own daily amount.'); go='Show my number';
  }
  if(goal==='home'){
    const X=sandbox(()=>lpWithState({homeFund:{price:650000,saved:20000,monthly:800}}, frHomeFacts));
    head=`A $650,000 home needs at least <span>${obMoney(X.need)}</span> down`;
    extra=`With $20,000 saved and $800 a month going in, that is reached by <b>${X.label}</b>.`;
    field=frField('ob-a','What price of home are you aiming for?','650,000','One number shows your own down payment.'); go='Show my down payment';
  }
  box.innerHTML=`<div class="ob2 fr fr-res">${frDots(4)}
    <div class="ob2-kicker">An example, not your numbers</div>
    <h2 class="ob2-title fr-ex-title">${head}</h2>
    <p class="ob2-sub ob2-boost">${extra}</p>
    <div class="ob2-form">${field}</div>
    <div class="ob2-err" id="ob-err" role="alert"></div>
    <button type="button" class="ob2-go" onclick="frExampleGo()">${go}</button>
    <div class="ob2-row"><button type="button" class="ob2-skip" onclick="frBack()">Back</button><button type="button" class="ob2-skip" onclick="frLeave()">Look around first</button></div></div>`;
  frLog('fr_result',{g:goal, real:false, est:false, secs:frSecs()});
}
function frExampleGo(){
  const a=obNum('ob-a'), g=_fr.goal;
  if(g==='debt'){ if(frBad(a,9999999)) return obErr('Type roughly how much you owe, for example 5,000.');
    _fr.v={type:OB_DEBT_TYPES[0][0], bal:Math.round(a*100)/100}; _fr.ex=false; frLog('fr_number',{g,step:4,est:true});
    return frCommitDebt(OB_DEBT_TYPES[0][2], frTypicalPay(a,OB_DEBT_TYPES[0][2]), true); }
  if(g==='payday'){ if(frBad(a,1000000)) return obErr('Type roughly what you take home each month, for example 3,500.');
    _fr.ex=false; frLog('fr_number',{g,step:4,est:true}); return frCommitPay(a,'m',null); }
  if(g==='home'){ if(!(a>=50000) || a>50000000) return obErr('Type the price of a home you would like, for example 650,000.');
    _fr.ex=false; frLog('fr_number',{g,step:4,est:true}); return frCommitHome(Math.round(a),0,0,true); }
}
// Leaving without a number: go to the page that asks for it, with the form open, so the next tap is still useful.
function frLeave(){
  const g=_fr.noGoal?null:_fr.goal; frLog('fr_done',{g:g||'none', real:false});
  if(!state.onb) state.onb={skipped:true};
  dismissOnboarding(true); renderAll();
  try{ if(g==='debt'||g==='home') dbStartGo(g); else if(g==='payday') dbStartGo('budget'); else showPage('dashboard'); }catch(e){ showPage('dashboard'); }
  window.scrollTo(0,0);
}
function frDone(silent){
  const G=frGoal();
  dismissOnboarding(true);
  frLog('onb_done',{q:G?G.quest:''}); frLog('fr_done',{g:G?G.id:'none', real:true});
  renderAll(); showPage('dashboard'); window.scrollTo(0,0);
  if(!silent && typeof showToast==='function') showToast(`<strong>Saved.</strong> Your next check-in is at the top of your dashboard.${(_mcReady && typeof mcReal==='function' && mcReal() && !mcS().email)?`<br><button type="button" class="toast-btn" onclick="mcEmail(true,'onboard')">Email me a Monday money note</button>`:''}`);
}
// The coach can record spending from a sentence. Open it with an example typed in, but never send it for them.
async function frCoach(){
  frLog('fr_coach',{g:_fr.goal||''});
  frDone(true);
  try{
    const p=document.getElementById('ai-panel'); if(p && !p.classList.contains('open')) await toggleAI('first');
    const i=document.getElementById('ai-input'); if(i){ i.value='I spent $40 on gas'; i.focus(); try{ i.setSelectionRange(0,i.value.length); }catch(e){} }
    if(typeof showToast==='function') showToast('<strong>Change it to something you really bought, then press send.</strong> The coach adds it to your budget, and you can undo it.');
  }catch(e){ console.warn('coach example',e); }
}

// ── Next check-in: one card at the top of the dashboard with the date and what will have changed by then ──
function frNextInfo(){
  const F=state.fr; if(!F || !F.goal || (typeof currentUser!=='undefined' && currentUser && currentUser.isDemo)) return null;
  const payday=F.next?frRoll(F.next,F.f||'2w'):null, d=payday||frFirstOfNext(), n=frDaysTo(d);
  const when=payday?'payday':'the 1st';
  let what='', btn='', go='';
  try{
    if(F.goal==='debt' && (state.debts||[]).some(x=>(x.balance||0)>0.01)){
      const D=frDebtFacts();
      what=D.ok ? `Make your next payment by then and you will owe about <b>${fmtW(D.after)}</b>, down from ${fmtW(D.now)}. Log it here and your debt-free date of <b>${D.label}</b> holds or moves closer.`
        : 'Log your next payment here. Once your payment covers the interest, your debt-free date appears.';
      btn='Log a payment'; go='debt';
    } else if(F.goal==='payday' && (state.income||[]).length){
      const P=frPayFacts();
      what=P.over ? 'Everyday spending is past this month\'s plan. Log what you spend until then and start the new month ahead.'
        : `Until then about <b>${fmtW(P.perDay)} a day</b> is safe to spend. Log what you spend and on ${when} you will see if you stayed under it.`;
      btn='Log spending'; go='monthly';
    } else if(F.goal==='home' && state.homeFund && state.homeFund.price>0){
      const H=frHomeFacts(), months=Math.max(1,Math.round(n/30));
      what=H.gap<=0 ? 'You have the minimum down payment. Next are closing costs and the stress test.'
        : H.monthly>0 ? `By then you will have about <b>${fmtW(H.saved+H.monthly*months)}</b> of the <b>${fmtW(H.need)}</b> you need. Update what you have saved and ${H.label?`watch ${H.label} hold or move closer`:'see how far you have come'}.`
        : `You need <b>${fmtW(H.need)}</b> and have ${fmtW(H.saved)}. Set a monthly amount and you will see the month you get there.`;
      btn='Update my savings'; go='rental';
    } else return null;
  }catch(e){ console.warn('next check-in',e); return null; }
  return {d, n, when, what, btn, go, payday:!!payday};
}
function frNextRender(fresh){
  const el=document.getElementById('fr-next'); if(!el) return;
  if(window._lpSandbox) return;
  const I=fresh===true?null:frNextInfo();
  if(!I){ el.innerHTML=''; return; }
  const cal=!!(state.onb && (state.onb.cal||state.onb.payCal));
  el.innerHTML=`<div class="fr-next"><div class="fr-next-k">Your next check-in</div>
    <div class="fr-next-d"><b>${frDayLabel(I.d)}</b><span>${I.payday?'Payday, ':''}${frInDays(I.n)}</span></div>
    <p class="fr-next-p">${I.what}</p>
    <div class="fr-next-acts"><button type="button" class="fr-next-go" onclick="frNextGo()">${I.btn}</button>${cal?'<span class="fr-next-ok">In your calendar</span>':`<button type="button" class="fr-next-cal" onclick="frNextCal()">Add to my calendar</button>`}</div></div>`;
  if(!window._frNextSeen){ window._frNextSeen=1; frLog('next_card',{g:state.fr.goal, n:Math.max(0,Math.min(60,I.n)), cal}); }
}
function frNextGo(){ const I=frNextInfo(); frLog('next_card_tap',{g:(state.fr||{}).goal||''}); if(I){ try{ showPage(I.go); window.scrollTo(0,0); }catch(e){} } }
// One tap from the dashboard card: a payday reminder when we know the payday, a monthly check-in on the 1st when we do not.
function frNextCal(){
  const F=state.fr||{};
  if(F.next){
    const nd=frRoll(F.next,F.f||'2w')||frToday();
    let h=document.getElementById('fr-cal-h'); if(!h){ h=document.createElement('div'); h.id='fr-cal-h'; h.style.display='none'; document.body.appendChild(h); }
    h.innerHTML=`<input type="hidden" id="pay-f-card" value="${F.f||'2w'}"><input type="hidden" id="pay-d-card" value="${frIso(nd)}">`;
    payCalAdd('card');
  } else { try{ calCheckin(); }catch(e){} frLog('fr_cal',{g:F.goal||'', f:'m1', w:'card'}); }
  frNextRender();
}
// payCalAdd tells us what was chosen, so the dashboard card can count down to the real payday.
function frCalSaved(f,start,where){
  try{ const S=frS(); S.f=f; S.next=frIso(start); frLog('fr_cal',{g:S.goal||_fr.goal||'', f, w:where==='fr'?'result':where}); frNextRender(); }catch(e){}
}

function dismissOnboarding(skipWalkthrough){
  document.getElementById('onboarding-overlay').classList.remove('open');
  state.onboardingDone = true;
  if(skipWalkthrough){
    state.walkthroughStep = 'done';
  }
  save();
}

let _tooltipTimer = null;
let _tooltipTarget = null;

function showOnboardingTooltip(targetEl, message){
  // Clear any existing tooltip
  clearOnboardingTooltip();

  targetEl.classList.add('ob-highlight');
  targetEl.style.position = targetEl.style.position || 'relative';

  const tip = document.createElement('div');
  tip.className = 'ob-tooltip';
  tip.id = 'ob-tooltip-active';
  tip.textContent = message;
  targetEl.appendChild(tip);
  _tooltipTarget = targetEl;

  // Dismiss after 5 seconds
  _tooltipTimer = setTimeout(clearOnboardingTooltip, 5000);

  // Dismiss on any user interaction
  const dismiss = ()=>{ clearOnboardingTooltip(); document.removeEventListener('click', dismiss); document.removeEventListener('keydown', dismiss); document.removeEventListener('scroll', dismiss, true); };
  setTimeout(()=>{
    document.addEventListener('click',   dismiss, {once:true});
    document.addEventListener('keydown', dismiss, {once:true});
    document.addEventListener('scroll',  dismiss, {once:true, capture:true});
  }, 100);
}

function clearOnboardingTooltip(){
  clearTimeout(_tooltipTimer);
  if(_tooltipTarget){
    _tooltipTarget.classList.remove('ob-highlight');
    const tip = document.getElementById('ob-tooltip-active');
    if(tip) tip.remove();
    _tooltipTarget = null;
  }
}

function onboardGo(page){
  dismissOnboarding(false); // keep walkthrough

  const stepMap = {
    monthly:     1,
    debt:        5,
    investments: 6,
    rental:      8,
  };
  const startStep = stepMap[page] || 1;
  showPage(page);
  setTimeout(()=>{
    state.walkthroughStep = startStep;
    wtStart();
  }, 200);
}

// ══════════════════════════════════════════
// GUIDED WALKTHROUGH
// ══════════════════════════════════════════
const WT_STEPS = [
  { step:1, page:'monthly',     targetId:'income-section-card', msg:'Start by adding your income sources',                              pos:'below' },
  { step:2, page:'monthly',     targetId:'budget-goals-card',   msg:'Set your monthly spending limits for each category',               pos:'below' },
  { step:3, page:'monthly',     targetId:'expense-log-card',    msg:'Log your expenses as you spend',                                   pos:'below' },
  { step:4, page:'monthly',      targetId:'yearly-table-card',   msg:'Track your full year income and expenses here',                    pos:'below' },
  { step:5, page:'debt',        targetId:'add-debt-btn',        msg:'Add any debts you want to pay off',                               pos:'above' },
  { step:6, page:'investments', targetId:'add-account-btn',     msg:'Add your TFSA, RRSP or other accounts here',                      pos:'below' },
  { step:7, page:'investments', targetId:'paycheck-card',       msg:'Enter your paycheck to see exactly where to put your money',       pos:'below' },
  { step:8, page:'rental',      targetId:'rvb-mode-row',        msg:'Use this to decide whether to rent or buy in Ontario',            pos:'below' },
  { step:9, page:'dashboard',   targetId:'ai-toggle-btn',       msg:'Ask your AI coach for a full financial checkup',                pos:'below' },
];
const WT_TOTAL = WT_STEPS.length;

let _wtCurrentStep = null; // 1-6 or null
let _wtHighlighted  = null;
let _wtResizeObs   = null;

function wtIsActive(){ return _wtCurrentStep !== null; }

function wtStart(){
  if(currentUser?.isDemo) return;
  if(state.walkthroughStep === 'done') return;
  const startAt = (typeof state.walkthroughStep === 'number' && state.walkthroughStep >= 1)
    ? state.walkthroughStep : 1;
  _wtCurrentStep = startAt;
  wtShow();
}

function wtShow(){
  const def = WT_STEPS.find(s=>s.step===_wtCurrentStep);
  if(!def){ wtDone(); return; }

  // Navigate to the right page if not already there
  const activePage = document.querySelector('.page.active');
  if(activePage && activePage.id !== 'page-'+def.page){
    showPage(def.page);
  }

  // Wait for page render, then position
  setTimeout(()=>_wtPosition(def), 120);
}

function _wtPosition(def){
  // Clear previous highlight
  if(_wtHighlighted){ _wtHighlighted.classList.remove('wt-target'); _wtHighlighted=null; }

  const target = document.getElementById(def.targetId);
  const tooltip = document.getElementById('wt-tooltip');
  if(!target || !tooltip) return;

  // Highlight target
  target.classList.add('wt-target');
  _wtHighlighted = target;
  target.scrollIntoView({behavior:'smooth', block:'center'});

  // Update content
  document.getElementById('wt-tooltip-step').textContent = `Step ${def.step} of ${WT_TOTAL}`;
  document.getElementById('wt-tooltip-msg').textContent  = def.msg;
  document.getElementById('wt-next-btn').textContent     = def.step === WT_TOTAL ? 'Finish ✓' : 'Next';

  // Progress bar
  document.getElementById('wt-progress-bar').style.display='block';
  document.getElementById('wt-progress-fill').style.width = ((_wtCurrentStep / WT_TOTAL)*100)+'%';

  // Position tooltip after scroll settles
  setTimeout(()=>_wtPlace(target, def.pos, tooltip), 350);

  tooltip.style.display='block';

  // Persist step
  state.walkthroughStep = _wtCurrentStep;
  save();
}

function _wtPlace(target, pref, tooltip){
  const tr  = target.getBoundingClientRect();
  const tw  = tooltip.offsetWidth  || 260;
  const th  = tooltip.offsetHeight || 120;
  const vw  = window.innerWidth;
  const vh  = window.innerHeight;
  const gap = 14;
  const arrowEl = document.getElementById('wt-tooltip-arrow');

  let top, left, arrowStyle;

  const spaceBelow = vh - tr.bottom;
  const spaceAbove = tr.top;
  const useBelow   = pref==='below' ? spaceBelow>th+gap : spaceAbove<th+gap;

  if(useBelow){
    top  = tr.bottom + gap;
    left = Math.min(Math.max(tr.left + tr.width/2 - tw/2, 8), vw-tw-8);
    // Arrow points up from top of tooltip
    arrowStyle = `top:-6px;left:${tr.left + tr.width/2 - left - 5}px;border-top:none;border-left:none;`;
  } else {
    top  = tr.top - th - gap;
    left = Math.min(Math.max(tr.left + tr.width/2 - tw/2, 8), vw-tw-8);
    // Arrow points down from bottom of tooltip
    arrowStyle = `bottom:-6px;left:${tr.left + tr.width/2 - left - 5}px;border-bottom:none;border-right:none;`;
  }

  // Keep vertically in viewport
  if(top < 60) top = tr.bottom + gap;
  if(top + th > vh - 8) top = tr.top - th - gap;

  tooltip.style.top  = top  + 'px';
  tooltip.style.left = left + 'px';
  arrowEl.style.cssText = arrowStyle + 'position:absolute;width:10px;height:10px;background:var(--card);border:1px solid var(--border2);transform:rotate(45deg);';
}

function wtNext(){
  if(_wtCurrentStep === null) return;
  if(_wtCurrentStep >= WT_TOTAL){ wtDone(); return; }
  _wtCurrentStep++;
  wtShow();
}

function wtSkip(){
  wtDone();
}

function wtDone(){
  if(_wtHighlighted){ _wtHighlighted.classList.remove('wt-target'); _wtHighlighted=null; }
  document.getElementById('wt-tooltip').style.display      = 'none';
  document.getElementById('wt-progress-bar').style.display = 'none';
  _wtCurrentStep = null;
  state.walkthroughStep = 'done';
  save();
}

// Called from addIncome, saveBudgetGoals, addExpense, saveDebt, commitPortfolio, toggleAI
// to auto-advance when the user naturally completes the current step
function wtAutoAdvance(completedStep){
  if(!wtIsActive() || _wtCurrentStep !== completedStep) return;
  setTimeout(wtNext, 600); // small delay so they see their data appear first
}

async function handleSignedInUser(user){
  if(currentUser && currentUser.id === user.id) return;
  const name = user.user_metadata?.name || user.email.split('@')[0];
  currentUser = { id:user.id, name, email:user.email, isDemo:false, createdAt:user.created_at };
  await loadSubscription();
  try{ await loadDebtTrial(); }catch(e){}
  const row = await loadUserData();
  state = (row && row.data && Object.keys(row.data).length > 0)
    ? { ...JSON.parse(JSON.stringify(EMPTY_STATE)), ...row.data }
    : JSON.parse(JSON.stringify(EMPTY_STATE));
  try{ window._qsLoadedFor = user.id; }catch(e){}   // the account's own data is in place: events.js waits for this before judging new vs returning
  // Retention: one app_open per tab session for a signed-in user. Counts and day gaps only, no amounts.
  try{
    const k='qs_open_'+user.id, ss='qs_opened_'+user.id;
    if(!sessionStorage.getItem(ss)){
      sessionStorage.setItem(ss,'1');
      const now=Date.now(), prev=Number(localStorage.getItem(k))||0, signed=Date.parse(user.created_at)||now;
      const lastAny=Math.max(prev, state.lastOpen ? (Date.parse(state.lastOpen)||0) : 0);
      QA.log('app_open',{ds:Math.floor((now-signed)/864e5), gap:lastAny?Math.floor((now-lastAny)/864e5):-1,
        nd:(state.debts||[]).length, ne:(state.expenses||[]).length, bud:(state.budgets||[]).some(b=>b&&b.goal>0), ni:(state.income||[]).length, act:!!(state.act&&state.act.done)});
      localStorage.setItem(k,String(now)); state.lastOpen=new Date(now).toISOString();
    }
  }catch(e){}
  try{ if(localStorage.getItem('qs_mc_opt')==='1'){ localStorage.removeItem('qs_mc_opt'); setTimeout(()=>{ try{ if(typeof mcEmail==='function') mcEmail(true,'signup'); }catch(e){} },900); } }catch(e){}

  // Remove orphaned portfolio holdings whose accountId no longer matches any account
  const validIds = new Set((state.accounts||[]).map(a=>a.id));
  const before   = state.portfolio.length;
  state.portfolio = state.portfolio.filter(h=>h.accountId && validIds.has(h.accountId));
  if(state.portfolio.length !== before) save(); // persist the cleanup

  const rolled = checkAndRollover();
  if(rolled) save();

  // Ensure Debt Payment category exists for users who signed up before it was added
  if(state.budgets && !state.budgets.find(b=>b.cat==='Debt Payment')){
    // Insert before Other
    const otherIdx = state.budgets.findIndex(b=>b.cat==='Other');
    if(otherIdx >= 0) state.budgets.splice(otherIdx, 0, {cat:'Debt Payment', goal:0});
    else state.budgets.push({cat:'Debt Payment', goal:0});
    save();
  }

  showApp(); renderAll();

  // Handle Stripe return URL and update trial banner
  checkPaymentReturn();
  updateTrialBanner();

  if(isNewAccount()){
    showOnboarding();
  } else if(state.onboardingDone && state.walkthroughStep !== 'done' && state.walkthroughStep !== null){
    // Only resume walkthrough if the user already dismissed the onboarding welcome screen
    setTimeout(wtStart, 400);
  }
}

function exitDemo(){
  try{ const a=document.querySelector('.page.active'), m=({'page-debt':'debt','page-monthly':'payday','page-rental':'home'})[a&&a.id]; if(currentUser && currentUser.isDemo && m) sessionStorage.setItem('qs_fr_hint',m); }catch(e){}
  currentUser = null;
  state = JSON.parse(JSON.stringify(EMPTY_STATE));
  document.getElementById('app-header').style.display='none';
  document.getElementById('demo-banner').style.display='none';
  document.getElementById('trial-banner').style.display='none';
  document.getElementById('app-main').style.display='none';
  document.getElementById('mobile-nav').style.display='none';
  document.getElementById('landing-page').classList.add('hidden');
  document.getElementById('auth-screen').style.display='flex';
  showCreate();
}

function startDemo(){
  currentUser={name:'Demo',email:null,id:null,isDemo:true};
  state=JSON.parse(JSON.stringify(DEMO_STATE));
  try{ const t=new Date(), dom=t.getDate(); let k=0;
    state.expenses.forEach(e=>{ if(e.d) return; const day=BM_FIXED.test(e.cat)?1:Math.max(1, dom-((k++*5+2)%dom));
      const dd=new Date(t.getFullYear(),t.getMonth(),day); e.d=dd.getFullYear()+'-'+String(dd.getMonth()+1).padStart(2,'0')+'-'+String(dd.getDate()).padStart(2,'0'); }); }catch(e){}
  document.getElementById('trial-banner').style.display='none';
  showApp(); renderAll();
  try{ demoNudgeArm(); }catch(e){}
}
// Demo: the nudge to start your own shows after 25 seconds or after 3 pages, worded for the page you are on. Once per visit.
var _dn={pages:{}, n:0, t0:0};
function demoNudgeArm(){ _dn.pages={}; _dn.n=0; _dn.t0=Date.now(); }
function demoNudgeSeen(id){ if(!(typeof currentUser!=='undefined' && currentUser && currentUser.isDemo)) return; if(!_dn.pages[id]){ _dn.pages[id]=1; _dn.n++; } if(_dn.n>=3) setTimeout(()=>demoNudge('pages'),1500); }
function demoNudge(why){
  if(!(typeof currentUser!=='undefined' && currentUser && currentUser.isDemo)) return;
  try{ if(sessionStorage.getItem('qs_nudged')) return; sessionStorage.setItem('qs_nudged','1'); }catch(e){}
  clearTimeout(window._qsNudgeT);
  const pg=((document.querySelector('.page.active')||{}).id||'').replace('page-','');
  const copy={debt:['Want your own debt-free month?','Type in your real debts. Free forever, no card, no bank login.'],
    monthly:['Want coin jars for your own money?','Set them up in about a minute. Free forever, no card, no bank login.'],
    investments:['Track what you really own','Free for 14 days, then $12 a month. Budget and debt tools stay free.'],
    rental:['Plan your own road home','Put in your real price and savings. Free for 14 days, then $12 a month.']}[pg]
    ||['Like it? Set up your own in about a minute.','Free forever for budgeting and debt. No card, no bank login.'];
  let n=document.getElementById('demo-nudge');
  if(!n){ n=document.createElement('div'); n.id='demo-nudge'; n.className='demo-nudge'; n.setAttribute('role','status'); document.body.appendChild(n); }
  n.innerHTML=`<div><b>${copy[0]}</b><span>${copy[1]}</span></div><button class="demo-btn" onclick="demoNudgeGo()">Start free</button><button class="demo-nudge-x" aria-label="Dismiss" onclick="demoNudgeClose()">×</button>`;
  requestAnimationFrame(()=>n.classList.add('show'));
  try{ QA.log('demo_nudge',{why, pg, secs:Math.round((Date.now()-(_dn.t0||Date.now()))/1000)}); }catch(e){}
}
function demoNudgeClose(){ const n=document.getElementById('demo-nudge'); if(n) n.classList.remove('show'); try{ QA.log('demo_nudge_close',{}); }catch(e){} }
function demoNudgeGo(){ const n=document.getElementById('demo-nudge'); if(n) n.classList.remove('show'); try{ QA.log('demo_nudge_tap',{}); }catch(e){} exitDemo(); }

function escHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function load(){ /* replaced by Supabase */ }

// ══════════════════════════════════════════
// MODAL
// ══════════════════════════════════════════
function openModal(){
  document.getElementById('modal-overlay').classList.add('open');
}
function closeModal(){
  document.getElementById('modal-overlay').classList.remove('open');
  document.getElementById('modal-form-section').style.display='block';
  document.getElementById('modal-success').style.display='none';
}
function handleOverlayClick(e){
  if(e.target===document.getElementById('modal-overlay')) closeModal();
}
function submitEarlyAccess(){
  const name=document.getElementById('modal-name').value.trim();
  const email=document.getElementById('modal-email').value.trim();
  if(!email) return;
  document.getElementById('modal-form-section').style.display='none';
  document.getElementById('modal-success').style.display='block';
  // In production this would POST to a backend/Mailchimp/etc
  console.log('Early access signup:', name, email);
}

// ══════════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════════
function showQuickSetup(){
  const fields = document.getElementById('quick-setup-fields');
  fields.innerHTML = (state.budgets||[]).map((b,i)=>`
    <div style="display:flex;align-items:center;gap:0.8rem">
      <label style="flex:1;font-size:0.85rem;color:var(--text);font-weight:500">${b.cat}</label>
      <div style="display:flex;align-items:center;gap:0.4rem">
        <span style="font-size:0.85rem;color:var(--muted)">$</span>
        <input id="qs-goal-${i}" type="number" value="${b.goal||''}" placeholder="0"
          style="width:110px;background:var(--card2);border:1px solid var(--border);border-radius:8px;color:var(--text);font-family:var(--font-body);font-size:0.85rem;padding:0.45rem 0.6rem;outline:none;transition:border-color 0.15s;text-align:right;font-variant-numeric:tabular-nums"
          onfocus="this.style.borderColor='rgba(74,222,128,0.4)'" onblur="this.style.borderColor='rgba(255,255,255,0.07)'"
          onkeydown="if(event.key==='Enter'){document.getElementById('qs-goal-${i+1}')?.focus()}">
        <span style="font-size:0.75rem;color:var(--muted);width:1.8rem">/mo</span>
      </div>
    </div>`).join('');
  document.getElementById('quick-setup-overlay').classList.add('open');
  setTimeout(()=>document.getElementById('qs-goal-0')?.focus(), 100);
}

function saveQuickSetup(){
  (state.budgets||[]).forEach((b,i)=>{
    const val = parseFloat(document.getElementById('qs-goal-'+i)?.value)||0;
    b.goal = val;
  });
  closeQuickSetup();
  save(); renderMonthly();
  showToast('✓ <strong>Budget goals saved!</strong> Your spending limits are set for all categories.');
}

function closeQuickSetup(){
  document.getElementById('quick-setup-overlay').classList.remove('open');
}

// ── Settings dropdown ────────────────────
function toggleSettingsMenu(){
  const dd = document.getElementById('settings-dropdown');
  if(!dd) return;
  dd.style.display = dd.style.display === 'none' ? 'block' : 'none';
  // Close on outside click
  if(dd.style.display === 'block'){
    setTimeout(()=>{
      document.addEventListener('click', function closeDD(e){
        if(!dd.contains(e.target) && e.target.id !== 'settings-gear-btn'){
          dd.style.display='none';
          document.removeEventListener('click', closeDD);
        }
      });
    }, 10);
  }
}

function settingsChangePassword(){
  document.getElementById('settings-dropdown').style.display='none';
  if(currentUser?.isDemo){ showToast(' Create a free account to access account settings.'); return; }
  document.getElementById('app-header').style.display='none';
  document.getElementById('app-main').style.display='none';
  document.getElementById('trial-banner').style.display='none';
  document.getElementById('landing-page').classList.add('hidden');
  document.getElementById('auth-screen').style.display='flex';
  showPanel('auth-forgot');
  document.getElementById('fp-email').value = currentUser?.email || '';
  document.getElementById('fp-error').textContent='';
  document.getElementById('fp-success').textContent='';
}

function settingsCancelSub(){
  document.getElementById('settings-dropdown').style.display='none';
  if(currentUser?.isDemo){ showToast(' Create a free account to access account settings.'); return; }
  document.getElementById('cancel-sub-overlay').classList.add('open');
}

function qaActivated(){
  if(!currentUser || currentUser.isDemo || window._lpSandbox) return; const o=(state.onb=state.onb||{}); if(o.act) return;
  const budget=(state.income||[]).length>0 && (state.budgets||[]).some(b=>b.goal>0), debt=(state.debts||[]).length>0, imp=(state.expenses||[]).some(e=>e.imp);
  if(budget && (debt||imp)){ o.act=new Date().toISOString().slice(0,10); try{ QA.log('activated',{via:imp?'import':'debt'}); }catch(e){} }
}
function qsDownload(name,text,type){ const b=new Blob([text],{type}); const u=URL.createObjectURL(b); const a=document.createElement('a'); a.href=u; a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),2000); }
function settingsExportData(kind){
  document.getElementById('settings-dropdown').style.display='none';
  if(currentUser?.isDemo){ showToast(' This is sample data. Create a free account to save and download your own.'); return; }
  const day=new Date().toISOString().slice(0,10);
  try{
    if(kind==='csv'){
      const q=v=>{ const t=String(v==null?'':v); return /[",\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t; };
      const rows=[['date','category','description','amount']].concat((state.expenses||[]).map(e=>[e.d||'',e.cat||'',e.name||e.desc||'',(+e.actual||0).toFixed(2)]));
      qsDownload(`qualisight-spending-${day}.csv`, rows.map(r=>r.map(q).join(',')).join('\n'), 'text/csv');
    } else {
      qsDownload(`qualisight-data-${day}.json`, JSON.stringify({exported:new Date().toISOString(), app:'Qualisight', data:state},null,2), 'application/json');
    }
    try{ QA.log('data_export',{kind:kind||'json'}); }catch(e){}
    showToast('Downloaded. It stays on your device.');
  }catch(e){ showToast('Could not create the file. Please try again.'); }
}
function settingsDeleteAccount(){
  document.getElementById('settings-dropdown').style.display='none';
  if(currentUser?.isDemo){ showToast(' Create a free account to access account settings.'); return; }
  document.getElementById('delete-account-overlay').classList.add('open');
}

async function confirmCancelSub(){
  document.getElementById('cancel-sub-overlay').classList.remove('open');
  showToast('Opening billing portal…');
  try{
    const profile = await loadSubscription();

    if(profile?.stripe_customer_id){
      // Dynamic portal session via edge function
      const { data, error } = await sb.functions.invoke('create-portal-session', {
        body: { customerId: profile.stripe_customer_id }
      });
      if(!error && data?.url){
        window.location.href = data.url;
        return;
      }
    }
    // Fallback - static portal link, user enters their email to authenticate
    window.location.href = 'https://billing.stripe.com/p/login/8x2dRb1jM5Bf5FPaih7ok00';
  } catch(e){
    window.location.href = 'https://billing.stripe.com/p/login/8x2dRb1jM5Bf5FPaih7ok00';
  }
}

async function confirmDeleteAccount(){
  const btn = document.getElementById('delete-account-btn');
  btn.textContent = 'Deleting…'; btn.disabled = true;
  try{
    // The server cancels any subscription, deletes the data, and removes the login itself
    const { data:{ session } } = await sb.auth.getSession();
    if(!session) throw new Error('Your session expired. Sign in again, then delete your account.');
    const res = await fetch(`${SUPABASE_URL}/functions/v1/delete-account`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${session.access_token}`, 'apikey': SUPABASE_ANON, 'Content-Type': 'application/json' },
      body: '{}'
    });
    const out = await res.json().catch(()=>({}));
    if(!res.ok) throw new Error(out.error || 'The server could not delete your account.');
    await sb.auth.signOut().catch(()=>{});
    // Reset local state
    currentUser = null;
    state = JSON.parse(JSON.stringify(EMPTY_STATE));
    document.getElementById('delete-account-overlay').classList.remove('open');
    document.getElementById('app-header').style.display='none';
    document.getElementById('demo-banner').style.display='none';
    document.getElementById('trial-banner').style.display='none';
    document.getElementById('app-main').style.display='none';
    document.getElementById('mobile-nav').style.display='none';
    document.getElementById('landing-page').classList.add('hidden');
    document.getElementById('auth-screen').style.display='flex';
    showSignIn();
    // Show confirmation on the sign in screen
    setTimeout(()=>{
      const msg = document.getElementById('si-error');
      msg.style.color = 'var(--accent)';
      msg.textContent = '✓ Your account and data have been deleted.';
    }, 100);
  } catch(e){
    btn.textContent = 'Delete My Account'; btn.disabled = false;
    alert('Your account was not deleted. ' + e.message + ' If this keeps happening, email privacy@qualisight.ca.');
  }
}

// Terms and Privacy. The page holds only the short version of each. The full text is loaded from /terms/ or /privacy/
// the first time the box opens, so the home page does not repeat those pages. If it cannot load (offline, say),
// the short version and its link to the full page stay as they are.
const _legal={};
function legalOpen(kind){
  const ov=document.getElementById(kind+'-overlay'); if(!ov) return;
  ov.classList.add('open');
  const body=ov.querySelector('.pp-body[data-legal]');
  if(!body || _legal[kind]) return;   // already loaded or loading (or an older page that still has the full text inline)
  _legal[kind]='loading';
  fetch(body.dataset.legal).then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.text(); }).then(html=>{
    const doc=new DOMParser().parseFromString(html,'text/html');
    const parts=[...doc.querySelectorAll('.pp-intro,.pp-tldr,.pp-section')].map(n=>document.importNode(n,true));
    if(parts.length<8 || !doc.querySelector('.pp-tldr')) throw new Error('unexpected page');
    parts.forEach(n=>{
      n.querySelectorAll('script,style,iframe').forEach(x=>x.remove());
      n.querySelectorAll('a[href]').forEach(a=>{
        const h=a.getAttribute('href')||'';
        // links between the two documents switch boxes, so a half-filled sign-up form is never left behind
        if(/^\/(privacy|terms)\/?$/.test(h)){ const to=h.indexOf('privacy')>0?'privacy':'terms'; a.addEventListener('click',e=>{ e.preventDefault(); ov.classList.remove('open'); legalOpen(to); }); }
        else if(!/^mailto:/i.test(h)){ a.target='_blank'; a.rel='noopener'; }
      });
    });
    body.replaceChildren(...parts); body.scrollTop=0;
    const up=doc.querySelector('p.src'), upEl=ov.querySelector('.pp-updated'); if(up && upEl) upEl.textContent=up.textContent.trim();
    _legal[kind]='done';
  }).catch(e=>{ _legal[kind]=null; console.warn('legal text did not load',e); });
}
function showTerms(){ legalOpen('terms'); }
function closeTerms(){ document.getElementById('terms-overlay').classList.remove('open'); }
function showPrivacy(){ legalOpen('privacy'); }
function closePrivacy(){ document.getElementById('privacy-overlay').classList.remove('open'); }

function showPage(id){
  try{ window._qsPg=id; }catch(e){}
  try{ demoNudgeSeen(id); }catch(e){}
  if(id==='yearly') id='monthly';
  // Gate check for premium pages
  if(!currentUser?.isDemo && !gateCheck(id)) return;
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t=>t.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  document.querySelectorAll('.nav-tab').forEach(t=>t.classList.toggle('active', t.dataset.page===id));
  document.querySelectorAll('.mob-tab').forEach(t=>t.classList.toggle('active', t.dataset.page===id));
  try{ dqSeen(id); }catch(e){}
  renderAll();
}

// ══════════════════════════════════════════
// FORMAT
// ══════════════════════════════════════════
// Renders currency with the cents portion styled smaller + raised, so the main
// digits of every number share a baseline (no "jumping" between $4,000 and $19,949.68).
function fmt(n){
  const v = parseFloat(n||0);
  const neg = v < 0;
  const abs = Math.round(Math.abs(v) * 100) / 100;
  const whole = Math.floor(abs);
  const cents = Math.round((abs - whole) * 100);
  const wholeStr = whole.toLocaleString('en-CA');
  if(cents === 0){
    return (neg?'-':'')+'$'+wholeStr;
  }
  const centsStr = cents.toString().padStart(2,'0');
  return (neg?'-':'')+'$'+wholeStr+'<span class="cents">.'+centsStr+'</span>';
}
// Plain-text currency (no HTML) - for inputs, placeholders, or anywhere HTML can't render.
function fmtPlain(n){
  const v = parseFloat(n||0);
  const decimals = v % 1 === 0 ? 0 : 2;
  return '$'+v.toLocaleString('en-CA',{minimumFractionDigits:decimals,maximumFractionDigits:2});
}
// For large headline numbers - always whole dollars, no cents
function fmtW(n){
  return '$'+Math.round(parseFloat(n||0)).toLocaleString('en-CA');
}
function pct(n){ return (parseFloat(n||0)*100).toFixed(1)+'%'; }
function fmtPct(a,b){ if(!b) return 'n/a'; return ((a/b)*100).toFixed(0)+'%'; }
function fmtRet(a,b){ if(!b) return 'n/a'; const r=((a-b)/b*100); return (r>=0?'+':'')+r.toFixed(2)+'%'; }

// ══════════════════════════════════════════
// ENGAGEMENT: STREAK + JOURNEY
// ══════════════════════════════════════════

// Ensure engagement fields exist on older saved states
function ensureEngagementFields(){
  if(state.streakCount==null) state.streakCount=0;
  if(state.longestStreak==null) state.longestStreak=0;
  if(state.lastActivityDate===undefined) state.lastActivityDate=null;
  if(state.journeyStage==null) state.journeyStage=0;
  if(!Array.isArray(state.celebratedStages)) state.celebratedStages=[];
  if(!Array.isArray(state.celebratedStreaks)) state.celebratedStreaks=[];
  if(!Array.isArray(state.noSpendDays)) state.noSpendDays=[];
}

function todayStr(){ return new Date().toLocaleDateString('en-CA'); } // YYYY-MM-DD in local time
function dayDiff(a,b){
  // whole days between two YYYY-MM-DD strings (b - a)
  const da=new Date(a+'T00:00:00'), db=new Date(b+'T00:00:00');
  return Math.round((db-da)/86400000);
}

// Call this whenever the user logs income or an expense
function recordActivity(){
  ensureEngagementFields();
  const today=todayStr();
  const last=state.lastActivityDate;
  if(last===today) return; // already counted today
  const gap = last ? dayDiff(last,today) : 99, missed=gap-1, sh=state.shields||0;
  if(last && gap===1){
    state.streakCount=(state.streakCount||0)+1;   // consecutive day
  } else if(last && missed>=1 && missed<=sh && (state.streakCount||0)>0){
    state.shields=sh-missed; state.streakCount=(state.streakCount||0)+1;  // a shield covered the missed day(s)
    setTimeout(()=>showToast(`<strong>${missed===1?'A streak shield':'Two streak shields'} saved your ${state.streakCount-1}-day streak.</strong> ${state.shields?`You have ${state.shields} left.`:'Log 7 days in a row to earn another.'}`),2600);
  } else {
    state.streakCount=1;                          // streak reset / first ever
  }
  if(state.streakCount>0 && state.streakCount%7===0 && (state.shields||0)<2){ state.shields=(state.shields||0)+1;
    setTimeout(()=>showToast(`<strong>You earned a streak shield.</strong> If you miss a day, it keeps your streak alive. You have ${state.shields}.`),1400); }
  state.lastActivityDate=today;
  if(state.streakCount>(state.longestStreak||0)) state.longestStreak=state.streakCount;
  checkStreakMilestone();
}

// Logs a no-spend day so it counts toward the streak without requiring an expense entry.
function markNoSpendDay(){
  ensureEngagementFields();
  if(loggedToday()) return; // already counted today
  recordActivity();         // counts the day toward the streak
  if(!Array.isArray(state.noSpendDays)) state.noSpendDays=[];
  if(!state.noSpendDays.includes(todayStr())) state.noSpendDays.push(todayStr());
  save();
  renderStreak();
  if(typeof renderDashboard==='function') renderDashboard();
  try{ if(typeof renderBudgetGame==='function') renderBudgetGame(); }catch(e){}
  const s=currentStreak();
  showToast(`<strong>No-spend day logged!</strong> ${s>1?`That's a ${s}-day streak.`:'Streak started.'} Days you don't spend are wins too.`);
}

// Returns the *display* streak, accounting for a missed day (streak shown as broken if >1 day gap)
function currentStreak(){
  ensureEngagementFields();
  if(!state.lastActivityDate) return 0;
  const gap=dayDiff(state.lastActivityDate, todayStr());
  if(gap<=1) return state.streakCount||0; // today or yesterday still alive
  if(gap-2 < (state.shields||0)) return state.streakCount||0; // a shield will cover the gap when they log today
  return 0; // missed a day broken
}
function loggedToday(){
  ensureEngagementFields();
  return state.lastActivityDate===todayStr();
}

const STREAK_MILESTONES=[3,7,14,30,60,100];
function checkStreakMilestone(){
  const s=state.streakCount;
  if(STREAK_MILESTONES.includes(s) && !state.celebratedStreaks.includes(s)){
    state.celebratedStreaks.push(s);
    const msg = s>=30
      ? `<strong>${s}-day streak!</strong> You've turned this into a real habit. This is exactly how financial change sticks.`
      : `<strong>${s}-day streak!</strong> Keep showing up, small daily check-ins beat big rare ones.`;
    setTimeout(()=>showToast(msg), 600);
  }
}

// ── JOURNEY ──
// Each stage has an honest, data-driven completion check.
const JOURNEY_SVG={"budget": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 19V9M10 19V5M16 19v-7M21 19H3\"/></svg>", "debt": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"5\" width=\"19\" height=\"14\" rx=\"2.5\"/><path d=\"M2.5 10h19\"/></svg>", "invest": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 17l6-6 4 4 8-8\"/><path d=\"M15 7h6v6\"/></svg>", "home": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v10h14V10\"/></svg>"};
const JOURNEY_CHECK="<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg>";
const JOURNEY_STAGES=[
  {
    key:'budget', icon:'', title:'Build your budget',
    short:'Budget', blurb:'Know exactly where your money goes each month.',
    done:()=>{
      const hasIncome=(state.income||[]).length>0;
      const goalsSet=(state.budgets||[]).filter(b=>b.goal>0).length>=3;
      const logged=(state.expenses||[]).length>=5;
      return hasIncome && goalsSet && logged;
    },
    progress:()=>{
      const hasIncome=(state.income||[]).length>0?1:0;
      const goalsSet=Math.min(1,(state.budgets||[]).filter(b=>b.goal>0).length/3);
      const logged=Math.min(1,(state.expenses||[]).length/5);
      return (hasIncome+goalsSet+logged)/3;
    },
    next:()=>{
      if(!(state.income||[]).length) return 'Add your income on the Budget page.';
      if((state.budgets||[]).filter(b=>b.goal>0).length<3) return 'Set spending goals for at least 3 categories.';
      if((state.expenses||[]).length<5) return `Log ${5-(state.expenses||[]).length} more expense${5-(state.expenses||[]).length===1?'':'s'} to finish this stage.`;
      return 'Budget built. Nice work.';
    },
    page:'monthly',
  },
  {
    key:'debt', icon:'', title:'Crush your debt',
    short:'Debt-free', blurb:'Knock out high-interest debt with a clear payoff plan.',
    done:()=>{
      const debts=state.debts||[];
      const everHadDebt=debts.length>0 || (state.everHadDebt===true);
      const totalNow=debts.reduce((s,d)=>s+(d.balance||0),0);
      // Complete if they tracked debt and cleared it. If they genuinely have no debt and marked so, also complete.
      if(debts.length>0 && totalNow<=0) return true;
      return false;
    },
    progress:()=>{
      const debts=state.debts||[];
      if(!debts.length) return 0;
      const orig=debts.reduce((s,d)=>s+(d.origBalance||d.balance||0),0);
      const now=debts.reduce((s,d)=>s+(d.balance||0),0);
      if(orig<=0) return 0;
      return Math.max(0,Math.min(1,1-(now/orig)));
    },
    next:()=>{
      const debts=state.debts||[];
      if(!debts.length) return 'No debts tracked. Add any debts on the Debt page, or skip ahead to investing.';
      const now=debts.reduce((s,d)=>s+(d.balance||0),0);
      if(now<=0) return 'Debt-free. Huge milestone.';
      return `${fmt(now)} to go. Log payments on the Debt page to watch it fall.`;
    },
    page:'debt',
    skippable:true, // user with no debt can skip
  },
  {
    key:'invest', icon:'', title:'Start investing',
    short:'Investing', blurb:'Put your money to work in your TFSA and RRSP.',
    done:()=>{
      const val=(state.portfolio||[]).reduce((s,h)=>s+((h.price||0)*(h.shares||0)),0);
      return val>0;
    },
    progress:()=>{
      const val=(state.portfolio||[]).reduce((s,h)=>s+((h.price||0)*(h.shares||0)),0);
      return val>0?1:0;
    },
    next:()=>{
      const holds=(state.portfolio||[]).length;
      if(!holds) return 'Add your first holding on the Investments page.';
      return 'Investing underway. Keep building.';
    },
    page:'investments',
  },
  {
    key:'home', icon:'', title:'Buy your home',
    short:'Home', blurb:'Plan the down payment and find what you can afford.',
    done:()=>{ return state.homeGoalReached===true; },
    progress:()=>{
      // Progress = down payment saved vs a 20% target if rental data exists
      const r=state.rental;
      if(r && r.homePrice && r.downPayment){
        const target=r.homePrice*0.2;
        return Math.max(0,Math.min(1,r.downPayment/target));
      }
      return 0;
    },
    next:()=>'Use the Housing page to set a target and track your down payment.',
    page:'rental',
  },
];

function computeJourneyStage(){
  // Furthest *unlocked* stage = first incomplete stage (stages unlock in order, but later ones can still show progress)
  let current=0;
  for(let i=0;i<JOURNEY_STAGES.length;i++){
    if(JOURNEY_STAGES[i].done()) current=i+1;
    else break;
  }
  return Math.min(current, JOURNEY_STAGES.length-1);
}

function checkJourneyMilestone(){
  ensureEngagementFields();
  JOURNEY_STAGES.forEach((st,i)=>{
    if(st.done() && !state.celebratedStages.includes(i)){
      state.celebratedStages.push(i);
      const next=JOURNEY_STAGES[i+1];
      const msg = next
        ? `<strong>Stage complete: ${st.title}!</strong> Next up, ${next.title.toLowerCase()}.`
        : `<strong>You did it, every stage complete!</strong> From budgeting to a home. Incredible.`;
      setTimeout(()=>showToast(msg), 900);
    }
  });
}

function renderJourney(){
  const el=document.getElementById('journey-path');
  if(!el) return;
  ensureEngagementFields();
  const current=computeJourneyStage();

  el.innerHTML=JOURNEY_STAGES.map((st,i)=>{
    const done=st.done();
    const isCurrent=i===current && !done;
    const prog=st.progress();
    const cls=done?'jp-done':(isCurrent?'jp-current':'jp-locked');
    const connector = i<JOURNEY_STAGES.length-1
      ? `<div class="jp-connector ${done?'jp-conn-done':''}"></div>` : '';
    return `
      <div class="jp-stage ${cls}" data-key="${st.key}" ${isCurrent||done?`onclick="showPage('${st.page}')" style="cursor:pointer"`:''}>
        <div class="jp-node">
          <span class="jp-icon">${done?JOURNEY_CHECK:JOURNEY_SVG[st.key]}</span>
        </div>
        <div class="jp-label">${st.short}</div>
        ${isCurrent&&prog>0&&prog<1?`<div class="jp-mini"><div class="jp-mini-fill" style="width:${Math.round(prog*100)}%"></div></div>`:''}
      </div>
      ${connector}`;
  }).join('');

  // Current-stage call to action
  const ctaEl=document.getElementById('journey-cta');
  if(ctaEl){
    const st=JOURNEY_STAGES[current];
    const allDone=JOURNEY_STAGES.every(s=>s.done());
    if(allDone){
      ctaEl.innerHTML=`<div class="jc-text"><strong>You've completed the whole journey.</strong> Budget, debt, investing, and a home plan, all in place.</div>`;
    } else {
      ctaEl.innerHTML=`
        <div class="jc-text">
          <div class="jc-stage-label">Step ${current+1} of 4: ${st.title}</div>
          <div class="jc-next">${st.next()}</div>
        </div>
        <button class="jc-btn" onclick="showPage('${st.page}')">Go</button>`;
    }
  }
}

function renderStreak(){
  ensureEngagementFields();
  const s=currentStreak();
  const logged=loggedToday();
  document.querySelectorAll('.streak-mount').forEach(el=>{
    el.innerHTML=`
      <div class="streak-flame ${s>0?'active':''}"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.6 2.2c.4 3-1 4.7-2.5 6.4C8.6 10.3 7 12 7 14.8 7 18 9.3 21 12.2 21c3.2 0 5.3-2.6 5.3-5.8 0-2.4-1.1-4-2.2-5.3-.2 1.2-.8 2.2-1.7 2.8.5-3.6-.3-7.3-1-9.5z"/></svg></div>
      <div class="streak-info">
        <div class="streak-count">${s} day${s===1?'':'s'}</div>
        <div class="streak-sub">${logged
          ? 'Logged today ✓'
          : (s>0 ? 'Log a purchase or a no-spend day to keep it going' : 'Log a purchase or no-spend day to start')}</div>
      </div>
      ${!logged ? `<button class="streak-nospend" onclick="markNoSpendDay()" title="Count today toward your streak without an expense">No spend today ✓</button>` : ''}
      ${state.longestStreak>1?`<div class="streak-best">Best<br><strong>${state.longestStreak}</strong></div>`:''}`;
  });
}

// DASHBOARD
// ══════════════════════════════════════════
function renderDashboard(){
  dtTidy();
  const totalIncome = state.income.reduce((s,x)=>s+x.actual,0);
  const totalExp = state.expenses.reduce((s,x)=>s+x.actual,0);
  const net = totalIncome - totalExp;
  const portValue = state.portfolio.reduce((s,x)=>s+(x.price*x.shares),0);
  const portCost = state.portfolio.reduce((s,x)=>s+(x.cost*x.shares),0);
  const totalDebt = state.debts.reduce((s,x)=>s+x.balance,0);

  document.getElementById('dash-stats').innerHTML = [
    ['Left this month',    fmt(net),        net>=0?'pos':'neg', 'This month'],
    ['Income',   fmt(totalIncome),'',                 'This month'],
    ['Spent', fmt(totalExp),   '',                 'This month'],
    ['Investments',fmt(portValue),  'pos',              fmtRet(portValue,portCost)+' return'],
    ['Debt',     fmt(totalDebt),  totalDebt>0?'neg':'pos', 'Outstanding balance'],
    ['Trade P&L',      fmt(state.trades.reduce((s,t)=>s+t.profit,0)), state.trades.reduce((s,t)=>s+t.profit,0)>=0?'pos':'neg', 'All time'],
  ].map(([l,v,cls,sub])=>`<div class="stat-tile"><div class="label">${l}</div><div class="value ${cls}">${v}</div><div class="sub">${sub}</div></div>`).join('');

  // monthly snap
  const activeBudgets=(state.budgets||[]).filter(b=>b.goal>0||state.expenses.some(e=>e.cat===b.cat));
  document.getElementById('dash-monthly-snap').innerHTML = activeBudgets.length ? activeBudgets.map(b=>{
    const actual=state.expenses.filter(e=>e.cat===b.cat).reduce((s,x)=>s+x.actual,0);
    const pctVal=b.goal>0?Math.min(100,(actual/b.goal)*100):0;
    const cls=pctVal<75?'prog-good':pctVal<100?'prog-warn':'prog-over';
    return `<div style="margin-bottom:0.7rem">
      <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:0.2rem">
        <span>${b.cat}</span><span>${fmt(actual)} / ${fmt(b.goal)}</span>
      </div>
      <div class="progress-bar"><div class="progress-fill ${cls}" style="width:${pctVal}%"></div></div>
    </div>`;
  }).join('') : '<div class="empty-state">Set budget goals on the Monthly page to see your snapshot.</div>';

  // debt snap
  document.getElementById('dash-debt-snap').innerHTML = state.debts.length ?
    state.debts.slice().sort((a,b)=>a.balance-b.balance).map(d=>`
      <div style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0;border-bottom:1px solid var(--border)">
        <div>
          <div style="font-size:0.85rem;font-weight:500">${escHtml(String(d.name||''))}</div>
          <div style="font-size:0.75rem;color:var(--muted)">${d.rate}% interest · $${d.min}/mo</div>
        </div>
        <div style="font-size:1rem;font-weight:700;color:var(--red)">${fmt(d.balance)}</div>
      </div>`).join('') : '<div class="empty-state">No debts tracked.</div>';

  // portfolio snap
  document.getElementById('dash-portfolio-snap').innerHTML = state.portfolio.length ?
    `<table class="tbl"><thead><tr><th>Ticker</th><th>Market Value</th><th>Return</th></tr></thead><tbody>`+
    state.portfolio.map(h=>{
      const mv=h.price*h.shares, bv=h.cost*h.shares, ret=((mv-bv)/bv*100);
      return `<tr><td><strong>${h.ticker}</strong> <span style="font-size:0.75rem;color:var(--muted)">${h.type}</span></td><td>${fmt(mv)}</td><td class="${ret>=0?'pos':'neg'}">${ret>=0?'+':''}${ret.toFixed(2)}%</td></tr>`;
    }).join('')+`</tbody></table>` : '<div class="empty-state">No holdings tracked.</div>';

  // Engagement: journey path + streak
  renderJourney();
  renderStreak();
}

// ══════════════════════════════════════════
// MONTHLY BUDGET
// ══════════════════════════════════════════
function addIncome(){
  const name=document.getElementById('inc-name').value.trim();
  const actual=parseFloat(document.getElementById('inc-amt').value)||0;
  if(!name||!actual) return;
  state.income.push({name, actual, rec:true});
  document.getElementById('inc-name').value='';
  document.getElementById('inc-amt').value='';
  recordActivity(); checkJourneyMilestone();
  save(); renderMonthly(); renderDashboard();
  wtAutoAdvance(1);
}

function removeIncome(i){ const r=state.income[i]; if(!r) return; const snap=bmSnap(); state.income.splice(i,1); save(); renderMonthly(); try{ renderDashboard(); }catch(e){} bmUndoOffer(`<strong>Removed ${escHtml(r.name)}.</strong>`, snap); }
function removeExpense(i){
  const r=state.expenses[i]; if(!r) return;
  const snap=bmSnap(); let note='';
  // undo what this expense did to a debt, so the Debt page stays right
  if(r.debtPay){ const d=state.debts.find(x=>x.name===r.debtPay.name); if(d){ dtUndoPayAmt(d,r.debtPay.amt); note=` ${fmt(r.debtPay.amt)} added back to ${escHtml(d.name)}.`; } }
  if(r.cc){ const d=state.debts.find(x=>x.name===r.cc.name); if(d){ d.balance=Math.max(0,parseFloat((d.balance-r.cc.amt).toFixed(2))); bmDropTx(d,'charge',r.cc.amt); note=` The ${fmt(r.cc.amt)} charge came off ${escHtml(d.name)}.`; } }
  state.expenses.splice(i,1); save(); renderMonthly(); try{ renderDebt(); renderDashboard(); }catch(e){}
  bmUndoOffer(`<strong>Removed ${escHtml(r.name)}.</strong>${note}`, snap);
}

function updateDebtMin(i, val){
  const debt = state.debts[i];
  if(!debt) return;
  const raw=String(val==null?'':val).replace(/[, $]/g,'').trim(), v=raw===''?0:Number(raw), err=document.getElementById('dt-min-err-'+i);
  if(!Number.isFinite(v) || v<0 || v>DT_MAX_MIN){ if(err) err.textContent='The monthly payment has to be $0 or more. Type a number like 150.'; return; }
  if(err) err.textContent='';
  const newMin = dtR2(v);
  if(newMin === debt.min) return;
  debt.min = newMin;
  save(); renderDebt();
}

function deleteDebtTransaction(debtIdx, txIdx){
  const debt = state.debts[debtIdx];
  if(!debt || !debt.transactions) return;
  const tx = debt.transactions[txIdx];
  if(!tx) return;
  dtRemoveTx(debt, tx);               // one rule for every row: see "The payment ledger" beside dtPay
  save(); renderDebt(); renderDashboard();
}

function checkMinPayment(){
  const balance = parseFloat(document.getElementById('d-balance')?.value)||0;
  const min     = parseFloat(document.getElementById('d-min')?.value)||0;
  const rate    = parseFloat(document.getElementById('d-rate')?.value)||0;
  const warn    = document.getElementById('d-min-warn');
  if(!warn) return;
  if(balance && min && rate){
    const monthlyInt = balance * (rate/100/12);
    if(min <= monthlyInt){
      warn.textContent = ` Payment must exceed ${fmtPlain(monthlyInt.toFixed(2))}/mo (monthly interest) to reduce this debt.`;
      warn.style.display='block';
    } else {
      warn.style.display='none';
    }
  } else {
    warn.style.display='none';
  }
}

function addDebt(){ document.getElementById('debt-form').style.display='block'; }
// ══════════════════════════════════════════
// SCREENSHOT IMPORT: read debts from a banking screenshot (image is never stored)
// ══════════════════════════════════════════
let _shot={where:'',debts:[]};
const SHOT_TYPE={'credit card':'credit_card','line of credit':'loc','student loan':'student_loan','car loan':'car_loan'};
function shotDefRate(t){ const x=OB_DEBT_TYPES.find(r=>r[0]===t); return x?x[2]:9; }
function shotOpen(where){
  _shot.where=where||'';
  try{ QA.log('shot_open',{w:_shot.where}); }catch(e){}
  if(!currentUser || currentUser.isDemo){ showToast('Create a free account to read a screenshot. It takes a minute.'); return; }
  const inp=document.createElement('input'); inp.type='file'; inp.accept='image/*'; inp.style.display='none';
  inp.addEventListener('change',()=>{ const f=inp.files&&inp.files[0]; inp.remove(); if(f) shotRead(f); });
  document.body.appendChild(inp); inp.click();
}
function shotShrink(file){
  return new Promise((res,rej)=>{
    const url=URL.createObjectURL(file), img=new Image();
    img.onload=()=>{ try{
      const m=1600, k=Math.min(1,m/Math.max(img.width,img.height)), c=document.createElement('canvas');
      c.width=Math.round(img.width*k); c.height=Math.round(img.height*k);
      const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(img,0,0,c.width,c.height);
      URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg',0.85).split(',')[1]);
    }catch(e){ rej(e); } };
    img.onerror=()=>{ URL.revokeObjectURL(url); rej(new Error('img')); };
    img.src=url;
  });
}
function shotModal(html){
  let ov=document.getElementById('shot-ov');
  if(!ov){ ov=document.createElement('div'); ov.id='shot-ov'; ov.className='shot-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','Screenshot import'); document.body.appendChild(ov); }
  ov.innerHTML=`<div class="shot-box">${html}</div>`; ov.style.display='flex';
}
function shotClose(){ const ov=document.getElementById('shot-ov'); if(ov) ov.style.display='none'; }
async function shotRead(file){
  shotModal(`<div class="shot-load"><div class="shot-spin" aria-hidden="true"></div><b>Reading your screenshot…</b><span>This takes a few seconds. The picture is not saved.</span></div>`);
  let data;
  try{ data=await shotShrink(file); }catch(e){ return shotFail('That file did not open. Try a screenshot saved as a photo.'); }
  try{
    const { data:{ session } } = await sb.auth.getSession();
    if(!session) return shotFail('Your session expired. Sign in again, then try once more.');
    const res=await fetch(`${SUPABASE_URL}/functions/v1/read-screenshot`,{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${session.access_token}`,'apikey':SUPABASE_ANON},body:JSON.stringify({media_type:'image/jpeg',data})});
    const j=await res.json().catch(()=>({}));
    if(!res.ok) return shotFail(j.error||'Could not read it right now. Try again in a minute.');
    const ds=(j.debts||[]).filter(d=>d&&+d.balance>0);
    try{ QA.log(ds.length?'shot_ok':'shot_none',{n:ds.length,w:_shot.where}); }catch(e){}
    if(!ds.length) return shotFail((j.note?j.note+' ':'')+'Try the screen that shows your balance, or type it in.');
    _shot.debts=ds.map(d=>{ const t=SHOT_TYPE[d.type]||'other'; const rate=d.apr!=null?+d.apr:shotDefRate(t); const bal=Math.round(+d.balance*100)/100;
      return {name:String(d.name||'Debt').slice(0,40), type:t, balance:bal, rate, rateGuess:d.apr==null, min:d.min_payment!=null&&+d.min_payment>0?+d.min_payment:Math.max(10,Math.round(bal*0.03)), minGuess:!(d.min_payment>0), on:true}; });
    shotReview();
  }catch(e){ console.warn('shot',e); shotFail('Could not reach the reader. Check your connection and try again.'); }
}
function shotFail(msg){
  try{ QA.log('shot_fail',{w:_shot.where}); }catch(e){}
  shotModal(`<h3>Could not read that one</h3><p class="shot-msg">${escHtml(msg)}</p><div class="shot-acts"><button class="btn btn-primary" type="button" onclick="shotClose();shotOpen(_shot.where)">Try another screenshot</button><button class="btn btn-ghost" type="button" onclick="shotClose();shotType()">Type it in instead</button></div>`);
}
function shotType(){ if(_shot.where==='onboard'){ const a=document.getElementById('ob-a'); if(a) a.focus(); } else { try{ showPage('debt'); addDebt(); const n=document.getElementById('d-name'); if(n) n.focus(); }catch(e){} } }
function shotReview(){
  const rows=_shot.debts.map((d,i)=>`<div class="shot-row${d.on?'':' off'}">
    <label class="shot-chk"><input type="checkbox" ${d.on?'checked':''} onchange="_shot.debts[${i}].on=this.checked;this.closest('.shot-row').classList.toggle('off',!this.checked);shotCount()"> <input class="bm-input shot-name" value="${escHtml(d.name)}" aria-label="Debt name" oninput="_shot.debts[${i}].name=this.value"></label>
    <div class="shot-f"><label>Balance ($)<input class="bm-input" type="number" inputmode="decimal" value="${d.balance}" oninput="_shot.debts[${i}].balance=+this.value"></label>
    <label>Interest (%)<input class="bm-input" type="number" inputmode="decimal" value="${d.rate}" oninput="_shot.debts[${i}].rate=+this.value;_shot.debts[${i}].rateGuess=false;this.nextElementSibling&&this.nextElementSibling.remove()">${d.rateGuess?'<small>Not shown. Typical rate, please check.</small>':''}</label>
    <label>Min. payment ($)<input class="bm-input" type="number" inputmode="decimal" value="${d.min}" oninput="_shot.debts[${i}].min=+this.value;_shot.debts[${i}].minGuess=false;this.nextElementSibling&&this.nextElementSibling.remove()">${d.minGuess?'<small>Not shown. Estimated at 3%.</small>':''}</label></div>
  </div>`).join('');
  shotModal(`<h3>Found ${_shot.debts.length===1?'1 debt':_shot.debts.length+' debts'}</h3><p class="shot-msg">Check the numbers, then add. You can change anything later.</p>${rows}
    <div class="shot-acts"><button class="btn btn-primary" type="button" id="shot-add" onclick="shotAdd()">Add</button><button class="btn btn-ghost" type="button" onclick="shotClose()">Cancel</button></div>
    <p class="shot-fine">The screenshot was read once and not saved.</p>`);
  shotCount();
}
function shotCount(){ const n=_shot.debts.filter(d=>d.on).length, b=document.getElementById('shot-add'); if(b){ b.textContent=n?`Add ${n===1?'this debt':n+' debts'}`:'Pick at least one'; b.disabled=!n; } }
function shotAdd(){
  const add=_shot.debts.filter(d=>d.on&&d.balance>0).map(d=>({name:(d.name||'Debt').trim().slice(0,40)||'Debt', type:d.type, balance:Math.round(d.balance*100)/100, origBalance:Math.round(d.balance*100)/100, min:Math.max(0,Math.round((+d.min||0)*100)/100), rate:Math.min(60,Math.max(0,+d.rate||0))}));
  if(!add.length) return;
  dtFreshStart(); add.forEach(d=>state.debts.push(d));
  if(Array.isArray(state.budgets) && !state.budgets.some(x=>x.cat==='Debt Payment')) state.budgets.push({cat:'Debt Payment',goal:0});
  try{ QA.log('shot_add',{n:add.length,w:_shot.where}); }catch(e){}
  shotClose();
  if(_shot.where==='onboard'){
    if(!state.onb) state.onb={};
    const p0=pitSim(0), p1=pitSim(100), sooner=(p0.months-p1.months), saved=Math.max(0,p0.interest-p1.interest), n=state.debts.length;
    _ob.quest='debt';
    _ob.reveal={ head: p0.canFinish===false?`Your ${n} debt${n===1?' is':'s are'} in. Let us find a plan that finishes`:`You could be debt-free by <span>${obMonthOut(p0.months)}</span>`, thenLabel: p0.canFinish===false?'Debt-free':obMonthOut(p0.months),
      now:{debts:JSON.parse(JSON.stringify(state.debts)), debtStrategy:state.debtStrategy||'snowball'}, then:{debts:[], debtStrategy:'snowball'},
      boost: sooner>0?`Add just $100 a month and you finish <b>${sooner} month${sooner===1?'':'s'} sooner</b>, keeping about <b>${obMoney(saved)}</b>.`:`Every extra dollar clears the storm sooner.`,
      steps:['Log your next payment and watch the storm calm','Add any other debts so the date is exact','Set up your coin jars to find extra money'],
      note:'These numbers came from your screenshot. Check them on the Debt page.', proj:true };
    state.onb.quest='debt'; state.onb.at=new Date().toISOString(); state.onb.fromShot=true;
    try{ recordActivity(); }catch(e){}
    save(); if(document.querySelector('#onboarding-overlay .fr')){ frAfterImport('debt'); return; }
    _ob.step=3; obRender(); return;
  }
  const f=document.getElementById('debt-form'); if(f) f.style.display='none';
  save(); try{ showPage('debt'); }catch(e){} renderDebt();
  showToast(`${add.length===1?'Debt':add.length+' debts'} added. Your debt-free date is updated.`);
  try{ wtAutoAdvance(5); }catch(e){}
}


function showExpenseCC(gi){
  // Hide any other open CC rows
  document.querySelectorAll('[id^="exp-cc-row-"]').forEach(el=>{
    if(el.id !== 'exp-cc-row-'+gi) el.style.display='none';
  });
  const row = document.getElementById('exp-cc-row-'+gi);
  if(row) row.style.display = row.style.display==='none' ? 'table-row' : 'none';
}

function linkExpenseToCC(gi){
  const expense  = state.expenses[gi];
  const selEl    = document.getElementById('exp-cc-sel-'+gi);
  const debtIdx  = selEl ? parseInt(selEl.value) : NaN;
  if(!expense || isNaN(debtIdx) || selEl?.value === '') return;
  const debt = state.debts[debtIdx];
  if(!debt || (debt.type && debt.type !== 'credit_card')) return;

  // Charge the card
  debt.balance = parseFloat((debt.balance + expense.actual).toFixed(2));
  if(!debt.origBalance || debt.balance > debt.origBalance) debt.origBalance = debt.balance;
  if(!debt.transactions) debt.transactions = [];
  debt.transactions.unshift({ type:'charge', amount:expense.actual, date:dpTodayIso(), note:expense.name, balance:debt.balance });
  if(debt.transactions.length > 20) debt.transactions = debt.transactions.slice(0,20);

  // Mark expense as linked so button changes to a green tick
  expense.linkedCard = debt.name; expense.cc={name:debt.name, amt:expense.actual};

  // Close row
  const row = document.getElementById('exp-cc-row-'+gi);
  if(row) row.style.display='none';

  showToast(`<strong>${escHtml(expense.name)}</strong> (${fmt(expense.actual)}) charged to ${escHtml(debt.name)}. Balance: ${fmt(debt.balance)}.`);
  save(); renderMonthly(); renderDebt();
}

function toggleExpCC(){
  const expand = document.getElementById('exp-cc-expand');
  const btn    = document.getElementById('exp-cc-toggle-btn');
  if(!expand) return;
  const isOpen = expand.style.display === 'flex';
  expand.style.display = isOpen ? 'none' : 'flex';
  btn.style.color = isOpen ? 'var(--muted)' : 'var(--accent)';
  if(!isOpen) document.getElementById('exp-cc')?.focus();
}

function handleExpCatChange(){
  const cat      = document.getElementById('exp-cat').value;
  const rec=document.getElementById('exp-rec'); if(rec && !rec.dataset.touched) rec.checked=/rent|mortgage|insurance|utilit|phone|internet/i.test(cat);
  const group    = document.getElementById('exp-debt-group');
  const sel      = document.getElementById('exp-debt-sel');
  if(cat === 'Debt Payment' && state.debts.length){
    group.style.display = 'block';
    sel.innerHTML = '<option value="">Select debt…</option>' +
      state.debts.map((d,i)=>`<option value="${i}">${d.name}, ${fmt(d.balance)} @ ${d.rate}%</option>`).join('');
  } else {
    group.style.display = 'none';
    if(sel) sel.value = '';
  }
}

function applyDebtPaymentFromExpense(amount, name){
  const sel     = document.getElementById('exp-debt-sel');
  const debtIdx = sel ? parseInt(sel.value) : NaN;
  if(isNaN(debtIdx) || !sel?.value) return;
  const debt = state.debts[debtIdx];
  if(!debt) return;
  const res = dtPay(debt, amount, name || 'Budget payment'); if(!res) return;
  const payment = res.pay;
  const _le=state.expenses[state.expenses.length-1]; if(_le && _le.actual===amount && !_le.debtPay) _le.debtPay={name:debt.name, amt:payment};
  if(debt.balance === 0){
    showToast(`<strong>${escHtml(debt.name)} paid off!</strong> Congratulations!`);
  } else {
    showToast(`✓ ${fmt(payment)} payment applied to <strong>${escHtml(debt.name)}</strong>.${res.int>0?` It includes about ${fmt(res.int)} of estimated interest for this month.`:''} Remaining: ${fmt(debt.balance)}.`);
  }
}

function addExpense(){
  const cat   = document.getElementById('exp-cat').value;
  const name  = document.getElementById('exp-name').value.trim() || cat;
  const actual= Math.round((parseFloat(document.getElementById('exp-amt').value)||0)*100)/100;
  const err=document.getElementById('exp-err'); if(err) err.textContent='';
  if(!(actual>0)){ if(err) err.textContent='Enter how much it was, for example 45.20.'; document.getElementById('exp-amt')?.focus(); return; }
  state.expenses.push({cat, name, actual, d:bmToday()}); qlRemember(name,cat,actual);
  const _recBox=document.getElementById('exp-rec');
  if(_recBox && _recBox.checked){ const b=bmAddBill(cat,name,actual); if(b){ state.expenses[state.expenses.length-1].billId=b.id;
    if(cat==='Debt Payment'){ const sel=document.getElementById('exp-debt-sel'); const di=sel&&sel.value!==''?parseInt(sel.value):NaN; if(!isNaN(di)&&state.debts[di]) b.debt=state.debts[di].name; } } }
  if(_recBox){ _recBox.checked=false; delete _recBox.dataset.touched; }
  window._bmFlash=cat;

  // Auto-reduce linked debt if Debt Payment category selected
  if(cat === 'Debt Payment'){
    const sel = document.getElementById('exp-debt-sel');
    const debtIdx = sel ? parseInt(sel.value) : NaN;
    if(!isNaN(debtIdx) && sel?.value !== '') {
      const linkedDebt = state.debts[debtIdx];
      if(linkedDebt) state.expenses[state.expenses.length-1].debtName = linkedDebt.name;
    }
    applyDebtPaymentFromExpense(actual, name);
  }

  document.getElementById('exp-name').value='';
  document.getElementById('exp-amt').value='';
  const expand = document.getElementById('exp-cc-expand');
  if(expand) expand.style.display='none';
  const btn = document.getElementById('exp-cc-toggle-btn');
  if(btn) btn.style.color='var(--muted)';
  // Reset debt selector
  const debtSel = document.getElementById('exp-debt-sel');
  if(debtSel) debtSel.value='';
  recordActivity(); checkJourneyMilestone();
  save(); renderMonthly(); renderDebt(); renderDashboard();
  wtAutoAdvance(3);
  if(state.expenses.length===1 && nudgeCheckin('First expense logged.')) return;
  if(!state.seenCCHint && !wtIsActive() && !currentUser?.isDemo){
    setTimeout(()=>{
      showToast('<strong>Paid with a credit card?</strong> Open the category and tap the card button next to the expense. The charge is added to that card on your Debt page.');
      state.seenCCHint = true;
      save();
    }, 800);
  }
}

function addExpenseWithCC(){
  const cat   = document.getElementById('exp-cat').value;
  const name  = document.getElementById('exp-name').value.trim();
  const actual= parseFloat(document.getElementById('exp-amt').value)||0;
  const ccIdx = document.getElementById('exp-cc')?.value;
  if(!name||!actual){ return; }
  if(!ccIdx){ addExpense(); return; } // nothing selected, just log normally

  state.expenses.push({cat, name, actual, d:bmToday()}); qlRemember(name,cat,actual);
  window._bmFlash=cat;

  const debt = state.debts[parseInt(ccIdx)];
  if(debt && debt.type==='credit_card'){
    debt.balance = parseFloat((debt.balance + actual).toFixed(2));
    if(!debt.origBalance || debt.balance > debt.origBalance) debt.origBalance = debt.balance;
    if(!debt.transactions) debt.transactions = [];
    debt.transactions.unshift({ type:'charge', amount:actual, date:dpTodayIso(), note:name, balance:debt.balance });
    if(debt.transactions.length > 20) debt.transactions = debt.transactions.slice(0,20);
    const _ce=state.expenses[state.expenses.length-1]; _ce.linkedCard=debt.name; _ce.cc={name:debt.name, amt:actual};
    showToast(`<strong>${escHtml(name)}</strong> (${fmt(actual)}) charged to ${escHtml(debt.name)}. Balance: ${fmt(debt.balance)}.`);
  }

  document.getElementById('exp-name').value='';
  document.getElementById('exp-amt').value='';
  if(document.getElementById('exp-cc')) document.getElementById('exp-cc').value='';
  const expand = document.getElementById('exp-cc-expand');
  if(expand) expand.style.display='none';
  const btn = document.getElementById('exp-cc-toggle-btn');
  if(btn) btn.style.color='var(--muted)';
  recordActivity(); checkJourneyMilestone();
  save(); renderMonthly(); renderDebt(); renderDashboard();
  wtAutoAdvance(3);
}

function saveBudgetGoals(){
  if(!state.budgets) state.budgets=[];
  state.budgets.forEach((b,i)=>{
    const inp=document.getElementById('bg-'+i);
    if(inp) b.goal=parseFloat(inp.value)||0;
  });
  save(); renderMonthly();
  wtAutoAdvance(2);
}

// ══════════════════════════════════════════
// BUDGET GAME: the coin jar shelf
// Each spending goal is a glass jar filled with coins. Spending takes coins out,
// going over cracks the jar. What you don't spend piles up in the treasure chest.
// XP comes from logging, no-spend days, monthly quests and badges.
// ══════════════════════════════════════════
const _bg = { built:false, visible:true, raf:null, last:0, W:0, H:330, parts:[], floats:[], banner:null, confetti:0, fill:{}, chest:null, burst:{} };
const bgReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const BG_FONT = 'Geist,Inter,system-ui,sans-serif';
const BG_ICON_PATHS={
  home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  cart:'M3 4h2.2l2.3 10.5h10.6L20.5 7H6.4M9.5 19.5h.01M17 19.5h.01',
  bolt:'M13 2 4.5 13.5H11L10 22l8.5-11.5H12z',
  car:'M3.5 15.5v-3.5L6 6.5h12l2.5 5.5v3.5zM3.5 12h17M7.5 15.5V18M16.5 15.5V18M7 13.8h.01M17 13.8h.01',
  star:'m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  bag:'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
  shield:'M12 3 4.5 6v6c0 4.4 3.2 7.8 7.5 9 4.3-1.2 7.5-4.6 7.5-9V6z',
  card:'M3 6h18v12H3zM3 10h18M7 15h4',
  wifi:'M4 9.5a12 12 0 0 1 16 0M7 13a7.5 7.5 0 0 1 10 0M10 16.5a3 3 0 0 1 4 0M12 20h.01',
  heart:'M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.3 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z',
  gift:'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1.5-3-5-3-5-1s3 1 5 1c2 0 5 1 5-1s-3.5-2-5 1',
  plane:'M3 13l18-7-5 14-3.5-6zM12.5 14 21 6',
  book:'M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10',
  paw:'M8 9h.01M12 6h.01M16 9h.01M12 13c-3 0-5 3-5 5s2 2 5 2 5 0 5-2-2-5-5-5z',
  dots:'M6 12h.01M12 12h.01M18 12h.01'
};
const _bgIconCache={};
function bgIconKey(cat){ const c=String(cat||'');
  return /rent|mortgage|housing|condo/i.test(c)?'home': /food|grocer|restaurant|dining|eat|coffee/i.test(c)?'cart': /utilit|hydro|electric|water|heat/i.test(c)?'bolt':
    /transport|transit|gas|fuel|car|auto|uber/i.test(c)?'car': /entertain|fun|night|movie|game|stream/i.test(c)?'star': /shop|cloth|amazon/i.test(c)?'bag':
    /insur/i.test(c)?'shield': /debt|loan|credit|card|osap/i.test(c)?'card': /phone|internet|mobile|wifi|subscr/i.test(c)?'wifi': /health|medic|dental|gym|fitness|pharm/i.test(c)?'heart':
    /gift|donat|charit/i.test(c)?'gift': /travel|trip|vacation|flight/i.test(c)?'plane': /school|tuition|educat|book/i.test(c)?'book': /pet|dog|cat\b/i.test(c)?'paw':'dots'; }
function bgIcon(ctx,key,cx,cy,r,col){
  let p=_bgIconCache[key]; if(!p){ try{ p=_bgIconCache[key]=new Path2D(BG_ICON_PATHS[key]||BG_ICON_PATHS.dots); }catch(e){ return; } }
  ctx.save(); ctx.translate(cx-r,cy-r); ctx.scale(r/12,r/12); ctx.strokeStyle=col; ctx.lineWidth=2.4; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.stroke(p); ctx.restore();
}
const BG_LIDS = ['#4ade80','#60a5fa','#f472b6','#fbbf24','#a78bfa','#34d399','#fb923c','#22d3ee','#f87171'];
const BG_LEVELS = ['Coin Rookie','Penny Pincher','Jar Keeper','Budget Builder','Money Manager','Savings Sage','Budget Boss','Coin Legend','Treasure Master'];
function bgNeed(n){ return 75*n*(n-1); } // XP needed to reach level n
function bgLevel(xp){ let n=1; while(xp>=bgNeed(n+1)) n++; return n; }
function bgRR(ctx,x,y,w,h,r){ ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(x,y,w,h,r); else ctx.rect(x,y,w,h); }
function bgShort(name){ const map={'Rent/Mortgage':'Rent','Food & Groceries':'Food','Transportation':'Transit','Entertainment':'Fun','Debt Payment':'Debt','Insurance':'Insurance','Utilities':'Utilities','Shopping':'Shopping'}; return map[name]||name; }

function bgIsDemo(){ return !!window._lpSandbox || !!(typeof currentUser!=='undefined' && currentUser && currentUser.isDemo); }
function bgMonthStats(){
  const ti=(state.income||[]).reduce((s,x)=>s+(x.actual||0),0);
  const exps=state.expenses||[];
  const te=exps.reduce((s,x)=>s+(x.actual||0),0);
  const budgets=(state.budgets||[]).filter(b=>b.goal>0);
  const tg=budgets.reduce((s,b)=>s+b.goal,0);
  const jars=budgets.map((b,i)=>{ const spent=exps.filter(e=>e.cat===b.cat).reduce((s,e)=>s+(e.actual||0),0); return {cat:b.cat, goal:b.goal, spent, left:b.goal-spent, frac:Math.max(0,Math.min(1,(b.goal-spent)/b.goal)), over:spent>b.goal+0.5, idx:(state.budgets||[]).indexOf(b)}; });
  const now=new Date(), dim=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
  const day = bgIsDemo() ? Math.round(dim*0.85) : now.getDate(); // the demo's sample spending is a full month
  const net=ti-te, sr=ti>0?net/ti:0;
  const mk=typeof currentMonthKey==='function'?currentMonthKey():now.toISOString().slice(0,7);
  const nsThisMonth=(state.noSpendDays||[]).filter(d=>d.startsWith(mk)).length;
  let health='setup', healthTxt='Set your goals';
  if(jars.length){
    const FIXED=/rent|mortgage|insurance|utilit|debt|loan|phone|internet/i;
    const flex=jars.filter(j=>!FIXED.test(j.cat)), fg=flex.reduce((s,j)=>s+j.goal,0), fs=flex.reduce((s,j)=>s+j.spent,0);
    const pace = fg>0 ? (fs/fg)/Math.max(0.08,day/dim) : 0;
    const overN=jars.filter(j=>j.over).length;
    if(te>tg) { health='over'; healthTxt='Over budget'; }
    else if(pace<=0.92 && !overN){ health='thriving'; healthTxt='Thriving'; }
    else if(pace<=1.05 && overN<=1){ health='track'; healthTxt='On track'; }
    else { health='tight'; healthTxt=overN?`${overN} jar${overN>1?'s':''} cracked`:'Spending fast'; }
  }
  return {ti,te,tg,net,sr,jars,day,dim,mk,nsThisMonth,expCount:exps.length,health,healthTxt};
}

// ── Quests (3 a month) and badges ──
function bgDatedDays(S){ return new Set((state.expenses||[]).filter(e=>e.d && e.d.slice(0,7)===S.mk).map(e=>e.d)).size; }
function bgSeed(str){ let h=2166136261; for(const c of String(str)){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return h>>>0; }
function bgQuests(S){
  const goalsN=S.jars.length, out=[];
  if(goalsN<3) out.push({id:'goals', name:'Line up your jars', desc:'Set spending goals for 3 categories', prog:goalsN/3, label:`${goalsN}/3`});
  const days=bgDatedDays(S), cats=new Set((state.expenses||[]).map(e=>e.cat)).size;
  const bills=state.bills||[], paid=bills.filter(b=>bmBillPaid(b)).length;
  const ev=S.jars.filter(j=>!BM_FIXED.test(j.cat)), frac=S.day/S.dim, inPace=ev.filter(j=>j.spent<=j.goal*Math.max(frac,0.05)+0.5).length;
  const streak=typeof currentStreak==='function'?currentStreak():0;
  const pool=[
    {id:'log10', name:'Coin counter', desc:'Log 10 expenses this month', prog:Math.min(1,S.expCount/10), label:`${Math.min(10,S.expCount)}/10`},
    {id:'nospend3', name:'Quiet days', desc:'Have 3 no-spend days this month', prog:Math.min(1,S.nsThisMonth/3), label:`${Math.min(3,S.nsThisMonth)}/3`},
    S.ti>0 ? {id:'save20', name:'Fill the chest', desc:'Keep 20% of your income this month, with 5 or more expenses logged', prog:Math.max(0,Math.min(1,S.sr/0.2))*Math.min(1,S.expCount/5), label:S.expCount<5?`${S.expCount}/5 logged`:`${Math.max(0,Math.round(S.sr*100))}%/20%`} : null,
    {id:'streak7', name:'Week of logging', desc:'Reach a 7-day logging streak', prog:Math.min(1,streak/7), label:`${Math.min(7,streak)}/7`},
    {id:'days4', name:'Four good days', desc:'Log spending on 4 different days this month', prog:Math.min(1,days/4), label:`${Math.min(4,days)}/4`},
    {id:'cats5', name:'Spread it out', desc:'Log expenses in 5 different categories', prog:Math.min(1,cats/5), label:`${Math.min(5,cats)}/5`},
    bills.length ? {id:'billday', name:'Bill day', desc:'Mark every monthly bill paid', prog:paid/bills.length, label:`${paid}/${bills.length}`} : null,
    ev.length>=2 ? {id:'steady', name:'Steady hands', desc:'From the 10th on, keep every everyday jar at or under an even pace', prog:S.day<10?Math.min(0.9,S.day/10):inPace/ev.length, label:S.day<10?'from the 10th':`${inPace}/${ev.length}`} : null,
    {id:'nocrack', name:'No cracks', desc:'Reach the 20th with no jar over budget', prog:S.jars.some(j=>j.over)?0:Math.min(1,S.day/20), label:S.jars.some(j=>j.over)?'a jar cracked':`day ${Math.min(S.day,20)}/20`},
  ].filter(Boolean);
  // the same three for the whole month, picked from the pool by the month itself
  pool.sort((a,b)=>bgSeed(S.mk+a.id)-bgSeed(S.mk+b.id));
  for(const q of pool){ if(out.length>=3) break; out.push(q); }
  return out.map(x=>({...x, done:x.prog>=1}));
}
const BG_ACH = [
  {id:'first_log', name:'First coin',        desc:'Logged your first expense',                 ic:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8"/><path d="M9.5 10.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/>'},
  {id:'goals',     name:'Jars on the shelf', desc:'Set spending goals for 3 categories',       ic:'<path d="M8 3h8"/><path d="M7 6h10"/><rect x="6" y="6" width="12" height="15" rx="3"/>'},
  {id:'streak7',   name:'Week warrior',      desc:'Logged 7 days in a row',                    ic:'<path d="M12.6 2.2c.4 3-1 4.7-2.5 6.4C8.6 10.3 7 12 7 14.8 7 18 9.3 21 12.2 21c3.2 0 5.3-2.6 5.3-5.8 0-2.4-1.1-4-2.2-5.3-.2 1.2-.8 2.2-1.7 2.8.5-3.6-.3-7.3-1-9.5z"/>'},
  {id:'nospend5',  name:'Quiet week',        desc:'5 no-spend days in one month',              ic:'<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>'},
  {id:'saver20',   name:'Treasure hunter',   desc:'Kept 20% of your income in a month',         ic:'<path d="M3 10h18v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 10a9 5 0 0 1 18 0"/><path d="M10 14h4"/>'},
  {id:'intact',    name:'Not a crack',       desc:'Late in the month with every jar under budget', ic:'<path d="M12 3 4 7v6c0 4.5 3.4 7.5 8 8 4.6-.5 8-3.5 8-8V7z"/><path d="m9 12 2 2 4-4"/>'},
  {id:'bills_all', name:'Bill boss',         desc:'Marked every monthly bill paid in a month',  ic:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6"/><path d="M9 12h6"/>'},
  {id:'shelf_full',name:'Full shelf',        desc:'Set spending goals for 6 categories',        ic:'<path d="M3 20h18"/><rect x="4" y="11" width="4" height="9" rx="1"/><rect x="10" y="7" width="4" height="13" rx="1"/><rect x="16" y="13" width="4" height="7" rx="1"/>'},
  {id:'days10',    name:'Regular',           desc:'Logged spending on 10 different days in a month', ic:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/>'},
  {id:'trophy_gold',name:'Gold month',       desc:'Earned a gold trophy for a month',           ic:'<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M17 5h3a3 3 0 0 1-3 4"/><path d="M7 5H4a3 3 0 0 0 3 4"/>'},
  {id:'streak30',  name:'Habit locked',      desc:'Logged 30 days in a row',                   ic:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'},
  {id:'level5',    name:'Money Manager',     desc:'Reached level 5',                           ic:'<path d="m12 2 3 6.5 7 .9-5.1 4.8 1.3 7-6.2-3.4-6.2 3.4 1.3-7L2 9.4l7-.9z"/>'},
];
function bgAchCheck(S,lvl){
  return {
    first_log: S.expCount>0 || (state.yearly||[]).some(r=>r.type==='Expense' && (r.monthly||[]).some(v=>v>0)),
    goals: S.jars.length>=3,
    streak7: (state.longestStreak||0)>=7,
    nospend5: S.nsThisMonth>=5,
    saver20: S.ti>0 && S.sr>=0.2 && S.expCount>=5,
    intact: S.jars.length>=3 && !S.jars.some(j=>j.over) && S.expCount>=10 && S.day>=20,
    streak30: (state.longestStreak||0)>=30,
    level5: lvl>=5,
    bills_all: (state.bills||[]).length>=2 && (state.bills||[]).every(b=>bmBillPaid(b)),
    shelf_full: S.jars.length>=6,
    days10: bgDatedDays(S)>=10,
    trophy_gold: (((_bg.game||state.bgame||{}).trophies)||[]).some(t=>t.tier==='gold'),
  };
}

// Award XP for anything new since the last render (no hooks needed)
function bgUpdate(S){
  const demo=bgIsDemo();
  if(demo){ const mm=k=>{ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()-k); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); };
    _bg.game={xp:2400, month:S.mk, qdone:[], ach:{}, seenExp:S.expCount, seenNS:S.nsThisMonth, demo:true, trophies:[{mk:mm(3),tier:'silver'},{mk:mm(2),tier:'gold'},{mk:mm(1),tier:'gold'}]}; const lv=bgLevel(2400); const a=bgAchCheck(S,lv); Object.keys(a).forEach(k=>{ if(a[k]) _bg.game.ach[k]='demo'; }); bgQuests(S).forEach(q=>{ if(q.done) _bg.game.qdone.push(q.id); }); return; }
  const first=!state.bgame;
  const g=state.bgame||(state.bgame={xp:0, month:S.mk, qdone:[], ach:{}, seenExp:S.expCount, seenNS:S.nsThisMonth});
  _bg.game=g;
  const events=[]; let changed=first;
  if(state.dqXpPending>0){ g.xp+=state.dqXpPending; state.dqXpPending=0; changed=true; }
  if(g.month!==S.mk){ g.month=S.mk; g.qdone=[]; g.seenExp=0; g.seenNS=0; changed=true; }
  if(S.expCount>g.seenExp){ const n=S.expCount-g.seenExp; const add=Math.min(n,10)*10; g.xp+=add; events.push({xp:add, kind:'exp'}); }
  if(S.expCount!==g.seenExp){ g.seenExp=S.expCount; changed=true; }
  if(S.nsThisMonth>g.seenNS){ const add=(S.nsThisMonth-g.seenNS)*25; g.xp+=add; events.push({xp:add, kind:'ns'}); }
  if(S.nsThisMonth!==g.seenNS){ g.seenNS=S.nsThisMonth; changed=true; }
  const fresh=[];
  bgQuests(S).forEach(q=>{ if(q.done && !g.qdone.includes(q.id)){ g.qdone.push(q.id); if(!first){ g.xp+=100; fresh.push({type:'quest', name:q.name}); } changed=true; } });
  const a=bgAchCheck(S,bgLevel(g.xp));
  BG_ACH.forEach(b=>{ if(a[b.id] && !g.ach[b.id]){ g.ach[b.id]=new Date().toISOString().slice(0,10); if(!first){ g.xp+=50; fresh.push({type:'badge', name:b.name, desc:b.desc}); } changed=true; } });
  const a2=bgAchCheck(S,bgLevel(g.xp)); if(a2.level5 && !g.ach.level5){ g.ach.level5=new Date().toISOString().slice(0,10); fresh.push({type:'badge',name:'Money Manager',desc:'Reached level 5'}); changed=true; }
  const lvBefore=bgLevel(g.xp-events.reduce((s,e)=>s+e.xp,0)-fresh.reduce((s,f)=>s+(f.type==='quest'?100:f.type==='badge'?50:0),0));
  const lvNow=bgLevel(g.xp);
  if(!first){
    events.forEach(e=>{ _bg.floats.push({txt:`+${e.xp} XP`, life:2, max:2, kind:e.kind}); if(e.kind==='exp'){ const last=(state.expenses||[])[S.expCount-1]; if(last){ _bg.burst[last.cat]=1.2; } } if(e.kind==='ns') _bg.burst.__chest=1.2; });
    if(lvNow>lvBefore){ _bg.banner={txt:`Level ${lvNow}: ${BG_LEVELS[Math.min(lvNow-1,BG_LEVELS.length-1)]}!`, life:3}; _bg.confetti=2.2; }
    else if(fresh.length){ const f=fresh[fresh.length-1]; _bg.banner={txt:f.type==='quest'?`Quest complete: ${f.name}`:`Badge: ${f.name}`, life:3}; _bg.confetti=1.6; }
    if(fresh.length && typeof showToast==='function'){ const qn=fresh.filter(f=>f.type==='quest'), bn=fresh.filter(f=>f.type==='badge');
      setTimeout(()=>showToast(`<strong>${qn.length?`Quest complete: ${qn.map(f=>f.name).join(', ')}`:''}${qn.length&&bn.length?' · ':''}${bn.length?`Badge${bn.length>1?'s':''}: ${bn.map(f=>f.name).join(', ')}`:''}</strong><br>+${qn.length*100+bn.length*50} XP${lvNow>lvBefore?`. You're now level ${lvNow}.`:''}`), 700); }
  }
  if(changed){ clearTimeout(_bg.saveT); _bg.saveT=setTimeout(()=>{ try{ save(); }catch(e){} },60); }
}

function renderBudgetGame(){
  const mount=document.getElementById('bg-game-mount'); if(!mount) return;
  const S=bgMonthStats(); _bg.S=S;
  bgUpdate(S);
  if(!_bg.built || !mount.querySelector('.bg')){
    mount.innerHTML=`
    <div class="bg">
      <div class="bg-head">
        <div class="bg-lvl">
          <div class="bg-lvl-badge"><small>LVL</small><span id="bg-lvl-n">1</span></div>
          <div class="bg-lvl-main">
            <div class="bg-lvl-top"><b id="bg-lvl-name">Coin Rookie</b><span id="bg-lvl-xp">0 XP</span></div>
            <div class="bg-xpbar"><i id="bg-xpfill"></i></div>
            <div class="bg-unlock" id="bg-unlock"></div>
          </div>
        </div>
        <span class="bg-health" id="bg-health"></span>
      </div>
      <div class="bg-sum" id="bg-sum" aria-live="polite"></div>
      <div class="bg-stage" id="bg-stage" role="group" tabindex="0" aria-label="Your coin jars. Use the arrow keys to pick a jar and Enter to open it." title="Tap a jar to log spending or see the details"><canvas aria-hidden="true"></canvas></div>
      <div class="sr-only" id="bg-live" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap"></div>
      <div class="bg-card" id="bg-card" hidden></div>
      <details class="bg-more"><summary>Quests and badges</summary>
      <div class="bg-body">
        <div class="bg-col">
          <div class="bg-h"><b>This month's quests</b><span id="bg-q-count"></span></div>
          <div class="bg-quests" id="bg-quests"></div>
        </div>
        <div class="bg-col">
          <div class="bg-h"><b>Badges</b><span id="bg-b-count"></span></div>
          <div class="bg-badges" id="bg-badges"></div>
          <div class="bg-bnext" id="bg-bnext"></div>
          <div class="bg-troph" id="bg-troph"></div>
        </div>
      </div></details>
    </div>`;
    _bg.built=true;
    _bg.cv=mount.querySelector('canvas'); _bg.ctx=_bg.cv.getContext('2d');
    const st=document.getElementById('bg-stage');
    st.addEventListener('click',bgClick);
    st.addEventListener('mousemove',e=>{ const r=st.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top; const h=(_bg.hits||[]).slice().reverse().find(q=>x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h);
      _bg.hover=h&&h.kind==='jar'?h.cat:null; st.style.cursor=h||!(_bg.S&&_bg.S.jars.length)?'pointer':'default'; });
    st.addEventListener('mouseleave',()=>{ _bg.hover=null; });
    st.addEventListener('pointerdown',e=>{ _bg.touch=e.pointerType!=='mouse'; if(_bg.touch) _bg.hover=null; });
    st.addEventListener('focus',()=>{ if(st.matches(':focus-visible')||!_bg.touch){ _bg.focus=true; if(_bg.kbd==null) _bg.kbd=0; bgKbdSay(); bgStart(); } });
    st.addEventListener('blur',()=>{ _bg.focus=false; });
    st.addEventListener('keydown',bgKey);
    if('ResizeObserver' in window){ _bg.ro&&_bg.ro.disconnect(); _bg.ro=new ResizeObserver(()=>{ bgSize(); bgDraw(0); }); _bg.ro.observe(st); }
    if('IntersectionObserver' in window){ _bg.io&&_bg.io.disconnect(); _bg.io=new IntersectionObserver(en=>{ _bg.visible=en[0].isIntersecting; if(_bg.visible) bgStart(); }); _bg.io.observe(st); }
    bgSize();
    S.jars.forEach(j=>{ _bg.fill[j.cat]=j.frac; });
  }
  bgText(S);
  bgStart();
}

function bgText(S){
  const g=_bg.game||{xp:0,qdone:[],ach:{}};
  const lv=bgLevel(g.xp), lo=bgNeed(lv), hi=bgNeed(lv+1);
  const set=(id,h)=>{ const e=document.getElementById(id); if(e) e.innerHTML=h; };
  set('bg-lvl-n', lv);
  set('bg-lvl-name', BG_LEVELS[Math.min(lv-1,BG_LEVELS.length-1)]);
  set('bg-lvl-xp', `${g.xp-lo} / ${hi-lo} XP`);
  const f=document.getElementById('bg-xpfill'); if(f) f.style.width=`${Math.max(3,Math.min(100,(g.xp-lo)/(hi-lo)*100))}%`;
  const h=document.getElementById('bg-health'); if(h){ h.className=`bg-health bg-h-${S.health}`; h.textContent=S.healthTxt; }
  const nx=BG_DECOR.find(d=>d[0]>lv);
  set('bg-unlock', nx ? `Level ${nx[0]} adds <b>${nx[1]}</b> to your room.` : '<b>Your room is complete.</b> Every level unlock is in it.');
  const TC={gold:'#fbbf24',silver:'#cbd5e1',bronze:'#d97706'};
  const tr=(g.trophies||[]).slice(-6).reverse();
  set('bg-troph', tr.length ? '<span>Trophies</span>'+tr.map(x=>`<span class="t" title="${x.tier} trophy"><i style="background:${TC[x.tier]}"></i>${new Date(x.mk+'-15T12:00').toLocaleDateString('en-CA',{month:'short',year:'numeric'})}</span>`).join('') : '<span>Finish a month within your goals to earn a trophy for your room.</span>');
  const qs=bgQuests(S);
  set('bg-q-count', `${qs.filter(q=>q.done).length} of ${qs.length}`);
  set('bg-quests', qs.map(q=>`<div class="bg-q ${q.done?'done':''}">
      <div class="bg-q-ic">${q.done?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>':''}</div>
      <div class="bg-q-main"><div class="bg-q-top"><b>${q.name}</b><span>${q.done?'Done':'+100 XP'}</span></div>
      <div class="bg-q-desc">${q.desc}</div>
      <div class="bg-q-bar"><i style="width:${Math.round(q.prog*100)}%"></i></div></div>
      <div class="bg-q-lbl">${q.label}</div></div>`).join(''));
  const got=g.ach||{}, n=BG_ACH.filter(b=>got[b.id]).length;
  set('bg-b-count', `${n} of ${BG_ACH.length}`);
  set('bg-badges', BG_ACH.map(b=>`<button type="button" class="bg-badge ${got[b.id]?'got':''}" title="${b.name}: ${b.desc}" aria-label="${b.name}, ${got[b.id]?'earned':'locked'}: ${b.desc}" onclick="bgBadgeShow('${b.id}',this)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b.ic}</svg></button>`).join(''));
  const next=BG_ACH.find(b=>!got[b.id]);
  set('bg-bnext', next?`<span>Next:</span> <b>${next.name}</b>. ${next.desc}.`:'<b>Every badge earned.</b>');
  try{ bgSumRender(S); bgCardRender(S); }catch(e){}
  const st=document.getElementById('bg-stage');
  if(st) st.setAttribute('aria-label', S.jars.length ? `Coin jars: ${S.jars.filter(j=>!j.over).length} of ${S.jars.length} categories under budget. ${S.healthTxt}.` : 'Empty jars. Set spending goals to fill them.');
}
function bgBadgeShow(id,btn){
  const b=BG_ACH.find(x=>x.id===id), got=((_bg.game||{}).ach||{})[id], el=document.getElementById('bg-bnext'); if(!b||!el) return;
  document.querySelectorAll('.bg-badge.sel').forEach(x=>x.classList.remove('sel')); btn.classList.add('sel');
  el.innerHTML = got ? `<b>${b.name}</b>. ${b.desc}.${got!=='demo'?` Earned ${new Date(got+'T12:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'})}.`:''}` : `<span>Locked:</span> <b>${b.name}</b>. ${b.desc}.`;
}

function bgSize(){
  if(!_bg.cv) return;
  const st=_bg.cv.parentElement, dpr=Math.min(2,window.devicePixelRatio||1);
  _bg.W=st.clientWidth; _bg.H=st.clientHeight;
  _bg.cv.width=Math.round(_bg.W*dpr); _bg.cv.height=Math.round(_bg.H*dpr);
  _bg.ctx.setTransform(dpr,0,0,dpr,0,0);
}
function bgStart(){
  if(bgReduce){ bgDraw(0); return; }
  if(_bg.raf) return;
  _bg.last=performance.now();
  const loop=now=>{
    const page=document.getElementById('page-monthly');
    if(!_bg.visible || !_bg.cv || !_bg.cv.isConnected || (page && !page.classList.contains('active'))){ _bg.raf=null; return; }
    const dt=Math.min(0.05,(now-_bg.last)/1000); _bg.last=now;
    bgDraw(dt); _bg.raf=requestAnimationFrame(loop);
  };
  _bg.raf=requestAnimationFrame(loop);
}

function bgCoin(ctx,x,y,r,shade,toonie){
  if(toonie){ // two-tone: silver ring, gold centre
    ctx.fillStyle=shade?'#6b7280':'#7c8591'; ctx.beginPath(); ctx.ellipse(x,y+r*0.28,r,r*0.42,0,0,Math.PI*2); ctx.fill();
    const s1=ctx.createLinearGradient(x-r,y,x+r,y); s1.addColorStop(0,'#f1f5f9'); s1.addColorStop(0.5,'#cbd5e1'); s1.addColorStop(1,'#94a3b8');
    ctx.fillStyle=s1; ctx.beginPath(); ctx.ellipse(x,y,r,r*0.42,0,0,Math.PI*2); ctx.fill();
    const g1=ctx.createLinearGradient(x-r,y,x+r,y); g1.addColorStop(0,'#fde68a'); g1.addColorStop(1,'#d4a017');
    ctx.fillStyle=g1; ctx.beginPath(); ctx.ellipse(x,y,r*0.56,r*0.24,0,0,Math.PI*2); ctx.fill(); return;
  }
  ctx.fillStyle=shade?'#b7791f':'#c98a1e'; ctx.beginPath(); ctx.ellipse(x,y+r*0.28,r,r*0.42,0,0,Math.PI*2); ctx.fill();
  const g=ctx.createLinearGradient(x-r,y,x+r,y); g.addColorStop(0,'#fde68a'); g.addColorStop(0.5,'#facc15'); g.addColorStop(1,'#eab308');
  ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(x,y,r,r*0.42,0,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='rgba(161,98,7,0.55)'; ctx.lineWidth=Math.max(0.6,r*0.12); ctx.beginPath(); ctx.ellipse(x,y,r*0.66,r*0.26,0,0,Math.PI*2); ctx.stroke();
}

function bgDraw(dt){
  const ctx=_bg.ctx, S=_bg.S; if(!ctx||!S||!_bg.W) return;
  const W=_bg.W, H=_bg.H, still=bgReduce||!!_bg.still, small=W<560 && H>420; // short previews use the wide layout
  const k=Math.max(0.8,Math.min(1.3,H/330)), t=still?5:performance.now()/1000;
  ctx.clearRect(0,0,W,H); _bg.hits=[];
  const happy = S.health==='thriving'||S.health==='track', bad=S.health==='over'||S.health==='tight';
  const lvl=bgLevel((_bg.game||{}).xp||0), mid=!small&&W<760, aL=small?0:mid?(lvl>=3?52*k:0):68*k;

  // ── Room: wall, window, lamp glow, floor ──
  const wall=ctx.createLinearGradient(0,0,0,H); wall.addColorStop(0,'#1a2833'); wall.addColorStop(0.7,'#121c24'); wall.addColorStop(1,'#0e151b');
  ctx.fillStyle=wall; ctx.fillRect(0,0,W,H);
  if(!_bg.pat){ try{ const pc=document.createElement('canvas'); pc.width=pc.height=96; const px=pc.getContext('2d');
    for(let q=0;q<420;q++){ px.fillStyle=`rgba(255,255,255,${(pitRand(q)*0.035).toFixed(3)})`; px.fillRect(pitRand(q+1000)*96,pitRand(q+2000)*96,1,1); }
    for(let q=0;q<320;q++){ px.fillStyle=`rgba(0,0,0,${(pitRand(q+3000)*0.07).toFixed(3)})`; px.fillRect(pitRand(q+4000)*96,pitRand(q+5000)*96,1.5,1.5); }
    _bg.pat=ctx.createPattern(pc,'repeat'); }catch(e){ _bg.pat='none'; } }
  if(_bg.pat && _bg.pat!=='none'){ ctx.fillStyle=_bg.pat; ctx.fillRect(0,0,W,H); }
  const key=ctx.createRadialGradient(W*0.42,-H*0.2,10,W*0.42,-H*0.2,Math.max(W,H)*0.95); key.addColorStop(0,'rgba(255,226,180,0.08)'); key.addColorStop(0.45,'rgba(255,226,180,0.025)'); key.addColorStop(1,'rgba(255,226,180,0)');
  ctx.fillStyle=key; ctx.fillRect(0,0,W,H);
  const floorY=H-44*k;
  // window
  const chestW0=small?84*k:mid?92*k:128*k, chestX0=W-chestW0-(small?12*k:26*k);
  const ww=small?58*k:84*k, wh=small?48*k:70*k, wx=chestX0+chestW0/2-ww/2, wy=small?-100:16*k;
  if(!small) bgWindow(ctx,wx,wy,ww,wh,k,t,still);
  const lamp=ctx.createRadialGradient(W*0.45,0,10,W*0.45,0,W*0.7); lamp.addColorStop(0,'rgba(255,214,150,0.16)'); lamp.addColorStop(1,'rgba(255,214,150,0)'); ctx.fillStyle=lamp; ctx.fillRect(0,0,W,H);
  { // a soft cone of warm light falling on the shelves, with dust drifting in it
    const lx=small?W*0.5:W*0.4, tw0=W*0.05, bw=small?W*0.62:W*0.42, by=floorY;
    const cg=ctx.createLinearGradient(0,0,0,by); cg.addColorStop(0,'rgba(255,222,170,0.13)'); cg.addColorStop(0.7,'rgba(255,222,170,0.04)'); cg.addColorStop(1,'rgba(255,222,170,0)');
    ctx.fillStyle=cg; ctx.beginPath(); ctx.moveTo(lx-tw0,0); ctx.lineTo(lx+tw0,0); ctx.lineTo(lx+bw,by); ctx.lineTo(lx-bw,by); ctx.closePath(); ctx.fill();
    for(let q=0;q<16;q++){ const u=pitRand(q*7+1), v=(pitRand(q*7+2)+(still?0:t*0.018*(0.5+pitRand(q*7+3))))%1;
      const my=v*by, half=tw0+(bw-tw0)*(my/by), mx=lx+(u*2-1)*half*0.85+(still?0:Math.sin(t*0.6+q)*4*k);
      ctx.fillStyle=`rgba(255,236,200,${(0.1+0.25*pitRand(q*7+4))*Math.sin(v*Math.PI)})`; ctx.beginPath(); ctx.arc(mx,my,(0.7+pitRand(q*7+5)*1.1)*k,0,Math.PI*2); ctx.fill(); } }
  const fl=ctx.createLinearGradient(0,floorY,0,H); fl.addColorStop(0,'#5a3e2b'); fl.addColorStop(1,'#3b281c'); ctx.fillStyle=fl; ctx.fillRect(0,floorY,W,H-floorY);
  ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.fillRect(0,floorY,W,3*k);
  ctx.fillStyle='rgba(255,255,255,0.04)'; for(let x=-20;x<W;x+=70*k) ctx.fillRect(x+((floorY*0.3)%70),floorY+3*k,1.5*k,H-floorY);
  try{ bgRoomDetail(ctx,{W,H,k,small,floorY,t,still,wx,wy,ww,wh}); }catch(e){}
  { const vg=ctx.createRadialGradient(W*0.45,H*0.4,Math.min(W,H)*0.32,W*0.45,H*0.4,Math.max(W,H)*0.8); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,0.45)'); ctx.fillStyle=vg; ctx.fillRect(0,0,W,H); }

  // ── Shelves of jars ──
  const chestW=chestW0, chestX=chestX0;
  const areaR = small ? W-10*k : chestX-40*k;
  const jars=S.jars.slice(0, small?9:10);
  const n=jars.length;
  if(!n){
    // empty shelf with a prompt
    const sy=H*0.52; ctx.fillStyle='#7a5536'; bgRR(ctx,aL+20*k,sy,areaR-aL-30*k,9*k,2*k); ctx.fill();
    for(let i=0;i<3;i++){ const jx=aL+40*k+i*70*k; bgJar(ctx,jx,sy,40*k,52*k,0,false,BG_LIDS[i],'',t,0,k); }
    ctx.font=`700 ${14*k}px ${BG_FONT}`; ctx.fillStyle='#f1f5f9'; ctx.textAlign='left'; ctx.fillText('Your jars are empty',aL+24*k,H*0.2);
    ctx.font=`500 ${12*k}px ${BG_FONT}`; ctx.fillStyle='rgba(241,245,249,0.7)'; ctx.fillText(small?'Tap here to set spending goals.':'Tap here to set spending goals and fill them with coins.',aL+24*k,H*0.2+20*k);
  } else {
    const perRow = small ? Math.min(n,3) : Math.min(n, Math.max(3,Math.ceil(n/2)));
    const rows=Math.ceil(n/perRow);
    const top=small?14*k:26*k, bottomShelf=small ? floorY-chestW*0.56*1.85-40*k : floorY-30*k;
    const rowH=(bottomShelf-top)/rows; _bg.shelfBot=bottomShelf;
    const slotW=(areaR-aL-14*k)/perRow;
    const jw=Math.min((small?58:96)*k, slotW*(small?0.52:0.62)), jh=Math.min(rowH*(small?0.54:0.6), jw*1.2);
    for(let r=0;r<rows;r++){
      const sy=top+rowH*(r+1)-18*k;
      const sx0=aL+10*k, sw0=areaR-aL-12*k;
      { const ws=ctx.createLinearGradient(0,sy+12*k,0,sy+34*k); ws.addColorStop(0,'rgba(0,0,0,0.42)'); ws.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=ws; ctx.fillRect(sx0+6*k,sy+12*k,sw0-12*k,22*k); }
      if(r===0){ const sp=ctx.createRadialGradient((aL+areaR)/2,top+(bottomShelf-top)*0.45,10,(aL+areaR)/2,top+(bottomShelf-top)*0.45,(areaR-aL)*0.7); sp.addColorStop(0,'rgba(255,236,190,0.07)'); sp.addColorStop(1,'rgba(255,236,190,0)'); ctx.fillStyle=sp; ctx.fillRect(aL,0,areaR-aL,bottomShelf+20*k); }
      [0.035,0.965].forEach(f=>{ const bx=sx0+sw0*f; ctx.fillStyle='#24201d'; ctx.fillRect(bx-2*k,sy+12*k,4*k,11*k); ctx.beginPath(); ctx.moveTo(bx+2*k,sy+12*k); ctx.lineTo(bx+2*k,sy+15*k); ctx.lineTo(bx-1*k,sy+23*k); ctx.lineTo(bx-2*k,sy+23*k); ctx.fill(); ctx.fillStyle='rgba(255,255,255,0.14)'; ctx.fillRect(bx-2*k,sy+12*k,0.9*k,11*k); });
      { const tg=ctx.createLinearGradient(0,sy-3*k,0,sy+4*k); tg.addColorStop(0,'#5e3f27'); tg.addColorStop(1,'#b5845b'); ctx.fillStyle=tg;
        ctx.beginPath(); ctx.moveTo(sx0+4*k,sy-3*k); ctx.lineTo(sx0+sw0-4*k,sy-3*k); ctx.lineTo(sx0+sw0,sy+4*k); ctx.lineTo(sx0,sy+4*k); ctx.closePath(); ctx.fill();
        const fg=ctx.createLinearGradient(0,sy+4*k,0,sy+13*k); fg.addColorStop(0,'#8e623d'); fg.addColorStop(1,'#573821'); ctx.fillStyle=fg; bgRR(ctx,sx0,sy+4*k,sw0,9*k,1.5*k); ctx.fill();
        ctx.strokeStyle='rgba(40,22,10,0.22)'; ctx.lineWidth=0.7*k;
        for(let gq=0;gq<3;gq++){ const gy=sy+6.2*k+gq*2.3*k; ctx.beginPath(); ctx.moveTo(sx0+3*k,gy); for(let gx=sx0+3*k; gx<sx0+sw0-3*k; gx+=36*k){ const nx=Math.min(gx+36*k,sx0+sw0-3*k); ctx.quadraticCurveTo((gx+nx)/2,gy+(pitRand(gq*97+Math.round(gx))-0.5)*2.2*k,nx,gy); } ctx.stroke(); }
        ctx.fillStyle='rgba(255,214,160,0.4)'; ctx.fillRect(sx0+1*k,sy+4*k,sw0-2*k,1*k);
        ctx.fillStyle='rgba(0,0,0,0.35)'; ctx.fillRect(sx0+1*k,sy+12.2*k,sw0-2*k,0.8*k); }
      for(let c2=0;c2<perRow;c2++){
        const i=r*perRow+c2; if(i>=n) break;
        const j=jars[i]; const jx=aL+12*k+slotW*(c2+0.5)-jw/2;
        _bg.hits.push({kind:'jar', cat:j.cat, x:jx-6*k, y:sy-jh-6*k, w:jw+12*k, h:jh+34*k});
        (_bg.jarPos=_bg.jarPos||{})[j.cat]={x:jx+jw/2, top:sy-jh, shelf:sy, w:jw};
        if(_bg.hover===j.cat && !still){ const gl=ctx.createRadialGradient(jx+jw/2,sy-jh/2,4,jx+jw/2,sy-jh/2,jw*1.05); gl.addColorStop(0,'rgba(253,230,138,0.22)'); gl.addColorStop(1,'rgba(253,230,138,0)'); ctx.fillStyle=gl; ctx.fillRect(jx-jw*0.6,sy-jh*1.5,jw*2.2,jh*1.9); }
        const sel=_bg.sel&&_bg.sel.cat===j.cat&&_bg.sel.life>0 ? 1 : 0;
        if(_bg.fill[j.cat]===undefined) _bg.fill[j.cat]=j.frac;
        _bg.fill[j.cat]+= (j.frac-_bg.fill[j.cat])*(still?1:Math.min(1,dt*3));
        const burst=_bg.burst[j.cat]||0; if(burst>0) _bg.burst[j.cat]=Math.max(0,burst-dt);
        const wob = burst>0 ? Math.sin(t*30)*burst*1.6*k : sel&&!still ? Math.sin(t*22)*Math.min(1,_bg.sel.life)*1.2*k : 0;
        const js=bgJarState(j,S), isCard=_bg.card===j.cat, isKbd=_bg.focus&&_bg.kbd===i;
        _bg.lift=_bg.lift||{}; const lt=(_bg.hover===j.cat||isCard||isKbd)?1:0; _bg.lift[j.cat]=(_bg.lift[j.cat]||0)+(lt-(_bg.lift[j.cat]||0))*(still?1:Math.min(1,dt*10));
        const lift=_bg.lift[j.cat]*5*k;
        if(isCard){ const pulse=still?0.5:0.5+0.5*Math.sin(t*3); const gr=ctx.createRadialGradient(jx+jw/2,sy-jh*0.45,4,jx+jw/2,sy-jh*0.45,jw*1.1); gr.addColorStop(0,`rgba(74,222,128,${0.16+0.1*pulse})`); gr.addColorStop(1,'rgba(74,222,128,0)'); ctx.fillStyle=gr; ctx.fillRect(jx-jw*0.7,sy-jh*1.6,jw*2.4,jh*1.9);
          ctx.strokeStyle=`rgba(74,222,128,${0.55+0.3*pulse})`; ctx.lineWidth=2*k; ctx.beginPath(); ctx.ellipse(jx+jw/2,sy+1*k,jw*0.58,4*k,0,0,Math.PI*2); ctx.stroke(); }
        { const fl=Math.max(0,_bg.fill[j.cat]||0), gcx=jx+jw/2, gcy=sy-lift-jh*0.42;
          if(fl>0.03||j.over){ const gg=ctx.createRadialGradient(gcx,gcy,jw*0.1,gcx,gcy,jw*1.15); const col=j.over?'248,113,113':'255,196,90', a=j.over?0.2:0.08+0.34*fl;
            gg.addColorStop(0,`rgba(${col},${a})`); gg.addColorStop(1,`rgba(${col},0)`); ctx.fillStyle=gg; ctx.fillRect(gcx-jw*1.3,gcy-jw*1.3,jw*2.6,jw*2.6);
            const sg=ctx.createRadialGradient(gcx,sy+2*k,2,gcx,sy+2*k,jw*0.75); sg.addColorStop(0,`rgba(${col},${a*0.9})`); sg.addColorStop(1,`rgba(${col},0)`); ctx.fillStyle=sg; ctx.fillRect(gcx-jw*0.8,sy-2*k,jw*1.6,9*k); } }
        bgJar(ctx,jx+wob,sy-lift,jw,jh,_bg.fill[j.cat],j.over,BG_LIDS[j.idx%BG_LIDS.length],bgShort(j.cat),t,i,k,js.k,bgIconKey(j.cat));
        if(isKbd){ ctx.save(); ctx.setLineDash([5*k,4*k]); ctx.strokeStyle='#4ade80'; ctx.lineWidth=2*k; bgRR(ctx,jx-7*k,sy-lift-jh-8*k,jw+14*k,jh+(small?33:36)*k+lift,10*k); ctx.stroke(); ctx.restore(); }
        if(_bg.hover===j.cat && !_bg.touch && !isCard) _bg.tip={j,js,x:jx+jw/2,y:sy-lift-jh-10*k};
        if(burst>0.9 && !still && Math.random()<0.6){ _bg.parts.push({coin:1,x:jx+jw/2,y:sy-jh-4*k,vx:(Math.random()-0.5)*90*k,vy:-(120+Math.random()*80)*k,life:1,s:4*k}); }
        // amount under the shelf
        { const PC={good:'74,222,128',ok:'74,222,128',paid:'74,222,128',fast:'251,191,36',over:'248,113,113',due:'148,163,184'}[js.k];
          ctx.font=`700 ${(small||mid?9.5:10.5)*k}px ${BG_FONT}`; ctx.textAlign='center';
          const tw=ctx.measureText(js.short).width, ph=(small||mid?16:19)*k, pw=tw+(small||mid?22:25)*k, px=jx+jw/2-pw/2, py=sy+(small?17:18)*k;
          ctx.fillStyle='rgba(8,14,12,0.78)'; bgRR(ctx,px,py,pw,ph,ph/2); ctx.fill();
          ctx.strokeStyle=`rgba(${PC},0.45)`; ctx.lineWidth=1*k; bgRR(ctx,px+0.5*k,py+0.5*k,pw-1*k,ph-1*k,ph/2); ctx.stroke();
          ctx.fillStyle=`rgb(${PC})`; ctx.beginPath(); ctx.arc(px+(small?8.5:9.5)*k,py+ph/2,2.6*k,0,Math.PI*2); ctx.fill();
          ctx.fillStyle='#f1f5f9'; ctx.textBaseline='middle'; ctx.fillText(js.short,px+pw/2+(small?3.5:4)*k,py+ph/2+0.5*k); ctx.textBaseline='alphabetic'; }
      }
    }
  }

  // ── Room decor that comes with your level ──
  const cx=chestX, cy=floorY+6*k, cw=chestW, ch=cw*0.56;
  const D={W,H,k,small,floorY,aL,lvl,t,still,cx,cy,cw,ch,areaR,top:small?((_bg.shelfBot||H*0.55)+30*k):0};
  try{ bgDecorBack(ctx,D); }catch(e){}
  // ── Treasure chest + you ──
  const savedFrac = S.ti>0 ? Math.max(0,Math.min(1,S.sr/0.3)) : 0;
  if(!small || true){
    // chest body
    ctx.fillStyle='rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(cx+cw/2,cy+2*k,cw*0.6,6*k,0,0,Math.PI*2); ctx.fill();
    const body=ctx.createLinearGradient(0,cy-ch,0,cy); body.addColorStop(0,'#8a5a32'); body.addColorStop(1,'#5c3a20');
    const pileH=(4+ch*0.9*savedFrac);
    // open lid
    ctx.fillStyle='#6b4426'; ctx.beginPath(); ctx.moveTo(cx+2*k,cy-ch); ctx.lineTo(cx+cw-2*k,cy-ch); ctx.lineTo(cx+cw-8*k,cy-ch-ch*0.75); ctx.quadraticCurveTo(cx+cw/2,cy-ch-ch*0.95,cx+8*k,cy-ch-ch*0.75); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#4a2d17'; ctx.beginPath(); ctx.moveTo(cx+6*k,cy-ch-1); ctx.lineTo(cx+cw-6*k,cy-ch-1); ctx.lineTo(cx+cw-11*k,cy-ch-ch*0.62); ctx.quadraticCurveTo(cx+cw/2,cy-ch-ch*0.78,cx+11*k,cy-ch-ch*0.62); ctx.closePath(); ctx.fill();
    // gold pile (behind the front)
    if(S.net>0){
      const gp=ctx.createLinearGradient(0,cy-ch-pileH,0,cy-ch*0.6); gp.addColorStop(0,'#fde68a'); gp.addColorStop(1,'#eab308');
      ctx.fillStyle=gp; ctx.beginPath(); ctx.moveTo(cx+4*k,cy-ch+2*k); ctx.quadraticCurveTo(cx+cw*0.5,cy-ch-pileH*2,cx+cw-4*k,cy-ch+2*k); ctx.fill();
      for(let i=0;i<Math.round(4+savedFrac*10);i++){ { const u=pitRand(i+300); bgCoin(ctx,cx+cw*(0.14+0.72*u),cy-ch-1*k-pitRand(i+301)*pileH*0.95*Math.sin(Math.PI*(0.1+0.8*u)),(3.6+pitRand(i)*1.4)*k,i%2,i%3===0); } }
      if(!still) for(let i=0;i<3;i++){ const ph=(t*0.8+i/3)%1; if(ph<0.3){ const sx=cx+cw*(0.2+0.6*pitRand(i+Math.floor(t*0.8+i/3)*5)), sy2=cy-ch-pileH*0.6*pitRand(i+9); const a=Math.sin(ph/0.3*Math.PI); ctx.fillStyle=`rgba(255,255,240,${a})`; ctx.fillRect(sx-3*k,sy2-0.6*k,6*k,1.2*k); ctx.fillRect(sx-0.6*k,sy2-3*k,1.2*k,6*k); } }
    }
    ctx.fillStyle=body; bgRR(ctx,cx,cy-ch,cw,ch,5*k); ctx.fill();
    ctx.fillStyle='#d4a017'; ctx.fillRect(cx,cy-ch,cw,4*k); ctx.fillRect(cx+cw*0.18,cy-ch,4*k,ch); ctx.fillRect(cx+cw*0.82-4*k,cy-ch,4*k,ch);
    ctx.fillStyle='#fbbf24'; bgRR(ctx,cx+cw/2-7*k,cy-ch+6*k,14*k,14*k,3*k); ctx.fill(); ctx.fillStyle='#78350f'; ctx.fillRect(cx+cw/2-1.2*k,cy-ch+10*k,2.4*k,6*k);
    ctx.fillStyle='rgba(0,0,0,0.15)'; for(let y=cy-ch+8*k;y<cy;y+=9*k) ctx.fillRect(cx+4*k,y,cw-8*k,1);
    if(S.net<=0 && S.ti>0){ ctx.strokeStyle='rgba(203,213,225,0.35)'; ctx.lineWidth=0.8; ctx.beginPath(); ctx.moveTo(cx+cw-6*k,cy-ch-ch*0.7); ctx.lineTo(cx+cw-22*k,cy-ch+2*k); ctx.moveTo(cx+cw-10*k,cy-ch-ch*0.5); ctx.lineTo(cx+cw-26*k,cy-ch-ch*0.4); ctx.stroke(); }
    // label
    const lbl = S.ti<=0 ? 'Add income to fill the chest' : S.net>0 ? `Saved ${fmtW(S.net)} · ${Math.round(S.sr*100)}%` : `Spent ${fmtW(-S.net)} more than you earned`;
    ctx.font=`700 ${10.5*k}px ${BG_FONT}`; const tw=ctx.measureText(lbl).width+16*k;
    const lx=Math.max(4,Math.min(W-tw-4,cx+cw/2-tw/2)); let ly=cy-ch-ch*1.05-(S.net>0?pileH*0.6:0)-22*k; if(small && n) ly=Math.max(ly,(_bg.shelfBot||0)+30*k);
    ctx.fillStyle=S.net>0?'rgba(6,20,11,0.85)':'rgba(60,10,10,0.85)'; bgRR(ctx,lx,ly,tw,20*k,10*k); ctx.fill();
    ctx.fillStyle=S.net>0?'#fde68a':'#fca5a5'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(lbl,lx+8*k,ly+10.5*k); ctx.textBaseline='alphabetic';
    // you, next to the chest
    const home=small?cx-22*k:cx-26*k, ps=k*(small||mid?1.45:1.8);
    let px=home, face=1, walk=0, reach=false;
    if(_bg.walkTo){ const jp=(_bg.jarPos||{})[_bg.walkTo]; if(jp && !still && !bgReduce) _bg.trip={cat:_bg.walkTo, amt:_bg.walkAmt||0, x:(_bg.trip&&_bg.trip.x)||home, stage:'go', t:0}; _bg.walkTo=null; }
    const T=_bg.trip, jp=T&&(_bg.jarPos||{})[T.cat];
    if(T && jp){
      const target=Math.max(16*k,Math.min(W-16*k,jp.x-(jp.x>home?10*k:-10*k)));
      if(!T.v) T.v=Math.max(230*k, Math.abs(target-T.x)/0.95); const sp=T.v*dt;
      if(T.stage==='go'){ const d=target-T.x; face=d<0?-1:1; if(Math.abs(d)<=sp){ T.x=target; T.stage='grab'; T.t=0; } else { T.x+=Math.sign(d)*sp; walk=t*11; } }
      else if(T.stage==='grab'){ T.t+=dt; reach=true; face=jp.x>=T.x?1:-1;
        if(!T.spawned && T.t>0.18){ T.spawned=true; _bg.burst[T.cat]=0.7;
          for(let i=0;i<9;i++) _bg.parts.push({coin:1,x:jp.x+(Math.random()-0.5)*jp.w*0.4,y:jp.top+4*k,vx:(Math.random()-0.5)*110*k,vy:-(150+Math.random()*90)*k,life:1.05,s:3.6*k});
          if(T.amt>0) _bg.floats.push({txt:'-'+fmtC(T.amt), life:1.8, max:1.8, kind:'spend', x:jp.x, y:jp.top-10*k}); }
        if(T.t>0.85) T.stage='back'; }
      else { const d=home-T.x; face=d<0?-1:1; if(Math.abs(d)<=sp){ _bg.trip=null; } else { T.x+=Math.sign(d)*sp; walk=t*11; } }
      px=T.x;
    } else if(T){ _bg.trip=null; }
    if(_bg.cheer){ _bg.cheer=Math.max(0,_bg.cheer-dt*0.5); }
    bgPerson(ctx,px,floorY+4*k,ps,happy,bad,t,still,(!!_bg.confetti&&_bg.confetti>0)||_bg.cheer>0,walk,face,reach);
    _bg.hits.push({kind:'me', x:px-12*ps, y:floorY+4*k-34*ps, w:24*ps, h:36*ps, ax:px, ay:floorY+4*k-32*ps});
    _bg.meX=px;
    _bg.hits.push({kind:'chest', x:cx, y:cy-ch*1.9, w:cw, h:ch*1.9, ax:cx+cw/2, ay:cy-ch*1.6});
    try{ bgDecorFront(ctx,D); }catch(e){}
  }

  // ── Particles, floats, banner ──
  if(_bg.burst.__chest>0 && !still){ _bg.burst.__chest-=dt; if(Math.random()<0.5) _bg.parts.push({coin:1,x:cx+cw*0.5+(Math.random()-0.5)*cw*0.4,y:-6,vx:0,vy:60*k,life:1.4,s:4*k,toChest:1}); }
  if(_bg.confetti>0){ _bg.confetti-=dt; if(!still) for(let i=0;i<3;i++) _bg.parts.push({conf:1,x:Math.random()*W,y:-8,vx:(Math.random()-0.5)*80*k,vy:(40+Math.random()*80)*k,life:3.5,c:['#4ade80','#fbbf24','#60a5fa','#f472b6','#fff'][Math.floor(Math.random()*5)],s:(5+Math.random()*4)*k,spin:Math.random()*6}); }
  _bg.parts=_bg.parts.filter(p=>{ p.life-=dt; if(p.life<=0||p.y>H) return false;
    if(p.conf){ p.vy+=480*k*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.spin+t*6); ctx.fillStyle=p.c; ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); ctx.restore(); return true; }
    p.vy+=520*k*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.toChest && p.y>cy-ch) return false; ctx.globalAlpha=Math.min(1,p.life*2); bgCoin(ctx,p.x,p.y,p.s,0); ctx.globalAlpha=1; return true; });
  _bg.floats=_bg.floats.filter(f=>{ f.life-=dt; if(f.life<=0) return false; const u=1-f.life/f.max; ctx.globalAlpha=Math.min(1,f.life/0.5); ctx.font=`800 ${17*k}px ${BG_FONT}`; ctx.textAlign='center'; ctx.lineWidth=4*k; ctx.strokeStyle='rgba(6,20,11,0.65)';
    const fx=f.x!=null?f.x:f.kind==='ns'?cx+cw/2:W*0.38, fy=Math.max(20*k,(f.y!=null?f.y:f.kind==='ns'?cy-ch*2.2:H*0.42)-u*34*k); ctx.strokeText(f.txt,fx,fy); ctx.fillStyle=f.kind==='spend'?'#fde68a':'#4ade80'; ctx.fillText(f.txt,fx,fy); ctx.globalAlpha=1; return true; });
  // tap ripples
  _bg.ripples=(_bg.ripples||[]).filter(r=>{ r.life-=dt; if(r.life<=0) return false; const u=1-r.life/0.45; ctx.strokeStyle=`rgba(253,230,138,${0.7*(1-u)})`; ctx.lineWidth=2*k; ctx.beginPath(); ctx.arc(r.x,r.y,6*k+u*22*k,0,Math.PI*2); ctx.stroke(); return true; });
  if(_bg.banner){ const B=_bg.banner; B.life-=dt; if(B.life<=0) _bg.banner=null; else {
    ctx.globalAlpha=Math.max(0,Math.min(1,B.life/0.4,(3-B.life)/0.25));
    ctx.font=`800 ${15*k}px ${BG_FONT}`; const tw2=ctx.measureText(B.txt).width+34*k;
    ctx.save(); ctx.shadowColor='rgba(0,0,0,0.4)'; ctx.shadowBlur=12*k; ctx.fillStyle='#4ade80'; bgRR(ctx,W/2-tw2/2,H*0.36,tw2,36*k,18*k); ctx.fill(); ctx.restore();
    ctx.fillStyle='#06140b'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(B.txt,W/2,H*0.36+18.5*k); ctx.textBaseline='alphabetic'; ctx.globalAlpha=1; } }
  if(_bg.tip){ const T=_bg.tip, a=bgShort(T.j.cat)+': '+fmtW(T.j.spent)+' spent of '+fmtW(T.j.goal), b2=T.js.fixed?'Click to see details':'Click to log or see details';
    ctx.font=`700 ${11.5*k}px ${BG_FONT}`; const w1=ctx.measureText(a).width; ctx.font=`500 ${10.5*k}px ${BG_FONT}`; const w2=ctx.measureText(b2).width;
    const tw=Math.max(w1,w2)+20*k, th=40*k, tx=Math.max(6*k,Math.min(W-tw-6*k,T.x-tw/2)), ty=Math.max(6*k,T.y-th);
    ctx.save(); ctx.shadowColor='rgba(0,0,0,0.45)'; ctx.shadowBlur=10*k; ctx.fillStyle='rgba(15,23,42,0.94)'; bgRR(ctx,tx,ty,tw,th,9*k); ctx.fill(); ctx.restore();
    ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.font=`700 ${11.5*k}px ${BG_FONT}`; ctx.fillStyle='#f8fafc'; ctx.fillText(a,tx+10*k,ty+13*k);
    ctx.font=`500 ${10.5*k}px ${BG_FONT}`; ctx.fillStyle='#94a3b8'; ctx.fillText(b2,tx+10*k,ty+28*k); ctx.textBaseline='alphabetic'; }
  _bg.tip=null;
  if(_bg.sel){ _bg.sel.life-=dt; if(_bg.sel.life<=0) _bg.sel=null; }
  if(_bg.bub){ _bg.bub.life-=still?0:dt; if(_bg.bub.follow && _bg.meX!=null) _bg.bub.ax=_bg.meX; if(_bg.bub.life<=0) _bg.bub=null; else bgBubble(ctx,_bg.bub,W,H,k); }
  if(!_bg.saidHi && S.jars.length && !still){ _bg.saidHi=true; let seen=false; try{ seen=sessionStorage.getItem('qs_bg_hi')==='1'; sessionStorage.setItem('qs_bg_hi','1'); }catch(e){}
    if(!seen) setTimeout(()=>{ const me=(_bg.hits||[]).find(h=>h.kind==='me'); const tip=bgTips(_bg.S)[0]; if(me && tip) _bg.bub={txt:tip, ax:me.ax, ay:me.ay, life:6, max:6, follow:true}; }, 1500); }
}

// ── The room: things you unlock, the window, speech, taps ──
const BG_DECOR=[[2,'a potted plant'],[3,'a wall clock'],[4,'a rug'],[5,'a cat'],[6,'a picture on the wall'],[7,'a floor lamp'],[8,'a golden chest'],[9,'a chandelier']];
function bgPhase(){ const n=new Date(), h=n.getHours()+n.getMinutes()/60; return h<5.5||h>=20.5?'night':h<8?'dawn':h<17.5?'day':'dusk'; }
function bgWinter(){ const m=new Date().getMonth(); return m===11||m<=1; }
function bgWindow(ctx,wx,wy,ww,wh,k,t,still){
  const ph=bgPhase(), sk={night:['#0f1d3a','#29466b'],dawn:['#3d4b80','#f3ad7f'],day:['#4b8fd6','#b4dbf7'],dusk:['#2f2a5e','#e37d5b']}[ph];
  ctx.fillStyle='#5b4330'; bgRR(ctx,wx-5*k,wy-5*k,ww+10*k,wh+10*k,4*k); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(wx,wy,ww,wh); ctx.clip();
  const g=ctx.createLinearGradient(0,wy,0,wy+wh); g.addColorStop(0,sk[0]); g.addColorStop(1,sk[1]); ctx.fillStyle=g; ctx.fillRect(wx,wy,ww,wh);
  if(ph==='night'){
    ctx.fillStyle='#fef3c7'; ctx.beginPath(); ctx.arc(wx+ww*0.7,wy+wh*0.3,7*k,0,Math.PI*2); ctx.fill();
    ctx.fillStyle=sk[0]; ctx.beginPath(); ctx.arc(wx+ww*0.7+3*k,wy+wh*0.3-2*k,6*k,0,Math.PI*2); ctx.fill();
    for(let i=0;i<8;i++){ ctx.fillStyle=`rgba(255,255,255,${0.35+0.45*Math.sin(t*2+i)})`; ctx.fillRect(wx+pitRand(i+60)*ww,wy+pitRand(i+61)*wh*0.6,1.3*k,1.3*k); }
  } else if(ph==='day'){
    const sx=wx+ww*0.74, sy=wy+wh*0.28, gl=ctx.createRadialGradient(sx,sy,2,sx,sy,22*k); gl.addColorStop(0,'rgba(255,244,190,0.9)'); gl.addColorStop(1,'rgba(255,244,190,0)');
    ctx.fillStyle=gl; ctx.fillRect(wx,wy,ww,wh); ctx.fillStyle='#fde68a'; ctx.beginPath(); ctx.arc(sx,sy,7*k,0,Math.PI*2); ctx.fill();
    for(let i=0;i<2;i++){ const cxp=wx-20*k+(((still?0:t)*(3+i*2)*k+pitRand(i+70)*ww)%(ww+40*k)), cyp=wy+wh*(0.22+i*0.2);
      ctx.fillStyle='rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(cxp,cyp,10*k,4*k,0,0,Math.PI*2); ctx.ellipse(cxp+7*k,cyp-2*k,7*k,4*k,0,0,Math.PI*2); ctx.fill(); }
  } else {
    const sx=wx+ww*(ph==='dawn'?0.3:0.72), sy=wy+wh*0.82; ctx.fillStyle='#fcd34d'; ctx.beginPath(); ctx.arc(sx,sy,9*k,0,Math.PI*2); ctx.fill();
  }
  // a skyline on the horizon, with lit windows after dark
  for(let i=0;i<8;i++){ const bw=ww/8, bh=(0.14+pitRand(i+90)*0.26)*wh, bx=wx+i*bw;
    ctx.fillStyle=ph==='day'?'#3e5670':'rgba(12,18,32,0.92)'; ctx.fillRect(bx,wy+wh-bh,bw-1*k,bh);
    if(ph!=='day') for(let q=0;q<3;q++){ if(pitRand(i*5+q)>0.45){ ctx.fillStyle='rgba(253,230,138,0.85)'; ctx.fillRect(bx+2*k+q*3*k,wy+wh-bh+3*k+((q*7)%Math.max(4,bh-8*k)),1.4*k,1.4*k); } } }
  if(bgWinter()) for(let i=0;i<16;i++){ const u=still?0:t; const x=wx+((pitRand(i+120)*ww+u*5*k*(0.5+pitRand(i)))%ww), y=wy+((pitRand(i+130)*wh+u*13*k*(0.6+pitRand(i+5)))%wh);
    ctx.fillStyle='rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(x,y,1.1*k,0,Math.PI*2); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle='#5b4330'; ctx.fillRect(wx+ww/2-1.5*k,wy,3*k,wh); ctx.fillRect(wx,wy+wh/2-1.5*k,ww,3*k);
  ctx.fillStyle='#6b4f38'; ctx.fillRect(wx-9*k,wy+wh+4*k,ww+18*k,4*k);
  if(bgWinter()){ ctx.fillStyle='rgba(248,250,252,0.9)'; bgRR(ctx,wx-7*k,wy+wh+1.5*k,ww+14*k,3*k,1.5*k); ctx.fill(); }
}
function bgRoomDetail(ctx,o){
  const {W,H,k,small,floorY,t,still,wx,wy,ww,wh}=o;
  // wood panelling with a chair rail
  const pTop=floorY-(small?54:62)*k;
  const wp=ctx.createLinearGradient(0,pTop,0,floorY); wp.addColorStop(0,'#24332c'); wp.addColorStop(1,'#1a251f'); ctx.fillStyle=wp; ctx.fillRect(0,pTop,W,floorY-pTop);
  const pw=(small?64:92)*k; for(let x0=6*k;x0<W;x0+=pw){ ctx.strokeStyle='rgba(0,0,0,0.28)'; ctx.lineWidth=1.2*k; bgRR(ctx,x0,pTop+9*k,pw-12*k,floorY-pTop-20*k,3*k); ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,0.05)'; ctx.beginPath(); ctx.moveTo(x0+1*k,pTop+10*k); ctx.lineTo(x0+pw-13*k,pTop+10*k); ctx.stroke(); }
  ctx.fillStyle='#3d2c1f'; ctx.fillRect(0,pTop-3*k,W,5*k); ctx.fillStyle='rgba(255,255,255,0.08)'; ctx.fillRect(0,pTop-3*k,W,1.2*k);
  // baseboard
  ctx.fillStyle='#2d2118'; ctx.fillRect(0,floorY-8*k,W,8*k); ctx.fillStyle='rgba(255,255,255,0.06)'; ctx.fillRect(0,floorY-8*k,W,1.2*k);
  // floorboards: long planks with staggered joints and a soft sheen
  const rows=4, rh=(H-floorY)/rows;
  for(let r=0;r<rows;r++){ const y=floorY+r*rh; ctx.fillStyle='rgba(0,0,0,0.22)'; ctx.fillRect(0,y,W,1*k);
    const off=(r%2)*90*k; for(let x0=-off;x0<W;x0+=180*k){ ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.fillRect(x0,y,1.2*k,rh); } }
  const sheen=ctx.createLinearGradient(0,floorY,0,H); sheen.addColorStop(0,'rgba(255,220,170,0.06)'); sheen.addColorStop(1,'rgba(0,0,0,0.15)'); ctx.fillStyle=sheen; ctx.fillRect(0,floorY,W,H-floorY);
  // daylight falling from the window onto the floor
  const ph=bgPhase();
  if(!small && (ph==='day'||ph==='dawn'||ph==='dusk')){
    const a=ph==='day'?0.07:0.05, col=ph==='day'?'255,244,214':'255,190,140';
    ctx.fillStyle=`rgba(${col},${a})`; ctx.beginPath(); ctx.moveTo(wx,wy+wh); ctx.lineTo(wx+ww,wy+wh); ctx.lineTo(wx+ww-60*k,floorY+30*k); ctx.lineTo(wx-130*k,floorY+30*k); ctx.closePath(); ctx.fill();
    if(!still) for(let i=0;i<12;i++){ const u=(t*0.03+pitRand(i+400))%1, mx=wx-90*k*u+ww*pitRand(i+410), my=wy+wh+(floorY-wy-wh)*u; ctx.fillStyle=`rgba(${col},${0.35*Math.sin(u*Math.PI)})`; ctx.beginPath(); ctx.arc(mx,my,1*k,0,Math.PI*2); ctx.fill(); }
  }
}
function bgCup(ctx,x,y,s,tier){ // a small trophy cup standing at x,y
  const c={gold:['#fde68a','#d4a017'],silver:['#f1f5f9','#94a3b8'],bronze:['#fdba74','#b45309']}[tier]||['#fde68a','#d4a017'];
  const g=ctx.createLinearGradient(x-6*s,0,x+6*s,0); g.addColorStop(0,c[0]); g.addColorStop(1,c[1]);
  ctx.fillStyle='#3b2a1a'; ctx.fillRect(x-5*s,y-3*s,10*s,3*s);
  ctx.fillStyle=g; ctx.fillRect(x-1.2*s,y-7*s,2.4*s,4*s);
  ctx.beginPath(); ctx.moveTo(x-6*s,y-15*s); ctx.lineTo(x+6*s,y-15*s); ctx.quadraticCurveTo(x+6*s,y-7*s,x,y-7*s); ctx.quadraticCurveTo(x-6*s,y-7*s,x-6*s,y-15*s); ctx.fill();
  ctx.strokeStyle=c[1]; ctx.lineWidth=1.2*s; ctx.beginPath(); ctx.arc(x-6.5*s,y-12*s,2.2*s,Math.PI*0.5,Math.PI*1.5); ctx.arc(x+6.5*s,y-12*s,2.2*s,Math.PI*1.5,Math.PI*0.5); ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,0.45)'; ctx.fillRect(x-4*s,y-14*s,1.2*s,5*s);
}
function bgClock(ctx,x,y,r,k){
  ctx.fillStyle='#3b2a1a'; ctx.beginPath(); ctx.arc(x,y,r+2.5*k,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#f5ecd7'; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#3b2a1a'; for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; ctx.fillRect(x+Math.sin(a)*r*0.8-0.7*k,y-Math.cos(a)*r*0.8-0.7*k,1.4*k,1.4*k); }
  const n=new Date(), hA=((n.getHours()%12)+n.getMinutes()/60)/12*Math.PI*2, mA=(n.getMinutes()+n.getSeconds()/60)/60*Math.PI*2;
  ctx.strokeStyle='#1f2937'; ctx.lineCap='round'; ctx.lineWidth=2*k; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.sin(hA)*r*0.5,y-Math.cos(hA)*r*0.5); ctx.stroke();
  ctx.lineWidth=1.3*k; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.sin(mA)*r*0.75,y-Math.cos(mA)*r*0.75); ctx.stroke();
  ctx.fillStyle='#b45309'; ctx.beginPath(); ctx.arc(x,y,1.6*k,0,Math.PI*2); ctx.fill();
}
function bgPicture(ctx,x,y,w,h,k){ // a little framed landscape: lake, pines, hills
  ctx.fillStyle='#8a6a3f'; ctx.fillRect(x-3*k,y-3*k,w+6*k,h+6*k); ctx.fillStyle='#c9a46a'; ctx.fillRect(x-1.5*k,y-1.5*k,w+3*k,h+3*k);
  const g=ctx.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'#fcd9a8'); g.addColorStop(1,'#f59e8b'); ctx.fillStyle=g; ctx.fillRect(x,y,w,h);
  ctx.fillStyle='#6d5a8e'; ctx.beginPath(); ctx.moveTo(x,y+h*0.62); ctx.lineTo(x+w*0.3,y+h*0.3); ctx.lineTo(x+w*0.55,y+h*0.55); ctx.lineTo(x+w*0.78,y+h*0.34); ctx.lineTo(x+w,y+h*0.6); ctx.lineTo(x+w,y+h); ctx.lineTo(x,y+h); ctx.fill();
  ctx.fillStyle='#5b8fb9'; ctx.fillRect(x,y+h*0.72,w,h*0.28);
  ctx.fillStyle='#14532d'; for(let i=0;i<4;i++){ const px=x+w*(0.08+i*0.11), pb=y+h*0.76; ctx.beginPath(); ctx.moveTo(px,pb-h*0.3); ctx.lineTo(px+3*k,pb); ctx.lineTo(px-3*k,pb); ctx.fill(); }
}
function bgPlant(ctx,x,base,k,t,still){
  ctx.fillStyle='#b45309'; ctx.beginPath(); ctx.moveTo(x-11*k,base-22*k); ctx.lineTo(x+11*k,base-22*k); ctx.lineTo(x+8*k,base); ctx.lineTo(x-8*k,base); ctx.fill();
  ctx.fillStyle='#92400e'; ctx.fillRect(x-12*k,base-25*k,24*k,4*k);
  const sw=still?0:Math.sin(t*1.3)*0.06;
  for(let i=0;i<7;i++){ const a=-Math.PI/2+(i-3)*0.38+sw, L=(22+pitRand(i+200)*14)*k; ctx.save(); ctx.translate(x,base-24*k); ctx.rotate(a+Math.PI/2);
    ctx.fillStyle=i%2?'#22c55e':'#16a34a'; ctx.beginPath(); ctx.ellipse(0,-L/2,4.2*k,L/2,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,0.18)'; ctx.lineWidth=0.8*k; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-L); ctx.stroke(); ctx.restore(); }
}
function bgCat(ctx,x,y,k,t,still){ // a ginger cat asleep on the rug
  const br=still?1:1+Math.sin(t*1.6)*0.03;
  ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(x,y+5*k,17*k,3.5*k,0,0,Math.PI*2); ctx.fill();
  const tw=still?0:Math.sin(t*1.1)*0.35;
  ctx.strokeStyle='#ea8a1e'; ctx.lineWidth=4*k; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x+12*k,y+2*k); ctx.quadraticCurveTo(x+22*k,y-2*k+tw*6*k,x+18*k,y-10*k+tw*4*k); ctx.stroke();
  ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.ellipse(x,y,15*k,8*k*br,0,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='rgba(146,64,14,0.55)'; ctx.lineWidth=1.4*k; for(let i=-1;i<=1;i++){ ctx.beginPath(); ctx.moveTo(x+i*6*k,y-7*k*br); ctx.quadraticCurveTo(x+i*6*k+2*k,y-2*k,x+i*6*k,y+3*k); ctx.stroke(); }
  const hx=x-13*k, hy=y-1*k; ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.arc(hx,hy,6.5*k,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(hx-5.5*k,hy-3*k); ctx.lineTo(hx-4*k,hy-10*k); ctx.lineTo(hx-0.5*k,hy-5*k); ctx.moveTo(hx+0.5*k,hy-5.5*k); ctx.lineTo(hx+3.5*k,hy-10*k); ctx.lineTo(hx+5.5*k,hy-3*k); ctx.fill();
  ctx.strokeStyle='#3b2a1a'; ctx.lineWidth=1*k; ctx.beginPath(); ctx.arc(hx-2.4*k,hy,1.4*k,0.15*Math.PI,0.85*Math.PI); ctx.moveTo(hx+3.8*k,hy); ctx.arc(hx+2.4*k,hy,1.4*k,0.15*Math.PI,0.85*Math.PI); ctx.stroke();
  ctx.fillStyle='#fda4af'; ctx.beginPath(); ctx.arc(hx,hy+2.4*k,0.9*k,0,Math.PI*2); ctx.fill();
  if(!still){ const z=(t*0.6)%1; ctx.globalAlpha=1-z; ctx.fillStyle='#e2e8f0'; ctx.font=`700 ${(7+z*4)*k}px ${BG_FONT}`; ctx.textAlign='center'; ctx.fillText('z',hx-4*k-z*6*k,hy-12*k-z*16*k); ctx.globalAlpha=1; }
}
function bgDecorBack(ctx,D){
  const {k,small,floorY,aL,lvl,t,still,cx,cw,top,W,areaR}=D, colX=aL/2;
  // wall: clock, picture, trophy shelf
  if(lvl>=3) small ? bgClock(ctx,30*k,top+18*k,15*k,k) : bgClock(ctx,colX,40*k,18*k,k);
  if(lvl>=6) small ? bgPicture(ctx,64*k,top+2*k,52*k,38*k,k) : bgPicture(ctx,colX-21*k,80*k,42*k,32*k,k);
  const tr=((_bg.game||{}).trophies||[]).slice(-3);
  if(tr.length){
    const sx=small?62*k:6*k, sw=small?(Math.min(cx-80*k,150*k)-62*k):aL-12*k, sy=small?top+78*k:150*k;
    if(sw>20*k){ ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.fillRect(sx,sy+4*k,sw,3*k); ctx.fillStyle='#7a5536'; bgRR(ctx,sx,sy,sw,5*k,1.5*k); ctx.fill();
      tr.forEach((x,i)=>bgCup(ctx,sx+sw*(i+1)/(tr.length+1),sy,0.85*k,x.tier)); }
  }
  // chandelier (wide screens)
  if(lvl>=9 && !small){ const x=(aL+areaR)/2; ctx.strokeStyle='#a16207'; ctx.lineWidth=1.5*k; ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,14*k); ctx.stroke();
    ctx.fillStyle='#d4a017'; bgRR(ctx,x-26*k,14*k,52*k,5*k,2.5*k); ctx.fill();
    for(let i=0;i<5;i++){ const lx=x-22*k+i*11*k, f=still?1:0.85+0.15*Math.sin(t*9+i); const gl=ctx.createRadialGradient(lx,10*k,1,lx,10*k,14*k); gl.addColorStop(0,`rgba(255,220,150,${0.5*f})`); gl.addColorStop(1,'rgba(255,220,150,0)'); ctx.fillStyle=gl; ctx.fillRect(lx-14*k,0,28*k,26*k);
      ctx.fillStyle='#fef3c7'; ctx.fillRect(lx-1.5*k,8*k,3*k,6*k); ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.ellipse(lx,6.5*k,1.6*k,2.6*k*f,0,0,Math.PI*2); ctx.fill(); } }
  // rug under you and the chest
  if(lvl>=4){ const rx=cx-(small?60*k:70*k), rw=cw+(small?68*k:80*k), ry=floorY+7*k, rh=small?24*k:26*k;
    ctx.fillStyle='#7f1d1d'; bgRR(ctx,rx,ry,rw,rh,8*k); ctx.fill(); ctx.strokeStyle='#fbbf24'; ctx.lineWidth=1.4*k; bgRR(ctx,rx+4*k,ry+3.5*k,rw-8*k,rh-7*k,6*k); ctx.stroke();
    ctx.fillStyle='rgba(251,191,36,0.55)'; for(let i=0;i<6;i++){ const dx=rx+rw*(0.12+i*0.152), dy=ry+rh/2; ctx.beginPath(); ctx.moveTo(dx,dy-4*k); ctx.lineTo(dx+4*k,dy); ctx.lineTo(dx,dy+4*k); ctx.lineTo(dx-4*k,dy); ctx.fill(); }
    ctx.strokeStyle='#e5d3b3'; ctx.lineWidth=1*k; for(let i=0;i<10;i++){ ctx.beginPath(); ctx.moveTo(rx-3*k,ry+3*k+i*(rh-6*k)/9); ctx.lineTo(rx,ry+3*k+i*(rh-6*k)/9); ctx.moveTo(rx+rw,ry+3*k+i*(rh-6*k)/9); ctx.lineTo(rx+rw+3*k,ry+3*k+i*(rh-6*k)/9); ctx.stroke(); } }
  // floor lamp (wide screens)
  if(lvl>=7 && !small){ const x=W-11*k, b=floorY+10*k, tp=floorY-150*k; const gl=ctx.createRadialGradient(x,tp+8*k,4,x,tp+40*k,120*k); gl.addColorStop(0,'rgba(255,214,150,0.22)'); gl.addColorStop(1,'rgba(255,214,150,0)'); ctx.fillStyle=gl; ctx.fillRect(x-130*k,tp-10*k,140*k,200*k);
    ctx.fillStyle='#3b2a1a'; ctx.fillRect(x-1.5*k,tp+10*k,3*k,b-tp-10*k); ctx.beginPath(); ctx.ellipse(x,b,9*k,2.5*k,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#fde7c2'; ctx.beginPath(); ctx.moveTo(x-6*k,tp); ctx.lineTo(x+6*k,tp); ctx.lineTo(x+10*k,tp+14*k); ctx.lineTo(x-10*k,tp+14*k); ctx.fill(); }
}
function bgDecorFront(ctx,D){
  const {k,small,floorY,aL,lvl,t,still,cx,cy,cw,ch}=D;
  if(lvl>=2) bgPlant(ctx,small?20*k:aL/2,floorY+16*k,k,t,still);
  if(lvl>=5){ const x=cx-(small?48*k:56*k), y=floorY+18*k; bgCat(ctx,x,y,small?0.95*k:k,t,still); _bg.hits.push({kind:'cat', x:x-22*k, y:y-14*k, w:44*k, h:24*k, ax:x-12*k, ay:y-12*k}); }
  if(lvl>=8){ // golden trim and a glint on the chest
    ctx.fillStyle='#fde047'; ctx.fillRect(cx,cy-ch,cw,2*k); ctx.fillRect(cx+cw*0.18,cy-ch,2*k,ch); ctx.fillRect(cx+cw*0.82-4*k,cy-ch,2*k,ch);
    if(!still){ const ph=(t*0.5)%1; if(ph<0.25){ const a=Math.sin(ph/0.25*Math.PI), gx=cx+cw*(0.1+0.8*((Math.floor(t*0.5)*0.37)%1)), gy=cy-ch+ch*0.4; ctx.strokeStyle=`rgba(255,255,240,${a})`; ctx.lineWidth=1.3*k; ctx.beginPath(); ctx.moveTo(gx-5*k,gy); ctx.lineTo(gx+5*k,gy); ctx.moveTo(gx,gy-5*k); ctx.lineTo(gx,gy+5*k); ctx.stroke(); } }
  }
}
function bgDaysLeft(){ const n=new Date(); return Math.max(1,new Date(n.getFullYear(),n.getMonth()+1,0).getDate()-n.getDate()+1); }
function bgWrap(ctx,txt,maxW){ const words=String(txt).split(' '), lines=[]; let cur=''; words.forEach(w=>{ const tst=cur?cur+' '+w:w; if(ctx.measureText(tst).width>maxW && cur){ lines.push(cur); cur=w; } else cur=tst; }); if(cur) lines.push(cur); return lines; }
function bgBubble(ctx,B,W,H,k){
  const fs=12*k; ctx.font=`600 ${fs}px ${BG_FONT}`;
  const maxW=Math.min(240*k,W-36), lines=bgWrap(ctx,B.txt,maxW), lh=fs*1.32, pad=9*k;
  const bw=Math.max(...lines.map(l=>ctx.measureText(l).width))+pad*2, bh=lines.length*lh+pad*1.6;
  let bx=Math.max(8,Math.min(W-bw-8,B.ax-bw/2)), by=B.ay-bh-12*k, below=false;
  if(B.under!=null && B.under+14*k+bh<H-4){ by=B.under+10*k; below=true; } else if(by<6){ by=B.ay+14*k; below=true; }
  const a=Math.min(1,B.life/0.35,(B.max-B.life)/0.2+0.2); ctx.globalAlpha=Math.max(0,Math.min(1,a));
  ctx.save(); ctx.shadowColor='rgba(0,0,0,0.45)'; ctx.shadowBlur=14*k; ctx.fillStyle='rgba(12,20,17,0.94)'; bgRR(ctx,bx,by,bw,bh,10*k); ctx.fill(); ctx.restore();
  ctx.strokeStyle='rgba(74,222,128,0.35)'; ctx.lineWidth=1*k; bgRR(ctx,bx+0.5*k,by+0.5*k,bw-1*k,bh-1*k,10*k); ctx.stroke();
  ctx.fillStyle='rgba(12,20,17,0.94)'; ctx.beginPath(); const tx=Math.max(bx+12*k,Math.min(bx+bw-12*k,B.ax));
  if(below){ ctx.moveTo(tx-6*k,by+1); ctx.lineTo(tx,by-8*k); ctx.lineTo(tx+6*k,by+1); } else { ctx.moveTo(tx-6*k,by+bh-1); ctx.lineTo(tx,by+bh+8*k); ctx.lineTo(tx+6*k,by+bh-1); } ctx.fill();
  ctx.fillStyle='#f1f5f9'; ctx.textAlign='left'; ctx.textBaseline='top'; lines.forEach((l,i)=>ctx.fillText(l,bx+pad,by+pad*0.8+i*lh)); ctx.textBaseline='alphabetic'; ctx.globalAlpha=1;
}
function bgTips(S){
  const tips=[], left=bgDaysLeft();
  const over=S.jars.filter(j=>j.over).sort((a,b)=>(b.spent-b.goal)-(a.spent-a.goal));
  if(over.length) tips.push(`The ${bgShort(over[0].cat)} jar cracked. It is ${fmtW(over[0].spent-over[0].goal)} over this month.`);
  const ev=S.jars.filter(j=>!BM_FIXED.test(j.cat) && !j.over).sort((a,b)=>a.frac-b.frac);
  if(ev.length && ev[0].frac<0.35) tips.push(`${bgShort(ev[0].cat)} has ${fmtW(Math.max(0,ev[0].left))} left for ${left} day${left===1?'':'s'}. That is about ${fmtC(Math.max(0,ev[0].left)/left)} a day.`);
  const due=(state.bills||[]).filter(b=>!bmBillPaid(b)); if(due.length) tips.push(`${due[0].name} (${fmtW(due[0].amt)}) is still to pay this month.`);
  const st=typeof currentStreak==='function'?currentStreak():0, today=bmToday();
  const logged=(state.expenses||[]).some(e=>e.d===today) || (state.noSpendDays||[]).includes(today);
  if(st>=2 && !logged) tips.push(`Log something today to keep your ${st}-day streak going.`);
  if(S.ti>0 && S.net>0) tips.push(`The chest has ${fmtW(S.net)} in it so far. That is ${Math.round(S.sr*100)}% of your income.`);
  if(!over.length && S.jars.length) tips.push('Every jar is still in one piece. Nice work.');
  const nx=BG_DECOR.find(d=>d[0]>bgLevel((_bg.game||{}).xp||0)); if(nx) tips.push(`Level ${nx[0]} brings ${nx[1]} into the room.`);
  if(!S.jars.length) tips.push('Set a few spending goals and I will fill the jars with coins.');
  return tips;
}
function bgClick(e){
  const S=_bg.S; if(!S) return;
  if(!S.jars.length){ if(typeof showQuickSetup==='function') showQuickSetup(); return; }
  const r=e.currentTarget.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top;
  const hit=(_bg.hits||[]).slice().reverse().find(h=>x>=h.x && x<=h.x+h.w && y>=h.y && y<=h.y+h.h);
  if(!bgReduce) (_bg.ripples=_bg.ripples||[]).push({x,y,life:0.45});
  if(!hit) return;
  const left=bgDaysLeft(); let txt='', ax=hit.ax, ay=hit.ay;
  if(hit.kind==='jar'){ const j=S.jars.find(q=>q.cat===hit.cat); if(j){ _bg.burst[j.cat]=0.6; bgCardOpen(j.idx,'jar'); return; } }
  if(hit.kind==='jar'){ const j=S.jars.find(q=>q.cat===hit.cat); if(!j) return;
    const last=(state.expenses||[]).filter(q=>q.cat===j.cat).slice(-1)[0];
    txt=`${j.cat}: ${fmtW(j.spent)} of ${fmtW(j.goal)}. `+(j.over?`${fmtW(j.spent-j.goal)} over.`:`${fmtC(j.left)} left${BM_FIXED.test(j.cat)?'.':`, about ${fmtC(j.left/left)} a day.`}`)+(last?` Last: ${last.name}, ${fmtW(last.actual)}.`:'');
    ax=hit.x+hit.w/2; ay=hit.y+4; _bg.sel={cat:j.cat, life:1.2}; if(hit.y<_bg.H*0.4) _bg.under=hit.y+hit.h; }
  else if(hit.kind==='chest' && S.ti>0){ bgChestOpen(); return; }
  else if(hit.kind==='chest') txt = S.ti<=0 ? 'Add your income and whatever you do not spend lands in here.' : S.net>0 ? `Saved ${fmtW(S.net)} so far this month, ${Math.round(S.sr*100)}% of your income.` : `This month you have spent ${fmtW(-S.net)} more than you earned.`;
  else if(hit.kind==='cat') txt='Purr. The cat moved in when you reached level 5.';
  else { const tips=bgTips(S); _bg.tipI=((_bg.tipI??-1)+1)%Math.max(1,tips.length); txt=tips[_bg.tipI]||'Keep logging. Every coin counts.'; }
  _bg.bub={txt, ax, ay, life:5, max:5, under:_bg.under!=null?_bg.under:null, follow:hit.kind==='me'}; _bg.under=null;
  try{ QA.log('bg_tap',{kind:hit.kind}); }catch(_){}
  if(bgReduce) bgDraw(0);
}

function bgShade(hex,f){ const m=/^#?([0-9a-f]{6})$/i.exec(hex||''); if(!m) return hex; const n=parseInt(m[1],16); let r=n>>16&255,g=n>>8&255,b=n&255;
  const T=f<0?0:255, p=Math.abs(f); r=Math.round(r+(T-r)*p); g=Math.round(g+(T-g)*p); b=Math.round(b+(T-b)*p); return `rgb(${r},${g},${b})`; }
function bgJar(ctx,x,shelfY,w,h,frac,over,lid,label,t,i,k,st,ic){
  const y0=shelfY-h, nh=h*0.11, neck=w*0.74, bodyY=y0+nh, bodyH=h-nh, r=w*0.2, cx=x+w/2;
  // soft contact shadow on the shelf
  { const g=ctx.createRadialGradient(cx,shelfY,0,cx,shelfY,w*0.62); g.addColorStop(0,'rgba(0,0,0,0.55)'); g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.save(); ctx.translate(cx,shelfY); ctx.scale(1,0.16); ctx.translate(-cx,-shelfY); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,shelfY,w*0.62,0,Math.PI*2); ctx.fill(); ctx.restore(); }
  if(over){ const g=ctx.createRadialGradient(cx,shelfY-bodyH/2,2,cx,shelfY-bodyH/2,w); g.addColorStop(0,`rgba(248,113,113,${0.22+0.1*Math.sin(t*4+i)})`); g.addColorStop(1,'rgba(248,113,113,0)'); ctx.fillStyle=g; ctx.fillRect(x-w*0.5,shelfY-bodyH*1.5,w*2,bodyH*1.8); }
  // inside of the jar: back wall of the glass, then coins
  ctx.save(); bgRR(ctx,x,bodyY,w,bodyH,r); ctx.clip();
  { const bk=ctx.createLinearGradient(0,bodyY,0,shelfY); bk.addColorStop(0,'rgba(160,205,235,0.05)'); bk.addColorStop(1,'rgba(160,205,235,0.13)'); ctx.fillStyle=bk; ctx.fillRect(x,bodyY,w,bodyH);
    ctx.strokeStyle='rgba(220,240,255,0.14)'; ctx.lineWidth=1*k; ctx.beginPath(); ctx.ellipse(cx,bodyY+2.5*k,w*0.4,2.4*k,0,Math.PI,Math.PI*2); ctx.stroke(); }
  const fillH=Math.max(0,frac)*(bodyH-6*k);
  if(fillH>0){
    const cr=Math.max(3.2*k,w*0.11), rowStep=cr*0.62; let row=0;
    for(let yy=shelfY-3*k-cr*0.3; yy>shelfY-3*k-fillH; yy-=rowStep){
      const off=(row%2)*cr*0.9;
      for(let xx=x+cr*0.8-off; xx<x+w; xx+=cr*1.8){ const rr=pitRand(row*13+Math.round(xx)); bgCoin(ctx,xx+(rr-0.5)*2*k,yy,cr,row%2,pitRand(row*29+Math.round(xx*3))>0.7); }
      row++;
    }
    { const sy0=shelfY-3*k-fillH; ctx.save(); ctx.globalCompositeOperation='lighter';
      const ig=ctx.createRadialGradient(cx,sy0+fillH*0.35,2,cx,sy0+fillH*0.35,Math.max(w,fillH)*0.85); ig.addColorStop(0,`rgba(255,196,80,${0.16+0.34*Math.min(1,frac)})`); ig.addColorStop(1,'rgba(255,200,90,0)');
      ctx.fillStyle=ig; ctx.fillRect(x,bodyY,w,bodyH); ctx.restore(); }
    const sy=shelfY-3*k-fillH; const gl=ctx.createLinearGradient(0,sy-cr,0,sy+cr*1.5); gl.addColorStop(0,'rgba(255,236,170,0)'); gl.addColorStop(0.5,'rgba(255,236,170,0.28)'); gl.addColorStop(1,'rgba(255,236,170,0)'); ctx.fillStyle=gl; ctx.fillRect(x,sy-cr,w,cr*2.5);
  }
  // glass depth: darker edges, warm bounce from the shelf at the base
  { const edge=ctx.createLinearGradient(x,0,x+w,0); edge.addColorStop(0,'rgba(6,14,20,0.42)'); edge.addColorStop(0.16,'rgba(6,14,20,0)'); edge.addColorStop(0.84,'rgba(6,14,20,0)'); edge.addColorStop(1,'rgba(6,14,20,0.48)');
    ctx.fillStyle=edge; ctx.fillRect(x,bodyY,w,bodyH);
    const bn=ctx.createLinearGradient(0,shelfY-10*k,0,shelfY); bn.addColorStop(0,'rgba(200,140,80,0)'); bn.addColorStop(1,'rgba(200,140,80,0.18)'); ctx.fillStyle=bn; ctx.fillRect(x,shelfY-10*k,w,10*k);
    ctx.fillStyle='rgba(210,235,255,0.14)'; ctx.beginPath(); ctx.ellipse(cx,shelfY-1.8*k,w*0.42,2.6*k,0,0,Math.PI*2); ctx.fill(); }
  if(frac>0.02 && !_bg.still){ const tt=performance.now()/1000; for(let g=0;g<2;g++){ const ph=(tt*0.45+g*0.5+i*0.17)%1; if(ph<0.18){ const a=Math.sin(ph/0.18*Math.PI), gx=x+w*(0.25+0.5*pitRand(i*7+g+Math.floor(tt*0.45+g*0.5)*3)), gy=shelfY-3*k-Math.max(0,frac)*(bodyH-6*k)*(0.55+0.4*pitRand(i+g*11));
    ctx.strokeStyle=`rgba(255,255,235,${a})`; ctx.lineWidth=1.1*k; ctx.beginPath(); ctx.moveTo(gx-3.5*k,gy); ctx.lineTo(gx+3.5*k,gy); ctx.moveTo(gx,gy-3.5*k); ctx.lineTo(gx,gy+3.5*k); ctx.stroke(); } } }
  ctx.restore();
  // glass outline, brighter at the top, plus curved highlights
  { const og=ctx.createLinearGradient(0,bodyY,0,shelfY); og.addColorStop(0,over?'rgba(252,165,165,0.85)':'rgba(230,245,255,0.6)'); og.addColorStop(1,over?'rgba(252,165,165,0.5)':'rgba(230,245,255,0.28)');
    ctx.strokeStyle=og; ctx.lineWidth=1.5*k; bgRR(ctx,x,bodyY,w,bodyH,r); ctx.stroke();
    ctx.strokeStyle='rgba(230,245,255,0.12)'; ctx.lineWidth=1*k; bgRR(ctx,x+2.2*k,bodyY+2.2*k,w-4.4*k,bodyH-4.4*k,Math.max(1,r-2.2*k)); ctx.stroke();
    const hl=ctx.createLinearGradient(x+w*0.07,0,x+w*0.25,0); hl.addColorStop(0,'rgba(255,255,255,0)'); hl.addColorStop(0.45,'rgba(255,255,255,0.38)'); hl.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=hl; bgRR(ctx,x+w*0.07,bodyY+bodyH*0.1,w*0.18,bodyH*0.74,w*0.09); ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.16)'; bgRR(ctx,x+w*0.83,bodyY+bodyH*0.16,w*0.035,bodyH*0.48,w*0.02); ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(x+w*0.17,bodyY+bodyH*0.12,w*0.05,1.4*k,-0.3,0,Math.PI*2); ctx.fill(); }
  // measuring marks: quarter, half, three quarters full
  ctx.strokeStyle='rgba(226,240,255,0.32)'; ctx.lineWidth=1*k;
  [0.25,0.5,0.75].forEach(f=>{ const my=shelfY-3*k-f*(bodyH-6*k), ml=f===0.5?w*0.2:w*0.12; ctx.beginPath(); ctx.moveTo(x+w-3*k-ml,my); ctx.lineTo(x+w-3*k,my); ctx.stroke(); });
  // neck glass and a metal screw cap in the jar's colour
  ctx.fillStyle='rgba(200,230,255,0.1)'; ctx.fillRect(x+(w-neck)/2,y0+nh*0.55,neck,nh*0.9);
  { const lx=x+(w-neck)/2-2.5*k, lw=neck+5*k, ly=y0-3*k, lh=nh+4*k;
    const lg=ctx.createLinearGradient(lx,0,lx+lw,0); lg.addColorStop(0,bgShade(lid,-0.45)); lg.addColorStop(0.22,bgShade(lid,0.3)); lg.addColorStop(0.5,lid); lg.addColorStop(0.85,bgShade(lid,-0.25)); lg.addColorStop(1,bgShade(lid,-0.5));
    ctx.fillStyle=lg; bgRR(ctx,lx,ly,lw,lh,3*k); ctx.fill();
    ctx.fillStyle='rgba(0,0,0,0.14)'; for(let q=lx+3*k;q<lx+lw-2*k;q+=2.6*k) ctx.fillRect(q,ly+2*k,0.7*k,lh-3.5*k);
    ctx.fillStyle='rgba(255,255,255,0.42)'; ctx.fillRect(lx+2*k,ly+0.8*k,lw-4*k,1.1*k);
    ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.fillRect(lx+0.5*k,ly+lh-1.4*k,lw-1*k,1.4*k); }
  // cracks
  if(over){ ctx.strokeStyle='rgba(255,255,255,0.85)'; ctx.lineWidth=1.1*k; ctx.lineJoin='round'; ctx.beginPath();
    ctx.moveTo(x+w*0.62,bodyY+bodyH*0.12); ctx.lineTo(x+w*0.5,bodyY+bodyH*0.3); ctx.lineTo(x+w*0.64,bodyY+bodyH*0.42); ctx.lineTo(x+w*0.52,bodyY+bodyH*0.6);
    ctx.moveTo(x+w*0.5,bodyY+bodyH*0.3); ctx.lineTo(x+w*0.36,bodyY+bodyH*0.36); ctx.stroke(); }
  // apothecary label: icon over the name, paper that wraps round the glass
  if(label){
    let fsz=Math.min(10.5*k,w*0.18); ctx.font=`700 ${fsz}px ${BG_FONT}`; const maxW=w*(w<64*k?1.16:1.04);
    if(ic && w<64*k){ ctx.font=`700 ${Math.min(10.5*k,w*0.18)}px ${BG_FONT}`; if(ctx.measureText(label).width>maxW-22*k) ic=null; ctx.font=`700 ${fsz}px ${BG_FONT}`; }
    const pad=ic?(w<64*k?22:25)*k:12*k;
    while(fsz>7*k && ctx.measureText(label).width>maxW-pad){ fsz-=0.4; ctx.font=`700 ${fsz}px ${BG_FONT}`; }
    let txt=label; while(txt.length>2 && ctx.measureText(txt).width>maxW-pad) txt=txt.slice(0,-1); if(txt!==label) txt=txt.replace(/\s+$/,'')+'…';
    const isz=ic?(w<64*k?3.6:4.4)*k:0, lw=Math.min(maxW,ctx.measureText(txt).width+(ic?isz*2+15*k:12*k)), lh=(w<64*k?14:16.5)*k, lx=cx-lw/2, ly=bodyY+bodyH*0.13;
    ctx.fillStyle='rgba(0,0,0,0.22)'; bgRR(ctx,lx+0.6*k,ly+1.2*k,lw,lh,2.5*k); ctx.fill();
    const pg=ctx.createLinearGradient(lx,0,lx+lw,0); pg.addColorStop(0,'#cdbb93'); pg.addColorStop(0.2,'#f4e9d0'); pg.addColorStop(0.8,'#f4e9d0'); pg.addColorStop(1,'#c9b68c');
    ctx.fillStyle=pg; bgRR(ctx,lx,ly,lw,lh,2.5*k); ctx.fill();
    ctx.strokeStyle='rgba(110,80,40,0.38)'; ctx.lineWidth=0.7*k; bgRR(ctx,lx+2*k,ly+2*k,lw-4*k,lh-4*k,1.5*k); ctx.stroke();
    if(ic) bgIcon(ctx,ic,lx+5*k+isz,ly+lh/2,isz,bgShade(lid,-0.5));
    ctx.fillStyle='#3b2a1a'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(txt,ic?lx+(isz*2+5*k)+(lw-isz*2-5*k)/2:cx,ly+lh/2+0.5); ctx.textBaseline='alphabetic';
  }
  // status badge on the shoulder
  if(st==='paid'||st==='fast'||st==='over'){
    const br=Math.max(6*k,w*0.11), bx=x+w-br*0.55, by=bodyY+br*0.35;
    ctx.fillStyle='rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(bx,by+1.2*k,br,0,Math.PI*2); ctx.fill();
    const bg2=ctx.createLinearGradient(0,by-br,0,by+br); const bc=st==='paid'?['#4ade80','#16a34a']:st==='fast'?['#fcd34d','#d97706']:['#f87171','#dc2626']; bg2.addColorStop(0,bc[0]); bg2.addColorStop(1,bc[1]);
    ctx.fillStyle=bg2; ctx.beginPath(); ctx.arc(bx,by,br,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,0.9)'; ctx.lineWidth=1.3*k; ctx.beginPath(); ctx.arc(bx,by,br,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle='#fff'; ctx.lineWidth=Math.max(1.6*k,br*0.24); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.beginPath();
    if(st==='paid'){ ctx.moveTo(bx-br*0.42,by+br*0.02); ctx.lineTo(bx-br*0.1,by+br*0.34); ctx.lineTo(bx+br*0.45,by-br*0.3); }
    else { ctx.moveTo(bx,by-br*0.45); ctx.lineTo(bx,by+br*0.12); }
    ctx.stroke(); if(st!=='paid'){ ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(bx,by+br*0.44,br*0.13,0,Math.PI*2); ctx.fill(); } ctx.lineCap='butt';
  }
}

function bgPerson(ctx,x,y,s,happy,bad,t,still,cheer,walk,face,reach){
  ctx.save(); ctx.translate(x,y); ctx.scale(s*(face||1),s); ctx.lineCap='round'; ctx.lineJoin='round';
  const hop = walk ? Math.abs(Math.sin(walk))*1.6 : cheer&&!still ? Math.abs(Math.sin(t*6))*4 : (happy&&!still?Math.abs(Math.sin(t*2.2))*1.2:0);
  ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0,0,8,2,0,0,Math.PI*2); ctx.fill();
  ctx.translate(0,-hop);
  const sw = walk ? Math.sin(walk)*3.4 : 0;
  ctx.strokeStyle='#334155'; ctx.lineWidth=3.2; ctx.beginPath(); ctx.moveTo(-3.4+sw,-2); ctx.lineTo(-1.2,-10); ctx.moveTo(3.4-sw,-2); ctx.lineTo(1.2,-10); ctx.stroke();
  ctx.fillStyle='#111827'; bgRR(ctx,-6.6+sw,-3,5.6,3,1.4); ctx.fill(); bgRR(ctx,1-sw,-3,5.6,3,1.4); ctx.fill();
  ctx.fillStyle='#22c55e'; bgRR(ctx,-6,-21,12,12.5,4.5); ctx.fill(); ctx.fillStyle='#4ade80'; ctx.fillRect(-6,-21,5,12.5);
  ctx.fillStyle='#f5c9a0'; ctx.beginPath(); ctx.arc(0,-26,5.2,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#1f2937'; ctx.beginPath(); ctx.arc(1.9,-26.4,0.75,0,Math.PI*2); ctx.arc(-1.4,-26.4,0.75,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#9a4f2c'; ctx.lineWidth=0.8; ctx.beginPath(); if(bad){ ctx.moveTo(-1.3,-23.4); ctx.quadraticCurveTo(0.3,-24.6,1.9,-23.4); } else ctx.arc(0.3,-24.6,1.7,0.25,Math.PI-0.25); ctx.stroke();
  ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.arc(0,-27.6,5.9,Math.PI,0); ctx.fill(); ctx.fillStyle='#f59e0b'; bgRR(ctx,-1,-28.4,8.5,2.2,1.1); ctx.fill();
  if(reach){ ctx.strokeStyle='#22c55e'; ctx.lineWidth=2.8; ctx.beginPath(); ctx.moveTo(4,-19); ctx.lineTo(8,-33); ctx.moveTo(-4,-18); ctx.lineTo(-7,-11); ctx.stroke(); ctx.fillStyle='#f5c9a0'; ctx.beginPath(); ctx.arc(8.3,-34,1.6,0,Math.PI*2); ctx.fill(); }
  else if(walk){ const a=Math.sin(walk)*3; ctx.strokeStyle='#22c55e'; ctx.lineWidth=2.8; ctx.beginPath(); ctx.moveTo(4,-18); ctx.lineTo(5+a,-11); ctx.moveTo(-4,-18); ctx.lineTo(-5-a,-11); ctx.stroke(); }
  else if(cheer){ const w=still?0:Math.sin(t*6)*2; ctx.strokeStyle='#22c55e'; ctx.lineWidth=2.8; ctx.beginPath(); ctx.moveTo(-4,-19); ctx.lineTo(-9,-30+w); ctx.moveTo(4,-19); ctx.lineTo(9,-30-w); ctx.stroke(); }
  else { // holding a coin out toward the chest
    ctx.strokeStyle='#22c55e'; ctx.lineWidth=2.8; ctx.beginPath(); ctx.moveTo(4,-18); ctx.lineTo(10,-14); ctx.stroke();
    if(!bad){ const f=still?1:Math.abs(Math.cos(t*3)); ctx.save(); ctx.translate(12,-15); ctx.scale(f,1); bgCoin(ctx,0,0,3.2,0); ctx.restore(); }
    ctx.strokeStyle='#22c55e'; ctx.beginPath(); ctx.moveTo(-4,-18); ctx.lineTo(-7,-11); ctx.stroke();
  }
  if(bad && !still){ const d=(t*1.4)%1; ctx.fillStyle=`rgba(147,197,253,${1-d})`; ctx.beginPath(); ctx.ellipse(-6.4,-27+d*7,0.9,1.3,0,0,Math.PI*2); ctx.fill(); }
  ctx.restore();
}

function renderMonthly(){
  try{ bmAutoBills(); }catch(e){ console.warn('auto bills',e); }
  // Ensure budgets exist (handles old data)
  if(!state.budgets || !state.budgets.length){
    state.budgets=[
      {cat:'Rent/Mortgage',goal:0},{cat:'Food & Groceries',goal:0},
      {cat:'Utilities',goal:0},{cat:'Transportation',goal:0},
      {cat:'Entertainment',goal:0},{cat:'Shopping',goal:0},
      {cat:'Insurance',goal:0},{cat:'Debt Payment',goal:0},{cat:'Other',goal:0},
    ];
  }

  // Populate category dropdown from budgets
  const catSel=document.getElementById('exp-cat');
  if(catSel){
    const prev = catSel.value;
    catSel.innerHTML=state.budgets.map(b=>`<option value="${escHtml(b.cat)}">${escHtml(b.cat)}</option>`).join('');
    if(prev && [...catSel.options].some(o=>o.value===prev)) catSel.value=prev;
    else { const day=[...catSel.options].find(o=>/food|grocer/i.test(o.value)); if(day) catSel.value=day.value; } // most first entries are everyday spending, not rent
    handleExpCatChange();
  }

  // Credit card toggle row - only show if user has credit card debts
  const cards       = state.debts.map((d,i)=>({d,i})).filter(({d})=>d.type==='credit_card');
  const ccToggleRow = document.getElementById('exp-cc-toggle-row');
  const ccSel       = document.getElementById('exp-cc');
  if(ccToggleRow && ccSel){
    if(cards.length){
      ccToggleRow.style.display='block';
      ccSel.innerHTML = `<option value="">Select a card…</option>` +
        cards.map(({d,i})=>`<option value="${i}">${escHtml(d.name)} (${fmt(d.balance)})</option>`).join('');
    } else {
      ccToggleRow.style.display='none';
    }
  }

  // ── Totals (used by status bar + summary) ──
  const ti=state.income.reduce((s,x)=>s+x.actual,0);
  const te=state.expenses.reduce((s,x)=>s+x.actual,0);
  const tg=state.budgets.reduce((s,b)=>s+b.goal,0);
  const net=ti-te;
  const sr=ti>0?((net/ti)*100).toFixed(0):0;
  const leftToSpend = tg - te; // vs budget goals

  // ── This-month status bar ──
  const statusEl=document.getElementById('bm-status');
  const fresh=!(ti>0) && !(tg>0);
  // A brand-new budget shows one question, not a page of zeros
  ['bm-setup-btn','bm-streak'].forEach(id=>{ const el=document.getElementById(id); if(el) el.style.display=fresh?'none':''; });
  { const pg=document.getElementById('page-monthly'); if(pg) pg.classList.toggle('bm-fresh', fresh && !state.expenses.length && !(currentUser&&currentUser.isDemo)); }
  if(statusEl && fresh){
    statusEl.innerHTML=bmStartHtml();
  } else if(statusEl){
    statusEl.classList.add('bmh-wrap');
    statusEl.innerHTML=bmHeroHtml(ti,te,tg,net,sr);
  }
  if(statusEl && fresh) statusEl.classList.remove('bmh-wrap');

  try{ bmPaceRender(ti,te,tg,fresh); }catch(e){ console.warn('pace',e); }
  try{ qlChipsRender(); if(!document.getElementById('ql-in')?.value) qlPreview(); bmGoalToolsRender(); }catch(e){ console.warn('quick log',e); }
  try{ bmTodayRender(); bmWeekRender(); bmWrapMaybe(); }catch(e){ console.warn('retention',e); }
  try{ bmBillsRender(); }catch(e){ console.warn('bills',e); }
  try{ subsRender(); }catch(e){ console.warn('subs',e); }
  try{ snRender(); }catch(e){ console.warn('safety',e); }
  try{ const dl=document.getElementById('exp-names'); if(dl){ const names=[...new Set([...(state.expenses||[]).map(x=>x.name), ...(state.bills||[]).map(x=>x.name)].filter(Boolean))].slice(-40); dl.innerHTML=names.map(n=>`<option value="${escHtml(n)}"></option>`).join(''); } }catch(e){}
  if(window._bmFlash){ const c=window._bmFlash; window._bmFlash=null; setTimeout(()=>{ const el=[...document.querySelectorAll('#expense-cats .bm-cat')].find(x=>x.getAttribute('data-cat')===c); if(el){ el.classList.remove('bm-hit'); void el.offsetWidth; el.classList.add('bm-hit'); } },30); }

  // ── Income list (inside setup) ──
  const incList=document.getElementById('income-list');
  if(incList){
    incList.innerHTML=state.income.length
      ? state.income.map((r,i)=>`<div class="bm-inc-item">
          <span class="bm-inc-name">${escHtml(r.name)}</span>
          <span class="bm-inc-right">
            <button type="button" class="bm-inc-rec ${r.rec===false?'':'on'}" onclick="toggleIncRec(${i})" aria-pressed="${r.rec!==false}" title="Carry this into next month">${r.rec===false?'This month only':'Every month'}</button>
            <span class="bm-inc-amt">${fmt(r.actual)}</span>
            <button class="bm-txn-btn del" onclick="removeIncome(${i})" aria-label="Remove ${escHtml(r.name)}">✕</button>
          </span>
        </div>`).join('')
      : '<div class="bm-cat-empty">No income added yet.</div>';
  }

  // ── Budget goals grid (inside setup) ──
  const goalsEl=document.getElementById('budget-goals-grid');
  if(goalsEl){
    goalsEl.innerHTML=state.budgets.map((b,i)=>`
      <div class="bm-goal-cell">
        <div class="bm-goal-label" title="${escHtml(b.cat)}">${escHtml(b.cat)}</div>
        <div class="bm-goal-inputrow">
          <span class="pre">$</span>
          <input id="bg-${i}" class="bm-goal-input" type="number" value="${b.goal||''}" placeholder="0">
          <span class="post">/mo</span>
        </div>
      </div>`).join('');
  }
  // Reflect whether goals are set in the setup subtitle
  const setupSub=document.getElementById('bm-setup-sub');
  if(setupSub){
    const goalsSet=state.budgets.filter(b=>b.goal>0).length;
    setupSub.textContent = goalsSet
      ? `${state.income.length} income source${state.income.length===1?'':'s'} · ${goalsSet} goal${goalsSet===1?'':'s'} set`
      : 'Set these once a month, then forget them.';
  }

  // ── Spending vs Goals - collapsible category cards ──
  const expEl=document.getElementById('expense-cats');
  const budgetsWithSpend=state.budgets.map(b=>{
    const items=state.expenses.filter(e=>e.cat===b.cat);
    const spent=items.reduce((s,x)=>s+x.actual,0);
    return {...b, items, spent};
  }).filter(b=>b.goal>0||b.spent>0);

  if(!budgetsWithSpend.length){
    expEl.innerHTML='<div class="empty-state">Log an expense above, or open the setup panel to set your spending goals.</div>';
  } else {
    const openCats = window._bmOpenCats || {};
    const bmRow=b=>{
      const ratio = b.goal>0 ? b.spent/b.goal : 0;
      const pv = b.goal>0 ? Math.min(100,ratio*100) : (b.spent>0?100:0);
      const fillCls = b.goal<=0 ? 'nogoal' : (ratio<0.75?'good':ratio<=1?'warn':'over');
      const remaining = b.goal - b.spent;
      const over = b.goal>0 && remaining<0;
      const statusTxt = b.goal>0
        ? (over ? `${fmtW(Math.abs(remaining))} over` : `${fmtW(remaining)} left`)
        : 'no goal';
      const isOpen = openCats[b.cat];
      return `<div class="bm-cat ${over?'over':''} ${isOpen?'open':''}" data-cat="${escHtml(b.cat)}">
        <div class="bm-cat-summary" onclick="toggleBudgetCat(this)">
          <span class="bm-cat-chevron">▶</span>
          <div class="bm-cat-main">
            <div class="bm-cat-toprow">
              <span class="bm-cat-name">${escHtml(b.cat)}<span class="bm-cat-count">${b.items.length} item${b.items.length===1?'':'s'}</span></span>
              <span class="bm-cat-amounts"><span class="spent">${fmtW(b.spent)}</span>${b.goal>0?` / ${fmtW(b.goal)}`:''}</span>
            </div>
            <div class="bm-cat-bar"><div class="bm-cat-fill ${fillCls}" style="width:${pv}%"></div>${b.goal>0 && !BM_FIXED.test(b.cat)?`<i class="bm-cat-tick" style="left:${Math.min(100,bmDayFrac()*100).toFixed(1)}%" title="Where an even pace would put you today"></i>`:''}</div>
          </div>
          <span class="bm-cat-status ${over?'over':'left'}">${b.goal>0?statusTxt:''}</span>
        </div>
        <div class="bm-cat-detail">
          <div class="bm-cat-detail-inner">
            ${b.items.length ? b.items.map(r=>{
              const gi  = state.expenses.indexOf(r);
              const ccs = state.debts.map((d,di)=>({d,di})).filter(({d})=>d.type==='credit_card'||!d.type);
              const ccBtn = !r.linkedCard
                ? `<button class="bm-txn-btn" onclick="showExpenseCC(${gi})" title="Charge to a credit card" aria-label="Charge to a credit card"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></button>`
                : `<span class="bm-txn-btn" title="Charged to ${escHtml(r.linkedCard)}" style="color:var(--accent);cursor:default"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></span>`;
              return `<div class="bm-txn">
                <span class="bm-txn-name">${escHtml(r.name)}${r.billId?'<span class="bm-rec-tag" title="A monthly bill">Monthly</span>':''}${r.d?`<span class="bm-txn-date">${bmDayLabel(r.d)}</span>`:''}</span>
                <span class="bm-txn-right">
                  <span class="bm-txn-amt">${fmt(r.actual)}</span>
                  ${ccBtn}
                  <button class="bm-txn-btn del" onclick="removeExpense(${gi})" aria-label="Remove ${escHtml(r.name)}">✕</button>
                </span>
              </div>
              <div id="exp-cc-row-${gi}" style="display:none;padding:0.4rem 0 0.2rem">
                <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap">
                  <select id="exp-cc-sel-${gi}" class="bm-select" style="flex:1;min-width:150px;font-size:0.8rem;padding:0.4rem 0.6rem">
                    <option value="">Select card…</option>
                    ${ccs.length
                      ? ccs.map(({d,di})=>`<option value="${di}">${escHtml(d.name)} (${fmt(d.balance)})</option>`).join('')
                      : `<option disabled>No debts yet, add one on the Debt page</option>`}
                  </select>
                  <button class="btn" style="font-size:0.78rem;padding:0.35rem 0.7rem" onclick="linkExpenseToCC(${gi})">Charge it</button>
                  <button class="bm-cc-toggle" onclick="document.getElementById('exp-cc-row-${gi}').style.display='none'">Cancel</button>
                </div>
              </div>`;
            }).join('') : '<div class="bm-cat-empty">No expenses logged in this category yet.</div>'}
          </div>
        </div>
      </div>`;
    };
    const act=budgetsWithSpend.filter(b=>b.spent>0||openCats[b.cat]), idle=budgetsWithSpend.filter(b=>!(b.spent>0||openCats[b.cat]));
    expEl.innerHTML=(act.length?act.map(bmRow).join(''):'')
      +(idle.length?(act.length?`<details class="bm-idle"${window._bmIdleOpen?' open':''} ontoggle="window._bmIdleOpen=this.open"><summary>${idle.length} more jar${idle.length===1?'':'s'} with nothing spent yet</summary>${idle.map(bmRow).join('')}</details>`:idle.map(bmRow).join('')):'');
  }

  try{ renderBudgetGame(); }catch(e){ console.warn('budget game', e); }
  renderYearly(); // Year at a Glance lives on this page, render it here only
}

// Budget page collapse toggles
window._bmOpenCats = window._bmOpenCats || {};
// ── Budget helpers: dates, undo, monthly bills, spending pace ──
function nowName0(key){ try{ return MONTH_NAMES[monthIndexFromKey(key)]; }catch(e){ return ''; } }
function bmToday(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function bmDayLabel(iso){ const t=bmToday(); if(iso===t) return 'Today'; const y=new Date(); y.setDate(y.getDate()-1);
  const ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0'); if(iso===ys) return 'Yesterday';
  const d=new Date(iso+'T12:00:00'); return isNaN(d)?'':d.toLocaleDateString('en-CA',{month:'short',day:'numeric'}); }
function bmDropTx(d,type,amt){ const tx=d.transactions||[]; const k=tx.findIndex(t=>t.type===type && Math.abs((+t.amount||0)-amt)<0.005); if(k>=0) tx.splice(k,1); }
let _bmUndo=null;
function bmSnap(){ return JSON.parse(JSON.stringify({expenses:state.expenses||[], income:state.income||[], yearly:state.yearly||[], debts:state.debts||[], bills:state.bills||[]})); }
function bmUndoOffer(msg,snap){ _bmUndo=snap; if(typeof showToast==='function') showToast(`${msg} <button type="button" onclick="bmUndo()" style="margin-left:0.5rem;background:none;border:1px solid currentColor;color:inherit;border-radius:8px;padding:0.25rem 0.7rem;font:inherit;font-weight:700;cursor:pointer;min-height:32px">Undo</button>`); }
function bmUndo(){ if(!_bmUndo) return; Object.assign(state,_bmUndo); _bmUndo=null; save(); renderMonthly(); try{ renderYearly(); renderDebt(); renderDashboard(); }catch(e){} try{ QA.log('bm_undo',{}); }catch(e){} showToast('<strong>Restored.</strong> Everything is back.'); }
function toggleIncRec(i){ const r=state.income[i]; if(!r) return; r.rec = r.rec===false; save(); renderMonthly(); showToast(r.rec?`<strong>${escHtml(r.name)}</strong> will carry into next month.`:`<strong>${escHtml(r.name)}</strong> is for this month only.`); }
// Monthly bills: a list that resets every month. Nothing counts as spent until it is marked paid.
function bmAddBill(cat,name,amt){
  if(!state.bills) state.bills=[];
  const ex=state.bills.find(b=>b.name.toLowerCase()===String(name).toLowerCase() && b.cat===cat);
  if(ex){ ex.amt=amt; return ex; }
  const b={id:'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,5), cat, name, amt, day:new Date().getDate()};
  state.bills.push(b); try{ QA.log('bm_bill_add',{}); }catch(e){} return b;
}
function bmBillPaid(b){ return (state.expenses||[]).some(e=>e.billId===b.id); }
function bmPayBill(id){
  const b=(state.bills||[]).find(x=>x.id===id); if(!b || bmBillPaid(b)) return;
  bmPayBillCore(b);
  try{ QA.log('bm_bill_paid',{}); }catch(e){}
  recordActivity(); save(); renderMonthly(); try{ renderDashboard(); }catch(e){}
  showToast(`<strong>${escHtml(b.name)} paid.</strong> ${fmt(b.amt)} logged in ${escHtml(b.cat)}.`);
}
function bmPayBillCore(b,auto){
  const ex={cat:b.cat, name:b.name, actual:b.amt, d:bmToday(), billId:b.id}; if(auto) ex.auto=true;
  state.expenses.push(ex);
  window._bmFlash=b.cat;
  const debt=b.debt && (state.debts||[]).find(d=>d.name===b.debt);
  const paid=debt && debt.balance>0 ? dtPay(debt, b.amt, b.name) : null;
  if(paid){ const pay=paid.pay;
    ex.debtName=debt.name; ex.debtPay={name:debt.name, amt:pay}; try{ renderDebt(); }catch(e){} }
}
// Bills set to Auto log themselves on their due day, the next time the app opens on or after it
function bmAutoBills(){
  if(window._lpSandbox || !currentUser) return;
  const today=new Date().getDate(), done=[];
  (state.bills||[]).forEach(b=>{ if(b.auto && !bmBillPaid(b) && today>=(b.day||1)){ bmPayBillCore(b,true); done.push(b); } });
  if(!done.length) return;
  try{ QA.log('bm_bill_auto',{n:done.length}); }catch(e){}
  save();
  setTimeout(()=>showToast(`<strong>Logged automatically:</strong> ${done.map(b=>`${escHtml(b.name)} ${fmt(b.amt)}`).join(', ')}. They were due on or before today.`),600);
}
function bmToggleAuto(id){ const b=(state.bills||[]).find(x=>x.id===id); if(!b) return; b.auto=!b.auto; if(!b.day) b.day=new Date().getDate(); try{ QA.log('bm_bill_autoset',{on:b.auto}); }catch(e){} save(); renderMonthly();
  showToast(b.auto?`<strong>${escHtml(b.name)}</strong> will log itself on the ${bmOrd(b.day)} of each month.`:`<strong>${escHtml(b.name)}</strong> will wait for you to mark it paid.`); }
function bmSetDay(id,v){ const b=(state.bills||[]).find(x=>x.id===id); if(!b) return; b.day=Math.max(1,Math.min(31,parseInt(v,10)||1)); save(); renderMonthly(); }
function bmOrd(n){ const s=['th','st','nd','rd'], v=n%100; return n+(s[(v-20)%10]||s[v]||s[0]); }
function bmRemoveBill(id){
  const b=(state.bills||[]).find(x=>x.id===id); if(!b) return;
  const snap=bmSnap(); state.bills=state.bills.filter(x=>x.id!==id); save(); renderMonthly();
  bmUndoOffer(`<strong>${escHtml(b.name)}</strong> is no longer a monthly bill. Anything already logged stays.`, snap);
}
// ===== Subscriptions: spotted by name in this month's spending and in monthly bills =====
const SUBS_RE=/netflix|spotify|disney|crave|prime video|amazon prime|apple ?(music|tv|one)|icloud|youtube (premium|tv|music)|xbox|game ?pass|playstation|ps plus|nintendo|adobe|microsoft 365|office 365|dropbox|google one|chatgpt|openai|claude|audible|kindle unlimited|patreon|twitch|crunchyroll|paramount|sirius|nordvpn|expressvpn|\bvpn\b|1password|duolingo|headspace|\bcalm\b|tinder|bumble|hinge|uber one|dashpass|skip\+|canva|grammarly|notion|peloton|goodlife|planet fitness|\bgym\b|fitness|subscription|membership|streaming|patreon|substack|globe and mail|\bnyt\b|new york times/i;
function subsKey(n){ return String(n||'').toLowerCase().replace(/[^a-z0-9+ ]/g,'').replace(/\s+/g,' ').trim(); }
function subsList(){
  const ign=new Set((state.subsIgnore||[]).map(subsKey)), out=new Map();
  (state.bills||[]).forEach(b=>{ if(SUBS_RE.test(b.name)){ const k=subsKey(b.name); if(!ign.has(k)) out.set(k,{name:b.name, amt:+b.amt||0, bill:true}); } });
  const ym=new Date().toISOString().slice(0,7);
  (state.expenses||[]).forEach(e=>{ if(e.billId || !SUBS_RE.test(e.name||'')) return; if(e.d && e.d.slice(0,7)!==ym) return; const k=subsKey(e.name); if(ign.has(k)) return;
    const o=out.get(k); if(o){ if(!o.bill) o.amt+=(+e.actual||0); } else out.set(k,{name:e.name, amt:+e.actual||0, bill:false}); });
  return [...out.values()].filter(x=>x.amt>0).sort((a,b)=>b.amt-a.amt);
}
function subsRender(){
  const el=document.getElementById('bm-subs'); if(!el) return;
  const L=subsList(); if(!L.length){ el.innerHTML=''; return; }
  const mo=L.reduce((t,x)=>t+x.amt,0);
  el.innerHTML=`<div class="subs"><div class="subs-top"><div class="bm-section-title" style="font-size:1rem">Subscriptions</div><div class="bm-bills-sub">${L.length} spotted</div></div>
    <div class="subs-big">${fmtW(mo)} <small>a month, about ${fmtW(mo*12)} a year</small></div>
    ${L.map(x=>`<div class="subs-row"><div class="nm">${escHtml(x.name)}</div><div><b>${fmt(x.amt)}</b> <span>/mo, ${fmtW(x.amt*12)}/yr</span></div><button type="button" class="sn-tag" onclick="subsIgnore('${escHtml(subsKey(x.name))}')" aria-label="${escHtml(x.name)} is not a subscription">Not one</button></div>`).join('')}
    <div class="subs-tip">Found by name in this month's spending and your monthly bills. Cancel one you don't use and that money can go to your safety net.</div></div>`;
}
function subsIgnore(k){ if(!Array.isArray(state.subsIgnore)) state.subsIgnore=[]; if(!state.subsIgnore.includes(k)) state.subsIgnore.push(k); try{ save(); }catch(e){} subsRender(); }

// ===== Safety net: cash accounts, emergency fund, savings goals =====
function snS(){ if(!state.safety||typeof state.safety!=='object') state.safety={}; const S=state.safety;
  if(!Array.isArray(S.cash)) S.cash=[]; if(!Array.isArray(S.goals)) S.goals=[]; if(!(S.months>=3&&S.months<=6)) S.months=3; return S; }
function snNum(v){ const n=parseFloat(String(v==null?'':v).replace(/[^0-9.\-]/g,'')); return isFinite(n)?Math.round(n*100)/100:NaN; }
function snId(p){ return p+Date.now().toString(36)+Math.random().toString(36).slice(2,5); }
function snCashTotal(){ const c=(state.safety&&Array.isArray(state.safety.cash))?state.safety.cash:[]; return c.reduce((t,a)=>t+Math.max(0,+a.bal||0),0); }
function snBase(){ const S=snS(); let goals=0; (state.budgets||[]).forEach(b=>{ if(b.goal>0) goals+=b.goal; });
  if(goals>0) return {v:goals, from:'your spending goals'};
  if(S.base>0) return {v:S.base, from:'the amount you entered'};
  return {v:0, from:''}; }
function snEf(){ const S=snS(), B=snBase(), have=S.cash.filter(a=>a.ef).reduce((t,a)=>t+Math.max(0,+a.bal||0),0);
  const target=Math.round(B.v*S.months); return {base:B.v, from:B.from, months:S.months, have, target, cov:B.v>0?have/B.v:0, monthly:Math.max(0,+S.monthly||0)}; }
function snMonthName(d){ return d.toLocaleDateString('en-CA',{month:'short',year:'numeric'}); }
function snAddMonths(n){ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+n); return d; }
function snSave(){ try{ save(); }catch(e){} try{ snRender(); }catch(e){} try{ if(typeof renderDashboard==='function') renderDashboard(); }catch(e){} }
// A plan built on the free emergency fund page comes into the Safety net once, for a signed-in user who has not set one up
function snImportPlan(){
  try{ if(!currentUser || currentUser.isDemo) return; const raw=localStorage.getItem('qs_ef_plan'); if(!raw) return;
    const P=JSON.parse(raw); localStorage.removeItem('qs_ef_plan'); if(!P || Date.now()-(+P.t||0)>30*86400000) return;
    const S=snS(); if(S.base>0 || S.cash.length) return;
    if(P.base>0) S.base=Math.round(P.base*100)/100; if(P.months>=3&&P.months<=6) S.months=P.months; if(P.monthly>0) S.monthly=Math.round(P.monthly*100)/100;
    if(P.saved>0) S.cash.push({id:snId('c'),name:'Emergency savings',bal:Math.round(P.saved*100)/100,ef:true});
    try{ QA.log('onb_import',{src:'ef'}); }catch(e){} try{ save(); }catch(e){} setTimeout(()=>{ try{ showToast('Your emergency fund plan is in your Safety net on the Budget page.'); }catch(e){} },900);
  }catch(e){}
}
function snRender(){
  snImportPlan();
  const el=document.getElementById('bm-safety'); if(!el) return;
  const S=snS(), E=snEf(), pct=E.target>0?Math.min(100,E.have/E.target*100):0, full=E.target>0&&E.have>=E.target;
  const gap=Math.max(0,E.target-E.have), mo=E.monthly>0?Math.ceil(gap/E.monthly):0;
  const plan = !E.base ? '' : full ? `<div class="sn-plan"><b>Your safety net is full.</b> Money past this target can go to debt or investing.</div>`
    : E.monthly>0 ? `<div class="sn-plan">Adding <b>${fmtW(E.monthly)}</b> a month, you reach ${fmtW(E.target)} by <b>${snMonthName(snAddMonths(mo))}</b>${mo===1?' (next month)':''}.</div>`
    : `<div class="sn-plan">Set a monthly amount to see the month you get there.</div>`;
  const efBlock = E.base>0 ? `<div class="sn-ef">
      <div class="sn-ef-top"><div><div class="sn-ef-big">${fmtW(E.have)} <small>of ${fmtW(E.target)}</small></div>
        <div class="sn-ef-cov">Covers <b>${E.cov.toFixed(1)} month${E.cov>=0.95&&E.cov<1.05?'':'s'}</b> of expenses</div></div>
        <div class="sn-row" role="group" aria-label="Months of expenses to save">${[3,4,5,6].map(m=>`<button type="button" class="sn-chip" aria-pressed="${m===E.months}" onclick="snMonths(${m})">${m} mo</button>`).join('')}</div></div>
      <div class="sn-bar${full?' full':''}" role="img" aria-label="Emergency fund ${Math.round(pct)}% of target"><i style="width:${pct.toFixed(1)}%"></i></div>
      <div class="sn-row">Based on ${fmtW(E.base)} a month from ${E.from}.${E.from==='the amount you entered'?' <button type="button" class="sn-tag" onclick="snSetBase(0)">Change</button>':''}</div>
      <div class="sn-row" style="margin-top:0.6rem">Add each month <label class="sn-in"><em>$</em><input inputmode="decimal" aria-label="Amount to add to your emergency fund each month" value="${E.monthly?E.monthly.toLocaleString('en-CA'):''}" placeholder="200" onchange="snSetMonthly(this.value)"></label></div>
      ${plan}
      ${E.have===0&&S.cash.length?'<div class="sn-src">Tap <b>Emergency</b> on the account that holds your emergency money.</div>':''}
      <div class="sn-src">Canada's Financial Consumer Agency suggests saving 3 to 6 months of your regular expenses. <a href="https://www.canada.ca/en/financial-consumer-agency/services/savings-investments/setting-up-emergency-funds.html" target="_blank" rel="noopener">Source</a></div>
    </div>`
    : `<div class="sn-ef"><div class="sn-h" style="margin-top:0">Emergency fund</div>
      <div class="sn-empty">How much do you spend in a normal month? Your target is 3 to 6 months of that.</div>
      <div class="sn-add"><label class="sn-in"><em>$</em><input id="sn-base" inputmode="decimal" aria-label="Monthly expenses" placeholder="2,500" onkeydown="if(event.key==='Enter')snSetBase(this.value)"></label><button type="button" class="sn-btn" onclick="snSetBase(document.getElementById('sn-base').value)">Set my target</button></div>
      <div class="sn-err" id="sn-base-err" role="alert"></div>
      <div class="sn-src">Or set spending goals in your coin jars and the target fills in by itself.</div></div>`;
  const accs = S.cash.length ? S.cash.map(a=>`<div class="sn-acc"><div><div class="sn-acc-name">${escHtml(a.name)}</div>
      <div class="sn-acc-meta"><button type="button" class="sn-tag" aria-pressed="${!!a.ef}" onclick="snToggleEf('${a.id}')" title="Count this account toward your emergency fund">Emergency</button></div></div>
      <label class="sn-in"><em>$</em><input inputmode="decimal" aria-label="Balance of ${escHtml(a.name)}" value="${(+a.bal||0).toLocaleString('en-CA',{maximumFractionDigits:2})}" onchange="snSetBal('${a.id}',this.value)"></label>
      <button type="button" class="sn-x" aria-label="Remove ${escHtml(a.name)}" onclick="snRemoveCash('${a.id}')">✕</button></div>`).join('')
    : `<div class="sn-empty">Add your chequing and savings so your net worth includes your cash.</div>`;
  const goals = S.goals.map(g=>{ const left=Math.max(0,g.target-g.saved), gp=g.target>0?Math.min(100,g.saved/g.target*100):0, done=g.target>0&&g.saved>=g.target;
      let need=''; if(!done&&g.by){ const [yy,mm]=g.by.split('-').map(Number), now=new Date(), months=Math.max(1,(yy-now.getFullYear())*12+(mm-1-now.getMonth())+1); need=`${fmtW(Math.ceil(left/months))} a month to make it by ${snMonthName(new Date(yy,mm-1,1))}`; }
      return `<div class="sn-goal"><div class="sn-goal-top"><span class="sn-goal-name">${escHtml(g.name)}</span><span class="sn-goal-amt"><b>${fmtW(g.saved)}</b> of ${fmtW(g.target)}</span></div>
      <div class="sn-bar${done?' full':''}" role="img" aria-label="${escHtml(g.name)} ${Math.round(gp)}% saved"><i style="width:${gp.toFixed(1)}%"></i></div>
      <div class="sn-goal-foot"><span>${done?'<b style="color:var(--green)">Goal reached</b>':need||`${fmtW(left)} to go`}</span>
        <span class="sn-row">${done?'':`<button type="button" class="sn-tag" onclick="snGoalAdd('${g.id}',25)">+$25</button><button type="button" class="sn-tag" onclick="snGoalAdd('${g.id}',100)">+$100</button>`}<button type="button" class="sn-x" style="width:30px;height:30px" aria-label="Remove goal ${escHtml(g.name)}" onclick="snRemoveGoal('${g.id}')">✕</button></span></div></div>`; }).join('');
  el.innerHTML=`<div class="sn" id="sn-card"><div class="sn-head"><div class="bm-section-title" style="font-size:1.05rem">Safety net</div><div class="bm-bills-sub">${S.cash.length?`${fmtW(snCashTotal())} in cash`:''}</div></div>
    <div class="sn-sub">Money you can reach fast when something goes wrong, and what you are saving up for.</div>
    ${efBlock}
    <div class="sn-h">Cash accounts</div>${accs}
    <div class="sn-add"><input type="text" id="sn-cname" maxlength="40" placeholder="Savings account" aria-label="Account name"><label class="sn-in"><em>$</em><input id="sn-cbal" inputmode="decimal" placeholder="1,000" aria-label="Balance" onkeydown="if(event.key==='Enter')snAddCash()"></label><button type="button" class="sn-btn" onclick="snAddCash()">Add account</button></div>
    <div class="sn-err" id="sn-cerr" role="alert"></div>
    <div class="sn-h" style="margin-top:1rem">Savings goals</div>${goals||'<div class="sn-empty">A car repair, a trip, school, a new phone. Name it and see what to put aside each month.</div>'}
    <div class="sn-add"><input type="text" id="sn-gname" maxlength="40" placeholder="New phone" aria-label="Goal name"><label class="sn-in"><em>$</em><input id="sn-gtarget" inputmode="decimal" placeholder="2,000" aria-label="Goal amount"></label><label class="sn-row" style="gap:0.35rem">Save by <input type="month" id="sn-gby" aria-label="Save it by (optional)" min="${new Date().toISOString().slice(0,7)}"> <span style="font-size:0.74rem">optional</span></label><button type="button" class="sn-btn" onclick="snAddGoal()">Add goal</button></div>
    <div class="sn-err" id="sn-gerr" role="alert"></div></div>`;
}
function snDemoBlock(){ return false; }
function snMonths(m){ snS().months=m; snSave(); }
function snSetBase(v){ const n=snNum(v); if(v!==0 && !(n>0)){ const e=document.getElementById('sn-base-err'); if(e) e.textContent='Type a monthly amount, like 2500.'; return; } snS().base=v===0?0:n; snSave(); }
function snSetMonthly(v){ const n=snNum(v); snS().monthly=n>0?n:0; snSave(); }
function snAddCash(){ const nm=(document.getElementById('sn-cname').value||'').trim(), b=snNum(document.getElementById('sn-cbal').value), er=document.getElementById('sn-cerr');
  if(!nm){ er.textContent='Give the account a name, like Chequing.'; return; } if(!(b>=0)){ er.textContent='Type the balance, like 1200.'; return; }
  const S=snS(); S.cash.push({id:snId('c'),name:nm.slice(0,40),bal:b,ef:/sav|emerg|hisa|rainy/i.test(nm)&&!S.cash.some(a=>a.ef)}); try{ QA.log('sn_cash',{n:S.cash.length}); }catch(e){} snSave(); }
function snSetBal(id,v){ const a=snS().cash.find(x=>x.id===id), n=snNum(v); if(a && n>=0){ a.bal=n; snSave(); } else snRender(); }
function snToggleEf(id){ const a=snS().cash.find(x=>x.id===id); if(a){ a.ef=!a.ef; snSave(); } }
function snRemoveCash(id){ const S=snS(), i=S.cash.findIndex(x=>x.id===id); if(i<0) return; const [gone]=S.cash.splice(i,1); snSave(); try{ showToast(`Removed ${gone.name}`); }catch(e){} }
function snAddGoal(){ const nm=(document.getElementById('sn-gname').value||'').trim(), t=snNum(document.getElementById('sn-gtarget').value), by=document.getElementById('sn-gby').value||'', er=document.getElementById('sn-gerr');
  if(!nm){ er.textContent='Name your goal, like Trip to Montreal.'; return; } if(!(t>0)){ er.textContent='Type how much you need, like 2000.'; return; }
  const S=snS(); S.goals.push({id:snId('g'),name:nm.slice(0,40),target:t,saved:0,by:/^\d{4}-\d{2}$/.test(by)?by:''}); try{ QA.log('sn_goal',{n:S.goals.length,dated:!!by}); }catch(e){} snSave(); }
function snGoalAdd(id,amt){ const g=snS().goals.find(x=>x.id===id); if(!g) return; const was=g.saved<g.target; g.saved=Math.round((g.saved+amt)*100)/100; snSave(); if(was&&g.saved>=g.target){ try{ showToast(`Goal reached: ${g.name}`); }catch(e){} } }
// ── Leftover sweep: put what you kept this month toward a savings goal or the emergency fund ──
function swList(){ if(!Array.isArray(state.sweeps)) state.sweeps=[]; return state.sweeps; }
function swDone(mk){ return Math.round(swList().filter(x=>x.mk===mk).reduce((t,x)=>t+(+x.amt||0),0)*100)/100; }
function swTargets(){
  const S=snS(), E=snEf(), out=[];
  (S.goals||[]).forEach(g=>{ if(!(g.target>0 && g.saved>=g.target)) out.push({id:g.id, name:g.name}); });
  if(!(E.base>0 && E.have>=E.target)) out.push({id:'ef', name:'Emergency fund'});
  return out;
}
function swHtml(mk, kept, where){
  if(!(kept>0)) return '';
  const done=swDone(mk), avail=Math.max(0,Math.round((kept-done)*100)/100), T=swTargets();
  if(avail<1) return `<div class="sw sw-done" id="sw-${where}"><b>${fmtW(done)} set aside</b> from ${where==='wrap'?'that':'this'} month. That money is working for you now.</div>`;
  const head = done>0 ? `You have set aside <b>${fmtW(done)}</b> so far. <b>${fmtW(avail)}</b> more is still free. Did you move any of it to savings?` : `You kept <b>${fmtW(avail)}</b>. Did you move some of it to savings?`;
  if(!T.length) return `<div class="sw" id="sw-${where}"><div class="sw-h">${head}</div><div class="sw-note">Every goal is full. Add a new savings goal in your Safety net on the Budget page.</div></div>`;
  return `<div class="sw" id="sw-${where}"><div class="sw-h">${head}</div>
    <div class="swp-row"><label class="sw-in"><em>$</em><input id="sw-amt-${where}" inputmode="decimal" value="${Math.floor(avail)}" aria-label="Amount you set aside"></label></div>
    <div class="swp-row">${T.slice(0,4).map(t=>`<button type="button" class="sw-go" onclick="swDo('${mk}','${t.id}','${where}')">Add to ${escHtml(t.name)}</button>`).join('')}</div>
    <div class="sw-note">Only add money you really moved, so your goals stay true.</div><div class="sw-er" id="sw-er-${where}" role="alert"></div></div>`;
}
let _swLast=null;
function swDo(mk,to,where){
  const kept = where==='wrap' ? (state.wrap&&state.wrap.net)||0 : (bgMonthStats().net||0);
  const avail=Math.max(0,Math.round((kept-swDone(mk))*100)/100);
  const a=snNum((document.getElementById('sw-amt-'+where)||{}).value), er=document.getElementById('sw-er-'+where);
  if(!(a>0)){ if(er) er.textContent='Type how much you set aside, like 200.'; return; }
  if(a>avail+0.5){ if(er) er.textContent=`That is more than you kept. The most is ${fmtW(avail)}.`; return; }
  const S=snS(); let name='';
  if(to==='ef'){ let acc=S.cash.find(x=>x.ef); if(!acc){ acc={id:snId('c'),name:'Emergency savings',bal:0,ef:true}; S.cash.push(acc); } acc.bal=Math.round(((+acc.bal||0)+a)*100)/100; name='your emergency fund'; to='ef:'+acc.id; }
  else { const g=S.goals.find(x=>x.id===to); if(!g) return; const was=g.saved<g.target; g.saved=Math.round((g.saved+a)*100)/100; name=g.name; if(was&&g.saved>=g.target) setTimeout(()=>{ try{ showToast(`<strong>Goal reached:</strong> ${escHtml(g.name)}`); }catch(e){} },2600); }
  const rec={mk, amt:a, to, d:bmToday()}; swList().push(rec); _swLast=rec;
  try{ QA.log('sweep',{to:to.startsWith('ef')?'ef':'goal', where}); }catch(e){}
  if(_bg){ for(let i=0;i<14 && !bgReduce;i++){ const hc=(_bg.hits||[]).find(h=>h.kind==='chest'); if(hc) _bg.parts.push({coin:1,x:hc.ax+(Math.random()-0.5)*30,y:hc.ay,vx:(Math.random()-0.5)*120,vy:-(140+Math.random()*90),life:1,s:4}); } }
  save(); try{ snRender(); }catch(e){} try{ renderDashboard(); }catch(e){}
  const box=document.getElementById('sw-'+where); if(box) box.outerHTML=swHtml(mk,kept,where);
  try{ bgSumRender(bgMonthStats()); }catch(e){}
  if(where==='chest'){ try{ bgCardRender(bgMonthStats()); }catch(e){} }
  try{ showToast(`<strong>${fmt(a)} added</strong> to ${escHtml(name)}. <button type="button" onclick="swUndo()" style="margin-left:0.5rem;background:none;border:1px solid currentColor;color:inherit;border-radius:8px;padding:0.25rem 0.7rem;font:inherit;font-weight:700;cursor:pointer;min-height:32px">Undo</button>`); }catch(e){}
}
function swUndo(){
  const r=_swLast; if(!r) return; _swLast=null;
  const L=swList(), i=L.lastIndexOf(r); if(i<0) return; L.splice(i,1);
  const S=snS();
  if(r.to.startsWith('ef:')){ const acc=S.cash.find(x=>x.id===r.to.slice(3)); if(acc) acc.bal=Math.max(0,Math.round(((+acc.bal||0)-r.amt)*100)/100); }
  else { const g=S.goals.find(x=>x.id===r.to); if(g) g.saved=Math.max(0,Math.round((g.saved-r.amt)*100)/100); }
  save(); try{ snRender(); }catch(e){} try{ renderDashboard(); }catch(e){}
  ['wrap','chest'].forEach(w=>{ const box=document.getElementById('sw-'+w); if(box) box.outerHTML=swHtml(r.mk, w==='wrap'?(state.wrap&&state.wrap.net)||0:bgMonthStats().net, w); });
  try{ bgCardRender(bgMonthStats()); bgSumRender(bgMonthStats()); }catch(e){}
  try{ showToast('<strong>Undone.</strong> Your goal is back where it was.'); }catch(e){}
}
function bgChestOpen(){
  _bg.card='__chest'; _bg.cardFlash='';
  try{ QA.log('bg_card_open',{src:'chest'}); }catch(_){}
  bgCardRender(_bg.S||bgMonthStats());
  const c=document.getElementById('bg-card'); if(c){ const r=c.getBoundingClientRect(); if(r.bottom>innerHeight-70) c.scrollIntoView({behavior:bgReduce?'auto':'smooth',block:'nearest'}); }
}
function bgChestRender(c,S){
  const done=swDone(S.mk), pct=S.ti>0?Math.round(S.sr*100):0;
  const body = !(S.ti>0) ? `<p class="bg-card-say">Add your income on the Budget page. Whatever you do not spend lands in this chest.</p>`
    : S.net<=0 ? `<p class="bg-card-say">So far this month you have spent ${fmtW(-S.net)} more than you earned. There is still time to turn it around.</p>`
    : `<p class="bg-card-say">This is your income minus what you spent so far this month. It only becomes savings once you move it out of your chequing account.</p>${swHtml(S.mk,S.net,'chest')}`;
  c.hidden=false;
  c.innerHTML=`<div class="bg-card-top"><h4>Treasure chest</h4><div style="display:flex;gap:0.45rem;align-items:center"><span class="bg-pill ${S.net>0?'good':'over'}">This month</span><button type="button" class="bg-card-x" onclick="bgCardClose()" aria-label="Close treasure chest">✕</button></div></div>
    <div class="bg-card-big"><b>${S.net>=0?fmtW(S.net):'-'+fmtW(-S.net)}</b>${S.ti>0?`kept so far, ${pct}% of income`:''}</div>
    ${body}
    ${done>0 && !(S.net>0) ? `<div class="bg-card-h">${fmtW(done)} set aside this month.</div>`:''}`;
}
function snRemoveGoal(id){ const S=snS(), i=S.goals.findIndex(x=>x.id===id); if(i<0) return; const [gone]=S.goals.splice(i,1); snSave(); try{ showToast(`Removed ${gone.name}`); }catch(e){} }

function bmBillsRender(){
  const el=document.getElementById('bm-bills'); if(!el) return;
  const bills=state.bills||[]; if(!bills.length){ el.innerHTML=''; return; }
  const due=bills.filter(b=>!bmBillPaid(b)), dueAmt=due.reduce((t,b)=>t+b.amt,0);
  el.innerHTML=`<div class="bm-bills"><div class="bm-bills-head"><div class="bm-section-title" style="font-size:1rem">Monthly bills</div>
    <div class="bm-bills-sub">${due.length?`${fmt(dueAmt)} still to pay`:'All paid this month'}</div></div>
    ${bills.map(b=>{ const paid=bmBillPaid(b), day=b.day||1; return `<div class="bm-bill"><div class="bm-bill-main"><div class="bm-bill-name">${escHtml(b.name)}</div>
      <div class="bm-bill-meta"><span>${escHtml(b.cat)}, due the</span><select aria-label="Day ${escHtml(b.name)} is due" onchange="bmSetDay('${b.id}',this.value)">${Array.from({length:31},(_,i)=>`<option value="${i+1}"${i+1===day?' selected':''}>${bmOrd(i+1)}</option>`).join('')}</select>
      <button type="button" class="bm-bill-auto ${b.auto?'on':''}" aria-pressed="${!!b.auto}" onclick="bmToggleAuto('${b.id}')" title="Log this bill by itself on its due day">${b.auto?'Auto on':'Auto off'}</button></div></div>
      <span class="bm-bill-amt">${fmt(b.amt)}</span>
      ${paid?'<span class="bm-bill-paid">Paid</span>':`<button type="button" class="bm-bill-pay" onclick="bmPayBill('${b.id}')">Mark paid</button>`}
      <button type="button" class="bm-txn-btn del" onclick="bmRemoveBill('${b.id}')" aria-label="Stop ${escHtml(b.name)} repeating" title="Stop repeating">✕</button></div>`; }).join('')}
  </div>`;
}
const BM_FIXED=/rent|mortgage|insurance|utilit|debt|phone|internet|loan/i;
function bmDayFrac(){ const n=new Date(), dim=new Date(n.getFullYear(),n.getMonth()+1,0).getDate(); return n.getDate()/dim; }
function bmHeroHtml(ti,te,tg,net,sr){
  const now=new Date(), y=now.getFullYear(), m=now.getMonth(), dim=new Date(y,m+1,0).getDate(), dom=now.getDate(), left=dim-dom+1;
  const month=now.toLocaleDateString('en-CA',{month:'long'});
  const L=tg-te, over=tg>0 && L<0;
  const line = tg>0 ? (over ? `${fmtW(-L)} over your goals` : `${fmtW(L)} left to spend`) : `${fmtW(te)} spent`;
  const sub = `${tg>0?`of ${fmtW(tg)} budgeted. `:'Set spending goals to see what is left. '}${left} day${left===1?'':'s'} to go.`;
  // one bar for the whole month: spent, over, left within goals, and income not given to any goal
  const base=Math.max(ti,te,tg,1), inGoal=Math.min(te,tg>0?tg:te), ov=tg>0?Math.max(0,te-tg):0, lf=Math.max(0,tg-te), sv=ti>0?Math.max(0,ti-Math.max(tg,te)):0;
  const seg=(c,v)=>v>0?`<i class="${c}" style="width:${(v/base*100).toFixed(2)}%"></i>`:'';
  const leg=(c,l,v)=>v>0?`<span><i class="${c}" style="${c==='sv'?'background:repeating-linear-gradient(135deg,rgba(74,222,128,0.6) 0 3px,rgba(74,222,128,0.2) 3px 6px)':`background:${c==='sp'?'#cbd5e1':c==='ov'?'var(--red)':'var(--green)'}`}"></i>${l} <b>${fmtW(v)}</b></span>`:'';
  // everyday spending by day (rent, insurance, bills and debt payments are left out, they would flatten the rest)
  const ym=y+'-'+String(m+1).padStart(2,'0'), byDay=Array(dim+1).fill(0); let undated=0;
  (state.expenses||[]).forEach(e=>{ if(BM_FIXED.test(e.cat)) return; if(e.d && e.d.slice(0,7)===ym){ const d=+e.d.slice(8,10); if(d>=1&&d<=dim) byDay[d]+=e.actual; } else undated++; });
  let evGoal=0; (state.budgets||[]).forEach(b=>{ if(b.goal>0 && !BM_FIXED.test(b.cat)) evGoal+=b.goal; });
  const per=evGoal>0?evGoal/dim:0, maxv=Math.max(per*1.7, ...byDay.slice(1), 1);
  let cols='', nums='';
  for(let d=1; d<=dim; d++){
    const v=byDay[d], fut=d>dom, cls=['bmd', fut?'future':'', d===dom?'today':'', !v?'empty':'', per>0&&v>per?'over':''].filter(Boolean).join(' ');
    const lbl=new Date(y,m,d).toLocaleDateString('en-CA',{month:'short',day:'numeric'});
    cols+=`<div class="${cls}" style="--h:${(v/maxv*100).toFixed(1)}%" title="${lbl}: ${fut?'still to come':'$'+Math.round(v).toLocaleString('en-CA')}"><i></i></div>`;
    nums+=`<span class="${d===dom?'t':''}">${d===dom||(d%7===1&&Math.abs(d-dom)>2)?d:''}</span>`;
  }
  const dated=byDay.some(v=>v>0);
  const paceLine = per>0 ? `<div class="bmh-pace" style="bottom:${(per/maxv*100).toFixed(1)}%"><span>Plan: ${fmtW(per)} a day</span></div>` : '';
  const cap = !dated ? 'Each day fills in as you log everyday spending.' : undated ? 'Expenses logged before dates were added are not shown by day.' : 'Everyday spending per day. Rent, bills and debt payments are left out.';
  const total=byDay.reduce((a,b)=>a+b,0);
  const hist=bmHistHtml(te,tg);
  return `
    <div class="bmh-month">${month} so far</div>
    <div class="bmh-line${over?' over':''}">${line}</div>
    <div class="bmh-sub">${sub}</div>
    <div class="bmh-bar" role="img" aria-label="Spent ${fmtW(te)}${ov?`, ${fmtW(ov)} over goals`:''}${lf?`, ${fmtW(lf)} left to spend`:''}${sv?`, ${fmtW(sv)} of income not in any goal`:''}">${seg('sp',inGoal)}${seg('ov',ov)}${seg('lf',lf)}${seg('sv',sv)}</div>
    <div class="bmh-legend">${leg('sp','Spent',te)}${leg('ov','Over goals',ov)}${leg('lf','Left',lf)}${leg('sv','Not budgeted',sv)}</div>
    <div class="bmh-days" role="img" aria-label="Everyday spending each day this ${month}: ${fmtW(total)} so far${per>0?`, about ${fmtW(per)} a day planned`:''}">${cols}${paceLine}</div>
    <div class="bmh-dnums" aria-hidden="true">${nums}</div>
    <div class="bmh-cap">${cap}</div>
    <div class="bmh-foot"><span>Income <b>${ti>0?fmtW(ti):'not added yet'}</b></span><span>${net>=0?'Not spent yet':'Spent more than you made'} <b class="${ti>0?(net>=0?'pos':'neg'):''}">${ti>0?fmtW(Math.abs(net)):'n/a'}</b></span></div>${hist}`;
}
function bmPaceRender(ti,te,tg,fresh){
  const el=document.getElementById('bm-pace'); if(!el) return;
  if(fresh || !(tg>0)){ el.innerHTML=''; return; }
  const now=new Date(), dim=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(), left=dim-now.getDate()+1;
  let everyday=0, everydayGoal=0;
  (state.budgets||[]).forEach(b=>{ if(!(b.goal>0) || BM_FIXED.test(b.cat)) return; const sp=(state.expenses||[]).filter(e=>e.cat===b.cat).reduce((t,e)=>t+e.actual,0); everydayGoal+=b.goal; everyday+=b.goal-sp; });
  const due=(state.bills||[]).filter(b=>!bmBillPaid(b)).reduce((t,b)=>t+b.amt,0);
  const parts=[];
  if(everydayGoal>0){
    if(everyday>0) parts.push(`<span>About <b>${fmtW(everyday/left)} a day</b> left for everyday spending, ${left} day${left===1?'':'s'} to go</span>`);
    else parts.push(`<span class="over">Everyday spending is <b class="over">${fmtW(-everyday)}</b> over your goals, ${left} day${left===1?'':'s'} to go</span>`);
  }
  if(due>0) parts.push(`<span>Bills still to pay: <b>${fmtW(due)}</b></span>`);
  el.innerHTML=parts.join('');
}

// ══ Quick log: type "coffee 4.50", it lands in the right jar ══
const QL_RULES=[
  ['rent',/\b(rent|mortgage|landlord|condo fee|property tax)\b/i],
  ['debt',/\b(credit card payment|loan payment|osap|line of credit|loc payment)\b/i],
  ['insurance',/\b(insurance|intact|aviva|desjardins ins|belair|td insurance|cooperators)\b/i],
  ['utilities',/\b(hydro|electric|enbridge|gas bill|water bill|internet|wifi|rogers|bell|telus|fido|koodo|freedom|virgin|public mobile|phone bill|cell)\b/i],
  ['transport',/\b(gas|petro|esso|shell|ultramar|pioneer|husky|uber(?! ?eats)|lyft|presto|ttc|go transit|go train|oc transpo|stm|translink|transit|bus|parking|impark|green p|407|oil change|car wash|via rail|tire)\b/i],
  ['food',/\b(grocer\w*|groceries|loblaws?|no ?frills|metro|sobeys|food ?basics|freshco|costco|farm boy|longos?|t&t|superstore|fortinos|zehrs|iga|safeway|save ?on|walmart|food|coffee|tim ?hortons|tims|starbucks|second cup|lunch|dinner|breakfast|restaurant|pizza|sushi|mcdonald\w*|a&w|subway|wendy\w*|harvey\w*|uber ?eats|skip ?the ?dishes|skip|doordash|cafe|bakery|deli|takeout|snack)\b/i],
  ['fun',/\b(netflix|spotify|disney|crave|prime video|youtube|apple music|movie|cineplex|concert|show|game|steam|playstation|xbox|nintendo|bar|pub|beer|lcbo|saq|bc liquor|wine|club|tickets?|bowling|golf|gym|fitness|goodlife)\b/i],
  ['shopping',/\b(amazon|winners|marshalls|homesense|clothes|clothing|shoes|zara|h&m|uniqlo|old navy|gap|best buy|canadian tire|ikea|shoppers|indigo|dollarama|sephora|lululemon|sport chek|gift|hardware|home depot|rona|staples)\b/i],
];
const QL_CANON={rent:/rent|mortgage|housing/i, debt:/debt/i, insurance:/insur/i, utilities:/utilit|phone|internet|hydro/i, transport:/transport|transit|car|gas|travel/i, food:/food|grocer|dining/i, fun:/entertain|fun|leisure/i, shopping:/shop|clothes/i, other:/other|misc/i};
function fmtC(n){ n=+n||0; return (Math.abs(n)<100 && Math.round(n*100)%100!==0) ? '$'+n.toFixed(2) : fmtW(n); }
function qlCats(){ return (state.budgets||[]).map(b=>b.cat); }
function qlCanonCat(c){ const cats=qlCats(), re=QL_CANON[c]; return (re && cats.find(x=>re.test(x))) || null; }
function qlKey(name){ return (String(name).toLowerCase().match(/[a-z&]+(?: ?[a-z&]+)?/)||[''])[0].split(' ')[0]; }
function qlGuess(name){
  const cats=qlCats(), k=qlKey(name), nm=String(name).toLowerCase().trim();
  if(state.catMap && state.catMap[k] && cats.includes(state.catMap[k])) return state.catMap[k];
  const h=(state.qlHist||[]).find(x=>x.name.toLowerCase()===nm && cats.includes(x.cat)); if(h) return h.cat;
  for(const [c,re] of QL_RULES){ if(re.test(nm)){ const cat=qlCanonCat(c); if(cat) return cat; } }
  return qlCanonCat('other') || cats[cats.length-1] || 'Other';
}
function qlParse(txt){
  const t=String(txt||'').trim(); if(!t) return null;
  const m=t.match(/\$?\s*(\d{1,6}(?:[.,]\d{1,2})?)\s*\$?/);
  const amt=m ? parseFloat(m[1].replace(',','.')) : 0;
  let name=m ? (t.slice(0,m.index)+' '+t.slice(m.index+m[0].length)) : t;
  name=name.replace(/\s+/g,' ').replace(/^(for|on|at)\s+/i,'').trim();
  if(name) name=name.charAt(0).toUpperCase()+name.slice(1);
  return {amt, name};
}
const _ql={cat:null, picked:false, lastTxt:''};
function qlPreview(){
  const el=document.getElementById('ql-prev'), inp=document.getElementById('ql-in'); if(!el||!inp) return;
  const P=qlParse(inp.value);
  if(!P){ _ql.picked=false; el.innerHTML='Type what it was and how much, like <b>groceries 84</b> or <b>gas 60</b>.'; return; }
  if(!_ql.picked) _ql.cat=qlGuess(P.name||'');
  const opts=qlCats().map(c=>`<option${c===_ql.cat?' selected':''}>${escHtml(c)}</option>`).join('');
  el.innerHTML = P.amt>0
    ? `Logs <b>${fmtC(P.amt)}</b>${_ql.d?` for <b>${bmDayLabel(_ql.d).toLowerCase()}</b>`:''}${P.name?` for <b>${escHtml(P.name)}</b>`:''} in <select id="ql-cat" aria-label="Category" onchange="_ql.cat=this.value;_ql.picked=true">${opts}</select>`
    : `<span>Add the amount, like <b>${escHtml(P.name||'coffee')} 4.50</b>.</span>`;
}
function qlSubmit(){
  const inp=document.getElementById('ql-in'), P=qlParse(inp&&inp.value);
  if(!P || !(P.amt>0)){ const el=document.getElementById('ql-prev'); if(el) el.innerHTML=`<span class="err">Add how much it was, for example <b>${escHtml((P&&P.name)||'coffee')} 4.50</b>.</span>`; inp&&inp.focus(); return; }
  const cat=_ql.cat||qlGuess(P.name||''), name=P.name||cat;
  if(_ql.picked && P.name){ (state.catMap=state.catMap||{})[qlKey(P.name)]=cat; }
  const day=_ql.d||null; inp.value=''; _ql.picked=false; _ql.cat=null; _ql.d=null; inp.placeholder='Coffee 4.50';
  bmLog(cat,name,P.amt,day?'catchup':'quick',day);
  inp.focus();
}
function qlRemember(name,cat,amt){
  if(!name || !(amt>0)) return;
  const H=state.qlHist||(state.qlHist=[]), nm=String(name).toLowerCase();
  let h=H.find(x=>x.name.toLowerCase()===nm);
  if(!h){ h={name:String(name), cat, amt, n:0}; H.push(h); }
  h.cat=cat; h.amt=Math.round(amt*100)/100; h.n++; h.last=Date.now();
  H.sort((a,b)=>(b.n-a.n)||(b.last-a.last)); if(H.length>40) H.length=40;
}
function qlChipsRender(){
  const el=document.getElementById('ql-chips'), lab=document.getElementById('ql-lab'); if(!el) return;
  if(!state.qlHist){ state.qlHist=[]; (state.expenses||[]).forEach(e=>{ if(!e.billId && !BM_FIXED.test(e.cat)) qlRemember(e.name,e.cat,e.actual); }); }
  const billNames=new Set((state.bills||[]).map(b=>b.name.toLowerCase()));
  const top=(state.qlHist||[]).filter(h=>!billNames.has(h.name.toLowerCase()) && qlCats().includes(h.cat)).slice(0,6);
  if(lab) lab.hidden=!top.length;
  el.innerHTML=top.map((h,i)=>`<button type="button" class="ql-chip" onclick="qlRepeat(${(state.qlHist||[]).indexOf(h)})" aria-label="Log ${escHtml(h.name)} ${fmtC(h.amt)} again">${escHtml(h.name)} <b>${fmtC(h.amt)}</b></button>`).join('');
}
function qlRepeat(i){ const h=(state.qlHist||[])[i]; if(!h) return; bmLog(h.cat,h.name,h.amt,'chip'); }
// one place every quick entry goes through: saves, remembers, celebrates, offers undo
function bmLog(cat,name,amt,src,day){
  amt=Math.round((+amt||0)*100)/100; if(!(amt>0)) return null;
  const snap=bmSnap(), d=day||bmToday();
  const e={cat,name,actual:amt,d}; state.expenses.push(e); qlRemember(name,cat,amt);
  window._bmFlash=cat; _bg.walkTo=cat; _bg.walkAmt=amt;
  if(d===bmToday()) recordActivity(); else bmCreditDay(d);
  try{ checkJourneyMilestone(); }catch(_){}
  save(); renderMonthly(); try{ renderDashboard(); }catch(_){}
  try{ QA.log('bm_log',{src}); }catch(_){}
  const j=(bgMonthStats().jars||[]).find(x=>x.cat===cat);
  const tail=j ? (j.over?` The ${escHtml(bgShort(cat))} jar is ${fmtW(j.spent-j.goal)} over.`:` ${fmtW(j.left)} left in ${escHtml(bgShort(cat))}.`) : '';
  bmUndoOffer(`<strong>Logged ${fmt(amt)}</strong> ${escHtml(name)}.${tail}`, snap);
  if(state.expenses.length===1) try{ nudgeCheckin('First expense logged.'); }catch(_){}
  return e;
}
// ── jar status, summary and jar card ──
function bgJarState(j,S){
  const fixed=BM_FIXED.test(j.cat), dl=bgDaysLeft(), even=j.goal*Math.min(1,S.day/S.dim);
  if(j.over) return {k:'over', pill:'Over', short:`${fmtW(j.spent-j.goal)} over`, color:'#fca5a5', fixed, dl, even};
  if(fixed){ if(j.spent>=j.goal-0.5) return {k:'paid', pill:'Paid', short:'Paid', color:'#bbf7d0', fixed, dl, even};
    return {k:'due', pill:'Bill', short:`${fmtW(j.left)} left`, color:'#e2e8f0', fixed, dl, even}; }
  if(j.spent<=even*0.9+0.5) return {k:'good', pill:'Ahead', short:`${fmtW(j.left)} left`, color:'#bbf7d0', fixed, dl, even};
  if(j.spent<=even*1.05+0.5) return {k:'ok', pill:'On pace', short:`${fmtW(j.left)} left`, color:'#bbf7d0', fixed, dl, even};
  return {k:'fast', pill:'Spending fast', short:`${fmtW(j.left)} left`, color:'#fde68a', fixed, dl, even};
}
function bgSumRender(S){
  const el=document.getElementById('bg-sum'); if(!el) return;
  if(!S.jars.length){ el.innerHTML=''; el.hidden=true; return; } el.hidden=false;
  const st=S.jars.map(j=>({j,s:bgJarState(j,S)})), good=st.filter(x=>x.s.k!=='fast'&&x.s.k!=='over').length;
  const care=st.filter(x=>x.s.k==='over'||x.s.k==='fast').sort((a,b)=>(b.s.k==='over')-(a.s.k==='over')).slice(0,3);
  const head = good===st.length ? `<b>All ${st.length} jars are on track.</b>` : `<b>${good} of ${st.length} jars on track.</b>`;
  const sub = care.length ? 'These need a look. Tap one, or tap any jar to log spending.' : 'Tap a jar to log spending or see what is left for each day.';
  el.innerHTML=`<div class="bg-sum-t">${head}<span>${sub}</span></div>`+care.map(x=>`<button type="button" class="bg-chip ${x.s.k}" onclick="bgCardOpen(${x.j.idx},'sum')"><i aria-hidden="true"></i>${escHtml(bgShort(x.j.cat))}: ${x.s.k==='over'?escHtml(x.s.short):'slow down'}</button>`).join('')
    + (S.ti>0 && S.net-swDone(S.mk)>=1 ? `<button type="button" class="bg-chip chest" onclick="bgChestOpen()"><i aria-hidden="true"></i>Chest: ${fmtW(S.net-swDone(S.mk))} free to set aside</button>` : '');
}
function bgKbdJars(){ const S=_bg.S; return S? S.jars.slice(0, ((_bg.W||999)<560&&(_bg.H||0)>420)?9:10) : []; }
function bgKbdSay(){ const js=bgKbdJars(), j=js[_bg.kbd]; const el=document.getElementById('bg-live'); if(!j||!el) return; const s=bgJarState(j,_bg.S); el.textContent=`${j.cat}, ${s.pill}, ${s.short}. Press Enter to open.`; }
function bgKey(e){
  const js=bgKbdJars(); if(!js.length) return;
  const per=((_bg.W||999)<560&&(_bg.H||0)>420)?3:Math.max(3,Math.ceil(js.length/2));
  let i=_bg.kbd==null?0:_bg.kbd;
  if(e.key==='ArrowRight') i=Math.min(js.length-1,i+1); else if(e.key==='ArrowLeft') i=Math.max(0,i-1);
  else if(e.key==='ArrowDown') i=Math.min(js.length-1,i+per); else if(e.key==='ArrowUp') i=Math.max(0,i-per);
  else if(e.key==='Enter'||e.key===' '){ e.preventDefault(); _bg.burst[js[i].cat]=0.6; bgCardOpen(js[i].idx,'key'); return; }
  else return;
  e.preventDefault(); _bg.kbd=i; _bg.focus=true; bgKbdSay(); if(bgReduce) bgDraw(0);
}
function bgCardOpen(idx,src){
  const b=(state.budgets||[])[idx]; if(!b) return;
  _bg.card=b.cat; _bg.cardFlash=''; _bg.sel={cat:b.cat, life:1.2}; if(src==='sum') _bg.burst[b.cat]=0.6; bgStart();
  try{ QA.log('bg_card_open',{src:src||''}); }catch(_){}
  bgCardRender(_bg.S||bgMonthStats());
  const c=document.getElementById('bg-card');
  if(c){ const r=c.getBoundingClientRect(); if(r.bottom>innerHeight-70) c.scrollIntoView({behavior:bgReduce?'auto':'smooth',block:'nearest'}); if(src==='sum'||src==='jar'||src==='key') setTimeout(()=>document.getElementById('bg-card-amt')?.focus({preventScroll:true}),src==='jar'?350:0); }
}
function bgCardClose(){ _bg.card=null; if(bgReduce) setTimeout(()=>bgDraw(0),0); const c=document.getElementById('bg-card'); if(c){ c.hidden=true; c.innerHTML=''; } }
function bgCardRender(S){
  const c=document.getElementById('bg-card'); if(!c) return;
  if(_bg.card==='__chest'){ bgChestRender(c,S); return; }
  const j=_bg.card && S.jars.find(x=>x.cat===_bg.card);
  if(!j){ c.hidden=true; c.innerHTML=''; return; }
  const s=bgJarState(j,S), name=escHtml(j.cat), short=escHtml(bgShort(j.cat));
  const pct=Math.min(100,j.spent/j.goal*100), mark=Math.min(100,S.day/S.dim*100);
  let say='';
  if(s.k==='over') say=`You are ${fmtC(j.spent-j.goal)} over in ${short}. It happens. Take it from a jar with room, or raise this goal if it was too low.`;
  else if(s.k==='paid') say='Paid for this month. Nothing more to do here.';
  else if(s.k==='due') say=`${fmtC(j.left)} left in this jar this month. Bills like this one are not judged on pace.`;
  else if(s.k==='fast') say=`You are ${fmtC(j.spent-s.even)} past an even pace. Keep it to about <b>${fmtC(j.left/s.dl)} a day</b> for the last ${s.dl} day${s.dl>1?'s':''} to finish on goal.`;
  else if(j.spent<0.5) say=`Nothing spent here yet this month. That is about <b>${fmtC(j.left/s.dl)} a day</b> for the last ${s.dl} day${s.dl>1?'s':''}.`;
  else if(s.k==='good') say=`You are ${fmtC(s.even-j.spent)} under an even pace. You can spend about <b>${fmtC(j.left/s.dl)} a day</b> for the last ${s.dl} day${s.dl>1?'s':''}.`;
  else say=`Right on pace. About <b>${fmtC(j.left/s.dl)} a day</b> for the last ${s.dl} day${s.dl>1?'s':''}.`;
  const mine=(state.expenses||[]).filter(e=>e.cat===j.cat);
  const seen=new Set(), quick=[];
  for(let i=mine.length-1;i>=0&&quick.length<3;i--){ const e=mine[i], key=(e.name||'')+'|'+e.actual; if(seen.has(key)||!(e.actual>0)||e.actual>Math.min(150,j.goal*0.5)) continue; seen.add(key); quick.push({n:e.name||bgShort(j.cat), a:+e.actual}); }
  const recent=mine.map((e,i)=>({e,i})).sort((x,y)=>((y.e.d||'')>(x.e.d||'')?1:(y.e.d||'')<(x.e.d||'')?-1:y.i-x.i)).slice(0,3).map(x=>x.e);
  const dlab=d=>{ try{ return d?new Date(d+'T12:00').toLocaleDateString('en-CA',{month:'short',day:'numeric'}):''; }catch(_){ return ''; } };
  const bc=s.k==='over'?'over':s.k==='fast'?'fast':'';
  c.hidden=false;
  c.innerHTML=`<div class="bg-card-top"><h4>${name}</h4><div style="display:flex;gap:0.45rem;align-items:center"><span class="bg-pill ${s.k}">${s.pill}</span><button type="button" class="bg-card-x" onclick="bgCardClose()" aria-label="Close ${name}">✕</button></div></div>
    <div class="bg-card-big"><b>${s.k==='over'?fmtW(j.spent-j.goal)+' over':s.k==='paid'?fmtW(j.spent)+' paid':fmtW(j.left)+' left'}</b>${fmtW(j.spent)} of ${fmtW(j.goal)} used</div>
    <div class="bg-card-bar ${bc}" role="img" aria-label="${Math.round(pct)}% of the goal used${s.fixed?'':', '+Math.round(mark)+'% of the month gone'}"><i style="width:${pct.toFixed(1)}%"></i>${s.fixed?'':`<em style="left:calc(${mark.toFixed(1)}% - 1px)"></em>`}</div>
    ${s.fixed?'':`<div class="bg-card-key"><span>The white line is an even pace for today.</span></div>`}
    <p class="bg-card-say">${say}</p>
    ${_bg.cardFlash?`<p class="bg-card-flash" role="status">${_bg.cardFlash}</p>`:''}
    ${quick.length?`<div class="bg-card-quick" aria-label="Log again in one tap">${quick.map((q,i)=>`<button type="button" class="bg-chip" data-q="${i}">${escHtml(q.n.length>18?q.n.slice(0,17)+'…':q.n)} ${fmtC(q.a)}</button>`).join('')}</div>`:''}
    <div class="bg-card-form"><input id="bg-card-amt" type="number" inputmode="decimal" min="0" step="0.01" placeholder="Amount" aria-label="Amount spent from ${name}"><input id="bg-card-note" placeholder="What for? (optional)" aria-label="What it was for" autocomplete="off"><button type="button" class="bg-card-go" onclick="bgCardLog()">Log to ${short}</button></div>
    <div class="bg-card-er" id="bg-card-er" role="alert"></div>
    ${recent.length?`<div class="bg-card-h">Last in this jar</div>${recent.map(e=>`<div class="bg-card-rec"><span>${escHtml(e.name||j.cat)}</span><small>${dlab(e.d)}${e.d?', ':''}${fmtC(+e.actual||0)}</small></div>`).join('')}`:`<div class="bg-card-h">Nothing logged in this jar yet this month.</div>`}
    <div class="bg-card-goal"><span>Monthly goal <b>${fmtW(j.goal)}</b></span><div><button type="button" onclick="bgCardGoal(-1)" aria-label="Lower the ${name} goal">−</button><button type="button" onclick="bgCardGoal(1)" aria-label="Raise the ${name} goal">+</button></div></div>`;
  c.querySelectorAll('[data-q]').forEach(btn=>btn.addEventListener('click',()=>{ const q=quick[+btn.dataset.q]; if(q) bgCardDoLog(j.cat,q.n,q.a,'jar_chip'); }));
  c.onkeydown=ev=>{ if(ev.key==='Enter' && (ev.target.id==='bg-card-amt'||ev.target.id==='bg-card-note')){ ev.preventDefault(); bgCardLog(); } if(ev.key==='Escape') bgCardClose(); };
}
function bgCardLog(){
  const cat=_bg.card; if(!cat) return;
  const a=parseFloat(document.getElementById('bg-card-amt')?.value)||0, note=(document.getElementById('bg-card-note')?.value||'').trim();
  if(!(a>0)){ const er=document.getElementById('bg-card-er'); if(er) er.textContent='Enter how much you spent, like 12.50.'; document.getElementById('bg-card-amt')?.focus(); return; }
  bgCardDoLog(cat, note?note.charAt(0).toUpperCase()+note.slice(1):bgShort(cat), a, 'jar');
}
function bgCardDoLog(cat,name,a,src){
  const before=(bgMonthStats().jars||[]).find(x=>x.cat===cat), S0=_bg.S||bgMonthStats();
  const k0=before?bgJarState(before,S0).k:'';
  if(!bmLog(cat,name,a,src)) return;
  const S=bgMonthStats(), j=S.jars.find(x=>x.cat===cat);
  if(j){ const s=bgJarState(j,S);
    _bg.cardFlash = s.k==='over' ? `Logged ${fmtC(a)}. This jar is now over. Tomorrow is a fresh day.`
      : s.k==='paid' ? `Logged ${fmtC(a)}. Paid for the month.`
      : (s.k==='fast' && k0!=='fast') ? `Logged ${fmtC(a)}. Now a little fast, so go easy here.`
      : s.fixed ? `Logged ${fmtC(a)}.` : `Logged ${fmtC(a)}. ${fmtW(j.left)} left, about ${fmtC(j.left/s.dl)} a day.`;
    bgCardRender(S); }
  setTimeout(()=>document.getElementById('bg-card-amt')?.focus({preventScroll:true}),30);
}
function bgCardGoal(dir){
  const b=(state.budgets||[]).find(x=>x.cat===_bg.card); if(!b) return;
  const step=b.goal>=500?25:b.goal>=100?10:5;
  b.goal=Math.max(step, Math.round((b.goal+dir*step)/step)*step);
  _bg.cardFlash=`Goal set to ${fmtW(b.goal)} a month.`;
  try{ QA.log('bg_goal_adj',{dir}); }catch(_){}
  save(); renderMonthly(); try{ renderDashboard(); }catch(_){}
}
// ── tap a jar to spend from it (older popup, no longer opened) ──
function bgPopOpen(j,hit,stage){
  bgPopClose();
  const left=bgDaysLeft(), pop=document.createElement('div'); pop.className='bg-pop'; pop.id='bg-pop'; pop.setAttribute('role','dialog'); pop.setAttribute('aria-label','Spend from '+j.cat);
  pop.innerHTML=`<h4>Spend from ${escHtml(bgShort(j.cat))}</h4><p>${j.over?`${fmtW(j.spent-j.goal)} over this month`:`${fmtC(j.left)} left${BM_FIXED.test(j.cat)?'':`, about ${fmtC(j.left/left)} a day`}`}</p>
    <input id="bg-pop-amt" type="number" inputmode="decimal" min="0" step="0.01" placeholder="Amount, like 12.50" aria-label="Amount">
    <input id="bg-pop-note" placeholder="What for? (optional)" aria-label="What it was for" autocomplete="off">
    <div class="er" id="bg-pop-er" role="alert"></div>
    <div class="r"><button type="button" class="go" onclick="bgPopGo('${escHtml(j.cat).replace(/'/g,"\\'")}')">Spend</button><button type="button" class="x" onclick="bgPopClose()" aria-label="Close">Close</button></div>`;
  stage.appendChild(pop);
  const W=stage.clientWidth, H=stage.clientHeight, pw=pop.offsetWidth, ph=pop.offsetHeight;
  let x=hit.x+hit.w/2-pw/2, y=hit.y+hit.h+6; if(y+ph>H-6) y=Math.max(6,hit.y-ph-6);
  pop.style.left=Math.max(8,Math.min(W-pw-8,x))+'px'; pop.style.top=Math.max(6,Math.min(H-ph-6,y))+'px';
  pop.addEventListener('click',ev=>ev.stopPropagation());
  pop.addEventListener('keydown',ev=>{ if(ev.key==='Enter'){ ev.preventDefault(); bgPopGo(j.cat); } if(ev.key==='Escape') bgPopClose(); });
  setTimeout(()=>document.getElementById('bg-pop-amt')?.focus({preventScroll:true}),30);
}
function bgPopClose(){ document.getElementById('bg-pop')?.remove(); }
function bgPopGo(cat){
  const a=parseFloat(document.getElementById('bg-pop-amt')?.value)||0, note=(document.getElementById('bg-pop-note')?.value||'').trim();
  if(!(a>0)){ const er=document.getElementById('bg-pop-er'); if(er) er.textContent='Enter how much you spent.'; return; }
  bgPopClose(); bmLog(cat, note?note.charAt(0).toUpperCase()+note.slice(1):cat, a, 'jar');
}
document.addEventListener('click',e=>{ const p=document.getElementById('bg-pop'); if(p && !p.contains(e.target) && !e.target.closest('#bg-stage')) bgPopClose(); });
// ── suggested goals ──
function bmGoalToolsRender(){
  const el=document.getElementById('bm-goal-tools'); if(!el) return;
  const ti=(state.income||[]).reduce((t,x)=>t+(+x.actual||0),0), last=bmLastMonth();
  el.innerHTML=(ti>0?'<button type="button" onclick="bmSuggestGoals()">Suggest goals from my income</button>':'')+(last?'<button type="button" onclick="bmUseLastMonth()">Use last month\'s spending</button>':'');
}
function bmLastMonth(){ const n=new Date(), m=(n.getMonth()+11)%12, y=n.getMonth()===0?n.getFullYear()-1:n.getFullYear(); const out={}; let any=false;
  (state.yearly||[]).forEach(r=>{ if(r.type==='Expense' && (r.year||y)===y){ const v=+(r.monthly||[])[m]||0; if(v>0){ out[r.cat]=(out[r.cat]||0)+v; any=true; } } }); return any?out:null; }
const BM_SPLIT={rent:0.30, food:0.12, utilities:0.05, transport:0.10, fun:0.05, shopping:0.05, insurance:0.04, debt:0.10, other:0.04};
function bmFillGoals(fn,msg){ (state.budgets||[]).forEach((b,i)=>{ const inp=document.getElementById('bg-'+i); if(!inp) return; const v=fn(b); if(v>0){ inp.value=Math.round(v/5)*5; inp.style.outline='2px solid rgba(74,222,128,0.6)'; setTimeout(()=>{ inp.style.outline=''; },1800); } }); showToast(msg); }
function bmSuggestGoals(){ const ti=(state.income||[]).reduce((t,x)=>t+(+x.actual||0),0); try{ QA.log('bm_goal_suggest',{}); }catch(e){}
  bmFillGoals(b=>{ const k=Object.keys(QL_CANON).find(c=>QL_CANON[c].test(b.cat)); return k?ti*(BM_SPLIT[k]||0):0; }, '<strong>Goals filled in.</strong> They leave about 15% of your income for saving. Change any that do not fit, then tap Save goals.'); }
function bmUseLastMonth(){ const L=bmLastMonth()||{}; try{ QA.log('bm_goal_lastmonth',{}); }catch(e){}
  bmFillGoals(b=>L[b.cat]||0, '<strong>Filled in from last month.</strong> Change any that do not fit, then tap Save goals.'); }
// ══ Import from your bank: a CSV file, read on this device ══
function impOpen(){ try{ QA.log('imp_open',{}); }catch(e){} document.getElementById('imp-file')?.click(); }
function impSplit(text){
  const first=(text.split(/\r?\n/)[0]||''), d=first.includes('\t')?'\t':(first.split(';').length>first.split(',').length)?';':',';
  const rows=[]; let row=[], cur='', q=false;
  for(let i=0;i<text.length;i++){ const c=text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){ cur+='"'; i++; } else q=false; } else cur+=c; }
    else if(c==='"') q=true; else if(c===d){ row.push(cur); cur=''; }
    else if(c==='\n'||c==='\r'){ if(c==='\r'&&text[i+1]==='\n') i++; row.push(cur); rows.push(row); row=[]; cur=''; }
    else cur+=c; }
  if(cur!==''||row.length){ row.push(cur); rows.push(row); }
  return rows.map(r=>r.map(x=>x.trim())).filter(r=>r.some(Boolean));
}
const IMP_MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
function impDateRaw(s){ s=String(s||'').trim(); let m;
  if((m=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))) return {y:+m[1],a:+m[2],b:+m[3],iso:true};
  if((m=s.match(/^((?:19|20)\d\d)(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])$/))) return {y:+m[1],a:+m[2],b:+m[3],iso:true};
  if((m=s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})/))) return {y:+m[3]<100?2000+(+m[3]):+m[3],a:+m[1],b:+m[2]};
  if((m=s.match(/^([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})/))&&IMP_MON[m[1].toLowerCase()]) return {y:+m[3],a:IMP_MON[m[1].toLowerCase()],b:+m[2],iso:true};
  if((m=s.match(/^(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{4})/))&&IMP_MON[m[2].toLowerCase()]) return {y:+m[3],a:IMP_MON[m[2].toLowerCase()],b:+m[1],iso:true};
  return null; }
function impNum(s){ s=String(s||'').trim(); if(!s) return null; const neg=/^\(.*\)$/.test(s)||/-/.test(s)||/\bDR\b/i.test(s); const v=parseFloat(s.replace(/[^0-9.]/g,'')); return isFinite(v)?(neg?-v:v):null; }
function impClean(n){ n=String(n).replace(/^\s*\[[A-Z]{2}\]\s*/,'').replace(/#\s?\d+/g,'').replace(/\b\d{4,}\b/g,'').replace(/\b(ON|QC|BC|AB|MB|SK|NS|NB|NL|PE|YT|NT|NU)\s*$/,'').replace(/\s+,/g,',').replace(/\s+/g,' ').replace(/^[\s,]+|[\s,]+$/g,'').trim();
  if(n===n.toUpperCase()) n=n.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase()).replace(/\.(Ca|Com|Net)\b/g,m=>m.toLowerCase()); return n.slice(0,60)||'Bank purchase'; }
function impRead(text){
  let rows=impSplit(text); { const w=Math.max(...rows.map(r=>r.length)); if(w>=3){ let k=0; while(k<rows.length-1 && rows[k].length<3) k++; rows=rows.slice(k); } }
  if(!rows.length || (rows.length<2 && !rows[0].some(c=>impDateRaw(c)))) return {err:'That file looks empty.'};
  const hasHeader=!rows[0].some(c=>impDateRaw(c)) && rows[0].filter(c=>/[a-z]/i.test(c)).length>=2;
  const head=hasHeader?rows[0].map(h=>h.toLowerCase()):[], data=hasHeader?rows.slice(1):rows, nc=Math.max(...data.map(r=>r.length));
  const col=i=>data.map(r=>r[i]||'');
  const dateScore=i=>col(i).filter(v=>impDateRaw(v)).length/data.length;
  let dc=-1, best=0; for(let i=0;i<nc;i++){ const s0=dateScore(i); if(s0>best){ best=s0; dc=i; } }
  if(dc<0 || best<0.6) return {err:'Could not find a date column. Try the CSV download from your bank\'s website.'};
  const numish=i=>col(i).filter(v=>v==='' || impNum(v)!==null && !/[a-z]{3,}/i.test(v)).length/data.length, filled=i=>col(i).filter(v=>v!=='').length/data.length;
  const isNum=i=>i!==dc && numish(i)>0.9 && col(i).some(v=>impNum(v)!==null);
  let deb=-1, cre=-1, amt=-1;
  head.forEach((h,i)=>{ if(i===dc) return; if(/debit|withdraw|paid out|money out|charge/.test(h)&&deb<0) deb=i; else if(/credit|deposit|paid in|money in/.test(h)&&!/card/.test(h)&&cre<0) cre=i; else if(/amount|cad\$|^cad|\$/.test(h)&&amt<0 && !/usd/.test(h)) amt=i; });
  const nums=[]; for(let i=0;i<nc;i++) if(isNum(i)) nums.push(i);
  if(deb<0 && amt<0){ const sparse=nums.filter(i=>filled(i)<0.98); if(sparse.length>=2){ deb=sparse[0]; cre=sparse[1]; } else if(nums.length) amt=nums[0]; }
  // description: the text column with the most different values
  let dsc=-1, var0=-1;
  for(let i=0;i<nc;i++){ if(i===dc||i===deb||i===cre||i===amt||nums.includes(i)||dateScore(i)>0.6) continue; const v=col(i).filter(x=>/[a-z]/i.test(x)); const u=new Set(v).size; if(v.length/data.length>0.5 && u>var0){ var0=u; dsc=i; } }
  const d2=head.findIndex(h=>/description 2|memo|details/.test(h));
  // M/D or D/M
  const raws=col(dc).map(impDateRaw).filter(Boolean), dm=raws.some(r=>!r.iso && r.a>12), md=raws.some(r=>!r.iso && r.b>12);
  const toIso=r=>{ const mo=r.iso?r.a:(dm&&!md?r.b:r.a), dy=r.iso?r.b:(dm&&!md?r.a:r.b); return r.y+'-'+String(mo).padStart(2,'0')+'-'+String(dy).padStart(2,'0'); };
  const amtVals=amt>=0?data.map(r=>impNum(r[amt])).filter(v=>v!==null):[], hasNeg=amtVals.some(v=>v<0), hasPos=amtVals.some(v=>v>0), posSpend=amtVals.filter(v=>v>0).length>amtVals.filter(v=>v<0).length;
  const out=[];
  data.forEach(r=>{ const dr=impDateRaw(r[dc]); if(!dr) return; let spend=0;
    if(deb>=0){ const v=impNum(r[deb]); spend=v?Math.abs(v):0; if(!spend && cre>=0) return; }
    else if(amt>=0){ const v=impNum(r[amt]); if(v===null) return; spend = hasNeg&&hasPos ? (posSpend?(v>0?v:0):(v<0?-v:0)) : Math.abs(v); }
    if(!(spend>0)) return;
    const raw=[dsc>=0?r[dsc]:'', d2>=0&&d2!==dsc?r[d2]:''].filter(Boolean).join(' ');
    out.push({d:toIso(dr), name:impClean(raw), amt:Math.round(spend*100)/100, raw});
  });
  if(!out.length) return {err:'No spending found in that file.'};
  return {rows:out};
}
let _imp=null;
function impFile(input){
  const f=input.files&&input.files[0]; input.value=''; if(!f) return;
  if(f.size>3e6){ showToast('That file is too big. Download one month at a time.'); return; }
  const rd=new FileReader();
  rd.onload=()=>impLoad(String(rd.result||''),'file');
  rd.readAsText(f);
}
function impLoad(text,src){
  { let R; try{ R=impRead(text); if(R.err && src==='paste') R=impReadLines(text); }catch(e){ R={err:'Could not read that.'}; }
    if(R.err){ try{ QA.log('imp_fail',{src}); }catch(e){} showToast(src==='paste'?`<strong>Could not find purchases in that text.</strong> Copy the list of transactions with their dates and amounts, then paste again.`:`<strong>${R.err}</strong> Your bank's website usually has a "Download transactions" button that makes a CSV file. <a href="/download-bank-transactions-csv/" target="_blank" rel="noopener">Steps for each bank</a>`); return; }
    const mk=bmToday().slice(0,7), now=R.rows.filter(x=>x.d.slice(0,7)===mk), older=R.rows.length-now.length;
    if(!now.length){ showToast(`<strong>Nothing from this month in that file.</strong> It has ${R.rows.length} older transaction${R.rows.length===1?'':'s'}. The budget is for this month, so download this month's.`); return; }
    const seen=(state.expenses||[]);
    _imp={older, rows:now.sort((a,b)=>a.d<b.d?-1:1).map(x=>{ const dup=seen.some(e=>e.d===x.d && Math.abs(e.actual-x.amt)<0.01); const skip=/payment.*thank|thank you|transfer|tfr|e-?transfer|interac|deposit|refund/i.test(x.raw);
      return {...x, cat:qlGuess(x.name), on:!dup && !skip, note:dup?'Already logged':skip?'Looks like a transfer or payment':''}; })};
    try{ QA.log('imp_read',{n:_imp.rows.length, src}); }catch(e){}
    impShow();
  }
}
function impShow(){
  document.getElementById('imp-ov')?.remove();
  const R=_imp, cats=qlCats(), on=R.rows.filter(x=>x.on), tot=on.reduce((t,x)=>t+x.amt,0);
  const ov=document.createElement('div'); ov.className='imp-ov'; ov.id='imp-ov';
  ov.innerHTML=`<div class="imp-box" role="dialog" aria-modal="true" aria-labelledby="imp-t">
    <div class="imp-head"><h3 id="imp-t">Review before importing</h3><p>${R.rows.length} purchase${R.rows.length===1?'':'s'} from this month. Check the categories, untick anything that is not spending.${R.older?` ${R.older} older one${R.older===1?' was':'s were'} left out.`:''} The file was read on your device and is not uploaded.</p></div>
    <div class="imp-list">${R.rows.map((x,i)=>`<div class="imp-row${x.on?'':' off'}" id="imp-r${i}"><input type="checkbox" ${x.on?'checked':''} aria-label="Import ${escHtml(x.name)}" onchange="impTog(${i},this.checked)">
      <div class="n">${escHtml(x.name)}<small>${bmDayLabel(x.d)}${x.note?`, ${x.note}`:''}</small></div><div class="a">${fmtC(x.amt)}</div>
      <select aria-label="Category for ${escHtml(x.name)}" onchange="impCat(${i},this.value)">${cats.map(c=>`<option${c===x.cat?' selected':''}>${escHtml(c)}</option>`).join('')}</select></div>`).join('')}</div>
    <div class="imp-foot"><button type="button" class="x" onclick="impClose()">Cancel</button><button type="button" class="go" id="imp-go" onclick="impGo()">Import ${on.length} (${fmtW(tot)})</button></div></div>`;
  ov.addEventListener('click',e=>{ if(e.target===ov) impClose(); });
  document.body.appendChild(ov); document.getElementById('imp-go')?.focus();
}
function impTog(i,v){ _imp.rows[i].on=v; document.getElementById('imp-r'+i)?.classList.toggle('off',!v); impFoot(); }
function impCat(i,v){ const x=_imp.rows[i]; x.cat=v; (state.catMap=state.catMap||{})[qlKey(x.name)]=v;
  _imp.rows.forEach((y,j)=>{ if(j!==i && qlKey(y.name)===qlKey(x.name)){ y.cat=v; const s2=document.querySelector(`#imp-r${j} select`); if(s2) s2.value=v; } }); }
function impFoot(){ const on=_imp.rows.filter(x=>x.on), b=document.getElementById('imp-go'); if(b) b.textContent=`Import ${on.length} (${fmtW(on.reduce((t,x)=>t+x.amt,0))})`; }
function impClose(){ document.getElementById('imp-ov')?.remove(); _imp=null; }
function impGo(){
  const on=(_imp&&_imp.rows||[]).filter(x=>x.on); if(!on.length){ impClose(); return; }
  const snap=bmSnap();
  on.forEach(x=>{ state.expenses.push({cat:x.cat, name:x.name, actual:x.amt, d:x.d, imp:true}); qlRemember(x.name,x.cat,x.amt); });
  try{ QA.log('imp_done',{n:on.length}); qaAct('c','csv_import_done'); }catch(e){}
  recordActivity(); impClose(); save(); renderMonthly(); try{ renderDashboard(); }catch(e){}
  bmUndoOffer(`<strong>Imported ${on.length} purchase${on.length===1?'':'s'}</strong> (${fmt(on.reduce((t,x)=>t+x.amt,0))}).`, snap);
}

// ══ Coming back: today, this week, last month ══
function bmYesterday(){ const y=new Date(); y.setDate(y.getDate()-1); return y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0'); }
function bmDayHasLog(d){ return (state.expenses||[]).some(e=>e.d===d) || (state.noSpendDays||[]).includes(d); }
// counting a day you fill in late (only ever yesterday) toward your streak
function bmCreditDay(d){
  ensureEngagementFields(); const last=state.lastActivityDate, today=todayStr();
  if(d!==bmYesterday() || last===d || last===today) return;
  state.streakCount = last && dayDiff(last,d)===1 ? (state.streakCount||0)+1 : 1;
  state.lastActivityDate=d; if(state.streakCount>(state.longestStreak||0)) state.longestStreak=state.streakCount;
}
function bmNoSpend(which){
  if(which==='yesterday'){ const y=bmYesterday(); if(!state.noSpendDays.includes(y)) state.noSpendDays.push(y); bmCreditDay(y);
    try{ QA.log('bm_catchup',{kind:'nospend'}); }catch(e){} save(); renderStreak(); renderMonthly(); showToast('<strong>Yesterday is filled in.</strong> A day with no spending counts too.'); return; }
  try{ QA.log('bm_nospend',{}); }catch(e){}
  _bg.cheer=1; markNoSpendDay(); renderMonthly();
}
function bmLogFor(which){
  const inp=document.getElementById('ql-in'); if(!inp) return;
  _ql.d = which==='yesterday' ? bmYesterday() : null;
  inp.placeholder = which==='yesterday' ? 'What did you spend yesterday? Coffee 4.50' : 'Coffee 4.50';
  inp.scrollIntoView({block:'center',behavior:'smooth'}); setTimeout(()=>inp.focus(),250); qlPreview();
}
function bmTodayRender(){
  const el=document.getElementById('bm-today'); if(!el) return;
  ensureEngagementFields();
  const s=currentStreak(), sh=state.shields||0, today=todayStr(), y=bmYesterday(), logged=loggedToday();
  const shield=sh?`<span class="bmt-shield" title="Streak shields keep your streak alive if you miss a day"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/></svg>${sh} shield${sh===1?'':'s'}</span>`:'';
  const flame=`<div class="bmt-flame${s?'':' off'}" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M12.6 2.2c.4 3-1 4.7-2.5 6.4C8.6 10.3 7 12 7 14.8 7 18 9.3 21 12.2 21c3.2 0 5.3-2.6 5.3-5.8 0-2.4-1.1-4-2.2-5.3-.2 1.2-.8 2.2-1.7 2.8.5-3.6-.3-7.3-1-9.5z"/></svg></div>`;
  // yesterday can be filled in late, if the month has started and the account existed then
  const startD=currentUser&&currentUser.createdAt?String(currentUser.createdAt).slice(0,10):'';
  const canCatch = !currentUser?.isDemo && !bmDayHasLog(y) && y.slice(0,7)===today.slice(0,7) && (!startD || y>=startD) && (state.expenses||[]).length+(state.noSpendDays||[]).length>0;
  if(logged && !canCatch){
    el.innerHTML=`<div class="bm-today done">${flame}<div class="bmt-main"><b>${s} day streak</b>${shield}<div>Today is counted.${state.longestStreak>s?` Your best is ${state.longestStreak}.`:''}</div></div></div>`; return; }
  el.innerHTML=`<div class="bm-today">${flame}
    <div class="bmt-main"><b>${logged?`${s} day streak`:s?`Keep your ${s} day streak`:'Start a streak today'}</b>${shield}<div>${logged?'Today is counted.':'Nothing logged today yet. Even a day with no spending counts.'}</div></div>
    ${logged?'':`<div class="bmt-acts"><button type="button" class="pri" onclick="bmNoSpend()">I spent nothing today</button><button type="button" class="sec" onclick="bmLogFor('today')">Log something</button></div>`}
    ${canCatch?`<div class="bmt-catch"><span>Yesterday is empty.</span><button type="button" onclick="bmNoSpend('yesterday')">Nothing yesterday</button><button type="button" onclick="bmLogFor('yesterday')">Log for yesterday</button></div>`:''}
  </div>`;
}
// last week in four lines, once a week
function bmWeekRange(){ const n=new Date(); n.setHours(12,0,0,0); const mon=new Date(n); mon.setDate(n.getDate()-((n.getDay()+6)%7)); const a=new Date(mon); a.setDate(mon.getDate()-7); const b=new Date(mon); b.setDate(mon.getDate()-1);
  const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); return {a:iso(a), b:iso(b), A:a, B:b}; }
function bmWeekRender(){
  const el=document.getElementById('bm-week'); if(!el) return;
  const W=bmWeekRange(); if(state.weekSeen===W.a){ el.innerHTML=''; return; }
  const inW=d=>d && d>=W.a && d<=W.b, ev=(state.expenses||[]).filter(e=>inW(e.d) && !BM_FIXED.test(e.cat));
  const days=new Set([...(state.expenses||[]).filter(e=>inW(e.d)).map(e=>e.d), ...(state.noSpendDays||[]).filter(inW)]).size;
  if(!days){ el.innerHTML=''; return; }
  const tot=ev.reduce((t,e)=>t+e.actual,0), byCat={}; ev.forEach(e=>{ byCat[e.cat]=(byCat[e.cat]||0)+e.actual; });
  const big=Object.entries(byCat).sort((a,b)=>b[1]-a[1])[0];
  const n=new Date(), dim=new Date(n.getFullYear(),n.getMonth()+1,0).getDate(); let evGoal=0; (state.budgets||[]).forEach(b=>{ if(b.goal>0 && !BM_FIXED.test(b.cat)) evGoal+=b.goal; });
  const plan=evGoal/dim*7, diff=tot-plan;
  const fmtD=d=>d.toLocaleDateString('en-CA',{month:'short',day:'numeric'});
  el.innerHTML=`<div class="bm-week" role="region" aria-label="Last week">
    <h4>Your week, ${fmtD(W.A)} to ${fmtD(W.B)}</h4>
    <p><b>${fmtW(tot)}</b> on everyday spending, about ${fmtC(tot/7)} a day.${evGoal>0?` ${Math.abs(diff)<5?'Right on your plan.':diff>0?`That is <b>${fmtW(diff)} over</b> your plan of ${fmtW(plan)}.`:`That is <b>${fmtW(-diff)} under</b> your plan of ${fmtW(plan)}.`}`:''}</p>
    <p>You checked in on <b>${days} of 7</b> days.${big?` Most went to ${escHtml(big[0])} (${fmtW(big[1])}).`:''}</p>
    <div class="r"><button type="button" class="pri" onclick="bmWeekDone()">Got it</button>${typeof coachAllowed==='function'&&coachAllowed()?`<button type="button" onclick="bmWeekDone(true)">Ask the coach about my week</button>`:''}</div></div>`;
}
function bmWeekDone(ask){ state.weekSeen=bmWeekRange().a; try{ QA.log('bm_week',{ask:!!ask}); }catch(e){} save(); bmWeekRender();
  if(ask) askCoach('Look at what I spent last week compared with my plan. In plain words, what went well and what is one thing to change this week?','week'); }
// a few months side by side, so this month has a story
function bmHistHtml(te,tg){
  const n=new Date(), cols=[];
  for(let i=5;i>=1;i--){ const d=new Date(n.getFullYear(),n.getMonth()-i,1), y=d.getFullYear(), m=d.getMonth();
    const v=(state.yearly||[]).filter(r=>r.type==='Expense' && (r.year||n.getFullYear())===y).reduce((t,r)=>t+(+(r.monthly||[])[m]||0),0);
    if(v>0) cols.push({l:d.toLocaleDateString('en-CA',{month:'short'}), v}); }
  if(!cols.length) return '';
  cols.push({l:'Now', v:te, now:true});
  const max=Math.max(tg, ...cols.map(c=>c.v), 1);
  return `<div class="bmh-hist"><div class="bmh-hist-l">Your months${tg>0?`, against goals of ${fmtW(tg)}`:''}</div>
    <div class="bmh-hist-bars" role="img" aria-label="${cols.map(c=>`${c.l}: ${fmtW(c.v)}`).join(', ')}">${cols.map(c=>`<div title="${c.l}: ${fmtW(c.v)}"><i class="${c.now?'now':tg>0?(c.v<=tg?'ok':'ov'):''}" style="height:${Math.max(4,c.v/max*40).toFixed(1)}px"></i>${c.l}</div>`).join('')}</div></div>`;
}
// month wrap-up
function bmWrapMaybe(){ const w=state.wrap; if(!w || w.seen || window._lpSandbox || !currentUser || currentUser.isDemo || document.getElementById('wrap-ov') || window._wrapShown) return; window._wrapShown=true; setTimeout(bmWrapShow, 900); }
function bmWrapShow(){
  const w=state.wrap; if(!w) return;
  document.getElementById('wrap-ov')?.remove();
  const ov=document.createElement('div'); ov.className='imp-ov'; ov.id='wrap-ov';
  const vs = w.prevTe>0 ? (w.te<=w.prevTe?`${fmtW(w.prevTe-w.te)} less than the month before`:`${fmtW(w.te-w.prevTe)} more than the month before`) : '';
  const head = w.tier ? `You earned a ${w.tier} trophy.` : w.tg>0 && w.te>w.tg ? 'A tough one. Next month starts fresh.' : 'Here is how it went.';
  ov.innerHTML=`<div class="imp-box" role="dialog" aria-modal="true" aria-labelledby="wrap-t">
    <div class="wrap-hero"><canvas id="wrap-cv" width="128" height="144" aria-hidden="true"></canvas><div><h3 id="wrap-t">${escHtml(w.name)}, wrapped</h3><p>${head}</p></div></div>
    <div class="wrap-list">
      <div><span>Spent</span><b>${fmtW(w.te)}${w.tg>0?` of ${fmtW(w.tg)}`:''}</b></div>
      ${w.ti>0?`<div><span>${w.net>=0?'Saved':'Spent more than you earned'}</span><b>${fmtW(Math.abs(w.net))}${w.net>=0?`, ${Math.round(w.sr*100)}% of income`:''}</b></div>`:''}
      ${w.top.length?`<div><span>Most went to</span><b>${w.top.map(([c,v])=>`${escHtml(bgShort(c))} ${fmtW(v)}`).join(', ')}</b></div>`:''}
      ${vs?`<div><span>Compared with before</span><b>${vs}</b></div>`:''}
      <div><span>Things logged</span><b>${w.n}</b></div>
    </div>
    ${w.net>0 ? swHtml(w.mk, w.net, 'wrap') : ''}
    <div class="imp-foot"><button type="button" class="x" onclick="bmWrapClose(true)">Adjust my goals</button><button type="button" class="go" onclick="bmWrapClose()">Keep my goals for ${escHtml(w.next||'this month')}</button></div></div>`;
  document.body.appendChild(ov);
  try{ const c=document.getElementById('wrap-cv').getContext('2d'); c.scale(2,2); if(w.tier) bgCup(c,32,66,3.4,w.tier); else document.getElementById('wrap-cv').style.display='none'; }catch(e){}
  try{ QA.log('bm_wrap',{tier:w.tier||''}); }catch(e){}
}
function bmWrapClose(adjust){ if(state.wrap) state.wrap.seen=true; save(); document.getElementById('wrap-ov')?.remove();
  if(adjust){ const st=document.getElementById('bm-setup'); if(st){ st.classList.add('open'); st.scrollIntoView({behavior:'smooth',block:'start'}); } } }

function toggleBudgetCat(el){
  const card=el.closest('.bm-cat');
  const cat=card.getAttribute('data-cat');
  card.classList.toggle('open');
  window._bmOpenCats[cat]=card.classList.contains('open');
}
function toggleBudgetSetup(){ document.getElementById('bm-setup').classList.toggle('open'); }
function toggleYearGlance(){ document.getElementById('bm-year').classList.toggle('open'); }

function addMonthlyEntry(){}

// ══════════════════════════════════════════
// YEARLY BUDGET
// ══════════════════════════════════════════
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function addYearlyEntry(){ document.getElementById('yearly-entry-form').style.display='block'; }
function saveYearlyEntry(){
  const cat=document.getElementById('yr-cat').value.trim();
  const type=document.getElementById('yr-type').value;
  const amt=parseFloat(document.getElementById('yr-amt').value)||0;
  if(!cat) return;
  state.yearly.push({cat, type, year: new Date().getFullYear(), monthly:Array(12).fill(amt)});
  document.getElementById('yearly-entry-form').style.display='none';
  document.getElementById('yr-cat').value='';
  document.getElementById('yr-amt').value='';
  save(); renderYearly();
}

function removeYearly(i){ const r=state.yearly[i]; if(!r) return; const snap=bmSnap(); state.yearly.splice(i,1); save(); renderYearly(); bmUndoOffer(`<strong>Removed the ${escHtml(r.cat)} row.</strong>`, snap); }

function renderYearly(){
  // Only render when the Budget/Monthly page is active
  if(!document.getElementById('page-monthly')?.classList.contains('active')) return;
  const currentYear = new Date().getFullYear();

  const yearsPresent = [...new Set(state.yearly.map(r=>r.year||currentYear))].sort((a,b)=>b-a);
  if(!yearsPresent.includes(currentYear)) yearsPresent.unshift(currentYear);

  const filterEl = document.getElementById('yr-filter');
  if(filterEl){
    const selectedYear = parseInt(filterEl.value)||currentYear;
    filterEl.innerHTML = yearsPresent.map(y=>`<option value="${y}" ${y===selectedYear?'selected':''}>${y}</option>`).join('');
  }
  const activeYear = parseInt(document.getElementById('yr-filter')?.value||currentYear);
  const visibleRows = state.yearly.filter(r=>(r.year||currentYear)===activeYear);

  const tbody=document.getElementById('yearly-body');
  const groups={Income:[],Investment:[],Expense:[]};
  visibleRows.forEach(r=>{ if(groups[r.type]) groups[r.type].push(r); });

  const cell=(v)=> v ? v.toLocaleString('en-CA') : '<span style="color:var(--muted);opacity:0.5">n/a</span>';

  let html='';
  Object.entries(groups).forEach(([type,rows])=>{
    if(!rows.length) return;
    html+=`<tr class="group-label"><td colspan="14">${type}</td></tr>`;
    rows.forEach(r=>{
      const total=r.monthly.reduce((s,x)=>s+x,0);
      const ri=state.yearly.indexOf(r);
      html+=`<tr>
        <td>${escHtml(r.cat)} <button class="bm-yeardelete" onclick="removeYearly(${ri})" title="Remove row">✕</button></td>
        ${r.monthly.map((v,mi)=>`<td contenteditable="true" onblur="updateYearly(${ri},${mi},this.textContent)">${cell(v)}</td>`).join('')}
        <td class="total">${fmtW(total)}</td>
      </tr>`;
    });
  });

  if(visibleRows.length){
    const incTotals=Array(12).fill(0), expTotals=Array(12).fill(0);
    visibleRows.forEach(r=>{
      r.monthly.forEach((v,i)=>{
        if(r.type==='Income') incTotals[i]+=v;
        else expTotals[i]+=v;
      });
    });
    html+=`<tr class="net-row">
      <td>Net savings</td>
      ${incTotals.map((v,i)=>{const n=v-expTotals[i];return `<td class="${n>=0?'posnum':'negnum'}">${n.toLocaleString('en-CA')}</td>`;}).join('')}
      <td class="total ${incTotals.reduce((s,v,i)=>s+(v-expTotals[i]),0)>=0?'posnum':'negnum'}">${fmtW(incTotals.reduce((s,v,i)=>s+(v-expTotals[i]),0))}</td>
    </tr>`;
  }

  tbody.innerHTML = html || '<tr><td colspan="14" style="text-align:center;padding:2rem;color:var(--muted)">No data for this year yet. Your monthly totals are archived here automatically at month end.</td></tr>';

  // Stats
  const totalInc=visibleRows.filter(r=>r.type==='Income').reduce((s,r)=>s+r.monthly.reduce((a,b)=>a+b,0),0);
  const totalExp=visibleRows.filter(r=>r.type!=='Income').reduce((s,r)=>s+r.monthly.reduce((a,b)=>a+b,0),0);
  const savRate=totalInc>0?((totalInc-totalExp)/totalInc*100).toFixed(0):0;
  document.getElementById('yearly-stats').innerHTML=[
    ['Annual income',fmtW(totalInc),''],
    ['Annual expenses',fmtW(totalExp),''],
    ['Annual savings',fmtW(totalInc-totalExp),(totalInc-totalExp)>=0?'pos':'neg'],
    ['Savings rate',savRate+'%',savRate>=20?'pos':savRate>=10?'':'neg'],
  ].map(([l,v,c])=>`<div class="bm-yearstat"><div class="bm-yearstat-label">${l}</div><div class="bm-yearstat-val ${c}">${v}</div></div>`).join('');
}

function updateYearly(ri,mi,val){ state.yearly[ri].monthly[mi]=parseFloat(val)||0; save(); renderYearly(); }

// ══════════════════════════════════════════
// DEBT
// ══════════════════════════════════════════
function saveDebt(){
  const $=id=>document.getElementById(id), err=$('d-err');
  const fail=(msg,id)=>{ if(err) err.textContent=msg; try{ $(id).focus(); }catch(e){} };
  const num=id=>{ const raw=String($(id).value).replace(/[, $%]/g,'').trim(); return raw==='' ? null : Number(raw); };
  const name=$('d-name').value.trim(), type=$('d-type').value, balance=num('d-balance'), min=num('d-min'), rate=num('d-rate');
  // the same limits the plan and the server use: a balance above $0, a minimum of $0 or more, a rate from 0% to 100%
  if(!name) return fail('Give this debt a name, for example TD Visa.','d-name');
  if(balance===null || !Number.isFinite(balance) || !(dtR2(balance)>0)) return fail('Type the balance you owe. It has to be more than $0.','d-balance');
  if(balance>DT_MAX_BAL) return fail('That balance looks too big. Please check the number.','d-balance');
  if(min!==null && (!Number.isFinite(min) || min<0 || min>DT_MAX_MIN)) return fail('The minimum payment has to be $0 or more. Leave it blank if there is none.','d-min');
  if(rate!==null && (!Number.isFinite(rate) || rate<0 || rate>DT_MAX_RATE)) return fail('The interest rate has to be between 0% and 100%. For 19.99%, type 19.99.','d-rate');
  if(err) err.textContent='';
  const b=dtR2(balance);
  dtFreshStart();
  state.debts.push({name, type, balance:b, origBalance:b, min:dtR2(min||0), rate:rate||0});
  document.getElementById('debt-form').style.display='none';
  ['d-name','d-balance','d-min','d-rate'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('d-type').value='credit_card';
  save(); renderDebt();
  wtAutoAdvance(5);
}

function showDebtPayment(i){
  state.debts.forEach((_,j)=>{
    const f = document.getElementById('debt-payment-form-'+j);
    if(f && j!==i) f.style.display='none';
  });
  const form = document.getElementById('debt-payment-form-'+i);
  if(form){
    const isOpen = form.style.display !== 'none';
    form.style.display = isOpen ? 'none' : 'block';
    if(!isOpen) setTimeout(()=>document.getElementById('debt-pay-amt-'+i)?.focus(), 50);
  }
}

function applyDebtTransaction(i, type){
  const amtEl  = document.getElementById('debt-pay-amt-'+i);
  const errEl  = document.getElementById('debt-pay-error-'+i);
  const amount = dtR2(parseFloat(amtEl?.value)||0);
  const debt   = state.debts[i];
  if(!debt) return;
  if(!amount || amount <= 0){ errEl.textContent='Enter an amount.'; return; }
  let res=null;
  if(type === 'payment'){
    if(dtStale(debt)){ dtStaleAsk(i, amount); return; }      // out of date: ask for the statement first, never guess silently
    const int=dtPendingInt(debt), owed=dtR2(dtRaw(debt)+int);
    if(amount > owed+0.004){
      errEl.textContent = int>0 ? `That is more than you owe. ${fmtPlain(owed)} clears this debt, counting about ${fmtPlain(int)} of estimated interest for this month.` : `That is more than the balance of ${fmtPlain(owed)}.`; return;
    }
    res = dtPay(debt, amount); if(!res) return;
  } else {
    if(amount > DT_MAX_BAL){ errEl.textContent='That amount looks too big. Please check the number.'; return; }
    debt.balance = dtR2(dtRaw(debt) + amount);      // the stored number itself, never the capped one
    if(!debt.origBalance || debt.balance > debt.origBalance) debt.origBalance = debt.balance;
    if(!debt.transactions) debt.transactions = [];
    debt.transactions.unshift({ type, amount, date: dpTodayIso(), balance: debt.balance });
    if(debt.transactions.length > 20) debt.transactions = debt.transactions.slice(0,20);
  }

  // Close form and clear
  errEl.textContent='';
  amtEl.value='';
  document.getElementById('debt-payment-form-'+i).style.display='none';

  if(type === 'payment'){ dtAfterPay(debt, res); return; }
  showToast(` Charge of ${fmt(amount)} added. New balance: ${fmt(debt.balance)}.${dtOverCap(debt)?' That is above $100,000,000, so the plan counts it as $100,000,000.':''}`);
  save(); renderDebt(); renderDashboard();
}

// A paid-off debt can leave the list, but the payment it freed stays in the plan while other debts remain.
function removeDebt(i){
  const d=state.debts[i]; if(!d) return;
  if(dtBal(d)>0){ dtRemoveAsk(i); return; }     // still owes money: ask "Did you pay this off?" first, and say what happens to the date
  const f=dtFreedOf(d);
  if(f>0 && state.debts.some((x,k)=>k!==i && dtBal(x)>0)) state.debtFreed=dtR2(dtClamp(state.debtFreed,0,DT_MAX_MIN)+f);
  state.debts.splice(i,1); save(); renderDebt(); renderDashboard();
}

// ── Debt math helpers ────────────────────
function monthlyInterest(balance, rate){ return balance * (rate / 100 / 12); }

function calcPayoffFull(balance, min, rate){
  // Returns { months, totalInterest, canPayOff, monthlyInterestCost }
  const mr = rate / 100 / 12;
  const monthlyInt = balance * mr;
  if(!min || min <= 0) return { months:Infinity, totalInterest:Infinity, canPayOff:false, monthlyInterestCost:monthlyInt };
  if(min <= monthlyInt) return { months:Infinity, totalInterest:Infinity, canPayOff:false, monthlyInterestCost:monthlyInt };
  let b = balance, months = 0, totalInt = 0;
  while(b > 0.01 && months < 600){
    const interest = b * mr;
    totalInt += interest;
    b = b + interest - min;
    months++;
  }
  return { months, totalInterest: totalInt, canPayOff: months < 600, monthlyInterestCost: monthlyInt };
}

function calcSavingsWithExtra(balance, min, rate, extraPerMonth){
  const r1 = calcPayoffFull(balance, min, rate);
  const r2 = calcPayoffFull(balance, min + extraPerMonth, rate);
  return {
    baseMonths: r1.months,
    baseInterest: r1.totalInterest,
    extraMonths: r2.months,
    extraInterest: r2.totalInterest,
    monthsSaved: r1.months - r2.months,
    interestSaved: r1.totalInterest - r2.totalInterest,
  };
}

function buildPayoffChart(balance, min, rate, debtId){
  const mr = rate / 100 / 12;
  if(!min || min <= balance * mr) return '';
  const points = [];
  let b = balance;
  while(b > 0.01 && points.length < 120){
    points.push(b);
    b = Math.max(0, b + b*mr - min);
  }
  points.push(0);
  const maxB = balance;
  const w = 100, h = 48;
  const pts = points.map((v,i)=>`${(i/(points.length-1)*w).toFixed(1)},${(h - v/maxB*h).toFixed(1)}`).join(' ');
  const months = points.length - 1;
  const label = months >= 12 ? `${Math.floor(months/12)}y ${months%12}m` : `${months}mo`;
  return `<div style="margin-top:0.8rem">
    <div style="font-size:0.75rem;color:var(--muted);margin-bottom:0.4rem">Balance over time · paid off in ${label}</div>
    <svg viewBox="0 0 100 ${h}" preserveAspectRatio="none" style="width:100%;height:${h}px;display:block">
      <defs>
        <linearGradient id="dg${debtId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(74,222,128,0.3)"/>
          <stop offset="100%" stop-color="rgba(74,222,128,0)"/>
        </linearGradient>
      </defs>
      <polygon points="${pts} ${w},${h} 0,${h}" fill="url(#dg${debtId})"/>
      <polyline points="${pts}" fill="none" stroke="#4ade80" stroke-width="1.5"/>
    </svg>
  </div>`;
}

function calcPayoff(balance,min,rate){
  const r = calcPayoffFull(balance,min,rate);
  if(!r.canPayOff) return '∞';
  const y=Math.floor(r.months/12), m=r.months%12;
  return (y>0?y+'y ':'')+m+'mo';
}

// ── Debt strategy + combined payoff simulation ──
function setDebtStrategy(s){
  state.debtStrategy = s;
  save();
  renderDebt();
}

// Order debts per strategy. Returns [{d, idx, bal, rate, min}] in payoff priority order, debts that still owe money only.
// bal, rate and min are the cleaned numbers the plan uses (see the limits beside pitSim).
function orderedDebts(){
  const arr = (state.debts||[]).map((d,idx)=>({d, idx, bal:dtBal(d), rate:dtRate(d), min:dtMin(d)})).filter(x=>x.bal>0);
  arr.sort(dtCmp(state.debtStrategy==='avalanche'?'avalanche':'snowball'));
  return arr;
}

function monthsToDateLabel(months){
  if(!isFinite(months)) return null;
  const d=new Date();
  d.setDate(1);   // day 1 first, so the 29th to 31st can never skip a month
  d.setMonth(d.getMonth()+months);
  return d.toLocaleDateString('en-CA',{month:'long', year:'numeric'});
}
function monthsToDuration(months){
  if(!isFinite(months)) return '∞';
  const y=Math.floor(months/12), m=months%12;
  return (y>0?y+'y ':'')+m+'mo';
}

// Toggle a debt card open/closed (remembers state)
window._dtOpen = window._dtOpen || {};
function toggleDebtCard(el){
  const card=el.closest('.dt-card');
  const key=card.getAttribute('data-key');
  card.classList.toggle('open');
  window._dtOpen[key]=card.classList.contains('open');
}

// ══════════════════════════════════════════
// DEBT STORM
// The more debt you have left (and the higher its interest), the wilder the storm:
// darker sky, heavier rain, lightning, bigger waves. Each debt is a storm cloud that
// shrinks as you pay it and turns white once it's cleared. Your little boat sails from
// the open sea toward a calm harbour as you pay. Debt-free is a still, golden evening.
// ══════════════════════════════════════════
const _pit = { built:false, extra:0, r:1, rT:1, c:1, cT:1, drops:[], parts:[], floats:[], visible:true, raf:null, last:0, W:0, H:380, prevBal:null, banner:null, share:false, bolt:null, flash:0, nextBolt:2, confetti:0 };
const pitReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const DS_FONT = 'Geist,Inter,system-ui,sans-serif';
function pitRand(n){ let t=(n*2654435761)>>>0; t^=t>>>15; t=Math.imul(t,2246822519)>>>0; t^=t>>>13; return (t>>>0)/4294967296; }
function pitShortDate(m){ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+m+(window._lpMonthOff||0)); return d.toLocaleDateString('en-CA',{month:'short',year:'numeric'}); }
function dsMix(a,b,t){ t=Math.max(0,Math.min(1,t)); const pa=parseInt(a.slice(1),16), pb=parseInt(b.slice(1),16); const c=s=>Math.round(((pa>>s)&255)+(((pb>>s)&255)-((pa>>s)&255))*t); return `rgb(${c(16)},${c(8)},${c(0)})`; }
function dsRR(ctx,x,y,w,h,r){ ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(x,y,w,h,r); else ctx.rect(x,y,w,h); }


// ── Debt help: bankruptcy, consumer proposals and free counselling ──
// Facts checked Nov 12, 2026 against the Office of the Superintendent of Bankruptcy and others. Recheck yearly.
const DH_CHECKED='November 12, 2026';
const DH_SIGNS=[
  ['min','I can only pay the minimums, or less'],
  ['borrow','I use credit or new loans to pay bills or other debts'],
  ['missed','I missed a payment in the last 3 months'],
  ['calls','Collection agencies are calling me'],
  ['sleep','Money worry is hurting my sleep, work or relationships'],
  ['legal','I got a legal letter, a court claim, or my pay is being garnished']
];
const DH_LINKS={
  ccc:'https://creditcounsellingcanada.ca/',
  lit:'https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/find-licensed-insolvency-trustee',
  osb:'https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en',
  988:'https://988.ca/'
};
function dhSignals(sim,total){
  const debts=(state.debts||[]).filter(d=>d.balance>0);
  const mins=debts.reduce((a,d)=>a+(+d.min||0),0);
  const inc=(state.income||[]).reduce((a,x)=>a+(+x.actual||0),0);
  const auto=[];
  if(debts.length && sim && !sim.canFinish && sim.why==='long') auto.push('At your current payments this takes more than 50 years.');
  else if(debts.length && sim && !sim.canFinish) auto.push('Your minimum payments do not cover the interest, so this debt never ends on its own.');
  else if(debts.length && sim && sim.months>120) auto.push(`At your current payments this takes over ${Math.floor(sim.months/12)} years.`);
  if(inc>0 && mins/inc>=0.4) auto.push(`Your minimum payments use ${Math.round(mins/inc*100)}% of your income this month.`);
  return {auto, mins, inc, debts, total};
}
function dhScore(){ const c=(state.dhChecks||{}); return DH_SIGNS.filter(([k])=>c[k]).length; }
function dhVerdict(auto){
  const c=state.dhChecks||{}, n=dhScore()+(auto.length?1:0);
  if(c.legal) return ['v3','Talk to a Licensed Insolvency Trustee this week.','A legal letter or a garnishment has a clock on it. A trustee can explain your options, and filing a consumer proposal or bankruptcy can stop most collection action. The first meeting is usually free.'];
  if(n>=3) return ['v3','This is the time to get help, not later.','Book a free talk with a non-profit credit counsellor or a Licensed Insolvency Trustee in the next few days. Waiting usually makes the hole deeper, and neither one costs anything to talk to.'];
  if(n>=1) return ['v2','Worth a free conversation soon.','You are showing early signs. A non-profit credit counsellor can look at your whole picture for free and tell you if a plan, a proposal or nothing formal makes sense.'];
  return ['','No warning signs ticked.','Good. Keep this page in your back pocket. If things change, the earlier you ask for help, the more options you keep.'];
}
function dhPrepText(sg){
  const f=n=>'$'+(Math.round(n*100)/100).toLocaleString('en-CA',{minimumFractionDigits:2,maximumFractionDigits:2});
  const L=[`My debt summary (made ${new Date().toLocaleDateString('en-CA',{year:'numeric',month:'long',day:'numeric'})})`,''];
  if(sg.debts.length){
    L.push(`Total owed: ${f(sg.total)}`, `Monthly minimum payments: ${f(sg.mins)}`);
    if(sg.inc>0) L.push(`Take-home income this month: ${f(sg.inc)}`);
    L.push('','Debts:');
    sg.debts.forEach(d=>L.push(`- ${d.name}: ${f(d.balance)} owed, ${(+d.rate||0)}% interest, ${f(+d.min||0)} minimum`));
  } else L.push('Add your debts on this page and they will show up here.');
  L.push('','Questions to ask:',
    '- Which options fit me: a budget, a debt management plan, a consumer proposal or bankruptcy?',
    '- What would each one cost me each month, and for how long?',
    '- What happens to my car, my savings and my RRSP?',
    '- Which of my debts would not be covered?',
    '- How would each option show on my credit report, and for how long?',
    '','Bring with you:',
    '- A recent statement for every debt',
    '- Your last 2 pay stubs',
    '- Your last tax notice of assessment',
    '- A list of what you own (car, savings, RRSP, TFSA)',
    '- Your monthly bills (rent, phone, insurance)');
  return L.join('\n');
}
function renderDebtHelp(sim,total){
  const el=document.getElementById('dh'); if(!el) return;
  const sg=dhSignals(sim,total); window._dhSg=sg;
  if(!sg.debts.length){ el.hidden=true; el.innerHTML=''; el.dataset.open=''; el.className='dh'; dhSos(sg,false); return; }
  const c0=state.dhChecks||{};
  const severe=sg.debts.length>0 && (sg.auto.length>0 || dhScore()>=3 || !!c0.legal);
  dhSos(sg,severe);
  if(!severe && !_dhAsk && el.dataset.open!=='1'){
    el.classList.remove('open'); el.hidden=!sg.debts.length;
    el.className='dh-askwrap'; el.innerHTML=sg.debts.length?'<button type="button" class="dh-ask" onclick="dhAsk()">Struggling to keep up with payments? See your help options</button>':'';
    return;
  }
  el.hidden=false; el.className='dh';
  const open=_dhAsk || el.dataset.open==='1' || (severe && !el.dataset.seen);
  el.dataset.seen='1';
  const [vc,vt,vb]=dhVerdict(sg.auto), c=state.dhChecks||{};
  const W=n=>`<span class="dh-weight" aria-label="${['','Lightest','Medium','Heaviest'][n]} option">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`;
  el.classList.toggle('open',open); el.dataset.open=open?'1':'';
  el.innerHTML=`
  <button type="button" class="dh-toggle" aria-expanded="${open?'true':'false'}" aria-controls="dh-inner" onclick="dhOpen()">
    <div><span id="dh-title">When debt gets too heavy</span><small>Credit counselling, consumer proposals and bankruptcy in Canada</small></div><i aria-hidden="true">&#9662;</i>
  </button>
  <div class="dh-inner" id="dh-inner">
    <div class="dh-body">
      <h3>Struck down is not knocked out.</h3>
      <p class="dh-lead">Debt can get so big that no budget fixes it. That is serious, and it is not a personal failure. Canada has legal ways out. A first talk about them is often free. Ask before you book.</p>

      <h4>Check yourself honestly</h4>
      <div class="dh-checks">${DH_SIGNS.map(([k,t])=>`<label><input type="checkbox" ${c[k]?'checked':''} onchange="dhCheck('${k}',this.checked)"><span>${escHtml(t)}</span></label>`).join('')}</div>
      ${sg.auto.map(a=>`<p class="dh-auto">From your numbers: ${escHtml(a)}</p>`).join('')}
      <div class="dh-verdict ${vc}" role="status"><b>${escHtml(vt)}</b>${escHtml(vb)}</div>

      <h4>Your options, lightest first</h4>
      <div class="dh-opts">
        <div class="dh-opt"><div class="dh-opt-h"><span class="dh-opt-n">1</span><span class="dh-opt-t">Non-profit credit counselling</span>${W(1)}</div>
          <p>A non-profit counsellor reviews your budget and debts with you. A first talk is often free. Ask before you book.</p>
          <ul><li>They may set up a debt management plan: one monthly payment, arranged with your lenders. You usually pay back all of what you owe. Fees vary, so ask.</li><li>A plan shows on your credit report until 2 years after you finish.</li><li>Often fits when you could pay it all back with a better plan.</li></ul></div>
        <div class="dh-opt"><div class="dh-opt-h"><span class="dh-opt-n">2</span><span class="dh-opt-t">Consumer proposal</span>${W(2)}</div>
          <p>A legal deal, filed by a Licensed Insolvency Trustee, to pay back part of what you owe.</p>
          <ul><li>For unsecured debt up to $250,000, not counting a mortgage on your home.</li><li>Payments can run up to 5 years. You can usually keep your home and car if you keep paying for them.</li><li>Stays on your credit report until 3 years after you finish, or 6 years after you sign, whichever comes first.</li></ul></div>
        <div class="dh-opt"><div class="dh-opt-h"><span class="dh-opt-n">3</span><span class="dh-opt-t">Bankruptcy</span>${W(3)}</div>
          <p>A legal process, run by a Licensed Insolvency Trustee, that wipes out most unsecured debt.</p>
          <ul><li>A first bankruptcy usually ends after 9 months. If your income is above a government standard, you pay part of the extra and it lasts 21 months.</li><li>You must attend money counselling sessions. Some things you own may be sold.</li><li>Stays on your credit report 6 or 7 years after it ends, depending on your province and credit bureau. A second one stays 14 years.</li></ul></div>
      </div>

      <h4>Proposal or bankruptcy?</h4>
      <table class="dh-tbl"><thead><tr><th></th><th>Consumer proposal</th><th>Bankruptcy</th></tr></thead><tbody>
        <tr><td>You pay</td><td>Part of what you owe</td><td>Based on your income</td></tr>
        <tr><td>How long</td><td>Up to 5 years</td><td>Usually 9 or 21 months (first time)</td></tr>
        <tr><td>Your things</td><td>Usually keep them</td><td>Some may be sold</td></tr>
        <tr><td>Debt limit</td><td>$250,000, not counting your mortgage</td><td>None</td></tr>
        <tr><td>Credit report</td><td>Shorter</td><td>Longer</td></tr>
      </tbody></table>

      <h4>Debts that do not go away</h4>
      <p>Neither option clears these. A trustee will tell you exactly which of yours are affected.</p>
      <ul class="dh-stay"><li>Mortgages and car loans, if you keep the home or car</li><li>Child and spousal support</li><li>Court fines and penalties</li><li>Debts from fraud</li><li>Government student loans, if you were a student in the last 7 years</li></ul>

      <h4>Get ready for your first meeting</h4>
      <p>Qualisight cannot give legal advice, but it can make your first meeting faster. This summary is built from the debts on this page. Nothing is sent anywhere.</p>
      <div class="dh-prep"><pre id="dh-prep">${escHtml(dhPrepText(sg))}</pre>
        <div class="dh-btns"><button type="button" class="dh-btn pri" onclick="dhCopy()">Copy my summary</button><button type="button" class="dh-btn" onclick="dhDownload()">Download as a file</button>${coachAllowed()&&sg.debts.length?`<button type="button" class="dh-btn" onclick="dhCoach()">Talk it through with the coach</button>`:''}</div></div>

      <h4>Where to talk to someone</h4>
      <div class="dh-links">
        <a class="dh-link" href="${DH_LINKS.ccc}" target="_blank" rel="noopener" onclick="dhLink('ccc')"><b>Find a non-profit credit counsellor</b>Credit Counselling Canada lists accredited non-profit agencies near you.</a>
        <a class="dh-link" href="${DH_LINKS.lit}" target="_blank" rel="noopener" onclick="dhLink('lit')"><b>Find a Licensed Insolvency Trustee</b>The Government of Canada's official search. Only a trustee can file a consumer proposal or bankruptcy.</a>
        <a class="dh-link" href="${DH_LINKS.osb}" target="_blank" rel="noopener" onclick="dhLink('osb')"><b>Read the government guide</b>The Office of the Superintendent of Bankruptcy explains every option in detail.</a>
      </div>
      <p class="dh-warn"><b>Watch out for debt settlement companies.</b> They are not trustees. The Financial Consumer Agency of Canada warns that they may charge fees in advance, that you may pay even if your lenders refuse to deal, and that they cannot promise to cut your debt by a large amount. In Ontario they cannot ask for more than $50 before you sign. Before you pay anyone, check that they are a non-profit credit counsellor or a Licensed Insolvency Trustee. Sources: <a href="https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-settlement-company.html" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">Financial Consumer Agency of Canada</a>, <a href="https://www.ontario.ca/page/stop-collection-agency-calls" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">Ontario</a>. Checked December 14, 2026.</p>

      <div class="dh-crisis" role="note"><b>If money stress is making you think about hurting yourself,</b> call or text <a href="tel:988">9-8-8</a>, any time, day or night. If you are in danger right now, call 9-1-1.</div>
      <p class="dh-foot">General information, not legal or financial advice, and not advice about your own case. Rules checked ${DH_CHECKED} with the Office of the Superintendent of Bankruptcy and other Canadian sources. Your situation may differ, so talk to a counsellor or trustee before you decide.</p>
    </div>
  </div>`;
}
let _dhAsk=false;
function dhAsk(){ _dhAsk=true; try{QA.log('debt_help_open',{from:'ask'});}catch(e){} renderDebtHelp(dtHeroSim(),(state.debts||[]).reduce((a,d)=>a+dtBal(d),0)); _dhAsk=false; const el=document.getElementById('dh'); if(el) el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}); }
function dhSos(sg,severe){
  const el=document.getElementById('ds-sos'); if(!el) return;
  if(!severe){ el.hidden=true; el.innerHTML=''; return; }
  const c=state.dhChecks||{}, never=sg.auto.some(a=>a.startsWith('Your minimum payments do not cover'));
  const hard=never || c.legal || dhScore()>=3;
  el.className='ds-sos'+(hard?'':' v2'); el.hidden=false;
  el.innerHTML=`<div><b>${hard?'Storm warning: this may be past what a budget can fix.':'Storm warning: this is a long, heavy storm.'}</b>${escHtml(sg.auto[0]||'You ticked several warning signs.')} Free counselling, a consumer proposal or bankruptcy could be options.</div><button type="button" onclick="dhOpen(true)">See my options</button>`;
}
function dhOpen(force){
  const el=document.getElementById('dh'); if(!el) return;
  const open=force===true?true:!el.classList.contains('open');
  el.classList.toggle('open',open); el.dataset.open=open?'1':'';
  const b=el.querySelector('.dh-toggle'); if(b) b.setAttribute('aria-expanded',open?'true':'false');
  if(open){ try{QA.log('debt_help_open',{from:force===true?'flag':'toggle'});}catch(e){}
    if(force===true) el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }
}
function dhCheck(k,on){
  if(window._lpSandbox) return;
  state.dhChecks=state.dhChecks||{}; if(on) state.dhChecks[k]=true; else delete state.dhChecks[k];
  save();
  try{QA.log('debt_help_check',{score:dhScore()});}catch(e){}
  const sg=window._dhSg||{auto:[]}; const [vc,vt,vb]=dhVerdict(sg.auto);
  const v=document.querySelector('#dh .dh-verdict'); if(v){ v.className='dh-verdict '+vc; v.innerHTML=`<b>${escHtml(vt)}</b>${escHtml(vb)}`; }
  const c0=state.dhChecks||{}; dhSos(sg, sg.debts&&sg.debts.length>0 && (sg.auto.length>0 || dhScore()>=3 || !!c0.legal));
}
function dhCopy(){
  const t=dhPrepText(window._dhSg||dhSignals(null,0));
  const done=()=>{ showToast('Summary copied. Paste it into an email or bring it to your meeting.'); try{QA.log('debt_help_prep',{how:'copy'});}catch(e){} };
  try{ navigator.clipboard.writeText(t).then(done,()=>dhCopyOld(t,done)); }catch(e){ dhCopyOld(t,done); }
}
function dhCopyOld(t,done){ const a=document.createElement('textarea'); a.value=t; a.style.position='fixed'; a.style.opacity='0'; document.body.appendChild(a); a.select(); try{document.execCommand('copy'); done();}catch(e){ showToast('Could not copy. Select the text above and copy it.'); } a.remove(); }
function dhDownload(){
  const t=dhPrepText(window._dhSg||dhSignals(null,0));
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'})); a.download='my-debt-summary.txt';
  document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},500);
  try{QA.log('debt_help_prep',{how:'download'});}catch(e){}
}
function dhCoach(){ try{QA.log('debt_help_coach',{});}catch(e){} askCoach("I'm struggling to keep up with my debts. Looking at my numbers, what are my options in Canada, and should I talk to a non-profit credit counsellor or a Licensed Insolvency Trustee first?",'debt'); }
function dhLink(k){ try{QA.log('debt_help_link',{to:k});}catch(e){} }

// ── Debt plan rules. One place, used by the forms, the plan and the Debt Pro request. The server uses the same limits:
// a balance above $0, a minimum of $0 or more, a rate from 0% to 100%. Anything stored outside them is read as the nearest allowed value. ──
const DT_MAX_BAL=1e8, DT_MAX_MIN=1e7, DT_MAX_RATE=100;
function dtR2(n){ return Math.round(n*100)/100; }
function dtClamp(v,lo,hi){ const x=Number(v); return Number.isFinite(x) ? Math.min(hi,Math.max(lo,x)) : 0; }
function dtBal(d){ return dtClamp(d&&d.balance,0,DT_MAX_BAL); }
function dtMin(d){ return dtClamp(d&&d.min,0,DT_MAX_MIN); }
function dtRate(d){ return dtClamp(d&&d.rate,0,DT_MAX_RATE); }
function dtCleanExtra(v){ return Math.min(100000, Math.max(0, Math.round(Number(v)||0))); }
function dtYm(){ return dpTodayIso().slice(0,7); }   // this calendar month on the person's own clock, "YYYY-MM"
function dtCmp(strat){ return strat==='avalanche' ? (a,b)=>(b.rate-a.rate)||(a.bal-b.bal) : (a,b)=>(a.bal-b.bal)||(b.rate-a.rate); }

// ── Freed payments: when a debt is paid off, its monthly payment stays in the plan and moves to the next debt,
// so paying a debt off never makes the date later. d.freed (optional) overrides the amount for one paid-off debt;
// state.debtFreed holds the freed payments of paid-off debts that were removed from the list. ──
function dtFreedOf(d){ if(!d || dtBal(d)>0) return 0; return dtClamp(d.freed!=null?d.freed:d.min,0,DT_MAX_MIN); }
function dtFreed(){ try{ return dtR2((state.debts||[]).reduce((s,d)=>s+dtFreedOf(d),0)+dtClamp(state.debtFreed,0,DT_MAX_MIN)); }catch(e){ return 0; } }
function dtSetFreed(total){
  const T=dtR2(dtClamp(total,0,DT_MAX_MIN)), paid=(state.debts||[]).filter(d=>!(dtBal(d)>0));
  const cur=paid.reduce((s,d)=>s+dtFreedOf(d),0);
  if(T>=cur) state.debtFreed=dtR2(T-cur);
  else { state.debtFreed=0; let over=cur-T; for(let k=paid.length-1;k>=0&&over>0.004;k--){ const f=dtFreedOf(paid[k]), cut=Math.min(f,over); paid[k].freed=dtR2(f-cut); over-=cut; } }
  if(!state.debtFreed) delete state.debtFreed;
}
// A new debt added when nothing is owed starts a fresh plan: old freed payments do not carry into it.
function dtFreshStart(){ try{ if((state.debts||[]).some(d=>dtBal(d)>0)) return; (state.debts||[]).forEach(d=>{ d.freed=0; }); delete state.debtFreed; delete state.debtFreedWas; }catch(e){} }

// ── Interest on logged payments. The first payment logged in a calendar month also adds that month's estimated
// interest (balance x yearly rate / 12), once per debt, so balances stay close to real statements.
// d.intYm is the last month already settled: by a logged payment, or by matching a statement balance. ──
// ── The payment ledger. Rules (one place):
//  - d.balance is the person's own stored number. It is never replaced by a capped value (dtRaw). The plan reads it through dtBal (capped).
//  - Interest is added once per calendar month with the first payment logged, never twice within DT_INT_GAP_DAYS days
//    whatever the clock or time zone says (d.intAt is the moment a month was last settled).
//  - A debt not settled for 2 or more calendar months is "out of date": nothing is guessed silently. The person is asked
//    for the statement balance, or can choose an estimate (interest for each missed month, shown as its own row).
//  - A statement match is stored as a payment (balance went down) or a charge (balance went up) with match:true, so an
//    older copy of the app still shows and undoes it sensibly.
//  - Any row can be removed. The newest row is undone exactly. An older row has its difference applied, so later rows
//    still count; a row that sits under a later statement match changes nothing, because the statement already set the balance. ──
const DT_INT_GAP_DAYS=20;
function dtIsMatch(t){ return !!(t && (t.match || t.type==='match')); }
function dtRaw(d){ const x=Number(d&&d.balance); return Number.isFinite(x)&&x>0 ? x : 0; }
function dtOverCap(d){ return dtRaw(d)>DT_MAX_BAL; }
function dtYmIdx(ym){ const m=/^(\d{4})-(\d{2})/.exec(String(ym||'')); return m ? (+m[1])*12+(+m[2])-1 : null; }
function dtMonthName(ym){ const i=dtYmIdx(ym); return i==null ? '' : new Date(Math.floor(i/12), i%12, 1).toLocaleDateString('en-CA',{month:'long',year:'numeric'}); }
// Calendar months not settled yet: 0 when this month is done, 1 in a normal month (also for a debt never settled), 2 or more when months were skipped.
function dtGap(d){ const a=dtYmIdx(d&&d.intYm), b=dtYmIdx(dtYm()); return a==null ? 1 : Math.max(0,b-a); }
function dtGuard(d){ const t=Number(d&&d.intAt); return Number.isFinite(t) && t>0 && Math.abs(Date.now()-t) < DT_INT_GAP_DAYS*864e5; }
function dtStale(d){ if(!d || !(dtBal(d)>0)) return 0; const g=dtGap(d); return g>=2 ? g : 0; }
function dtEstInt(d, months){ return dtR2(dtBal(d)*(Math.pow(1+dtRate(d)/1200, Math.max(0,months))-1)); }
function dtPendingInt(d){ const b=dtBal(d); if(!(b>0)) return 0; if(dtGap(d)<1 || dtGuard(d)) return 0; return dtR2(b*dtRate(d)/1200); }
function dtOwed(d){ return dtR2(dtBal(d)+dtPendingInt(d)); }
function dtPushTx(d, tx){ if(!Array.isArray(d.transactions)) d.transactions=[]; d.transactions.unshift(tx); if(d.transactions.length>20) d.transactions=d.transactions.slice(0,20); }
function dtMark(d, tx){ tx.intFrom=d.intYm||''; tx.atFrom=Number(d.intAt)||0; d.intYm=dtYm(); d.intAt=Date.now(); }       // settle this month, remembering what to put back
function dtMarkBack(d, tx){ if(tx.intFrom) d.intYm=tx.intFrom; else delete d.intYm; if(tx.atFrom>0) d.intAt=tx.atFrom; else delete d.intAt; }
// The one way a payment reaches a debt. Returns null when there is nothing to pay.
// For a debt that is out of date (see dtStale) no interest is added and the month stays open: the pages ask the person first.
function dtPay(d, amount, note){
  if(!d) return null;
  dtSync();   // a payment can arrive before the Debt page has drawn (an automatic bill, the coach): older debts are marked settled first
  const settle = dtGap(d)===1 && !dtGuard(d), int = settle ? dtPendingInt(d) : 0;
  const owed=dtR2(dtRaw(d)+int), pay=Math.min(dtR2(Number(amount)||0), owed);
  if(!(pay>0)) return null;
  const before={balance:d.balance, origBalance:d.origBalance, intYm:d.intYm, freed:d.freed};
  const tx={type:'payment', amount:pay, date:dpTodayIso()};
  if(settle){ tx.int=int; dtMark(d, tx); }
  if(!d.origBalance) d.origBalance=dtRaw(d);
  d.balance=Math.max(0, dtR2(owed-pay));
  if(d.balance>d.origBalance) d.origBalance=d.balance;
  if(d.balance<=0){ d.balance=0; delete d.freed; }       // just paid off: its payment keeps going to the next debt
  tx.balance=d.balance; if(note) tx.note=note;
  dtPushTx(d, tx);
  return {tx, pay, int:tx.int||0, before, cleared:d.balance===0};
}
// Take one row out of a debt's history (see the rules above). Returns false if the row is not there.
function dtRemoveTx(d, tx){
  if(!d || !tx || !Array.isArray(d.transactions)) return false;
  const L=d.transactions, k=L.indexOf(tx); if(k<0) return false;
  const amt=+tx.amount||0, isM=dtIsMatch(tx), pay=tx.type==='payment', bal=dtRaw(d);
  if(k===0){                                             // newest row: back to exactly what it was before
    if(isM && Number.isFinite(Number(tx.from))) d.balance=Math.max(0,Number(tx.from));
    else if(pay) d.balance=Math.max(0, dtR2(bal+amt-(+tx.int||0)));
    else d.balance=Math.max(0, dtR2(bal-amt));
    if(isM || tx.int!=null) dtMarkBack(d, tx);
  } else if(!L.slice(0,k).some(dtIsMatch)){              // an older row, with no statement match after it: apply the difference
    if(pay){
      d.balance=dtR2(bal+amt);                           // the interest that came with it stays: the month is still settled
      if(!isM && tx.int!=null){ for(let j=k-1;j>=0;j--){ const nx=L[j]; if(nx && nx.type==='payment' && !dtIsMatch(nx) && nx.int==null){ nx.int=tx.int; nx.intFrom=tx.intFrom; nx.atFrom=tx.atFrom; break; } } }
    } else d.balance=Math.max(0, dtR2(bal-amt));
  }                                                      // under a later statement match: only the row goes
  L.splice(k,1);
  return true;
}
function dtUndoPay(d, tx){ dtRemoveTx(d, tx); }
function dtUndoPayAmt(d, amt){
  const tx=(d.transactions||[]).find(t=>t&&t.type==='payment' && !dtIsMatch(t) && Math.abs((+t.amount||0)-amt)<0.005);
  if(tx) dtRemoveTx(d,tx); else d.balance=dtR2(dtRaw(d)+amt);
}
// The statement is the real number. Set the balance to it and count this month as settled, so interest is never added twice.
function dtSetBalance(d, v, note){
  dtSync();
  const old=dtR2(dtRaw(d)), tx={type:v<old?'payment':'charge', match:true, amount:dtR2(Math.abs(v-old)), up:v>old, from:old, date:dpTodayIso(), balance:v, note:note||'Matched to statement'};
  dtMark(d, tx);
  d.balance=v;
  if(!d.origBalance || v>d.origBalance) d.origBalance=Math.max(v,old);
  if(v<=0){ d.balance=0; delete d.freed; }
  dtPushTx(d, tx);
  return tx;
}
// "Use an estimate" for a debt that is out of date: interest for each missed month, as its own row, and the month is settled.
function dtAddEstimate(d){
  dtSync();
  const n=dtStale(d); if(!n) return null;
  const est=dtEstInt(d,n), tx={type:'charge', est:true, amount:est, int:est, intMonths:n, date:dpTodayIso(), note:`Estimated interest for ${n} months`};
  dtMark(d, tx);
  d.balance=dtR2(dtRaw(d)+est);
  if(!d.origBalance || d.balance>d.origBalance) d.origBalance=d.balance;
  tx.balance=d.balance; dtPushTx(d, tx);
  return tx;
}
function dtMatch(i){
  const d=state.debts[i], inp=document.getElementById('dt-match-'+i), err=document.getElementById('dt-match-err-'+i); if(!d||!inp) return;
  const raw=String(inp.value).replace(/[, $]/g,'').trim(), v=raw===''?NaN:Number(raw);
  if(!Number.isFinite(v)||v<0||v>DT_MAX_BAL){ if(err) err.textContent=v>DT_MAX_BAL?'That is above $100,000,000, the largest balance the plan can work with. Please check the number.':'Type the balance on your statement, for example 4850.25. Use 0 if it is paid off.'; try{ inp.focus(); }catch(e){} return; }
  const was=dtRaw(d); dtSetBalance(d, dtR2(v));
  try{ QA.log('dt_match',{}); }catch(e){}
  showToast(d.balance<=0 ? `<strong>${escHtml(String(d.name||'Debt'))} paid off!</strong><br>Congratulations, one less debt.`
    : `<strong>Balance set to ${fmt(d.balance)}.</strong><br>It now matches your statement${Math.abs(was-d.balance)<0.005?'':', and no more interest is added this month'}.`);
  save(); renderDebt(); renderDashboard();
}

// ── Short questions asked in a sheet over the page: an out-of-date balance, and removing a debt that still owes money ──
function dtqClose(){ const o=document.getElementById('dtq-ov'); if(o) o.remove(); window._dtq=null; }
function dtqOpen(title, sub, body, foot){
  const o=document.getElementById('dtq-ov'); if(o) o.remove();
  const ov=document.createElement('div'); ov.id='dtq-ov'; ov.className='imp-ov';
  ov.innerHTML=`<div class="imp-box dtq" role="dialog" aria-modal="true" aria-labelledby="dtq-t"><div class="imp-head"><h3 id="dtq-t">${title}</h3><p>${sub}</p></div><div class="mc-body dtq-body">${body}</div><div class="imp-foot">${foot}</div></div>`;
  ov.addEventListener('click',e=>{ if(e.target===ov) dtqClose(); });
  document.body.appendChild(ov);
  setTimeout(()=>{ try{ const f=ov.querySelector('input, .go'); if(f) f.focus(); }catch(e){} },50);
}
// Gentle notes for the hero and the move card: a balance that has not been updated for a while, or one above the plan's limit.
function dtCareHtml(brief){
  try{
    const stale=[], over=[]; (state.debts||[]).forEach((d,i)=>{ if(!d) return; const n=dtStale(d); if(n) stale.push({d,i,n}); if(dtOverCap(d)) over.push(d); });
    const nm=d=>`<b>${escHtml(String(d.name||'A debt'))}</b>`;
    if(brief) return stale.length ? `<p class="dtq-care">${stale.length===1?`${nm(stale[0].d)} has`:`${stale.length} balances have`} not been updated for a while, so this date may be a little off. <button type="button" class="dt-move-link" onclick="dtStaleAsk(${stale[0].i})">Update ${stale.length===1?'this balance':'them'}</button></p>` : '';
    return stale.map(s=>`<p class="dtq-care">${nm(s.d)} was last updated ${s.n} months ago, so its balance may be out of date. <button type="button" class="dt-move-link" onclick="dtStaleAsk(${s.i})">Update this balance</button></p>`).join('')
      + over.map(d=>`<p class="dtq-care">${nm(d)} is above $100,000,000, the largest balance the plan can work with, so the plan counts it as $100,000,000. Your own number is kept just as you typed it.</p>`).join('');
  }catch(e){ return ''; }
}
// D3. amt is the payment the person was about to log (0 when they only tapped "Update this balance").
function dtStaleAsk(i, amt){
  const d=state.debts[i]; if(!d || window._lpSandbox) return; const n=dtStale(d); if(!n) return;
  const est=dtEstInt(d,n), have=dtR2(dtRaw(d)), since=dtMonthName(d.intYm);
  dtqOpen(`Update ${escHtml(String(d.name||'this debt'))} first`, `It has been ${n} months since this was updated${since?` (${since})`:''}. What does your statement say now?`,
    `<div class="mc-row"><label for="dtq-bal">Balance today</label><div class="mc-in"><span aria-hidden="true">$</span><input id="dtq-bal" type="number" inputmode="decimal" min="0" step="0.01" placeholder="${have}" aria-describedby="dtq-err" onkeydown="if(event.key==='Enter')dtStaleUse('statement')"></div><small>From your statement or your bank's app. We last had ${fmtPlain(have)}. Type 0 if it is paid off.</small></div>
     <div class="mc-err" id="dtq-err" role="alert"></div>
     <div class="dtq-alt"><b>No statement handy?</b><p>Use an estimate. It adds about <b>${fmtPlain(est)}</b> of interest for the ${n} months (your ${dtRate(d)}% a year, divided by 12, each month) and assumes nothing else changed. You can match your statement any time later.</p><button type="button" class="dtq-btn" onclick="dtStaleUse('estimate')">Use an estimate</button></div>`,
    `<button type="button" class="x" onclick="dtqClose()">Not now</button><button type="button" class="go" onclick="dtStaleUse('statement')">Use my statement</button>`);
  window._dtq={k:'stale', i, amt:Math.max(0,+amt||0)};
  try{ QA.log('dt_stale_ask',{n}); }catch(e){}
}
function dtStaleUse(how){
  const q=window._dtq; if(!q || q.k!=='stale') return; const d=state.debts[q.i]; if(!d){ dtqClose(); return; }
  const nm=escHtml(String(d.name||'Your debt')); let msg='';
  if(how==='statement'){
    const inp=document.getElementById('dtq-bal'), err=document.getElementById('dtq-err');
    const raw=String(inp?inp.value:'').replace(/[, $]/g,'').trim(), v=raw===''?NaN:Number(raw);
    if(!Number.isFinite(v)||v<0||v>DT_MAX_BAL){ if(err) err.textContent='Type the balance your statement shows, for example 4850.25. Use 0 if it is paid off.'; try{ inp.focus(); }catch(e){} return; }
    dtSetBalance(d, dtR2(v));
    msg = d.balance<=0 ? `<strong>${nm} paid off!</strong><br>Congratulations, one less debt.` : `<strong>${nm} is up to date at ${fmt(d.balance)}.</strong>`;
  } else {
    const tx=dtAddEstimate(d); if(!tx){ dtqClose(); return; }
    msg = `<strong>${nm} is updated with an estimate.</strong><br>We added about ${fmt(tx.amount)} of interest for ${tx.intMonths} months. Match your statement when you can.`;
  }
  const res = q.amt>0 && dtBal(d)>0 ? dtPay(d, q.amt) : null;
  if(res) msg += `<br>Then your payment of ${fmt(res.pay)} was logged. Balance: ${fmt(d.balance)}.`;
  try{ QA.log('dt_stale_use',{how}); }catch(e){}
  dtqClose();
  if(res) dtAfterPay(d, res, true); else { save(); renderDebt(); renderDashboard(); }
  showToast(msg);
}
// D4. Removing a debt that still shows a balance: one question first, with what each answer does to the date.
function dtWithout(i, addFreed){          // the plan if debt i were gone (and, for "paid off", its payment kept)
  const keep=state.debts, kf=state.debtFreed;
  try{ state.debts=keep.filter((x,k)=>k!==i); if(addFreed>0) state.debtFreed=dtR2(dtClamp(kf,0,DT_MAX_MIN)+addFreed); return pitSim(0); }
  finally{ state.debts=keep; if(kf===undefined) delete state.debtFreed; else state.debtFreed=kf; }
}
function dtRemoveAsk(i){
  const d=state.debts[i]; if(!d || window._lpSandbox) return;
  const nm=escHtml(String(d.name||'this debt')), min=dtMin(d), others=state.debts.some((x,k)=>k!==i && x && dtBal(x)>0);
  const now=pitSim(0), lab=p=>p.canFinish?monthsToDateLabel(p.months):null;
  let yes='', no='';
  if(!others){ yes='Wonderful. That leaves nothing owed.'; no=`It leaves your plan, along with its ${fmtPlain(min)} a month. Nothing else is in the plan.`; }
  else {
    const y=dtWithout(i,min), n=dtWithout(i,0), a=lab(now), b=lab(n);
    yes = min>0 ? `Its ${fmtPlain(min)} a month moves to your next debt${lab(y)?`, so you would be debt-free by <b>${lab(y)}</b>`:''}.` : `It had no monthly payment, so your other debts keep their plan${lab(y)?`: debt-free by <b>${lab(y)}</b>`:''}.`;
    const diff = now.canFinish&&n.canFinish ? n.months-now.months : null;
    no = `It leaves your plan${min>0?`, and so does its ${fmtPlain(min)} a month`:''}. `
      + (!n.canFinish ? (n.why==='long' ? `The debts that are left would then take <b>more than 50 years</b>${a?`, not ${a}`:''}.` : `The payments that are left would not cover the interest, so <b>the plan would no longer have an end date</b>${a?` (today it is ${a})`:''}.`)
        : diff===null ? `Your debt-free date would be <b>${b}</b>.`
        : diff>0 ? `Your debt-free date moves from ${a} to <b>${b}</b>, ${diff} month${diff===1?'':'s'} later.`
        : diff<0 ? `Your debt-free date moves from ${a} to <b>${b}</b>, ${-diff} month${diff===-1?'':'s'} sooner.` : `Your debt-free date stays <b>${b}</b>.`);
  }
  dtqOpen(`Remove ${nm}?`, `It still shows ${fmtPlain(dtR2(dtRaw(d)))} owed. Did you pay this off?`,
    `<div class="dtq-opt"><button type="button" class="dtq-btn go" id="dtq-yes" onclick="dtRemoveDo(true)">Yes, I paid it off</button><p id="dtq-yes-t">${yes}</p></div>
     <div class="dtq-opt"><button type="button" class="dtq-btn" id="dtq-no" onclick="dtRemoveDo(false)">No, just remove it</button><p id="dtq-no-t">${no}</p></div>`,
    `<button type="button" class="x" onclick="dtqClose()">Keep it</button>`);
  window._dtq={k:'remove', i, d};
}
function dtRemoveDo(paid){
  const q=window._dtq; if(!q || q.k!=='remove') return; const i=state.debts.indexOf(q.d); dtqClose(); if(i<0) return;
  const d=state.debts[i], nm=escHtml(String(d.name||'That debt')), min=dtMin(d);
  if(paid){
    dtSetBalance(d, 0, 'Paid off');                      // now it is a paid-off debt, and leaves the list by the freed-payment rule
    const next=orderedDebts()[0];
    removeDebt(i);
    try{ recordActivity(); checkJourneyMilestone(); }catch(e){}
    showToast(`<strong>${nm} paid off!</strong><br>Congratulations, one less debt.${min>0&&next?` Its ${fmtPlain(min)} a month now goes to ${escHtml(String(next.d.name||'your next debt'))}, so your date holds.`:''}`);
  } else {
    state.debts.splice(i,1); save(); renderDebt(); renderDashboard();
    showToast(`${nm} was removed from your plan${min>0?`, with its ${fmtPlain(min)} a month`:''}.`);
  }
  try{ QA.log('dt_remove',{paid:!!paid}); }catch(e){}
}

// One-time upkeep when the Debt page draws. Never changes a stored balance.
//  - Debts saved before interest was tracked are marked as settled for this month, so nothing is added to them this month.
//  - If payments freed by debts already paid off move the date, one calm line says so (state.debtNote).
//  - Numbers stored as text are turned into numbers, and empty rows in a payment history are dropped.
// dtTidy is the part that makes old or damaged data safe to draw: a missing debt list becomes an empty one, empty rows are
// dropped, numbers stored as text become numbers. It runs before every full redraw and before the dashboard.
function dtTidy(){
  try{
    if(window._lpSandbox || !state || typeof state!=='object') return;
    if(!Array.isArray(state.debts)) state.debts=[];
    if(state.debts.some(d=>!d || typeof d!=='object')) state.debts=state.debts.filter(d=>d && typeof d==='object');
    state.debts.forEach(d=>{
      ['balance','min','rate'].forEach(k=>{ if(typeof d[k]!=='number' || !Number.isFinite(d[k])){ const x=Number(d[k]); d[k]=Number.isFinite(x)?x:0; } });
      if(d.transactions!=null && !Array.isArray(d.transactions)) delete d.transactions;
      else if(d.transactions && d.transactions.some(t=>!t || typeof t!=='object')) d.transactions=d.transactions.filter(t=>t && typeof t==='object');
    });
  }catch(e){}
}
function dtSync(){
  dtTidy();
  try{
    if(window._lpSandbox || !state || !Array.isArray(state.debts)) return;
    if(state.debtV!==2){
      const ym=dtYm();
      state.debts.forEach(d=>{ if(d && !d.intYm) d.intYm=ym; });
      const fr=dtFreed();
      if(fr>0 && orderedDebts().length){
        const a=pitSim(0,{freed:0}), b=pitSim(0);
        if(a.months!==b.months) state.debtNote={k:'freed', amt:fr, was:a.canFinish?a.months:null, now:b.canFinish?b.months:null};
      }
      state.debtV=2;
    }
  }catch(e){}
}
function dtNoteOk(){ delete state.debtNote; save(); try{ renderDebtMove(); }catch(e){} }

// The ONE payoff engine. Every date, total and plan in the app comes from here, and the debt-pro server function runs the same steps.
// Each month: interest is added, every debt gets its minimum (or what is left on it), and the rest of the monthly budget
// goes to the first debt in snowball or avalanche order. The budget is every minimum + the extra + the payments freed by
// debts already paid off, and it stays the same until the last debt is gone. Month 1 is the payment one month from today.
// opt.freed overrides the freed amount. why: null when it finishes, 'long' when it would take over 50 years, 'never' when it is not shrinking.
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
    months++;
    debts.forEach(x=>{ if(x.bal<=0.01 && clearAt[x.idx]===undefined) clearAt[x.idx]=months; });
    if(months<=12) series.push(Math.max(0,debts.reduce((s,x)=>s+x.bal,0)));
    if(!progress) return {months:Infinity, interest:Infinity, canFinish:false, why:'never', series, clearAt, freed};
  }
  while(series.length<13) series.push(Math.max(0,debts.reduce((s,x)=>s+x.bal,0)));
  const done = !debts.some(x=>x.bal>0.01);
  const why = done ? null : debts.reduce((s,x)=>s+x.bal,0) < start-0.01 ? 'long' : 'never';
  return {months:done?months:Infinity, interest:done?interest:Infinity, canFinish:done, why, series, clearAt, freed};
}
// The plan the page promises: no extra amount. The hero, the share card and the "beat my date" link all read this one.
function dtHeroSim(){ const p=pitSim(0); return {months:p.months, totalInterest:p.interest, canFinish:p.canFinish, why:p.why}; }

function pitData(){
  const order = orderedDebts();
  const all = state.debts||[];
  const bal = all.reduce((s,d)=>s+Math.max(0,d.balance||0),0);
  const orig = all.reduce((s,d)=>s+Math.max(d.origBalance||0,d.balance||0),0);
  const denom = Math.max(orig, bal, 1);
  const base = pitSim(0), plan = pitSim(_pit.extra);
  // storm strength: how much is left, pushed up by expensive debt, maxed out if interest is winning
  const r = bal/denom;
  const wRate = bal>0 ? all.reduce((s,d)=>s+Math.max(0,d.balance||0)*(d.rate||0),0)/bal : 0;
  let chaos = bal<=0 ? 0 : Math.pow(r,0.8)*(0.72+0.28*Math.min(1,wRate/20));
  if(bal>0 && !plan.canFinish) chaos = Math.max(chaos, 0.92);
  if(bal>0) chaos = Math.max(chaos, 0.08);
  return { order, all, bal, orig, denom, base, plan, r, chaos, wRate };
}
function dsLevel(c){ return c<=0 ? 'Calm' : c<0.2 ? 'Clearing' : c<0.42 ? 'Light' : c<0.62 ? 'Moderate' : c<0.82 ? 'Heavy' : 'Severe'; }

// ── Achievements ──
const DEBT_ACH = [
  {id:'faced',     name:'Faced the storm',  desc:'Added your first debt',                          ic:'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>'},
  {id:'first_pay', name:'First stroke',     desc:'Logged your first payment',                      ic:'<path d="M20 6 9 17l-5-5"/>'},
  {id:'extra',     name:'Rowing harder',    desc:'Paid more than the minimum on a debt',           ic:'<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>'},
  {id:'p10',       name:'Storm breaking',   desc:'Paid off 10% of your debt',                      ic:'<path d="M12 2v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="M20 12h2"/><path d="m19.1 4.9-1.4 1.4"/><path d="M15.9 13.1A4 4 0 1 0 8 12"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>'},
  {id:'cleared',   name:'First cloud gone', desc:'Paid off a whole debt',                          ic:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'},
  {id:'lightning', name:'Lightning tamed',  desc:'Paid off a debt charging 15% or more',           ic:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>'},
  {id:'p50',       name:'Halfway to calm',  desc:'Paid off half your debt',                        ic:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 3a9 9 0 0 1 0 18" fill="currentColor"/>'},
  {id:'steady',    name:'Steady sailor',    desc:'Made payments in 3 different months',            ic:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>'},
  {id:'p75',       name:'Blue skies',       desc:'Paid off 75% of your debt',                      ic:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/>'},
  {id:'free',      name:'Calm waters',      desc:'Paid off every debt',                            ic:'<path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M12 3v5"/><path d="M8 8h8"/>'},
];
function debtAchCheck(D){
  const all=D.all, pays=[]; all.forEach(d=>(d.transactions||[]).forEach(t=>{ if(t.type==='payment'&&!dtIsMatch(t)) pays.push({...t, min:d.min||0}); }));
  const paidPct = D.denom>0 ? (D.denom-D.bal)/D.denom : 0;
  const months = new Set(pays.map(p=>(p.date||'').slice(0,7)).filter(Boolean));
  const cleared = all.filter(d=>(d.balance||0)<=0 && Math.max(d.origBalance||0,0)>0);
  return {
    faced: all.length>0,
    first_pay: pays.length>0 || paidPct>0,
    extra: pays.some(p=>p.min>0 && p.amount>p.min+0.5),
    p10: paidPct>=0.10, cleared: cleared.length>0,
    lightning: cleared.some(d=>(d.rate||0)>=15),
    p50: paidPct>=0.5, steady: months.size>=3, p75: paidPct>=0.75,
    free: all.length>0 && D.bal<=0,
  };
}
function debtAchUpdate(D){
  const now=debtAchCheck(D);
  const demo = !!(typeof currentUser!=='undefined' && currentUser && currentUser.isDemo);
  if(demo){ _pit.ach=Object.fromEntries(Object.entries(now).filter(([,v])=>v).map(([k])=>[k,'demo'])); return []; }
  const first = !state.debtAch;
  if(first) state.debtAch={};
  const fresh=[];
  DEBT_ACH.forEach(a=>{ if(now[a.id] && !state.debtAch[a.id]){ state.debtAch[a.id]=dpTodayIso(); if(!first) fresh.push(a); } });
  _pit.ach=state.debtAch;
  if(fresh.length || first){ clearTimeout(_pit.saveT); _pit.saveT=setTimeout(()=>{ try{ save(); }catch(e){} },50); }
  return fresh;
}
function debtAchRender(){
  const el=document.getElementById('ds-ach'); if(!el) return;
  const got=_pit.ach||{}, n=DEBT_ACH.filter(a=>got[a.id]).length;
  const next=DEBT_ACH.find(a=>!got[a.id]);
  const D=_pit.D;
  let hint='';
  if(next && D){
    const need=p=>Math.max(0, D.denom*p-(D.denom-D.bal));
    hint = next.id==='p10'?`${fmtW(need(0.10))} more to go` : next.id==='p50'?`${fmtW(need(0.5))} more to go` : next.id==='p75'?`${fmtW(need(0.75))} more to go` : next.id==='free'?`${fmtW(D.bal)} to go` : next.desc;
  }
  el.innerHTML=`<div class="ds-ach-top"><b>Achievements</b><span>${n} of ${DEBT_ACH.length}</span></div>
    <div class="ds-ach-row">${DEBT_ACH.map(a=>`<button type="button" class="ds-badge ${got[a.id]?'got':''}" title="${a.name}: ${a.desc}" aria-label="${a.name}, ${got[a.id]?'earned':'locked'}: ${a.desc}" onclick="debtAchShow('${a.id}',this)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a.ic}</svg></button>`).join('')}</div>
    <div class="ds-ach-next" id="ds-ach-next">${next?`<span>Next:</span> <b>${next.name}</b>. ${hint}`:'<b>Every achievement earned.</b> Nice work.'}</div>`;
}
function debtAchShow(id,btn){
  const a=DEBT_ACH.find(x=>x.id===id), got=(_pit.ach||{})[id], el=document.getElementById('ds-ach-next'); if(!a||!el) return;
  document.querySelectorAll('.ds-badge.sel').forEach(b=>b.classList.remove('sel')); btn.classList.add('sel');
  el.innerHTML = got ? `<b>${a.name}</b>. ${a.desc}.${got!=='demo'?` Earned ${new Date(got+'T12:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'})}.`:''}` : `<span>Locked:</span> <b>${a.name}</b>. ${a.desc}.`;
}

function renderDebtPit(){
  const mount = document.getElementById('dt-pit-mount');
  if(!mount) return;
  if(!(state.debts||[]).length){ mount.innerHTML=''; _pit.built=false; _pit.prevBal=null; pitStop(); return; }
  if(!_pit.built || !mount.querySelector('.ds')){
    mount.innerHTML = `
    <div class="ds">
      <div class="ds-head">
        <div>
          <div class="ds-big" id="ds-big">0%</div>
          <div class="ds-big-sub" id="ds-big-sub">of your debt paid off</div>
        </div>
        <button type="button" class="ds-share" onclick="pitShare()"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>Share</button>
      </div>
      <div class="ds-stage" id="pit-stage" role="img" aria-label="Your debt storm"><canvas></canvas></div>
      <div class="ds-sos" id="ds-sos" role="note" hidden></div>
      <div class="ds-foot">
        <div class="ds-stats">
          <div><span id="ds-date-k">Calm waters by</span><b id="ds-date"></b></div>
          <div><span>Left to pay</span><b id="ds-left"></b></div>
        </div>
        <div class="ds-slider">
          <label for="pit-extra"><span>Calm it faster: pay extra each month</span><b id="ds-extra">+$0</b></label>
          <input type="range" id="pit-extra" min="0" max="1000" step="25" value="${_pit.extra}">
          <div class="ds-chips" role="group" aria-label="Try an extra amount">${[25,50,100,200].map(x=>`<button type="button" onclick="pitTry(${x})">+$${x}</button>`).join('')}</div>
          <div class="ds-msg" id="ds-msg"></div>
        </div>
      </div>
      <div class="ds-ach" id="ds-ach"></div>
    </div>`;
    _pit.built = true;
    _pit.cv = mount.querySelector('canvas'); _pit.ctx = _pit.cv.getContext('2d');
    const stage = document.getElementById('pit-stage');
    document.getElementById('pit-extra').addEventListener('input', e=>{ _pit.extra = +e.target.value; pitText(); if(pitReduce) pitDraw(0); try{ renderDebtMove(); }catch(err){} try{ dtChipRefresh(); }catch(err){} try{ renderDebtPro(); }catch(err){} });
    if('ResizeObserver' in window){ _pit.ro && _pit.ro.disconnect(); _pit.ro = new ResizeObserver(()=>{ pitSize(); pitDraw(0); }); _pit.ro.observe(stage); }
    if('IntersectionObserver' in window){ _pit.io && _pit.io.disconnect(); _pit.io = new IntersectionObserver(en=>{ _pit.visible = en[0].isIntersecting; if(_pit.visible) pitStart(); }); _pit.io.observe(stage); }
    pitSize();
    const d0 = pitData(); _pit.r = _pit.rT = d0.r; _pit.c = _pit.cT = d0.chaos; // first paint: no animation
  }
  pitText();
  pitStart();
}

function pitTry(x){
  const r=document.getElementById('pit-extra'); if(!r) return;
  r.value=String(x); r.dispatchEvent(new Event('input'));
  try{ QA.log('debt_try',{x}); }catch(e){}
}
function pitText(){
  const D = pitData(); _pit.D = D;
  _pit.rT = D.r; _pit.cT = D.chaos;
  // payoff moments
  const now = {}; D.all.forEach(d=>{ const key=(d.id||d.name||'')+''; now[key]=(now[key]||0)+Math.max(0,d.balance||0); });
  if(_pit.prevBal){
    let paid=0; const cleared=[];
    Object.keys(now).forEach(key=>{ const was=_pit.prevBal[key]; if(was===undefined) return; if(now[key]<was-0.5) paid+=was-now[key]; if(was>0.5 && now[key]<=0.5){ const d=D.all.find(x=>((x.id||x.name||'')+'')===key); cleared.push(d?d.name:key); } });
    if(paid>0) _pit.floats.push({txt:`−${fmtW(paid)}`, life:2.2, max:2.2});
    if(cleared.length){ _pit.banner={txt: D.bal<=0 ? 'Calm waters. You made it!' : `${cleared[0]} cleared!`, life:3}; _pit.confetti=2.2; }
  }
  _pit.prevBal = now;
  const fresh = debtAchUpdate(D);
  if(fresh.length){
    const a=fresh[fresh.length-1];
    if(!_pit.banner) _pit.banner={txt:`Achievement: ${a.name}`, life:3};
    _pit.confetti=Math.max(_pit.confetti,1.6);
    if(typeof showToast==='function') setTimeout(()=>showToast(fresh.length>1 ? `<strong>${fresh.length} achievements unlocked</strong><br>${fresh.map(x=>x.name).join(', ')}.` : `<strong>Achievement unlocked: ${a.name}</strong><br>${a.desc}.`), 900);
  }
  const outPct = D.bal<=0 ? 100 : Math.max(0, Math.min(99, Math.floor((1-D.r)*100)));
  _pit.outPct = outPct;
  const set=(id,h)=>{ const e=document.getElementById(id); if(e) e.innerHTML=h; };
  const p = D.plan, b = D.base, lvl=dsLevel(D.chaos);
  set('ds-big', D.bal<=0 ? 'Debt-free' : `${outPct}%`);
  set('ds-big-sub', D.bal<=0 ? `Calm waters. You paid off ${fmtW(D.denom)}.` : 'of your debt paid off');
  set('ds-left', fmtW(D.bal));
  set('ds-extra', `+${fmtW(_pit.extra)}`);
  set('ds-date', D.bal<=0 ? 'Now' : p.canFinish ? pitShortDate(p.months) : p.why==='long' ? '50+ years' : 'Not yet');
  // with the slider above $0 this date is a what-if, not the plan in the hero, so it says so
  set('ds-date-k', D.bal>0 && _pit.extra>0 ? `If you add ${fmtW(_pit.extra)} a month` : 'Calm waters by');
  let msg;
  if(D.bal<=0) msg = `Point that money at your TFSA now.`;
  else if(!p.canFinish && p.why==='long') msg = `At these payments the storm takes more than 50 years to clear. Slide right to bring it closer.`;
  else if(!p.canFinish) msg = `Interest is feeding the storm faster than you pay. Slide right until it starts to clear.`;
  else if(_pit.extra<=0) msg = `Slide to see how much sooner the storm clears.`;
  else if(!b.canFinish) msg = `That's enough to start clearing the storm. Calm in <b>${monthsToDuration(p.months)}</b>.`;
  else {
    const sooner = b.months - p.months, saved = Math.max(0, b.interest - p.interest);
    msg = sooner>0 ? `Calm <b>${sooner} month${sooner===1?'':'s'} sooner</b>, and <b>${fmtW(saved)}</b> less interest.` : `<b>${fmtW(saved)}</b> less interest.`;
  }
  set('ds-msg', msg);
  debtAchRender();
  const st=document.getElementById('pit-stage');
  if(st) st.setAttribute('aria-label', D.bal<=0 ? 'Calm water at sunset: you are debt-free' : `Debt storm level ${lvl}. You have paid off ${outPct}% of your debt.`);
}

function pitSize(){
  if(!_pit.cv) return;
  const st=_pit.cv.parentElement, dpr=Math.min(2, window.devicePixelRatio||1);
  _pit.W = st.clientWidth; _pit.H = st.clientHeight;
  _pit.cv.width = Math.round(_pit.W*dpr); _pit.cv.height = Math.round(_pit.H*dpr);
  _pit.ctx.setTransform(dpr,0,0,dpr,0,0);
}
function pitStart(){
  if(pitReduce){ pitDraw(0); return; }
  if(_pit.raf) return;
  _pit.last = performance.now();
  const loop = now=>{
    const page=document.getElementById('page-debt');
    if(!_pit.visible || !_pit.cv || !_pit.cv.isConnected || (page && !page.classList.contains('active'))){ _pit.raf=null; return; }
    const dt = Math.min(0.05, (now-_pit.last)/1000); _pit.last = now;
    pitDraw(dt);
    _pit.raf = requestAnimationFrame(loop);
  };
  _pit.raf = requestAnimationFrame(loop);
}
function pitStop(){ if(_pit.raf) cancelAnimationFrame(_pit.raf); _pit.raf=null; }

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
  {
    const pl = (_pit.share || !(_pit.extra>0)) ? D.base : D.plan;   // the share card always shows the plan, never a slider what-if
    const lbl = free ? 'Debt-free!' : pl.canFinish ? `${pl===D.base?'Calm by':'With +$'+_pit.extra+':'} ${pitShortDate(pl.months)}` : pl.why==='long' ? 'Over 50 years away' : 'Not in sight yet';
    ctx.font=`700 ${11*k}px ${DS_FONT}`; const tw=ctx.measureText(lbl).width+16*k;
    const tx=Math.max(6, Math.min(W-tw-6, fX-tw+12*k)), ty=fBase-56*k;
    ctx.fillStyle='rgba(8,12,18,0.78)'; dsRR(ctx,tx,ty,tw,21*k,10.5*k); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,0.12)'; ctx.lineWidth=1; ctx.stroke();
    ctx.fillStyle=free?'#bbf7d0':'#f1f5f9'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(lbl,tx+8*k,ty+10.8*k); ctx.textBaseline='alphabetic';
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
      const tx=Math.max(4,Math.min(W-tw-4,cl.x-tw/2)), ty=cl.y+cl.R*0.6+5*k;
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

  // ── Storm level, payments, banners ──
  if(!share){
    const lvl=dsLevel(_pit.cT), col=free?'#4ade80':_pit.cT>=0.82?'#f87171':_pit.cT>=0.62?'#fb923c':_pit.cT>=0.42?'#fbbf24':'#86efac';
    ctx.font=`700 ${11*k}px ${DS_FONT}`; const txt=free?'Calm waters':`Storm: ${lvl}`; const tw=ctx.measureText(txt).width+32*k;
    ctx.fillStyle='rgba(8,12,18,0.74)'; dsRR(ctx,10*k,10*k,tw,24*k,12*k); ctx.fill(); ctx.strokeStyle='rgba(255,255,255,0.12)'; ctx.lineWidth=1; ctx.stroke();
    const pulse=still?1:0.75+0.25*Math.sin(t*(2+4*c));
    ctx.fillStyle=col; ctx.globalAlpha=pulse; ctx.beginPath(); ctx.arc(22*k,22*k,4.2*k,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1;
    ctx.fillStyle='#f1f5f9'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(txt,32*k,22.5*k); ctx.textBaseline='alphabetic';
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

// ── Share: a 1080x1350 card with the scene, the percent and the date. No dollar amounts or debt names. ──
async function pitShareImage(){
  try{ await document.fonts.ready; }catch(e){}
  const D=_pit.D||pitData(), W=1080, H=1350, pad=60;
  const cv=document.createElement('canvas'); cv.width=W; cv.height=H; const x=cv.getContext('2d');
  const disp="'Bricolage Grotesque', Geist, sans-serif", body="Geist, Inter, sans-serif";
  x.fillStyle='#0b0f17'; x.fillRect(0,0,W,H);
  const gl=x.createRadialGradient(W*0.9,0,0,W*0.9,0,W); gl.addColorStop(0,'rgba(74,222,128,0.16)'); gl.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=gl; x.fillRect(0,0,W,H);
  x.fillStyle='#4ade80'; dsRR(x,pad,pad,54,54,14); x.fill();
  x.fillStyle='#06140b'; x.font=`800 34px ${disp}`; x.textAlign='center'; x.textBaseline='middle'; x.fillText('Q',pad+27,pad+29);
  x.textAlign='left'; x.fillStyle='#e8edf8'; x.font=`700 30px ${disp}`; x.fillText('Qualisight',pad+72,pad+28); x.textBaseline='alphabetic';
  const free=D.bal<=0, pct=_pit.outPct??0, lvl=dsLevel(D.chaos);
  x.fillStyle='#4ade80'; x.font=`800 ${free?160:210}px ${disp}`; x.fillText(free?'Debt-free':`${pct}%`, pad-8, 340);
  x.fillStyle='#ffffff'; x.font=`800 58px ${disp}`; x.fillText(free?'The storm is over.':'of my debt paid off', pad, 420);
  x.fillStyle='#9aa4b8'; x.font=`500 32px ${body}`;
  x.fillText(free?'Calm waters from here on.':`Storm level: ${lvl}.${D.base.canFinish?` Calm by ${monthsToDateLabel(D.base.months)}.`:''}`, pad, 474);
  const ty=530, tw=W-pad*2, th=H-ty-150, sw=560, sh=Math.round(sw*th/tw), scale=tw/sw;
  const tile=document.createElement('canvas'); tile.width=Math.round(sw*scale); tile.height=Math.round(sh*scale);
  const keep={cv:_pit.cv,ctx:_pit.ctx,W:_pit.W,H:_pit.H,parts:_pit.parts,drops:_pit.drops,r:_pit.r,c:_pit.c,bx:_pit.bx,floats:_pit.floats,banner:_pit.banner,bolt:_pit.bolt,flash:_pit.flash};
  try{
    _pit.cv=tile; _pit.ctx=tile.getContext('2d'); _pit.ctx.setTransform(scale,0,0,scale,0,0); _pit.W=sw; _pit.H=sh; _pit.share=true;
    _pit.r=_pit.rT; _pit.c=_pit.cT; _pit.bx=undefined; _pit.parts=[]; _pit.drops=[]; _pit.floats=[]; _pit.banner=null; _pit.bolt=null; _pit.flash=0;
    pitDraw(0);
  } finally { Object.assign(_pit,keep); _pit.share=false; }
  x.save(); dsRR(x,pad,ty,tw,th,30); x.clip(); x.drawImage(tile,pad,ty,tw,th); x.restore();
  x.fillStyle='#ffffff'; x.font=`800 38px ${disp}`; x.fillText('Calm your debt storm at qualisight.ca',pad,H-62);
  return cv;
}
function pitShareCaption(){
  const D=_pit.D||pitData();
  if(D.bal<=0) return `My debt storm is over. Every debt paid off. Track yours at qualisight.ca`;
  const cu=chalUrl();
  return `My debt storm is down to "${dsLevel(D.chaos)}". ${_pit.outPct??0}% paid off${D.base.canFinish?`, calm by ${monthsToDateLabel(D.base.months)}`:''}. ${cu?`Can you beat my date? ${cu.replace('https://','')}`:'Track yours at qualisight.ca'}`;
}
async function pitShare(){
  groveShareEnsureModal();
  const ov=document.getElementById('gs-overlay'), img=document.getElementById('gs-img');
  _grove.shareVariant='pit';
  document.getElementById('gs-title').textContent='Share your debt storm';
  document.getElementById('gs-sub').textContent='Your percent, storm level and date only. No dollar amounts or debt names.';
  document.getElementById('gs-cap').textContent=pitShareCaption();
  chalButton(true);
  document.getElementById('gs-loading').textContent='Drawing your storm…';
  img.removeAttribute('src'); img.alt='Your debt storm share image'; document.getElementById('gs-loading').hidden=false;
  ov.classList.add('open');
  const cv=await pitShareImage();
  _grove.shareBlob=await new Promise(r=>cv.toBlob(r,'image/png'));
  if(_grove.shareUrl) URL.revokeObjectURL(_grove.shareUrl);
  _grove.shareUrl=URL.createObjectURL(_grove.shareBlob); img.src=_grove.shareUrl;
  document.getElementById('gs-loading').hidden=true;
  const file=new File([_grove.shareBlob],'my-debt-storm.png',{type:'image/png'});
  document.getElementById('gs-share').hidden=!(navigator.canShare && navigator.canShare({files:[file]}));
}

// ══════════════════════════════════════════
// DEBT PRO TOOLS (part of Premium)
// Compare plans, a month-by-month plan, payment-date reminders, milestones and coach questions.
// The plan is worked out by the debt-pro server function, which also checks access. The browser only
// draws what comes back, so there is no second payoff calculation here and nothing to unlock in the console.
// The free debt tools above (date, storm, slider, snowball or avalanche, payment logging) do not depend on this.
// ══════════════════════════════════════════
const _dp = { key:'', data:null, lock:null, st:'idle', t:null, seq:0, seen:'', stale:false, rows:{} };
let serverDebtTrial = null; // start of this account's Debt Pro trial, as the server recorded it
async function loadDebtTrial(){
  serverDebtTrial = null;
  if(!currentUser || currentUser.isDemo) return null;
  try{
    const { data } = await sb.from('debt_trials').select('started_at').eq('user_id', currentUser.id).maybeSingle();
    serverDebtTrial = (data && data.started_at) || null;
  }catch(e){}
  return serverDebtTrial;
}
function debtTrialMsLeft(){
  if(!serverDebtTrial) return 0;
  const t = new Date(serverDebtTrial).getTime();
  return isNaN(t) ? 0 : t + TRIAL_DAYS*864e5 - Date.now();
}
// The coach is open to subscribers, the sign-up trial and the Debt Pro trial. The server checks the same three.
function canUseCoach(){ try{ return canAccessPremium() || debtTrialMsLeft() > 0; }catch(e){ return false; } }

function dpLog(n,p){ try{ QA.log(n,p||{}); }catch(e){} }
function dpMonth(m){ try{ return pitShortDate(m); }catch(e){ return m+' months'; } }
function dpDay(iso){ try{ return new Date(iso+'T12:00:00').toLocaleDateString('en-CA',{month:'short',day:'numeric'}); }catch(e){ return iso; } }
function dpInputs(){
  const demo = !!(currentUser && currentUser.isDemo);
  const debts = (state.debts||[]).map((d,i)=>({ i, name:String(d.name||'Debt').slice(0,60), balance:dtBal(d), rate:dtRate(d), min:dtMin(d), due:d.due||null })).filter(d=>d.balance>0);
  const freed = dtFreed();   // payments freed by paid-off debts: the server adds them to the plan exactly as pitSim does
  const extra = Math.max(0, Math.round(+_pit.extra||0)), strategy = state.debtStrategy==='avalanche' ? 'avalanche' : 'snowball';
  return { demo, n:debts.length, body: demo ? { action:'plan', demo:true, extra, strategy, v:2 } : { action:'plan', debts, extra, strategy, freed, v:2 } };
}
function dpOnDebtPage(){ const p=document.getElementById('page-debt'); return !!(p && p.classList.contains('active')); }

function renderDebtPro(){
  const el = document.getElementById('dt-pro-mount'); if(!el) return;
  if(window._lpSandbox) return;                       // landing previews never call the server
  if(!currentUser){ el.innerHTML=''; return; }
  const inp = dpInputs();
  if(!inp.n){ el.innerHTML=''; _dp.key=''; _dp.data=null; _dp.lock=null; _dp.st='idle'; clearTimeout(_dp.t); _dp.seq++; return; }
  if(!dpOnDebtPage()) return;                         // only when the person is looking at the Debt page
  const key = (currentUser.id||'demo')+'|'+JSON.stringify(inp.body);
  if(key===_dp.key && _dp.st!=='idle'){ if(!el.firstChild) dpDraw(); return; }
  const fresh = !_dp.key || _dp.key.split('|')[0] !== String(currentUser.id||'demo');
  if(fresh){ _dp.data=null; _dp.lock=null; }
  _dp.key = key;
  if(!_dp.data){ _dp.st='loading'; dpDraw(); } else { const s=el.querySelector('.dp'); if(s) s.setAttribute('aria-busy','true'); }
  clearTimeout(_dp.t); const seq = ++_dp.seq;
  _dp.t = setTimeout(()=>dpFetch(seq, inp.body), _dp.data ? 450 : 60);
}
async function dpCall(body){
  let d=null, status=0;
  try{
    const r = await sb.functions.invoke('debt-pro', { body });
    if(r.error){ status = (r.error.context && r.error.context.status) || 0; try{ d = await r.error.context.json(); }catch(e){} }
    else { d = r.data; status = 200; }
  }catch(e){}
  return { d, status };
}
async function dpFetch(seq, body){
  const { d, status } = await dpCall(body);
  if(seq !== _dp.seq) return;                         // a newer request is on its way
  _dp.stale = false;
  if(status===200 && d && d.plans){
    _dp.data = d; _dp.lock = null; _dp.st = 'open';
    if(d.trial_started) serverDebtTrial = d.trial_started;
    if(d.started){ dpLog('dp_trial_start'); try{ renderCoachAsk(); }catch(e){} }
  } else if(status===402){
    _dp.data = null; _dp.lock = d || {}; _dp.st = 'locked';
    if(d && d.trial_started) serverDebtTrial = d.trial_started;
  } else if(_dp.data){
    _dp.st = 'open'; _dp.stale = true; _dp.key = '';   // keep the last good plan on screen and try again on the next change
  } else {
    _dp.st = 'error'; dpLog('dp_error',{ s:status });
  }
  dpDraw();
}
function dpRetry(){ _dp.key=''; _dp.st='idle'; renderDebtPro(); }

function dpDraw(){
  const el = document.getElementById('dt-pro-mount'); if(!el) return;
  const demo = !!(currentUser && currentUser.isDemo);
  const head = (tag, sub) => `<div class="dp-head"><div><h3 id="dp-title">Debt Pro tools</h3><p>${sub}</p></div>${tag?`<span class="dp-tag">${tag}</span>`:''}</div>`;
  if(_dp.st==='loading'){
    el.innerHTML = `<section class="dp" aria-labelledby="dp-title" aria-busy="true">${head('', 'Working out your plan…')}<div class="dp-skel"><i></i><i></i><i></i></div></section>`;
    return;
  }
  if(_dp.st==='error'){
    el.innerHTML = `<section class="dp" aria-labelledby="dp-title">${head('', 'Compare plans and see what to pay each month.')}
      <p class="dp-note">We could not load your plan just now. Your debts are safe, and the free tools above still work. Check your connection, then try again.</p>
      <button type="button" class="btn dp-btn" onclick="dpRetry()">Try again</button></section>`;
    return;
  }
  if(_dp.st==='locked'){
    const t = _dp.lock && _dp.lock.teaser;
    const mine = t && t.interest>0 ? `<p class="dp-save">On your numbers, ${t.vs==='no_extra'?'the extra you set':'your plan'} costs about <b>${fmtW(t.interest)} less interest</b>${t.months>0?` and ends <b>${t.months} month${t.months===1?'':'s'} sooner</b>`:''} than ${t.vs==='no_extra'?'paying no extra':'minimums with no roll-over'}. Debt Pro tools show you how, month by month.</p>` : '';
    el.innerHTML = `<section class="dp dp-locked" aria-labelledby="dp-title">${head('Premium', 'Your free trial of these tools has ended.')}
      <p class="dp-note">Your debt-free date, the storm and payment logging are still free, and they always will be.</p>
      ${mine}
      <ul class="dp-list">
        <li><b>Compare plans side by side.</b> Minimums only, snowball and avalanche, with any extra amount.</li>
        <li><b>Your month-by-month plan.</b> What to pay on each debt, this month and the next 12.</li>
        <li><b>A reminder for each payment date.</b> In your own calendar, no email.</li>
        <li><b>A coach that answers from your numbers.</b> Which debt first, and what an extra $50 does.</li>
        <li><b>Am I on track?</b> Each month, see if you are ahead of your plan or behind it.</li>
        <li><b>What-ifs.</b> What a tax refund, a lower rate or a consolidation loan would really do.</li>
        <li><b>A script to call your bank for a lower rate.</b> Plus what a 5-point cut would save you.</li>
        <li><b>Your whole plan as a spreadsheet.</b> Every month, every debt, ready for Excel or Google Sheets.</li>
      </ul>
      <button type="button" class="btn btn-primary dp-btn" onclick="dpUpgrade()">See Premium, CA$12 a month</button>
      <p class="dp-fine">Nothing is charged unless you choose to subscribe. Cancel anytime in Settings.</p></section>`;
    dpSeen('locked');
    return;
  }
  const D = _dp.data; if(!D){ el.innerHTML=''; return; }
  const P = D.plans, strat = D.strategy, cur = P[strat];
  let endTxt=''; try{ if(D.ends) endTxt = new Date(D.ends).toLocaleDateString('en-CA',{month:'long',day:'numeric'}); }catch(e){}
  const tag = demo ? 'Sample' : D.why==='trial' ? (endTxt ? 'Free until '+endTxt : 'Free trial') : 'Premium';
  const note = demo ? `<p class="dp-note">This is the plan for the sample debts. With a free account you see your own.</p>`
    : D.why==='trial' ? `<p class="dp-note">These tools are free for you${endTxt?' until <b>'+endTxt+'</b>':''}. No card needed and nothing is charged. After that they are part of Premium (CA$12 a month). Your debt-free date, the storm and payment logging stay free.</p>` : '';
  const stale = _dp.stale ? `<p class="dp-note dp-warn">We could not refresh your plan just now, so this is the last one we worked out. <button type="button" class="dp-link" onclick="dpRetry()">Try again</button></p>` : '';

  // Extra amount
  const extra = `<p class="dp-using">${D.extra>0?`Using <b>+$${Number(D.extra).toLocaleString('en-CA')} a month</b> from the slider above.`:'Using minimums plus no extra. Move the slider above to add an extra amount.'}${D.freed>0?` It counts the ${fmtPlain(D.freed)} a month freed by debts you paid off.`:''} <button type="button" class="dp-link" onclick="dpToSlider()">Change</button></p>`;

  // Compare cards
  // With one debt, snowball and avalanche are the same thing, so show one plan card instead of two.
  const one = D.month.length===1;
  const cardDef = one ? [['min','Minimum only','Pay the minimum and nothing more.'],[strat,'Your plan',D.freed>0?'Your minimum, plus money freed by debts you paid off.':'Your minimum each month.']]
    : [['min','Minimums, no roll-over','Pay each minimum. When a debt is paid off, keep its payment and do not move it on.'],['snowball','Snowball','Smallest balance first. Freed payments roll to the next debt.'],['avalanche','Avalanche','Highest interest rate first. Freed payments roll to the next debt.']];
  const cards = cardDef.map(([k,title,how])=>{
    const p = P[k], mine = k===strat;
    const big = p.canFinish ? dpMonth(p.months) : p.long ? 'Over 50 years' : 'Not finishing';
    const lines = p.canFinish
      ? `<div class="dp-kv"><span>Time</span><b>${monthsToDuration(p.months)}</b></div><div class="dp-kv"><span>Interest</span><b>${fmtW(p.interest)}</b></div>${p.first?`<div class="dp-kv"><span>First debt gone</span><b>${escHtml(p.first.name)}, ${dpMonth(p.first.months)}</b></div>`:''}`
      : `<div class="dp-kv dp-kv-wide"><span>${p.long?'At these payments it takes more than 50 years. Add an extra amount above.':'The payments do not cover the interest yet. Add an extra amount above.'}</span></div>`;
    const badge = one ? '' : mine ? '<em class="dp-badge">Your plan</em>' : (D.best===k ? '<em class="dp-badge alt">Least interest</em>' : '');
    const act = k==='min' ? '' : mine ? '' : `<button type="button" class="dp-use" onclick="dpUse('${k}')">Use ${title.toLowerCase()}</button>`;
    return `<div class="dp-card ${mine?'mine':''} ${k==='min'?'base':''}"><div class="dp-card-top"><b>${title}</b>${badge}</div><div class="dp-card-how">${how}${k==='min'?'':D.extra>0?` Plus $${Number(D.extra).toLocaleString('en-CA')} a month.`:''}</div><div class="dp-card-date ${p.canFinish?'':'never'}">${big}</div>${lines}${act}</div>`;
  }).join('');
  const same = !one && D.best==='same' ? `<p class="dp-fine">Snowball and avalanche come out the same for your debts right now, so pick the one that keeps you going.</p>` : '';
  const S = D.saved;
  // 11. one baseline: "saved" compares the plan with the same plan at no extra, the same thing the storm slider says.
  // (A server that has not been updated yet still compares with minimums and no roll-over, and is labelled that way.)
  const vsNoExtra = !!(S && S.vs==='no_extra');
  const saved = !cur.canFinish ? '' : S && S.baseNever ? `<p class="dp-save">${vsNoExtra?'With no extra':'On minimums only'}, this debt would not get paid off. Your plan clears it by <b>${dpMonth(cur.months)}</b>.</p>`
    : S && (S.interest>=1 || S.months>0) ? (vsNoExtra
        ? `<p class="dp-save">Your extra <b>$${Number(D.extra).toLocaleString('en-CA')} a month</b> ends your plan <b>${S.months} month${S.months===1?'':'s'} sooner</b> and costs <b>${fmtW(S.interest)} less interest</b> than paying no extra.</p>`
        : `<p class="dp-save">Compared with minimums and no roll-over, your plan ends <b>${S.months} month${S.months===1?'':'s'} sooner</b> and costs <b>${fmtW(S.interest)} less interest</b>.</p>`)
    : `<p class="dp-save">This is your plan with no extra amount. Tap an extra amount to see what it changes.</p>`;

  // This month
  const mTotal = D.month.reduce((s,r)=>s+r.pay,0);
  const month = `<h4>This month</h4><div class="dp-rows">${D.month.map((r,k)=>`<div class="dp-row"><div><b>${escHtml(r.name)}</b><span>${r.over>0.5?`Minimum ${fmtPlain(r.pay-r.over)} plus ${fmtPlain(r.over)} extra`:k===0&&D.month.length>1?'Minimum for now. Extra money goes here first.':'Minimum'}</span></div><strong>${fmtPlain(r.pay)}</strong></div>`).join('')}<div class="dp-row total"><div><b>Total this month</b></div><strong>${fmtPlain(Math.round(mTotal*100)/100)}</strong></div></div>`;

  // Next 12 months and when each debt is gone
  const sched = D.schedule.length ? `<details class="dp-more" ontoggle="if(this.open)dpLog('dp_months_open')"><summary>See the next ${D.schedule.length} months</summary><div class="dp-table" role="table" aria-label="Month by month plan"><div class="dp-tr dp-th" role="row"><span role="columnheader">Month</span><span role="columnheader">You pay</span><span role="columnheader">Still owed</span></div>${D.schedule.map(r=>`<div class="dp-tr" role="row"><span role="cell">${dpMonth(r.m)}</span><span role="cell">${fmtPlain(r.total)}</span><span role="cell">${fmtW(r.left)}</span></div>`).join('')}</div><p class="dp-fine">When a debt is gone, its payment moves to the next one, so the total stays the same until the end.</p></details>` : '';
  const miles = cur.canFinish && D.milestones.length ? `<h4>Milestones ahead</h4><div class="dp-miles">${D.milestones.map(m=>`<div><b>${m.pct===100?'Debt-free':m.pct+'% paid off'}</b><span>${dpMonth(m.months)}</span></div>`).join('')}</div>${D.clear.length>1?`<div class="dp-clear">${D.clear.map(c=>`<span><b>${escHtml(c.name)}</b> gone ${dpMonth(c.months)}</span>`).join('')}</div>`:''}` : '';

  // Payment dates
  let dates='';
  if(demo){
    dates = `<h4>Payment dates</h4><div class="dp-rows">${D.due.map(u=>`<div class="dp-row"><div><b>${escHtml(u.name)}</b><span>Due ${dpDay(u.date)}${u.inDays===0?', today':u.inDays===1?', tomorrow':', in '+u.inDays+' days'}</span></div><strong>${fmtPlain(u.pay)}</strong></div>`).join('')}</div><p class="dp-fine">With an account you set each payment date and add reminders to your own calendar.</p>`;
  } else {
    const opt = v => `<option value="">Not set</option>`+Array.from({length:28},(_,k)=>k+1).map(n=>`<option value="${n}" ${v===n?'selected':''}>${n}</option>`).join('')+`<option value="31" ${v===31?'selected':''}>Last day</option>`;
    const dueBy = {}; D.due.forEach(u=>{ dueBy[u.i]=u; });
    const live = (state.debts||[]).map((d,i)=>({d,i})).filter(x=>x.d.balance>0);
    _dp.rows = {}; live.forEach(({d,i})=>{ _dp.rows[i]=d; });   // the list can be re-sorted elsewhere, so remember which debt each row is
    const soon = D.due.filter(u=>u.inDays<=7);
    dates = `<h4>Payment dates</h4>${soon.length?`<div class="dp-soon"><b>Due this week</b>${soon.map(u=>`<span>${escHtml(u.name)}: ${fmtPlain(u.pay)} ${u.inDays===0?'today':u.inDays===1?'tomorrow':'on '+dpDay(u.date)}</span>`).join('')}</div>`:''}
      <div class="dp-rows">${live.map(({d,i})=>`<div class="dp-row"><div><b>${escHtml(String(d.name||'Debt'))}</b><span>${dueBy[i]?'Next: '+dpDay(dueBy[i].date):'Pick the day your payment is due'}</span></div><label class="dp-due"><select onchange="dpDue(${i},this.value)" aria-label="Day of the month the ${escHtml(String(d.name||'debt'))} payment is due">${opt(+d.due||0)}</select></label></div>`).join('')}</div>
      <button type="button" class="btn dp-btn" id="dp-ics" onclick="dpIcs()" ${D.due.length?'':'disabled'}>${D.due.length?'Add reminders to my calendar':'Pick a date to add reminders'}</button>
      <p class="dp-fine">You get a reminder 2 days before each payment and on the day. It goes in your own calendar. We never email you.</p>`;
  }

  // Coach
  const many = D.month.length>1;
  const coach = `<h4>Ask the coach</h4><div class="dp-ask">${[['first', many?'Which debt first, and why?':'How do I finish sooner?'],['extra','What if I pay $50 more?'],['real','Is my plan realistic?']].map(([k,l])=>`<button type="button" onclick="dpAsk('${k}')">${l}</button>`).join('')}</div>`;

  // Honest worth-it line, for people still in the free trial
  let worth='';
  if(!demo && D.why==='trial' && D.worth && D.worth.saved!==null){
    const w=D.worth;
    const vsTxt = (D.saved && D.saved.vs==='no_extra') ? 'compared with paying no extra' : 'compared with minimums and no roll-over';
    worth = w.saved > w.cost
      ? `<p class="dp-worth"><b>Is Premium worth it for you?</b> Your plan saves about ${fmtW(w.saved)} in interest ${vsTxt}. Premium for the whole plan would cost about ${fmtW(w.cost)} ($${w.price} a month for ${cur.months} months). The free tools already give you your date. Premium adds this breakdown, the reminders and the coach.</p>`
      : w.saved < 1
      ? `<p class="dp-worth"><b>Is Premium worth it for you?</b> Maybe not. Premium for the whole plan would cost about ${fmtW(w.cost)}, and with no extra payment there is no interest saving to set against it. The free tools may be all you need.</p>`
      : `<p class="dp-worth"><b>Is Premium worth it for you?</b> Maybe not. Premium for the whole plan would cost about ${fmtW(w.cost)}, and your plan saves about ${fmtW(w.saved)} in interest ${vsTxt}. For a debt this size, the free tools may be all you need.</p>`;
  }

  // Where this month's payment goes
  const SP = D.split;
  const split = SP && SP.pay > 0 ? (()=>{ const ip=Math.max(2,Math.min(98,Math.round(SP.interest/SP.pay*100)));
    return `<div class="dp-split"><div class="dp-split-bar" role="img" aria-label="${Math.round(SP.interest/SP.pay*100)} percent of this month's payment goes to interest"><i style="width:${ip}%"></i></div>
      <p>Of your <b>${fmtW(SP.pay)}</b> this month, about <b class="neg">${fmtW(SP.interest)}</b> goes to interest (about ${fmtPlain(Math.round(SP.perDay*100)/100)} a day) and <b>${fmtW(SP.principal)}</b> pays down what you owe. That interest share shrinks every month you stick to the plan.</p></div>`; })() : '';

  const track = dpTrackHtml(D, demo);
  const whatif = dpSec('wi','What if...', dpWhatIfHtml(D));
  const csvBtn = cur.canFinish ? `<button type="button" class="btn dp-btn dp-csv" onclick="dpCsv()">Download my whole plan (spreadsheet)</button><p class="dp-fine">Every month until you are debt-free: what to pay on each debt, the interest, and what is left. Opens in Excel, Numbers or Google Sheets.</p>` : '';

  el.innerHTML = `<section class="dp" aria-labelledby="dp-title">${head(tag, 'Compare plans, see what to pay each month, and get a reminder for each payment.')}
    ${note}${stale}${track}${extra}
    ${split}${saved}
    ${dpSec('cmp','Compare plans side by side',`<div class="dp-cards ${one?'dp-two':''}">${cards}</div>${same}`)}
    ${whatif}
    ${dpSec('due','Payment dates and reminders',dates.replace('<h4>Payment dates</h4>',''))}
    ${miles?dpSec('mile','Milestones ahead',miles.replace('<h4>Milestones ahead</h4>','')):''}
    ${sched}${csvBtn}${coach}${worth}
    <p class="dp-fine">These are estimates. They assume your payments stay the same, today's interest rates and no new borrowing. This is not financial advice.</p></section>`;
  dpSeen(demo ? 'demo' : D.why);
}
function dpSec(k,title,body){
  if(!_dp.open) _dp.open={};
  return `<details class="dp-sec" ${_dp.open[k]?'open':''} ontoggle="_dp.open['${k}']=this.open;if(this.open)dpLog('dp_sec',{k:'${k}'})"><summary>${title}</summary><div class="dp-sec-body">${body}</div></details>`;
}
// ── Am I on track? A snapshot of the plan's expected balances, compared with what is owed now ──
function dpTodayIso(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function dpTrackHtml(D, demo){
  const T = state.debtTrack, owed = (state.debts||[]).reduce((s,d)=>s+Math.max(0,+d.balance||0),0);
  const startBtn = `<button type="button" class="btn btn-primary dp-btn" onclick="dpTrackStart()">Start tracking this plan</button>`;
  if(!T || !Array.isArray(T.path) || !T.path.length){
    if(!D.path || !D.path.length) return '';
    return `<div class="dp-track"><b>Am I on track?</b><p>Lock in this plan and Qualisight checks it every month: are you ahead of it or behind? Log your payments and it stays right.</p>${startBtn}</div>`;
  }
  const started = new Date(T.d+'T12:00:00'), el = Math.max(0,(Date.now()-started.getTime())/(30.44*864e5));
  const when = started.toLocaleDateString('en-CA',{month:'long',day:'numeric',year:'numeric'});
  const restart = `<button type="button" class="dp-link" onclick="dpTrackStart(true)">Restart with today's numbers</button>`;
  if(owed > T.total + Math.max(50, T.total*0.02)){
    if(!_dp.tl){ _dp.tl=1; dpLog('dp_track_view',{s:'more'}); }
    return `<div class="dp-track warn"><b>You owe more than when you started tracking</b><p>You started on ${when} owing ${fmtW(T.total)}. You owe ${fmtW(owed)} now, maybe because a debt was added or a balance went up. Restart tracking so the check matches your plan.</p>${restart}</div>`;
  }
  const idx = T.path.findIndex(l=>l<=owed+0.5);           // the month the plan expected you to reach what you owe now
  const planMonth = idx<0 ? T.path.length : idx+1, at = Math.min(T.path.length, Math.floor(el));
  const expected = at<=0 ? T.total : T.path[at-1];
  const diff = Math.round((planMonth - el)*10)/10;
  let cls='', head='', line='';
  if(el < 0.75){ head='Tracking started'; line=`You started on ${when} owing ${fmtW(T.total)}. Check back after your next payment. Log each payment so this stays right.`; }
  else if(owed<=0.5){ cls='good'; head='Debt-free'; line='You finished the plan. Every dollar that went to debt is yours again.'; }
  else if(diff>=1){ cls='good'; const n=Math.round(diff); head=`About ${n} month${n===1?'':'s'} ahead of plan`; line=`The plan expected you to owe about ${fmtW(expected)} by now. You owe ${fmtW(owed)}. Keep going.`; }
  else if(diff>-1){ cls='good'; head='Right on plan'; line=`The plan expected about ${fmtW(expected)} by now, and you owe ${fmtW(owed)}.`; }
  else { cls='behind'; const n=Math.round(-diff); head=`About ${n} month${n===1?'':'s'} behind plan`; line=`The plan expected about ${fmtW(expected)} by now. You owe ${fmtW(owed)}. If you made payments you have not logged yet, log them and this will catch up. If money is tight, a smaller extra amount still moves your date.`; }
  if(el>=0.75 && !_dp.tl){ _dp.tl=1; dpLog('dp_track_view',{s:cls||'start'}); }
  return `<div class="dp-track ${cls}"><span class="dp-track-k">Am I on track?</span><b>${head}</b><p>${line}</p><p class="dp-fine">Tracking since ${when}. ${restart}</p></div>`;
}
function dpTrackStart(again){
  const D=_dp.data; if(!D || !D.path || !D.path.length) return;
  state.debtTrack={ d:dpTodayIso(), total:Math.round(D.total), path:D.path.slice(0,120), strategy:D.strategy, extra:D.extra };
  save(); dpLog('dp_track_start',{again:!!again}); dpDraw();
  showToast(`<strong>Tracking started.</strong> Log your payments and come back each month to see if you are ahead of plan.`);
}

// ── What-ifs: a lump sum, a lower rate on one debt, a consolidation loan ──
function dpWhatIfHtml(D){
  const opts = (D.month||[]).map(r=>{ const d=(state.debts||[]).find(x=>String(x.name||'Debt').slice(0,60)===r.name && x.balance>0) || (state.debts||[])[r.i]; const rt=d?+d.rate:null; return `<option value="${r.i}" data-name="${escHtml(r.name)}">${escHtml(r.name)}${rt!=null?` (${rt}%)`:''}</option>`; }).join('');
  const w=_dp.wi||{};
  return `<p class="dp-note">Each one is compared with your plan right now. Nothing changes until you change your debts.</p>
  <div class="dp-wi">
    <form class="dp-wi-f" novalidate onsubmit="event.preventDefault();dpWhatIf('lump')"><b>A one-time payment</b><span>A tax refund, a bonus, a gift.</span>
      <label class="dp-wi-in"><em>$</em><input id="dpw-lump" type="number" inputmode="decimal" min="0" step="any" value="${w.lumpIn||1000}" aria-label="One-time payment amount"></label>
      <button type="submit" class="dp-use">See what it does</button><div class="dp-wi-out" id="dpw-o-lump" aria-live="polite">${w.lump||''}</div></form>
    <form class="dp-wi-f" novalidate onsubmit="event.preventDefault();dpWhatIf('rate')"><b>A lower interest rate</b><span>A balance transfer, or a lower rate your lender agrees to.</span>
      <select id="dpw-rate-i" aria-label="Which debt">${opts}</select>
      <label class="dp-wi-in"><input id="dpw-rate" type="number" inputmode="decimal" min="0" step="any" value="${w.rateIn??''}" placeholder="New rate, e.g. 3.99" aria-label="New interest rate"><em>%</em></label>
      <button type="submit" class="dp-use">See what it does</button><div class="dp-wi-out" id="dpw-o-rate" aria-live="polite">${w.rate||''}</div></form>
    <form class="dp-wi-f" novalidate onsubmit="event.preventDefault();dpWhatIf('consol')"><b>A consolidation loan</b><span>All your debts rolled into one loan.</span>
      <label class="dp-wi-in"><input id="dpw-c-rate" type="number" inputmode="decimal" min="0" step="any" value="${w.cRateIn??''}" placeholder="Loan rate, e.g. 9.99" aria-label="Loan interest rate"><em>%</em></label>
      <select id="dpw-c-yrs" aria-label="Loan length">${[2,3,4,5,6,7].map(y=>`<option value="${y}" ${(w.cYrsIn||5)==y?'selected':''}>${y} years</option>`).join('')}</select>
      <button type="submit" class="dp-use">Compare with my plan</button><div class="dp-wi-out" id="dpw-o-consol" aria-live="polite">${w.consol||''}</div></form>
    ${dpRateCallHtml(D)}
  </div>
  <p class="dp-fine">Estimates. They leave out fees, and assume no new borrowing. A consolidation loan only helps if the paid-off cards stay paid off. Before you sign anything, see <a href="/debt-help-canada/" target="_blank" rel="noopener">how to choose debt help in Canada</a>. Not financial advice.</p>`;
}

// ── Ask your lender for a lower rate: a short call script for the most expensive debt, and what a cut is worth ──
function dpRateCallHtml(D){
  const live=(D.month||[]).map(r=>({r, d:(state.debts||[])[r.i]})).filter(x=>x.d&&x.d.balance>0&&+x.d.rate>=10).sort((a,b)=>b.d.rate-a.d.rate);
  if(!live.length) return '';
  const t=live[0], d=t.d, to=Math.max(0,Math.round((+d.rate-5)*100)/100), nm=escHtml(String(d.name||'my card'));
  const script=`Hi, I'm calling about my ${String(d.name||'card')}. I owe about ${fmtPlain(Math.round(d.balance))} and the rate is ${d.rate}%. I am working to pay it off and I would like to ask about my options.\n\n1. Can you lower the rate on this account?\n2. If not, do you have a lower-rate card I could move this balance to? Would that need a credit check, and is there a fee?\n3. Do you have a hardship or payment program I could apply for?\n\nWhat would each option change for me? Can you send me the offer in writing? Thank you.`;
  return `<div class="dp-wi-f dp-call"><b>Call and ask for a lower rate</b><span>Your most expensive debt is <b>${nm}</b> at ${d.rate}%. It costs nothing to ask. The answer may be no, and your plan here still works if it is.</span>
    <div class="dp-script" id="dp-script" style="white-space:pre-line">${escHtml(script)}</div>
    <div class="dp-call-acts"><button type="button" class="dp-use" onclick="dpCopyScript()">Copy the script</button><button type="button" class="dp-use" onclick="dpTryCut(${t.r.i},${to})">What a 5-point cut saves</button></div>
    <ul class="dp-tips"><li>Have your latest statement in front of you and call the number on it.</li><li>Write down the date, the name of the person, and each offer: the new rate, any fee, and how long it lasts.</li><li>You do not have to decide on the call. Ask if a switch needs a credit check before you say yes.</li><li>If the answer is no, that is okay. A non-profit credit counsellor can go over other options with you.</li><li>The Financial Consumer Agency of Canada says to <a href="https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/use-credit-responsibly.html" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">contact your financial institution</a> to discuss your options. Checked December 14, 2026. General information, not advice.</li></ul></div>`;
}
function dpCopyScript(){ const el=document.getElementById('dp-script'); const txt=el?el.textContent:''; try{ navigator.clipboard.writeText(txt).then(()=>showToast('Script copied. Good luck on the call.'),()=>showToast('Select the text to copy it.')); }catch(e){ showToast('Select the text to copy it.'); } dpLog('dp_rate_script',{}); }
function dpTryCut(i,to){ const sel=document.getElementById('dpw-rate-i'), inp=document.getElementById('dpw-rate'); if(sel) sel.value=String(i); if(inp) inp.value=String(to); dpLog('dp_rate_cut',{}); dpWhatIf('rate'); try{ document.getElementById('dpw-o-rate').scrollIntoView({behavior:'smooth',block:'center'}); }catch(e){} }
async function dpWhatIf(k){
  if(!_dp.wi) _dp.wi={};
  const $=id=>document.getElementById(id), out=$('dpw-o-'+k); if(!out) return;
  const num=id=>parseFloat(String(($(id)||{}).value||'').replace(/[, $%]/g,''));
  let q={};
  if(k==='lump'){ const v=num('dpw-lump'); if(!(v>0)){ out.innerHTML='<span class="dp-wi-err">Type an amount above $0.</span>'; return; } q={lump:v}; _dp.wi.lumpIn=v; }
  if(k==='rate'){ const v=num('dpw-rate'), sel=$('dpw-rate-i'), nm=sel.selectedOptions[0]&&sel.selectedOptions[0].dataset.name; let i=parseInt(sel.value,10);
    // the debt list can be re-sorted between drawing and tapping, so find the debt by name in what is sent now
    try{ const cur=dpInputs().body.debts; if(cur && nm){ const hit=cur.find(x=>x.name===nm); if(hit) i=hit.i; } }catch(e){} if(!(v>=0) || isNaN(v)){ out.innerHTML='<span class="dp-wi-err">Type the new rate, for example 3.99.</span>'; return; } q={rate:{i,rate:v}}; _dp.wi.rateIn=v; }
  if(k==='consol'){ const v=num('dpw-c-rate'), y=parseInt($('dpw-c-yrs').value,10); if(!(v>=0) || isNaN(v)){ out.innerHTML='<span class="dp-wi-err">Type the loan rate you were offered, for example 9.99.</span>'; return; } q={consol:{rate:v,years:y}}; _dp.wi.cRateIn=v; _dp.wi.cYrsIn=y; }
  out.innerHTML='<span class="dp-wi-wait">Working it out…</span>';
  const inp=dpInputs(); const { d, status } = await dpCall({ ...inp.body, action:'whatif', q });
  if(status===402){ _dp.data=null; _dp.lock=d||{}; _dp.st='locked'; dpDraw(); return; }
  if(status!==200 || !d){ (document.getElementById('dpw-o-'+k)||out).innerHTML='<span class="dp-wi-err">We could not work that out just now. Please try again.</span>'; return; }
  const B=d.base; let h='';
  const dateOf=m=>m?dpMonth(m):'';
  if(k==='lump' && d.lump){ const L=d.lump;
    h = !L.canFinish ? 'Even with this payment, the plan does not finish yet. Add an extra amount each month with the slider above.'
      : L.monthsSooner===null ? `With this payment you would be debt-free by <b>${dateOf(L.months)}</b>.`
      : `Putting <b>${fmtW(L.amount)}</b> on your debt now makes you debt-free by <b>${dateOf(L.months)}</b>, ${L.monthsSooner>0?`<b>${L.monthsSooner} month${L.monthsSooner===1?'':'s'} sooner</b>`:'about the same month'}, and saves about <b>${fmtW(L.interestSaved)}</b> in interest.`;
    _dp.wi.lump=h; }
  if(k==='rate' && d.rate){ const R=d.rate;
    h = !R.canFinish ? `At ${R.to}% on ${escHtml(R.name)}, the plan still does not finish. Try a bigger extra amount.`
      : R.interestSaved===null ? `At ${R.to}% on ${escHtml(R.name)}, you would be debt-free by <b>${dateOf(R.months)}</b>.`
      : R.interestSaved<=0 ? `${escHtml(R.name)} is already at ${R.from}%, so ${R.to}% would not save anything.`
      : `Dropping <b>${escHtml(R.name)}</b> from ${R.from}% to ${R.to}% saves about <b>${fmtW(R.interestSaved)}</b> in interest${R.monthsSooner>0?` and ends your plan <b>${R.monthsSooner} month${R.monthsSooner===1?'':'s'} sooner</b>`:''}. Balance transfers often have a fee (often 1% to 3%) and a promo rate that ends, so check both.`;
    _dp.wi.rate=h; }
  if(k==='consol' && d.consol){ const C=d.consol, pay=`<b>${fmtW(C.payment)} a month</b> for ${C.years} years`;
    const chg = Math.abs(C.paymentChange)<1 ? 'about the same as you pay now' : C.paymentChange<0 ? `${fmtW(-C.paymentChange)} less than you pay now` : `${fmtW(C.paymentChange)} more than you pay now`;
    if(C.interestSaved===null) h = `A ${C.rate}% loan for ${fmtW(B.total)} would be ${pay} (${chg}) and cost about ${fmtW(C.interest)} in interest. Your plan does not finish yet, so a loan like this could be what gets you to a date.`;
    else if(C.interestSaved>0) h = `A ${C.rate}% loan would be ${pay}, ${chg}. It would cost about <b>${fmtW(C.interestSaved)} less interest</b> than your plan${C.monthsSooner>0?` and end ${C.monthsSooner} month${C.monthsSooner===1?'':'s'} sooner`:C.monthsSooner<0?`, but end ${-C.monthsSooner} month${C.monthsSooner===-1?'':'s'} later`:''}.`;
    else h = `A ${C.rate}% loan would be ${pay}, ${chg}. But it would cost about <b class="neg">${fmtW(-C.interestSaved)} more interest</b> than your plan${C.monthsSooner<0?` and take ${-C.monthsSooner} month${C.monthsSooner===-1?'':'s'} longer`:''}. A lower payment is not always a cheaper loan.`;
    _dp.wi.consol=h; }
  const out2=document.getElementById('dpw-o-'+k)||out;   // the panel may have redrawn while this was working
  out2.innerHTML = h || '<span class="dp-wi-err">Nothing to show for that.</span>';
  dpLog('dp_whatif',{k});
}

// ── The whole plan as a spreadsheet ──
async function dpCsv(){
  const b=document.querySelector('.dp-csv'); if(b){ b.disabled=true; b.textContent='Making your spreadsheet…'; }
  const inp=dpInputs(); const { d, status } = await dpCall({ ...inp.body, action:'csv' });
  if(status===200 && d && d.csv){
    try{ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob(['﻿'+d.csv],{type:'text/csv;charset=utf-8'})); a.download='qualisight-debt-plan.csv';
      document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500);
      dpLog('dp_csv',{m:d.months}); showToast(`<strong>Your plan is downloaded.</strong> ${d.months} months, ready for Excel, Numbers or Google Sheets.`); }
    catch(e){ showToast('<strong>That did not download.</strong> Please try again.'); }
  } else if(status===402){ _dp.data=null; _dp.lock=d||{}; _dp.st='locked'; dpDraw(); return; }
  else showToast('<strong>We could not make your spreadsheet just now.</strong> Please try again in a minute.');
  if(b){ b.disabled=false; b.textContent='Download my whole plan (spreadsheet)'; }
}
function dpToSlider(){ const r=document.getElementById('pit-extra'); if(r){ r.scrollIntoView({behavior:'smooth',block:'center'}); setTimeout(()=>{ try{ r.focus({preventScroll:true}); }catch(e){} },400); } }
function dpSeen(st){ if(_dp.seen===st || !dpOnDebtPage()) return; _dp.seen=st; dpLog('dp_view',{ st, n:(state.debts||[]).filter(d=>d.balance>0).length }); }
function dpExtra(x){ const r=document.getElementById('pit-extra'); _pit.extra=x; if(r){ r.value=String(x); r.dispatchEvent(new Event('input')); } else renderDebtPro(); dpLog('dp_extra',{x}); }
function dpUse(s){ dpLog('dp_strategy',{s}); setDebtStrategy(s); }
function dpUpgrade(){ dpLog('dp_locked_cta'); showPaywall('debt'); }
function dpDue(i, v){
  const d=(_dp.rows && _dp.rows[i]) || (state.debts||[])[i]; if(!d || (state.debts||[]).indexOf(d)<0) return;
  const n=parseInt(v,10); if(n>=1 && (n<=28 || n===31)) d.due=n; else delete d.due;
  save(); dpLog('dp_due_set',{ set:!!d.due }); try{ renderDebtMove(); }catch(e){} renderDebtPro();
}
async function dpIcs(){
  const b=document.getElementById('dp-ics'); if(b){ b.disabled=true; b.textContent='Making your reminders…'; }
  const inp=dpInputs();
  const { d, status } = await dpCall({ ...inp.body, action:'ics' });
  if(status===200 && d && d.ics){
    try{
      const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([d.ics],{type:'text/calendar'})); a.download='qualisight-payment-reminders.ics';
      document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500);
      if(!state.onb) state.onb={}; state.onb.dueCal=true; save();
      dpLog('dp_ics',{ n:d.count }); dpLog('cal_add',{ kind:'debt_due' });
      showToast(`<strong>${d.count===1?'Reminder':d.count+' reminders'} downloaded.</strong> Open the file to add ${d.count===1?'it':'them'} to your calendar.`);
    }catch(e){ showToast('<strong>That did not download.</strong> Please try again.'); }
  } else if(status===402){ _dp.data=null; _dp.lock=d||{}; _dp.st='locked'; dpDraw(); return; }
  else showToast('<strong>We could not make your reminders just now.</strong> Please try again in a minute.');
  if(b){ b.disabled=false; b.textContent='Add reminders to my calendar'; }
}
function dpAsk(k){
  const many=(state.debts||[]).filter(d=>d.balance>0).length>1;
  const q = k==='first' ? (many ? 'Which of my debts should I pay off first, and why? Use my plan.' : 'How can I pay this debt off sooner? Use my plan.')
    : k==='extra' ? 'What would paying $50 more a month do to my debt-free date and my interest?'
    : 'Looking at my income and spending, is my debt plan realistic? What one thing would make it easier to stick to?';
  dpLog('dp_coach',{ q:k });
  askCoach(q,'debtpro');
}

// Debt page: the date is the reason to come back, so offer to send it on the 1st right under it.
function dtMailHtml(){
  try{
    if(typeof currentUser==='undefined' || !currentUser || currentUser.isDemo || !_mcReady) return '';
    const S=mcS(); if(S.email) return `<div class="dt-mail done">Your debt-free date comes by email on the 1st.</div>`;
    if(S.noRemind) return '';
    if(!window._dtMailLogged){ window._dtMailLogged=true; QA.log('mc_offer',{from:'debt'}); }
    return `<div class="dt-mail"><span>Get this date by email on the 1st of each month, plus a short Monday note. No dollar amounts. Stop any time.</span><button type="button" onclick="mcEmail(true,'debt')">Email me my date</button><em class="mc-err" id="mc-debt-err" aria-live="polite"></em></div>`;
  }catch(e){ return ''; }
}

// What has been logged on one debt this calendar month. Payments listed above a statement match came after it
// (the history is newest first), so only those count toward rebuilding the start-of-month balance.
function dtMonthTx(d){
  const ym=dtYm(), tx=(d.transactions||[]).filter(t=>t&&String(t.date||'').startsWith(ym));
  const anchor=tx.findIndex(dtIsMatch);
  const since=(anchor<0?tx:tx.slice(0,anchor)).filter(t=>t.type==='payment'&&!dtIsMatch(t));
  return { paidSince:since.reduce((s,t)=>s+(+t.amount||0),0), intSince:dtR2(since.reduce((s,t)=>s+(+t.int||0),0)),
    logged:tx.filter(t=>t.type==='payment'&&!dtIsMatch(t)).reduce((s,t)=>s+(+t.amount||0),0), matched:anchor>=0 };
}
// ── YOUR MOVE THIS MONTH: what to pay on each debt, with one tap to log it ──
// Splits this month's money the same way the plan does: every minimum, then the extra from the slider and any
// payments freed by paid-off debts on the first debt in snowball or avalanche order, spilling to the next if that one gets paid off.
// It plans from what was owed at the start of the month (today's balance plus what is already logged), so the
// amounts do not shift as payments are logged, and each button shows only what is left to log.
function dtMonthPlan(){
  const all=state.debts||[], strat=state.debtStrategy==='avalanche'?'avalanche':'snowball';
  const extra=dtCleanExtra(_pit&&_pit.extra);
  let freed=dtClamp(state.debtFreed,0,DT_MAX_MIN);
  const rows=[];
  all.forEach((d,idx)=>{
    if(!d) return;
    const {paidSince, intSince, logged}=dtMonthTx(d);
    const pend=dtPendingInt(d), now=dtBal(d);
    const due=dtR2(now+paidSince+pend);          // owed this month before any of this month's payments, interest included
    const bal=dtR2(due-intSince-pend);           // the same before interest: used for the payoff order
    if(!(now>0) && !(bal>0)){ freed+=dtFreedOf(d); return; }      // paid off before this month: its payment is already freed
    const min=dtMin(d);
    rows.push({idx, d, bal, rate:dtRate(d), due, min, pay:Math.min(min,due), extra:0, logged:dtR2(logged), owedNow:dtR2(now+pend), pend, intAdded:dtR2(intSince)});
  });
  if(!rows.length) return null;
  freed=dtR2(freed);
  let pool=extra+freed;
  rows.forEach(r=>{ pool+=r.min-r.pay; });
  const order=rows.slice().sort(dtCmp(strat));
  for(const r of order){ if(pool<=0.004) break; const add=Math.min(Math.max(0,r.due-r.pay),pool); r.pay+=add; r.extra+=add; pool-=add; }
  order.forEach((r,k)=>{
    r.pay=dtR2(r.pay); r.extra=dtR2(r.extra); r.first=k===0;
    r.left=Math.max(0, Math.min(dtR2(r.pay-r.logged), r.owedNow)); if(r.left<Math.max(0.005,r.pay*0.02)) r.left=0;
    r.done=r.pay>0 && r.left<=0;
  });
  const target=order.find(r=>r.extra>0)||order.find(r=>dtBal(r.d)>0)||order[0];
  return {rows:order, total:dtR2(order.reduce((s,r)=>s+r.pay,0)), left:dtR2(order.reduce((s,r)=>s+r.left,0)), logged:dtR2(order.reduce((s,r)=>s+r.logged,0)),
    extra, freed, pend:dtR2(order.reduce((s,r)=>s+(r.left>0?r.pend:0),0)), intAdded:dtR2(order.reduce((s,r)=>s+r.intAdded,0)), target:target.d};
}
function dtDueTxt(d){ const day=+d.due||0; if(!day) return ''; const n=new Date(), y=n.getFullYear(), m=n.getMonth(); const last=new Date(y,m+1,0).getDate(); let dt=new Date(y,m,Math.min(day===31?last:day,last)); if(dt<new Date(y,m,n.getDate())){ const l2=new Date(y,m+2,0).getDate(); dt=new Date(y,m+1,Math.min(day===31?l2:day,l2)); } return 'Due '+dt.toLocaleDateString('en-CA',{month:'short',day:'numeric'}); }
function renderDebtMove(){
  const el=document.getElementById('dt-move-mount'); if(!el) return;
  const P=dtMonthPlan(); if(!P||!P.rows.length){ el.innerHTML=''; return; }
  const mon=new Date().toLocaleDateString('en-CA',{month:'long'}), act=P.rows.filter(r=>r.pay>0), done=act.filter(r=>r.done).length, left=act.filter(r=>!r.done);
  const strat=state.debtStrategy==='avalanche'?'highest rate':'smallest balance';
  const many=P.rows.length>1, more=P.extra>0||P.freed>0, allDone=act.length>0&&!left.length;
  const paidOff=(state.debts||[]).filter(d=>d&&!(dtBal(d)>0)), couldFree=Math.max(paidOff.reduce((s,d)=>s+dtMin(d),0), dtClamp(state.debtFreedWas,0,DT_MAX_MIN));
  const change=`<button type="button" class="dt-move-link" onclick="dtFreedEdit()">Change</button>`;
  const freedAll=dtFreed(), soon=dtR2(Math.max(0,freedAll-P.freed));   // soon: freed by a debt paid off this month, so it starts next month
  const head = allDone ? `All paid for ${mon}` : P.logged>0.004 ? `${fmtPlain(P.left)} left to pay this month` : `Pay ${fmtW(P.total)} this month`;
  const how = (many?'Your minimums':'Your minimum payment')
    + (P.freed>0?`, plus <b>${fmtPlain(P.freed)}</b> a month freed up by debts you paid off`:'')
    + (P.extra>0?`, plus <b>${fmtW(P.extra)}</b> extra`:'')
    + (more&&many?`, aimed at <b>${escHtml(String(P.target.name||'Debt'))}</b> (${strat} first).`:many?`. Any extra goes to <b>${escHtml(String(P.target.name||'Debt'))}</b> first (${strat}).`:'.')
    + (P.freed>0?' '+change:'')
    + (soon>0?` From next month, the <b>${fmtPlain(soon)}</b> a month from the debt you just paid off moves to your next debt. ${change}`:'');
  const N=state.debtNote, cur=currentUser&&currentUser.isDemo;
  const note = N&&N.k==='freed'&&!cur ? `<div class="dt-move-note" role="status"><span>${N.was!=null&&N.now!=null&&N.was>N.now?`Your date moved <b>${N.was-N.now} month${N.was-N.now===1?'':'s'} sooner</b>. `:N.was==null&&N.now!=null?'Your plan now has an end date. ':''}The <b>${fmtPlain(N.amt)}</b> a month from debts you already paid off now keeps going to your next debt, the way your plan always meant. Tap Change below if you would rather keep that money.</span><button type="button" onclick="dtNoteOk()">Got it</button></div>` : '';
  const freedEd = window._dtFreedOpen ? `<form class="dt-freed" novalidate onsubmit="event.preventDefault();dtFreedSave()"><label for="dt-freed-in">Money freed by paid-off debts that still goes to your debt each month</label>
      <div class="dt-freed-row"><span class="dt-freed-in"><em>$</em><input id="dt-freed-in" type="number" inputmode="decimal" min="0" step="any" value="${freedAll>0?freedAll:dtR2(couldFree)}" aria-describedby="dt-freed-err"></span><button type="submit" class="dt-move-log">Save</button><button type="button" class="dt-move-link" onclick="dtFreedSave(0)">Stop adding it</button></div>
      <div class="dt-err" id="dt-freed-err" role="alert"></div>
      <p class="dt-move-fine">When a debt is paid off, its payment moves to your next debt, so your date holds. Set this to $0 if you would rather keep that money.</p></form>` : '';
  const offer = !window._dtFreedOpen && freedAll<=0 && couldFree>0 ? `<p class="dt-move-fine">The ${fmtPlain(dtR2(couldFree))} a month from debts you paid off is not in this plan. <button type="button" class="dt-move-link" onclick="dtFreedEdit()">Add it</button></p>` : '';
  const intLine = P.pend>0 ? `<p class="dt-move-fine" id="dt-move-int">The first payment you log ${many?'on each debt ':''}in ${mon} also adds that month's interest, about <b>${fmtPlain(P.pend)}</b>${many?' in all':''}. We estimate it as your yearly rate divided by 12, so your balances stay close to your statements.</p>`
    : P.intAdded>0 ? `<p class="dt-move-fine" id="dt-move-int">Your balances include about <b>${fmtPlain(P.intAdded)}</b> of estimated interest for ${mon}. Statement shows something else? Open the debt below and tap Match my statement.</p>` : '';
  el.innerHTML=`<section class="dt-move" aria-labelledby="dt-move-h">
    ${note}${dtCareHtml()}
    <div class="dt-move-top"><div><div class="dt-move-k">Your move for ${mon}</div><h3 id="dt-move-h">${head}</h3>
      <p>${how}</p></div>
      <div class="dt-move-prog" aria-label="${done} of ${act.length} payments logged this month"><b>${done}/${act.length}</b><span>logged</span></div></div>
    ${freedEd}${offer}
    <div class="dt-move-rows">${P.rows.map(r=>`<div class="dt-move-row ${r.done?'done':''}"><div class="dt-move-name"><b>${escHtml(String(r.d.name||'Debt'))}</b><span>${!r.done&&r.logged>0.004?`${fmtPlain(r.logged)} of ${fmtPlain(r.pay)} logged`:r.extra>0?`Minimum ${fmtPlain(dtR2(r.pay-r.extra))} + ${fmtPlain(r.extra)} more`:'Minimum'}${dtDueTxt(r.d)&&!r.done?' · '+dtDueTxt(r.d):''}</span></div>
      ${r.done?`<span class="dt-move-ok">Paid ✓</span>`:r.pay>0?`<button type="button" class="dt-move-log" onclick="dtQuickLog(${r.idx},${r.left})">Log ${fmtPlain(r.left)}</button>`:''}</div>`).join('')}</div>
    ${left.length>1?`<button type="button" class="btn btn-primary dt-move-all" onclick="dtQuickLogAll()">I paid them all, log ${fmtPlain(dtR2(left.reduce((s,r)=>s+r.left,0)))}</button>`:''}
    ${allDone?`<p class="dt-move-fine"><b>All done for ${mon}.</b> Your date moves closer every month you do this.</p>`:`<p class="dt-move-fine">Paid a different amount? Tap the debt below and type it in.</p>`}
    ${intLine}
  </section>`;
}
function dtFreedEdit(){ window._dtFreedOpen=!window._dtFreedOpen; renderDebtMove(); if(window._dtFreedOpen) setTimeout(()=>{ try{ document.getElementById('dt-freed-in').focus(); }catch(e){} },40); }
function dtFreedSave(v){
  const inp=document.getElementById('dt-freed-in'), err=document.getElementById('dt-freed-err');
  if(v===undefined){ const raw=String(inp?inp.value:'').replace(/[, $]/g,'').trim(); v=raw===''?NaN:Number(raw); }
  if(!Number.isFinite(v)||v<0||v>DT_MAX_MIN){ if(err) err.textContent='Type an amount of $0 or more, for example 150.'; return; }
  const prev=dtFreed();
  dtSetFreed(v); window._dtFreedOpen=false; delete state.debtNote;
  if(v<=0 && prev>0) state.debtFreedWas=prev; else delete state.debtFreedWas;   // remembered only so "Add it" can offer the same amount back
  try{ QA.log('dt_freed_set',{on:v>0}); }catch(e){}
  save(); renderDebt(); renderDashboard();
  showToast(v>0 ? `<strong>${fmtPlain(dtR2(v))} a month</strong> from paid-off debts goes to your next debt.` : 'Done. Money from paid-off debts is no longer added to your plan.');
}
function dtPayToast(d, res){
  const nm=escHtml(String(d.name||'your debt')), mon=new Date().toLocaleDateString('en-CA',{month:'long'});
  if(res.cleared){
    const f=dtFreedOf(d), next=orderedDebts()[0];
    return `<strong>${nm} paid off!</strong><br>Congratulations, one less debt.${f>0&&next?` Its ${fmtPlain(f)} a month now goes to ${escHtml(String(next.d.name||'your next debt'))}, so your date holds.`:''}`;
  }
  return `✓ Payment of ${fmt(res.pay)} logged on ${nm}.${res.int>0?` It includes about ${fmt(res.int)} of estimated interest for ${mon}.`:''} Balance: ${fmt(d.balance)}.`;
}
function dtAfterPay(d, res, quiet){
  if(!quiet){
    const firstPay = (state.debts||[]).reduce((n,x)=>n+(x.transactions||[]).filter(t=>t.type==='payment').length,0)===1;
    if(res.cleared || !(firstPay && nudgeCheckin('First payment logged.'))) showToast(dtPayToast(d,res));
  }
  // A debt payment counts as activity (streak) and may complete the debt-free stage
  try{ recordActivity(); checkJourneyMilestone(); }catch(e){}
  save(); renderDebt(); renderDashboard();
}
function dtQuickLog(i, amt, quiet){
  const d=state.debts[i]; if(!d||!(amt>0)) return false;
  if(dtStale(d)){ dtStaleAsk(i, amt); return false; }
  const res=dtPay(d, amt); if(!res) return false;
  try{ QA.log('dt_quicklog',{n:1}); }catch(e){}
  dtAfterPay(d, res, quiet);
  return true;
}
function dtQuickLogAll(){
  const P=dtMonthPlan(); if(!P) return; const left=P.rows.filter(r=>!r.done&&r.pay>0&&r.left>0); let n=0, t=0, int=0;
  const old=left.find(r=>dtStale(r.d)); if(old){ dtStaleAsk(old.idx, old.left); return; }
  left.forEach(r=>{ const res=dtPay(r.d, r.left); if(res){ n++; t+=res.pay; int+=res.int; } });
  if(!n) return;
  try{ QA.log('dt_quicklog_all',{n}); }catch(e){}
  try{ recordActivity(); checkJourneyMilestone(); }catch(e){}
  save(); renderDebt(); renderDashboard();
  showToast(`Logged ${n} payment${n===1?'':'s'}, ${fmtPlain(dtR2(t))} in total.${int>0?` That includes about ${fmtPlain(dtR2(int))} of estimated interest for this month.`:''} Nice work.`);
}
// The "Payoff" chip on a debt card: when the plan clears it (the slider counts), or its own minimum if the plan cannot finish.
function dtPayoffChip(d, idx){
  if(!(dtBal(d)>0)) return '✓ Paid off';
  const planM = (window._dtPlan && window._dtPlan.canFinish) ? window._dtPlan.clearAt[idx] : null;
  if(planM) return monthsToDuration(planM);
  const pf = calcPayoffFull(d.balance, d.min, d.rate);
  return pf.canPayOff ? monthsToDuration(pf.months) : '∞';
}
// The slider moved: work the plan out again and refresh the chips, without redrawing the cards (a form may be open).
function dtChipRefresh(){
  try{ window._dtPlan = pitSim(_pit.extra||0); }catch(e){ window._dtPlan=null; }
  document.querySelectorAll('#debt-list [data-payoff]').forEach(e=>{ const k=+e.getAttribute('data-payoff'), d=(state.debts||[])[k]; if(d) e.textContent=dtPayoffChip(d,k); });
}
function renderDebt(){
  dtSync();
  const strat = state.debtStrategy || 'snowball';
  const order = orderedDebts(); // [{d, idx, bal, rate, min}] in priority order, balance>0 only
  const allDebts = state.debts;
  const totalDebt = allDebts.reduce((s,d)=>s+dtBal(d),0);

  // ── Combined payoff simulation (current minimums, no extra): the same pitSim the storm, the share card and Debt Pro use ──
  const sim = dtHeroSim();
  const debtFreeDate = monthsToDateLabel(sim.months);
  const canFinish = sim.canFinish && order.length>0;
  const tooLong = !sim.canFinish && sim.why==='long' && order.length>0;   // still shrinking, but more than 50 years away
  const freedNow = dtFreed();

  // ── HERO ──
  const heroEl=document.getElementById('dt-hero');
  if(heroEl){
    if(!allDebts.length){
      heroEl.innerHTML=`<div class="dt-hero-grid" style="grid-template-columns:1fr">
        <div class="dt-hero-main">
          <div class="dt-hero-eyebrow">Debt-free date</div>
          <div class="dt-hero-date dt-empty-q">When will your debt be gone?</div>
          <div class="dt-hero-sub">Add your debts to see the exact month you'll be done, and what an extra $50 a month changes.</div>
          <div class="dt-empty-art"><canvas id="dt-empty-cv" aria-hidden="true"></canvas><span>Example</span></div>
          <div class="dt-empty-steps"><div><b>1</b>Add each debt: balance, rate and minimum payment</div><div><b>2</b>Pick a payoff plan</div><div><b>3</b>Log payments and watch your date move closer</div></div>
          <div class="dt-empty-acts"><button class="btn btn-primary dt-empty-btn" onclick="addDebt()">Add a debt</button>
          <button class="btn dt-empty-btn dt-empty-alt" onclick="shotOpen('debt_empty')">Fill it in from a screenshot</button></div>
          <div class="dt-empty-note">Typing it in takes about a minute. Qualisight never asks for your bank login or card number. If you use a screenshot, we only read the balance, rate and minimum, and the picture isn't kept.</div>
          <div class="dt-empty-note">No debt? Skip ahead to Investments.</div>
          ${setupOfferHtml('debt_empty')}
        </div></div>`;
      setTimeout(()=>{ try{ const cv=document.getElementById('dt-empty-cv'); if(!cv||typeof lpPath!=='function') return; const b=lpPath(200)[8];
        lpWithState({debts:LP_DEBTS.map((d,i)=>({...d,balance:b[i]})), debtStrategy:'snowball'}, ()=>dbThumb('debt', cv)); }catch(e){ console.warn('debt empty art',e); } },60);
    } else if(totalDebt<=0){
      heroEl.innerHTML=`<div class="dt-hero-grid" style="grid-template-columns:1fr">
        <div class="dt-hero-main">
          <div class="dt-hero-eyebrow">You're debt-free</div>
          <div class="dt-hero-date" style="color:var(--accent)">All paid off</div>
          <div class="dt-hero-sub">Every debt cleared. Time to redirect that money toward investing.</div>
        </div></div>`;
    } else {
      heroEl.innerHTML=`
        <div class="dt-hero-grid">
          <div class="dt-hero-main">
            <div class="dt-hero-eyebrow">Projected debt-free date</div>
            <div class="dt-hero-date ${canFinish?'':'never'}">${canFinish?debtFreeDate:tooLong?'More than 50 years':'Not on track'}</div>
            <div class="dt-hero-sub">${canFinish
              ? `That's ${monthsToDuration(sim.months)} away at your current payments.`
              : tooLong ? `At your current payments this takes more than 50 years, because they only just cover the interest. A little more each month brings the date much closer. Try the slider below.`
              : `Your payments don't cover the interest yet. Increase a payment below to make progress.`}</div>
            ${dtCareHtml(true)}
            ${canFinish?`<div class="dt-hero-assume" id="dt-assume">An estimate. It assumes the same payments every month${freedNow>0?`, counting the ${fmtPlain(freedNow)} a month freed by debts you paid off`:''}, your next payment about a month from now, today's interest rates and no new borrowing.</div>`:''}
            ${canFinish?dtMailHtml():''}
          </div>
          <div class="dt-hero-stat">
            <div class="dt-hero-stat-label">Total owed</div>
            <div class="dt-hero-stat-val neg">${fmtW(totalDebt)}</div>
            <div class="dt-hero-stat-sub">across ${order.length} debt${order.length===1?'':'s'}</div>
          </div>
          <div class="dt-hero-stat">
            <div class="dt-hero-stat-label">Interest you'll pay</div>
            <div class="dt-hero-stat-val ${canFinish?'neg':''}">${canFinish?fmtW(sim.totalInterest):tooLong?'n/a':'∞'}</div>
            <div class="dt-hero-stat-sub">${canFinish?'before you finish':tooLong?'too far out to estimate':'at current rate'}</div>
          </div>
        </div>
        <div class="dt-count ${canFinish?'':'never'}" aria-hidden="true">${canFinish?`<b>${sim.months}</b><span>month${sim.months===1?'':'s'} to go</span><i style="--p:${Math.max(4,Math.min(100,Math.round((1-totalDebt/Math.max(totalDebt,order.reduce((a,o)=>a+Math.max(+o.d.origBalance||0,o.bal),0)))*100)))}%"></i>`:tooLong?`<b>50+</b><span>years to go</span>`:`<b>!</b><span>not finishing</span>`}</div>`;
    }
  }

  if(canFinish && order.length){ try{ heroEl.insertAdjacentHTML('beforeend', payCalHtml('debt')); }catch(e){} }
  if(canFinish && typeof qaProjWatch==='function') qaProjWatch(document.getElementById('dt-assume'),'debt');
  // ── DIG-OUT PIT ──
  try{ renderDebtPit(); }catch(e){ console.warn('pit', e); }
  try{ renderDebtHelp(sim, totalDebt); }catch(e){ console.warn('debt help', e); }
  try{ renderDebtMove(); }catch(e){ console.warn('debt move', e); }
  try{ renderDebtPro(); }catch(e){ console.warn('debt pro', e); }

  try{ window._dtPlan = pitSim(_pit.extra||0); }catch(e){ window._dtPlan=null; }
  // ── ATTACK-FIRST CALLOUT ──
  const attackEl=document.getElementById('dt-attack-mount');
  if(attackEl){
    if(order.length>=1 && totalDebt>0){
      const focus=order[0].d;
      const reason = strat==='avalanche'
        ? `it has the <strong>highest interest rate</strong> at ${focus.rate}%, so it's costing you the most`
        : `it has the <strong>smallest balance</strong>, so you'll clear it fastest and build momentum`;
      const planNow = pitSim(_pit.extra||0), focusM = planNow.clearAt[order[0].idx];
      const clearLine = (planNow.canFinish && focusM)
        ? ` On your current plan it's gone in about ${monthsToDuration(focusM)}.`
        : '';
      // The move card at the top now says which debt gets the extra, so this callout only shows for one debt with nothing logged yet
      if(document.getElementById('dt-move-mount')){ attackEl.innerHTML=''; } else attackEl.innerHTML=`<div class="dt-attack">
        <div class="dt-attack-icon"></div>
        <div class="dt-attack-body">
          <div class="dt-attack-label">Attack this one first</div>
          <div class="dt-attack-text">Put every extra dollar toward <strong>${escHtml(focus.name)}</strong>, ${reason}.${clearLine} Keep paying the minimums on the rest.</div>
        </div>
      </div>`;
    } else {
      attackEl.innerHTML='';
    }
  }

  // ── STRATEGY TOGGLE ──
  const stratEl=document.getElementById('dt-strategy-mount');
  if(stratEl){
    if(allDebts.length>=2 && totalDebt>0){
      const hint = strat==='avalanche'
        ? 'Avalanche pays the highest-interest debt first, saves the most money overall.'
        : 'Snowball pays the smallest debt first, quick wins that keep you motivated. Recommended.';
      stratEl.innerHTML=`
        <div class="dt-toggle">
          <button class="dt-toggle-btn ${strat==='snowball'?'active':''}" onclick="setDebtStrategy('snowball')">Snowball</button>
          <button class="dt-toggle-btn ${strat==='avalanche'?'active':''}" onclick="setDebtStrategy('avalanche')">Avalanche</button>
        </div>
        <div class="dt-strategy-hint">${hint}</div>`;
    } else {
      stratEl.innerHTML='';
    }
  }

  // ── DEBT CARDS (collapsible, in priority order) ──
  const el=document.getElementById('debt-list');
  // Build ordered list including paid-off debts at the end
  const paidOff = allDebts.map((d,idx)=>({d,idx})).filter(x=>!(dtBal(x.d)>0));
  const display = [...order, ...paidOff];

  if(!allDebts.length){
    el.innerHTML='';
  } else {
    el.innerHTML=display.map(({d,idx},rank)=>{
      const i=idx; // original index for handlers
      const isPaid = !(dtBal(d)>0);
      const isFocus = !isPaid && rank===0;
      const key='debt-'+i;
      const isOpen = window._dtOpen[key];
      const origBalance = d.origBalance || d.balance;
      const paidPct = origBalance>0 ? Math.min(100,((origBalance-d.balance)/origBalance*100)) : (isPaid?100:0);
      const mr = d.rate/100/12;
      const monthlyInt = d.balance*mr;
      const pf = calcPayoffFull(d.balance, d.min, d.rate);
      const tooLow = !isPaid && d.min>0 && d.min<=monthlyInt;
      const typeLabel = {credit_card:'Credit Card', student_loan:'Student Loan', car_loan:'Car Loan', loc:'Line of Credit', other:'Other'}[d.type||'other'] || 'Debt';

      // recommended 24mo payment
      const rec24 = (()=>{ if(mr===0) return Math.ceil(d.balance/24); return Math.ceil(d.balance*mr*Math.pow(1+mr,24)/(Math.pow(1+mr,24)-1)); })();
      const pfRec = calcPayoffFull(d.balance, rec24, d.rate);
      const extraNeeded = Math.max(0, rec24-(d.min||0));
      const interestSaved = pf.canPayOff ? Math.max(0, Math.round(pf.totalInterest - pfRec.totalInterest)) : null;

      // ── compact summary row ──
      const payoffChip = dtPayoffChip(d, i);
      const summary = `
        <div class="dt-card-summary" onclick="toggleDebtCard(this)">
          <span class="dt-card-chevron">▶</span>
          ${isPaid?'<span class="dt-rank" style="color:var(--accent);border-color:var(--accent)">✓</span>':`<span class="dt-rank">${rank+1}</span>`}
          <div class="dt-card-main">
            <div class="dt-card-toprow">
              <span class="dt-card-name">${escHtml(d.name)}<span class="dt-card-type">${typeLabel}</span></span>
              <span class="dt-card-balance" style="${isPaid?'color:var(--accent)':''}">${isPaid?'$0':fmt(d.balance)}</span>
            </div>
            <div class="dt-mini-bar dt-mile-bar"><div class="dt-mini-fill" style="width:${paidPct}%"></div>${[25,50,75].map(m=>`<span class="dt-tick ${paidPct>=m?'on':''}" style="left:${m}%" title="${m}% paid"></span>`).join('')}</div>
            <div class="dt-card-metarow">
              ${!isPaid&&paidPct>=25?`<span class="dt-mile-chip">${paidPct>=75?'75% paid':paidPct>=50?'Halfway':'25% paid'}</span>`:''}<span class="chip">${d.rate}% APR</span>
              <span class="chip">Min <strong>${fmt(d.min||0)}/mo</strong></span>
              <span class="chip ${tooLow?'warn':''}">Payoff <strong data-payoff="${i}">${payoffChip}</strong></span>
              ${origBalance!==d.balance&&!isPaid?`<span class="chip">${fmtW(origBalance-d.balance)} paid down</span>`:''}
            </div>
          </div>
          ${!isPaid?`<button class="dt-quickpay" onclick="event.stopPropagation();openDebtLog(${i})">Log payment</button>`:''}
        </div>`;

      // ── expanded detail ──
      let detail='';
      if(!isPaid){
        // scenarios
        const minSceneTime = pf.canPayOff ? monthsToDuration(pf.months) : 'Never paid off';
        const minSceneInt  = pf.canPayOff ? fmt(Math.round(pf.totalInterest))+' interest' : 'Below monthly interest';
        const recSceneTime = pfRec.canPayOff ? monthsToDuration(pfRec.months) : 'n/a';
        const recSceneInt  = pfRec.canPayOff ? fmt(Math.round(pfRec.totalInterest))+' interest' : '';

        const scenarios = `<div class="dt-scenarios">
          <div class="dt-scenario ${pf.canPayOff?'':'bad'}">
            <div class="dt-scenario-label">At ${fmt(d.min||0)}/mo (minimum)</div>
            <div class="dt-scenario-time">${minSceneTime}</div>
            <div class="dt-scenario-int">${minSceneInt}</div>
          </div>
          <div class="dt-scenario rec">
            <div class="dt-scenario-label">At ${fmt(rec24)}/mo (pay off in 2 yrs)</div>
            <div class="dt-scenario-time">${recSceneTime}</div>
            <div class="dt-scenario-int">${recSceneInt}</div>
          </div>
        </div>`;

        const insight = (interestSaved!==null && interestSaved>0)
          ? `<div class="dt-insight">Pay <strong>${fmt(extraNeeded)} more a month</strong> and you'll save <strong>${fmt(interestSaved)}</strong> in interest and be done in about 2 years.</div>`
          : (extraNeeded<=0
              ? `<div class="dt-insight">You're already on track to clear this in 2 years or less. Nice.</div>`
              : (tooLow
                  ? `<div class="dt-insight muted">Your ${fmt(d.min)}/mo doesn't cover the ${fmt(Math.ceil(monthlyInt))}/mo interest, so the balance grows. Raise it above ${fmt(Math.ceil(monthlyInt+1))} to start making progress.</div>`
                  : ''));

        // editable minimum
        const payEdit = `<div class="dt-payment-edit">
          <label>Monthly payment:</label>
          <input class="dt-pay-input" type="number" aria-label="Monthly payment for ${escHtml(d.name||'this debt')}" value="${d.min||''}" placeholder="0.00" step="0.01" min="0"
            onblur="updateDebtMin(${i},this.value)" onkeydown="if(event.key==='Enter')this.blur()">
          <span style="font-size:0.72rem;color:var(--muted)">edit to update your plan</span>
          <div class="dt-err" id="dt-min-err-${i}" role="alert"></div>
        </div>`;

        // chart
        const chart = pf.canPayOff ? buildPayoffChart(d.balance, d.min, d.rate, i) : '';

        // log payment form (hidden until "Log payment" clicked)
        const logForm = `<div id="debt-payment-form-${i}" style="display:none" class="dt-logform">
          <div class="dt-logform-row">
            <input id="debt-pay-amt-${i}" class="dt-log-input" type="number" placeholder="Amount ($)" min="0.01" step="0.01">
            <button class="dt-log-pay" onclick="applyDebtTransaction(${i},'payment')">✓ Made a payment</button>
            <button class="dt-log-charge" onclick="applyDebtTransaction(${i},'charge')">+ New charge</button>
            <button class="dt-txn-del" onclick="document.getElementById('debt-payment-form-${i}').style.display='none'" style="font-size:0.85rem">✕</button>
          </div>
          <div id="debt-pay-error-${i}" style="font-size:0.75rem;color:var(--red)" role="alert"></div>
        </div>`;

        // interest: said plainly, with the assumption beside the number, and an easy way to match the real statement
        const monName = new Date().toLocaleDateString('en-CA',{month:'long'});
        const pendInt = dtPendingInt(d), mTx = dtMonthTx(d);
        const intNote = pendInt>0 ? `Your first payment logged in ${monName} also adds about <b>${fmtPlain(pendInt)}</b> of interest for the month.`
          : mTx.matched ? `You matched this balance to your statement, so no more interest is added in ${monName}.`
          : mTx.intSince>0 ? `This balance includes about <b>${fmtPlain(mTx.intSince)}</b> of estimated interest for ${monName}.` : `No more interest is added to this balance in ${monName}.`;
        const matchBox = `<div class="dt-match">
          <p class="dt-match-note">${intNote} We estimate interest as ${dtRate(d)}% a year divided by 12, once a month. Your lender works it out daily, so your statement is the real number.</p>
          <label for="dt-match-${i}">Statement shows a different balance?</label>
          <div class="dt-match-row"><input id="dt-match-${i}" class="dt-log-input" type="number" inputmode="decimal" step="any" min="0" placeholder="Statement balance ($)" aria-describedby="dt-match-err-${i}" onkeydown="if(event.key==='Enter')dtMatch(${i})">
            <button type="button" class="dt-log-pay" onclick="dtMatch(${i})">Match my statement</button></div>
          <div class="dt-err" id="dt-match-err-${i}" role="alert"></div>
        </div>`;

        // history
        const recent = (d.transactions||[]).slice(0,5);
        const history = recent.length ? `<div class="dt-history">
          <div class="dt-history-label">Recent activity</div>
          ${recent.map((tx,ti)=>`<div class="dt-txn">
            <span class="dt-txn-left">
              <span>${tx.type==='payment'?'':''}</span>
              <span class="dt-txn-date">${tx.date}</span>
              <span class="dt-txn-note">${dtIsMatch(tx)?'Statement match':tx.type==='payment'?'Payment':'Charge'}${tx.type==='payment'&&!dtIsMatch(tx)&&tx.int>0?' + '+fmtPlain(tx.int)+' interest':''}${tx.note&&!dtIsMatch(tx)?' · '+escHtml(tx.note):''}</span>
            </span>
            <span class="dt-txn-right">
              <span class="dt-txn-amt ${tx.type==='payment'||(tx.type==='match'&&!tx.up)?'pay':'charge'}">${tx.type==='payment'||(tx.type==='match'&&!tx.up)?'-':'+'}${fmt(tx.amount)}</span>
              <button class="dt-txn-del" onclick="deleteDebtTransaction(${i},${ti})" title="Remove">✕</button>
            </span>
          </div>`).join('')}
        </div>` : '';

        detail = `<div class="dt-card-detail"><div class="dt-card-detail-inner">
          ${scenarios}
          ${insight}
          ${payEdit}
          ${chart}
          ${logForm}
          ${matchBox}
          ${history}
          <button class="dt-remove-link" onclick="removeDebt(${i})">Remove this debt</button>
        </div></div>`;
      } else {
        detail = `<div class="dt-card-detail"><div class="dt-card-detail-inner">
          <div class="dt-insight">This debt is fully paid off. Great work.${dtFreedOf(d)>0&&order.length?` Its <strong>${fmtPlain(dtFreedOf(d))} a month</strong> now goes to your next debt, so your date holds. You can change that in "Your move" at the top.`:''}</div>
          <button class="dt-remove-link" onclick="removeDebt(${i})">Remove from list</button>
        </div></div>`;
      }

      return `<div class="dt-card ${isFocus?'focus':''} ${isPaid?'paid':''} ${isOpen?'open':''}" data-key="${key}">
        ${summary}
        ${detail}
      </div>`;
    }).join('');
  }
}

// Open the inline log-payment form for a debt and expand the card
function openDebtLog(i){
  const card=document.querySelector(`.dt-card[data-key="debt-${i}"]`);
  if(card && !card.classList.contains('open')){
    card.classList.add('open');
    window._dtOpen['debt-'+i]=true;
  }
  const form=document.getElementById('debt-payment-form-'+i);
  if(form){
    form.style.display='block';
    setTimeout(()=>document.getElementById('debt-pay-amt-'+i)?.focus(), 60);
  }
}

// ══════════════════════════════════════════
// PORTFOLIO
// ══════════════════════════════════════════
const AV_KEY = 'Z6T8GOGNJS13A0AJ';
const AV_URL = ticker =>
  `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${encodeURIComponent(ticker)}&apikey=${AV_KEY}`;

async function fetchLivePrice(ticker){
  try{
    const res  = await fetch(AV_URL(ticker));
    const data = await res.json();
    const quote = data['Global Quote'];
    if(quote && quote['05. price']){
      const price = parseFloat(quote['05. price']);
      if(price > 0) return price;
    }
    return null; // market closed, unknown ticker, or rate-limited
  } catch(e){
    return null;
  }
}

function addPortfolioEntry(){
  const accounts = state.accounts || [];
  if(!accounts.length){
    // No accounts - prompt to add one first
    document.getElementById('alloc-add-form').style.display='block';
    document.getElementById('alloc-add-form').scrollIntoView({behavior:'smooth', block:'start'});
    showToast(' Add an account first, then you can add holdings to it.');
    return;
  }
  // Populate account dropdown
  const sel = document.getElementById('p-account');
  sel.innerHTML = accounts.map(a=>`<option value="${a.id}">${a.name} (${a.type})</option>`).join('');
  if(typeof groveSyncTypeOptions==='function') setTimeout(groveSyncTypeOptions,0);
  document.getElementById('port-form-title').textContent = 'Add Holding';
  document.getElementById('p-edit-ticker').value = '';
  ['p-ticker','p-shares','p-cost','p-price','p-target-pct'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
  document.getElementById('port-form').style.display='block';
  document.getElementById('port-form').scrollIntoView({behavior:'smooth', block:'start'});
}

// Holds pending save data while modal is open
let _pendingHolding = null;

async function savePortfolio(){
  const accountId = document.getElementById('p-account').value;
  { const acc=(state.accounts||[]).find(a=>a.id===accountId);
    if(acc && acc.type==='Gold'){ saveGoldHolding(acc); return; } }
  { const acc=(state.accounts||[]).find(a=>a.id===accountId), t=document.getElementById('p-type').value;
    if(acc && ['TFSA','RRSP','FHSA'].includes(acc.type) && !['Stocks','ETF','Bond'].includes(t)){ alert(acc.type+' accounts hold stocks, ETFs and bonds. Add Bitcoin to a taxable account instead.'); return; } }
  const ticker    = document.getElementById('p-ticker').value.trim().toUpperCase();
  const type      = document.getElementById('p-type').value;
  const shares    = parseFloat(document.getElementById('p-shares').value)||0;
  const cost      = parseFloat(document.getElementById('p-cost').value)||0;
  const targetPct = parseFloat(document.getElementById('p-target-pct').value)||0;
  let   price     = parseFloat(document.getElementById('p-price').value)||0;
  const editTicker= document.getElementById('p-edit-ticker').value;

  if(!ticker||!shares||!cost){ alert('Please enter a ticker, number of shares, and cost per share.'); return; }
  if(!accountId){ alert('Please select an account.'); return; }

  const btn = document.querySelector('#port-form .btn');
  btn.textContent='Fetching price...'; btn.disabled=true;

  const livePrice = await fetchLivePrice(ticker);
  const isLive    = livePrice !== null;
  if(isLive) price = livePrice;
  if(!price){ btn.textContent='Add Holding'; btn.disabled=false; alert('Please enter a market price, could not fetch automatically.'); return; }

  btn.textContent='Add Holding'; btn.disabled=false;

  _pendingHolding = {ticker, type, shares, cost, price, isLive, accountId, targetPct, editTicker};

  // Check for duplicate (same ticker in same account)
  const existing = state.portfolio.find(h=>h.ticker===ticker && h.accountId===accountId && ticker!==editTicker);
  if(existing){
    const newAvgCost = ((existing.cost * existing.shares) + (cost * shares)) / (existing.shares + shares);
    document.getElementById('port-modal-ticker').textContent = ticker;
    document.getElementById('port-modal-sub').innerHTML =
      `<strong>Existing:</strong> ${existing.shares} shares @ ${fmt(existing.cost)}/share<br>
       <strong>New lot:</strong> ${shares} shares @ ${fmt(cost)}/share<br><br>
       <strong>Add</strong> ${existing.shares + shares} total @ ${fmt(newAvgCost)} avg cost<br>
       <strong>Replace</strong> overwrites with new lot only`;
    document.getElementById('port-modal-overlay').classList.add('open');
    document.getElementById('port-modal-add-btn').onclick     = ()=>commitPortfolio('add');
    document.getElementById('port-modal-replace-btn').onclick = ()=>commitPortfolio('replace');
  } else {
    commitPortfolio(editTicker ? 'edit' : 'new');
  }
}

function commitPortfolio(mode){
  closePortModal();
  const {ticker, type, shares, cost, price, isLive, accountId, targetPct, editTicker} = _pendingHolding;
  _pendingHolding = null;

  // If editing, remove old entry first
  if(mode==='edit' && editTicker){
    state.portfolio = state.portfolio.filter(h=>!(h.ticker===editTicker && h.accountId===accountId));
  }

  const existing = state.portfolio.find(h=>h.ticker===ticker && h.accountId===accountId);

  if(mode==='add' && existing){
    const totalShares  = existing.shares + shares;
    const weightedCost = ((existing.cost * existing.shares) + (cost * shares)) / totalShares;
    existing.shares = totalShares;
    existing.cost   = parseFloat(weightedCost.toFixed(4));
    existing.price  = price;
    if(targetPct) existing.targetPct = targetPct;
    if(isLive){ existing.live=true; existing.lastRefreshed=new Date().toISOString(); }
  } else if(mode==='replace' && existing){
    existing.shares=shares; existing.cost=cost; existing.price=price;
    existing.live=isLive; existing.targetPct=targetPct||existing.targetPct||0;
    if(isLive) existing.lastRefreshed=new Date().toISOString();
  } else {
    state.portfolio.push({ticker, type, shares, cost, price, accountId, targetPct, live:isLive, lastRefreshed:isLive?new Date().toISOString():null});
  }

  document.getElementById('port-form').style.display='none';
  ['p-ticker','p-shares','p-cost','p-price','p-target-pct'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
  save(); renderPortfolio(); renderAllocator();
  wtAutoAdvance(7); // advance to paycheck step after adding a holding
}

function closePortModal(){
  document.getElementById('port-modal-overlay').classList.remove('open');
}

async function refreshAllPrices(){
  if(!state.portfolio.length) return;
  const btn = document.getElementById('refresh-btn');
  btn.textContent='Refreshing...'; btn.disabled=true;

  // Mark all rows as refreshing visually
  document.querySelectorAll('.port-price-cell').forEach(el=>el.classList.add('price-refreshing'));

  let refreshed=0, failed=0;
  // Rate limit: AV free tier = 25 req/day, 5/min - fetch sequentially with small delay
  for(const h of state.portfolio){
    if(h.type==='Crypto') { failed++; continue; } // AV doesn't support crypto well on free tier
    if(h.type==='Gold') continue; // physical gold is priced by the user
    const livePrice = await fetchLivePrice(h.ticker);
    if(livePrice !== null){
      h.price = livePrice;
      h.live  = true;
      h.lastRefreshed = new Date().toISOString();
      refreshed++;
    } else {
      h.live = false;
      failed++;
    }
    // Small delay to avoid hitting rate limit
    await new Promise(r=>setTimeout(r,300));
  }

  save(); renderPortfolio(); renderAllocator();
  btn.textContent='⟳ Refresh prices'; btn.disabled=false;

  // Update last-updated line
  const now = new Date().toLocaleTimeString('en-CA',{hour:'2-digit',minute:'2-digit'});
  document.getElementById('port-last-updated').textContent =
    `Last refreshed ${now} · ${refreshed} updated${failed?' · '+failed+' skipped (market closed / crypto)':''}`;
}

// ── Undo for deletes on the investing page: one tap brings back exactly what was removed ──
let _ivUndo=null;
function ivSnap(){ return { portfolio:JSON.parse(JSON.stringify(state.portfolio||[])), accounts:JSON.parse(JSON.stringify(state.accounts||[])), trades:JSON.parse(JSON.stringify(state.trades||[])) }; }
function ivUndoOffer(msg, snap){
  _ivUndo=snap;
  if(typeof showToast==='function') showToast(`${msg} <button type="button" onclick="ivUndo()" style="margin-left:0.5rem;background:none;border:1px solid currentColor;color:inherit;border-radius:8px;padding:0.25rem 0.7rem;font:inherit;font-weight:700;cursor:pointer;min-height:32px">Undo</button>`);
}
function ivUndo(){
  if(!_ivUndo) return;
  state.portfolio=_ivUndo.portfolio; state.accounts=_ivUndo.accounts; state.trades=_ivUndo.trades; _ivUndo=null;
  save(); renderPortfolio(); renderAllocator(); try{ renderTrades(); }catch(e){}
  try{ QA.log('iv_undo',{}); }catch(e){}
  if(typeof showToast==='function') showToast('<strong>Restored.</strong> Everything is back.');
}
function removeHolding(ticker, accountId){
  const snap=ivSnap();
  state.portfolio = accountId
    ? state.portfolio.filter(h=>!(h.ticker===ticker && h.accountId===accountId))
    : state.portfolio.filter(h=>h.ticker!==ticker);
  save(); renderPortfolio(); renderAllocator();
  ivUndoOffer(`<strong>Removed ${escHtml(ticker)}.</strong>`, snap);
}

function renderPortfolio(){
  try{ asInit(); }catch(e){}
  // Only count holdings that belong to a real account
  const validIds   = new Set((state.accounts||[]).map(a=>a.id));
  const validHoldings = state.portfolio.filter(h=>h.accountId && validIds.has(h.accountId));
  const portMV  = validHoldings.reduce((s,h)=>s+(h.price*h.shares),0);
  const portBV  = validHoldings.reduce((s,h)=>s+(h.cost*h.shares),0);
  const portGL  = portMV - portBV;
  const portRet = portBV>0 ? (portGL/portBV*100) : 0;

  // Hero value + gain
  const hv=document.getElementById('iv-hero-value');
  const hg=document.getElementById('iv-hero-gain');
  if(hv){
    hv.innerHTML = fmt(portMV);
    const last=window._ivLastMV;
    if(typeof last==='number' && Math.abs(portMV-last)>0.005 && validHoldings.length){
      hv.classList.remove('tick-up','tick-down'); void hv.offsetWidth; hv.classList.add(portMV>last?'tick-up':'tick-down');
    }
    window._ivLastMV=portMV;
  }
  try{ ivTodayRender(); }catch(e){}
  try{ if(document.getElementById('page-investments')?.dataset.ivtab==='analysis' && !(_iva.hover!=null && Date.now()-(_iva.hoverAt||0)<2500)) ivAnalysisRender(); }catch(e){ console.warn('analysis', e); }
  if(hg){
    if(validHoldings.length){
      hg.className='iv-hero-gain '+(portGL>=0?'pos':'neg');
      hg.innerHTML = `${portGL>=0?'▲':'▼'} ${portGL>=0?'+':''}${fmt(portGL)} (${portGL>=0?'+':''}${portRet.toFixed(2)}%) all time`;
    } else {
      hg.className='iv-hero-gain';
      hg.textContent='Add your first investment to start tracking.';
    }
  }

  // Brand-new investors see what each account is for, not a row of zeros
  { const fresh=!state.portfolio.length && !(state.accounts||[]).length && !(currentUser&&currentUser.isDemo);
    const pg=document.getElementById('page-investments'); if(pg) pg.classList.toggle('iv-fresh',fresh);
    const st=document.getElementById('iv-start');
    if(st) st.innerHTML=fresh?`<div class="iv-start">
      <div><b>TFSA</b>Money grows tax-free, and you can take it out without paying tax.<br><button type="button" class="grove-btn" style="margin-top:0.6rem" onclick="groveAddAccount('TFSA')">Open a TFSA plot</button></div>
      <div><b>RRSP</b>What you put in lowers your taxable income. You pay tax when you take it out.<br><button type="button" class="grove-btn" style="margin-top:0.6rem" onclick="groveAddAccount('RRSP')">Open an RRSP plot</button></div>
      <div><b>FHSA</b>For your first home. Put-ins lower your taxable income, and a first-home withdrawal is tax-free.<br><button type="button" class="grove-btn" style="margin-top:0.6rem" onclick="groveAddAccount('FHSA')">Open an FHSA plot</button></div>
    </div><div class="iv-start-note">Pick the account you already have. Each one becomes a plot in your money grove. General info only, not advice on what to buy.</div>`:''; }
  // Mini stats
  const miniEl=document.getElementById('iv-hero-mini');
  if(miniEl){
    miniEl.innerHTML=[
      ['Invested', fmt(portBV), ''],
      ['Total gain', `${portGL>=0?'+':''}${fmt(portGL)}`, portGL>=0?'pos':'neg'],
      ['Return', portBV>0?`${portGL>=0?'+':''}${portRet.toFixed(2)}%`:'0%', portGL>=0?'pos':'neg'],
      ['Accounts', (state.accounts||[]).length+'', ''],
      ['Holdings', validHoldings.length+'', ''],
    ].map(([l,v,c])=>`<div class="iv-mini"><div class="iv-mini-label">${l}</div><div class="iv-mini-val ${c}">${v}</div></div>`).join('');
  }

  // Keep legacy hidden stat row in sync in case anything references it
  const statsEl = document.getElementById('port-stats');
  if(statsEl) statsEl.innerHTML=[
    ['Portfolio Value',  fmt(portMV),  'pos'],
    ['Total Return',     portBV>0?portRet.toFixed(2)+'%':'n/a', portGL>=0?'pos':'neg'],
  ].map(([l,v,c])=>`<div class="stat-tile"><div class="label">${l}</div><div class="value ${c}">${v}</div></div>`).join('');
}

// Collapsible trades + quick log
function toggleTrades(){ document.getElementById('iv-trades')?.classList.toggle('open'); }
function openTradeLog(){
  const t=document.getElementById('iv-trades');
  if(t && !t.classList.contains('open')) t.classList.add('open');
  const f=document.getElementById('trade-form');
  if(f){ f.style.display='block'; const d=document.getElementById('t-date'); if(d&&!d.value) d.valueAsDate=new Date(); setTimeout(()=>document.getElementById('t-sym')?.focus(),60); }
}

// ══════════════════════════════════════════
// NEWS
// ══════════════════════════════════════════

let _activenewsTicker = null;

function sentimentLabel(score){
  const s = parseFloat(score)||0;
  if(s >  0.35) return ['Bullish',      'bullish'];
  if(s >  0.15) return ['Somewhat Bullish','somewhat_bullish'];
  if(s > -0.15) return ['Neutral',      'neutral'];
  if(s > -0.35) return ['Somewhat Bearish','somewhat_bearish'];
  return                ['Bearish',      'bearish'];
}

function formatNewsDate(str){
  // AV format: "20260420T143000"
  if(!str || str.length < 8) return '';
  const y=str.slice(0,4), mo=str.slice(4,6), d=str.slice(6,8);
  return `${y}-${mo}-${d}`;
}

const _ivNews={};
async function fetchNewsForTicker(ticker){
  if(_ivNews[ticker]) return _ivNews[ticker];
  const r=await fetchNewsForTickerRaw(ticker); if(r.length) _ivNews[ticker]=r; return r;
}
async function fetchNewsForTickerRaw(ticker){
  // server-side feed (company-lookup news), shaped like the old feed so the panels keep working
  try{
    const h=(state.portfolio||[]).find(x=>String(x.ticker||'').toUpperCase()===String(ticker).toUpperCase());
    const r=await asCall({action:'news', symbol:String(ticker).toUpperCase(), name:(h&&h.name)||''});
    const p2=n=>String(n).padStart(2,'0'), seen=new Set();
    return (r.news||[]).filter(n=>{ const k=String(n.title||'').toLowerCase(); if(!k||seen.has(k)) return false; seen.add(k); return true; }).slice(0,4).map(n=>{ const d=new Date((n.time||0)*1000);
      return { title:n.title, url:n.link, source:n.publisher, time_published:n.time?`${d.getUTCFullYear()}${p2(d.getUTCMonth()+1)}${p2(d.getUTCDate())}T${p2(d.getUTCHours())}${p2(d.getUTCMinutes())}00`:'' }; });
  } catch(e){ return []; }
}

async function toggleNewsPanel(ticker){
  const panel = document.getElementById('news-panel');

  const _srcBtn=(window.event && window.event.currentTarget && window.event.currentTarget.closest) ? window.event.currentTarget : null;
  const _row=_srcBtn && _srcBtn.closest('.iv-holding');
  const _rowIdx=_row ? [...document.querySelectorAll('#alloc-accounts .iv-holding')].indexOf(_row) : -1;
  if(_activenewsTicker === ticker && panel.classList.contains('open') && (_rowIdx<0 || _rowIdx===window._ivNewsRow)){
    closeNewsPanel(); return;
  }
  window._ivNewsRow = _rowIdx>=0 ? _rowIdx : [...document.querySelectorAll('#alloc-accounts .iv-holding')].findIndex(r=>r.querySelector('#newsbtn-'+CSS.escape(ticker)));
  try{ QA.log('iv_news',{}); }catch(e){}
  if(_activenewsTicker){
    const prev = document.getElementById('newsbtn-'+_activenewsTicker);
    if(prev) prev.classList.remove('active');
  }

  _activenewsTicker = ticker;
  const btn = document.getElementById('newsbtn-'+ticker);
  if(btn) btn.classList.add('active');

  document.getElementById('news-panel-ticker').textContent = ticker + ', Recent News';
  document.getElementById('news-headlines').innerHTML = '<div class="news-loading">Fetching headlines...</div>';
  panel.classList.add('open'); ivNewsPlace();
  panel.scrollIntoView({behavior:'smooth', block:'nearest'});

  const articles = await fetchNewsForTicker(ticker);
  if(_activenewsTicker !== ticker) return;

  const headlinesEl = document.getElementById('news-headlines');
  if(!articles.length){
    headlinesEl.innerHTML = `<div style="font-size:0.85rem;color:var(--muted)">No headlines for ${escHtml(ticker)} right now. News covers bigger companies and funds best. Try again later.</div>`;
  } else {
    headlinesEl.innerHTML = articles.map(a=>{
      const tickerSentData = (a.ticker_sentiment||[]).find(t=>t.ticker===ticker);
      const sentScore = tickerSentData ? tickerSentData.ticker_sentiment_score : a.overall_sentiment_score;
      const [sentText, sentCls] = sentimentLabel(sentScore);
      const date = formatNewsDate(a.time_published);
      return `<div class="headline-item">
        <div class="headline-title">
          <a href="${/^https?:\/\//i.test(a.url||'')?escHtml(a.url):'#'}" target="_blank" rel="noopener noreferrer">${escHtml(a.title||'Untitled')}</a>
        </div>
        <div class="headline-meta">
          <span class="sentiment-badge sent-${sentCls}">${sentText}</span>
          <span class="headline-source">${escHtml(a.source||'')}</span>
          <span class="headline-time">${date}</span>
        </div>
      </div>`;
    }).join('');
  }
  window._ivNewsHTML = headlinesEl.innerHTML;
}

function closeNewsPanel(){
  document.getElementById('news-panel').classList.remove('open'); window._ivNewsRow=null; window._ivNewsHTML='';
  if(_activenewsTicker){
    const btn = document.getElementById('newsbtn-'+_activenewsTicker);
    if(btn) btn.classList.remove('active');
  }
  _activenewsTicker = null;
}

// ══════════════════════════════════════════
// ASSET ALLOCATOR
// ══════════════════════════════════════════
const ACCOUNT_COLORS = {
  TFSA:'#4ade80', RRSP:'#60a5fa', FHSA:'#a78bfa',
  Cash:'#fb923c', RESP:'#34d399', Other:'#94a3b8', Gold:'#fbbf24', Crypto:'#f7931a'
};

function acBadgeClass(type){
  return 'badge-'+type.toLowerCase().replace('/','').replace(' ','');
}

function addAccount(){
  const el = document.getElementById('alloc-add-form');
  el.style.display='block';
  el.scrollIntoView({behavior:'smooth', block:'start'});
}

function saveAccount(){
  const type = document.getElementById('ac-type').value;
  const name = document.getElementById('ac-name').value.trim() || type;
  if(!state.accounts) state.accounts=[];
  state.accounts.push({
    id: 'acc-'+Date.now(),
    type, name, holdings:[]
  });
  document.getElementById('alloc-add-form').style.display='none';
  document.getElementById('ac-name').value='';
  save(); renderPortfolio(); renderAllocator();
  if(typeof showToast==='function') showToast(`<strong>Added ${escHtml(name)}.</strong> Now add what it holds with + Add holding.`);
  wtAutoAdvance(6);
}

function removeAccount(id){
  const snap=ivSnap(), acc=(state.accounts||[]).find(a=>a.id===id); if(!acc) return;
  const n=(state.portfolio||[]).filter(h=>h.accountId===id).length;
  state.accounts = state.accounts.filter(a=>a.id!==id);
  state.portfolio = (state.portfolio||[]).filter(h=>h.accountId!==id); // no orphaned holdings left behind
  save(); renderPortfolio(); renderAllocator();
  ivUndoOffer(`<strong>Removed ${escHtml(acc.name||acc.type||'the account')}</strong>${n?` and its ${n} holding${n===1?'':'s'}`:''}.`, snap);
}

// Calculate account balance as sum of shares × price for all holdings
function calcAccountBalance(accountId){
  return state.portfolio
    .filter(h=>h.accountId===accountId)
    .reduce((s,h)=>s+(h.price*h.shares), 0);
}

// Legacy stub - balance is now auto-calculated
function updateAccountBalance(id, val){}

const _ivOpen={};
function renderAllocator(){
  if(!window._lpSandbox && typeof mergeDupHoldings==='function' && mergeDupHoldings()>0 && typeof save==='function') save();
  if(!state.accounts) state.accounts=[];
  const accounts = state.accounts;
  const el = document.getElementById('alloc-accounts');
  if(!el) return;

  if(!accounts.length){
    el.innerHTML=`
      <div style="text-align:center;padding:2.5rem 1.5rem;background:var(--card);border-radius:14px;border:1px solid var(--border)">
        <div style="font-size:2rem;margin-bottom:0.8rem"></div>
        <div style="font-family:var(--font-display);font-size:1rem;font-weight:700;color:var(--text);margin-bottom:0.4rem">No accounts yet</div>
        <div style="font-size:0.85rem;color:var(--muted);margin-bottom:1.2rem;max-width:320px;margin-left:auto;margin-right:auto;line-height:1.6">
          Add your TFSA, RRSP or Cash account to track your holdings and allocation targets in one place.
        </div>
        <button class="btn" onclick="openInvest({})" style="padding:0.6rem 1.4rem">+ Add your first investment</button>
      </div>`;
    return;
  }

  // News panel: keep it available by appending once outside the loop
  let newsHtml = `<div class="news-panel" id="news-panel" style="margin-top:0.8rem">
    <div class="news-panel-header">
      <div class="news-ticker-label" id="news-panel-ticker"></div>
      <button class="news-close-btn" onclick="closeNewsPanel()">✕</button>
    </div>
    <div class="news-section-title">Recent Headlines</div>
    <div id="news-headlines"></div>
  </div>`;

  el.innerHTML = accounts.map((acc, accIdx)=>{
    const color    = ACCOUNT_COLORS[acc.type] || '#94a3b8';

    const holdings = state.portfolio.filter(h=>h.accountId===acc.id);
    const acctMV   = calcAccountBalance(acc.id);
    const acctBV   = holdings.reduce((s,h)=>s+(h.cost*h.shares),0);
    const acctGL   = acctMV - acctBV;
    const acctRet  = acctBV>0 ? (acctGL/acctBV*100) : 0;
    const basis    = acctMV || 1;

    const holdingRows = holdings.map(h=>{
      const mv  = h.price * h.shares;
      const bv  = h.cost  * h.shares;
      const gl  = mv - bv;
      const ret = bv>0 ? (gl/bv*100) : 0;
      const actualPct = (mv / basis * 100);
      const targetPct = h.targetPct || 0;

      const liveDot = h.live
        ? `<span class="iv-live-dot" title="Live price"></span>`
        : (h.lastRefreshed ? `<span class="iv-stale-dot" title="Last fetched price"></span>` : '');

      // allocation bar
      let fillCls, statusCls, statusTxt, barWidth, targetMarker='';
      if(targetPct){
        const diff = actualPct - targetPct;
        const absDiff = Math.abs(diff);
        const onTrack = absDiff < 2;
        fillCls   = onTrack ? 'ontrack' : (diff>0 ? 'over' : 'under');
        statusCls = fillCls;
        statusTxt = onTrack ? '✓ On target'
          : (diff>0 ? `▲ ${absDiff.toFixed(1)}% over` : `▼ ${absDiff.toFixed(1)}% under`);
        barWidth  = Math.min(100, actualPct);
        targetMarker = `<div class="iv-alloc-target" style="left:${Math.min(100,targetPct)}%" title="Target ${targetPct}%"></div>`;
      } else {
        fillCls='notarget'; statusCls='notarget'; statusTxt='No target set';
        barWidth = Math.min(100, actualPct);
      }

      const allocMeta = targetPct
        ? `<span class="iv-alloc-actual"><strong>${actualPct.toFixed(1)}%</strong> of account · target ${targetPct}%</span>
           <span class="iv-alloc-status ${statusCls}">${statusTxt}</span>`
        : `<span class="iv-alloc-actual"><strong>${actualPct.toFixed(1)}%</strong> of account</span>
           <span class="iv-alloc-status notarget">${statusTxt}</span>`;

      const ckk = (h.type==='Stocks' && Number(h.shares)>0) ? ckKey(h.ticker) : null;
      const ckOn = !!(ckk && _ck.open && _ck.open.key===ckk && _ck.open.acc===acc.id);
      return `<div class="iv-holding">
        <div class="iv-hold-top">
          <div class="iv-hold-id">
            <span class="iv-hold-ticker">${h.ticker}</span>${liveDot}
            <span class="iv-hold-type">${h.type}</span>
            <span class="iv-hold-shares">${h.shares} @ ${fmt(h.price)}</span>
          </div>
          <div class="iv-hold-right">
            <div class="iv-hold-mv">
              <div class="iv-hold-mv-val">${fmt(mv)}</div>
              <div class="iv-hold-mv-ret ${gl>=0?'pos':'neg'}">${gl>=0?'+':''}${fmt(gl)} (${ret>=0?'+':''}${ret.toFixed(1)}%)</div>
            </div>
          </div>
        </div>
        <div class="iv-alloc">
          <div class="iv-alloc-track">
            <div class="iv-alloc-fill ${fillCls}" style="width:${barWidth}%"></div>
            ${targetMarker}
          </div>
          <div class="iv-hold-foot">
            <div class="iv-alloc-meta">${allocMeta}</div>
            <div class="iv-hold-actions">
              ${ckk?`<button class="iv-act-btn ck-open${ckOn?' active':''}" onclick="ckToggle('${ckk}','${acc.id}')" aria-expanded="${ckOn}" title="Sales, profit, EPS and news for this company">Check-up</button>`:''}
              <button class="iv-act-btn news" id="newsbtn-${h.ticker}" onclick="toggleNewsPanel('${h.ticker}')" title="News">News</button>
              <button class="iv-act-btn" onclick="editHolding('${acc.id}','${h.ticker}')">Edit</button>
              <button class="iv-act-btn del" onclick="removeHolding('${h.ticker}','${acc.id}')" aria-label="Remove ${h.ticker}">✕</button>
            </div>
          </div>
        </div>
        ${ckOn?'<div id="ck-mount" class="ck-inline"></div>':''}
      </div>`;
    }).join('');

    const badgeStyle = `background:${color}22;color:${color};`;

    const isOpen = (acc.id in _ivOpen) ? _ivOpen[acc.id] : (accounts.indexOf(acc)===0 || accounts.length<=2);
    return `<details class="iv-acct"${isOpen?' open':''} ontoggle="_ivOpen['${acc.id}']=this.open">
      <summary class="iv-acct-head">
        <div class="iv-acct-left">
          <span class="iv-acct-badge" style="${badgeStyle}">${acc.type}</span>
          <span class="iv-acct-name">${escHtml(acc.name)}</span>
        </div>
        <div class="iv-acct-right">
          <div class="iv-acct-mv">
            <div class="iv-acct-mv-label">Market value</div>
            <div class="iv-acct-mv-val">${fmt(acctMV)}</div>
            ${holdings.length ? `<div class="iv-acct-mv-gain" style="color:${acctGL>=0?'var(--accent)':'var(--red)'}">${acctGL>=0?'+':''}${fmt(acctGL)} (${acctRet>=0?'+':''}${acctRet.toFixed(1)}%)</div>` : ''}
          </div>
          <span class="iv-acct-count">${holdings.length} holding${holdings.length===1?'':'s'}</span>
          <svg class="iv-acct-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </div>
      </summary>
      <div class="iv-acct-body">
        ${holdings.length
          ? holdingRows + `<div class="iv-acct-total"><span class="iv-acct-total-label">Total invested</span><span class="iv-acct-total-val">${fmt(acctMV)}</span></div>`
          : `<div class="iv-acct-empty">No holdings yet. Add one below.</div>`}
        <button class="iv-add-holding" onclick="addHoldingToAccount('${acc.id}')">+ Add holding to ${escHtml(acc.name)}</button>
        <button class="iv-acct-remove" onclick="removeAccount('${acc.id}')">Remove this account</button>
      </div>
    </details>`;
  }).join('');
  try{ if(_ck.open) ckRender(); }catch(e){ console.warn('check-up', e); }
  // Ensure news panel is always in DOM
  const _newsWasOpen = !!(_activenewsTicker && window._ivNewsRow!=null && !document.getElementById('news-panel'));
  if(!document.getElementById('news-panel')){
    el.insertAdjacentHTML('afterend', `<div id="news-panel" class="news-panel"><div class="news-panel-header"><div class="news-ticker-label" id="news-panel-ticker"></div><button class="news-close-btn" onclick="closeNewsPanel()">✕</button></div><div class="news-section-title">Recent Headlines</div><div id="news-headlines"></div></div>`);
  }
  if(_newsWasOpen) ivNewsRemount();
}
// The news panel opens right under the holding whose News button was tapped
function ivNewsPlace(){
  const panel=document.getElementById('news-panel'), rows=[...document.querySelectorAll('#alloc-accounts .iv-holding')];
  const row=rows[window._ivNewsRow]; if(panel && row) row.after(panel);
}
function ivNewsRemount(){
  const panel=document.getElementById('news-panel'); if(!panel) return;
  document.getElementById('news-panel-ticker').textContent=_activenewsTicker+', Recent News';
  document.getElementById('news-headlines').innerHTML=window._ivNewsHTML||'';
  panel.classList.add('open'); ivNewsPlace();
  const btn=document.querySelectorAll('#alloc-accounts .iv-holding')[window._ivNewsRow]?.querySelector('[id^="newsbtn-"]'); if(btn) btn.classList.add('active');
}

// Quick helper: open Add Holding form pre-selecting a specific account
function addHoldingToAccount(accountId){
  const accounts = state.accounts || [];
  const sel = document.getElementById('p-account');
  sel.innerHTML = accounts.map(a=>`<option value="${a.id}" ${a.id===accountId?'selected':''}>${a.name} (${a.type})</option>`).join('');
  document.getElementById('port-form-title').textContent = 'Add Holding';
  document.getElementById('p-edit-ticker').value = '';
  ['p-ticker','p-shares','p-cost','p-price','p-target-pct'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
  document.getElementById('port-form').style.display='block';
  if(typeof groveSyncTypeOptions==='function') groveSyncTypeOptions();
  document.getElementById('port-form').scrollIntoView({behavior:'smooth', block:'start'});
}

function saveGoldHolding(acc){
  const label=document.getElementById('p-ticker').value.trim();
  const metal=(document.getElementById('p-metal')||{}).value||'gold';
  const qty=parseFloat(document.getElementById('p-shares').value)||0;
  const unit=document.getElementById('p-unit').value||'oz';
  const paid=parseFloat(document.getElementById('p-cost').value)||0;
  const pxIn=parseFloat(document.getElementById('p-price').value)||0;
  const editTicker=document.getElementById('p-edit-ticker').value;
  if(!qty||!paid){ alert('Enter the weight and the total you paid.'); return; }
  const oz = unit==='g' ? qty/31.1035 : unit==='kg' ? qty*1000/31.1035 : qty;
  const per = paid/oz;
  const h = editTicker ? state.portfolio.find(x=>x.accountId===acc.id && x.ticker===editTicker) : null;
  const rec = { ticker: label || `${qty} ${unit==='g'?'g':unit==='kg'?'kg':'oz'} ${metal}`, type:'Gold', metal, shares:oz, cost:per, qty, unit, accountId:acc.id, targetPct:0, live:false, lastRefreshed:null };
  if(h){ Object.assign(h, rec); h.price = pxIn>0 ? pxIn : (h.price||per); }
  else state.portfolio.push({ ...rec, price: pxIn>0 ? pxIn : per });
  // the same metal is priced the same everywhere, so a new price updates every bar and coin of that metal
  if(pxIn>0) state.portfolio.forEach(x=>{ if(x.type==='Gold' && (x.metal||'gold')===metal) x.price=pxIn; });
  document.getElementById('port-form').style.display='none';
  save(); renderPortfolio(); renderAllocator();
}

function editHolding(accountId, ticker){
  const acc     = (state.accounts||[]).find(a=>a.id===accountId);
  const holding = state.portfolio.find(h=>h.ticker===ticker && h.accountId===accountId);
  if(!holding) return;
  const sel = document.getElementById('p-account');
  sel.innerHTML = (state.accounts||[]).map(a=>`<option value="${a.id}" ${a.id===accountId?'selected':''}>${a.name} (${a.type})</option>`).join('');
  document.getElementById('port-form-title').textContent = `Edit ${ticker}`;
  document.getElementById('p-edit-ticker').value  = ticker;
  document.getElementById('p-ticker').value       = ticker;
  document.getElementById('p-shares').value       = holding.shares;
  document.getElementById('p-cost').value         = holding.cost;
  document.getElementById('p-price').value        = holding.price;
  document.getElementById('p-target-pct').value   = holding.targetPct||'';
  if(typeof groveSyncTypeOptions==='function'){ groveSyncTypeOptions(); const ts=document.getElementById('p-type'); if([...ts.options].some(o=>o.value===holding.type)) ts.value=holding.type; }
  if(acc && acc.type==='Gold'){
    document.getElementById('p-shares').value = holding.qty || +holding.shares.toFixed(4);
    document.getElementById('p-unit').value   = holding.unit || 'oz';
    document.getElementById('p-metal').value  = holding.metal || 'gold';
    document.getElementById('p-cost').value   = Math.round(holding.cost*holding.shares*100)/100;
    document.getElementById('p-price').value  = Math.abs(holding.price-holding.cost)>0.005 ? holding.price : '';
  }
  document.getElementById('port-form').style.display='block';
  document.getElementById('port-form').scrollIntoView({behavior:'smooth', block:'start'});
}

// Stubs for old alloc-holding-form functions - now handled by unified port-form
function addHolding(accountId){ addHoldingToAccount(accountId); }
function saveHolding(){}
function cancelHolding(){ document.getElementById('alloc-holding-form') && (document.getElementById('alloc-holding-form').style.display='none'); }
function removeHoldingFromAccount(accountId, ticker){ removeHolding(ticker, accountId); }
function addAllocRow(){}
function removeAllocRow(){}
function saveAlloc(){}

// ══════════════════════════════════════════
// TRADE TRACKER
// ══════════════════════════════════════════
function addTrade(){ document.getElementById('trade-form').style.display='block'; }
function saveTrade(){
  const date=document.getElementById('t-date').value;
  const sym=document.getElementById('t-sym').value.trim().toUpperCase();
  const buy=parseFloat(document.getElementById('t-buy').value)||0;
  const sell=parseFloat(document.getElementById('t-sell').value)||0;
  const shares=parseFloat(document.getElementById('t-shares').value)||0;
  const err=document.getElementById('t-err'); if(err) err.textContent='';
  const miss=!date?'the date':!sym?'the symbol':!(buy>0)?'the price you bought at':!(sell>0)?'the price you sold at':!(shares>0)?'how many shares or units':'';
  if(miss){ if(err) err.textContent=`Add ${miss}. The trade log is for trades you have closed, so it needs both prices.`; return; }
  const profit=(sell-buy)*shares;
  if(!state.trades) state.trades=[];
  state.trades.push({date,sym,buy,sell,shares,profit,wl:profit>=0?'W':'L'});
  if(typeof showToast==='function') showToast(`<strong>Logged ${escHtml(sym)}.</strong> ${profit>=0?'A gain':'A loss'} of ${fmtPlain(Math.abs(profit))}.`);
  document.getElementById('trade-form').style.display='none';
  ['t-date','t-sym','t-buy','t-sell','t-shares'].forEach(id=>document.getElementById(id).value='');
  save(); renderTrades();
}

function removeTrade(i){ const snap=ivSnap(), t=(state.trades||[])[i]; if(!t) return; state.trades.splice(i,1); save(); renderTrades(); ivUndoOffer(`<strong>Removed the ${escHtml(t.sym||t.ticker||'')} trade.</strong>`, snap); }

function renderTrades(){
  const tbody = document.getElementById('trade-body-inline');
  if(!tbody) return;

  const sorted = [...state.trades].sort((a,b)=>new Date(b.date)-new Date(a.date));
  const recent = sorted.slice(0, 50);

  if(!state.trades.length){
    tbody.innerHTML='<tr><td colspan="7" class="empty-state">No trades logged yet.</td></tr>';
  } else {
    tbody.innerHTML = recent.map(t=>{
      const ri = state.trades.indexOf(t);
      return `<tr>
        <td style="color:var(--muted)">${t.date}</td>
        <td><strong>${escHtml(t.sym)}</strong></td>
        <td>${fmt(t.buy)}</td>
        <td>${fmt(t.sell)}</td>
        <td class="${t.profit>=0?'pos':'neg'}">${t.profit>=0?'+':''}${fmt(t.profit)}</td>
        <td><span class="trade-badge badge-${t.wl.toLowerCase()}">${t.wl}</span></td>
        <td><button class="btn-red" onclick="removeTrade(${ri})">✕</button></td>
      </tr>`;
    }).join('');
  }

  const total = state.trades.reduce((s,t)=>s+t.profit,0);
  const wins  = state.trades.filter(t=>t.wl==='W').length;
  const wr    = state.trades.length>0 ? ((wins/state.trades.length)*100).toFixed(0) : 0;
  const statsEl = document.getElementById('trade-stats-inline');
  if(statsEl) statsEl.innerHTML =
    state.trades.length
      ? `P&L: <span class="${total>=0?'pos':'neg'}" style="font-weight:600">${total>=0?'+':''}${fmt(total)}</span>
         &nbsp;·&nbsp; Win rate: <span style="font-weight:600">${wr}%</span>
         &nbsp;·&nbsp; ${state.trades.length} trades${state.trades.length>5?' (showing last 5)':''}`
      : '';
}

// ══════════════════════════════════════════
// AI ADVISOR
// ══════════════════════════════════════════
let aiDataReady = false; // gates sendAI until state is confirmed loaded

async function toggleAI(src){
  const p = document.getElementById('ai-panel');
  const opening = !p.classList.contains('open');
  try{ const sb=p.querySelector('.ai-sub'); if(sb) sb.textContent=currentUser?.isDemo?'Demo: sample answers. With an account it reads your real numbers.':'Reads your numbers. Powered by Claude.'; }catch(e){}
  if(opening){ try{ QA.log('ai_open',{src:typeof src==='string'?src:'button', demo:!!currentUser?.isDemo, gated:!canUseCoach() && !currentUser?.isDemo}); }catch(e){} }
  // Gate AI for premium
  if(opening && !canUseCoach() && !currentUser?.isDemo){
    showPaywall('coach'); return;
  }
  p.classList.toggle('open');
  if(!opening) return;
  try{ aiToneLabel(); }catch(e){}

  // Complete step 6 of walkthrough when AI panel is opened
  wtAutoAdvance(9);

  // Demo mode - data already in state, ready immediately
  if(!currentUser || currentUser.isDemo){
    aiDataReady = true;
    try{ aiSuggest(); }catch(e){}
    return;
  }

  // Real user - fetch fresh from Supabase before allowing any message
  aiDataReady = false;
  setAIInputLocked(true);

  // Show loading indicator in chat
  const loadingMsg = appendMsg('Loading your financial data...', 'bot loading');

  try{
    const row = await loadUserData();
    if(row && row.data && Object.keys(row.data).length > 0){
      state = { ...JSON.parse(JSON.stringify(EMPTY_STATE)), ...row.data };
      renderAll();
    }
    aiDataReady = true;
  } catch(e){
    // Fall back to whatever is in state - don't block the user
    aiDataReady = true;
  } finally {
    loadingMsg.remove();
    try{ aiSuggest(); }catch(e){}
    try{ chatRestore(); }catch(e){}
    setAIInputLocked(false);
  }
}

function setAIInputLocked(locked){
  const input = document.getElementById('ai-input');
  const btn   = document.querySelector('.ai-send');
  const chips = document.querySelectorAll('.suggestion');
  if(input) { input.disabled = locked; input.placeholder = locked ? 'Loading your data...' : 'Ask about your finances...'; }
  if(btn)   btn.disabled = locked;
  chips.forEach(c => c.style.pointerEvents = locked ? 'none' : 'auto');
  chips.forEach(c => c.style.opacity = locked ? '0.4' : '1');
}

// First questions that fit what this person has actually entered
function aiSuggest(){
  const box=document.getElementById('ai-suggestions'); if(!box || (typeof chatHistory!=='undefined' && chatHistory.length)) return;
  const q=aiSuggestList();
  if(!q.length) return;
  box.innerHTML=q.slice(0,5).map(([label,ask])=>`<div class="suggestion" role="button" tabindex="0" onclick="quickAsk(this.dataset.q)" onkeydown="if(event.key==='Enter')quickAsk(this.dataset.q)" data-q="${escHtml(ask)}">${escHtml(label)}</div>`).join('');
  box.style.display='';
}
function aiSuggestList(){
  const q=[];
  try{
    const hasDebt=(state.debts||[]).some(d=>d.balance>0), hasSpend=(state.expenses||[]).length>0, hasGoals=(state.budgets||[]).some(b=>b.goal>0);
    const hasInc=(state.income||[]).length>0, hasHome=state.homeFund&&state.homeFund.price>0, hasPort=(state.portfolio||[]).length>0;
    if(!hasDebt && !hasSpend && !hasInc && !hasPort) q.push(['Where should I start?','I have not entered much yet. What is the one thing I should set up first, and why?']);
    if(hasDebt) q.push(['What would $100 extra do?','What would paying an extra $100 a month do to my debt-free date, and where could I find that $100?']);
    if(hasDebt) q.push(['Which debt first?','Which debt should I attack first, and why?']);
    if(hasSpend && hasGoals) q.push(['Where am I overspending?','How is my budget looking this month, and where am I overspending?']);
    if(hasSpend && !hasGoals) q.push(['Set my spending goals','Based on what I have logged, suggest spending goals for my main categories.']);
    if(hasInc && !hasDebt) q.push(['How much should I save?','Based on my income and spending, how much should I be saving each month?']);
    if(hasHome) q.push(['Reach my down payment faster','How can I reach my minimum down payment sooner?']);
    if(hasPort || hasInc) q.push(['TFSA, RRSP or FHSA?','Should I focus on a TFSA, RRSP or FHSA right now, given my situation?']);
    q.push(['My top 3 moves','What are the top 3 things I should do this month to improve my finances?']);
  }catch(e){}
  return q;
}
// Two follow-up questions after a reply: the coach's own, or ones it has not been asked yet
function aiFollowList(given){
  const asked=new Set((chatHistory||[]).filter(m=>m.role==='user').map(m=>String(m.content).trim().toLowerCase()));
  const out=[];
  (Array.isArray(given)?given:[]).forEach(t=>{ t=String(t||'').replace(/\s+/g,' ').trim().slice(0,90); if(t && !asked.has(t.toLowerCase()) && out.length<2) out.push([t,t]); });
  if(!out.length){ try{ aiSuggestList().forEach(([l,a])=>{ if(out.length<2 && !asked.has(a.trim().toLowerCase()) && !asked.has(l.trim().toLowerCase())) out.push([l,a]); }); }catch(e){} }
  return out;
}
function aiKeydown(e){ if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendAI();} }
function quickAsk(q,src){
  if(!aiDataReady) return;
  window._aiSrc = typeof src==='string' ? src : 'chip';
  const sug=document.getElementById('ai-suggestions');
  if(sug) sug.style.display='none';
  document.getElementById('ai-input').value=q;
  sendAI();
}

function buildContext(){
  const totalIncome = state.income.reduce((s,x)=>s+x.actual, 0);
  const totalExp    = state.expenses.reduce((s,x)=>s+x.actual, 0);
  const netSavings  = totalIncome - totalExp;
  const savingsRate = totalIncome > 0 ? (netSavings/totalIncome*100).toFixed(1) : 0;
  const totalDebt   = state.debts.reduce((s,d)=>s+d.balance, 0);
  const portValue   = state.portfolio.reduce((s,h)=>s+(h.price*h.shares), 0);
  const portCost    = state.portfolio.reduce((s,h)=>s+(h.cost*h.shares), 0);
  const tradeTotal  = state.trades.reduce((s,t)=>s+t.profit, 0);
  const wins        = state.trades.filter(t=>t.wl==='W').length;

  // Debt ordered by the user's CHOSEN strategy (snowball = smallest balance first, avalanche = highest rate first)
  const strat = state.debtStrategy || 'snowball';
  const debtsSorted = [...state.debts].sort((a,b)=>
    strat==='avalanche'
      ? (b.rate-a.rate) || (a.balance-b.balance)
      : (a.balance-b.balance) || (b.rate-a.rate)
  );
  const stratLabel = strat==='avalanche' ? 'avalanche method (highest interest rate first)' : 'snowball method (smallest balance first)';
  const debtsStr = debtsSorted.length
    ? debtsSorted.map((d,i)=>
        `  ${i+1}. ${d.name}: $${d.balance.toFixed(2)} balance @ ${d.rate}% APR, $${d.min}/mo minimum`
      ).join('\n')
    : '  None';

  // Expenses with over-budget flagged using category goals
  const expStr = state.expenses.length
    ? state.expenses.map(e=>{
        const budget=(state.budgets||[]).find(b=>b.cat===e.cat);
        return `  ${e.cat}, ${e.name}: $${e.actual.toFixed(2)}`;
      }).join('\n')
    : '  None entered yet';

  // Budget goals vs actual spend per category
  const budgetStr = (state.budgets||[]).filter(b=>b.goal>0).map(b=>{
    const spent=state.expenses.filter(e=>e.cat===b.cat).reduce((s,x)=>s+x.actual,0);
    const over=spent>b.goal;
    let pace='';
    try{ const S=bgMonthStats(), j=S.jars.find(x=>x.cat===b.cat); if(j){ const st=bgJarState(j,S); pace = st.fixed ? (st.k==='paid'?' | bill paid':'') : ` | ${st.pill.toLowerCase()} for this point in the month | about $${Math.max(0,j.left/st.dl).toFixed(2)} a day left for ${st.dl} days`; } }catch(e){}
    return `  ${b.cat}: $${spent.toFixed(2)} spent of $${b.goal.toFixed(2)} goal${over?'  OVER BUDGET':''}${pace}`;
  }).join('\n') || '  No budget goals set yet';
  // Monthly bills and the everyday spending pace the Budget page shows
  let billsStr='';
  try{
    const bills=state.bills||[];
    if(bills.length) billsStr='\nMONTHLY BILLS (marked repeating by the user; only paid ones count as spent):\n'+bills.map(b=>`  ${b.name} (${b.cat}): $${(+b.amt).toFixed(2)}, ${bmBillPaid(b)?'paid this month':'not paid yet this month'}`).join('\n');
    const pace=document.getElementById('bm-pace')?.innerText?.trim();
    if(pace) billsStr+='\nBUDGET PACE (from the Budget page): '+pace.replace(/\s*\n\s*/g,'. ');
  }catch(e){}

  // Holdings with individual return
  const holdingsStr = state.portfolio.length
    ? state.portfolio.map(h=>{
        const mv=h.price*h.shares, bv=h.cost*h.shares, ret=bv>0?((mv-bv)/bv*100):0;
        return `  ${h.ticker} (${h.type}): ${h.shares} units | cost $${h.cost} | price $${h.price} | value $${mv.toFixed(2)} | return ${ret>=0?'+':''}${ret.toFixed(1)}%`;
      }).join('\n')
    : '  No holdings';

  // The app's own payoff math, so the coach quotes real dates and never guesses at amortization
  let planStr='  No debts with a balance.';
  try{
    if(state.debts.some(d=>d.balance>0)){
      const P0=pitSim(0);
      if(P0 && P0.canFinish!==false){
        const line=(x)=>{ const P=pitSim(x); return `  Paying $${x} extra a month: debt-free ${obMonthOut(P.months)} (${P.months} months), total interest $${Math.round(P.interest)}${x?`, ${P0.months-P.months} months sooner and $${Math.round(Math.max(0,P0.interest-P.interest))} less interest`:''}`; };
        planStr=[0,50,100,200].map(line).join('\n');
      } else planStr='  At the current payments the debt never finishes: at least one payment does not cover its monthly interest. Raising that payment is the first fix.';
    }
  }catch(e){ planStr='  Not available.'; }
  let homeStr='  No home goal set.';
  try{ const hf=state.homeFund; if(hf && hf.price>0){ const need=minDownPayment(hf.price), gap=Math.max(0,need-(hf.saved||0));
    homeStr=`  Target price $${Math.round(hf.price)} | saved $${Math.round(hf.saved||0)} | saving $${Math.round(hf.monthly||0)} a month\n  Minimum down payment (Canadian rules): $${Math.round(need)} | still needed: $${Math.round(gap)}${hf.monthly>0&&gap>0?` | about ${Math.ceil(gap/hf.monthly)} months at this pace`:''}`; } }catch(e){}
  let habitStr=''; try{ habitStr=`Logging streak: ${typeof currentStreak==='function'?currentStreak():0} days. First goal picked at sign-up: ${(state.onb&&state.onb.quest)||'none'}.`; }catch(e){}
  const entered = totalIncome>0 || state.expenses.length || state.debts.length || state.portfolio.length;

  return `=== FINANCIAL SNAPSHOT FOR ${currentUser?.name?.toUpperCase() || 'USER'} ===
TODAY: ${new Date().toLocaleDateString('en-CA',{year:'numeric',month:'long',day:'numeric'})}
${entered?'':'NOTE: This person has entered almost nothing yet. Help them start with one small step instead of analysing empty numbers.\n'}${habitStr}

DEBT-FREE PLAN (calculated by the app with the user's chosen method; quote these exact dates and amounts):
${planStr}

FIRST HOME GOAL:
${homeStr}

SAFETY NET (cash and emergency fund, entered by the user; the target follows the Financial Consumer Agency of Canada guide of 3 to 6 months of regular expenses):
${(()=>{ try{ const S=snS(), E=snEf(); if(!S.cash.length && !S.goals.length && !E.base) return '  Not set up yet. The Safety net card is on the Budget page.';
  return [`  Cash in accounts: $${snCashTotal().toFixed(0)}`, E.base?`  Emergency fund: $${E.have.toFixed(0)} of a $${E.target} target (${E.months} months of $${E.base.toFixed(0)}), covers ${E.cov.toFixed(1)} months${E.monthly?`, adding $${E.monthly} a month`:''}`:'  Emergency fund target: not set',
    ...S.goals.map(g=>`  Goal ${String(g.name).slice(0,40)}: $${(+g.saved).toFixed(0)} of $${(+g.target).toFixed(0)}${g.by?` by ${g.by}`:''}`)].join('\n'); }catch(e){ return '  Not available'; } })()}

BUDGET CATEGORIES (use these exact names when recording spending): ${(state.budgets||[]).map(b=>b.cat).join(' | ')||'none'}

MONTHLY INCOME: $${totalIncome.toFixed(2)}
${state.income.map(x=>`  ${x.name}: $${x.actual.toFixed(2)}`).join('\n') || '  None entered'}

MONTHLY BUDGET GOALS VS ACTUAL SPENDING:
${budgetStr}${billsStr}

INDIVIDUAL EXPENSE TRANSACTIONS:
${expStr}
Total spent: $${totalExp.toFixed(2)}

NET MONTHLY SAVINGS: ${totalIncome>0?`$${netSavings.toFixed(2)} (${savingsRate}% savings rate)`:'cannot be worked out yet, no income entered'}
${totalIncome<=0 ? '  Do not comment on the savings rate until income is entered.' : parseFloat(savingsRate) < 10 ? '   Savings rate below 10%, attention needed' : parseFloat(savingsRate) >= 20 ? '  ✓ Healthy savings rate' : '  Moderate savings rate'}

DEBTS (the user has chosen the ${stratLabel}, so this is their payoff priority order):
${debtsStr}
Total debt: $${totalDebt.toFixed(2)}
${debtsSorted.length > 0 ? `  Focus debt (attack first): ${debtsSorted[0].name}, put every extra dollar here while paying minimums on the rest` : ''}

INVESTMENT PORTFOLIO:
${holdingsStr}
Total value: $${portValue.toFixed(2)} | Book cost: $${portCost.toFixed(2)} | Overall return: ${portCost>0?((portValue-portCost)/portCost*100).toFixed(1):0}%

ASSET ALLOCATION TARGETS:
${state.allocations.map(a=>`  ${a.name}: ${a.target}%`).join('\n')}

TRADE LOG (${state.trades.length} trades):
All-time P&L: ${tradeTotal>=0?'+':''}$${tradeTotal.toFixed(2)} | Win rate: ${state.trades.length>0?((wins/state.trades.length)*100).toFixed(0):0}%

${(() => {
  const r = state.rental;
  if(!r) return 'RENTAL ANALYSIS: None entered yet';
  try{
    if(r.mode==='rent') return `RENT VS BUY ANALYSIS (Rent Mode):
  City: ${r.city||''}
  Rent being considered: ${fmt(r.rent||0)}/mo
  Rent as % of income: ${r.rentPct!=null?r.rentPct.toFixed(1)+'%':'unknown'}
  Monthly saveable after rent + expenses: ${r.monthlySaveable!=null?fmt(r.monthlySaveable):'unknown'}
  ${r.dpGoal?`Down payment goal: ${fmt(r.dpGoal)}, ${r.monthsToDP?r.monthsToDP+' months to save it':'not calculable'}`:''}`;
    if(r.mode==='buy') return `RENT VS BUY ANALYSIS (Buy Mode):
  Property: ${r.type||''} in ${r.cityLabel||''}
  Purchase price: ${fmt(r.price||0)} | Down payment: ${fmt(r.down||0)}
  Monthly mortgage: ${fmt(Math.round(r.mortgage||0))} @ ${r.rate}%
  Total monthly costs: ${fmt(Math.round(r.totalCosts||0))}
  Income needed to qualify (CMHC GDS): ${fmt(Math.round(r.incomeNeeded||0))}/mo
  Time to save down payment at current savings rate: ${r.yearsToDP?r.yearsToDP+' years':'unknown'}`;
    return 'RENTAL ANALYSIS: None entered yet';
  }catch(e){ return 'RENTAL ANALYSIS: None entered yet'; }
})()}`;
}

// Scripted demo responses - no API cost. Tuned to feel like the real advisor.
// Sample-account coach: every answer is worked out from the numbers on screen, so it never contradicts them.
// It follows the same rules as the real coach: plain words, one next step, no investment picks, no limits quoted from memory.
function demoReply(msg){
  const t=String(msg||'').toLowerCase(), $=n=>'$'+Math.round(Math.abs(n)).toLocaleString('en-CA');
  const sum=(a,f)=>(a||[]).reduce((s,x)=>s+(+f(x)||0),0);
  const inc=sum(state.income,x=>x.actual), spent=sum(state.expenses,x=>x.actual), net=inc-spent, rate=inc>0?Math.round(net/inc*100):0;
  const goals=(state.budgets||[]).filter(b=>b.goal>0).map(b=>({cat:b.cat, goal:b.goal, spent:sum((state.expenses||[]).filter(e=>e.cat===b.cat),x=>x.actual)}));
  const debts=(state.debts||[]).filter(d=>d.balance>0), owed=sum(debts,d=>d.balance);
  const strat=state.debtStrategy==='avalanche'?'avalanche':'snowball';
  const first=debts.length?[...debts].sort((a,b)=>strat==='avalanche'?(b.rate-a.rate)||(a.balance-b.balance):(a.balance-b.balance)||(b.rate-a.rate))[0]:null;
  const tail='\n\n*This is the sample account. Make a free account and I will read your own numbers.*';
  const debtPlan=(x)=>{ const P0=pitSim(0), P=pitSim(x); return {P0,P,sooner:Math.max(0,P0.months-P.months), saved:Math.max(0,P0.interest-P.interest)}; };
  const amt=(()=>{ const m=t.match(/\$\s?(\d[\d,]*)/); const v=m?parseInt(m[1].replace(/,/g,''),10):0; return v>0&&v<100000?v:100; })();
  const has=(...w)=>w.some(k=>t.includes(k));
  const homeQ=has('down payment','home','house','condo','mortgage','afford'), saveQ=has('how much should i','should i be saving','savings rate');

  if(!homeQ && debts.length && (has('extra','sooner','faster','debt-free','debt free','pay off','payoff','what if') || /\$\s?\d/.test(t))){
    const D=debtPlan(amt);
    if(D.P0.canFinish===false) return `At the current payments one debt never finishes, because its payment does not cover the interest. Raising that payment is step one.\n\n**Next step:** on the Debt page, raise the minimum on that debt and watch the date appear.${tail}`;
    return `[[action:debt_extra:${amt}]]Right now you are debt-free by **${obMonthOut(D.P0.months)}**.\n\nAdd **${$(amt)} a month** and that becomes **${obMonthOut(D.P.months)}**: ${D.sooner} month${D.sooner===1?'':'s'} sooner, with about **${$(D.saved)} less interest**.\n\n${first?`With the ${strat} method that extra goes to **${first.name}** first. When it is gone, its payment rolls onto the next debt.`:''}${goals.length?`\n\nWhere to find it: your jars still have ${$(sum(goals,g=>Math.max(0,g.goal-g.spent)))} unspent this month. Moving part of that is the easiest start.`:''}\n\n**Next step:** on the Debt page, tap **+$${amt}** under the storm to see it.${tail}`;
  }
  if(!homeQ && !saveQ && debts.length && has('which debt','attack','order','avalanche','snowball','debt','loan','credit')){
    const D=debtPlan(0);
    return `You owe **${$(owed)}** across ${debts.length} debt${debts.length===1?'':'s'}, and at today's payments you are debt-free by **${obMonthOut(D.P0.months)}**.\n\nWith the **${strat}** method, attack **${first.name}** first (${$(first.balance)} at ${first.rate}%). ${strat==='snowball'?'It is the smallest, so it disappears fastest and frees up its payment.':'It has the highest rate, so every extra dollar there saves the most interest.'} Keep paying the minimums on the rest.\n\n${debts.some(d=>d.rate>=10)?'Anything above 10% interest is costly, so clearing it usually beats investing.\n\n':''}**Next step:** log your next payment on the Debt page and watch the storm calm.${tail}`;
  }
  if(!homeQ && !saveQ && has('budget','overspend','spending','spend','jar','categor','goal')){
    if(!goals.length) return `There are no spending goals yet, so there is nothing to measure against.\n\n**Next step:** on the Budget page, type your take-home pay and tap **Fill my jars**.${tail}`;
    const over=goals.filter(g=>g.spent>g.goal).sort((a,b)=>(b.spent-b.goal)-(a.spent-a.goal));
    const close=goals.filter(g=>g.spent<g.goal && g.goal-g.spent<=g.goal*0.1 && g.goal>0);
    let txt=`This month: **${$(inc)} in, ${$(spent)} out**, so you kept **${$(net)}** (${rate}% of income).\n\n`;
    if(over.length) txt+=over.slice(0,2).map(g=>`- **${g.cat}** is ${$(g.spent-g.goal)} over its ${$(g.goal)} goal. Over a year that pace is about ${$((g.spent-g.goal)*12)}.`).join('\n')+'\n\n';
    else txt+=`No jar is over its goal. That is the hard part, and you are doing it.\n\n`;
    if(close.length) txt+=`Watch ${close.slice(0,2).map(g=>`**${g.cat}** (${$(g.goal-g.spent)} left)`).join(' and ')}.\n\n`;
    return txt+`**Next step:** log today's spending on the Budget page so the jars stay true.${tail}`;
  }
  if(has('save','saving','how much')){
    if(!(inc>0)) return `Add your income first, then I can show your savings rate.\n\n**Next step:** on the Budget page, type your take-home pay.${tail}`;
    return `You are keeping **${$(net)} a month, ${rate}% of your income**. ${rate>=20?'That is strong. Most guides aim for 20%, and you are there.':rate>=10?'That is solid. Getting to 20% is the next milestone.':'Under 10% leaves little room for surprises, so small cuts in the biggest jars help most.'}\n\n${debts.some(d=>d.rate>=10)?`Before investing more, the ${debts.find(d=>d.rate>=10).name} at ${debts.find(d=>d.rate>=10).rate}% is costing more than most investments earn.\n\n`:''}**Next step:** pick one jar and set its goal a little lower this month.${tail}`;
  }
  if(homeQ || has('rent')){
    const hf=state.homeFund;
    if(!(hf&&hf.price>0)) return `No home goal is set yet.\n\n**Next step:** on the Housing page, type a price and see the minimum down payment.${tail}`;
    const need=minDownPayment(hf.price), gap=Math.max(0,need-(hf.saved||0)), m=hf.monthly>0?Math.ceil(gap/hf.monthly):0;
    return `For a **${$(hf.price)}** home the minimum down payment is **${$(need)}** under Canadian rules. You have ${$(hf.saved||0)}, so **${$(gap)}** to go${m?`, about ${m} months at ${$(hf.monthly)} a month`:''}.\n\nAn FHSA lets that saving grow tax-free and counts toward a first home. Check your room in CRA My Account.\n\n**Next step:** open the Housing page and drive the road to see the next stop.${tail}`;
  }
  if(has('tfsa','rrsp','fhsa','resp','registered','contribution')){
    return `In general terms:\n\n- **TFSA:** growth and withdrawals are tax-free. Flexible for any goal. The limit is **$7,000 for 2026** and **$7,500 for 2027**.\n- **FHSA:** for a first home. Contributions are deductible and a qualifying withdrawal is tax-free. **$8,000 a year**, $40,000 for life.\n- **RRSP:** deductible now, taxed later. Usually worth more in a higher tax bracket. The limit is **$35,390 for 2027**, and the deadline for 2026 is March 1, 2027.\n\nThose figures are from the CRA, checked November 2026. Your own room depends on your history, so check **CRA My Account**. This is education, not tax advice.\n\n**Next step:** add each account you have on the Investing page.${tail}`;
  }
  if(has('invest','portfolio','stock','etf','holding','return','grove','buy','sell','xeqt','vfv','crypto','bitcoin','shares')){
    const val=sum(state.portfolio,h=>h.price*h.shares), cost=sum(state.portfolio,h=>h.cost*h.shares), r=cost>0?(val-cost)/cost*100:0;
    if(!val) return `Nothing is invested yet.\n\n**Next step:** on the Investing page, add what you own and watch your grove grow.${tail}`;
    return `Your holdings are worth **${$(val)}**, ${r>=0?'up':'down'} **${Math.abs(r).toFixed(1)}%** on what you paid (${$(cost)}).\n\nI can explain how your mix is spread, but I never tell anyone to buy or sell a specific investment. For investment decisions, please consult a registered financial advisor.\n\n**Next step:** open the Investing page to see each account's tree.${tail}`;
  }
  // general: the top moves, worked out from what is on screen
  const moves=[];
  if(debts.length){ const D=debtPlan(100); moves.push(`Put **$100 extra** on **${first.name}**: debt-free ${D.sooner} month${D.sooner===1?'':'s'} sooner and about ${$(D.saved)} less interest.`); }
  const over=goals.filter(g=>g.spent>g.goal); if(over.length) moves.push(`Pull **${over[0].cat}** back under its goal. It is ${$(over[0].spent-over[0].goal)} over.`);
  if(inc>0 && rate<20) moves.push(`Raise your savings rate from ${rate}% toward 20%.`);
  if(state.homeFund&&state.homeFund.price>0) moves.push(`Keep feeding the home fund: ${$(Math.max(0,minDownPayment(state.homeFund.price)-(state.homeFund.saved||0)))} to the minimum down payment.`);
  if(!moves.length) moves.push('Log what you spend for one week. Everything else gets easier once the numbers are real.');
  return `Your top moves this month:\n\n${moves.slice(0,3).map((m,i)=>`${i+1}. ${m}`).join('\n')}\n\n**Next step:** start with the first one today.${tail}`;
}

let chatHistory = [];

async function sendAI(){
  if(!aiDataReady) return;
  const input = document.getElementById('ai-input');
  const msg = input.value.trim();
  if(!msg) return;
  const sug=document.getElementById('ai-suggestions');
  if(sug) sug.style.display='none';
  input.value='';
  document.querySelectorAll('#ai-messages .ai-follow').forEach(e=>e.remove());
  appendMsg(msg,'user');
  const loading = appendMsg('Thinking...','bot loading');
  chatHistory.push({role:'user', content:msg});
  const _src = window._aiSrc || 'typed'; window._aiSrc = null;
  const _t0 = Date.now(), _demo = !!(currentUser && currentUser.isDemo);
  try{ QA.log('ai_ask',{src:_src, demo:_demo, turn:chatHistory.length}); }catch(e){}

  const isDemo = currentUser && currentUser.isDemo;
  console.log(isDemo ? '[Qualisight] DEMO MODE, scripted response' : '[Qualisight] LIVE API, calling Supabase edge function');

  // Demo mode - scripted responses, no API cost
  if(isDemo){
    await new Promise(r=>setTimeout(r, 600+Math.random()*400));
    let reply; try{ reply=demoReply(msg); }catch(e){ reply='I could not work that out from the sample numbers. Try asking about the budget, the debts or the home goal.'; }
    loading.remove();
    aiShowReply(reply, {demo:true, ms:Date.now()-_t0});
    return;
  }

  // Instructions now live on the server. The browser sends only the user's data,
  // signed with their own login token, so nobody can use the endpoint without an account.
  try{
    const { data:{ session } } = await sb.auth.getSession();
    if(!session){
      loading.remove();
      chatHistory.pop();
      appendMsg('Your session expired. Please sign in again to use the coach.','bot');
      return;
    }
    const res = await fetch(`${SUPABASE_URL}/functions/v1/ai-advisor`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session.access_token}`,
        'apikey': SUPABASE_ANON,
      },
      body: JSON.stringify({
        name: currentUser?.name || '',
        strategy: state.debtStrategy || 'snowball',
        context: buildContext()+hgRenewSummary()+cmContext(),
        messages: chatHistory.slice(-12),
        tone: aiTone(),
        cv: 3
      })
    });
    const data = await res.json().catch(()=>({}));
    loading.remove();
    if(!res.ok){ try{ QA.log('ai_reply',{ok:false, status:res.status, ms:Date.now()-_t0}); }catch(e){} }
    if(res.status === 402){
      chatHistory.pop();
      appendMsg('Your free trial has ended. Subscribe to keep using the AI coach.','bot');
      showPaywall();
      return;
    }
    if(!res.ok){
      chatHistory.pop();
      appendMsg(data.error || 'Something went wrong. Please try again.','bot');
      return;
    }
    const reply = data.content?.[0]?.text || 'Sorry, I had trouble generating a response.';
    aiShowReply(reply, {demo:false, ms:Date.now()-_t0, left:data.remaining, follow:data.followups, remember:data.remember, sources:data.sources, searched:data.searched});
  }catch(e){
    loading.remove();
    try{ QA.log('ai_reply',{ok:false, status:0, ms:Date.now()-_t0}); }catch(_){}
    appendMsg('Connection error. Please try again.','bot');
    chatHistory.pop();
  }
}

// ── Coach replies: an optional action button and a quick helpful / not helpful ──
// The coach may end with one tag like [[action:debt_extra:100]]. Only the actions below exist;
// anything else is dropped. With no tag, the button follows the page named in the next step.
const AI_PAGES={budget:['monthly','Open my budget'],debt:['debt','Open my debt plan'],housing:['rental','Open the road home'],investing:['investments','Open my investments'],dashboard:['dashboard','Open my dashboard']};
function aiActParse(k,v){
  k=String(k||'').toLowerCase(); const raw=String(v||'').trim(); v=raw.toLowerCase();
  if(k==='set_jar'){ const i=raw.lastIndexOf(':'); if(i<1) return null; const cat=raw.slice(0,i).trim().toLowerCase(), n=Math.round(parseFloat(raw.slice(i+1).replace(/[$,\s]/g,'')));
    const b=(state.budgets||[]).find(x=>String(x.cat).toLowerCase()===cat);
    return (b && n>0 && n<=100000 && n!==Math.round(b.goal||0)) ? {k, cat:b.cat, n, label:`Set my ${b.cat} jar to $${n.toLocaleString('en-CA')} a month`} : null; }
  if(k==='debt_extra'){ const n=parseInt(v,10); return (n>=10 && n<=5000 && (state.debts||[]).some(d=>d.balance>0)) ? {k, n, label:`See +$${n.toLocaleString('en-CA')} a month on my debt plan`} : null; }
  if(k==='page'){ const m=AI_PAGES[v]; return m ? {k, page:m[0], label:m[1]} : null; }
  if(k==='checkin') return {k, label:'Add a monthly check-in to my calendar'};
  return null;
}
function aiAction(text){
  let act=null;
  const clean=String(text||'').replace(/\[\[\s*action\s*:\s*([a-z_]+)\s*(?::\s*([^\]]{1,60}?))?\s*\]\]/gi,(m,k,v)=>{ if(!act) act=aiActParse(k,v); return ''; }).replace(/\n{3,}/g,'\n\n').trim();
  if(!act){
    const ns=(clean.match(/next step:?\*{0,2}([^\n]*)/i)||[])[1]||'';
    const t=ns.toLowerCase();
    const pg = /debt page/.test(t)?'debt' : /budget page/.test(t)?'budget' : /housing page/.test(t)?'housing' : /invest(ing|ments) page/.test(t)?'investing' : '';
    if(pg) act=aiActParse('page',pg);
  }
  return {text:clean, act};
}
function aiRunAct(act){
  if(!act) return;
  try{ QA.log('ai_action',{k:act.k, demo:!!currentUser?.isDemo}); }catch(e){}
  const narrow = window.innerWidth < 760, p=document.getElementById('ai-panel');
  if(act.k==='checkin'){ try{ calCheckin(); }catch(e){} return; }
  if(act.k==='set_jar'){ aiSetJar(act.cat, act.n); return; }
  if(narrow && p) p.classList.remove('open');
  if(act.k==='debt_extra'){
    showPage('debt');
    setTimeout(()=>{ try{ pitTry(act.n); const r=document.getElementById('pit-extra'); if(r) r.scrollIntoView({behavior:'smooth', block:'center'}); }catch(e){} }, 250);
    return;
  }
  if(act.k==='page') showPage(act.page);
}
// ── Talk to enter data: the coach can record spending, debt payments, income and new debts the person tells it about ──
// Tags: [[log:spend:CAT:AMT:NAME]] [[log:pay:DEBT:AMT]] [[log:income:AMT:NAME]] [[log:debt:NAME:BAL:RATE:MIN]]
function aiNum(v){ const n=Math.round(parseFloat(String(v||'').replace(/[$,\s]/g,''))*100)/100; return isFinite(n)?n:NaN; }
function aiLogParse(text){
  const out=[];
  const clean=String(text||'').replace(/\[\[\s*log\s*:\s*([a-z]+)\s*:([^\]]{1,160})\]\]/gi,(m,k,rest)=>{ if(out.length<5) out.push({k:String(k).toLowerCase(), p:String(rest).split(':').map(x=>x.trim())}); return ''; }).replace(/\n{3,}/g,'\n\n').trim();
  return {clean, logs:out};
}
function aiCat(c){ const L=state.budgets||[]; const t=String(c||'').toLowerCase(); return (L.find(b=>String(b.cat).toLowerCase()===t)||L.find(b=>/^other$/i.test(b.cat))||{}).cat||null; }
function aiDebt(n){ const t=String(n||'').toLowerCase(); const D=(state.debts||[]).filter(d=>d.balance>0);
  return D.find(d=>String(d.name).toLowerCase()===t) || (D.filter(d=>String(d.name).toLowerCase().includes(t)||t.includes(String(d.name).toLowerCase())).length===1 ? D.find(d=>String(d.name).toLowerCase().includes(t)||t.includes(String(d.name).toLowerCase())) : null); }
function aiLogApply(logs){
  const done=[], undo=[], skipped=[];
  logs.forEach(L=>{ try{
    if(L.k==='spend'){ const cat=aiCat(L.p[0]), amt=aiNum(L.p[1]), name=String(L.p.slice(2).join(':')||'').slice(0,40)||cat;
      if(!cat || !(amt>0 && amt<100000) || /debt payment/i.test(cat)){ skipped.push(L); return; }
      const e={cat, name, actual:amt, d:bmToday(), ai:true}; state.expenses.push(e); try{ qlRemember(name,cat,amt); }catch(_){}
      done.push(`${fmt(amt)} for ${escHtml(name)} (${escHtml(cat)})`); undo.push(()=>{ const i=state.expenses.indexOf(e); if(i>=0) state.expenses.splice(i,1); }); }
    else if(L.k==='pay'){ const d=aiDebt(L.p[0]), amt=aiNum(L.p[1]);
      if(!d || !(amt>0)){ skipped.push(L); return; }
      const paid=dtPay(d, amt, 'Logged by coach'); if(!paid){ skipped.push(L); return; }
      const pay=paid.pay, B=paid.before, tx=paid.tx;
      const pc=(state.budgets||[]).find(b=>/debt payment/i.test(b.cat)); let e=null;
      if(pc){ e={cat:pc.cat, name:`${d.name} payment`, actual:pay, d:bmToday(), ai:true, debtPay:{name:d.name, amt:pay}}; state.expenses.push(e); }
      done.push(`${fmt(pay)} paid on ${escHtml(d.name)}${d.balance===0?' (paid off!)':`, ${fmt(d.balance)} left`}`);
      undo.push(()=>{ dtRemoveTx(d, tx); if(B.freed!==undefined && !(dtBal(d)>0)) d.freed=B.freed; if(e){ const i=state.expenses.indexOf(e); if(i>=0) state.expenses.splice(i,1); } }); }
    else if(L.k==='income'){ const amt=aiNum(L.p[0]), name=String(L.p.slice(1).join(':')||'').slice(0,40)||'Income';
      if(!(amt>0 && amt<1000000)){ skipped.push(L); return; }
      const x={name, actual:amt, ai:true}; state.income.push(x);
      done.push(`${fmt(amt)} income: ${escHtml(name)}`); undo.push(()=>{ const i=state.income.indexOf(x); if(i>=0) state.income.splice(i,1); }); }
    else if(L.k==='debt'){ const name=String(L.p[0]||'').slice(0,40), bal=aiNum(L.p[1]), rate=aiNum(L.p[2]), min=aiNum(L.p[3]);
      if(!name || !(bal>0 && bal<10000000) || (state.debts||[]).some(d=>String(d.name).toLowerCase()===name.toLowerCase())){ skipped.push(L); return; }
      const typeOf=n=>/card|visa|master|amex/i.test(n)?'credit_card':/line/i.test(n)?'loc':/student|osap/i.test(n)?'student_loan':/car|auto|truck/i.test(n)?'car_loan':'other';
      dtFreshStart(); const d={name, type:typeOf(name), balance:bal, origBalance:bal, min:min>0?min:0, rate:Math.min(60,Math.max(0,rate>0?rate:0)), ai:true}; state.debts.push(d);
      done.push(`New debt: ${escHtml(name)}, ${fmt(bal)}${d.rate?` at ${d.rate}%`:''}`); undo.push(()=>{ const i=state.debts.indexOf(d); if(i>=0) state.debts.splice(i,1); }); }
    else skipped.push(L);
  }catch(e){ skipped.push(L); } });
  if(done.length){ try{ save(); renderAll(); }catch(e){} }
  return {done, undo, skipped};
}
function aiShowReply(reply, info){
  const _lg=aiLogParse(reply); reply=_lg.clean;
  const _ap=(!info.demo && _lg.logs.length) ? aiLogApply(_lg.logs) : {done:[],undo:[],skipped:[]};
  const {text, act}=aiAction(reply);
  const m=appendMsg(text,'bot');
  if(info.demo){ const tg=document.createElement('div'); tg.className='ai-demo-tag'; tg.textContent='Sample answer from the demo'; m.prepend(tg); }
  chatHistory.push({role:'assistant', content:text});
  try{ QA.log('ai_reply',{ok:true, demo:!!info.demo, ms:info.ms, act:act?act.k:''}); }catch(e){}
  if(_ap.done.length){ const r=document.createElement('div'); r.className='ai-logged';
    r.innerHTML=`<b>Added to your account</b><ul>${_ap.done.map(x=>`<li>${x}</li>`).join('')}</ul><button type="button">Undo</button>`;
    r.querySelector('button').onclick=()=>{ _ap.undo.slice().reverse().forEach(f=>{ try{ f(); }catch(_){} }); try{ save(); renderAll(); }catch(_){} r.innerHTML='<span>Undone. Nothing was added.</span>'; try{ QA.log('ai_log_undo',{n:_ap.done.length}); }catch(_){} };
    m.appendChild(r); try{ QA.log('ai_log',{n:_ap.done.length, skip:_ap.skipped.length}); }catch(_){} }
  else if(_ap.skipped.length){ const r=document.createElement('div'); r.className='ai-logged'; r.innerHTML='<span>I could not match that to your categories or debts, so nothing was added. You can add it on the Budget or Debt page.</span>'; m.appendChild(r); }
  if(Array.isArray(info.sources) && info.sources.length){ const s=document.createElement('div'); s.className='ai-src';
    s.innerHTML='Sources: '+info.sources.slice(0,3).map(x=>{ let h=''; try{ h=new URL(x.url).hostname.replace(/^www\./,''); }catch(_){ return ''; } return `<a href="${escHtml(x.url)}" target="_blank" rel="noopener">${escHtml(h)}</a>`; }).filter(Boolean).join(', ');
    m.appendChild(s); }
  if(act){ const b=document.createElement('button'); b.type='button'; b.className='ai-act'; b.textContent=act.label; b.onclick=()=>aiRunAct(act); m.appendChild(b); }
  try{ (Array.isArray(info.remember)?info.remember:[]).slice(0,1).forEach(f=>{ const t=cmAdd(f); if(!t) return;
    const r=document.createElement('div'); r.className='ai-mem';
    r.innerHTML=`<span>Saved to your coach's notes: ${escHtml(t)}</span> <button type="button">Undo</button> <button type="button">See all</button>`;
    const bs=r.querySelectorAll('button'); bs[0].onclick=()=>{ cmForget(t); r.innerHTML='<span>Not saved.</span>'; }; bs[1].onclick=()=>cmShow();
    m.appendChild(r); }); }catch(e){}
  try{ chatKeep(); }catch(e){}
  const fl=aiFollowList(info.follow);
  if(fl.length){ const f=document.createElement('div'); f.className='ai-follow'; f.setAttribute('aria-label','Ask next');
    fl.forEach(([l,a])=>{ const b=document.createElement('button'); b.type='button'; b.textContent=l; b.onclick=()=>{ try{ QA.log('ai_follow',{own:Array.isArray(info.follow)&&info.follow.length>0}); }catch(_){} quickAsk(a,'follow'); }; f.appendChild(b); });
    m.appendChild(f); }
  const fb=document.createElement('div'); fb.className='ai-fb';
  fb.innerHTML='<span>Was this helpful?</span><button type="button" data-up="1">Yes</button><button type="button" data-up="0">No</button>';
  fb.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const up=b.dataset.up==='1';
    try{ QA.log('ai_feedback',{up, demo:!!info.demo, turn:chatHistory.length}); }catch(_){}
    fb.innerHTML=up?'<span>Thanks. Glad it helped.</span>':'<span>Thanks for telling me. Try asking it a different way, or ask for one specific number.</span>'; };
  m.appendChild(fb);
  if(typeof info.left==='number' && info.left>=0 && info.left<=5){ const l=document.createElement('div'); l.className='ai-left'; l.textContent=info.left===0?'That was your last question for today. More tomorrow.':`${info.left} question${info.left===1?'':'s'} left today.`; m.appendChild(l); }
  const el=document.getElementById('ai-messages'); if(el) el.scrollTop=el.scrollHeight;
}
// ── Coach memory: a few short facts the person told the coach, kept with their own data so the coach knows them next time ──
function cmList(){ if(!Array.isArray(state.coachMem)) state.coachMem=[]; return state.coachMem; }
function cmAdd(f){ const t=String(f||'').replace(/\[\[|\]\]/g,'').replace(/\s+/g,' ').trim().slice(0,140); if(t.length<4) return null;
  const L=cmList(); if(L.some(m=>String(m.t).toLowerCase()===t.toLowerCase())) return null;
  L.push({t, d:new Date().toISOString().slice(0,10)}); while(L.length>12) L.shift();
  try{ QA.log('cm_add',{}); }catch(e){} try{ save(); }catch(e){} return t; }
function cmForget(t){ const L=cmList(), i=L.findIndex(m=>m.t===t); if(i>=0){ L.splice(i,1); try{ QA.log('cm_forget',{}); }catch(e){} try{ save(); }catch(e){} } }
function cmContext(){ const L=cmList(); if(!L.length) return '';
  return '\n\nWHAT THEY TOLD THE COACH BEFORE (saved from earlier chats; they can see and delete these):\n'+L.map(m=>`  ${m.d}: ${String(m.t).replace(/[<>]/g,'')}`).join('\n'); }
// Coach tone: normal, hype (cheers) or roast (light teasing about spending). Same facts either way.
const AI_TONES=[['','normal','Back to normal. Straight, friendly answers.'],['hype','hype','Hype mode on. Your coach is now your biggest fan.'],['roast','roast','Roast mode on. Your spending gets teased, never you. Switch back any time.']];
function aiTone(){ const t=(state&&state.coachTone)||''; return t==='hype'||t==='roast'?t:''; }
function aiToneLabel(){ const b=document.getElementById('ai-tone'); if(!b) return; const t=AI_TONES.find(x=>x[0]===aiTone())||AI_TONES[0]; b.textContent='Tone: '+t[1]; b.setAttribute('aria-label','Coach tone: '+t[1]+'. Tap to change.'); }
function aiToneCycle(){ const i=AI_TONES.findIndex(x=>x[0]===aiTone()), n=AI_TONES[(i+1)%AI_TONES.length]; state.coachTone=n[0]; aiToneLabel();
  try{ QA.log('ai_tone',{t:n[0]||'normal'}); }catch(e){} try{ save(); }catch(e){} if(typeof showToast==='function') showToast(n[2]); }
function cmShow(){
  const L=cmList(), el=document.getElementById('ai-messages'); if(!el) return;
  document.getElementById('cm-box')?.remove();
  const m=document.createElement('div'); m.className='msg bot'; m.id='cm-box';
  m.innerHTML=L.length?`<p><b>What I remember about you</b></p><ul class="cm-list">${L.map((x,i)=>`<li><span>${escHtml(x.t)}</span> <button type="button" data-i="${i}">Forget</button></li>`).join('')}</ul><p class="cm-small">These stay with your account so I can give better answers next time. Tap Forget to remove one.</p>`
    :`<p>I have not saved anything about you yet. When you tell me something that matters for later, like a goal date or how often you are paid, I will keep a short note and show it to you.</p>`;
  m.onclick=e=>{ const b=e.target.closest('button[data-i]'); if(!b) return; const x=cmList()[+b.dataset.i]; if(x) cmForget(x.t); cmShow(); };
  el.appendChild(m); el.scrollTop=el.scrollHeight;
}
// ── Coach conversations carry over: the last few messages come back when the coach is opened again within two weeks ──
function chatKeep(){ if(!currentUser||currentUser.isDemo) return; state.coachChat={at:Date.now(), msgs:chatHistory.slice(-8).map(x=>({role:x.role, content:String(x.content).slice(0,2000)}))}; try{ save(); }catch(e){} }
function chatRestore(){
  if(!currentUser||currentUser.isDemo||chatHistory.length) return;
  const C=state.coachChat; if(!C||!Array.isArray(C.msgs)||!C.msgs.length||Date.now()-C.at>14*864e5) return;
  const el=document.getElementById('ai-messages'); if(!el) return;
  chatHistory=C.msgs.filter(x=>x&&(x.role==='user'||x.role==='assistant')&&typeof x.content==='string');
  const sug=document.getElementById('ai-suggestions'); if(sug) sug.style.display='none';
  const d=document.createElement('div'); d.className='ai-earlier';
  d.innerHTML=`<span>Earlier, ${escHtml(new Date(C.at).toLocaleDateString('en-CA',{month:'long',day:'numeric'}))}</span><button type="button">Start fresh</button>`;
  d.querySelector('button').onclick=()=>{ chatHistory=[]; state.coachChat=null; try{ save(); }catch(e){} el.querySelectorAll('.msg.restored,.ai-earlier').forEach(x=>x.remove()); if(sug) sug.style.display=''; try{ QA.log('chat_fresh',{}); }catch(e){} };
  el.appendChild(d);
  chatHistory.forEach(x=>{ const mm=appendMsg(x.content, x.role==='user'?'user':'bot'); mm.classList.add('restored'); });
  try{ QA.log('chat_restore',{n:chatHistory.length}); }catch(e){}
}
// The coach can offer to change a budget jar. Nothing changes until the person taps, and they can undo it.
function aiSetJar(cat, n){
  const b=(state.budgets||[]).find(x=>x.cat===cat); if(!b) return;
  const prev=b.goal||0; b.goal=n; try{ save(); renderAll(); }catch(e){}
  window._jarUndo=()=>{ b.goal=prev; try{ save(); renderAll(); }catch(e){} showToast(`${escHtml(cat)} jar is back to $${Math.round(prev).toLocaleString('en-CA')}.`); };
  try{ QA.log('ai_set_jar',{}); }catch(e){}
  showToast(`<strong>${escHtml(cat)} jar set to $${n.toLocaleString('en-CA')} a month.</strong> <button type="button" class="toast-btn" onclick="window._jarUndo&&window._jarUndo()">Undo</button>`);
}
// ── Coach's note: the coach comes to you. One short note a week on the dashboard, written from the person's own numbers. ──
let _cnBusy=false;
function cnHasData(){ return (state.expenses||[]).length>0 || (state.debts||[]).some(d=>(d.balance||0)>0) || (state.income||[]).length>0 || !!(state.homeFund&&state.homeFund.price>0); }
function cnRender(fresh){
  const el=document.getElementById('cn-card'); if(!el) return;
  if(window._lpSandbox || fresh===true || typeof currentUser==='undefined' || !currentUser || currentUser.isDemo || !cnHasData() || !coachAllowed()){ el.innerHTML=''; return; }
  const N=state.coachNote||null;
  if(!N || !N.at || Date.now()-N.at>7*864e5) cnFetch();
  if(!N || !N.text){ el.innerHTML=_cnBusy?'<div class="mc-card cn-card"><div class="mc-k">From your coach</div><p class="mc-p">Reading your numbers...</p></div>':''; return; }
  if(N.hidden){ el.innerHTML=''; return; }
  const {text,act}=aiAction(N.text);
  const when=new Date(N.at).toLocaleDateString('en-CA',{month:'long',day:'numeric'});
  el.innerHTML=`<div class="mc-card cn-card"><div class="mc-k">From your coach, ${escHtml(when)}</div><div class="cn-t">${parseMarkdownFull(text)}</div>
    <div class="mc-acts">${act?`<button type="button" class="mc-go" onclick="cnAct()">${escHtml(act.label)}</button>`:''}<button type="button" class="mc-x" onclick="cnAsk()">Ask about this</button><button type="button" class="mc-x" onclick="cnHide()">Hide</button></div></div>`;
}
async function cnFetch(){
  if(_cnBusy || typeof sb==='undefined' || !currentUser || currentUser.isDemo) return;
  const N=state.coachNote||{};
  if(N.tried && Date.now()-N.tried<6*36e5) return; // after a failed try, wait a few hours
  _cnBusy=true; state.coachNote=Object.assign({},N,{tried:Date.now()});
  try{
    const { data:{ session } } = await sb.auth.getSession(); if(!session) return;
    const res=await fetch(`${SUPABASE_URL}/functions/v1/ai-advisor`,{method:'POST',
      headers:{'Content-Type':'application/json','Authorization':`Bearer ${session.access_token}`,'apikey':SUPABASE_ANON},
      body:JSON.stringify({mode:'note', name:currentUser.name||'', strategy:state.debtStrategy||'snowball', context:buildContext()+hgRenewSummary()+cmContext(), tone:aiTone(), cv:2})});
    const d=await res.json().catch(()=>({}));
    const t=d&&d.content&&d.content[0]&&d.content[0].text;
    if(res.ok && t){ state.coachNote={text:t, at:Date.now()}; try{ QA.log('cn_new',{}); }catch(e){} }
    else { try{ QA.log('cn_fail',{status:res.status}); }catch(e){} }
    try{ save(); }catch(e){}
  }catch(e){ console.warn('coach note',e); }
  finally{ _cnBusy=false; try{ cnRender(); }catch(e){} }
}
function cnAct(){ const N=state.coachNote; if(!N||!N.text) return; const {act}=aiAction(N.text); try{ QA.log('cn_act',{k:act?act.k:''}); }catch(e){} aiRunAct(act); }
function cnHide(){ if(state.coachNote){ state.coachNote.hidden=true; try{ QA.log('cn_hide',{}); }catch(e){} save(); } cnRender(); }
async function cnAsk(){
  const N=state.coachNote; if(!N||!N.text) return;
  try{ QA.log('cn_ask',{}); }catch(e){}
  const p=document.getElementById('ai-panel');
  if(p && !p.classList.contains('open')) await toggleAI('note');
  const {text}=aiAction(N.text);
  if(!chatHistory.some(x=>x.role==='assistant'&&x.content===text)){
    chatHistory.push({role:'user',content:'What is my coach note this week?'},{role:'assistant',content:text});
    const sug=document.getElementById('ai-suggestions'); if(sug) sug.style.display='none';
    appendMsg(text,'bot');
  }
  const i=document.getElementById('ai-input'); if(i){ i.placeholder='Ask about this note...'; i.focus(); }
}
// ── Coach entry points: a question on each page that fits the numbers there ──
function coachAllowed(){ return !!(currentUser && (currentUser.isDemo || canUseCoach())); }
function renderCoachAsk(){
  const put=(id,qs)=>{ const el=document.getElementById(id); if(!el) return;
    if(!coachAllowed() || !qs.length){ el.hidden=true; el.innerHTML=''; return; }
    const src=id.slice(3);
    el.innerHTML='<span class="ca-label">Ask the coach</span>'+qs.map(([l,q])=>`<button type="button" data-q="${escHtml(q)}" onclick="askCoach(this.dataset.q,'${src}')">${escHtml(l)}</button>`).join('');
    el.hidden=false; };
  const debts=(state.debts||[]).filter(d=>d.balance>0);
  put('ca-debt', debts.length ? [['What would $100 extra do?','What would an extra $100 a month do to my debt-free date, and where could I find that $100?'],[debts.length>1?'Which debt first?':'How do I finish this sooner?', debts.length>1?'Which of my debts should I pay off first, and why?':'How can I pay this debt off sooner?']] : []);
  const exp=(state.expenses||[]).length, inc=(state.income||[]).some(x=>(+x.actual||0)>0);
  put('ca-monthly', exp ? [['Where am I overspending?','How is my budget looking this month, and where am I overspending?'],['Find me $100 a month','Looking at what I spend, where could I realistically find $100 a month?']]
    : inc ? [['Suggest my spending goals','Based on my income, suggest spending goals for my main categories.']] : []);
  const hf=state.homeFund;
  put('ca-rental', hf&&hf.price>0 ? [['Reach my down payment sooner','How can I reach my minimum down payment sooner?'],['How would an FHSA help?','In general terms, how would an FHSA help with my first home goal?']] : []);
}
async function askCoach(q,src){
  const p=document.getElementById('ai-panel'); if(!p) return;
  if(!p.classList.contains('open')){ await toggleAI(src); if(!p.classList.contains('open')) return; }
  for(let i=0;i<60 && !aiDataReady;i++) await new Promise(r=>setTimeout(r,100));
  quickAsk(q, src);
}

function parseMarkdown(text){
  return text
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')  // escape HTML first
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')                   // **bold**
    .replace(/\*(.+?)\*/g,'<em>$1</em>')                               // *italic*
    .replace(/^#{1,3}\s+(.+)$/gm,'<div style="font-family:var(--font-display);font-weight:700;font-size:0.9rem;margin:0.5rem 0 0.2rem">$1</div>') // headings
    .replace(/^[-•]\s+(.+)$/gm,'<div style="display:flex;gap:0.5rem;margin:0.2rem 0"><span style="color:var(--accent);flex-shrink:0">→</span><span>$1</span></div>') // bullets
    .replace(/^\d+\.\s+(.+)$/gm,'<div style="display:flex;gap:0.5rem;margin:0.2rem 0"><span style="color:var(--accent);flex-shrink:0;min-width:1rem">$2</span><span>$1</span></div>') // numbered, fix below
    .replace(/\n\n/g,'<br><br>')
    .replace(/\n/g,'<br>');
}

function parseMarkdownFull(text){
  // escape
  let s = text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  // numbered lists (do before single \n replacement)
  s = s.replace(/^(\d+)\.\s+(.+)$/gm,(_,n,t)=>`<div style="display:flex;gap:0.5rem;margin:0.2rem 0"><span style="color:var(--accent);flex-shrink:0;min-width:1.1rem;font-weight:600">${n}.</span><span>${t}</span></div>`);
  // bullets
  s = s.replace(/^[-•*]\s+(.+)$/gm,(_,t)=>`<div style="display:flex;gap:0.5rem;margin:0.2rem 0"><span style="color:var(--accent);flex-shrink:0">›</span><span>${t}</span></div>`);
  // bold
  s = s.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
  // italic
  s = s.replace(/\*(.+?)\*/g,'<em>$1</em>');
  // headings
  s = s.replace(/^#{1,3}\s+(.+)$/gm,'<div style="font-family:var(--font-display);font-weight:700;font-size:0.88rem;color:var(--accent);margin:0.6rem 0 0.15rem">$1</div>');
  // links to Qualisight's own guide pages only
  s = s.replace(/\bqualisight\.ca\/([a-z0-9][a-z0-9-]{1,60})\/?/g,(m,slug)=>`<a href="/${slug}/" target="_blank" rel="noopener" class="ai-guide">qualisight.ca/${slug}/</a>`);
  // paragraphs
  s = s.replace(/\n\n/g,'<br><br>').replace(/\n/g,'<br>');
  return s;
}

function appendMsg(text,cls){
  const el=document.getElementById('ai-messages');
  const m=document.createElement('div');
  m.className='msg '+cls;
  if(cls.includes('bot') && !cls.includes('loading')){
    m.innerHTML = parseMarkdownFull(text);
  } else {
    m.textContent=text;
  }
  el.appendChild(m);
  el.scrollTop=el.scrollHeight;
  return m;
}

// ══════════════════════════════════════════
// RENTAL VALUATOR
// ══════════════════════════════════════════

// ══════════════════════════════════════════
// RENT VS BUY
// ══════════════════════════════════════════

// CMHC / Rentals.ca 2026 benchmarks
const RENT_BENCHMARKS = {
  toronto:     {1:2400, 2:3100, 3:3900, 4:4800, label:'Toronto'},
  mississauga: {1:2100, 2:2700, 3:3300, 4:4000, label:'Mississauga'},
  brampton:    {1:1900, 2:2400, 3:3000, 4:3600, label:'Brampton'},
  vaughan:     {1:2100, 2:2700, 3:3300, 4:4000, label:'Vaughan / York Region'},
  oakville:    {1:2200, 2:2800, 3:3500, 4:4200, label:'Oakville / Burlington'},
  hamilton:    {1:1700, 2:2200, 3:2700, 4:3200, label:'Hamilton'},
  ottawa:      {1:1900, 2:2400, 3:3000, 4:3600, label:'Ottawa'},
  oshawa:      {1:1800, 2:2200, 3:2700, 4:3200, label:'Oshawa / Durham'},
  kitchener:   {1:1700, 2:2100, 3:2600, 4:3100, label:'Kitchener / Waterloo'},
  london:      {1:1500, 2:1900, 3:2400, 4:2900, label:'London'},
  guelph:      {1:1800, 2:2200, 3:2700, 4:3200, label:'Guelph'},
  barrie:      {1:1600, 2:2000, 3:2500, 4:3000, label:'Barrie'},
  kingston:    {1:1500, 2:1900, 3:2400, 4:2800, label:'Kingston'},
  windsor:     {1:1200, 2:1500, 3:1900, 4:2300, label:'Windsor'},
};
const PROP_TAX_RATE = {condo:0.006, semi:0.009, townhouse:0.009, detached:0.010};
const MAINT_RATE    = {condo:0.005, semi:0.008, townhouse:0.008, detached:0.010};
const INSURANCE_MO  = {condo:80,   semi:150,   townhouse:130,   detached:180};
const CONDO_FEE_MO  = {1:550, 2:650, 3:750, 4:850};

// ── Canadian mortgage rules (federal rules in effect since Dec 2024) ──
const INSURED_PRICE_CAP = 1500000;     // homes at $1.5M+ can't use mortgage insurance, need 20% down
const STRESS_FLOOR      = 5.25;        // OSFI / insured minimum qualifying rate
const GDS_MAX = 39, TDS_MAX = 44;      // CMHC limits for insured mortgages
const GDS_COMFY = 32, TDS_COMFY = 40;  // common conventional guideline
const HEAT_MO = {condo:75, semi:110, townhouse:100, detached:130};

function minDownPayment(price){
  if(price >= INSURED_PRICE_CAP) return price*0.20;
  if(price <= 500000) return price*0.05;
  return 500000*0.05 + (price-500000)*0.10;
}
function qualifyingRate(contractRate){
  return Math.max(contractRate + 2, STRESS_FLOOR);
}

function cmhcPremium(price, down){
  const p = down/price*100;
  if(p>=20 || price>=INSURED_PRICE_CAP) return 0;
  if(p>=15) return 0.028;
  if(p>=10) return 0.031;
  return 0.040;
}
function monthlyMortgage(principal, annualRate, amortYears){
  const ear = Math.pow(1+annualRate/200,2)-1;
  const r   = Math.pow(1+ear,1/12)-1;
  const n   = amortYears*12;
  if(r===0) return principal/n;
  return principal*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
}
function syncDownPct(){
  const price=parseFloat(document.getElementById('rv-price').value)||0;
  const down =parseFloat(document.getElementById('rv-down').value)||0;
  if(price>0) document.getElementById('rv-down-pct').value=(down/price*100).toFixed(1);
}
function syncDownAmt(){
  const price=parseFloat(document.getElementById('rv-price').value)||0;
  const pct  =parseFloat(document.getElementById('rv-down-pct').value)||0;
  document.getElementById('rv-down').value=Math.round(price*pct/100);
}

let _rvbMode = 'rent';
let _rvbLastRent = null;
let _rvbLastBuy  = null;

function rvbSetMode(mode){
  _rvbMode = mode;
  document.getElementById('rvb-rent-tab').classList.toggle('active', mode==='rent');
  document.getElementById('rvb-buy-tab').classList.toggle('active', mode==='buy');
  document.getElementById('rvb-rent-mode').style.display = mode==='rent'?'block':'none';
  document.getElementById('rvb-buy-mode').style.display  = mode==='buy' ?'block':'none';
  if(mode==='buy'){ renderBuyFinancesSummary(); const g=document.getElementById('rv-gross'); if(g && !g.value && state.grossIncome) g.value=state.grossIncome; }
  if(mode==='rent') calcRent();
}

// ── RENT MODE ────────────────────────────
function calcRent(){
  const rent    = parseFloat(document.getElementById('rent-amount').value)||0;
  const dpGoal  = parseFloat(document.getElementById('rent-dp-goal').value)||0;
  const city    = document.getElementById('rent-city').value;
  const bench   = RENT_BENCHMARKS[city] || RENT_BENCHMARKS.toronto;

  // Render benchmarks
  document.getElementById('rent-benchmarks-list').innerHTML =
    [1,2,3,4].map(b=>`
      <div class="bench-row">
        <span style="color:var(--muted)">${b} Bedroom${b>1?'s':''}</span>
        <span style="font-weight:600">$${bench[b].toLocaleString()}/mo</span>
      </div>`).join('') +
    `<div style="font-size:0.75rem;color:var(--muted);margin-top:0.5rem">Source: CMHC / Rentals.ca 2026. Ontario cities only for now. Outside Ontario, compare against local listings.</div>`;

  if(!rent){ document.getElementById('rent-results').style.display='none'; return; }

  const totalIncome  = state.income.reduce((s,x)=>s+x.actual, 0);
  const totalExp     = state.expenses.reduce((s,x)=>s+x.actual, 0);
  const rentPct      = totalIncome>0 ? (rent/totalIncome*100) : null;
  const leftAfterRent= totalIncome - rent;
  const currentSavings = totalIncome - totalExp;
  const savingsAfterRent = totalIncome > 0 ? leftAfterRent - (totalExp - 0) : null;
  // Down payment savings: how much would be left after rent + other expenses (non-housing)
  const nonHousingExp = state.expenses.filter(e=>!['Rent/Mortgage'].includes(e.cat)).reduce((s,x)=>s+x.actual,0);
  const monthlySaveable = totalIncome > 0 ? totalIncome - rent - nonHousingExp : null;
  const monthsToDP = (dpGoal>0 && monthlySaveable>0) ? Math.ceil(dpGoal/monthlySaveable) : null;
  const yearsToDP  = monthsToDP ? (monthsToDP/12).toFixed(1) : null;

  // 30% rule verdict
  let verdictCls, verdictMsg;
  if(rentPct===null){
    verdictCls='rvb-verdict-warn';
    verdictMsg=' Add your income on the Monthly page to see a personalised affordability rating.';
  } else if(rentPct<=30){
    verdictCls='rvb-verdict-ok';
    verdictMsg=`✓ This rent is ${rentPct.toFixed(1)}% of your income, within the recommended 30% guideline. You're in good shape.`;
  } else if(rentPct<=40){
    verdictCls='rvb-verdict-warn';
    verdictMsg=` This rent is ${rentPct.toFixed(1)}% of your income, above the 30% rule but manageable. Keep an eye on discretionary spending.`;
  } else {
    verdictCls='rvb-verdict-bad';
    verdictMsg=`✗ This rent is ${rentPct.toFixed(1)}% of your income, well above the 30% rule. You may struggle to save or cover unexpected costs.`;
  }

  // Save to state
  _rvbLastRent = { mode:'rent', rent, city:bench.label, totalIncome, monthlySaveable, dpGoal, monthsToDP, rentPct };
  state.rental = _rvbLastRent;

  document.getElementById('rent-metrics').innerHTML = [
    ['Monthly rent',      fmt(rent),                                    '',                         "The amount you're considering"],
    ['Share of take-home pay',  rentPct!==null?rentPct.toFixed(1)+'%':'n/a',    rentPct===null?'':rentPct<=30?'pos':rentPct<=40?'neutral':'neg', '30% or less keeps room to save'],
    ['Left after rent',   totalIncome>0?fmt(leftAfterRent):'n/a',         totalIncome>0&&leftAfterRent>0?'pos':'neg', 'Income minus this rent'],
    ['Left to save',   monthlySaveable!==null?(monthlySaveable>0?'+':'')+fmt(monthlySaveable):'n/a',
                          monthlySaveable===null?'':monthlySaveable>0?'pos':'neg',                  'After rent + your current expenses'],
  ].map(([l,v,c,s])=>`<div class="rental-metric"><div class="rm-label">${l}</div><div class="rm-value ${c}">${v}</div><div class="rm-sub">${s}</div></div>`).join('');

  let breakdownHtml = `<div class="rvb-verdict ${verdictCls}">${verdictMsg}</div>`;
  if(totalIncome>0){
    breakdownHtml += `
      <div class="rvb-result-row"><span class="rvb-result-label">Your monthly income</span><span class="rvb-result-val pos">${fmt(totalIncome)}</span></div>
      <div class="rvb-result-row"><span class="rvb-result-label">This rent</span><span class="rvb-result-val neg">- ${fmt(rent)}</span></div>
      <div class="rvb-result-row"><span class="rvb-result-label">Other monthly expenses</span><span class="rvb-result-val neg">- ${fmt(nonHousingExp)}</span></div>
      <div class="rvb-result-row" style="font-weight:700"><span class="rvb-result-label">Left over to save / invest</span><span class="rvb-result-val ${monthlySaveable>0?'pos':'neg'}">${monthlySaveable!==null?fmt(monthlySaveable):'n/a'}</span></div>`;
    if(dpGoal>0 && monthlySaveable!==null){
      breakdownHtml += `<div style="margin-top:0.8rem;padding-top:0.8rem;border-top:1px solid var(--border);font-size:0.85rem">
        ${monthlySaveable>0
          ? ` At this savings rate, you'd reach your $${dpGoal.toLocaleString()} down payment goal in <strong style="color:var(--accent)">${yearsToDP} years</strong> (${monthsToDP} months).`
          : ` At this rent level you wouldn't have money left to save toward your down payment goal.`}
      </div>`;
    }
  }
  document.getElementById('rent-breakdown-card').innerHTML = breakdownHtml;
  document.getElementById('rent-results').style.display='block';
}

// ── BUY MODE ─────────────────────────────
function renderBuyFinancesSummary(){
  const totalIncome  = state.income.reduce((s,x)=>s+x.actual, 0);
  const totalExp     = state.expenses.reduce((s,x)=>s+x.actual, 0);
  const monthlySavings = totalIncome - totalExp;
  const el = document.getElementById('buy-finances-summary');
  if(!totalIncome){
    el.innerHTML='<div style="color:var(--muted);font-size:0.85rem">Add your income on the Monthly page to see your financial picture here.</div>';
    return;
  }
  el.innerHTML=`
    <div class="rvb-result-row"><span class="rvb-result-label">Monthly income</span><span class="rvb-result-val pos">${fmt(totalIncome)}</span></div>
    <div class="rvb-result-row"><span class="rvb-result-label">Monthly expenses</span><span class="rvb-result-val neg">${fmt(totalExp)}</span></div>
    <div class="rvb-result-row"><span class="rvb-result-label">Current monthly savings</span><span class="rvb-result-val ${monthlySavings>=0?'pos':'neg'}">${fmt(monthlySavings)}</span></div>
    <div class="rvb-result-row"><span class="rvb-result-label">Total debt</span><span class="rvb-result-val ${state.debts.length?'neg':'pos'}">${state.debts.length?fmt(state.debts.reduce((s,d)=>s+d.balance,0)):'None'}</span></div>`;
}

function setAppreciation(val){
  document.getElementById('rv-appreciation').value = val;
  clearApprPresets();
  const btn = document.getElementById('appr-btn-'+val);
  if(btn) btn.classList.add('active');
  autoCalcBuy();
}

function clearApprPresets(){
  [2,4,6].forEach(v=>{
    const b = document.getElementById('appr-btn-'+v);
    if(b) b.classList.remove('active');
  });
}

function autoCalcBuy(){
  // Only recalculate if a result is already visible (price + down already entered)
  const price = parseFloat(document.getElementById('rv-price')?.value)||0;
  const down  = parseFloat(document.getElementById('rv-down')?.value)||0;
  if(price && down && document.getElementById('buy-results')?.style.display !== 'none'){
    calcBuy();
  }
}

function calcBuy(){
  const price         = parseFloat(document.getElementById('rv-price').value)||0;
  const down          = parseFloat(document.getElementById('rv-down').value)||0;
  const type          = document.getElementById('rv-type').value;
  const rate          = parseFloat(document.getElementById('rv-rate').value)||5.0;
  const appreciation  = parseFloat(document.getElementById('rv-appreciation').value)||4.0;
  if(!price||!down){ alert('Please enter a purchase price and down payment.'); return; }
  const minDown = minDownPayment(price);
  if(down < minDown - 0.5){
    alert(price >= INSURED_PRICE_CAP
      ? `Homes priced at $1.5 million or more need at least 20% down (${fmt(Math.ceil(minDown))}).`
      : price > 500000
        ? `The minimum down payment for this price is ${fmt(Math.ceil(minDown))}: 5% of the first $500,000 plus 10% of the rest.`
        : `The minimum down payment in Canada is 5% (${fmt(Math.ceil(minDown))}).`);
    return;
  }

  const totalIncome  = state.income.reduce((s,x)=>s+x.actual, 0);
  const totalExp     = state.expenses.reduce((s,x)=>s+x.actual, 0);
  const monthlySavings = totalIncome - totalExp;
  const cityLabel    = RENT_BENCHMARKS[document.getElementById('rv-city').value]?.label || 'Ontario';

  const cmhcRate = cmhcPremium(price, down);
  const cmhcAmt  = (price-down)*cmhcRate;
  const principal= (price-down)+cmhcAmt;
  const mortgage = monthlyMortgage(principal, rate, 25);
  const propTax  = price*PROP_TAX_RATE[type]/12;
  const maint    = price*MAINT_RATE[type]/12;
  const insurance= INSURANCE_MO[type];
  const condoFee = type==='condo' ? (CONDO_FEE_MO[2]||650) : 0;
  const totalCosts = mortgage + propTax + maint + insurance + condoFee;
  const costPct    = totalIncome>0 ? (totalCosts/totalIncome*100) : null; // share of take-home pay

  // Lender check: stress-tested payment, before-tax income, GDS and TDS
  const qRate     = qualifyingRate(rate);
  const qMortgage = monthlyMortgage(principal, qRate, 25);
  const heat      = HEAT_MO[type];
  const gdsCosts  = qMortgage + propTax + heat + condoFee*0.5;
  const debtPmts  = (state.debts||[]).reduce((s,d)=>s+(+d.min||0),0);
  const grossYr   = parseFloat(document.getElementById('rv-gross')?.value) || state.grossIncome || 0;
  const grossMo   = grossYr/12;
  const gds       = grossMo>0 ? gdsCosts/grossMo*100 : null;
  const tds       = grossMo>0 ? (gdsCosts+debtPmts)/grossMo*100 : null;
  const incomeNeeded = Math.max(gdsCosts/(GDS_MAX/100), (gdsCosts+debtPmts)/(TDS_MAX/100)) * 12; // gross, per year
  const monthsToDP = (monthlySavings>0) ? Math.ceil(down/monthlySavings) : null;
  const yearsToDP  = monthsToDP ? (monthsToDP/12).toFixed(1) : null;

  // ── Appreciation projections ──────────────
  const appRate = appreciation / 100;
  const value5  = price * Math.pow(1 + appRate, 5);
  const value10 = price * Math.pow(1 + appRate, 10);

  // Mortgage paydown: remaining balance after N years
  function remainingBalance(p, annualRate, amortYears, yearsPaid){
    const ear = Math.pow(1 + annualRate/200, 2) - 1;
    const r   = Math.pow(1 + ear, 1/12) - 1;
    const n   = amortYears * 12;
    const k   = yearsPaid * 12;
    if(r === 0) return p - (p/n)*k;
    return p * (Math.pow(1+r,n) - Math.pow(1+r,k)) / (Math.pow(1+r,n) - 1);
  }

  const balance5  = remainingBalance(principal, rate, 25, 5);
  const balance10 = remainingBalance(principal, rate, 25, 10);
  const equity5   = value5  - balance5;
  const equity10  = value10 - balance10;
  const gainVsDown5  = equity5  - down;
  const gainVsDown10 = equity10 - down;

  // Plain-English verdict
  let verdictCls, verdictMsg;
  if(gds===null){
    verdictCls='rvb-verdict-warn';
    verdictMsg=`Add your household income before tax to see whether a lender would approve this. You'd need about ${fmt(Math.round(incomeNeeded))} a year to qualify.`;
  } else if(gds<=GDS_COMFY && tds<=TDS_COMFY){
    verdictCls='rvb-verdict-ok';
    verdictMsg=`✓ You'd likely qualify. At the stress test rate of ${qRate.toFixed(2)}%, housing costs are ${gds.toFixed(1)}% of your before-tax income (GDS) and ${tds.toFixed(1)}% with your debts (TDS), inside the comfortable 32% and 40% guidelines.`;
  } else if(gds<=GDS_MAX && tds<=TDS_MAX){
    verdictCls='rvb-verdict-warn';
    verdictMsg=` You might qualify, but it's tight. At the stress test rate of ${qRate.toFixed(2)}%, your GDS is ${gds.toFixed(1)}% and TDS is ${tds.toFixed(1)}%. That's under the 39% and 44% limits for insured mortgages, but above the comfortable range.`;
  } else {
    verdictCls='rvb-verdict-bad';
    verdictMsg=`✗ A lender likely wouldn't approve this yet. At the stress test rate of ${qRate.toFixed(2)}%, your GDS is ${gds.toFixed(1)}% and TDS is ${tds.toFixed(1)}%, over the 39% and 44% limits. You'd need about ${fmt(Math.round(incomeNeeded))} a year, a bigger down payment, or a lower price.`;
  }

  _rvbLastBuy = { mode:'buy', price, down, type, rate, qRate, gds, tds, grossYr, appreciation, cityLabel, mortgage, totalCosts, costPct, incomeNeeded, monthsToDP, yearsToDP, totalIncome, value5, value10, equity5, equity10 };
  state.rental = _rvbLastBuy;
  save();

  document.getElementById('buy-metrics').innerHTML = [
    ['Price',      fmt(price),             '',     ''],
    ['Down payment',        fmt(down)+' ('+(down/price*100).toFixed(1)+'%)'+(cmhcAmt>0?` + ${fmt(cmhcAmt)} CMHC`:''), cmhcAmt>0?'neutral':'pos', cmhcAmt>0?'Insurance added to mortgage':'No mortgage insurance required'],
    ['Mortgage each month',    fmt(Math.round(mortgage)), '',  `25yr @ ${rate}%, Canadian semi-annual compounding`],
    ['All costs each month', fmt(Math.round(totalCosts)), gds!==null?(gds<=GDS_COMFY&&tds<=TDS_COMFY?'pos':gds<=GDS_MAX&&tds<=TDS_MAX?'neutral':'neg'):'', 'Mortgage + tax + maintenance + insurance'+(condoFee?' + condo fee':'')],
  ].map(([l,v,c,s])=>`<div class="rental-metric"><div class="rm-label">${l}</div><div class="rm-value ${c}">${v}</div><div class="rm-sub">${s}</div></div>`).join('');

  document.getElementById('buy-costs-breakdown').innerHTML = `
    <div class="rvb-result-row"><span class="rvb-result-label">Mortgage payment</span><span class="rvb-result-val">${fmt(Math.round(mortgage))}</span></div>
    <div class="rvb-result-row"><span class="rvb-result-label">Property tax (est.)</span><span class="rvb-result-val">${fmt(Math.round(propTax))}</span></div>
    <div class="rvb-result-row"><span class="rvb-result-label">Maintenance (est.)</span><span class="rvb-result-val">${fmt(Math.round(maint))}</span></div>
    <div class="rvb-result-row"><span class="rvb-result-label">Insurance (est.)</span><span class="rvb-result-val">${fmt(insurance)}</span></div>
    ${condoFee?`<div class="rvb-result-row"><span class="rvb-result-label">Condo fee (est.)</span><span class="rvb-result-val">${fmt(condoFee)}</span></div>`:''}
    <div class="rvb-result-row" style="font-weight:700"><span class="rvb-result-label">Total / month</span><span class="rvb-result-val">${fmt(Math.round(totalCosts))}</span></div>`;

  document.getElementById('buy-affordability').innerHTML = `
    <div class="rvb-verdict ${verdictCls}" style="margin-bottom:0.8rem">${verdictMsg}</div>
    <div class="rvb-result-row">
      <span class="rvb-result-label">Stress test rate (what lenders qualify you at)</span>
      <span class="rvb-result-val">${qRate.toFixed(2)}%</span>
    </div>
    <div class="rvb-result-row">
      <span class="rvb-result-label">Income before tax needed to qualify</span>
      <span class="rvb-result-val ${grossYr>=incomeNeeded?'pos':'neg'}">${fmt(Math.round(incomeNeeded))}/yr</span>
    </div>
    ${grossYr?`<div class="rvb-result-row"><span class="rvb-result-label">Your income before tax</span><span class="rvb-result-val">${fmt(grossYr)}/yr</span></div>`:''}
    ${costPct!==null?`<div class="rvb-result-row"><span class="rvb-result-label">Real monthly costs as a share of take-home pay</span><span class="rvb-result-val ${costPct<=35?'pos':costPct<=45?'neutral':'neg'}">${costPct.toFixed(1)}%</span></div>`:''}
    <div class="rvb-result-row">
      <span class="rvb-result-label">Time to save down payment</span>
      <span class="rvb-result-val ${monthsToDP?'pos':'neutral'}">
        ${monthsToDP ? `${yearsToDP} yrs at current savings` : monthlySavings<=0 ? 'Not saving currently' : 'Add income to calculate'}
      </span>
    </div>`;

  // Appreciation card
  const priceK  = n => '$'+Math.round(n/1000)+'K';
  document.getElementById('buy-appreciation').innerHTML = `
    <div class="rental-output-grid" style="margin-bottom:1rem">
      <div class="rental-metric">
        <div class="rm-label">Value in 5 years</div>
        <div class="rm-value pos">${fmt(Math.round(value5))}</div>
        <div class="rm-sub">+${fmt(Math.round(value5-price))} gain at ${appreciation}%/yr</div>
      </div>
      <div class="rental-metric">
        <div class="rm-label">What you own in 5 years</div>
        <div class="rm-value pos">${fmt(Math.round(equity5))}</div>
        <div class="rm-sub">Down payment + ${fmt(Math.round(down + gainVsDown5 - down))} mortgage paydown + appreciation</div>
      </div>
      <div class="rental-metric">
        <div class="rm-label">Value in 10 years</div>
        <div class="rm-value pos">${fmt(Math.round(value10))}</div>
        <div class="rm-sub">+${fmt(Math.round(value10-price))} gain at ${appreciation}%/yr</div>
      </div>
      <div class="rental-metric">
        <div class="rm-label">What you own in 10 years</div>
        <div class="rm-value pos">${fmt(Math.round(equity10))}</div>
        <div class="rm-sub">Net worth growth from this property</div>
      </div>
    </div>
    <div style="background:rgba(74,222,128,0.07);border:1px solid rgba(74,222,128,0.2);border-radius:10px;padding:0.9rem 1rem;font-size:0.85rem;line-height:1.6;color:var(--text)">
       At <strong>${appreciation}%</strong> annual appreciation, this <strong>${fmt(price)}</strong> home could be worth
      <strong style="color:var(--accent)">${fmt(Math.round(value5))}</strong> in 5 years.
      After paying down your mortgage, your estimated equity would be
      <strong style="color:var(--accent)">${fmt(Math.round(equity5))}</strong>,
      a gain of <strong style="color:var(--accent)">${fmt(Math.round(gainVsDown5))}</strong> on your
      <strong>${fmt(down)}</strong> down payment.
      <span style="color:var(--muted);display:block;margin-top:0.4rem;font-size:0.75rem">
        Appreciation projections are estimates based on historical Ontario averages and are not guaranteed.
      </span>
    </div>`;

  document.getElementById('buy-results').style.display='block';
  document.getElementById('buy-results').scrollIntoView({behavior:'smooth', block:'start'});
}

function askRentVsBuy(){
  const totalIncome  = state.income.reduce((s,x)=>s+x.actual, 0);
  const totalExp     = state.expenses.reduce((s,x)=>s+x.actual, 0);
  const savings      = totalIncome - totalExp;
  const debts        = state.debts.map(d=>`${d.name}: $${d.balance} @ ${d.rate}%`).join(', ') || 'none';
  let q = '';
  if(_rvbLastRent && _rvbMode==='rent'){
    const r = _rvbLastRent;
    q = `I'm considering renting in ${r.city} for $${r.rent.toLocaleString()}/month. That's ${r.rentPct!==null?r.rentPct.toFixed(1)+'%':''} of my income. My monthly income is ${fmt(totalIncome)}, expenses are ${fmt(totalExp)}, so I currently save about ${fmt(savings)}/month. My debts: ${debts}.${r.dpGoal?` My down payment goal is $${r.dpGoal.toLocaleString()}.`:''}  Should I rent at this price, and how does it affect my ability to eventually buy?`;
  } else if(_rvbLastBuy){
    const b = _rvbLastBuy;
    q = `I'm considering buying a ${b.type} in ${b.cityLabel} for $${parseInt(b.price).toLocaleString()} with $${parseInt(b.down).toLocaleString()} down. Monthly mortgage would be ${fmt(Math.round(b.mortgage))}, total costs ${fmt(Math.round(b.totalCosts))}. At the ${b.qRate.toFixed(2)}% stress test rate${b.gds!==null?`, my GDS would be ${b.gds.toFixed(1)}% and TDS ${b.tds.toFixed(1)}% on ${fmt(b.grossYr)} before-tax income`:''}. My monthly income is ${fmt(totalIncome)}, expenses ${fmt(totalExp)}, savings ${fmt(savings)}/month. My debts: ${debts}. Should I buy this property or keep renting?`;
  } else {
    q = `Based on my finances, income ${fmt(totalIncome)}/mo, expenses ${fmt(totalExp)}/mo, savings ${fmt(savings)}/mo, debts: ${debts}, should I be renting or buying right now?`;
  }
  const panel = document.getElementById('ai-panel');
  if(!panel.classList.contains('open')) toggleAI();
  setTimeout(()=>{ document.getElementById('ai-input').value=q; document.getElementById('ai-input').focus(); }, 400);
}

// ══════════════════════════════════════════
// MONEY GROVE
// Each account type becomes something that grows with what you've put in
// (cost basis). Market gains show as gold on top and never shrink anything.
// ══════════════════════════════════════════
const GROVE_MILESTONES = [500,1000,2500,5000,10000,25000,50000,100000];
const GROVE_FHSA_GOAL = 40000;
const GROVE_PLOTS = [
  { id:'tfsa',  accTypes:['TFSA'], desc:'Stocks, ETFs and bonds in your TFSA', tag:'TFSA', name:'Tax-free savings', color:'#4ade80', kind:'tree',  max:1000, defPlan:300,
    levels:['Seed','Sprout','Sapling','Young tree','Tree','Grand tree','Old oak','Grove','Forest'],
    unlocks:['a seed in the ground','your first sprout','a staked sapling','a young tree with a robin\'s nest','a full tree and birds','a grand tree and a bench','an old oak with a swing and a birdhouse','two more trees and fireflies','a forest and a treehouse'] },
  { id:'rrsp',  accTypes:['RRSP'], desc:'Stocks, ETFs and bonds in your RRSP', tag:'RRSP', name:'Retirement', color:'#60a5fa', kind:'tower', max:1500, defPlan:150,
    levels:['Empty lot','Foundation','Walk-up','Low-rise','Mid-rise','Tower','High-rise','Skyscraper','Skyline'] },
  { id:'fhsa',  accTypes:['FHSA'], desc:'Stocks, ETFs and bonds in your FHSA', tag:'FHSA', name:'First home', color:'#a78bfa', kind:'house', max:666, defPlan:400,
    stages:[[0,'Empty lot'],[0.05,'Foundation poured'],[0.2,'Walls going up'],[0.35,'Front door in'],[0.5,'Windows in'],[0.65,'Roof on'],[0.8,'Chimney built'],[0.9,'Garden planted'],[1,'Down payment ready']] },
  { id:'taxable', accTypes:['Cash','RESP','Other'], desc:'Stocks, ETFs and bonds in taxable accounts', tag:'Taxable', name:'Taxable account', color:'#fb923c', kind:'field', max:1000, defPlan:100, optional:true,
    levels:['Bare soil','Seeded','Sprouts','First rows','Growing field','Golden field','Farm','Big farm','Homestead'],
    unlocks:['tilled soil','seeds in the rows','the first sprouts','your first tall rows','a full green field and a fence','golden wheat and a scarecrow','a red barn','a silo and a tractor','your farmhouse'] },
  { id:'crypto', accTypes:['Crypto'], desc:'Bitcoin, Ethereum, Solana and other coins in your crypto wallet', tag:'Crypto', name:'Crypto', color:'#f7931a', kind:'coin', max:1000, defPlan:50, optional:true,
    levels:['Spark','Ember','Glow','Rising','Bright','Blazing','Radiant','Brilliant','Full moon'] },
  { id:'metals', accTypes:['Gold'], desc:'Gold, silver and platinum bars and coins you hold', tag:'Metals', name:'Precious metals', color:'#fbbf24', kind:'vault', max:1000, defPlan:0, optional:true,
    levels:['Empty vault','First coin','Small stack','Stack','Tall stack','Wall of gold','Vault room','Treasury','Fort Knox'] },
];
const GROVE_BADGES = [
  {id:'first',  name:'First contribution', desc:'Put money into any account',          ic:'<path d="M12 5v14M5 12h14"/>'},
  {id:'k1',     name:'$1,000 club',         desc:'An account reaches $1,000 put in',    ic:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8"/>'},
  {id:'steady', name:'Steady hands',        desc:'Contribute in a month the market fell', ic:'<path d="M3 17l5-5 4 4 8-8"/><path d="M3 21h18"/>'},
  {id:'s6',     name:'Half-year habit',     desc:'Contribute 6 months in a row',        ic:'<path d="M12 3c1 3-1 4.5-2.5 6S7 12 7 14.5A5 5 0 0 0 17 15c0-2-1-3.5-2-4.5-.2 1.2-.8 2-1.6 2.5.4-3.4-.4-7-1.4-10z"/>'},
  {id:'s12',    name:'Year of habits',      desc:'Contribute 12 months in a row',       ic:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'},
  {id:'three',  name:'Three plots',         desc:'TFSA, RRSP and FHSA each past $2,500', ic:'<path d="M5 20V10M12 20V4M19 20v-7"/>'},
  {id:'k10',    name:'Five figures',        desc:'$10,000 put in across your grove',    ic:'<path d="M4 20h16M6 20V9l6-5 6 5v11"/>'},
  {id:'keys',   name:'Keys in hand',        desc:'Fill your FHSA to $40,000',           ic:'<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3"/>'},
];
const groveFmt = n => (n<0?'-$':'$') + Math.abs(Math.round(n)).toLocaleString('en-CA');
const GROVE_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const groveReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let _grove = { plots:{}, raf:null, saveT:null, offset:0, autoT:null, past:[] };
function groveSceneMonth(){ return _grove.tlMonth!=null ? _grove.tlMonth : groveNow().getMonth(); }
function groveNow(){ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+_grove.offset); return d; }

function groveSeason(m){ return [11,0,1].includes(m)?'winter':[2,3,4].includes(m)?'spring':[5,6,7].includes(m)?'summer':'autumn'; }
function groveGrowth(c){ return Math.min(1, Math.log10(1+Math.max(0,c)/100)/Math.log10(1+100000/100)); }
function groveRand(n){ let t=(n*2654435761)>>>0; t^=t>>>15; t=Math.imul(t,2246822519)>>>0; t^=t>>>13; return (t>>>0)/4294967296; }
function groveHexA(hex,a){ const n=parseInt(hex.slice(1),16); return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`; }
function groveLevel(c){ let i=0; GROVE_MILESTONES.forEach((m,k)=>{ if(c>=m) i=k+1; }); return i; }
function groveStage(def,c){ const p=c/GROVE_FHSA_GOAL; let i=0; def.stages.forEach(([t],k)=>{ if(p>=t) i=k; }); return i; }
function groveLvlOf(def,c){ return def.kind==='house' ? groveStage(def,c) : groveLevel(c); }
function groveMonthKey(d){ d=d||groveNow(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); }
function groveDur(m){ if(m===Infinity) return null; if(m<12) return `${m} month${m===1?'':'s'}`; const y=Math.floor(m/12), r=m%12; return `${y} yr${y>1?'s':''}${r?` ${r} mo`:''}`; }

const GROVE_CRYPTO_TICKERS = ['BTC','ETH','SOL','ADA','XRP','DOGE','LTC','DOT','AVAX','LINK','MATIC','BTCC','BTCX','QBTC','EBIT','FBTC','IBIT','ETHH','ETHX','QETH','ETHR','BTCQ'];
function groveIsCrypto(h){
  const t=String(h.ticker||'').toUpperCase().replace(/\.(TO|NE|V|CN|B|U)$/,'').replace(/-?(USD|CAD)$/,'');
  return h.type==='Crypto' || GROVE_CRYPTO_TICKERS.includes(t);
}
// ── Physical gold (bars, coins) ──
const GROVE_G_PER_OZ = 31.1035;
const GROVE_GOLD_UNITS = { oz:'oz', g:'grams', kg:'kg' };
const GROVE_PIG_LEVELS = [[0.01,'Piglet'],[2500,'Golden pig'],[10000,'Crowned pig'],[25000,'Treasure pig'],[50000,'Pig king']];
function groveGoldOz(it){ const q=+it.qty||0; return it.unit==='g' ? q/GROVE_G_PER_OZ : it.unit==='kg' ? q*1000/GROVE_G_PER_OZ : q; }
function groveGoldItemValue(it){ const px=+state.goldPriceOz||0; return px>0 ? groveGoldOz(it)*px : (+it.paid||0); }
function grovePigLevel(g){ let i=-1; GROVE_PIG_LEVELS.forEach(([m],k)=>{ if(g>=m) i=k; }); return i; }

// Simple rule: stocks, ETFs and bonds in a TFSA, RRSP or FHSA grow that account's plot.
// Everything taxable, plus any crypto or gold wherever it's held, goes to the farm.
// Which plot a holding grows: its own registered account, or for taxable accounts the farm (stocks, ETFs, bonds) or crypto.
const GROVE_METALS = { gold:'Gold', silver:'Silver', platinum:'Platinum', palladium:'Palladium' };
function groveMetalOf(h){ return GROVE_METALS[h.metal] ? h.metal : 'gold'; }
function groveAccountPlot(a){ return GROVE_PLOTS.find(q=>q.accTypes.includes(a.type)) || GROVE_PLOTS.find(q=>q.id==='taxable'); }
function groveHoldingPlot(h, byId){
  const a=(byId||{})[h.accountId] || (state.accounts||[]).find(x=>x.id===h.accountId); if(!a) return null;
  const p=groveAccountPlot(a);
  if(p.id==='taxable' && groveIsCrypto(h)) return 'crypto';
  return p.id;
}
function groveTotals(){
  const accounts = state.accounts||[];
  const byId = Object.fromEntries(accounts.map(a=>[a.id,a]));
  const out = {};
  GROVE_PLOTS.forEach(p=>{ out[p.id]={ has:false, firstId:null, contrib:0, value:0 }; });
  out.crypto.coins={}; out.metals.byMetal=Object.fromEntries(Object.keys(GROVE_METALS).map(m=>[m,{oz:0,value:0}]));
  accounts.forEach(a=>{ const p=groveAccountPlot(a); out[p.id].has=true; if(!out[p.id].firstId) out[p.id].firstId=a.id; });
  (state.portfolio||[]).forEach(h=>{
    const id=groveHoldingPlot(h,byId); if(!id) return;
    out[id].contrib+=(+h.cost||0)*(+h.shares||0); out[id].value+=(+h.price||0)*(+h.shares||0);
    const val=(+h.price||0)*(+h.shares||0);
    if(id==='crypto'){ out.crypto.has=true; out.crypto.firstId=h.accountId; const k=groveCoinKey(h.ticker); out.crypto.coins[k]=(out.crypto.coins[k]||0)+val; }
    if(id==='metals'){ const m=groveMetalOf(h); out.metals.byMetal[m].oz+=(+h.shares||0); out.metals.byMetal[m].value+=val; }
  });
  return out;
}

// Tracks monthly snapshots so streaks and badges come from real behaviour
function groveTrack(tot){
  if(!state.grove) state.grove = { history:{}, badges:[], levels:{}, plan:{} };
  const g = state.grove; g.history=g.history||{}; g.badges=g.badges||[]; g.levels=g.levels||{}; g.plan=g.plan||{};
  const c = GROVE_PLOTS.reduce((s,p)=>s+tot[p.id].contrib,0);
  const v = GROVE_PLOTS.reduce((s,p)=>s+tot[p.id].value,0);
  const key = groveMonthKey(), keys = Object.keys(g.history).sort();
  let changed = false;
  if(!g.history[key]){
    const last = keys.length ? g.history[keys[keys.length-1]] : null;
    g.history[key] = { base: last? last.c : c, vBase: last? last.v : v, c, v };
    changed = true;
  } else if(g.history[key].c!==c || g.history[key].v!==v){
    g.history[key].c=c; g.history[key].v=v; changed=true;
  }
  // keep two years of history
  const all = Object.keys(g.history).sort();
  while(all.length>24){ delete g.history[all.shift()]; changed=true; }
  return { c, v, changed };
}
function groveStreak(){
  const h = state.grove.history; let streak=0;
  const d = groveNow(); let first=true;
  for(let i=0;i<24;i++){
    const rec = h[groveMonthKey(d)];
    const did = rec && rec.c > rec.base + 0.5;
    if(did) streak++;
    else if(!first) break;
    first=false;
    d.setMonth(d.getMonth()-1);
  }
  return streak;
}

function groveEarn(id, quiet){
  const g=state.grove; if(g.badges.includes(id)) return false;
  g.badges.push(id);
  const b=GROVE_BADGES.find(x=>x.id===id);
  if(!quiet && typeof showToast==='function') showToast(`<strong>Badge earned: ${b.name}.</strong> ${b.desc}.`);
  return true;
}

function groveCardHtml(p){ return `
        <div class="grove-plot" id="gp-${p.id}">
          <div class="grove-plot-head">
            <div class="grove-plot-name"><span class="grove-tag" style="background:${p.color}">${p.tag}</span>${p.name}</div>
            <div class="grove-lvl" id="gp-${p.id}-lvl"></div>
          </div>
          <div class="grove-desc" id="gp-${p.id}-desc">${p.desc}</div>
          <div class="grove-stage" id="gp-${p.id}-stage" role="img" title="Tap to interact"><canvas></canvas><span class="grove-mood" id="gp-${p.id}-mood" hidden></span><button type="button" class="grove-expand" onclick="groveFocus('${p.id}')" aria-label="Open ${p.name} full screen"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></button></div>
          <div class="grove-body">
            <div class="grove-nums">
              <div><div class="grove-k">Put in</div><div class="grove-v" id="gp-${p.id}-c"></div></div>
              <div style="text-align:right"><div class="grove-k">Worth</div><div class="grove-v" id="gp-${p.id}-v"></div><div class="grove-since" id="gp-${p.id}-since"></div></div>
            </div>
            <div><div class="grove-next" id="gp-${p.id}-next"></div><div class="grove-bar"><i id="gp-${p.id}-bar" style="background:${p.color}"></i></div><div class="gf-steps" id="gp-${p.id}-steps" style="--acc:${p.color}" aria-hidden="true"></div><div class="gf-unlock" id="gp-${p.id}-unlock"></div></div>
            ${p.id==='tfsa'?'<div class="gtf" id="gp-tfsa-room"></div>':''}
            <details class="grove-plan-wrap"${window.innerWidth>=900?' open':''}>
              <summary>Monthly plan <b id="gp-${p.id}-mo"></b></summary>
              <div class="grove-plan" style="--acc:${p.color}" id="gp-${p.id}-plan">
                <label for="gp-${p.id}-slider">Drag to plan what you add each month</label>
                <input type="range" id="gp-${p.id}-slider" min="0" max="${p.max}" step="25">
                <div class="grove-proj" id="gp-${p.id}-proj"></div>
              </div>
            </details>
            <div id="gp-${p.id}-cta"></div>
          </div>
        </div>`; }
function groveSectionHtml(title, plots){
  if(!plots.length) return '';
  return `<div class="grove-section-title">${title}</div><div class="grove-plots n${plots.length}">${plots.map(groveCardHtml).join('')}</div>`;
}
function groveMigrateGold(){
  // Older versions stored physical gold separately. Move it into a Physical gold account as normal holdings.
  const items=state.physicalGold; if(!items || !items.length) return;
  if(!state.accounts) state.accounts=[];
  let acc=state.accounts.find(a=>a.type==='Gold');
  if(!acc){ acc={id:'acc-gold-'+Date.now(), type:'Gold', name:'Precious metals', holdings:[]}; state.accounts.push(acc); }
  items.forEach(it=>{
    const oz=groveGoldOz(it), paid=+it.paid||0, per=oz>0?paid/oz:0, px=(+state.goldPriceOz||0)||per;
    state.portfolio.push({ticker:it.label||'Gold', type:'Gold', metal:'gold', shares:oz, cost:per, price:px, accountId:acc.id, qty:+it.qty, unit:it.unit, targetPct:0, live:false, lastRefreshed:null});
  });
  delete state.physicalGold;
  if(!currentUser?.isDemo) setTimeout(save, 0);
}

// Crypto has its own wallet account now. Move any coins still sitting in a taxable (or other) account into it.
function groveMigrateCrypto(){
  const coins=(state.portfolio||[]).filter(h=>h && h.type==='Crypto');
  if(!coins.length) return false;
  if(!state.accounts) state.accounts=[];
  const typeOf=id=>((state.accounts.find(a=>a.id===id)||{}).type);
  const stray=coins.filter(h=>typeOf(h.accountId)!=='Crypto');
  if(!stray.length) return false;
  let w=state.accounts.find(a=>a.type==='Crypto');
  if(!w){ w={id:'acc-crypto-'+Date.now(), type:'Crypto', name:'Crypto wallet', holdings:[]}; state.accounts.push(w); }
  stray.forEach(h=>{ h.accountId=w.id; });
  if(!currentUser?.isDemo) setTimeout(save, 0);
  return true;
}

function renderGrove(){
  const wrap = document.getElementById('grove');
  if(!wrap) return;
  groveMigrateGold();
  if(groveMigrateCrypto() && typeof renderAllocator==='function'){ setTimeout(()=>{ renderPortfolio(); renderAllocator(); },0); }
  if(currentUser?.isDemo){ if(_grove.simState!==state){ _grove.sim=null; _grove.simState=state; } groveSimInit(); if(!_grove.liveT) groveSimLive(); }
  else { _grove.sim=null; _grove.simState=null; clearInterval(_grove.liveT); _grove.liveT=null; }
  groveMarkPrices();
  const tot = groveTotals();
  const track = groveTrack(tot);
  const g = state.grove;
  const firstRender = !wrap.dataset.ready;
  const visiblePlots = GROVE_PLOTS.filter(p=>!p.optional || tot[p.id].has);
  const streak = groveStreak();

  // Build cards once (or when the set of plots changes)
  if(!currentUser?.isDemo){ _grove.offset=0; _grove.past=[]; clearInterval(_grove.autoT); }
  const sig = visiblePlots.map(p=>p.id).join(',') + (currentUser?.isDemo?':demo':'');
  if(wrap.dataset.sig!==sig){
    wrap.dataset.sig=sig; wrap.dataset.ready='1';
    const now=groveNow(), season=groveSeason(now.getMonth());
    wrap.innerHTML = `
      <div class="grove-head">
        <div>
          <div class="grove-title">Your money grove</div>
          <div class="grove-sub">Grows with what you put in. Market gains show as gold, and a down month never takes anything away.</div>
        </div>
        <div class="grove-meta">
          <span class="grove-pill" id="grove-season"></span>
          <span class="grove-pill grove-streak" id="grove-streak"></span>
          <button type="button" class="grove-share-btn" onclick="groveShare()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>Share my grove</button>
        </div>
      </div>
      ${currentUser?.isDemo ? `<div class="grove-time">
        <span class="grove-time-label">Demo time machine</span>
        <button type="button" class="grove-tbtn" id="grove-back12" onclick="groveDemoRewind(12)" title="Rewind a year">Back a year</button>
        <button type="button" class="grove-tbtn" id="grove-back1" onclick="groveDemoRewind(1)" title="Rewind a month">Back a month</button>
        <button type="button" class="grove-tbtn primary" onclick="groveDemoAdvance(1)">Next month</button>
        <button type="button" class="grove-tbtn" onclick="groveDemoAdvance(12)">Jump a year</button>
        <button type="button" class="grove-tbtn" id="grove-auto" aria-pressed="false" onclick="groveDemoAuto()">Autopilot</button>
        <div class="grove-time-msg" id="grove-time-msg">Move time forward to watch the grove grow. Each month adds your planned deposits and a month of pretend trading.</div>
      </div>` : ''}
      ${groveSectionHtml('Registered accounts', visiblePlots.filter(p=>!p.optional))}
      ${visiblePlots.some(p=>p.optional) ? groveSectionHtml('Taxable, crypto and precious metals', visiblePlots.filter(p=>p.optional))
        : `<div class="grove-more">Have a taxable account, crypto, or gold and silver? Each gets its own spot here.
             <span><button type="button" class="grove-mini" onclick="groveAddAccount('Cash')">Add taxable account</button><button type="button" class="grove-mini" onclick="groveAddCrypto()">Add crypto wallet</button><button type="button" class="grove-mini" onclick="groveAddMetal()">Add precious metals</button></span></div>`}
      <div class="grove-badges-title">Badges <span>Earned for habits, not for what the market does.</span></div>
      <div class="grove-badges">${GROVE_BADGES.map(b=>`
        <div class="grove-badge" id="gb-${b.id}">
          <div class="grove-badge-ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b.ic}</svg></div>
          <div style="min-width:0"><b>${b.name}</b><span>${b.desc}</span></div>
        </div>`).join('')}
      </div>
      <details class="grove-ref-wrap"><summary>Invite friends <span>Unlock four upgrades for your grove</span></summary><div class="grove-ref" id="grove-ref"></div></details>`;
    _grove.plots = {};
    visiblePlots.forEach(p=>{
      const P = _grove.plots[p.id] = { def:p, parts:[], pulse:0, flash:0 };
      P.cv = document.querySelector(`#gp-${p.id}-stage canvas`); P.ctx = P.cv.getContext('2d');
      P.disp = tot[p.id].contrib; P.dispGain = Math.max(0, tot[p.id].value - tot[p.id].contrib);
      const stage = document.getElementById(`gp-${p.id}-stage`);
      stage.addEventListener('click', e=>{ if(e.target.closest('.grove-expand')) return; const r=stage.getBoundingClientRect(); groveTap(P, e.clientX-r.left, e.clientY-r.top); });
      stage.addEventListener('pointermove', e=>{ if(e.pointerType!=='mouse') return; const r=stage.getBoundingClientRect(); P.camT=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-0.5)*2.2)); P.mx=e.clientX-r.left; P.my=e.clientY-r.top; P.hover=true; });
      stage.addEventListener('pointerleave', ()=>{ P.camT=0; P.hover=false; });
      const sl = document.getElementById(`gp-${p.id}-slider`);
      sl.value = g.plan[p.id] ?? p.defPlan;
      sl.addEventListener('input', ()=>{ g.plan[p.id]=+sl.value; groveUpdateText(groveTotals()); clearTimeout(_grove.saveT); _grove.saveT=setTimeout(save, 600); });
    });
    groveSize();
    if('IntersectionObserver' in window){
      _grove.io && _grove.io.disconnect();
      _grove.io = new IntersectionObserver(entries=>entries.forEach(en=>{
        const P=Object.values(_grove.plots).find(q=>q.cv.parentElement===en.target); if(P) P.visible=en.isIntersecting;
      }));
      Object.values(_grove.plots).forEach(P=>_grove.io.observe(P.cv.parentElement));
    }
  }

  // Milestone toasts (only for real increases after the first time we've seen this plot)
  let toastMsg = null;
  visiblePlots.forEach(p=>{
    const lvl = groveLvlOf(p, tot[p.id].contrib);
    const prev = g.levels[p.id];
    if(prev!==undefined && lvl>prev){
      if(_grove.plots[p.id]) _grove.plots[p.id].flash=1;
      toastMsg = p.kind==='house' ? `<strong>${p.tag}:</strong> ${p.stages[lvl][1].toLowerCase()}.`
                                  : `<strong>${p.tag} reached ${groveFmt(GROVE_MILESTONES[lvl-1])}.</strong> New level: ${p.levels[lvl]}.`;
    }
    if(prev!==lvl){ g.levels[p.id]=lvl; track.changed=true; }
  });

  // Gold pig upgrades
  const pigLvl = grovePigLevel(tot.metals.byMetal.gold.value);
  if(g.levels.pig!==undefined && pigLvl>g.levels.pig && pigLvl>=0) toastMsg = `<strong>Your gold pig upgraded:</strong> ${GROVE_PIG_LEVELS[pigLvl][1]}.`;
  if(g.levels.pig!==pigLvl){ g.levels.pig=pigLvl; track.changed=true; }

  // Badges
  const quiet = firstRender && !g.badges.length; // don't flood a returning user on first load
  const earned = [];
  const rec = g.history[groveMonthKey()];
  if(track.c>0) earned.push('first');
  if(GROVE_PLOTS.some(p=>tot[p.id].contrib>=1000)) earned.push('k1');
  if(rec && rec.c>rec.base+0.5 && (rec.v-rec.c) < (rec.vBase-rec.base) - 0.5) earned.push('steady');
  if(streak>=6) earned.push('s6');
  if(streak>=12) earned.push('s12');
  if(['tfsa','rrsp','fhsa'].every(id=>tot[id].contrib>=2500)) earned.push('three');
  if(track.c>=10000) earned.push('k10');
  if(tot.fhsa.contrib>=GROVE_FHSA_GOAL) earned.push('keys');
  earned.forEach(id=>{ if(groveEarn(id, quiet || !!toastMsg)) track.changed=true; });
  if(toastMsg && typeof showToast==='function') showToast(toastMsg);
  GROVE_BADGES.forEach(b=>document.getElementById('gb-'+b.id)?.classList.toggle('got', g.badges.includes(b.id)));

  const now=groveNow(), season=groveSeason(now.getMonth());
  const sn = {winter:'Winter',spring:'Spring',summer:'Summer',autumn:'Autumn'}[season];
  document.getElementById('grove-season').textContent = `${GROVE_MONTHS[now.getMonth()]}, ${sn.toLowerCase()}`;
  document.getElementById('grove-streak').textContent = streak ? `${streak}-month contribution streak` : 'Add money this month to start a streak';

  try{ ivGroveMoveFx(tot); }catch(e){}
  _grove.tot = tot;
  groveLifeRender(tot);
  groveUpdateText(tot);
  groveRefMaybeSync(); groveRefRender(); groveMaybeSyncPrices(); groveMaybeShowUpgrade(); qsMaybeBillingToast(); qsSimplifyInvestUI();
  if(_grove.focusP) groveFocusStats();
  groveTimeButtons();
  if(track.changed && !currentUser?.isDemo){ clearTimeout(_grove.saveT); _grove.saveT=setTimeout(save, 800); }
  groveStart();
}

// ── TFSA room: official CRA figures, checked Dec 2026 ──
// Annual limits: canada.ca "Before you contribute to a TFSA" (2009 to 2026) and
// "Indexation adjustment for personal income tax and benefit amounts" (2027, modified 2026-11-26).
// Totals since 2009 are the sum of those limits. Add a new year only after CRA publishes it.
const GROVE_TFSA_LIMITS = { 2026:7000, 2027:7500 };
const GROVE_TFSA_TOTAL  = { 2026:109000, 2027:116500 };
const GROVE_TFSA_SRC  = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/before.html';
const GROVE_TFSA_ROOM_URL = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html';
function groveTfsaToday(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function groveTfsaDay(iso){ try{ const [y,m,d]=String(iso).split('-').map(Number); if(!y||!m||!d) return ''; return GROVE_MONTHS[m-1].slice(0,3)+' '+d; }catch(e){ return ''; } }
// What was put in when we started counting this calendar year. Holdings have no dates,
// so "added this year" is what grew in this app since that day, never a guess before it.
function groveTfsaYear(contrib){
  const y=new Date().getFullYear(), fresh={ y, base:Math.round((+contrib||0)*100)/100, since:groveTfsaToday() };
  if(window._lpSandbox) return fresh;
  try{
    if(!state.grove) return fresh;
    const cur=state.grove.tfsaYear;
    if(!cur || cur.y!==y || !isFinite(+cur.base)) state.grove.tfsaYear=fresh;
    return state.grove.tfsaYear;
  }catch(e){ return fresh; }
}
function groveTfsaRoomOf(){
  try{
    const r=state.grove && state.grove.tfsaRoom;
    if(!r || !isFinite(+r.amt) || +r.amt<0 || !isFinite(+r.base)) return null;
    return r;
  }catch(e){ return null; }
}
function groveTfsaRender(t){
  const el=document.getElementById('gp-tfsa-room'); if(!el || !t) return;
  // never wipe what someone is typing
  const ae=document.activeElement; if(ae && ae.tagName==='INPUT' && el.contains(ae)) return;
  const y=new Date().getFullYear(), lim=GROVE_TFSA_LIMITS[y], nextLim=GROVE_TFSA_LIMITS[y+1];
  const contrib=+t.contrib||0, value=+t.value||0;
  const yr=groveTfsaYear(contrib), addedYr=Math.max(0, Math.round(contrib-(+yr.base||0)));
  const saved=groveTfsaRoomOf(), room=saved && saved.y===y ? saved : null, stale=saved && saved.y!==y ? saved : null;
  const editing=!!_grove.tfsaEdit || !room;
  const chip = lim ? `${y} limit ${groveFmt(lim)}` : `Check CRA for the ${y} limit`;
  let top='';
  if(room && !editing){
    const amt=+room.amt, used=Math.max(0, Math.round(contrib-(+room.base||0))), left=Math.round(amt-used);
    const over=left<0, near=!over && (left<=Math.max(500, amt*0.1));
    const pct = amt>0 ? Math.min(100, used/amt*100) : (used>0?100:0);
    const cls = over ? 'over' : near ? 'near' : 'ok';
    const since=groveTfsaDay(room.at);
    top = `<div class="gtf-big ${cls}">${over?`<b>${groveFmt(-left)}</b> over your room`:`<b>${groveFmt(left)}</b> of room left`}</div>
      <div class="gtf-meter ${cls}" role="meter" aria-valuemin="0" aria-valuemax="${Math.round(amt)}" aria-valuenow="${Math.min(used,Math.round(amt))}" aria-label="TFSA room used: ${groveFmt(used)} of ${groveFmt(amt)}"><i style="width:${pct.toFixed(1)}%"></i></div>
      <div class="gtf-sub">You saved ${groveFmt(amt)} of room${since?` on ${since}`:''}. You've added ${groveFmt(used)} here since then.</div>
      ${over ? `<div class="gtf-warn over" role="alert"><b>You may be over your TFSA room.</b> CRA charges a tax of 1% of the extra amount for each month it stays in. Check CRA My Account and ask your bank how to fix it.</div>`
        : near ? `<div class="gtf-warn near">${left<=0?'Your room is full.':'Getting close to your room.'} Check CRA My Account before your next deposit.</div>` : ''}
      <button type="button" class="gtf-link" onclick="groveTfsaRoomEdit()">Update my room</button>`;
  } else {
    const prev = room ? groveFmt(room.amt) : '';
    top = `${stale?`<div class="gtf-warn near">You saved ${groveFmt(stale.amt)} of room in ${escHtml(String(stale.y))}. CRA adds new room every January 1, so update it from CRA My Account.</div>`:''}
      <p class="gtf-ask"><b>How much TFSA room do you have?</b> Find it in <a href="${GROVE_TFSA_ROOM_URL}" target="_blank" rel="noopener">CRA My Account</a> under Savings and pension plans, then TFSA. If you already put money in this year, take that off first.</p>
      <form class="gtf-form" onsubmit="groveTfsaRoomSave();return false" novalidate>
        <label for="gtf-room-in">Room left today</label>
        <div class="gtf-row"><span class="gtf-dollar" aria-hidden="true">$</span><input id="gtf-room-in" type="text" inputmode="decimal" autocomplete="off" placeholder="7,000" value="${prev?String(Math.round(room.amt)):''}" aria-describedby="gtf-room-err"><button type="submit" class="gtf-save">Save</button>${room?`<button type="button" class="gtf-cancel" onclick="groveTfsaRoomCancel()">Cancel</button>`:''}</div>
        <div class="gtf-err" id="gtf-room-err" role="alert"></div>
      </form>
      ${addedYr>0 ? `<div class="gtf-sub">You've added ${groveFmt(addedYr)} here since ${groveTfsaDay(yr.since)||'you started'}.${lim && addedYr>lim?` That's more than the ${groveFmt(lim)} limit for ${y}, which is fine only if you have unused room from past years.`:''}</div>` : ''}`;
  }
  const gain=value-contrib;
  const growth = contrib>0 || value>0 ? (gain>=0
      ? `<div class="gtf-line"><span>Tax-free growth so far</span><b class="up">+${groveFmt(gain)}</b></div><div class="gtf-note">What it's worth minus what you put in. No tax on this growth while it stays in your TFSA.</div>`
      : `<div class="gtf-line"><span>Change so far</span><b class="down">${groveFmt(gain)}</b></div><div class="gtf-note">What it's worth minus what you put in. Prices go up and down.</div>`) : '';
  const html = `<div class="gtf-head"><span class="gtf-title">TFSA room</span><span class="gtf-chip">${chip}</span></div>
    ${top}
    ${growth}
    <div class="gtf-line gtf-jan"><span>Took money out this year? It comes back as new room on January 1, ${y+1}.</span></div>
    <details class="gtf-more"><summary>How TFSA room works</summary>
      <ul>
        ${lim?`<li>You get new room every January 1. The limit is ${groveFmt(lim)} for ${y}${nextLim?` and ${groveFmt(nextLim)} for ${y+1}`:''}.</li>`:`<li>You get new room every January 1. Check CRA for this year's amount.</li>`}
        <li>Room you don't use carries forward to later years.</li>
        ${GROVE_TFSA_TOTAL[y]?`<li>If you were 18 or older and lived in Canada every year since 2009, your total room is ${groveFmt(GROVE_TFSA_TOTAL[y])} through ${y}${GROVE_TFSA_TOTAL[y+1]?`, and ${groveFmt(GROVE_TFSA_TOTAL[y+1])} on January 1, ${y+1}`:''}. That total counts no deposits or withdrawals.</li>`:''}
        <li>Money you take out comes back as room on January 1 of the next year. Putting it back in the same year uses room.</li>
        <li>If you go over, CRA charges a tax of 1% of the extra amount for each month it stays in.</li>
        <li>Qualisight counts what you add to TFSA holdings here. It can't see cash, withdrawals or accounts you haven't added. CRA My Account and your bank have the exact numbers.</li>
      </ul>
      ${room&&!editing?`<button type="button" class="gtf-link" onclick="groveTfsaRoomClear()">Remove my saved room</button>`:''}
      <a class="gtf-src" href="${GROVE_TFSA_SRC}" target="_blank" rel="noopener">Source: CRA, checked Dec 2026</a>
    </details>`;
  if(el.dataset.html===html) return;
  const d=el.querySelector('details.gtf-more'), wasOpen=!!(d && d.open);
  el.innerHTML=html; el.dataset.html=html;
  if(wasOpen){ const d2=el.querySelector('details.gtf-more'); if(d2) d2.open=true; }
}
function groveTfsaRerender(){ try{ const t=(_grove.tot||groveTotals()).tfsa; const el=document.getElementById('gp-tfsa-room'); if(el) el.dataset.html=''; groveTfsaRender(t); }catch(e){} }
function groveTfsaRoomSave(){
  if(window._lpSandbox) return;
  const inp=document.getElementById('gtf-room-in'), err=document.getElementById('gtf-room-err'); if(!inp) return;
  const raw=String(inp.value||'').replace(/[$,\s]/g,''), n=Number(raw);
  let msg='';
  if(raw==='' || !/^-?(\d+\.?\d*|\.\d+)$/.test(raw) || !isFinite(n)) msg='Type your room as a number, like 7000.';
  else if(n<0) msg='Room can\'t be below $0. If you think you went over, type 0 and check CRA My Account.';
  else if(n>1000000) msg='That looks too big. Check the number in CRA My Account.';
  if(msg){ if(err) err.textContent=msg; inp.setAttribute('aria-invalid','true'); try{ inp.focus(); }catch(e){} return; }
  try{
    const tot=_grove.tot||groveTotals();
    if(!state.grove) state.grove={ history:{}, badges:[], levels:{}, plan:{} };
    state.grove.tfsaRoom={ amt:Math.round(n*100)/100, at:groveTfsaToday(), y:new Date().getFullYear(), base:Math.round((+tot.tfsa.contrib||0)*100)/100 };
    _grove.tfsaEdit=false;
    try{ inp.blur(); }catch(e){}
    groveTfsaRerender();
    if(!currentUser?.isDemo) save();
    if(typeof showToast==='function') showToast('<strong>TFSA room saved.</strong> Update it any time from CRA My Account.');
  }catch(e){ if(err) err.textContent='Could not save that. Please try again.'; }
}
function groveTfsaRoomEdit(){
  if(window._lpSandbox) return;
  _grove.tfsaEdit=true; groveTfsaRerender();
  try{ const i=document.getElementById('gtf-room-in'); if(i){ i.focus(); i.select(); } }catch(e){}
}
function groveTfsaRoomCancel(){
  _grove.tfsaEdit=false;
  try{ const a=document.activeElement; if(a && a.blur) a.blur(); }catch(e){}
  groveTfsaRerender();
}
function groveTfsaRoomClear(){
  if(window._lpSandbox) return;
  try{ if(state.grove) delete state.grove.tfsaRoom; }catch(e){}
  _grove.tfsaEdit=false; groveTfsaRerender();
  if(!currentUser?.isDemo) save();
}
function groveUpdateText(tot){
  const g=state.grove;
  groveRefreshMoods();
  Object.values(_grove.plots).forEach(P=>{
    const p=P.def, t=tot[p.id], gain=t.value-t.contrib, plan=g.plan[p.id] ?? p.defPlan;
    document.getElementById(`gp-${p.id}-c`).textContent = groveFmt(t.contrib);
    document.getElementById(`gp-${p.id}-v`).innerHTML = groveFmt(t.value) + (gain>0.5?`<small>+${groveFmt(gain)}</small>`:'');
    document.getElementById(`gp-${p.id}-mo`).textContent = groveFmt(plan);
    const left = (target)=> Math.max(0,target-t.contrib);
    const months = (target)=> left(target)<=0 ? 0 : plan>0 ? Math.ceil(left(target)/plan) : Infinity;
    let lvlHtml, next, pct, proj;
    if(p.kind==='house'){
      const si=groveStage(p,t.contrib), nxt=p.stages[si+1];
      pct=Math.min(100,t.contrib/GROVE_FHSA_GOAL*100);
      lvlHtml=`<b>${Math.round(pct)}%</b> of $40,000`;
      next = nxt ? `${groveFmt(left(nxt[0]*GROVE_FHSA_GOAL))} to "${nxt[1].toLowerCase()}"` : 'House complete. You hit the lifetime limit.';
      const m=months(GROVE_FHSA_GOAL);
      proj = m===0 ? 'Fully built.' : m===Infinity ? 'Set a monthly amount to see when your house is done.' : `House done in <b>${groveDur(m)}</b> at this pace. The annual limit is $8,000.`;
    } else {
      const li=groveLevel(t.contrib), lo=li?GROVE_MILESTONES[li-1]:0, hi=GROVE_MILESTONES[li];
      lvlHtml=`Level ${li+1}: <b>${p.levels[li]}</b>`;
      next = hi ? `${groveFmt(hi-t.contrib)} to ${p.levels[li+1].toLowerCase()}` : 'Fully grown';
      pct = hi ? (t.contrib-lo)/(hi-lo)*100 : 100;
      const m=months(hi||0);
      proj = !hi ? 'Fully grown.' : m===Infinity ? 'Set a monthly amount to see when it grows next.' : `${p.levels[li+1]} in <b>${groveDur(m)}</b> at this pace.`;
    }
    // the honest speed-up: show how much sooner the next level comes with a bit more each month
    { const bump=100, tgt = p.kind==='house' ? GROVE_FHSA_GOAL : (GROVE_MILESTONES[groveLevel(t.contrib)]||0), lft=Math.max(0,tgt-t.contrib);
      const capOk = p.kind!=='house' || plan+bump <= 8000/12;
      if(lft>0 && capOk){ const m1=plan>0?Math.ceil(lft/plan):Infinity, m2=Math.ceil(lft/(plan+bump));
        if(m1===Infinity) proj+=` <span class="grove-boost">Even ${groveFmt(bump)} a month gets you there in <b>${groveDur(m2)}</b>.</span>`;
        else if(m1-m2>=1) proj+=` <span class="grove-boost">Add ${groveFmt(bump)} more a month and you're there <b>${groveDur(m1-m2)} sooner</b>.</span>`; } }
    document.getElementById(`gp-${p.id}-lvl`).innerHTML=lvlHtml;
    { const st=document.getElementById(`gp-${p.id}-steps`), un=document.getElementById(`gp-${p.id}-unlock`);
      const house=p.kind==='house', names=house?p.stages.map(x=>x[1]):p.levels, at=house?p.stages.map(x=>x[0]*GROVE_FHSA_GOAL):[0].concat(GROVE_MILESTONES);
      const li=house?groveStage(p,t.contrib):groveLevel(t.contrib), nx=li+1<names.length?li+1:-1;
      const what=i=>{ const u=p.unlocks&&p.unlocks[i]; const x=u||names[i]; return x.charAt(0).toUpperCase()+x.slice(1); };
      if(st) st.innerHTML=names.map((nm,i)=>`<i class="${i<li?'done':i===li?'now':''}" title="${house?'':'Level '+(i+1)+': '}${escHtml(nm)}${i?' at '+groveFmt(at[i]):''}"></i>`).join('');
      if(un) un.innerHTML = nx>0 ? `<span>Next unlock</span><b>${escHtml(what(nx))}</b><em>at ${groveFmt(at[nx])} put in</em>`
        : `<span>All unlocked</span><b>${house?'Your down payment is ready':p.kind==='field'?'Your homestead is complete':'Fully grown'}</b><em>${p.kind==='field'?'Gains keep turning the wheat gold':house?'You reached $40,000':'Keep adding to grow your gains'}</em>`; }
    if(p.id==='metals'){
      const gv=t.byMetal.gold.value, li=grovePigLevel(gv), nxt=GROVE_PIG_LEVELS[li+1];
      const ozs=Object.entries(t.byMetal).filter(([,x])=>x.oz>0).map(([m,x])=>`${x.oz.toFixed(x.oz<10?2:1)} oz ${m}`).join(' · ');
      document.getElementById('gp-metals-desc').innerHTML = `${ozs||'No metals yet'} · Gold pig: <b class="grove-pig-name">${li<0?'needs gold':GROVE_PIG_LEVELS[li][1]}</b>${li>=0&&nxt?` · ${groveFmt(nxt[0]-gv)} more gold to ${nxt[1].toLowerCase()}`:''}`;
    }
    if(p.id==='crypto'){
      const list=Object.entries(t.coins).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k} ${groveFmt(v)}`).join(' · ');
      document.getElementById('gp-crypto-desc').textContent = list || p.desc;
    }
    if(p.id==='tfsa'){ try{ groveTfsaRender(t); }catch(e){ console.error('tfsa room', e); } }
    document.getElementById(`gp-${p.id}-next`).textContent=next;
    document.getElementById(`gp-${p.id}-bar`).style.width=Math.max(0,Math.min(100,pct)).toFixed(1)+'%';
    document.getElementById(`gp-${p.id}-proj`).innerHTML=proj;
    document.getElementById(`gp-${p.id}-stage`).setAttribute('aria-label', `${p.tag}: ${lvlHtml.replace(/<[^>]+>/g,'')}, ${groveFmt(t.contrib)} put in`);
    const cta=document.getElementById(`gp-${p.id}-cta`);
    const html = p.id==='crypto' ? `<button class="grove-btn" onclick="groveAddCrypto()">+ Add crypto</button>`
      : p.id==='metals' ? `<button class="grove-btn" onclick="groveAddMetal()">+ Add gold, silver or platinum</button>`
      : (t.has && t.firstId) ? `<button class="grove-btn" onclick="addHoldingToAccount('${t.firstId}')">+ Add to ${p.tag}</button>`
      : `<button class="grove-btn" onclick="groveAddAccount('${p.accTypes[0]}')">Open ${p.tag==='TFSA'?'a':'an'} ${p.tag} plot</button>`;
    if(cta.dataset.html!==html){ cta.innerHTML=html; cta.dataset.html=html; }
  });
  groveNearRender(); groveSinceRender();
}
function groveDemoAdvance(months){
  if(!currentUser?.isDemo) return;
  const g=state.grove, accounts=state.accounts||[];
  let added=0, downs=0, lastR=0;
  groveSimInit();
  const mv=()=>state.portfolio.reduce((x,h)=>x+h.price*h.shares,0);
  for(let m=0;m<months;m++){
    _grove.past.push({ offset:_grove.offset, simDay:_grove.simDay, reg:{..._grove.sim.reg}, port:state.portfolio.map(h=>({...h, marks:(h.marks||[]).map(k=>k.slice())})), grove:JSON.parse(JSON.stringify(state.grove)) });
    if(_grove.past.length>120) _grove.past.shift();
    _grove.offset++;
    const before=mv();
    for(let d=0; d<21; d++) groveSimDay();         // a month of trading, each asset at its own volatility
    const r=before>0 ? mv()/before-1 : 0; lastR=r; if(r<0) downs++;
    GROVE_PLOTS.forEach(p=>{
      const amt = g.plan[p.id] ?? p.defPlan;
      const hs = state.portfolio.filter(h=>groveHoldingPlot(h)===p.id); if(!hs.length) return;
      if(amt>0){
        const h=hs[0], newShares=amt/h.price;
        h.cost=(h.cost*h.shares+amt)/(h.shares+newShares); h.shares+=newShares; added+=amt;
      }
    });
    renderGrove(); // record the month so streaks and badges count
  }
  const msg=document.getElementById('grove-time-msg');
  if(msg){
    const pct=(lastR*100).toFixed(1);
    msg.innerHTML = months>1
      ? `<b>One year later.</b> You added ${groveFmt(added)}. Your holdings had ${downs} down month${downs===1?'':'s'} out of 12, and your grove kept growing through every one.`
      : lastR>=0 ? `<span class="grove-chip up">Holdings +${pct}%</span> Good month. You added <b>${groveFmt(added)}</b> and the gold grew on top.`
                 : `<span class="grove-chip down">Holdings ${pct}%</span> Down month. The gold faded a little, but everything you built is still standing${added?` and your ${groveFmt(added)} still went in`:''}.`;
  }
  renderPortfolio(); renderAllocator();
}
function groveDemoRewind(months){
  if(!currentUser?.isDemo || !_grove.past.length) return;
  let snap=null;
  for(let i=0;i<months && _grove.past.length;i++) snap=_grove.past.pop();
  if(!snap) return;
  _grove.offset=snap.offset; state.portfolio=snap.port; state.grove=snap.grove;
  if(snap.simDay!=null && _grove.sim){ _grove.simDay=snap.simDay; _grove.sim.reg={...snap.reg}; }
  const d=groveNow();
  const msg=document.getElementById('grove-time-msg');
  if(msg) msg.innerHTML=`<b>Rewound to ${GROVE_MONTHS[d.getMonth()]} ${d.getFullYear()}.</b> Everything is back the way it was then. Move forward again to see a different market play out.`;
  renderPortfolio(); renderAllocator();
}
function groveTimeButtons(){
  const n=_grove.past.length;
  const b1=document.getElementById('grove-back1'), b12=document.getElementById('grove-back12');
  if(b1) b1.disabled=!n; if(b12) b12.disabled=!n;
}
function groveDemoAuto(){
  const b=document.getElementById('grove-auto'); if(!b) return;
  const on=b.getAttribute('aria-pressed')!=='true';
  b.setAttribute('aria-pressed',on); b.textContent=on?'Autopilot on':'Autopilot';
  clearInterval(_grove.autoT);
  if(on) _grove.autoT=setInterval(()=>{
    const page=document.getElementById('page-investments');
    if(!currentUser?.isDemo || !page || page.offsetParent===null){ clearInterval(_grove.autoT); return; }
    groveDemoAdvance(1);
  },1500);
}
function groveAddCrypto(){
  const acc=(state.accounts||[]).find(a=>groveAccountPlot(a).id==='taxable');
  if(!acc){ groveAddAccount('Cash'); if(typeof showToast==='function') showToast('<strong>Add a taxable account first.</strong> Crypto lives in a taxable account.'); return; }
  addHoldingToAccount(acc.id);
  setTimeout(()=>{ const t=document.getElementById('p-type'); if(t) t.value='Crypto'; const tk=document.getElementById('p-ticker'); if(tk){ tk.placeholder='e.g. BTC, ETH, SOL, XRP'; tk.focus(); } },0);
}
function groveAddMetal(){
  if(!state.accounts) state.accounts=[];
  let acc=state.accounts.find(a=>a.type==='Gold');
  if(!acc){ acc={id:'acc-metal-'+Date.now(), type:'Gold', name:'Precious metals', holdings:[]}; state.accounts.push(acc); save(); renderAllocator(); }
  addHoldingToAccount(acc.id);
}
function groveAddGold(){ groveAddMetal(); }
// Holding types follow the account: TFSA, RRSP and FHSA take stocks, ETFs and bonds; taxable accounts can also hold Bitcoin.
const GROVE_REGISTERED = ['TFSA','RRSP','FHSA'];
function groveSyncTypeOptions(){
  const accSel=document.getElementById('p-account'), typeSel=document.getElementById('p-type'); if(!accSel||!typeSel) return;
  const acc=(state.accounts||[]).find(a=>a.id===accSel.value);
  const reg = acc && GROVE_REGISTERED.includes(acc.type);
  const gold = acc && acc.type==='Gold';
  groveGoldFormMode(gold);
  const wallet = acc && acc.type==='Crypto';
  const opts = gold ? ['Gold'] : wallet ? ['Crypto'] : ['Stocks','ETF','Bond'];
  const keep = opts.includes(typeSel.value) ? typeSel.value : 'Stocks';
  typeSel.innerHTML = opts.map(o=>`<option value="${o}">${o==='Crypto'?'Crypto (BTC, ETH, SOL...)':o==='Gold'?'Precious metal':o}</option>`).join('');
  typeSel.value = keep;
}
document.addEventListener('change', e=>{ if(e.target && e.target.id==='p-account') groveSyncTypeOptions(); });
// The same holding form handles physical gold: description, weight with a unit, total paid, and an optional gold price.
function groveGoldFormMode(on){
  const set=(id,txt,ph)=>{ const el=document.getElementById(id); if(!el) return; const lab=el.closest('.form-group')?.querySelector('label'); if(lab){ if(!lab.dataset.orig) lab.dataset.orig=lab.innerHTML; lab.innerHTML = on ? txt : lab.dataset.orig; } if(ph!==undefined){ if(el.dataset.ph===undefined) el.dataset.ph=el.placeholder; el.placeholder = on ? ph : el.dataset.ph; } };
  set('p-ticker','Metal and description','e.g. 1 oz Maple Leaf, 10 oz silver bar');
  set('p-shares','Weight','e.g. 1');
  set('p-cost','Total you paid ($)','e.g. 3200');
  set('p-price','Price per oz today ($) <span style="color:var(--muted);font-weight:400">optional</span>','Leave blank to use what you paid');
  const metal=document.getElementById('p-metal'); if(metal) metal.style.display = on ? '' : 'none';
  const unit=document.getElementById('p-unit'); if(unit) unit.style.display = on ? '' : 'none';
  const tgt=document.getElementById('p-target-pct')?.closest('.form-group'); if(tgt) tgt.style.display = on ? 'none' : '';
  const typ=document.getElementById('p-type')?.closest('.form-group'); if(typ) typ.style.display = on ? 'none' : '';
}
function groveAddAccount(type){ addAccount(); const s=document.getElementById('ac-type'); if(s) s.value=type; }

function groveSize(){
  const dpr=Math.min(1.5,window.devicePixelRatio||1);
  Object.values(_grove.plots).forEach(P=>{ const r=P.cv.getBoundingClientRect(); if(!r.width) return; P.w=r.width; P.h=r.height; P.cv.width=Math.round(r.width*dpr); P.cv.height=Math.round(r.height*dpr); P.ctx.setTransform(dpr,0,0,dpr,0,0); });
}
// Phones fire resize while scrolling (the address bar hides and shows). Only resize canvases when the width really changes.
let _groveW = window.innerWidth;
document.addEventListener('scroll', ()=>{ _grove.scrollHold = performance.now()+200; }, {passive:true, capture:true});
window.addEventListener('resize', ()=>{ if(Math.abs(window.innerWidth-_groveW)<2) return; _groveW=window.innerWidth; groveSize(); });


function groveStart(){ if(!_grove.raf) _grove.raf=requestAnimationFrame(groveFrame); }
function groveFrame(ms){
  _grove.raf=null;
  const page=document.getElementById('page-investments');
  if(!page || page.offsetParent===null){ _grove.prevCrypto=null; return; } // stop while the page is hidden; renderGrove restarts it (and a new visit gets a new mecha roll)
  _grove.raf=requestAnimationFrame(groveFrame);
  const scrolling = _grove.scrollHold && ms < _grove.scrollHold;
  if(document.hidden || ms-(_grove.last||0) < (scrolling ? 66 : 33)) return; // 30fps normally, a lighter 15fps while scrolling
  if(page.classList.contains('page-locked') && _grove.drawnOnce) return; // locked behind the paywall: one still frame
  _grove.last=ms;
  const t=ms/1000, tot=_grove.tot||{};
  _grove.ph = grovePhase(); _grove.composed = false; _grove.warmed = false;
  if(_grove.focusP){ // focus mode: only the big scene draws
    const F=_grove.focusP; let d=tot[F.def.id]||{contrib:0,value:0};
    if(F.tl) d=groveTLFrame(F,t);
    const kk=groveReduce?1:F.tl?0.25:F.slow?0.028:0.07; if(F.slow && Math.abs(d.contrib-F.disp)<1) F.slow=false;
    if(F.w){ F.disp+=(d.contrib-F.disp)*kk; F.dispGain+=(Math.max(0,d.value-d.contrib)-F.dispGain)*kk;
      F.pulse*=0.94; F.flash*=0.96; F.cam=(F.cam||0)+(((F.camT||0)+(groveReduce?0:Math.sin(t*0.12)*0.35))-(F.cam||0))*0.06;
      groveDrawPlot(F,t); }
    _grove.drawnOnce=true; return;
  }
  Object.values(_grove.plots).forEach(P=>{
    if(P.visible===false){ if(P.back || _grove.warmed) return; _grove.warmed=true; } // skip plots scrolled off screen (but build each one's scenery once, one per frame)
    if(!P.w){ groveSize(); if(!P.w) return; }
    const d=tot[P.def.id]||{contrib:0,value:0};
    P.disp += (d.contrib-P.disp)*(groveReduce?1:0.07);
    P.dispGain += (Math.max(0,d.value-d.contrib)-P.dispGain)*(groveReduce?1:0.07);
    P.pulse*=0.94; P.flash*=0.96;
    P.cam = (P.cam||0) + (((P.camT||0) + (groveReduce?0:Math.sin(t*0.12+P.def.id.length)*0.35)) - (P.cam||0))*0.06;
    groveDrawPlot(P,t);
  });
  _grove.drawnOnce = true;
}

// ── drawing ──
function groveSnow(P,t){
  if(groveSeason(groveSceneMonth())!=='winter'||groveReduce) return;
  const {ctx,w,h}=P; ctx.fillStyle='rgba(232,237,248,0.7)'; ctx.beginPath();
  for(let i=0;i<30;i++){ const sp=18+groveRand(i)*22, x=(groveRand(i+3)*w+Math.sin(t*0.8+i)*10+w)%w, y=(t*sp+groveRand(i+7)*h)%h, r=1+groveRand(i+9)*1.4; ctx.moveTo(x+r,y); ctx.arc(x,y,r,0,Math.PI*2); }
  ctx.fill();
}
function groveEmpty(P,label){
  const {ctx,w,h}=P; ctx.setLineDash([4,5]); ctx.strokeStyle=groveHexA(P.def.color,0.4); ctx.strokeRect(w/2-60,h-24-70,120,70); ctx.setLineDash([]);
  ctx.fillStyle='#97a2b8'; ctx.font='500 12px Geist, Inter, sans-serif'; ctx.textAlign='center'; ctx.fillText(label,w/2,h-24-30);
}
function groveTree(P,t){
  const {ctx,w,h}=P, c=P.disp, s=Math.min(groveGrowth(c), groveGrowth(25000));
  const gainRatio=Math.min(1,P.dispGain/Math.max(500,c*0.25));
  const season=groveScene(P,gainRatio,t);
  if(c<1 && !(_grove.tot||{})[P.def.id]?.has){ groveEmpty(P,'Plant your first dollar'); return; }
  const base=h-24, li=groveLevel(c), cx=w/2, L=groveLight(P), nn=groveNight();
  const lvLo=li?GROVE_MILESTONES[li-1]:0, lvHi=GROVE_MILESTONES[li], lvQ=lvHi?Math.min(1,Math.max(0,(c-lvLo)/(lvHi-lvLo))):1;
  const seasonPal={summer:['#14532d','#1f7a45','#3cc472'], spring:['#1f7a45','#2fa760','#6ee7a0'], autumn:['#9a3412','#d9480f','#f59e0b'], winter:null}[season];
  const isOther = P.def.id!=='tfsa';
  const shake=Math.max(0,1-groveSince(P,t,'tapT')/1.4), gw=groveReduce?0:0.5-0.5*Math.cos(t*0.23), gust=gw*gw*(3-2*gw)*0.7; // wind eases in and out
  const lit=GROVE_PHASE[_grove.ph||'day']||GROVE_PHASE.day;
  // a soft grow animation when the tree reaches a new level
  if(P.treeLi==null || li<P.treeLi) P.treeLi=li; else if(li>P.treeLi){ P.treeLi=li; if(!groveReduce) P.growT=t; }
  const gT=groveSince(P,t,'growT'), grow=(gT<0||groveReduce)?0:Math.max(0,1-gT/1.8);

  // distant hills
  ctx.fillStyle='rgba(74,222,128,0.05)';
  ctx.beginPath(); ctx.moveTo(0,base); ctx.quadraticCurveTo(w*0.25,base-46,w*0.55,base-18); ctx.quadraticCurveTo(w*0.8,base-44,w,base-22); ctx.lineTo(w,base); ctx.closePath(); ctx.fill();
  const leafCol=(k)=>seasonPal?groveMix(seasonPal[k],'#05070b',0.12+nn*0.45):groveMix('#94a3b8','#05070b',0.2+nn*0.45);
  // Forest: a treeline fills the hills behind
  if(!isOther && li>=8){
    for(let r=0;r<2;r++) for(let i=0;i<13;i++){ const x=(i+0.5)/13*w+(groveRand(i*7+r*91)-0.5)*w*0.05; if(Math.abs(x-cx)<w*0.12) continue;
      const yb=base-6-r*14-Math.sin(x/w*Math.PI)*8, rr=((r?9:12)+groveRand(i+r*50)*7)*Math.max(0.9,h/300);
      ctx.globalAlpha=r?0.55:0.8; ctx.fillStyle=groveMix('#3b2a1c','#05070b',0.3+nn*0.4); ctx.fillRect(x-1,yb-rr,2,rr);
      ctx.fillStyle=leafCol(0); ctx.beginPath(); ctx.arc(x,yb-rr*1.4,rr,0,Math.PI*2); ctx.arc(x-rr*0.6,yb-rr*1.0,rr*0.7,0,Math.PI*2); ctx.arc(x+rr*0.6,yb-rr*1.0,rr*0.7,0,Math.PI*2); ctx.fill(); }
    ctx.globalAlpha=1;
  }
  // a grassy rise under the tree, for depth
  if(!isOther && li>=2){ const gc=season==='winter'?'#cbd5e1':season==='autumn'?'#5b5326':'#1f5f36';
    const gr=ctx.createLinearGradient(0,base-14,0,base+6); gr.addColorStop(0,groveMix(gc,'#05070b',0.15+nn*0.45)); gr.addColorStop(1,groveMix(gc,'#05070b',0.45+nn*0.4));
    ctx.fillStyle=gr; ctx.beginPath(); ctx.ellipse(cx,base+10,w*0.36,18+Math.min(1,li/6)*6,0,Math.PI,0); ctx.fill(); }
  // Grove: two more trees grow beside yours
  const comp=[];
  if(!isOther && li>=7){ const gk = li>=8 ? 1 : 0.55+0.45*lvQ;
    [[w*0.12,0.95],[w*0.88,0.85]].forEach(([x,k],i)=>{ const sc=gk*k*Math.max(0.8,h/150), th=24*sc, r=13*sc, yb=base-2;
      ctx.fillStyle='rgba(0,0,0,0.22)'; ctx.beginPath(); ctx.ellipse(x,yb+1,r*1.3,3.5,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle=groveMix('#5d4430','#05070b',nn*0.4); ctx.beginPath(); ctx.moveTo(x-3.5*sc,yb); ctx.lineTo(x-1.8*sc,yb-th); ctx.lineTo(x+1.8*sc,yb-th); ctx.lineTo(x+3.5*sc,yb); ctx.closePath(); ctx.fill();
      ctx.strokeStyle=groveMix('#5d4430','#05070b',nn*0.4); ctx.lineWidth=2*sc; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x,yb-th*0.7); ctx.lineTo(x-r*0.7,yb-th-r*0.4); ctx.moveTo(x,yb-th*0.8); ctx.lineTo(x+r*0.6,yb-th-r*0.5); ctx.stroke();
      if(seasonPal){ const cy=yb-th-r*0.5, blobs=[[0,-r*0.5,1],[-r*0.75,0,0.8],[r*0.75,0,0.8],[-r*0.3,r*0.25,0.75],[r*0.35,r*0.2,0.7]];
        ctx.fillStyle=leafCol(0); ctx.beginPath(); blobs.forEach(([dx,dy,k2])=>{ ctx.moveTo(x+dx-L*2+r*k2,cy+dy+2); ctx.arc(x+dx-L*2,cy+dy+2,r*k2,0,Math.PI*2); }); ctx.fill();
        ctx.fillStyle=leafCol(1); ctx.beginPath(); blobs.forEach(([dx,dy,k2])=>{ ctx.moveTo(x+dx+r*k2*0.88,cy+dy); ctx.arc(x+dx,cy+dy,r*k2*0.88,0,Math.PI*2); }); ctx.fill();
        ctx.globalAlpha=0.8; ctx.fillStyle=leafCol(2); ctx.beginPath(); blobs.slice(0,3).forEach(([dx,dy,k2])=>{ ctx.moveTo(x+dx+L*r*0.3+r*k2*0.4,cy+dy-r*0.3); ctx.arc(x+dx+L*r*0.3,cy+dy-r*0.3,r*k2*0.4,0,Math.PI*2); }); ctx.fill(); ctx.globalAlpha=1;
        comp.push([x,cy-r*0.2]); }
      else { ctx.fillStyle='rgba(232,237,248,0.85)'; ctx.beginPath(); ctx.ellipse(x,yb-th-r*0.4,r*0.7,2.4,0,0,Math.PI*2); ctx.fill(); comp.push([x,yb-th]); }
    });
  }

  // soft shadow under the canopy
  const spread = 20 + s*w*0.28;
  ctx.fillStyle='rgba(0,0,0,0.28)'; ctx.beginPath(); ctx.ellipse(cx-L*spread*0.18,base+2,spread,6,0,0,Math.PI*2); ctx.fill();

  // branches: tapered, curved, darker at the trunk
  const depthF=Math.max(1,Math.min(8,1+s*8.4)), depth=Math.floor(depthF), part=depth>=8?0:depthF-depth; // every dollar grows new twigs between full levels
  let trunk=Math.min(16+s*h*0.25, (h-50)/3.6); const tips=[], nodes=[], segs=[];
  { // big trees: shrink to fit so the crown never runs off the top of the scene
    const reach=trunk*(1-Math.pow(0.78,depth))/0.22 + trunk*Math.pow(0.78,depth)*0.72*part, room=base-(6+s*10)*1.7-10;
    if(reach>room) trunk*=room/reach; }
  const pop=grow>0?Math.sin((1-grow)*Math.PI*2.5)*grow*0.05:0, bounce=1+P.pulse*0.04+pop;
  (function br(x,y,len,ang,d,id){
    const sway=groveReduce?0:(Math.sin(t*1.25-d*0.5+id*0.35)*0.011+gust*0.004)*(depth-d+1)*(1+gust*0.6) + Math.sin(t*24+id)*0.05*shake*(depth-d+1)/Math.max(1,depth)*2.4;
    const a=ang+sway, x2=x+Math.cos(a)*len*bounce, y2=y+Math.sin(a)*len*bounce;
    const bend=(groveRand(id+500)-0.5)*len*0.25;
    segs.push({x,y,x2,y2,mx:(x+x2)/2+Math.cos(a+Math.PI/2)*bend,my:(y+y2)/2+Math.sin(a+Math.PI/2)*bend,d,id});
    if(d<=2) nodes.push([x2,y2,id]);
    if(d<=1){
      if(part>0.03 && d===1){ // new growth: twigs that lengthen with every contribution, and leaves that move out to them
        tips.push([x2,y2,id,1-part*0.85]);
        const q1=groveRand(id*2+7), q2=groveRand(id*2+11);
        [[a-0.3-q1*0.3,id*2],[a+0.3+q2*0.3,id*2+1]].forEach(([aa,iid])=>{ const l2=len*0.72*part, x3=x2+Math.cos(aa)*l2*bounce, y3=y2+Math.sin(aa)*l2*bounce;
          segs.push({x:x2,y:y2,x2:x3,y2:y3,mx:(x2+x3)/2,my:(y2+y3)/2,d:0.25+0.6*part,id:iid}); tips.push([x3,y3,iid,0.25+0.75*part]); });
      } else tips.push([x2,y2,id]);
      return;
    }
    const r1=groveRand(id*2+7), r2=groveRand(id*2+11), ua=a+(-Math.PI/2-ang)*0.12;
    br(x2,y2,len*(0.7+r1*0.1),ua-0.3-r1*0.3,d-1,id*2);
    br(x2,y2,len*(0.7+r2*0.1),ua+0.3+r2*0.3,d-1,id*2+1);
    if(d>=4 && groveRand(id+900)<0.35) br(x2,y2,len*0.55,ua+(groveRand(id+901)-0.5)*0.4,d-2,id*2+5000);
  })(cx,base,trunk,-Math.PI/2,depth,1);
  { const lr=6+s*10; let minX=cx, maxX=cx, minY=base;
    tips.concat(nodes).forEach(([x,y])=>{ if(x<minX) minX=x; if(x>maxX) maxX=x; if(y<minY) minY=y; });
    const half=Math.max(cx-minX,maxX-cx)+lr*1.2, tall=base-minY+lr*1.3;
    const k=Math.min(1,(w*(li>=7?0.33:0.42))/Math.max(1,half),(base-58)/Math.max(1,tall));
    if(k<1){ const fx=x=>cx+(x-cx)*k, fy=y=>base-(base-y)*k;
      segs.forEach(q=>{ q.x=fx(q.x); q.y=fy(q.y); q.x2=fx(q.x2); q.y2=fy(q.y2); q.mx=fx(q.mx); q.my=fy(q.my); });
      nodes.forEach(q=>{ q[0]=fx(q[0]); q[1]=fy(q[1]); }); tips.forEach(q=>{ q[0]=fx(q[0]); q[1]=fy(q[1]); });
      trunk*=k; }
    P.treeK=k; }
  let cyT=0; for(const q of tips) cyT+=q[1]; cyT=tips.length?cyT/tips.length:base-trunk;
  if(grow>0){ const R=Math.max(50,(base-cyT)*1.3), gg=ctx.createRadialGradient(cx,cyT,0,cx,cyT,R);
    gg.addColorStop(0,`rgba(74,222,128,${0.3*grow})`); gg.addColorStop(1,'rgba(74,222,128,0)'); ctx.fillStyle=gg; ctx.fillRect(cx-R,cyT-R,R*2,R*2); }
  // roots flare at the base
  const bark=[groveMix('#4a3626','#05070b',nn*0.4),groveMix('#5d4430','#05070b',nn*0.4),groveMix('#76573d','#05070b',nn*0.4)], bw=d=>Math.max(1.1,d*(1.05+s*1.7))/2;
  if(s>0.15){ ctx.fillStyle=bark[0]; ctx.beginPath(); const rw=4+depth*1.8; ctx.moveTo(cx-rw*1.9,base); ctx.quadraticCurveTo(cx-rw*0.6,base-3,cx-rw*0.6,base-rw*1.6); ctx.lineTo(cx+rw*0.6,base-rw*1.6); ctx.quadraticCurveTo(cx+rw*0.6,base-3,cx+rw*1.9,base); ctx.closePath(); ctx.fill(); }
  // thick limbs are filled tapered shapes; thin twigs are strokes, one per bark tone and thickness
  const big=Math.max(2,depth-2.5);
  ctx.lineCap='round';
  for(let band=0;band<3;band++){ ctx.fillStyle=bark[band]; ctx.strokeStyle=bark[band]; let any=false; ctx.beginPath();
    for(const sg of segs){ const k=sg.d/depth; if(sg.d<big || (k>0.75?0:k>0.45?1:2)!==band) continue; any=true;
      const h0=bw(sg.d)*(sg.d===depth?1.25:1); groveLimb(ctx,sg,h0,sg.d<=1?h0*0.55:bw(sg.d-1)*1.05); }
    if(any) ctx.fill();
    for(let dd=0;dd<big;dd++){ let n=0; ctx.beginPath();
      for(const sg of segs){ if(sg.d>=big || sg.d<dd || sg.d>=dd+1) continue; const k=sg.d/depth; if((k>0.75?0:k>0.45?1:2)!==band) continue;
        n++; ctx.moveTo(sg.x,sg.y); ctx.quadraticCurveTo(sg.mx,sg.my,sg.x2,sg.y2); }
      if(n){ ctx.lineWidth=bw(dd+0.6)*2; ctx.stroke(); } } }
  segs.forEach(sg=>{
    if(sg.d>=depth-1 && depth>=3){ const lw=bw(sg.d)*0.56; // bark: a shadow line away from the light, a highlight toward it
      ctx.lineWidth=Math.max(0.7,lw); ctx.strokeStyle='rgba(20,12,6,0.35)'; ctx.beginPath(); ctx.moveTo(sg.x-L*lw*1.4,sg.y); ctx.quadraticCurveTo(sg.mx-L*lw*1.4,sg.my,sg.x2-L*lw*1.4,sg.y2); ctx.stroke();
      ctx.strokeStyle='rgba(255,226,180,0.16)'; ctx.beginPath(); ctx.moveTo(sg.x+L*lw*1.4,sg.y); ctx.quadraticCurveTo(sg.mx+L*lw*1.4,sg.my,sg.x2+L*lw*1.4,sg.y2); ctx.stroke(); }
  });
  if(season==='winter'){ ctx.strokeStyle='rgba(232,237,248,0.75)'; const top=Math.ceil(depth/2); // snow along the thin branches, one stroke per thickness
    for(let dd=0;dd<=top;dd++){ let n=0; ctx.beginPath();
      for(const sg of segs){ if(sg.d>top || sg.d<dd || sg.d>=dd+1) continue; n++; ctx.moveTo(sg.x,sg.y-1.2); ctx.quadraticCurveTo(sg.mx,sg.my-1.2,sg.x2,sg.y2-1.2); }
      if(n){ ctx.lineWidth=Math.max(0.8,(dd+0.5)*0.6); ctx.stroke(); } } }

  // foliage: a full crown body first, then clumps with shade, edges and light from the upper left
  const snow = season==='winter';
  const pal = snow ? ['#26323f','#3f5064','#eef4fb']
    : isOther
    ? {summer:['#b45309','#d97706','#f59e0b'], spring:['#d97706','#f59e0b','#fcd34d'], autumn:['#9a3412','#c2410c','#ea580c']}[season]
    : {summer:['#14532d','#1f7a45','#3cc472'], spring:['#1f7a45','#2fa760','#6ee7a0'], autumn:['#9a3412','#d9480f','#f59e0b']}[season];
  const lp=nn>0.15?pal.map((c2,i)=>groveMix(c2,'#05070b',nn*(i===2?0.34:0.42))):pal;
  const leafR=(6+s*10)*Math.pow(P.treeK||1,0.6);
  const clumps = tips.concat(depth>=4 ? nodes : []);
  const bob=(id)=>groveReduce?0:Math.sin(t*1.5+id)*1.1;
  // crown body: a smooth outline around every leaf clump, so a grown tree reads as one full, rounded crown
  let crown=null;
  if(depth>=4 && tips.length>6){
    let ax=0, ay=0; tips.forEach(([x,y])=>{ ax+=x; ay+=y; }); ax/=tips.length; ay/=tips.length;
    let lowY=-1e9; tips.forEach(([,y])=>{ if(y>lowY) lowY=y; });
    const N=40, rad=new Array(N).fill(0);
    clumps.forEach(([x,y,id,k])=>{ const dx=x-ax, dy=y-ay, a=Math.atan2(dy,dx), r=Math.hypot(dx,dy)+leafR*0.75*(k??1);
      for(let q=-1;q<=1;q++){ const b=((Math.round((a/(Math.PI*2))*N)+q)%N+N)%N; rad[b]=Math.max(rad[b], r*(q?0.92:1)); } });
    let sm=rad.map((r,b)=>Math.max(r*0.5,(rad[(b+N-1)%N]+r*2+rad[(b+1)%N])/4)); sm=sm.map((r,b)=>(sm[(b+N-2)%N]+sm[(b+N-1)%N]*2+r*3+sm[(b+1)%N]*2+sm[(b+2)%N])/9); const pts=sm.map((r,b)=>{ const a=b/N*Math.PI*2+(groveReduce?0:Math.sin(t*1.2+b)*0.006);
      let y=ay+Math.sin(a)*r; if(y>lowY+leafR*0.35) y=lowY+leafR*0.35+(y-lowY-leafR*0.35)*0.25;
      if(Math.sin(a)>0.15) y=Math.max(y, ay+(lowY-ay)*(0.3+0.3*Math.sin(a))*Math.min(1,Math.sin(a)*2)); return [ax+Math.cos(a)*r, y]; });
    const outline=(dx,dy,sc)=>{ ctx.beginPath(); for(let b=0;b<=N;b++){ const p0=pts[b%N], p1=pts[(b+1)%N], mx=(p0[0]+p1[0])/2, my=(p0[1]+p1[1])/2, X=v=>ax+(v-ax)*sc+dx, Y=v=>ay+(v-ay)*sc+dy;
      if(b===0) ctx.moveTo(X(mx),Y(my)); else ctx.quadraticCurveTo(X(p0[0]),Y(p0[1]),X(mx),Y(my)); } ctx.closePath(); };
    const g=ctx.createLinearGradient(ax-L*leafR*4,ay-leafR*5,ax+L*leafR*3,lowY+leafR);
    g.addColorStop(0,groveMix(pal[1],'#05070b',0.1+nn*0.35)); g.addColorStop(0.55,groveMix(pal[0],'#05070b',0.05+nn*0.35)); g.addColorStop(1,groveMix(pal[0],'#05070b',0.35+nn*0.35));
    ctx.fillStyle=g; outline(0,0,0.9); ctx.fill(); crown={ax,ay,r:Math.max(leafR*3,(lowY-ay)+leafR*3),outline};
    // inner clumps give the body texture, darker toward the bottom and away from the light
    ctx.save(); outline(0,0,0.9); ctx.clip();
    ctx.globalAlpha=0.3; ctx.fillStyle=groveMix(pal[0],'#05070b',0.25+nn*0.35); ctx.beginPath();
    segs.forEach(q=>{ if(q.d>=2 && q.d<=depth-2){ const r=leafR*(0.9+groveRand(q.id+70)*0.5); ctx.moveTo(q.x2+r,q.y2+leafR*0.4); ctx.arc(q.x2,q.y2+leafR*0.4,r,0,Math.PI*2); } }); ctx.fill();
    ctx.globalAlpha=snow?0.12:0.2; ctx.fillStyle=groveMix(pal[1],'#05070b',nn*0.3); ctx.beginPath();
    segs.forEach(q=>{ if(q.d>=2 && q.d<=depth-2 && groveRand(q.id+71)<0.6){ const r=leafR*(0.6+groveRand(q.id+72)*0.3); ctx.moveTo(q.x2+L*r*0.4+r,q.y2-r*0.3); ctx.arc(q.x2+L*r*0.4,q.y2-r*0.3,r,0,Math.PI*2); } }); ctx.fill();
    ctx.globalAlpha=1; ctx.restore();
    // a few branches still show through the lower crown
    segs.forEach(q=>{ if(q.d>=depth-2 && q.d<depth && q.y2>ay){ ctx.strokeStyle=groveMix('#4a3626','#05070b',0.2+nn*0.3); ctx.lineCap='round'; ctx.lineWidth=Math.max(1.1,q.d*(0.7+s*1.1));
      ctx.beginPath(); ctx.moveTo(q.x,q.y); ctx.quadraticCurveTo(q.mx,q.my,(q.x2+q.mx)/2,(q.y2+q.my)/2); ctx.stroke(); } });
  }
  // each layer is one path and one fill (much cheaper than a fill per clump)
  const layer=(col,fn)=>{ ctx.fillStyle=col; ctx.beginPath(); clumps.forEach(q=>{ const c=fn(q); if(c){ ctx.moveTo(c[0]+c[2],c[1]); ctx.arc(c[0],c[1],c[2],0,Math.PI*2); } }); ctx.fill(); };
  layer(lp[0],([x,y,id,k])=>[x-L*leafR*0.25,y+leafR*0.3+bob(id),leafR*(0.95+groveRand(id)*0.4)*(k??1)]);
  layer(lp[1],([x,y,id,k])=>[x,y+bob(id),leafR*(0.8+groveRand(id+1)*0.35)*(k??1)]);
  if(!snow) groveLeafEdges(ctx,clumps,lp,leafR,t);
  if(snow){ ctx.fillStyle=lp[2]; ctx.beginPath(); clumps.forEach(([x,y,id,k])=>{ if(groveRand(id+2)<0.9){ const r=leafR*(0.72+groveRand(id+3)*0.25)*(k??1), cy=y-r*0.38+bob(id);
      ctx.moveTo(x+r,cy); ctx.ellipse(x+L*r*0.1,cy,r,r*0.55,0,Math.PI,0); ctx.closePath(); } }); ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.9)'; ctx.beginPath(); clumps.forEach(([x,y,id,k])=>{ if(groveRand(id+4)<0.5){ const r=leafR*0.3*(k??1), cy=y-leafR*0.62*(k??1)+bob(id); ctx.moveTo(x+L*r+r,cy); ctx.arc(x+L*r,cy,r,0,Math.PI*2); } }); ctx.fill(); }
  else { ctx.globalAlpha=0.85; layer(lp[2],([x,y,id,k])=>groveRand(id+2)<0.7?[x+L*leafR*0.3,y-leafR*0.3+bob(id),leafR*(0.38+groveRand(id+3)*0.2)*(k??1)]:null); ctx.globalAlpha=1; }
  // sun wash: one soft gradient over the crown, warm on the side facing the sun (cool moonlight at night)
  if(crown){ const C=crown, ph=_grove.ph||'day', wa=(ph==='night'?0.12:ph==='day'?0.2:0.26)*(snow?0.5:1);
    const sg=ctx.createLinearGradient(C.ax+L*C.r,C.ay-C.r,C.ax-L*C.r*0.6,C.ay+C.r*0.5);
    sg.addColorStop(0,`rgba(${lit.warm},${wa})`); sg.addColorStop(0.55,`rgba(${lit.warm},0)`); ctx.fillStyle=sg; C.outline(0,0,0.92); ctx.fill(); }
  if(season==='spring'){ tips.forEach(([x,y,id])=>{ if(groveRand(id+40)<0.6){ ctx.fillStyle=groveRand(id+41)<0.5?'#f9a8d4':'#fce7f3'; ctx.beginPath(); ctx.arc(x+(groveRand(id+42)-0.5)*leafR*1.4,y+(groveRand(id+43)-0.5)*leafR*1.2,1.8+s*1.2,0,Math.PI*2); ctx.fill(); } }); }
  if(snow && !groveReduce){ ctx.fillStyle='rgba(232,240,250,0.85)'; // a little snow sifting off the crown
    for(let i=0;i<6;i++){ const k=(t*0.12+groveRand(i+60))%1, tp=tips[Math.floor(groveRand(i+61)*tips.length)]; if(!tp) break;
      ctx.globalAlpha=1-k; ctx.beginPath(); ctx.arc(tp[0]+Math.sin(t+i)*6,tp[1]+leafR*0.6+k*(base-tp[1])*0.6,1.3,0,Math.PI*2); ctx.fill(); } ctx.globalAlpha=1; }
  if(season==='autumn'&&!groveReduce){
    for(let i=0;i<7;i++){ const k=(t*0.16+groveRand(i))%1, tp=tips[Math.floor(groveRand(i+50)*tips.length)]; if(!tp) break;
      ctx.fillStyle=lp[1+(i%2)]; ctx.globalAlpha=1-k; ctx.beginPath(); ctx.ellipse(tp[0]+Math.sin(t*1.3+i)*16,tp[1]+k*(base-tp[1]),3.2,1.8,t*2+i,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1; }
  }

  // gold fruit for market gains (in winter, warm gold lights): enough to see the gain, never so many they hide the tree
  const fruit=Math.min(tips.length,Math.round(gainRatio*tips.length*0.3),18);
  P.geo={tips:tips.map(q=>[q[0],q[1]]), leaf:snow?'#cbd5e1':pal[1], leaf2:snow?'#e2e8f0':pal[2], fruit:fruit>0};
  if(fruit>0){ const fr=2.6+s*1.8, fp=(i,fn)=>{ const tp=tips[Math.floor(groveRand(i*13+5)*tips.length)]; fn(tp[0]+(groveRand(i)-0.5)*leafR, tp[1]+leafR*0.6+(groveReduce?0:Math.sin(t*2+i)*1.4)); };
    ctx.strokeStyle='#5d4430'; ctx.lineWidth=1; ctx.beginPath(); for(let i=0;i<fruit;i++) fp(i,(fx,fy)=>{ ctx.moveTo(fx,fy-fr); ctx.lineTo(fx+1,fy-fr-3); }); ctx.stroke();
    ctx.fillStyle='rgba(251,191,36,0.22)'; ctx.beginPath(); for(let i=0;i<fruit;i++) fp(i,(fx,fy)=>{ ctx.moveTo(fx+fr*2,fy); ctx.arc(fx,fy,fr*2,0,Math.PI*2); }); ctx.fill();
    ctx.fillStyle=groveMix('#fbbf24','#05070b',nn*0.25); ctx.beginPath(); for(let i=0;i<fruit;i++) fp(i,(fx,fy)=>{ ctx.moveTo(fx+fr,fy); ctx.arc(fx,fy,fr,0,Math.PI*2); }); ctx.fill();
    ctx.fillStyle='rgba(180,83,9,0.35)'; ctx.beginPath(); for(let i=0;i<fruit;i++) fp(i,(fx,fy)=>{ ctx.moveTo(fx+fr,fy); ctx.arc(fx,fy,fr,0.15,Math.PI-0.15); }); ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.7)'; ctx.beginPath(); for(let i=0;i<fruit;i++) fp(i,(fx,fy)=>{ ctx.moveTo(fx-fr*0.05,fy-fr*0.35); ctx.arc(fx-fr*0.35,fy-fr*0.35,fr*0.3,0,Math.PI*2); }); ctx.fill();
  }

  if(!isOther && li>=6){ const tk=segs.find(q=>q.d===depth);
    if(tk){ const [bx0,by0]=groveQPt(tk,0.42), bx=bx0+(L>0?-1:1)*Math.max(5,depth*1.3), by=by0;
      ctx.fillStyle=groveMix('#c2410c','#05070b',nn*0.45); ctx.fillRect(bx-5,by-6,10,9);
      ctx.fillStyle=groveMix('#7c2d12','#05070b',nn*0.45); ctx.beginPath(); ctx.moveTo(bx-7,by-6); ctx.lineTo(bx,by-12); ctx.lineTo(bx+7,by-6); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#1c120b'; ctx.beginPath(); ctx.arc(bx,by-2,1.8,0,Math.PI*2); ctx.fill(); ctx.fillStyle=groveMix('#a16207','#05070b',nn*0.4); ctx.fillRect(bx-0.6,by+0.5,1.2,2.5); } }
  if(!isOther && li>=8){ const tk=segs.find(q=>q.d===depth);
    const limb=segs.filter(q=>q.d===depth-1).sort((a,b)=>(L>0?a.x2-b.x2:b.x2-a.x2))[0];
    if(tk && limb){ const [px,py]=groveQPt(limb,0.9), hx=px, hy=py+4, lit=nn>0.4;
      ctx.fillStyle=groveMix('#8a6a48','#05070b',nn*0.4); ctx.fillRect(hx-22,hy,44,3.5);
      ctx.fillStyle=groveMix('#b08259','#05070b',nn*0.4); ctx.fillRect(hx-13,hy-15,26,15);
      ctx.fillStyle=groveMix('#9a3412','#05070b',nn*0.4); ctx.beginPath(); ctx.moveTo(hx-16,hy-15); ctx.lineTo(hx,hy-25); ctx.lineTo(hx+16,hy-15); ctx.closePath(); ctx.fill();
      ctx.fillStyle=lit?'rgba(253,214,140,0.95)':'rgba(150,180,210,0.7)'; ctx.fillRect(hx-8,hy-11,6,5.5); ctx.fillRect(hx+3,hy-11,6,5.5);
      if(lit){ const gl=ctx.createRadialGradient(hx,hy-8,2,hx,hy-8,38); gl.addColorStop(0,'rgba(253,214,140,0.25)'); gl.addColorStop(1,'rgba(253,214,140,0)'); ctx.fillStyle=gl; ctx.fillRect(hx-40,hy-46,80,80); }
      ctx.strokeStyle=groveMix('#c9a979','#05070b',nn*0.35); ctx.lineWidth=1; const lx=hx+14; ctx.beginPath(); ctx.moveTo(lx,hy+3); ctx.lineTo(lx+2,base-2); ctx.moveTo(lx+5,hy+3); ctx.lineTo(lx+7,base-2); ctx.stroke();
      for(let y=hy+8;y<base-3;y+=5){ ctx.beginPath(); ctx.moveTo(lx+(y-hy)/(base-hy)*2,y); ctx.lineTo(lx+5+(y-hy)/(base-hy)*2,y); ctx.stroke(); }
      // string lights from the treehouse to the other trees
      comp.forEach(([x2,y2],i)=>{ const x1=hx+(x2<hx?-20:20), y1=hy+1, sag=18, steps=9;
        ctx.strokeStyle='rgba(30,30,30,0.6)'; ctx.lineWidth=0.8; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.quadraticCurveTo((x1+x2)/2,Math.max(y1,y2)+sag,x2,y2); ctx.stroke();
        for(let j=1;j<steps;j++){ const u=j/steps, bxp=(1-u)*(1-u)*x1+2*u*(1-u)*(x1+x2)/2+u*u*x2, byp=(1-u)*(1-u)*y1+2*u*(1-u)*(Math.max(y1,y2)+sag)+u*u*y2;
          const tw=groveReduce?1:0.6+0.4*Math.sin(t*2+j+i*3), col=['253,214,140','248,113,113','134,239,172','147,197,253'][j%4];
          if(lit){ ctx.fillStyle=`rgba(${col},${0.25*tw})`; ctx.beginPath(); ctx.arc(bxp,byp+2,5,0,Math.PI*2); ctx.fill(); }
          ctx.fillStyle=`rgba(${col},${lit?0.95*tw:0.7})`; ctx.beginPath(); ctx.arc(bxp,byp+2,1.6,0,Math.PI*2); ctx.fill(); } });
    } }
  groveTreeExtras(P,t,{segs,nodes,depth,base,cx,li,season,c,L,leafR,s});
  // seedling
  if(c<120){ ctx.strokeStyle='#3cc472'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(cx,base); ctx.lineTo(cx,base-12); ctx.stroke(); ctx.fillStyle='#4ade80'; ctx.beginPath(); ctx.ellipse(cx-5,base-13,5,2.6,-0.5,0,Math.PI*2); ctx.ellipse(cx+5,base-15,5,2.6,0.5,0,Math.PI*2); ctx.fill(); }

  // grass and flowers along the ground
  if(season!=='winter'){
    ctx.strokeStyle = season==='autumn' ? 'rgba(180,140,70,0.7)' : 'rgba(60,196,114,0.75)'; ctx.lineWidth=1.2; ctx.beginPath();
    for(let i=0;i<Math.floor(w/9);i++){ const x=i*9+groveRand(i+700)*6, hh=3+groveRand(i+701)*5, sw=groveReduce?0:Math.sin(t*2+i)*1;
      ctx.moveTo(x,base); ctx.lineTo(x+sw-1.5,base-hh); ctx.moveTo(x+2,base); ctx.lineTo(x+2+sw+1.5,base-hh*0.8); }
    ctx.stroke();
    if(li>=3 && season!=='autumn'){ for(let i=0;i<Math.min(10,li*2);i++){ const x=groveRand(i+800)*w; if(Math.abs(x-cx)<16) continue;
      ctx.fillStyle=['#f9a8d4','#fde68a','#c4b5fd','#ffffff'][i%4]; ctx.beginPath(); ctx.arc(x,base-4-groveRand(i+801)*3,2.2,0,Math.PI*2); ctx.fill(); } }
  }

  // unlocks
  if(li>=4&&!groveReduce){ ctx.strokeStyle='rgba(232,237,248,0.6)'; ctx.lineWidth=1.4;
    for(let i=0;i<Math.min(4,li-3);i++){ const sp=22+groveRand(i+70)*14, x=((t*sp+groveRand(i+90)*w*3)%(w+100))-50, y=40+groveRand(i+60)*34+Math.sin(t*2+i)*4, f=Math.sin(t*9+i)*4;
      ctx.beginPath(); ctx.moveTo(x-6,y-f); ctx.quadraticCurveTo(x-3,y-2,x,y); ctx.quadraticCurveTo(x+3,y-2,x+6,y-f); ctx.stroke(); } }
  if(li>=5){ const bx=cx+spread*0.75; ctx.fillStyle='#5d4430'; ctx.fillRect(bx,base-12,30,3.5); ctx.fillRect(bx,base-19,30,2.5); ctx.fillRect(bx+2,base-9,2.5,9); ctx.fillRect(bx+25.5,base-9,2.5,9); }
  if(li>=6 && segs.length>6) groveSwing(P,t,segs,depth,base,cx,s,li>=5?cx+spread*0.75:null); // a swing tied to one low branch
  if(li>=7 && !groveReduce){
    // fireflies drift through the canopy
    for(let i=0;i<8;i++){ const fx=cx+Math.sin(t*0.6+i*1.7)*spread*0.9, fy=base-trunk-Math.cos(t*0.5+i)*trunk*0.6, a=0.4+0.6*Math.max(0,Math.sin(t*3+i*2));
      ctx.fillStyle=`rgba(253,230,138,${a})`; ctx.beginPath(); ctx.arc(fx,fy,1.6,0,Math.PI*2); ctx.fill(); }
  }
  if(!isOther && !groveReduce && tips.length && (c>=500 || grow>0)) groveTreeMotes(ctx,t,tips,leafR,gainRatio,nn,snow,grow,cx,cyT);
  groveSnow(P,t);
}

// one tapered limb as a closed shape (added to the current path); the round joint covers the fork
function groveLimb(ctx,q,h0,h1){
  let tx=q.mx-q.x, ty=q.my-q.y, l=Math.hypot(tx,ty)||1; const ax=-ty/l, ay=tx/l;
  tx=q.x2-q.mx; ty=q.y2-q.my; l=Math.hypot(tx,ty)||1; const bx=-ty/l, by=tx/l;
  tx=q.x2-q.x; ty=q.y2-q.y; l=Math.hypot(tx,ty)||1; const nx=-ty/l, ny=tx/l, hc=(h0+h1)/2;
  ctx.moveTo(q.x-ax*h0,q.y-ay*h0); ctx.quadraticCurveTo(q.mx-nx*hc,q.my-ny*hc,q.x2-bx*h1,q.y2-by*h1);
  ctx.lineTo(q.x2+bx*h1,q.y2+by*h1); ctx.quadraticCurveTo(q.mx+nx*hc,q.my+ny*hc,q.x+ax*h0,q.y+ay*h0); ctx.closePath();
  ctx.moveTo(q.x2+h1,q.y2); ctx.arc(q.x2,q.y2,h1,0,Math.PI*2);
}
// TFSA sparkle: tax-free growth drifting up as a few small leaves (fireflies after dark); never more than seven
function groveTreeMotes(ctx,t,tips,leafR,gain,nn,snow,grow,cx,cy){
  const n=Math.round(1+gain*6), night=nn>0.5;
  for(let i=0;i<n;i++){
    const k=(t*0.085+groveRand(i+1900))%1, tp=tips[Math.floor(groveRand(i+1901)*tips.length)], a=Math.sin(k*Math.PI);
    const x=tp[0]+Math.sin(t*0.8+i*2.1)*9*k, y=tp[1]-leafR*0.6-k*leafR*4;
    if(night){ ctx.fillStyle=`rgba(190,242,100,${0.2*a})`; ctx.beginPath(); ctx.arc(x,y,4,0,Math.PI*2); ctx.fill();
      ctx.fillStyle=`rgba(236,252,203,${0.85*a})`; ctx.beginPath(); ctx.arc(x,y,1.2,0,Math.PI*2); ctx.fill(); }
    else { ctx.globalAlpha=a*0.9; ctx.fillStyle=i%2?(snow?'#e2e8f0':'#86efac'):'#fde68a'; ctx.beginPath(); ctx.ellipse(x,y,2.4,1.15,t*1.6+i,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1; }
  }
  if(grow>0){ const u=1-grow; ctx.globalAlpha=grow*0.95;
    for(let i=0;i<12;i++){ const a=i/12*Math.PI*2+groveRand(i+1950)*0.5, r=leafR*(1.2+u*4.5);
      ctx.fillStyle=i%3?'#86efac':'#fde68a'; ctx.beginPath(); ctx.ellipse(cx+Math.cos(a)*r*1.4,cy+Math.sin(a)*r*0.8-u*18,2.6,1.2,a+t*2,0,Math.PI*2); ctx.fill(); }
    ctx.globalAlpha=1; }
}

// Crypto: your biggest coin rises like a moon, with your other coins orbiting it. Gains add a brighter halo and shooting stars.
const GROVE_COIN_STYLE = {
  BTC:{sym:'₿', c:['#fdba74','#f7931a','#c2410c'], ink:'#fff7ed', halo:'247,147,26'},
  ETH:{sym:'Ξ', c:['#c7d2fe','#818cf8','#4338ca'], ink:'#eef2ff', halo:'129,140,248'},
  SOL:{sym:'SOL', c:['#a78bfa','#7c3aed','#14b8a6'], ink:'#f5f3ff', halo:'139,92,246'},
  XRP:{sym:'XRP', c:['#e5e7eb','#9ca3af','#374151'], ink:'#111827', halo:'203,213,225'},
  ADA:{sym:'ADA', c:['#93c5fd','#3b82f6','#1e3a8a'], ink:'#eff6ff', halo:'59,130,246'},
  DOGE:{sym:'Ð', c:['#fde68a','#eab308','#a16207'], ink:'#422006', halo:'234,179,8'},
};
function groveCoinKey(t){ return String(t||'').toUpperCase().replace(/\.(TO|NE|V|CN|B|U)$/,'').replace(/-?(USD|CAD)$/,''); }
// Precious metals: an open vault where bars stack up, coloured by metal. The flying gold pig lives here and upgrades with your gold.
function groveDrawPig(ctx,x,y,sc,flap,lvl){
  ctx.save(); ctx.translate(x,y); ctx.scale(sc,sc);
  if(lvl>=4){ // royal cape
    ctx.fillStyle='#b91c1c'; ctx.beginPath(); ctx.moveTo(-6,-8); ctx.quadraticCurveTo(-24,-4+flap*3,-26,8); ctx.lineTo(-10,6); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle='rgba(254,243,199,0.55)'; ctx.beginPath(); ctx.moveTo(-2,-6); ctx.quadraticCurveTo(-10,-18-flap*8,4,-14-flap*10); ctx.quadraticCurveTo(4,-9,-2,-6); ctx.fill();
  ctx.fillStyle='#d97706'; [[-8,6],[-3,7],[5,7],[10,6]].forEach(([lx,ly])=>{ ctx.fillRect(lx,ly,2.6,4.5); });
  const g=ctx.createLinearGradient(0,-10,0,10); g.addColorStop(0,'#fde68a'); g.addColorStop(0.55,'#fbbf24'); g.addColorStop(1,'#d97706');
  ctx.fillStyle='rgba(251,191,36,0.18)'; ctx.beginPath(); ctx.ellipse(2,-1,24,17,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(0,0,15,10,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(13,-3,7.5,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.moveTo(10,-9); ctx.lineTo(13,-15); ctx.lineTo(16,-9); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#fcd34d'; ctx.beginPath(); ctx.ellipse(20,-1.5,3.4,2.8,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#b45309'; ctx.beginPath(); ctx.arc(19.2,-1.8,0.7,0,Math.PI*2); ctx.arc(21.2,-1.8,0.7,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#3b2a12'; ctx.beginPath(); ctx.arc(15,-5,1.1,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#d97706'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(-15,-1); ctx.bezierCurveTo(-21,-6,-17,-10,-19,-4); ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-4,-5,5,2,-0.3,0,Math.PI*2); ctx.fill();
  if(lvl>=2){ // crown
    ctx.fillStyle='#facc15'; ctx.beginPath(); ctx.moveTo(8,-10); ctx.lineTo(8,-16); ctx.lineTo(10.5,-13); ctx.lineTo(13,-18); ctx.lineTo(15.5,-13); ctx.lineTo(18,-16); ctx.lineTo(18,-10); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#ef4444'; ctx.beginPath(); ctx.arc(13,-12,1.1,0,Math.PI*2); ctx.fill(); }
  if(lvl>=3){ // treasure sack
    ctx.fillStyle='#92400e'; ctx.beginPath(); ctx.ellipse(-2,11,5,4,0,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.arc(-2,8,1.6,0,Math.PI*2); ctx.fill(); }
  ctx.fillStyle='rgba(255,251,235,0.95)'; ctx.beginPath(); ctx.moveTo(1,-7); ctx.quadraticCurveTo(-6,-22-flap*9,10,-17-flap*11); ctx.quadraticCurveTo(9,-10,1,-7); ctx.fill();
  ctx.strokeStyle='rgba(217,119,6,0.5)'; ctx.lineWidth=0.8; ctx.stroke();
  ctx.restore();
}

// ── Immersive scenery ──
// Each plot is a little world: a sky that follows your real time of day, far and mid layers that drift with parallax,
// the plot itself, then a foreground, ambient life, light and a vignette. Static layers are drawn once to offscreen
// canvases and blitted each frame, so the extra depth costs almost nothing.
const GROVE_PHASE = {
  night:{sky:['#04060c','#0a1020','#16203a'], far:'#141c30', haze:'40,60,110',  ground:['#121826','#090c13'], stars:1,    body:'moon', tint:'rgba(25,45,110,0.13)', warm:'150,175,230', dark:0.72},
  dawn: {sky:['#0b1124','#2d2547','#8a5060'], far:'#2c2742', haze:'255,170,150', ground:['#1b1d29','#0e1017'], stars:0.35, body:'sun',  tint:'rgba(255,150,130,0.05)', warm:'255,190,170', dark:0.45},
  day:  {sky:['#0d2236','#173a52','#33656f'], far:'#21414f', haze:'170,215,230', ground:['#18262a','#0d1417'], stars:0,    body:'sun',  tint:'rgba(0,0,0,0)', warm:'255,240,205', dark:0.14},
  dusk: {sky:['#0c1026','#3d2443','#bb5c3c'], far:'#35233b', haze:'255,140,90',  ground:['#1d1a22','#0f0d13'], stars:0.25, body:'sun',  tint:'rgba(255,115,60,0.07)', warm:'255,170,120', dark:0.48},
};
const GROVE_SEASON_MID = {summer:'#173c27', spring:'#1e432b', autumn:'#3d2b14', winter:'#3a4560'};
const GROVE_GRASS = {summer:'#3cc472', spring:'#86efac', autumn:'#c9a25e', winter:'#e8edf8'};
const GROVE_PAR = {far:3, mid:6, content:9, fore:15};

function groveMix(a,b,k){
  const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)), A=p(a), B=p(b);
  return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('');
}
function grovePhase(){
  if(_grove.phaseOverride) return _grove.phaseOverride;
  const d=new Date(), hr=d.getHours()+d.getMinutes()/60;
  return (hr>=21||hr<5) ? 'night' : hr<8 ? 'dawn' : hr<17 ? 'day' : 'dusk';
}
function groveNight(){ return {night:1, dusk:0.65, dawn:0.45, day:0.1}[_grove.ph||'day']; }
function groveCanvas(w,h,scale){
  const dpr=scale||Math.min(1.5,window.devicePixelRatio||1), c=document.createElement('canvas');
  c.width=Math.ceil(w*dpr); c.height=Math.ceil(h*dpr); const x=c.getContext('2d'); x.setTransform(dpr,0,0,dpr,0,0); return [c,x];
}
// smooth deterministic ridge line
function groveRidgeY(x,base,amp,seed,jag){
  const a=x*0.0105+seed;
  return base - amp*(0.55 + 0.25*Math.sin(a) + 0.14*Math.sin(a*2.3+1.7) + jag*0.09*Math.sin(a*7.1+seed*3) + jag*0.05*Math.sin(a*15.3));
}
function groveRidgePath(x,W,h,base,amp,seed,jag){
  x.beginPath(); x.moveTo(0,h); for(let px=0;px<=W+6;px+=5) x.lineTo(px,groveRidgeY(px,base,amp,seed,jag)); x.lineTo(W,h); x.closePath();
}
function groveSunPos(P,ph){
  const {w,h}=P, base=h-24;
  if(ph==='dawn') return [w*0.8, base-92];
  if(ph==='dusk') return [w*0.2, base-88];
  if(ph==='night') return [w*0.8, h*0.2];
  return [w*0.78, h*0.17];
}

// ── far layer: sky, stars, nebula, horizon glow, distant mountains, mist ──
function groveBuildFar(P,ph,season,kind){
  const {w,h}=P, m=GROVE_PAR.far+2, W=w+m*2, base=h-24, pal=GROVE_PHASE[ph];
  const [c,x]=groveCanvas(W,h,P.rs);
  let sky=pal.sky.slice();
  if(kind==='coin') sky=['#03040a','#0a0a1e','#1c1438'];
  if(season==='winter' && kind!=='coin') sky[2]=groveMix(sky[2],'#93a8c8',0.2);
  if(season==='autumn' && kind!=='coin') sky[2]=groveMix(sky[2],'#c06a32',0.12);
  const g=x.createLinearGradient(0,0,0,base); g.addColorStop(0,sky[0]); g.addColorStop(0.55,sky[1]); g.addColorStop(1,sky[2]);
  x.fillStyle=g; x.fillRect(0,0,W,h);

  const starA = kind==='coin' ? 1 : pal.stars;
  if(starA>0){
    const n = kind==='coin' ? 170 : 80;
    for(let i=0;i<n;i++){ const sx=groveRand(i+1000)*W, sy=groveRand(i+1001)*base*0.85, r=groveRand(i+1002);
      x.fillStyle=`rgba(232,237,248,${(0.12+r*0.65)*starA*(1-sy/base*0.8)})`; const s=r>0.93?1.9:r>0.7?1.3:0.9; x.fillRect(sx,sy,s,s); }
  }
  if(kind==='coin'){
    // nebula clouds and a ringed planet
    [[0.22,0.28,'139,92,246',0.2],[0.72,0.18,'45,212,191',0.14],[0.52,0.5,'247,147,26',0.08],[0.9,0.55,'236,72,153',0.08]].forEach(([fx,fy,rgb,a],i)=>{
      const r=w*(0.32+i*0.06), cx=m+fx*w, cy=fy*h, rg=x.createRadialGradient(cx,cy,0,cx,cy,r);
      rg.addColorStop(0,`rgba(${rgb},${a})`); rg.addColorStop(0.5,`rgba(${rgb},${a*0.4})`); rg.addColorStop(1,`rgba(${rgb},0)`); x.fillStyle=rg; x.fillRect(0,0,W,h); });
    const px=m+w*0.15, py=h*0.2, pr=12;
    const pg=x.createLinearGradient(px-pr,py-pr,px+pr,py+pr); pg.addColorStop(0,'#5eead4'); pg.addColorStop(1,'#1e1b4b');
    x.strokeStyle='rgba(204,251,241,0.35)'; x.lineWidth=1.5; x.beginPath(); x.ellipse(px,py,pr*2,pr*0.55,-0.35,Math.PI,Math.PI*2); x.stroke();
    x.fillStyle=pg; x.beginPath(); x.arc(px,py,pr,0,Math.PI*2); x.fill();
    x.beginPath(); x.ellipse(px,py,pr*2,pr*0.55,-0.35,0,Math.PI); x.stroke();
  }
  // horizon glow toward the sun
  if(kind!=='coin'){
    const [sx]=groveSunPos(P,ph), hx=sx+m, hgr=x.createRadialGradient(hx,base,0,hx,base,w*0.9);
    const ga = ph==='day'?0.16 : ph==='night'?0.12 : 0.42;
    hgr.addColorStop(0,`rgba(${pal.haze},${ga})`); hgr.addColorStop(1,`rgba(${pal.haze},0)`); x.fillStyle=hgr; x.fillRect(0,0,W,h);
  }
  // distant mountains, two ranges
  const far = kind==='coin' ? '#151030' : pal.far;
  const ranges = kind==='tower' ? [[34,2.1,0.5]] : [[64,0.6,1],[40,3.3,0.6]];
  ranges.forEach(([amp,seed,jag],ri)=>{
    const top=base-amp-14, mg=x.createLinearGradient(0,top,0,base);
    const peak = season==='winter'&&kind!=='coin' ? groveMix(far,'#dfe7f3',ri?0.25:0.45) : groveMix(far,'#ffffff',ri?0.05:0.1);
    mg.addColorStop(0,peak); mg.addColorStop(1,groveMix(far,ri?'#000000':'#000000',ri?0.12:0));
    x.fillStyle=mg; groveRidgePath(x,W,h,base-(ri?0:8),amp,seed,jag*(kind==='coin'?2.2:1)); x.fill();
  });
  // mist band at the horizon
  const mist=x.createLinearGradient(0,base-40,0,base); mist.addColorStop(0,`rgba(${pal.haze},0)`); mist.addColorStop(1,`rgba(${pal.haze},${kind==='coin'?0.05:ph==='night'?0.06:0.12})`);
  x.fillStyle=mist; x.fillRect(0,base-40,W,40);
  return c;
}

// ── mid layer: the place each plot lives in, plus the ground ──
function groveBuildMid(P,ph,season,kind){
  const {w,h}=P, m=GROVE_PAR.mid+2, W=w+m*2, base=h-24, pal=GROVE_PHASE[ph], n=groveNight();
  const [c,x]=groveCanvas(W,h,P.rs);
  const mid=groveMix(GROVE_SEASON_MID[season],'#0a0d16',pal.dark);
  const darker=groveMix(mid,'#05070b',0.35);
  const hill=(amp,seed,col,jag)=>{ const hg=x.createLinearGradient(0,base-amp-10,0,base); hg.addColorStop(0,groveMix(col,'#ffffff',0.05)); hg.addColorStop(1,groveMix(col,'#000000',0.25)); x.fillStyle=hg; groveRidgePath(x,W,h,base+4,amp,seed,jag); x.fill(); };
  const inCenter=px=>{ const f=(px-m)/w; return f>0.34&&f<0.66; };
  P.mill=null; P.beacon=null;

  if(kind==='tree'){
    hill(30,5.2,mid,0.4);
    for(let px=4;px<W;px+=11){ if(inCenter(px)||groveRand(px+3)<0.35) continue;
      const y=groveRidgeY(px,base+4,30,5.2,0.4), th=9+groveRand(px)*12; x.fillStyle=darker;
      x.beginPath(); x.moveTo(px,y-th); x.lineTo(px-th*0.32,y+2); x.lineTo(px+th*0.32,y+2); x.closePath(); x.fill();
      if(season==='winter'){ x.fillStyle='rgba(232,237,248,0.5)'; x.beginPath(); x.moveTo(px,y-th); x.lineTo(px-th*0.14,y-th*0.55); x.lineTo(px+th*0.14,y-th*0.55); x.closePath(); x.fill(); } }
  }
  else if(kind==='house'){
    hill(26,7.9,mid,0.3);
    for(let i=0;i<6;i++){ const px=m+(i<3 ? 0.04+i*0.1 : 0.7+(i-3)*0.1)*w + groveRand(i+60)*10; const y=groveRidgeY(px,base+4,26,7.9,0.3)+3, s=7+groveRand(i+61)*4;
      x.fillStyle=darker; x.fillRect(px-s,y-s,s*2,s); x.beginPath(); x.moveTo(px-s-2,y-s); x.lineTo(px,y-s*1.8); x.lineTo(px+s+2,y-s); x.closePath(); x.fill();
      if(n>0.3){ x.fillStyle=`rgba(253,224,140,${0.35+n*0.5})`; x.fillRect(px-s*0.55,y-s*0.7,2.4,2.4); if(groveRand(i+62)<0.6) x.fillRect(px+s*0.25,y-s*0.7,2.4,2.4); } }
  }
  else if(kind==='field'){
    hill(30,1.4,mid,0.2);
    const strip = {summer:['#2f7d47','#a68a3a','#3f9a57'], spring:['#4fae6a','#7bc98a','#3c8f55'], autumn:['#a07b35','#7a5a2a','#c09449'], winter:['#c9d3e2','#aab6c8','#dfe6ef']}[season];
    for(let j=0;j<4;j++){ x.strokeStyle=groveMix(strip[j%3],'#0a0d16',pal.dark*0.85); x.lineWidth=4.5;
      x.beginPath(); for(let px=0;px<=W;px+=6){ const y=groveRidgeY(px,base+4,30,1.4,0.2)+5+j*5.5; px?x.lineTo(px,y):x.moveTo(px,y); } x.stroke(); }
    for(let px=6;px<W;px+=7){ if(groveRand(px+9)<0.55||inCenter(px)) continue; const y=groveRidgeY(px,base+4,30,1.4,0.2); x.fillStyle=darker; x.beginPath(); x.arc(px,y-3,3.5+groveRand(px)*2.5,0,Math.PI*2); x.fill(); }
    // a windmill on the ridge; its blades turn live
    const mx=m+w*0.13, my=groveRidgeY(mx,base+4,30,1.4,0.2)+2;
    x.fillStyle=darker; x.beginPath(); x.moveTo(mx-4,my); x.lineTo(mx-1.6,my-30); x.lineTo(mx+1.6,my-30); x.lineTo(mx+4,my); x.closePath(); x.fill();
    P.mill={x:mx-m, y:my-30, col:darker};
  }
  else if(kind==='tower'){
    // a city skyline behind your tower
    const sky=groveMix('#131a2a','#06080e',pal.dark*0.6); let px=-4, i=0, tallest={h:0};
    const litP={night:0.5, dusk:0.4, dawn:0.22, day:0.06}[ph];
    while(px<W){ const bw=14+groveRand(i+70)*22, bh=24+groveRand(i+71)*(inCenter(px+bw/2)?40:62);
      x.fillStyle=groveRand(i+72)<0.5?sky:groveMix(sky,'#000000',0.25); x.fillRect(px,base-bh,bw,bh+4);
      if(groveRand(i+73)<0.25){ x.fillRect(px+bw/2-1,base-bh-9,2,9); }
      for(let wy=base-bh+5; wy<base-4; wy+=6) for(let wx=px+3; wx<px+bw-4; wx+=5){ const r=groveRand(i*977+wy*13+wx);
        if(r<litP){ x.fillStyle = r<litP*0.25 ? 'rgba(147,197,253,0.65)' : `rgba(253,224,150,${0.45+r})`; x.fillRect(wx,wy,2,2.5); } }
      if(bh>tallest.h && !inCenter(px+bw/2)) tallest={h:bh, x:px+bw/2-m, y:base-bh-9};
      px+=bw+1+groveRand(i+74)*3; i++; }
    P.beacon=tallest.h?tallest:null;
  }
  else if(kind==='coin'){
    const rock='#120e24'; x.fillStyle=rock; groveRidgePath(x,W,h,base+4,34,9.1,2.4); x.fill();
    for(let px=8;px<W;px+=17){ if(groveRand(px+5)<0.5) continue; const y=groveRidgeY(px,base+4,34,9.1,2.4)+4, ch=8+groveRand(px)*14;
      const cg=x.createLinearGradient(px,y-ch,px,y); const col=groveRand(px+1)<0.5?'45,212,191':'167,139,250';
      cg.addColorStop(0,`rgba(${col},0.75)`); cg.addColorStop(1,`rgba(${col},0.05)`); x.fillStyle=cg;
      x.beginPath(); x.moveTo(px,y-ch); x.lineTo(px-3.5,y); x.lineTo(px+3.5,y); x.closePath(); x.fill(); }
  }
  else if(kind==='vault'){
    // the vault is cut into a rock face
    const rock=groveMix('#2c303c','#0a0d16',pal.dark*0.55);
    x.fillStyle=mid; groveRidgePath(x,W,h,base+4,22,3.3,0.5); x.fill();
    const L=m+w*0.06, R=m+w*0.97, top=base-150;
    const rg=x.createLinearGradient(0,top,0,base); rg.addColorStop(0,groveMix(rock,'#ffffff',0.07)); rg.addColorStop(1,groveMix(rock,'#000000',0.3)); x.fillStyle=rg;
    x.beginPath(); x.moveTo(L,base+4); x.lineTo(L+w*0.05,base-80); x.lineTo(L+w*0.15,base-126); x.lineTo(L+w*0.3,top); x.lineTo(L+w*0.46,top+12); x.lineTo(L+w*0.6,top-6); x.lineTo(L+w*0.75,top+20); x.lineTo(R-w*0.04,base-96); x.lineTo(R,base+4); x.closePath(); x.fill();
    x.strokeStyle='rgba(0,0,0,0.25)'; x.lineWidth=1.2;
    for(let i=0;i<9;i++){ const sx=L+groveRand(i+80)*(R-L), sy=top+30+groveRand(i+81)*90; x.beginPath(); x.moveTo(sx,sy); x.lineTo(sx+8+groveRand(i+82)*10,sy+6); x.lineTo(sx+14,sy+16); x.stroke(); }
    if(season==='winter'){ x.fillStyle='rgba(232,237,248,0.55)'; x.beginPath(); x.moveTo(L+w*0.2,top+18); x.lineTo(L+w*0.3,top); x.lineTo(L+w*0.46,top+12); x.lineTo(L+w*0.6,top-6); x.lineTo(L+w*0.7,top+14); x.lineTo(L+w*0.6,top+4); x.lineTo(L+w*0.46,top+18); x.lineTo(L+w*0.3,top+8); x.closePath(); x.fill(); }
  }

  // ground
  const gcol = kind==='coin' ? ['#100d1e','#07060d'] : kind==='tower' ? ['#151923','#0a0c12'] : kind==='vault' ? ['#1a1d27','#0b0d12'] : pal.ground;
  const gg=x.createLinearGradient(0,base,0,h); gg.addColorStop(0,gcol[0]); gg.addColorStop(1,gcol[1]); x.fillStyle=gg; x.fillRect(0,base,W,h-base);
  if(kind==='house'){ // a path from the front door toward you
    const cx=m+w/2, pg=x.createLinearGradient(0,base,0,h); pg.addColorStop(0,'rgba(196,181,253,0.18)'); pg.addColorStop(1,'rgba(196,181,253,0.05)');
    x.fillStyle=pg; x.beginPath(); x.moveTo(cx-11,base); x.lineTo(cx+11,base); x.quadraticCurveTo(cx+20,base+12,cx+42,h); x.lineTo(cx-18,h); x.quadraticCurveTo(cx-4,base+12,cx-11,base); x.closePath(); x.fill(); }
  if(kind==='tower'){ x.fillStyle='rgba(232,237,248,0.12)'; for(let px=6;px<W;px+=22) x.fillRect(px,base+12,11,1.5); x.fillStyle='#2a3142'; x.fillRect(0,base,W,3); }
  else {
    const edge = kind==='coin' ? 'rgba(167,139,250,0.35)' : kind==='vault' ? 'rgba(251,191,36,0.22)' : groveMix(GROVE_GRASS[season],'#0a0d16',pal.dark*0.7);
    x.fillStyle=edge; x.fillRect(0,base,W,season==='winter'&&kind!=='coin'?4:2);
    x.fillStyle='rgba(255,255,255,0.025)'; for(let i=0;i<70;i++) x.fillRect(groveRand(i+400)*W, base+4+groveRand(i+401)*(h-base-6), 2, 1);
  }
  if(kind==='tree' && typeof groveHasReward==='function' && groveHasReward('pond')) groveDrawPond(x, m+w*0.8, base+6, pal, season);
  return c;
}

// ── foreground: silhouettes nearest the viewer, kept to the edges so they frame the plot ──
function groveBuildFore(P,ph,season,kind){
  const {w,h}=P, m=GROVE_PAR.fore+2, W=w+m*2, pal=GROVE_PHASE[ph];
  const [c,x]=groveCanvas(W,h,P.rs);
  const ink = kind==='coin' ? '#07050f' : '#05070b';
  const edgeH = px=>{ const f=(px-m)/w; const d=f<0.5?f:1-f; return d<0.2 ? 1-d/0.2 : 0; };
  P.lamps=[];
  if(kind==='tower'){
    x.fillStyle=ink; x.fillRect(0,h-7,W,7);
    [m+w*0.05, m+w*0.95].forEach(lx=>{ x.fillRect(lx-1.2,h-58,2.4,52); x.fillRect(lx-7,h-60,14,3.5); P.lamps.push({x:lx-m, y:h-55}); });
  } else if(kind==='coin'){
    for(const side of [0,1]) for(let i=0;i<5;i++){ const px=side? W-6-i*9-groveRand(i+30)*6 : 6+i*9+groveRand(i+31)*6, ch=10+groveRand(i+side*9)*22*(1-i/6);
      x.fillStyle=ink; x.beginPath(); x.moveTo(px,h-ch); x.lineTo(px-5,h); x.lineTo(px+5,h); x.closePath(); x.fill();
      x.strokeStyle='rgba(167,139,250,0.35)'; x.lineWidth=1; x.beginPath(); x.moveTo(px,h-ch); x.lineTo(px+5,h); x.stroke(); }
  } else {
    // grass, with taller clumps and a bush at each edge
    x.fillStyle=ink; x.fillRect(0,h-4,W,4);
    for(let px=0;px<W;px+=2.5){ const e=edgeH(px), hh=3+groveRand(px*7)*4 + e*(10+groveRand(px*3)*12);
      const lean=(groveRand(px*5)-0.5)*4; x.beginPath(); x.moveTo(px-1.4,h); x.quadraticCurveTo(px+lean*0.4,h-hh*0.6,px+lean,h-hh); x.lineTo(px+1.4,h); x.closePath(); x.fill(); }
    if(kind!=='vault'){ [[m+w*0.02,15],[m+w*0.98,13]].forEach(([bx,r])=>{ x.beginPath(); x.arc(bx,h-2,r,Math.PI,0); x.arc(bx+r*0.8,h-2,r*0.7,Math.PI,0); x.arc(bx-r*0.8,h-2,r*0.6,Math.PI,0); x.fill(); }); }
    if(season!=='winter' && kind!=='vault'){ const fl=season==='autumn'?['#c2410c','#d97706']:['#f9a8d4','#fde68a','#c4b5fd'];
      for(let i=0;i<9;i++){ const px=groveRand(i+50)<0.5 ? m+groveRand(i+51)*w*0.16 : m+w*0.84+groveRand(i+51)*w*0.16; x.fillStyle=groveMix(fl[i%fl.length],'#0a0d16',pal.dark*0.6); x.beginPath(); x.arc(px,h-10-groveRand(i+52)*12,1.8,0,Math.PI*2); x.fill(); } }
    if(season==='winter'){ x.fillStyle='rgba(232,237,248,0.6)'; x.fillRect(0,h-4,W,2); }
    if(kind==='vault'){ // rocks and a lantern post
      [[m+w*0.03,13],[m+w*0.1,8],[m+w*0.97,11]].forEach(([rx,r])=>{ x.fillStyle=ink; x.beginPath(); x.ellipse(rx,h-2,r*1.3,r,0,Math.PI,0); x.fill(); });
      const lx=m+w*0.93; x.fillStyle=ink; x.fillRect(lx-1.2,h-48,2.4,46); x.fillRect(lx-5,h-54,10,8); P.lamps.push({x:lx-m, y:h-50});
    }
  }
  if(typeof groveHasReward==='function'){
    if(kind==='tower' && groveHasReward('statue')) groveDrawStatue(x, m+w*0.13, h-5, pal);
    if(kind==='house' && groveHasReward('mailbox')) groveDrawMailbox(P, x, m+w*0.14, h-6, pal);
  }
  return c;
}

function groveVignette(w,h,rs){
  const k=w+'x'+h+'x'+(rs||0); if(_grove.vig && _grove.vig.k===k) return _grove.vig.c;
  const [c,x]=groveCanvas(w,h,rs);
  const vg=x.createRadialGradient(w/2,h*0.52,Math.min(w,h)*0.32,w/2,h*0.52,Math.max(w,h)*0.78);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,0.5)'); x.fillStyle=vg; x.fillRect(0,0,w,h);
  const bg=x.createLinearGradient(0,h-36,0,h); bg.addColorStop(0,'rgba(0,0,0,0)'); bg.addColorStop(1,'rgba(0,0,0,0.3)'); x.fillStyle=bg; x.fillRect(0,h-36,w,36);
  _grove.vig={k,c}; return c;
}
function groveCloudSprite(rgb){
  const k='cloud'+rgb; if(_grove[k]) return _grove[k];
  const c=document.createElement('canvas'); c.width=240; c.height=90; const x=c.getContext('2d');
  [[58,58,38],[104,44,46],[150,54,40],[192,62,28],[30,64,24],[124,64,34]].forEach(([cx,cy,r])=>{ const g=x.createRadialGradient(cx,cy,0,cx,cy,r);
    g.addColorStop(0,`rgba(${rgb},0.5)`); g.addColorStop(0.55,`rgba(${rgb},0.22)`); g.addColorStop(1,`rgba(${rgb},0)`); x.fillStyle=g; x.beginPath(); x.arc(cx,cy,r,0,Math.PI*2); x.fill(); });
  return _grove[k]=c;
}

function groveScene(P,glow,t){
  const {ctx,w,h}=P, season=groveSeason(groveSceneMonth()), ph=_grove.ph||grovePhase(), kind=P.def.kind, pal=GROVE_PHASE[ph];
  const dpr=Math.min(1.5,window.devicePixelRatio||1), key=[w,h,ph,season,kind,P.rs||dpr,(typeof groveRewardKey==='function'?groveRewardKey():'')].join('|');
  if(P.sceneKey!==key){ P.sceneKey=key; P.far=groveBuildFar(P,ph,season,kind); P.mid=groveBuildMid(P,ph,season,kind); P.fore=groveBuildFore(P,ph,season,kind); }
  const cam=P.cam||0, base=h-24;
  P.off={far:-cam*GROVE_PAR.far, mid:-cam*GROVE_PAR.mid, content:-cam*GROVE_PAR.content, fore:-cam*GROVE_PAR.fore};
  const fm=GROVE_PAR.far+2, mm=GROVE_PAR.mid+2;
  const now=performance.now(), scrolling=_grove.scrollHold && now<_grove.scrollHold;
  if(!P.back || P.backKey!==key || (!scrolling && !_grove.composed && (now-(P.backT||0)>120 || Math.abs(cam-(P.backCam||0))>0.03))){
    if(!P.back || P.backKey!==key){ [P.back,P.backCtx]=groveCanvas(w,h,P.rs); [P.front,P.frontCtx]=groveCanvas(w,h,P.rs); P.backKey=key; }
    P.backT=now; P.backCam=cam; _grove.composed=true;
    P.backCtx.clearRect(0,0,w,h); groveComposeBack(P,P.backCtx,t,ph,pal,kind,base,fm,mm);
    P.frontCtx.clearRect(0,0,w,h); groveComposeFront(P,P.frontCtx,t);
  }
  ctx.drawImage(P.back,0,0,w,h);
  // the plot's own glow: brighter with gains and when you tap
  const rg=ctx.createRadialGradient(w/2,h*0.7,10,w/2,h*0.7,w*0.6);
  rg.addColorStop(0,groveHexA(P.def.color,0.05+glow*0.1+P.flash*0.25+P.pulse*0.06)); rg.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=rg; ctx.fillRect(0,0,w,h);

  ctx.save(); ctx.translate(P.off.content,0);
  return season;
}

function groveAmbient(P,t){
  if(groveReduce) return;
  const {ctx,w,h}=P, base=h-24, kind=P.def.kind, n=groveNight(), pal=GROVE_PHASE[_grove.ph||'day'];
  if(kind==='coin'){
    for(let i=0;i<16;i++){ const a=Math.sin(t*1.3+i*2.3); if(a<0.55) continue; const x=groveRand(i+1500)*w, y=groveRand(i+1501)*(base-50), s=(a-0.55)*9;
      ctx.strokeStyle=`rgba(232,237,248,${a})`; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(x-s,y); ctx.lineTo(x+s,y); ctx.moveTo(x,y-s); ctx.lineTo(x,y+s); ctx.stroke(); }
    return;
  }
  if(kind==='vault'){
    for(let i=0;i<14;i++){ const k=((t*0.07+groveRand(i+1600))%1), x=w*0.22+groveRand(i+1601)*w*0.62+Math.sin(t*0.6+i)*8, y=base-6-k*130;
      ctx.fillStyle=`rgba(253,224,140,${0.55*Math.sin(k*Math.PI)})`; ctx.fillRect(x,y,1.6,1.6); }
    return;
  }
  if(kind==='tower') return;
  if(n>=0.45){
    for(let i=0;i<10;i++){ const x=(groveRand(i+1700)*w+Math.sin(t*0.35+i)*28+w)%w, y=base-8-groveRand(i+1701)*80+Math.cos(t*0.5+i*1.3)*10, a=Math.max(0,Math.sin(t*1.9+i*1.9));
      ctx.fillStyle=`rgba(253,230,138,${a*0.22})`; ctx.beginPath(); ctx.arc(x,y,4.5,0,Math.PI*2); ctx.fill();
      ctx.fillStyle=`rgba(254,249,195,${0.25+a*0.75})`; ctx.beginPath(); ctx.arc(x,y,1.3,0,Math.PI*2); ctx.fill(); }
  } else {
    for(let i=0;i<14;i++){ const k=((t*0.04+groveRand(i+1800))%1), x=((groveRand(i+1801)*w + k*60 + Math.sin(t*0.7+i)*6)%w), y=base-10-k*(base-30);
      ctx.fillStyle=`rgba(${pal.warm},${0.5*Math.sin(k*Math.PI)})`; ctx.fillRect(x,y,1.5,1.5); }
  }
}

// Called after each plot draws itself: foreground, lamps, ambient life, light and the vignette.
function groveFore(P,t){
  const {ctx,w,h}=P; if(!P.fore) return;
  ctx.restore();
  const ph=_grove.ph||'day', pal=GROVE_PHASE[ph], fm=GROVE_PAR.fore+2, n=groveNight();
  groveAmbient(P,t);
  if(typeof groveVisitFlowers==='function'){ groveVisitFlowers(P,t); groveVisitor(P,t); }
  groveHerd(P,t);
  if(typeof groveWeather==='function') groveWeather(P,t);
  if(P.front) ctx.drawImage(P.front,0,0,w,h);
  if(typeof groveCursorLight==='function') groveCursorLight(P);
  if(typeof groveTapHint==='function') groveTapHint(P,t);
}

function groveComposeBack(P,ctx,t,ph,pal,kind,base,fm,mm){
  const {w,h}=P;
  ctx.drawImage(P.far, P.off.far-fm, 0, w+fm*2, h);
  if(typeof groveOvercast==='function') groveOvercast(P,ctx,ph,kind);

  // sun or moon, with light rays
  if(kind!=='coin'){
    let [sx,sy]=groveSunPos(P,ph); sx+=P.off.far; sy+=groveReduce?0:Math.sin(t*0.05)*2;
    const rgb=pal.warm, gr=ctx.createRadialGradient(sx,sy,0,sx,sy,ph==='night'?60:90);
    gr.addColorStop(0,`rgba(${rgb},${ph==='night'?0.22:0.38})`); gr.addColorStop(1,`rgba(${rgb},0)`); ctx.fillStyle=gr; ctx.fillRect(sx-90,sy-90,180,180);
    if(pal.body==='moon'){
      ctx.fillStyle='#e6ebf5'; ctx.beginPath(); ctx.arc(sx,sy,10,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='rgba(120,135,165,0.35)'; [[-3,-2,2.4],[3,3,1.8],[2,-4,1.2],[-2,4,1.1]].forEach(([dx,dy,r])=>{ ctx.beginPath(); ctx.arc(sx+dx,sy+dy,r,0,Math.PI*2); ctx.fill(); });
    } else {
      ctx.fillStyle = ph==='day' ? 'rgba(255,230,160,0.35)' : 'rgba(255,170,110,0.3)'; ctx.beginPath(); ctx.arc(sx,sy,ph==='day'?20:21,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = ph==='day' ? '#ffe9a8' : '#ffb27a'; ctx.beginPath(); ctx.arc(sx,sy,ph==='day'?12:13,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = ph==='day' ? '#fffaf0' : '#ffd2a8'; ctx.beginPath(); ctx.arc(sx,sy,ph==='day'?7:8,0,Math.PI*2); ctx.fill();
      if(!groveReduce && (kind==='tree'||kind==='field'||kind==='house') && !(typeof groveIsBear==='function' && groveIsBear(P))){
        const len=h*1.5, rg=ctx.createRadialGradient(sx,sy,0,sx,sy,len); rg.addColorStop(0,`rgba(${rgb},${ph==='day'?0.05:0.07})`); rg.addColorStop(1,`rgba(${rgb},0)`);
        ctx.fillStyle=rg; const toward=Math.atan2(base-sy, w/2-sx);
        for(let i=0;i<4;i++){ const a=toward+(i-1.5)*0.24+Math.sin(t*0.15+i*1.7)*0.04, sp=0.07+0.025*Math.sin(t*0.3+i);
          ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(sx+Math.cos(a-sp)*len,sy+Math.sin(a-sp)*len); ctx.lineTo(sx+Math.cos(a+sp)*len,sy+Math.sin(a+sp)*len); ctx.closePath(); ctx.fill(); }
      }
    }
    // drifting clouds
    const spr=groveCloudSprite(pal.warm), nC=2+Math.floor(groveGrowth(P.disp)*2);
    for(let i=0;i<nC;i++){ const sc=0.55+groveRand(i+40)*0.5, cw=240*sc*0.75, sp=3+groveRand(i+41)*5;
      const cx=((t*sp+groveRand(i+11)*(w+cw)*3)%(w+cw))-cw+P.off.far*1.5, cy=14+groveRand(i+5)*(base*0.35);
      ctx.globalAlpha=(ph==='night'?0.22:0.4)*(0.6+groveRand(i+42)*0.4); ctx.drawImage(spr,cx,cy,cw,90*sc*0.75); }
    ctx.globalAlpha=1;
  }

  if(typeof groveHasReward==='function' && groveHasReward('aurora') && ['tfsa','rrsp','fhsa'].includes(P.def.id)) groveAurora(P,ctx,t,ph);
  ctx.drawImage(P.mid, P.off.mid-mm, 0, w+mm*2, h);
  // live parts of the mid layer
  if(P.mill){ const mx=P.mill.x+P.off.mid, my=P.mill.y, a=groveReduce?0.4:t*0.9; ctx.strokeStyle=P.mill.col; ctx.lineWidth=2; ctx.lineCap='round';
    for(let i=0;i<4;i++){ const b=a+i*Math.PI/2; ctx.beginPath(); ctx.moveTo(mx,my); ctx.lineTo(mx+Math.cos(b)*14,my+Math.sin(b)*14); ctx.stroke(); }
    ctx.fillStyle=P.mill.col; ctx.beginPath(); ctx.arc(mx,my,2.2,0,Math.PI*2); ctx.fill(); }
  if(P.beacon && (groveReduce || Math.sin(t*2.4)>0.2)){ ctx.fillStyle='rgba(248,113,113,0.95)'; ctx.beginPath(); ctx.arc(P.beacon.x+P.off.mid,P.beacon.y,1.8,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(248,113,113,0.2)'; ctx.beginPath(); ctx.arc(P.beacon.x+P.off.mid,P.beacon.y,5,0,Math.PI*2); ctx.fill(); }

}

function groveComposeFront(P,ctx,t){
  const {w,h}=P, ph=_grove.ph||'day', pal=GROVE_PHASE[ph], fm=GROVE_PAR.fore+2, n=groveNight();
  ctx.drawImage(P.fore, (P.off?P.off.fore:0)-fm, 0, w+fm*2, h);
  if(n>0.3 && P.lamps) P.lamps.forEach((L,i)=>{ const x=L.x+(P.off?P.off.fore:0), y=L.y, fl=groveReduce?1:0.9+0.1*Math.sin(t*7+i*3);
    const R=L.small?22:40, g=ctx.createRadialGradient(x,y,0,x,y,R); g.addColorStop(0,`rgba(253,224,150,${(L.small?0.3:0.4)*n*fl})`); g.addColorStop(1,'rgba(253,224,150,0)'); ctx.fillStyle=g; ctx.fillRect(x-R,y-R,R*2,R*2);
    if(!L.small){ ctx.fillStyle=`rgba(254,243,199,${0.6+0.4*n})`; ctx.beginPath(); ctx.arc(x,y,2.2,0,Math.PI*2); ctx.fill(); } });
  if(P.def.kind!=='coin' && pal.tint!=='rgba(0,0,0,0)'){ ctx.fillStyle=pal.tint; ctx.fillRect(0,0,w,h); }
  ctx.drawImage(groveVignette(w,h,P.rs),0,0,w,h);
}

// ── Bulls and bears ──
// An account worth more than you put in gets bulls roaming its ground; one worth less gets bears.
// Flat accounts get neither. A bigger gain or loss brings a bigger herd (up to 3).
function groveDrawBull(ctx,x,y,s,dir,step,t,i){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir*s,s);
  const leg=(lx,ph)=>{ const a=Math.sin(step+ph)*0.45; ctx.save(); ctx.translate(lx,-9); ctx.rotate(a); ctx.fillStyle='#4a2a17'; ctx.fillRect(-1.6,0,3.2,9); ctx.fillStyle='#1c120b'; ctx.fillRect(-1.8,8,3.6,1.6); ctx.restore(); };
  leg(-9,Math.PI); leg(7,0);                                              // far legs
  ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(0,0.5,16,2.6,0,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#4a2a17'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(-14,-14); ctx.quadraticCurveTo(-19,-10+Math.sin(t*4+i)*2,-18,-5); ctx.stroke();
  ctx.fillStyle='#1c120b'; ctx.beginPath(); ctx.arc(-18,-5,1.6,0,Math.PI*2); ctx.fill();
  const g=ctx.createLinearGradient(0,-20,0,-6); g.addColorStop(0,'#9a5a32'); g.addColorStop(1,'#5e341c');
  ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(-1,-13,15,7.5,0,0,Math.PI*2); ctx.fill();          // body
  ctx.beginPath(); ctx.ellipse(8,-15,8,8.5,0,0,Math.PI*2); ctx.fill();                              // shoulders
  leg(-6,0); leg(10,Math.PI);                                             // near legs
  ctx.save(); ctx.translate(16,-15+Math.sin(step*2)*0.6);                 // head
  ctx.fillStyle='#7a4526'; ctx.beginPath(); ctx.ellipse(0,0,6,5.2,0.35,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#c98f6b'; ctx.beginPath(); ctx.ellipse(4.2,2.6,3.4,2.6,0.3,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#3b2112'; ctx.beginPath(); ctx.arc(5.4,2.4,0.6,0,Math.PI*2); ctx.arc(3.6,3.2,0.6,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#fbbf24'; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(4.6,4.6,1.5,0,Math.PI); ctx.stroke();   // nose ring
  ctx.strokeStyle='#f5ead7'; ctx.lineWidth=2; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(-2,-3.5); ctx.quadraticCurveTo(-4,-9,1,-10.5); ctx.stroke();           // horns
  ctx.beginPath(); ctx.moveTo(2,-4); ctx.quadraticCurveTo(3,-9,7,-9.5); ctx.stroke();
  ctx.fillStyle='#120a05'; ctx.beginPath(); ctx.arc(1.6,-1.4,1,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.restore();
}
function groveDrawBear(ctx,x,y,s,dir,step,t,i){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir*s,s);
  const leg=(lx,ph)=>{ const a=Math.sin(step+ph)*0.35; ctx.save(); ctx.translate(lx,-8); ctx.rotate(a); ctx.fillStyle='#3d2c21'; ctx.beginPath(); ctx.roundRect(-2.6,0,5.2,8.5,2); ctx.fill(); ctx.restore(); };
  leg(-8,Math.PI); leg(8,0);
  ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(0,0.5,17,2.8,0,0,Math.PI*2); ctx.fill();
  const g=ctx.createLinearGradient(0,-24,0,-6); g.addColorStop(0,'#8a6247'); g.addColorStop(1,'#4a3324');
  ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(-1,-14,16,9,0,0,Math.PI*2); ctx.fill();              // body
  ctx.beginPath(); ctx.ellipse(4,-17,8,7,0,0,Math.PI*2); ctx.fill();                                 // shoulder hump
  ctx.beginPath(); ctx.arc(-16,-15,2.2,0,Math.PI*2); ctx.fill();                                     // tail
  leg(-5,0); leg(11,Math.PI);
  ctx.save(); ctx.translate(17,-13+Math.sin(step)*0.8);                    // head hangs low
  ctx.fillStyle='#74503a'; ctx.beginPath(); ctx.arc(0,0,6.2,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(-3.4,-5,2.4,0,Math.PI*2); ctx.arc(2.4,-5.4,2.4,0,Math.PI*2); ctx.fill();  // ears
  ctx.fillStyle='#8a6a52'; ctx.beginPath(); ctx.arc(-3.4,-5,1.1,0,Math.PI*2); ctx.arc(2.4,-5.4,1.1,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#b08a6c'; ctx.beginPath(); ctx.ellipse(5,1.8,3.6,2.8,0,0,Math.PI*2); ctx.fill();    // snout
  ctx.fillStyle='#120a05'; ctx.beginPath(); ctx.arc(7.6,1,1.2,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(1.8,-1.6,0.95,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.restore();
}
// Herds visit instead of living there: every minute or so they wander in one by one, roam for a while, then head off.
// Each card keeps its own timing so they don't all arrive together.
const GROVE_VISIT = {len:26, walk:6, stagger:1.8};
function groveVisitClock(P,t){
  const id=P.def.id, seed=[...id].reduce((s,c)=>s+c.charCodeAt(0),0);
  const cycle=70+groveRand(seed+3)*50, first=2+groveRand(seed+4)*10;     // 70 to 120 s apart, first visit within 12 s
  if(t<first) return null;
  const k=Math.floor((t-first)/cycle);
  return {phase:(t-first)-k*cycle, visit:k, seed};
}
// where animal i is during a visit: walks in from an edge, roams, walks out the far side
function groveVisitPos(P,t,clk,i,sp,range,cx){
  const {w}=P, V=GROVE_VISIT, p=clk.phase-i*V.stagger;
  if(p<0 || p>V.len) return null;
  const roam=tt=>cx+Math.sin(tt*sp+groveRand(i+2101+clk.seed)*6.28)*range;
  const side=groveRand(clk.visit*7+clk.seed)<0.5?-1:1, inX=side<0?-60:w+60, outX=-inX+w;
  const ease=q=>q*q*(3-2*q);
  if(p<V.walk){ const tgt=roam(t-p+V.walk), x=inX+(tgt-inX)*ease(p/V.walk); return {x, dir:tgt>=inX?1:-1, v:1}; }
  if(p>V.len-V.walk){ const t0=t-(p-(V.len-V.walk)), st=roam(t0), q=(p-(V.len-V.walk))/V.walk, x=st+(outX-st)*ease(q); return {x, dir:outX>=st?1:-1, v:1}; }
  const ph=t*sp+groveRand(i+2101+clk.seed)*6.28, v=Math.cos(ph);
  return {x:roam(t), dir:v>=0?1:-1, v:Math.abs(v)};
}
function groveHerd(P,t){
  P.hits=[];
  const mood=groveMarketMood(P); if(!mood) return;
  const {ctx,w,h}=P, base=h-24, bull=mood.kind==='bull';
  const clk = groveReduce ? {phase:GROVE_VISIT.walk+1, visit:0, seed:1} : groveVisitClock(P,t); if(!clk) return;
  for(let i=0;i<mood.n;i++){
    const sp=(bull?0.16:0.09)*(0.8+groveRand(i+2100)*0.4), range=w*0.36, cx=w*(0.5+(groveRand(i+2102)-0.5)*0.2);
    const pos=groveVisitPos(P,t,clk,i,sp,range,cx); if(!pos) continue;
    const {x,dir,v}=pos, s=(bull?1.12:1.18)*(0.88+i*0.07), y=base+8+i*4.5;
    const step=groveReduce?0:t*(bull?9:6)*Math.min(1,v*2.5)+i;
    if(bull && !groveReduce && v>0.5){                                       // dust kicked up behind a bull at full trot
      for(let k=0;k<3;k++){ const q=((t*1.6+k/3+i)%1); ctx.fillStyle=`rgba(200,170,130,${0.22*(1-q)})`; ctx.beginPath(); ctx.arc(x-dir*(16+q*14)*s,y-2-q*5,1.5+q*3,0,Math.PI*2); ctx.fill(); }
    }
    P.hits.push({x,y:y-12*s,r:18*s,i,kind:mood.kind});
    const at=P.animalTap, ak=(at&&at.i===i&&at.kind===mood.kind)?(t-at.t):9;
    if(ak<1.3){ ctx.save();
      if(bull){ const hop=Math.abs(Math.sin(Math.min(1,ak/1.2)*Math.PI*2))*13*(1-ak/1.3); ctx.translate(0,-hop); }
      else { const up=Math.sin(Math.min(1,ak/1.3)*Math.PI)*0.5, px=x-dir*14*s; ctx.translate(px,y); ctx.rotate(-dir*up); ctx.translate(-px,-y); }
      (bull?groveDrawBull:groveDrawBear)(ctx,x,y,s,dir,step,t,i); ctx.restore(); }
    else (bull?groveDrawBull:groveDrawBear)(ctx,x,y,s,dir,step,t,i);
  }
  if(bull && P.def.id==='crypto' && _grove.mecha) groveMechaHerd(P,t,clk,mood.n);
}

// ── Mecha bull: a 1 in 1,000 visitor in a crypto bull market ──
function groveDrawMecha(ctx,x,y,s,dir,step,t){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir*s,s);
  const steel=(y0,y1)=>{ const g=ctx.createLinearGradient(0,y0,0,y1); g.addColorStop(0,'#e2e8f0'); g.addColorStop(0.45,'#94a3b8'); g.addColorStop(1,'#475569'); return g; };
  // hover glow on the ground
  const hg=ctx.createRadialGradient(0,0,2,0,0,26); hg.addColorStop(0,'rgba(34,211,238,0.35)'); hg.addColorStop(1,'rgba(34,211,238,0)'); ctx.fillStyle=hg; ctx.fillRect(-28,-8,56,14);
  // piston legs: thigh, knee joint, shin, hoof
  const leg=(lx,ph,far)=>{ const a=Math.sin(step+ph)*0.4, lift=Math.max(0,Math.sin(step+ph))*2.5;
    ctx.save(); ctx.translate(lx,-12); ctx.rotate(a*0.6);
    ctx.fillStyle=far?'#475569':'#64748b'; ctx.fillRect(-2.2,0,4.4,6);
    ctx.fillStyle='#22d3ee'; ctx.beginPath(); ctx.arc(0,6,1.6,0,Math.PI*2); ctx.fill();
    ctx.translate(0,6); ctx.rotate(-a*0.9);
    ctx.fillStyle=far?'#334155':'#94a3b8'; ctx.fillRect(-1.5,0,3,6-lift*0.3);
    ctx.fillStyle='#1e293b'; ctx.fillRect(-2.6,5.4-lift*0.3,5.2,2.2);
    ctx.restore(); };
  leg(-10,Math.PI,true); leg(8,0,true);
  // thruster on the rump
  const fl=0.6+0.4*Math.sin(t*30);
  ctx.fillStyle=`rgba(251,146,60,${0.7*fl})`; ctx.beginPath(); ctx.moveTo(-18,-17); ctx.lineTo(-27-fl*6,-15); ctx.lineTo(-18,-13); ctx.closePath(); ctx.fill();
  ctx.fillStyle=`rgba(103,232,249,${0.9*fl})`; ctx.beginPath(); ctx.moveTo(-18,-16.2); ctx.lineTo(-23-fl*3,-15); ctx.lineTo(-18,-13.8); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#334155'; ctx.fillRect(-19,-18,3,6);
  // armoured body
  ctx.fillStyle=steel(-24,-7); ctx.beginPath();
  ctx.moveTo(-17,-10); ctx.lineTo(-18,-19); ctx.lineTo(-10,-24); ctx.lineTo(6,-25); ctx.lineTo(15,-22); ctx.lineTo(17,-12); ctx.lineTo(10,-8); ctx.lineTo(-12,-8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(15,23,42,0.55)'; ctx.lineWidth=0.8;
  ctx.beginPath(); ctx.moveTo(-6,-24); ctx.lineTo(-7,-8); ctx.moveTo(6,-25); ctx.lineTo(5,-8); ctx.moveTo(-17,-15); ctx.lineTo(16,-16); ctx.stroke();
  for(const rx of [-12,-1,10]){ ctx.fillStyle='#1e293b'; ctx.beginPath(); ctx.arc(rx,-11,0.8,0,Math.PI*2); ctx.fill(); }
  // glowing coin emblem on the flank
  ctx.fillStyle='#f7931a'; ctx.beginPath(); ctx.arc(-1,-19,3.6,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#fff7ed'; ctx.font='800 5px Geist, Inter, sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('₿',-1,-18.7); ctx.textBaseline='alphabetic';
  // light strip along the spine
  ctx.strokeStyle=`rgba(34,211,238,${0.55+0.45*Math.sin(t*4)})`; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(-10,-23.3); ctx.lineTo(6,-24.2); ctx.stroke();
  leg(-7,0,false); leg(11,Math.PI,false);
  // head
  ctx.save(); ctx.translate(19,-19+Math.sin(step*2)*0.5);
  ctx.fillStyle=steel(-6,6); ctx.beginPath(); ctx.moveTo(-5,-5); ctx.lineTo(4,-5); ctx.lineTo(9,0); ctx.lineTo(8,5); ctx.lineTo(-3,5); ctx.lineTo(-6,1); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#1e293b'; ctx.fillRect(4,2.2,4.5,2.4);                                  // grille
  ctx.fillStyle='rgba(34,211,238,0.35)'; ctx.beginPath(); ctx.arc(2.2,-1.5,4,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#67e8f9'; ctx.fillRect(0.6,-2.6,3.4,1.8);                               // visor eye
  ctx.strokeStyle='#e2e8f0'; ctx.lineWidth=2; ctx.lineCap='round';                       // chrome horns
  ctx.beginPath(); ctx.moveTo(-3,-5); ctx.lineTo(-6,-10); ctx.lineTo(-2,-12.5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1.5,-5); ctx.lineTo(1,-10); ctx.lineTo(5.5,-11.5); ctx.stroke();
  ctx.strokeStyle='#94a3b8'; ctx.lineWidth=0.8; ctx.beginPath(); ctx.moveTo(-4,-5); ctx.lineTo(-5,-8.5); ctx.stroke();
  ctx.restore();
  ctx.restore();
}
function groveMechaHerd(P,t,clk,n){
  const {ctx,w,h}=P, base=h-24, s=1.75, y=base+15;
  const pos=groveVisitPos(P,t,clk,n,0.17,w*0.3,w*0.5); if(!pos) return;   // arrives last, behind its herd
  const x=pos.x, dir=pos.dir, v=pos.dir*pos.v;
  const step=groveReduce?0:t*6*Math.min(1,Math.abs(v)*2.5);
  if(!groveReduce && Math.abs(v)>0.3){ // stomp dust and sparks
    for(let k=0;k<4;k++){ const q=((t*1.3+k/4)%1); ctx.fillStyle=`rgba(148,163,184,${0.3*(1-q)})`; ctx.beginPath(); ctx.arc(x-dir*(22+q*18),y-2-q*7,2+q*4,0,Math.PI*2); ctx.fill(); }
    if(Math.sin(step)>0.95){ ctx.fillStyle='rgba(103,232,249,0.9)'; for(let k=0;k<3;k++) ctx.fillRect(x+(groveRand(k+Math.floor(t*4))-0.5)*30,y-1-groveRand(k+7)*4,1.4,1.4); }
  }
  P.hits.push({x,y:y-20*s,r:28*s,i:'m',kind:'mecha'});
  const at=P.animalTap, ak=(at&&at.kind==='mecha')?(t-at.t):9;
  if(ak<1.4){ const jump=Math.sin(Math.min(1,ak/1.4)*Math.PI)*26; ctx.save(); ctx.translate(0,-jump);
    if(jump>3){ ctx.fillStyle='rgba(103,232,249,0.5)'; ctx.beginPath(); ctx.moveTo(x-10,y); ctx.lineTo(x,y+jump*0.8); ctx.lineTo(x+10,y); ctx.closePath(); ctx.fill(); }
    groveDrawMecha(ctx,x,y,s,dir,step,t); ctx.restore(); }
  else groveDrawMecha(ctx,x,y,s,dir,step,t);
}

// ── Bull and bear markets ──
// Every holding keeps a short price history (one mark per day). An account's market mood is the price-only return of
// what it holds now over the last 30 days, so new contributions never count as gains.
// Real accounts use the prices you refresh or enter. Without 30 days of history yet, it falls back to how the
// account is doing since you bought. The demo runs a market simulation with realistic volatility for each asset.
const GROVE_WINDOW = 30;
const GROVE_ASSET = { // annual drift, annual volatility, how hard bull/bear regimes push it
  equity:   {mu:0.08, vol:0.16, amp:0.18},
  bond:     {mu:0.03, vol:0.05, amp:0.04},
  crypto:   {mu:0.15, vol:0.65, amp:0.70},
  gold:     {mu:0.05, vol:0.15, amp:0.12},
  silver:   {mu:0.05, vol:0.28, amp:0.22},
  platinum: {mu:0.03, vol:0.25, amp:0.20},
  palladium:{mu:0.03, vol:0.35, amp:0.28},
};
function groveAssetOf(h){
  const a=(state.accounts||[]).find(x=>x.id===h.accountId);
  if(a && a.type==='Gold') return groveMetalOf(h);
  if(groveIsCrypto(h)) return 'crypto';
  if(h.type==='Bond') return 'bond';
  return 'equity';
}
function groveMarketDay(){ return currentUser?.isDemo ? (_grove.simDay||0) : Math.floor(Date.now()/864e5); }

// record today's price for every holding (one mark per day, about four months kept)
function groveMarkPrices(){
  const day=groveMarketDay(); let changed=false;
  (state.portfolio||[]).forEach(h=>{
    const p=+h.price; if(!(p>0)) return;
    const m=h.marks||(h.marks=[]), last=m[m.length-1];
    if(last && last[0]===day){ if(last[1]!==p){ last[1]=p; changed=true; } }
    else if(!last || last[0]<day){ m.push([day,p]); changed=true; }
    let cut=0; while(cut<m.length-1 && m[cut+1][0]<=day-120) cut++;
    if(cut){ m.splice(0,cut); changed=true; }
  });
  if(changed && !currentUser?.isDemo){ clearTimeout(_grove.markSaveT); _grove.markSaveT=setTimeout(()=>{ if(typeof save==='function') save(); },3000); }
}
// price as of a given day: the last mark on or before it
function grovePriceOn(h,day){
  const m=h.marks||[]; let p=null;
  for(let i=0;i<m.length;i++){ if(m[i][0]<=day) p=m[i][1]; else break; }
  return p;
}
function groveMoodFor(pid){
  const day=groveMarketDay(), hs=(state.portfolio||[]).filter(h=>groveHoldingPlot(h)===pid && h.shares>0 && h.price>0);
  if(!hs.length) return null;
  let now=0, then=0, covered=0, start=day;
  hs.forEach(h=>{ const m=h.marks||[]; if(!m.length) return;
    let ref=grovePriceOn(h,day-GROVE_WINDOW), from=day-GROVE_WINDOW;
    if(ref==null && m[0][0]<=day-3){ ref=m[0][1]; from=m[0][0]; }
    if(ref==null) return;
    now+=h.shares*h.price; then+=h.shares*ref; covered++; start=Math.min(start,from); });
  let r, basis;
  if(covered && then>0){ r=now/then-1; basis = start<=day-GROVE_WINDOW ? (currentUser?.isDemo?'over the past month':'in the last 30 days') : `in the last ${day-start} days`; }
  else { const c=hs.reduce((s,h)=>s+h.shares*h.cost,0), v=hs.reduce((s,h)=>s+h.shares*h.price,0); if(!(c>0)) return null; r=v/c-1; basis='since you bought'; }
  const a=Math.abs(r);
  const kind = a<0.01 ? 'calm' : r>0 ? 'bull' : 'bear';
  return {r, kind, basis, n: kind==='calm' ? 0 : a>=0.10 ? 3 : a>=0.04 ? 2 : 1};
}
function groveRefreshMoods(){
  _grove.moods={};
  GROVE_PLOTS.forEach(p=>{ _grove.moods[p.id]=groveMoodFor(p.id); });
  // Mecha bull: each time crypto turns bull (or you open the page during one) there's a 1 in 1,000 roll.
  // If it hits, the mecha bull stays for the rest of that bull market.
  const ck=(_grove.moods.crypto||{}).kind||null;
  const pg=document.getElementById('page-investments'), seen=!!(pg && pg.offsetParent!==null);
  if(seen){
    if(ck==='bull' && _grove.prevCrypto!=='bull' && !_grove.mecha){
      if(_grove.mechaForce || Math.random()<1/1000){ _grove.mecha=true; clearTimeout(_grove.mechaT); _grove.mechaT=setTimeout(()=>{ if(typeof groveShare==='function' && !document.getElementById('inv-overlay')?.classList.contains('open')) groveShare('mecha'); },1500); }
    }
    _grove.prevCrypto=ck;
  }
  if(ck!=='bull') _grove.mecha=false;
  Object.values(_grove.plots||{}).forEach(P=>{
    const el=document.getElementById(`gp-${P.def.id}-mood`); if(!el) return;
    const m=_grove.moods[P.def.id];
    if(!m){ el.hidden=true; return; }
    el.hidden=false; el.className='grove-mood '+m.kind;
    const rr=Math.round(m.r*1000)/10, pct=(rr>0?'+':rr<0?'':'')+(rr===0?'0.0':rr.toFixed(1))+'%';
    el.innerHTML = `<i></i>${m.kind==='bull'?'Bull market':m.kind==='bear'?'Bear market':'Steady'} <b>${pct}</b> <span>${m.basis}</span>`;
    if(P.def.id==='crypto' && _grove.mecha && m.kind==='bull'){ el.innerHTML=`<i></i>Bull market <b>${pct}</b> <em>Mecha bull spotted</em>`; el.classList.add('mecha'); }
    el.title = m.kind==='calm' ? 'Less than 1% either way, so no bulls or bears are out.' : `Price moves only. Money you add doesn't count.`;
  });
}
// The herd reads the mood (scene code calls this)
function groveMarketMood(P){
  if(_grove.moodOverride) return _grove.moodOverride;
  const m=(_grove.moods||{})[P.def.id]; if(!m || !m.n) return null;
  return {kind:m.kind, n:m.n};
}

// ── demo market simulation ──
function groveGauss(){ let u=0,v=0; while(!u)u=Math.random(); while(!v)v=Math.random(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v); }
function groveSimInit(){
  if(_grove.sim) return;
  _grove.simDay=0;
  // Backfill 60 days of history that ends exactly at today's demo prices. Retry until the opening view
  // shows both a bull and a bear market somewhere, so the demo starts mixed.
  const port=state.portfolio||[], N=60;
  for(let tries=0; tries<15; tries++){
    _grove.sim={ reg:{eq:'bull', cr:'bear', mt:Math.random()<0.5?'bull':'bear'}, lock:false };
    const paths=port.map(()=>[1]);
    for(let d=1; d<=N; d++){
      _grove.sim.lock = d>N-30;                                  // the last month keeps its regimes
      if(d===N-29){ _grove.sim.reg.eq='bull'; _grove.sim.reg.cr='bear'; }
      const z=groveSimFactors();
      port.forEach((h,i)=>{ paths[i].push(paths[i][d-1]*(1+groveSimReturn(h,z))); });
    }
    _grove.sim.lock=false;
    port.forEach((h,i)=>{ const p=paths[i], end=p[N]; h.marks=[]; for(let d=0; d<=N; d++) h.marks.push([d-N, +(h.price*p[d]/end).toFixed(6)]); });
    const kinds=GROVE_PLOTS.map(p=>(groveMoodFor(p.id)||{}).kind);
    if(kinds.includes('bull') && kinds.includes('bear')) break;
  }
}
function groveSimFactors(){
  const s=_grove.sim;
  if(!s.lock) for(const k of ['eq','cr','mt']) if(Math.random()<1/40) s.reg[k]=s.reg[k]==='bull'?'bear':'bull'; // regimes last about 40 trading days
  return {eq:groveGauss(), cr:groveGauss(), mt:groveGauss()};
}
function groveSimReturn(h,z){
  const a=groveAssetOf(h), A=GROVE_ASSET[a], s=_grove.sim, dt=1/252;
  const reg = a==='crypto' ? s.reg.cr : (a==='equity'||a==='bond') ? s.reg.eq : s.reg.mt;
  const drift=(A.mu + A.amp*(reg==='bull'?1:-1))*dt, sd=A.vol*Math.sqrt(dt);
  const shock = a==='crypto' ? 0.35*z.eq+0.85*z.cr : a==='equity' ? 0.85*z.eq : a==='bond' ? 0.2*z.eq : 0.9*z.mt;
  const idio = Math.sqrt(Math.max(0,1-(a==='crypto'?0.845:a==='equity'?0.7225:a==='bond'?0.04:0.81)))*groveGauss();
  return Math.max(-0.5, drift + sd*(shock+idio));
}
// one simulated trading day
function groveSimDay(){
  groveSimInit();
  const z=groveSimFactors(); _grove.simDay++;
  const metalMove={};
  (state.portfolio||[]).forEach(h=>{
    const a=groveAssetOf(h);
    // every holding of the same metal moves together, since it's one spot price
    const r = (a in metalMove) ? metalMove[a] : groveSimReturn(h,z);
    if(GROVE_ASSET[a] && ['gold','silver','platinum','palladium'].includes(a)) metalMove[a]=r;
    h.price=Math.max(0.01, +(h.price*(1+r)).toFixed(6));
  });
  groveMarkPrices();
}
// live ticker: while you watch the demo, a trading day passes every 3 seconds
function groveSimLive(){
  clearInterval(_grove.liveT);
  if(!currentUser?.isDemo) return;
  _grove.liveT=setInterval(()=>{
    const page=document.getElementById('page-investments');
    if(!currentUser?.isDemo){ clearInterval(_grove.liveT); return; }
    if(document.hidden || !page || page.offsetParent===null) return;
    if(_grove.scrollHold && performance.now()<_grove.scrollHold) return;
    if(document.getElementById('inv-overlay')?.classList.contains('open')) return;
    groveSimDay();
    // While you're scrolling or tapping, only the grove's numbers update (cheap). The full holdings list
    // redraws once you've paused for a moment, so a tick never causes a hitch under your finger.
    if(performance.now()-(_grove.lastInput||0) < 1800){ renderGrove(); _grove.listStale=true; }
    else { renderPortfolio(); renderAllocator(); _grove.listStale=false; }
  },3000);
}

['wheel','touchstart','touchmove','pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,()=>{ _grove.lastInput=performance.now(); },{passive:true,capture:true}));
document.addEventListener('scroll',()=>{ _grove.lastInput=performance.now(); },{passive:true,capture:true});

// ── Share my grove ──
// Builds a 1080 x 1350 image (the 4:5 size Instagram, TikTok and X all show well) of your grove: each scene,
// its level, your streak, badges and rare finds. Dollar amounts are never on it.
const GROVE_SHARE_W = 1080;

function groveShareTile(def, w, h, opts){
  // render a fresh copy of the scene at a moment when its herd is out, without touching the live canvases
  const cv=document.createElement('canvas'), sc=(opts&&opts.scale)||2; cv.width=w*sc; cv.height=h*sc;
  const ctx=cv.getContext('2d'); ctx.setTransform(sc,0,0,sc,0,0);
  const tot=(_grove.tot||{})[def.id]||{contrib:0,value:0};
  const live=(_grove.plots||{})[def.id];
  const P={def, cv, ctx, w, h, parts:[], pulse:0, flash:0, cam:0, visible:true,
    disp:tot.contrib, dispGain:Math.max(0,tot.value-tot.contrib)};
  const seed=[...def.id].reduce((s,c)=>s+c.charCodeAt(0),0), first=2+groveRand(seed+4)*10;
  const t=first+GROVE_VISIT.walk+(opts&&opts.mecha?9:4);                       // mid-visit, everyone on screen
  const prev={mood:_grove.moodOverride, mecha:_grove.mecha};
  if(opts && opts.mecha){ _grove.moodOverride={kind:'bull',n:2}; _grove.mecha=true; }
  try{
    const k=def.kind;
    if(k==='tree') groveTree(P,t); else if(k==='tower') groveTower(P,t); else if(k==='field') groveField(P,t);
    else if(k==='coin') groveCoin(P,t); else if(k==='vault') groveVault(P,t); else groveHouse(P,t);
    groveFore(P,t);
  } finally { _grove.moodOverride=prev.mood; _grove.mecha=prev.mecha; }
  return cv;
}
function groveRoundRect(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
function groveLevelText(def, contrib){
  if(def.kind==='house'){ const si=groveStage(def,contrib); return def.stages[si] ? def.stages[si][1] : 'Breaking ground'; }
  const li=groveLevel(contrib); return `Level ${li+1}: ${def.levels[li]}`;
}
function groveShareStats(){
  const tot=_grove.tot||groveTotals();
  const plots=GROVE_PLOTS.filter(p=>!p.optional || tot[p.id].has);
  const levels=plots.reduce((s,p)=>s+(p.kind==='house'?Math.round(Math.min(1,tot[p.id].contrib/GROVE_FHSA_GOAL)*10):groveLevel(tot[p.id].contrib)+1),0);
  return { plots, tot, streak:groveStreak(), badges:(state.grove&&state.grove.badges||[]).length, levels };
}

async function groveShareImage(variant){
  try{ await document.fonts.ready; }catch(e){}
  const S=groveShareStats(), mecha=variant==='mecha';
  const W=GROVE_SHARE_W, H=1350, pad=48;
  const cv=document.createElement('canvas'); cv.width=W; cv.height=H; const x=cv.getContext('2d');
  const disp="'Bricolage Grotesque', 'Syne', sans-serif", body="Geist, Inter, sans-serif";
  // background
  const bg=x.createLinearGradient(0,0,0,H); bg.addColorStop(0,'#0f131b'); bg.addColorStop(1,'#090b10'); x.fillStyle=bg; x.fillRect(0,0,W,H);
  const gl=x.createRadialGradient(W*0.85,0,0,W*0.85,0,W*0.9); gl.addColorStop(0,mecha?'rgba(34,211,238,0.16)':'rgba(74,222,128,0.14)'); gl.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=gl; x.fillRect(0,0,W,H);
  // brand
  x.fillStyle='#4ade80'; groveRoundRect(x,pad,pad,52,52,13); x.fill();
  x.fillStyle='#08140c'; x.font=`800 34px ${disp}`; x.textAlign='center'; x.textBaseline='middle'; x.fillText('Q',pad+26,pad+28);
  x.textAlign='left'; x.fillStyle='#4ade80'; x.font=`700 30px ${disp}`; x.fillText('Qualisight',pad+68,pad+27);
  x.textBaseline='alphabetic';
  // title
  x.fillStyle='#e8edf8'; x.font=`800 ${mecha?66:72}px ${disp}`;
  x.fillText(mecha?'I found the mecha bull':'My money grove', pad, 210);
  x.fillStyle='#97a2b8'; x.font=`400 30px ${body}`;
  x.fillText(mecha?'It shows up in about 1 in 1,000 crypto bull markets.':'Growing a little every month.', pad, 258);
  // stat chips
  const chips=[];
  if(S.streak>0) chips.push([`${S.streak}-month streak`,'#4ade80']);
  chips.push([`${S.plots.length} account${S.plots.length===1?'':'s'} growing`,'#e8edf8']);
  if(S.badges) chips.push([`${S.badges} badge${S.badges===1?'':'s'}`,'#fbbf24']);
  if(_grove.mecha || mecha) chips.push(['Rare find: mecha bull','#67e8f9']);
  const jn=currentUser?.isDemo?0:groveRefJoined(); if(jn>0) chips.push([`${jn} friend${jn===1?'':'s'} invited`,'#a78bfa']);
  if(groveHasReward('aurora')) chips.push(['Founding grower','#fbbf24']);
  let cx=pad, cy=296; x.font=`600 26px ${body}`;
  chips.forEach(([txt,col])=>{ const tw=x.measureText(txt).width+44; if(cx+tw>W-pad){ cx=pad; cy+=62; }
    x.fillStyle='rgba(255,255,255,0.05)'; groveRoundRect(x,cx,cy,tw,50,25); x.fill(); x.strokeStyle='rgba(255,255,255,0.12)'; x.lineWidth=1.5; x.stroke();
    x.fillStyle=col; x.beginPath(); x.arc(cx+22,cy+25,6,0,Math.PI*2); x.fill();
    x.fillStyle='#e8edf8'; x.fillText(txt,cx+36,cy+34); cx+=tw+12; });
  // tiles
  const top=cy+86, footer=120, availH=H-top-footer;
  const list = mecha ? S.plots.filter(p=>p.id==='crypto') : S.plots;
  const cols = list.length<=2 ? 1 : 2, rows=Math.ceil(list.length/cols), gap=22, labelH=72;
  const tw=(W-pad*2-gap*(cols-1))/cols, th=Math.min((availH-gap*(rows-1))/rows-labelH, tw*(list.length===1?0.8:0.62));
  list.forEach((p,i)=>{
    const c=i%cols, r=Math.floor(i/cols), tx=pad+c*(tw+gap), ty=top+r*(th+labelH+gap);
    // draw each scene at its real height (280) and widen it to fit, so tall trees and towers never get clipped
    const sceneH=280, sceneW=Math.round(sceneH*tw/th), scale=Math.max(2,Math.ceil(tw/sceneW));
    const img=groveShareTile(p, sceneW, sceneH, {mecha: mecha && p.id==='crypto', scale});
    x.save(); groveRoundRect(x,tx,ty,tw,th+labelH,22); x.clip();
    x.fillStyle='#141821'; x.fillRect(tx,ty,tw,th+labelH);
    x.drawImage(img,tx,ty,tw,th);
    x.restore();
    x.strokeStyle='rgba(255,255,255,0.1)'; x.lineWidth=2; groveRoundRect(x,tx,ty,tw,th+labelH,22); x.stroke();
    // label: tag, name, level (never an amount)
    const ly=ty+th+labelH/2+2; x.font=`700 ${cols===1?24:20}px ${body}`;
    const tagW=x.measureText(p.tag).width+20; x.fillStyle=p.color; groveRoundRect(x,tx+18,ly-17,tagW,32,8); x.fill();
    x.fillStyle='#08140c'; x.textBaseline='middle'; x.fillText(p.tag,tx+28,ly);
    const tot=S.tot[p.id], lvl=groveLevelText(p,tot.contrib);
    x.fillStyle='#e8edf8'; x.font=`600 ${cols===1?28:22}px ${body}`; x.textAlign='right';
    let lt=lvl; while(x.measureText(lt).width>tw-tagW-60 && lt.length>4) lt=lt.slice(0,-2);
    x.fillText(lt===lvl?lvl:lt+'…',tx+tw-18,ly); x.textAlign='left'; x.textBaseline='alphabetic';
  });
  // footer
  x.fillStyle='rgba(255,255,255,0.08)'; x.fillRect(pad,H-footer+10,W-pad*2,1.5);
  x.fillStyle='#e8edf8'; x.font=`700 34px ${disp}`; x.fillText('Grow yours at qualisight.ca',pad,H-46);
  x.fillStyle='#6b7488'; x.font=`400 22px ${body}`; x.textAlign='right'; x.fillText('No dollar amounts shown',W-pad,H-50); x.textAlign='left';
  return cv;
}

function groveShareCaption(variant){
  if(variant==='pit') return pitShareCaption();
  if(variant==='wrapped') return wrCaption();
  const S=groveShareStats();
  if(variant==='mecha') return `I just found the 1 in 1,000 mecha bull in my money grove  Grow yours at qualisight.ca`;
  const best=S.plots.map(p=>({p,l:p.kind==='house'?-1:groveLevel(S.tot[p.id].contrib)})).sort((a,b)=>b.l-a.l)[0];
  const bits=[];
  if(best && best.l>=0) bits.push(`my ${best.p.tag} just reached Level ${best.l+1} (${best.p.levels[best.l]})`);
  if(S.streak>1) bits.push(`${S.streak} months in a row of adding money`);
  return `My money grove on Qualisight: ${bits.join(', ')||'just planted my first dollar'}. Grow yours at qualisight.ca`;
}

function groveShareEnsureModal(){
  if(document.getElementById('gs-overlay')) return;
  const el=document.createElement('div'); el.id='gs-overlay'; el.className='gs-overlay';
  el.innerHTML=`<div class="gs-sheet" role="dialog" aria-modal="true" aria-labelledby="gs-title">
    <div class="gs-head"><div><div class="gs-title" id="gs-title">Share your grove</div><div class="gs-sub" id="gs-sub">Levels, streak and badges only. No dollar amounts.</div></div>
      <button type="button" class="gs-x" onclick="groveShareClose()" aria-label="Close">×</button></div>
    <div class="gs-preview"><img id="gs-img" alt="Your money grove share image"><div class="gs-loading" id="gs-loading">Drawing your grove…</div></div>
    <div class="gs-caption"><span id="gs-cap"></span></div>
    <div class="gs-actions">
      <button type="button" class="gs-btn primary" id="gs-share" onclick="groveShareNative()">Share</button>
      <button type="button" class="gs-btn" onclick="groveShareDownload()">Save image</button>
      <button type="button" class="gs-btn" onclick="groveShareCopy()" id="gs-copy">Copy caption</button>
      <button type="button" class="gs-btn gs-chal" onclick="chalCopy(this)" id="gs-chal" hidden>Challenge a friend</button>
    </div></div>`;
  el.addEventListener('click',e=>{ if(e.target===el) groveShareClose(); });
  document.body.appendChild(el);
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && el.classList.contains('open')) groveShareClose(); });
}
async function groveShare(variant){
  groveShareEnsureModal();
  const ov=document.getElementById('gs-overlay'), img=document.getElementById('gs-img');
  _grove.shareVariant=variant||'grove';
  document.getElementById('gs-title').textContent = variant==='mecha' ? 'You found the mecha bull' : 'Share your grove';
  document.getElementById('gs-sub').textContent = variant==='mecha' ? 'About 1 in 1,000 crypto bull markets. Worth bragging about.' : 'Levels, streak and badges only. No dollar amounts.';
  document.getElementById('gs-cap').textContent = groveShareCaption(variant);
  chalButton(false);
  document.getElementById('gs-loading').textContent='Drawing your grove…'; img.alt='Your money grove share image';
  img.removeAttribute('src'); document.getElementById('gs-loading').hidden=false;
  ov.classList.add('open');
  const cv=await groveShareImage(variant);
  _grove.shareBlob = await new Promise(r=>cv.toBlob(r,'image/png'));
  if(_grove.shareUrl) URL.revokeObjectURL(_grove.shareUrl);
  _grove.shareUrl=URL.createObjectURL(_grove.shareBlob); img.src=_grove.shareUrl;
  document.getElementById('gs-loading').hidden=true;
  const file=new File([_grove.shareBlob],'my-money-grove.png',{type:'image/png'});
  const can = navigator.canShare && navigator.canShare({files:[file]});
  document.getElementById('gs-share').hidden = !can;
}
function groveShareClose(){ document.getElementById('gs-overlay')?.classList.remove('open'); }
async function groveShareNative(){
  if(!_grove.shareBlob) return;
  const file=new File([_grove.shareBlob],shareFileName(),{type:'image/png'});
  try{ await navigator.share({files:[file], text:groveShareCaption(_grove.shareVariant)}); }catch(e){ /* closed the share sheet */ }
}
function groveShareDownload(){
  if(!_grove.shareUrl) return;
  const a=document.createElement('a'); a.href=_grove.shareUrl; a.download=shareFileName();
  document.body.appendChild(a); a.click(); a.remove();
}
async function groveShareCopy(){
  const txt=groveShareCaption(_grove.shareVariant), b=document.getElementById('gs-copy');
  try{ await navigator.clipboard.writeText(txt); b.textContent='Copied'; }catch(e){ b.textContent='Copy failed'; }
  setTimeout(()=>{ b.textContent='Copy caption'; },1800);
}

// ── Invite friends, upgrade your grove ──
// Every user gets a short invite link. When a friend signs up with it and confirms their email, the inviter
// unlocks cosmetic upgrades. Nothing here involves money. Counting happens on the server (referrals.sql).
const GROVE_REWARDS = [
  {n:1,  id:'statue', name:'Golden bull statue', desc:'A small gold bull on a plinth outside your retirement tower',
   ic:'<path d="M4 20h16"/><path d="M7 20v-3h10v3"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5"/><path d="M9 9c-2-1-3-3-2-5 1 2 3 3 5 3s4-1 5-3c1 2 0 4-2 5"/>'},
  {n:3,  id:'pond',   name:'Lily pond', desc:'A little pond with lily pads beside your TFSA tree',
   ic:'<ellipse cx="12" cy="15" rx="9" ry="4"/><path d="M8 14.5a2 1.2 0 0 0 3 0"/><circle cx="15" cy="14" r="1.3"/><path d="M12 11V6M12 6c-2 0-3 1-3 2M12 6c2 0 3 1 3 2"/>'},
  {n:5,  id:'mailbox', name:'Mailbox and porch lamp', desc:'A mailbox and a lamp post that lights up at night at your first home',
   ic:'<path d="M5 21v-9"/><rect x="2.5" y="8" width="7" height="4.5" rx="2"/><path d="M9.5 9.5h2v-2"/><path d="M18 21V7"/><path d="M15.5 7h5l-1-3h-3z"/>'},
  {n:10, id:'aurora', name:'Northern lights', desc:'An aurora across your TFSA, RRSP and FHSA skies, and a Founding grower tag when you share',
   ic:'<path d="M3 15c3-6 6-6 9-2s6 4 9-2"/><path d="M3 19c3-4 6-4 9-1s6 3 9-1" opacity="0.6"/><path d="M8 4l.5 1.5L10 6l-1.5.5L8 8l-.5-1.5L6 6l1.5-.5z"/>'},
];
const GROVE_REF_RE = /^[A-Z0-9]{6}$/;

// remember an invite code from the link (first one wins), then tidy the address bar
(function groveCaptureRef(){
  try{
    const u=new URL(window.location.href), c=(u.searchParams.get('ref')||'').trim().toUpperCase();
    if(!c) return;
    if(GROVE_REF_RE.test(c) && !localStorage.getItem('qs_ref')) localStorage.setItem('qs_ref', c);
    u.searchParams.delete('ref'); history.replaceState(null,'',u.pathname+(u.searchParams.toString()?'?'+u.searchParams:'')+u.hash);
  }catch(e){}
})();

function groveRefJoined(){ return currentUser?.isDemo ? (_grove.refPreview?99:0) : ((_grove.ref&&_grove.ref.joined)||0); }
function groveHasReward(id){ const r=GROVE_REWARDS.find(x=>x.id===id); return !!r && (!!window._qsOwner || groveRefJoined()>=r.n); }
function groveRewardKey(){ return GROVE_REWARDS.filter(r=>groveHasReward(r.id)).map(r=>r.id[0]).join(''); }
function groveRefLink(){ return _grove.ref&&_grove.ref.code ? `https://qualisight.ca/?ref=${_grove.ref.code}` : ''; }

async function groveRefSync(){
  if(!currentUser || currentUser.isDemo || typeof sb==='undefined') return;
  const uid=currentUser.id, cacheKey='qs_ref_'+uid;
  if(!_grove.ref){ try{ _grove.ref=JSON.parse(localStorage.getItem(cacheKey)||'null'); }catch(e){} }
  _grove.refSyncedAt=Date.now();
  // 1. a new user who arrived through an invite link claims it (only counts once their email is confirmed)
  let pending=null; try{ pending=localStorage.getItem('qs_ref'); }catch(e){}
  if(pending){
    const { data, error } = await sb.rpc('claim_referral', { p_code: pending });
    if(!error){
      if(data!=='not_confirmed'){ try{ localStorage.removeItem('qs_ref'); }catch(e){} }
      if(data==='ok' && typeof showToast==='function') showToast('<strong>You joined with a friend\'s invite.</strong> Their grove just got an upgrade.');
    } else console.warn('claim_referral', error.message);
  }
  // 2. your own code and how many friends joined
  const { data, error } = await sb.rpc('my_referrals');
  if(error || !data){ console.warn('my_referrals', error?error.message:'no data'); _grove.refError=true; groveRefRender(); return; }
  _grove.refError=false;
  const prev=_grove.ref ? (_grove.ref.joined||0) : null;
  _grove.ref={ code:data.code, joined:+data.joined||0 };
  try{ localStorage.setItem(cacheKey, JSON.stringify(_grove.ref)); }catch(e){}
  if(prev!==null && _grove.ref.joined>prev && typeof showToast==='function'){
    const got=GROVE_REWARDS.filter(r=>r.n>prev && r.n<=_grove.ref.joined);
    showToast(`<strong>A friend joined Qualisight!</strong> ${got.length?`You unlocked ${got.map(r=>r.name.toLowerCase()).join(' and ')}.`:`That's ${_grove.ref.joined} so far.`}`);
  }
  groveRefRender();
}
function groveRefMaybeSync(){
  if(!currentUser || currentUser.isDemo) return;
  if(_grove.refUid!==currentUser.id){ _grove.refUid=currentUser.id; _grove.ref=null; groveRefSync(); return; }
  if(Date.now()-(_grove.refSyncedAt||0) > 5*60*1000) groveRefSync();   // re-check every few minutes while you use it
}

function groveRefRender(){
  const el=document.getElementById('grove-ref'); if(!el) return;
  const demo=!!currentUser?.isDemo, joined=groveRefJoined(), link=groveRefLink();
  const real=demo ? 0 : joined, next=GROVE_REWARDS.find(r=>r.n>real);
  let top;
  if(demo) top=`<div class="grove-ref-row"><span class="grove-ref-note">Create an account to get your own invite link.</span>
      <button type="button" class="grove-mini" onclick="groveRefPreview()" aria-pressed="${!!_grove.refPreview}">${_grove.refPreview?'Hide upgrades':'Preview upgrades'}</button>
      <button type="button" class="grove-share-btn" onclick="exitDemo()">Create account</button></div>`;
  else if(_grove.refError && !link) top=`<div class="grove-ref-row"><span class="grove-ref-note">Your invite link couldn't load right now. Try again in a bit.</span></div>`;
  else if(!link) top=`<div class="grove-ref-row"><span class="grove-ref-note">Getting your invite link…</span></div>`;
  else top=`<div class="grove-ref-row">
      <input class="grove-ref-link" id="grove-ref-link" readonly value="${link}" aria-label="Your invite link" onclick="this.select()">
      <button type="button" class="grove-mini" id="grove-ref-copy" onclick="groveRefCopy()">Copy link</button>
      ${navigator.share?`<button type="button" class="grove-share-btn" onclick="groveRefShare()">Invite</button>`:''}</div>`;
  const owner=!demo && !!window._qsOwner;
  const tiers=GROVE_REWARDS.map(r=>{ const got=demo ? !!_grove.refPreview : (owner || real>=r.n);
    return `<div class="grove-reward${got?' got':''}"><div class="grove-badge-ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r.ic}</svg></div>
      <div style="min-width:0"><b>${r.name}</b><span>${r.n} friend${r.n>1?'s':''} · ${r.desc}</span></div></div>`; }).join('');
  const prog = demo ? '' : owner ? `<div class="grove-ref-prog"><div class="grove-next">Owner account · every upgrade unlocked</div></div>` : next ? `<div class="grove-ref-prog"><div class="grove-next">${real} friend${real===1?'':'s'} joined · ${next.n-real} more for ${next.name.toLowerCase()}</div><div class="grove-bar"><i style="width:${Math.min(100,real/next.n*100).toFixed(0)}%;background:#a78bfa"></i></div></div>`
                         : `<div class="grove-ref-prog"><div class="grove-next">${real} friends joined · every upgrade unlocked. Thank you.</div></div>`;
  const html=`<div class="grove-badges-title">Invite friends <span>Upgrades for your grove when friends join. Just for looks, no money involved.</span></div>
    <div class="grove-ref-card">${top}${prog}<div class="grove-rewards">${tiers}</div>
    <div class="grove-ref-fine">A friend counts once they sign up with your link and confirm their email.</div></div>`;
  if(el.dataset.html!==html){ el.innerHTML=html; el.dataset.html=html; }
}
function groveRefPreview(){ _grove.refPreview=!_grove.refPreview; groveRefRender(); }
async function groveRefCopy(){
  const b=document.getElementById('grove-ref-copy'), link=groveRefLink(); if(!link) return;
  try{ await navigator.clipboard.writeText(link); b.textContent='Copied'; }catch(e){ document.getElementById('grove-ref-link')?.select(); b.textContent='Press Ctrl+C'; }
  setTimeout(()=>{ b.textContent='Copy link'; },1800);
}
async function groveRefShare(){
  const link=groveRefLink(); if(!link) return;
  try{ await navigator.share({ title:'Qualisight', text:"I'm growing my money grove on Qualisight. Try it free:", url:link }); }catch(e){}
}

// ── drawing the upgrades ──
// Golden bull statue: stands in the near foreground on the left of every scene (baked into the foreground layer).
function groveDrawStatue(x,px,ground,pal){
  const dk=pal?pal.dark:0.3;
  // plinth
  const pg=x.createLinearGradient(0,ground-14,0,ground); pg.addColorStop(0,groveMix('#8b93a5','#0a0d16',dk*0.6)); pg.addColorStop(1,groveMix('#4b5263','#0a0d16',dk*0.6));
  x.fillStyle=pg; x.fillRect(px-12,ground-8,24,8); x.fillRect(px-14,ground-2,28,2);
  x.fillStyle='rgba(255,255,255,0.08)'; x.fillRect(px-12,ground-8,24,1);
  // bull, charging right
  const by=ground-8, g=x.createLinearGradient(0,by-24,0,by); g.addColorStop(0,'#e9c46a'); g.addColorStop(0.5,'#c9971c'); g.addColorStop(1,'#7a5410');
  x.save(); x.translate(px,by); x.scale(0.8,0.8); x.fillStyle=g;
  [[-10,0],[-6,0],[5,0],[9,0]].forEach(([lx])=>x.fillRect(lx,-7,2.6,7));
  x.beginPath(); x.ellipse(-1,-11,12,6,-0.08,0,Math.PI*2); x.fill();
  x.beginPath(); x.ellipse(7,-13,6.5,6.5,0,0,Math.PI*2); x.fill();
  x.beginPath(); x.ellipse(14,-9,4.6,3.8,0.5,0,Math.PI*2); x.fill();
  x.strokeStyle='#fde68a'; x.lineWidth=1.8; x.lineCap='round';
  x.beginPath(); x.moveTo(12,-12); x.quadraticCurveTo(12,-18,16,-19); x.moveTo(15,-11.5); x.quadraticCurveTo(17,-16,21,-16); x.stroke();
  x.strokeStyle='#a16207'; x.lineWidth=1.3; x.beginPath(); x.moveTo(-13,-13); x.quadraticCurveTo(-18,-14,-17,-7); x.stroke();
  x.fillStyle='rgba(255,255,255,0.55)'; x.beginPath(); x.ellipse(-3,-15,6,1.6,-0.1,0,Math.PI*2); x.fill();
  x.restore();
}
// Northern lights: soft green and violet ribbons in the sky, drawn into the slow-refresh backdrop
function groveAurora(P,ctx,t,ph){
  const {w,h}=P, base=h-24, a={night:0.6, dusk:0.35, dawn:0.2, day:0}[ph]*(P.def.kind==='coin'?0.6:1);
  if(!a) return;
  ctx.save(); ctx.globalCompositeOperation='lighter';
  [[0.22,'74,222,128',26,0],[0.34,'45,212,191',20,2.1],[0.15,'167,139,250',16,4.2]].forEach(([yf,rgb,th,sd],k)=>{
    const y0=base*yf+8;
    ctx.beginPath();
    for(let x=-10;x<=w+10;x+=8){ const y=y0+Math.sin(x*0.018+t*0.25+sd)*10+Math.sin(x*0.041-t*0.18+sd)*5; x<0?ctx.moveTo(x,y):ctx.lineTo(x,y); }
    for(let x=w+10;x>=-10;x-=8){ const y=y0+Math.sin(x*0.018+t*0.25+sd)*10+Math.sin(x*0.041-t*0.18+sd)*5 - th - Math.sin(x*0.03+sd+t*0.3)*th*0.5; ctx.lineTo(x,y); }
    ctx.closePath();
    const g=ctx.createLinearGradient(0,y0-th*1.6,0,y0+6); g.addColorStop(0,`rgba(${rgb},0)`); g.addColorStop(0.7,`rgba(${rgb},${0.2*a})`); g.addColorStop(1,`rgba(${rgb},${0.04*a})`);
    ctx.fillStyle=g; ctx.fill();
  });
  ctx.restore();
}
// Lily pond: sits in the ground in front of the TFSA tree, reflecting the sky (baked into the mid layer)
function groveDrawPond(x,px,py,pal,season){
  const rx=32, ry=6, frozen=season==='winter';
  x.fillStyle=groveMix('#2b3a2a','#0a0d16',pal.dark*0.6); x.beginPath(); x.ellipse(px,py,rx+3,ry+1.6,0,0,Math.PI*2); x.fill();   // grassy rim
  const g=x.createLinearGradient(0,py-ry,0,py+ry);
  g.addColorStop(0,frozen?'rgba(203,213,225,0.6)':groveMix(pal.sky[2],'#ffffff',0.12)); g.addColorStop(1,frozen?'rgba(148,163,184,0.5)':groveMix(pal.sky[1],'#ffffff',0.04));
  x.fillStyle=g; x.beginPath(); x.ellipse(px,py,rx,ry,0,0,Math.PI*2); x.fill();
  x.strokeStyle=`rgba(${pal.warm},0.45)`; x.lineWidth=1; x.beginPath(); x.moveTo(px-14,py-1.5); x.lineTo(px+6,py-1.5); x.moveTo(px-4,py+1.5); x.lineTo(px+12,py+1.5); x.stroke();
  if(!frozen){
    const pad=groveMix('#3f8f57','#0a0d16',pal.dark*0.7);
    [[px-15,py+1,4.2],[px+13,py-1,3.4],[px+3,py+2.5,2.6]].forEach(([lx,ly,r],i)=>{ x.fillStyle=pad; x.beginPath(); x.ellipse(lx,ly,r,r*0.42,0,0.35,Math.PI*2-0.1); x.lineTo(lx,ly); x.fill(); });
    if(season==='spring'||season==='summer'){ x.fillStyle=groveMix('#f9a8d4','#0a0d16',pal.dark*0.5); x.beginPath(); x.arc(px+13,py-2,1.3,0,Math.PI*2); x.fill(); }
    x.strokeStyle=groveMix('#4d7c3a','#0a0d16',pal.dark*0.6); x.lineWidth=1.1;     // reeds at the back edge
    [[px+rx-4,9],[px+rx-1,12],[px+rx+2,8]].forEach(([rx2,hh])=>{ x.beginPath(); x.moveTo(rx2,py-1); x.quadraticCurveTo(rx2+1,py-hh*0.6,rx2-1,py-hh); x.stroke(); });
  }
}
// Mailbox and lamp post at the FHSA house (baked into the foreground; the lamp glows live at night)
function groveDrawMailbox(P,x,px,ground,pal){
  const post=groveMix('#5d4430','#0a0d16',pal.dark*0.5), box=groveMix('#8a3a34','#0a0d16',pal.dark*0.55);
  x.fillStyle=post; x.fillRect(px-0.9,ground-15,1.8,15);
  x.fillStyle=box; x.beginPath(); x.moveTo(px-5,ground-15); x.lineTo(px+5,ground-15); x.lineTo(px+5,ground-20); x.arc(px,ground-20,5,0,Math.PI,true); x.closePath(); x.fill();
  x.fillStyle=groveMix('#d9a441','#0a0d16',pal.dark*0.5); x.fillRect(px+5,ground-23,1.2,5); x.fillRect(px+5,ground-23,3,2);   // flag up
  const lx=px+16, lg=groveMix('#2a2f3b','#0a0d16',pal.dark*0.3);
  x.fillStyle=lg; x.fillRect(lx-0.9,ground-34,1.8,34); x.fillRect(lx-3,ground-2,6,2);
  x.beginPath(); x.moveTo(lx-3.5,ground-34); x.lineTo(lx+3.5,ground-34); x.lineTo(lx+2.5,ground-39); x.lineTo(lx-2.5,ground-39); x.closePath(); x.fill();
  x.fillStyle=groveMix('#fde68a','#0a0d16',pal.dark*0.35); x.fillRect(lx-2,ground-33.5,4,3.5);
  P.lamps.push({x:lx-(GROVE_PAR.fore+2), y:ground-32, small:true});
}

// ── Detailed scenes ──
// Each scene is lit from the side the sun (or moon) is on, has a little depth, and reacts to taps.
// Coordinates: base = h-24 is ground level. Everything here draws in "content" space (groveScene translates it).
function groveLight(P){ const [sx]=groveSunPos(P,_grove.ph||'day'); return sx < P.w/2 ? -1 : 1; } // -1 light from the left, 1 from the right
function groveSince(P,t,key){ const v=P[key]; return v==null ? 99 : t-v; }
function groveEaseOut(k){ return 1-Math.pow(1-Math.max(0,Math.min(1,k)),3); }
function groveRR(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
function groveQuad(ctx,a,b,c,d){ ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.lineTo(c[0],c[1]); ctx.lineTo(d[0],d[1]); ctx.closePath(); }

// ═════════════ RRSP: a glass tower that rises floor by floor ═════════════
function groveTower(P,t){
  const {ctx,w,h}=P, c=P.disp, s=groveGrowth(c);
  const gainRatio=Math.min(1,P.dispGain/Math.max(500,c*0.25));
  groveScene(P,gainRatio,t);
  if(c<1 && !(_grove.tot||{})[P.def.id]?.has){ groveEmpty(P,'Break ground here'); return; }
  const n=groveNight(), L=groveLight(P), base=h-24, li=groveLevel(c);
  const floors=Math.max(0,Math.round(s*42)), bw=Math.min(w*0.4,40+s*60), depth=Math.max(9,bw*0.24), dy=depth*0.5;
  const x0=w/2-(bw+depth)/2, pod=8, avail=h-78, fh=floors?Math.min(13,avail/floors):0, top=base-pod-floors*fh;

  // neighbouring blocks appear as you level up
  const block=(bx,bwid,bh,seed)=>{
    const d=bwid*0.28, ty=base-bh;
    ctx.fillStyle=L>0?'#2c3650':'#1a2131'; groveQuad(ctx,[bx+bwid,base],[bx+bwid+d,base-d*0.5],[bx+bwid+d,ty-d*0.5],[bx+bwid,ty]); ctx.fill();
    ctx.fillStyle='#252e44'; ctx.fillRect(bx,ty,bwid,bh);
    ctx.fillStyle='#323d58'; groveQuad(ctx,[bx,ty],[bx+d,ty-d*0.5],[bx+bwid+d,ty-d*0.5],[bx+bwid,ty]); ctx.fill();
    for(let r=0;r<Math.floor((bh-6)/8);r++) for(let k=0;k<3;k++){ const on=groveRand(seed*131+r*7+k)<0.2+n*0.45;
      ctx.fillStyle=on?(groveRand(seed+r+k*3)<0.7?'rgba(252,217,160,0.85)':'rgba(156,195,245,0.8)'):'rgba(150,180,230,0.08)'; ctx.fillRect(bx+3+k*(bwid-6)/3,ty+4+r*8,(bwid-6)/3-2,4); }
  };
  if(li>=3) block(x0-40,28,38+li*6,1);
  if(li>=5) block(x0+bw+depth+8,32,50+li*7,2);

  // shadow falls away from the light
  ctx.fillStyle='rgba(0,0,0,0.28)'; ctx.beginPath(); ctx.ellipse(w/2-L*14,base+2,(bw+depth)/2+16,4.5,0,0,Math.PI*2); ctx.fill();
  // podium with a lit lobby
  ctx.fillStyle='#2b3243'; ctx.fillRect(x0-6,base-pod,bw+12,pod);
  ctx.fillStyle='#232938'; groveQuad(ctx,[x0+bw+6,base],[x0+bw+6+depth,base-dy],[x0+bw+6+depth,base-pod-dy],[x0+bw+6,base-pod]); ctx.fill();
  ctx.fillStyle=n>0.3?`rgba(253,224,150,${0.55+n*0.35})`:'rgba(190,215,255,0.35)'; ctx.fillRect(x0+bw*0.32,base-pod+1.5,bw*0.36,pod-1.5);
  ctx.fillStyle='#1b2030'; ctx.fillRect(x0+bw*0.28,base-pod-1.5,bw*0.44,2);

  if(floors){
    const fy=base-pod;
    // side face: catches the light when the sun is on the right
    const sg=ctx.createLinearGradient(x0+bw,0,x0+bw+depth,0); sg.addColorStop(0,L>0?'#3b4b6c':'#1e2639'); sg.addColorStop(1,L>0?'#2f3c58':'#171d2c');
    ctx.fillStyle=sg; groveQuad(ctx,[x0+bw,fy],[x0+bw+depth,fy-dy],[x0+bw+depth,top-dy],[x0+bw,top]); ctx.fill();
    // front glass face with a sky reflection
    const fg=ctx.createLinearGradient(0,top,0,fy); fg.addColorStop(0,L<0?'#4a5d82':'#3b4c6e'); fg.addColorStop(1,L<0?'#2b3754':'#222c44');
    ctx.fillStyle=fg; ctx.fillRect(x0,top,bw,fy-top);
    // roof
    ctx.fillStyle='#55658a'; groveQuad(ctx,[x0,top],[x0+depth,top-dy],[x0+bw+depth,top-dy],[x0+bw,top]); ctx.fill();
    // windows: tap sends a wave of light up the building
    const cols=bw>90?5:bw>66?4:3, ww=(bw-(cols+1)*3)/cols, wh=Math.max(1.4,fh-3.5), wk=groveSince(P,t,'waveT'), wave=wk*30;
    for(let f=0;f<floors;f++){
      const y=fy-(f+1)*fh+1.6;
      if(f%6===5){ ctx.fillStyle='rgba(255,255,255,0.07)'; ctx.fillRect(x0,y-1.4,bw,1.2); }
      for(let k=0;k<cols;k++){
        const id=f*7+k, lit=groveRand(id)<0.18+n*0.48, gold=groveRand(id*3+1)<gainRatio*0.5, waveOn=wk<2.4 && Math.abs(f-wave)<1.8;
        const wx=x0+3+k*(ww+3);
        let col;
        if(waveOn) col='#fff6d5';
        else if(gold) col=`rgba(251,191,36,${groveReduce?0.9:0.78+0.2*Math.sin(t*2+id)})`;
        else if(lit) col=groveRand(id+7)<0.72?'rgba(252,217,160,0.9)':'rgba(156,195,245,0.85)';
        else col=n<0.4?'rgba(185,210,245,0.16)':'rgba(120,150,200,0.08)';
        if((lit||gold||waveOn) && n>0.5){ ctx.fillStyle='rgba(253,224,150,0.12)'; ctx.fillRect(wx-1,y-1,ww+2,wh+2); }
        ctx.fillStyle=col; ctx.fillRect(wx,y,ww,wh);
      }
      // side windows: two narrow panes per floor, a few lit after dark
      for(let k=0;k<2;k++){ const a=0.18+k*0.42, b=a+0.3, on=groveRand(f*11+k+300)<0.12+n*0.4;
        ctx.fillStyle=on?`rgba(252,217,160,${0.35+0.4*n})`:(L>0?'rgba(190,210,240,0.14)':'rgba(120,150,200,0.07)');
        groveQuad(ctx,[x0+bw+depth*a,y-dy*a],[x0+bw+depth*b,y-dy*b],[x0+bw+depth*b,y-dy*b+wh],[x0+bw+depth*a,y-dy*a+wh]); ctx.fill(); }
    }
    // a slow glint slides across the glass in daylight
    if(!groveReduce && n<0.7){ ctx.save(); ctx.beginPath(); ctx.rect(x0,top,bw,fy-top); ctx.clip();
      const gx=x0-bw+((t*10)%(bw*3)); ctx.fillStyle=`rgba(255,255,255,${0.06*(1-n)})`; groveQuad(ctx,[gx,fy],[gx+bw*0.25,fy],[gx+bw*0.25+90,top],[gx+90,top]); ctx.fill(); ctx.restore(); }
    // lit edge
    ctx.fillStyle='rgba(255,255,255,0.16)'; if(L<0) ctx.fillRect(x0,top,1.2,fy-top); else { ctx.strokeStyle='rgba(255,255,255,0.16)'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(x0+bw+depth,fy-dy); ctx.lineTo(x0+bw+depth,top-dy); ctx.stroke(); }
    // glass elevator riding the corner
    groveTowerExtras(P,t,{x0,bw,top,fy,floors,n,li});
    if(floors>10){ const k=(Math.sin(t*0.28)+1)/2, ey=fy-6-k*(fy-top-14); ctx.fillStyle='rgba(253,230,170,0.95)'; ctx.fillRect(x0+bw+1,ey-dy*0.08,3.2,5.5); ctx.fillStyle='rgba(253,230,170,0.18)'; ctx.fillRect(x0+bw-1,ey-3,7,11); }
  }

  // roof: a crane while it's growing, then antenna, water tank, helipad and spire as you level up
  const rx=x0+depth*0.5, ry=top-dy*0.5;
  if((Math.abs(P.disp-c)>5||P.pulse>0.05) && floors>0){
    const mx=x0+bw*0.7; ctx.strokeStyle='#fbbf24'; ctx.lineWidth=1.6;
    ctx.beginPath(); ctx.moveTo(mx,top); ctx.lineTo(mx,top-38); ctx.moveTo(mx-52,top-38); ctx.lineTo(mx+20,top-38); ctx.stroke();
    ctx.lineWidth=0.7; for(let yy=top;yy>top-38;yy-=5){ ctx.beginPath(); ctx.moveTo(mx-2,yy); ctx.lineTo(mx+2,yy-5); ctx.stroke(); }
    const sw=groveReduce?0:Math.sin(t*1.6)*3; ctx.strokeStyle='rgba(232,237,248,0.6)'; ctx.beginPath(); ctx.moveTo(mx-38,top-38); ctx.lineTo(mx-38+sw,top-20); ctx.stroke();
    ctx.fillStyle='#fbbf24'; ctx.fillRect(mx-41+sw,top-20,6,4);
  } else if(floors>8){
    ctx.strokeStyle='#8a94a8'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(rx+bw*0.6,ry); ctx.lineTo(rx+bw*0.6,ry-(li>=9?30:18)); ctx.stroke();
    ctx.fillStyle=(groveReduce||Math.sin(t*3)>0)?'#f87171':'#5a2a2a'; ctx.beginPath(); ctx.arc(rx+bw*0.6,ry-(li>=9?31:19),2.3,0,Math.PI*2); ctx.fill();
    if(li>=6){ const tx=rx+bw*0.2; ctx.fillStyle='#4b5466'; ctx.fillRect(tx,ry-12,10,9); ctx.fillStyle='#5b6478'; ctx.beginPath(); ctx.ellipse(tx+5,ry-12,5,1.8,0,0,Math.PI*2); ctx.fill(); ctx.fillRect(tx+1,ry-3,1.2,3); ctx.fillRect(tx+8,ry-3,1.2,3); }
    if(li>=8){ ctx.strokeStyle='rgba(253,224,150,0.7)'; ctx.lineWidth=1; ctx.beginPath(); ctx.ellipse(rx+bw*0.45,ry,8,3,0,0,Math.PI*2); ctx.stroke(); ctx.fillStyle='rgba(253,224,150,0.8)'; ctx.font='700 5px Geist, Inter, sans-serif'; ctx.textAlign='center'; ctx.fillText('H',rx+bw*0.45,ry+1.8); }
  }

  // street traffic, with headlights after dark
  if(!groveReduce) for(let i=0;i<2;i++){
    const dir=i?-1:1, sp=34+i*12, span=w+90, q=((t*sp+i*170)%span), x=dir>0?q-45:w+45-q, y=base+(dir>0?9:15);
    ctx.fillStyle=['#475569','#9a3412'][i]; groveRR(ctx,x-8,y-4,16,5,2); ctx.fill(); groveRR(ctx,x-4-dir,y-7,8,3.5,1.5); ctx.fill();
    ctx.fillStyle='rgba(180,210,240,0.5)'; ctx.fillRect(x-3-dir,y-6.5,6,2.2);
    ctx.fillStyle='#0b0d12'; ctx.beginPath(); ctx.arc(x-5,y+1,1.6,0,Math.PI*2); ctx.arc(x+5,y+1,1.6,0,Math.PI*2); ctx.fill();
    if(n>0.3){ ctx.fillStyle='rgba(254,249,195,0.95)'; ctx.fillRect(x+dir*7.5-0.8,y-3,1.6,1.6); ctx.fillStyle='rgba(248,113,113,0.9)'; ctx.fillRect(x-dir*7.5-0.8,y-3,1.6,1.6);
      ctx.fillStyle=`rgba(254,249,195,${0.12*n})`; ctx.beginPath(); ctx.moveTo(x+dir*8,y-2.5); ctx.lineTo(x+dir*34,y-7); ctx.lineTo(x+dir*34,y+3); ctx.closePath(); ctx.fill(); }
  }
  if(li>=5&&!groveReduce){ const x=((t*36)%(w+200))-100, y=38; ctx.fillStyle='rgba(232,237,248,0.55)'; ctx.fillRect(x,y,14,2.4); ctx.fillRect(x+4,y-3,4,8.5);
    if(Math.sin(t*5)>0.6){ ctx.fillStyle='#f87171'; ctx.fillRect(x+13,y,1.6,1.6); } }
  groveSnow(P,t);
}

// ═════════════ FHSA: your house goes up stage by stage ═════════════
function groveHouse(P,t){
  const {ctx,w,h}=P, p=Math.min(1,P.disp/GROVE_FHSA_GOAL);
  const gainRatio=Math.min(1,P.dispGain/Math.max(500,P.disp*0.25));
  const season=groveScene(P,gainRatio,t);
  if(P.disp<1 && !(_grove.tot||{})[P.def.id]?.has){ groveEmpty(P,'Your future home'); return; }
  const n=groveNight(), L=groveLight(P), base=h-24, g0=base-6;
  const hw=Math.min(146,w*0.46), depth=24, dy=11, hx=w/2-(hw+depth)/2, wallH=74;
  const seg=(lo,hi)=>Math.max(0,Math.min(1,(p-lo)/(hi-lo)));
  const sF=seg(0,0.05), sW=seg(0.05,0.2), sD=seg(0.2,0.35), sWi=seg(0.35,0.5), sR=seg(0.5,0.65), sC=seg(0.65,0.8), sG=seg(0.8,0.9), sDn=seg(0.9,1);
  const lightsOn = !P.lightsOff, warm=lightsOn ? Math.min(1,0.25+gainRatio*0.4+n*0.6) : 0;
  P.geo={};

  if(p<1){ ctx.setLineDash([3,5]); ctx.strokeStyle='rgba(167,139,250,0.3)'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(hx-10,g0); ctx.lineTo(hx-10,g0-wallH); ctx.lineTo(hx+hw/2,g0-wallH-46); ctx.lineTo(hx+hw+10,g0-wallH); ctx.lineTo(hx+hw+10,g0); ctx.stroke(); ctx.setLineDash([]); }
  // building materials while it's going up
  if(p>0.02 && p<0.9){ const mx=hx+hw+depth+14;
    ctx.fillStyle='#8b6a45'; for(let i=0;i<4;i++) ctx.fillRect(mx-i*1.5,g0+4-i*3,28,2.6);
    ctx.fillStyle='#9a4a3a'; for(let r=0;r<3;r++) for(let k=0;k<3-r;k++) ctx.fillRect(mx+2+k*7+r*3.5,g0-10-r*4,6,3.4); }
  // shadow
  if(sF>0){ ctx.fillStyle='rgba(0,0,0,0.26)'; ctx.beginPath(); ctx.ellipse(w/2-L*12,base+1,(hw+depth)/2+18,5,0,0,Math.PI*2); ctx.fill(); }
  // foundation
  if(sF>0){ ctx.fillStyle='#4b5163'; ctx.fillRect(hx-4,g0,(hw+8)*sF,6);
    if(sF>=1){ ctx.fillStyle='#3a3f4f'; groveQuad(ctx,[hx+hw+4,g0+6],[hx+hw+4+depth,g0+6-dy],[hx+hw+4+depth,g0-dy],[hx+hw+4,g0]); ctx.fill(); } }
  // walls with siding
  if(sW>0){ const wh=wallH*sW, wy=g0-wh;
    ctx.fillStyle=L>0?'#4c4374':'#2d2747'; groveQuad(ctx,[hx+hw,g0],[hx+hw+depth,g0-dy],[hx+hw+depth,wy-dy],[hx+hw,wy]); ctx.fill();
    const wg=ctx.createLinearGradient(0,wy,0,g0); wg.addColorStop(0,L<0?'#4d4475':'#433a68'); wg.addColorStop(1,L<0?'#3f3763':'#352e57');
    ctx.fillStyle=wg; ctx.fillRect(hx,wy,hw,wh);
    ctx.strokeStyle='rgba(255,255,255,0.05)'; ctx.lineWidth=1;
    for(let y=g0-5;y>wy;y-=5){ ctx.beginPath(); ctx.moveTo(hx,y); ctx.lineTo(hx+hw,y); ctx.moveTo(hx+hw,y); ctx.lineTo(hx+hw+depth,y-dy); ctx.stroke(); }
    ctx.fillStyle='rgba(226,220,245,0.3)'; ctx.fillRect(hx,wy,2.5,wh); ctx.fillRect(hx+hw-2.5,wy,2.5,wh);
  }
  // scaffolding while the walls go up
  if(p<1&&sW>0&&sR<1){ ctx.strokeStyle='rgba(251,191,36,0.45)'; ctx.lineWidth=1.1; const sh=wallH*sW+10, sx=hx-12;
    ctx.beginPath(); ctx.moveTo(sx,g0); ctx.lineTo(sx,g0-sh); ctx.moveTo(sx+7,g0); ctx.lineTo(sx+7,g0-sh); ctx.stroke();
    for(let y=g0-12;y>g0-sh;y-=16){ ctx.fillStyle='#8b6a45'; ctx.fillRect(sx-3,y,14,2); ctx.beginPath(); ctx.moveTo(sx,y+16); ctx.lineTo(sx+7,y); ctx.stroke(); } }
  // windows with frames, curtains and warm light
  const win=(x,y,ww,wh2,a)=>{
    ctx.fillStyle=`rgba(226,220,245,${0.6*a})`; ctx.fillRect(x-2,y-2,ww+4,wh2+4);
    if(warm>0.05){ const lg=ctx.createLinearGradient(0,y,0,y+wh2); lg.addColorStop(0,`rgba(253,214,140,${(0.35+0.6*warm)*a})`); lg.addColorStop(1,`rgba(251,176,96,${(0.3+0.6*warm)*a})`); ctx.fillStyle=lg; }
    else ctx.fillStyle=`rgba(${n<0.4?'165,195,235':'40,46,70'},${0.75*a})`;
    ctx.fillRect(x,y,ww,wh2);
    ctx.fillStyle=`rgba(167,139,250,${0.65*a})`; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+ww*0.3,y); ctx.lineTo(x,y+wh2*0.8); ctx.closePath(); ctx.moveTo(x+ww,y); ctx.lineTo(x+ww*0.7,y); ctx.lineTo(x+ww,y+wh2*0.8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle=`rgba(42,36,64,${a})`; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(x+ww/2,y); ctx.lineTo(x+ww/2,y+wh2); ctx.moveTo(x,y+wh2/2); ctx.lineTo(x+ww,y+wh2/2); ctx.stroke();
    ctx.fillStyle=`rgba(226,220,245,${0.7*a})`; ctx.fillRect(x-3,y+wh2+1,ww+6,2.4);
    if(warm>0.3 && n>0.4){ const pg=ctx.createRadialGradient(x+ww/2,base+3,1,x+ww/2,base+3,26); pg.addColorStop(0,`rgba(253,214,140,${0.12*warm*a})`); pg.addColorStop(1,'rgba(253,214,140,0)'); ctx.fillStyle=pg; ctx.fillRect(x+ww/2-26,base-8,52,20); }
  };
  if(sWi>0){ win(hx+14,g0-56,28,22,sWi); win(hx+hw-42,g0-56,28,22,sWi);
    // a small window on the side wall
    ctx.fillStyle=warm>0.05?`rgba(253,214,140,${(0.3+0.5*warm)*sWi})`:`rgba(120,140,190,${0.4*sWi})`;
    groveQuad(ctx,[hx+hw+7,g0-50-dy*0.3],[hx+hw+17,g0-50-dy*0.7],[hx+hw+17,g0-36-dy*0.7],[hx+hw+7,g0-36-dy*0.3]); ctx.fill(); }
  // front door, step and porch light
  if(sD>0){ const dw=20, dh=36*sD, dx=hx+hw/2-dw/2, dyy=g0-dh;
    ctx.fillStyle='rgba(226,220,245,0.55)'; ctx.fillRect(dx-2.5,dyy-2.5,dw+5,dh+2.5);
    const dg=ctx.createLinearGradient(dx,0,dx+dw,0); dg.addColorStop(0,'#8b5cf6'); dg.addColorStop(1,'#6d28d9'); ctx.fillStyle=dg; ctx.fillRect(dx,dyy,dw,dh);
    if(sD>=1){ ctx.strokeStyle='rgba(0,0,0,0.25)'; ctx.lineWidth=1; ctx.strokeRect(dx+3,dyy+4,dw-6,dh*0.38); ctx.strokeRect(dx+3,dyy+dh*0.52,dw-6,dh*0.38);
      ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.arc(dx+dw-4,dyy+dh*0.55,1.4,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#5b6275'; ctx.fillRect(dx-6,g0,dw+12,3); ctx.fillRect(dx-9,g0+3,dw+18,3);
      const lx=dx-7, ly=dyy+6; ctx.fillStyle='#2a2440'; ctx.fillRect(lx-2,ly,4,6); ctx.fillStyle=lightsOn&&n>0.3?'#fde68a':'#6b5f8f'; ctx.fillRect(lx-1.3,ly+1,2.6,4);
      if(lightsOn && n>0.3){ const lg=ctx.createRadialGradient(lx,ly+3,0,lx,ly+3,30); lg.addColorStop(0,`rgba(253,224,150,${0.3*n})`); lg.addColorStop(1,'rgba(253,224,150,0)'); ctx.fillStyle=lg; ctx.fillRect(lx-30,ly-27,60,60); } } }
  groveHouseExtras(P,t,{hx,hw,g0,sWi,sD,season});
  // roof with shingles and a gable window
  if(sR>0){ const eave=g0-wallH, peak=eave-46*sR;
    ctx.fillStyle=L>0?'#6a4cc4':'#4b3496'; groveQuad(ctx,[hx+hw/2,peak],[hx+hw/2+depth,peak-dy],[hx+hw+12+depth,eave-dy],[hx+hw+12,eave]); ctx.fill();
    const rg=ctx.createLinearGradient(0,peak,0,eave); rg.addColorStop(0,L<0?'#7c5ce0':'#6d4fc2'); rg.addColorStop(1,L<0?'#6748c4':'#5a3faa');
    ctx.fillStyle=rg; ctx.beginPath(); ctx.moveTo(hx-12,eave); ctx.lineTo(hx+hw/2,peak); ctx.lineTo(hx+hw+12,eave); ctx.closePath(); ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,0.18)'; ctx.lineWidth=0.8;
    for(let k=1;k<6;k++){ const q=k/6; ctx.beginPath(); ctx.moveTo(hx+hw/2+(hx+hw+12-(hx+hw/2))*q, peak+(eave-peak)*q); ctx.lineTo(hx+hw/2+depth+(hx+hw+12-(hx+hw/2))*q, peak-dy+(eave-peak)*q); ctx.stroke(); }
    ctx.strokeStyle='rgba(255,255,255,0.22)'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(hx-12,eave); ctx.lineTo(hx+hw/2,peak); ctx.lineTo(hx+hw+12,eave); ctx.stroke();
    if(sR>=1){ ctx.fillStyle=warm>0.05?`rgba(253,214,140,${0.4+0.4*warm})`:'rgba(120,140,190,0.5)'; ctx.beginPath(); ctx.arc(hx+hw/2,eave-16,5,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='rgba(226,220,245,0.6)'; ctx.lineWidth=1.2; ctx.stroke(); }
    if(season==='winter'){ ctx.fillStyle='rgba(232,237,248,0.85)'; ctx.beginPath(); ctx.moveTo(hx-12,eave); ctx.lineTo(hx+hw/2,peak); ctx.lineTo(hx+hw+12,eave); ctx.lineTo(hx+hw+4,eave-3); ctx.lineTo(hx+hw/2,peak+6); ctx.lineTo(hx-4,eave-3); ctx.closePath(); ctx.fill();
      groveQuad(ctx,[hx+hw/2,peak],[hx+hw/2+depth,peak-dy],[hx+hw/2+depth+6,peak-dy+4],[hx+hw/2+4,peak+4]); ctx.fill(); }
  }
  // brick chimney
  if(sC>0){ const cx=hx+hw*0.74+depth*0.45, ch=30*sC, cb=g0-wallH-dy*0.45-10, ct=cb-ch+8;
    ctx.fillStyle='#7a3b35'; ctx.fillRect(cx,ct,13,cb-ct); ctx.fillStyle='#5f2c28'; ctx.fillRect(cx+13,ct-2,4,cb-ct);
    ctx.strokeStyle='rgba(0,0,0,0.22)'; ctx.lineWidth=0.7; for(let y=ct+4;y<cb;y+=4){ ctx.beginPath(); ctx.moveTo(cx,y); ctx.lineTo(cx+13,y); ctx.stroke(); }
    ctx.fillStyle='#4b5163'; ctx.fillRect(cx-1.5,ct-3,17,3);
    P.geo.chimney=[cx+7,ct-4];
    if(sC>=1&&gainRatio>0.05&&!groveReduce){ for(let i=0;i<4;i++){ const k=(t*0.4+i/4)%1; ctx.fillStyle=`rgba(232,237,248,${0.22*(1-k)*Math.min(1,gainRatio*2)})`; ctx.beginPath(); ctx.arc(cx+7+Math.sin(t+i)*4,ct-6-k*40,4+k*7,0,Math.PI*2); ctx.fill(); } }
  }
  // garden: shaped bushes, flowers and a young tree
  if(sG>0){ const bush=season==='winter'?'#9aa6b8':season==='autumn'?'#9a4a1e':'#2f8a4f', hi=season==='winter'?'#e2e8f0':season==='autumn'?'#d9772f':'#5fd68f';
    const nb=Math.round(6*sG); for(let i=0;i<nb;i++){ const x=hx-6+i*((hw+12)/5); if(Math.abs(x-(hx+hw/2))<16) continue;
      ctx.fillStyle=bush; ctx.beginPath(); ctx.arc(x,g0+1,6,Math.PI,0); ctx.fill(); ctx.fillStyle=hi; ctx.globalAlpha=0.6; ctx.beginPath(); ctx.arc(x+L*2,g0-2,3,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1;
      if(season==='spring'||season==='summer'){ ctx.fillStyle=['#f9a8d4','#fde68a','#c4b5fd'][i%3]; ctx.beginPath(); ctx.arc(x-2,g0-3,1.3,0,Math.PI*2); ctx.arc(x+3,g0-1,1.2,0,Math.PI*2); ctx.fill(); } }
    if(sG>=1){ const tx=hx-30; ctx.fillStyle='#5d4430'; ctx.fillRect(tx-1.5,g0-24,3,26);
      ctx.fillStyle=season==='winter'?'rgba(226,232,240,0.8)':season==='autumn'?'#c2410c':'#2f8a4f'; ctx.beginPath(); ctx.arc(tx,g0-30,11,0,Math.PI*2); ctx.arc(tx-6,g0-24,8,0,Math.PI*2); ctx.arc(tx+6,g0-25,8,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(tx+L*4,g0-33,5,0,Math.PI*2); ctx.fill(); } }
  // picket fence with a gate at the path
  if(sDn>0){ const fx=hx-34, fw=(hw+depth+68)*sDn, gate=hx+hw/2;
    ctx.fillStyle='rgba(232,237,248,0.75)';
    for(let x=fx;x<fx+fw;x+=7){ if(Math.abs(x-gate)<13) continue; ctx.beginPath(); ctx.moveTo(x,base+1); ctx.lineTo(x,base-11); ctx.lineTo(x+1.6,base-14); ctx.lineTo(x+3.2,base-11); ctx.lineTo(x+3.2,base+1); ctx.closePath(); ctx.fill(); }
    ctx.fillRect(fx,base-9,Math.min(fw,gate-13-fx),1.6); ctx.fillRect(fx,base-4,Math.min(fw,gate-13-fx),1.6);
    if(fx+fw>gate+13){ ctx.fillRect(gate+13,base-9,fx+fw-gate-13,1.6); ctx.fillRect(gate+13,base-4,fx+fw-gate-13,1.6); } }
  // move-in ready: a sign in the yard
  if(p>=1){ const sx=hx+hw+depth+24; ctx.fillStyle='#5d4430'; ctx.fillRect(sx,g0-22,2,24); ctx.fillStyle='#f8fafc'; groveRR(ctx,sx-12,g0-30,26,13,2); ctx.fill();
    ctx.fillStyle='#16a34a'; ctx.font='800 7px Geist, Inter, sans-serif'; ctx.textAlign='center'; ctx.fillText('READY',sx+1,g0-21); }
  groveSnow(P,t);
}

// ═════════════ Taxable: a farm whose fields fill in ═════════════
function groveField(P,t){
  const {ctx,w,h}=P, c=P.disp;
  const gainRatio=Math.min(1,P.dispGain/Math.max(500,c*0.25));
  const season=groveScene(P,gainRatio,t);
  if(c<1 && !(_grove.tot||{})[P.def.id]?.has){ groveEmpty(P,'Till the soil'); return; }
  const n=groveNight(), L=groveLight(P), li=groveLevel(c), base=h-24;
  // how far along the whole journey we are: the level plus progress inside it (0 to 9)
  const lo=li?GROVE_MILESTONES[li-1]:0, hi=GROVE_MILESTONES[li], q=hi?Math.min(1,Math.max(0,(c-lo)/(hi-lo))):1, g=li+q;
  const H=Math.round(base-Math.max(64,(base-20)*0.42));           // horizon of the field
  const N=9, rowY=k=>H+(base+6-H)*Math.pow(k/N,1.55);              // perspective rows, packed toward the back
  const vx=w*0.5, vy=H-70;                                         // vanishing point for the furrows
  const winter=season==='winter';
  const sunlit=n<0.5;

  // --- the land: a soft soil gradient, lighter where it meets the sky
  const soil=ctx.createLinearGradient(0,H,0,base+6);
  const top=winter?'#c9d3e2':g<4?'#6b4f36':'#3f6b3a', bot=winter?'#a9b6c9':g<4?'#4a3423':'#2a4a28';
  soil.addColorStop(0,groveMix(top,'#0b0f19',0.18+n*0.3)); soil.addColorStop(1,groveMix(bot,'#06080e',0.3+n*0.32));
  ctx.fillStyle=soil; ctx.beginPath(); ctx.moveTo(-20,base+8); ctx.lineTo(-20,H); for(let x=-20;x<=w+20;x+=10) ctx.lineTo(x,H+Math.sin(x*0.02)*1.5); ctx.lineTo(w+20,base+8); ctx.closePath(); ctx.fill();
  // haze along the horizon so the field sits in the landscape
  const hz=ctx.createLinearGradient(0,H-4,0,H+26); hz.addColorStop(0,`rgba(${GROVE_PHASE[_grove.ph||'day'].warm},${0.10+0.08*(1-n)})`); hz.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=hz; ctx.fillRect(0,H-4,w,30);

  // --- a dirt lane to the barn once the farm is built
  if(li>=6){ const bx=w*0.70;
    ctx.fillStyle=groveMix(winter?'#dfe6ef':'#8a6a48','#0b0f19',0.3+n*0.45);
    ctx.beginPath(); ctx.moveTo(w*0.56,base+8); ctx.lineTo(w*0.70,base+8); ctx.lineTo(bx+6,H+3); ctx.lineTo(bx-2,H+3); ctx.closePath(); ctx.fill(); }

  // --- furrows: stripes across, and lines that run back to the horizon
  for(let k=1;k<=N;k++){ const y0=rowY(k-1), y1=rowY(k);
    ctx.fillStyle=winter?`rgba(255,255,255,${0.05+0.03*(k%2)})`:`rgba(30,18,10,${(k%2?0.18:0.06)*(g<4?1:0.6)})`; ctx.fillRect(0,y0,w,y1-y0); }
  for(let k=1;k<=N;k++){ const y=rowY(k), sc=0.35+0.75*Math.pow(k/N,1.2);
    ctx.strokeStyle=winter?'rgba(255,255,255,0.22)':`rgba(214,170,120,${(g<4?0.30:0.12)*(0.5+0.5*k/N)})`; ctx.lineWidth=Math.max(1,1.6*sc);
    ctx.beginPath(); ctx.moveTo(0,y-1.5*sc); ctx.lineTo(w,y-1.5*sc); ctx.stroke(); }
  ctx.strokeStyle=winter?'rgba(255,255,255,0.10)':`rgba(20,12,6,${g<4?0.28:0.14})`; ctx.lineWidth=1;
  for(let i=-10;i<=10;i++){ const bxp=vx+i*w*0.085; ctx.beginPath(); ctx.moveTo(vx+(bxp-vx)*((H-vy)/(base+8-vy)),H); ctx.lineTo(bxp,base+8); ctx.stroke(); }

  // --- landmarks on the horizon, drawn before the crops so tall wheat stands in front
  const sh=0.9+Math.min(0.25,w/1400);                              // landmark size
  const lit = n>0.4;
  if(li>=8){ // orchard trees and the farmhouse, back left
    [[w*0.07,1],[w*0.12,0.8],[w*0.31,0.9]].forEach(([tx,k],i)=>{ const ty=H+2, r=11*k*sh;
      ctx.fillStyle=groveMix('#4a3423','#05070b',0.3+n*0.4); ctx.fillRect(tx-1.5,ty-r*0.9,3,r*0.9);
      ctx.fillStyle=groveMix(winter?'#c9d3e2':season==='autumn'?'#b4652a':'#2f7d47','#05070b',0.25+n*0.5); ctx.beginPath(); ctx.arc(tx,ty-r*1.3,r,0,Math.PI*2); ctx.fill();
      if(!winter && season!=='autumn'){ ctx.fillStyle=groveMix('#ef4444','#05070b',n*0.5); for(let j=0;j<4;j++){ ctx.beginPath(); ctx.arc(tx+Math.cos(j*1.7+i)*r*0.55,ty-r*1.3+Math.sin(j*2.3+i)*r*0.5,1.4,0,Math.PI*2); ctx.fill(); } } });
    const hx=w*0.19, hw=44*sh, hh=26*sh, hy=H+3;
    ctx.fillStyle=groveMix('#e8e1d3','#0b0f19',0.15+n*0.55); ctx.fillRect(hx-hw/2,hy-hh,hw,hh);
    ctx.fillStyle=groveMix('#4b5563','#0b0f19',n*0.5); ctx.beginPath(); ctx.moveTo(hx-hw/2-4,hy-hh); ctx.lineTo(hx,hy-hh-17*sh); ctx.lineTo(hx+hw/2+4,hy-hh); ctx.closePath(); ctx.fill();
    ctx.fillStyle=groveMix('#7c2d12','#0b0f19',n*0.4); ctx.fillRect(hx+hw*0.22,hy-hh-15*sh,5*sh,9*sh);
    const win = lit?'rgba(253,214,140,0.95)':'rgba(140,170,200,0.55)';
    ctx.fillStyle=win; ctx.fillRect(hx-hw*0.36,hy-hh*0.72,7*sh,6*sh); ctx.fillRect(hx+hw*0.2,hy-hh*0.72,7*sh,6*sh);
    ctx.fillStyle=groveMix('#7c4a2a','#0b0f19',n*0.4); ctx.fillRect(hx-3.5*sh,hy-11*sh,7*sh,11*sh);
    ctx.fillStyle=groveMix('#c9bfae','#0b0f19',0.2+n*0.5); ctx.fillRect(hx-hw/2-6,hy-9*sh,6,9*sh); // porch post
    if(lit){ const gl=ctx.createRadialGradient(hx,hy-hh*0.6,2,hx,hy-hh*0.6,46); gl.addColorStop(0,'rgba(253,214,140,0.22)'); gl.addColorStop(1,'rgba(253,214,140,0)'); ctx.fillStyle=gl; ctx.fillRect(hx-50,hy-hh-40,100,80); }
    if(!groveReduce) for(let i=0;i<4;i++){ const k=((t*0.25+i/4)%1), sx=hx+hw*0.22+2.5*sh+Math.sin(t+i)*2+k*8, sy=hy-hh-16*sh-k*26;
      ctx.fillStyle=`rgba(210,214,224,${0.30*(1-k)})`; ctx.beginPath(); ctx.arc(sx,sy,2+k*4,0,Math.PI*2); ctx.fill(); }
    P.geo=P.geo||{}; P.geo.chimney=[hx+hw*0.22+2.5*sh,hy-hh-16*sh];
  }
  if(li>=6){ // red barn with a gambrel roof, back right
    const bx=w*0.70, bw=50*sh, bh=34*sh, by=H+3-bh, d=12*sh;
    ctx.fillStyle=groveMix(L>0?'#8f3530':'#6a2621','#05070b',n*0.5); groveQuad(ctx,[bx+bw/2,H+3],[bx+bw/2+d,H-2],[bx+bw/2+d,by-5],[bx+bw/2,by]); ctx.fill();
    ctx.fillStyle=groveMix('#a63a33','#05070b',n*0.5); ctx.fillRect(bx-bw/2,by,bw,bh);
    ctx.fillStyle=groveMix('#7a2925','#05070b',n*0.5); ctx.beginPath(); ctx.moveTo(bx-bw/2-3,by); ctx.lineTo(bx-bw/2+7*sh,by-12*sh); ctx.lineTo(bx,by-20*sh); ctx.lineTo(bx+bw/2-7*sh,by-12*sh); ctx.lineTo(bx+bw/2+3,by); ctx.closePath(); ctx.fill();
    ctx.strokeStyle=`rgba(240,236,228,${0.85-n*0.35})`; ctx.lineWidth=1.4; const dw=18*sh, dh=bh*0.62;
    ctx.strokeRect(bx-dw/2,H+3-dh,dw,dh); ctx.beginPath(); ctx.moveTo(bx-dw/2,H+3-dh); ctx.lineTo(bx+dw/2,H+3); ctx.moveTo(bx+dw/2,H+3-dh); ctx.lineTo(bx-dw/2,H+3); ctx.stroke();
    ctx.fillStyle=lit?'rgba(253,214,140,0.9)':groveMix('#3b1513','#05070b',n*0.4); ctx.fillRect(bx-4*sh,by-11*sh,8*sh,6*sh);
    if(winter){ ctx.fillStyle='rgba(232,237,248,0.85)'; ctx.beginPath(); ctx.moveTo(bx-bw/2-3,by); ctx.lineTo(bx-bw/2+7*sh,by-12*sh); ctx.lineTo(bx,by-20*sh); ctx.lineTo(bx+bw/2-7*sh,by-12*sh); ctx.lineTo(bx+bw/2+3,by); ctx.lineTo(bx+bw/2-2,by-2); ctx.lineTo(bx,by-17*sh); ctx.lineTo(bx-bw/2+2,by-2); ctx.closePath(); ctx.fill(); }
    const va=groveReduce?0:Math.sin(t*0.4)*0.6, wy=by-20*sh; ctx.strokeStyle=groveMix('#2a2f3b','#05070b',n*0.3); ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(bx,wy); ctx.lineTo(bx,wy-8); ctx.moveTo(bx-Math.cos(va)*5,wy-7); ctx.lineTo(bx+Math.cos(va)*5,wy-7); ctx.stroke();
    if(li>=8){ [[bx-bw/2-14,H+5],[bx-bw/2-25,H+7],[bx+bw/2+8+d,H+6]].forEach(([x,y])=>{ ctx.fillStyle=groveMix('#c9a25e','#05070b',n*0.5); ctx.beginPath(); ctx.ellipse(x,y-4,6,4.5,0,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='rgba(120,80,30,0.5)'; ctx.lineWidth=0.8; ctx.beginPath(); ctx.arc(x,y-4,2.5,0,Math.PI*2); ctx.stroke(); }); }
  }
  if(li>=7){ // silo
    const sx=w*0.70+30*sh, sw=15*sh, st=H+3-58*sh;
    const sg=ctx.createLinearGradient(sx,0,sx+sw,0); sg.addColorStop(0,groveMix(L<0?'#c2c9d6':'#7d8597','#05070b',n*0.5)); sg.addColorStop(1,groveMix(L<0?'#7d8597':'#c2c9d6','#05070b',n*0.5));
    ctx.fillStyle=sg; ctx.fillRect(sx,st,sw,H+3-st); ctx.beginPath(); ctx.arc(sx+sw/2,st,sw/2,Math.PI,0); ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,0.18)'; ctx.lineWidth=0.8; for(let y=st+8;y<H+3;y+=9){ ctx.beginPath(); ctx.moveTo(sx,y); ctx.lineTo(sx+sw,y); ctx.stroke(); }
  }

  // --- crops: the main show. Each row grows from the front back as you level up.
  const gk=groveSince(P,t,'gustT'), gx=P.gustX||0;
  const blade={spring:'#6ee7a0', summer:'#34b46a', autumn:'#a3884d', winter:'#9aa8bb'}[season];
  const head={spring:'#a7f3c4', summer:'#e9c46a', autumn:'#d6a85a', winter:'#e2e8f0'}[season];
  const shade=x=>groveMix(x,'#05070b',0.08+n*0.3);
  for(let k=1;k<=N;k++){
    const y=rowY(k), sc=0.35+0.75*Math.pow(k/N,1.2), front=k/N;
    // crop stage for this row: front rows lead the way inside "first rows"
    let st=g;
    if(g>=3 && g<4) st = front > 1-(g-3) ? 4+ (g-3)*0.6 : 3;
    const gap=Math.max(7, 16*sc), cnt=Math.ceil(w/gap)+2, off=(k%2)*gap/2-gap;
    ctx.globalAlpha=0.6+0.4*front;
    for(let i=0;i<cnt;i++){
      const x=off+i*gap+(groveRand(k*131+i)-0.5)*gap*0.25;
      if(li>=6){ const fy=(y-H)/(base+8-H), lc=w*0.70+(w*0.63-w*0.70)*fy, hw=3+w*0.07*fy; if(Math.abs(x-lc)<hw) continue; } // keep the lane to the barn clear
      let sway=groveReduce?0:Math.sin(t*1.4+i*0.35+k*0.8)*1.8*sc*(0.6+0.5*Math.max(0,Math.sin(t*0.5-x*0.02)));
      if(gk<2.2){ const dist=x-gx, frontW=gk*170, wv=Math.exp(-Math.pow(Math.abs(dist)-frontW,2)/(2*20*20)); sway+=Math.sign(dist||1)*wv*8*sc*(1-gk/2.2); }
      const r=groveRand(k*977+i*13);
      if(st<1){ // bare soil: little clods
        if(r<0.55){ ctx.fillStyle=shade(winter?'#e2e8f0':'#8a6a48'); ctx.beginPath(); ctx.ellipse(x,y-1,2.4*sc+1,1.4*sc+0.7,0,0,Math.PI*2); ctx.fill(); }
        continue; }
      if(st<2){ // seeded: seeds sitting in the furrow, more of them as you go
        if(r<0.35+0.65*(st-1)){ ctx.fillStyle=shade(winter?'#f1f5f9':'#f5e6b8'); ctx.beginPath(); ctx.ellipse(x,y-1.2,1.9*sc+0.8,1.4*sc+0.6,0,0,Math.PI*2); ctx.fill();
          ctx.fillStyle='rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(x-0.5*sc,y-1.8*sc,0.7*sc+0.2,0,Math.PI*2); ctx.fill(); }
        continue; }
      if(st<3){ // sprouts: two small leaves, getting taller
        const hh=(3+7*(st-2))*sc+2; ctx.strokeStyle=shade(blade); ctx.lineWidth=1.5*sc+0.5; ctx.lineCap='round';
        ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+sway*0.3,y-hh); ctx.stroke();
        ctx.fillStyle=shade(blade); ctx.beginPath(); ctx.ellipse(x+sway*0.3-2.6*sc,y-hh,3*sc+0.6,1.5*sc+0.4,-0.5,0,Math.PI*2); ctx.ellipse(x+sway*0.3+2.6*sc,y-hh,3*sc+0.6,1.5*sc+0.4,0.5,0,Math.PI*2); ctx.fill();
        continue; }
      // stalks: grow from short green plants to tall wheat with heads
      const grow=Math.min(1,(st-3)/3), hh=((winter?0.35:1)*(8+24*grow))*sc*(0.85+r*0.3);
      ctx.strokeStyle=shade(grow<0.5?blade:groveMix(blade,head,(grow-0.5)*1.2)); ctx.lineCap='round'; ctx.lineWidth=1.7*sc;
      for(const dx of [-3,0,3]){ ctx.beginPath(); ctx.moveTo(x+dx*sc*0.4,y); ctx.quadraticCurveTo(x+dx*sc+sway*0.4,y-hh*0.55,x+dx*sc*1.1+sway,y-hh*(dx?0.78:1)); ctx.stroke(); }
      if(st>=5 && !winter){ // heads of grain; market gains turn some of them gold
        const isGold=groveRand(k*31+i*7)<gainRatio*0.6;
        ctx.fillStyle=isGold?'#fbbf24':shade(head); ctx.beginPath(); ctx.ellipse(x+sway,y-hh-3*sc,2.1*sc,4.4*sc,sway*0.04,0,Math.PI*2); ctx.fill();
        if(isGold){ ctx.fillStyle='rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(x+sway+L*0.8*sc,y-hh-4.6*sc,0.9*sc,0,Math.PI*2); ctx.fill(); } }
      if(winter && st>=4){ ctx.fillStyle='rgba(232,237,248,0.85)'; ctx.beginPath(); ctx.arc(x+sway,y-hh,1.5*sc,0,Math.PI*2); ctx.fill(); }
    }
    // the scarecrow stands in the middle of the field, in its own row
    if(li>=5 && k===6){ const x=w*0.32, y0=y;
      ctx.globalAlpha=1; ctx.strokeStyle=groveMix('#6b4f36','#05070b',n*0.5); ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(x,y0); ctx.lineTo(x,y0-44); ctx.moveTo(x-15,y0-33); ctx.lineTo(x+15,y0-33); ctx.stroke();
      ctx.fillStyle=groveMix('#3f6e8c','#05070b',n*0.5); ctx.beginPath(); ctx.moveTo(x-9,y0-35); ctx.lineTo(x+9,y0-35); ctx.lineTo(x+7,y0-19); ctx.lineTo(x-7,y0-19); ctx.closePath(); ctx.fill();
      ctx.fillStyle=groveMix('#b45309','#05070b',n*0.5); ctx.fillRect(x+1,y0-30,4,4);
      ctx.fillStyle=groveMix('#d6b46b','#05070b',n*0.45); ctx.beginPath(); ctx.arc(x,y0-49,6,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#1c120b'; ctx.fillRect(x-3,y0-50,1.4,1.4); ctx.fillRect(x+1.6,y0-50,1.4,1.4);
      ctx.fillStyle=groveMix('#8a2f2a','#05070b',n*0.45); ctx.fillRect(x-10,y0-56,20,3.5); ctx.fillRect(x-5,y0-63,10,7);
      if(groveSince(P,t,'gustT')>6){ const cx2=x+13, cy2=y0-35; ctx.fillStyle='#14161d'; ctx.beginPath(); ctx.ellipse(cx2,cy2,3.6,2.4,0,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(cx2+3,cy2-2,1.8,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.moveTo(cx2+4.6,cy2-2.4); ctx.lineTo(cx2+7,cy2-1.6); ctx.lineTo(cx2+4.6,cy2-1.2); ctx.closePath(); ctx.fill(); }
      P.geo=P.geo||{}; P.geo.crow=[x+13,y0-37];
    }
  }
  ctx.globalAlpha=1;

  // --- moonlight on the field at night, so it stays readable
  if(n>0.6){ const ml=ctx.createLinearGradient(0,H,0,base+8); ml.addColorStop(0,'rgba(170,190,230,0.16)'); ml.addColorStop(1,'rgba(170,190,230,0.05)'); ctx.fillStyle=ml; ctx.fillRect(0,H,w,base+8-H); }

  // --- split-rail fence along the front, with lanterns on the homestead
  if(li>=4){ const fc=groveMix('#a07a52','#05070b',n*0.3); ctx.fillStyle=fc;
    for(let x=8;x<w;x+=26){ ctx.fillRect(x,base-8,3,14); if(li>=8 && (x/26|0)%4===1){ ctx.fillStyle=lit?'rgba(253,214,140,0.95)':'rgba(253,214,140,0.5)'; ctx.fillRect(x-1,base-9,4.4,4); if(lit){ const lg=ctx.createRadialGradient(x+1,base-7,1,x+1,base-7,16); lg.addColorStop(0,'rgba(253,214,140,0.28)'); lg.addColorStop(1,'rgba(253,214,140,0)'); ctx.fillStyle=lg; ctx.fillRect(x-16,base-23,34,32); } ctx.fillStyle=fc; } }
    ctx.fillRect(0,base-5,w,2.2); ctx.fillRect(0,base+1,w,2.2); }

  // --- the tractor works the front path on a big farm
  if(li>=7){ const span=w-80, ph2=groveReduce?0.4:t*0.07, kk=(Math.sin(ph2)+1)/2, dir=Math.cos(ph2)>=0?1:-1, tx=40+kk*span, ty=base+6;
    ctx.save(); ctx.translate(tx,ty); ctx.scale(dir,1);
    ctx.fillStyle=groveMix('#16a34a','#05070b',n*0.4); ctx.fillRect(-11,-10,18,7); ctx.fillRect(-4,-18,9,9);
    ctx.fillStyle=lit?'rgba(254,249,195,0.7)':'rgba(190,220,255,0.6)'; ctx.fillRect(-2.5,-16.5,5.5,5);
    ctx.fillStyle='#fbbf24'; ctx.fillRect(6,-9,5,4);
    ctx.fillStyle='#14161d'; ctx.beginPath(); ctx.arc(-6,-2.5,6,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(8.5,-2,3.4,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.arc(-6,-2.5,2.2,0,Math.PI*2); ctx.arc(8.5,-2,1.3,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#2a2f3b'; ctx.fillRect(1,-23,1.8,6);
    if(n>0.35){ ctx.fillStyle=`rgba(254,249,195,${0.16*n})`; ctx.beginPath(); ctx.moveTo(11,-8); ctx.lineTo(46,-15); ctx.lineTo(46,2); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    if(!groveReduce) for(let i=0;i<3;i++){ const qq=((t*0.8+i/3)%1); ctx.fillStyle=`rgba(200,206,216,${0.28*(1-qq)})`; ctx.beginPath(); ctx.arc(tx+dir*1.8-dir*qq*10,ty-24-qq*12,1.5+qq*3,0,Math.PI*2); ctx.fill(); } }

  const fieldR=w;
  groveFieldExtras(P,t,{season,n,fieldR,base});
  groveSnow(P,t);
}

// ═════════════ Crypto: 3D coins in orbit ═════════════
function groveDrawCoin(ctx,cx,cy,r,key,halo,spin,t,glint){
  const st=GROVE_COIN_STYLE[key] || {sym:key.slice(0,3), c:['#cbd5e1','#64748b','#334155'], ink:'#f8fafc', halo:'148,163,184'};
  spin=spin||0;
  if(halo>0){ const hg=ctx.createRadialGradient(cx,cy,r*0.6,cx,cy,r*(1.6+halo)); hg.addColorStop(0,`rgba(${st.halo},${0.25+halo*0.25})`); hg.addColorStop(1,`rgba(${st.halo},0)`); ctx.fillStyle=hg; ctx.beginPath(); ctx.arc(cx,cy,r*(1.6+halo),0,Math.PI*2); ctx.fill(); }
  const sx=Math.max(0.06,Math.abs(Math.cos(spin))), edge=r*0.07+r*0.18*Math.abs(Math.sin(spin)), side=Math.sin(spin)>=0?1:-1;
  // the rim: a thick reeded edge you see more of as it turns
  ctx.fillStyle=st.c[2]; ctx.beginPath(); ctx.ellipse(cx+edge*side,cy+r*0.03,r*sx,r,0,0,Math.PI*2); ctx.fill();
  ctx.fillRect(Math.min(cx,cx+edge*side),cy-r+r*0.03,Math.abs(edge),r*2);
  if(edge>2.5){ ctx.strokeStyle='rgba(0,0,0,0.25)'; ctx.lineWidth=0.7; for(let yy=cy-r*0.9;yy<cy+r*0.9;yy+=2.2){ ctx.beginPath(); ctx.moveTo(cx+edge*side*0.2,yy); ctx.lineTo(cx+edge*side,yy); ctx.stroke(); } }
  ctx.save(); ctx.translate(cx,cy); ctx.scale(sx,1);
  const g=ctx.createLinearGradient(-r,-r,r,r); g.addColorStop(0,st.c[0]); g.addColorStop(0.5,st.c[1]); g.addColorStop(1,st.c[2]);
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.45)'; ctx.lineWidth=Math.max(1,r*0.07); ctx.beginPath(); ctx.arc(0,0,r*0.86,0,Math.PI*2); ctx.stroke();
  ctx.strokeStyle='rgba(0,0,0,0.18)'; ctx.lineWidth=Math.max(0.6,r*0.03); ctx.beginPath(); ctx.arc(0,0,r*0.78,0,Math.PI*2); ctx.stroke();
  if(sx>0.3){ const fs=st.sym.length>1?r*0.62:r*1.05; ctx.font=`800 ${Math.max(7,Math.round(fs))}px Geist, Inter, sans-serif`; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle='rgba(0,0,0,0.28)'; ctx.fillText(st.sym,r*0.05,r*0.09); ctx.fillStyle=st.ink; ctx.fillText(st.sym,0,r*0.04); ctx.textBaseline='alphabetic'; }
  ctx.fillStyle='rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.ellipse(-r*0.35,-r*0.4,r*0.32,r*0.14,-0.6,0,Math.PI*2); ctx.fill();
  if(glint && !groveReduce){ ctx.save(); ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.clip(); const q=((t*0.22)%1)*3-1;
    ctx.fillStyle='rgba(255,255,255,0.16)'; groveQuad(ctx,[q*r*2-r*0.4,-r],[q*r*2,-r],[q*r*2-r*0.8,r],[q*r*2-r*1.2,r]); ctx.fill(); ctx.restore(); }
  ctx.restore();
  if(glint && !groveReduce){ const a=t*0.7, gx=cx+Math.cos(a)*r*0.82*sx, gy=cy+Math.sin(a)*r*0.82, k=Math.max(0,Math.sin(t*2.3)); if(k>0.2){ const z=k*r*0.22;
    ctx.strokeStyle=`rgba(255,255,255,${k})`; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(gx-z,gy); ctx.lineTo(gx+z,gy); ctx.moveTo(gx,gy-z); ctx.lineTo(gx,gy+z); ctx.stroke(); } }
}
function groveCoin(P,t){
  const {ctx,w,h}=P, c=P.disp, s=groveGrowth(c);
  const gainRatio=Math.min(1,P.dispGain/Math.max(500,c*0.25));
  groveScene(P,gainRatio,t);
  const base=h-24;
  if(c<1){ groveEmpty(P,'Add crypto to light it up'); return; }
  const coins=Object.entries(((_grove.tot||{}).crypto||{}).coins||{}).sort((a,b)=>b[1]-a[1]);
  const li=groveLevel(c), r=14+s*44, cx=w/2, cy=base-30-s*(h*0.3)+(groveReduce?0:Math.sin(t*0.9)*3);
  const total=coins.reduce((x,[,v])=>x+v,0)||1, others=coins.slice(1,6);
  const sk=groveSince(P,t,'spinT'), spin=sk<1.8 ? groveEaseOut(sk/1.8)*Math.PI*4 : (groveReduce?0:Math.sin(t*0.6)*0.22);
  const orbit=others.map(([k,v],i)=>{ const ang=(groveReduce?0:t*0.35)+i*Math.PI*2/Math.max(1,others.length); return {k,i,ang,rr:Math.max(9,r*0.5*Math.sqrt(v/total)+7)}; });
  if(orbit.length){ ctx.strokeStyle='rgba(232,237,248,0.07)'; ctx.lineWidth=1; const o=orbit[0]; ctx.beginPath(); ctx.ellipse(cx,cy,r+o.rr+26,r*0.55+o.rr+6,0,0,Math.PI*2); ctx.stroke(); }
  const draw=o=>{ const ox=cx+Math.cos(o.ang)*(r+o.rr+26), oy=cy+Math.sin(o.ang)*(r*0.55+o.rr+6); groveDrawCoin(ctx,ox,oy,o.rr,o.k,0,groveReduce?0:t*1.1+o.i*1.3,t,false); };
  orbit.filter(o=>Math.sin(o.ang)<0).forEach(draw);
  groveDrawCoin(ctx,cx,cy,r,coins[0]?coins[0][0]:'BTC',0.5+gainRatio*0.8,spin,t,true);
  orbit.filter(o=>Math.sin(o.ang)>=0).forEach(draw);
  P.geo={coin:[cx,cy,r]};
  if(!groveReduce && gainRatio>0.05){ for(let i=0;i<1+Math.floor(gainRatio*3);i++){ const k=((t*0.35+i*0.37)%1); if(k>0.35) continue; const sx=w*(0.1+groveRand(i+90)*0.5)+k*w*0.9, sy=18+groveRand(i+91)*40+k*30;
    ctx.strokeStyle=`rgba(253,186,116,${0.8*(1-k/0.35)})`; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(sx-22,sy-8); ctx.stroke(); } }
  ctx.fillStyle='rgba(10,8,22,0.85)'; ctx.beginPath(); ctx.moveTo(0,base); ctx.quadraticCurveTo(w*0.3,base-34,w*0.6,base-14); ctx.quadraticCurveTo(w*0.82,base-30,w,base-12); ctx.lineTo(w,base); ctx.closePath(); ctx.fill();
  // observatory with a turning telescope
  if(li>=5){ const ox=w*0.15, oy=base-18, ta=groveReduce?-0.7:-0.7+Math.sin(t*0.15)*0.35;
    ctx.fillStyle='#2a3142'; ctx.fillRect(ox-12,oy-10,24,14); ctx.beginPath(); ctx.arc(ox,oy-10,12,Math.PI,0); ctx.fill();
    ctx.fillStyle='#3a4357'; ctx.beginPath(); ctx.arc(ox,oy-10,12,Math.PI,Math.PI*1.35); ctx.lineTo(ox,oy-10); ctx.fill();
    ctx.strokeStyle='#b8c2d6'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(ox,oy-14); ctx.lineTo(ox+Math.cos(ta)*17,oy-14+Math.sin(ta)*17); ctx.stroke();
    ctx.fillStyle='rgba(253,224,150,0.85)'; ctx.fillRect(ox-3,oy-3,6,5); }
  // a rocket that launches now and then ("to the moon")
  if(li>=7){ const px=w*0.84, py=base-14, cyc=34, q=groveReduce?0:(t%cyc), launch=q>26, lk=launch?(q-26)/8:0, ry=py-(launch?Math.pow(lk,2)*(py+40):0);
    ctx.fillStyle='#2a3142'; ctx.fillRect(px-11,py,22,3); ctx.fillRect(px-9,py-18,2,18);
    if(!launch || lk<1){ ctx.save(); ctx.translate(px,ry);
      if(launch){ const fl=0.7+0.3*Math.sin(t*40); ctx.fillStyle=`rgba(251,146,60,${0.9*fl})`; ctx.beginPath(); ctx.moveTo(-3.5,0); ctx.lineTo(0,10+fl*10); ctx.lineTo(3.5,0); ctx.closePath(); ctx.fill(); ctx.fillStyle='rgba(254,240,138,0.95)'; ctx.beginPath(); ctx.moveTo(-1.8,0); ctx.lineTo(0,5+fl*4); ctx.lineTo(1.8,0); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle='#e2e8f0'; ctx.beginPath(); ctx.moveTo(-4,0); ctx.lineTo(-4,-14); ctx.quadraticCurveTo(0,-24,4,-14); ctx.lineTo(4,0); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#ef4444'; ctx.beginPath(); ctx.moveTo(-4,-1); ctx.lineTo(-8,2); ctx.lineTo(-4,-6); ctx.closePath(); ctx.moveTo(4,-1); ctx.lineTo(8,2); ctx.lineTo(4,-6); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#38bdf8'; ctx.beginPath(); ctx.arc(0,-11,1.8,0,Math.PI*2); ctx.fill();
      ctx.restore(); }
    if(launch && lk<0.5){ for(let i=0;i<5;i++){ const a=(i/5)*Math.PI; ctx.fillStyle=`rgba(200,206,216,${0.3*(1-lk*2)})`; ctx.beginPath(); ctx.arc(px+Math.cos(a)*(8+lk*30),py+2-Math.sin(a)*4,3+lk*8,0,Math.PI*2); ctx.fill(); } }
    else if(!launch && !groveReduce && q%4<1){ ctx.fillStyle='rgba(220,226,236,0.2)'; ctx.beginPath(); ctx.arc(px+6,py-2-(q%1)*6,2+(q%1)*3,0,Math.PI*2); ctx.fill(); } }
  groveSnow(P,t);
}

// ═════════════ Precious metals: a vault ═════════════
function groveVault(P,t){
  const {ctx,w,h}=P, c=P.disp, s=groveGrowth(c);
  const gainRatio=Math.min(1,P.dispGain/Math.max(500,c*0.25));
  groveScene(P,gainRatio,t);
  const base=h-24;
  if(c<1){ groveEmpty(P,'Your vault is ready'); return; }
  const n=groveNight(), li=groveLevel(c);
  const roomW=Math.min(w*0.6,226), rx=w/2-roomW/2+22, roomH=112, top=base-roomH;
  // thick steel frame with rivets
  const fg=ctx.createLinearGradient(0,top-9,0,base); fg.addColorStop(0,'#4a5262'); fg.addColorStop(1,'#2a303c');
  ctx.fillStyle=fg; ctx.fillRect(rx-7,top-9,roomW+14,roomH+9);
  ctx.fillStyle='rgba(200,210,225,0.35)'; for(let x=rx-3;x<rx+roomW+5;x+=12){ ctx.beginPath(); ctx.arc(x,top-5,1,0,Math.PI*2); ctx.fill(); }
  // interior: panelled back wall and safe-deposit boxes
  ctx.fillStyle='#1a1f2b'; ctx.fillRect(rx,top,roomW,roomH);
  const bx0=rx+roomW*0.42, bcols=Math.floor((roomW*0.55)/13);
  for(let r=0;r<3;r++) for(let k=0;k<bcols;k++){ const x=bx0+k*13, y=top+8+r*11; ctx.fillStyle='#2b3241'; ctx.fillRect(x,y,11,9); ctx.fillStyle='rgba(212,175,55,0.7)'; ctx.fillRect(x+4.5,y+3.5,2,2); }
  ctx.strokeStyle='rgba(255,255,255,0.04)'; ctx.lineWidth=1; for(let x=rx+18;x<bx0-4;x+=18){ ctx.beginPath(); ctx.moveTo(x,top+4); ctx.lineTo(x,base-24); ctx.stroke(); }
  // swinging ceiling lamp with a cone of light
  const sw=groveReduce?0:Math.sin(t*0.9)*0.06, lx=rx+roomW*0.36, ly=top+20, lpx=lx+Math.sin(sw)*18;
  ctx.strokeStyle='#4b5466'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(lx,top); ctx.lineTo(lpx,ly); ctx.stroke();
  const cone=ctx.createLinearGradient(0,ly,0,base); cone.addColorStop(0,`rgba(253,224,150,${0.2+gainRatio*0.1})`); cone.addColorStop(1,'rgba(253,224,150,0.03)');
  ctx.fillStyle=cone; ctx.beginPath(); ctx.moveTo(lpx-5,ly+3); ctx.lineTo(lpx+5,ly+3); ctx.lineTo(lpx+46+sw*80,base-2); ctx.lineTo(lpx-46+sw*80,base-2); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#5b6478'; ctx.beginPath(); ctx.moveTo(lpx-7,ly+4); ctx.lineTo(lpx-3,ly-1); ctx.lineTo(lpx+3,ly-1); ctx.lineTo(lpx+7,ly+4); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#fef3c7'; ctx.beginPath(); ctx.arc(lpx,ly+4,2,0,Math.PI); ctx.fill();
  // tiled floor
  ctx.fillStyle='#232a37'; ctx.fillRect(rx,base-8,roomW,8); ctx.strokeStyle='rgba(255,255,255,0.05)'; for(let x=rx;x<rx+roomW;x+=14){ ctx.beginPath(); ctx.moveTo(x,base-8); ctx.lineTo(x-4,base); ctx.stroke(); }
  // security lasers at higher levels, after dark
  if(li>=6 && n>0.4 && !groveReduce){ ctx.strokeStyle=`rgba(248,113,113,${0.25+0.15*Math.sin(t*6)})`; ctx.lineWidth=0.8; ctx.beginPath(); ctx.moveTo(rx+4,base-30); ctx.lineTo(rx+roomW-4,base-12); ctx.moveTo(rx+4,base-12); ctx.lineTo(rx+roomW-4,base-34); ctx.stroke(); }
  // bars in 3D, coloured by metal. Tap sends a glint across them.
  const bars=Math.max(1,Math.round(1+s*34)), bw=24, bh=8, td=3.5, perRow=Math.max(3,Math.floor((roomW*0.62)/(bw+3)));
  const bm=((_grove.tot||{}).metals||{}).byMetal||{gold:{value:1}}, mixTotal=Object.values(bm).reduce((x,m)=>x+m.value,0)||1;
  const METAL_RGB={gold:[232,170,30], silver:[205,210,218], platinum:[170,190,222], palladium:[214,196,170]};
  const order=['gold','platinum','palladium','silver'], barMetal=[]; order.forEach(m=>{ const k=Math.round(bars*((bm[m]||{}).value||0)/mixTotal); for(let i=0;i<k;i++) barMetal.push(m); });
  while(barMetal.length<bars) barMetal.push(order.find(m=>(bm[m]||{}).value>0)||'gold');
  const sk=groveSince(P,t,'spinT'), sweep=rx+sk*240;
  for(let i=0;i<bars;i++){
    const row=Math.floor(i/perRow), col=i%perRow, off=(row%2)*bw/2, x=rx+16+col*(bw+3)+off, y=base-8-bh-row*(bh+td-0.5);
    if(x+bw>rx+roomW*0.72 || y<top+18) continue;
    const idle=groveReduce?0:Math.max(0,Math.sin(t*1.5-i*0.35))*gainRatio*0.6, tap=sk<1.6?Math.max(0,1-Math.abs(x+bw/2-sweep)/28):0, sh=Math.min(1,idle+tap);
    const rgb=METAL_RGB[barMetal[i]]||METAL_RGB.gold, lit=(k,a)=>`rgb(${Math.min(255,rgb[0]*k+a*40)|0},${Math.min(255,rgb[1]*k+a*45)|0},${Math.min(255,rgb[2]*k+a*55)|0})`;
    ctx.fillStyle=lit(1.12,sh); groveQuad(ctx,[x+3,y],[x+bw-3,y],[x+bw-3+td*0.4,y-td],[x+3+td*0.4,y-td]); ctx.fill();
    ctx.fillStyle=lit(0.92,sh); ctx.beginPath(); ctx.moveTo(x+3,y); ctx.lineTo(x+bw-3,y); ctx.lineTo(x+bw,y+bh); ctx.lineTo(x,y+bh); ctx.closePath(); ctx.fill();
    ctx.fillStyle='rgba(0,0,0,0.18)'; ctx.fillRect(x+6,y+3.5,bw-12,1);
    ctx.fillStyle=`rgba(255,255,255,${0.3+sh*0.5})`; ctx.fillRect(x+4,y+1,bw-8,1.2);
  }
  // coin stacks once there's gold
  const goldV=(bm.gold||{}).value||0;
  if(goldV>0){ const cx0=rx+roomW*0.72+8; for(let k=0;k<3;k++){ const hgt=Math.min(10,2+Math.round(s*10)-k*2); for(let j=0;j<hgt;j++){ ctx.fillStyle=j%2?'#d4a017':'#f2c12e'; ctx.beginPath(); ctx.ellipse(cx0+k*11,base-9-j*2.2,4.6,1.6,0,0,Math.PI*2); ctx.fill(); } } }
  // the great round door, hanging open on its hinge
  const dx=rx-16, dyy=base-roomH/2-6, dr=Math.min(52,roomH*0.47);
  ctx.fillStyle='#2a303c'; ctx.beginPath(); ctx.ellipse(dx+6,dyy+2,dr,dr,0,0,Math.PI*2); ctx.fill();
  const dg=ctx.createRadialGradient(dx-dr*0.3,dyy-dr*0.3,4,dx,dyy,dr); dg.addColorStop(0,'#6b7488'); dg.addColorStop(1,'#3a4252');
  ctx.fillStyle=dg; ctx.beginPath(); ctx.arc(dx,dyy,dr,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,0.3)'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(dx,dyy,dr*0.78,0,Math.PI*2); ctx.stroke();
  ctx.fillStyle='rgba(210,218,230,0.55)'; for(let i=0;i<14;i++){ const a=i/14*Math.PI*2; ctx.beginPath(); ctx.arc(dx+Math.cos(a)*dr*0.89,dyy+Math.sin(a)*dr*0.89,1.5,0,Math.PI*2); ctx.fill(); }
  ctx.fillStyle='#3a4252'; ctx.fillRect(dx+dr-4,dyy-dr*0.5,12,7); ctx.fillRect(dx+dr-4,dyy+dr*0.35,12,7);
  // wheel: spins fast when you tap
  const now=t, dt=Math.min(0.1,now-(P.lastT||now)); P.lastT=now;
  P.wheelA=(P.wheelA||0)+(groveReduce?0:(0.15+(sk<1.5?7*(1-sk/1.5):0))*dt);
  ctx.strokeStyle='#aab4c6'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(dx,dyy,dr*0.48,0,Math.PI*2); ctx.stroke();
  ctx.lineWidth=3; for(let i=0;i<3;i++){ const a=P.wheelA+i*Math.PI*2/3; ctx.beginPath(); ctx.moveTo(dx,dyy); ctx.lineTo(dx+Math.cos(a)*dr*0.48,dyy+Math.sin(a)*dr*0.48); ctx.stroke(); ctx.fillStyle='#cbd5e1'; ctx.beginPath(); ctx.arc(dx+Math.cos(a)*dr*0.48,dyy+Math.sin(a)*dr*0.48,2.6,0,Math.PI*2); ctx.fill(); }
  ctx.fillStyle='#e2e8f0'; ctx.beginPath(); ctx.arc(dx,dyy,5,0,Math.PI*2); ctx.fill();
  P.geo={bars:[rx+16,base-30,roomW*0.6,30], door:[dx,dyy,dr]};
  const gold=(((_grove.tot||{}).metals||{}).byMetal||{}).gold?.value||0;
  groveGoldPig(P,t,gold);
}

// The golden pig: flies over the vault when you hold gold. Tap it and it does a loop.
function groveGoldPig(P,t,gold){
  const {ctx,w}=P, lvl=grovePigLevel(gold);
  if(lvl<0){ P.pigHit=null; return; }
  const period=lvl>=1?9:11, phase=(t%period)/period;
  if(groveReduce && phase>0.02){ P.pigHit=null; return; }
  const sc=[0.7,0.95,1.1,1.25,1.4][lvl];
  const x=groveReduce?w*0.5:-70+phase*(w+140);
  let y=46+Math.sin(t*2.2)*7+Math.sin(phase*Math.PI)*-10;
  const flap=groveReduce?0.5:(Math.sin(t*14)+1)/2, lk=groveSince(P,t,'pigTapT'), loop=lk<1.2?groveEaseOut(lk/1.2):0;
  if(loop) y-=Math.sin(loop*Math.PI)*22;
  if(!groveReduce && lvl>=1){ const k=4+lvl*2; for(let i=1;i<k;i++){ const tx=x-i*9*sc, ty=y+Math.sin(t*2.2-i*0.4)*5+4*sc;
    ctx.fillStyle=`rgba(251,191,36,${Math.max(0,0.55-i*(0.5/k))})`; ctx.beginPath(); ctx.arc(tx,ty,Math.max(0.6,(2.4-i*0.18)*sc),0,Math.PI*2); ctx.fill(); } }
  if(!groveReduce && lvl>=3){ for(let i=0;i<3;i++){ const q=((t*0.9+i/3)%1), cx=x-10*sc-i*14, cy=y+12*sc+q*60;
    ctx.globalAlpha=1-q; ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.ellipse(cx,cy,2.6,2.6*Math.abs(Math.cos(t*6+i)),0,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1; } }
  ctx.save(); ctx.translate(x,y); if(loop) ctx.rotate(-loop*Math.PI*2); groveDrawPig(ctx,0,0,sc,flap,lvl); ctx.restore();
  if(lvl>=4){ groveDrawPig(ctx,x-46*sc,y+10+Math.sin(t*3)*4,sc*0.5,(Math.sin(t*16+1)+1)/2,0); groveDrawPig(ctx,x-70*sc,y-4+Math.sin(t*3+1)*4,sc*0.45,(Math.sin(t*16+2)+1)/2,0); }
  P.pigHit={x:x+((P.off&&P.off.content)||0), y, r:24*sc};
}

// ── Interaction, weather and focus mode ──

function groveDrawPlot(P,t){
  const k=P.def.kind; P.taps=[];
  if(k==='tree') groveTree(P,t); else if(k==='tower') groveTower(P,t); else if(k==='field') groveField(P,t);
  else if(k==='coin') groveCoin(P,t); else if(k==='vault') groveVault(P,t); else groveHouse(P,t);
  groveFore(P,t);
  groveParticles(P);
}

// particles come in a few kinds: falling leaves, birds that fly off, sparks, smoke and tap ripples
function groveSpawn(P,o){ if(P.parts.length<140) P.parts.push(Object.assign({life:1,vx:0,vy:0,r:2,age:0},o)); }
function groveParticles(P){
  const {ctx}=P; P.parts=P.parts.filter(pt=>pt.life>0);
  for(const pt of P.parts){
    const ty=pt.type||'dot'; pt.age++;
    if(ty==='leaf'){ pt.vy=Math.min(pt.vy+0.035,1.1); pt.vx+=Math.sin(pt.age*0.15+pt.seed)*0.06; pt.rot=(pt.rot||0)+0.12; pt.life-=0.011; }
    else if(ty==='bird'){ pt.vy-=0.025; pt.vx*=1.01; pt.life-=0.009; }
    else if(ty==='spark'){ pt.vx*=0.93; pt.vy*=0.93; pt.life-=0.032; }
    else if(ty==='smoke'){ pt.vy*=0.985; pt.r+=0.22; pt.life-=0.014; }
    else if(ty==='ring'){ pt.r+=1.6; pt.life-=0.05; }
    else if(ty==='coin'){ pt.vy+=0.18; pt.life-=0.016; if(pt.floor && pt.y>pt.floor){ pt.y=pt.floor; pt.vy*=-0.45; pt.vx*=0.7; } }
    else { pt.vy+=0.12; pt.life-=0.025; }
    pt.x+=pt.vx; pt.y+=pt.vy;
    ctx.globalAlpha=Math.max(0,Math.min(1,pt.life));
    if(ty==='leaf'){ ctx.fillStyle=pt.col; ctx.save(); ctx.translate(pt.x,pt.y); ctx.rotate(pt.rot); ctx.beginPath(); ctx.ellipse(0,0,3.4,1.7,0,0,Math.PI*2); ctx.fill(); ctx.restore(); }
    else if(ty==='bird'){ const f=Math.sin(pt.age*0.55)*3; ctx.strokeStyle=pt.col||'#14161d'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(pt.x-5,pt.y-f); ctx.quadraticCurveTo(pt.x-2,pt.y-1,pt.x,pt.y); ctx.quadraticCurveTo(pt.x+2,pt.y-1,pt.x+5,pt.y-f); ctx.stroke(); }
    else if(ty==='spark'){ const z=pt.r*(0.6+pt.life*0.6); ctx.strokeStyle=pt.col; ctx.lineWidth=1.1; ctx.beginPath(); ctx.moveTo(pt.x-z,pt.y); ctx.lineTo(pt.x+z,pt.y); ctx.moveTo(pt.x,pt.y-z); ctx.lineTo(pt.x,pt.y+z); ctx.stroke(); }
    else if(ty==='smoke'){ ctx.fillStyle=pt.col||'rgba(226,232,240,0.35)'; ctx.beginPath(); ctx.arc(pt.x,pt.y,pt.r,0,Math.PI*2); ctx.fill(); }
    else if(ty==='ring'){ ctx.strokeStyle=pt.col||'rgba(255,255,255,0.6)'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.ellipse(pt.x,pt.y,pt.r,pt.r*0.55,0,0,Math.PI*2); ctx.stroke(); }
    else if(ty==='coin'){ ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.ellipse(pt.x,pt.y,2.6,2.6*Math.abs(Math.cos(pt.age*0.3)),0,0,Math.PI*2); ctx.fill(); }
    else { ctx.fillStyle=pt.col; ctx.beginPath(); ctx.arc(pt.x,pt.y,pt.r,0,Math.PI*2); ctx.fill(); }
  }
  ctx.globalAlpha=1;
}

// What a tap does, scene by scene
function groveTap(P,x,y){
  const t=performance.now()/1000, off=(P.off&&P.off.content)||0, base=P.h-24, geo=P.geo||{};
  P.pulse=1; groveMarkTapped();
  // small things you can poke (the swing, the owl, today's visitor...) answer first
  const z=(P.taps||[]).slice().reverse().find(q=>Math.hypot(q.x-x,q.y-y)<q.r);
  if(z){ z.on(t); return; }
  // then animals and the pig
  const hit=(P.hits||[]).find(hh=>Math.hypot(hh.x-x,(hh.y-y)*1.2)<hh.r);
  if(hit){ P.animalTap={i:hit.i,t,kind:hit.kind};
    const col=hit.kind==='bear'?'#f87171':hit.kind==='mecha'?'#67e8f9':'#4ade80';
    for(let i=0;i<6;i++) groveSpawn(P,{type:'spark',x:hit.x+(Math.random()-0.5)*16,y:hit.y-10,vx:(Math.random()-0.5)*2,vy:-1-Math.random()*1.5,r:3,col});
    return; }
  if(P.pigHit && Math.hypot(P.pigHit.x-x,P.pigHit.y-y)<P.pigHit.r){ P.pigTapT=t;
    for(let i=0;i<10;i++) groveSpawn(P,{type:'spark',x:P.pigHit.x,y:P.pigHit.y,vx:(Math.random()-0.5)*4,vy:(Math.random()-0.5)*4,r:3,col:'#fde68a'}); return; }
  P.tapT=t; P.tapX=x; P.tapY=y;
  groveSpawn(P,{type:'ring',x,y,r:3,col:groveHexA(P.def.color,0.7)});
  const k=P.def.kind;
  if(k==='tree'){
    const tips=(geo.tips||[]).slice(0,40), col=geo.leaf||'#3cc472';
    for(let i=0;i<14 && tips.length;i++){ const tp=tips[Math.floor(Math.random()*tips.length)]; groveSpawn(P,{type:'leaf',x:tp[0]+off,y:tp[1],vx:(Math.random()-0.5)*1.4,vy:Math.random()*0.5,col:Math.random()<0.5?col:(geo.leaf2||col),seed:Math.random()*6}); }
    if(geo.fruit) for(let i=0;i<2;i++){ const tp=tips[Math.floor(Math.random()*tips.length)]; if(tp) groveSpawn(P,{type:'coin',x:tp[0]+off,y:tp[1]+6,vx:(Math.random()-0.5)*1.6,vy:0,floor:base+4}); }
  } else if(k==='tower'){
    P.waveT=t;
  } else if(k==='house'){
    P.lightsOff=!P.lightsOff;
    if(geo.chimney) for(let i=0;i<6;i++) groveSpawn(P,{type:'smoke',x:geo.chimney[0]+off+(Math.random()-0.5)*4,y:geo.chimney[1],vx:(Math.random()-0.3)*0.5,vy:-0.8-Math.random()*0.6,r:3});
  } else if(k==='field'){
    P.gustT=t; P.gustX=x-off;
    const night=groveNight()>0.6, from=geo.crow;
    for(let i=0;i<5;i++) groveSpawn(P,{type:'bird',x:(i===0&&from?from[0]+off:x+(Math.random()-0.5)*50),y:(i===0&&from?from[1]:base-14-Math.random()*20),vx:(Math.random()<0.5?-1:1)*(1.2+Math.random()),vy:-1.2-Math.random(),col:night?'#cbd5e1':'#14161d'});
  } else if(k==='coin'){
    P.spinT=t; const g=geo.coin;
    if(g) for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; groveSpawn(P,{type:'spark',x:g[0]+off+Math.cos(a)*g[2],y:g[1]+Math.sin(a)*g[2],vx:Math.cos(a)*2.2,vy:Math.sin(a)*2.2,r:3,col:'#fde68a'}); }
  } else if(k==='vault'){
    P.spinT=t;
  }
}

// ── market weather: overcast and drizzle in a bear market ──
function groveIsBear(P){ const m=(_grove.moods||{})[P.def.id]; return !!m && m.kind==='bear'; }
function groveOvercast(P,ctx,ph,kind){
  if(kind==='coin' || !groveIsBear(P)) return;
  const {w,h}=P, g=ctx.createLinearGradient(0,0,0,h-24);
  g.addColorStop(0,'rgba(38,44,58,0.5)'); g.addColorStop(1,'rgba(38,44,58,0.12)'); ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
}
function groveWeather(P,t){
  if(groveReduce || P.def.kind==='coin' || !groveIsBear(P)) return;
  if(groveSeason(groveSceneMonth())==='winter') return;  // winter already has snow
  const {ctx,w,h}=P; ctx.strokeStyle='rgba(176,196,226,0.3)'; ctx.lineWidth=1; ctx.beginPath();
  for(let i=0;i<34;i++){ const sp=230+groveRand(i+4000)*90, x=(groveRand(i+4001)*w*1.2 - t*30)%(w*1.2), y=(t*sp+groveRand(i+4002)*h)%h; const xx=x<0?x+w*1.2:x;
    ctx.moveTo(xx,y); ctx.lineTo(xx-2.5,y+9); }
  ctx.stroke();
  // splashes along the ground
  ctx.fillStyle='rgba(176,196,226,0.25)'; for(let i=0;i<6;i++){ const q=((t*1.7+groveRand(i+4100))%1); if(q>0.3) continue; const sx=groveRand(i*7+Math.floor(t*1.7+groveRand(i+4100)))*w; ctx.beginPath(); ctx.ellipse(sx,h-24+4,2+q*8,1+q*2,0,0,Math.PI*2); ctx.fill(); }
}

// ── a soft light follows your cursor ──
function groveCursorLight(P){
  if(!P.hover || groveReduce) return;
  const {ctx}=P, n=groveNight(), r=74, g=ctx.createRadialGradient(P.mx,P.my,0,P.mx,P.my,r);
  g.addColorStop(0,`rgba(255,240,210,${0.05+n*0.09})`); g.addColorStop(1,'rgba(255,240,210,0)'); ctx.fillStyle=g; ctx.fillRect(P.mx-r,P.my-r,r*2,r*2);
}

// ── Focus mode: open any scene big ──
const GROVE_FOCUS_HINT = {
  tree:'Tap the tree to shake loose some leaves. Gold fruit drops as coins. Give the swing a push once you have one.',
  tower:'Tap the tower to send a wave of light up every floor.',
  house:'Tap the house to switch the lights on or off.',
  field:'Tap the field to send a gust through the crops and startle the birds.',
  coin:'Tap anywhere to flip your biggest coin.',
  vault:'Tap the vault to spin the wheel. Tap the pig if it flies by.',
};
function groveFocusEnsure(){
  if(document.getElementById('gf-overlay')) return;
  const el=document.createElement('div'); el.id='gf-overlay'; el.className='gf-overlay';
  el.innerHTML=`<div class="gf-sheet" role="dialog" aria-modal="true" aria-labelledby="gf-title">
    <div class="gf-head"><div class="gf-name" id="gf-title"></div><button type="button" class="gs-x" onclick="groveFocusClose()" aria-label="Close">×</button></div>
    <div class="gf-stage" id="gf-stage"><canvas></canvas><div class="gf-banner" id="gf-banner" aria-live="polite"></div></div>
    <div class="gf-info"><div class="gf-tl" id="gf-tl"></div><div class="gf-stats" id="gf-stats"></div><div class="gf-hint" id="gf-hint"></div></div></div>`;
  el.addEventListener('click',e=>{ if(e.target===el) groveFocusClose(); });
  document.body.appendChild(el);
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && el.classList.contains('open')) groveFocusClose(); });
  const stage=el.querySelector('#gf-stage'), toLocal=e=>{ const F=_grove.focusP, r=stage.getBoundingClientRect(); return F ? [(e.clientX-r.left)*F.w/r.width,(e.clientY-r.top)*F.h/r.height] : [0,0]; };
  stage.addEventListener('click',e=>{ const F=_grove.focusP; if(!F) return; const [x,y]=toLocal(e); groveTap(F,x,y); });
  stage.addEventListener('pointermove',e=>{ const F=_grove.focusP; if(!F) return; const [x,y]=toLocal(e); if(e.pointerType==='mouse'){ F.camT=Math.max(-1,Math.min(1,(x/F.w-0.5)*2.2)); F.mx=x; F.my=y; F.hover=true; } });
  stage.addEventListener('pointerleave',()=>{ const F=_grove.focusP; if(F){ F.camT=0; F.hover=false; } });
  window.addEventListener('resize',()=>{ if(_grove.focusP) groveFocusSize(_grove.focusP); });
}
function groveFocusSize(F){
  const stage=document.getElementById('gf-stage'), r=stage.getBoundingClientRect(); if(!r.width) return;
  const dpr=window.devicePixelRatio||1;
  // keep the scene's own proportions (about 280 tall) and render it sharper rather than bigger
  F.h=300; F.w=Math.round(300*r.width/r.height);
  if(F.w<340){ F.w=340; F.h=Math.round(340*r.height/r.width); }  // tall phone screens: keep the full width of the scene and show more sky
  F.rs=Math.min(2.6, r.width/F.w*dpr);
  if(F.w*F.rs*F.h*F.rs>3.2e6) F.rs=Math.sqrt(3.2e6/(F.w*F.h));
  F.cv.width=Math.round(F.w*F.rs); F.cv.height=Math.round(F.h*F.rs); F.ctx.setTransform(F.rs,0,0,F.rs,0,0);
  F.sceneKey=null; F.back=null;
}
function groveFocus(id){
  const live=(_grove.plots||{})[id]; if(!live) return;
  groveFocusEnsure();
  const el=document.getElementById('gf-overlay'), cv=el.querySelector('canvas'), def=live.def;
  const F={def, cv, ctx:cv.getContext('2d'), parts:[], pulse:0, flash:0, cam:0, visible:true, focus:true, disp:live.disp, dispGain:live.dispGain, lightsOff:live.lightsOff};
  document.getElementById('gf-title').innerHTML=`<span class="grove-tag" style="background:${def.color}">${def.tag}</span>${def.name}`;
  const vk=live.visitorKind, vis=vk ? ` ${GROVE_VISITOR_NAME[vk]} is visiting today. Something different stops by every day.` : '';
  const fl=['tree','house','field'].includes(def.kind) ? ' A wildflower blooms for each day you check in.' : '';
  document.getElementById('gf-hint').textContent=(GROVE_FOCUS_HINT[def.kind]||'')+' Tap a bull or bear to say hi.'+vis+fl;
  el.classList.add('open'); document.body.style.overflow='hidden';
  _grove.focusP=F; groveFocusStats(); groveTLPanel();
  requestAnimationFrame(()=>{ groveFocusSize(F); groveStart(); });
}
function groveFocusStats(){
  const F=_grove.focusP; if(!F) return; const t=(_grove.tot||{})[F.def.id]||{contrib:0,value:0}, m=(_grove.moods||{})[F.def.id];
  const lvl=document.getElementById(`gp-${F.def.id}-lvl`)?.innerHTML||'';
  document.getElementById('gf-stats').innerHTML=`<span>${lvl}</span><span>Put in <b>${groveFmt(t.contrib)}</b></span><span>Worth <b>${groveFmt(t.value)}</b></span>${m?`<span class="gf-mood ${m.kind}">${m.kind==='bull'?'Bull market':m.kind==='bear'?'Bear market':'Steady'} ${(m.r>=0?'+':'')+(m.r*100).toFixed(1)}%</span>`:''}`;
}
function groveFocusClose(){
  const el=document.getElementById('gf-overlay'); if(el) el.classList.remove('open');
  const F=_grove.focusP; if(F){ const live=(_grove.plots||{})[F.def.id]; if(live) live.lightsOff=F.lightsOff; }
  _grove.focusP=null; _grove.tlMonth=null; document.body.style.overflow='';
}

// ── Grove life: small things that change from day to day ──
// A different animal stops by each day, a wildflower blooms for every day you check in, each card tells you
// what the market did since your last visit, and the scenes pick up small details as they grow.

function groveToday(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function groveDaySeed(){ const s=groveToday(); let h=0; for(const c of s) h=Math.imul(h^c.charCodeAt(0),16777619)>>>0; return h%100000; }
function groveEase(q){ q=Math.max(0,Math.min(1,q)); return q*q*(3-2*q); }
// a point along a branch (they're drawn as quadratic curves)
function groveQPt(q,u){ const a=(1-u)*(1-u), b=2*(1-u)*u, c=u*u; return [a*q.x+b*q.mx+c*q.x2, a*q.y+b*q.my+c*q.y2]; }
// tappable spots, registered each frame (content=true means the point is in scene space and moves with the camera)
function groveTapZone(P,x,y,r,on,content){ const o=content!==false&&P.off?P.off.content:0; (P.taps=P.taps||[]).push({x:x+o,y,r,on}); }

// ── first tap hint, until you've tapped any scene once ──
function groveTapped(){ if(state.grove && state.grove.tapped) return true; try{ return localStorage.getItem('qs_grove_tapped')==='1'; }catch(e){ return false; } }
function groveMarkTapped(){
  if(groveTapped()) return;
  try{ localStorage.setItem('qs_grove_tapped','1'); }catch(e){}
  if(state.grove && !currentUser?.isDemo){ state.grove.tapped=true; clearTimeout(_grove.saveT); _grove.saveT=setTimeout(save,1500); }
}
function groveTapHint(P,t){
  if(P.focus || groveTapped()) return;
  const first=Object.values(_grove.plots||{}).find(q=>q.visible!==false); if(first!==P) return;
  if(!_grove.hintT0) _grove.hintT0=t;
  const k=t-_grove.hintT0-2.5; if(k<0) return;
  const {ctx,w,h}=P, x=w/2+(P.off?P.off.content:0), y=h-24-46, fade=Math.min(1,k/0.8);
  for(let i=0;i<2;i++){ const q=((k*0.6+i*0.5)%1); ctx.strokeStyle=`rgba(255,255,255,${0.5*(1-q)*fade})`; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(x,y,6+q*22,0,Math.PI*2); ctx.stroke(); }
  ctx.fillStyle=`rgba(255,255,255,${0.9*fade})`; ctx.beginPath(); ctx.arc(x,y,3,0,Math.PI*2); ctx.fill();
  ctx.font='600 10px Geist, Inter, sans-serif'; ctx.textAlign='center';
  ctx.fillStyle=`rgba(10,12,20,${0.55*fade})`; groveRR(ctx,x-22,y+20,44,16,8); ctx.fill();
  ctx.fillStyle=`rgba(255,255,255,${0.95*fade})`; ctx.fillText('Tap me',x,y+31.5);
}

// ── visits: a wildflower for each day you check in (last 30 days, up to 12) ──
function groveVisitTrack(){
  if(!state.grove) return;
  const g=state.grove, today=groveToday();
  if(currentUser?.isDemo){ _grove.flowers=5; return; }
  g.visits=Array.isArray(g.visits)?g.visits:[];
  if(!g.visits.includes(today)){
    g.visits.push(today); g.visits=g.visits.slice(-40);
    if(g.visits.length>1) _grove.bloomAt=performance.now()/1000+1.2; // today's flower grows in while you watch
    if(g.visits.length>=2 && !g.flowerTip){ g.flowerTip=true; _grove.flowerToast=true; }
    clearTimeout(_grove.saveT); _grove.saveT=setTimeout(save,1200);
  }
  const cut=Date.now()-30*864e5;
  _grove.flowers=Math.min(12, g.visits.filter(d=>Date.parse(d+'T12:00:00')>=cut).length);
}
const GROVE_FLOWER_X=[0.08,0.9,0.16,0.82,0.04,0.95,0.22,0.76,0.12,0.86,0.28,0.7];
function groveVisitFlowers(P,t){
  const k=P.def.kind; if(k!=='tree' && k!=='house' && k!=='field') return;
  const n=_grove.flowers||0; if(!n) return;
  const {ctx,w,h}=P, base=h-24, o=P.off?P.off.content:0, season=groveSeason(groveSceneMonth());
  const cols = season==='autumn' ? ['#c084fc','#f97316','#facc15'] : season==='winter' ? ['#f8fafc'] : ['#f9a8d4','#fde68a','#c4b5fd','#fca5a5','#ffffff'];
  for(let i=0;i<n;i++){
    let g=1; if(i===n-1 && _grove.bloomAt){ g=groveEase((t-_grove.bloomAt)/2.2); if(g<=0) continue; }
    const x=GROVE_FLOWER_X[i]*w+o+(groveRand(i+6100)-0.5)*8, y=base+2+groveRand(i+6101)*4, sh=(6+groveRand(i+6102)*5)*g, sway=groveReduce?0:Math.sin(t*1.6+i)*0.8;
    ctx.strokeStyle=season==='winter'?'#7f9c8a':'#3f9a5c'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x+sway*0.4,y-sh*0.6,x+sway,y-sh); ctx.stroke();
    ctx.fillStyle='#3f9a5c'; ctx.beginPath(); ctx.ellipse(x+1.8,y-sh*0.4,2,0.9,-0.6,0,Math.PI*2); ctx.fill();
    const fx=x+sway, fy=y-sh, c=cols[i%cols.length];
    if(season==='winter'){ // snowdrops nod over
      ctx.fillStyle=c; ctx.beginPath(); ctx.ellipse(fx+1.5,fy+1.5,1.3*g,2.2*g,0.4,0,Math.PI*2); ctx.fill(); continue; }
    ctx.fillStyle=c; for(let p=0;p<5;p++){ const a=p/5*Math.PI*2+i; ctx.beginPath(); ctx.arc(fx+Math.cos(a)*1.7*g,fy+Math.sin(a)*1.7*g,1.25*g,0,Math.PI*2); ctx.fill(); }
    ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.arc(fx,fy,0.9*g,0,Math.PI*2); ctx.fill();
    if(i===n-1 && _grove.bloomAt && t-_grove.bloomAt<3.5 && !groveReduce){ const q=(t-_grove.bloomAt)/3.5; ctx.strokeStyle=`rgba(253,230,138,${0.7*(1-q)})`; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(fx,fy,3+q*12,0,Math.PI*2); ctx.stroke(); }
  }
}

// ── since your last visit: what the market did, per card ──
function groveSeenTrack(tot){
  if(!state.grove || !currentUser || currentUser.isDemo){ _grove.prevSeen=null; return; }
  const g=state.grove, today=groveToday(), gains={};
  GROVE_PLOTS.forEach(p=>{ const x=tot[p.id]; if(x && x.has && x.contrib>0) gains[p.id]=Math.round((x.value-x.contrib)*100)/100; });
  if(!g.seen || g.seen.day!==today){ if(g.seen && g.seen.g) g.seenPrev=g.seen; g.seen={day:today, g:gains}; clearTimeout(_grove.saveT); _grove.saveT=setTimeout(save,1200); }
  else g.seen.g=gains;
  _grove.prevSeen=g.seenPrev||null;
}
function groveSinceLabel(day){
  const then=new Date(day+'T12:00:00'), now=new Date(groveToday()+'T12:00:00'), d=Math.round((now-then)/864e5);
  if(d<=1) return 'since yesterday';
  if(d<7) return 'since '+then.toLocaleDateString('en-CA',{weekday:'long'});
  return 'since '+then.toLocaleDateString('en-CA',{month:'short',day:'numeric'});
}
function groveSinceRender(){
  const prev=_grove.prevSeen, tot=_grove.tot||{};
  Object.values(_grove.plots||{}).forEach(P=>{
    const id=P.def.id, el=document.getElementById(`gp-${id}-since`); if(!el) return;
    const x=tot[id], old=prev && prev.g ? prev.g[id] : undefined;
    const fresh = prev && (Date.now()-Date.parse(prev.day+'T12:00:00')) < 60*864e5;
    if(!fresh || old===undefined || !x || !(x.contrib>0)){ el.textContent=''; el.className='grove-since'; return; }
    const d=(x.value-x.contrib)-old;
    if(Math.abs(d)<1){ el.textContent=''; el.className='grove-since'; return; }
    el.className='grove-since '+(d>0?'up':'down');
    el.textContent=(d>0?'+':'-')+'$'+Math.abs(Math.round(d)).toLocaleString('en-CA')+' '+groveSinceLabel(prev.day);
    el.title='How much the market moved this account since your last visit. Money you added is not counted.';
  });
}
// near the next level: the bar shimmers
function groveNearRender(){
  Object.values(_grove.plots||{}).forEach(P=>{
    const bar=document.getElementById(`gp-${P.def.id}-bar`), nx=document.getElementById(`gp-${P.def.id}-next`); if(!bar||!nx) return;
    const t=(_grove.tot||{})[P.def.id]||{contrib:0}, c=t.contrib; let k=0;
    if(P.def.kind==='house'){ const st=P.def.stages, si=groveStage(P.def,c), nxt=st[si+1]; if(nxt){ const lo=st[si][0]*GROVE_FHSA_GOAL, hi=nxt[0]*GROVE_FHSA_GOAL; k=(c-lo)/(hi-lo); } }
    else { const li=groveLevel(c), lo=li?GROVE_MILESTONES[li-1]:0, hi=GROVE_MILESTONES[li]; if(hi) k=(c-lo)/(hi-lo); }
    const near=c>0 && k>=0.85 && k<1;
    bar.parentElement.classList.toggle('near',near);
    if(near && !nx.textContent.startsWith('Almost there')) nx.textContent='Almost there: '+nx.textContent;
  });
}
function groveLifeRender(tot){
  groveVisitTrack(); groveSeenTrack(tot||_grove.tot||{}); groveSinceRender(); groveNearRender();
  if(_grove.flowerToast && typeof showToast==='function'){ _grove.flowerToast=false; setTimeout(()=>showToast('<strong>A wildflower bloomed in your grove.</strong> One grows for each day you check in.'),2500); }
}

// ── the swing (TFSA tree, Old oak and up) ──
// It's tied to one branch for good and hangs from points on the branch itself, so it can't hop between branches.
function groveSwing(P,t,segs,depth,base,cx,s,bench){
  const {ctx}=P, U=0.66;
  if(!P.swingPick || P.swingPick.depth!==depth){
    // the flattest limb that reaches well out from the trunk, low enough for ropes, clear of the bench
    const score=(q,strict)=>{ if(q.d<depth-2 || q.d>=depth) return -1e9;
      const dx=q.x2-q.x, dy=q.y2-q.y, len=Math.hypot(dx,dy)||1, horiz=Math.abs(dx)/len, [ax,ay]=groveQPt(q,U);
      if(base-ay<46 || Math.abs(ax-cx)<22) return -1e9;
      if(strict && (horiz<0.45 || (bench!=null && ax>bench-14 && ax<bench+44))) return -1e9;
      return horiz*3+Math.min(1.2,Math.abs(ax-cx)/60)+ay/base*0.5; };
    let best=null;
    for(const strict of [true,false]){ let bs=-1e8; segs.forEach(q=>{ const v=score(q,strict); if(v>bs){ bs=v; best=q.id; } }); if(best!=null) break; }
    P.swingPick={depth, id:best};
  }
  const sg=segs.find(q=>q.id===P.swingPick.id); if(!sg) return;
  const len=Math.hypot(sg.x2-sg.x,sg.y2-sg.y)||1, du=Math.min(0.22,7.5/len), lw=Math.max(1.1, sg.d*(1.05+s*1.7));
  let A=groveQPt(sg,U-du), B=groveQPt(sg,U+du); if(A[0]>B[0]){ const tmp=A; A=B; B=tmp; }
  A=[A[0],A[1]+lw*0.38]; B=[B[0],B[1]+lw*0.38];
  const px=(A[0]+B[0])/2, py=(A[1]+B[1])/2, Lr=Math.max(24,Math.min(62,base-14-py)), half=Math.max(6,(B[0]-A[0])/2+1);
  const push=Math.max(0,1-groveSince(P,t,'swingT')/7), a=groveReduce?0:Math.sin(t*1.7)*(0.14+0.5*push*push);
  const sx=px+Math.sin(a)*Lr, sy=py+Math.cos(a)*Lr, ex=Math.cos(a)*half, ey=-Math.sin(a)*half;
  // shadow on the ground follows the seat
  ctx.fillStyle='rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.ellipse(sx,base+1,half+3,1.8,0,0,Math.PI*2); ctx.fill();
  // ropes, with a wrap where each one ties on
  ctx.strokeStyle='rgba(214,196,160,0.85)'; ctx.lineWidth=1.1; ctx.beginPath(); ctx.moveTo(A[0],A[1]); ctx.lineTo(sx-ex,sy-ey); ctx.moveTo(B[0],B[1]); ctx.lineTo(sx+ex,sy+ey); ctx.stroke();
  ctx.strokeStyle='#c8b28a'; ctx.lineWidth=1.2; [A,B].forEach(([x,y])=>{ ctx.beginPath(); ctx.moveTo(x-1.6,y-1.4); ctx.lineTo(x+1.6,y-0.2); ctx.moveTo(x-1.6,y-0.2); ctx.lineTo(x+1.6,y+1); ctx.stroke(); });
  // wooden seat
  ctx.save(); ctx.translate(sx,sy); ctx.rotate(-a);
  ctx.fillStyle='#6b4a2e'; ctx.fillRect(-half-2,0,half*2+4,3.4);
  ctx.fillStyle='#8a6440'; ctx.fillRect(-half-2,0,half*2+4,1.4);
  ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.fillRect(-half-2,3.4,half*2+4,0.8);
  ctx.restore();
  groveTapZone(P,sx,sy,16,tt=>{ P.swingT=tt; });
}

// ── tree details ──
function groveTreeExtras(P,t,o){
  const {ctx}=P, {segs,nodes,depth,base,cx,li,season,c,L,leafR,s}=o, n=groveNight();
  const trunkSeg=segs.find(q=>q.d===depth);
  // a young tree is staked and tied, with a watering can nearby
  if(c>=120 && li<=2 && trunkSeg){
    const sx=cx-9, top=Math.max(trunkSeg.y2+4, base-34);
    ctx.fillStyle='#8a6a48'; ctx.fillRect(sx-1.2,top,2.4,base-top+2); ctx.fillStyle='#a7845c'; ctx.fillRect(sx-1.2,top,1,base-top+2);
    const ty=top+6, [tx]=groveQPt(trunkSeg,(base-ty)/Math.max(1,base-trunkSeg.y2));
    ctx.strokeStyle='#34d399'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(sx,ty); ctx.quadraticCurveTo((sx+tx)/2,ty+2,tx,ty); ctx.stroke();
  }
  if(c>=1 && li<=1){
    const wx=cx+22, wy=base+1;
    ctx.fillStyle='#64748b'; groveRR(ctx,wx-5,wy-9,10,9,2); ctx.fill();
    ctx.fillStyle='#94a3b8'; ctx.fillRect(wx-5,wy-9,10,2);
    ctx.strokeStyle='#64748b'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(wx+4,wy-6); ctx.lineTo(wx+11,wy-11); ctx.stroke();
    ctx.beginPath(); ctx.arc(wx,wy-10,3.5,Math.PI,0); ctx.stroke();
    ctx.fillStyle='#94a3b8'; ctx.beginPath(); ctx.arc(wx+11.5,wy-11.4,1.4,0,Math.PI*2); ctx.fill();
  }
  // a knot in the trunk; after dark an owl looks out of it
  if(li>=4 && trunkSeg){
    const [kx,ky]=groveQPt(trunkSeg,0.62), r=2.4+s*2.2;
    ctx.fillStyle='#2a1c12'; ctx.beginPath(); ctx.ellipse(kx,ky,r*0.75,r,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='rgba(120,90,60,0.8)'; ctx.lineWidth=1; ctx.beginPath(); ctx.ellipse(kx,ky,r*0.75+1,r+1,0,0,Math.PI*2); ctx.stroke();
    if(li>=5 && n>0.55){
      const blink=groveReduce?1:(Math.sin(t*0.9)>0.97?0.15:1), look=groveReduce?0:Math.sin(t*0.4)*0.6, owlT=groveSince(P,t,'owlT');
      const er=r*0.32, ey=ky-r*0.15;
      ctx.fillStyle='#8a6a48'; ctx.beginPath(); ctx.ellipse(kx,ky+r*0.15,r*0.6,r*0.75,0,0,Math.PI*2); ctx.fill();
      [-1,1].forEach(sd=>{ ctx.fillStyle='#fde68a'; ctx.beginPath(); ctx.ellipse(kx+sd*er*1.15,ey,er,er*blink*(owlT<1.2?1.35:1),0,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#1c120b'; ctx.beginPath(); ctx.arc(kx+sd*er*1.15+look*er*0.4,ey,er*0.45*blink,0,Math.PI*2); ctx.fill(); });
      ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.moveTo(kx-1,ey+er*0.9); ctx.lineTo(kx+1,ey+er*0.9); ctx.lineTo(kx,ey+er*1.7); ctx.closePath(); ctx.fill();
      groveTapZone(P,kx,ky,12,tt=>{ P.owlT=tt; for(let i=0;i<3;i++) groveSpawn(P,{type:'spark',x:kx+(P.off?P.off.content:0),y:ky-6,vx:(Math.random()-0.5)*1.2,vy:-0.8-Math.random(),r:2.5,col:'#fde68a'}); });
    }
  }
  // mushrooms by the roots in autumn
  if(season==='autumn' && li>=2){
    [[-18,1],[-12,0.75],[15,0.9]].forEach(([dx,k],i)=>{ const mx=cx+dx-L*2, my=base+1, r=3.2*k;
      ctx.fillStyle='#efe4cf'; ctx.fillRect(mx-0.9*k,my-4*k,1.8*k,4*k);
      ctx.fillStyle=i===1?'#b45309':'#dc2626'; ctx.beginPath(); ctx.ellipse(mx,my-4*k,r,r*0.65,0,Math.PI,0); ctx.fill();
      ctx.fillStyle='rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(mx-r*0.4,my-4*k-r*0.3,0.6,0,Math.PI*2); ctx.arc(mx+r*0.35,my-4*k-r*0.4,0.5,0,Math.PI*2); ctx.fill(); });
  }
  // a nest in the canopy; by day a robin sits on it (tap and it flies off for a bit)
  if(li>=3 && nodes.length && season!=='winter'){
    if(!P.nestPick || P.nestPick.depth!==depth){
      const cand=nodes.filter(([x,y])=>Math.abs(x-cx)>leafR && Math.abs(x-cx)<leafR*5).sort((a,b)=>b[1]-a[1]);
      P.nestPick={depth, id:(cand[Math.min(cand.length-1,1)]||nodes[0])[2]};
    }
    const nd=nodes.find(q=>q[2]===P.nestPick.id);
    if(nd){
      const nx=nd[0], ny=nd[1]+leafR*0.55;
      ctx.fillStyle='#6b4a2e'; ctx.beginPath(); ctx.ellipse(nx,ny,6,3,0,0,Math.PI); ctx.fill();
      ctx.strokeStyle='#8a6440'; ctx.lineWidth=0.8; for(let i=0;i<4;i++){ ctx.beginPath(); ctx.moveTo(nx-6+i*3,ny+0.5); ctx.lineTo(nx-3+i*3,ny+2.5); ctx.stroke(); }
      const away=groveSince(P,t,'nestT'), home=away>14;
      if(n<0.6 && home){
        const bob=groveReduce?0:(Math.sin(t*0.7)>0.6?Math.sin(t*14)*0.8:0);
        ctx.fillStyle='#57534e'; ctx.beginPath(); ctx.ellipse(nx,ny-2.5,4.2,3,0,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#ea580c'; ctx.beginPath(); ctx.ellipse(nx+1.6,ny-1.8,2.2,2,0,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#44403c'; ctx.beginPath(); ctx.arc(nx+3.2,ny-5+bob,2.3,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.moveTo(nx+5.2,ny-5.4+bob); ctx.lineTo(nx+7.4,ny-4.8+bob); ctx.lineTo(nx+5.2,ny-4.2+bob); ctx.closePath(); ctx.fill();
        ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(nx+3.8,ny-5.6+bob,0.55,0,Math.PI*2); ctx.fill();
        groveTapZone(P,nx,ny-3,11,tt=>{ P.nestT=tt; groveSpawn(P,{type:'bird',x:nx+(P.off?P.off.content:0),y:ny-4,vx:1.4,vy:-1.6,col:'#44403c'}); });
      } else if(season==='spring'){ ['#93c5fd','#bfdbfe','#93c5fd'].forEach((cl,i)=>{ ctx.fillStyle=cl; ctx.beginPath(); ctx.ellipse(nx-2.5+i*2.5,ny-0.8,1.3,1.7,0,0,Math.PI*2); ctx.fill(); }); }
    }
  }
}
// small leaves around each clump so the canopy reads as leaves, not circles
function groveLeafEdges(ctx,clumps,pal,leafR,t){
  if(clumps.length>260) return;
  for(let j=0;j<2;j++){
    ctx.fillStyle=pal[1+j]; ctx.beginPath();
    for(const [x,y,id] of clumps){ const a=groveRand(id*5+j)*Math.PI*2, d=leafR*(0.85+groveRand(id*7+j)*0.3), r=a+(groveReduce?0:Math.sin(t*1.5+id+j)*0.15);
      const ex=x+Math.cos(a)*d, ey=y+Math.sin(a)*d, cr=Math.cos(r), sr=Math.sin(r); // a pointed leaf: four points, cheaper than an ellipse
      ctx.moveTo(ex+cr*2.9,ey+sr*2.9); ctx.lineTo(ex-sr*1.3,ey+cr*1.3); ctx.lineTo(ex-cr*2.9,ey-sr*2.9); ctx.lineTo(ex+sr*1.3,ey-cr*1.3); ctx.closePath(); }
    ctx.fill();
  }
}

// ── small details in the other scenes ──
// tower: a window washer works the glass on bright days
function groveTowerExtras(P,t,o){
  const {ctx}=P, {x0,bw,top,fy,floors,n,li}=o;
  if(li<4 || floors<12 || n>0.5) return;
  const k=groveReduce?0.5:(Math.sin(t*0.05)+1)/2, gy=top+10+k*(fy-top-30), gx=x0+bw*0.18, gw=bw*0.4;
  ctx.strokeStyle='rgba(200,210,225,0.5)'; ctx.lineWidth=0.7; ctx.beginPath(); ctx.moveTo(gx+2,top); ctx.lineTo(gx+2,gy); ctx.moveTo(gx+gw-2,top); ctx.lineTo(gx+gw-2,gy); ctx.stroke();
  ctx.fillStyle='#cbd5e1'; ctx.fillRect(gx,gy,gw,2.4); ctx.fillStyle='#94a3b8'; ctx.fillRect(gx,gy-3.5,gw,0.8);
  const wx=gx+gw*0.5+(groveReduce?0:Math.sin(t*1.3)*gw*0.25);
  ctx.fillStyle='#f59e0b'; ctx.fillRect(wx-1.5,gy-5,3,5); ctx.beginPath(); ctx.arc(wx,gy-6.3,1.4,0,Math.PI*2); ctx.fill();
}
// house: flower boxes under the windows and a mat at the door
function groveHouseExtras(P,t,o){
  const {ctx}=P, {hx,hw,g0,sWi,sD,season}=o;
  if(sWi>=1 && season!=='winter'){
    [[hx+14,28],[hx+hw-42,28]].forEach(([x,ww],j)=>{ const y=g0-56+22+3.5;
      ctx.fillStyle='#6b4a2e'; ctx.fillRect(x-2,y,ww+4,4);
      const fl=season==='autumn'?['#f97316','#facc15']:['#f9a8d4','#fde68a','#fca5a5'];
      for(let i=0;i<6;i++){ ctx.fillStyle='#2f8a4f'; ctx.beginPath(); ctx.arc(x+2+i*(ww/5.5),y-0.5,2.2,0,Math.PI*2); ctx.fill();
        ctx.fillStyle=fl[(i+j)%fl.length]; ctx.beginPath(); ctx.arc(x+2+i*(ww/5.5)+0.5,y-2.2,1.2,0,Math.PI*2); ctx.fill(); } });
  }
  if(sD>=1){ const dx=hx+hw/2; ctx.fillStyle='#7c2d12'; ctx.fillRect(dx-9,g0+6,18,2.4); ctx.fillStyle='rgba(253,186,116,0.45)'; ctx.fillRect(dx-7,g0+6.6,14,0.7); }
}
// field: butterflies over the crops on warm days
function groveFieldExtras(P,t,o){
  const {ctx}=P, {season,n,fieldR,base}=o;
  if(groveReduce || n>0.5 || (season!=='spring' && season!=='summer')) return;
  for(let i=0;i<2;i++){ const x=(fieldR*0.15+((t*9+i*120)%(fieldR*0.7))), y=base-34-i*12+Math.sin(t*1.1+i*2)*8, f=Math.abs(Math.sin(t*12+i));
    ctx.fillStyle=i?'#fde68a':'#f9a8d4'; ctx.beginPath(); ctx.ellipse(x-1.6*f,y,2.2*f+0.3,1.6,0.3,0,Math.PI*2); ctx.ellipse(x+1.6*f,y,2.2*f+0.3,1.6,-0.3,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#1c120b'; ctx.fillRect(x-0.4,y-1.5,0.8,3); }
}

// ── today's visitor ──
// Each card gets one small animal a day (a rare one about one day in eight). It wanders near its spot,
// and if you tap it, it scampers off and comes back a little later.
const GROVE_VISITORS = {
  tree:  {common:['squirrel','robin','rabbit'], rare:'deer'},
  house: {common:['cat','robin','squirrel'], rare:'fox'},
  field: {common:['rabbit','robin'], rare:'fox'},
  tower: {common:['pigeon'], rare:'balloon'},
  vault: {common:['mouse'], rare:'cat'},
  coin:  {common:['satellite'], rare:'comet'},
};
const GROVE_VISITOR_NAME = {squirrel:'A squirrel',robin:'A robin',rabbit:'A rabbit',deer:'A deer',cat:'A cat',fox:'A fox',pigeon:'A pigeon',balloon:'A hot air balloon',mouse:'A mouse',satellite:'A satellite',comet:'A comet'};
function groveVisitorKind(P){
  const v=GROVE_VISITORS[P.def.kind]; if(!v) return null;
  const seed=groveDaySeed()+[...P.def.id].reduce((s,c)=>s+c.charCodeAt(0),0)*31;
  if(groveRand(seed+7)<0.125) return v.rare;
  return v.common[Math.floor(groveRand(seed+11)*v.common.length)];
}
function groveVisitor(P,t){
  const kind=groveVisitorKind(P); if(!kind) return;
  P.visitorKind=kind;
  const {ctx,w,h}=P, base=h-24, o=P.off?P.off.content:0, n=groveNight(), seed=groveDaySeed()%997;
  // sky visitors
  if(kind==='satellite'){
    const span=w+80, x=((t*11+seed*3)%span)-40, y=26+groveRand(seed)*20+Math.sin(x*0.02)*3, on=groveReduce||Math.sin(t*4)>0.3;
    ctx.fillStyle='#cbd5e1'; ctx.fillRect(x-1.5,y-1.5,3,3); ctx.fillStyle='rgba(96,165,250,0.85)'; ctx.fillRect(x-7,y-1,5,2); ctx.fillRect(x+2,y-1,5,2);
    if(on){ ctx.fillStyle='rgba(248,113,113,0.95)'; ctx.beginPath(); ctx.arc(x,y-2.4,0.9,0,Math.PI*2); ctx.fill(); }
    groveTapZone(P,x,y,14,tt=>{ for(let i=0;i<6;i++) groveSpawn(P,{type:'spark',x,y,vx:(Math.random()-0.5)*2.5,vy:(Math.random()-0.5)*2.5,r:2.5,col:'#93c5fd'}); },false);
    return;
  }
  if(kind==='comet'){
    const cyc=14, k=((t+seed)%cyc)/cyc; if(k>0.45) return; const q=k/0.45, x=w*0.15+q*w*0.75, y=22+q*36;
    const g=ctx.createLinearGradient(x,y,x-46,y-20); g.addColorStop(0,'rgba(186,230,253,0.9)'); g.addColorStop(1,'rgba(186,230,253,0)');
    ctx.strokeStyle=g; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-46,y-20); ctx.stroke(); ctx.fillStyle='#f0f9ff'; ctx.beginPath(); ctx.arc(x,y,2,0,Math.PI*2); ctx.fill();
    return;
  }
  if(kind==='balloon'){
    const lift=Math.max(0,1-groveSince(P,t,'visT')/4), x=((t*4+seed*5)%(w+60))-30, y=48+Math.sin(t*0.5)*4-lift*18;
    ctx.strokeStyle='rgba(30,30,40,0.6)'; ctx.lineWidth=0.6; ctx.beginPath(); ctx.moveTo(x-5,y+6); ctx.lineTo(x-2.5,y+13); ctx.moveTo(x+5,y+6); ctx.lineTo(x+2.5,y+13); ctx.stroke();
    ['#ef4444','#fbbf24','#ef4444','#fbbf24'].forEach((c,i)=>{ ctx.fillStyle=c; ctx.beginPath(); ctx.ellipse(x-4.5+i*3,y-1,1.8,9,0,0,Math.PI*2); ctx.fill(); });
    ctx.fillStyle='rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.ellipse(x-3,y-4,2,4,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#78350f'; ctx.fillRect(x-2.5,y+13,5,3.5);
    if(lift>0){ ctx.fillStyle=`rgba(251,146,60,${lift})`; ctx.beginPath(); ctx.arc(x,y+9,1.6,0,Math.PI*2); ctx.fill(); }
    groveTapZone(P,x,y,16,tt=>{ P.visT=tt; },false);
    return;
  }
  // ground visitors: a home spot clear of the main subject
  const homes={tree:w*0.24, house:w*0.17, field:w*0.3, tower:w*0.22, vault:w*0.11};
  const hx=homes[P.def.kind]||w*0.25, range=P.def.kind==='vault'?16:34;
  const tgt=k=>hx+(groveRand(seed+k*13)-0.5)*range;
  const seg=Math.floor(t/5), u=(t%5)/5, a0=tgt(seg-1), b0=tgt(seg), q=groveReduce?1:Math.min(1,u*5/1.3);
  let x=a0+(b0-a0)*groveEase(q), dir=b0>=a0?1:-1, mv=q<1 && Math.abs(b0-a0)>2, fast=false, fly=0;
  const since=groveSince(P,t,'visT');
  if(since<24){
    const x0=P.visX!=null?P.visX:x, edge=x0<w/2?-40:w+40;
    if(since<2){ const k=groveEase(since/2); x=x0+(edge-x0)*k; dir=edge>x0?1:-1; mv=true; fast=true; fly=since; }
    else if(since<21) return;
    else { const k=groveEase((since-21)/3); x=edge+(x-edge)*k; dir=x>edge?1:-1; mv=true; }
  }
  const sx=x+o, y=base+3;
  const draw={squirrel:groveDrawSquirrel, robin:groveDrawRobin, pigeon:groveDrawRobin, rabbit:groveDrawRabbit, deer:groveDrawDeer, cat:groveDrawCat, fox:groveDrawFox, mouse:groveDrawMouse}[kind];
  if(!draw) return;
  const flying=(kind==='robin'||kind==='pigeon') && fly>0;
  draw(ctx,sx,flying?y-fly*fly*22:y,dir,t,mv,{fast,n,pigeon:kind==='pigeon',flying,seed});
  groveTapZone(P,sx,y-6,kind==='deer'?20:13,tt=>{ P.visT=tt; P.visX=x;
    for(let i=0;i<4;i++) groveSpawn(P,{type:'spark',x:sx,y:y-12,vx:(Math.random()-0.5)*1.6,vy:-0.8-Math.random(),r:2.2,col:'#fde68a'}); },false);
}

// ── critters (all drawn facing right; dir=-1 flips) ──
function groveDrawSquirrel(ctx,x,y,dir,t,mv,o){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir,1);
  if(mv) ctx.translate(0,-Math.abs(Math.sin(t*(o.fast?22:15)))*3);
  const tw=groveReduce?0:Math.sin(t*3)*0.2, nib=!mv && !groveReduce && Math.sin(t*2.2)>0;
  ctx.strokeStyle='#7a4a22'; ctx.lineCap='round'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(-4,-3); ctx.bezierCurveTo(-13,-4,-13+tw*10,-16,-5,-17); ctx.stroke();
  ctx.strokeStyle='rgba(222,184,135,0.55)'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(-6,-5); ctx.bezierCurveTo(-14,-6,-14+tw*10,-18,-5,-19); ctx.stroke();
  ctx.fillStyle='#9a5f2c'; ctx.beginPath(); ctx.ellipse(0,-4.5,4.8,3.8,-0.35,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#ead2ad'; ctx.beginPath(); ctx.ellipse(2.4,-3.6,2,2.6,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#9a5f2c'; ctx.beginPath(); ctx.arc(4.4,-8.8,2.9,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(3,-11); ctx.lineTo(3.6,-13.6); ctx.lineTo(5,-11); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#111'; ctx.beginPath(); ctx.arc(5.6,-9.3,0.7,0,Math.PI*2); ctx.fill();
  if(nib){ ctx.fillStyle='#a16207'; ctx.beginPath(); ctx.arc(7,-6.6,1.3,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#713f12'; ctx.fillRect(6,-8.2,2,0.9); }
  ctx.fillStyle='#7a4a22'; ctx.fillRect(-2.5,-1.2,2,1.6); ctx.fillRect(2,-1.2,2,1.6);
  ctx.restore();
}
function groveDrawRabbit(ctx,x,y,dir,t,mv,o){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir,1);
  const hop=mv?Math.abs(Math.sin(t*(o.fast?16:10))):0; ctx.translate(0,-hop*4);
  const ear=groveReduce?0:Math.sin(t*1.7)*0.12;
  ctx.fillStyle='#a8a29e'; ctx.beginPath(); ctx.ellipse(0,-4,5.6,4,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-2,-1.6,3.6,2.2,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#f5f5f4'; ctx.beginPath(); ctx.arc(-5.6,-4.5,1.8,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#a8a29e'; ctx.beginPath(); ctx.arc(4.6,-7.2,2.8,0,Math.PI*2); ctx.fill();
  ctx.save(); ctx.translate(3.6,-9.4); ctx.rotate(-0.25+ear); ctx.beginPath(); ctx.ellipse(0,-3.6,1.1,3.8,0,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#f9a8d4'; ctx.beginPath(); ctx.ellipse(0,-3.6,0.45,2.8,0,0,Math.PI*2); ctx.fill(); ctx.restore();
  ctx.fillStyle='#8f8984'; ctx.save(); ctx.translate(5.2,-9); ctx.rotate(0.2-ear); ctx.beginPath(); ctx.ellipse(0,-3.4,1,3.5,0,0,Math.PI*2); ctx.fill(); ctx.restore();
  ctx.fillStyle='#111'; ctx.beginPath(); ctx.arc(5.8,-7.6,0.65,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#f9a8d4'; ctx.beginPath(); ctx.arc(7.3,-6.8,0.5,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#8f8984'; ctx.fillRect(2,-1,2,1.4);
  ctx.restore();
}
function groveDrawRobin(ctx,x,y,dir,t,mv,o){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir,1);
  if(mv && !o.flying) ctx.translate(0,-Math.abs(Math.sin(t*12))*2.5);
  const peck=!mv && !groveReduce && Math.sin(t*1.9+o.seed)>0.75 ? Math.sin(t*20)*0.5+0.5 : 0;
  const body=o.pigeon?'#94a3b8':'#57534e', head=o.pigeon?'#64748b':'#44403c';
  if(o.flying){ const f=Math.sin(t*30)*4; ctx.fillStyle=body; ctx.beginPath(); ctx.moveTo(-1,-5); ctx.lineTo(-6,-9-f); ctx.lineTo(2,-6); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle=body; ctx.beginPath(); ctx.ellipse(0,-4,4.2,3,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-3.5,-4.5); ctx.lineTo(-7.5,-6); ctx.lineTo(-3.5,-2.6); ctx.closePath(); ctx.fill();
  ctx.fillStyle=o.pigeon?'rgba(52,211,153,0.6)':'#ea580c'; ctx.beginPath(); ctx.ellipse(1.8,-3.4,2.3,2.1,0,0,Math.PI*2); ctx.fill();
  ctx.save(); ctx.translate(3,-6.4); ctx.rotate(peck*0.9);
  ctx.fillStyle=head; ctx.beginPath(); ctx.arc(0,0,2.2,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=o.pigeon?'#cbd5e1':'#fbbf24'; ctx.beginPath(); ctx.moveTo(1.8,-0.6); ctx.lineTo(4,0); ctx.lineTo(1.8,0.6); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(0.7,-0.6,0.5,0,Math.PI*2); ctx.fill(); ctx.restore();
  if(!o.flying){ ctx.strokeStyle='#a16207'; ctx.lineWidth=0.7; ctx.beginPath(); ctx.moveTo(-0.5,-1.2); ctx.lineTo(-0.5,0.3); ctx.moveTo(1,-1.2); ctx.lineTo(1,0.3); ctx.stroke(); }
  ctx.restore();
}
function groveDrawCat(ctx,x,y,dir,t,mv,o){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir,1);
  const fur=groveRand(o.seed+3)<0.5?'#d97706':'#27272a', dark=fur==='#d97706'?'#b45309':'#18181b', tail=groveReduce?0:Math.sin(t*1.4)*3;
  if(mv){ // walking
    const st=t*(o.fast?16:8);
    ctx.fillStyle=dark; [[-4,0],[3,Math.PI]].forEach(([lx,ph])=>{ ctx.fillRect(lx+Math.sin(st+ph)*1.2,-3,1.6,3.2); });
    ctx.fillStyle=fur; ctx.beginPath(); ctx.ellipse(0,-5,6,3,0,0,Math.PI*2); ctx.fill();
    [[-3,Math.PI],[4,0]].forEach(([lx,ph])=>{ ctx.fillRect(lx+Math.sin(st+ph)*1.2,-3,1.6,3.2); });
    ctx.strokeStyle=fur; ctx.lineWidth=1.6; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-5.5,-6); ctx.quadraticCurveTo(-10,-9,-9+tail*0.5,-13); ctx.stroke();
    ctx.beginPath(); ctx.arc(6.3,-7.5,2.8,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(4.6,-9.4); ctx.lineTo(5.2,-12); ctx.lineTo(6.6,-10); ctx.moveTo(6.8,-10); ctx.lineTo(8.2,-12); ctx.lineTo(8.6,-9); ctx.fill();
    if(o.n>0.5){ ctx.fillStyle='#bef264'; ctx.beginPath(); ctx.arc(7.6,-8,0.7,0,Math.PI*2); ctx.fill(); }
  } else { // sitting, tail curling
    ctx.strokeStyle=fur; ctx.lineWidth=1.8; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-2,-1); ctx.quadraticCurveTo(-9,0,-8+tail,-6); ctx.stroke();
    ctx.fillStyle=fur; ctx.beginPath(); ctx.ellipse(0,-5,3.8,5.2,0,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(0.8,-11.4,3,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-1.6,-13); ctx.lineTo(-1.2,-16); ctx.lineTo(0.6,-14); ctx.moveTo(1.2,-14); ctx.lineTo(3,-16); ctx.lineTo(3.3,-12.8); ctx.fill();
    ctx.fillStyle=dark; ctx.fillRect(-1,-0.6,1.6,0.8); ctx.fillRect(1.4,-0.6,1.6,0.8);
    const blink=!groveReduce && Math.sin(t*0.8+o.seed)>0.96;
    ctx.fillStyle=o.n>0.5?'#bef264':'#111'; if(!blink){ ctx.beginPath(); ctx.arc(-0.2,-11.6,0.65,0,Math.PI*2); ctx.arc(2,-11.6,0.65,0,Math.PI*2); ctx.fill(); }
    if(o.n>0.5 && !blink){ ctx.fillStyle='rgba(190,242,100,0.25)'; ctx.beginPath(); ctx.arc(0.9,-11.6,3,0,Math.PI*2); ctx.fill(); }
  }
  ctx.restore();
}
function groveDrawFox(ctx,x,y,dir,t,mv,o){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir,1);
  const st=mv?t*(o.fast?18:9):0, tail=groveReduce?0:Math.sin(t*2)*1.5;
  ctx.fillStyle='#1c1917'; [[-5,0],[4,Math.PI],[-3,Math.PI],[6,0]].forEach(([lx,ph])=>{ ctx.fillRect(lx+Math.sin(st+ph)*1.4,-4,1.5,4.2); });
  ctx.fillStyle='#ea580c'; ctx.beginPath(); ctx.moveTo(-6,-6); ctx.quadraticCurveTo(-14,-6+tail,-16,-3+tail); ctx.quadraticCurveTo(-11,-1,-6,-4); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#fff7ed'; ctx.beginPath(); ctx.arc(-15.4,-3+tail,1.6,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#ea580c'; ctx.beginPath(); ctx.ellipse(0,-6,7,3.2,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#fff7ed'; ctx.beginPath(); ctx.ellipse(3.5,-4.4,3,1.4,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#ea580c'; ctx.beginPath(); ctx.moveTo(5,-9); ctx.lineTo(11,-7); ctx.lineTo(5.5,-5); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(5.4,-8.6); ctx.lineTo(6,-12); ctx.lineTo(7.6,-8.6); ctx.fill();
  ctx.fillStyle='#1c1917'; ctx.beginPath(); ctx.arc(11,-7,0.8,0,Math.PI*2); ctx.arc(7.6,-8,0.6,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
function groveDrawDeer(ctx,x,y,dir,t,mv,o){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir,1);
  const st=mv?t*(o.fast?16:7):0, graze=!mv && !groveReduce && Math.sin(t*0.45+o.seed)>0 ? 1 : 0;
  ctx.strokeStyle='#7c5a3a'; ctx.lineWidth=1.3; [[-6,0],[5,Math.PI],[-4,Math.PI],[7,0]].forEach(([lx,ph])=>{ ctx.beginPath(); ctx.moveTo(lx,-9); ctx.lineTo(lx+Math.sin(st+ph)*2,0); ctx.stroke(); });
  ctx.fillStyle='#b07a4f'; ctx.beginPath(); ctx.ellipse(0,-11,8.5,4.2,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#f5f5f4'; ctx.beginPath(); ctx.ellipse(-8,-12.5,1.6,2,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.35)'; [[-3,-12],[0,-13],[3,-12]].forEach(([sx,sy])=>{ ctx.beginPath(); ctx.arc(sx,sy,0.7,0,Math.PI*2); ctx.fill(); });
  ctx.save(); ctx.translate(6.5,-13); ctx.rotate(graze?1.15:0);
  ctx.fillStyle='#b07a4f'; ctx.beginPath(); ctx.moveTo(-1.5,0); ctx.lineTo(1.6,-6); ctx.lineTo(4,-5); ctx.lineTo(2,1); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(3.6,-6.4,3.4,2,0.25,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(1.2,-9,0.9,2,-0.5,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#1c1917'; ctx.beginPath(); ctx.arc(6.6,-5.8,0.7,0,Math.PI*2); ctx.arc(4,-7,0.55,0,Math.PI*2); ctx.fill();
  ctx.restore(); ctx.restore();
}
function groveDrawMouse(ctx,x,y,dir,t,mv,o){
  ctx.save(); ctx.translate(x,y); ctx.scale(dir,1);
  if(mv) ctx.translate(0,-Math.abs(Math.sin(t*24))*1);
  ctx.strokeStyle='#a8a29e'; ctx.lineWidth=0.7; ctx.beginPath(); ctx.moveTo(-3,-1.5); ctx.quadraticCurveTo(-7,-1+(groveReduce?0:Math.sin(t*4)),-9,-3); ctx.stroke();
  ctx.fillStyle='#a8a29e'; ctx.beginPath(); ctx.ellipse(0,-2,3.4,2.2,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(2,-3.5); ctx.lineTo(5.6,-1.6); ctx.lineTo(2,-0.6); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#d6d3d1'; ctx.beginPath(); ctx.arc(1.6,-4.2,1.3,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#f9a8d4'; ctx.beginPath(); ctx.arc(5.6,-1.6,0.5,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#111'; ctx.beginPath(); ctx.arc(3.4,-2.6,0.45,0,Math.PI*2); ctx.fill();
  ctx.restore();
}

// ── Daily price feed (reads the shared prices the refresh-prices function keeps up to date) ──
// When you open the app, every holding gets the latest market price, and the last month of daily
// closes feeds the bull and bear markets, so they're accurate from day one with no Refresh needed.
// Tickers nobody has added before get fetched on the spot. If the feed isn't set up or is down,
// nothing breaks: the old Refresh prices button still works.
const QS_PRICE_KEY_RE = /^(SEC|CRYPTO):[A-Z0-9][A-Z0-9.\-=^:]{0,19}$|^METAL:(gold|silver|platinum|palladium)$/;
const QS_METALS = ['gold','silver','platinum','palladium'];

// Same rule as the server (refresh-prices/index.ts priceKey)
function qsPriceKey(h, accType){
  if(!h) return null;
  if(accType==='Gold' || h.type==='Gold'){ const m=String(h.metal||'gold').toLowerCase(); return 'METAL:'+(QS_METALS.includes(m)?m:'gold'); }
  const t=String(h.ticker||'').toUpperCase().replace(/\s+/g,'');
  if(!t) return null;
  if(h.type==='Crypto') return 'CRYPTO:'+t.replace(/[-.]?(USD|CAD)$/,'');
  return 'SEC:'+t;
}
function qsHoldingKey(h){ const a=(state.accounts||[]).find(x=>x.id===h.accountId); const k=qsPriceKey(h, a&&a.type); return k && QS_PRICE_KEY_RE.test(k) ? k : null; }
function qsDayIdx(iso){ return Math.floor(Date.parse(iso+'T12:00:00Z')/864e5); }
function qsPriceKeys(){ return [...new Set((state.portfolio||[]).filter(h=>h && +h.shares>0).map(qsHoldingKey).filter(Boolean))].sort(); }

async function qsReadPrices(keys){
  const map={}, hist={}, since=new Date(Date.now()-45*864e5).toISOString().slice(0,10);
  for(let i=0;i<keys.length;i+=25){
    const ch=keys.slice(i,i+25);
    let a=await sb.from('prices').select('key,symbol,name,price,currency,day,status,alts,updated_at').in('key',ch);
    if(a.error && /column/i.test(a.error.message||'')) a=await sb.from('prices').select('key,symbol,price,currency,day,status,updated_at').in('key',ch); // before the Oct 29 columns
    if(a.error) throw a.error;
    (a.data||[]).forEach(r=>{ map[r.key]=r; });
  }
  // history for each ticker, plus for its other listings (stored as KEY|SYMBOL)
  const hkeys=[...keys]; Object.values(map).forEach(r=>(r.alts||[]).forEach(x=>hkeys.push(r.key+'|'+x.symbol)));
  for(let i=0;i<hkeys.length;i+=25){
    const b=await sb.from('price_history').select('key,day,close').in('key',hkeys.slice(i,i+25)).gte('day',since).order('day').limit(2000);
    if(!b.error) (b.data||[]).forEach(r=>{ (hist[r.key]=hist[r.key]||[]).push([qsDayIdx(r.day), +r.close]); });
  }
  return {map,hist};
}

// Which listing to use. A ticker with no exchange never means a CDR (the server already picked the real share or
// the Canadian listing). To hold a CDR, type it with .TO, e.g. AAPL.TO, and that exact listing is used.
function qsPickListing(h,r){
  const opts=[{symbol:r.symbol, price:+r.price, currency:r.currency, hkey:r.key}]
    .concat((r.alts||[]).filter(x=>+x.price>0).map(x=>({symbol:x.symbol, price:+x.price, currency:x.currency, hkey:r.key+'|'+x.symbol})));
  if(h.listing){ const pin=opts.find(o=>o.symbol===h.listing); if(pin) return pin; }
  return opts[0];
}

async function groveSyncPrices(opts){
  opts=opts||{};
  if(!currentUser || currentUser.isDemo || typeof sb==='undefined') return {skipped:true};
  if(_grove.priceBusy) return _grove.priceBusy;
  const run=(async()=>{
    const keys=qsPriceKeys(); if(!keys.length) return {keys:0, found:0, updated:0};
    let rows=await qsReadPrices(keys);
    // ask the server for tickers it hasn't seen, or that look stale (forced from the Refresh button)
    const now=Date.now(), asked=_grove.priceAsked=_grove.priceAsked||{};
    const need=keys.filter(k=>{ const r=rows.map[k];
      if(!r) return opts.force || !asked[k];
      const age=now-Date.parse(r.updated_at);
      if(opts.force) return r.status==='ok' ? age>20*60e3 : age>3*864e5;
      return r.status==='ok' && age>2*864e5 && !asked[k]; });
    let fnError=null;
    if(need.length){
      need.forEach(k=>{ asked[k]=1; });
      for(let i=0;i<need.length;i+=15){
        const { error } = await sb.functions.invoke('refresh-prices', { body:{ keys:need.slice(i,i+15) } });
        if(error){ fnError=error; console.warn('refresh-prices', error.message||error); break; }
      }
      if(!fnError) rows=await qsReadPrices(keys);
    }
    // apply prices and merge the daily closes into each holding's history
    let updated=0, changed=false;
    (state.portfolio||[]).forEach(h=>{
      if(!h || !(+h.shares>0)) return;
      const k=qsHoldingKey(h), r=k&&rows.map[k];
      if(!r || r.status!=='ok' || !(+r.price>0)) return;
      const pick=qsPickListing(h,r), p=pick.price;
      if(Math.abs((+h.price||0)-p)>1e-9){ h.price=p; updated++; changed=true; }
      if(h.priceSymbol && h.priceSymbol!==pick.symbol){ h.marks=[]; changed=true; } // switched listing: old history was a different product
      if(!h.live || h.lastRefreshed!==r.updated_at || h.priceSymbol!==pick.symbol){ h.live=true; h.lastRefreshed=r.updated_at; h.priceSymbol=pick.symbol; h.priceCurrency=pick.currency; changed=true; }
      const hist=rows.hist[pick.hkey];
      if(hist && hist.length){
        const m=new Map((h.marks||[]).map(x=>[x[0],x[1]])); let diff=false;
        hist.forEach(([d,c])=>{ if(m.get(d)!==c){ m.set(d,c); diff=true; } });
        if(diff){ h.marks=[...m.entries()].sort((a,b)=>a[0]-b[0]).slice(-130); changed=true; }
      }
    });
    _grove.priceSyncedAt=Date.now();
    if(changed){ save(); renderPortfolio(); renderAllocator(); }
    const found=keys.filter(k=>rows.map[k] && rows.map[k].status==='ok').length;
    return {keys:keys.length, found, updated, fnError, newest:Object.values(rows.map).reduce((a,r)=>r.status==='ok'&&r.day>a?r.day:a,'')};
  })();
  _grove.priceBusy=run;
  try{ return await run; }
  catch(e){ console.warn('price feed', e.message||e); return {error:e}; }
  finally{ _grove.priceBusy=null; }
}

// Called on every grove render: syncs right away when your holdings change, otherwise every 30 minutes
function groveMaybeSyncPrices(){
  if(!currentUser || currentUser.isDemo) return;
  const sig=qsPriceKeys().join(',');
  if(!sig) return;
  if(sig===_grove.priceSig && Date.now()-(_grove.priceAt||0)<30*60*1000) return;
  _grove.priceSig=sig; _grove.priceAt=Date.now();
  groveSyncPrices().catch(()=>{});
}

// The Refresh prices button now uses the feed (instant, no daily limit, includes crypto and metals).
// If the feed isn't set up yet, it falls back to the old Alpha Vantage lookup.
const _qsRefreshAV = refreshAllPrices;
refreshAllPrices = async function(){
  if(!currentUser || currentUser.isDemo){
    const el=document.getElementById('port-last-updated');
    if(el) el.textContent='These are sample prices. In your own account, prices update on their own every day.';
    if(typeof showToast==='function') showToast('<strong>Sample prices.</strong> In your own account, prices update on their own every day, including crypto and metals.');
    return;
  }
  const btn=document.getElementById('refresh-btn');
  if(btn){ btn.textContent='Refreshing...'; btn.disabled=true; }
  let res=null; try{ res=await groveSyncPrices({force:true}); }catch(e){ res=null; }
  if(btn){ btn.textContent='⟳ Refresh prices'; btn.disabled=false; }
  if(!res || res.error) return _qsRefreshAV.apply(this, arguments);
  if(!res.keys){ const el=document.getElementById('port-last-updated'); if(el) el.textContent='Add a holding with a ticker and its price will update on its own.'; return; }
  const el=document.getElementById('port-last-updated');
  if(el){
    const miss=res.keys-res.found, when=res.newest ? new Date(res.newest+'T12:00:00Z').toLocaleDateString('en-CA',{month:'short',day:'numeric'}) : 'today';
    el.textContent=`Market prices as of ${when} · ${res.found} of ${res.keys} priced automatically${miss?` · ${miss} without a market price keep the price you entered`:''}`;
  }
};

// ── Upgrade links from emails: qualisight.ca/?upgrade=1 ──
// Opens the subscribe screen once the person is signed in (after checking they aren't already subscribed).
(function groveCaptureUpgrade(){
  try{
    const u=new URL(window.location.href);
    if(u.searchParams.get('upgrade')!=='1') return;
    sessionStorage.setItem('qs_upgrade','1');
    u.searchParams.delete('upgrade'); history.replaceState(null,'',u.pathname+(u.searchParams.toString()?'?'+u.searchParams:'')+u.hash);
  }catch(e){}
})();
async function groveMaybeShowUpgrade(){
  let want=false; try{ want=sessionStorage.getItem('qs_upgrade')==='1'; }catch(e){}
  if(!want || !currentUser || currentUser.isDemo || _grove.upgradeBusy) return;
  _grove.upgradeBusy=true;
  try{
    sessionStorage.removeItem('qs_upgrade');
    if(typeof loadSubscription==='function'){ try{ await loadSubscription(); }catch(e){} }   // so subscribers aren't asked to pay again
    if(typeof isPremium==='function' && isPremium()){ if(typeof showToast==='function') showToast('<strong>You\'re already subscribed.</strong> Everything is unlocked.'); }
    else if(typeof showPaywall==='function') showPaywall();
  } finally { _grove.upgradeBusy=false; }
}

// ── Subscription settings: simple, honest, easy to cancel ──
// Subscribers see "Manage subscription": their renewal date, a Cancel button that goes straight to Stripe's
// cancel confirmation (already signed in, no email code), and a link for card and receipts.
// People on the free trial have nothing to cancel, so they see "Subscribe to Premium" instead.
function qsSubDate(){
  const s=typeof serverSubscription!=='undefined'?serverSubscription:null;
  return s&&s.current_period_end ? new Date(s.current_period_end).toLocaleDateString('en-CA',{month:'long',day:'numeric',year:'numeric'}) : null;
}
function qsIsSubscriber(){ return !!(currentUser && !currentUser.isDemo && typeof isPremium==='function' && isPremium()); }

const _qsToggleSettings = typeof toggleSettingsMenu==='function' ? toggleSettingsMenu : null;
if(_qsToggleSettings) toggleSettingsMenu = function(){
  const r=_qsToggleSettings.apply(this, arguments);
  const b=document.querySelector('#settings-dropdown button[onclick="settingsCancelSub()"]');
  if(b) b.innerHTML = qsIsSubscriber() ? ' Manage subscription' : ' Subscribe to Premium';
  return r;
};

settingsCancelSub = function(){
  const dd=document.getElementById('settings-dropdown'); if(dd) dd.style.display='none';
  if(currentUser?.isDemo){ showToast('Create a free account to manage a subscription.'); return; }
  if(!qsIsSubscriber()){ if(typeof showPaywall==='function') showPaywall(); return; }
  const ov=document.getElementById('cancel-sub-overlay'), box=ov&&ov.querySelector('.tos-box'); if(!box) return;
  const date=qsSubDate();
  box.innerHTML=`
    <div class="tos-title">Your subscription</div>
    <div style="font-size:0.9rem;color:var(--text);margin-bottom:0.3rem"><b>Premium</b> · CA$12 a month</div>
    <div style="font-size:0.85rem;color:var(--muted);margin-bottom:1.1rem;line-height:1.6">${date?`Renews on ${date}. `:''}If you cancel, you keep Premium until ${date||'the end of the month you paid for'} and won't be charged again. Your budget, debt plan and all your data stay.</div>
    <button class="tos-accept-btn" style="background:transparent;color:var(--red);border:1px solid rgba(248,113,113,0.5);margin-bottom:0.6rem" onclick="confirmCancelSub('cancel')">Cancel subscription</button>
    <button class="tos-accept-btn" style="background:var(--card2);color:var(--text);border:1px solid var(--border);margin-bottom:0.6rem" onclick="confirmCancelSub('manage')">Update card or see receipts</button>
    <button class="tos-accept-btn" style="background:transparent;color:var(--muted);border:none" onclick="document.getElementById('cancel-sub-overlay').classList.remove('open')">Close</button>`;
  ov.classList.add('open');
};

confirmCancelSub = async function(action){
  action = action==='manage' ? 'manage' : 'cancel';
  document.getElementById('cancel-sub-overlay')?.classList.remove('open');
  showToast('Opening Stripe…');
  try{
    const { data, error } = await sb.functions.invoke('create-portal-session', { body:{ action } });
    if(!error && data && data.url){ window.location.href=data.url; return; }
  }catch(e){}
  // fallback: Stripe's own billing login (enter your email, they send a link)
  window.location.href='https://billing.stripe.com/p/login/8x2dRb1jM5Bf5FPaih7ok00';
};

// back from Stripe: refresh and say what happened
(function qsCaptureBillingReturn(){
  try{ const u=new URL(location.href); if(u.searchParams.get('billing')!=='return') return;
    sessionStorage.setItem('qs_billing', u.searchParams.get('cancelled')==='1'?'cancelled':'back');
    u.searchParams.delete('billing'); u.searchParams.delete('cancelled'); history.replaceState(null,'',u.pathname+(u.searchParams.toString()?'?'+u.searchParams:'')+u.hash);
  }catch(e){}
})();
async function qsMaybeBillingToast(){
  let k=null; try{ k=sessionStorage.getItem('qs_billing'); }catch(e){}
  if(!k || !currentUser || currentUser.isDemo) return;
  try{ sessionStorage.removeItem('qs_billing'); }catch(e){}
  if(typeof loadSubscription==='function'){ try{ await loadSubscription(); }catch(e){} }
  if(typeof updateTrialBanner==='function') updateTrialBanner();
  const date=qsSubDate();
  showToast(k==='cancelled' ? `<strong>Your subscription is cancelled.</strong> You keep Premium until ${date||'the end of your paid month'} and won't be charged again.` : '<strong>Billing updated.</strong> Changes can take a few seconds to show.');
}

// ── Keep Investments simple for new users ──
// Before you own anything, one clear button. Prices update on their own, and adding an investment creates its account.
function qsSimplifyInvestUI(){
  const has=(state.portfolio||[]).some(h=>h && +h.shares>0);
  const r=document.getElementById('refresh-btn'), a=document.getElementById('add-account-btn'), b=document.getElementById('add-holding-btn');
  if(r) r.style.display=has?'':'none';
  if(a) a.style.display=has?'':'none';
  if(b) b.textContent=has?'+ Add holding':'+ Add your first investment';
  const tot=_grove.tot||{}, grown=Object.values(tot).some(t=>t && t.contrib>0);
  const s=document.querySelector('.grove-share-btn'); if(s) s.style.display=grown?'':'none';
}

// Re-render the grove whenever investments change or the page opens
(function(){
  const _ra = renderAllocator, _rp = renderPortfolio, _sp = showPage;
  renderAllocator = function(){ _ra.apply(this, arguments); try{ renderGrove(); }catch(e){ console.error('grove', e); } };
  renderPortfolio = function(){ _rp.apply(this, arguments); try{ renderGrove(); }catch(e){ console.error('grove', e); } };
  showPage = function(id){ _sp.apply(this, arguments); if(id==='investments'){ requestAnimationFrame(()=>{ try{ groveSize(); renderGrove(); }catch(e){ console.error('grove', e); } }); } };
})();

// ══════════════════════════════════════════
// ADD AN INVESTMENT: one simple sheet for every account and asset class
// Step 1: where it's held. Step 2: what it is. Step 3: a few numbers.
// The asset classes offered always match the account.
// ══════════════════════════════════════════
const INV_ACCOUNTS = [
  { type:'TFSA', label:'TFSA',            hint:'Tax-free savings',          classes:['Stocks','ETF','Bond'] },
  { type:'RRSP', label:'RRSP',            hint:'Retirement',                classes:['Stocks','ETF','Bond'] },
  { type:'FHSA', label:'FHSA',            hint:'First home savings',        classes:['Stocks','ETF','Bond'] },
  { type:'Cash', label:'Taxable',         hint:'Regular investing account', classes:['Stocks','ETF','Bond'] },
  { type:'Crypto', label:'Crypto wallet',  hint:'Bitcoin, Ethereum and other coins', classes:['Crypto'] },
  { type:'Gold', label:'Precious metals', hint:'Bars and coins you hold',   classes:['Metal'] },
];
const INV_CLASS = {
  Stocks:{label:'Stock',   qty:'Shares',          ph:'e.g. AAPL, RY.TO', fetch:true },
  ETF:   {label:'ETF',     qty:'Shares',          ph:'e.g. XEQT, VFV',   fetch:true },
  Bond:  {label:'Bond',    qty:'Units',           ph:'e.g. ZAG, XBB',    fetch:true },
  Crypto:{label:'Crypto',  qty:'Coins',           ph:'e.g. BTC, ETH, SOL', fetch:false },
  Metal: {label:'Metal',   qty:'Weight',          ph:'',                 fetch:false },
};
const INV_METALS = ['gold','silver','platinum','palladium'];
let _inv = { accType:null, accountId:null, cls:null, metal:'gold', edit:null };

function invAccDef(type){ return INV_ACCOUNTS.find(a=>a.type===type) || INV_ACCOUNTS[3]; }
function invTypeOf(acc){ return ['TFSA','RRSP','FHSA','Gold','Crypto'].includes(acc.type) ? acc.type : 'Cash'; }

function openInvest(opts={}){
  _inv = { accType:null, accountId:null, cls:null, metal:'gold', edit:null };
  if(opts.edit){
    const h=opts.edit, acc=(state.accounts||[]).find(a=>a.id===h.accountId);
    _inv.edit={ accountId:h.accountId, ticker:h.ticker };
    _inv.accountId=h.accountId; _inv.accType=acc?invTypeOf(acc):'Cash';
    _inv.cls = h.type==='Gold' ? 'Metal' : (INV_CLASS[h.type] ? h.type : 'Stocks');
    _inv.metal = h.metal||'gold';
  } else {
    if(opts.accountId){ const acc=(state.accounts||[]).find(a=>a.id===opts.accountId); if(acc){ _inv.accountId=acc.id; _inv.accType=invTypeOf(acc); } }
    if(opts.accType) _inv.accType=opts.accType;
    if(opts.cls) _inv.cls=opts.cls;
  }
  invRender();
  document.getElementById('inv-overlay').classList.add('open');
  if(opts.edit) invFill(opts.edit);
  setTimeout(()=>{ const f=document.querySelector('#inv-sheet [data-first]'); f&&f.focus(); },50);
}
function closeInvest(){ document.getElementById('inv-overlay').classList.remove('open'); window._asPrefill=null; }

function invRender(){
  const el=document.getElementById('inv-sheet');
  const accDef=_inv.accType?invAccDef(_inv.accType):null;
  if(accDef && !accDef.classes.includes(_inv.cls)) _inv.cls = accDef.classes.length===1 ? accDef.classes[0] : null;
  const sameType=(state.accounts||[]).filter(a=>_inv.accType && invTypeOf(a)===_inv.accType);
  if(sameType.length && !sameType.some(a=>a.id===_inv.accountId)) _inv.accountId=sameType[0].id;
  if(!sameType.length) _inv.accountId=null;
  const c=_inv.cls?INV_CLASS[_inv.cls]:null;
  const chip=(on,txt,sub,click,dis)=>`<button type="button" class="inv-chip${on?' on':''}" ${dis?'disabled':''} onclick="${click}">${txt}${sub?`<span>${sub}</span>`:''}</button>`;
  el.innerHTML = `
    <div class="inv-head">
      <div class="inv-title">${_inv.edit?'Edit investment':'Add an investment'}</div>
      <button type="button" class="inv-x" onclick="closeInvest()" aria-label="Close">×</button>
    </div>
    <div class="inv-step"><div class="inv-label"><b>1</b> Where is it held?</div>
      <div class="inv-chips">${INV_ACCOUNTS.map(a=>chip(_inv.accType===a.type,a.label,a.hint,`invPickAcc('${a.type}')`)).join('')}</div>
      ${sameType.length>1?`<select class="inv-input inv-which" onchange="_inv.accountId=this.value;invSummary()" aria-label="Which account">${sameType.map(a=>`<option value="${a.id}" ${a.id===_inv.accountId?'selected':''}>${escHtml(a.name)}</option>`).join('')}</select>`:''}
      ${_inv.accType && !sameType.length?`<div class="inv-note">You don't have a ${accDef.label} account yet. We'll create one when you save.</div>`:''}
    </div>
    ${accDef && accDef.classes.length>1?`<div class="inv-step"><div class="inv-label"><b>2</b> What is it?</div>
      <div class="inv-chips">${accDef.classes.map(k=>chip(_inv.cls===k, k==='Metal'?'Precious metal':INV_CLASS[k].label, null, `invPickCls('${k}')`)).join('')}</div>
      ${accDef.type!=='Gold' && accDef.type!=='Crypto'?`<div class="inv-note">${accDef.type==='Cash'?'Taxable accounts':accDef.label+'s'} hold stocks, ETFs and bonds. Crypto goes in a crypto wallet.</div>`:''}
    </div>`:''}
    ${c?`<div class="inv-step"><div class="inv-label"><b>${accDef.classes.length>1?3:2}</b> ${_inv.cls==='Metal'?'Which metal, and the details':'The details'}</div>
      ${_inv.cls==='Metal'?`
        <div class="inv-chips small">${INV_METALS.map(m=>chip(_inv.metal===m, m[0].toUpperCase()+m.slice(1), null, `invPickMetal('${m}')`)).join('')}</div>
        <div class="inv-grid">
          <label class="inv-field wide">What is it?<input id="inv-name" class="inv-input" data-first placeholder="e.g. 1 oz Maple Leaf coin, 10 oz bar" maxlength="60" oninput="invSummary()"></label>
          <label class="inv-field">Weight<span class="inv-pair"><input id="inv-qty" class="inv-input" type="number" min="0" step="any" placeholder="1" oninput="invSummary()"><select id="inv-unit" class="inv-input" onchange="invSummary()"><option value="oz">oz</option><option value="g">grams</option><option value="kg">kg</option></select></span></label>
          <label class="inv-field">Total you paid ($)<input id="inv-paid" class="inv-input" type="number" min="0" step="any" placeholder="3200" oninput="invSummary()"></label>
          <label class="inv-field wide">Price per oz today ($) <em>optional</em><input id="inv-price" class="inv-input" type="number" min="0" step="any" placeholder="Leave blank to value it at what you paid" oninput="invSummary()"></label>
        </div>`:`
        <div class="inv-grid">
          <label class="inv-field">Ticker<input id="inv-ticker" class="inv-input" data-first placeholder="${c.ph}" autocapitalize="characters" oninput="invSummary()"></label>
          <label class="inv-field">${c.qty}<input id="inv-qty" class="inv-input" type="number" min="0" step="any" placeholder="10" oninput="invSummary()"></label>
          <label class="inv-field">Price you paid each ($)<input id="inv-cost" class="inv-input" type="number" min="0" step="any" placeholder="28.50" oninput="invSummary()"></label>
          <label class="inv-field">Price today ($) <em>${c.fetch?'optional, we look it up':'optional'}</em><input id="inv-price" class="inv-input" type="number" min="0" step="any" placeholder="${c.fetch?'Auto':'Same as paid'}" oninput="invSummary()"></label>
        </div>
        ${c.fetch?`<div class="inv-note">Prices update on their own every day. A ticker like AAPL means the real US share. Holding a Canadian CDR? Add .TO, like AAPL.TO.</div>`:''}`}
    </div>`:''}
    <div class="inv-err" id="inv-err"></div>
    <div class="inv-foot">
      <div class="inv-sum" id="inv-sum"></div>
      <div class="inv-btns">
        ${_inv.edit?`<button type="button" class="inv-remove" onclick="invRemove()">Remove</button>`:''}
        <button type="button" class="inv-save" id="inv-save" onclick="invSave()" ${c?'':'disabled'}>${_inv.edit?'Save changes':accDef?`Add to ${accDef.label}`:'Add'}</button>
      </div>
    </div>`;
  invSummary();
  try{ asPrefill(); }catch(e){}
}
function invPickAcc(t){ const keep=invGrab(); _inv.accType=t; _inv.accountId=null; invRender(); invRestore(keep); }
function invPickCls(k){ const keep=invGrab(); _inv.cls=k; invRender(); invRestore(keep); }
function invPickMetal(m){ const keep=invGrab(); _inv.metal=m; invRender(); invRestore(keep); }
function invGrab(){ const o={}; ['inv-ticker','inv-name','inv-qty','inv-cost','inv-paid','inv-price','inv-unit'].forEach(id=>{ const e=document.getElementById(id); if(e) o[id]=e.value; }); return o; }
function invRestore(o){ Object.entries(o).forEach(([id,v])=>{ const e=document.getElementById(id); if(e && v) e.value=v; }); invSummary(); }
function invVal(id){ return parseFloat((document.getElementById(id)||{}).value)||0; }
function invOz(q,u){ return u==='g' ? q/31.1035 : u==='kg' ? q*1000/31.1035 : q; }

function invFill(h){
  const set=(id,v)=>{ const e=document.getElementById(id); if(e!=null && v!=null) e.value=v; };
  if(_inv.cls==='Metal'){
    set('inv-name',h.ticker); set('inv-qty',h.qty||+(+h.shares).toFixed(4)); set('inv-unit',h.unit||'oz');
    set('inv-paid',Math.round(h.cost*h.shares*100)/100); if(Math.abs(h.price-h.cost)>0.005) set('inv-price',h.price);
  } else {
    set('inv-ticker',h.ticker); set('inv-qty',h.shares); set('inv-cost',h.cost); set('inv-price',h.price);
  }
  invSummary();
}

function invSummary(){
  const s=document.getElementById('inv-sum'); if(!s) return;
  const accDef=_inv.accType?invAccDef(_inv.accType):null;
  if(!accDef){ s.textContent='Pick where it is held to start.'; return; }
  if(!_inv.cls){ s.textContent=`Now pick what kind of investment it is.`; return; }
  const q=invVal('inv-qty');
  if(_inv.cls==='Metal'){
    const paid=invVal('inv-paid'), oz=invOz(q,(document.getElementById('inv-unit')||{}).value);
    s.innerHTML = q ? `${oz.toFixed(oz<10?2:1)} oz of ${_inv.metal}${paid?` · ${groveFmt(paid)} paid`:''}` : `Adds ${_inv.metal} to your precious metals.`;
  } else {
    const t=((document.getElementById('inv-ticker')||{}).value||'').trim().toUpperCase(), cost=invVal('inv-cost');
    s.innerHTML = t&&q ? `${q} ${t}${cost?` · ${groveFmt(q*cost)} invested`:''} in your ${accDef.label}` : `Adds a ${INV_CLASS[_inv.cls].label.toLowerCase()} to your ${accDef.label}.`;
  }
}

// Two rows are the same holding when the ticker matches (ignoring case, and a .TO ending when the prices agree), whatever class was picked.
function hSame(a,b){
  if(!a||!b||a===b||a.accountId!==b.accountId||a.type==='Gold'||b.type==='Gold') return false;
  const ta=String(a.ticker||'').trim().toUpperCase(), tb=String(b.ticker||'').trim().toUpperCase();
  if(!ta||!tb) return false;
  if(ta===tb) return true;
  if(ta.replace(/\.TO$/,'')!==tb.replace(/\.TO$/,'')) return false;
  const pa=+a.price||+a.cost||0, pb=+b.price||+b.cost||0;
  return pa>0 && pb>0 && Math.abs(pa-pb)/Math.max(pa,pb)<=0.1;
}
function hMergeInto(keep,add){
  const tot=(+keep.shares||0)+(+add.shares||0); if(!(tot>0)) return;
  keep.cost=parseFloat((((+keep.cost||0)*(+keep.shares||0)+(+add.cost||0)*(+add.shares||0))/tot).toFixed(4));
  keep.shares=parseFloat(tot.toFixed(6));
  if(add.live||!keep.live){ if(+add.price>0) keep.price=add.price; if(add.live){ keep.live=true; keep.lastRefreshed=add.lastRefreshed||keep.lastRefreshed; } }
  if(/\.TO$/i.test(add.ticker||'') && !/\.TO$/i.test(keep.ticker||'')) keep.ticker=String(add.ticker).toUpperCase();
  if(!keep.targetPct && add.targetPct) keep.targetPct=add.targetPct;
}
// Joins rows that were saved as separate lots of the same holding. Returns how many were joined.
function mergeDupHoldings(){
  const list=state.portfolio||[]; let n=0;
  for(let i=0;i<list.length;i++) for(let j=list.length-1;j>i;j--) if(hSame(list[i],list[j])){ hMergeInto(list[i],list[j]); list.splice(j,1); n++; }
  return n;
}
async function invSave(){
  const err=document.getElementById('inv-err'); err.textContent='';
  const _ivBefore=ivPlotContribs(), _ivEdit=!!_inv.edit;
  const accDef=invAccDef(_inv.accType);
  if(!accDef.classes.includes(_inv.cls)){ err.textContent=`${accDef.label} accounts can't hold ${_inv.cls.toLowerCase()}.`; return; }
  const q=invVal('inv-qty');
  // find or create the account
  if(!state.accounts) state.accounts=[];
  let acc=(state.accounts||[]).find(a=>a.id===_inv.accountId);
  const needNew=!acc;
  let rec;
  if(_inv.cls==='Metal'){
    const unit=document.getElementById('inv-unit').value, paid=invVal('inv-paid'), px=invVal('inv-price');
    const name=document.getElementById('inv-name').value.trim();
    if(!q){ err.textContent='Enter the weight, for example 1 for a 1 oz coin.'; return; }
    if(!paid){ err.textContent='Enter the total you paid.'; return; }
    const oz=invOz(q,unit), per=paid/oz;
    rec={ ticker:name||`${q} ${unit} ${_inv.metal}`, type:'Gold', metal:_inv.metal, shares:oz, cost:per, price:px>0?px:per, qty:q, unit, targetPct:0, live:false, lastRefreshed:null };
  } else {
    const t=document.getElementById('inv-ticker').value.trim().toUpperCase(), cost=invVal('inv-cost');
    let px=invVal('inv-price');
    if(!t){ err.textContent='Enter the ticker, for example XEQT.'; return; }
    if(!q){ err.textContent=`Enter how many ${INV_CLASS[_inv.cls].qty.toLowerCase()} you have.`; return; }
    if(!cost){ err.textContent='Enter the price you paid for each one.'; return; }
    const btn=document.getElementById('inv-save');
    const wantFeed = !px && INV_CLASS[_inv.cls].fetch && currentUser && !currentUser.isDemo; if(wantFeed) _inv.feed=true;
    rec={ ticker:t, type:_inv.cls, shares:q, cost, price:px>0?px:cost, live:px>0, lastRefreshed:px>0?new Date().toISOString():null };
  }
  if(needNew){ acc={ id:'acc-'+Date.now(), type:accDef.type, name:accDef.type==='Cash'?'Taxable account':accDef.type==='Gold'?'Precious metals':accDef.type==='Crypto'?'Crypto wallet':accDef.label, holdings:[] }; state.accounts.push(acc); }
  rec.accountId=acc.id;
  // editing replaces the original row; adding the same ticker to the same account merges it
  let existing=null, merged=null;
  if(_inv.edit) existing=state.portfolio.find(h=>h.accountId===_inv.edit.accountId && h.ticker===_inv.edit.ticker);
  if(existing){ Object.assign(existing, rec, {targetPct:existing.targetPct||0}); }
  else {
    const same=state.portfolio.find(h=>hSame(h,rec));
    if(same){ hMergeInto(same,rec); merged=same; }
    else state.portfolio.push({ targetPct:0, ...rec });
  }
  if(rec.type==='Gold' && invVal('inv-price')>0) state.portfolio.forEach(h=>{ if(h.type==='Gold' && (h.metal||'gold')===rec.metal) h.price=rec.price; });
  closeInvest(); save(); renderPortfolio(); renderAllocator();
  if(_inv.feed){ _inv.feed=false; try{ groveSyncPrices({force:true}).catch(()=>{}); }catch(e){} }
  if(!_ivEdit){ try{ ivAfterAdd(_ivBefore); }catch(e){ console.warn('plant', e); } }
  if(typeof showToast==='function') showToast(merged ? `<strong>Added to your ${escHtml(merged.ticker)}.</strong> You now hold ${+merged.shares.toFixed(4)} at an average cost of $${merged.cost.toFixed(2)} each.` : `<strong>${_inv.edit?'Saved':'Added'}.</strong> ${escHtml(rec.ticker)} is in your ${accDef.label}.`);
}
function invRemove(){
  if(!_inv.edit) return;
  const snap=ivSnap(), tk=_inv.edit.ticker;
  setTimeout(()=>ivUndoOffer(`<strong>Removed ${escHtml(tk)}.</strong>`, snap), 0);
  state.portfolio=state.portfolio.filter(h=>!(h.accountId===_inv.edit.accountId && h.ticker===_inv.edit.ticker));
  closeInvest(); save(); renderPortfolio(); renderAllocator();
}
document.addEventListener('keydown', e=>{ if(e.key==='Escape' && document.getElementById('inv-overlay')?.classList.contains('open')) closeInvest(); });

// Every way of adding or editing a holding now opens this one sheet
addPortfolioEntry   = function(){ openInvest({}); };
addHoldingToAccount = function(accountId){ openInvest({ accountId }); };
editHolding         = function(accountId, ticker){ const h=state.portfolio.find(x=>x.accountId===accountId && x.ticker===ticker); if(h) openInvest({ edit:h }); };
groveAddCrypto      = function(){ openInvest({ accType:'Crypto', cls:'Crypto' }); };
groveAddMetal       = function(){ openInvest({ accType:'Gold', cls:'Metal' }); };

groveAddAccount     = function(type){ openInvest({ accType: ['TFSA','RRSP','FHSA','Gold','Crypto'].includes(type)?type:'Cash' }); };


// ── Hide amounts: blurs every dollar figure in the app, remembered on this device ──
const QS_MONEY_RE = /[+\-\u2212]?\s?(?:CA)?\$\s?\d[\d,]*(?:\.\d+)?(?:\s?[KkMm](?![a-z]))?(?:\s?\/\s?(?:mo|month|yr|year))?/g;
let _qsMaskObs = null, _qsMaskQueued = false;
function qsMaskMoney(root){
  if(!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n){
      const el = n.parentElement;
      if(!el || !n.nodeValue || n.nodeValue.indexOf('$')<0) return NodeFilter.FILTER_REJECT;
      if(el.closest('script,style,textarea,input,select,option,.qs-money,#landing-page,#auth-screen,.tos-overlay,.paywall-overlay,#hide-figs-btn')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n=>{
    const text=n.nodeValue; QS_MONEY_RE.lastIndex=0;
    if(!QS_MONEY_RE.test(text)) return;
    QS_MONEY_RE.lastIndex=0;
    const frag=document.createDocumentFragment(); let last=0, m;
    while((m=QS_MONEY_RE.exec(text))){
      if(m.index>last) frag.appendChild(document.createTextNode(text.slice(last,m.index)));
      const sp=document.createElement('span'); sp.className='qs-money'; sp.textContent=m[0]; frag.appendChild(sp);
      last=m.index+m[0].length;
    }
    if(last<text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    n.parentNode.replaceChild(frag,n);
  });
}
function qsQueueMask(){
  if(_qsMaskQueued) return; _qsMaskQueued=true;
  requestAnimationFrame(()=>{ _qsMaskQueued=false; if(!document.body.classList.contains('hide-figures')) return;
    _qsMaskObs && _qsMaskObs.disconnect();
    qsMaskMoney(document.getElementById('app-main')); qsMaskMoney(document.getElementById('ai-panel')); qsMaskMoney(document.getElementById('rollover-toast'));
    _qsMaskObs && _qsMaskObs.observe(document.body,{childList:true,subtree:true,characterData:true});
  });
}
function setHideFigures(on){
  document.body.classList.toggle('hide-figures', on);
  const b=document.getElementById('hide-figs-btn');
  if(b){ b.setAttribute('aria-pressed', on); b.title = on?'Show amounts':'Hide amounts'; b.setAttribute('aria-label', b.title); }
  try{ localStorage.setItem('qs_hide_figures', on?'1':'0'); }catch(e){}
  if(on){
    if(!_qsMaskObs) _qsMaskObs = new MutationObserver(qsQueueMask);
    qsQueueMask();
  } else if(_qsMaskObs){ _qsMaskObs.disconnect(); }
}
function toggleHideFigures(){ setHideFigures(!document.body.classList.contains('hide-figures')); }
// Tap a hidden amount to peek at it for a few seconds
document.addEventListener('click', e=>{
  if(!document.body.classList.contains('hide-figures')) return;
  const m=e.target.closest('.qs-money'); if(!m) return;
  m.classList.add('qs-reveal'); clearTimeout(m._t); m._t=setTimeout(()=>m.classList.remove('qs-reveal'),3000);
});
try{ if(localStorage.getItem('qs_hide_figures')==='1') setHideFigures(true); }catch(e){}

// Legacy stub kept so renderAll doesn't crash
function calcRental(){ calcBuy(); }
function askAIAboutProperty(){ askRentVsBuy(); }


// ══════════════════════════════════════════
// PAYCHECK RECOMMENDER
// ══════════════════════════════════════════
function calcPaycheck(){
  const amount = parseFloat(document.getElementById('paycheck-amount')?.value)||0;
  const el = document.getElementById('paycheck-result');
  if(!el) return;
  if(!amount){ el.innerHTML=''; return; }

  // Pull live data from state
  const highInterestDebts = [...state.debts]
    .filter(d=>d.rate>=10)
    .sort((a,b)=>b.rate-a.rate);
  const anyDebt = [...state.debts].sort((a,b)=>b.rate-a.rate);
  const tfsaAcc   = (state.accounts||[]).find(a=>a.type==='TFSA');
  const rrspAcc   = (state.accounts||[]).find(a=>a.type==='RRSP');
  const fhsaAcc   = (state.accounts||[]).find(a=>a.type==='FHSA');

  // 2026 Canadian contribution limits
  const TFSA_LIMIT = 7000;
  const FHSA_LIMIT = 8000;
  const tfsaBalance = tfsaAcc ? calcAccountBalance(tfsaAcc.id) : 0;
  const rrspBalance = rrspAcc ? calcAccountBalance(rrspAcc.id) : 0;
  const fhsaBalance = fhsaAcc ? calcAccountBalance(fhsaAcc.id) : 0;

  const steps = [];
  let remaining = amount;

  // Step 1: High-interest debt (≥10%)
  if(highInterestDebts.length && remaining > 0){
    const topDebt = highInterestDebts[0];
    const debtPayment = Math.min(remaining, topDebt.balance);
    const suggested = Math.min(remaining * 0.5, topDebt.balance); // suggest up to 50% toward debt
    steps.push({
      priority: 1,
      icon: '',
      label: `Pay down ${topDebt.name}`,
      amount: Math.round(suggested),
      reason: `${topDebt.rate}% interest, paying this off first saves you the most money. Every dollar here returns ${topDebt.rate}% guaranteed.`,
      color: 'var(--red)',
    });
    remaining -= Math.round(suggested);
  }

  // Step 2: FHSA (if exists and under limit) - best first-home vehicle
  if(fhsaAcc && remaining > 0){
    const roomLeft = Math.max(0, FHSA_LIMIT - fhsaBalance);
    if(roomLeft > 0){
      const fhsaAmt = Math.min(remaining, Math.round(roomLeft/12));
      steps.push({
        priority: 2,
        icon: '',
        label: `Contribute to ${fhsaAcc.name || 'FHSA'}`,
        amount: Math.round(fhsaAmt),
        reason: `Tax deductible like RRSP + grows tax-free like TFSA. Best registered account if buying a home.`,
        color: 'var(--purple)',
      });
      remaining -= Math.round(fhsaAmt);
    }
  }

  // Step 3: TFSA room
  if(remaining > 0){
    const roomLeft = Math.max(0, TFSA_LIMIT - tfsaBalance);
    if(roomLeft > 0){
      const tfsaAmt = Math.min(remaining, Math.round(roomLeft/12));
      steps.push({
        priority: fhsaAcc ? 3 : 2,
        icon: '',
        label: `Contribute to ${tfsaAcc?.name || 'TFSA'}`,
        amount: Math.round(tfsaAmt),
        reason: `Tax-free growth. ${tfsaBalance>0?`Your TFSA balance is ${fmt(tfsaBalance)}.`:''} 2026 room: $${TFSA_LIMIT.toLocaleString()}/year.`,
        color: 'var(--accent)',
      });
      remaining -= Math.round(tfsaAmt);
    } else {
      steps.push({
        priority: fhsaAcc ? 3 : 2,
        icon: '',
        label: 'TFSA',
        amount: 0,
        reason: `Your TFSA appears fully funded at ${fmt(tfsaBalance)}, great work! Max is $${TFSA_LIMIT.toLocaleString()}/year.`,
        color: 'var(--accent)',
        note: true,
      });
    }
  }

  // Step 4: RRSP (if high income or remaining funds)
  if(remaining > 0){
    steps.push({
      priority: steps.length + 1,
      icon: '',
      label: `Contribute to ${rrspAcc?.name || 'RRSP'}`,
      amount: Math.round(remaining),
      reason: `Reduces your taxable income now. Best when you're in a higher tax bracket. ${rrspBalance>0?`Current balance: ${fmt(rrspBalance)}.`:''}`,
      color: 'var(--blue)',
    });
    remaining = 0;
  }

  // Check for any lower-rate debts as honourable mention
  const lowerDebt = anyDebt.find(d=>d.rate<10);

  const totalAllocated = steps.filter(s=>!s.note).reduce((s,x)=>s+x.amount,0);

  el.innerHTML = `
    <div style="margin-bottom:0.8rem;font-size:0.85rem;color:var(--muted)">
      Here's how to split <strong style="color:var(--text)">${fmt(amount)}</strong> based on your current finances:
    </div>
    <div style="display:flex;flex-direction:column;gap:0.6rem;margin-bottom:0.9rem">
      ${steps.map((s,i)=>`
        <div style="display:flex;gap:0.9rem;align-items:flex-start;background:var(--card2);border-radius:10px;padding:0.8rem 1rem;border-left:3px solid ${s.color}">
          <div style="font-size:1.2rem;flex-shrink:0;margin-top:0.05rem">${s.icon}</div>
          <div style="flex:1">
            <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:0.2rem">
              <span style="font-weight:600;font-size:0.85rem;color:var(--text)">${s.label}</span>
              ${s.note?'':` <span style="font-family:var(--font-display);font-size:1rem;font-weight:700;color:${s.color}">${fmt(s.amount)}</span>`}
            </div>
            <div style="font-size:0.75rem;color:var(--muted);line-height:1.5">${s.reason}</div>
          </div>
        </div>`).join('')}
    </div>
    ${!highInterestDebts.length && lowerDebt ? `
      <div style="font-size:0.75rem;color:var(--muted);padding:0.6rem 0.8rem;background:var(--card);border-radius:8px;margin-bottom:0.6rem">
         You also have <strong>${lowerDebt.name}</strong> at ${lowerDebt.rate}%, lower priority but worth chipping at once registered accounts are funded.
      </div>` : ''}
    ${!state.debts.length && !tfsaAcc && !rrspAcc ? `
      <div style="font-size:0.75rem;color:var(--muted);padding:0.6rem 0.8rem;background:var(--card);border-radius:8px;margin-bottom:0.8rem">
         Add your debts and investment accounts above to get a personalised breakdown.
      </div>` : ''}
    <button onclick="askPaycheckAI(${amount})"
      style="width:100%;background:transparent;border:1px solid rgba(74,222,128,0.3);border-radius:9px;
        color:var(--accent);font-family:var(--font-body);font-size:0.82rem;font-weight:600;
        padding:0.6rem 1rem;cursor:pointer;transition:all 0.15s;text-align:left;margin-top:0.2rem"
      onmouseover="this.style.background='rgba(74,222,128,0.07)'" onmouseout="this.style.background='transparent'">
       Ask AI for specific investment picks
    </button>`;
}

function askPaycheckAI(amount){
  const accounts = (state.accounts||[]).map(a=>{
    const holdings = state.portfolio.filter(h=>h.accountId===a.id);
    const holdingStr = holdings.map(h=>`${h.ticker} (${h.targetPct||0}% target)`).join(', ') || 'no holdings yet';
    return `${a.name} [${a.type}] market value ${fmt(calcAccountBalance(a.id))}: ${holdingStr}`;
  }).join('; ') || 'no accounts set up yet';
  const q = `Based on my paycheck of ${fmt(amount)} and my current investment accounts, ${accounts}, what specific stocks or ETFs should I buy, in which account, and in what amounts? Give me concrete picks based on my existing allocation targets.`;
  const panel = document.getElementById('ai-panel');
  if(!panel.classList.contains('open')) toggleAI();
  setTimeout(()=>{ document.getElementById('ai-input').value=q; document.getElementById('ai-input').focus(); }, 400);
}

// ══════════════════════════════════════════
// PAYWALL & TRIAL
// ══════════════════════════════════════════
const TRIAL_DAYS  = 14;
const PREMIUM_PAGES = new Set(['investments','rental']); // + AI coach

// Premium comes from the subscriptions table, which only the Stripe webhook can write.
// The trial is measured from when the account was created. Neither can be edited in the browser.
let serverSubscription = null;

async function loadSubscription(){
  serverSubscription = null;
  if(!currentUser || currentUser.isDemo) return null;
  const { data, error } = await sb
    .from('subscriptions')
    .select('status, current_period_end, stripe_customer_id')
    .eq('user_id', currentUser.id)
    .maybeSingle();
  if(error){ console.error('loadSubscription', error); return null; }
  serverSubscription = data || null;
  return serverSubscription;
}

function trialMsLeft(){
  if(!currentUser?.createdAt) return 0;
  return new Date(currentUser.createdAt).getTime() + TRIAL_DAYS*864e5 - Date.now();
}
function getTrialDaysLeft(){
  if(!currentUser?.createdAt) return 0;
  const start    = new Date(currentUser.createdAt);
  const elapsed  = (Date.now() - start.getTime()) / (1000*60*60*24);
  return Math.max(0, Math.ceil(TRIAL_DAYS - elapsed));
}

function isPremium(){
  if(!currentUser || currentUser.isDemo) return true; // demo has full access
  const sub = serverSubscription;
  if(!sub || !['active','trialing'].includes(sub.status)) return false;
  return !sub.current_period_end || new Date(sub.current_period_end).getTime() > Date.now();
}

function isTrialActive(){
  if(isPremium()) return true;
  return getTrialDaysLeft() > 0;
}

function canAccessPremium(){
  return isPremium() || isTrialActive();
}

function updateTrialBanner(){
  const banner = document.getElementById('trial-banner');
  if(!banner) return;
  if(!currentUser || currentUser.isDemo || isPremium()){
    banner.style.display='none';
    return;
  }
  const days = getTrialDaysLeft();
  const textEl = document.getElementById('trial-banner-text');
  if(days <= 0){
    banner.style.display='flex';
    textEl.innerHTML = `<span class="trial-urgent">Your free trial has ended.</span> Subscribe to keep access to Investments, Housing, and the AI coach.`;
  } else if(days <= 3){
    banner.style.display='flex';
    textEl.innerHTML = `<span class="trial-urgent">${days} day${days!==1?'s':''} left in your trial.</span> Subscribe to keep access.`;
  } else {
    // First 11 days: no payment banner. Day one is about their own numbers, not pricing.
    banner.style.display='none';
  }
}

function showPaywall(src){
  src = typeof src==='string' ? src : '';
  const sub = document.getElementById('paywall-sub'), box=document.querySelector('#paywall-overlay .paywall-box'),
        buy=document.getElementById('paywall-subscribe-btn'), close=document.getElementById('paywall-close');
  const days = getTrialDaysLeft(), inTrial = days > 0;
  let endTxt=''; try{ const end=new Date(new Date(currentUser.createdAt).getTime()+TRIAL_DAYS*864e5); endTxt=end.toLocaleDateString('en-CA',{month:'long',day:'numeric'}); }catch(e){}
  const deferred = inTrial && trialMsLeft() > 49*3600e3;
  // Sign-up trial over, but the Debt Pro trial (14 days from the first debt plan) is still running
  let dEnd=''; const dLeft = (typeof debtTrialMsLeft==='function') ? debtTrialMsLeft() : 0, debtOnly = !inTrial && dLeft > 0;
  if(debtOnly){ try{ dEnd=new Date(Date.now()+dLeft).toLocaleDateString('en-CA',{month:'long',day:'numeric'}); }catch(e){} }
  if(sub) sub.innerHTML = deferred
    ? `<b style="color:var(--text)">Nothing to pay now.</b> Your free trial runs until <b style="color:var(--text)">${endTxt||days+' more days'}</b>. All of this is yours until then:`
    : inTrial ? `Your free trial ends on <b style="color:var(--text)">${endTxt||'in '+days+' days'}</b>. Subscribe to keep access to:`
    : debtOnly ? `Your Debt Pro tools and the coach are free until <b style="color:var(--text)">${dEnd||'your trial ends'}</b>. Investments and Housing need Premium. Subscribing gets you:`
    : 'Your 14-day free trial has ended. Subscribe to keep access to:';
  if(box) box.classList.toggle('in-trial', inTrial || debtOnly);
  if(close) close.textContent = (inTrial || debtOnly) ? 'Keep using my free trial' : 'Maybe later';
  // Lead with what this person came for: debt tools first for anyone with a debt
  try{ const ul=document.getElementById('paywall-feats'), li=document.getElementById('pw-li-debt'); if(ul&&li){ const hasDebt=(state.debts||[]).some(d=>d.balance>0); if(src==='debt' || hasDebt) ul.insertBefore(li, ul.firstChild); else ul.appendChild(li); } }catch(e){}
  // Stripe can only delay the first charge if the trial has more than 2 days left (create-checkout uses the same rule)
  window._pwCtx={deferred,endTxt};
  pwRender();
  try{ QA.log('paywall_view',{trial:inTrial,days,src:src||'other',dtrial:debtOnly}); }catch(e){}
  document.getElementById('paywall-overlay').classList.add('open');
}
// Monthly or yearly. The button and the fine print always state exactly what is charged and when.
let _pwPlan='month';
function pwPlan(p){ _pwPlan=p==='year'?'year':'month'; try{ QA.log('paywall_plan',{p:_pwPlan}); }catch(e){} pwRender(); }
function pwRender(){
  const C=window._pwCtx||{}, deferred=!!C.deferred, endTxt=C.endTxt||'', yr=_pwPlan==='year', amt=yr?'CA$99':'CA$12', per=yr?'year':'month';
  document.querySelectorAll('#pw-plan button').forEach(b=>b.setAttribute('aria-checked', String(b.dataset.plan===_pwPlan)));
  const buy=document.getElementById('paywall-subscribe-btn');
  if(buy){ buy.disabled=false; buy.innerHTML = (deferred ? 'Subscribe now, first charge '+endTxt : 'Subscribe, '+amt+'/'+per)
    + '<span style="display:block;font-size:0.72rem;font-weight:500;opacity:0.85;margin-top:0.15rem">'+(deferred?'Nothing charged today · Cancel anytime':(yr?'Billed yearly':'Billed monthly')+' · Cancel anytime')+'</span>'; }
  const ch=document.getElementById('paywall-charge');
  if(ch) ch.textContent = deferred
    ? `Nothing is charged today. Your first ${amt} payment is on ${endTxt}, then ${amt} every ${per} until you cancel. Cancel before ${endTxt} in Settings and you pay nothing.`
    : `Charged ${amt} today, then ${amt} every ${per} until you cancel. Cancel anytime in Settings.`+(yr?'':' Have a code? Enter it at checkout.');
}
function closePaywall(){
  document.getElementById('paywall-overlay').classList.remove('open');
}

function gateCheck(page){
  if(!PREMIUM_PAGES.has(page)) return true; // free page
  if(canAccessPremium()) return true;        // has access
  showPaywall();
  return false;
}

async function startCheckout(){
  const btn = document.getElementById('paywall-subscribe-btn');
  btn.disabled=true; btn.textContent='Opening secure checkout…';
  // Our own checkout session: during the trial, Stripe waits until the trial ends to charge.
  try{
    const { data, error } = await sb.functions.invoke('create-checkout', { body: { plan:_pwPlan } });
    if(!error && data?.url){ window.location.href = data.url; return; }
    let d=data; if(error?.context && typeof error.context.json==='function'){ try{ d=await error.context.json(); }catch(e){} }
    if(d?.error==='already_subscribed'){ btn.disabled=false; closePaywall(); await loadSubscription(); updateTrialBanner(); showToast('<strong>You are already subscribed.</strong>'); return; }
  }catch(e){}
  // Fallback: the Stripe payment link charges right away, so only use it once the trial is over
  if(trialMsLeft() > 0 || _pwPlan==='year'){ btn.disabled=false; btn.textContent='Try again'; showToast('<strong>Checkout did not open.</strong><br>Please try again in a minute. Nothing was charged.'); return; }
  const base   = 'https://buy.stripe.com/8x2dRb1jM5Bf5FPaih7ok00';
  const params = new URLSearchParams();
  if(currentUser?.email) params.set('prefilled_email', currentUser.email);
  // Lets the webhook link the payment to this exact account
  if(currentUser?.id) params.set('client_reference_id', currentUser.id);
  window.location.href = base + (params.toString() ? '?'+params.toString() : '');
}

function checkPaymentReturn(){
  const params = new URLSearchParams(window.location.search);
  if(params.get('payment')==='success'){
    // Don't trust the URL. Wait for Stripe's webhook to confirm the payment on the server.
    history.replaceState(null,'',window.location.pathname);
    closePaywall();
    showToast('<strong>You are subscribed.</strong><br>Confirming with Stripe, this takes a few seconds.');
    waitForPremium();
  } else if(params.get('payment')==='cancel'){
    history.replaceState(null,'',window.location.pathname);
  }
}

async function waitForPremium(){
  for(let i=0;i<12;i++){
    await loadSubscription();
    if(isPremium()){
      updateTrialBanner();
      showToast('<strong>Welcome to Qualisight Premium!</strong><br>All features are now unlocked.');
      try{ dpRetry(); }catch(e){}
      return;
    }
    await new Promise(r=>setTimeout(r,2500));
  }
  showToast('<strong>Still confirming your payment.</strong><br>Refresh in a minute. If nothing changes, email hello@qualisight.ca.');
}

// ══════════════════════════════════════════
// HOUSING GAME: the road home
// A winding road up to your future house. Your car drives along it as your down
// payment grows, passing real Canadian milestones (FHSA, minimum down, closing costs,
// the lender's debt test, 10%, 20% with no mortgage insurance) until you're ready for the keys.
// ══════════════════════════════════════════
const _hq = { built:false, visible:true, raf:null, last:0, W:0, H:340, parts:[], floats:[], banner:null, confetti:0, carP:null };
const hqReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const HQ_FONT = 'Geist,Inter,system-ui,sans-serif';
function hqRR(ctx,x,y,w,h,r){ ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(x,y,w,h,r); else ctx.rect(x,y,w,h); }
function hqIsDemo(){ return !!(typeof currentUser!=='undefined' && currentUser && currentUser.isDemo); }
// Ontario land transfer tax, less the first-time buyer refund (up to $4,000), plus about $2,500 for legal fees, title insurance and an inspection
function hqClosing(price){
  const b=[[55000,0.005],[250000,0.01],[400000,0.015],[2000000,0.02],[Infinity,0.025]];
  let ltt=0, prev=0; for(const [cap,r] of b){ if(price>prev){ ltt+=(Math.min(price,cap)-prev)*r; } prev=cap; }
  return Math.max(0,ltt-4000)+2500;
}
function hqFhsaBalance(){
  const ids=new Set((state.accounts||[]).filter(a=>a.type==='FHSA').map(a=>a.id));
  return (state.portfolio||[]).filter(h=>ids.has(h.accountId)).reduce((s,h)=>s+(h.price||0)*(h.shares||0),0);
}
function hqFund(){
  if(!state.homeFund){
    const p = state.rental && state.rental.homePrice ? state.rental.homePrice : 0;
    state.homeFund = hqIsDemo() ? {price:650000, saved:14000, monthly:900, reached:[]} : {price:p, saved:0, monthly:0, reached:null};
  }
  return state.homeFund;
}
function hqData(){
  const hf=hqFund(), price=hf.price||0, fhsa=hqFhsaBalance(), hasFhsa=(state.accounts||[]).some(a=>a.type==='FHSA');
  const saved=(hf.saved||0)+fhsa;
  const closing=price?hqClosing(price):0, minD=price?minDownPayment(price):0;
  const total=price?price*0.2+closing:1;
  // lender's debt test (TDS) at the stress-test rate, with the down payment you have (at least the minimum)
  let tds=null; const gross=state.grossIncome||0;
  if(price && gross>0){
    const down=Math.max(minD,Math.min(saved,price*0.2)), principal=price-down;
    const prem=cmhcPremium(price,down)*principal;
    const mort=monthlyMortgage(principal+prem, qualifyingRate(5.0), 25);
    const tax=price*0.01/12, heat=100, debts=(state.debts||[]).reduce((s,d)=>s+((d.balance||0)>0?(d.min||0):0),0);
    tds=(mort+tax+heat+debts)/(gross/12)*100;
  }
  const lenderOk = tds!=null && tds<=TDS_MAX;
  const stops=[
    {id:'target', name:'Pick your target', short:'Target', desc:'Set the price of the home you want', done:price>0, kind:'flag'},
    {id:'fhsa', name:'Open an FHSA', short:'FHSA', desc:'Tax-free first home savings account, up to $8,000 a year', done:hasFhsa&&fhsa>0, kind:'flag', hint: hasFhsa?'Add FHSA holdings on the Investments page':'Add an FHSA on the Investments page'},
    {id:'min', name:'Minimum down payment', short:'Min down', desc:`5% of the first $500k, 10% of the rest`, amt:minD, kind:'money'},
    {id:'closing', name:'Closing costs covered', short:'Closing', desc:'Land transfer tax (after the first-time rebate), legal fees and inspection', amt:minD+closing, kind:'money'},
    {id:'lender', name:'Pass the lender\'s debt test', short:'Lender', desc:`Total debt payments under ${TDS_MAX}% of income at the stress-test rate`, done:lenderOk, kind:'flag', hint: gross>0 ? (tds!=null?`Right now: ${Math.round(tds)}%`:'') : 'Add your income before tax in the Buy calculator below'},
    {id:'ten', name:'10% down', short:'10%', desc:'Lower mortgage insurance premium', amt:price*0.1+closing, kind:'money'},
    {id:'twenty', name:'20% down', short:'20%', desc:'No mortgage insurance at all', amt:price*0.2+closing, kind:'money'},
    {id:'keys', name:'Ready for the keys', short:'Keys', desc:'20% down, closing costs saved, and you pass the debt test', kind:'flag'},
  ];
  stops.forEach(s=>{ if(s.kind==='money') s.done = price>0 && saved>=s.amt-0.5; });
  stops[7].done = stops[6].done && lenderOk;
  // where each stop sits on the road
  const pos={target:0.04, fhsa:0.1};
  if(price){ pos.min=Math.max(0.16,minD/total); pos.closing=Math.max(pos.min+0.07,(minD+closing)/total); pos.ten=Math.max(pos.closing+0.14,(price*0.1+closing)/total); pos.lender=(pos.closing+pos.ten)/2; pos.twenty=0.9; pos.keys=0.985; }
  else { pos.min=0.25; pos.closing=0.35; pos.lender=0.47; pos.ten=0.6; pos.twenty=0.9; pos.keys=0.985; }
  stops.forEach(s=>s.pos=pos[s.id]);
  const prog = price? Math.max(0,Math.min(1,saved/total)) : 0;
  // car position: follow the money, mapped piecewise so it lines up with the money stops
  const money=stops.filter(s=>s.kind==='money');
  let carP=0.02;
  if(price){ let prevAmt=0, prevPos=0.02; for(const s of money){ if(saved>=s.amt){ prevAmt=s.amt; prevPos=s.pos; continue; } carP=prevPos+(s.pos-prevPos)*Math.max(0,(saved-prevAmt)/Math.max(1,s.amt-prevAmt)); break; } if(saved>=money[money.length-1].amt) carP=stops[7].done?0.985:0.9; }
  const next=stops.find(s=>!s.done);
  return {hf,price,fhsa,hasFhsa,saved,closing,minD,total,tds,lenderOk,stops,prog,carP,next,gross};
}

function hqMonthsTo(amt,D){ const m=D.hf.monthly||0; const need=amt-D.saved; if(need<=0) return 0; if(m<=0) return null; return Math.ceil(need/m); }
function hqDateIn(m){ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+m); return d.toLocaleDateString('en-CA',{month:'short',year:'numeric'}); }

function renderHomeQuest(){
  const mount=document.getElementById('hq-mount'); if(!mount) return;
  const D=hqData(); _hq.D=D;
  hqCelebrate(D);
  if(!_hq.built || !mount.querySelector('.hq')){
    mount.innerHTML=`
    <div class="hq">
      <div class="hq-head">
        <div>
          <div class="hq-big" id="hq-big">0%</div>
          <div class="hq-big-sub" id="hq-big-sub">of the way to your keys</div>
        </div>
        <div class="hq-next-pill" id="hq-next-pill"></div>
      </div>
      <div class="hq-stage" id="hq-stage" role="img" aria-label="Your road home"><canvas></canvas></div>
      <div class="hq-body">
        <div class="hq-inputs">
          <label class="hq-f"><span>Target home price</span><div class="hq-in"><i>$</i><input id="hq-price" type="number" inputmode="numeric" placeholder="650000"></div></label>
          <label class="hq-f"><span>Saved for it (outside FHSA)</span><div class="hq-in"><i>$</i><input id="hq-saved" type="number" inputmode="numeric" placeholder="0"></div></label>
          <label class="hq-f"><span>Saving per month</span><div class="hq-in"><i>$</i><input id="hq-monthly" type="number" inputmode="numeric" placeholder="0"></div></label>
          <div class="hq-f"><span>In your FHSA</span><div class="hq-fhsa" id="hq-fhsa"></div></div>
        </div>
        <div class="hq-dep">
          <span>Add to your home fund</span>
          <button type="button" onclick="hqDeposit(100)">+$100</button>
          <button type="button" onclick="hqDeposit(500)">+$500</button>
          <button type="button" onclick="hqDeposit(1000)">+$1,000</button>
        </div>
        <div class="hq-msg" id="hq-msg"></div>
        <div class="hq-stops" id="hq-stops"></div>
      </div>
    </div>`;
    _hq.built=true;
    _hq.cv=mount.querySelector('canvas'); _hq.ctx=_hq.cv.getContext('2d');
    const bind=(id,key)=>{ const el=document.getElementById(id); el.addEventListener('change',()=>{ const v=Math.max(0,parseFloat(el.value)||0); hqFund()[key]=v; if(!hqIsDemo()) save(); renderHomeQuest(); if(typeof renderJourney==='function') try{ renderJourney(); }catch(e){} }); el.addEventListener('input',()=>{ const v=Math.max(0,parseFloat(el.value)||0); hqFund()[key]=v; _hq.D=hqData(); hqText(_hq.D); }); };
    bind('hq-price','price'); bind('hq-saved','saved'); bind('hq-monthly','monthly');
    const st=document.getElementById('hq-stage');
    if('ResizeObserver' in window){ _hq.ro&&_hq.ro.disconnect(); _hq.ro=new ResizeObserver(()=>{ hqSize(); hqDraw(0); }); _hq.ro.observe(st); }
    if('IntersectionObserver' in window){ _hq.io&&_hq.io.disconnect(); _hq.io=new IntersectionObserver(en=>{ _hq.visible=en[0].isIntersecting; if(_hq.visible) hqStart(); }); _hq.io.observe(st); }
    hqSize(); _hq.carP=D.carP;
  }
  const setv=(id,v)=>{ const el=document.getElementById(id); if(el && document.activeElement!==el) el.value = v ? Math.round(v) : ''; };
  setv('hq-price',D.hf.price); setv('hq-saved',D.hf.saved); setv('hq-monthly',D.hf.monthly);
  hqText(D);
  hqStart();
}
function hqDeposit(n){
  const hf=hqFund(); hf.saved=(hf.saved||0)+n;
  _hq.floats.push({txt:`+${fmtW(n)}`,life:2,max:2});
  if(!hqIsDemo()) save();
  renderHomeQuest();
}
function hqCelebrate(D){
  const hf=D.hf, demo=hqIsDemo(), done=D.stops.filter(s=>s.done).map(s=>s.id);
  if(demo){ hf.reached=done; return; }
  if(!Array.isArray(hf.reached)){ hf.reached=done; return; } // first time: no fireworks for what's already true
  const fresh=D.stops.filter(s=>s.done && !hf.reached.includes(s.id));
  hf.reached=done;
  if(D.stops[7].done && !state.homeGoalReached){ state.homeGoalReached=true; try{ checkJourneyMilestone&&checkJourneyMilestone(); }catch(e){} }
  if(fresh.length){
    const s=fresh[fresh.length-1];
    _hq.banner={txt: s.id==='keys' ? 'Ready for the keys!' : `Stop reached: ${s.name}`, life:3}; _hq.confetti = s.id==='keys'?4:2;
    const nx=D.stops.find(x=>!x.done);
    if(typeof showToast==='function') setTimeout(()=>showToast(`<strong>${s.id==='keys'?'You\'re ready for the keys!':`Stop reached: ${s.name}`}</strong>${nx?`<br>Next stop: ${nx.name}. ${nx.desc}.`:''}`),600);
    clearTimeout(_hq.saveT); _hq.saveT=setTimeout(()=>{ try{ save(); }catch(e){} },60);
  }
}
function hqText(D){
  { const m=document.getElementById('hq-mount'); if(m) m.classList.toggle('hq-fresh', !D.price); }
  const set=(id,h)=>{ const e=document.getElementById(id); if(e) e.innerHTML=h; };
  const pct=Math.round(D.prog*100), keys=D.stops[7].done;
  set('hq-big', !D.price ? 'Pick a price' : keys ? 'Keys ready' : `${pct}%`);
  set('hq-big-sub', !D.price ? 'Type the home price you want below. Your road and every stop on it appear.' : keys ? `You can buy your ${fmtW(D.price)} home` : `of the way to your keys on a ${fmtW(D.price)} home`);
  set('hq-fhsa', D.hasFhsa ? `<b>${fmtW(D.fhsa)}</b><small>from your Investments page</small>` : `<b>$0</b><small>Add an FHSA on Investments</small>`);
  const n=D.next;
  set('hq-next-pill', !D.price ? '' : keys ? '<span class="hq-np done">At the front door</span>' : `<span class="hq-np"><small>Next stop</small>${n.short}</span>`);
  let msg='';
  if(!D.price) msg='Enter the price of the home you want. Your road and every stop on it are worked out from there.';
  else if(keys) msg=`You have 20% down plus closing costs, and you pass the debt test. Time to talk to a mortgage broker.`;
  else if(n.kind==='money'){ const m=hqMonthsTo(n.amt,D); msg=`<b>${fmtW(n.amt-D.saved)}</b> to the next stop, ${n.name.toLowerCase()}.${m!=null?` At ${fmtW(D.hf.monthly)} a month you'll get there by <b>${hqDateIn(m)}</b>.`:' Add how much you save each month to see when you\'ll get there.'}`;
    const k=hqMonthsTo(D.stops[6].amt,D); if(k) msg+=` 20% down by ${hqDateIn(k)}.`; }
  else msg=`<b>Next stop: ${n.name}.</b> ${n.desc}.${n.hint?` ${n.hint}.`:''}`;
  set('hq-msg', msg);
  set('hq-stops', D.stops.map((s,i)=>`<div class="hq-stop ${s.done?'done':''} ${n&&s.id===n.id?'next':''}">
      <div class="hq-stop-n">${s.done?'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>':i+1}</div>
      <div class="hq-stop-main"><b>${s.name}</b><span>${s.kind==='money'&&D.price?`${fmtW(s.amt)}`:(s.hint&&!s.done?s.hint:s.desc)}</span></div></div>`).join(''));
  const st=document.getElementById('hq-stage'); if(st) st.setAttribute('aria-label', D.price?`Your road home: ${D.stops.filter(s=>s.done).length} of 8 stops reached, ${pct}% of the way to your keys.`:'Your road home. Set a target price to begin.');
}

function hqSize(){ if(!_hq.cv) return; const st=_hq.cv.parentElement, dpr=Math.min(2,window.devicePixelRatio||1); _hq.W=st.clientWidth; _hq.H=st.clientHeight; _hq.cv.width=Math.round(_hq.W*dpr); _hq.cv.height=Math.round(_hq.H*dpr); _hq.ctx.setTransform(dpr,0,0,dpr,0,0); _hq.lut=null; }
function hqStart(){
  if(hqReduce){ hqDraw(0); return; }
  if(_hq.raf) return; _hq.last=performance.now();
  const loop=now=>{ const page=document.getElementById('page-rental');
    if(!_hq.visible||!_hq.cv||!_hq.cv.isConnected||(page&&!page.classList.contains('active'))){ _hq.raf=null; return; }
    const dt=Math.min(0.05,(now-_hq.last)/1000); _hq.last=now; hqDraw(dt); _hq.raf=requestAnimationFrame(loop); };
  _hq.raf=requestAnimationFrame(loop);
}

// the road: a smooth curve from the bottom-left up to the house, sampled by arc length
function hqRoad(W,H,k){
  if(_hq.lut && _hq.lut.W===W && _hq.lut.H===H) return _hq.lut;
  const small=W<560;
  const P = small
    ? [[0.08,0.92],[0.3,0.95],[0.6,0.9],[0.86,0.8],[0.84,0.64],[0.5,0.62],[0.18,0.52],[0.26,0.38],[0.5,0.31]]
    : [[0.02,0.92],[0.18,0.94],[0.32,0.76],[0.24,0.62],[0.4,0.56],[0.58,0.66],[0.68,0.5],[0.62,0.38],[0.76,0.32]];
  const pts=P.map(([x,y])=>[x*W,y*H]);
  // Catmull-Rom through the points
  const samp=[];
  for(let i=0;i<pts.length-1;i++){
    const p0=pts[Math.max(0,i-1)], p1=pts[i], p2=pts[i+1], p3=pts[Math.min(pts.length-1,i+2)];
    for(let s=0;s<20;s++){ const t=s/20, t2=t*t, t3=t2*t;
      samp.push([0.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
                 0.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)]); } }
  samp.push(pts[pts.length-1]);
  const len=[0]; for(let i=1;i<samp.length;i++) len.push(len[i-1]+Math.hypot(samp[i][0]-samp[i-1][0],samp[i][1]-samp[i-1][1]));
  const L=len[len.length-1];
  const at=p=>{ const d=Math.max(0,Math.min(1,p))*L; let i=1; while(i<len.length-1 && len[i]<d) i++; const f=(d-len[i-1])/Math.max(1e-6,len[i]-len[i-1]); const a=samp[i-1], b=samp[i]; return {x:a[0]+(b[0]-a[0])*f, y:a[1]+(b[1]-a[1])*f, ang:Math.atan2(b[1]-a[1],b[0]-a[0])}; };
  _hq.lut={W,H,samp,at,end:pts[pts.length-1]};
  return _hq.lut;
}

function hqDraw(dt){
  const ctx=_hq.ctx, D=_hq.D; if(!ctx||!D||!_hq.W) return;
  const W=_hq.W, H=_hq.H, still=hqReduce||!!_hq.still, small=W<560;
  const k=Math.max(0.8,Math.min(1.3,H/340)), t=still?3:performance.now()/1000;
  const keys=D.stops[7].done;
  ctx.clearRect(0,0,W,H);
  // ── sky + sun + clouds ──
  const sky=ctx.createLinearGradient(0,0,0,H*0.5); sky.addColorStop(0,'#5aa9e6'); sky.addColorStop(1,'#cfe9f7');
  ctx.fillStyle=sky; ctx.fillRect(0,0,W,H);
  const sx=W*0.12, sy=H*0.13; const sg=ctx.createRadialGradient(sx,sy,4,sx,sy,90*k); sg.addColorStop(0,'rgba(255,240,180,0.9)'); sg.addColorStop(1,'rgba(255,240,180,0)'); ctx.fillStyle=sg; ctx.fillRect(0,0,W,H*0.5);
  ctx.fillStyle='#fff3b0'; ctx.beginPath(); ctx.arc(sx,sy,18*k,0,Math.PI*2); ctx.fill();
  for(let i=0;i<4;i++){ const span=W+200*k, x=((pitRand(i+40)*span+(still?0:t)*(5+i*2)*k)%span)-100*k, y=H*(0.06+0.08*i)+pitRand(i)*8; const s=k*(0.7+0.4*pitRand(i+2));
    ctx.fillStyle='rgba(255,255,255,0.92)'; ctx.beginPath(); [[0,0,12],[14,-6,15],[30,0,11],[15,4,11]].forEach(([dx,dy,r])=>{ ctx.moveTo(x+dx*s+r*s,y+dy*s); ctx.arc(x+dx*s,y+dy*s,r*s,0,Math.PI*2); }); ctx.fill(); }
  if(!still){ ctx.strokeStyle='rgba(40,50,70,0.6)'; ctx.lineWidth=1.4*k; ctx.lineCap='round'; for(let i=0;i<3;i++){ const bx=((t*20*k+i*50*k)%(W+80))-40, by=H*0.16+i*8*k+Math.sin(t*1.8+i)*3*k, f=Math.sin(t*8+i)*3*k; ctx.beginPath(); ctx.moveTo(bx-6*k,by-f); ctx.quadraticCurveTo(bx-2*k,by-3*k,bx,by); ctx.quadraticCurveTo(bx+2*k,by-3*k,bx+6*k,by-f); ctx.stroke(); } }
  // ── hills ──
  const hill=(base,amp,f,ph,c1,c2)=>{ const g=ctx.createLinearGradient(0,H*base-amp,0,H); g.addColorStop(0,c1); g.addColorStop(1,c2); ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(0,H); for(let x=0;x<=W+8;x+=8) ctx.lineTo(x,H*base-amp*(0.5+0.5*Math.sin(x*f/k+ph))); ctx.lineTo(W,H); ctx.closePath(); ctx.fill(); };
  hill(0.42,26*k,0.008,1,'#8fcf9a','#6fb57e');
  hill(0.5,30*k,0.011,3,'#6cbf6f','#4f9d58');
  hill(0.62,22*k,0.006,5,'#5cb35f','#3f8a47');
  // ── road ──
  const R=hqRoad(W,H,k);
  // trees and little houses away from the road
  const near=(x,y,d)=>R.samp.some(([px,py])=>Math.hypot(px-x,py-y)<d);
  for(let i=0;i<(small?14:22);i++){ const x=pitRand(i*3+500)*W, y=H*(0.45+0.52*pitRand(i*3+501)); if(near(x,y,26*k) || Math.hypot(x-R.end[0],y-R.end[1])<90*k) continue;
    const s=k*(0.6+0.5*pitRand(i)); if(pitRand(i+77)<0.75){ ctx.fillStyle='#6b4a2e'; ctx.fillRect(x-1.5*s,y-10*s,3*s,10*s); ctx.fillStyle=pitRand(i+5)<0.5?'#2f8f4e':'#3aa35b'; ctx.beginPath(); ctx.arc(x,y-15*s,9*s,0,Math.PI*2); ctx.arc(x-5*s,y-11*s,6*s,0,Math.PI*2); ctx.arc(x+5*s,y-11*s,6*s,0,Math.PI*2); ctx.fill(); }
    else { ctx.fillStyle=['#fde68a','#bfdbfe','#fecaca'][i%3]; ctx.fillRect(x-8*s,y-11*s,16*s,11*s); ctx.fillStyle='#9a3412'; ctx.beginPath(); ctx.moveTo(x-10*s,y-11*s); ctx.lineTo(x,y-19*s); ctx.lineTo(x+10*s,y-11*s); ctx.fill(); ctx.fillStyle='#475569'; ctx.fillRect(x-2*s,y-6*s,4*s,6*s); } }
  ctx.lineCap='round'; ctx.lineJoin='round';
  const stroke=(w,c)=>{ ctx.strokeStyle=c; ctx.lineWidth=w; ctx.beginPath(); R.samp.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.stroke(); };
  stroke(24*k,'#d6c9a8'); stroke(19*k,'#5b6472');
  // driven part of the road glows green
  const carTarget=D.carP; if(_hq.carP==null) _hq.carP=carTarget; _hq.carP += (carTarget-_hq.carP)*(still?1:Math.min(1,dt*1.8));
  const moving=Math.abs(carTarget-_hq.carP)>0.002;
  ctx.setLineDash([7*k,9*k]); stroke(1.8*k,'rgba(255,255,255,0.85)'); ctx.setLineDash([]);
  { const n=Math.max(2,Math.round(_hq.carP*R.samp.length)); ctx.strokeStyle='rgba(74,222,128,0.55)'; ctx.lineWidth=5*k; ctx.beginPath(); for(let i=0;i<n && i<R.samp.length;i++){ const [x,y]=R.samp[i]; i?ctx.lineTo(x,y):ctx.moveTo(x,y); } ctx.stroke(); }

  // ── the house at the end ──
  const [ex,ey]=R.end; hqHouse(ctx,ex+40*k*(small?0.7:1),ey+4*k,k*(small?1.05:1.3),keys,D.prog,t,still);

  // ── stops ──
  D.stops.forEach((s,i)=>{
    const p=R.at(s.pos), isNext=D.next&&D.next.id===s.id;
    const ox=p.x+Math.sin(p.ang)*20*k, oy=p.y-Math.cos(p.ang)*20*k-2*k; // beside the road
    const sx2=ox, sy2=Math.min(oy,p.y-8*k);
    ctx.strokeStyle='#4b5563'; ctx.lineWidth=2*k; ctx.beginPath(); ctx.moveTo(sx2,sy2+2*k); ctx.lineTo(sx2,sy2+16*k); ctx.stroke();
    const r=(isNext?11.5:10)*k;
    if(isNext && !still){ ctx.fillStyle=`rgba(251,191,36,${0.25+0.2*Math.sin(t*4)})`; ctx.beginPath(); ctx.arc(sx2,sy2-6*k,r+6*k,0,Math.PI*2); ctx.fill(); }
    ctx.fillStyle=s.done?'#22c55e':isNext?'#fbbf24':'#ffffff'; ctx.beginPath(); ctx.arc(sx2,sy2-6*k,r,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle=s.done?'#15803d':isNext?'#b45309':'#9ca3af'; ctx.lineWidth=1.6*k; ctx.stroke();
    if(s.done){ ctx.strokeStyle='#fff'; ctx.lineWidth=2.4*k; ctx.beginPath(); ctx.moveTo(sx2-4*k,sy2-6*k); ctx.lineTo(sx2-1*k,sy2-3*k); ctx.lineTo(sx2+4.5*k,sy2-9.5*k); ctx.stroke(); }
    else { ctx.fillStyle=isNext?'#1a1206':'#374151'; ctx.font=`800 ${10.5*k}px ${HQ_FONT}`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(String(i+1),sx2,sy2-5.5*k); ctx.textBaseline='alphabetic'; }
    // label: always for the next stop, and for the rest when there's room
    if(isNext || !small){
      const txt=s.short; ctx.font=`700 ${(isNext?11:9.5)*k}px ${HQ_FONT}`; const tw=ctx.measureText(txt).width+12*k, th=(isNext?19:16)*k;
      const lx=Math.max(3,Math.min(W-tw-3,sx2-tw/2)), ly=sy2-6*k-r-th-3*k;
      ctx.fillStyle=isNext?'#fbbf24':s.done?'rgba(21,128,61,0.9)':'rgba(17,24,39,0.7)'; hqRR(ctx,lx,ly,tw,th,th/2); ctx.fill();
      ctx.fillStyle=isNext?'#1a1206':'#fff'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(txt,lx+tw/2,ly+th/2+0.5); ctx.textBaseline='alphabetic';
    }
  });

  // ── your car ──
  const cp=R.at(_hq.carP);
  hqCar(ctx,cp.x,cp.y,cp.ang,k*(small?1.05:1.25),t,moving,still,keys);
  if(moving && !still && Math.random()<0.5) _hq.parts.push({dust:1,x:cp.x-Math.cos(cp.ang)*16*k,y:cp.y-Math.sin(cp.ang)*16*k+3*k,vx:-Math.cos(cp.ang)*20*k,vy:-10*k,life:0.7,s:3*k});

  // ── particles, floats, banner ──
  if(_hq.confetti>0){ _hq.confetti-=dt; if(!still) for(let i=0;i<3;i++) _hq.parts.push({conf:1,x:Math.random()*W,y:-8,vx:(Math.random()-0.5)*80*k,vy:(40+Math.random()*80)*k,life:3.5,c:['#4ade80','#fbbf24','#60a5fa','#f472b6','#fff'][Math.floor(Math.random()*5)],s:(5+Math.random()*4)*k,spin:Math.random()*6}); }
  _hq.parts=_hq.parts.filter(p=>{ p.life-=dt; if(p.life<=0||p.y>H) return false;
    if(p.conf){ p.vy+=480*k*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.spin+t*6); ctx.fillStyle=p.c; ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); ctx.restore(); return true; }
    p.x+=p.vx*dt; p.y+=p.vy*dt; p.s+=dt*10*k; ctx.fillStyle=`rgba(200,190,170,${p.life*0.6})`; ctx.beginPath(); ctx.arc(p.x,p.y,p.s,0,Math.PI*2); ctx.fill(); return true; });
  _hq.floats=_hq.floats.filter(f=>{ f.life-=dt; if(f.life<=0) return false; const u=1-f.life/f.max; ctx.globalAlpha=Math.min(1,f.life/0.5); ctx.font=`800 ${18*k}px ${HQ_FONT}`; ctx.textAlign='center'; ctx.lineWidth=4*k; ctx.strokeStyle='rgba(6,20,11,0.55)'; ctx.strokeText(f.txt,cp.x,cp.y-34*k-u*30*k); ctx.fillStyle='#4ade80'; ctx.fillText(f.txt,cp.x,cp.y-34*k-u*30*k); ctx.globalAlpha=1; return true; });
  if(!D.price){ ctx.font=`800 ${15*k}px ${HQ_FONT}`; const txt='Set a target price to start your road'; const tw=ctx.measureText(txt).width+30*k; ctx.fillStyle='rgba(8,12,18,0.78)'; hqRR(ctx,W/2-tw/2,H*0.3,tw,34*k,17*k); ctx.fill(); ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(txt,W/2,H*0.3+17.5*k); ctx.textBaseline='alphabetic'; }
  if(_hq.banner){ const B=_hq.banner; B.life-=dt; if(B.life<=0) _hq.banner=null; else { ctx.globalAlpha=Math.max(0,Math.min(1,B.life/0.4,(3-B.life)/0.25)); ctx.font=`800 ${15*k}px ${HQ_FONT}`; const tw=ctx.measureText(B.txt).width+34*k; ctx.save(); ctx.shadowColor='rgba(0,0,0,0.35)'; ctx.shadowBlur=12*k; ctx.fillStyle='#4ade80'; hqRR(ctx,W/2-tw/2,H*0.08,tw,36*k,18*k); ctx.fill(); ctx.restore(); ctx.fillStyle='#06140b'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(B.txt,W/2,H*0.08+18.5*k); ctx.textBaseline='alphabetic'; ctx.globalAlpha=1; } }
}

function hqHouse(ctx,x,y,s,keys,prog,t,still){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.lineJoin='round';
  // lawn + path
  ctx.fillStyle='#4fae5b'; ctx.beginPath(); ctx.ellipse(0,2,58,10,0,0,Math.PI*2); ctx.fill();
  // house body
  ctx.fillStyle='#fdf6e3'; ctx.fillRect(-34,-40,68,40);
  ctx.fillStyle='rgba(0,0,0,0.06)'; ctx.fillRect(10,-40,24,40);
  // roof + chimney
  ctx.fillStyle='#2f6f4e'; ctx.fillRect(16,-66,8,18);
  ctx.fillStyle='#b4432f'; ctx.beginPath(); ctx.moveTo(-42,-38); ctx.lineTo(0,-70); ctx.lineTo(42,-38); ctx.closePath(); ctx.fill();
  ctx.fillStyle='rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.moveTo(0,-70); ctx.lineTo(42,-38); ctx.lineTo(30,-38); ctx.closePath(); ctx.fill();
  // windows (lit when you're ready)
  const lit=keys?1:0.15+0.5*prog;
  [[-26,-30],[14,-30]].forEach(([wx,wy])=>{ ctx.fillStyle=`rgba(255,${Math.round(200+40*lit)},${Math.round(110+60*(1-lit))},${0.35+0.65*lit})`; ctx.fillRect(wx,wy,12,11); ctx.strokeStyle='#7c5a3a'; ctx.lineWidth=1.4; ctx.strokeRect(wx,wy,12,11); ctx.beginPath(); ctx.moveTo(wx+6,wy); ctx.lineTo(wx+6,wy+11); ctx.moveTo(wx,wy+5.5); ctx.lineTo(wx+12,wy+5.5); ctx.stroke(); });
  // door
  ctx.fillStyle='#22c55e'; hqRR(ctx,-6,-22,12,22,[5,5,0,0]); ctx.fill(); ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.arc(3,-11,1.2,0,Math.PI*2); ctx.fill();
  // fence
  ctx.fillStyle='#ffffff'; for(let i=-52;i<=52;i+=7){ if(Math.abs(i)<10) continue; ctx.fillRect(i,-9,3,11); } ctx.fillRect(-52,-5,40,2); ctx.fillRect(12,-5,43,2);
  // bushes
  [[-40,-2],[40,-2]].forEach(([bx,by])=>{ ctx.fillStyle='#2f8f4e'; ctx.beginPath(); ctx.arc(bx,by-4,7,0,Math.PI*2); ctx.arc(bx+6,by-2,5,0,Math.PI*2); ctx.fill(); });
  // smoke when it's yours
  if(keys && !still){ for(let i=0;i<4;i++){ const ph=((t*0.4+i/4)%1); ctx.fillStyle=`rgba(240,240,245,${0.55*(1-ph)})`; ctx.beginPath(); ctx.arc(20+Math.sin(ph*6+i)*3+ph*8,-68-ph*30,2+ph*5,0,Math.PI*2); ctx.fill(); } }
  // sign: For sale, then Sold
  ctx.fillStyle='#7c5a3a'; ctx.fillRect(48,-30,2.5,30);
  ctx.fillStyle=keys?'#22c55e':'#ffffff'; hqRR(ctx,34,-44,30,16,2.5); ctx.fill(); ctx.strokeStyle=keys?'#15803d':'#dc2626'; ctx.lineWidth=1.4; ctx.stroke();
  ctx.fillStyle=keys?'#ffffff':'#dc2626'; ctx.font=`800 7.4px ${HQ_FONT}`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(keys?'SOLD':'FOR SALE',49,-35.6); ctx.textBaseline='alphabetic';
  ctx.restore();
}

function hqCar(ctx,x,y,ang,s,t,moving,still,keys){
  ctx.save(); ctx.translate(x,y); const flip=Math.cos(ang)<0; ctx.rotate(flip?ang+Math.PI:ang); ctx.scale(flip?-s:s,s);
  ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(0,5,17,3.2,0,0,Math.PI*2); ctx.fill();
  const bob=moving&&!still?Math.sin(t*20)*0.5:0; ctx.translate(0,bob);
  // body
  const g=ctx.createLinearGradient(0,-12,0,3); g.addColorStop(0,'#4ade80'); g.addColorStop(1,'#16a34a');
  ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(-17,1); ctx.lineTo(-17,-5); ctx.quadraticCurveTo(-16,-8,-11,-8); ctx.lineTo(-7,-14); ctx.quadraticCurveTo(-5,-16,0,-16); ctx.lineTo(6,-16); ctx.quadraticCurveTo(9,-16,11,-10); ctx.lineTo(15,-8); ctx.quadraticCurveTo(18,-7,18,-3); ctx.lineTo(18,1); ctx.closePath(); ctx.fill();
  // windows + driver
  ctx.fillStyle='#bfe3f7'; ctx.beginPath(); ctx.moveTo(-6,-9); ctx.lineTo(-3,-14); ctx.lineTo(1,-14); ctx.lineTo(1,-9); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(3,-9); ctx.lineTo(3,-14); ctx.lineTo(6,-14); ctx.lineTo(9.5,-9); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#f5c9a0'; ctx.beginPath(); ctx.arc(5.5,-11,2.3,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.arc(5.5,-12,2.5,Math.PI,0); ctx.fill();
  // lights
  ctx.fillStyle='#fef3c7'; ctx.fillRect(16,-6,2.2,2.5); ctx.fillStyle='#ef4444'; ctx.fillRect(-17,-5,1.8,2.4);
  // wheels
  const rot=moving&&!still?t*18:0;
  [[-9,1],[10,1]].forEach(([wx,wy])=>{ ctx.fillStyle='#1f2937'; ctx.beginPath(); ctx.arc(wx,wy,4,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#9ca3af'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(wx+Math.cos(rot)*2.6,wy+Math.sin(rot)*2.6); ctx.lineTo(wx-Math.cos(rot)*2.6,wy-Math.sin(rot)*2.6); ctx.stroke(); });
  if(keys){ ctx.fillStyle='#fbbf24'; ctx.font='bold 8px sans-serif'; }
  ctx.restore();
}

// ══════════════════════════════════════════
// DASHBOARD: home base for the four money worlds
// ══════════════════════════════════════════
function dbIsDemo(){ return !!(typeof currentUser!=='undefined' && currentUser && currentUser.isDemo); }
function dbNetWorth(){
  const port=(state.portfolio||[]).reduce((s,h)=>s+(+h.price||0)*(+h.shares||0),0);
  const home=(state.homeFund&&state.homeFund.saved)||0;
  const debt=(state.debts||[]).reduce((s,d)=>s+Math.max(0,d.balance||0),0);
  const cash=snCashTotal();
  return {nw:port+home+cash-debt, port, home, cash, debt};
}
function dbHistory(nw){
  if(dbIsDemo()){ // a believable climb for the demo
    const out=[]; for(let i=180;i>=0;i-=6){ const f=1-i/180; out.push([i, nw - 9200*(1-f) + Math.sin(i*0.35)*650 + Math.sin(i*0.11)*900]); }
    out[out.length-1][1]=nw; return out.map(([i,v])=>({d:i,v}));
  }
  if(!Array.isArray(state.nwHistory)) state.nwHistory=[];
  const today=todayStr(); const h=state.nwHistory;
  if(!h.length || h[h.length-1][0]!==today){ h.push([today, Math.round(nw)]); if(h.length>400) h.splice(0,h.length-400); clearTimeout(window._dbSaveT); window._dbSaveT=setTimeout(()=>{ try{ save(); }catch(e){} },400); }
  else h[h.length-1][1]=Math.round(nw);
  return h.map(([d,v])=>({d,v}));
}
// Money Score: five parts, 100 points
function dbScore(){
  const parts=[];
  let S=null; try{ S=bgMonthStats(); }catch(e){}
  const budget = !S||!S.jars.length ? 0 : ({thriving:25,track:21,tight:12,over:5,setup:0})[S.health]||0;
  parts.push({k:'Budget', v:budget, max:25, tip: !S||!S.jars.length?'Set spending goals':S.healthTxt});
  const sr=S&&S.ti>0?S.sr:0; parts.push({k:'Saving', v:Math.round(Math.max(0,Math.min(1,sr/0.2))*20), max:20, tip:S&&S.ti>0?`${Math.round(sr*100)}% of income kept`:'Add your income'});
  let debtPts=20, debtTip=(state.onb&&state.onb.noDebt)?'No debt':'No debts added'; const debts=state.debts||[];
  // Someone who came here to get out of debt, but has not entered it yet, has not earned the "no debt" points
  if(!debts.length && state.onb && state.onb.quest==='debt' && !state.onb.noDebt){ debtPts=0; debtTip='Add your debts'; }
  if(debts.some(d=>(d.balance||0)>0)){ try{ const D=pitData(); debtPts=Math.round(20*(1-D.r)*(D.plan.canFinish?1:0.5)); debtTip=`${Math.round((1-D.r)*100)}% paid off`; }catch(e){ debtPts=8; debtTip='Paying it down'; } }
  parts.push({k:'Debt', v:debtPts, max:20, tip:debtTip});
  const port=(state.portfolio||[]).reduce((s,h)=>s+(+h.price||0)*(+h.shares||0),0);
  const monthlyExp=S&&S.te>0?S.te:2500;
  const inv = port<=0 ? 0 : Math.round(8+12*Math.min(1,port/(monthlyExp*6)));
  parts.push({k:'Investing', v:inv, max:20, tip: port>0?`${fmtW(port)} invested`:'Add your first holding'});
  const st=typeof currentStreak==='function'?currentStreak():0;
  parts.push({k:'Habit', v:Math.round(Math.min(15,st*1.5)), max:15, tip:`${st}-day logging streak`});
  const total=parts.reduce((s,p)=>s+p.v,0);
  const label = total>=85?'Excellent':total>=70?'Strong':total>=50?'Building':total>=30?'Getting started':'Just starting';
  return {total,label,parts};
}
function dbMoves(){
  const moves=[];
  const go=(page)=>`showPage('${page}')`;
  try{ if(!loggedToday()){ const s=currentStreak(); moves.push({ic:'flame', t:s>0?`Keep your ${s}-day streak alive`:'Start a logging streak', s:'Log something you spent today, or mark a no-spend day', on:go('monthly'), c:'#fb923c'}); } }catch(e){}
  try{ const S=bgMonthStats(); if(!S.jars.length) moves.push({ic:'jar', t:'Fill your coin jars', s:'Set spending goals for 3 categories', on:'showQuickSetup()', c:'#fbbf24'});
    else { const q=bgQuests(S).find(x=>!x.done); if(q) moves.push({ic:'quest', t:`Quest: ${q.name}`, s:`${q.desc} · ${q.label}`, on:go('monthly'), c:'#fbbf24'}); } }catch(e){}
  try{ const D=pitData(); if(D.bal>0 && D.order[0]){ const f=D.order[0].d; moves.push({ic:'storm', t:`Shrink the ${f.name} cloud`, s:`${fmtW(f.balance)} left at ${f.rate}%. Every payment calms the storm`, on:go('debt'), c:'#60a5fa'}); } }catch(e){}
  try{ const H=hqData(); if(!H.price) moves.push({ic:'home', t:'Plan your road home', s:'Set a target home price and see every stop to the keys', on:go('rental'), c:'#4ade80'});
    else if(H.next && !H.stops[7].done) moves.push({ic:'home', t:`Next stop: ${H.next.name}`, s: H.next.kind==='money' ? `${fmtW(Math.max(0,H.next.amt-H.saved))} to go` : H.next.desc, on:go('rental'), c:'#4ade80'}); }catch(e){}
  try{ const E=snEf(); if(E.base>0 && E.have<E.target) moves.splice(Math.min(1,moves.length),0,{ic:'jar', t:E.have>0?'Grow your safety net':'Start your safety net', s:E.have>0?`${E.cov.toFixed(1)} of ${E.months} months of expenses saved`:`Aim for ${fmtW(E.target)}, ${E.months} months of expenses`, on:"showPage('monthly');setTimeout(()=>{const e=document.getElementById('bm-safety');if(e)e.scrollIntoView({block:'start',behavior:'smooth'})},250)", c:'#22c55e'}); }catch(e){}
  if(!(state.portfolio||[]).length) moves.push({ic:'tree', t:'Plant your money grove', s:'Add a TFSA, RRSP or FHSA holding', on:go('investments'), c:'#4ade80'});
  return moves.slice(0,3);
}
const DB_IC={
  flame:'<path d="M12.6 2.2c.4 3-1 4.7-2.5 6.4C8.6 10.3 7 12 7 14.8 7 18 9.3 21 12.2 21c3.2 0 5.3-2.6 5.3-5.8 0-2.4-1.1-4-2.2-5.3-.2 1.2-.8 2.2-1.7 2.8.5-3.6-.3-7.3-1-9.5z"/>',
  jar:'<path d="M8 3h8"/><path d="M7 6h10"/><rect x="6" y="6" width="12" height="15" rx="3"/>',
  quest:'<path d="m12 2 3 6.5 7 .9-5.1 4.8 1.3 7-6.2-3.4-6.2 3.4 1.3-7L2 9.4l7-.9z"/>',
  storm:'<path d="M17.5 17H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/><path d="m13 14-2 4h3l-2 4"/>',
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/>',
  tree:'<path d="M12 22v-6"/><path d="M12 16a6 6 0 1 0-6-6c0 1.5.5 2.8 1.4 3.8"/><path d="M12 16a6 6 0 0 0 4.6-9.8"/>',
};

function dbFresh(){
  if(typeof currentUser!=='undefined' && currentUser && currentUser.isDemo) return false;
  return !(state.income||[]).some(x=>(+x.actual||0)>0) && !(state.expenses||[]).length && !(state.debts||[]).length
    && !(state.portfolio||[]).length && !(state.homeFund&&state.homeFund.price>0) && !(state.budgets||[]).some(b=>b.goal>0);
}
function dbStartGo(k){
  try{ QA.log('dash_start',{pick:k}); }catch(e){}
  const focus=id=>setTimeout(()=>{ const i=document.getElementById(id); if(i){ i.scrollIntoView({block:'center'}); i.focus(); } },250);
  if(k==='debt'){ showPage('debt'); setTimeout(()=>{ try{ addDebt(); }catch(e){} focus('d-name'); },150); }
  else if(k==='budget'){ showPage('monthly'); focus('bm-qs-pay'); }
  else if(k==='home'){ showPage('rental'); focus('hq-price'); }
  else showPage('investments');
}
function dbStartHtml(name){
  const q=(state.onb&&state.onb.quest)||'';
  const T=[['debt','When will I be debt-free?','Type in a balance and see the exact month it is gone.','See my month'],
           ['budget','Where does my money go?','One number, your take-home pay, fills nine spending jars.','Fill my jars'],
           ['home','What do I need for a home?','Pick a price and see your minimum down payment and every step.','See my road']];
  const pickKey=q==='home'?'home':q==='debt'?'debt':'';
  return `<div class="db-start"><div class="db-greet">Welcome${name?`, ${escHtml(name)}`:''}</div>
    <h2>Pick one place to start</h2>
    <p>Each one gives you a real number about your own money in under a minute. You can do the rest later.</p>
    <div class="db-start-grid">${T.map(([k,t,d,c])=>`<button type="button" class="db-start-go${k===pickKey?' pick':''}" onclick="dbStartGo('${k}')"><b>${t}</b><span>${d}</span><i>${c}</i></button>`).join('')}</div>
    <div class="db-start-foot"><span>Free. No bank login. Nothing you type is sold.</span><button type="button" onclick="dbStartGo('invest')">I want to track my TFSA or RRSP</button></div></div>`;
}
function renderDashboardPlus(){
  try{ wbRender(); }catch(e){}
  try{ frNextRender(typeof dbFresh==='function' && dbFresh()); }catch(e){ console.warn('next check-in',e); }
  const hero=document.getElementById('db-hero'); if(!hero) return;
  const fresh=dbFresh(), pg=document.getElementById('page-dashboard'); if(pg) pg.classList.toggle('db-fresh',fresh);
  try{ wrEntryRender(fresh); }catch(e){ console.warn('wrapped entry',e); }
  try{ mcRender(fresh); }catch(e){ console.warn('check-in',e); }
  try{ askRender(fresh); }catch(e){ console.warn('ask',e); }
  try{ swRender(fresh); }catch(e){ console.warn('this week',e); }
  try{ cnRender(fresh); }catch(e){ console.warn('coach note',e); }
  try{ dqRender(fresh); }catch(e){ console.warn('daily quest',e); }
  if(fresh){
    const nm=(typeof currentUser!=='undefined'&&currentUser&&currentUser.name)?String(currentUser.name).split(' ')[0]:'';
    const oc=document.getElementById('ob-checklist'); if(oc) oc.innerHTML='';
    hero.style.display='block'; hero.innerHTML=dbStartHtml(nm);
    const mvEl=document.getElementById('db-moves'); if(mvEl) mvEl.innerHTML='';
    dbRenderWorlds(true); return;
  }
  hero.style.display='';
  try{ mcReadyCheck(); const oc=document.getElementById('ob-checklist'); if(oc) oc.innerHTML=obChecklistHtml(); }catch(e){ console.warn('starter quests', e); }
  const N=dbNetWorth(), hist=dbHistory(N.nw), sc=dbScore();
  // Someone who owes more than they own sees their finish line first, not a negative number
  let lead=null; try{ if(N.nw<0 && (state.debts||[]).some(d=>(d.balance||0)>0)){ const P=pitSim(0); if(P && P.canFinish!==false && P.months>0) lead={months:P.months}; } }catch(e){}
  const name=(typeof currentUser!=='undefined'&&currentUser&&currentUser.name&&!currentUser.isDemo)?String(currentUser.name).split(' ')[0]:'';
  const hr=new Date().getHours(), greet=hr<12?'Good morning':hr<18?'Good afternoon':'Good evening';
  // change over the last ~30 days
  let delta=null; if(hist.length>1){ const ref = dbIsDemo()? hist[Math.max(0,hist.length-6)] : (()=>{ const cut=new Date(); cut.setDate(cut.getDate()-30); const k=cut.toLocaleDateString('en-CA'); return hist.find(p=>p.d>=k)||hist[0]; })(); delta=N.nw-ref.v; }
  // sparkline
  const W=320, H=64, vs=hist.map(p=>p.v), mn=Math.min(...vs), mx=Math.max(...vs), rng=Math.max(1,mx-mn);
  const pts=hist.length>1 ? hist.map((p,i)=>[i/(hist.length-1)*W, H-6-(p.v-mn)/rng*(H-12)]) : [[0,H/2],[W,H/2]];
  const line=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  const up=delta==null||delta>=0;
  const ring=2*Math.PI*44, dash=ring*sc.total/100;
  const scCol=sc.total>=70?'#4ade80':sc.total>=50?'#a3e635':sc.total>=30?'#fbbf24':'#fb923c';
  hero.innerHTML=`
    <div class="db-nw">
      <div class="db-greet">${greet}${name?`, ${escHtml(name)}`:''}</div>
      <div class="db-nw-label">${lead?'Debt-free by':'Net worth'}</div>
      ${lead?`<div class="db-nw-val db-nw-date">${obMonthOut(lead.months)}</div>
      <div class="db-nw-delta"><span>${fmtW(N.debt)} left to pay. Net worth ${N.nw<0?'−':''}${fmtW(Math.abs(N.nw))}, and every payment moves it up.</span></div>`
      :`<div class="db-nw-val ${N.nw<0?(delta==null?'start':'neg'):''}">${N.nw<0?'−':''}${fmtW(Math.abs(N.nw))}</div>`}
      ${lead?'':delta!=null?`<div class="db-nw-delta ${up?'up':'down'}">${up?'▲':'▼'} ${fmtW(Math.abs(delta))} <span>${dbIsDemo()?'this month':'last 30 days'}</span></div>`:`<div class="db-nw-delta"><span>${N.nw<0?'This is your starting line. Every payment moves it up.':'Your trend line starts today. Check back tomorrow to see it move.'}</span></div>`}
      <svg class="db-spark${hist.length<2?' db-spark--empty':''}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="dbsg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${up?'#4ade80':'#f87171'}" stop-opacity="0.35"/><stop offset="1" stop-color="${up?'#4ade80':'#f87171'}" stop-opacity="0"/></linearGradient></defs>
        <path d="${line} L ${W} ${H} L 0 ${H} Z" fill="url(#dbsg)"/>
        <path d="${line}" fill="none" stroke="${up?'#4ade80':'#f87171'}" stroke-width="2.4" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>
      </svg>
      <div class="db-nw-split">${N.cash?`<span>Cash <b>${fmtW(N.cash)}</b></span>`:''}<span>Invested <b>${fmtW(N.port)}</b></span>${N.home?`<span>Home fund <b>${fmtW(N.home)}</b></span>`:''}<span>Debt <b class="neg">${fmtW(N.debt)}</b></span></div>
    </div>
    <div class="db-score">
      <div class="db-ring">
        <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="9"/>
          <circle cx="50" cy="50" r="44" fill="none" stroke="${scCol}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${ring.toFixed(1)}" transform="rotate(-90 50 50)"/></svg>
        <div class="db-ring-in"><b>${sc.total}</b><span>of 100</span></div>
      </div>
      <div class="db-score-main">
        <div class="db-score-title">Money Score <span style="color:${scCol}">${sc.label}</span></div>
        ${(()=>{ const P=['Budget','Debt','Saving','Habit','Investing'], g=P.map(k=>sc.parts.find(x=>x.k===k)).find(x=>x&&x.max-x.v>x.max*0.3)||sc.parts.slice().sort((a,b)=>(b.max-b.v)-(a.max-a.v))[0]; return g&&g.max-g.v>0?`<div class="db-boost">Biggest boost: <b>${g.k}</b>. ${escHtml(/^(Add|Set)/.test(g.tip)?g.tip:({Budget:'Stay inside your spending goals',Debt:'Make a payment on your first debt',Saving:'Try to keep 20% of your income',Habit:'Log something each day to build your streak',Investing:'Add a TFSA, RRSP or FHSA holding'})[g.k])}.</div>`:`<div class="db-boost">Every part is full. Nice.</div>`; })()}
        <details class="db-parts"><summary>See all 5 parts</summary>
        ${sc.parts.map(p=>`<div class="db-part" title="${p.tip}"><span>${p.k}</span><div class="db-part-bar"><i style="width:${p.v/p.max*100}%"></i></div><em>${p.tip}</em></div>`).join('')}</details>
      </div>
    </div>`;
  // While the starter quests are open they are the one to-do list. The other two step aside.
  const starting=(()=>{ const oc=document.getElementById('ob-checklist'); return !!(oc && oc.innerHTML.trim()); })();
  const jc=document.getElementById('journey-cta'); if(jc) jc.style.display=starting?'none':'';
  const mv=starting?[]:dbMoves(), mvEl=document.getElementById('db-moves');
  const mvHtml=m=>`<button type="button" class="db-move" onclick="${m.on}">
      <span class="db-move-ic" style="color:${m.c};background:${m.c}1f"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${DB_IC[m.ic]}</svg></span>
      <span class="db-move-main"><b>${m.t}</b><span>${m.s}</span></span><span class="db-move-go">›</span></button>`;
  if(mvEl) mvEl.innerHTML = mv.length ? `<div class="db-h">Your next best move</div><div class="db-moves-row" style="grid-template-columns:1fr">${mvHtml(mv[0])}</div>${mv.length>1?`<details class="db-more"><summary>${mv.length-1} more move${mv.length>2?'s':''}</summary><div class="db-moves-row">${mv.slice(1).map(mvHtml).join('')}</div></details>`:''}` : '';
  dbRenderWorlds();
}

function dbRenderWorlds(fresh){
  const el=document.getElementById('db-worlds'); if(!el) return;
  const cards=[];
  // budget
  let bS=null; try{ bS=bgMonthStats(); }catch(e){}
  const lv = (()=>{ try{ const g=dbIsDemo()?{xp:640}:(state.bgame||{xp:0}); return bgLevel(g.xp); }catch(e){ return 1; } })();
  cards.push({id:'budget', page:'monthly', title:'Coin jars', stat: bS&&bS.jars.length ? (bS.health==='over'?'Over budget':bS.healthTxt) : 'Set your goals', sub: bS&&bS.ti>0&&(state.expenses||[]).length ? `Saved ${fmtW(Math.max(0,bS.net))} this month, level ${lv}` : bS&&bS.ti>0 ? 'Log your first expense' : `Level ${lv}`});
  let dD=null; try{ dD=(state.debts||[]).length?pitData():null; }catch(e){}
  cards.push({id:'debt', page:'debt', title:'Debt storm', stat: !dD ? (fresh?'See your storm':'No debt') : dD.bal<=0 ? 'Calm waters' : `${Math.max(0,Math.min(99,Math.floor((1-dD.r)*100)))}% paid off`, sub: !dD ? (fresh?'Add a debt to start':'Clear skies') : dD.bal<=0 ? 'Every debt paid' : `Storm: ${dsLevel(dD.chaos)} · ${dD.plan.canFinish?`calm by ${pitShortDate(dD.plan.months)}`:'interest is winning'}`});
  const port=(state.portfolio||[]).reduce((s,h)=>s+(+h.price||0)*(+h.shares||0),0), cost=(state.portfolio||[]).reduce((s,h)=>s+(+h.cost||0)*(+h.shares||0),0);
  cards.push({id:'grove', page:'investments', title:'Money grove', stat: port>0?fmtW(port):'Nothing planted', sub: port>0?`${cost>0?`${port>=cost?'+':''}${((port-cost)/cost*100).toFixed(1)}% return`:''}`:'Add your first holding'});
  let hD=null; try{ hD=hqData(); }catch(e){}
  cards.push({id:'home', page:'rental', title:'Road home', stat: !hD||!hD.price ? 'Pick a target' : hD.stops[7].done ? 'Keys ready' : `${Math.round(hD.prog*100)}% to the keys`, sub: !hD||!hD.price ? 'Set a home price' : hD.next ? `Next: ${hD.next.name}` : 'At the front door'});
  el.innerHTML = `<div class="db-h">${fresh?'What is inside':'Your money worlds'}</div><div class="db-worlds-grid">${cards.map(c=>`<button type="button" class="db-world" onclick="showPage('${c.page}')" aria-label="${c.title}: ${c.stat}. Open">
      <div class="db-world-art"><canvas id="dbw-${c.id}"></canvas></div>
      <div class="db-world-txt"><span>${c.title}</span><b>${c.stat}</b><em>${c.sub}</em></div></button>`).join('')}</div>`;
  requestAnimationFrame(()=>{ ['budget','debt','grove','home'].forEach(id=>{ try{ dbThumb(id); }catch(e){ console.warn('dash thumb',id,e); } }); });
}

function dbThumb(id, cvIn){
  const cv=cvIn||document.getElementById('dbw-'+id); if(!cv) return;
  const w=cv.parentElement.clientWidth, h=cv.parentElement.clientHeight; if(!w||!h) return;
  const dpr=Math.min(2,window.devicePixelRatio||1); cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr);
  const ctx=cv.getContext('2d');
  // each scene is drawn at a comfortable size, then scaled into the card
  const draw=(sw,sh,fn)=>{ const s=Math.max(w/sw,h/sh); const tmp=document.createElement('canvas'); tmp.width=Math.round(sw*s*dpr); tmp.height=Math.round(sh*s*dpr); const tc=tmp.getContext('2d'); tc.setTransform(s*dpr,0,0,s*dpr,0,0); fn(tc,sw,sh); ctx.drawImage(tmp,(cv.width-tmp.width)/2,(cv.height-tmp.height)/2); };
  if(id==='debt'){
    draw(520,300,(tc,sw,sh)=>{ const keep={cv:_pit.cv,ctx:_pit.ctx,W:_pit.W,H:_pit.H,parts:_pit.parts,drops:_pit.drops,r:_pit.r,c:_pit.c,bx:_pit.bx,floats:_pit.floats,banner:_pit.banner,bolt:_pit.bolt,flash:_pit.flash,D:_pit.D,rT:_pit.rT,cT:_pit.cT};
      try{ const D=pitData(); _pit.D=D; _pit.rT=D.r; _pit.cT=D.chaos; _pit.ctx=tc; _pit.W=sw; _pit.H=sh; _pit.share=true; _pit.r=D.r; _pit.c=D.chaos; _pit.bx=undefined; _pit.parts=[]; _pit.drops=[]; _pit.floats=[]; _pit.banner=null; _pit.bolt=null; _pit.flash=0; pitDraw(0); }
      finally{ Object.assign(_pit,keep); _pit.share=false; } });
  } else if(id==='budget'){
    draw(520,300,(tc,sw,sh)=>{ const keep={ctx:_bg.ctx,W:_bg.W,H:_bg.H,parts:_bg.parts,floats:_bg.floats,banner:_bg.banner,confetti:_bg.confetti,S:_bg.S,burst:_bg.burst};
      try{ _bg.S=bgMonthStats(); _bg.ctx=tc; _bg.W=sw; _bg.H=sh; _bg.parts=[]; _bg.floats=[]; _bg.banner=null; _bg.confetti=0; _bg.burst={}; _bg.still=true; bgDraw(0); }
      finally{ Object.assign(_bg,keep); _bg.still=false; } });
  } else if(id==='home'){
    draw(560,300,(tc,sw,sh)=>{ const keep={ctx:_hq.ctx,W:_hq.W,H:_hq.H,parts:_hq.parts,floats:_hq.floats,banner:_hq.banner,confetti:_hq.confetti,D:_hq.D,lut:_hq.lut,carP:_hq.carP};
      try{ _hq.D=hqData(); _hq.ctx=tc; _hq.W=sw; _hq.H=sh; _hq.parts=[]; _hq.floats=[]; _hq.banner=null; _hq.confetti=0; _hq.lut=null; _hq.carP=_hq.D.carP; _hq.still=true; hqDraw(0); }
      finally{ Object.assign(_hq,keep); _hq.still=false; } });
  } else if(id==='grove'){
    if(!_grove.tot) _grove.tot=groveTotals();
    const S=groveShareStats(); const p=S.plots.find(q=>q.kind==='tree' && (S.tot[q.id].value||0)>0) || S.plots.slice().sort((a,b)=>(S.tot[b.id].value||0)-(S.tot[a.id].value||0))[0];
    if(!p){ ctx.fillStyle='#1d2b25'; ctx.fillRect(0,0,cv.width,cv.height); return; }
    const sh=280, sw=Math.round(sh*w/h); const img=groveShareTile(p,sw,sh,{scale:Math.max(1,Math.ceil(dpr*h/sh))});
    ctx.drawImage(img,0,0,cv.width,cv.height);
  }
}

function renderAll(){
  dtTidy();
  renderDashboard();
  renderMonthly(); // renderYearly() is called inside renderMonthly
  renderDebt();
  renderPortfolio();
  renderAllocator();
  try{ ckRender(); }catch(e){ console.warn('check-up', e); }
  try{ ivGlance(); let t='grove'; try{ t=sessionStorage.getItem('qs_ivtab')||'grove'; }catch(e){} ivTab(t,true); }catch(e){ console.warn('iv tabs', e); }
  renderTrades();
  renderBuyFinancesSummary();
  calcPaycheck();
  if(document.getElementById('rent-amount')?.value) calcRent();
  try{ renderHomeQuest(); }catch(e){ console.warn('home quest', e); }
  try{ hgRender(); }catch(e){ console.warn('home guide', e); }
  try{ renderDashboardPlus(); }catch(e){ console.warn('dash', e); }
  try{ renderCoachAsk(); }catch(e){ console.warn('coach ask', e); }
}

// ══════════════════════════════════════════
// INIT
// ══════════════════════════════════════════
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

(async function init(){
  document.getElementById('app-header').style.display='none';
  document.getElementById('demo-banner').style.display='none';
  document.getElementById('app-main').style.display='none';

  // ── URL hash check BEFORE any Supabase session calls ──
  // Supabase puts #access_token=...&type=recovery in the URL when the user clicks a reset link.
  // We must intercept this synchronously before sb.auth.getSession() can create a real session.
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const isRecovery = hashParams.get('type') === 'recovery';
  const accessToken = hashParams.get('access_token');

  if(isRecovery && accessToken){
    // Show the reset form immediately - don't touch Supabase session yet
    document.getElementById('landing-page').classList.add('hidden');
    document.getElementById('auth-screen').style.display='flex';
    showPanel('auth-reset');
    document.getElementById('rp-pass').value='';
    document.getElementById('rp-pass2').value='';
    document.getElementById('rp-error').textContent='';
    setTimeout(()=>document.getElementById('rp-pass').focus(), 150);

    // Set the session from the URL token so updateUser will work when they submit
    await sb.auth.setSession({ access_token: accessToken, refresh_token: hashParams.get('refresh_token') || '' });

    // Clean the tokens out of the URL so back/refresh doesn't re-trigger this
    history.replaceState(null, '', window.location.pathname);
    return; // Don't run normal init, submitResetPassword will call showSignIn() after success
  }

  // ── Normal init ──
  sb.auth.onAuthStateChange((event, session) => {
    if(event === 'SIGNED_IN' && session && !currentUser){
      handleSignedInUser(session.user);
    }
  });

  try{
    const { data:{ session } } = await sb.auth.getSession();
    if(session){
      await handleSignedInUser(session.user);
    } else {
      // No session: show the landing page, auth opens when they click a CTA.
      // Ad links can open the demo straight away: ?demo=1 (dashboard), ?demo=grove (the money grove), ?demo=coach (the AI coach) or ?demo=import (bank import)
      let dq=null; try{ dq=new URLSearchParams(location.search).get('demo'); if(!dq && new URLSearchParams(location.search).get('wrapped')==='1') dq='wrapped'; }catch(e){}
      if(dq){
        try{ const u=new URL(location.href); u.searchParams.delete('demo'); u.searchParams.delete('wrapped'); history.replaceState(null,'',u.pathname+(u.searchParams.toString()?'?'+u.searchParams:'')+u.hash); }catch(e){}
        let tries=0; const open=()=>{ // the demo code loads in a later script, so wait for it
          if(typeof lpTryDemo!=='function' || typeof startDemo!=='function'){ if(++tries<60) return setTimeout(open,50); document.getElementById('landing-page').classList.remove('hidden'); return; }
          lpTryDemo(); if(dq==='wrapped') setTimeout(()=>{ try{ wrOpen('link'); }catch(e){} },700); if(dq==='coach') setTimeout(()=>{ try{ toggleAI('link'); }catch(e){} },900); if(dq==='import'){ const go=n=>{ try{ showPage('monthly'); bringOpen('link'); }catch(e){ if(n<10) setTimeout(()=>go(n+1),300); } }; setTimeout(()=>go(0),900); } if(dq==='grove') setTimeout(()=>{ showPage('investments'); const g=document.getElementById('grove'); window.scrollTo({top: g ? Math.max(0, g.getBoundingClientRect().top+window.scrollY-72) : 0, behavior:'instant'}); },450); };
        open();
      } else {
        document.getElementById('landing-page').classList.remove('hidden');
        // A tool page's "Save" button sends ?signup=1: open account creation straight away
        // Links in our emails send ?signin=1: a signed-out person lands on sign-in (with the email-link option), not the sales page
        let iq=null; try{ iq=new URLSearchParams(location.search).get('signin'); }catch(e){}
        // A sign-in link that was already used or is too old comes back with an error in the address: say so and offer a fresh one
        try{ if(hashParams.get('error_code') || hashParams.get('error')){ history.replaceState(null,'',location.pathname+location.search); showSignIn(); document.getElementById('si-error').textContent='That sign-in link was already used or has expired. Type your email and tap "Email me a sign-in link" for a new one.'; iq='x'; } }catch(e){}
        if(iq==='1'){
          try{ const u=new URL(location.href); u.searchParams.delete('signin'); history.replaceState(null,'',u.pathname+(u.searchParams.toString()?'?'+u.searchParams:'')+u.hash); }catch(e){}
          try{ showSignIn(); const w=document.getElementById('si-welcome'); if(w) w.style.display='block'; QA.log('signin_link',{}); }catch(e){}
        }
        let sq=null; try{ sq=new URLSearchParams(location.search).get('signup'); }catch(e){}
        if(sq==='1' && iq!=='1'){
          try{ const u=new URL(location.href); u.searchParams.delete('signup'); history.replaceState(null,'',u.pathname+(u.searchParams.toString()?'?'+u.searchParams:'')+u.hash); }catch(e){}
          let t2=0; const go=()=>{ if(typeof lpShowSignup!=='function'){ if(++t2<60) return setTimeout(go,50); return; } try{ lpShowSignup(); }catch(e){} };
          setTimeout(go,60);
        }
      }
    }
  } catch(e){
    document.getElementById('landing-page').classList.remove('hidden');
  }
  document.documentElement.classList.remove('qs-returning');
})();
