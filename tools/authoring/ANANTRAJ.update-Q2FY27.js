// Anant Raj Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results).
// Writes data/raw/ANANTRAJ/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ANANTRAJ.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js ANANTRAJ && node tools/authoring/ANANTRAJ.update-Q2FY27.js && node src/model.js ANANTRAJ
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ANANTRAJ', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ANANTRAJ.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`ANANTRAJ model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 29-Oct-2026 close). The board declared results after market hours on Wed 28-Oct-2026
// (presentation signed 19:45 IST). No earnings call for Q2FY27 had been held by the update date (none listed by
// Sovrenn or Quartr; the company holds calls days after results), so management statements are from the presentation.
const SRC = {
  ppt: { t: 'Anant Raj Q2 & H1 FY27 investor presentation, filed with NSE/BSE 28-Oct-2026 (19:45 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/a2512159-2289-49d9-9269-e9ffdc3bca4d.pdf' },
  fpj: { t: 'Free Press Journal, 28-Oct-2026 (consolidated statement: revenue, total income, total expenses, PAT, EPS; Q2FY26 and H1 comparatives)', url: 'https://www.freepressjournal.in/business/anant-raj-q2-fy27-net-profit-jumps-to-15649-crore-driven-by-steady-revenue-growth' },
  sov: { t: 'Sovrenn results table, consolidated (declared 28-Oct-2026 19:49 IST; depreciation, finance cost, tax)', url: 'https://www.sovrenn.com/financial-results/anant-raj' },
  scr: { t: 'Screener.in quarterly results, consolidated (operating profit, depreciation, tax) and daily price series (NSE close 29-Oct-2026)', url: 'https://www.screener.in/company/ANANTRAJ/consolidated/' },
};

// GAM's Q2 estimate = the path in the initiation (old forecasts from the frozen 30-Sep model, public/frozen/ANANTRAJ.json).
// Data centres: the stated quarterly step Rs90 -> 100 -> 115 -> 135 cr (segments.dc._why), so Rs100 cr. Real estate,
// other income, depreciation and interest: no quarterly path was stated, so what remained of each FY27E line after
// Q1FY27 is spread evenly over Q2-Q4. Operating margins 22.5% (real estate) and 70% (data centres); tax 21% (FY27E).
const OF = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ANANTRAJ.json'), 'utf8')).forecast.F;
// Q1FY27: Q1 presentation (11-Aug-2026) and H1 less Q2 from the Q2 presentation; Q1 other income, depreciation, interest as in the initiation.
const q1 = { rev: 631.4, dc: 90, re: 541.4, oi: 19.4, dep: 16, int: 1.2, pbt: 373.11 - 187.78, pat: 305.68 - 156.49, eps: 4.16 };
q1.ebitda = 418.11 - 215.37 - q1.oi; // H1 EBITDA incl. other income less Q2, less Q1 other income
const est = { re: (OF.seg.re.revenue[0] - q1.re) / 3, dc: 100, oi: (OF.otherIncome[0] - q1.oi) / 3, dep: (OF.dep[0] - q1.dep) / 3, int: (OF.interest[0] - q1.int) / 3 };
est.rev = est.re + est.dc; est.ebitda = est.re * 0.225 + est.dc * 0.70;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - 0.21); est.eps = est.pat / sh;
// Q2FY27 actual: presentation (revenue, data centres, EBITDA incl. other income, PBT, PAT), FPJ (total income), Screener/Sovrenn (depreciation).
const act = { rev: 661.53, dc: 115.41, oi: 678.95 - 661.53, dep: 26, int: 1.1, pbt: 187.78, pat: 156.49, eps: 4.36 };
act.re = act.rev - act.dc; act.ebitda = 215.37 - act.oi; // company EBITDA includes other income; ours does not
// Q2FY26: total income ₹640.89 cr (FPJ); EBITDA incl. other income = Q2FY27's ₹215.37 cr / 1.2104 (+21.04% YoY, presentation).
const yq = { rev: 630.79, dc: 35.47, re: 595.32, oi: 640.89 - 630.79, dep: 11, pbt: 164.43, pat: 138.18, eps: 4.02 };
yq.ebitda = 215.37 / 1.2104 - yq.oi;
const mg = o => o.ebitda / o.rev * 100;
const pv = (a, e) => (a / e - 1) * 100, sgn = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}%`;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: '  Real estate (₹ cr)', a: act.re, e: est.re, c: null, y: yq.re, q: q1.re, f: 'n0' },
    { k: '  Data centres & cloud (₹ cr)', a: act.dc, e: est.dc, c: null, y: yq.dc, q: q1.dc, f: 'n0' },
    { k: 'EBITDA ex other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n1' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's path: data centres ₹100 cr (stated path ₹90 / 100 / 115 / 135 cr); real estate, other income, depreciation (est. ₹${r1(est.dep)} cr, actual ₹${act.dep} cr) and interest = what remained of FY27E after Q1, spread evenly over Q2-Q4 (real estate (₹${n0(OF.seg.re.revenue[0])} cr − ₹541 cr) / 3); operating margin 22.5% real estate, 70% data centres; tax 21%. EBITDA excludes other income (the company's ₹215 cr includes it). Data centres = the presentation line "Data Center, Infrastructure and Allied services"; real estate = the rest. PAT is consolidated (minorities are about ₹2 cr a year). No consensus or broker preview with Q2 numbers was found by the update date.`,
  src: [SRC.ppt, SRC.fpj, SRC.sov, SRC.scr],
};

