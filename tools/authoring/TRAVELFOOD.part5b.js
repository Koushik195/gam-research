// Travel Food Services report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./TRAVELFOOD.ctx');
const { C, F, V, n0, n1, pc, ASOF_TXT, price, sh, mv, pem, evm, HPE, HEV, evNow, peNow, peSep, PR, drPe, drEv, QSR, RET, sectorEv, shortName, rating, VAR, VAR3,
  buyBelow, sellAbove, ruleText, Q1, FY26, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, evAfter, lossEps, epsCagr } = X;
const pe = mv('pe'), ev = mv('ev'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const skl = C.jointVentures.list.find(j => /Semolina/.test(j.name));
const sklExtra = (skl.share26 * 1.1 * pem.base - skl.carrying) / sh; // Semolina at our P/E on ~FY28-type profit, less its book already in net cash (our arithmetic)
const peerRows = ['TRAVELFOOD', ...QSR, 'IRCTC'].map(s => PR[s]);

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${epsSep28.toFixed(2)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + net cash ₹${n0(netSep28)} cr (ventures at book, leases deducted)`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow (lease principal as capex), ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: TFS's own forward EV/EBITDA since Oct-2025 has a median of ${n1(HEV.med)}x (${n1(evNow)}x now); the QSR peers moved ${pc(sectorEv)} over the same window (${QSR.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}), which gives ${n1(evAfter)}x → ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target. It is higher because the QSR group de-rated less than retail. It also still carries the ventures only at book: Semolina alone would add ~₹${n0(sklExtra)} a share at our P/E (our arithmetic). The DCF gives ₹${n0(dc.value)}: today's price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%, i.e. the market is not paying for much beyond our explicit growth. The three methods span ₹${n0(Math.min(pe.value, ev.value, dc.value))}-${n0(Math.max(pe.value, ev.value, dc.value))}, around the price.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `From ${pem.base}x to the ${n1(HPE.med)}x own median is worth ~₹${n0((HPE.med - pem.base) * perTurn)}`],
    ['Each 1 point of EBITDA margin in FY28-29E', `~${n0((F.sales[1] + F.sales[2]) / 200 * (1 - 0.2517) * pem.base / sh)}`, `~₹${n0((F.sales[1] + F.sales[2]) / 200)} cr of Sep-28E EBITDA, after tax, at ${pem.base}x`],
    ['Losing an airport worth 15% of FY28E revenue', `−${n0(V.tp - VAR3[1].tp)}`, `Illustrative: ₹${n0(lossEps.lost)} cr of revenue at a 30% contribution margin; target ₹${VAR3[1].tp}`],
    ['Joint-venture share ±₹20 cr a year', `±${n0(20 * pem.base / sh)}`, 'Semolina\'s growth and the new Delhi T3 venture are the swing items'],
    ['Kotak\'s earnings instead of ours', `−${n0(V.tp - VAR3[0].tp)}`, `Kotak's target implies Sep-28E EPS of ~₹${X.kotakEps.toFixed(1)}; at our multiple ₹${VAR3[0].tp}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +3 points a year, margin +1 point, ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (T3 leaves); margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −6 points a year, margin −2.5 points, ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash at Mar-27E (cash and funds plus ventures at book, less leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No debt, so the ${n1(V.ke)}% cost of equity is the discount rate. Free cash flow excludes other income and the ventures, which enter only at book through net cash` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Food-service and travel-concession peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'vs median since Oct-25', 'P/E (x)', 'ROE'], rows: peerRows.map(p => [p.symbol === 'TRAVELFOOD' ? '**Travel Food Services**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), pc(drEv[p.symbol]), p.pe && p.pe > 0 && p.pe < 150 ? n1(p.pe) : 'n.m.', p.roe + '%']), source: `Screener.in, scaled to the NSE close on ${ASOF_TXT}. TFS trailing P/E ${n1(PR.TRAVELFOOD.pe)}x (TTM to Jun-2026); ${n1(peNow)}x on our FY28E and ${n1(peSep)}x on Sep-28E. P/E above 150x or negative shown as n.m. (thin or negative profits). ROE here is Screener's (TFS 36.2% on profit before minorities); elsewhere we quote ~35% (profit to owners on average equity)` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a very good operator at a fair price, with renewal risk the street under-discusses',
  blocks: [
    { callout: `**What you are buying:** India's largest airport food and lounge operator, ~35% ROE, no debt, ₹970 cr of cash, a 93.9% renewal record and a seat inside the Adani and GMR airports through joint ventures. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, below its own ${n1(HPE.med)}x median since Oct-2025, when consumer stocks are ${Math.abs(Math.round(X.sectorPe))}% below theirs. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** 12 months is a thin history; the four Buy-rated brokers pay 40-42x; if the market simply re-applies the own median, the stock is a ${VAR.at(-1).rating} at ₹${VAR.at(-1).tp}.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Traffic rebounds in H2FY27 and LFL returns to 10%+', 'Medium', 'Q2-Q3FY27 LFL; management expects a strong second half'],
      ['Chennai and Kolkata renewed on similar terms', 'Medium-high', 'Tender results around Mar-Jun 2027; history: 21 of 22 renewals in FY23-25'],
      ['New Delhi T3 venture ramps fast', 'Medium', 'GMR Hospitality\'s profit; the tender covers more outlets than before'],
      ['Higher payout or buy-back from the cash pile', 'Low-medium', '₹970 cr of cash earning ~6.5%'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Loss of Chennai or Kolkata, or much higher fees', 'Medium', `Illustration: an airport worth 15% of revenue costs ~₹${n0(V.tp - VAR3[1].tp)} a share; bear case {{scen.bear.tp|inr}}`],
      ['More airports move to operator-led joint ventures', 'Medium', 'Lower reported revenue and a smaller share of profit, as at Mumbai and Delhi T3'],
      ['Promoter selling to reach 25% public holding', 'High (timing unknown)', '~11% of the company to be placed, likely by mid-2028; supply weighs on the price'],
      ['Traffic shock (conflict, groundings, a pandemic)', 'Low-medium', 'Minimum guarantees are fixed; FY21 showed how fast profit can vanish'],
      ['Related-party exposure to SSP Malaysia', 'Low-medium', '₹144 cr owed by a loss-making associate; loan due Jan-2028'],
    ], source: 'RHP; AR FY26; company calls; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factors:** the multiple (~₹${n0(perTurn)} a share a turn) and the Chennai/Kolkata renewals. We would turn more positive after both are renewed on known terms, or below ~₹${n0(buyBelow)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'System-wide sales, FY26', v: `₹${n0(FY26.systemSales)} cr`, d: '+25%; consolidated ₹1,648 cr' },
      { k: 'Top five airports', v: '86%', d: 'of FY25 revenue; 3.5 years left (Mar-25)' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `median ${n1(HPE.med)}x since Oct-25` },
      { k: 'Free float', v: '13.8%', d: 'must reach 25%' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
