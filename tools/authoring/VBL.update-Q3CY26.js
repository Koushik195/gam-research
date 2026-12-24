// VBL Q3CY26 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and call).
// VBL reports January-December, so the quarter after the 30-Sep-2026 initiation is Jul-Sep 2026 (Q3CY26).
// Writes data/raw/VBL/research/updates/Q3CY26.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/VBL.json; old estimates from history.json (the initiation event).
// Usage: node src/model.js VBL && node tools/authoring/VBL.update-Q3CY26.js && node src/model.js VBL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'VBL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'VBL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`VBL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the close on 2-Nov-2026).
const SRC = {
  ppt: { t: 'VBL Q3 & 9M CY2026 results presentation, 30-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f9f81d9b-2db7-4458-ab6c-552cd4973efa.pdf' },
  call: { t: 'VBL Q3 CY2026 earnings call, 30-Oct-2026 (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c33be254-f40c-4a54-939d-1c0d20c8ca77.pdf' },
  choice: { t: 'Choice Institutional Equities, VBL Q3CY26 result note, via InvestmentGuruIndia (31-Oct-2026)', url: 'https://investmentguruindia.com/newsdetail/buy-varun-beverages-ltd-for-target-rs-460-by-choice-institutional-equities636839' },
  ventura: { t: 'Ventura Securities, results-day stock move (30-Oct-2026)', url: 'https://www.venturasecurities.com/news/stocks/varun-beverages-shares-drop-5-5-even-with-33-revenue-growth/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/VBL/consolidated/' },
};

// GAM's implied Q3CY26 estimate = what the initiation's CY26E left for H2 after the reported H1 (Screener basis),
// split between Q3 and Q4 in the CY25 pattern (Q3CY25 share of H2CY25: revenue 54.1%, EBITDA 64.1%, PAT 73.8%).
// Volume: India Q3CY25 177.6 mn x 1.11 (initiation H2 India +11%) + International 97.7 mn x 1.12 + ~12 mn Twizza.
const h1 = { rev: 6574 + 8545, ebitda: 1525 + 2328, pat: 879 + 1510 };
const h2py = { rev: 4961 + 4204, ebitda: 1139 + 637, pat: 732 + 260 };
const q3py = { rev: 4960.7, ebitda: 1140.4, pat: 731.5, vol: 275.3, volIn: 177.6, eps: 2.16 };
const old = init.estimates;
const est = {
  rev: (old.sales[0] - h1.rev) * 4961 / h2py.rev,
  ebitda: (old.ebitda[0] - h1.ebitda) * 1139 / h2py.ebitda,
  pat: (old.pat[0] - h1.pat) * 732 / h2py.pat,
  volIn: 177.6 * 1.11, volInt: (275.3 - 177.6) * 1.12 + 12,
};
est.vol = est.volIn + est.volInt; est.eps = est.pat / sh;
const act = { rev: 6607.6, ebitda: 1426.7, pat: 830.6, vol: 354.4, volIn: 217.7, volInt: 136.7 };
act.eps = act.pat / 338.2;
const q2 = { rev: 8545, ebitda: 2328, pat: 1510, vol: 469, eps: 4.45 };
const cons = { rev: 6105.3, ebitda: 1399.0, pat: 805.8 }; // Choice Institutional Equities' estimate (the only one found)
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q3CY26A', 'GAM est.', 'Var. vs GAM', 'Choice est.', 'Var. vs Choice', 'Q3CY25', 'YoY', 'Q2CY26', 'QoQ'],
  rows: [
    { k: 'Sales volume (mn cases)', a: act.vol, e: est.vol, c: null, y: q3py.vol, q: q2.vol, f: 'n1' },
    { k: 'India volume (mn cases)', a: act.volIn, e: est.volIn, c: null, y: q3py.volIn, q: null, f: 'n1' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q3py.rev, q: q2.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q3py.ebitda, q: q2.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 22.9, y: mg(q3py), q: mg(q2), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q3py.pat, q: q2.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q3py.eps, q: q2.eps, f: 'n2' },
  ],
  note: `GAM est. = what the initiation's CY26E left for H2 after the reported H1, split Q3/Q4 in the CY25 pattern; volume = India Q3CY25 x 1.11 plus International x 1.12 plus ~12 mn Twizza cases. Q3CY25 restated by VBL for the Devyani Kenya business (pooling, common control). Q2CY26 figures from Screener (pre-restatement). Consensus not available: Choice Institutional Equities' pre-results estimate shown.`,
  src: [SRC.ppt, SRC.scr, SRC.choice],
};

