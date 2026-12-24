// Apar Industries Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results and call).
// Writes data/raw/APARINDS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/APARINDS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js APARINDS && node tools/authoring/APARINDS.update-Q2FY27.js && node src/model.js APARINDS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'APARINDS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'APARINDS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`APARINDS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 30-Oct-2026).
const SRC = {
  ppt: { t: 'Apar Industries, Earnings Call Update Q2 & H1 FY27, filed with NSE/BSE 29-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/4d9589f7-9751-448f-a4e3-7af637b1bfe1.pdf' },
  call: { t: 'Apar Industries Q2FY27 earnings call, 29-Oct-2026 (transcript filed with NSE/BSE 4-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/304a4271-cf94-4804-87eb-8ee1171281f3.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit) and price series', url: 'https://www.screener.in/company/APARINDS/consolidated/' },
  pl: { t: 'Prabhudas Lilladher, Apar Industries Q2FY27 result update, 30-Oct-2026 (Accumulate, TP ₹16,674)', url: 'https://www.plindia.com/ResReport/APR-30-10-26-PL.pdf' },
  ux: { t: 'Upstox News, results-day report, 29-Oct-2026', url: 'https://upstox.com/news/market-news/earnings/apar-industries-q2-profit-soars-78-yo-y-to-447-crore-revenue-jumps-21-shares-surge-5/article-202635/' },
};

// GAM's Q2 estimate = the initiation's FY27E less the reported Q1FY27, spread evenly over Q2-Q4 (the initiation
// stated no quarterly shape beyond "Q2-Q4 oil at ~Rs5,900/KL"). FY27E (initiation): sales Rs27,197 cr, EBITDA
// Rs2,433 cr, PAT Rs1,414 cr; conductors Rs15,000 cr at 7.9%, oils Rs6,125 cr at 10.0%, cables Rs7,774 cr at 10.5%.
const third = (fy, q1) => (fy - q1) / 3;
const est = {
  rev: third(27197, 6591), ebitda: third(2433, 758), pat: third(1414, 467),
  cdRev: third(12711.95 * 1.18, 3338), cdE: third(12711.95 * 1.18 * 0.079, 285),
  oilRev: third(5373.07 * 1.14, 1705), oilE: third(5373.07 * 1.14 * 0.10, 329),
  cbRev: third(6219.51 * 1.25, 1838), cbE: third(6219.51 * 1.25 * 0.105, 194),
};
est.eps = est.pat / sh;
const act = { rev: 6931, ebitda: 721, pat: 447, eps: 106.83, cdRev: 3753, cdE: 276, oilRev: 1819, oilE: 299, cbRev: 1875, cbE: 207, divE: 787 };
const q1 = { rev: 6591, ebitda: 758, pat: 467, eps: 116.36, cdRev: 3338, cdE: 285, oilRev: 1705, oilE: 329, cbRev: 1838, cbE: 194, divE: 814 };
const yq = { rev: 5715, ebitda: 465, pat: 252, eps: 62.66, cdRev: 3100, cdE: 248, oilRev: 1342, oilE: 105, cbRev: 1535, cbE: 157, divE: 499 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0', note: 'Screener operating profit; division EBITDA post open-period forex ₹787 cr' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Conductors revenue (₹ cr)', a: act.cdRev, e: est.cdRev, c: null, y: yq.cdRev, q: q1.cdRev, f: 'n0' },
    { k: 'Conductors EBITDA (₹ cr)', a: act.cdE, e: est.cdE, c: null, y: yq.cdE, q: q1.cdE, f: 'n0' },
    { k: 'Oils revenue (₹ cr)', a: act.oilRev, e: est.oilRev, c: null, y: yq.oilRev, q: q1.oilRev, f: 'n0' },
    { k: 'Oils EBITDA (₹ cr)', a: act.oilE, e: est.oilE, c: null, y: yq.oilE, q: q1.oilE, f: 'n0' },
    { k: 'Cables revenue (₹ cr)', a: act.cbRev, e: est.cbRev, c: null, y: yq.cbRev, q: q1.cbRev, f: 'n0' },
    { k: 'Cables EBITDA (₹ cr)', a: act.cbE, e: est.cbE, c: null, y: yq.cbE, q: q1.cbE, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2', note: 'Reported EPS on weighted shares (QIP in Q2)' },
  ],
  note: 'GAM est. = the initiation\'s FY27E less reported Q1FY27, spread evenly over Q2-Q4 (division EBITDA is post open-period forex). No pre-results consensus was found on public sources. Q2 revenue excludes ~₹800 cr of US-bound conductors and cables in transit on DDP terms (management).',
  src: [SRC.ppt, SRC.scr],
};

