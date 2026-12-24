// Abbott India Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 board meeting).
// Writes data/raw/ABBOTINDIA/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the
// model (new estimates, target, scenarios) are read from data/models/ABBOTINDIA.json; the old estimates are the
// initiation's, from history.json. Usage: node src/model.js ABBOTINDIA && node tools/authoring/ABBOTINDIA.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ABBOTINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABBOTINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`ABBOTINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 6-Nov-2026). Abbott India holds no earnings call and issues no results
// presentation with the quarter; later company material is not used.
// The results PDF on BSE is a scanned image; line items below are from Screener's quarterly table and results-day reports.
const SRC = {
  bse: { t: 'Abbott India, Unaudited Financial Results for the quarter and half year ended 30-Sep-2026 (BSE filing, board meeting 5-Nov-2026, 4:00-6:30 pm)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachLive/e334e776-71a5-4afd-adf3-ad10a11505cf.pdf' },
  iw: { t: 'Investywise, 5-Nov-2026 (total income, PBT, tax, PAT; H1 figures)', url: 'https://www.investywise.com/abbott-india-unaudited-financial-results-for-q2-fy27/' },
  cai: { t: 'CompoundingAI results analysis, 5-Nov-2026 (cost ratios)', url: 'https://compoundingai.in/market-news/abbotindia-q2-fy27-results-analysis' },
  abt: { t: 'Abbott Laboratories Q3 2026 results release, 21-Oct-2026 (SEC Form 8-K, exhibit 99.1)', url: 'https://www.sec.gov/Archives/edgar/data/0000001800/000162828026066601/abt-2026q3xexhibitx991.htm' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily price series (6-Nov-2026 close ₹26,345)', url: 'https://www.screener.in/company/ABBOTINDIA/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions _revenueWhy / _marginWhy): FY27E revenue ₹7,327 cr
// less Q1 (₹1,814 cr) spread over Q2-Q4 with FY26's seasonality (Q2 share 1,757 / 5,191 of Q2-Q4); EBITDA margin = the
// Q2-Q4 average implied by FY27E 28.5% after Q1 (₹2,088 cr less ₹522 cr over ₹5,513 cr = 28.4%); other income, finance
// cost and depreciation = (FY27E - Q1) / 3 (₹264 / 24 / 80 cr less Q1 ₹75 / 6 / 20 cr); tax 25.3%; 21.25 cr shares.
const est = {};
est.rev = (init.estimates.sales[0] - 1814) * 1757 / (1757 + 1724 + 1710);
est.mg = (init.estimates.ebitda[0] - 522) / (init.estimates.sales[0] - 1814);
est.ebitda = est.rev * est.mg;
est.pat = (est.ebitda + (264 - 75) / 3 - (24 - 6) / 3 - (80 - 20) / 3) * (1 - 0.253);
est.eps = est.pat / sh;
const act = { rev: 1951.01, ebitda: 568, oi: 68, pbt: 610.47, pat: 453.45, eps: 213.4 };
const q1 = { rev: 1814, ebitda: 522, oi: 75, pbt: 572.21, pat: 428.52, eps: 201.66 };
const q2fy26 = { rev: 1757.15, ebitda: 502, oi: 70, pbt: 546, pat: 415.27, eps: 195.43 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.mg * 100, c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: (264 - 75) / 3, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pat / (1 - 0.253), c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n1' },
  ],
  note: `GAM est. = the Q2 share of the initiation's FY27E after Q1: revenue ₹${n0(est.rev)} cr (FY26 seasonality), EBITDA margin ${r1(est.mg * 100)}% (the Q2-Q4 average implied by FY27E 28.5%), other income, finance cost and depreciation at a third of FY27E less Q1, tax 25.3%. No consensus poll was found for this quarter (Abbott India is thinly covered: three brokers). EBITDA is before other income.`,
  src: [SRC.bse, SRC.scr, SRC.iw],
};

// Operating metrics. The company reports one segment and does not split own vs partner (Novo Nordisk) brands; the
// page's two tables (headed "vertical" / "geography" for TCS) carry the P&L lines and the revenue trend instead.
const ops = {
  verticals: [
    ['Revenue from operations', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
    ['Operating EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
    ['Employee cost', null, 13.5],
    ['Other expenses', null, 21.2],
    ['Other income', pc(act.oi, q1.oi), pc(act.oi, q2fy26.oi)],
    ['PBT', pc(act.pbt, q1.pbt), pc(act.pbt, q2fy26.pbt)],
    ['PAT', pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
  ],
  geos: [
    ['Revenue Q3FY26 (₹1,724 cr)', -1.9, 7.0],
    ['Revenue Q4FY26 (₹1,710 cr)', -0.8, 7.0],
    ['Revenue Q1FY27 (₹1,814 cr)', 6.1, 4.4],
    ['Revenue Q2FY27 (₹1,951 cr)', 7.6, 11.0],
    ['Revenue H1FY27 (₹3,765 cr)', null, 7.7],
  ],
  kpis: [
    ['Gross margin proxy: purchases / revenue (%)', '42.8', '44.8', 'Lower purchases ratio: own brands gaining share of sales (CompoundingAI)'],
    ['Operating EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `+${Math.round((mg(act) - mg(q2fy26)) * 100)} bp YoY; H1 ${((act.ebitda + q1.ebitda) / (act.rev + q1.rev) * 100).toFixed(1)}%`],
    ['Employee cost (% of revenue)', '9.3', '–', '+13.5% YoY: annual increments and field force'],
    ['Other income (₹ cr)', n0(act.oi), n0(q1.oi), 'Lower after the ₹1,394 cr FY26 dividend paid in Aug-2026, as modelled'],
    ['Effective tax rate (%)', r1(157.02 / act.pbt * 100).toFixed(1), r1(143.69 / q1.pbt * 100).toFixed(1), 'H1 25.4%'],
    ['PAT margin (%)', r1(act.pat / act.rev * 100).toFixed(1), r1(q1.pat / q1.rev * 100).toFixed(1), `H1 PAT ₹${n0(881.97)} cr (+${pc(881.97, 366 + 415.27)}% YoY)`],
    ['Share price reaction (₹)', '26,345', '26,605', 'Close 6-Nov vs 5-Nov: (1.0%); the stock had risen 5.1% on 4-Nov ahead of the results'],
  ],
  src: [SRC.bse, SRC.scr, SRC.cai, SRC.iw],
};

const quotes = [
  ['Abbott Laboratories (parent), Q3 2026 results', 'Sales in these geographies increased 9.0 percent on a reported basis and 10.9 percent on a comparable basis, led by double-digit growth in India and several markets across the Latin America and Asia Pacific regions.', 'abt'],
  ['Kartik Rajendran, Managing Director, Abbott India', 'Pursuant to Regulation 33 ... we hereby enclose the Unaudited Financial Results of the Company for the quarter and half year ended September 30, 2026. [No call, guidance or commentary accompanied the results.]', 'bse'],
  ['Abbott India, Annual Report FY26 (MD&A), as quoted on results day', 'Sustaining growth while preserving the quality of margins.', 'cai'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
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
    ['Revenue growth (%)', [5.75, 7.8, 7.9], A.revenueGrowth],
    ['Own-brand growth (%)', [11, 10.5, 10], A.businessLines.growth.own],
    ['Novo partner-brand growth (%)', [-4, 2, 3], A.businessLines.growth.partner],
    ['EBITDA margin (%)', [28.5, 29, 29.5], A.ebitdaMargin],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsCh = F.years.map((_, i) => r1((ne[i] / oe[i] - 1) * 100));
const out = {
  symbol: 'ABBOTINDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth back to double digits as the partner drag fades; estimates up 3-4%, BUY retained',
  verdict: `A clear beat: revenue +${pc(act.rev, est.rev)}% and PAT +${pc(act.pat, est.pat)}% above our path. We raise FY27-29E EPS by ${epsCh[0]}-${Math.max(...epsCh)}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +11.0% YoY and +7.6% QoQ, against our ₹${n0(est.rev)} cr: the best growth in five quarters after +4.4% in Q1. The parent had flagged "double-digit growth in India" on 21-Oct. We read it as own brands running ahead of our +11% while the Novo partner decline laps the 2025 insulin-cartridge exit.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+13.1% YoY), margin ${r1(mg(act))}% (+${Math.round((mg(act) - mg(q2fy26)) * 100)} bp YoY, our path ${r1(est.mg * 100)}%). The purchases ratio fell to 42.8% from 44.8% in Q1 as mix moved further to own brands, but other expenses (+21% YoY) and staff costs (+13.5%) took back part of the gain.`,
    `PAT ₹${n0(act.pat)} cr (+9.2% YoY), ${pc(act.pat, est.pat)}% above our ₹${n0(est.pat)} cr. Other income fell to ₹68 cr after the Aug-2026 dividend, as we had modelled; tax was 25.7%.`,
    `What changed: we no longer treat Q1's +4% as the run-rate. FY27E revenue growth goes to 7.9% (was 5.75%), margins up 30 bp a year; EPS +${epsCh[0]}% / +${epsCh[1]}% / +${epsCh[2]}% for FY27-29E. The 40x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'At initiation we cut the street\'s FY27 revenue growth to ~6% because Q1 showed the Novo partner portfolio shrinking faster than we expected (cartridge and pen insulins discontinued from 2025). Q2 says that was too cautious. Revenue grew 11% with no price help (the NLEM ceiling allowed +0.65% from Apr-2026), and margins still rose. That combination only works if own brands are growing in the mid-teens and the partner book has stopped shrinking as fast. Abbott India does not disclose the split, and it holds no call to explain the quarter, so we re-fit the split to the H1 run-rate: own brands +13% in FY27E (was +11%), partner brands -1.5% (was -4%).',
    `H1FY27 revenue is ₹3,765 cr (+7.7%). We assume H2 +8.2% YoY (Q2 also carried the flu-vaccine season: Influvac), giving FY27E ₹${n0(F.sales[0])} cr (+7.9%). FY28-29E growth is 8.3% / 8.2% (own brands +11% / +10.5%, partner +2.5% / +3%), now close to the street's ~8%.`,
    `Margin: H1 operating EBITDA margin is 29.0% against our full-year 28.5%. We lift FY27E to 28.8% (Q3 carries the salary cycle) and FY28-29E to 29.3% / 29.8%. Mix is the lever: own brands go from 65% of FY26 revenue to 71% by FY29E. Higher promotion and launch spend (other expenses +21% YoY) is the reason we do not go further. Other income, finance cost, tax and payout are unchanged.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${n0(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 40x Sep-28E EPS, derived at initiation from Abbott's 36.1x median one-year-forward P/E since Apr-2021 times the pharma sector factor. We roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 6-Nov-2026 close of ₹${n0(M.price.last)}. The stock closed 1.0% lower on the day, from ₹26,605 on 5-Nov. As at initiation, the DCF (₹${n0(dcf.value)}) sits well below the P/E value: the target relies on Abbott keeping its historical premium. Post-results broker targets of ₹31,567 (BOBCAPS) to ₹33,500 (ICICI Securities) are below ours.`,
    scen: [['Bear', SC.bear.tp, '37.5x: Novo cuts the portfolio further, generics hit Udiliv/Duphaston, growth ~3%'], ['Base', V.tp, '40x Sep-28E'], ['Bull', SC.bull.tp, '43x: own brands 12-13%, partner stabilises, faster mix gain']],
  },
  risks: [
    'Novo Nordisk partner portfolio (~1/3 of revenue): further discontinuations or an end to the arrangement; Q2 may flatter the run-rate if it included seasonal or channel stocking.',
    'Price control: NLEM ceilings on ~26% of the own portfolio (Thyronorm, others); trade-margin rationalisation.',
    'Generic competition in Udiliv, Duphaston and Digene; slow launch ramp-up.',
    'Rising promotion and field costs (other expenses +21% YoY) could cap margin expansion.',
    'Disclosure: no earnings call and no own/partner split, so our read of the mix rests on inference; a disclosure surprise could move estimates either way.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 unaudited results filed with BSE, results-day reports, the parent Abbott Laboratories\' 21-Oct-2026 release, and the 6-Nov closing price (Screener.in daily series). Abbott India held no earnings call and issued no presentation with the results; later material and broker notes dated after 6-Nov are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ABBOTINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsCh.join('/')}`);
