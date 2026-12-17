// ABLBL report, part 3: the two segments (Lifestyle Brands, Emerging Business) and the moat scorecard.
const X = require('./ABLBL.ctx');
const { C, D, n0, n1, SQ } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const S25 = C.fy25.segments, S26 = C.fy26.segments, Q = C.q1fy27.segments;
const QSeg = SQ.filter(q => q.lbRevenue);
const pct = (a, c) => n1((a / c - 1) * 100);

const segments = {
  id: 'segments', nav: 'Segments', kicker: 'Segments', title: `Lifestyle Brands earns the money (${S26.lifestyle.marginPct}% margin); Emerging Business is where the margin upside is (${S26.emerging.marginPct}% in FY26, ${Q.emerging.marginPct}% in Q1FY27)`,
  blocks: [
    { h: 'Lifestyle Brands: Louis Philippe, Van Heusen, Allen Solly, Peter England' },
    { p: `Revenue ₹${n0(S26.lifestyle.revenue)} cr in FY26 (+${pct(S26.lifestyle.revenue, S25.lifestyle.revenue)}%), EBITDA ₹${n0(S26.lifestyle.ebitda)} cr, margin ${S26.lifestyle.marginPct}% (${S25.lifestyle.marginPct}% in FY25), company basis incl. other income and, from Q2FY26, the ABGL factory. Retail LTL ${S26.lifestyle.retailLtlPct}% in FY26; 230+ gross store additions (Q4FY26 presentation). Q1FY27: revenue ₹${n0(Q.lifestyle.revenue)} cr (+${pct(Q.lifestyle.revenue, Q.lifestyle.revenueLY)}%), EBITDA ₹${n0(Q.lifestyle.ebitda)} cr (${Q.lifestyle.marginPct}%), LTL 7%, e-commerce +20%, own website +50%+; wholesale was hit by primary billing moving into Q2 (Q1FY27 presentation and call). Each brand is above ₹1,000 cr of revenue (AR FY26); brand-level figures are not disclosed.` },
    { h: 'Emerging Business: Reebok, Van Heusen Innerwear, American Eagle' },
    { p: `Revenue ₹${n0(S26.emerging.revenue)} cr in FY26 (+${pct(S26.emerging.revenue, S25.emerging.revenue)}% reported; +${S26.emerging.growthExForever21Pct}% excluding Forever 21, which was closed), EBITDA ₹${n0(S26.emerging.ebitda)} cr (${S26.emerging.marginPct}% vs ${S25.emerging.marginPct}%). Q1FY27: ₹${n0(Q.emerging.revenue)} cr (+${pct(Q.emerging.revenue, Q.emerging.revenueLY)}%), EBITDA ₹${n0(Q.emerging.ebitda)} cr (${Q.emerging.marginPct}%), retail LTL 11%, e-commerce +30%, 400+ stores. Reebok: ~30% growth in Q4FY26, 210+ stores, 40-50 openings a year planned; innerwear: 30% retail LTL in FY26, ~38,000 trade outlets, 'on path to breakeven'; American Eagle: 70+ stores and 270+ shop-in-shops, 'growing profitably' (Q4FY26 presentation; Q4 call).` },
    { exhibit: { type: 'table', title: 'Segment results (₹ crore, consolidated, company EBITDA)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Lifestyle Brands revenue', n0(S25.lifestyle.revenue), n0(S26.lifestyle.revenue), n0(Q.lifestyle.revenueLY), n0(Q.lifestyle.revenue)],
      ['Lifestyle Brands EBITDA', n0(S25.lifestyle.ebitda), n0(S26.lifestyle.ebitda), n0(Q.lifestyle.ebitdaLY), n0(Q.lifestyle.ebitda)],
      ['margin', S25.lifestyle.marginPct + '%', S26.lifestyle.marginPct + '%', n1(Q.lifestyle.ebitdaLY / Q.lifestyle.revenueLY * 100) + '%', Q.lifestyle.marginPct + '%'],
      ['Emerging Business revenue', n0(S25.emerging.revenue), n0(S26.emerging.revenue), n0(Q.emerging.revenueLY), n0(Q.emerging.revenue)],
      ['Emerging Business EBITDA', n0(S25.emerging.ebitda), n0(S26.emerging.ebitda), n0(Q.emerging.ebitdaLY), n0(Q.emerging.ebitda)],
      ['margin', S25.emerging.marginPct + '%', S26.emerging.marginPct + '%', n1(Q.emerging.ebitdaLY / Q.emerging.revenueLY * 100) + '%', Q.emerging.marginPct + '%'],
      { hl: true, cells: ['**Company revenue / EBITDA**', `**${n0(C.fy25.consolidated.revenue)} / ${n0(C.fy25.consolidated.ebitdaCo)}**`, `**${n0(C.fy26.consolidated.revenue)} / ${n0(C.fy26.consolidated.ebitdaCo)}**`, `**${n0(C.q1fy27.consolidated.revenueLY)} / ${C.q1fy27.consolidated.ebitdaCoLY}**`, `**${n0(C.q1fy27.consolidated.revenue)} / ${C.q1fy27.consolidated.ebitdaCo}**`] },
    ], source: 'Q4FY26 presentation slide 13; Q1FY27 presentation slides 9-10 (Lifestyle Brands restated for the ABGL move and the innerwear elimination)' } },
    { pair: [
      { type: 'column', title: 'Segment revenue by quarter (Q4 and Q1 only disclosed to us)', unit: '₹ crore', x: QSeg.map(q => q.q), series: [{ name: 'Lifestyle Brands', values: QSeg.map(q => q.lbRevenue), fmt: 'num' }, { name: 'Emerging Business', values: QSeg.map(q => q.ebRevenue), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: 'Emerging Business EBITDA: from zero to ₹14-15 cr a quarter', unit: '₹ crore', x: QSeg.map(q => q.q), series: [{ name: 'Emerging Business EBITDA', values: QSeg.map(q => q.ebEbitda), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { callout: `**So what:** at a ${S26.lifestyle.marginPct}% margin, Lifestyle Brands' EBITDA (₹${n0(S26.lifestyle.ebitda)} cr) is ${Math.round(S26.lifestyle.ebitda / C.fy26.consolidated.ebitdaCo * 100)}% of the whole company's (₹${n0(C.fy26.consolidated.ebitdaCo)} cr): Emerging Business adds revenue but almost no profit yet. If it reached an 8% margin on our FY29E revenue (₹${n0(X.build[2].e)} cr), it would add ~₹${n0(X.build[2].e * (0.08 - S26.emerging.marginPct / 100))} cr to EBITDA. That is our bull case, not our base.` },
  ],
};

const moatRows = [
  ['Brands', rs(D.moat.brands), 'Strong'],
  ['Distribution and retail scale', rs(D.moat.distribution), 'Strong'],
  ['Pricing power', 'Small price increases taken in Q1FY27 to offset 3-4% cost inflation; gross margin still fell ~155 bp y/y (MOSL, HSIE). Formalwear competes with value fashion on price.', 'Moderate'],
  ['Cost and sourcing', 'Own factories (incl. ABGL) plus outsourcing; operating leverage on rent and staff in Q1FY27. No cost advantage visible over Arvind or Raymond in margins.', 'Moderate'],
  ['Owned vs licensed brands', 'The four power brands are owned; Reebok and American Eagle are licences (terms not disclosed to us).', 'Weak for growth brands'],
  ['Category growth', rs(D.moat.limits), 'Weak'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: real brands and the widest menswear network in India, in a category that grows slowly',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: moatRows.map(r => [r[0], r[1], `**${r[2]}**`]), source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls; MOSL (3-Aug-2026); HSIE (4-Aug-2026); GAM Research' } },
    { callout: '**Verdict: narrow but durable.** Louis Philippe, Van Heusen, Allen Solly and Peter England have decades of recall and a store network rivals would take years to copy, which protects ~19-20% segment margins. But the moat protects margins more than growth: men\'s formal and smart-casual wear is a slow category and the fast-growing value and youth segments belong mostly to others. Competitive position: AMBER.' },
  ],
};

module.exports = { segments, moat };
