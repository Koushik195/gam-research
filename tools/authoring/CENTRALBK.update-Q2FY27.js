// CENTRALBK Q2FY27 results update (dated 19-Oct-2026, the first trading day after the Saturday 17-Oct-2026 results;
// the earnings call was held on the morning of 19-Oct-2026). Writes data/raw/CENTRALBK/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/CENTRALBK.json; old estimates are
// the initiation's (public/frozen/CENTRALBK.json, the model as published on 30-Sep-2026). Model basis: Screener consolidated.
// Usage: node src/model.js CENTRALBK && node tools/authoring/CENTRALBK.update-Q2FY27.js && node src/model.js CENTRALBK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CENTRALBK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CENTRALBK.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CENTRALBK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`CENTRALBK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios;
const OF = O.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => r1((a / b - 1) * 100);
const sgn = v => (v >= 0 ? '+' : '−') + Math.abs(v);

// Sources (all public by the 19-Oct-2026 close).
const SRC = {
  ppt: { t: 'Central Bank of India, Q2FY27 analyst presentation (BSE/NSE filing, 17-Oct-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/2209ca85-3b83-4ac8-822f-c71ea5e02c97.pdf' },
  call: { t: 'Central Bank of India Q2FY27 earnings call, 19-Oct-2026 (morning; transcript filed 23-Oct-2026, quoted from the call)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/f6dc8136-578c-47fe-82d8-661178e855ff.pdf' },
  news: { t: 'PSU Connect, results-day report: net profit +21% to ₹1,469 cr (from the exchange filing)', url: 'https://www.psuconnect.in/financial/central-bank-of-india-q2-results-net-profit-rises-21-to-1-469-cr' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price (19-Oct-2026 close ₹30.97)', url: 'https://www.screener.in/company/CENTRALBK/consolidated/' },
};

// Q2FY27 actual (consolidated, Screener) vs our implied Q2 estimate. GAM's Q2 estimate = the initiation's FY27E less Q1FY27
// actual, spread over Q2-Q4: NII grows at the constant QoQ rate q that makes Q2+Q3+Q4 equal FY27E NII less Q1; other income,
// opex and provisions are one-third of FY27E less Q1 each; tax 25.5% (the initiation's rate).
// Opex = the bank's standalone operating expenses (subsidiary costs are negligible); provisions = Screener "Expenses" less opex.
const q1 = { nii: 9726 - 5794, oi: 988, opex: 2715, exp: 3129, pbt: 1791, pat: 1325, patS: 1324 };
q1.prov = q1.exp - q1.opex; q1.ppop = q1.nii + q1.oi - q1.opex;
const rest = OF.nii[0] - q1.nii;
let q = 1.02; for (let i = 0; i < 60; i++) q = q - (q1.nii * (q + q * q + q * q * q) - rest) / (q1.nii * (1 + 2 * q + 3 * q * q));
const est = { nii: q1.nii * q, oi: (OF.otherIncome[0] - q1.oi) / 3, opex: (OF.opex[0] - q1.opex) / 3, prov: (OF.provisions[0] - q1.prov) / 3 };
est.ppop = est.nii + est.oi - est.opex; est.pbt = est.ppop - est.prov; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / 905.1;
const act = { nii: 10394 - 6227, oi: 1380, opex: 3258, exp: 3833, pbt: 1715, pat: 1488, patS: 1469 };
act.prov = act.exp - act.opex; act.ppop = act.nii + act.oi - act.opex; act.eps = act.pat / 905.1;
const y = { nii: 8777 - 5476, oi: 1470, opex: 2966, exp: 3291, pbt: 1479, pat: 1234, patS: 1213 }; // Q2FY26
y.prov = y.exp - y.opex; y.ppop = y.nii + y.oi - y.opex;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0', note: 'Standalone ₹4,146 cr (₹4,105 cr ex one-off interest)' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: 'Write-off recoveries ₹485 cr; treasury lower YoY' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: y.opex, q: q1.opex, f: 'n0', note: 'Retirement benefits ₹585 cr (Q1 ₹339 cr)' },
    { k: 'PPOP (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: y.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions excl. tax (₹ cr)', a: act.prov, e: est.prov, c: null, y: y.prov, q: q1.prov, f: 'n0', note: 'NPA ₹490 cr, standard ₹379 cr, SR write-back (₹336 cr)' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0', note: 'Tax rate 14% (Q1 26%)' },
    { k: 'PAT, standalone (₹ cr)', a: act.patS, e: null, c: null, y: y.patS, q: q1.patS, f: 'n0', note: 'As reported (+21% YoY)' },
    { k: 'EPS, consolidated (₹)', a: act.eps, e: est.eps, c: null, y: y.pat / 905.1, q: q1.pat / 905.1, f: 'n2' },
    { k: 'NIM, reported (%)', a: 3.01, e: 3.06, c: null, y: 2.89, q: 3.06, f: 'n2', bp: true, note: 'GAM est. = Q1 level held' },
    { k: 'Gross NPA (%)', a: 2.39, e: null, c: null, y: 3.01, q: 2.60, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: 0.31, e: null, c: null, y: 0.48, q: 0.49, f: 'n2', bp: true },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (consolidated): FY27E less Q1 actual over Q2-Q4 (NII ${sgn(r1((q - 1) * 100))}% QoQ; other income, opex and provisions one-third each), tax 25.5%. Opex is the bank's standalone figure; provisions = Screener expenses less opex. NIM and NPA ratios are the bank's standalone ratios; Q1 NIM 3.06% as stated in the initiation. No pre-results consensus was found. For opex, provisions and NPA ratios a negative variance is good.`,
  src: [SRC.ppt, SRC.scr, SRC.news],
};

// Operating metrics. Left: loan book (QoQ, YoY); right: deposits (QoQ, YoY).
const ops = {
  verticals: [
    ['Global advances (₹3,81,032 cr)', 7.5, 29.8],
    ['RAM (₹2,54,273 cr)', null, 21.1],
    ['  Retail (₹1,12,299 cr)', null, 24.5],
    ['  Agriculture (₹67,778 cr)', null, 19.9],
    ['  MSME (₹74,196 cr)', null, 17.4],
    ['Corporate (₹1,18,666 cr)', null, 42.0],
  ],
  geos: [
    ['Total deposits (₹5,08,509 cr)', null, 14.4],
    ['CASA (₹2,26,774 cr)', null, 9.2],
    ['Total business (₹8,89,541 cr)', null, 20.5],
  ],
  kpis: [
    ['NIM, reported (%)', '3.01', '3.06', 'Guidance above 3%; Q2FY26 2.89%'],
    ['Yield on advances / cost of deposits (%)', '7.87 / 4.60', '–', 'YoA −49 bp YoY; CoD −28 bp YoY'],
    ['CASA ratio (%)', '44.65', '–', 'Guidance 48% ±1%; FCNR(B) inflows ($927 mn)'],
    ['GNPA / NNPA (%)', '2.39 / 0.31', '2.60 / 0.49', 'PCR 97.16%'],
    ['Slippage ratio (%, quarterly)', '0.24', '–', 'Gross slippage ₹734 cr'],
    ['Credit cost (%, annualised)', '0.53', '–', 'Guidance up to 0.75%; Q2FY26 0.21%'],
    ['Cost-to-income (%)', '58.95', '–', 'Guidance below 56%; Q2FY26 62.42%'],
    ['Write-off recoveries (₹ cr)', '485', '–', 'Pool ₹31,301 cr; FY27 aim ₹2,500 cr+'],
    ['RoA / RoE (%)', '1.03 / 15.78', '–', 'Book value ₹41.15 a share'],
    ['CD ratio (%)', '73.4', '74', 'Net advances ₹3,73,070 cr vs deposits'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Kalyan Kumar, MD & CEO', 'In advances growth our guidance was 14% to 16% and we have achieved 29.83%… Cost-to-income ratio, we have given guidance for less than 56%, but here we could not match the guidance and closed at 58.95%.', 'call'],
  ['Kalyan Kumar, MD & CEO', 'ECL… approximately Rs.5000 to Rs.5500 Crores may be required… Out of that Rs.1,525 Crores, already we have kept an additional provision… whether we will take one time hit or will stagger it [is not decided].', 'call'],
  ['Kalyan Kumar, MD & CEO', 'Recovery in written off was Rs.485 Crores in this quarter… This year also I find sufficient ground… to recover 2,500 plus Crores… We may get Rs.700 Crores in this aviation account in this current quarter or next quarter.', 'call'],
  ['Kalyan Kumar, MD & CEO', 'I feel that treasury outlook would be challenged but it will contribute to the profitability as it has contributed this quarter also.', 'call'],
  ['Kalyan Kumar, MD & CEO', 'Our 61% loan book are linked to external benchmarking. In rising rate scenario… there are every likelihood that margin will increase. I am hopeful that our ROA is going to remain above one.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation model (public/frozen/CENTRALBK.json), new = this build.
const oe = OF.eps, ne = F.eps;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: OF.nii, neu: F.nii, f: 'n0' },
    { k: 'PPOP (₹ cr)', old: OF.ppop.map((v, i) => v + OF.otherIncome[i]), neu: F.ppop.map((v, i) => v + F.otherIncome[i]), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: OF.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' }, // rows[4] = EPS: the page's sidebar reads it
    { k: 'BVPS (₹)', old: OF.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: OF.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Net advances growth (%)', OF.aumGrowth, F.aumGrowth],
    ['Other income (₹ cr)', OF.otherIncome, F.otherIncome],
    ['Credit cost (bp)', OF.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['Opex / avg advances (bp)', OF.opexPct.map(v => v * 100), F.opexPct.map(v => v * 100)],
    ['Tax rate (%)', OF.taxRate, F.taxRate],
  ],
};

const m = k => V.blend.methods.find(x => x.key === k), pb = m('pb'), pe = m('pe'), jpb = m('jpb'), ri = m('ri');
const opb = O.forecast.dcf.blend.methods.find(x => x.key === 'pb');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'CENTRALBK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-17', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Loans +30%, PAT +21%: growth beats, other income and tax flatter. FY27E EPS ${sgn(r1(chg(ne[0], oe[0])))}%, target ₹${n0(V.tp)}; ${rating === prev.rating ? rating + ' retained' : 'to ' + rating}`,
  verdict: `A PAT beat that came from tax, not operations: consolidated PAT ₹${n0(act.pat)} cr was ${sgn(r1(chg(act.pat, est.pat)))}% vs our path, but PBT was ${sgn(r1(chg(act.pbt, est.pbt)))}%: NII beat (${sgn(r1(chg(act.nii, est.nii)))}%) on a loan book growing twice our pace, while other income (${sgn(r1(chg(act.oi, est.oi)))}%) missed and a 14% tax rate did the rest. We raise FY27E loan growth to 20% and EPS by ${r1(chg(ne[0], oe[0]))}% (FY28-29E ${sgn(r1(chg(ne[1], oe[1])))}% / ${sgn(r1(chg(ne[2], oe[2])))}%); Sep-28E book moves ${sgn(r1(chg(pb.metric, opb.metric)))}% and the target stays ₹${n0(V.tp)}. At ₹${M.price.last.toFixed(2)} the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} it: ${rating}${rating === prev.rating ? ' retained' : ' (from ' + prev.rating + ')'}.`,
  takeaways: [
    `NII ₹${n0(act.nii)} cr (consolidated; +${r1(chg(act.nii, y.nii))}% YoY, +${r1(chg(act.nii, q1.nii))}% QoQ), ${r1(chg(act.nii, est.nii))}% above our path: global advances +29.8% YoY (+7.5% QoQ; corporate +42%, RAM +21%) against guidance of 14-16%. NIM slipped 5 bp QoQ to 3.01%; deposits grew 14.4% and CASA only 9.2% (ratio 44.65%, below the 47-49% guided).`,
    `Other income ₹${n0(act.oi)} cr (${sgn(r1(chg(act.oi, y.oi)))}% YoY) was ${Math.abs(r1(chg(act.oi, est.oi)))}% short of our path: treasury fell YoY with mark-to-market losses on AFS bonds as yields rose, and write-off recoveries were ₹485 cr. Opex ₹${n0(act.opex)} cr (+20% QoQ on retirement benefits) left cost-to-income at 58.95%, above the <56% guidance; PPOP ₹${n0(act.ppop)} cr was ${sgn(r1(chg(act.ppop, est.ppop)))}% vs our path.`,
    `Asset quality clean: GNPA 2.39% (−21 bp QoQ), NNPA 0.31%, PCR 97.2%, slippage 0.24%. Provisions ₹${n0(act.prov)} cr include ₹379 cr on standard assets (growth) net of a ₹336 cr SR write-back; credit cost 0.53%. Tax at 14% (Q1 26%) lifted PAT; the presentation does not explain it.`,
    `What changed: FY27E loan growth 20% (was 16%), other income ₹${n0(F.otherIncome[0])} cr (was ₹${n0(OF.otherIncome[0])} cr), FY27E tax 22.5% (was 25.5%), FY28E credit cost 0.85% (was 0.8%) as the ECL need rises to ₹5,000-5,500 cr. Method and the 0.75x Sep-28E P/B multiple unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'At initiation we called Central Bank of India a cheap, recovering PSU bank whose ROE (~13%) was helped by write-off recoveries and a high CASA base, with three risks: growth outrunning deposits, a thin core margin, and the ECL transition from April 2027. Q2 sharpens all three. Loans grew 30% YoY against 14% deposit growth and CASA growth of only 9%; NIM fell to 3.01% despite the growth; and the ECL requirement went up to ₹5,000-5,500 cr, ₹3,500-4,000 cr of it still to be made.',
    `The quarter itself was good on the lines that matter for value: NII +27% YoY and NPAs at their lowest in over a decade. We lift FY27E PAT to ₹${n0(F.pat[0])} cr (was ₹${n0(OF.pat[0])} cr) on growth and a lower tax rate, net of lower other income, and FY28-29E to ₹${n0(F.pat[1])} / ${n0(F.pat[2])} cr (was ₹${n0(OF.pat[1])} / ${n0(OF.pat[2])} cr); H2FY27E PAT is ~₹${n0((F.pat[0] - q1.pat - act.pat) / 2)} cr a quarter. ROE ${r1(F.roe[0])}% / ${r1(F.roe[1])}% / ${r1(F.roe[2])}% (was ${r1(OF.roe[0])}% / ${r1(OF.roe[1])}% / ${r1(OF.roe[2])}%).`,
    'The debate is whether this pace can be funded without margin pressure. Management points to rising repo rates (61% of loans are on external benchmarks) to lift yields; we assume NIM broadly flat and growth back to 15% in FY28E as the CD ratio (73%) limits room. ECL is a book-value risk if taken in one go; we keep it in the P&L (FY28E credit cost 0.85%).',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `(ROE ${AS.valuation.sustainableRoe} − g ${AS.valuation.g}) ÷ (Ke ${r1(V.ke)} − g), Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: 0.75x Sep-28E book, the bank's own one-year-forward P/B median since Apr-2022 adjusted for the PSU-bank set's move (derivation in the initiation). Three weeks on, a quarter of faster growth with a slightly lower margin does not change that evidence. Sep-28E BVPS is ₹${r1(pb.metric)} (was ₹${r1(opb.metric)}), giving ₹${r1(pb.value)} and a rounded target of ₹${n0(V.tp)}, unchanged. At the 19-Oct-2026 close of ₹${M.price.last.toFixed(2)} (+0.3% from ₹30.88 before the results) the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} the target: ${rating}. No post-results broker target was found by the update date.`,
    scen: [['Bear', SC.bear.tp, '0.6x: corporate growth at thin spreads, NIM below 3%, agri/MSME slippage and a front-loaded ECL charge; long-run ROE 10%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '1.15x: growth holds, deposits reprice down, recoveries keep credit cost ~0.5%; long-run ROE 13.5%']],
  },
  risks: [
    'Upside: rising repo rates lift yields on the 61% of loans on external benchmarks; the ₹700 cr aviation recovery and ₹2,500 cr+ of write-off recoveries in FY27.',
    'Funding: loans +30% vs deposits +14% and CASA +9%; the CD ratio is 73% and LCR fell to 156%, so further growth needs dearer deposits or bonds.',
    'ECL: ₹3,500-4,000 cr still to provide from April 2027; a one-time hit to net worth would cut book value ~9% (our P/B base).',
    'Earnings quality: Q2 PAT leaned on a 14% tax rate and an SR write-back; treasury is weak while yields rise; cost-to-income is above guidance.',
    'Government: its ~81% holding must fall to 75%; a QIP (board approval up to ₹7,000 cr) would dilute at below book.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 17-Oct-2026 results and analyst presentation (BSE/NSE), the 19-Oct-2026 earnings call (held in the morning; quoted from the call, the transcript was filed on 23-Oct), results-day news, and the 19-Oct NSE closing price (Screener.in daily series). No consensus estimate or post-results broker note was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CENTRALBK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NII ${Math.round(est.nii)} vs ${act.nii}, OI ${Math.round(est.oi)} vs ${act.oi}, PPOP ${Math.round(est.ppop)} vs ${act.ppop}, prov ${Math.round(est.prov)} vs ${act.prov}, PBT ${Math.round(est.pbt)} vs ${act.pbt}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${ne.map((v, i) => chg(v, oe[i])).join('/')}`);
