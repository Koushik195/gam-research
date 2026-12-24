// LT Foods (LTFOODS) Q2FY27 results update (Jul-Sep 2026; March year-end), dated Wednesday 28-Oct-2026. The board approved the
// results on Tuesday 27-Oct-2026 (meeting 12:30-15:40 IST, after market hours), with the investor presentation filed the same day;
// the earnings call (hosted by Motilal Oswal) was held on 28-Oct-2026 at 16:00 IST, after that day's close.
// 28-Oct-2026 is the next trading day; close ₹385.80 (Screener.in daily series, NSE). The engine's price for 28-Oct is the weekly
// 23-Oct point (₹380.10) because no exchange-close file holds LTFOODS, so price and upside here use CLOSE.
// Writes data/raw/LTFOODS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/LTFOODS.json; the old (initiation) figures from the frozen initiation model public/frozen/LTFOODS.json, history.json and
// versions/2026-09-30-initiation.json. Usage: node src/model.js LTFOODS && node tools/authoring/LTFOODS.update-Q2FY27.js && node src/model.js LTFOODS
// tools/authoring/LTFOODS.js exits without writing once assumptions.asOf has moved past 30-Sep-2026 (frozen initiation text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'LTFOODS';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const OA = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const NA = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M0.research.assumptions.asOf !== '2026-09-30') throw new Error('public/frozen/LTFOODS.json is not the initiation model');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, sh = F.shares;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const CLOSE = 385.80, PREV_CLOSE = 391.55; // 28-Oct and 27-Oct-2026 closes, Screener.in daily series (NSE)
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
const sg = v => `${v < 0 ? '−' : '+'}${Math.abs(r1(v)).toFixed(1)}%`;

const SRC = {
  ppt: { t: 'LT Foods investor presentation, Q2 & H1 FY27, filed with BSE/NSE 27-Oct-2026 (H1 segment revenue and margins, geographies, working capital, net cash)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=fc9bc80b-1bb9-40bb-a184-88c845c2fe95.pdf' },
  bm: { t: 'Outcome of the board meeting of 27-Oct-2026 (12:30-15:40 IST), from the BSE filing as reported by InvestyWise, 27-Oct-2026', url: 'https://www.investywise.com/lt-foods-limited-q2-fy27-unaudited-financial-results-announced/' },
  call: { t: 'LT Foods Q2 & H1 FY27 earnings call, 28-Oct-2026, 16:00 IST, hosted by Motilal Oswal (transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5abbb349-d945-4c0b-9c15-174f5f3dc0c1.pdf' },
  pti: { t: 'PTI, "LT Foods Q2 FY27 revenue rises 17 pc to Rs 3,253 crore; net profit up 10 pc", 28-Oct-2026 11:20 IST (HDFC Sky)', url: 'https://hdfcsky.com/news/lt-foods-q2-fy27-revenue-rises-17-pc-to-rs-3253-crore-net-profit-up-10-pc' },
  scr: { t: 'Screener.in consolidated quarterly results (revenue, operating profit, other income, finance cost, depreciation, tax, EPS) and daily share price (NSE: 27-Oct-2026 ₹391.55, 28-Oct-2026 ₹385.80)', url: 'https://www.screener.in/company/LTFOODS/consolidated/' },
};

