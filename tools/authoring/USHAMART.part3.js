// Usha Martin report, part 3: product chapters (wire ropes; wire and LRPC), geography and the overseas network, moat scorecard.
const X = require('./USHAMART.ctx');
const { C, D, SA, SQ, QL, n0, n1, PB, F } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const q = C.q1fy27, yrs = SA.map(a => a.fy), A26 = SA.at(-1), A22 = SA[0];
const cagr = (a, z, n) => (Math.pow(z / a, 1 / n) - 1) * 100;

const ropes = {
  id: 'ropes', nav: 'Wire ropes', kicker: 'Product: wire ropes (73%)', title: `Wire ropes: revenue +${Math.round(cagr(A22.rope, A26.rope, 4))}% a year since FY22, but tonnes only +2% in FY26; growth comes from mix and price`,
  blocks: [
    { p: `Rope revenue rose from ₹${n0(A22.rope)} cr (FY22) to ₹${n0(A26.rope)} cr (FY26) and ₹${q.wireRope} cr in Q1FY27 (+18%). Tonnes did not keep up: ${SA.at(-2).volRope} kt in FY25, ${A26.volRope} kt in FY26 (+2%), and 26 kt in each of Q1FY26, Q4FY26 and Q1FY27. Realisations did the work: ~₹1.9 lakh per tonne in India and ₹3.7-3.8 lakh abroad in Q1FY27 (PL: blended rope NSR ₹2.91 lakh, +7% QoQ). In Q1FY27 India rope volume grew ~12% (value ~21%) on cranes, elevators and fishing; the US and Europe grew on elevators, mining, oil and offshore renewables; the Middle East fell ~28% (about 1,000 t a quarter) as Saudi projects stalled and ports stopped working (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: 'Rope revenue: ₹1,640 cr (FY22) to ₹2,683 cr (FY26)', unit: '₹ crore', x: yrs, series: [{ name: 'Wire rope', values: SA.map(a => a.rope), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Quarterly rope revenue: ₹757 cr in Q1FY27', unit: '₹ crore', x: QL, series: [{ name: 'Wire rope', values: SQ.map(s => s.rope), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { p: `**What is next.** Management guides 10-12% volume growth (including the Middle East at today's level) and ~15% value growth in FY27 (Q1FY27 call). Capacity is ~140 kt at ~75% use, so volume is a demand question, except in elevator ropes, where Usha Martin is short of capacity: 6,000 tpa is being added from Oct-2026 to Q1FY28. We model rope revenue of ₹${n0(PB.rope[0])} cr (+13%), ₹${n0(PB.rope[1])} cr and ₹${n0(PB.rope[2])} cr for FY27-29E.` },
    { callout: '**Our view:** the mix shift is real and sticky (approvals, replacement cycles), but we are sceptical of 10-12% volume in FY27 after a flat Q1 and a war in the region that was meant to deliver the growth. Our FY27E revenue (+12%) assumes realisations hold and volumes grow mid-single digits.' },
  ],
};

const wireLrpc = {
  id: 'wire-lrpc', nav: 'Wire and LRPC', kicker: 'Products: wire (11%) and LRPC (8%)', title: 'Wire is growing fast; black LRPC is a commodity being replaced by plasticated strand',
  blocks: [
    { p: `**Wire and strand** revenue grew from ₹${n0(SA[2].wire)} cr (FY24) to ₹${n0(A26.wire)} cr (FY26, +24%) and ₹${q.wire} cr in Q1FY27 (+32%; volume +19%) at ~₹85,000 a tonne: springs, tyre bead and cord, cables, galvanised and GALSTAR zinc-aluminium wire, now exported to Europe for automotive and rockfall-protection uses. EU CBAM already covers wire (HS 7217) and will cover ropes (HS 7312) from FY28; management has hired consultants to measure the cost (Q1FY27 call). **LRPC** revenue fell from ₹${n0(A22.lrpc)} cr (FY22) to ₹${n0(A26.lrpc)} cr (FY26) as Usha Martin walked away from commodity black strand (~48 kt, flat) and moved to plasticated strand for stay cables: ~2,500 t in FY26, a 3,500-4,000 t target for FY27 and full use of 6,000 t in FY28; the first export order came in Q1FY27, and a large global customer has approved it verbally. Blended LRPC realisation was ~₹79,000 a tonne in Q1FY27, but black-LRPC prices fell at end-June.` },
    { pair: [
      { type: 'column', title: 'Wire & strand: ₹274 cr (FY24) to ₹408 cr (FY26)', unit: '₹ crore', x: yrs, series: [{ name: 'Wire & strand', values: SA.map(a => a.wire), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'LRPC: ₹502 cr (FY22) to ₹308 cr (FY26)', unit: '₹ crore', x: yrs, series: [{ name: 'LRPC', values: SA.map(a => a.lrpc), fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM Research (FY26 from 9M + Q4)' },
    ] },
    { callout: `**Our view:** wire is the second growth engine but earns commodity-like realisations; LRPC is small and low-margin, so its decline lifts the average margin (Q4FY26 call). We model wire +22% / +15% / +12% and LRPC +8% / +8% / +6% (₹${n0(PB.wire[2])} cr and ₹${n0(PB.lrpc[2])} cr in FY29E).` },
  ],
};

const geography = {
  id: 'geography', nav: 'Overseas network', kicker: 'Geography', title: '57% of revenue abroad: Europe works, the Middle East is hurt, Thailand loses money',
  blocks: [
    { p: `Revenue outside India rose from 51% (FY22) to 57% (FY26 and Q1FY27). **Europe** (~27% of Q1FY27 revenue) is the largest overseas market: UK and Netherlands rigging shops and service centres, Brunton Shaw, a 10-12% share, and room in Germany, Italy, Denmark and Norway. **The Americas** (9%) is under-penetrated (sub-5% share) and growing in elevator and mining ropes despite tariffs. **The Middle East** (~9%) has a Dubai rope plant and a Saudi rigging company (51%); volumes fell sharply from Q4FY26. **Asia-Pacific** (12%) is served from Bangkok, which is loss-making at PAT; a turnaround plan is due within 2-3 quarters (Q1FY27 call). UM Cables (India) is "not core".` },
    { exhibit: { type: 'table', title: 'Revenue by region', head: ['Region', 'FY26', 'Q1FY27', 'What is happening'], wide: [3], rows: [
      ['India', '43%', '43%', 'Rope volume +12%, value +21% in Q1; 65-70% market share'],
      ['Europe', '~26%', '27%', 'Oil and offshore renewables, value-added services; integrated Ranchi-Brunton Shaw model'],
      ['Asia-Pacific', '13%', '12%', 'Project delays in Q1; Thailand plant loss-making'],
      ['Americas', '9%', '9%', 'Elevator and mining; share sub-5%'],
      ['Middle East & Africa', 'n.d.', '9%', 'Rope volumes −28% in Q1FY27; realisations +36%'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls; AR FY26 note 35 (India ₹1,506 cr, outside India ₹2,089 cr of product sales)' } },
    { callout: '**So what:** the overseas network is what lets Usha Martin sell ₹3.7 lakh-a-tonne ropes instead of ₹1.9 lakh ones, and it is where the margin gains came from. It also brings war, tariff and currency risk, and two units (Thailand, UM Cables) that still need fixing.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: approvals and service create switching costs; there is no cost moat',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1, 2], rows: D.moat.map(r => r.map(rup)), source: 'Q4FY26 and Q1FY27 calls; PL initiation (24-Jun-2026); GAM Research' } },
    { callout: '**Honest verdict:** a narrow moat. Certification, field track record and local service make customers reluctant to switch a safety-critical rope, and India is close to a near-monopoly. But global rivals hold the same approvals, Chinese makers price general-purpose ropes low, and steel input is bought at market prices. Margins above ~20% depend on keeping the mix rich.' },
  ],
};

module.exports = { ropes, wireLrpc, geography, moat };
