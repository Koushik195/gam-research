// RITES Q2FY27 results update (dated 5-Nov-2026: the trading day after the 4-Nov-2026 results, filed after the close; the
// earnings call was held on 5-Nov-2026 at 11:00 IST, before the close). Writes data/raw/RITES/research/updates/Q2FY27.json,
// read by public/update.html. New estimates/target/scenarios come from data/models/RITES.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js RITES && node tools/authoring/RITES.update-Q2FY27.js && node src/model.js RITES
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RITES', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RITES.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`RITES model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => (a != null && b ? r1((a / b - 1) * 100) : null);
// Price: the 5-Nov-2026 NSE close from Screener's daily price series (₹196.45; ₹197.05 on 4-Nov). The engine takes the exact
// close only from data/market/closes/<date>.json; until RITES is added there, the model's last price is the 30-Oct weekly point.
const PX = M.price.lastDate === DATE ? M.price.last : 196.45;
const up = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 5-Nov-2026).
const SRC = {
  res: { t: 'RITES unaudited results for Q2/H1FY27, investor presentation and press release (filed with NSE/BSE 4-Nov-2026), as reported by PSU Watch (4-Nov-2026, 17:46 IST), Equitybulls (4-Nov-2026, 22:01 IST) and InvestyWise (4-Nov-2026)', url: 'https://www.equitybulls.com/news/378552/rites-q2fy27-revenue-583-cr-pat-97-cr-declares-2nd-interim-dividend-of-1-9-share' },
  ppt: { t: 'RITES Q2FY27 investor presentation (segment revenue and results, order book by segment, order inflow), as reported by InvestyWise (4-Nov-2026) and multibagg.ai (5-Nov-2026)', url: 'https://www.investywise.com/rites-limited-investor-presentation-on-q2fy27-financial-results/' },
  book: { t: 'multibagg.ai, "RITES order book reaches Rs 9,388 crore, led by turnkey work" (5-Nov-2026; from the Q2FY27 presentation)', url: 'https://www.multibagg.ai/market-pulse/articles/rites-order-book-turnkey-work-ppt-cmw3eaz7v008f2mphcqwrabnn' },
  call: { t: 'RITES Q2FY27 and H1FY27 earnings conference call, 5-Nov-2026 11:00 IST (CMD Rahul Mithal; transcript filed with NSE later)', url: 'https://nsearchives.nseindia.com/corporate/RITES_13112026123401_IntimationSigned.pdf' },
  pl: { t: 'PL Capital, RITES Q2FY27 result update: "Exports slippage weighs on Q2", BUY, TP ₹265 (25x H1FY29E EPS), 5-Nov-2026', url: 'https://www.plindia.com/pl-research/rites-rite-in-q2fy27-result-update-exports-slippage-weighs-on-q2-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income; profit for EPS = after minorities) and daily price series', url: 'https://www.screener.in/company/RITES/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path the initiation stated. Consolidated revenue: Q2FY26 lines grown at the FY27E rates of
// the segment build (consultancy, REMC and power +6.5%, leasing +13%, turnkey +21%: Rs730 / Rs602 cr) plus the first Bangladesh
// rake (about Rs90 cr), which the initiation expected in the September quarter. EBITDA margin 21.5% (FY27E); other income,
// depreciation a quarter of FY27E; finance cost Rs1 cr; tax plus REMC minorities 32.7% (FY27E). Q2FY26 standalone segments:
// leasing 43, exports 61, turnkey 113 (segments.json, Q2FY26 presentation); consultancy line = consolidated revenue less these.
const Y = { rev: 548.53, lease: 43, exp: 61, turn: 113 }; Y.cons = Y.rev - Y.lease - Y.exp - Y.turn;
const est = { cons: Y.cons * 1.065, lease: Y.lease * 1.13, turn: Y.turn * 730 / 602, exp: 90 };
est.rev = est.cons + est.lease + est.turn + est.exp; est.ebitda = est.rev * 0.215; est.oi = 117 / 4; est.dep = 67.81 / 4;
est.pbt = est.ebitda + est.oi - est.dep - 1; est.patAll = est.pbt * (1 - 0.252); est.pat = est.pbt * (1 - 0.327); est.eps = est.pat / sh;
// Actuals (consolidated): revenue 556.83, PBT 131.01, PAT 97.06 before minorities (filing); EBITDA 122, other income 27, profit
// for EPS 86, EPS 1.79 (Screener). Standalone segments (presentation): consultancy 285, leasing 49, exports 0.48, turnkey 187.
const act = { rev: 556.83, ebitda: 122, oi: 27, pbt: 131.01, patAll: 97.06, pat: 86, eps: 1.79, lease: 49, exp: 0.48, turn: 187 };
const q1 = { rev: 1089.03 - 556.83, ebitda: 115, oi: 33, pbt: 131, patAll: 98, pat: 87, eps: 1.81, lease: 49, exp: 1, turn: 176 };
const yy = { rev: Y.rev, ebitda: 130, oi: 35, pbt: 146.38, patAll: 109.10, pat: 98, eps: 2.04, lease: 43, exp: 61, turn: 113 };
[act, q1, yy].forEach(o => { o.cons = o.rev - o.exp - o.turn; });
const con = { rev: act.rev / 0.92, patAll: act.patAll / 0.86 }; // PL Capital: revenue "~8% below", PAT "14% below" its estimates
const mg = o => o.ebitda / o.rev * 100;
// H1 consultancy incl. REMC and power (consolidated revenue less standalone exports, turnkey and leasing); Q1FY26: 490 - 3 - 148 - 43.
const h1c = act.cons - act.lease + q1.cons - q1.lease, h1cPrev = yy.cons - yy.lease + (490 - 3 - 148 - 43);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: con.rev, y: yy.rev, q: q1.rev, f: 'n0', note: 'Consensus = PL Capital estimate implied by its "~8% below our estimate"' },
    { k: '  Exports (₹ cr)', a: act.exp, e: est.exp, c: null, y: yy.exp, q: q1.exp, f: 'n0' },
    { k: '  Turnkey (₹ cr)', a: act.turn, e: est.turn, c: null, y: yy.turn, q: q1.turn, f: 'n0' },
    { k: '  Consultancy, leasing, REMC (₹ cr)', a: act.cons, e: est.cons + est.lease, c: null, y: yy.cons, q: q1.cons, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yy), q: mg(q1), f: 'pct', bp: true },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yy.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT before minorities (₹ cr)', a: act.patAll, e: est.patAll, c: con.patAll, y: yy.patAll, q: q1.patAll, f: 'n0', note: 'Consensus = PL Capital, implied by "14% below our estimate"' },
    { k: 'PAT to shareholders (₹ cr)', a: act.pat, e: est.pat, c: null, y: yy.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yy.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated, Screener basis: EBITDA before other income; other income includes the joint ventures' share (company EBITDA ₹123 cr, 22.1%). Exports and turnkey are the standalone segments; the third line is consolidated revenue less them (consultancy, leasing, REMC and power). GAM est. = the initiation's FY27E path: Q2FY26 lines grown at the segment-build rates plus the first Bangladesh rake (~₹90 cr), EBITDA margin 21.5%, tax plus minorities 32.7%. No pre-results poll found; PL Capital's estimates shown as consensus.`,
  src: [SRC.res, SRC.scr, SRC.pl],
};

