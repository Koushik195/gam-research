// Gujarat Fluorochemicals (FLUOROCHEM) Q2FY27 results update, dated 4-Nov-2026 (the trading day after the 3-Nov-2026 results
// and earnings call). Writes data/raw/FLUOROCHEM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target
// and scenarios are read from data/models/FLUOROCHEM.json; old estimates are the initiation's (history.json events[0]).
// Usage: node src/model.js FLUOROCHEM && node tools/authoring/FLUOROCHEM.update-Q2FY27.js && node src/model.js FLUOROCHEM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FLUOROCHEM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FLUOROCHEM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`FLUOROCHEM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 4-Nov-2026 close). The call was held on 3-Nov-2026 16:30 IST; the transcript was filed on 6-Nov-2026.
const SRC = {
  ppt: { t: 'GFL Q2FY27 investor presentation, filed with BSE/NSE 3-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d3e3e5d7-6e5f-4464-9189-2f73224fcb81.pdf' },
  call: { t: 'GFL Q2 and H1 FY27 earnings call, 3-Nov-2026 16:30 IST (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=dcf9b749-2455-440a-a837-6d15a0b4d871.pdf' },
  pl: { t: 'Prabhudas Lilladher, Q2FY27 result update, 3-Nov-2026 (PL estimate and consensus; HOLD, TP Rs4,548)', url: 'https://www.plindia.com/ResReport/FLUOROCH-3-11-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price chart (4-Nov-2026 close Rs4,613.30)', url: 'https://www.screener.in/company/FLUOROCHEM/consolidated/' },
};

