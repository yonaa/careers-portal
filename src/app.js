{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let S;
const t = s => S.lang === 'id' ? (ID[s] ?? s) : s;
const L = o => o == null ? '' : typeof o === 'string' ? o : (o[S.lang] ?? o.en);
const loc = () => S.lang === 'id' ? 'id-ID' : 'en-GB';
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fD = s => s ? pd(s).toLocaleDateString(loc(), { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
const fW = s => s ? pd(s).toLocaleDateString(loc(), { weekday: 'short', day: 'numeric', month: 'short' }) : '—';
const dTo = s => Math.round((pd(s) - TODAY) / 864e5), days = s => -dTo(s);
const ago = s => { const n = days(s); return n === 0 ? t('today') : n === 1 ? t('yesterday') : `${n} ${t('days ago')}`; };
const jt = n => (n / 1e6).toLocaleString(loc(), { maximumFractionDigits: 1 });
const rng = (a, b) => `Rp ${jt(a)}–${jt(b)} ${S.lang === 'id' ? 'jt' : 'M'}`;
const rpF = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const ini = n => n.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const kb = n => n >= 1024 ? (n / 1024).toFixed(1) + ' MB' : n + ' KB';

const I = {
  chev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
  ok: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5L20 7"/></svg>',
  x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  warn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17v.5"/></svg>',
  info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/></svg>',
  file: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/></svg>',
  up: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 16V4M6 10l6-6 6 6M4 20h16"/></svg>',
  more: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  l: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m15 6-6 6 6 6"/></svg>',
  r: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 6 6 6-6 6"/></svg>',
  pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
};

/* ---------- state helpers ---------- */
const KEY = 'kal-jobs-v1';
const J = id => S.jobs.find(j => j.id === id), C = id => S.cands.find(c => c.id === id), A = id => S.apps.find(a => a.id === id);
const staff = id => STAFF.find(s => s.id === id), who = w => staff(w)?.name || w;
const deptN = d => t(DEPTS.find(x => x.id === d)?.name || d);
const stB = (s, cand) => `<span class="badge st-${STAGE[s].h}"><i></i>${esc(t(cand ? STAGE[s].c : STAGE[s].n))}</span>`;
const avt = w => `<span class="av" style="--c:${staff(w)?.c || 'var(--accent)'}">${ini(who(w))}</span>`;
const offerOf = aid => S.offers.find(o => o.app === aid);
const intsOf = aid => S.ints.filter(i => i.app === aid);
const openInt = aid => intsOf(aid).find(i => i.st === 'proposed' || i.st === 'confirmed');
const active = a => !['rejected', 'withdrawn', 'hired'].includes(a.stage);
const waiting = a => ['applied', 'screen'].includes(a.stage) && days(a.since) > 3;
const inWeek = i => i.d >= '2026-12-21' && i.d <= '2026-12-27' && i.st !== 'proposed';
const reM = /^\d{4}-\d{2}$/;
const yrs = exp => { let m = 0; exp.forEach(e => { if (!reM.test(e.from)) return; const [y1, m1] = e.from.split('-').map(Number), [y2, m2] = reM.test(e.to) ? e.to.split('-').map(Number) : [2026, 12]; m += Math.max(0, (y2 - y1) * 12 + m2 - m1); }); return Math.round(m / 12 * 10) / 10; };
const digitsOf = s => String(s).replace(/\D/g, '');
const dups = c => S.cands.filter(x => x.id !== c.id && (x.email.toLowerCase() === c.email.toLowerCase() || digitsOf(x.phone) === digitsOf(c.phone)));
const koFail = (j, ans) => j.qs.filter(q => q.ko != null && ans[q.id] != null && ans[q.id] !== '' && (q.type === 'yn' ? ans[q.id] !== q.ko : q.type === 'num' ? +ans[q.id] < +q.ko : false));
const cards = aid => intsOf(aid).flatMap(i => i.cards);
const avgSc = aid => { const v = cards(aid).flatMap(c => Object.values(c.r)); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : ''; };
const noCard = aid => intsOf(aid).some(i => i.st === 'done' && !i.cards.length);
const ansTxt = (q, v) => q.type === 'yn' ? t(v === 'yes' ? 'Yes' : v === 'no' ? 'No' : '—') : esc(v || '—');
const koTxt = q => q.type === 'yn' ? t(q.ko === 'yes' ? 'Yes' : 'No') : '≥ ' + q.ko;
let undoSnap = null, pop = null;
const snap = () => undoSnap = JSON.stringify({ apps: S.apps, ints: S.ints, offers: S.offers, jobs: S.jobs, cands: S.cands });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const moveTo = (a, st, by = ME_STAFF) => { a.stage = st; const i = STAGES.indexOf(st); if (i > a.reach) a.reach = i; a.since = iso(TODAY); a.hist.push({ t: iso(TODAY), st, who: by }); };

/* ---------- theme, toast, dialog ---------- */
const applyTheme = () => { const a = document.documentElement.dataset.theme; const th = S.theme || a || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'); document.body.classList.toggle('light', th === 'light'); };
let tT;
const toast = (msg, undo) => {
  const el = $('#toast'); el.hidden = false;
  el.innerHTML = `<span>${esc(msg)}</span>${undo ? `<button class="link" id="undo">${t('Undo')}</button>` : ''}`;
  if (undo) $('#undo').onclick = () => { if (undoSnap) Object.assign(S, JSON.parse(undoSnap)); undoSnap = null; save(); el.hidden = true; reR(); };
  clearTimeout(tT); tT = setTimeout(() => el.hidden = true, 6000);
};
const dlg = (html, onOk, onClick) => {
  const d = $('#dlg'); d.innerHTML = `<form method="dialog">${html}</form>`;
  const f = d.querySelector('form');
  f.onsubmit = e => { e.preventDefault(); if (onOk(f) !== false) d.close(); };
  f.onclick = e => { const b = e.target.closest('button'); if (b?.hasAttribute('data-x')) { e.preventDefault(); d.close(); } else if (b && onClick) onClick(b, f, e); };
  if (!d.open) d.showModal();
  f.querySelector('input:not([type=radio]):not([type=checkbox]),textarea,select')?.focus();
};
const errOn = (f, sel, bad) => { f.querySelector(sel)?.closest('.field')?.classList.toggle('err', !!bad); return bad; };

/* ---------- form helpers ---------- */
const fld = (key, label, val, o = {}) => {
  const e = o.err, id = 'f-' + key.replace(/\W/g, '_'), at = o.attr || 'data-f';
  const inner = o.select ? `<select id="${id}" ${at}="${key}"><option value="">—</option>${o.select.map(x => { const [v, l] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(v)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(l)}</option>`; }).join('')}</select>`
    : o.area ? `<textarea id="${id}" ${at}="${key}" ${o.ph ? `placeholder="${esc(o.ph)}"` : ''}>${esc(val)}</textarea>`
    : `<input id="${id}" ${at}="${key}" value="${esc(val)}" ${o.type ? `type="${o.type}"` : ''} ${o.im ? `inputmode="${o.im}"` : ''} ${o.ac ? `autocomplete="${o.ac}"` : ''} ${o.ph ? `placeholder="${esc(o.ph)}"` : ''}>`;
  return `<label class="field ${e ? 'err' : ''} ${o.cls || ''}" for="${id}"><span class="${o.req ? 'req' : ''}">${esc(label)}${o.opt ? ` <span class="hint">(${t('optional')})</span>` : ''}</span>${o.hint ? `<span class="hint">${esc(o.hint)}</span>` : ''}${inner}${e ? `<span class="em">${esc(e)}</span>` : ''}${o.warn ? `<span class="wm">${esc(o.warn)}</span>` : ''}</label>`;
};
const upl = (k, label, f, err, attr, req) => `<div class="rep"><div class="up ${f ? 'has' : ''}">${I.file}<div class="grow"><div class="strong ${req ? 'req' : ''}">${esc(label)}</div>${f ? `<div class="s"><span class="fn">${esc(f.name)}</span> · <span class="num">${kb(f.size)}</span></div>` : `<div class="s muted">${t('PDF, JPG or PNG, up to 5 MB')}</div>`}</div>
  <label class="btn sm q" for="u-${k}">${I.up}${f ? t('Replace') : t('Upload')}<input type="file" id="u-${k}" ${attr}="${k}" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"></label></div>${err ? `<span class="em s d-t strong">${esc(err)}</span>` : ''}</div>`;
const sg = (attr, cur, opts, key = '') => `<div class="sg" role="group">${opts.map(([v, l]) => `<button type="button" ${attr}="${key || v}" data-v="${v}" aria-pressed="${cur === v}">${esc(l)}</button>`).join('')}</div>`;
const li = (n, d, c, x = '') => `<li class="${c}"><span class="dt"></span><div><div class="strong">${esc(n)}</div>${d ? `<div class="s muted">${fD(d)}${x}</div>` : x ? `<div class="s muted">${x}</div>` : ''}</div></li>`;
const kpiBox = (v, l, x, href) => `<a class="kpi" href="#${href}"><span class="v">${v}</span><span class="l">${esc(l)}</span>${x ? `<span class="x">${x}</span>` : ''}</a>`;
const barRows = (rows, max) => `<div class="bars">${rows.map(r => `<a class="bar" href="#${r.href}" style="--c:${r.c || 'var(--accent-g)'}"><span class="s"><span class="strong">${esc(r.l)}</span>${r.x ? `<br><span class="muted">${r.x}</span>` : ''}</span><span><span class="b" style="display:block;width:${max ? Math.max(2, r.n / max * 100) : 0}%"></span></span><span class="n">${r.n}</span></a>`).join('')}</div>`;
const ddw = (k, label, items, cls = '') => `<div class="ddw"><button type="button" class="dd" data-pop="${k}" aria-haspopup="true" aria-expanded="${pop === k}">${label} ${I.chev}</button>${pop === k ? `<div class="pop ${cls}" role="menu">${items}</div>` : ''}</div>`;

/* ---------- candidate timeline ---------- */
const NEXT = {
  applied: 'We read every application within 5 working days.', screen: 'A recruiter is reviewing your application. We will reach out by email or WhatsApp.',
  hr: 'A short video call with our recruiter about you and the role.', test: 'We will email you a short online assessment. It takes about 45 minutes.',
  user: 'Meet the hiring manager and the team you would join.', offer: 'Your offer is ready. Please review it below.',
  hired: 'Welcome to Kalandra! Complete your joining details so we can prepare your first day.',
  rejected: 'Thank you for your time. We will keep your profile for future roles if you agreed to our talent pool.', withdrawn: 'You withdrew this application.',
};
const ctl = a => {
  const exit = ['rejected', 'withdrawn'].includes(a.stage), cur = STAGES.indexOf(a.stage);
  const when = s => a.hist.filter(h => h.st === s).at(-1)?.t;
  const list = exit ? STAGES.slice(0, a.reach + 1) : STAGES;
  return `<ol class="tl">${list.map((s, i) => { const c = exit || i < cur || a.stage === 'hired' ? 'done' : i === cur ? 'cur' : ''; return li(t(STAGE[s].c), c ? when(s) : '', c); }).join('')}${exit ? li(t(STAGE[a.stage].c), a.since, 'bad') : ''}</ol>`;
};

/* ---------- interview slots: interviewer calendars, lunch, Friday prayer, holidays ---------- */
const mins = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const hhmm = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
const busyAt = (w, d, a, b, self) => (staff(w)?.busy || []).some(([k, f, e]) => (k === d || k === pd(d).getDay()) && a < mins(e) && b > mins(f))
  || S.ints.some(i => i !== self && (i.st === 'confirmed' || i.st === 'proposed') && i.who.includes(w) && (i.st === 'confirmed' ? [{ d: i.d, tm: i.tm }] : i.slots).some(s => s.d === d && a < mins(s.tm) + 60 && b > mins(s.tm)));
const findSlots = (ws, n = 3, skip = [], self) => {
  const out = [];
  for (let k = 1; k <= 30 && out.length < n; k++) {
    const day = addD(TODAY, k), d = iso(day), wd = day.getDay();
    if (!wd || wd === 6 || HOLIDAYS[d]) continue;
    for (let a = 540; a + 60 <= 1020; a += 30) {
      const b = a + 60;
      if (a < 780 && b > 720) continue; // lunch 12:00-13:00
      if (wd === 5 && a < 780 && b > 690) continue; // Friday prayer 11:30-13:00
      if (skip.some(s => s.d === d && s.tm === hhmm(a)) || ws.some(w => busyAt(w, d, a, b, self))) continue;
      out.push({ d, tm: hhmm(a) }); break;
    }
  }
  return out;
};
const slotTxt = s => `${fW(s.d)} · <span class="num">${s.tm}–${hhmm(mins(s.tm) + 60)}</span>`;
const RULES = () => `<p class="s muted">${t('Times avoid lunch (12:00–13:00), Friday prayer (11:30–13:00), public holidays and the interviewers’ calendars.')}</p>`;

/* ---------- candidate side ---------- */
let cf = { dept: '', loc: '', type: '', q: '' };
const openJobs = () => S.jobs.filter(j => j.status === 'open');
const careers = () => {
  const open = openJobs(), q = cf.q.toLowerCase();
  const rows = open.filter(j => (!cf.dept || j.dept === cf.dept) && (!cf.loc || j.loc === cf.loc) && (!cf.type || j.type === cf.type) && (!q || (j.title + ' ' + deptN(j.dept) + ' ' + j.loc + ' ' + L(j.resp).join(' ')).toLowerCase().includes(q)));
  const dd = (k, label, opts) => ddw('f' + k, `<span>${esc(cf[k] ? opts.find(o => o[0] === cf[k])[1] : label)}</span>`, [['', t('All')], ...opts].map(([v, l]) => `<button type="button" role="menuitemradio" aria-checked="${cf[k] === v}" data-cf="${k}" data-v="${esc(v)}"><span class="strong">${esc(l)}</span><small>${open.filter(j => !v || j[k] === v).length} ${t('jobs')}</small></button>`).join(''), 'l');
  const any = cf.dept || cf.loc || cf.type || cf.q;
  return `<section class="hero"><div class="col" style="gap:16px"><span class="over">${t('Careers at Kalandra')}</span><h1>${t('Help 1,800 cafés serve a better cup')}</h1>
    <p style="font-size:17px">${t('We bring coffee, dairy, syrups, dry goods, packaging and kitchen equipment to cafés, restaurants and hotels across Java and Bali. Join 420 people in Jakarta, Cikarang and Surabaya.')}</p>
    <div class="row wrap"><a class="btn" href="#careers" data-jump="1">${t('See open jobs')} <span class="num">${open.length}</span></a><a class="btn q" href="#status">${t('Check application status')}</a></div>
    <p class="demo">${t('Demo data. Fictional company, people and candidates.')}</p></div>
    <div class="col"><div class="stats"><div><b>420</b>${t('people')}</div><div><b>3</b>${t('locations')}</div><div><b>1,800</b>${t('customers')}</div></div>
    <div class="card"><h3>${t('How we hire')}</h3><p class="s muted">${t('About 3 weeks from application to offer. You can see your status at every step.')}</p><div class="chips">${STAGES.map(s => `<span class="badge">${esc(t(STAGE[s].c))}</span>`).join('')}</div></div></div></section>
  <section class="col" id="list" style="gap:14px"><div class="head"><h2>${t('Open jobs')} <span class="num muted">${rows.length}</span></h2>
    <input class="search" id="cs" type="search" placeholder="${t('Search jobs')}" aria-label="${t('Search jobs')}" value="${esc(cf.q)}"></div>
    <div class="fbar">${dd('dept', t('Department'), DEPTS.filter(d => open.some(j => j.dept === d.id)).map(d => [d.id, deptN(d.id)]))}${dd('loc', t('Location'), LOCS.map(l => [l, l]))}${dd('type', t('Job type'), TYPES.map(x => [x, t(x)]))}${any ? `<button class="btn sm q" id="cclr">${t('Clear filters')}</button>` : ''}</div>
    ${rows.length ? `<div class="jl">${rows.map(jobCard).join('')}</div>` : `<div class="empty card"><p>${t('No jobs match these filters.')}</p><button class="btn sm q" id="cclr">${t('Clear filters')}</button></div>`}</section>`;
};
const jobCard = j => `<a class="jc" href="#job-${j.id}"><span class="over">${esc(deptN(j.dept))}</span><h3>${esc(j.title)}</h3>
  <span class="meta"><span>${I.pin} ${esc(j.loc)}</span><span>${esc(t(j.type))}</span><span>${esc(t(j.mode))}</span></span>
  <span class="row" style="justify-content:space-between"><span class="num strong">${rng(j.min, j.max)}<span class="muted s"> / ${t('month')}</span></span><span class="s muted">${ago(j.posted)}</span></span></a>`;
const jobView = id => {
  const j = J(id); if (!j || j.status !== 'open') return `<div class="empty card"><p>${t('This job is no longer open.')}</p><a class="btn" href="#careers">${t('See open jobs')}</a></div>`;
  const mine = S.apps.find(a => a.cand === myCid() && a.job === id);
  const apply = mine ? `<a class="btn q" href="#mine">${t('You applied')} · ${t('See status')}</a>` : `<a class="btn" href="#apply-${id}">${t('Apply now')}</a>`;
  return `<div class="title"><div class="col" style="gap:6px"><a class="link s" href="#careers">← ${t('All jobs')}</a><span class="over">${esc(deptN(j.dept))}</span><h1>${esc(j.title)}</h1><span class="meta"><span>${I.pin} ${esc(j.loc)}</span><span>${esc(t(j.type))}</span><span>${esc(t(j.mode))}</span><span>${t('Posted')} ${ago(j.posted)}</span></span></div>${apply}</div>
  <div class="rv"><div class="col" style="gap:15px"><section class="card"><h2>${t('What you will do')}</h2><ul class="ls">${L(j.resp).map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <section class="card"><h2>${t('What you bring')}</h2><ul class="ls">${L(j.req).map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <section class="card"><h2>${t('How we hire')}</h2>${ctl({ stage: 'applied', reach: 0, hist: [] }).replace('class="cur"', 'class=""')}</section></div>
  <aside><section class="card"><span class="over">${t('Salary range')}</span><span class="big">${rng(j.min, j.max)}</span><span class="s muted">${t('Gross per month')}</span>
  <dl class="dl s"><dt>${t('Location')}</dt><dd>${esc(j.loc)}</dd><dt>${t('Job type')}</dt><dd>${esc(t(j.type))}</dd><dt>${t('Work mode')}</dt><dd>${esc(t(j.mode))}</dd><dt>${t('Openings')}</dt><dd class="num">${j.n}</dd><dt>${t('Reports to')}</dt><dd>${esc(t(staff(j.hm).role))}</dd></dl>${apply}</section>
  <section class="card"><h3>${t('Benefits')}</h3><ul class="ls s">${BENEFITS.map(b => `<li>${esc(t(b))}</li>`).join('')}</ul></section></aside></div>`;
};

/* ---------- apply wizard ---------- */
const STEPS = ['You & your CV', 'Experience & education', 'Questions & expectations', 'Review & submit'];
const myCid = () => S.as === 'new' ? 'me' : S.as;
const defAns = j => Object.fromEntries(j.qs.map(q => [q.id, q.type === 'yn' ? (q.ko || 'yes') : q.type === 'num' ? String(Math.max(3, +q.ko || 0)) : 'Supplied 12 cafés in South Jakarta with beans, milk and syrups; grew volume 30% in a year.']));
function sampleDraft() {
  return { name: 'Arief Kurniawan', email: 'arief.kurniawan@contoh.id', phone: '0812 7788 3412', city: 'Jakarta', cv: { name: 'CV_Arief_Kurniawan_2026.pdf', size: 412 }, parsed: true,
    exp: [{ co: 'PT Mitra Boga Sentosa', role: 'Senior Sales Executive', from: '2023-03', to: '' }, { co: 'CV Aroma Niaga', role: 'Sales Executive', from: '2020-08', to: '2023-02' }],
    edu: [{ lvl: 'D4/S1', sch: 'Universitas Trisakti', major: 'Management', yr: '2020', gpa: '3.41' }],
    sal: { min: '11', max: '13', cur: '9.5' }, notice: '1 month', reloc: 'yes', mode: 'yes', li: 'linkedin.com/in/ariefkurniawan', pf: '', src: 'Career site', consent: true, pool: true };
}
const blankDraft = () => ({ job: '', step: 0, tried: {}, ans: {}, ...sampleDraft() });
const prepDraft = jid => { const d = S.draft, j = J(jid); if (j && d.job !== jid) { d.job = jid; d.step = 0; d.tried = {}; d.ans = defAns(j); } };
const reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, rePhone = /^(\+62|62|0)8\d{8,11}$/;
const validate = d => {
  const j = J(d.job) || { qs: [], loc: '' }, E = STEPS.map(() => ({})), r = (i, k, ok, msg) => { if (!ok) E[i][k] = msg; };
  r(0, 'name', d.name.trim().length > 1, t('Required')); r(0, 'email', reEmail.test(d.email.trim()), t('Enter a valid email'));
  if (reEmail.test(d.email.trim()) && S.apps.some(a => a.job === d.job && active(a) && C(a.cand)?.email.toLowerCase() === d.email.trim().toLowerCase())) E[0].email = t('You already applied for this job. Check its status under My applications.');
  r(0, 'phone', rePhone.test(digitsOf(d.phone).replace(/^/, d.phone.trim().startsWith('+') ? '+' : '')), t('Enter an Indonesian mobile number, e.g. 0812…'));
  r(0, 'city', d.city.trim(), t('Required')); r(0, 'cv', d.cv, t('Upload your CV'));
  d.exp.forEach((e, i) => { r(1, 'co' + i, e.co.trim(), t('Required')); r(1, 'ro' + i, e.role.trim(), t('Required')); r(1, 'fr' + i, reM.test(e.from) && e.from <= '2026-12', t('Pick a month')); if (e.to) r(1, 'to' + i, reM.test(e.to) && e.to >= e.from, t('Must be after the start')); });
  r(1, 'edu', d.edu.length, t('Add your latest education'));
  d.edu.forEach((e, i) => { r(1, 'el' + i, e.lvl, t('Required')); r(1, 'es' + i, e.sch.trim(), t('Required')); r(1, 'ey' + i, +e.yr >= 1960 && +e.yr <= 2027, t('Enter a year between 1960 and 2027')); if (e.gpa) r(1, 'eg' + i, +e.gpa >= 0 && +e.gpa <= 4, t('0.00 to 4.00')); });
  j.qs.forEach(q => { const v = d.ans[q.id] ?? ''; r(2, 'q_' + q.id, String(v).trim() && (q.type !== 'num' || /^\d{1,2}$/.test(v)), q.type === 'num' ? t('Enter a number') : t('Required')); });
  const mn = +d.sal.min, mx = +d.sal.max;
  r(2, 'smin', d.sal.min !== '' && mn > 0 && mn < 200, t('In millions, e.g. 9.5')); r(2, 'smax', d.sal.max !== '' && mx > 0 && mx < 200, t('In millions, e.g. 9.5'));
  if (mn > 0 && mx > 0 && mn > mx) E[2].smax = t('Must be at least the lower number');
  r(2, 'notice', d.notice, t('Required'));
  if (j.loc && d.city.trim() && d.city.trim().toLowerCase() !== j.loc.toLowerCase()) r(2, 'reloc', d.reloc, t('Required'));
  r(2, 'mode', d.mode, t('Required'));
  r(3, 'src', d.src, t('Required')); r(3, 'consent', d.consent, t('Tick to continue'));
  return E;
};
const wizard = jid => {
  const j = J(jid); if (!j || j.status !== 'open') return jobView(jid);
  const d = S.draft, E = validate(d), st = d.step, e = k => d.tried[st] ? E[st][k] : '';
  const steps = STEPS.map((s, i) => { const bad = d.tried[i] && Object.keys(E[i]).length, done = d.tried[i] && !bad; return `<button type="button" data-step="${i}" class="${bad ? 'bad' : done ? 'done' : ''}" ${i === st ? 'aria-current="step"' : ''}><span class="sn">${done ? I.ok : i + 1}</span><span class="sl">${esc(t(s))}</span></button>`; }).join('');
  const far = d.city.trim() && d.city.trim().toLowerCase() !== j.loc.toLowerCase();
  let body = '';
  if (st === 0) body = `<div class="note a">${I.info}<span>${t('Demo: this form is prefilled with a sample applicant, so you can just press Next. Clear any field to see validation.')}</span></div>
    ${upl('cv', t('CV'), d.cv, e('cv'), 'data-up', 1)}
    ${d.cv ? `<div class="row wrap"><button type="button" class="btn sm q" id="parse">${t('Fill experience from CV')}</button>${d.parsed ? `<span class="s muted">${t('Read from your CV')} <span class="badge">${t('Demo')}</span> · ${t('check it in the next step')}</span>` : ''}</div>` : ''}
    <div class="g2">${fld('name', t('Full name'), d.name, { req: 1, err: e('name'), ac: 'name' })}${fld('city', t('City you live in'), d.city, { req: 1, err: e('city'), ac: 'address-level2' })}</div>
    <div class="g2">${fld('email', t('Email'), d.email, { req: 1, err: e('email'), type: 'email', ac: 'email' })}${fld('phone', t('Mobile / WhatsApp'), d.phone, { req: 1, err: e('phone'), type: 'tel', ac: 'tel', hint: t('We send interview invites here.') })}</div>
    <details class="note"><summary class="strong" style="cursor:pointer">${t('Why we don’t ask for your religion, photo or age')}</summary><p class="s" style="margin-top:8px">${t('We never ask for religion, ethnicity, marital status, a photo, height, weight or date of birth when you apply. They say nothing about how well you will do the job and can lead to unfair decisions. If you get an offer, we ask for the few details payroll and BPJS need.')}</p></details>`;
  if (st === 1) body = `<div class="head"><h3>${t('Work experience')}</h3><span class="s"><span class="muted">${t('Total')}</span> <span class="num strong" id="yrs">${yrs(d.exp)}</span> <span class="muted">${t('years')}</span></span></div>
    ${d.exp.length ? '' : `<p class="s muted">${t('No work experience yet? That is fine for internships. Add your education below.')}</p>`}
    ${d.exp.map((x, i) => `<div class="rep"><div class="head"><span class="strong">${esc(x.role || t('Job') + ' ' + (i + 1))}</span><button type="button" class="btn sm q" data-rmx="${i}">${t('Remove')}</button></div>
      <div class="g2">${fld(`exp.${i}.co`, t('Company'), x.co, { req: 1, err: e('co' + i) })}${fld(`exp.${i}.role`, t('Job title'), x.role, { req: 1, err: e('ro' + i) })}</div>
      <div class="g2">${fld(`exp.${i}.from`, t('From'), x.from, { req: 1, err: e('fr' + i), type: 'month' })}${fld(`exp.${i}.to`, t('To'), x.to, { err: e('to' + i), type: 'month', hint: t('Leave empty if you work here now') })}</div></div>`).join('')}
    <div><button type="button" class="btn sm q" id="addx">${I.plus}${t('Add job')}</button></div>
    <h3>${t('Education')}</h3>${e('edu') ? `<span class="em s d-t strong">${e('edu')}</span>` : ''}
    ${d.edu.map((x, i) => `<div class="rep"><div class="head"><span class="strong">${esc(x.sch || t('School') + ' ' + (i + 1))}</span>${d.edu.length > 1 ? `<button type="button" class="btn sm q" data-rme="${i}">${t('Remove')}</button>` : ''}</div>
      <div class="g2">${fld(`edu.${i}.lvl`, t('Level'), x.lvl, { req: 1, err: e('el' + i), select: EDU })}${fld(`edu.${i}.sch`, t('School or university'), x.sch, { req: 1, err: e('es' + i) })}</div>
      <div class="g3">${fld(`edu.${i}.major`, t('Major'), x.major, { opt: 1 })}${fld(`edu.${i}.yr`, t('Graduation year'), x.yr, { req: 1, err: e('ey' + i), im: 'numeric' })}${fld(`edu.${i}.gpa`, t('GPA'), x.gpa, { opt: 1, err: e('eg' + i), im: 'decimal' })}</div></div>`).join('')}
    <div><button type="button" class="btn sm q" id="adde">${I.plus}${t('Add education')}</button></div>`;
  if (st === 2) body = `${j.qs.length ? `<h3>${t('Questions from the hiring team')}</h3>${j.qs.map(q => { const v = d.ans[q.id] ?? '', er = e('q_' + q.id); return q.type === 'yn' ? `<div class="field ${er ? 'err' : ''}"><span class="req">${esc(L(q.q))}</span>${sg('data-ans', v, [['yes', t('Yes')], ['no', t('No')]], q.id)}${er ? `<span class="em">${er}</span>` : ''}</div>` : fld('ans.' + q.id, L(q.q), v, { req: 1, err: er, area: q.type === 'txt', im: q.type === 'num' ? 'numeric' : '' }); }).join('')}` : ''}
    <h3>${t('Salary & availability')}</h3><p class="s muted">${t('This job pays')} <span class="num strong">${rng(j.min, j.max)}</span> ${t('gross per month')}.</p>
    <div class="g3">${fld('sal.min', t('Expected salary, from'), d.sal.min, { req: 1, err: e('smin'), im: 'decimal', hint: t('Million Rp per month') })}${fld('sal.max', t('Expected salary, to'), d.sal.max, { req: 1, err: e('smax'), im: 'decimal', hint: t('Million Rp per month') })}${fld('sal.cur', t('Current salary'), d.sal.cur, { opt: 1, im: 'decimal', hint: t('Million Rp per month') })}</div>
    ${fld('notice', t('When could you start?'), d.notice, { req: 1, err: e('notice'), select: NOTICE.map(n => [n, t(n)]), hint: t('Your notice period') })}
    ${far ? `<div class="field ${e('reloc') ? 'err' : ''}"><span class="req">${t('This job is in')} ${esc(j.loc)}. ${t('Would you relocate?')}</span>${sg('data-dv', d.reloc, [['yes', t('Yes')], ['no', t('No')]], 'reloc')}${e('reloc') ? `<span class="em">${e('reloc')}</span>` : ''}</div>` : ''}
    <div class="field ${e('mode') ? 'err' : ''}"><span class="req">${t('This job is')} ${esc(t(j.mode).toLowerCase())}. ${t('Does that work for you?')}</span>${sg('data-dv', d.mode, [['yes', t('Yes')], ['no', t('No')]], 'mode')}${e('mode') ? `<span class="em">${e('mode')}</span>` : ''}</div>
    <div class="g2">${fld('li', 'LinkedIn', d.li, { opt: 1, type: 'url' })}${fld('pf', t('Portfolio or GitHub'), d.pf, { opt: 1, type: 'url' })}</div>`;
  if (st === 3) {
    const all = validate(d), bad = all.slice(0, 3).map((x, i) => [i, Object.values(x)]).filter(x => x[1].length);
    body = `<section class="card" style="background:var(--canvas);border:1px solid var(--line2)"><h3>${t('Before you submit')}</h3>${bad.length ? bad.map(([i, m]) => `<div class="row wrap"><span class="d-t strong">${m.length} ${t('items to fix')}</span><span>${t('Step')} ${i + 1} · ${esc(t(STEPS[i]))}</span><button type="button" class="link" data-step="${i}">${t('Go to step')} ${i + 1}</button></div>`).join('') : `<div class="row ok-t strong">${I.ok}${t('Everything is complete.')}</div>`}
    <dl class="dl s"><dt>${t('Job')}</dt><dd class="strong">${esc(j.title)} · ${esc(j.loc)}</dd><dt>${t('Name')}</dt><dd>${esc(d.name)}</dd><dt>${t('Contact')}</dt><dd>${esc(d.email)} · <span class="num">${esc(d.phone)}</span></dd><dt>CV</dt><dd>${esc(d.cv?.name || '—')}</dd><dt>${t('Experience')}</dt><dd><span class="num">${yrs(d.exp)}</span> ${t('years')} · ${d.exp.map(x => esc(x.role)).join(', ') || '—'}</dd><dt>${t('Education')}</dt><dd>${d.edu.map(x => `${esc(x.lvl)} ${esc(x.sch)}`).join(', ')}</dd><dt>${t('Expected salary')}</dt><dd class="num">Rp ${esc(d.sal.min)}–${esc(d.sal.max)} ${S.lang === 'id' ? 'jt' : 'M'}</dd><dt>${t('Start')}</dt><dd>${esc(t(d.notice))}</dd></dl></section>
    ${fld('src', t('How did you hear about this job?'), d.src, { req: 1, err: e('src'), select: SOURCES.filter(s => s !== 'Talent pool').map(s => [s, t(s)]) })}
    <label class="chk"><input type="checkbox" data-ck="consent" ${d.consent ? 'checked' : ''}><span><b>${t('Personal data consent')}.</b> ${t('I agree that Kalandra processes the personal data in this application to assess me for this job, under Law 27/2022 on Personal Data Protection. If I am not hired, my data is deleted after 6 months unless I join the talent pool. I can ask for access, correction or deletion at privacy@kalandra.co.id.')}${e('consent') ? `<br><span class="d-t strong s">${e('consent')}</span>` : ''}</span></label>
    <label class="chk"><input type="checkbox" data-ck="pool" ${d.pool ? 'checked' : ''}><span><b>${t('Talent pool')}</b> <span class="hint muted">(${t('optional')})</span>. ${t('Keep my profile for 2 years so Kalandra can contact me about other jobs. I can withdraw this at any time.')}</span></label>`;
  }
  return `<div class="title"><div class="col" style="gap:6px"><a class="link s" href="#job-${jid}">← ${esc(j.title)}</a><span class="over">${t('Step')} ${st + 1} ${t('of')} 4</span><h1>${esc(t(STEPS[st]))}</h1></div></div>
  <div class="wz"><nav class="steps" aria-label="${t('Steps')}">${steps}</nav><form class="wzf" id="wzf" novalidate>${body}
  <div class="wzb">${st ? `<button type="button" class="btn q" id="prev">${t('Back')}</button>` : ''}<span class="grow muted s dsk" id="saved">${t('Saved')}</span>${st < 3 ? `<button type="submit" class="btn">${t('Next')}</button>` : `<button type="submit" class="btn">${t('Submit application')}</button>`}</div></form></div>`;
};
const submitApp = () => {
  const d = S.draft, j = J(d.job), n = ++S.seq;
  let c = C('me');
  const data = { name: d.name.trim(), email: d.email.trim(), phone: d.phone.trim(), city: d.city.trim(), edu: JSON.parse(JSON.stringify(d.edu)), exp: JSON.parse(JSON.stringify(d.exp)), links: { li: d.li, pf: d.pf }, pool: d.pool };
  if (c) Object.assign(c, data); else S.cands.push(c = { id: 'me', since: iso(TODAY), ...data });
  const a = { id: 'n' + n, no: `APP-2612-${String(n).padStart(4, '0')}`, cand: 'me', job: j.id, stage: 'applied', reach: 0, applied: iso(TODAY), since: iso(TODAY), src: d.src, ans: { ...d.ans }, exp: { min: +d.sal.min * 1e6, max: +d.sal.max * 1e6, cur: d.sal.cur ? +d.sal.cur * 1e6 : '', notice: d.notice, reloc: d.city.trim().toLowerCase() === j.loc.toLowerCase() ? 'n/a' : d.reloc, mode: d.mode }, notes: [], hist: [{ t: iso(TODAY), st: 'applied', who: c.name }], reason: '', cv: d.cv };
  S.apps.push(a); d.job = ''; d.step = 0; d.tried = {}; S.as = 'new'; save();
  toast(`${t('Application sent')} · ${a.no}`); go('mine');
};

/* ---------- candidate: my applications ---------- */
const mine = () => {
  const c = C(myCid()), apps = c ? S.apps.filter(a => a.cand === c.id).sort((a, b) => a.applied < b.applied ? 1 : -1) : [];
  if (!apps.length) { const dj = J(S.draft.job); return `<div class="title"><h1>${t('My applications')}</h1></div><div class="empty card"><p>${t('You have not applied yet.')}</p><div class="row wrap">${dj ? `<a class="btn" href="#apply-${dj.id}">${t('Continue your application')}: ${esc(dj.title)}</a>` : ''}<a class="btn ${dj ? 'q' : ''}" href="#careers">${t('See open jobs')}</a></div></div>`; }
  return `<div class="title"><div class="col" style="gap:6px"><span class="over">${t('My applications')}</span><h1>${esc(c.name)}</h1><span class="s muted">${esc(c.email)}</span></div><a class="btn q" href="#careers">${t('See open jobs')}</a></div>${apps.map(appCard).join('')}`;
};
const appCard = a => {
  const j = J(a.job), o = offerOf(a.id), iv = openInt(a.id);
  let extra = '';
  if (iv?.st === 'proposed') extra += `<form class="col" id="pk-${iv.id}" data-pick="${iv.id}" novalidate><h3>${t('Pick a time for your')} ${esc(t(STAGE[iv.kind].n))}</h3><p class="s muted">${esc(t(iv.mode))} · ${t('with')} ${iv.who.map(w => esc(who(w))).join(', ')} · 60 ${t('min')}</p>
    ${iv.slots.map((s, i) => `<label class="slot"><input type="radio" name="slot" value="${i}" ${i ? '' : 'checked'}><span>${slotTxt(s)}</span></label>`).join('')}
    <div class="row wrap"><button class="btn">${t('Confirm this time')}</button><span class="s muted">${t('None of these work? Reply to our email and we will find another time.')}</span></div></form>`;
  if (iv?.st === 'confirmed') extra += `<div class="note a">${I.info}<div class="grow"><div class="strong">${esc(t(STAGE[iv.kind].n))} · ${slotTxt(iv)}</div><div class="s">${esc(t(iv.mode))} · ${t('with')} ${iv.who.map(w => esc(who(w))).join(', ')}</div></div><button class="btn sm q" data-resch="${iv.id}">${t('Reschedule')}</button></div>`;
  if (o && o.st === 'sent') extra += `<section class="card offer" style="background:var(--canvas)"><div class="head"><h2>${t('Your offer')}</h2><span class="badge st-orange"><i></i>${t('Reply by')} ${fD(o.exp)}</span></div>
    <span class="big">${rpF(o.sal)}</span><span class="s muted">${t('Gross per month')}</span>
    <dl class="dl s"><dt>${t('Position')}</dt><dd class="strong">${esc(j.title)}</dd><dt>${t('Location')}</dt><dd>${esc(j.loc)}</dd><dt>${t('Contract')}</dt><dd>${esc(t(o.contract))}</dd><dt>${t('Start date')}</dt><dd>${fD(o.start)}</dd><dt>${t('Benefits')}</dt><dd>${BENEFITS.map(b => esc(t(b))).join(' · ')}</dd></dl>
    <div class="row wrap"><button class="btn" data-acc="${o.id}">${t('Accept offer')}</button><button class="btn dg" data-dec="${o.id}">${t('Decline')}</button></div></section>`;
  if (a.stage === 'hired') extra += a.onb ? `<div class="note ok">${I.ok}<span>${t('Joining details received')} ${fD(a.onb.done)}. ${t('See you on')} ${fD(o?.start)}.</span></div>` : `<div class="note a">${I.info}<div class="grow"><div class="strong">${t('One last step')}</div><span class="s">${t('We need a few details for your contract, payroll and BPJS.')}</span></div><a class="btn sm" href="#onboard-${a.id}">${t('Complete joining details')}</a></div>`;
  if (a.stage === 'rejected') extra += `<div class="note">${I.info}<span>${t('Thank you for applying. We have decided to move forward with other candidates this time.')} ${t(NEXT.rejected)}</span></div>`;
  return `<section class="card"><div class="head"><div class="col" style="gap:4px"><a class="lk" href="#job-${j.id}" style="font-size:18px">${esc(j.title)}</a><span class="s muted"><span class="num">${esc(a.no)}</span> · ${esc(j.loc)} · ${t('Applied')} ${fD(a.applied)}</span></div>${stB(a.stage, 1)}</div>
  <div class="g2" style="align-items:start"><div>${ctl(a)}</div><div class="col first">${active(a) || a.stage === 'hired' ? `<p>${t(NEXT[a.stage])}</p>` : a.stage === 'withdrawn' ? `<p class="muted">${t(NEXT.withdrawn)}</p>` : ''}${extra}
  ${active(a) && !(o && o.st === 'accepted') ? `<div><button class="btn sm dg" data-wd="${a.id}">${t('Withdraw application')}</button></div>` : ''}</div></div></section>`;
};
const statusPage = () => {
  const ex = A('a1'), r = S.tq?.done ? S.apps.find(a => a.no.toUpperCase() === S.tq.no.trim().toUpperCase() && C(a.cand)?.email.toLowerCase() === S.tq.mail.trim().toLowerCase()) : null;
  return `<div class="title"><h1>${t('Check status')}</h1></div><section class="card" style="max-width:680px"><h2>${t('Find your application')}</h2><p class="s muted">${t('No account needed. Use the application number from your confirmation email.')}</p>
  <form id="stf" class="col" novalidate><div class="g2">${fld('t_no', t('Application number'), S.tq?.no || '', { ph: 'APP-2612-0101', attr: 'data-tq' })}${fld('t_mail', t('Email used to apply'), S.tq?.mail || '', { type: 'email', attr: 'data-tq' })}</div><div><button class="btn">${t('Find')}</button></div></form>
  <p class="demo">${t('Try')} <span class="num">${esc(ex.no)}</span> ${t('with')} ${esc(C(ex.cand).email)}</p>
  ${S.tq?.done ? r ? `<div class="col"><div class="row wrap"><span class="strong">${esc(J(r.job).title)}</span>${stB(r.stage, 1)}</div>${ctl(r)}<p class="s">${t(NEXT[r.stage])}</p></div>` : `<div class="note d">${I.warn}<span>${t('No application matches that number and email.')}</span></div>` : ''}</section>`;
};

/* ---------- candidate: onboarding (only after accepting) ---------- */
const ODOCS = [['ktp', 'KTP (ID card)', 1], ['npwpc', 'NPWP card', 0], ['ijazah', 'Diploma and transcript', 1], ['skck', 'Police record (SKCK)', 1], ['sehat', 'Health certificate', 1], ['paklaring', 'Reference letter from last employer', 0]];
const onbDraft = a => S.onbD[a.id] ||= { nik: '3174052304940003', npwp: '', marital: 'TK', dep: '0', bpjsk: '', bpjstk: '', bank: 'BCA', acct: '5270198834', holder: C(a.cand).name, ec: { name: 'Sri Wahyuni', rel: 'Parent', phone: '0813 2210 9987' }, files: { ktp: { name: 'KTP.jpg', size: 380 }, ijazah: { name: 'Ijazah_Transkrip.pdf', size: 1220 }, skck: { name: 'SKCK_2026.pdf', size: 540 }, sehat: { name: 'Surat_Sehat.pdf', size: 310 } }, tried: false };
const valOnb = o => { const E = {}; if (!/^\d{16}$/.test(digitsOf(o.nik))) E.nik = t('Must be 16 digits'); if (o.npwp && !/^\d{15,16}$/.test(digitsOf(o.npwp))) E.npwp = t('15 or 16 digits'); if (!o.marital) E.marital = t('Required');
  if (o.bpjsk && !/^\d{13}$/.test(digitsOf(o.bpjsk))) E.bpjsk = t('Must be 13 digits'); if (o.bpjstk && !/^\d{11}$/.test(digitsOf(o.bpjstk))) E.bpjstk = t('Must be 11 digits');
  if (!o.bank) E.bank = t('Required'); if (!/^\d{8,16}$/.test(digitsOf(o.acct))) E.acct = t('8 to 16 digits'); if (!o.holder.trim()) E.holder = t('Required');
  if (!o.ec.name.trim()) E.ecn = t('Required'); if (!o.ec.rel.trim()) E.ecr = t('Required'); if (!rePhone.test(digitsOf(o.ec.phone))) E.ecp = t('Enter an Indonesian mobile number, e.g. 0812…');
  ODOCS.filter(x => x[2]).forEach(([k]) => { if (!o.files[k]) E['f_' + k] = t('Upload this document'); }); return E; };
const onboard = aid => {
  const a = A(aid), o = a && offerOf(aid);
  if (!a || a.stage !== 'hired' || o?.st !== 'accepted') return `<div class="empty card"><p>${t('Joining details open after you accept an offer.')}</p><a class="btn" href="#mine">${t('My applications')}</a></div>`;
  if (a.onb) return `<div class="title"><h1>${t('Joining details')}</h1></div><div class="note ok">${I.ok}<span>${t('Joining details received')} ${fD(a.onb.done)}. ${t('See you on')} ${fD(o.start)}.</span></div><a class="btn q" href="#mine">${t('My applications')}</a>`;
  const x = onbDraft(a), E = valOnb(x), e = k => x.tried ? E[k] : '', c = C(a.cand);
  const hw = x.holder.trim() && x.holder.trim().toLowerCase() !== c.name.toLowerCase() ? t('Salary is only paid to an account in your own name.') : '';
  return `<div class="title"><div class="col" style="gap:6px"><a class="link s" href="#mine">← ${t('My applications')}</a><span class="over">${esc(J(a.job).title)} · ${t('Start date')} ${fD(o.start)}</span><h1>${t('Joining details')}</h1></div></div>
  <form id="onf" class="col" style="gap:18px;max-width:860px" novalidate><div class="note a">${I.info}<span>${t('We ask for these only now, after you accepted, because payroll tax (PTKP), BPJS and your salary account need them. Only HR payroll can see this page. Prefilled for the demo.')}</span></div>
  <section class="card"><h2>${t('Identity & tax')}</h2><div class="g2">${fld('nik', 'NIK', x.nik, { req: 1, err: e('nik'), im: 'numeric', attr: 'data-o', hint: t('16 digits, on your KTP') })}${fld('npwp', 'NPWP', x.npwp, { opt: 1, err: e('npwp'), im: 'numeric', attr: 'data-o', hint: t('Since 2024 your NIK works as NPWP') })}</div>
  <div class="g2">${fld('marital', t('Marital status (for PTKP)'), x.marital, { req: 1, err: e('marital'), attr: 'data-o', select: [['TK', t('Single')], ['K', t('Married')]] })}${fld('dep', t('Dependants'), x.dep, { attr: 'data-o', select: ['0', '1', '2', '3'], hint: t('Children or family you support, up to 3') })}</div>
  <p class="s">${t('Your PTKP status')}: <span class="num strong" id="ptkp">${esc(x.marital || 'TK')}/${esc(x.dep || '0')}</span></p></section>
  <section class="card"><h2>BPJS</h2><p class="s muted">${t('Leave empty if you do not have one yet. We will register you.')}</p><div class="g2">${fld('bpjsk', 'BPJS Kesehatan', x.bpjsk, { opt: 1, err: e('bpjsk'), im: 'numeric', attr: 'data-o' })}${fld('bpjstk', 'BPJS Ketenagakerjaan', x.bpjstk, { opt: 1, err: e('bpjstk'), im: 'numeric', attr: 'data-o' })}</div></section>
  <section class="card"><h2>${t('Salary account')}</h2><div class="g3">${fld('bank', t('Bank'), x.bank, { req: 1, err: e('bank'), select: BANKS, attr: 'data-o' })}${fld('acct', t('Account number'), x.acct, { req: 1, err: e('acct'), im: 'numeric', attr: 'data-o' })}${fld('holder', t('Account holder name'), x.holder, { req: 1, err: e('holder'), attr: 'data-o', warn: hw })}</div></section>
  <section class="card"><h2>${t('Emergency contact')}</h2><div class="g3">${fld('ec.name', t('Name'), x.ec.name, { req: 1, err: e('ecn'), attr: 'data-o' })}${fld('ec.rel', t('Relationship'), x.ec.rel, { req: 1, err: e('ecr'), attr: 'data-o' })}${fld('ec.phone', t('Mobile'), x.ec.phone, { req: 1, err: e('ecp'), type: 'tel', attr: 'data-o' })}</div></section>
  <section class="card"><h2>${t('Documents')}</h2>${ODOCS.map(([k, l, r]) => upl(k, t(l), x.files[k], e('f_' + k), 'data-ou', r)).join('')}</section>
  <div class="wzb"><span class="grow"></span><button class="btn">${t('Send joining details')}</button></div></form>`;
};

/* ---------- recruiter: dashboard ---------- */
const attention = () => {
  const out = [];
  S.apps.forEach(a => {
    const j = J(a.job);
    if (waiting(a)) out.push({ a, k: 'Waiting > 3 days', c: 'orange', x: `${esc(j.title)} · ${days(a.since)} ${t('days in')} ${esc(t(STAGE[a.stage].n))}` });
    if (active(a) && ['applied', 'screen'].includes(a.stage) && koFail(j, a.ans).length) out.push({ a, k: 'Knockout answer', c: 'red', x: koFail(j, a.ans).map(q => esc(L(q.q))).join(' · ') });
    intsOf(a.id).filter(i => i.st === 'done' && !i.cards.length).forEach(i => out.push({ a, k: 'No scorecard', c: 'orange', x: `${esc(t(STAGE[i.kind].n))} · ${fD(i.d)} · ${i.who.map(w => esc(who(w))).join(', ')}` }));
    const o = offerOf(a.id);
    if (o?.st === 'draft') out.push({ a, k: 'Offer needs approval', c: 'purple', x: `${t('Waiting for')} ${[j.hm, HR_HEAD].filter(w => !o.ap.some(p => p.who === w)).map(w => esc(who(w))).join(', ')}` });
    if (o?.st === 'sent' && dTo(o.exp) <= 7) out.push({ a, k: 'Offer expiring', c: 'red', x: `${t('Reply by')} ${fD(o.exp)} · ${dTo(o.exp)} ${t('days left')}` });
  });
  return out;
};
const dash = () => {
  const ap = S.apps, open = openJobs();
  const newW = ap.filter(a => days(a.applied) <= 7).length, intW = S.ints.filter(inWeek).length, offers = S.offers.filter(o => o.st === 'sent' || o.st === 'draft').length;
  const hired = ap.filter(a => a.stage === 'hired').map(a => days(a.applied) - days(a.hist.find(h => h.st === 'hired')?.t || a.since));
  const tth = hired.length ? Math.round(hired.reduce((x, y) => x + y, 0) / hired.length) : '—';
  const acc = S.offers.filter(o => o.st === 'accepted').length, dec = S.offers.filter(o => o.st === 'declined').length, rate = acc + dec ? Math.round(acc / (acc + dec) * 100) + '%' : '—';
  const funnel = STAGES.map((s, i) => ({ l: t(STAGE[s].n), n: ap.filter(a => a.reach >= i).length, href: 'apps-stage-' + s, c: `var(--h-${STAGE[s].h})`, x: `${ap.filter(a => a.stage === s).length} ${t('now')}` }));
  const src = SOURCES.map((s, i) => { const xs = ap.filter(a => a.src === s), iv = xs.filter(a => a.reach >= 2).length; return { l: t(s), n: xs.length, href: 'apps-src-' + i, x: xs.length ? `${Math.round(iv / xs.length * 100)}% ${t('reach interview')}` : '' }; }).filter(r => r.n).sort((a, b) => b.n - a.n);
  const aging = open.map(j => ({ l: j.title, n: days(j.posted), href: 'pipe-' + j.id, c: days(j.posted) > 45 ? 'var(--h-red)' : days(j.posted) > 30 ? 'var(--h-orange)' : 'var(--accent-g)', x: `${ap.filter(a => a.job === j.id && active(a)).length} ${t('active applicants')}` })).sort((a, b) => b.n - a.n);
  const att = attention(), me = staff(ME_STAFF);
  return `<div class="title"><div class="col" style="gap:6px"><span class="over">${fD(iso(TODAY))}</span><h1>${t('Good afternoon')}, ${esc(me.name.split(' ')[0])}</h1></div><p class="demo">${t('Demo data. Fictional company, people and candidates.')}</p></div>
  <div class="kpis">${kpiBox(open.length, t('Open jobs'), '', 'jobs')}${kpiBox(newW, t('New applicants this week'), '', 'apps-new')}${kpiBox(intW, t('Interviews this week'), '', 'apps-int')}${kpiBox(offers, t('Offers out'), '', 'apps-offer')}${kpiBox(tth, t('Avg. days to hire'), '', 'apps-hired')}${kpiBox(rate, t('Offer acceptance'), `${acc}/${acc + dec}`, 'apps-hired')}</div>
  <div class="g2" style="align-items:start"><section class="card"><div class="head"><h2>${t('Needs your attention')}</h2><span class="num muted">${att.length}</span></div>${att.length ? `<div class="col" style="gap:0">${att.map(x => `<a class="bar att" style="grid-template-columns:205px minmax(0,1fr);min-height:52px" href="#app-${x.a.id}"><span><span class="badge st-${x.c}"><i></i>${esc(t(x.k))}</span></span><span><span class="strong">${esc(C(x.a.cand).name)}</span><br><span class="s muted">${x.x}</span></span></a>`).join('')}</div>` : `<div class="empty"><span class="ok-t">${I.ok}</span>${t('Nothing waiting. Nice.')}</div>`}</section>
  <div class="col" style="gap:15px"><section class="card"><div class="head"><h2>${t('Funnel')}</h2><span class="s muted">${t('Applicants who reached each stage')}</span></div>${barRows(funnel, Math.max(...funnel.map(f => f.n), 1))}</section>
  <section class="card"><h2>${t('Source effectiveness')}</h2>${barRows(src, Math.max(...src.map(f => f.n), 1))}</section>
  <section class="card"><div class="head"><h2>${t('Aging jobs')}</h2><span class="s muted">${t('Days open')}</span></div>${barRows(aging, Math.max(...aging.map(f => f.n), 1))}</section></div></div>`;
};

/* ---------- recruiter: candidates list ---------- */
let af = 'active', aq = '';
const AF = () => [['active', 'Active', active], ['new', 'New this week', a => days(a.applied) <= 7], ['wait', 'Waiting > 3 days', waiting], ['int', 'Interviews this week', a => intsOf(a.id).some(inWeek)], ['offer', 'Offers', a => a.stage === 'offer'], ['hired', 'Hired', a => a.stage === 'hired'], ['exit', 'Rejected & withdrawn', a => ['rejected', 'withdrawn'].includes(a.stage)], ['all', 'All', () => 1]];
const appsList = () => {
  let F = AF(), extra = '';
  if (af.startsWith('stage-')) { const s = af.slice(6); F.push([af, STAGE[s]?.n || s, a => a.stage === s]); }
  if (af.startsWith('src-')) { const s = SOURCES[+af.slice(4)]; F.push([af, s, a => a.src === s]); }
  if (af.startsWith('job-')) { const j = J(af.slice(4)); F.push([af, j?.title || af, a => a.job === j?.id]); }
  const fn = (F.find(f => f[0] === af) || F[0])[2], q = aq.toLowerCase();
  const rows = S.apps.filter(fn).filter(a => { const c = C(a.cand); return !q || (c.name + c.email + a.no + J(a.job).title).toLowerCase().includes(q); }).sort((a, b) => a.since < b.since ? -1 : 1);
  return `<div class="title"><h1>${t('Candidates')}</h1><input class="search" id="aq" type="search" placeholder="${t('Search name, email, job or number')}" aria-label="${t('Search name, email, job or number')}" value="${esc(aq)}"></div>
  <div class="chips">${F.map(([k, l, f]) => `<button class="chip" data-af="${k}" aria-pressed="${af === k}">${esc(t(l))}<span class="n">${S.apps.filter(f).length}</span></button>`).join('')}</div>${extra}
  <section class="card" style="padding:10px 15px">${rows.length ? `<div class="scroll"><table class="tbl stk"><thead><tr><th>${t('Candidate')}</th><th>${t('Job')}</th><th>${t('Stage')}</th><th>${t('In stage')}</th><th>${t('Source')}</th><th>${t('Score')}</th><th>${t('Flags')}</th></tr></thead><tbody>${rows.map(appRow).join('')}</tbody></table></div>` : `<div class="empty"><p>${t('No candidates match these filters.')}</p><button class="btn sm q" id="aclr">${t('Clear filters')}</button></div>`}</section>`;
};
const flags = a => { const j = J(a.job), c = C(a.cand), f = []; if (koFail(j, a.ans).length) f.push(['red', 'Knockout']); if (dups(c).length) f.push(['orange', 'Duplicate']); if (noCard(a.id)) f.push(['orange', 'No scorecard']); if (waiting(a)) f.push(['orange', 'Waiting']); return f.map(([h, l]) => `<span class="badge st-${h}"><i></i>${t(l)}</span>`).join(' '); };
const appRow = a => { const c = C(a.cand), j = J(a.job); return `<tr class="hov" data-go="app-${a.id}"><td data-l="${t('Candidate')}"><button class="lk" data-go="app-${a.id}">${esc(c.name)}</button><div class="s muted num">${esc(a.no)}</div></td><td data-l="${t('Job')}"><button class="lk s" data-go="pipe-${j.id}">${esc(j.title)}</button><div class="s muted">${esc(j.loc)}</div></td><td data-l="${t('Stage')}">${stB(a.stage)}</td><td data-l="${t('In stage')}" class="num ${waiting(a) ? 'w-t strong' : ''}">${days(a.since)} ${t('d')}</td><td data-l="${t('Source')}" class="s">${esc(t(a.src))}</td><td data-l="${t('Score')}" class="num">${avgSc(a.id)}</td><td data-l="${t('Flags')}">${flags(a)}</td></tr>`; };

/* ---------- recruiter: jobs ---------- */
let jf = 'open';
const jobsList = () => {
  const F = [['open', 'Open'], ['draft', 'Draft'], ['closed', 'Closed'], ['all', 'All']], rows = S.jobs.filter(j => jf === 'all' || j.status === jf);
  const JST = { open: ['green', 'Open'], draft: ['grey', 'Draft'], closed: ['red', 'Closed'] };
  return `<div class="title"><h1>${t('Jobs')}</h1><a class="btn" href="#jobedit-new">${I.plus}${t('New job')}</a></div>
  <div class="chips">${F.map(([k, l]) => `<button class="chip" data-jf="${k}" aria-pressed="${jf === k}">${t(l)}<span class="n">${S.jobs.filter(j => k === 'all' || j.status === k).length}</span></button>`).join('')}</div>
  <section class="card" style="padding:10px 15px"><div class="scroll"><table class="tbl stk"><thead><tr><th>${t('Job')}</th><th>${t('Department')}</th><th>${t('Hiring manager')}</th><th>${t('Active applicants')}</th><th>${t('Days open')}</th><th>${t('Status')}</th><th></th></tr></thead><tbody>
  ${rows.map(j => { const n = S.apps.filter(a => a.job === j.id && active(a)).length; return `<tr class="hov" data-go="pipe-${j.id}"><td data-l="${t('Job')}"><button class="lk" data-go="pipe-${j.id}">${esc(j.title)}</button><div class="s muted">${esc(j.loc)} · ${esc(t(j.type))}</div></td><td data-l="${t('Department')}" class="s">${esc(deptN(j.dept))}</td><td data-l="${t('Hiring manager')}"><span class="row">${avt(j.hm)}<span class="s">${esc(who(j.hm))}</span></span></td><td data-l="${t('Active applicants')}"><button class="lk num" data-go="apps-job-${j.id}">${n}</button></td><td data-l="${t('Days open')}" class="num ${j.status === 'open' && days(j.posted) > 45 ? 'd-t strong' : ''}">${j.posted && j.status === 'open' ? days(j.posted) : '—'}</td><td data-l="${t('Status')}"><span class="badge st-${JST[j.status][0]}"><i></i>${t(JST[j.status][1])}</span></td><td><button class="btn sm q" data-go="jobedit-${j.id}">${t('Edit')}</button></td></tr>`; }).join('')}</tbody></table></div></section>`;
};
let ed = null;
const edLoad = id => {
  if (ed && ed.id === id) return;
  const j = J(id) || { id: 'new', title: '', dept: '', loc: 'Jakarta', type: 'Full-time', mode: 'On-site', min: '', max: '', status: 'draft', hm: '', rec: ME_STAFF, n: 1, resp: { en: [], id: [] }, req: { en: [], id: [] }, qs: [] };
  ed = { id, title: j.title, dept: j.dept, loc: j.loc, type: j.type, mode: j.mode, min: j.min ? String(j.min / 1e6) : '', max: j.max ? String(j.max / 1e6) : '', hm: j.hm, n: String(j.n), resp: L(j.resp).join('\n'), req: L(j.req).join('\n'), qs: j.qs.map(q => ({ id: q.id, txt: L(q.q), type: q.type, ko: q.ko, orig: q.q })), status: j.status, tried: false };
};
const valJob = e => { const E = {}; if (!e.title.trim()) E.title = t('Required'); if (!e.dept) E.dept = t('Required'); if (!e.hm) E.hm = t('Required'); if (!(+e.min > 0)) E.min = t('Required'); if (!(+e.max >= +e.min && +e.max > 0)) E.max = t('Must be at least the lower number'); if (!e.resp.trim()) E.resp = t('Required'); e.qs.forEach((q, i) => { if (!q.txt.trim()) E['q' + i] = t('Required'); }); return E; };
const jobEdit = id => {
  edLoad(id); const e = ed, E = valJob(e), er = k => e.tried ? E[k] : '';
  return `<div class="title"><div class="col" style="gap:6px"><a class="link s" href="#jobs">← ${t('Jobs')}</a><h1>${id === 'new' ? t('New job') : esc(e.title || t('Job'))}</h1></div>${id !== 'new' ? `<a class="btn q sm" href="#pipe-${id}">${t('Pipeline')}</a>` : ''}</div>
  <form id="jef" class="col" style="gap:18px;max-width:900px" novalidate><section class="card"><h2>${t('Basics')}</h2>
  ${fld('title', t('Job title'), e.title, { req: 1, err: er('title'), attr: 'data-e' })}
  <div class="g3">${fld('dept', t('Department'), e.dept, { req: 1, err: er('dept'), attr: 'data-e', select: DEPTS.map(d => [d.id, deptN(d.id)]) })}${fld('loc', t('Location'), e.loc, { req: 1, attr: 'data-e', select: LOCS })}${fld('hm', t('Hiring manager'), e.hm, { req: 1, err: er('hm'), attr: 'data-e', select: STAFF.map(s => [s.id, `${s.name} · ${t(s.role)}`]) })}</div>
  <div class="g3">${fld('type', t('Job type'), e.type, { attr: 'data-e', select: TYPES.map(x => [x, t(x)]) })}${fld('mode', t('Work mode'), e.mode, { attr: 'data-e', select: [['On-site', t('On-site')], ['Hybrid', t('Hybrid')]] })}${fld('n', t('Openings'), e.n, { attr: 'data-e', im: 'numeric' })}</div>
  <div class="g2">${fld('min', t('Salary from'), e.min, { req: 1, err: er('min'), attr: 'data-e', im: 'decimal', hint: t('Million Rp per month') })}${fld('max', t('Salary to'), e.max, { req: 1, err: er('max'), attr: 'data-e', im: 'decimal', hint: t('Million Rp per month') })}</div>
  <p class="s muted">${t('Salary ranges are always shown on the job page. Candidates apply more and drop out less when they see pay up front.')}</p></section>
  <section class="card"><h2>${t('Description')}</h2>${fld('resp', t('What you will do'), e.resp, { req: 1, area: 1, err: er('resp'), attr: 'data-e', hint: t('One point per line') })}${fld('req', t('What you bring'), e.req, { area: 1, attr: 'data-e', hint: t('One point per line') })}</section>
  <section class="card"><div class="head"><h2>${t('Screening questions')}</h2><button type="button" class="btn sm q" id="addq">${I.plus}${t('Add question')}</button></div><p class="s muted">${t('Knockout questions flag applicants who do not meet a must-have. They are flagged for review, never rejected automatically.')}</p>
  ${e.qs.length ? e.qs.map((q, i) => `<div class="rep">${fld(`qs.${i}.txt`, t('Question') + ' ' + (i + 1), q.txt, { req: 1, err: er('q' + i), attr: 'data-e' })}
    <div class="row wrap" style="align-items:flex-end">${fld(`qs.${i}.type`, t('Answer type'), q.type, { attr: 'data-e', select: [['yn', t('Yes / No')], ['num', t('Number')], ['txt', t('Short text')]] })}
    ${q.type !== 'txt' ? `<label class="chk" style="min-height:44px;align-items:center"><input type="checkbox" data-eko="${i}" ${q.ko != null ? 'checked' : ''}><span>${t('Knockout')}</span></label>` : ''}
    ${q.ko != null && q.type === 'yn' ? fld(`qs.${i}.ko`, t('Must answer'), q.ko, { attr: 'data-e', select: [['yes', t('Yes')], ['no', t('No')]] }) : ''}${q.ko != null && q.type === 'num' ? fld(`qs.${i}.ko`, t('At least'), q.ko, { attr: 'data-e', im: 'numeric' }) : ''}
    <span class="grow"></span><button type="button" class="btn sm q" data-qup="${i}" ${i ? '' : 'disabled'} aria-label="${t('Move up')}">↑</button><button type="button" class="btn sm dg" data-rmq="${i}">${t('Remove')}</button></div></div>`).join('') : `<p class="muted s">${t('No questions yet.')}</p>`}</section>
  <div class="wzb">${e.status === 'open' ? `<button type="button" class="btn dg" id="jclose">${t('Close job')}</button>` : ''}<span class="grow"></span><button type="button" class="btn q" id="jdraft">${e.status === 'open' ? t('Save') : t('Save draft')}</button>${e.status !== 'open' ? `<button class="btn">${t('Publish')}</button>` : ''}</div></form>`;
};
const saveJob = status => {
  const e = ed; e.tried = true; const E = valJob(e);
  if (Object.keys(E).length && status !== 'closed') { reR(); toast(t('Fix the highlighted fields')); return; }
  let j = J(e.id); const isNew = !j;
  if (isNew) { j = { id: 'j' + (S.jobs.length + 1 + S.seq), posted: '', rec: ME_STAFF, qs: [] }; S.jobs.push(j); }
  const lines = s => s.split('\n').map(x => x.trim()).filter(Boolean);
  const bi = (orig, txt) => L(orig || '') === txt ? orig : { en: txt, id: txt };
  const bl = (orig, txt) => orig && L(orig).join('\n') === txt ? orig : { en: lines(txt), id: lines(txt) };
  Object.assign(j, { title: e.title.trim(), dept: e.dept, loc: e.loc, type: e.type, mode: e.mode, min: +e.min * 1e6, max: +e.max * 1e6, hm: e.hm, n: +e.n || 1, resp: bl(j.resp, e.resp), req: bl(j.req, e.req), qs: e.qs.map((q, i) => ({ id: q.id || 'q' + (i + 1) + 'x' + S.seq, q: bi(q.orig, q.txt), type: q.type, ko: q.type === 'txt' ? null : q.ko })), status });
  if (status === 'open' && !j.posted) j.posted = iso(TODAY);
  S.seq++; ed = null; save(); toast(status === 'open' ? t('Job published') : status === 'closed' ? t('Job closed') : t('Saved')); go('jobs');
};

/* ---------- recruiter: pipeline ---------- */
let sel = new Set(), exits = false;
const pipe = jid => {
  const j = J(jid) || openJobs()[0]; S.pj = j.id;
  const ap = S.apps.filter(a => a.job === j.id), ex = ap.filter(a => !STAGES.includes(a.stage));
  const card = a => { const c = C(a.cand), i = STAGES.indexOf(a.stage), sc = avgSc(a.id), iv = openInt(a.id);
    return `<div class="kcard ${sel.has(a.id) ? 'sel' : ''}" draggable="true" data-drag="${a.id}"><div class="row"><input type="checkbox" data-sel="${a.id}" ${sel.has(a.id) ? 'checked' : ''} aria-label="${t('Select')} ${esc(c.name)}"><button class="lk grow" data-go="app-${a.id}" style="overflow-wrap:anywhere;line-height:1.25">${esc(c.name)}</button>${sc ? `<span class="num s strong">${sc}</span>` : ''}</div>
      <div class="s muted">${days(a.since)} ${t(days(a.since) === 1 ? 'day in stage' : 'days in stage')} · ${esc(t(a.src))}</div>${iv ? `<div class="s">${iv.st === 'confirmed' ? slotTxt(iv) : `<span class="w-t">${t('Waiting for candidate to pick a time')}</span>`}</div>` : ''}<div class="chips">${flags(a)}</div>
      <div class="row"><button class="ghost" style="width:36px;height:36px" data-mvb="${a.id}" data-to="${STAGES[i - 1] || ''}" ${i > 0 ? '' : 'disabled'} aria-label="${t('Move back')}">${I.l}</button><span class="grow"></span><button class="ghost" style="width:36px;height:36px" data-mvb="${a.id}" data-to="${STAGES[i + 1] || ''}" ${i < 6 ? '' : 'disabled'} aria-label="${t('Move forward')}">${I.r}</button></div></div>`; };
  const jobs = S.jobs.filter(x => x.status !== 'draft');
  return `<div class="title"><div class="col" style="gap:6px"><span class="over">${t('Pipeline')}</span>${ddw('pj', `<span class="strong" style="font-size:20px">${esc(j.title)}</span>`, jobs.map(x => `<button type="button" role="menuitemradio" aria-checked="${x.id === j.id}" data-pj="${x.id}"><span class="strong">${esc(x.title)}</span><small>${esc(x.loc)} · ${S.apps.filter(a => a.job === x.id && active(a)).length} ${t('active')}</small></button>`).join(''), 'l')}
    <span class="meta"><span>${I.pin} ${esc(j.loc)}</span><span>${t('Hiring manager')}: <button class="lk" data-go="apps-job-${j.id}">${esc(who(j.hm))}</button></span><span>${rng(j.min, j.max)}</span></span></div>
    <div class="row wrap"><a class="btn sm q" href="#jobedit-${j.id}">${t('Edit job')}</a>${j.status === 'open' ? `<a class="btn sm q" href="#job-${j.id}">${t('Public page')}</a>` : ''}</div></div>
  <div class="row wrap">${sel.size ? `<span class="strong">${sel.size} ${t('selected')}</span><button class="btn sm dg" id="bulkrej">${t('Reject selected')}</button><button class="btn sm q" id="selclr">${t('Clear')}</button>` : `<span class="s muted">${t('Drag cards between columns, or use the arrows. Tick cards to reject several at once.')}</span>`}<span class="grow"></span>
    <span class="knav row"><button class="ghost" id="kprev" aria-label="${t('Previous column')}">${I.l}</button><button class="ghost" id="knext" aria-label="${t('Next column')}">${I.r}</button></span></div>
  <div class="kb">${STAGES.map(s => { const xs = ap.filter(a => a.stage === s); return `<section class="kcol" data-col="${s}"><header><span class="row"><span class="badge st-${STAGE[s].h}"><i></i>${t(STAGE[s].n)}</span></span><span class="num">${xs.length}</span></header>${xs.map(card).join('') || `<p class="s muted" style="padding:4px">—</p>`}</section>`; }).join('')}</div>
  ${ex.length ? `<div><button class="btn sm q" id="exits">${exits ? t('Hide') : t('Show')} ${t('rejected & withdrawn')} <span class="num">${ex.length}</span></button></div>${exits ? `<section class="card" style="padding:10px 15px"><div class="scroll"><table class="tbl stk"><tbody>${ex.map(appRow).join('')}</tbody></table></div></section>` : ''}` : ''}`;
};
const TPL = () => S.lang === 'id' ? 'Yth. {name},\n\nTerima kasih telah melamar posisi {job} di Kalandra dan atas waktu yang Anda berikan. Setelah meninjau dengan saksama, kami memutuskan belum dapat melanjutkan lamaran Anda kali ini. Jika Anda bergabung di talent pool, kami akan menghubungi Anda untuk posisi yang cocok berikutnya.\n\nSalam hangat,\nTim People & Culture Kalandra'
  : 'Dear {name},\n\nThank you for applying for {job} at Kalandra and for the time you gave us. After careful review we have decided not to move forward with your application this time. If you joined our talent pool, we will contact you when a role fits.\n\nWarm regards,\nKalandra People & Culture';
const rejectDlg = ids => dlg(`<h2>${ids.length > 1 ? `${t('Reject')} ${ids.length} ${t('candidates')}` : `${t('Reject')} ${esc(C(A(ids[0]).cand).name)}`}</h2>
  ${fld('rr', t('Reason (internal)'), '', { req: 1, select: ['Experience below what the role needs', 'Salary expectation far above range', 'Knockout answer', 'Not available in time', 'Other candidates matched more closely'].map(x => [x, t(x)]) })}
  ${fld('rt', t('Email to the candidate'), TPL(), { area: 1, hint: t('{name} and {job} are filled in for each person. Sent 2 days after the decision, never on weekends.') })}
  <div class="row"><button class="btn dg">${t('Reject')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`, f => {
  const r = f.querySelector('#f-rr').value; if (errOn(f, '#f-rr', !r)) return false;
  snap(); ids.forEach(id => { const a = A(id); moveTo(a, 'rejected'); a.reason = r; }); sel.clear(); save(); toast(`${ids.length} ${t('rejected')} · ${t('emails queued')} (${t('Demo')})`, 1); reR();
});
const doMove = (a, st) => {
  if (!st || st === a.stage) return;
  if (st === 'hired' && offerOf(a.id)?.st !== 'accepted') { toast(t('Hire after the candidate accepts the offer.')); reR(); return; }
  snap(); moveTo(a, st); save(); toast(`${C(a.cand).name} → ${t(STAGE[st].n)}`, 1); reR();
};

/* ---------- recruiter: candidate profile ---------- */
const appView = id => {
  const a = A(id); if (!a) return `<div class="empty card"><p>${t('No candidates match these filters.')}</p></div>`;
  const c = C(a.cand), j = J(a.job), o = offerOf(id), ivs = intsOf(id), dp = dups(c), other = S.apps.filter(x => x.cand === c.id && x.id !== id);
  const kof = koFail(j, a.ans), i = STAGES.indexOf(a.stage), nxt = STAGES[i + 1];
  const mv = ddw('mv', t('Move to'), [...STAGES.filter(s => s !== a.stage).map(s => `<button type="button" role="menuitem" data-mv="${s}"><span class="strong">${t(STAGE[s].n)}</span></button>`), active(a) ? `<button type="button" role="menuitem" data-rej="${id}"><span class="strong d-t">${t('Reject')}</span></button>` : ''].join(''));
  const yr = yrs(c.exp), over = a.exp.max > j.max;
  let act = '';
  if (active(a)) {
    if (nxt && a.stage !== 'offer') act += `<button class="btn" data-mv="${nxt}">${t('Move to')} ${t(STAGE[nxt].n)}</button>`;
    if (['hr', 'test', 'user'].includes(a.stage) && !ivs.some(x => x.kind === a.stage && x.st !== 'cancelled')) act += `<button class="btn q" data-sched="${a.stage}">${t('Schedule')} ${t(STAGE[a.stage].n)}</button>`;
    act += `<button class="btn dg" data-rej="${id}">${t('Reject')}</button>`;
  }
  const offerP = a.stage === 'offer' || o ? offerPanel(a, j, o) : '';
  const ints = ivs.length ? ivs.map(iv => `<div class="rep"><div class="head"><span class="strong">${t(STAGE[iv.kind].n)}</span><span class="badge st-${iv.st === 'done' ? 'green' : iv.st === 'confirmed' ? 'blue' : 'orange'}"><i></i>${t(iv.st === 'done' ? 'Done' : iv.st === 'confirmed' ? 'Confirmed' : 'Waiting for candidate')}</span></div>
    <div class="s">${iv.st === 'proposed' ? `${t('Offered')}: ${iv.slots.map(slotTxt).join(' · ')}` : slotTxt(iv)} · ${esc(t(iv.mode))}</div><div class="row wrap">${iv.who.map(w => `${avt(w)}<span class="s">${esc(who(w))}</span>`).join('')}</div>
    ${iv.cards.map(sc => `<div class="col" style="gap:6px;padding-top:8px;border-top:1px solid var(--line2)"><div class="row"><span class="strong">${esc(who(sc.who))}</span><span class="badge st-${sc.rec.includes('yes') || sc.rec === 'Yes' ? 'green' : 'red'}"><i></i>${t(sc.rec)}</span><span class="grow"></span><span class="s muted">${fD(sc.t)}</span></div>
      <div class="sc s">${Object.entries(sc.r).map(([k, v]) => `<span>${esc(t(k))}</span><span class="row" style="gap:3px">${[1, 2, 3, 4, 5].map(n => `<i style="width:14px;height:8px;border-radius:3px;background:${n <= v ? 'var(--accent-g)' : 'var(--track)'}"></i>`).join('')}<span class="num strong" style="margin-left:6px">${v}</span></span>`).join('')}</div>${sc.note ? `<p class="s">${esc(sc.note)}</p>` : ''}</div>`).join('')}
    ${iv.st !== 'proposed' && iv.who.some(w => !iv.cards.some(x => x.who === w)) ? `<div><button class="btn sm ${iv.st === 'done' && !iv.cards.length ? '' : 'q'}" data-card="${iv.id}">${t('Add scorecard')}</button></div>` : ''}</div>`).join('') : `<p class="s muted">${t('No interviews yet.')}</p>`;
  return `<div class="title"><div class="col" style="gap:6px"><a class="link s" href="#pipe-${j.id}">← ${esc(j.title)}</a><h1>${esc(c.name)}</h1><div class="row wrap">${stB(a.stage)}<span class="num muted s">${esc(a.no)}</span><span class="muted s">· ${t('Applied')} ${ago(a.applied)} · ${esc(t(a.src))}</span></div></div>${mv}</div>
  ${dp.length || other.length ? `<div class="note w">${I.warn}<div>${dp.length ? `<div><span class="strong">${t('Possible duplicate')}:</span> ${dp.map(x => { const xa = S.apps.find(y => y.cand === x.id); return `<button class="lk" data-go="app-${xa?.id}">${esc(x.name)}</button> <span class="s muted">(${t('same email or phone')}, ${esc(J(xa?.job)?.title || '')})</span>`; }).join(', ')}</div>` : ''}${other.length ? `<div><span class="strong">${t('Also applied to')}:</span> ${other.map(x => `<button class="lk" data-go="app-${x.id}">${esc(J(x.job).title)}</button> ${stB(x.stage)}`).join(' ')}</div>` : ''}</div></div>` : ''}
  ${a.stage === 'rejected' || a.stage === 'withdrawn' ? `<div class="note d">${I.info}<span>${esc((a.reason || STAGE[a.stage].n).split(': ').map(t).join(': '))}</span></div>` : ''}
  <div class="rv"><div class="col" style="gap:15px">
  <section class="card"><div class="head"><h2>CV</h2><span class="s muted">${I.file} ${esc(a.cv?.name || `CV_${c.name.replace(/\W+/g, '_')}.pdf`)}</span></div>
    <div style="background:var(--canvas);border:1px solid var(--line2);border-radius:10px;padding:18px;display:flex;flex-direction:column;gap:12px"><div><div class="strong" style="font-size:18px">${esc(c.name)}</div><div class="s muted">${esc(c.city)} · ${esc(c.email)} · <span class="num">${esc(c.phone)}</span>${c.links?.li ? ` · ${esc(c.links.li)}` : ''}${c.links?.pf ? ` · ${esc(c.links.pf)}` : ''}</div></div>
    <div><div class="over">${t('Experience')} · <span class="num">${yr}</span> ${t('years')}</div>${c.exp.length ? c.exp.map(x => `<div class="s"><span class="strong">${esc(x.role)}</span>, ${esc(x.co)} <span class="muted num">${esc(x.from)} – ${esc(x.to || t('now'))}</span></div>`).join('') : `<div class="s muted">—</div>`}</div>
    <div><div class="over">${t('Education')}</div>${c.edu.map(x => `<div class="s"><span class="strong">${esc(x.lvl)} ${esc(x.major || '')}</span>, ${esc(x.sch)} <span class="muted num">${esc(x.yr)}${x.gpa ? ' · GPA ' + esc(x.gpa) : ''}</span></div>`).join('')}</div>
    <p class="s muted">${t('CV preview placeholder: the original file opens here in the real system.')}</p></div></section>
  <section class="card"><div class="head"><h2>${t('Screening answers')}</h2>${kof.length ? `<span class="badge st-red"><i></i>${kof.length} ${t('knockout')}</span>` : `<span class="ok-t s strong">${I.ok}</span>`}</div>
    ${j.qs.length ? j.qs.map(q => { const bad = kof.includes(q); return `<div class="ck"><b class="${q.ko == null ? 'w' : bad ? 'f' : 'p'}" style="${q.ko == null ? 'background:var(--nsoft);color:var(--muted)' : ''}">${q.ko == null ? '·' : bad ? I.x : I.ok}</b><div><div class="s muted">${esc(L(q.q))}${q.ko != null ? ` · ${t('Knockout')}: ${koTxt(q)}` : ''}</div><div class="${bad ? 'd-t strong' : 'strong'}">${ansTxt(q, a.ans[q.id])}</div></div></div>`; }).join('') : `<p class="s muted">—</p>`}</section>
  <section class="card"><div class="head"><h2>${t('Interviews & scorecards')}</h2>${avgSc(id) ? `<span class="row"><span class="muted s">${t('Average')}</span><span class="num strong" style="font-size:20px">${avgSc(id)}</span><span class="muted s">/ 5</span></span>` : ''}</div>${ints}</section>
  <section class="card"><h2>${t('Notes')} <span class="s muted">(${t('internal, never shown to the candidate')})</span></h2>${a.notes.map(n => `<div class="s"><span class="row">${avt(n.who)}<span class="strong">${esc(who(n.who))}</span><span class="muted">· ${fD(n.t)}</span></span><p style="margin:4px 0 0 38px">${esc(n.txt)}</p></div>`).join('')}
    <form id="nf" class="col" novalidate><label class="field" for="note"><span class="sr">${t('Add a note')}</span><textarea id="note" placeholder="${t('Add a note')}"></textarea></label><div><button class="btn sm">${t('Add note')}</button></div></form></section></div>
  <aside>${act ? `<section class="card"><h2>${t('Next step')}</h2><div class="col">${act}</div></section>` : ''}${offerP}
  <section class="card"><h2>${t('Fit')}</h2><dl class="dl s"><dt>${t('Expected salary')}</dt><dd class="num ${over ? 'w-t strong' : ''}">${rng(a.exp.min, a.exp.max)}${over ? ` · ${t('above range')}` : ''}</dd><dt>${t('Job range')}</dt><dd class="num">${rng(j.min, j.max)}</dd>${a.exp.cur ? `<dt>${t('Current salary')}</dt><dd class="num">Rp ${jt(a.exp.cur)} ${S.lang === 'id' ? 'jt' : 'M'}</dd>` : ''}<dt>${t('Can start')}</dt><dd>${esc(t(a.exp.notice))}</dd><dt>${t('Relocation')}</dt><dd>${a.exp.reloc === 'n/a' ? t('Lives in') + ' ' + esc(c.city) : t(a.exp.reloc === 'yes' ? 'Willing' : 'Not willing')}</dd><dt>${t('Work mode')}</dt><dd>${t(a.exp.mode === 'yes' ? 'OK with' : 'Not OK with')} ${esc(t(j.mode).toLowerCase())}</dd><dt>${t('Talent pool')}</dt><dd>${t(c.pool ? 'Consented' : 'No consent')}</dd></dl></section>
  <section class="card"><h2>${t('Timeline')}</h2><ol class="tl">${[...a.hist].reverse().map((h, k) => li(t(STAGE[h.st].n), h.t, k ? 'done' : ['rejected', 'withdrawn'].includes(h.st) ? 'bad' : 'cur', ` · ${esc(who(h.who))}`)).join('')}</ol></section></aside></div>`;
};
const offerPanel = (a, j, o) => {
  if (!o) return `<section class="card offer"><h2>${t('Offer')}</h2><p class="s muted">${t('Approved by the hiring manager and the Head of People before it goes out.')}</p><button class="btn" id="ocomp">${t('Compose offer')}</button></section>`;
  const OS = { draft: ['purple', 'Waiting for approval'], sent: ['orange', 'Sent'], accepted: ['green', 'Accepted'], declined: ['red', 'Declined'] };
  const ladder = [[j.hm, 'Hiring manager'], [HR_HEAD, 'Head of People & Culture']].map(([w, l]) => { const p = o.ap.find(x => x.who === w); return `<div class="row">${avt(w)}<span class="grow s">${t(l)} · ${esc(who(w))}</span>${p ? `<span class="ok-t s strong">${I.ok} ${fD(p.t)}</span>` : o.st === 'draft' ? `<button class="btn sm" data-oap="${w}">${t('Approve as')} ${esc(who(w).split(' ')[0])} <span class="badge">${t('Demo')}</span></button>` : '<span class="muted">—</span>'}</div>`; }).join('');
  const all = [j.hm, HR_HEAD].every(w => o.ap.some(p => p.who === w));
  return `<section class="card offer"><div class="head"><h2>${t('Offer')}</h2><span class="badge st-${OS[o.st][0]}"><i></i>${t(OS[o.st][1])}</span></div><span class="big">${rpF(o.sal)}</span>
  <dl class="dl s"><dt>${t('Start date')}</dt><dd>${fD(o.start)}</dd><dt>${t('Contract')}</dt><dd>${esc(t(o.contract))}</dd><dt>${t('Reply by')}</dt><dd>${fD(o.exp)}${o.st === 'sent' ? ` · <span class="${dTo(o.exp) <= 3 ? 'd-t strong' : ''}">${dTo(o.exp)} ${t('days left')}</span>` : ''}</dd>${o.sent ? `<dt>${t('Sent')}</dt><dd>${fD(o.sent)}</dd>` : ''}</dl>
  <div class="col">${ladder}</div>${o.st === 'draft' ? `<button class="btn" id="osend" ${all ? '' : 'disabled'}>${t('Send offer')}</button>` : ''}${o.st === 'sent' ? `<p class="s muted">${t('Waiting for the candidate. They accept or decline in their portal.')}</p>` : ''}
  ${o.st === 'accepted' ? `<p class="s">${a.onb ? `<span class="ok-t strong">${t('Joining details received')}</span> · NIK <span class="num">•••• ${esc(a.onb.nik.slice(-4))}</span> · PTKP <span class="num">${esc(a.onb.marital)}/${esc(a.onb.dep)}</span>` : `<span class="w-t strong">${t('Waiting for joining details')}</span>`}</p>` : ''}</section>`;
};
const composeOffer = a => { const j = J(a.job), mid = Math.round((j.min + j.max) / 2 / 1e5) / 10;
  dlg(`<h2>${t('Compose offer')}</h2><p class="s muted">${esc(C(a.cand).name)} · ${esc(j.title)} · ${t('Job range')} <span class="num">${rng(j.min, j.max)}</span></p>
  ${fld('os', t('Monthly gross salary'), String(mid), { req: 1, im: 'decimal', hint: t('Million Rp per month') })}
  <div class="g2">${fld('od', t('Start date'), iso(addD(TODAY, 20)), { req: 1, type: 'date' })}${fld('oe', t('Reply by'), iso(addD(TODAY, 7)), { req: 1, type: 'date' })}</div>
  ${fld('oc', t('Contract'), j.type, { select: TYPES.map(x => [x, t(x)]) })}
  <div class="row"><button class="btn">${t('Create offer')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`, f => {
    const s = +f.querySelector('#f-os').value, d = f.querySelector('#f-od').value, e = f.querySelector('#f-oe').value;
    const b1 = errOn(f, '#f-os', !(s > 0)), b2 = errOn(f, '#f-od', !d || dTo(d) < 1), b3 = errOn(f, '#f-oe', !e || dTo(e) < 1 || (d && e > d)); if (b1 || b2 || b3) return false;
    if (s * 1e6 > j.max && !f.dataset.ok) { f.dataset.ok = 1; const w = document.createElement('p'); w.className = 'wm s'; w.style.color = 'var(--warn)'; w.textContent = t('Above the job range. Press Create offer again to continue; the Head of People will see this.'); f.querySelector('#f-os').closest('.field').append(w); return false; }
    snap(); S.offers.push({ id: 'o' + a.id + S.seq++, app: a.id, sal: s * 1e6, start: d, contract: f.querySelector('#f-oc').value || j.type, exp: e, ap: [], st: 'draft', sent: '' }); save(); toast(t('Offer drafted. Waiting for approval.'), 1); reR(); }); };
const schedDlg = (a, kind) => {
  const j = J(a.job); let ws = kind === 'user' ? [j.hm, j.rec] : [j.rec], mode = kind === 'user' ? 'On-site' : 'Video call';
  const draw = () => { const sl = findSlots(ws);
    dlg(`<h2>${t('Schedule')} ${t(STAGE[kind].n)}</h2><p class="s muted">${esc(C(a.cand).name)} · ${esc(j.title)}</p>
    <div class="field"><span>${t('Interviewers')}</span><div class="chips">${STAFF.filter(s => s.id === j.hm || s.id === j.rec || s.id.startsWith('h')).map(s => `<button type="button" class="chip" data-w="${s.id}" aria-pressed="${ws.includes(s.id)}">${esc(s.name)}</button>`).join('')}</div></div>
    <div class="field"><span>${t('Format')}</span>${sg('data-md', mode, [['Video call', t('Video call')], ['On-site', t('On-site')]])}</div>
    <div class="field"><span>${t('Times to offer the candidate')}</span>${sl.length ? sl.map((s, i) => `<label class="slot"><input type="checkbox" name="s" value="${i}" checked><span>${slotTxt(s)}</span></label>`).join('') : `<span class="em">${t('No common free time in the next 30 days.')}</span>`}</div>${RULES()}
    <div class="row"><button class="btn" ${ws.length && sl.length ? '' : 'disabled'}>${t('Send times to candidate')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`,
    f => { const pick = [...f.querySelectorAll('input[name=s]:checked')].map(x => sl[+x.value]); if (!pick.length) { toast(t('Pick at least one time')); return false; }
      snap(); if (a.stage !== kind) moveTo(a, kind); S.ints.push({ id: 'i' + (S.ints.length + 1) + 'x' + S.seq++, app: a.id, kind, who: [...ws], mode, slots: pick, d: '', tm: '', st: 'proposed', cards: [] }); save(); toast(`${t('Times sent to')} ${C(a.cand).email} (${t('Demo')})`, 1); reR(); },
    b => { if (b.dataset.w) { ws = ws.includes(b.dataset.w) ? ws.filter(x => x !== b.dataset.w) : [...ws, b.dataset.w]; draw(); } if (b.dataset.md) { mode = b.dataset.v; draw(); } }); };
  draw();
};
const cardDlg = iv => {
  const left = iv.who.filter(w => !iv.cards.some(c => c.who === w)), comps = COMP[iv.kind]; const r = {}; let rec = '', w = left[0];
  const draw = (err) => dlg(`<h2>${t('Scorecard')} · ${t(STAGE[iv.kind].n)}</h2><p class="s muted">${esc(C(A(iv.app).cand).name)} · 1 = ${t('weak')}, 5 = ${t('excellent')}</p>
    ${left.length > 1 ? `<div class="field"><span>${t('Interviewer')}</span>${sg('data-wh', w, left.map(x => [x, who(x)]))}</div>` : `<p class="row">${avt(w)}<span class="strong">${esc(who(w))}</span></p>`}
    <div class="sc">${comps.map(c => `<span class="strong s">${esc(t(c))}</span><div class="sg" role="group" aria-label="${esc(t(c))}">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-sc="${c}" data-n="${n}" aria-pressed="${r[c] === n}" style="min-width:36px">${n}</button>`).join('')}</div>`).join('')}</div>
    <div class="field"><span class="req">${t('Recommendation')}</span>${sg('data-rec', rec, RECS.map(x => [x, t(x)]))}</div>
    ${fld('cn', t('Evidence and notes'), '', { area: 1, ph: t('What did they say or do that supports your scores?') })}${err ? `<p class="d-t strong s">${err}</p>` : ''}
    <div class="row"><button class="btn">${t('Save scorecard')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`,
    f => { if (comps.some(c => !r[c]) || !rec) { const n = f.querySelector('#f-cn').value; draw(t('Rate every competency and pick a recommendation.')); $('#f-cn').value = n; return false; }
      snap(); iv.cards.push({ who: w, t: iso(TODAY), r: { ...r }, rec, note: f.querySelector('#f-cn').value.trim() }); iv.st = 'done'; if (!iv.d) { iv.d = iso(TODAY); iv.tm = '10:00'; } save(); toast(t('Scorecard saved'), 1); reR(); },
    (b, f) => { const n = f.querySelector('#f-cn')?.value || ''; if (b.dataset.sc) r[b.dataset.sc] = +b.dataset.n; else if (b.dataset.rec) rec = b.dataset.v; else if (b.dataset.wh) w = b.dataset.v; else return; draw(); $('#f-cn').value = n; });
  draw();
};

/* ---------- recruiter: talent pool ---------- */
let pq = '', pc = true;
const pool = () => {
  const q = pq.toLowerCase();
  const rows = S.cands.filter(c => (!pc || c.pool) && (!q || [c.name, c.city, ...c.exp.map(x => x.role + ' ' + x.co), ...c.edu.map(x => x.sch + ' ' + x.major + ' ' + x.lvl)].join(' ').toLowerCase().includes(q)));
  return `<div class="title"><h1>${t('Talent pool')}</h1><input class="search" id="pq" type="search" placeholder="${t('Search role, company, school, city')}" aria-label="${t('Search role, company, school, city')}" value="${esc(pq)}"></div>
  <div class="chips"><button class="chip" id="pcons" aria-pressed="${pc}">${t('Consented to talent pool only')}<span class="n">${S.cands.filter(c => c.pool).length}</span></button></div>
  <p class="s muted">${t('Only people who agreed to the talent pool can be contacted about other jobs (Law 27/2022). Consent lasts 2 years.')}</p>
  <section class="card" style="padding:10px 15px">${rows.length ? `<div class="scroll"><table class="tbl stk"><thead><tr><th>${t('Candidate')}</th><th>${t('Latest role')}</th><th>${t('Experience')}</th><th>${t('Education')}</th><th>${t('Last application')}</th><th></th></tr></thead><tbody>
  ${rows.map(c => { const la = S.apps.filter(a => a.cand === c.id).sort((a, b) => a.applied < b.applied ? 1 : -1)[0]; return `<tr><td data-l="${t('Candidate')}"><button class="lk" data-go="app-${la.id}">${esc(c.name)}</button><div class="s muted">${esc(c.city)}</div></td><td data-l="${t('Latest role')}" class="s">${c.exp[0] ? `${esc(c.exp[0].role)}<div class="muted">${esc(c.exp[0].co)}</div>` : '—'}</td><td data-l="${t('Experience')}" class="num">${yrs(c.exp)} ${t('yrs')}</td><td data-l="${t('Education')}" class="s">${esc(c.edu[0]?.lvl)} ${esc(c.edu[0]?.major || '')}</td><td data-l="${t('Last application')}"><button class="lk s" data-go="app-${la.id}">${esc(J(la.job).title)}</button> ${stB(la.stage)}</td><td><button class="btn sm q" data-inv="${c.id}" ${c.pool ? '' : 'disabled'}>${t('Invite to a job')}</button></td></tr>`; }).join('')}</tbody></table></div>` : `<div class="empty"><p>${t('No candidates match these filters.')}</p></div>`}</section>`;
};
const inviteDlg = c => { const opts = openJobs().filter(j => !S.apps.some(a => a.cand === c.id && a.job === j.id));
  dlg(`<h2>${t('Invite to a job')}</h2><p class="s muted">${esc(c.name)} · ${esc(c.email)}</p>${fld('ij', t('Job'), '', { req: 1, select: opts.map(j => [j.id, `${j.title} · ${j.loc}`]) })}<p class="s muted">${t('Their profile goes straight to Screening, and they get an email to confirm interest.')}</p><div class="row"><button class="btn">${t('Invite')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`, f => {
    const jid = f.querySelector('#f-ij').value; if (errOn(f, '#f-ij', !jid)) return false; const n = ++S.seq, j = J(jid);
    snap(); const a = { id: 'n' + n, no: `APP-2612-${String(n).padStart(4, '0')}`, cand: c.id, job: jid, stage: 'screen', reach: 1, applied: iso(TODAY), since: iso(TODAY), src: 'Talent pool', ans: {}, exp: { min: j.min, max: j.max, cur: '', notice: '1 month', reloc: c.city === j.loc ? 'n/a' : 'yes', mode: 'yes' }, notes: [], hist: [{ t: iso(TODAY), st: 'screen', who: ME_STAFF }], reason: '' };
    S.apps.push(a); save(); toast(`${t('Invited')} · ${j.title}`, 1); go('app-' + a.id); }); };

/* ---------- shell ---------- */
const NAV = { cand: [['careers', 'Jobs'], ['mine', 'My applications'], ['status', 'Check status']], rec: [['dash', 'Dashboard'], ['jobs', 'Jobs'], ['pipe', 'Pipeline'], ['apps', 'Candidates'], ['pool', 'Talent pool']] };
const ASL = () => [['new', t('New applicant (you)'), C('me') ? t('Applied') : t('Not applied yet')], ['c1', C('c1').name, t('Being reviewed')], ['c2', C('c2').name, t('Pick an interview time')], ['c3', C('c3').name, t('Interview booked')], ['c4', C('c4').name, t('Offer waiting')]];
const shell = () => { densSide = S.role; applyDens();
  const r = S.role, cur = route().split('-')[0], as = ASL().find(a => a[0] === S.as) || ASL()[0];
  const curK = { job: 'careers', apply: 'careers', onboard: 'mine', jobedit: 'jobs', app: 'apps' }[cur] || cur;
  const nn = S.apps.filter(a => a.stage === 'applied').length;
  const roleSg = `<div class="sg" role="group" aria-label="${t('Role')}"><button data-role="cand" aria-pressed="${r === 'cand'}">${t('Candidate')}</button><button data-role="rec" aria-pressed="${r === 'rec'}">${t('Recruiter')}</button></div>`;
  const langSg = `<div class="sg" role="group" aria-label="${t('Language')}"><button data-lang="en" aria-pressed="${S.lang === 'en'}">EN</button><button data-lang="id" aria-pressed="${S.lang === 'id'}">ID</button></div>`;
  $('#top').innerHTML = `<div class="logo"><b></b><span>Kalandra <small>${t('Careers')}</small></span></div>
  <nav id="nav">${NAV[r].map(([k, l]) => `<a href="#${k}" class="${curK === k ? 'on' : ''}">${t(l)}${k === 'apps' && nn ? `<span class="n">${nn}</span>` : ''}</a>`).join('')}</nav><span class="sp"></span>
  ${r === 'cand' ? ddw('as', `<span class="muted s lbl">${t('Viewing as')}</span> <span class="ell">${esc(as[1].length > 22 ? as[1].slice(0, 21) + '…' : as[1])}</span>`, ASL().map(([k, n, s]) => `<button type="button" role="menuitemradio" aria-checked="${S.as === k}" data-as="${k}"><span class="strong">${esc(n)}</span><small>${esc(s)}</small></button>`).join('')) : ''}
  <span class="dsk">${roleSg}</span><span class="dsk">${langSg}</span>
  <div class="ddw"><button class="ghost" data-pop="more" aria-label="${t('Settings')}" aria-haspopup="true" aria-expanded="${pop === 'more'}">${I.more}</button>${pop === 'more' ? `<div class="pop" role="menu">
    <div class="mob"><div class="over" style="padding:6px 12px">${t('View')}</div><div style="padding:4px 8px">${roleSg}</div><div class="over" style="padding:6px 12px">${t('Language')}</div><div style="padding:4px 8px">${langSg}</div></div>
    ${densMenu()}<div class="over" style="padding:6px 12px">${t('Theme')}</div>${[['', 'System'], ['dark', 'Dark'], ['light', 'Light']].map(([k, l]) => `<button role="menuitemradio" aria-checked="${S.theme === k}" data-theme="${k}">${t(l)}</button>`).join('')}<hr style="border:0;height:1px;background:var(--line2)"><button role="menuitem" id="reset">${t('Reset demo data')}</button></div>` : ''}</div>`;
};
const route = () => location.hash.slice(1) || (S.role === 'cand' ? 'careers' : 'dash');
const render = () => {
  document.documentElement.lang = S.lang; applyTheme();
  const h = route(), [k, ...rest] = h.split('-'), arg = rest.join('-');
  if (/^(careers|job|apply|mine|status|onboard)$/.test(k)) S.role = 'cand'; if (/^(dash|jobs|jobedit|pipe|apps|app|pool)$/.test(k)) S.role = 'rec';
  if (k === 'apply') prepDraft(arg);
  if (k === 'mine' && arg && (arg === 'new' || C(arg))) S.as = arg;
  if (k === 'apps' && arg) af = arg;
  if (k !== 'jobedit') ed = null;
  shell();
  $('#view').innerHTML = k === 'job' ? jobView(arg) : k === 'apply' ? wizard(arg) : k === 'mine' ? mine() : k === 'status' ? statusPage() : k === 'onboard' ? onboard(arg)
    : k === 'dash' ? dash() : k === 'jobs' ? jobsList() : k === 'jobedit' ? jobEdit(arg) : k === 'pipe' ? pipe(arg || S.pj) : k === 'apps' ? appsList() : k === 'app' ? appView(arg) : k === 'pool' ? pool() : S.role === 'rec' ? dash() : careers();
  save();
};
const safe = () => { try { render(); } catch (e) { $('#view').innerHTML = '<div class="note d">Error: ' + esc(e.message) + '</div>'; console.error(e); } };
const reR = () => { const y = scrollY, x = $('.kb')?.scrollLeft; safe(); scrollTo(0, y); const k = $('.kb'); if (k && x) k.scrollLeft = x; };
const go = h => { pop = null; if (location.hash === '#' + h) { safe(); scrollTo(0, 0); } else location.hash = h; };

/* ---------- events ---------- */
const setPath = (o, p, val) => { const ks = p.split('.'); let x = o; ks.slice(0, -1).forEach(k => x = x[k]); x[ks.at(-1)] = val; };
const keepFocus = fn => { const a = document.activeElement, id = a?.id, pos = a?.selectionStart; fn(); const n = id && document.getElementById(id); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) { } } };
let svT;
document.addEventListener('input', e => {
  const el = e.target, d = el.dataset;
  if (d.f && route().startsWith('apply-')) { setPath(S.draft, d.f, el.value); save(); const s = $('#saved'); if (s) { s.textContent = '…'; clearTimeout(svT); svT = setTimeout(() => s.textContent = t('Saved'), 400); }
    if (d.f.startsWith('exp.') && $('#yrs')) $('#yrs').textContent = yrs(S.draft.exp);
    if (d.f === 'city') { clearTimeout(el._t); el._t = setTimeout(() => keepFocus(reR), 700); } }
  if (d.o) { const a = A(route().slice(8)); setPath(onbDraft(a), d.o, el.value); save(); if ($('#ptkp')) { const x = onbDraft(a); $('#ptkp').textContent = `${x.marital || 'TK'}/${x.dep || '0'}`; } }
  if (d.e && ed) { setPath(ed, d.e, el.value); if (d.e.endsWith('.type')) { const q = ed.qs[+d.e.split('.')[1]]; q.ko = null; reR(); } }
  if (el.id === 'cs') { cf.q = el.value; keepFocus(reR); }
  if (el.id === 'aq') { aq = el.value; keepFocus(reR); }
  if (el.id === 'pq') { pq = el.value; keepFocus(reR); }
});
document.addEventListener('change', e => {
  const el = e.target, d = el.dataset, f = el.files?.[0];
  if (d.ck) { S.draft[d.ck] = el.checked; save(); return; }
  if (d.sel) { el.checked ? sel.add(d.sel) : sel.delete(d.sel); reR(); return; }
  if (d.eko) { const q = ed.qs[+d.eko]; q.ko = el.checked ? (q.type === 'yn' ? 'yes' : '1') : null; reR(); return; }
  if (d.o && el.tagName === 'SELECT') { reR(); return; }
  if (!f) return;
  if (f.size > 5 * 1024 * 1024) { toast(t('File is over 5 MB')); el.value = ''; return; }
  const meta = { name: f.name, size: Math.max(1, Math.round(f.size / 1024)) };
  if (d.up) { S.draft.cv = meta; S.draft.parsed = false; save(); reR(); }
  if (d.ou) { onbDraft(A(route().slice(8))).files[d.ou] = meta; save(); reR(); }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if (f.id === 'wzf') { const d = S.draft, E = validate(d); d.tried[d.step] = 1;
    if (d.step < 3) { const ok = !Object.keys(E[d.step]).length; if (ok) d.step++; save(); safe(); scrollTo(0, 0); if (!ok) $('.field.err input, .field.err select, .field.err textarea')?.focus(); return; }
    STEPS.forEach((_, i) => d.tried[i] = 1); const bad = E.findIndex(x => Object.keys(x).length); if (bad >= 0) { d.step = bad; save(); safe(); scrollTo(0, 0); $('.field.err input, .field.err select, .field.err textarea')?.focus(); return; } submitApp(); }
  if (f.id === 'stf') { S.tq = { no: $('#f-t_no').value, mail: $('#f-t_mail').value, done: 1 }; safe(); }
  if (f.id === 'onf') { const a = A(route().slice(8)), x = onbDraft(a); x.tried = true; if (Object.keys(valOnb(x)).length) { save(); safe(); $('.field.err input, .field.err select')?.focus(); return; }
    a.onb = { ...x, done: iso(TODAY) }; delete S.onbD[a.id]; save(); toast(t('Joining details sent. HR will be in touch.')); go('mine'); }
  if (f.id === 'jef') saveJob('open');
  if (f.id === 'nf') { const v = $('#note').value.trim(); if (!v) return; A(route().slice(4)).notes.push({ t: iso(TODAY), who: ME_STAFF, txt: v }); save(); toast(t('Note added')); reR(); }
  if (f.dataset.pick) { const iv = S.ints.find(x => x.id === f.dataset.pick), i = +f.querySelector('input[name=slot]:checked').value; snap(); Object.assign(iv, { st: 'confirmed', d: iv.slots[i].d, tm: iv.slots[i].tm }); save(); toast(`${t('Interview confirmed')} · ${fW(iv.d)} ${iv.tm}`, 1); reR(); }
});
document.addEventListener('click', e => {
  if (e.target.closest('#dlg')) return;
  const b = e.target.closest('button, a, tr[data-go]'), d = b?.dataset || {};
  if (pop && !b?.closest('.pop') && !d.pop) { pop = null; if (!b || b.tagName !== 'A') { reR(); if (!b) return; } }
  if (!b) return;
  if (d.go && !(b.tagName === 'TR' && e.target.closest('button'))) { e.preventDefault(); go(d.go); return; }
  if (d.pop) { pop = pop === d.pop ? null : d.pop; reR(); return; }
  if (d.jump) { e.preventDefault(); $('#list')?.scrollIntoView({ behavior: 'smooth' }); return; }
  if (d.as) { S.as = d.as; pop = null; go('mine'); return; }
  if ('theme' in d && b.closest('.pop')) { S.theme = d.theme; pop = null; reR(); return; }
  if (b.id === 'reset') { const l = S.lang; S = fresh(); S.lang = l; pop = null; af = 'active'; sel.clear(); cf = { dept: '', loc: '', type: '', q: '' }; go(S.role === 'cand' ? 'careers' : 'dash'); return; }
  if (d.role) { S.role = d.role; pop = null; go(d.role === 'cand' ? 'careers' : 'dash'); return; }
  if (d.lang) { S.lang = d.lang; reR(); return; }
  if (d.cf) { cf[d.cf] = d.v; pop = null; reR(); return; }
  if (b.id === 'cclr') { cf = { dept: '', loc: '', type: '', q: '' }; reR(); return; }
  const dr = S.draft;
  if (d.step) { e.preventDefault(); dr.tried[dr.step] = 1; dr.step = +d.step; save(); safe(); scrollTo(0, 0); return; }
  if (b.id === 'prev') { dr.step--; save(); safe(); scrollTo(0, 0); return; }
  if (d.ans) { dr.ans[d.ans] = d.v; save(); reR(); return; }
  if (d.dv) { dr[d.dv] = d.v; save(); reR(); return; }
  if (b.id === 'parse') { const s = sampleDraft(); dr.exp = s.exp; dr.edu = s.edu; dr.parsed = true; save(); toast(t('Experience and education read from your CV (Demo)')); reR(); return; }
  if (b.id === 'addx') { dr.exp.push({ co: '', role: '', from: '', to: '' }); reR(); return; }
  if (d.rmx) { dr.exp.splice(+d.rmx, 1); reR(); return; }
  if (b.id === 'adde') { dr.edu.push({ lvl: '', sch: '', major: '', yr: '', gpa: '' }); reR(); return; }
  if (d.rme) { dr.edu.splice(+d.rme, 1); reR(); return; }
  // candidate portal
  if (d.resch) { const iv = S.ints.find(x => x.id === d.resch), sl = findSlots(iv.who, 3, [{ d: iv.d, tm: iv.tm }], iv);
    dlg(`<h2>${t('Reschedule')}</h2><p class="s muted">${t('Current')}: ${slotTxt(iv)}</p>${sl.map((s, i) => `<label class="slot"><input type="radio" name="s" value="${i}" ${i ? '' : 'checked'}><span>${slotTxt(s)}</span></label>`).join('')}${RULES()}<div class="row"><button class="btn">${t('Move to this time')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`,
      f => { const s = sl[+f.querySelector('input[name=s]:checked').value]; snap(); iv.d = s.d; iv.tm = s.tm; save(); toast(`${t('Interview moved')} · ${fW(s.d)} ${s.tm} · ${t('interviewers notified')} (${t('Demo')})`, 1); reR(); }); return; }
  if (d.acc) { const o = S.offers.find(x => x.id === d.acc), a = A(o.app); snap(); o.st = 'accepted'; moveTo(a, 'hired', C(a.cand).name); save(); toast(t('Offer accepted. Welcome to Kalandra!'), 1); reR(); return; }
  if (d.dec) { const o = S.offers.find(x => x.id === d.dec), a = A(o.app);
    dlg(`<h2>${t('Decline offer')}</h2>${fld('dr', t('Could you tell us why?'), '', { opt: 1, select: ['Accepted another offer', 'Salary', 'Location', 'Personal reasons'].map(x => [x, t(x)]) })}<div class="row"><button class="btn dg">${t('Decline offer')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`,
      f => { snap(); o.st = 'declined'; moveTo(a, 'withdrawn', C(a.cand).name); a.reason = 'Declined the offer' + (f.querySelector('#f-dr').value ? ': ' + f.querySelector('#f-dr').value : ''); save(); toast(t('Offer declined'), 1); reR(); }); return; }
  if (d.wd) { const a = A(d.wd); dlg(`<h2>${t('Withdraw application')}</h2><p>${esc(J(a.job).title)}</p><p class="s muted">${t('We will stop the process and cancel any interviews. You can apply again later.')}</p><div class="row"><button class="btn dg">${t('Withdraw')}</button><button type="button" class="btn q" data-x>${t('Cancel')}</button></div>`,
      () => { snap(); moveTo(a, 'withdrawn', C(a.cand).name); a.reason = 'Withdrawn by the candidate'; intsOf(a.id).filter(i => i.st !== 'done').forEach(i => i.st = 'cancelled'); save(); toast(t('Application withdrawn'), 1); reR(); }); return; }
  // recruiter
  if (d.af) { af = d.af; history.replaceState(null, '', '#apps'); reR(); return; }
  if (b.id === 'aclr') { af = 'all'; aq = ''; reR(); return; }
  if (d.jf) { jf = d.jf; reR(); return; }
  if (d.pj) { sel.clear(); pop = null; go('pipe-' + d.pj); return; }
  if (d.mvb) { doMove(A(d.mvb), d.to); return; }
  if (b.id === 'bulkrej') { rejectDlg([...sel]); return; }
  if (b.id === 'selclr') { sel.clear(); reR(); return; }
  if (b.id === 'exits') { exits = !exits; reR(); return; }
  if (b.id === 'kprev' || b.id === 'knext') { const k = $('.kb'); k.scrollBy({ left: (b.id === 'knext' ? 1 : -1) * k.clientWidth * .88, behavior: 'smooth' }); return; }
  if (b.id === 'addq') { ed.qs.push({ id: '', txt: '', type: 'yn', ko: null }); reR(); return; }
  if (d.rmq) { ed.qs.splice(+d.rmq, 1); reR(); return; }
  if (d.qup) { const i = +d.qup; [ed.qs[i - 1], ed.qs[i]] = [ed.qs[i], ed.qs[i - 1]]; reR(); return; }
  if (b.id === 'jdraft') { saveJob(ed.status === 'open' ? 'open' : 'draft'); return; }
  if (b.id === 'jclose') { saveJob('closed'); return; }
  if (b.id === 'pcons') { pc = !pc; reR(); return; }
  if (d.inv) { inviteDlg(C(d.inv)); return; }
  const a = route().startsWith('app-') ? A(route().slice(4)) : null;
  if (!a) return;
  if (d.mv) { pop = null; const st = d.mv; doMove(a, st); if (['hr', 'user', 'test'].includes(st) && a.stage === st && !openInt(a.id)) schedDlg(a, st); return; }
  if (d.rej) { pop = null; reR(); rejectDlg([a.id]); return; }
  if (d.sched) { schedDlg(a, d.sched); return; }
  if (d.card) { cardDlg(S.ints.find(x => x.id === d.card)); return; }
  if (b.id === 'ocomp') { composeOffer(a); return; }
  if (d.oap) { const o = offerOf(a.id); snap(); o.ap.push({ who: d.oap, t: iso(TODAY) }); save(); toast(`${t('Approved by')} ${who(d.oap)}`, 1); reR(); return; }
  if (b.id === 'osend') { const o = offerOf(a.id); snap(); o.st = 'sent'; o.sent = iso(TODAY); save(); toast(`${t('Offer sent to')} ${C(a.cand).email} (${t('Demo')})`, 1); reR(); return; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop) { pop = null; reR(); } });
document.addEventListener('dragstart', e => { const c = e.target.closest?.('[data-drag]'); if (c) e.dataTransfer.setData('text/plain', c.dataset.drag); });
document.addEventListener('dragover', e => { const col = e.target.closest?.('[data-col]'); if (!col) return; e.preventDefault(); $$('.kcol.drop').forEach(x => x !== col && x.classList.remove('drop')); col.classList.add('drop'); });
document.addEventListener('drop', e => { const col = e.target.closest?.('[data-col]'); if (!col) return; e.preventDefault(); const a = A(e.dataTransfer.getData('text/plain')); if (a) doMove(a, col.dataset.col); });
document.addEventListener('dragend', () => $$('.kcol.drop').forEach(x => x.classList.remove('drop')));
addEventListener('hashchange', () => { pop = null; safe(); scrollTo(0, 0); });

/* ---------- boot: everything above is defined, so state init + first render can run ---------- */
const clone = x => JSON.parse(JSON.stringify(x));
function fresh() { return { v: 1, jobs: clone(JOBS), cands: clone(CANDS), apps: clone(APPS), ints: clone(INTS), offers: clone(OFFERS), draft: blankDraft(), onbD: {}, lang: 'en', theme: '', role: 'cand', as: 'new', seq: 200, pj: 'j1' }; }
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (!S || S.v !== 1 || !Array.isArray(S.apps) || !Array.isArray(S.jobs) || !Array.isArray(S.ints) || !Array.isArray(S.offers) || !Array.isArray(S.cands) || !S.draft?.exp) { const o = S || {}; S = fresh(); if (o.lang === 'id') S.lang = 'id'; if (typeof o.theme === 'string') S.theme = o.theme; }
S.onbD ||= {};
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
safe(); // render now; never wait on the host
try { window.claude?.hot?.snapshot?.(() => ({ draft: S.draft })); window.claude?.hot?.ready?.(x => { if (x?.draft?.exp) { S.draft = x.draft; safe(); } }); } catch (e) { }
try { matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyTheme); } catch (e) { }
}
