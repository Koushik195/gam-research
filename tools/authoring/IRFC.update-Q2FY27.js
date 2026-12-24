// IRFC Q2FY27 results update (dated 16-Oct-2026: board meeting Thursday 15-Oct-2026, 13:50-15:10 IST, results filed that
// afternoon; the earnings call was held on the morning of Friday 16-Oct-2026, the next trading day).
// Writes data/raw/IRFC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/IRFC.json; the old (initiation) figures from the frozen initiation model public/frozen/IRFC.json
// and history.json events[0].
// Usage: node src/model.js IRFC && node tools/authoring/IRFC.update-Q2FY27.js && node src/model.js IRFC
// Do NOT run tools/authoring/IRFC.js after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'IRFC';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

// Sources (all public by the close on 16-Oct-2026). The investor presentation for Q2 was not found on the company
// site or in the filings we could reach; AUM and disbursements for the quarter are therefore not in this note.
const SRC = {
  res: { t: 'IRFC unaudited results for the quarter and half year ended 30-Sep-2026 (board meeting 15-Oct-2026), as reported by PSU Connect (15-Oct-2026)', url: 'https://www.psuconnect.in/financial/irfc-q2-fy27-profit-rises-to-1958-crore' },
  fpj: { t: 'Free Press Journal, 15-Oct-2026 16:48 IST (NIM 1.50%, net worth, zero NPA, dividend, board-meeting times)', url: 'https://www.freepressjournal.in/business/irfc-profit-rises-1031-to-388569-crore-in-h1-fy27-declares-115-interim-dividend' },
  call: { t: 'IRFC Q2 & H1 FY27 earnings call, 16-Oct-2026 (hosted by PhillipCapital; transcript filed with NSE/BSE 22-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f20da4c3-73b8-4fb1-964b-02d00ff4bc33.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone = whole company; 16-Oct-2026 close)', url: 'https://www.screener.in/company/IRFC/' },
};

// Quarter figures (₹ cr; Screener quarterly table, matching the filed results). NII = revenue from operations less
// finance cost; "opex" = Screener's expenses (employees, CSR, other, impairment) + depreciation.
const q = (rev, int, exp, dep, oi, pat, eps) => ({ rev, int, nii: rev - int, opex: exp + dep, oi, pat, eps, ppop: rev - int - exp - dep });
const act = q(7866, 5917, 47, 2, 58, 1958, 1.50);
const q1 = q(8261, 6421, 42, 1, 130, 1927, 1.47);
const q2fy26 = q(6372, 4544, 49, 1, 0, 1777, 1.36);

