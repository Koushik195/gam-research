// Usha Martin Q2FY27 results update (dated 16-Nov-2026, the trading day after the Friday 13-Nov-2026 results and 17:00 IST call).
// March year-end (Screener annual periods "Mar 2015" ... "Mar 2026"; results "for the quarter and half year ended 30th September
// 2026"), so Jul-Sep 2026 is Q2FY27. Writes data/raw/USHAMART/research/updates/Q2FY27.json, read by public/update.html. New
// estimates, target and scenarios come from data/models/USHAMART.json; old estimates are the initiation's (history.json); the
// implied Q2 path comes from the frozen initiation (public/frozen/USHAMART.json, versions/2026-09-30-initiation.json).
// Usage: node src/model.js USHAMART && node tools/authoring/USHAMART.update-Q2FY27.js && node src/model.js USHAMART
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'USHAMART', 'research');
const rd = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const M = rd(path.join(ROOT, 'data', 'models', 'USHAMART.json'));
const H = rd(path.join(RD, 'history.json'));
const FZ = rd(path.join(ROOT, 'public', 'frozen', 'USHAMART.json'));
const A0 = rd(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const A = rd(path.join(RD, 'assumptions.json'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`USHAMART model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.forecast.dcf.tp !== 510 || A0.asOf !== '2026-09-30') throw new Error('frozen initiation copy is not the 30-Sep-2026 report');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const f1 = v => v.toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const sg = v => (Math.abs(v) < 0.05 ? 'unchanged' : `${v >= 0 ? '+' : '−'}${f1(Math.abs(v))}%`);
// Close on 16-Nov-2026 (Screener daily series): ₹470.00; 13-Nov ₹481.75; 12-Nov ₹488.80. The engine's weekly series ends at the
// 13-Nov point and no exchange close is on file for 16-Nov, so the note uses the 16-Nov close.
const PX = M.price.lastDate === DATE ? M.price.last : 470.0, PX13 = 481.75, PX12 = 488.8;
const up = pct(V.tp, PX);

// Sources (all public by the close on 16-Nov-2026). The presentation was filed on 13-Nov before the 17:00 IST call; the call
// recording was posted by the company; the transcript was filed with BSE/NSE on 19-Nov (later-facts.json), so quotes cite the call.
const SRC = {
  ppt: { t: 'Usha Martin, Earnings Presentation Q2 & H1 FY27 (consolidated and standalone P&L, product revenue and volumes, cash flow, balance sheet), filed with BSE/NSE 13-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9bfa59a0-ea08-415c-aa6d-bf931729f02b.pdf' },
  call: { t: 'Usha Martin Q2FY27 earnings conference call, 13-Nov-2026 17:00 IST, hosted by CDR India (recording on the company website; transcript filed with BSE/NSE later)', url: 'https://ushamartin.com/public/upload/investorrelations/10049431.mp3' },
  news: { t: 'Multibagg market pulse, 13-Nov-2026 (results filing: PAT from continuing operations ₹135.67 cr, discontinued loss ₹6.39 cr, net profit ₹129.28 cr, basic EPS ₹4.23)', url: 'https://www.multibagg.ai/market-pulse/articles/usha-martin-q2-profit-rises-cmwewgjzn00472cqx45bjthma' },
  pl: { t: 'PL Capital, Usha Martin Q2FY27 result update "Richer mix continues to cushion; MENA recovery key", 14-Nov-2026 (BUY, TP ₹596, 25x Sep-28E EPS)', url: 'https://www.plindia.com/pl-research/usha-martin-usm-in-q2fy27-result-update-richer-mix-continues-to-cushion-mena-recovery-key-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (16-Nov-2026 close)', url: 'https://www.screener.in/company/USHAMART/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E less Q1FY27 as then reported (revenue ₹1,033 cr, operating EBITDA 20.1%,
// both incl. UM Cables), split on FY26's Q2 share of Q2-Q4 revenue (₹908 cr of ₹2,804 cr). UM Cables is now a discontinued
// operation, so the revenue path is restated to continuing operations at Q2FY26's ratio (₹889.6 cr restated / ₹908 cr reported);
// EBITDA is not restated (cables earned about nil: Q2FY26 ₹173.3 cr restated vs ₹173.4 cr reported). Other income (incl. JV
// share), depreciation and finance cost = (FY27E - Q1 actual) / 3; tax at the initiation's 23.5%.
const q1r = { rev: 1033, ebitda: 1033 * 0.201 };
const w = 908 / (908 + 917 + 979), restate = 889.6 / 908;
const est = { rev: (F0.sales[0] - q1r.rev) * w * restate, ebitda: (F0.ebitda[0] - q1r.ebitda) * w, oi: (F0.otherIncome[0] - 13.3) / 3, dep: (F0.dep[0] - 33.24) / 3, int: (F0.interest[0] - 3.9) / 3 };
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
// Actuals (presentation p.15, continuing operations; previous periods restated without UM Cables). Other income incl. JV share.
const act = { rev: 1000.0, ebitda: 201.9, oi: 10.5 + 4.9, dep: 33.8, int: 4.2, pbt: 179.3, pat: 135.7, patRep: 129.3, disc: 6.4 };
const ly = { rev: 889.6, ebitda: 173.3, oi: 22.6 + 4.9, dep: 27.4, int: 5.1, pbt: 168.4, pat: 128.2 };
const q1 = { rev: 1021.1, ebitda: 208.3, oi: 8.3 + 5.0, dep: 33.24, int: 3.9, pbt: 184.4, pat: 142.3 };
[act, ly, q1].forEach(o => { o.eps = o.pat / sh; });
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Operating EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. JV share (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0', note: 'Q2FY26 included ₹16 cr of one-time income (CFO)' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: ly.int, q: q1.int, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, continuing (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: `Reported PAT ₹${f1(act.patRep)} cr after a ₹${f1(act.disc)} cr loss in UM Cables (Q2FY26: ₹18.4 cr)` },
    { k: 'EPS, continuing (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1FY27 (as reported then), on FY26's Q2 share of Q2-Q4 revenue (${f1(w * 100)}%), restated to continuing operations (UM Cables is now discontinued and sold): revenue ₹${n0(est.rev)} cr, operating EBITDA margin ${f1(mg(est))}%. Q2FY26 and Q1FY27 as restated by the company. Reported basic EPS incl. discontinued operations ₹4.23. No pre-results consensus or broker preview was found in public sources.`,
  src: [SRC.ppt, SRC.news, SRC.scr],
};
// Product revenue (₹ cr; presentation p.5): Q2FY27 / Q1FY27 / Q2FY26; % changes as the company states them (unrounded figures).
// "Other" (accessories, cords, services) is the remainder of revenue. Volumes ('000 t; p.17): the company's % changes.
const BL = [['Wire rope', 765, 1.0, 12.9], ['Wire & strand', 123, -0.3, 35.1], ['LRPC', 57, -36.1, -11.3]];
const oth = [act.rev - 765 - 123 - 57, q1.rev - 757 - 124 - 89, ly.rev - 678 - 91 - 64];
const ops = {
  verticalsHead: 'Revenue by product (₹ cr)', geosHead: 'Volumes (\'000 t) and profit', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: BL.map(([k, a, q, y]) => [`${k} (₹${n0(a)} cr)`, q, y]).concat([
    [`Other: accessories, services (₹${n0(oth[0])} cr)`, r1(pct(oth[0], oth[1])), r1(pct(oth[0], oth[2]))],
    [`Revenue, continuing (₹${n0(act.rev)} cr)`, r1(pct(act.rev, q1.rev)), r1(pct(act.rev, ly.rev))]]),
  geos: [['Total volume (50 kt)', -3.3, 0.0], ['Wire rope (27 kt)', 5.1, -2.1], ['Wire & strand (15 kt)', 2.0, 21.7], ['LRPC (8 kt)', -28.6, -22.2],
    ['Operating EBITDA per tonne (₹40,733)', 0.4, 16.7], [`Operating EBITDA (₹${n0(act.ebitda)} cr)`, r1(pct(act.ebitda, q1.ebitda)), r1(pct(act.ebitda, ly.ebitda))],
    [`PAT, continuing (₹${n0(act.pat)} cr)`, r1(pct(act.pat, q1.pat)), r1(pct(act.pat, ly.pat))]],
  kpis: [
    ['Domestic wire-rope volume (t)', '~12,700', '–', '+14% YoY despite the monsoon; domestic realisation +12% (MD)'],
    ['Middle East rope volume (YoY)', '−30%', '−28%', '~2,500 t lost in H1; profit held through own rigging shops and service (call)'],
    ['Value-added share of rope revenue (%)', '71 (H1)', '73', 'H1 71% implies ~69% in Q2, below Q1\'s 73% (FY26 70%)'],
    ['Wire-rod price (₹/t)', '57,891', '57,217', 'H1 ₹57,537; FY23 peak ₹61,691; cost passed through to customers'],
    ['Net cash (₹ cr)', '415', '465', 'Mar-26 ₹332 cr; after ₹114 cr of dividends; NWC 185 days (194 in Mar-26)'],
    ['H1 cash flow (₹ cr)', 'OCF 413 / FCF 186', '–', 'OCF before tax 101% of operating EBITDA; capex ₹143 cr in H1'],
    ['UM Cables (cables division)', 'Sold', 'Under review', 'Divestment agreed; ₹77 cr received, final payment after working-capital adjustment'],
    ['Elevator-rope expansion', 'Commissioning', 'Under way', '+500 t a month; benefit from Q4FY27, full by Q1FY28; ₹130-150 cr revenue (MD)'],
    ['Plasticated LRPC (t)', '~3,500 (FY27E)', '–', '7,000-8,000 t FY28, ~10,000 t FY29; capacity 6,000 to 11,000-12,000 t by Jun-27'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Rajeev Jhawar, Managing Director', 'On our outlook for FY27, we remain confident of achieving our financial targets of 15% revenue growth, operating EBITDA margins of around 20%, and cash conversion of approximately 100%.', 'call'],
  ['Shreya Jhawar, Director', 'In the most recent quarter, we did almost 13,000 tons. But in the Middle East, which is also a significant part of our business, the volumes were down 30%.', 'call'],
  ['Rajeev Jhawar, Managing Director (on the volume target)', 'We are hopeful that we should be able to come close to our target.', 'call'],
  ['Rajeev Jhawar, Managing Director', 'But one thing is very clear, we would not like to push volumes at marginal cost, with the kind of challenges we face right now.', 'call'],
  ['Shreya Jhawar, Director', 'No, we are quite confident of maintaining the margins at this level because the margins are primarily being driven by an overall better mix that we have seen within wire rope.', 'call'],
  ['Rajeev Jhawar, Managing Director (on Thailand)', 'Overall, we expect this to improve our EBITDA margins, which are at 6%-7% to close to 14%-15%, whereas it should also come with an increased volume of 10%-15%.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json, incl. UM Cables), new = this build (continuing operations). EPS on the model
// share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ech = i => r1(pct(ne[i], oe[i]));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'Operating EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%; FY27E on FY26 incl. cables)', A0.revenueGrowth, A.revenueGrowth],
    ['Wire-rope revenue (₹ cr)', A0.productBuild.rope.map(Math.round), A.productBuild.rope.map(Math.round)],
    ['Wire & strand revenue (₹ cr)', A0.productBuild.wire.map(Math.round), A.productBuild.wire.map(Math.round)],
    ['LRPC revenue (₹ cr)', A0.productBuild.lrpc.map(Math.round), A.productBuild.lrpc.map(Math.round)],
    ['Other revenue (old incl. UM Cables) (₹ cr)', A0.productBuild.other.map(Math.round), A.productBuild.other.map(Math.round)],
    ['Capex (₹ cr)', A0.capex, A.capex],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pe0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const om = (E, i) => E.ebitda[i] / E.sales[i] * 100;
const buyPx = V.tp / 1.15;
const out = {
  symbol: 'USHAMART', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Mix holds the margin at 20%, volume is flat again; cables sold. EPS up ${f1(ech(0))}-${f1(ech(2))}%, target ₹${n0(V.tp)}, HOLD retained`,
  verdict: `In line: revenue ${f1(pct(act.rev, est.rev))}% above our path, operating EBITDA and continuing PAT within 1%. Tonnes were flat for a second quarter, so growth is price and mix. We raise FY27-29E EPS by ${f1(ech(0))}% / ${f1(ech(1))}% / ${f1(ech(2))}% and the target by ${f1(pct(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${PX.toFixed(2)} the stock offers ${Math.round(up)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (${sg(pct(act.rev, ly.rev))} YoY, ${sg(pct(act.rev, q1.rev))} QoQ), continuing operations. Volume was flat YoY at ~50 kt: wire rope −2.1% (Middle East −30%, general-purpose ropes hit by freight 4-6x its February level), wire +21.7%, LRPC −22%. Value came from mix and price: domestic rope volume +14% with realisation +12%, rope revenue +12.9%, wire +35%.`,
    `Operating EBITDA ₹${n0(act.ebitda)} cr (${sg(pct(act.ebitda, ly.ebitda))} YoY), margin ${f1(mg(act))}% (our ${f1(mg(est))}%; Q1 ${f1(mg(q1))}%), EBITDA per tonne ₹40,733. PAT from continuing operations ₹${n0(act.pat)} cr (${sg(pct(act.pat, ly.pat))} YoY; Q2FY26 had ₹16 cr of one-time income), against our ₹${n0(est.pat)} cr. Reported PAT ₹${f1(act.patRep)} cr after a ₹${f1(act.disc)} cr loss in UM Cables, now sold (₹77 cr received).`,
    'Cash is strong: H1 operating cash flow before tax ₹413 cr (101% of EBITDA), free cash flow ₹186 cr, net cash ₹415 cr after ₹114 cr of dividends. The elevator-rope line (+6,000 t a year, sold out at home) is being commissioned, and a Thailand turnaround (margin 6-7% to 14-15% in 18 months) has started.',
    `What changed: we now forecast continuing operations (cables out), take H2 revenue +11.5% against management's 15% full-year target, and keep the margin path like-for-like (${A.ebitdaMargin.map(f1).join(' / ')}%, was ${A0.ebitdaMargin.map(f1).join(' / ')}% with cables). EPS ${sg(ech(0))} / ${sg(ech(1))} / ${sg(ech(2))}; the ${pe.mult}x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation\'s HOLD rested on a good business with one weak spot: value-added ropes, a 20%+ margin and net cash on one side, and flat tonnes on the other (the 10-12% volume guide needed H2 tonnes up ~15-20%). Q2 confirms both halves. Margin held at 20.2% and EBITDA per tonne rose 17% YoY, but tonnes were flat for a second quarter (H1 101 kt, flat YoY). Management now says only that it is "hopeful" of coming "close" to the volume target; the 15% revenue target rests on price and mix.',
    'Why tonnes are flat, and what could turn them: Middle East rope volume is down 30% (the Saudi expansion was meant to drive growth); freight to the US, Europe and the Middle East rose 4-6x from February to its September peak, so distributors stopped stocking general-purpose ropes priced at $1,400-1,500 a tonne; Singapore projects bound for the Middle East slipped; and the company cut black LRPC rather than sell at a loss. Freight has eased since September, the elevator-rope capacity starts adding in Q4, and plasticated LRPC should double to 7,000-8,000 t in FY28. We expect better H2 tonnes, but not the guided 10-12% for the year.',
    `New numbers (continuing operations): FY27E revenue ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr incl. ~₹60 cr of cables), operating EBITDA ₹${n0(F.ebitda[0])} cr (${f1(om(F, 0))}%), PAT ₹${n0(F.pat[0])} cr (excl. the H1 discontinued loss of ₹6.7 cr). FY28-29E revenue ₹${n0(F.sales[1])} / ₹${n0(F.sales[2])} cr (${sg(pct(F.sales[1], old.sales[1]))} / ${sg(pct(F.sales[2], old.sales[2]))}): stronger wire and rope offset cables leaving and weaker LRPC. The reported margin rises ~30 bp only because cables, which earned about nil EBITDA, leave the base; the Thailand plan is left to the bull case.`,
    `Why still HOLD: at ₹${PX.toFixed(2)} the stock trades at ${f1(PX / pe.metric)}x our Sep-28E EPS of ₹${f1(pe.metric)} against the ${pe.mult}x we derived, so the upside is ${Math.round(up)}%. It would be a BUY below ~₹${n0(buyPx)}, or on evidence that tonnes are growing again (two quarters of 10%+ rope volume). The DCF (₹${n0(dcf.value)}) is well below the price: the target relies on the market keeping a 20x+ multiple.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${f1(pe.metric)} (was ₹${f1(pe0.metric)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: ${pe.mult}x P/E on Sep-28E EPS, from Usha Martin's own one-year-forward P/E median since Apr-2021 (20.8x, EPS before one-offs) moved +9.4% with the steel-products peers; the street also uses P/E (PL, 14-Nov: BUY, ₹596 on 25x Sep-28E). Seven weeks on, nothing rolls forward. Sep-28E EPS rises ${f1(pct(pe.metric, pe0.metric))}%, so the target rises to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 16-Nov-2026 close of ₹${PX.toFixed(2)}. The stock fell ${f1(-pct(PX13, PX12))}% on results day (₹${PX12.toFixed(2)} to ₹${PX13.toFixed(2)}) and ${f1(-pct(PX, PX13))}% on 16-Nov; it was ₹${prev.price} at initiation.`,
    scen: [['Bear', SC.bear.tp, `${pe.multiple.bear}x: Middle East stays shut, steel and realisations fall, black LRPC slides, CBAM hits EU exports; margin back to 18%`], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, `${pe.multiple.bull}x: Middle East rebuilds, elevator and value-added ropes gain share, Thailand turnaround delivers; margin ~22%`]],
  },
  risks: [
    'Volume: the Middle East stays disrupted, or freight rises again and general-purpose rope demand in Europe and the US stays weak.',
    'Steel: wire rod (₹57,891/t in Q2) is 6% below its FY23 peak; a fall would cut realisations, which follow it, and expose inventory.',
    'Trade: ~50% US tariff (about ₹40 cr paid in FY26 on ~₹250 cr of US sales); EU CBAM on wire and rope exports from FY28.',
    'Execution: elevator-rope ramp-up from Q4, plasticated LRPC orders (project-based), the Thailand turnaround; capital use, as management is "seriously" pursuing acquisitions.',
    'Upside: freight normalises and Middle East demand returns, lifting tonnes; Thailand reaches 14-15% margin; plasticated LRPC scales faster.',
  ],
  estimates,
  keyFinNote: 'FY27-29E are continuing operations (UM Cables discontinued and sold in Q2FY27); FY25-26 as reported, incl. cables (FY26 revenue ₹78 cr). Minorities negligible.',
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results and earnings presentation, the earnings call held at 17:00 IST on 13-Nov-2026 (recording posted by the company; transcript filed on 19-Nov), results-day news, PL\'s 14-Nov result note and the 16-Nov-2026 closing price (Screener.in daily series). Previous periods as restated by the company without UM Cables.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`USHAMART Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate} (model ${M.price.last} on ${M.price.lastDate}), upside ${out.upside}%, bull ${out.bull} bear ${out.bear}; est rev ${f1(est.rev)} EBITDA ${f1(est.ebitda)} (${f1(mg(est))}%) oi ${f1(est.oi)} dep ${f1(est.dep)} int ${f1(est.int)} PBT ${f1(est.pbt)} PAT ${f1(est.pat)} EPS ${est.eps.toFixed(2)}; act margin ${f1(mg(act))} EPS ${act.eps.toFixed(2)}; EPS ${oe.map(v => v.toFixed(2)).join('/')} -> ${ne.map(v => v.toFixed(2)).join('/')} (${[0, 1, 2].map(ech).join('/')}%); Sep-28E EPS ${f1(pe0.metric)} -> ${f1(pe.metric)}; BUY below ${n0(buyPx)}`);
