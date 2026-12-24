// MEDPLUS Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results; the call was held
// on 28-Oct-2026 at 16:00 IST, after the close but on the update date). Writes data/raw/MEDPLUS/research/updates/Q2FY27.json,
// read by public/update.html. New estimates/target come from data/models/MEDPLUS.json; old ones from history.json (initiation).
// Usage: node src/model.js MEDPLUS && node tools/authoring/MEDPLUS.update-Q2FY27.js && node src/model.js MEDPLUS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MEDPLUS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MEDPLUS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`MEDPLUS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'MedPlus Q2FY27 investor presentation, filed with BSE/NSE 27-Oct-2026 (18:16 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8246507a-4ed5-48ed-8920-0e508d057146.pdf' },
  call: { t: 'MedPlus Q2FY27 earnings call, 28-Oct-2026 16:00 IST, as summarised by Sovrenn (28-Oct-2026, 18:27 IST; paraphrased, not a transcript)', url: 'https://www.sovrenn.com/knowledge/medplus-health-services-q2-fy27-concall-82-net-franchisee-outlets-added-outlook' },
  uv: { t: 'Univest, Q2FY27 results (consolidated, results date 27-Oct-2026), 28-Oct-2026 09:06 IST', url: 'https://univest.in/blogs/medplus-health-services-q2-results-fy27-pat-56-crore' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, after Ind AS 116, before other income) and daily closes', url: 'https://www.screener.in/company/MEDPLUS/consolidated/' },
};

// GAM's Q2 estimate is the path stated in the initiation (assumptions _pharmacyWhy / _marginWhy, 30-Sep-2026):
// pharmacy +19% YoY on Q2FY26's Rs1,644.0 cr, diagnostics and others +22% on Rs35.3 cr, EBITDA margin 8.2% (Screener basis),
// other income a quarter of FY27E Rs78 cr, depreciation ~Rs80 cr and finance cost ~Rs34.5 cr (Q1 Rs77.9 / 33.3 cr rising with
// stores), tax 21%, 12.01 cr shares.
const est = { rev: 1644.0 * 1.19 + 35.3 * 1.22 };
est.ebitda = est.rev * 0.082; est.pat = (est.ebitda + 78 / 4 - 80 - 34.5) * 0.79; est.eps = est.pat / 12.01;
est.gm = null; est.opm = 4.2;
const act = { rev: 2037.11, ebitda: 170.06, pat: 56.07, eps: 4.67, gm: 25.1, opm: 4.8, ph: 1993.54 };
const q1 = { rev: 1879.6, ebitda: 133.3, pat: 33.17, eps: 2.76, gm: 24.5, opm: 3.5, ph: 1839.87 };
const yq = { rev: 1679.33, ebitda: 148.85, pat: 55.5, eps: 4.63, gm: 26.1, opm: 5.3, ph: 1644.0 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Pharmacy revenue (₹ cr)', a: act.ph, e: 1644.0 * 1.19, c: null, y: yq.ph, q: q1.ph, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: yq.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'Company operating EBITDA margin (%)', a: act.opm, e: est.opm, c: null, y: yq.opm, q: q1.opm, f: 'pct', bp: true, note: 'Pre-Ind AS 116 (after rent); includes a one-off ₹8 cr retention-bonus reversal' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (pharmacy +19% YoY, diagnostics/others +22%, EBITDA margin 8.2% after Ind AS 116, company operating margin ~4.2%; other income ₹19.5 cr, depreciation ₹80 cr, finance cost ₹34.5 cr, tax 21%). EBITDA here is Screener\'s: before other income and after Ind AS 116 (rent excluded). Q2 EBITDA includes a ₹8.0 cr one-off reversal of the retention-bonus provision; without it the margin is ~7.95%. No pre-results consensus was found.',
  src: [SRC.ppt, SRC.scr, SRC.uv, SRC.call],
};

