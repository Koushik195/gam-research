// Page Industries report, part 3: distribution and products, the cost structure and the licence, the moat scorecard.
const X = require('./PAGEIND.ctx');
const { C, D, F, n0, n1, sa, FY26, Q1, BS } = X;
const B = C.business, NW = B.network, NH = B.networkHistory, G = C.guidance;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const pct = v => n1(v / FY26.revenue * 100) + '%';
const rest = FY26.otherExpenses - FY26.royalty - FY26.advertising - FY26.subcontracting - FY26.freight - FY26.warehouse;

const network = {
  id: 'network', nav: 'Distribution & products', kicker: 'The franchise', title: `Distribution: ${n0(NW.mbo)} shops, ${n0(NW.ebo)} exclusive stores and a fast-growing online business, now run on auto-replenishment`,
  blocks: [
    { p: rs(`${B.ars} ${B.ecommerce}`) },
    { pair: [
      { type: 'column', title: `Exclusive Jockey stores: ${n0(NH.ebo[0])} to ${n0(NH.ebo.at(-1))} in two years`, unit: 'Exclusive brand stores (period end)', x: NH.period, series: [{ name: 'Exclusive stores', values: NH.ebo, fmt: 'num' }], labels: 'all', min: 1200, source: NH.src },
      { type: 'column', title: `Multi-brand outlets: +${n0(NH.mbo.at(-1) - NH.mbo[0])} in two years`, unit: 'Multi-brand outlets (period end)', x: NH.period, series: [{ name: 'Multi-brand outlets', values: NH.mbo, fmt: 'num' }], labels: 'all', min: 95000, source: NH.src },
    ] },
    { exhibit: { type: 'table', title: 'Where Jockey is sold (Jun-2026)', head: ['Channel', 'Reach', 'What it does'], wide: [2], rows: [
      ['Multi-brand outlets', `${n0(NW.mbo)} shops through ${n0(NW.distributors)} distributor accounts in ${n0(NW.cities)} towns`, 'The core of volume: innerwear and hosiery shops that stock several brands. Refilled by auto-replenishment.'],
      ['Exclusive brand stores', `${n0(NW.ebo)} (incl. ${NW.womenEbo} women's and ${NW.juniorsEbo} juniors stores), franchisee-run`, 'Show the full range, including athleisure and women\'s wear; management says exclusive stores and e-commerce grew fastest in Q1FY27.'],
      ['Department stores', `${NW.lfsStores} stores of 15 chains`, 'Counters in large-format stores.'],
      ['Online', 'jockey.in, marketplaces, quick commerce', rs(B.ecommerce.split('. ').slice(0, 2).join('. ') + '.')],
      ['Speedo', `${NW.speedoStores} stores and ${NW.speedoEbo} exclusive stores; over 35% online`, 'Swimwear; small. The offline network was cut back as sales moved online.'],
    ], source: 'Q1FY27 press release and presentation (13-Aug-2026); Q1FY27 call' } },
    { p: rs(`**Products.** ${B.newProducts} ${B.penetration}`) },
    { callout: '**So what:** distribution is Page\'s real asset: no premium innerwear rival is in as many shops, and the move to auto-replenishment means Page now sells what shops sell, with less stock in the pipe. The cost was two years of weak billing. The benefit should be steadier growth and fewer inventory accidents like FY23. The gap is disclosure: Page gives store counts but no sales by channel or category, so we cannot check where growth is coming from.' },
  ],
};

