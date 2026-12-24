// IRB Infrastructure Developers Q2FY27 results update, dated 6-Nov-2026: the trading day after the 5-Nov-2026 results (press
// release issued during trading, ~14:00 IST; the earnings call was held on the morning of 6-Nov-2026, before the close).
// Writes data/raw/IRB/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/IRB.json; old estimates are the initiation's (history.json events[0]; book value, segment lines and drivers from
// the frozen initiation model public/frozen/IRB.json). Usage: node src/model.js IRB && node tools/authoring/IRB.update-Q2FY27.js && node src/model.js IRB
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IRB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IRB.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'IRB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`IRB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.research.assumptions.asOf !== '2026-09-30') throw new Error('public/frozen/IRB.json is not the 30-Sep-2026 initiation model');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F, AS0 = FZ.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => (a != null && b ? r1((a / b - 1) * 100) : null);
// Price: the 6-Nov-2026 NSE close from Screener's daily price series (₹17.02; ₹17.18 on 5-Nov, ₹16.79 on 4-Nov). The engine takes
// the exact close only from data/market/closes/<date>.json; until IRB is added there, the model's last price is the 30-Oct weekly point.
const PX = M.price.lastDate === DATE ? M.price.last : 17.02;
const up = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 6-Nov-2026). No pre-results consensus or broker preview was found.
const SRC = {
  pr: { t: 'IRB Q2FY27 press release, 5-Nov-2026 (issued during trading, about 14:00 IST)', url: 'https://www.irb.co.in/home/wp-content/uploads/2026/11/PressRelease_IRBIDL_Results-Q2FY27_5thNovember.2026_Final.pdf' },
  ao: { t: 'Angel One, 5-Nov-2026 16:16 IST (exchange filing: revenue, PBT, PAT, segment revenue, interim dividend)', url: 'https://www.angelone.in/news/stocks/irb-infrastructure-developers-share-price-in-focus-q2fy27-profit-rises-85' },
  pres: { t: 'IRB Q2FY27 investor presentation, 6-Nov-2026 (toll, distributions, NAV, segments, net debt, order book)', url: 'https://www.irb.co.in/home/wp-content/uploads/2026/11/Investor-Presentation-IRB_-Q2FY27-FINAL.pdf' },
  call: { t: 'IRB Q2FY27 earnings call, 6-Nov-2026 (morning; transcript later posted on irb.co.in)', url: 'https://www.irb.co.in/home/investors-relations-transcript/' },
  toll: { t: 'IRB September 2026 toll update, as reported by Angel One (9-Oct-2026)', url: 'https://www.angelone.in/news/stocks/irb-infrastructure-share-price-in-focus-september-toll-revenue-rises-24-to-772-5-crore' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily price series', url: 'https://www.screener.in/company/IRB/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E (frozen model) less Q1FY27 actuals, spread over Q2-Q4: toll and construction
// on FY26's Q2-Q4 pattern (Q2's share of FY26 less Q1), the InvIT line evenly (management, Jul-2026: 'consistent on a quarter-on-quarter
// basis'), unallocated costs, other income and interest evenly; depreciation on the run-rate the initiation stated (FY27E about ₹140 cr
// below the model's flat ₹1,484 cr, assumptions _depWhy); tax 29%.
const Q1 = { bot: [733.3, 665.3], invit: [436.7, 409.7], cons: [967.2, 140.6], rev: 2137.27, ebitda: 1153, oi: 35, int: 438, dep: 333.4, pat: 306.27 };
Q1.unalloc = Q1.bot[1] + Q1.invit[1] + Q1.cons[1] - Q1.ebitda;
const FY26 = { bot: [646, 627.5, 2691.86], cons: [1219.9, 820.1, 3622.37] }; // Q1FY26, Q2FY26, FY26
const w = k => FY26[k][1] / (FY26[k][2] - FY26[k][0]);
const S0 = F0.seg, seg = (k, s) => ({ rev: (S0[k].revenue[0] - Q1[k][0]) * s, ebitda: (S0[k].adjEbitda[0] - Q1[k][1]) * s });
const eB = seg('bot', w('bot')), eI = seg('invit', 1 / 3), eC = seg('cons', w('cons'));
const est = { rev: eB.rev + eI.rev + eC.rev, ebitda: eB.ebitda + eI.ebitda + eC.ebitda - (AS0.unallocated[0] - Q1.unalloc) / 3,
  oi: (AS0.otherIncome[0] - Q1.oi) / 3, int: (AS0.interest[0] - Q1.int) / 3, dep: (F0.dep[0] - 140 - Q1.dep) / 3, depModel: (F0.dep[0] - Q1.dep) / 3 };
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - AS0.taxRate[0] / 100); est.eps = est.pat / sh;
const patModelDep = (est.pbt + est.dep - est.depModel) * (1 - AS0.taxRate[0] / 100);
// Actuals: Screener (revenue, EBITDA before other income, PBT, PAT), presentation (segments, finance cost, depreciation).
const act = { rev: 1897.09, bot: 720.5, invit: 355.9, cons: 820.6, ebitda: 1054.59, int: 387.7, dep: 329.0, pbt: 385.30, pat: 260.32, segEbitda: 1104.9, dist: 161 };
act.eps = act.pat / sh; act.tax = (1 - act.pat / act.pbt) * 100;
const q2fy26 = { rev: 1751.02, bot: 627.5, invit: 303.4, cons: 820.1, ebitda: 925, int: 451.0, pat: 140.82, segEbitda: 973.1, dist: 26 + 31.9 };
const q1 = { rev: Q1.rev, bot: Q1.bot[0], invit: Q1.invit[0], cons: Q1.cons[0], ebitda: Q1.ebitda, int: Q1.int, pat: Q1.pat, segEbitda: Q1.bot[1] + Q1.invit[1] + Q1.cons[1], dist: 136 };
[act, q2fy26, q1].forEach(o => (o.eps = o.pat / sh));
const mg = o => o.ebitda / o.rev * 100;
const row = (k, key, f = 'n0', x = {}) => ({ k, a: act[key], e: est[key] ?? null, c: null, y: q2fy26[key], q: q1[key], f, ...x });
est.invit = eI.rev;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Revenue (₹ cr)', 'rev'),
    row('of which InvITs & related assets (₹ cr)', 'invit'),
    row('EBITDA (₹ cr)', 'ebitda'),
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    row('Finance cost (₹ cr)', 'int'),
    row('PAT (₹ cr)', 'pat'),
    row('EPS (₹)', 'eps', 'n2'),
  ],
  note: `GAM est. = the initiation's FY27E less Q1 actuals, spread over Q2-Q4 (toll and construction on FY26's pattern, the InvIT line evenly, as management guided in July), with depreciation on the ~₹${n0(est.dep)} cr quarterly run-rate the initiation stated and 29% tax. On the model's flat depreciation charge (₹${n0(est.depModel)} cr) the PAT estimate would be ₹${n0(patModelDep)} cr. EBITDA is before other income (company definition, with other income: ₹1,102 cr). No pre-results consensus was found.`,
  src: [SRC.ao, SRC.pres, SRC.scr],
};
// Operating metrics. Gross toll (₹ m, presentation): own roads 7,280 (Q1 7,384; Q2FY26 6,349); Private InvIT 12,026 (12,148; 8,485);
// Public InvIT 4,475 (4,902; 4,374); group 23,781 (24,434; 19,208). InvIT figures like for like (assets moved between the trusts excluded).
const ops = {
  verticalsHead: 'Segment revenue and cash from the trusts', geosHead: 'Gross toll collections', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Toll income, own roads', g(act.bot, q1.bot), g(act.bot, q2fy26.bot)], ['InvITs & related assets', g(act.invit, q1.invit), g(act.invit, q2fy26.invit)],
    ['Construction and O&M', g(act.cons, q1.cons), g(act.cons, q2fy26.cons)], ['Segment EBITDA, total', g(act.segEbitda, q1.segEbitda), g(act.segEbitda, q2fy26.segEbitda)],
    ['Distributions received by IRB', g(act.dist, q1.dist), g(act.dist, q2fy26.dist)]],
  geos: [['Own roads (Mumbai-Pune, Ahmedabad-Vadodara)', g(7280, 7384), g(7280, 6349)], ['Mumbai-Pune', null, 14], ['Ahmedabad-Vadodara', null, 16],
    ['Private InvIT (like for like)', g(12026, 12148), g(12026, 8485)], ['Public InvIT (like for like)', g(4475, 4902), g(4475, 4374)], ['Group', g(23781, 24434), g(23781, 19208)]],
  kpis: [
    ['Distributions to IRB (₹ cr)', '161', '136', 'Private InvIT ₹118 cr (₹26 cr a year ago), Public InvIT ₹43 cr (₹32 cr); H1 from the Private InvIT ₹220 cr vs ₹180 cr in all of FY26'],
    ['InvIT line less distributions (₹ cr)', `~${n0(act.invit - act.dist)}`, `~${n0(q1.invit - q1.dist)}`, 'Mostly unrealised fair-value gain on the trust units: not cash'],
    ['Private InvIT NAV per unit (₹)', '338', '326', '+8% YoY; two roads sold to the Public InvIT on 30-Sep (EV ₹4,605 cr, equity ₹2,744 cr)'],
    ['Segment EBITDA margin: toll / construction (%)', `${r1(651.5 / act.bot * 100)} / ${r1(119.8 / act.cons * 100)}`, `${r1(665.3 / 733.3 * 100)} / ${r1(140.6 / 967.2 * 100)}`, 'Construction 17.8% a year ago: O&M work earns less than new builds'],
    ['Order book (₹ cr)', '43,300', '44,100', 'O&M ₹42,100 cr, EPC ₹1,200 cr (₹1,700 cr); executable in two years ₹4,000 cr (₹4,300 cr). Call: about ₹43,400 cr'],
    ['Net debt (₹ cr) / to equity (x)', '10,500 / 0.50', '10,700 / 0.51', 'FY26 ₹11,100 cr; net worth ₹21,300 cr (₹17.6 a share). CARE rating upgraded to AA'],
    ['Finance cost (₹ cr)', '388', '438', `Q1 incl. a ₹37 cr one-off; management: Q2 is the new run-rate`],
    ['Tax rate (%)', r1(act.tax).toFixed(1), r1((1 - 306.27 / 416.5) * 100).toFixed(1), 'H1 29.4%; we keep 29%'],
    ['Interim dividend (₹/share)', '0.05', '0.05', 'About ₹60 cr; record date 12-Nov-2026'],
  ],
  src: [SRC.pres, SRC.call, SRC.toll, SRC.scr],
};

