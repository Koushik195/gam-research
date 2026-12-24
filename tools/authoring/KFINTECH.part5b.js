// KFin Technologies (KFINTECH) report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./KFINTECH.ctx');
const { C, F, V, A, b, n0, n1, n2, pc, ASOF_TXT, sh, mv, pem, evm, HPE, HEV, evNow, peNow, peSep, PR, drPe, drEv, BASE, sectorEv, shortName, rating, VAR, VAR3,
  buyBelow, sellAbove, ruleText, Q1, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, evAfter, epsCagr, AS, liabPerShare } = X;
const pe = mv('pe'), ev = mv('ev'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const t = 1 - AS.taxRate[1] / 100;
const peerRows = ['KFINTECH', ...BASE].map(s => PR[s]);
const mPt = (F.sales[1] + F.sales[2]) / 200 * t * pem.base / sh; // one point of FY28-29E margin, per share
const yPt = AS.revenueBuild.dmf.revenue.slice(1).reduce((s, v) => s + v, 0) / 2 * 0.05 * t * pem.base / sh; // 5% lower MF yield

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + net cash ₹${n0(netSep28)} cr (after the Ascent liability)`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: KFin's own forward EV/EBITDA since Apr-2023 has a median of ${n1(HEV.med)}x (${n1(evNow)}x now); the peers moved ${pc(sectorEv)} over the same window (${BASE.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}), which gives ${n1(evAfter)}x → ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target: it deducts the ₹640 cr Ascent liability and stamp duty, which P/E does not see. The DCF gives only ₹${n0(V.intrinsicTp)}: on our cash flows today's price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%, so the market (and our P/E target) pays for growth beyond the 15 explicit years. The DCF is the weakest of the three for a business whose value rests on a long tail of AUM growth; we note it as the main valuation risk rather than ignore it.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `From ${pem.base}x to the ${n1(HPE.med)}x own median is worth ~₹${n0((HPE.med - pem.base) * perTurn)}`],
    ['Each 1 point of group EBITDA margin in FY28-29E', `~${n0(mPt)}`, `~₹${n1((F.sales[1] + F.sales[2]) / 200)} cr of Sep-28E EBITDA, after tax, at ${pem.base}x`],
    ['MF fee yield 5% lower in FY28-29E', `−${n0(yPt)}`, 'Roughly the effect of a large AMC renewal at a deeper discount; revenue falls straight to profit'],
    ['Deduct the Ascent liability', `−${n0(liabPerShare)}`, `₹640 cr (₹619 cr for the 49% plus ₹21 cr stamp duty); target ₹${n0(VAR3[3].tp)}`],
    ['MOSL\'s earnings instead of ours', `${pctv((VAR3[0].tp / V.tp - 1) * 100)} (₹${n0(VAR3[0].tp)})`, `MOSL's FY28E EPS of ₹29.3 rolled to Sep-28E is ₹${n1(X.moslSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `Revenue growth +3 points a year and EBITDA margin +1.5 points (management's 40% by end-FY27 reached early; Ascent at double digits; the AMC renewal is mild), ${pem.bull}x Sep-28E (the 75th percentile of its own history).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `Revenue growth −5 points a year and margin −2.5 points (a deeper yield cut at renewal, weak markets, Ascent stuck near break-even), ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash at Mar-27E (after the Ascent liability and stamp duty)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Almost no debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 0.9, 6% premium) is the discount rate; growth fades to 9% and margin to 40% by year 15, ${V.terminalGrowth}% after` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'P/E vs median since Apr-23', 'ROE'], rows: peerRows.map(p => [p.symbol === 'KFINTECH' ? '**KFin Technologies**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), n1(p.pe), p.symbol === 'KFINTECH' ? `${pc(drPe.KFINTECH)} (not used)` : pc(drPe[p.symbol]), p.roe + '%']), source: `Screener.in, NSE closes on ${ASOF_TXT}. KFin's trailing P/E ${n1(PR.KFINTECH.pe)}x is on Screener's TTM EPS; elsewhere we quote ${n1(peNow)}x on our FY28E and ${n1(peSep)}x on Sep-28E. AMC EBITDA margins are on Screener's operating profit. ROE here is Screener's; in the moat table we quote the model's FY26 ROE` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a durable registrar at a below-history multiple, with earnings that still have to recover',
  blocks: [
    { callout: `**What you are buying:** one of India's two mutual-fund registrars (${C.profile.mfShareQ1}% of AUM serviced), a large issuer registry, and a fast-growing international and alternatives business that is now ${C.profile.nonMfShareQ1}% of revenue with Ascent. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E on our numbers, slower in FY27E.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, below its own ${n1(HPE.med)}x median since Apr-2023. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** the rule leans on the AMCs' re-rating; against CDSL and CAMS alone the answer is a HOLD (₹${n0(VAR[5].tp)}); our DCF is below the price; and the yield could fall faster at the large renewal.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Margin back to ~40% in FY27 as guided', 'Medium', `Q2-Q4FY27 margin after Q1's ${Q1.ebitdaMargin}%; the cost programme from Q2FY27`],
      ['Ascent reaches double-digit margins quickly', 'Medium', `Ascent EBITDA margin (~${Q1.ascentEbitdaMargin}% in Q1FY27)`],
      ['A strong IPO year', 'Medium', 'Issuer revenue; the named pipeline (PhonePe, Zepto, Jio, Manipal Health, Razorpay)'],
      ['Non-market revenue scales', 'Low-medium', 'Value-added services and platform deals (~₹40 cr signed in Q1FY27)'],
    ], source: 'Q1FY27 deck and call; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Deeper fee cut at the large AMC renewal', 'Medium', `A 5% lower MF yield in FY28-29E costs ~₹${n0(yPt)} a share; bear case {{scen.bear.tp|inr}}`],
      ['Weak markets: lower AUM, fewer IPOs and corporate actions', 'Medium', 'Revenue is mostly linked to AUM and market activity'],
      ['Ascent disappoints, or does well and costs more', 'Medium', `The 49% is priced on Ascent's EBITDA; the liability (₹619 cr) moves through equity, not profit`],
      ['Client concentration', 'Low-medium', `Top two customers ${C.fy26.topTwoShare}% of FY26 revenue`],
      ['A cyber or operational failure at a registrar', 'Low', 'Regulatory action can be severe; KFin holds the records of millions of investors'],
      ['General Atlantic sells its remaining ~13%', 'High', 'Supply overhang; the Aug-2026 block had a floor ~3% below the previous close'],
    ], source: 'AR FY26; company calls; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**What we underwrite:** the own median with no sector move (₹${n0(VAR.at(-1).tp)}). **Biggest swing factors:** the multiple (~₹${n0(perTurn)} a share a turn), the MF yield at renewal, and the margin recovery.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Share of MF AUM serviced', v: `${C.profile.mfShareQ1}%`, d: 'Q1FY27; CAMS has most of the rest' },
      { k: 'MF fee yield', v: `${C.profile.mfYieldBps.Q1FY27} bps`, d: `${C.profile.mfYieldBps.FY25} bps in FY25` },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `median ${n1(HPE.med)}x since Apr-23` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year; slow in FY27E' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
