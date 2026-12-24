// Triveni Turbine Q2FY27 (Jul-Sep 2026; March year-end) results update, dated 12-Nov-2026: the trading day after the results
// (board meeting 11-Nov-2026, results declared 19:40 IST, after market; investor deck filed the same day). The earnings call
// was held at 12:30 IST on 12-Nov-2026, before the market close. Writes data/raw/TRITURBINE/research/updates/Q2FY27.json, read
// by public/update.html. New estimates/target come from data/models/TRITURBINE.json; old estimates from history.json (initiation)
// and the initiation assumptions in versions/. Usage:
//   node src/model.js TRITURBINE && node tools/authoring/TRITURBINE.update-Q2FY27.js && node src/model.js TRITURBINE
// Does NOT touch initiation.json (tools/authoring/TRITURBINE.js is guarded once the as-of moves).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TRITURBINE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TRITURBINE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const A1 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-12';
if (M.meta.asOf !== DATE) throw new Error(`TRITURBINE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
// Closing price on 12-Nov-2026 (Screener.in daily series; NSE close). The engine has only the weekly point (8-Nov, ₹499.20)
// until Team A adds the 12-Nov close to data/market/closes, so price and upside here use the actual close.
const PRICE = 507.3, PRICE_PREV = 514.35;

// Sources (all public by the 12-Nov-2026 close).
const SRC = {
  ppt: { t: 'Triveni Turbine Q2 & H1 FY27 investor presentation, filed with BSE/NSE 11-Nov-2026 (revenue, EBITDA incl. other income, PAT, order booking and order book, management commentary)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3fd49285-4ca4-4422-a623-dafec465c53c.pdf' },
  call: { t: 'Triveni Turbine Q2FY27 earnings call, 12-Nov-2026 12:30 IST (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=25830c2c-2dc9-48c4-97ef-413f3f32dba4.pdf' },
  news: { t: 'IndiaIPO, 11-Nov-2026 (results filing: domestic/export and product/aftermarket revenue, order booking by type, H1)', url: 'https://www.indiaipo.in/news/detail/triveni-turbine-q2-results-net-profit-falls-42-on-weak-export-sales-ebitda-drops-44' },
  pre: { t: 'Multibagg, 11-Nov-2026 (results date and the 12-Nov-2026 12:30 IST call schedule)', url: 'https://www.multibagg.ai/market-pulse/articles/triveni-turbine-q2-results-cmwc3m9vw00bp2rpbwdh56vzf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA excludes other income), cost schedule and daily closing prices', url: 'https://www.screener.in/company/TRITURBINE/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's stated path (assumptions._marginWhy): FY27E revenue ₹2,421 cr less Q1 actual
// (₹442.7 cr) leaves ₹1,978 cr for Q2-Q4 at ~20% EBITDA margin (FY27E EBITDA ₹448 cr less Q1 ₹51.3 cr). Q2's share of the
// nine months = FY26's (Q2 ₹506.2 cr of Q2-Q4 ₹1,810.2 cr); PAT = FY27E PAT less Q1, pro rata. EPS on the model share count.
const Q1 = C.q1fy27, o = init.estimates;
const w = 506.2 / (506.2 + 624 + 680), rest = o.sales[0] - Q1.revenue;
const est = { rev: rest * w, m: (o.ebitda[0] - Q1.ebitdaScreener) / rest * 100, pat: (o.pat[0] - Q1.pat) * w };
est.ebitda = est.rev * est.m / 100; est.eps = est.pat / sh;
// Actuals (₹ cr). EBITDA here = company EBITDA (incl. other income) less other income, the Screener basis our model uses.
const act = { rev: 491.0, oi: 22.2, ebitdaCo: 85.8, pbt: 75.7, pat: 53.3, eps: 1.68, ob: 764.4, book: 2452.9 };
const q2fy26 = { rev: 506.2, oi: 18.4, ebitdaCo: 133.0, pbt: 124.5, pat: 91.4, eps: 2.87, ob: 652.3, book: 2219.7 };
const q1 = { rev: Q1.revenue, oi: Q1.otherIncome, ebitdaCo: Q1.ebitdaCompanyInclOI, pbt: Q1.pbt, pat: Q1.pat, eps: Q1.eps, ob: Q1.orderBooking, book: Q1.orderBook };
[act, q2fy26, q1].forEach(x => { x.ebitda = x.ebitdaCo - x.oi; x.m = x.ebitda / x.rev * 100; });
const vr = k => pc(act[k], est[k]);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Order booking (₹ cr)', a: act.ob, e: null, c: null, y: q2fy26.ob, q: q1.ob, f: 'n0' },
    { k: 'Closing order book (₹ cr)', a: act.book, e: null, c: null, y: q2fy26.book, q: q1.book, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, excl. other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.m, e: est.m, c: null, y: q2fy26.m, q: q1.m, f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: null, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: null, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path stated at initiation: FY27E less Q1 actual leaves ₹${n0(rest)} cr of revenue for Q2-Q4 at a ${r1(est.m)}% EBITDA margin; Q2 takes FY26's share of those nine months (${r1(w * 100)}%), PAT pro rata. EBITDA is before other income (Triveni's own EBITDA, ₹${act.ebitdaCo} cr at 17.5%, includes it). Q2FY26 PBT is derived from the reported growth rate (-39.2%). No pre-results consensus was found on public sources by the update date.`,
  src: [SRC.ppt, SRC.news, SRC.scr],
};
// Revenue mix and orders, QoQ and YoY growth. Q2FY26 lines derived from the reported growth rates (product +4.4%,
// aftermarket -16.7%, domestic +51.8%, exports -46.6%); order booking by type from the deck, call and filing news.
const g = (a, q, y) => [r1((a / q - 1) * 100), r1((a / y - 1) * 100)];
const ops = {
  verticalsHead: 'Revenue by line and market', geosHead: 'Orders',
  verticals: [['Product', ...g(343, Q1.product, 343 / 1.044)], ['Aftermarket', ...g(148, Q1.aftermarket, 148 / 0.833)], ['Domestic', ...g(340, Q1.domestic, 340 / 1.518)], ['Exports', ...g(151, Q1.exports, 151 / 0.534)], ['Total revenue', ...g(act.rev, q1.rev, q2fy26.rev)]],
  geos: [['Order booking (total)', ...g(act.ob, q1.ob, q2fy26.ob)], ['Product orders', ...g(601, Q1.productOrders, 601 / 1.325)], ['Aftermarket orders', ...g(163.4, Q1.aftermarketOrders, 163.4 / 0.822)],
    ['Export orders', ...g(367.7, Q1.exportOrders, 367.7 / 1.498)], ['Domestic orders', ...g(396.7, Q1.domesticOrders, 396.7 / 0.975)], ['Closing order book', ...g(act.book, q1.book, q2fy26.book)], ['Aftermarket order book', ...g(639, Q1.aftermarketBook, 639 / 2.054)]],
  kpis: [
    ['Revenue: product / aftermarket (₹ cr)', '343 / 148', `${r1(Q1.product)} / ${r1(Q1.aftermarket)}`, 'Aftermarket 30% of revenue (35% in Q2FY26); H1 product +10.8%, aftermarket -2.4%'],
    ['Exports (% of revenue)', '30.7', r1(Q1.exports / Q1.revenue * 100).toFixed(1), 'Q2FY26 ~56%: Middle East dispatches deferred to Q3-Q4 on freight; H1 exports -24%'],
    ['Material cost (% of revenue)', '60', '57', 'Q2FY26 49% (Screener): domestic mix, the NTPC order, input and logistics costs'],
    ['EBITDA incl. other income (₹ cr, company basis)', '85.8', r1(Q1.ebitdaCompanyInclOI).toFixed(1), 'Margin 17.5% vs 26.3% a year ago; H1 ₹165.5 cr (-27.7%)'],
    ['Order booking (₹ cr)', n0(act.ob), n0(q1.ob), 'Record quarter; exports 48% of it (38% a year ago); H1 ₹1,333 cr (+12.2%)'],
    ['Closing order book (₹ cr)', n0(act.book), n0(q1.book), 'Exports 59.2% (50% a year ago); aftermarket ₹639 cr, 26% of the book (14%)'],
    ['NTPC CO2-storage order: value still to bill', '~15%', '', 'Equally in Q3 and Q4; commissioning now in Q4 (Q1 call: end-Q2/early-Q3); "marginally a loss", already provided for'],
    ['New orders of note', '', '', 'First US combined-cycle steam turbine (50 MW, data-centre end user); boiler-feed-pump drive turbines for an Indian ultra-supercritical plant'],
    ['Gas-turbine refurbishment, South Africa (US$ m)', '80-90', '', 'Potential over 4-5 years with a European partner; billed as overhauls are scoped'],
  ],
  src: [SRC.ppt, SRC.call, SRC.news],
};