const reMg = (act.ebitda - act.dc * 0.70) / act.re * 100;
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'Revenue and profit (₹ cr, Q2FY27)', geosHead: 'Lines below operating profit', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [[`Real estate (${n0(act.re)})`, g(act.re, q1.re), g(act.re, yq.re)], [`Data centres and cloud (${n0(act.dc)})`, g(act.dc, q1.dc), g(act.dc, yq.dc)], [`Revenue from operations (${n0(act.rev)})`, g(act.rev, q1.rev), g(act.rev, yq.rev)], [`EBITDA ex other income (${n0(act.ebitda)})`, g(act.ebitda, q1.ebitda), g(act.ebitda, yq.ebitda)], [`PAT (${n0(act.pat)})`, g(act.pat, q1.pat), g(act.pat, yq.pat)]],
  geos: [[`Other income (${n0(act.oi)})`, g(act.oi, q1.oi), g(act.oi, yq.oi)], [`Depreciation (${n0(act.dep)})`, g(act.dep, q1.dep), g(act.dep, yq.dep)], [`Profit before tax (${n0(act.pbt)})`, g(act.pbt, q1.pbt), g(act.pbt, yq.pbt)]],
  kpis: [
    ['Data-centre and cloud revenue (₹ cr)', n0(act.dc), n0(q1.dc), `${g(act.dc, q1.dc)}% QoQ, ${r1(act.dc / yq.dc)}x YoY; ${r1(act.dc / act.rev * 100)}% of revenue; H1 ₹205 cr`],
    ['Real-estate revenue (₹ cr)', n0(act.re), n0(q1.re), `${g(act.re, yq.re)}% YoY: Ashok Estate plots and the floors are delivered or nearly so; no new project launched`],
    ['Real-estate operating margin, our allocation (%)', r1(reMg).toFixed(1), '22.0', 'Total operating profit less data centres at 70% (71% in Q1)'],
    ['Operational IT load (MW)', '28', '28', '63 MW by end-FY27 reiterated; 357 MW by FY32; AI-enabled services to start in FY27'],
    ['Tax and other items (% of PBT)', r1((act.pbt - act.pat) / act.pbt * 100).toFixed(1), r1((q1.pbt - q1.pat) / q1.pbt * 100).toFixed(1), 'H1 18.1%; statutory rate 25.17%; the low rate is not explained in the filings'],
    ['The Estate One (₹2,180 cr sales value)', 'Not launched', 'Ready for launch', 'RERA cleared by Aug-26; still "to be launched soon" on 28-Oct; The Estate Apartments 2 also pending'],
    ['Next group housing (6.38 acres, ₹2,886 cr)', 'Licence in Q3FY27', '–', 'Licence "at an advanced stage"; Phase V (9.1 acres) approvals expected in Q4FY27'],
    ['Credit rating (Infomerics)', 'A− Stable / A2+', 'A− / A2+ on watch', 'Watch placed 5-May-26 after the ED search; now "improved" to Stable outlook'],
    ['Ashok Cloud demerger (1:1)', 'Awaiting NOCs', 'Board approved', 'Bank NOCs received; exchange/SEBI letters "shortly"; not in our numbers'],
  ],
  src: [SRC.ppt, SRC.scr],
};

