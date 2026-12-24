// Signatureglobal (India) Q2FY27 results update, dated 6-Nov-2026: the trading day after the 5-Nov-2026 results (filed after the
// close; PTI 18:58 IST) and the earnings call held 6-Nov-2026 at 08:00 IST, before the market opened. Writes
// data/raw/SIGNATURE/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/SIGNATURE.json; the old estimates are the initiation's (history.json). Modelled on TCS / GODREJPROP.update-Q2FY27.js.
// Usage: node src/model.js SIGNATURE && node tools/authoring/SIGNATURE.update-Q2FY27.js && node src/model.js SIGNATURE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SIGNATURE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SIGNATURE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`SIGNATURE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The 6-Nov-2026 close. Screener's stored series is weekly (30-Oct, then 8-Nov), so until this close is in
// data/market/closes/2026-11-06.json the model carries the 30-Oct price; the note uses the exchange close either way.
const CLOSE = 747.95, PREV_CLOSE = 731.35; // Screener.in daily price series (api chart, fetched 23-Dec-2026): 6-Nov and 5-Nov
const px = M.price.lastDate === DATE ? M.price.last : CLOSE;
if (Math.abs(px - CLOSE) > 0.01) console.warn(`SIGNATURE: model price ₹${px} differs from the 6-Nov close ₹${CLOSE}`);
if (M.price.lastDate !== DATE) console.warn(`SIGNATURE: model price is the ${M.price.lastDate} close (₹${M.price.last}); add SIGNATURE: ${CLOSE} to data/market/closes/${DATE}.json and rebuild before publishing`);
const upside = (V.tp / px - 1) * 100;

// Sources (all public by the close on 6-Nov-2026).
const SRC = {
  ppt: { t: 'Signatureglobal H1FY27 investor presentation, BSE/NSE filing 5-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a806910e-6c36-45a9-8ab6-ef586bd85041.pdf' },
  call: { t: 'Signatureglobal Q2FY27 earnings call, 6-Nov-2026 08:00 IST (transcript filed with BSE/NSE later, cited for wording only)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a7ab4406-a077-49be-86a9-163cd8f03f96.pdf' },
  pti: { t: 'PTI via The Week, 5-Nov-2026 18:58 IST (consolidated net profit, total income, H1)', url: 'https://www.theweek.in/wire-updates/business/2026/11/05/signature-global-clocks-rs-67-cr-profit-in-q2-vs-loss-yr-ago-revenue-rises-over-2-fold.html' },
  ops: { t: 'Signatureglobal Q2FY27 operational update (pre-sales, collections, units, area, realisation), as reproduced by Constro Facilitator, 12-Oct-2026', url: 'https://constrofacilitator.com/signature-global-reports-%e2%82%b91830-crore-pre-sales-in-q2fy27/' },
  eb: { t: 'Equitybulls, company press release, 6-Nov-2026 07:16 IST (adjusted margins, net debt, cash)', url: 'https://www.equitybulls.com/news/378633/signature-global-q2fy27-revenue-rises-148-to-inr-8-2-billion-reports-net-profit' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily closes', url: 'https://www.screener.in/company/SIGNATURE/consolidated/' },
};

// GAM's implied Q2 estimate, from the initiation's stated FY27E path. Revenue: FY27E ₹3,998 cr less Q1 (₹552 cr), phased on the
// average FY25-FY26 share of Q2 in Q2-Q4 revenue (FY25 749 / 2,097; FY26 338 / 1,729): handovers are lumpy and no quarterly path
// was stated. Gross margin after capitalised interest 25%; overheads = (FY27E ₹780 cr less Q1 ₹170 cr) / 3; other income ₹30 cr a
// quarter and interest at Q1's ₹29 cr (both stated in the initiation); depreciation a third of the rest of FY27E; tax 25.2%.
// Pre-sales: FY27E ₹9,000 cr less Q1 ₹1,970 cr, evenly. Collections: the initiation did not forecast them; FY27 guidance
// (₹5,000 cr) less Q1 (₹670 cr), evenly, is shown as the reference.
const ph = (749 / (749 + 828 + 520) + 338 / (338 + 284 + 1107)) / 2;
const est = { rev: (init.estimates.sales[0] - 552) * ph };
est.ebitda = est.rev * 0.25 - (780 - 170) / 3;
est.pbt = est.ebitda + 30 - 115 / 4 - (30.18 - 7) / 3; est.pat = est.pbt * (1 - 0.252); est.eps = est.pat / sh;
est.ps = (9000 - 1970) / 3; est.col = (5000 - 670) / 3;
const act = { rev: 817, ebitda: 75, oi: 53, pat: 66.9, eps: 4.76, ps: 1830, col: 1010, nd: 450 };
const q1 = { rev: 552, ebitda: -45, oi: 60, pat: -16.5, eps: -1.17, ps: 1970, col: 670, nd: 390 };
const ly = { rev: 338, ebitda: -74, oi: 34, pat: -46.9, eps: -3.33, ps: 2020, col: 930, nd: 970 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Pre-sales (₹ cr)', a: act.ps, e: est.ps, c: null, y: ly.ps, q: q1.ps, f: 'n0' },
    { k: 'Collections (₹ cr)', a: act.col, e: est.col, c: null, y: ly.col, q: q1.col, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr; Q2FY26 (74), Q1FY27 (45))', a: act.ebitda, e: est.ebitda, c: null, y: null, q: null, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 30, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr; Q2FY26 (47), Q1FY27 (17))', a: act.pat, e: est.pat, c: null, y: null, q: null, f: 'n0' },
    { k: 'EPS (₹; Q2FY26 (3.33), Q1FY27 (1.17))', a: act.eps, e: est.eps, c: null, y: null, q: null, f: 'n2' },
    { k: 'Net debt, company definition (₹ cr)', a: act.nd, e: null, c: null, y: ly.nd, q: q1.nd, f: 'n0' },
  ],
  note: `GAM est. = the quarter implied by the initiation: revenue ₹${n0(est.rev)} cr (FY27E less Q1, on the FY25-26 average Q2 share of Q2-Q4, ${r1(ph * 100)}%), gross margin 25%, overheads ₹203 cr, other income ₹30 cr, interest ₹29 cr; pre-sales = FY27E ₹9,000 cr less Q1, evenly. Collections: our initiation had no forecast; the reference is FY27 guidance (₹5,000 cr) less Q1, evenly. Year-ago and Q1 losses are in the row labels (growth on a loss is not meaningful). No pre-results consensus or broker preview was found; the first post-results broker note we found is dated 9-Nov, after this note. PAT after minorities (nil). Q2FY26 collections ₹930 cr as the company now reports them (₹940 cr in our initiation).`,
  src: [SRC.ops, SRC.ppt, SRC.scr, SRC.pti],
};

