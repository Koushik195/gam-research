// UNOMINDA Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results and call).
// Writes data/raw/UNOMINDA/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the
// model (new estimates, target, scenarios) are read from data/models/UNOMINDA.json; the old estimates are the
// initiation's, from history.json. Usage: node src/model.js UNOMINDA && node tools/authoring/UNOMINDA.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'UNOMINDA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UNOMINDA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`UNOMINDA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M.price.lastDate !== DATE) throw new Error(`UNOMINDA price is for ${M.price.lastDate}, not ${DATE}`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 6-Nov-2026). The call was held on 5-Nov-2026 (audio filed the same day);
// the transcript was filed with the exchanges on 11-Nov-2026, so we cite the call, not the transcript file.
const SRC = {
  ppt: { t: 'Uno Minda Q2 & H1 FY27 investor presentation and results, filed with NSE/BSE 5-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e43b9bf5-8b48-4c1b-bf72-fd11d4e77096.pdf' },
  call: { t: 'Uno Minda Q2 & H1 FY27 earnings call, 5-Nov-2026 (Sunil Bohra, Group CFO; audio filed 5-Nov-2026)', url: 'https://www.unominda.com/uploads/investor/analyst-call-audio/10048033.mp3' },
  axis: { t: 'Business Today, "Uno Minda: Axis Securities raises target price", 6-Nov-2026 12:44 IST', url: 'https://www.businesstoday.in/markets/stocks/story/uno-minda-axis-securities-raises-target-price-retains-buy-stance-post-q2-earnings-566126-2026-11-06' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated)', url: 'https://www.screener.in/company/UNOMINDA/consolidated/' },
};

// GAM's Q2FY27 estimate = the path implied by the initiation. FY27E revenue Rs23,432 cr less Q1 Rs5,557 cr leaves
// Rs17,875 cr for Q2-Q4 against Rs15,168 cr in Q2-Q4 FY26 (+17.8%); applied to Q2FY26 (Rs4,814 cr). EBITDA margin
// 11.3% (the initiation's Q2-Q4 path). Below EBITDA, a third of the FY27E remainder after Q1: D&A (801-177)/3,
// finance cost (200-46)/3, recurring other income (28-6)/3, JV share (270-48)/3, minorities (97-20)/3; tax 24.5%.
const est = { rev: 4814 * (23432 - 5557) / (4814 + 5018 + 5336) };
est.ebitda = est.rev * 0.113;
est.pat = (est.ebitda - (801 - 177) / 3 - (200 - 46) / 3 + (28 - 6) / 3) * (1 - 0.245) + (270 - 48) / 3 - (97 - 20) / 3;
est.eps = est.pat / sh;
// Axis Securities' Q2 estimates, implied by the beats it reported (revenue +12.4%, EBITDA +14.7%, adj. PAT +12.9%).
const cons = { rev: 6655 / 1.124, ebitda: 733 / 1.147, pat: 420 / 1.129 };
const act = { rev: 6655, ebitda: 733, pbtx: 511, jv: 60, pat: 420, eps: 7.25 };
const q1 = { rev: 5557, ebitda: 572, pbtx: 355, jv: 48, pat: 296, eps: 5.11 };
const q2fy26 = { rev: 4814, ebitda: 552, pbtx: 346, jv: 63, pat: 304, eps: 5.27 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Axis est.', 'Var. vs Axis', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT before JV share (₹ cr)', a: act.pbtx, e: null, c: null, y: q2fy26.pbtx, q: q1.pbtx, f: 'n0' },
    { k: 'Share of JV profit (₹ cr)', a: act.jv, e: (270 - 48) / 3, c: null, y: q2fy26.jv, q: q1.jv, f: 'n0' },
    { k: 'PAT, owners (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, diluted (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: Q2-Q4 revenue +17.8% YoY (FY27E ₹23,432 cr less Q1), EBITDA margin 11.3%, and a third of the remaining FY27E D&A, interest, JV share and minorities. Axis est. = Axis Securities\' estimates implied by the beats it reported (6-Nov-2026); no published poll was found. About ₹260-270 cr of Q2 revenue is aluminium price pass-through (CFO).',
  src: [SRC.ppt, SRC.call, SRC.axis, SRC.scr],
};

