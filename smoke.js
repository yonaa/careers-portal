// jsdom smoke test: node smoke.js  (jsdom from the TB project's node_modules)
const { JSDOM } = require('/Users/y444t0f6lp/Claude/Dari Scratchpad/timeblocking-test/node_modules/jsdom');
const html = require('fs').readFileSync(__dirname + '/index.html', 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : (fail++, console.log('FAIL', m)); };
const boot = (pre) => new JSDOM(html, { runScripts: 'dangerously', url: 'https://x.test/', pretendToBeVisual: true,
  beforeParse(w) { if (pre) w.localStorage.setItem('kal-jobs-v1', pre); w.matchMedia = () => ({ matches: false, addEventListener() { } }); w.scrollTo = () => { }; w.Element.prototype.scrollIntoView = () => { }; w.Element.prototype.scrollBy = () => { }; w.HTMLDialogElement.prototype.showModal = function () { this.open = true; }; w.HTMLDialogElement.prototype.close = function () { this.open = false; }; } });
const sleep = () => new Promise(r => setTimeout(r, 15));

(async () => {
// old / broken states must not blank the page
for (const pre of ['{"v":1,"lang":"id"}', 'not json', '{"v":1,"apps":[],"jobs":[],"draft":{}}']) {
  const x = boot(pre), e2 = []; x.window.addEventListener('error', e => e2.push(e.message)); await sleep();
  ok(x.window.document.querySelector('#view').textContent.length > 200 && !e2.length, 'old state ' + pre + ' ' + e2.join());
}
const dom = boot();
const w = dom.window, d = w.document, $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
const errs = []; w.addEventListener('error', e => errs.push(e.message));
const click = async el => { if (!el) throw new Error('no element ' + new Error().stack.split('\n')[2]); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true })); await sleep(); };
const nav = async h => { w.location.hash = h; await sleep(); };
const txt = () => $('#view').textContent;
const btnT = s => $$('button').find(b => b.textContent.includes(s));
const submit = async f => { f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); await sleep(); };
const type = async (el, v) => { el.value = v; el.dispatchEvent(new w.Event('input', { bubbles: true })); await sleep(); };
await sleep();

// i18n coverage of data strings
const ID = w.eval('ID'), dataStr = w.eval(`[...Object.values(STAGE).flatMap(s => [s.n, s.c]), ...Object.values(COMP).flat(), ...RECS, ...NOTICE, ...TYPES, ...DEPTS.map(d => d.name), ...BENEFITS, ...STAFF.map(s => s.role)]`);
const miss = dataStr.filter(s => !(s in ID)); ok(!miss.length, 'ID missing: ' + miss.join(', '));

