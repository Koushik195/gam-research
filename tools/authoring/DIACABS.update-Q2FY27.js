// Diamond Power Infrastructure (DIACABS) Q2FY27 results update (dated 4-Nov-2026, the trading day after the
// 3-Nov-2026 board meeting; the earnings call was held on the morning of 4-Nov-2026).
// Writes data/raw/DIACABS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/DIACABS.json; the old estimates are the initiation's (history.json).
// Usage: node src/model.js DIACABS && node tools/authoring/DIACABS.update-Q2FY27.js && node src/model.js DIACABS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DIACABS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DIACABS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`DIACABS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const IA = JSON.parse(fs.readFileSync(path.join(RD, init.version), 'utf8')).assumptions; // initiation drivers (30-Sep-2026)
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 4-Nov-2026).
const SRC = {
  res: { t: 'Diamond Power, outcome of board meeting and unaudited Q2FY27 results, filed with BSE/NSE 3-Nov-2026 12:55 IST', url: 'https://dicabs.com/wp-content/uploads/2026/11/Results-Q2-FY-2026-27.pdf' },
  ppt: { t: 'Diamond Power Q2FY27 investor presentation, filed with BSE/NSE 3-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a8c8b40a-a843-4249-92ef-8ff86319fb8e.pdf' },
  call: { t: 'Diamond Power Q2FY27 earnings call, 4-Nov-2026 (morning; hosted by Monarch Networth; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=51aecd7c-2c36-4af5-a259-f518963e23a4.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily price series', url: 'https://www.screener.in/company/DIACABS/consolidated/' },
};

