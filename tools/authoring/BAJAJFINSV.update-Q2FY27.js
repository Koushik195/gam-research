// Bajaj Finserv Q2FY27 results update (dated 4-Nov-2026: the board approved the results on Tuesday 3-Nov-2026 during
// market hours and the call was held the same day; 4-Nov is the next trading day).
// Writes data/raw/BAJAJFINSV/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/BAJAJFINSV.json; the old (initiation) figures from public/frozen/BAJAJFINSV.json and history.json.
// Usage: node src/model.js BAJAJFINSV && node tools/authoring/BAJAJFINSV.update-Q2FY27.js && node src/model.js BAJAJFINSV
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'BAJAJFINSV';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, sh = F.shares, sh0 = F0.shares;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v)).toFixed(1)}%)` : `+${r1(v).toFixed(1)}%`);

const SRC = {
  pr: { t: 'Bajaj Finserv Q2FY27 results and investor presentation, 3-Nov-2026 (BSE/NSE filing), as reported by DSIJ (3-Nov-2026, 13:20 IST) and Multibagg (4-Nov-2026)', url: 'https://insights.dsij.in/dsijarticledetail/bajaj-finserv-q2-fy27-profit-rises-25-per-cent-as-lending-and-life-insurance-offset-general-insurance-pressure-60288' },
  ppt: { t: 'Multibagg, Bajaj Finserv Q2 profit by entity from the investor presentation (4-Nov-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/bajaj-finserv-q2-profit-drivers-ppt-cmw1lurxw00cp31qlwyugsfdl' },
  call: { t: 'Bajaj Finserv Q2FY27 earnings call, 3-Nov-2026, as summarised by Sovrenn (4-Nov-2026, 00:40 IST) and CompoundingAI (3-Nov-2026)', url: 'https://www.sovrenn.com/knowledge/bajaj-finserv-q2-fy27-concall-17-income-growth-20-8-margin-baseline-outlook' },
  cai: { t: 'CompoundingAI, Bajaj Finserv Q2FY27 earnings call summary (3-Nov-2026)', url: 'https://compoundingai.in/market-news/bajajfinsv-q2-fy27-earnings-call' },
  baf: { t: 'Bajaj Finance Q2FY27 results and earnings call, 19-Oct-2026 (see our Bajaj Finance update of 21-Oct-2026)', url: 'https://www.aboutbajajfinserv.com/finance-investor-relations-financial-information' },
  scr: { t: 'Screener.in quarterly results, consolidated (Bajaj Finserv and Bajaj Finance) and daily closes (NSE)', url: 'https://www.screener.in/company/BAJAJFINSV/consolidated/' },
};

// Q2FY27 actual (Screener consolidated; lending = Bajaj Finance consolidated, insurance and other = the remainder),
// against GAM's implied Q2 estimate. The estimate is the initiation's FY27E path: each block's revenue compounds evenly
// from its Q1FY27 actual so that four quarters sum to the FY27E figure (lending Rs81,985 cr x 1.212, insurance and other
// Rs68,545 cr x 1.14); operating margins at the FY27E 71.4% and 2.5%; interest = FY27E Rs34,650 cr pro rata to lending
// revenue; depreciation and other income as in Q1 (Rs380 cr, Rs5 cr); profit after minorities = PBT x (1 - 64.4%), the
// initiation's FY27E tax-plus-minorities rate; EPS on 160.05 cr shares.
const INIT = { lendFY: 81985 * 1.212, insFY: 68545 * 1.14, lendM: 71.4, insM: 2.5, int: 34650, tax: 64.4 };
const solve = (q1, fy) => { let lo = -0.5, hi = 0.5; for (let k = 0; k < 100; k++) { const g = (lo + hi) / 2; (q1 * (1 + (1 + g) + (1 + g) ** 2 + (1 + g) ** 3) > fy ? (hi = g) : (lo = g)); } return lo; };
const blk = (rev, lend, lendX, opT, int, pbt, patG, pat, eps) => ({ rev, lend, ins: rev - lend, lendOp: lend - lendX, op: opT, insOp: opT - (lend - lendX), int, pbt, patG, pat, eps });
const act = blk(43416, 24546, 7120, 17509, 8483, 8608, 5952, 2758, 17.21);
const q1 = blk(42037, 23165, 6793, 17141, 7834, 8932, 6297, 3132, 19.57);
const yo = blk(37215, 19990, 6119, 14050, 6901, 6825, 4746, 2244, 14.04);
const gL = solve(q1.lend, INIT.lendFY), gI = solve(q1.ins, INIT.insFY);
const est = { lend: q1.lend * (1 + gL), ins: q1.ins * (1 + gI) };
est.rev = est.lend + est.ins; est.lendOp = est.lend * INIT.lendM / 100; est.insOp = est.ins * INIT.insM / 100; est.op = est.lendOp + est.insOp;
est.int = INIT.int * est.lend / INIT.lendFY; est.pbt = est.op - est.int - 380 + 5; est.pat = est.pbt * (1 - INIT.tax / 100); est.eps = est.pat / sh0;
const lm = o => o.lendOp / o.lend * 100, im = o => o.insOp / o.ins * 100, tm = o => (1 - o.pat / o.pbt) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Total income (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'Lending: Bajaj Finance revenue (₹ cr)', a: act.lend, e: est.lend, c: null, y: yo.lend, q: q1.lend, f: 'n0' },
    { k: 'Insurance and other revenue (₹ cr)', a: act.ins, e: est.ins, c: null, y: yo.ins, q: q1.ins, f: 'n0' },
    { k: 'Operating profit before interest (₹ cr)', a: act.op, e: est.op, c: null, y: yo.op, q: q1.op, f: 'n0' },
    { k: 'Lending operating margin (%)', a: lm(act), e: lm(est), c: null, y: lm(yo), q: lm(q1), f: 'pct', bp: true },
    { k: 'Insurance and other op. margin (%)', a: im(act), e: im(est), c: null, y: im(yo), q: im(q1), f: 'pct', bp: true },
    { k: 'Interest: Bajaj Finance funding (₹ cr)', a: act.int, e: est.int, c: null, y: yo.int, q: q1.int, f: 'n0' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yo.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Tax + minorities, % of PBT', a: tm(act), e: tm(est), c: null, y: tm(yo), q: tm(q1), f: 'pct', bp: true },
    { k: 'PAT before minorities (₹ cr)', a: act.patG, e: null, c: null, y: yo.patG, q: q1.patG, f: 'n0' },
    { k: 'PAT after minorities (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E path: each block's revenue compounds evenly from Q1 (lending +${r1(gL * 100)}%, insurance and other +${r1(gI * 100)}% a quarter) to the FY27E figure; operating margins 71.4% / 2.5%; interest pro rata to lending revenue; tax plus minorities 64.4% of PBT. Lending = Bajaj Finance consolidated (Screener); insurance and other = Bajaj General, Bajaj Life, the emerging businesses, the holding company and eliminations. Higher is worse for interest and tax + minorities. No pre-results consensus was found.`,
  src: [SRC.pr, SRC.scr],
};

