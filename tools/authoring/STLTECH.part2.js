// Sterlite Technologies report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./STLTECH.ctx');
const { C, D, SA, SQ, QL, n0, n1 } = X;
const B = C.business, rup = s => String(s).replace(/Rs ?/g, '₹');
const f26 = SA.find(r => r.fy === 'FY26'), f25 = SA.find(r => r.fy === 'FY25');
const sh = (v, t) => `${n1(v / t * 100)}%`;
const mix = X.SG.mix, q1 = SQ.at(-1), q1p = SQ.find(q => q.q === 'Q1FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Glass to connector: preforms, fibre, cable and data-centre connectivity, plus a small IT services arm',
  blocks: [
    { p: `${rup(B.what)} ${rup(B.segments)} ${rup(B.customers)}` },
    { exhibit: { type: 'table', title: 'The two reported segments (FY26)', head: ['Segment', 'Revenue (₹ cr)', 'Share', 'FY25 (₹ cr)', 'Segment EBITDA margin', 'What it is'], wide: [5], rows: [
      ['Optical Networking (ONB)', n0(f26.onbRev), sh(f26.onbRev, f26.rev), n0(f25.onbRev), `${n1(f26.onbMargin)}% (FY25 ${n1(f25.onbMargin)}%)`, 'Preform, optical fibre, optical fibre cable (incl. high-fibre-count and ribbon cable), optical connectivity (MMC/MPO assemblies, FTTH kits)'],
      ['Digital & Technology Solutions', n0(f26.digRev), sh(f26.digRev, f26.rev), n0(f25.digRev), `${n1(f26.digMargin)}% (FY25 ${n1(f25.digMargin)}%)`, 'STL Digital: IT services and software for telcos and enterprises'],
      ['Inter-segment eliminations', n0(f26.elimRev), '–', n0(f25.elimRev), '–', ''],
    ], source: 'AR FY26 consolidated segment note 43 (segment results are EBITDA as reported to management)' } },
    { pair: [
      { type: 'donut', title: 'Geography: Americas 39% of FY26 revenue, 54% of Q1FY27', unit: '% of Q1FY27 revenue', x: ['Americas', 'Europe', 'Rest of world'], series: [{ name: 'Share', values: [mix.geo.Q1FY27.americas, mix.geo.Q1FY27.europe, mix.geo.Q1FY27.row], fmt: 'pct0' }], source: mix.src },
      { type: 'column', title: 'Optical Networking segment margin: 16.2%, 12.4%, 13.5%, then 21.8% in Q1FY27', unit: 'Segment EBITDA margin (%)', x: [...SA.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Optical Networking', values: [...SA.map(a => a.onbMargin), q1.onbMargin], fmt: 'pct' }], labels: 'all', source: 'AR FY25 and FY26 segment notes; Q1FY27 results segment note' },
    ] },
    { callout: '**How it makes money:** STL draws fibre from its own preforms, so its cost is mostly glass, gases, power and plant utilisation; it sells fibre and cable on contracts whose prices follow the global market, and adds assembly value in connectivity. Margin is therefore set by the gap between the world fibre price and its unit cost at a given utilisation. In FY24-25 a Chinese glut and weak telecom demand closed that gap; in 2026 hyperscaler demand and US restrictions on Chinese supply widened it again. Connectivity (16% attach rate in Q1FY27) is the part that is less of a commodity.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'A Vedanta-group company that grew into services, shrank back to fibre, and was rescued by the AI build-out',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['FY18-FY20', 'First fibre boom; services business (network integration) built up', 'Revenue ₹3,177 cr to ₹5,154 cr; operating margin 21-23%; ROCE 19-30%'],
      ['FY21-FY23', 'Fibre prices weaken; the services business carries the top line at low margins', 'Revenue ₹6,925 cr in FY23 at a 13% margin; ROCE 8-12%'],
      ['9-Aug-2024', 'US jury verdict for Prysmian against STL\'s US subsidiary (trade secrets)', 'US$96.5 mn; confirmed at US$101.25 mn on 29-Aug-2025; on appeal'],
      ['FY25 (Q1)', 'Equity raise; promoter holding falls from 54% to 44%', 'Equity capital ₹80 cr to ₹98 cr (Screener)'],
      ['31-Mar-2025', rup(C.demerger.what), 'FY24-25 restated; continuing revenue ~₹4,000 cr'],
      ...D.stockEvents.filter(e => !/24-Apr-2025/.test(e[0])).map(([w, e]) => [w, rup(e), '']),
    ], source: 'AR FY25 and FY26; exchange filings; Q4FY26 and Q1FY27 calls; ICRA (6-Jul-2026); Screener.in' } },
    { p: `**The demerger.** The global services business went to STL Networks Ltd (shareholders received one share for each STL share; record date 24-Apr-2025). In FY25 it had revenue of ₹1,059 cr and EBITDA of ₹138 cr; ₹1,164 cr of net assets left the balance sheet. Every number in this report from FY24 is for the continuing company; FY23 and earlier include the services business and are not comparable.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Optical fibre: a cyclical glass commodity with a new buyer',
  blocks: [
    { p: rup(D.industry.text) },
    { p: `**Demand.** ${rup(C.industry.text)}` },
    { callout: '**So what:** STL sells into a market where AI data-centre demand and US restrictions on Chinese supply have made non-Chinese fibre scarce. That is the case for the 2026 margins. The case against is that fibre is a standard product made by many large companies (Corning, Prysmian, Fujikura, YOFC, HFCL among them), that each is adding capacity, and that STL itself earned 10-13% operating margins as recently as FY22-26. We model margins near Q1FY27 levels for three years, then fade them in the DCF.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach STL? Yes in fibre and cable, starting in connectivity, not in Digital',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['AI / hyperscale data-centre fibre demand', 'Yes', 'Yes', 'Data centre & cloud 1% of FY26 revenue, 21% of Q1FY27; US$1.1 bn FY27-29 contract; ONB margin 14.3% (Q1FY26) to 21.8% (Q1FY27)'],
      ['Data-centre connectivity (pre-terminated assemblies)', 'Starting', 'Likely', 'Attach rate 16% in Q1FY27, guided above 20% from Q2 and 25% by Q4; US$100 mn US connectivity plant over five years'],
      ['US restrictions on Chinese fibre', 'Yes', 'Yes', 'Americas 39% of FY26 revenue, 54% of Q1FY27; STL has a South Carolina cable plant'],
      ['FTTH and telecom (BharatNet, US BEAD, Europe)', 'Yes', 'Partly', 'Telecom & citizen networks still 61% of Q1FY27 revenue; Europe 39% (FY26) to 25% (Q1FY27)'],
      ['Digital transformation (STL Digital)', 'Small', 'No', `Revenue ₹${n0(f26.digRev)} cr in FY26 at a ${n1(f26.digMargin)}% segment margin`],
    ], source: 'Q1FY27 presentation and call (24-Jul-2026); AR FY26; investor meet (3-Sep-2026)' } },
    { pair: [
      { type: 'column', title: 'Optical Networking revenue by quarter (₹ crore)', unit: '₹ crore', x: SQ.filter(q => q.onbRev).map(q => q.q), series: [{ name: 'ONB revenue', values: SQ.filter(q => q.onbRev).map(q => q.onbRev), fmt: 'num' }], labels: 'all', source: 'Q3FY26 presentation and Q1FY27 results segment note' },
      { type: 'column', title: `Operating EBITDA by quarter: ₹${n0(SQ[0].ebitdaOp)} cr to ₹${n0(q1.ebitdaOp)} cr`, unit: '₹ crore', x: QL, series: [{ name: 'EBITDA (excl. other income)', values: SQ.map(q => q.ebitdaOp), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: `**Verdict:** the tailwind reaches STL's optical business in full: Q1FY27 revenue was ₹${n0(q1.rev)} cr against ₹${n0(q1p.rev)} cr a year earlier and operating EBITDA ₹${n0(q1.ebitdaOp)} cr against ₹${n0(q1p.ebitdaOp)} cr. It arrived in two quarters (Q4FY26 and Q1FY27), on one large contract and on prices that recovered from a glut. A tailwind that arrives that fast can leave as fast; that is why we do not capitalise Q1FY27 at the multiples brokers use.` },
  ],
};

module.exports = { business, history, industry, tailwind };
