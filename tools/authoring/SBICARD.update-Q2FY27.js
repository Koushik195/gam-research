// SBI Cards and Payment Services Q2FY27 results update (dated 26-Oct-2026: board meeting and results on Friday 23-Oct-2026,
// filed 14:21 IST during market hours, earnings call 16:00 IST the same day; Monday 26-Oct-2026 is the next trading day).
// Writes data/raw/SBICARD/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/SBICARD.json; the old (initiation) figures from the frozen initiation model public/frozen/SBICARD.json
// and history.json. Usage: node src/model.js SBICARD && node tools/authoring/SBICARD.update-Q2FY27.js && node src/model.js SBICARD
// Do NOT run tools/authoring/SBICARD.js after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'SBICARD';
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
  ppt: { t: 'SBI Card Q2FY27 investor presentation, 23-Oct-2026 (BSE filing, 14:50 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=bf0e39cd-ae2c-48df-a902-0247281fcbe9.pdf' },
  call: { t: 'SBI Card Q2FY27 earnings call, 23-Oct-2026 16:00 IST (transcript filed with BSE/NSE on 29-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=79876e3f-0bb5-4b88-8e2e-74fc06c9b377.pdf' },
  q1: { t: 'SBI Card Q1FY27 investor presentation, 24-Jul-2026 (previous-quarter figures)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c6212f90-f927-4153-a0a3-5d5d299f50c1.pdf' },
  street: { t: 'Post-results broker targets: Motilal Oswal Neutral ₹625 (24-Oct-2026), UBS Neutral ₹635 (24-Oct-2026), Emkay Buy ₹750 (26-Oct-2026), as listed by Trendlyne and UBS', url: 'https://trendlyne.com/research-reports/stock/188792/SBICARD/sbi-cards-and-payment-services-ltd' },
  scr: { t: 'Screener.in (quarterly results; daily closing price)', url: 'https://www.screener.in/company/SBICARD/' },
};

// Quarterly P&L on the engine's basis (standalone; ₹ cr). Revenue = revenue from operations (interest + fees and other
// revenue); finance cost; opex = company 'operating cost' (fees & commission expense + employee + other + depreciation);
// impairment = gross credit cost (write-offs + change in ECL); other income = mainly recoveries of written-off loans.
// PBT reconciles to the reported figure. AUM = gross credit-card receivables (the model's basis).
const q1 = { aum: 58269, rev: 5041, ii: 2421, int: 745, opex: 2620, prov: 948, oi: 165, pbt: 893, pat: 664, eps: 6.98 };
const q2fy26 = { aum: 59845, rev: 4961, ii: 2490, int: 760, opex: 2484, prov: 1293, oi: 176, pbt: 600, pat: 445, eps: 4.67 };
const act = { aum: 58376, rev: 5141, ii: 2511, int: 787, opex: 2649, prov: 819, oi: 161, pbt: 1046, pat: 778, eps: 8.17 };
q1.avg = (56926 + q1.aum) / 2; q2fy26.avg = (56607 + q2fy26.aum) / 2; act.avg = (q1.aum + act.aum) / 2; // Mar-26 ₹56,926 cr; Jun-25 ₹56,607 cr
for (const o of [q1, q2fy26, act]) { o.nii = o.ii - o.int; o.ppop = o.rev - o.int - o.opex + o.oi; }