// GAM est. = the initiation's FY27E path: FY27E less the Q1 actual, spread evenly over Q2-Q4, for revenue, finance
// cost and opex + impairment; other income at FY27E's ₹4 cr a year (the Q1 yen gain was flagged as a one-off outside
// the forecast); nil tax; 1,306.85 cr shares.
const est = { rev: (F0.sales[0] - q1.rev) / 3, int: (F0.interest[0] - q1.int) / 3 };
est.nii = est.rev - est.int;
est.opex = (F0.opex[0] + F0.provisions[0] - q1.opex) / 3;
est.ppop = est.nii - est.opex;
est.oi = F0.otherIncome[0] / 4;
est.pat = est.ppop + est.oi;
est.eps = est.pat / F0.shares;
const v = (a, e) => (a / e - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NIM, company (annualised, %)', a: 1.50, e: F0.nim[0], c: null, y: null, q: 1.48, f: 'n2', bp: true, note: 'GAM est. = FY27E NII / average AUM' },
    { k: 'Opex incl. impairment (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Operating profit before other income (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    // Q2FY26 other income was nil: YoY left blank (a ratio to zero is not meaningful and breaks the Excel sheet).
    { k: 'Other income (₹ cr; Q2FY26 nil)', a: act.oi, e: null, c: null, y: null, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr; nil tax)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less the Q1FY27 actual, spread evenly over Q2-Q4 (revenue ₹${n0(F0.sales[0])} cr, finance cost ₹${n0(F0.interest[0])} cr, opex + impairment ₹${n0(F0.opex[0] + F0.provisions[0])} cr), other income ₹1 cr a quarter (in PAT; not shown against Q2's ₹58 cr), nil tax. An even split overstates Q2 gross revenue and finance cost (new leases and loans are H2-weighted) but not NII, which is what we price. No pre-results poll was found. Q1FY27 other income included a ₹130 cr yen FX gain; Q2's ₹58 cr is not explained in the filings we read. Higher is worse for finance cost and opex: read their tags inversely.`,
  src: [SRC.res, SRC.fpj, SRC.scr],
};

// The page labels the two tables "Industry vertical" / "Geography" and the columns "QoQ CC" / "YoY CC". IRFC has
// neither: the first table is the P&L lines (QoQ, YoY %), the second H1FY27 vs H1FY26 (second column) and balance-sheet lines.
const h1 = { rev: act.rev + q1.rev, int: act.int + q1.int, nii: act.nii + q1.nii, pat: 3885.69 };
const h1p = { rev: 6915 + 6372, int: 5124 + 4544, nii: (6915 - 5124) + (6372 - 4544), pat: 3522.67 };
const ops = {
  verticals: [
    ['Revenue from operations, Q2', r1(v(act.rev, q1.rev)), r1(v(act.rev, q2fy26.rev))],
    ['Finance cost, Q2', r1(v(act.int, q1.int)), r1(v(act.int, q2fy26.int))],
    ['Net interest income, Q2', r1(v(act.nii, q1.nii)), r1(v(act.nii, q2fy26.nii))],
    ['Operating profit before OI, Q2', r1(v(act.ppop, q1.ppop)), r1(v(act.ppop, q2fy26.ppop))],
    ['PAT, Q2', r1(v(act.pat, q1.pat)), r1(v(act.pat, q2fy26.pat))],
  ],
  geos: [
    ['Revenue from operations, H1 (YoY)', null, r1(v(h1.rev, h1p.rev))],
    ['Finance cost, H1 (YoY)', null, r1(v(h1.int, h1p.int))],
    ['Net interest income, H1 (YoY)', null, r1(v(h1.nii, h1p.nii))],
    ['PAT, H1 (YoY)', null, r1(v(h1.pat, h1p.pat))],
    ['Net worth, Sep-26 vs Mar-26', null, r1(v(60573.35, 56748.76))],
  ],
  kpis: [
    ['NIM, company (annualised, %)', '1.50', '1.48', 'Management target 1.6-1.65% for FY27; our FY27E NII / avg. AUM ' + F.nim[0].toFixed(2) + '%'],
    ['Net worth (₹ cr)', '60,573', '56,749 (Mar-26)', `BVPS ₹${r1(60573.35 / F.shares)}; our Mar-27E ₹${r1(F.bvps[0])}`],
    ['Gross / net NPA', 'Nil', 'Nil', 'Zero Stage 3; 92% of AUM owed by the Ministry of Railways'],
    ['Weighted avg. cost of borrowing (%)', '6.55', '6.55', 'FY26 figure, to be held in FY27 (CFO) despite the 25 bp repo hike and higher TONA'],
    ['Interim dividend (₹/share)', '1.15', '1.05 (FY26)', 'Record date 23-Oct-2026; ₹1,503 cr; ~39% of H1 EPS'],
    ['AUM (₹ lakh cr)', 'n.a.', '4.85 (Mar-26)', 'Q2 figure not in the sources read; target "near ₹5 lakh cr" by Mar-27 reaffirmed'],
    ['Non-railway disbursement', 'n.a.', '~₹2,000 cr (Q1)', 'FY27 to beat FY26\'s ₹35,000 cr; metros, ports, RE, gencos lined up for Q3/early Q4'],
    ['H1 PAT (₹ cr)', n0(h1.pat), n0(h1p.pat) + ' (H1FY26)', `+${r1(v(h1.pat, h1p.pat))}% YoY; ₹${n0(h1.pat - 188)} cr before the ₹188 cr H1 other income`],
  ],
  src: [SRC.res, SRC.fpj, SRC.call],
};

const quotes = [
  ['Manoj Kumar Dubey, CMD & CEO', 'In FY27 also, we will surpass disbursement that we did last FY, and that guidance remains intact.', 'call'],
  ['Manoj Kumar Dubey, CMD & CEO', 'We stand by the target of reaching near about INR5,00,000 crores, maybe more than that, maybe 1,000 or 2,000 possible shortfall but the target is fully intact for end of FY27.', 'call'],
  ['Manoj Kumar Dubey, CMD & CEO', 'Even if I\'m maintaining the AUM size of INR5 lakh crores, you can rest be assured that my PAT will be growing nearly to 10% ... as whatever assets we are replacing was of 35 bps and whatever assets adding is more than 100 bps.', 'call'],
  ['Manoj Kumar Dubey, CMD & CEO', 'That pie will be going forward, maybe from FY28 onwards for next decade, minimum 50,000 crores every year coming from the Indian Railways.', 'call'],
  ['Manoj Kumar Dubey, CMD & CEO', 'In every scenario, strategy we have followed is that we must make at least a margin of INR0.90 or INR0.85 minimum.', 'call'],
  ['Deepa Kotnis, ED (Finance) & CFO', 'At the moment 6.55% is our WACC which is much lower compared to other NBFCs.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', old: F0.sales, neu: F.sales, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'NII / avg. AUM (%)', old: F0.nim, neu: F.nim, f: 'pct', bp: true },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on AUM (%)', F0.yieldOnAum, F.yieldOnAum],
    ['Cost of funds (%)', F0.costOfFunds, F.costOfFunds],
    ['Credit cost (bp of avg. AUM)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
    ['Other income (₹ cr)', F0.otherIncome, F.otherIncome],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((x, i) => (x / F0.eps[i] - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `NII in line, PAT a touch ahead on other income; target unchanged at ₹${n0(V.tp)}, upside now ${r1(upside)}%: ${rating}`,
  verdict: `In line where it matters: NII ₹${n0(act.nii)} cr vs our ₹${n0(est.nii)} cr, ${sp(v(act.nii, est.nii))}, and NIM 1.50% (Q1 1.48%); PAT ₹${n0(act.pat)} cr is ${sp(v(act.pat, est.pat))} vs our path, ₹58 cr of it other income. We add H1's ₹188 cr of other income to FY27E (EPS ${sp(chgEps[0])}) and leave FY28-29E unchanged. Target ₹${n0(V.tp)} (unchanged); at ₹${r1(M.price.last)}, ${r1(upside)}% upside, just under the 15% BUY threshold: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `NII ₹${n0(act.nii)} cr, +${r1(v(act.nii, q2fy26.nii))}% YoY and +${r1(v(act.nii, q1.nii))}% QoQ; operating profit before other income ₹${n0(act.ppop)} cr (+${r1(v(act.ppop, q2fy26.ppop))}% YoY). The NIM moved up to 1.50% from 1.48% as the 35-40 bp railway leases run off and 100 bp+ non-railway loans replace them, the mechanism at the centre of our initiation.`,
    `Revenue ₹${n0(act.rev)} cr (+${r1(v(act.rev, q2fy26.rev))}% YoY) and finance cost ₹${n0(act.int)} cr (+${r1(v(act.int, q2fy26.int))}% YoY) both fell QoQ and were ~7-9% below our even-split path: the gross-up from projects leaving moratorium is smaller than we assumed. It nets out in NII, so we cut FY27E revenue by ${Math.abs(r1(v(F.sales[0], F0.sales[0])))}% with NII essentially unchanged.`,
    `PAT ₹${n0(act.pat)} cr, +${r1(v(act.pat, q2fy26.pat))}% YoY (H1 ₹${n0(h1.pat)} cr, +${r1(v(h1.pat, h1p.pat))}%), nil tax, zero NPA; net worth ₹60,573 cr. Interim dividend ₹1.15 (FY26: ₹1.05).`,
    'Outlook unchanged: FY27 disbursements to beat FY26\'s ₹35,000 cr (bulk in Q3/early Q4), AUM "near ₹5 lakh cr" by Mar-27, and from FY28 a possible ₹50,000 cr a year from new railway corridors (freight, high-speed). We do not model the corridor money until a funding model is announced (promised with Q3).',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis: a sovereign book that earns a thin, fixed spread is slowly being replaced by non-railway loans priced at 85-120 bp, so NII grows faster than AUM. Q2 NII was in line with our path and the NIM rose 2 bp QoQ. What did not happen in H1 is the growth itself: non-railway lending was only ~₹2,000 cr in Q1 and management again points to H2 for the bulk of disbursements, so the full-year AUM and NII numbers still rest on Q3-Q4 execution.',
    `Changes are small. FY27E: we lower the yield on AUM (${F0.yieldOnAum[0]}% to ${F.yieldOnAum[0]}%) and the cost of funds (${F0.costOfFunds[0]}% to ${F.costOfFunds[0]}%) together, which cuts revenue by ₹${n0(F0.sales[0] - F.sales[0])} cr but leaves NII at ₹${n0(F.nii[0])} cr (was ₹${n0(F0.nii[0])} cr); and we include H1's ₹188 cr of other income (Q1 yen gain ₹130 cr, Q2 ₹58 cr), lifting FY27E PAT to ₹${n0(F.patAttrib[0])} cr (${sp((F.patAttrib[0] / F0.patAttrib[0] - 1) * 100)}). FY28-29E move only through the slightly larger book. We keep AUM growth (FY27E closing AUM ₹${n0(F.aum[0])} cr, in line with "near ₹5 lakh cr") and credit cost.`,
    'Two things to watch. First, rates: the RBI raised the repo rate 25 bp and Japanese TONA rose 50 bp in a few months; IRFC passes cost through on the railway book (cost-plus) and resets non-railway loans every 1-12 months, and management says its WACC holds at 6.55%. Second, the upside option: management talks of ≥₹50,000 cr a year of railway corridor funding from FY28. That would lift AUM growth from our ~2-3% towards our bull case, but at railway spreads it adds more to AUM than to NIM. Neither moves our base case today.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 12 − g 6) ÷ (Ke ${r1(V.ke)} − g 6)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 12%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (own forward P/B median since 2021 adjusted for the lender de-rating; bull 2.65x, bear 0.65x), no roll-forward 16 days on. Sep-28E book ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 16-Oct-2026 close of ₹${r1(M.price.last)} (30-Sep: ₹${r1(prev.price)}; 9-Oct: ₹74.70). The rating moves to ${rating} under the house rule because the price rose, not because the view changed. The fundamental cross-checks (justified P/B, residual income at ~₹${Math.round(jpb.value)}-${Math.round(ri.value)}) remain far below the market multiple: at a 12% ROE and a 12.5% cost of equity, the stock's premium to book rests on the railway franchise and its retail following, which is why the P/B range is wide. No broker target dated by 16-Oct-2026 was found.`,
    scen: [['Bear', SC.bear.tp, '0.65x: refinancing competition caps lending (AUM ~+1%), spreads <100 bp, one state borrower slips; ROE 10% as the tax shield ends'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.65x: railway corridor funding returns to IRFC (AUM ~+5% a year), NIM 5 bp a year faster toward 2% by 2030; ROE 13.5%']],
  },
  risks: [
    'H2 execution: FY27 disbursement and AUM targets rely on Q3-Q4; another slow half would leave AUM below ₹5 lakh cr and NII growth below our 6%.',
    'Rates: a further repo or TONA rise compresses the non-railway spread if resets lag; the CMD\'s floor is 85-90 paise.',
    'Concentration and new credit: 92% of AUM is owed by the Ministry of Railways; the non-railway book (state gencos, ports, fertiliser plants under construction) is new and unseasoned.',
    'Tax: IRFC pays nil tax on accelerated depreciation for "5 to 7 years" per management; a 25% rate would cut EPS by a quarter.',
    'Supply and sentiment: government offers for sale (two in 2026) and a high-beta retail shareholder base (50 lakh+ holders) drive the multiple more than earnings. Upside: a corridor-funding mandate from FY28.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results as filed and reported on results day, the 16-Oct-2026 earnings call (transcript filed 22-Oct-2026; quotes are from the call as held), and the 16-Oct-2026 closing price (Screener.in). The Q2 investor presentation (AUM, disbursements, borrowing mix) was not found; no pre-results consensus or broker target dated by the update date was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${act.nii}; est rev ${Math.round(est.rev)} vs ${act.rev}`);
