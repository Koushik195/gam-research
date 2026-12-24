// Brookfield India REIT Q2FY27 results update (dated 3-Nov-2026, the trading day after the board approved the results and
// the Rs5.70 distribution on 2-Nov-2026). Writes data/raw/BIRET/research/updates/Q2FY27.json, read by public/update.html.
// Build: node src/model.js BIRET -> node tools/authoring/BIRET.update-Q2FY27.js -> node src/model.js BIRET
// Does NOT run BIRET.js (it would rewrite the 30-Sep initiation). Revised drivers are in assumptions.json (_q2Why, _dpuQ2Why).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BIRET', 'research');
const DATE = '2026-11-03', UNITS = 82.99;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BIRET.json'), 'utf8'));
if (M.meta.asOf !== DATE) throw new Error(`BIRET model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, SC = M.forecast.scenarios, V = M.forecast.dcf, AS = M.forecast.assumptions;
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 3-Nov-2026). The REIT's own site (brookfieldindiareit.in) refused automated fetches
// (HTTP 403), so the filing and investor presentation are cited as reported on results day.
const SRC = {
  fin: { t: 'Brookfield India REIT unaudited Q2FY27 results (board 2-Nov-2026, filed with NSE/BSE), as reported by Multibagg, 2-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/brookfield-india-reit-september-profit-announcement-cmvz1n7gj00512cpcqb6ch8no' },
  noi: { t: 'Q2FY27 investor presentation (NOI bridge, NDCF, DPU), as reported by Multibagg, 2-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/brookfield-india-reit-noi-consolidation-ppt-cmvzmqyi2003g2vpegw9ub14g' },
  lease: { t: 'Q2FY27 investor presentation (leasing, occupancy), as reported by Multibagg, 2-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/brookfield-india-reit-q2-leasing-ppt-cmvzmthsh003h2vpebnodgxhi' },
  div: { t: 'Q2FY27 investor presentation (DPU mix, capital-reduction schemes), as reported by Multibagg, 2-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/brookfield-india-reit-dividend-share-ppt-cmvzmo2yo003f2vpeh2e0y106' },
  call: { t: 'Brookfield India REIT Q2FY27 results and earnings call summary (Quartr, 3-Nov-2026; points as summarised, not verbatim)', url: 'https://quartr.com/events/brookfield-india-real-estate-trust-biret-q2-26-27_F4ayBTHS' },
  h1: { t: 'H1FY27 consolidated results (finance cost, tax, non-controlling interests), as reported by Multibagg', url: 'https://www.multibagg.ai/market-pulse/articles/brookfield-india-reit-h1-revenue-profit-announcement-cmw09qxv7001w2hmuyx1r9ayd' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes (3-Nov-2026 close ₹314.50)', url: 'https://www.screener.in/company/BIRET/consolidated/' },
};

// GAM's implied Q2 estimate (initiation path): FY27E revenue ₹4,011 cr less Q1 ₹974 cr = ₹3,037 cr over Q2-Q4 at a constant
// QoQ rate x: 974 (x + x² + x³) = 3,037. NOI at Q1's 77.7% of revenue; Screener-basis EBITDA at the initiation's 71.5%;
// interest (FY27E ₹1,350 cr less Q1 ₹338 cr) / 3; other income (treasury ₹170 cr less Q1 ₹57 cr) / 3; depreciation at Q1's
// 1.48% a year of gross block (~₹145 cr). DPU = the initiation's stated quarterly path ₹5.60 / 5.70 / 5.80 / 5.90.
let x = 1.03; for (let i = 0; i < 60; i++) { const f = 974 * (x + x * x + x ** 3) - (4010.9 - 974); x -= f / (974 * (1 + 2 * x + 3 * x * x)); }
const est = { rev: 974 * x };
est.noi = est.rev * 0.777; est.ebitda = est.rev * 0.715; est.int = (1350 - 338) / 3; est.oi = (170 - 57) / 3; est.dep = 145;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.dpu = 5.70; est.dist = est.dpu * UNITS;
const act = { rev: 996.4, noi: 767.2, ebitda: 639, int: 317, pbt: 238.1, patU: 240.1, dist: 473.0, dpu: 5.70 };
const q2fy26 = { rev: 671.9, noi: 767.2 / 1.506, ebitda: 465, int: 202, pbt: 179.1, patU: null, dist: null, dpu: 5.25 };
const q1 = { rev: 973.8, noi: 756.6, ebitda: 701, int: 338, pbt: 278, patU: 419.9 - 240.1, dist: 464.7, dpu: 5.60 };
const pct = (a, b) => a / b * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Ecoworld/GBKC SPV ₹285 cr of the ₹325 cr YoY rise' },
    { k: 'NOI (₹ cr)', a: act.noi, e: est.noi, c: null, y: q2fy26.noi, q: q1.noi, f: 'n0', note: '+50.6% YoY; same-store +8%' },
    { k: 'NOI margin (%)', a: pct(act.noi, act.rev), e: 77.7, c: null, y: pct(q2fy26.noi, q2fy26.rev), q: pct(q1.noi, q1.rev), f: 'pct', bp: true },
    { k: 'EBITDA, Screener basis (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0', note: 'Company EBITDA ₹760 cr (Q1 ₹749 cr)' },
    { k: 'EBITDA margin (%)', a: pct(act.ebitda, act.rev), e: 71.5, c: null, y: pct(q2fy26.ebitda, q2fy26.rev), q: pct(q1.ebitda, q1.rev), f: 'pct', bp: true },
    { k: 'Finance cost, Screener basis (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0', note: 'Reported ₹341 cr' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0', note: 'After JV share (−₹2 cr)' },
    { k: 'PAT to unitholders (₹ cr)', a: act.patU, e: null, c: null, y: q2fy26.patU, q: q1.patU, f: 'n0', note: 'Incl. ₹131.5 cr net tax credit (new regime)' },
    { k: 'Distribution (₹ cr)', a: act.dist, e: est.dist, c: null, y: q2fy26.dist, q: q1.dist, f: 'n0', note: 'NDCF distributable ₹473 cr' },
    { k: 'Distribution per unit (₹)', a: act.dpu, e: est.dpu, c: null, y: q2fy26.dpu, q: q1.dpu, f: 'n2', note: '+9% YoY; H1 ₹11.30' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue ₹4,011 cr less Q1 ₹974 cr spread over Q2-Q4 at a constant ${r1((x - 1) * 100)}% QoQ; NOI at Q1's 77.7% of revenue; EBITDA at 71.5%; interest and other income = FY27E less Q1, ÷3; depreciation ~₹145 cr; DPU = the stated path (₹5.60 / 5.70 / 5.80 / 5.90). EBITDA is Screener's operating profit (our model basis): its Q2 expenses (₹357 cr) are ₹85 cr above Q1 while company NOI and EBITDA rose QoQ, partly a reclassification (Screener interest ₹317 cr vs ₹341 cr reported); the sources do not split the rest. Reported PAT ₹277 cr (₹240 cr to unitholders) includes a ₹131.5 cr net tax credit from the SPVs moving to the new tax regime (tax −16% of PBT). No consensus for the quarter was found.`,
  src: [SRC.fin, SRC.noi, SRC.h1, SRC.scr],
};