// Q2FY27 actual vs our implied Q2 estimate. GAM's Q2 estimate is the path stated in the initiation (assumptions _why notes):
// basmati Q2-Q4 revenue +12.9% YoY (FY27E +17.5% after Q1's ₹2,845 cr), organic Q2-Q4 +3% on FY26's ₹723 cr, RTH Q2-Q4 +19.8%
// (FY27E +18% after Q1's ₹53 cr), each applied to the Q2FY26 segment revenue (H1FY26 less Q1FY26, presentation); FY27E segment
// margins on the company's basis (12.5%, 5.5%, −8%) less a quarter of the unallocated ₹39.5 cr gives EBITDA before other income;
// a quarter of FY27E other income (₹43.5 cr), finance cost (₹163.3 cr) and D&A (₹298 cr); tax 27%; no minorities.
const q2fy26 = { rev: 2766, bsr: 4552 - 2124, ofi: 583 - 293, rth: 95 - 47, ebitda: 309, coE: 316, oi: 8, int: 28, dep: 60, pbt: 229, pat: 164, eps: 4.72 };
const q1 = { rev: 3152, bsr: 2845, ofi: 254, rth: 53, ebitda: 354, coE: 363, oi: 10, int: 40, dep: 74, pbt: 250, pat: 183, eps: 5.28 };
const act = { rev: 3234, bsr: 5764 - 2845, ofi: 520 - 254, rth: 102 - 53, ebitda: 339, coE: 358, oi: 19, int: 34, dep: 77, pbt: 247, pat: 180, eps: 5.19 };
const gB = (9742.56 * 1.175 - 2845) / (9742.56 - 2124), gO = 1.03, gR = (187 * 1.18 - 53) / (187 - 47);
const est = { bsr: q2fy26.bsr * gB, ofi: q2fy26.ofi * gO, rth: q2fy26.rth * gR };
est.rev = est.bsr + est.ofi + est.rth;
est.seg = est.bsr * 0.125 + est.ofi * 0.055 + est.rth * -0.08;
est.ebitda = est.seg - 39.5 / 4; est.oi = 43.5 / 4; est.coE = est.ebitda + est.oi; est.int = 163.3 / 4; est.dep = F0.dep[0] / 4;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.73; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const row = (k, key, f, extra = {}) => ({ k, a: act[key], e: est[key], c: null, y: q2fy26[key], q: q1[key], f, ...extra });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Revenue from operations (₹ cr)', 'rev', 'n0'),
    row('  Basmati & specialty rice', 'bsr', 'n0'),
    row('  Organic foods & ingredients', 'ofi', 'n0'),
    row('  Ready-to-heat / eat / cook', 'rth', 'n0'),
    row('EBITDA before other income (₹ cr)', 'ebitda', 'n0'),
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    row('EBITDA incl. other income, company basis (₹ cr)', 'coE', 'n0'),
    row('Other income (₹ cr)', 'oi', 'n0'),
    row('Finance cost (₹ cr)', 'int', 'n0'),
    row('Depreciation (₹ cr)', 'dep', 'n0'),
    row('PBT (₹ cr)', 'pbt', 'n0'),
    row('PAT (₹ cr)', 'pat', 'n0'),
    row('EPS (₹)', 'eps', 'n2'),
  ],
  note: `GAM est. = the quarterly path implied by the initiation: segment revenue growth on Q2FY26 (basmati +12.9%, organic +3%, RTH +19.8%), FY27E segment margins (12.5%, 5.5%, −8%, company basis) less a quarter of the other income booked in them, and a quarter of FY27E other income, finance cost and D&A; tax 27%. Segment revenue for Q2 = H1 less Q1 (presentation); Q2FY26 likewise. EBITDA here is before other income (Screener basis); the company reports EBITDA including it (₹358 cr, 11.0% of total income of ₹3,253 cr). No pre-results consensus was found.`,
  src: [SRC.ppt, SRC.scr, SRC.call],
};

