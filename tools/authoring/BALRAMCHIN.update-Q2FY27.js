// Balrampur Chini Mills (BALRAMCHIN) Q2FY27 results update, dated 5-Nov-2026: the trading day after the 4-Nov-2026 results
// (board meeting and filing on Wednesday 4-Nov; earnings call at 12:00 IST on 5-Nov, so the call is public by the close).
// FY = April-March. Writes data/raw/BALRAMCHIN/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/BALRAMCHIN.json; old estimates from history.json (initiation); old drivers
// from the frozen initiation model (public/frozen/BALRAMCHIN.json).
// The initiation's BALRAMCHIN.mult.js cannot run after the as-of moves (BALRAMCHIN.ctx.js checks the 30-Sep price), so
// `--sync` here repeats its step 1 (operating build -> segment growth and margin) and step 2 (finance cost on the debt
// path) with the same formulas; the multiples are NOT re-derived (method and multiples kept from the initiation).
// Usage: node tools/authoring/BALRAMCHIN.update-Q2FY27.js --sync && node src/model.js BALRAMCHIN   (repeat until "unchanged")
//        node tools/authoring/BALRAMCHIN.update-Q2FY27.js && node src/model.js BALRAMCHIN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BALRAMCHIN', 'research');
const AFILE = path.join(RD, 'assumptions.json');
const rj = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const M = rj(path.join(ROOT, 'data', 'models', 'BALRAMCHIN.json'));
const C = rj(path.join(RD, 'company.json'));
const DATE = '2026-11-05';
const r1 = v => Math.round(v * 10) / 10, r3 = v => Math.round(v * 1000) / 1000;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// ---------------------------------------------------------------- build (same formulas as BALRAMCHIN.ctx.js section 1)
function build(AS) {
  const BS = AS.build.sugar, BD = AS.build.distillery, BP = AS.build.pla, Y = AS.years;
  const PLA = Y.map((_, i) => { const own = BP.tonnes[i] * BP.price[i] / 1e7, rev = own + BP.tradedRev[i]; const e = BP.ebitda[i] != null ? BP.ebitda[i] : rev * BP.marginPct[i] / 100; return { t: BP.tonnes[i], rev, e, sugar: BP.tonnes[i] * BP.sugarPerT / 1e4 }; });
  const SUG = Y.map((_, i) => {
    const net = BS.grossRec[i] - BS.sacrificePct[i], prod = BS.crush[i] * net / 100, vol = BS.externalSales[i] + PLA[i].sugar;
    const cost = BS.caneW[i] / BS.grossRec[i] + BS.k[i], perKg = BS.realisation[i] - cost;
    return { prod, vol, cost, perKg, rev: vol * BS.realisation[i] + BS.bypPerQtl * BS.crush[i] + BS.interSegDist[i], e: vol * perKg, plaTransfer: PLA[i].sugar * BS.realisation[i] };
  });
  const DIS = Y.map((_, i) => ({ rev: BD.volume[i] * (BD.realisation[i] + BD.otherPerBl), e: BD.volume[i] * BD.ebitdaPerBl[i] }));
  const ELIM = Y.map((_, i) => ({ rev: -(BS.interSegDist[i] + SUG[i].plaTransfer + 7), e: 0 }));
  return { sugar: SUG, dist: DIS, pla: PLA, elim: ELIM };
}
// Finance cost (BALRAMCHIN.ctx.js interestOn), with Q2's treasury facts: existing term loans ₹44.5 cr at Mar-27 (₹53 cr at
// Sep-26 less ₹8.5 cr due in H2) and nil at Mar-28; PLA loans to ₹1,650 cr. FY27E = H1 actual + H2FY26's ₹30 cr + PLA.
const H1_INT = 32 + 15.91, H2_BASE = 30;
const DEBT = { pla: [1650, 1650, 1485], tl: [44.5, 0, 0], pla0: C.debt.mar26.plaTermLoans, tl0: C.debt.mar26.existingTermLoans, rWc: 4.2, rPlaGross: 6.5, subvention: 5, plaMonthsPostCod: [3, 12, 12], other: 2 };
function interest(AS, F, A) {
  const b = A.labels.indexOf('FY26');
  const netDebt0 = -((A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b]);
  let prevWc = netDebt0 - DEBT.pla0 - DEBT.tl0;
  const T = AS.years.map((_, i) => {
    const wc = -F.treasury[i] - DEBT.pla[i] - DEBT.tl[i], wcInt = DEBT.rWc / 100 * (prevWc + wc) / 2; prevWc = wc;
    const plaAvg = (i ? DEBT.pla[i - 1] : 1590) * 0.5 + DEBT.pla[i] * 0.5, plaInt = plaAvg * (DEBT.rPlaGross - DEBT.subvention) / 100 * DEBT.plaMonthsPostCod[i] / 12;
    const tlInt = ((i ? DEBT.tl[i - 1] : DEBT.tl0) + DEBT.tl[i]) / 2 * DEBT.rPlaGross / 100;
    return { wcInt, plaInt, tlInt, total: wcInt + plaInt + tlInt + DEBT.other };
  });
  T[0] = { ...T[0], method: T[0].total, total: H1_INT + H2_BASE + T[0].plaInt };
  return T;
}
function sync() {
  const AS = rj(AFILE), B = build(AS);
  let segChanged = false;
  for (const seg of AS.segments) {
    let prev = seg.base;
    const g = B[seg.key].map(y => { const v = r3((y.rev / prev - 1) * 100); prev = y.rev; return v; });
    const mg = seg.key === 'elim' ? [0, 0, 0] : B[seg.key].map(y => r3(y.e / y.rev * 100));
    if (JSON.stringify(seg.growth) !== JSON.stringify(g) || JSON.stringify(seg.marginPct) !== JSON.stringify(mg)) { seg.growth = g; seg.marginPct = mg; segChanged = true; }
  }
  const I = interest(AS, M.forecast.F, M.annual), intNew = I.map(t => r1(t.total)), intChanged = JSON.stringify(AS.interest) !== JSON.stringify(intNew);
  AS.interest = intNew;
  AS._interestWhy = `Built on the modelled debt path, not plugged (method as at initiation; FY27E revised 5-Nov-2026). FY26 finance cost ₹77.22 cr: short-term (working-capital) ₹70.13 cr, long-term ₹5.54 cr (₹40.63 cr more capitalised into the PLA project), other ₹1.55 cr. FY27E = H1 actual ₹${r1(H1_INT)} cr + H2 at H2FY26's ₹${H2_BASE} cr + PLA interest after commissioning ₹${r1(I[0].plaInt)} cr = ₹${intNew[0]} cr (the debt-path method gives ₹${r1(I[0].method)} cr). FY28-29E: working-capital interest ${DEBT.rWc}% on the average of year-end net debt excluding term loans ₹${I.slice(1).map(t => Math.round(t.wcInt)).join(' / ')} cr; PLA term loans (₹1,221 cr at Sep-26, ₹1,650 cr planned; repayable from Q3FY29 over 20 quarters) at ~${DEBT.rPlaGross}% less the 5% UP subvention ₹${I.slice(1).map(t => Math.round(t.plaInt)).join(' / ')} cr; existing term loans (₹53 cr at Sep-26) ₹${I.slice(1).map(t => r1(t.tlInt)).join(' / ')} cr; other ₹2 cr. Total ₹${intNew.join(' / ')} cr.`;
  fs.writeFileSync(AFILE, JSON.stringify(AS, null, 1));
  console.log(segChanged || intChanged ? `BALRAMCHIN sync: updated${segChanged ? ' segments' : ''}${intChanged ? ` interest ${JSON.stringify(intNew)}` : ''}. Run node src/model.js BALRAMCHIN, then --sync again.` : `BALRAMCHIN sync: unchanged. Interest ${JSON.stringify(intNew)}`);
  return { B, AS };
}
if (process.argv.includes('--sync')) { sync(); process.exit(0); }

