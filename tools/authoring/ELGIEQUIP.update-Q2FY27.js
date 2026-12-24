// Elgi Equipments Q2FY27 (Jul-Sep 2026; March year-end) results update, dated 9-Nov-2026: results approved on Friday
// 6-Nov-2026 in market hours (board meeting 10:00-11:50 IST), investor deck filed with NSE at 15:38 IST and the call at
// 16:00 IST, after the close; the Sunday 8-Nov Muhurat session was a one-hour Diwali session, so 9-Nov is the first full
// trading day after the call. Writes
// data/raw/ELGIEQUIP/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/ELGIEQUIP.json; old estimates are the initiation's (history.json); old drivers from public/frozen/ELGIEQUIP.json.
// Usage: node src/model.js ELGIEQUIP && node tools/authoring/ELGIEQUIP.update-Q2FY27.js && node src/model.js ELGIEQUIP
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ELGIEQUIP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ELGIEQUIP.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ELGIEQUIP.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`ELGIEQUIP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OA = FZ.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
// The engine's price series stops at the 8-Nov Muhurat session (Rs560.65); the 9-Nov close is Screener's daily point.
const PX = 553.9, PXDATE = '2026-11-09';
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 9-Nov-2026). NSE's archive did not answer automated requests; the company's own
// site carries the same filings. The call transcript was filed later: it is used only for the wording of the 6-Nov call.
const SRC = {
  res: { t: 'Elgi Equipments unaudited consolidated results and segment annexure, quarter ended 30-Sep-2026 (board meeting 6-Nov-2026, 10:00-11:50 IST)', url: 'https://www.elgi.com/in/wp-content/uploads/2026/11/Q2-Financial-Year-2026-2027-Consolidated-Results.pdf' },
  pr: { t: 'Elgi Equipments press release on the Q2 results, 6-Nov-2026 (Indranil Sen, CFO)', url: 'https://www.elgi.com/in/wp-content/uploads/2026/11/Press-Release-Q2-2026-27.pdf' },
  ppt: { t: 'Elgi Equipments Q2FY27 analyst-call presentation, 6-Nov-2026 (filed with NSE at 15:38 IST)', url: 'https://www.elgi.com/in/wp-content/uploads/2026/11/Q2-FY-2026-27-PRESENTATION-06.11.2026.pdf' },
  call: { t: 'Elgi Equipments Q2FY27 earnings call, 6-Nov-2026 16:00 IST (transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=576d3038-ace2-4d19-9417-0a159aa5536d.pdf' },
  tar: { t: 'Elgi Equipments Reg. 30 intimations on US tariff refunds received by Elgi Compressors USA: US$2.68 mn (~₹25.6 cr), 16-Jul-2026; US$1.55 mn (~₹14.8 cr), 29-Aug-2026', url: 'https://www.elgi.com/in/wp-content/uploads/2026/08/Intimation-US-Tariff-Refund-29.08.2026.pdf' },
  pl: { t: 'PL Capital, Elgi Equipments Q2FY27 result update "Healthy Q2, GTM momentum fuels growth", 7-Nov-2026 (Buy, TP ₹663 on 33x Sep-28E; its pre-results Q2 estimates used as consensus)', url: 'https://plindia.com/ResReport/ELEQ-7-11-26-PL.pdf' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price series (9-Nov-2026 close ₹553.90)', url: 'https://www.screener.in/company/ELGIEQUIP/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E less Q1 actuals (revenue ₹4,519 - 1,062.2 cr; EBITDA ₹691 - 155.3 cr,
// i.e. 15.5% over Q2-Q4, which is also Q2FY26's margin plus Q1's +60 bp YoY gain), revenue split on FY26's Q2-Q4 seasonality
// (Q2 ₹968.0 of ₹3,084.0 cr). Below EBITDA: FY27E less Q1 over three quarters (depreciation ₹101 - 24.7 cr, finance cost
// ₹24 - 6.0 cr, other income incl. JV and forex ₹82.1 - 22.2 cr); tax 25.5%. The US tariff refund was not in our path.
const q2w = 968.0 / (968.0 + 1003.4 + 1112.6);
const est = { rev: (init.estimates.sales[0] - 1062.2) * q2w };
est.margin = (init.estimates.ebitda[0] - 155.3) / (init.estimates.sales[0] - 1062.2) * 100;
est.ebitda = est.rev * est.margin / 100;
est.pbt = est.ebitda - (101 - 24.7) / 3 - (24 - 6.0) / 3 + (82.13 - 22.2) / 3;
est.pat = est.pbt * 0.745; est.eps = est.pat / sh;
// Actuals (consolidated statement, ₹ cr). EBITDA = revenue less material, employee and other expenses (P&L basis = Screener
// operating profit). PAT before exceptional adds back the ₹3.7 cr restructuring charge at the 26% tax rate (PL: ₹131.0 cr).
const REF = 0.55 * (25.6 + 14.82); // midpoint of the 50-60% of the refunds recognised in Q2 (CFO)
const act = { rev: 1134.3, ebitda: 185.0, pbt: 177.1, pat: 128.3 + 3.7 * 0.74, patRep: 128.3, gm: 50.8 };
act.eps = act.pat / sh;
const q1 = { rev: 1062.2, ebitda: 155.3, pbt: 146.8, pat: 103.3 + 7.3 * 0.74 }; q1.eps = q1.pat / sh;
const ly = { rev: 968.0, ebitda: 139.9, pat: 98.8 }; ly.eps = ly.pat / sh;
const pl = { rev: 1105.7, ebitda: 168.1, pat: 116.8 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: pl.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: pl.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.margin, c: mg(pl), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA before tariff refund (₹ cr)', a: act.ebitda - REF, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin before refund (%)', a: (act.ebitda - REF) / act.rev * 100, e: est.margin, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT before exceptional items (₹ cr)', a: act.pat, e: est.pat, c: pl.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS before exceptional items (₹)', a: act.eps, e: est.eps, c: pl.pat / sh, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1 actuals, on FY26's Q2-Q4 seasonality (Q2 ${r1(q2w * 100)}%): revenue ₹${n0(est.rev)} cr at a ${r1(est.margin)}% EBITDA margin, PAT ₹${n0(est.pat)} cr; it had no US tariff refund. Consensus = PL Capital's pre-results estimates (no poll found). "Before tariff refund" removes ~₹${n0(REF)} cr: 50-60% of the ₹40.4 cr of refunds received in Jul-Aug, booked as a credit to material cost in Q2 (CFO); the rest is in inventory for H2. Reported PAT ₹128.3 cr (+5.7% YoY), EPS ₹4.07, after ₹3.7 cr of restructuring (Q1: ₹7.3 cr). Q2FY26 PAT is before a ₹31.3 cr net one-off gain (US property sale less a JV divestment loss; PL's adjustment). EPS on 31.69 cr shares. EBITDA on the P&L basis; the company's deck shows Q2FY26 at ₹144.2 cr (+28% YoY).`,
  src: [SRC.res, SRC.ppt, SRC.call, SRC.pl, SRC.scr],
};

