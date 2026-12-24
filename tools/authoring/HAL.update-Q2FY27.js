// HAL Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 board meeting and results).
// Writes data/raw/HAL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/HAL.json; the old estimates are the initiation's (history.json).
// Usage: node src/model.js HAL && node tools/authoring/HAL.update-Q2FY27.js && node src/model.js HAL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HAL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HAL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`HAL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 13-Nov-2026 close). HAL held no Q2 earnings call that we could find (its calls follow
// the annual results); management targets are as reported by PL Capital, and guidance is from the Q4FY26 call.
const SRC = {
  scr: { t: 'Screener.in quarterly results, consolidated (Sep-2026 quarter; other income includes the share of JV profit)', url: 'https://www.screener.in/company/HAL/consolidated/' },
  psu: { t: 'Indian PSU, "HAL Q2 Results: Revenue Rises 15%, Net Profit Jumps 16%; Operating Margins Disappoint", 12-Nov-2026', url: 'https://indianpsu.com/?p=42095' },
  cof: { t: 'Cofacto/CompoundingAI, HAL Q2 FY27 results analysis (filing-based: JV share, material cost, liquidity; Q4FY26 call guidance), 12-Nov-2026', url: 'https://compoundingai.in/market-news/hal-q2-fy27-results-analysis' },
  pl: { t: 'PL Capital, Hindustan Aeronautics Q2FY27 result update "Mixed Q2, growth contingent on LCA deliveries", 13-Nov-2026', url: 'https://plindia.com/ResReport/HNAL-13-11-26-PL.pdf' },
  mb: { t: 'Multibagg, "HAL shares fall despite Q2 profit rise" (CNBC-TV18 poll, post-results broker targets), 13-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/hal-shares-q2-market-reaction-cmwevf2de001c2cqxd3k7ghaa' },
  call: { t: 'HAL Q4FY26 earnings call, May-2026 (transcript filed with BSE), as cited by Cofacto 12-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=344500e7-2fff-4cc6-a792-c4693e0340f6.pdf' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E applied to last year's quarter. Revenue = Q2FY26 x FY27E growth
// (11.06%); EBITDA margin = Q2FY26 23.5% less the 60 bp FY27E fade (29.0% vs FY26 29.6%); other income (incl. JV) and
// depreciation = FY27E x Q2FY26's share of FY26 (895/3,743 and 226/1,355); tax 25%; 66.88 cr shares.
const q2fy26 = { rev: 6628.61, ebitda: 1558, oi: 895, dep: 226, pbt: 2227, pat: 1669, eps: 24.96 };
const q1 = { rev: 5515, ebitda: 1527, oi: 912, dep: 304, pbt: 2134, pat: 1590, eps: 23.77 };
const act = { rev: 7613.25, ebitda: 1739, oi: 1085, dep: 258, pbt: 2566, pat: 1936, eps: 28.94 };
const est = { rev: q2fy26.rev * (36750 / 33089) };
est.ebitda = est.rev * (q2fy26.ebitda / q2fy26.rev - 0.006); est.oi = 3963 * 895 / 3743; est.dep = 1525 * 226 / 1355;
est.pbt = est.ebitda + est.oi - est.dep; est.pat = est.pbt * 0.75; est.eps = est.pat / 66.88;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: 1855, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0', note: 'Consensus = CNBC-TV18 poll' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 1855 / 7400 * 100, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true, note: 'Consensus margin = poll EBITDA on ~₹7,400 cr revenue (indicative)' },
    { k: 'Other income incl. JV share (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: q2fy26.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated, Screener basis (EBITDA before other income; other income includes the ₹96.5 cr share of JV profit). GAM est. = the initiation\'s FY27E path on Q2FY26: revenue +11.1% YoY, EBITDA margin 60 bp below Q2FY26, other income and depreciation at Q2FY26\'s share of the year, tax 25%. The consensus margin is indicative: the poll gave EBITDA only.',
  src: [SRC.scr, SRC.psu, SRC.mb, SRC.pl],
};

// The page's two side tables are headed QoQ / YoY CC (built for IT): here they carry P&L line growth (%), as reported.
const ops = {
  verticals: [['Revenue (QoQ / YoY %)', 38.0, 14.9], ['Gross profit', 12.0, 8.5], ['Employee cost', -1.2, 12.8], ['Other expenses', 43.2, -4.6], ['EBITDA', 13.9, 11.7], ['Other income excl. JV', 9.8, 11.3], ['PAT after JV share', 21.8, 16.0]],
  geos: [['H1FY27 revenue (YoY %)', null, 14.7], ['H1FY27 EBITDA', null, 15.0], ['H1FY27 other income', null, 15.5], ['H1FY27 PAT after JV share', null, 15.5], ['FY27 guidance: revenue', null, 11.0]],
  kpis: [
    ['Gross margin (%)', '52.9', '65.3', '−312 bp YoY (56.1%): more new-build manufacturing in the mix (PL)'],
    ['Net material cost (% of revenue)', '47.1', '—', 'Q2FY26: 44.0% (filing, via Cofacto)'],
    ['EBITDA margin (%)', '22.8', '27.7', 'H1 24.9% (flat YoY); FY27 guidance 30-31% needs ~35% in H2'],
    ['Share of JV profit (₹ cr)', '96.5', '11.6', 'Q2FY26: ₹7.3 cr'],
    ['Effective tax rate (%)', '25.5', '25.7', ''],
    ['GE F404 engines received (cumulative)', '14 (Oct-26)', '—', '~27 Tejas Mk1A airframes built, awaiting final testing (PL)'],
    ['Tejas Mk1A deliveries targeted by Mar-27', '~10', '—', 'None delivered by 30-Sep-2026; our initiation assumed few'],
    ['Order prospects, next two years (₹ trn)', '~1.0', '—', 'ALH, Su-30 upgrade, Dornier, engines; LMRH AoN ~₹20,000 cr (PL)'],
    ['Order book (₹ cr)', 'n.d.', '2,54,538 (Mar-26)', 'Not disclosed with the Q2 results'],
    ['Cash and bank balances (₹ cr)', '47,449', '46,197 (Mar-26)', 'H1 CFO/PAT 0.46x: inventory build ahead of deliveries'],
  ],
  src: [SRC.pl, SRC.cof, SRC.scr],
};

const quotes = [
  ['PL Capital, reporting management', 'HAL received a total 14 F404-IN20 engines till Oct\'26 with management targeting to deliver 10 aircraft by Mar\'27.', 'pl'],
  ['PL Capital, reporting management', 'LCA Mk1A execution visibility is improving, with 14 GE F404 engines received till Oct\'26, ~27 airframes built (awaiting final testing) and ~10 aircraft targeted for IAF delivery by Mar\'27.', 'pl'],
  ['PL Capital', 'HAL order prospects remain strong with ~INR1.0trn over the next two years across ALH helicopters, Su-30 upgrades, Dornier aircraft and engine programmes.', 'pl'],
  ['HAL management, Q4FY26 call (FY27 guidance)', 'double-digit revenue growth', 'call'],
  ['HAL management, Q4FY26 call (on FY26)', 'Operating EBITDA was at 30% of the revenue', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Revenue growth (%)', [11.1, 16.2, 16.4], F.salesGrowth.map(r1)],
    ['Manufacturing revenue (₹ ’000 cr)', [11.8, 16.5, 22.0], [12.5, 16.5, 22.0]],
    ['EBITDA margin (%)', [29.0, 28.5, 28.0], F.ebitda.map((e, i) => e / F.sales[i] * 100)],
    ['Non-treasury other income (₹ ’00 cr)', [6, 6, 6], [7.5, 7, 7]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'HAL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Revenue ahead, margin on our path, PAT lifted by other income. Target ₹' + n0(V.tp) + '; the stock has run past it: SELL',
  verdict: `A beat on revenue (+3% vs our path) and PAT (+8%, from other income and JVs), in line on margin (22.8%). Mix moves estimates: FY27E EPS +1%, FY28E (1)%. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, up 3% since initiation, the stock is ${Math.abs(up)}% above it: SELL (was HOLD).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+14.9% YoY, H1 +14.7%), 3% above our ₹${n0(est.rev)} cr and ahead of the 10-12% guidance, on better execution of manufacturing.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 22.8% (−65 bp YoY): on our path (22.9%) but 6% below the CNBC-TV18 poll (₹1,855 cr). Gross margin fell 312 bp YoY to 52.9% as new-build manufacturing grew faster than overhaul.`,
    `PAT ₹${n0(act.pat)} cr (+16% YoY), 8% above our ₹${n0(est.pat)} cr: other income +11% and JV profit of ₹96.5 cr (₹7 cr a year ago).`,
    'Tejas Mk1A: 14 GE F404 engines received by Oct-26, ~27 airframes built and ~10 deliveries targeted by Mar-27 (PL). We pull ₹700 cr of FY27E manufacturing forward, cut margins 25-50 bp for mix and keep the 25.5x Sep-28E P/E.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s central call: revenue growth returns as manufacturing ramps, but the mix costs margin. HAL\'s overhaul (ROH) work earns more than new-build aircraft; Q2 gross margin fell 312 bp YoY and the H1 EBITDA margin was 24.9%. Management\'s 30-31% FY27 margin guidance needs ~35% in H2 against 32.0% in FY26 H2; we model 28.5% for the year (H2 ~30.5%).',
    'Tejas Mk1A is closer: 14 engines in hand and ~27 airframes built. Even so, no aircraft had been handed over by the update date and the ~10 targeted by Mar-27 is half the ~20 once guided for FY27. We add ₹700 cr to FY27E manufacturing (FY27E revenue +13%, from +11%) but leave FY28-29E unchanged: the fleet ramp still depends on GE supply, radar and weapons integration.',
    'Earnings barely move (FY27E EPS +1%, FY28E (1)%, FY29E flat): higher JV and other income offset the margin cut. The target slips ₹10 to ₹' + n0(V.tp) + '. What changed is the price: ₹' + n0(M.price.last) + ' is 7% above our value, which takes the stock below the house SELL line. The street (all seven brokers we found at HOLD or better, targets ₹5,250-6,350) values HAL at 30-35x forward earnings; our 25.5x is HAL\'s own median forward multiple adjusted for the sector\'s move, and the quarter gives no reason to change it.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 25.5x Sep-28E EPS, from HAL's own one-year-forward P/E median since Apr-2021 adjusted for the defence sector's move (initiation). Six weeks on, nothing rolls forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 13-Nov-2026 close of ₹${n0(M.price.last)}. EV/EBITDA (₹${n0(ev.value)}) is also just below the price; only the DCF (₹${n0(dcf.value)}, 6% terminal growth) is above it. Post-results broker targets: Nuvama HOLD ₹5,250, CLSA ₹5,625, Goldman Sachs ₹5,870, PL ₹5,943, Citi ₹6,175, Nomura ₹6,314, HSBC ₹6,350: our target is below all of them.`,
    scen: [['Bear', SC.bear.tp, '11.5x: Tejas slips again, margin drifts to ~27%'], ['Base', V.tp, '25.5x Sep-28E'], ['Bull', SC.bull.tp, '34.5x: Tejas at 24 a year from FY28, big ALH/Su-30 orders, margin 29-30%']],
  },
  risks: [
    'Upside risk to our SELL: Tejas Mk1A deliveries start in Q3/Q4 and a re-rating follows (Jefferies calls even one aircraft a trigger); large orders (LMRH, Su-30 upgrade, 143 ALH) land early.',
    'Margins: H2 delivers management\'s 30-31% rather than our ~30.5%, e.g. through provision write-backs as in FY26.',
    'Downside: Tejas slips again (engines, radar, weapons); liquidated damages; mix pushes margins below 27%.',
    'Working capital: H1 CFO was 0.46x PAT as inventory built ahead of deliveries; customer advances could slow.',
    'Policy: HAL depends on a single customer (the Ministry of Defence) and on DIPAM for dividends and stake sales.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results (as filed and reported), results-day news, the CNBC-TV18 poll, broker notes dated 12-13 Nov-2026, and the 13-Nov closing price (Screener.in). HAL held no Q2 earnings call that we found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HAL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}`);
