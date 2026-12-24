// ECLERX report, part 4b: scenarios, DCF detail (unrounded grid computed from the engine's own cash flows), peers (tail of the
// valuation chapter), risks and honest summary, glossary, statement notes. As of 30-Sep-2026.
const X = require('./ECLERX.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, n2, pc1, price, MX, epsSep28, peMult, rating, buyBelow, PEERS, OWN, PG, shortName, Q1, BUILD, fwdNow, ASJ, Y26, BM26, medTp, EPSX, trailEps, mv, ASOF_TXT, UNDER, ratingFor, PR } = X;
const pg = s => (PG[s]?.yoy == null ? '–' : pc1(PG[s].yoy));
const peerRow = p => { const r = [...MX.F5.rows, ...MX.FHC.rows].find(x => x.s === p.symbol); return [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', pg(p.symbol), n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), n1(p.roe) + '%']; };
// Unrounded DCF grid from the engine's own cash flows (same formula as src/forecast.js)
const roll = Math.pow(1 + V.ke / 100, (ASJ.dcf.rollForwardMonths ?? ASJ.dcf.roll ?? 6) / 12), last = V.rows.at(-1), NY = V.rows.length;
const dcfAt = (w, g) => { const pv = V.rows.reduce((s, r, k) => s + r.fcff / Math.pow(1 + w / 100, k + 0.5), 0), tv = last.fcff * (1 + g / 100) / ((w - g) / 100) / Math.pow(1 + w / 100, NY);
  return (pv + tv + V.netCash) / F.shares * roll; };
const WS = [-1, -0.5, 0, 0.5, 1].map(x => V.wacc + x), GS = [-1, -0.5, 0, 0.5, 1].map(x => V.terminalGrowth + x);
const grid0 = dcfAt(V.wacc, V.terminalGrowth), dcfOk = Math.abs(grid0 - V.perShare * roll) <= 0.01;
if (!dcfOk) throw new Error(`ECLERX DCF grid does not reproduce the engine: ${grid0} vs ${V.perShare * roll}`);
const t = 1 - ASJ.taxRate[1] / 100, eps1pt = 0.01 * F.sales[1] * t / F.shares, epsG = 0.01 * F.sales[1] * (F.ebitdaMargin[1] / 100) * t / F.shares;
const SCN = ASJ.scenarios, d = v => `${v > 0 ? '+' : '−'}${Math.abs(v)}`;
const uv = UNDER.v, uvUp = (uv / price - 1) * 100;

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth ${d(SCN.bull.revenueGrowthDelta)} pts and EBITDA margin ${d(SCN.bull.marginDelta)} pt a year vs base; multiple ${MX.MULT.pe.bull}x (the stock's 75th-percentile forward P/E since Apr-2021 × the IT factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `US$ +${BUILD.map(r => n1(r.usdGrowth)).join('% / +')}% (FY27-29E); EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%; ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${d(SCN.bear.revenueGrowthDelta)} pts and EBITDA margin ${d(SCN.bear.marginDelta)} pts a year vs base; multiple ${MX.MULT.pe.bear}x (25th percentile × factor).`],
    ['Base earnings at the multiple we would underwrite', `₹${n0(uv)}`, pc1(uvUp), `Our forecasts at ~${UNDER.m}x Sep-28E EPS (valuation chapter, step 5). Still a ${ratingFor(uvUp)}.`],
  ], source: `GAM Research. Even the bull case, on the rule's multiples, is below the street median (₹${n0(medTp)}).` } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Plus: net cash at Mar-27E (treasury incl. long deposits, less borrowings; leases are not deducted)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', `${n1(V.perShare)}`],
    { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n1(V.perShare * roll)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${n1(V.ke)}% (rf ${ASJ.dcf.rf}%, beta ${ASJ.dcf.beta}, ERP ${ASJ.dcf.erp}%), terminal growth ${V.terminalGrowth}%; EBITDA margin held near ${ASJ.dcf.fadeMarginTo}%, gross-block additions ${ASJ.dcf.fadeCapexPctTo}% of revenue, growth fading to ${ASJ.dcf.fadeGrowthTo}% by FY42E. Lease payments (₹${n0(BM26.leaseLiabilities)} cr of liabilities at Mar-26) sit inside EBITDA under Ind AS 116, so the DCF overstates free cash by roughly the lease cash outflow (~₹80-90 cr a year): read it as an upper bound.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹ per share, unrounded): cost of equity down the side, terminal growth across', head: ['Ke \\ g', ...GS.map(g => `${n1(g)}%`)], rows: WS.map(w => [`${n1(w)}%`, ...GS.map(g => n1(dcfAt(w, g)))]), source: 'GAM Research; computed in ECLERX.part4b.js from the engine\'s FCFF (src/forecast.js formula); the centre cell reproduces the engine.' } },
  { exhibit: { type: 'table', title: `Listed peers (${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'Revenue YoY, Jun-26 qtr', 'P/E (trailing)', 'P/E move vs own median (five years or since listing)', 'EV/EBITDA', 'ROE'], rows: [
    ['**eClerx (FY26)**', n0(OWN.mcapCr), n0(OWN.revenue), n1(OWN.ebitdaMargin) + '%', pg('ECLERX'), n1(OWN.pe), pc1(MX.OWN.move), n1(OWN.evEbitda), n1(OWN.roe) + '%'],
    ...PEERS.map(peerRow),
  ], source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (consolidated; FY26 to March). eClerx: our calculation on the last four quarters, market value on ${X.SHARES_ASOF} cr shares. The nine IT names are the house set (PLAYBOOK §7c; Tech Mahindra excluded), the same as for Firstsource; the four BPM names are a sensitivity set.` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating} on the rule's ₹{{dcf.tp|num}} and on the ~₹${n0(Math.round(uv / 10) * 10)} we would underwrite`,
  blocks: [
    { callout: `**What you are buying:** a promoter-run process-outsourcing and data-operations firm with US$${n0(Y26.usdRevenueM)} m of FY26 revenue, 13 straight quarters of sequential growth, net cash (₹${n0(BM26.treasuryOurBasis)} cr of treasury at Mar-26, ₹${n0(X.cashPs)} a share), ~₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr of free cash a year on our FY27-29E numbers, and returns cash by buyback (₹300 cr in FY26). Its work (reconciliation, data, content) is exactly what AI tools are aimed at.` },
    { callout: `**What you are paying:** ${n1(price / trailEps)}x trailing earnings, ${n1(fwdNow)}x our FY28E and ${n1(X.exCashPe)}x for the business without its cash and treasury income, for EPS growth of ~${n0(X.epsCagrFwd)}% a year (FY26-29E). The price is above two of the three dated broker targets (Emkay noted a 25% one-month rally before the Q1 results).` },
    { callout: `**What would change our mind:** two more quarters of ~3% sequential US$ growth with BFSI growing again, and a margin back above 25% after the investment phase, would make the ~${UNDER.m}x we would underwrite look cheap. By the rule the stock is a BUY below ~₹${buyBelow}; on ~${UNDER.m}x, below ~₹${n0(uv / 1.15)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [1, 2], rows: [
      ['Sequential growth holds at 2.5-3% a quarter', 'Medium-high', `Q2FY27 US$ revenue (we assume +${ASJ.usdBuild.qoqPct[0]}% QoQ)`],
      ['BFSI returns to growth', 'Medium', 'Vertical revenue in the quarterly presentation; BFSI was flat for two quarters'],
      ['Margin recovers toward the top of the 24-28% band', 'Medium', 'EBITDA incl. forex; wage-hike timing; new-centre ramp-up'],
      ['Another buyback', 'Medium', 'Board announcements; ₹300 cr in FY26'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [1, 2], rows: [
      ['AI productivity passes to clients faster than new work arrives', 'Medium', 'Most revenue is billed by effort; each 1 pt of FY28E revenue ≈ ₹' + n2(epsG) + ' of EPS; bear case {{scen.bear.tp|inr}}'],
      ['Margin slips toward the bottom of the band', 'Medium', `Each 1 pt of FY28E margin ≈ ₹${n2(eps1pt)} of EPS (~₹${n1(eps1pt * peMult)} a share at ${peMult}x)`],
      ['Rupee strength', 'Medium', `87% of revenue is in US$; hedges cover part of FY28E at ~₹${ASJ.usdBuild.hedgesFy28[1]}`],
      ['A large client cuts scope (top ten = 60% of revenue)', 'Low-medium', 'Client buckets in the quarterly presentation'],
      ['The multiple keeps falling with IT', 'Medium', `At ${MX.MULT.pe.bear}x (bear multiple) on base earnings: ₹${n0(MX.MULT.pe.bear * epsSep28)}`],
      ['Capital allocation: an expensive acquisition instead of buybacks', 'Low', `Goodwill already ₹${n0(BM26.goodwill)} cr; treasury income is ${n0(EPSX[1].share)}% of FY28E EPS`],
    ], source: 'GAM Research; Q1FY27 presentation; AR FY26' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Read the target with its flag.** The rule gives ${peMult}x; the multiple we would underwrite is ~${UNDER.m}x (₹${n0(uv)}, ${pc1(uvUp)}), also a ${ratingFor(uvUp)}. Three flagged or non-rule rows (last 12 months, since the AI sell-off, eClerx's own move) give a HOLD; the DCF (₹${n0(mv('dcf').value)}) gives a BUY. The street median is ₹${n0(medTp)}.`,
      `**Biggest swing factors:** the multiple (each 1x on Sep-28E EPS ≈ ₹${n1(epsSep28)} a share), BFSI growth and the rupee.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'US$ revenue, Q1FY27', v: `${pc1(Q1.usdQoQPct)} QoQ`, d: `+${n1(Q1.usdYoYPct)}% YoY` },
      { k: 'BFSI share of revenue', v: `${PR.verticalsQ1Fy27?.BFSI ?? 37.6}%`, d: 'flat for two quarters' },
      { k: 'Treasury, Mar-26', v: `₹${n0(BM26.treasuryOurBasis)} cr`, d: `₹${n0(X.cashPs)} a share` },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(fwdNow)}x`, d: `own median since Apr-21 ${n1(MX.HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `underwrite ~₹${n0(uv)} · bear {{scen.bear.tp|inr}}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['KPO / BPM', 'Knowledge-process outsourcing / business-process management: running a client\'s back- and middle-office work (data, operations, content) from delivery centres.'],
      ['BFSI; CMT; FLR', 'eClerx\'s verticals: banking, financial services and insurance; communications, media and technology; fashion, luxury and retail.'],
      ['BPaaS', 'Business process as a service: a process delivered on the provider\'s own platform, priced per transaction or outcome.'],
      ['ACV', 'Annual contract value of new deals signed in the period.'],
      ['Emerging accounts / A&A', 'The company\'s term for newer clients it is growing (accounts and accretion); reported in US$.'],
      ['CC growth', 'Constant-currency growth: revenue growth at the previous period\'s exchange rates.'],
      ['Realised rate', 'The average ₹ per US$ the company actually receives, after forward-contract hedges.'],
      ['Unbilled revenue', 'Work done but not yet invoiced; recorded as a receivable.'],
      ['Treasury / other income', 'Cash, deposits, bonds and funds held by the company, and the interest, gains and forex earned on them.'],
      ['QoQ / YoY', 'Against the previous quarter / against the same quarter a year earlier.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = ½ FY28E + ½ FY29E, the 12-month-forward earnings in Sep-2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own five-year median to 30-Sep-2026; applied to eClerx\'s own median.'],
      ['Regime break (flagged)', 'A lasting shift in the multiple a stock trades at. Our rule keeps the full window in the base and shows post-break windows as flagged rows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY26': `+${n0(Y26.inrGrowthPct)}% (US$ +${Y26.usdGrowthPct}%) at a realised ₹${n2(Y26.realisedInrPerUsd)}/US$.`,
  'otherIncome@FY26': 'Includes a ₹32.4 cr forex gain; investment income ₹47.2 cr.',
  'pat@FY26': 'After a ₹300 cr buyback and ₹194 cr of share purchases by the employee trust in the year.',
  'sales@Q1FY27': `US$ +${n1(Q1.usdQoQPct)}% QoQ (CC +${n1(Q1.ccQoQPct)}%); BFSI flat.`,
  'sales@FY27E': `GAM: US$${n1(BUILD[0].usd)} m (+${n1(BUILD[0].usdGrowth)}%) at ~₹${n2(BUILD[0].fx)} after hedges.`,
  'ebitdaMargin@FY27E': 'GAM: Screener basis (forex gains in other income), below the company\'s 24-28% band incl. forex.',
  'otherIncome@FY27E': 'GAM: Q1 actual plus 5% on average gross treasury; no forex gains.',
  'pat@FY28E': `GAM: realised ₹${n2(BUILD[1].fx)}/US$ as old hedges run off.`,
};

module.exports = { valuationTail, risks, glossary, statementNotes, dcfOk };
