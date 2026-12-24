// Thangamayil Jewellery Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results; the board
// meeting ran 11:00-13:55 IST, so the results came out during market hours on 4-Nov). March year-end (FY27 = Apr-2026 to
// Mar-2027), so Jul-Sep 2026 is Q2FY27. Writes data/raw/THANGAMAYL/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/THANGAMAYL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js THANGAMAYL && node tools/authoring/THANGAMAYL.update-Q2FY27.js && node src/model.js THANGAMAYL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'THANGAMAYL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'THANGAMAYL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`THANGAMAYL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pch = (a, b) => r1((a / b - 1) * 100);
// Price: NSE close on 5-Nov-2026 (bhavcopy, EQ series). The engine's series is weekly (last point 30-Oct, ₹4,455), so the
// update uses the exchange close. 4-Nov (results day) close ₹4,285.90, 3-Nov ₹4,532.90.
const PX = 4335.5, PXDATE = '2026-11-05', PX4 = 4285.9, PX3 = 4532.9;
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 5-Nov-2026). No earnings call was held or transcript filed by the update date, and no
// pre-results consensus or broker preview was found; management's view is its written "performance highlights" in the filing.
const SRC = {
  filing: { t: 'Thangamayil Jewellery, board-meeting outcome and unaudited standalone results for Q2 and H1 FY27, with balance sheet, cash flow, performance highlights and KPI annexure, filed with BSE/NSE 4-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a860ed72-43be-4519-b23c-2b136528fb67.pdf' },
  mb: { t: 'Multibagg, "Thangamayil Q2 profit stays flat as retail margins compress", 5-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/thangamayil-q2-profit-margins-announcement-cmw38lf3m00372hmnflg9wgvz' },
  scr: { t: 'Screener.in quarterly results (standalone; revenue includes other operating income, EBITDA excludes it from costs)', url: 'https://www.screener.in/company/THANGAMAYL/' },
  nse: { t: 'NSE bhavcopy closing prices, 3-, 4- and 5-Nov-2026 (EQ series)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261105_F_0000.csv.zip' },
};

// GAM's implied Q2 estimate = the initiation's stated path (assumptions at 30-Sep-2026): FY27E revenue ₹10,845 cr less Q1
// actual (₹2,666 cr) less H2FY27E, where H2 = H2FY26 revenue (₹2,406 + ₹2,839 cr) x 1.10 (realisation held at the H2FY26
// level, as the initiation states, and grams +10%, the FY27E gram growth). EBITDA at the FY27E margin (5.5%); other income,
// interest and depreciation a quarter of FY27E (₹12, ₹84 and ₹47 cr); tax 25.5%. Gold grams: Q2FY26 1,513 kg x 1.10.
const est = { rev: init.estimates.sales[0] - 2666.38 - (2406 + 2839) * 1.10, kg: 1513 * 1.10, int: 84 / 4 };
est.ebitda = est.rev * 0.055; est.pat = (est.ebitda + 12 / 4 - est.int - 47.1 / 4) * (1 - 0.255); est.eps = est.pat / sh;
// Actuals from the filing (₹ lakh / 100). Revenue = net sales + other operating income (Screener basis); EBITDA = revenue less
// material, inventory change, employee, advertising and other expenses. Inventory gains: company, "realized inventory profit".
const act = { rev: 2387.64, kg: 1500, ebitda: 114.38, gain: 28.54, int: 22.23, pat: 59.45, eps: 19.13 };
const q1 = { rev: 2666.38, kg: 1620, ebitda: 144.66, gain: 59.27 - 28.54, int: 17.69, pat: 85.09, eps: 27.38 };
const ly = { rev: 1710.90, kg: 1513, ebitda: 105.65, gain: null, int: 16.20, pat: 58.51, eps: 18.82 };
const mg = o => o.ebitda / o.rev * 100, ug = o => (o.gain == null ? null : o.ebitda - o.gain);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Gold ornaments sold (kg)', a: act.kg, e: est.kg, c: null, y: ly.kg, q: q1.kg, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: 5.5, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA before inventory gains (₹ cr)', a: ug(act), e: null, c: null, y: null, q: ug(q1), f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: ly.int, q: q1.int, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: FY27E revenue less Q1 actual less H2FY27E (H2FY26 x 1.10: realisation at the H2FY26 level, grams +10%), at the FY27E EBITDA margin of 5.5%; interest, depreciation and other income a quarter of FY27E; tax 25.5%. Inventory gains are the company's "realized inventory profit" on gold and silver (Q2 ₹28.5 cr, Q1 ₹30.7 cr; not disclosed for Q2FY26). No pre-results consensus or broker preview was found.`,
  src: [SRC.filing, SRC.scr, SRC.mb],
};

