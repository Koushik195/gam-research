// INDHOTEL Q2FY27 results update (dated 22-Oct-2026, the trading day after the 21-Oct-2026 results and call).
// Writes data/raw/INDHOTEL/research/updates/Q2FY27.json, read by public/update.html. Numbers from the model (new
// estimates, target, scenarios) are read from data/models/INDHOTEL.json; old estimates are the initiation's
// (history.json). Usage: node src/model.js INDHOTEL && node tools/authoring/INDHOTEL.update-Q2FY27.js && node src/model.js INDHOTEL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDHOTEL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDHOTEL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-22';
if (M.meta.asOf !== DATE) throw new Error(`INDHOTEL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 22-Oct-2026 close). The call was held on 21-Oct-2026; its transcript was filed with BSE
// on 28-Oct-2026 and is cited for the call itself (public when held).
const SRC = {
  ppt: { t: 'IHCL Q2FY27 investor presentation, 21-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a33d7a5b-75fa-4c78-96c2-583b823bbff2.pdf' },
  call: { t: 'IHCL Q2FY27 earnings call, 21-Oct-2026 (recording on ir.ihcltata.com; transcript filed with BSE)', url: 'https://ir.ihcltata.com/media/qtvpy2nn/q2fy27-earnings-call-recording.mp3' },
  bt: { t: 'Business Today, 22-Oct-2026 12:36 IST (results-day reaction, HSBC / Goldman Sachs / Macquarie targets)', url: 'https://www.businesstoday.in/markets/stocks/story/indian-hotels-shares-jump-6-after-q2-results-guidance-here-are-target-prices-563017-2026-10-22' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated)', url: 'https://www.screener.in/company/INDHOTEL/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path applied to Q2FY26 by segment: hotel revenue +14.3% YoY on Q2FY26
// Rs1,757 cr, hotel margin Q2FY26 28.7% + 75 bp (FY26 34.25% -> FY27E 35.0%); air catering +7% on Rs286 cr, margin
// Q2FY26 23.4% - 222 bp (23.7% -> 21.5%); elimination -Rs2 cr. PAT: other income, D&A and finance cost at a quarter
// of FY27E (Rs330 / 670 / 235 cr), 31% tax-plus-minorities leakage.
const est = { hotelRev: 1757 * 1.1429, acRev: 286 * 1.07 };
est.hotelEbitda = est.hotelRev * (504 / 1757 + (35.0 - 2907 / 8487 * 100) / 100);
est.acEbitda = est.acRev * (67 / 286 + (21.5 - 287 / 1210 * 100) / 100);
est.rev = est.hotelRev + est.acRev - 2.2; est.ebitda = est.hotelEbitda + est.acEbitda;
est.pat = (est.ebitda + 330 / 4 - 670 / 4 - 235 / 4) * 0.69; est.eps = est.pat / sh;
const act = { rev: 2484, hotelRev: 2204, acRev: 283, ebitda: 706, hotelEbitda: 655, acEbitda: 50, pat: 349 };
const q1 = { rev: 2339, hotelRev: 2045, acRev: 296, ebitda: 673, hotelEbitda: 615, acEbitda: 57, pat: 358 };
const yago = { rev: 2041, hotelRev: 1757, acRev: 286, ebitda: 570, hotelEbitda: 504, acEbitda: 67, pat: 285 };
for (const o of [act, q1, yago]) o.eps = o.pat / sh;
const pctOf = (a, b) => a / b * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Operating revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yago.rev, q: q1.rev, f: 'n0' },
    { k: 'Hotel segment revenue (₹ cr)', a: act.hotelRev, e: est.hotelRev, c: null, y: yago.hotelRev, q: q1.hotelRev, f: 'n0' },
    { k: 'Air catering revenue (₹ cr)', a: act.acRev, e: est.acRev, c: null, y: yago.acRev, q: q1.acRev, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yago.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Operating EBITDA margin (%)', a: pctOf(act.ebitda, act.rev), e: pctOf(est.ebitda, est.rev), c: null, y: pctOf(yago.ebitda, yago.rev), q: pctOf(q1.ebitda, q1.rev), f: 'pct', bp: true },
    { k: 'Hotel EBITDA margin (%)', a: pctOf(act.hotelEbitda, act.hotelRev), e: pctOf(est.hotelEbitda, est.hotelRev), c: null, y: pctOf(yago.hotelEbitda, yago.hotelRev), q: pctOf(q1.hotelEbitda, q1.hotelRev), f: 'pct', bp: true },
    { k: 'Air catering EBITDA margin (%)', a: pctOf(act.acEbitda, act.acRev), e: pctOf(est.acEbitda, est.acRev), c: null, y: pctOf(yago.acEbitda, yago.acRev), q: pctOf(q1.acEbitda, q1.acRev), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: yago.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yago.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E path applied to Q2FY26 by segment (hotels +14.3% YoY, margin +75 bp; air catering +7%, margin -222 bp; other income, D&A and finance cost at a quarter of FY27E; 31% tax and minorities). No pre-results consensus was found on file. Q2FY27 PAT is after a ₹4 cr exceptional charge; Screener's ₹380 cr is before minorities and associates (₹30 cr).`,
  src: [SRC.ppt, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Hotel segment revenue ₹2,204 cr', g(2204, 2045), g(2204, 1757)],
    ['Room revenue ₹1,115 cr', g(1115, 994), 22],
    ['F&B revenue ₹686 cr', g(686, 642), 20],
    ['Other operating income ₹247 cr (Atmantan)', g(247, 240), 72],
    ['Management fees ₹156 cr', g(156, 168), 25],
    ['Air catering (TajSATS) revenue ₹283 cr', g(283, 296), g(283, 286)],
  ],
  geos: [
    ['Consolidated op. EBITDA ₹706 cr', g(706, 673), g(706, 570)],
    ['Hotel segment EBITDA ₹655 cr', g(655, 615), g(655, 504)],
    ['Air catering EBITDA ₹50 cr', g(50, 57), g(50, 67)],
    ['Standalone op. revenue ₹1,336 cr', g(1336, 2568 - 1336), g(1336, 1060)],
    ['Standalone op. EBITDA ₹520 cr', g(520, 996 - 520), g(520, 370)],
  ],
  kpis: [
    ['Standalone occupancy, full service (%)', '82', '75 (Q2FY26)', '+7 pp YoY: share gains, BRICS and other MICE events'],
    ['Standalone RevPAR (₹/night)', '13,860', '10,850 (Q2FY26)', '+28% YoY; consolidated domestic RevPAR +25%'],
    ['Standalone op. EBITDA margin (%)', '38.9', '34.9 (Q2FY26)', '+400 bp; fees are booked in the standalone entity'],
    ['Ginger revenue (₹ cr)', '193', '', '+25% YoY, 40% EBITDA margin; 100 operating Gingers'],
    ['Portfolio (hotels)', '670', '', '390 operational, 280 in the pipeline (34,800+ keys, 94% capital-light)'],
    ['H1FY27 signings / openings', '47 / 20', '', '30+ openings guided for H2; 400 operating hotels by Q3'],
    ['FY27 revenue growth guide (%)', '15-17', '12-14', 'Hotel segment 17-19%; raised by 300 bp'],
    ['Consolidated payroll, % of op. revenue', '28.5', '29.7 (Q2FY26)', 'License fees 5.0% (4.1%): leased Ginger hotels, GST change'],
    ['Net fixed assets (₹ cr)', '2,804', '2,286 (Mar-26)', 'Right-of-use assets ₹1,333 cr (₹1,122 cr); goodwill ₹1,345 cr (₹1,107 cr)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Puneet Chhatwal, MD & CEO', 'We are confident of exceeding our previously communicated FY27 consolidated revenue growth guidance of 12% to 14% by 300 basis points. Accordingly, we are revising our full year growth guidance upwards to 15% to 17%. And within that, the Hotel segment revenue is expected to grow by 17% to 19%.', 'call'],
  ['Puneet Chhatwal, MD & CEO', 'Ongoing geopolitical tensions in West Asia resulted in elevated fuel prices, leading to reductions in airline capacity and higher airfares, which moderated travel demand, particularly in certain international and long-haul corridors.', 'call'],
  ['Ankur Dalwani, CFO', 'It\'s been a balanced growth between occupancy and ARR. It\'s not purely ARR-led growth, so which means that our hotels have gained market share in key markets.', 'call'],
  ['Ankur Dalwani, CFO', 'This year is a year of consolidation for TajSATS. They were at a pretty high base as far as the catering business was concerned. And therefore, we think from here, it can only look better.', 'call'],
  ['Ankur Dalwani, CFO', 'There was no one-off in this quarter. In fact, this quarter, we had a normal payroll increase in stand-alone.', 'call'],
  ['Puneet Chhatwal, MD & CEO', 'Our capex spend in the first half of this year is higher than what we used to spend annually. It\'s 20% to 30% higher what we spend annually on an average for the last ... preceding 7, 8 years.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segM = k => F.seg ? null : null; // segment margins come from assumptions (stated below)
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
    ['Hotel revenue growth (%)', [14.3, 11.1, 10.2], [18.2, 11.1, 10.2]],
    ['Hotel EBITDA margin (%)', [35.0, 35.6, 36.0], [35.3, 35.8, 36.2]],
    ['Air catering revenue growth (%)', [7, 12, 12], [3, 12, 12]],
    ['Air catering EBITDA margin (%)', [21.5, 23.0, 23.5], [20.0, 22.5, 23.0]],
    ['Tax + minorities (% of PBT)', [31, 31, 31], [32.5, 32, 32]],
  ],
};
void segM;

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const hp = V.sotp.parts[0];
const out = {
  symbol: 'INDHOTEL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-21', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A clear revenue beat and a 300 bp guidance upgrade; PAT only in line. Target up 4%, SELL retained on valuation',
  verdict: `Revenue and EBITDA beat our path by ~7%; PAT in line as D&A, lease interest and tax ate the gain. We raise FY27-29E EPS by ${r1(Math.min(...ne.map((v, i) => (v / oe[i] - 1) * 100)))}-${r1(Math.max(...ne.map((v, i) => (v / oe[i] - 1) * 100)))}% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Operating revenue ₹${n0(act.rev)} cr (+22% YoY), 7% above our path: hotel segment +25% (room +22%, F&B +20%, Atmantan-led other income +72%, fees +25%) on standalone RevPAR +28% and occupancy 82% (75%), helped by the BRICS Summit and Delhi/Mumbai MICE. TajSATS was the weak spot: revenue -1%, EBITDA -25% on West Asia flight cuts.`,
    `Operating EBITDA ₹${n0(act.ebitda)} cr (+24%), margin 28.4% (+50 bp YoY, in line with our 28.4%); hotel margin 29.7% (+100 bp). PAT ₹${n0(act.pat)} cr (+23%) only matched our ₹${n0(est.pat)} cr: D&A +20% and finance cost +16% from acquisitions and new leases, and a higher tax-plus-minorities charge.`,
    'Guidance raised: FY27 revenue growth 15-17% (was 12-14%), hotel segment 17-19%; H1 was +18%, so H2 needs ~+14-16% on a base hit by IndiGo cancellations (Dec-25) and West Asia (Mar-26). A revised development (Accelerate 2030) target is promised by mid-November.',
    `What changed: FY27E hotel revenue growth to 18% (was 14%) and hotel margin +20-30 bp; TajSATS cut; higher capex, lease interest and tax. EPS up ~1-2%, target ₹${n0(V.tp)}. The 17.5x Sep-28E EV/EBITDA is unchanged: the quarter is strong, but the price already capitalises more than this growth.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is better than our initiation case on demand: domestic luxury and upper-upscale RevPAR is still compounding in the high teens to twenties, with occupancy (not just rate) driving it, and renovated flagships (Taj Palace Delhi room revenue +132%) earning their capex back. We had argued 2026 travel shocks would cap FY27 growth near the bottom of the guide; management now guides 300 bp above its old range and the H1 run-rate supports it.',
    'But the beat does not reach earnings in the same proportion. Growth is increasingly not-like-for-like (Atmantan, Brij, ANK/Pride, Frankfurt, 30+ openings in H2), which brings depreciation, lease interest, minorities and start-up costs with it; the tax-plus-minorities leakage ran at 34% in H1. TajSATS (51%) is in a "year of consolidation". Hence revenue +3% in FY27E but EPS only +1%; FY28-29E EPS +1-2%.',
    `Our SELL is about valuation, not the business. At ₹${n0(M.price.last)} the stock trades on ~${r1(M.price.last / ne[1])}x FY28E and ~${r1(M.price.last / ne[2])}x FY29E EPS; our SOTP at 17.5x hotel EBITDA (IHCL's own post-Covid median after the sector move, derived at initiation) gives ₹${n0(V.tp)}. The street (HSBC ₹910, Goldman Sachs ₹890, Macquarie ₹860) values IHCL at 26-30x EBITDA; we do not think a hotel cycle in its fifth year of record quarters warrants that.`,
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `${hp.mult}x Sep-28E hotel EBITDA ₹${n0(hp.metric)} cr + 51% TajSATS, less minorities, plus Oriental Hotels and net cash`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiples unchanged (17.5x Sep-28E hotel EV/EBITDA; minorities kept at 5% of hotel EV, rescaled to the higher EV). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 22-Oct-2026 close of ₹${n0(M.price.last)}. The stock rose 3.9% on 22-Oct from ₹753 on 21-Oct. Post-results street targets ₹860-910 are all above our bull case.`,
    scen: [['Bear', SC.bear.tp, '14.5x: travel shock lingers, RevPAR +4-5%, TajSATS ~20% margin'], ['Base', V.tp, '17.5x Sep-28E hotel EBITDA'], ['Bull', SC.bull.tp, '20.5x: RevPAR ~10% a year, fast ramp of new hotels, fees +20%']],
  },
  risks: [
    'Upside to SELL: the market keeps paying 26-30x EBITDA (the street\'s basis) as long as RevPAR compounds; the mid-November development guidance raises the managed-fee trajectory.',
    'Upside: H2 is seasonally strongest (weddings, MICE events in Delhi, Gujarat, Bengaluru), and the Q4FY26 base was hit by West Asia; another beat would lift FY28E.',
    'Upside: the Oriental Hotels merger (25 IHCL for 117 OHL, not before 1-Apr-2027) and further asset-light acquisitions.',
    'Downside to estimates: West Asia/airline capacity, new supply in key cities, start-up losses at Frankfurt and new leases, St James Court / US margins.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 22-Oct-2026: the 21-Oct-2026 results, investor presentation and earnings call, results-day news, and the 22-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`INDHOTEL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS new ${ne.map(r1)} old ${oe.map(r1)}`);
