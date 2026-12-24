// Swan Corp Q2FY27 results update (dated 5-Nov-2026: the board approved the results on Wednesday 4-Nov-2026, meeting
// concluded 16:16 IST, filed 16:22 IST; Swan holds no earnings call; 5-Nov is the next trading day).
// Writes data/raw/SWANCORP/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/SWANCORP.json; the old (initiation) figures from public/frozen/SWANCORP.json and history.json.
// Usage: node src/model.js SWANCORP && node tools/authoring/SWANCORP.update-Q2FY27.js && node src/model.js SWANCORP
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'SWANCORP';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
// Actual NSE close on 5-Nov-2026 (Screener.in daily price series, chart API id 3315): Rs248.74 (4-Nov: Rs244.59).
// Used for price and upside whatever the engine's price for the date (Team A adds the close file before publishing).
const CLOSE = 248.74;
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, sh = F.shares;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const br = v => (v < 0 ? `(${Math.abs(v).toFixed(1)})` : v.toFixed(1)), nb = v => (v < 0 ? `(${n0(-v)})` : n0(v));

// Sources (all public by the 5-Nov-2026 close). The BSE copy of the results filing was fetched (scanned PDF, OCR text);
// figures were reconciled to Screener's quarterly table and to SDHI's own filing and presentation.
const SRC = {
  bse: { t: 'Swan Corp, outcome of board meeting: unaudited standalone and consolidated results for Q2/H1FY27 (BSE filing, 4-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8bf1bbe8-536c-4941-856c-6c11b64dcf53.pdf' },
  sdhi: { t: 'Swan Defence and Heavy Industries (SDHI), corporate presentation with H1FY27 results (BSE filing, 15-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=86632e33-6e51-4ed0-bbcf-2670ac96dc05.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes (NSE/BSE) for Swan Corp, SDHI and Veritas (India)', url: 'https://www.screener.in/company/SWANCORP/consolidated/' },
};

// Q2FY27 actual vs GAM's implied Q2 estimate. The estimate is the initiation's FY27E path less the Q1FY27 actual, spread
// evenly over Q2-Q4: trading (Rs3,756.5 cr x 0.93 = Rs3,493 cr, less Q1 Rs919 cr) / 3; shipyard (Rs450 cr less Q1 Rs31 cr) / 3;
// real estate and textiles likewise; EBITDA (Rs-48.3 cr less Q1 Rs-4 cr) / 3; other income (Rs130 - 34 cr) / 3; interest
// (Rs140 - 34.5 cr) / 3; depreciation (FY27E less Q1 Rs31 cr) / 3; no tax on losses (as the initiation), so PAT = PBT.
// Segment lines (filing, Rs lakh -> Rs cr). Trading = Distribution & Development + Warehousing. The OCR of the scanned
// segment table shifts labels by a row; the mapping below matches our initiation's Q1FY27 split (trading Rs918.9 cr,
// real estate Rs16.6 cr) and the auditor's note: the trading subsidiaries (Veritas Rs712.35 cr + the foreign subsidiary
// Rs174.70 cr) sum to Rs887.05 cr, the trading line. Q2: D&D 857.78 + warehousing 29.28; real estate 41.68.
const q1 = { rev: 1013.75, trade: 899.13 + 19.82, ship: 30.61, re: 16.57, tex: 47.62, ebitda: -4, oi: 34, int: 34.5, dep: 31, pbt: -35, pat: -31.4, eps: -1.0 };
const fy = { trade: 3756.5 * 0.93, ship: 450, re: 125.8 * 1.05, tex: 206.8 * 1.03 };
const est = { trade: (fy.trade - q1.trade) / 3, ship: (fy.ship - q1.ship) / 3, re: (fy.re - q1.re) / 3, tex: (fy.tex - q1.tex) / 3 };
est.rev = est.trade + est.ship + est.re + est.tex;
est.ebitda = (F0.ebitda[0] - q1.ebitda) / 3; est.oi = (130 - q1.oi) / 3; est.int = (140 - q1.int) / 3; est.dep = (F0.dep[0] - q1.dep) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt; est.eps = est.pat / sh;
// Actual (filing, Rs lakh -> Rs cr). Tax: the group booked a Rs558 cr credit (negative current tax). SDHI's own Q2 shows PBT Rs3.29 cr
// and PAT Rs566.44 cr, a Rs563.15 cr tax credit in the quarter the TOPL amalgamation took effect; Swan owns 89.90% x 99% = 89.0%.
const act = { rev: 1045.89, trade: 857.78 + 29.28, ship: 68.85, re: 41.68, tex: 48.30, ebitda: -5, oi: 76.23, int: 31, dep: 32, pbt: 7.52, tax: -558.0, pat: 506.96, nci: 58.59 };
act.eps = 16.17; // reported basic EPS (Screener quarterly table)
 act.wb = 563.15 * 0.899 * 0.99; act.patx = act.pat - act.wb;
