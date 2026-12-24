// HONAUT Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 board meeting; results filed
// 15:36 IST, after the close). Writes data/raw/HONAUT/research/updates/Q2FY27.json, read by public/update.html. New
// estimates, target and scenarios come from data/models/HONAUT.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js HONAUT && node tools/authoring/HONAUT.update-Q2FY27.js && node src/model.js HONAUT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HONAUT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HONAUT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`HONAUT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 28-Oct-2026). HAIL holds no earnings call and publishes no presentation or press
// release with its quarterly results; the exchange filing is the only primary source. No results-day news or broker
// note could be collected (web search unavailable during this run): consensus is not shown.
const SRC = {
  bse: { t: 'HAIL, outcome of board meeting and unaudited results for Q2/H1FY27 (BSE/NSE filing, 27-Oct-2026 15:36 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/37ef7e0c-302d-41ad-8507-ac8456810240.pdf' },
  ar: { t: 'HAIL Annual Report FY2025-26 (Chairman\'s and MD\'s letters, MD&A), filed 07-Jul-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/1922c03a-e863-42a0-94af-9ac27aad33a8.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily price series (27-Oct ₹31,520; 28-Oct ₹30,595)', url: 'https://www.screener.in/company/HONAUT/' },
};

// Q2FY27 actual (₹ cr, from the filing's ₹ million). EBITDA = revenue less materials, purchases, inventory change,
// employee cost and other expenses (excludes other income, as Screener does).
const act = { rev: 1223.9, ebitda: 155.0, oi: 42.0, dep: 14.5, int: 1.7, pbt: 180.8, pat: 133.7, eps: 151.17, gm: (12239 - 5939 - 1609 + 250) / 12239 * 100 };
const q1 = { rev: 1204.4, ebitda: 172.5, oi: 46.4, pbt: 203.1, pat: 150.7, eps: 170.45, gm: (12044 - 5849 - 1314 + 56) / 12044 * 100 };
const q2fy26 = { rev: 1149.4, ebitda: 131.6, oi: 44.2, pbt: 160.7, pat: 119.5, eps: 135.13, gm: (11494 - 5573 - 1341 - 318) / 11494 * 100 };
// GAM's Q2 estimate = the path implied by the initiation: FY27E revenue ₹5,104 cr less Q1 actual ₹1,204 cr leaves
// ₹3,900 cr for Q2-Q4, +11.5% on Q2-Q4FY26 (₹3,499 cr); applied to Q2FY26. EBITDA margin 14.0% (FY27E); other income
// 4.9% on opening net cash ₹3,696 cr / 4 + ₹0.5 cr; depreciation ₹14 cr, finance cost ₹3 cr (FY27E / 4); tax 25.9%.
const g = (5104 - 1204.4) / (4681.9 - 1183.1);
const est = { rev: 1149.4 * g };
est.ebitda = est.rev * 0.14; est.oi = 3696 * 0.049 / 4 + 0.5; est.pbt = est.ebitda + est.oi - 14 - 3; est.pat = est.pbt * (1 - 0.259); est.eps = est.pat / 0.8842;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: FY27E revenue ₹5,104 cr less Q1 actual leaves +11.5% YoY for Q2-Q4; EBITDA margin 14.0%; other income 4.9% on ₹3,696 cr opening cash; tax 25.9%. Gross margin = revenue less materials, purchases and inventory change. No consensus collected (HAIL is thinly covered; no results-day poll found).',
  src: [SRC.bse, SRC.scr],
};

