// Jyothy Labs report, part 3: the three segments (where growth and profit come from), the cost structure, and the moat scorecard.
const X = require('./JYOTHYLAB.ctx');
const { C, D, F, AS, n0, n1, pc1, sa, SQ, BL, Q1, FY26, HK } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const f26 = sa('FY26'), f25 = sa('FY25'), f22 = sa('FY22');
const NQ = SQ.filter(q => q.fabricCare != null); // quarters on the three-segment structure (Q1FY26 on)
const mg = (q, e, r) => Math.round(q[e] / q[r] * 1000) / 10;
const S1 = Q1.segments, M5 = C.margins5y;
const cagr4 = k => (Math.pow(f26[k] / f22[k], 1 / 4) - 1) * 100;
const pctRev = v => n1(v / FY26.revenue * 100) + '%';

const segments = {
  id: 'segments', nav: 'Segments', kicker: 'Segments', title: `Three segments: fabric care grew ${S1.fabric.growthPct}% in Q1FY27, home care shrank ${Math.abs(S1.home.growthPct)}% as Pril left, and the two big segments earn far less than a year ago`,
  blocks: [
    { exhibit: { type: 'table', title: 'Segment revenue and profit, Q1FY27 vs Q1FY26 (₹ crore)', head: ['Segment', 'Revenue Q1FY26', 'Revenue Q1FY27', 'Growth', 'Segment profit Q1FY26', 'Segment profit Q1FY27', 'Margin Q1FY26 → Q1FY27'], rows: [
      ['Fabric Care (Ujala, Henko, Mr. White, Morelight, laundry)', n0(S1.fabric.revLy), n0(S1.fabric.rev), `+${S1.fabric.growthPct}% (volume +${S1.fabric.volumePct}%)`, n0(S1.fabric.ebitLy), n0(S1.fabric.ebit), `${n1(S1.fabric.ebitLy / S1.fabric.revLy * 100)}% → ${n1(S1.fabric.ebit / S1.fabric.rev * 100)}%`],
      ['Home Care (Exo, Maxo, incense, cleaners; Pril to 31-May)', n0(S1.home.revLy), n0(S1.home.rev), `−${Math.abs(S1.home.growthPct)}% (+${S1.home.growthExPrilPct}% excluding Pril)`, n0(S1.home.ebitLy), n0(S1.home.ebit), `${n1(S1.home.ebitLy / S1.home.revLy * 100)}% → ${n1(S1.home.ebit / S1.home.rev * 100)}%`],
      ['Personal Care (Margo, Neem; Fa to 31-May)', n0(S1.personal.revLy), n0(S1.personal.rev), `+${S1.personal.growthPct}%`, n0(S1.personal.ebitLy), n0(S1.personal.ebit), `${n1(S1.personal.ebitLy / S1.personal.revLy * 100)}% → ${n1(S1.personal.ebit / S1.personal.rev * 100)}%`],
      { hl: true, cells: ['**Company**', `**${n0(Q1.revenueLy)}**`, `**${n0(Q1.revenue)}**`, `**+${n1(Q1.growthPct)}% (+${Q1.growthExPrilFaPct}% excluding Pril and Fa)**`, '', '', `EBITDA margin ${Q1.ebitdaMarginLyPct}% → ${Q1.ebitdaMarginPct}%`] },
    ], source: 'Q1FY27 presentation (12-Aug-2026), three-segment structure with Q1FY26 restated; segment profit is before unallocated costs, other income and tax' } },
    { pair: [
      { type: 'column', title: 'Revenue by segment, by quarter: home care steps down as Pril leaves', unit: '₹ crore', x: NQ.map(q => q.q), series: [{ name: 'Fabric Care', values: NQ.map(q => q.fabricCare), fmt: 'num' }, { name: 'Home Care', values: NQ.map(q => q.homeCare), fmt: 'num' }, { name: 'Personal Care', values: NQ.map(q => q.personalCare), fmt: 'num' }], labels: 'none', source: 'Q1FY27 presentation (restated quarterly segments)' },
      { type: 'line', title: 'Segment margin by quarter: all three squeezed, home care close to nil', unit: 'Segment profit ÷ segment revenue (%)', x: NQ.map(q => q.q), series: [{ name: 'Fabric Care', values: NQ.map(q => mg(q, 'fabricEbit', 'fabricCare')), fmt: 'pct' }, { name: 'Home Care', values: NQ.map(q => mg(q, 'homeEbit', 'homeCare')), fmt: 'pct' }, { name: 'Personal Care', values: NQ.map(q => mg(q, 'personalEbit', 'personalCare')), fmt: 'pct' }], labels: 'last', source: 'Q1FY27 presentation (restated quarterly segments)' },
    ] },
    { h: 'Fabric Care: the growth engine' },
    { p: `Fabric care is ${Math.round(BL.base.fabric / FY26.revenue * 100)}% of revenue on the new structure and has grown ${n1(cagr4('fabric'))}% a year since FY22 on the old one (₹${n0(f22.fabric)} cr → ₹${n0(f26.fabric)} cr). Ujala Supreme whitener is the profit core; growth comes from detergents: Ujala IDD and Crisp & Shine, Henko, Mr. White, Morelight, and liquid detergents, which doubled in FY26. Volume grew 9.5% in FY26 and ${S1.fabric.volumePct}% in Q1FY27. The catch is margin: the old fabric segment earned ${n1(f25.fabricEbit / f25.fabric * 100)}% in FY25, ${n1(f26.fabricEbit / f26.fabric * 100)}% in FY26 and the new one ${n1(S1.fabric.ebit / S1.fabric.rev * 100)}% in Q1FY27, because surfactant (LABSA) prices rose 60-65% between January and early May 2026 and liquid detergents are, in the CMD's words, sold below powders in price and margin. We model revenue growth of +${BL.growth.fabric.join('% / +')}% for FY27-29E.` },
    { h: 'Home Care: dishwash without Pril, and insecticides that still lose money' },
    { p: rs(`Home care without Pril is ${Math.round(BL.base.home / FY26.revenue * 100)}% of FY26 revenue. On the old structure dishwashing was ₹${n0(f26.dish)} cr in FY26 and grew ${n1(cagr4('dish'))}% a year since FY22; household insecticides fell from ₹${n0(f22.hi)} cr to ₹${n0(f26.hi)} cr and lost ₹${n1(-f26.hiEbit)} cr. What is left in dishwash is Exo: bars (No.2 by value), scrubbers, powder and, from early 2026, an Exo bio-enzyme liquid that has to win the shelf Pril held. In Q1FY27 home care excluding Pril grew ${S1.home.growthExPrilPct}% and the segment earned ₹${n0(S1.home.ebit)} cr against ₹${n0(S1.home.ebitLy)} cr: Pril's profit left, input costs rose, the new liquid needs launch spending, and a long summer with late rain hurt insecticides. Maxo incense sticks were launched in July 2026. We model +${BL.growth.home.join('% / +')}% for FY27-29E. Two risks sit outside our numbers: Henkel can sell Pril in India itself or through another partner (the CFO told the Q1FY27 call there is no cooling-off clause), and the CMD expects a large competitor to enter dishwash.`) },
    { h: 'Personal Care: Margo, small and steady' },
    { p: `Personal care without Fa is ${Math.round(BL.base.personal / FY26.revenue * 100)}% of revenue: Margo neem soap and its extensions. It grew 5.2% in FY26 and was flat in Q1FY27 after price increases of 9-10% (palm-oil derivatives) and supply disruption; segment profit rose to ₹${n0(S1.personal.ebit)} cr. We model +${BL.growth.personal.join('% / +')}%.` },
    { callout: `**So what:** revenue excluding Pril and Fa grows ~${n1(X.coreGrowth[0])}% in FY27E and ~9% a year after that on our numbers, in line with the company's "double digit excluding Pril" guidance less a small haircut. Reported FY27E growth is only {{F.salesGrowth.0|chg}} because ~₹${n0(BL.base.prilFa - BL.prilFa[0])} cr of Pril and Fa sales drop out. The harder question is profit, not revenue.` },
  ],
};

