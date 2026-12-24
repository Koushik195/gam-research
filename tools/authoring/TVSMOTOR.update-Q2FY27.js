// TVS Motor Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results and call).
// Writes data/raw/TVSMOTOR/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/TVSMOTOR.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js TVSMOTOR && node tools/authoring/TVSMOTOR.update-Q2FY27.js && node src/model.js TVSMOTOR
// Standalone basis throughout (as the initiation). The SOTP implied multiple was re-derived on the revised EPS with
// the initiation's parts held (scratch script; see assumptions.valuation...multiple _q2Why).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TVSMOTOR', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TVSMOTOR.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`TVSMOTOR model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 29-Oct-2026). tvsmotor.com results pages and Kotak Neo refuse automated
// fetches (Kotak Neo 403); the results figures are as reported on results day and in Screener's quarterly table.
const SRC = {
  call: { t: 'TVS Motor Q2FY27 earnings call, 28-Oct-2026 (summary by Sovrenn, 28-Oct-2026; no verbatim transcript used)', url: 'https://www.sovrenn.com/knowledge/tvs-motor-company-q2-fy27-concall-65000-units-operating-capacity-expansion-underway-outlook' },
  pr: { t: 'TVS Motor Q2FY27 results, 28-Oct-2026, as reported by Autocar Professional (28-Oct-2026)', url: 'https://www.autocarpro.in/news/tvs-motor-q2-net-profit-rises-52-percent-to-rs-1377-crore-revenue-jumps-44-percent-135533' },
  cai: { t: 'CompoundingAI, Q2FY27 results analysis of the filing (29-Oct-2026): consolidated revenue/PAT, finance cost, EBITDA margin, volumes', url: 'https://compoundingai.in/market-news/tvsmotor-q2-fy27-results-analysis' },
  sales: { t: 'TVS Motor press release "Q2 sales grow by 27 percent", 1-Oct-2026', url: 'https://www.tvsmotor.com/media/press-release/tvs-motor-company-q2-sales-grow-by-27-percent' },
  poll: { t: 'Pre-results estimates (Zee Business poll, standalone) via Multibagg preview, 28-Oct-2026', url: 'https://www.multibagg.ai/market-pulse/articles/tvs-motor-q2-profit-preview-cmvrx60iw005l2lputmwd5c5k' },
  street: { t: 'Brokerage targets after results (Goldman Sachs, Jefferies, Emkay, Macquarie, Kotak, Citi), NewsKarnataka 29-Oct-2026; PL Capital result update 29-Oct-2026', url: 'https://newskarnataka.com/business/tvs-motor-q2-brokerages-raise-targets-citi-says-sell/29102026/' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closing prices', url: 'https://www.screener.in/company/TVSMOTOR/' },
};

// GAM's implied Q2 estimate = the initiation path (assumptions _why notes, 30-Sep-2026): FY27E volume 6,976k less
// Q1 actual 1,631k less H2 at +8% on the ~3,108k H2FY26 base = ~1,99x k units in Q2; revenue per vehicle = Q1's
// ₹85.2k + ~0.5% Q2 price; EBITDA margin 12.8% (Q1 level: further ~0.5% commodity offset by ~0.5% price);
// other income ~₹15 cr, interest ~₹61 cr and depreciation ~₹279 cr (the FY27E remainder after Q1, spread evenly); tax 26%.
const est = { vol: 6976119 - 1630558 - 3108000 * 1.08 };
est.rpu = 13896e7 / 1630558 * 1.005; est.rev = est.vol * est.rpu / 1e7; est.ebitda = est.rev * 0.128;
est.oi = (195 - 151) / 3; est.int = (260 - 76) / 3; est.dep = (1103 - 265) / 3;
est.pat = (est.ebitda + est.oi - est.int - est.dep) * 0.74; est.eps = est.pat / sh;
const act = { vol: 1919005, rev: 17103, ebitda: 2219, oi: 45, int: 124, pat: 1377, eps: 28.99 };
const q1 = { vol: 1630558, rev: 13896, ebitda: 1779, oi: 151, int: 76, pat: 1174, eps: 24.71 };
const ly = { vol: 1507000, rev: 11905, ebitda: 1507, oi: -21, int: 47, pat: 904, eps: 19.02 };
const cons = { rev: 16411, ebitda: 2096, pat: 1318 };
for (const o of [est, act, q1, ly, cons]) { o.mg = o.ebitda / o.rev * 100; if (o.vol) o.rpu = o.rev * 1e7 / o.vol; }
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Volumes (units)', a: act.vol, e: est.vol, c: null, y: ly.vol, q: q1.vol, f: 'n0' },
    { k: 'Revenue per vehicle (₹)', a: act.rpu, e: est.rpu, c: null, y: ly.rpu, q: q1.rpu, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.mg, e: est.mg, c: cons.mg, y: ly.mg, q: q1.mg, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Standalone. GAM est. = the quarterly path implied by the initiation: Q2 volume = FY27E 6.98mn less Q1 actual 1.63mn less H2 at +8% on H2FY26 (~${(est.vol / 1e6).toFixed(2)}mn), revenue per vehicle Q1 +0.5%, EBITDA margin 12.8%, the rest of FY27E other income/interest/depreciation spread evenly, tax 26%. Consensus = Zee Business poll (standalone). Other income ₹45 cr (our ~₹15 cr; Q1 ₹151 cr incl. a ₹150 cr fair-value gain); finance cost ₹124 cr (our ~₹61 cr; Q1 ₹76 cr).`,
  src: [SRC.pr, SRC.scr, SRC.cai, SRC.poll],
};

const ops = {
  verticals: [['Total volume', r1((act.vol / q1.vol - 1) * 100), r1((act.vol / ly.vol - 1) * 100)], ['Electric 2W (186,186 units)', r1((186186 / 129940 - 1) * 100), r1((186186 / 80009 - 1) * 100)],
    ['International business (539k units)', r1((539000 / 468000 - 1) * 100), 35], ['Three-wheelers (78,475 units)', r1((78475 / 66697 - 1) * 100), r1((78475 / 53449 - 1) * 100)],
    ['Domestic 2W ICE (industry +10%)', null, 16], ['International 2W ICE (industry +27%)', null, 33], ['Domestic 3W (26,300 units; industry +23%)', null, 65]],
  geos: [['Standalone revenue', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / ly.rev - 1) * 100)], ['International business revenue incl. spares (₹4,378 cr)', r1((4378 / 3634 - 1) * 100), r1((4378 / 2885 - 1) * 100)],
    ['Revenue per vehicle (₹89.1k)', r1((act.rpu / q1.rpu - 1) * 100), r1((act.rpu / ly.rpu - 1) * 100)], ['Consolidated revenue (₹19,474 cr)', 19.5, 38.6], ['Consolidated PAT to owners (₹1,195 cr)', r1((1195 / 1019 - 1) * 100), 50.2]],
  kpis: [
    ['EBITDA margin (%)', '13.0', '12.8', '+30 bp YoY despite ~1.9% QoQ material inflation; 1.6% price increase QoQ'],
    ['EV share of units (%)', r1(186186 / act.vol * 100).toFixed(1), r1(129940 / q1.vol * 100).toFixed(1), 'EV 2W +133% YoY vs industry +84%; operating capacity 60-65k a month, going to ~80k'],
    ['Finance cost (₹ cr)', '124', '76', 'Borrowings ~₹6,200 cr after the ₹1,900 cr NCRPS redemption (1-Sep-2026) and TVS Credit share purchases'],
    ['Subsidiaries, net drag on owners\' PAT (₹ cr)', '(183)', 'n.a.', 'Consolidated PAT ₹1,195 cr vs standalone ₹1,377 cr; Norton launching in Europe'],
    ['TVS Credit book (₹ cr)', '33,818', 'n.a.', '+22% YoY; PBT ₹330 cr (+19%); stake 85.2%'],
    ['3W EV penetration (%)', '44', 'n.a.', '~48% in September'],
    ['PLI benefit (% of turnover)', '1.3-1.4', '0.6-0.7', 'As stated on the call (Q1: 0.6-0.7%); scheme ends Mar-2028'],
    ['Corporate action', 'Demerger', '', 'Consumer-finance undertaking (TVS Credit) into a separate listed holding company, 1:1 mirror; appointed date Jul-2027'],
  ],
  src: [SRC.call, SRC.pr, SRC.cai, SRC.sales],
};

const P = 'Management (GAM paraphrase)';
const quotes = [
  [P, 'Q3 industry growth will be a good single digit, given last year\'s November-December surge after the GST cut; TVS expects to keep outperforming the industry at home and abroad.'],
  [P, 'Material costs rose about 1.9% from Q1 to Q2 against a 1.6% price increase; there are further small price increases in early Q3, and material costs may soften or stay flat in Q3-Q4.'],
  [P, 'EV operating capacity is 60,000-65,000 units a month and is being raised to about 80,000, with more to follow; EV profitability is improving quarter after quarter.'],
  [P, 'Jupiter holds about 41% of its category including EVs; the target is 45% next year and up to 50% in a couple of years.'],
  [P, 'The board approved the demerger of the consumer-finance business into a separate holding company with mirror shareholding; approvals expected by March-April 2027, appointed date July 2027. The ₹711 cr in the quarter was a secondary purchase of TVS Credit shares, not an infusion.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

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
    ['Volume growth (%)', [18.5, 9.6, 8.2], [18.3, 9.6, 8.2]],
    ['Revenue per vehicle growth (%)', [6.5, 3.1, 2.3], [10.1, 3.1, 2.3]],
    ['Finance cost (₹ cr)', [260, 220, 200], F.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'TVSMOTOR', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record quarter, on our numbers: richer mix beats volume, interest eats the upgrade. Target +1.5%, SELL retained',
  verdict: `In line with our path and 4.5% above the street on PAT. We raise FY27-29E EPS by 1.5-2.5% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(up)}% above our value: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+44% YoY, +23% QoQ), in line with our implied ₹${n0(est.rev)} cr and 4% above the poll: volumes 1.92mn (+27%) were ~4% short of our ~${(est.vol / 1e6).toFixed(2)}mn path, but revenue per vehicle rose 4.6% QoQ to ₹89.1k (EVs 9.7% of units, exports, 1.6% price).`,
    `EBITDA margin 13.0% (+30 bp YoY; our 12.8%, poll 12.8%) despite ~1.9% QoQ material inflation. PAT ₹${n0(act.pat)} cr (+52%) matched our ₹${n0(est.pat)} cr: the margin beat and higher other income were offset by finance cost of ₹124 cr (Q1: ₹76 cr).`,
    'Outperformance is broad: domestic 2W ICE +16% (industry +10%), EV 2W +133% (industry +84%), international 2W ICE +33% (+27%), 3W +47% (+26%). Subsidiaries still cost ~₹183 cr of owners\' PAT (consolidated ₹1,195 cr).',
    `What changed: FY27E revenue +3.3% (realisation), margin +10 bp, but interest +₹190 cr on higher borrowings, so EPS rises only 2.5%. The board approved the demerger of TVS Credit (appointed date Jul-2027), which does not change our SOTP. Our ₹${n0(V.tp)} is below every broker target we found (Citi ₹3,600 to Emkay ₹5,600).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the operating thesis of the initiation: TVS is gaining share in every segment, EVs are scaling (186k units, capacity to ~80k a month) and margins hold near 13% through commodity inflation. Our SELL never rested on the operations; it rests on the price, which at ~37x our FY28E standalone EPS already discounts several more quarters like this.',
    'Revenue: we keep the volume path (H2 +10% on the GST-boosted H2FY26 base, up from +8%; FY27E 6.97mn, +18%) and lift revenue per vehicle to ₹88.4k for FY27E (+10%, was +6.5%) on the Q2 mix. FY28-29E growth rates are unchanged, so the uplift carries through (+3.3% revenue in each year).',
    'Below EBITDA the picture is less good: standalone borrowings roughly tripled in a year to ~₹6,200 cr (NCRPS redemption, TVS Credit share purchases, capex), and ~₹1,200 cr more is due into TVS Credit before the demerger. We raise interest to ₹450/420/400 cr for FY27-29E. The call put PLI at ~1.3-1.4% of turnover, twice our assumption; we keep FY29E margin at 12.9% for now, but the cliff after Mar-2028 may be larger than we model.',
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `Standalone 25.5x Sep-28E EPS ₹${r1(pe.metric)} + TVS Credit ₹329 + other subs (₹26); implied ${pe.mult}x`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and every multiple of the initiation (standalone 25.5x Sep-28E EPS from TVS's own forward-P/E history less the sector de-rating; TVS Credit at 2.0x Sep-28E book; other subsidiaries at the present value of losses to breakeven). One month on, only standalone EPS changes, and the TVS Credit demerger does not change what the business is worth. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 29-Oct-2026 close of ₹${n0(M.price.last)}. The stock rose ~3.7% on results day (₹4,087 to ₹4,240) and closed at ₹4,280 on 29-Oct.`,
    scen: [['Bear', SC.bear.tp, '20x standalone: demand fades on the GST base, commodity stays high, PLI ends; subsidiaries keep losing'], ['Base', V.tp, `SOTP, implied ${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, '31.5x standalone: share gains continue, EV >15% penetration, PLI renewed, TVS Credit at the deal multiple']],
  },
  risks: [
    'Upside risk to our SELL: share gains and EV scale continue for longer, and the market keeps paying ~35-37x for them (every broker we found has a higher target).',
    'Demand: the high base from the Nov-Dec 2025 GST cut, El Niño, and rising EV competition (Bajaj, Ather, Hero Vida).',
    'Margin: commodity inflation returns; PLI (1.3-1.4% of turnover per the call) ends after Mar-2028.',
    'Capital allocation: rising standalone debt, further subsidiary funding (Norton, TVS EBike), the ₹1,200 cr TVS Credit infusion before the demerger.',
    'Demerger execution and the value the market puts on the listed finance holding company.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and earnings call (via published summaries), the 1-Oct-2026 Q2 sales release, results-day news and the 29-Oct broker notes, and the 29-Oct closing price (Screener.in). Standalone basis.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TVSMOTOR Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.pat}; EPS chg ${ne.map((e, i) => r1((e / oe[i] - 1) * 100)).join('/')}`);
