// Larsen & Toubro Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results, announced after market).
// Writes data/raw/LT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/LT.json; old estimates are the initiation's (history.json); old drivers from the initiation copy of assumptions.json
// kept in versions/2026-09-30-initiation.json when present, else the current file's values are shown as both.
// Usage: node src/model.js LT && node tools/authoring/LT.mult.js (until 'unchanged') && node tools/authoring/LT.update-Q2FY27.js && node src/model.js LT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`LT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 28-Oct-2026 close). The company's investor site was not read directly; press-release and
// segment figures are as reported on results day by the outlets below, cross-checked against each other and Screener.
const SRC = {
  pr: { t: 'L&T Q2FY27 results press release (27-Oct-2026, after market), as reported by Business Today (27-Oct-2026, 18:03 IST)', url: 'https://www.businesstoday.in/markets/stocks/story/lt-q2-pat-climbs-33-to-rs-5202-crore-yoy-revenue-rises-16-564055-2026-10-27' },
  up: { t: 'Upstox, L&T Q2FY27 results (updated 28-Oct-2026, 10:06 IST): EBITDA, international revenue and order intake', url: 'https://upstox.com/news/market-news/earnings/l-and-t-q2-fy-27-results-net-profit-surges-33-to-5-202-crore-yo-y-order-intake-increases-28/article-202484/' },
  seg: { t: 'PowerPeak Digest (28-Oct-2026): segment revenue, margin and order inflow from the results release', url: 'https://powerpeakdigest.com/lt-q2-fy27-record-order-inflow-profit-growth/' },
  ppt: { t: 'L&T Q2/H1FY27 earnings presentation (BSE filing, 27-Oct-2026), as summarised by InvestyWise (27-Oct-2026)', url: 'https://www.investywise.com/larsen-toubro-q2-h1-fy27-earnings-presentation/' },
  call: { t: 'L&T Q2FY27 earnings call, 27-Oct-2026 (summaries: Sovrenn and Quartr; no transcript read)', url: 'https://www.sovrenn.com/knowledge/larsen-toubro-q2-fy27-concall-rs-10-trillion-order-book-pipeline-outlook' },
  tb: { t: 'Trade Brains (28-Oct-2026, 17:22 IST): EBITDA and the pre-results consensus (revenue, EBITDA, PAT)', url: 'https://tradebrains.in/indian-markets/lt-q2-revenue-up-16-yoy-to-78750-cr-as-net-profit-surges-33-to-5202-cr-on-record-order-inflows-12761392' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily prices of LT, LTIM, LTTS and LTF', url: 'https://www.screener.in/company/LT/consolidated/' },
};

// Q2FY27 actual, the implied GAM estimate and the street. Screener basis (operating profit excludes other income and treats
// L&T Finance's interest as finance cost), as in the model. GAM's Q2 estimate = the initiation's FY27E spread over the
// remaining nine months after Q1, with FY26's quarterly pattern:
//   revenue: Q2FY26 x (FY27E - Q1FY27A) / 9M FY26;  operating margin: Q2FY26 margin + (implied 9M FY27E margin - 9M FY26 margin);
//   PAT (owners): Q2FY26 x (FY27E PAT - Q1FY27A PAT) / 9M FY26 PAT.
const q = { // Screener consolidated quarters; PAT = attributable (EPS x 137.56 cr shares)
  q2fy26: { rev: 67984, op: 8513, oi: 1384, pat: 3926, eps: 28.54 },
  q3fy26: { rev: 71450, op: 9190, pat: 3215 }, q4fy26: { rev: 82762, op: 10419, pat: 5325 },
  q1fy27: { rev: 67942, op: 8149, oi: 2377, pat: 4123, eps: 29.97 },
};
const act = { rev: 78750, op: 8814, oi: 2306, pat: 5202, eps: 37.81, ebitdaCo: 6845, inflow: 147665 };
const nine = { rev: q.q2fy26.rev + q.q3fy26.rev + q.q4fy26.rev, op: q.q2fy26.op + q.q3fy26.op + q.q4fy26.op, pat: q.q2fy26.pat + q.q3fy26.pat + q.q4fy26.pat };
const old = init.estimates;
const g9 = (old.sales[0] - q.q1fy27.rev) / nine.rev, m9 = (old.ebitda[0] - q.q1fy27.op) / (old.sales[0] - q.q1fy27.rev) - nine.op / nine.rev;
const est = { rev: q.q2fy26.rev * g9 };
est.op = est.rev * (q.q2fy26.op / q.q2fy26.rev + m9); est.pat = q.q2fy26.pat * (old.pat[0] - q.q1fy27.pat) / nine.pat; est.eps = est.pat / sh;
const cons = { rev: 73303, ebitdaCo: 6999, pat: 4342 };
const mg = o => o.op / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q.q2fy26.rev, q: q.q1fy27.rev, f: 'n0' },
    { k: 'Operating profit, Screener basis (₹ cr)', a: act.op, e: est.op, c: null, y: q.q2fy26.op, q: q.q1fy27.op, f: 'n0' },
    { k: 'Operating margin, Screener basis (%)', a: mg(act), e: mg(est), c: null, y: mg(q.q2fy26), q: mg(q.q1fy27), f: 'pct', bp: true },
    { k: 'EBITDA, company basis (₹ cr)', a: act.ebitdaCo, e: null, c: cons.ebitdaCo, y: 6807, q: 6116, f: 'n0' },
    { k: 'EBITDA margin, company basis (%)', a: act.ebitdaCo / act.rev * 100, e: null, c: cons.ebitdaCo / cons.rev * 100, y: 6807 / q.q2fy26.rev * 100, q: 6116 / q.q1fy27.rev * 100, f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: null, c: null, y: q.q2fy26.oi, q: q.q1fy27.oi, f: 'n0' },
    { k: 'PAT to shareholders (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q.q2fy26.pat, q: q.q1fy27.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q.q2fy26.eps, q: q.q1fy27.eps, f: 'n2' },
    { k: 'Order inflow (₹ cr)', a: act.inflow, e: null, c: null, y: 115800, q: 108000, f: 'n0' },
  ],
  note: `GAM est. = the initiation's FY27E spread over the nine months after Q1 on FY26's quarterly pattern (revenue ×${g9.toFixed(3)} on Q2FY26; operating margin ${m9 >= 0 ? '+' : ''}${r1(m9 * 10000)} bp on Q2FY26; PAT ×${((old.pat[0] - q.q1fy27.pat) / nine.pat).toFixed(3)}). Screener's operating profit excludes other income and counts L&T Finance's interest as a finance cost, so it is higher than the company's EBITDA. Consensus = pre-results estimates cited by Trade Brains. Q2FY26 order inflow ₹1,158 bn (presentation). PAT and EPS attributable to shareholders.`,
  src: [SRC.pr, SRC.up, SRC.tb, SRC.ppt, SRC.scr],
};

