// Aditya Birla Capital Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results,
// released after market hours with the call the same evening).
// Writes data/raw/ABCAPITAL/research/updates/Q2FY27.json, read by public/update.html.
// The lender engine models the STANDALONE company (NBFC with subsidiaries at cost); the target is a sum of the
// parts carried as an implied multiple of standalone Sep-28E book (as at initiation, ABCAPITAL.sotp.js). This
// script recomputes the SOTP on the update-date closes of the listed stakes and the revised subsidiary paths in
// assumptions.json; if the implied multiples move it writes them and asks for a rebuild (run it twice).
// Usage: node src/model.js ABCAPITAL && node tools/authoring/ABCAPITAL.update-Q2FY27.js
//        (if it says "rebuild": node src/model.js ABCAPITAL && node tools/authoring/ABCAPITAL.update-Q2FY27.js)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ABCAPITAL', 'research');
const AF = path.join(RD, 'assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABCAPITAL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(AF, 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const D = JSON.parse(fs.readFileSync(path.join(RD, 'deep.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`ABCAPITAL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;

// ---- Sum of the parts at the 2-Nov-2026 closes (same conventions as ABCAPITAL.ctx.js) -------------------
// Closes from Screener.in's daily price series (fetched 22-Dec-2026; points for 2-Nov-2026).
const CLOSE = { ABCAPITAL: 378.3, ABSLAMC: 815.55, BIRLAMONEY: 106.81 };
const S = AS.sotp, sep = (a, i0) => (a[i0] + a[i0 + 1]) / 2, sharesNow = F.sharesOut[0];
const HF = S.hfc, hAum = [HF.aum.FY26, HF.aum.FY27E, HF.aum.FY28E, HF.aum.FY29E];
const hPat = [647, ...[0, 1, 2].map(i => HF.roa[i] / 100 * (hAum[i] + hAum[i + 1]) / 2)];
const hBook = [HF.bookFY26]; [0, 1, 2].forEach(i => hBook.push(hBook[i] + hPat[i + 1] + (i === 0 ? HF.advent : 0)));
const L = S.life, ev = [L.evFY26]; [0, 1, 2].forEach(i => ev.push(ev[i] * (1 + L.roev[i] / 100) + L.capital[i]));
const HE = S.health, gwp = [HE.gwp.FY26, HE.gwp.FY27E, HE.gwp.FY28E, HE.gwp.FY29E];
const inv = ['FY26', 'FY27E', 'FY28E', 'FY29E'].map(k => S.nbfc.investmentsAtCost[k]);
const amcMcap = D.holdcoHistory.amcShares * CLOSE.ABSLAMC, moneyValue = S.money.stake / 100 * S.money.shares * CLOSE.BIRLAMONEY;
function sotp(k) {
  const nw = k === 'base' ? F.netWorth : SC[k].bvps.map((x, i) => x * F.sharesOut[i]);
  const nb = [0, 1, 2].map(i => nw[i] - inv[i + 1]), mult = x => x[k] ?? x.base;
  const parts = [
    { key: 'nbfc', name: 'Lending (NBFC)', basis: `${mult(S.nbfc.multiple)}x Sep-28E book ₹${n0(sep(nb, 1))} cr`, metric: sep(nb, 1), mult: mult(S.nbfc.multiple), stake: 100 },
    { key: 'hfc', name: 'Housing finance (85.5%)', basis: `${mult(HF.multiple)}x Sep-28E book`, metric: sep(hBook.slice(1), 1), mult: mult(HF.multiple), stake: HF.stake },
    { key: 'amc', name: 'ABSLAMC (44.9%, listed)', basis: `Market value at ₹${CLOSE.ABSLAMC} (2-Nov-2026)`, metric: amcMcap, mult: 1, stake: S.amc.stake },
    { key: 'life', name: 'Life insurance (51%)', basis: `${mult(L.multiple)}x Mar-27E EV`, metric: ev[1], mult: mult(L.multiple), stake: L.stake },
    { key: 'health', name: 'Health insurance (45.9%)', basis: `${mult(HE.multiple)}x FY27E GWP ₹${n0(gwp[1])} cr`, metric: gwp[1], mult: mult(HE.multiple), stake: HE.stake },
    { key: 'money', name: 'AB Money (listed) + ARC', basis: 'Market value; ARC at book', metric: moneyValue + S.others.valueCr, mult: 1, stake: 100 },
  ];
  parts.forEach(p => { p.value = p.metric * p.mult * p.stake / 100; p.perShare = p.value / sharesNow; });
  const gross = parts.reduce((s, p) => s + p.value, 0), disc = S.holdco[k] ?? S.holdco.base, perShare = gross * (1 - disc / 100) / sharesNow;
  const bv28 = sep(k === 'base' ? F.bvps : SC[k].bvps, 1);
  return { parts, gross, disc, perShare, implied: perShare / bv28 };
}
const SOTP = { base: sotp('base'), bull: sotp('bull'), bear: sotp('bear') };
const prim = AS.valuation.blend.methods.find(m => m.role === 'primary');
const want = Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, Math.round(SOTP[k].implied * 10000) / 10000]));
if (['base', 'bull', 'bear'].some(k => prim.multiple[k] !== want[k])) {
  prim.multiple = want;
  prim.why = 'SOTP value per share expressed as a multiple of standalone Sep-28E book: NBFC on P/B, ABHFL on P/B, AMC stake at market (2-Nov-2026 close), ABSLI on P/EV, ABHI on P/GWP, less the holding discount. Set by tools/authoring/ABCAPITAL.update-Q2FY27.js.';
  fs.writeFileSync(AF, JSON.stringify(AS, null, 1));
  console.log(`ABCAPITAL Q2FY27: implied multiples updated ${JSON.stringify(want)}; rebuild (node src/model.js ABCAPITAL) and run this script again.`);
  process.exit(0);
}

// ---- Consolidated rebuild (owners' basis), as in ABCAPITAL.ctx.js --------------------------------------
const t = AS.taxRate[0] / 100, div = [0, 1, 2].map(i => S.amc.dps * Math.pow(1.1, i + 1) * S.amc.shares);
const hfcShareYr = [HF.stake / 100 + (1 - HF.stake / 100) * (16 / 365), HF.stake / 100, HF.stake / 100];
const CONS = [0, 1, 2].map(i => {
  const parts = { nbfc: F.pat[i] - div[i] * (1 - t), hfc: hfcShareYr[i] * hPat[i + 1], amc: S.amc.stake / 100 * S.amc.pat[M.forecast.F.years[i]], life: L.stake / 100 * L.pat[F.years[i]], health: HE.stake / 100 * HE.pat[F.years[i]], others: S.others.pat[F.years[i]] };
  const pat = Object.values(parts).reduce((s, x) => s + x, 0);
  return { pat, eps: pat / F.sharesOut[i] };
});
// Initiation (30-Sep-2026) consolidated path and lender lines, from the initiation build (ABCAPITAL.ctx.js output).
const OLD = { consPat: [5220, 6354, 7807], consEps: [19.12, 23.28, 28.6], nii: [8977, 11039, 13468], ppop: [7250, 8676, 10561],
  aum: [199895, 245871, 297504], creditCost: [1.0, 1.05, 1.1], roa: [2.16, 2.03, 1.99], roe: [12.67, 12.28, 12.91] };

// ---- Sources (all public by the 2-Nov-2026 close) -----------------------------------------------------
const SRC = {
  pr: { t: 'ABCL Q2FY27 press release, 30-Oct-2026 (adityabirla.com)', url: 'https://www.adityabirla.com/media/press-releases/aditya-birla-capital-q2-fy27-results-strong-earnings-growth-with-robust-asset-quality/' },
  call: { t: 'ABCL Q2FY27 earnings call, 30-Oct-2026 (transcript on adityabirlacapital.com)', url: 'https://www.adityabirlacapital.com/-/media/ABCL/pdf/Quarterly-Results/Earnings-Call-Transcript----Q2-FY27.webp?extension=webp' },
  ppt: { t: 'ABCL Q2FY27 investor presentation (NBFC slides) as reported by multibagg.ai, 30-Oct-2026', url: 'https://www.multibagg.ai/market-pulse/articles/aditya-birla-capital-nbfc-growth-ppt-cmvuuacpw002x2klzlxzxpkk6' },
  scr: { t: 'Screener.in quarterly results (standalone and consolidated) and daily closes', url: 'https://www.screener.in/company/ABCAPITAL/' },
};

// ---- Q2FY27 actual vs the initiation path ------------------------------------------------------------
// GAM est. = the path implied by the initiation (30-Sep-2026): NBFC AUM from Q1's ₹1,67,456 cr to FY27E ₹1,99,895 cr
// at an even +6.1% a quarter (₹1,77,640 cr in Q2); standalone lines = the FY27E ratio to average AUM (yield 11.3%,
// interest expense 6.31%, opex 1.95%, credit cost 1.00%) on Q2 average AUM, fees 0.80%, plus the AMC dividend
// (₹342 cr FY27E, received in Q2), other income ₹25 cr, tax 25.2%. Consolidated PAT: FY27E ₹5,220 cr less Q1's
// ₹1,175 cr, spread evenly over Q2-Q4.
const est = { aum: 167456 * Math.pow(199895 / 167456, 1 / 3) };
const avgQ = (167456 + est.aum) / 2, rq = (x, i = 0) => x[i] / 179906 * avgQ / 4; // 179,906 = initiation FY27E avg AUM
est.rev = rq([20329]) + 0.008 * avgQ / 4 + 342; est.int = rq([11352]); est.opex = rq([3508]); est.prov = rq([1799]);
est.pbt = est.rev - est.int - est.opex - est.prov + 25; est.pat = est.pbt * (1 - 0.252); est.eps = est.pat / 273.2; est.cons = (5220 - 1175) / 3;
const act = { rev: 5493, int: 2736, opex: 1104 + 41 - 378, prov: 378, pbt: 1660, pat: 1237, eps: 4.52, cons: 1288, aum: 176557, hfc: 57373 };
const q2fy26 = { rev: 4507, int: 2208, pbt: 1227, pat: 916, eps: 3.51, cons: 1288 / 1.38, aum: 139585, hfc: 57373 / 1.5, prov: 379 };
const q1 = { rev: 4990, int: 2645, pbt: 1177, pat: 893, eps: 3.27, cons: 1175, aum: 167456, hfc: 51833 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Consolidated PAT (₹ cr)', a: act.cons, e: est.cons, c: null, y: q2fy26.cons, q: q1.cons, f: 'n0' },
    { k: 'NBFC AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Housing finance AUM (₹ cr)', a: act.hfc, e: 51833 * Math.pow(66000 / 51833, 1 / 3), c: null, y: q2fy26.hfc, q: q1.hfc, f: 'n0' },
    { k: 'Standalone total income (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Interest expense (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'NIM incl. fees, NBFC (%)', a: 6.0, e: 6.07, c: null, y: 6.06, q: 6.07, f: 'pct', bp: true, note: 'GAM: flat on Q1' },
    { k: 'Credit cost, NBFC (%)', a: 0.92, e: 1.0, c: null, y: 1.16, q: 1.03, f: 'n2', bp: true },
    { k: 'Gross stage 3, NBFC (%)', a: 1.28, e: null, c: null, y: 1.68, q: 1.3, f: 'n2', bp: true },
    { k: 'Standalone PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Standalone PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'Standalone EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: NBFC AUM +6.1% a quarter to FY27E, FY27E yield 11.3%, interest cost, opex 1.95% and credit cost 1.00% of average AUM, AMC dividend ₹342 cr in Q2 (actual ~₹311 cr), tax 25.2%; consolidated PAT = FY27E less Q1, evenly over Q2-Q4; HFC AUM +8.4% a quarter to FY27E ₹66,000 cr. Q2FY26 consolidated PAT as implied by the reported +38% growth. Standalone PBT includes the AMC dividend (NBFC segment PBT ₹1,352 cr, +41% YoY). No dated pre-results consensus found.`,
  src: [SRC.pr, SRC.ppt, SRC.scr],
};

