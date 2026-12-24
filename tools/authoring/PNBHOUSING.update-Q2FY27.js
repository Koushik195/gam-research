// PNB Housing Finance Q2FY27 results update, dated 29-Oct-2026. Board approved the results on Wednesday 28-Oct-2026; the
// earnings call was held the same day. 29-Oct (Thursday) is the next trading day; close ₹1,110.00 (Screener daily series,
// inserted into the weekly price series by tools/authoring/PNBHOUSING.patch.js).
// Writes data/raw/PNBHOUSING/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/PNBHOUSING.json; the old (initiation) figures from the frozen initiation model public/frozen/PNBHOUSING.json
// and history.json events[0].
// Usage: node src/model.js PNBHOUSING && node tools/authoring/PNBHOUSING.update-Q2FY27.js && node src/model.js PNBHOUSING
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'PNBHOUSING';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  res: { t: 'PNB Housing Finance Q2FY27 unaudited results and press release, board meeting 28-Oct-2026 (BSE/NSE filing; figures as reported by JM Financial Services market news, 29-Oct-2026 08:29 IST)', url: 'https://www.jmfinancialservices.in/market-news-and-insights/1740931' },
  im: { t: 'Indian Masterminds, "PNB Housing Finance Q2 FY27 results" (28-Oct-2026): consolidated PAT, NIM, yield, CRAR and the ₹580 cr consensus', url: 'https://indianmasterminds.com/news/pnb-housing-finance-q2-fy27-results-net-profit-aum-growth-246410/' },
  call: { t: 'PNB Housing Finance Q2FY27 earnings call, 28-Oct-2026 (summary: compoundingai.in / Cofacto, "Q2 FY27 earnings call"; transcript filed later)', url: 'https://compoundingai.in/market-news/pnbhousing-q2-fy27-earnings-call' },
  scr: { t: 'Screener.in (consolidated quarterly results; daily share price, 29-Oct-2026 close ₹1,110.00)', url: 'https://www.screener.in/company/PNBHOUSING/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E ratios to average loan asset (frozen model) applied to the quarter.
// Loan-asset path: Q1 actual ₹89,670 cr compounding evenly to the initiation's FY27E ₹1,03,069 cr (+4.75% a quarter).
// Interest income, interest expense, fees, opex and provisions = FY27E ratio to average loan asset ÷ 4 on Q2 average loan asset;
// tax 22.5%; EPS on 26.05 cr shares. Quarter lines: interest income = NII + finance cost (company); fees = Screener revenue −
// interest income; opex = NII + fees + other income − operating profit (PBT − provisions); provisions = company write-back.
const mk = o => { o.nii = o.ii - o.ie; o.nti = o.nii + o.fee + (o.oi || 0); o.ppop = o.nti - o.opex; o.pbt = o.ppop - o.prov; return o; };
const q2fy26 = mk({ aum: 79771, ii: 2017.5, ie: 1267, fee: 110.5, oi: 3, opex: 217.5, prov: -113.2, pat: 582, eps: 22.33, gnpa: 1.04, nnpa: 0.69, cnim: 3.67 });
const q1 = mk({ aum: 89670, ii: 2142, ie: 1339, fee: 121, oi: 2, opex: 237, prov: -29.1, pat: 557, eps: 21.39, gnpa: 0.95, nnpa: 0.58, cnim: 3.50 });
const act = mk({ aum: 95079, ii: 2289.5, ie: 1415, fee: 133.5, oi: 1, opex: 259.6, prov: -47.6, pat: 617, eps: 23.64, gnpa: 0.91, nnpa: 0.55, cnim: 3.67 });
q1.avg = (87347 + q1.aum) / 2; act.avg = (q1.aum + act.aum) / 2;
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const ratio = k => F0[k][0] / F0.avgAum[0] / 4;
const est = { aum: q1.aum * g };
est.avg = (q1.aum + est.aum) / 2;
est.ii = est.avg * ratio('interestIncome'); est.ie = est.avg * ratio('interest'); est.fee = est.avg * ratio('feeIncome');
est.opex = est.avg * ratio('opex'); est.prov = est.avg * ratio('provisions'); est.oi = 0; mk(est);
est.pat = est.pbt * (1 - 0.225); est.eps = est.pat / F0.sharesOut[0];
const nim = o => (o.avg ? o.nii * 4 / o.avg * 100 : null), ci = o => o.opex / o.nti * 100, cc = o => (o.avg ? o.prov * 4 / o.avg * 100 : null);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Loan asset (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. loan asset, ann. (%)', a: nim(act), e: nim(est), c: null, y: null, q: nim(q1), f: 'n2', bp: true },
    { k: 'NIM, company basis (%)', a: act.cnim, e: null, c: null, y: q2fy26.cnim, q: q1.cnim, f: 'n2', bp: true },
    { k: 'Fees & other income (₹ cr)', a: act.fee + act.oi, e: est.fee, c: null, y: q2fy26.fee + q2fy26.oi, q: q1.fee + q1.oi, f: 'n0' },
    { k: 'Opex (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Opex / NTI (%)', a: ci(act), e: ci(est), c: null, y: ci(q2fy26), q: ci(q1), f: 'pct', bp: true },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions, net (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. loans (ann.)', a: cc(act), e: cc(est), c: null, y: null, q: cc(q1), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 580, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, basic (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: q2fy26.gnpa, q: q1.gnpa, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: q2fy26.nnpa, q: q1.nnpa, f: 'n2', bp: true },
  ],
  note: `Consolidated. GAM est. = the initiation's FY27E path: loan asset compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+18%), with FY27E interest income ${(F0.interestIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, interest expense ${(F0.interest[0] / F0.avgAum[0] * 100).toFixed(2)}%, fees ${(F0.feeIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, opex ${(F0.opex[0] / F0.avgAum[0] * 100).toFixed(2)}% and provisions ${(F0.provisions[0] / F0.avgAum[0] * 100).toFixed(2)}% of average loan asset, tax 22.5%. Provisions are net write-backs (negative). Q2 NII includes a one-time interest recovery on a legacy corporate account (~18 bp of NIM; adjusted NIM 3.49%). Ratios on loan asset are GAM's; the company's NIM is on average total assets. Consensus PAT ₹580 cr (results-day press); no other consensus lines found. Higher is worse for opex, opex/NTI, provisions, credit cost and NPAs: read their beat/miss tags inversely.`,
  src: [SRC.res, SRC.im, SRC.scr],
};

const ops = {
  verticals: [
    ['Affordable (retail loan book)', null, 45],
    ['Emerging Markets (retail loan book)', null, 22],
    ['Affordable + Emerging: 41% of retail (45% targeted by Mar-27)', null, null],
    ['Total loan asset', r1((act.aum / q1.aum - 1) * 100), r1((act.aum / q2fy26.aum - 1) * 100)],
    ['AUM (₹98,210 cr, incl. ₹3,131 cr loans sold)', null, 17],
  ],
  geos: [
    ['Disbursements, total (₹9,609 cr)', null, 60],
    ['Retail disbursements (₹9,250 cr, record)', null, 54],
    ['  Prime (₹4,380 cr)', null, 44],
    ['  Emerging (₹2,882 cr)', null, 36],
    ['  Affordable (₹1,149 cr)', null, 40],
    ['Net interest income', r1((act.nii / q1.nii - 1) * 100), r1((act.nii / q2fy26.nii - 1) * 100)],
    ['PAT', r1((act.pat / q1.pat - 1) * 100), r1((act.pat / q2fy26.pat - 1) * 100)],
  ],
  kpis: [
    ['Portfolio yield / cost of borrowing (%)', '9.74 / 7.31', '9.48 / 7.36', 'Yield 9.56% ex one-off; incremental COB 7.26% (−15 bp)'],
    ['Spread / NIM (%)', '2.43 / 3.67', '2.12 / 3.50', 'Adjusted 2.24 / 3.49 (ex legacy corporate recovery)'],
    ['Opex / avg. total assets (%)', '1.03', '0.99', 'Opex ₹260 cr, +20% YoY; ~₹7 cr one-off GST'],
    ['Credit cost (bp)', '(19)', '(13)', '₹75 cr recovered from written-off pool'],
    ['GNPA / NNPA (%)', '0.91 / 0.55', '0.95 / 0.58', 'PCR ~40%; 24m-vintage 30+ dpd 0.4% (0.2%)'],
    ['Written-off pool left (₹ cr)', '~320 retail / ~650 corp.', 'n.a.', 'Corporate pool: two accounts declared fraud'],
    ['ROA / ROE, annualised (%)', '2.53 / 12.33', 'n.a.', 'H1 ROA 2.44%; FY27 guide ~2.4%'],
    ['CRAR, standalone (%)', '27.03', '28.26', 'Sep-25 29.80%; D/E 3.9x (consolidated)'],
    ['Credit rating', 'AAA (all four)', 'AAA (2 of 4)', 'CRISIL upgraded in Q2; CARE/India Ratings AAA'],
  ],
  src: [SRC.res, SRC.call, SRC.im],
};

// Call statements: only the short phrases in double quotes inside the text are verbatim (as quoted by the call summary);
// the rest is the summary's paraphrase, marked [paraphrase].
const quotes = [
  ['Ajai Shukla, MD & CEO (press release)', '"Q2 FY27 has been another encouraging quarter for PNB Housing Finance" ... "we remain confident in the long-term housing finance opportunity."', 'res'],
  ['Management (call)', '[paraphrase] FY27 loan-book growth guidance of 18-20% is maintained, not raised, with the run-rate at ~19%; no FY28 target until the strategy work in Q3 - "the idea is not to degrow."', 'call'],
  ['Management (call)', '[paraphrase] The 25 bp repo hike adds ~9-10 bp to the cost of borrowing; retail lending rates go up 10-15 bp and corporate 15-20 bp from 1-Nov, 8-10 bp on the book immediately, so the NIM effect is neutral to positive. Repricing of legacy bank lines after AAA ratings should bring a "real measurable benefit" in FY28.', 'call'],
  ['Management (call)', '[paraphrase] Normalised credit cost should be ~10-12 bp once recoveries taper (from FY28); the retail written-off pool is ~₹320 cr and the corporate (fraud) pool ~₹650 cr.', 'call'],
  ['Vinay, CFO (call)', '[paraphrase] 24-month vintage 30+ delinquency rose to 0.4% from 0.2%: "not a significant jump", to be examined further. ROA guidance of ~2.4% for FY27 is kept as the normalised level.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const bp = a => a.map(v => Math.round(v * 1000) / 10);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Loan asset (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Loan-asset growth (%)', F0.aumGrowth, F.aumGrowth],
    // rates shown in basis points: the page prints drivers to one decimal
    ['Yield on avg. loans (bp)', bp(F0.yieldOnAum), bp(F.yieldOnAum)],
    ['Cost of funds (bp)', bp(F0.costOfFunds), bp(F.costOfFunds)],
    ['NII / avg. loans (bp)', bp(F0.nim), bp(F.nim)],
    ['Fees / avg. loans (bp)', bp(F0.feePct), bp(F.feePct)],
    ['Opex / avg. loans (bp)', bp(F0.opexPct), bp(F.opexPct)],
    ['Credit cost, avg. loans (bp)', bp(F0.creditCost), bp(F.creditCost)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100), chgPat = F.patAttrib.map((v, i) => (v / F0.patAttrib[i] - 1) * 100);
const vs = (act.pat / est.pat - 1) * 100;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth back at 19% and a clean beat, but a one-off and recoveries flatter it; at 1.2x book the stock still prices in more: SELL',
  verdict: `Beat: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(vs)}) and consensus ₹580 cr, helped by a one-time corporate interest recovery (~₹40 cr) and ₹75 cr of write-off recoveries. We lift FY27E loan growth to 19%, yields for the November repricing and fees: PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, ${sp(upside)} to target: SELL.`,
  takeaways: [
    `Loan asset ₹${n0(act.aum)} cr, +19% YoY and +6.0% QoQ (Q1 +2.7%), ahead of our +4.75% a quarter path; disbursements ₹9,609 cr, +60% (retail ₹9,250 cr, a record, incl. a pool buyout). Affordable +45%, Emerging +22%: 41% of retail. Guide of 18-20% kept, not raised.`,
    `NII ₹${n0(act.nii)} cr, +17% YoY, ${sp((act.nii / est.nii - 1) * 100)} vs our path: portfolio yield 9.74% (+26 bp QoQ) includes a one-time legacy corporate recovery; adjusted NIM 3.49% vs reported 3.67% (Q1 3.50%). Cost of borrowing 7.31% (−5 bp), incremental 7.26%. Opex ₹260 cr, +20% YoY (Affordable hiring).`,
    `Provisions a ₹48 cr write-back (credit cost −19 bp) on ₹75 cr recovered from the written-off pool; GNPA 0.91% (0.95%), NNPA 0.55%. But 24-month-vintage 30+ delinquency doubled to 0.4%, and management guides 10-12 bp normalised credit cost from FY28. ROA 2.53%, ROE 12.3%.`,
    `What changed: after the October repo hike the company is raising lending rates 10-15 bp (retail) from 1-Nov, against ~9-10 bp on funding: margin-neutral to slightly positive. Underlying, the quarter is close to our path; our target moves ₹${n0(prev.tp)} -> ₹${n0(V.tp)} and the stock (₹${n0(M.price.last)}, ~1.2x FY28E book) stays far above it.`,
  ],
  results, ops, quotes,
  view: [
    `Strip out the ~₹40 cr one-time corporate interest recovery in NII and the ₹${n0(est.prov - act.prov)} cr of write-backs above our path, and Q2 PBT is ~₹${n0(act.pbt - 40 - (est.prov - act.prov))} cr, in line with our ₹${n0(est.pbt)} cr. The real news is volume: the book grew 6% in the quarter after a soft Q1 (cheque-realisation accounting), and the 19% run-rate sits in the middle of the 18-20% guide, which management kept. ROE of 12.3% with a negative credit cost is still below our 13.1% cost of equity; it has not changed the case.`,
    `We raise FY27E loan growth to 19% (was 18%) and leave FY28-29E at 18% / 17%. The rate hike is passed through: we add 8 bp to FY27E yield (H1 run-rate plus November repricing) and 8 / 6 bp to FY28-29E, against +5 / +3 bp on cost of funds in FY28-29E, so spread widens 3-8 bp. Fees go to 0.54% / 0.52% (from 0.50%) on disbursement-linked fees and planned assignments of non-housing pools; opex rises 2 bp a year for Affordable hiring.`,
    `Credit cost: FY27E −0.15% (was −0.12%) on H1's −0.17%, FY28E +0.10% (was +0.08%, now management's 10-12 bp guide); FY29E stays +0.18% as the Affordable book seasons (the 30+ dpd uptick supports this). Net, PAT changes ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} and EPS ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])}; FY28E ROE ${r1(F.roe[1])}% (was ${r1(F0.roe[1])}%). The quarter does not change the evidence behind the 0.65x P/B multiple, so method and multiple stay.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E book: (ROE 13 − g 9) ÷ (Ke ${r1(V.ke)} − g 9)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 13%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 0.65x Sep-28E book (PNB Housing's own forward P/B median since Apr-2021, 0.99x, × the housing-finance set's 35% de-rating against its five-year medians at initiation). Book per share moves ₹${r1(pb.metric - M0.forecast.dcf.blend.methods.find(m => m.key === 'pb').metric)} to ₹${r1(pb.metric)}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${sp(upside)} against the 29-Oct-2026 close of ₹${n0(M.price.last)}: SELL. Even the cross-checks (justified P/B ₹${Math.round(jpb.value)}, residual income ₹${Math.round(ri.value)}) sit 24-27% below the price: the market prices a re-rating to ~1.2x book on growth and AAA funding that a 12% ROE does not yet earn. Our target is well below the brokers' (Motilal Oswal Buy ₹1,390 before the results); the gap is the sector-relative multiple, flagged at initiation.`,
    scen: [['Bear', SC.bear.tp, '0.45x: bank competition and BT-outs hold growth to 15/14/13%, yield 12 bp lower, Affordable seasons badly (credit cost +15 bp), long-run ROE 11.5%'], ['Base', V.tp, '0.65x Sep-28E book'], ['Bull', SC.bull.tp, '0.80x: loan book +22/21/20%, yields 8 bp higher on mix and AAA funding, credit cost 5 bp lower, long-run ROE 14.5%']],
  },
  risks: [
    'Upside risk to our SELL: the market keeps paying ~1.2x book for growth plus AAA funding; a re-rating of the HFC set or faster ROE (AAA repricing of legacy bank lines in FY28) would move the target up sharply (each 0.1x of P/B is ~₹96).',
    'Asset quality in Affordable: 24-month-vintage 30+ delinquency rose to 0.4% from 0.2% in one quarter; normalised credit cost of 10-12 bp (guide) could prove light as the book seasons.',
    'Recoveries run out: H1 profit includes ₹142 cr of write-off recoveries; the pools left (~₹320 cr retail, ~₹650 cr corporate fraud accounts) are finite and lumpy.',
    'Rate pass-through: if banks do not raise prime home-loan rates, the 10-15 bp hike invites balance-transfer outflows in Prime (59% of retail).',
    'Principal business criteria: the company is close to the housing-loan threshold and plans assignments of non-housing pools, which could slow Affordable/LAP growth.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the Q2FY27 results and press release (board meeting 28-Oct-2026), the earnings call (28-Oct-2026; content taken from a third-party call summary, transcript filed later), results-day news, and the 29-Oct-2026 closing price (Screener.in daily series). Broker notes dated after 29-Oct are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${act.nii}; PBT est ${Math.round(est.pbt)} act ${Math.round(act.pbt)}; loans est ${Math.round(est.aum)}`);
