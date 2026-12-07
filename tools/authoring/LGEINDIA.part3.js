// LG Electronics India report, part 3: the two segments, the parent and related parties (royalty), competitive advantage.
const X = require('./LGEINDIA.ctx');
const { C, D, SA, SQ, QL, F, A, b, AS, SEG, segM, n0, n1, n2, RP, Q1, royaltyOfEbitda, royaltyOfPbt } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const yrs = [...SA.map(a => a.fy), ...F.years];
const haM = segM('ha'), heM = segM('he');
const yoy = f => SQ.map((q, i) => (i >= 4 ? Math.round((q[f] / SQ[i - 4][f] - 1) * 1000) / 10 : null)).slice(4);

const segments = {
  id: 'segments', nav: 'The two segments', kicker: 'Segments', title: 'Appliances set the profit; televisions gave Q1FY27 its surprise',
  blocks: [
    { h: 'Home Appliances & Air Solution: 74% of revenue, 68% of segment profit' },
    { p: `H&A revenue was ₹${n0(SA[3].haRev)} cr in FY26 (−0.6%) after +16.5% in FY25. The segment result (before depreciation, which the company does not allocate) swung from ${n1(SA[2].haMargin)}% of revenue in FY25 to ${n1(SA[3].haMargin)}% in FY26, and by quarter from 14.4% (Q4FY25) to about 4% (Q3FY26). Three things drive it: the summer (ACs and refrigerators), the rupee and commodity prices, and how much LG spends on the trade. Q1FY27 revenue grew ${n1(Q1.haYoY)}% to ₹${n0(Q1.haRevenue)} cr with every category in double digits, but the margin was flat at ${n1(Q1.haMargin)}%: price rises of 7-10% on new energy-label ACs and "calibrated" rises elsewhere only covered higher costs.` },
    { pair: [
      { type: 'column', title: `H&A revenue: ₹${n0(SA[3].haRev)} cr in FY26, ₹${n0(SEG.ha.revenue[2])} cr in FY29E`, unit: 'Revenue (₹ crore)', x: yrs, series: [{ name: 'H&A revenue', values: [...SA.map(a => a.haRev), ...SEG.ha.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company earnings releases; GAM estimates FY27-29E' },
      { type: 'line', title: `H&A margin: 12.8% in the heatwave year, ${n1(haM[2])}% by FY29E`, unit: 'Segment result before depreciation, % of revenue', x: yrs, series: [{ name: 'H&A margin', values: [...SA.map(a => a.haMargin), ...haM.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 6, max: 15, source: 'Company earnings releases; GAM estimates FY27-29E' },
    ] },
    { p: `**Our forecast.** Revenue +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}}: FY27 has Q1 in hand, easy Q2 and Q3 bases (flat and −10% last year) and a hard Q4 base; FY28-29 add room ACs from Sri City, the Essential entry range, exports and commercial air conditioning. Margin ${n1(haM[0])}% / ${n1(haM[1])}% / ${n1(haM[2])}%: localisation (55% to 65% in three to four years), in-house AC compressors under the import curbs and service contracts help; a weaker rupee, Sri City start-up costs and Samsung, Haier and Voltas do not. We stop short of FY25's 12.8%, which needed a heatwave. Motilal Oswal assumes ~12% and ~13% for FY27-28.` },
    { h: 'Home Entertainment: 26% of revenue, higher but more volatile margins' },
    { p: `HE revenue grew 5.7% to ₹${n0(SA[3].heRev)} cr in FY26 and its margin fell from ${n1(SA[2].heMargin)}% to ${n1(SA[3].heMargin)}%. Then came two strong quarters: Q4FY26 revenue +19.6% (cricket World Cup; margin 13.4% after heavy marketing) and Q1FY27 +${n1(Q1.heYoY)}% to ₹${n0(Q1.heRevenue)} cr with a ${n1(Q1.heMargin)}% margin, the best in our nine-quarter series. TVs grew 25%; sets of 55 inches and above grew 53% and are now half of TV sales; LED signage had its best quarter. Management calls this "structural, not seasonal". We agree on the direction (bigger screens) but not that 19% is the new level: promotions were unusually low and a sports event pulled demand forward.` },
    { pair: [
      { type: 'column', title: 'TV and display growth turned up in Q4FY26', unit: 'Revenue growth year on year (%)', x: QL.slice(4), series: [{ name: 'Home Appliances & Air Solution', values: yoy('haRev'), fmt: 'pct' }, { name: 'Home Entertainment', values: yoy('heRev'), fmt: 'pct' }], labels: 'all', source: 'Company earnings releases' },
      { type: 'line', title: `HE margin: 12-17% over four years; we assume ${n1(heM[1])}%`, unit: 'Segment result before depreciation, % of revenue', x: yrs, series: [{ name: 'HE margin', values: [...SA.map(a => a.heMargin), ...heM.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 10, max: 18, source: 'Company earnings releases; GAM estimates FY27-29E' },
    ] },
    { exhibit: { type: 'table', title: 'Segment forecasts (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['H&A revenue', ...SA.slice(1).map(a => n0(a.haRev)), ...SEG.ha.revenue.map(n0)],
      ['H&A result (before depreciation)', ...SA.slice(1).map(a => n0(a.haResult)), ...SEG.ha.adjEbitda.map(n0)],
      ['H&A margin', ...SA.slice(1).map(a => n1(a.haMargin) + '%'), ...haM.map(v => n1(v) + '%')],
      ['HE revenue', ...SA.slice(1).map(a => n0(a.heRev)), ...SEG.he.revenue.map(n0)],
      ['HE result (before depreciation)', ...SA.slice(1).map(a => n0(a.heResult)), ...SEG.he.adjEbitda.map(n0)],
      ['HE margin', ...SA.slice(1).map(a => n1(a.heMargin) + '%'), ...heM.map(v => n1(v) + '%')],
      ['Unallocated corporate cost', ...SA.slice(1).map(a => n0(-a.corp)), ...AS.unallocated.map(v => n0(-v))],
      { hl: true, cells: ['**EBITDA**', ...SA.slice(1).map(a => `**${n0(a.ebitda)}**`), ...F.ebitda.map(v => `**${n0(v)}**`)] },
      ['EBITDA margin', ...SA.slice(1).map(a => n1(a.ebitdaMargin) + '%'), ...F.ebitdaMargin.map(v => n1(v) + '%')],
    ], source: 'Company earnings releases and AR FY26 note 34 (FY24-FY26, company EBITDA: FY26 ₹2,408 cr vs Screener ₹2,413 cr); GAM estimates. The company calls the segment result "EBIT", but all depreciation is unallocated.' } },
  ],
};

const parent = {
  id: 'parent', nav: 'The parent & royalty', kicker: 'Related parties', title: `The parent takes ${n2(RP.royaltyPctRevenueFy26)}% of revenue as royalty: ₹${n0(RP.royaltyFy26)} cr, ${Math.round(royaltyOfEbitda)}% of EBITDA`,
  blocks: [
    { p: `LG India pays LG Electronics Inc. a royalty for technology and the brand under a licence agreement of July 2017. It paid ₹${n1(RP.royaltyFy26)} cr in FY26 and ₹${n1(RP.royaltyFy25)} cr in FY25, ${n2(RP.royaltyPctRevenueFy26)}% of revenue in both years, equal to ${n1(royaltyOfEbitda)}% of FY26 EBITDA and ${n1(royaltyOfPbt)}% of profit before tax. The 2017 agreement also provided for an "additional royalty" that depended on tax approvals; at Mar-2024 the company disclosed ₹6,744 cr of it as a contingent liability, four and a half times that year's profit. An addendum in November 2024, eleven months before the IPO, fixed the royalty at what had been paid, and the January 2026 Advance Pricing Agreement closed FY14-FY23. So the rate has not risen, and the old claim is gone. But the episode shows who sets the terms.` },
    { exhibit: { type: 'table', title: 'Money flows with the LG group (₹ crore)', head: ['Item', 'FY25', 'FY26', 'Comment'], wide: [3], rows: [
      ['Royalty to LG Electronics Inc.', n1(RP.royaltyFy25), n1(RP.royaltyFy26), `${n2(RP.royaltyPctRevenueFy25)}% and ${n2(RP.royaltyPctRevenueFy26)}% of revenue; rate schedule by product not in the annual report`],
      ['Goods bought from the parent (for resale)', n1(RP.purchasesFromParentFy25), n1(RP.purchasesFromParentFy26), 'Imported finished products; ~53% of traded-goods purchases'],
      ['Payable to the parent at year-end', '395.2', n1(RP.payableToParentMar26), 'Trade payables'],
      ['IT services from LG CNS India', '79.6', '82.5', 'Fellow subsidiary'],
      ['Dividend paid', 'nil', 'nil', 'FY24: interim dividend ₹2,093 cr, all to the parent'],
      ['IPO proceeds (Oct-2025)', '–', '11,605', 'All to the parent; none to the company'],
    ], source: 'AR FY26 notes 24, 28 and 31(B); company presentations; IPO terms' } },
    { callout: `**Verdict:** a royalty of ~1.9% of revenue is not high for an Indian arm that gets global products, OLED and compressor technology and the brand; Indian rules require a shareholder vote when royalty exceeds 5% of revenue, and LG is far below that. The risk is not today's rate but that the rate, the export markets India may serve and the dividend are all decided in Seoul. We score governance amber for that reason, not because of anything in the accounts.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A wide moat in brand, premium share and service; less so in pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(m => [m.source, rup(m.evidence), m.verdict]), source: 'Company presentations and calls; AR FY26; GAM Research' } },
    { callout: '**Honest verdict:** this is one of the stronger consumer franchises in India. Leadership has lasted two decades across four large categories, the service network is hard to copy, and the premium end, where the industry is heading, is where LG is strongest. Two limits: the technology and brand are rented from the parent, and the moat protects share better than margin (FY26 margin fell three points in one bad summer). A wide moat does not make any price a good price.' },
  ],
};

module.exports = { segments, parent, moat };
