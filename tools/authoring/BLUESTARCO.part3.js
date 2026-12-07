// Blue Star report, part 3: the segments (projects and commercial AC, unitary products, professional electronics) and
// the competitive-advantage scorecard.
const X = require('./BLUESTARCO.ctx');
const { D, SA, SQ, QL, F, AS, SEG, segM, n0, n1, Q1, G } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const yrs = [...SA.map(a => a.fy), ...F.years];
const eM = segM('emp'), uM = segM('up'), pM = segM('pe');
const yoy = f => SQ.map((q, i) => (i >= 4 ? Math.round((q[f] / SQ[i - 4][f] - 1) * 1000) / 10 : null)).slice(4);
const r1 = v => Math.round(v * 10) / 10;

const segments = {
  id: 'segments', nav: 'The segments', kicker: 'Segments', title: 'Projects carry the growth; room ACs set the swings in profit',
  blocks: [
    { h: 'Electro-Mechanical Projects & Commercial AC: 55% of revenue, half of segment profit' },
    { p: `Segment revenue grew from ₹${n0(SA[0].empRev)} cr in FY21 to ₹${n0(SA[5].empRev)} cr in FY26 (+12.8% in FY26) and ${n1(Q1.empYoY)}% in Q1FY27 to ₹${n0(Q1.empRev)} cr. EBIT margin has been ${n1(SA[3].empEbitMargin)}% (FY24), ${n1(SA[4].empEbitMargin)}% (FY25) and ${n1(SA[5].empEbitMargin)}% (FY26); Q1FY27 ${n1(Q1.empMargin)}%. Management guides 6.5-7% and refuses to promise more even as data centres grow, because infrastructure projects being closed carry low margins and fixed-price contracts absorb cost escalation. Data centres changed the order book: Segment 1 order inflow was ₹${n0(Q1.orderInflowS1)} cr in Q1 (+${Q1.orderInflowS1YoY}%), ~₹1,500 cr of it data-centre MEP, while offices, factories and infrastructure were deferred.` },
    { pair: [
      { type: 'column', title: `EMP & CAC revenue: ₹${n0(SA[5].empRev)} cr in FY26, ₹${n0(SEG.emp.revenue[2])} cr in FY29E`, unit: 'Revenue (₹ crore)', x: yrs, series: [{ name: 'Revenue', values: [...SA.map(a => Math.round(a.empRev)), ...SEG.emp.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates FY27-29E' },
      { type: 'line', title: `EMP & CAC EBITDA margin: 8.7% peak in FY25; we assume ${n1(eM[1])}%`, unit: 'Segment EBITDA (result + depreciation), % of revenue', x: yrs, series: [{ name: 'EMP & CAC', values: [...SA.map(a => a.empMargin), ...eM.map(r1)], fmt: 'pct' }], labels: 'all', min: 5, max: 10, source: 'Annual reports (segment notes); GAM estimates' },
    ] },
    { p: `**Our forecast.** Revenue +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}}: the record order book and data-centre revenue (guided ~₹1,350-1,400 cr in FY27 and ~₹2,100 cr in FY28) against slow non-data-centre orders. EBITDA margin ${n1(eM[0])}% / ${n1(eM[1])}% / ${n1(eM[2])}%, i.e. EBIT of ~7.0-7.3%: the top of guidance. ${rup(G.dataCentre)}.` },
    { h: 'Unitary Products: 43% of revenue, a margin that moved from 10.4% to 2.9% in one quarter' },
    { p: `Room ACs are most of this segment; commercial refrigeration (deep freezers for ice-cream makers, cold rooms, water coolers) is the rest. Revenue rose from ₹${n0(SA[0].upRev)} cr (FY21) to ₹${n0(SA[4].upRev)} cr in the FY25 heatwave, then fell 5.1% to ₹${n0(SA[5].upRev)} cr in FY26. EBIT margin was 7.8-8.4% over FY23-FY26. Q4FY26 reached 10.4% because advertising was held back before a late summer; Q1FY27 collapsed to ${n1(Q1.upMargin)}% as Blue Star spent on consumer finance, schemes and advertising to win back the ~50bp of share it lost in April, and passed on only ~${Q1.costPassedPct}% of a ~${Q1.costNeededPct}% cost rise. Management says Jan-Jun 2026 averaged ~7% and guides over 6.5% for FY27.` },
    { pair: [
      { type: 'column', title: 'Growth by segment, year on year', unit: 'Revenue growth (%)', x: QL.slice(4), series: [{ name: 'EMP & Commercial AC', values: yoy('empRev'), fmt: 'pct' }, { name: 'Unitary Products', values: yoy('upRev'), fmt: 'pct' }], labels: 'all', source: 'Earnings-call CFO remarks' },
      { type: 'line', title: `Unitary EBITDA margin: 9.5% in FY25-26; we assume ${n1(uM[0])}% then ${n1(uM[2])}%`, unit: 'Segment EBITDA (result + depreciation), % of revenue', x: yrs, series: [{ name: 'Unitary Products', values: [...SA.map(a => a.upMargin), ...uM.map(r1)], fmt: 'pct' }], labels: 'all', min: 5, max: 11, source: 'Annual reports (segment notes); GAM estimates' },
    ] },
    { p: `**Our forecast.** Revenue +{{as.segments.1.growth.0|pct0}} / +{{as.segments.1.growth.1|pct0}} / +{{as.segments.1.growth.2|pct0}} on weak FY26 bases and room-AC penetration. EBITDA margin ${n1(uM[0])}% / ${n1(uM[1])}% / ${n1(uM[2])}%, i.e. EBIT of 6.5% (guidance), 7.5% and 7.8%: below the FY23-FY26 average of ~8%, because the Q1 episode showed that Blue Star chooses share over margin when competitors discount. **Professional Electronics** (₹${n0(SA[5].peRev)} cr, 2.5%) is shrinking as MedTech waits for regulation; we hold it flat at a ${n1(pM[0])}% EBITDA margin.` },
    { exhibit: { type: 'table', title: 'Segment forecasts (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['EMP & CAC revenue', ...SA.slice(3).map(a => n0(a.empRev)), ...SEG.emp.revenue.map(n0)],
      ['EMP & CAC EBITDA', ...SA.slice(3).map(a => n0(a.empEbitda)), ...SEG.emp.adjEbitda.map(n0)],
      ['  margin', ...SA.slice(3).map(a => n1(a.empMargin) + '%'), ...eM.map(v => n1(v) + '%')],
      ['Unitary revenue', ...SA.slice(3).map(a => n0(a.upRev)), ...SEG.up.revenue.map(n0)],
      ['Unitary EBITDA', ...SA.slice(3).map(a => n0(a.upEbitda)), ...SEG.up.adjEbitda.map(n0)],
      ['  margin', ...SA.slice(3).map(a => n1(a.upMargin) + '%'), ...uM.map(v => n1(v) + '%')],
      ['Prof. Electronics revenue', ...SA.slice(3).map(a => n0(a.peRev)), ...SEG.pe.revenue.map(n0)],
      ['Prof. Electronics EBITDA', ...SA.slice(3).map(a => n0(a.peEbitda)), ...SEG.pe.adjEbitda.map(n0)],
      ['Unallocated corporate cost', ...SA.slice(3).map(a => n0(-a.corp)), ...AS.unallocated.map(v => n0(-v))],
      { hl: true, cells: ['**EBITDA**', ...SA.slice(3).map(a => `**${n0(a.ebitda)}**`), ...F.ebitda.map(v => `**${n0(v)}**`)] },
      ['EBITDA margin', ...SA.slice(3).map(a => n1(a.ebitdaMargin) + '%'), ...F.ebitdaMargin.map(v => n1(v) + '%')],
    ], source: 'Annual reports FY24 and FY26 (segment notes: result plus segment depreciation); Screener.in EBITDA; GAM estimates. Blue Star allocates depreciation to segments, so its reported segment result is EBIT.' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A narrow moat: execution and references in projects; a respected brand without pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(m => [m.source, rup(m.evidence), m.verdict]), source: 'Company calls and presentations; Emkay and PL Capital (Aug-2026); GAM Research' } },
    { callout: '**Honest verdict:** Blue Star is a well-run, trusted name with real skills in designing and executing complex cooling projects, which is why data-centre owners pick it. That is a narrow moat: it wins share, not price. In room ACs the brand is respected but not dominant (No. 3-4 by value), and Q1FY27 showed it cannot raise prices when rivals do not. We do not see a moat that justifies paying a consumer-franchise multiple for a contractor\'s margin.' },
  ],
};

module.exports = { segments, moat };
