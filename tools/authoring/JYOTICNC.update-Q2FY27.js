// Jyoti CNC Automation Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 results and call).
// Writes data/raw/JYOTICNC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/JYOTICNC.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js JYOTICNC && node tools/authoring/JYOTICNC.update-Q2FY27.js && node src/model.js JYOTICNC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JYOTICNC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JYOTICNC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`JYOTICNC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 4-Nov-2026 close). The investor presentation was filed on 3-Nov-2026 (11:56 IST, corrected
// version 13:05 IST); the call was held on the evening of 3-Nov-2026 (transcript filed with BSE/NSE on 6-Nov-2026: cite the call).
const SRC = {
  ppt: { t: 'Jyoti CNC Q2 & H1FY27 investor presentation (standalone and consolidated P&L, order book), filed with BSE/NSE 3-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=58161cda-04d4-41bd-a52a-ca29e0f13303.pdf' },
  call: { t: 'Jyoti CNC Q2 and H1 FY27 earnings call, 3-Nov-2026 (Parakramsinh Jadeja, CMD; hosted by Elara Capital; transcript filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=87077f47-ba45-41df-b41a-0e2a7604870e.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily prices', url: 'https://www.screener.in/company/JYOTICNC/consolidated/' },
};

// Q2FY27 actual vs the quarter implied by the initiation (30-Sep-2026). Initiation FY27E: 7,000 machines with Q2 "at the
// old run-rate" (6,000 a year = 1,500 a quarter) at Rs34.5 lakh = Rs517.5 cr standalone; Huron net Rs175 cr for the year,
// a quarter of it (Rs43.75 cr) in Q2. EBITDA margin: FY27E 23.5% less Q1 (Rs108.8 cr on Rs508.5 cr) leaves 24.0% for
// Q2-Q4, applied to Q2. Depreciation ~Rs16 cr (Q1 Rs15.1 cr), finance cost (Rs92 cr - Q1 Rs24.3 cr) / 3, other income
// (Rs18 cr - Q1 Rs4.0 cr) / 3, tax 26.5%, 22.74 crore shares.
const est = { mach: 1500, sa: 1500 * 34.5 / 100, huron: 175 / 4 };
est.rev = est.sa + est.huron;
est.mgn = (0.235 * 2590 - 108.8) / (2590 - 508.5) * 100;
est.ebitda = est.rev * est.mgn / 100;
est.pat = (est.ebitda - 16 - (92 - 24.3) / 3 + (18 - 4.0) / 3) * (1 - 0.265);
est.eps = est.pat / 22.74;
const act = { rev: 602.0, ebitda: 131.3, pat: 72.6, eps: 3.19, sa: 587.5, saEbitda: 163.9, mach: 1911 };
const q1 = { rev: 508.5, ebitda: 108.8, pat: 57.1, eps: 2.51, sa: 509.1, saEbitda: 138.7, mach: 1406 };
const ly = { rev: 507.9, ebitda: 124.6, pat: 85.5, eps: 3.76, sa: 448.2, saEbitda: 110.5, mach: 1315 };
const mg = o => o.ebitda / o.rev * 100, smg = o => o.saEbitda / o.sa * 100, real = o => o.sa / o.mach * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Machines sold (standalone)', a: act.mach, e: est.mach, c: null, y: ly.mach, q: q1.mach, f: 'n0' },
    { k: 'Standalone revenue (₹ cr)', a: act.sa, e: est.sa, c: null, y: ly.sa, q: q1.sa, f: 'n0' },
    { k: 'Revenue per machine (₹ lakh)', a: real(act), e: 34.5, c: null, y: real(ly), q: real(q1), f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.mgn, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Standalone EBITDA margin (%)', a: smg(act), e: null, c: null, y: smg(ly), q: smg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated unless stated. GAM est. = the quarter implied by the initiation: 1,500 machines (old 6,000-a-year run-rate) at ₹34.5 lakh, Huron net ₹44 cr (a quarter of FY27E ₹175 cr), EBITDA margin 24.0% (FY27E 23.5% less Q1), finance cost ₹23 cr, tax 26.5%. No consensus figure was found on public sources by the update date.',
  src: [SRC.ppt, SRC.scr],
};