// Segment EBITDA (company basis, includes other income): organic ₹22 cr in Q2 and ₹10 cr in Q1 (CFO); RTH from the presentation's
// H1 −12% on ₹102 cr less Q1's −9% on ₹53 cr; basmati = company EBITDA less the two (the presentation gives H1 12% only).
const rthE = -0.12 * 102 + 0.09 * 53, bsrE = act.coE - 22 - rthE, bsrH1 = 721 - 32 + 0.12 * 102, bsrE1 = bsrH1 - bsrE;
const ops = {
  verticalsHead: 'Segment revenue and volume', geosHead: 'Geography, H1FY27 (share of revenue)',
  verticals: [['Basmati & specialty rice', pc(act.bsr, q1.bsr), pc(act.bsr, q2fy26.bsr)], ['  Basmati volume', 6, 11], ['Organic foods & ingredients', pc(act.ofi, q1.ofi), pc(act.ofi, q2fy26.ofi)], ['Ready-to-heat / eat / cook', pc(act.rth, q1.rth), pc(act.rth, q2fy26.rth)], ['Revenue from operations', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)]],
  geos: [['India (29%)', null, 24], ['North America (50%)', null, 21], ['  ex Golden Star (normalised)', null, 13], ['Europe (12%)', null, 0], ['Middle East & rest of world (9%)', null, 25]],
  kpis: [
    ['Segment EBITDA: basmati (₹ cr, derived)', `~${n0(bsrE)}`, `~${n0(bsrE1)}`, `~${r1(bsrE / act.bsr * 100)}% (Q1 ~${r1(bsrE1 / q1.bsr * 100)}%); H1 12%. Mature markets (India, US, rest of world) earn 15%+; Europe, UK and the Middle East dilute`],
    ['Segment EBITDA: organic (₹ cr)', '22', '10', `Margin ${r1(22 / act.ofi * 100)}% (Q1 4%); H1 6%; management eyes 10-11% within two years`],
    ['Gross margin (%)', '32.5', '32.6', 'Q2FY26 34.2%: freight now in cost of goods after a change in shipment terms with group companies (EBITDA-neutral), and freight +40 bp of revenue'],
    ['Advertising (% of revenue)', '2.5', '1.8', '+₹25 cr QoQ (launches: Daawat Delight, Rozana Platinum); guided at 2.3% for FY27 (2.1% in FY26); H1 brand spend ₹139 cr, +29%'],
    ['Inventory cost: paddy / rice (₹ a kg)', '43 / 60', '36 / 54', '82,000 t of paddy and 2.6 lakh t of rice at 26-Sep; previous = Mar-26. Crop-2026 paddy opened ~25% dearer'],
    ['Working-capital days', '143', '–', 'H1FY26: 174; inventory 159 days (187), receivables 26 (29), payables 42 (43)'],
    ['Net cash (₹ cr, 30-Sep)', '247', '–', 'Seasonal: working capital released before paddy buying starts; interest cover 13.8x'],
    ['ROCE / ROE, H1 (%)', '22.4 / 15.7', '–', 'H1FY26: 22.0 / 16.5'],
    ['Daawat value share in India (%)', '22.3', '–', 'MAT Sep-26 (22.2% a year earlier); YTD 23.3%, +1.4 pts; household reach 67.5 lakh (56.2 lakh)'],
  ],
  cols: ['QoQ (%)', 'YoY (%)'],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Sachin Gupta, CFO', 'Shipping cost as a percentage to revenue rose by almost 40 basis point, which also has an impact on the EBITDA.', 'call'],
  ['Ashwani Kumar Arora, MD & CEO', 'In the war, main impact is on Middle East and in LT Foods, Middle East contributes 9% to 10%. So we don\'t see any impact on the margin in the coming quarters.', 'call'],
  ['Ashwani Kumar Arora, MD & CEO', 'In the coming quarters, as I said, as H1, H2 will also be very similar. So, we will be maintaining the momentum.', 'call'],
  ['Ashwani Kumar Arora, MD & CEO', 'This year, crop \'26, the prices are higher by 22% to 25% average ... the material cost is roughly 70%. Proportionately, the pricing will reset.', 'call'],
  ['Sachin Gupta, CFO', 'Our overall EBITDA margin which is currently at 11% will increase to almost 13%-13.5%.', 'call'],
  ['Ashwani Kumar Arora, MD & CEO', 'As a policy, we are not giving any timelines.', 'call'],
  ['Ashwani Kumar Arora, MD & CEO', 'On a yearly basis, it [advertising] will remain at 2.3%. Last year the number was 2.1%.', 'call'],
  ['Monika Chawla Jaggia, Chief Corporate Development Officer', 'Organic business, the way it is in the remodeling phase, in the coming 2 years we are eyeing this business to also deliver 10 to 11% EBITDA margin.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = the frozen initiation model (public/frozen), new = this build. EPS on the model share count.
const old = { sales: F0.sales, ebitda: F0.ebitda, pat: F0.pat }, oe = F0.eps, ne = F.eps;
const seg = (A, k) => A.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [ // old = initiation inputs (versions/2026-09-30-initiation.json, frozen model), new = assumptions.json / this build
    ['Basmati revenue growth (%)', seg(OA, 'bsr').growth, seg(NA, 'bsr').growth],
    ['Basmati EBITDA margin, company basis (%)', seg(OA, 'bsr').marginPct, seg(NA, 'bsr').marginPct],
    ['Organic revenue growth (%)', seg(OA, 'ofi').growth, seg(NA, 'ofi').growth],
    ['Organic EBITDA margin (%)', seg(OA, 'ofi').marginPct, seg(NA, 'ofi').marginPct],
    ['RTH revenue growth (%)', seg(OA, 'rth').growth, seg(NA, 'rth').growth],
    ['RTH EBITDA margin (%)', seg(OA, 'rth').marginPct, seg(NA, 'rth').marginPct],
    ['Other income (₹ cr)', OA.otherIncome, NA.otherIncome],
    ['Finance cost (₹ cr)', F0.interest, F.interest],
    ['Depreciation (₹ cr)', F0.dep, F.dep],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pe0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const h2Pat = F.pat[0] - (183 + 180), h2Rev = F.sales[0] - (q1.rev + act.rev), h2E = F.ebitda[0] - (q1.ebitda + act.ebitda);
const epsCh = F.eps.map((v, i) => pc(v, oe[i])), dayMove = pc(CLOSE, PREV_CLOSE), sinceInit = pc(CLOSE, prev.price);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Revenue ahead, margin behind: freight and brand spend hold EBITDA to ${r1(mg(act))}%. FY27E EPS ${sg(epsCh[0])}, target ₹${n0(V.tp)}; ${rating}`,
  verdict: `Revenue beat our path by ${pc(act.rev, est.rev)}%, EBITDA before other income missed by ${Math.abs(pc(act.ebitda, est.ebitda))}% (margin ${r1(mg(act))}% vs our ${r1(mg(est))}%), and PAT of ₹${act.pat} cr was ${pc(act.pat, est.pat)}% ahead on other income and lower finance cost. We cut FY27E EPS by ${Math.abs(epsCh[0])}% and FY28-29E by under 1%; on the unchanged 8x Sep-28E P/E the target moves to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${CLOSE.toFixed(2)} the target is ${Math.round(-upside)}% below the price: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, q2fy26.rev)}% YoY, +${pc(act.rev, q1.rev)}% QoQ), ${pc(act.rev, est.rev)}% above our path. Basmati +${pc(act.bsr, q2fy26.bsr)}% on volume +11%, with the weaker rupee adding 4-5 points (MD); organic −${Math.abs(pc(act.ofi, q2fy26.ofi))}% (remodelling); ready meals +${pc(act.rth, q2fy26.rth)}%. H1 India +24%, North America +21% (+13% without Golden Star), Europe flat.`,
    `EBITDA before other income ₹${act.ebitda} cr (+${pc(act.ebitda, q2fy26.ebitda)}% YoY), margin ${r1(mg(act))}% against our ${r1(mg(est))}% and ${r1(mg(q2fy26))}% a year ago: freight up 40 bp of revenue (Middle East disruption) and advertising at 2.5% of revenue (Q1 1.8%). Organic recovered to ₹22 cr of EBITDA (Q1 ₹10 cr). Company-basis EBITDA ₹${act.coE} cr, 11.0%.`,
    `Below EBITDA it turned: other income ₹${act.oi} cr (our ₹${n0(est.oi)} cr; exchange gains) and finance cost ₹${act.int} cr (our ₹${n0(est.int)} cr; ₹247 cr of seasonal net cash). PBT ₹${act.pbt} cr, PAT ₹${act.pat} cr (+${pc(act.pat, q2fy26.pat)}% YoY) and EPS ₹${act.eps} beat our path by ~3%. The stock fell ${Math.abs(dayMove)}% on 28-Oct.`,
    `What changed: basmati FY27E growth to 20% (was 17.5%) as the ~25% dearer 2026 crop is passed into price, basmati margin 12.0 / 12.2 / 12.4% (was 12.5 / 12.4 / 12.6%) for freight and a higher advertising level, organic FY27E margin up to 6.5%, ready meals weaker, depreciation higher. EPS ${sg(epsCh[0])} / ${sg(epsCh[1])} / ${sg(epsCh[2])} for FY27-29E; method and multiple unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter repeats the pattern the initiation described: revenue grows fast, profit slower. Revenue rose ${pc(act.rev, q2fy26.rev)}% and PAT ${pc(act.pat, q2fy26.pat)}%; for H1, revenue +21% and PAT +9%. The gap is margin: the company-basis EBITDA margin was 11.2% in H1 against 11.7% a year earlier, as freight, brand spend, the organic rebuild and ready-meal losses absorb what basmati earns. The CFO's 13-13.5% group margin has no timeline ("As a policy, we are not giving any timelines"), so we do not model it.`,
    `H2 is about the new crop. Paddy opened ~25% dearer; LT Foods holds cheaper stock (paddy ₹43 a kg and rice ₹60 a kg at 26-Sep) and is already raising prices (Daawat ~₹80 a kg in October, +8% on Q1). That lifts rupee revenue, so we take FY27E basmati growth to 20%: H2 ~₹5,930 cr, ~₹2,960 cr a quarter, close to Q2. It does not lift margins much: the CFO says past crop swings moved margins by about one point either way, freight is not yet recovered in the Middle East or Europe, and advertising is guided at 2.3% of revenue for the year. We cut basmati to 12.0% for FY27E (H1 ~12.2%) and by 20 bp for FY28-29E.`,
    `Organic turned the corner on profit (₹22 cr, ${r1(22 / act.ofi * 100)}%) if not on revenue (−${Math.abs(pc(act.ofi, q2fy26.ofi))}% YoY): we raise FY27E margin to 6.5% (was 5.5%) and keep 8% / 9.5%, inside the 10-11% management targets in two years. Ready meals lose more while the US plant is built (FY27E −12%). Other income (+₹5.5 cr) and finance cost (−₹8 cr) help FY27E; depreciation (+₹9-11 cr a year on new plants) costs more in every year.`,
    `Our FY27E now implies H2 revenue of ₹${n0(h2Rev)} cr, EBITDA of ₹${n0(h2E)} cr and PAT of ₹${n0(h2Pat)} cr, against H1's ₹${n0(q1.rev + act.rev)} cr, ₹${n0(q1.ebitda + act.ebitda)} cr and ₹363 cr, in line with the MD's "H2 will also be very similar". The net effect on earnings is small (FY28E EPS ₹${r1(F.eps[1])}, was ₹${r1(oe[1])}), and the SELL never rested on the quarter: it rests on the multiple. The stock trades at ${r1(price / F.eps[1])}x our FY28E EPS; the brokers' 17x FY28E (₹${n0(17 * F.eps[1])} on our EPS) sits above even our bull case (12.5x Sep-28E, ₹${n0(SC.bull.tp)}).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)} (½ FY28E + ½ FY29E)`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less Sep-28E net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Cost of capital ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 8x Sep-28E EPS, set at initiation as LT Foods' 11.2x median one-year-forward P/E since April 2021 times the FMCG set's −28.3% five-year move (KRBL alone is too thin a peer set). Four weeks on, only the earnings change: Sep-28E EPS ₹${pe.metric.toFixed(2)} (was ₹${pe0.metric.toFixed(2)}) gives ₹${n0(pe.value)} (was ₹${n0(pe0.value)}), rounded to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); a ${Math.abs(pc(pe.value, pe0.value))}% cut in value crosses a ₹10 rounding step. The target is ${Math.round(-upside)}% below the 28-Oct-2026 close of ₹${CLOSE.toFixed(2)} (the stock is ${Math.abs(sinceInit)}% below the 30-Sep price). The flag from the initiation stands: the stock re-rated in 2024, and the post-break window (13x since April 2024) would give ~₹${n0(Math.round(13 * pe.metric / 10) * 10)}, still below the price.`,
    scen: [['Bear', SC.bear.tp, '4.5x: the 2026 crop squeezes margins as competition and Gulf freight block pass-through; organic stays near 5%'], ['Base', V.tp, '8x Sep-28E P/E'], ['Bull', SC.bull.tp, '12.5x: volume keeps compounding, the dearer crop passes through with a margin, freight normalises, organic reaches double digits in FY28']],
  },
  risks: [
    'Upside: the market keeps paying the ~18x forward P/E it has paid since the 2024 re-rating (median since April 2024; brokers use 17x FY28E); our 8x rests on the five-year rule and the FMCG set\'s de-rating.',
    'Upside: the 25% dearer crop passes through with a margin gain, as in FY23-24 when the margin reached 12.1%, or the 13-13.5% group margin arrives early as Europe, the Middle East and organic scale.',
    'Upside: US tariff refunds (partly received; to be settled with customers "by year end", MD) could bring a one-off gain.',
    'Downside: Middle East freight and supply disruption persist and are not recovered; US tariffs rise again.',
    'Working capital: buying the 2026 crop at ~25% higher prices lifts inventory and borrowing in H2, and finance cost with it.',
  ],
  estimates,
  keyFinNote: 'EBITDA is before other income (Screener basis); the company\'s reported EBITDA includes other income (Q2FY27 ₹358 cr against ₹339 cr here).',
  asOfNote: 'Written with information public by the end of 28-Oct-2026: the Q2FY27 results (board meeting 27-Oct-2026, 12:30-15:40 IST, so released after market hours), the investor presentation (27-Oct-2026), results-day news (PTI, 28-Oct), the earnings call held at 16:00 IST on 28-Oct-2026 after the close (the transcript was filed later), and the 28-Oct-2026 close of ₹385.80 (Screener.in daily series). No pre-results consensus was found, so the consensus column is blank.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(mg(est))}%) PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}/${act.eps}; EPS chg ${epsCh.join(' / ')}%`);