// Operating metrics: segments (consolidated annexure) and regions (Q2 deck; India = standalone, incl. sales to subsidiaries).
const seg = [['Air compressors', 1044.7, 982.3, 885.5], ['Automotive equipment', 89.7, 80.0, 82.8]];
const segRes = [['Air compressors', 167.4, 141.1, 154.9], ['Automotive equipment', 7.4, 3.8, 8.3]];
const reg = [['India, standalone', 708.0, 644.8, 568.2], ['North America', 266.2, 260.7, 233.1], ['Europe', 124.8, 139.8, 110.7], ['Australia', 45.9, 43.8, 42.6]];
const ops = {
  verticalsHead: 'Segments, Q2FY27 (consolidated, ₹ cr)', geosHead: 'Revenue by region, Q2FY27 (₹ cr; India = standalone)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [...seg.map(s => [`${s[0]} revenue (₹${n0(s[1])} cr)`, r1(pct(s[1], s[2])), r1(pct(s[1], s[3]))]),
    ...segRes.map(s => [`${s[0]} segment result (₹${r1(s[1])} cr)`, r1(pct(s[1], s[2])), r1(pct(s[1], s[3]))]),
    [`Revenue, consolidated (₹${n0(act.rev)} cr)`, r1(pct(act.rev, q1.rev)), r1(pct(act.rev, ly.rev))]],
  geos: reg.map(s => [`${s[0]} (₹${r1(s[1])} cr)`, r1(pct(s[1], s[2])), r1(pct(s[1], s[3]))]),
  kpis: [
    ['Gross margin (%)', '50.8', '50.2', `51.9% in Q2FY26; ~${r1(act.gm - REF / act.rev * 100)}% without the tariff refund: metals, tariffs and mix`],
    ['Employee cost (% of revenue)', '18.3', '19.6', '₹207 cr, +6.6% YoY on +17% revenue: the operating leverage that held the margin'],
    ['Other expenses (% of revenue)', '16.2', '16.0', '₹184 cr, +9.7% YoY (IT, cybersecurity, CRM; GTM consulting spend now stable)'],
    ['US tariff refund in Q2 (₹ cr, est.)', `~${n0(REF)}`, '–', '50-60% of ₹40.4 cr received in Jul-Aug, credited to material cost; balance in inventory for Q3-Q4'],
    ['Compressors: India / rest of world (%)', '52 / 48', '49 / 51', 'Q2FY26: 48 / 52. Compressors 92% of revenue, automotive 8%'],
    ['Restructuring, exceptional (₹ cr)', '3.7', '7.3', 'Organisational realignment; H1 ₹11.0 cr (outside our estimates)'],
    ['Net cash (₹ cr)', '699', '680', '₹621 cr at Mar-2026; H1 cash profit ₹337 cr less capex ₹71 cr, dividend ₹86 cr, tax ₹69 cr, working capital ₹34 cr'],
    ['Inventory (₹ cr)', '777', '711 (Mar)', 'Up ₹66 cr in H1; receivables down ₹74 cr to ₹650 cr'],
    ['Vayu (low-cost range vs Chinese imports)', '~35% of India', '–', 'Coverage target met by Sep; national by Jan-Feb 2027; bookings "far higher" than planned (MD)'],
  ],
  src: [SRC.res, SRC.ppt, SRC.call, SRC.tar],
};

