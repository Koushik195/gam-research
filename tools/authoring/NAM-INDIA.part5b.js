// Nippon Life India AMC report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./NAM-INDIA.ctx');
const { peersAsOf } = require('./asof-peers');
const { SYM, F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, evm, FM, HEV, evNow, peNow, peSep, PR, drPe, drEv, AMC, CM, sectorEv, shortName, rating, VAR, VAR2, VAR3,
  buyBelow, sellAbove, ruleText, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, evAfter, epsCagr, medAll, yieldCut, aumCut } = X;
const ev = mv('ev'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const NEW = Object.fromEntries(peersAsOf(['ICICIAMC', 'CRAMC'], '2026-09-30').map(p => [p.symbol, p]));
const evN = (PR[SYM].mcapCr - A.cashAndInvestments[b]) / A.ebitda[b];
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), n1(p.pe), AMC.includes(s) ? pc(drPe[s]) : `${pc(drPe[s])} (sensitivity)`, p.roe + '%']; };
const selfV = VAR[7], mkt = VAR2[1];

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + investments and cash ₹${n0(netSep28)} cr`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: Nippon's own forward EV/EBITDA over the same five years has a median of ${n1(HEV.med)}x (${n1(evNow)}x now); the AMCs moved ${pc(sectorEv)} on EV/EBITDA (${AMC.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}; HDFC AMC on Screener's series with the blank weeks dropped), which gives ${n1(evAfter)}x → ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target. The DCF gives ₹${n0(V.intrinsicTp)}: today's price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%. All three methods put value below the ₹${n0(X.price)} price; the market is paying for growth beyond our explicit forecasts.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `Going from ${pem.base}x to today's ${mkt.mult}x would add ~₹${n0((mkt.mult - pem.base) * perTurn)}`],
    ['Each 1 bp of fee yield in FY28-29E', `~${n0(yieldCut / 2 * pem.base)}`, `₹${n0(X.aaum[1] / 100)}-${n0(X.aaum[2] / 100)} cr of revenue a year on FY28-29E AUM, after tax, at the target multiple`],
    ['Fee yield 2 bps lower (another SEBI cut)', `−${n0(V.tp - VAR3[1].tp)}`, `Target ₹${n0(VAR3[1].tp)}`],
    ['AUM 10% lower (a ~15% fall in equity or bullion markets)', `−${n0(V.tp - VAR3[2].tp)}`, `Target ₹${n0(VAR3[2].tp)}`],
    ['MOSL\'s earnings instead of ours', `${pctv((VAR3[0].tp / V.tp - 1) * 100)} (₹${n0(VAR3[0].tp)})`, `MOSL's FY28E EPS of ₹${X.MO.FY28E.eps} rolled to Sep-28E is ₹${n1(X.moslSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Investments and cash at Mar-27E (lease liabilities only)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 0.9, 6% premium) is the discount rate. Free cash flow excludes treasury income, which enters only through the investment book` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed AMCs and capital-market peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'P/E vs five-year median', 'ROE'], rows: [
    ['**Nippon Life India AMC**', n0(PR[SYM].mcapCr), n0(A.sales[b]), `${n0(A.ebitdaMargin[b])}%`, n1(evN), n1(PR[SYM].pe), `${pc(drPe[SYM])} (not used)`, PR[SYM].roe + '%'],
    ...AMC.map(peerRow),
    ['ICICI Prudential AMC', n0(NEW.ICICIAMC.mcapCr), '–', '–', '–', n1(NEW.ICICIAMC.pe), 'listed Dec-2025', '–'],
    ['Canara Robeco AMC', n0(NEW.CRAMC.mcapCr), n0(NEW.CRAMC.revenue), NEW.CRAMC.ebitdaMargin + '%', n1(NEW.CRAMC.evEbitda), n1(NEW.CRAMC.pe), 'listed Oct-2025', NEW.CRAMC.roe + '%'],
    ...CM.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. Nippon's revenue and margin are on revenue from operations (treasury income in other income); its EV/EBITDA is market value less ₹${n0(A.cashAndInvestments[b])} cr of investments and cash over FY26 EBITDA. The peers' revenue, margins and EV/EBITDA are Screener's and may include treasury income. Nippon's trailing P/E ${n1(PR[SYM].pe)}x is on Screener's TTM EPS (to Jun-2026); elsewhere we quote ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E. ICICI Prudential AMC: Screener shows only pre-listing annual figures, so we show market value and P/E only` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the best-growing AMC, priced for it; the rule says ${rating} at ₹${n0(V.tp)}`,
  blocks: [
    { callout: `**What you are buying:** India's fourth-largest and fastest-growing big fund house (QAAUM ₹${n0(X.SG.quarterly.at(-1).qaaumBn)} bn in Q1FY27, share 9.04% and rising), the largest ETF book and investor base, ~66% EBITDA margins, no debt, ~₹4,050 cr of investments and a ~90% payout. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E on our numbers, with AUM, less a slow fall in fee yields and faster cost growth.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, above its five-year forward median of ${n1(FM.median)}x and its since-Apr-2024 median, after its trailing P/E rose ${pc(drPe[SYM])} against its own history while the AMCs moved ${pc(X.sectorPe)}. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** if the share gains are permanent and AUM keeps compounding at 20%+, the market will keep paying ~35-40x: Nippon's own re-rating gives ₹${n0(selfV.tp)} (${selfV.rating}), MOSL's earnings at our multiple ₹${n0(VAR3[0].tp)}, ICICI Direct's 41x ₹${n0(VAR2[2].tp)}. Every broker's target (median ₹${n0(medAll)}) is above ours.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['AUM keeps growing 20%+ (share gains continue)', 'Medium', 'Monthly AMFI share; equity and ETF flows; SIP book'],
      ['Costs grow slower than guided', 'Medium', 'Opex ex-ESOP growth each quarter against the 18-20% guidance'],
      ['Yields hold near 40-41 bps', 'Low-medium', 'Yield on QAAUM after the 2026 rules; ETF and bullion share of AUM'],
      ['SIF, AIF (with DWS) and offshore add revenue', 'Low', 'Alternatives commitments (₹95.8 bn) and fee income; still ~8% of revenue'],
    ], source: 'Q1FY27 call and deck; AR FY26; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A fall in gold and silver prices', 'Medium', `Bullion ETFs are ~12% of MF AUM and were a large part of recent share gains; 10% less AUM costs ~₹${n0(V.tp - VAR3[2].tp)} a share`],
      ['Another cut in total expense ratios', 'Medium', `2 bps off FY28-29E yields costs ~₹${n0(V.tp - VAR3[1].tp)} a share; bear case {{scen.bear.tp|inr}}`],
      ['A fall in equity markets', 'Medium', 'Equity is ~47% of MF QAAUM; flows and treasury income fall together'],
      ['SEBI show cause notice outcome', 'Medium', 'A settlement of the press-reported size (~₹96.5 cr) is ~₹1.5 a share; an adverse order or new allegations would cost more in reputation than in cash'],
      ['The multiple holds where it is', 'Medium', `At today's ${n1(peSep)}x Sep-28E (${mkt.mult}x) the target would be ₹${n0(mkt.tp)}, a ${mkt.rating}`],
    ], source: 'AR FY26; company calls; press (Apr-2026); GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factor:** the multiple (~₹${n0(perTurn)} a share a turn). The post-break windows (${VAR[0].mult}-${VAR[1].mult}x) give the same ${rating}; only treating Nippon's own re-rating as permanent lifts it to a ${selfV.rating}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Market share', v: '9.04%', d: 'QAAUM, Jun-2026; 7.28% in Jun-2023' },
      { k: 'Fee yield', v: '40.8 bps', d: 'Q1FY27; 57.7 bps in FY20' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `five-year median ${n1(FM.median)}x` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
