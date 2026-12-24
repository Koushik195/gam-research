// IREDA Q2FY27 results update (dated 21-Oct-2026: board meeting 19-Oct-2026 15:45-18:40 IST, after the close;
// 20-Oct-2026 was a market holiday, so Wednesday 21-Oct-2026 is the next trading day).
// Writes data/raw/IREDA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/IREDA.json; the old (initiation) figures from the frozen initiation model public/frozen/IREDA.json
// and history.json. Consolidated basis (as the initiation; the IFSC subsidiary is immaterial).
// Usage: node src/model.js IREDA && node tools/authoring/IREDA.update-Q2FY27.js && node src/model.js IREDA
// Do NOT run tools/authoring/IREDA.js after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'IREDA';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-21';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, V0 = M0.forecast.dcf;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);
const v = (a, e) => (a / e - 1) * 100;

const SRC = {
  pres: { t: 'IREDA investor presentation for the quarter and half year ended 30-Sep-2026, dated 19-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3bff0f20-5285-4e73-973b-ee7aeaa0118f.pdf' },
  im: { t: 'Indian Masterminds, IREDA Q2 FY27 results (19-Oct-2026; standalone P&L lines, impairment, board meeting 15:45-18:40 IST)', url: 'https://indianmasterminds.com/news/ireda-q2-fy27-results-net-profit-loan-book-september-2026-243965/' },
  psu: { t: 'PSU Watch, "IREDA Q2 PAT rises 1% to Rs 554 crore; loan disbursements jump 31%" (19-Oct-2026; CMD comments, net worth)', url: 'https://psuwatch.com/newsupdates/ireda-q2-pat-rises-1-to-rs-554-crore-loan-disbursements-jump-31' },
  ppd: { t: 'Power Peak Digest, "IREDA posts Rs 892 crore H1 profit as loan book grows 15%" (19-Oct-2026; H1 sanctions and disbursements, ratios)', url: 'https://powerpeakdigest.com/ireda-h1-fy27-profit-loan-book-growth/' },
  tb: { t: 'Trade Brains, IREDA Q2 FY27 (21-Oct-2026, 14:44 IST; consolidated PAT, share-price reaction)', url: 'https://tradebrains.in/indian-markets/ireda-q2-fy27-loan-disbursements-jump-31-yoy-to-10579-cr-as-outstanding-loan-book-expands-to-97411-cr-12695103' },
  scr: { t: 'Screener.in consolidated quarterly results, Sep-2026 balance sheet and daily closing prices (IREDA)', url: 'https://www.screener.in/company/IREDA/consolidated/' },
};

// Quarterly P&L on the engine's basis (consolidated, ₹ cr). Interest income = the company's (standalone; the IFSC
// subsidiary adds < ₹1 cr); fee & other income = Screener revenue − interest income; opex = Screener expenses less
// impairment plus depreciation; provisions = impairment on financial instruments. Book = loans outstanding (gross).
// Q2FY26 opening book (Jun-25) ₹79,941 cr from the Q1FY26 results.
const q2fy26 = { book: 84477, prevBook: 79941, ii: 2030.1, rev: 2057, int: 1213, opex: 138 - 69.9 + 10, prov: 69.9, pbt: 696, pat: 549, eps: 1.96, gs3: 3.97, ns3: 1.97 };
const q1 = { book: 94936, prevBook: 93069, ii: 2197.8, rev: 2249.5, int: 1341, opex: 486 - 418.5 + 10, prov: 418.5, pbt: 414, pat: 339, eps: 1.21, gs3: 3.76, ns3: 1.23 };
const act = { book: 97411, prevBook: 94936, ii: 2316.97, rev: 2346.9, int: 1377, opex: 255 - 186.81 + 10, prov: 186.81, pbt: 704, pat: 552.14, eps: 1.97, gs3: 3.57, ns3: 1.08 };
for (const o of [q2fy26, q1, act]) { o.fee = o.rev - o.ii; o.nii = o.ii - o.int; o.ppop = o.nii + o.fee - o.opex; o.avg = (o.prevBook + o.book) / 2; }

