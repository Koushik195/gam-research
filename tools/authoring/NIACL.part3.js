// New India Assurance report, part B-3: industry, tailwind test, lines of business (health, motor, commercial).
const X = require('./NIACL.ctx');
const { C, D, SG, K, K6, Q1, PR, pbExtra, NM, n0, n1, n2, SRC } = X;
const IN = D.industry, LN = SG.lines, A3 = SG.annual, QQ = SG.quarterly;
const shr = o => Object.entries(o).map(([l, [mkt, nia]]) => [l, n0(mkt), n0(nia), mkt ? `${n1(nia / mkt * 100)}%` : '—']);

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian general insurance: a ₹3.4 lakh crore market growing about 9-11% a year, with private and health-only insurers taking share',
  blocks: [
    { p: `The industry wrote ₹${n0(IN.fy26.industryGdpi)} cr of gross direct premium in FY26, up ${IN.fy26.growth}% (FY25: +${IN.fy25.growth}%), and grew ${IN.q1fy27.growth}% in Q1FY27. Health and personal accident is the largest line (44% of FY26 premium), then motor (32%). Growth comes from health (retail awareness, and the removal of GST on individual health policies, which the chairperson cited) and from vehicle sales. Property premium fell sharply in Q1FY27 as rates were cut (${IN.q1fy27.propertyPremium}% for the industry, per the company).` },
    { exhibit: { type: 'table', title: 'The market and New India\'s share by line, FY26 (₹ crore, domestic gross direct premium)', head: ['Line', 'Industry', 'New India', 'New India share'], rows: [...shr(IN.fy26Share), { hl: true, cells: ['**Total**', `**${n0(K6.industryGdpi)}**`, `**${n0(K6.gdpi)}**`, `**${n1(K6.marketShare)}%**`] }], source: `${SRC.fy26}, slide 14` } },
    { p: '**Structure.** Four state-owned general insurers (New India, United India, Oriental, National) once had the market to themselves. Today private multi-line insurers (ICICI Lombard, Bajaj General, HDFC Ergo, Tata AIG and others), standalone health insurers (Star Health, Niva Bupa, Care) and digital entrants (Go Digit) take most of the growth. New India is the only listed one of the four state insurers; GIC Re, the state reinsurer, is also listed.' },
    { exhibit: { type: 'table', title: 'Listed Indian general insurers on 30-Sep-2026', head: ['Company', 'Market value (₹ cr)', 'Trailing P/E (x)', 'P/B (x)', 'ROE FY26 (%)'], rows: [
      ...D.peers.tableSet.map(s => [NM[s], n0(PR[s].mcapCr), n1(PR[s].pe), n2(pbExtra(s).cur), n1(PR[s].roe)]),
      { hl: true, cells: ['**New India (standalone)**', `**${n0(X.mcap)}**`, `**${n1(X.price / (K6.pat / X.sh))}** (FY26)`, `**${n2(X.price / X.bvJun26)}** (Jun-26 book)`, `**${n1(K6.roe)}**`] },
    ], source: 'asof-peers.js (Screener.in data to 30-Sep-2026, NSE closes); P/B on Screener\'s exact book; New India from company filings' } },
    { callout: '**So what:** the industry is growing and becoming more profitable at the top (ICICI Lombard earns a high-teens ROE), but the growth goes mainly to private and health-only insurers. New India keeps its share only in lines where size and government relationships matter (fire, marine, group health).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the industry\'s growth reach New India? In premium, partly; in profit, not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Industry tailwind', 'Does it reach New India?', 'Evidence'], wide: [2], rows: [
      ['Health insurance growth', 'Partly', `Health GWP +${n1((A3[2].gwp['Health & PA'] / A3[1].gwp['Health & PA'] - 1) * 100)}% in FY26 but +${n1((QQ[1].gwp['Health & PA'] / QQ[0].gwp['Health & PA'] - 1) * 100)}% in Q1FY27; claims ratio ${n1(A3[2].icr['Health & PA'])}% (FY26), ${n1(QQ[1].icr['Health & PA'])}% (Q1FY27)`],
      ['Vehicle sales after the GST cut', 'Little', `Motor kept to single-digit growth by choice; motor TP premium +0.1% in FY26; claims ratio TP ${n1(A3[2].icr['Motor TP'])}%, OD ${n1(A3[2].icr['Motor OD'])}%`],
      ['Higher interest rates and equity gains on the float', 'Yes', `Investment income ₹${n0(K6.investmentIncome)} cr in FY26, the whole of profit`],
      ['Commercial lines (fire, engineering)', 'No, at present', `Fire GWP −13% in Q1FY27; industry property premium −27.8%`],
      ['Motor TP tariff rise', 'Not yet', 'MoRTH has not notified a TP premium revision (FY25 deck); the industry is "looking forward to a hike" (Q1FY27 deck)'],
    ], source: `${SRC.fy26}; ${SRC.q1}; ${SRC.call}` } },
    { callout: '**Verdict:** the tailwind reaches New India\'s premium line, not its profit line. Market share was flat at 12.6-12.7% over FY24-FY26, and the lines that grow fastest (retail health) are where private insurers price and distribute better.' },
  ],
};