// Operating metrics. HAIL reports one segment and no quarterly geography split; the page's two tables carry the
// P&L lines (QoQ / YoY, reported) and the revenue trend instead.
const ops = {
  verticals: [
    ['Revenue from operations', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
    ['Gross profit', pc(act.rev * act.gm, q1.rev * q1.gm), pc(act.rev * act.gm, q2fy26.rev * q2fy26.gm)],
    ['Employee cost', pc(227.2, 232.8), pc(227.2, 201.6)],
    ['Other expenses', pc(111.9, 88.4), pc(111.9, 93.0)],
    ['EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
    ['Other income', pc(act.oi, q1.oi), pc(act.oi, q2fy26.oi)],
    ['PAT', pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
  ],
  geos: [
    ['Revenue Q3FY26 (₹1,169 cr)', 1.7, 7.1],
    ['Revenue Q4FY26 (₹1,181 cr)', 1.0, 6.0],
    ['Revenue Q1FY27 (₹1,204 cr)', 1.9, 1.8],
    ['Revenue Q2FY27 (₹1,224 cr)', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
    ['Revenue H1FY27 (₹2,428 cr)', null, pc(2428.3, 2332.5)],
  ],
  kpis: [
    ['Gross margin (%)', r1(act.gm).toFixed(1), r1(q1.gm).toFixed(1), `+${Math.round((act.gm - q2fy26.gm) * 100)} bp YoY: no repeat of the FY25-26 legacy-project losses`],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `H1 ${r1((act.ebitda + q1.ebitda) / 2428.3 * 100).toFixed(1)}%; +${Math.round((mg(act) - mg(q2fy26)) * 100)} bp YoY`],
    ['Employee cost (% of revenue)', r1(227.2 / act.rev * 100).toFixed(1), r1(232.8 / q1.rev * 100).toFixed(1), '+12.7% YoY against revenue +6.5%'],
    ['Other expenses (% of revenue)', r1(111.9 / act.rev * 100).toFixed(1), r1(88.4 / q1.rev * 100).toFixed(1), '₹112 cr, +27% QoQ, +20% YoY; not explained in the filing'],
    ['Effective tax rate (%)', r1(47.1 / act.pbt * 100).toFixed(1), r1(52.4 / q1.pbt * 100).toFixed(1), 'Includes ₹10 cr deferred tax'],
    ['Cash and bank deposits (₹ cr)', '3,821', '3,806 (Mar)', 'After the ₹97 cr FY26 dividend paid in H1; ~14% of market value'],
    ['H1 operating cash flow (₹ cr)', '43', '242 (H1FY26)', 'Other assets +₹138 cr, provisions and other liabilities (₹58 cr) in working capital'],
    ['Share price reaction (₹)', '30,595', '31,520', 'Close 28-Oct vs 27-Oct: (2.9%); (8.6%) since our 30-Sep initiation'],
  ],
  src: [SRC.bse, SRC.scr],
};

const quotes = [
  ['Board of Directors, HAIL (results filing, 27-Oct-2026)', 'The Company has only one segment viz. "Automation & Control Systems" as per Indian Accounting Standard (Ind AS) - 108 Operating Segment requirement. [No call, presentation or commentary accompanied the results.]', 'bse'],
  ['Chairman, HAIL (Annual Report FY26, before the quarter)', 'The company maintains its growth trajectory of targeting 2x GDP growth while balancing profit rate along with its portfolio mix.', 'ar'],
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
    ['Revenue growth (%)', [9.0, 11.0, 11.0], [6.0, 11.0, 11.0]],
    ['Domestic revenue growth (%)', [10, 12, 12], [7, 12, 12]],
    ['Export revenue growth (%)', [7, 9, 9], [4, 9, 9]],
    ['EBITDA margin (%)', [14.0, 14.5, 14.8], [13.7, 14.3, 14.7]],
  ],
};
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const px = M.price.last, upside = r1(V.upside), tpChg = r1((V.tp / prev.tp - 1) * 100);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'HONAUT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Gross margin holds above 40%, but growth and opex disappoint again. FY27E EPS cut 4%; BUY retained on a lower target',
  verdict: `A miss: revenue ${Math.abs(pc(act.rev, est.rev))}% and PAT ${Math.abs(pc(act.pat, est.pat))}% below our path. We cut FY27-29E EPS by ${Math.abs(epsChg[2])}-${Math.abs(epsChg[0])}% and the target by ${Math.abs(tpChg)}% to ₹${n0(V.tp)}; at ₹${n0(px)} the stock offers ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +${pc(act.rev, q2fy26.rev)}% YoY and +${pc(act.rev, q1.rev)}% QoQ: better than Q1's +1.8% but well short of the ~11.5% our FY27E needed. H1 growth is ${pc(2428.3, 2332.5)}%; revenue has sat at ₹1,150-1,225 cr for six quarters.`,
    `The good news is gross margin: ${r1(act.gm)}% (Q1 ${r1(q1.gm).toFixed(1)}%, Q2FY26 ${r1(q2fy26.gm).toFixed(1)}%). The legacy-project losses behind the FY25-26 margin slide have not come back, the core of our initiation thesis.`,
    `The bad news is opex: other expenses +20% YoY and staff cost +13% took EBITDA margin to ${r1(mg(act))}% (our 14.0%; Q1 14.3%). EBITDA ₹${n0(act.ebitda)} cr (+${pc(act.ebitda, q2fy26.ebitda)}% YoY); PAT ₹${n0(act.pat)} cr (+${pc(act.pat, q2fy26.pat)}% YoY, ${pc(act.pat, est.pat)}% vs our ₹${n0(est.pat)} cr).`,
    `We cut FY27E revenue growth to 6% (from 9%) and EBITDA margin by 30 bp to 13.7%; FY28-29E margins by 20 bp / 10 bp. The 66x Sep-28E P/E is unchanged. The stock fell 2.9% on the day and is 8.6% below our initiation price.`,
  ],
  results, ops, quotes,
  view: [
    'Our BUY rested on two things: margins recovering as the loss-making legacy contracts roll off, and growth returning towards 11% as the ₹3,514 cr order book converts. Q2 confirms the first at the gross level (gross margin above 40% for two quarters, against 37% a year ago) and contradicts the second for now: H1 growth of 4.1% is less than half our FY27E.',
    `The EBITDA miss came below gross profit. Other expenses rose to ₹112 cr (9.1% of revenue, 7.3% in Q1) and employee cost to 18.6% of revenue. HAIL gives no commentary, so we cannot say how much is one-off (project provisions sit in other expenses, as do corporate allocations from Honeywell); we assume part of it persists. FY27E EBITDA margin 13.7% implies ~13.9% in H2, below H2FY26's 14.3%.`,
    `Revenue: we assume H2 +8% YoY, giving FY27E ₹${n0(F.sales[0])} cr (+6.0%). Without a geography split we scale domestic to +7% and exports to +4%; FY28-29E line growth is unchanged (domestic +12%, exports +9%) from the lower base. EPS falls ${Math.abs(epsChg[0])}% / ${Math.abs(epsChg[1])}% / ${Math.abs(epsChg[2])}% for FY27-29E. Cash (₹3,821 cr, ~${Math.round(3821 / (px * 0.8842) * 100)}% of market value) earns ~₹180 cr a year and cushions PAT.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${n0(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 66x Sep-28E EPS, derived at initiation from HAIL's own one-year-forward P/E history and the peers' move (HONAUT.ctx.js). We roll nothing forward: four weeks on, only the earnings change, and one quarter's opex does not change the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${tpChg}%), ${Math.round(upside)}% above the 28-Oct-2026 close of ₹${n0(px)}. The gap to the price is wide and has widened: at ₹${n0(px)} the stock trades at ~${Math.round(px / ne[1])}x FY28E EPS against 66x in our target. As at initiation, the DCF (₹${n0(dcf.value)}) sits well below the P/E value: the target relies on HAIL keeping its historical premium. Pre-results broker targets on file (JM Financial ₹44,000, May-2026) are below ours; no post-results target was collected.`,
    scen: [['Bear', SC.bear.tp, '54.5x: execution stays slow, cost overruns recur, exports stall'], ['Base', V.tp, '66x Sep-28E'], ['Bull', SC.bull.tp, '77x: gross margin ~40% sticks, opex normalises, orders convert at 14%+']],
  },
  risks: [
    'Growth: H1 revenue +4.1%; if the order book keeps converting slowly, FY27E +6% is at risk too.',
    'Opex: other expenses and staff cost keep growing faster than revenue; Honeywell corporate allocations rise.',
    'Project execution: a return of the onerous-contract provisions of FY25-26 would undo the gross-margin gains.',
    'Parent decisions: Honeywell places export work and engineering services on "global merits"; related-party pricing.',
    'Valuation: 66x is a premium multiple; a de-rating of MNC automation names would hurt more than earnings.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results filing (BSE/NSE), the FY26 Annual Report, and the 28-Oct closing price (Screener.in daily series). HAIL held no earnings call and issued no press release or presentation. No consensus or results-day broker notes are included.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HONAUT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);
