// Shriram Finance Q2FY27 results update (dated 26-Oct-2026: board meeting 23-Oct-2026 11:00-14:30 IST, results
// filed during market hours and earnings call the same evening; Monday 26-Oct-2026 is the next trading day).
// Writes data/raw/SHRIRAMFIN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SHRIRAMFIN.json; the old (initiation) figures from the frozen initiation model
// public/frozen/SHRIRAMFIN.json and history.json events[0].
// Usage: node src/model.js SHRIRAMFIN && node tools/authoring/SHRIRAMFIN.update-Q2FY27.js && node src/model.js SHRIRAMFIN
// Do NOT run tools/authoring/SHRIRAMFIN.js after this: it has no as-of guard and would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'SHRIRAMFIN';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  res: { t: 'Shriram Finance outcome of board meeting, unaudited results, press release and investor update Q2 & H1 FY27, 23-Oct-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=64d3651a-94ab-459f-b4b0-3f610a6221a4.pdf' },
  call: { t: 'Shriram Finance Q2FY27 earnings call, 23-Oct-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=67fe5457-89b0-4317-a59c-1795b3b42528.pdf' },
  q1: { t: 'Shriram Finance Q1FY27 results and investor update, 24-Jul-2026 (previous-quarter figures)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8399c033-5da7-42c7-a882-85d4c4a60a00.pdf' },
  news: { t: 'Sahi news, "Shriram Finance Q2 PAT rises 60% YoY to ₹3,680 crore; cuts FY27 AUM guidance" (23-Oct-2026)', url: 'https://www.sahi.com/news/shriram-finance-q2-pat-rises-60-yoy-to-3-680-crore-cuts-fy27-aum-guidance' },
  fpj: { t: 'Free Press Journal, "Shriram Finance Q2 net profit rises 59 per cent to ₹3,684 crore" (23-Oct-2026)', url: 'https://www.freepressjournal.in/business/shriram-finance-q2-net-profit-rises-59-per-cent-to-3684-crore-board-approves-650-interim-dividend' },
  brk: { t: 'Broker notes of 24-Oct-2026 as listed by Trendlyne: Motilal Oswal (Buy, ₹1,155), ICICI Securities (Buy, ₹1,225)', url: 'https://trendlyne.com/research-reports/stock/1288/SHRIRAMFIN/shriram-finance-ltd' },
  scr: { t: 'Screener.in (consolidated quarterly results; daily closing price)', url: 'https://www.screener.in/company/SHRIRAMFIN/consolidated/' },
};

// Quarterly P&L on the engine's basis (standalone statement lines, ₹ cr; subsidiaries are immaterial: consolidated
// PAT ₹3,684 cr vs standalone ₹3,677 cr). Fee = dividend + fees + fair-value gains + other operating income;
// opex = fee & commission expense + staff + depreciation + other expenses. PAT/EPS are consolidated (Screener).
const q1 = { aum: 313798, ii: 12909.97, fee: 483.71, int: 5204.28, opex: 118.07 + 1142.26 + 182.74 + 679.39, prov: 1463.26, oi: 18.43, pbt: 4622.11, pat: 3453, eps: 14.67, gs3: 4.64, ns3: 2.33, gs2: 6.96, nimCo: 9.04, cti: 25.48 };
const q2fy26 = { aum: 281309, ii: 11550.56, fee: 357.23, int: 5524.79, opex: 166.88 + 943.93 + 174.44 + 663.34, prov: 1333.33, oi: 8.94, pbt: 3110.02, pat: 2314, eps: 12.30, gs3: 4.57, ns3: 2.49, gs2: 6.92, nimCo: 8.19, cti: 27.76 };
const act = { aum: 329022, ii: 13379.57, fee: 409.85, int: 4964.82, opex: 90.99 + 1083.89 + 179.86 + 670.03, prov: 1877.40, oi: 9.49, pbt: 4931.92, pat: 3684, eps: 15.66, gs3: 4.65, ns3: 2.31, gs2: 7.04, nimCo: 9.52, cti: 22.52 };
q1.avg = (302274 + q1.aum) / 2; q2fy26.avg = (272249 + q2fy26.aum) / 2; act.avg = (q1.aum + act.aum) / 2; // Q1FY26 AUM ₹2,72,249 cr (research/company.json, Q1FY26 investor update)
for (const o of [q1, q2fy26, act]) { o.nii = o.ii - o.int; o.nti = o.nii + o.fee; o.ppop = o.nti - o.opex; }

