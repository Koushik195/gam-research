// Groww report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./GROWW.ctx');
const { F, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, mv, pem, pbm, HPE, HPB, peNow, pbNow, peSep, PR, drPe, BASE, OUT, shortName, rating, VAR, VAR2,
  buyBelow, sellAbove, ruleText, epsSep28, bvSep28, epsCagr, P, Q1, moslSep, multForBuy, price } = X;
const pb = mv('pb'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), BASE.includes(s) ? pc1(drPe[s]) : `${pc1(drPe[s])} (excluded)`, p.roe + '%']; };
const [list, jan] = VAR, noMove = VAR[11], angel = VAR[6], today = VAR2[0], moslE = VAR2[3], mosl38 = VAR2[2];

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/B', 'Cross-check', `Sep-28E book ₹${n2(bvSep28)} a share`, `${pbm.base}x (bull ${pbm.bull}x, bear ${pbm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(pb.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** P/B: Groww's own one-year-forward P/B since 12-May-2026 has a median of ${n1(HPB.med)}x (middle half ${n1(HPB.p25)}-${n1(HPB.p75)}x; ${n1(pbNow)}x now on FY28E book). With so short a history we apply no sector move (as for Nuvama), which gives ${pbm.base}x and ₹${n0(pb.value)}, ${pctv(pb.vsTarget)} against the target. The DCF gives ₹${n0(dc.value)} (${pctv(dc.vsTarget)}): it treats the growing MTF and credit books as working capital that absorbs cash, and a 15-year fade cannot capture a business still growing ~20% a year at a ${n1(V.ke)}% discount rate. Both are cross-checks, not weights; the DCF says the price already assumes many years of fast growth.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n1(epsSep28)}`, `From ${pem.base}x to MOSL's 38x adds ~₹${n0((38 - pem.base) * epsSep28)}`],
    ['MOSL\'s earnings instead of ours', `+${n0(moslE.tp - V.tp)}`, `MOSL's FY28E EPS ₹6.7 rolled to Sep-28E is ₹${n2(moslSep)}; ours ₹${n2(epsSep28)}. Target ₹${n0(moslE.tp)} (${moslE.rating})`],
    ['Window since listing', `+${n0(list.tp - V.tp)}`, `${list.mult}x: target ₹${n0(list.tp)} (${list.rating})`],
    ['Angel One\'s move alone', `−${n0(V.tp - angel.tp)}`, `${angel.mult}x: target ₹${n0(angel.tp)} (${angel.rating})`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research. Bull and bear move earnings as well as the multiple; the multiples alone are close because the window is short' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Value of operations', '{{dcf.ev|num}}'],
    ['Own net cash at Mar-27E (client money netted out)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Cost of equity ${n1(V.ke)}% (6.5% risk-free, beta 1.15, 6% premium). Revenue growth fades to 9% and EBITDA margin to 58% by year 15` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Broking and wealth peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs median since 12-May-26', 'ROE'], rows: [
    ['**Groww**', n0(PR.GROWW.mcapCr), n0(A.sales[b]), `${n1(A.ebitdaMargin[b])}%`, n1(PR.GROWW.pe), `${pc1(drPe.GROWW)} (not used)`, PR.GROWW.roe + '%'],
    ...BASE.map(peerRow), ...OUT.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. Trailing P/E ${n1(PR.GROWW.pe)}x is Screener's figure; elsewhere we quote ${n1(X.trailingPe)}x on our TTM EPS, ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: an excellent platform at a full price; HOLD at {{dcf.tp|inr}}, a BUY on a dip below ₹${n0(buyBelow)}`,
  blocks: [
    { callout: `**What you are buying:** India's largest broker by active clients (${P.nseShareJun26}% of NSE's), still gaining share, with a fast-growing MTF book (₹${n0(P.mtfBookQ1Cr)} cr) and young AMC, credit and wealth arms. EPS should grow ~${Math.round(epsCagr)}% a year FY26-29E on our numbers; ROE ${n0(A.roe[b])}% in FY26 with almost no debt.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS: about what the stock has traded at since May (${n1(HPE.p25)}-${n1(HPE.p75)}x), while its peers de-rated. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** if earnings beat again as in Q1 (MOSL's EPS gives ₹${n0(moslE.tp)}), or if the market pays its since-listing multiple (₹${n0(list.tp)}), it is a BUY; at MOSL's 38x it is ₹${n0(mosl38.tp)}. On the downside, today's multiple holds at ₹${n0(today.tp)}.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Trading stays at Q1FY27\'s pace', 'Medium', `Q1 broking ₹${n0(Q1.brokingCr)} cr; we assume ~₹1,100-1,200 cr a quarter`],
      ['MTF grows faster than ₹600-700 cr a quarter', 'Medium', `Book ₹${n0(P.mtfBookQ1Cr)} cr at Jun-2026 at ${P.mtfYield}%`],
      ['New products scale (US stocks, bonds, W)', 'Low-medium', 'Jefferies sees US stocks adding 5-9% to FY28 EPS (as reported)'],
      ['Margins expand further', 'Medium', `Platform EBITDA margin ${P.platformMarginQ1}% in Q1FY27 (company basis)`],
    ], source: 'Q1FY27 letter and call; press reports of broker notes; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['SEBI tightens retail derivatives again', 'Medium', `Derivatives were ${n0(Q1.mix.eqDeriv + Q1.mix.commodity)}% of Q1 total income; bear case {{scen.bear.tp|inr}}`],
      ['Volatility fades and trading slows', 'Medium', 'Broking flat or down; July turnover was already lower (MOSL)'],
      ['Share supply from the venture funds', 'High', '₹5,326 cr sold in May; the one-year lock-in on the remaining pre-IPO shares ends in November 2026'],
      ['Credit losses on personal loans or MTF', 'Low-medium', `Unsecured loans ₹${n0(P.unsecuredMar26Cr)} cr; FY26 impairment ₹${n0(X.FY26.impairment)} cr`],
      ['Regulatory action', 'Low-medium', 'Two SEBI settlements in 2025 (see governance); bank balances under lien'],
    ], source: 'Company filings; press reports; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}. A BUY at today's price needs ${n1(multForBuy)}x Sep-28E EPS.`,
      `**Biggest swing factors:** the window (since listing gives ₹${n0(list.tp)}), earnings against the street (MOSL's EPS gives ₹${n0(moslE.tp)}) and the November lock-in expiry.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'NSE active clients', v: `${P.nseShareJun26}%`, d: 'June 2026, #1' },
      { k: 'MTF book', v: `₹${n0(P.mtfBookQ1Cr)} cr`, d: `3.6x a year earlier` },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `median since 12-May ${n1(HPE.med)}x` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