// Operating metrics from the KPI annexure (₹ cr, kg, carats). Gold realisation = gold jewellery sales / gold kg.
const K = { // [Q2FY27, Q1FY27, Q2FY26]
  retail: [2303, 2517, 1636], gold: [2119, 2273, 1501], nongold: [184, 244, 135], whole: [78, 145, 69], gp: [221, 247, 184],
  ebitda: [act.ebitda, q1.ebitda, ly.ebitda], kg: [1500, 1620, 1513], ag: [4049, 5727, 5636], ct: [5296, 4987, 4184],
};
K.real = K.gold.map((g, i) => g / K.kg[i] * 1e4); // ₹/g = ₹ cr x 1e7 / (kg x 1e3)
const row = (label, a) => [label, pch(a[0], a[1]), pch(a[0], a[2])];
const ops = {
  verticalsHead: 'Sales and profit lines, Q2FY27', geosHead: 'Volumes and gold realisation, Q2FY27', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [row(`Retail sales (₹${n0(K.retail[0])} cr)`, K.retail), row(`Gold jewellery (₹${n0(K.gold[0])} cr)`, K.gold), row(`Silver, diamonds, other (₹${K.nongold[0]} cr)`, K.nongold),
    row(`Wholesale (₹${K.whole[0]} cr)`, K.whole), row(`Gross profit (₹${K.gp[0]} cr)`, K.gp), row(`EBITDA (₹${n0(act.ebitda)} cr)`, K.ebitda)],
  geos: [row(`Gold ornaments (${n0(K.kg[0])} kg)`, K.kg), row(`Gold realisation (₹${n0(K.real[0])}/g)`, K.real), row(`Silver products (${n0(K.ag[0])} kg)`, K.ag), row(`Diamond products (${n0(K.ct[0])} ct)`, K.ct)],
  kpis: [
    ['Gross margin, % of retail sales', '9.60', '9.81', 'Q2FY26: 11.25% (-165 bp YoY); includes the inventory gains'],
    ['Inventory gains in gross profit (₹ cr)', '28.5', '30.7', '12.9% of Q2 gross profit; H1 ₹59.3 cr'],
    ['EBITDA margin before inventory gains (% of revenue)', r1(ug(act) / act.rev * 100).toFixed(1), r1(ug(q1) / q1.rev * 100).toFixed(1), `Reported ${r1(mg(act)).toFixed(1)}% (Q1 ${r1(mg(q1)).toFixed(1)}%); GAM calculation`],
    ['Same-store sales growth, H1FY27 (%)', '35.9', '–', 'H1FY26: 10.3%; mostly price (H1 gold realisation +47%)'],
    ['Hedge cover at 30-Sep-2026', 'gold 95%, silver 49%', '–', 'Half the silver stock was exposed to October\'s ~30% fall'],
    ['New stores', '4 (H1, Chennai)', '–', 'Four more due by Mar-2027'],
    ['Inventory (₹ cr)', '3,698', '–', 'Mar-26: ₹2,954 cr; annualised turnover 2.86x (Q1 3.20x)'],
    ['Borrowings incl. gold metal loans (₹ cr)', '1,415', '–', 'Mar-26: ₹826 cr; gold loans down ~₹100 cr; H1 operating cash flow -₹542 cr'],
    ['Interest cover (x)', '5.14', '8.18', 'Q2FY26: 6.52x'],
  ],
  src: [SRC.filing],
};
// Management's written commentary in the filing ("performance highlights"); no call was held by the update date.
const quotes = [
  ['The uncertainty caused by West Asia war resulted in the Gold & silver price wide fluctuations and also resulted in drop in Expatriations remittances in the areas we operate in the parts of Tamilnadu.'],
  ['For the second quarter ended 30/09/2026, the inventory profit realization impact was at Rs.28.54 Crs. It accounts for 12.90% on gross profit reported for the quarter.'],
  ['The current fall in gold / silver prices from 4690 US$ in late September 2026 to 3909 US$ for gold and for silver 71.15US$ to 49.50 US$ as on 30th October 2026 ... the company believes that the pent-up demand may come back in the second half of FY 26-27 subject to softening of other head winds constraints.'],
  ['The hedging on gold as on 30/09/2026 was at 95% and silver at 49%.'],
  ['The Company newly opened 4 new outlets in the Chennai metro city as part of expansion in the first half and likely to open another four outlets by March 2027.'],
].map(([text]) => ({ who: 'Management, performance highlights', text, src: SRC.filing.t.split(',')[0] + ', Q2FY27 results filing, 4-Nov-2026' }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const kgPath = g => { let k = 6554; return g.map(x => Math.round(k *= 1 + x / 100)); };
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
    ['Gold grams growth (%)', [10, 14, 14], A.build.gramGrowth],
    ['Gold sold (kg)', kgPath([10, 14, 14]), kgPath(A.build.gramGrowth)],
    ['Realisation per gram, growth (%)', [16, 6, 4.5], A.build.realisationGrowth],
    ['Finance cost (₹ cr)', [84, 100, 114], F.interest],
  ],
};
const chg = i => Math.round((ne[i] / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(upside), since = Math.round((PX / prev.price - 1) * 100), xSep = r1(PX / pe.metric);
const out = {
  symbol: 'THANGAMAYL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: PX, priceDate: PXDATE,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Sales up 40% on price alone; gold volumes fell and PAT was flat. EPS cut 13-18%, SELL retained',
  verdict: `Revenue on our path, profit well short: EBITDA ₹${n0(act.ebitda)} cr vs our ₹${n0(est.ebitda)} cr and PAT ₹${r1(act.pat)} cr vs ₹${n0(est.pat)} cr, with ₹28.5 cr of inventory gains still inside. We cut FY27-29E EPS by ${-chg(0)}% / ${-chg(1)}% / ${-chg(2)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${PX.toLocaleString('en-IN')} the stock is ${-up}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pch(act.rev, ly.rev)}% YoY, ${pch(act.rev, q1.rev)}% QoQ), in line with our ₹${n0(est.rev)} cr, but all of it price: gold sold 1,500 kg (-1% YoY, -7% QoQ) at ₹${n0(K.real[0])}/g (+${pch(K.real[0], K.real[2])}% YoY); silver volume -28%, diamonds +27%. H1 same-store sales grew 35.9% while H1 realisation rose ~47%, so like-for-like grams fell ~7%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, a ${r1(mg(act))}% margin (our 5.5%; ${r1(mg(ly))}% a year ago): retail gross margin 9.60% (-165 bp YoY). Before the ₹28.5 cr inventory gain the margin was ${r1(ug(act) / act.rev * 100)}%. Finance cost +${pch(act.int, ly.int)}% YoY; PAT ₹${r1(act.pat)} cr, flat YoY and ${-pch(act.pat, est.pat)}% below our path.`,
    'The balance sheet carried the growth: inventory +₹744 cr in H1, borrowings ₹1,415 cr (₹826 cr at Mar-26), operating cash flow -₹542 cr. Four Chennai stores opened in H1, four more are due by Mar-2027. Gold fell 17% and silver 30% between late September and 30-Oct (company): the inventory gains stop, and half the silver stock was unhedged.',
    `What changed: EBITDA margin -70 bp in FY27E and -50 / -40 bp in FY28-29E, FY27E grams +7% (was +10%), finance cost +₹6 cr a year. Method and multiple (13x Sep-28E P/E) unchanged. The stock is down ${-since}% since our initiation but still trades at ${xSep}x our Sep-28E EPS.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation argued that FY26's margin was a gold-rally year, not the new normal. Q2 supports that: revenue grew 40% but grams did not, the retail gross margin fell 165 bp, and before inventory gains EBITDA was ${r1(ug(act) / act.rev * 100)}% of revenue (Q1 ${r1(ug(q1) / q1.rev * 100)}%). Profit was flat on 40% more sales because the gains shrank and interest rose with the stock build.`,
    `Revenue: we keep H2 realisation near the H2FY26 level (~₹12,900/g; the October fall takes gold back close to it) and assume H2 grams +9% on eight new Chennai stores and some return of deferred demand, as management hopes. FY27E revenue ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr). For FY28E we hold the per-gram level of the initiation (realisation +4.5%, was +6%, off a higher FY27 average) and trim grams to +13%: revenue -${Math.round((1 - F.sales[1] / old.sales[1]) * 100)}%.`,
    `Margins and cost: H2FY27E EBITDA margin 4.5% (festive leverage, no inventory gains, some loss risk on unhedged silver), so FY27E ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was 5.5%); FY28-29E ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}% (was 5.7% / 5.8%), a little above the ~5.1% of FY23-25, the years without a gold rally. Finance cost ₹${F.interest.map(n0).join(' / ')} cr. Net: EPS -${-chg(0)}% / -${-chg(1)}% / -${-chg(2)}%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 13x P/E on Sep-28E EPS, set at initiation from Thangamayil's own one-year-forward P/E median since Apr-2021 (18.3x) times the jewellery-and-retail peers' move against their five-year medians (0.709). Five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${-up}% below the 5-Nov-2026 close of ₹${PX.toLocaleString('en-IN')} (NSE). The stock fell ${-pch(PX4, PX3)}% on 4-Nov, when the results came out during market hours, and rose ${pch(PX, PX4)}% on 5-Nov. Even on the post-break window that we showed as a sensitivity at initiation (23x), the value would be ~₹${n0(Math.round(23 * pe.metric / 5) * 5)}, still well below the price.`,
    scen: [['Bear', SC.bear.tp, '10x: gold keeps falling (inventory losses), volumes stay weak, margin ~4.5%'], ['Base', V.tp, '13x Sep-28E'], ['Bull', SC.bull.tp, '18.5x (no sector de-rating): deferred demand returns, Chennai ramps, margin ~5.6-5.8%']],
  },
  risks: [
    'Upside risk to our SELL: gold resumes its rise (inventory gains, higher tickets) or the market keeps paying ~30x for a one-state jeweller.',
    'Upside: lower prices release the pent-up demand management expects in H2, and the Chennai stores ramp faster than we assume.',
    'Downside: Q3 inventory losses on unhedged silver (51% at 30-Sep) and a lower realisation per gram; weaker Gulf remittances in its markets.',
    'Balance sheet: stock-funded expansion lifted borrowings ~₹590 cr in H1; interest cover fell to 5.1x from 8.2x.',
    'Governance: the CFO, a relative of promoter directors, was also made whole-time director on 4-Nov (subject to shareholder approval).',
  ],
  estimates,
  keyFinNote: 'Per-share check: 3.108 cr shares (equity capital ₹31.08 cr at ₹10, unchanged since the Feb-2025 rights issue; Q2 EPS ₹19.13 = PAT / 3.108 cr); Screener\'s EPS and price history are both restated for the Jul-2023 1:1 bonus, and the NSE closes of 30-Sep (₹5,062) and 5-Nov (₹4,335.50) match that series, so the gap to the target is valuation, not a share-count error; FY25-26 DPS above uses Screener\'s payout row, which runs a year late (dividends declared: ₹12.5 and ₹18.0).',
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results filing (statements, KPI annexure and performance highlights), results-day reports, and the 3- to 5-Nov NSE closing prices. No earnings call, transcript or pre-results consensus was available. Estimates include no inventory gains after Q2FY27.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`THANGAMAYL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS old ${oe.map(r1)} new ${ne.map(r1)}; real ${K.real.map(Math.round)}`);