// The page's two small tables have fixed "QoQ CC / YoY CC" headers (built for TCS); here they hold plain QoQ / YoY % change.
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['Machines sold', g(1911, 1406), g(1911, 1315)], ['Entry-level machines', null, g(1802, 1237)], ['Mid-range machines', null, g(98, 69)], ['High-end machines', null, g(11, 9)], ['Standalone revenue', g(587.5, 509.1), g(587.5, 448.2)], ['Standalone EBITDA', g(163.9, 138.7), g(163.9, 110.5)], ['Standalone PAT', g(114.9, 87.5), g(114.9, 78.9)]],
  geos: [['Consolidated revenue', g(602.0, 508.5), g(602.0, 507.9)], ['Consolidated EBITDA', g(131.3, 108.8), g(131.3, 124.6)], ['Consolidated PAT', g(72.6, 57.1), g(72.6, 85.5)], ['Order book', g(5082, 4848), null], ['Finance cost', g(13.9, 24.3), g(13.9, 14.2)]],
  kpis: [
    ['Order book (₹ cr)', '5,082', '4,848', 'Intake ₹809 cr, executed ₹575 cr; 36% aerospace & defence, 22% auto, 21% general engineering, 12% EMS'],
    ['Order intake mix (Q2)', '50% auto', '', 'Auto & auto components ~50%, general engineering 27%, A&D 13%: defence tenders slipped a quarter'],
    ['Revenue mix (Q2)', '36% auto', '', 'Auto 36%, general engineering 28%, A&D 21%, EMS 7%, die & mould 1%, others 7%'],
    ['Machines: entry / mid / high-end', '1,802 / 98 / 11', '', 'Q2FY26: 1,237 / 69 / 9; record quarter as the new 10,000-a-year block was put to use'],
    ['Huron contribution (₹ cr)', '~15', '~0', 'Gross dispatches ₹42-44 cr, net of parts and machines bought from Jyoti India; ~₹65 cr of FY26 reversed revenue still pending'],
    ['Gross margin, consolidated (%)', '57.3', '58.2', 'Standalone 55.3% (Q1 52.8%)'],
    ['Inventory days', '~190', '203 (Mar-26)', 'Management target: lower by year-end'],
    ['OCF / EBITDA, H1 (%)', '~47', '6 (H1FY26)', 'H1 OCF ₹112 cr vs ₹13 cr; target ~50%'],
    ['Capex, H1 (₹ cr)', '183', '', 'Foundry last mile; total expansion outlay ₹450-500 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Parakramsinh Jadeja, CMD', 'During the quarter, we dispatched approximately 1,900 machines, marking the highest quarterly dispatches in the history of the company\'s operations.', 'call'],
  ['Parakramsinh Jadeja, CMD', 'We have already touched 3,317 machines and expecting to close to 4,700 plus machines in the next 2 quarters ... We will maintain our 25% commitment, and that will be closer at end of this year.', 'call'],
  ['Parakramsinh Jadeja, CMD (on Huron)', 'Third and fourth quarter, we are seeing a good visibility is on a ramp up on a revenue. And definitely, we are on a track to reach out to close to a INR300 crore of a targets.', 'call'],
  ['Parakramsinh Jadeja, CMD', 'Average realization is no more a number for me there ... But yes, INR32 lakhs to INR35 lakhs is, even in the past also I said the range is going to be there.', 'call'],
  ['Parakramsinh Jadeja, CMD (on H1/H2)', 'It\'s not at a 35%, it\'s a 40%, 60%.', 'call'],
  ['Parakramsinh Jadeja, CMD (on the French investigation)', 'There is no further progresses. Let\'s say it\'s basically status quo there.', 'call'],
  ['Parakramsinh Jadeja, CMD', 'Yes, there is a CNC controller supply chain is increasing ... previously, what the delivery we were getting into controllers ... more than double the time has happened.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const BL = A.businessLines, yrs = ['FY27E', 'FY28E', 'FY29E'];
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Machines sold (000)', [7.0, 9.0, 10.8], yrs.map(y => BL[y].machines / 1000)],
    ['Revenue per machine (₹ lakh)', [34.5, 33.5, 33.0], yrs.map(y => BL[y].realisation)],
    ['Huron net revenue (₹ cr)', [175, 230, 270], yrs.map(y => BL[y].huronNet)],
    ['Finance cost (₹ cr)', [92, 88, 80], A.interest],
  ],
};

