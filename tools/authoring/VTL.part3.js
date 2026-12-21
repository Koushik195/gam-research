// Vardhman Textiles report, part 3: yarn and the spread (the core), fabric and the newer businesses with the associates,
// and the moat scorecard.
const X = require('./VTL.ctx');
const { C, D, SG, n0, n1, F, bld, LB, VSSL, shares } = X;
const SA = SG.annual, QS = SG.quarterly, FY = C.fy26, Q = C.q1fy27;
const yrs = SA.map(r => r.fy);
const SRC = 'Annual Report FY26; Q4FY26 and Q1FY27 presentations and calls';
const line = k => bld.map(r => r.lines.find(l => l.key === k).v);
const g = k => LB.lines.find(l => l.key === k).growth.map(v => (v > 0 ? '+' : '') + v + '%').join(' / ');
const l0 = k => LB.lines.find(l => l.key === k).fy26;
const r1 = v => Math.round(v * 10) / 10;

const core = {
  id: 'core', nav: 'Yarn and the spread', kicker: 'Core business', title: 'Yarn: volume is fixed by the spindles, so the spread decides profit; Q1FY27 had the best margin since June 2022 and management says it will not last',
  blocks: [
    { p: `Yarn output was ${n0(FY.volumes.yarnProductionT)} tonnes in FY26 (+4%, from about 35,000 new spindles) and ${n0(Q.volumes.yarnProductionT)} tonnes in Q1FY27 (+2%). Utilisation is full. Yarn revenue was about ₹${n0(l0('yarn'))} cr in FY26 and about ₹${n0(Q.standalone.revenue * 0.69)} cr in Q1FY27, which Motilal Oswal counts as +25% on a year earlier: nearly all of it price. The consolidated operating margin went from ${QS.find(q => q.q === 'Q4FY26').screenerMargin}% in Q4FY26 to ${Q.marginScreener}% in Q1FY27.` },
    { pair: [
      { type: 'column', title: 'Quarterly operating profit: ₹284-348 cr for eight quarters, then ₹474 cr', unit: 'Operating profit before other income (₹ crore, consolidated)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'Operating margin: 23.6% at the FY22 peak; we assume 16% then 15%', unit: 'Operating profit ÷ revenue (%, excluding other income)', x: [...yrs, ...F.years], series: [{ name: 'Margin', values: [...SA.map(r => r.screenerMargin), ...F.ebitdaMargin.map(r1)], fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
    ] },
    { exhibit: { type: 'table', title: 'What management said about the Q1FY27 margin (call of 31-Jul-2026)', head: ['Question', 'Answer'], rows: [
      ['Why did the margin rise?', Q.mgmt.why],
      ['Will it last?', Q.mgmt.margin],
      ['Will the April-May price rises show in Q2?', Q.mgmt.q2],
      ['Cotton', Q.mgmt.cotton],
      ['China', Q.mgmt.china],
    ], source: 'Q1FY27 earnings call transcript (BSE filing). Quotation marks show management\'s words; the rest is our summary.' } },
    { p: `**How we turn that into a margin.** The company does not disclose yarn profit, and it will not say how much cheap cotton it holds ("that's something we don't share"). So we work from the consolidated margin. It was 10.2-13.1% in FY23-26, when the spread was US$0.60-0.70 a kg. Management's "right" spinning margin of 13-14% is on its own basis; the spread it describes (US$0.80-0.90) is about a quarter to a third above the last three years'. We assume ${n1(F.ebitdaMargin[0])}% for FY27E: Q1 at 17.5%, Q2 as good or better on April-May price rises already in the order book, and a second half near 14% as new-season cotton is bought at ₹65,000 a candy or more. For FY28-29E we assume ${n1(F.ebitdaMargin[1])}%: two to three points above FY23-26 for the closure of 12-13 million spindles, and below FY27 because the stock gain goes. Motilal Oswal had 15.2% and 16.0% for FY27-28E in June.` },
    { exhibit: { type: 'table', title: 'Our revenue build (₹ crore)', head: ['Line', 'FY26', ...F.years, 'Growth assumed'], rows: [
      ['Yarn', n0(l0('yarn')), ...line('yarn').map(n0), g('yarn')],
      ['Fabric and garments', n0(l0('fabric')), ...line('fabric').map(n0), g('fabric')],
      ['Acrylic fibre', n0(l0('acrylic')), ...line('acrylic').map(n0), g('acrylic')],
      { hl: true, cells: ['**Consolidated revenue**', `**${n0(FY.revenue)}**`, ...bld.map(r => `**${n0(r.rev)}**`), F.salesGrowth.map(v => '+' + n1(v) + '%').join(' / ')] },
      ['EBITDA (Screener basis)', n0(FY.ebitdaScreener), ...bld.map(r => n0(r.ebitda)), 'Margin ' + bld.map(r => n1(r.margin) + '%').join(' / ')],
    ], source: 'FY26: Q1FY27 presentation p.15 and AR FY26 note 40 (our arithmetic on the disclosed percentages). Forecasts: GAM Research; the reason for each growth rate is in the forecasts chapter.' } },
    { callout: `**So what:** FY27E is the good year (EBITDA ₹${n0(F.ebitda[0])} cr, +${n0((F.ebitda[0] / FY.ebitdaScreener - 1) * 100)}%), and FY28E is lower (₹${n0(F.ebitda[1])} cr) because yarn prices ease and the margin settles. That shape, up then down, is why we value the company on Sep-28E and not on FY27E. If the spread holds at Q1's level for two years, our bull case applies.` },
  ],
};

const A0 = C.associates.rows;
const growth = {
  id: 'growth', nav: 'Fabric, new lines and associates', kicker: 'Other businesses', title: 'Fabric is where the new capacity is; the steel associate is worth more in the market than in the books',
  blocks: [
    { p: `**Fabric and garments (about ₹${n0(l0('fabric'))} cr, 34% of FY26 revenue).** Grey fabric output fell 5% in FY26 and 7% in Q1FY27; processed fabric sales were level in Q1FY27. Under the 50% US duty a sampling season was missed, and only "60-70%" of the rise in yarn cost had been passed on to fabric buyers by July. Management expected US orders back from August. Capacity is ahead of demand: a fourth processing line of 31 million metres (+15%) started on 7-Mar-2026; the synthetic performance fabric plant (18 million metres, from 1-Mar-2026) was 15-20% used in July with a target of 70-80% within six months; shirt capacity is being doubled to 4.5 million a year for about ₹125 cr, full by about June 2027, with peak revenue of about ₹300 cr. We assume fabric revenue grows ${g('fabric')}.` },
    { p: `**Open-end spinning.** A plant of 55-60 tonnes a day began construction in late July 2026 and takes about ten months. It adds about 7% to yarn tonnage, in coarse, lower-priced counts. **Dhar.** A site in the PM MITRA park in Madhya Pradesh is under discussion; land is expected by December 2026 and power "not before June 27". No spending is approved, and none is in our forecast.` },
    { p: `**Acrylic fibre.** Vardhman Acrylics (70.74% owned, listed) had revenue of ₹${n0(C.associates.acrylics.revenue)} cr and profit of ₹${n1(C.associates.acrylics.profit)} cr in FY26. The segment result was ₹${n1(FY.segments.fibre.result)} cr in FY26 and ₹${n1(Q.segments.fibreResult)} cr in Q1FY27 alone, as acrylic prices rose with crude oil. It is 2% of group revenue. The 29.26% held by outside shareholders is the minority interest of ₹74 cr that we deduct at book.` },
    { exhibit: { type: 'table', title: 'Associates in the consolidated accounts (Mar-2026, ₹ crore)', head: ['Associate', 'Holding', 'Shares', 'Carrying value', 'Share of FY26 profit'], rows: A0.map(r => [r[0], r[1], r[2], n1(r[3]), n1(r[4])]), source: 'Annual Report FY26, Form AOC-1 and consolidated note 5A. The share of associates\' profit (₹50 cr in FY26) is inside Screener\'s other income, and so inside our other-income forecast.' } },
    { p: `**Vardhman Special Steels.** The 20.08% stake (${C.associates.rows[0][2].split(' ')[0]} shares) is carried at ₹${n0(VSSL.book)} cr. At the NSE close of ₹${C.associates.vsslMarket.close} on 30-Sep-2026 it was worth ₹${n0(VSSL.market)} cr. The street gives it no separate value: Motilal Oswal deducts net debt and nothing else. We follow the street in the base case and keep the stake at book inside investments, as it is in every year of the history our multiple comes from. Marking it to market less a 20% holding discount would add ₹${n0(VSSL.extra)} cr, or ₹${n0(VSSL.perShare)} a share; that is a sensitivity row in the valuation chapter.` },
    { callout: '**So what:** fabric, shirts and synthetics are the right direction (steadier, closer to the customer) but they start underused, and their depreciation and interest arrive before their profit: depreciation was ₹126 cr in Q1FY27 against ₹109 cr a year earlier (Screener). We give the new lines revenue growth and no extra margin until utilisation is reported.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat scorecard', kicker: 'Competitive position', title: 'Moat: scale and a strong balance sheet in a business with no pricing power',
  blocks: [
    { verdicts: D.moat.map(m => [m[0], m[1], m[2], m[3]]), head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: `${SRC}; Motilal Oswal (22-Jun-2026); GAM Research judgement` },
    { callout: '**Overall: the strongest company in a weak industry.** Scale and a AA+ balance sheet let it outlast competitors, and it has. They do not let it set prices, and returns on capital have been below the cost of equity in six of the last seven years. We mark competitive position AMBER.' },
  ],
};

module.exports = { core, growth, moat };