const ops = {
  verticals: [
    ['Revenue from operations (₹996 cr)', r1((996.4 / 973.8 - 1) * 100), 48.3],
    ['Operating lease rentals (₹722 cr)', null, 52.1],
    ['NOI (₹767 cr)', r1((767.2 / 756.6 - 1) * 100), 50.6],
    ['Same-store NOI (organic)', null, 7.8],
    ['NDCF distributable (₹473 cr)', r1((473 / 464.7 - 1) * 100), null],
    ['DPU (₹5.70)', r1((5.70 / 5.60 - 1) * 100), r1((5.70 / 5.25 - 1) * 100)],
  ],
  geos: [['G1 Gurugram occupancy 93% (Jun: 91%)', null, null], ['G2 Gurugram occupancy 84% (Jun: 81%)', null, null], ['Portfolio committed occupancy 93%', null, null], ['Operating area 32.9 msf (+34% YoY)', null, null]],
  kpis: [
    ['Gross leasing (msf)', '1.60', 'n.a.', 'New 1.08, renewals 0.53; GCCs 51%; SEZ 0.97 msf'],
    ['Re-leasing spread (%)', '16', '14', 'Renewal rents ₹106 psf; ~8% MTM expected on H2FY27 expiries'],
    ['Committed occupancy (%)', '93', 'n.a.', 'Guidance ~96% by end-FY27, +100-150 bp in FY28'],
    ['In-place rent (₹ psf / month)', '107', 'n.a.', '+7% YoY; escalations 9.3% on 2.5 msf'],
    ['WALE (years)', '6.9', 'n.a.', '~28% of contracted rent expires by FY30; 1.2 msf pre-committed for H2FY27-FY28 expiries'],
    ['Distribution mix: dividend share (%)', '30', '16 (Q2FY26)', 'Could rise to ~38% after capital-reduction schemes (N2, Downtown Powai)'],
    ['Tax: MAT saving (₹ cr a year)', '100-110', 'n.a.', 'SPVs on the new regime for 2-3 years; ₹131.5 cr net credit in Q2'],
    ['NAV per unit (₹)', '392.38', '380 (pro forma Mar-26)', 'GAV ₹60,400 cr; units trade 20% below NAV'],
    ['Distribution per unit (₹)', '5.70', '5.60', 'Record date 5-Nov, paid by 13-Nov-2026'],
  ],
  src: [SRC.lease, SRC.div, SRC.noi, SRC.call],
};

