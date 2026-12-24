// Vardhman Textiles (VTL) Q2FY27 results update, dated 9-Nov-2026: the trading day after the 6-Nov-2026 results (board
// meeting 10:00 am to 12:00 noon on Friday 6-Nov; earnings call the same afternoon). March year-end (FY27 = Apr-2026 to
// Mar-2027, confirmed from the filing's "year ended March 31, 2026" column). Writes data/raw/VTL/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/VTL.json; old estimates are the
// initiation's (history.json); the old drivers and the implied Q2 path come from the frozen initiation
// (versions/2026-09-30-initiation.json, public/frozen/VTL.json).
// Usage: node src/model.js VTL && node tools/authoring/VTL.update-Q2FY27.js && node src/model.js VTL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'VTL', 'research');
const rd = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const M = rd(path.join(ROOT, 'data', 'models', 'VTL.json'));
const H = rd(path.join(RD, 'history.json'));
const FZ = rd(path.join(ROOT, 'public', 'frozen', 'VTL.json')); // the initiation model as published
const A0 = rd(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const A = rd(path.join(RD, 'assumptions.json'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`VTL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.forecast.dcf.tp !== 630 || A0.asOf !== '2026-09-30') throw new Error('frozen initiation copy is not the 30-Sep-2026 report');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const f1 = v => v.toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
// Price: the 9-Nov-2026 close from Screener's daily series (₹526.50). The engine's weekly series stops at the 8-Nov Diwali
// session (₹520.80) because data/market/closes/2026-11-09.json has no VTL line; Team A adds it before publishing.
const PX = 526.5, PXD = '2026-11-09', PX5 = 534.95, PX6 = 508.8, PX8 = 520.8;
const UP = pct(V.tp, PX);

// Sources (all public by the 9-Nov-2026 close). The call was held on 6-Nov-2026; its transcript was filed with BSE on
// 10-Nov and is used only to quote the call verbatim.
const BSE = 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=';
const SRC = {
  res: { t: 'Vardhman Textiles, unaudited standalone and consolidated results, quarter and half year to 30-Sep-2026 (BSE filing, 6-Nov-2026; board meeting 10:00 am to 12:00 noon)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/f7203cd2-b6bf-4237-9d7e-48d78a7bc53c.pdf' },
  ppt: { t: 'Vardhman Textiles Q2FY27 earnings presentation (BSE filing, 6-Nov-2026): revenue split, volumes, standalone balance sheet', url: BSE + '69841cb0-89b0-427a-b043-9108b081f58a.pdf' },
  call: { t: 'Vardhman Textiles Q2FY27 earnings call, 6-Nov-2026 (hosted by 360 ONE Capital; transcript filed with BSE on 10-Nov-2026)', url: BSE + 'a9deab1c-9664-4d97-b6c1-d0ed2ce24377.pdf' },
  q1: { t: 'Vardhman Textiles Q1FY27 earnings presentation (BSE filing, 30-Jul-2026), for the Q1 revenue split', url: BSE + '258727f1-adb3-462c-92fd-d2cbd4fa5657.pdf' },
  mo: { t: 'Motilal Oswal, Vardhman Textiles 2QFY27 results update, 7-Nov-2026 (Neutral, TP ₹570): its 2QFY27E column is our consensus line; yarn and fabric YoY growth and yarn realisation', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/d4da6523_VTEX-20261107-MOFSL-RU-PG010.pdf' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price series (closes to 9-Nov-2026)', url: 'https://www.screener.in/company/VTL/consolidated/' },
};

// Reported, consolidated (₹ cr). EBITDA = revenue less expenses before depreciation and finance cost (Screener's basis, before
// other income). Other income on Screener's basis adds the share of associates. PAT and EPS to owners.
// q(revenue, other income, total expenses, D&A, finance cost, associates, PBT, PAT to owners, EPS, materials incl. purchases and stock change)
const q = (rev, oi, totExp, dep, fin, assoc, pbt, pat, eps, mat) => ({ rev, oi: oi + assoc, ebitda: rev - (totExp - dep - fin), dep, fin, pbt, pat, eps, gm: (rev - mat) / rev * 100 });
const act = q(2865.65, 53.37, 2458.84, 128.56, 25.77, 16.99, 477.17, 357.03, 12.54, 1540.32 + 1.85 - 103.71);
const q1 = q(2703.08, 78.06, 2378.90, 126.29, 23.13, 15.83, 418.07, 309.83, 10.88, 1450.36 + 0.32 - 33.82);
const y = q(2480.10, 36.78, 2280.36, 114.14, 20.56, 12.27, 248.79, 187.03, 6.57, 1353.29 + 15.82 - 10.41);
const H1 = { rev: 5568.73, ebitda: act.ebitda + q1.ebitda, cfo: 996.19, capex: 527.81 };

// GAM's implied Q2 estimate, the path the initiation stated (assumptions _marginWhy: "Q1 17.5%, a similar Q2, about 14.5% in
// H2"): FY27E revenue less Q1, split as in FY26 (Q2FY26 = 33.1% of Q2-Q4); Q2 EBITDA = FY27E less Q1 less 14.5% of H2 revenue.
// Below EBITDA: a third of FY27E-less-Q1 other income (₹295 cr: "Q1's ₹94 cr + about ₹67 cr a quarter"), finance cost and
// depreciation; tax plus minorities at the initiation's 25.8%.
const s2 = y.rev / (y.rev + (9869.05 - 4865.76)), rest = F0.sales[0] - q1.rev;
const est = { rev: rest * s2 };
est.ebitda = (F0.ebitda[0] - q1.ebitda) - 0.145 * (rest - est.rev);
est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.pbt = est.ebitda + est.oi - (F0.interest[0] - q1.fin) / 3 - (F0.dep[0] - q1.dep) / 3;
est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
const con = { rev: 2802.5, ebitda: 511.2, gm: 13396 / 28025 * 100, pat: 349.8 }; // MOFSL 2QFY27E (INR m in the note)
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: con.rev, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: con.gm, y: y.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA before other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: con.ebitda, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(con), y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. associates (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: con.pat, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path stated at initiation: FY27E less Q1, the rest split as in FY26 (Q2 ₹${n0(est.rev)} cr), Q2 margin "similar" to Q1 with H2 at about 14.5%, so ${r1(mg(est))}%; other income, finance cost and depreciation at a third of FY27E less Q1; tax and minorities 25.8%. Consensus = Motilal Oswal's 2QFY27E (its PBT excluded associates, so not shown). EPS as reported (weighted shares); our estimate on 28.48 cr shares outside the group.`,
  src: [SRC.res, SRC.mo, SRC.scr],
};
// Operating metrics. Yarn / fabric = 72% / 28% of standalone (textiles-segment) revenue in Q2 and 69% / 31% in Q1 (presentations
// p.16; whole percentages); YoY from Motilal Oswal. Acrylic = segment revenue less inter-segment sales. Volumes: presentation p.15.
const tx = [2792.59, 2648.18, 2417.44], ac = [113.38 - 40.32, 78.25 - 23.35, 89.41 - 26.75], sr = [486.34, 434.36, 268.02];
const yarn = [0.72 * tx[0], 0.69 * tx[1]], fab = [0.28 * tx[0], 0.31 * tx[1]];
const g2 = (a, b) => r1(pct(a, b));
const ops = {
  verticalsHead: 'Business line, Q2FY27 revenue', geosHead: 'Volumes (incl. internal transfers) and price', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Yarn (about ₹${n0(yarn[0])} cr, 72%)`, g2(yarn[0], yarn[1]), 26],
    [`Fabric and garments (about ₹${n0(fab[0])} cr, 28%)`, g2(fab[0], fab[1]), -5],
    [`Textiles segment (₹${n0(tx[0])} cr)`, g2(tx[0], tx[1]), g2(tx[0], tx[2])],
    [`Acrylic fibre, external (₹${n0(ac[0])} cr)`, g2(ac[0], ac[1]), g2(ac[0], ac[2])],
    [`Textiles segment result (₹${n0(sr[0])} cr)`, g2(sr[0], sr[1]), g2(sr[0], sr[2])],
  ],
  geos: [
    ['Yarn production (71,105 t)', 1.5, 1.6],
    ['Yarn sales (69,948 t)', -0.1, 1.5],
    ['Yarn realisation (₹295/kg)', null, 24],
    ['Grey fabric production (480 lakh m)', 3.9, -4.0],
    ['Grey fabric sales (469 lakh m)', 1.3, -0.8],
    ['Processed fabric production (402 lakh m)', -1.5, 2.0],
    ['Processed fabric sales (392 lakh m)', -6.4, -2.5],
  ],
  kpis: [
    ['Gross margin (%)', f1(act.gm), f1(q1.gm), `Q2FY26 ${f1(y.gm)}%: cotton used was bought at ₹54,000-55,000 a candy; yarn priced off ₹64,000-65,000 (MD)`],
    ['EBITDA margin (%)', f1(mg(act)), f1(mg(q1)), `Q2FY26 ${f1(mg(y))}%; H1 ${f1(H1.ebitda / H1.rev * 100)}%. Our FY27E is now ${f1(F.ebitda[0] / F.sales[0] * 100)}% (H2 about 16%)`],
    ['Textiles segment margin (%)', f1(sr[0] / tx[0] * 100), f1(sr[1] / tx[1] * 100), `Result before interest ÷ segment revenue; Q2FY26 ${f1(sr[2] / tx[2] * 100)}%. Acrylic result ₹5.5 cr (₹17.6 cr)`],
    ['Domestic / export (% of revenue)', '50 / 50', '47 / 53', 'FY26 44 / 56. Bangladesh takes 30-35% of yarn exports (MD)'],
    ['Fabric processing utilisation (%)', '70-75', '', 'About 80% at the call; 90-95% targeted "in a few quarters" (ED). Capacity was raised by over 25%'],
    ['Synthetic fabric utilisation (%)', '35-40', '15-20 (Jul)', 'Break-even at about 50%; two customers approved; operating positive in H2FY27 (ED)'],
    ['Net cash incl. associates at book (₹ cr)', '467', '56 (Mar-26)', 'Borrowings ₹1,795 cr; investments ₹1,836 cr, cash ₹175 cr, associates ₹252 cr'],
    ['H1 cash from operations / capex (₹ cr)', `${n0(H1.cfo)} / ${n0(H1.capex)}`, '716 / 926 (H1FY26)', 'Inventories released ₹263 cr; ₹145 cr dividend paid. H1 also has a ₹79.5 cr non-cash derivatives gain'],
    ['Other income incl. associates (₹ cr)', f1(act.oi), f1(q1.oi), 'Company ₹53.4 cr (₹78.1 cr) plus associates ₹17.0 cr (₹15.8 cr)'],
  ],
  src: [SRC.ppt, SRC.q1, SRC.res, SRC.mo, SRC.call],
};

const quotes = [
  ['Neeraj Jain, Managing Director', 'As a result of that, a part of trading gain came to the company in this period.', 'call'],
  ['Neeraj Jain, Managing Director', '... definitely the cost of cotton this year will be much higher than compared to the last year.', 'call'],
  ['Neeraj Jain, Managing Director', 'But on the current prices of cotton and the current prices of yarn, both second and third quarter is comparable.', 'call'],
  ['Sagrika Vir, Executive Director', 'The second quarter for fabric business was quite challenging.', 'call'],
  ['Sagrika Vir, Executive Director', 'We expect the synthetics business to turn operating positive in the second half of this year.', 'call'],
  ['Neeraj Jain, Managing Director', 'As of now, we haven\'t announced any major capex plan on the spinning business for next two years.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the initiation's assumptions), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const gl = (as, k) => as.lineBuild.lines.find(l => l.key === k).growth;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Yarn revenue growth (%)', gl(A0, 'yarn'), gl(A, 'yarn')],
    ['Fabric and garments growth (%)', gl(A0, 'fabric'), gl(A, 'fabric')],
    ['Acrylic fibre (external) growth (%)', gl(A0, 'acrylic'), gl(A, 'acrylic')],
    ['Finance cost (₹ cr)', A0.interest, A.interest],
  ],
};
// Valuation: same method and multiple; the target bridge compares the per-share parts with the frozen initiation's.
const P = V.sotp.parts, P0 = FZ.forecast.dcf.sotp.parts, part = (ps, re) => ps.find(p => re.test(p.name)) || { perShare: 0, value: 0, metric: 0 };
const evP = part(P, /EBITDA/), ncP = part(P, /net cash/i), miP = part(P, /minorit/i), ev0 = part(P0, /EBITDA/), nc0 = part(P0, /net cash/i);
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf'), sotp = V.blend.methods.find(m => m.key === 'sotp');
const at = (mult, ebitda) => (mult * ebitda + ncP.value + miP.value) / sh; // per share at another multiple or EBITDA
const buyX = (PX * 1.15 * sh - ncP.value - miP.value) / evP.metric;
const ech = i => Math.round(pct(ne[i], oe[i]));
const mgo = i => old.ebitda[i] / old.sales[i] * 100, mgn = i => F.ebitda[i] / F.sales[i] * 100;
const rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'VTL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: PX, priceDate: PXD,
  rating, tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Cheap cotton lifts the margin to ${r1(mg(act))}%, and yarn prices are holding. EPS up ${ech(1)}-${ech(0)}%, target ₹${n0(V.tp)}; BUY`,
  verdict: `A clear beat, partly on cotton bought cheap: Q2 EBITDA ₹${n0(act.ebitda)} cr (${r1(mg(act))}%) against our ₹${n0(est.ebitda)} cr (${r1(mg(est))}%) and Motilal Oswal's ₹${n0(con.ebitda)} cr. We raise FY27-29E EPS by ${ech(0)}%/${ech(1)}%/${ech(2)}% and the target by ${r1(pct(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${PX.toFixed(2)} the upside is ${r1(UP)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +${r1(pct(act.rev, y.rev))}% YoY and +${r1(pct(act.rev, q1.rev))}% QoQ, ${r1(pct(act.rev, est.rev))}% above our path and ${r1(pct(act.rev, con.rev))}% above Motilal Oswal. It is a price story: yarn +26% YoY on realisation of ₹295/kg (+24%) and volume +1.5% (spindles are full); fabric −5% YoY and −5% QoQ.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (+${Math.round((mg(act) - mg(y)) * 100)} bp YoY, +${Math.round((mg(act) - mg(q1)) * 100)} bp QoQ) on a gross margin of ${r1(act.gm)}%. The initiation's test for this quarter, a margin above Q1's 17.5%, was passed. PAT to owners ₹${n0(act.pat)} cr (+${Math.round(pct(act.pat, y.pat))}% YoY) vs our ₹${n0(est.pat)} cr and Motilal Oswal's ₹${n0(con.pat)} cr.`,
    'Management was candid that part of it will not recur: the cotton used was bought at ₹54,000-55,000 a candy and new-season cotton costs ₹64,000-66,000. But on current cotton and yarn prices the spread in Q3 is "comparable" to Q2, and the Indian crop is short. Fabric was "quite challenging"; synthetics should turn positive in H2.',
    `What changed: FY27E margin ${f1(mgn(0))}% (was ${f1(mgo(0))}%) for the H1 stock gains; FY28-29E revenue +${r1(pct(F.sales[1], old.sales[1]))}% as yarn prices hold, at an unchanged 15.0% margin. Target +${r1(pct(V.tp, prev.tp))}% on the same ${evP.mult}x Sep-28E EV/EBITDA. The stock fell ${r1(-pct(PX6, PX5))}% on results day; BUY stays.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation asked two things of this quarter. First, whether the April-May price rises lifted the margin above Q1's 17.5%: they did, to ${r1(mg(act))}%, but the MD called part of it "trading gain" on cheap cotton, and the H1 cash flow shows a further ₹79.5 cr non-cash gain on derivatives (the filing does not say which line holds it). Second, whether the spread holds into the new cotton season: early signs are good. New cotton costs ₹64,000-66,000 a candy, the Indian crop (28-29 mn bales) is well short of use (35-36 mn), and yarn prices are "range-bound". Fabric is the weak spot: input costs +20%, exports deferred on US tariffs, new capacity 70-75% used.`,
    `We raise FY27E revenue to ₹${n0(F.sales[0])} cr (+${f1(F.salesGrowth[0])}%: yarn +23.5%, fabric −2%, acrylic +18%) and the margin to ${f1(mgn(0))}% (H2 about ${f1((F.ebitda[0] - H1.ebitda) / (F.sales[0] - H1.rev) * 100)}%: imported cotton cover of 3-4 months carries some cheaper stock into Q3). For FY28-29E, revenue rises ${r1(pct(F.sales[1], old.sales[1]))}% / ${r1(pct(F.sales[2], old.sales[2]))}% (yarn prices hold instead of easing; the open-end plant from mid-2027; fabric utilisation to 90%), but we keep the margin at 15.0%. The spread management describes (a conversion of US$0.80-0.90) is the one we already assumed, the stock gain goes, and the same rupee spread on dearer cotton is a lower percentage. Management's new 16-20% long-term range is not in our numbers: its earlier 18-22% range was followed by four years at 10-13%.`,
    `Cash built up: net cash including associates at book rose to about ₹467 cr at Sep-26 from ₹56 cr in March (H1 cash from operations ₹${n0(H1.cfo)} cr, capex ₹${n0(H1.capex)} cr). Our model rebuilds cotton stock in the season, so net cash at Sep-27E is ₹${n0(ncP.value)} cr. No large spinning capex is planned for two years; the PM MITRA (Dhar) land is 8-9 months late. Not in our numbers: a Dhar project (₹1,000 cr or more for 100,000 spindles, on the MD's figures) or an acquisition.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${evP.mult}x Sep-28E EBITDA ₹${n0(evP.metric)} cr; net cash Sep-27E ₹${n0(ncP.value)} cr; minorities ₹${n0(-miP.value)} cr`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%, margin fading to 14.5%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (${evP.mult}x one-year-forward EV/EBITDA on Sep-28E: Vardhman's own forward median since Apr-2021, 8.52x, × the textile set's +17.2% move); one quarter does not change that history. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}; unrounded ₹${r1(sotp.value)}): +₹${r1(evP.perShare - ev0.perShare)} a share from Sep-28E EBITDA (₹${n0(evP.metric)} cr, was ₹${n0(ev0.metric)} cr), ${ncP.perShare < nc0.perShare ? "−" : "+"}₹${Math.abs(r1(ncP.perShare - nc0.perShare))} from net cash at Sep-27E (₹${n0(ncP.value)} cr, was ₹${n0(nc0.value)} cr: the model ties up more working capital on the higher revenue). BUY needs ${buyX.toFixed(1)}x; at Motilal Oswal's 9x the value is ₹${n0(at(9, evP.metric))} (HOLD), and a 14% margin for FY28-29E gives ₹${n0(at(evP.mult, evP.metric * 14 / 15))}. The close on 9-Nov was ₹${PX.toFixed(2)} (Screener), after ₹${PX5} on 5-Nov, ₹${PX6.toFixed(2)} on 6-Nov (results approved by noon) and ₹${PX8.toFixed(2)} in the 8-Nov Diwali session. Street: Motilal Oswal Neutral, ₹570 (was ₹600), 9x FY28E EV/EBITDA (7-Nov).`,
    scen: [['Bear', SC.bear.tp, '8.5x: new-crop cotton squeezes the spread back to last year\'s, fabric stays weak; margin 12.5%'], ['Base', V.tp, `${evP.mult}x Sep-28E EBITDA, margin 15%`], ['Bull', SC.bull.tp, `${evP.mult}x on a 17% margin: the spread holds through the season, fabric and synthetics fill`]],
  },
  risks: [
    'Cotton: the spread is the profit. A fall in New York futures could bring the CCI back into the market; a short Indian crop with duty-free imports only to 31-Dec-2026 could squeeze mills.',
    'H1 margins carried cheap-cotton trading gains and a ₹79.5 cr derivatives gain that will not recur; H2 may disappoint against the H1 run-rate.',
    'Fabric: US tariff uncertainty, input-cost increases that the MD says take 3-4 years to pass on, and newly added capacity running 70-80%.',
    'Yarn exports: China buys 20-25 mn kg a month on Xinjiang-cotton concerns; Bangladesh (30-35% of exports) has wage unrest.',
    'Capital allocation: a large Dhar project or an acquisition on a cash-rich balance sheet with ROE below 12%.',
  ],
  estimates,
  keyFinNote: 'Consolidated. EBITDA before other income; other income includes the share of associates. Profit and EPS to owners on 28.48 crore shares outside the group (46.6 lakh shares held by the subsidiary VTL Investments are excluded; 1.01 lakh ESOP shares issued in Q2 are not yet in the count).',
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 6-Nov-2026 results filing (board meeting 10:00 am to 12:00 noon), earnings presentation and afternoon earnings call (the transcript, filed later, is used only to quote the call verbatim), Motilal Oswal\'s 7-Nov-2026 results note, and the 9-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`VTL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} / EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) / PAT ${Math.round(est.pat)} vs act ${Math.round(act.rev)} / ${Math.round(act.ebitda)} (${r1(mg(act))}%) / ${act.pat}; cons ${con.rev} / ${con.ebitda} / ${con.pat}; EPS ${oe.map(v => v.toFixed(2)).join('/')} -> ${ne.map(v => v.toFixed(2)).join('/')}; buyX ${buyX.toFixed(2)}; 9x ${Math.round(at(9, evP.metric))}; 14% ${Math.round(at(evP.mult, evP.metric * 14 / 15))}`);