const rm = FY26.rawMaterials + FY26.tradedGoods;
const costs = {
  id: 'costs', nav: 'Costs & margins', kicker: 'Cost structure', title: `Costs: materials are ${Math.round(rm / FY26.revenue * 100)}% of sales and follow crude and palm oil; gross margin fell from ${Q1.grossMarginLyPct}% to ${Q1.grossMarginPct}% in a year`,
  blocks: [
    { exhibit: { type: 'table', title: 'Where each ₹100 of FY26 revenue went', head: ['Cost', '₹ crore', '% of revenue', 'What drives it'], wide: [3], rows: [
      ['Raw and packing materials, traded goods', n0(rm), pctRev(rm), 'LABSA and soda ash (detergents, dishwash), palm-oil derivatives (soap), HDPE/PP and laminates (packs): mostly crude-linked'],
      ['Employees', n0(FY26.employeeCost), pctRev(FY26.employeeCost), `${n0(C.profile.employees)} permanent staff and workers; includes the field force`],
      ['Advertising and promotion', n0(FY26.adSpend), pctRev(FY26.adSpend), `Cut from ${M5.adPct[4]}% of sales in FY25; ${Q1.adPct}% in Q1FY27. Management says it will be stepped up again`],
      ['Freight', n0(FY26.freight), pctRev(FY26.freight), 'Bulky, low-value products sold nationwide from 23 plants'],
      ['Royalty', n1(FY26.royalty), pctRev(FY26.royalty), 'Small; see History for what ends with Pril and Fa'],
      { hl: true, cells: ['**EBITDA**', `**${n0(FY26.ebitda)}**`, `**${n1(FY26.ebitdaMarginPct)}%**`, `FY25: ₹${n0(FY26.ebitdaFy25)} cr, ${FY26.ebitdaMarginFy25Pct}%`] },
    ], source: 'AR FY26 statement of profit and loss and note 26. Other expenses not listed make up the balance.' } },
    { pair: [
      { type: 'line', title: 'Gross and EBITDA margin by year: two cycles in six years', unit: '% of revenue', x: M5.fy, series: [{ name: 'Gross margin', values: M5.grossMarginPct, fmt: 'pct' }, { name: 'EBITDA margin', values: M5.ebitdaMarginPct, fmt: 'pct' }, { name: 'Advertising', values: M5.adPct, fmt: 'pct' }], labels: 'all', source: M5.src },
      { type: 'line', title: `EBITDA margin by quarter: ${Q1.ebitdaMarginPct}% in Q1FY27, the lowest in the period shown`, unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.marginPct), fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: 'Screener.in (standalone quarterly results)' },
    ] },
    { bullets: [
      rs(`**What happened in Q1FY27.** ${Q1.inputInflation}`),
      rs(`**Prices went up by much less than costs.** ${Q1.priceIncreasePct}.`),
      `**The last cycle is the guide.** Gross margin fell to ${M5.grossMarginPct[1]}% in FY22 when crude and palm oil spiked, and the EBITDA margin to ${M5.ebitdaMarginPct[1]}%. It took two years to get back to ${M5.ebitdaMarginPct[3]}% (FY24), helped by falling input prices more than by pricing. Margins above 17% lasted two years before competition and costs took them down again.`,
      `**What we assume.** EBITDA margin {{F.ebitdaMargin.0|pct}} in FY27E (Q1 was ${Q1.ebitdaMarginPct}%; the CFO said Q2 would not be "materially lower" and H2 "substantially better"), {{F.ebitdaMargin.1|pct}} in FY28E and {{F.ebitdaMargin.2|pct}} in FY29E: back to the FY26 level, not to the FY24-25 peak, because Pril earned more than the company average and the new Exo liquid, Maxo and the detergent liquids all need advertising.`,
    ] },
    { callout: `**So what:** this is a business with thin pricing power and an input bill that moves with crude. Each point of EBITDA margin is ~₹${n1(F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / F.shares)} of FY28E EPS (~${Math.round(F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / F.shares / F.eps[1] * 100)}%). The margin path, not revenue, decides whether FY28E EPS is ₹8 or ₹11.` },
  ],
};

const scoreTxt = s => ({ 5: 'Strong', 4: 'Good', 3: 'Moderate', 2: 'Weak', 1: 'Very weak' }[s]);
const avg = D.moat.reduce((s, r) => s + r.score, 0) / D.moat.length;
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: one dominant niche brand and wide distribution; little pricing power and, as Pril showed, not every brand was owned',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Score (1-5)'], wide: [1], rows: D.moat.map(r => [r.factor, rs(r.note), `**${r.score}** ${scoreTxt(r.score)}`]), source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls; CARE Ratings (23-Sep-2026); JM Financial (9-May-2026); GAM Research (scores are ours)' } },
    { callout: `**Verdict: narrow (average score ${n1(avg)} of 5).** Ujala whitener is a real franchise, but in a small category. Everywhere else Jyothy is a No.2-4 mass brand that matches the leaders' prices, buys the same crude-linked inputs with less scale, and in Q1FY27 could pass on only a fraction of a cost shock. Distribution and a debt-free balance sheet are the durable strengths: they let it launch (Exo liquid, Maxo incense) and wait out a bad year. The moat would look wider if Exo liquid takes back most of Pril's sales and gross margin returns above 45% without a fall in crude doing the work.` },
  ],
};

module.exports = { segments, costs, moat };