// Segments: Q2FY27 vs Q1FY27 (segments.json, Q1FY27 presentation) and YoY as reported.
const seg = { iu: [25133, 5.7, 6.2, 21858, 1114], econv: [17285, 7.4, 8.2, 14239, 1078], egreen: [11493, 6.0, 6.2, 5607, 339], mp: [4480, 15.7, 13.5, 4486, 680], tps: [14826, 19.5, 20.0, 14627, 2803] };
const yoy = { iu: 6, econv: 29, egreen: 43, mp: 34, tps: 11 };
const qoq = k => r1((seg[k][0] / seg[k][3] - 1) * 100), qm = k => r1(seg[k][4] / seg[k][3] * 100);
const ppmK = ['iu', 'econv', 'egreen', 'mp'];
const ppmRev = ppmK.reduce((s, k) => s + seg[k][0], 0), ppmEb = ppmK.reduce((s, k) => s + seg[k][0] * seg[k][1] / 100, 0);
const ppmRevLy = ppmK.reduce((s, k) => s + seg[k][0] / (1 + yoy[k] / 100), 0), ppmEbLy = ppmK.reduce((s, k) => s + seg[k][0] / (1 + yoy[k] / 100) * seg[k][2] / 100, 0);
const ppmQ1 = 3211 / 46191 * 100;
const ops = {
  verticals: [
    ['Infrastructure & Utilities (revenue QoQ; YoY)', qoq('iu'), yoy.iu], ['Energy - Conventional', qoq('econv'), yoy.econv], ['Energy - Green', qoq('egreen'), yoy.egreen],
    ['Manufacturing & Products', qoq('mp'), yoy.mp], ['Technology, Platforms & Services', qoq('tps'), yoy.tps], ['Financial Services (income)', r1((5307 / 5042 - 1) * 100), 27],
    ['Realty', r1((225 / 1009 - 1) * 100), -43], ['Group revenue', r1((act.rev / q.q1fy27.rev - 1) * 100), r1((act.rev / q.q2fy26.rev - 1) * 100)],
  ],
  geos: [
    ['Group order inflow (QoQ; YoY)', r1((act.inflow / 108000 - 1) * 100), 28], ['Infrastructure & Utilities inflow', null, -13], ['Energy - Green inflow', null, -45],
    ['Manufacturing & Products inflow', null, 34], ['Realty inflow', null, -12], ['Order book', r1((853514 / 779000 - 1) * 100), 28], ['H1FY27 order inflow', null, 22], ['H1FY27 revenue', null, 11],
  ],
  kpis: [
    ['Segment EBITDA margin I&U / E-Conv / E-Green / M&P / TPS (%)', ppmK.concat('tps').map(k => seg[k][1].toFixed(1)).join(' / '), ppmK.concat('tps').map(k => qm(k).toFixed(1)).join(' / '), 'YoY −50 / −80 / −20 / +220 / −50 bp'],
    ['Projects & Manufacturing EBITDA margin (%, derived)', r1(ppmEb / ppmRev * 100).toFixed(1), r1(ppmQ1).toFixed(1), `Q2FY26 ${r1(ppmEbLy / ppmRevLy * 100).toFixed(1)}%; FY27 guidance ~7.8% kept (call)`],
    ['Order inflow (₹ cr)', n0(act.inflow), '1,08,000', 'Record; Energy-Conv. ₹78,413 cr (more than double YoY); international 63%'],
    ['Order book (₹ cr)', n0(853514), '7,79,000', '+15% vs Mar-2026; 54% international; I&U 42%, E-Conv 34%, E-Green 17%'],
    ['International revenue (₹ cr; % of total)', '45,870 (58%)', '34,393 (51%)', 'H1FY27 ₹80,263 cr (55%)'],
    ['Net working capital (% of revenue)', '1.7', '4.9', 'Record low, −850 bp YoY; FY27 guidance "below 10%"'],
    ['Financial Services PBT (₹ cr)', '1,319', '1,299', '+33% YoY (₹989 cr)'],
    ['Pipeline for the rest of FY27 (₹ lakh cr)', '~10 (H2)', '15.07 (9M)', 'Slight domestic bias (call)'],
  ],
  src: [SRC.seg, SRC.ppt, SRC.up, SRC.call],
};