const ops = {
  // The page labels these columns 'QoQ CC / YoY CC'; VBL does not report constant currency, so these are reported changes.
  verticals: [
    ['Consolidated volume (reported, not CC)', pct(354.4, 469), 28.7],
    ['India volume (standalone)', null, 22.5],
    ['International volume (incl. 15.3 mn Twizza)', null, 39.9],
    ['Revenue, consolidated', pct(6607.6, 8545), 33.2],
    ['Revenue, India (standalone)', null, 24.8],
    ['Non-beverage revenue (preforms, caps, snacks)', null, 72.4],
    ['Beverage realisation/case, consolidated', null, 2.2],
    ['Beverage realisation/case, India', null, 0.5],
  ],
  geos: [
    ['CSD volume (category, reported)', pct(260, 351), pct(260, 201)],
    ['Packaged water volume', pct(78, 86), pct(78, 60)],
    ['Juice-based drinks volume', pct(17, 32), pct(17, 14)],
    ['EBITDA, consolidated', pct(1426.7, 2328), 25.1],
    ['Depreciation', pct(420, 413), 34.5],
    ['Finance cost', pct(72, 59), 53.5],
    ['Other income', pct(120, 105), -18.8],
    ['PAT to owners', pct(830.6, 1510), 13.5],
  ],
  kpis: [
    ['Gross margin (%)', '53.1', '–', '−334 bp YoY: packaging ~300 bp (preforms, film, closures, cans), non-beverage sales ~100 bp in India'],
    ['Low/no-sugar share of India volume (%)', '88', '–', '44% a year ago; offsets the ~16% rise in sugar prices'],
    ['Beverage realisation (₹/case)', '177.0', '–', 'India ₹170.0 (+0.5% YoY, first rise in 6-7 quarters); no CSD price increase'],
    ['Category mix: CSD / JBD / water (%)', '73.3 / 4.8 / 21.9', '75 / 7 / 18', 'Q2CY26 mix from the presentation chart'],
    ['9M CY26 volume (mn cases)', '1,189', '–', 'India 825, International 364; 9M PAT ₹3,202 cr (+15.5%)'],
    ['rPET share of PET use (%)', '~25', '–', 'Cheaper than virgin PET; next rPET plant in 1-2 quarters'],
    ['Outlets reached (mn)', '~4.2', '–', 'Adding "a couple of 100,000" a year; >1 mn visi-coolers'],
    ['Capex CY27E guidance', '~₹1,000 cr + US$90-100 m', '–', 'India (Suratgarh greenfield, coolers, PET line) + Africa lines; CY26 capex done'],
    ['Interim dividend (₹/share)', '0.50', '–', 'Cash outflow ~₹169 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Raj Gandhi, President & WTD', 'In terms of mitigating the 3%-4% impact in gross margins, we have already mitigated more than half of it through cost reductions.', 'call'],
  ['Raj Gandhi, President & WTD (asked whether gross margin troughed in Q3)', 'Based upon the present price trends, we can broadly say yes. We hope there are no more surprises on the macro factors.', 'call'],
  ['Varun Jaipuria, Executive Vice Chairman', 'Now going forward, if we believe that we are not going to be able to negate it, then of course, the whole industry will take some action on price pack for sure to negate it.', 'call'],
  ['Raj Gandhi, President & WTD', 'The 100% impact of crude price is already built in because all these fresh stocks are being consumed.', 'call'],
  ['Varun Jaipuria, Executive Vice Chairman', 'We are doing very well in Africa, in most of the places we are out of capacity.', 'call'],
  ['Varun Jaipuria, Executive Vice Chairman', 'We are not looking at margin dilutive portfolios.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const init0 = { vol: [17.214, 10.333, 9.335], rpu: [1.052, 1.461, 1.797], mg: [23, 23.2, 23.4] };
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
    ['Volume growth (%)', init0.vol, A.volume.growth],
    ['Revenue per case growth (%)', init0.rpu, A.revPerUnitGrowth],
    ['EBITDA margin (%)', init0.mg, F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};
const epsChg = ne.map((v, i) => pct(v, oe[i]));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const price = M.price.last, preClose = 414.8, rdClose = 392;
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'VBL', quarter: 'Q3CY26', date: DATE, resultDate: '2026-10-30', price, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes roar back (+29%), packaging costs bite; the stock has fallen to our value. Upgrade to HOLD',
  verdict: `A volume beat with a margin miss: revenue ${Math.round(pct(act.rev, est.rev))}% and PAT ${Math.round(pct(act.pat, est.pat))}% above our path, EBITDA margin ${Math.abs(Math.round((mg(act) - mg(est)) * 100))} bp below it. We raise CY26-28E EPS by ${r1(Math.min(...epsChg))}-${r1(Math.max(...epsChg))}% and the target ${Math.round(pct(V.tp, prev.tp))}% to ₹${n0(V.tp)}; with the stock at ₹${r1(price)} (from ₹${prev.price} at initiation) the upside is ${r1(V.upside)}%: HOLD (from SELL).`,
  takeaways: [
    `Volume 354.4 mn cases (+28.7% YoY) against our 318.5 mn: India +22.5% (we had +11%) as growth "came back" from May, International +39.9% (organic ~24% plus 15.3 mn Twizza cases). Revenue ₹${n0(act.rev)} cr (+33.2%), 16% above our path and 8% above Choice's estimate.`,
    `EBITDA margin 21.6% (−140 bp YoY; ours 23.0%, Choice 22.9%): gross margin fell 334 bp to 53.1% as post-war packaging prices hit the P&L in full (~300 bp) and low-margin preform/cap sales doubled (~100 bp in India). Operating leverage saved most of it: EBITDA +25%, PAT ₹${n0(act.pat)} cr (+13.5%).`,
    'India realisation rose 0.5% YoY, the first increase after 6-7 quarters of decline, with no CSD price increase (mix: dairy, Ad Rush, Evervess; less discounting). Management thinks gross margin has troughed and has offset over half of the 3-4% hit; price-pack action is being discussed across the industry.',
    `What changed: CY26E volume +21.5% (was +17.2%), margins 70-80 bp lower in CY26-27E. Net EPS rises ${r1(Math.min(...epsChg))}-${r1(Math.max(...epsChg))}%; the 31x Sep-28E P/E is unchanged. The stock fell 5.5% on results day to ₹392 and is now within 1% of our ₹${n0(V.tp)} target: HOLD.`,
  ],
  results, ops, quotes,
  view: [
    'Our SELL at initiation rested on a stretched multiple for an India business we expected to grow volume ~13% in CY26 with flat-to-lower realisation and a gross margin about to absorb West Asia-driven input costs. Q3 delivered the margin hit we flagged (we had expected the high-cost stock to flow through in Q3), but volume was much stronger than we assumed in both India and Africa, and India realisation has turned. On balance the earnings path is a little better and the price is 8% lower: that moves the call, not the multiple.',
    'Volumes: 9M CY26 is 1,189 mn cases. We now assume Q4 India +15% and International +25% (capacity is tight in the southern-African season, Zambia supplies Zimbabwe), giving CY26E 1,474 mn (+21.5%). For CY27E we keep India at +10% on a high base (distribution expansion restarts: ~200,000 outlets a year) and lift International to +13% (Twizza annualises for Jan-Mar, Kenya CSD, new lines in Morocco, Zimbabwe and DRC).',
    'Margins: the full crude impact is now in the P&L, so Q4 (low season) and H1CY27 (which laps a pre-war cost base in H1CY26) carry it. We cut EBITDA margin to 22.3% / 22.4% / 22.9% for CY26-28E (was 23.0 / 23.2 / 23.4%) and assume no industry price increase; a price-pack move (Sting is already 300ml to 250ml) is upside. KIVA Spirits (RTD/alcobev), the Mondelez distribution deal in Zimbabwe and Crickley Dairy stay outside our numbers.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (31x P/E on Sep-28E EPS = 1/4 CY27E + 3/4 CY28E, derived at initiation from VBL's own forward-P/E history after its de-rating) and roll nothing forward. Higher Sep-28E EPS (₹${r1(pe.metric)}) lifts the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 2-Nov-2026 close of ₹${r1(price)}: HOLD. The stock fell 5.5% on 30-Oct (₹${preClose} to ₹${rdClose}) on the margin miss and rose 1.3% on 2-Nov. The only post-results broker call we found, Choice Institutional Equities (BUY, ₹460 from ₹550, 35x Sep-28E from 40x), is above us; it cut CY26E/CY27E EPS by 10%/6%, while we raise ours, because our initiation numbers were already below the street.`,
    scen: [['Bear', SC.bear.tp, '21x: packaging inflation persists into CY27, Campa price war, India volume back to mid-single digits'], ['Base', V.tp, '31x Sep-28E'], ['Bull', SC.bull.tp, '38x: industry price-pack action restores 23.5%+ margins, Africa compounds above 15%']],
  },
  risks: [
    'Upside: industry price-pack action or easing crude/PET prices restore gross margin faster than we assume; another strong summer.',
    'Input costs: packaging (PET preforms, cans, closures) stays at war-driven levels; sugar +16% YoY.',
    'Competition: Campa (Reliance) and regional brands at ₹10 price points; trade-margin pressure.',
    'Africa: currency (ZAR, ZMW, CDF), sovereign and capacity risk; Twizza integration.',
    'Weather (2025 showed what an early monsoon does to India volume); regulation (FSSAI labelling of energy drinks hit Sting in Q2).',
    'Capital allocation: KIVA Spirits (alcobev/RTD) and further acquisitions.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and presentation, the 30-Oct-2026 earnings call (the transcript was filed later), results-day news, the Choice Institutional Equities note of 31-Oct-2026 and the 2-Nov-2026 closing price (Screener.in daily series). Calendar-year company: CY = January-December.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q3CY26.json'), JSON.stringify(out, null, 1));
console.log(`VBL Q3CY26 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} (${r1(mg(est))}%) pat ${Math.round(est.pat)} vol ${r1(est.vol)} vs act ${act.rev}/${act.ebitda}/${act.pat}/${act.vol}; EPS chg ${epsChg.map(v => v.toFixed(1)).join('/')}`);
