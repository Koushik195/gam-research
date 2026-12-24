// JM Financial Q2FY27 results update (dated 5-Nov-2026, the trading day after the results, filed 4-Nov-2026 after the
// market close; the earnings call was held on the afternoon of 5-Nov-2026).
// Writes data/raw/JMFINANCIL/research/updates/Q2FY27.json, read by public/update.html.
// The lender engine models the consolidated group, calibrated to our segment build (assumptions.build). The target is a sum of
// the parts carried as an implied multiple of Sep-28E book (method as at initiation, JMFINANCIL.ctx1.js / JMFINANCIL.sotp.js).
// This script recomputes the SOTP on the Sep-2026 segment books (Q2FY27 deck p.10) and the revised segment paths; the fee
// multiples (13.5x base, 17x bull, 11.5x bear) are the initiation's. If the implied multiples move it writes them to
// assumptions.json and asks for a rebuild (run it twice).
// Usage: node src/model.js JMFINANCIL && node tools/authoring/JMFINANCIL.update-Q2FY27.js
//        (if it says "rebuild": node src/model.js JMFINANCIL && node tools/authoring/JMFINANCIL.update-Q2FY27.js)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JMFINANCIL', 'research');
const AF = path.join(RD, 'assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JMFINANCIL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(AF, 'utf8'));
const OLDM = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'JMFINANCIL.json'), 'utf8')); // initiation model (30-Sep-2026)
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`JMFINANCIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, OF = OLDM.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const med = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E
// House price: NSE bhavcopy close (ClsPric) on 5-Nov-2026. The engine has no close on file for that date (Screener's series is
// weekly: 107.78 on 30-Oct), so the update uses the bhavcopy close and its own upside; Team A adds the close before publishing.
const PRICE = 108.79, PRICE_RESULTS_DAY = 113.95; // 5-Nov and 4-Nov-2026 NSE closes
const rateOf = up => (up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL');

// ---- Sum of the parts on Sep-2026 segment books (same conventions as JMFINANCIL.ctx1.js) --------------------------------
// Segment capital incl. NCI (excl. SR holders) at 30-Sep-2026, deck p.10: CACM 988, Private Markets 6,756, Wealth 1,210,
// Asset Management 86, Home Loans 871, Treasury and others 1,359; NCI 277; net worth after NCI 10,993.
const CAP = { pm: 6756, am: 86, hl: 871, tr: 1359 }, NCI = 277, NW_SEP26 = 10993;
const nciAm = 0.405 * CAP.am, nciHl = 0.035 * CAP.hl, nciArc = NCI - nciAm - nciHl;
const book0 = { pm: CAP.pm - nciArc, hl: CAP.hl - nciHl, tr: CAP.tr };
const nwTarget = F.netWorth[0] + 0.5 * (F.netWorth[1] - F.netWorth[0]); // Sep-2027 target date
const grow = nwTarget / NW_SEP26;
const book = { pm: book0.pm * grow, hl: book0.hl * grow, tr: book0.tr * grow };
const SP = AS.build.segPat, Y = [0, 1, 2];
const feePat = Y.map(i => SP.cacm[i] + SP.wm[i] + SP.am[i]), feeSep = sep(feePat);
const pmRoe = med(SP.pm) / ((book0.pm + book.pm) / 2) * 100;
const ke = V.ke, g = AS.valuation.g;
const ROE = { pm: { base: pmRoe, bull: pmRoe + 3, bear: pmRoe - 2 }, hl: { base: 14, bull: 16, bear: 11 } };
const FEE_MULT = { base: 13.5, bull: 17, bear: 11.5 }; // initiation: own forward P/E median since Apr-2021 x the set's move
const jpbPm = r => r / ke, jpbHl = r => (r - g) / (ke - g);
const epsSep = sep(F.eps), bvSep = sep(F.bvps), sh = F.shares;
const feeK = { base: feeSep, bull: feeSep * sep(SC.bull.eps) / epsSep, bear: feeSep * sep(SC.bear.eps) / epsSep };
function sotp(k) {
  const fee = FEE_MULT[k] * feeK[k], pm = jpbPm(ROE.pm[k]) * book.pm, hl = jpbHl(ROE.hl[k]) * book.hl, tr = book.tr, eq = fee + pm + hl + tr;
  return { fee, pm, hl, tr, eq, perShare: eq / sh, implied: eq / sh / (k === 'base' ? bvSep : sep(SC[k].bvps)) };
}
const SOTP = { base: sotp('base'), bull: sotp('bull'), bear: sotp('bear') };
const prim = AS.valuation.blend.methods.find(m => m.role === 'primary');
const want = Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, Math.round(SOTP[k].implied * 10000) / 10000]));
if (['base', 'bull', 'bear'].some(k => prim.multiple[k] !== want[k])) {
  prim.multiple = want;
  prim.why = 'SOTP value per share expressed as a multiple of Sep-28E book: fee businesses on P/E (13.5x), Private Markets and home loans on justified P/B, treasury at book, on Sep-2026 segment books grown to Sep-2027. Set by tools/authoring/JMFINANCIL.update-Q2FY27.js (initiation: JMFINANCIL.sotp.js).';
  fs.writeFileSync(AF, JSON.stringify(AS, null, 1));
  console.log(`JMFINANCIL Q2FY27: implied multiples updated ${JSON.stringify(want)}; rebuild (node src/model.js JMFINANCIL) and run this script again.`);
  process.exit(0);
}
const SB = SOTP.base, ps = v => v / sh;
const OLD_SOTP = { fee: 7445, pm: 4219, hl: 910, tr: 1482, perShare: 146.99, feeSep: 551.5, pmRoe: 8.2 }; // initiation build (ctx2 printout)

// ---- Sources (all public by the 5-Nov-2026 close) ---------------------------------------------------------------------------
const SRC = {
  ppt: { t: 'JM Financial Q2FY27 investor presentation and results, filed with BSE/NSE on 4-Nov-2026 (after market hours)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=b19a4229-3df2-49a4-a23a-c658e54bf6fe.pdf' },
  call: { t: 'JM Financial Q2FY27 earnings call, 5-Nov-2026 (afternoon; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=59cba5c9-be04-4e92-9baf-b630aa5d6a11.pdf' },
  news: { t: 'CNBC-TV18 results story, 4-Nov-2026 (NII, PAT, segment highlights)', url: 'https://pro.edgex.exchange/en-US/news/article/jm-financial-q2-results-profit-down-nii-up' },
  scr: { t: 'Screener.in quarterly results (consolidated)', url: 'https://www.screener.in/company/JMFINANCIL/consolidated/' },
  bhav: { t: 'NSE equity bhavcopy, 4-Nov and 5-Nov-2026 (closing prices)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261105_F_0000.csv.zip' },
};

// ---- Q2FY27 actual vs the initiation path -----------------------------------------------------------------------------------
// GAM est. = the path stated at initiation (30-Sep-2026): each FY27E line less Q1FY27's actual, spread evenly over Q2-Q4. For the
// segments the initiation said so in words: CACM "Q1 32 + ~Rs80 cr a quarter", Private Markets "Q1 + ~Rs110 cr a quarter";
// the others are (FY27E - Q1) / 3. Q1FY27: revenue 1,201, finance cost 247, impairment 13, PBT 456, PAT 369, attributable 292.
const q3 = (fy, q1) => (fy - q1) / 3;
const est = { rev: q3(OF.sales[0], 1201), int: q3(OF.interest[0], 247), prov: q3(OF.provisions[0], 13), pbt: q3(OF.pbt[0], 456), pat: q3(OF.pat[0], 369), attr: q3(OF.patAttrib[0], 292),
  cacm: q3(270, 32), pm: q3(560, 228), wm: q3(105, 19), am: q3(-22, -5), hl: q3(90, 17) };
const act = { rev: 1032, int: 258, prov: -15, pbt: 323, pat: 228, attr: 240, eps: 2.5, cacm: 127, pm: 77, wm: 30, am: -10, hl: 18 };
est.eps = est.attr * act.eps / act.attr; // on the share base of the reported EPS (₹2.50 on ₹240 cr), so EPS and PAT variances agree
const q2fy26 = { rev: 1031, int: 254, prov: -8, pbt: 344, pat: 262, attr: 270, eps: 2.82, cacm: 142, pm: 77, wm: 30, am: -10, hl: 13 };
const q1 = { rev: 1201, int: 247, prov: 13, pbt: 456, pat: 369, attr: 292, eps: 3.05, cacm: 32, pm: 228, wm: 19, am: -5, hl: 17 };
const row = (k, key, f = 'n0', extra = {}) => ({ k, a: act[key], e: est[key], c: null, y: q2fy26[key], q: q1[key], f, ...extra });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Revenue from operations (₹ cr)', 'rev'),
    row('Finance cost (₹ cr)', 'int'),
    row('Impairment (₹ cr; negative = write-back)', 'prov'),
    row('PBT (₹ cr)', 'pbt'),
    row('PAT before minorities (₹ cr)', 'pat'),
    row('PAT, attributable (₹ cr)', 'attr'),
    row('EPS (₹)', 'eps', 'n2'),
    row('Segment PAT: Corporate Advisory & Capital Markets (₹ cr)', 'cacm'),
    row('Segment PAT: Private Markets (₹ cr)', 'pm'),
    row('Segment PAT: Wealth Management (₹ cr)', 'wm'),
    row('Segment PAT: Asset Management, loss (₹ cr)', 'am'),
    row('Segment PAT: Affordable Home Loans (₹ cr)', 'hl'),
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1FY27, evenly over Q2-Q4 (CACM ~₹80 cr and Private Markets ~₹110 cr a quarter, as stated at initiation). Segment PAT after minorities, company basis; Treasury and others −₹2 cr (our ~₹6 cr). Minorities were a ₹12 cr credit in Q2 (Q1: a ₹77 cr charge on ARC gains), so attributable PAT is above PAT before minorities. EPS: company-reported; GAM est. on the same share base. No dated pre-results consensus was found: street coverage of JM Financial is thin.`,
  src: [SRC.ppt, SRC.scr, SRC.news],
};

