// LT Foods report, part 5b: scenarios, DCF detail and peers (appended to the valuation chapter), and risks & honest summary.
const X = require('./LTFOODS.ctx2');
const { vsCmp } = require('./LTFOODS.part5');
const { F, SC, AS, A, b, n0, n1, n2, price, mv, HB, MULT, EVM, epsSep, val, perTurn, SENS, SET_PE, divYield, rating, ruleText, buyBelow, sellAbove, keV, peFY26, peFY27, peFY28, peSep28, evFY28, fwdNowVsMed, medTp, SEGF, SHARES, C, P, shortName, WIN, HW, WMOVE, streetAtOurs, nd26, invValue = 2561 } = X;

const DV = X.M.forecast.dcf, dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = keV; while (impliedKe > 7 && dcfAt(impliedKe, 5.5) < price) impliedKe -= 0.1;
const reaches = dcfAt(impliedKe, 5.5) >= price;
const tax1 = 1 - AS.taxRate[1] / 100, bsrHit = SEGF.bsr.revenue[1] * 0.01, epsHit = bsrHit * tax1 / SHARES; // 1pp of basmati margin, FY28E
const PT = ['LTFOODS', 'KRBL', 'AWL', 'PATANJALI', 'TATACONSUM', 'BRITANNIA', 'MARICO', 'ITC', 'HINDUNILVR'];

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Basmati +2pp growth and +0.5pp margin, organic +2pp and +1.5pp, RTH +3pp and +2pp: FY28E EPS ₹${n1(SC.bull.eps[1])}; ${MULT.bull}x (75th percentile × factor). Even the bull case sits ${vsCmp(SC.bull.tp).replace('−', '')} below the price, because the five-year multiple is the anchor.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n2(epsSep)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Basmati −3pp growth and −1pp margin, organic −4pp and −2pp, RTH −5pp and −3pp: FY28E EPS ₹${n1(SC.bear.eps[1])}; ${MULT.bear}x (25th percentile × factor, the FY23-24 forward multiples). At the base ${MULT.base}x the bear EPS would be worth ~₹${n0(Math.round(MULT.base * (SC.bear.eps[1] + SC.bear.eps[2]) / 2 / 10) * 10)}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt at Mar-27 (borrowings incl. leases less cash, bank balances and investments)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Discount rate (rf 6.5% + 0.92 × 6%): blended cost of capital', '{{dcf.ke|pct}}'],
    ['Memo: working capital', '~35% of revenue throughout: every ₹100 of growth ties up ~₹35 of stock and receivables'],
    ['Memo: insurance decree', `₹${n0(C.insurance.received)} cr held against a bank guarantee, ₹${n0(C.insurance.assetCarried)} cr claim asset: no value taken`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At ${n1(keV)}% LT Foods' cash flows are worth ~₹${n0(mv('dcf').value)} a share; ${reaches ? `the share price implies a discount rate of about ${n1(impliedKe)}% with 5.5% terminal growth` : 'even at 7% the DCF does not reach the share price'}. The arithmetic: ~₹1,600-1,800 cr of EBITDA becomes ~₹1,000 cr after tax and depreciation, capex takes ~₹300 cr and working capital ~₹450-550 cr a year at 10-14% growth, so free cash flow is ~₹250-500 cr a year, a 2-4% yield on today's market value. The DCF sits between the multiple-based values and the price.` },
  { exhibit: { type: 'table', title: `Peers at the ${X.ASOF_TXT} close (trailing multiples; last full year)`, head: ['Company', 'Price (₹)', 'Market value (₹ cr)', 'P/E (x)', 'EV/EBITDA (x)', 'Revenue (₹ cr)', 'EBITDA margin', 'ROE'], rows: PT.map(s => { const p = P[s]; const r = [s === 'LTFOODS' ? '**LT Foods**' : shortName(s), n0(p.price), n0(p.mcapCr), n1(p.pe), n1(p.evEbitda), `${n0(p.revenue)} (${p.fy})`, `${n1(p.ebitdaMargin)}%`, `${n1(p.roe)}%`]; return s === 'LTFOODS' ? { hl: true, cells: r } : r; }), source: 'Screener.in via asof-peers.js at the NSE close; Patanjali Foods on the Screener file in the repo' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good rice franchise priced as a consumer brand at ${n1(peFY28)}x FY28E; the five-year rule says ${rating}, and even the post-break windows give less than today's price on our earnings`,
  blocks: [
    { callout: `**What you are buying:** the #1 basmati brand in North America (Royal), the #2 in India (Daawat), the #1 US jasmine brand (Golden Star) and a growing UK business; ~2,600 t a day of milling and a year's rice in stock; an organic-ingredients arm being rebuilt and a small ready-meals business. EBITDA of ₹{{F.ebitda.0|num}}-{{F.ebitda.2|num}} cr and EPS of ₹{{F.eps.0|n1}}-{{F.eps.2|n1}} over FY27-29E (~17% a year), ~20% returns on capital, net debt of ~0.5-0.8x EBITDA, a family that owns 51%.` },
    { callout: `**What you are paying:** ₹${price} is ${n1(peFY26)}x FY26 EPS, ${n1(peFY27)}x FY27E and ${n1(peFY28)}x FY28E, and ${n1(evFY28)}x FY28E EBITDA. That is ${Math.round(fwdNowVsMed)}% above the stock's ${n1(HB.med)}x five-year forward median while the FMCG set trades ${Math.abs(SET_PE)}% below its own. The market now prices LT Foods on its post-2024 multiple (~18-19x forward) and the street's ~30% EPS growth; on our ~17% growth and a five-year anchor, the value is {{dcf.tp|inr}}. The dividend yield is ${n1(divYield)}%.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EPS tracks the street (₹29-31 in FY28E): basmati margin back at 13-14% and organic in double digits', 'Low-medium', 'Quarterly segment margins; gross margin after the shipment-term change'],
      ['The 2026 crop passes through without a margin dip', 'Medium', 'Q3-Q4FY27 basmati margin; paddy prices after the harvest'],
      ['Gulf freight normalises and the Middle East turns profitable', 'Low-medium', 'Freight rates; ME & rest-of-world growth and margin'],
      ['Working capital keeps falling (inventory days 187 at Jun-26)', 'Medium', 'Half-year balance sheet; finance cost'],
      ['The house adopts a post-break window for re-rated stocks', 'Open', `Since Apr-2024: ${SENS.apr24}x → ~₹${n0(val(SENS.apr24))}; last 12 months ${SENS.ltm}x → ~₹${n0(val(SENS.ltm))}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Dearer paddy squeezes the basmati margin (FY28E)', 'Medium', `−1pp of basmati margin ≈ ₹${n0(bsrHit)} cr of FY28E EBITDA, ₹${n1(epsHit)} of EPS (~${Math.round(epsHit / F.eps[1] * 100)}%), ~₹${n0(MULT.base * epsHit)} a share at ${MULT.base}x`],
      ['US tariffs rise again or refunds are clawed back', 'Medium', 'North America is ~half of revenue; pass-through dents volume and margin %'],
      ['Gulf war and freight persist', 'Medium', 'Europe and Middle East margins stay negative (Q1FY27)'],
      ['A basmati price fall forces inventory write-downs', 'Low-medium', `~₹${n0(invValue)} cr of rice and paddy in stock at Jun-26 at ₹56 and ₹38 a kilo`],
      ['The insurer wins the High Court appeal', 'Low-medium', `Repay ₹${n0(C.insurance.received)} cr from deposits; write off the ₹${n0(C.insurance.assetCarried)} cr asset (~₹${n1(C.insurance.assetCarried * tax1 / SHARES)} a share after tax); lose ~₹18 cr of interest`],
      ['Competition in India (Fortune/Kohinoor) or a weak organic recovery', 'Medium', 'Bear case: EPS ₹{{scen.bear.eps.1|n1}} in FY28E, {{scen.bear.tp|inr}}'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (15% upside to our target), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple window.** The five-year median (${n1(HB.med)}x) mixes ~6x years with ~19x years. On the post-break window since Apr-2024 (${n1(HW.apr24.med)}x × the set's same-window move ${X.pc1(WMOVE.apr24)} = ${SENS.apr24}x) the value is ~₹${n0(val(SENS.apr24))}; on the street's 17x and our EPS ~₹${n0(val(17))}. Each 1x is ~₹${n0(perTurn)} a share.`,
      `**Second swing factor: earnings.** Our FY28E EPS (₹{{F.eps.1|n1}}) is 16-19% below the street's ₹29.5-30.6; the gap is other income, interest and margin.`,
      '**Position:** the rule says SELL and we publish it, with the flag that the base multiple rests on a period when LT Foods was valued as a commodity exporter. Holders should weigh the post-break values (~₹350-380), all still below the price on our earnings: the stock already discounts a margin recovery we do not model.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Basmati EBITDA margin', v: '~13%', d: 'Q1FY27; 12.3% in FY26; guided 13-14% ±1%' },
      { k: 'Royal share of US basmati imports', v: '60%+', d: 'Golden Star #1 in jasmine' },
      { k: 'Working capital', v: '170 days', d: 'Jun-26 (195 a year earlier); ~35% of revenue' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `five-year median ${n1(HB.med)}x; since Apr-2024 ${n1(HW.apr24.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
