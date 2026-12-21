// Larsen & Toubro report, part 3: the project segments, the listed subsidiaries, realty and exits, competitive position.
const X = require('./LT.ctx');
const { C, D, F, n0, n1, n2, pc, lcr, SA, SQ, FY, Q1, PPMK, SUB, SUBS, shares, stakeMkt, stakeVal, stakePs, DISC, byStake, shortName, model, ppmRev, ppmEbitda, ppmMargin, price, BUILD, CB } = X;
const q26 = SQ[0], q27 = SQ[1], f26 = SA.at(-1);
const mgv = (o, k) => o[k + 'Ebitda'] / o[k + 'Rev'] * 100;
const gr = (a, z) => `${z >= a ? '+' : '−'}${Math.abs(Math.round((z / a - 1) * 100))}%`;
const NM = { iu: 'Infrastructure & Urban', econv: 'Energy - Conventional', egreen: 'Energy - Green', mp: 'Manufacturing & Precision' };
const FYS = SA.map(a => a.fy);
const subM = Object.fromEntries(SUBS.map(s => [s, model(s)]));
const subRow = s => { const m = subM[s], a = m.annual, i = a.labels.length - 1, S = SUB[s]; return [`**${shortName(s)}** (${s})`, S.pctHeld + '%', n0(a.pat[i]), n0(S.F.pat[1]), '₹' + n0(S.close30Sep), n1(S.close30Sep / S.F.eps[1]) + 'x', n0(S.mkt), n0(byStake[s].ps), `${S.ourRating}, ₹${n0(S.ourTarget)}`]; };

const projects = {
  id: 'projects', nav: 'Project segments', kicker: 'Projects & Manufacturing', title: `Projects & Manufacturing: margin ${n1(mgv(f26, 'ppm'))}% in FY26, ${n1(mgv(q27, 'ppm'))}% in Q1FY27; energy is where the growth is`,
  blocks: [
    { p: `**Infrastructure & Urban** (${Math.round(f26.iuRev / f26.ppmRev * 100)}% of project revenue) did not grow in FY26 (₹${n0(f26.iuRev)} cr) and fell ${gr(q26.iuRev, q27.iuRev).replace('−', '')} in Q1FY27. Water projects slowed while Jal Jeevan Mission funds were held up, and Q1 carried about ₹${n0(Q1.eclProvision)} cr of extra credit-loss provisions on water and old India jobs, which took the margin to ${n1(mgv(q27, 'iu'))}%. Management says funds are flowing again and that some provisions will reverse as bills are collected.` },
    { p: `**Energy - Conventional** grew ${gr(SA.at(-2).econvRev, f26.econvRev)} in FY26 and ${gr(q26.econvRev, q27.econvRev)} in Q1FY27 on Gulf gas and offshore jobs and the revival of thermal-power ordering in India. Its margin fell from 10.1% in FY24 to ${n1(mgv(f26, 'econv'))}% in FY26 on cost overruns in legacy jobs that management says are now handed over; Q1FY27 was ${n1(mgv(q27, 'econv'))}%. **Energy - Green** went from nothing to ₹${n0(f26.egreenRev)} cr in three years on Gulf solar parks, and now holds ₹${n0(Q1.orderBookBySegment.offshoreWind)} cr of offshore-wind platform orders from a European grid operator. Its Q1FY27 revenue fell ${gr(q26.egreenRev, q27.egreenRev).replace('−', '')} because material for the solar jobs could not move through the Strait of Hormuz on time.` },
    { p: `**Manufacturing & Precision** (heavy engineering, defence, precision engineering and the new electronics units) is the highest-margin project segment at ${n1(mgv(f26, 'mp'))}% in FY26 and grew ${gr(SA.at(-2).mpRev, f26.mpRev)}; Q1FY27 margin was ${n1(mgv(q27, 'mp'))}% (${n1(mgv(q26, 'mp'))}%) on job mix. Large defence programmes that L&T is bidding for (the AMCA fighter, remotely piloted aircraft) are not in the order book or in our numbers.` },
    { pair: [
      { type: 'column', title: 'Project revenue by segment', unit: '₹ crore', x: FYS, series: PPMK.map(k => ({ name: NM[k], values: SA.map(a => a[k + 'Rev']), fmt: 'num' })), labels: 'none', source: 'Q4FY26 presentation (restated segment history)' },
      { type: 'line', title: 'Segment EBITDA margins: energy down, the rest flat', unit: 'EBITDA margin (%)', x: FYS.slice(1), series: PPMK.map(k => ({ name: NM[k], values: SA.slice(1).map(a => Math.round(mgv(a, k) * 10) / 10), fmt: 'pct' })), labels: 'last', min: -15, max: 20, source: 'Q4FY26 presentation. Energy - Green lost money in FY23, its first year.' },
    ] },
    { exhibit: { type: 'table', title: 'Projects & Manufacturing: our forecasts (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...PPMK.map(k => [NM[k] + ' revenue', n0(SA.at(-2)[k + 'Rev']), n0(f26[k + 'Rev']), ...F.seg[k].revenue.map(n0)]),
      { hl: true, cells: ['**Project revenue**', n0(SA.at(-2).ppmRev), n0(f26.ppmRev), ...ppmRev.map(v => `**${n0(v)}**`)] },
      ['growth', gr(SA.at(-3).ppmRev, SA.at(-2).ppmRev), gr(SA.at(-2).ppmRev, f26.ppmRev), gr(f26.ppmRev, ppmRev[0]), gr(ppmRev[0], ppmRev[1]), gr(ppmRev[1], ppmRev[2])],
      ...PPMK.map(k => [NM[k] + ' margin', n1(mgv(SA.at(-2), k)) + '%', n1(mgv(f26, k)) + '%', ...F.seg[k].adjEbitda.map((e, i) => n1(e / F.seg[k].revenue[i] * 100) + '%')]),
      { hl: true, cells: ['**Project EBITDA**', n0(SA.at(-2).ppmEbitda), n0(f26.ppmEbitda), ...ppmEbitda.map(v => `**${n0(v)}**`)] },
      ['Project margin', n1(mgv(SA.at(-2), 'ppm')) + '%', n1(mgv(f26, 'ppm')) + '%', ...ppmMargin.map(v => n1(v) + '%')],
    ], source: 'Q4FY26 presentation; GAM estimates. Management guides to a project margin of about 7.8% for FY27; we are at ' + n1(ppmMargin[0]) + '% after the weak first quarter (7.0%).' } },
    { callout: `**Our view:** we assume project revenue grows ${gr(f26.ppmRev, ppmRev[0])} in FY27E (management: 10-12% for the group, soft first half) and ${gr(ppmRev[0], ppmRev[1])} in FY28E as the Gulf energy and offshore-wind jobs move into fabrication, with the margin rising to ${n1(ppmMargin[2])}% by FY29E on a richer mix. The margin has disappointed for three years, so this is the assumption to test each quarter.` },
  ],
};

