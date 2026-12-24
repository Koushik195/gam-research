// Text half of the MFSL Q2FY27 results update (called by MFSL.update-Q2FY27.js; not run on its own).
module.exports = function write(X) {
  const { fs, path, RD, SYM, DATE, M, V, SC, A, prev, r1, n0, act, est, results, ops, quotes, estimates, chE, SRC, sh } = X;
  const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
  const P = A.valuation.parts, ps = v => Math.round(v / sh), px = M.price.last;
  const sp = v => (v < 0 ? `(${Math.abs(r1(v)).toFixed(1)}%)` : `+${r1(v).toFixed(1)}%`);
  const out = {
    symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: px, priceDate: M.price.lastDate,
    rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
    prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
    title: 'Margin beats, volume and EV a shade light; target ₹1,200 nearly unchanged, the stock fell to it: HOLD from SELL',
    verdict: `Mixed: VNB ₹${n0(act.vnb)} cr was in line with our path, as a 27.0% margin (our 25.5%) made up for APE growth of 8% (our 15%); EV ₹${n0(act.ev)} cr was 0.6% below our path on rate-driven variances. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); the stock has fallen 11% since our initiation to ₹${n0(px)}, ${Math.round(upside)}% from target: HOLD (from SELL).`,
    takeaways: [
      `APE ₹${n0(act.ape)} cr, +8% YoY (H1 +11%), well short of our 15% path: Axis Bank +4% (ULIP demand hit by market volatility; a delayed protection relaunch), proprietary +9% on a high base, other partners +19%. Annuity APE +130% on the new Smart RISE product, pure protection +31%.`,
      `VNB ₹${n0(act.vnb)} cr (+15%), margin 27.0% (25.5% a year ago, 23.2% in Q1): mix (annuity, protection) and cost control more than offset GST. Management now leans to the top of its 25-26% margin range for FY27. The Q1 yield-curve gain we flagged did not reverse.`,
      `EV ₹${n0(act.ev)} cr (+17% YoY, +3.4% QoQ), 0.6% below our 17%-a-year path: H1 operating RoEV 17.3%, but −₹216 cr of non-operating variance from rates. Solvency 197% after ₹686 cr of sub-debt. Consolidated profit after minorities ₹${n0(act.pat)} cr (our ₹${n0(est.pat)} cr).`,
      'New risk: IRDAI\'s consultation paper on expense-of-management (EOM) limits and commission caps. Management says it can move from ~25% EOM to 15% and then 12.5% through commission realignment and ~7 pt of cost cuts over 2.5 years; we treat this as an unresolved overhang, not yet in numbers.',
    ],
    results, ops, quotes,
    view: [
      'Our SELL rested on valuation, not the franchise: at ₹1,373 MFSL traded above the listed insurers\' P/EV, a premium we did not expect to last. The quarter does not change the franchise view (margin better, growth weaker than we assumed, EV on track before rate variances). What changed is the price: MFSL fell 11% from the 30-Sep close (₹1,373) to ₹1,225 on 28-Oct, while HDFC Life and SBI Life fell 1-5% over a similar window (weekly closes), so most of the premium we called unsustainable has gone and the stock now sits at our sum of the parts.',
      `Estimates: consolidated revenue growth for FY27E goes to 15% (H1 +17%) from 12%; FY28-29E stay at 14% and the 1.1% operating margin is unchanged (H1 1.1%), so EPS rises ${sp(chE[0])} / ${sp(chE[1])} / ${sp(chE[2])} for FY27-29E. Reported profit still does not drive the target.`,
      'Value: we rebase on the reported Sep-26 EV and roll it to Jun-27E at the unchanged 17% (H1 operating RoEV 17.3%, VNB margin guided up, APE guided to accelerate in H2 against the EOM overhang). Jun-27E EV falls 0.6% to ₹35,366 cr, so the target eases ₹10 to ₹1,200.',
    ],
    valuation: {
      rows: [
        ['Axis Max Life, 80.01% at peer P/EV', P[0].metricLabel, ps(P[0].adj.base)],
        ['Holding-company cash', P[1].metricLabel, ps(P[1].adj.base)],
        ['Less: holding-company discount (14%)', P[2].metricLabel, ps(P[2].adj.base)],
      ],
      text: `We keep the method (sum of the parts on Axis Max Life's embedded value), the peers' 1.71x median P/EV of 30-Sep-2026 and MFSL's own 14% median holding-company discount: four weeks on, only the EV base changes. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% from the 28-Oct-2026 close of ₹${n0(px)} (Screener daily series): HOLD under the house rule (−5% to +15%). The only post-results broker target we found, PL Capital's ₹2,025 (BUY, 1.6x FY29E P/EV, 28-Oct-2026), values the stake on a year-later EV, at a higher multiple and with a lower holding-company discount; we are well below it.`,
      scen: [['Bear', SC.bear.tp, 'Discount back to 25%, its Jun-2021 to Sep-2024 median'], ['Base', V.tp, '1.71x Jun-27E EV, 14% discount'], ['Bull', SC.bull.tp, 'MFSL keeps a 14% premium to look-through value (merger closes the gap)']],
    },
    risks: [
      'Up: the planned merger into Axis Max Life removes the holding-company discount; H2 APE acceleration with margins near 26%; peers re-rate.',
      'Down: final EOM / commission caps hit growth or margins harder than management expects; the transition squeezes bank-channel economics.',
      'Axis Bank channel growth stays in single digits (+4% in Q2); ULIP demand stays weak if equity markets stay volatile.',
      'Rates: market-consistent EV moves straight with the yield curve (−₹216 cr of variance in H1); non-par margins could reverse.',
      'Further Axis Bank capital into Axis Max Life dilutes MFSL below 80%.',
    ],
    estimates,
    asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results and investor release, the 28-Oct-2026 earnings call, PL Capital\'s result note of 28-Oct-2026, and the 28-Oct closing price (Screener.in daily series). Quotes are from the call as held.',
    sources: Object.values(SRC),
  };
  fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
  fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
  console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est VNB ${Math.round(est.vnb)} vs act ${act.vnb}; EPS chg ${chE.map(r1).join('/')}`);
};