// career list + filters
ok(txt().includes('Help 1,800 cafés'), 'career page');
const n0 = $$('.jc').length; ok(n0 === 9, 'open jobs ' + n0);
await click($('[data-pop=floc]')); ok($('.pop'), 'location popover open');
w.document.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape' })); await sleep(); ok(!$('.pop'), 'Esc closes popover');
await click($('[data-pop=floc]')); await click($('[data-cf=loc][data-v=Surabaya]')); ok($$('.jc').length === 2, 'filter Surabaya ' + $$('.jc').length);
await click($('[data-pop=ftype]')); await click($('body')); ok(!$('.pop'), 'outside click closes');
await click($('#cclr')); ok($$('.jc').length === n0, 'clear filters');
await type($('#cs'), 'barista'); ok($$('.jc').length === 1, 'search');
await type($('#cs'), '');
// job detail + apply wizard prefilled
await nav('job-j1'); ok(txt().includes('Salary range') && txt().includes('Apply now'), 'job detail');
await nav('apply-j1'); ok(txt().includes('Step 1 of 4') && $('#f-name').value === 'Arief Kurniawan', 'wizard prefilled');
// validation: clear name
await type($('#f-name'), ''); await submit($('#wzf')); ok(txt().includes('Step 1 of 4') && $('.field.err #f-name'), 'validation blocks when cleared');
await type($('#f-name'), 'Arief Kurniawan');
await submit($('#wzf')); ok(txt().includes('Step 2 of 4') && $('#yrs').textContent > 5, 'step 2, years ' + $('#yrs')?.textContent);
await submit($('#wzf')); ok(txt().includes('Step 3 of 4') && txt().includes('SIM C'), 'step 3 screening q');
await submit($('#wzf')); ok(txt().includes('Step 4 of 4') && txt().includes('Everything is complete'), 'step 4 complete');
await submit($('#wzf')); ok(txt().includes('My applications') && txt().includes('Key Account Executive') && txt().includes('APP-2612-0201'), 'submitted -> my applications');
ok(JSON.parse(w.localStorage.getItem('kal-jobs-v1')).apps.some(a => a.cand === 'me'), 'saved');
// re-apply same job blocked
await nav('apply-j1'); await submit($('#wzf')); ok(txt().includes('already applied'), 'duplicate application blocked');
// candidate: pick interview slot
await click($('[data-pop=as]')); ok($$('.pop [data-as]').length === 5, 'viewing-as menu');
await click($('[data-as=c2]')); ok(txt().includes('Pick a time for your'), 'slot picker');
await submit($('form[data-pick]')); ok(txt().includes('Reschedule') && $('#toast').textContent.includes('Interview confirmed'), 'slot confirmed');
await click($('[data-resch]')); ok($('#dlg').open && $$('#dlg input[name=s]').length === 3, 'reschedule options');
const slotsTxt = $('#dlg').textContent; ok(!/Thu 24 Dec|Fri 25 Dec|Sat|Sun/.test(slotsTxt), 'no holidays/weekends');
await submit($('#dlg form')); ok($('#toast').textContent.includes('Interview moved'), 'rescheduled');
// offer accept -> onboarding
await click($('[data-pop=as]')); await click($('[data-as=c4]')); ok(txt().includes('Your offer'), 'offer view');
await click($('[data-acc]')); ok(txt().includes('Complete joining details'), 'accepted -> onboarding CTA');
await click($('a[href^="#onboard-"]')); await sleep(); ok(txt().includes('Joining details') && $('#f-nik').value.length === 16, 'onboarding form prefilled');
await type($('#f-nik'), '123'); await submit($('#onf')); ok($('.field.err #f-nik'), 'onboarding validation');
await type($('#f-nik'), '3174052304940003'); await submit($('#onf')); ok(txt().includes('Joining details received'), 'onboarding submitted');
// withdraw + status check
await click($('[data-pop=as]')); await click($('[data-as=c1]'));
await click($('[data-wd]')); await submit($('#dlg form')); ok(txt().includes('withdrew'), 'withdrawn');
await nav('status'); $('#f-t_no').value = 'APP-2612-0101'; $('#f-t_mail').value = 'ayu.lestari@contoh.id'; await submit($('#stf')); ok(txt().includes('Key Account Executive') && $$('.tl li').length, 'public status found');
$('#f-t_mail').value = 'x@y.id'; await submit($('#stf')); ok(txt().includes('No application matches'), 'status miss');

