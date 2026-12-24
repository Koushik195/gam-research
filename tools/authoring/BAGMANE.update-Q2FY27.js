// Bagmane Prime Office REIT Q2FY27 results update (dated 3-Nov-2026, the trading day after the results released late on
// 2-Nov-2026; earnings call 3-Nov-2026 15:45 IST). Writes data/raw/BAGMANE/research/updates/Q2FY27.json.
// Two modes:
//   node tools/authoring/BAGMANE.update-Q2FY27.js --prep  -> writes the revised DPU path into assumptions.json (payout and the
//        valuation line: Sep-28E DPU / target forward yield; the target yields 6.05% / 5.95% / 6.20% are the initiation's, kept)
//   node tools/authoring/BAGMANE.update-Q2FY27.js         -> writes the update file
// Build: node src/model.js BAGMANE -> (this) --prep -> node src/model.js BAGMANE -> (this) -> node src/model.js BAGMANE
// Does NOT run BAGMANE.js / BAGMANE.val.js (they would rewrite the 30-Sep initiation); it only requires val.js for the
// initiation's DPU path (the module does nothing when required).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BAGMANE', 'research');
const VAL = require('./BAGMANE.val.js');
const DATE = '2026-11-03', UNITS = 340, TAX = 0.27;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BAGMANE.json'), 'utf8'));
if (M.meta.asOf !== DATE) throw new Error(`BAGMANE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, SC = M.forecast.scenarios;

// Revised distributions (Rs crore NDCF): the initiation's path (manager's projected NDCF less our Cosmos/hotel haircuts) plus
// this update's EBITDA changes after 27% tax: FY27E one-off BWTC income (+Rs16 cr EBITDA) less the Chitradurga delay
// (solar revenue -Rs24 cr at 80%); FY28E/FY29E Cosmos haircut halved (+Rs25 cr / +Rs15 cr revenue at 85%).
const dEbitda = [16 - 24 * 0.80, 25 * 0.85, 15 * 0.85];
const ndcf = VAL.ndcf.map((n, i) => n + dEbitda[i] * (1 - TAX));
const dpu = ndcf.map(n => n / UNITS);
const Y = { base: 6.05, bull: 5.95, bear: 6.20 };
const dScen = k => dpu.map((x, i) => x + ((SC[k]?.eps?.[i] ?? F.eps[i]) - F.eps[i]));
const val = k => { const d = k === 'base' ? dpu : dScen(k); return { sep: VAL.sep28(d), value: VAL.sep28(d) / (Y[k] / 100) }; };

if (process.argv.includes('--prep')) {
  const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
  const b = val('base'), u = val('bull'), r = val('bear');
  AS.payout = dpu.map((x, i) => Math.round(x / F.eps[i] * 10000) / 100);
  AS._payoutQ2Why = `Q2FY27 update: payout = revised DPU Rs${dpu.map(x => x.toFixed(2)).join(' / ')} x 340 crore units / model profit (written by BAGMANE.update-Q2FY27.js --prep).`;
  const P = AS.valuation.parts[0];
  P.adj = { base: Math.round(b.value * UNITS * 100) / 100, bull: Math.round(u.value * UNITS * 100) / 100, bear: Math.round(r.value * UNITS * 100) / 100 };
  P.metricLabel = `Sep-28E DPU Rs${b.sep.toFixed(2)} × 340 crore units ÷ 6.05% (bull 5.95%, bear 6.20%)`;
  P._q2Why = 'Q2FY27 (3-Nov-2026): method and target yields unchanged (6.05% base, set at initiation from the own forward-yield history and the office-REIT set\'s move); five weeks on, only the DPU path changes. The 3-Nov close of Rs105.47 is a 6.0% FY28E yield, inside the range we used.';
  fs.writeFileSync(path.join(RD, 'assumptions.json'), JSON.stringify(AS, null, 1));
  console.log('prep: DPU', dpu.map(x => x.toFixed(3)), 'Sep-28E', b.sep.toFixed(3), 'value', b.value.toFixed(2), u.value.toFixed(2), r.value.toFixed(2), 'payout', AS.payout);
  process.exit(0);
}

const V = M.forecast.dcf, H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  deck: { t: 'Bagmane Prime Office REIT Q2FY27 earnings update (presentation), released 2-Nov-2026 after the board meeting; filed with NSE/BSE', url: 'https://www.bagmanereit.com/media/filer_public/a5/73/a573ad3a-d9dd-4de9-ae81-0723f3e48d31/bagmane_reit_-_earnings_update.pdf' },
  call: { t: 'Bagmane Prime Office REIT Q2FY27 earnings call, 3-Nov-2026 15:45 IST (transcript filed with BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c0a738ea-5db8-452d-b337-9420d1967469.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated statutory accounts) and daily closes', url: 'https://www.screener.in/company/BAGMANE/consolidated/' },
  fod: { t: 'Final Offer Document, 11-May-2026 (manager\'s projections, pp.386-398)', url: 'https://www.bagmanereit.com/media/investor_reports/Final_Offer_Document.pdf' },
};

// GAM's implied Q2 estimate (initiation path): office revenue = Q1 (management estimate for the full quarter, Rs701.6 cr)
// +1% (escalations; Cosmos Ceres/Aurora only open in Q3/Q4); solar flat at Q1's Rs32 cr (Chitradurga due at the end of Q2);
// NOI margin 90% (Q1 office 89.9%); EBITDA at the initiation's FY27E 84.5% of revenue; DPU = Q1 Rs1.50 +1%
// (FY27E Rs6.16 less Q1 Rs1.50 = Rs4.66 over Q2-Q4, weighted to H2 as Cosmos opens).
const est = { office: 701.6 * 1.01, solar: 32 };
est.rev = est.office + est.solar; est.noi = est.rev * 0.90; est.ebitda = est.rev * 0.845; est.dpu = 1.50 * 1.01; est.dist = est.dpu * UNITS;
const act = { rev: 765.0, office: 738.0, solar: 27.0, noi: 684.4, ebitda: 663.2, dpu: 1.55, dist: 527.0, ndcf: 531.3, pat: 400 };
const q1 = { rev: 733.7, office: 701.6, solar: 32.0, noi: 660.5, ebitda: null, dpu: 1.50, dist: 510, ndcf: null, pat: null };
const pct = (a, b) => a / b * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: null, q: q1.rev, f: 'n0', note: 'Includes ₹23.5 cr one-time construction-services income at BWTC' },
    { k: 'Office revenue (₹ cr)', a: act.office, e: est.office, c: null, y: null, q: q1.office, f: 'n0' },
    { k: 'Solar revenue (₹ cr)', a: act.solar, e: est.solar, c: null, y: null, q: q1.solar, f: 'n0', note: 'Monsoon seasonality; Chitradurga slips to Q3' },
    { k: 'NOI (₹ cr)', a: act.noi, e: est.noi, c: null, y: null, q: q1.noi, f: 'n0', note: 'Ex one-off NOI of ₹16.8 cr: ₹668 cr, in line' },
    { k: 'NOI margin (%)', a: pct(act.noi, act.rev), e: 90, c: null, y: null, q: pct(q1.noi, q1.rev), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: null, q: q1.ebitda, f: 'n0', note: 'After 3.5% property-management fee' },
    { k: 'NDCF, REIT level (₹ cr)', a: act.ndcf, e: est.dist, c: null, y: null, q: null, f: 'n0', note: 'Helped by a ₹60 cr working-capital inflow; cash tax ₹151 cr (old regime)' },
    { k: 'Distribution per unit (₹)', a: act.dpu, e: est.dpu, c: null, y: null, q: q1.dpu, f: 'n2', note: '79% dividend (tax-free), 21% interest' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: office revenue Q1 +1%, solar flat, NOI margin 90%, EBITDA 84.5% of revenue, DPU Q1 ₹1.50 +1%. Q1FY27 revenue and NOI are management estimates for the full quarter (the REIT owned the assets from 8-May-2026); no Q2FY26 REIT accounts exist, so YoY is not shown. Statutory PAT of ₹400 cr includes a deferred-tax credit (tax rate −37%) and is not a guide to distributions. No consensus was published.',
  src: [SRC.deck, SRC.scr],
};

const assets = [['BWTC', 2113, 1829], ['BCBP', 1697, 1666], ['RIO', 395, 395], ['Luxor', 536, 520], ['BTP', 2097, 2078], ['Cosmos', 542, 528], ['Offices (total)', 7380, 7016], ['Solar', 270, 320], ['Portfolio', 7650, 7337]];
const ops = {
  verticals: assets.slice(0, 7).map(([n, a, b]) => [`${n} revenue (₹${n0(a / 10)} cr)`, r1((a / b - 1) * 100), null]),
  geos: [['Solar revenue (₹27 cr)', r1((270 / 320 - 1) * 100), null], ['Portfolio revenue (₹765 cr)', r1((7650 / 7337 - 1) * 100), null], ['Portfolio NOI (₹684 cr)', r1((6844 / 6605 - 1) * 100), null], ['Distribution (₹527 cr)', r1((527 / 510 - 1) * 100), null], ['BWTC ex one-off (₹188 cr)', r1((1878 / 1829 - 1) * 100), null]],
  kpis: [
    ['Committed occupancy (%)', '99.0', '98.7', 'On 16.7 msf completed; also 99% physically occupied (CFO). SEZ 96.5%'],
    ['Gross leasing (msf)', '1.2', '0.26', '0.6 msf pre-leasing at Cosmos; 96% to GCCs; 83% new leases'],
    ['Average rent achieved (₹ psf/month)', '166', '147', '2% above market rents'],
    ['Re-leasing spread (%)', '9', '16', 'On 0.5 msf; H1 11% on 0.8 msf'],
    ['In-place rent (₹ psf/month)', '112', 'n.a.', 'MTM potential 18%; 26% of rentals expire by FY30'],
    ['WALE (years)', '6.1', '6.8', 'Shorter new leases (5 years) and terminations'],
    ['Cosmos under construction pre-leased (%)', '60', 'none disclosed', 'Ceres 54% (Q3FY27), Aurora 63% (Q4FY27); Rs158-172 psf'],
    ['NAV per unit (₹)', '113.6', '115.8 (FOD, Dec-25)', 'GAV ₹41,600 cr (KZen Valtech, 30-Sep-2026)'],
    ['Gross / net debt (₹ cr)', '2,500 / 1,700', '2,300 / n.a.', 'LTV 4%; 7.4% average cost; AAA; 100% floating'],
    ['Distribution per unit (₹)', '1.55', '1.50', 'H1 ₹3.05; record date 5-Nov, paid by 13-Nov-2026'],
  ],
  src: [SRC.deck, SRC.call],
};
ops.kpis[7][2] = 'n.a.';

const quotes = [
  ['Hugh Andrew, CEO', 'Half of the quarter\'s leasing, 600,000 square feet, was for space under development that is not yet complete. As a result, 60% of the 1 million square feet we have under construction at Bagmane Cosmos is already pre-leased months before completion.', 'call'],
  ['Ashay Shah, CFO', 'We expect our NOI margin to continue in the range of 88% to 90% going forward.', 'call'],
  ['Ashay Shah, CFO', 'After the payment of advance tax, the decision was taken to shift to new tax regime. So, there will be a reduction in tax going forward in the subsequent quarters, and you can expect the taxes to be in the range of 16% to 17% of NOI.', 'call'],
  ['Ashay Shah, CFO', 'The Cosmos market rent, what the valuer has estimated is around INR 157 per square feet for this financial year. And the 2 leases that we have done almost totalling to 600,000 square feet are between INR 158 to INR 172 per square feet.', 'call'],
  ['Ashay Shah, CFO', 'In the March quarter, we expect to start construction in one out of the three buildings, and subsequently every 6 to 9 months, we will be launching a new building.', 'call'],
  ['Hugh Andrew, CEO', 'What we\'re seeing on the ground ... we\'re seeing a continued demand that hasn\'t changed over the last six or seven quarters.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, sh = F.shares, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'DPU (₹)', old: VAL.dpu, neu: dpu, f: 'n2' },
  ],
  drivers: [
    ['Office revenue (₹ cr)', [2829, 3086, 3360], [2853, 3111, 3375]],
    ['Solar revenue (₹ cr)', [179, 197, 197], [155, 197, 197]],
    ['NDCF (₹ cr)', VAL.ndcf.map(Math.round), ndcf.map(Math.round)],
  ],
};

const so = V.blend.methods.find(m => m.key === 'sotp'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const b = val('base');
const out = {
  symbol: 'BAGMANE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `First full quarter on plan: ₹1.55 DPU, 99% occupied, Cosmos 60% pre-let. HOLD, target ₹${n0(V.tp)}`,
  verdict: `In line underneath a small beat: DPU ₹1.55 vs our ₹1.52, helped by a one-off and working capital. We lift FY28-29E DPU by 0.4-0.7% on Cosmos pre-leasing and keep the 6.05% target yield: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% upside from ₹${M.price.last.toFixed(2)}: HOLD.`,
  takeaways: [
    `Revenue ₹765 cr (+4.3% QoQ), 3% above our path, but ₹23.5 cr was one-time construction-services income at BWTC; without it revenue (₹742 cr) and NOI (₹668 cr, 90% margin) were exactly on our numbers. Solar fell 16% QoQ (monsoon) and Chitradurga's 72.5 MW slipped to Q3.`,
    'Distribution ₹527 cr (₹1.55 a unit, 79% tax-free dividend), H1 ₹3.05: the REIT is on track for the FOD projection of ₹6.16 for FY27. NDCF of ₹531 cr had a ₹60 cr working-capital inflow and cash tax at the old regime (₹151 cr, 22% of NOI).',
    'Leasing was the news: 1.2 msf (4x Q1), 96% to GCCs, at ₹166 psf (2% above market), 9% re-leasing spread; Cosmos Ceres/Aurora 60% pre-let at ₹158-172 vs the valuer\'s ₹157. Occupancy 99.0%; WALE fell to 6.1 years (shorter leases, terminations).',
    'What changed: Cosmos lease-up risk is half what we assumed, so we halve our haircut to the projection (FY28E/FY29E DPU ₹6.39/₹6.83, was ₹6.35/₹6.80). The tax-regime switch (16-17% of NOI) is a possible upside we do not yet bank. NAV ₹113.6, 8% above the price.',
  ],
  results, ops, quotes,
  view: [
    'The first full quarter confirms the initiation case: a near-fully let Bengaluru campus portfolio that distributes what the manager projected. Revenue and NOI were on our path once the ₹23.5 cr one-off is removed, NOI margin held at 89-90%, and DPU of ₹1.55 puts H1 at ₹3.05, half the FY27 projection before Cosmos income arrives.',
    'Our main doubt at initiation was the 1.0 msf at Cosmos: no pre-leasing had been disclosed, and we assumed lease-up six months behind the projection (₹45 cr and ₹30 cr off FY28E/FY29E revenue). Q2 brought 0.6 msf of pre-leasing at rents above the valuer\'s, so 60% is now let; we halve the haircut (₹20 cr and ₹15 cr) for the 40% still open. Solar is the offset: Chitradurga is a quarter late, so FY27E solar revenue falls to ₹155 cr from ₹179 cr.',
    'Two items we leave out until they show in cash: the move to the new tax regime (management: tax 16-17% of NOI from H2 vs 22% in Q2; we cannot reconcile it with the projection\'s tax line, so the gain is unquantified and kept in the bull case), and the next 2 msf of development (first building to start in Q4FY27, 24-27 months to build). The re-leasing spread (9%) is below the 18% MTM gap; H2 expiries of 0.7 msf (45% likely to leave) are the near-term test.',
  ],
  valuation: {
    rows: [
      ['Forward distribution yield (primary)', `Sep-28E DPU ₹${b.sep.toFixed(2)} ÷ 6.05%`, Math.round(so.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc ?? 11)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['NAV (reference)', 'Independent valuer, 30-Sep-2026', 114],
    ],
    text: `We keep the method and the target yield: Sep-28E DPU ÷ 6.05%, set at initiation from Bagmane's own one-year-forward yield (median 5.98%) adjusted for the office-REIT set's move. Five weeks on, only the DPU path changes (Sep-28E ₹${b.sep.toFixed(2)}, was ₹${VAL.sep28(VAL.dpu).toFixed(2)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 3-Nov-2026 close of ₹${M.price.last.toFixed(2)}, which is a ${(dpu[1] / M.price.last * 100).toFixed(2)}% FY28E yield. The units barely moved on results (₹105.55 on 2-Nov). No broker target was found.`,
    scen: [['Bear', SC.bear.tp, '6.20% yield: GCC demand slows, Cosmos takes a year longer, renewals below market'], ['Base', V.tp, '6.05% on Sep-28E DPU'], ['Bull', SC.bull.tp, '5.95% yield: Cosmos on schedule, renewals capture the MTM gap, tax saving flows to DPU']],
  },
  risks: [
    'Tenant concentration in technology GCCs; global headcount cuts (Qualcomm, Microsoft were cited on the call) could slow expansion or raise terminations.',
    'H2 expiries of 0.7 msf with ~45% expected to leave; re-leasing below the 18% MTM potential.',
    'Cosmos: 40% of 1.0 msf still unlet; completion of Ceres (Q3) and Aurora (Q4) on time.',
    'Rates: 100% floating debt and REIT yields move with bond yields; each 25 bp on the target yield is ~₹4.5 a unit.',
    'Distributions: the tax-regime switch, working-capital swings and hotel capex (₹840 cr balance) can move quarterly NDCF.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the Q2FY27 results, earnings presentation and distribution declared on 2-Nov-2026, the earnings call held on 3-Nov-2026, and the 3-Nov closing price (Screener.in). Revenue and NOI for Q1FY27 are management estimates for the full quarter.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BAGMANE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; DPU ${dpu.map(x => x.toFixed(2))}; est DPU ${est.dpu.toFixed(2)} vs act ${act.dpu}`);
