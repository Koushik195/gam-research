// TECHNOE report, part 3: order book, smart meters and data centres, competitive position.
const X = require('./TECHNOE.ctx');
const { C, D, AS, n0, n1, rup, Q1, FY26, F, BL, YRS, T0 } = X;
const OB = C.orderBook, SM = C.smartMeters, DC = C.dataCentres, mix = Q1.bookMix;
const epcFY27 = BL.FY27E.epc;

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Orders', title: `Order book ₹${n0(Q1.orderBook)} cr at June, about ₹11,000 cr by August: ${n1(11000 / epcFY27)} years of EPC revenue`,
  blocks: [
    { p: `Techno's unexecuted order book was ₹${n0(Q1.orderBook)} cr at 30-Jun-2026 (₹${n0(Q1.orderBookMar26)} cr at March) and about ₹11,000 cr on 12-Aug-2026 after ₹${n0(Q1.intakePostQ1)} cr of new orders. It is also the lowest bidder (L1) on about ₹${n0(Q1.l1)} cr. Orders won in FY27 were ₹${n0(Q1.intakeYtd)} cr by mid-August against a full-year target of ₹4,000 cr that management says it will beat. The book is not the constraint on growth; execution (equipment supply, land and right-of-way) is.` },
    { pair: [
      { type: 'column', title: 'Order book: ₹8,700 cr (Mar-24) to about ₹11,000 cr (Aug-26)', unit: 'Order book (₹ crore)', x: OB.history.map(r => r[0]), series: [{ name: 'Order book', values: OB.history.map(r => r[1]), fmt: 'num' }], labels: 'all', source: rup(OB.src) },
      { type: 'hbar', title: 'Transmission EPC is 64% of the June book', unit: '₹ crore, 30-Jun-2026', x: mix.map(m => m[0]), series: [{ name: 'Order book', values: mix.map(m => m[1]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation, p. 8' },
    ] },
    { exhibit: { type: 'table', title: 'Order book by vertical, 30-Jun-2026', head: ['Vertical', '₹ crore', 'Share', 'Comment'], wide: [3], rows: [
      ...mix.map(([k, v, s]) => [k, n0(v), `${n1(s)}%`, {
        'Transmission EPC': '765 kV and 400 kV substations, NERES XVI (400/220/132 kV, 1,400 MVA), renewable evacuation, digital substations',
        'Smart meters (DBFOT/TOTEX)': 'Remaining installation plus the ten-year operating fees; Madhya Pradesh in the annuity phase',
        'Distribution / digitisation': 'Distribution substations and digital substations (four 132 kV digital substations ordered in the DVC region)',
        FGD: 'Pollution-control units at thermal plants; no new FGD tenders in the pipeline',
        'Transmission TBCB assets': 'Ishanagar and Dhule projects with IndiGrid, to be sold on completion',
      }[k] || '']),
      { hl: true, cells: ['**Total**', `**${n0(Q1.orderBook)}**`, '**100%**', `₹${n0(Q1.intakeQ1)} cr won in Q1; ₹${n0(Q1.intakePostQ1)} cr more by 12-Aug`] },
    ], source: 'Q1FY27 presentation (12-Aug-2026) and call' } },
    { callout: `**What the book says about FY27-28.** At about ₹11,000 cr the book covers ${n1(11000 / epcFY27)} years of our FY27E EPC revenue (₹${n0(epcFY27)} cr). Our +21% EPC growth for FY27E sits inside management's "₹4,000 cr or more"; for FY28E we assume +16% (₹${n0(BL.FY28E.epc)} cr), short of the ₹5,000 cr company revenue management targeted in May, because smart-meter installation (about ₹500 cr a year of revenue in the build phase, our estimate) ends in FY27 and yearly order intake of ₹4,000-5,000 cr supports about ₹4,500 cr of execution.` },
  ],
};

const segments = {
  id: 'segments', nav: 'Smart meters & data centres', kicker: 'The new businesses', title: 'Smart meters: done building, now collecting. Data centres: ₹628 cr in, revenue of ₹40-50 cr expected this year',
  blocks: [
    { h: 'Smart meters (AMI)' },
    { p: `Techno won ${SM.meters} million meters in ${SM.states} under the government's revamped distribution scheme, on a design-build-finance-own-operate-transfer model: it installs the meters over about ${SM.installMonths} months, funds them, and is paid a monthly fee per meter for ${SM.omMonths} months. Project value is about ₹${n0(SM.projectValue)} cr. Installation was ${SM.installedPct.map(([d, p]) => `${p}% at ${d}`).join(', ')}; ${rup(SM.completion)}. The accounting books installation as revenue and a large contract asset, then a financing income (₹${n0(BL.FY26.meterIncome)} cr in FY26) as the utility pays. ${rup(SM.fundingNote)}.` },
    { exhibit: { type: 'table', title: 'Smart meters: what we assume', head: ['', 'FY26', ...YRS], rows: [
      ['Financing income in revenue (₹ cr)', n0(BL.FY26.meterIncome), ...YRS.map(y => n0(BL[y].meterIncome))],
      ['Installation', '70% done', 'complete', 'operate', 'operate'],
    ], source: 'AR FY26 revenue note; presentations; GAM estimates' } },
    { h: 'Data centres (Techno Digital)' },
    { exhibit: { type: 'table', title: 'Data-centre portfolio, August 2026', head: ['Facility', 'Status', 'Spent'], wide: [1], rows: DC.facilities.map(r => r.map(rup)), source: 'Q1FY27 presentation, pp. 15-16; Q1FY27 call' } },
    { p: `Techno has spent ₹${n0(FY26.dcCapexCumulative)} cr on data centres (₹${n0(FY26.dcCapexChennai)} cr in Chennai) and plans about ₹1,000 cr more in FY27, mainly Noida and Kolkata; Chennai phase 2 will start only against signed demand. ${rup(DC.plan)}. ${rup(DC.funnel)}. Against that, data-centre revenue guidance for FY27 is ₹40-50 cr, down from earlier hopes, because Chennai has filled slowly. We model ₹${BL.FY27E.dc} / ${BL.FY28E.dc} / ${BL.FY29E.dc} cr of revenue in FY27-29E, below management's path, and ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr of total capex.` },
    { callout: `**Our view on data centres.** It is a sensible use of the company's skills (power delivery is a real constraint for data centres) and of its cash, and it could become valuable. But today it is small, slow to fill, and competing with much larger operators. We value it inside group earnings (where it is a drag: depreciation and lost treasury income arrive before rent) and, in the sum-of-the-parts check, at the ₹${n0(FY26.dcCapexCumulative)} cr it cost. We give nothing for the 250 MW ambition.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'A strong niche and a strong balance sheet, but no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Strength', 'Evidence', 'Verdict'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'Company presentations; AR FY26; GAM Research' } },
    { callout: `**Verdict: a narrow edge, not a moat.** Techno's record in 765 kV and digital substations gets it onto bid lists and its ₹${n0(T0)} cr treasury lets it carry guarantees and fund smart meters without borrowing, which competitors cannot. Neither lets it raise prices: margins have followed equipment costs (standalone 15.4% to 13.9% in a year). The data-centre business has no advantage yet beyond access to power know-how.` },
  ],
};

module.exports = { orders, segments, moat };
