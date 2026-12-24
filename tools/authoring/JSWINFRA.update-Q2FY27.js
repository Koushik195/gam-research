// JSW Infrastructure Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results).
// Writes data/raw/JSWINFRA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/JSWINFRA.json; the old estimates are the initiation's (history.json).
// Usage: node src/model.js JSWINFRA && node tools/authoring/JSWINFRA.update-Q2FY27.js && node src/model.js JSWINFRA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JSWINFRA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSWINFRA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`JSWINFRA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 28-Oct-2026). The company's investor pages were not fetched; the results
// figures are as reported on results day (Upstox, 27-Oct-2026 19:27 IST) and in the PL note of 28-Oct-2026,
// which also summarises the earnings call. Screener's quarterly table carries the quarter.
const SRC = {
  news: { t: 'Upstox, "JSW Infrastructure Q2 results: net profit declines 12% on unrealised forex losses", 27-Oct-2026 19:27 IST (company results release figures)', url: 'https://upstox.com/news/market-news/earnings/jsw-infrastructure-q2-results-net-profit-declines-12-on-unrealised-forex-losses-revenue-rises-to-1-481-crore/article-202486/' },
  pl: { t: 'Prabhudas Lilladher (PL), JSW Infrastructure Q2FY27 Result Update "Strong logistic push to muted ports volumes", 28-Oct-2026 (incl. Q2FY27 earnings-call highlights)', url: 'https://www.plindia.com/pl-research/jsw-infrastructure-jswinfra-in-q2fy27-result-update-strong-logistic-push-to-muted-ports-volumes-upgrade-to-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated)', url: 'https://www.screener.in/company/JSWINFRA/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E segment drivers applied to the Q2FY26 base
// (assumptions as of 30-Sep-2026): ports revenue +11% YoY at a 50% EBITDA margin, logistics +82% YoY at 24%.
// Below EBITDA, the rest of FY27E after Q1 spread evenly over three quarters: depreciation (715 - 166) / 3,
// other income (450 - 57) / 3, finance cost (450 - 102) / 3; tax (incl. minorities) 24%.
const base = { port: 1103, log: 163 };
const est = { portRev: base.port * 1.11, logRev: base.log * 1.82 };
est.portE = est.portRev * 0.50; est.logE = est.logRev * 0.24;
est.rev = est.portRev + est.logRev; est.ebitda = est.portE + est.logE;
est.pat = (est.ebitda - (714.76 - 166) / 3 + (450 - 57) / 3 - (450 - 102) / 3) * 0.76; est.eps = est.pat / sh;
const act = { rev: 1481, portRev: 1202, logRev: 279, ebitda: 674, portE: 594, logE: 81, pat: 318, eps: 318 / sh };
const q1 = { rev: 1445, portRev: 1208, logRev: 237, ebitda: 674, portE: 602, logE: 73, pat: 347, eps: 347 / sh };
const yoy = { rev: 1266, portRev: 1103, logRev: 163, ebitda: 610, portE: 582, logE: 25, pat: 361, eps: 361 / sh };
const mg = o => o.ebitda / o.rev * 100;
const plE = { rev: 1436, ebitda: 658, pat: 393 }; // PL's pre-results Q2FY27E (its 28-Oct-2026 note)
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'PL est.', 'Var. vs PL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: plE.rev, y: yoy.rev, q: q1.rev, f: 'n0' },
    { k: 'Ports revenue (₹ cr)', a: act.portRev, e: est.portRev, c: 1170, y: yoy.portRev, q: q1.portRev, f: 'n0' },
    { k: 'Logistics revenue (₹ cr)', a: act.logRev, e: est.logRev, c: null, y: yoy.logRev, q: q1.logRev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: plE.ebitda, y: yoy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: plE.ebitda / plE.rev * 100, y: mg(yoy), q: mg(q1), f: 'pct', bp: true },
    { k: 'Ports EBITDA (₹ cr)', a: act.portE, e: est.portE, c: null, y: yoy.portE, q: q1.portE, f: 'n0' },
    { k: 'Logistics EBITDA (₹ cr)', a: act.logE, e: est.logE, c: null, y: yoy.logE, q: q1.logE, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: plE.pat, y: yoy.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹, 233 cr shares)', a: act.eps, e: est.eps, c: null, y: yoy.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E drivers applied to Q2FY26 (ports +11% YoY at 50% margin, logistics +82% at 24%; depreciation, other income and finance cost = the rest of FY27E after Q1 spread over three quarters; tax 24%). No published consensus was found: the street column is PL's pre-results estimate. PAT includes an unrealised FX loss on the US$ notes (amount not disclosed in the sources used; Screener's interest line ₹257 cr vs ₹102 cr in Q1). EPS on the 233 cr post-QIP shares (reported ₹1.36). Logistics EBITDA = revenue x 28.9% margin.`,
  src: [SRC.news, SRC.pl, SRC.scr],
};

const g = (a, b) => (b ? r1((a / b - 1) * 100) : null);
const ops = {
  // The page's two small tables are headed "Industry vertical" / "Geography" with QoQ / YoY columns: used here
  // for segment revenue and segment profit growth (QoQ %, YoY %).
  verticals: [['Ports revenue', g(act.portRev, q1.portRev), g(act.portRev, yoy.portRev)], ['Logistics revenue', g(act.logRev, q1.logRev), g(act.logRev, yoy.logRev)], ['Total revenue', g(act.rev, q1.rev), g(act.rev, yoy.rev)], ['Cargo volume (29.4 MMT)', -5.2, 1.8], ['India cargo (ex-Fujairah)', null, 8.0]],
  geos: [['Ports EBITDA', g(act.portE, q1.portE), g(act.portE, yoy.portE)], ['Logistics EBITDA', g(act.logE, q1.logE), g(act.logE, yoy.logE)], ['Group EBITDA', g(act.ebitda, q1.ebitda), g(act.ebitda, yoy.ebitda)], ['PAT (attributable)', g(act.pat, q1.pat), g(act.pat, yoy.pat)]],
  kpis: [
    ['Cargo handled (MMT)', '29.4', '31.0', 'H1 60.5 MMT (+4%; India +10%); Fujairah nil, Jaigarh and Paradip iron ore weaker'],
    ['Ports revenue per tonne (₹)', '412', '390', '+5.7% QoQ on ancillary services (PL)'],
    ['Third-party cargo share (%)', '45', '', '46% a year ago'],
    ['Ports EBITDA margin (%)', r1(act.portE / act.portRev * 100).toFixed(1), r1(q1.portE / q1.portRev * 100).toFixed(1), 'Fujairah fixed costs (H1 EBITDA loss ~₹16 cr), lower Jaigarh volumes, higher opex'],
    ['Logistics EBITDA margin (%)', '28.9', '30.8', 'Rail-rake revenue booked net of haulage; ~25% on a gross basis'],
    ['Rail rakes (fleet)', '78', '42', '32 more in H2FY27: at least 110 by Mar-2027'],
    ['Cash and bank (₹ cr)', '8,985', '9,863', 'Gross debt ₹7,292 cr; net cash ₹1,693 cr'],
    ['Capex to date (₹ cr, cumulative)', '8,250', '6,900', 'FY27-28 guidance unchanged at ₹16,500 cr'],
  ],
  src: [SRC.news, SRC.pl],
};

// No verbatim transcript was available by 28-Oct-2026 in the sources used: these are management's statements on
// the Q2FY27 earnings call as summarised in PL's 28-Oct-2026 note (paraphrased, not verbatim).
const CALL = 'Q2FY27 earnings call, as summarised by PL (28-Oct-2026); paraphrase';
const quotes = [
  ['Management (call)', 'FY27 operating EBITDA guidance stays at ₹2,950-3,000 cr; ports EBITDA ₹2,550-2,560 cr versus ₹2,600 cr earlier, mainly because of Fujairah.'],
  ['Management (call)', 'Eight Fujairah tanks are under testing, with operations expected from early November, subject to approvals and demand; storage demand remains weak.'],
  ['Management (call)', 'India cargo growth of 8-10% YoY is expected in H2FY27; Jaigarh-Dharamtar combined FY27 cargo target ~46 MMT.'],
  ['Management (call)', 'FY27 logistics EBITDA guidance remains above ₹400 cr; revenue guidance cut to ~₹1,400 cr on net-of-haulage accounting, margin guidance raised to 28% from 24%.'],
  ['Management (call)', 'Other income stays supported by ~₹6,400 cr of net QIP money until it is spent on capex; H2 interest broadly at H1 levels, slightly higher on leased rakes.'],
  ['Management (call)', 'The slurry pipeline, Jatadhar and the Jaigarh/Dharamtar expansions remain on track for Mar-2027 (Jaigarh Jun-2027); 300 MTPA by FY28, 400 MTPA by FY30.'],
].map(([who, text]) => ({ who, text, src: CALL }));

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
    ['Ports revenue growth (%)', [11, 40, 22], [9.7, 40, 22]],
    ['Ports EBITDA margin (%)', [50, 52.5, 53.5], [50, 52.5, 53.5]],
    ['Logistics revenue growth (%)', [82, 69, 32], [96, 60, 30]],
    ['Logistics EBITDA margin (%)', [24, 24, 24], [29, 28, 28]],
    ['Capex (₹ thousand cr)', [8.5, 8.0, 6.0], [6.0, 10.0, 6.0]],
  ],
};

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ebitda28 = (F.ebitda[1] + F.ebitda[2]) / 2;
const out = {
  symbol: 'JSWINFRA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Logistics carries the quarter, Fujairah and an FX loss hold back ports and PAT. Upgrade to BUY as the stock falls 12%',
  verdict: `EBITDA in line (₹${n0(act.ebitda)} cr, our ₹${n0(est.ebitda)} cr), PAT a miss on an unrealised FX loss. We cut FY27E ports revenue, lift logistics margins to the new 28% guidance and shift capex into FY28: FY28E EBITDA +${r1((F.ebitda[1] / old.ebitda[1] - 1) * 100)}%, target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock is down to ₹${n0(M.price.last)}, ${Math.round(V.upside)}% below target: BUY (was HOLD).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+17% YoY, +2.5% QoQ), 3% below our path; EBITDA ₹${n0(act.ebitda)} cr (+11% YoY, flat QoQ), in line, margin 45.5% (−260 bp YoY). Ports revenue ₹${n0(act.portRev)} cr (+9%) on cargo of 29.4 MMT (+2%; India +8%, Fujairah nil); ports EBITDA only +2%.`,
    `Logistics is the swing factor: revenue ₹${act.logRev} cr (+71% YoY), EBITDA ~₹${act.logE} cr at 28.9%, as the rake fleet went from 42 to 78 (110 by Mar-2027). Management cut FY27 logistics revenue guidance to ~₹1,400 cr (net of haulage) but kept EBITDA above ₹400 cr and raised margin guidance to 28%.`,
    `PAT ₹${act.pat} cr (−12% YoY) was ~19% below our ₹${n0(est.pat)} cr and PL's ₹393 cr: an unrealised FX loss on the US$ notes (rupee depreciation) sits in finance cost, offsetting higher treasury income (other income ₹189 cr vs ₹57 cr in Q1).`,
    `What changed: ports EBITDA guidance trimmed to ₹2,550-2,560 cr (Fujairah), group EBITDA guidance held at ₹2,950-3,000 cr, FY27-28 capex guidance kept at ₹16,500 cr with only ~₹2,000 cr spent in H1 (we move spend into FY28). Our FY27E EBITDA ₹${n0(F.ebitda[0])} cr sits at the guidance mid-point. 19.5x Sep-28E EV/EBITDA unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis is unchanged: a step change in capacity by Mar-2027 (slurry pipeline, Jatadhar, Jaigarh/Dharamtar) drives FY28E. The quarter does not test that thesis; it confirms the two near-term drags we flagged, Fujairah (still shut, restart from November) and lumpy captive cargo at Jaigarh, and shows logistics scaling faster than we assumed.',
    `Ports: FY27E revenue growth cut to 9.7% (₹5,100 cr) from 11% on the Q2 volume shortfall; margins unchanged (50% / 52.5% / 53.5%), which keeps FY27E ports EBITDA at ~₹2,550 cr, the new guidance. FY28-29E growth unchanged because the Mar-2027 projects are on track, but off a lower base.`,
    'Logistics: rail-rake income is now booked net of haulage, so revenue is lower and margins higher for the same profit. We move to the new basis: FY27E revenue ~₹1,400 cr at 29% (EBITDA ~₹405 cr, was ~₹312 cr), FY28-29E at 28%. Below EBITDA, other income rises (₹520 cr in FY27E) on the QIP cash, finance cost rises to ₹580 cr including the Q2 FX loss, and capex shifts from FY27E (₹6,000 cr) into FY28E (₹10,000 cr).',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `19.5x Sep-28E EBITDA ~₹${n0(ebitda28)} cr, less Sep-27E net debt and minorities, plus QIP cash`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged (19.5x Sep-28E consolidated EV/EBITDA, from JSW Infrastructure's own forward median of 21.7x adjusted for the infrastructure set's de-rating). The target rises ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on higher logistics EBITDA and lower Sep-27E net debt as capex moves later. At the 28-Oct-2026 close of ₹${n0(M.price.last)} (₹${n0(prev.price)} at initiation) the upside is ${Math.round(V.upside)}%: BUY under the house rule. The DCF stays far below because it values the 300-400 MTPA build-out only after its capex; it is a cross-check, not the target.`,
    scen: [['Bear', SC.bear.tp, '17x: Mar-2027 projects slip a year, Fujairah stays shut, rakes under-used'], ['Base', V.tp, '19.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '21.5x: projects on time and full, Fujairah normal, 110+ rakes earn early']],
  },
  risks: [
    'Project timing: the slurry pipeline, Jatadhar and Jaigarh/Dharamtar expansions all due by Mar-2027 to Jun-2027; a slip moves FY28E EBITDA materially.',
    'Captive dependence on JSW Group cargo (~55%) and on JSW Steel\'s Dolvi/Vijayanagar sourcing shifts between Jaigarh and Dharamtar.',
    'Fujairah: restart depends on approvals and storage demand; insurance claims still under assessment.',
    'Rupee depreciation: unrealised FX losses on the US$ notes hit reported PAT, as in Q2.',
    'Capex of ₹16,500 cr over FY27-28 plus new bids (Oman, Keni, Murbe, major-port terminals) can lift debt and dilute returns.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results and results-day reports, the Q2FY27 earnings call as summarised in PL\'s 28-Oct-2026 note, Screener.in quarterly data and the 28-Oct closing price (NSE, via Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JSWINFRA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
