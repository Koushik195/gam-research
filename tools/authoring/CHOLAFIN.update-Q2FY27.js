// Cholamandalam Investment & Finance Q2FY27 results update (dated 29-Oct-2026: board meeting and results on 28-Oct-2026,
// earnings call the same evening; Thursday 29-Oct-2026 is the next trading day).
// Writes data/raw/CHOLAFIN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/CHOLAFIN.json; the old (initiation) figures from the frozen initiation model public/frozen/CHOLAFIN.json
// and history.json. Usage: node src/model.js CHOLAFIN && node tools/authoring/CHOLAFIN.update-Q2FY27.js && node src/model.js CHOLAFIN
// Do NOT run tools/authoring/CHOLAFIN.js after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'CHOLAFIN';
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
  ppt: { t: 'Cholamandalam Q2FY27 investor presentation, 28-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=bd632002-59d8-4789-81e6-e78080fa3211.pdf' },
  call: { t: 'Cholamandalam Q2FY27 earnings call, 28-Oct-2026 (hosted by Kotak; transcript filed with BSE/NSE on 4-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=fac6e26a-3d87-457c-9832-84a2228e0a01.pdf' },
  q1: { t: 'Cholamandalam Q1FY27 investor presentation, 28-Jul-2026 (previous-quarter figures)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=285a4d97-d721-4789-9ec2-1510822d371d.pdf' },
  pl: { t: 'Prabhudas Lilladher, "CIFC Q2FY27 result update: growth sustains with improvement in credit cost" (BUY, ₹2,000), 29-Oct-2026', url: 'https://www.plindia.com/pl-research/cholamandalam-investment-and-finance-company-cifc-in-q2fy27-result-update-growth-sustains-with-improvement-in-credit-cost-buy/' },
  scr: { t: 'Screener.in (consolidated quarterly results; daily closing price)', url: 'https://www.screener.in/company/CHOLAFIN/consolidated/' },
};

// Quarterly P&L on the engine's basis (consolidated, Screener; ₹ cr). Revenue = revenue from operations (interest + fees);
// impairment = the company's net credit losses (standalone presentation; subsidiaries are immaterial); opex = Screener expenses
// + depreciation − impairment. PBT reconciles to the reported figure within ₹1 cr. AUM = business AUM (the model's basis).
const q1 = { aum: 233586, rev: 8856, int: 4007, opex: 2652 + 75 - 922, prov: 922, oi: 102, pbt: 2224, pat: 1656, eps: 19.43 };
const q2fy26 = { aum: 199159, rev: 7491, int: 3517, opex: 2460 + 71 - 897, prov: 897, oi: 123, pbt: 1566, pat: 1160, eps: 13.78 };
const act = { aum: 248045, rev: 9271, int: 4334, opex: 2790 + 83 - 874, prov: 874, oi: 125, pbt: 2188, pat: 1630, eps: 19.01 };
q1.avg = (224334 + q1.aum) / 2; q2fy26.avg = (192148 + q2fy26.aum) / 2; act.avg = (q1.aum + act.aum) / 2; // Mar-26 ₹2,24,334 cr; Jun-25 ₹1,92,148 cr
for (const o of [q1, q2fy26, act]) { o.nii = o.rev - o.int; o.ppop = o.nii - o.opex; }

