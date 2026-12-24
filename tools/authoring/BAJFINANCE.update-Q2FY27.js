// Bajaj Finance Q2FY27 results update (dated 21-Oct-2026: results and call on Monday 19-Oct-2026 after market;
// 20-Oct-2026 was an exchange holiday (Dussehra), so 21-Oct is the next trading day).
// Writes data/raw/BAJFINANCE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/BAJFINANCE.json; the old (initiation) figures from the frozen initiation model
// public/frozen/BAJFINANCE.json and history.json events[0].
// Usage: node src/model.js BAJFINANCE && node tools/authoring/BAJFINANCE.update-Q2FY27.js && node src/model.js BAJFINANCE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'BAJFINANCE';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-21';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  ppt: { t: 'Bajaj Finance Q2FY27 investor presentation and results, 19-Oct-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/corporates/ann.html?scrip=500034' },
  call: { t: 'Bajaj Finance Q2FY27 earnings call, 19-Oct-2026 18:00 IST (transcript filed with BSE/NSE)', url: 'https://www.aboutbajajfinserv.com/finance-investor-relations-financial-information' },
  q1: { t: 'Bajaj Finance Q1FY27 investor presentation, 30-Jul-2026 (previous-quarter figures)', url: 'https://www.aboutbajajfinserv.com/finance-investor-relations-financial-information' },
  news: { t: 'Kotak Neo news, "Bajaj Finance Q2 FY27 Results: Consolidated Profit Rises 29% To ₹6,367 Crore" (19-Oct-2026)', url: 'https://www.kotakneo.com/news/stocks/bajaj-finance-share-price-and-q2-fy-27-results/' },
  scr: { t: 'Screener.in (share price, consolidated)', url: 'https://www.screener.in/company/BAJFINANCE/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E ratios to average AUM (frozen model) applied to the quarter.
// AUM path: Q1 actual ₹5,46,944 cr compounding evenly to the initiation's FY27E ₹6,32,369 cr (+4.95% a quarter).
// NII, non-interest income, opex and provisions = FY27E ratio to average AUM ÷ 4 on Q2 average AUM; tax 25.2%;
// associates ₹4 cr as in Q1; EPS after a quarter of FY27E minorities on 622 cr shares.
const q1 = { aum: 546944, nii: 12571, oth: 2653, nti: 15224, opex: 5086, ppop: 10137, prov: 1994, pbt: 8149, pat: 6081, eps: 9.62, gnpa: 0.96, nnpa: 0.39, cc: 1.54, cof: 7.40, roe: 20.4, avg: (509975 + 546944) / 2 };
const q2fy26 = { aum: 462261, nii: 10785, oth: 2197, nti: 12982, opex: 4297, ppop: 8685, prov: 2080, pbt: 6608, pat: 4948, eps: 7.85, gnpa: 1.24, nnpa: 0.60, cc: 1.88, roe: 19.1, avg: (441450 + 462261) / 2 };
const act = { aum: 584624, nii: 13335, oth: 2639, nti: 15974, opex: 5275, ppop: 10699, prov: 2166, pbt: 8537, pat: 6367, eps: 10.07, gnpa: 1.06, nnpa: 0.42, cc: 1.56, cof: 7.31, roe: 20.6 };
act.avg = (q1.aum + act.aum) / 2;
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const est = { aum: q1.aum * g };
est.avg = (q1.aum + est.aum) / 2;
const ratio = k => F0[k][0] / F0.avgAum[0] / 4;
est.nii = est.avg * ratio('nii'); est.oth = est.avg * ratio('feeIncome'); est.nti = est.nii + est.oth;
est.opex = est.avg * ratio('opex'); est.ppop = est.nti - est.opex; est.prov = est.avg * ratio('provisions');
est.pbt = est.ppop - est.prov + 4; est.pat = est.pbt * (1 - 0.252); est.eps = (est.pat - F0.minority[0] / 4) / F0.sharesOut[0];
est.cc = F0.creditCost[0] * F0.aum[0] / (F0.aum[0] * 0.98); // 1.50% of AUM ≈ 1.53% of AUF (AUF ~98% of AUM)
const nim = o => o.nii * 4 / o.avg * 100, ci = o => o.opex / o.nti * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. AUM, annualised (%)', a: nim(act), e: nim(est), c: null, y: nim(q2fy26), q: nim(q1), f: 'n2', bp: true },
    { k: 'Non-interest income (₹ cr)', a: act.oth, e: est.oth, c: null, y: q2fy26.oth, q: q1.oth, f: 'n0' },
    { k: 'Net total income (₹ cr)', a: act.nti, e: est.nti, c: null, y: q2fy26.nti, q: q1.nti, f: 'n0' },
    { k: 'Opex / NTI (%)', a: ci(act), e: ci(est), c: null, y: ci(q2fy26), q: ci(q1), f: 'pct', bp: true },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Loan losses & provisions (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUF (ann.)', a: act.cc, e: est.cc, c: null, y: q2fy26.cc, q: q1.cc, f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, pre-minority (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, basic (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: q2fy26.gnpa, q: q1.gnpa, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: q2fy26.nnpa, q: q1.nnpa, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+24%), with FY27E NII ${r1(F0.nii[0] / F0.avgAum[0] * 100)}%, non-interest income ${r1(F0.feeIncome[0] / F0.avgAum[0] * 100)}%, opex ${r1(F0.opex[0] / F0.avgAum[0] * 100)}% and provisions ${r1(F0.provisions[0] / F0.avgAum[0] * 100)}% of average AUM, tax 25.2%. NII / avg. AUM is GAM's calculation (the company does not publish a NIM). Q2FY27 provisions include a ₹337 cr management overlay (Q1: ₹296 cr); before it, credit cost was 1.32% and PAT ₹6,619 cr. Higher is worse for opex/NTI, provisions, credit cost and NPAs: read their beat/miss tags inversely. No consensus poll was found on file.`,
  src: [SRC.ppt, SRC.q1, SRC.news],
};

// AUM by business (consolidated) and by entity: Q1FY27, Q2FY27 and Q2FY26 balances (₹ cr), growth in %.
const seg = [
  ['Mortgages (incl. BHFL)', 173624, 187133, 144412], ['Urban personal loans', 109802, 115237, 96701], ['MSME lending', 51320, 53084, 51718],
  ['Urban consumer finance (B2C)', 45220, 48098, 33550], ['Loans against securities (incl. MTF)', 36564, 41949, 29508], ['Commercial lending', 33948, 35271, 31359],
  ['Rural personal loans + consumer finance', 27229 + 13451, 29244 + 14392, 22646 + 8838], ['Gold loans', 21152, 24195, 11789],
  ['Car, CV & tractor finance', 15995 + 4355, 16919 + 5044, 13070 + 2662], ['2W & 3W (open market + captive)', 8588 + 3209, 8991 + 2387, 7177 + 7086],
];
const ent = [['Bajaj Finance (standalone)', 400388, 426879, null], ['Bajaj Housing Finance', 149624, 158205, 126749], ['Bajaj Financial Securities', 9770, 12058, 7597], ['Consolidated', q1.aum, act.aum, q2fy26.aum]];
const gr = ([k, a, b, c]) => [k, r1((b / a - 1) * 100), c ? r1((b / c - 1) * 100) : null];
const ops = {
  verticals: seg.map(gr),
  geos: ent.map(gr),
  kpis: [
    ['Customer franchise (MM)', '128.85', '124.43', '+4.42 MM in Q2; FY27 guide 18-20 MM'],
    ['New loans booked (MM)', '13.45', '16.13', '+11% YoY; festive season started earlier last year'],
    ['Cost of funds (%)', '7.31', '7.40', '−9 bp QoQ; deposits ₹69,754 cr (Q1 ₹68,534 cr), 14% of borrowings'],
    ['Opex / NTI (%)', '33.0', '33.4', 'FY27 guide: 25-40 bp better than FY26 (33.3%)'],
    ['Credit cost, % avg. AUF (ann.)', '1.56', '1.54', 'Ex overlays 1.32% (Q1 1.31%); FY27 guide 1.45-1.60%'],
    ['Stage 2+3 (% of loans)', '2.02', '1.87', '1.88% excl. a ₹1,047 cr transient gold-loan Stage 2 rise'],
    ['GNPA / NNPA (%)', '1.06 / 0.42', '0.96 / 0.39', 'Sep-25: 1.24 / 0.60; PCR on Stage 3 60%'],
    ['ROA / ROE, annualised (%)', '4.6 / 20.6', '4.7 / 20.4', 'Q2FY26: 4.5 / 19.1'],
    ['Capital adequacy / Tier 1 (%)', '20.33 / 19.43', '20.90 / 20.01', 'Before the ₹17,500 cr raise approved on 1-Oct-2026'],
    ['Gold loan / MFI branches', '2,022 / 480', '1,701 / 447', 'FY27 target 2,700-2,800 / 520-550'],
  ],
  src: [SRC.ppt, SRC.q1, SRC.call],
};

const quotes = [
  ['Rajeev Jain, Vice Chairman & MD', 'I would say probably between 26%, 27% growth we should deliver now on a full year basis ... medium term, we maintain a guidance of 20% to 25%, a year lower here and a year higher there.', 'call'],
  ['Rajeev Jain, Vice Chairman & MD', 'On NIM, clearly, at this point in time, we are baking in two more increases in the current year that would take us to 6% kind of rates. You would see marginal moderation on NIM.', 'call'],
  ['Rajeev Jain, Vice Chairman & MD', 'Let\'s assume for a moment that RBI decides that is a complete ban. There will be a transient impact on AUM and a marginal compression in NIM and profitability ... We\'re already launching a set of different variants of term loans on first of November.', 'call'],
  ['Rajeev Jain, Vice Chairman & MD', 'This is likely to be one of the lowest years on credit costs. We are well on track for that.', 'call'],
  ['Rajeev Jain, Vice Chairman & MD', 'The fundamental reason for creating overlay ... not because we see stress building ... this is bullet proofing of the business. It is for resilience.', 'call'],
  ['Sandeep Jain, COO & CFO', 'The right metric ... is to look at Stage 2 and Stage 3 together, which has actually improved from 1.9% to 188 basis points, excluding gold loan.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (frozen model), new = this build (EPS on the diluted share count).
const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT attributable (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Net interest margin on avg. AUM (%)', F0.nim, F.nim],
    ['Cost of funds (%)', F0.costOfFunds, F.costOfFunds],
    ['Credit cost (% avg. AUM)', F0.creditCost, F.creditCost],
    ['Shares outstanding (cr)', F0.sharesOut, F.sharesOut],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100), chgPat = F.patAttrib.map((v, i) => (v / F0.patAttrib[i] - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-19', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth guide raised to 26-27%; credit cost on track. Equity raise trims EPS ~1-2%: BUY retained',
  verdict: `In line: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr, with faster AUM growth offset by a ₹337 cr overlay. We raise FY27E AUM growth to 26.5% and add the ₹17,500 cr equity raise: PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} for FY27-28E, EPS ${sp(chgEps[0])} / ${sp(chgEps[1])} after dilution. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `AUM ₹${n0(act.aum)} cr, +26.5% YoY and +6.9% QoQ (₹37,680 cr added), ahead of our ~+5% a quarter path. Gold loans (+105% YoY), LAS (+42%), urban consumer finance (+43%) and mortgages (+30%) led; MSME still +3% and the captive 2W book is down to ₹2,387 cr.`,
    `NII ₹${n0(act.nii)} cr (+24% YoY), 1.5% above our path on the larger book; NII / avg. AUM ${nim(act).toFixed(2)}% (Q1 ${nim(q1).toFixed(2)}%). Cost of funds fell 9 bp to 7.31%. Opex/NTI 33.0% (Q1 33.4%). PPOP ₹${n0(act.ppop)} cr, +23%.`,
    `Credit cost 1.56% of AUF incl. a ₹337 cr overlay (1.32% before it), inside the 1.45-1.60% guide; GNPA rose to 1.06% (Q1 0.96%) on a transient ₹1,047 cr gold-loan Stage 2 build from short-tenor schemes, now discontinued. PAT ₹${n0(act.pat)} cr (+29% YoY) matched our path; ROE 20.6%.`,
    `What changed: FY27 growth guide up to 26-27% (from 22-24%); two more repo hikes baked in; a ₹11,700 cr QIP and ₹5,800 cr of warrants to Bajaj Finserv (board, 1-Oct) now in our base case. Book rises, ROE falls ~1.7 pp in FY28E, so we cut the P/B multiple to 3.7x (from 4.0x). The stock fell 3.3% to ₹${n0(M.price.last)} on 21-Oct.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation thesis on growth and asset quality. AUM growth accelerated for a third quarter (22% at FY26, 24% in Q1, 26.5% in Q2) without a cost in credit: underlying credit cost of 1.32% is the lowest in three years and vintage curves keep improving. Management now calls FY27 "one of the lowest years on credit costs". The GNPA uptick is a gold-loan tenor artefact (₹550 cr of the ₹1,100 cr already back in Stage 1), not stress.',
    'Margins are the soft spot. Cost of funds fell in Q2 thanks to hedges, but management bakes in two more policy-rate increases this year with a cascading effect in H2, and the RBI\'s draft on revolving credit (flexi loans ~15% of AUM) could trim NIM further. We add 5 bp to FY27E and 20 bp to FY28-29E cost of funds; yield, fee, opex and credit-cost drivers are unchanged as Q2 ran within 10 bp of our path.',
    `Capital: the ₹17,500 cr raise (QIP up to ₹11,700 cr; warrants ₹5,800 cr) was unpriced on 21-Oct; we assume ₹926 (the 21-Oct close), i.e. ~12.6 cr QIP shares in FY27 and ~6.3 cr on warrant conversion in FY28. With FY27E AUM growth at 26.5% (was 24%), PAT changes ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E, but EPS ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])} and ROE drops to ~18.4% in FY28-29E (from ~20%). The capital funds growth well above the 20-25% corridor if the cycle allows; until then it is a drag on returns.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 20 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 20%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `We keep P/B on Sep-28E book as the method, but scale the multiple by the ROE dilution from the raise: 4.0x × 18.4/20.1 = 3.7x (bull 4.2x, bear 3.1x), holding the implied P/E constant. Without that, a fixed multiple on a larger book would add ~₹80 a share for capital issued below our value. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 21-Oct-2026 close of ₹${n0(M.price.last)}; implied ~${r1(V.tp / pe.metric)}x Sep-28E EPS. The stock fell from ₹957 (19-Oct) to ₹926 after the results.`,
    scen: [['Bear', SC.bear.tp, '3.1x: revolving credit banned as drafted (AUM +19/18/17%, yield −30 bp), funding +20 bp, credit cost ~2.1%'], ['Base', V.tp, '3.7x Sep-28E book after the raise'], ['Bull', SC.bull.tp, '4.2x: AUM +26/25/24%, draft softened, credit cost stays ~1.3%, ROE 22% long run']],
  },
  risks: [
    'RBI\'s final rule on revolving credit for NBFCs: a complete ban hits ~15% of AUM (flexi loans) with transient AUM loss and NIM/profit compression (management).',
    'Rising policy rates: two more repo increases baked in by management; funding costs reprice faster than the fixed-rate consumer book.',
    'Credit cycle in unsecured retail and MSME; gold-loan Stage 2 may not normalise as expected; overlays could be consumed.',
    'Capital raise priced or used differently from our assumption (₹926 a share); a lower ROE for longer if growth does not absorb the capital.',
    'Execution of the gold-loan and MFI branch build-out (2,700-2,800 / 520-550 branches by FY27) and the BHFL stake sale to 75%.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 21-Oct-2026: the 19-Oct-2026 results, investor presentation and earnings call (held 19-Oct, 18:00 IST), results-day news, and the 21-Oct closing price (Screener.in). 20-Oct-2026 was an exchange holiday. QIP and warrant pricing were not known on this date.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)}, AUM ${Math.round(est.aum)}`);