const quotes = [
  ['S N Subrahmanyan, Chairman & MD', 'The Company has delivered a strong quarter in an everchanging geopolitical landscape.', 'pr'],
  ['S N Subrahmanyan, Chairman & MD', 'We achieved yet another record quarterly order inflow.', 'pr'],
  ['S N Subrahmanyan, Chairman & MD', 'The highest ever order book at ₹8.5 lakh crore provides multi-year revenue visibility.', 'seg'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. Drivers: initiation values vs this build's assumptions.
const oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OLD = { iu: [6.5, 6.8, 6.9], econvM: [7.2, 7.4, 7.4], econvG: [15, 14, 10], egreenG: [8, 26, 20], mpM: [16.5, 16.8, 16.8] };
const S = k => AS.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA, Screener basis (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to shareholders (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Energy-Conv. revenue growth (%)', OLD.econvG, S('econv').growth],
    ['Energy-Green revenue growth (%)', OLD.egreenG, S('egreen').growth],
    ['I&U EBITDA margin (%)', OLD.iu, S('iu').marginPct],
    ['Energy-Conv. EBITDA margin (%)', OLD.econvM, S('econv').marginPct],
    ['M&P EBITDA margin (%)', OLD.mpM, S('mp').marginPct],
  ],
};
const chgPct = (i) => (ne[i] / oe[i] - 1) * 100;

const pe = V.blend.methods.find(m => m.role === 'primary') || V.blend.methods[0];
const pec = V.blend.methods.find(m => m.key === 'pecons');
const stk = AS.sotpParts.stakes, disc = AS.sotpParts.discount / 100;
const stakePs = k => stk[k].sharesHeldCr * stk[k].close30Sep * (1 - disc) / sh;
const stakes = ['LTM', 'LTTS', 'LTF'].reduce((s, k) => s + stakePs(k), 0);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'LT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record orders and a PAT beat, but project margins slip again; estimates broadly unchanged, HOLD retained',
  verdict: `A beat on revenue and profit, a miss on margin. Revenue moves up ~2% and margins down; FY27-28E EPS barely change (${chgPct(0) >= 0 ? '+' : ''}${r1(chgPct(0))}% / ${r1(chgPct(1))}%) and the target stays ₹${n0(V.tp)} as richer subsidiary prices offset a lower core value. At ₹${n0(M.price.last)}, ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+16% YoY), ${r1((act.rev / cons.rev - 1) * 100)}% above consensus and ${r1((act.rev / est.rev - 1) * 100)}% above our path: Energy-Conventional +29%, Energy-Green +43% as Gulf solar material arrived, Manufacturing +34%. Infrastructure, the largest segment, grew only 6% (H1 +2%).`,
    `Margins went the other way. Company EBITDA margin 8.7% (10.0% a year ago; consensus 9.5%); the Projects & Manufacturing margin was ~${r1(ppmEb / ppmRev * 100)}% (H1 ~7.0%) against the unchanged ~7.8% FY27 guidance, with Infrastructure −50 bp and Energy-Conventional −80 bp YoY.`,
    `PAT to shareholders ₹${n0(act.pat)} cr (+33% YoY) beat consensus (₹4,342 cr) by ${r1((act.pat / cons.pat - 1) * 100)}% and our path by ${r1((act.pat / est.pat - 1) * 100)}%, but the quality is lower: other income was ₹${n0(act.oi)} cr (+67% YoY) and the tax rate fell to 23%.`,
    'Orders: record inflow ₹1.48 lakh cr (+28%; 63% international), order book ₹8.54 lakh cr (+28%), net working capital a record-low 1.7% of revenue. Guidance (orders and revenue +10-12%, P&M margin ~7.8%) kept.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms both halves of our initiation call. Execution and order intake are strong: Energy and Manufacturing are running well ahead of the 10-12% group guidance, the order book is 2.8x trailing revenue and working capital has never been lower. But the project margin, the variable that decides L&T\'s earnings, is not improving: the Projects & Manufacturing margin was about 7.0% in each of Q1 and Q2, against the ~7.8% management still guides for FY27, and the growth is coming from lower-margin Middle East energy work.',
    'Management\'s explanations are credible but not new: West Asia logistics and insurance costs on solar jobs that it expects customers to largely compensate, and water and effluent jobs that dilute Infrastructure (it puts the drag at 40-50 bp; call summaries). We therefore raise revenue (Energy-Conventional +20% in FY27E from +15%, Energy-Green +18% from +8%, Manufacturing +20% from +14%) and cut margins (Infrastructure 6.2% from 6.5%, Energy-Conventional 6.9% from 7.2% in FY27E; Manufacturing up to 17.0%). Other income goes to ₹8,800 cr for FY27E on the H1 run-rate. Net: FY27E revenue +2%, EBITDA and PAT roughly unchanged.',
    'Valuation is unchanged in method: core business on the initiation\'s core P/E, plus the three listed subsidiaries at market less 20%. Marking the stakes to the 28-Oct closes adds about ₹28/share (LTTS +27% since 30-Sep, LTIMindtree +1%, L&T Finance −7%) and offsets a slightly lower core value from the margin cuts. The stock rose 3.7% on 28-Oct to ₹3,801, leaving 13% upside: still HOLD; a BUY needs evidence that the P&M margin is heading to 7.8%.',
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `Core P/E + listed stakes at market less 20%; = ${pe.mult}x consolidated Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['  of which listed stakes', 'LTIMindtree ₹4,104, LTTS ₹4,088, L&T Finance ₹246.5 (28-Oct closes), less 20%', Math.round(stakes)],
      ['Consolidated P/E (cross-check)', `${pec ? pec.mult : ''}x Sep-28E EPS`, pec ? Math.round(pec.value) : null],
    ].filter(r => r[2] != null),
    text: `We keep the method, the 20% holding discount and the core multiple derived at initiation (L&T's own core forward P/E median adjusted for the capital-goods sector move); only the earnings and the stake prices change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 28-Oct-2026 close of ₹${n0(M.price.last)} (₹3,665 on 27-Oct, before the results).`,
    scen: [['Bear', SC.bear.tp, 'P&M margin stays ~7%, Middle East orders slow, core P/E de-rates'], ['Base', V.tp, 'SOTP on Sep-28E; P&M margin recovers slowly'], ['Bull', SC.bull.tp, 'Margin back to ~7.8%+, domestic capex cycle broadens, subsidiaries re-rate']],
  },
  risks: [
    'Project margins: West Asia cost escalation not recovered from clients; further cost overruns in legacy water and hydrocarbon jobs.',
    'Concentration in the Middle East (54% of the order book international): geopolitical disruption to logistics, payments or execution.',
    'Domestic infrastructure ordering (I&U inflow −13% YoY) and government payment cycles; working capital could rise from the record-low 1.7%.',
    'Subsidiary prices: about a fifth of the SOTP value (₹907 of ₹4,310 a share) is the three listed stakes at market (LTTS, LTIMindtree, L&T Finance).',
    'New ventures (data centres, semiconductors, electronics) need capital and lose money while they scale.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results, press release and presentation (as reported on results day), summaries of the 27-Oct-2026 earnings call, results-day news, the pre-results consensus and the 28-Oct closing prices (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} op ${Math.round(est.op)} (${r1(mg(est))}%) pat ${Math.round(est.pat)} vs act ${act.pat}; stakes ₹${r1(stakes)}/sh; EPS chg ${[0, 1, 2].map(i => r1(chgPct(i))).join('/')}`);
