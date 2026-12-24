// Tata Communications Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026 results).
// Writes data/raw/TATACOMM/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the model
// (new estimates, target, scenarios) are read from data/models/TATACOMM.json; the old estimates are the initiation's,
// from history.json. Usage: node src/model.js TATACOMM && node tools/authoring/TATACOMM.update-Q2FY27.js && node src/model.js TATACOMM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATACOMM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATACOMM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`TATACOMM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 16-Oct-2026). Results were released during market hours on 15-Oct-2026.
const SRC = {
  pr: { t: 'Tata Communications Q2FY27 press release, 15-Oct-2026', url: 'https://www.tatacommunications.com/press-release/q2-fy2027-financial-results' },
  up: { t: 'Upstox, results-day report, 15-Oct-2026 14:37 IST', url: 'https://upstox.com/news/market-news/earnings/tata-communications-q2-fy-27-result-net-profit-rises-86-digital-platform-revenue-grows-18-6-yo-y/article-201912/' },
  cai: { t: 'CompoundingAI results analysis, 15-Oct-2026 (voice revenue)', url: 'https://compoundingai.in/market-news/tatacomm-q2-fy27-results-analysis' },
  mosl: { t: 'Motilal Oswal 2QFY27 results note (dated 15-Oct-2026; Neutral, TP ₹1,980), via InvestmentGuruIndia 16-Oct-2026', url: 'https://investmentguruindia.com/newsdetail/neutral-tata-communications-ltd-for-the-target-rs-1-980-by-motilal-oswal-financial-services-ltd820602' },
  sahi: { t: 'Sahi results report, 16-Oct-2026 09:58 IST', url: 'https://www.sahi.com/news/tata-communications-q2fy27-revenue-rises-10-to-66-9-billion-as-ebitda-margin-reaches-21-3' },
  scr: { t: 'Screener.in quarterly results (consolidated) and share price', url: 'https://www.screener.in/company/TATACOMM/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E less Q1 actual, spread over Q2-Q4 at a constant QoQ growth rate
// (FY27E revenue ₹27,144 cr less Q1 ₹6,583 cr = ₹20,561 cr over three quarters → +2.0% QoQ), at the 9-month EBITDA margin
// ((5,269 - 1,230) / 20,561 = 19.6%); PAT = EBITDA less a third of the remaining FY27E depreciation (₹2,982 - 739 cr) and finance
// cost (₹740 - 186 cr), plus a third of the remaining other income (₹100 + 93 cr), taxed at 26%.
const est = (() => {
  let lo = 0, hi = 0.1;
  for (let i = 0; i < 60; i++) { const g = (lo + hi) / 2, s = 6583 * ((1 + g) + (1 + g) ** 2 + (1 + g) ** 3); if (s > 20561) hi = g; else lo = g; }
  const rev = 6583 * (1 + lo), ebitda = rev * (5269 - 1230) / 20561;
  const pat = (ebitda - (2982 - 739) / 3 - (740 - 186) / 3 + (100 + 93) / 3) * 0.74;
  return { g: lo * 100, rev, ebitda, pat, eps: pat / sh };
})();
// Actuals: press release (attributable PAT) and Screener; segments from the press release (core = data less digital) and the
// initiation's data pack for earlier quarters (segments.json). Voice: -8.9% YoY (CompoundingAI); subsidiaries by difference.
const act = { rev: 6688, data: 5810, digital: 3016, ebitda: 1422, oi: -20, int: 198, pat: 341 };
act.core = act.data - act.digital; act.voice = 406 * (1 - 0.089); act.subs = act.rev - act.data - act.voice; act.eps = act.pat / sh;
const q1 = { rev: 6583, data: 5708, digital: 2940, core: 2769, voice: 382, subs: 492, ebitda: 1230, oi: -93, int: 186, pat: 134 };
q1.eps = q1.pat / sh;
const y = { rev: 6100, data: 5179, digital: 2542, core: 2637, voice: 406, subs: 515, ebitda: 1174, oi: -38, int: 202, pat: 183 };
y.eps = y.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const cons = { rev: 6790, m: 20.0 }; cons.ebitda = cons.rev * cons.m / 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: y.rev, q: q1.rev, f: 'n0', note: 'Consensus = Motilal Oswal estimate' },
    { k: 'Data revenue (₹ cr)', a: act.data, e: null, c: null, y: y.data, q: q1.data, f: 'n0' },
    { k: 'Digital portfolio revenue (₹ cr)', a: act.digital, e: null, c: null, y: y.digital, q: q1.digital, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.m, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: (100 + 93) / 3, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue less Q1 actual spread over Q2-Q4 at a constant +${r1(est.g)}% QoQ, at the 9-month EBITDA margin of ${r1(mg(est))}%; PAT after a third of the remaining FY27E depreciation, finance cost and other income, 26% tax. Consensus = Motilal Oswal's pre-results estimate (revenue ₹6,790 cr; EBITDA margin 130 bp below the actual, i.e. ~20.0%); no poll found. PAT is attributable (after minorities). Q1FY27 EBITDA includes a ₹51 cr one-off (₹1,281 cr, 19.4% before it). Other income: negative in all three comparison quarters (FX and fair-value losses).`,
  src: [SRC.pr, SRC.up, SRC.mosl, SRC.scr],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: ['core', 'digital', 'voice', 'subs', 'data', 'rev'].map(k => [{ core: 'Revenue: Core connectivity', digital: 'Revenue: Digital portfolio', voice: 'Revenue: Voice', subs: 'Revenue: Subsidiaries & real estate', data: 'Revenue: Data (core + digital)', rev: 'Revenue: Consolidated' }[k], pc(act[k], q1[k]), pc(act[k], y[k])]),
  geos: [
    ['EBITDA: Consolidated', pc(act.ebitda, q1.ebitda), pc(act.ebitda, y.ebitda)],
    ['EBITDA: before Q1 one-off', pc(act.ebitda, 1281), pc(act.ebitda, y.ebitda)],
    ['Finance cost', pc(act.int, q1.int), pc(act.int, y.int)],
    ['PAT (attributable)', pc(act.pat, q1.pat), pc(act.pat, y.pat)],
  ],
  kpis: [
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `+${Math.round((mg(act) - mg(y)) * 100)} bp YoY; Q1 19.4% before the one-off`],
    ['Digital portfolio EBITDA margin (%)', '(3.6)', '(6.9)', 'Digital losses halved QoQ (company); ~₹109 cr loss vs ~₹203 cr'],
    ['Digital portfolio revenue growth YoY (%)', '18.6', '17.1', 'Partly the weaker rupee (~61-63% of data revenue billed in foreign currency)'],
    ['Core connectivity revenue (₹ cr)', n0(act.core), n0(q1.core), 'Data less digital; ~+6% YoY (MOSL)'],
    ['Net revenue (₹ cr)', '3,680', 'n.a.', '+7.7% YoY, +2.7% QoQ (MOSL)'],
    ['Net debt (₹ cr) / net debt to EBITDA', '~11,200 / 2.2x', '10,400 / 2.1x', 'MOSL; up on capex and working capital'],
    ['Cash capex (₹ cr)', '~810', '691', 'MOSL; FCF ~₹210 cr'],
    ['ROCE (%)', '15.9', 'n.a.', 'MOSL'],
    ['Share price reaction', '+11% intraday on 15-Oct', '', `Close ₹${n0(M.price.last)} on 16-Oct (₹1,657 on 9-Oct)`],
  ],
  src: [SRC.pr, SRC.cai, SRC.mosl, SRC.up, SRC.scr],
  _layoutNote: 'The page labels these tables "Industry vertical" / "Geography" with QoQ CC / YoY CC headers (TCS layout); here they are reported-currency QoQ / YoY changes of business lines and profit lines.',
};

