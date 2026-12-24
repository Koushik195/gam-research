// Cholamandalam Financial Holdings (CFHL) Q2FY27 results update (dated 9-Nov-2026). CFHL filed its Q2FY27 presentation with the
// standalone and consolidated results on Friday 6-Nov-2026 (14:28 IST) and held its call that day. Sunday 8-Nov was the one-hour
// Diwali Muhurat session, so 9-Nov-2026 is the first full trading day after the results (as in the JUBLFOOD, ASTERDM, VOLTAS updates).
// Team B drafted it on 22-Dec-2026; Team A finished it on 23-Dec-2026: income path rebuilt on the dividend lag, tax kept at 18%,
// Chola MS kept on the street's 25x P/E with a trailing base, CIFCL figures aligned with GAM's CHOLAFIN Q2FY27 update (29-Oct-2026).
// Writes data/raw/CHOLAHLDNG/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/CHOLAHLDNG.json; the old (initiation) figures from public/frozen/CHOLAHLDNG.json and history.json.
// Usage: node src/model.js CHOLAHLDNG && node tools/authoring/CHOLAHLDNG.update-Q2FY27.js && node src/model.js CHOLAHLDNG
const fs = require('fs');
const path = require('path');
const { ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'CHOLAHLDNG';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rj = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const M = rj(path.join(ROOT, 'data', 'models', `${SYM}.json`)), M0 = rj(path.join(ROOT, 'public', 'frozen', `${SYM}.json`));
const H = rj(path.join(RD, 'history.json')), A = rj(path.join(RD, 'assumptions.json'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, sh = F.shares, sh0 = F0.shares;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => r1((a / b - 1) * 100);
const pc = v => (v < 0 ? `(${Math.abs(r1(v)).toFixed(1)}%)` : `+${r1(v).toFixed(1)}%`);

// Sources (all public by the 9-Nov-2026 close).
const SRC = {
  ppt: { t: 'CFHL Q2FY27 corporate presentation with standalone and consolidated results (BSE/NSE filing, 6-Nov-2026 14:28 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/83b165de-90d3-44e5-b2e2-69be05cd034c.pdf' },
  call: { t: 'CFHL Q2FY27 earnings call, 6-Nov-2026 (Chola MS management; transcript filed later with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/7d868eb7-76ea-43e9-aabe-98acf2595382.pdf' },
  q1: { t: 'CFHL Q1FY27 corporate presentation (previous-quarter figures)', url: 'https://www.cholafhl.com/investors/investor-meet' },
  cifcl: { t: 'Cholamandalam Investment and Finance Q2FY27 investor presentation, 28-Oct-2026 (BSE filing), as used in GAM\'s CHOLAFIN update of 29-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=bd632002-59d8-4789-81e6-e78080fa3211.pdf' },
  scr: { t: 'Screener.in daily NSE closes for CHOLAHLDNG and CHOLAFIN (series to 9-Nov-2026)', url: 'https://www.screener.in/company/CHOLAHLDNG/' },
};

// GAM's implied Q2FY27 estimate (the initiation's stated path).
// Standalone: the initiation's FY27E income growth (+17%) on Q2FY26 income (Rs30.07 cr; CIFCL's final dividend lands in Q2), costs
// a quarter of FY27E (Rs4.2 cr), the initiation's 18% tax. Consolidated: CIFCL at GAM's own Q2 path (Rs1,661 cr, CHOLAFIN update);
// Chola MS (Ind AS) at the initiation's FY27E Rs300 cr less the Q1 actual (Rs128 cr), spread evenly over Q2-Q4; others at Q1's Rs5 cr.
// Attributable = 43.75% of CIFCL (the initiation's share) + 60% of Chola MS + the initiation's Rs5 cr a year of others, on 18.78 cr shares.
const est = { inc: 30.07 * 1.17, exp: 4.2 / 4 };
est.pbt = est.inc - est.exp; est.pat = est.pbt * 0.82; est.eps = est.pat / sh0;
est.cifcl = 1661; est.cms = (300 - 128) / 3; est.cpat = est.cifcl + est.cms + 5;
est.ceps = (0.43746 * est.cifcl + 0.6 * est.cms + 5 / 4) / sh0;
const q = (inc, exp, pbt, pat) => ({ inc, exp, pbt, tax: pbt - pat, pat, eps: pat / sh0 });
const act = q(35.36 - 4.36, 1.67 - 0.85, 33.69 - 3.51, 32.27 - 4.38); // H1FY27 (Q2 presentation p7) less Q1FY27 (Q1 presentation p7)
const yo = q(33.72 - 3.65, 1.60 - 0.82, 32.12 - 2.83, 29.27 - 2.11); // H1FY26 less Q1FY26
// Consolidated (Q2 presentation p5-6; Q1 revenue = H1 less Q2 as restated, the Q1 deck had Rs11,214 cr). CIFCL PAT as in GAM's CHOLAFIN
// update (consolidated, Screener); CFHL's deck shows CIFCL's contribution as Rs1,631 cr (Q2FY26 Rs1,155 cr).
const C = {
  a: { rev: 11388, pat: 1520, eps: 34.22, cifcl: 1630, cms: -120, gwp: 2386, cor: 128.0 },
  y: { rev: 9589, pat: 1214, eps: 29.28, cifcl: 1160, cms: 46, gwp: 2221, cor: 115.8 },
  q: { rev: 22572 - 11388, pat: 1789, eps: 42.92, cifcl: 1656, cms: 128, gwp: 2131, cor: 120.4 },
};
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Standalone income (₹ cr)', a: act.inc, e: est.inc, c: null, y: yo.inc, q: null, f: 'n1' },
    { k: 'Standalone PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yo.pbt, q: null, f: 'n1' },
    { k: 'Standalone PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: null, f: 'n1' },
    { k: 'Standalone EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: null, f: 'n2' },
    { k: 'CIFCL PAT, 100% (₹ cr)', a: C.a.cifcl, e: est.cifcl, c: null, y: C.y.cifcl, q: C.q.cifcl, f: 'n0' },
    { k: 'Chola MS PAT, 100%, Ind AS (₹ cr)', a: C.a.cms, e: est.cms, c: null, y: C.y.cms, q: C.q.cms, f: 'n0' },
    { k: 'Chola MS gross written premium (₹ cr)', a: C.a.gwp, e: null, c: null, y: C.y.gwp, q: C.q.gwp, f: 'n0' },
    { k: 'Chola MS combined ratio, IGAAP (%)', a: C.a.cor, e: null, c: null, y: C.y.cor, q: C.q.cor, f: 'n1', bp: true },
    { k: 'Consolidated revenue (₹ cr)', a: C.a.rev, e: null, c: null, y: C.y.rev, q: C.q.rev, f: 'n0' },
    { k: 'Consolidated PAT incl. minorities (₹ cr)', a: C.a.pat, e: est.cpat, c: null, y: C.y.pat, q: C.q.pat, f: 'n0' },
    { k: 'Consolidated EPS, attributable (₹)', a: C.a.eps, e: est.ceps, c: null, y: C.y.eps, q: C.q.eps, f: 'n2' },
  ],
  note: `GAM est.: standalone = the initiation's +17% FY27E income growth on Q2FY26 income (₹30.1 cr), costs a quarter of FY27E, 18% tax; consolidated = CIFCL at GAM's own Q2 path (₹${n0(est.cifcl)} cr, CHOLAFIN update of 29-Oct), Chola MS at the initiation's FY27E ₹300 cr less Q1's ₹128 cr over three quarters (₹${n0(est.cms)} cr), others ₹5 cr; attributable at the initiation's 43.75% of CIFCL. Q2 standalone and Q2FY26 = H1 less Q1; standalone QoQ is not shown because CIFCL's dividends land in Q2 and Q4 (Q1FY27: income ₹4.4 cr, PAT ₹4.4 cr). Consolidated Q1 revenue as restated in the Q2 deck (H1 less Q2). Higher is worse for the combined ratio. CFHL has no sell-side coverage: no consensus.`,
  src: [SRC.ppt, SRC.q1, SRC.cifcl],
};
const ops = {
  verticals: [
    ['CIFCL business AUM (₹2,48,045 cr)', 6.2, 24.5],
    ['CIFCL disbursements (₹35,872 cr)', g(35872, 29612), g(35872, 24442)],
    [`CIFCL PAT (₹${n0(C.a.cifcl)} cr)`, g(C.a.cifcl, C.q.cifcl), g(C.a.cifcl, C.y.cifcl)],
    [`Chola MS GWP (₹${n0(C.a.gwp)} cr)`, g(C.a.gwp, C.q.gwp), g(C.a.gwp, C.y.gwp)],
    ['Chola MS net written premium (₹1,492 cr)', g(1492, 2908 - 1492), g(1492, 1619)],
    [`CFHL standalone income (₹${r1(act.inc)} cr)`, null, g(act.inc, yo.inc)],
  ],
  geos: [
    [`Consolidated revenue (₹${n0(C.a.rev)} cr)`, g(C.a.rev, C.q.rev), g(C.a.rev, C.y.rev)],
    [`Consolidated PAT (₹${n0(C.a.pat)} cr)`, g(C.a.pat, C.q.pat), g(C.a.pat, C.y.pat)],
    [`Attributable EPS (₹${C.a.eps})`, g(C.a.eps, C.q.eps), g(C.a.eps, C.y.eps)],
    ['Attributable PAT, H1 (₹1,449 cr)', null, g(77.14, 60.19)],
    ['Chola MS GWP, H1 (₹4,517 cr)', null, g(4517, 4217)],
  ],
  kpis: [
    ['CIFCL Gross Stage 3 (%)', '3.25', '3.29', 'Credit cost 1.45% of avg. AUM (Q1 1.61%); ROE 19.4% (21.2%)'],
    ['CFHL stake in CIFCL (%)', '43.48', '43.74', 'Still 37.29 cr shares; CIFCL converted its CCDs in Q2'],
    ['Chola MS PAT, IGAAP (₹ cr)', '(8)', '86', 'H1 ₹78 cr (H1FY26 ₹198 cr); FY26 ₹331 cr, the initiation\'s valuation base'],
    ['Chola MS NatCat losses, pre-tax (₹ cr)', '58', '13', 'H1 ₹71 cr (floods in Maharashtra, Gujarat, Daman and Diu) plus ₹14 cr on one large risk; combined ratio before NatCat Q2 125.1%, H1 122.7%'],
    ['Chola MS solvency (x)', '1.88', '1.93', 'Minimum 1.50x; management sees sub-debt headroom of up to ~₹1,700 cr'],
    ['Chola MS net worth (₹ cr)', '3,408', '3,415', 'Investment portfolio ₹18,937 cr (₹19,172 cr)'],
    ['CFHL standalone net worth (₹ cr)', '1,414.6', '1,412.1', 'No debt; FY26 final dividend (₹24 cr) paid in Q2'],
    ['CFHL capital ratio, CIC (%)', '2,479.8', '2,359.3', 'Regulatory minimum 30%; group investments 99.7% of net assets'],
  ],
  src: [SRC.ppt, SRC.q1, SRC.call, SRC.cifcl],
};

const quotes = [
  ['Rajive Kumaraswami, MD, Chola MS General Insurance', 'The operating environment has remained fairly tough in quarter two. We have seen elevated loss ratios on the motor OD book.', 'call'],
  ['Rajive Kumaraswami, MD, Chola MS General Insurance', 'The NatCat events have had quite a severe impact, which is a collective impact of Maharashtra, Gujarat, Daman, and Diu, which have impacted the results by about INR71 crores in H1.', 'call'],
  ['Rajive Kumaraswami, MD, Chola MS General Insurance', 'Therefore, it will likely take another three to four quarters before the full benefits of these actions become visible in our reported numbers.', 'call'],
  ['Rajive Kumaraswami, MD, Chola MS General Insurance', 'If you look at the month of October, our growth has been at around 4%.', 'call'],
  ['Rajive Kumaraswami, MD, Chola MS General Insurance', 'I think there is more than sufficient headroom from a subordinated debt perspective ... I am not overly concerned from a capital-raising standpoint.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates (standalone basis, as at initiation): old = frozen initiation model, new = this build. The consolidated EPS row
// is the P/E cross-check basis: CIFCL PAT (GAM CHOLAFIN, old = initiation 6,908 / 8,109 / 9,724, new = Q2 update 6,924 / 8,049 / 9,884)
// x CFHL's share (old 43.75%, new 43.48% after the CCD conversion) + 60% of Chola MS (Ind AS; old 300 / 350 / 400, new 100 / 280 / 320:
// H1 Rs8 cr plus the initiation's H2 path cut by a fifth, then FY28-29E cut by a fifth, as our valuation base: Rs264 cr vs Rs331 cr)
// + Rs5 cr of others, on 18.78 cr shares.
const cifPat0 = [6908, 8109, 9724], cifPat = [6924, 8049, 9884], cms0 = [300, 350, 400], cms1 = [100, 280, 320], shC = 18.7777462;
const ceps0 = cifPat0.map((p, i) => (p * 0.437454 + 0.6 * cms0[i] + 5) / shC), ceps1 = cifPat.map((p, i) => (p * 0.4348 + 0.6 * cms1[i] + 5) / shC);
const PE = 9.5, eps28 = (ceps1[1] + ceps1[2]) / 2, peX = Math.round(PE * eps28 / 10) * 10, peX0 = Math.round(PE * (ceps0[1] + ceps0[2]) / 2 / 10) * 10;
const cost = f => f.sales.map((v, i) => v - f.ebitda[i]);
const A0 = M0.research.assumptions, CSH = 37.2885889;
const rec0 = [2.42, 2.84, 3.40], rec1 = [0.70 + 0.65 * 2.42, 0.35 * 2.42 + 0.65 * 2.82, 0.35 * 2.82 + 0.65 * 3.46];
const estimates = {
  years: F.years,
  rows: [
    { k: 'Standalone income (₹ cr)', old: F0.sales, neu: F.sales, f: 'n1' },
    { k: 'Costs (₹ cr)', old: cost(F0), neu: cost(F), f: 'n1' },
    { k: 'Operating profit (₹ cr)', old: F0.ebitda, neu: F.ebitda, f: 'n1' },
    { k: 'PAT (₹ cr)', old: F0.pat, neu: F.pat, f: 'n1' },
    { k: 'EPS (₹)', old: F0.pat.map(p => p / sh0), neu: F.pat.map(p => p / sh), f: 'n2' },
    { k: 'Consolidated EPS, attributable (₹)', old: ceps0, neu: ceps1, f: 'n1' },
  ],
  drivers: [
    ['Income growth (%)', A0.segments[0].growth, A.segments[0].growth],
    ['CIFCL dividend received (₹ a share)', rec0, rec1],
    ['Service income and interest (₹ cr)', rec0.map((r, i) => F0.sales[i] - r * CSH), rec1.map((r, i) => F.sales[i] - r * CSH)],
    ['Tax rate (%)', A0.taxRate, A.taxRate],
  ],
};
const chE = estimates.rows[4].neu.map((v, i) => (v / estimates.rows[4].old[i] - 1) * 100);
const upside = V.upside, rating = ratingFor(upside), move = rating === prev.rating ? `${rating} maintained` : `${rating} (from ${prev.rating})`;
const P = A.valuation.parts, P0 = M0.research.assumptions.valuation.parts, ps = v => Math.round(v / sh);
const lt = P.slice(0, 4).reduce((s, p) => s + p.adj.base, 0), lt0 = P0.slice(0, 4).reduce((s, p) => s + p.adj.base, 0);
const discNow = (1 - M.price.last * sh / lt) * 100, dCifc = (P[0].adj.base - P0[0].adj.base) * 0.45 / sh;
const dCms = (P[1].adj.base - P0[1].adj.base) * 0.45 / sh, dCmsTtm = (0.6 * 25 * 211 - P0[1].adj.base) * 0.45 / sh;
const tpAtCifc = Math.round((CSH * 1880 + P[1].adj.base + P[2].adj.base + P[3].adj.base) * 0.45 / sh / 10) * 10;
const tp54 = Math.round(lt * 0.46 / sh / 10) * 10, cifUp = g(1790.80, 1620), hUp = g(M.price.last, prev.price);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `CIFCL carries the quarter, Chola MS slips into a loss; the discount widens to ${Math.round(discNow)}%: ${rating === prev.rating ? rating + ' maintained' : (rating === 'BUY' ? 'upgrade to ' : 'move to ') + rating}, target ₹${n0(V.tp)}`,
  verdict: `A miss at the group level, all of it in the insurer: consolidated PAT ₹${n0(C.a.pat)} cr vs our ₹${n0(est.cpat)} cr path, as Chola MS lost ₹120 cr while CIFCL delivered. We mark CIFCL to market (+${cifUp}%) and put Chola MS on trailing profit: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). CFHL lagged CIFCL, so the holding-company discount widened to ${Math.round(discNow)}%; at ₹${n0(M.price.last)}, ${Math.round(upside)}% upside: ${move}.`,
  takeaways: [
    `Consolidated PAT ₹${n0(C.a.pat)} cr (${pc(g(C.a.pat, C.y.pat))} YoY, ${pc(g(C.a.pat, C.q.pat))} QoQ), ${Math.abs(g(C.a.pat, est.cpat))}% below our path; attributable EPS ₹${C.a.eps} vs our ₹${r1(est.ceps)}. CIFCL earned ₹${n0(C.a.cifcl)} cr (+${g(C.a.cifcl, C.y.cifcl)}% YoY, ${Math.abs(g(C.a.cifcl, est.cifcl))}% below our CIFCL path); Chola MS lost ₹120 cr (Ind AS) after earning ₹128 cr in Q1.`,
    `Chola MS: GWP +${g(C.a.gwp, C.y.gwp)}% (October +4%, below the industry) while net premium fell 7.8% as more was reinsured; combined ratio 128.0% (Q1 120.4%), 125.1% before NatCat. H1 IGAAP profit ₹78 cr against ₹198 cr a year earlier: floods cost ₹71 cr in H1 plus ₹14 cr on one large risk, and motor own-damage losses did the rest. Management sees three to four quarters before the repricing shows; solvency 1.88x.`,
    `The holdco itself: income ₹${r1(act.inc)} cr (+${g(act.inc, yo.inc)}% YoY), ${Math.abs(g(act.inc, est.inc))}% below our path because Q2 brings only CIFCL's FY26 final dividend (₹0.70 a share, ₹26.1 cr), which our initiation's annual arithmetic had overstated; PAT ₹${r1(act.pat)} cr was in line on a 7.6% tax rate. No debt; net worth ₹1,415 cr.`,
    `What changed: CIFCL marked to ₹1,790.80 (+₹${Math.round(dCifc)} a share after the discount); Chola MS at 25x trailing profit before NatCat (₹264 cr) instead of FY26's ₹331 cr (−₹${Math.round(-dCms)}). Discount kept at 55%. Standalone EPS ${pc(chE[0])} / ${pc(chE[1])} / ${pc(chE[2])} for FY27-29E on dividend timing; the target does not use it.`,
  ],
  results, ops, quotes,
  view: [
    `CFHL is a 43.5% stake in CIFCL with an insurer attached: CIFCL is ${Math.round(P[0].adj.base / lt * 100)}% of our look-through value. The quarter split along that line. CIFCL grew AUM 24.5% with credit cost falling, and its shares rose ${cifUp}% between our initiation and 9-Nov; Chola MS slipped into a loss (combined ratio 128.0%, an Ind AS loss of ₹120 cr). CFHL's own shares rose only ${hUp}% over the same period, so the holding-company discount widened from 60% to ${Math.round(discNow)}%, the widest at a quarter-end since Jun-2023.`,
    `Chola MS: same method, lower base. We value it at the street's multiple for an unlisted general insurer (25x, Motilal Oswal on Bajaj General). We had used FY26 profit (₹331 cr); with H1 profit at ₹78 cr and recovery three to four quarters away, we now use the latest twelve months (₹211 cr) plus the H1 flood losses after tax (₹53 cr), which management singled out as severe: ₹264 cr, so ₹${n0(P[1].adj.base / 0.6)} cr for 100%, ${(P[1].adj.base / 0.6 / 3408).toFixed(1)}x book (was 2.4x). This costs ₹${Math.round(-dCms)} a share; with the floods left in it would cost ₹${Math.round(-dCmsTtm)}. The insurer is ${Math.round(P[1].adj.base / lt * 100)}% of look-through value.`,
    `The holdco's own forecasts barely move. Q2 income was 12% below our path only because our initiation applied CIFCL's FY27E dividend to FY27 receipts, while CIFCL's final dividend arrives a year later: Q2 brought the ₹0.70 FY26 final it had already recommended. Rebuilt on that lag and on our CHOLAFIN dividend forecast, with service and interest income running 21% ahead, standalone EPS moves ${pc(chE[0])} / ${pc(chE[1])} / ${pc(chE[2])}; tax stays at 18% (H1's 4.2% is seasonal). The target is a sum of the parts, so these lines do not drive it. The rating moves to ${rating} because the discount on a well-performing CIFCL is wider than its five-year median, not because CFHL's own earnings improved.`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `Look-through ₹${n0(lt)} cr less 55%; per share, rounded to ₹10`, V.tp],
      ['CIFCL stake (43.48%)', '37.29 cr shares x ₹1,790.80 (9-Nov close)', ps(P[0].adj.base)],
      ['Chola MS General Insurance (60%)', '25x trailing profit before NatCat, ₹264 cr (was 25x FY26, ₹331 cr)', ps(P[1].adj.base)],
      ['Chola MS Risk Services, other net assets', 'Sep-26 book; standalone net worth less cost of stakes', ps(P[2].adj.base + P[3].adj.base)],
      ['Less: 55% holding-co. discount', 'Median of own discount, Jun-2021 to Sep-2026 (22 points)', ps(P[4].adj.base)],
      ['Consolidated P/E (cross-check)', `${PE}x Sep-28E attributable EPS ₹${r1(eps28)}`, peX],
    ],
    text: `Method unchanged: the CIFCL stake at market, the unlisted stakes at a multiple, one 55% holding-company discount (the median of CFHL's own discount at 22 points since Jun-2021). Look-through value ₹${n0(lt)} cr (30-Sep: ₹${n0(lt0)} cr). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 9-Nov-2026 close of ₹${M.price.last.toLocaleString('en-IN')}. At GAM's CIFCL target (₹1,880) the same arithmetic gives ~₹${n0(tpAtCifc)}. Re-running the discount history with Chola MS at its new multiple of book gives 54% (₹${n0(tp54)}); we keep 55%. The P/E cross-check gives ₹${n0(peX)} (₹${n0(peX0)} at initiation). CFHL rose 3.0% on results day (₹1,412.70 to ₹1,454.60) and reached ₹1,476.30 in the 8-Nov Muhurat session before slipping to ₹1,424.40 on 9-Nov.`,
    scen: [['Bear', SC.bear.tp, 'Discount stays at the 9-Nov level of 62%, the widest at a quarter-end since Jun-2023'], ['Base', V.tp, '55% discount, the median since Jun-2021'], ['Bull', SC.bull.tp, '46% discount, the 25th percentile (38-47% through most of 2024-25)']],
  },
  risks: [
    `The discount: each 1 pt is ~₹${Math.round(lt * 0.01 / sh)} a share; it can stay at or beyond 62% (our bear case) if Chola MS keeps losing money or needs capital.`,
    `CIFCL's share price: a 10% move changes our target by ~₹${Math.round(P[0].adj.base * 0.1 * 0.45 / sh)}. CIFCL's board approved an equity raise of up to ₹5,000 cr; CFHL did not take part in the 2023 QIP, so its stake would dilute again.`,
    'Chola MS: more flood and storm losses, the Supreme Court review on motor third-party claims, IRDAI\'s proposed cap on commission for loan-linked insurance, and a capital call on CFHL (60%) if solvency falls toward 1.5x.',
    'CFHL\'s own income: CIFCL has paid ₹2.00 a share every year since FY21; if its FY27 interim stays at ₹1.30 (we assume ₹1.57), FY27E income is ~₹10 cr lower (EPS about −10%), with no effect on the target.',
    `Upside: a narrower discount (bull ₹${n0(SC.bull.tp)} at 46%), a faster Chola MS recovery, or a move that lets shareholders reach the value (buyback, larger payout, group simplification).`,
  ],
  estimates,
  keyFinNote: 'Standalone accounts: the holdco\'s own dividend income and costs; consolidated EPS is in the results and estimates tables.',
  asOfNote: 'Written with information public by the close on 9-Nov-2026: CFHL\'s Q2FY27 presentation with standalone and consolidated results (filed 6-Nov-2026), the 6-Nov-2026 earnings call, CIFCL\'s Q2FY27 results (28-Oct-2026) as used in GAM\'s CHOLAFIN update (29-Oct-2026), and the 9-Nov closing prices (Screener.in daily series). No consensus estimate or current broker target on CFHL exists.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est cons PAT ${Math.round(est.cpat)} vs act ${C.a.pat}; est cons EPS ${r1(est.ceps)} vs ${C.a.eps}; standalone est inc ${r1(est.inc)} vs ${r1(act.inc)}, PAT ${r1(est.pat)} vs ${r1(act.pat)}; disc ${r1(discNow)}%; EPS chg ${chE.map(r1).join('/')}; cons EPS ${ceps0.map(r1).join('/')} -> ${ceps1.map(r1).join('/')}; P/E x-check ${peX} (was ${peX0}); at CIFCL TP ${tpAtCifc}; 54% -> ${tp54}`);
