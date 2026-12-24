// DIXON Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and call).
// Writes data/raw/DIXON/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/DIXON.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js DIXON && node tools/authoring/DIXON.update-Q2FY27.js && node src/model.js DIXON
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DIXON', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DIXON.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`DIXON model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 2-Nov-2026 close). The call transcript (NSE archive) did not answer automated requests,
// so call points are taken from a same-week call summary and are paraphrased, not verbatim.
const SRC = {
  fpj: { t: 'Free Press Journal, 30-Oct-2026 17:12 IST: Q2FY27 consolidated results from the exchange filing', url: 'https://www.freepressjournal.in/business/dixon-technologies-q2-fy27-profit-falls-45-to-411-crore-revenue-jumps-47-to-21794-crore' },
  dsij: { t: 'DSIJ, 2-Nov-2026 10:15 IST: adjusted EBITDA/PAT, Mobile & EMS segment, H1 cash flow, Aditya Infotech gain', url: 'https://insights.dsij.in/dsijarticledetail/ems-stock-gains-8-after-q2-results-47-revenue-growth-mobile-other-ems-contributes-92-of-revenue' },
  call: { t: 'Dixon Q2FY27 earnings call, 30-Oct-2026 (paraphrased from the Sovrenn call summary, 31-Oct-2026; transcript not reachable)', url: 'https://www.sovrenn.com/knowledge/dixon-technologies-india-q2-fy27-concall-9-7-million-mobile-units-35-40-price-hikes-outlook' },
  cai: { t: 'CompoundingAI Q2FY27 results analysis, 30-Oct-2026 (results-day reaction, pre-results guidance check)', url: 'https://compoundingai.in/market-news/dixon-q2-fy27-results-analysis' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/DIXON/consolidated/' },
};

// GAM's implied Q2 estimate, from the initiation drivers (assumptions _why notes, 30-Sep-2026):
// Mobile & EMS H1 ~Rs31,500 cr on the 9-9.2 mn phone Q2 order book, so Q2 = 31,500 - Q1 14,179 = Rs17,321 cr at ~3.0%
// (FY27E 2.9% with Q1 at 2.6%); CE&A = (FY27E 3,615 - Q1 987) / 3 at ~5.2%; Home Appliances = (FY27E 1,683 - Q1 382) / 3
// at ~9.85%. PAT: + treasury income (2% x Rs954 cr / 4) + other income (Rs45 cr / 4) - depreciation (Rs486 cr / 4)
// - interest (Rs105 cr / 4), less 39.5% tax and minorities.
const seg = { mob: [31500 - 14179, 3.0], cea: [(2892 * 1.25 - 987) / 3, 5.2], ha: [(1426 * 1.18 - 382) / 3, 9.85] };
const est = { mob: seg.mob[0], rev: Object.values(seg).reduce((s, [r]) => s + r, 0), ebitda: Object.values(seg).reduce((s, [r, m]) => s + r * m / 100, 0) };
est.mobOp = seg.mob[0] * seg.mob[1] / 100;
est.pat = (est.ebitda + 954 * 0.02 / 4 + 45 / 4 - 486 / 4 - 105 / 4) * (1 - 0.395); est.eps = est.pat / sh;
// Actual (adjusted = before the Aditya Infotech fair-value gain of Rs57 cr; reported EBITDA Rs666 cr, PAT to owners Rs344 cr).
const act = { rev: 21794, mob: 20093, mobOp: 509, ebitda: 609, pat: 293 }; act.eps = act.pat / sh;
// Q1FY27: adjusted EBITDA = H1 Rs1,081 cr - Q2 Rs609 cr; adjusted PAT Rs218 cr (initiation). Q2FY26: back-solved from
// the reported growth (adj. EBITDA +8%, adj. PAT +19%); Mobile & EMS margin 2.8% (DSIJ).
const q1 = { rev: 15548, mob: 14179, mobOp: 14179 * 0.026, ebitda: 1081 - 609, pat: 218 }; q1.eps = q1.pat / sh;
const q2fy26 = { rev: 14855, mob: 13361, mobOp: 13361 * 0.028, ebitda: 609 / 1.08, pat: 293 / 1.19 }; q2fy26.eps = q2fy26.pat / sh;
const mg = (o, a = 'ebitda', b = 'rev') => o[a] / o[b] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Mobile & Other EMS revenue (₹ cr)', a: act.mob, e: est.mob, c: null, y: q2fy26.mob, q: q1.mob, f: 'n0' },
    { k: 'Mobile & EMS margin (%)', a: mg(act, 'mobOp', 'mob'), e: mg(est, 'mobOp', 'mob'), c: null, y: mg(q2fy26, 'mobOp', 'mob'), q: mg(q1, 'mobOp', 'mob'), f: 'pct', bp: true },
    { k: 'Adj. EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Adj. EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Adj. PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'Adj. EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (Mobile & EMS ₹17,321 cr at 3.0%, CE&A ₹876 cr at 5.2%, Home Appliances ₹434 cr at 9.85%; 39.5% tax and minorities). Adjusted = before the Aditya Infotech fair-value gain (₹57 cr in Q2FY27, ₹465 cr in Q2FY26); reported PAT to owners ₹344 cr (−49% YoY), reported EBITDA ₹666 cr. Q2FY26 adjusted EBITDA/PAT back-solved from the reported growth rates. No pre-results consensus found on a source dated by the update.',
  src: [SRC.fpj, SRC.dsij, SRC.scr],
};

const ceaRev = 21806 - 20093 - 586, ceaOp = 609 - 509 - 48;
const ops = {
  verticals: [['Mobile & Other EMS', r1((20093 / 14179 - 1) * 100), r1((20093 / 13361 - 1) * 100)], ['Consumer Electronics & Appliances (derived)', r1((ceaRev / 987 - 1) * 100), null], ['Home Appliances', r1((586 / 382 - 1) * 100), null], ['Total revenue', r1((21794 / 15548 - 1) * 100), r1((21794 / 14855 - 1) * 100)]],
  geos: [['Adj. EBITDA', r1((609 / q1.ebitda - 1) * 100), 8.0], ['Adj. PAT to owners', r1((293 / 218 - 1) * 100), 19.0], ['Reported PAT to owners', null, -48.7], ['H1 revenue', null, r1((37341 / 27691 - 1) * 100)]],
  kpis: [
    ['Smartphones (mn units)', '~9.7', '7.5', 'H1 17.2 mn; Q2 guide was 9-9.2 mn'],
    ['Telecom revenue (₹ cr)', '1,837', '', 'Margin ~3-3.2% (call)'],
    ['IT hardware revenue (₹ cr)', '2,160', '1,300-1,350', 'FY27 target ~₹6,000 cr; margin ~2.2-2.3%'],
    ['Mobile & EMS op. profit (₹ cr / %)', '509 / 2.5%', '~369 / 2.6%', 'PLI 1.0 expired Mar-2026; memory inflates prices'],
    ['CE&A revenue / op. profit (₹ cr, derived)', `${n0(ceaRev)} / ${ceaOp}`, '987 / 58', `Adjusted total less the other two segments: ${r1(ceaOp / ceaRev * 100)}% margin`],
    ['Home Appliances revenue / op. profit (₹ cr)', '586 / 48', '382 / 32', `${r1(48 / 586 * 100)}% margin vs ~11% in FY26`],
    ['Selling-price inflation (YoY)', '35-40%', '', 'Mostly memory pass-through'],
    ['H1 operating cash flow / capex (₹ cr)', '(280) / 707', '881 (H1FY26 OCF)', 'H1 FCF (₹980) cr; PLI receivable ₹1,110 cr'],
  ],
  src: [SRC.dsij, SRC.call, SRC.fpj],
};
ops.verticalsHead = 'Segment revenue'; ops.geosHead = 'Profit lines';

const quotes = [
  ['Atul Lall, Vice Chairman & MD (paraphrased)', 'We made about 9.7 million phones in Q2 and 17.2 million in H1; we expect 7-7.5 million in Q3 and close to 9.5 million in Q4, about 33-34 million in FY27 excluding Vivo.', 'call'],
  ['Management (paraphrased)', 'Production at the Vivo joint venture should start in Q4 of this fiscal; at scale it should make about 20 million phones a year.', 'call'],
  ['Management (paraphrased)', 'Selling prices are up about 35-40% year on year, mainly because of memory costs; memory, PCB and other component supply is not constraining production.', 'call'],
  ['Management (paraphrased)', 'IT hardware should be about ₹6,000 crore this year and we target ₹20,000 crore in two years as laptops and tablets scale to 4 million units, at margins of about 2.2-2.3%.', 'call'],
  ['Management (paraphrased)', 'The display project could add ₹6,000-7,000 crore of revenue over the next couple of years, with 25-30% of that next fiscal.', 'call'],
  ['Saurabh Gupta, Group CFO (paraphrased)', 'PLI money for IT hardware and telecom should be realised soon, and we expect 80-85% of the working-capital build to release before March.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A0 = { mobG: [50, 30, 15], mobM: [2.9, 3.6, 3.8], ceaG: [25, 15, 12], haM: [9.5, 10.5, 11] };
const segN = k => F.seg?.[k];
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')), S = k => A.segments.find(s => s.key === k);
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
    ['Mobile & EMS revenue growth (%)', A0.mobG, S('mob').growth],
    ['Mobile & EMS margin (%)', A0.mobM, S('mob').marginPct],
    ['CE&A revenue growth (%)', A0.ceaG, S('cea').growth],
    ['Home Appliances margin (%)', A0.haM, S('ha').marginPct],
  ],
};
void segN;

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'DIXON', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Memory inflation swells revenue, margins thin and Vivo slips a quarter; profit on our path. BUY retained',
  verdict: `Revenue beat our path by ${Math.round((act.rev / est.rev - 1) * 100)}% on memory-led price inflation and IT hardware, but adjusted EBITDA (₹609 cr) and PAT (₹293 cr) were in line as margins fell to 2.8%. We raise revenue 6-8% and trim FY27-28E EPS by ${Math.abs(epsChg(0))}-${Math.abs(epsChg(1))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+47% YoY, +40% QoQ), ${Math.round((act.rev / est.rev - 1) * 100)}% above our ₹${n0(est.rev)} cr: ~9.7 mn phones (guide 9-9.2 mn) at selling prices up 35-40% YoY on memory, plus IT hardware ₹2,160 cr and telecom ₹1,837 cr.`,
    `Margins are the weak spot: Mobile & EMS 2.5% (Q2FY26 2.8%), Home Appliances 8.2% (FY26 ~11%), group adjusted EBITDA margin 2.8% (−100 bp YoY). Adjusted EBITDA ₹609 cr (+8% YoY) and PAT to owners ₹293 cr (+19%) landed on our path; reported PAT ₹344 cr (−49%) only because last year had a ₹465 cr Aditya Infotech gain.`,
    'Guidance: FY27 33-34 mn phones excluding Vivo (was ~32-33 mn), Q3 a seasonal dip to 7-7.5 mn; Vivo JV production from Q4FY27 (we had Q3); IT hardware ~₹6,000 cr in FY27; display a ₹6,000-7,000 cr opportunity, 25-30% of it in FY28.',
    `What changed: revenue up (FY27E +${r1((F.sales[0] / old.sales[0] - 1) * 100)}%), margins down (Mobile & EMS FY27E 2.65%, FY28E 3.3%); EPS FY27-28E (${Math.abs(epsChg(0))}%) / (${Math.abs(epsChg(1))}%), FY29E +${epsChg(2)}%. Cash is the new watch-point: H1 operating cash flow (₹280) cr. 66x Sep-28E P/E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'Q2 confirms the volume story and the margin worry from our initiation. Phones (9.7 mn) beat the guided order book and IT hardware is now running at ~₹8,600 cr a year, well ahead of the ₹4,000 cr+ management had guided. But most of the revenue upside is memory pass-through: it lifts sales without lifting profit, so margins on every line look thinner. Adjusted profit landed almost exactly on our path, which is why the target barely moves.',
    'We now model Mobile & EMS at ₹71,300 cr in FY27E (+61%, was +50%): H2 phones at Q2 realisations (Q3 7-7.5 mn, Q4 ~9.5 mn), telecom and IT at ~₹3,700 cr a quarter and ~1.5 mn Vivo phones in Q4 only. Margin 2.65% in FY27E (was 2.9%) and 3.3% / 3.6% in FY28-29E (was 3.6% / 3.8%): display ramps slowly, PLI 2.0 retention is unproven and inflated prices dilute the percentage even if rupee profit per phone holds. CE&A and Home Appliances grow faster (H1 already 73% and 68% of FY26) at lower margins.',
    'Net effect: group revenue +8% / +6% / +6% for FY27-29E, EBITDA (1%) / (2%) / +1%, EPS (2%) / (2%) / +1%. The weak H1 cash flow (₹280 cr outflow, PLI receivable ₹1,110 cr) is a timing issue on management\'s account (80-85% release before March, PLI "soon"); we do not change working capital, but a miss there would weigh on the stock.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (66x P/E on Sep-28E EPS, from Dixon's own forward-P/E history and the EMS sector move, set at initiation). Only earnings change: Sep-28E EPS ₹${r1(pe.metric)}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 12% on 2-Nov (from ₹11,000 on 30-Oct) as the market looked through the reported profit fall. The DCF (₹${n0(dcf.value)}) remains far below: the target relies on the market continuing to pay a growth multiple for India's largest EMS franchise.`,
    scen: [['Bear', SC.bear.tp, '47x: Vivo slips again, memory hits demand, PLI 2.0 passed to brands; Mobile & EMS margin ~2.5%'], ['Base', V.tp, '66x Sep-28E'], ['Bull', SC.bull.tp, '72x: Vivo at 20 mn+ from FY28, display and camera modules lift Mobile & EMS margin to ~4%']],
  },
  risks: [
    'Memory prices: further rises could cut phone demand (volumes) even as pass-through protects rupee profit.',
    'Vivo JV: production has already moved from Q3 to Q4FY27; a further delay takes ~₹8,000 cr+ off FY28E revenue.',
    'Margins: PLI 1.0 has gone; PLI 2.0 terms and Dixon\'s retained share are not yet known.',
    'Cash and receivables: H1 operating cash outflow and ₹1,110 cr PLI receivable awaiting determination.',
    'Customer concentration (Motorola, Xiaomi, Vivo, Google) and a 66x multiple that leaves little room for misses.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results filing and earnings call, results-day and 2-Nov coverage, and the 2-Nov closing price (Screener.in daily series). Management commentary is paraphrased from a call summary; Consumer Electronics & Appliances Q2 figures are derived.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DIXON Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
