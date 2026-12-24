// Anand Rathi Wealth report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./ANANDRATHI.ctx');
const { F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, pbm, FM, HPB, HPE24, HPEpre, pbNow, pbSep, peNow, peSep, trailingPe, PR, drPe, BASE, AMC, CM, shortName, rating, VAR, VAR2, dil,
  buyBelow, sellAbove, ruleText, perTurn, epsSep28, bvSep28, epsCagr, patPreCagr, medAll, price, FY26, CB, AS, C, sh } = X;
const pb = mv('pb'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc(drPe[s]) + (BASE.includes(s) ? '' : ' (sensitivity)'), p.roe + '%']; };
const w24 = VAR[3], l12 = VAR[4], noMove = VAR[11], pre = VAR2[0], mkt = VAR2[1], moE = VAR2[3];
const salesSep = (F.sales[1] + F.sales[2]) / 2, perMarginPt = salesSep * 0.01 * (1 - AS.taxRate[1] / 100) / sh * pem.base;

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/B', 'Cross-check', `Sep-28E book ₹${n1(bvSep28)} a share`, `${pbm.base}x (bull ${pbm.bull}x, bear ${pbm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(pb.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, 'growth fades to 9%, margin to 46%', '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** P/B: the stock's own forward P/B since 14-Jun-2022 has a median of ${n1(HPB.med)}x (middle half ${n1(HPB.p25)}-${n1(HPB.p75)}x; ${n1(pbNow)}x FY28E book now, ${n1(pbSep)}x Sep-28E). With no sector move (no broker uses P/B) ${pbm.base}x gives ₹${n0(pb.value)}, ${pctv(pb.vsTarget)} against the target. The DCF, at a ${n1(V.ke)}% cost of equity and ${V.terminalGrowth}% terminal growth, gives ₹${n0(dc.value)} (${pctv(dc.vsTarget)}), with ${Math.round(V.tvShare)}% of the value in the terminal: for a capital-light business that pays out its cash this is a fair check, and it says even our SELL target needs 15 years of high growth. All three methods sit well below ₹${n0(price)}.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `The post-Apr-2024 median (${n1(HPE24.med)}x) is ${n1(HPE24.med - FM.median)} turns above the window median; the pre-Apr-2024 one (${n1(HPEpre.med)}x) far below`],
    ['Each 1 point of EBITDA margin in FY28-29E', `~${n0(perMarginPt)}`, `₹${n0(salesSep * 0.01)} cr of Sep-28E EBITDA, after tax, at the target multiple`],
    ['ESOP charge excluded (company basis)', `${pctv((pre.tp / V.tp - 1) * 100)} (₹${n0(pre.tp)})`, `Sep-28E charge ~₹${n0((CB.esopCharge[1] + CB.esopCharge[2]) / 2)} cr before tax; it falls to ₹${C.esopSchedule.chargeCr[4]} cr in FY30E`],
    ['All ESOP 2025 options exercised', `${pctv((dil.tp / V.tp - 1) * 100)} (₹${n0(dil.tp)})`, `+${n0(C.esopSchedule.dilutedShares * 100)} lakh shares at ₹5`],
    ['MOSL\'s earnings instead of ours', `${pctv((moE.tp / V.tp - 1) * 100)} (₹${n0(moE.tp)})`, `MOSL's FY28E EPS of ₹33.4 rolled to Sep-28E is ₹${n1(X.moslSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} (${pem.bull}x).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +${AS.revenueGrowth.join('% / +')}%; core margin ${CB.coreMarginPct.join(' / ')}% before the ESOP charge; no fair-value gains; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} (${pem.bear}x, from the pre-re-rating years).`],
  ], source: 'GAM Research. The bear multiple comes from 2022-23, before the re-rating; see the regime-break flag above' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash (investments and cash less borrowings) at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 1.0, 6% premium)` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed wealth, broking and asset-management peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs median since 14-Jun-2022', 'ROE'], rows: [
    ['**Anand Rathi Wealth**', n0(PR.ANANDRATHI.mcapCr), n0(PR.ANANDRATHI.revenue), PR.ANANDRATHI.ebitdaMargin + '%', n1(PR.ANANDRATHI.pe), `${pc(drPe.ANANDRATHI)} (not used)`, PR.ANANDRATHI.roe + '%'],
    ...BASE.map(peerRow), peerRow('MOTILALOFS'), ...AMC.map(peerRow), ...CM.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. Revenue and margins on each company's Screener basis (Anand Rathi's ₹${n0(PR.ANANDRATHI.revenue)} cr includes other income; revenue from operations was ₹${n0(A.sales[b])} cr), so margins are not comparable across business models. Anand Rathi's trailing P/E ${n1(PR.ANANDRATHI.pe)}x is Screener's; on FY26 + Q1FY27 − Q1FY26 EPS we get ${n1(trailingPe)}x; elsewhere we quote ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a high-quality, fast-growing franchise priced for the last year's multiple; we would underwrite ₹${n0(w24.tp)}, still a SELL`,
  blocks: [
    { callout: `**What you are buying:** a wealth manager for India's ₹5-50 crore families with AUM of ₹${n0(C.profile.aumCr)} cr, 0.1% asset attrition, ROE above 40% and almost no capital needs. Profit before the ESOP charge should grow ~${Math.round(patPreCagr)}% a year to FY29E; reported EPS ~${Math.round(epsCagr)}% a year after an ESOP dip in FY27E. More than half the revenue comes from structured products bought mostly from a group NBFC.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, against a median of ${n1(FM.median)}x since mid-2022 and ${n1(HPE24.med)}x since Apr-2024. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** the market has paid ~${Math.round(X.HPE12.med)}x for a year; if that holds the stock is fairly priced (₹${n0(l12.tp)}, ${l12.rating}), and on the price's own multiple ₹${n0(mkt.tp)} (${mkt.rating}). The current street view (MOSL) is ₹1,700; the median including Bernstein's stale note ₹${n0(medAll)}.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Profit well above the ₹460 cr FY27 guidance', 'Medium', 'Quarterly adjusted PAT (Q1: ₹116 cr, 25% of guidance)'],
      ['Net flows re-accelerate above 15% of opening AUM', 'Medium', 'Quarterly net flows (Q1FY27 ₹2,743 cr vs ₹3,824 cr)'],
      ['New businesses add a leg (AMC licence, UK, GIFT City)', 'Low-medium', 'Licence approvals; first revenue'],
      ['The market keeps paying ~70x for durable 20%+ growth', 'Medium', 'Forward P/E vs the last-12-month median'],
    ], source: 'Q1FY27 call and deck; MOSL 10-Jul-2026; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A fall in equity markets', 'Medium', 'MF trail and structured-product issuance both fall; bear case {{scen.bear.tp|inr}}'],
      ['A rule or tax change on market-linked debentures', 'Low-medium', '~56% of revenue comes from other financial products'],
      ['Stress at the group NBFC (ARGFL)', 'Low', 'Main issuer of the products sold; the company also holds ~₹418 cr of group-company instruments (Mar-2026)'],
      ['Relationship managers leave', 'Low-medium', 'Clients follow their RMs; growth needs hiring (RMs 382 to 417 in the year to Jun-2026)'],
      ['Promoter selling continues', 'Medium', 'Holding fell from 47.3% to 41.4% in fifteen months'],
      ['The multiple de-rates to the pre-2024 range', 'Low-medium', `At ${pem.bear}x Sep-28E the value is ₹${n0(VAR2[4].tp)}`],
    ], source: 'AR FY26; company calls; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**What we would underwrite:** ₹${n0(w24.tp)} (${w24.mult}x Sep-28E, the post-re-rating window), still a SELL at ₹${n0(price)}. **Biggest swing factor:** the multiple (~₹${n0(perTurn)} a share a turn).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'AUM', v: `₹${n0(C.profile.aumCr / 1000)}k cr`, d: 'Jun-2026, +21% YoY' },
      { k: 'ROE', v: `${n1(A.roe[b])}%`, d: 'FY26, Screener' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `median ${n1(FM.median)}x since Jun-2022` },
      { k: 'Profit growth FY26-29E', v: `${Math.round(patPreCagr)}%`, d: 'a year, before ESOP' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
