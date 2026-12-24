// GE Vernova T&D India Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and call).
// Writes data/raw/GVT&D/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/GVT&D.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js GVT&D && node tools/authoring/GVT&D.update-Q2FY27.js && node src/model.js GVT&D
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GVT&D', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GVT&D.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`GVT&D model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, A = M.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 2-Nov-2026 close). BSE refuses automated fetches (HTTP 403) and the NSE archive did not
// answer, so the filed press release, presentation and transcript were not read directly: release and deck figures are
// taken as reported on results day; call content from a same-weekend call summary.
const SRC = {
  pr: { t: 'GE Vernova T&D India Q2FY27 press release, 30-Oct-2026, as reported by Equity Bulls (30-Oct-2026, 20:28 IST)', url: 'https://www.equitybulls.com/news/378173' },
  deck: { t: 'Q2FY27 investor presentation (orders, backlog, revenue mix), as reported by Multibagg (30-Oct-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/ge-vernova-td-india-orders-ppt-cmvvllzh800nt2klznhyfmc7v' },
  tnd: { t: 'T&D India, order inflow and backlog by customer (31-Oct-2026)', url: 'https://www.tndindia.com/ge-vernova-td-india-new-order-inflow-up-52-per-cent-in-q2fy27/' },
  call: { t: 'Q2FY27 earnings call, 30-Oct-2026 (summary by Sovrenn, 31-Oct-2026)', url: 'https://www.sovrenn.com/knowledge/ge-vernova-t-d-india-q2-fy27-concall-214-billion-rs-order-book-outlook' },
  pl: { t: 'Prabhudas Lilladher, Q2FY27 result update (31-Oct-2026): BUY, TP ₹5,928 unchanged', url: 'https://www.plindia.com/pl-research/ge-vernova-t-margins-resilient-buy/' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit excl. other income) and 2-Nov-2026 close', url: 'https://www.screener.in/company/GVT&D/' },
};

