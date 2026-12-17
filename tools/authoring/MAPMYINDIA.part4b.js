// MAPMYINDIA report, part 4b: scenarios, DCF detail (with an unrounded sensitivity grid computed from the engine's own cash flows)
// and peers (tail of the valuation chapter), risks and honest summary, glossary, statement notes. As of 30-Sep-2026.
const X = require('./MAPMYINDIA.ctx');
const { ruleText, ratingFor } = require('../../src/ratings');
const { F, V, n0, n1, n2, pc1, price, MX, epsSep28, peMult, rating, buyBelow, sellAbove, PEERS, PRODP, OWN, PG, shortName, Q1, BUILD, fwdNow, ASJ, SG, Y26, medTp, medTpNew, jm, mv, EPSX } = X;
const pg = s => (PG[s]?.yoy == null ? '–' : pc1(PG[s].yoy));
const peerRow = p => { const r = [...MX.FW.rows, ...MX.FPROD.rows].find(x => x.s === p.symbol); return [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', pg(p.symbol), n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), n1(p.roe) + '%']; };
// Unrounded DCF grid from the engine's own cash flows (same formula as src/forecast.js)
const roll = Math.pow(1 + V.ke / 100, (ASJ.dcf.rollForwardMonths ?? 6) / 12), last = V.rows.at(-1), NY = V.rows.length;
const dcfAt = (w, g) => { const pv = V.rows.reduce((s, r, k) => s + r.fcff / Math.pow(1 + w / 100, k + 0.5), 0), tv = last.fcff * (1 + g / 100) / ((w - g) / 100) / Math.pow(1 + w / 100, NY);
  return (pv + tv + V.netCash) / F.shares * roll; };
const WS = [-1, -0.5, 0, 0.5, 1].map(x => V.wacc + x), GS = [-1, -0.5, 0, 0.5, 1].map(x => V.terminalGrowth + x);
if (Math.abs(dcfAt(V.wacc, V.terminalGrowth) - V.perShare * roll) > 0.01) throw new Error('MAPMYINDIA DCF grid does not reproduce the engine');
const t = 1 - ASJ.taxRate[1] / 100, eps1pt = 0.01 * F.sales[1] * t / F.shares, epsG = 0.01 * F.sales[1] * (F.ebitdaMargin[1] / 100) * t / F.shares;
const s = key => MX.SENS.find(r => r.k.includes(key)), SA = SG.annual, up = v => pc1((v / price - 1) * 100);
const lo = s('13-Feb-2026'), hi = s('last 12 months');

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +4 pts and EBITDA margin +2.5 pts a year vs base; multiple ${MX.MULT.pe.bull}x (the stock's 75th-percentile forward P/E since Jun-2022 × the sector factor).`],
    { hl: true, cells: ['**Base (GAM, rule-based)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +${BUILD.map(r => n1(r.growth)).join('% / +')}% (FY27-29E); EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}% (Screener basis); ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}. Flagged: post-break windows give ₹${n0(lo.tp)}-${n0(hi.tp)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −5 pts and EBITDA margin −3 pts a year vs base; multiple ${MX.MULT.pe.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research. The bear case uses the rule\'s 25th-percentile multiple, which is still above where the stock trades; on the post-break multiples the bear case would be far lower (' + lo.m + 'x on bear-case EPS is well below the price).' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Plus: net cash at Mar-27E (incl. strategic stakes)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', `${n1(V.perShare)}`],
    { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n1(V.perShare * roll)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${n1(V.ke)}% (rf ${ASJ.dcf.rf}%, beta ${ASJ.dcf.beta}, ERP ${ASJ.dcf.erp}%), terminal growth ${V.terminalGrowth}%; EBITDA margin fades to ${ASJ.dcf.fadeMarginTo}%, capitalised development and devices to ${ASJ.dcf.fadeCapexPctTo}% of revenue, growth to ${ASJ.dcf.fadeGrowthTo}% by FY42E.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹ per share, unrounded): cost of capital down the side, terminal growth across', head: ['Ke \\ g', ...GS.map(g => `${n1(g)}%`)], rows: WS.map(w => [`${n1(w)}%`, ...GS.map(g => n1(dcfAt(w, g)))]), source: 'GAM Research; computed in MAPMYINDIA.part4b.js from the engine\'s FCFF (src/forecast.js formula). No cell reaches the rule-based target.' } },
  { exhibit: { type: 'table', title: 'Listed peers (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'Revenue YoY, Jun-26 qtr', 'P/E (trailing)', 'P/E move vs own median since 21-Jun-22', 'EV/EBITDA', 'ROE'], rows: [
    ['**MapmyIndia (FY26)**', n0(OWN.mcapCr), n0(OWN.revenue), n1(OWN.ebitdaMargin) + '%', pg('MAPMYINDIA'), n1(OWN.pe), '–', n1(OWN.evEbitda), n1(OWN.roe) + '%'],
    ...PEERS.map(peerRow), ...PRODP.map(peerRow),
  ], source: 'Screener.in, trailing multiples at the NSE close on 30-Sep-2026 (consolidated; FY26 to March). MapmyIndia: our calculation on the last four quarters (EPS ₹' + n2(X.trailEps) + '), market value on 5.476 cr issued shares, EV after company-basis net cash. KPIT, Tata Elxsi, Intellect and Newgen are the sensitivity set. None is a map company: there is no listed Indian peer.' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a fine asset after a bad year; ${rating} on the rule, but we would size it as if the target were ₹${n0(lo.tp)}-${n0(hi.tp)}`,
  blocks: [
    { callout: `**What you are buying:** the only listed owner of a proprietary map of India, with ${n0(SA.customers[3])}+ paying customers, ${n1(SA.vehiclesMn[3])} million vehicles a year shipping with its software, a ₹${n0(Y26.orderBookCr)} cr order book, ₹${n0(Q1.cashCr)} cr of cash and investments (${n0(Q1.cashCr / X.mcap * 100)}% of the market value) and no debt. Also: a core business that did not grow last year, growth that now comes from low-margin hardware, and a family-run board.` },
    { callout: `**What you are paying:** ${n1(price / X.trailEps)}x the earnings of the last four quarters (${n1(price / X.A.eps[X.b])}x FY26 EPS), ${n1(fwdNow)}x our FY28E EPS, or ${n1((price - X.netCashSep28 / F.shares) / MX.coreSep28)}x Sep-28E earnings before treasury income once the cash is taken out of the price. That is half the multiple of a year ago, and still not cheap for 15-17% growth: the DCF gives ₹${n0(mv('dcf').value)}.` },
    { callout: `**Where we stand:** our rule gives {{dcf.tp|inr}} and ${rating}. We flag plainly that the rule leans on a history the company has grown out of. On evidence since the break the value is ₹${n0(lo.tp)}-${n0(hi.tp)} (${up(lo.tp)} to ${up(hi.tp)}): HOLD to marginal BUY. JM Financial is at ₹${n0(jm.tp)}; the two post-FY26 street targets have a median of ₹${n0(medTpNew)}. What would move us towards the base: map-led revenue growing 15%+ for the full year FY27, government orders billed and collected, and the car maker restoring volumes.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [1, 2], rows: [
      ['Map-led revenue grows 15%+ in FY27', 'Medium', 'Quarterly product split; Q2-Q3 against a very weak base will flatter, so judge the full year'],
      ['Deferred government and defence orders billed and collected', 'Medium', 'Government revenue in H2; receivables and debtor days at Mar-27'],
      ['IoT hardware converts into subscriptions', 'Medium', 'IoT-led margin back above 16%; service revenue within IoT'],
      ['Cash returned (buyback or higher payout)', 'Low', 'Board decisions; payout is 14%'],
      ['IT sector re-rates', 'Unknown', 'Our sector factor is re-measured at each update'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [1, 2], rows: [
      ['The multiple does not recover (the flagged regime break)', 'High', `Post-break multiples of ${lo.m}-${hi.m}x give ₹${n0(lo.tp)}-${n0(hi.tp)}; each 1x on Sep-28E EPS ≈ ₹${n1(epsSep28)} a share`],
      ['Orders slip again, as in FY26', 'Medium', `Each 1 pt of FY28E revenue growth ≈ ₹${n2(epsG)} of EPS; bear case {{scen.bear.tp|inr}}`],
      ['Car makers adopt Google\'s built-in system or a rival map', 'Medium', `Automotive is ${n0(SG.aeg.annual.automotive[1] / SG.aeg.annual.total[1] * 100)}% of revenue and mostly map-led (high margin)`],
      ['Mix shifts faster to IoT hardware', 'Medium-high', `Each 1 pt of FY28E margin ≈ ₹${n2(eps1pt)} of EPS (~₹${n0(eps1pt * peMult)} a share at ${peMult}x)`],
      ['Government receivables go bad', 'Medium', `Receivables ₹${n0(Y26.receivablesCr)} cr, mostly government; ₹4 cr written off in Q1FY27`],
      ['Treasury income falls (rates, fund marks)', 'Medium', `Other income after tax is ₹${n2(EPSX[4].oi)} of FY28E EPS; 1 pt of yield ≈ ₹${n2(0.01 * X.OI[1].avg * t / F.shares)}`],
      ['Cash used for promoter-linked or unrelated ventures', 'Low-medium', 'The Nov-2024 episode; ₹79 cr already in strategic stakes'],
      ['PhonePe sells more of its 13.7%', 'Unknown', 'Supply in a stock with a one-third free float'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}); unrounded ₹${n1(X.tpRaw)} (${pc1(X.upRaw)}).** ${ruleText}`,
      `**On the rule we stay buyers up to ~₹${buyBelow}** and would sell above ~₹${sellAbove}. On the post-break window (${lo.m}x, ₹${n0(lo.tp)}) the stock is a ${ratingFor((lo.tp / price - 1) * 100)} today and a BUY only below ~₹${n0(lo.tp / 1.15)}.`,
      `**Biggest swing factor:** the multiple, not the earnings. Our EPS is already 14-25% below consensus; the open question is whether a business growing in the mid-teens deserves ${peMult}x or ${lo.m}x.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Map-led revenue, Q1FY27', v: `+${Q1.mapLedYoYPct}%`, d: `FY26: ${pc1((SA.mapLed[3] / SA.mapLed[2] - 1) * 100)}` },
      { k: 'Open order book', v: `₹${n0(Y26.orderBookCr)} cr`, d: '+17%; converts over 3-4 years' },
      { k: 'Cash and investments', v: `₹${n0(Q1.cashCr)} cr`, d: `${n0(Q1.cashCr / X.mcap * 100)}% of market value` },
      { k: 'Forward P/E', v: `${n1(MX.ownNow)}x`, d: `own median since Jun-22 ${n1(MX.HB.med)}x` },
      { k: 'Target (rule)', v: '{{dcf.tp|inr}}', d: `post-break ₹${n0(lo.tp)}-${n0(hi.tp)} · DCF ₹${n0(mv('dcf').value)}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Map-led / IoT-led', 'The company\'s two product lines: revenue built on the map and its software, and revenue from tracking devices and their software.'],
      ['IoT / telematics', 'Internet of Things: connected devices such as GPS trackers and dash cameras that report a vehicle\'s position and behaviour.'],
      ['API / SDK', 'Software "plugs" through which another company\'s app uses the map (routes, address search); paid per call or by subscription.'],
      ['MaaS, SaaS, PaaS', 'Map, software or platform "as a service": paid by subscription or usage rather than bought once.'],
      ['OEM', 'Original equipment manufacturer: here, a car or two-wheeler maker.'],
      ['HD map', 'High-definition, lane-level map used by driver-assistance systems.'],
      ['Digital twin', 'A detailed digital copy of a city, network or facility used for planning and operations.'],
      ['Open order book', 'Contracted future revenue not yet billed; part fixed price, part based on projected volumes.'],
      ['AEG', 'Automotive, Enterprise, Government: the company\'s customer groups from Q1FY27.'],
      ['CCD', 'Compulsorily convertible debenture: a loan that must convert into shares.'],
      ['FVTPL', 'Fair value through profit and loss: investments marked to market each period, with the change shown in other income.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = ½ FY28E + ½ FY29E, the 12-month-forward earnings in Sep-2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own median over the same window to 30-Sep-2026; applied to MapmyIndia\'s own median.'],
      ['Regime break', 'A lasting change in growth or in how the market values a stock, after which older multiples may no longer apply.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': 'Revenue +40%; the product split before FY25 is not in our as-of sources.',
  'dep@FY25': 'Capitalised map and software development being amortised.',
  'sales@FY26': 'Government orders deferred; one large car maker shifted deployment from H2. Map-led −8.7%, IoT-led +35%.',
  'ebitdaMargin@FY26': 'Company basis 37.0%; Screener is after ₹6.7 cr of JV and associate losses.',
  'dep@FY26': '₹30.4 cr vs ₹19.6 cr: more capitalised development.',
  'pat@FY26': 'Lower EBITDA, higher D&A, tax rate 29.1%.',
  'sales@Q3FY26': 'Revenue −18% YoY: execution delays in government projects and customer scope changes.',
  'opm@Q2FY26': 'Map-led revenue fell to ₹63 cr; fixed costs did not.',
  'opm@Q4FY26': 'Map-led back above ₹100 cr; IoT margin 33%.',
  'sales@Q1FY27': `+${Q1.revenueYoYPct}%: IoT-led +${Q1.iotLedYoYPct}% (hardware), Map-led +${Q1.mapLedYoYPct}%.`,
  'otherIncome@Q1FY27': 'Includes a ₹3.2 cr vendor-payable write-back (against a ₹4 cr receivable write-off in expenses).',
  'sales@FY27E': `GAM: Map-led +${BUILD[0].mapG}%, IoT-led +${BUILD[0].iotG}%; ~35% of the opening order book.`,
  'ebitdaMargin@FY27E': 'GAM: ~36% on the company\'s basis; management targets "35% plus".',
  'otherIncome@FY27E': `GAM: Q1 actual + ${ASJ.otherIncomeBuild.yieldPct}% on average treasury.`,
  'dep@FY27E': 'GAM: Q1FY27 ran at ₹9.2 cr a quarter.',
};

module.exports = { valuationTail, risks, glossary, statementNotes };
