// Trident report, part 3: home textiles (towels and bed sheets), yarn and paper, and the moat scorecard.
const X = require('./TRIDENT.ctx');
const { C, SG, n0, n1, F, bld, LB } = X;
const SA = SG.annual, QS = SG.quarterly, FY = C.fy26, Q = C.q1fy27;
const a = fy => SA.find(r => r.fy === fy), A26 = a('FY26'), A25 = a('FY25');
const yrs = SA.map(r => r.fy);
const SRC = 'Annual Report FY26 (segment note 39); NSE integrated filings for the quarters; CARE Ratings (7-Sep-2026)';
const line = k => bld.map(r => r.lines.find(l => l.key === k).v);
const g = k => LB.lines.find(l => l.key === k).growth.map(v => (v > 0 ? '+' : '') + v + '%').join(' / ');
const fy26 = k => LB.lines.find(l => l.key === k).fy26;
const m = (e, r) => n1(e / r * 100) + '%';
const qs = QS.filter(q => q.towelRev);
const r1 = v => Math.round(v * 10) / 10;

const core = {
  id: 'core', nav: 'Home textiles: towels and sheets', kicker: 'Core business', title: 'Home textiles: 54% of revenue; towels held up in FY26, bed sheets lost a quarter of their sales, and neither grew in Q1FY27',
  blocks: [
    { p: `Towels and bed sheets together had segment revenue of ₹${n0(A26.towelRev + A26.bedRev)} cr in FY26 (₹${n0(A25.towelRev + A25.bedRev)} cr in FY25) and segment EBIT of ₹${n0(A26.towelEbit + A26.bedEbit)} cr (₹${n0(A25.towelEbit + A25.bedEbit)} cr). Inside that, the two lines moved in opposite directions. Towel EBIT rose from ₹${n0(A25.towelEbit)} cr to ₹${n0(A26.towelEbit)} cr as bath-linen utilisation went from ${A25.bathUtil}% to ${A26.bathUtil}%. Bed-sheet revenue fell ${n0((1 - A26.bedRev / A25.bedRev) * 100)}% to ₹${n0(A26.bedRev)} cr and EBIT halved to ₹${n0(A26.bedEbit)} cr, with utilisation down from ${A25.bedUtil}% to ${A26.bedUtil}%. These segment figures are before the yarn unit's margin on the yarn it supplies, so the integrated profit on a towel is higher than the towel segment shows.` },
    { pair: [
      { type: 'column', title: 'Towels and bed sheets: quarterly segment revenue', unit: '₹ crore', x: qs.map(q => q.q), series: [{ name: 'Towels', values: qs.map(q => Math.round(q.towelRev)), fmt: 'num' }, { name: 'Bed sheets', values: qs.map(q => Math.round(q.bedRev)), fmt: 'num' }], labels: 'all', source: 'NSE integrated filings (Q1FY26 from the standalone segment note)' },
      { type: 'line', title: 'Segment EBIT margin by quarter: towels 5.3% in Q1FY27', unit: 'Segment EBIT ÷ segment revenue (%)', x: qs.map(q => q.q), series: [{ name: 'Towels', values: qs.map(q => r1(q.towelEbit / q.towelRev * 100)), fmt: 'pct' }, { name: 'Bed sheets', values: qs.map(q => r1(q.bedEbit / q.bedRev * 100)), fmt: 'pct' }], labels: 'all', source: 'NSE integrated filings' },
    ] },
    { exhibit: { type: 'table', title: 'Utilisation and segment profit', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Bath linen utilisation', A25.bathUtil + '%', A26.bathUtil + '%', 'not disclosed'],
      ['Bed linen utilisation', A25.bedUtil + '%', A26.bedUtil + '%', 'not disclosed'],
      ['Towel revenue (₹ cr)', n0(A25.towelRev), n0(A26.towelRev), n0(Q.segments.towel[0])],
      ['Towel EBIT margin', m(A25.towelEbit, A25.towelRev), m(A26.towelEbit, A26.towelRev), m(Q.segments.towel[1], Q.segments.towel[0])],
      ['Bed-sheet revenue (₹ cr)', n0(A25.bedRev), n0(A26.bedRev), n0(Q.segments.bedsheets[0])],
      ['Bed-sheet EBIT margin', m(A25.bedEbit, A25.bedRev), m(A26.bedEbit, A26.bedRev), m(Q.segments.bedsheets[1], Q.segments.bedsheets[0])],
    ], source: `${SRC}. Utilisation is from CARE; the company stopped publishing it in its presentations.` } },
    { p: `**What we assume.** Towels grow ${g('towel')} and bed sheets ${g('bed')} in FY27-29E. That takes towel revenue to ₹${n0(line('towel')[2])} cr and bed sheets to ₹${n0(line('bed')[2])} cr in FY29E; bed sheets would only then pass their FY25 level of ₹${n0(A25.bedRev)} cr. The case for growth is the low base of the second half of FY26 (the 50% duty), plants running at 47% and 63%, and the UK agreement. The case against is the June quarter itself. MOFSL assumes home textiles grow 16% a year over FY26-28; we are lower.` },
    { callout: `**So what:** every 10 points of utilisation in towels and sheets is a large swing in profit because the looms, the dye houses and the people are already paid for. We do not forecast a return to the FY22 margin. A reader should treat our towel and sheet growth rates as the main forecast risk in both directions.` },
  ],
};