// Q2FY27 actual vs the quarterly path implied by the initiation. GAM's Q2 estimate = the initiation's FY27E segment revenue less
// Q1FY27 actual, spread evenly over Q2-Q4 (we assumed an H2 volume step-up in fluoropolymers offset by a seasonally weaker Q2-Q3 in
// refrigerants): fluoropolymers (3,148.8 x 1.15 - 914) / 3 = Rs902 cr; fluorochemicals (1,073.6 x 1.70 - 458) / 3 = Rs456 cr;
// bulk (637.4 x 1.07 - 164) / 3 = Rs173 cr; other operating revenue (126.6 - 38) / 3 = Rs30 cr; battery materials Rs25 cr
// (FY27E Rs220 cr ramping 14 / 25 / 60 / 120). Chemicals EBITDA margin 29%; battery EBITDA (-110 + 30) / 3 = -Rs27 cr.
// PAT: depreciation Rs105 cr, interest (170 - 26) / 3 = Rs48 cr, other income (50 - 12) / 3 = Rs13 cr, tax 28%.
const SH = 10.985; // crore shares (109.85 mn)
const est = { fp: (3148.78 * 1.15 - 914) / 3, fc: (1073.64 * 1.70 - 458) / 3, bulk: (637.39 * 1.07 - 164) / 3, oth: (120.57 * 1.05 - 38) / 3, ev: 25 };
est.chem = est.fp + est.fc + est.bulk + est.oth; est.rev = est.chem + est.ev;
est.ebitda = est.chem * 0.29 + (-110 + 30) / 3;
est.pat = (est.ebitda - 105 - (170 - 26) / 3 + (50 - 12) / 3) * 0.72; est.eps = est.pat / SH;
// Actuals: company presentation and Screener. Q2FY26 EBITDA and PAT are the company's restated figures (Note 4 of the results).
const act = { rev: 1760, ebitda: 473, pat: 240, eps: 22.12, chem: 1723, chemEbitda: 505, fc: 607, fp: 931, ev: 37 };
const q1 = { rev: 1588, ebitda: 426, pat: 219, eps: 20.12, chem: 1574, chemEbitda: 456, fc: 458, fp: 914, ev: 14 };
const ly = { rev: 1210, ebitda: 358, pat: 169, eps: 169 / SH, chem: 1210, chemEbitda: 381, fc: 258, fp: 764, ev: null };
const mg = o => o.ebitda / o.rev * 100;
const cons = { rev: 1640, m: 28.0 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0', note: 'Consensus as quoted by PL' },
    { k: 'Fluoropolymers revenue (₹ cr)', a: act.fp, e: est.fp, c: null, y: ly.fp, q: q1.fp, f: 'n0' },
    { k: 'Fluorochemicals revenue (₹ cr)', a: act.fc, e: est.fc, c: null, y: ly.fc, q: q1.fc, f: 'n0' },
    { k: 'Battery materials revenue (₹ cr)', a: act.ev, e: est.ev, c: null, y: null, q: q1.ev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.rev * cons.m / 100, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Consensus EBITDA = consensus revenue x 28% margin' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.m, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation\'s FY27E segment revenue less Q1 actual, spread evenly over Q2-Q4; Chemicals EBITDA margin 29%, battery EBITDA -₹27 cr, tax 28%. Consensus (revenue ₹1,640 cr, EBITDA margin 28%) as quoted by Prabhudas Lilladher; PL\'s own estimate was revenue ₹1,603 cr, EBITDA ₹445 cr, PAT ₹218 cr. Q2FY26 EBITDA and PAT as restated by the company.',
  src: [SRC.ppt, SRC.scr, SRC.pl],
};

const g = (a, b) => (a == null || b == null ? null : r1((a / b - 1) * 100));
const ops = {
  verticals: [
    ['Fluoropolymers revenue', g(931, 914), g(931, 764)],
    ['Fluorochemicals revenue', g(607, 458), g(607, 258)],
    ['Bulk chemicals revenue', g(151, 164), g(151, 158)],
    ['Chemicals segment revenue', g(act.chem, q1.chem), g(act.chem, ly.chem)],
    ['Battery materials revenue', g(37, 14), null],
    ['Consolidated revenue', g(act.rev, q1.rev), g(act.rev, ly.rev)],
  ],
  geos: [
    ['Chemicals segment EBITDA', g(act.chemEbitda, q1.chemEbitda), g(act.chemEbitda, ly.chemEbitda)],
    ['Consolidated EBITDA', g(act.ebitda, q1.ebitda), g(act.ebitda, ly.ebitda)],
    ['Chemicals segment PAT', null, g(290, 199)],
    ['Consolidated PAT', g(act.pat, q1.pat), g(act.pat, ly.pat)],
  ],
  kpis: [
    ['Chemicals EBITDA margin (%)', r1(act.chemEbitda / act.chem * 100).toFixed(1), r1(q1.chemEbitda / q1.chem * 100).toFixed(1), 'Q2FY26: 31.5%; the initiation assumes 29% for FY27E'],
    ['Battery materials revenue / EBITDA (₹ cr)', '37 / (32)', '14 / (30)', 'Battery PAT -₹50 cr (Q2FY26 -₹30 cr); LiPF6 to five global electrolyte makers'],
    ['Gross margin (%)', '64.4', '66.3', 'Q2FY26 71.2% (PL): higher raw material cost and the R32 mix'],
    ['R32 utilisation', 'Ramping', 'Ramping', 'Initial planned capacity fully used by end-Q3FY27 (call)'],
    ['R134a start', 'Q4FY27', 'End-FY27', 'On track (call)'],
    ['RoCE, H1 (%)', '17.2', '14.1 (FY26)', 'RoE 16.4% (FY26 12.2%)'],
    ['Working capital (days)', '152', '192 (Mar-26)', '-40 days'],
    ['FY27 capex (₹ cr)', '~2,400 (GAM)', '3,150 (plan)', 'Battery ₹2,100 cr slips 1-1.5 quarters; chemicals ₹800 cr about half spent'],
  ],
  src: [SRC.ppt, SRC.call, SRC.pl],
};
// The page labels these two tables "Industry vertical" / "Geography" with "QoQ CC / YoY CC" columns (TCS layout): here the left
// table is segment revenue and the right table profit lines, both plain % growth.

const quotes = [
  ['Bir Kapoor, CEO & Deputy MD', 'We had guided for an annual growth of 17% to 20% in our fluoropolymers business. We are pleased to have delivered 22% year-on-year growth this quarter and we remain confident of sustaining this growth trajectory going forward.', 'call'],
  ['Kapil Malhotra, Business Head, Fluoropolymers', 'We feel that the growth momentum, which we have been advocating will continue for the next couple of years.', 'call'],
  ['Bir Kapoor, CEO & Deputy MD', 'The initial phase of capacity that we had planned in R-32 will get fully utilized by the end of this quarter ... which is quarter 3.', 'call'],
  ['Bir Kapoor, CEO & Deputy MD', 'So the plan of INR2,100 crores is on, but it will not happen completely in this financial year.', 'call'],
  ['Bir Kapoor, CEO & Deputy MD', 'The larger capacity of LFP would only get commenced ... towards the quarter 3 of next financial year. The impact of that we will only see towards the end of FY \'28 or probably beginning of FY \'29.', 'call'],
  ['Akhil Jindal, Group CFO', 'Another INR1,200 crores need to be raised over the next 18 to 24 months. And the debt will be around INR1,500 crores, of which INR900 crores is already raised.', 'call'],
  ['Bir Kapoor, CEO & Deputy MD', 'Fortunately or unfortunately, our revenues are tied up to the end product ramp-up where we have seen some delays.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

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
    ['Fluoropolymers revenue growth (%)', [15, 16, 15], [18, 17, 15]],
    ['Fluorochemicals revenue growth (%)', [70, 18, 4], [110, 10, 3]],
    ['Bulk chemicals revenue growth (%)', [7, 5, 5], [-2, 4, 4]],
    ['Battery materials revenue (₹ cr)', [220, 1001, 2202], [220, 801, 2002]],
    ['Capex (₹ cr)', [3150, 2400, 1500], [2400, 3100, 1500]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'FLUOROCHEM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'R32 carries a clean beat; battery ramp slips again. EPS up 6-14%, target to ₹3,390, SELL retained',
  verdict: `A clear beat: revenue 11% and PAT 17% above our path, on refrigerants. We raise FY27-29E EPS by ${Math.round((ne[2] / oe[2] - 1) * 100)}-${Math.round((ne[0] / oe[0] - 1) * 100)}% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(up)}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+45% YoY, +11% QoQ), 11% above our ₹${n0(est.rev)} cr and 7% above consensus. Fluorochemicals did it: ₹607 cr (+135% YoY, +33% QoQ) as the doubled R32 plant ran hard; the seasonal Q2 dip we assumed did not come. Fluoropolymers +22% YoY but only +2% QoQ; bulk chemicals -5% YoY.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+32% YoY) at a 26.9% margin: in line with our path (26.9%; Chemicals 29.3% vs our 29%) but 110 bp below consensus (28%); gross margin fell 680 bp YoY on raw materials and mix. PAT ₹${n0(act.pat)} cr (+42% YoY), 17% above our ₹${n0(est.pat)} cr.`,
    'Battery materials ₹37 cr revenue (Q1 ₹14 cr) with EBITDA -₹32 cr. LiPF6 is selling, but binders start only in Q4FY27, the large LFP plant in ~Q3FY28 and the anode is on hold; ₹2,100 cr of FY27 battery capex slips 1-1.5 quarters.',
    `What changed: refrigerants are bigger and earlier (FY27E fluorochemicals +110%, was +70%), battery revenue later (FY28E ₹800 cr, was ₹1,000 cr). Net EPS +14% / +11% / +6% for FY27-29E. The 32x Sep-28E P/E is unchanged; at ${n0(M.price.last / ne[1])}x FY28E EPS the stock already prices a battery ramp the company keeps deferring.`,
  ],
  results, ops, quotes,
  view: [
    'The core chemicals business is running ahead of our initiation case. R32 volumes doubled with the new capacity and management says pricing is "stable in the near term"; fluoropolymers grew 22% YoY with a better mix (FKM, PFA, modified PTFE for semiconductors and data centres). We had not expected Q2 refrigerant revenue to rise; we now model fluorochemicals at ~₹2,255 cr for FY27E. Beyond FY27 the HFC freeze from 2028 caps refrigerant volumes, so the upgrade is mostly a level shift, not a higher growth rate: FY28E +10%, FY29E +3%.',
    'Battery materials, the bulk of the long-term case and of the capital, slipped again. Revenue is ₹51 cr in H1 against ₹6,000 cr of planned investment; binder supplies move to Q4FY27, the large LFP capacity to ~Q3FY28 with "impact ... towards the end of FY\'28 or probably beginning of FY\'29", and the anode is on hold. We cut FY28E battery revenue to ₹800 cr (from ₹1,000 cr) and FY29E to ₹2,000 cr, keep the margin path (-50% / 5% / 14%) and move ₹750 cr of capex from FY27E to FY28E. Funding is in place for ~12-18 months; another ~₹1,200 cr of equity is to be raised over 18-24 months.',
    'Net, FY27E EPS rises 14% (refrigerants), FY28E 11% and FY29E 6% (the battery delay offsets more of the chemicals upgrade each year). The thesis does not change: a strong chemicals franchise, but at ₹4,613 the market capitalises the battery business near management\'s full potential. The stock rose 6.7% over 3-4 Nov (from the 2-Nov close of ₹4,324) on the results.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 32x Sep-28E EPS, set at initiation from GFL's own trough-free forward P/E median (44.5x) cut by the ~28% de-rating of listed chemical peers. Five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 4-Nov-2026 close of ₹${n0(M.price.last)}: SELL by the house rule. The only post-results broker note we found, Prabhudas Lilladher (HOLD, ₹4,548 at 48x Sep-28E EPS), is well above us; our FY28E EPS (₹${r1(ne[1])}) is above PL's (₹86.0), so the gap is the multiple.`,
    scen: [['Bear', SC.bear.tp, '25x: battery qualification slips another year, refrigerant prices fall in the 2027 "free year", Chemicals margin ~26%'], ['Base', V.tp, '32x Sep-28E'], ['Bull', SC.bull.tp, '45x: battery materials ramp near plan, fluoropolymers ~21% a year, R32 prices hold']],
  },
  risks: [
    'Upside: battery materials qualify faster (binders from Q4FY27, LFP capacity earlier), or the market keeps paying a 45-50x multiple for the energy-transition option.',
    'Upside: R32 and R22 prices stay firm through the 2027 "free year" and R134a ramps quickly; AGC\'s proposed UK fluoropolymer exit adds volume.',
    'Downside to the core: new Indian R32 capacity (Navin, SRF) in 2027 and the HFC freeze from 2028; Chinese fluoropolymer pricing.',
    'Balance sheet: ₹5,500 cr of capex over FY27-28E with ~₹1,200 cr of battery equity still to be raised; dilution at the subsidiary level.',
    'Raw-material cost (gross margin down 680 bp YoY) and lithium-linked LiPF6 pricing (pass-through by formula, per management).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results and investor presentation, the 3-Nov-2026 earnings call (quoted from the transcript filed afterwards), Prabhudas Lilladher\'s 3-Nov-2026 result note, and the 4-Nov closing price (Screener.in daily chart).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`FLUOROCHEM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${ne.map((v, i) => r1((v / oe[i] - 1) * 100)).join('/')}`);
