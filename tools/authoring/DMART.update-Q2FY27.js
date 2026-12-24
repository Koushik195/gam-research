// DMart (Avenue Supermarts) Q2FY27 results update (dated 12-Oct-2026, the trading day after the Saturday 10-Oct-2026
// results). Writes data/raw/DMART/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/DMART.json; old estimates are the initiation's (history.json). Modelled on
// TCS.update-Q2FY27.js. Usage: node src/model.js DMART && node tools/authoring/DMART.update-Q2FY27.js && node src/model.js DMART
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DMART', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DMART.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-12';
if (M.meta.asOf !== DATE) throw new Error(`DMART model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 12-Oct-2026). DMart does not hold a quarterly earnings call (it holds an annual
// analyst meet); the results came with a press release on Saturday 10-Oct-2026.
const SRC = {
  bu: { t: 'DMart Q2FY27 business update (standalone revenue, stores), 3-Oct-2026, as reported by Goodreturns', url: 'https://www.goodreturns.in/news/dmart-q2-business-update-revenue-jumps-18-4-to-rs-19-206-crore-store-count-rises-to-518-1539023.html' },
  pr: { t: 'Avenue Supermarts Q2FY27 results and press release, 10-Oct-2026, as reported by Outlook Business (10-Oct-2026, 18:15 IST)', url: 'https://www.outlookbusiness.com/corporate/d-mart-q2-results-profit-rises-85-to-743-cr' },
  gr: { t: 'Goodreturns, 10-Oct-2026 17:24 IST (standalone and consolidated detail, area, LFL)', url: 'https://www.goodreturns.in/news/dmart-q2fy27-results-revenue-jumps-18-4-yoy-net-profit-rises-7-6-to-rs-804-crore-margins-slip-1540585.html' },
  dsij: { t: 'DSIJ, 12-Oct-2026 (H1 figures, wage-inflation remark)', url: 'https://insights.dsij.in/dsijarticledetail/dmart-q2-results-profit-rises-9-to-rs-743-crore-id022-59944' },
  bt: { t: 'Business Today, 12-Oct-2026 10:13 IST (broker targets and comments after the results)', url: 'https://www.businesstoday.in/markets/stocks/story/dmart-shares-tank-4-rs-3214-or-rs-5000-bernstein-jpmorgan-hsbc-goldman-sachs-targets-560924-2026-10-12' },
  gr2: { t: 'Goodreturns, 12-Oct-2026 11:55 IST (broker targets: JPMorgan, Jefferies, UBS, Citi, CLSA)', url: 'https://www.goodreturns.in/news/dmart-share-price-falls-4-after-q2-results-profit-rises-just-8-despite-18-revenue-growth-should-1540751.html' },
  scr: { t: 'Screener.in quarterly results (consolidated and standalone; EBITDA = operating profit) and daily closes', url: 'https://www.screener.in/company/DMART/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's stated path (assumptions at 30-Sep-2026): consolidated revenue grows at
// the FY27E rate (+15.03%) on Q2FY26 (Rs16,676 cr); EBITDA margin = Q2FY26 margin (7.28%) moved by the FY27E-vs-FY26
// change (7.53% vs 7.54%); depreciation, finance cost and other income = (FY27E - Q1FY27 actual) / 3
// (Rs1,247 cr less 288; Rs250 cr less 54; Rs80 cr less 26); tax 27%; minorities nil; 65.19 cr shares.
const q2fy26 = { rev: 16676, ebitda: 1214, pat: 685, eps: 10.53, st: 16219, stE: 1230 };
const q1 = { rev: 18795, ebitda: 1499, pat: 860, eps: 13.19, st: 18343, stE: 1527 };
const act = { rev: 19644, ebitda: 1393, pat: 743, eps: 11.40, st: 19206, stE: 1403, dep: 318, int: 64, oi: 14 };
const mgFY26 = (1299 + 1214 + 1463 + 1211) / (16360 + 16676 + 18101 + 17684) * 100;
const est = { rev: q2fy26.rev * 1.150278 };
est.ebitda = est.rev * (q2fy26.ebitda / q2fy26.rev * 100 + (7.5325 - mgFY26)) / 100;
est.dep = (1247 - 288) / 3; est.int = (250 - 54) / 3; est.oi = (80 - 26) / 3;
est.pat = (est.ebitda - est.dep - est.int + est.oi) * 0.73; est.eps = est.pat / sh;
est.st = q2fy26.st * 1.153; // standalone growth in the initiation build (FY27E +15.3%)
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Standalone revenue (₹ cr)', a: act.st, e: est.st, c: null, y: q2fy26.st, q: q1.st, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Standalone EBITDA margin (%)', a: act.stE / act.st * 100, e: 7.6, c: null, y: q2fy26.stE / q2fy26.st * 100, q: q1.stE / q1.st * 100, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: revenue +15.0% YoY (FY27E rate), EBITDA margin ${r1(mg(est) * 100) / 100}% (Q2FY26 margin, moved by the FY27E change), depreciation / finance cost / other income = FY27E less Q1, spread over three quarters, tax 27%. Standalone margin estimate: Q2FY26 7.6% held flat (FY27E 7.8% vs FY26 7.85%). No pre-results consensus found in public sources by the update date.`,
  src: [SRC.pr, SRC.gr, SRC.scr],
};

