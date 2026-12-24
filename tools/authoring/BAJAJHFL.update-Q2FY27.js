// Bajaj Housing Finance Q2FY27 results update, dated 19-Oct-2026. Results and presentation filed Friday 16-Oct-2026
// (16:09 IST, after market); earnings call 16-Oct-2026 17:30 IST. 19-Oct (Monday) is the next trading day.
// Writes data/raw/BAJAJHFL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/BAJAJHFL.json; the old (initiation) figures from the frozen initiation model
// public/frozen/BAJAJHFL.json and history.json events[0]. The 19-Oct close (₹82.71, Screener daily series) is added
// to the weekly price series by tools/authoring/BAJAJHFL.patch.js.
// Usage: node src/model.js BAJAJHFL && node tools/authoring/BAJAJHFL.update-Q2FY27.js && node src/model.js BAJAJHFL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'BAJAJHFL';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  ppt: { t: 'Bajaj Housing Finance Q2FY27 investor presentation, 16-Oct-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ea9700fb-928e-40bf-8486-5c88386f56ae.pdf' },
  call: { t: 'Bajaj Housing Finance Q2FY27 earnings call, 16-Oct-2026 17:30 IST (audio on the company website the same day; transcript filed later)', url: 'https://www.bajajhousingfinance.in/investor-presentation' },
  news: { t: 'Free Press Journal, "Bajaj Housing Finance Q2 FY27 Results: Net Profit Rises 18% To ₹757 Crore; Revenue Jumps 18%" (16-Oct-2026)', url: 'https://www.freepressjournal.in/business/bajaj-housing-finance-q2-fy27-results-net-profit-rises-18-to-757-crore-revenue-jumps-18' },
  scr: { t: 'Screener.in (quarterly results; daily share price, 19-Oct-2026 close ₹82.71)', url: 'https://www.screener.in/company/BAJAJHFL/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E ratios to average AUM (frozen model) applied to the quarter.
// AUM path: Q1 actual ₹1,49,624 cr compounding evenly to the initiation's FY27E ₹1,73,068 cr (+4.97% a quarter).
// Interest income, interest expense, fees, opex and provisions = FY27E ratio to average AUM ÷ 4 on Q2 average AUM;
// tax 23%; EPS on 833.2 cr shares.
const q1 = { aum: 149624, ii: 2856, fee: 207, ie: 1888, nii: 968, nti: 1175, opex: 230, ppop: 945, prov: 16, pbt: 929, pat: 715, eps: 0.86, gnpa: 0.29, nnpa: 0.12, avg: (140706 + 149624) / 2 };
const q2fy26 = { aum: 126749, ii: 2614, fee: 134, ie: 1658, nii: 956, nti: 1090, opex: 214, ppop: 876, prov: 43, pbt: 833, pat: 643, eps: 0.77, gnpa: 0.26, nnpa: 0.12, avg: (120420 + 126749) / 2 };
const act = { aum: 158205, ii: 3052, fee: 199, ie: 1997, nii: 1055, nti: 1254, opex: 239, ppop: 1015, prov: 35, pbt: 980, pat: 757, eps: 0.91, gnpa: 0.29, nnpa: 0.12 };
act.avg = (q1.aum + act.aum) / 2;
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const est = { aum: q1.aum * g };
est.avg = (q1.aum + est.aum) / 2;
const ratio = k => F0[k][0] / F0.avgAum[0] / 4;
est.ii = est.avg * ratio('interestIncome'); est.ie = est.avg * ratio('interest'); est.nii = est.ii - est.ie;
est.fee = est.avg * ratio('feeIncome'); est.nti = est.nii + est.fee;
est.opex = est.avg * ratio('opex'); est.ppop = est.nti - est.opex; est.prov = est.avg * ratio('provisions');
est.pbt = est.ppop - est.prov; est.pat = est.pbt * (1 - 0.23); est.eps = est.pat / F0.sharesOut[0];
const nim = o => o.nii * 4 / o.avg * 100, ci = o => o.opex / o.nti * 100, cc = o => o.prov * 4 / o.avg * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. AUM, annualised (%)', a: nim(act), e: nim(est), c: null, y: nim(q2fy26), q: nim(q1), f: 'n2', bp: true },
    { k: 'Fees & other income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Net total income (₹ cr)', a: act.nti, e: est.nti, c: null, y: q2fy26.nti, q: q1.nti, f: 'n0' },
    { k: 'Opex / NTI (%)', a: ci(act), e: ci(est), c: null, y: ci(q2fy26), q: ci(q1), f: 'pct', bp: true },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Loan losses & provisions (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: cc(act), e: cc(est), c: null, y: cc(q2fy26), q: cc(q1), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, basic (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: q2fy26.gnpa, q: q1.gnpa, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: q2fy26.nnpa, q: q1.nnpa, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+23%), with FY27E interest income ${(F0.interestIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, interest expense ${(F0.interest[0] / F0.avgAum[0] * 100).toFixed(2)}%, fees ${(F0.feeIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, opex ${(F0.opex[0] / F0.avgAum[0] * 100).toFixed(2)}% and provisions ${(F0.provisions[0] / F0.avgAum[0] * 100).toFixed(2)}% of average AUM, tax 23%. Ratios on AUM (incl. ~12% assigned loans) are GAM's calculation; the company's NIM on loan assets was 3.7% and its credit cost 0.10% of average loan assets. Higher is worse for opex/NTI, provisions, credit cost and NPAs: read their beat/miss tags inversely. No pre-results consensus poll was found on file.`,
  src: [SRC.ppt, SRC.scr, SRC.news],
};

// AUM by product: balances from the presentation's mix (Sep-25 21.5/55.1/10.3/11.8/1.3%; Jun-26 23.1/54.1/10.3/11.4/1.1%;
// Sep-26 24.0/53.9/10.3/10.7/1.1% for LRD/HL/LAP/DF/others); YoY as stated by the company, QoQ from the mix (rounded).
const mix = { hl: [55.1, 54.1, 53.9], lap: [10.3, 10.3, 10.3], lrd: [21.5, 23.1, 24.0], df: [11.8, 11.4, 10.7] };
const tot = [q2fy26.aum, q1.aum, act.aum];
const qoq = k => r1((mix[k][2] * tot[2]) / (mix[k][1] * tot[1]) * 100 - 100);
const ops = {
  verticals: [
    ['Home loans (53.9% of AUM)', qoq('hl'), 22],
    ['Lease rental discounting (24.0%)', qoq('lrd'), 39],
    ['Loan against property (10.3%)', qoq('lap'), 26],
    ['Developer finance (10.7%)', qoq('df'), 13],
    ['Total AUM', r1((act.aum / q1.aum - 1) * 100), r1((act.aum / q2fy26.aum - 1) * 100)],
  ],
  geos: [
    ['Loan assets (on book)', r1((139862 / 131162 - 1) * 100), r1((139862 / 113059 - 1) * 100)],
    ['Disbursements', r1((19935 / 19509 - 1) * 100), r1((19935 / 15914 - 1) * 100)],
    ['Interest income', r1((act.ii / q1.ii - 1) * 100), r1((act.ii / q2fy26.ii - 1) * 100)],
    ['Net total income', r1((act.nti / q1.nti - 1) * 100), r1((act.nti / q2fy26.nti - 1) * 100)],
    ['PAT', r1((act.pat / q1.pat - 1) * 100), r1((act.pat / q2fy26.pat - 1) * 100)],
  ],
  kpis: [
    ['AUM added in the quarter (₹ cr)', '8,580', '8,918', 'Q2FY26 ₹6,329 cr; H1 ₹17,498 cr'],
    ['Disbursements (₹ cr)', '19,935', '19,509', '+25% YoY; Sambhav run-rate crossed ₹500 cr a month'],
    ['Portfolio yield / cost of funds (%)', '8.8 / 7.0', '8.9 / 7.2', 'COF −17 bp QoQ (swaps to floating, high-cost NCDs matured)'],
    ['Gross spread / NIM (%)', '1.8 / 3.7', '1.7 / 3.7', 'NIM −2 bp QoQ; FY27 guide ~25 bp compression, 17 bp done'],
    ['Opex / NTI (%)', '19.1', '19.6', 'Q2FY26 19.7%; H1 19.3% vs 20.4%'],
    ['Credit cost, % avg. loan assets (ann.)', '0.10', '0.05', 'H1 0.08%; Q2FY26 0.16%'],
    ['GNPA / NNPA (%)', '0.29 / 0.12', '0.29 / 0.12', 'Stage 2 0.31% (₹440 cr); Stage 3 PCR 59.8%'],
    ['ROA / ROE, annualised (%)', '2.2 / 12.7', '2.3 / 12.5', 'ROA guide 2.1-2.3%'],
    ['CRAR / Tier 1 (%)', '21.24 / 20.83', '21.59 / 21.17', 'Leverage 6.0x vs an internal 8x ceiling'],
    ['Borrowing mix: NCD / bank / CP / NHB (%)', '50.8 / 35.5 / 4.4 / 9.2', '46.5 / 38.3 / 5.3 / 9.8', 'Principal business criteria 60.49% (60% floor)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Atul Jain, Managing Director', 'We will not revise the guidance as of now because there is a bit of a moving piece. AUM growth is much faster than the guidance ... if the acquisition pricing doesn\'t move in line with the portfolio pricing, we can see again an elevated attrition pressure, which can result into again AUM growth moving down.', 'call'],
  ['Atul Jain, Managing Director', 'The flow-through of a repo hike to the cost of funds should be to the extent of close to 80%-82% of the hikes ... and the similar flow-through will happen in the portfolio ... So, there will not be any margin compression because of that. That margin compression can be only on the acquisition side.', 'call'],
  ['Atul Jain, Managing Director', 'There\'s a 10%-11% of the PBT which is generated from the cross-sell income ... I think 4%-5% of that can be offset by various methods ... Balance 6%-7% impact on the PBT is likely to be there, which will also have an impact on opex to NTI in the next year.', 'call'],
  ['Atul Jain, Managing Director', 'In terms of a margin, what we called out around 25 bps kind of a NIM compression, as of today, our calculation would be that we should be in that broadly the range.', 'call'],
  ['Atul Jain, Managing Director', 'We have said in the medium next year we will take it [Sambhav] to around 20% of the home loan mix. In a longer term ... 3 years, or 3.5 years, 4 years, we\'ll take it to 30% of our home loan mix.', 'call'],
  ['Atul Jain, Managing Director', '[Developer finance] It was much higher repayments during the quarter coupled with slower disbursements ... we want to grow this business to around 15% to 17% of the portfolio.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const bp = a => a.map(v => Math.round(v * 1000) / 10);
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
    // rates shown in basis points: the page prints drivers to one decimal
    ['Yield on avg. AUM (bp)', bp(F0.yieldOnAum), bp(F.yieldOnAum)],
    ['Cost of funds (bp)', bp(F0.costOfFunds), bp(F.costOfFunds)],
    ['NII / avg. AUM (bp)', bp(F0.nim), bp(F.nim)],
    ['Fees / avg. AUM (bp)', bp(F0.feePct), bp(F.feePct)],
    ['Credit cost, avg. AUM (bp)', bp(F0.creditCost), bp(F.creditCost)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100), chgPat = F.patAttrib.map((v, i) => (v / F0.patAttrib[i] - 1) * 100);
const vs = (act.pat / est.pat - 1) * 100;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-16', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Faster growth, cheaper funds, near-zero credit cost; a rate-hike cycle and insurance-fee rules cap the upside: HOLD',
  verdict: `Beat: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(vs)}), on a 17 bp fall in funding cost and provisions of ₹35 cr. We raise FY27E AUM growth to 24.5% and cut credit cost, but trim FY28-29E fees for the draft insurance-commission caps: PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${r1(M.price.last)}, ${sp(upside)} to target: HOLD.`,
  takeaways: [
    `AUM ₹${n0(act.aum)} cr, +24.8% YoY and +5.7% QoQ (₹8,580 cr added), ahead of our ~5.0% a quarter path. Home loans +22% (from 20% in Q1), LRD +39%, LAP +26%; developer finance only +13% and down QoQ on heavy project repayments. Disbursements ₹19,935 cr, +25%.`,
    `NII ₹${n0(act.nii)} cr (+10% YoY), ${sp((act.nii / est.nii - 1) * 100)} vs our path: cost of funds fell 17 bp to ~7.0% (swaps to floating, costly NCDs matured), more than the 10 bp drop in portfolio yield, so the spread widened 7 bp. Fees ₹199 cr fell short (assignment income keeps shrinking). Opex/NTI 19.1%.`,
    `Asset quality pristine: GNPA 0.29% and NNPA 0.12% flat QoQ, Stage 2 0.31%, credit cost 0.10% of loans (H1 0.08%, below the 10-15 bp guide). PAT ₹${n0(act.pat)} cr, +18% YoY; ROA 2.2%, ROE 12.7%.`,
    `What changed: the RBI raised the repo rate in early October. Management says ~80% of each hike flows to both funding cost and the floating book, so spread is protected; the risk is balance-transfer attrition if banks keep new-loan rates low, which is why the 21-23% growth guide was kept despite 25% in H1. A draft cap on insurance commissions could cut PBT 6-7% from FY28. The stock was ₹${r1(M.price.last)} on 19-Oct (₹83.36 on 16-Oct).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter was better than our path on every line but fees. Growth ran at 25% for a second quarter, funding costs fell faster than yields, and provisions stayed near zero. None of this changes the initiation\'s view of the franchise: a low-risk AAA mortgage book whose ROE (12-13%) is capped by prime home-loan pricing and leverage of 6x. ROE improved only 50 bp YoY to 12.7%, still well below a 12.5% cost of equity plus a growth premium.',
    'The rate cycle has turned. One repo hike is in; management walked through three (Oct, Dec, Feb) taking cost of funds to ~7.6% by March. Because ~88% of assets and liabilities are floating and matched, we add the October hike to both yield (+18 bp) and cost of funds (+20 bp) from Q3: NII on AUM is about unchanged. The real risk is volume: if banks do not pass hikes on to new borrowers, balance transfers out of BHFL rise, as in FY26 when they cut growth by 2-3 pp. We still raise FY27E AUM growth to 24.5% (was 23%) given the H1 run-rate, and leave FY28-29E at 21% / 20%.',
    `We cut FY27E credit cost to 0.08% of AUM (was 0.105%) and FY27E fees to 0.53% (was 0.55%), and take FY28-29E fees to 0.50% (was 0.54%): roughly a third of management's 6-7% PBT hit if the IRDAI draft on insurance commissions becomes final. Net, PAT changes ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} and EPS ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])} for FY27-29E. FY28E ROE is unchanged at ~12.9%. The quarter does not change the evidence behind the 2.1x P/B multiple.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 14 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 14%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 2.1x Sep-28E book (BHFL's 12-month median forward P/B of 2.5x × the housing-finance sector's 15% de-rating against its own medians at initiation). Book per share rises only ₹0.1 (FY28E ₹${r1(F.bvps[1])}): higher FY27E profit offsets lower FY28-29E fees. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${sp(upside)} against the 19-Oct-2026 close of ₹${r1(M.price.last)}: HOLD, close to the −5% SELL line. The cross-checks (justified P/B ₹${Math.round(jpb.value)}, residual income ₹${Math.round(ri.value)}) stay below the target: at a 13% ROE the stock earns little more than its cost of equity, so the premium rests on growth.`,
    scen: [['Bear', SC.bear.tp, '1.6x: banks hold prime rates, BT-out lifts (AUM +18/16/15%), yield −15 bp, credit cost +10 bp, long-run ROE 12%'], ['Base', V.tp, '2.1x Sep-28E book'], ['Bull', SC.bull.tp, '2.5x: AUM +26/23/22%, Sambhav 20%+ of home loans, credit cost 3 bp lower (~5-11 bp), long-run ROE 16%']],
  },
  risks: [
    'Rate hikes not passed on by banks to new home-loan pricing: balance-transfer attrition (prime home loans, LRD) could cut AUM growth by 2-3 pp, as in FY26 (management).',
    'IRDAI draft caps on insurance commissions: 6-7% of PBT at risk after offsets if final, with flat opex/NTI in FY28 (management); our base case takes about a third.',
    'Further NIM compression from lower acquisition yields (guide ~25 bp in FY27; 1-3 bp more if acquisition pricing lags).',
    'Developer finance and LRD concentration: commercial real estate stress would raise credit cost from near-zero levels.',
    'Float overhang: Bajaj Finance (86.7%) must sell down to 75% by Sep-2029; each sell-down has weighed on the stock.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 16-Oct-2026 results and investor presentation (filed 16:09 IST), the earnings call (16-Oct, 17:30 IST; audio posted the same day, transcript filed 24-Oct and used only for exact wording of what was said on the call), results-day news, and the 19-Oct closing price (Screener.in daily series). Broker notes dated after 19-Oct are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)}, AUM ${Math.round(est.aum)}`);
