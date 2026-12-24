// Indraprastha Gas Q2FY27 results update (dated 2-Nov-2026: results approved and filed on Friday 30-Oct-2026 after market
// hours, board meeting 15:40-18:30 IST; Monday 2-Nov-2026 is the next trading day). IGL's year ends in March (filing: "year
// ended 31 March 2026"; "Q2 and H1 FY2026-27"), so Jul-Sep 2026 is Q2FY27. The earnings call was held after the update date
// and is not used (see updates/later-facts.json). Writes data/raw/IGL/research/updates/Q2FY27.json and later-facts.json, read
// by public/update.html. New estimates, target and scenarios come from data/models/IGL.json; the old (initiation) figures from
// the frozen initiation model public/frozen/IGL.json and history.json. Consolidated basis, PAT to owners (as the initiation).
// Close: the engine's price for 2-Nov is Screener's weekly 30-Oct point (₹139.19) because no exchange-close file for 2-Nov
// holds IGL, so price and upside here use CLOSE (Screener.in daily series, NSE).
// Usage: node src/model.js IGL && node tools/authoring/IGL.update-Q2FY27.js && node src/model.js IGL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IGL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IGL.json'), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'IGL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`IGL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M0.research.assumptions.asOf !== '2026-09-30') throw new Error('public/frozen/IGL.json is not the 30-Sep initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, A = M.forecast.assumptions;
const F0 = M0.forecast.F, A0 = M0.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const f1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = (a, b) => r1((a / b - 1) * 100);
const CLOSE = 132.92, PREV_CLOSE = 139.19; // 2-Nov and 30-Oct-2026 closes, Screener.in daily series (NSE)
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, up = (V.tp / price - 1) * 100;
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the 2-Nov-2026 close).
const SRC = {
  fil: { t: 'IGL unaudited standalone and consolidated results for the quarter and half year ended 30-Sep-2026, limited review reports and performance indicators, filed with BSE/NSE on 30-Oct-2026 (after market hours)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=cd69fcf2-ff43-475b-8080-5c5b909877c9.pdf' },
  ians: { t: 'IANS via Telangana Today, 31-Oct-2026 15:14 IST (results; 30-Oct close ₹139.15 on BSE)', url: 'https://telanganatoday.com/igl-q2-net-profit-plunges-93-83pc-to-rs-23-75-crore-despite-revenue-growth' },
  nzs: { t: 'NewzShort, 31-Oct-2026 (Brent above $108, APM cuts, the 29-Aug CNG rise covering part of the quarter)', url: 'https://newzshort.com/english/business-english/igl-q2-profit-falls-94/205603/' },
  emk: { t: 'Emkay Global, Oil & Gas "2QFY27 preview: Sequential improvement across players", 7-Oct-2026', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/c73172ff_Oil%20n%20Gas%20Sector%20Report%20Q2FY27%20Preview_071026_Others.pdf' },
  pl: { t: 'Prabhudas Lilladher, Oil & Gas sector update (Q2FY27 preview), 9-Oct-2026, via Investmentguruindia', url: 'https://investmentguruindia.com/newsdetail/oil-gas-sector-update-omcs-lead-earnings-recovery-cgds-under-pressure-by-prabhudas-liladhar-capital516012' },
  air: { t: 'News On AIR, 29-Aug-2026 13:35 IST (IGL raises Delhi CNG by ₹3.89/kg to ₹86.98/kg)', url: 'https://newsonair.gov.in/cng-price-hiked-by-rs-3-89-kg-in-delhi-ncr/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily share price (NSE: 30-Oct-2026 ₹139.19, 2-Nov-2026 ₹132.92)', url: 'https://www.screener.in/company/IGL/consolidated/' },
};

// Consolidated quarters from the filing (₹ cr; revenue net of excise; EBITDA = revenue less gas, employee and other costs).
// Volumes (MMSCM) from the performance indicators; Q1FY27 volume = H1 1,804.57 less Q2 925.59.
const Q = {
  act: { vol: 925.59, rev: 5615.38 - 497.39, gas: 4647.42 - 1.61, emp: 47.25, oth: 456.62, oi: 136.01, assoc: 52.23, pat: 25.89 },
  q1: { vol: 878.98, rev: 5043.14 - 456.71, gas: 3810.92 - 0.26, emp: 59.00, oth: 423.17, oi: 101.92, assoc: 56.83, pat: 240.41 },
  yq: { vol: 856.70, rev: 4445.96 - 422.56, gas: 3142.84 - 1.79, emp: 54.10, oth: 387.14, oi: 94.90, assoc: 82.65, pat: 386.29 },
};
for (const o of Object.values(Q)) { o.ebitda = o.rev - o.gas - o.emp - o.oth; o.eps = o.pat / sh; }
const { act, q1, yq } = Q;

// GAM's Q2 estimate = the path in the initiation (assumptions as of 30-Sep-2026): volume +6.5% YoY on Q2FY26; realisation =
// FY27E revenue less Q1 over FY27E volume less Q1; EBITDA ₹5.0/scm ("~₹5.0 for Q2-Q4"); other income a quarter of FY27E;
// depreciation = FY27E less Q1, over three quarters; interest ₹5 cr; tax at the FY27E rate. Street = Emkay's preview (7-Oct).
const B0 = A0.build, vol27 = B0.base.volume * (1 + B0.volumeGrowth[0] / 100);
const est = { vol: yq.vol * (1 + B0.volumeGrowth[0] / 100), per: 5.0 };
est.real = (F0.sales[0] - q1.rev) / (vol27 - q1.vol) * 10; est.rev = est.vol * est.real / 10; est.ebitda = est.vol * est.per / 10;
est.gas = est.real - est.per - (q1.emp + q1.oth) / q1.vol * 10; // ₹/scm, at Q1's unit opex
est.pat = (est.ebitda + F0.otherIncome[0] / 4 - (F0.dep[0] - 137.44) / 3 - F0.interest[0] / 4) * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
const st = { vol: 10.0 * 92, rev: 4983.7, ebitda: 329.7, per: 3.6, pat: 252.7, eps: 1.8 };
st.real = st.rev / st.vol * 10; st.mg = st.ebitda / st.rev * 100;
for (const o of [est, act, q1, yq]) { o.real = o.real || o.rev / o.vol * 10; o.per = o.per || o.ebitda / o.vol * 10; o.mg = o.ebitda / o.rev * 100; }
for (const o of [act, q1, yq]) { o.gpu = o.gas / o.vol * 10; o.opu = (o.emp + o.oth) / o.vol * 10; }
est.gpu = est.gas;

const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Street (Emkay)', 'Var. vs street', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Gas volume (MMSCM)', a: act.vol, e: est.vol, c: st.vol, y: yq.vol, q: q1.vol, f: 'n0' },
    { k: 'Net realisation (₹/scm)', a: act.real, e: est.real, c: st.real, y: yq.real, q: q1.real, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: st.rev, y: yq.rev, q: q1.rev, f: 'n0', note: 'Net of excise; gross ₹5,615 cr (+26% YoY)' },
    { k: 'Gas cost (₹/scm)', a: act.gpu, e: est.gpu, c: null, y: yq.gpu, q: q1.gpu, f: 'n2' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: st.ebitda, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA (₹/scm)', a: act.per, e: est.per, c: st.per, y: yq.per, q: q1.per, f: 'n2' },
    { k: 'EBITDA margin (%)', a: act.mg, e: est.mg, c: st.mg, y: yq.mg, q: q1.mg, f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: st.pat, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: st.eps, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: volume +6.5% YoY, realisation ₹${r2(est.real)}/scm (FY27E less Q1), EBITDA ₹5.0/scm, gas cost at Q1's unit opex, other income ₹140 cr, depreciation ₹144 cr, tax 23.3%. Street = Emkay Global's preview (7-Oct-2026; 10.0 mmscmd, ₹3.6/scm), the only full public preview we found; PL (9-Oct) expected ₹2.4/scm. Consolidated; EBITDA excludes other income and the associates' share.`,
  src: [SRC.fil, SRC.emk, SRC.pl, SRC.scr],
};

// Operating metrics: volume by segment (QoQ / YoY) and unit economics (₹/scm, QoQ / YoY).
const seg = { cng: [696.63, 1353.45 - 696.63, 640.80], dom: [73.31, 145.24 - 73.31, 62.95], ic: [109.35, 213.77 - 109.35, 106.75], ng: [46.00, 91.50 - 46.00, 46.00] };
const row = (k, [a, b, c]) => [k, pc(a, b), pc(a, c)];
const spr = o => o.real - o.gpu;
const cash = { sep: 171.72 + 3057.06 + 1303.90, mar: 169.45 + 2756.76 + 1383.57 };
const ops = {
  verticalsHead: 'Sales volume (Q2FY27)', geosHead: 'Unit economics (₹/scm)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [row('CNG', seg.cng), row('PNG: domestic', seg.dom), row('PNG: industrial & commercial', seg.ic), row('Natural gas (bulk)', seg.ng), row('Total volume', [act.vol, q1.vol, yq.vol])],
  geos: [row('Net realisation', [act.real, q1.real, yq.real]), row('Gas cost', [act.gpu, q1.gpu, yq.gpu]), row('Gross spread', [spr(act), spr(q1), spr(yq)]), row('Operating cost', [act.opu, q1.opu, yq.opu])],
  kpis: [
    ['Average daily sales (mmscmd)', '10.06', '9.66', 'First quarter above 10; +8% YoY (Q2FY26 9.31)'],
    ['CNG share of volume (%)', String(r1(696.63 / act.vol * 100)), String(r1(seg.cng[1] / q1.vol * 100)), 'CNG +9% YoY; domestic PNG +16%; industrial & commercial +2%'],
    ['Gas cost (₹/scm)', String(r1(act.gpu)), String(r1(q1.gpu)), `Purchases ₹${n0(act.gas)} cr, +${Math.round(pc(act.gas, q1.gas))}% QoQ, +${Math.round(pc(act.gas, yq.gas))}% YoY`],
    ['Net realisation (₹/scm)', String(r1(act.real)), String(r1(q1.real)), 'Delhi CNG +₹3.89/kg to ₹86.98 from 29-Aug: about a month of the quarter'],
    ['EBITDA (₹/scm)', String(r2(act.per)), String(r2(q1.per)), `Q2FY26 ₹${r2(yq.per)}; standalone EBITDA −₹31 cr`],
    ['Operating cost (₹/scm)', String(r2(act.opu)), String(r2(q1.opu)), `Employee cost ₹${r1(act.emp)} cr (Q1 ₹${r1(q1.emp)} cr)`],
    ['Associates\' share (₹ cr)', String(r1(act.assoc)), String(r1(q1.assoc)), 'MNGL ₹44.2 cr, CUGL ₹8.1 cr (Q2FY26 ₹82.7 cr)'],
    ['Other income (₹ cr)', String(r1(act.oi)), String(r1(q1.oi)), 'H1 ₹238 cr incl. ₹26 cr of provisions written back'],
    ['Tax (₹ cr)', '(14.7)', '73.8', 'Current-tax credit of ₹16.6 cr; PBT ₹9.0 cr'],
    ['Cash, deposits and funds (₹ cr)', n0(cash.sep), `${n0(cash.mar)} (Mar-26)`, 'About ₹32 a share; borrowings ₹33 cr'],
    ['Capex, H1 (₹ cr)', '669', 'n.a.', 'Standalone cash capex (H1FY26 ₹715 cr)'],
  ],
  src: [SRC.fil, SRC.air],
};

const quotes = [
  ['IGL on the 29-Aug CNG price rise (reported speech)', 'the re-escalation of tensions disrupted LNG cargo movements through the Strait of Hormuz', 'air'],
  ['IGL on the 29-Aug CNG price rise (reported speech)', 'global LNG prices nearly doubling compared with pre-crisis levels', 'air'],
  ['Emkay Global, Q2 preview (broker view, not management)', 'For IGL, despite the higher gas costs, EBITDA/scm is expected to improve 7% qoq to Rs3.6', 'emk'],
  ['IGL, results filing (note 3, DDA licence-fee demand of ₹330.73 cr)', 'IGL, based on the legal opinion taken, is of the view that such demand is not tenable', 'fil'],
  ['IGL, results filing (note on the 51% subsidiary IGL Genesis)', 'The first & second installment of Interest on the above loan ... have not been paid by the subsidiary', 'fil'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const realPath = B => { let r = B.base.revenue / B.base.volume * 10; return B.realisationGrowth.map(g => r2(r *= 1 + g / 100)); };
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
    ['Volume growth (%)', B0.volumeGrowth, A.build.volumeGrowth],
    ['Net realisation (₹/scm)', realPath(B0), realPath(A.build)],
    ['EBITDA per scm (₹)', B0.ebitdaPerScm, A.build.ebitdaPerScm],
  ],
};
const chgEps = ne.map((v, i) => (v / oe[i] - 1) * 100);
const cut = chgEps.map(v => Math.abs(Math.round(v))).join('/');

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pe0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const dayMove = pc(CLOSE, PREV_CLOSE), sinceInit = pc(CLOSE, prev.price);
const h1 = { ebitda: act.ebitda + q1.ebitda, vol: act.vol + q1.vol, pat: act.pat + q1.pat };
const out = {
  symbol: 'IGL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Costlier gas wiped out the margin: EBITDA turned negative. EPS cut ${cut}% for FY27-29E, target ₹${n0(V.tp)}; BUY on a recovery still to come`,
  verdict: `A large miss: EBITDA was −₹${n0(-act.ebitda)} cr against our ₹${n0(est.ebitda)} cr path and the street's ₹${n0(st.ebitda)} cr (Emkay); profit to owners ₹${n0(act.pat)} cr. We cut FY27-29E EPS by ${cut}% and the target ${Math.abs(Math.round(pc(V.tp, prev.tp)))}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${CLOSE.toFixed(2)} (${dayMove < 0 ? '−' : '+'}${Math.abs(dayMove)}% on the day) the upside is ${Math.round(up)}%: ${rating}, but the call now rests on IGL rebuilding its unit margin to ₹4.5-5.6/scm in FY28-29E.`,
  takeaways: [
    `Volume was a record: ${f1(act.vol)} MMSCM, 10.06 mmscmd (+${f1(pc(act.vol, yq.vol))}% YoY, +${f1(pc(act.vol, q1.vol))}% QoQ), ahead of our ${n0(est.vol)} MMSCM path: CNG +9%, domestic PNG +16%, industrial and commercial PNG +2%.`,
    `The unit margin collapsed: gas cost rose to ₹${r1(act.gpu)}/scm (+₹${r1(act.gpu - q1.gpu)} QoQ, +${Math.round(pc(act.gpu, yq.gpu))}% YoY) while realisation rose only ₹${r1(act.real - q1.real)} to ₹${r1(act.real)}. EBITDA was −₹${r2(-act.per)}/scm (Q1 ₹${r1(q1.per)}; our ₹5.0, Emkay ₹3.6, PL ₹2.4). The ₹3.89/kg CNG rise of 29-Aug came with about a month of the quarter left.`,
    `Profit to owners ₹${r1(act.pat)} cr (−${Math.round(-pc(act.pat, yq.pat))}% YoY) was held up by other income (₹${n0(act.oi)} cr), the associates (₹${n0(act.assoc)} cr) and a ₹15 cr tax credit; before the associates the group lost ₹43 cr before tax.`,
    `What changed: EBITDA per scm cut to ₹${A.build.ebitdaPerScm.map(f1).join('/')} for FY27-29E (was ₹${B0.ebitdaPerScm.map(f1).join('/')}); FY27E volume growth raised to ${A.build.volumeGrowth[0]}%. Method and multiple (${pe.mult}x Sep-28E P/E) unchanged; Sep-28E EPS falls to ₹${f1(pe.metric)} from ₹${f1(pe0.metric)}.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation said IGL's earnings question was the cost of gas and how fast IGL raises prices, not demand. Q2 answered it badly. Demand was strong (10 mmscmd for the first time), but gas cost per scm rose 16% QoQ while Brent averaged ~6% lower QoQ (Emkay) and spot LNG ~25% higher ($22.1 vs $17.7/MMBtu, PL). A jump that large points to a worse supply mix (more spot LNG or less domestic gas); the filing does not split it, and the earnings call came after this note. Either way IGL priced too little, too late: its last CNG rise (₹3.89/kg, to ₹86.98 in Delhi) came on 29-Aug, with a month of the quarter left.`,
    `Our new path: H1 EBITDA was ₹${n0(h1.ebitda)} cr (₹${r1(h1.ebitda / h1.vol * 10)}/scm). We assume ~₹2.5/scm in H2: ~₹1.5 in Q3 with the August rise for the full quarter, ~₹3.5 in Q4 only if IGL raises prices again. That gives FY27E EBITDA ₹${n0(F.ebitda[0])} cr (₹${f1(A.build.ebitdaPerScm[0])}/scm). Brent ended September at ~$120 (Emkay) and was above $108 at the end of October (NewzShort); Brent-linked LNG follows with a lag, so we see no cost relief before FY28. FY28E ₹${f1(A.build.ebitdaPerScm[1])}/scm (the low end of our initiation bear case) and FY29E ₹${f1(A.build.ebitdaPerScm[2])}/scm assume LNG eases and prices keep rising, more slowly than we had; management's ₹7 long-term figure stays outside our numbers.`,
    `What holds: ₹${n0(cash.sep)} cr of cash, deposits and funds at 30-Sep (about ₹32 a share) and almost no debt; the associates (MNGL, CUGL) still earn ~₹50 cr a quarter; capex continues (₹669 cr in H1). The 45% payout now means a smaller FY27E dividend (₹${r1(F.dps[0])} a share on EPS of ₹${r1(ne[0])}). The DDA licence-fee demand (₹330.73 cr plus interest) is still a contingent liability, and the 51% meter subsidiary lost ₹9.45 cr in H1 and has not paid interest on IGL's loan.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${f1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (${pe.mult}x Sep-28E P/E, set at initiation from IGL's own one-year-forward P/E median since Apr-2021 × the gas peers' move) and roll nothing forward: a month on, only the earnings change. Sep-28E EPS falls ${Math.abs(Math.round(pc(pe.metric, pe0.metric)))}% to ₹${f1(pe.metric)}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 2-Nov-2026 close of ₹${CLOSE.toFixed(2)}; the stock fell ${Math.abs(dayMove)}% on the day (from ₹${PREV_CLOSE}) and is ${Math.abs(Math.round(sinceInit))}% below our initiation price. At ${r1(CLOSE / ne[1])}x FY28E EPS (${Math.round(CLOSE / ne[0])}x FY27E) the price already discounts a lost year; the rating needs the FY28 recovery, which is the main risk. EV/EBITDA (₹${Math.round(ev.value)}) and DCF (₹${Math.round(dcf.value)}) bracket the target.`,
    scen: [['Bear', SC.bear.tp, `${A.valuation.blend.methods[0].multiple.bear}x; ~₹3.7-4.8/scm in FY28-29E: LNG stays dear, APM cut further`], ['Base', V.tp, `${pe.mult}x Sep-28E EPS ₹${f1(pe.metric)}`], ['Bull', SC.bull.tp, `${A.valuation.blend.methods[0].multiple.bull}x; ~₹5.3-6.4/scm as West Asia supply normalises`]],
  },
  risks: [
    'Gas cost: spot LNG and Brent-linked contracts, further APM cuts. Q2 showed the unit margin can vanish within a quarter.',
    'Pricing: CNG rises lag costs and are politically sensitive in Delhi; EV rules (buses, three-wheelers, goods vehicles) cap how far prices can go.',
    `Our FY28-29E recovery is an assumption; a second weak year would take the target towards the bear case (₹${n0(SC.bear.tp)}).`,
    'Volume: faster EV adoption in Delhi-NCR; industrial and commercial PNG is price-sensitive (+2% YoY in Q2).',
    'DDA licence-fee demand of ₹330.73 cr (contingent); losses and unpaid loan interest at the IGL Genesis subsidiary.',
  ],
  estimates,
  keyFinNote: `FY27E includes H1FY27 actuals (EBITDA ₹${n0(h1.ebitda)} cr; profit to owners ₹${n0(h1.pat)} cr); EPS on profit to owners. Historical DPS is from Screener's payout row, which runs a year late (FY26 actual ₹4.75).`,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, limited review reports and performance indicators (filed after market hours), results-day news (31-Oct-2026), the Emkay (7-Oct) and PL (9-Oct) previews, IGL\'s 29-Aug CNG price statement, and the 2-Nov closing price (Screener.in daily series, NSE). The earnings call was held after this note and is not used. Estimates are before exceptional items.',
  sources: Object.values(SRC),
};
const later = {
  symbol: 'IGL', asOf: DATE,
  _note: 'Facts published after the Q2FY27 update date (2-Nov-2026). NOT used in that update (as-of rule); kept for the next one.',
  facts: [
    { date: '2026-11-03', fact: 'Q2FY27 earnings call: spot RLNG rose to ~15% of the gas mix (Q1 ~3%) on force-majeure cuts to term LNG; spot ~$22/MMBtu in Q2, recently above $30; domestic gas ~48-50% of the mix; management aspires to ~10% volume growth in FY27; FY27 capex ₹1,700-1,800 cr (H1 ~₹712 cr); HPHT allocation framework as a lever to cut spot exposure.', src: 'Alphatribe concall summary; IGL call recording (iglonline.net)' },
    { date: '2026-11-03', fact: 'PL Q2FY27 result update: EBITDA missed PL\'s ₹2.2 bn and the Bloomberg consensus of ₹3.4 bn; gas cost +22%/+48% QoQ/YoY; management reiterated ₹6-7/scm long-term EBITDA guidance; PL BUY.', src: 'https://www.plindia.com/ResReport/IGL-3-11-26-PL.pdf' },
    { date: '2026-11-06', fact: 'Transcript of the 3-Nov-2026 call filed with BSE/NSE.', src: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=95679eb0-90b9-4509-bf26-7a7c8b4bbe23.pdf' },
    { date: '2026-11-12', fact: 'Investor meetings scheduled with CLSA (18-Nov) and Prabhudas Lilladher (19-Nov).', src: 'BSE announcement' },
    { date: '2026-12-06', fact: 'Dr Shyam Agrawal ceased to be an independent director.', src: 'BSE announcement' },
  ],
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
fs.writeFileSync(path.join(RD, 'updates', 'later-facts.json'), JSON.stringify(later, null, 1));
console.log(`IGL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est vol ${r1(est.vol)} real ${r2(est.real)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${r2(est.eps)} gas ${r2(est.gpu)}; act EBITDA ${r1(act.ebitda)} (${r2(act.per)}/scm) PAT ${act.pat}; EPS chg ${chgEps.map(r1).join('/')}; Sep-28E EPS ${r2(pe.metric)} (was ${r2(pe0.metric)})`);