// Ops tables: the page's column headers are TCS's (constant-currency growth); here they carry reported ₹ growth / store data.
const ops = {
  verticals: [
    ['Consolidated revenue (₹19,644 cr)', 4.5, 17.8],
    ['Standalone (DMart stores) revenue (₹19,206 cr)', 4.7, 18.4],
    ['Subsidiaries revenue, mainly DMart Ready (₹438 cr)', -3.1, -4.2],
    ['Standalone EBITDA (₹1,403 cr)', -8.1, 14.1],
    ['Consolidated PAT (₹743 cr)', -13.6, 8.5],
  ],
  geos: [
    ['Stores (518)', 3.0, 19.9],
    ['Retail business area (21.4 mn sq ft)', 3.4, 19.6],
    ['Revenue per avg. sq ft, standalone', 2.7, -0.1],
    ['LFL growth, stores 2 yrs+ (9.5%)', null, null],
  ],
  kpis: [
    ['Tables above', 'Growth in ₹', 'Stores / area', 'Columns read QoQ / YoY reported growth (%), not constant currency. Revenue per sq ft on the average of opening and closing area (GAM calculation)'],
    ['LFL growth, stores 2 years and older (%)', '9.5', '5.5', 'Q2FY26: 6.8% per the Q2FY27 release (our initiation table showed 5.6%)'],
    ['Stores added in the quarter', '15', '3', '18 in H1 vs our FY27E 75: openings stay back-ended (58 of FY26\'s 85 came in Q4)'],
    ['Retail business area (mn sq ft)', '21.4', '20.7', 'One Navi Mumbai store shut for reconstruction'],
    ['Standalone EBITDA margin (%)', '7.3', '8.3', 'Q2FY26 7.6%; H1FY27 7.8% (H1FY26 7.9%)'],
    ['Consolidated EBITDA margin (%)', '7.1', '8.0', 'Q2FY26 7.3%; subsidiaries\' EBITDA (₹10 cr) loss (Q1: (₹28 cr))'],
    ['Finance cost (₹ cr)', '64', '54', 'Q2FY26 ₹35 cr: leases and commercial paper funding the store build'],
    ['PAT margin (%)', '3.8', '4.6', 'Q2FY26 4.1%; tax rate 27.5%'],
  ],
  src: [SRC.bu, SRC.pr, SRC.gr, SRC.scr],
};

