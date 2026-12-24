// CMPDI report, part 3: service lines (revenue and margin by line), the Coal India relationship, moat.
const X = require('./CMPDI.ctx');
const { C, D, A, n0, n1, rup, b, Q1, FY26, LINES, LAB, BL, SB, YRS, yr, segM } = X;
const CL = C.clients, QS = Q1.segments, BAL = FY26.balance;
const SY = ['FY23', 'FY24', 'FY25', 'FY26'];
const g = (k, a, z) => `${((yr(z)[k] / yr(a)[k] - 1) * 100 >= 0 ? '+' : '−')}${Math.abs((yr(z)[k] / yr(a)[k] - 1) * 100).toFixed(1)}%`;

const segments = {
  id: 'segments', nav: 'Service lines', kicker: 'Segments', title: 'Exploration doubled in three years; planning & design has stalled; geomatics and environment carry the profit',
  blocks: [
    { p: `**Exploration** (${Math.round(FY26.segments.ex.rev / A.sales[b] * 100)}% of FY26 revenue) went from ₹${n0(yr('FY23').ex)} cr in FY23 to ₹${n0(yr('FY26').ex)} cr in FY26, as the Ministry of Coal's scheme paid for more regional and detailed drilling and CMPDI outsourced much of it: FY26's drilling target of 11.0 lakh m was split 4.30 lakh m for CMPDI's own rigs and 6.70 lakh m for contractors (11.505 lakh m was achieved); contract costs rose ${n1((FY26.contractual / FY26.contractualPrev - 1) * 100)}% to ₹${n0(FY26.contractual)} cr. Its margin before the back pay was ${n1(segM('FY26', 'ex', true))}% (${n1(segM('FY25', 'ex'))}% in FY25). **Planning & design** (${Math.round(FY26.segments.pd.rev / A.sales[b] * 100)}%) peaked at ₹${n0(yr('FY24').pd)} cr in FY24 and was ₹${n0(yr('FY26').pd)} cr in FY26; it carried ₹${n1(FY26.oneOff.byLine.pd)} cr of the ₹${n1(FY26.oneOff.payRevisionArrears)} cr back pay, because it employs most of the engineers. **Geomatics** and **environment** grow steadily (${g('geo', 'FY23', 'FY26')} and ${g('env', 'FY23', 'FY26')} over three years) at 68-82% margins on the company's allocation.` },
    { pair: [
      { type: 'column', title: 'Revenue by service line, FY23-FY26', unit: '₹ crore', x: SY, series: LINES.map(k => ({ name: LAB[k].replace(/ \(.*\)/, ''), values: SY.map(y => Math.round(yr(y)[k])), fmt: 'num' })), labels: 'none', source: 'RHP p.403 (FY23-24); FY26 results presentation (FY25-26)' },
      { type: 'column', title: 'Q1FY27 vs Q1FY26: growth in three of four lines', unit: 'Revenue, ₹ crore', x: LINES.map(k => LAB[k].replace(/ \(.*\)/, '')), series: [{ name: 'Q1FY26', values: LINES.map(k => QS[k][1]), fmt: 'num' }, { name: 'Q1FY27', values: LINES.map(k => QS[k][0]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 results presentation (20-Jul-2026), p.8-9' },
    ] },
    { exhibit: { type: 'table', title: 'Segment margins: reported, before back pay, and our assumptions (%)', head: ['Service line', 'FY25', 'FY26 reported', 'FY26 before back pay', 'Q1FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...LINES.map(k => [LAB[k], n1(segM('FY25', k)), n1(segM('FY26', k)), n1(segM('FY26', k, true)), n1(QS[k][3] / QS[k][1] * 100), n1(QS[k][2] / QS[k][0] * 100), ...YRS.map(y => n1(SB.margins[y][k]))]),
      { hl: true, cells: ['**All four (= profit before other income and tax)**', n1(807.37 / yr('FY25').rev * 100), n1(FY26.segments.total / A.sales[b] * 100), n1((FY26.segments.total + FY26.oneOff.payRevisionArrears) / A.sales[b] * 100), n1(81.35 / 409.25 * 100), n1(137.49 / 481.37 * 100), ...YRS.map(y => n1(X.segEbit(y) / X.blSum(y) * 100))] },
    ], source: 'FY26 and Q1FY27 results presentations; GAM Research estimates (segmentBuild in assumptions.json)' } },
    { callout: `**What we assume:** exploration grows fastest (+12% / +9% / +8%) at a falling margin (${SB.margins.FY27E.ex}% to ${SB.margins.FY29E.ex}%) as outsourced metres rise; planning & design recovers to ${SB.margins.FY27E.pd}-${SB.margins.FY29E.pd}% from FY26's ${n1(segM('FY26', 'pd', true))}% before back pay, still below FY25's ${n1(segM('FY25', 'pd'))}% because the new pay scales stay; geomatics and environment keep most of their margin. Q1 is the weakest quarter (Q1FY26 was 17.7% of FY26 revenue, Q4FY26 35.7%), so one quarter says little: Q1FY27's 28.6% segment margin compares with 32.1% for FY26 and 19.9% in Q1FY26.` },
  ],
};

const customer = {
  id: 'customer', nav: 'Coal India and the Ministry', kicker: 'The client', title: 'Two-thirds of revenue from Coal India, a third paid by the Ministry\'s scheme, 96% from government',
  blocks: [
    { p: `CMPDI's revenue comes from a handful of related government clients. The Coal India group was ${CL.cilShare.FY23}% of revenue in FY23, ${CL.cilShare.FY24}% in FY24, ${CL.cilShare.FY25}% in FY25 and ${CL.cilShare['9MFY26']}% in the nine months to December 2025. The Ministry of Coal's Central Sector Scheme for exploration paid ₹${n0(CL.cssFunding.FY23[0])} cr (FY23), ₹${n0(CL.cssFunding.FY24[0])} cr (FY24) and ₹${n0(CL.cssFunding.FY25[0])} cr (FY25, ${CL.cssFunding.FY25[1]}% of revenue); government bodies together were ${CL.govtShare['9MFY26']}-${CL.govtShare.FY23}% of revenue. The RHP says: "${rup(CL.nomination)}" That is why margins are high and why work arrives without bidding. It is also why the growth rate is a policy choice made in Kolkata (Coal India) and New Delhi (the Ministry), not in Ranchi.` },
    { exhibit: { type: 'table', title: 'Who pays CMPDI (% of revenue from operations)', head: ['', 'FY23', 'FY24', 'FY25', '9MFY25', '9MFY26'], rows: [
      ['Coal India and its subsidiaries', ...['FY23', 'FY24', 'FY25', '9MFY25', '9MFY26'].map(k => n1(CL.cilShare[k]))],
      ['Ministry of Coal exploration scheme (CSS) funding', ...['FY23', 'FY24', 'FY25', '9MFY25', '9MFY26'].map(k => n1(CL.cssFunding[k][1]))],
      ['All government entities and agencies', ...['FY23', 'FY24', 'FY25', '9MFY25', '9MFY26'].map(k => n1(CL.govtShare[k]))],
      ['Top ten clients', n1(CL.top10Share.FY23), n1(CL.top10Share.FY24), n1(CL.top10Share.FY25), '95.0', n1(CL.top10Share['9MFY26'])],
    ], source: 'CMPDI RHP (12-Mar-2026), risk factors 1, 2, 4 and 5 (p.38-43). Scheme funding overlaps with the Coal India share where exploration is in Coal India blocks' } },
    { p: `**How it pays.** Debtors were ₹${n0(BAL.debtors.total)} cr at March 2026 (Coal India group ₹${n0(BAL.debtors.cil)} cr, ministries ₹${n0(BAL.debtors.ministry)} cr, others ₹${n0(BAL.debtors.others)} cr) and ₹${n0(Q1.debtors.total)} cr at June 2026. Coal India paid in ${n1(BAL.cilDebtorDays)} days of its gross billing of ₹${n0(BAL.cilGrossSales)} cr in FY26 (${n1(BAL.cilDebtorDaysPrev)} days in FY25). Slow, but it pays.` },
    { callout: `**What we watch:** Coal India's own output fell in FY26 and again in April-August 2026, its FY27 target is 815 MT, and its brokers (ICICI Direct, Nuvama, Citi in our Coal India report) are cautious on volume growth. CMPDI's planning work for new mines is the part most exposed; exploration paid by the Ministry is the part least exposed. A diversification story (76 clients, Adani Enterprises among them) exists but is small: the non-government share of revenue was ${n1(100 - CL.govtShare['9MFY26'])}% in 9MFY26.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: a captive franchise, not a competitive one',
  blocks: [
    { exhibit: { type: 'table', title: 'Sources of advantage', head: ['Source', 'Strength', 'Evidence', 'So what'], wide: [2, 3], rows: D.moat.map(r => r.map(rup)), source: 'CMPDI RHP; AR FY26; results presentations; GAM Research' } },
    { callout: `**Verdict:** ${rup(D.moatVerdict)} No private consultant has CMPDI's coal data, rig fleet or relationship with Coal India, and none is likely to get them. But the advantage is a parent's choice, not a market's verdict: if Coal India tendered its planning work, CMPDI's margins would be tested for the first time. We rate the competitive position AMBER: secure inside the group, unproven outside it.` },
  ],
};

module.exports = { segments, customer, moat };
