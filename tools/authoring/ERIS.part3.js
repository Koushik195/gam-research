// Eris Lifesciences report, part 3: domestic branded formulations (incl. insulin and GLP-1), International (Swiss
// Parenterals), competitive advantage.
const X = require('./ERIS.ctx');
const { C, D, F, n0, n1, SA, SQ, QL, Q1, FY26, BL, LM, build, lineEbitda, mixPct, YRS } = X;
const PR = C.profile, IN = PR.insulin, SE = PR.sema;
const fy25 = SA.find(s => s.fy === 'FY25'), fy26 = SA.find(s => s.fy === 'FY26');

const dbf = {
  id: 'dbf', nav: 'Domestic brands, insulin & GLP-1', kicker: 'Domestic branded formulations', title: `DBF: ${Q1.dbfGrowthPct}% growth in Q1FY27, led by insulin and semaglutide; oral diabetes and cardiac are the laggards`,
  blocks: [
    { p: `DBF revenue grew ${n1((fy26.dbf / fy25.dbf - 1) * 100)}% to ₹${n0(fy26.dbf)} cr in FY26 at a ${fy26.dbfMarginPct}% EBITDA margin, and ${Q1.dbfGrowthPct}% to ₹${n0(Q1.dbfRevenue)} cr in Q1FY27 (margin ${Q1.dbfMarginPct}%, gross margin ${Q1.dbfGrossMarginPct}%). Two newer franchises carry the growth. **Insulin** (₹${IN.erisSalesCr} cr, IQVIA MAT Jun-26): Eris bought Biocon's Indian human-insulin and glargine brands in Apr-2024 with ${IN.shareAtAcquisitionPct}% of the market and has taken it to ${IN.erisSharePct}%, growing ${IN.erisGrowthPct}% while its ₹${n0(IN.representedCr)} cr segment shrank ${Math.abs(IN.representedGrowthPct)}% (IQVIA MAT Jun-26). It now makes insulin at Bhopal (commercial production from Aug-2026), which management expects to lift gross margin from Q3FY27, and plans to launch aspart in CY26 and to enter the faster-growing ₹${n0(IN.analogsCr)} cr analog market later. **Semaglutide** (brand ${SE.brand}): launched in Mar-2026 when the patent expired; ₹${SE.q1SalesCr} cr of sales in Q1FY27 in an ₹${SE.q1MarketCr} cr market, ~${SE.rxSharePct}% of prescriptions and ${SE.valueSharePct}% of value, because Eris priced it low (${SE.pricing}).` },
    { pair: [
      { type: 'column', title: 'DBF revenue, quarterly', unit: '₹ crore', x: QL, series: [{ name: 'DBF', values: SQ.map(q => q.dbf), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company decks' },
      { type: 'line', title: 'DBF EBITDA margin: 35-38%', unit: 'DBF EBITDA ÷ DBF revenue (%)', x: QL, series: [{ name: 'DBF margin', values: SQ.map(q => Math.round(q.dbfEbitda / q.dbf * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 25, max: 45, source: 'Company decks' },
    ] },
    { p: `**Why the margin dipped in Q1FY27.** Gross margin fell 351 bp YoY to ${Q1.grossMarginPct}% (consolidated) as lower-margin biologics grew fastest and the Bhopal plant carried start-up costs. Management guides a DBF EBITDA margin of ~37% for FY27 with H2 above H1. We are more cautious: ${LM.dbf[0]}% in FY27E rising to ${LM.dbf[2]}% by FY29E, because biologics (insulin's EBITDA margin is ~30-31% per management) keep gaining share.` },
    { exhibit: { type: 'table', title: 'DBF: what we model and why', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [5], rows: [
      ['Revenue (₹ cr)', n0(BL.base.dbf), ...build.dbf.map(n0), 'Q1 +14%; guidance 1.3x a ~11% market (~14%); we fade it as OAD and cardiac lag'],
      ['Growth', n1((fy26.dbf / fy25.dbf - 1) * 100) + '%', ...BL.growth.dbf.map(v => v + '%'), ''],
      ['EBITDA margin', fy26.dbfMarginPct + '%', ...LM.dbf.map(v => v + '%'), 'Guided ~37% for FY27; Q1 35%; biologics mix dilutes, Bhopal and scale offset'],
      ['EBITDA (₹ cr)', n0(FY26.dbfEbitda), ...lineEbitda.dbf.map(n0), ''],
      ['Share of revenue', '89%', ...mixPct('dbf').map(v => n0(v) + '%'), ''],
    ], source: 'Company decks; GAM (assumptions.json business lines, checked against the model in ERIS.ctx.js)' } },
  ],
};

const intl = {
  id: 'intl', nav: 'International: Swiss Parenterals', kicker: 'International', title: 'Swiss Parenterals: ₹1,299 cr paid for a ₹350 cr business whose EU plans are on hold; we model flat FY27 and a recovery after',
  blocks: [
    { p: `Eris bought 51% of Swiss Parenterals for ₹638 cr in Feb-2024, 19% more from its own promoters for ₹237.5 cr in Apr-2024, and the last 30% from the founder, Naishadh Shah, for 23.06 lakh Eris shares (₹423 cr) in Jan-2026: ₹1,299 cr in all, of which ₹532 cr sits as goodwill. International revenue was ₹${n0(fy25.intl)} cr in FY25 and ₹${n0(fy26.intl)} cr in FY26 (EBITDA ₹${n0(fy26.intlEbitda)} cr); Q1FY27 was ₹${n0(Q1.intlRevenue)} cr (+${Q1.intlGrowthPct}%) at a ${Q1.intlMarginPct}% margin. In Mar-2026 the Croatian regulator (HALMED) inspected both injectable units for EU-GMP and in Apr-2026 issued non-compliance observations (the company calls them "primarily procedural"). EU shipments and the planned EU contract-manufacturing business (₹120-140 cr of revenue deferred from FY27) wait for a re-inspection; the sites should be audit-ready by Dec-2026. Guidance went from 18-20% growth (May) to "flattish", with margins 200-300 bp lower (July).` },
    { pair: [
      { type: 'column', title: 'International revenue, quarterly', unit: '₹ crore', x: QL, series: [{ name: 'International', values: SQ.map(q => q.intl), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company decks' },
      { type: 'line', title: 'International EBITDA margin', unit: '%', x: QL.slice(2), series: [{ name: 'International margin', values: SQ.slice(2).map(q => Math.round(q.intlEbitda / q.intl * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 45, source: 'Company decks; Q2FY26 derived' },
    ] },
    { exhibit: { type: 'table', title: 'International: what we model', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [5], rows: [
      ['Revenue (₹ cr)', n0(BL.base.intl), ...build.intl.map(n0), 'Flat FY27 (guided); EU and CDMO return in FY28 if re-inspection clears'],
      ['Growth', n1((fy26.intl / fy25.intl - 1) * 100) + '%', ...BL.growth.intl.map(v => v + '%'), 'Below May guidance (18-20%) even after recovery'],
      ['EBITDA margin', n0(fy26.intlEbitda / fy26.intl * 100) + '%', ...LM.intl.map(v => v + '%'), 'Guided 200-300 bp lower in FY27; remediation costs'],
      ['EBITDA (₹ cr)', n0(FY26.intlEbitda), ...lineEbitda.intl.map(n0), ''],
    ], source: 'Company decks and calls; GAM' } },
    { callout: `**Our read:** at our FY29E EBITDA of ₹${n0(lineEbitda.intl[2])} cr, the ₹1,299 cr price is ~${n1(1299 / lineEbitda.intl[2])}x EBITDA three years out, before the capex (Unit-3) still to come. The goodwill test passed at Mar-26 (value in use, 13% WACC, 5% terminal growth), but a second failed EU inspection would test it again. We value Eris on group EPS, so Swiss's weakness is in our numbers rather than a separate write-down.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: narrow, built on specialist-doctor relationships and a biologics capability',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Specialist relationships and brands', `${PR.chronicSharePct}% chronic; ~${n0(PR.mrs)} reps focused on specialists; repeat prescriptions`, '**Moderate**'],
      ['Biologics capability (insulin, GLP-1)', `Own insulin plant (Bhopal), insulin share ${IN.shareAtAcquisitionPct}% → ${IN.erisSharePct}%; ~${SE.rxSharePct}% of semaglutide prescriptions`, '**Moderate, rising**'],
      ['Cost and margin', `DBF EBITDA margin ${fy26.dbfMarginPct}% (FY26); gross margin ~74%`, '**Moderate**'],
      ['Product exclusivity', 'Branded generics: any rival can launch the molecule; in semaglutide management expects 5-6 players to take 65-75% of the market', '**Weak**'],
      ['International / CDMO', 'EU-GMP status lost for now; emerging-market tenders', '**Weak**'],
    ], source: `${D.moat.src}; Q1FY27 deck p5-6` } },
    { exhibit: { type: 'table', title: 'Returns: the deals diluted them', head: ['', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY29E'], rows: [
      ['ROCE (Screener; not forecast: the model\'s capital-return measure is defined differently)', '27%', '25%', '17%', '11%', '12%', '14%', '–', '–'],
      ['ROE (FY27-29E GAM)', '{{A.roe.6|pct}}', '{{A.roe.7|pct}}', '{{A.roe.8|pct}}', '{{A.roe.9|pct}}', '{{A.roe.10|pct}}', '{{A.roe.11|pct}}', '{{F.roe.0|pct}}', '{{F.roe.2|pct}}'],
      ['EBITDA margin', '{{A.ebitdaMargin.6|pct}}', '{{A.ebitdaMargin.7|pct}}', '{{A.ebitdaMargin.8|pct}}', '{{A.ebitdaMargin.9|pct}}', '{{A.ebitdaMargin.10|pct}}', '{{A.ebitdaMargin.11|pct}}', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.2|pct}}'],
    ], source: 'Screener.in; GAM. Company ROCE FY26: 15% (20% before acquisition amortisation); company and Screener differ on the capital base. FY26 ROE includes the ₹150 cr DTL credit' } },
    { callout: `**Verdict:** ${D.moat.verdict}. The margin is the evidence that the franchise is real; the fall in ROCE is the evidence that much of it was bought at full price.` },
  ],
};

module.exports = { dbf, intl, moat };
