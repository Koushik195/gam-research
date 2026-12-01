// ITC report, part 3: the cigarette business (volumes, pricing, EBIT per stick, illicit trade, our forecast).
const X = require('./ITC.ctx');
const { n0, n1, pc, ann, qq, SA, SQ, SEG, YRS, BL, volIdx, AS, PE, CONV, sh } = X;
const yrsA = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const m = fy => Math.round(ann(fy).cigEbit / ann(fy).cigNet * 1000) / 10;
const q1 = qq('Q1FY27'), q1p = qq('Q1FY26');
const cigM = AS.segments.find(s => s.key === 'cig').marginPct;
const ebitPerVolPt = SEG.cig.adjEbitda[1] / 100, ebitPerMarginPt = SEG.cig.revenue[1] / 100;
const realIdx = [100]; BL.realisationGrowth.forEach(g => realIdx.push(realIdx.at(-1) * (1 + g / 100)));

const cigarettes = {
  id: 'cigarettes', nav: 'Cigarettes', kicker: 'Segment: FMCG-Cigarettes', title: 'Cigarettes: ITC is restoring profit per stick by raising prices in steps; the price of doing so slowly is a lost year of EBIT',
  blocks: [
    { p: `Cigarettes are ITC's profit engine: FY26 net revenue of ~₹${n0(ann('FY26').cigNet)} cr and segment EBIT of ₹${n0(ann('FY26').cigEbit)} cr (consolidated), an EBIT margin on net revenue of ~${m('FY26')}%, with capex of only ₹884 cr and segment assets of ₹13,996 cr (AR FY26 note 31). Between FY21 and FY26 net revenue grew ~11% a year and EBIT ~10.5%: volumes recovered under stable post-GST taxes (+3-7% a quarter in FY25-FY26 per JM's company-based estimates; ITC does not publish volumes) and ITC took steady price increases. Margins drifted down from ~73% to ~69-71% as costly leaf inventory and mix weighed (Q4FY26 deck).` },
    { pair: [
      { type: 'column', title: 'Net revenue and EBIT, FY21-FY26', unit: 'Consolidated cigarettes (₹ crore); net = after excise/NCCD; FY26 on-sales basis', x: yrsA, series: [{ name: 'Net revenue', values: yrsA.map(f => ann(f).cigNet), fmt: 'num' }, { name: 'EBIT', values: yrsA.map(f => ann(f).cigEbit), fmt: 'num' }], labels: 'all', source: 'AR FY22, FY24, FY26 segment notes; GAM' },
      { type: 'line', title: 'EBIT margin: 72-74% until FY24, ~69% in FY26, 61% in Q1FY27', unit: 'Cigarette EBIT ÷ net revenue (%)', x: [...yrsA, 'Q1FY27'], series: [{ name: 'EBIT margin', values: [...yrsA.map(m), Math.round(q1.cigEbit / q1.cigNet * 1000) / 10], fmt: 'pct' }], labels: 'all', min: 50, max: 80, source: 'AR segment notes; MOSL (Q1FY27 consolidated)' },
    ] },
    { h: 'Q1FY27: the first quarter of the new tax' },
    { p: `Standalone cigarette segment revenue rose 81% to ₹15,384 cr because the new excise sits inside revenue; after excise and NCCD (₹10,036 cr) net revenue was ~₹5,348 cr, −25%. EBIT fell 35% to ₹3,341 cr and the margin on net revenue to 62.5% from 71.4% (ICICI Direct). Volumes fell ~5%. Consolidated (with Surya Nepal): net revenue ₹${n0(q1.cigNet)} cr (${pc((q1.cigNet / q1p.cigNet - 1) * 100)}), EBIT ₹${n0(q1.cigEbit)} cr (${pc((q1.cigEbit / q1p.cigEbit - 1) * 100)}). Emkay notes ITC's EBIT decline was the steepest of the three listed makers: ITC chose to protect volumes and share first. JM says ITC aims to regain pre-hike EBIT per stick by Q4FY27; ICICI Direct expects 12-13% more price increases over two quarters and volumes back in positive territory by Q4FY27. MOSL is more cautious (price increases "still below tax-neutral"; volumes −10-11% in Q2-Q4).` },
    { exhibit: { type: 'table', title: 'Our cigarette forecast', head: ['', 'FY26', ...YRS], rows: [
      ['Volume growth', '+6-7% (Apr-Jan)', ...BL.volumeGrowth.map(v => `${v > 0 ? '+' : ''}${v}%`)],
      ['Volume index (FY26 = 100)', '100', ...volIdx.slice(1).map(v => n1(v))],
      ['Net realisation per stick', '–', ...BL.realisationGrowth.map(v => `${v > 0 ? '+' : ''}${v}%`)],
      ['Realisation index (FY26 = 100)', '100', ...realIdx.slice(1).map(v => n1(v))],
      ['Net revenue (₹ cr)', n0(ann('FY26').cigNet), ...SEG.cig.revenue.map(n0)],
      ['EBIT margin on net revenue', `${m('FY26')}%`, ...cigM.map(v => `${v}%`)],
      { hl: true, cells: ['**EBIT (₹ cr)**', `**${n0(ann('FY26').cigEbit)}**`, ...SEG.cig.adjEbitda.map(v => `**${n0(v)}**`)] },
      ['EBIT growth', '+5.5%', ...SEG.cig.adjEbitda.map((v, i) => pc((v / (i ? SEG.cig.adjEbitda[i - 1] : ann('FY26').cigEbit) - 1) * 100))],
    ], source: 'GAM estimates; FY26 AR FY26 note 31 (net revenue on the on-sales basis)' } },
    { p: `**Why these numbers.** FY27E EBIT of ₹${n0(SEG.cig.adjEbitda[0])} cr = Q1 ₹${n0(q1.cigEbit)} cr plus ~₹4,300 / 4,900 / 5,250 cr in Q2-Q4 as the staggered price increases land; that is ~${pc((SEG.cig.adjEbitda[0] / ann('FY26').cigEbit - 1) * 100)} for the year. FY28E assumes pre-hike EBIT per stick on ~4% fewer sticks than FY26, plus ~3% cost-led pricing; FY29E +2% volume and +5% realisation. We do not assume volumes regain FY26 levels within the forecast. Each 1% of FY28E volume is worth ~₹${n0(ebitPerVolPt)} cr of EBIT (~₹${n1(ebitPerVolPt * CONV * PE.cig.base / sh)} a share at ${PE.cig.base}x); each point of FY28E margin ~₹${n0(ebitPerMarginPt)} cr (~₹${n1(ebitPerMarginPt * CONV * PE.cig.base / sh)} a share).` },
    { pair: [
      { type: 'column', title: 'Quarterly cigarette EBIT, consolidated', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'EBIT', values: SQ.map(q => q.cigEbit), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'MOSL 1QFY27 update, Exhibit 3' },
      { type: 'column', title: 'Standalone excise and NCCD per quarter: ₹1,200-1,400 cr to ₹10,036 cr', unit: '₹ crore (Q4FY26 includes excise carried in the stock build)', x: SQ.map(q => q.q), series: [{ name: 'Excise duty', values: SQ.map(q => q.saExcise), fmt: 'num' }], labels: 'all', source: 'JM Financial 1-Aug-2026 (Exhibit 2)' },
    ] },
    { callout: '**Our view:** ITC has the brands, the distribution and the leaf cost advantage to pass on the tax over time; it has done so after every past increase. The question is volume. A tax increase this large, with illicit packs already a third of the legal market, may cost more volume for longer than our −6% / +2% / +2% path. We set the cigarette multiple from listed peers (Godfrey Phillips, VST) rather than from ITC\'s own history, which was earned in a stable-tax world.' },
  ],
};

module.exports = { cigarettes };
