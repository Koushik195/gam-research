// Bajaj Holdings & Investment (BHIL) Q2FY27 results update (dated 4-Nov-2026: the board approved the results on Tuesday
// 3-Nov-2026, filed 16:59 IST; BHIL holds no earnings call; 4-Nov is the next trading day).
// Writes data/raw/BAJAJHLDNG/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/BAJAJHLDNG.json; the old (initiation) figures from public/frozen/BAJAJHLDNG.json and history.json.
// Usage: node src/model.js BAJAJHLDNG && node tools/authoring/BAJAJHLDNG.update-Q2FY27.js && node src/model.js BAJAJHLDNG
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'BAJAJHLDNG';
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

// Sources (all public by the 4-Nov-2026 close). The BSE and NSE copies of the results filing refused automated fetches
// (BSE redirected, NSE archive timed out), so the filed figures are taken as reported on results day and from Screener.
const SRC = {
  oq: { t: 'BHIL Q2FY27 consolidated results (NSE filing, 3-Nov-2026), as reported by Oquilia (3-Nov-2026, 17:18 IST)', url: 'https://www.oquilia.com/news/bajaj-holdings-q2-results-net-profit-rises-27-9-percent' },
  iw: { t: 'BHIL board-meeting outcome and standalone results (3-Nov-2026), as reported by Investywise (3-Nov-2026)', url: 'https://www.investywise.com/bajaj-holdings-investment-board-approves-unaudited-financial-results/' },
  bse: { t: 'BSE filing: Financial results for the quarter and half year ended 30-Sep-2026 (3-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8dd96333-7f41-4e00-95ca-359d601fe281.pdf' },
  scr: { t: 'Screener.in quarterly results, consolidated (expenses, tax, minorities) and daily closes (NSE) for BHIL, Bajaj Auto, Bajaj Finserv and Maharashtra Scooters', url: 'https://www.screener.in/company/BAJAJHLDNG/consolidated/' },
  ba: { t: 'Bajaj Auto Q2FY27 results (27-Oct-2026) and earnings call, as in GAM\'s Bajaj Auto update of 28-Oct-2026', url: 'https://www.bajajauto.com/-/media/images/bajajauto/media-kit/press-release/financial-quarterly/2026-2027/bajaj-auto-earnings-call-q2-fy27.pdf' },
  bf: { t: 'Bajaj Finserv Q2FY27 results (3-Nov-2026) and Bajaj Finance results and call (19-Oct-2026), as in GAM\'s Bajaj Finserv update of 4-Nov-2026', url: 'https://insights.dsij.in/dsijarticledetail/bajaj-finserv-q2-fy27-profit-rises-25-per-cent-as-lending-and-life-insurance-offset-general-insurance-pressure-60288' },
  sov: { t: 'Sovrenn, Bajaj Auto Q2FY27 concall summary (call of 27-Oct-2026)', url: 'https://www.sovrenn.com/knowledge/bajaj-auto-q2-fy27-concall-34-revenue-growth-ev-pli-rate-hike-to-18-outlook' },
};