// No verbatim management quotes were available from the sources we could reach (the company site and transcript were not
// accessible); the points below are management's statements as summarised in the presentation and call summary.
const quotes = [
  ['Management (call, as summarised)', 'Committed occupancy to reach about 96% by the end of FY27, with a further 100-150 bp the following year.', 'call'],
  ['Management (call, as summarised)', 'The move to the new tax regime saves about ₹100-110 cr of MAT a year for the next two to three years.', 'call'],
  ['Management (presentation, as reported)', 'Capital-reduction schemes filed for N2 and Downtown Powai could raise the dividend share of DPU to about 38% from 30%; ₹480 cr of reserves (₹5.8 a unit) may support dividends over two to three years.', 'div'],
  ['Management (call, as summarised)', 'Baytown (0.6 msf) to deliver by early FY28; 3.5-4 msf of development potential across N1, N2 and K1, plus 0.5 msf at G1 and ~1 msf of Ecoworld redevelopment.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, sh = F.shares, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldDpu = [23.0, 24.85, 26.6], newDpu = F.dps;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to unitholders (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPU (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'DPU (₹)', old: oldDpu, neu: newDpu, f: 'n2' },
  ],
  drivers: [
    ['Revenue growth (%)', [35, 8, 7], AS.revenueGrowth],
    ['EBITDA margin (%)', [71.5, 72, 72.5], AS.ebitdaMargin],
    ['Tax rate (%)', [22, 22, 22], AS.taxRate],
    ['Distributions (₹ cr)', oldDpu.map(d => Math.round(d * UNITS)), newDpu.map(d => Math.round(d * UNITS))],
  ],
};