const subsidiaries = {
  id: 'subsidiaries', nav: 'Listed subsidiaries', kicker: 'Subsidiaries', title: `Three listed stakes worth ${lcr(stakeMkt)} at market: ₹${n0(stakeMkt / shares)} per L&T share before any discount, ₹${n0(stakePs)} after 20%`,
  blocks: [
    { p: `L&T's stakes in LTIMindtree, L&T Technology Services and L&T Finance can be priced every day. At the 30-Sep-2026 closes they were worth ₹${n0(stakeMkt)} cr, or ${Math.round(stakeMkt / (price * shares) * 100)}% of L&T's market value. We cover all three: we rate LTIMindtree and LTTS BUY and L&T Finance SELL, and our LTM, LTTS and LTF models supply the Technology and Financial Services forecasts in this report, so the group numbers are consistent with what we publish on the subsidiaries.` },
    { exhibit: { type: 'table', title: 'The listed subsidiaries at 30-Sep-2026', head: ['Company', 'L&T holds', 'FY26 profit (₹ cr)', 'FY28E profit, GAM (₹ cr)', 'Price', 'P/E FY28E', 'L&T stake at market (₹ cr)', 'Per L&T share after 20% (₹)', 'Our rating and target'], rows: [
      ...SUBS.map(subRow),
      { hl: true, cells: ['**Total**', '', '', '', '', '', `**${n0(stakeMkt)}**`, `**${n0(stakePs)}**`, ''] },
    ], source: 'FY26 annual report (shares held at 31-Mar-2026); NSE closes on 30-Sep-2026; GAM models for LTM, LTTS and LTF. Profit is each company\'s own net profit, not L&T\'s share.' } },
    { p: `**Why a discount at all.** An investor can buy the subsidiaries directly, L&T would pay tax if it sold, and it has shown no intention of selling. Brokers take 15-25% off (Prabhudas Lilladher 15%, Motilal Oswal and JM Financial about 25%). Our house rule for a listed stake inside an operating company is market value less ${DISC}%. We use market prices, not our own targets, so that the L&T target does not depend on our views of three other stocks; valuing the stakes at our targets is shown as a sensitivity in the valuation chapter.` },
    { p: `**What consolidation hides.** The Technology segment earned L&T ₹${n0(FY.patBySegment.tps)} cr in FY26, less than its share of the two IT companies' profit: the difference (about ₹768 cr before exceptional items) is start-up losses in data centres, semiconductor design and digital platforms and consolidation entries. We carry a drag of ₹${n0(-CB.tpsOther[0])}-${n0(-CB.tpsOther[1])} cr a year in the core business for these.` },
    { callout: `**So what:** about ₹${n0(stakePs)} of the ₹${n0(price)} share price is the three subsidiaries at a 20% discount. The remaining ₹${n0(price - stakePs)} is what the market pays for the project business, realty, the new ventures and the parent's cash.` },
  ],
};