// Q2FY27 actual vs GAM's implied Q2 estimate. The estimate is the initiation's FY27E path less the Q1FY27 actual, spread
// evenly over Q2-Q4: revenue (Rs785 - 394 cr) / 3; costs (Rs190 - 53 cr) / 3; depreciation (FY27E less Q1 Rs11 cr) / 3;
// share of associates (FY27E Rs8,800 cr + Rs130 cr minorities = Rs8,930 cr, less Q1 Rs2,384 cr) / 3; tax at the initiation's
// 2% of PBT; minorities = FY27E Rs130 cr x 131/152 (the Q2 share of FY26 minorities: Maharashtra Scooters' dividend
// income lands in Q2); EPS on 11.13 cr shares.
const est = { rev: (784.7 - 394.33) / 3, exp: (190 - 53) / 3, dep: (F0.dep[0] - 11) / 3, oi: (8930 - 2384) / 3 };
est.pbt = est.rev - est.exp - est.dep + est.oi; est.tax = est.pbt * 0.02; est.np = est.pbt - est.tax; est.min = 130 * 131 / 152;
est.pat = est.np - est.min; est.eps = est.pat / sh0;
const q = (rev, exp, dep, oi, pbt, np, min, pat, eps) => ({ rev, exp, dep, op: rev - exp, oi, pbt, tax: pbt - np, np, min, pat, eps });
const act = q(181.73, 38, 1, 2269, 2412, 2137.07, 143.70, 1993.37, 179.11);
const q1 = q(394.33, 53, 11, 2384, 2714, 2708, 2, 2706.45, 243.18);
const yo = q(396.87, 43, 8, 1630, 1976, 1690, 131, 1559.02, 140.08);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue: own investment income (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'Expenses (₹ cr)', a: act.exp, e: null, c: null, y: yo.exp, q: q1.exp, f: 'n0' },
    { k: 'Operating profit (₹ cr)', a: act.op, e: est.rev - est.exp, c: null, y: yo.op, q: q1.op, f: 'n0' },
    { k: 'Share of associates and other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yo.oi, q: q1.oi, f: 'n0', note: 'Filed share of associates ₹2,266.84 cr' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yo.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Tax (₹ cr)', a: act.tax, e: null, c: null, y: yo.tax, q: null, f: 'n0' },
    { k: 'Minorities (₹ cr)', a: act.min, e: null, c: null, y: yo.min, q: null, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E path less Q1FY27, spread evenly over Q2-Q4 (associates ₹${n0(est.oi)} cr a quarter; expenses ₹${n0(est.exp)} cr, tax ₹${n0(est.tax)} cr at 2% of PBT and minorities ₹${n0(est.min)} cr on FY26 seasonality, shown here rather than tagged because a lower cost is not a miss). Q1FY27 tax ₹${n0(q1.tax)} cr, minorities ₹${n0(q1.min)} cr. No consensus for BHIL was found. Tax = PBT less profit after tax; Q2 carries the tax on the holding company's dividend income (FY26: Q2 ₹286 cr, largely reversed in Q4).`,
  src: [SRC.oq, SRC.scr],
};

// Contribution by associate (our calibration: profit x stake x 0.957, which reproduced the filed share of associates within
// ₹15 cr in Q1 and Q2) and the associates' own operating figures.
const shBA = p => p * 0.3666 * 0.957, shBF = p => p * 0.4078 * 0.957;
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    [`Bajaj Auto (est.): ₹${n0(shBA(3436))} cr`, g(3436, 3226), g(3436, 2122)],
    [`Bajaj Finserv (est.): ₹${n0(shBF(2758))} cr`, g(2758, 3132), g(2758, 2244)],
    [`Share of associates, filed: ₹${n0(2266.84)} cr`, g(2266.84, 2359), g(2266.84, 1617.47)],
    [`Own operating profit: ₹${n0(act.op)} cr`, g(act.op, q1.op), g(act.op, yo.op)],
    [`PAT to owners: ₹${n0(act.pat)} cr`, g(act.pat, q1.pat), g(act.pat, yo.pat)],
  ],
  geos: [
    ['Bajaj Auto volumes', g(1548884, 1438251), g(1548884, 1294120)],
    ['Bajaj Auto revenue (standalone)', g(20003, 17244), g(20003, 14922)],
    ['Bajaj Auto PAT to owners (consol.)', g(3436, 3226), g(3436, 2122)],
    ['Bajaj Finance AUM', g(584624, 546944), 26.5],
    ['Bajaj Finserv PAT after minorities', g(2758, 3132), g(2758, 2244)],
  ],
  kpis: [
    ['Revenue mix (₹ cr)', 'Dividends 126, interest 40', '–', `Rental ₹7 cr, fair-value gains ₹9 cr; Q2FY26 total income ₹410 cr had more interest and gains on the debt book sold in FY26`],
    ['Standalone PAT (₹ cr)', '1,404', '2,181 (Q2FY26)', 'Includes Bajaj Auto\'s FY26 final dividend (~₹1,433 cr, paid in Q2); H1 ₹1,748 cr (₹4,217 cr, which included the Bajaj Finserv block sale)'],
    ['PAT to owners, H1FY27 (₹ cr)', '4,700', '5,046 (H1FY26)', '−6.9%; H1FY26 had a ₹1,522 cr exceptional gain (₹1,440 cr after tax); before it, +30%'],
    ['Minorities (₹ cr)', '144', '2', 'Maharashtra Scooters (49% minority) books its group dividends in Q2'],
    ['Interim dividend (₹/share)', '65', '–', '₹723 cr, declared Sep-2026, paid Oct-2026; no further dividend with the results'],
    ['Regulatory status', 'Applied', '–', 'BHIL has applied to be re-categorised as an unregistered core investment company'],
    ['Implied holding-co. discount (%)', '52', '50 (30-Sep)', `At ₹${n0(M.price.last)} vs look-through value ₹2,39,711 cr (4-Nov prices)`],
  ],
  src: [SRC.oq, SRC.iw, SRC.ba, SRC.bf, SRC.scr],
};

