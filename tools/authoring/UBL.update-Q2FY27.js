// UBL Q2FY27 results update (dated 29-Oct-2026: results were filed after market on 27-Oct-2026 and the earnings call was
// held on 28-Oct-2026, time not known to us, so we date the note the trading day after the call).
// Writes data/raw/UBL/research/updates/Q2FY27.json, read by public/update.html. New estimates/target/scenarios come from
// data/models/UBL.json; old estimates are the initiation's (history.json). Usage: node src/model.js UBL && node tools/authoring/UBL.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'UBL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UBL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`UBL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 29-Oct-2026). The company website is age-gated, so its presentation and
// transcript links were not read (not bypassed); NSE's archive did not respond. Figures are from the exchange filing
// (newspaper extract, BSE), Screener's quarterly table and results-day news.
const SRC = {
  fe: { t: 'UBL statement of standalone and consolidated results for the quarter ended 30-Sep-2026 (board meeting 27-Oct-2026), newspaper extract filed with BSE/NSE 29-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/6bc1c306-d129-4e81-92eb-d5281b74c676.pdf' },
  bt: { t: 'Business Today, "United Breweries shares zoom on Q2 earnings", 28-Oct-2026 12:05 IST (company statement; Nuvama, ICICI Securities, Choice Broking)', url: 'https://www.businesstoday.in/markets/stocks/story/united-breweries-shares-zoom-on-q2-earnings-more-upside-likely-564189-2026-10-28' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit excl. other income); daily close 29-Oct-2026', url: 'https://www.screener.in/company/UBL/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation (FY27E sales Rs10,172 cr, EBITDA Rs895 cr, other income Rs80 cr,
// interest Rs108 cr, depreciation Rs338 cr, tax 26%) after Q1 actuals: the remaining nine months spread evenly on the
// FY26 base. Sales: (10,172 - 3,067) / (2,053 + 2,073 + 2,250) = +11.4% on each FY26 quarter. EBITDA margin
// (895 - 283) / (10,172 - 3,067) = 8.6%. Other income, interest and depreciation = (FY27E - Q1) / 3.
const g9 = (10172 - 3067) / (2053 + 2073 + 2250), m9 = (895 - 283) / (10172 - 3067);
const est = { rev: 2053 * g9 }; est.ebitda = est.rev * m9; est.oi = (80 - 51) / 3; est.int = (108 - 23) / 3; est.dep = (338 - 86) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.74; est.eps = est.pat / 26.44;
const act = { rev: 2537, ebitda: 259, oi: 41, int: 28, dep: 89, pbt: 182.67, pat: 134.81, eps: 5.12 };
const q1 = { rev: 3067, ebitda: 283, oi: 51, int: 23, dep: 86, pbt: 224, pat: 166, eps: 6.29 };
const ly = { rev: 2053, ebitda: 130, oi: 15, int: 15, dep: 64, pbt: 65.80, pat: 46.34, eps: 1.76 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net sales (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation path after Q1 actuals: FY27E less Q1, spread evenly over Q2-Q4 (sales +11.4% on each FY26 quarter, EBITDA margin 8.6%, tax 26%). It ignores seasonality (Q2 is a monsoon quarter), so the margin variance overstates the beat somewhat. No pre-results consensus found. Net sales exclude excise duty (total income incl. excise ₹4,664 cr). Consolidated.',
  src: [SRC.fe, SRC.scr, SRC.bt],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Net sales (QoQ / YoY %)', pc(act.rev, q1.rev), pc(act.rev, ly.rev)],
    ['EBITDA (QoQ / YoY %)', pc(act.ebitda, q1.ebitda), pc(act.ebitda, ly.ebitda)],
    ['PAT (QoQ / YoY %)', pc(act.pat, q1.pat), pc(act.pat, ly.pat)],
    ['Depreciation (QoQ / YoY %)', pc(act.dep, q1.dep), pc(act.dep, ly.dep)],
    ['Finance cost (QoQ / YoY %)', pc(act.int, q1.int), pc(act.int, ly.int)],
  ],
  geos: [
    ['H1FY27 net sales (YoY %)', null, pc(3067 + 2537, 2864 + 2053)],
    ['H1FY27 EBITDA (YoY %)', null, pc(283 + 259, 311 + 130)],
    ['H1FY27 PAT (YoY %)', null, pc(166 + 134.81, 184 + 46.34)],
  ],
  kpis: [
    ['Net sales (₹ cr)', '2,537', '3,067', '+24% YoY on a weak base (Q2FY26 −3%); "strong volume growth, structural price increases, premiumisation"'],
    ['Gross margin (%)', '44.8', '41.0', '+191 bp YoY (Nuvama); Q1 had a ~300 bp war-cost hit'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Q2FY26 ${r1(mg(ly)).toFixed(1)}%; +${Math.round((mg(act) - mg(ly)) * 100)} bp YoY (company: +480 bp on its own basis)`],
    ['Volume growth (%)', 'n.a.', '+9 (sell-in)', 'Not quantified in what we could read (company site age-gated)'],
    ['Total income incl. excise (₹ cr)', '4,664', '5,970', 'Consolidated; excise is ~45% of gross'],
    ['Effective tax rate (%)', '26.2', '25.9', ''],
    ['H1FY27 PAT (₹ cr)', '301', '', '+31% YoY; H1 EPS ₹11.41'],
  ],
  src: [SRC.fe, SRC.scr, SRC.bt],
};

const quotes = [
  ['United Breweries, results statement (27-Oct-2026)', 'Net sales climbed 24 per cent, led by strong volume growth, structural price increases, premiumisation', 'bt'],
  ['Nuvama (BUY), results-day note', 'UBBL continued to gain share in profitable markets, particularly Karnataka, while new canning capacity', 'bt'],
  ['ICICI Securities (BUY, ₹1,300), results-day note', 'We remain positive on UBL as a play on India\'s under-penetrated beer market, with margins expanding sharply', 'bt'],
  ['ICICI Securities, results-day note', 'We broadly maintain our estimates for FY27-28E, modelling in revenue/EBITDA/PAT CAGRs of 13.2%/29.5%/33.1% over FY26-28E', 'bt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net sales (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Volume growth (%)', [9, 7, 6.5], [12, 7, 6.5]],
    ['Net revenue per case growth (%)', [1, 3, 3.5], [2, 3, 3.5]],
    ['EBITDA margin (%)', [8.8, 10.6, 11.5], [9.8, 11.2, 11.8]],
    ['Other income (₹ cr)', [80, 38, 40], [110, 38, 40]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = F.years.map((_, i) => Math.round((ne[i] / oe[i] - 1) * 100));
const out = {
  symbol: 'UBL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin recovery arrives a quarter early: EBITDA doubles on 24% sales growth. Estimates up, BUY retained',
  verdict: `A clear beat: sales 11% and EBITDA 31% above our path. We raise FY27-29E EPS by ${epsChg[0]}%/${epsChg[1]}%/${epsChg[2]}% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Net sales ₹${n0(act.rev)} cr, +24% YoY on a weak base (Q2FY26 −3%), 11% above our path; the company credits "strong volume growth, structural price increases, premiumisation". H1 sales +14%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (x2 YoY), margin ${r1(mg(act))}% vs ${r1(mg(ly))}% a year ago and ~${r1(mg(est))}% in our path: gross margin 44.8% (+191 bp YoY) as price increases recover the war-cost hit faster than we assumed. PAT ₹${n0(act.pat)} cr (x2.9 YoY), EPS ₹5.12 vs our ₹${est.eps.toFixed(2)}.`,
    'Below EBITDA, the build-out shows: depreciation +39% YoY (coolers, can lines, UP greenfield) and finance cost ₹28 cr (₹15 cr) on higher working-capital debt; other income stayed high at ₹41 cr.',
    `What changed: the margin recovery we had pencilled in for FY28 is already visible. FY27E volume +12% (was +9%), EBITDA margin 9.8% (+100 bp), FY28-29E margin +60/+30 bp; the 77.5x Sep-28E P/E is unchanged. Our target is well above every published broker target (₹1,300-1,480).`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Karnataka\'s alcohol-in-beverage excise, a weak FY26 base and price increases would lift volumes and, with a lag, margins. Q2 delivers both earlier than we modelled: sales +24% and EBITDA margin up ~3.9 pp YoY, with gross margin back to 44.8% despite glass, can and freight inflation that management had sized at ₹350-400 cr for FY27.',
    `Revenue: H1 net sales ₹5,604 cr (+14%). We now assume H2 +15% (Karnataka still in the base until May-2027, Q3FY26 was −1%, 2.5-3% pricing in 22 states since July), giving FY27E ₹${n0(F.sales[0])} cr (+14%). We could not read the volume/price split (company site age-gated), so the volume +12% / price +2% mix is our estimate. FY28-29E growth assumptions are unchanged.`,
    `Margins: H1 EBITDA margin 9.7%; we assume ~10% in H2 (H2FY26 8.4%), FY27E 9.8%, rising to 11.2% / 11.8% in FY28-29E. That remains below the 13-18% of FY18-FY20; input costs and state pricing approvals are the swing factors. EPS FY27E ₹${ne[0].toFixed(1)}, FY28E ₹${ne[1].toFixed(1)}.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (77.5x P/E on Sep-28E EPS: UBL's own five-year median one-year-forward P/E of 108x, cut by the FMCG set's 28% de-rating) and roll nothing forward; only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 29-Oct-2026 close of ₹${n0(M.price.last)}. The stock traded up to ₹1,316 (+15%) on 28-Oct and closed at ₹1,197.6 (+4.7%). The DCF stays far below: it capitalises today's margins, and the P/E target assumes the market keeps paying for a long margin recovery.`,
    scen: [['Bear', SC.bear.tp, '69x; volume growth −2 pp, margin −1.2 pp: costs persist, states delay pricing'], ['Base', V.tp, '77.5x Sep-28E'], ['Bull', SC.bull.tp, '94x; more states copy Karnataka, premium to 15%, margin +1 pp']],
  },
  risks: [
    'State excise and pricing: a reversal of Karnataka\'s structure, or delayed price approvals elsewhere.',
    'Input costs: glass, cans, barley, freight and the rupee; the Q2 margin gain could reverse.',
    'Weather: a wet or short summer cuts volumes; Q2 benefited from a weak base.',
    'Competition in premium (AB InBev, Carlsberg) and working capital: state receivables and debt-funded capex raise finance cost.',
    'Valuation: our target relies on 77.5x Sep-28E P/E; every broker we found is far below it.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 27-Oct-2026 results (exchange filing and newspaper extract), results-day news and broker comments, and the 29-Oct close (Screener.in). The 28-Oct-2026 earnings call could not be used (company site age-gated; no transcript public by the update date); later broker notes were not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`UBL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)}`);
