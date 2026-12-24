// SOLARINDS Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 results; the earnings
// call was held on 4-Nov-2026 at 11:00 IST, before that day's close).
// Writes data/raw/SOLARINDS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SOLARINDS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js SOLARINDS && node tools/authoring/SOLARINDS.update-Q2FY27.js && node src/model.js SOLARINDS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SOLARINDS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SOLARINDS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`SOLARINDS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 4-Nov-2026 close).
const SRC = {
  ppt: { t: 'Solar Industries Q2FY27 & HYFY27 board presentation (fact sheet), filed with NSE/BSE 3-Nov-2026 14:22 IST', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=dc3432c8-2b79-4448-8c64-81193b2872d1.pdf' },
  call: { t: 'Solar Industries Q2FY27 earnings call, 4-Nov-2026 11:00 IST, hosted by MOFSL (transcript filed with NSE/BSE 6-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f0c8af66-1e5c-4b88-a0c2-dd7de85f1e61.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, excluding other income) and daily close', url: 'https://www.screener.in/company/SOLARINDS/consolidated/' },
  pl: { t: 'PL Capital, "Strong Q2; poised to outperform FY27 guidance", BUY, TP ₹23,124 (62x Sep-28E), 4-Nov-2026', url: 'https://www.plindia.com/pl-research/solar-industries-india-soil-in-q2fy27-result-update-strong-q2-poised-to-outperform-fy27-guidance-buy/' },
  sov: { t: 'Sovrenn, Q2FY27 concall summary, 4-Nov-2026 13:16 IST', url: 'https://www.sovrenn.com/knowledge/solar-industries-india-q2-fy27-concall-rs-3-000-cr-pinaka-order-outlook' },
};

// GAM's Q2 estimate = the initiation's FY27E business lines less Q1FY27 actuals, with the remaining nine months
// split in FY26's Q2:Q3:Q4 proportions per line (the business is back-ended); EBITDA at the initiation's 27.8%
// FY27E margin (Screener basis); depreciation ₹85 cr (Q1 ₹80 cr), interest ₹42.5 cr (₹170 cr / 4), other income
// ₹8.75 cr (₹35 cr / 4), tax 26.5%; EPS = PAT x (1 - 3.4% minorities) / 9.37 cr shares.
const SEG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).quarterly;
const sq = k => SEG.find(q => q.q === k);
const q26 = ['Q2FY26', 'Q3FY26', 'Q4FY26'].map(sq), q1s = sq('Q1FY27');
const OLD27 = { domestic: 4350, intl: 5040, defence: 4500, others: 50 }; // initiation FY27E (assumptions.old)
const estLine = k => (OLD27[k] - q1s[k]) * q26[0][k] / q26.reduce((s, q) => s + q[k], 0);
const est = { domestic: estLine('domestic'), intl: estLine('intl'), defence: estLine('defence'), others: estLine('others') };
est.rev = est.domestic + est.intl + est.defence + est.others; est.ebitda = est.rev * 0.278;
est.pat = (est.ebitda + 8.75 - 85 - 42.5) * (1 - 0.265); est.eps = est.pat * (1 - 0.034) / sh;
// Actuals: Screener basis for EBITDA (company basis ₹1,021 cr includes ₹15 cr other income); PAT/EPS as reported.
const act = { rev: 3519, ebitda: 1005, pat: 650, eps: 68.19, domestic: 963, intl: 1515, defence: 1002, others: 39 };
const q1 = { rev: 3668, ebitda: 1015, pat: 666, eps: 72.11, domestic: 1361, intl: 1364, defence: 933 };
const ly = { rev: 2082, ebitda: 552, pat: 361, eps: 38.12, domestic: 597, intl: 963, defence: 506 };
const mg = o => o.ebitda / o.rev * 100;
const g = (a, b) => r1((a / b - 1) * 100);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Domestic explosives (₹ cr)', a: act.domestic, e: est.domestic, c: null, y: ly.domestic, q: q1.domestic, f: 'n0' },
    { k: 'International explosives (₹ cr)', a: act.intl, e: est.intl, c: null, y: ly.intl, q: q1.intl, f: 'n0' },
    { k: 'Defence (₹ cr)', a: act.defence, e: est.defence, c: null, y: ly.defence, q: q1.defence, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E business lines (domestic ₹4,350 cr, international ₹5,040 cr, defence ₹4,500 cr) less Q1 actuals, spread over Q2-Q4 in FY26's seasonal proportions; EBITDA margin 27.8%. EBITDA on Screener's basis (company-reported ₹1,021 cr / 29.02% includes other income). No pre-results consensus was found for the quarter.`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  // The page labels these tables "Industry vertical" / "Geography" with QoQ / YoY "CC" columns (TCS template): we use
  // product line (defence vs explosives) and explosives by market; growth is in rupees (no constant-currency figure).
  verticals: [['Defence', g(act.defence, q1.defence), g(act.defence, ly.defence)], ['Explosives (domestic + intl.)', g(act.domestic + act.intl, q1.domestic + q1.intl), g(act.domestic + act.intl, ly.domestic + ly.intl)], ['Others', g(act.others, 10), g(act.others, 16)], ['Total revenue', g(act.rev, q1.rev), g(act.rev, ly.rev)]],
  geos: [['International explosives', g(act.intl, q1.intl), g(act.intl, ly.intl)], ['Domestic explosives (India)', g(act.domestic, q1.domestic), g(act.domestic, ly.domestic)]],
  kpis: [
    ['Order book (₹ cr)', '20,178', '~21,350', 'Defence ₹17,568 cr (Q1 ~₹18,000 cr); CIL & SCCL ₹2,610 cr'],
    ['Defence share of sales (%)', '29', '25', 'Q2FY26: 24%; H1FY27 defence ₹1,935 cr (+109%)'],
    ['International share of sales (%)', '43', '37', 'Largest line; +57% YoY'],
    ['Domestic share of sales (%)', '27', '37', 'Monsoon quarter; still +61% YoY'],
    ['Material cost / sales (%)', '47.6', '50.6', 'Mix to defence; Q2FY26 47.4%'],
    ['Net debt (₹ cr)', '1,177', '867 (Mar-26)', 'Net debt/EBITDA 0.29x; net debt/equity 0.15x'],
    ['H1 capex (₹ cr)', '873', '1,556 (FY26)', 'FY27 plan ~₹2,050 cr'],
    ['Working-capital days', '108', '130 (FY26)', ''],
    ['Effective tax rate (%)', '25.9', '26.9', ''],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Manish Nuwal, MD & CEO', 'Based on results, what we achieved, the strength of the order book and the opportunity available for us, we expect to surpass our stated annual guidance, which we have given at the start of the financial year FY27.', 'call'],
  ['Manish Nuwal, MD & CEO', 'As per our annual guidance, we see that we should be able to reach INR4,500 crores. We still believe that we should be able to cross defense also, and we should be able to cross the total revenue guidance, which we have given of INR14,000 crores.', 'call'],
  ['Manish Nuwal, MD & CEO', 'In the first half, we have almost reached to around 28.45%. And we believe that by the year-end, we should be able to cross on an average 29%.', 'call'],
  ['Manish Nuwal, MD & CEO', 'Guided Pinaka, we were in the final stage of negotiation ... So that should be around INR3,000 crores.', 'call'],
  ['Manish Nuwal, MD & CEO', 'The industry growth should be around 6% to 7%, and the volume growth, what we are targeting is around 10% to 15%.', 'call'],
  ['Manish Nuwal, MD & CEO', 'Even if we complete trials ... in next 6 to 12 months\' time, but RFP and then contract finalization will also take another year or 1.5 years. So for next 2 years or after 2 years, we should see orders flowing up from the new missile programs.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OB = A.businessLines;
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
    ['Domestic explosives (₹ cr)', [4350, 4785, 5310], F.years.map(y => OB[y].domestic)],
    ['International explosives (₹ cr)', [5040, 5950, 6840], F.years.map(y => OB[y].intl)],
    ['Defence (₹ cr)', [4500, 5900, 7400], F.years.map(y => OB[y].defence)],
    ['Interest (₹ cr)', [170, 180, 180], A.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chg = (a, b) => Math.round((b / a - 1) * 100);
const out = {
  symbol: 'SOLARINDS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A big beat on every line; FY27 guidance now a floor. EPS up ${chg(oe[0], ne[0])}% / ${chg(oe[1], ne[1])}%, target to ₹${n0(V.tp)}, upgrade to ${rating} on valuation`,
  verdict: `Well ahead of our path: revenue +${Math.round((act.rev / est.rev - 1) * 100)}% and PAT +${Math.round((act.pat / est.pat - 1) * 100)}% above our implied Q2. We raise FY27-29E EPS by ${chg(oe[2], ne[2])}-${chg(oe[0], ne[0])}% and the target by ${chg(prev.tp, V.tp)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} it: ${rating} (was ${prev.rating}). Still 50x Sep-28E EPS: the upgrade is earnings, not multiple.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+69% YoY, −4% QoQ) against our ₹${n0(est.rev)} cr. All three lines beat: international ₹${n0(act.intl)} cr (+57%, our ₹${n0(est.intl)} cr), domestic ₹${n0(act.domestic)} cr (+61% in a monsoon quarter, our ₹${n0(est.domestic)} cr) and defence ₹${n0(act.defence)} cr (+98%, 29% of sales, our ₹${n0(est.defence)} cr). H1 revenue ₹7,187 cr is already 51% of the ₹14,000 cr FY27 guidance, and H2 is normally the stronger half.`,
    `EBITDA ₹${n0(act.ebitda)} cr (Screener basis), margin ${r1(mg(act))}% (+${Math.round((mg(act) - mg(ly)) * 100)} bp YoY, our 27.8%): material cost fell to 47.6% of sales from 50.6% in Q1 as defence rose. PAT ₹${n0(act.pat)} cr (+80%) vs our ₹${n0(est.pat)} cr, despite interest rising to ₹55 cr on higher net debt (₹1,177 cr).`,
    'Order book ₹20,178 cr (defence ₹17,568 cr), down from ~₹21,350 cr in Q1: execution outran inflow this quarter. Management expects a ~₹3,000 cr guided-Pinaka order "before end of this financial year"; Bhargavastra and missile orders are two years or more away.',
    `What changed: management will "surpass" FY27 guidance and now sees a ~29% average margin (was ~28%). We lift FY27E revenue to ₹${n0(F.sales[0])} cr (+${Math.round((F.sales[0] / 9838 - 1) * 100)}%), EBITDA margin by 40-60 bp, and keep FY28-29E defence unchanged until new orders land. 50x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation\'s caution was about valuation, not the business, and this quarter confirms the business side: all three lines grew 57-98%, defence reached 29% of sales and the margin moved up with it. The only soft number is the order book, which fell ~₹1,170 cr QoQ as defence execution (₹1,002 cr) ran ahead of new orders.',
    `Our FY27E was too low in explosives: it implied H2 international growth of ~7% after +61% in H1. We now model international at ₹5,800 cr (H2 at the Q2 run-rate) and domestic at ₹4,700 cr (H2 +27%, on coal demand that management expects to strengthen). Defence goes to ₹4,600 cr ("should be able to cross" ₹4,500 cr). FY27E revenue ₹${n0(F.sales[0])} cr is ${Math.round((F.sales[0] / 14000 - 1) * 100)}% above guidance.`,
    `FY28-29E rise less (EPS +${chg(oe[1], ne[1])}% / +${chg(oe[2], ne[2])}%): explosives revenue is price-inflated (ammonium nitrate) and should normalise, so we keep FY28-29E growth near the 10-15% volume growth management targets; defence stays at ₹5,900 / 7,400 cr, fully covered by the ₹17,568 cr order book, with no unannounced orders. Omnia stays outside the numbers: management gave no update or timeline on approvals.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${n0(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (50x Sep-28E EPS: Solar's own forward-P/E median since 2021, adjusted for the sector re-rating and our slower growth) and roll nothing forward; five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% vs the 4-Nov-2026 close of ₹${n0(M.price.last)}: inside the HOLD band, so we upgrade from SELL. The street is more bullish: PL keeps BUY at ₹23,124 (62x Sep-28E) and ICICI Direct BUY at ₹23,200 (70x FY28E); our target sits below both because we pay 50x, not 62-70x. The DCF (₹${n0(dcf.value)}) still says the price needs decades of high growth.`,
    scen: [['Bear', SC.bear.tp, '30x: defence slips, explosives prices normalise, margin toward 26%'], ['Base', V.tp, '50x Sep-28E'], ['Bull', SC.bull.tp, '54x: guided Pinaka and export orders, defence ~45% of sales, margin toward 29-30%']],
  },
  risks: [
    'Upside: the ~₹3,000 cr guided-Pinaka order, large export or 155 mm orders, or earlier Bhargavastra/missile orders would lift FY28-29E defence above our flat ₹5,900 / 7,400 cr.',
    'Explosives prices: ammonium-nitrate-linked realisations drove part of the +57-61% growth; a fall in input prices would cut revenue (pass-through) and may squeeze margins.',
    'Order inflow: the order book fell QoQ; defence revenue beyond FY28 needs new orders, which are lumpy and government-dependent.',
    'Omnia: a ₹12,951 cr cash purchase awaiting approvals would roughly double revenue at about half the margin and add ₹1,000 cr+ of interest; not in our numbers.',
    'Rising debt and working capital: net debt ₹1,177 cr (Mar-26 ₹867 cr) as capex runs at ~₹2,000 cr a year.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results and board presentation, the 4-Nov-2026 11:00 IST earnings call (transcript filed 6-Nov-2026; quotes are from the call), results-day broker notes, and the 4-Nov-2026 closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SOLARINDS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}`);
