// ZF CV India (ZFCVINDIA) Q2FY27 results update (dated 16-Nov-2026, the trading day after the 13-Nov-2026 results).
// Writes data/raw/ZFCVINDIA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ZFCVINDIA.json; old estimates from history.json (initiation); the initiation's
// other-income, depreciation and interest path from public/frozen/ZFCVINDIA.json.
// Usage: node src/model.js ZFCVINDIA && node tools/authoring/ZFCVINDIA.update-Q2FY27.js && node src/model.js ZFCVINDIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ZFCVINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ZFCVINDIA.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ZFCVINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`ZFCVINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 16-Nov-2026). The Q2 earnings call was held on 23-Nov-2026, after this note:
// its content is in updates/later-facts.json. Management commentary below is the latest on record (Q4FY26 and
// Q1FY27 calls). No press release or investor deck was filed with the results.
const SRC = {
  res: { t: 'ZF CV India, outcome of board meeting with unaudited standalone and consolidated results for Q2 and H1 FY27, BSE filing, 13-Nov-2026 (board met 12:37-13:25 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/a8173a10-b8e1-455c-889a-7b411ed31868.pdf' },
  cons: { t: 'Informist results preview via Multibagg, 13-Nov-2026: three brokerages (all BUY) expect standalone Q2 net profit of Rs115-120 cr', url: 'https://www.multibagg.ai/market-pulse/articles/zf-cvcs-india-q2-profit-cmwepf8it005w2npira5gou43' },
  news: { t: 'Autocar Professional, 13-Nov-2026: "ZF Commercial Vehicle Control Systems India Q2 PAT rises 18% to Rs 127.8 crore" (its revenue figure misreads the filing; we use the filing)', url: 'https://www.autocarpro.in/news/zf-commercial-vehicle-control-systems-india-q2-pat-rises-18-percent-to-rs-1278-crore-135899' },
  siam: { t: 'SIAM Q2FY27 domestic sales, via Autocar Professional, 15-Oct-2026 ("Auto sales up 18.2% in July-Sept")', url: 'https://www.autocarpro.in/news/auto-sales-up-182-percent-in-july-sept-pv-sales-rise-307-percent-135256' },
  q1: { t: 'ZF CV India Q1FY27 earnings call, 28-Jul-2026 (transcript filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=011e761a-3b20-491d-909c-121cc9e80a51.pdf' },
  q4: { t: 'ZF CV India Q4FY26 earnings call, 15-May-2026 (transcript filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4e66b1b2-29bf-4fd7-b5ff-6a59bd72392a.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/ZFCVINDIA/consolidated/' },
};