const ops = {
  // The page labels these columns "QoQ CC / YoY CC" (built for IT services); here they are growth in ₹ terms.
  verticals: [['NBFC AUM (₹1,76,557 cr)', 5.4, 26.5], ['Business loans: secured', null, 26], ['Business loans: unsecured', null, 53], ['Personal & consumer', null, 37], ['Corporate & mid-market', null, 15], ['NBFC disbursements', 16.5, 12.4]],
  geos: [['Housing finance AUM', 10.7, 50], ['HFC disbursements', 19, 55], ['AMC MF QAAUM', null, 4], ['Life: individual FYP (H1)', null, 25], ['Life: group NBP (H1)', null, 90], ['Health GWP (H1)', null, 48]],
  kpis: [
    ['NBFC NIM incl. fees (%)', '6.00', '6.07', 'Mix gains offset by +11bp incremental borrowing cost'],
    ['NBFC opex / AUM (%)', '1.84', '1.95', '−11bp QoQ, −19bp YoY despite gold-loan branches'],
    ['NBFC credit cost (%)', '0.92', '1.03', 'Seven-year low; PCR 48.4%'],
    ['NBFC GS2 / GS3 (%)', '1.03 / 1.28', '1.13 / 1.30', 'GS2+3 2.31% (Q2FY26 3.03%)'],
    ['NBFC ROA (%) / PAT (₹ cr)', '2.45 / 1,008', '2.39 / 927', 'PAT +41% YoY; guided ~2.5% by Q4FY27'],
    ['HFC ROA (%) / PAT (₹ cr)', '2.12 / 261', '2.12 / n.d.', 'PAT +73% YoY; GS2+3 0.65%'],
    ['Life net VNB margin, H1 (%)', '16.1', '15.1 (Q1)', 'VNB ₹424 cr (+78%); solvency 190%'],
    ['Health combined ratio (%)', '107', '106 (Q1)', 'H1 IFRS profit ₹46 cr; FY27 aim was 100%'],
    ['AMC PAT (₹ cr)', '221', 'n.d.', 'Below Q2FY26 (~₹241 cr); equity QAAUM +9% YoY'],
    ['Gold loans', '₹200 cr AUM', 'launched Aug-26', '70 branches; 200-300 by Mar-27, 1,000+ in three years'],
  ],
  src: [SRC.pr, SRC.ppt, SRC.call, { t: 'Segment growth columns are in ₹ terms (not constant currency)' }],
};