// Contribution to profit after minorities by entity (Rs cr; Q1 = H1 less Q2, from the presentation) and business volumes.
const contrib = [['Bajaj Finance (51.3%)', 3218, 3071, 3218 / 1.29], ['Bajaj General (77.33%)', 170, 405, 170 / 0.63], ['Bajaj Life (77.33%)', -17, 133, -88], ['Emerging businesses', -142, -131, null], ['Holding co. less eliminations', 1458 - 1929, 1118 - 1464, null], ['Consolidated', act.pat, q1.pat, yo.pat]];
const gpos = (a, b) => (b > 0 && a > 0 ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: contrib.map(([k, a, b, c]) => [`${k}: ₹${a < 0 ? `(${n0(-a)})` : n0(a)} cr`,gpos(a, b), c ? gpos(a, c) : null]),
  geos: [['Bajaj Finance AUM', r1((584624 / 546944 - 1) * 100), 26.5], ['Bajaj Housing Finance AUM', r1((158205 / 149624 - 1) * 100), 24.8], ['Bajaj General GWP', null, 10], ['Bajaj Life VNB', null, 40], ['Bajaj Life AUM', null, 11], ['Bajaj AMC AUM', null, 24]],
  kpis: [
    ['Bajaj General GWP (₹ cr)', '7,556', '–', '+10% YoY; +21% excluding tender-driven crop and government health'],
    ['Bajaj General combined ratio (%)', '104.5', '102.3 (Q2FY26)', '~102% excluding nat-cat claims; underwriting loss ₹115 cr (₹92 cr)'],
    ['Bajaj General PAT (₹ cr)', '420', '517 (Q2FY26)', 'Lower capital gains and claims; solvency ~230%'],
    ['Bajaj Life VNB (₹ cr) / NB margin (%)', '512 / 21.6', '+40% YoY / 17.1', 'Protection-led; rolling 12-month margin 20.8%'],
    ['Bajaj Life PAT (₹ cr) / solvency (%)', '55 / 255', '13 (Q2FY26)', 'Retail weighted received premium ₹1,942 cr (+5%); AUM ₹1,46,322 cr'],
    ['Bajaj Finance AUM (₹ cr)', '5,84,624', '5,46,944', '+26.5% YoY; FY27 growth guide raised to 26-27%'],
    ['Bajaj Finance PAT (₹ cr)', '6,367', '6,081', '+29% YoY; ₹337 cr management overlay in provisions'],
    ['Emerging businesses loss (₹ cr)', '(142)', '(131)', 'Health, AMC, Direct, Alts; Health burn < ₹200 cr in FY27'],
    ['Standalone PAT (₹ cr)', '1,458', '1,118', '+34% YoY; mostly dividends from group companies'],
    ['Profit after minorities, H1FY27 (₹ cr)', '5,890', '5,034 (H1FY26)', '+17% YoY; Q2 +23%'],
  ],
  src: [SRC.ppt, SRC.pr, SRC.call, SRC.cai, SRC.baf],
};