// recruiter
await click($('[data-role=rec]')); ok(txt().includes('Needs your attention') && $$('.kpi').length === 6, 'dashboard');
ok(txt().includes('No scorecard') && txt().includes('Offer needs approval') && txt().includes('Waiting > 3 days'), 'attention items');
ok($$('.bars').length === 3, 'bars (funnel, source, aging)');
await click($('a.kpi[href="#apps-new"]')); ok($('[data-af=new][aria-pressed=true]') && $$('tbody tr').length >= 5, 'kpi -> filtered list ' + $$('tbody tr').length);
// kanban move + undo
await nav('pipe-j1'); ok($$('.kcol').length === 7, 'kanban columns');
const fwd = $('[data-mvb=a2][data-to=screen]'); await click(fwd); ok($('.kcol[data-col=screen]').textContent.includes('Bagus'), 'moved forward');
await click($('#undo')); ok($('.kcol[data-col=applied]').textContent.includes('Bagus'), 'undo move');
// bulk reject
const cb = $('[data-sel=a2]'); cb.checked = true; cb.dispatchEvent(new w.Event('change', { bubbles: true })); await sleep();
ok(txt().includes('1 selected'), 'selection'); await click($('#bulkrej')); ok($('#f-rt').value.includes('Dear'), 'polite template');
$('#f-rr').value = 'Knockout answer'; await submit($('#dlg form')); ok(!$('.kcol[data-col=applied]').textContent.includes('Bagus'), 'bulk rejected');
await click($('[data-pop=pj]')); await click($('[data-pj=j2]')); ok(txt().includes('Warehouse Supervisor'), 'pipeline job switch');
// profile: scorecard
await nav('app-a5'); ok(txt().includes('Fitri Handayani') && txt().includes('Screening answers'), 'profile');
await click($('[data-card]')); ok($('#dlg').open, 'scorecard dialog');
await submit($('#dlg form')); ok($('#dlg').textContent.includes('Rate every competency'), 'scorecard validation');
for (const b of $$('#dlg [data-sc][data-n="4"]')) await click($(`#dlg [data-sc="${b.dataset.sc}"][data-n="4"]`));
await click($(`#dlg [data-rec][data-v="Yes"]`)); await submit($('#dlg form')); ok($('#toast').textContent.includes('Scorecard saved') && txt().includes('Average'), 'scorecard saved');
// schedule interview
await nav("app-a12"); await click($('[data-mv=hr]')); ok($('#dlg').open && $$('#dlg input[name=s]').length === 3, 'schedule dialog with 3 slots');
ok(!/12:00|12:30/.test($('#dlg').textContent.replace(/12:00–13:00|11:30–13:00/g, '')), 'no lunch slots');
await submit($('#dlg form')); ok(txt().includes('Waiting for candidate'), 'interview proposed');
// offer compose + approvals + send
await nav('app-a20'); ok(txt().includes('Waiting for approval'), 'offer draft');
await click($('[data-oap=h3]')); ok(!$('#osend').disabled, 'approvals complete'); await click($('#osend')); ok(txt().includes('Waiting for the candidate'), 'offer sent');
await nav('app-a3'); await click($('[data-pop=mv]')); await click($('.pop [data-mv=offer]')); await click($('#ocomp')); await submit($('#dlg form')); ok(txt().includes('Waiting for approval'), 'compose offer');
// duplicates
await nav('app-a44'); ok(txt().includes('Possible duplicate'), 'duplicate detection');
// job editor
await nav('jobedit-new'); await submit($('#jef')); ok($$('.field.err').length >= 3, 'job validation');
await type($('#f-title'), 'Sous Chef Trainer'); $('#f-dept').value = 'cq'; $('#f-dept').dispatchEvent(new w.Event('input', { bubbles: true }));
$('#f-hm').value = 'm5'; $('#f-hm').dispatchEvent(new w.Event('input', { bubbles: true })); await type($('#f-min'), '8'); await type($('#f-max'), '11'); await type($('#f-resp'), 'Train kitchen teams');
await click($('#addq')); await type($('#f-qs_0_txt'), 'Do you have a food handler certificate?'); const ko = $('[data-eko="0"]'); ko.checked = true; ko.dispatchEvent(new w.Event('change', { bubbles: true })); await sleep();
await submit($('#jef')); ok(txt().includes('Sous Chef Trainer') && $('#toast').textContent.includes('published'), 'job published');
await nav('pool'); ok($$('tbody tr').length > 20, 'talent pool'); await type($('#pq'), 'barista'); ok($$('tbody tr').length >= 1, 'pool search');
// language + theme
await click($('[data-lang=id]')); ok($('#nav').textContent.includes('Kandidat') && $('#top').textContent.includes('Karier'), 'ID language');
await nav('dash'); ok(txt().includes('Perlu tindakan Anda'), 'ID dashboard');
await click($('[data-role=cand]')); ok(txt().includes('Bantu 1.800'), 'ID careers');
await click($('[data-lang=en]'));
await click($('[data-pop=more]')); await click($('.pop [data-theme=light]')); ok(d.body.classList.contains('light'), 'light theme');
d.documentElement.dataset.theme = 'dark'; await sleep(); ok(d.body.classList.contains('light'), 'menu override beats host');
await click($('[data-pop=more]')); await click($('.pop [data-theme=""]')); d.documentElement.dataset.theme = 'light'; await sleep(); ok(d.body.classList.contains('light'), 'follows host data-theme');
await click($('[data-pop=more]')); await click($('#reset')); ok(txt().includes('Help 1,800'), 'reset');
ok(!errs.length, 'no errors ' + errs.join(' | '));
console.log(`${pass}/${pass + fail}`);
})().catch(e => { console.log('CRASH', e.message); console.log(`${pass}/${pass + fail}`); });