const quotes = [
  ['Virendra D. Mhaiskar, Chairman and MD', 'Driven by a robust YoY Toll Revenue growth of around 15%, our operations continue to benefit from inelastic traffic demand and effective tariff-linking mechanisms.', 'pr'],
  ['Tushar Kawedia, IRB', 'This quarter\'s figure should be considered the new run-rate, and interest costs will reduce further in line with scheduled repayments.', 'call'],
  ['Anil Yadav, IRB', 'IRB Infrastructure Trust realises equity consideration of about ₹2,744 crore. This is non-dilutive capital that strengthens the Group\'s balance sheet and financial flexibility.', 'call'],
  ['IRB management, Q&A', 'You are right that the low hanging fruit of BOT is definitely behind us ... the asset monetization side looks promising, and we certainly will be more focused on that.', 'call'],
  ['IRB management, Q&A', 'At the moment there is no BOT or HAM bid where we have submitted a bid as such.', 'call'],
  ['IRB management, Q&A', 'The next set of TOT bids should be out soon and likely to be concluded before March \'27 as per our discussions with the authority.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; book value, finance cost and drivers from the frozen model), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), pct = (a, b) => r1((a / b - 1) * 100);
const sg = (A, k) => A.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Finance cost (₹ cr)', old: AS0.interest, neu: F.interest, f: 'n0' },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n2' },
  ],
  drivers: [
    ['Own-road toll growth (%)', sg(AS0, 'bot').growth, sg(AS, 'bot').growth],
    ['Toll EBITDA margin (%)', sg(AS0, 'bot').marginPct, sg(AS, 'bot').marginPct],
    ['InvIT line growth (%)', sg(AS0, 'invit').growth, sg(AS, 'invit').growth],
    ['Construction margin (%)', sg(AS0, 'cons').marginPct, sg(AS, 'cons').marginPct],
  ],
};
const epsChg = [0, 1, 2].map(i => pct(ne[i], oe[i])), bv28 = i => (i[1] + i[2]) / 2;
const pb = V.blend.methods.find(m => m.key === 'pb'), so = V.blend.methods.find(m => m.key === 'sotp'), bvNow = 21300 / sh;
const trustAdj = AS.valuation.parts[1].adj, sotpNavBear = so.value - (trustAdj.base - trustAdj.bear) / sh;
const tp = V.tp.toFixed(1), rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'IRB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Toll and trust cash beat; the non-cash fair-value gain fell. EPS cut ${Math.abs(epsChg[2])}-${Math.abs(epsChg[0])}%, target ₹${tp} and BUY retained`,
  verdict: `A small miss on profit with better cash: toll and distributions from the trusts were strong, the unrealised fair-value gain was not. We cut FY27-29E EPS by ${Math.abs(epsChg[2])}-${Math.abs(epsChg[0])}%; Sep-28E book falls only ${Math.abs(pct(pb.metric, bv28(F0.bvps)))}%, so the target stays ₹${tp}. At ₹${PX.toFixed(2)} the stock offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${g(act.rev, q2fy26.rev)}% YoY), ${Math.abs(g(act.rev, est.rev))}% below our path; EBITDA ₹${n0(act.ebitda)} cr (+${g(act.ebitda, q2fy26.ebitda)}% YoY), margin ${r1(mg(act))}% vs our ${r1(mg(est))}%. PAT ₹${n0(act.pat)} cr (+${Math.round(g(act.pat, q2fy26.pat))}% YoY) was ${Math.abs(Math.round(g(act.pat, est.pat)))}% below our ₹${n0(est.pat)} cr: lower interest (₹388 cr vs our ₹${n0(est.int)} cr) did not offset a weaker InvIT line and a ${Math.round(act.tax)}% tax rate.`,
    `Toll was the strong part: own roads +15% (Mumbai-Pune +14%, Ahmedabad-Vadodara +16%), group +24%. Cash distributions to IRB from the two trusts rose to about ₹161 cr from ₹58 cr a year ago; H1 from the Private InvIT (₹220 cr) already exceeds all of FY26 (₹180 cr).`,
    `The miss is in the line we flagged as not cash: InvITs & related assets fell ${Math.abs(g(act.invit, q1.invit))}% QoQ to ₹${n0(act.invit)} cr (our ₹${n0(est.invit)} cr), as the booked fair-value gain dropped to about ₹195 cr from about ₹300 cr in Q1. Construction ₹${n0(act.cons)} cr, ${g(act.cons, eC.rev)}% above our path, at a 14.6% margin.`,
    `What changed: the InvIT line is about 11% lower in every year, own-road toll +1 point in FY27E, interest ₹60-70 cr a year lower, FY27E construction margin 14.6% (15%). EPS down ${epsChg.map(v => `${Math.abs(v)}%`).join(' / ')} in FY27-29E. Method and multiple unchanged (1.05x Sep-28E book).`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's case was that IRB is now mostly a toll-and-trust holding company whose book value, largely trust units at fair value, is worth more than the market pays, and that rising toll cash would make that book more credible. Q2 helped on cash: toll on the two wholly owned roads +15%, across the group +24%, and IRB's cash from the trusts was about ₹161 cr in the quarter. Management's estimate for FY27 is about ₹629 cr from the two trusts, against ₹296 cr in FY26 (presentation).`,
    `What fell short is the line we said was not cash. In July management expected the InvITs & related assets line to stay steady quarter on quarter; it fell ${Math.abs(g(act.invit, q1.invit))}%. Part of this is mechanical: as the trusts pay out more cash, less of their value is left to show up as a fair-value gain. We now take H2 at about Q2's rate: FY27E ₹${n0(F.seg.invit.revenue[0])} cr (was ₹${n0(S0.invit.revenue[0])} cr) and about 11% less in FY28-29E. Against that, own-road toll grows 14% in FY27E (13%), interest is ₹60-70 cr a year lower (management calls Q2's ₹388 cr the new run-rate, falling with repayments) and the FY27E construction margin is 14.6% (15%). PAT falls ${epsChg.map(v => `${Math.abs(v)}%`).join(', ')} in FY27-29E.`,
    `On 30-Sep-2026 the Private InvIT sold two roads (Solapur-Yedeshi, Gulabpura-Chittorgarh) to the Public InvIT at an enterprise value of ₹4,605 cr, realising ₹2,744 cr of equity for new TOT bids; IRB put ₹351 cr into the Public InvIT's preferential issue. Net debt is ₹10,500 cr (0.50x equity; ₹11,100 cr at FY26) and CARE upgraded IRB to AA. IRB has no BOT or hybrid-annuity bid in progress; TOT bidding has restarted. No new project is in our numbers.`,
    `Why still BUY: the cuts are small against ₹${n0(bv28(F.bvps) * sh)} cr of Sep-28E book, which falls ${Math.abs(pct(pb.metric, bv28(F0.bvps)))}% to ₹${pb.metric.toFixed(2)}; at 1.05x that is ₹${pb.value.toFixed(2)}, which rounds to ₹${tp}. At ₹${PX.toFixed(2)} the stock trades at ${(PX / bvNow).toFixed(2)}x the 30-Sep book of ₹${bvNow.toFixed(1)} a share. The rating still depends on the peer set behind the multiple: on construction peers alone (0.90x) the target would be ₹${(Math.round(0.9 * pb.metric * 2) / 2).toFixed(1)}, a HOLD.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `1.05x Sep-28E book ₹${pb.metric.toFixed(2)} = ₹${pb.value.toFixed(2)}; target rounds to ₹${tp}`, pb.value],
      ['Sum of the parts (cross-check)', `Adjusted book: Private InvIT at NAV ₹338/unit, Public InvIT at market less 20%, construction 15x = ₹${so.value.toFixed(2)}`, so.value],
    ],
    text: `We keep the method and the multiple: 1.05x Sep-28E book (IRB's own median one-year-forward P/B since Apr-2021, 1.14x, times the five-year P/B move of the 15-name construction-and-power set, −6.6%), set at initiation; the quarter changes earnings, not the case for the multiple. Target ₹${tp} (unchanged), ${r1(up)}% above the 6-Nov-2026 close of ₹${PX.toFixed(2)} (₹17.18 on 5-Nov, when the results came out during trading; ₹${prev.price} at initiation). The cross-check rises to ₹${so.value.toFixed(2)} (₹20.26) with the Private InvIT re-marked to its 30-Sep NAV.`,
    scen: [['Bear', SC.bear.tp, '0.90x: lower-quartile own P/B; toll 3 points slower, fair-value gains shrink'], ['Base', V.tp, '1.05x Sep-28E book'], ['Bull', SC.bull.tp, '1.25x: upper-quartile own P/B; toll 3 points faster, trust values keep rising']],
  },
  risks: [
    `The fair-value line: another quarter like Q2, or a higher discount rate at the trust valuer, cuts profit and book. The Private InvIT 20% below its NAV takes the cross-check to about ₹${sotpNavBear.toFixed(1)}.`,
    'The ₹4,132 cr receivable from the Private InvIT (FY26) depends on claims against NHAI being paid.',
    'Mumbai-Pune, about two-thirds of own-road toll, ends in April 2030; later growth needs new TOT wins, and no BOT or hybrid-annuity bid is in progress.',
    'Rating sensitivity: on construction peers alone the multiple is 0.90x and the call a HOLD.',
    `Upside: faster asset recycling and larger distributions could lift the P/B toward the upper quartile (1.25x, ₹${SC.bull.tp}).`,
  ],
  estimates,
  keyFinNote: 'FY25 PAT includes a one-off gain of ₹5,804 cr (after deferred tax) when the Private InvIT stake was first measured at fair value; since Q3FY25 revenue and EBITDA include unrealised fair-value gains on the trust units (₹1,128 cr in FY26).',
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results (exchange filing and press release, issued during trading), the investor presentation and the earnings call of 6-Nov-2026 (held in the morning), results-day news, the September 2026 toll update (9-Oct-2026) and the 6-Nov closing price (Screener.in daily series). No pre-results consensus was found and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`IRB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate} (model price ${M.price.last} on ${M.price.lastDate}), upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PBT ${Math.round(est.pbt)} PAT ${Math.round(est.pat)} (model-dep PAT ${Math.round(patModelDep)}) vs act ${act.rev} / ${act.ebitda} / ${act.pbt} / ${act.pat}; InvIT est ${Math.round(est.invit)}; EPS chg ${epsChg.join(' / ')}%; SOTP ${so.value.toFixed(2)}; PB ${pb.value.toFixed(3)} bv ${pb.metric.toFixed(3)}`);
