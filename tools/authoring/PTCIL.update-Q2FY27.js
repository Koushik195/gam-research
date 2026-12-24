// PTC Industries Q2FY27 results update (dated 16-Nov-2026, the trading day after the board approved the results on Saturday
// 14-Nov-2026). Writes data/raw/PTCIL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/PTCIL.json; old estimates are the initiation's (history.json events[0]).
// Usage: node src/model.js PTCIL && node tools/authoring/PTCIL.update-Q2FY27.js && node src/model.js PTCIL
// Do NOT run tools/authoring/PTCIL.js (the initiation script has no as-of guard; it would rewrite the 30-Sep text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PTCIL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PTCIL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`PTCIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const px = M.price.last, upside = r1(V.upside);

// Sources (all public by the close on 16-Nov-2026). PTC held no earnings call for the quarter (none filed with the
// exchanges or listed on Screener); management's words are the Chairman's statement in the results presentation.
const SRC = {
  ppt: { t: 'PTC Industries Q2 & H1FY27 results presentation, filed with NSE/BSE 16-Nov-2026 (11:27 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f4074866-393e-449e-8833-9ffefa2f0457.pdf' },
  bnt: { t: 'Business News Today, 16-Nov-2026 (results approved by the board on 14-Nov-2026; segment figures)', url: 'https://business-news-today.com/ptc-industries-q2-profit-jumps-83-as-aerospace-growth-drives-margins-higher/' },
  std: { t: 'Results-day reports of the standalone results (revenue ₹130.68 cr, PAT ₹4.72 cr), e.g. Univest, Nov-2026', url: 'https://univest.in/blogs/ptc-industries-q2-results-fy27-pat-33-crore' },
  qip: { t: 'QIP allotment, 9-Oct-2026: 8,54,700 shares at ₹21,060 (BSE filing, as summarised by Arthneeti)', url: 'https://www.arthneeti.com/announcements/ptc-industries-ltd-announcement-under-regulation-30-lodr-allotment-09-oct-2026' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income) and daily closes (13-Nov ₹24,365; 16-Nov ₹23,850)', url: 'https://www.screener.in/company/PTCIL/consolidated/' },
};

// Q2FY27 actual vs the path implied by the initiation. GAM est. = initiation FY27E less Q1FY27 actual, spread evenly over
// Q2-Q4 (the initiation gave no quarterly phasing): revenue (880 - 191.8) / 3, EBITDA (228 - 49) / 3, PAT (127 - 29.2) / 3,
// EPS on the 1.4993 cr pre-QIP shares.
const ini = init.estimates;
const q1 = { rev: 191.8, ebitda: 49.0, pat: 29.19, eps: 19.47 };
const est = { rev: (ini.sales[0] - q1.rev) / 3, ebitda: (ini.ebitda[0] - q1.ebitda) / 3, pat: (ini.pat[0] - q1.pat) / 3 };
est.eps = est.pat / 1.4992549;
const act = { rev: 224.32, ebitda: 56.30, pat: 33.28, eps: 22.2, pbt: 40.43 };
const q2fy26 = { rev: 124.63, ebitda: 25.73, pat: 18.14, eps: 12.11 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: 5, e: 4, c: null, y: 8, q: 5, f: 'n1' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: null, c: null, y: 22.97, q: 37, f: 'n1' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = initiation FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (₹880 cr revenue, ₹228 cr EBITDA, ₹127 cr PAT for FY27E). EBITDA on Screener\'s basis, before other income; the company reports ₹61.4 cr and 26.7% on total income (₹229.4 cr). No pre-results consensus was published for this small-cap. Reported EPS is on weighted shares; the QIP shares (allotted 9-Oct-2026) count from Q3.',
  src: [SRC.ppt, SRC.bnt, SRC.scr],
};

