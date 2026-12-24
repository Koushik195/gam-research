// Tube Investments of India Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 board meeting;
// the earnings call was held on the morning of 6-Nov-2026). Writes data/raw/TIINDIA/research/updates/Q2FY27.json.
// Step 1 (syncParts) re-marks the SOTP parts in assumptions.json: the standalone core profit from the revised drivers
// at the unchanged 19x / 21x / 15.5x, the CG Power and Shanthi Gears stakes at the 6-Nov-2026 closes, the unchanged
// 34% / 0% / 65% holding-company discounts. If the parts change it stops: rebuild the model and run it again.
// Usage: node src/model.js TIINDIA && node tools/authoring/TIINDIA.update-Q2FY27.js && node src/model.js TIINDIA
//        && node tools/authoring/TIINDIA.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TIINDIA', 'research');
const AF = path.join(RD, 'assumptions.json');
const DATE = '2026-11-06';
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// ---- 1) SOTP parts at the update date -----------------------------------------------------------------------
const CG_PX = 773.0, SG_PX = 489.85; // NSE closes 6-Nov-2026 (Screener daily series)
const CG_SH = 88.6485532; // TII's CG Power shares (AR FY26 note 6a), unchanged
const SG_SH = 5.4057475 / 0.7046 * 0.7316; // 73.16% of Shanthi Gears' ~7.67 cr shares after TII's Rs78 cr investment in Q2 (call; Screener shareholding Sep-2026)
const SAM = { base: 19, bull: 21, bear: 15.5 }, DISC = { base: 34, bull: 0, bear: 65 }; // unchanged from the initiation
const TIC = { base: 1000, bull: 1576, bear: -473 }, OTHER = 698; // unchanged (see valuation text)
function saPath(A, gD = 0, mD = 0) {
  const s = A.segments.find(x => x.key === 'sa'), B = A.saBuild, T = B.taxRate / 100; let r = s.base;
  return A.years.map((y, i) => { r *= 1 + (s.growth[i] + gD) / 100; const e = r * (s.marginPct[i] + mD) / 100; return (e - B.dep[i] + B.otherIncomeExDiv[i] - B.interest[i]) * (1 - T); });
}
function syncParts() {
  const A = JSON.parse(fs.readFileSync(AF, 'utf8'));
  const d = k => A.scenarios[k].segments.sa;
  const pat = { base: saPath(A), bull: saPath(A, d('bull').growthDelta, d('bull').marginDelta), bear: saPath(A, d('bear').growthDelta, d('bear').marginDelta) };
  const sep = k => (pat[k][1] + pat[k][2]) / 2;
  const cgMv = CG_SH * CG_PX, sgMv = SG_SH * SG_PX, L = cgMv + sgMv, cs = ['base', 'bull', 'bear'];
  const of = f => Object.fromEntries(cs.map(c => [c, Math.round(f(c))]));
  const next = [
    { name: 'TII standalone businesses: P/E on Sep-28E core EPS', adj: of(c => SAM[c] * sep(c)),
      metricLabel: `Sep-28E core profit (½ FY28E + ½ FY29E, before CG/Shanthi dividends) ₹${n0(sep('base'))} cr × ${SAM.base}x (bull ${SAM.bull}x on ₹${n0(sep('bull'))} cr, bear ${SAM.bear}x on ₹${n0(sep('bear'))} cr)`,
      note: 'Multiple unchanged from the initiation: TII\'s own pre-CG forward P/E (median 20.8x) cut by the auto-component de-rating. Profit revised for Q2FY27.' },
    { name: 'CG Power: 56.29% stake at market', adj: of(() => cgMv), metricLabel: `88.6 cr shares × ₹${CG_PX.toFixed(2)} (NSE close, 6-Nov-2026)`, note: 'Subsidiary; 88,64,85,532 shares (AR FY26 note 6a).' },
    { name: 'Shanthi Gears: 73.16% stake at market', adj: of(() => sgMv), metricLabel: `${SG_SH.toFixed(2)} cr shares × ₹${SG_PX.toFixed(2)} (NSE close, 6-Nov-2026)`, note: 'Stake raised from 70.46% to 73.16% in Q2FY27 (₹78 cr invested; Q2FY27 call).' },
    { name: 'Less: holding-company discount on the listed stakes', adj: of(c => -DISC[c] / 100 * L), metricLabel: `Discount × listed stakes ₹${n0(L)} cr (base ${DISC.base}%, bull ${DISC.bull}%, bear ${DISC.bear}%)`, note: 'Unchanged from the initiation (TII\'s own discount at 21 quarter-ends since Jun-2021).' },
    { name: 'TI Clean Mobility: TII\'s investment', adj: of(c => TIC[c]), metricLabel: 'Base: TII\'s cost ₹1,000 cr at initiation; bull: Mar-26 fair-value mark plus the ₹500 cr programme ₹1,576 cr; bear: equity worth nothing and the ₹500 cr programme lost (PV ₹473 cr)', note: 'TII put ₹250 cr of the ₹500 cr programme in during Q2FY27 from standalone cash, which the SOTP does not count separately: line left unchanged.' },
    { name: 'Other unlisted subsidiaries at cost', adj: of(() => OTHER), metricLabel: 'TI Medical ₹265 cr, 3xper ₹310 cr, Kcaltech ₹62 cr, Financière C10 (Sedis) ₹61 cr', note: 'At TII\'s cost (AR FY26 note 6a; Q1FY27 deck).' },
  ];
  const changed = JSON.stringify(A.valuation.parts) !== JSON.stringify(next);
  if (changed) { A.valuation.parts = next; fs.writeFileSync(AF, JSON.stringify(A, null, 1)); }
  return { changed, sep, cgMv, sgMv, L };
}
const SP = syncParts();
if (SP.changed) { console.log('TIINDIA Q2FY27: SOTP parts updated in assumptions.json. Run node src/model.js TIINDIA, then this script again.'); process.exit(0); }

