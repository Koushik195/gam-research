// LATENTVIEW report, part 4b: scenarios, DCF detail (with an unrounded sensitivity grid computed from the engine's own cash
// flows) and peers (tail of the valuation chapter), risks and honest summary, glossary, statement notes. As of 30-Sep-2026.
const X = require('./LATENTVIEW.ctx');
const { ruleText, ratingFor } = require('../../src/ratings');
const { F, V, n0, n1, n2, pc1, price, MX, epsSep28, peMult, rating, buyBelow, sellAbove, PEERS, OWN, PG, shortName, Q1, BUILD, fwdNow, ASJ, Y26, medTp, DP, EPSX, BM26, claimPs, cqgrNeeded, trailEps, mv, ASOF_TXT } = X;
const pg = s => (PG[s]?.yoy == null ? '–' : pc1(PG[s].yoy));
const peerRow = p => { const r = MX.FW.rows.find(x => x.s === p.symbol); return [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', pg(p.symbol), n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), n1(p.roe) + '%']; };
// Unrounded DCF grid from the engine's own cash flows (same formula as src/forecast.js)
const roll = Math.pow(1 + V.ke / 100, (ASJ.dcf.rollForwardMonths ?? 6) / 12), last = V.rows.at(-1), NY = V.rows.length;
const dcfAt = (w, g) => { const pv = V.rows.reduce((s, r, k) => s + r.fcff / Math.pow(1 + w / 100, k + 0.5), 0), tv = last.fcff * (1 + g / 100) / ((w - g) / 100) / Math.pow(1 + w / 100, NY);
  return (pv + tv + V.netCash) / F.shares * roll; };
const WS = [-1, -0.5, 0, 0.5, 1].map(x => V.wacc + x), GS = [-1, -0.5, 0, 0.5, 1].map(x => V.terminalGrowth + x);
if (Math.abs(dcfAt(V.wacc, V.terminalGrowth) - V.perShare * roll) > 0.01) throw new Error('LATENTVIEW DCF grid does not reproduce the engine');
const t = 1 - ASJ.taxRate[1] / 100, eps1pt = 0.01 * F.sales[1] * t / F.shares, epsG = 0.01 * F.sales[1] * (F.ebitdaMargin[1] / 100) * t / F.shares;
const fY = MX.SENS.find(r => r.k.startsWith('FLAGGED: last')), flagVal = fY.m * fY.eps, SC = ASJ.scenarios;
const d = v => `${v > 0 ? '+' : '−'}${Math.abs(v)}`;

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth ${d(SC.bull.revenueGrowthDelta)} pts and EBITDA margin ${d(SC.bull.marginDelta)} pt a year vs base; multiple ${MX.MULT.pe.bull}x (the stock's 75th-percentile forward P/E since May-2022 × the sector factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `US$ +${BUILD.map(r => n1(r.usdGrowth)).join('% / +')}% (FY27-29E); EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%; ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${d(SC.bear.revenueGrowthDelta)} pts and EBITDA margin ${d(SC.bear.marginDelta)} pts a year vs base; multiple ${MX.MULT.pe.bear}x (25th percentile × factor).`],
    ['Base earnings at the flagged multiple', `₹${n0(flagVal)}`, pc1((flagVal / price - 1) * 100), `Our forecasts, but ${fY.m}x (the last-12-month window): the level we find more believable than the rule's.`],
  ], source: `GAM Research. Even the bear case, on the rule's multiple, is above the street's median (₹${n0(medTp)}); bear-case earnings at the flagged ${fY.m}x would be about ₹${n0(fY.m * X.SC.bear.blend.methods[X.idx('pe')].metric)}.` } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Plus: net cash at Mar-27E (after leases and the Decision Point payment)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', `${n1(V.perShare)}`],
    { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n1(V.perShare * roll)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${n1(V.ke)}% (rf ${ASJ.dcf.rf}%, beta ${ASJ.dcf.beta}, ERP ${ASJ.dcf.erp}%), terminal growth ${V.terminalGrowth}%; EBITDA margin held near ${ASJ.dcf.fadeMarginTo}%, gross-block additions ${ASJ.dcf.fadeCapexPctTo}% of revenue, growth fading to ${ASJ.dcf.fadeGrowthTo}% by FY42E. Net cash is ${n0(V.netCash / (V.equity) * 100)}% of the equity value.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹ per share, unrounded): cost of equity down the side, terminal growth across', head: ['Ke \\ g', ...GS.map(g => `${n1(g)}%`)], rows: WS.map(w => [`${n1(w)}%`, ...GS.map(g => n1(dcfAt(w, g)))]), source: 'GAM Research; computed in LATENTVIEW.part4b.js from the engine\'s FCFF (src/forecast.js formula).' } },
  { exhibit: { type: 'table', title: `Listed peers (${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'Revenue YoY, Jun-26 qtr', 'P/E (trailing)', 'P/E move vs own median since 23-May-22', 'EV/EBITDA', 'ROE'], rows: [
    ['**Latent View (FY26)**', n0(OWN.mcapCr), n0(OWN.revenue), n1(OWN.ebitdaMargin) + '%', pg('LATENTVIEW'), n1(OWN.pe), pc1(MX.OWN_TRAIL.move), n1(OWN.evEbitda), n1(OWN.roe) + '%'],
    ...PEERS.map(peerRow),
  ], source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (consolidated; FY26 to March). Latent View: our calculation on the last four quarters, market value on ${X.SHARES_ASOF} cr shares; EV/EBITDA uses Screener's cash and investments. There is no listed Indian pure-play analytics peer in our set; these are the house IT services names (PLAYBOOK §7c; Tech Mahindra excluded).` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating}, but for ~₹300, not for the ₹{{dcf.tp|num}} our rule prints`,
  blocks: [
    { callout: `**What you are buying:** a founder-run analytics specialist with US$${n0(Y26.usdRevenueM)} m of revenue, three very large clients, no debt, ₹${n0(BM26.treasuryCr)} cr of treasury (${n0(X.cashPs / price * 100)}% of the share price before obligations) and ~₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr of free cash a year in FY27-29E on our numbers. It has just had its first falling quarter in years (US$ ${pc1(Q1.usdQoQPct)} QoQ) and a new CEO started on 15-Jul-2026.` },
    { callout: `**What you are paying:** ${n1(price / trailEps)}x trailing earnings, ${n1(fwdNow)}x our FY28E and ${n1(X.exCashPe)}x for the business without its cash and treasury income. That is a mid-cap IT multiple for a company we expect to grow EPS ${n0(X.epsCagrFwd)}% a year. The stock commanded more than twice this until January 2026; we do not assume that comes back.` },
    { callout: `**What would change our mind:** on the downside, a second quarter of falling US$ revenue, another top-five client taking work in-house, a large acquisition at a full price, or the Decision Point claim settled near ₹${n0(DP.dispute.claimCr)} cr. On the upside, two quarters of 5%+ sequential growth would make the ${peMult}x our rule gives look less far-fetched. By the rule the stock stays a BUY below ~₹${buyBelow}; on the ₹${n0(flagVal)} we find more believable, below ~₹${n0(flagVal / 1.15)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [1, 2], rows: [
      ['Q2FY27 bounce-back as promised', 'Medium', `QoQ US$ growth (we assume +${ASJ.usdBuild.qoqPct[0]}%; the 12% target needs ~${n1(cqgrNeeded)}% a quarter)`],
      ['Margin holds 20-21% after the wage hike', 'Medium', 'Adjusted EBITDA margin; utilisation; on-site share of AI work'],
      ['Cash put to work: a dividend, buyback or a sensibly priced acquisition', 'Low-medium', 'Board announcements; the letter of intent brokers mention'],
      ['Decision Point dispute settled near the amount provided', 'Unknown', 'Notes to quarterly results'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [1, 2], rows: [
      ['Another top-five client insources or cuts scope (top five = 57% of revenue)', 'Medium', `The 2026 case cost 6-7% of revenue. Each 1 pt of FY28E revenue ≈ ₹${n2(epsG)} of EPS; bear case {{scen.bear.tp|inr}}`],
      ['AI productivity passes to clients faster than new work arrives', 'Medium', 'Management reports 30-80% productivity gains on completed projects, mostly passed on under managed-services contracts'],
      ['Margin slips below 20%', 'Medium', `Each 1 pt of FY28E margin ≈ ₹${n2(eps1pt)} of EPS (~₹${n1(eps1pt * peMult)} a share at ${peMult}x; ~₹${n1(eps1pt * fY.m)} at ${fY.m}x)`],
      ['The multiple does not recover', 'High', `At ${fY.m}x the value is ₹${n0(flagVal)}; at today's ${n1(X.peSepNow)}x on Sep-28E EPS there is no upside beyond earnings growth`],
      ['Decision Point sellers win their claim', 'Unknown', `₹${n1(claimPs)} a share (${n1(claimPs / price * 100)}% of the price) beyond what is provided`],
      ['Treasury spent on a poor acquisition', 'Low-medium', `Goodwill is already ₹${n0(BM26.goodwillCr)} cr; treasury income is ${n0(EPSX[1].share)}% of FY28E EPS`],
      ['Rupee strength', 'Low', 'Nearly all revenue is in US$; each ₹1/US$ ≈ 1% of revenue and more of profit'],
      ['Leadership transition', 'Low-medium', 'New CEO from 15-Jul-2026; the former CEO advises for up to six months'],
    ], source: 'GAM Research; Q1FY27 call; AR FY26' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Read the target with its flag.** The rule gives ${peMult}x; post-break windows give ${fY.m}x-29x (₹${n0(flagVal)}-${n0(29 * fY.eps)}), the DCF ₹${n0(mv('dcf').value)} and the street ₹${n0(medTp)}. All are a ${ratingFor((flagVal / price - 1) * 100)} at ₹${n2(price)}; none depends on rounding.`,
      `**Biggest swing factors:** the multiple (each 1x on Sep-28E EPS ≈ ₹${n1(epsSep28)} a share) and sequential US$ growth in Q2-Q3 FY27.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'US$ revenue, Q1FY27', v: `${pc1(Q1.usdQoQPct)} QoQ`, d: `+${n1(Q1.usdYoYPct)}% YoY` },
      { k: 'Top-five client share', v: '57%', d: 'three clients above 10% each' },
      { k: 'Treasury', v: `₹${n0(BM26.treasuryCr)} cr`, d: `₹${n0(X.cashPs)} a share; no payout so far` },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(fwdNow)}x`, d: `own median since May-22 ${n1(MX.HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `flagged view ~₹${n0(flagVal)} · bear {{scen.bear.tp|inr}}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Data analytics services', 'Work that turns a client\'s data into decisions: building data pipelines, dashboards, forecasts and machine-learning models, and running them.'],
      ['Data engineering', 'Collecting, cleaning and storing data so that it can be analysed; often on cloud platforms such as Databricks.'],
      ['Managed services', 'A contract to run a defined piece of work for a fee, as opposed to supplying people by the hour.'],
      ['Primary AI work', 'The company\'s term for projects where AI (including generative and agentic AI) is the main deliverable.'],
      ['Agentic AI', 'Software that uses AI models to carry out multi-step tasks with limited human direction.'],
      ['Utilisation', 'Share of billable employees\' time that is billed to clients.'],
      ['Adjusted EBITDA', 'The company\'s EBITDA before Decision Point transaction-related costs.'],
      ['Redemption liability', 'The amount recognised for the obligation to buy the remaining shares of a subsidiary (here the last 20% of Decision Point).'],
      ['Emphasis of matter', 'A paragraph in an audit report that draws attention to a disclosure without qualifying the opinion.'],
      ['Treasury / other income', 'Cash, deposits, bonds and funds held by the company, and the interest and gains earned on them.'],
      ['QoQ / YoY', 'Against the previous quarter / against the same quarter a year earlier.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = ½ FY28E + ½ FY29E, the 12-month-forward earnings in Sep-2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own median over the same window to 30-Sep-2026; applied to Latent View\'s own median.'],
      ['Regime break (flagged)', 'A lasting shift in the multiple a stock trades at. Our rule keeps the full window in the base and shows post-break windows as flagged rows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY22': 'IPO in Nov-2021 raised ₹447 cr net; interest on it lifts other income from here.',
  'sales@FY25': 'Decision Point consolidated from 1-Jul-2024 (nine months).',
  'dep@FY25': 'Amortisation of Decision Point intangibles begins.',
  'pat@FY25': 'Net profit is the owners\' share (Screener "Profit for EPS").',
  'sales@FY26': `+${n0(Y26.inrGrowthPct)}% (US$ +${Y26.usdGrowthPct}%): a full year of Decision Point, financial services +93%, weaker rupee.`,
  'otherIncome@FY26': 'Includes a ₹10.1 cr forex gain; treasury income ₹65.2 cr.',
  'sales@Q1FY27': `US$ ${pc1(Q1.usdQoQPct)} QoQ: one-off Decision Point projects ended, a technology client insourced, a one-time volume discount.`,
  'opm@Q1FY27': 'Wage hike (about 8% for ~70% of staff) on lower revenue.',
  'sales@FY27E': `GAM: US$${n1(BUILD[0].usd)} m (+${n1(BUILD[0].usdGrowth)}%) at ~₹${n1(BUILD[0].fx)}; company target ~12%.`,
  'ebitdaMargin@FY27E': 'GAM: Screener basis, below the 20-21% adjusted guidance by ~0.2 pt of transaction costs in Q1.',
  'otherIncome@FY27E': 'GAM: 5% on average treasury, no forex gains.',
  'pat@FY27E': 'GAM: assumes the last 20% of Decision Point is bought for the ₹70.3 cr provided; no minority after that.',
};

module.exports = { valuationTail, risks, glossary, statementNotes };