// GAM's implied Q2 estimate (initiation, frozen model): receivables compound evenly from the Q1 actual to the FY27E
// ₹61,480 cr (+8%). Each P&L line = (FY27E total − Q1 actual) spread over Q2-Q4 in proportion to average receivables;
// other income a third. No festive seasonality is assumed (the initiation gave none by quarter).
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: aumQ[0], avg: avgQ[0] };
est.rev = (F0.sales[0] - q1.rev) * share; est.ii = (F0.interestIncome[0] - q1.ii) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.nii = est.ii - est.int; est.ppop = est.rev - est.int - est.opex + est.oi; est.pbt = est.ppop - est.prov;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const v = (a, e) => (a / e - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Card receivables (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'Operating cost (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Earnings before credit cost (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Gross credit cost (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. receivables (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross NPA (%)', a: 1.90, e: null, c: null, y: 2.85, q: 2.04, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: receivables compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+8%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average receivables (Q2 share ${r1(share * 100)}%); other income a third; tax ${F0.taxRate[0]}%. Earnings before credit cost includes other income (recoveries), as the company reports it. Credit cost is GAM's calculation on average quarter-end receivables (company: 5.6%, Q1 6.5%). Higher is worse for finance cost, operating cost, credit cost and GNPA: read their tags inversely. No pre-results consensus poll was found.`,
  src: [SRC.ppt, SRC.q1, SRC.scr],
};

// The page labels the two tables "Industry vertical" and "Geography" with columns "QoQ CC" / "YoY CC": here they are
// business volumes and P&L lines, growth QoQ and YoY in % (not constant currency).
const vol = [['New accounts (lakh)', 10.23, 11.06, 9.36], ['Cards in force (cr)', 2.26, 2.32, 2.15], ['Card receivables (₹ cr)', 58269, 58376, 59845], ['Total spends (₹ cr)', 118475, 110689, 107063], ['Retail spends (₹ cr)', 94033, 95299, 89611], ['Corporate spends (₹ cr)', 24442, 15390, 17452]];
const pl = [['Interest income', q1.ii, act.ii, q2fy26.ii], ['Fees and other revenue', q1.rev - q1.ii, act.rev - act.ii, q2fy26.rev - q2fy26.ii], ['Finance cost', q1.int, act.int, q2fy26.int], ['Operating cost', q1.opex, act.opex, q2fy26.opex], ['Gross credit cost', q1.prov, act.prov, q2fy26.prov], ['PAT', q1.pat, act.pat, q2fy26.pat]];
const fmt = x => (x < 100 ? String(x) : n0(x));
const gr = ([k, a, b, c]) => [`${k}: ${fmt(b)}`, r1((b / a - 1) * 100), r1((b / c - 1) * 100)];
const ops = {
  verticals: vol.map(gr),
  geos: pl.map(gr),
  kpis: [
    ['Portfolio yield, company (%)', '16.1', '16.0', 'Q2FY26 16.4%; EMI rate hikes started'],
    ['Cost of funds, company / daily avg. (%)', '6.6 / 6.8', '6.5 / 6.6', 'Daily weighted average +18 bp QoQ after the repo hike'],
    ['NIM, company (%)', '10.8', '10.8', 'Q2FY26 11.2%; guided "range bound"'],
    ['Cost to income (%)', '58.7', '58.7', 'Guidance 57-59% for FY27; Q3 higher (festive)'],
    ['Gross credit cost, company (%)', '5.6', '6.5', 'H1 6.05%; FY27 guided ~6%; incl. ₹30 cr overlay addition'],
    ['GNPA / NNPA (%)', '1.90 / 0.77', '2.04 / 0.83', 'Lowest since COVID; Stage 3 PCR 59.8%'],
    ['Receivables mix: transactor / revolver / EMI (%)', '45 / 22 / 33', '45 / 22 / 33', 'Interest-earning share stable at 55%'],
    ['Management overlay (₹ cr)', '100', '70', 'West Asia conflict, energy prices, rates'],
    ['ROA / ROE (%)', '4.4 / 18.4', '3.9 / 16.5', 'Q2FY26 2.6 / 12.1'],
    ['CAR / Tier 1 (%)', '26.5 / 21.2', '25.6 / 20.3', 'Borrowings ₹47,850 cr; net worth ₹17,172 cr'],
  ],
  src: [SRC.ppt, SRC.q1, SRC.call],
};

const quotes = [
  ['Salila Pande, MD & CEO', 'With disciplined customer acquisition, prudent portfolio management, we expect gross credit costs to stay around 6% for the current financial year, subject to any adverse impact of the ongoing geopolitical crisis on asset quality.', 'call'],
  ['Salila Pande, MD & CEO', 'We are comfortable between 5.5% to 6%, and we don\'t expect the credit costs to moderate much beyond that.', 'call'],
  ['Salila Pande, MD & CEO', 'The guidance we had given was that in the second half, the receivables will grow.', 'call'],
  ['Salila Pande, MD & CEO', 'There\'s definitely very high expectation of another at least around 50 basis point increase going forward ... we will work on keeping the NIM stable.', 'call'],
  ['Salila Pande, MD & CEO', 'Q3, definitely, as you are also aware, opex does increase because most of the spends will happen. But we will adhere to the guidance that we have given that cost to income will be in the range of 57% to 59%.', 'call'],
  ['Girish Budhiraja, management (call)', 'Interchange is going to grow along with the spend ... On the instance base fees, last time we said that it should grow in line with our cards growth.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Card receivables (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', old: F0.sales, neu: F.sales, f: 'n0' },
    { k: 'Earnings before credit cost (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4: the page's EPS sidebar reads rows[4]
    { k: 'Gross credit cost (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // Rate drivers in bp so the page's one-decimal format shows the changes.
  drivers: [
    ['Receivables growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on receivables (bp)', F0.yieldOnAum.map(x => x * 100), F.yieldOnAum.map(x => x * 100)],
    ['Cost of funds (bp)', F0.costOfFunds.map(x => x * 100), F.costOfFunds.map(x => x * 100)],
    ['Fees (bp of avg. receivables)', F0.feePct.map(x => x * 100), F.feePct.map(x => x * 100)],
    ['Opex (bp of avg. receivables)', F0.opexPct.map(x => x * 100), F.opexPct.map(x => x * 100)],
    ['Credit cost (bp of avg. receivables)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pe = mth('pe'), pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri');
const pe0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.patAttrib.map((x, i) => (x / F0.patAttrib[i] - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Credit cost beat drives a 75% profit jump; growth still missing. Target ₹${n0(V.tp)}, BUY retained`,
  verdict: `Beat on profit, miss on growth: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (+${r1(v(act.pat, est.pat))}%) on a 5.6% credit cost, but receivables were flat QoQ. We cut credit cost and growth and raise funding cost: PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `PAT ₹${n0(act.pat)} cr, +75% YoY and +17% QoQ; ROE 18.4%, ROA 4.4%. Gross credit cost ₹${n0(act.prov)} cr fell 14% QoQ to 5.6% (company basis; Q1 6.5%, Q2FY26 9.0%) even after a ₹30 cr addition to the management overlay (now ₹100 cr). GNPA 1.90%, NNPA 0.77%, the lowest since COVID.`,
    `Growth is the miss: receivables ₹${n0(act.aum)} cr, flat QoQ and (2.5%) YoY, against our path of +${r1((g - 1) * 100)}% a quarter. Retail spends +6% YoY to a record ₹95,299 cr (festive season moved into October), corporate spends (37%) QoQ; new accounts 11.06 lakh (+18% YoY), cards in force 2.32 cr (+8%).`,
    `Margins held: yield 16.1% (+16 bp QoQ), NIM 10.8% flat, but the daily cost of funds rose 18 bp to 6.8% and management expects at least ~50 bp more in policy rates. Cost to income 58.7%; FY27 guidance is now 57-59% (was 56-58%).`,
    `What changed: credit cost guidance (~6% for FY27, 5.5-6% "comfortable") is below our 6.6%; we cut FY27-29E credit cost to 6.0% / 6.1% / 6.3%, receivables growth to 6% / 11% / 13% (from 8% / 12% / 13%), and raise cost of funds 20-40 bp. FY27E PAT rises 5%; FY28-29E are little changed. 21x Sep-28E P/E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms half of our initiation thesis. Asset quality has turned decisively: gross credit cost has fallen for five quarters, from 9.5% in Q1FY26 to 5.6%, GNPA is down to 1.90% and management now guides ~6% for FY27 with "not much of a scope to reduce it further". That is the earnings recovery we modelled, arriving faster: H1 PAT is ₹1,442 cr, 51% of our original FY27E, with Q3-Q4 usually carrying higher festive credit cost and opex.',
    'The other half, growth, has not come. Receivables have been flat for a year (₹59,845 cr in Sep-25, ₹58,376 cr now), corporate spends are volatile and retail spend growth (6% YoY) is far below the 14% our fee build assumed, though Q2 lost the festive start to October this year. Management repeats that receivables grow from Q3 but declines to give a number ("45% of the portfolio is transactor"). We now assume +3.4% in H2 (6% for FY27E) and 11% in FY28E; the 1.1 million new accounts a quarter and rising EMI share support growth from here.',
    `Funding is the new headwind. The repo hike and a 50-55 bp rise in T-bills lift the cost of funds; management will offset part through EMI repricing and mix (yield already +16 bp QoQ). We raise cost of funds by 20 / 40 / 30 bp and yield by 20 / 20 / 0 bp. Net, lower credit cost outweighs slower growth and dearer funding in FY27E (PAT ${sp(chgPat[0])}); FY28-29E PAT moves ${sp(chgPat[1])} / ${sp(chgPat[2])}, and FY27-29E ROE is ~17%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['P/B (cross-check)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 17 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 17%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: ${pe.mult}x Sep-28E EPS (bull 24x, bear 16x), derived at initiation from SBI Card's own forward P/E on normalised credit cost and the lender sector's de-rating. The quarter moves the earnings, not the evidence behind the multiple: ROE ~17% is what we assumed, and lower credit cost was already in the normalisation. Sep-28E EPS is ₹${r1(pe.metric)} (was ₹${r1(pe0.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 26-Oct-2026 close of ₹${n0(M.price.last)}. The stock fell 3.7% on results day (₹566.30 to ₹545.55) and 1.3% on 26-Oct, as the street focused on flat receivables. Our target is above every post-results broker target we found (Motilal Oswal ₹625, UBS ₹635, Emkay ₹750): the street applies 18-22x to lower FY28E EPS or worries more about growth; the cross-checks (justified P/B ₹${n0(jpb.value)}, residual income ₹${n0(ri.value)}) sit well below the P/E value.`,
    scen: [['Bear', SC.bear.tp, '16x: receivables +2/7/9%, credit cost back to ~7.0-7.3%, funding +30 bp more; long-run ROE 14%'], ['Base', V.tp, `${pe.mult}x Sep-28E EPS`], ['Bull', SC.bull.tp, '24x: receivables +9/14/16% on festive and EMI demand, credit cost ~5.5-5.8%; long-run ROE 19%']],
  },
  risks: [
    'Growth: receivables have been flat for a year; if the H2 pick-up does not come, FY27E growth would be ~2-3% and FY28E EPS ~2% lower, and the case for a 21x multiple weakens.',
    'Rates: borrowings reprice with T-bills and repo; another 50 bp of hikes without EMI repricing would cut NIM by ~30-40 bp.',
    'Credit: the West Asia conflict, energy prices and inflation can hit household cash flows; credit cost has little room left to fall (management) and new vintages season from FY28.',
    'Regulation: fee caps, UPI-on-credit-card economics (thin interchange) and RBI rules on inactive cards (12-month closure).',
    'Valuation: our target is above every post-results broker target; the street\'s growth scepticism may keep the multiple near the 16x bear case.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results and investor presentation, the earnings call held on 23-Oct-2026 (the transcript was filed on 29-Oct-2026 and is quoted for the call held on 23-Oct), broker notes of 24-26 Oct 2026 as listed by Trendlyne/UBS, and the 26-Oct-2026 closing price (Screener.in daily series). Note: the Key financials table is the engine\'s generic layout; its \'EBITDA\' is an engine proxy, not a lender metric.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${act.nii}; prov ${Math.round(est.prov)} vs ${act.prov}; opex ${Math.round(est.opex)} vs ${act.opex}; int ${Math.round(est.int)} vs ${act.int}; rev ${Math.round(est.rev)} vs ${act.rev}; AUM ${Math.round(est.aum)}; PAT chg ${chgPat.map(r1)}`);
