// REC Ltd Q2FY27 results update (dated 27-Oct-2026: results approved and filed on Monday 26-Oct-2026 during market
// hours; Tuesday 27-Oct-2026 is the next trading day). The earnings call (29-Oct-2026) came after the update date and
// is not used. Writes data/raw/RECLTD/research/updates/Q2FY27.json, read by public/update.html. New estimates, target
// and scenarios come from data/models/RECLTD.json; the old (initiation) figures from the frozen initiation model
// public/frozen/RECLTD.json and history.json. Consolidated basis throughout (as the initiation).
// Usage: node src/model.js RECLTD && node tools/authoring/RECLTD.update-Q2FY27.js && node src/model.js RECLTD
// Do NOT run tools/authoring/RECLTD.js after this: it has no as-of guard and would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'RECLTD';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, V0 = M0.forecast.dcf;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);
const v = (a, e) => (a / e - 1) * 100;

const SRC = {
  psuw: { t: 'PSU Watch, "REC Q2 standalone net profit falls 23% to Rs 3,391 crore, loan book at Rs 6.17 lakh crore" (26-Oct-2026; standalone line items from the results filing)', url: 'https://psuwatch.com/newsupdates/rec-q2-standalone-net-profit-falls-23-to-rs-3391-crore-loan-book-at-rs-617-lakh-crore' },
  st: { t: 'Sarkaritel, REC H1FY27 results release (26-Oct-2026, 17:00 IST)', url: 'https://www.sarkaritel.com/?p=420219' },
  ppd: { t: 'Power Peak Digest, "REC profit drops 21.2% as loan book reaches Rs 6.17 lakh crore" (27-Oct-2026; consolidated, NII, Stage II, merger NOC)', url: 'https://powerpeakdigest.com/rec-q2-fy27-profit-falls-loan-book-growth/' },
  tb: { t: 'Trade Brains, "REC Q2 net profit at ₹3,477.73 cr ..." (27-Oct-2026, 11:32 IST; consolidated P&L, dividend record date, share price)', url: 'https://tradebrains.in/indian-markets/rec-q2-net-profit-at-347773-cr-as-loan-book-scales-to-617-lakh-crore-declares-350-interim-dividend-12756390' },
  scr: { t: 'Screener.in consolidated quarterly results and daily closing prices', url: 'https://www.screener.in/company/RECLTD/consolidated/' },
};

// Quarterly P&L on the engine's basis (consolidated, ₹ cr). Revenue, finance cost, expenses, other income, PBT, PAT
// from Screener (= the filing). Interest income = standalone filing (₹14,657 cr; Q1 and Q2FY26 backed out of the
// reported +3.3% QoQ and +0.6% YoY): the consulting subsidiary earns almost no interest. Fee & other operating income
// = revenue − interest income. "Costs" = Screener expenses + depreciation = running costs + impairment + FX translation.
const q2fy26 = { book: 616537 / 1.06, ii: 14657 / 1.006, rev: 15153, int: 9131, cost: 476 + 7, oi: 10, pbt: 5549, pat: 4415, eps: 16.77 };
const q1 = { book: 590000, prevBook: 583659, ii: 14657 / 1.0332, rev: 14435, int: 8748, cost: 447 + 7, oi: 35, pbt: 5268, pat: 4193, eps: 15.92 };
const act = { book: 616537, prevBook: 590000, ii: 14657, rev: 15000, int: 9522, cost: 1090 + 7, oi: 10, pbt: 4391, pat: 3478, eps: 13.21 };
for (const o of [q2fy26, q1, act]) { o.fee = o.rev - o.ii; o.nii = o.ii - o.int; o.nti = o.nii + o.fee; o.pre = o.nti - o.cost; if (o.prevBook) o.avg = (o.prevBook + o.book) / 2; }

