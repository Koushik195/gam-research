// Deepak Nitrite Q2FY27 results update (dated 30-Oct-2026, the trading day after the Thursday 29-Oct-2026 board meeting;
// results reported in the evening (FPJ 19:09 IST), the earnings call held at 15:30 IST on 30-Oct). Writes data/raw/DEEPAKNTR/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/DEEPAKNTR.json; old estimates are the
// initiation's (history.json). Modelled on TCS.update-Q2FY27.js and CLEAN.update-Q2FY27.js.
// Usage: node src/model.js DEEPAKNTR && node tools/authoring/DEEPAKNTR.update-Q2FY27.js && node src/model.js DEEPAKNTR
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DEEPAKNTR', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DEEPAKNTR.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`DEEPAKNTR model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the 30-Oct-2026 close). Results and presentation were filed on 29-Oct-2026 (FPJ report 19:09 IST); the
// call began at 15:30 IST on 30-Oct (scheduled 6:00 ET per Econotimes) and its transcript was later filed with BSE, so quotes
// cite the call. PL's note of 30-Oct gives its own pre-results estimate and the street's revenue consensus. Argus Media refused
// automated access, so the Haldia start-up date is taken from IBEF (29-Oct-2026).
const SRC = {
  ppt: { t: 'Deepak Nitrite Q2 & H1 FY2027 results presentation, 29-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=17448e49-e6d5-4616-be82-86a78e83bb8c.pdf' },
  call: { t: 'Deepak Nitrite Q2 & H1 FY27 earnings call, 30-Oct-2026 15:30 IST (Maulik Mehta, Deputy MD; Sanjay Upadhyay, Director Finance & Group CFO; hosted by IIFL Capital; transcript filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5dfbdab4-d040-4a99-b694-bbe26f015f14.pdf' },
  fpj: { t: 'Free Press Journal, 29-Oct-2026 19:09 IST (exchange filing: consolidated results, segment revenue and results, incentive income)', url: 'https://www.freepressjournal.in/business/deepak-nitrite-q2-results-net-profit-jumps-235-to-39768-crore-revenue-rises-62' },
  pl: { t: 'Prabhudas Lilladher Q2FY27 result update, 30-Oct-2026 (REDUCE, TP ₹1,419 at 24x Sep-28E EPS; PL pre-results estimate and revenue consensus)', url: 'https://plindia.com/ResReport/DN-30-10-26-PL.pdf' },
  ibef: { t: 'IBEF, 29-Oct-2026: Adperma (Haldia Petrochemicals) to begin commercial production at its 345 ktpa phenol / 215 ktpa acetone plant by end-December 2026; inaugurated 14-Oct-2026', url: 'https://www.ibef.org/news/adperma-to-begin-commercial-production-at-haldia-phenol-and-acetone-plant-in-december' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA excludes other income) and daily closing prices', url: 'https://www.screener.in/company/DEEPAKNTR/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path stated in the initiation (assumptions _why notes, 30-Sep-2026):
// Phenolics ~₹1,500 cr a quarter in Q2-Q4 at ~19% EBITDA margin in Q2; AI Q2-Q4 +12% YoY (Q2FY26 ₹587.8 cr) at the rest-of-year
// EBITDA margin implied by FY27E (12.5% on ₹3,013 cr, less Q1's ~13% on ₹803.9 cr); eliminations (₹40 cr - Q1 ₹1 cr)/3; central
// costs ₹45 cr/4; other income (₹50 cr - Q1 ₹14 cr)/3; interest (₹100 cr - Q1 ₹23 cr)/3; depreciation (₹252 cr - Q1 ₹64 cr)/3; tax 26%.
// Segment EBIT margin estimates deduct FY26 segment depreciation (Phenolics 1.7%, AI 5.1% of revenue).
const aiFY27 = 2553.32 * 1.18, aiM = (aiFY27 * 0.125 - 803.9 * 0.13) / (aiFY27 - 803.9);
const est = { ai: 587.8 * 1.12, ph: 1500, elim: (40 - 1) / 3 };
est.rev = est.ai + est.ph - est.elim; est.ebitda = est.ai * aiM + est.ph * 0.19 - 45 / 4;
est.pat = (est.ebitda + (50 - 14) / 3 - (100 - 23) / 3 - (252 - 64) / 3) * 0.74; est.eps = est.pat / sh;
est.phEbitM = 19 - 94.24 / 5400.68 * 100; est.aiEbitM = aiM * 100 - 130.26 / 2553.32 * 100;
// Actuals (₹ cr): FPJ/BSE filing and PL (EBITDA excluding other income, as Screener and our model); segment EBIT from the deck.
const act = { rev: 3076.4, ph: 2291.1, ai: 810.8, ebitda: 626.9, pat: 397.7, eps: 29.16, phEbit: 515.4, aiEbit: 48.8 };
const q1 = { rev: 2577.6, ph: 1775.1, ai: 803.9, ebitda: 540.2, pat: 345.0, eps: 25.30, phEbit: 417.8, aiEbit: 67.0 };
const ly = { rev: 1901.9, ph: 1333.5, ai: 587.8, ebitda: 204.3, pat: 118.75, eps: 8.71, phEbit: 144.8, aiEbit: 23.0 };
const cons = { rev: 2430, ebitda: 485.1, pat: 303.8 }; // revenue: consensus quoted by PL; EBITDA/PAT: PL's own pre-results estimate
const mg = (o, k = 'ebitda', r = 'rev') => o[k] / o[r] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: '  Phenolics', a: act.ph, e: est.ph, c: null, y: ly.ph, q: q1.ph, f: 'n0' },
    { k: '  Advanced Intermediates', a: act.ai, e: est.ai, c: null, y: ly.ai, q: q1.ai, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 19.1, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: '  Phenolics EBIT margin (%)', a: mg(act, 'phEbit', 'ph'), e: est.phEbitM, c: null, y: mg(ly, 'phEbit', 'ph'), q: mg(q1, 'phEbit', 'ph'), f: 'pct', bp: true },
    { k: '  AI EBIT margin (%)', a: mg(act, 'aiEbit', 'ai'), e: est.aiEbitM, c: null, y: mg(ly, 'aiEbit', 'ai'), q: mg(q1, 'aiEbit', 'ai'), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's stated path: Phenolics ~₹1,500 cr at ~19% EBITDA margin, AI +12% YoY at ${r1(aiM * 100)}%, central costs, other income, interest and depreciation at a quarter of the FY27E balance after Q1, 26% tax. EBITDA excludes other income (company-reported EBITDA, which includes it: ₹643 cr). Consensus: revenue = street consensus quoted by PL; EBITDA, margin and PAT = PL's own pre-results estimate (no published poll found).`,
  src: [SRC.fpj, SRC.ppt, SRC.pl, SRC.scr],
};
const g = (a, b) => r1(pct(a, b));
const ops = {
  verticalsHead: 'Segment', geosHead: 'Cost and profit lines (consolidated)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Phenolics revenue', g(act.ph, q1.ph), g(act.ph, ly.ph)], ['Advanced Intermediates revenue', g(act.ai, q1.ai), g(act.ai, ly.ai)], ['Phenolics EBIT', g(act.phEbit, q1.phEbit), g(act.phEbit, ly.phEbit)], ['Advanced Intermediates EBIT', g(act.aiEbit, q1.aiEbit), g(act.aiEbit, ly.aiEbit)], ['Consolidated revenue', g(act.rev, q1.rev), g(act.rev, ly.rev)]],
  geos: [['Raw materials (incl. inventory change)', g(2005, 1628), g(2005, 1377)], ['Power and fuel', g(152, 123), g(152, 106)], ['Employee costs', g(127, 118), g(127, 99)], ['Other expenses', g(164, 168), g(164, 115)], ['EBITDA (excl. other income)', g(act.ebitda, q1.ebitda), g(act.ebitda, ly.ebitda)], ['Finance cost', g(29.1, 22.9), g(29.1, 7.9)]],
  kpis: [
    ['Phenol plant run-rate', 'just below ~400 ktpa', 'shutdown in Q1', 'Volumes "roughly about the same" as Q2FY26: the revenue jump is price'],
    ['Propylene cost', '~2x index', '', 'Bought from "non-traditional sources" to keep the plants full'],
    ['IPA / MIBK-MIBC utilisation (%)', '~100 / ~60', '', 'IPA on the acid route; REACH registration for MIBK/MIBC came after Q2'],
    ['Phenolics sales, domestic : exports', '88 : 12', '', 'Duty on phenol imports reinstated in Q2'],
    ['Government incentive income in revenue (₹ cr)', '49.4', '21.5', 'Q2FY26 ₹16.5 cr; equal to ~9% of Q2 PBT'],
    ['Net debt (₹ cr) / net debt to equity', '1,657 / 0.25x', '1,676 / 0.27x', 'Net worth ₹6,521 cr; cash conversion cycle 53 days (57)'],
    ['Capex (₹ cr)', '~700 (H1)', '', 'H2 ₹800-900 cr; FY28 ₹2,200-2,400 cr; FY29 ₹2,500 cr; FY30 ₹2,500-3,000 cr; programme ₹11,700 cr'],
    ['Polycarbonate project', '27% of EPC', '', '65% of Stade dismantling done. Deck: PC resin "towards the close of FY2030"; call: resin in FY29 on bought-out BPA, integrated chain in FY30'],
  ],
  src: [SRC.ppt, SRC.call, SRC.fpj, SRC.pl],
};

const quotes = [
  ['Maulik Mehta, Deputy MD', 'Right now, there is no super cycle ... What you are seeing is the result of a buoyant domestic demand, coupled with the general disruptions which take place with geopolitical material movement.', 'call'],
  ['Maulik Mehta, Deputy MD', 'In terms of volume compared to the previous year, I think we were at roughly about the same.', 'call'],
  ['Maulik Mehta, Deputy MD', 'In many cases, we\'ve actually paid double the price that we would have paid and possibly close to double the index simply because that is how hard we had to work to proactively move propylene over to us.', 'call'],
  ['Sanjay Upadhyay, Director Finance & Group CFO', 'We believe the business is well placed to sustain the momentum, and we\'ll be setting a new benchmark in annual performance for this segment by the end of the financial year.', 'call'],
  ['Maulik Mehta, Deputy MD', 'We expect Q3, in terms of EBIT percentage, somewhere between Q1 and Q2, I think closer to Q1 in terms of percentage.', 'call'],
  ['Maulik Mehta, Deputy MD', 'With all the assets that have been commissioned running at steady-state, we should be targeting something along the lines of about 14% to 15% EBIT.', 'call'],
  ['Maulik Mehta, Deputy MD', 'I don\'t see any significant disturbance arising from an increased local manufacturing.', 'call'],
].map(([who, text]) => ({ who, text, src: 'Q2 & H1 FY27 earnings call, 30-Oct-2026' }));

// Change in estimates: old = initiation (history.json; drivers from the 30-Sep-2026 assumptions), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const S = k => A.segments.find(s => s.key === k);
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
    ['Phenolics revenue growth (%)', [17, 2, 10], S('ph').growth],
    ['Phenolics EBITDA margin (%)', [17.5, 14, 14], S('ph').marginPct],
    ['AI revenue growth (%)', [18, 12, 10], S('ai').growth],
    ['AI EBITDA margin (%)', [12.5, 14.5, 15.5], S('ai').marginPct],
  ],
};
const chgs = ne.map((v, i) => pct(v, oe[i]));
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const plEps = [86.5, 57.0, 61.3]; // PL FY27-29E EPS after Q2 (30-Oct-2026)
const vsE = k => Math.round(pct(act[k], est[k])), vsC = k => Math.round(pct(act[k], cons[k]));
const h2Pat = F.pat[0] - 742.7;
const out = {
  symbol: 'DEEPAKNTR', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A second record quarter on war-time phenol prices: FY27E EPS up ${Math.round(chgs[0])}%, FY28-29E only ${Math.round(chgs[1])}-${Math.round(chgs[2])}%. SELL retained`,
  verdict: `Far above our path: PAT ₹${n0(act.pat)} cr against our ₹${n0(est.pat)} cr, as phenol prices stayed high instead of easing. We raise FY27E EPS ${Math.round(chgs[0])}% but FY28-29E only ${Math.round(chgs[1])}-${Math.round(chgs[2])}%, and the target ${Math.round(pct(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} that is ${Math.round(-V.upside)}% downside: ${rating}${rating === prev.rating ? ' retained' : ` (was ${prev.rating})`}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${Math.round(pct(act.rev, ly.rev))}% YoY, +${Math.round(pct(act.rev, q1.rev))}% QoQ), ${vsE('rev')}% above our path and ${vsC('rev')}% above consensus. Phenolics ₹${n0(act.ph)} cr (+${Math.round(pct(act.ph, ly.ph))}% YoY) on volumes "roughly about the same" as last year: the jump is price. AI ₹${n0(act.ai)} cr (+${Math.round(pct(act.ai, ly.ai))}% YoY), volume-led.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${r1(mg(act))}% margin; ours ${r1(mg(est))}%) and PAT ₹${n0(act.pat)} cr (+${Math.round(pct(act.pat, ly.pat))}% YoY) were ${vsE('ebitda')}% and ${vsE('pat')}% above our estimate and ${vsC('ebitda')}-${vsC('pat')}% above PL's. Phenolics EBIT margin held at ${r1(mg(act, 'phEbit', 'ph'))}% where we had ~${Math.round(est.phEbitM)}%; AI EBIT margin fell to ${r1(mg(act, 'aiEbit', 'ai'))}% (Q1 ${r1(mg(q1, 'aiEbit', 'ai'))}%) on Chinese pricing, freight and customers' July imports.`,
    'Capex re-phased: ~₹1,550 cr in FY27 (guidance was ~₹2,500 cr), ₹2,200-2,400 cr in FY28, ₹2,500 cr in FY29 and ₹2,500-3,000 cr in FY30 (₹11,700 cr in all). Net debt ₹1,657 cr (0.25x equity). Haldia Petrochemicals\' 345 ktpa phenol plant, inaugurated on 14-Oct, starts commercial production by end-December.',
    `What changed: FY27E EPS ₹${r1(ne[0])} (was ₹${r1(oe[0])}; H1 already ₹54.5). FY28-29E rise only to ₹${r1(ne[1])} / ₹${r1(ne[2])} (₹${r1(oe[1])} / ₹${r1(oe[2])}): we still expect spreads to normalise once Haldia runs a full year, and slower capex trims FY29 interest. The 25x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation called Q1 "a spike, not a new base". Q2 was bigger still, so we were wrong on timing. Phenolics revenue rose ${Math.round(pct(act.ph, ly.ph))}% YoY on flat volumes: Indian phenol and acetone prices stayed high because imports were disrupted, freight and insurance rose, the rupee fell and the import duty on phenol was reinstated, while Deepak kept its plants full by buying propylene at up to twice the index. Management itself says "there is no super cycle": this is a disruption premium on a ~400 ktpa plant, not a new level of earnings.`,
    `FY27: H1 PAT was ₹743 cr. We assume Q3 holds near Q2 (management: "sustain the momentum") and Q4 eases as Haldia's output arrives, so H2 PAT is ~₹${n0(h2Pat)} cr and FY27E EPS ₹${r1(ne[0])}. FY28 is where we differ from the street: Phenolics revenue ~₹${n0(Math.round(F.seg.ph.revenue[1] / 10) * 10)} cr at a 14% margin (EBITDA ~₹${n0(Math.round(F.seg.ph.adjEbitda[1] / 10) * 10)} cr against ~₹${n0(Math.round(F.seg.ph.adjEbitda[0] / 10) * 10)} cr in FY27E). A second 345 ktpa domestic plant in a ~600 ktpa market (management's figure) moves Indian prices from import parity towards domestic competition, whatever management says about consumption absorbing it.`,
    `Advanced Intermediates: revenue is higher (FY27E +${S('ai').growth[0]}%, was +18%) but we keep margins at 12.5% / 14.5% / 15.5%. Management targets a 14-15% EBIT margin in FY28 (~19-20% EBITDA); after a 6% quarter we treat that as upside. Capex of ₹6,350 cr in FY27-29 (was ₹8,600 cr) moves spend into FY30, so we cut FY29 interest to ₹190 cr (₹240 cr). Our FY28-29E EPS stay ${Math.round(-pct(ne[1], plEps[1]))}-${Math.round(-pct(ne[2], plEps[2]))}% below PL's (₹${plEps[1].toFixed(1)} / ₹${plEps[2].toFixed(1)}).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (25x P/E on Sep-28E EPS: the stock's forward-P/E median since 2021 less the sector de-rating, inside the street's 24-29x). The quarter lifts FY27, which the Sep-28E basis does not use; the target moves only with FY28-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(-V.upside)}% below the 30-Oct-2026 close of ₹${n0(M.price.last)} (up 2.9% on the day from ₹1,476). PL has REDUCE at ₹1,419 (24x Sep-28E). The DCF (₹${n0(dcf.value)}) rises with the lower capex but stays far below the price: the stock still pays for the polycarbonate project before it is built.`,
    scen: [['Bear', SC.bear.tp, '20x: spreads fall below the FY25-26 trough as Haldia ramps up (Phenolics margin ~11.5%); AI EBITDA margin ~12%'], ['Base', V.tp, '25x Sep-28E'], ['Bull', SC.bull.tp, '32x: disruption premium and import duty keep spreads firm into FY28; AI reaches ~17% EBITDA']],
  },
  risks: [
    'Upside: the disruption to Asian phenol supply, freight and feedstock lasts into FY28, or the reinstated import duty keeps domestic prices above import parity after Haldia starts.',
    'Upside: AI reaches management\'s 14-15% FY28 EBIT margin (we model ~9.5%); that alone adds ~₹10 to FY28E EPS.',
    'Haldia ramps up slowly or exports more of its output, and Indian consumption (~600 ktpa, +6-7% a year) absorbs it, as management expects.',
    'Downside: propylene shortages, a later or costlier polycarbonate project (₹11,700 cr; deck and call differ on the resin date), and rising debt once bank funding starts.',
    'Earnings quality: government incentive income of ₹49 cr in Q2 revenue (~9% of PBT).',
  ],
  estimates,
  keyFinNote: 'EBITDA excludes other income (the company\'s reported EBITDA includes it: ₹643 cr in Q2FY27).',
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results and presentation, the earnings call held at 15:30 IST on 30-Oct-2026 (as the market closed), results-day news, the Prabhudas Lilladher note of 30-Oct-2026, IBEF (29-Oct-2026) on Haldia, and the 30-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DEEPAKNTR Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${r1(est.eps)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chgs.map(r1)}`);
