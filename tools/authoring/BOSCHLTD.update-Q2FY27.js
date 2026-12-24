// BOSCHLTD Q2FY27 results update (dated 9-Nov-2026, the trading day after the 6-Nov-2026 results; 8-Nov was the
// Sunday Muhurat session). Writes data/raw/BOSCHLTD/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/BOSCHLTD.json; old estimates are the initiation's
// (history.json). Usage: node src/model.js BOSCHLTD && node tools/authoring/BOSCHLTD.update-Q2FY27.js && node src/model.js BOSCHLTD
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BOSCHLTD', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BOSCHLTD.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`BOSCHLTD model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 9-Nov-2026 close). The call was held on 6-Nov-2026 (afternoon); its transcript was
// filed with BSE on 11-Nov-2026, so quotes are cited to the call itself (TCS precedent).
const SRC = {
  ppt: { t: 'Bosch Ltd Q2 FY2026-27 investor presentation, filed with BSE/NSE 6-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/3c9153ef-584a-4261-8967-7b5353b63d53.pdf' },
  call: { t: 'Bosch Ltd 2Q FY27 post-results conference call, 6-Nov-2026 (hosted by 360 ONE; transcript filed with BSE 11-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/3a38296e-3bd8-4003-8063-fc01025ac276.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; Q2FY26 and Q1FY27 restated for RBIC; exceptional items schedule) and daily closes', url: 'https://www.screener.in/company/BOSCHLTD/consolidated/' },
  news: { t: 'Autocar Professional, 6-Nov-2026: "Bosch reports Q2 net profit at Rs 840 crore"', url: 'https://www.autocarpro.in/news/bosch-reports-q2-net-profit-at-rs-840-crores-135797' },
  mosl: { t: 'Motilal Oswal Q2FY27 note, 8-Nov-2026 (Neutral, TP Rs47,200), via Investmentguruindia', url: 'https://investmentguruindia.com/newsdetail/neutral-bosch-ltd-for-target-rs-47-200-by-motilal-oswal-financial-services-ltd762916' },
  isec: { t: 'ICICI Securities Q2FY27 note, 9-Nov-2026 (BUY, TP Rs62,500, from Rs57,500), via DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/bosch-ltd/46127' },
};