const ops = {
  // The page labels these tables "Industry vertical" / "Geography" with "QoQ CC / YoY CC" (pilot template); for RITES they are
  // standalone segment revenue and the order book by segment, with plain rupee growth (QoQ vs Jun-26, YoY vs Sep-25).
  verticals: [
    ['Consultancy (₹285 cr)', g(285, 272), g(285, 298)], ['Leasing (₹49 cr)', g(49, 49), g(49, 43)], ['Turnkey (₹187 cr)', g(187, 176), g(187, 113)],
    ['Exports (₹0.5 cr)', null, g(0.48, 61)], ['Standalone revenue (₹522 cr)', g(521.82, 1019.81 - 521.82), g(521.82, 513.79)],
    ['Consolidated revenue (₹557 cr)', g(act.rev, q1.rev), g(act.rev, yy.rev)], [`H1 consultancy incl. REMC (₹${n0(h1c)} cr)`, null, g(h1c, h1cPrev)],
  ],
  geos: [
    ['Order book (₹9,388 cr)', g(9388, 9445), g(9388, 9090)], ['  Turnkey (₹4,511 cr, 48%)', g(4511, 4718), g(4511, 4308)],
    ['  Consultancy (₹2,707 cr, 29%)', g(2707, 2597), g(2707, 2928)], ['  Exports (₹1,815 cr, 19%)', g(1815, 1775), g(1815, 1541)],
    ['  Leasing (₹235 cr) / REMC (₹120 cr)', g(235, 235), null], ['Order inflow (₹446 cr)', g(446, 674), null],
  ],
  kpis: [
    ['Consultancy segment margin (%)', '33.0', '31.4', 'Standalone; Q2FY26 32.9%; H1 32.2% vs 32.6%'],
    ['Leasing / turnkey segment margin (%)', '39.5 / 1.6', '38.4 / 1.4', 'Turnkey: management range 1.5-2%'],
    ['Export segment result (₹ cr)', '(2)', 'n.a.', 'Nil revenue; Q2FY26 +₹6 cr on ₹61 cr'],
    ['Un-allocable expenses, standalone (₹ cr)', '37', 'n.a.', 'Q2FY26 ₹34 cr'],
    ['Order inflow (₹ cr)', '446', '674', '130+ orders: consultancy 384, turnkey 43, leasing 19, exports nil'],
    ['Nomination share of order book (%)', '37', '38', 'New orders: 70%+ won in competition'],
    ['REMC minorities (₹ cr)', '11', '11', 'PAT before minorities ₹97.1 cr; to shareholders ₹86 cr'],
    ['Interim dividend (₹/share)', '1.90', '1.40', 'Record date 11-Nov-2026; ₹91.3 cr, 97% of standalone Q2 PAT; H1 ₹3.30'],
    ['Sri Lanka export order', 'L1, US$41 mn', '–', '~₹400 cr: five 7-coach train sets, 12 months from the LC; not in the book'],
  ],
  src: [SRC.ppt, SRC.book, SRC.res, SRC.call],
};
const quotes = [
  ['Rahul Mithal, CMD', 'The performance has been muted, and an analysis of it shows that it is primarily due to two to three important revenue milestones sliding marginally by a few days (10-15 days) into Q3.'],
  ['Rahul Mithal, CMD', 'There was zero booking of export in this quarter. So, the blend change will, in fact, impact the margins.'],
  ['Rahul Mithal, CMD', 'I think the deliveries of these subsequent rakes would happen Q4 onwards. And whether it is about two rakes or three rakes, we will try and fine tune.'],
  ['Rahul Mithal, CMD', 'This is a very important hit that we have to account for and the provisioning will start from the Q4 ... It\'s quite a substantial amount. [8th Pay Commission, effective 1-Jan-2027]'],
  ['Rahul Mithal, CMD', 'As we have been giving the red lines for EBITDA margin on 18-20% and PAT margins for about 15-16%. These red lines, we are very confident that ... we will not breach in any way.'],
  ['Rahul Mithal, CMD', 'The possibility of coming back to the margins of 25% plus EBITDA margins, which were there five years back, that is not a possibility at all.'],
  ['Rahul Mithal, CMD', 'We are still quite confident that the guidance that we maintained of a top line double digit growth on a console basis, operating revenue, we are on track for that.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), chg = i => r1((ne[i] / oe[i] - 1) * 100);
const YRS = ['FY27E', 'FY28E', 'FY29E'], BL = AS.businessLines, SM = AS.segmentBuild.margins;
const cg = (bl, i) => r1((bl[YRS[i]].consultancy / (i ? bl[YRS[i - 1]].consultancy : 1310) - 1) * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Consultancy revenue growth (%)', [6.5, 7.0, 7.0], [0, 1, 2].map(i => cg(BL, i))],
    ['Export revenue (₹ cr)', [330, 650, 550], YRS.map(y => BL[y].exports)],
    ['Turnkey revenue (₹ cr)', [730, 840, 930], YRS.map(y => BL[y].turnkey)],
    ['Consultancy segment margin (%)', [38.5, 37.5, 37.5], YRS.map(y => SM[y].consultancy)],
    ['Tax plus REMC minorities (% of PBT)', [32.7, 32.4, 32.4], AS.taxRate.map(r1)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const fm = i => r1(F.ebitda[i] / F.sales[i] * 100), om = i => r1(old.ebitda[i] / old.sales[i] * 100);
const h2g = r1((F.sales[0] - 1089.03) / (2415 - 1038.23) * 100 - 100);
const out = {
  symbol: 'RITES', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: PX, priceDate: DATE,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Exports slip a quarter, consultancy stalls, and the margin floor moves down. EPS cut ${Math.min(...[0, 1, 2].map(i => Math.abs(chg(i))))}-${Math.max(...[0, 1, 2].map(i => Math.abs(chg(i))))}%: HOLD, target ₹${n0(V.tp)}`,
  verdict: `A miss: revenue ${Math.abs(g(act.rev, est.rev))}% below our path (${Math.abs(g(act.rev, con.rev))}% below PL Capital) as the first Bangladesh rake slipped into Q3 and consultancy shrank; the margin held. We cut FY27E EPS by ${Math.abs(chg(0))}% and FY28-29E by ${Math.abs(chg(1))}-${Math.abs(chg(2))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${PX} the stock offers ${r1(up)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+1.5% YoY, +4.6% QoQ) against our ₹${n0(est.rev)} cr: exports were nil (₹61 cr a year ago; we had ~₹90 cr for the first Bangladesh rake, which left 10-12 days into Q3) and standalone consultancy fell 4% YoY to ₹285 cr. Turnkey (+66% to ₹187 cr) and leasing (+14%) grew.`,
    `EBITDA ₹${act.ebitda} cr (−6% YoY); margin ${r1(mg(act))}% (our ${r1(mg(est))}%, Q2FY26 ${r1(mg(yy))}%). PAT to shareholders ₹${act.pat} cr (−12% YoY), ${Math.abs(g(act.pat, est.pat))}% below our ₹${n0(est.pat)} cr; ₹${r1(act.patAll)} cr before REMC minorities, 14% below PL Capital. Second interim dividend ₹1.90 (97% of standalone profit).`,
    'Order book ₹9,388 cr (−0.6% QoQ) on ₹446 cr of new orders (Q1: ₹674 cr), 86% of them consultancy; turnkey is 48% of the book. RITES is L1 for a US$41 mn (~₹400 cr) Sri Lanka train-set order, not yet in the book.',
    `What changed: management lowered its EBITDA-margin "red line" from 20% to 18-20%, confirmed a "substantial" pay-revision provision from Q4FY27, and expects about two more Bangladesh rakes in FY27. We cut FY27E exports to ₹${BL.FY27E.exports} cr (was ₹330 cr), consultancy growth to ${cg(BL, 0)}% (was 6.5%) and consultancy margins by 50-100 bp; the 22x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `Our initiation case was a consultant whose nominated work is going, with growth coming from low-margin exports and turnkey. Q2 is a timing miss on exports (revenue is booked on dispatch; the first rake left in October), but the same rake has now slipped twice (Q1 to Q2 to Q3). The more worrying signal is consultancy, which earns about 80% of segment profit (FY26: ₹517 cr of ₹636 cr): H1 revenue ₹${n0(h1c)} cr, ${g(h1c, h1cPrev)}% YoY, even with quality assurance up ~15%. Management sees double-digit consultancy growth "in the near future"; we model ${cg(BL, 0)}% for FY27E (H2 +6%, helped by the milestones that slipped) and 7% after.`,
    `Margins: H1 EBITDA margin was 21.8% (23.5% a year earlier) with no exports. H2 adds exports at ~13% and more turnkey at 1.6%, and a pay-revision provision from Q4 that the CMD calls "quite a substantial amount" (we take ~₹12 cr in Q4, the full year from FY28E). Management moved its floor to 18-20% and ruled out a return to 25%. We now have EBITDA margin ${fm(0)}% / ${fm(1)}% / ${fm(2)}% for FY27-29E (was ${om(0)}% / ${om(1)}% / ${om(2)}%).`,
    `Revenue: management keeps double-digit FY27 growth, which needs H2 +14-15%. We have ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; H2 +${h2g}%) because we assume one of the two Q4 rakes slips into FY28 (exports ₹${BL.FY27E.exports} cr against management's ~₹300 cr path); FY28E revenue rises ${r1((F.sales[1] / old.sales[1] - 1) * 100)}% to ₹${n0(F.sales[1])} cr as it lands there. FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr) is below FY26's ₹410 cr, where management aims to beat it.`,
    `Why still HOLD: Sep-28E EPS falls ${Math.abs(r1((pe.metric / 9.506 - 1) * 100))}% to ₹${pe.metric.toFixed(2)}, so the target falls to ₹${n0(V.tp)}, close to the price (${r1(PX / pe.metric)}x Sep-28E EPS). A ~${r1(F.dps[0] / PX * 100)}% dividend yield (FY27E DPS ₹${F.dps[0].toFixed(2)}) supports the stock, but FY29E EPS (₹${ne[2].toFixed(2)}) is still well below FY23's ₹11.28.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus owned cash and JVs`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (22x P/E on Sep-28E EPS: RITES's own one-year-forward P/E median since Apr-2021 adjusted for the railway-PSU sector move, set at initiation); the quarter changes earnings, not the case for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(up)}% above the 5-Nov-2026 close of ₹${PX} (₹197.05 on 4-Nov; the stock is down ${Math.abs(r1((PX / prev.price - 1) * 100))}% since our initiation at ₹${prev.price}). PL Capital (5-Nov) is BUY with ₹265 (25x H1FY29E EPS).`,
    scen: [['Bear', SC.bear.tp, '21x: exports slip again; the pay revision and price competition take EBITDA margin to ~17%'], ['Base', V.tp, '22x Sep-28E'], ['Bull', SC.bull.tp, '24x: Bangladesh and Sri Lanka delivered on time, consultancy back to ~10% growth, margin 20-22%']],
  },
  risks: [
    'Exports: revenue is booked only on dispatch; the first Bangladesh rake slipped twice, and FY28E needs about eight rakes plus the Mozambique and African locomotives.',
    'Pay revision (effective 1-Jan-2027): the Q4FY27 provision and the FY28 cost may exceed our ~₹12 cr a quarter; management has not quantified it.',
    'Consultancy: H1 revenue flat; 70%+ of new orders are won on price, which caps margins.',
    'Mix: turnkey is 48% of the order book at 1.5-2% margins.',
    'Upside: the Sri Lanka order (~₹400 cr) signed soon, faster Bangladesh deliveries, quality assurance (+15%) lifting consultancy back to double digits.',
  ],
  estimates,
  keyFinNote: 'Consolidated; PAT and EPS after REMC\'s minority (49%, Ministry of Railways); EBITDA before other income and the joint ventures\' share.',
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results, presentation and press release (as reported that day), the 5-Nov-2026 earnings call (11:00 IST), PL Capital\'s 5-Nov result update, and the 5-Nov closing price (Screener.in daily series, NSE). No pre-results consensus poll was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RITES Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate} (model price ${M.price.last} on ${M.price.lastDate}), upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.ebitda} / ${act.pat}; EPS chg ${chg(0)} / ${chg(1)} / ${chg(2)}%`);