const quotes = [
  ['Company, Q2FY27 investor presentation', 'The Company expects to achieve an aggregate IT load capacity of 63 MW by the end of FY 2026-27 along with AI enabled Infrastructure/ Workload.', 'ppt'],
  ['Company, Q2FY27 investor presentation', 'RERA approval for the new Group Housing (The Estate One) ... has been received besides license and other approvals ... The Project is to be launched soon.', 'ppt'],
  ['Company, Q2FY27 investor presentation', 'License of another group housing over 6.38 acres in Sector 63 A, Gurugram, is at an advanced stage and expected to be received in Q3 of the current year.', 'ppt'],
  ['Company, Q2FY27 investor presentation, on the Ashok Cloud demerger', 'The Company expects to receive the requisite NOCs from the Stock Exchanges/SEBI shortly.', 'ppt'],
  ['Company, Q2FY27 investor presentation', 'Construction of The Estate Residences (Luxury Group Housing) is progressing fast and remains on track for delivery within the stated timelines.', 'ppt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const pc = (n, o) => n.map((v, i) => (v / o[i] - 1) * 100), dPat = pc(F.pat, old.pat), dEps = pc(ne, oe);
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
    ['Real-estate revenue (₹ cr)', OF.seg.re.revenue, F.seg.re.revenue],
    ['Data-centre revenue (₹ cr)', OF.seg.dc.revenue, F.seg.dc.revenue],
    ['Real-estate operating margin (%)', [22.5, 23.0, 23.5], [22.0, 22.5, 23.0]],
    ['Depreciation (₹ cr)', OF.dep, F.dep],
    ['Tax rate (%)', [21, 22, 23], [19, 22, 23]],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), nav = V.blend.methods.find(m => m.key === 'sotp');
const OB = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ANANTRAJ.json'), 'utf8')).forecast.dcf.blend.methods.find(m => m.key === 'pb').metric; // initiation Sep-28E book
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'ANANTRAJ', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Data centres run ahead, housing stalls before The Estate One. Target unchanged at ₹520; the fall in the price takes us to HOLD',
  verdict: `Revenue ${r1(-pv(act.rev, est.rev))}% below our path but PAT ${r1(pv(act.pat, est.pat))}% above it: data centres beat by ${Math.round(pv(act.dc, est.dc))}%, real estate missed by ${Math.round(-pv(act.re, est.re))}%, and a 17% tax rate filled the gap. FY27E EPS is unchanged and FY28-29E falls ${r1(-dEps[1])}-${r1(-dEps[2])}%; Sep-28E book moves ${r1(Math.abs(pv(pb.metric, OB)))}% and the target stays ₹${n0(V.tp)}. The stock has fallen ${r1(-pv(M.price.last, prev.price))}% since our 30-Sep SELL (₹${n0(prev.price)} to ₹${n0(M.price.last)}), leaving ${Math.round(V.upside)}% upside: HOLD on the house rule.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (${sgn(pv(act.rev, yq.rev))} YoY, ${sgn(pv(act.rev, q1.rev))} QoQ), ${r1(-pv(act.rev, est.rev))}% below our path. EBITDA ex other income ₹${n0(act.ebitda)} cr: the ${r1(mg(act))}% margin beat our ${r1(mg(est))}% only because data centres were a bigger share. PAT ₹${n0(act.pat)} cr (${sgn(pv(act.pat, yq.pat))} YoY) was ${r1(pv(act.pat, est.pat))}% above our ₹${n0(est.pat)} cr: tax and other items took ${r1((act.pbt - act.pat) / act.pbt * 100)}% of PBT, not our 21%.`,
    `Data centres ₹${n0(act.dc)} cr (${sgn(pv(act.dc, q1.dc))} QoQ, ${r1(act.dc / yq.dc)}x YoY) on an unchanged 28 MW: built capacity is being handed over faster than we assumed and is now ${Math.round(act.dc / act.rev * 100)}% of revenue. 63 MW by end-FY27 reiterated.`,
    `Real estate ₹${n0(act.re)} cr (${sgn(pv(act.re, yq.re))} YoY, ${Math.round(-pv(act.re, est.re))}% below our path): the plotted and floor projects are delivered and The Estate One, RERA-cleared since August, was still "to be launched soon". H2 has nothing new to book, and the real-estate margin (${r1(reMg)}% on our allocation) is below our 22.5%.`,
    `What changed: FY27E real-estate revenue −5% (₹${n0(F.seg.re.revenue[0])} cr) and margins −50 bp; data centres up (FY27E ₹${n0(F.seg.dc.revenue[0])} cr, FY28E ₹${n0(F.seg.dc.revenue[1])} cr); depreciation up; FY27E tax 19%. The P/B method and ${pb.mult}x Sep-28E multiple are unchanged; the rating moves only because the price fell.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter fits both halves of our initiation thesis, pulling in opposite directions. Data centres are earning faster than we feared: Q2 revenue annualises to ₹${n0(act.dc * 4)} cr on the 28 MW declared operational in August 2025. We lift FY28E data-centre revenue to ₹${n0(F.seg.dc.revenue[1])} cr, about ${Math.round(F.seg.dc.revenue[1] / 1200 * 100)}% of the ₹1,200 cr a year management expects from 63 MW (two-thirds before), and keep FY29E at ₹1,200 cr. We hold the 70% margin: none was disclosed for the quarter.`,
    `Real estate is the weak spot we flagged. The presentation reports no new launch since The Estate Apartments in Q1FY26, so revenue falls as the older projects finish. We assume ₹575 cr a quarter in H2 (FY27E ₹${n0(F.seg.re.revenue[0])} cr, ${sgn(pv(F.seg.re.revenue[0], 2335.11))} YoY, from +1%) and keep +9% / +10% for FY28-29E off the lower base. That still needs The Estate One (₹2,180 cr) and the next group housing (₹2,886 cr, licence expected in Q3) to be launched and sold in FY27-28.`,
    `Net: FY27E PAT is unchanged (the lower tax rate offsets lower revenue and ₹${n0(F.dep[0] - OF.dep[0])} cr more depreciation); FY28E ${sgn(dPat[1])} and FY29E ${sgn(dPat[2])}. Sep-28E book per share moves under 1%, so the target holds. Two smaller positives: Infomerics has lifted the watch it placed on the rating after the May 2026 ED search (now A− Stable), and the Ashok Cloud demerger (1:1) has its bank NOCs and awaits the exchanges and SEBI. The demerger stays outside our numbers.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)} per share (was ₹${r1(OB)})`, Math.round(pb.value)],
      ['NAV, sum of the parts (cross-check)', 'At 1.0x; data centres re-run on the new revenue path (DCF of the funded 117 MW); other parts as at initiation', Math.round(nav.value)],
    ],
    text: `We keep the method and multiple: ${pb.mult}x one-year-forward P/B on Sep-28E book, the stock's own median since April 2023 adjusted for the realty peers' move over the same window. A month on, only the earnings path changed. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 29-Oct-2026 close of ₹${M.price.last} (NSE; ₹463.85 on 28-Oct: the fall from ₹599 came before the results). Our NAV at 1.0x (₹${n0(nav.value)}) is below the share price: the cross-check does not support a higher call.`,
    scen: [['Bear', SC.bear.tp, '1.95x: launches slip again, data-centre handover lags and cloud prices fall'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.7x: The Estate One and the next group housing sell quickly; data-centre capacity handed over as fast as it is built']],
  },
  risks: [
    'Upside: a quick, strong launch of The Estate One (₹2,180 cr) and the next group housing (₹2,886 cr); faster lease-up of the 63 MW.',
    'Upside: the Ashok Cloud demerger lists a pure-play data-centre company that the market values above our P/B and NAV.',
    'Downside: more launch slippage in Gurugram luxury housing; real-estate revenue keeps falling.',
    'Downside: data-centre capex (₹3,000 cr over FY27-28) runs ahead of revenue; cloud pricing falls as capacity arrives.',
    'Governance: related-party land and development-rights transactions; the ED matter; a tax rate well below statutory that the filings do not explain.',
  ],
  estimates,
  keyFinNote: 'Net profit is profit attributable to Anant Raj shareholders; EPS on year-end shares (the company reports EPS on average shares).',
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results (declared after market hours) and investor presentation, results-day news and data tables, and the 29-Oct NSE close (Screener.in daily series). No earnings call for the quarter had been held by that date, and no consensus or broker preview with Q2 numbers was found. Real estate and data centres are our split of the one segment the company reports; their operating profit is our allocation.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ANANTRAJ Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}`);
