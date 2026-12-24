// TRIDENT Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 results; board meeting
// 10:30 am-4:00 pm IST, so the results reached the market after the close). Writes
// data/raw/TRIDENT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/TRIDENT.json; old estimates are the initiation's (history.json); the old drivers and the implied Q2
// path come from the frozen initiation (versions/2026-09-30-initiation.json, public/frozen/TRIDENT.json).
// Usage: node src/model.js TRIDENT && node tools/authoring/TRIDENT.update-Q2FY27.js && node src/model.js TRIDENT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TRIDENT', 'research');
const rd = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const M = rd(path.join(ROOT, 'data', 'models', 'TRIDENT.json'));
const H = rd(path.join(RD, 'history.json'));
const FZ = rd(path.join(ROOT, 'public', 'frozen', 'TRIDENT.json')); // the initiation model as published
const A0 = rd(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const A = rd(path.join(RD, 'assumptions.json'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`TRIDENT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.forecast.dcf.tp !== 53 || A0.asOf !== '2026-09-30') throw new Error('frozen initiation copy is not the 30-Sep-2026 report');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const f1 = v => v.toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
// House price: NSE bhavcopy closing price (ClsPric). The engine's series has no 3-Nov point (last 30-Oct, ₹21.17).
const PX = 23.79, PX0 = 22.21, HI = 25.19; // 3-Nov close, 2-Nov close (before the results), 3-Nov intraday high
const upside = pct(V.tp, PX);

// Sources (all public by the 3-Nov-2026 close). Trident held no earnings call for the quarter.
const BSE = 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=';
const SRC = {
  res: { t: 'Trident, unaudited standalone and consolidated results for the quarter and half year to 30-Sep-2026, with segment results (outcome of the board meeting of 2-Nov-2026, 10:30 am-4:00 pm IST; BSE/NSE filing 2-Nov-2026)', url: BSE + '6edf7176-d834-42fe-925c-4d01a7efe187.pdf' },
  cap: { t: 'Trident, Regulation 30 disclosure: capacity expansion and modernisation project of ₹4,650 cr (BSE/NSE filing, 2-Nov-2026)', url: BSE + 'd089c53e-4428-4531-8773-4235e163d2db.pdf' },
  pr: { t: 'Trident Q2FY27 press release (BSE/NSE filing, 3-Nov-2026)', url: BSE + 'a9b9216e-d831-48b7-90a3-fcee22d2de20.pdf' },
  ppt: { t: 'Trident Q2FY27 investor presentation (BSE/NSE filing, 3-Nov-2026)', url: BSE + '36307813-f06a-4b76-8522-fb0b33c8596b.pdf' },
  mo: { t: 'Motilal Oswal, Trident 1QFY27 results update, 21-Jul-2026 (Neutral, ₹28): quarterly table with 2QFY27E' },
  nse: { t: 'NSE equity bhavcopies, 2-Nov and 3-Nov-2026 (closing price, intraday high, volume)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261103_F_0000.csv.zip' },
  scr: { t: 'Screener.in consolidated quarterly results (EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/TRIDENT/consolidated/' },
};

// Reported, consolidated (₹ cr; results filing). EBITDA = revenue less expenses before depreciation and finance cost
// (Screener's basis, before other income); the company's EBITDA adds other income and the share of TGCL's profit.
const q = (rev, oi, totExp, dep, fin, assoc, pbt, pat, eps) => { const ebitda = rev - (totExp - dep - fin); return { rev, oi: oi + assoc, ebitda, coEbitda: ebitda + oi + assoc, dep, fin, pbt, pat, eps }; };
const act = q(1719.48, 17.58, 1509.73, 71.52, 32.53, 5.16, 232.49, 175.58, 0.34);
const q1 = q(1786.83, 16.39, 1587.20, 70.19, 29.99, 0.23, 216.25, 158.09, 0.31);
const y = q(1787.17, 16.07, 1680.68, 82.88, 24.86, 1.40, 123.96, 90.93, 0.18);
// Street: Motilal Oswal's 2QFY27E (21-Jul-2026), the only published quarterly estimate found; same EBITDA basis.
const mo = { rev: 1876.5, ebitda: 254.7, coEbitda: 254.7 + 18.5, pbt: 172.7, pat: 129.5 };
mo.eps = mo.pat / sh;

// GAM's implied Q2 estimate, the path the initiation stated: FY27E revenue ₹7,254 cr and margin 14.5% = "Q1 at 16.8%
// and ~13.8% for the other three quarters". Revenue after Q1 split as in FY26 (Q2 = 35.8% of Q2-Q4); Q2 EBITDA at the
// Q2-Q4 margin; other income, finance cost and depreciation at a third of FY27E less Q1; tax at the initiation's 26.5%.
const fy26 = 6701.05, h1fy26 = 3494.06, s2 = y.rev / (y.rev + fy26 - h1fy26), rest = F0.sales[0] - q1.rev;
const est = { rev: rest * s2 };
est.ebitda = est.rev * (F0.ebitda[0] - q1.ebitda) / rest;
est.oi = (F0.otherIncome[0] - q1.oi) / 3; est.coEbitda = est.ebitda + est.oi;
est.pbt = est.ebitda + est.oi - (F0.interest[0] - q1.fin) / 3 - (F0.dep[0] - q1.dep) / 3;
est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: mo.rev, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA before other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: mo.ebitda, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(mo), y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA incl. other income, company basis (₹ cr)', a: act.coEbitda, e: est.coEbitda, c: mo.coEbitda, y: y.coEbitda, q: q1.coEbitda, f: 'n0' },
    { k: 'PBT incl. share of associate (₹ cr)', a: act.pbt, e: est.pbt, c: mo.pbt, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: mo.pat, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: mo.eps, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path stated at initiation: FY27E less Q1, the rest of the revenue split as in FY26 (Q2 ₹${n0(est.rev)} cr) at the ~13.8% margin we assumed for Q2-Q4; other income, finance cost and depreciation at a third of FY27E less Q1; tax 26.5%. Consensus = Motilal Oswal's 2QFY27E (21-Jul-2026), the only published quarterly estimate we found; no pre-results poll was found. Other income includes the share of TGCL's profit (₹5.2 cr in Q2).`,
  src: [SRC.res, SRC.mo, SRC.scr],
};

// Operating metrics: consolidated segment revenue (before inter-segment elimination) and segment EBIT (results filing).
// [Q2FY27, Q1FY27, Q2FY26], ₹ cr.
const SG = {
  yarn: { n: 'Yarn incl. sales to own units', r: [1018.96, 954.16, 923.64], e: [191.19, 145.83, 47.24] },
  towel: { n: 'Towels', r: [570.75, 638.54, 723.46], e: [32.58, 33.67, 78.23] },
  bed: { n: 'Bed sheets', r: [311.36, 302.82, 261.22], e: [38.57, 49.26, 18.34] },
  paper: { n: 'Paper and chemicals', r: [287.90, 297.38, 246.89], e: [34.27, 52.39, 43.05] },
};
const inter = [469.49, 406.07, 368.04], segE = [0, 1, 2].map(i => Object.values(SG).reduce((s, g) => s + g.e[i], 0));
const g2 = (a, b) => r1(pct(a, b)), sm = (k, i) => f1(SG[k].e[i] / SG[k].r[i] * 100);
const ops = {
  verticalsHead: 'Segment revenue, Q2FY27 (consolidated, before eliminations)', geosHead: 'Segment EBIT, Q2FY27', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ...Object.values(SG).map(g => [`${g.n} (₹${n0(g.r[0])} cr)`, g2(g.r[0], g.r[1]), g2(g.r[0], g.r[2])]),
    [`Less: inter-segment sales (₹${n0(inter[0])} cr)`, g2(inter[0], inter[1]), g2(inter[0], inter[2])],
    [`Revenue from operations (₹${n0(act.rev)} cr)`, g2(act.rev, q1.rev), g2(act.rev, y.rev)],
  ],
  geos: [
    ...Object.values(SG).map(g => [`${g.n} (₹${n0(g.e[0])} cr)`, g2(g.e[0], g.e[1]), g2(g.e[0], g.e[2])]),
    [`Total segment EBIT (₹${n0(segE[0])} cr)`, g2(segE[0], segE[1]), g2(segE[0], segE[2])],
    [`EBITDA before other income (₹${n0(act.ebitda)} cr)`, g2(act.ebitda, q1.ebitda), g2(act.ebitda, y.ebitda)],
  ],
  kpis: [
    ['Segment EBIT margin: yarn / towels (%)', `${sm('yarn', 0)} / ${sm('towel', 0)}`, `${sm('yarn', 1)} / ${sm('towel', 1)}`, `Q2FY26 ${sm('yarn', 2)}% / ${sm('towel', 2)}%; yarn made ${Math.round(SG.yarn.e[0] / segE[0] * 100)}% of segment profit`],
    ['Segment EBIT margin: bed sheets / paper (%)', `${sm('bed', 0)} / ${sm('paper', 0)}`, `${sm('bed', 1)} / ${sm('paper', 1)}`, `Q2FY26 ${sm('bed', 2)}% / ${sm('paper', 2)}%`],
    ['Inter-segment sales (% of yarn revenue)', f1(inter[0] / SG.yarn.r[0] * 100), f1(inter[1] / SG.yarn.r[1] * 100), 'Yarn sold to the towel and sheet units (FY26: 40.7%)'],
    ['Net debt, company basis (₹ cr)', '722', '1,025', 'Down ₹304 cr in the quarter (press release); ₹514 cr on Screener\'s basis incl. leases, with the TGCL stake at book'],
    ['Gross borrowings (₹ cr)', '1,368', '1,768 (Mar-26)', 'H1: working-capital loans cut by ₹331 cr, ₹70 cr of term loans repaid'],
    ['Cash from operations, H1 (₹ cr)', '798', '645 (H1FY26)', 'Working capital released ₹256 cr (₹158 cr in H1FY26); cash capex ₹102 cr; dividend ₹255 cr'],
    ['Inventory (₹ cr)', '1,078', '1,205 (Mar-26)', 'Mills usually restock cotton from October to March'],
    ['Capacity utilisation (%)', 'Budhni yarn 94; sheeting 58; paper 81', '–', 'Reg 30 disclosure, 2-Nov: 746,064 spindles, 504 looms, 479 TPD of paper'],
    ['ROCE, H1 annualised, standalone (%)', '16.9', '10.7 (FY26)', 'Company basis (investor presentation)'],
  ],
  src: [SRC.res, SRC.pr, SRC.ppt, SRC.cap],
};

const quotes = [
  ['Deepak Nanda, Managing Director', 'The quarter witnessed strong growth in profitability ... supported by our continued focus on operational excellence, cost optimization, product mix enhancement, and disciplined execution across businesses.', 'pr'],
  ['Deepak Nanda, Managing Director', 'Pleased to update that the Board has approved INR 4,650 crore expansion and modernization programme, underscoring our confidence in the long-term growth potential of the textile and paper sectors.', 'pr'],
  ['Deepak Nanda, Managing Director', 'The proposed investments include significant capacity additions in yarn, sheeting, and paper businesses, establishment of a new yarn manufacturing facility at Dhar, Madhya Pradesh, and development of a 60 MW hybrid renewable energy project.', 'pr'],
  ['Trident (Regulation 30 disclosure)', 'Mode of financing: From Internal Accruals/debt.', 'cap'],
  ['Trident (investor presentation)', 'Driving company-wide cost optimization initiatives to reduce conversion cost and enhance margins.', 'ppt'],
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
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Yarn revenue growth (%)', gl(A0, 'yarn'), gl(A, 'yarn')],
    ['Towel revenue growth (%)', gl(A0, 'towel'), gl(A, 'towel')],
    ['Bed sheet revenue growth (%)', gl(A0, 'bed'), gl(A, 'bed')],
    ['Paper and chemicals growth (%)', gl(A0, 'paper'), gl(A, 'paper')],
    ['Inter-segment sales (% of yarn)', A0.lineBuild.interPctOfYarn, A.lineBuild.interPctOfYarn],
    ['Finance cost (₹ cr)', A0.interest, A.interest],
  ],
};