const ops = {
  verticalsHead: 'Segment revenue, Q2FY27', geosHead: 'Books and AUM, Sep-2026', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Corporate Advisory & Capital Markets: ₹307 cr', 122.5, -4.5], ['Private Markets: ₹254 cr', -57.4, -11.7], ['Wealth Management: ₹353 cr', 0.9, 7.1], ['Asset Management: ₹16 cr', -23.8, 40.9], ['Affordable Home Loans: ₹133 cr', 8.1, 21.8], ['Treasury and others: ₹40 cr', -21.6, -37.7], ['Total operating revenue: ₹1,056 cr', -13.8, 1.1]],
  geos: [['Private Markets standard loans: ₹4,748 cr', 18.4, 22], ['Private Markets disbursements: ₹977 cr', 17.6, 101], ['Wealth loans: ₹2,558 cr', 5.8, 30], ['Wealth recurring AUM ex loans: ₹37,038 cr', null, 16], ['Home-loan AUM: ₹3,929 cr', 5.8, 30], ['Home-loan disbursements: ₹331 cr', null, 48], ['MF average AUM: ₹13,500 cr', null, -9.4]],
  kpis: [
    ['Net revenue (₹ cr)', '712', '883', 'H1 ₹1,595 cr, +7% YoY; company basis, net of finance cost'],
    ['Net interest income (₹ cr)', '179', 'n.d.', '+33% YoY; interest income ₹437 cr (+12%)'],
    ['Fees, commission & brokerage (₹ cr)', '520', '~377', '+38% QoQ on investment-banking deals'],
    ['ECM deals closed', '26 (~₹83,000 cr)', 'n.d.', '#1 in IPOs + QIPs by value in H1FY27'],
    ['Filed IPO pipeline', '₹1.3 lakh cr (48)', '~₹1.5 lakh cr (60)', 'Excludes Jio Platforms; more filings due in Q3-Q4'],
    ['Private Markets ROE, annualised (%)', '10.7', '17.4', 'Q1 had a large ARC resolution'],
    ['Private Markets cash (₹ cr) / D/E', '1,691 / 0.8x', '3,077 / n.d.', 'Cash went into loans; D/E 0.9x at Mar-26; borrowing resumes in Q3'],
    ['Wealth RMs and sales staff', '948', '1,004', 'Cut for productivity; wealth broke even in September'],
    ['Home loans GNPA / NNPA (%)', '1.1 / 0.7', 'n.d.', 'Q2FY26 1.6 / 1.0; average ticket ~₹10.5 lakh'],
    ['Net worth (₹ cr) / BVPS (₹)', '10,993 / 114.9', '10,899 / 113.9', 'Gross D/E 1.0x; H1 ROE 9.8% annualised'],
    ['Interim dividend (₹/share)', '1.65', 'n.a.', '+10% on FY26\'s ₹1.50; ₹7.6 paid over six quarters'],
  ],
  src: [SRC.ppt, SRC.call, SRC.news, { t: 'Segment revenue QoQ derived from H1FY27 less Q2FY27 (deck p.20)' }],
};

