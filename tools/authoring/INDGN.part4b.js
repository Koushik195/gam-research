// INDGN report, part 4b: scenarios, DCF detail (with an unrounded sensitivity grid computed from the engine's own cash flows) and
// peers (tail of the valuation chapter), risks and honest summary, glossary, statement notes. As of 30-Sep-2026.
const X = require('./INDGN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, n2, pc1, price, MX, epsSep28, peMult, rating, buyBelow, sellAbove, PEERS, HCP, OWN, PG, shortName, Q1, BUILD, fwdNow, C, ASJ, SG, Y26, medTp } = X;
const pg = s => (PG[s]?.yoy == null ? '–' : pc1(PG[s].yoy));
const peerRow = p => { const r = [...MX.FW.rows, ...MX.FHC.rows].find(x => x.s === p.symbol); return [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', pg(p.symbol), n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), n1(p.roe) + '%']; };
// Unrounded DCF grid from the engine's own cash flows (same formula as src/forecast.js)
const roll = Math.pow(1 + V.ke / 100, (ASJ.dcf.rollForwardMonths ?? 6) / 12), last = V.rows.at(-1), NY = V.rows.length;
const dcfAt = (w, g) => { const pv = V.rows.reduce((s, r, k) => s + r.fcff / Math.pow(1 + w / 100, k + 0.5), 0), tv = last.fcff * (1 + g / 100) / ((w - g) / 100) / Math.pow(1 + w / 100, NY);
  return (pv + tv + V.netCash) / F.shares * roll; };
const WS = [-1, -0.5, 0, 0.5, 1].map(x => V.wacc + x), GS = [-1, -0.5, 0, 0.5, 1].map(x => V.terminalGrowth + x);
if (Math.abs(dcfAt(V.wacc, V.terminalGrowth) - V.perShare * roll) > 0.01) throw new Error('INDGN DCF grid does not reproduce the engine');
const t = 1 - ASJ.taxRate[1] / 100, eps1pt = 0.01 * F.sales[1] * t / F.shares, epsG = 0.01 * F.sales[1] * (F.ebitdaMargin[1] / 100) * t / F.shares;
const SQ = SG.quarterly;

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2 pts and EBITDA margin +1 pt a year vs base; multiple ${MX.MULT.pe.bull}x (Indegene's 75th-percentile forward P/E since Nov-2024 × the sector factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `US$ +${BUILD.map(r => n1(r.usdGrowth)).join('% / +')}% (FY27-29E); EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%; ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3 pts and EBITDA margin −1.5 pts a year vs base; multiple ${MX.MULT.pe.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research. The bull case does not reach the street\'s median (₹' + n0(medTp) + '): that needs a multiple above the stock\'s own 75th percentile after the sector de-rating.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Plus: net cash at Mar-27E (after leases and earn-outs)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', `${n1(V.perShare)}`],
    { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n1(V.perShare * roll)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${n1(V.ke)}% (rf ${ASJ.dcf.rf}%, beta ${ASJ.dcf.beta}, ERP ${ASJ.dcf.erp}%), terminal growth ${V.terminalGrowth}%; EBITDA margin held near ${ASJ.dcf.fadeMarginTo}%, gross-block additions fade to ${ASJ.dcf.fadeCapexPctTo}% of revenue, growth to ${ASJ.dcf.fadeGrowthTo}% by FY42E.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹ per share, unrounded): cost of capital down the side, terminal growth across', head: ['Ke \\ g', ...GS.map(g => `${n1(g)}%`)], rows: WS.map(w => [`${n1(w)}%`, ...GS.map(g => n1(dcfAt(w, g)))]), source: 'GAM Research; computed in INDGN.part4b.js from the engine\'s FCFF (src/forecast.js formula).' } },
  { exhibit: { type: 'table', title: 'Listed peers (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'Revenue YoY, Jun-26 qtr', 'P/E (trailing)', 'P/E move vs own median since 13-Nov-24', 'EV/EBITDA', 'ROE'], rows: [
    ['**Indegene (FY26)**', n0(OWN.mcapCr), n0(OWN.revenue), n1(OWN.ebitdaMargin) + '%', pg('INDGN'), n1(OWN.pe), '–', n1(OWN.evEbitda), n1(OWN.roe) + '%'],
    ...PEERS.map(peerRow), ...HCP.map(peerRow),
  ], source: 'Screener.in, trailing multiples at the NSE close on 30-Sep-2026 (consolidated; FY26 to March). Indegene: our calculation on the last four quarters, market value on 24.09 cr issued shares. Healthcare/BPM names are the sensitivity set.' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good business at a full price; ${rating} at ${n1(fwdNow)}x FY28E, a whisker from HOLD`,
  blocks: [
    { callout: `**What you are buying:** a specialist that does regulated commercial and medical work for all of the top-20 drug makers, growing again (US$ +${n1(Q1.usdYoYPct)}% in Q1FY27, ~half organic), with net cash, ~₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr of free cash a year in FY27-29E on our numbers, and EPS we expect to compound ~${n0(X.epsCagrFwd)}% a year to FY29E as the margin recovers.` },
    { callout: `**What you are paying:** ${n1(price / X.trailEps)}x trailing earnings, ${n1(fwdNow)}x our FY28E and ${n1(price / epsSep28)}x Sep-28E. The street's ₹620-750 targets use ~25x FY28E: Indegene's own median since listing, before the whole IT sector de-rated by ~29%. We apply that de-rating. If you believe Indegene is exempt from the AI discount, the street is right; we do not yet see the evidence (the outcome deal starts in Q3FY27).` },
    { callout: `**What would change our mind:** the 19-20% margin delivered in Q4FY27 with organic growth in the mid-teens, outcome-based revenue that lifts margins, or a price below ~₹${buyBelow} (BUY) or ~₹${sellAbove} (HOLD). On the downside: a top-5 client cutting scope at the calendar-2027 renewals, or another large cash acquisition before the FY26 deals show their margins.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [1, 2], rows: [
      ['Margin back to 19-20% in Q4FY27 as promised', 'Medium', 'Quarterly EBITDA margin; Q3 revenue from the outcome deal'],
      ['Organic constant-currency growth above 15%', 'Medium', 'QoQ US$ growth; US$1 m+ client count'],
      ['AI products (Tectonic, Agentic AOR) disclosed as material revenue', 'Low-medium', 'Disclosure in fact sheets'],
      ['IT sector re-rates', 'Unknown', 'Our sector factor is re-measured at each update'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [1, 2], rows: [
      ['GenAI price deflation outruns volume', 'Medium', `Each 1 pt of FY28E revenue growth ≈ ₹${n2(epsG)} of EPS; bear case {{scen.bear.tp|inr}}`],
      ['A top-5 client cuts scope (top 5 = ' + SQ.top5Pct.at(-1) + '% of revenue)', 'Medium', 'A 25% cut at a ~7% client ≈ 2% of revenue and ~4% of EPS'],
      ['Margin recovery slips', 'Medium', `Each 1 pt of FY28E margin ≈ ₹${n2(eps1pt)} of EPS (~₹${n1(eps1pt * peMult)} a share at ${peMult}x)`],
      ['Rupee strength', 'Low-medium', '~85% of revenue in US$; each ₹1/US$ ≈ 1% of revenue'],
      ['Acquisition integration; earn-outs above fair value', 'Medium', `Goodwill ₹${n0(X.BM26.goodwillCr)} cr; earn-outs ₹${n0(X.BM26.contingentConsiderationCr)} cr`],
      ['Large holders sell (Nadathur 21.9%, executives)', 'Low-medium', 'Short-term price pressure through blocks'],
      ['US pharma policy (drug pricing, MFN) cuts commercial budgets', 'Low-medium', 'Management calls the outlook stable'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${buyBelow}** and move to HOLD below ~₹${sellAbove} on today's numbers.`,
      `**Biggest swing factors:** the multiple (each 1x on Sep-28E EPS ≈ ₹${n1(epsSep28)} a share; 18x would be a HOLD) and the margin (each 1 pt in FY28-29E ≈ ₹${n2(eps1pt)} of EPS).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'US$ growth, Q1FY27', v: `+${n1(Q1.usdYoYPct)}%`, d: 'about half organic' },
      { k: 'EBITDA margin (Screener)', v: '16.4%', d: 'promise: 19-20% by Q4FY27' },
      { k: 'Top-5 client share', v: `${SQ.top5Pct.at(-1)}%`, d: `${SQ.top5Pct[0]}% a year earlier` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(price / epsSep28)}x`, d: `own median since Nov-24 ${n1(MX.HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Commercialisation', 'Everything a drug maker does to launch and sell a medicine: marketing content, campaigns to doctors, sales-force support, market access.'],
      ['Omnichannel', 'Reaching doctors through several coordinated channels (sales reps, email, websites, events) with consistent messages.'],
      ['MLR review', 'Medical, legal and regulatory review that every promotional asset must pass before use.'],
      ['Medical writing', 'Clinical study reports, regulatory submissions and scientific publications.'],
      ['Pharmacovigilance', 'Collecting, assessing and reporting side effects (adverse events) of medicines.'],
      ['Output / outcome-based pricing', 'Paid per unit of work delivered (an asset, a case) or by a result (e.g. a sales uplift), not per person.'],
      ['ACV', 'Annual contract value.'],
      ['Net revenue retention (NRR)', 'This year\'s revenue from last year\'s clients ÷ last year\'s revenue from them.'],
      ['TCPA', 'The US Telephone Consumer Protection Act; the class action alleges unsolicited fax advertisements.'],
      ['Transfer pricing / MAP', 'Tax rules on prices between group companies in different countries / the treaty process for resolving disputes between tax authorities.'],
      ['Earn-out', 'Part of an acquisition price paid later if targets are met.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = ½ FY28E + ½ FY29E, the 12-month-forward earnings in Sep-2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own median over the same window to 30-Sep-2026; applied to Indegene\'s own median.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'Pre-IPO year: a −₹102 cr other-income line on Screener turned the year into a loss; the cause is not in our sources.',
  'sales@FY22': 'Pandemic-era boom in digital pharma marketing.',
  'ebitdaMargin@FY22': 'Margin fell from FY21\'s 23.8%; the cause is not broken out in our sources.',
  'interest@FY23': 'Borrowings rose to ₹502 cr at Mar-23 (repaid from the May-2024 IPO proceeds).',
  'sales@FY24': 'Growth slowed to ~12% (FY24) and ~10% (FY25) after the pandemic boom.',
  'pat@FY25': 'Lower interest after the IPO-funded debt repayment; higher treasury income.',
  'sales@FY26': `+${n1(Y26.inrGrowthPct)}%: BioPharm from Oct-2025 (~₹194 cr), Cake, Warn, a weaker rupee; organic cc ~${Y26.organicCcPct}%.`,
  'dep@FY26': 'Amortisation of BioPharm, Warn and Cake intangibles.',
  'otherIncome@FY26': 'After the ₹20.3 cr TCPA provision and FX mark-to-market losses (Screener nets both here).',
  'pat@FY26': 'Lower margin, higher D&A, TCPA provision; adjusted PAT ₹458 cr.',
  'sales@Q3FY26': 'BioPharm consolidated from 1-Oct-2025.',
  'dep@Q3FY26': 'Acquired intangibles from BioPharm.',
  'otherIncome@Q4FY26': 'Net of the ₹20.3 cr TCPA provision and FX marks.',
  'opm@Q2FY26': 'Go-to-market investments from Oct-2025 and deal costs.',
  'sales@Q1FY27': '+26.5% in US$ (+2.5% QoQ); BioPharm and Cake not in the base quarter.',
  'sales@FY27E': `GAM: US$${n0(BUILD[0].usd)} m (+${n1(BUILD[0].usdGrowth)}%) at ~₹${n1(BUILD[0].fx)}.`,
  'ebitdaMargin@FY28E': 'GAM: 19%, the band management guides to for Q4FY27, held.',
  'pat@FY27E': 'GAM: margin recovery in H2, no FX or exceptional items.',
};

module.exports = { valuationTail, risks, glossary, statementNotes };