const ops = {
  verticals: [['Consolidated revenue', 17.0, 80.0], ['Aerolloy Technologies (total income)', 22.3, 213.3], ['Trac Precision, UK (total income)', 0.7, null], ['PTC standalone (revenue)', null, 74.8]],
  geos: [['Consolidated EBITDA', 14.9, 118.8], ['Consolidated PAT', 14.0, 83.5], ['Aerolloy PAT', null, 213.6], ['PTC standalone PAT', null, -42.2]],
  kpis: [
    ['Tables above: growth in %', 'QoQ | YoY', '', 'Reported rupee growth (the column headers say CC); PTC gives no geography split'],
    ['Aerolloy total income (₹ cr)', '90.9', '74.3', 'Q2FY26 ₹29.0 cr; titanium and superalloy castings, ingots, mill products'],
    ['Aerolloy EBITDA (₹ cr) / margin', '42.8 / 47.1%', '~33 / ~45%', 'PAT ₹30.4 cr: ~91% of group PAT'],
    ['Trac Precision total income (₹ cr)', '71.9', '71.4', 'UK machining; flat QoQ'],
    ['Trac EBITDA (₹ cr) / margin', '2.7 / 3.7%', '~6.1 / 8.5%', 'Margin fell back after Q1\'s recovery'],
    ['Standalone revenue / PAT (₹ cr)', '130.7 / 4.7', 'n.a.', 'Q2FY26 ₹74.8 cr / ₹8.2 cr: growth largely intra-group supply'],
    ['Company EBITDA margin on total income', '26.7%', '27.5%', 'H1FY27 27.1% (+495 bp YoY)'],
    ['Effective tax rate', '17.7%', '~21%', 'Aerolloy on the new-manufacturing regime'],
    ['QIP (Oct-2026)', '₹1,800 cr', '', '8,54,700 shares at ₹21,060, >5x subscribed; shares now 1,58,47,249 (+5.7%)'],
    ['New programmes', 'Airbus; Safran LEAP', '', 'Airbus titanium castings agreement (A320neo, A330neo, A350); LEAP development order (Oct-2026)'],
  ],
  src: [SRC.ppt, SRC.bnt, SRC.std, SRC.qip],
};