const quotes = [
  ['Vipin Bansal, CFO, Bajaj Life (as summarised)', 'rolling 12-month margin baseline of 20.8% for FY27 and beyond', 'call'],
  ['Bajaj General management (as summarised)', 'The loss ratio on health is driven by the NEP mix coming higher from the tender business', 'call'],
  ['Tapan Singhel, MD & CEO, Bajaj General (as summarised), on the regulator\'s discussion paper', 'customer proposition becoming better and costs coming down are ignored in current mathematical models', 'call'],
  ['Management (as summarised), on the commission reforms', 'not very worried', 'cai'],
  ['Rajeev Jain, Vice Chairman & MD, Bajaj Finance (19-Oct-2026 call)', 'I would say probably between 26%, 27% growth we should deliver now on a full year basis ... medium term, we maintain a guidance of 20% to 25%.', 'baf'],
  ['Rajeev Jain, Vice Chairman & MD, Bajaj Finance (19-Oct-2026 call)', 'This is likely to be one of the lowest years on credit costs. We are well on track for that.', 'baf'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (frozen model), new = this build. EPS on the model share count.
const opm = (e, s) => e.map((v, i) => v / s[i] * 100);
const A0 = { lg: [21.2, 21.7, 21], lm: [71.4, 71.8, 71.8], ig: [14, 14, 13], im: [2.5, 3, 3], tx: [64.4, 64.4, 63.9] };
const L = A.segments[0], I = A.segments[1];
const estimates = {
  years: F.years,
  rows: [
    { k: 'Total income (₹ cr)', old: F0.sales, neu: F.sales, f: 'n0' },
    { k: 'Operating profit before interest (₹ cr)', old: F0.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'Operating margin (%)', old: opm(F0.ebitda, F0.sales), neu: opm(F.ebitda, F.sales), f: 'pct', bp: true },
    { k: 'PAT after minorities (₹ cr)', old: F0.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: F0.pat.map(p => p / sh0), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['Lending revenue growth (%)', A0.lg, L.growth],
    ['Lending op. margin (%)', A0.lm, L.marginPct],
    ['Insurance and other growth (%)', A0.ig, I.growth],
    ['Insurance and other op. margin (%)', A0.im, I.marginPct],
    ['Tax + minorities, % of PBT', A0.tx, A.taxRate],
  ],
};
const chE = estimates.rows[4].neu.map((v, i) => (v / estimates.rows[4].old[i] - 1) * 100);

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const parts = A.valuation.parts, ps = v => Math.round(v / sh);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Lending carries the quarter; general insurance slips. EPS cut ~2-3%, target up on Bajaj Finance: BUY retained',
  verdict: `A miss: profit after minorities ₹${n0(act.pat)} cr (+23% YoY) vs our ₹${n0(est.pat)} cr path, as Bajaj General's combined ratio rose to 104.5% and Bajaj Life swung to a small consolidated loss. We cut FY27-29E EPS by ${Math.abs(r1(chE[0]))}% / ${Math.abs(r1(chE[1]))}% / ${Math.abs(r1(chE[2]))}%, but the sum of the parts rises with Bajaj Finance's price: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `Total income ₹${n0(act.rev)} cr (+16.7% YoY), in line with our path; profit after minorities ₹${n0(act.pat)} cr, +22.9% YoY but −11.9% QoQ and ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below our ₹${n0(est.pat)} cr. Bajaj Finance contributed ₹3,218 cr (+29% YoY, +4.8% QoQ); everything else netted to −₹460 cr (Q1 +₹61 cr).`,
    'Bajaj General: GWP ₹7,556 cr (+10%; +21% excluding tender crop and government health), but combined ratio 104.5% (102.3%) on nat-cat and tender-health claims, and lower capital gains: PAT ₹420 cr (₹517 cr); contribution ₹170 cr (Q1 ₹405 cr).',
    'Bajaj Life: VNB ₹512 cr (+40%) and new-business margin 21.6% (17.1%) on a protection pivot; management anchors on a 20.8% rolling margin. Retail premium only +5% and 25th-month persistency dipped; consolidated contribution −₹17 cr (Q1 +₹133 cr).',
    `What changed: insurance and other margin cut to 2.0% / 2.75% (from 2.5% / 3%), Bajaj Finance forecasts raised with its 26-27% growth guide, and Bajaj Finserv's stake diluted to ~50.8% by the QIP net of its ₹5,800 cr warrants. Bajaj Finance is marked at ₹994 (4-Nov) vs ₹959.40; the 19% holding-company discount is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the core of our initiation case and weakens the secondary part. The core is Bajaj Finance, three-quarters of the look-through value: AUM +26.5%, credit cost inside guidance and a raised growth guide. The secondary part, that the insurers would add to group profit from FY27E, slipped: Bajaj General is paying for a mix shift towards tender health and crop business and nat-cat claims, and Bajaj Life\'s profit is volatile under Ind AS even as its VNB grows 40%.',
    `Estimates: we take lending revenue to our revised Bajaj Finance model (+22.6% / +22.8% / +21.0%) and trim its FY27E operating margin 20 bp for H1 overlays; insurance and other margin falls to 2.0% in FY27E (H1 2.3%, Q2 0.4%) and 2.75% in FY28E. Profit after minorities now assumes Bajaj Finserv\'s share of Bajaj Finance falls to ~50.6% / 50.8% (the ₹11,700 cr QIP dilutes it; the ₹5,800 cr of warrants it takes partly restore it), the insurers and the rest at −₹400 / +₹100 / +₹400 cr (were 0 / 300 / 600) and ~₹200 cr a year of lost treasury income on the warrant money. EPS ${sp(chE[0])} / ${sp(chE[1])} / ${sp(chE[2])} for FY27-29E.`,
    'Value is not driven by these forecasts: the target is a sum of the parts. The insurers stay at their audited 31-Mar-2026 fair values; one weak quarter at Bajaj General (VNB-led growth at Bajaj Life) does not, in our view, move a value that was set on embedded value and peer multiples. We would revisit them if the combined ratio stays above 104% into H2. The warrants swap holding-company cash for Bajaj Finance shares at issue price: neutral before the discount.',
  ],
  valuation: {
    rows: [
      ['Bajaj Finance stake (51.3%)', `319.37 cr shares x ₹994 (4-Nov-2026 close)`, ps(parts[0].adj.base)],
      ['Bajaj General (77.33%)', 'Audited fair value, 31-Mar-2026, less Q1 dividend', ps(parts[1].adj.base)],
      ['Bajaj Life (77.33%)', 'Audited fair value, 31-Mar-2026 (2.14x EV)', ps(parts[2].adj.base)],
      ['Holding company net assets', 'Net worth less cost of investments', ps(parts[3].adj.base)],
      ['Less: 19% holding-co. discount', 'Median of own discount since Jun-2021', ps(parts[4].adj.base)],
      ['Sum of the parts (primary)', 'Per share', Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `We keep the method (sum of the parts, Bajaj Finance at market, the insurers at audited fair value, one 19% holding-company discount) and mark the listed stake to the 4-Nov-2026 close. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 4-Nov close of ₹${n0(M.price.last)}; the stock rose from ₹1,691.50 (2-Nov) to ₹1,718.10 on results day and ₹1,756.50 on 4-Nov. At ₹${n0(M.price.last)} the implied discount to our look-through value is ~${Math.round((1 - M.price.last * sh / (parts[0].adj.base + parts[1].adj.base + parts[2].adj.base + parts[3].adj.base)) * 100)}%. The P/E cross-check is far above the target because the market prices Bajaj Finance's profit on a lower multiple than Bajaj Finserv's own history.`,
    scen: [['Bear', SC.bear.tp, '32% discount (30-Sep-2026 level, widest since 2021); Bajaj Finance at ₹994'], ['Base', V.tp, '19% discount, the median since Jun-2021'], ['Bull', SC.bull.tp, '16% discount, the pre-2024 median']],
  },
  risks: [
    'Bajaj Finance: an RBI ban on revolving credit (flexi loans ~15% of AUM), rising policy rates and the unsecured-credit cycle; each 10% move in its price moves our target ~₹160.',
    'Bajaj General: tender health and crop mix, nat-cat claims and fixed motor third-party tariffs keep the combined ratio above 104%; lower capital gains.',
    'Bajaj Life: persistency (25th month dipped), commission and surrender-value regulation, Ind AS profit volatility.',
    'Holding-company discount widens again (32% on 30-Sep-2026) as the group keeps cash for capital calls (₹5,800 cr of Bajaj Finance warrants; emerging-business losses).',
    'Insurer values are level-3 (unlisted, audited fair values); a listing or stake sale could reprice them either way.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results, presentation and earnings call (as summarised on 3-4 Nov; the NSE-hosted transcript could not be fetched), Bajaj Finance\'s 19-Oct-2026 results and call, results-day news, and the 4-Nov closing prices (Screener.in daily series). No pre-results consensus or post-results broker target for Bajaj Finserv was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)} vs ${act.rev}; EPS chg ${chE.map(r1).join('/')}`);