// GAM's implied Q2 estimate (initiation, frozen model): AUM compounds evenly from the Q1 actual to the FY27E
// ₹3,53,661 cr. Each P&L line = (FY27E total − Q1 actual) spread over Q2-Q4 in proportion to average AUM.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: aumQ[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.fee = (F0.feeIncome[0] - q1.fee) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - (q1.opex)) * share; est.prov = (F0.provisions[0] - q1.prov) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.nii = est.ii - est.int; est.nti = est.nii + est.fee; est.ppop = est.nti - est.opex; est.pbt = est.ppop - est.prov + est.oi;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. AUM, annualised (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: ann(q2fy26, 'nii'), q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Fee & other operating income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Impairment (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, consolidated (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross Stage 3 (%)', a: act.gs3, e: null, c: null, y: q2fy26.gs3, q: q1.gs3, f: 'n2', bp: true },
    { k: 'Net Stage 3 (%)', a: act.ns3, e: null, c: null, y: q2fy26.ns3, q: q1.ns3, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+17%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, ${r1(F0.sharesOut[0])} cr shares. Lines are standalone (engine basis: fee income includes fair-value gains; opex includes fee and commission expense and depreciation), PAT and EPS consolidated. NII / avg. AUM and credit cost are GAM's calculations (company NIM 9.52%, credit cost 2.03% of total assets). Higher is worse for finance cost, opex, impairment, credit cost and Stage 3: read their tags inversely. No consensus poll was found.`,
  src: [SRC.res, SRC.q1, SRC.scr],
};

// AUM by product (₹ cr): Q1FY27, Q2FY27, Q2FY26. The page labels the two tables "Industry vertical" and "Geography"
// and the columns "QoQ CC" / "YoY CC": here they are vehicle and non-vehicle AUM growth, QoQ and YoY in %.
const veh = [['Commercial vehicles', 147034, 153030, 128140], ['Passenger vehicles', 68650, 71542, 59551], ['Construction equipment', 12373, 11930, 15367], ['Farm equipment', 7031, 6966, 6182], ['Two-wheelers', 17814, 17981, 15551]];
const non = [['MSME', 41962, 46184, 40635], ['Gold loans', 7514, 8974, 5336], ['Personal loans', 11421, 12415, 10548], ['Total AUM', q1.aum, act.aum, q2fy26.aum]];
const gr = ([k, a, b, c]) => [`${k} (₹${n0(b)} cr)`, r1((b / a - 1) * 100), r1((b / c - 1) * 100)];
const ops = {
  verticals: veh.map(gr),
  geos: non.map(gr),
  kpis: [
    ['Disbursements (₹ cr)', '54,079', '—', '+25.7% YoY (Q2FY26 ₹43,019 cr); MSME ~₹10,000 cr, gold ₹5,443 cr (Q1 ₹5,153 cr)'],
    ['NIM, company (%)', '9.52', '9.04', 'Q2FY26 8.19%; MUFG equity; guide ~9% medium term, ~8.5% long term'],
    ['Cost of liabilities (%)', '8.41', '8.56', 'Incremental 7.3% (Q1 7.7%); may rise to ~8.35% after the repo hike'],
    ['Credit cost, % total assets (ann.)', '2.03', '1.66', '2.3% of loans; guide 2% long run, +30-40 bp for Q2-Q3'],
    ['Gross Stage 2 (%)', '7.04', '6.96', 'Q2FY26 6.92%; MSME, gold (EMI products) and drought districts'],
    ['Gross / net Stage 3 (%)', '4.65 / 2.31', '4.64 / 2.33', 'PCR 51.5% (Q1 51.0%); slippages up ~50% YoY (call)'],
    ['Cost-to-income (%)', '22.5', '25.5', 'Q1 had annual bonuses; long-run guide ~25%'],
    ['ROA / ROE, annualised (%)', '3.95 / 13.2', '3.93 / 12.8', 'ROE on closing net worth; Q2FY26 2.89 / 15.1'],
    ['CRAR / leverage', '33.2% / 2.16x', '34.2% / 2.14x', 'Mar-26: 20.4% / 3.82x; surplus liquidity now ~3 months of liabilities'],
    ['Book value per share (₹)', '472.6', '461.8', '+47% YoY after the MUFG issue; interim dividend ₹6.50 (₹4.80 a year ago)'],
  ],
  src: [SRC.res, SRC.q1, SRC.call],
};

