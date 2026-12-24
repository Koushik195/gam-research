// IRCTC Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 board meeting).
// Writes data/raw/IRCTC/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the
// model (new estimates, target, scenarios) are read from data/models/IRCTC.json; the old estimates are the
// initiation's, from history.json. Usage: node src/model.js IRCTC && node tools/authoring/IRCTC.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IRCTC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IRCTC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`IRCTC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 13-Nov-2026). No transcript or summary of a Q2FY27 analyst call could be
// found by the update date (gap); commentary below is the company's results filing as reported on results day.
const SRC = {
  fpj: { t: 'Free Press Journal, 12-Nov-2026 18:17 IST: consolidated results, exceptional item, GSTAT order, auditor notes', url: 'https://www.freepressjournal.in/business/irctc-q2-profit-falls-23-to-2636-crore-rail-neer-provision-weighs-on-earnings' },
  ipsu: { t: 'IndianPSU, 13-Nov-2026: segment revenue and results (standalone and consolidated)', url: 'https://indianpsu.com/irctc-q2-results-fy27-profit-revenue-rail-neer/' },
  qtr: { t: 'IRCTC results filing, board meeting 12-Nov-2026 (₹ lakh figures, segment revenue, H1 cash flow), via Quartr event page', url: 'https://quartr.com/events/indian-railway-catering-tourism-corporation-limited-irctc-q2-26-27_FLwBIYtE' },
  scr: { t: 'Screener.in quarterly results (consolidated; other income shown net of the exceptional item) and 13-Nov-2026 close', url: 'https://www.screener.in/company/IRCTC/consolidated/' },
  seg: { t: 'Q1FY27 and Q2FY26 segment results: GAM initiation segment file (company segment reporting via PL Capital result updates)', url: '' },
};

// GAM's Q2 estimate = the initiation's FY27E path applied to the Q2FY26 base: catering +14% YoY (the
// initiation's Q2-Q4 path), ticketing +5% (FY27E +4% with Q1 at +0.6%), tourism +15%, Rail Neer +4%, inter-segment
// -₹4 cr. EBITDA margin = FY27E 29.5% plus Q2's usual seasonal premium (Q2FY26 35.3% vs FY26 31.9% = +3.3 pt).
// Other income ₹274 cr / 4, interest ₹18 cr / 4, depreciation ₹55 cr / 4, tax 25.5%.
const est = {};
est.rev = 519.7 * 1.14 + 385.9 * 1.05 + 149.5 * 1.15 + 94.1 * 1.04 - 4;
est.ebitda = est.rev * (1735 / 5881 + (404 / 1146 - 1666 / 5215));
est.oi = 274 / 4; est.pbt = est.ebitda + est.oi - 18 / 4 - 55 / 4; est.pat = est.pbt * 0.745; est.eps = est.pat / sh;
// Actual: revenue, PBT before exceptional, exceptional and PAT from the filing; EBITDA from Screener; adjusted PAT
// adds back the ₹116.3 cr provision at the quarter's 26% effective tax rate (assumed deductible; the reported
// rate on PBT after the charge is 26%, so the charge was tax-effected).
const act = { rev: 1333.1, ebitda: 408, pbt: 472.3, exc: 116.3, pat: 263.6, eps: 3.29 };
act.oi = act.pbt - act.ebitda + 4.3 + 12.3; act.tax = 1 - act.pat / (act.pbt - act.exc); act.adj = act.pat + act.exc * (1 - act.tax); act.adjEps = act.adj / sh;
const q1 = { rev: 1370, ebitda: 387, oi: 72, pbt: 441.7, pat: 330.2, adj: 330.2, eps: 4.13 };
const q2fy26 = { rev: 1146, ebitda: 404, oi: 69, pbt: 457, pat: 342, adj: 342, eps: 4.28 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0', note: 'Before the exceptional item' },
    { k: 'PBT before exceptional (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Adj. PAT (₹ cr)', a: act.adj, e: est.pat, c: null, y: q2fy26.adj, q: q1.adj, f: 'n0', note: 'Before the ₹116.3 cr GSTAT provision, tax-effected' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'Adj. EPS (₹)', a: act.adjEps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2', note: 'Reported EPS ₹3.29' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: catering +14% YoY, ticketing +5%, tourism +15%, Rail Neer +4%; EBITDA margin = FY27E 29.5% plus the usual Q2 seasonal premium (+3.3 pt); other income, interest and depreciation at a quarter of FY27E; tax 25.5%. No pre-results consensus was found (gap). Adjusted PAT adds back the ₹116.3 cr exceptional provision at the quarter\'s 26% effective tax rate.',
  src: [SRC.fpj, SRC.qtr, SRC.scr],
};

// Segments: Q2FY27 vs Q1FY27 and Q2FY26 (₹ cr). Rail Neer result before the provision.
const seg = [
  ['Catering', 655.0, 732.3, 519.7, 64.5, 68.0, 67.0],
  ['Internet ticketing', 389.8, 361.0, 385.9, 328.6, 289.6, 326.8],
  ['Tourism (incl. State Teertha)', 192.0, 168.1, 149.5, 13.4, 19.3, 10.2],
  ['Rail Neer (gross)', 101.1, 113.9, 94.1, 116.3 - 106.1, 11.2, 8.7],
];
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: seg.map(s => [`${s[0]}: revenue ₹${n0(s[1])} cr`, g(s[1], s[2]), g(s[1], s[3])]),
  geos: seg.map(s => [`${s[0]}: segment EBIT ₹${n0(s[4])} cr`, g(s[4], s[5]), g(s[4], s[6])]),
  kpis: [
    ['Catering EBIT margin (%)', '9.8', '9.3', 'Q2FY26 12.9%; management band 10-12%'],
    ['Ticketing EBIT margin (%)', '84.3', '80.2', 'Q2FY26 84.7%; Q1 carried ₹10 cr platform maintenance'],
    ['Tourism EBIT margin (%)', '7.0', '11.5', 'Q2FY26 6.8%; Q2 is the weak season'],
    ['Rail Neer EBIT margin before provision (%)', '10.1', '9.8', 'Reported: loss ₹106 cr after the ₹116.3 cr provision'],
    ['Catering share of segment revenue (%)', r1(655 / 1337.9 * 100).toFixed(1), r1(732.3 / 1375.3 * 100).toFixed(1), 'Ticketing share 29% (Q2FY26 34%)'],
    ['H1 revenue (₹ cr)', '2,703', '2,306 (H1FY26)', '+17% YoY'],
    ['H1 PAT, reported (₹ cr)', '594', '673 (H1FY26)', '-12% YoY; before the provision ~+1%'],
    ['H1 operating cash flow (₹ cr)', '888', '834 (H1FY26)', 'Consolidated'],
  ],
  src: [SRC.ipsu, SRC.qtr, SRC.seg],
};