const growth = {
  id: 'growth', nav: 'Yarn and paper', kicker: 'Other businesses', title: 'Yarn made 52% of Q1FY27 segment profit on what Crisil calls an inventory benefit; paper is the steadiest earner and its margin is falling',
  blocks: [
    { p: `**Yarn.** Segment revenue was ₹${n0(A26.yarnRev)} cr in FY26, of which ₹${n0(A26.inter)} cr (${n0(A26.inter / A26.yarnRev * 100)}%) was yarn sold to the company's own towel and sheet units at "cost plus appropriate margin" (AR FY26, note 39). Segment EBIT was ₹${n0(A26.yarnEbit)} cr, a margin of ${m(A26.yarnEbit, A26.yarnRev)}. In Q1FY27 yarn EBIT was ₹${n0(Q.segments.yarn[1])} cr on revenue of ₹${n0(Q.segments.yarn[0])} cr, a margin of ${m(Q.segments.yarn[1], Q.segments.yarn[0])}: two-thirds of the whole of FY26's yarn profit in one quarter. Crisil (25-Aug-2026) attributes the quarter to "improvement in realisation and large inventory benefit in the yarn segment". Cotton bought cheaper and sold as yarn at a higher price is a one-time gain. We assume yarn revenue grows ${g('yarn')} and do not carry the Q1 margin forward.` },
    { pair: [
      { type: 'column', title: 'Segment EBIT by quarter: yarn jumped in Q1FY27', unit: '₹ crore, before unallocated costs', x: qs.map(q => q.q), series: [{ name: 'Yarn', values: qs.map(q => Math.round(q.yarnEbit)), fmt: 'num' }, { name: 'Towels + bed sheets', values: qs.map(q => Math.round(q.towelEbit + q.bedEbit)), fmt: 'num' }, { name: 'Paper', values: qs.map(q => Math.round(q.paperEbit)), fmt: 'num' }], labels: 'all', source: 'NSE integrated filings' },
      { type: 'line', title: 'Paper and chemicals: EBIT margin 28% → 18% in five quarters', unit: 'Segment EBIT ÷ segment revenue (%)', x: qs.map(q => q.q), series: [{ name: 'Paper margin', values: qs.map(q => r1(q.paperEbit / q.paperRev * 100)), fmt: 'pct' }], labels: 'all', source: 'NSE integrated filings' },
    ] },
    { p: `**Paper and chemicals.** Revenue ₹${n0(A26.paperRev)} cr in FY26 (+${n0((A26.paperRev / A25.paperRev - 1) * 100)}%), EBIT ₹${n0(A26.paperEbit)} cr against ₹${n0(A25.paperEbit)} cr. The mill uses wheat straw for 85-90% of its fibre, which is cheap and local, and Crisil calls its 20-25% operating margin "among the highest in the industry". The margin has still fallen from ${m(A25.paperEbit, A25.paperRev)} in FY25 to ${m(A26.paperEbit, A26.paperRev)} in FY26 and ${m(Q.segments.paper[1], Q.segments.paper[0])} in Q1FY27; the annual report blames freight, pulp, energy and wastepaper costs across the industry. Paper was ${n0(A26.paperEbit / (A26.yarnEbit + A26.towelEbit + A26.bedEbit + A26.paperEbit) * 100)}% of FY26 segment EBIT on 15% of revenue. We assume revenue grows ${g('paper')}.` },
    { exhibit: { type: 'table', title: 'Our revenue build (₹ crore)', head: ['Line', 'FY26', ...F.years, 'Growth assumed'], rows: [
      ['Yarn (including sales to own units)', n0(fy26('yarn')), ...line('yarn').map(n0), g('yarn')],
      ['Towels', n0(fy26('towel')), ...line('towel').map(n0), g('towel')],
      ['Bed sheets', n0(fy26('bed')), ...line('bed').map(n0), g('bed')],
      ['Paper and chemicals', n0(fy26('paper')), ...line('paper').map(n0), g('paper')],
      ['Less: inter-segment sales', '−' + n0(A26.inter), ...bld.map(r => '−' + n0(r.inter)), `${LB.interPctOfYarn[0]}% of yarn revenue (FY26: 40.7%)`],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(FY.revenue)}**`, ...bld.map(r => `**${n0(r.rev)}**`), F.salesGrowth.map(v => '+' + n1(v) + '%').join(' / ')] },
      ['EBITDA (Screener basis)', n0(FY.ebitdaScreener), ...bld.map(r => n0(r.ebitda)), 'Margin ' + bld.map(r => n1(r.margin) + '%').join(' / ')],
    ], source: 'FY26: Annual Report FY26, segment note 39. Forecasts: GAM Research; the reason for each growth rate is in assumptions.json and the forecasts chapter.' } },
    { callout: `**So what:** the June quarter's 16.8% margin flatters the run-rate. Strip the yarn segment back to its FY26 margin and Q1 EBITDA would have been about ₹${n0(Q.ebitdaScreener - (Q.segments.yarn[1] - Q.segments.yarn[0] * A26.yarnEbit / A26.yarnRev))} cr, a margin near ${n1((Q.ebitdaScreener - (Q.segments.yarn[1] - Q.segments.yarn[0] * A26.yarnEbit / A26.yarnRev)) / Q.revenue * 100)}% (our arithmetic). That is why our FY27E margin is ${n1(F.ebitdaMargin[0])}%, in line with CARE's "14-15%" and below Crisil's 15-16%.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat scorecard', kicker: 'Competitive position', title: 'Moat: integration, cheap paper fibre and a strong balance sheet; no pricing power and returns below the cost of equity',
  blocks: [
    { verdicts: [
      ['Scale and integration', 'Strong', '7.97 lakh spindles, 90,000 tonnes of towel capacity, cotton to finished product on two sites; about 40% of power made in-house.', 'A new entrant cannot match the cost quickly. Welspun Living is a rival of similar or larger scale in towels and sheets.'],
      ['Customer relationships', 'Moderate', 'Target, Walmart, Amazon and Costco among customers; top five are 60-65% of home-textile revenue (CARE).', 'Sticky but concentrated; the buyer decides how a tariff is shared.'],
      ['Pricing power', 'Weak', `Margin ${a('FY22').screenerMargin}% in FY22 and 12.8-15.0% in FY23-26; Q3FY26 8.6% under the 50% duty.`, 'Margins are set by cotton, duties and utilisation.'],
      ['Paper cost position', 'Moderate to strong', 'Wheat-straw fibre; segment EBIT margin 20-26% in FY25-26.', 'A real advantage in a small segment; the margin is falling.'],
      ['Geographic spread', 'Weak', 'Exports 54% of sales, the US 38% (65-70% of home textiles per Crisil).', 'One country\'s trade policy moved the quarterly margin from 17% to 9% and back within a year.'],
      ['Capacity use', 'Weak', 'Bed linen 47%, bath linen 63% in FY26.', 'Idle assets are why returns are low; they are also the upside.'],
      ['Return on capital', 'Weak', `ROE 8.2% / 8.3% / 8.0% in FY24-26; we forecast ${F.roe.map(v => n1(v) + '%').join(' / ')}.`, 'Below a cost of equity of about 12% in every year since FY22.'],
      ['Balance sheet', 'Strong', 'Net debt about ₹1,000 cr against FY26 EBITDA of ₹869 cr; CARE AA and Crisil AA, both stable.', 'It can sit through a bad year and pay the dividend.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: `${SRC}; Crisil Ratings (25-Aug-2026); GAM Research judgement` },
    { callout: '**Overall: an efficient, integrated processor in a buyer\'s market.** The assets are good and under-used; nothing here lets the company set its own price. We mark competitive position AMBER.' },
  ],
};

module.exports = { core, growth, moat };