const quotes = [
  ['Ganesh Lakshminarayanan, MD & CEO', 'I am pleased to report a stellar second quarter, with improved profitability across the business.', 'pr'],
  ['Ganesh Lakshminarayanan, MD & CEO', 'Absolute EBITDA growth is a clear sign that our discipline and focus are paying off.', 'pr'],
  ['Ganesh Lakshminarayanan, MD & CEO', 'We continue to see strong demand for DC-to-DC connectivity, a structural growth opportunity where our extensive network assets and ongoing investments give us a distinct advantage.', 'pr'],
  ['Ganesh Lakshminarayanan, MD & CEO', 'As AI emerges as a powerful growth driver, our Unified AI Stack is resonating with customers as it helps bridge the gap between enterprise intelligence and enterprise action.', 'pr'],
  ['Ganesh Lakshminarayanan, MD & CEO', 'We enter the second half of the year with momentum and confidence.', 'pr'],
  ['Motilal Oswal (Neutral, TP ₹1,980)', 'Waiting for sustained improvement in financial performance before turning more constructive; FY27-29E EBITDA raised 3-4% on lower digital losses.', 'mosl'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const IA = { dg: [15, 12, 11], dm: [-4.5, -2, 0.5], cm: [43.5, 43.5, 43.5], oi: [100, 110, 120] };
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
    ['Digital revenue growth (%)', IA.dg, A.businessLines.growth.digital],
    ['Digital EBITDA margin (%)', IA.dm, A.businessLines.margin.digital],
    ['Core EBITDA margin (%)', IA.cm, A.businessLines.margin.core],
    ['Other income (₹ cr)', IA.oi, A.otherIncome],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const rng = a => { const b = a.slice().sort((x, z) => x - z); return `${b[0]}-${b[b.length - 1]}`; };
const epsR = rng([0, 1, 2].map(i => Math.round((ne[i] / oe[i] - 1) * 100))), ebR = rng([0, 1, 2].map(i => Math.round((F.ebitda[i] / old.ebitda[i] - 1) * 100)));
const mgR = rng([0, 1, 2].map(i => Math.round((F.ebitda[i] / F.sales[i] - old.ebitda[i] / old.sales[i]) * 1e4)));
const out = {
  symbol: 'TATACOMM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Digital losses halve and EBITDA jumps 21%: EBITDA estimates up ${ebR}%, upgrade to BUY`,
  verdict: `A clean EBITDA beat on in-line revenue. We raise FY27-29E EBITDA by ${ebR}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside, just over our 15% BUY threshold: upgrade to BUY from HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+9.6% YoY, +1.6% QoQ), in line with our ₹${n0(est.rev)} cr and 1.5% below Motilal Oswal's ₹6,790 cr. Data revenue +12.2% YoY: digital +18.6% (₹3,016 cr), core connectivity ~+6%; voice -8.9%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+21% YoY, +11% QoQ before Q1's one-off), ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path; margin ${r1(mg(act))}% vs our ${r1(mg(est))}%. The swing came from digital: EBITDA margin -3.6% vs -6.9% in Q1, losses halved in one quarter.`,
    `PAT ₹${act.pat} cr (+86% YoY) was only 2% above our ₹${n0(est.pat)} cr: other income was again negative (₹-20 cr) and finance cost rose to ₹198 cr as net debt climbed to ~₹11,200 cr (2.2x EBITDA).`,
    `What changed: digital breakeven is now visible by FY28E rather than FY29E. We lift FY27-29E EBITDA margin by ${mgR} bp and EPS by ${epsR}% (FY27E held back by lower other income and higher interest). The 10x Sep-28E EV/EBITDA is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Tata Communications is a steady core (DC-to-DC and enterprise connectivity at ~44% EBITDA margins) carrying a loss-making digital portfolio, and that the stock would re-rate only when digital losses visibly shrank. Q2 is the first clear evidence: digital margin improved 330 bp QoQ to -3.6% while digital revenue still grew 18.6% YoY, and company EBITDA growth (21% YoY) outpaced revenue (10%) by a wide margin. Management\'s FY27 ambition of double-digit EBITDA growth now looks safe (H1 +15%).',
    `We now model digital EBITDA margin of -3.0% / -0.5% / +1.5% in FY27-29E (was -4.5% / -2.0% / +0.5%) with digital growth of 17% in FY27E (was 15%), and a core margin of 44.5% (was 43.5%; Q2 implies mid-40s). Voice declines faster (-8% FY27E, was -3%). Company EBITDA margin rises to ${r1(F.ebitda[0] / F.sales[0] * 100)}% / ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}%; our FY27E implies H2 at ~20.7%, below Q2's 21.3%, leaving room for upside.`,
    'Below EBITDA, we are more cautious: other income has been negative for three quarters (FX and fair-value losses), so FY27E goes from ₹100 cr to ₹-50 cr, and finance cost is ₹40-45 cr a year higher as net debt rose by ~₹800 cr in Q2. FY27E tax moves to 28% (H1 ~31%). Hence EPS rises less than EBITDA in FY27E. Some of digital\'s revenue growth is the weaker rupee; constant-currency growth is lower.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt incl. leases`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (10x Sep-28E EV/EBITDA: own five-year median 10.8x adjusted for the telecom sector's de-rating; the street uses 8.5-10.5x on data EBITDA) and roll nothing forward: two weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 16-Oct-2026 close of ₹${n0(M.price.last)}: BUY by our rule, though only just (BUY needs 15%). The stock rose as much as 11% on results day; Motilal Oswal (Neutral) moved to ₹1,980 and another house is at Outperform ₹2,600. The DCF (₹${n0(dcf.value)}) remains well below, a reminder that the multiple assumes digital turns profitable.`,
    scen: [['Bear', SC.bear.tp, '9x: rupee strengthens, digital stays loss-making, margin near 20%'], ['Base', V.tp, '10x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '11x (own median): digital breaks even in FY28, margin ~22-23% by FY29']],
  },
  risks: [
    'Digital improvement stalls: Q2 may include favourable mix (interaction/CPaaS) or one-time cost savings; one quarter is not a trend.',
    'Rupee appreciation: ~61-63% of data revenue is billed in foreign currency; FY27 growth is flattered by the weaker rupee.',
    'Below-EBITDA leakage: FX losses in other income, rising finance cost (net debt ~₹11,200 cr) and a volatile tax rate.',
    'Contingent liabilities: DoT licence-fee demands (~₹11,000 cr with interest) and the Canada tax matter.',
    'Capex step-up for subsea cables and AI/cloud platforms (cloud capex still to be decided) could hold back free cash flow.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results and press release, results-day news, the Motilal Oswal results note, and the 16-Oct closing price (Screener.in). The earnings-call transcript was not used (filed later); no call commentary is quoted.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TATACOMM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
