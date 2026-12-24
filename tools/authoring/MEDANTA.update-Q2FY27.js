// MEDANTA (Global Health) Q2FY27 results update, dated 4-Nov-2026: the trading day after the results (board meeting
// and filings 3-Nov-2026 after market hours; earnings call the afternoon of 4-Nov-2026).
// Writes data/raw/MEDANTA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/MEDANTA.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js MEDANTA && node tools/authoring/MEDANTA.update-Q2FY27.js && node src/model.js MEDANTA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MEDANTA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MEDANTA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`MEDANTA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 4-Nov-2026).
const SRC = {
  ppt: { t: 'Global Health (Medanta) Q2 and H1 FY2027 investor presentation, filed with BSE/NSE 3-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=56d1f3da-88c0-4cd8-b980-b9911df9ae85.pdf' },
  call: { t: 'Medanta Q2FY27 earnings call, 4-Nov-2026 (afternoon; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0ef79fd6-fd64-4635-96fd-3e8f240e4da9.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit after ESOP, before other income; profit to owners)', url: 'https://www.screener.in/company/MEDANTA/consolidated/' },
  px: { t: 'Screener.in daily price series (NSE close 4-Nov-2026 ₹1,402; 3-Nov ₹1,325.8)', url: 'https://www.screener.in/company/MEDANTA/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation. FY27E revenue ₹5,507 cr less Q1 actual ₹1,304 cr leaves
// ₹4,203 cr for Q2-Q4; an equal QoQ growth rate g solving 1,304 x [(1+g) + (1+g)^2 + (1+g)^3] = 4,203 gives g = 3.6%,
// so Q2 = ₹1,351 cr. Margin: FY27E EBITDA ₹1,234 cr less Q1 ₹287 cr over ₹4,203 cr = 22.5%. PAT: EBITDA less a quarter
// of FY27E depreciation (₹276 cr) and finance cost (₹108 cr), plus a quarter of other income (₹84 cr), 25.5% tax and minorities.
const g = 0.0363, est = { rev: 1304 * (1 + g) };
est.ebitda = est.rev * (1234 - 287) / (5507 - 1304); est.pat = (est.ebitda - 276 / 4 - 108 / 4 + 84 / 4) * (1 - 0.255); est.eps = est.pat / sh;
const act = { rev: 1469, ebitda: 370, pbt: 295, pat: 221, eps: 8.21 };
const q1 = { rev: 1304, ebitda: 287, pbt: 213, pat: 159, eps: 5.90 };
const ly = { rev: 1099, ebitda: 231, pbt: 200, pat: 158, eps: 5.89 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'After ESOP, before other income (company and Screener basis)' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: null, c: null, y: ly.pbt, q: q1.pbt, f: 'n0', note: 'Q2FY26 PBT included ₹16 cr of exceptional income (stamp-duty reversal)' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: '',
  src: [SRC.ppt, SRC.scr],
};
results.note = `GAM est. = the quarterly path implied by the initiation: FY27E revenue less Q1 actual spread at an equal 3.6% QoQ growth (Q2 ₹${n0(est.rev)} cr), EBITDA margin 22.5% for Q2-Q4, a quarter of FY27E depreciation, finance cost and other income, 25.5% tax and minorities. No pre-results consensus was found on public sources by 4-Nov-2026. Q2FY26 PAT included ~₹13 cr after tax of exceptional income; before it, PAT grew 51% YoY to ₹221 cr from ₹146 cr.`;

const ops = {
  // Rows are [line, QoQ %, YoY %]. QoQ from H1 less Q2 (deck p.14-15) and Q1FY27 figures; the page labels the columns "QoQ CC / YoY CC" (TCS pilot wording).
  verticals: [['Cluster 1 revenue (Gurugram, Indore, Ranchi)', 10.0, 17.8], ['Cluster 1 operating EBITDA', 15.4, 29.1], ['Cluster 2 revenue (Lucknow, Patna, Noida)', 16.5, 63.2], ['Cluster 2 operating EBITDA', 47.1, 110.0], ['Noida revenue (₹106 cr; opened Nov-2025)', 23.9, null], ['International patient revenue (₹99 cr)', null, 30.3], ['OPD pharmacy revenue (₹70 cr)', null, 52.9]],
  geos: [['In-patient volumes (66,000)', 10.0, 29.5], ['Out-patient encounters (1.23 m)', 11.6, 37.9], ['Occupied beds (2,072 a day)', 8.9, 22.4], ['Census beds (3,115)', 2.6, 17.2], ['ARPP (₹2.06 lakh)', 2.0, 2.7], ['ALOS (2.89 days)', 0.3, -5.5]],
  kpis: [
    ['Census beds', '3,115', '3,037', '+17% YoY (2,658); operational beds 3,811'],
    ['Occupancy (%)', '67', '63', 'Q2FY26 64%; Cluster 1 66%, Cluster 2 67%'],
    ['ARPP (₹ lakh)', '2.06', '2.02', 'Cluster 1 2.24 (+2.2%), Cluster 2 1.88 (+7.6%)'],
    ['ALOS (days)', '2.89', '2.88', 'Q2FY26 3.06'],
    ['Cluster 1 EBITDA margin (%)', '22.0', '', 'Q2FY26 20.1%; carries all corporate costs'],
    ['Cluster 2 EBITDA margin (%)', '31.7', '', 'Q2FY26 24.7%; ex-Noida ~37%'],
    ['Noida revenue / op. EBITDA (₹ cr)', '105.9 / 8.6', '85.5 / (4.9)', 'Breakeven within a year of opening; 482 of 550 beds'],
    ['Net cash (₹ cr)', '782', '', 'Mar-26 ₹591 cr; H1 OCF ₹568 cr (86% of EBITDA); H1 capex ₹339 cr'],
    ['Doctors onboarded', '100+', '', 'Incl. 65+ senior clinicians'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Dr Naresh Trehan, CMD', 'Our 550-bed Noida hospital inaugurated in November 2025, achieved EBITDA breakeven during the quarter, within a year of its inauguration.', 'call'],
  ['Pankaj Sahni, Group CEO', 'There is no one-off or exceptional items in any of the Cluster 2 impact. That\'s the first one. Neither in the last year, neither in this year.', 'call'],
  ['Pankaj Sahni, Group CEO', 'All the corporate costs and corporate overheads are actually loaded on our Gurugram unit ... Cluster 2, therefore, is totally devoid of any of the corporate costs.', 'call'],
  ['Management, Q&A', 'Quarter 3 normally is a softer quarter due to festival season ... and also we will not mind adding cost of hiring more doctors ... So quarter-to-quarter, there may be a little variations, but we don\'t see any reasons to any structural shift.', 'call'],
  ['Pankaj Sahni, Group CEO', 'Whenever we do tariff increases, they are extremely nominal tariff increases. I think 5% or less would be the increase in the prices that we do.', 'call'],
  ['Pankaj Sahni, Group CEO', 'Yesterday, our Board has approved a 500-bed hospital project [Ghaziabad] with a total capex of approximately INR 1,000 crores.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [24.9, 16.4, 9.4], [32.3, 15.0, 9.0]],
    ['Occupancy, Cluster 1 (%)', [63, 64, 64.5], [66, 66.5, 67]],
    ['Occupancy, Cluster 2 (%)', [62, 64, 66], [65, 66, 67.5]],
    ['Census beds, Cluster 2', [1520, 1720, 1760], [1560, 1760, 1800]],
    ['Noida EBITDA (₹ cr)', [5, 60, 100], [20, 80, 120]],
    ['Capex (₹ cr)', [950, 1300, 1400], [950, 1150, 1150]],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside;
const out = {
  symbol: 'MEDANTA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Noida breaks even early, margin jumps to 25%: EPS up 14-19%, target to ₹' + n0(V.tp) + '; HOLD as the stock re-rates',
  verdict: `A clean beat: revenue 9% and EBITDA 22% above our path, with no one-offs. We raise FY27-29E EPS by ${Math.round((ne[0] / oe[0] - 1) * 100)}%, ${Math.round((ne[1] / oe[1] - 1) * 100)}% and ${Math.round((ne[2] / oe[2] - 1) * 100)}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; after a 6% jump on results day, ₹${n0(M.price.last)} leaves ${r1(up)}% upside: HOLD.`,
  takeaways: [
    `Revenue from operations ₹${n0(act.rev)} cr (+34% YoY, +13% QoQ) vs our ₹${n0(est.rev)} cr: in-patient volumes +30%, occupancy 67% (Q2FY26 64%) on 17% more census beds, ARPP +3%. Cluster 2 +63% (ex-Noida volumes +26%), Cluster 1 +18%.`,
    `Operating EBITDA ₹${n0(act.ebitda)} cr (+60% YoY), margin 25.2% vs our 22.5% and 22.0% in Q1. Noida turned EBITDA-positive (₹8.6 cr on ₹106 cr revenue) a quarter ahead of guidance; Cluster 2 margin 31.7%, Cluster 1 22.0% (+190 bp YoY). PAT to owners ₹${n0(act.pat)} cr (+40% YoY; +51% ex the Q2FY26 exceptional).`,
    'Balance sheet stays net cash (₹782 cr) after ₹339 cr of H1 capex; Ghaziabad (500 beds, ~₹1,000 cr incl. ₹166 cr land) is the sixth greenfield, taking the pipeline to ~3,450 beds and planned capex to ₹6,239 cr over 4-5 years.',
    `What changed: Noida and occupancy are a year ahead of our initiation path. We raise FY27E revenue to +32% and EBITDA margin by 110-170 bp a year (FY27E 24.1%); FY29 remains an air pocket before the greenfields. Same 22.5x Sep-28E EV/EBITDA; target ₹${n0(prev.tp)} → ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'Our initiation (HOLD, ₹1,300) argued that the market already paid for Noida\'s ramp-up and the FY26-28 EBITDA jump. The quarter delivered that ramp-up faster than we modelled: Noida broke even in its fourth full quarter, Lucknow and Patna added volume (+26% ex-Noida) with operating leverage on new beds, and Gurugram\'s occupancy rose to 66% without new beds. Management says there were no one-offs in Cluster 2.',
    'We now assume H2FY27 revenue of ~₹3,060 cr (Q3 seasonally softer; Indore\'s 80-bed cancer unit and 15 new operating theatres add capacity) and an H2 margin of ~24.5%, below Q2\'s 25.2% because management is hiring doctors ahead of the new hospitals. FY28E: Noida to ~₹640 cr revenue at ~12% margin; FY29E growth slows to 9% as no greenfield opens before FY30.',
    'Where we still differ from the bulls: FY29E is a growth air pocket, the six greenfields (three in Delhi NCR plus Mumbai) need ₹6,200 cr of capex with first revenue only in FY30, and price increases stay modest (≤5%, management). On our numbers the stock already trades at ~22x Sep-28E EV/EBITDA, the multiple we pay.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 22.5x Sep-28E EV/EBITDA (Medanta's 25.8x median forward multiple since listing, cut by the 12.3% median de-rating of six hospital peers on 30-Sep-2026). One quarter of better execution changes the earnings, not the evidence behind the multiple, so only the EBITDA moves (Sep-28E +${Math.round((ev.metric / 1560.18 - 1) * 100)}%). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(up)}% above the 4-Nov-2026 close of ₹${n0(M.price.last)}; the stock rose 5.7% on results day from ₹1,325.8. The DCF (₹${n0(dcf.value)}) remains well below the price: the market is paying for growth beyond FY30 that the greenfields still have to deliver.`,
    scen: [['Bear', SC.bear.tp, '21.5x: Q2 margin proves a peak, Noida stalls, greenfields slip a year'], ['Base', V.tp, '22.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '30.5x: Noida to double-digit margin in FY28, tariffs rise, greenfields on schedule']],
  },
  risks: [
    'Upside: Q2\'s 25% margin holds through H2 (we assume ~24.5%) and Noida reaches ~15% margin in FY28; Ghaziabad and Varanasi need little equity.',
    'Downside: Q3 seasonality and doctor hiring for the new hospitals; the FY29 air pocket before any greenfield opens.',
    'Capex and execution: ₹6,239 cr over 4-5 years across six greenfields (three in Delhi NCR, Mumbai), Pitampura plans to be resubmitted under the 2026 building code.',
    'Regulation: proposed caps on oncology drug trade margins (management: "things are still evolving"); CGHS/ECHS and Ayushman Bharat pricing.',
    'Competition in Delhi NCR (Max, Fortis, Apollo all adding beds) for doctors and patients.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results and investor presentation, the 4-Nov-2026 earnings call, and the 4-Nov closing price (Screener.in daily series). Broker notes published after 4-Nov are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MEDANTA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
