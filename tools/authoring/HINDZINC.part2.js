// Hindustan Zinc report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./HINDZINC.ctx');
const { C, D, SA, SQ, CAL, n0, n1, pc } = X;
const Y = C.fy26, I = D.industry, Q1 = C.q1fy27;
const sh = (v, t) => `${Math.round(v / t * 100)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Hindustan Zinc does: mines, smelts and sells ~1 Mt of zinc and lead and ~650 t of silver a year',
  blocks: [
    { p: `Hindustan Zinc mines lead-zinc ore underground at five mines in Rajasthan (Rampura Agucha, the world's largest underground zinc mine; Sindesar Khurd, among the world's top-10 silver mines; Zawar; Rajpura Dariba; Kayad), concentrates it, and smelts it at Chanderiya, Dariba and Debari. Silver is not mined separately: it comes out of the lead circuit and is refined at Pantnagar, so silver output follows lead output and ore grades. In FY26 it mined ${n0(Y.minedKt)} kt of metal and sold ${n0(Y.zincKt)} kt of refined zinc, ${n0(Y.leadKt)} kt of lead and ${n0(Y.silverT)} t of silver. It is the only primary zinc producer in India (~74% of the primary market; the rest is imported) and the only primary silver producer. Vedanta owns 60.71% and runs it; the Government of India owns 27.92%.` },
    { exhibit: { type: 'table', title: 'FY26 revenue by metal (consolidated, ₹ crore)', head: ['Line', 'Revenue', 'Share', 'What it is'], wide: [3], rows: [
      ['Zinc', n0(Y.zincRev), sh(Y.zincRev, Y.revenue), `${n0(Y.zincKt)} kt at LME US$${n0(Y.zincUsd || Y.zincLme)}/t plus a ~${n1(CAL.FY26.premZ)}% domestic premium; galvanising, alloys`],
      ['Lead', n0(Y.leadRev), sh(Y.leadRev, Y.revenue), `${n0(Y.leadKt)} kt (incl. lead in concentrate sold); batteries`],
      ['Silver', n0(Y.silverRev), sh(Y.silverRev, Y.revenue), `${n0(Y.silverT)} t at LBMA US$${n1(Y.silverLbma)}/oz; ~45% of FY26 EBIT and ~46% of Q1FY27 profit`],
      ['Other (sulphuric acid, by-products, concentrate, wind power)', n0(Y.otherRev), sh(Y.otherRev, Y.revenue), 'Acid from smelting sulphide ore; 372 MU of wind power; ₹315 cr of old lead concentrate sold in Q1FY27'],
      { hl: true, cells: ['**Total**', `**${n0(Y.revenue)}**`, '**100%**', `EBITDA ₹${n0(Y.ebitdaCompany)} cr (company), margin ~${Y.ebitdaMarginCompany}%`] },
    ], source: 'Q4FY26 deck (p. 41); AR FY26; Q1FY27 deck and call' } },
    { p: `The cost line that matters most after operations is the state's. In FY26 Hindustan Zinc paid ₹${n0(Y.royalty)} cr of mining royalty (13.2% of metal revenue; it rises and falls with LME), ₹${n0(Y.powerFuel)} cr of power and fuel (captive coal plants on linkage and imported coal, plus wind and renewable contracts now 22% of power), ₹${n0(Y.employee)} cr of employee costs and ₹${n0(Y.otherExpenses)} cr of other expenses, including mine contractors, stores and repairs and a ₹${n0(Y.brandFee)} cr brand and strategic services fee to Vedanta (3% of turnover). Sulphuric acid, a by-product of smelting, is sold and counted as a cost credit in the company's cost of production.` },
    { callout: `**The model in one line:** EBITDA ≈ tonnes × LME (or LBMA) × rupee × (1 + premium) − royalty (a fixed share of the metal price) − a net cash cost of ~US$1,100 per tonne of zinc and lead. Silver carries almost no cost of its own, which is why it is a quarter of revenue but nearly half of profit. Our build reproduces FY26 EBITDA to the rupee by construction and Q1FY27 royalty within 1% (₹${n0(CAL.Q1FY27.royModel)} cr vs ₹${n0(Q1.royalty)} cr).` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a privatised PSU that became a dividend engine for its parent',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and turning points', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [h.date, h.event]), source: C.historySrc } },
    { bullets: [
      '**Privatisation, 2002:** the Government sold control to Sterlite (now Vedanta) and kept 29.5%. Since then, Vedanta has used Hindustan Zinc\'s cash, mostly through dividends (₹31,901 cr in FY23 alone) and since Oct-2022 through a brand and strategic services fee, now 3% of turnover.',
      '**Underground transition, 2016-2020:** Rampura Agucha moved from an open pit to underground mining. Costs rose for several years (zinc COP above US$1,100/t in FY22-FY24) and have only now fallen to below US$1,000/t, helped by grades, the new RD mill and roaster, renewable power and acid prices.',
      '**Stake sales, 2024-2026:** Vedanta\'s holding fell from 64.92% to 60.71% (stake sales in the Sep-2024, Jun-2025 and Mar-2026 quarters); the Government sold ~1.6% in Nov-2024 at a ₹505 floor. Free float is still only ~11%.',
      '**Vedanta demerger, 2026:** Vedanta Ltd split into separate listed companies (Vedanta Aluminium Metal listed in Jun-2026). Vedanta Ltd still holds Hindustan Zinc; management says the dividend policy is unchanged.',
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: zinc is squeezed tight, silver is volatile, India imports what Hindustan Zinc does not make',
  blocks: [
    { p: `${I.zinc} ${I.lead}` },
    { p: `${I.zincPrice}` },
    { p: `${I.silver}` },
    { pair: [
      { type: 'line', title: 'Silver and zinc by quarter: silver more than doubled, zinc +31% year on year', unit: 'Index, Q1FY25 = 100', x: SQ.map(q => q.q), series: [{ name: 'Silver', values: SQ.map(q => Math.round(q.silverUsd / SQ[0].silverUsd * 100)), fmt: 'num' }, { name: 'Zinc', values: SQ.map(q => Math.round(q.zincUsd / SQ[0].zincUsd * 100)), fmt: 'num' }], labels: 'last', source: 'Company decks (LBMA, LME quarterly averages)' },
      { type: 'column', title: 'Royalty: 12.6-13.2% of metal revenue', unit: 'Mining royalty ÷ zinc, lead and silver revenue (%)', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Royalty share', values: ['FY25', 'FY26', 'Q1FY27'].map(k => +CAL[k].royPct.toFixed(1)), fmt: 'n1' }], labels: 'all', min: 0, source: 'AR FY26 (consolidated P&L); Q1FY27 NSE filing' },
    ] },
    { callout: `**So what:** ${I.costCurve} That cost position protects the business at the bottom of the cycle. It does not protect earnings from prices: zinc in late September was ~11% above the Q1FY27 average and silver ~17% below it.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: India\'s steel build-out reaches Hindustan Zinc as steady volume; the silver boom reached it as price',
  blocks: [
    { exhibit: { type: 'table', title: 'Do the tailwinds reach the numbers?', head: ['Tailwind', 'Reaches Hindustan Zinc?', 'Evidence'], wide: [2], rows: [
      ['India\'s steel and galvanising demand (300 Mtpa steel by 2030)', '**Slowly, as volume**', 'Refined metal 1,032 kt (FY23) → 1,048 kt (FY26); capacity, not demand, is the limit; the Debari smelter adds 250 ktpa from 2QFY29'],
      ['Silver demand from solar and electronics', '**Yes, as price**', `Silver revenue ₹4,388 cr (FY23) → ₹${n0(C.fy26.silverRev)} cr (FY26) with fewer tonnes (714 t → 627 t)`],
      ['Zinc supply squeeze (2026)', '**Yes, fully**', 'Integrated miner: higher LME and record-low treatment charges help, as it buys no concentrate'],
      ['Rupee depreciation', '**Yes**', 'INR/USD 84.6 (FY25) → 88.4 (FY26) → 94.6 (Q1FY27); each ₹1 ≈ ₹325-350 cr of annual EBITDA'],
      ['Sulphuric acid prices', '**Yes, via cost**', 'Q1FY27 zinc COP US$851/t helped by by-product credits (acid prices up ~200% year on year, per an analyst on the call)'],
    ], source: 'Company decks; Q1FY27 call; AR FY26' } },
    { pair: [
      { type: 'column', title: 'Silver revenue per tonne followed LBMA', unit: 'Silver revenue ÷ tonnes sold (₹ crore per tonne)', x: SA.filter(a => a.silverRev).map(a => a.fy).concat(['Q1FY27']), series: [{ name: 'Silver ₹ cr/t', values: SA.filter(a => a.silverRev).map(a => +(a.silverRev / a.silverT).toFixed(2)).concat([+(Q1.silverRev / Q1.silverT).toFixed(2)]), fmt: 'n1' }], labels: 'all', source: 'Company decks' },
      { type: 'column', title: 'Zinc revenue per tonne', unit: 'Zinc revenue ÷ tonnes sold (₹ lakh per tonne)', x: SA.filter(a => a.zincRev).map(a => a.fy).concat(['Q1FY27']), series: [{ name: 'Zinc ₹ lakh/t', values: SA.filter(a => a.zincRev).map(a => +(a.zincRev / a.zincKt / 10).toFixed(2)).concat([+(Q1.zincRev / Q1.zincKt / 10).toFixed(2)]), fmt: 'n1' }], labels: 'all', source: 'Company decks' },
    ] },
    { callout: `**Verdict:** every tailwind reaches the numbers, but through price, the rupee and by-products, not volume. That makes FY26-27 earnings a peak-cycle reading: volume is ~3% above FY25 while EBITDA in our FY27E is ${pc((X.F.ebitda[0] / X.scrOp.FY25 - 1) * 100)} above it.` },
  ],
};

module.exports = { business, history, industry, tailwind };
