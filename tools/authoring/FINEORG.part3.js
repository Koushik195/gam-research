// Fine Organic report, part 3: competitive advantage, Q1FY27 and guidance, growth projects (SEZ, US, Malaysia).
const X = require('./FINEORG.ctx');
const { C, D, F, Q1, SQ, QL, n0, n1 } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const G = Object.fromEntries(C.guidance.map(g => [g.k, g]));

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A narrow moat: approvals, know-how and a wide customer base; no control over input costs',
  blocks: [
    { verdicts: D.moat.map(r => [r[0], r[2], rup(r[1]), r[2] === 'Strong' ? 'Hard for a new entrant to copy quickly' : r[2] === 'Moderate' ? 'Helps, but does not protect margins in a raw-material swing' : 'Growth is capped until new plants run']), head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q4FY26 call; Q1FY27 deck; ICICI Direct (2-Jan-2026); Screener.in; GAM Research' },
    { callout: '**Honest verdict: a narrow moat.** Approvals, process know-how and 950+ customers make Fine\'s position in India very hard to attack, and it has kept a 19-27% EBITDA margin for five years through two raw-material shocks. But it is a price-taker on vegetable oils, smaller than global rivals, and its growth has been limited by its own capacity. The moat protects the franchise, not the earnings line.' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Q1.revenueYoY}%, EBITDA margin ${Q1.ebitdaMargin}%, PAT ₹${n0(Q1.pat)} cr; management still guides flat volumes until the SEZ`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Comment'], wide: [3], rows: [
      ['Revenue', n1(Q1.revenue), n1(Q1.q1fy26.revenue), `+${Q1.revenueYoY}% YoY, +11% QoQ; exports ~60% (+26% YoY per MOSL), domestic +7%`],
      ['Gross margin', `${Q1.grossMargin}%`, '40.4%', 'Higher realisations as vegetable-oil prices rose; raw materials "elevated" vs FY26'],
      ['EBITDA (company)', n1(Q1.ebitda), n1(Q1.q1fy26.ebitda), `${Q1.ebitdaMargin}% (21.0%); above management's 18-20% "sustainable" range; utility costs up on fuel prices`],
      ['Other income', n1(Q1.otherIncome), n1(Q1.q1fy26.otherIncome), 'Q1FY26 had higher exchange gains'],
      ['Exceptional item', '–', n1(Q1.q1fy26.exceptional), 'Q1FY26: Badlapur business-interruption insurance'],
      ['Share of JV profit', n1(Q1.jvShare).replace('-', '−'), '−0.7', 'Thailand and Fine Zeelandia JVs'],
      ['Profit after tax / EPS', `${n1(Q1.pat)} / ₹${Q1.eps}`, `${n1(Q1.q1fy26.pat)} / ₹38.19`, '+18%; +26% excluding the Q1FY26 exceptional (PL adjusted PAT ₹140 cr vs ₹111 cr)'],
    ], source: 'Q1FY27 investor presentation (10-Aug-2026) pp. 23, 34; PL and MOSL result notes (10-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹555-625 cr in FY26, ₹694 cr in Q1FY27', unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'Gross margin: 38-42% in FY26, 45.4% in Q1FY27', unit: 'Gross margin (%)', x: QL, series: [{ name: 'Gross margin', values: SQ.map(q => q.gm), fmt: 'pct' }], labels: 'all', min: 30, max: 50, source: 'Company decks (Q1FY26, Q4FY26, Q1FY27); MOSL (Q2-Q3FY26)' },
    ] },
    { exhibit: { type: 'table', title: 'What management has said (May-August 2026)', head: ['Topic', 'What was said', 'In our numbers'], wide: [1, 2], rows: [
      ['Volumes', rup(G['Volume growth'].v), 'Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}: price in FY27-28, SEZ volume from FY29'],
      ['Margin', rup(G.Margin.v), 'EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}'],
      ['SEZ', rup(G['SEZ (JNPA)'].v), 'Capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr; first revenue late FY28'],
      ['US plant', rup(G['US plant'].v), 'Not modelled (no cost or date by 30-Sep-2026)'],
      ['Malaysia', rup(G.Malaysia.v), 'Not modelled (not completed by 30-Sep-2026)'],
      ['Other', rup(G.Other.v), 'Staff costs rise faster than revenue in FY27-28E'],
    ], source: 'Q4FY26 call (21-May-2026; transcript filed 26-May-2026); Q1FY27 deck (10-Aug-2026)' } },
    { callout: `**So what:** Q1FY27 was the best quarter since FY23 (highest revenue since Q3FY23, highest EBITDA since Q4FY23), but for a reason management itself does not call sustainable: realisations ran ahead of raw-material costs. We assume the margin settles back to ~21% for the rest of FY27 (FY27E {{F.ebitdaMargin.0|pct}}) and EPS of ₹{{F.eps.0|n0}}. We found no Q1FY27 call transcript: Fine holds one results call a year (the CFO also mentions a call after the AGM).` },
  ],
};

const projects = {
  id: 'projects', nav: 'Growth projects', kicker: 'Capacity', title: 'Three projects at once: JNPA SEZ (₹700-750 cr, H2FY28), a US plant (cost not yet set) and Oleofine in Malaysia',
  blocks: [
    { exhibit: { type: 'table', title: 'Projects as they stood on 30-Sep-2026', head: ['Project', 'Status', 'Money', 'Timing', 'Our treatment'], wide: [1, 4], rows: [
      ['JNPA SEZ plant (Fine Organic Industries (SEZ) Pvt Ltd)', 'Land leased; contractors on board; advances released Q4FY26; CWIP ₹62.5 cr (Mar-26)', '₹700-750 cr (phase 1 + base for phase 2); ₹192.5 cr invested in the subsidiary to May-2026', '"Second half of 2028 will be possible"', 'Capex FY27-28E; revenue from late FY28E, first full year FY29E'],
      ['US plant (Fine Organics Americas LLC)', '~160 acres at Jonesville, South Carolina; approvals received; contractors not finalised', 'Not announced (USD1.12 mn infused so far)', '18-24 months after construction starts', 'Not modelled'],
      ['Oleofine Organics Sdn Bhd, Malaysia (80%)', 'Board approval May-2026; completion expected "within the next 3 months", subject to agreements; not completed by 30-Sep-2026', '~MYR34.2 mn (~₹82.9 cr), cash; 50% of it from a promoter group company', 'Pending', 'Not modelled (~₹54 cr revenue, ~2% of group)'],
      ['Thailand JV expansion', 'Plant "running at full scale"; expansion deferred until the SEZ team is free', 'THB22.5 mn (~₹6.2 cr) equity added in FY26', 'After the SEZ', 'Equity-accounted; not modelled'],
    ], source: 'Q4FY26 call (21-May-2026); AR FY26; PL (10-Aug-2026)' } },
    { callout: `**Our reading:** the SEZ alone could, on PL's 3.5x asset-turn assumption, add revenue equal to the whole of today's company at peak, but management will not give a number ("no idea ... the prices are so volatile"), it starts by moving existing export products, and the date has drifted (land in Gujarat was refused after a year, the chairman says). We give it first revenue at the end of FY28 and FY29E revenue of ₹${n0(F.sales[2])} cr; an on-time start and a fast fill is the bull case.` },
  ],
};

module.exports = { moat, guidance, projects };
