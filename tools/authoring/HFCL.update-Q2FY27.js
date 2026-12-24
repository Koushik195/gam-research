// HFCL Q2FY27 results update (dated 21-Oct-2026, the trading day after the 19-Oct-2026 results; 20-Oct was a market
// holiday, Dussehra). Writes data/raw/HFCL/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/HFCL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js HFCL && node tools/authoring/HFCL.update-Q2FY27.js && node src/model.js HFCL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HFCL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HFCL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-21';
if (M.meta.asOf !== DATE) throw new Error(`HFCL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 21-Oct-2026 close). The call was held on 19-Oct-2026 at 16:30 IST; its transcript was
// filed with the exchanges on 26-Oct-2026, so we cite the call itself.
const SRC = {
  ppt: { t: 'HFCL Q2FY27 earnings presentation, filed with BSE/NSE 19-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=52bcff6e-34cb-4d4b-88ca-a59046342f27.pdf' },
  call: { t: 'HFCL Q2FY27 earnings call, 19-Oct-2026 16:30 IST (hosted by Nuvama; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=476f5fb2-41fb-4fb2-9460-a53d12da4eb9.pdf' },
  seg: { t: 'NiftyTrader, 19-Oct-2026 15:52 IST (segment revenue and results from the results filing)', url: 'https://www.niftytrader.in/markets/hfcl-q2-fy27-results-profit-shift-telecom-products/' },
  bt: { t: 'Business Today, 20-Oct-2026 (Nuvama: BUY, target Rs410 from Rs380, 18x Q3FY28E EV/EBITDA)', url: 'https://www.businesstoday.in/markets/stocks/story/hfcl-shares-why-this-multibagger-stock-gets-53-upside-target-despite-290-jump-in-2026-562586-2026-10-20' },
  scr: { t: 'Screener.in quarterly results (consolidated; profit to owners = "Profit for EPS"; daily close 21-Oct-2026)', url: 'https://www.screener.in/company/HFCL/consolidated/' },
};

// GAM's implied Q2 estimate: FY27E at initiation less the reported Q1, spread evenly over Q2-Q4 (the initiation said
// management's Q1 run-rate would "hold", Telecom Products FY27E = Q1 annualised less a little). Revenue
// (7,673 - 1,915) / 3; operating EBITDA excl. other income (1,819 - 414) / 3; profit to owners (998 - 229) / 3.
// Segment path: Telecom (6,214 - 1,590) / 3; Turnkey ~Rs255 cr a quarter with ~Rs25 cr losses (initiation _why);
// Defence (350 - ~40) / 3. EPS on the 160.56 cr fully diluted shares used throughout the model.
const q1 = { rev: 1915, ebitda: 414, pat: 229, tp: 1590, tk: 280, tkRes: -87.5 };
const est = { rev: (init.estimates.sales[0] - q1.rev) / 3, ebitda: (init.estimates.ebitda[0] - q1.ebitda) / 3, pat: (init.estimates.pat[0] - q1.pat) / 3, tp: (6214 - 1590) / 3, tk: 255, tkRes: -25, def: (350 - 40) / 3 };
est.eps = est.pat / sh;
const act = { rev: 2541.8, ebitda: 630, oi: 27.5, pat: 363, patTotal: 394.2, tp: 2322.0, tpRes: 716.2, def: 54.9, tk: 136.1, tkRes: -122.6 };
act.eps = act.pat / sh;
const yoy = { rev: 1043.3, ebitda: 190, pat: 68, tp: 490.1, def: 29.7, tk: 506.8 };
yoy.eps = yoy.pat / sh; q1.eps = q1.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yoy.rev, q: q1.rev, f: 'n0' },
    { k: 'Telecom Products revenue (₹ cr)', a: act.tp, e: est.tp, c: null, y: yoy.tp, q: q1.tp, f: 'n0' },
    { k: 'Turnkey revenue (₹ cr)', a: act.tk, e: est.tk, c: null, y: yoy.tk, q: q1.tk, f: 'n0' },
    { k: 'Defence revenue (₹ cr)', a: act.def, e: est.def, c: null, y: yoy.def, q: null, f: 'n0' },
    { k: 'EBITDA excl. other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yoy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yoy), q: mg(q1), f: 'pct', bp: true, note: 'Company EBITDA incl. other income ₹658 cr (25.9%)' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yoy.pat, q: q1.pat, f: 'n0', note: 'Reported PAT ₹394 cr before ₹31 cr minorities' },
    { k: 'EPS, fully diluted (₹)', a: act.eps, e: est.eps, c: null, y: yoy.eps, q: q1.eps, f: 'n2', note: 'Reported diluted EPS ₹2.36' },
  ],
  note: 'GAM est. = FY27E at initiation less reported Q1, spread evenly over Q2-Q4 (revenue ₹1,919 cr, EBITDA ₹468 cr, PAT to owners ₹256 cr). EPS on 160.56 cr fully diluted shares (incl. the 7.5 cr promoter warrants). No pre-results consensus was found; Turnkey segment loss ₹123 cr (GAM path ~₹25 cr; Q1 ₹88 cr). Q1FY27 defence revenue not separately disclosed in our sources (H1 ~₹95 cr).',
  src: [SRC.ppt, SRC.seg, SRC.scr],
};

const ops = {
  verticals: [['Telecom Products revenue', r1((act.tp / q1.tp - 1) * 100), r1((act.tp / yoy.tp - 1) * 100)], ['Defence revenue', null, r1((act.def / yoy.def - 1) * 100)], ['Turnkey revenue', r1((act.tk / q1.tk - 1) * 100), r1((act.tk / yoy.tk - 1) * 100)], ['Consolidated revenue', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / yoy.rev - 1) * 100)]],
  geos: [['Telecom Products segment result', r1((act.tpRes / 484 - 1) * 100), r1((act.tpRes / 122.5 - 1) * 100)], ['EBITDA excl. other income', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / yoy.ebitda - 1) * 100)], ['Order book', r1((28911 / 26665 - 1) * 100), null], ['Exports', null, 493]],
  kpis: [
    ['Order book (₹ cr)', '28,911', '26,665', '+₹2,246 cr QoQ after ₹2,542 cr of billing: inflow ~₹4,800 cr'],
    ['OFC / data-centre share of order book (%)', '64', '', '57% of the order book is exports'],
    ['Telecom Products segment margin (EBIT, %)', r1(act.tpRes / act.tp * 100).toFixed(1), '30.4', 'EBITDA ~33% after ~₹49 cr depreciation'],
    ['Connectivity (data-centre interconnect) revenue (₹ cr)', '~300', 'nil', 'FY27 ₹800 cr+, FY28 ₹2,000 cr (management)'],
    ['Exports, YoY growth (%)', '~493', '', 'Exports ~63% of revenue; private customers ~92%'],
    ['Fibre / cable capacity (mn fkm)', '28 / 39', '28 / 34', 'To 43.1 / 62 mn fkm by Jul-2028; fibre at 100% utilisation'],
    ['Preform plant', '600 MT, ₹1,250 cr', '300 MT', 'Doubled and brought forward to Oct-2028; ~half of fibre needs'],
    ['Net profit margin (%)', '15.5', '12.8', 'Reported PAT incl. minorities'],
  ],
  src: [SRC.ppt, SRC.call, SRC.seg],
};

const quotes = [
  ['Mahendra Nahata, MD', 'Based on our current expectations and business visibility, we expect revenue growth of at least 80% in this financial year.', 'call'],
  ['Mahendra Nahata, MD', 'I want to emphasise that we do not see this quarter as a peak, but as the sustained phase of strong growth.', 'call'],
  ['Mahendra Nahata, MD', 'Prices in Q2 have really gone up. And I now see more or less stabilizing ... there may be some increase, but not as much as what you have seen in the previous quarters.', 'call'],
  ['Mahendra Nahata, MD', 'There may be some improvement in the margin, but there\'s no diamonds falling down from the sky.', 'call'],
  ['Mahendra Nahata, MD', 'Revenue this year ... INR500 crores to INR600 crores. Next year, we look at least INR2,000 crores. And aspiration is to take it in 3 years\' time frame to INR5,000 crores. [Defence]', 'call'],
  ['Mahendra Nahata, MD', 'This loss ... in the current quarter, next 2 quarters put together should not be more than INR75 crores to INR100 crores. [Turnkey] ... first quarter of next year, you would start seeing profit in this segment.', 'call'],
  ['Mahendra Nahata, MD', 'We are evaluating various strategic options with the objective of sharpening business focus, improving capital allocation and enabling each business to pursue its growth opportunities more effectively.', 'ppt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS, fully diluted (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Telecom Products revenue growth (%)', [112, 22, 12], [195, 20, 12]],
    ['Telecom Products EBITDA margin (%)', [32, 30, 28], [33, 31, 29]],
    ['Defence revenue (₹ cr)', [350, 900, 1500], [299, 1000, 1600]],
    ['Turnkey EBITDA margin (%)', [-15, 3, 5], [-42, 3, 5]],
    ['Capex (₹ cr)', [640, 615, 400], [800, 900, 600]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pct = (a, b) => Math.round((a / b - 1) * 100);
const out = {
  symbol: 'HFCL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-19', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A blow-out quarter: fibre for AI data centres doubles our FY27 profit path. EPS raised ${pct(ne[2], oe[2])}-${pct(ne[0], oe[0])}%, target to ₹${n0(V.tp)}, BUY`,
  verdict: `A large beat: revenue 32% and profit to owners 42% above our path, on Telecom Products and margins. We raise FY27-29E EPS by ${pct(ne[2], oe[2])}-${pct(ne[0], oe[0])}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${r1(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+144% YoY, +33% QoQ) against our ₹${n0(est.rev)} cr; Telecom Products ₹${n0(act.tp)} cr (+46% QoQ) on fibre volumes, ~20% higher fibre prices and the first ~₹300 cr of data-centre connectivity revenue.`,
    `EBITDA excl. other income ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q1 ${r1(mg(q1))}%, our path ${r1(mg(est))}%): Telecom Products earned ~33% even as Turnkey lost ₹${Math.abs(act.tkRes)} cr (BharatNet work not yet billed). Profit to owners ₹${act.pat} cr (+434% YoY) after ₹31 cr of minorities.`,
    'Guidance doubled in two quarters: FY27 revenue growth "at least 80%" (40% after Q1, ~20% at the start of the year), Q3 to grow QoQ, ₹10,000 cr revenue well before FY29. Order book ₹28,911 cr (+₹2,246 cr QoQ); capex plan raised to ~₹1,800 cr with the preform plant doubled to 600 MT.',
    `What changed: FY27E revenue +${pct(F.sales[0], old.sales[0])}% to ₹${n0(F.sales[0])} cr, a 33% Telecom margin held a year longer, and a board review (with E&Y) of the loss-making EPC business. Same 37.5x Sep-28E P/E; target +${pct(V.tp, prev.tp)}%.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that the AI fibre upcycle would carry FY27; Q2 says it is stronger and longer than we assumed. We had Telecom Products flat at the Q1 run-rate (₹1,540 cr a quarter); it grew 46% QoQ to ₹2,322 cr because the plant is full, fibre prices rose again (~20%) and data-centre connectivity started a quarter earlier than we modelled. With fibre at 100% utilisation and new lines only from 2027-28, H2 growth comes mainly from price, mix and cable de-bottlenecking: we model ₹2,350-2,400 cr a quarter, i.e. FY27E group revenue ₹' + n0(F.sales[0]) + ' cr (+' + pct(F.sales[0], 4949) + '% vs FY26), above the "at least 80%" guidance that management itself calls conservative.',
    'We do not extrapolate the price. Management says prices are "more or less stabilizing", long-term contracts reset yearly, preform contracts reset from Jan-2027 and global makers are adding capacity. So FY28E Telecom growth stays ~20% (capacity) and its margin fades 33% to 31% to 29% (was 32/30/28%). The earnings upgrade is therefore mostly FY27E/FY28E level, not a steeper slope: FY29E EPS grows only ' + pct(ne[2], ne[1]) + '% over FY28E.',
    'Two segments disappoint. Turnkey lost ₹210 cr in H1 and will lose another ₹75-100 cr in H2 (management), so FY27E group margin carries ~300 bp of EPC drag; the "strategic options" review could separate it (EPC restructuring recommendation due within weeks) which would lift reported margins. Defence (₹55 cr in Q2) is far behind the ₹500-600 cr aspiration: we cut FY27E to ~₹300 cr and keep FY28E at ₹1,000 cr, half management\'s "at least ₹2,000 cr", until the aerospace acquisition closes.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 37.5x P/E on Sep-28E EPS (HFCL's own forward-P/E median since 2021 x the sector's re-rating, HFCL.ctx.js). Only the earnings change: Sep-28E EPS rises from ₹8.6 to ₹${r1(pe.metric)}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 21-Oct-2026 close of ₹${r1(M.price.last)}; the stock trades at ${r1(M.price.last / ne[1])}x FY28E EPS. The DCF stays far below the price (as at initiation): heavy capex and working capital absorb cash, and a 12-year fade to an 18% margin cannot capture a cyclical peak. Nuvama, the only post-results target we found, is at ₹410 (EV/EBITDA); our target is above it. The stock closed ₹268.8 on 19-Oct (results came during market hours), ₹264.8 on 21-Oct.`,
    scen: [['Bear', SC.bear.tp, '26.5x: fibre prices reset lower in 2027-28 as global capacity arrives, Telecom margin falls ~6 pt, defence slips'], ['Base', V.tp, '37.5x Sep-28E'], ['Bull', SC.bull.tp, '37.5x on higher EPS: prices hold, connectivity reaches ₹2,000 cr, defence scales to management targets']],
  },
  risks: [
    'Fibre price cycle: Q2 margins include a ~20% fibre price rise; contracts reset yearly and Prysmian, Corning and Chinese makers are adding capacity. A reset would hit Telecom margins (bear: −6 pt).',
    'Customer concentration: ~70% of the export OFC book is from hyperscalers (management), led by one US$1.1 bn contract; a capex pause by one or two would show quickly.',
    'Preform and raw materials: preform contracts reset from Jan-2027; own preform only from Oct-2028 and for ~half of needs; germanium supply not yet contracted.',
    'Execution of a ₹1,800 cr capex plan and working capital (receivables ₹2,171 cr at Sep-2026) while turnkey losses continue; BharatNet billing depends on milestone approvals.',
    'Defence and corporate actions: the aerospace acquisition is not yet closed; the "strategic options" review (EPC restructuring, possible separation of businesses) could change the group structure.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 21-Oct-2026: the 19-Oct-2026 results filing and earnings presentation, the 19-Oct earnings call, results-day news (NiftyTrader 19-Oct, Business Today 20-Oct) and the 21-Oct closing price (Screener.in daily series; 20-Oct was a market holiday).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HFCL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)}`);
