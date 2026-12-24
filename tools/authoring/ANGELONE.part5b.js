// Angel One report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./ANGELONE.ctx');
const { F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, pbm, FM, FMB, HPB, peNow, pbNow, peSep, PR, drPe, drPb, BASE, OUT, sectorPb, pbAfter, shortName, rating, VAR, VAR2, VAR3, UW,
  buyBelow, sellAbove, ruleText, perTurn, epsSep28, bvSep28, epsCagr, P, Q1, moslSep } = X;
const pb = mv('pb'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), BASE.includes(s) ? pc(drPe[s]) : `${pc(drPe[s])} (excluded)`, p.roe + '%']; };
const [brk, l12] = UW, mkt = VAR2[0], noMove = VAR[8], capm = VAR[5];

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/B', 'Cross-check', `Sep-28E book ₹${n2(bvSep28)} a share`, `${pbm.base}x (bull ${pbm.bull}x, bear ${pbm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(pb.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow after finance cost, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** P/B: Angel One's own one-year-forward P/B has a median of ${n1(FMB.median)}x since Apr-2021 (middle half ${n1(HPB.p25)}-${n1(HPB.p75)}x; ${n1(pbNow)}x now on FY28E book); the same four peers' P/B moved a median ${pc(sectorPb)} (${BASE.map(s => `${shortName(s)} ${pc(drPb[s])}`).join(', ')}), which gives ${n1(pbAfter)}x → ${pbm.base}x and ₹${n0(pb.value)}, ${pctv(pb.vsTarget)} against the target: the same peers, so it supports the arithmetic, not the judgement. The DCF gives ₹${n0(dc.value)} (${pctv(dc.vsTarget)}): it discounts free cash flow after finance cost at ${n1(V.ke)}% and treats the growing funding book as working capital, so it is lower than the P/E value. Both are cross-checks, not weights.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `From ${pem.base}x to MOSL's 24x adds ~₹${n0((24 - pem.base) * perTurn)}`],
    ['Orders at Q1FY27\'s 6.8 mn a day', `+${n0(VAR3[1].tp - V.tp)}`, `Target ₹${n0(VAR3[1].tp)}`],
    ['F&O broking 20% lower in FY28-29E', `−${n0(V.tp - VAR3[2].tp)}`, `Target ₹${n0(VAR3[2].tp)} (HOLD)`],
    ['MOSL\'s earnings instead of ours', `${pctv((VAR3[0].tp / V.tp - 1) * 100)} (₹${n0(VAR3[0].tp)})`, `MOSL's FY28E EPS ₹17.6 rolled to Sep-28E is ₹${n1(moslSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow (after finance cost)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Value of operations', '{{dcf.ev|num}}'],
    ['Own net cash at Mar-27E (client money and borrowings netted out)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Finance cost is an operating cost for a lender, so cash flow is after it and the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 1.1, 6% premium) is the discount rate. Revenue growth fades to 8% and EBITDA margin to 42% by year 15` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Broking and wealth peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs five-year median', 'ROE'], rows: [
    ['**Angel One**', n0(PR.ANGELONE.mcapCr), n0(A.sales[b]), `${n1(A.ebitdaMargin[b])}%`, n1(PR.ANGELONE.pe), `${pc(drPe.ANGELONE)} (not used)`, PR.ANGELONE.roe + '%'],
    ...BASE.map(peerRow), ...OUT.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. Groww listed in Nov-2025, so its "five-year median" covers under a year. Trailing P/E ${n1(PR.ANGELONE.pe)}x is Screener's figure; elsewhere we quote ${n1(X.trailingPe)}x on our TTM EPS, ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good franchise at a fair price; BUY at {{dcf.tp|inr}}, but a HOLD is one peer-set choice away`,
  blocks: [
    { callout: `**What you are buying:** one of India's largest retail brokers (${P.clientsAug26Mn} mn clients, ${P.msOverall}% of retail turnover) with a fast-growing client funding book (₹${n0(P.fundBookAvgAug26)} cr in August) and young wealth and AMC arms. EPS should grow ~${Math.round(epsCagr)}% a year FY26-29E from a base cut by SEBI's F&O rules; ROE ${n0(A.roe[b])}% in FY26.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, under its own ${n1(FM.median)}x median since Apr-2021 and under the street's 20-24x. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** if the market keeps paying today's ${mkt.mult}x, the value is ₹${n0(mkt.tp)} (${mkt.rating}); on the capital-market infrastructure peers, which de-rated, it is ₹${n0(capm.tp)} (${capm.rating}); with no sector move, ₹${n0(noMove.tp)} (${noMove.rating}). Orders that stay at August's ${P.adoAug26Mn} mn a day would cut our EPS further.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Orders recover to Q1FY27\'s pace', 'Medium', `Monthly average daily orders against ${P.adoQ1Mn} mn (Q1) and ${P.adoAug26Mn} mn (August); target ₹${n0(VAR3[1].tp)} at Q1's rate`],
      ['The funding book keeps compounding', 'Medium-high', `Average book ₹${n0(P.fundBookAvgAug26)} cr in August, +40% YoY`],
      ['Wealth and AMC scale faster', 'Low-medium', `Ionic AUM ₹${n0(P.wealthAumCr)} cr; management sees breakeven visibility in 3-4 years`],
      ['Cost discipline holds', 'Medium', `Normalised EBDAT margin ${Q1.ebdatNormMarginCo}% in Q1FY27 (company basis)`],
    ], source: 'Q1FY27 deck and call; business updates; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['SEBI tightens retail F&O again', 'Medium', `F&O is ~75% of broking; 20% less F&O broking gives ₹${n0(VAR3[2].tp)} (HOLD)`],
      ['Orders stay at August\'s level', 'Medium', 'Broking flat or down in FY27-28E; bear case {{scen.bear.tp|inr}}'],
      ['Market fall hits the funding book', 'Low-medium', 'Margin calls shrink the book and interest income; collateral losses possible'],
      ['Competition on price', 'Medium', 'Groww and Zerodha compete on price; a fee cut would hit revenue per order'],
      ['Further regulatory action on sub-broker supervision', 'Low-medium', 'Two SEBI actions in 2025-26 (see governance); penalties have been small'],
    ], source: 'Company filings; SEBI orders; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**Post-break windows (flagged):** since Dec-2024 ₹${n0(brk.tp)}, last 12 months ₹${n0(l12.tp)}; both BUY. **Biggest swing factors:** the peer set and the monthly order data (~₹${n0(perTurn)} a share a turn of multiple).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Clients', v: `${n1(P.clientsAug26Mn)} mn`, d: 'August 2026' },
      { k: 'Funding book', v: `₹${n0(P.fundBookAvgAug26)} cr`, d: 'August average, +40% YoY' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `median since Apr-2021 ${n1(FM.median)}x` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
