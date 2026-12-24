// Sumitomo Chemical India Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026 results).
// Writes data/raw/SUMICHEM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SUMICHEM.json; old estimates are the initiation's, from history.json.
// Usage: node src/model.js SUMICHEM && node tools/authoring/SUMICHEM.update-Q2FY27.js && node src/model.js SUMICHEM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SUMICHEM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SUMICHEM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`SUMICHEM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 27-Oct-2026).
const SRC = {
  ppt: { t: 'SCIL investor presentation, Q2 & H1 FY27 (filed with BSE/NSE 26-Oct-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/6ebb3856-836c-43ec-865b-bef8dd27cebf.pdf' },
  call: { t: 'SCIL Q2 & H1 FY27 earnings call, 27-Oct-2026 (audio filed the same day; transcript filed with BSE 30-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c7b4ea2b-397c-4ec7-9ee7-b9af56237eda.pdf' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated)', url: 'https://www.screener.in/company/SUMICHEM/consolidated/' },
};

// GAM's implied Q2 estimate = the path stated at initiation (assumptions _revenueWhy / _marginWhy):
// FY27E revenue ₹3,335 cr (+3%) with H2 +6% on H2FY26 (₹1,252 cr) and Q1 actual ₹1,063 cr, so Q2 = 3,335 − 1,063 − 1,327;
// FY27E EBITDA ₹684 cr with H2 at H2FY26's 18.6% margin, so Q2 = 684 − 233 − 247; other income = a quarter of the
// FY27E treasury income (₹174 cr, i.e. ₹201 cr less the ₹26.9 cr insurance claim); depreciation ₹17.3 cr, interest ₹2 cr, tax 25.5%.
const h2fy26 = 568.1 + 683.9;
const est = { rev: init.estimates.sales[0] - 1063.3 - h2fy26 * 1.06 };
est.ebitda = init.estimates.ebitda[0] - 233.3 - h2fy26 * 1.06 * 0.186;
est.oi = (201 - 26.9) / 4;
est.pat = (est.ebitda + est.oi - 17.3 - 2) * 0.745; est.eps = est.pat / sh;
const act = { rev: 907.3, gm: 40.7, ebitda: 185.8, oi: 43.6, pat: 157.4, eps: 157.4 / sh };
const q1 = { rev: 1063.3, gm: 39.2, ebitda: 233.3, oi: 47.3, pat: 214.5 - 26.9 * 0.745, eps: (214.5 - 26.9 * 0.745) / sh };
const q2fy26 = { rev: 929.8, gm: 43.1, ebitda: 218.0, oi: 38.8, pat: 177.8, eps: 3.56 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Q1 before the insurance claim' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue ₹3,335 cr with H2 +6% on H2FY26, FY27E EBITDA ₹684 cr with H2 at H2FY26's 18.6% margin, a quarter of FY27E treasury income, 25.5% tax. Q1FY27 PAT and EPS exclude the ₹26.9 cr Bhavnagar insurance claim (reported PAT ₹214.5 cr). No consensus figure was found by the update date.`,
  src: [SRC.ppt, SRC.scr],
};

// Operating metrics. The page's tables are headed "QoQ CC / YoY CC"; for SCIL these are plain rupee growth rates.
const ops = {
  verticals: [['Insecticides (38% of H1)', null, -9], ['Herbicides (25%)', null, -6], ['Fungicides (8%)', null, -6], ['Metal phosphides (9%)', null, 13], ['Plant growth regulators (9%)', null, 9], ['Animal nutrition & env. health (11%)', null, 18]],
  geos: [['Domestic (₹774 cr)', (774 / (1657 - 774) - 1) * 100, 2], ['Exports (₹127 cr)', (127 / (300 - 127) - 1) * 100, -23], ['Total revenue', (907.3 / 1063.3 - 1) * 100, -2.4]],
  kpis: [
    ['Volume growth YoY', 'High single-digit decline', 'Price-led growth', 'Selling prices largely stable in Q2 after March-June increases'],
    ['Gross margin (%)', '40.7', '39.2', '−240 bp YoY: high-cost April-June inventory flowed through; "largely normalised" by end-Q2'],
    ['Specialty brands growth, H1', '+22%', '–', 'SumiMax, Excalia Max, ProGibb and others; Excalia Max ~+50% in H1'],
    ['Branded share of exports, H1 (%)', '41', '34 (H1FY26)', 'Exports to the parent in Japan roughly halved (destocking)'],
    ['Cash & liquid investments (₹ cr)', '2,523', '2,113 (Mar-26)', 'Debt-free; H1 operating cash flow ₹447 cr (₹435 cr)'],
    ['Net working capital (days)', '76', '55 (Sep-25)', 'Inventory 115 days (95); to be reduced through H2'],
    ['Trade receivables (₹ cr)', '887', '903 (Sep-25)', 'H1 collections ₹2,231 cr (₹2,277 cr)'],
    ['Launches in Q2', 'Topgrain, Helibex', '–', 'Topgrain: first global launch of the Sumitomo Bio-rational biostimulant'],
  ],
  src: [SRC.ppt, SRC.call],
};
ops.geos = ops.geos.map(g => [g[0], Math.round(g[1] * 10) / 10, g[2]]);

const quotes = [
  ['Dr Suresh Ramachandran, MD', 'H1 FY \'27 was one of the most difficult first halves for the Indian agrochemical industry in over a decade.', 'call'],
  ['Dr Suresh Ramachandran, MD', 'We expect H2 of the current financial year to remain challenging for three main reasons.', 'call'],
  ['Dr Suresh Ramachandran, MD', 'Our goal for H2 is to grow over last year\'s sales where the market allows while protecting profitability.', 'call'],
  ['Kunal Mittal, EVP', 'Our sales volumes, however, fell by a high single-digit percentage due to lower consumption in the adverse weather conditions.', 'call'],
  ['Kunal Mittal, EVP', 'In H2 at this point of time based on all the information available, our margins are expected to be in the normal kind of a range as per the historical levels.', 'call'],
  ['Dr Suresh Ramachandran, MD', 'The major setback was in our exports to Japan, which has almost halved compared to the previous H1.', 'call'],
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
    ['Revenue growth (%)', [3, 11, 10], F.salesGrowth.slice(-3).map(r1)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const epsChg = i => Math.round((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'SUMICHEM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Drought quarter: volumes and margin miss, H2 guided soft. EPS cut 5-6%; the price fall takes us to HOLD',
  verdict: `A miss: revenue 4% and EBITDA 9% below our path. We cut FY27-29E EPS by ${-epsChg(0)}-${-epsChg(1)}% and the target to ₹${n0(V.tp)} (₹${n0(prev.tp)}). The stock has fallen 22% since our SELL initiation; at ₹${n0(M.price.last)} it offers ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−2% YoY, −15% QoQ) vs our ₹${n0(est.rev)} cr: volumes fell high single digits in the weakest monsoon since 2015 (−13%); prices held. Domestic +2% to ₹774 cr; exports −23% to ₹127 cr as the parent in Japan destocked.`,
    `EBITDA ₹${n0(act.ebitda)} cr (−15% YoY), margin ${r1(mg(act))}% vs our ${r1(mg(est))}%: high-cost April-June inventory went through cost of sales (gross margin 40.7%, −240 bp YoY). PAT ₹${n0(act.pat)} cr (−11%) vs our ₹${n0(est.pat)} cr. H1 EBITDA margin 21.3% (22.0%).`,
    'Specialty brands grew ~22% in H1 (Excalia Max ~+50%); two launches (Topgrain, Helibex). Cash ₹2,523 cr, but inventory rose to 115 days (95).',
    'What changed: management calls H2 "challenging" (El Nino into rabi, reservoirs ~25% lower). We now assume a flat H2, FY27E revenue −0.5% (was +3%), margin 20.0% (20.5%). Method and multiple (28x Sep-28E P/E) unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation thesis that FY27 would be a weak monsoon year, and was worse than our path in two places: volumes (domestic held up only through stable prices) and exports to the parent, which we had treated as a growth driver. The margin miss is mostly timing: Q1 enjoyed cheap opening stock and Q2 paid for April-June buying; H1 at 21.3% is close to the 20%-plus the company targets.',
    'H2 is the risk. Management\'s own aim is only to "grow over last year where the market allows"; we assume H2 flat on H2FY26 at an ~18% EBITDA margin, giving FY27E revenue ₹3,222 cr (−0.5%) and EBITDA ₹644 cr. Elevated inventory (115 days) argues for price discounts rather than restocking. FY28E growth trimmed to 10% (11%); FY28-29E margins 20.5% / 20.75% (21%), as prices softened from June and Chinese generics cap pricing. The paraquat ban (glyphosate) and new plants for the parent (Dahej from Q2FY28) are upside we do not model separately.',
    `The rating change is the share price, not a better view: the stock fell from ₹433 at initiation to ₹${n0(M.price.last)} (−22%), largely before the results. At ${r1(M.price.last / ne[1])}x FY28E EPS it already trades at about our 28x target multiple; we see limited upside until the rabi season and exports to Japan are clearer.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (28x P/E on Sep-28E EPS: the ~42x forward median since 2023, cut for the sector de-rating and for our ~8% EPS growth): one weak quarter in a drought year does not change that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 27-Oct-2026 close of ₹${n0(M.price.last)} (Screener.in), which fell 4% on the day from ₹354.30. The EV/EBITDA cross-check (₹${Math.round(ev.value)}) is close to the price; the DCF (₹${Math.round(dcf.value)}) still says the market pays for growth we do not forecast.`,
    scen: [['Bear', SC.bear.tp, '22x: rabi also fails, Chinese generic prices fall, margin ~18.5-19%'], ['Base', V.tp, '28x Sep-28E'], ['Bull', SC.bull.tp, '35x: normal monsoon FY28, parent plants and molecules lift growth to mid-teens, margin ~21.5%']],
  },
  risks: [
    'Upside: a good rabi (commodity prices are up), faster recovery in exports to Japan, glyphosate gains after the paraquat ban, a use for the ₹2,500 cr cash.',
    'Downside: El Nino extends into FY28 kharif; channel inventory leads to price cuts and margin below 20%.',
    'Exports to the parent stay weak as global destocking of Sumitomo molecules drags on.',
    'Inventory (115 days) and receivables: write-downs or slower collections in a drought year.',
    'New management (MD from 1-Sep-2026) and the "Good to Great" programme: execution and any capital-allocation change.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results and investor presentation, the 27-Oct-2026 earnings call (transcript filed later; quotes checked against it), and the 27-Oct closing price (Screener.in daily series). No pre-results consensus or post-results broker note was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SUMICHEM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
