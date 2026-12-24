// KEI Industries Q2FY27 results update (dated 23-Oct-2026: results were filed on 21-Oct-2026 and the analyst call was
// held on 22-Oct-2026; the update is dated the trading day after the call). Writes data/raw/KEI/research/updates/Q2FY27.json.
// New estimates, target and scenarios come from data/models/KEI.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js KEI && node tools/authoring/KEI.update-Q2FY27.js && node src/model.js KEI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KEI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KEI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`KEI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 23-Oct-2026).
const SRC = {
  ppt: { t: 'KEI Industries Q2FY27 earnings presentation, 21-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/afb9365a-bae4-4b8a-a90c-488f23b81c1b.pdf' },
  call: { t: 'KEI Industries Q2FY27 earnings call, 22-Oct-2026 (hosted by Nuvama; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/4e54d4d8-32a5-4d3c-aca0-c9459e230fa8.pdf' },
  mosl: { t: 'Motilal Oswal Q2FY27 result note (BUY, TP ₹5,180 from ₹5,670), via InvestmentGuruIndia, 23-Oct-2026 09:17 IST', url: 'https://investmentguruindia.com/newsdetail/-buy-kei-industries-ltd-for-the-target-rs-5-180-by-motilal-oswal-financial-services-ltd210516' },
  pl: { t: 'PL Capital Q2FY27 result update (BUY, TP ₹5,961), 22-Oct-2026', url: 'https://www.plindia.com/pl-research/kei-industries-keii-in-q2fy27-result-update-healthy-growth-outlook-margin-recovery-remains-crucial-buy/' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/KEI/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E less reported Q1FY27, with the remaining nine months growing at one even
// YoY rate on FY26's Q2-Q4 (revenue) and at the nine-month margins this implies (EBITDA before other income; PAT).
// FY26 = Rs11,747 cr revenue (Screener quarters 2,590 / 2,726 / 2,955 / 3,476).
const q1 = { rev: 3185, ebitda: 396, pat: 274, eps: 28.68, oi: 20 };
const g9 = (init.estimates.sales[0] - q1.rev) / (11747 - 2590);
const est = { rev: 2726 * g9 };
est.ebitda = est.rev * (init.estimates.ebitda[0] - q1.ebitda) / (init.estimates.sales[0] - q1.rev);
est.pat = est.rev * (init.estimates.pat[0] - q1.pat) / (init.estimates.sales[0] - q1.rev); est.eps = est.pat / sh;
const act = { rev: 3776, ebitda: 377, pat: 262, eps: 27.45, oi: 25, wc: 3639 };
const yq = { rev: 2726, ebitda: 269, pat: 204, eps: 21.29, oi: 42, wc: 2609 };
// Street proxy: Motilal Oswal's Q2 estimate, implied from its stated variances (revenue ~10% above, EBITDA ~3% below,
// OPM 1.3 pp below, adj. PAT ~1% below its estimates). No pre-results poll was found on public sources.
const cons = { rev: act.rev / 1.10, ebitda: act.ebitda / 0.97, pat: act.pat / 0.99 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'MOSL est.', 'Var. vs MOSL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Wires & cables sales (₹ cr)', a: act.wc, e: null, c: null, y: yq.wc, q: 3092, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(act) + 1.3, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: null, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less reported Q1FY27, the remaining nine months growing ${r1((g9 - 1) * 100)}% YoY at the implied nine-month margins. EBITDA is before other income (company-reported EBITDA including other income: ₹401 cr, 10.62%). MOSL est. is implied from Motilal Oswal's stated variances (23-Oct-2026); no pre-results consensus poll was found.`,
  src: [SRC.ppt, SRC.scr, SRC.mosl],
};

const pct = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Wires & cables, total', pct(3639, 3092), pct(3639, 2609)],
    ['W&C domestic', pct(3184, 2784), pct(3184, 2184)],
    ['W&C exports', pct(455, 308), pct(455, 425)],
    ['EHV cables', null, pct(217, 172)],
    ['Dealer & distributor sales', null, 50.5],
  ],
  geos: [
    ['EPC (other than cable)', pct(46, 43), pct(46, 47)],
    ['Stainless steel wire', pct(61, 53), pct(61, 53)],
    ['Revenue (reported)', pct(3776, 3185), pct(3776, 2726)],
    ['EBITDA before other income', pct(377, 396), pct(377, 269)],
  ],
  kpis: [
    ['C&W segment EBIT margin (%)', '11.3', '13.6', 'MOSL est. 12.0%; Q1 flattered by inventory valuation (CFO)'],
    ['Dealer & distributor share (%)', '58.8', '59.1', 'Q2FY26 54.1%; 2,146 active dealers'],
    ['Order book (₹ cr)', '5,185', 'n.a.', 'W&C 4,927, EPC 258; exports 991 (~50% US)'],
    ['Exports share of sales (%)', '13', 'n.a.', 'Total exports ₹493 cr vs ₹472 cr YoY: flat (Middle East war)'],
    ['Capacity utilisation H1 (%)', '77 / 64', 'n.a.', 'Cables / house wires; SS wire 91%'],
    ['Sanand monthly sales (₹ cr)', '~200', 'n.a.', 'Target ₹250-300 cr a month in Q3; EHV phase 2 by Mar-2027'],
    ['Inventory (₹ cr)', '3,604', '2,401 (Mar)', '₹600-700 cr at Sanand; to ~90 days of COGS by Mar-2027'],
    ['Cash / gross debt (₹ cr)', '698 / 285', '1,513 / 186 (Mar)', 'Acceptances ₹727 cr; capex H1 ₹402 cr'],
    ['EPC EBIT (₹ cr)', '(8)', '(5)', 'Being wound down; ~₹20 cr loss in FY27 (CFO)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.mosl],
};

const quotes = [
  ['Anil Gupta, CMD', 'Based on the strong demand in domestic and overseas markets, we are hopeful to grow in the current year by more than 25% and in next 3 to 4 years by 20% CAGR.', 'call'],
  ['Rajeev Gupta, ED Finance & CFO', 'Actually, there is no decline. When there was a last quarter call ... because of the valuation, inventory is high, because of that, the margin was looking like improving ... So if you combine for 2 quarters, it has averaged out.', 'call'],
  ['Rajeev Gupta, ED Finance & CFO', 'Because of the current year environment and competition in mind, the 11% EBITDA margin will be there.', 'call'],
  ['Rajeev Gupta, ED Finance & CFO', 'And we are guiding also for future once the Sanand get commissioned fully. So in the next year, another 0.5% margin will get improved.', 'call'],
  ['Rajeev Gupta, ED Finance & CFO', 'Working capital does not support more than 25% to 30% growth rate ... So whatever we will grow, we will grow in value terms.', 'call'],
  ['Rajeev Gupta, ED Finance & CFO', 'Almost more than INR 600 crores, INR 700 crores inventory increase only in the Sanand ... by the end of the year, it will get normalized to the earlier level.', 'call'],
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
    ['Cables & wires revenue growth (%)', [22, 20, 17], [28, 18, 17]],
    ['C&W segment EBIT margin (%)', [12.6, 12.4, 12.3], [11.7, 11.8, 12.0]],
    ['EPC revenue growth (%)', [-10, 0, 0], [-30, -50, 0]],
    ['EPC segment EBIT margin (%)', [3, 3.5, 3.5], [-5, 0, 0]],
    ['Capex (₹ cr)', [650, 700, 700], [650, 600, 600]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const ch = (i) => r1((F.pat[i] / old.pat[i] - 1) * 100);
const out = {
  symbol: 'KEI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-21', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Copper lifts sales 39%, margin gives back Q1. Estimates trimmed; the 16% fall makes it a BUY',
  verdict: `Revenue 15% ahead of our path, EBITDA and PAT 2% short as the margin fell 175 bp below it. We cut FY27-28E EPS by ${Math.abs(ch(0))}% / ${Math.abs(ch(1))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after the fall to ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: upgrade to ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +38.5% YoY and ~15% above our path: wires & cables +39.5% (domestic +45.8%, exports +7.3%), mostly metal prices. Management says FY27 volume growth will be nearer ~10% than the 16-17% guided in August, and keeps value guidance at 25%-plus.`,
    `EBITDA before other income ₹${n0(act.ebitda)} cr (10.0%, −240 bp QoQ, +10 bp YoY) vs our ₹${n0(est.ebitda)} cr; PAT ₹${n0(act.pat)} cr (+29% YoY) was ~1.5% below our path and ~1% below Motilal Oswal. The CFO blames Q1's inventory-valuation gain reversing; H1 EBITDA margin is 11.1%.`,
    'Guidance reset: ~11% EBITDA margin (including other income) for FY27, down from "11-12%", +50 bp in FY28 as Sanand fills. EPC is being closed (~₹20 cr loss in FY27). Working capital rose: inventory +₹1,200 cr in H1, cash down to ₹698 cr.',
    `What changed: we cut the cables EBIT margin by 30-90 bp and raise FY27E cables revenue growth to 28% (from 22%); EPS falls ${Math.abs(ch(0))}% / ${Math.abs(ch(1))}% in FY27/28E. The 29.5x Sep-28E P/E is kept. The rating moves because the price fell 16% in three sessions, not because the target rose.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms demand but weakens the margin leg of the thesis. Value growth of 39% came with no operating leverage: EBITDA before other income grew 40%, roughly with sales, and the 13.6% cables margin of Q1, which we had partly extrapolated, has proved to be an inventory gain. Management now anchors on ~11% EBITDA margin for FY27 (other income included), the low end of the range it gave in August.',
    `Revenue: with copper at record levels, KEI's working-capital ceiling ("not more than 25% to 30% growth") turns metal inflation into fewer tonnes, not more rupees. We raise FY27E revenue growth to ${r1((F.sales[0] / 11747 - 1) * 100)}% (H1 +31%) but cut FY28E cables growth to 18%: a high metal base, Sanand EHV only from Q2FY28. Export orders of ₹991 cr (~50% US) are the upside we do not yet model.`,
    'Balance sheet: inventory of ₹3,604 cr (₹2,401 cr in March) and cash of ₹698 cr make H2 cash generation the thing to watch; management expects inventory back to ~90 days of COGS by March 2027. Capex guidance is now ~₹600 cr a year (we had ₹700 cr in FY28-29E).',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (29.5x Sep-28E EPS, derived at initiation from KEI's own forward-P/E history and the cables peers' de-rating); only earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 23-Oct-2026 close of ₹${n0(M.price.last)}. The stock fell from ₹4,442 (19-Oct) to ₹4,230 on results day and ₹3,725 by 23-Oct (Screener), so the house rule now gives ${rating}. The DCF cross-check (₹${n0(dcf.value)}) remains far below the price: the market pays for growth well beyond our 15-year fade. Post-results broker targets: Motilal Oswal ₹5,180 (40x FY28E), PL Capital ₹5,961 (35x Sep-28E), both BUY.`,
    scen: [['Bear', SC.bear.tp, '20x: metal prices fall, house-wire price war, Sanand slow'], ['Base', V.tp, '29.5x Sep-28E'], ['Bull', SC.bull.tp, '32x: Sanand and exports ramp fast, cables margin back to ~13%']],
  },
  risks: [
    'Copper and aluminium: a sharp fall cuts reported growth and leaves high-cost inventory; a further rise caps volumes within KEI\'s working-capital limit.',
    'Competition in house wires and cables (UltraTech, Adani and others): price cuts would hit the dealer-channel margin.',
    'Working capital: inventory and receivables could stay high if Sanand ramps slowly, pushing KEI to borrow.',
    'Execution at Sanand: EHV phase 2 is due by March 2027; delays hold back mix and margin.',
    'Exports: Middle East disruption and US trade policy; the order book is ~50% US.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 21-Oct-2026 results and presentation, the 22-Oct-2026 earnings call, broker result notes of 22-23 Oct-2026, and the 23-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KEI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}%`);
