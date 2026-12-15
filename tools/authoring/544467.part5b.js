// NSDL (544467) report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./544467.ctx');
const { C, F, V, A, b, n0, n1, n2, pc, ASOF_TXT, sh, mv, pem, evm, HPE, HEV, evNow, peNow, peSep, PR, drPe, drEv, CM, sectorEv, shortName, rating, VAR, VAR3,
  buyBelow, sellAbove, ruleText, Q1, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, evAfter, epsCagr, bankEps, bankValue, segRev, AS } = X;
const pe = mv('pe'), ev = mv('ev'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const t = 1 - AS.taxRate[1] / 100;
const peerRows = ['544467', ...CM].map(s => PR[s]);

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + net cash ₹${n0(netSep28)} cr (after third-party money)`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: NSDL's own forward EV/EBITDA since Oct-2025 has a median of ${n1(HEV.med)}x (${n1(evNow)}x now); the peers moved ${pc(sectorEv)} over the same window (${CM.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}), which gives ${n1(evAfter)}x → ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target. It is higher because it values the cash pile at par rather than through the interest it earns. The DCF gives ₹${n0(V.intrinsicTp)} (rounded): today's price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%, so the market already pays for growth beyond our explicit years. The three methods span ₹${n0(Math.min(pe.value, ev.value, dc.value))}-${n0(Math.max(pe.value, ev.value, dc.value))}, around the price.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `From ${pem.base}x to the ${n1(HPE.med)}x own median is worth ~₹${n0((HPE.med - pem.base) * perTurn)}`],
    ['Each 1 point of depository EBITDA margin in FY28-29E', `~${n0((segRev('dp')[1] + segRev('dp')[2]) / 200 * t * pem.base / sh)}`, `~₹${n1((segRev('dp')[1] + segRev('dp')[2]) / 200)} cr of Sep-28E EBITDA, after tax, at ${pem.base}x`],
    ['Payments bank earns nothing', `−${n0(V.tp - VAR3[1].tp)}`, `The bank adds ~₹${n2(bankEps)} to Sep-28E EPS (~₹${n0(bankValue)} a share at ${pem.base}x); target without it ₹${VAR3[1].tp}`],
    ['A 10% cut in custody fees', `−${n0(V.tp - VAR3[2].tp)}`, `Custody is ~56% of depository revenue and drops straight to profit; target ₹${VAR3[2].tp}`],
    ['MOSL\'s earnings instead of ours', `${pctv((VAR3[0].tp / V.tp - 1) * 100)} (₹${VAR3[0].tp})`, `MOSL's FY28E EPS of ₹23.4 rolled to Sep-28E is ₹${n1(X.moslSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Depository growth +4 points a year and margin +1.5 points, bank margin +1 point, ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Depository growth −5 points a year and margin −2.5 points, bank margin −2 points, ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash at Mar-27E (cash and investments less third-party money)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 0.9, 6% premium) is the discount rate. Free cash flow excludes other income, which enters only through net cash` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Capital-market infrastructure peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'P/E vs median since Oct-25', 'ROE'], rows: peerRows.map(p => [p.symbol === '544467' ? '**NSDL**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), n1(p.pe), p.symbol === '544467' ? `${pc(drPe['544467'])} (not used)` : pc(drPe[p.symbol]), p.roe + '%']), source: `Screener.in. Peers at the NSE close on ${ASOF_TXT}; NSDL (BSE only) rescaled to its BSE close of ₹757.45. NSDL's trailing P/E ${n1(PR['544467'].pe)}x is on Screener's TTM EPS (to Jun-2026); elsewhere we quote ${n1(peNow)}x on our FY28E and ${n1(peSep)}x on Sep-28E. NSDL's revenue and margin are diluted by the payments bank's pass-through commissions. ROE here is Screener's (on its own average equity); in the moat table we quote the model's FY26 ROE` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a superb franchise in a regulated, slower-growing corner of the market, at about a fair price',
  blocks: [
    { callout: `**What you are buying:** India's larger depository by value (${C.profile.custodyShare}% of demat value), recurring custody income that is ${Q1.standalone.recurringShare}% of depository revenue, no debt and ~₹2,100 cr of cash of its own, plus NDML and a payments bank. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E as the cost build-up ends.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, below its own ${n1(HPE.med)}x median since Oct-2025, when capital-market infrastructure stocks are ${Math.abs(Math.round(X.sectorPe))}% below theirs. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** 12 months is a thin history; MOSL pays 40x and ICICI Securities 35x FY28E; if the market re-applies the own median, the stock is a ${VAR.at(-1).rating} at ₹${VAR.at(-1).tp}.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['IPOs and market activity pick up in H2FY27', 'Medium', 'Corporate-action and IPO fees; management expects IPO activity to pick up for the rest of the calendar year'],
      ['Costs peak in FY27 as promised', 'Medium', 'Standalone employee and technology cost growth from Q2FY27; operating margin back above 50%'],
      ['NSDL wins back share of new accounts', 'Low-medium', `Share of net new demat accounts (${C.profile.netAddShareQ1}% in Q1FY27); fintech brokers are ~${C.profile.fintechShareOfAdds}% of its additions`],
      ['Higher payout from the cash pile', 'Low-medium', `FY26 payout ~${Math.round(C.fy26.dps / C.fy26.eps * 100)}% (dividend ₹${C.fy26.dps})`],
    ], source: 'Q1FY27 call and deck; AR FY26; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A cut in regulated depository fees', 'Medium', `A 10% custody-fee cut costs ~₹${n0(V.tp - VAR3[2].tp)} a share; bear case {{scen.bear.tp|inr}}`],
      ['Weak markets: fewer IPOs, corporate actions and pledges', 'Medium', `About ${Math.round(100 - Q1.standalone.recurringShare)}% of depository revenue is transaction-linked (Q1FY27)`],
      ['Costs stay high after FY27', 'Medium', `Each point of depository margin is ~₹${n0((segRev('dp')[1] + segRev('dp')[2]) / 200 * t * pem.base / sh)} a share`],
      ['A compliance or cyber event at the depository or the payments bank', 'Low', 'Regulatory action against a bank or market-infrastructure institution can be severe; the bank adds little profit'],
      ['Share sales by the institutional holders', 'Medium', 'NSE and IDBI Bank hold 15% each and sold in the IPO; banks hold another ~25%'],
    ], source: 'AR FY26; company calls; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factors:** the multiple (~₹${n0(perTurn)} a share a turn) and whether the depository's margin recovers. We would turn more positive on proof that costs have peaked, or below ~₹${n0(buyBelow)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Share of demat value', v: `${C.profile.custodyShare}%`, d: `₹${C.profile.custodyValueLakhCr} lakh crore held` },
      { k: 'Share of new accounts', v: `${C.profile.netAddShareQ1}%`, d: 'Q1FY27; CDSL takes the rest' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `median ${n1(HPE.med)}x since Oct-25` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year; costs peak in FY27' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