// ---------------------------------------------------------------- the update note
if (M.meta.asOf !== DATE) throw new Error(`BALRAMCHIN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const O = rj(path.join(ROOT, 'public', 'frozen', 'BALRAMCHIN.json'));
const H = rj(path.join(RD, 'history.json'));
const AS = rj(AFILE), A0 = O.research.assumptions;
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = O.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
// Close on 5-Nov-2026 from the NSE bhavcopy (ClsPric ₹678.50; 4-Nov ₹673.65; 3-Nov ₹654.80, Screener). Until the exchange close
// is on file the engine prices the model off Screener's weekly 30-Oct point, so the update uses the actual close and its own upside.
const CLOSE = 678.5, PREV_CLOSE = 673.65, PRE_RESULT = 654.8;
if (!(M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005)) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const pc = (a, b) => (a / b - 1) * 100, sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`, sg1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;

const SRC = {
  ppt: { t: 'Balrampur Chini Mills Q2FY27 results presentation, filed with NSE/BSE on 4-Nov-2026 (results declared 4-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5390211d-0c5f-4ddd-8ee2-cd0d8f16eeb4.pdf' },
  call: { t: 'Balrampur Chini Mills Q2FY27 earnings call, 5-Nov-2026 12:00 IST (hosted by 360 ONE Capital; transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=cc32907c-6a8b-430e-bc00-1cd311d00ce1.pdf' },
  pti: { t: 'PTI, "Balrampur Chini Mills Q2 net profit nearly doubles to Rs 102 cr", via The Week, 4-Nov-2026 19:43 IST (CMD statement, dividend)', url: 'https://www.theweek.in/wire-updates/business/2026/11/04/balrampur-chini-mills-q2-net-profit-nearly-doubles-to-rs-102-cr-revenue-up-at-rs-1-910-cr.html' },
  cm: { t: 'chinimandi, Daily Sugar Market Update by Vizzie, 4-Nov-2026 (UP M/30 ex-mill ₹5,450-5,550 a quintal, excl. GST)', url: 'https://www.chinimandi.com/daily-sugar-market-update-by-vizzie-04-11-2026/' },
  pre: { t: 'Univest Q2FY27 preview, 9-Sep-2026 ("no verified analyst estimate ... in the public domain")', url: 'https://univest.in/blogs/balrampur-chini-mills-q2-results-fy27-preview-date-expectations' },
  nse: { t: 'NSE equity bhavcopy, 4-Nov and 5-Nov-2026 (close ₹673.65 and ₹678.50)', url: 'https://www.nseindia.com/all-reports' },
  scr: { t: 'Screener.in quarterly results (consolidated) and price series', url: 'https://www.screener.in/company/BALRAMCHIN/consolidated/' },
};

// GAM's implied Q2FY27 estimate (the ABB method): the initiation's FY27E less Q1FY27 actual, split on FY26's Q2 share of Q2-Q4.
// Group: revenue (FY26 Q2-Q4 ₹1,670.76 / 1,454 / 1,604 cr), EBITDA (₹120.40 / 201.84 / 284.79 cr, company standalone basis =
// Screener operating profit), PAT (₹53.89 / 113 / 160 cr). Sugar sold: FY27E 110 lakh qtl less Q1's 24.49, on FY26's Q2 share
// of Q2-Q4 sales (30.34 of 75.11); realisation ~₹46.7/kg for Q2-Q4 (initiation, build.sugar._realWhy). Distillery: FY27E
// 24.5 cr BL less Q1's 8.38 on FY26's Q2 share (5.89 of 19.42); realisation the Q2-Q4 average implied by ₹61.5 for the year.
const share = a => a[0] / (a[0] + a[1] + a[2]);
const q1 = { rev: 1636.79, ebitda: 113.92, pat: 44.15, eps: 2.16, sVol: 24.49, sReal: 41.55, sRev: 1225.27, sPbit: 38.76, dVol: 8.38, dReal: 58.86, dRev: 539.62, dPbit: 80.38, plaPbit: -9.85 };
const est = {
  rev: (init.estimates.sales[0] - q1.rev) * share([1670.76, 1454, 1604]),
  ebitda: (init.estimates.ebitda[0] - q1.ebitda) * share([120.40, 201.84, 284.79]),
  pat: (init.estimates.pat[0] - q1.pat) * share([53.89, 113, 160]),
  sVol: (A0.build.sugar.externalSales[0] - q1.sVol) * share([30.34, 100.56 - 25.45 - 30.34 - 21.42, 21.42]), sReal: 46.7,
  dVol: (A0.build.distillery.volume[0] - q1.dVol) * share([5.89, 26.56 - 7.14 - 5.89 - 7.95, 7.95]),
  dReal: (A0.build.distillery.volume[0] * A0.build.distillery.realisation[0] - q1.dVol * q1.dReal) / (A0.build.distillery.volume[0] - q1.dVol),
};
est.eps = est.pat / sh;
const act = { rev: 1876.28, ebitda: 171.40, pbt: 151.56, pat: 102.29, eps: 4.84, sVol: 32.85, sReal: 46.40, sRev: 1578.06, sPbit: 140.75, dVol: 5.11, dReal: 56.47, dRev: 324.59, dPbit: 39.13, plaPbit: -5.58 };
const yy = { rev: 1670.76, ebitda: 120.40, pbt: 79.85, pat: 53.89, eps: 2.67, sVol: 30.34, sReal: 40.53, sRev: 1317.05, sPbit: 52.84, dVol: 5.89, dReal: 61.28, dRev: 405.01, dPbit: 59.36, plaPbit: -1.01 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yy.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yy), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yy.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yy.eps, q: q1.eps, f: 'n2' },
    { k: 'Sugar sold (lakh qtl)', a: act.sVol, e: est.sVol, c: null, y: yy.sVol, q: q1.sVol, f: 'n1' },
    { k: 'Sugar realisation (₹/kg)', a: act.sReal, e: est.sReal, c: null, y: yy.sReal, q: q1.sReal, f: 'n1' },
    { k: 'Distillery sales (cr BL)', a: act.dVol, e: est.dVol, c: null, y: yy.dVol, q: q1.dVol, f: 'n2' },
    { k: 'Distillery realisation (₹/BL)', a: act.dReal, e: est.dReal, c: null, y: yy.dReal, q: q1.dReal, f: 'n1' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1FY27, on FY26's Q2 share of Q2-Q4 (revenue ${r1(share([1670.76, 1454, 1604]) * 100)}%, EBITDA ${r1(share([120.40, 201.84, 284.79]) * 100)}%, PAT ${r1(share([53.89, 113, 160]) * 100)}%); sugar at the ~₹46.7/kg stated for Q2-Q4, distillery at the ₹${r1(est.dReal)}/BL implied for Q2-Q4. EBITDA before other income (company standalone basis; consolidated revenue is the same). PAT consolidated incl. the Auxilo associate; Q2 PAT includes ₹16.95 cr (pre-tax) of forfeited earnest-money deposits. EPS basic as reported. No pre-results consensus was found.`,
  src: [SRC.ppt, SRC.pti, SRC.scr, SRC.pre],
};

