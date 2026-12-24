// Emmvee Photovoltaic Power Q2FY27 results update (dated 15-Oct-2026, the trading day after the results and
// presentation filed on the evening of 14-Oct-2026; the earnings call was held at 16:00 IST on 15-Oct-2026, after the close).
// Writes data/raw/EMMVEE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/EMMVEE.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js EMMVEE && node tools/authoring/EMMVEE.update-Q2FY27.js && node src/model.js EMMVEE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EMMVEE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EMMVEE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-15';
if (M.meta.asOf !== DATE) throw new Error(`EMMVEE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
const ab = v => Math.abs(v);

// Sources (all public by the end of 15-Oct-2026).
const SRC = {
  ppt: { t: 'Emmvee Q2 and H1 FY2027 investor presentation (consolidated P&L, production, order book, balance sheet, cash flow), filed with BSE/NSE 14-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=101db260-4a66-4957-8e53-b0278a88bade.pdf' },
  call: { t: 'Emmvee Q2FY27 earnings call, 15-Oct-2026 16:00 IST (hosted by Raadhi Capital; audio recording on the company website; quotes checked against the transcript filed with BSE/NSE later)', url: 'https://emmveepv.com/eppl-audio-recordings-q2fy27.mp3' },
  mercom: { t: 'Mercom India, 15-Oct-2026: "Emmvee Advances 6 GW Solar Manufacturing Expansion as Q2 Profit Rises 61%"', url: 'https://mercomindia.com/emmvee-advances-6-gw-solar-manufacturing-expansion-as-q2-profit-rises-61' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit = EBITDA before other income) and daily price series (15-Oct-2026 close ₹282.10; 14-Oct ₹299.40)', url: 'https://www.screener.in/company/EMMVEE/consolidated/' },
};

// Q2FY27 actual vs the quarter implied by the initiation. The initiation had FY27E revenue of ₹6,900 cr and operating
// EBITDA of ₹2,346 cr (34%) and framed Q2 as "whether quarterly EBITDA stays near ₹550-600 cr". GAM's Q2 estimate =
// the rest of FY27E after Q1 (revenue ₹1,555.5 cr, EBITDA ₹548.1 cr) spread evenly over Q2-Q4; other income a third
// of the remaining FY27E ₹50 cr; finance cost and depreciation at Q1's level (the initiation had IREDA interest
// capitalised and the new module line depreciating only from Dec-2026); tax 20%. Actuals from the presentation
// (₹ mn / 10); EPS from Screener (Q2FY26 EPS is on the pre-IPO share count).
const ini = { rev: 6899.8, ebitda: 2345.9, oi: 50 };
const q1 = { rev: 1555.5, ebitda: 548.1, oi: 16.5, int: 11.1, dep: 83.9, pbt: 469.6, pat: 380.3, eps: 5.49 };
const est = { rev: (ini.rev - q1.rev) / 3, ebitda: (ini.ebitda - q1.ebitda) / 3, oi: (ini.oi - q1.oi) / 3, int: q1.int, dep: q1.dep };
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.8; est.eps = est.pat / sh;
const act = { rev: 1576.4, ebitda: 556.9, oi: 2.5, int: 9.5, dep: 84.6, pbt: 465.3, pat: 382.0, eps: 5.52 };
const ly = { rev: 1131.0, ebitda: 399.4, oi: 18.4, int: 55.2, dep: 70.9, pbt: 291.7, pat: 237.9, eps: 4.01 };
const mg = x => x.ebitda / x.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n1' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: ly.int, q: q1.int, f: 'n1' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2', note: 'Q2FY26 on pre-IPO shares' },
  ],
  note: `GAM est. = the quarter implied by the initiation: FY27E revenue (₹6,900 cr) and operating EBITDA (₹2,346 cr) less Q1, spread evenly over Q2-Q4; other income a third of the remaining FY27E; finance cost and depreciation at Q1's level; tax 20%. No numeric pre-results consensus was found. Q2FY26 EPS is on the pre-IPO share count (IPO Nov-2025), so EPS grew less than PAT (+${pc(act.pat, ly.pat)}%).`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticalsHead: 'Output, orders and revenue', geosHead: 'Profit and costs', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Module production (952 MW)', pc(952, 970), pc(952, 682)],
    ['Cell production (513 MW)', pc(513, 454), pc(513, 319)],
    ['Order book (10,404 MW)', pc(10404, 9914), null],
    ['Revenue (₹1,576 cr)', pc(act.rev, q1.rev), pc(act.rev, ly.rev)],
    ['H1 revenue (₹3,132 cr)', null, pc(3131.9, 2158.8)],
  ],
  geos: [
    ['Gross profit (₹669 cr; 42.5% of revenue)', pc(669.2, 677.3), pc(669.2, 536.2)],
    ['Other expenses (₹79 cr)', pc(79.4, 95.9), pc(79.4, 104.2)],
    ['Operating EBITDA (₹557 cr)', pc(act.ebitda, q1.ebitda), pc(act.ebitda, ly.ebitda)],
    ['Finance cost (₹9.5 cr)', pc(act.int, q1.int), pc(act.int, ly.int)],
    ['PAT (₹382 cr)', pc(act.pat, q1.pat), pc(act.pat, ly.pat)],
  ],
  kpis: [
    ['Module utilisation, effective (%)', '44', '45', 'Flat for a year; management now guides 45-60% (~60-65% the practical maximum)'],
    ['Cell utilisation, effective (%)', '89', '83', 'G12R cells added to ALMM List-II; ~90% expected in Q3-Q4'],
    ['Order book (GW) / new orders (GW)', '10.4 / ~1.5', '9.9', '~70% DCR; 5-5.5 GW to deliver in 12-15 months; Q2 inflow a record, mostly IPPs'],
    ['DCR share of sales', '>50%', '>50%', 'Module sales ~25% retail and KUSUM (spot), ~75% C&I and utility'],
    ['Largest customer / top 5 (% of revenue)', '44 / 71', '28 / 55', 'FY26: 19 / 53; sales against advances or LCs (management)'],
    ['Net debt / equity (x)', '0.12', '−0.06 (Mar-26)', 'H1 capex ~₹1,112 cr; ₹828 cr drawn on the IREDA loan'],
    ['Operating cash flow, H1 (₹ cr)', '~410', '121 (H1FY26)', 'Creditor days down from 64 (FY26) to 25 (H1)'],
    ['Inventory (₹ cr)', '~1,884', '1,711 (Mar-26)', 'Of which finished goods ~₹860 cr'],
    ['FY27 EBITDA guidance (₹ cr)', '2,200-2,400', '~2,400', 'Management: "upper part" achievable; H1 ₹1,105 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Manjunatha D. V., Chairman and MD', 'We expect the commissioning of the module manufacturing facility by December, followed by cell manufacturing facility by March 2027.', 'call'],
  ['Suhas Donthi Manjunatha, President and CEO', 'Our performance remained stable sequentially, with revenues and EBITDA broadly in line with the previous quarter.', 'call'],
  ['Management, Q&A', 'I think considering the first two quarters of half-yearly projection that we have of INR1,100 crores, we can definitely achieve the upper part of the guidance.', 'call'],
  ['Management, Q&A', 'So, with that, keeping in mind, our utilizations will be broadly in the range of 45% to 60%.', 'call'],
  ['Management, Q&A', 'With the value addition and other things, definitely the prices will going to be little less, but margin can be maintained.', 'call'],
  ['Management, Q&A', 'Once the module line is commissioned, a portion of the interest will be recognized in March quarter and full amount will begin to be recognized from first quarter of next year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t.split(' (')[0] }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const o = init.estimates, oe = o.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const IA = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const bl = (A, y) => A.businessLines[y].pv / 1000;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: o.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: o.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: o.ebitda.map((v, i) => v / o.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: o.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', IA.segments[0].growth, M.forecast.F.salesGrowth.map(r1)],
    ['Modules and cells (₹ thousand cr)', F.years.map(y => bl(IA, y)), F.years.map(y => bl(JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')), y))],
    ['Modules sold, approx. (GW)', [4.4, 7.5, 9.0], [4.2, 7.2, 8.6]],
    ['Other income (₹ cr)', IA.otherIncome, F.otherIncome],
    ['Finance cost (₹ cr)', IA.interest, F.interest],
  ],
};

const S = V.sotp, op = S.parts[0], nc = S.parts[1];
const fzp = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'EMMVEE.json'), 'utf8')).forecast.dcf.sotp.parts;
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100)), tpChg = r1((V.tp / prev.tp - 1) * 100);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const impl = r1((M.price.last * sh - nc.metric) / op.metric); // EV/EBITDA the price implies on Sep-28E
const h2 = { rev: F.sales[0] - 3131.9, ebitda: F.ebitda[0] - 1105.0 };
const fx = v => `${v > 0 ? '+' : '−'}${ab(v)}%`;
const out = {
  symbol: 'EMMVEE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-14', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Output stalls, margin holds at 35%; growth now waits for the new lines. Target ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `A revenue miss on our path, a small EBITDA miss: revenue ₹${n0(act.rev)} cr was ${ab(pc(act.rev, est.rev))}% below our implied quarter, operating EBITDA ₹${n0(act.ebitda)} cr ${ab(pc(act.ebitda, est.ebitda))}% below and PAT ₹${n0(act.pat)} cr ${ab(pc(act.pat, est.pat))}% below. We cut FY27-29E EPS by ${ab(epsChg[0])}% / ${ab(epsChg[1])}% / ${ab(epsChg[2])}% and the target ${ab(tpChg)}% to ₹${n0(V.tp)}; at ₹${r1(M.price.last).toFixed(2)} the downside is ${ab(Math.round(V.upside))}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, ly.rev)}% YoY, +${pc(act.rev, q1.rev)}% QoQ) against our ₹${n0(est.rev)} cr, and below Q4FY26's ₹1,739 cr for a second quarter. Module output was flat at 952 MW (44% utilisation, where it has been for a year); cells rose 13% to 513 MW (89%). EBITDA ₹${n0(act.ebitda)} cr sits at the bottom of the ₹550-600 cr a quarter we said FY27 needed.`,
    `Margin held: operating EBITDA margin ${r1(mg(act))}% (our ${r1(mg(est))}%; Q1 ${r1(mg(q1))}%) although gross margin slipped to 42.5% (Q1 43.5%), because other expenses fell 17% QoQ (open-access renewable power, a forex gain, automation). PAT ₹${n0(act.pat)} cr (+${pc(act.pat, ly.pat)}% YoY) with finance cost at ₹9.5 cr (IREDA interest capitalised) and other income down to ₹2.5 cr.`,
    'Order book 10.4 GW after a record ~1.5 GW of new orders, ~70% DCR, with 5-5.5 GW due in 12-15 months. The largest customer was 44% of revenue (Q1 28%, FY26 19%). H1 capex ~₹1,112 cr took net debt/equity to 0.12x; H1 operating cash flow ~₹410 cr.',
    `What changed: management now speaks of module utilisation of 45-60% rather than a climb, and keeps the ~₹2,400 cr FY27 EBITDA target (the "upper part" of ₹2,200-2,400 cr). We cut FY27-28E revenue ${ab(pc(F.sales[0], o.sales[0]))}% and lift FY27-28E margins 100 bp; method and 5.5x EV/EBITDA unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation said Emmvee earns an unusually high, DCR-driven margin that fades as India's cell supply grows, and that the price already paid for more growth than the new lines can deliver. Q2 supports the first half of that: margin ${r1(mg(act))}% with over half of sales DCR and cells at 89%. What did not come is volume. Revenue has run at ~₹1,550-1,580 cr for two quarters, below Q4FY26, because the 10.3 GW of module lines produce ~1 GW a quarter; growth now waits for the 6 GW module line (December) and cell line (March).`,
    `We cut FY27E revenue to ₹${n0(F.sales[0])} cr (${pc(F.sales[0], o.sales[0])}%): H2 ₹${n0(h2.rev)} cr, ~₹1,600 cr in Q3 and ~₹1,850 cr in Q4 as the new module line starts. FY28E ₹${n0(F.sales[1])} cr (${pc(F.sales[1], o.sales[1])}%) assumes ~7.2 GW sold from 16.3 GW of module capacity (was ~7.5 GW), at the 44% utilisation the existing lines have held. Margins: FY27E 35% gives EBITDA ₹${n0(F.ebitda[0])} cr, below management's ~₹2,400 cr (H2 would need ₹1,295 cr; we have ₹${n0(h2.ebitda)} cr). FY28E 31% (was 30%), as the DCR-heavy order book is priced at today's spreads; FY29E 27% unchanged: a peer's ~₹17/W DCR quote for next year and management's "a little less" on prices point to the fade we assumed.`,
    `Below EBITDA, other income is lower (FY27E ₹30 cr, was ₹50 cr) and finance cost too (₹55 cr, was ₹70 cr) until the IREDA interest is expensed from Q4. FY29E EPS falls most (${fx(epsChg[2])}): lower revenue on the same depreciation. Things to watch: one customer at 44% of revenue, inventory of ~₹1,884 cr with creditor days down from 64 to 25, and ~₹2,900 cr of FY27E capex still to spend in H2.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `5.5x Sep-28E EBITDA ₹${n0(op.metric)} cr (was ₹${n0(fzp[0].metric)} cr)`, Math.round(op.perShare)],
      ['Less: net debt', `Sep-27E net debt (model) ₹${n0(-nc.metric)} cr (was ₹${n0(-fzp[1].metric)} cr)`, Math.round(nc.perShare)],
      ['Target price', 'Rounded to ₹10', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 5.5x one-year-forward EV/EBITDA (Emmvee's own median since listing, 6.2x, adjusted for the peers' move; set at initiation) on Sep-28E EBITDA, less Sep-27E net debt; nothing is rolled forward. Sep-28E EBITDA is ${ab(pc(op.metric, fzp[0].metric))}% lower, so the target falls ${ab(tpChg)}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${ab(Math.round(V.upside))}% below the 15-Oct-2026 close of ₹${M.price.last.toFixed(2)}. The price implies ~${impl}x Sep-28E EBITDA. The stock fell 5.8% on 15-Oct from ₹299.40 and is ${ab(pc(M.price.last, prev.price))}% below the ₹${prev.price} at initiation. The P/E cross-check (₹${n0(pe.value)}) is close to the target; the DCF (₹${n0(dcf.value)}) is far below it, as it fades the margin to 15%.`,
    scen: [['Bear', SC.bear.tp, '5x: rival ALMM-II cell lines erase the DCR premium, the new lines ramp slowly, module use stays ~44% (margin ~22-26%)'], ['Base', V.tp, '5.5x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '6x (own median): new lines fill fast, DCR spreads hold at today\'s level (margin ~30-34% in FY28-29E)']],
  },
  risks: [
    'Upside risk: the DCR premium lasts longer than we assume (ALMM List-II for cells has applied since June 2026, with net-metering and open-access projects exempt only if commissioned by 31-Dec-2026; C&I, rooftop and KUSUM demand turning DCR), keeping margins near 35% in FY28-29E.',
    'Upside risk: a faster ramp of the 6 GW lines (equipment arriving in November) and module utilisation near 60%; state capital subsidies (25% on the earlier cell project) are not in our numbers.',
    'Pricing: a peer has quoted DCR modules at ~₹17/W for next-year supply; rival cell capacity could compress spreads faster than our fade.',
    'Customer concentration: the largest customer took 44% of Q2 revenue (top five 71%).',
    'Execution and balance sheet: ₹5,500 cr project with ~₹3,300 cr of IREDA debt; interest and depreciation step up from Q4FY27; ₹5,000-5,500 cr ingot-wafer plan subject to ALMM-III timing.',
  ],
  estimates,
  keyFinNote: 'FY26 EPS (Screener) is on year-end shares after the Nov-2025 IPO (reported basic EPS ₹17.2) and FY26 DPS omits the ₹1 a share FY26 dividend; estimates on 69.3 cr shares.',
  asOfNote: 'Written with information public by the end of 15-Oct-2026: the 14-Oct-2026 results and investor presentation, the earnings call held at 16:00 IST on 15-Oct-2026 (after the close; we cite the call, whose transcript was filed later), results-day news, and the 15-Oct-2026 closing price (Screener.in daily series). No numeric pre-results consensus was found. Later events are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`EMMVEE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}; implied ${impl}x`);