const quotes = [
  ['Rakesh Singh, CEO, NBFC (ABFL)', 'Our Credit cost is now sub 1% at 92 bps, which would be our best in last 7 years and this has been an outcome of disciplined risk and cohort corrections we have undertaken over last few years.'],
  ['Rakesh Singh, CEO, NBFC (ABFL)', 'Whatever benefit which we saw was mitigated by the increase in cost of funds and all of that. So that\'s the reason we didn\'t see any expansion in margin.'],
  ['Rakesh Singh, CEO, NBFC (ABFL)', 'And margins will come over a period. See, again, we are not in a hurry to onboard high-risk customers to improve the margin.'],
  ['Rakesh Singh, CEO, NBFC (ABFL)', 'Between quarter 1 and quarter 2, it went up by 11 basis points. In quarter 3, if it continues, we are expecting another 5-10 basis points.'],
  ['Rakesh Singh, CEO, NBFC (ABFL)', 'As we had guided, we are almost there at 2.5%, and we want to sustain this over the coming quarters as well.'],
  ['Vishakha Mulye, MD & CEO', 'Despite volatile market conditions and uncertainties in operating environment, our asset quality across both lending businesses remains best-in class.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// ---- Change in estimates ---------------------------------------------------------------------------------
const init = H.events.find(e => e.type === 'initiation'), old = init.estimates;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Total income, standalone (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: OLD.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision profit (₹ cr)', old: OLD.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT, standalone (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS, standalone (₹)', old: old.eps, neu: F.eps, f: 'n1' },
    { k: 'PAT, consolidated (₹ cr)', old: OLD.consPat, neu: CONS.map(c => c.pat), f: 'n0' },
    { k: 'EPS, consolidated (₹)', old: OLD.consEps, neu: CONS.map(c => c.eps), f: 'n1' },
  ],
  drivers: [
    ['NBFC AUM growth (%)', [25, 23, 21], F.aumGrowth],
    ['Credit cost (% of avg AUM)', OLD.creditCost, F.creditCost],
    ['Standalone ROE (%)', OLD.roe, F.roe],
    ['HFC AUM (₹ 000 cr)', [66, 86, 108], hAum.slice(1).map(v => v / 1000)],
  ],
};

