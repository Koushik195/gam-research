// Engineers India report, part 3: order book, consultancy, turnkey, the two stakes (Numaligarh, Ramagundam), moat.
const X = require('./ENGINERSIN.ctx');
const { C, D, A, F, AS, n0, n1, n2, rup, b, Q1, FY26, SA, SQ, yr, qq, BL, MB, stakePs, shares, stakeInc, coreF, price } = X;
const OR = FY26.orders, BAL = FY26.balance, NRL = FY26.nrl, RF = FY26.rfcl, G = Q1.guidance, QS = Q1.standalone;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], QQ = SQ.filter(q => q.cons != null), QL = QQ.map(q => q.q);
const cover = (ob, rev) => n1(ob / rev);

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Order book', title: `Order book: a record ₹${n0(Q1.orderBook)} cr, ${Math.round(Q1.orderBookConsultancy / Q1.orderBook * 100)}% consultancy; Q1 inflow was ₹${n0(Q1.inflowQ1)} cr`,
  blocks: [
    { p: `EIL reports the order book of the parent company. It was ₹${n0(yr('FY24').ob)} cr at March 2024, ₹${n0(OR.bookMar25)} cr at March 2025 and ₹${n0(OR.bookMar26)} cr at March 2026, after business secured of ₹${n0(OR.securedFY25)} cr in FY25 and ₹${n0(OR.securedFY26)} cr in FY26 (consultancy ₹${n0(OR.securedConsultancy)} cr, of which ₹${n0(OR.securedConsultancyOverseas)} cr overseas, mostly Dangote; turnkey ₹${n0(OR.securedTurnkey)} cr). At June 2026 it was ₹${n0(Q1.orderBook)} cr: consultancy ₹${n0(Q1.orderBookConsultancy)} cr (domestic ₹${n0(Q1.orderBookConsultancyDomestic)} cr, overseas ₹${n0(Q1.orderBookConsultancyOverseas)} cr) and turnkey ₹${n0(Q1.orderBookTurnkey)} cr. Management said on 14-Aug-2026 that ₹${n0(Q1.inflowYtdMidAug)} cr had been won in the year so far (about ₹${n0(Q1.inflowYtdOverseas)} cr overseas consultancy and ₹${n0(Q1.inflowYtdTurnkeyDomestic)} cr domestic turnkey) and kept its guidance of ${rup(G.inflowFY27)}.` },
    { pair: [
      { type: 'stacked', title: 'Order book by type at year end', unit: '₹ crore (standalone)', x: L5, series: [{ name: 'Consultancy, domestic', values: L5.map(l => yr(l).obConsDom), fmt: 'num' }, { name: 'Consultancy, overseas', values: L5.map(l => yr(l).obConsOvs), fmt: 'num' }, { name: 'Turnkey', values: L5.map(l => yr(l).obTurn), fmt: 'num' }], labels: 'none', source: 'Company presentations' },
      { type: 'column', title: 'Business secured each year', unit: '₹ crore (standalone)', x: L5, series: [{ name: 'Consultancy', values: L5.map(l => yr(l).securedCons), fmt: 'num' }, { name: 'Turnkey', values: L5.map(l => yr(l).securedTurn), fmt: 'num' }], labels: 'none', source: 'Company presentations; AR FY26' },
    ] },
    { exhibit: { type: 'table', title: 'How many years of revenue the book covers', head: ['', 'Order book Jun-26 (₹ cr)', 'FY26 revenue (₹ cr, standalone)', 'Years of revenue'], rows: [
      ['Consultancy', n0(Q1.orderBookConsultancy), n0(yr('FY26').cons), cover(Q1.orderBookConsultancy, yr('FY26').cons)],
      ['Turnkey', n0(Q1.orderBookTurnkey), n0(yr('FY26').turn - FY26.lumpy.turnkeyPriceAdjRevenue), cover(Q1.orderBookTurnkey, yr('FY26').turn - FY26.lumpy.turnkeyPriceAdjRevenue)],
    ], source: 'Q1FY27 presentation; AR FY26; GAM arithmetic (turnkey revenue without the ₹227 cr price adjustment)' } },
    { callout: `**So what.** The consultancy book is ${cover(Q1.orderBookConsultancy, yr('FY26').cons)} years of FY26 revenue, longer than usual because the Dangote work runs over about four years and is booked as cost is incurred; it supports our consultancy growth of ${Math.round((BL.FY27E.cons / BL.FY26.cons - 1) * 100)}% in FY27E. The turnkey book is the weak point: ${cover(Q1.orderBookTurnkey, yr('FY26').turn - FY26.lumpy.turnkeyPriceAdjRevenue)} years of underlying revenue, and the large Indian refinery units it held are finishing. Pipeline: ${rup(C.projects.pipeline)}.` },
  ],
};

