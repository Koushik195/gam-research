// Dr Lal PathLabs Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results and call).
// Writes data/raw/LALPATHLAB/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/LALPATHLAB.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js LALPATHLAB && node tools/authoring/LALPATHLAB.update-Q2FY27.js && node src/model.js LALPATHLAB
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LALPATHLAB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LALPATHLAB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`LALPATHLAB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 5-Nov-2026). The call was held on 4-Nov-2026 (evening); the transcript was
// filed with the exchanges on 10-Nov-2026 and is cited for the words spoken on the call.
const SRC = {
  ppt: { t: 'Dr Lal PathLabs Q2 & H1 FY27 results presentation, filed with NSE/BSE 4-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/2ba56175-86cf-445c-a01f-723172550106.pdf' },
  call: { t: 'Dr Lal PathLabs Q2FY27 earnings call, 4-Nov-2026 (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/20dd7b84-d4a8-44a7-a839-b81ed6984be2.pdf' },
  news: { t: 'Kotak Neo, "Dr Lal PathLabs Q2 Results: Revenue Touches ₹874 Crore, Net Profit Rises 27.5%", results day', url: 'https://www.kotakneo.com/news/stocks/dr-lal-pathlabs-reports-q2-revenue-growth-of-19-percent-and-profit-growth-of-27-percent-with-dividend-declared' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (5-Nov-2026 close ₹1,966.80)', url: 'https://www.screener.in/company/LALPATHLAB/consolidated/' },
};

// GAM Q2 estimate = the path stated at initiation (assumptions _revenueWhy / _marginWhy, initiation model FY27E):
// FY27E revenue ₹3,193 cr less Q1 actual ₹798 cr leaves ₹2,395 cr for Q2-Q4, +14.4% on FY26's Q2-Q4 (₹2,094 cr),
// applied to Q2FY26 (₹731 cr); EBITDA margin = Q2FY26's 30.6% + 100 bp; other income, D&A and interest = the
// FY27E totals (₹120 / 146 / 25.1 cr) less Q1 actuals, spread evenly over Q2-Q4; tax + minorities 26.02%.
const g = (3193 - 798) / (731 + 660 + 703);
const est = { rev: 731 * g, m: 224 / 731 * 100 + 1.0 };
est.ebitda = est.rev * est.m / 100; est.oi = (120 - 32) / 3; est.dep = (146 - 44) / 3; est.int = (25.1 - 6) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - 0.2602); est.eps = est.pat / sh;
const act = { rev: 874, ebitda: 280, oi: 34, dep: 47, int: 7, pbt: 261, pat: 194, eps: 11.55, pts: 9.0, smp: 28.8, rpp: 976 };
const q1 = { rev: 798, ebitda: 248, oi: 32, dep: 44, int: 6, pbt: 229, pat: 170, eps: 10.11, pts: 8.2, smp: 25.9 };
const ly = { rev: 731, ebitda: 224, oi: 25, dep: 40, int: 5, pbt: 204, pat: 152, eps: 8.99, pts: 8.26, smp: 25.4, rpp: 889 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Patients (mn)', a: act.pts, e: ly.pts * 1.07, c: null, y: ly.pts, q: q1.pts, f: 'n1', note: 'GAM est. = FY27E patient growth of 7%' },
    { k: 'Revenue per patient (₹)', a: act.rpp, e: ly.rpp * 1.08, c: null, y: ly.rpp, q: null, f: 'n0', note: 'GAM est. = FY27E RPP growth of 8%' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.m, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'D&A (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue less Q1 actual gives +${r1((g - 1) * 100)}% YoY for Q2-Q4; EBITDA margin = Q2FY26 + 100 bp; other income, D&A and interest = FY27E less Q1, spread evenly; tax and minorities 26.0%. Figures on Screener's consolidated basis (EBITDA ₹280 cr = 32.0%; company 32.1%). No pre-results consensus poll was found. SN Genelab (70%) was acquired during the quarter and is in the reported figures for part of it; the company did not split it out.`,
  src: [SRC.ppt, SRC.scr, SRC.news],
};

