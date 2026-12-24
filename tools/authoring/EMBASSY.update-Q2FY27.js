// Embassy Office Parks REIT Q2FY27 results update (dated 29-Oct-2026, the trading day after the results and distribution
// released on 28-Oct-2026; earnings call 29-Oct-2026 08:30 IST). Writes data/raw/EMBASSY/research/updates/Q2FY27.json.
// Build: node src/model.js EMBASSY -> node tools/authoring/EMBASSY.update-Q2FY27.js -> node src/model.js EMBASSY
// Does NOT run EMBASSY.js (it would rewrite the 30-Sep initiation). Revised drivers are in assumptions.json (_q2Why notes).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EMBASSY', 'research');
const DATE = '2026-10-29', UNITS = 94.79;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EMBASSY.json'), 'utf8'));
if (M.meta.asOf !== DATE) throw new Error(`EMBASSY model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, SC = M.forecast.scenarios, V = M.forecast.dcf;
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  pr: { t: 'Embassy REIT press release "Highest-ever quarterly distribution of Rs7.07 per unit; leases 1.5 msf in Q2 FY2027", 28-Oct-2026 (with the results and distribution filed with NSE/BSE)', url: 'https://www.embassyofficeparks.com/news-media/embassy-reit-declares-highest-ever-quarterly-distribution-of-%e2%82%b97-07-per-unit-leases-1-5-million-square-feet-in-q2-fy2027/' },
  call: { t: 'Embassy REIT Q2FY27 earnings call, 29-Oct-2026 08:30 IST (CEO Amit Shetty, CFO Abhishek Agrawal); points as reported from the call', url: 'https://www.embassyofficeparks.com/investors/' },
  q1: { t: 'Embassy REIT Q1FY27 press release, 30-Jul-2026 (Q1 NOI Rs1,020 cr, DPU Rs6.31)', url: 'https://www.embassyofficeparks.com/newsroom/press/embassy-reit-reports-17-yoy-growth-in-revenue-and-net-operating-income-leases-13-million-square-feet-in-q1-fy2027/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/EMBASSY/consolidated/' },
};

// GAM's implied Q2 estimate (initiation path): FY27E revenue Rs5,178 cr less Q1 Rs1,241 cr = Rs3,937 cr over Q2-Q4, growing at a
// constant rate g a quarter: 1,241 x (x + x^2 + x^3) = 3,937 gives x = 1.0282 (+2.8% QoQ). Same path for NOI from the guidance
// midpoint (Rs4,250 cr less Q1 Rs1,020 cr). EBITDA at the initiation's 77% margin; finance cost (FY27E Rs1,680 cr less Q1 Rs400 cr) / 3;
// other income (Rs190 cr less Q1 Rs50 cr) / 3; depreciation (~Rs1,270 cr less Q1 Rs309 cr) / 3. DPU = (FY27E Rs27.80 less Q1 Rs6.31) / 3.
let x = 1.02; for (let i = 0; i < 60; i++) { const f = 1241 * (x + x * x + x ** 3) - (5177.7 - 1241); x -= f / (1241 * (1 + 2 * x + 3 * x * x)); }
const est = { rev: 1241 * x, noi: 1020 * (4250 - 1020) / (1020 * (1 + x + x * x)) };
est.ebitda = est.rev * 0.77; est.int = (1680 - 400) / 3; est.oi = (190 - 50) / 3; est.dep = (1270 - 309) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.dpu = (27.80 - 6.31) / 3; est.dist = est.dpu * UNITS;
const act = { rev: 1303, noi: 1069, ebitda: 980, int: 413, pbt: 329, pat: 831, dist: 670, dpu: 7.07 };
const q2fy26 = { rev: 1124, noi: 1069 / 1.15, ebitda: 868, int: 384, pbt: 252, dist: 6.51 * UNITS, dpu: 6.51 };
const q1 = { rev: 1241, noi: 1020, ebitda: 959, int: 400, pbt: 300, dist: 598, dpu: 6.31 };
const pct = (a, b) => a / b * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'New buildings, hotels +22% YoY' },
    { k: 'NOI (₹ cr)', a: act.noi, e: est.noi, c: null, y: q2fy26.noi, q: q1.noi, f: 'n0', note: 'Q2FY26 implied from +15% YoY' },
    { k: 'NOI margin (%)', a: pct(act.noi, act.rev), e: pct(est.noi, est.rev), c: null, y: pct(q2fy26.noi, q2fy26.rev), q: pct(q1.noi, q1.rev), f: 'pct', bp: true },
    { k: 'EBITDA, Screener basis (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0', note: 'Company EBITDA ₹996 cr (+11% YoY)' },
    { k: 'EBITDA margin (%)', a: pct(act.ebitda, act.rev), e: 77, c: null, y: pct(q2fy26.ebitda, q2fy26.rev), q: pct(q1.ebitda, q1.rev), f: 'pct', bp: true },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0', note: 'New debt at 7.14%' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0', note: 'Reported PAT ₹831 cr incl. ₹527 cr MAT-credit benefit' },
    { k: 'Distribution (₹ cr)', a: act.dist, e: est.dist, c: null, y: q2fy26.dist, q: q1.dist, f: 'n0' },
    { k: 'Distribution per unit (₹)', a: act.dpu, e: est.dpu, c: null, y: q2fy26.dpu, q: q1.dpu, f: 'n2', note: 'Highest ever; H1 ₹13.38' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue ₹5,178 cr less Q1 ₹1,241 cr spread over Q2-Q4 at a constant ${r1((x - 1) * 100)}% QoQ; NOI on the same path to the ₹4,250 cr guidance midpoint; EBITDA at 77%; interest, other income and depreciation = FY27E less Q1, ÷3; DPU = (FY27E ₹27.80 − Q1 ₹6.31) ÷ 3. EBITDA is Screener's operating profit (our model basis). Reported PAT of ₹831 cr includes a ₹527 cr net MAT-credit exceptional benefit (non-cash; tax rate −153%), so PBT is the comparable line. No consensus for the quarter was found.`,
  src: [SRC.pr, SRC.scr, SRC.q1],
};