const yo = { rev: 1138.34, trade: 1014.81 + 9.17, ship: 39.57, re: 20.79, tex: 54.01, ebitda: 5, oi: 47, pbt: 1, pat: -3.8, eps: -0.12 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'Trading revenue (₹ cr)', a: act.trade, e: est.trade, c: null, y: yo.trade, q: q1.trade, f: 'n0', note: 'Distribution & Development + Warehousing segments' },
    { k: 'Shipyard revenue (₹ cr)', a: act.ship, e: est.ship, c: null, y: yo.ship, q: q1.ship, f: 'n0' },
    // Lines that are, or are compared with, a loss: a % change across zero is meaningless (the page computes a/b - 1), so the
    // rupee rows show values only (pp: true blanks the variance and change cells) and the comparison runs on % of revenue in bp.
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: null, c: null, y: yo.ebitda, q: q1.ebitda, f: 'n0', pp: true },
    { k: 'EBITDA margin (%)', a: act.ebitda / act.rev * 100, e: est.ebitda / est.rev * 100, c: null, y: yo.ebitda / yo.rev * 100, q: q1.ebitda / q1.rev * 100, f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yo.oi, q: q1.oi, f: 'n0', note: 'SDHI ₹57 cr' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: null, c: null, y: yo.pbt, q: q1.pbt, f: 'n1', pp: true },
    { k: 'PAT to owners, reported (₹ cr)', a: act.pat, e: null, c: null, y: yo.pat, q: q1.pat, f: 'n0', pp: true, note: 'Includes ~₹501 cr: Swan\'s 89% of SDHI\'s one-off tax credit' },
    { k: 'PAT to owners, before SDHI tax credit (₹ cr)', a: act.patx, e: null, c: null, y: yo.pat, q: q1.pat, f: 'n1', pp: true },
    { k: 'PAT before SDHI tax credit (% of revenue)', a: act.patx / act.rev * 100, e: est.pat / est.rev * 100, c: null, y: yo.pat / yo.rev * 100, q: q1.pat / q1.rev * 100, f: 'pct', bp: true },
    { k: 'EPS, reported (₹)', a: act.eps, e: null, c: null, y: yo.eps, q: q1.eps, f: 'n2', pp: true },
  ],
  note: `Loss lines are compared as % of revenue (bp); the ₹ rows for EBITDA, PBT, PAT and EPS show values only. GAM est. = the initiation's FY27E path less Q1FY27, spread evenly over Q2-Q4 (trading ₹${n0(est.trade)} cr, shipyard ₹${n0(est.ship)} cr, EBITDA ₹${nb(est.ebitda)} cr, other income ₹${n0(est.oi)} cr, interest ₹${n0(est.int)} cr, depreciation ₹${n0(est.dep)} cr; no tax on losses; PBT and PAT ₹${nb(est.pat)} cr, EPS ₹${br(est.eps)}). Q2 tax was a credit of ₹558 cr (a negative current tax): SDHI booked a ₹563 cr tax credit (its PBT ₹3.3 cr, PAT ₹566 cr) in the quarter the Triumph Offshore amalgamation took effect (17-Sep-2026); minorities took ₹${n0(act.nci)} cr. "Before SDHI tax credit" deducts Swan's 89% of it (₹${n0(act.wb)} cr). No consensus estimate exists for Swan (no broker covers it). EBITDA, interest and depreciation from Screener (rounded).`,
  src: [SRC.bse, SRC.sdhi, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const PARTS = A.valuation.parts, LT = PARTS.slice(0, 4).reduce((t, p) => t + p.adj.base, 0), disc5 = (1 - CLOSE * sh / LT) * 100;
const ops = {
  verticalsHead: 'Segment revenue, Q2FY27', geosHead: 'Subsidiaries and share prices', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Trading (D&D + warehousing): ₹${n0(act.trade)} cr`, g(act.trade, q1.trade), g(act.trade, yo.trade)],
    [`Shipyard (SDHI): ₹${r1(act.ship)} cr`, g(act.ship, q1.ship), g(act.ship, yo.ship)],
    [`Construction/others (real estate): ₹${r1(act.re)} cr`, g(act.re, q1.re), g(act.re, yo.re)],
    [`Textiles: ₹${r1(act.tex)} cr`, g(act.tex, q1.tex), g(act.tex, yo.tex)],
    [`Total revenue: ₹${n0(act.rev)} cr`, g(act.rev, q1.rev), g(act.rev, yo.rev)],
  ],
  geos: [
    ['SDHI revenue (₹68.9 cr)', g(68.85, 30.61), g(68.85, 39.57)],
    ['SDHI total income (₹125.7 cr)', g(125.68, 42.18), g(125.68, 70.23)],
    ['Veritas (India) revenue (₹712 cr)', g(712.35, 1609.88 - 712.35), null],
    ['Foreign trading subsidiary (Ignivis, UAE) revenue (₹175 cr)', g(174.70, 196.13 - 174.70), null],
  ],
  kpis: [
    ['SDHI firm order book (₹ cr)', '~6,500', 'Not disclosed', 'First total figure: Stenersen 6 tankers (~₹2,160 cr), Energy ONE 4 ammonia carriers (₹1,501-3,000 cr band), Oman training ship, and 4 Svitzer tugs (₹251-750 cr band; new to us). Includes government subsidy, at ₹95.15/US$'],
    ['SDHI expected order-book completion', '6% / 23% / 65%', '–', 'Cumulative by FY27 / FY28 / FY29 (93% FY30, 100% FY31), Ind AS 115 input method'],
    ['SDHI PAT (₹ cr)', '566.4', '(41.7)', 'PBT ₹3.3 cr: a ₹563 cr tax credit in the quarter the TOPL amalgamation took effect'],
    ['SDHI NaBFID term loan (₹ cr)', '1,150', '1,020', '8.85%; 5.85% after the 3% central interest subvention'],
    ['Veritas (India) profit after tax (₹ cr)', '(5.5)', '3.7', 'Auditor\'s note on the one large trading subsidiary: revenue ₹712 cr in Q2, ₹1,610 cr in H1; H1 loss ₹1.8 cr'],
    ['Non-current borrowings (₹ cr)', n0(1531.52), `${n0(1464.59)} (Mar-26)`, 'Consolidated balance sheet; the current-borrowings line is not legible in the scanned filing'],
    ['Share price since initiation (₹)', `Swan ${CLOSE}`, 'Swan 280.2 (30-Sep)', `Swan ${g(CLOSE, 280.2)}%; SDHI ₹2,803.1 (${g(2803.1, 2756.6) > 0 ? '+' : ''}${g(2803.1, 2756.6)}%); Veritas ₹134.75 (${g(134.75, 151.15)}% from ₹151.15)`],
    ['Implied holding-co. discount (%)', r1(disc5), '52.2 (30-Sep)', `At ₹${CLOSE} vs look-through value ₹${n0(LT)} cr at 5-Nov prices`],
  ],
  src: [SRC.bse, SRC.sdhi, SRC.scr],
};

const quotes = [
  ['Rear Admiral Vipin Kumar Saxena (Retd.), CEO, SDHI', 'The first half of FY27 marks SDHI\'s transition from turnaround to scaled execution.', 'sdhi'],
  ['Rear Admiral Vipin Kumar Saxena (Retd.), CEO, SDHI', 'Our priority now is to deliver on time and to global quality standards.', 'sdhi'],
  ['Rear Admiral Vipin Kumar Saxena (Retd.), CEO, SDHI', 'At the same time, we expect domestic shipbuilding demand to pick up over the next 12 to 18 months, driven by the Government of India\'s push to expand commercial shipbuilding and by proposed defence programmes.', 'sdhi'],
  ['Swan Corp, results filing (note 3)', 'Consequent to the implementation of the Scheme of Amalgamation ... the operations of TOPL that were previously classified under the Energy Segment have been reclassified and are now classified as part of the Shipyard Segment.', 'bse'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (frozen model), new = this build. Underlying basis (the one-off tax credit is not
// forecast). EPS on the model share count.
const A0 = M0.research.assumptions;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: F0.sales, neu: F.sales, f: 'n0' },
    // The page's Chg column is new/old - 1. On a loss that is the change in the size of the loss, so loss lines say so.
    { k: 'EBITDA (₹ cr; FY27E chg in brackets = wider loss)', old: F0.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: F0.ebitda.map((v, i) => v / F0.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Underlying loss to owners (₹ cr)', old: F0.pat.map(v => -v), neu: F.pat.map(v => -v), f: 'n0' },
    { k: 'EPS, underlying (₹; chg in brackets = wider loss)', old: F0.pat.map(p => p / F0.shares), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['Shipyard revenue (₹ cr)', F0.seg.ship.revenue.map(Math.round), F.seg.ship.revenue.map(Math.round)],
    ['Trading revenue growth (%)', A0.segments[0].growth, A.segments[0].growth],
    ['Shipyard EBITDA margin (%)', A0.segments[1].marginPct, A.segments[1].marginPct],
    ['Other income (₹ cr)', A0.otherIncome, A.otherIncome],
  ],
};

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pb = V.blend.methods.find(m => m.key === 'pb');
const upside = (V.tp / CLOSE - 1) * 100, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const parts = A.valuation.parts, ps = v => Math.round(v / sh);
const lt = LT;
const pv = (a, b) => Math.round((a / b - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: CLOSE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A ₹${n0(act.pat)} cr profit that is SDHI's tax credit; the yard is slow, but its order book is now on paper. ${rating}, ₹${n0(V.tp)}`,
  verdict: `Before a one-off tax credit, Q2 beat our path (owners' PAT ~₹${n0(act.patx)} cr vs our ₹${nb(est.pat)} cr, on other income), but the shipyard booked only ₹69 cr. We cut FY27E shipyard revenue and raise FY28-29E on SDHI's first order-book figure, ~₹6,500 cr. The target is a sum of the parts at market prices and stays ₹${n0(V.tp)}; at ₹${CLOSE} the stock offers ${Math.round(upside)}% upside: ${rating}.`,
  keyFinNote: `FY27E EPS excludes the Q2 one-off tax credit (~₹${n0(act.wb)} cr to owners, ~₹${Math.round(act.wb / sh)} a share); profit is attributable to owners.`,
  takeaways: [
    `Reported PAT to owners ₹${n0(act.pat)} cr (EPS ₹${act.eps.toFixed(2)}) on PBT of only ₹${r1(act.pbt)} cr: the group booked a ₹558 cr tax credit, nearly all of it SDHI's ₹563 cr credit in the quarter the Triumph Offshore amalgamation took effect. Swan's 89% is ~₹${n0(act.wb)} cr; before it, owners' PAT was ~₹${n0(act.patx)} cr (our path ₹${nb(est.pat)} cr; Q1 ₹(31) cr), on ₹${n0(act.oi)} cr of other income.`,
    `Revenue ₹${n0(act.rev)} cr (${pv(act.rev, yo.rev)}% YoY, +${pv(act.rev, q1.rev)}% QoQ), ${Math.abs(pv(act.rev, est.rev))}% below our path. Trading (₹${n0(act.trade)} cr) was ${pv(act.trade, est.trade)}% above it; the miss is the shipyard: ₹69 cr against our ₹${n0(est.ship)} cr run-rate (H1 ₹99 cr vs ₹450 cr FY27E).`,
    `SDHI published its first order-book figure: ~₹6,500 cr (Stenersen, Energy ONE, the Oman training ship and a Svitzer tug order new to us), with 6% / 23% / 65% cumulative completion by FY27 / 28 / 29. We cut FY27E shipyard revenue to ₹${n0(F.seg.ship.revenue[0])} cr and raise FY28-29E to ₹${n0(F.seg.ship.revenue[1])} / ${n0(F.seg.ship.revenue[2])} cr; underlying EPS moves to ₹${F.eps.map(br).join(' / ')} (FY27-29E; was ₹${F0.eps.map(br).join(' / ')}).`,
    `Target unchanged at ₹${n0(V.tp)}: SDHI is marked to ₹2,803 (+1.7% since 30-Sep), Veritas to ₹134.75 (−12% vs our ₹153.8), base discount 32%. Swan fell ${Math.abs(pv(CLOSE, 280.2))}% to ₹${CLOSE} over the five weeks, so its discount to look-through value widened from 52% to ${Math.round(disc5)}%; the bear case falls to ₹${n0(SC.bear.tp)} (was ₹${n0(prev.bear)}).`,
  ],
  results, ops, quotes,
  view: [
    `The quarter changes little in the thesis and a lot in the reported numbers. The ₹${n0(act.pat)} cr profit is a tax event inside SDHI: it adds roughly ₹500 cr to Swan's attributable book (our P/B cross-check leaves it out, as we forecast on an underlying basis), and it reaches our target through SDHI's share price (SDHI reported on 15-Oct). Underlying, the group was about break-even in Q2, helped by ₹${n0(act.oi)} cr of other income (₹57 cr at SDHI); EBITDA was −₹5 cr.`,
    `The shipyard is the debate. SDHI booked ₹69 cr in Q2 and ₹99 cr in H1, a slow start against our ₹450 cr for the year, but its first order-book figure (~₹6,500 cr) and its own completion curve imply ~₹390 cr of order revenue in FY27, ~₹1,100 cr in FY28 and ~₹2,700 cr in FY29. We take ₹${n0(F.seg.ship.revenue[0])} / ${n0(F.seg.ship.revenue[1])} / ${n0(F.seg.ship.revenue[2])} cr: a ~27% haircut in FY29 for first-of-class ships at a yard restarting after a decade, and because the order book includes government subsidy. Margins are unchanged: segment EBITDA is not disclosed, and SDHI's Q2 PBT of ₹3.3 cr came only from ₹57 cr of other income.`,
    `Trading is on our path (H1 ₹1,806 cr, 52% of our FY27E at −7%); real estate and textiles are small. Other income is raised to ₹190 cr for FY27E (H1 ₹110 cr). Net: the FY27E underlying loss narrows to ₹${n0(-F.pat[0])} cr (was ₹${n0(-F0.pat[0])} cr), FY28E widens a little to ₹${n0(-F.pat[1])} cr (was ₹${n0(-F0.pat[1])} cr: more yard revenue at a −6% margin) and FY29E is about break-even (₹${n0(-F.pat[2])} cr loss; was ₹${n0(-F0.pat[2])} cr). None of this moves the target, which rests on SDHI's market value.`,
    `The risk the quarter adds is the discount. Swan has fallen ${Math.abs(pv(CLOSE, 280.2))}% since 30-Sep while SDHI rose 2%, taking the discount to ${Math.round(disc5)}%, beyond the 52% of our bear case. We keep the 32% base (the median at the quarter-ends since SDHI's March-2026 OFS; none has passed since) and move the bear case to the 5-Nov level.`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `Parts below; ₹${r1(sotp.value)} a share, target rounded to ₹10`, Math.round(sotp.value)],
      ['· SDHI (89.0%)', '5.27 cr shares x 89.90% x 99% x ₹2,803.1 (5-Nov close)', ps(parts[0].adj.base)],
      ['· Hazel Infra loan to SDHI', '₹1,711 cr at book x 99%', ps(parts[1].adj.base)],
      ['· Veritas (India) (55.01%)', '1.47 cr shares x ₹134.75 (5-Nov close)', ps(parts[2].adj.base)],
      ['· Other businesses at book', 'Attributable book, Mar-26 (LNG terminal, real estate, textiles, Ignivis)', ps(parts[3].adj.base)],
      ['· Less: holding-company discount', `32% of look-through ₹${n0(lt)} cr`, ps(parts[4].adj.base)],
      ['P/B (cross-check)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)} (underlying)`, Math.round(pb.value)],
    ],
    text: `We keep the method (sum of the parts: listed stakes at market, other businesses at book, one holding-company discount) and the 32% base discount, and mark the listed stakes to the 5-Nov-2026 close. Look-through value ₹${n0(lt)} cr (30-Sep: ₹18,386 cr). Target ₹${n0(V.tp)} (unchanged; ₹${r1(sotp.value)} before rounding), ${Math.round(upside)}% above the 5-Nov close of ₹${CLOSE}; the stock closed at ₹244.59 on results day. The P/B cross-check (₹${n0(pb.value)}) leaves the ~₹500 cr tax credit out of book. Bull keeps the 20% house discount; bear moves to the 5-Nov discount of ${Math.round(disc5)}% (was 52%) with the Jafrabad terminal at half book.`,
    scen: [['Bear', SC.bear.tp, `${Math.round(disc5)}% discount (5-Nov level), Jafrabad at half book`], ['Base', V.tp, '32% discount, stakes at 5-Nov prices'], ['Bull', SC.bull.tp, '20% discount: market treats Swan as an operating group']],
  },
  risks: [
    'The discount: at 58% it is already wider than our 30-Sep bear case; SDHI\'s ~10% free float makes its price, and so our target, fragile.',
    'SDHI price: 71% of look-through value; a 10% move in SDHI moves our target ~₹30.',
    'Shipyard execution: first-of-class chemical tankers and ammonia dual-fuel carriers at a restarted yard; H1 revenue was a quarter of our old FY27E.',
    'Group borrowing to fund SDHI\'s ramp-up and the Jafrabad terminal.',
    'Jafrabad LNG terminal: no FSRU chartered; a write-down would hit the "other businesses at book" part.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results filing (BSE), SDHI\'s results and 15-Oct-2026 presentation, and the 5-Nov closing prices (Screener.in daily series). Swan holds no earnings call; no consensus estimate or broker target was found. Figures on underlying profit are our derivation from the filing.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat} (ex write-back ${Math.round(act.patx)}); est rev ${Math.round(est.rev)} vs ${act.rev}`);
