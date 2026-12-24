// Part 2 of the IKS Q2FY27 update: narrative, valuation and output. Run via node tools/authoring/IKS.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const { est, act, results, ops, quotes, estimates, SRC, M, V, SC, F, prev, DATE, r1, n0, RD } = require('./IKS.update-Q2FY27.js');
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pct = (a, b) => r1((a / b - 1) * 100);
const ep = estimates.rows[4];
const out = {
  symbol: 'IKS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'First TruBridge quarter lands on plan; legacy IKS grows 13%. Estimates nudged up, HOLD retained',
  verdict: `In line: revenue +${pct(act.rev, est.rev)}%, EBITDA ${pct(act.ebitda, est.ebitda)}% (margin ~90 bp light) against our path; PAT +${pct(act.pat, est.pat)}% on interest income and tax. FY27-29E EPS moves ${ep.neu.map((v, i) => `${pct(v, ep.old[i]) >= 0 ? '+' : ''}${pct(v, ep.old[i])}%`).join(' / ')}; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)}, ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+104% YoY, +78% QoQ) with 82 days of TruBridge: US$${act.usd} m = legacy IKS ~US$101 m (+13% YoY, our path US$${r1(est.legUsd)} m) and TruBridge ~US$68 m, exactly its US$75 m-a-quarter run-rate pro rata.`,
    `EBITDA ₹${n0(act.ebitda)} cr (27.7%; 28.8% before ESOP), in line with our ₹${n0(est.ebitda)} cr: legacy held ~34.5% after ~₹25 cr of deal costs, TruBridge at its ~US$68 m pre-synergy run-rate. PAT ₹${n0(act.pat)} cr (+20% YoY) beat our ₹${n0(est.pat)} cr on ₹23 cr of interest income and a 22.1% tax rate; finance cost ₹102 cr was above our ₹${n0(est.int)} cr.`,
    'Net debt ₹5,280 cr (~US$550 m), under 3x EBITDA; adjusted OCF ₹393 cr (~90% of EBITDA). The stock fell 5.7% on 6-Nov to ₹1,657 as the quarter showed what the deal costs below EBITDA.',
    'What changed: management now expects to keep legacy growth above the ~12% industry rate and sees synergy upside; against that, a ~4%-of-equity ESOP grant to the top 60-65 leaders is coming and interest runs at ~US$10 m a quarter. We raise legacy US$ growth by 1 pt a year, take interest and tax as guided and deduct a placeholder ESOP cost from FY28E; the 23x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter de-risks the initiation\'s two key assumptions. TruBridge came in exactly at the reset US$300 m run-rate with ~22-23% margins, and the legacy book did not lose momentum while management was absorbed by the integration (US$ growth +13% YoY, better than Q1\'s +12%; four new wins including a cross-sell into Augusta Health). Nothing yet on synergies in the numbers: they are a FY28-29 story.',
    `Estimates: FY27E revenue ₹${n0(F.sales[0])} cr (was ₹${n0(estimates.rows[0].old[0])} cr) on the Q2 beat and a slightly better hedged rupee; legacy US$ growth 13% / 12.5% in FY28-29E (was 12% / 11.5%). TruBridge stays flat at US$300 m in FY28E (CEO: no significant growth this year; the system-of-record book is to be kept flat) and +4% in FY29E. Margins: FY27E unchanged at ~29.3%; FY28-29E lower by ~55-60 bp because we deduct ₹50 / 60 cr for the ESOP grant (cost not yet disclosed) even as management talks of beating its synergy plan. Finance cost goes up ₹22-32 cr a year (US$10 m a quarter), offset by higher interest income and a 22.5-23.5% tax rate (was 23-24%).`,
    'Net effect: EPS within 1-2% of the initiation in every year, and the target barely moves. The ₹3,000 cr FY30 EBITDA "True North" needs ~15% growth in FY30 on our FY29E ₹2,600 cr; management repeated it and tied ~80% of the new ESOP to it. We stay at HOLD: the stock already discounts a smooth integration, and the debt, the ESOP dilution and a rural-hospital customer base under Medicaid pressure keep us from paying more than 23x.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 23x Sep-28E EPS, IKS's own forward-P/E median since mid-2025 cut by the IT/BPM peers' de-rating over the same window (set at initiation). Five weeks on, only the earnings change; nothing rolls forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 6-Nov-2026 close of ₹${n0(M.price.last)} (₹1,757 on 5-Nov before the results). The DCF (₹${n0(dcf.value)}) stays below the price: the stock needs the FY30 margin and deleveraging targets to be met.`,
    scen: [['Bear', SC.bear.tp, '20x: TruBridge base shrinks, AI price cuts, margin stalls ~29-30%'], ['Base', V.tp, '23x Sep-28E'], ['Bull', SC.bull.tp, '24.5x: legacy 14-15% growth, synergies early, mid-30s margin by FY29']],
  },
  risks: [
    'TruBridge customer attrition: rural and community hospitals face Medicaid cuts; the stabilisation year could run longer.',
    'Leverage: ~US$550 m of net debt at SOFR-linked rates; slower deleveraging or higher rates raise interest above ~US$10 m a quarter.',
    'ESOP grant of ~4% of equity: dilution and a non-cash charge not yet quantified (we assume ₹50-60 cr a year from FY28E).',
    'Client concentration in the legacy book and AI-led price deflation in coding and revenue-cycle work.',
    'Rupee: hedge gains and losses flow through revenue; a stronger rupee cuts reported growth and margin.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and investor presentation, the 6-Nov-2026 earnings call (held in the morning), results-day news and the 6-Nov closing price (Screener.in daily series). The call transcript was filed later; quotes are from the call.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`IKS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
