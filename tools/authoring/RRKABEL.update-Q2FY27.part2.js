// Part 2 of the R R Kabel Q2FY27 update: narrative, valuation, output. Run via RRKABEL.update-Q2FY27.js.
const fs = require('fs');
const path = require('path');
const { act, est, estimates, SRC, results, ops, quotes, prev, F, V, SC, M, DATE, r1, n0, oe, ne } = require('./RRKABEL.update-Q2FY27.js');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RRKABEL', 'research');
const pc = (a, b) => Math.round((a / b - 1) * 1000) / 10;
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => pc(v, oe[i]));
const out = {
  symbol: 'RRKABEL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Metal prices carry revenue; volume guidance cut to 14-15%. Target broadly unchanged, the price has fallen: HOLD',
  verdict: `Revenue beat our path by ${pc(act.rev, est.rev)}% on copper prices; EBITDA ${pc(act.ebitda, est.ebitda)}% above, PAT in line. Volume is the problem: high single digits in Q2 and a guidance cut. FY27E EPS +${epsChg[0]}%, FY28-29E unchanged; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock is down 18% since initiation; at ₹${n0(M.price.last)} upside is ${Math.round(V.upside)}%: HOLD (was SELL).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+52% YoY, +4% QoQ), ${pc(act.rev, est.rev)}% above our path; W&C +53% YoY, FMEG +42%. But W&C volume grew only high single digits (wires faster than cables; Q1: ~17%): the rest is metal prices.`,
    'Margins held, not more: W&C segment EBIT 9.4% (Q1 9.9%, a year ago 9.2%) and gross margin 17.9% (-100 bp YoY) on mix and high metal costs. FMEG lost ₹12 cr (-4.5%) after Q1 breakeven; management keeps the full-year breakeven goal.',
    `PAT ₹${n0(act.pat)} cr (+55% YoY, -12% QoQ: Q1 had a ₹14 cr exceptional gain and ₹33 cr of other income), in line with our ₹${n0(est.pat)} cr. Finance cost doubled YoY to ₹33 cr as borrowings rose to ₹473 cr with metal-linked working capital.`,
    'What changed: FY27 W&C volume guidance cut to ~14-15% (from 16-18%) and no FY28 volume view. We raise FY27E revenue on price (+5%), trim FY28-29E W&C margins by 20 bp and lift interest; EPS barely moves. Same 24x Sep-28E P/E; the rating moves only because the price fell.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the two halves of our initiation case. Reported growth is strong because copper is expensive: W&C value +53% on high-single-digit volume. Underneath, volume is slowing just as UltraTech\'s Ultravolt starts selling house wires (production from September), and management cut FY27 volume guidance by 2-3 points while declining to give an FY28 view. Exports (~32% of revenue, led by cables) are the bright spot.',
    `Margins are holding at guidance (W&C 9.6% in H1 vs ~9.5% guided) but not running ahead: gross margin is down 100 bp YoY and FMEG slipped back into loss in a seasonally weak quarter. We keep FY27E W&C margin at 9.6% and trim FY28-29E to 9.8% / 10.0% (was 10.0% / 10.2%), below the 10.5% FY28 target. FY27E W&C growth goes to +39% (H2 +28%: volume ~16%, price ~10%), FY28E to +14% (was +16%); FMEG FY27E +25% (was +20%).`,
    `Below EBITDA, working capital costs more: interest ₹128 cr in FY27E (was ₹105 cr), ₹135 cr after. Capex rises to ₹750 cr in FY27E (₹550-600 cr plan, plus land for a new plant and the UM Cables payout). Net: FY27E EPS ₹${r1(ne[0])} (+${epsChg[0]}%), FY28E ₹${r1(ne[1])} (${epsChg[1]}%), FY29E ₹${r1(ne[2])} (${epsChg[2]}%).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (24x Sep-28E EPS, derived at initiation from R R Kabel's own forward P/E since listing and the cables and electricals peers' move) and roll nothing forward: one month on, the quarter does not change the evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 30-Oct-2026 close of ₹${n0(M.price.last)}: HOLD. The stock fell from ₹2,233 before the results (28-Oct) and is 18% below our initiation price. The street is far higher: PL Capital ₹2,735 (30x Sep-28E, upgraded to BUY) and Choice ₹2,870 (DCF, 36x FY28-29E); our target sits below both.`,
    scen: [['Bear', SC.bear.tp, '18x: price war in house wires, metal prices fall, W&C margin back to ~8.5%, FMEG losses'], ['Base', V.tp, '24x Sep-28E'], ['Bull', SC.bull.tp, '27.5x: 18%+ volume as cable capacity comes on, W&C margin beats 10.5%, FMEG 4-5%']],
  },
  risks: [
    'Upside: volume recovers to the high teens in H2 (Q3FY26 base saw ~30% volume growth) and margins reach the 10.5% FY28 guidance; the street\'s 30-36x multiples prevail.',
    'Competition in house wires (~73% of W&C) from UltraTech and others intensifies; price cuts hit the 11-12% domestic wire margin.',
    'Copper and aluminium: a fall cuts reported growth and can cause inventory losses; a rise lifts working capital and interest.',
    'Exports (~30% of revenue; Europe and Middle East): disruption, tariffs or rupee strength.',
    'Execution of a heavier capex plan (₹750 cr in FY27E plus a new plant) and the FMEG breakeven, already missed once.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 28-Oct-2026 results and investor presentation, the 29-Oct-2026 earnings call, broker notes of 29-30 Oct-2026, and the 30-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RRKABEL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}; EPS chg ${epsChg}`);