// GAM's implied Q2 estimate (initiation, frozen model): the loan book compounds evenly from the Q1 actual to the
// FY27E ₹1,04,237 cr (+12%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to
// average book; tax 20%; 280.92 cr shares.
const g = Math.pow(F0.aum[0] / q1.book, 1 / 3);
const bk = [q1.book * g, q1.book * g * g, F0.aum[0]];
const avgQ = [(q1.book + bk[0]) / 2, (bk[0] + bk[1]) / 2, (bk[1] + bk[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { book: bk[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.fee = (F0.feeIncome[0] - q1.fee) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share;
est.nii = est.ii - est.int; est.ppop = est.nii + est.fee - est.opex; est.pbt = est.ppop - est.prov;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Loans outstanding (₹ cr)', a: act.book, e: est.book, c: null, y: q2fy26.book, q: q1.book, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Yield, % avg. loans (ann.)', a: ann(act, 'ii'), e: ann(est, 'ii'), c: null, y: ann(q2fy26, 'ii'), q: ann(q1, 'ii'), f: 'n2', bp: true },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. loans, ann. (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: ann(q2fy26, 'nii'), q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Fee & other income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Operating costs (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Impairment (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross NPA (%)', a: act.gs3, e: null, c: null, y: q2fy26.gs3, q: q1.gs3, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.ns3, e: null, c: null, y: q2fy26.ns3, q: q1.ns3, f: 'n2', bp: true },
  ],
  note: `Consolidated (PAT ₹552 cr; standalone ₹554 cr). GAM est. = the initiation's FY27E path: loans compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+12%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average loans (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, ${r1(F0.sharesOut[0])} cr shares. Fee & other income = Screener revenue less interest income; operating costs = Screener expenses less impairment, plus depreciation. Yield and NII ratios are GAM's (company: yield on loan assets 9.41%, cost of borrowings 7.20%, spread 2.21%, NIM 3.83% annualised for H1). Higher is worse for finance cost, costs, impairment and NPAs: read their tags inversely. Gross/net NPA are the company's (Screener shows 3.75% / 1.22%). No consensus poll was found.`,
  src: [SRC.pres, SRC.im, SRC.scr],
};

// Loan book by state (Sep-26, ₹ cr and share of the ₹97,411 cr book) and the quarter's flows. The page labels the two
// tables "Industry vertical" / "Geography" and the columns "QoQ CC" / "YoY CC": here they are flows (QoQ / YoY %)
// and the loan book by state (column 1 = share of book, %).
const flows = [['Disbursements Q2 (₹10,579 cr)', v(10579, 6556), v(10579, 8062)], ['Sanctions Q2 (~₹19,692 cr)', v(19692, 3380), v(19692, 33148 - 11740)], ['Disbursements H1 (₹17,135 cr)', null, null], ['Sanctions H1 (₹23,072 cr)', null, v(23072, 33148)], ['Loans outstanding (₹97,411 cr)', v(97411, 94936), v(97411, 84477)], ['Borrowings (₹80,882 cr)', null, v(80882, 69941)]];
const states = [['Rajasthan', 15738], ['Andhra Pradesh', 10701], ['Telangana', 10136], ['Tamil Nadu', 9269], ['Karnataka', 8892], ['Gujarat', 7476], ['Maharashtra', 7353], ['Madhya Pradesh', 5399]];
const ops = {
  verticals: flows.map(([k, a, b]) => [k, a == null ? null : r1(a), b == null ? null : r1(b)]),
  geos: states.map(([k, a]) => [`${k} (₹${n0(a)} cr)`, r1(a / 97411 * 100), null]),
  kpis: [
    ['Disbursements (₹ cr)', '10,579', '6,556', '+31% YoY; H1 ₹17,135 cr'],
    ['Sanctions (₹ cr)', '~19,692', '3,380', 'H1 ₹23,072 cr vs ₹33,148 cr in H1FY26 (−30%); Q2 derived as H1 less Q1'],
    ['Loans outstanding (₹ cr)', '97,411', '94,936', '+2.6% QoQ, +15.3% YoY, +4.7% since Mar-26'],
    ['Yield / cost of borrowings, company (%)', '9.41 / 7.20', '9.46 / 7.12', 'Sep-25 9.87 / 7.24; spread 2.21% (Mar-26 2.49%)'],
    ['NIM, company, annualised (%)', '3.83 (H1)', '—', 'H1FY26 3.72%, FY26 3.65%'],
    ['Gross / net NPA (₹ cr)', '3,482 / 1,029', '3,568 / 1,172', 'Incl. ₹667 cr AP-group account (Stage II to NPA per AP High Court order)'],
    ['Provision coverage on Stage 3 (%)', '70.44', '68.2', 'Sep-25 51.48%, Mar-26 63.88%'],
    ['CRAR (%) / debt-equity (x)', '19.83 / 5.64', '20.30 / —', 'Mar-26 20.59% / 5.65x'],
    ['Net worth (₹ cr)', '14,337', '—', '+11% YoY (₹12,920 cr)'],
    ['Foreign borrowings (₹ cr) / hedged', '11,505 / 82%', '—', 'Mar-26 ₹10,014 cr; total borrowings ₹80,882 cr'],
  ],
  src: [SRC.pres, SRC.ppd, SRC.psu],
};

// No earnings call was held or announced by 21-Oct-2026 (none found); the statements below are the company's own
// words in the results material and the CMD's comments as reported on results day.
const quotes = [
  ['Dr Bijay Kumar Mohanty, CMD (as reported)', 'The performance reflected the company\'s business fundamentals and focus on quality growth.', 'psu'],
  ['Dr Bijay Kumar Mohanty, CMD (as reported)', 'The decline in net NPAs reflects the company\'s risk management framework and monitoring mechanisms.', 'psu'],
  ['IREDA, investor presentation', '82 % of Foreign Borrowings are Hedged.', 'pres'],
  ['IREDA, investor presentation', 'Relates to FY 2019-20 for one borrower shifted from stage II to NPA due to AP High Court Order dated 02.07.2025.', 'pres'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Loans (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'NIM (%)', old: F0.nim, neu: F.nim, f: 'n2', bp: true },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Loan growth (%) (unchanged)', F0.aumGrowth, F.aumGrowth],
    ['Yield on loans (bp)', F0.yieldOnAum.map(x => Math.round(x * 100)), F.yieldOnAum.map(x => Math.round(x * 100))],
    ['Cost of funds (bp)', F0.costOfFunds.map(x => Math.round(x * 100)), F.costOfFunds.map(x => Math.round(x * 100))],
    ['Opex (bp of avg. loans)', F0.opexPct.map(x => r1(x * 100)), F.opexPct.map(x => r1(x * 100))],
    ['Fee & other income (₹ cr)', F0.feeIncome, F.feeIncome],
    ['Credit cost (bp, unchanged)', F0.creditCost.map(x => Math.round(x * 100)), F.creditCost.map(x => Math.round(x * 100))],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = V0.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((x, i) => v(x, F0.eps[i]));
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-19', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Margin beat, lending back on track, provisions still elevated. Target ₹${n0(V.tp)} unchanged; the fall in the price takes us to ${rating}`,
  verdict: `A beat on margin: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(v(act.pat, est.pat))}), flat YoY and +63% QoQ, as NII rose ${r1(v(act.nii, q2fy26.nii))}% YoY and impairment fell to ₹${n0(act.prov)} cr from ₹${n0(q1.prov)} cr. EPS ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])} for FY27-29E. Target ₹${n0(V.tp)} (unchanged); at ₹${r1(M.price.last)}, ${r1(upside)}% upside: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `Lending has restarted: disbursements ₹10,579 cr (+31% YoY; Q1 ₹6,556 cr) and Q2 sanctions ~₹19,700 cr against ₹3,380 cr in Q1. Loans ₹${n0(act.book)} cr, +2.6% QoQ and +15.3% YoY, in line with our path (${n0(est.book)}). The Q1 sanction slump that worried us at initiation has reversed.`,
    `Margin beat: NII ₹${n0(act.nii)} cr (${sp(v(act.nii, q2fy26.nii))} YoY, ${sp(v(act.nii, est.nii))} vs our path); yield on our basis ${ann(act, 'ii').toFixed(2)}% annualised vs ~${(Math.round(ann(est, 'ii') * 100) / 100).toFixed(2)}% assumed, helped by interest on NPA recoveries. Company NIM 3.83% for H1 (H1FY26 3.72%), though its spread narrowed to 2.21% as cost of borrowings rose to 7.20%.`,
    `Credit cost lower but not normal: impairment ₹${n0(act.prov)} cr (Q1 ₹419 cr, Q2FY26 ₹70 cr), 0.78% of loans annualised. Gross NPA 3.57% (₹3,482 cr) and net 1.08%, coverage 70.4%. H1 impairment ₹605 cr leaves ~₹140 cr a quarter for H2 within our unchanged 0.90% FY27E.`,
    `What changed: FY27E yield +10 bp, cost of funds +5 bp, opex lower (0.34% of loans) and fee income lower (Q2 only ~₹29 cr). FY27E EPS ${sp(chgEps[0])}, FY28-29E ${sp(chgEps[1])} / ${sp(chgEps[2])}; Sep-28E book barely moves, so the target stays ₹${n0(V.tp)}. The stock's fall to ₹${r1(M.price.last)} (from ₹${r1(prev.price)} at initiation) lifts upside above 15%: ${rating}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was HOLD: IREDA is a well-capitalised, sovereign-backed green-energy lender, but growth had stalled (Q1 sanctions −71%) and a lumpy project-finance book was producing elevated provisions, so we modelled 12% loan growth and 0.9% credit cost in FY27E. Q2 eases the first worry: sanctions of ~₹19,700 cr and disbursements of ₹10,579 cr put H2 growth of ~7% (needed for 12%) within reach, and we keep 12 / 15 / 16%.',
    'Margins were better than we expected. Interest income grew 14% YoY on a book up 15%, and our measured yield jumped to ~9.6% in Q2 from 9.35% in Q1, partly from interest collected on NPA recoveries. We do not extrapolate it: FY27E yield rises only 10 bp (to 9.45%, the H1 level less a lower H2) and FY28-29E are unchanged, while funding costs move 5 bp higher (company cost of borrowings 7.20%, up 8 bp QoQ, with more foreign debt). Fee and other income was weak (~₹29 cr) and we cut it; costs were flat at ~₹78 cr a quarter and we cut FY27E opex by ~₹30 cr.',
    `Asset quality is stabilising rather than healing: gross NPA fell 19 bp QoQ to 3.57%, coverage rose to 70%, but Q2 impairment of ₹187 cr is still well above the ₹70 cr of Q2FY26 and the ₹667 cr AP-group account stays unresolved. Credit cost is unchanged at 0.90% / 0.70% / 0.65%. Net, PAT moves ${sp(v(F.patAttrib[0], F0.patAttrib[0]))} / ${sp(v(F.patAttrib[1], F0.patAttrib[1]))} / ${sp(v(F.patAttrib[2], F0.patAttrib[2]))} for FY27-29E; ROE ${r1(F.roe[1])}% in FY28E (was ${r1(F0.roe[1])}%). The ₹2,994 cr QIP approved in March 2026 remains outside our base case.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 14%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: 1.85x Sep-28E book (IREDA's own one-year-forward P/B median since Mar-2024 × the government financiers' de-rating over the same window; bull 2.4x, bear 1.45x). The quarter does not change the evidence behind the multiple. Sep-28E book is ₹${r1(pb.metric)} a share (was ₹${r1(pb0.metric)}), so the value is ₹${r1(pb.value)}, rounded to a target of ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 21-Oct-2026 close of ₹${r1(M.price.last)}. The house rule makes that a ${rating}, but only just: the target is unchanged and the upgrade comes from the share price, which fell 2.8% on 21-Oct (from ₹106.54 on 19-Oct) and ~7% since our initiation. The justified P/B and residual income cross-checks (~₹63-64) remain well below the target, as at initiation: the market pays for growth and the sovereign parent, not for today's ~14% ROE. No post-results broker target was found (ICICI Securities' last published target was ₹150 on 4-Aug-2026).`,
    scen: [['Bear', SC.bear.tp, '1.45x: another round of large defaults (Stage 3 above 5%), credit cost ~1.3-1.5%, slower growth'], ['Base', V.tp, '1.85x Sep-28E book'], ['Bull', SC.bull.tp, '2.4x: storage/hybrid pipeline drives 17-21% growth, recoveries hold credit cost ~0.45%']],
  },
  risks: [
    'Asset quality: a project-finance book with ~43% in the top 20 borrowers; another Gensol-type default would lift credit cost well above 0.9% (each 10 bp ≈ ₹100 cr of PBT).',
    'Spread: company spread fell to 2.21% (Sep-25 2.63%); the Q2 yield included NPA interest recoveries; a rise in rates or more unhedged foreign debt would compress NII.',
    'Growth: sanctions are lumpy; H2 needs ~7% loan growth for our 12% and solar-manufacturing lending remains deliberately slowed.',
    'Equity dilution: the ₹2,994 cr QIP (approved, not launched) would add book but dilute EPS; the government can dilute only to 68%.',
    'Governance and leadership: CMD on additional charge; board composition. Upside risk: faster recovery of the AP-group and Gensol accounts.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 21-Oct-2026: the 19-Oct-2026 results and investor presentation (board meeting after market hours; 20-Oct was a market holiday), results-day news (Indian Masterminds, PSU Watch, Power Peak Digest, Trade Brains) and the 21-Oct-2026 closing price of ₹103.60 (Screener.in daily series). No earnings call had been held by then; no consensus poll or post-results broker target was found. Consolidated basis. Note: the page labels the operating tables "Industry vertical" / "Geography" and "QoQ CC" / "YoY CC"; here the first is business flows (QoQ / YoY %) and the second the loan book by state (first column = share of the book, %).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${Math.round(act.nii)}; prov ${Math.round(est.prov)} vs ${act.prov}; book ${Math.round(est.book)}; yld est ${ann(est, 'ii').toFixed(2)} act ${ann(act, 'ii').toFixed(2)}; EPS chg ${chgEps.map(r1).join('/')}`);