// Operating lines. Left: Q2 with QoQ / YoY change; right: H1FY27 against H1FY26 (presentation pp.4-5, 18-22). Rupee figures.
const ch = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['Pre-sales (₹1,830 cr)', ch(1830, 1970), ch(1830, 2020)], ['Area sold (0.88 mn sq ft)', ch(0.88, 0.72), ch(0.88, 1.34)], ['Homes sold (454)', ch(454, 226), ch(454, 560)],
    ['Realisation (₹17,122 a sq ft)', ch(17122, 17093), null], ['Collections (₹1,010 cr)', ch(1010, 670), ch(1010, 930)], ['Revenue (₹817 cr)', ch(817, 552), ch(817, 338)], ['Net debt (₹450 cr)', ch(450, 390), ch(450, 970)]],
  geos: [['H1 pre-sales (₹3,800 cr)', null, ch(38.0, 46.6)], ['H1 collections (₹1,680 cr)', null, ch(16.8, 18.6)], ['H1 operating surplus before land (₹480 cr)', null, ch(4.8, 4.0)],
    ['H1 revenue, mid-income (₹1,040 cr)', null, ch(10.4, 7.9)], ['H1 revenue, affordable (₹300 cr)', null, ch(3.0, 3.8)], ['H1 adjusted gross profit (₹420 cr)', null, ch(4.2, 3.4)], ['H1 adjusted EBITDA (₹180 cr)', null, ch(1.8, 0.8)]],
  kpis: [
    ['Tables above', 'Q2 lines', 'H1 lines', 'Left: Q2 with QoQ / YoY change (%); right: H1FY27 vs H1FY26 (%). Realisation is the company\'s figure (pre-sales ÷ area sold gives ~₹20,800; its definition is not disclosed)'],
    ['Launches (₹ cr)', 'Nil', '4,300', 'H1 = Tonino Lamborghini Residences, Sector 71 (shown as ₹4,400 cr at Q1): 29% of the ₹15,000 cr FY27 plan. Named for H2: ~2 mn sq ft in Sector 71, 0.3-0.4 mn sq ft on the Dwarka Expressway, ~400 Sohna units; no dates'],
    ['FY27 guidance (kept)', 'Pre-sales ₹10,000 cr', 'Same', 'H1 38%, so H2 needs ₹6,200 cr (best half so far ₹5,900 cr, H1FY25). Collections ₹5,000 cr (H1 34%), revenue ₹5,000 cr (H1 27%), launches ₹15,000 cr (H1 29%)'],
    ['Embedded EBITDA on pre-sales (₹ cr)', 'H1 1,330 (35%)', 'Q1 690', 'Company pro forma (p.7): embedded PAT ₹940 cr (25%) for H1; FY27 plan ₹3,500 cr EBITDA on ₹10,000 cr'],
    ['Operating surplus before land (₹ cr)', '~450', '~30', 'H1 ₹480 cr (+20% YoY), 28% of collections; management sees ₹1,200-1,500 cr for FY27 as H2 completions lift collections'],
    ['Land and approvals (₹ cr)', '~430', '~130', 'H1 ₹560 cr for ~10 mn sq ft (Farrukhnagar 6.77, Sohna 2.70, Dwarka Expressway 0.38, Sector 71 0.10), mostly by collaboration; FY27 land spend to match operating surplus (CEO)'],
    ['Net debt (₹ cr)', '450', '390', 'Mar-26 ₹200 cr. Gross debt ₹2,870 cr, cash ₹2,420 cr; target below 0.5x of the year\'s operating surplus; CARE A+ (Stable) reaffirmed'],
    ['Revenue recognition (₹ cr)', '817', '552', 'H1 ₹1,370 cr, 1.6 mn sq ft handed over, 77% mid-income. Adjusted gross margin ~36% in Q2 (Q1 23.7%), adjusted EBITDA ~18% (6.3%). ₹7,230 cr still to book from ongoing projects (₹7,340 cr at Q1); Manesar and Sohna plots await completion approval in H2'],
    ['Portfolio (mn sq ft)', '27.3 to launch', '17.8', '9.2 ongoing, 23.2 launched since Feb-2024 (GDV ~₹35,000 cr), 27.3 forthcoming (GDV ₹30,000-35,000 cr, CEO) incl. 6.8 of Farrukhnagar farmhouse plots'],
  ],
  src: [SRC.ppt, SRC.call, SRC.ops],
};