const SB = SOTP.base, rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const jpb = V.blend.methods.find(m => m.key === 'jpb'), ri = V.blend.methods.find(m => m.key === 'ri');
const tpChg = (V.tp / prev.tp - 1) * 100;
const out = {
  symbol: 'ABCAPITAL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Lending firing on all cylinders; the AMC and health insurer drag. Target ₹' + n0(V.tp) + ', ' + rating + ' retained',
  verdict: `A lending beat, a group miss: standalone PAT ₹${n0(act.pat)} cr was ${pc1((act.pat / est.pat - 1) * 100)} vs our path on lower credit cost and opex, but consolidated PAT ₹${n0(act.cons)} cr was ${pc1((act.cons / est.cons - 1) * 100)} vs our path as the AMC and health insurer earned less. We raise standalone FY27-29E EPS ${pc1((F.eps[0] / old.eps[0] - 1) * 100)} / ${pc1((F.eps[1] / old.eps[1] - 1) * 100)} / ${pc1((F.eps[2] / old.eps[2] - 1) * 100)}; the SOTP target is ₹${n0(V.tp)} (was ₹${n0(prev.tp)}; ₹${SB.perShare.toFixed(1)} before rounding vs ₹402.4): more lending value offsets an AMC stake 18% cheaper. At ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: ${rating}.`,
  takeaways: [
    `NBFC: AUM ₹1,76,557 cr (+26.5% YoY, +5.4% QoQ; our path +6.1%), disbursements +17% QoQ; PBT ₹1,352 cr (+41%), ROA 2.45% (Q1 2.39%). Credit cost 0.92% (our 1.00%) and opex 1.84% of AUM did the work; NIM incl. fees slipped 7bp to 6.00% as funding costs rose.`,
    `Group: consolidated PAT ₹1,288 cr (+38% YoY, +10% QoQ) vs our ~₹1,350 cr path. HFC PAT +73% (AUM +50%), life VNB margin 16.1% in H1 (+447bp); but AMC PAT ₹221 cr fell YoY and the health insurer's combined ratio is 107% (aim 100%), H1 profit only ₹46 cr.`,
    'Rates: ABCL raised its benchmark lending rate 25bp from 26-Oct-2026 on the ~70% floating book; management expects another 5-10bp rise in borrowing cost in Q3 and says margin expansion is "a few more quarters" away; ROA ~2.5% guided to be sustained.',
    `What changed: lower credit cost (FY27E 0.95%) and opex, slightly slower FY27E AUM growth (24%), higher HFC growth; cuts to AMC and health profits. The SOTP falls on the AMC share price (₹815.55 vs ₹995.30 at initiation), not on the lending view. Method, multiples and the 17% holding discount unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that ABCL is a better-run conglomerate whose discount had mostly closed: a HOLD on a fair SOTP. Q2 strengthens the lending half of that case. NBFC ROA reached 2.45%, two quarters ahead of the 2.5% "by Q4" guidance, with the best credit cost in seven years and GS2+3 down to 2.31%. The HFC is compounding at 50% with ROA above 2%. We cut NBFC credit cost to 0.95% for FY27E and opex by 5-7bp a year; standalone EPS rises 2-4%.',
    'Margins did not expand, and the rate cycle has turned: the repo hike lifts borrowing cost 11bp in Q2 and 5-10bp more in Q3. ABCL passed on 25bp from 26-Oct-2026 to the ~70% floating book, so we raise both cost of funds (+10-15bp) and yields (+5bp FY27E, +15-20bp FY28-29E); the spread is roughly unchanged. We trim FY27E AUM growth to 24% (H2 needs +12%, vs +15% in H2FY26) because management is choosing risk over growth in unsecured loans.',
    `The non-lending businesses are where the quarter disappointed. The AMC is losing momentum (PAT down YoY, QAAUM +4%) and its share price fell 18% since 30-Sep; we cut its PAT path ~10%. The health insurer grows fast (H1 GWP +48%) but at a 107% combined ratio; we cut its profit path. Consolidated FY27E PAT moves to ₹${n0(CONS[0].pat)} cr (was ₹5,220 cr). Net, the SOTP is little changed (₹${SB.perShare.toFixed(1)} vs ₹402.4): stronger lending book value offsets lower AMC value.`,
  ],
  valuation: {
    rows: [
      ...SB.parts.map(p => [p.name, p.basis, Math.round(p.perShare)]),
      ['Less holding discount', `${SB.disc}% of gross value (ABCL's own history)`, -Math.round(SB.gross * SB.disc / 100 / sharesNow)],
      ['SOTP (target)', `= ${V.blend.methods.find(m => m.key === 'pb').mult.toFixed(2)}x standalone Sep-28E book`, Math.round(SB.perShare)],
      ['Justified P/B (cross-check)', 'Standalone, subsidiaries at cost: a floor', Math.round(jpb.value)],
      ['Residual income (cross-check)', 'Standalone, subsidiaries at cost: a floor', Math.round(ri.value)],
    ],
    text: `Method and multiples unchanged (NBFC 2.4x, HFC 1.8x Sep-28E book; life 1.4x EV; health 1.0x GWP; AMC and AB Money at market; 17% holding discount derived at initiation from ABCL's own history). The listed stakes are marked to the 2-Nov-2026 close. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}; the stock rose 2.4% on 2-Nov after closing at ₹369.45 on results day.`,
    scen: [['Bear', SC.bear.tp, 'Unsecured/MSME credit turns, AUM ~17%, credit cost ~1.5%, insurers de-rate, discount 20%'], ['Base', V.tp, 'SOTP as above, 17% discount'], ['Bull', SC.bull.tp, 'NBFC ~26% growth, margins widen, ABHFL ₹1 lakh cr, ABSLI >20% margin, discount 11%']],
  },
  risks: [
    'Rate cycle: further repo hikes raise borrowing costs faster than the floating book reprices; 43% of borrowings are fixed.',
    'Credit: inflation and higher rates hit unsecured business and personal loans (+53% / +37% YoY), the fastest-growing books.',
    'Health insurance: the combined ratio stays above 105% and the business needs more capital.',
    `AMC: equity market share and market levels drive ~₹${Math.round(SB.parts.find(p => p.key === 'amc').perShare)} a share of the SOTP; a further fall cuts the target.`,
    'IRDAI caps on loan-linked insurance commissions and bancassurance changes; holding discount widening back to its long-run median.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, press release, investor presentation and earnings call (held 30-Oct-2026; the transcript was posted later), and the 2-Nov-2026 closing prices (Screener.in). Standalone figures are the lender model\'s basis; consolidated PAT is rebuilt from the subsidiaries. Key financials below are standalone: "EBITDA" = pre-provision profit; the FY26 one-off footnote of the page template does not apply to ABCL.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ABCAPITAL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%, bull ${out.bull} bear ${out.bear}; SOTP ₹${SB.perShare.toFixed(1)}; est standalone PAT ${Math.round(est.pat)} vs act ${act.pat}; est cons ${Math.round(est.cons)} vs act ${act.cons}; cons FY27-29E ${CONS.map(c => Math.round(c.pat)).join('/')}`);
