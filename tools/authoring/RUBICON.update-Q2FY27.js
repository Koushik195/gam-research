// RUBICON Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results and earnings call).
// Writes data/raw/RUBICON/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/RUBICON.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js RUBICON && node tools/authoring/RUBICON.update-Q2FY27.js && node src/model.js RUBICON
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RUBICON', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RUBICON.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`RUBICON model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 6-Nov-2026). The results and presentation were filed with BSE/NSE on
// 5-Nov-2026; the call was held on 5-Nov-2026 (transcript filed 12-Nov-2026, cited by call date).
const SRC = {
  ppt: { t: 'Rubicon Research Q2 FY2026-27 investor presentation, filed with BSE/NSE 5-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=fe4460d8-5201-49f3-b862-97bf04375d7c.pdf' },
  call: { t: 'Rubicon Research Q2FY27 earnings call, 5-Nov-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ae7f19a3-5fbf-4157-8576-571c9985b02f.pdf' },
  scr: { t: 'Screener.in quarterly results and daily closes (consolidated)', url: 'https://www.screener.in/company/RUBICON/consolidated/' },
};

// Q2FY27 actual (presentation, Rs mn / 10 = Rs cr; EBITDA = company "operating EBITDA" = Screener basis) vs our
// implied estimate. GAM's Q2 estimate is the path in the initiation: FY27E revenue Rs2,338 cr less Q1's Rs534.3 cr
// leaves Rs1,803 cr for Q2-Q4, i.e. ~6.0% QoQ growth a quarter (534.3 x (1.06 + 1.06^2 + 1.06^3) = 1,803);
// operating EBITDA margin ~23.3% for Q2-Q4 (FY27E 23.5% with Q1 at 24.2%); PAT = EBITDA + a third of the Q2-Q4
// other income (Rs0.9 cr) less a third of Q2-Q4 depreciation (Rs15.5 cr) and interest (Rs9.6 cr), 23.5% tax.
const est = { rev: 534.3 * 1.06 };
est.ebitda = est.rev * 0.233; est.pat = (est.ebitda + 0.9 - 15.5 - 9.6) * 0.765;
const dil = 90.4 / 5.41; // diluted shares implied by Q2 (crore)
est.eps = est.pat / dil;
const act = { rev: 576.4, gp: 380.8, rd: 62.4, ebitda: 144.1, pat: 90.4, eps: 5.41, usd: 58 };
const q1 = { rev: 534.3, gp: 354.3, rd: 58.0, ebitda: 129.1, pat: 84.8, eps: 5.08, usd: 55 };
const yq = { rev: 412.0, gp: 277.3, rd: 46.3, ebitda: 94.3, pat: 53.9, eps: 3.47 };
const mg = o => o.ebitda / o.rev * 100, gm = o => o.gp / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: null, c: null, y: null, q: q1.usd, f: 'n0' },
    { k: 'Gross margin (%)', a: gm(act), e: null, c: null, y: gm(yq), q: gm(q1), f: 'pct', bp: true },
    { k: 'R&D (₹ cr)', a: act.rd, e: null, c: null, y: yq.rd, q: q1.rd, f: 'n1' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Operating EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, diluted (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (revenue +6.0% QoQ, operating EBITDA margin 23.3%, 23.5% tax). Operating EBITDA is after R&D and before other income (company and Screener basis). Q1FY27 PAT includes a ₹3.6 cr insurance claim (one-off). Q2 includes Arinna (₹19.4 cr revenue; ₹12.8 cr for two months in Q1). No consensus figure found by the update date.',
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [
    ['Revenue (₹)', g(act.rev, q1.rev), g(act.rev, yq.rev)],
    ['Revenue (US$; growth in US$, not CC)', g(act.usd, q1.usd), null],
    ['Gross profit', g(act.gp, q1.gp), g(act.gp, yq.gp)],
    ['Pre-R&D EBITDA', g(206.5, 187.1), g(206.5, 140.6)],
    ['R&D spend', g(act.rd, q1.rd), g(act.rd, yq.rd)],
    ['Operating EBITDA', g(act.ebitda, q1.ebitda), g(act.ebitda, yq.ebitda)],
    ['PAT', g(act.pat, q1.pat), g(act.pat, yq.pat)],
  ],
  geos: [
    ['USA (~97% of revenue)', null, null],
    ['India: Arinna (₹19.4 cr; Q1: ₹12.8 cr, two months)', null, null],
  ],
  kpis: [
    ['Revenue (US$ m)', '58', '55', '+5%+ QoQ: sequential US$ growth resumed in Q2 as guided in August'],
    ['Operating EBITDA margin (%)', '25.0', '24.2', 'FY27 guidance raised to 24%+ (from 23%+ in Aug, 22-23% before)'],
    ['Gross margin (%)', r1(gm(act)).toFixed(1), r1(gm(q1)).toFixed(1), 'Stable QoQ; specialty 36% of gross profit'],
    ['R&D (% of revenue)', '10.8', '10.9', '₹313 cr of the ₹500 cr nine-quarter (FY26-Q1FY28) R&D guidance spent in six quarters'],
    ['Top 5 / top 10 products (% of revenue)', '37 / 55', '39 / 55', 'No hero product; growth broad-based'],
    ['ANDA approvals in the quarter', '3', '–', '84% of approved products commercialised; some launches slip to Q3 (Indian export-licence rules)'],
    ['Net debt (₹ cr)', '116 (Sep-26)', '(87) (Mar-26)', 'Arinna ₹176 cr, New Jersey plant ₹85 cr (₹56 cr right-of-use), capex'],
    ['Net working capital (days)', '117 (H1)', '126 (FY26)', 'Guided to normalise at 125-130 days'],
    ['Cash from operations (₹ cr)', '98.9 (H1)', '205.0 (FY26)', ''],
    ['USFDA', 'Ambernath 5 obs., Satara 1 obs. (Oct-26)', 'Pithampur 2 obs. (Jul-26)', 'All procedural, none on data integrity; EIRs awaited'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Parag Sancheti, CEO', 'We had guided that the growth will be back in Q2. In that light, I am very happy to share that this quarter, our sequential USD revenue growth is 5%, and we continue to see strong visibility in the coming quarters.', 'call'],
  ['Parag Sancheti, CEO', 'We are happy to report that now we are guiding it to 24% plus for the full year.', 'call'],
  ['Parag Sancheti, CEO', 'But as these regulations have changed, some of these approvals will be launched in the coming quarter.', 'call'],
  ['Sagar Oak, SVP Corporate Development & Strategy', 'There were three observations with respect to systems improvement, two observations with regard to product application ... All these observations are procedural. None of them relate to data integrity.', 'call'],
  ['Nitin Jajodia, CFO', 'Out of our total capital employed, almost INR400 crores, which is slightly more than 25% of the capital employed, is towards asset which are either pre-revenue or yet to significantly or materially contribute to the revenue and the returns.', 'call'],
  ['Management (Q&A)', 'For Indore, we have already said that it will be FY 2028 onwards for that. CSN, right now, we are not putting an exact timeline to it.', 'call'],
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
    ['US revenue growth (%)', [29.5, 19.5, 24.5], [30.2, 19.5, 24.5]],
    ['India / other revenue (₹ cr)', [88, 108, 128], [90, 108, 128]],
    ['Depreciation (₹ cr)', [59.7, 76.8, 89.2], F.dep.map(r1)],
    ['Interest (₹ cr)', [38, 38, 36], F.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'RUBICON', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin beat and a second guidance raise; estimates up 3%, but the price already discounts it: SELL retained',
  verdict: `A clear beat: operating EBITDA 9% and PAT 10% above our path on a 25% margin. We raise FY27-29E EPS by 2-3% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(up)}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${act.rev} cr (+39.9% YoY, +7.9% QoQ), 1.8% above our implied ₹${n0(est.rev)} cr; US$ revenue US$58 m (+5%+ QoQ), so the Q1 pause from portfolio pruning is over, as management had promised. Arinna added ₹19.4 cr.`,
    `Operating EBITDA ₹${act.ebitda} cr, margin 25.0% (+80 bp QoQ, +210 bp YoY; our path 23.3%) on stable gross margin (66.1%) and R&D held at 10.8% of revenue. PAT ₹${act.pat} cr (+67.9% YoY), ~10% above our ₹${n0(est.pat)} cr.`,
    'FY27 margin guidance raised to "24%+" (second raise in two quarters). Three approvals; some launches move into Q3 after Indian export-licence rules changed. Net debt ₹116 cr after Arinna and the New Jersey plant.',
    `What changed: FY27E margin 24.5% (was 23.5%), +100 bp a year to FY29E; EPS +2.1-2.8%. The 40.5x Sep-28E P/E is unchanged; the stock trades at ~${r1(M.price.last / pe.metric)}x Sep-28E EPS. Ambernath (main plant) received five procedural USFDA observations in Oct-26: a watch item.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the two doubts in our initiation: US$ growth resumed (+5% QoQ) after the Q1 pause, and the margin step-up is holding even as Pithampur, CSN and New Jersey carry pre-revenue costs (~₹400 cr, a quarter of capital employed, earns nothing yet). Growth is broad: the top five products fell to 37% of revenue from 39%.',
    `We lift FY27E revenue by 0.6% to ₹${n0(F.sales[0])} cr (Q3/Q4 +5% QoQ) and the operating EBITDA margin to 24.5% / 25.0% / 25.5% for FY27-29E (+100 bp each year). Higher depreciation (New Jersey, Arinna) and interest (net debt after the acquisitions) absorb part of it: EPS rises only 2.1-2.8%. FY28-29E revenue growth stays anchored on the company's R&D-productivity yardstick (₹500 cr of R&D in FY26-Q1FY28; Pithampur from FY28).`,
    `Our disagreement with the market is about the multiple, not the business. At ₹${n0(M.price.last)} the stock trades at ~${r1(M.price.last / ne[1])}x FY28E EPS; the street (MOFSL at 70x forward at initiation) prices years of 25%+ compounding into a ~97%-US generics book with five customers at ~72% of revenue. The results-day fall of 4.7% (from ₹1,740.6) shows how much was already priced in.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (40.5x Sep-28E P/E: Rubicon's median one-year-forward P/E since 1-Jan-2026 adjusted for the pharma peers' re-rating, set at initiation); five weeks on, only the earnings change. The quarter does not change that evidence; the higher post-June trading range (median ~59x) remains the sensitivity: at 59x the target would be ~₹${n0(pe.metric * 59)}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 6-Nov-2026 close of ₹${n0(M.price.last)}.`,
    scen: [['Bear', SC.bear.tp, '38.5x: US price or tariff shock, a lost top-five customer or an Ambernath setback; margin back to ~22%'], ['Base', V.tp, '40.5x Sep-28E'], ['Bull', SC.bull.tp, '63x: approvals on time, Pithampur and New Jersey ramp, margin ~1.5 pt higher']],
  },
  risks: [
    'Upside risk to our SELL: the stock has traded at 55-70x forward P/E since June; if that holds, the target is too low (sensitivity above).',
    'USFDA: five observations at Ambernath (Oct-26) and one at Satara; EIRs awaited at Satara and Pithampur. An OAI at Ambernath would hit approvals and supply.',
    'US concentration: ~97% of revenue from the US, five customers ~72%; tariffs on Indian pharma or channel price pressure.',
    'Launch timing: Indian export-licence rules now delay launches after approval; pre-revenue sites (Pithampur, CSN, New Jersey) dilute margin longer if ramps slip.',
    'Rupee appreciation (almost all revenue in US$).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and investor presentation, the 5-Nov-2026 earnings call, and the 6-Nov closing price (Screener.in). No pre-results consensus or post-results broker target was available to us by that date.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RUBICON Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