const quotes = [
  ['BHIL, results filing (as reported)', 'The company has applied to re-categorise itself as an Unregistered Core Investment Company (CIC).', 'iw'],
  ['Rakesh Sharma, MD & CEO, Bajaj Auto (27-Oct-2026 call)', 'EV margins are dilutive to the overall enterprise but accretive to the domestic business in this quarter.', 'sov'],
  ['Rajeev Jain, Vice Chairman & MD, Bajaj Finance (19-Oct-2026 call)', 'I would say probably between 26%, 27% growth we should deliver now on a full year basis ... medium term, we maintain a guidance of 20% to 25%.', 'bf'],
  ['Rajeev Jain, Vice Chairman & MD, Bajaj Finance (19-Oct-2026 call)', 'This is likely to be one of the lowest years on credit costs. We are well on track for that.', 'bf'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (frozen model), new = this build. EPS on the model share count.
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue: own investment income (₹ cr)', old: F0.sales, neu: F.sales, f: 'n0' },
    { k: 'Operating profit (₹ cr)', old: F0.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'Share of associates less minorities (₹ cr)', old: F0.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', old: F0.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: F0.pat.map(p => p / sh0), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['Investment income growth (%)', [-30, -10, 8], A.segments[0].growth],
    ['Bajaj Auto PAT (₹ thousand cr)', [13.028, 14.844, 16.792], [13.235, 15.129, 17.148]],
    ['Bajaj Finserv PAT after min. (₹ thousand cr)', [11.173, 12.849, 14.776], [12.696, 15.416, 18.516]],
    ['Minorities (₹ cr)', [130, 140, 150], [160, 170, 180]],
    ['Tax rate (% of PBT)', [2, 2, 2], A.taxRate],
  ],
};
const chE = estimates.rows[4].neu.map((v, i) => (v / estimates.rows[4].old[i] - 1) * 100);

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const parts = A.valuation.parts, ps = v => Math.round(v / sh);
const lt = parts.slice(0, 7).reduce((s, p) => s + p.adj.base, 0);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Associates deliver, EPS up 5-13%; value still sits in the stakes, and the discount is narrow. SELL maintained',
  verdict: `Above our path before tax, a little below after it: PAT to owners ₹${n0(act.pat)} cr (+28% YoY) vs our ₹${n0(est.pat)} cr, as Q2 again carried tax on dividend income. We raise FY27-29E EPS by ${r1(chE[0])}% / ${r1(chE[1])}% / ${r1(chE[2])}% on our post-results Bajaj Auto and Bajaj Finserv forecasts, but the target is a sum of the parts at market prices: ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)}, ${upside.toFixed(2)}%: SELL, at the very edge of the band.`,
  takeaways: [
    `Share of associates ₹2,267 cr (+40% YoY, −5% QoQ), ${r1((act.oi / est.oi - 1) * 100)}% above our ₹${n0(est.oi)} cr path: Bajaj Auto's profit to owners rose 62% YoY (record exports and EV volumes), Bajaj Finserv's 23% (Bajaj Finance +29%, Bajaj General weaker).`,
    `Own income keeps shrinking as planned: revenue ₹182 cr (−54% YoY) after the FY26 sale of ~₹14,000 cr of debt investments; dividends ₹126 cr, interest ₹40 cr. Tax ₹${n0(act.tax)} cr (11% of PBT, Q2FY26: 14%) and minorities ₹144 cr took PAT to ₹${n0(act.pat)} cr, ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below our evenly spread path.`,
    'BHIL has applied to be re-categorised as an unregistered core investment company, the end point of the FY26 balance-sheet clean-up. No call, no new dividend (₹65 interim already paid).',
    `What changed: associates' profit now follows our post-results Bajaj Auto and Bajaj Finserv models (the initiation used a lower Screener-trend path for Bajaj Finserv). The target falls 0.6% as Bajaj Auto (−2.4%), Bajaj Finserv (+1.5%) and Maharashtra Scooters (−6.4%) are marked to 4-Nov; the 54% discount is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the two things that drive BHIL\'s earnings: its associates are growing fast (Bajaj Auto on exports and price, Bajaj Finance on 26-27% AUM growth) and its own income is now small (₹576 cr in H1, two-thirds dividends). Reported EPS growth will stay high: we now expect ₹' + n0(F.eps[0]) + ' for FY27E (+' + Math.round((F.eps[0] / 865.9 - 1) * 100) + '% on FY26\'s ₹865.9).',
    `Estimates: share of associates (less minorities) ₹${n0(F.otherIncome[0])} / ${n0(F.otherIncome[1])} / ${n0(F.otherIncome[2])} cr for FY27-29E (was ${n0(F0.otherIncome[0])} / ${n0(F0.otherIncome[1])} / ${n0(F0.otherIncome[2])}): Bajaj Auto at our 28-Oct forecasts (+1.6% / +1.9% / +2.1%) and Bajaj Finserv at our 4-Nov forecasts, which sit 14-25% above the simple +14-15% trend the initiation used. Own revenue FY27E ₹${n0(F.sales[0])} cr (was ₹785 cr), minorities ₹160-180 cr, FY27E tax 3% (H1 already 5.5% of PBT). EPS ${sp(chE[0])} / ${sp(chE[1])} / ${sp(chE[2])}.`,
    'None of this moves the target much, because BHIL is valued on what its stakes are worth, not on its profit. Higher associate earnings are already in Bajaj Auto\'s and Bajaj Finserv\'s share prices. The question is the discount: at 52% on 4-Nov it is narrower than the 54% median of the last five years, so the stock still trades above our value, if only just.',
  ],
  valuation: {
    rows: [
      ['Bajaj Auto (34.2%)', '9.55 cr shares x ₹10,608 (4-Nov close)', ps(parts[0].adj.base)],
      ['Bajaj Finserv (38.3%)', '61.27 cr shares x ₹1,756.50 (4-Nov close)', ps(parts[1].adj.base)],
      ['Maharashtra Scooters (51%)', '58.3 lakh shares x ₹11,775 (4-Nov close)', ps(parts[2].adj.base)],
      ['Bajaj General + Bajaj Life (18.1% each)', 'Audited fair value, 31-Mar-2026', ps(parts[3].adj.base)],
      ['Other stakes, investments, net assets', 'Mar-26 values less known dividends', ps(parts[4].adj.base + parts[5].adj.base + parts[6].adj.base)],
      ['Less: 54% holding-co. discount', 'Median of own discount, Jun-2021 to Sep-2026', ps(parts[7].adj.base)],
      ['Sum of the parts (primary)', 'Per share', Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `We keep the method (sum of the parts: listed stakes at market, the insurers at audited fair value, one 54% holding-company discount) and mark the listed stakes to the 4-Nov-2026 close. Look-through value ₹${n0(lt)} cr (30-Sep: ₹2,41,157 cr). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${upside.toFixed(2)}% against the 4-Nov close of ₹${n0(M.price.last)}; the stock closed at ₹10,360 on 2-Nov, ₹10,361 on results day and ₹10,433 on 4-Nov. The rating is SELL by the house rule (below −5%) by a hair: a close ₹2 lower, or a discount 0.04 pt narrower, would make it HOLD. The P/E cross-check (₹${n0(pe.value)}) rose with the earnings revision; it overstates value because only the associates' dividends reach BHIL as cash.`,
    scen: [['Bear', SC.bear.tp, '56% discount, the median before the late-2024 holding-company re-rating'], ['Base', V.tp, '54% discount, the median since Jun-2021'], ['Bull', SC.bull.tp, '50% discount, about where it stood on 4-Nov (52%)']],
  },
  risks: [
    'Upside: the discount stays near today\'s 52% (or narrows on the CIC re-categorisation or higher payouts); each 1 pt of discount is ~₹215 a share.',
    'Bajaj Auto and Bajaj Finserv prices: a 10% move in both moves our target ~₹860 (Bajaj Auto ~₹420, Bajaj Finserv ~₹440).',
    'Bajaj Finance: unsecured-credit cycle, RBI action on revolving credit; Bajaj General\'s combined ratio (104.5% in Q2).',
    'Insurer values are level-3 (audited 31-Mar-2026 fair values); a listing or stake sale could reprice them either way.',
    'Capital allocation: further stake purchases (as with the ₹16,333 cr Allianz buyout) instead of dividends.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results filing (as reported on results day; the BSE and NSE copies refused automated fetches), Bajaj Auto\'s 27-Oct-2026 and Bajaj Finserv\'s 3-Nov-2026 results, and the 4-Nov closing prices (Screener.in daily series). BHIL holds no earnings call; no consensus estimate or post-results broker target was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est OI ${Math.round(est.oi)} vs ${act.oi}; EPS chg ${chE.map(r1).join('/')}`);