// The page's two small tables are headed "Industry vertical" / "Geography" with QoQ / YoY columns (TCS template);
// Dr Lal reports one segment and no quarterly geography split, so they carry volume and H1 growth instead.
const ops = {
  verticals: [['Revenue', r1((874 / 798 - 1) * 100), 19.6], ['Patients', r1((9.0 / 8.2 - 1) * 100), 9.0], ['Samples', r1((28.8 / 25.9 - 1) * 100), 13.6], ['Revenue per patient', null, 9.7], ['EBITDA', r1((280 / 248 - 1) * 100), 25.1], ['PAT', r1((194 / 170 - 1) * 100), 27.5]],
  geos: [['H1FY27 revenue', null, 19.4], ['H1FY27 EBITDA', null, 26.7], ['H1FY27 PAT', null, 27.3], ['H1FY27 patients', null, 8.6], ['H1FY27 samples', null, 12.2]],
  kpis: [
    ['Patients (mn)', '9.0', '8.2', '+9.0% YoY: "highest quarterly growth in the last 5 years" (revenue); broad-based across regions'],
    ['Samples (mn)', '28.8', '25.9', '+13.6% YoY; 3.2 samples per patient'],
    ['Revenue per patient (₹)', '976', '~973', '+9.7% YoY; CGHS rate revision worth 2-3% of growth for "maybe another quarter"'],
    ['SwasthFit share of revenue (%)', '26', '~28', 'H1 27%, same as H1FY26'],
    ['EBITDA margin (%)', '32.1', '31.0', 'Company basis; H1 31.6%'],
    ['Net cash (₹ cr)', '1,746', '1,693', 'After paying for SN Genelab; Mar-26 ₹1,526 cr'],
    ['Net working capital (days)', '(16)', 'n.a.', 'DSO 17 days, inventory 32 days'],
    ['Labs added', '15-18 in FY27', '312 at Mar-26', '32 opened in FY25-26'],
    ['Interim dividend (₹/share)', '5', '5', 'Second interim for FY27'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Shankha Banerjee, CEO', 'Our revenue guidance, our first half numbers are going slightly ahead of plan. So, our revenue guidance for the year currently looks to be maybe high teens and our EBITDA guidance is similar. We should be slightly better than last year.', 'call'],
  ['Shankha Banerjee, CEO', 'The CGHS price increase ... is giving us an advantage between 2% to 3% in terms of the revenue growth. And that is going to be there for maybe another quarter.', 'call'],
  ['Shankha Banerjee, CEO', 'If you were to look at a longer-term thing, I think mid-teens organic is something that we feel will be sustainable in terms of revenue.', 'call'],
  ['Shankha Banerjee, CEO', 'It is actually giving us room to pull back some of the investments back into the business ... we may actually pull in or put more investment back into the business in the second half of the year.', 'call'],
  ['Ved Prakash Goel, Group CFO', 'Going forward, I think gross margin, you should not see that trajectory of the past continuing as it is, because there are inflationary costs ... because of this dollar moving up, geopolitical situation.', 'call'],
  ['Shankha Banerjee, CEO', 'A price increase window has definitely opened up. But the exact timing of when we will do will be determined by the 2 factors I was mentioning [costs and the market price table].', 'call'],
  ['Anshul Agrawal (Emkay) / Shankha Banerjee, CEO', 'Suburban is back to double-digit growth. So it has turned the corner.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Patient growth (%)', [7, 7, 6.5], A.revenueBuild.patientGrowth],
    ['Revenue per patient growth (%)', [8, 6, 5.5], A.revenueBuild.rppGrowth],
    ['D&A (₹ cr)', [146, 160, 174], F.dep.map(Math.round)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'LALPATHLAB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A second 19% quarter and guidance lifted to "high teens"; H2 reinvestment and higher D&A cap the upgrade. HOLD',
  verdict: `A clear beat on revenue and margin. We raise FY27E EPS by ${ch(0)}% and FY28-29E by ~1%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: HOLD maintained, close to the BUY line.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+19.6% YoY, +9.5% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path: patients +9.0% (we had 7%), revenue per patient ₹976 (+9.7%), of which the CGHS rate revision is 2-3 points. Suburban is "back to double-digit growth" and growth was broad-based across regions.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 32.1% (+140 bp YoY) vs our 31.6%: operating leverage on volume more than offset the step-up in network costs (other expenses ₹164 cr). PAT ₹${n0(act.pat)} cr (+27.5%) beat our ₹${n0(est.pat)} cr by ${r1((act.pat / est.pat - 1) * 100)}%, less than the EBITDA beat because D&A was ₹${n0(act.dep)} cr against our ₹${n0(est.dep)} cr.`,
    'Management now expects FY27 revenue growth in the "high teens" (was "more towards mid-teens"), with margin "slightly better" than FY26 as it pulls investment forward into H2; the CFO flags gross-margin pressure from the dollar and PF/gratuity costs. No price increase is planned "right away".',
    `What changed: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}% and margin +${Math.round((F.ebitda[0] / F.sales[0] - old.ebitda[0] / old.sales[0]) * 1e4)} bp; a higher D&A rate takes back part of it. The 45.5x Sep-28E P/E is unchanged; the stock's fall on 5-Nov (−3.1% after +5.4% on results day) leaves it ${Math.round(up)}% below our target.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation thesis that Dr Lal is compounding volume, not just price: patient growth of 9.0% is the best in 17-18 quarters and the second quarter above 8%, from labs and collection centres opened in FY25-26 (32 labs) and a recovering Suburban. Revenue per patient (+9.7%) still carries 2-3 points of CGHS rate benefit that ends after Q3, so Q4 growth should step down to the low-to-mid teens.',
    `We now model FY27E revenue of ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth ? F.salesGrowth[0] : 17.4)}%): Q3 +17% and Q4 +14%, inside management's "high teens". FY28-29E growth rates are unchanged at 13.4% / 12.4% (patients +7% / 6.5%, RPP +6% / 5.5%), in line with the "mid-teens organic" management calls sustainable once the CGHS base effect is out; a price increase, which management says is now possible but not imminent, is upside.`,
    `Margins: H1 was 31.6%; management talks of a full year "slightly better" than FY26 (28.3% before the labour-code charge), which would imply a sharp H2 drop. We assume H2 at 28.0% (+110 bp YoY, the reinvestment absorbing part of the leverage), giving FY27E 29.8% (was 29.3%), and lift FY28-29E by 20 bp. D&A has run ahead of our engine path (H1 ₹91 cr), so we raise the depreciation rate; net, FY28E EPS rises only ${ch(1)}%. SN Genelab (about 2% of revenue, ₹15 cr FY26 EBITDA) stays outside our base, as at initiation: roughly EPS-neutral after its cost and lost treasury income.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (45.5x Sep-28E EPS: Dr Lal's median one-year-forward P/E since Apr-2021, adjusted for where diagnostics peers trade against their own history). Five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 5-Nov-2026 close of ₹${n0(M.price.last)}: HOLD. The DCF (₹${n0(dcf.value)}) still says the price assumes growth well beyond our 15-year path; a move into BUY needs either a lower price (below ~₹1,930) or evidence that FY28 growth holds in the high teens.`,
    scen: [['Bear', SC.bear.tp, '39x: CGHS benefit fades, price competition returns, new labs and radiology dilute margin'], ['Base', V.tp, '45.5x Sep-28E'], ['Bull', SC.bull.tp, '56.5x: 8%+ patient growth holds, a price increase sticks, margin kept above 30%']],
  },
  risks: [
    'Growth normalises faster than we assume once the CGHS base effect ends in Q4FY27.',
    'Margin: H2 reinvestment (labs, radiology, international, Sovaaka) runs larger or longer; imported reagents with a weaker rupee; PF/gratuity and minimum-wage costs.',
    'Competition from aggregators, hospital labs and regional chains (Metropolis expanding in North India tier-3 towns).',
    'Capital allocation: the ₹1,746 cr cash pile is earmarked for "decent-sized" M&A, including abroad; an expensive deal could dilute returns (SN Genelab: ₹168 cr for 70%, ~16x FY26 EBITDA).',
    'Regulation: government price caps or CGHS rate changes.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and presentation (filed during market hours), the 4-Nov-2026 earnings call (transcript filed later, on 10-Nov-2026), results-day news, and the 5-Nov closing price (Screener.in daily series). Broker notes published after the results are not used; no pre-results consensus poll was found. The two operating tables on page 2 carry YoY/QoQ growth (the template labels them constant-currency vertical/geography).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LALPATHLAB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