const sep = (newDpu[1] + newDpu[2]) / 2, sepOld = (oldDpu[1] + oldDpu[2]) / 2;
const fwdY = newDpu[1] / M.price.last * 100;
const out = {
  symbol: 'BIRET', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `DPU on track, occupancy up and a tax windfall from the new regime. Upgrade to BUY, target ₹${n0(V.tp)}`,
  verdict: `In line where it counts: DPU ₹5.70 exactly on our path, NOI ₹767 cr (+51% YoY). We add part of the ₹100-110 cr a year MAT saving to FY28-29E DPU (+₹0.50, +2%) and lift the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); with the units down 6.5% since initiation to ₹${M.price.last.toFixed(2)}, upside is ${r1(V.upside)}%: upgrade to BUY.`,
  takeaways: [
    `Revenue ₹996 cr (+48% YoY, +2.3% QoQ) and NOI ₹767 cr (+50.6% YoY, +1.4% QoQ) were within 0.5% of our path (${r1((x - 1) * 100)}% QoQ), and DPU matched it: the Ecoworld/GBKC SPV added ₹218 cr of NOI and the same-store book grew ~8%.`,
    'DPU ₹5.70 (+9% YoY; H1 ₹11.30, 49% of our unchanged FY27E ₹23.00). NDCF distributable ₹473 cr. The dividend share of DPU doubled to 30% and could reach ~38% after the capital-reduction schemes.',
    'Leasing 1.6 msf (new 1.08 msf) at a 16% re-leasing spread; committed occupancy 93% with G1 at 93% (+2 pt QoQ) and G2 at 84% (+3 pt); ~96% guided by end-FY27. NAV ₹392 a unit, 25% above the price.',
    'What changed: the SPVs moved to the new tax regime (₹131.5 cr net credit in Q2; MAT saving ₹100-110 cr a year for 2-3 years). We left this out at initiation as not legislated; we now add ~40% of it to FY28-29E DPU. Multiple unchanged at 14.0x Sep-28E DPU.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation case: Ecoworld is fully in the numbers, the same-store book grows ~8%, occupancy is moving up in the two weakest assets (G1, G2), and re-leasing spreads (16%) are above the 9-18% mark-to-market range we used. Distribution matched our quarterly path to the paisa, so FY27E DPU stays at ₹23.00 (Q3/Q4 ₹5.80 / 5.90).',
    `The new information is tax. The SPVs have opted into the new regime, booked a ₹131.5 cr net credit in Q2 and save ₹100-110 cr of MAT a year (~₹1.2-1.3 a unit) for two to three years. That is distributable cash, but management has not said how much reaches DPU or when, so we add ₹0.50 a unit (~40%) from FY28E: DPU ₹${newDpu.map(d => d.toFixed(2)).join(' / ')} (was ₹23.00 / 24.85 / 26.60). The bull case takes most of it. FY27E PAT rises on the credit (tax rate 8%, then 14%).`,
    'We trim the Screener-basis FY27E EBITDA margin to 70% (H1 68%; Q2\'s 64% includes items the sources do not split, while company EBITDA and NOI rose QoQ) and FY27E interest to ₹1,320 cr. Neither touches the target, which rests on DPU. The units fell 6.5% from ₹336 at initiation to ₹314.50, which with the higher DPU takes upside above the 15% BUY threshold.',
  ],
  valuation: {
    rows: [
      ['Price / DPU (primary)', `Sep-28E DPU ₹${sep.toFixed(2)} × 14.0x (7.1% yield)`, Math.round(14 * sep)],
      ['Target (rounded to ₹5)', 'Base case', V.tp],
      ['NAV (reference)', 'Independent valuer, 30-Sep-2026', 392],
      ['Initiation target', `Sep-28E DPU ₹${sepOld.toFixed(2)} × 14.0x`, prev.tp],
    ],
    text: `We keep the method and the multiple: Sep-28E DPU × 14.0x (BIRET's own one-year-forward median P/DPU since Apr-2021 × the REIT set's move, set at initiation); five weeks on, the quarter changes the DPU path, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 3-Nov-2026 close of ₹${M.price.last.toFixed(2)}; FY28E yield ${fwdY.toFixed(1)}%. The target is 7% below NAV. BUY sits just above the 15% line: a multiple below 13.8x or a Sep-28E DPU ₹0.35 lower would make it HOLD. No dated post-results broker target was found; BOBCAPS's pre-results ₹402 (12-Aug-2026) is above ours.`,
    scen: [['Bear', SC.bear.tp, '13.0x (7.7% yield) on DPU 5% below base: G2 stuck mid-80s, tax saving retained'], ['Base', V.tp, '14.0x Sep-28E DPU'], ['Bull', SC.bull.tp, '14.5x (6.9% yield) on street DPU plus most of the MAT saving']],
  },
  risks: [
    'Rates: 86% of external debt floating (repo-linked); REIT yields track bond yields (each 0.5x on the multiple is ~₹13 a unit).',
    'Tax pass-through: the MAT saving may be retained or used for capex rather than distributed; the new regime is time-limited (2-3 years of savings).',
    'Occupancy: G2 (84%), Airtel Center and the Ecoworld Campus 3 refurbishment; ~96% by end-FY27 is a guidance, not a contract.',
    'Tenant concentration in technology services and GCCs; ~28% of contracted rent expires by FY30.',
    'Sponsor transactions (BKC, other Brookfield assets) and capital-reduction schemes: pricing and dilution are outside our numbers.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the Q2FY27 results and distribution approved by the board on 2-Nov-2026, the investor presentation and the earnings-call summary (points as summarised; the transcript was filed later and the REIT\'s website refused automated access), and the 3-Nov closing price (Screener.in daily series). Q2FY26 NOI is implied from the reported +50.6% YoY. The page\'s vertical/geography columns (QoQ/YoY) carry REIT metrics; for a REIT the DPU line drives the target, and EPU is profit to unitholders per unit.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BIRET Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} NOI ${Math.round(est.noi)} PBT ${Math.round(est.pbt)} DPU ${est.dpu.toFixed(2)} vs act ${act.rev}/${act.noi}/${act.pbt}/${act.dpu}; DPU ${newDpu.map(d => d.toFixed(2))}; bull ${SC.bull.tp} bear ${SC.bear.tp}`);