const model = {
  id: 'model', nav: 'Costs & the licence', kicker: 'Cost structure', title: `How Page makes ${n1(sa('FY26').marginPct)}%: a ${FY26.grossMarginPct}% gross margin, then staff, royalty and advertising`,
  blocks: [
    { exhibit: { type: 'table', title: 'FY26 cost structure (₹ crore; % of revenue)', head: ['Cost', 'FY26', '% of revenue', 'Note'], wide: [3], rows: [
      ['Revenue', n1(FY26.revenue), '100%', `${n1(FY26.volumeMn)} mn pieces; after trade incentives of ₹${n1(FY26.tradeIncentives)} cr and returns of ₹${n1(FY26.salesReturns)} cr`],
      ['Materials, bought-in garments and stock changes', n1(FY26.cogs), pct(FY26.cogs), `Gross margin ${FY26.grossMarginPct}% (FY25 ${FY26.grossMarginFY25Pct}%); Q1FY27 ${Q1.grossMarginPct}%. ${FY26.inHousePct}% of pieces made in-house`],
      ['Employee cost', n1(FY26.employee), pct(FY26.employee), `FY25 ₹${n1(FY26.employeeFY25)} cr (16.6%): +15% with two new plants`],
      ['Royalty to Jockey International', n1(FY26.royalty), pct(FY26.royalty), `${n1(FY26.royalty / FY26.saleOfProducts * 100)}% of product sales; FY25 ₹${n1(FY26.royaltyFY25)} cr`],
      ['Advertising, selling and distribution', n1(FY26.advertising), pct(FY26.advertising), `FY25 ₹${n1(FY26.advertisingFY25)} cr (4.4%, with a World Cup campaign); management's norm is 4-5%`],
      ['Sub-contracting, freight and warehousing', n1(FY26.subcontracting + FY26.freight + FY26.warehouse), pct(FY26.subcontracting + FY26.freight + FY26.warehouse), `Sub-contracting ₹${n1(FY26.subcontracting)} cr, freight ₹${n1(FY26.freight)} cr, warehouse management ₹${n1(FY26.warehouse)} cr`],
      ['Other expenses (rest)', n1(rest), pct(rest), `Legal and professional ₹${n1(FY26.legalProfessional)} cr, travel, power, CSR ₹${n1(FY26.csr)} cr and other`],
      { hl: true, cells: ['**EBITDA**', `**${n1(FY26.ebitda)}**`, `**${pct(FY26.ebitda)}**`, `FY25 ₹${n1(FY26.ebitdaFY25)} cr (21.5%)`] },
      ['Depreciation', n1(FY26.dep), pct(FY26.dep), `Of which leased assets ₹${n1(FY26.depRou)} cr`],
      ['Finance cost', n1(FY26.financeCost), pct(FY26.financeCost), `Interest on dealer deposits ₹${n1(FY26.dealerDepositInterest)} cr + lease interest ₹${n1(FY26.leaseInterest)} cr`],
      ['Other income and finance income', n1(FY26.otherIncome + FY26.financeIncome), pct(FY26.otherIncome + FY26.financeIncome), 'Bank interest ₹20.0 cr, late-payment charges ₹12.6 cr, write-backs ₹15.0 cr, other'],
      ['Exceptional item (new labour codes)', n1(-FY26.exceptional), pct(-FY26.exceptional), 'One-time: past-service gratuity and leave cost, Q3FY26'],
      { hl: true, cells: ['**Profit before tax**', `**${n1(FY26.pbt)}**`, `**${pct(FY26.pbt)}**`, `PAT ₹${n1(FY26.pat)} cr; EPS ₹${FY26.eps}`] },
    ], source: 'AR FY26 statement of profit and loss and notes 25-34 and 50; Q4FY26 presentation' } },
    { bullets: [
      rs(`**The licence.** Page pays Jockey International a royalty (Rs${n1(FY26.royalty)} cr in FY26) and holds the brand until 2040. It is Jockey's 'Licensee of the Decade' twice over, and the relationship dates from 1994. The risk is not near, but it is permanent: Page builds the brand and does not own it.`),
      rs(`**Margin guidance is below FY26.** ${G.margin} We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.`),
      rs(`**Inputs and wages.** ${G.inputs} ${G.wages}`),
      rs(`**New capacity and subsidies.** ${G.capacity} ${G.subsidy}`),
    ] },
    { callout: `**So what:** FY26's ${n1(sa('FY26').marginPct)}% margin had help that will not all repeat: advertising at ${pct(FY26.advertising)} of revenue against a 4-5% norm, and gross margin at its highest since FY17 (Screener) before cotton turned. Against that, two new plants are still below full efficiency and Odisha subsidies start in FY27. We take the top half of the guided band, not FY26's level.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: strong in brand and distribution, but the brand is rented and growth has yet to prove itself',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, rs(r.evidence), `**${r.verdict}**`]), source: 'AR FY26; company presentations and calls; Screener.in; GAM Research' } },
    { callout: '**Verdict: a real moat, with two limits.** Jockey\'s brand, Page\'s reach into 1.15 lakh shops and its own factories give returns on capital above 60% that no listed Indian apparel company matches, and it has kept one price across channels without discounting. The limits: the brand belongs to Jockey International (licence to 2040, ~4.9% royalty), and the moat has protected margins far better than it has produced growth since FY23. If volume growth holds near 8-10% through FY27, the second limit goes away.' },
  ],
};

module.exports = { network, model, moat };
