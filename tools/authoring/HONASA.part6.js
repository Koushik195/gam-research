// Honasa report, part 6: glossary and statement notes.
const X = require('./HONASA.ctx');
const { n0, n1, F, AS0, FY26, FY25, Q1, OI, BR } = X;
const BB = AS0.brandBuild;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['BPC', 'Beauty and personal care: skin care, hair care, colour cosmetics, fragrance, bath and body, baby care'],
      ['Digital-first / D2C', 'A brand built online first, selling through its own website (direct to consumer) and marketplaces before shops'],
      ['House of brands', 'A company that runs several brands, each with its own positioning, rather than one master brand'],
      ['Actives', 'Skin-care products sold on a named active ingredient and its strength (e.g. 2% salicylic acid, 1% hyaluronic acid): The Derma Co\'s territory'],
      ['Focus categories / partitions', 'Honasa\'s seven priority categories (face wash, sunscreen, serum, shampoo, moisturiser, baby, lipstick); a partition is a category x need (face wash x glow)'],
      ['Hero product (SKU)', 'A brand\'s best-selling product, which gets most of the investment'],
      ['ARR (annual run-rate)', 'The latest quarter\'s sales x 4; a milestone measure, not a reported annual figure'],
      ['Like-for-like (LFL) revenue', 'Revenue before the Flipkart settlement change that, from Q2FY26, nets logistics and fulfilment cost off revenue (₹87 cr in FY26)'],
      ['UVG', 'Underlying volume growth: revenue growth at the base period\'s prices (company measure)'],
      ['General trade (GT) / modern trade (MT)', 'Traditional shops (kiranas, chemists, cosmetics stores) / supermarket and beauty chains'],
      ['Quick commerce (QC)', 'Apps delivering in 10-30 minutes from dark stores (Blinkit, Zepto, Swiggy Instamart)'],
      ['Super-stockist / direct distributor', 'A large intermediary that supplies sub-distributors / a distributor that buys from the company and supplies shops directly'],
      ['Primary vs secondary sales', 'Company sales to distributors vs distributor sales to shops; a gap means stock is building in the trade'],
      ['Project Neev', 'The 2024-25 rebuild of offline distribution (super-stockists replaced by direct distributors in the top-100 cities; old stock taken back)'],
      ['A&P', 'Advertising and promotion: ₹788 cr (32.9% of sales) in FY26'],
      ['CM2', 'Contribution margin after channel costs (the measure in the company\'s channel comparison)'],
      ['ESOP / share-based pay', 'Employee stock options; their fair value is charged to staff cost over the vesting period (non-cash)'],
      ['NielsenIQ value share / share among handlers', 'Share of category sales in the shops audited / in the shops that stock the brand'],
      ['Net treasury', 'Cash, bank deposits, debt funds and bonds less lease liabilities (₹906 cr at Mar-26 in our model)'],
      ['Sep-28E EPS', 'The EPS a buyer looks at in September 2027: half FY28E + half FY29E'],
      ['Sector factor', 'How far the peers\' P/E (or EV/EBITDA) at 30-Sep-2026 sits from their median over the same window as the stock\'s own history; applied to the stock\'s own median (PLAYBOOK §7c)'],
      ['Regime break', 'A lasting change in how the market values a stock inside the history window (Honasa: Nov-2024); the base keeps the full window, the post-break window is a sensitivity'],
      ['DCF / FCFF / WACC', 'Discounted cash flow; free cash flow to the firm; weighted average cost of capital (11.9% here, equal to the cost of equity as there is no debt)'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+58%: Mamaearth +35% (HDFC Securities estimate) and the younger brands scaling online.',
  'pat@FY23': '−₹151 cr: ₹155 cr exceptional write-off of the Momspresso acquisition (goodwill ₹136 cr, trademarks ₹17 cr, software ₹2 cr).',
  'otherIncome@FY23': 'Screener nets the ₹155 cr exceptional impairment here.',
  'sales@FY24': '+29%: the IPO year (listed 7-Nov-2023).',
  'ebitdaMargin@FY24': '+5.6pp to 7.2%: scale and lower A&P (34.4% of sales from 35.5%).',
  'sales@FY25': '+8%: Mamaearth fell ~10% (HDFC Securities estimate); Q2FY25 −7% after the distributor-stock return.',
  'ebitdaMargin@FY25': '−3.8pp to 3.4%: ₹63 cr inventory correction in Q2 and A&P back up to 36.0%.',
  'pat@FY25': '−34% to ₹73 cr; Q2FY25 loss ₹19 cr.',
  'cfo@FY24': '₹235 cr: working-capital release and IPO-era cash interest outside operations.',
  'sales@FY26': `+16% reported, ~20% like-for-like (Flipkart netting ₹${FY26.settlementImpact} cr from Q2); Reginald Men ₹37 cr in Q4.`,
  'ebitdaMargin@FY26': `+6.5pp to 9.9%: A&P down to ${FY26.adPct}% of sales and other costs to 16.3%; ESOP charge up to ₹${n1(FY26.esop)} cr.`,
  'pat@FY26': `+175% to ₹200 cr; other income ₹${n0(FY26.otherIncome)} cr was ${Math.round(FY26.otherIncome / FY26.pbt * 100)}% of profit before tax; tax 22%.`,
  'otherIncome@FY26': 'Other income ₹83.6 cr (treasury ₹78.6 cr) less the ₹4.8 cr labour-code exceptional.',
  'sales@Q2FY25': '−7%: Project Neev; ₹63 cr of distributor stock taken back.',
  'pat@Q2FY25': '−₹19 cr: the first loss as a listed company; EBITDA −₹31 cr.',
  'sales@Q2FY26': '+17% reported: the first quarter with Flipkart settlement netting.',
  'pat@Q3FY26': '+93% (₹50 cr); ₹4.8 cr labour-code exceptional charge.',
  'sales@Q4FY26': '+23% reported, +28% like-for-like (21% without Reginald Men).',
  'pat@Q4FY26': '+175% to ₹69 cr; tax rate 15% (deferred-tax recognition).',
  'sales@Q1FY27': `+27% reported, +${Q1.lflGrowth}% like-for-like; volume +${Q1.uvg}%; Mamaearth high-teens, younger brands 40%+.`,
  'pat@Q1FY27': `+119% to ₹${Q1.pat} cr; EBITDA ${Q1.ebitdaMargin}% incl. a one-off ESOP reversal (~100-150bp).`,
  'sales@FY27E': `GAM build: Mamaearth +${BB.mamaearth.growth[0]}%, younger brands +${BB.younger.growth[0]}% (incl. ~11pp from Reginald Men's extra quarters). Consensus +22%.`,
  'ebitdaMargin@FY27E': '12.0% (+2.1pp): A&P to ~31.9% of sales, other costs to ~15.4%; guidance "at least 150-200bp".',
  'otherIncome@FY27E': `Built: ${AS0.treasuryYield[0]}% on opening net treasury ₹${n0(OI[0].open)} cr + yield on leases netted (₹${n1(OI[0].lease)} cr) + half-year accrual on the cash build (₹${n1(OI[0].accrual)} cr) + ₹${X.MISC} cr recurring items.`,
  'eps@FY27E': `₹${n1(F.eps[0])}: consensus ₹${X.CONS.eps.FY27E}, HDFC Securities ₹${X.hdfc.eps.FY27E}.`,
  'ebitdaMargin@FY28E': '+0.8pp to 12.8%: the bottom of the +100-150bp guided range.',
  'eps@FY28E': `₹${n1(F.eps[1])}: consensus ₹${X.CONS.eps.FY28E}, HDFC Securities ₹${X.hdfc.eps.FY28E}.`,
  'sales@FY29E': `Mamaearth ~₹${n0(BR[2].me)} cr, younger brands ~₹${n0(BR[2].yb)} cr.`,
  'eps@FY29E': `₹${n1(F.eps[2])}; ${n1(X.epsCagr)}% a year from FY26.`,
};

module.exports = { glossary, statementNotes };
