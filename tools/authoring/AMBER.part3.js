// Amber Enterprises report, part 3: the three divisions (with the Oppo phone build inside Electronics) and the moat scorecard.
const X = require('./AMBER.ctx');
const { D, SA, SQ, QL, SEG, segM, EB, elOrg, elPh, n0, n1, F } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');

const segments = {
  id: 'segments', nav: 'The three divisions', kicker: 'Divisions', title: 'Consumer Durables pays the bills, Electronics is the growth, Railways the high-margin niche',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue peaks in the Jan-Jun AC season', unit: 'Divisional revenue (₹ crore)', x: QL, series: [{ name: 'Consumer Durables', values: SQ.map(q => q.cdRev), fmt: 'num' }, { name: 'Electronics', values: SQ.map(q => q.elRev), fmt: 'num' }, { name: 'Railway & Defence', values: SQ.map(q => q.rlRev), fmt: 'num' }], minLabel: 600, source: 'Company presentations Q1FY25-Q1FY27' },
      { type: 'line', title: 'Electronics margin up from ~6% to ~11%; railway margin down', unit: 'Divisional operating EBITDA margin (%)', x: QL, series: [{ name: 'Consumer Durables', values: SQ.map(q => q.cdMargin), fmt: 'pct' }, { name: 'Electronics', values: SQ.map(q => q.elMargin), fmt: 'pct' }, { name: 'Railway & Defence', values: SQ.map(q => q.rlMargin), fmt: 'pct' }], labels: 'last', min: 0, max: 26, source: 'Company presentations' },
    ] },
    { h: 'Consumer Durables: growth with the industry, margin set by the season' },
    { p: `Revenue ₹${n0(SA[1].cdRev)} cr (FY23), ₹${n0(SA[2].cdRev)} cr (FY24), ₹${n0(SA[3].cdRev)} cr (FY25), ₹${n0(SA[4].cdRev)} cr (FY26). In FY26 the RAC industry was roughly flat after a weak summer and Amber still grew 14% by adding customers and light commercial ACs. Q1FY27 grew 8% on a high base; margin was 7.8% because compressors and copper had been stocked before a quality-control order and the mix was premium, which management told investors not to extrapolate. Guidance is growth in line with the industry (13-15%). We model +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}} at {{as.segments.0.marginPct.0|pct}} / {{as.segments.0.marginPct.1|pct}} / {{as.segments.0.marginPct.2|pct}} margins. Risks: a cool summer, brands insourcing, and the BEE tonnage-label change (Jul-2026) that left mixed stock in the channel into Diwali.` },
    { h: 'Electronics: PCBs and industrial products for margin, Oppo phones for volume' },
    { p: `Revenue ₹${n0(SA[1].elRev)} cr (FY23) to ₹${n0(SA[4].elRev)} cr (FY26) and operating margin 4.5% to 8.8%, helped by bare PCBs (Ascent from Feb-2024) and the FY26 acquisitions. Q1FY27: +29% to ₹985 cr at a 10.8% margin even though bare-PCB margins fell to ~12% (from ~16%) as copper-clad laminate prices rose. Guidance: ~40% growth in FY27 and double-digit margins. We split the division into a non-phone business (+${EB.organicGrowth[0]}% / +${EB.organicGrowth[1]}% / +${EB.organicGrowth[2]}% at ${EB.organicMargin[0]}% / ${EB.organicMargin[1]}% / ${EB.organicMargin[2]}%) and Oppo phones from FY28E.` },
    { exhibit: { type: 'table', title: 'Our Electronics build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Non-phone Electronics revenue', n0(SA[4].elRev), ...elOrg.map(n0)],
      ['Oppo phones (mn units)', '–', ...EB.phonesMn.map(v => (v ? n1(v) : '–'))],
      ['Phone revenue at ~₹' + n0(EB.revPerPhone) + ' a phone (sale basis)', '–', ...elPh.map(v => (v ? n0(v) : '–'))],
      { hl: true, cells: ['**Electronics revenue (model)**', `**${n0(SA[4].elRev)}**`, ...SEG.el.revenue.map(v => `**${n0(v)}**`)] },
      ['Operating EBITDA', n0(SA[4].elOp), ...SEG.el.adjEbitda.map(n0)],
      ['Margin', n1(SA[4].elMargin) + '%', ...segM('el').map(v => n1(v) + '%')],
    ], source: 'Company presentations; Oppo volumes and margin from the business-update call (20-Jun-2026) and the Q1FY27 call; revenue per phone is our assumption (see data gaps). GAM estimates.' } },
    { callout: `**Phones change the shape, not the profit.** Oppo phones would add ~₹${n0(elPh[1])} cr of revenue in FY28E (a third of group revenue) but only ~₹${n0(elPh[1] * EB.phoneMargin[1] / 100)} cr of EBITDA (${EB.phoneMargin[1]}%). If Oppo chooses job work, revenue would be far lower and EBITDA much the same (management). Group EBITDA margin therefore falls from {{F.ebitdaMargin.0|pct}} in FY27E to {{F.ebitdaMargin.1|pct}} in FY28E in our model; that is mix, not a deterioration.` },
    { h: 'Railway Sub-systems & Defence: the best margins, now squeezed' },
    { p: `Revenue ₹${n0(SA[1].rlRev)} cr (FY23) to ₹${n0(SA[4].rlRev)} cr (FY26); margin 23.5% to 16.8%, and 11.3% in Q1FY27 as the first trains of new orders were supplied with bought-out parts before plant approvals, copper and the rupee moved against fixed-price Indian Railways tenders, and Haryana raised minimum wages 35%. Order book ₹2,750 cr+; the Faridabad greenfield plant is running; the Yujin JV (brakes, couplers) should start in H2FY27 after RDSO approval. Guidance: +30-35% revenue, 15-16% margin in FY27. We model +{{as.segments.2.growth.0|pct0}} / +{{as.segments.2.growth.1|pct0}} / +{{as.segments.2.growth.2|pct0}} at {{as.segments.2.marginPct.0|pct}} / {{as.segments.2.marginPct.1|pct}} / {{as.segments.2.marginPct.2|pct}}.` },
    { exhibit: { type: 'table', title: 'Division forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Consumer Durables revenue', n0(SA[4].cdRev), ...SEG.cd.revenue.map(n0)], ['  margin', n1(SA[4].cdMargin) + '%', ...segM('cd').map(v => n1(v) + '%')],
      ['Electronics revenue', n0(SA[4].elRev), ...SEG.el.revenue.map(n0)], ['  margin', n1(SA[4].elMargin) + '%', ...segM('el').map(v => n1(v) + '%')],
      ['Railway & Defence revenue', n0(SA[4].rlRev), ...SEG.rl.revenue.map(n0)], ['  margin', n1(SA[4].rlMargin) + '%', ...segM('rl').map(v => n1(v) + '%')],
      ['Divisional operating EBITDA', n0(SA[4].opEbitda), ...F.years.map((_, i) => n0(SEG.cd.adjEbitda[i] + SEG.el.adjEbitda[i] + SEG.rl.adjEbitda[i]))],
      ['less: ESOP, JV results, non-operating items', n0(SA[4].opEbitda - X.A.ebitda[X.b]), '{{as.unallocated.0|num}}', '{{as.unallocated.1|num}}', '{{as.unallocated.2|num}}'],
      { hl: true, cells: ['**EBITDA (Screener basis)**', `**${n0(X.A.ebitda[X.b])}**`, '**{{F.ebitda.0|num}}**', '**{{F.ebitda.1|num}}**', '**{{F.ebitda.2|num}}**'] },
    ], source: 'Company presentations; GAM estimates' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real scale and component depth, but no pricing power',
  blocks: [
    { verdicts: D.moat.map(([a, e, s]) => [a, s.startsWith('Real') ? 'Moderate' : s.startsWith('Sticky') ? 'Moderate' : s.startsWith('Potentially') ? 'Building' : 'Moderate', rup(e), rup(s)]), head: ['Source', 'Strength', 'Evidence', 'Verdict'], title: 'Competitive advantage scorecard', source: 'Company filings and calls; GAM Research' },
    { callout: '**Honest verdict:** Amber has a cost and capability edge in AC components and a growing technical edge in PCBs and railway parts, but no pricing power: brands pass commodity moves through with a lag and can dual-source or insource. Returns on capital (8-14% ROCE over FY21-FY26) say the moat has not yet produced excess returns. The PCB bet could change that; it is unproven.' },
  ],
};

module.exports = { segments, moat };