const meth = k => V.blend.methods.find(m => m.key === k);
const PM = A.valuation.blend.methods.find(m => m.key === 'pe').multiple;
const pe = meth('pe'), ev = meth('ev'), dcf = meth('dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'JYOTICNC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record 1,911 machines; Huron again holds the margin back. Estimates up ${Math.round(Math.min(...epsChg))}-${Math.round(Math.max(...epsChg))}%, BUY retained`,
  verdict: `Volume beat, margin miss: revenue 7% above our path on record dispatches, EBITDA margin 220 bp below as Huron billed little. We raise FY27-29E EPS by ${Math.round(Math.min(...epsChg))}-${Math.round(Math.max(...epsChg))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+18.5% YoY, +18.4% QoQ), 7% above our ₹${n0(est.rev)} cr: Jyoti dispatched 1,911 machines (record; +45% YoY) against our 1,500 as the new 10,000-a-year block was put to use before the foundry is finished. Revenue per machine fell to ₹30.7 lakh (Q1 ₹36.2 lakh) as entry-level machines were 1,802 of 1,911.`,
    `Standalone is strong (revenue +31%, EBITDA margin 27.9%, +320 bp YoY); the consolidated margin of 21.8% (our 24.0%) is held down by Huron, which carried its costs but added only ~₹15 cr of revenue (licences/end-user certificates pending). PAT ₹${n0(act.pat)} cr, 2% below our ₹${n0(est.pat)} cr; finance cost halved to ₹13.9 cr.`,
    'Order book ₹5,082 cr (+5% QoQ) after ₹809 cr of intake, half of it auto; defence tenders slipped. H1 OCF ₹112 cr (~47% of EBITDA) against ₹13 cr a year ago: the cash-conversion concern from our initiation is easing.',
    `What changed: FY27E machines 7,800 (was 7,000; guide 8,000+) at ₹32.5 lakh (was 34.5), Huron net ₹125 cr (was 175), EBITDA margin 23.0% (was 23.5%), lower finance cost. New ECMS approval (₹1,021 cr over five years, 25% capital subsidy) raises our capex. The 61x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the initiation\'s main execution question, the ramp: 1,911 machines with the foundry still unfinished, and management reiterating "cross 8,000" for FY27 and 25-30% growth for two to three years. We stay below the guide (7,800) but lift FY28-29E volumes by ~9%. The price of volume is mix: entry-level machines dominate and revenue per machine fell to ₹30.7 lakh; we now use ₹32.5 / 32.0 / 31.5 lakh (management: ₹32-35 lakh).',
    'Huron is still the swing factor. It again built more than it could bill (EUR6.5 m of revenue in H1 against a ~EUR28 m year), the ₹65 cr reversed in Q4FY26 is still pending, and the French investigation is "status quo". Management expects ₹80-100 cr in Q3 and close to ₹300 cr for the year; we take ₹125 cr net in FY27E (was ₹175 cr). The standalone margin (27.9%) supports the 25% consolidated goal once Huron bills; we model 23.0% in FY27E (H2 ~24%) and keep 24.5% for FY28-29E.',
    'Below EBITDA, finance cost fell to ₹13.9 cr as working-capital borrowing came down; we cut FY27-29E interest to ₹70 / 68 / 62 cr. Capex rises to ₹275 / 300 / 250 cr (net of subsidy) for the ECMS controller, motor and drive project, whose revenue we do not model. Net: FY27E EPS +4%, FY28-29E +5-6%.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (61x P/E on Sep-28E EPS, derived at initiation from Jyoti's own forward-P/E history since listing and the capital-goods sector's move): the quarter changes earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 4-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 7% on 4-Nov (from ₹967 on 3-Nov) and is 14% above its 30-Oct close of ₹906.`,
    scen: [['Bear', SC.bear.tp, `${PM.bear}x: the ramp slips, realisation falls to ₹30 lakh, Huron stays loss-making, margin ~21%`], ['Base', V.tp, `${PM.base}x Sep-28E`], ['Bull', SC.bull.tp, `${PM.bull}x: 8,000+ machines, Huron licences clear, margin 25-26%`]],
  },
  risks: [
    'Huron: export licences and end-user certificates stay slow (war-time checks), the French investigation leads to penalties or lost customers.',
    'Mix: entry-level machines pull realisation toward ₹30 lakh faster than costs fall; the 25% margin goal slips again.',
    'Supply chain: CNC controller lead times have more than doubled as global machine-tool orders surge.',
    'Ramp: foundry commissioning (new lost-foam technology) and labour for the 16,000-machine capacity.',
    'Working capital and capex: inventory ~190 days; the ECMS project adds ₹400-450 cr gross in a year before subsidies arrive.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results and investor presentation, the 3-Nov-2026 earnings call, and the 4-Nov closing price (Screener.in daily series). No pre-results consensus or post-results broker targets were found on public sources.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JYOTICNC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(est.mgn)}%) PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.map(r1).join('/')}`);