// GAM's Q2 estimate = the initiation's build applied to Q2FY26 (standalone as reported Rs4,794.8 cr: mobility
// Rs4,101.7 cr, consumer goods Rs436.7 cr, other Rs256.4 cr; RBIC Rs1,178.0 cr): Automotive +18% (the Q2 step of the
// stated +18/+13/+9% path), Consumer Goods +12%, Others -10%, RBIC +13%; EBITDA margin 13.6% Bosch / 19.0% RBIC;
// other income ~Rs75 cr (Q2-Q4 Rs224 cr / 3), D&A ~Rs140 cr ((FY27E Rs520 cr - Q1 Rs99 cr) / 3), interest Rs7 cr, tax 25%.
const est = { bosch: 4101.7 * 1.18 + 436.7 * 1.12 + 256.4 * 0.9, rbic: 1178.0 * 1.13 };
est.rev = est.bosch + est.rbic; est.ebitda = est.bosch * 0.136 + est.rbic * 0.19;
est.oi = 75; est.pbt = est.ebitda + est.oi - 140 - 7; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
// Actuals (consolidated, Rs cr). Adjusted = before the Rs130.4 cr exceptional credit (Rs95 cr after tax, Screener).
const act = { rev: 7655.1, ebitda: 1037.1, oi: 97, pbt: 1122 - 130, pat: 745, patRep: 840.5, epsRep: 284.95 };
act.eps = act.pat / sh;
const y = { rev: 5969.4, ebitda: 841.7, oi: 224, pbt: 938, pat: 708, patRep: 708.4 }; // Q2FY26 restated incl. RBIC
const q = { rev: 7166.7, ebitda: 978.8, oi: 234, pbt: 1086, pat: 814, patRep: 814 }; // Q1FY27 restated incl. RBIC
y.eps = y.pat / sh; q.eps = q.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'MOSL est.', 'Var. vs MOSL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q), f: 'pct', bp: true },
    { k: 'Other income, ex-exceptional (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q.oi, f: 'n0' },
    { k: 'PBT before exceptional (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q.pbt, f: 'n0' },
    { k: 'Adjusted PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q.pat, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.patRep, e: null, c: null, y: y.patRep, q: q.patRep, f: 'n0' },
    { k: 'Adjusted EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q.eps, f: 'n1' },
    { k: 'Standalone revenue (₹ cr)', a: 6164.1, e: est.bosch, c: 5800, y: 4794.8, q: 5841.9, f: 'n0' },
    { k: 'Standalone EBITDA margin (%)', a: 802.8 / 6164.1 * 100, e: 13.6, c: 13.3, y: 617.1 / 4794.8 * 100, q: 14.05, f: 'pct', bp: true },
    { k: 'Standalone adj. PAT (₹ cr)', a: 580, e: null, c: 523, y: 554.2, q: 706.1, f: 'n0', note: 'MOSL: adj. PAT Rs5.8 bn, 11% above its estimate' },
  ],
  note: 'Consolidated from Q2FY27 (Bosch Chassis Systems India, RBIC, owned from 1-Jul-2026 and pooled); Q2FY26 and Q1FY27 are the company\'s restated figures incl. RBIC. GAM est. = the initiation build on Q2FY26: Automotive +18%, Consumer Goods +12%, RBIC +13%, EBITDA margin 13.6% Bosch / 19.0% RBIC. Adjusted = before the ₹130.4 cr exceptional credit (reversal of the long-service award provision; ₹95 cr after tax). Consensus = Motilal Oswal\'s standalone estimates (8-Nov note; its PAT estimate implied from the stated 11% beat); no consolidated poll found.',
  src: [SRC.ppt, SRC.scr, SRC.news, SRC.mosl],
};

// Business lines (company growth rates, YoY Q2 vs Q2; QoQ from H1 less Q2) and SIAM production (deck).
const ops = {
  verticals: [
    ['Mobility, consolidated', r1((68130 / (131832 - 68130) - 1) * 100), 29.8],
    ['  Power Solutions', null, 36.4], ['  Vehicle Motion (incl. RBIC)', null, 34.9], ['  Mobility Aftermarket', null, 13.2], ['  Two-Wheeler & Powersports', null, 17.7],
    ['Consumer Goods (power tools)', r1((5113 / (10321 - 5113) - 1) * 100), 17.1],
    ['RBIC revenue', r1((15062 / (28432 - 15062) - 1) * 100), 27.9],
    ['Bosch standalone revenue', r1((6164.1 / 5841.9 - 1) * 100), 28.6],
  ],
  geos: [['Passenger cars (production)', 14, 25], ['LCV', 19, 32], ['HCV', 19, 37], ['Tractors', 3, 8], ['Three-wheelers', 24, 25], ['Total excl. 2W', 15, 24], ['Total incl. 2W', 11, 16]],
  kpis: [
    ['Consolidated EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q)).toFixed(1), `Q2FY26 restated ${r1(mg(y)).toFixed(1)}%: aluminium, ECUs, weaker INR vs EUR`],
    ['Standalone EBITDA margin (%)', '13.0', '14.0', 'EBITDA +30.1% YoY on revenue +28.6%'],
    ['RBIC revenue (₹ cr)', '1,506', '1,337', '+27.9% YoY; H1 +24.5%'],
    ['RBIC EBITDA margin (%)', '15.6', '11.8', 'FY26 18.5%; H1 13.8% (ESP10 start-up, ABS line, commodities, FX)'],
    ['Material cost (% of sales)', '66', '67', 'Screener; 64% in Q2FY26 restated'],
    ['Exceptional credit (₹ cr)', '130.4', '–', 'Long-service award provision reversed (benefit ends 1-Jan-2027)'],
    ['Capex, H1 (₹ cr)', '~350', '', 'Seasonally highest in Q3; line upgrades for volume'],
    ['Bonus / split', '3:1 and ₹10 → ₹2', '', 'Approved by the board 6-Nov-2026; subject to shareholders; record date to be set'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Guruprasad Mudlapur, MD & CTO', 'We\'ve already stated that the second half is going to be a bit modest. ... There is a lot of effect, inflation effect in the system. Monsoons have been weak. The interest rates are getting tightened.', 'call'],
  ['Guruprasad Mudlapur, MD & CTO', 'The Q2, which was a record quarter, I think it\'s normal cyclicality will take into effect and this is likely to be a slightly modest quarter.', 'call'],
  ['Oslen Tillmann, CFO', 'We are trying to recuperate the whole amount. ... I cannot, at the moment, predict that we can recuperate 100%. But there\'s definitely a time lag between the occurrence of the cost and the recuperation of the cost.', 'call'],
  ['Guruprasad Mudlapur, MD & CTO', 'The EBITDA of RBIC ... registering a growth of 4.7% ... due to adverse impacts of steep increase in raw material prices, particularly aluminum, and ECUs ... compounded by the depreciation of the INR versus euro.', 'call'],
  ['Guruprasad Mudlapur, MD & CTO', 'Till now we\'ve been overbooked on capacities, overbooked on customer requests. So that has been the priority today. But moving forward, we are now going to look at where can we further optimize on synergies.', 'call'],
  ['Guruprasad Mudlapur, MD & CTO', 'Following the final gazette notification for CAFE Phase 3 effective April 2027, OEMs are actively aligning their platform road maps.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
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
    ['RBIC revenue growth (%)', [13, 12, 11], [16.8, 12, 11]],
    ['Bosch-alone EBITDA margin (%)', [13.6, 13.7, 13.8], [13.4, 13.5, 13.6]],
    ['RBIC EBITDA margin (%)', [19.0, 18.8, 18.6], [14.5, 16.5, 17.0]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = Math.round(V.upside), tpChg = r1((V.tp / prev.tp - 1) * 100);
const fwdPe = r1(M.price.last / (0.5 * ne[1] + 0.5 * ne[2]));
const out = {
  symbol: 'BOSCHLTD', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record revenue, thinner margin: RBIC\'s profitability slips and H2 will be "modest". EPS cut 2-3%, SELL retained',
  verdict: `Revenue beat our path by ${r1((act.rev / est.rev - 1) * 100)}% but the EBITDA margin missed by ${Math.round((mg(est) - mg(act)) * 100)} bp; adjusted PAT ₹${n0(act.pat)} cr was ${r1((act.pat / est.pat - 1) * 100)}% above us on volume and other income. We raise revenue, cut margins (mainly RBIC) and lower FY27-29E EPS by ${Math.abs(epsChg[2])}-${Math.abs(epsChg[0])}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock is ${Math.abs(upside)}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+28.2% YoY restated, +${r1((act.rev / q.rev - 1) * 100)}% QoQ), the first quarter with RBIC: Bosch alone +28.6% (Power Solutions +36.4% in a record quarter for PC and CV production, two-wheelers +17.7%, aftermarket +13.2%, power tools +17.1%), RBIC +27.9%.`,
    `EBITDA ₹${n0(act.ebitda)} cr: margin ${r1(mg(act))}% vs ${r1(mg(y))}% a year ago and our ${r1(mg(est))}%. Aluminium, ECU prices and the rupee's fall against the euro hit both companies; RBIC earned 15.6% (18.5% in FY26) and only 13.8% in H1. Costs are passed on "with a time lag" and perhaps not in full.`,
    `Adjusted PAT ₹${n0(act.pat)} cr (+${r1((act.pat / y.pat - 1) * 100)}% YoY); reported ₹${act.patRep} cr includes a ₹130.4 cr reversal of the long-service award provision. Other income ex-exceptional fell to ₹97 cr (₹224 cr a year ago) after ~₹9,060 cr was paid for RBIC.`,
    `What changed: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}%, but EBITDA margin ${Math.abs(Math.round((F.ebitda[0] / F.sales[0] - old.ebitda[0] / old.sales[0]) * 10000))} bp lower (RBIC to 14.5% from 19%). The 30.5x Sep-28E P/E is unchanged; the stock trades on ${fwdPe}x our Sep-28E EPS. The board approved a 3:1 bonus and a split to ₹2 shares.`,
  ],
  results, ops, quotes,
  view: [
    'Volume is better than we assumed, profitability worse. Our initiation case was that GST 2.0 had pulled demand forward and that margins were near a peak; Q2 confirms the second half of that more than the first. Revenue growth of 28% came on a record production quarter (PC +25%, LCV +32%, HCV +37% YoY, SIAM via the deck), and management itself calls H2 "modest": a high base, weak monsoon, inflation and an RBI rate hike to 5.50%.',
    'RBIC is not the 19% margin business we priced in. The acquisition was made at 10.6x FY25 EBITDA when RBIC earned 19.3%; H1FY27 margin is 13.8%, hit by aluminium, ECU and euro costs, one-time ESP10 and ABS-line start-up costs and a change to written-down-value depreciation. We model a partial recovery (14.5% FY27E, 16.5% FY28E, 17% FY29E) as price increases catch up. Bosch alone stays at 13.4-13.6%: material cost rose to 66% of sales and import dependence on the parent keeps it exposed to the euro.',
    `Net effect: FY27E revenue ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr), EBITDA ₹${n0(F.ebitda[0])} cr (was ₹${n0(old.ebitda[0])} cr); EPS ₹${n0(ne[0])} / ₹${n0(ne[1])} / ₹${n0(ne[2])} for FY27-29E (${epsChg.join('% / ')}%). Higher other income (₹97 cr a quarter, not the ₹75 cr we assumed) offsets part of the margin cut; higher capex (H1 ~₹350 cr, peak in Q3) trims cash. The one-off ₹130 cr credit is excluded.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${n0(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (30.5x Sep-28E P/E, derived at initiation from Bosch's own forward-P/E history) and roll nothing forward: the quarter changes the earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${tpChg}%), ${Math.abs(upside)}% below the 9-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 3.4% on results day (₹52,475 on 5-Nov to ₹50,700 on 6-Nov) and to ₹49,550 on 9-Nov. The street is far higher: MOSL Neutral ₹47,200 (~41x FY28E, 8-Nov), ICICI Securities BUY ₹62,500 (45x FY29E, 9-Nov). Our gap is the multiple, not the earnings.`,
    scen: [['Bear', SC.bear.tp, '25.5x: H2 slows sharply, RBIC margin stays ~14%, royalties keep rising'], ['Base', V.tp, '30.5x Sep-28E'], ['Bull', SC.bull.tp, '33.5x: content gains (CAFE 3, BS7, ADAS), RBIC back to 18-19%']],
  },
  risks: [
    'Upside: the market keeps paying 40-50x for Bosch\'s parentage, net cash and regulation-driven content (CAFE Phase 3 Apr-2027, BS7 draft, retrofit emission devices); a bonus/split could widen ownership.',
    'Upside: commodity and euro costs are recovered faster and in full, lifting RBIC back to 18-19%.',
    'Downside: H2 demand weaker than "modest" (tractors already slowing, weak monsoon, rate hike); a high GST-boosted base.',
    'Downside: rising royalties and group service fees to the parent; import dependence on euro-priced components.',
    'Related-party risk: further acquisitions of group businesses with the remaining treasury.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 6-Nov-2026 results and investor presentation, the 6-Nov earnings call (transcript filed 11-Nov-2026), results-day news, the MOSL (8-Nov) and ICICI Securities (9-Nov) notes as summarised by third parties, and the 9-Nov closing price (Screener.in daily series). Per-share figures are before the proposed 3:1 bonus and ₹10-to-₹2 split (not effective by 9-Nov).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BOSCHLTD Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);
