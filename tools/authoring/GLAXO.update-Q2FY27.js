// GSK India (GLAXO) Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 board meeting;
// the earnings call was held on the afternoon of 4-Nov-2026). Writes data/raw/GLAXO/research/updates/Q2FY27.json, read
// by public/update.html. New estimates, target and scenarios come from data/models/GLAXO.json; the old estimates are the
// initiation's (history.json). Usage: node src/model.js GLAXO && node tools/authoring/GLAXO.update-Q2FY27.js && node src/model.js GLAXO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GLAXO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GLAXO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`GLAXO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 4-Nov-2026).
const SRC = {
  call: { t: 'GSK India Q2FY27 earnings call, 4-Nov-2026 afternoon (video, audio and transcript on the company site)', url: 'https://india-pharma.gsk.com/media/1a3jpltp/gsk-q2-fy27-earnings-call-transcript.pdf' },
  ppt: { t: 'GSK India analyst meet presentation Q2 2026-27, 4-Nov-2026 (standalone figures; IQVIA Sep-26 MQT)', url: 'https://india-pharma.gsk.com/media/5uyhngg1/analyst-meet-q2-2026-27.pdf' },
  pti: { t: 'PTI via The Week, 3-Nov-2026 19:58 IST (consolidated results filed after the board meeting)', url: 'https://www.theweek.in/wire-updates/business/2026/11/03/gsk-pharma-posts-30-44-pc-rise-in-net-profit-to-rs-336-cr-in-q2.amp.html' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (4-Nov-2026 close ₹2,531.80)', url: 'https://www.screener.in/company/GLAXO/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's FY27E less the reported Q1, spread over Q2-Q4 on FY26's Q2-Q4 seasonality
// (Q2 = 980 / 3,016 of the three quarters); EBITDA margin = the margin the rest of FY27E needed after Q1 (1,474 - 296) /
// (4,336 - 938) = 34.7%; other income, depreciation and finance cost = the rest of FY27E spread evenly; tax 26.3%.
const est = { rev: (4336 - 938) * 980 / 3016 };
est.ebitda = est.rev * (1474 - 296) / (4336 - 938);
est.oi = (138 - 44) / 3; est.dep = (69.84 - 16) / 3; est.int = 0.75;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - 0.263); est.eps = est.pat / sh;
const act = { rev: 1184, ebitda: 402, oi: 73, dep: 15, pbt: 459, pat: 336, eps: 19.83 };
const q1 = { rev: 938, ebitda: 296, oi: 44, dep: 16, pbt: 322, pat: 237, eps: 14.0 };
const q2fy26 = { rev: 980, ebitda: 336, oi: 36, dep: 17, pbt: 354, pat: 257, eps: 15.2 };
const mg = o => o.ebitda / o.rev * 100;
const oneOff = 42, patEx = act.pat - oneOff * (1 - 0.263);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0', note: 'Incl. ~₹42 cr one-off interest on an income-tax refund' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT ex one-off (₹ cr)', a: patEx, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Less ₹42 cr refund interest after 26.3% tax' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated (company plus Biddle Sawyer). GAM est. = the initiation\'s FY27E less the reported Q1, spread over Q2-Q4 on FY26 seasonality (Q2 32.5%), at the 34.7% EBITDA margin the rest of FY27E needed after Q1; other income, depreciation and finance cost spread evenly; tax 26.3%. No pre-results consensus was found for this name. About 6-7 pp of the 21% revenue growth is a low base (Q2FY26 lost supply after a fire at a contract manufacturer, and GST 2.0 depressed the base): underlying growth 12-13% (CFO).',
  src: [SRC.pti, SRC.scr, SRC.call],
};