// No analyst-call transcript or call summary was public by the update date; these are the company's statements
// in its results filing (notes to accounts), as reported on results day (paraphrased by the press, not verbatim).
const quotes = [
  ['IRCTC results filing (as reported)', 'The GST Appellate Tribunal directed IRCTC to deposit ₹50.4 crore in the central and state consumer welfare funds with 18% annual interest in the Rail Neer anti-profiteering case; the ₹116.3 crore provision covers the amount and interest to 30-Sep-2026.', 'fpj'],
  ['IRCTC results filing (as reported)', 'A 10% penalty applies unless the amount and interest are paid within 30 days of the order; the company is pursuing an appeal.', 'fpj'],
  ['Statutory auditor, Nangia & Co LLP (limited review)', 'Emphasis on disputed catering licence fees not yet recognised as income and contested input-tax-credit claims at four Rail Neer plants; the review conclusion is unmodified.', 'fpj'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A = M.forecast.assumptions;
const sg = k => (A.segments || []).find(s => s.key === k);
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
    ['Catering revenue growth (%)', [19, 13, 12], sg('cat') ? sg('cat').growth : [22, 13, 12]],
    ['Catering EBIT margin (%)', [10, 10.5, 10.5], sg('cat') ? sg('cat').marginPct : [9.5, 10, 10.5]],
    ['Ticketing revenue growth (%)', [4, 6, 6], sg('it') ? sg('it').growth : [2, 5, 6]],
    ['Ticketing EBIT margin (%)', [80, 80.5, 80.5], sg('it') ? sg('it').marginPct : [81, 80.5, 80.5]],
    ['Tourism revenue growth (%)', [15, 14, 12], sg('tour') ? sg('tour').growth : [18, 14, 12]],
    ['Rail Neer EBIT margin (%)', [11.5, 12.5, 12.5], sg('rn') ? sg('rn').marginPct : [10.5, 12, 12.5]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pemB = (M.forecast.assumptions.valuation.blend.methods.find(m => m.key === 'pe') || {}).multiple || {};
const chg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'IRCTC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Catering and tourism carry the top line; ticketing flat and a GST provision cut reported profit. BUY retained',
  verdict: `Revenue 5% ahead of our path, adjusted profit in line, reported PAT down 23% on a ₹116 cr Rail Neer GST provision. We cut FY27-29E EPS by ${Math.abs(chg(0))}-${Math.abs(chg(1))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+16% YoY, -3% QoQ), ~5% above our ₹${n0(est.rev)} cr: catering +26% YoY (₹655 cr) and tourism +28% (₹192 cr) beat our +14% / +15%; ticketing +1% (₹390 cr) missed our +5%.`,
    `EBITDA ₹408 cr (+1% YoY), margin 30.6% vs 35.3% a year ago and our ~32.8%: the mix shifts to catering (49% of segment revenue, 9.8% EBIT margin). Ticketing margin recovered to 84.3% (Q1 80.2%).`,
    `PBT before exceptional ₹472 cr (+3% YoY); adjusted PAT ~₹${n0(act.adj)} cr, 1% above our path. Reported PAT ₹263.6 cr (-23% YoY) after a ₹116.3 cr provision: the GST Appellate Tribunal ordered ₹50.4 cr plus 18% interest paid to consumer welfare funds for Rail Neer profiteering. IRCTC is appealing.`,
    'What changed: catering and tourism growth up, ticketing growth and catering/Rail Neer margins down; we deduct the provision from treasury. EPS falls 0.5-2% as mix offsets margin; P/E 31.5x Sep-28E unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s central point: growth now comes from catering (and tourism) at a tenth of ticketing\'s margin, while the ticketing monopoly has stopped growing. Catering grew 26% even without Q1\'s election specials, but its margin (9.8%) sits below management\'s 10-12% band as prepaid Vande Bharat trains, with no input-tax credit on the 5% GST, rise in the mix. Ticketing revenue has now been flat for two quarters (H1 +0.8%) with no fee revision in sight.',
    'Estimates: catering FY27E growth to 22% (was 19%; H2 +15%) with margin 9.5% (was 10.0%) and 10.0% in FY28E (was 10.5%); tourism +18% (was 15%); ticketing +2% (was 4%) and +5% in FY28E (was 6%), with a higher FY27E margin (81% vs 80%) after Q2\'s 84%; Rail Neer margin 10.5% (was 11.5%) on resin costs. Other income is raised ₹10-15 cr. Revenue rises ~1% but EBITDA falls 1-2.5%: FY27E EPS ₹' + r1(ne[0]) + ' (was ₹' + r1(oe[0]) + '), FY28E ₹' + r1(ne[1]) + ' (was ₹' + r1(oe[1]) + '). Our EPS excludes the exceptional provision (~₹86 cr after tax), so FY27 reported EPS should be ~₹1 lower.',
    'The provision is cash-relevant: we deduct ₹116 cr from net treasury (~₹1.5 a share) whether IRCTC pays now to avoid the 10% penalty or later if the appeal fails; a win on appeal would be a write-back. The auditor also flags disputed catering licence fees not recognised as income (possible upside) and contested input-tax credit at four Rail Neer plants (possible further charge). Neither is in our numbers.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (31.5x P/E on Sep-28E EPS: IRCTC's own forward-P/E median since Apr-2021 adjusted for the sector's de-rating, derived at initiation). Six weeks on, only the earnings and the provision change the target: ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 13-Nov-2026 close of ₹${n0(M.price.last)}. The DCF (₹${n0(dcf.value)}) remains well below the price: the multiple assumes the monopoly keeps a premium the cash flows alone do not justify, which is why the bear case matters. Bull and bear multiples are re-derived on 13-Nov data by the house method (${pemB.bull}x / ${pemB.bear}x, from 42.5x / 28.5x); the base multiple is unchanged.`,
    scen: [['Bear', SC.bear.tp, `${pemB.bear}x (was 28.5x): RailOne and UPI erode ticketing, catering margins slip, tourism slows`], ['Base', V.tp, '31.5x Sep-28E'], ['Bull', SC.bull.tp, `${pemB.bull}x (was 42.5x): convenience-fee revision, iPay and non-fee income, catering ~16% growth`]],
  },
  risks: [
    'Ticketing: flat revenue for a second quarter; RailOne bookings at no fee, UPI lowering the fee per ticket, or a Railways fee share.',
    'Catering margin keeps falling as prepaid (Vande Bharat) trains grow; catering tariffs unrevised since 2019.',
    'Further GST/tax disputes: contested input-tax credit at four Rail Neer plants; the GSTAT appeal could fail with penalty.',
    'Government OFS (~5% planned in FY27): supply overhang until done.',
    'The owner is also regulator and customer: fee, licence and revenue-share decisions are set by the Ministry of Railways.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results filing, results-day press reports and the 13-Nov closing price (Screener.in). No analyst-call transcript was public by then; broker result updates published later are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`IRCTC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}, est PAT ${Math.round(est.pat)} vs adj ${Math.round(act.adj)} / rep ${act.pat}`);