// GAM's implied Q2 estimate (initiation, frozen model): the loan book compounds evenly from the Q1 actual to the
// FY27E ₹6,24,515 cr (+7%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to
// average book; other income a third of the remainder; tax 21%; 263.32 cr shares.
const g = Math.pow(F0.aum[0] / q1.book, 1 / 3);
const bk = [q1.book * g, q1.book * g * g, F0.aum[0]];
const avgQ = [(q1.book + bk[0]) / 2, (bk[0] + bk[1]) / 2, (bk[1] + bk[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { book: bk[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.fee = (F0.feeIncome[0] - q1.fee) * share; est.int = (F0.interest[0] - q1.int) * share;
est.cost = (F0.opex[0] + F0.provisions[0] - q1.cost) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.nii = est.ii - est.int; est.nti = est.nii + est.fee; est.pre = est.nti - est.cost; est.pbt = est.pre + est.oi;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => (o.avg ? o[k] * 4 / o.avg * 100 : null);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Loan book (₹ cr)', a: act.book, e: est.book, c: null, y: q2fy26.book, q: q1.book, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'Yield, % avg. loans (ann.)', a: ann(act, 'ii'), e: ann(est, 'ii'), c: null, y: null, q: ann(q1, 'ii'), f: 'n2', bp: true },
    { k: 'NII / avg. loans, ann. (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: null, q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Fee & other op. income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Costs + impairment + FX (₹ cr)', a: act.cost, e: est.cost, c: null, y: q2fy26.cost, q: q1.cost, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. GAM est. = the initiation's FY27E path: loan book compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+7%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average book (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, ${r1(F0.sharesOut[0])} cr shares. Interest income is the standalone figure (Q1 and Q2FY26 backed out of the reported +3.3% QoQ and +0.6% YoY). "Costs + impairment + FX" = Screener's expense line plus depreciation: Q2 holds a ₹375 cr impairment charge (Q1: ₹963 cr write-back), a ₹263 cr exchange-translation loss and ₹186 cr of CSR (standalone). Q1 loan book ₹5,90,000 cr (company, rounded); Q2FY26 book ≈ Sep-26 ÷ 1.06. Yield and NII ratios are GAM's (company H1 NIM 3.22%). Higher is worse for finance cost and costs: read their tags inversely. No consensus poll was found.`,
  src: [SRC.psuw, SRC.tb, SRC.scr],
};

// The page labels the two tables "Industry vertical" / "Geography" and the columns "QoQ CC" / "YoY CC": here they are
// loan book and disbursements, QoQ and YoY in % (– = not disclosed in the results material).
const ops = {
  verticals: [
    ['Loans: total (₹6,16,537 cr)', r1(v(616537, 590000)), r1(v(616537, q2fy26.book))],
    ['Loans: renewable energy (₹86,660 cr)', r1(v(86660, 86660 - 8064)), 27],
    ['Loans: infra & logistics (₹61,637 cr)', null, null],
    ['Stage II loans (₹3,235 cr)', null, -80],
  ],
  geos: [
    ['Disb. Q2, power (₹53,541 cr)', r1(v(53541, 79207 - 53541)), null],
    ['Disb. H1, power (₹79,207 cr)', null, null],
    ['Net worth (₹94,325 cr)', null, 14],
  ],
  kpis: [
    ['Loan book (₹ cr)', '6,16,537', '~5,90,000', `+₹26,537 cr (+4.5%) QoQ; +5.6% since Mar-26 (₹5,83,659 cr), ~+6% YoY`],
    ['Disbursements, power (₹ cr)', '53,541', '25,666', 'H1 ₹79,207 cr; Q1 implied as H1 less Q2'],
    ['Renewable energy loans (₹ cr)', '86,660', '78,596', '+₹8,064 cr QoQ, +27% YoY; infra & logistics ₹61,637 cr (>10% of loans)'],
    ['NIM, company basis (%)', '3.22 (H1)', '—', 'FY26 3.43% (initiation); our basis 3.4% for FY27E'],
    ['Net credit-impaired assets (%)', '0.11', '—', 'Sep-25 0.24%; one Stage III asset of ₹4.16 cr resolved in the quarter'],
    ['Stage II loans (₹ cr)', '3,235', '—', '−80% YoY'],
    ['Impairment, standalone (₹ cr)', '375 charge', '(963) write-back', 'Q2FY26 ₹135 cr charge'],
    ['Exchange-translation loss (₹ cr)', '263', '—', 'Q2FY26 ₹79 cr; CSR ₹186 cr (₹17 cr)'],
    ['CRAR / CET1 (%)', '24.04 / 20.91', '23.06 (Jun-26)', 'Well above the 15% minimum'],
    ['Net worth (₹ cr)', '94,325', '—', '+14% YoY; BVPS ~₹358'],
    ['Interim dividend (₹/share)', '3.50', '4.25', 'Record date 30-Oct-2026; FY27 so far ₹7.75'],
  ],
  src: [SRC.st, SRC.ppd, SRC.psuw],
};

// The earnings call was held on 29-Oct-2026, after the update date: the statements below are the company's own words
// in the results release, as reported on 26-27 Oct.
const quotes = [
  ['REC results release', 'The Loan Book of REC increased by 5% sequentially during the quarter reaching Rs. 6.17 lakh crore.', 'ppd'],
  ['REC results release', 'REC still maintained a healthy NIM of 3.22% during H1 FY27.', 'ppd'],
  ['REC results release', 'Stage II loan assets fell 80% YoY, driven by focused recovery efforts and effective monitoring.', 'psuw'],
  ['REC results release', 'REC remains the largest standalone financier in the power sector.', 'psuw'],
  ['REC results release, as reported', 'REC received an RBI no-objection certificate on the PFC merger on 15-Oct-2026, subject to conditions; the merger still needs the requisite approvals.', 'ppd'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Loan book (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'NIM (%)', old: F0.nim, neu: F.nim, f: 'n2', bp: true },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Loan growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on loans (%)', F0.yieldOnAum, F.yieldOnAum],
    ['Cost of funds (%)', F0.costOfFunds, F.costOfFunds],
    ['Credit cost (bp of avg. loans)', F0.creditCost.map(x => Math.round(x * 100)), F.creditCost.map(x => Math.round(x * 100))],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = V0.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((x, i) => v(x, F0.eps[i]));
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Loan growth returns, but funding costs bite: PAT −21% YoY. EPS cut ${Math.round(Math.min(...chgEps.map(Math.abs)))}-${Math.round(Math.max(...chgEps.map(Math.abs)))}%, BUY retained, target ₹${n0(V.tp)}`,
  verdict: `Miss on profit, beat on growth: PAT ₹${n0(act.pat)} cr, ${Math.abs(r1(v(act.pat, est.pat)))}% below our ₹${n0(est.pat)} cr and ${Math.abs(r1(v(act.pat, q2fy26.pat)))}% lower YoY, as finance cost rose 8.9% QoQ and a ₹375 cr impairment charge replaced Q1's write-back; the loan book grew 4.5% QoQ against our ~${r1((g - 1) * 100)}%. EPS ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])} for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `Growth is back: loan book ₹${n0(act.book)} cr, +₹26,537 cr (+4.5%) QoQ and +5.6% since March, on power disbursements of ₹53,541 cr (H1 ₹79,207 cr). Renewables +27% YoY to ₹86,660 cr. Our 7% FY27E is nearly done at the half-year; we raise it to 9%.`,
    `The spread is the problem: interest income +3.3% QoQ but finance cost +8.9% to ₹${n0(act.int)} cr, so NII ₹${n0(act.nii)} cr fell ${Math.abs(r1(v(act.nii, q2fy26.nii)))}% YoY and was ${Math.abs(r1(v(act.nii, est.nii)))}% below our path. Company H1 NIM 3.22% (FY26 3.43%).`,
    `Below the line: ₹375 cr impairment charge (Q1 ₹963 cr write-back), ₹263 cr exchange loss (₹79 cr a year ago), CSR ₹186 cr (₹17 cr). PAT ₹${n0(act.pat)} cr, down ${Math.abs(r1(v(act.pat, q2fy26.pat)))}% YoY and ${Math.abs(r1(v(act.pat, q1.pat)))}% QoQ. Asset quality stays clean: net credit-impaired 0.11%, Stage II −80% YoY to ₹3,235 cr; CRAR 24.0%.`,
    `What changed: cost of funds +25 / 25 / 20 bp to 7.05-7.10%, loan growth 9% in FY27E (was 7%), FY27E credit cost −3 bp (was −7 bp), higher FX loss. EPS falls ${Math.abs(r1(chgEps[0]))}% / ${Math.abs(r1(chgEps[1]))}% / ${Math.abs(r1(chgEps[2]))}%; Sep-28E book ${sp(v(pb.metric, pb0.metric))}. 0.85x P/B unchanged: target ₹${n0(V.tp)}, BUY.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that REC is a well-capitalised, clean-book power lender priced at a discount to its own history, whose earnings would stall in FY27-28 as prepayments held the book back and spreads narrowed from their 2022-25 peak. Q2 moved the two halves in opposite directions. Growth came back faster than we assumed (+4.5% QoQ, the best quarter in over a year), with renewables and infrastructure leading. But funding costs went up, not down: finance cost +8.9% QoQ on borrowings up ~4% since March, ~7.2% annualised on our basis against the 6.8% we assumed for the year.',
    `We now model cost of funds at 7.05% for FY27E and 7.10% for FY28-29E, which takes our NIM to ${r1(F.nim[0])}% / ${r1(F.nim[1])}% (was ${r1(F0.nim[0])}% / ${r1(F0.nim[1])}%) and the spread to ~2.4% from FY28E. Faster growth offsets part of it: NII moves ${sp(v(F.nii[0], F0.nii[0]))} / ${sp(v(F.nii[1], F0.nii[1]))} / ${sp(v(F.nii[2], F0.nii[2]))} for FY27-29E. FY27E also carries a higher exchange loss (₹1,710 cr incl. fair-value losses, was ₹1,570 cr) and a smaller net write-back.`,
    `Net, PAT moves ${sp(v(F.patAttrib[0], F0.patAttrib[0]))} / ${sp(v(F.patAttrib[1], F0.patAttrib[1]))} / ${sp(v(F.patAttrib[2], F0.patAttrib[2]))}; ROE ${r1(F.roe[1])}% in FY28E (was ${r1(F0.roe[1])}%). Asset quality is unchanged and strong (Stage III ₹1,380 cr in NCLT, half covered). The stock is at ${(M.price.last / F.bvps[0]).toFixed(2)}x FY27E book: a slower-earning REC is already in the price. The PFC merger (RBI NOC on 15-Oct) stays outside our numbers.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 16%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 0.85x Sep-28E book (REC's own forward P/B median since Apr-2021 × the ten-lender factor at initiation; bull 1.10x, bear 0.45x). The quarter does not change the evidence behind the multiple; only book moves, to ₹${r1(pb.metric)} a share (was ₹${r1(pb0.metric)}) on lower profit. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 27-Oct-2026 close of ₹${n0(M.price.last)}: BUY. The stock fell 3.9% on 27-Oct from ₹298.20. No post-results broker target was public by the close on 27-Oct.`,
    scen: [['Bear', SC.bear.tp, '0.45x: state borrowers refinance with banks, spread −15-25 bp more, credit cost +25 bp'], ['Base', V.tp, '0.85x Sep-28E book'], ['Bull', SC.bull.tp, '1.10x: prepayments fade, sanctions convert, book +12-13%, funding costs ease']],
  },
  risks: [
    'Upside: H2 disbursements as heavy as Q2 (the committed-sanctions pipeline), or the PFC merger closes on terms that re-rate the combined entity.',
    'Spread: funding costs stay at Q2 levels while repo-linked loans reprice down; each 10 bp of spread ≈ ₹600 cr of PBT.',
    'Prepayments: state utilities refinance with banks again (₹1 lakh cr in FY26), stalling the book.',
    'Merger: shareholder, creditor and NCLT approvals pending; the 88:100 swap and minority treatment.',
    'Asset quality: 84% state-sector book; a discom slip or seasoning of under-construction renewable loans would raise credit cost; FX translation losses are volatile.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results filing and release (as reported by PSU Watch, Sarkaritel, Power Peak Digest and Trade Brains), Screener.in consolidated quarterly results and the 27-Oct-2026 closing price (Screener.in daily series). The earnings call (29-Oct-2026) came after the update date and is not used; no consensus poll or post-results broker target was found. Consolidated basis. Note: the page labels the operating tables "Industry vertical" / "Geography" and "QoQ CC" / "YoY CC"; here they are loans and disbursements, QoQ and YoY in %.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${Math.round(act.nii)}; cost ${Math.round(est.cost)} vs ${act.cost}; book ${Math.round(est.book)}; EPS chg ${chgEps.map(r1).join('/')}`);