// Valuation: same method and multiple; the bridge compares the per-share parts with the frozen initiation's.
const P = V.sotp.parts, P0 = FZ.forecast.dcf.sotp.parts, part = (ps, re) => ps.find(p => re.test(p.name)) || { perShare: 0, value: 0, metric: 0 };
const evP = part(P, /EBITDA/), ndP = part(P, /net debt/i), exP = part(P, /Expansion/), ev0 = part(P0, /EBITDA/), nd0 = part(P0, /net debt/i);
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf'), sotp = V.blend.methods.find(m => m.key === 'sotp');
const ND26 = 514; // Sep-26 net debt on our (Screener) basis: borrowings ₹1,368 cr + leases ₹65 cr - cash and deposits ₹655 cr - TGCL ₹263 cr
const mcap = PX * sh, mktMult = (mcap + ND26) / evP.metric, progPct = 4650 / mcap * 100;
const bearX = A.valuation.parts.find(p => p.key === 'expansion').adj.bear / sh;
const ech = i => Math.round(pct(ne[i], oe[i]));
const sg = (v, d = 0) => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(d); // signed, with a true minus
const mgo = i => old.ebitda[i] / old.sales[i] * 100, mgn = i => F.ebitda[i] / F.sales[i] * 100;
const out = {
  symbol: 'TRIDENT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: PX, priceDate: DATE,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Yarn lifts the margin to 18%, towels fall 21% and a ₹4,650 cr expansion arrives. Target ₹${n0(V.tp)} (was ₹${prev.tp}), BUY`,
  verdict: `A margin beat on a revenue miss: Q2 EBITDA ₹${n0(act.ebitda)} cr (${f1(mg(act))}%) against our ₹${n0(est.ebitda)} cr (${f1(mg(est))}%), revenue ${Math.round(-pct(act.rev, est.rev))}% below our path. We raise FY27E EPS by ${ech(0)}% and cut FY28-29E by ${-ech(1)}-${-ech(2)}% on towels; target ₹${n0(V.tp)} (was ₹${prev.tp}). At ₹${PX.toFixed(2)} the upside is ${Math.round(upside)}%: BUY, on a multiple the stock has not traded at since April 2025.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (${f1(pct(act.rev, y.rev))}% YoY, ${f1(pct(act.rev, q1.rev))}% QoQ), ${Math.round(-pct(act.rev, est.rev))}% below our path and ${Math.round(-pct(act.rev, mo.rev))}% below Motilal Oswal's: towels fell 21% YoY to ₹571 cr, the lowest of the last six quarters, while yarn (+10%), bed sheets (+19%) and paper (+17%) grew. H1 revenue is flat YoY against the +8.2% we had for FY27.`,
    `EBITDA before other income ₹${n0(act.ebitda)} cr, margin ${f1(mg(act))}% (+${Math.round((mg(act) - mg(y)) * 100)} bp YoY, +${Math.round((mg(act) - mg(q1)) * 100)} bp QoQ; 19.4% on the company's basis), ${Math.round(pct(act.ebitda, est.ebitda))}% above our ₹${n0(est.ebitda)} cr. Yarn earned an ${sm('yarn', 0)}% segment margin (${sm('yarn', 2)}% a year ago) and made ${Math.round(SG.yarn.e[0] / segE[0] * 100)}% of segment profit; towels earned ${sm('towel', 0)}% and paper ${sm('paper', 0)}% (Q1 ${sm('paper', 1)}%). PAT ₹${n0(act.pat)} cr (+93% YoY) against our ₹${n0(est.pat)} cr.`,
    `Cash came in: H1 operating cash ₹798 cr (₹256 cr of it from working capital), borrowings down ₹400 cr since March to ₹1,368 cr. Net debt ₹722 cr on the company's basis, ₹${ND26} cr on ours (with leases, the TGCL stake at book).`,
    `What changed: on 2-Nov the board approved in principle a ₹4,650 cr programme to Sep-2029 (${Math.round(progPct)}% of market value): a 199,680-spindle yarn plant at Dhar, +99,840 spindles at Budhni, +336 looms, +28 TPD of paper and 80 MW of wind and solar. We keep it out of our numbers and carry it at cost; the bear case writes off half.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's question was whether Q1's yarn-led margin would last. It did for a second quarter: yarn's segment margin rose to ${sm('yarn', 0)}%, and employee and other costs were 2-3% below a year ago. The revenue line went the other way. Towels, the largest home-textile line, fell 21% YoY and 11% QoQ although the US duty on Indian textiles was 10% through the quarter, and Trident held no call to explain it. Bed sheets (+19%) show the expanded plant filling slowly; loom utilisation is still 58%.`,
    `We cut FY27E revenue by ${Math.round(-pct(F.sales[0], old.sales[0]))}% to ₹${n0(F.sales[0])} cr (towels −7%, was +8%) but raise the margin to ${f1(mgn(0))}% (H2 ~${f1((F.ebitda[0] - act.ebitda - q1.ebitda) / (F.sales[0] - act.rev - q1.rev) * 100)}%), so FY27E EBITDA rises ${Math.round(pct(F.ebitda[0], old.ebitda[0]))}% and EPS ${ech(0)}%. FY28E and FY29E revenue are ${f1(-pct(F.sales[1], old.sales[1]))}% and ${f1(-pct(F.sales[2], old.sales[2]))}% lower (towels from a lower base) at a ${f1(mgn(1))}% margin (was ${f1(mgo(1))}% / ${f1(mgo(2))}%): EBITDA ${sg(pct(F.ebitda[1], old.ebitda[1]), 1)}% / ${sg(pct(F.ebitda[2], old.ebitda[2]), 1)}%, EPS ${sg(pct(ne[1], oe[1]), 1)}% / ${sg(pct(ne[2], oe[2]), 1)}%. The margin is the swing factor: the yarn spread depends on the new cotton crop, and paper's margin fell by a third in one quarter.`,
    `The ₹4,650 cr programme is ${Math.round(progPct)}% of market value and about ${f1(4650 / F.cfo[0])} years of FY27E operating cash. If most of it is borrowed, net debt could rise from ₹${ND26} cr to ₹3,000-3,500 cr by FY29 (our rough estimate, ~3x FY29E EBITDA). Budhni runs at 94%, so the extra spindles there have demand; but sheeting runs at 58% and gets 67% more looms, and Dhar adds 27% to spindle capacity in a cyclical yarn market. Trident added about ₹1,900 cr of gross block after FY21 and earns the EBITDA it earned in FY19. Until orders and funding are disclosed the programme is outside our capex, debt and revenue, carried at cost (zero NPV); the bear case writes off half (₹${f1(-bearX)} a share).`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${evP.mult}x Sep-28E EBITDA ₹${n0(evP.metric)} cr; net debt Sep-27E ₹${n0(-ndP.value)} cr; expansion programme ₹${n0(exP.value)} in base (bear −₹${n0(-bearX * sh)} cr)`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%, margin fading to 14%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: ${evP.mult}x Sep-28E EV/EBITDA (Trident's own one-year-forward median since April 2021, 19.99x, times the textile set's re-rating of 17.2%) less net debt at Sep-27E. Flag, as at initiation: that median rests on 17-23x paid before April 2025; at ₹${PX.toFixed(2)} the stock trades at ~${f1(mktMult)}x Sep-28E EBITDA, and Motilal Oswal (Neutral, ₹28, 21-Jul) uses 12x FY28E. Target ₹${n0(V.tp)} (was ₹${prev.tp}): ${sg(evP.perShare - ev0.perShare, 1).replace(/^(.)/, '$1₹')} a share from Sep-28E EBITDA (₹${n0(evP.metric)} cr, was ₹${n0(ev0.metric)} cr), ${sg(ndP.perShare - nd0.perShare, 1).replace(/^(.)/, '$1₹')} from lower net debt at Sep-27E (₹${n0(-ndP.value)} cr, was ₹${n0(-nd0.value)} cr). The stock closed at ₹${PX.toFixed(2)} on 3-Nov (NSE), +${f1(pct(PX, PX0))}% from ₹${PX0}, after touching ₹${HI} on 274 mn shares.`,
    scen: [['Bear', SC.bear.tp, `17x (25th percentile × the sector move), growth −3 pp and margin −2 pp a year, half the expansion written off (₹${f1(-bearX)} a share)`], ['Base', V.tp, `${evP.mult}x Sep-28E EBITDA; expansion carried at cost`], ['Bull', SC.bull.tp, `${evP.mult}x on growth +2 pp and margin +1.5 pp a year: towels recover, the yarn spread holds`]],
  },
  risks: [
    'Expansion: ₹4,650 cr approved in principle, funded by accruals and/or debt; Trident\'s last expansion did not lift EBITDA, and sheeting (58% utilised) gets 67% more looms.',
    `Yarn spread: yarn made ${Math.round(SG.yarn.e[0] / segE[0] * 100)}% of Q2 segment profit at an ${sm('yarn', 0)}% margin (6.1% in FY26); the new cotton crop can reverse it.`,
    'Towels: down 21% YoY with no explanation; five customers give 60-65% of home-textile sales and the US is the largest market.',
    `Paper: the segment margin fell from ${sm('paper', 1)}% to ${sm('paper', 0)}% in one quarter on weak realisations.`,
    'Valuation: 23.5x rests on 2021-25 history; the stock has traded at 11-15x since April 2025.',
  ],
  estimates,
  keyFinNote: 'EBITDA before other income (Screener basis); other income includes the share of TGCL\'s profit. Estimates exclude the ₹4,650 cr expansion approved in principle on 2-Nov-2026 (its capex, debt and capacity).',
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results and expansion disclosure (board meeting 10:30 am-4:00 pm IST), the 3-Nov press release and investor presentation, Motilal Oswal\'s 21-Jul-2026 estimates, and the 3-Nov NSE closing price (bhavcopy). Trident held no earnings call for the quarter.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TRIDENT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${PX} on ${DATE}, upside ${out.upside}%; est rev ${Math.round(est.rev)} / EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) / PAT ${Math.round(est.pat)} vs act ${Math.round(act.rev)} / ${Math.round(act.ebitda)} / ${act.pat}; EPS ${oe.map(v => v.toFixed(2)).join('/')} -> ${ne.map(v => v.toFixed(2)).join('/')}; mkt ${f1(mktMult)}x`);
