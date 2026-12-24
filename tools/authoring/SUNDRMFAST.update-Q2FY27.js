// SUNDRMFAST Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 board meeting/results).
// Writes data/raw/SUNDRMFAST/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SUNDRMFAST.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js SUNDRMFAST && node tools/authoring/SUNDRMFAST.update-Q2FY27.js && node src/model.js SUNDRMFAST
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SUNDRMFAST', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SUNDRMFAST.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`SUNDRMFAST model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc0 = v => `${v >= 0 ? '+' : ''}${Math.round(v)}%`;

// Sources (all public by the close on 29-Oct-2026). The call was held 29-Oct-2026 afternoon; the transcript was
// filed with NSE/BSE on 5-Nov-2026 (cited for the call's content, which was public when the call was held).
const SRC = {
  call: { t: 'Sundram Fasteners Q2FY27 earnings call, 29-Oct-2026 (hosted by Avendus Spark; transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/10ffa6da-05fb-41b5-908f-252048a95f5b.pdf' },
  iw: { t: 'Investywise, 28-Oct-2026: Q2FY27 results and interim dividend (standalone and consolidated, from the exchange filing)', url: 'https://www.investywise.com/sundram-fasteners-declares-interim-dividend-reports-q2-fy27-results/' },
  acp: { t: 'Autocar Professional, 28-Oct-2026: Q2 net profit rises 14% to Rs160 crore', url: 'https://www.autocarpro.in/news/sundram-fasteners-q2-net-profit-rises-14-percent-to-rs-160-crore-as-revenue-expands-135542' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily price series', url: 'https://www.screener.in/company/SUNDRMFAST/consolidated/' },
};

// GAM's implied Q2 estimate. The initiation had FY27E revenue Rs7,239 cr, EBITDA Rs1,144 cr and PAT Rs680 cr; Q1 delivered
// Rs1,846 / 286 / 169 cr. The remaining nine months (Rs5,393 cr revenue) are split by FY26's Q2-Q4 seasonality
// (Q2 = 1,521 / 4,755 of the nine months); the nine-month EBITDA margin implied is (1,144-286)/5,393 = 15.9%; Q2 PAT takes
// Q2's share of nine-month EBITDA of the remaining Rs511 cr PAT. EPS on 21.01 cr shares.
const init27 = { rev: init.estimates.sales[0], ebitda: init.estimates.ebitda[0], pat: init.estimates.pat[0] };
const q1 = { rev: 1846, ebitda: 286, pat: 169, eps: 8.01, dom: 1084.31, exp: 465.97, sa: 1614.76 };
const nine = init27.rev - q1.rev, nineM = (init27.ebitda - q1.ebitda) / nine;
const est = { rev: nine * 1521 / (1521 + 1541 + 1693) };
est.ebitda = est.rev * nineM; est.pat = (init27.pat - q1.pat) * est.ebitda / (init27.ebitda - q1.ebitda); est.eps = est.pat / sh;
const act = { rev: 1984.5, ebitda: 296.41, pat: 172.63, eps: 8.19, oi: 11, dom: 1172.9, exp: 530.95, sa: 1760.77 };
const q2fy26 = { rev: 1521.02, ebitda: 252, pat: 152.75, eps: 7.18, dom: 956.94, exp: 338.02, sa: 1338.37 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Standalone domestic sales (₹ cr)', a: act.dom, e: null, c: null, y: q2fy26.dom, q: q1.dom, f: 'n0' },
    { k: 'Standalone exports (₹ cr)', a: act.exp, e: null, c: null, y: q2fy26.exp, q: q1.exp, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated, Screener basis (EBITDA before other income; PAT attributable). GAM est. = the path implied by the initiation: FY27E less Q1, split by FY26 Q2-Q4 seasonality, at the implied nine-month EBITDA margin of ${r1(nineM * 100)}%. No pre-results consensus found. Company-basis standalone EBITDA ₹277.6 cr (15.8%).`,
  src: [SRC.iw, SRC.acp, SRC.scr],
};

const g = (a, b) => (a / b - 1) * 100;
const subs = { a: act.rev - act.sa, q: q1.rev - q1.sa, y: q2fy26.rev - q2fy26.sa };
const oth = { a: act.sa - act.dom - act.exp, q: q1.sa - q1.dom - q1.exp, y: q2fy26.sa - q2fy26.dom - q2fy26.exp };
const ops = {
  // The page labels these columns "QoQ CC / YoY CC"; for SFL they are reported rupee growth (QoQ, YoY).
  verticals: [['Standalone domestic (₹, reported)', r1(g(act.dom, q1.dom)), r1(g(act.dom, q2fy26.dom))], ['Standalone exports (₹, reported)', r1(g(act.exp, q1.exp)), r1(g(act.exp, q2fy26.exp))],
    ['Other standalone operating revenue (₹)', r1(g(oth.a, oth.q)), r1(g(oth.a, oth.y))], ['Standalone revenue (₹)', r1(g(act.sa, q1.sa)), r1(g(act.sa, q2fy26.sa))]],
  geos: [['Subsidiaries, net (₹; China, UK)', r1(g(subs.a, subs.q)), r1(g(subs.a, subs.y))], ['Consolidated revenue (₹)', r1(g(act.rev, q1.rev)), r1(g(act.rev, q2fy26.rev))],
    ['Consolidated EBITDA (₹)', r1(g(act.ebitda, q1.ebitda)), r1(g(act.ebitda, q2fy26.ebitda))], ['Consolidated PAT (₹)', r1(g(act.pat, q1.pat)), r1(g(act.pat, q2fy26.pat))]],
  kpis: [
    ['Tonnage growth YoY (%)', '15-16', '13', 'Volume; the rest of the 30% is RM pass-through and the rupee'],
    ['Export share of standalone sales (%)', r1(act.exp / act.sa * 100).toString(), r1(q1.exp / q1.sa * 100).toString(), 'Back towards ~30% (FY26 23%); exports earn >20% EBITDA'],
    ['Non-auto share of revenue (%)', '35-37', '35+', 'Wind (to ₹500 cr capacity), aerospace ₹100 cr+ in FY27'],
    ['Stellantis PHEV/ICE revenue, FY27 (₹ cr)', '150-175', '200-250 (EV/ICE, initiation)', 'EV ramp "in the lull phase"; peak volume clarity by H2 next year'],
    ['RM price increases vs recovery (% of revenue)', '3.7 vs 2.5', '', '~1 pt gap: aftermarket and exports'],
    ['Forex gain in the quarter (₹ cr)', '~7', '', 'In other income (₹11 cr)'],
    ['H1 capex (₹ cr)', '281', '', 'FY27 plan ₹400 cr, "slightly on the higher side"'],
    ['Interim dividend (₹/share)', '4.05', '', 'Record date 6-Nov-2026'],
  ],
  src: [SRC.call, SRC.iw],
};

const quotes = [
  ['R. Dilip Kumar, CFO', 'Compared to the corresponding quarter, we have recorded a 57% growth in exports. And of course, to some extent, about 10% is helped by dollar-rupee ... the balance of 47% has come in the volume terms.', 'call'],
  ['R. Dilip Kumar, CFO', 'The impact of price revision, which we have given is about 3.7% of the revenues. And the realization from customers have been around 2.5% roughly. So we have about 1% gap.', 'call'],
  ['R. Dilip Kumar, CFO', 'Yes, the margin should definitely expand, and that optimism is primarily from the higher share of exports in our revenue book.', 'call'],
  ['R. Ganesh, VP Finance & Projects', 'Given the current market indications, I think H2 would also mirror a similar growth.', 'call'],
  ['S. Bharathan, EVP Marketing', 'Overall, while the growth percentages will moderate ... we see in all somewhere around 3% to 5% up in the domestic performance as well in H2.', 'call'],
  ['S. Bharathan, EVP Marketing', 'The backlog in terms of the Class 8 demand is much beyond the historic level ... the cumulative preliminary orders have summed up to 353,000 numbers.', 'call'],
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
    ['Revenue growth (%)', [15.1, 11.2, 10.7], F.sales.map((s, i) => r1(g(s, i ? F.sales[i - 1] : 6288.8)))],
    ['Export growth, standalone (%)', [19, 14, 13], [35, 10, 12]],
    ['EBITDA margin (%)', [15.8, 16.2, 16.5], [15.4, 15.9, 16.3]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => g(v, oe[i]));
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'SUNDRMFAST', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Exports +57% drive a 30% revenue beat; margin squeezed by raw materials. EPS up 2-4%, BUY retained',
  verdict: `A big revenue beat, a margin miss, and PAT ${r1(g(act.pat, est.pat))}% above our path. We raise FY27-29E EPS by ${r1(epsChg[0])}-${r1(Math.max(...epsChg))}% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+30% YoY, +7.5% QoQ), ${r1(g(act.rev, est.rev))}% above our implied ₹${n0(est.rev)} cr. Standalone exports ₹${n0(act.exp)} cr (+57%: Cummins and Navistar schedules, ~10 pt from the rupee); domestic +23% (CV, cars, wind); subsidiaries +22% (China, UK). Tonnage +15-16%.`,
    `EBITDA margin ${r1(mg(act))}% (Screener basis) vs our ${r1(mg(est))}% and ${r1(mg(q1))}% in Q1: steel/aluminium price increases of 3.7% of revenue were recovered only 2.5%, the gap in aftermarket and exports. PAT ₹${n0(act.pat)} cr (+13% YoY) on ₹7 cr of forex gains.`,
    'Management: H2 to "mirror" H1 growth (+25%), domestic 3-5% above H1 in absolute terms, tractors softer; margins to expand as exports rise towards a third of sales. Class 8 backlog 353,000 preliminary orders.',
    `What changed: FY27E revenue +${r1(g(F.sales[0], old.sales[0]))}% (growth 22% vs 15%), margins cut 20-40 bp; the 33x Sep-28E P/E is unchanged. Working capital (long export cycle, GST credits) lifted borrowings; FY27 capex to ~₹450 cr.`,
  ],
  results, ops, quotes,
  view: [
    'Volume is better than we modelled: the export recovery we expected over FY27-28 (Class 8, the Stellantis programmes, wind and aerospace) arrived in Q2, and domestic OE schedules stay firm. On management\'s guide that H2 mirrors H1 we would get +25% for FY27; we model 22% (H2 +19%) because tractors and small cars soften and the H2FY26 base is higher.',
    `Margins are the offset. Raw-material inflation is passed through to OEMs (inflating revenue and diluting the percentage margin) but not fully in aftermarket and exports, and indirect materials (fuel, stores) rose too. Management says the "brunt" is in the P&L and margins should expand with export mix; we pencil in only a partial recovery: ${r1(F.ebitda[0] / F.sales[0] * 100)}% for FY27E (H1 15.2%) and ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}% for FY28-29E, 20-40 bp below the initiation.`,
    'FY28-29E revenue growth slows to ~10% on the inflated base and a likely Class 8 normalisation after the EPA-2027 pre-buy. Net: EBITDA up 3-4% and EPS up 2-4% across FY27-29E; interest is higher (₹44 cr FY27E) as exports lengthen the cash cycle, and capex is ₹450 cr.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (33x P/E on Sep-28E EPS, derived at initiation from SFL's own forward-P/E median since 2021 and the auto-component sector move); one month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 29-Oct-2026 close of ₹${n0(M.price.last)} (₹1,080 on results day, 28-Oct). The EV/EBITDA and DCF cross-checks sit well below the P/E value, as at initiation: the target leans on the street's P/E framing.`,
    scen: [['Bear', SC.bear.tp, '28.5x: domestic CV/tractor slowdown, Class 8 fades after the pre-buy, margin ~15%'], ['Base', V.tp, '33x Sep-28E'], ['Bull', SC.bull.tp, '36x: export ramp and non-auto scale, margin towards 17%']],
  },
  risks: [
    'Raw materials: further steel/aluminium increases or slower recovery in aftermarket and exports (the 1 pt gap persists).',
    'US Class 8 cycle: demand falls after the EPA-2027 pre-buy; US tariffs on auto parts and steel/aluminium derivatives.',
    'Domestic demand: tractors (uneven monsoon) and entry cars soften more than management expects; high H2FY26 base.',
    'Working capital and debt: the long export cycle and GST input credit keep borrowings up; capex above ₹450 cr.',
    'Rupee appreciation would reverse part of the export gain (~10 pt of Q2 export growth was currency).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results (exchange filing as reported on results day), the 29-Oct-2026 earnings call, and the 29-Oct closing price (Screener.in daily series, NSE).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SUNDRMFAST Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(nineM * 100)}%) PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.map(r1)}`);