const quotes = [
  ['Rajat Kathuria, CEO', '... our overall guidance for the year at the start of the year was a hundred billion, which still remains a hundred billion ...', 'call'],
  ['Company, H1FY27 presentation (footnote to the FY27 guidance chart, p.6)', 'Earlier pre-sales guidance reflected stronger visibility at the time; current focus remains on sustaining last-year sales levels with launches on track.', 'ppt'],
  ['Rajat Kathuria, CEO, on launches', 'Sector 71, we intend to come up with another 2 million plus square foot launch ... I can\'t put an exact month to it right now, but it is at very advanced stages of pre-launch stage work.', 'call'],
  ['Rajat Kathuria, CEO, on revenue', 'Some of these projects tend to be lumpy and hence have bigger impact on the revenue recognition aspect as soon as they get completed.', 'call'],
  ['Rajat Kathuria, CEO, on construction bans', 'the way we plan is to work for about 10 months in a year, and we are always assuming that these NGT ban on construction activity will arise every year.', 'call'],
  ['Rajat Kathuria, CEO, on land', 'If the OCF is going to cross, be anywhere between INR12 billion-INR15 billion, you may also expect business development to that tune for the current year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count. The target rests on
// pre-sales, so the pre-sales path and the EBITDA embedded in it are shown below EPS.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const I = { ps: [9000, 9900, 10700], gm: [25, 28, 31], oi: [150, 120, 130], int: [115, 110, 100] }, P = A.preSales, Y = F.years;
const psNew = Y.map(y => P[y]);
const estimates = {
  years: Y,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'Pre-sales (₹ cr)', old: I.ps, neu: psNew, f: 'n0' },
    { k: 'EBITDA embedded in pre-sales (₹ cr)', old: I.ps.map(v => v * 0.35), neu: psNew.map(v => v * P.embeddedMarginPct / 100), f: 'n0' },
  ],
  drivers: [
    ['Gross margin after capitalised interest (%)', I.gm, A.segments[0].marginPct],
    ['Embedded EBITDA margin on pre-sales (%)', [35, 35, 35], Y.map(() => P.embeddedMarginPct)],
    ['Other income (₹ cr)', I.oi, A.otherIncome],
    ['Interest charged to profit (₹ cr)', I.int, A.interest],
  ],
};