const consultancy = {
  id: 'consultancy', nav: 'Consultancy', kicker: 'Segment: consultancy', title: `Consultancy: the profit engine, growing again with Dangote; margins of 22-30% move with change orders`,
  blocks: [
    { p: `Consultancy revenue (parent) was ₹${n0(yr('FY22').cons)} cr in FY22 and ₹${n0(yr('FY26').cons)} cr in FY26, and ₹${n0(QS.consultancy)} cr in Q1FY27 (+${n0((QS.consultancy / QS.consultancyPrev - 1) * 100)}%), with overseas consultancy at ₹${n0(QS.consultancyOverseas)} cr against ₹${n0(QS.consultancyOverseasPrev)} cr. The segment margin was ${n1(yr('FY22').consMargin)}% in FY22, ${n1(yr('FY24').consMargin)}% in FY24, ${n1(yr('FY25').consMargin)}% in FY25 (helped by ₹112 cr of change-order revenue booked as variable consideration, including ₹86 cr on HRRL that the auditor highlights) and ${n1(yr('FY26').consMargin)}% in FY26. Management guides ${rup(G.margins)}.` },
    { pair: [
      { type: 'column', title: 'Quarterly consultancy revenue and margin', unit: '₹ crore (standalone)', x: QL, series: [{ name: 'Consultancy revenue', values: QQ.map(q => q.cons), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (13-Aug-2026)' },
      { type: 'line', title: 'Consultancy segment margin by quarter', unit: 'Segment profit ÷ revenue (%)', x: QL, series: [{ name: 'Margin', values: QQ.map(q => q.consMargin), fmt: 'pct' }], labels: 'all', min: 0, source: 'Q1FY27 presentation; GAM arithmetic' },
    ] },
    { callout: `**Our assumptions:** consultancy revenue (consolidated, including CEIL's inspection work) of ₹${n0(BL.FY27E.cons)} / ${n0(BL.FY28E.cons)} / ${n0(BL.FY29E.cons)} cr for FY27-29E against management's ₹2,300-2,400 cr (standalone) for FY27, and a segment margin of ${MB.consMargin.join('% / ')}%. Each 1 point of consultancy margin is about ₹${n0(BL.FY28E.cons / 100)} cr of FY28E profit before tax, ₹${n2(BL.FY28E.cons / 100 * (1 - AS.taxRate[1] / 100) / shares)} of EPS. Fees are a percentage of project cost or hours billed; the change orders that lifted FY25 are claims a client may or may not accept.` },
  ],
};

const turnkey = {
  id: 'turnkey', nav: 'Turnkey', kicker: 'Segment: turnkey', title: 'Turnkey: big revenue, thin margins, and provisions that come back when projects finish',
  blocks: [
    { p: `Turnkey revenue was ₹${n0(yr('FY22').turn)} cr in FY22, ₹${n0(yr('FY23').turn)} cr in FY23 and ₹${n0(yr('FY26').turn)} cr in FY26, of which ₹${n0(FY26.lumpy.turnkeyPriceAdjRevenue)} cr was the one-off. ${rup(FY26.lumpy.turnkeyWhat)} (AR FY26 note 48(a)). Without it the FY26 turnkey margin was ${n1((yr('FY26').turnProfit - FY26.lumpy.turnkeyPriceAdjProfit) / (yr('FY26').turn - FY26.lumpy.turnkeyPriceAdjRevenue) * 100)}%, against ${n1(yr('FY22').turnMargin)}% in FY22 and ${n1(yr('FY25').turnMargin)}% in FY25. In Q1FY27 turnkey revenue fell to ₹${n0(QS.turnkey)} cr (₹${n0(QS.turnkeyPrev)} cr) at a ${n1(qq('Q1FY27').turnMargin)}% margin.` },
    { exhibit: { type: 'table', title: 'Turnkey by year (₹ crore, standalone)', head: ['', ...L5], rows: [
      ['Revenue', ...L5.map(l => n0(yr(l).turn))], ['Segment profit', ...L5.map(l => n0(yr(l).turnProfit))], ['Margin', ...L5.map(l => `${n1(yr(l).turnMargin)}%`)],
      ['Order book at year end', ...L5.map(l => n0(yr(l).obTurn))],
    ], source: 'Company presentations; AR FY26 note 48' } },
    { callout: `**How the provisions work, and why profit is lumpy.** On fixed-price jobs EIL provides during the 36-42 month contract for expected delay penalties and cost overruns; when the job is completed without penalties the provision is written back (Q3FY26 call). Contractual provisions were ₹${n0(FY26.balance.provisionContractual)} cr at March 2026. Management told analysts in August that "we are not expecting any write-back of provisions" in FY27. We assume turnkey revenue of ₹${n0(BL.FY27E.turn)} / ${n0(BL.FY28E.turn)} / ${n0(BL.FY29E.turn)} cr at margins of ${MB.turnMargin.join('% / ')}% (guidance 5-7%), and no write-backs.` },
  ],
};

const stakes = {
  id: 'stakes', nav: 'Numaligarh & Ramagundam', kicker: 'The two stakes', title: `Two unlisted stakes worth ₹${n1(stakePs)} a share at book; their income is ${Math.round(stakeInc[0] / F.pat[0] * 100)}% of our FY27E profit`,
  blocks: [
    { exhibit: { type: 'table', title: 'The stakes (₹ crore)', head: ['', 'Numaligarh Refinery (NRL)', 'Ramagundam Fertilizers and Chemicals (RFCL)'], wide: [1, 2], rows: [
      ['EIL owns', `${NRL.stakePct}% (${n2(BAL.nrlShares)} crore shares)`, `${RF.eilStakePct}%; partners: ${rup(RF.partners)}`],
      ['What it is', rup(NRL.what), `Urea plant in Telangana: ${rup(RF.capacity)}`],
      ['Cost to EIL', n0(NRL.cost), n0(RF.eilCost)],
      ['Value in EIL\'s balance sheet, Mar-26', `${n0(BAL.nrlFairValue)} (fair value, Level 3)`, `${n0(BAL.rfclCarrying)} (equity-accounted)`],
      ['Income to EIL', `Dividend: ${Object.entries(NRL.dividends).map(([k, v]) => `${k} ₹${n0(v)} cr`).join(', ')}`, `Share of profit: FY24 ₹85 cr, FY25 ₹108 cr, FY26 ₹${n0(RF.eilShareOfProfit)} cr, Q1FY27 ₹${n0(Q1.jvShare)} cr`],
      ['Per EIL share', `₹${n1(BAL.nrlFairValue / shares)}`, `₹${n1(BAL.rfclCarrying / shares)}`],
    ], source: 'AR FY22, FY26 (notes 7 and on joint ventures); Q1FY27 presentation and call' } },
    { p: `**Ramagundam** had revenue of ₹${n0(RF.revenue)} cr in FY26 (₹${n0(RF.revenuePrev)} cr in FY25, lower urea output during a shutdown), net assets of ₹${n0(RF.netAssets)} cr and financial liabilities of about ₹${n0(RF.nonCurrentFinLiab + RF.currentFinLiab)} cr; interest fell from ₹${n0(RF.interestPrev)} cr to ₹${n0(RF.interest)} cr. It has not yet paid a dividend; management said on 14-Aug-2026: ${rup(G.rfcl)} **Numaligarh** is a profitable refinery being expanded from 3 to 9 million tonnes a year; its dividends to EIL have ranged from ₹11 cr to ₹55 cr a year.` },
    { callout: `**How we value them, and why not twice.** The street adds the stakes to a P/E on core earnings (PL Capital: Numaligarh at 1.5x and Ramagundam at 1.0x book). We value them at book (₹${n0(BAL.nrlFairValue + BAL.rfclCarrying)} cr, ₹${n1(stakePs)} a share) because neither is listed and Numaligarh's figure is already EIL's own fair-value estimate; at PL's 1.5x on Numaligarh the target would be ₹${n0(X.altTp.nrl15)}. Their income (share of Ramagundam ₹${n0(AS.otherIncomeBuild.rfclShare[0])} cr and Numaligarh dividend ₹${n0(AS.otherIncomeBuild.nrlDividend[0])} cr in FY27E) is taken out of core EPS (₹${n2(coreF[0])} in FY27E against ₹${n2(F.eps[0])} reported), so the P/E does not value it again. At ₹${n1(price)} the stakes are ${Math.round(stakePs / price * 100)}% of the share price.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: deep know-how in hydrocarbons; no edge in turnkey',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'AR FY26; company presentations and calls; GAM Research' },
    { callout: '**Competitive position flag: AMBER.** EIL\'s process-engineering record with Indian refiners is hard to copy and lets it win studies and project-management work early in each project. But its clients are a few public-sector refiners whose investment cycles set its revenue, consultancy work is still won in tenders against Indian and global engineering firms, and in turnkey it competes with private contractors on price.' },
  ],
};

module.exports = { orders, consultancy, turnkey, stakes, moat };