const quotes = [
  ['Vishal Kampani, Vice Chairman & MD', 'We still have INR130,000 crores worth of transactions, which are already filed with the regulator for execution over the next 12 months.'],
  ['Vishal Kampani, Vice Chairman & MD', 'We have approximately lost INR45 crores-INR50 crores of revenue purely because of the environment being difficult. Many of the deal sizes were reduced.'],
  ['Vishal Kampani, Vice Chairman & MD', 'I would think 15% is a very reasonable number to assume for the rest of the year.'],
  ['Vishal Kampani, Vice Chairman & MD', 'We have reached the bottom of our debt equity in this business, which currently is at 0.8x. I can confidently say that we have bottomed.'],
  ['Vishal Kampani, Vice Chairman & MD', 'Then you will have a full year of profitability in FY28, which is a delay roughly of three or four quarters from where we originally planned it.'],
  ['Vishal Kampani, Vice Chairman & MD', 'The six-month lockup expires in March 2027, which releases a significant portion of liquidity for us.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// ---- Change in estimates: old = the initiation build (frozen model), new = this build ----------------------------------------
const OSEG = { cacm: [270, 370, 410], pm: [560, 520, 560], wm: [105, 150, 185], am: [-22, -12, 0] };
const oldFee = Y.map(i => OSEG.cacm[i] + OSEG.wm[i] + OSEG.am[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue from operations (₹ cr)', old: OF.sales, neu: F.sales, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: OF.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision profit (₹ cr)', old: OF.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT before minorities (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', old: OF.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: OF.eps, neu: F.eps, f: 'n2' },
    { k: 'Fee businesses PAT: CACM + Wealth + AMC (₹ cr)', old: oldFee, neu: feePat, f: 'n0' },
    { k: 'Private Markets PAT (₹ cr)', old: OSEG.pm, neu: SP.pm, f: 'n0' },
    { k: 'ROE (%)', old: OF.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Loan growth (%)', [10, 12, 13], AS.aumGrowth],
    ['CACM PAT (₹ cr)', OSEG.cacm, SP.cacm],
    ['Wealth PAT (₹ cr)', OSEG.wm, SP.wm],
    ['Credit cost (% avg. loans)', [0.4, 0.6, 0.6], AS.creditCost],
    ['Cost of funds (%)', [8.4, 8.3, 8.3], AS.costOfFunds],
    ['Payout (%)', [40, 40, 40], AS.payout],
  ],
};

const up = (V.tp / PRICE - 1) * 100, rating = rateOf(up), epsChg = i => pc1((F.eps[i] / OF.eps[i] - 1) * 100);
const pb = V.blend.methods.find(m => m.key === 'pb'), pe = V.blend.methods.find(m => m.key === 'pe'), jpb = V.blend.methods.find(m => m.key === 'jpb'), ri = V.blend.methods.find(m => m.key === 'ri');
const fall = (PRICE / prev.price - 1) * 100, day = (PRICE / PRICE_RESULTS_DAY - 1) * 100;
const out = {
  symbol: 'JMFINANCIL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Investment banking carries the quarter as ARC gains pause; target ₹${n0(V.tp)}, upgraded to ${rating} on the price fall`,
  verdict: `In line at the group level, but the mix moved: investment banking beat, Private Markets missed. We trim FY27-29E EPS by about 2% and the sum-of-the-parts target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock has fallen ${Math.abs(Math.round(fall))}% since our initiation to ₹${PRICE}, so the upside is now ${Math.round(up)}%: we move to ${rating}.`,
  takeaways: [
    `Attributable PAT ₹${act.attr} cr (−11% YoY) was in line with our ~₹${Math.round(est.attr)} cr path, but not by segment. Corporate Advisory & Capital Markets earned ₹127 cr (4x QoQ; our ~₹${Math.round(est.cacm)} cr) on 26 ECM deals of ~₹83,000 cr. Private Markets earned ₹77 cr (our ~₹${Math.round(est.pm)} cr): no large ARC resolution this time, and a mark-to-market loss on the Gokaldas Exports stake.`,
    'Lending is growing again. Private Markets disbursed ₹977 cr (2x YoY) and standard loans rose 18% QoQ to ₹4,748 cr, paid for from cash (₹3,077 cr to ₹1,691 cr); management says leverage (0.8x) has bottomed and borrowing resumes in Q3. Wealth loans +30% YoY, home-loan AUM +30%.',
    'Wealth earned ₹30 cr and broke even in September, but management now expects a full year of profit only in FY28, three to four quarters late. The AMC lost ₹10 cr; its first Pre-IPO fund closed with ₹700 cr of commitments. Interim dividend ₹1.65 (+10%).',
    `What changed: FY27E CACM up (₹340 cr from ₹270 cr), FY27E Private Markets down (₹495 cr from ₹560 cr), wealth, AMC and treasury trimmed; loan growth 20% in FY27E. EPS ${epsChg(0)} / ${epsChg(1)} / ${epsChg(2)} for FY27-29E; SOTP ₹${SB.perShare.toFixed(1)} a share (was ₹${OLD_SOTP.perShare.toFixed(1)}). The rating change is the price: the stock fell ${Math.abs(day).toFixed(1)}% on 5-Nov.`,
  ],
  results, ops, quotes,
  view: [
    `Our initiation case was that JM is a mixed group earning about 10% on equity, below its 13.7% cost of equity, so it deserves to trade near book; HOLD because the price already said so. Q2 does not change that: H1 annualised ROE was 9.8%. It did show the two big earners taking turns (ARC gains in Q1, investment banking in Q2) and two things that can lift returns: the filed IPO pipeline is now being executed, and Private Markets is lending again with room to borrow (limit 4x, now 0.8x).`,
    `Estimates. CACM FY27E rises to ₹340 cr: H2 ~₹182 cr against ₹128 cr in H2FY26. Management called 15% growth for FY27 "very reasonable" (~₹400 cr), but that needs H2 almost double last year's, in a market that cut ₹10,000 cr from filed deal sizes in Q2; we do not bank it. Private Markets FY27E falls to ₹495 cr: core earnings ~₹80 cr a quarter plus part of the gain on the large account resolved in NCLT in October. Management still targets ~₹250 cr of impairment write-backs in FY27 (₹15 cr so far); that is upside, not in our numbers. We trim wealth (FY28-29E) for the delay, widen AMC losses and cut treasury income as cash moves into loans. Attributable PAT: ₹${n0(F.patAttrib[0])} / ${n0(F.patAttrib[1])} / ${n0(F.patAttrib[2])} cr (about −2%).`,
    `Valuation. The SOTP falls ₹${(OLD_SOTP.perShare - SB.perShare).toFixed(1)} a share: Sep-28E fee-business PAT is ₹${n0(feeSep)} cr (was ₹${n0(OLD_SOTP.feeSep)} cr) and Private Markets' ROE ${r1(pmRoe)}% (was ${OLD_SOTP.pmRoe}%) gives ${jpbPm(ROE.pm.base).toFixed(2)}x book (was 0.60x). The upgrade is about price, not earnings: at ₹${PRICE} the stock trades at ${(PRICE / 114.9).toFixed(2)}x Sep-2026 book and ${(PRICE / F.eps[1]).toFixed(1)}x FY28E EPS. One unvalued item: management says much of the holding company's liquidity is in NSE shares, listed recently and locked up until March 2027; the stake's size is not disclosed, so we keep treasury at book.`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `= ${pb.mult.toFixed(2)}x Sep-28E book ₹${r1(bvSep)}; parts below`, Math.round(SB.perShare)],
      ['Fee businesses (CACM, wealth, AMC)', `${FEE_MULT.base}x Sep-28E segment PAT ₹${n0(feeSep)} cr`, Math.round(ps(SB.fee))],
      ['Private Markets', `${jpbPm(ROE.pm.base).toFixed(2)}x book ₹${n0(book.pm)} cr (ROE ${r1(pmRoe)}% ÷ Ke ${ke}%)`, Math.round(ps(SB.pm))],
      ['Affordable home loans (96.5%)', `${jpbHl(ROE.hl.base).toFixed(2)}x book ₹${n0(book.hl)} cr (ROE 14%, g ${g}%)`, Math.round(ps(SB.hl))],
      ['Treasury and others', `1.0x book ₹${n0(book.tr)} cr`, Math.round(ps(SB.tr))],
      ['Group P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(epsSep)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E book (ROE 13%)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${ke}%, ROE fading to 13%`, Math.round(ri.value)],
    ],
    text: `Method and multiples unchanged: fee businesses at 13.5x (JM's own forward P/E median since Apr-2021 lifted by the broking-and-wealth set's move), Private Markets and home loans at justified P/B, treasury at book, no extra holding discount. Segment books are now the Sep-2026 figures (deck p.10) grown to Sep-2027 at the group's book growth. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}; ₹${SB.perShare.toFixed(1)} before rounding), ${Math.round(up)}% above the 5-Nov-2026 NSE close of ₹${PRICE}; the stock closed at ₹${PRICE_RESULTS_DAY} on 4-Nov, before the results.`,
    scen: [['Bear', SC.bear.tp, AS.scenarios.bear.narrative], ['Base', V.tp, 'SOTP as above'], ['Bull', SC.bull.tp, 'IPO pipeline executes in H2FY27, wealth productivity improves, ARC recoveries and write-backs come through; ROE reaches the mid-teens']],
  },
  risks: [
    `Primary markets shut again: the fee businesses are ~₹${Math.round(ps(SB.fee))} of our ₹${Math.round(SB.perShare)} SOTP, and CACM fees fall with deal sizes.`,
    'Private Markets: ARC resolutions slip or SRs are marked down; mark-to-market losses on equity holdings (Gokaldas Exports).',
    'Credit: bespoke and real-estate loans grow ~20% as leverage rises from 0.8x; the non-core book is still running off.',
    'Wealth: profitability slips again as hiring restarts in FY28; broking revenue stays weak after regulatory changes.',
    'Capital allocation and regulation: the use of liquidity freed in 2027 (NSE shares) is undecided; JM was sanctioned by RBI and SEBI in 2024 over IPO financing.',
  ],
  estimates,
  keyFinNote: 'Consolidated lender model. Revenue = revenue from operations. EBITDA: FY25-26 = Screener operating profit, before finance cost; FY27-29E = the lender engine figure, after finance cost and impairment, so the two are not comparable. PAT before minorities; EPS on attributable profit.',
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the Q2FY27 results and investor presentation filed after the market on 4-Nov-2026, the earnings call held on the afternoon of 5-Nov-2026 (transcript filed later), results-day news, and the 4-Nov and 5-Nov-2026 NSE closing prices (bhavcopy). No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JMFINANCIL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%, bull ${out.bull} bear ${out.bear}; SOTP ₹${SB.perShare.toFixed(1)} (fee ${ps(SB.fee).toFixed(1)}, pm ${ps(SB.pm).toFixed(1)}, hl ${ps(SB.hl).toFixed(1)}, tr ${ps(SB.tr).toFixed(1)}); est attr PAT ${Math.round(est.attr)} vs act ${act.attr}; EPS ${F.eps.map(v => v.toFixed(2)).join('/')}`);