const quotes = [
  ['Jairam Varadaraj, MD', 'Even as we speak, our metal commodity prices are continuing to increase. ... Whatever we had an issue in the first quarter, what was visible we\'ve been able to absorb and correct in the second quarter. But what happened in the second quarter, we have not been able to reflect in our second quarter.', 'call'],
  ['Indranil Sen, CFO', 'Around 50 to 60% of this has been recognized in the current quarter and balance is still lying in inventory because as we sell the inventory is when we will realize them in quarter three and quarter four.', 'call'],
  ['Jairam Varadaraj, MD', 'Definitely Demand=Match increased our conversion ratios ... The second is ... a go to market project ... got fully crystallized only in this financial year ... And the third of course is the buoyancy in the Indian economy itself.', 'call'],
  ['Jairam Varadaraj, MD', 'Europe is not going to be a short-term play, it\'s going to be a medium-term play. The economies are in pretty bad shape.', 'call'],
  ['Jairam Varadaraj, MD', 'It will take us maybe 6 to 9 months to put together a plan because this is something that we need to dig deep and take some cost out in the company without affecting the business.', 'call'],
  ['Indranil Sen, CFO', 'Notwithstanding the geo-political tensions and rising cost pressures, the Company maintains a positive outlook for Q3 and remains on track to achieve its budgeted performance.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count. FY27E EBITDA and PAT
// include the ₹40.4 cr of US tariff refunds (one-off), shown separately below.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const RF = [25.6 + 14.82, 0, 0];
const ch = i => r1(pct(ne[i], oe[i]));
const YS = ['FY26', 'FY27E', 'FY28E', 'FY29E'];
const gl = (B, f) => [1, 2, 3].map(i => r1(pct(f(B[YS[i]]), f(B[YS[i - 1]])))); // growth of a regional line (or sum) per year
const eo = b => b.europe + b.others;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'EBITDA before tariff refund (₹ cr)', old: old.ebitda, neu: F.ebitda.map((v, i) => v - RF[i]), f: 'n0' },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', OA.revenueGrowth.map(r1), AS.revenueGrowth.map(r1)],
    ['India revenue growth (%)', gl(OA.businessLines, b => b.india), gl(AS.businessLines, b => b.india)],
    ['Europe + others growth (%)', gl(OA.businessLines, eo), gl(AS.businessLines, eo)],
    ['EBITDA margin before refund (%)', OA.ebitdaMargin, F.ebitda.map((v, i) => r1((v - RF[i]) / F.sales[i] * 100))],
    ['Finance cost (₹ cr)', OA.interest, AS.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(upside), rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const fall = Math.round(-pct(PX, prev.price)), refPat = 40.4 * (1 - AS.taxRate[0] / 100);
const out = {
  symbol: 'ELGIEQUIP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'India +25% and a one-off tariff refund lift Q2; the underlying margin did not move. TP ₹675, upgraded to BUY on the price',
  verdict: `A headline beat that is mostly a one-off: revenue beat, but without the US tariff refund the margin missed our path. We raise FY27E EPS by ${ch(0)}% (refund, India) and trim FY28-29E by ~${Math.round(-ch(1))}% (margin −40 bp); target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock is ${fall}% below our initiation price: at ₹${PX.toFixed(2)} the upside is ${up}%, so we upgrade to BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+17.2% YoY, ~4 points from the weaker rupee; +6.8% QoQ), ${r1(pct(act.rev, est.rev))}% above our ₹${n0(est.rev)} cr and ${r1(pct(act.rev, pl.rev))}% above PL's estimate. India (standalone) +25%, with Demand=Match conversions, the go-to-market project and the new Vayu range; North America +14%, Europe +13% (−11% QoQ), Australia +8%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 16.3% (our ${r1(est.margin)}%, 14.5% a year ago), but ~₹${n0(REF)} cr of it was US tariff refunds credited to material cost. Without them EBITDA was ~₹${n0(act.ebitda - REF)} cr (${r1((act.ebitda - REF) / act.rev * 100)}%): flat YoY and ${Math.abs(Math.round(pct(act.ebitda - REF, est.ebitda)))}% below our path. Gross margin fell ~300 bp before the refund; lower staff cost per rupee of sales made up for it.`,
    `PAT before exceptional items ₹${n0(act.pat)} cr, ${Math.round(pct(act.pat, est.pat))}% above our and PL's ₹${n0(est.pat)} cr; reported PAT ₹128.3 cr (+5.7% YoY, the base had a property gain) after ₹3.7 cr of restructuring. Net cash rose to ₹699 cr. Metal prices are still rising and the cost-out plan needs "6 to 9 months" (MD).`,
    `What changed: India growth up (FY27E +18%), Europe and other markets down, underlying margin −40 bp in every year; the ₹40 cr refund (~₹${n0(refPat)} cr after tax) lifts FY27E only. The 36x Sep-28E P/E is unchanged. Target −${r1(-pct(V.tp, prev.tp))}%; the rating moves because the price fell, not because the outlook improved.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's case was strong growth with a margin stuck near 15% while Elgi spends on IT, go-to-market and new ranges (the CFO's "constant profit trajectory"). Q2 confirms both halves. Growth is better than we had: H1 revenue +19.7% against our +14.4% for FY27E, India standalone +26% in H1. The margin, once the refund is removed, is where it was: H1 ~14.5% against 14.2% a year ago (P&L basis), Q2 ~${r1((act.ebitda - REF) / act.rev * 100)}% against 14.5%. The gross-margin squeeze (metals, tariffs, the lower-margin Vayu range) is being covered by operating leverage, not by pricing yet.`,
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr). That needs H2 growth of ~12% YoY as the rupee tailwind fades and FY26's strong H2 becomes the base (PL: Q3 +13%, Q4 +12%). We raise India to +18% (was +15%), keep the Americas at +17% and Australia at +7%, and cut Europe to +8% (economies "in pretty bad shape", Italian portables weak) and other markets to +9% (Middle East conflict, Brazil below an election-year base). FY28-29E growth rates are unchanged, so revenue rises ~1%.`,
    `Margin: FY27E EBITDA ₹${n0(F.ebitda[0])} cr (${r1(F.ebitda[0] / F.sales[0] * 100)}%) includes all ₹40.4 cr of refunds (~₹22 cr in Q2, the rest as the inventory is sold in H2); before them ${r1((F.ebitda[0] - 40.4) / F.sales[0] * 100)}%, 40 bp below the 15.3% we assumed. We carry that gap into FY28-29E (${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}%; were 15.8% / 16.2%): price increases taken in Q2 reach the P&L in Q3, but metal prices keep rising and the cost programme is a FY28 story. Lower finance cost and higher other income (net cash ₹699 cr) recover part of it.`,
    `Why BUY now: the target falls ${r1(-pct(V.tp, prev.tp))}%, but the stock fell 16% between our initiation and 30-Oct, before the results, and at ₹${PX.toFixed(2)} trades at ${r1(PX / pe.metric)}x Sep-28E EPS against the 36x we derived from Elgi's own forward-P/E history. PL also upgraded to Buy on the fall (₹663, 33x Sep-28E). The DCF (₹${n0(dcf.value)}) is still far below the price: the target rests on the market continuing to pay a high multiple for Elgi's growth, as it has since 2021.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 36x P/E on Sep-28E EPS, derived at initiation from Elgi's 37.6x one-year-forward P/E median since Apr-2021 (EPS before one-offs) less 4.9% for the compressor and capital-goods peers' five-year move, in line with how the street values the stock (ICICI Direct 40x, PL 33x). Six weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 9-Nov-2026 close of ₹${PX.toFixed(2)}. The stock rose 1.8% on 6-Nov to ₹556.90 after the board approved the results at 11:50 IST (the deck and call came after the close), rose 0.7% in the 8-Nov Muhurat session and fell 1.2% on 9-Nov; it was ₹${prev.price} at our initiation.`,
    scen: [['Bear', SC.bear.tp, '30.5x: Indian capex slows, metals and US tariffs squeeze margin to ~14%, Europe stays loss-making'], ['Base', V.tp, '36x Sep-28E'], ['Bull', SC.bull.tp, '44.5x: Vayu and Demand=Match take share, cost-out lands, margin on the path to the 18% FY31 target']],
  },
  risks: [
    'Metal and fuel costs keep rising faster than Elgi can reprice (the MD\'s main concern on the call); the gross margin is already ~300 bp lower YoY before the refund.',
    'West Asia conflict: Middle East demand and costs; Europe stays weak and Australia\'s reset slips beyond Q3-Q4.',
    'US tariffs rise again, or the rupee strengthens (the weaker rupee gave ~4 points of Q2 growth); the refund does not recur.',
    'India slows after a strong FY26-H1FY27 base; Vayu dilutes gross margin more than planned.',
    'Upside risk: India keeps growing 20%+, the cost programme lands early and the underlying margin reaches 16% in FY28.',
  ],
  estimates,
  keyFinNote: 'FY27E includes ~₹40 cr of one-off US tariff refunds credited to material cost (~0.9 pt of margin).',
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 6-Nov-2026 results (consolidated statement, segment annexure, press release), the investor presentation and the 16:00 IST earnings call of 6-Nov-2026, the company\'s tariff-refund intimations of 16-Jul and 29-Aug-2026, PL Capital\'s 7-Nov-2026 results note (its pre-results estimates used as consensus), and the 9-Nov closing price (Screener.in daily series). The call transcript was filed later and is used only for the wording of what was said on 6-Nov.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ELGIEQUIP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${PX} on ${PXDATE}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${r1(act.pat)}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}%`);