const quotes = [
  ['Anshul Asawa, MD & CEO', 'Two years and older DMart stores grew 9.5 per cent during Q2 FY27 as compared to 6.8 per cent in Q2 FY26.', 'pr'],
  ['Avenue Supermarts, results statement', 'PAT margin stood at 3.8 per cent in Q2FY27 as compared to 4.1 per cent in Q2FY26.', 'pr'],
  ['Systematix (results note, Hold, TP ₹3,520)', 'However, this did not translate into a commensurate improvement in overall profitability', 'bt'],
  ['Jefferies (results note, Hold)', 'We cut EPS by 2-3 per cent, revise PT lower to Rs 4,000.', 'bt'],
  ['CLSA (Outperform, TP ₹5,723)', 'The strong LFL growth demonstrates that DMart\'s value proposition continues to resonate with consumers', 'bt'],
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
    ['Revenue per eff. sq ft growth (%)', [-2.5, 1, 1.5], [-1.5, 1.5, 1.5]],
    ['Standalone EBITDA margin (%)', [7.8, 7.9, 8.0], [7.7, 7.8, 7.9]],
    ['Subsidiaries revenue growth (%)', [5, 8, 10], [1, 8, 10]],
    ['Finance cost (₹ cr)', [250, 300, 340], [270, 320, 360]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((F.pat[i] / old.pat[i] - 1) * 100);
const out = {
  symbol: 'DMART', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-10', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Footfall is back (LFL 9.5%); wages eat the margin. Estimates broadly unchanged; the price fall makes it a BUY',
  verdict: `Revenue beat; EBITDA and PAT in line, with a lower margin. We raise revenue ~1% and trim FY27E EPS by ${Math.abs(ch(0))}% (FY28-29E broadly unchanged); target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock has fallen 11% since our initiation: at ₹${n0(M.price.last)} it offers ${Math.round(V.upside)}% upside, so the house rule moves us to BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+17.8% YoY, +4.5% QoQ), 2.4% above our path. Stores two years and older grew 9.5% (Q1: 5.5%), and standalone revenue per sq ft stopped falling (−0.1% YoY vs −3% in Q1).`,
    `EBITDA ₹${n0(act.ebitda)} cr was in line, but the margin fell to 7.1% (Q2FY26 7.3%; standalone 7.3% vs 7.6%). Management blames entry-level wage inflation. Interest (₹64 cr) and depreciation (₹318 cr) kept rising, so PAT ₹${n0(act.pat)} cr (+8.5%) was ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below our ₹${n0(est.pat)} cr, and EPS fell 14% QoQ.`,
    '15 stores opened (518 in total, 21.4 mn sq ft); with 18 in H1, our 75 for FY27E needs a heavy H2, as in FY26. DMart Ready continues to shrink: subsidiaries\' revenue −4% YoY.',
    `What changed: revenue up (per-sq-ft decline cut to −1.5% for FY27E), standalone margin down 10 bp a year, finance cost up. The 61.5x Sep-28E P/E is unchanged; the stock fell 4.3% on 12-Oct to a 52-week low, and the house rule (upside ≥15%) moves us from HOLD to BUY.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the main worry of our initiation, that quick commerce and capacity constraints were eroding store productivity: same-store growth jumped from 5.5% to 9.5% and revenue per sq ft held flat YoY despite 19% more area. What it did not do is lift profits. DMart again passed savings to customers and absorbed higher wages, so a 9.5% LFL produced only 14% EBITDA growth on 20% more space.',
    `Margins are the debate. Standalone EBITDA margin was 7.3% in Q2 (7.6%) and 7.8% in H1 (7.9%). Wage costs (the new wage code and entry-level pay) look structural, not a one-quarter blip, and management's stated priority is price, not margin. We cut the standalone margin to 7.7 / 7.8 / 7.9% for FY27-29E (10 bp lower each year); consolidated EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% in FY27E.`,
    `Revenue: H1 standalone revenue was ₹37,550 cr (+16.8%). We now assume ~16% growth in H2 (our initiation path implied ~12%), giving FY27E consolidated revenue of ₹${n0(F.sales[0])} cr (+16.1%). We keep 75 / 85 / 95 store additions. Higher finance cost (₹270 / 320 / 360 cr) and lower other income offset the revenue gain, so EPS is down ${Math.abs(ch(0))}% in FY27E and ${Math.abs(ch(1))}% / ${Math.abs(ch(2))}% in FY28-29E.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (61.5x Sep-28E P/E: DMart's forward-P/E median since 2021, de-rated by the retail sector's 30% de-rating). The quarter changes earnings slightly, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 12-Oct-2026 close of ₹${n0(M.price.last)} (down 4.3% on the day, from ₹3,516.80). The rating change is driven by price, not by a better view: our target is nearly unchanged. Post-results street targets ran from ₹3,214 (PL Capital) to ₹5,723 (CLSA); ours sits in the upper middle. The DCF (₹${n0(dcf.value)}) remains far below the price: the stock needs decades of ~15% growth, which is why we keep it as a cross-check only.`,
    scen: [['Bear', SC.bear.tp, '56x (25th-percentile forward P/E de-rated, re-derived at 12-Oct; was 55.5x): quick commerce takes metro baskets, LFL 3-4%, ~60 stores a year'], ['Base', V.tp, '61.5x Sep-28E'], ['Bull', SC.bull.tp, '88.5x: no sector de-rating, 90-100 stores a year, LFL 9-10%']],
  },
  risks: [
    'Wage inflation and new-store overheads keep the standalone margin below 7.8% for longer.',
    'Quick commerce takes small and mid-sized baskets in metros; the Q2 LFL rebound proves temporary.',
    'Store openings: H1 added only 18 of our 75; land and approval delays could push openings into FY28.',
    'Rising borrowings and leases (finance cost doubling YoY) as DMart funds owned stores.',
    `Valuation: at ${Math.round(M.price.last / ne[1])}x FY28E EPS even a modest further sector de-rating would cut the target.`,
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 12-Oct-2026: the 3-Oct-2026 business update, the 10-Oct-2026 results and press release, results-day news and broker reactions published on 12-Oct, and the 12-Oct closing price (Screener.in daily series). DMart holds no quarterly earnings call.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DMART Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}%`);
