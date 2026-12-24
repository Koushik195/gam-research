// GODREJCP Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results and call).
// Writes data/raw/GODREJCP/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/GODREJCP.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js GODREJCP && node tools/authoring/GODREJCP.update-Q2FY27.js && node src/model.js GODREJCP
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GODREJCP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GODREJCP.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`GODREJCP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 30-Oct-2026). The call was held on 29-Oct-2026 at 17:00 IST; its transcript
// was filed with the exchanges later, so it is cited by the call date.
const SRC = {
  ppt: { t: 'GCPL Q2FY27 investor presentation, filed with BSE/NSE 29-Oct-2026 (segment sales, growth, operating margins, net-profit reconciliation)', url: 'https://www.godrejcp.com/investors' },
  call: { t: 'GCPL Q2FY27 earnings call, 29-Oct-2026 17:00 IST (Aasif Malbari, MD & CEO; Vishal Kedia, interim CFO)' },
  zee: { t: 'Zee Business, 29-Oct-2026: results vs Zee Business estimates (revenue ₹4,410 cr, EBITDA ₹833 cr, margin 18.9%, PAT ₹550 cr)', url: 'https://www.zeebiz.com/market-news/news-godrej-consumer-products-q2-results-net-profit-rises-138-rs-5-interim-dividend-declared-check-record-date-404787' },
  bu: { t: 'Business Upturn, 29-Oct-2026: results vs estimates (revenue ₹4,422 cr, EBITDA ₹835 cr, PAT ₹551 cr)', url: 'https://businessupturn.com/finance/stock-market/quarterly-results/godrej-consumer-products-q2-results-net-profit-rises-13-9-yoy-to-rs-523-crore-margin-declines/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and share price', url: 'https://www.screener.in/company/GODREJCP/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation (30-Sep-2026). Revenue: Q2FY26 (₹3,708 cr, Screener) grown
// at the initiation's FY27E segment growth rates (India 10.5%, Indonesia 12%, GAUM 27%, Others 15%) weighted by
// Q2FY26 segment sales (deck Q2FY27 sales / (1 + reported YoY)). EBITDA margin: Q1FY27's 19.0%, because the
// initiation expected H1 India margins to stay below normative ("Q2 will still not be good", management) with
// recovery in H2. PAT: EBITDA less Q1FY27 depreciation (₹75 cr) and finance cost (₹86 cr) plus a quarter of FY27E
// other income (₹237 cr / 4), taxed at 25.5%. EPS on 102.3 cr shares.
const OLD = { in: 10.5, id: 12, af: 27, ot: 15 };
const seg26 = { in: 2631 / 1.13, id: 538 / 1.20, af: 1069 / 1.40, ot: 297 / 1.43 };
const w = Object.values(seg26).reduce((s, v) => s + v, 0);
const gEst = Object.keys(seg26).reduce((s, k) => s + seg26[k] * OLD[k], 0) / w;
const est = { rev: 3708 * (1 + gEst / 100) };
est.ebitda = est.rev * 801 / 4225; est.pat = (est.ebitda - 75 - 86 + 237 / 4) * (1 - 0.255); est.eps = est.pat / sh;
const act = { rev: 4413, ebitda: 820, pat: 523, adjPat: 532, eps: 5.11 };
const q1 = { rev: 4225, ebitda: 801, pat: 505, eps: 4.93 };
const q2fy26 = { rev: 3708, ebitda: 733, pat: 459, eps: 4.49 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 4410, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Constant-currency growth YoY (%)', a: 15, e: null, c: null, y: null, q: 14, f: 'pct', pp: true },
    { k: 'Underlying volume growth (%)', a: 8, e: null, c: null, y: 3, q: 9, f: 'pct', pp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: 833, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 18.9, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: 550, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT before one-offs (₹ cr)', a: act.adjPat, e: est.pat, c: null, y: 487, q: null, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: Q2FY26 revenue × FY27E segment growth (weighted ${r1(gEst)}%), Q1FY27's 19.0% EBITDA margin (H1 India margins below normative), Q1 depreciation and finance cost, 25.5% tax. Consensus = Zee Business estimates (Business Upturn: revenue ₹4,422 cr, EBITDA ₹835 cr, PAT ₹551 cr). Revenue and EBITDA on the Screener basis (deck net sales ₹4,396 cr). One-offs in Q2FY27: restructuring credit ₹11 cr, Muuchstac earn-out revaluation and litigation ₹20 cr (post-tax).`,
  src: [SRC.ppt, SRC.scr, SRC.zee, SRC.bu],
};

