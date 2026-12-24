// UTI AMC report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./UTIAMC.ctx');
const { peersAsOf } = require('./asof-peers');
const { SYM, F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, evm, HEV, evNow, peNow, peSep, PR, drPe, drEv, AMC, CM, sectorEv, shortName, rating, VAR, VAR2, VAR3,
  buyBelow, sellAbove, ruleText, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, evAfter, medAll, yieldCut, cashSep28, coreSep28, C } = X;
const ev = mv('ev'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const NEW = Object.fromEntries(peersAsOf(['ICICIAMC', 'CRAMC'], '2026-09-30').map(p => [p.symbol, p]));
const evN = (PR[SYM].mcapCr - A.cashAndInvestments[b] + A.borrowings[b]) / A.ebitda[b];
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), n1(p.pe), AMC.includes(s) ? pc(drPe[s]) : `${pc(drPe[s])} (sensitivity)`, p.roe + '%']; };
const selfV = VAR[7], cc = VAR2[0], ccOwn = VAR2[1], mkt = VAR2[3], emk = VAR2[4], pl = VAR2[5];
const P = C.profile;

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + investments and cash less leases ₹${n0(netSep28)} cr`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA, which leaves the investment book out of the multiple and adds it back at book value: UTI's own forward EV/EBITDA over the same five years has a median of ${n1(HEV.med)}x (${n1(evNow)}x now); the AMCs moved ${pc(sectorEv)} (${AMC.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}; HDFC AMC on Screener's series with the blank weeks dropped), which gives ${n1(evAfter)}x → ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target. The DCF gives ₹${n0(V.intrinsicTp)}; today's price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%. All three methods put value well above the ₹${n1(X.price)} price, and all three lean on the same thing: that UTI's earnings stop shrinking relative to its peers'.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `Going from ${pem.base}x to today's ${mkt.mult}x would take ~₹${n0((pem.base - mkt.mult) * perTurn)} off`],
    ['Each 1 bp of MF fee yield in FY28-29E', `~${n0(yieldCut / 2 * pem.base)}`, `₹${n0(X.aaum[1] / 100)}-${n0(X.aaum[2] / 100)} cr of revenue a year on FY28-29E MF AUM, after tax, at the target multiple`],
    ['Fee yield 2 bps lower (another SEBI cut)', `−${n0(V.tp - VAR3[1].tp)}`, `Target ₹${n0(VAR3[1].tp)}`],
    ['AUM 10% lower (a ~15% fall in equity markets)', `−${n0(V.tp - VAR3[2].tp)}`, `Target ₹${n0(VAR3[2].tp)}`],
    ['Treasury return 5% instead of 7.5%', `−${n0(V.tp - VAR3[3].tp)}`, `Target ₹${n0(VAR3[3].tp)}: reported EPS carries the book, so the multiple applies to its return`],
    ['Emkay\'s earnings instead of ours', `${pctv((VAR3[0].tp / V.tp - 1) * 100)} (₹${n0(VAR3[0].tp)})`, `Emkay's FY28E EPS of ₹${X.EM.FY28E.eps} rolled to Sep-28E is ₹${n1(X.emkSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Investments and cash at Mar-27E less lease liabilities', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 0.9, 6% premium) is the discount rate. Free cash flow excludes treasury income, which enters only through the investment book` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed AMCs and capital-market peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'P/E vs five-year median', 'ROE'], rows: [
    ['**UTI AMC**', n0(PR[SYM].mcapCr), n0(A.sales[b]), `${n0(A.ebitdaMargin[b])}%`, n1(evN), n1(PR[SYM].pe), `${pc(drPe[SYM])} (not used)`, PR[SYM].roe + '%'],
    ...AMC.map(peerRow),
    ['ICICI Prudential AMC', n0(NEW.ICICIAMC.mcapCr), '–', '–', '–', n1(NEW.ICICIAMC.pe), 'listed Dec-2025', '–'],
    ['Canara Robeco AMC', n0(NEW.CRAMC.mcapCr), n0(NEW.CRAMC.revenue), NEW.CRAMC.ebitdaMargin + '%', n1(NEW.CRAMC.evEbitda), n1(NEW.CRAMC.pe), 'listed Oct-2025', NEW.CRAMC.roe + '%'],
    ...CM.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. UTI's revenue and margin are on sale of services (treasury income in other income); its EV/EBITDA is market value less ₹${n0(A.cashAndInvestments[b] - A.borrowings[b])} cr of investments and cash net of leases over FY26 EBITDA. The peers' revenue, margins and EV/EBITDA are Screener's and may include treasury income. UTI's trailing P/E ${n1(PR[SYM].pe)}x is on Screener's TTM EPS; elsewhere we quote ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E. ICICI Prudential AMC: Screener shows only pre-listing annual figures, so we show market value and P/E only` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: cheap for a reason; the rule says ${rating} at ₹${n0(V.tp)}, we would underwrite ~₹${n0(selfV.tp)}`,
  blocks: [
    { callout: `**What you are buying:** India's oldest fund house (MF QAAUM ₹${n0(P.qaaumBn)} bn, ${P.share}% share and falling), a pension manager with ${P.npsShare}% of NPS assets, no debt, ~₹${n0(cashSep28)} a share of investments by Sep-2028 on our numbers (~${Math.round(cashSep28 / X.price * 100)}% of today's price) and a ~95% payout of standalone profit. Core EPS should grow ~10% a year from FY26's ₹35 to ₹${n1(X.coreEps[2])} in FY29E on our numbers; reported EPS swings with markets.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, below its five-year forward median of ${n1(X.FM.median)}x; ex-cash, ~${n1(X.xcoreNow)}x core earnings (median ${n1(X.HXCORE.med)}x). Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}, built on the AMCs' re-rating that UTI did not share; **on UTI's own move it is ₹${n0(selfV.tp)} (${selfV.rating}), and core plus cash with its own move ₹${n0(ccOwn.tp)}**. **Where we could be wrong:** if the share loss continues and the market keeps valuing UTI like PL (13x core plus cash, ₹${n0(pl.tp)}) or at today's multiple (₹${n0(mkt.tp)}), it is a HOLD. Every broker's target (median ₹${n0(medAll)}) is below ours.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Active equity flows turn positive (fund performance improves)', 'Medium', 'Monthly AMFI share in equity; flexi-cap redemptions; the new CEO\'s investment-process changes'],
      ['Cost savings from the VRS stick while revenue grows', 'Medium', 'Employee cost against ~₹130 cr a quarter; other expenses against +8-10%'],
      ['NPS private-sector growth', 'Medium', 'UTI Pension Fund revenue (+14% in Q1); PFRDA fee changes'],
      ['Capital return or a change of control', 'Low', 'A special dividend or buyback from the book; any sponsor sale'],
    ], source: 'Q1FY27 call and deck; AR FY26; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Share loss continues in active equity', 'High', `Our base already assumes MF AUM grows slower than the industry; the bear case {{scen.bear.tp|inr}} assumes faster loss`],
      ['Another cut in expense ratios', 'Medium', `2 bps off FY28-29E MF yields costs ~₹${n0(V.tp - VAR3[1].tp)} a share`],
      ['A fall in equity markets', 'Medium', `AUM and treasury income fall together: 10% less AUM costs ~₹${n0(V.tp - VAR3[2].tp)} a share, a 5% treasury return ~₹${n0(V.tp - VAR3[3].tp)}`],
      ['A sponsor or T. Rowe Price sells a block', 'Medium', 'Price pressure rather than value; ~68% of the shares are with five holders'],
      ['The multiple stays where it is', 'Medium', `At today's ${n1(peSep)}x Sep-28E (${mkt.mult}x) the target would be ₹${n0(mkt.tp)}, a ${mkt.rating}`],
    ], source: 'AR FY26; company calls; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**What we would underwrite:** ₹${n0(selfV.tp)} on UTI's own five-year move (${selfV.mult}x), also a ${selfV.rating}; the rule's target assumes UTI catches up with the AMCs' re-rating, which needs the share loss to stop.`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factor:** the multiple (~₹${n0(perTurn)} a share a turn), then the earnings base: core plus cash gives ₹${n0(cc.tp)} with the AMC move and ₹${n0(ccOwn.tp)} with UTI's own; Emkay's ~18x gives ₹${n0(emk.tp)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Market share', v: `${P.share}%`, d: `MF QAAUM, Jun-2026; ${P.sharePrev.toFixed(2)}% a year earlier` },
      { k: 'Investments', v: `₹${n0(cashSep28)}`, d: `a share, Sep-28E; ${Math.round(cashSep28 / X.price * 100)}% of the price` },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `five-year median ${n1(X.FM.median)}x` },
      { k: 'Core EPS Sep-28E', v: `₹${n1(coreSep28)}`, d: `reported ₹${n1(epsSep28)}` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