// Operating metrics. One reported segment; the page's two tables carry the P&L lines and the IQVIA market data.
const ops = {
  verticals: [
    ['Revenue from operations', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
    ['EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
    ['Other income', pc(act.oi, q1.oi), pc(act.oi, q2fy26.oi)],
    ['PBT', pc(act.pbt, q1.pbt), pc(act.pbt, q2fy26.pbt)],
    ['PAT', pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
    ['PAT ex one-off', pc(patEx, q1.pat), pc(patEx, q2fy26.pat)],
    ['H1FY27 revenue (₹2,122 cr)', null, pc(2122, 805 + 980)],
  ],
  geos: [
    ['Indian pharma market (IQVIA, Jul-Sep 2026)', null, 14.7],
    ['Chronic therapies (IQVIA)', null, 17],
    ['Acute therapies (IQVIA)', null, 13],
    ['Anti-infectives (IQVIA)', null, 7.1],
    ['GSK represented market', null, 11],
    ['GSK vaccines (IQVIA)', null, 22],
    ['Shingrix sales (company)', null, 100],
  ],
  kpis: [
    ['Innovation portfolio (% of sales)', '7', '7', 'Oncology (Jemperli, Zejula), Shingrix, Nucala, Trelegy: 3% in Q2FY26; a quarter of Q2 growth'],
    ['Underlying revenue growth (%)', '12-13', '~10-11', 'Reported +21%; low base (CMO fire, GST 2.0) added 6-7 pp'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `−${Math.round((mg(q2fy26) - mg(act)) * 100)} bp YoY; H1 ${r1((act.ebitda + q1.ebitda) / (act.rev + q1.rev) * 100)}%`],
    ['Gross margin change YoY', '~(120) bp', '–', 'Rupee depreciation and oil-linked input costs (APIs, packaging)'],
    ['Spend ratio change YoY', '~(100) bp', '–', 'Operating leverage offsets the gross-margin hit'],
    ['Other income (₹ cr)', n0(act.oi), n0(q1.oi), 'Incl. ~₹42 cr interest on an income-tax refund'],
    ['Effective tax rate (%)', r1((act.pbt - act.pat) / act.pbt * 100).toFixed(1), r1((q1.pbt - q1.pat) / q1.pbt * 100).toFixed(1), ''],
    ['Cash, zero debt (₹ cr)', '~2,200', '–', 'After the ₹966 cr FY26 dividend paid in Aug-2026; cash conversion 98%'],
    ['Oncology patients per quarter', '~300', '–', 'Jemperli and Zejula, a year after launch'],
    ['Share price (₹)', '2,532', '2,575', 'Close 4-Nov (after the call) vs 3-Nov: (1.7%); +1.7% on 3-Nov before the results'],
  ],
  src: [SRC.call, SRC.ppt, SRC.scr],
};

const quotes = [
  ['Ronojit Biswas, CFO', 'To be clear, there were a few tailwinds, there\'s a low base effect ... But even excluding that base effect, our growth would still be double-digit and underlying at about 12% to 13%.', 'call'],
  ['Ronojit Biswas, CFO', 'These are now contributing, 7% to overall revenues. So, this was just about 3% same quarter last year ... a quarter of our overall growth now comes from this innovation portfolio.', 'call'],
  ['Ronojit Biswas, CFO', 'Our gross margins are ... about 120 basis points [lower]. And this is really the impact of [the rupee] and there\'s some oil-linked inflation on our raw materials ... we expect the geopolitical situation to have an impact for a few quarters until the oil prices stabilize.', 'call'],
  ['Ronojit Biswas, CFO', 'We received an income tax refund, and there was an interest component on the refund which is of about INR42 crores, which is inbuilt into the PAT.', 'call'],
  ['Ronojit Biswas, CFO', 'Our simple modelling expectation is we should be able to maintain our current margin profile that we have today.', 'call'],
  ['Bhushan Akshikar, Managing Director', 'Realistically speaking high single digit growth is what we continue to aspire for [in the base business], so that we still have a blended growth rate in the area of 12%, 13% over the next five year period.', 'call'],
  ['Bhushan Akshikar, Managing Director', 'In Q3 of our financial year, we should launch Blenrep ... at any given point of time, we have about 8,000 to 10,000 patients who are on treatment for second line and third line in multiple myeloma.', 'call'],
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
    ['Revenue growth (%)', [13.5, 10.4, 10.1], A.revenueGrowth.map(r1)],
    ['Base business growth (%)', [10.5, 8, 8], A.businessLines.growth.base],
    ['Innovation portfolio growth (%)', [70, 40, 30], A.businessLines.growth.innovation],
    ['EBITDA margin (%)', [34, 34.5, 35], A.ebitdaMargin],
    ['Non-treasury other income (₹ cr)', [7, 7, 7], A.otherIncome],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsCh = F.years.map((_, i) => r1((ne[i] / oe[i] - 1) * 100));
const out = {
  symbol: 'GLAXO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A beat flattered by a low base; underlying 12-13% growth and a 7% innovation mix keep the thesis intact. BUY',
  verdict: `Revenue ${pc(act.rev, est.rev)}% and PAT ${pc(act.pat, est.pat)}% above our path, but about half the PAT beat is a ₹42 cr one-off and the revenue beat is mostly base effect. We raise FY27-29E EPS by ${Math.min(...epsCh)}-${Math.max(...epsCh)}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, q2fy26.rev)}% YoY, +${pc(act.rev, q1.rev)}% QoQ), the highest quarter on record and ${pc(act.rev, est.rev)}% above our ₹${n0(est.rev)} cr. About 6-7 pp is a low base (Q2FY26 lost supply after the fire at a contract manufacturer, plus GST 2.0); management puts underlying growth at 12-13%, with mid-to-high single-digit volume growth in established products.`,
    `Innovation is now 7% of sales (3% a year ago) and a quarter of growth: Shingrix sales doubled, Jemperli and Zejula treat ~300 patients a quarter, and Blenrep (multiple myeloma) launches in Q3FY27.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (−${Math.round((mg(q2fy26) - mg(act)) * 100)} bp YoY, our ${r1(mg(est))}%): gross margin fell ~120 bp on the rupee and oil-linked inputs, offset by a ~1 pp lower spend ratio. PAT ₹${n0(act.pat)} cr (+${pc(act.pat, q2fy26.pat)}%) includes ~₹42 cr of interest on a tax refund; before it, PAT is ~₹${n0(patEx)} cr, ${pc(patEx, est.pat)}% above our path.`,
    `What changed: FY27E revenue up 2% (the tailwind is banked), margins down 30-40 bp (input costs for "a few quarters", imported innovation mix; management now aims only to hold 34%). Net, FY28-29E EPS rise ~1%; 42x Sep-28E P/E unchanged; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was a two-engine story: a cash-generating base business (general medicines, paediatric vaccines) growing high single digits, and an innovation portfolio (oncology, adult vaccines, specialty respiratory) compounding from a small base, at a ~34% margin. Q2 supports both halves: underlying growth of 12-13% with real volume, every flagship general-medicine brand gaining share (IQVIA evolution index above 100), vaccines +22% after global supply was restored before quarter-end, and innovation at 7% of sales, the share we had assumed for FY27E as a whole.',
    `Revenue: H1FY27 is ₹2,122 cr (+${pc(2122, 805 + 980)}%). The base effect ends in Q3 (Q3FY26 was already a recovery quarter), so we assume H2 +13% YoY (base business high single digit, innovation with Blenrep from Q3), giving FY27E ₹${n0(F.sales[0])} cr (+${r1(A.revenueGrowth[0])}%; base +12.5%, innovation +75%). FY28-29E growth rates are unchanged (base +8%, innovation +40% / +30%) on the higher base; innovation reaches ~11% of sales in FY29E, still short of management's 15%+.`,
    'Margins are the soft spot. Gross margin fell ~120 bp and management expects oil- and currency-linked pressure "for a few quarters"; as imported innovative products rise towards 15% of sales, it talks of holding the current margin profile rather than expanding it. H1 margin is 32.9%, so even the 34% FY27 guide needs ~35% in H2. We now model 33.7% / 34.2% / 34.6% for FY27-29E (was 34.0% / 34.5% / 35.0%). The ₹42 cr tax-refund interest goes into FY27E other income only, not into the FY28-29E EPS we value.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 42x Sep-28E EPS, derived at initiation from GSK India's 38.8x median one-year-forward P/E since Apr-2021 (before one-offs) times the pharma sector factor of 1.082. Five weeks on, we roll nothing forward: only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 4-Nov-2026 close of ₹${n0(M.price.last)}; the stock has fallen 9% since our initiation (₹${n0(prev.price)}), so the upside has widened from ${Math.round(init.upside)}%. It rose 1.7% on 3-Nov ahead of the evening results and gave it back on 4-Nov. As at initiation, the DCF (₹${n0(dcf.value)}) sits well below the P/E value: the target relies on GSK India keeping its historical premium.`,
    scen: [['Bear', SC.bear.tp, '35.5x: base business slips to low single digits, slow launches, margin ~32%'], ['Base', V.tp, '42x Sep-28E'], ['Bull', SC.bull.tp, '45.5x: innovation 10-15% of sales by FY28, margins towards 37%']],
  },
  risks: [
    'Input costs: a weaker rupee and oil-linked API and packaging costs stay high for longer than "a few quarters".',
    'Mix: imported innovative products carry lower gross margins; faster innovation growth could dilute EBITDA margin.',
    'Price control (NLEM ceilings on ~40% of the portfolio) and trade-margin rationalisation in oncology.',
    'Supply: ~20 contract manufacturers and global vaccine supply; Q2FY26 showed what one CMO fire costs.',
    'Launch execution: Blenrep, Arexvy and bepirovirsen in a largely self-pay market.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 consolidated results filed after the board meeting, results-day reports, the 4-Nov-2026 earnings call and analyst-meet presentation, and the 4-Nov closing price (Screener.in daily series). Broker notes dated after 4-Nov are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GLAXO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsCh.join('/')}`);