// The page's two small tables are headed "Industry vertical" / "Geography" with QoQ CC and YoY CC columns.
// GCPL gives YoY only: India categories (rupee growth = constant currency) and international clusters in CC.
const ops = {
  verticals: [['India Home Care (₹1,329 cr)', null, 19], ['India Personal Care (₹1,303 cr)', null, 8], ['India standalone (₹2,631 cr)', null, 13]],
  geos: [['Indonesia (₹538 cr; +20% in ₹)', null, 20], ['Africa, USA & Middle East (₹1,069 cr; +40% in ₹)', null, 23], ['Latin America & Others (₹297 cr; +43% in ₹)', null, 28], ['Consolidated (₹4,396 cr; +19% in ₹)', null, 15]],
  kpis: [
    ['Underlying volume growth: consolidated / India (%)', '8 / 7', '9 / 7', 'India after ~150 bp of trade-inventory correction'],
    ['Indonesia UVG (%)', '8', '10', 'El Nino helps insecticides; Stella LV relaunch'],
    ['GAUM UVG (%)', '16', '17', '7 quarters of double-digit sales, 11 of double-digit profit growth'],
    ['Operating EBITDA margin: India standalone (%)', '21.0', '21.6', 'Standalone EBITDA +8% YoY; LPG, LABSA, palm oil inflation'],
    ['Operating EBITDA margin: Indonesia (%)', '19.3', '', 'EBITDA +12% with LPG prices more than doubled'],
    ['Operating EBITDA margin: GAUM (%)', '15.0', '12.8', 'EBITDA +43% YoY'],
    ['Operating EBITDA margin: LatAm & Others (%)', '0.9', '', 'EBITDA −85% YoY (7.6% a year ago)'],
    ['India A&P spend YoY (%)', '(17)', '(7)', 'Analyst figure on the call; management: share of voice held, cheaper reach'],
    ['Interim dividend (₹/share)', '5', '5', 'Declared with the results on 29-Oct-2026'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Aasif Malbari, MD & CEO', 'Our stand-alone business delivered 13% sales growth performance, driven by 7% underlying volume growth. This is despite an estimated 150 bps impact from trade inventory correction in the quarter.', 'call'],
  ['Aasif Malbari, MD & CEO', 'The input cost environment remained significantly challenging through the quarter ... This led to one of the highest inflationary impacts in the last many years.', 'call'],
  ['Aasif Malbari, MD & CEO', 'We will continue to take calibrated pricing actions significantly in soaps and liquid detergents, where the cost impact is large and the margins even today are below normative levels.', 'call'],
  ['Aasif Malbari, MD & CEO', 'Is the commodity inflation likely to be mildly higher in Q3 versus Q2? I think the answer will be yes ... it\'s important to kind of price for profit growth rather than to price for margin.', 'call'],
  ['Aasif Malbari, MD & CEO', 'We continue to hold our FY27 guidance, high single-digit underlying volume growth in stand-alone and double-digit revenue and EBITDA growth at a consol level.', 'call'],
  ['Aasif Malbari, MD & CEO', 'I would call out a few bps of growth this year is actually attributed to better weather conditions. [Indonesia]', 'call'],
  ['Aasif Malbari, MD & CEO', 'We\'ve reached capacity utilizations, which are now kind of constraining our growth. There are expansions in capacity which are happening in the next few months. [Africa]', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = { in: { g: [10.5, 10, 10], m: [23, 23.6, 24] }, id: { g: [12, 8, 8] }, af: { g: [27, 12, 12] } };
const seg = k => A.segments.find(s => s.key === k);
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
    ['India revenue growth (%)', OA.in.g, seg('in').growth],
    ['India EBITDA margin (%)', OA.in.m, seg('in').marginPct],
    ['Indonesia revenue growth (%)', OA.id.g, seg('id').growth],
    ['GAUM revenue growth (%)', OA.af.g, seg('af').growth],
  ],
};
const chg = i => (F.pat[i] / old.pat[i] - 1) * 100;

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'GODREJCP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Africa and Indonesia carry a 19% quarter; India margins wait for pricing. Estimates up ~1-2%, BUY retained',
  verdict: `Revenue beat our path by ${Math.round((act.rev / est.rev - 1) * 100)}%, EBITDA by ${Math.round((act.ebitda / est.ebitda - 1) * 100)}%, margin ${Math.round((mg(est) - mg(act)) * 100)} bp light; PAT in line with us but 5% below the street. We raise FY27-29E EPS by ${r1(chg(0))}-${r1(chg(2))}% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} that is ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+19% YoY, +15% constant currency, UVG 8%): our initiation path implied ₹${n0(est.rev)} cr. International did the work: GAUM +40% (+23% CC, UVG 16%), Indonesia +20% (UVG 8%), Latin America +43%. India +13% (UVG 7%) despite ~150 bp of trade-inventory correction.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+12% YoY), margin ${r1(mg(act))}% vs 19.8% a year ago: "one of the highest inflationary impacts in many years" (crude derivatives, LPG, palm oil). India standalone margin 21.0% (Q1 21.6%), Indonesia 19.3%, GAUM 15.0%; Latin America collapsed to 0.9%.`,
    `PAT ₹${n0(act.pat)} cr (+14%; ₹${act.adjPat} cr before one-offs) matched our path (₹${n0(est.pat)} cr) but missed the Zee Business estimate (₹550 cr) by 5%; the stock closed at ₹${n0(M.price.last)} on 30-Oct, ~4.5% below the 23-Oct close.`,
    'What changed: H1 revenue is running ahead (management "ahead of plan"), but inflation is "mildly higher in Q3" and GCPL will "price for profit growth rather than margin". We raise FY27E revenue ~2% and trim margins (India FY28E, Indonesia, Latin America); EPS moves up only ~1-2%. 39x Sep-28E P/E kept.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the international leg of the thesis and delays the India margin leg. GAUM has now posted seven straight quarters of double-digit sales growth and is capacity-constrained; Indonesia is recovering faster than we modelled (helped by El Nino, which management says adds "a few bps" of growth this year). India grew 13% with 7% volume despite the inventory clean-up the new CEO is running, so the franchise is healthy; what is not yet back is margin.',
    'India margin is the debate. We had H1 below normative and H2 back to the 24-26% band. Management now guides to EBITDA growth, not margin: inflation is higher in Q3, soaps and liquid detergents are "below normative" even after steep price increases, and A&P is being cut (−17% YoY in Q2 on the analyst\'s figure) to protect profit. We keep FY27E India margin at 23.0% (H1 ~21.3%, H2 needs ~24.5%: pricing and media savings) and cut FY28E to 23.4% (from 23.6%).',
    'Revenue up, margin down: India FY27E growth 11.5% (was 10.5%; H1 +12.4%), Indonesia 15% (12%), GAUM 30% (27%; H2 slows as the currency tailwind fades), Latin America 22% (15%) but at a 9% margin (11%). Consolidated FY27E revenue rises ~2% and EBITDA ~1%. The new CEO\'s structural changes (digital media, system-driven distributor stocking, India CEO hire pending) are not yet visible in the numbers; we assume no further destocking cost beyond H2FY27.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (39x Sep-28E EPS, set at initiation below GCPL's ~54x median forward P/E since 2021 for slower India margins and emerging-market currency risk): the quarter changes the earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 30-Oct-2026 close of ₹${n0(M.price.last)}. The DCF (₹${n0(dcf.value)}) remains well below the P/E value, as at initiation: the market capitalises GCPL's brands well above a 6% terminal growth case. Post-results brokers (30-Oct-2026) range ₹1,000-1,150 (HDFC Securities ₹1,000, Emkay ₹1,100, ICICI Securities ₹1,150), all Buy.`,
    scen: [['Bear', SC.bear.tp, '34x: inflation persists into FY28, India margin stays ~22%, African currencies reverse'], ['Base', V.tp, '39x Sep-28E'], ['Bull', SC.bull.tp, '41.5x: commodities ease, India margin back to the 24-26% band, GAUM keeps mid-teens CC growth']],
  },
  risks: [
    'Input costs: crude derivatives (LPG, LABSA), palm oil; management expects Q3 inflation "mildly higher" than Q2.',
    'Pricing elasticity in soaps and detergents; down-trading or share loss if competitors price less.',
    'Currency: GAUM grew 40% in rupees but 23% in constant currency; a reversal of African currencies cuts growth and profit.',
    'Execution under the new CEO: India CEO still to be hired, distributor-inventory reset, lower A&P could cost share.',
    'Latin America margin (0.9% in Q2) and Argentine hyperinflation; Indonesia El Nino benefit fades in FY28.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results, investor presentation and earnings call, results-day news (Zee Business, Business Upturn) and the 30-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GODREJCP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${F.years.map((y, i) => r1(chg(i))).join('/')}`);