// GAM's implied Q2 estimate: FY27E revenue (initiation ₹8,068 cr) less Q1 actual (₹1,836 cr) = ₹6,232 cr for Q2-Q4,
// spread on FY26's Q2/Q3/Q4 pattern (1,538 / 1,701 / 1,637), so Q2 = 6,232 x 1,538 / 4,876; EBITDA margin 25% (the
// FY27E margin); other income, finance cost and depreciation at Q1's run-rate (₹42 / 3.4 / 12 cr); tax 25.5%.
const est = { rev: 6232 * 1538 / 4876 };
est.ebitda = est.rev * 0.25; est.pbt = est.ebitda + 42 - 3.4 - 12; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
const act = { rev: 2027, ebitda: 550, oi: 50, pbt: 580, pat: 431, eps: 16.85, ord: 2438 };
const q1 = { rev: 1836, ebitda: 461, oi: 42, pbt: 487, pat: 363, eps: 14.18, ord: 1137 };
const yq = { rev: 1538, ebitda: 396, oi: 19, pbt: 401, pat: 299, eps: 11.70, ord: 1606 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Order intake (₹ cr)', a: act.ord, e: null, c: null, y: yq.ord, q: q1.ord, f: 'n0', note: 'No quarterly order estimate at initiation' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 42, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation: FY27E revenue less Q1 actual, spread on FY26's Q2-Q4 pattern (₹${n0(est.rev)} cr), EBITDA margin 25%, Q1 run-rate other income/finance cost/depreciation, 25.5% tax. No published consensus found; brokers reported a beat (Nomura: EBITDA 13% above its estimate; Citi: revenue in line, margin ~200 bp above). EBITDA on Screener basis (company: 27.1% margin).`,
  src: [SRC.pr, SRC.deck, SRC.scr],
};

const ops = {
  // The page labels these columns "QoQ CC / YoY CC"; here they are plain rupee growth (no currency adjustment).
  verticals: [['Orders: domestic', r1((1927.2 / 616.5 - 1) * 100), null], ['Orders: exports', r1((510.9 / 520.5 - 1) * 100), null], ['Orders: total', r1((2438.1 / 1137 - 1) * 100), r1((2438.1 / 1606 - 1) * 100)], ['Orders H1: total', null, r1((3575.1 / 3225.9 - 1) * 100)]],
  geos: [['Revenue: domestic', r1((1383.2 / 1293.2 - 1) * 100), null], ['Revenue: exports', r1((643.8 / 542.9 - 1) * 100), null], ['Revenue: total', r1((2027 / 1836.1 - 1) * 100), r1((2027 / 1538.5 - 1) * 100)], ['Revenue H1: total', null, r1((3863.1 / 2868.6 - 1) * 100)]],
  kpis: [
    ['Order backlog (₹ cr)', '21,443', '20,930', '2.6x FY27E revenue; private 78%, central 20%, state 2%'],
    ['Book-to-bill (x)', '1.20', '0.62', 'Orders / revenue; H1 0.93x'],
    ['Domestic share of orders (%)', '79', '54', 'H1: 71% domestic, 29% exports'],
    ['Export orders H1 (₹ cr)', '1,031', '521 (Q1)', 'FY26 full year ₹1,183 cr'],
    ['Export share of revenue (%)', '32', '30', 'Q2 domestic ₹1,383 cr, exports ₹644 cr'],
    ['Gross margin (%)', '44.5', '41.3', 'FY27 expected ~45% (call)'],
    ['PBT margin (%)', '28.6', '26.5', 'H1 27.6%, flat YoY'],
    ['Available cash (₹ cr)', '~3,250', '~2,930', 'Incl. group cash-pool loan; H1 cash generation ~₹1,010 cr'],
    ['Capacity utilisation', '>75%', '', 'Most factories (call)'],
  ],
  src: [SRC.deck, SRC.tnd, SRC.call],
};

const quotes = [
  ['Sandeep Zanzaria, MD & CEO', 'We had another quarter of significant orders and revenue growth as well as EBITDA margin expansion.', 'pr'],
  ['Sandeep Zanzaria, MD & CEO', 'We\'re seeing strong momentum backed by solid execution across our project portfolio.', 'pr'],
  ['Management, Q2 call (as summarised)', 'EBITDA margin guidance stays at mid-20s for FY27; gross margin for the year is expected around 45%.', 'call'],
  ['Management, Q2 call (as summarised)', 'Barmer execution will take two to three financial years, possibly four; a minimum of two to three HVDC projects are expected next year.', 'call'],
  ['Management, Q2 call (as summarised)', 'Two related-party export orders (Middle East, France) are on hold by the customer; it is too early to say when the hold lifts. Data-centre traction is expected from Q4FY27.', 'call'],
  ['Management, Q2 call', 'Practically most things have been localized today.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = { growth: [30, 23, 28], exp: [2250, 2500, 2800] };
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
    ['Revenue growth (%)', OA.growth, A.revenueGrowth],
    ['Export share of revenue (%)', OA.exp.map((e, i) => r1(e / old.sales[i] * 100)), F.years.map((y, i) => r1(A.businessLines[y].exports / F.sales[i] * 100))],
    ['EBITDA margin, driver (%)', [25, 24, 23], A.ebitdaMargin],
  ],
};
const chg = i => r1((ne[i] / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'GVT&D', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin beat and a 1.2x book-to-bill; we raise EPS 4-5%, but at 49x Sep-28E the price already discounts it. SELL retained',
  verdict: `A clear beat: EBITDA 12% and PAT 12% above our path on a 27.1% margin. We raise FY27-29E EPS by ${chg(0)}% / ${chg(1)}% / ${chg(2)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+32% YoY, +10% QoQ), 3% above our implied ₹${n0(est.rev)} cr; exports grew 19% QoQ to ₹644 cr (32% of revenue), domestic +7%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 27.1% (Q1 25.1%; our 25.0%) on gross margin of 44.5% (Q1 41.3%). PAT ₹${n0(act.pat)} cr (+44% YoY) vs our ₹${n0(est.pat)} cr. Management still guides "mid-20s" for FY27; we model H2 at ~25.8%.`,
    'Orders ₹2,438 cr (+52% YoY, book-to-bill 1.2x) after a weak Q1: domestic ₹1,927 cr (3x Q1) on GIS, reactors and transformers for TBCB, pumped-storage and data-centre projects. Backlog ₹21,443 cr. The Barmer-South Kalamb HVDC (L1 since Sep-2026) was not yet booked at the update date.',
    'What changed: FY27E revenue +1.5% and EBITDA margin +100 bp (26%); FY28-29E margin +50 bp. The 40x Sep-28E P/E is unchanged. The stock at 49x Sep-28E EPS already prices in Barmer, data-centre and export upside, so we stay SELL.',
  ],
  results, ops, quotes,
  view: [
    'Q2 removes the two worries of Q1. Domestic orders tripled QoQ to ₹1,927 cr, so the slowdown in H1 CY26 tenders was timing, not demand. The Q1 drop in gross margin (41.3%) also reversed to 44.5%. Exports, which we expected to fade, rose to 32% of revenue, and H1 export orders (₹1,031 cr) almost matched all of FY26 (₹1,183 cr). Against that, two related-party export orders are on hold, and management has not changed its "mid-20s" margin guide or its call for pricing to normalise.',
    `Estimates: FY27E revenue ₹${n0(F.sales[0])} cr (+32%, was +30%), with H2 at +30% YoY on a ₹21,443 cr backlog. FY27E EBITDA margin 26% (H1 26.2%), then 24.5% / 23.5%, 50 bp above the initiation each year, because exports hold a larger share. Finance cost is higher (₹11 cr in H1). EPS ₹${r1(ne[0])} / ₹${r1(ne[1])} / ₹${r1(ne[2])}, up ${chg(0)}% / ${chg(1)}% / ${chg(2)}%. Barmer stays in FY29E only, as at initiation. Ten to fifteen percent of it in the first two years would add ~2-3% to FY28E revenue.`,
    'Why still SELL: the thesis was never about execution, which is strong. At ₹4,176 the stock trades at 49x Sep-28E EPS and 65x FY27E, against our 40x for a business whose own management calls 20% EBITDA a medium-term baseline. The upside case (Barmer booked, US data-centre and group export orders, margins held at 26%+) is our bull case, ₹4,285, which is only 3% above the price.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (40x P/E on Sep-28E EPS, set at initiation from the company's history and capital-goods peers) and roll nothing forward: the quarter changes the earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 2-Nov-2026 close of ₹${n0(M.price.last)}. The stock closed at ₹4,020 on 30-Oct (results day) and rose 3.9% on 2-Nov. Prabhudas Lilladher kept BUY and ₹5,928 (65x Sep-28E) on 31-Oct: our target is well below it.`,
    scen: [['Bear', SC.bear.tp, '33.5x: TBCB awards slow, pricing falls, margin toward 20%'], ['Base', V.tp, '40x Sep-28E'], ['Bull', SC.bull.tp, '42.5x: Barmer + data-centre/group exports, margin ~26%']],
  },
  risks: [
    'Upside: the Barmer-South Kalamb HVDC booked in Q3FY27 and executed faster than "two to three years, possibly four".',
    'Upside: the ~₹1,300 cr US data-centre order and the held related-party export orders arrive, keeping exports above 30% of revenue.',
    'Upside: the margin holds near 27% as industry capacity stays tight; the 40x multiple may prove too low if the grid capex cycle extends.',
    'Downside: Chinese GIS approvals and new transformer capacity push prices down; HVDC bought-out content dilutes margin.',
    'Downside: TBCB award delays, India-US tariff uncertainty on exports, and cash-pool exposure to the parent (₹971 cr at Mar-2026).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, press release and investor presentation (as reported), the 30-Oct-2026 earnings call (as summarised), results-day news, PL\'s 31-Oct note, and the 2-Nov close (Screener.in daily series). Paraphrased call statements are marked "as summarised".',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GVT&D Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}%`);