const quotes = [
  ['Sachin Agarwal, Chairman & MD', 'Q2FY27 marked another quarter of strong execution for PTC Industries, with healthy growth across revenue, profitability and margins.', 'ppt'],
  ['Sachin Agarwal, Chairman & MD', 'Our agreement with Airbus and the development order from Safran Aircraft Engines for the LEAP programme take fully machined, ready-to-fit titanium castings from Aerolloy into the world\'s leading commercial aircraft and engine programmes.', 'ppt'],
  ['Sachin Agarwal, Chairman & MD', 'The ₹1,800 crore QIP ... gives us the financial strength to pursue the next phase of growth, both organically and through carefully considered strategic opportunities.', 'ppt'],
  ['Sachin Agarwal, Chairman & MD', 'These are capabilities that take years to build, qualify and establish.', 'ppt'],
  ['Results presentation (Safran LEAP)', 'Potential long-term serial production follows successful development and qualification.', 'ppt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json, on 1.4993 cr pre-QIP shares), new = this build (1.5847 cr post-QIP).
const old = init.estimates;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: old.eps, neu: F.eps, f: 'n1' },
  ],
  drivers: [
    ['Aerolloy revenue (₹ cr)', [400, 720, 1150], [370, 680, 1100]],
    ['Trac EBITDA margin (%)', [8, 9, 10], [5, 8, 9]],
    ['Interest cost (₹ cr)', [26, 56, 85], F.interest.map(r1)],
    ['Other income (₹ cr)', [16, 14, 14], F.otherIncome.map(r1)],
    ['Shares (lakh)', [149.9, 149.9, 149.9], [sh, sh, sh].map(v => r1(v * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const qipPs = 1800 / sh;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = F.eps.map((e, i) => Math.round((e / old.eps[i] - 1) * 100));
const out = {
  symbol: 'PTCIL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-14', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Aerolloy carries the quarter; the QIP removes the debt we had modelled. Target up to ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `In line: revenue 2% and EBITDA 6% below our path, PAT 2% above on a lower tax rate. Revenue is cut ~5% a year, but the ₹1,800 cr QIP replaces the borrowings we had modelled, so EPS rises ${epsChg[0]}% / ${epsChg[1]}% / ${epsChg[2]}% (FY27-29E) after 5.7% dilution. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(px)} the upside is ${Math.round(upside)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${act.rev} cr (+80% YoY, +17% QoQ), EBITDA ₹${act.ebitda} cr at 25.1% (our path 26.0%; Q2FY26 20.6%), PAT ₹${act.pat} cr (+83.5% YoY, +14% QoQ). H1 revenue ₹416 cr is 47% of our old FY27E.`,
    'Aerolloy is the story: total income ₹90.9 cr (+213% YoY, +22% QoQ) at a 47.1% EBITDA margin and ₹30.4 cr PAT, ~91% of group profit. Trac (UK) was flat at ₹71.9 cr with EBITDA down to ₹2.7 cr (3.7%); standalone PAT fell 42% YoY.',
    'Programmes: an Airbus agreement for titanium castings (A320neo, A330neo, A350) and a Safran LEAP development order (Oct-2026). Both are development and qualification steps; serial revenue comes later.',
    `What changed: the ₹1,800 cr QIP (9-Oct-2026, at ₹21,060) funds the capex and working capital we had put on debt. We cut revenue ~5%, lift FY28-29E margins on Aerolloy's mix, and cut interest; EPS up ${epsChg[1]}% for FY28E on 5.7% more shares. 135x Sep-28E P/E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis that Aerolloy decides the value: it grew 22% QoQ at a 47% margin and now earns nine-tenths of group profit. Revenue is a little behind the ramp we had assumed (H1 Aerolloy ₹165 cr against our old ₹400 cr for the year), and Trac\'s margin slipped back to ~4%. Without an earnings call, management has given no FY27 guidance to test this against.',
    'Estimates: Aerolloy revenue is cut to ₹370 / 680 / 1,100 cr (FY27-29E, from 400 / 720 / 1,150) because Airbus and LEAP are development orders, but its margin is raised to 45 / 44 / 43%; Trac to 5% for FY27E. Group revenue falls ~5% a year; EBITDA margin is 25.5% in FY27E (was 25.9%) and 31.4% / 34.1% in FY28-29E (was 30.5% / 32.9%).',
    `The balance sheet is the bigger change. The initiation left the Jun-2026 QIP approval out because it had not launched; we funded working capital (~110% of revenue) and capex with debt, giving interest of ₹56 / 85 cr in FY28-29E. The QIP has now raised ₹1,800 cr, so interest falls to ~₹20 cr and treasury income rises in FY27E. We take only part of the treasury income in FY28-29E (₹35 / 25 cr): the proceeds are for capex, working capital and "strategic opportunities", and a 135x P/E should not capitalise interest on cash that is meant to be spent.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, before QIP cash (+₹${n0(qipPs)}/share)`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%, before QIP cash`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (135x P/E on Sep-28E EPS: PTC's own forward-P/E median since Apr-2021 times the defence peers' re-rating, set at initiation); the quarter changes earnings and the balance sheet, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 16-Nov-2026 close of ₹${n0(px)}: HOLD, just short of the 15% BUY threshold. The stock fell 2.1% on 16-Nov (from ₹24,365 on 13-Nov) and trades 13% above the QIP price. The engine cannot add the QIP cash to its balance sheet, so the EV/EBITDA and DCF cross-checks are before ~₹${n0(qipPs)} a share of cash; the DCF remains a floor-type check (most value lies beyond 15 years at a 13% discount rate). We found no broker target published after the results; before them, ICICI Securities had ₹21,500 (Jun-2026) and Goldman Sachs ₹25,770 (after Q4FY26).`,
    scen: [['Bear', SC.bear.tp, '88x: qualifications stretch, EBCHR ramps slowly, growth halves, margins low-20s'], ['Base', V.tp, '135x Sep-28E'], ['Bull', SC.bull.tp, '200x: Airbus, Safran and Blue Origin parts qualify on time, serial supply from FY28']],
  },
  risks: [
    'Qualification timing: Airbus, Safran LEAP and other aerospace parts take years to qualify; any slip pushes Aerolloy\'s ramp out.',
    `Valuation: at ~${Math.round(px / F.eps[1])}x FY28E EPS, small changes in growth or sentiment move the stock a lot (bear case ₹${n0(SC.bear.tp)}).`,
    'Use of QIP money: an acquisition or a large new plant could earn less than the cost of the equity raised.',
    'Trac (UK) margins stay low; standalone castings profit keeps falling; working capital (~110% of revenue) absorbs cash.',
    'Customer and programme concentration in defence and aerospace; export and FX exposure.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the results approved on 14-Nov-2026, the results presentation filed on 16-Nov-2026, results-day reports, the Oct-2026 QIP filings, and the 16-Nov closing price (Screener.in daily series). PTC held no earnings call for the quarter. The ~400 t titanium defence order announced on 23-Nov-2026 is after our date and not in the numbers.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
fs.writeFileSync(path.join(RD, 'updates', 'later-facts.json'), JSON.stringify([
  { date: '2026-11-23', fact: 'PTC won an Indian defence order for ~400 tonnes of titanium ingots, bars and rods, to be executed in 12 months (BSE filing).', src: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9a40b05b-a207-40ed-b21e-8d45bbe8d66a.pdf' },
  { date: '2026-11-24', fact: 'Investor meetings (T. Rowe Price 24-Nov; Franklin Templeton, SBI Life 27-Nov; Singapore and Hong Kong 30-Nov to 3-Dec).', src: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0a6e1ee7-9c2c-4801-a8aa-439c5fddf599.pdf' },
], null, 1));
console.log(`PTCIL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);