const ops = {
  verticals: [
    ['Revenue from operations (₹1,303 cr)', r1((1303 / 1241 - 1) * 100), 16],
    ['NOI (₹1,069 cr)', r1((1069 / 1020 - 1) * 100), 15],
    ['Hotel revenue', null, 22],
    ['Distribution (₹670 cr)', r1((670 / 598 - 1) * 100), 9],
    ['NAV per unit (₹524.74)', null, 18],
    ['Gross asset value (₹73,990 cr)', null, 16],
  ],
  geos: [['Bengaluru occupancy 94%', null, null], ['Chennai occupancy 94%', null, null], ['Noida occupancy 94%', null, null], ['Mumbai occupancy 100%', null, null], ['Pune: +300 bp QoQ; ~25% of new leasing', null, null]],
  kpis: [
    ['Gross leasing (msf)', '1.5', '1.3', '0.9 new, 0.5 pre-lease, 0.1 renewal; GCCs 85%'],
    ['New-lease rent vs market (%)', '+9', 'n.a.', 'TechVillage 0.5 msf building pre-let at +15%'],
    ['Occupancy by area / value (%)', '90 / 93', 'n.a. / 93', 'FY27 target 92-93% by area, incl. Pune'],
    ['Leasing pipeline (msf)', '1.4', 'n.a.', 'Per the call'],
    ['Deliveries next 2 years pre-leased (%)', '67', '~60', '2.3 msf incl. expansion options; pipeline 5.6 msf'],
    ['Hotels', 'Rev +22% YoY', 'n.a.', 'ADR +10%; Hilton Garden Inn cash break-even in first quarter; 318-key Hilton in FY27'],
    ['Net debt (₹ cr) / leverage', '22,389 / 30%', '~21,900', '57% fixed; in-place cost 7.33%; ₹2,050 cr raised at 7.14%'],
    ['Refinancing left in FY27 (₹ cr)', '~4,000', 'n.a.', '64% tied up; balance matures Mar-2027'],
    ['NAV per unit (₹)', '524.74', 'n.a.', '+18% YoY; GAV ₹73,990 cr'],
    ['Distribution per unit (₹)', '7.07', '6.31', 'Record date 31-Oct, paid by 6-Nov-2026'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Amit Shetty, CEO (press release)', 'We delivered an exceptional quarter, with 1.5 msf of leasing driven by continued GCC demand and healthy rental growth.', 'pr'],
  ['Amit Shetty, CEO (press release)', 'The pre-lease at Embassy TechVillage at a 15% premium to market rents underscores the pricing power', 'pr'],
  ['Abhishek Agrawal, CFO (call, as reported)', 'FY27 interest cost should grow 11-13% year on year even if the RBI raises rates by 25 bp once or twice more; the NOI and DPU guidance already include that.', 'call'],
  ['Management (call, as reported)', 'NOI guidance of ₹4,150-4,350 cr and DPU of ₹27.00-28.60 retained; occupancy to reach 92-93% by area by March 2027, including Pune.', 'call'],
  ['Abhishek Agrawal, CFO (call, as reported)', 'Leverage to hover around 30% for the next couple of quarters and ease to 28-29% in FY29.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, sh = F.shares, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldDpu = [27.80, 30.40, 32.80], newDpu = F.dps;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, ex MAT credit (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'DPU (₹)', old: oldDpu, neu: newDpu, f: 'n2' },
  ],
  drivers: [
    ['Revenue growth (%)', [13, 9.5, 8.5], [14, 9.5, 8.5]],
    ['EBITDA margin (%)', [77, 77.5, 78], [76.5, 77, 77.5]],
    ['Distributions (₹ cr)', oldDpu.map(d => Math.round(d * UNITS)), newDpu.map(d => Math.round(d * UNITS))],
  ],
};

const meth = k => V.blend.methods.find(m => m.key === k);
const sep = (newDpu[1] + newDpu[2]) / 2, sepOld = (oldDpu[1] + oldDpu[2]) / 2;
const out = {
  symbol: 'EMBASSY', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record ₹7.07 DPU and 1.5 msf leased, but occupancy and interest cap the run-rate. BUY, target ₹${n0(V.tp)}`,
  verdict: `In line: revenue and NOI ~2% above our path, DPU ₹7.07 1.3% below it. We trim FY27-29E DPU by ₹0.20 (0.6-0.7%) for slower occupancy recovery and higher interest; multiple unchanged at 16.0x: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% upside from ₹${M.price.last.toFixed(2)}: BUY.`,
  takeaways: [
    `Revenue ₹1,303 cr (+16% YoY, +5.0% QoQ) and NOI ₹1,069 cr (+15% YoY) were both about 2% above our path: new buildings and hotels (+22% YoY, ADR +10%). Screener-basis EBITDA ₹980 cr was in line but the margin slipped to 75.2% (our 77%).`,
    'Distribution ₹670 cr, ₹7.07 a unit (+9% YoY), the highest ever but 1.3% below our ₹7.16 path. H1 DPU ₹13.38 is 48% of the guidance midpoint (₹27.80); guidance of ₹27.00-28.60 and NOI ₹4,150-4,350 cr was retained.',
    'Leasing stayed strong: 1.5 msf (GCCs 85%), new leases 9% above market and a full 0.5 msf TechVillage building pre-let at +15%; 67% of the 2.3 msf delivering in two years is pre-leased. But occupancy is 90% by area (93% by value) against a 92-93% March target.',
    'Balance sheet: ₹2,050 cr raised at 7.14% (incl. the first trust-level bank loan for an Indian REIT); in-place cost 7.33%, leverage 30%. Interest +11-13% in FY27 even with one or two RBI hikes. NAV ₹524.74 (+18% YoY), 26% above the price.',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation case: double-digit NOI growth on GCC-led leasing at rents above market, a development pipeline largely pre-let, and a distribution that grows ~9-10% a year. Revenue and NOI ran slightly ahead of our path, so the leasing engine is not in question.',
    `What does not convert yet is distribution: occupancy by area is still 90% with a 92-93% target for March, the 0.6 msf Chennai block pays cash rent only from 2027, and interest grows 11-13% this year with ~₹4,000 cr to refinance and ~₹4,200 cr maturing next year. EBITDA margin was 75.2% (H1 76.2%) as hotels and new buildings carry costs ahead of rent. We raise FY27E revenue growth to 14% (from 13%) but cut EBITDA margin 50 bp a year and DPU by ₹0.20 a year: ₹${newDpu.map(d => d.toFixed(2)).join(' / ')} (was ₹27.80 / 30.40 / 32.80). FY27E sits just below the guidance midpoint.`,
    'The ₹527 cr MAT-credit benefit in Q2 is a non-cash, one-off accounting gain; we exclude it from our PAT and it does not change distributions. The units fell 4.4% from our initiation price to ₹415 and trade at a 6.6% FY27E yield and 21% below NAV: the case for BUY is intact.',
  ],
  valuation: {
    rows: [
      ['Price / DPU (primary)', `Sep-28E DPU ₹${sep.toFixed(2)} × 16.0x (6.25% yield)`, Math.round(meth('dpu').value)],
      ['DCF (cross-check)', `WACC 9.3%, terminal growth ${V.terminalGrowth ?? 4.5}%`, Math.round(meth('dcf').value)],
      ['EV/EBITDA (cross-check)', '17.5x Sep-28E EBITDA', Math.round(meth('ev').value)],
      ['NAV (reference)', 'Independent valuer, 30-Sep-2026', 525],
    ],
    text: `We keep the method and the multiple: Sep-28E DPU × 16.0x (own one-year-forward median 14.9x × the office-REIT set's +6.65% move, set at initiation). Four weeks on, the quarter does not change that evidence; only the DPU path moves (Sep-28E ₹${sep.toFixed(2)}, was ₹${sepOld.toFixed(2)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 29-Oct-2026 close of ₹${M.price.last.toFixed(2)}. DCF and EV/EBITDA cross-checks sit higher; the target is 5% below NAV. No dated post-results broker target was found; the pre-results average of ~₹480-485 (MarketScreener/S&P polls, undated) is below ours.`,
    scen: [['Bear', SC.bear.tp, '14.5x (6.9% yield): GCC demand pauses, occupancy stuck near 90%, refinancing dearer'], ['Base', V.tp, '16.0x Sep-28E DPU'], ['Bull', SC.bull.tp, '17.0x (5.9% yield): occupancy mid-90s by FY28, Hilton ramps fast, rates fall']],
  },
  risks: [
    'Occupancy: 90% by area against a 92-93% March target; Pune remains the laggard.',
    'Rates: ~₹4,000 cr to refinance in FY27 and ~₹4,200 cr maturing next year; 43% of debt floating; REIT yields move with bond yields (each 0.5x on the multiple is ~₹16 a unit).',
    'GCC demand: 85% of leasing; a slowdown in global technology hiring would hit absorption and the 5.6 msf pipeline.',
    'Execution: hotel ramp-up (318-key Hilton in FY27) and on-time delivery of pre-let blocks; Chennai Block 1 cash rent only from 2027.',
    'Distribution mix and tax: SPV debt repayment is most of the DPU; changes in REIT taxation would move the post-tax yield.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the Q2FY27 results, press release and distribution declared on 28-Oct-2026, the earnings call held at 08:30 IST on 29-Oct-2026 (points as reported from the call; the transcript was filed later), and the 29-Oct closing price (Screener.in daily series). Q2FY26 NOI is implied from the reported +15% YoY. The page\'s revenue/EBITDA framing is the generic template; for a REIT the DPU line drives the target.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`EMBASSY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} NOI ${Math.round(est.noi)} PBT ${Math.round(est.pbt)} DPU ${est.dpu.toFixed(2)} vs act ${act.rev}/${act.noi}/${act.pbt}/${act.dpu}; DPU ${newDpu.map(d => d.toFixed(2))}`);