const realtyExits = {
  id: 'realty', nav: 'Realty & exits', kicker: 'Other businesses', title: 'Realty is growing fast from a small base; the concessions are nearly gone',
  blocks: [
    { p: `**Realty** booked revenue of ₹${n0(f26.realtyRev)} cr in FY26 at an EBITDA margin of ${n1(mgv(f26, 'realty'))}%, on pre-sales of about ₹9,400 cr; sold but unrecognised revenue was ₹${n0(Q1.orderBookBySegment.realty)} cr at Jun-2026. Q1FY27 revenue was ₹${n0(q27.realtyRev)} cr (₹${n0(q26.realtyRev)} cr). The business is being moved into a separate subsidiary, L&T Realty Properties, through a court-approved scheme (board approval 8-Dec-2025), and Lakshya 31 gives it ₹4,400 cr of capital. We forecast revenue of ₹${n0(F.seg.realty.revenue[0])} cr, ₹${n0(F.seg.realty.revenue[1])} cr and ₹${n0(F.seg.realty.revenue[2])} cr at a 40% margin.` },
    { p: `**Development Projects** held Nabha Power and the Hyderabad Metro. Nabha was sold on 25-Jun-2026. The metro, which was loss-making under its debt, has been consolidated only to 30-Apr-2026 under the agreement with the Telangana government's company (loss of ₹${Q1.metroLossApril} cr for April). We could not find an announcement that the sale had completed by 30-Sep-2026; our forecasts follow the Q1FY27 accounts and exclude it from May-2026.` },
    { exhibit: { type: 'table', title: 'What the exits remove (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E'], rows: [
      ['Development Projects revenue', n0(SA.at(-2).devRev), n0(f26.devRev), n0(q27.devRev), n0(F.seg.dev.revenue[0]), n0(F.seg.dev.revenue[1])],
      ['Development Projects EBITDA', n0(SA.at(-2).devEbitda), n0(f26.devEbitda), n0(q27.devEbitda), n0(F.seg.dev.adjEbitda[0]), n0(F.seg.dev.adjEbitda[1])],
      ['Profit attributable to L&T', '–', n0(FY.patBySegment.dev), n0(Q1.patBySegment.dev), '–', '–'],
    ], source: 'Q4FY26 and Q1FY27 presentations; GAM estimates' } },
    { callout: 'The exits cost about ₹5,000 cr of revenue but the segment lost ₹407 cr for shareholders in FY26 after interest. Their removal lowers group finance cost and depreciation and lifts return on equity.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Competitive position', title: 'Unmatched scale and qualification in India; in the Gulf, a preferred contractor to a few large clients',
  blocks: [
    { exhibit: { type: 'table', title: 'Sources of advantage', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'L&T filings, presentations and calls; GAM Research' } },
    { p: `The advantage shows in order wins and in the balance sheet, not in the margin: a project margin of 7-8% and a return on equity of ${n1(FY.roe)}% are respectable, not exceptional. Scale lets L&T take jobs no Indian rival can, but large clients (governments and national oil companies) hold the pricing power, and half the book is fixed-price.` },
    { callout: '**Our view:** competitive position GREEN for access to work, AMBER for the ability to turn it into rising margins. We show it as GREEN on the cover with this caveat.' },
  ],
};

module.exports = { projects, subsidiaries, realtyExits, moat };