// Q2FY27 actual (consolidated, Rs crore, from the BSE filing; EBITDA = revenue less materials, inventory change,
// staff and other expenses). GAM's Q2 estimate is the path implied by the initiation: FY27E revenue (Rs4,576 cr)
// less Q1 (Rs1,066 cr), split over Q2-Q4 in FY26's seasonal pattern (Q2 = 29.1% of Q2-Q4); EBITDA margin 15.7%
// for Q2-Q4 (assumptions._marginWhy); other income, depreciation and interest = the initiation's FY27E less Q1,
// spread evenly; tax 25.5%.
const q = (rev, rm, inv, staff, oth, oi, dep, fin, pat, eps) => { const ebitda = rev - (rm + inv + staff + oth); return { rev, rm: rm + inv, staff, oth, ebitda, oi, dep, fin, pbt: ebitda + oi - dep - fin, pat, eps }; };
const act = q(1215.14, 734.88, -2.71, 164.00, 149.97, 37.15, 33.92, 1.22, 127.77, 11.23);
const q1 = q(1066.18, 638.08, -4.88, 170.20, 124.87, 35.63, 32.28, 1.20, 104.48, 9.18);
const y = q(913.24, 520.15, -4.66, 144.26, 119.11, 44.97, 32.24, 1.24, 108.28, 9.51);
// Standalone (filing note 5: revenue by type; materials incl. inventory change; PAT). Rs crore.
const st = {
  a: { rev: 1190.54, prod: 1048.65, serv: 135.14, oth: 6.74, rm: 716.43, pat: 123.89 },
  q: { rev: 1041.71, prod: 906.53, serv: 128.28, oth: 6.90, rm: 618.65, pat: 99.10 },
  y: { rev: 901.80, prod: 771.21, serv: 124.07, oth: 6.51, rm: 507.76, pat: 106.47 },
};
// H1 consolidated (filing): EBITDA H1FY26 = revenue less total expenses before finance cost and depreciation.
const h1 = { rev: 2281.32, revP: 1888.80, ebitda: act.ebitda + q1.ebitda, ebitdaP: 1888.80 - (1690.34 - 2.55 - 64.94), pat: act.pat + q1.pat, patP: 230.65, ocf: -70.91, ocfP: 444.85 };
const fy26 = { q2: 913.24, q3: 1075, q4: 1155 }, share = fy26.q2 / (fy26.q2 + fy26.q3 + fy26.q4);
const est = { rev: (init.estimates.sales[0] - q1.rev) * share };
est.ebitda = est.rev * 0.157; est.oi = (OF.otherIncome[0] - q1.oi) / 3; est.dep = (OF.dep[0] - q1.dep) / 3; est.fin = (OF.interest[0] - q1.fin) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.fin; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100, rmp = o => o.rm / o.rev * 100, pm = o => o.rm / o.prod * 100;
const CONS = 117.5; // midpoint of the Rs115-120 cr standalone PAT range (three brokerages, Informist preview)
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Raw materials (% of revenue)', a: rmp(act), e: null, c: null, y: rmp(y), q: rmp(q1), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹, post-bonus)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Standalone PAT (₹ cr)', a: st.a.pat, e: null, c: CONS, y: st.y.pat, q: st.q.pat, f: 'n0' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue less Q1, split over Q2-Q4 in FY26's seasonal pattern (Q2 ${r1(share * 100)}%), EBITDA margin 15.7%, the initiation's FY27E other income, depreciation and interest less Q1 spread evenly, tax 25.5%. Consensus = midpoint of the ₹115-120 cr standalone PAT expected by three brokerages (Informist preview); no consolidated or revenue consensus was published. Raw materials include the change in inventories. No exceptional items in any quarter shown (the ₹7.9 cr labour-code charge was in Q3FY26).`,
  src: [SRC.res, SRC.cons, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page's two tables are headed "Industry vertical" and "Geography" (QoQ/YoY): ZF CV discloses no segments, so
  // the first carries the standalone revenue split from the filing and the second the industry (SIAM) and H1.
  verticals: [
    ['Sale of products (standalone)', g(st.a.prod, st.q.prod), g(st.a.prod, st.y.prod)],
    ['Engineering services (standalone)', g(st.a.serv, st.q.serv), g(st.a.serv, st.y.serv)],
    ['Other operating revenue (standalone)', g(st.a.oth, st.q.oth), g(st.a.oth, st.y.oth)],
    ['Standalone revenue', g(st.a.rev, st.q.rev), g(st.a.rev, st.y.rev)],
    ['Consolidated revenue', g(act.rev, q1.rev), g(act.rev, y.rev)],
    ['Consolidated EBITDA', g(act.ebitda, q1.ebitda), g(act.ebitda, y.ebitda)],
  ],
  geos: [
    ['Domestic M&HCV sales (SIAM)', null, 37.0], ['Domestic LCV sales (SIAM)', null, 23.8], ['Domestic CV sales (SIAM)', null, 28.7], ['CV exports (SIAM)', null, 72.5],
    [`H1FY27 revenue (₹${n0(h1.rev)} cr)`, null, g(h1.rev, h1.revP)], [`H1FY27 EBITDA (₹${n0(h1.ebitda)} cr)`, null, g(h1.ebitda, h1.ebitdaP)], [`H1FY27 PAT (₹${n0(h1.pat)} cr)`, null, g(h1.pat, h1.patP)],
  ],
  kpis: [
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Q2FY26 ${r1(mg(y)).toFixed(1)}%; our Q2-Q4 path 15.7%`],
    ['Raw materials / revenue (%)', r1(rmp(act)).toFixed(1), r1(rmp(q1)).toFixed(1), `Q2FY26 ${r1(rmp(y)).toFixed(1)}%: ~215 bp cost, ~170 bp mix (standalone split)`],
    ['Materials / product sales, standalone (%)', r1(pm(st.a)).toFixed(1), r1(pm(st.q)).toFixed(1), `Q2FY26 ${r1(pm(st.y)).toFixed(1)}%: metal-cost recovery not yet visible`],
    ['Services share of standalone revenue (%)', r1(st.a.serv / st.a.rev * 100).toFixed(1), r1(st.q.serv / st.q.rev * 100).toFixed(1), `Q2FY26 ${r1(st.y.serv / st.y.rev * 100).toFixed(1)}%: services carry no material cost`],
    ['Employee cost / revenue (%)', r1(act.staff / act.rev * 100).toFixed(1), r1(q1.staff / q1.rev * 100).toFixed(1), 'Operating leverage on +33% revenue'],
    ['Other expenses / revenue (%)', r1(act.oth / act.rev * 100).toFixed(1), r1(q1.oth / q1.rev * 100).toFixed(1), 'Includes royalty to the parent (~2.5% of revenue)'],
    ['Effective tax rate (%)', r1(43.23 / act.pbt * 100).toFixed(1), r1(35.57 / q1.pbt * 100).toFixed(1), ''],
    ['Trade receivables (₹ cr)', '1,201', '942 (Mar-26)', 'Up ₹259 cr in H1: ~90 days of annualised Q2 revenue (Mar-26: ~74)'],
    ['Operating cash flow, H1 (₹ cr)', `(${n0(-h1.ocf)})`, `${n0(h1.ocfP)} (H1FY26)`, 'Receivables and tax paid absorbed operating profit'],
  ],
  src: [SRC.res, SRC.siam, SRC.scr],
};

