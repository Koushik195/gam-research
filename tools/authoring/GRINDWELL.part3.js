// Grindwell Norton report, part 3: segments and the moat scorecard.
const X = require('./GRINDWELL.ctx');
const { C, D, AS, F, SA, SQ, QL, n0, n1, yr } = X;
const Y = yr('FY26'), Y25 = yr('FY25'), LQ = SQ.at(-1), YE = ['FY27E', 'FY28E', 'FY29E'];
const seg = key => AS.segments.find(s => s.key === key), rev = key => F.seg[key].revenue;
const g3 = key => seg(key).growth.map(g => `+${g}%`).join(' / '), m3 = key => seg(key).marginPct.map(m => `${m}%`).join(' / ');
const pairOf = (key, t1, t2, min, max) => ({ pair: [
  { type: 'column', title: t1, unit: 'Revenue (₹ crore); FY27-29E = GAM', x: [...SA.map(a => a.fy), ...YE], series: [{ name: 'Revenue', values: [...SA.map(a => a[key + 'Rev']), ...rev(key)], fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates' },
  { type: 'line', title: t2, unit: 'Segment result (% of revenue)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q[key + 'Margin']), fmt: 'pct' }], labels: 'all', min, max, source: 'Results filings (segment note), as tabulated by PL; Q1FY27 filing' },
] });
const ptEps = key => rev(key)[1] / 100 * 0.748 / F.shares;

const abrasives = {
  id: 'abrasives', nav: 'Abrasives', kicker: `Segment 1 (${Math.round(Y.abRev / Y.rev * 100)}% of revenue)`, title: 'Abrasives: the market leader is growing again, but at thinner margins',
  blocks: [
    { p: `GNO makes the full range: bonded wheels for precision grinding, thin wheels for cutting, coated papers and belts, diamond-based super-abrasives and construction products, at Mora, Bengaluru, Nagpur and Baddi. The annual report calls it the market leader. No single customer industry takes more than 15%, and dealers bring 37% of company sales.` },
    { p: `FY24 and FY25 were weak: revenue grew 3-7% a year while Chinese thin wheels flooded the retail end. The second half of FY26 was better, and Q4FY26 (+15.1%) and Q1FY27 (+10.0%, to ₹${n0(LQ.abRev)} cr) show real momentum. PL credits market-share gains. Margins have not followed: ${n1(yr('FY23').abMargin)}% in FY23, ${n1(Y.abMargin)}% in FY26, ${n1(LQ.abMargin)}% in Q1FY27.` },
    pairOf('ab', `Revenue ${g3('ab')} on our numbers`, 'Margin: stuck near 13%', 8, 18),
    { p: `**Our forecast:** margins of ${m3('ab')} in FY27-29E. The end of China's export rebate should let makers raise prices, but their alumina grain also comes from China, so we do not assume a return to 14%. Each point of margin is worth about ₹${n1(ptEps('ab'))} of FY28E EPS.` },
  ],
};

const ceramics = {
  id: 'ceramics', nav: 'Ceramics & Plastics', kicker: `Segment 2 (${Math.round(Y.cpRev / Y.rev * 100)}% of revenue)`, title: 'Ceramics & Plastics: the growth engine, with margins finally turning up',
  blocks: [
    { p: `Two very different halves share this segment. **Ceramics and refractories** line furnaces, make kiln parts and protect iron and steel plants from heat and wear; GNO also makes silicon carbide grain at Tirupati and in Bhutan. **Performance polymers** make small, engineered parts: door-hinge bearings, seals, tubing and single-use bags for biotech, and tapes for cars and electric batteries. The company does not publish the split.` },
    { p: `Revenue has more than doubled since FY21 (₹${n0(yr('FY21').cpRev)} cr to ₹${n0(Y.cpRev)} cr), helped by PRS Permacel. But the margin slid from ${n1(yr('FY22').cpMargin)}% in FY22 to ${n1(Y25.cpMargin)}% in FY25. We read that as the cost of filling new plants; the annual report also blames cheap silicon-carbide imports. It has now turned: ${n1(SQ.find(q => q.q === 'Q4FY26').cpMargin)}% in Q4FY26 and ${n1(LQ.cpMargin)}% in Q1FY27, on ${n1(C.q1fy27.segYoY.cp)}% growth.` },
    pairOf('cp', `Revenue ${g3('cp')} on our numbers`, 'Margin: 16% to 21% in two quarters', 10, 26),
    { p: `**Our forecast:** margins of ${m3('cp')}, below the latest quarter, because two good quarters are not yet a trend and the polymer business imports much of its material. If the margin held at Q1FY27's ${n1(LQ.cpMargin)}%, FY28E EPS would be about ${Math.round((LQ.cpMargin - seg('cp').marginPct[1]) * ptEps('cp') / F.eps[1] * 100)}% higher; at FY25's ${n1(Y25.cpMargin)}% it would be about ${Math.round((seg('cp').marginPct[1] - Y25.cpMargin) * ptEps('cp') / F.eps[1] * 100)}% lower. This segment decides whether our forecast is right.` },
  ],
};

const digital = {
  id: 'digital', nav: 'Digital & others', kicker: 'Segments 3 and 4 (10% of revenue)', title: 'Digital Services: a steady fee from the parent, not a growth business',
  blocks: [
    { p: `About 650 people run applications, networks and cyber-security for Saint-Gobain worldwide. They are paid cost plus a margin, so the business earns a reliable ${n1(Y.dgMargin)}% and ₹${n0(Y.dgPbit)} cr a year (${Math.round(Y.dgPbit / Y.segPbit * 100)}% of segment profit). The annual report is blunt: "The growth in this segment is limited and future growth can happen only on account of cost inflation."` },
    pairOf('dg', `Revenue ${g3('dg')} on our numbers`, 'Margin: 24-30%, drifting down', 15, 35),
    { p: `The **Others** line (₹${n0(Y.otRev)} cr, ${n1(Y.otMargin)}% margin) is traded and sundry products; it is small and lumpy.` },
    { callout: `**So what:** the IT centre depends on one customer, which is also the owner. Saint-Gobain could move the work or cut the mark-up. Losing the profit entirely would cost about ₹${n1(Y.dgPbit * 0.748 / F.shares)} a share.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a broad range and borrowed know-how',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'AR FY26; MNCL (30-Sep-2026); GAM Research' } },
    { callout: `**Verdict: a good moat in custom products, a thin one in commodity wheels.** The core business earned ${Math.round(X.A.coreRoce[X.b])}% before tax on its capital in FY26, which says customers do pay for quality and service. Where the product is a plain cutting disc, price wins.` },
  ],
};
module.exports = { abrasives, ceramics, digital, moat };