// Operating metrics: segment revenue and PBIT, volumes and prices (presentation pp.6-24).
const ch = (a, b) => r1(pc(a, b));
const ops = {
  verticalsHead: 'Segments (₹ cr)', geosHead: 'Volumes and prices', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Sugar revenue', ch(act.sRev, q1.sRev), ch(act.sRev, yy.sRev)], ['Sugar PBIT', ch(act.sPbit, q1.sPbit), ch(act.sPbit, yy.sPbit)], ['Distillery revenue', ch(act.dRev, q1.dRev), ch(act.dRev, yy.dRev)], ['Distillery PBIT', ch(act.dPbit, q1.dPbit), ch(act.dPbit, yy.dPbit)], ['Revenue (consolidated)', ch(act.rev, q1.rev), ch(act.rev, yy.rev)]],
  geos: [['Sugar sold (lakh qtl)', ch(act.sVol, q1.sVol), ch(act.sVol, yy.sVol)], ['Sugar realisation (₹/kg)', ch(act.sReal, q1.sReal), ch(act.sReal, yy.sReal)], ['Distillery sales (cr BL)', ch(act.dVol, q1.dVol), ch(act.dVol, yy.dVol)], ['Distillery realisation (₹/BL)', ch(act.dReal, q1.dReal), ch(act.dReal, yy.dReal)], ['EBITDA (company basis)', ch(act.ebitda, q1.ebitda), ch(act.ebitda, yy.ebitda)]],
  kpis: [
    ['Sugar PBIT (₹ cr)', '140.75', '38.76', `₹${(act.sPbit / act.sVol).toFixed(2)}/kg (Q2FY26 ₹${(yy.sPbit / yy.sVol).toFixed(2)}); off-season fixed costs charged in Q2 (CFO)`],
    ['Sugar stock, 30-Sep (lakh qtl)', '12.82', '45.67 (Jun)', 'Valued at ₹38.74/kg (Sep-25: 18.10 at ₹36.27); a thin stock into the 2026-27 season'],
    ['Distillery PBIT (₹ cr)', '39.13', '80.38', 'Margin 12.1% (14.7% a year ago): ethanol prices unchanged while cane and operating costs rose; less maize run'],
    ['PLA segment loss, PBIT (₹ cr)', '(5.58)', '(9.85)', 'Incl. ₹2.28 cr swap MTM gain (Q1: ₹4.57 cr loss); ~₹2,397 cr spent by 15-Oct of ~₹3,080 cr'],
    ['Other income, standalone (₹ cr)', '33.57', '', 'Q2FY26 ₹8.73 cr; incl. ₹16.95 cr forfeited earnest money and ₹6.50 cr deposit interest'],
    ['Tax rate, standalone (%)', '33.4', '25.8', 'Q2FY26 34.9%: still the old regime (we had assumed 25.17% from FY27)'],
    ['Term loans, 30-Sep (₹ cr)', '1,274', '', 'PLA ₹1,221 cr (₹318 cr drawn in H1); existing business ₹53 cr after ₹44.50 cr repaid'],
    ['ESY 2026-27 ethanol', '₹68.86/BL', '₹71.86/BL', 'Maize price cut ₹3; other feedstocks unchanged; sugar diversion nil; OMC tender 1,100 cr BL'],
    ['Interim dividend (₹/share)', '4.00', '', 'FY26 total ₹3.50; Auxilo Finserve (30.47%) Q2 PAT ₹23.64 cr (₹29.81 cr a year ago)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Vivek Saraogi, Chairman & MD', 'The Company delivered a strong performance during a seasonally weak quarter.', 'ppt'],
  ['Pramod Patwari, CFO', 'During this non-operating quarter, there are certain fixed overheads like depreciation, factory maintenance, which we continue to incur', 'call'],
  ['Vivek Saraogi, Chairman & MD', 'If inventory is down to 16 lakh tons and you want some comfortable inventory level, maybe 2.5 million - 3 million tonnes of imports will be needed.', 'call'],
  ['Vivek Saraogi, Chairman & MD', 'If somebody says average of 60 is dreaming. If you get bearish at 50, below 50, again, I do not think that is reality.', 'call'],
  ['Pramod Patwari, CFO', 'Every INR 10 increase in cane price will result into INR 100 crores of incremental raw material cost.', 'call'],
  ['Pramod Patwari, CFO', 'We are expecting total production to be in the region of around 18 crores - 20 crores litre.', 'call'],
  ['Vivek Saraogi, Chairman & MD', 'Again, new business, patience required, three to six months minimum.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen model), new = this build. EPS on the model's
// post-issue share count, as reported (no adjustment for the H1 one-offs).
const old = init.estimates, oe = OF.eps, ne = F.eps; // engine EPS on the post-issue share count (initiation: as published)
const BO = build(A0), BN = build(AS), S0 = A0.build, S1 = AS.build;
const segE = (X, k) => X.seg[k].adjEbitda;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Sugar EBITDA (₹ cr)', old: segE(OF, 'sugar'), neu: segE(F, 'sugar'), f: 'n0' },
    { k: 'Distillery EBITDA (₹ cr)', old: segE(OF, 'dist'), neu: segE(F, 'dist'), f: 'n0' },
    { k: 'PAT, reported (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS, reported (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Sugar realisation (₹/kg)', S0.sugar.realisation, S1.sugar.realisation],
    ['Cane price, year average (₹/qtl)', S0.sugar.caneW, S1.sugar.caneW],
    ['Sugar EBITDA per kg (₹)', BO.sugar.map(s => r1(s.perKg)), BN.sugar.map(s => r1(s.perKg))],
    ['Cane crushed (lakh qtl)', S0.sugar.crush, S1.sugar.crush],
    ['Sugar sold outside (lakh qtl)', S0.sugar.externalSales, S1.sugar.externalSales],
    ['Distillery volume (cr BL)', S0.distillery.volume, S1.distillery.volume],
    ['Distillery EBITDA per litre (₹)', S0.distillery.ebitdaPerBl, S1.distillery.ebitdaPerBl],
    ['PLA output (\'000 t)', S0.pla.tonnes.map(t => t / 1000), S1.pla.tonnes.map(t => t / 1000)],
    ['Tax rate (%)', A0.taxRate, AS.taxRate],
  ],
};

const BM = V.blend.methods, ev = BM.find(m => m.key === 'ev'), pe = BM.find(m => m.key === 'pe'), dcf = BM.find(m => m.key === 'dcf');
const evOld = O.forecast.dcf.blend.methods.find(m => m.key === 'ev');
const dE = i => pc(F.ebitda[i], old.ebitda[i]), dP = i => pc(ne[i], oe[i]), ndSep28 = -(F.treasury[1] + F.treasury[2]) / 2;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const kgO = BO.sugar.map(s => r1(s.perKg).toFixed(1)), kgN = BN.sugar.map(s => r1(s.perKg).toFixed(1));
const valuation = {
  rows: [
    ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less Sep-28E net debt ₹${n0(ndSep28)} cr`, Math.round(ev.value)],
    ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%, net debt at Mar-27`, Math.round(dcf.value)],
  ],
  text: `We keep the method and the multiples: 17.5x EV/EBITDA on Sep-28E (half FY28E, half FY29E), derived at initiation from Balrampur's own 13.3x median one-year-forward EV/EBITDA since Apr-2021 times the sugar peers' five-year re-rating (+33.3%); bull 19.5x, bear 15x. Five weeks on, nothing rolls forward. Sep-28E EBITDA is ₹${n0(ev.metric)} cr (was ₹${n0(evOld.metric)} cr): FY28E is higher, FY29E lower. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 5-Nov-2026 close of ₹${CLOSE.toFixed(2)}. The stock rose ${Math.abs(pc(PREV_CLOSE, PRE_RESULT)).toFixed(1)}% on results day (₹${PRE_RESULT.toFixed(2)} to ₹${PREV_CLOSE.toFixed(2)}) and ${Math.abs(pc(CLOSE, PREV_CLOSE)).toFixed(1)}% on 5-Nov.`,
  scen: [['Bear', SC.bear.tp, '15x: imports and a normal 2027-28 crop take sugar to ₹43-44/kg by FY28, cane ₹435-455; PLA slow at 10-15% margins'], ['Base', V.tp, '17.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '19.5x: sugar above ₹50/kg through FY28 with cane at ₹435; PLA ~85% by FY29 at 30%+ margins']],
};
const risks = [
  'Cane price: UP had not set the 2026-27 SAP by 5-Nov; we assume ₹435 (+₹35). Each ₹10 a quintal is ~₹100 cr of cost (CFO), ~₹3.2 of EPS.',
  `Sugar price: imports of 2.5-3.5 MT (CMD), a bigger duty-free window or stock limits could cap prices. Each ₹1/kg is ~₹${n0(BN.sugar[1].vol)} cr of FY28E EBITDA.`,
  'Ethanol: grain allocation in the OMC tender, maize costs after the ₹3 price cut, no price rise for cane routes in three years.',
  'PLA: yields and customer approvals (six months, management says); Chinese PLA prices; the capital subsidy needs 40% utilisation in year one, 75% after.',
  'Upside risks: a move to the 25.17% tax regime (EPS +~10%); sugar diversion to ethanol allowed again, lifting distillery volumes.',
];
const view = [
  `The quarter confirms the initiation's view that FY27 belongs to sugar. Realisation rose 14.5% YoY to ₹46.40/kg and volume 8.3%, so sugar PBIT rose 166% to ₹140.75 cr in a quarter with no crushing. The distillery went the other way (volume −13% with less maize run, realisation −8%, PBIT −34%): ethanol prices are frozen while costs rise. Group EBITDA (₹171 cr) was ${Math.abs(Math.round(pc(act.ebitda, est.ebitda)))}% below our path (~5% less sugar sold, weaker distillery); PAT (₹102 cr) beat by ${Math.round(pc(act.pat, est.pat))}% only on ₹16.95 cr of forfeited deposits, deposit interest and lower finance cost.`,
  `What changed is the price outlook. UP ex-mill sugar was ₹54.5-55.5/kg on 4-Nov, against ₹48-49 in mid-August, and the CMD sees a 15-20 lakh t stock drawdown in 2026-27 that needs 2.5-3.5 MT of imports. We raise realisation to ₹${S1.sugar.realisation.join(' / ')} a kg for FY27-29E (was ₹${S0.sugar.realisation.join(' / ')}) and the 2026-27 cane price to ₹435 (was ₹425), as an election-year SAP is still to come. Sugar EBITDA per kg becomes ₹${kgN.join(' / ')} (was ₹${kgO.join(' / ')}), on a crush ~5% smaller (2% less cane, a later start).`,
  `Three offsets. Tax: Q2's 33.4% standalone rate shows Balrampur is still on the old regime, so we model 31-32% (was 26%), 7-8% off EPS. Ethanol: 18-20 cr litres for ESY 2026-27 and a ₹3 cut in the maize price take distillery EBITDA to ₹${segE(F, 'dist').map(n0).join(' / ')} cr (was ₹${segE(OF, 'dist').map(n0).join(' / ')} cr). PLA: commissioning at end-November with six months of trials; we cut FY27-28E output. Net: EBITDA ${sg(dE(0))} / ${sg(dE(1))} / ${sg(dE(2))} and EPS ${sg(dP(0))} / ${sg(dP(1))} / ${sg(dP(2))} for FY27-29E.`,
  `The earnings path is now more front-loaded: FY28E EPS ₹${ne[1].toFixed(1)} is the peak and FY29E falls ${Math.abs(Math.round(pc(ne[2], ne[1])))}% to ₹${ne[2].toFixed(1)} as sugar margins return to ~₹5.4/kg. Hence the target barely moves (Sep-28E EBITDA ${sg1(pc(ev.metric, evOld.metric))}). The case still rests on PLA reaching scale by FY29 (EBITDA ₹${n0(segE(F, "pla")[2])} cr, from ₹${n0(segE(F, "pla")[1])} cr in FY28E); the sugar windfall funds it.`,
];
const takeaways = [
  `Revenue ₹${n0(act.rev)} cr (+${Math.round(pc(act.rev, yy.rev))}% YoY), EBITDA ₹${n0(act.ebitda)} cr (+${Math.round(pc(act.ebitda, yy.ebitda))}% YoY, margin ${r1(mg(act))}%): ${Math.abs(Math.round(pc(act.rev, est.rev)))}-${Math.abs(Math.round(pc(act.ebitda, est.ebitda)))}% below our path. PAT ₹${n0(act.pat)} cr (+${Math.round(pc(act.pat, yy.pat))}% YoY) beat our ₹${n0(est.pat)} cr on ₹16.95 cr of forfeited deposits and lower interest. No pre-results consensus was found.`,
  'Sugar carried the quarter: 32.85 lakh qtl at ₹46.40/kg (+14.5% YoY), PBIT ₹140.75 cr (+166%). Distillery PBIT fell 34% to ₹39.13 cr on 5.11 cr BL at ₹56.47. Sugar stock is only 12.82 lakh qtl into the new season.',
  'Outlook: UP ex-mill sugar ₹54.5-55.5/kg on 4-Nov; the CMD sees 2.5-3.5 MT of imports needed; SAP not yet set; ethanol 18-20 cr litres in ESY 2026-27, maize price cut ₹3/BL; PLA commissioning at end-November, "patience required".',
  `What changed: higher sugar prices and cane cost, tax 31-32% (still the old regime; was 26%), lower distillery and PLA. EPS ${sg(dP(0))} / ${sg(dP(1))} / ${sg(dP(2))} for FY27-29E; 17.5x Sep-28E EV/EBITDA unchanged; target ₹${n0(V.tp)}.`,
];

const out = {
  symbol: 'BALRAMCHIN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Sugar prices carry Q2; higher tax, thinner ethanol and a slower PLA start absorb most of the windfall. Target ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `Sugar beat, distillery missed: EBITDA ${Math.abs(Math.round(pc(act.ebitda, est.ebitda)))}% below our path, PAT ${Math.round(pc(act.pat, est.pat))}% above it on one-offs. We raise FY27-28E EPS by ${Math.round(dP(0))}% and ${Math.round(dP(1))}%, cut FY29E by ${Math.abs(Math.round(dP(2)))}% and lift the target ${Math.abs(pc(V.tp, prev.tp)).toFixed(1)}% to ₹${n0(V.tp)}; at ₹${CLOSE.toFixed(2)} the stock offers ${Math.round(upside)}% upside: ${rating}.`,
  takeaways, results, ops, quotes, view, valuation, risks, estimates,
  keyFinNote: 'FY26 EPS pro forma on the 21.13 cr post-issue shares (reported ₹18.74); FY27E includes ₹23 cr of H1 one-off other income (forfeited deposits, FX gains).',
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and investor presentation, the CMD\'s statement (PTI), the earnings call held at 12:00 IST on 5-Nov-2026, the UP ex-mill sugar quote of 4-Nov (chinimandi), and the NSE closing price of 5-Nov. No pre-results consensus was found and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BALRAMCHIN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} sugar ${est.sVol.toFixed(2)} @${est.sReal} dist ${est.dVol.toFixed(2)} @${est.dReal.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
