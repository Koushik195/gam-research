// Astral Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results, released after market).
// Writes data/raw/ASTRAL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/ASTRAL.json; the old estimates are the initiation's (history.json). Revenue growth in assumptions.json was
// recomputed with ASTRAL.val.js's business-line formula (ASTRAL.val.js itself is not re-run: it would re-derive the 30-Sep multiples).
// Usage: node src/model.js ASTRAL && node tools/authoring/ASTRAL.update-Q2FY27.js && node src/model.js ASTRAL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ASTRAL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ASTRAL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`ASTRAL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 6-Nov-2026). The call was held on 5-Nov-2026 at 20:00 IST (transcript filed 11-Nov).
const SRC = {
  call: { t: 'Astral Q2FY27 earnings call, 5-Nov-2026 20:00 IST (hosted by Equirus; transcript later filed with BSE/NSE)', url: 'https://www.astralltd.com/wp-content/uploads/2026/11/Equirus-Astral-Nov05-2026-1.pdf' },
  cof: { t: 'CompoundingAI / Cofacto, Astral Q2FY27 results analysis of the BSE filing, 5-Nov-2026', url: 'https://compoundingai.in/market-news/astral-q2-fy27-results-analysis' },
  ven: { t: 'Ventura Securities, "Astral shares crash 12% as Q2 profit falls despite 26% growth", 6-Nov-2026 (plumbing volume, share price)', url: 'https://www.venturasecurities.com/news/stocks/astral-shares-crash-12-as-q2-profit-falls-despite-26-growth/' },
  brk: { t: 'Motilal Oswal (BUY, ₹1,608) and PL Capital (BUY, ₹1,595) result notes of 6-Nov-2026, as reported by Univest', url: 'https://univest.in/blogs/astral-analyst-review-2' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily closes (5-Nov ₹1,388.00; 6-Nov ₹1,253.60)', url: 'https://www.screener.in/company/ASTRAL/consolidated/' },
};

// GAM's Q2 estimate = the initiation's path applied to Q2FY26 (assumptions.build / _marginWhy at 30-Sep): plumbing volume +15%
// (FY27E +11% needed ~15% in Q2-Q4 after a flat Q1) and realisation +6%; paints & adhesives +20%; EBITDA margin Q2FY26 + 40 bp
// (FY27E 16.6% vs FY26 16.2%); depreciation ₹79 cr (₹316 cr/4), interest ₹11 cr, other income ₹12.5 cr (₹50 cr/4), tax 25.8%.
const ly = { rev: 1577, pl: 1118, vol: 61224, ebitda: 257, pat: 135, eps: 5.02 };
ly.pa = ly.rev - ly.pl; ly.real = ly.pl * 1e4 / ly.vol;
const est = { vol: ly.vol * 1.15, real: ly.real * 1.06, pa: ly.pa * 1.2 };
est.pl = est.vol * est.real / 1e4; est.rev = est.pl + est.pa; est.ebitda = est.rev * (ly.ebitda / ly.rev + 0.004);
est.pat = (est.ebitda + 12.5 - 79 - 11.25) * (1 - 0.258); est.eps = est.pat / sh;
const act = { rev: 1988, pl: 1398, vol: 72934, ebitda: 260, oi: 2, pat: 127, eps: 4.73 };
act.real = act.pl * 1e4 / act.vol;
const q1 = { rev: 1578, pl: 2448 - 1398, ebitda: 231, pat: 120, eps: 4.47, real: 187 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Plumbing revenue (₹ cr)', a: act.pl, e: est.pl, c: null, y: ly.pl, q: q1.pl, f: 'n0' },
    { k: 'Plumbing volume (tonnes)', a: act.vol, e: est.vol, c: null, y: ly.vol, q: null, f: 'n0' },
    { k: 'Plumbing realisation (₹/kg)', a: act.real, e: est.real, c: null, y: ly.real, q: q1.real, f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: Q2FY26 × (plumbing volume +15%, realisation +6%, paints & adhesives +20%), EBITDA margin Q2FY26 + 40 bp, PAT after ₹79 cr depreciation, ₹11 cr interest, ₹12.5 cr other income and 25.8% tax. EBITDA on Screener\'s basis (company-reported ₹272 cr, 13.7%, includes other items). No pre-results consensus found. Q1FY27 plumbing volume not disclosed in our sources (about flat YoY).',
  src: [SRC.scr, SRC.call, SRC.ven, SRC.cof],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page's table headers read "QoQ CC / YoY CC" (an IT template): for Astral these are plain QoQ / YoY growth in ₹.
  verticals: [['Plumbing revenue', pc(1398, 1050), pc(1398, 1118)], ['Adhesives India revenue', pc(382, 326), pc(382, 305)], ['Adhesives UK revenue', pc(126, 121), pc(126, 97)], ['Paints revenue', pc(82, 80), pc(82, 57)], ['Consolidated revenue', pc(act.rev, q1.rev), pc(act.rev, ly.rev)]],
  geos: [['Plumbing volume (t)', null, pc(act.vol, ly.vol)], ['Plumbing realisation (₹/kg)', pc(act.real, q1.real), pc(act.real, ly.real)], ['Plumbing EBITDA', pc(227, 426 - 227), null], ['Adhesives India EBITDA', pc(42, 81 - 42), null], ['Consolidated EBITDA (Screener)', pc(act.ebitda, q1.ebitda), pc(act.ebitda, ly.ebitda)]],
  kpis: [
    ['Growth columns above', 'QoQ / YoY', '', 'Growth in ₹ (not constant currency); segment figures as stated on the call'],
    ['Plumbing EBITDA margin (%)', '16.3', '19.0', 'H1 17.4% vs guidance 16-18%; pass-through lag, pipe-heavy September scheme'],
    ['Adhesives India EBITDA margin (%)', '11.0', '12.0', 'Guidance 14-15%; management now sees ~13-14% for FY27'],
    ['Adhesives UK EBITDA margin (%)', '6.3', '4.9', 'Target 9-10% by year-end'],
    ['Paints EBITDA', '₹(4) cr', '~breakeven', 'About −5% margin; target +3-4% by year-end'],
    ['Plumbing volume (t)', '72,934', 'n.a.', '+19.1% YoY; H1 +10.1%; FY27 target 290-300 kt'],
    ['Consolidated PAT to owners (₹ cr)', '127', '120', '−5.6% YoY; subsidiaries −₹25 cr'],
    ['H1 capex (₹ cr)', '~260-318', '137 (Q1)', 'FY27 now ~₹400 cr (was ₹300-350 cr)'],
    ['Cash (₹ cr)', '405', '890 (Mar-26)', 'Inventory +₹308 cr in H1 to ₹1,426 cr; H1 operating cash flow −₹68 cr'],
    ['Interim dividend (₹/share)', '1.50', '1.50 (Q2FY26)', ''],
  ],
  src: [SRC.call, SRC.cof, SRC.ven],
};

const quotes = [
  ['Sandeep Engineer, Chairman & MD', 'This quarter was very good quarter for the industry ... we have once again demonstrated in this quarter with a 19.10% volume growth and 10.1% volume growth for H1.', 'call'],
  ['Sandeep Engineer, Chairman & MD', 'During the quarter, margins were under pressure due to high-cost inventories, and pass-through is taking place with a lag effect.', 'call'],
  ['Kairav Engineer, Executive Director', 'To deliver that double-digit growth, sometimes you have to be aggressive in your pricing also, and sometimes product mix is also changed.', 'call'],
  ['Kairav Engineer, Executive Director', 'October we saw unprecedented demand ... it is the best October that we have had in the history of Astral.', 'call'],
  ['Hiranand Savlani, ED & CFO', 'On a full year basis, INR1,250 kind of EBITDA we are projecting for the full year.', 'call'],
  ['Hiranand Savlani, ED & CFO', 'Somewhere around INR190 kind of realization was there. But the next quarter, we are expecting it will be more than INR200.', 'call'],
  ['Hiranand Savlani, ED & CFO', 'By year end, we should be completing around INR400 crores kind of capex.', 'call'],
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
    ['Plumbing volume growth (%)', [11, 12, 12], [11, 12, 12]],
    ['Plumbing realisation growth (%)', [6, -1, 1], [9, -2, 1]],
    ['Paints & adhesives growth (%)', [20, 16, 15], [25, 16, 15]],
    ['EBITDA margin (%)', [16.6, 17.2, 17.4], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'ASTRAL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volumes +19%, margins slip to 13%: a pass-through quarter. FY27E EPS cut ${Math.round(Math.abs(epsChg(0)))}%, BUY retained`,
  verdict: `A clear miss on margin and profit (PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr), a beat on revenue and volume. We cut FY27E EPS by ${Math.abs(epsChg(0))}% and FY28-29E by ${Math.abs(epsChg(1))}-${Math.abs(epsChg(2))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +26% YoY and ${Math.round(Math.abs(act.rev / est.rev - 1) * 100)}% above our path: plumbing ₹1,398 cr (+25%) on volume of 72,934 t (+19.1%, the fastest in the industry after a flat Q1) and realisation of ~₹${Math.round(act.real)}/kg (+5%); adhesives India +25%, UK +30%, paints +44%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (Screener basis), margin ${r1(mg(act))}% vs our ${r1(mg(est))}% and ${r1(mg(ly))}% a year ago: PVC and chemical cost rises were passed on with a lag, a September distributor scheme skewed mix to pipes from CPVC fittings, adhesives India earned 11% and paints lost ₹4 cr. PAT ₹${n0(act.pat)} cr (−5.6% YoY), ${Math.round(Math.abs(act.pat / est.pat - 1) * 100)}% below our path.`,
    'Management guides FY27 EBITDA of ~₹1,250 cr (plumbing ~₹1,050 cr, chemicals ₹200 cr+), calls October the best month in its history and expects realisation above ₹200/kg in Q3 after a 5% CPVC price rise. The CPVC resin plant is on schedule for commercial production in March 2027.',
    `What changed: we cut FY27E margin by ${Math.round((16.6 - F.ebitda[0] / F.sales[0] * 100) * 100)} bp to ${r1(F.ebitda[0] / F.sales[0] * 100)}% (below guidance), raise realisation and paints & adhesives growth, and trim FY28-29E margin by 40-60 bp. The 65.5x Sep-28E P/E is unchanged; the stock fell 9.7% on 6-Nov to ₹${n0(M.price.last)}.`,
  ],
  results, ops, quotes,
  view: [
    'Volume is not the issue: plumbing grew 19.1% in Q2 and 10.1% in H1, ahead of our 11% FY27E path and of peers, helped by low channel stock after a weak Q1 and the minimum import price on PVC. The quarter does show the cost of that growth: Astral priced aggressively and accepted a pipe-heavy mix to hold its double-digit volume promise, and cost inflation in PVC, CPVC and crude-linked chemicals was passed on a month late.',
    `Margins are now the debate. H1 consolidated EBITDA margin was 13.8% (Screener basis) against our 16.6% full-year assumption. Management's ₹1,250 cr FY27 EBITDA needs ~₹735 cr in H2, ~17% on our H2 revenue. History supports a strong H2 (plumbing earns ~60% of its EBITDA in H2), but adhesives and paints depend on chemical prices falling. We take the middle ground: H2 margin ~16%, FY27E EBITDA ₹${n0(F.ebitda[0])} cr (${r1(F.ebitda[0] / F.sales[0] * 100)}%), about 4% below guidance.`,
    `Revenue: we raise FY27E realisation growth to 9% (Q2 ~₹192/kg, guided >₹200 in Q3) and paints & adhesives growth to 25%, so FY27E revenue rises to ₹${n0(F.sales[0])} cr (+${r1((F.sales[0] / old.sales[0] - 1) * 100)}%). For FY28E we assume realisation −2% (higher base, MIP lapse risk) and margin ${r1(F.ebitda[1] / F.sales[1] * 100)}% (the captive CPVC resin plant helps from Q1FY28). Net: EPS −${Math.abs(epsChg(0))}% in FY27E, −${Math.abs(epsChg(1))}% in FY28E, −${Math.abs(epsChg(2))}% in FY29E. Working capital is a watch point: inventory rose ₹308 cr in H1 and cash fell to ₹405 cr.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (65.5x P/E on Sep-28E EPS: Astral's own one-year-forward P/E median since Apr-2021 times the building-materials peers' five-year move, set at initiation) and roll nothing forward; the quarter changes the earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 6-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 9.7% on 6-Nov from ₹1,388 (intraday low ₹1,215.50, a 52-week low). Our target is well above the street (Motilal Oswal ₹1,608, PL Capital ₹1,595, both BUY, 6-Nov): our multiple is above the 48-55x brokers use.`,
    scen: [['Bear', SC.bear.tp, '51x: PVC falls when the MIP lapses, volume ~6%, adhesive/paint margins stay low'], ['Base', V.tp, '65.5x Sep-28E'], ['Bull', SC.bull.tp, '77x: ~15% volume, CPVC resin lifts plumbing margin toward 20%, paints profitable']],
  },
  risks: [
    'Margin recovery slips: chemical and polymer prices stay high, or competitive pricing to defend volume persists into H2.',
    'PVC price fall when the minimum import price lapses (January 2027 unless extended) brings inventory losses; inventory is high at ₹1,426 cr.',
    'Paints stay loss-making; UK adhesives miss the 9-10% margin target.',
    'CPVC resin plant delay or slow ramp-up (guided: commercial production by March 2027, full use within a quarter).',
    'Valuation: our 65.5x multiple is above the street; a de-rating to the 48-55x brokers use would cut the target by 15-25%.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results (as reported from the BSE filing on results day), the 5-Nov earnings call, results-day news and broker notes of 6-Nov, and the 6-Nov closing price (Screener.in daily series). The press release and investor presentation were not fetched; segment figures are as stated on the call.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ASTRAL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${[0, 1, 2].map(epsChg)}`);
