// Action Construction Equipment (ACE) Q2FY27 (Jul-Sep 2026) results update, dated 13-Nov-2026: the trading day after the
// 12-Nov-2026 results (board meeting 13:00-15:52 IST, after the market close). March year-end (FY26 = Apr-2025 to Mar-2026;
// results "for the quarter and six months period ended 30 September 2026"). Writes data/raw/ACE/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/ACE.json; old estimates are the
// initiation's (history.json events[0]); the implied quarterly estimate uses the frozen initiation model (public/frozen/ACE.json).
// Usage: node src/model.js ACE && node tools/authoring/ACE.update-Q2FY27.js && node src/model.js ACE
const fs = require('fs');
const path = require('path');
const { buyBelow, sellAbove } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ACE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ACE.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ACE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`ACE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F, A0 = FZ.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10, p1 = v => r1(v).toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const inr2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}%`;
const pct = (a, b) => (a - b) / Math.abs(b) * 100;
// Closes (Screener.in daily series, NSE): 13-Nov (update date), 12-Nov (results came after the close), 30-Oct (low).
const CLOSE = 1180.0, PREV_CLOSE = 1179.65, LOW = 994.7;
if (M.price.lastDate !== DATE || Math.abs(M.price.last - CLOSE) > 0.005) console.warn(`WARNING: model price ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the end of 13-Nov-2026).
const SRC = {
  res: { t: 'ACE statement of unaudited standalone and consolidated results, quarter and six months ended 30-Sep-2026, with segment information and notes (BSE/NSE and company website, 12-Nov-2026; board meeting 13:00-15:52 IST)', url: 'https://www.ace-cranes.com/public/front/pdf/Financial%20Results%20Q2%20FY%202026-27.pdf' },
  ppt: { t: 'ACE earnings presentation Q2/H1-FY27 (BSE/NSE, 12-Nov-2026): volumes, balance sheet', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7cf1ecae-c5fe-4401-b260-7ab8ef56e4af.pdf' },
  call: { t: 'ACE Q2/H1 FY27 earnings call, 13-Nov-2026, afternoon (hosted by Avendus Spark; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=12306ffd-432b-4706-9ca7-e63079ecca61.pdf' },
  tmm: { t: 'The Machine Maker, 13-Nov-2026 (results summary: segment revenue, slump-sale accounting, H1 operating cash flow)', url: 'https://themachinemaker.com/news/action-construction-equipment-reports-19-1-revenue-growth-in-q2-fy27/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit excl. other income) and daily closes (13-Nov-2026: ₹1,180.00)', url: 'https://www.screener.in/company/ACE/consolidated/' },
};

// Consolidated P&L (₹ cr, filing): EBITDA on Screener's basis = revenue less materials (net of inventory change), employee cost,
// impairment of financial assets (ECL) and other expenses; before other income.
const pl = (rev, oi, mat, inv, emp, fin, dep, imp, oth, exc, tax, pat, eps) => {
  const o = { rev, oi, mat: mat + inv, emp, fin, dep, imp, oth, exc, tax, pat, eps };
  o.ebitda = rev - o.mat - emp - imp - oth; o.pbt = o.ebitda + oi - fin - dep; return o;
};
const act = pl(886.09, 46.13, 641.64, -49.50, 42.14, 4.03, 9.09, 5.30, 112.62, 50, 52.65, 164.25, 13.80);
const q1 = pl(785.68, 54.61, 599.82, -69.50, 38.85, 4.94, 9.14, 0.56, 98.06, 0, 38.93, 119.49, 10.04);
const ly = pl(744.24, 29.31, 517.34, -17.66, 37.47, 5.85, 8.75, 6.70, 91.41, 0, 33.63, 90.06, 7.57);
// The tax on the Rs50 cr gain is not disclosed: PAT before it = PBT before exceptional items x (1 - the quarter's 24.3% rate).
const etr = act.tax / (act.pbt + act.exc), shRep = act.pat / act.eps;
act.patX = act.pbt * (1 - etr); act.epsX = act.patX / shRep; act.gainAT = act.pat - act.patX;
q1.patX = q1.pat; q1.epsX = q1.eps; ly.patX = ly.pat; ly.epsX = ly.eps;
// Segments (consolidated external revenue and segment results after depreciation, ₹ cr) and volumes (presentation).
const seg = { cmce: [790.58, 742.37, 697.11], agri: [47.49, 42.67, 47.13], oth: [48.02, 0.64, 0], cmceRes: [148.16, 135.80, 126.43], agriRes: [-3.67, 1.85, -1.27], othRes: [11.10, -2.33, 0] };
const vol = { cmce: [2812, 2740, 2348], agri: [436, 440, 526] };
const rpu = (k, i) => seg[k][i] / vol[k][i] * 100; // ₹ lakh per unit

// GAM's Q2 estimate = the initiation's FY27E path applied to the year-ago quarter: segment revenue = Q2FY26 x FY27E segment growth
// (CMCE +17.0%, agri +2.0%) + a quarter of the Rs30 cr 'others'; EBITDA margin = Q2FY26 margin + (FY27E 15.3% - FY26 15.4%);
// other income, depreciation and interest = FY27E less Q1 actual, spread over the last three quarters; 25.5% tax.
const BL0 = A0.businessLines, g0 = k => BL0.FY27E[k] / BL0.FY26[k];
const est = { rev: seg.cmce[2] * g0('cmce') + seg.agri[2] * g0('agri') + BL0.FY27E.others / 4 };
est.m = ly.ebitda / ly.rev * 100 + (F0.ebitdaMargin[0] - FZ.annual.ebitdaMargin.at(-1));
est.ebitda = est.rev * est.m / 100; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.pbt = est.ebitda + est.oi - (F0.dep[0] - q1.dep) / 3 - (F0.interest[0] - q1.fin) / 3;
est.patX = est.pbt * (1 - A0.taxRate[0] / 100); est.epsX = est.patX / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'CMCE volumes (units)', a: vol.cmce[0], e: null, c: null, y: vol.cmce[2], q: vol.cmce[1], f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.m, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT before exceptional item (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT before exceptional item (₹ cr)', a: act.patX, e: est.patX, c: null, y: ly.patX, q: q1.patX, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: null, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS before exceptional item (₹)', a: act.epsX, e: est.epsX, c: null, y: ly.epsX, q: q1.epsX, f: 'n2' },
  ],
  note: `Consolidated (₹ cr). EBITDA on Screener's basis: before other income and after the ₹${p1(act.imp)} cr credit-loss provision (the company's "normalised EBITDA" of ₹180 cr, 19.3%, includes other income). GAM est. = the initiation's FY27E path on the year-ago quarter: segment revenue +${p1((g0('cmce') - 1) * 100)}% (CMCE) and +${p1((g0('agri') - 1) * 100)}% (agri) plus a quarter of FY27E 'others', margin ${p1(est.m)}%, other income, depreciation and interest at the FY27E run-rate after Q1, 25.5% tax. PAT and EPS before the ₹50 cr exceptional gain (slump sale to ACE KATO) are our estimate: the gain is taxed at the quarter's ${p1(etr * 100)}% rate (₹${p1(act.gainAT)} cr after tax; the split is not disclosed). No pre-results consensus was found in public sources.`,
  src: [SRC.res, SRC.ppt, SRC.scr],
};

// Operating metrics: segments (filing note 13), volumes (presentation), cost lines and balance sheet (filing).
const qq = (k, f = v => v) => [r1(pct(f(0, k), f(1, k))), r1(pct(f(0, k), f(2, k)))];
const sv = (i, k) => seg[k][i], vv = (i, k) => vol[k][i], rp = (i, k) => rpu(k, i);
const cost = k => [r1(pct(act[k], q1[k])), r1(pct(act[k], ly[k]))];
const h1 = { rev: act.rev + q1.rev, ebitda: act.ebitda + q1.ebitda, oi: act.oi + q1.oi, pbt: act.pbt + q1.pbt }, h1ly = { rev: 1396.32, ebitda: 201.81 };
const sm = i => seg.cmceRes[i] / seg.cmce[i] * 100;
const ops = {
  verticalsHead: 'Segments: external revenue and results (₹ cr)', geosHead: 'Volumes, realisations and costs', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Cranes, material handling & CE (CMCE) revenue (${n0(seg.cmce[0])})`, ...qq('cmce', sv)],
    [`Agri equipment revenue (${n0(seg.agri[0])})`, ...qq('agri', sv)],
    [`Others revenue (${n0(seg.oth[0])}; Q1 ₹0.6 cr, nil a year ago)`, null, null],
    [`CMCE segment result (${n0(seg.cmceRes[0])})`, ...qq('cmceRes', sv)],
    ['Agri segment result (loss ₹3.7 cr; Q1 profit ₹1.9 cr)', null, null],
    [`Others segment result (${n0(seg.othRes[0])})`, null, null],
  ],
  geos: [
    [`CMCE units (${n0(vol.cmce[0])})`, ...qq('cmce', vv)],
    [`Agri units (${n0(vol.agri[0])})`, ...qq('agri', vv)],
    [`CMCE revenue per unit (₹${p1(rpu('cmce', 0))} lakh)`, ...qq('cmce', rp)],
    [`Agri revenue per unit (₹${p1(rpu('agri', 0))} lakh)`, ...qq('agri', rp)],
    [`Materials, net of inventory change (${n0(act.mat)})`, ...cost('mat')],
    [`Other expenses (${n0(act.oth)})`, ...cost('oth')],
  ],
  kpis: [
    ['EBITDA margin, Screener basis (%)', p1(mg(act)), p1(mg(q1)), `Q2FY26 ${p1(mg(ly))}%; H1 ${p1(h1.ebitda / h1.rev * 100)}% vs ${p1(h1ly.ebitda / h1ly.rev * 100)}% a year ago`],
    ['Materials (% of revenue)', p1(act.mat / act.rev * 100), p1(q1.mat / q1.rev * 100), `Q2FY26 ${p1(ly.mat / ly.rev * 100)}%: ~3% price realised in H1, 7-8% in prices from October; steel up ~20% this year`],
    ['CMCE segment margin (%)', p1(sm(0)), p1(sm(1)), `Q2FY26 ${p1(sm(2))}%: price rises and mix`],
    ['Credit-loss provision (₹ cr)', p1(act.imp), p1(q1.imp), 'Full provision on government dues past 180 days (FY26 ₹10.9 cr)'],
    ['Exceptional gain (₹ cr)', '50.0', '–', 'Heavy-crane business moved to ACE KATO (50:50; a joint operation under Ind AS 111): net assets ₹19.7 cr for shares worth ₹119.7 cr; gain booked on KATO\'s half'],
    ['Inventories (₹ cr)', '832', '605 (Mar-26)', '~₹100 cr is defence batches (rough-terrain forklifts, recovery vehicles); to normalise by Dec-Mar (management)'],
    ['Borrowings (₹ cr)', '144', '0.1 (Mar-26)', 'Cash credit and commercial paper (₹35 cr outstanding); cost ~7%'],
    ['Investments, cash and bank (₹ cr)', '1,578', '1,361 (Mar-26)', `Net cash ~₹1,434 cr (~₹${Math.round(1434 / shRep)} a share); H1 operating cash flow −₹9 cr after the inventory build`],
    ['Defence order book (₹ cr)', '>500', '~575 (Jul)', 'Over 18-24 months; defence and exports each ~5-6% of FY27 revenue'],
    ['Capacity utilisation, cranes and CE (%)', '~55', '', 'At end-Q2; 70-75% at the mobile-equipment plants by mid-November; capacity supports ₹5,500-6,000 cr of revenue'],
  ],
  src: [SRC.res, SRC.ppt, SRC.call, SRC.tmm],
};