// Q2FY27 actual vs the quarter implied by the initiation (30-Sep-2026). The initiation gave annual figures only,
// so the implied quarter is: FY27E revenue Rs3,997 cr less Q1 actual Rs690 cr, spread over Q2-Q4 on the FY26
// shape (Q2 438 / Q3 474 / Q4 696, i.e. 27.2% in Q2); EBITDA margin 11.3% (FY27E); other income = interest on
// the QIP cash for Aug-Sep (2/8 of ~Rs27 cr) + Rs2.5 cr sundry; finance cost ~Rs5 cr a quarter after Q1 (both
// as stated in the initiation's _otherIncomeWhy / _interestWhy); depreciation = (FY27E Rs56 cr - Q1 Rs11.7 cr)/3;
// tax 1%; EPS on 59.807 cr post-QIP shares.
const est = { rev: (3997 - 690) * 438 / (438 + 474 + 696) };
est.ebitda = est.rev * 0.113; est.oi = 27 * 2 / 8 + 2.5; est.int = 5; est.dep = (56 - 11.7) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.99; est.eps = est.pat / 59.807;
const act = { rev: 1032, ebitda: 115, oi: 18, int: 12, dep: 13, pbt: 109, pat: 108, eps: 1.80 };
const q1 = { rev: 690, ebitda: 77, oi: 8, int: 14, dep: 12, pbt: 59, pat: 58, eps: 1.11 };
const ly = { rev: 438, ebitda: 46, oi: -4, int: 10, dep: 7, pbt: 25, pat: 24, eps: 0.46 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: null, q: q1.oi, f: 'n0' }, // Q2FY26 was −₹4 cr: YoY not meaningful
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: ly.int, q: q1.int, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: FY27E revenue less Q1 on the FY26 quarterly shape (₹${n0(est.rev)} cr), EBITDA margin 11.3%, QIP interest for Aug-Sep, ~₹5 cr finance cost, 1% tax. No consensus figure for the quarter was found. EBITDA before other income (company "EBITDA" incl. other income: ₹133 cr, 12.9%). EPS on the post-QIP share count (company-reported ₹1.87 on weighted shares). Q2FY26 other income was −₹4 cr (YoY not meaningful). Company quotes Q2FY26 PAT of ₹28 cr (Screener consolidated: ₹24 cr).`,
  src: [SRC.res, SRC.ppt, SRC.scr],
};

// Product lines (Q2FY27 presentation; Q1 split from the Q1FY27 presentation: cables 457, conductors 233). The
// company does not give a Q2FY26 product split, so YoY is shown only for the totals.
const ops = {
  verticalsHead: 'Revenue by product (Q2FY27, ₹ cr)', geosHead: 'Order book and profit (Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Cables ex data-centre (₹412 cr)', r1((412 / 457 - 1) * 100), null], ['of which MV 11-33 kV (₹327 cr)', r1((327 / 300 - 1) * 100), null], ['Data-centre cables (₹242 cr; nil in Q1)', null, null], ['Conductors, AL-59 (₹315 cr)', r1((315 / 233 - 1) * 100), null], ['Others (₹62 cr)', null, null], ['Revenue (₹1,032 cr)', r1((1032 / 690 - 1) * 100), r1((1032 / 438 - 1) * 100)]],
  geos: [['Firm order book (₹3,735 cr)', r1((3735 / 3688 - 1) * 100), null], ['EBITDA before other income (₹115 cr)', r1((115 / 77 - 1) * 100), r1((115 / 46 - 1) * 100)], ['PAT (₹108 cr)', r1((108 / 58 - 1) * 100), r1((108 / 24 - 1) * 100)]],
  kpis: [
    ['Firm order book (₹ cr)', '3,735', '3,688', 'At quoted value, 30-Sep; ~₹4,300 cr at current metal prices (PV clauses). 46% conductors, 36% MV cables'],
    ['Order inflow H1 (₹ cr)', '2,217', '', 'Book-to-bill 1.29x (FY26 1.63x); ~₹350-400 cr a month'],
    ['33 kV / 11 kV / 66 kV cables (₹ cr)', '199 / 128 / 34', '191 / 109 / 41', 'MV 11-33 kV = 79% of cables ex data-centre'],
    ['Data-centre revenue (₹ cr)', '242', 'nil', 'L&T, AurionPro, Sterling & Wilson, Blue Star; FY27 ~₹750 cr expected'],
    ['Conductor dispatch (km)', '6,850', '', 'Conductor order book ₹1,718 cr, incl. a ₹974 cr AL-59 order for an 800 kV HVDC line'],
    ['Employee + other cost (% of revenue)', '5.7', '', 'Q2FY26: 8.2%; contribution margin 16.9% (18.7%)'],
    ['Net cash (₹ cr)', '572', '', 'Net debt ₹527 cr at Mar-26; net worth +₹764 cr (−₹604 cr); NCLT plan prepaid ₹501 cr'],
    ['Capacity utilisation (%)', '~45', '', 'Of capacity after the balancing equipment'],
    ['Adani share of revenue / order book (%)', '<30 / 43', '', 'Target ~20% of revenue over time'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Amit Bhatnagar, Head Corporate Strategy', 'Our revenue grew by 135%. Metal and price variation pass-through account for perhaps a third of that. The rest is real.', 'call'],
  ['Amit Bhatnagar, Head Corporate Strategy', 'On our last call, we indicated that the financial year 2027, our revenue will be INR4,300 crores to INR4,500 crores. We are still standing by with that number.', 'call'],
  ['Management', 'In the current year, we are expecting to do INR750 crores out of our top line from data centre customers, for which we already have the orders.', 'call'],
  ['Management', 'EBITDA margins will always remain between 11% to 13%. Once our polymer gets on stream by December 2027, in the next year we will like to give you a band of 14% to 16%.', 'call'],
  ['Management', 'As on 31st March, our carry-forward loss was INR1,432 crores ... I think quarter 1 of 2029 we will have to start paying tax.', 'call'],
  ['Amit Bhatnagar, Head Corporate Strategy', 'The INR12 crores of finance cost you see in this quarter is almost entirely LC discounting and bank charges on a much larger volume of business, a cost of trade.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const FY26S = M.fin.sales[M.fin.nActual - 1]; // FY26 revenue, the base for FY27E growth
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
    ['Revenue growth (%)', old.sales.map((v, i) => (v / (i ? old.sales[i - 1] : FY26S) - 1) * 100), F.sales.map((v, i) => (v / (i ? F.sales[i - 1] : FY26S) - 1) * 100)],
    ['Other income (₹ cr)', IA.otherIncome, F.otherIncome],
    ['Finance cost (₹ cr)', IA.interest, F.interest],
    ['Tax rate (%)', IA.taxRate, F.tax.map((t, i) => t / F.pbt[i] * 100)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pct = (a, b) => r1((a / b - 1) * 100);
const sg = v => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1); // signed % change
const oldSep28 = (oe[1] + oe[2]) / 2; // initiation Sep-28E EPS (half FY28E, half FY29E)
const POSTQIP = 33.5, pq = Math.round(POSTQIP * pe.metric / 5) * 5; // initiation post-QIP-window multiple (DIACABS.part5.js), sensitivity only
const shieldLeft = 1432 - F.pbt[0] - F.pbt[1], fullUse = 25.17 * (F.pbt[2] - shieldLeft) / F.pbt[2]; // tax losses left for FY29E
const out = {
  symbol: 'DIACABS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `First ₹1,000 cr quarter, a third of the growth from metal prices; margin flat at 11%. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on a longer tax shield: SELL`,
  verdict: `Revenue and profit beat our path (revenue ₹${n0(act.rev)} cr vs ₹${n0(est.rev)} cr, PAT ₹${act.pat} cr vs ₹${n0(est.pat)} cr); the margin was in line at ${r1(mg(act))}%. We bank the beat but leave H2 unchanged, raise finance cost and cut the FY29E tax rate: FY27-28E EPS ${sg(pct(ne[0], oe[0]))}% / ${sg(pct(ne[1], oe[1]))}%, FY29E ${sg(pct(ne[2], oe[2]))}%. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock trades ${Math.round((M.price.last / V.tp - 1) * 100)}% above it (${sg(Math.round(V.upside)).replace('.0', '')}% to target): SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${Math.round(pct(act.rev, ly.rev))}% YoY, +${Math.round(pct(act.rev, q1.rev))}% QoQ), ${Math.round(pct(act.rev, est.rev))}% above our implied ₹${n0(est.rev)} cr. The growth came from a new data-centre cable line (₹242 cr, nil in Q1) and conductors (+35% QoQ); cables ex data-centre fell 10% QoQ (MV 11-33 kV +9%; LV, solar and 66 kV lower). Management puts about a third of the YoY growth down to aluminium/copper pass-through and volume growth at 60-70% or more.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q1 ${r1(mg(q1))}%, our ${r1(mg(est))}%): staff and other costs fell to 5.7% of revenue (8.2% a year ago), offset by a lower contribution margin (16.9% vs 18.7%) as metal prices inflated revenue. Other income of ₹18 cr (interest on QIP deposits) and near-zero tax took PAT to ₹${act.pat} cr, ${Math.round(pct(act.pat, est.pat))}% above our path; finance cost stayed at ₹12 cr (LC discounting), not the ~₹5 cr we had assumed.`,
    'Balance sheet reset: net worth +₹764 cr at 30-Sep (−₹604 cr at Mar-26), net cash ₹572 cr, the ₹501 cr NCLT consideration prepaid. Order book ₹3,735 cr (Jun: ₹3,688 cr), H1 inflow ₹2,217 cr; the FY27 revenue guide of ₹4,300-4,500 cr is kept. New: a ₹170 cr polymer complex (captive compounds from mid-2027).',
    `What changed: FY27E revenue +${Math.round(pct(F.sales[0], old.sales[0]))}% to ₹${n0(F.sales[0])} cr (H2 kept at ~₹2,400 cr, below the guide); finance cost ₹${F.interest.join('/')} cr for FY27-29E (was ₹${IA.interest.join('/')} cr); FY29E tax rate 18% (was 25%) on the newly disclosed ₹1,432 cr of tax losses; FY29E margin +50 bp for the polymer plant. P/E 20x Sep-28E kept; Sep-28E EPS ${sg(pct(pe.metric, oldSep28))}%.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter answers part of the execution question we raised at initiation: with the QIP cash in from August, the plant produced ~₹575 cr in September alone, ₹240 cr of it data-centre cable. H1 revenue is ₹1,722 cr and management keeps its ₹4,300-4,500 cr guide, which needs ₹2,580 cr+ in H2. We raise FY27E only by the Q2 beat, to ₹${n0(F.sales[0])} cr, and leave H2 at ~₹${n0(F.sales[0] - 1722)} cr (${((F.sales[0] - 1722) / 1722).toFixed(2)}x H1; 1.35x in FY25, 1.58x in FY26): about a third of the growth is metal pass-through that can reverse, and one strong month is not yet a run-rate. If H2 meets the guide, FY27E revenue rises 5-9% and PAT ~₹20-40 cr; FY27 is outside our Sep-28E valuation basis.`,
    `Profit quality is what holds back the upgrade. The margin did not expand on our basis (${r1(mg(act))}% vs ${r1(mg(q1))}% in Q1 and 11.7% in FY26) despite a 50% QoQ jump in sales, and management reiterates 11-13% (including other income) until the polymer complex runs. Finance cost stays at ~₹12 cr a quarter (LC discounting, a cost of trade that grows with volume), not the ~₹5 cr we had assumed after the loan repayment, and other income will fade as the QIP cash goes into working capital. Net: FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr), FY28E ₹${n0(F.pat[1])} cr (${sg(pct(F.pat[1], old.pat[1]))}%).`,
    `FY29E is the main change. Management disclosed ₹1,432 cr of carried-forward losses and expects to pay tax from "quarter 1 of 2029". Our FY27-28E PBT (₹${n0(F.pbt[0] + F.pbt[1])} cr) leaves ~₹${n0(shieldLeft)} cr of the shield for FY29E (an effective rate of ~${Math.round(fullUse)}% if used in full); management, on its higher revenue path, expects it to run out at the start of FY29. We use 18% (was 25%) and add 50 bp of FY29E margin for phase I of the polymer complex (management claims ~₹120 cr of EBITDA and a 14-16% margin once it runs). FY29E PAT ₹${n0(F.pat[2])} cr (${sg(pct(F.pat[2], old.pat[2]))}%). Even so, at ${r1(M.price.last / ne[1])}x FY28E EPS the stock prices in the ₹7,500 cr FY28 target and the post-polymer margin, neither of which is yet in hand.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['Post-QIP window (sensitivity)', `${POSTQIP}x Sep-28E EPS (initiation's post-QIP weeks; flagged)`, Math.round(POSTQIP * pe.metric)],
    ],
    text: `We keep the method and the multiple (20x P/E on Sep-28E EPS, from Diamond Power's own forward-P/E history since Apr-2026 and the cable peers' move, set at initiation). At initiation we said we would underwrite the post-QIP multiple (${POSTQIP}x) only after Q2 and Q3FY27 confirm a ~₹700 cr quarterly run-rate and an 11%+ margin, and after an unqualified FY27 audit. Q2 passes its part (₹${n0(act.rev)} cr, ${r1(mg(act))}%; limited review unmodified); Q3 and the audit are still to come, so we stay on the rule. Even at ${POSTQIP}x the new EPS gives ~₹${pq}, ${Math.abs(Math.round((pq / M.price.last - 1) * 100))}% below the price: SELL either way. Sep-28E EPS rises from ₹${r1((oe[1] + oe[2]) / 2)} to ₹${r1(pe.metric)}, mostly from the FY29E tax rate. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 4-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 5.0% on results day (3-Nov, ₹367.50) and 5.0% on 4-Nov after the call.`,
    scen: [['Bear', SC.bear.tp, '18.5x: revenue growth −10 pt a year, margin −150 bp: metal and polymer squeeze margins, Adani share falls'], ['Base', V.tp, '20x Sep-28E'], ['Bull', SC.bull.tp, '20x: revenue growth +8 pt a year (the FY27 guide met), margin +100 bp (top of 11-13%)']],
  },
  risks: [
    'Upside: the ₹4,300-4,500 cr FY27 guide and ₹7,500 cr FY28 target are met, and the polymer complex lifts the margin to 14-16% from FY29 as management says.',
    'Upside: export pre-qualifications (UL, Europe) and 66 kV/EHV tenders (GETCO, Bengal 33 kV) add orders faster than we model.',
    'Metal prices: revenue carries aluminium/copper pass-through; a fall cuts the top line, and the 30-day price-variation lag moves EBITDA by about ±1%.',
    'Customer concentration: Adani entities are 43% of the order book.',
    'Tax: the shield could last longer (upside) or shorter; we use 1% / 3% / 18% for FY27-29E.',
  ],
  estimates,
  keyFinNote: 'FY26 and estimated EPS on the 59.8 cr shares in issue after the Jul-2026 QIP (FY26 reported ₹3.00 on 52.7 cr); FY26 ROE on the pro forma post-QIP balance sheet, FY25 ROE on negative net worth (not meaningful).',
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results and investor presentation, the 4-Nov-2026 earnings call (morning), and the 4-Nov closing price (Screener.in daily series). No broker notes or consensus figures for the quarter were found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DIACABS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}`);
