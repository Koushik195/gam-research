// Aether Industries report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./AETHER.val');
const { C, D, SA, n0, n1, FY26: f, Q1 } = X;
const a26 = SA.find(s => s.fy === 'FY26'), a25 = SA.find(s => s.fy === 'FY25');

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: 'What Aether does: hard chemistry for others (CEM, CRAMS) and for itself (LSM), from five sites in south Gujarat',
  blocks: [
    { p: `Aether Industries was set up in 2013 by Ashwin Desai and his family in Surat. It makes advanced intermediates and specialty chemicals using chemistry that few Indian plants run: high-pressure and continuous reactions, catalysis and extreme process conditions. It earns money in three ways. **Large Scale Manufacturing (LSM)** sells its own molecules (4-MEP, MMBC, T2E, OTBN, NODG and others, several made by no one else in India) to many pharma, agro and material-science customers; ₹${n0(a26.lsm)} cr in FY26. **Contract/Exclusive Manufacturing (CEM)** makes a customer's molecule on long-term contracts with minimum volumes or take-or-pay terms; ₹${n0(a26.cem)} cr. **CRAMS** is paid research, process development and pilot-plant work, often the first step to a CEM contract; ₹${n0(a26.crams)} cr. The accounts report a single segment; the split comes from the results notes and decks.` },
    { exhibit: { type: 'table', title: 'Business models at a glance', head: ['Model', 'FY26 revenue (₹ cr)', 'Share', 'Q1FY27 growth', 'Customers and sites', 'Economics'], wide: [4, 5], rows: [
      ['CEM', n0(a26.cem), `${n1(a26.cem / a26.revenue * 100)}%`, `+${Q1.cemGrowthPct}%`, 'Baker Hughes (Strata, Site 4), Milliken (Ascend, Site 3++), Saudi Aramco (Converge polyols), Seqens, a European major', 'Long contracts, cost pass-through ("open-cost P&L"); EBITDA 28-30%+ (management)'],
      ['LSM', n0(a26.lsm), `${n1(a26.lsm / a26.revenue * 100)}%`, '−5% (price +22.5%, volume −22%)', 'Many customers; Genesis (Site 2), Ascend (Site 3), Magnum (Site 5) from Q2FY27', 'Priced against China; raw-material swings hit margins with a lag'],
      ['CRAMS', n0(a26.crams), `${n1(a26.crams / a26.revenue * 100)}%`, `+${Q1.cramsGrowthPct}%`, 'Catalyst (Site 1: R&D, pilot plant); 65+ live projects, 70% outside pharma/agro', 'Service income; feeds the CEM pipeline'],
      ['Others', n0(a26.others), `${n1(a26.others / a26.revenue * 100)}%`, '–', 'Export incentives; the ₹25.8 cr loss-of-profit insurance claim', 'One-off in FY26'],
    ], source: 'Results notes and quarterly decks; Q1FY27 FAQ; Q1FY27 and Q4FY26 calls' } },
    { pair: [
      { type: 'hbar', title: 'End-markets: oil & gas jumped from 6% to 21% of revenue in a year', unit: '% of FY26 revenue', x: ['Pharma', 'Oil & gas', 'Material science', 'Agro', 'Multiple', 'Photography', 'Coatings', 'Sustainability'], series: [{ name: 'FY26', values: [34.2, 21.1, 17.7, 12.2, 6.2, 4.7, 2.8, 1.0], fmt: 'pct' }, { name: 'FY25', values: [45.6, 6.0, 11.4, 21.2, 7.7, 3.3, 3.7, 1.0], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 deck p.11' },
      { type: 'column', title: 'Domestic sales jumped as contract customers bought through Indian subsidiaries', unit: 'Revenue (₹ crore)', x: ['FY25', 'FY26'], series: [{ name: 'India', values: [509.6, 920.4], fmt: 'num' }, { name: 'Rest of world', values: [331.0, 239.7], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 51 (geography)' },
    ] },
    { p: `**Customers.** The largest customer was ${18.98}% of FY26 revenue (10.0% in FY24) and the top ten 40.3% (45.9%); one customer exceeds 10%. Management does not name it, but Baker Hughes (₹68 cr in Q4FY26, ₹70 cr in Q1FY27, ~21% of revenue) fits. In Q1FY27 oil & gas was 31.4% of revenue, pharma 32.2%, material science 16.6% and agro 9.5%. Aether added 19 customers and passed 50+ audits in FY26, and 10 customers and 9 audits in Q1FY27.` },
    { callout: '**So what:** Aether is moving from selling its own intermediates on price (LSM) to making other companies\' molecules on contract (CEM). That is a better business if the contracts hold, because prices are cost-plus and volumes are committed; but it also concentrates revenue in a few large customers, and the plants are built for them.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: an IPO and a QIP raised ₹1,377 cr; a fire cost a year; the promoters sold 6.8% to meet the free-float rule',
  blocks: [
    { exhibit: { type: 'table', title: 'Timeline and what each event did to the numbers', head: ['Date', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: C.history.map(h => [h.date, h.event, h.impact]), source: X.C.historySrc } },
    { p: '**Share count.** 11.3 cr shares at Mar-22, 12.5 cr after the Jun-2022 IPO and 13.25 cr after the Jun-2023 QIP (80,12,810 shares at ₹936); ESOP allotments since are tiny (89,583 shares in FY26, 15,269 in Aug-2026), so 13.27 cr shares were outstanding at Mar-26. No new shares were issued in the Jun-2025 promoter sale. The engine infers 13.24 cr from FY26 profit ÷ EPS, within 0.3% of the actual count, so no share-count patch is needed.' },
    { callout: '**What it means for valuation:** the forward-P/E history starts after listing (Jun-2022) and spans the QIP; per-share history is unaffected because EPS is struck on the shares then outstanding. The fire (Nov-2023) depressed FY24 EPS; we use EPS before fire-related items in the multiple history and show reported EPS as a sensitivity.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: Indian specialty chemicals (~USD70 bn) are growing ~12% a year as global customers add India to their supply chains, but Chinese prices still set the floor',
  blocks: [
    { p: `India's chemical industry is worth ~USD${D.industry.indiaChemicalsUsdBnFy25} bn (FY25) and is expected to grow 8-9% a year; specialty chemicals, ~USD${D.industry.indiaSpecialtyUsdBn2025} bn in 2025, could nearly double to ~USD${D.industry.indiaSpecialtyUsdBn2030} bn by 2030 (12%+ a year), against ~4.5% for the USD${D.industry.globalChemicalsUsdTrn} trn global market (AR FY26, citing industry estimates). India still imported ~USD${D.industry.indiaChemImportsUsdBnFy26} bn of chemicals in FY26. Two forces matter for Aether: Western majors want a second source outside China (and, increasingly, outside high-cost Europe), which feeds CEM and CRAMS; and Chinese overcapacity keeps prices of commodity-like intermediates low, which hurts LSM. Management says LSM prices fell 30-35% after COVID before the 2026 Middle East shock lifted them again.` },
    { exhibit: { type: 'table', title: 'Where Aether plays', head: ['Area', 'Size and growth', 'Aether\'s exposure'], wide: [1, 2], rows: [
      ['Indian specialty chemicals', `~USD${D.industry.indiaSpecialtyUsdBn2025} bn (2025) → ~USD${D.industry.indiaSpecialtyUsdBn2030} bn (2030)`, 'LSM molecules for pharma, agro, material science'],
      ['Oil-field chemicals (drag-reducing agents)', 'Global; Baker Hughes is one of the big three oil-service companies', 'Strata (Site 4) dedicated to Baker Hughes; 31% of Q1FY27 revenue was oil & gas'],
      ['Silicones', D.industry.silicones, 'Exclusive research programme with Dow (Jul-2026); no revenue date'],
      ['Electronic materials (5G/AI circuit boards)', D.industry.electronics, 'Specialty monomers for low-dielectric resins: 400 t first phase at ~USD40-50/kg'],
      ['Polyols for coatings, adhesives, sealants', 'CASE polyols >10,000 KTA globally, ~5% growth (AR)', 'Converge polyols with Saudi Aramco: ₹65-75 cr targeted in FY27'],
    ], source: `${D.industry.src}` } },
    { callout: '**So what:** the tailwind is real, but it is a tailwind for contract manufacturing more than for products sold on price. Aether\'s growth is tied to how many contracts it can win and fill, not to the chemical cycle.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the "China plus one" tailwind reach Aether? Yes in contracts (CEM +99% in FY26); not in returns yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Test', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Is it winning global customers?', '19 new customers and 50+ audits in FY26; Baker Hughes, Milliken, Aramco, Seqens, Dow, Otsuka, Polaroid', 'Yes'],
      ['Is revenue following?', `CEM ₹${n0(a25.cem)} → ${n0(a26.cem)} cr (FY25 → FY26), Q1FY27 +75%`, 'Yes'],
      ['Are margins rising?', 'EBITDA margin 28.6% (FY23) → 31.3% (FY26, incl. the insurance claim); guidance ~30%', 'Flat, at a good level'],
      ['Are returns rising?', 'ROE 15.9% (FY23, the IPO year) → 5.0% (FY24) → 9.4% (FY26); ROCE 18% → 12%', 'Not yet'],
      ['Is cash following?', 'CFO ₹142 cr in FY26 (39% of EBITDA); FCF −₹481 cr', 'No'],
      ['Is it diversified?', 'Largest customer 19%; oil & gas 31% of Q1FY27', 'Getting more concentrated'],
    ], source: 'Company filings; Screener.in; GAM Research' } },
    { callout: '**Verdict:** the tailwind reaches Aether\'s order book and revenue. It has not yet reached shareholders\' returns, because each contract needs a dedicated plant and months of inventory before it pays.' },
  ],
};

module.exports = { business, history, industry, tailwind };