const quotes = [
  ['Sorab Agarwal, Executive Director', 'We anticipate achieving 18%-20% revenue growth in FY27, supported by sustained operating performance.'],
  ['Sorab Agarwal, Executive Director', 'The demand has been robust post-September, even in September. So September, the order booking and dispatching, everything was robust. October was very good.'],
  ['Sorab Agarwal, Executive Director', 'In the last first half of this year, a little over 3% has been realized as increase. Overall, within this quarter, I would say it will be 7%-8%.'],
  ['Sorab Agarwal, Executive Director', 'The recent rally in domestic steel prices has extended into quarter three, with prices reaching multi-year highs in October.'],
  ['Sorab Agarwal, Executive Director', 'I don\'t think that we should be looking at impact on margins because we are generally very careful on that.'],
  ['Sorab Agarwal, Executive Director (on ACE KATO)', 'We expect that the next year, FY 2028, we should be doing at least INR 150 crores to start within the next year, with respect to these machines.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count, before exceptional items.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), dE = ne.map((v, i) => pct(v, oe[i]));
const yrs = ['FY26', 'FY27E', 'FY28E', 'FY29E'], gr = (bl, k) => yrs.slice(1).map((y, i) => r1((bl[y][k] / bl[yrs[i]][k] - 1) * 100));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', old: F0.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['CMCE revenue growth (%)', gr(A0.businessLines, 'cmce'), gr(A.businessLines, 'cmce')],
    ['Agri revenue growth (%)', gr(A0.businessLines, 'agri'), gr(A.businessLines, 'agri')],
    ["'Others' revenue (₹ cr)", yrs.slice(1).map(y => A0.businessLines[y].others), yrs.slice(1).map(y => A.businessLines[y].others)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k), pe = mth('pe'), ev = mth('ev'), dcf = mth('dcf');
const pe0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const r5 = v => Math.round(v / 5) * 5, w23 = r5(26.5 * pe.metric), w24 = r5(29 * pe.metric);
const dTp = pct(V.tp, prev.tp), sinceInit = pct(CLOSE, prev.price), dayMove = pct(CLOSE, PREV_CLOSE);
const h2 = F.sales[0] - h1.rev, h2ly = FZ.annual.sales.at(-1) - h1ly.rev, h2m = (F.ebitda[0] - h1.ebitda) / h2 * 100;
const oiShare = (act.oi - est.oi) / (act.pbt - est.pbt) * 100;
const out = {
  symbol: 'ACE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Crane volumes back to +20% and margins hold; the beat is mostly treasury income. Target ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `A beat, but largely below the operating line: EBITDA ${sg(pct(act.ebitda, est.ebitda))} against our path and PAT before the ₹50 cr gain ${sg(pct(act.patX, est.patX))}, ~${Math.round(oiShare / 5) * 5}% of it from other income. We raise FY27E EPS ${sg(dE[0])} and FY28-29E ${sg(dE[1])} / ${sg(dE[2])}; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(CLOSE)} the stock is ${Math.abs(Math.round(upside))}% above our target: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (${sg(pct(act.rev, ly.rev))} YoY, ${sg(pct(act.rev, q1.rev))} QoQ), ${p1(pct(act.rev, est.rev))}% above our path: CMCE units +${p1(pct(vol.cmce[0], vol.cmce[2]))}% to ${n0(vol.cmce[0])} and ₹48 cr of 'others' (mainly exports of parts) offset a ${Math.abs(Math.round(pct(rpu('cmce', 0), rpu('cmce', 2))))}% fall in CMCE revenue per unit (mix) and flat agri. H1 revenue ${sg(pct(h1.rev, h1ly.rev))}.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${sg(pct(act.ebitda, ly.ebitda))} YoY), margin ${p1(mg(act))}% (+${Math.round((mg(act) - mg(ly)) * 100)} bp YoY; our ${p1(est.m)}%): price rises held materials at ${p1(act.mat / act.rev * 100)}% of revenue with steel up ~20%. Other income ₹${n0(act.oi)} cr (our run-rate ₹${n0(est.oi)} cr) lifted PBT before the gain to ₹${n0(act.pbt)} cr (${sg(pct(act.pbt, ly.pbt))}). Reported PAT ₹${n0(act.pat)} cr includes a ₹50 cr gain on moving the heavy-crane business into ACE KATO; before it, ~₹${n0(act.patX)} cr.`,
    'Management gave its first FY27 number: revenue +18-20%, with 55-60% in H2. The 7-8% price rise is now fully in prices, but steel rose another 10-12% in October and the next increase waits for January. Inventory rose ₹227 cr in H1 (defence batches), borrowings to ₹144 cr; H1 operating cash flow −₹9 cr.',
    `What changed: FY27E revenue +${p1(pct(F.sales[0], old.sales[0]))}% (growth ${p1(F.salesGrowth[0])}%, below guidance) and FY28-29E +2%; margins unchanged; FY27E other income ₹${n0(F.otherIncome[0])} cr (was ₹${n0(F0.otherIncome[0])} cr). Same ${pe.mult}x Sep-28E P/E: Sep-28E EPS ${sg(pct(pe.metric, pe0.metric))}, target ${sg(dTp)}.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was a good business at a full price: cranes have pricing power (the margin held at 15% while FY26 volumes fell 19%), but management caps the margin at 15-16% and the stock's re-rating already pays for the recovery. Q2 supports the business half: volumes are growing again, price rises are sticking and the margin rose despite steel. It does not change the price half: ~${Math.round(oiShare / 5) * 5}% of the pre-tax beat is treasury income (fair-value gains on AIF and equity funds included), so Sep-28E EPS rises only ${p1(pct(pe.metric, pe0.metric))}%.`,
    `Revenue: the 18-20% guidance implies H2 growth of 17-20% on H2FY26's ₹${n0(h2ly)} cr. We model H2 ${sg(pct(h2, h2ly))} (FY27E ₹${n0(F.sales[0])} cr, +${p1(F.salesGrowth[0])}%): CMCE +19%, in line with the guidance for the core, but agri −5% and 'others' ₹30 cr after ₹77 cr in H2FY26. We stay below guidance because ACE missed its FY26 growth aim (revenue −1%) and another steel-led price rise lands in January in a rental-heavy market. FY28E CMCE +15% (was +14%) adds part of the KATO uplift: management expects at least ₹150 cr of heavy-crane revenue in FY28 (₹50-60 cr before), at a 10-12% margin at first.`,
    `Margin and other income: H1 at ${p1(h1.ebitda / h1.rev * 100)}% means our unchanged FY27E ${p1(F.ebitdaMargin[0])}% needs ~${p1(h2m)}% in H2, against 16.0% in H2FY26. Management says inventory covers costs to about December and it will "do whatever it takes" on price; steel at multi-year highs is why we do not raise it. H1 other income (₹${n0(h1.oi)} cr) is already ${Math.round(h1.oi / F0.otherIncome[0] * 100)}% of our old FY27E; we take H2 at the 7.5% treasury yield (FY27E ₹${n0(F.otherIncome[0])} cr) and leave FY28-29E alone. The ₹50 cr gain is left out of our estimates.`,
    'One accounting change from our initiation: ACE KATO is a joint operation under Ind AS 111, not an equity-accounted JV. ACE books its share line by line and sells the venture\'s domestic output itself, so the transferred heavy-crane lines do not leave consolidated revenue, as we had feared. Only KATO\'s half of the transfer was booked as a gain.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${p1(pe.metric)} (was ₹${p1(pe0.metric)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['Since-Apr-2023 window (flag)', '26.5x Sep-28E EPS', w23],
      ['Since-Apr-2024 window (flag)', '29x Sep-28E EPS', w24],
    ],
    text: `We keep the method and the multiple (${pe.mult}x P/E on Sep-28E EPS: ACE's own forward-P/E median since Apr-2021, 21.6x, times the capital-goods set's −2.5% move) and roll nothing forward: six weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(upside)).toFixed(1)}% below the 13-Nov-2026 close of ₹${inr2(CLOSE)}: ${rating}. The stock fell to ₹${inr2(LOW)} on 30-Oct and recovered to ₹${inr2(PREV_CLOSE)} before the results (after the close on 12-Nov); it ${Math.abs(dayMove) < 0.05 ? 'was flat' : `moved ${sg(dayMove)}`} on 13-Nov and is ${Math.abs(r1(sinceInit)).toFixed(1)}% below our initiation price. We would turn buyers below ~₹${n0(r5(buyBelow(V.tp)))} and sellers above ~₹${n0(r5(sellAbove(V.tp)))}. The window flag stands: the since-Apr-2023 median gives ₹${n0(w23)} (${sg(pct(w23, CLOSE))}, a HOLD) and since-Apr-2024 ₹${n0(w24)} (${sg(pct(w24, CLOSE))}, a BUY); we publish on the house rule.`,
    scen: [['Bear', SC.bear.tp, '14x: a capex pause and steel costs not passed on; volumes fall as in FY26, margin near 14%'], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, '29.5x: growth at or above guidance, defence and exports to 15% of revenue, anti-dumping duty notified']],
  },
  risks: [
    `Upside risk to our SELL: the market keeps the post-2023 multiple (26.5-29x gives ₹${n0(w23)}-${n0(w24)}) and FY27 growth reaches the 18-20% guidance with a 16% H2 margin.`,
    'Steel: up another 10-12% in October; the January price rise may meet resistance from rental buyers (~50% of the market), and fixed-price defence orders cannot be repriced.',
    `Other income: ${Math.round(h1.oi / h1.pbt * 100)}% of H1 PBT before the gain came from the ~₹1,578 cr treasury, including fair-value gains on AIF and equity funds; a weak market reverses them (Q4FY26: −₹6 cr).`,
    'Working capital: inventory +₹227 cr in H1 and ₹144 cr of borrowings; slower defence deliveries would keep cash tied up longer.',
    'Capital use: the ACE KATO ramp-up (10-12% margins at first), a ₹400 cr+ tower-crane plant decision due by December, acquisitions under study, and an anti-dumping duty on Chinese cranes still not notified.',
  ],
  estimates,
  keyFinNote: `Forecast EPS on ${p1(sh)} cr shares and before exceptional items: FY27E excludes the ₹50 cr Q2 gain on the slump sale to ACE KATO (~₹${p1(act.gainAT / shRep)} a share after tax), which reported FY27 EPS will include; FY25-26 DPS are the engine's (Screener's payout row is misaligned): ACE paid ₹2 a share for each year.`,
  asOfNote: 'Written with information public by the end of 13-Nov-2026: the 12-Nov-2026 results, segment note and earnings presentation (filed after the market close), the earnings call held on the afternoon of 13-Nov-2026, results-day news, and the 13-Nov closing price (Screener.in daily series). No pre-results consensus and no post-results broker notes were found or used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ACE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} m ${r1(est.m)} EBITDA ${r1(est.ebitda)} OI ${r1(est.oi)} PAT ${r1(est.patX)} EPS ${est.epsX.toFixed(2)} vs act ${act.rev}/${r1(act.ebitda)}/${act.oi}/${r1(act.patX)}/${act.epsX.toFixed(2)}; EPS chg ${dE.map(r1).join('/')}; H2 growth ${r1(pct(h2, h2ly))}% margin ${r1(h2m)}%`);
