// PAYTM (One 97 Communications) Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026
// evening results). Writes data/raw/PAYTM/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/PAYTM.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js PAYTM && node tools/authoring/PAYTM.update-Q2FY27.js && node src/model.js PAYTM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PAYTM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PAYTM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`PAYTM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close of 27-Oct-2026; the call began at 15:45 IST on 27-Oct, after the market close).
// Paytm's IR site refused the automated fetch of the Q2 datapack (HTTP 403), so release figures are as reported on results night.
const SRC = {
  inc42: { t: 'Inc42, "Paytm Q2 profit skyrockets over 10X YoY to ₹225 Cr", 26-Oct-2026 (results release figures and company statements)', url: 'https://inc42.com/buzz/paytm-q2-profit-skyrockets-over-10x-yoy-to-₹225-cr-revenue-up-28/' },
  entrackr: { t: 'Entrackr, "Paytm reports Rs 2,648 Cr revenue in Q2 FY27", 26-Oct-2026 21:52 IST (line revenue, costs)', url: 'https://entrackr.com/fintrackr/paytm-reports-rs-2648-cr-revenue-in-q2-fy27-profit-jumps-107x-12755092' },
  call: { t: 'Paytm Q2FY27 earnings call, 27-Oct-2026 15:45 IST (timing per Business Today); remarks as summarised by CompoundingAI', url: 'https://compoundingai.in/market-news/paytm-q2-fy27-earnings-call' },
  q1: { t: 'Paytm Q1FY27 earnings release / datapack (Q1 line revenue, GMV, indirect costs), Jul-2026', url: 'https://paytm.com/document/ir/financial-results/fy2026-27/Paytm_Q1_FY27_Agent_Datapack.md' },
  bt: { t: 'Business Today, broker targets after the Q2 results, 27-Oct-2026 09:26 IST', url: 'https://www.businesstoday.in/markets/stocks/story/paytm-share-price-targets-what-bernstein-goldman-sachs-citi-ubs-jefferies-say-ahead-of-q2-concall-563836-2026-10-27' },
  jef: { t: 'Goodreturns, Jefferies on Paytm Q2 (Buy, ₹2,150), 27-Oct-2026 10:13 IST', url: 'https://www.goodreturns.in/news/paytm-share-price-today-falls-despite-976-jump-in-q2-profit-should-you-buy-check-jefferies-targe-1543425.html' },
  npci: { t: 'The Week, "NPCI defers 0.4% UPI merchant fee until after Diwali", 13-Oct-2026', url: 'https://www.theweek.in/news/biz-tech/2026/10/13/npci-defers-upi-mdr-until-after-diwali.amp.html' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (27-Oct-2026 close ₹1,601.60)', url: 'https://www.screener.in/company/PAYTM/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E revenue ex-MDR (₹10,563 cr) less Q1 (₹2,448 cr) leaves ₹8,115 cr
// for Q2-Q4, i.e. a constant ~5.05% QoQ path (MDR, ₹100 cr, was to start in Q3). EBITDA: FY27E ex-MDR at 9.5%
// (₹1,003 cr) less Q1 ₹203 cr leaves ₹800 cr (9.9% of Q2-Q4 revenue); a straight-line margin ramp from Q1's 8.3%
// gives ~9.1% for Q2. PAT adds a quarter of FY27E other income (₹723 cr), less D&A (₹580 cr / 4) and interest
// (₹25 cr / 4), taxed at 12%.
const est = { rev: 2448 * 1.0505 };
est.ebitda = est.rev * 0.0906; est.pat = (est.ebitda - 580 / 4 + 723 / 4 - 25 / 4) * 0.88; est.eps = est.pat / sh;
const act = { rev: 2648, ebitda: 270, oi: 182, pat: 225, eps: 3.52, pay: 1434, fs: 912 };
const q1 = { rev: 2448, ebitda: 203, oi: 182, pat: 220, eps: 3.44, pay: 1384, fs: 814 };
const yq = { rev: 2061, ebitda: 142, oi: 32, pat: 21, eps: 0.33, pay: 1434 / 1.25, fs: 912 / 1.49 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Payment services (₹ cr)', a: act.pay, e: null, c: null, y: yq.pay, q: q1.pay, f: 'n0', note: 'Q2FY26 derived from the reported +25% YoY' },
    { k: 'Financial services distribution (₹ cr)', a: act.fs, e: null, c: null, y: yq.fs, q: q1.fs, f: 'n0', note: 'Q2FY26 derived from the reported +49% YoY' },
    { k: 'EBITDA, reported (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 723 / 4, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0', note: 'After a ₹4 cr exceptional write-off; ₹229 cr before it' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: FY27E revenue ex-MDR less Q1 spread at a constant ~5.05% QoQ; EBITDA margin ramping in a straight line from Q1\'s 8.3% to the FY27E ex-MDR 9.5%; a quarter of FY27E other income, D&A and interest; 12% tax. No pre-results consensus was found by the update date. Q2FY26 PAT (₹21 cr) carried a 30% tax charge; Q2FY26 other income was ₹32 cr (Screener).',
  src: [SRC.inc42, SRC.entrackr, SRC.scr, SRC.q1],
};

const ops = {
  // The page's two growth tables carry fixed headers (vertical / geography, "CC"); here: revenue lines (%, QoQ / YoY)
  // and cost and profit lines (%, QoQ / YoY).
  verticals: [['Rev: Payment services (₹1,434 cr)', 3.6, 25.0], ['Rev: Financial services distribution (₹912 cr)', 12.0, 49.0], ['Rev: Marketing services (₹287 cr)', 20.1, null], ['Rev: Other incl. PIDF (₹15 cr)', null, -80], ['Revenue from operations (₹2,648 cr)', 8.2, 28.5]],
  geos: [['Cost: Payment processing (₹805 cr)', null, 28], ['Cost: Indirect expenses (₹1,209 cr)', 5.4, 14], ['Cost: Employees incl. ESOP (₹759 cr)', 2.3, 14], ['Cost: Software, cloud, data centre (₹211 cr)', null, 59], ['Cost: Marketing (₹194 cr)', null, 59], ['EBITDA, reported (₹270 cr)', 33.0, 90]],
  kpis: [
    ['Merchant GMV (₹ lakh cr)', '7.1', '7.1', '+26% YoY; flat QoQ (quality over volume, per management)'],
    ['Net payment revenue ex-PIDF (₹ cr)', '644', '601', '+21% YoY comparable; +8% reported'],
    ['Payment processing charges (₹ cr)', '805', 'n.a.', '+28% YoY'],
    ['Net payment margin ex-UPI (bp of GMV)', '8.5-9.0', '8.4', 'Processing margin above 4 bp'],
    ['Merchant subscriptions (crore)', '1.64', '1.57', '+27 lakh YoY; 7 lakh devices added in Q2'],
    ['Monthly transacting users (crore)', '8.5', 'n.a.', '+1 crore YoY; ~50 lakh net adds in Q2'],
    ['Financial services revenue (₹ cr)', '912', '814', '+49% YoY; 8.8 lakh key customers (+35%)'],
    ['Marketing services revenue (₹ cr)', '287', '239', 'Festive quarter'],
    ['Indirect expenses (₹ cr)', '1,209', '1,147', '+14% YoY; 46% of revenue (52% a year ago)'],
    ['Software, cloud and data-centre cost (₹ cr)', '211', 'n.a.', '+59% YoY (AI build-out)'],
    ['PIDF incentive (₹ cr)', '12', '8', '₹74 cr a year earlier: comparable revenue +33% YoY'],
  ],
  src: [SRC.inc42, SRC.entrackr, SRC.call, SRC.q1],
};

const quotes = [
  ['Company statement, Q2FY27 release', 'We do not depend on UPI MDR for profitable growth; any MDR on UPI would be an upside, not its foundation.', 'inc42'],
  ['Company statement, Q2FY27 release', 'We expect the actual outcome may stabilise in 2–3 quarters post implementation.', 'inc42'],
  ['Management, earnings call', 'On UPI MDR: "We are ready. The industry is ready" - the 2.5 bp processing-margin uplift is the "most conservative" case and "bottom line accretive".', 'call'],
  ['Madhur Deora, President & Group CFO, earnings call', 'On chasing very small merchants for MDR: "actively not"; on lending partners\' default guarantees: "largely indifferent".', 'call'],
  ['Management, earnings call', 'On consumer loans (Postpaid 2.0): "pleasantly surprised"; re-scaling to take "one or two year".', 'call'],
  ['Management, earnings call', 'On AI: "we are not renting intelligence from outside".', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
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
    ['UPI MDR revenue (₹ cr)', [100, 550, 700], [30, 650, 800]],
    ['Financial services growth (%)', [40, 28, 22], [42.9, 30, 22]],
    ['Payments growth ex-MDR (%)', [28, 20, 17], [25.8, 20, 17]],
    ['Tax rate (%)', [12, 15, 20], [16, 17, 20]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'PAYTM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'First double-digit margin quarter; MDR slips, the multiple still does the heavy lifting. SELL retained',
  verdict: `A beat on revenue and EBITDA, in line at PAT (higher tax). We raise FY28-29E EPS by 2-4% and the target by 3% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+28% YoY, +8% QoQ), 2.9% above our path; ex-PIDF +33%. Financial services (₹912 cr, +49%) did the work; payments (₹1,434 cr, +25%) lagged our +28% as merchant GMV was flat QoQ at ₹7.1 lakh cr.`,
    `EBITDA ₹${act.ebitda} cr (10.2% margin, +190 bp QoQ) beat our ~₹${Math.round(est.ebitda)} cr by ${Math.round((act.ebitda / est.ebitda - 1) * 100)}%: indirect costs grew 14% YoY against revenue +28%. PAT ₹${act.pat} cr was ${Math.round((1 - act.pat / est.pat) * 100)}% below our path only because tax jumped to 23% (Q1 11%).`,
    'UPI MDR, the swing factor in every bull case, did not start on 15-Oct: NPCI deferred it to after Diwali with no new date. Management calls a 2.5 bp processing-margin uplift its "most conservative" case; we cut FY27E MDR to ₹30 cr but lift FY28-29E to ₹650 / 800 cr.',
    `Net: FY27E EPS −1% (tax), FY28E +2%, FY29E +4%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on an unchanged 38x Sep-28E P/E. The stock fell 3.2% to ₹${n0(M.price.last)} on 27-Oct and still prices in more than the base case: SELL.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the operating-leverage half of the thesis faster than we assumed: reported EBITDA margin reached 10.2% in Q2, against the 9.1% our FY27E path implied, as indirect costs (46% of revenue) grow at half the rate of revenue. We raise FY27E margin to 10.6% (was 10.2%). Management guides continued absolute EBITDA growth every quarter.',
    'Two things went the other way. Merchant GMV was flat QoQ, so payments revenue grew 25% (we had 28% ex-MDR); the growth engine is now lending distribution (merchant loans, Postpaid 2.0, personal loans), which is cyclical and partner-funded. And tax: the 23% Q2 rate suggests the unrecognised tax losses shelter less than we assumed; we lift FY27E tax to 16% and FY28E to 17%.',
    'MDR timing is now later, but the quantum looks larger. At ₹7.1 lakh cr of quarterly merchant GMV, 2.5 bp is about ₹700 cr a year; we model ₹650 cr in FY28E (was ₹550 cr) and ₹800 cr in FY29E, allowing for steering below ₹2,000 and a 2-3 quarter settling period. A further deferral into the next quarter moves only FY27E.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (38x Sep-28E EPS: Paytm's own forward-P/E median since it turned profitable, 41.7x, times the peer de-rating), and roll nothing forward four weeks after initiation: only earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 27-Oct-2026 close of ₹${n0(M.price.last)}. At the current price the stock trades at ~${Math.round(M.price.last / pe.metric)}x Sep-28E EPS, which needs our bull case (MDR at ~₹1,000 cr and margins at the top of the 15-20% range a year early).`,
    scen: [['Bear', SC.bear.tp, '34.5x: MDR split leaves acquirers little, lenders pull back from merchant loans, fresh regulatory action'], ['Base', V.tp, '38x Sep-28E'], ['Bull', SC.bull.tp, '41.5x: MDR ~₹1,000 cr, lending distribution +35%, margin at the top of 15-20% a year early']],
  },
  risks: [
    'Upside risk to our SELL: MDR starts early and at a richer split; lending distribution keeps compounding 40%+; the street (Jefferies, Bernstein, Goldman, Macquarie) sits at ₹2,000-2,200.',
    'MDR: further deferral or a dilution of the 0.4% rate; merchants steering payments above ₹2,000 to other modes.',
    'Credit cycle in merchant and consumer loans; higher default-loss guarantees (the board raised Piramal/KSF FLDG to ₹150 cr).',
    'Regulation: NPCI\'s 40% UPI market-share cap (no timing), payment-aggregator and digital-lending rules.',
    'Tax: the effective rate could rise faster than our 16-20% path.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results (as reported that evening), the 27-Oct-2026 earnings call (15:45 IST), results-day broker notes and news, and the 27-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PAYTM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