const lines = {
  id: 'lines', nav: 'Health, motor, commercial', kicker: 'Lines of business', title: 'Three lines decide the combined ratio: health (48% of premium), motor (26%) and fire (15%)',
  blocks: [
    { pair: [
      { type: 'line', title: 'Claims ratios by line: motor TP has worsened every year', unit: 'Incurred claims ratio (%)', x: A3.map(a => a.fy), series: ['Health & PA', 'Motor TP', 'Motor OD', 'Fire'].map(l => ({ name: l, values: A3.map(a => a.icr[l]), fmt: 'pct' })), labels: 'last', source: 'Company presentations FY25, FY26' },
      { type: 'column', title: 'GWP growth by line, Q1FY27', unit: '% change on Q1FY26', x: LN.filter(l => l !== 'Crop'), series: [{ name: 'Growth', values: LN.filter(l => l !== 'Crop').map(l => Math.round((QQ[1].gwp[l] / QQ[0].gwp[l] - 1) * 1000) / 10), fmt: 'pct' }], labels: 'all', source: `${SRC.q1}, slide 9` },
    ] },
    { h: 'Health and personal accident' },
    { p: `Health is ₹${n0(A3[2].gwp['Health & PA'])} cr of premium (${n1(A3[2].gwp['Health & PA'] / A3[2].total * 100)}%) and ${n1(C.fy26Segments.marketShare['Health & PA'])}% of the domestic health market. Claims took ${n1(A3[2].icr['Health & PA'])}% of earned premium in FY26 (${n1(A3[0].icr['Health & PA'])}% in FY24); add commissions and expenses and the line loses money. Management wants more retail health, where pricing is better but the competition is the standalone health insurers with large agency forces.` },
    { h: 'Motor' },
    { p: `Motor own damage (OD) and third party (TP) together were ₹${n0(A3[2].gwp['Motor OD'] + A3[2].gwp['Motor TP'])} cr. TP premiums are set by the government (MoRTH); MoRTH has not notified a revision (FY25 deck) and claim inflation continues (Q1FY27 deck): the TP claims ratio went from ${n1(A3[0].icr['Motor TP'])}% (FY24) to ${n1(A3[2].icr['Motor TP'])}% (FY26) and ${n1(QQ[1].icr['Motor TP'])}% in Q1FY27. Management is cutting heavy commercial vehicles (45.6% of the motor book in FY26) and raising OD rates in selected segments; it expects the mix correction to take "another year".` },
    { h: 'Fire, engineering and other commercial lines' },
    { p: `Fire (₹${n0(A3[2].gwp.Fire)} cr) and "others" (engineering, liability, surety, aviation; ₹${n0(A3[2].gwp.Others)} cr) are where New India is strongest: ${n1(C.fy26Segments.marketShare.Fire)}% of the fire market. They are profitable before expenses (claims ratios ${n1(A3[2].icr.Fire)}% and ${n1(A3[2].icr.Others)}% in FY26) but price-cyclical: Q1 is the property-renewal quarter, and Q1FY27 fire premium fell ${n1(-(QQ[1].gwp.Fire / QQ[0].gwp.Fire - 1) * 100)}%. An aviation loss raised FY26 claims (chairperson's statement).` },
    { callout: '**Verdict:** the only line that reliably makes money (commercial) is shrinking in the current pricing cycle; the two biggest lines (health and motor) both run claims ratios near or above 100%. The combined ratio will not fall below about 115% without a TP tariff rise.' },
  ],
};
module.exports = { industry, tailwind, lines };