const ops = {
  verticals: [
    ['Pharmacy retail (₹1,994 cr)', 8.4, 21.3],
    ['Diagnostics (₹41 cr)', 10.7, 23.5],
    ['Consolidated revenue (₹2,037 cr)', 8.4, 21.3],
    ['Gross profit (₹511 cr)', 11.0, 16.3],
    ['Company operating EBITDA (₹98 cr)', 50.7, 10.7],
  ],
  geos: [
    ['Stores (5,642)', 3.0, 14.4],
    ['Franchisee stores (849)', 27.9, null],
    ['Online (omni-channel) revenue (₹111 cr)', 7.2, 26.1],
    ['Stores older than 12 months: revenue', null, 13.2],
  ],
  kpis: [
    ['Tables above', 'Growth in ₹', 'Segments / network', 'Columns read QoQ / YoY reported growth (%), not constant currency (the page heading is generic). GAM calculations from the presentation'],
    ['Net store additions', '166', '146', '219 opened, 53 closed; 312 in H1 against 800+ guided for FY27'],
    ['Private label share of revenue (%)', '21.4', '20.8', 'Pharma 10.7% (11.0%), non-pharma 10.7% (9.8%); Q2FY26 22.0%'],
    ['Gross margin (%)', '25.1', '24.5', 'Q2FY26 26.1%: -110 bp YoY'],
    ['Pharmacy operating EBITDA margin (%)', '4.4', '3.2', 'Pre-Ind AS 116; diagnostics 23.8% (17.8%)'],
    ['Store-level EBITDA margin, 12m+ stores (%)', '11.7', '10.4', 'Store-level operating ROCE 72.0%'],
    ['Franchisee net revenue (₹ cr)', '116', '83', 'Low-margin sales to franchise partners (call)'],
    ['Cash, deposits and investments (₹ cr)', '544', '622', 'Working capital for new stores; OCF ₹37 cr in Q2'],
    ['Net working capital (days)', '54', '54', '34 days of warehouse inventory'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Company presentation', '~1,600 Outlets which are < 24M, upon maturity are P&L accretive', 'ppt'],
  ['Company presentation', 'Online only players cannot match this proposition given lack of hyperlocal store presence', 'ppt'],
  ['Madhukar Reddy Gangadi, CEO & MD', 'We will come back with details starting next quarter when we start splitting out franchisee numbers', 'call'],
  ['Management (paraphrase)', 'Pre-Ind AS EBITDA guidance of ₹382-400 cr, described as conservative; margins to normalise from FY28; 800+ net new stores in FY27 including franchisees; matured-store growth of 9-10%, possibly 10.5%.', 'call'],
  ['Management (paraphrase)', 'Private label to add about 0.5 pt of revenue share a quarter; pharma private label was deliberately not pushed hard on regular customers. Costs to come down by 0.5-0.75% of revenue over four quarters through automation and warehouse consolidation.', 'call'],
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
    ['Pharmacy revenue growth (%)', [17, 13, 12], [18.2, 13.5, 12]],
    ['Depreciation (₹ cr)', [319, 385, 452], F.dep.map(Math.round)],
    ['EBITDA margin (%)', [8.2, 8.6, 8.8], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'MEDPLUS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Gross margin turns, growth stays above 20%; a one-off flatters EBITDA. Target ₹680, HOLD retained',
  verdict: `A revenue beat and EBITDA in line once an ₹8 cr one-off is stripped out. We raise FY27E EBITDA 3.5% but trim FY28E EPS on higher depreciation and lease interest; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+21.3% YoY, +8.4% QoQ), 1.9% above our path: pharmacy +21.3% on 712 stores added in a year (166 net in Q2), stores older than 12 months +13.2% (Q1 +15.3%), and franchisee sales up to ₹116 cr.`,
    `EBITDA ₹${n0(act.ebitda)} cr, 8.35% (our 8.2%), but it includes an ₹8 cr reversal of the retention-bonus provision: underlying ~7.95%, 25 bp short. Gross margin recovered 60 bp QoQ to 25.1% (still -110 bp YoY) as private label rose to 21.4% of revenue. PAT ₹${n0(act.pat)} cr (+1% YoY) vs our ₹${n0(est.pat)} cr.`,
    'Management guides pre-Ind AS EBITDA of ₹382-400 cr for FY27 and calls it conservative: H1 was ₹163 cr, so H2 must deliver ~5.2% of revenue against Q2\'s 4.8% (4.4% underlying). We sit just below the range at ~₹375 cr.',
    'What changed: FY27E revenue +1.0% and EBITDA margin +20 bp to 8.4%; FY28-29E margins unchanged. Depreciation and lease interest run ahead of plan, so FY28E EPS falls ~3%. Same method (11x Sep-28E EV/EBITDA): target +1.5% to ₹680.',
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the main question from Q1: was the gross-margin fall (to 24.5%) structural? Not entirely. Gross margin came back to 25.1% as private label recovered to 21.4% (pharma 10.7%, non-pharma 10.7%) and the July changes (bill discount cut to 19%, membership fee to ₹149) took hold. It is still 110 bp below a year ago: higher minimum wages, a larger share of low-margin sales to franchisees, and pharma private label that management chose not to push.',
    'Growth is better than we modelled. Revenue grew 21% for a second quarter, with 312 net stores in H1 and franchise stores up to 849 from 664. Older-store growth slowed to 13.2% from 15.3% as the base hardens, and Q3/Q4 face tougher comparisons (+16% / +24% in FY26), so we assume +17% / +14% and lift FY27E pharmacy growth to 18.2% (was 17%). The 800+ store target needs ~490 net in H2, so openings are back-ended; we keep capex unchanged.',
    'On margins we give management partial credit. The ₹382-400 cr operating EBITDA guide implies H2 at 5.2-5.6% of revenue, close to the 5.4-5.8% of Q3-Q4FY26 but well above Q2\'s underlying 4.4%. We model ~₹375 cr (FY27E Screener margin 8.4%, was 8.2%) and keep FY28-29E at 8.6% / 8.8% until the store cohort matures and the cost programme (0.5-0.75% of revenue over four quarters) shows up. Depreciation (₹84 cr in Q2) and lease interest (₹37 cr) are growing faster than we had, so EPS gains less than EBITDA.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt incl. leases`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%, leases in capex`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (11x Sep-28E EV/EBITDA, the stock's own forward median since 2022 adjusted for the retail peers' de-rating) and roll nothing forward: four weeks on, only the estimates change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 28-Oct-2026 close of ₹${n0(M.price.last)}. The stock closed at ₹621 on results day (27-Oct) and fell 1.9% on 28-Oct. The DCF (₹${n0(dcf.value)}) still says the cash flows after leases do not support the price on their own: the value rests on margin expansion beyond our forecast years.`,
    scen: [['Bear', SC.bear.tp, '10x: private label stalls, gross margin near 24.5%, growth ~10%'], ['Base', V.tp, '11x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '17x: operating margin back above 5.5%, 800+ stores a year, private label 23%+']],
  },
  risks: [
    'Margin guidance missed: H2 needs ~5.2% operating margin; wage inflation and franchise mix could hold it near 4.5%.',
    'Private label: pharma share kept falling (10.7% vs 12.2% a year ago); customer resistance would cap gross margin.',
    'Online and quick-commerce pharmacies discount harder; regulatory action on e-pharmacy or trade margins.',
    'Store rollout: 490 net stores needed in H2; franchise withdrawals (a closure reason in Q2) or slower maturity of the 29% of stores under two years old.',
    'Leases: depreciation and lease interest rise with every store; cash fell to ₹544 cr as working capital grew.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results and investor presentation, the 28-Oct-2026 earnings call (held at 16:00 IST, after the close; summarised the same evening), results-day news and the 28-Oct closing price (Screener.in daily series). Broker notes published later are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MEDPLUS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