const pct = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Revenue: Conductors', pct(act.cdRev, q1.cdRev), pct(act.cdRev, yq.cdRev)],
    ['Revenue: Transformer & speciality oils', pct(act.oilRev, q1.oilRev), pct(act.oilRev, yq.oilRev)],
    ['Revenue: Cables', pct(act.cbRev, q1.cbRev), pct(act.cbRev, yq.cbRev)],
    ['Revenue: Domestic (consolidated)', 4.9, 34.3],
    ['Revenue: Exports (consolidated)', 5.8, -3.3],
    ['Revenue: US (consolidated)', 0, -29.7],
  ],
  geos: [
    ['EBITDA: Conductors', pct(act.cdE, q1.cdE), pct(act.cdE, yq.cdE)],
    ['EBITDA: Oils', pct(act.oilE, q1.oilE), pct(act.oilE, yq.oilE)],
    ['EBITDA: Cables', pct(act.cbE, q1.cbE), pct(act.cbE, yq.cbE)],
    ['EBITDA: Divisions total', pct(act.divE, q1.divE), pct(act.divE, yq.divE)],
    ['Volume: Conductors (MT)', 7.2, -9.2],
    ['Volume: Oils (KL)', -0.4, -20.0],
  ],
  kpis: [
    ['Conductor EBITDA (₹/MT)', '48,241', '53,418', 'Q2FY26 ₹39,363; guidance ₹35-36k plus tailwinds'],
    ['Conductor premium mix (%)', '39.4', '50.3', 'Q2FY26 45.3%'],
    ['Conductor order book (₹ cr)', '12,025', '10,190', 'Record; Q2 inflow ₹4,775 cr; exports 51%'],
    ['Oil EBITDA (₹/KL)', '23,262', '25,482', 'Q2FY26 ₹6,517; FY26 ₹5,943'],
    ['Cables EBITDA margin (%)', '11.0', '10.6', 'Guidance 10-11%'],
    ['Cables order book (₹ cr)', '3,012', '1,925', '~₹1,000 cr Google (US) and Amazon (India) data-centre orders'],
    ['Exports share of revenue (%)', '27.6', 'n.a.', 'Q2FY26 34.7%'],
    ['Goods in transit, DDP (₹ cr)', '~800', 'n.a.', 'Conductors and cables to the US; revenue in H2'],
    ['QIP / credit rating', '₹2,500 cr', 'AA-', 'Upgraded to AA after the QIP'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Kushal Desai, Chairman & MD', 'We had approximately INR800 crores of conductors and cables, which are in transit and have been sold to customers on a DDP basis ... All of this product is actually scheduled to be sold in the U.S. market.', 'call'],
  ['Kushal Desai, Chairman & MD', 'It is also our expectation that the second half will see much more aggressive execution in transmission lines, and we are gearing up for the higher volumes in H2.', 'call'],
  ['Kushal Desai, Chairman & MD', 'This has led to a reduction of spot buying of base oil and the reduction of sales to customers who are significantly more price sensitive ... the margins have increased even though the volumes have dropped to some extent.', 'call'],
  ['Kushal Desai, Chairman & MD', 'So there is a lot of excitement in terms of the way premiumization is happening, I think time will tell how it actually translates into finally the EBITDA per ton.', 'call'],
  ['Management (Q&A)', '35,000, 36,000-plus tailwinds and these tailwinds keep on coming depending on the product service margin and execution as well as the geography in which it has been sold.', 'call'],
  ['Management (Q&A)', 'So we are looking at the capex of around INR1,500 crores.', 'call'],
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
    ['Conductors revenue growth (%)', [18, 12, 10], [20, 12, 10]],
    ['Conductors EBITDA margin (%)', [7.9, 7.7, 7.5], [7.7, 7.6, 7.5]],
    ['Oils revenue growth (%)', [14, 5, 7], [32, -4, 7]],
    ['Oils EBITDA margin (%)', [10.0, 6.8, 6.8], [14.5, 7.5, 7.2]],
    ['Cables revenue growth (%)', [25, 22, 20], [29, 22, 20]],
    ['Cables EBITDA margin (%)', [10.5, 10.5, 10.5], [10.8, 10.6, 10.5]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const chg = i => Math.round((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'APARINDS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'The oil windfall holds a second quarter; conductors slip. FY27E EPS up a fifth, the valuation still does not work: SELL',
  verdict: `A beat built on oils: EBITDA ₹${n0(act.ebitda)} cr against our ₹${n0(est.ebitda)} cr, PAT ₹${n0(act.pat)} cr against ₹${n0(est.pat)} cr. We raise FY27E EPS by ${chg(0)}% and FY28-29E by ${chg(1) === chg(2) ? chg(1) : chg(1) + '-' + chg(2)}%, and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(up)}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+21% YoY, +5% QoQ), in line with our path, but with ~₹800 cr of US-bound conductors and cables in transit (DDP) still to be booked. EBITDA ₹${n0(act.ebitda)} cr (10.4% margin) beat our ₹${n0(est.ebitda)} cr by ${Math.round((act.ebitda / est.ebitda - 1) * 100)}%; PAT ₹${n0(act.pat)} cr (+78% YoY).`,
    `The whole beat is oils: EBITDA ₹299 cr (₹23,262/KL) against our ₹${n0(est.oilE)} cr (₹~5,900/KL); we had expected the Q1 inventory windfall to reverse. Volumes fell 20% YoY as Apar cut price-sensitive and credit-weak customers.`,
    'Conductors missed: EBITDA ₹276 cr (₹48,241/MT) against our ~₹300 cr, volume −9% YoY and premium mix down to 39.4%. Cables were on our path (₹207 cr, 11.0% margin) with US revenue −54% on shipments in transit.',
    `Orders are the bright spot: conductors a record ₹12,025 cr (Q2 inflow ₹4,775 cr, ~₹3,000 cr from UK and US utilities), cables ₹3,012 cr incl. ~₹1,000 cr from Google and Amazon data centres. We keep 22x Sep-28E P/E; the stock prices in a permanent oil windfall.`,
  ],
  results, ops, quotes,
  view: [
    'We were wrong on oils. The initiation assumed Q1\'s ₹25,482/KL was an inventory gain that would reverse as gas oil eased; Q2 delivered ₹23,262/KL on flat volumes. Management ties it to a changed operating philosophy (less spot base-oil buying, fewer price-sensitive customers). We now assume ₹~15,000/KL in H2 (FY27E oil margin 14.5%, was 10.0%) and 7.5% / 7.2% in FY28-29E (were 6.8%), above the FY24-26 range of 6.4-7.0% for the better customer mix but far below today: these are refining-spread conditions, not a new structure.',
    'Conductors are weaker than we modelled on profit and stronger on orders. Per-MT EBITDA fell to ₹48,241 as the premium mix dropped; volume is down 8% in H1 as domestic TBCB customers delay clearances. We cut FY27E volume to ~2.35 lakh MT (was 2.50) and margin to 7.7%, but raise revenue growth to 20% (metal prices, the transit stock and H2 execution of a record order book). Cables: FY27E growth 29% (was 25%), margin 10.8%.',
    `Net: FY27E EPS rises ${chg(0)}% (mostly H1 oils, already earned) but FY28E only ${chg(1)}%, and Sep-28E EPS of ₹${n0(pe.metric)} is what we value. Below the line we raise other income (QIP interest, ₹61 cr in Q2), finance cost (acceptances grew with metal prices) and the unallocated gap.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (22x P/E on Sep-28E EPS, derived at initiation from Apar's own forward P/E history and the cables peer re-rating): one quarter does not change that evidence, and the FY28E oil margin we use is already above history. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 30-Oct-2026 close of ₹${n0(M.price.last)} (₹14,379 on 23-Oct, before results). At the price the stock trades at ~${Math.round(M.price.last / pe.metric)}x our Sep-28E EPS. Prabhudas Lilladher (30-Oct-2026) has Accumulate with ₹16,674 on segment P/Es of up to 40x: the gap to us is the multiple, not the earnings.`,
    scen: [['Bear', SC.bear.tp, '22x on lower EPS: conductor EBITDA back to ₹35-36k/MT, oil windfall reverses fully, US cable exports halve'], ['Base', V.tp, '22x Sep-28E'], ['Bull', SC.bull.tp, '24.5x: premium conductors and data-centre cables keep compounding, oil margins hold ~8.5%']],
  },
  risks: [
    'Upside risk to our SELL: oil spreads stay elevated into FY28, or the market keeps paying 35-40x for transmission and data-centre exposure.',
    'Conductor execution: TBCB clearances slip further; per-MT EBITDA moves with premium mix and freight.',
    'US exposure: tariffs, DDP shipments in transit, and data-centre order timing for cables.',
    'Working capital: metal and base-oil inflation raises acceptances and finance cost; the QIP money cushions it.',
    'Capex ₹1,500 cr (domestic) plus a possible overseas plant: execution and returns.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results and earnings-call update, the 29-Oct-2026 earnings call (transcript filed 4-Nov-2026; quotes are from the call as held), results-day news, a 30-Oct-2026 broker note and the 30-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`APARINDS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}, est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}%`);