const quotes = [
  ['Umesh Revankar, Executive Vice Chairman', 'Growth, we have been cautious, even though our initial guidance was 18% growth. Looking at the impact of the war situation in West Asia and the weak monsoon ... We will be anywhere growing anywhere between these two 15% to 17%.', 'call'],
  ['Umesh Revankar, Executive Vice Chairman', 'On the loan book, it\'s 2.3% ... I think it will remain at this level for next one or two quarters. But our overall guidance we said that its 2%, but in select areas and select products, it can go up to 30 basis point more.', 'call'],
  ['Umesh Revankar, Executive Vice Chairman', 'The net interest margin is because of the capital infusion, there is a temporary increase in the NIM ... in the medium term, it should come to around 9, then maybe in the long term, it will come to around 8.5.', 'call'],
  ['Parag Sharma, MD & CEO', 'Incremental cost can slightly go up by from 8% to around 8.35% level. But still, that overall liabilities being at 8.4%, I don\'t expect the overall liability cost to go up for us for the entire liability book.', 'call'],
  ['Parag Sharma, MD & CEO', 'Liquidity-wise, we have brought down the liquidity, and it is now at our 3 months of future liability level. So, nothing of excess liquidity now.', 'call'],
  ['Umesh Revankar, Executive Vice Chairman', 'It is basically because we had introduced EMI and interest servicing gold loans ... people are habituated to servicing only bullet repayment.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Cost of funds (%)', F0.costOfFunds, F.costOfFunds],
    ['Opex (% avg. AUM)', F0.opexPct, F.opexPct],
    ['Credit cost (% avg. AUM)', F0.creditCost, F.creditCost],
    ['Fee income (% avg. AUM)', F0.feePct, F.feePct],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100);
