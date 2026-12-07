// Voltas report, part 3: the segments (cooling products, projects, engineering products), Voltbek, competitive advantage.
const X = require('./VOLTAS.ctx');
const { C, D, SA, SQ, QL, n0, n1, F, Q1, segM, AJ, sa } = X;
const VB = C.business.voltbek, rup = s => String(s).replace(/Rs ?/g, '₹');
const yrs = [...SA.map(a => a.fy), ...F.years];

const segments = {
  id: 'segments', nav: 'The segments', kicker: 'Segments', title: 'Cooling products make the money in a good year; projects decide whether a bad year turns into a loss',
  blocks: [
    { h: 'Unitary Cooling Products: share first, margin second' },
    { p: `UCP revenue went from ₹${n0(sa('FY21').ucpRev)} cr in FY21 to ₹${n0(sa('FY25').ucpRev)} cr in FY25 and ₹${n0(sa('FY26').ucpRev)} cr in FY26. Its EBIT margin fell from ${n1(sa('FY21').ucpMargin)}% to 8.3-8.5% in FY23-FY25 as competition grew, and to ${n1(sa('FY26').ucpMargin)}% in FY26, when a cool summer left dealers with stock, prices were cut and the Q2 lean quarter made a loss (−3.8%). In Q1FY27 revenue rose ${n1(Q1.ucp.growth)}% and margin recovered to ${n1(Q1.ucp.margin)}%: the BEE table change (Jan-2026) and commodity, rupee and freight costs raised costs 10-12%, and management says it passed on all but a point or two. Commercial refrigeration fell with the industry (~15%) after price rises; commercial AC was stable. Management aims for a 7%+ margin over about eight quarters through cost optimisation, localisation and full plants, but its stated priority is market share.` },
    { pair: [
      { type: 'column', title: `UCP revenue: ₹{{F.seg.ucp.revenue.2|num}} cr by FY29E (+{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}})`, unit: 'UCP revenue (₹ crore)', x: yrs, series: [{ name: 'UCP revenue', values: [...SA.map(a => a.ucpRev), ...F.seg.ucp.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates FY27-29E' },
      { type: 'line', title: 'UCP margin by quarter: the lean quarters swing from +7% to −4%', unit: 'UCP segment EBIT margin (%)', x: QL, series: [{ name: 'UCP margin', values: SQ.map(q => q.ucpMargin), fmt: 'pct' }], labels: 'all', source: 'PL result notes (company data)' },
    ] },
    { exhibit: { type: 'table', title: 'Room-AC facts', head: ['', 'What we know'], wide: [1], rows: [
      ['Market share (retail volume)', `${n1(C.business.racShare.fy26)}% FY26; ${n1(C.business.racShare.q1fy27Ytd)}% Apr-Jun 2026; ${n1(C.business.racShare.aprJul26)}% Apr-Jul; ${n1(C.business.racShare.jul26)}% in July (~6 points ahead of No. 2)`],
      ['Q1FY27 volume', 'RAC volume +44-45%, value ~+50%; industry secondary +15%, primary +20-22% volume, +25-26% value'],
      ['Sourcing', rup(C.business.racMix)],
      ['Capacity', rup(C.business.capacity)],
      ['Channel', 'Channel inventory ~4 weeks after the season (Q1FY27 call); under 30 days in most places (Sep-2026 meet)'],
      ['Compressors', rup(C.business.compressorJv.structure)],
    ], source: 'Q1FY27 release and call (14-Aug-2026); PL (17-Aug-2026); Nuvama analyst-meet note via Business Today (23-Sep-2026)' } },
    { h: 'Electro-Mechanical Projects: clean in FY26, slow in FY27' },
    { p: `EMPS revenue was ₹${n0(sa('FY24').empsRev)} cr in FY24, ₹${n0(sa('FY25').empsRev)} cr in FY25 and ₹${n0(sa('FY26').empsRev)} cr in FY26. Before exceptional items it lost money in FY23 (−₹58 cr) and FY24 (−₹328 cr) on Middle East contracts, and FY23 also carried the ₹244 cr provision on two terminated contracts. FY25 earned ${n1(sa('FY25').empsMargin)}% and FY26 ${n1(sa('FY26').empsMargin)}%. In Q1FY27 revenue fell ${n1(-Q1.emps.growth)}% because the Middle East conflict delayed international orders and execution; domestic orders (factories, electronics plants, metro, data centres) were strong. The order book was ₹${n0(C.business.orderBookEmps.jun26)} cr at Jun-2026. Management expects Q2 to stay soft and a recovery in Q3-Q4, and is choosing shorter, private-sector jobs with escalation protection.` },
    { pair: [
      { type: 'column', title: 'EMPS segment EBIT: losses in FY23-FY24, ₹299 cr in FY26', unit: '₹ crore (before exceptional items)', x: yrs, series: [{ name: 'EMPS EBIT', values: [...SA.map(a => a.empsEbit), ...F.seg.emps.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates FY27-29E' },
      { type: 'column', title: 'Engineering products: small, steady, 25%+ margins', unit: 'Segment EBIT (₹ crore)', x: yrs, series: [{ name: 'EPS EBIT', values: [...SA.map(a => a.epsEbit), ...F.seg.eps.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates FY27-29E' },
    ] },
    { h: 'Engineering Products & Services: the quiet earner' },
    { p: `Revenue ₹${n0(sa('FY26').epsRev)} cr and EBIT ₹${n0(sa('FY26').epsEbit)} cr in FY26 (${n1(sa('FY26').epsMargin)}%), from mining and construction equipment (crushing and screening, O&M contracts, Mozambique) and textile machinery. Q1FY27 revenue +${n1(Q1.eps_.growth)}%, margin ${n1(Q1.eps_.margin)}%; textile machinery orders show early signs of revival. It is ~4% of revenue but ~20% of segment profit in FY26. We hold the margin at {{as.segments.2.marginPct.0|pct}}.` },
    { callout: `**So what:** UCP decides the earnings. At our {{as.segments.0.marginPct.2|pct}} FY29E margin UCP earns ₹{{F.seg.ucp.adjEbitda.2|num}} cr, ${Math.round(F.seg.ucp.adjEbitda[2] / X.segTot[2] * 100)}% of segment profit. EMPS can add or subtract ₹200-300 cr in a year depending on the Gulf. Engineering products is reliable but too small to move the stock.` },
  ],
};

const voltbek = {
  id: 'voltbek', nav: 'Voltbek (appliances JV)', kicker: 'Joint venture', title: 'Voltbek: market share up every year, losses still ₹270 cr a year at 100%',
  blocks: [
    { p: `Voltbek Home Appliances (Voltas 49%, Arçelik 51%) makes refrigerators and washing machines at Sanand, Gujarat, and sells them under the Voltas Beko brand through Voltas's dealers. It sold about ${VB.units} mn units in FY26; revenue was ₹${n0(VB.revFy26)} cr (+${n1((VB.revFy26 / VB.revFy25 - 1) * 100)}%) and the loss ₹${n0(-VB.lossFy26)} cr (₹${n0(-VB.lossFy25)} cr in FY25). Voltas's share of all JV and associate results was −₹${n0(-X.sa('FY26').jvShare)} cr in FY26 and −₹${n0(-Q1.jvShare)} cr in Q1FY27. Share keeps rising (washing machines ${VB.wmShareYtdJun26}%, refrigerators ${VB.refShareYtdJun26}%, No. 2 in semi-automatic washers at ${VB.semiAutoWm}%), but management now says EBITDA breakeven, hoped for in FY27, will slip by a few quarters because commodity costs could not be passed on.` },
    { pair: [
      { type: 'column', title: 'Share of JV and associate losses: ₹120-140 cr a year', unit: '₹ crore (Voltas share, after tax)', x: [...SA.slice(2).map(a => a.fy), ...F.years], series: [{ name: 'JV share', values: [...SA.slice(2).map(a => a.jvShare), ...AJ.jvShare], fmt: 'num' }], labels: 'all', source: 'Annual reports FY24 and FY26 segment reconciliations; GAM estimates FY27-29E' },
      { type: 'column', title: 'Voltbek revenue (100%): ₹2,236 cr in FY25, ₹2,510 cr in FY26', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Revenue', values: [VB.revFy25, VB.revFy26], fmt: 'num' }, { name: 'Loss', values: [VB.lossFy25, VB.lossFy26], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 56' },
    ] },
    { callout: `**How we treat it:** in our model Voltbek is a cost, not an asset: the JV share of −₹${n0(-AJ.jvShare[0])} / −₹${n0(-AJ.jvShare[1])} / −₹${n0(-AJ.jvShare[2])} cr in FY27-29E is deducted inside EBITDA, as Screener reports it, and earns no tax credit. If Voltbek broke even, Sep-28E EPS would rise by ~₹${n1(-(AJ.jvShare[1] + AJ.jvShare[2]) / 2 / X.shares)}. Brokers who use a SOTP put ₹20 a share (MOSL) or 1.5x sales (Nuvama) on the stake; we do not add a separate value, because the P/E already carries the loss and a profitable Voltbek is not yet in sight.` },
  ],
};

const M2 = D.moat;
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: a real brand and distribution lead that protects volume, not margin',
  blocks: [
    { verdicts: [
      ['Brand', 'Strong', rup(M2.brand), 'First choice for first-time buyers; supports share.'],
      ['Distribution and service', 'Strong', rup(M2.distribution), 'Hard for new brands to copy in small towns.'],
      ['Cost position', 'Weak', rup(M2.cost), 'Scale without a cost edge.'],
      ['Pricing power', 'Weak', rup(M2.pricing), 'Margin follows the season and competitors.'],
      ['Projects know-how', 'Moderate', 'Decades of MEP execution; but fixed-price Gulf contracts produced FY23-FY24 losses', 'Capability, not a moat.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Company filings and calls; GAM Research' },
    { callout: `**Verdict:** ${rup(M2.verdict)} A moat that only protects volume earns the cost of capital at best: Voltas's ROCE has been 9-18% (Screener basis) and its ROE 2.5-14% (FY20-FY26), including a large investment book.` },
  ],
};

module.exports = { segments, voltbek, moat };
