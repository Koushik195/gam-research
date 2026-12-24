// MANIPALHOS Q2FY27 results update (dated 16-Nov-2026, the trading day after the Friday 13-Nov-2026 results and call).
// Writes data/raw/MANIPALHOS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/MANIPALHOS.json; old estimates are the initiation's, from history.json.
// Usage: node src/model.js MANIPALHOS && node tools/authoring/MANIPALHOS.update-Q2FY27.js && node src/model.js MANIPALHOS
// Do NOT run tools/authoring/MANIPALHOS.js after this: it has no as-of guard and would rewrite the 30-Sep initiation.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MANIPALHOS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MANIPALHOS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`MANIPALHOS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 16-Nov-2026 close). The company's results filing and deck were not fetched; figures are
// as reported on results day by PTI and the company's release (Equitybulls), cross-checked with Screener.in.
const SRC = {
  pr: { t: 'Manipal Health Enterprises Q2FY27 results release, 13-Nov-2026, as carried by Equitybulls (13-Nov-2026, 22:33 IST)', url: 'https://www.equitybulls.com/news/378895/manipal-hospitals-delivers-37-3-revenue-growth-in-q2-fy27-ebitda-rises-29-8' },
  pti: { t: 'PTI via Goodreturns, 13-Nov-2026 22:33 IST (statutory figures, exceptional items, quotes)', url: 'https://www.goodreturns.in/news/manipal-health-q2-fy27-profit-falls-on-exceptional-items-revenue-rises-011-1546913.html' },
  call: { t: 'Manipal Health Q2FY27 earnings call, 13-Nov-2026 (summary: CompoundingAI)', url: 'https://compoundingai.in/market-news/manipalhos-q2-fy27-earnings-call' },
  mb: { t: 'Multibagg, Q2FY27 presentation summary, Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/manipal-hospitals-q2-fy27-growth-ppt-cmweuw3du00fs2npi8f73tbac' },
  street: { t: 'EconoTimes / NDTV Profit, 16-Nov-2026 (broker targets after results)', url: 'https://econotimes.com/Manipal-Q2-Revenue-Climbs-37-as-Patient-Volumes-Rise-1777470' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit after ESOP; exceptional items netted in other income)', url: 'https://www.screener.in/company/MANIPALHOS/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's FY27E bed build carried into the quarter: ~7,300 average operational
// beds (Q1 7,164 + Electronic City from July), occupancy 65.5%, ARPOB ₹72,000, 92 days, + HealthMap/other ₹60 cr;
// EBITDA margin 24.3% (FY27E 24.4% with Q1 at 23.8%); other income ₹70 cr, depreciation ₹197 cr, finance cost ₹234 cr
// (half a quarter of NCD interest, per the initiation); tax 24% (reported PAT, before minorities).
const est = { rev: 7300 * 0.655 * 92 * 72000 / 1e7 + 60 };
est.ebitda = est.rev * 0.243; est.pbt = est.ebitda + 70 - 197 - 234; est.pat = est.pbt * 0.76;
const act = { rev: 3399, ebitda: 872, ebitdaCo: 882.2, oi: 5, int: 300, dep: 205, exc: 95.2, pbt: 372, pat: 285, adjPat: 380 };
act.pbtPre = act.pbt + act.exc;
const q1 = { rev: 3091, ebitda: 737, int: 293, pbt: 315, pat: 243, adjPat: 243 + 15.5 * 0.75, pbtPre: 315 + 15.5 };
const y = { rev: 2475, ebitda: 672, int: 156, pbt: 418, pat: 318, adjPat: 380 / 1.216, pbtPre: 418 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0', note: 'Screener basis; company ₹882 cr' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true, note: 'Company 26.0% (ex-Sahyadri 26.8%)' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbtPre, e: est.pbt, c: null, y: y.pbtPre, q: q1.pbtPre, f: 'n0' },
    { k: 'PAT before exceptional items (₹ cr)', a: act.adjPat, e: est.pat, c: null, y: y.adjPat, q: q1.adjPat, f: 'n0', note: 'Company: ₹380 cr, +21.6% YoY' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0', note: 'After ₹95 cr of exceptional items' },
  ],
  note: `GAM est. = the quarter implied by the initiation's FY27E bed build (~7,300 operational beds × 65.5% occupancy × ₹72,000 ARPOB × 92 days + ₹60 cr HealthMap/other; EBITDA margin 24.3%; finance cost with half a quarter of NCD interest; tax 24%). Finance cost ₹300 cr vs our ₹234 cr (NCDs repaid 15-Sep; Q1 ₹293 cr). No pre-results consensus was found. Q2FY26 is before Sahyadri (acquired 3-Oct-2025), so YoY growth includes ~₹375 cr of acquired revenue. PAT is consolidated before minorities; Q1FY27 attributable PAT ₹232 cr. Q2 exceptional items ₹95.2 cr include ₹80 cr of NCD prepayment fees.`,
  src: [SRC.pr, SRC.pti, SRC.scr],
};

const ops = {
  // The page labels these columns "QoQ CC / YoY CC" (IT template); here they are plain QoQ / YoY growth in %.
  verticals: [
    ['Revenue, consolidated', pc(3399, 3091), 37.3],
    ['Sahyadri revenue (₹375 cr)', pc(375, 707 - 375), null],
    ['Oncology (H1 YoY)', null, 51],
    ['Neurosciences (H1 YoY)', null, 47],
    ['Orthopaedics (H1 YoY)', null, 44],
    ['Cardiac sciences (H1 YoY)', null, 39],
    ['Renal sciences (H1 YoY)', null, 38],
    ['Gastroenterology (H1 YoY)', null, 36],
  ],
  geos: [
    ['In-patient volumes (~169,000)', null, 35.0],
    ['Out-patient volumes (~1.74 m)', null, 27.2],
    ['Average operational beds (7,331)', pc(7331, 7164), pc(7331, 5430)],
    ['ARPOB, consolidated (₹70,600)', pc(70600, 71500), 0.0],
    ['ARPOB ex-Sahyadri (₹76,600)', pc(76600, 77200), 8.5],
    ['EBITDA, company (₹882 cr)', pc(882.2, 1631 - 882.2), 29.8],
  ],
  kpis: [
    ['Occupancy (%)', '70.1', '65.0', '+160 bp YoY; our FY27E path was 65%'],
    ['EBITDA margin, company (%)', '26.0', '24.2', 'Screener basis 25.7% (Q1 23.8%); Q2FY26 27.5%'],
    ['EBITDA margin ex-Sahyadri (%)', '26.8', '25.0', 'Kanakapura 25%, Yelahanka 24% within about a year of opening'],
    ['Sahyadri EBITDA (₹ cr) / margin (%)', '73 / 19.5', '58 / 17.5', 'Target 23-24% within 4-5 years of acquisition; H1 occupancy 67%'],
    ['Average length of stay (days)', '2.8', '–', ''],
    ['Licensed beds', '13,440', '–', 'Incl. Electronic City (300) opened in Q2; Kinder Women\'s (Bengaluru) acquisition completed'],
    ['Net debt excl. leases (₹ cr)', '343', '8,447', '0.10x annualised EBITDA, after the IPO and the NCD repayment (15-Sep)'],
    ['Exceptional items (₹ cr)', '95.2', '15.5', '₹80 cr NCD prepayment fees'],
  ],
  src: [SRC.pr, SRC.mb, SRC.call],
};

const quotes = [
  ['Dilip Jose, MD & CEO', 'We are pleased that our performance this quarter has been driven by volumes, with more patients accessing our care.', SRC.pti.t],
  ['Dilip Jose, MD & CEO', '[Volume-led growth] this, we believe, is the sustainable option for growth in care delivery.', SRC.pti.t],
  ['Dilip Jose, MD & CEO, on reaching the 23-24% Sahyadri margin target', 'We could be pleasantly surprised [on timing].', SRC.call.t],
  ['Karthik Rajagopal, COO, on the lower government-scheme mix in the East', 'A temporary phenomenon.', SRC.call.t],
  ['Management, on the second half', 'October has also started well ... we look forward to H2 with optimism.', SRC.call.t],
].map(([who, text, src]) => ({ who, text, src }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const bl = A.businessLines.network;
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
    ['Average operational beds', [7350, 8000, 8600], bl.opBeds],
    ['Occupancy (%)', [65.0, 65.5, 66.0], bl.occupancyPct],
    ['ARPOB (₹ \'000/day)', [72.5, 76.5, 80.5], bl.arpob.map(v => v / 1000)],
    ['Finance cost (₹ cr)', [875, 690, 710], A.interest],
  ],
};

const sotp = V.sotp.parts[0];
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'MANIPALHOS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Occupancy at 70% drives a 5% revenue beat; FY27-29E EBITDA up 2-6%. Target to ₹700, HOLD retained',
  verdict: `A clean operating beat: revenue 5% and EBITDA 11% above our path, on volumes. Reported PAT was hit by ₹95 cr of NCD-prepayment and other one-offs. We raise FY27-29E EBITDA by 2-6% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+37% YoY, +10% QoQ; Sahyadri ₹375 cr), 5% above our ₹${n0(est.rev)} cr: occupancy 70.1% on 7,331 operational beds (our path 65.5%), in-patients +35%, out-patients +27%. Consolidated ARPOB was flat YoY at ₹70,600 (ex-Sahyadri ₹76,600, +8.5%): growth came from volume, not price.`,
    `EBITDA ₹${n0(act.ebitda)} cr on the Screener basis (company ₹882 cr, +30% YoY), margin 25.7% vs our 24.3% and Q1's 23.8%. Ex-Sahyadri 26.8%; Sahyadri 19.5% (Q1 17.5%); the new Bengaluru units are already at 24-25%.`,
    `Below EBITDA it was weaker: finance cost ₹300 cr (our ₹234 cr) as the NCDs were repaid only on 15-Sep, and ₹95 cr of exceptional items (₹80 cr prepayment fees). PAT before exceptional items ₹380 cr (+22% YoY) beat our ₹${n0(est.pat)} cr; reported PAT ₹285 cr (−10% YoY). Net debt ex-leases is now just ₹343 cr.`,
    'What changed: FY27E revenue +3.6% and EBITDA margin +60 bp to 25.0%; FY28-29E EBITDA +4% / +2%. Management adds ~440-500 beds in H2 but major additions only from FY29, which caps FY28-29 growth. Multiple unchanged at 22x Sep-28E EV/EBITDA.',
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the main question in our initiation, whether the newer beds and Sahyadri would drag margins through FY27: ex-Sahyadri margin recovered to 26.8% (Q1 25.0%), Sahyadri moved to 19.5% from 17.5%, and Kanakapura and Yelahanka reached 24-25% within about a year. Q2 is seasonally the strongest quarter (monsoon), so we do not annualise 70% occupancy.',
    `We now model FY27E revenue of ₹${n0(F.sales[0])} cr (+29%; was ₹${n0(old.sales[0])} cr) with occupancy of 67.3% (was 65%) and a slightly lower ARPOB (₹71,500, was ₹72,500) as Sahyadri's ₹44,000 ARPOB dilutes the mix. EBITDA margin 25.0% / 25.6% / 26.0% for FY27-29E (was 24.4% / 25.2% / 25.8%).`,
    'Capacity is the limit: management says the network is "fully loaded", and after ~440-500 beds in H2 (Electronic City ramp, Raipur), ~100 brownfield beds and Kinder\'s 100 in FY28, the large additions (Gurugram land lease signed, Juhu, Wakad) come from FY29. We therefore lift FY28-29E revenue by only 1-2.5%. Below EBITDA we add the Q2 finance cost overrun and the H1 exceptional items to FY27E (reported basis), which offset the lower tax rate: FY27-29E EPS rise 6% / 6% / 3%.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${sotp.mult}x Sep-28E EBITDA ₹${n0(sotp.metric)} cr, + net cash ₹${n0(V.sotp.parts[1].value)} cr, − minorities ₹727 cr`, Math.round(V.sotp.tp)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (22x Sep-28E EV/EBITDA, the hospital set's median forward multiple at initiation; Manipal listed in Aug-2026, so it has no own history) and roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 16-Nov-2026 close of ₹${n0(M.price.last)}: HOLD. The street is more bullish: after the results, targets run from ₹760 (Kotak) to ₹900 (Jefferies), with JPMorgan upgrading to Overweight (₹820). Our target sits below all of them because we apply the hospital-set median rather than a premium for Manipal's scale; at 22x the stock already prices in the bed pipeline.`,
    scen: [['Bear', SC.bear.tp, '17.5x: Sahyadri stalls near 17-19%, new beds dilute margin toward 24%'], ['Base', V.tp, '22x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '24.5x: Sahyadri at network margins in 18 months, ARPOB +7-8% a year, ~27% margin by FY29E']],
  },
  risks: [
    'Capacity: the network is "fully loaded" and large bed additions start only in FY29; occupancy above ~70% is hard to sustain outside the monsoon quarter.',
    'ARPOB: consolidated ARPOB was flat YoY; a heavier Sahyadri or government-scheme mix, or price regulation, would cap per-bed revenue.',
    'Sahyadri integration: the 23-24% margin target is 4-5 years out; slippage keeps ~11% of revenue at ~19%.',
    'Execution and capital: Gurugram greenfield and other projects, acquisitions (Kinder), and payor (scheme) receivable delays.',
    'Valuation: at 22x forward EV/EBITDA, any de-rating of the hospital set hits the target directly (each 1x ≈ ₹32 a share).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results and release, the 13-Nov-2026 earnings call (as summarised the same day), results-day news and broker notes reported on 16-Nov-2026, and the 16-Nov closing price (Screener.in, NSE).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MANIPALHOS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.adjPat}`);