// GAM's implied Q2 estimate (initiation, frozen model): business AUM compounds evenly from the Q1 actual to the FY27E
// ₹2,73,687 cr. Each P&L line = (FY27E total − Q1 actual) spread over Q2-Q4 in proportion to average AUM; other income a third.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: aumQ[0], avg: avgQ[0] };
est.rev = (F0.sales[0] - q1.rev) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.nii = est.rev - est.int; est.ppop = est.nii - est.opex; est.pbt = est.ppop - est.prov + est.oi;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const v = (a, e) => (a / e - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Business AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net income incl. fees (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'Net income / avg. AUM, ann. (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: ann(q2fy26, 'nii'), q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Net credit losses (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, consolidated (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross Stage 3 (%)', a: 3.25, e: null, c: null, y: 3.35, q: 3.29, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: business AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+22%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, ${r1(F0.sharesOut[0])} cr shares. Lines are consolidated (Screener) with net credit losses from the company's presentation; opex includes depreciation. Net income / AUM and credit cost are GAM's calculations on business AUM (company: NIM 7.9%, credit cost 1.4% of assets). Higher is worse for finance cost, opex, credit losses, credit cost and Stage 3: read their tags inversely. No pre-results consensus poll was found.`,
  src: [SRC.ppt, SRC.q1, SRC.scr],
};

// AUM by product (₹ cr): Q1FY27, Q2FY27, Q2FY26. The page labels the two tables "Industry vertical" and "Geography" and the
// columns "QoQ CC" / "YoY CC": here they are business AUM by product and disbursements by ecosystem, growth QoQ and YoY in %.
const aum = [['Vehicle finance', 124132, 129787, 107568], ['Loan against property', 54130, 57447, 46302], ['Home loans', 23644, 25240, 20405], ['Consumer & small ent. (CSEL)', 15884, 17216, 13952], ['SME', 9923, 10943, 7544], ['Secured business & personal (SBPL)', 3730, 3966, 2932], ['Gold loans', 2143, 3446, 456]];
const disb = [['Vehicle finance', 16503, 17801, 13539], ['MSME ecosystem (LAP, SME, SBPL)', 7151, 9345, 6597], ['Consumer ecosystem (HL, CSEL, gold)', 5959, 8726, 4306], ['Total disbursements', 29612, 35872, 24442]];
const gr = ([k, a, b, c]) => [`${k} (₹${n0(b)} cr)`, r1((b / a - 1) * 100), r1((b / c - 1) * 100)];
const ops = {
  verticals: aum.map(gr),
  geos: disb.map(gr),
  kpis: [
    ['Net income margin, company (%)', '7.9', '8.2', 'Q2FY26 7.9%; lower assignment (DA) gains QoQ'],
    ['Cost of funds, company (% of assets)', '6.8', '6.7', 'One repo hike so far; FY27 +10-20 bp YoY guided'],
    ['Opex, company (% of assets)', '3.1', '3.0', 'July salary revisions; outsourced staff moved to payroll; guide 3.0-3.1%'],
    ['Credit cost, company (% of assets)', '1.4', '1.5', 'Q2FY26 1.7%; net credit losses (3%) YoY'],
    ['Gross Stage 3 / GNPA (RBI) (%)', '3.25 / 4.44', '3.29 / 4.50', 'NNPA (RBI) 2.92% (2.95%); Stage 3 PCR 45.3% (45.7%)'],
    ['PBT ROTA / ROE (%)', '3.4 / 19.4', '3.7 / 21.2', 'Q2FY26 3.0 / 18.1'],
    ['Cost to net income (%)', '39.2', '36.3', 'Q2FY26 39.7%'],
    ['CRAR / Tier 1 (%)', '20.62 / 16.02', '19.81 / 14.81', 'CCD conversion completed; board approved up to ₹5,000 cr equity raise'],
    ['Net worth (₹ cr)', '34,474', '32,078', 'Incl. ₹2,000 cr CCD conversion in Q2'],
    ['Liquid assets (₹ cr)', '21,974', '23,984', 'Incl. undrawn sanctioned lines'],
  ],
  src: [SRC.ppt, SRC.q1, SRC.call],
};

const quotes = [
  ['Ravindra Kundu, MD & CEO', 'At the beginning of the year, our objective was to deliver around 25% growth while maintaining net credit costs at approximately 1.4% for the full year. We are pleased that these metrics have already been achieved in the first half of the year itself.', 'call'],
  ['Ravindra Kundu, MD & CEO', 'We do not believe it is prudent to raise our guidance at this stage. Having said that, given the seasonal strength and historical performance of Q3 and Q4, there is potential for outcomes to be better than our current expectations.', 'call'],
  ['Ravindra Kundu, MD & CEO', 'Based on our current assessment, we do not foresee any material issues in our portfolio. However, we continue to monitor developments closely.', 'call'],
  ['Arul Selvan, CFO', 'Even if there is an increase of up to 50 basis points during the second half of the year, we believe the overall cost of funds for the full year may increase by only around 15 to 20 basis points on a year-on-year basis.', 'call'],
  ['Arul Selvan, CFO', 'We expect the Opex ratio to remain broadly in the 3.0% to 3.1% range in the near term. However, over the next two to three years, our objective is to drive further operating efficiencies and gradually bring the Opex ratio down to around 2.8%.', 'call'],
  ['Vellayan Subbiah, Executive Chairman', 'The proposed capital raise is therefore primarily aimed at reinforcing our balance sheet and ensuring we remain well positioned to capture future growth opportunities.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Business AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4: the page's EPS sidebar reads rows[4]
    { k: 'Provisions (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // Rate drivers in bp so the page's one-decimal format shows the changes.
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Cost of funds (bp)', F0.costOfFunds.map(x => x * 100), F.costOfFunds.map(x => x * 100)],
    ['Credit cost (bp of avg. AUM)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
    ['Opex (bp of avg. AUM)', F0.opexPct.map(x => x * 100), F.opexPct.map(x => x * 100)],
    ['Yield on AUM (%)', F0.yieldOnAum, F.yieldOnAum],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.patAttrib.map((x, i) => (x / F0.patAttrib[i] - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth at 25% with credit cost falling: dearer funding offsets the beat; BUY, target ₹1,880 unchanged',
  verdict: `In line on profit, better on the drivers: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${r1(Math.abs(v(act.pat, est.pat)))}% below), with AUM and credit cost ahead of our path and opex and funding behind it. We raise FY27E AUM growth to 24% and cut credit cost, but higher funding costs offset it: PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E. Target ₹${n0(V.tp)} (unchanged); at ₹${n0(M.price.last)}, ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `Business AUM ₹${n0(act.aum)} cr, +${r1(v(act.aum, q2fy26.aum))}% YoY and +${r1(v(act.aum, q1.aum))}% QoQ (our path +${r1((g - 1) * 100)}%); disbursements +47% YoY to ₹35,872 cr. Vehicle finance +21% YoY, LAP +24%, SME +45%, gold ₹3,446 cr (Q1 ₹2,143 cr). Management says it met its ~25% growth objective in H1 but did not raise guidance.`,
    `Net credit losses ₹${n0(act.prov)} cr, (3%) YoY: ${ann(act, 'prov').toFixed(2)}% of average AUM (Q1 ${ann(q1, 'prov').toFixed(2)}%, our ${ann(est, 'prov').toFixed(2)}%), company basis 1.4%. Gross Stage 3 3.25% (Q1 3.29%), GNPA (RBI) 4.44%. Management sees no drought stress and expects H2 to be better than H1.`,
    `Net income +${r1(v(act.nii, q2fy26.nii))}% YoY but ${r1(Math.abs(v(act.nii, est.nii)))}% below our path; company NIM 7.9% (Q1 8.2%) as finance cost rose 8.1% QoQ and assignment gains fell. Opex +${r1(v(act.opex, q1.opex))}% QoQ on July salary revisions and staff moved onto the payroll. PBT ₹${n0(act.pbt)} cr (+40% YoY), ROE 19.4%.`,
    `What changed: we raise FY27-28E AUM growth to 24% / 22% (from 22% / 21%) and cut credit cost to 1.42% / 1.48%, and raise cost of funds 10 bp for FY27-28E after the repo hike (CFO: +10-20 bp for FY27). Book and target are little changed. The board approved an equity raise of up to ₹5,000 cr; it is not in our numbers.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis: Chola is still compounding at the top of the large-NBFC range (25% AUM growth) with credit costs falling, not rising. Vehicle finance (52% of AUM) grew 21% while its own credit cost and opex ratio improved, LAP held 24%, and the new businesses (SME, gold, consumer durables) are scaling fast. Stage 3 improved for the quarter and management saw nothing in the drought districts that other lenders flagged; its share in Vidarbha, Malwa and tractor finance is deliberately small.',
    'The offsets are funding and costs. Finance cost grew faster than the book and the company NIM fell 30 bp QoQ to 7.9% as assignment gains dropped; the CFO expects H2 cost of funds to be higher than H1 after the repo hike (about 25% of borrowings are repo-linked and another 25% market-linked). Opex rose 10% QoQ, mostly salary revisions and the transfer of outsourced staff, and stays at 3.0-3.1% of assets until the new branches mature (target ~2.8% in two to three years).',
    `Net, the upgrades and cuts cancel: PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E, ROE ~19-20%. The equity raise (up to ₹5,000 cr, ~4% of market value) would lift book per share by ~₹${Math.round((34474 + 5000) / (85.9 + 5000 / M.price.last) - 34474 / 85.9)} (from ~₹${Math.round(34474 / 85.9)}) if issued at today's price and lower ROE by ~1.5-2 pp in the first year; we wait for terms before modelling it. Our view of the franchise is unchanged; the stock is 1% below our 30-Sep price.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 19 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 19%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (bull 3.7x, bear 2.7x); the quarter does not change the evidence behind the multiple (ROE ~20% against a 13.4% cost of equity, growth inside the range the multiple was set on). Sep-28E book is ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 29-Oct-2026 close of ₹${n0(M.price.last)}; implied ~${r1(V.tp / pe.metric)}x Sep-28E EPS. The stock rose 5.2% on 28-Oct (₹1,469 to ₹1,545) and 3.8% on 29-Oct. The one post-results broker target we found (Prabhudas Lilladher, 29-Oct, BUY ₹2,000 on 3.8x FY28E adjusted book) is above ours.`,
    scen: [['Bear', SC.bear.tp, '2.7x: rate hikes and drought stress, AUM +20/18/16%, credit cost ~1.9-2.0%, IRDAI caps take most insurance commission'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '3.7x: AUM +26/24/22%, credit cost ~1.3%, fees hold; long-run ROE 21%']],
  },
  risks: [
    'Rates: further repo hikes reprice ~50% of borrowings within a year while vehicle loans are fixed-rate; NIM could fall further than the 10-20 bp we assume.',
    'Credit: drought in Maharashtra and Karnataka (~17% of the book) and fast growth in CSEL, gold and SME (higher-loss products) could reverse the H1 improvement.',
    'Equity raise: up to ₹5,000 cr, terms and timing open; dilutes EPS and ROE in the first year.',
    'Regulation: IRDAI\'s proposed cap on loan-linked insurance commission (consultation of 23-Sep-2026) would cut fee income.',
    'Upside: growth guidance raised in H2 (management hints Q3-Q4 are seasonally stronger), and the street values the stock at ~3.8-4x book.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and investor presentation, the earnings call held on 28-Oct-2026 (the transcript was filed on 4-Nov-2026 and is quoted for the call held on 28-Oct), a broker note of 29-Oct-2026 and the 29-Oct-2026 closing price (Screener.in daily series). Note: the Key financials table is the engine\'s generic layout (its \'EBITDA\' is an engine proxy, not a lender metric) and divides PAT by the 30-Sep share count (85.24 cr); our EPS on 85.75 cr shares after the CCD conversion is ₹80.7 / 93.9 / 115.3 (Change in Estimates). Its FY26 one-off footnote comes from the engine\'s generic adjustment; our FY26 base is reported PAT of ₹5,233 cr.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${act.nii}; prov ${Math.round(est.prov)} vs ${act.prov}; opex ${Math.round(est.opex)} vs ${act.opex}; int ${Math.round(est.int)} vs ${act.int}; AUM ${Math.round(est.aum)}`);