const v = (a, e) => (a / e - 1) * 100;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Cheaper money pays for the monsoon: credit cost up, growth guide cut; the price fall moves us to HOLD',
  verdict: `Beat on profit, miss on credit: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(v(act.pat, est.pat))}) as funding cost and opex ran well below our path, but impairment was ${sp(v(act.prov, est.prov))} above it (2.3% of AUM) and FY27 growth guidance fell to 15-17%. EPS ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])} for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after an 8% two-day fall to ₹${n0(M.price.last)}, ${r1(upside)}% upside: HOLD (was SELL).`,
  takeaways: [
    `AUM ₹${n0(act.aum)} cr, +17.0% YoY and +4.9% QoQ, slightly ahead of our ~4.1% a quarter; disbursements +25.7% YoY to ₹54,079 cr. MSME (+10.1% QoQ) and gold (+19.4% QoQ, +68% YoY) led; vehicles grew 3.5-4.2% QoQ, construction equipment still shrank.`,
    `NII ₹${n0(act.nii)} cr (+${r1(v(act.nii, q2fy26.nii))}% YoY), ${r1(v(act.nii, est.nii))}% above our path: finance cost fell 4.6% QoQ as the cost of liabilities dropped 15 bp to 8.41% and the MUFG equity replaced debt. Company NIM 9.52% (Q1 9.04%). Opex fell QoQ (Q1 had bonuses): cost-to-income 22.5%.`,
    `Impairment ₹${n0(act.prov)} cr, +28% QoQ: ${ann(act, 'prov').toFixed(2)}% of average AUM (Q1 ${ann(q1, 'prov').toFixed(2)}%, our ${ann(est, 'prov').toFixed(2)}%). Slippages up ~50% YoY; Stage 2 7.04%, GS3 4.65% flat, with stress in MSME, gold (EMI/interest-servicing products) and drought-hit Maharashtra, Karnataka and Telangana. Management sees ~2.3% for one or two more quarters, 2% long run.`,
    `What changed: FY27 AUM growth guide cut to 15-17% (from ~18%) on the 87%-of-normal monsoon. We cut growth, raise FY27-28E credit cost to 2.2% / 2.05% and lower funding and opex: PAT is little changed, target ₹${n0(V.tp)}. The stock fell 4.0% on 23-Oct and 4.6% on 26-Oct to ₹${n0(M.price.last)}, 16% below our 30-Sep price, so the rule moves the rating to HOLD.`,
  ],
  results, ops, quotes,
  view: [
    'Our initiation call was that the MUFG equity flatters the earnings line more than the franchise, and that the monsoon was the swing factor for credit. Q2 confirmed both: most of the ₹1,822 cr rise in PBT came from cheaper liabilities (finance cost down 10% YoY on 17% AUM growth: ~₹1,500 cr less than if it had grown with the book), while impairment jumped 41% YoY, ahead of our ~2% path. The 2.3% credit cost is above every full year since the merger (FY24 2.22%, FY25 2.18%, FY26 1.89%) and management concedes it will stay there into Q3. The asset-backed book (vehicles 74% of AUM) and resale values limit the loss content, but MSME (28% unsecured) and the new gold EMI products are where Stage 2 is building.',
    'Funding is the offset. The cost of liabilities fell to 8.41% with incremental money at 7.3%; even after the 25 bp repo hike management expects the book cost to hold at ~8.4%. We cut FY27E cost of funds by 35 bp and FY28-29E by 10 bp and 5 bp, and lower opex by ~10 bp in FY27E (H1 2.63% of AUM). Excess liquidity is now used up, so from here growth needs new borrowing and NIM drifts toward the ~9% medium-term guide.',
    `Net, our PAT changes by ${sp((F.patAttrib[0] / F0.patAttrib[0] - 1) * 100)} / ${sp((F.patAttrib[1] / F0.patAttrib[1] - 1) * 100)} / ${sp((F.patAttrib[2] / F0.patAttrib[2] - 1) * 100)} for FY27-29E: lower growth (FY27E 16%, FY28E 17%) and higher credit cost are offset by funding and opex. ROE stays at ~14% in FY28-29E. Our view of the business is unchanged; the rating moves because the price fell 16% since initiation, not because the quarter was better than we feared.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 16 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 16%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 1.5x Sep-28E book (bull 2.0x, bear 1.2x); the quarter does not change the evidence behind the multiple (ROE ~14% against a 13.4% cost of equity). Sep-28E book is barely changed (₹${r1(pb.metric)}, was ₹${r1(M0.forecast.dcf.blend.methods.find(m => m.key === 'pb').metric)}) because PAT is. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 26-Oct-2026 close of ₹${n0(M.price.last)}; implied ~${r1(V.tp / pe.metric)}x Sep-28E EPS. Post-results broker targets on file (24-Oct) are ₹1,155-1,225, both Buy on ~2x book: our target is below all of them.`,
    scen: [['Bear', SC.bear.tp, '1.2x: weak rural cycle runs into FY28 (AUM +11-13%), credit cost ~2.6-2.8%, funding +30 bp'], ['Base', V.tp, '1.5x Sep-28E book'], ['Bull', SC.bull.tp, '2.0x: AUM +18-20%, credit cost back to ~1.8%, long-run ROE 18%']],
  },
  risks: [
    'Upside: a quick rural recovery (rabi sowing, festive demand) that brings credit cost back to ~2% by Q4 and growth to 18%; the street values the stock at ~2x book.',
    'Credit: Stage 2 rising in MSME (28% unsecured), gold EMI products and drought-hit states; credit cost above 2.3% for longer.',
    'Rates: RBI has moved to calibrated tightening; NBFC lending is fixed-rate, so faster funding repricing compresses NIM.',
    'Growth: guidance already cut to 15-17%; new-vehicle mix (200-400 bp lower yield) dilutes margins.',
    'Governance: questions on alleged unauthorised loan accounts in Kerala were taken offline on the call.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results, press release, investor update and earnings call (23-Oct-2026; the transcript was filed on 27-Oct-2026 and is quoted for the call held on 23-Oct), results-day news, broker targets of 24-Oct-2026 and the 26-Oct-2026 closing price (Screener.in daily series). Note: the Key financials table divides FY27-29E PAT by the pre-MUFG share count (188 cr); our EPS on 235 cr shares is ₹62.8 / 73.0 / 83.0 (Change in Estimates), i.e. 13.1x / 11.3x / 9.9x at ₹825.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${Math.round(act.nii)}; prov ${Math.round(est.prov)} vs ${Math.round(act.prov)}; AUM ${Math.round(est.aum)}`);
