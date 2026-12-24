// MOFSL report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./MOTILALOFS.ctx');
const { V, A, b, n0, n1, n2, pc, ASOF_TXT, PR, drPe, BASE, AMC, CAPM, shortName, rating, VAR, VAR2, buyBelow, sellAbove, ruleText, MULT, opSep, sh, epsSep28, coreEpsSep28, FM, HPE, HPE24, peSepNow, medAll, price, opCagr, Q1, trBookTarget, hfcBookSep } = X;
const M = MULT.op, PE = MULT.pe, perTurn = opSep / sh;
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const mv = k => V.blend.methods.find(m => m.key === k);
const pe = mv('pe'), dc = mv('dcf');
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc(drPe[s]) + (BASE.includes(s) ? '' : ' (sensitivity)'), p.roe + '%']; };
const w24 = VAR[0], l12 = VAR[1], mkt = VAR2[7], tnw = VAR2[4];

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**Sum of the parts**', '**Target**', `Sep-28E operating PAT ex-HFC ₹${n0(opSep)} cr; HFC and treasury on book`, `${M.base}x (bull ${M.bull}x, bear ${M.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/E on reported EPS', 'Cross-check', `Sep-28E EPS ₹${n2(epsSep28)} (incl. 8% treasury return)`, `${PE.base}x (bull ${PE.bull}x, bear ${PE.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(pe.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check (distorted)', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, 'cash flow on Screener basis, incl. the treasury return', '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** Reported P/E: MOFSL's own one-year-forward reported P/E since Apr-2021 has a median of ${n1(FM.median)}x (every fifth week; no trough year excluded); with the same +${Math.round(X.sectorPe)}% move that is ${PE.base}x on Sep-28E EPS of ₹${n2(epsSep28)}, ₹${n0(pe.value)} (${pctv(pe.vsTarget)}). It is higher than the sum of the parts because reported history includes years when the market priced the treasury at well below book. DCF (₹${n0(dc.value)}, ${pctv(dc.vsTarget)}): its free cash flow is on Screener's basis, so it includes our 8% treasury return as if it were operating cash, and it grows at a 9% fade for 15 years; net cash after borrowings is small (₹${n0(V.netCash)} cr) because borrowings fund margin and housing loans; ${n0(V.tvShare)}% of its value is terminal. We show it but do not lean on it. Both cross-checks are above the target, as is the street; only the rule's own-history multiple puts the target below the price.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E operating PAT ex-HFC', `~${n0(perTurn)}`, `${M.base}x → ${w24.mult}x (the post-2024 window) adds ~₹${n0((w24.mult - M.base) * perTurn)}`],
    ['Asset & PWM PAT 10% higher in FY28-29E', `~${n0(X.ap * 0.1 * M.base / sh)}`, 'Faster AMC flows once more funds pass three years; private-credit and real-estate fund raises'],
    ['Treasury at the company\'s treasury net worth', `${pctv((tnw.tp / V.tp - 1) * 100)} (₹${n0(tnw.tp)})`, `₹${n0(Q1.treasuryNw)} cr instead of ₹${n0(trBookTarget)} cr: the rest of the book is allocated as capital to the businesses`],
    ['Housing finance at 0.6x instead of 1.2x', `~−${n0(0.6 * hfcBookSep / sh)}`, 'Justified P/B at an 8-10% ROE and a ~13-14% cost of equity'],
    ['A 20% holding-company discount', `${pctv((VAR2[3].tp / V.tp - 1) * 100)} (₹${n0(VAR2[3].tp)})`, 'ICICI Securities applied one in Jul-2026; we do not (see above)'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} (${M.bull}x).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Operating PAT +${Math.round(opCagr)}% a year to FY29E; treasury +8% a year; ${M.base}x Sep-28E operating PAT ex-HFC.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} (${M.bear}x).`],
  ], source: 'GAM Research. The bull and bear multiples are the own 75th and 25th percentiles with the same sector move; the bear 25th percentile is from the 2022-23 years when the market paid ~4-5x' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash (investments and cash less borrowings) at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 1.2, 6% premium). Borrowings fund margin lending and housing loans, so free cash flow after loan growth understates a lender's value` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed broking, wealth and asset-management peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs median since Sep-2021', 'ROE'], rows: [
    ['**Motilal Oswal Fin.**', n0(PR.MOTILALOFS.mcapCr), n0(A.sales[b]), `${n0(A.ebitdaMargin[b])}%`, n1(PR.MOTILALOFS.pe), `${pc(drPe.MOTILALOFS)} (not used)`, PR.MOTILALOFS.roe + '%'],
    ...BASE.map(peerRow), ...['ANGELONE', '5PAISA'].map(peerRow), ...AMC.map(peerRow), ...CAPM.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. Revenue and margins on each company's Screener basis (gross of finance cost for those with lending books; MOFSL's includes treasury marks), so margins are not comparable. MOFSL's trailing P/E ${n1(PR.MOTILALOFS.pe)}x is Screener's figure; on FY26 + Q1FY27 − Q1FY26 EPS we get ${n1(X.trailingPe)}x` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a better business than its history; the rule says SELL at ₹${n0(V.tp)}, we would underwrite ~₹${n0(l12.tp)}-${n0(w24.tp)}`,
  blocks: [
    { callout: `**What you are buying:** a founder-run group whose asset and private wealth arms (~55% of operating PAT) grow 20%+ a year, a broking and capital-markets franchise that swings with markets, an ₹${n0(Q1.hfcAum)} cr housing-finance lender and a ₹${n0(Q1.treasuryBook)} cr treasury book. Operating PAT should grow ~${Math.round(opCagr)}% a year to FY29E (core EPS ₹${n2(coreEpsSep28)} on Sep-28E).` },
    { callout: `**What you are paying:** ${n1(peSepNow)}x Sep-28E operating PAT ex-HFC after taking out the treasury at book and housing finance at 1.2x, against ${n1(HPE.med)}x since 2021 and ${n1(HPE24.med)}x since Apr-2024. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}, below every broker (median ₹${n0(medAll)}). **Where we could be wrong:** the own-history median includes 2021-23, when the treasury was a third or more of the market value and the operating businesses traded at ~4-5x; on the post-2024 window the answer is ₹${n0(w24.tp)} (HOLD), and on the street's segment multiples ₹1,050-1,410.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['AMC flows step up as funds pass three years', 'Medium', 'Net flow and SIP share after the small- and large-cap funds turn three (Dec-26/Jan-27)'],
      ['The market keeps paying the post-2024 multiple', 'Medium-high', `${n1(HPE24.med)}x since Apr-2024; at ${w24.mult}x the target is ₹${n0(w24.tp)}`],
      ['Treasury gains above 8%', 'Medium', 'The book has compounded far faster than 8% (41% CAGR since inception incl. reinvestment, company)'],
      ['Broking recovers', 'Low-medium', 'ADTO share and F&O volumes after SEBI\'s rules and the STT increase'],
    ], source: 'Q1FY27 deck and call; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A fall in equity markets', 'Medium', 'AMC fees, broking, capital-markets fees and the treasury all fall together; bear case {{scen.bear.tp|inr}}'],
      ['Fund performance slips in the house\'s styles', 'Medium', 'Flows are concentrated in growth and mid/small-cap funds (our reading)'],
      ['Regulation of broking and F&O', 'Medium', 'SEBI\'s F&O rules, exchange charges and STT cap revenue per trade'],
      ['Regulatory action on the broker', 'Low', 'Three SEBI matters in 2025 (two penalties, one settlement without admission); repeated lapses would raise the stakes'],
      ['Credit losses in margin funding or housing finance', 'Low-medium', `MTF book ~₹${n0(Q1.mtfBook)} cr (+55%); HFC GNPA ${Q1.hfcGnpa}%`],
    ], source: 'Company filings and calls; press reports; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**What we would underwrite:** ~₹${n0(l12.tp)}-${n0(w24.tp)} (${l12.mult}-${w24.mult}x, the post-2024 window), a HOLD at ₹${n0(price)}. **Biggest swing factor:** the operating multiple (~₹${n0(perTurn)} a share a turn).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Asset & PWM share', v: '~55%', d: 'of operating PAT, Q1FY27' },
      { k: 'Treasury book', v: `₹${n0(Q1.treasuryBook)} cr`, d: 'Jun-2026, ~18% of market value' },
      { k: 'Ex-treasury P/E now', v: `${n1(peSepNow)}x`, d: `Sep-28E; ${n1(HPE.med)}x since 2021` },
      { k: 'Operating PAT growth', v: `${Math.round(opCagr)}%`, d: 'a year, FY26-29E' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