const quotes = [
  ['Nikhil Sawhney, Vice Chairman & MD', 'Overall, Q2 has been disappointing, but it was as expected from a margin and as well as growth perspective.', 'call'],
  ['Nikhil Sawhney, Vice Chairman & MD', 'We do anticipate a reversion to our mean, which would mean that the performance in Q3 and Q4 would be substantially better, Q4 more than Q3.', 'call'],
  ['Nikhil Sawhney, Vice Chairman & MD', 'But when we look at it on a consolidated basis, EBITDA should be roughly consistent with last year.', 'call'],
  ['Nikhil Sawhney, Vice Chairman & MD', 'So when we look at it on a year-on-year basis, our market share has come down, but there has been growth in the market.', 'call'],
  ['S.N. Prasad, CEO', 'The deferment is to Q3, because transportation things are getting eased, as the majority of these are into the Middle East customers.', 'call'],
  ['Manikantan Rajendran, Chief Marketing Officer', 'So Q3 looks very promising in terms of order booking as we proceed on the success of Q2.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from versions/), new = this build. EPS on the model share count.
const oe = o.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), YR = ['FY27E', 'FY28E', 'FY29E'];
const blg = (A, k) => YR.map((y, i) => r1((A.businessLines[y][k] / A.businessLines[i ? YR[i - 1] : 'FY26'][k] - 1) * 100));
const OF = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'TRITURBINE.json'), 'utf8')).forecast.F;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: o.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: o.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: A0.ebitdaMargin, neu: F.ebitdaMargin, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: o.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', A0.revenueGrowth.map(r1), F.salesGrowth.map(r1)],
    ['Product revenue growth (%)', blg(A0, 'product'), blg(A1, 'product')],
    ['Aftermarket revenue growth (%)', blg(A0, 'aftermarket'), blg(A1, 'aftermarket')],
    ['Other income (₹ cr)', OF.otherIncome.map(r1), F.otherIncome.map(r1)],
    ['Tax rate (%)', A0.taxRate, A1.taxRate],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = (V.tp / PRICE - 1) * 100, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const sepEps = pe.metric, pxPe = r1(PRICE / sepEps), h1 = { rev: 933.7, ebitda: 114.9, pat: 104.4 }, h2fy26 = 624 + 680;