const ps28 = (P.FY28E + P.FY29E) / 2, ee28 = ps28 * P.embeddedMarginPct / 100, nd = -A.valuation.parts[1].adj.base;
const ev = A.valuation.parts[0].adj.base, eqv = ev - nd, rnd5 = v => Math.round(v / 5) * 5;
const navPs = 894.3 + act.pat / sh; // initiation NAV at 1.0x (SIGNATURE.nav.js, 30-Sep-2026) plus Q2 profit in book
const guideTp = rnd5((4.5 * (11500 + 12700) / 2 * 0.35 - nd) / sh), evNow = px * sh + nd;
const up = Math.round(upside), tpChg = (V.tp / prev.tp - 1) * 100, epsChg = i => Math.round((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'SIGNATURE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: px, priceDate: DATE,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `No launch, slower sales; old floors handed over at better margins. Pre-sales path cut 7-9%, target ₹${n0(V.tp)}, BUY`,
  verdict: `Mixed. Pre-sales ₹1,830 cr (−9% YoY) were 22% below our path in a quarter without a launch, but collections recovered (+51% QoQ) and the P&L swung to a ₹67 cr profit on mid-income handovers. We cut FY27-29E pre-sales by 7-9% and the target by ${Math.abs(r1(tpChg))}% to ₹${n0(V.tp)}; at ₹${n0(px)} the stock offers ${up}% upside: BUY.`,
  takeaways: [
    `Pre-sales ₹1,830 cr (−9% YoY, −7% QoQ), 22% below our ₹${n0(est.ps)} cr path: 454 homes and 0.88 mn sq ft, with no new launch (the planned Diwali launch has not happened). Realisation ₹17,122 a sq ft, flat QoQ and 12% above FY26. H1 ₹3,800 cr is 38% of the ₹10,000 cr guidance management kept; H2 now needs ₹6,200 cr, more than its best half so far (₹5,900 cr).`,
    'Cash held up: collections ₹1,010 cr (+9% YoY, +51% QoQ) and an H1 operating surplus before land of ₹480 cr (+20% YoY). Land and approvals took ₹560 cr in H1 for about 10 mn sq ft, mostly by collaboration, so net debt rose to ₹450 cr (₹390 cr in June, ₹200 cr in March) against ₹2,420 cr of cash.',
    `P&L: revenue ₹817 cr (+142% YoY) was 14% below our path, yet EBITDA ₹75 cr (9.2% margin; our ${r1(mg(est))}%) and PAT ₹67 cr beat it: mid-income floors sold in FY22-23 earned about 34% after capitalised interest, not our 25%, and other income was ₹53 cr (our ₹30 cr). It is still the P&L of homes sold three to four years ago: H1 sales carry ₹1,330 cr of embedded EBITDA against ₹180 cr of reported adjusted EBITDA.`,
    `What changed: pre-sales FY27E ₹8,200 cr (was ₹9,000 cr), FY28E ₹9,200 cr, FY29E ₹10,000 cr; FY27E revenue ₹3,500 cr (₹500 cr moves into FY28E) at a 29% gross margin; net debt rolled to ₹450 cr. Method and 4.5x multiple unchanged. EPS rises (FY27E +${epsChg(0)}%, FY28E +${epsChg(1)}%), but the target rests on pre-sales and falls ${Math.abs(r1(tpChg))}%.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case rested on three things: pre-sales holding near ₹9,000 cr a year at a 35% embedded margin, cash and debt staying in hand while land is bought, and reported profit catching up as older homes are handed over. Q2 weakened the first, kept the second and helped the third. Without a launch, sales fell to ₹1,830 cr, about ₹500 cr below the run-rate our FY27E needed; collections came back to the ₹1,000 cr a quarter of FY25-26; and the P&L turned profitable earlier than we expected.',
    `Pre-sales are what the target rests on, so this is the cut that matters. Management kept the ₹10,000 cr guidance and the ₹15,000 cr launch plan, but only ₹4,300 cr has been launched, the H2 launches it named come to roughly ₹6,000 cr at its own price list, it gave no dates, and its own presentation now speaks of "sustaining last-year sales levels". We take FY27E to ₹8,200 cr, the FY26 level (H2 ₹4,400 cr, +23% on H2FY26, if the Sector 71 launch lands in Q4), and grow it 12% and 9% to ₹9,200 cr and ₹10,000 cr as delayed launches and a pipeline that grew to 27.3 mn sq ft come to market. Sep-28E pre-sales fall to ₹${n0(ps28)} cr from ₹10,300 cr.`,
    `Revenue lags pre-sales by three to four years, because a sale is booked only at handover. Q2's ₹817 cr came mostly from mid-income floors sold in FY22-23 at ₹4,700-7,900 a sq ft; the ₹3,800 cr sold in H1 at over ₹17,000 a sq ft reaches the P&L around FY29-FY31. H1 booked ₹1,369 cr, 27% of the ₹5,000 cr guidance; the company booked 54-66% of its revenue guidance in FY25-26 and H2 depends on completion approvals for the Manesar and Sohna plots. We cut FY27E revenue to ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr) and move the difference into FY28E (₹${n0(F.sales[1])} cr); higher margins on these older floors (H1 29% after capitalised interest, against our 25%) lift FY27E PAT to ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr) and FY28E to ₹${n0(F.pat[1])} cr. None of this moves the target.`,
    `Why still BUY: at ₹${n0(px)} the company's EV (₹${n0(evNow)} cr) is ${r1(evNow / ee28)}x the Sep-28E embedded EBITDA of ₹${n0(ee28)} cr, against our 4.5x and its own median of 5.5x since 2024. The stock would drop to HOLD above ₹${n0(V.tp / 1.15)}. The risk is that pre-sales stay at the H1 pace (about ₹7,600 cr a year), which is close to our bear case for sales (₹7,000-7,600 cr), though not yet for margin or multiple.`,
  ],
  valuation: {
    rows: [
      ['EV / embedded EBITDA (primary)', `4.5x Sep-28E embedded EBITDA ₹${n0(ee28)} cr (pre-sales ₹${n0(ps28)} cr × 35%)`, ev / sh],
      ['Less: net debt', `₹${n0(nd)} cr at 30-Sep-2026 (company definition)`, -nd / sh],
      ['Target price', `Equity ₹${n0(eqv)} cr ÷ ${r1(sh)} cr shares, to ₹5`, V.tp],
      ['NAV at 1.0x (cross-check)', 'Initiation NAV (book plus profit not yet booked, at 12.6%) plus Q2 profit; the ~10 mn sq ft added in H1 is not in it', navPs],
    ],
    text: `We keep the method and the multiple: 4.5x the EBITDA embedded in Sep-28E pre-sales, from the stock's own median EV / forward embedded EBITDA since 1-Jan-2024 (5.54x) and the realty peers' P/B move over the same window (−20.2%), to the half-turn. Re-run with the new FY27E on the initiation window, the median is unchanged. Lower Sep-28E pre-sales and net debt rolled to 30-Sep-2026 give a target of ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 6-Nov-2026 close of ₹${n0(px)}. The stock rose 3.4% on 5-Nov before the results (filed after the close) and ${r1((px / PREV_CLOSE - 1) * 100)}% on 6-Nov.`,
    scen: [['Bear', SC.bear.tp, '3.5x on ₹2,240 cr: pre-sales fall to ₹7,000 cr a year, discounts cut the margin to 32%'], ['Base', V.tp, `4.5x Sep-28E (₹${n0(ps28)} cr × 35%)`], ['Bull', SC.bull.tp, '5x on ₹4,235 cr: FY27 guidance met (₹10,000 cr), then +15% and +10%']],
  },
  risks: [
    'Launch timing: the plan needs ₹10,700 cr of launches in H2 and the next Sector 71 launch (~2 mn sq ft) has no date; if it slips past March, FY27 pre-sales fall toward ₹7,000-7,500 cr.',
    'Demand at the top end: area sold was a third lower than a year ago (0.88 mn sq ft vs 1.34); at ₹4-6 cr a home the Gurugram buyer pool is thin, and realisation is already 12% above FY26.',
    'Handover timing: FY27E revenue needs ₹2,130 cr in H2; NCR construction bans (GRAP) and completion approvals for the Manesar and Sohna plots can push it into FY28 (P&L only; the target does not rest on it).',
    'Land spend: management plans land purchases about equal to its operating surplus (₹1,200-1,500 cr) in FY27; net debt rises if collections lag. Collaboration deals save cash but share the margin.',
    `Upside: one well-received launch adds ₹1,500-2,000 cr in a quarter (as Tonino Lamborghini Residences did); guidance met is worth ₹${n0(guideTp)} a share at our 4.5x.`,
  ],
  estimates,
  keyFinNote: 'FY26 PAT includes the ₹1,267 cr gain on the RMZ joint venture (in other income); revenue is booked at handover, three to four years after the sale.',
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and H1FY27 presentation (BSE/NSE, filed after the close), the 6-Nov-2026 earnings call (08:00 IST, before the market opened; the transcript filed later is cited for wording only), the 12-Oct-2026 operational update, results-day news (PTI; the company release) and the 6-Nov close (Screener.in daily series). No pre-results consensus was found. The "Industry vertical / Geography" and "QoQ CC / YoY CC" headers on the operating tables are page template text: the tables show operating lines in rupees (left: Q2; right: H1).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SIGNATURE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} pre-sales ${Math.round(est.ps)} vs act ${act.rev}/${act.ebitda}/${act.pat}/${act.ps}`);