const quotes = [
  ['CFO (Q4FY26 call), on FY27', 'I would expect it to be more or less flattish with maybe single-digit small growth for the next year... I would be cautious on the call out for financial year \'26-\'27.', 'q4'],
  ['Management (Q1FY27 call), on the part of metal and FX cost inflation not yet recovered from OEMs', '... something that we will be securing over the next quarter.', 'q1'],
  ['Management (Q1FY27 call), on engineering-services growth (~7.5% QoQ in Q1)', '[Growth] should remain at this level.', 'q1'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t + '. The Q2FY27 call had not been held by this note' }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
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
    ['Revenue growth (%)', [11.1, 14.1, 12.7], F.salesGrowth.map(r1)],
    ['EBITDA margin (%)', [15.0, 16.0, 16.5], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const dE = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'ZFCVINDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Truck boom lifts revenue 33%, but metal costs and mix eat the margin. Earnings barely change; the price fall makes it a BUY',
  verdict: `A big revenue beat (+${Math.round((act.rev / est.rev - 1) * 100)}% vs our path) and a margin miss (${r1(mg(act))}% vs our 15.7%); PAT beat our path by ${Math.round((act.pat / est.pat - 1) * 100)}% and the street (standalone) by ${Math.round((st.a.pat / CONS - 1) * 100)}%. FY27-29E EPS moves ${dE(0)}% / ${dE(1)}% / ${dE(2)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock fell ${r1((1 - M.price.last / 2332.4) * 100)}% on 16-Nov to ₹${n0(M.price.last)}, leaving ${r1(V.upside)}% upside: upgrade to ${rating} by the house rule, just above the threshold.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +33.1% YoY and +14.0% QoQ: a record quarter, far above the CFO's May outlook of "flattish... single-digit" growth. Standalone product sales +${g(st.a.prod, st.y.prod)}% YoY against +${g(st.a.serv, st.y.serv)}% for engineering services; domestic M&HCV sales rose 37% in the quarter (SIAM). H1 revenue +20.8%. The filing gives no split by OEM, aftermarket and exports.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q1 12.9%, Q2FY26 14.7%). Raw materials took ${r1(rmp(act))}% of revenue against ${r1(rmp(y))}% a year ago: ~215 bp is cost (materials ${r1(pm(st.a))}% of product sales vs ${r1(pm(st.y))}%, flat QoQ, so the aluminium recovery promised in July for "the next quarter" is not visible) and ~170 bp is mix (services, with no material cost, lagged). Staff cost fell to 13.5% of revenue.`,
    `PAT ₹${n0(act.pat)} cr (+18.0% YoY, EPS ₹${act.eps}), ${Math.round((act.pat / est.pat - 1) * 100)}% above our ₹${n0(est.pat)} cr path; standalone PAT ₹${n0(st.a.pat)} cr beat the ₹115-120 cr the street expected. Volume more than offset margin. Other income fell to ₹37 cr (₹45 cr a year ago, with FX gains). Cash lagged: receivables +₹259 cr in H1 and H1 operating cash flow −₹${n0(-h1.ocf)} cr.`,
    `What changed: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}%, EBITDA margin −50 to −70 bp in every year, FY28E growth trimmed to 11% on the higher base and pre-buying risk. Net, EPS is within 2% of the initiation; P/E 44x Sep-28E unchanged. Target ₹${n0(V.tp)}; with the stock at ₹${n0(M.price.last)}, the rating moves from HOLD to ${rating}.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter answers the initiation's volume question emphatically and leaves the margin question open. We had assumed CV production growth of about 6% for FY27 and the CFO had guided to flattish revenue; Q2 revenue grew 33% and H1 21%. The filing splits revenue only into products (+${g(st.a.prod, st.y.prod)}%) and services (+${g(st.a.serv, st.y.serv)}%), but with domestic M&HCV sales up 37% (SIAM) a 14% QoQ jump in a normally soft quarter points to OEM volumes (trucks and buses). Part of this is the post-GST-cut cycle and part, probably, early buying ahead of the Oct-2027 safety rule, which we treat as a reason to slow FY28E growth rather than extrapolate.`,
    `Margins are now the debate, as they were at initiation. The Q1 explanation was a lag in passing on aluminium costs; on +33% revenue, materials at ${r1(pm(st.a))}% of product sales (${r1(pm(st.q))}% in Q1) say the lag is longer, or the price agreements weaker, than management implied. Mix works against margin too while trucks boom and services grow at ~9%. We lower FY27E EBITDA margin to ${r1(F.ebitda[0] / F.sales[0] * 100)}% (H1 13.5%, H2 15%, against 17.4% in H2FY26) and FY28-29E by 50 bp to 15.5% / 16.0%. The ESC/ADAS content step-up from Oct-2027 still drives the FY28-29E earnings growth.`,
    `Net effect: higher revenue, lower margins, nearly unchanged earnings (FY28E EPS ₹${r1(ne[1])} vs ₹${r1(oe[1])}). The rating change is about price, not earnings: the stock has fallen from ₹${n0(prev.price)} at initiation to ₹${n0(M.price.last)}, and at our unchanged 44x the upside now just clears the 15% BUY threshold. It is a marginal BUY; we would want the Q2 call to show the cost recovery, and receivables to unwind, before adding conviction.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (44x Sep-28E EPS: ZF CV's own forward-P/E median since 2021, 47.7x, cut by the auto-component sector's de-rating; see the initiation). Sep-28E EPS moves to ₹${pe.metric.toFixed(1)} (₹58.8 at initiation), so the target eases to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 16-Nov-2026 close of ₹${n0(M.price.last)}. The DCF (₹${n0(dcf.value)}) remains far below the price: the market pays for the 2027 regulation well beyond our 15-year path.`,
    scen: [['Bear', SC.bear.tp, '40.5x: post-2027 pre-buy slump, ESC orders split, margin near 15%'], ['Base', V.tp, '44x Sep-28E'], ['Bull', SC.bull.tp, '47.5x: upcycle runs through FY29, higher ADAS content, margin >17%']],
  },
  risks: [
    'Margin: metal-cost recovery keeps lagging (materials 68.3% of standalone product sales in Q2 vs 65.8% a year ago) and a truck-heavy mix dilutes services; aluminium and rupee moves.',
    'Cycle: Q2 strength may include pre-buying ahead of the Oct-2027 ESC/ADAS rule, followed by a slump (as after BS-VI in FY20).',
    'Share loss in ESC/ADAS as OEMs dual-source; delay or dilution of the 2027 mandate.',
    'Parent transactions: exports and services priced cost-plus by ZF; royalty (2.5% of revenue); further stake sales by ZF.',
    'Working capital: receivables rose ₹259 cr in H1 and H1 operating cash flow was negative; cash conversion needs to normalise.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results filing (standalone and consolidated), the Informist results preview and results-day news (13-Nov), SIAM quarterly sales (15-Oct), the earlier earnings calls (the Q2FY27 call had not been held) and the 13-Nov and 16-Nov closing prices (Screener.in daily series).',
  keyFinNote: 'Per-share data after the 5:1 bonus of Jun-2026 (DPS = dividends paid in the year); FY26 PAT is after a ₹7.9 cr pre-tax labour-code charge.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ZFCVINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${Math.round(act.rev)}/${Math.round(act.ebitda)}/${act.pat}`);