const h2 = { rev: F.sales[0] - h1.rev, ebitda: F.ebitda[0] - h1.ebitda }, coEbitda27 = F.ebitda[0] + F.otherIncome[0];
const cut = i => Math.abs(pc(ne[i], oe[i])).toFixed(1), cutR = i => Math.round(Math.abs(pc(ne[i], oe[i]))), f1 = v => r1(v).toFixed(1);
const mgmtUp = Math.round((527 - coEbitda27) * (1 - A1.taxRate[0] / 100) / F.pat[0] * 100); // FY27E EPS if EBITDA incl. other income = FY26's ₹527 cr
const out = {
  symbol: 'TRITURBINE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-11', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A second 13% margin quarter as exports slip; record orders keep the H2 case alive. EPS cut ${cutR(2)}-${cutR(0)}%, downgrade to ${rating}`,
  verdict: `A clear miss: revenue ${vr('rev')}%, EBITDA ${vr('ebitda')}% and PAT ${vr('pat')}% against our path. We cut FY27E EPS by ${cut(0)}% and FY28-29E by ${cut(1)}-${cut(2)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) at the unchanged 38.5x Sep-28E P/E. At ₹${PRICE.toFixed(2)} that is ${Math.round(upside)}% upside, below our 15% bar: downgrade to ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (-3.0% YoY, +${pc(act.rev, q1.rev)}% QoQ), ${Math.abs(vr('rev'))}% below our ₹${n0(est.rev)} cr: domestic +51.8% to ₹340 cr (the NTPC CO2-storage order) but exports -46.6% to ₹151 cr as Middle East customers deferred dispatches. Aftermarket revenue fell 16.7%.`,
    `EBITDA before other income ₹${n0(act.ebitda)} cr (-${Math.abs(pc(act.ebitda, q2fy26.ebitda))}% YoY), margin ${f1(act.m)}% vs ${f1(q2fy26.m)}% a year ago and our ${f1(est.m)}%; material cost rose to 60% of revenue (49%). PAT ₹${act.pat} cr (-41.7%), ${Math.abs(vr('pat'))}% below our path. H1 PAT ₹${h1.pat} cr (-32.9%).`,
    'Orders were the good news: record booking ₹764 cr (+17.2%; exports +49.8%, product +32.5%), including a first US combined-cycle steam turbine (50 MW, data-centre end user). The closing book of ₹2,453 cr (+10.5%) is 59% exports, and the aftermarket book doubled to ₹639 cr.',
    `What changed: H1 margin was 12.3%, so FY27 cannot reach our 18.5%. We now model 16.9% (H2 ~20%, last year's level) and +5% revenue (management: "marginal growth"), and trim FY28-29E margins by 50 bp. Management expects more: FY27 EBITDA incl. other income "roughly consistent" with FY26; ours is ~${Math.round((1 - coEbitda27 / 527) * 100)}% lower.`,
  ],
  results, ops, quotes,
  view: [
    `At initiation we argued that Triveni's problem was growth, not margin, and that FY27 would dip and then recover as the low-margin NTPC order ended and exports and aftermarket grew. Q2 confirmed the dip and made it deeper: a second quarter at 12-13% EBITDA margin (H1 12.3%, FY26 20.7%). Most causes are timing, as flagged on the Q1 call: a domestic-heavy mix while NTPC is billed, export dispatches held back by freight, input and logistics costs. Two are not: Triveni lost domestic share in 40-50 MW turbines to the largest global maker, whose Indian pricing is "much lower than in global markets" (call), and input costs are higher (material 60% of revenue).`,
    `Orders support FY28 more than FY27. H1 booking was ₹1,333 cr (+12.2%) with exports +51.6% to ₹752 cr; the closing book is +10.5% and its mix is better (exports 59.2% vs 50%, aftermarket 26% vs 14%), and the US enquiry book is up (energy storage, combined cycle, industrial). Against that, Q2 aftermarket booking fell 17.8%, H1 domestic booking fell 16%, and the overall enquiry book is flat (Central and South America down, Europe and Southeast Asia flat).`,
    `Forecasts: FY27E revenue ₹${n0(F.sales[0])} cr (+${f1(F.salesGrowth[0])}%, was +${f1(A0.revenueGrowth[0])}%), so H2 ₹${n0(h2.rev)} cr (+${pc(h2.rev, h2fy26)}% YoY, 1.45x H1 as in FY26). FY27E EBITDA margin ${f1(F.ebitdaMargin[0])}% (was 18.5%) puts H2 at ${f1(h2.ebitda / h2.rev * 100)}%, level with H2FY26. Management implies more: its "roughly consistent" EBITDA (₹527 cr incl. other income in FY26) needs an H2 margin near 24%; ours is ₹${n0(coEbitda27)} cr. FY28E revenue +${f1(F.salesGrowth[1])}% (was +17.0%) at a 20.5% margin (was 21.0%); FY29E +${f1(F.salesGrowth[2])}% at 21.0% (was 21.5%). PAT ₹${F.pat.map(n0).join(' / ')} cr (was ${o.pat.map(n0).join(' / ')}).`,
    `Why HOLD: the ₹${n0(V.tp)} target is only ${Math.round(upside)}% above the ₹${PRICE.toFixed(2)} close, and the stock already trades at ${pxPe}x our Sep-28E EPS of ₹${r1(sepEps)}. H2 is the test. If management's recovery comes through (EBITDA flat on FY26), FY27E EPS would be ~${mgmtUp}% higher and FY28E would start from a firmer base; a third quarter near 13-15% margin would point to a lower FY28 as well.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 38.5x P/E on Sep-28E EPS (½ FY28E + ½ FY29E), from Triveni's own one-year-forward P/E median since Apr-2021 and the capital-goods peers' five-year move, as every broker that discloses a method uses P/E. Six weeks on, the quarter changes earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${pc(V.tp, prev.tp)}%), ${Math.round(upside)}% above the 12-Nov-2026 close of ₹${PRICE.toFixed(2)}; the stock fell ${Math.abs(pc(PRICE, PRICE_PREV))}% on 12-Nov from ₹${PRICE_PREV} on 11-Nov and is ${Math.abs(pc(PRICE, prev.price))}% below its 30-Sep price. The DCF (₹${n0(dcf.value)}) stays well below the target, as at initiation (₹383).`,
    scen: [['Bear', SC.bear.tp, '31x: West Asia and weak Indian capex keep orders flat, US conversions slip, margin stays near 18-19%; growth ~7 pp a year lower'], ['Base', V.tp, '38.5x Sep-28E'], ['Bull', SC.bull.tp, '50.5x: export and aftermarket mix returns fast, US orders scale, margin back to ~23%; growth ~5 pp a year higher']],
  },
  risks: [
    `Upside risk to HOLD: H2 delivers management's recovery (FY27 EBITDA incl. other income flat on FY26, ~${mgmtUp}% on our FY27E EPS) and the US energy-storage and combined-cycle enquiries convert into FY28 revenue.`,
    'Domestic share and pricing: share lost in 40-50 MW turbines to a global competitor whose Indian prices are well below export prices.',
    'Exports: Middle East dispatches slip beyond Q4; freight costs and geopolitics; Central and South American enquiries are falling.',
    'Input costs (material 60% of revenue in Q2) may not normalise by Q4 as management expects; fixed-price orders absorb the difference.',
    'Execution: the NTPC CO2-storage plant must be commissioned and perform as guaranteed; the new gas-turbine refurbishment contract depends on a partner.',
  ],
  estimates,
  keyFinNote: 'EBITDA excludes other income (Screener basis); Triveni\'s own EBITDA includes it.',
  asOfNote: 'Written with information public by the close on 12-Nov-2026: the 11-Nov-2026 results and investor presentation, results-day news, the 12-Nov-2026 earnings call (12:30 IST) and the 12-Nov closing price (Screener.in daily series). Quotes are from the call (the transcript was filed with the exchanges later). No pre-results consensus and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TRITURBINE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(est.m)}%) PAT ${Math.round(est.pat)} vs act ${act.rev}/${r1(act.ebitda)}/${act.pat}; EPS old ${oe.map(r1)} new ${ne.map(r1)}`);
