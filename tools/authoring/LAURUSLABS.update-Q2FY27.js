// LAURUSLABS Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results, announced
// during market hours with the call the same day). Writes data/raw/LAURUSLABS/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target/scenarios come from data/models/LAURUSLABS.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js LAURUSLABS && node tools/authoring/LAURUSLABS.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LAURUSLABS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LAURUSLABS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`LAURUSLABS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 30-Oct-2026). Laurus's results PDF and the BSE filing were not fetched
// (BSE refuses automated fetches); results figures are as reported on results day and checked against Screener.
const SRC = {
  call: { t: 'Laurus Labs Q2FY27 earnings call, 29-Oct-2026 (as summarised by Sovrenn, 30-Oct-2026; transcript later filed with BSE/NSE)', url: 'https://www.sovrenn.com/knowledge/laurus-labs-q2-fy27-concall-rs-2-216-cr-revenue-peptide-expansion-outlook' },
  call2: { t: 'Laurus Labs Q2FY27 earnings call, 29-Oct-2026 (CompoundingAI call summary)', url: 'https://compoundingai.in/market-news/lauruslabs-q2-fy27-earnings-call' },
  pr: { t: 'Laurus Labs Q2FY27 press release, 29-Oct-2026, as reported by Indian Pharma Post (30-Oct-2026)', url: 'https://www.indianpharmapost.com/news/laurus-labs-q2-profit-surges-126-to-rs-441-crore-revenue-jumps-33-to-rs-2206-crore-22277' },
  bt: { t: 'Business Today, 29-Oct-2026 16:13 IST (segment revenue, EBITDA, H1 capex, share price)', url: 'https://www.businesstoday.in/markets/stocks/story/laurus-labs-shares-rise-3-after-q2-results-net-profit-jumps-126-to-rs-441-crore-564549-2026-10-29' },
  sahi: { t: 'Sahi, 29-Oct-2026 15:43 IST (consensus net profit Rs354 cr)', url: 'https://www.sahi.com/news/laurus-labs-reports-q2-consolidated-net-profit-of-440-crore-versus-195-crore-yoy' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income; PAT attributable via Profit for EPS)', url: 'https://www.screener.in/company/LAURUSLABS/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's FY27E path spread evenly over Q2-Q4 after Q1 actuals
// (assumptions._revenueWhy / _marginWhy at 30-Sep-2026): revenue (8,287 - 2,026) / 3 = Rs2,087 cr; EBITDA margin
// ~29.5% for Q2-Q4; depreciation (548 - 124) / 3, interest (185 - 42) / 3, other income (20 - 9.2) / 3; tax 25%;
// CDMO small molecules ~Rs720 cr a quarter; gross margin "similar" to Q1's 62.7%.
const est = { rev: (8287 - 2026) / 3, cdmo: 720, gm: 62.7 };
est.ebitda = est.rev * 0.295;
est.pat = (est.ebitda - (548 - 124) / 3 - (185 - 42) / 3 + (20 - 9.2) / 3) * 0.75; est.eps = est.pat / 53.99;
const act = { rev: 2206, cdmo: 875, gm: 63.0, ebitda: 750, pat: 441, eps: 8.17 };
const q1 = { rev: 2026, cdmo: 835, gm: 62.7, ebitda: 638, pat: 368, eps: 6.80 };
const q2fy26 = { rev: 1653, cdmo: 875 / 1.86, gm: 63.0 - 3.1, ebitda: 403, pat: 195, eps: 3.61 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'CDMO small molecules (₹ cr)', a: act.cdmo, e: est.cdmo, c: null, y: q2fy26.cdmo, q: q1.cdmo, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: est.gm, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: 354, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Consensus = market estimate cited by Sahi on results day' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation\'s FY27E path spread over Q2-Q4 after Q1 actuals: revenue ₹2,087 cr, CDMO ~₹720 cr, EBITDA margin 29.5%, D&A ₹141 cr, interest ₹48 cr, other income ₹4 cr, tax 25%. EBITDA on Screener\'s basis, before other income (company-reported ₹762 cr, 34.5%, includes it). PAT is attributable to owners (Laurus Bio minority absorbs part of its loss). Q2FY26 CDMO and gross margin derived from the reported +86% and +310 bp.',
  src: [SRC.bt, SRC.scr, SRC.sahi, SRC.pr],
};

const ops = {
  verticals: [['CDMO small molecules', r1((875 / 835 - 1) * 100), 86], ['Laurus Bio', r1((29 / 35 - 1) * 100), -38], ['Affordable medicines (API + FDF)', r1((1302 / 1156 - 1) * 100), 15], ['Generic API', null, 1], ['Formulations (FDF)', null, 31]],
  geos: [['Total revenue, Q2 (reported)', r1((2206 / 2026 - 1) * 100), 33], ['CDMO small molecules, H1', null, 77], ['Affordable medicines, H1', null, 13], ['Revenue, H1', null, 31], ['EBITDA, H1 (company basis)', null, 72]],
  kpis: [
    ['Gross margin (%)', '63.0', '62.7', 'H1 62.9%; guidance >60% reaffirmed'],
    ['EBITDA margin, company basis (%)', '34.5', '31.8', 'Highest ever; guidance >30% reaffirmed'],
    ['Capex (₹ cr)', '~470', '394', 'H1 ₹864 cr; ₹3,000 cr over FY27-28 reaffirmed'],
    ['Net debt (₹ cr)', '2,466', '2,656', 'Net debt/EBITDA ~1.0x (Q1 1.28x)'],
    ['R&D (% of sales, H1)', '4.3', '5.8 (Q1)', 'H1 R&D +34% YoY'],
    ['ROCE, H1 (%)', '22.5', '17.7 (FY26)', ''],
    ['Peptide SPPS reactor volume (L)', '>16,000', '', 'First commercial peptide block commissioned at Vizag'],
    ['Acquisitions announced', '2', '', '60% of Galenvs Sciences (Canada, oligos); majority of SI & C Resins (peptide resins)'],
  ],
  src: [SRC.call, SRC.bt, SRC.pr],
};
// Page gap: update.js labels these tables "Industry vertical" / "Geography" with "QoQ CC / YoY CC" columns (TCS
// layout). For Laurus the left table is business lines and the right is H1 lines; growth is reported, not CC.

const quotes = [
  ['Dr Satyanarayana Chava, Founder & CEO', 'Laurus achieved another record quarter of strong growth in Revenue and Profits', 'pr'],
  ['Dr Satyanarayana Chava, Founder & CEO', 'The company operationalized its first commercial scale peptide plant in Vizag ... significant capacity expansion is already under progress to address surging demand for peptide therapeutics', 'pr'],
  ['Krishna Chaitanya Chava, ED & Head CDMO (as summarised)', 'Utilization will be fairly high even for validation campaigns', 'call'],
  ['Krishna Chaitanya Chava, ED & Head CDMO, on GLP-1 peptide contracts (fragment)', '... very meaningful role ...', 'call2'],
  ['CFO, on asset turn (fragment)', '... inch towards [the historical 1.4x peak] ...', 'call2'],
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
    ['Revenue growth (%)', [21.6, 12.4, 12.7], F.sales.map((s, i) => r1((s / (i ? F.sales[i - 1] : 6813) - 1) * 100))],
    ['CDMO small-molecule growth (%)', [58, 20, 20], [80, 20, 20]],
    ['Laurus Bio growth (%)', [14, 29, 26], [-22, 45, 30]],
    ['EBITDA margin (%)', [30.0, 30.5, 31.0], F.ebitda.map((v, i) => r1(v / F.sales[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsUp = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));
const out = {
  symbol: 'LAURUSLABS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `CDMO and a 34% margin deliver a large beat; EPS up ${Math.min(...epsUp)}-${Math.max(...epsUp)}%, target to ₹${n0(V.tp)}, but the price has run further: SELL`,
  verdict: `A clear beat: PAT ₹441 cr vs our ₹${n0(est.pat)} cr and the street's ₹354 cr. We raise FY27-29E EPS by ${Math.min(...epsUp)}-${Math.max(...epsUp)}% and the target ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} (+${Math.round((M.price.last / prev.price - 1) * 100)}% since initiation) the stock trades ${Math.round(M.price.last / ne[1])}x FY28E EPS and ${Math.round(-V.upside)}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+33% YoY, +9% QoQ), 6% above our path. CDMO small molecules ₹875 cr (+86% YoY) vs the ~₹720 cr a quarter we had assumed: management's "plus/minus ₹100 cr" band held at the top. Affordable medicines ₹1,302 cr (+15%): FDF +31%, API +1%. Laurus Bio weak at ₹29 cr (−38%).`,
    `EBITDA ₹750 cr (Screener basis), margin 34.0% vs our 29.5% and Q1's 31.5%, on a 63% gross margin; company basis 34.5%, the highest ever. PAT ₹441 cr (+126% YoY) beat us by ${Math.round((act.pat / est.pat - 1) * 100)}% and consensus by 25%.`,
    'Capacity and M&A: first commercial peptide block commissioned (>16,000 L SPPS), LB-4 fermentation plant in Q3FY27, two small acquisitions (oligos, peptide resins). Capex ₹864 cr in H1, ₹3,000 cr over FY27-28 reaffirmed; net debt ₹2,466 cr, ~1.0x EBITDA.',
    `What changed: we now model CDMO +80% in FY27E (was +58%) and a 32% EBITDA margin for FY27-29E (was 30-31%). The 38.5x Sep-28E P/E is unchanged; the stock (${Math.round(M.price.last / ne[1])}x FY28E) prices in a much faster CDMO ramp than the quarter shows.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter breaks two of our initiation cautions. We expected CDMO revenue to step down from Q1\'s ₹835 cr as launch-stocking supplies paused; instead it rose to ₹875 cr, and management calls CDMO growth "pretty consistent". We expected margins to dip to ~29.5% as R&D and new plants added cost; instead the margin rose 250 bp QoQ to 34.0% on mix and operating leverage. Affordable medicines also grew faster (+15%), led by FDF.',
    `We raise FY27E revenue ${Math.round((F.sales[0] / old.sales[0] - 1) * 100)}% to ₹${n0(F.sales[0])} cr (CDMO ~₹850 cr a quarter in H2, FDF +20%, API +3%, Bio −22%) and set the EBITDA margin at 32.0% for FY27-29E: H1 was 32.8%, and H2 carries start-up costs for LB-4, the peptide block and Unit 7. FY28-29E CDMO growth stays at +20% a year on the higher base; peptide commercial revenue is guided for around FY29, and management gave no revenue guidance.`,
    'What we do not change: Laurus remains a capex-heavy business (asset turn ~1.0x, operating cash flow down 26% in H1, free cash flow slightly negative) with a boom-bust CDMO record (FY23 purchase order, FY24 bust). The quarter raises earnings, not the multiple: our 38.5x is Laurus\'s own forward-P/E median x the pharma sector factor, and one strong quarter does not change that history.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiples (38.5x P/E on Sep-28E EPS; bull 47.5x, bear 33x, from Laurus's own forward-P/E percentiles since Apr-2021 x 1.082 sector factor). Higher estimates lift the target ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(-V.upside)}% below the 30-Oct-2026 close of ₹${n0(M.price.last)}. The stock rose ~10% over the two sessions (₹2,185 on 28-Oct, ₹2,245 on 29-Oct, ₹2,406 on 30-Oct). Even our bull case (₹${n0(SC.bull.tp)}) is below the price: the market capitalises a CDMO ramp (peptides, GLP-1) that the company has not yet guided to. Pre-results, Nuvama (16-Oct) had Buy with ₹2,520 on 35x Sep-28E EV/EBITDA; our target sits well below the street.`,
    scen: [['Bear', SC.bear.tp, '33x: launch-stocking CDMO pauses, ARV prices fall, margin back towards 29%'], ['Base', V.tp, '38.5x Sep-28E'], ['Bull', SC.bull.tp, '47.5x: CDMO ~30% a year after FY27, peptide/GLP-1 contract, margin ~34%']],
  },
  risks: [
    'Upside risk to a SELL: a large peptide or GLP-1 supply contract, or CDMO holding ~₹875 cr+ a quarter, would justify higher estimates; the street values Laurus on 35-65x.',
    'CDMO lumpiness: Phase III/launch supplies were ~45% of Q1 CDMO revenue and can pause once customers have built stock.',
    'Execution on ₹3,000 cr of capex (Unit 7, peptides, LB-4, KRKA JV): fixed costs arrive before revenue; asset turn ~1.0x.',
    'ARV/API pricing (API +1% in Q2) and long-acting injectables; rupee and solvent costs.',
    'A crowded long position after an ~80% rally in six months: any CDMO slowdown would meet a stock on ~75x FY28E EPS.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results and press release, the 29-Oct earnings call (as summarised), results-day news, and the 30-Oct closing price (Screener.in weekly close, Friday 30-Oct-2026).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LAURUSLABS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsUp}`);
