// Patanjali Foods Q2FY27 results update (dated 16-Nov-2026, the trading day after the Saturday 14-Nov-2026 results).
// Writes data/raw/PATANJALI/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/PATANJALI.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js PATANJALI && node tools/authoring/PATANJALI.update-Q2FY27.js && node src/model.js PATANJALI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PATANJALI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PATANJALI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`PATANJALI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 16-Nov-2026 close).
const SRC = {
  filing: { t: 'Patanjali Foods, outcome of board meeting: unaudited standalone and consolidated results for the quarter ended 30-Sep-2026 and press release (Annexure II), filed with BSE/NSE 14-Nov-2026', url: 'https://www.bseindia.com/corporates/ann.html' },
  call: { t: 'Patanjali Foods Q2FY27 earnings call, 14-Nov-2026 (as summarised by Sovrenn, 14-Nov-2026 17:35 IST, and Cofacto Research/CompoundingAI, 14-Nov-2026; transcript filed later)', url: 'https://www.sovrenn.com/concall-summary/patanjali-foods/patanjali-foods-q2-fy27-concall-demand-strengthening-outlook' },
  cai: { t: 'CompoundingAI, Patanjali Foods Q2 FY27 earnings call summary, 14-Nov-2026', url: 'https://compoundingai.in/market-news/patanjali-q2-fy27-earnings-call' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price (16-Nov-2026 close ₹400.70)', url: 'https://www.screener.in/company/PATANJALI/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the quarterly path in the initiation (assumptions as of 30-Sep-2026):
// edible oils revenue flat on Q1 (₹8,505 cr, "Q2 flat on Q1") at a 4.0% EBITDA margin (management's FY27 "a little
// below 4%" before the Q3 duty-cut hit we had placed in Q3); FMCG = the rest of FY27E spread evenly:
// (₹12,485 cr - Q1 ₹2,938 cr) / 3 = ₹3,182 cr at (₹1,153 cr - Q1 ₹190 cr) / ₹9,547 cr = 10.1%; wind ₹12 cr at
// ₹3 cr; inter-segment -₹117 cr (Q1); unallocated cost ₹75 cr (FY27E ₹300 cr / 4). Below EBITDA: other income
// ₹7.5 cr, finance cost ₹42.5 cr, D&A ₹53 cr (FY27E / 4 and Q1), tax 25.5%.
const est = { eoRev: 8504.72, eoM: 4.0, fmRev: (12485 - 2937.75) / 3, fmM: 10.1 };
est.rev = est.eoRev + est.fmRev + 12 - 117;
est.eoE = est.eoRev * est.eoM / 100; est.fmE = est.fmRev * est.fmM / 100;
est.ebitda = est.eoE + est.fmE + 3 - 75;
est.pbt = est.ebitda + 7.5 - 42.5 - 53; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
// Actuals (consolidated, ₹ cr). EBITDA = Screener/operating basis (company: operating EBITDA ₹425.63 cr, 3.76%).
const act = { rev: 11322.58, eoRev: 8532.25, fmRev: 2923.48, ebitda: 425.63, eoE: 256.22, fmE: 221.33, pbt: 409.02, pat: 419.77, eps: 3.86 };
act.patAdj = act.pat - 115.3; act.epsAdj = act.patAdj / sh; // before the ₹115 cr earlier-year tax credit
const q1 = { rev: 11337.45, eoRev: 8504.72, fmRev: 2937.75, ebitda: 543, eoE: 8504.72 * 0.0522, fmE: 2937.75 * 0.0645, pbt: 453.22, pat: 335.73, eps: 3.09 };
q1.patAdj = q1.pat; q1.epsAdj = q1.eps;
const q2fy26 = { rev: 9798.84, eoRev: 6971.64, fmRev: 2892.27, ebitda: 552, pbt: 505.09, pat: 516.70, eps: 4.75 };
q2fy26.patAdj = q2fy26.pbt * (1 - 0.255); q2fy26.epsAdj = q2fy26.patAdj / sh;
const m = (a, b) => a / b * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Edible oils revenue (₹ cr)', a: act.eoRev, e: est.eoRev, c: null, y: q2fy26.eoRev, q: q1.eoRev, f: 'n0' },
    { k: 'FMCG revenue (₹ cr)', a: act.fmRev, e: est.fmRev, c: null, y: q2fy26.fmRev, q: q1.fmRev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: m(act.ebitda, act.rev), e: m(est.ebitda, est.rev), c: null, y: m(q2fy26.ebitda, q2fy26.rev), q: m(q1.ebitda, q1.rev), f: 'pct', bp: true },
    { k: 'Edible oils EBITDA margin (%)', a: m(act.eoE, act.eoRev), e: est.eoM, c: null, y: null, q: 5.22, f: 'pct', bp: true },
    { k: 'FMCG EBITDA margin (%)', a: m(act.fmE, act.fmRev), e: est.fmM, c: null, y: null, q: 6.45, f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT before tax credits (₹ cr)', a: act.patAdj, e: est.pat, c: null, y: q2fy26.patAdj, q: q1.patAdj, f: 'n0' },
    { k: 'EPS before tax credits (₹)', a: act.epsAdj, e: est.eps, c: null, y: q2fy26.epsAdj, q: q1.epsAdj, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: edible oils flat on Q1 at a 4.0% EBITDA margin; FMCG = the rest of FY27E spread evenly (₹${n0(est.fmRev)} cr at 10.1%); unallocated cost ₹75 cr; 25.5% tax. No pre-results consensus found. EBITDA is the operating figure (the company's total-income basis is ₹510 cr). Reported Q2FY27 PAT includes a ₹115 cr tax credit for earlier years (final pre-CIRP refund); Q2FY26 reported PAT (₹517 cr) also had a tax credit, shown before it at a 25.5% rate. Q2FY26 segment EBITDA was not disclosed on the same basis (segment results: edible oils 3.0%, FMCG 11.8% of revenue).`,
  src: [SRC.filing, SRC.scr],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "CC"):
// here the left table is the reported segments and the right the FMCG business lines; both show plain QoQ/YoY growth.
const ops = {
  verticals: [
    ['Edible oils (segment, gross)', 0.3, 22.4],
    ['FMCG (segment)', -0.5, 1.1],
    ['Oil palm plantation (₹742 cr)', null, null],
    ['Total revenue from operations', -0.1, 15.6],
  ],
  geos: [
    ['Biscuits (₹638 cr)', r1((638.31 / (1198.45 - 638.31) - 1) * 100), 27.7],
    ['Home & personal care (₹714 cr)', r1((713.88 / (1343.04 - 713.88) - 1) * 100), 11.1],
    ['  of which dental (₹378 cr)', r1((378.15 / (703.57 - 378.15) - 1) * 100), 4.6],
    ['  of which skin care (₹188 cr)', r1((187.50 / (352.32 - 187.50) - 1) * 100), 25.6],
    ['Textured soya, Nutrela (₹186 cr)', r1((185.56 / (345.11 - 185.56) - 1) * 100), 16.4],
    ['Staples (₹839 cr)', r1((838.84 / (1949.06 - 838.84) - 1) * 100), null],
    ['Ghee (₹306 cr)', r1((306.34 / (525.42 - 306.34) - 1) * 100), null],
  ],
  kpis: [
    ['Edible oils EBITDA margin (%)', '3.00', '5.22', 'Whole impact of the 24-Sep duty cut (crude palm/soy 16.5% to 11%) booked in Q2'],
    ['FMCG EBITDA margin (%)', '7.57', '6.45', 'Q2FY26 segment result margin 11.8%; FMCG = 45% of segment EBITDA'],
    ['Biscuits EBITDA margin (%)', '11.91', '15.35', 'Q2FY26 9.79%; wheat, milk and sugar firm; volume 54,833 t (Q1 49,000 t)'],
    ['Gross margin (%)', '12.62', '–', 'A&P ~1.35% of revenue (festive campaigns)'],
    ['Edible oil volume (lakh t)', '~5.0', '~5.4', 'H1 10.39 lakh t, +10.5% YoY (call)'],
    ['Oil palm area (hectares)', '1,27,265', '–', '~34% in prime-yielding phase; 6.63 lakh ha allocated'],
    ['Other income (₹ cr)', '84', '4', 'Not itemised; unallocable items turned to net income of ₹18 cr (Q1 ₹93 cr expense)'],
    ['Finance cost (₹ cr)', '49', '41', 'Working-capital borrowing for oil imports'],
    ['Tax (₹ cr)', '(11)', '117', 'Current ₹119 cr less ₹115 cr earlier-year credit and ₹14 cr deferred credit'],
  ],
  src: [SRC.filing, SRC.call],
};

const quotes = [
  ['Sanjeev Asthana, CEO', 'The quarter also saw a shift in festive demand, with Navratri commencing in October this year compared to September last year, while Pitru Paksha during September deferred some festive-led purchases influencing the timing of festive-led demand and revenue across the quarters.', 'filing'],
  ['Sanjeev Asthana, CEO', 'With the recent festive season and the upcoming wedding season, we expect growth momentum to continue.', 'filing'],
  ['Management (press release)', 'The Government reduced the effective import duty on crude palm and crude soybean oil to 11.0% from 16.5%, and on crude sunflower oil to 5.5% from 16.5%, effective 24 September 2026.', 'filing'],
  ['Management, Q&A (call summary)', 'Any impact from duty changes is tracked daily and accounted for in the same quarter.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));
const paraphrase = [
  'Call (paraphrased, Sovrenn/CompoundingAI summaries): staples prices were cut deliberately and ethnic-food prices raised; foods margin ~2.4% (staples 1.9%, ethnic foods 3.2%, which the CEO called unsatisfactory); improvement expected over the next two quarters. HPC ~15% growth for FY27 with a stronger H2 (CFO). Q2 included the final instalment of the tax refund on pre-CIRP losses; no further major refunds expected (CFO).',
];

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.eps, ne = F.pat.map(p => p / sh);
const lineM = k => { const l = require(path.join(RD, 'assumptions.json')).fmcgBuild.lines.find(x => x.key === k); return l.margin; };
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
    ['FMCG revenue growth (%)', [11.6, 10.9, 10.7], [10.6, 10.9, 10.7]],
    ['FMCG EBITDA margin (%)', [9.2, 10.5, 11.3], [8.2, 10.1, 11.2]],
    ['Foods EBITDA margin (%)', [3, 5, 6], lineM('food')],
    ['Edible oils EBITDA margin (%)', [3.5, 3.3, 3.5], [3.5, 3.3, 3.5]],
    ['Effective tax rate (%)', [25.5, 25.5, 25.5], [18.3, 25.5, 25.5]],
  ],
};

const pe = V.blend.methods.find(x => x.key === 'pe'), ev = V.blend.methods.find(x => x.key === 'ev'), dcf = V.blend.methods.find(x => x.key === 'dcf');
const up = V.upside;
const out = {
  symbol: 'PATANJALI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-14', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'FMCG stalls on the festive shift and edible oils absorb the duty cut; estimates trimmed, BUY retained',
  verdict: `A miss: EBITDA ₹426 cr (3.8% margin) was 28% below our ₹${n0(est.ebitda)} cr path; reported PAT ₹420 cr was flattered by a ₹115 cr tax credit. We cut FY28E EPS by ${Math.abs(r1((ne[1] / oe[1] - 1) * 100))}% and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${r1(M.price.last)} the stock offers ${Math.round(up)}% upside: BUY, at the edge of the band.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+15.6% YoY, flat QoQ) was 2% below our path: edible oils ₹8,532 cr (+22.4% YoY, price-led) met it, but FMCG ₹2,923 cr grew only 1.1% YoY as Navratri moved into October and staples prices were cut deliberately (staples ₹839 cr vs ₹1,110 cr in Q1).`,
    'EBITDA ₹426 cr, margin 3.76% (Q1 4.8%, Q2FY26 5.6%). Edible-oil margin fell to 3.0% from 5.2% as the whole 24-Sep duty-cut impact was booked in the quarter; FMCG margin 7.6% (Q1 6.5%, but ~12% a year ago). Biscuits (+27.7%, 11.9% margin) and skin care (+25.6%) were the bright spots; dental grew only 4.6%.',
    `PAT ₹420 cr (-18.8% YoY) includes a ₹115 cr earlier-year tax credit and ₹84 cr of other income (Q1 ₹4 cr). Before the credit PAT was ~₹${n0(act.patAdj)} cr (EPS ₹${act.epsAdj.toFixed(2)}) vs our ₹${n0(est.pat)} cr.`,
    `What changed: foods stay barely profitable for longer (FY27E foods margin 3% to 1%, FY28E 5% to 4%) and FMCG margin is 100 bp lower in FY27E. Edible oils unchanged: the duty-cut hit we had placed in Q3 was taken in Q2. The 32.5x Sep-28E P/E is unchanged; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes: quotes.concat(paraphrase.map(t => ({ who: 'GAM summary of the call', text: t, src: SRC.call.t }))),
  view: [
    'The initiation case rests on FMCG (a quarter of revenue, close to half of segment EBITDA) compounding while edible oils earn a 3-4% margin. Q2 tested the first leg: FMCG revenue was flat YoY and its margin was 420 bp below a year ago. Part of that is timing (festive buying moved into Q3, A&P was spent in September for October sales), part is the foods business (staples, ghee, ethnic foods) where margins remain near zero after the pulses markdown and input inflation.',
    'Edible oils behaved as we expected over the year, only earlier: management booked the duty-cut inventory effect in Q2, so H1 margin is 4.1% and H2 needs only ~2.8-3.0% to reach our unchanged 3.5% for FY27E. Volumes (+10.5% in H1) are ahead of the 3-5% guidance, and lower duties should help volumes in H2.',
    `We now model FMCG revenue +10.6% in FY27E (H2 +6% YoY on a festive-heavy Q3) at an 8.2% EBITDA margin (H2 ~9.3%), and 10.1% / 11.2% in FY28-29E as foods recover to 4% / 5.5%. Biscuits growth is raised to 22% (H1 +27.5%) at a lower 13% margin. Other income (₹95 cr) and a lower FY27E tax rate (₹115 cr credit) lift reported FY27E PAT by ${r1((F.pat[0] / old.pat[0] - 1) * 100)}%, but these do not recur: FY28E EPS falls ${Math.abs(r1((ne[1] / oe[1] - 1) * 100))}%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (32.5x Sep-28E EPS: Patanjali's median forward P/E since 2021 times the FMCG sector de-rating, set at initiation); nothing in the quarter changes that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(up)}% above the 16-Nov-2026 close of ₹${r1(M.price.last)}: BUY under the house rule, but only 2 pp above the HOLD band. The stock fell 4.8% on 16-Nov from ₹421 on 13-Nov. The EV/EBITDA and DCF cross-checks remain well below the P/E value, as at initiation.`,
    scen: [['Bear', SC.bear.tp, '26.5x: duty cuts and falling oil prices squeeze edible oils to ~2.5%, staples stay loss-making, HPC slows to ~10%'], ['Base', V.tp, '32.5x Sep-28E'], ['Bull', SC.bull.tp, '37.5x: edible-oil margin near 4-5% as plantations mature, foods recover to ~8%, HPC 15%+']],
  },
  risks: [
    'FMCG recovery: Q3 must show the festive shift; another flat quarter would point to share loss rather than timing.',
    'Foods margins: staples, ghee and ethnic foods near break-even; input costs (wheat, milk, sugar) are firm.',
    'Edible-oil prices and duties: further duty changes are booked in the quarter they happen; inventory swings move margins by 100-200 bp.',
    'Related-party dealings with the Patanjali group and Patanjali-brand controversies.',
    'Earnings quality: Q2 profit relied on a tax credit and higher other income; finance cost is rising with working capital.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 14-Nov-2026 results filing and press release, the 14-Nov-2026 earnings call (as summarised the same day), and the 16-Nov closing price (Screener.in daily series). No pre-results consensus or post-results broker target was found by that date.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PATANJALI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs adj ${Math.round(act.patAdj)}`);