// ---- 2) The update -------------------------------------------------------------------------------------------
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TIINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
if (M.meta.asOf !== DATE) throw new Error(`TIINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];

const SRC = {
  call: { t: 'Tube Investments Q2FY27 earnings call, 6-Nov-2026 (hosted by IIFL Capital; transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/049e08e5-992d-41d1-8387-a47998ef8929.pdf' },
  res: { t: 'TII unaudited results for the quarter ended 30-Sep-2026, approved by the Board on 5-Nov-2026 (consolidated and standalone; segment figures as read out on the call)', url: 'https://www.bseindia.com/stock-share-price/tube-investments-of-india-ltd/tiindia/540762/' },
  scr: { t: 'Screener.in quarterly results (TII consolidated incl. Profit for EPS; CG Power; Shanthi Gears) and daily closes (6-Nov-2026: TII ₹2,170.00, CG Power ₹773.00, Shanthi Gears ₹489.85)', url: 'https://www.screener.in/company/TIINDIA/consolidated/' },
};

// GAM's Q2 estimate: the initiation's FY27E for each block less the Q1FY27 actual, spread evenly over Q2-Q4
// (initiation drivers: TII standalone +13% / 11.5% EBITDA margin; CG Power +15% / 12.5%; Shanthi Gears -5% / 16%;
// residual +40% / -24%). Q1 actuals: standalone revenue 2,366 and EBITDA ~246 (10.4%); CG 3,281 / 397; Shanthi 115 / 15;
// residual 453 / -110. Attributable PAT: FY27E ₹808 cr less Q1 ₹169 cr, over three quarters.
const blk = (fyRev, fyMg, q1Rev, q1E) => ({ rev: (fyRev - q1Rev) / 3, ebitda: (fyRev * fyMg / 100 - q1E) / 3 });
const eSa = blk(8556 * 1.13, 11.5, 2366, 246), eCg = blk(12418 * 1.15, 12.5, 3281, 397), eSg = blk(519 * 0.95, 16, 115, 15), eRes = blk(1354 * 1.4, -24, 453, -110);
const est = { rev: eSa.rev + eCg.rev + eSg.rev + eRes.rev, ebitda: eSa.ebitda + eCg.ebitda + eSg.ebitda + eRes.ebitda, pat: (init.estimates.pat[0] - 169) / 3 };
est.eps = est.pat / sh;
const act = { rev: 7330, ebitda: 734, pbt: 643, pat: 249, eps: 12.87, sa: { rev: 2710, ebitda: 290, pbt: 253 }, cg: { rev: 3802, ebitda: 540, pbt: 559 }, sg: { rev: 128, ebitda: 23 }, res: { rev: 7330 - 2710 - 3802 - 128 } };
act.res.ebitda = act.ebitda - act.sa.ebitda - act.cg.ebitda - act.sg.ebitda;
const q1 = { rev: 6215, ebitda: 548, pbt: 461, pat: 169, eps: 8.71, sa: { rev: 2366, ebitda: 246 }, cg: { rev: 3281, ebitda: 397 }, sg: { rev: 115, ebitda: 15 }, res: { rev: 453, ebitda: -110 } };
const py = { rev: 5523, ebitda: 544, pbt: 459, pat: 187, eps: 9.65, sa: { rev: 2119, ebitda: 282 }, cg: { rev: 2923, ebitda: 377 }, sg: { rev: 132, ebitda: 27 }, res: { rev: 349, ebitda: 544 - 282 - 377 - 27 } };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: py.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: py.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(py), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: null, c: null, y: py.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: py.pat, q: q1.pat, f: 'n0', note: 'After minorities (Rs172 cr in Q2)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: py.eps, q: q1.eps, f: 'n2' },
    { k: 'TII standalone revenue (₹ cr)', a: act.sa.rev, e: eSa.rev, c: null, y: py.sa.rev, q: q1.sa.rev, f: 'n0' },
    { k: 'TII standalone EBITDA margin (%)', a: mg(act.sa), e: mg(eSa), c: null, y: mg(py.sa), q: mg(q1.sa), f: 'pct', bp: true, note: 'GAM estimate from reported PBT' },
    { k: 'CG Power revenue (₹ cr)', a: act.cg.rev, e: eCg.rev, c: null, y: py.cg.rev, q: q1.cg.rev, f: 'n0' },
    { k: 'CG Power EBITDA margin (%)', a: mg(act.cg), e: mg(eCg), c: null, y: mg(py.cg), q: mg(q1.cg), f: 'pct', bp: true },
    { k: 'EV and new ventures revenue (₹ cr)', a: act.res.rev, e: eRes.rev, c: null, y: py.res.rev, q: q1.res.rev, f: 'n0', note: 'Residual: consolidated less TII, CG, Shanthi' },
    { k: 'EV and new ventures EBITDA margin (%)', a: mg(act.res), e: mg(eRes), c: null, y: mg(py.res), q: mg(q1.res), f: 'pct', bp: true, note: 'EBITDA loss ₹119 cr (GAM est. ₹115 cr; Q1 ₹110 cr)' },
  ],
  note: 'GAM est. = the initiation\'s FY27E for each block less the Q1FY27 actual, spread evenly over Q2-Q4 (standalone +13% at 11.5% EBITDA margin; CG Power +15% at 12.5%; Shanthi Gears -5% at 16%; EV/new ventures +40% at -24%); PAT = FY27E ₹808 cr less Q1, over three quarters. Standalone EBITDA is our estimate (PBT ₹253 cr + ~₹52 cr depreciation + ~₹3 cr interest - ~₹18 cr non-dividend other income); the residual block is derived from it. No pre-results consensus was found in our sources.',
  src: [SRC.res, SRC.call, SRC.scr],
};

// Page columns are fixed ("Industry vertical" / "Geography", "QoQ CC" / "YoY CC"): we use them for business
// segments and group companies, with growth in rupees (TII has no constant-currency reporting).
const gr = (n, a, q, y) => [n, r1((a / q - 1) * 100), r1((a / y - 1) * 100)];
const ops = {
  verticals: [gr('Engineering (TII)', 1828, 1566, 1382), gr('Metal formed products (TII)', 473, 408, 408), gr('Mobility: cycles (TII)', 247, 250, 194), gr('Others (TII)', 260, 256, 227), gr('TII standalone', 2710, 2366, 2119)],
  geos: [gr('CG Power (56%)', 3802, 3281, 2923), gr('Shanthi Gears (73%)', 128, 115, 132), gr('EV and new ventures (residual)', act.res.rev, q1.res.rev, py.res.rev), gr('Consolidated', 7330, 6215, 5523)],
  kpis: [
    ['Growth columns above', 'QoQ / YoY', '', 'Revenue growth in rupees (not constant currency); group companies on the right'],
    ['Engineering PBIT (₹ cr) / margin', '171 / 9.4%', '153 / 9.8%', 'Q2FY26: ₹164 cr / 11.9%; steel pass-through lags 1-2 quarters'],
    ['Metal formed products PBIT (₹ cr) / margin', '49 / 10.4%', '28 / 6.9%', 'Q2FY26: ₹44 cr / 10.8%'],
    ['Standalone PBT (₹ cr) / ROIC', '253 / 44%', '213 / 41%', 'Q2FY26: ₹250 cr / 44%; FCF ₹167 cr'],
    ['Standalone volume growth (YoY)', '~15%', '~17% (engineering)', 'Rest of the 28% revenue growth is raw-material pass-through'],
    ['CG Power PBT (₹ cr)', '559', '423', '+44% YoY; EBITDA margin 14.2% (Q1 12.1%)'],
    ['TICMPL revenue (₹ cr)', '476', 'n.a.', 'H1 revenue above all of FY26'],
    ['EV volumes: e-trucks / e-3W / e-SCV / e-tractors', '311 / 2,242 / 483 / 50', '86 / 1,924 / 347 / 22', '~25% share in e-trucks, e-SCV and e-tractors'],
    ['TII investment in subsidiaries (₹ cr)', '412', '', 'TICMPL ₹250 cr (CCPS), Shanthi Gears ₹78 cr; TICMPL cash ~₹350 cr'],
  ],
  src: [SRC.call, SRC.scr],
};

const quotes = [
  ['Mukesh Ahuja, MD', 'At a TI level, approximately, you can consider about 15% there is a volume growth, and rest is coming on account of the raw material price increases.', 'call'],
  ['Mukesh Ahuja, MD', 'It takes about one quarter to two quarters to settle prices with our customers and the OEMs ... as of now, we are confident we will be able to recover fully, in the next one or two quarters.', 'call'],
  ['Mukesh Ahuja, MD (asked whether H2FY27 and FY28 catch up the H1 shortfall in absolute profit)', '100% yes.', 'call'],
  ['Jalaj Gupta, MD, TICMPL', 'We are definitely targeting at least one business, which is our truck business, to be an EBITDA breakeven in Q4 this year and two businesses, to be, EBITDA break even, maybe in Q4 of next financial year.', 'call'],
  ['Jalaj Gupta, MD, TICMPL', 'We have been hit by very high cell price increase ... the adverse rupee in terms of the exchange rate and third is like TI, adverse commodity price increase.', 'call'],
  ['AN Meyyappan, CFO', 'TICMPL currently, they are having a cash of around Rs.350 Crores in hand ... for current financial year, it is sufficient.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segM = k => F.seg[k].adjEbitda.map((e, i) => r1(e / F.seg[k].revenue[i] * 100));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT attributable (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['TII standalone revenue growth (%)', [13, 10, 10], [19, 10, 10]],
    ['TII standalone EBITDA margin (%)', [11.5, 12.3, 12.5], segM('sa')],
    ['CG Power revenue growth (%)', [15, 16, 15], [20, 16, 15]],
    ['CG Power EBITDA margin (%)', [12.5, 13.2, 13.6], segM('cg')],
    ['EV/new ventures revenue growth (%)', [40, 35, 30], [60, 35, 30]],
    ['EV/new ventures EBITDA margin (%)', [-24, -15, -8], segM('res')],
  ],
};

const P = M.research?.assumptions?.valuation?.parts || JSON.parse(fs.readFileSync(AF, 'utf8')).valuation.parts;
const pp = i => P[i].adj.base;
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'TIINDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes and CG Power carry the quarter; standalone margin waits for steel pass-through. Estimates up, target down on CG Power\'s price; BUY retained',
  verdict: `A beat on the consolidated numbers: revenue +33% YoY and attributable PAT +33%, 9% and 17% above our path. We raise FY27-29E EPS by ${Math.round((ne[0] / oe[0] - 1) * 100)}% / ${Math.round((ne[1] / oe[1] - 1) * 100)}% / ${Math.round((ne[2] / oe[2] - 1) * 100)}%, but the sum of the parts falls to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) as CG Power is re-marked 9.5% lower; at ₹${n0(M.price.last)} the upside is ${Math.round(upside)}%: ${rating}.`,
  takeaways: [
    `Consolidated revenue ₹${n0(act.rev)} cr (+33% YoY, +18% QoQ), EBITDA ₹${n0(act.ebitda)} cr (10.0%), attributable PAT ₹${act.pat} cr (+33% YoY, +47% QoQ; EPS ₹${act.eps}). CG Power did most of the work: revenue +30%, PBT +44%, EBITDA margin 14.2%.`,
    'TII standalone revenue +28% to ₹2,710 cr (~15% volume, the rest steel pass-through), but PBT only ₹253 cr (₹250 cr): engineering PBIT margin fell to 9.4% from 11.9% as price resets lag steel by one or two quarters. Management says it will recover fully and catch up H1\'s profit shortfall.',
    'TICMPL revenue ₹476 cr (H1 above all of FY26) and e-truck volumes 311 (Q1: 86), but cell prices and the rupee lifted costs; the truck business targets EBITDA break-even in Q4FY27. TII put in ₹250 cr; TICMPL has ~₹350 cr cash, enough for FY27.',
    `What changed: higher revenue for every block (pass-through, CG Power, EV) and a slightly lower standalone % margin; EPS up. The target falls 6% only because CG Power closed at ₹773 on 6-Nov (₹854 at initiation): the listed stakes take ₹259 a share off the target, higher standalone earnings add ₹33.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is two stories. Growth is better than we modelled everywhere: standalone volumes ~15%, CG Power +30% with margin above 14%, TICMPL revenue more than doubling YoY. Profitability in the core is worse: the standalone business earned the same PBT on 28% more revenue, because steel costs ran ahead of customer price resets. That is a timing issue on management\'s account (contracts reset with retrospective effect over one or two quarters), and the record supports it: the standalone EBITDA margin has been 12-13% in each of FY23-26.',
    'We raise FY27E standalone revenue growth to 19% (13%) and trim the % margin by 20-30 bp a year (pass-through inflates revenue, not profit); absolute standalone EBITDA rises 2-4%. CG Power moves to +20% revenue and a 13.2% margin for FY27E (H1: +22%, 13.2%). For EV and new ventures we lift revenue and narrow the loss ratio a little, but keep losses through FY29E: the break-even dates have slipped before.',
    'Net, FY27-29E consolidated EPS rises. The SOTP is dominated by CG Power at market (~95% of the listed value), so the target moves with CG Power\'s share price more than with TII\'s own earnings. We keep the method, the 19x standalone multiple and the 34% holding-company discount; at ₹2,170 the market prices the listed stakes at a ~69% discount (after the standalone at 19x and the unlisted at cost), wider than our 65% bear case.',
  ],
  valuation: {
    rows: [
      ['TII standalone (P/E)', P[0].metricLabel, Math.round(pp(0) / sh)],
      ['CG Power stake at market', P[1].metricLabel, Math.round(pp(1) / sh)],
      ['Shanthi Gears stake at market', P[2].metricLabel, Math.round(pp(2) / sh)],
      ['Less holding-company discount (34%)', P[3].metricLabel, Math.round(pp(3) / sh)],
      ['TICMPL and other unlisted at cost', 'TICMPL ₹1,000 cr; TI Medical, 3xper, Kcaltech, Sedis ₹698 cr', Math.round((pp(4) + pp(5)) / sh)],
    ],
    text: `Sum of the parts, per share on ${r1(sh)} cr shares. We keep the method, the standalone multiple (19x Sep-28E core profit, from TII's own pre-CG forward P/E cut by the auto-component de-rating) and the 34% holding-company discount (median since Sep-2024), and re-mark the listed stakes at the 6-Nov-2026 closes (CG Power ₹773, Shanthi Gears ₹489.85). The TICMPL line is unchanged: the ₹250 cr TII put in during Q2 came from standalone cash, which the SOTP does not count separately. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 6-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 5.7% on 6-Nov from ₹2,300 on 5-Nov.`,
    scen: [['Bear', SC.bear.tp, '65% discount (level at initiation), standalone margins stay near Q1, TICMPL worth nothing'], ['Base', V.tp, '19x Sep-28E core profit; stakes at market less 34%'], ['Bull', SC.bull.tp, 'No discount, 21x standalone, faster EV break-even']],
  },
  risks: [
    'CG Power\'s share price: ~95% of the listed value; a 10% move in CG Power moves our target by about 7%.',
    'Steel pass-through takes longer than one or two quarters, or volumes slow as prices rise.',
    'TICMPL: cell prices, the rupee and Chinese competition in e-trucks delay break-even; more capital from TII in FY28.',
    'Capital allocation: management plans new businesses and adjacencies with surplus cash from TII and CG Power.',
    'The holding-company discount widens further (it was ~65% at initiation).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results, the 6-Nov-2026 earnings call (the transcript, filed later, is cited for the call), Screener quarterly data and the 6-Nov closing prices. The investor presentation, filed later, and broker notes dated after 6-Nov are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TIINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; bull ${out.bull} bear ${out.bear}; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS new ${ne.map(r1)} old ${oe.map(r1)}`);