// Divisions (₹ cr): Q2FY27, Q1FY27, Q2FY26 from the presentation; growth in rupees (the page's column heads say CC).
const div = [['Switches', 1609, 1335, 1176], ['Lighting', 1381, 1153, 1106], ['Castings (alloy wheels, die casting)', 1441, 1090, 917], ['Green Mobility (EV, alternate fuel)', 649, 542, 321], ['Seating', 476, 408, 354], ['Others (sensors/ADAS, acoustics, moulding)', 1099, 1029, 940]];
const ops = {
  verticals: div.map(([k, a, q, y]) => [`${k}: ₹${n0(a)} cr`, r1((a / q - 1) * 100), r1((a / y - 1) * 100)]),
  geos: [
    ['India industry production', null, 18.0],
    ['India PV production', null, 25.0],
    ['India 2W production', null, 16.5],
    ['Exports from India (₹218 cr)', null, r1((218 / 123 - 1) * 100)],
    ['2W switch exports', null, 35.0],
    ['International: 9% of revenue', null, null],
  ],
  kpis: [
    ['Group revenue incl. JVs (₹ cr)', '8,186', '–', '+32% YoY'],
    ['4W alloy wheels / 2W alloy wheels (₹ cr)', '763 / 396', '–', '4W +64% YoY; 4W capacity 6.3 mn wheels pa (to ~9 mn)'],
    ['Aluminium die casting (₹ cr)', '282', '–', '+65% YoY; Bawal and Hosur capacity added'],
    ['4W switches, Uno Mindarika (₹ cr)', '617', '–', '+30%+ YoY; Farrukhnagar shift in FY27'],
    ['e-2W/e-3W EV systems (₹ cr)', '291', '–', '+53% YoY'],
    ['Raw material / sales (%)', r1(4499 / 6655 * 100).toFixed(1), r1(3706 / 5557 * 100).toFixed(1), 'Commodity pass-through at cost dilutes margin'],
    ['Employee cost / sales (%)', r1(753 / 6655 * 100).toFixed(1), r1(719 / 5557 * 100).toFixed(1), 'Lowest in years (12.5-13.5% earlier): operating leverage'],
    ['Net debt (₹ cr)', '2,415', '2,179 (Mar-26)', 'Net debt / equity 0.31x; H1 OCF ₹711 cr, capex ₹807 cr'],
    ['Project pipeline (₹ cr)', '5,287', '–', '₹1,628 cr spent by Sep-26; 16 projects'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Sunil Bohra, Group CFO', 'We delivered another stellar quarterly performance, achieving our highest ever quarterly revenue and profit.', 'call'],
  ['Sunil Bohra, Group CFO', 'The margin guidance what we have given at the beginning of the year of 11% plus-minus 50, we are holding onto that guidance despite the fact ... that because of the higher commodity prices, even though you are able to pass on ... it is actually margin dilutive.', 'call'],
  ['Sunil Bohra, Group CFO', 'Overall, the commodity price impact for the aluminum business is roughly around INR260 crores, INR270 crores.', 'call'],
  ['Sunil Bohra, Group CFO', 'Not only operating leverage is a driver, but ... the gross contribution also, we expect to improve as we move forward.', 'call'],
  ['Sunil Bohra, Group CFO', 'The profitability [of the TG JV] has been impacted due to its capitalization, wherein fixed cost, depreciation, and interest costs had significant impact.', 'call'],
  ['Sunil Bohra, Group CFO', 'Our target ROCE is roughly around 18%-20% pre-tax in the third full year of production.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [19.2, 17.9, 16.9], F.salesGrowth ? F.salesGrowth.map(r1) : [29.7, 16.0, 16.0]],
    ['Share of JV profit (₹ cr)', [270, 310, 350], [240, 300, 345]],
    ['Capex (₹ cr)', [1750, 1600, 1500], F.capex],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'UNOMINDA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record quarter: revenue +38%, well ahead of us. EPS up 7-9%, target to ₹1,270, but the stock got there first: HOLD',
  verdict: `A clear beat: revenue 17% and PAT 23% above our path. We raise FY27-29E EPS by ${r1(Math.min(...epsChg))}-${r1(Math.max(...epsChg))}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; after a 19% two-day rally the stock at ₹${n0(M.price.last)} is ${Math.abs(r1(up))}% above it: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+38% YoY, +20% QoQ) against our ₹${n0(est.rev)} cr: every division grew 17% or more. Castings +57% (new Kharkhoda and Bawal wheel lines, ~₹265 cr of aluminium pass-through), Green Mobility +102%, switches +37%, seating +34%; industry production +18%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+33%); margin 11.0%, 30 bp below our 11.3% path and 44 bp lower YoY as pass-through inflates sales, but up 73 bp QoQ on operating leverage (employee cost 11.3% of sales). Guidance of 11% ±50 bp held.`,
    `PAT (owners) ₹${n0(act.pat)} cr, +38% YoY, 23% above our ₹${n0(est.pat)} cr and 13% above Axis Securities; JV share flat at ₹60 cr (TG JV start-up costs). Net debt rose to ₹2,415 cr on ₹807 cr of H1 capex.`,
    `What changed: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}% to ₹${n0(F.sales[0])} cr (growth 29.7% from 19.2%); margins unchanged beyond FY27. The 35.5x Sep-28E P/E is kept; the stock now trades at ${r1(M.price.last / pe.metric)}x.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation thesis on execution (capacity comes on stream and fills: alloy wheels, die casting, EV systems, seating) and blows through our volume assumption. Industry production rose 18% on GST 2.0 and festive demand, and Uno Minda grew twice as fast. Some of the revenue beat is not earnings: about ₹265 cr is aluminium price pass-through at cost, which is why the margin was 11.0%, not 11.3%.',
    `Estimates: H1 revenue is ₹12,212 cr (+32%). We assume Q3 ₹6,550 cr and Q4 ₹6,740 cr (growth slowing to ~30% against the GST-boosted base), giving FY27E ₹${n0(F.sales[0])} cr, and 16% growth in FY28-29E (was 17.9%/16.9%: a bigger base inflated by commodity prices). EBITDA margin 11.0% for FY27E (was 11.1%), 11.4%/11.5% later, unchanged. We cut the JV share (₹240 cr from ₹270 cr in FY27E) for the TG JV start-up. Net: EPS +${r1(epsChg[0])}% / +${r1(epsChg[1])}% / +${r1(epsChg[2])}% for FY27-29E.`,
    'Capex rises by ₹250/200 cr in FY28-29E for the projects announced since August (Hosur die casting, Kharkhoda 2W wheels, Bangalore moulding, Bawal sunroof). This keeps net debt near ₹2,400 cr and holds the DCF cross-check down; management targets 18-20% pre-tax ROCE in each project\'s third year.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (35.5x P/E on Sep-28E EPS, derived at initiation from the stock's forward-P/E history) and roll nothing forward: only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(up)}% vs the 6-Nov-2026 close of ₹${n0(M.price.last)}: HOLD, at the bottom of the band. The stock rose 6% on 4-Nov and 12% on results day (₹1,124.5 on 3-Nov to ₹1,335 on 5-Nov). Post-results broker targets we found are higher (Axis Securities ₹1,525, BUY, 6-Nov-2026): before the results the street used 35-46x one-year-forward P/E, against our 35.5x.`,
    scen: [['Bear', SC.bear.tp, '31x: volumes flatten against the GST base, pass-through dilutes margin to ~10.5%'], ['Base', V.tp, '35.5x Sep-28E'], ['Bull', SC.bull.tp, '39x: high-single-digit volume growth, new plants on time, margin 12%']],
  },
  risks: [
    'Volumes: FY27 growth is flattered by GST 2.0 and festive demand; from Q3 the base includes the GST step.',
    'Commodity prices: aluminium and copper pass-through lags and dilutes margin; a reversal would cut reported revenue.',
    'Execution of 16 projects (₹5,287 cr pipeline): start-up losses, slower ramp-up (Khed EV powertrain, sunroof, CSN).',
    'JV earnings: TG JV start-up costs; Inovance EV JV depends on approvals.',
    'Valuation: at ~37x Sep-28E EPS the stock prices in sustained 15%+ growth; any slowdown would de-rate it.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results, investor presentation and earnings call, results-day news (Business Today, 6-Nov-2026), and the 6-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`UNOMINDA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.map(r1).join('/')}`);
