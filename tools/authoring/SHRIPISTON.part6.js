// SPR Auto Technologies report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./SHRIPISTON.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, FM, rating, buyBelow, sellAbove, medTp, epsSep, k, sectorDr, TAX, multPost, mult12, postBreak } = X;
const r10 = v => Math.round(v / 10) * 10;
const mEps = F.sales[1] * 0.005 * (1 - TAX) / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a fine engine-parts business priced at ${n1(X.sepNow)}x Sep-28E EPS; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** India\'s leading maker of pistons, rings and valves, with ~21% margins, strong cash flow and technology partners it has worked with for decades, plus a set of recently bought businesses (car interiors and lighting, precision moulding, EV motors) that earn lower margins and have added ₹1,323 cr of goodwill. Revenue should grow ~12% a year after FY27 and EPS ~20% a year to FY29E. The long-term risk is the one everybody knows: electric vehicles need none of the legacy products.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS. Since Apr-2021 the market has paid a median ${n1(FM.median)}x forward for this company (${n1(postBreak)}x since Apr-2024), and auto-component stocks were ${Math.abs(sectorDr).toFixed(1)}% below their five-year medians on 30-Sep-2026. On the street's method and the house multiple the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The street's ₹4,850-6,150 pays 25-30x, a multiple the stock has only held since 2025.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(sellAbove)} (HOLD on our rule)`, 'Low', `The stock would have to fall ~${Math.round((1 - sellAbove / price) * 100)}%`],
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall`],
      ['Evidence that the re-rating is durable (we would then weight the post-break window)', 'Medium', `At the post-Apr-2024 multiple (${multPost}x) the value is ~₹${n0(r10(multPost * epsSep.base))}; at the last-twelve-month multiple (${mult12}x) ~₹${n0(r10(mult12 * epsSep.base))}`],
      ['Interiors reach mid-teens margins in FY27', 'Medium', 'Management comments each quarter; subsidiary revenue less standalone'],
      ['Exports recover (global ICE supplier exits)', 'Low-Medium', 'Standalone export revenue (₹495 cr in FY26)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Faster EV adoption in two-wheelers and cars', 'Medium', 'Legacy OEM volumes; terminal value of ~60% of revenue'],
      ['An expensive acquisition with the QIP money', 'Medium', 'Returns diluted again; more goodwill'],
      ['Interiors margins stall at ~10-12%', 'Medium', `Each 0.5pp of group margin ≈ ₹${n1(mEps)} of FY28E EPS (~${Math.round(F.sales[1] * 0.005 * (1 - TAX) / F.pat[1] * 100)}%)`],
      ['Volumes slow against the GST-boosted base (from Q3FY27)', 'Medium', 'Legacy growth below our 10%'],
      ['Commodity spikes recovered late', 'Medium', 'Q1FY27 showed ₹30 cr in one quarter'],
      ['Auto sector de-rates further', 'Medium', `At the bear multiple (${MULT.bear}x) on base EPS the stock is worth ~₹${n0(r10(MULT.bear * epsSep.base))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would move to HOLD below ~₹${n0(sellAbove)} and to BUY below ~₹${n0(buyBelow)}** on today's numbers. Upgrades to EPS of a size that closes the gap are not in sight: the gap is the multiple.`,
      `**This is a valuation call, not a business call.** The stock trades at ${n1(X.sepNow)}x Sep-28E EPS; its own history (${n1(FM.median)}x) less the sector de-rating (× ${k.toFixed(3)}) supports ${MULT.base}x. The house rule uses the whole window since Apr-2021, which includes the years when the stock was thinly held and traded at ~5x; we flag that as a regime break and show the post-break values, which also give a SELL.`,
      `**Biggest swing factor:** the multiple. Each 1x is ~₹${n0(epsSep.base)} a share; each 0.5pp of EBITDA margin is ~₹${n0(r10(mEps * MULT.base))} at our multiple. At MOSL's 30x our EPS gives ~₹${n0(r10(30 * epsSep.base))}, against the street median of ₹${n0(medTp)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Legacy EBITDA margin (FY26)', v: '~21%', d: 'group 19.6%; Q1FY27 17.5%' },
      { k: 'Antolin price', v: '₹1,708 cr', d: '₹1,314 cr revenue, ₹9 cr profit (FY26 pro forma)' },
      { k: 'Q1FY27 ex-Antolin growth', v: '~16%', d: 'owners\' profit +8%' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `median since 2021: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['OEM / aftermarket', 'The vehicle or engine maker itself (original equipment manufacturer) / the replacement-parts market.'],
      ['Piston, piston ring, pin, engine valve, cylinder liner', 'The moving and sealing parts inside a combustion engine; electric vehicles do not use them.'],
      ['ICE / hybrid / flex-fuel', 'Internal-combustion engine / a vehicle with both an engine and an electric motor / an engine that runs on petrol blended with a high share of ethanol.'],
      ['Powertrain-agnostic', 'Products a vehicle needs whatever its engine or motor (e.g. interiors, moulded parts).'],
      ['Standalone / consolidated', 'The listed company alone (here, the legacy engine-parts business) / the company plus its subsidiaries.'],
      ['Minority interests', 'The part of a subsidiary\'s profit that belongs to other shareholders (e.g. 38% of Takahata).'],
      ['PPA / goodwill', 'Purchase-price allocation: assigning the price of an acquisition to assets; goodwill is the part of the price above the fair value of the assets bought.'],
      ['NCD', 'Non-convertible debenture: a bond issued by the company (here ₹1,000 cr to fund the Antolin purchase).'],
      ['QIP', 'Qualified institutions placement: a sale of new shares to institutional investors (here ₹1,000 cr at ₹4,280, Aug-2026).'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value plus net debt) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector de-rating', 'How far comparable stocks trade below their own five-year median P/E on the valuation date.'],
      ['Regime break', 'A lasting change in how the market values a stock (here, after the shareholder base widened and the acquisitions began in FY24).'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the required annual return used to discount future cash (here the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−1%: Covid year.',
  'sales@FY22': '+29%: volume recovery.',
  'pat@FY23': '+79%: margin up from 14.7% to 17.6%.',
  'ebitdaMargin@FY24': '20.8%: the peak; standalone only plus small subsidiaries.',
  'sales@FY26': '+26%: standalone +11%; Antolin companies ₹346 cr from 8-Jan-2026; other subsidiaries ₹586 cr.',
  'interest@FY26': '₹62 cr: ₹1,000 cr of NCDs for Antolin (Jan-2026).',
  'otherIncome@FY26': 'After a ₹27 cr exceptional charge (other income ₹113 cr).',
  'eps@FY26': 'Pro forma ₹119.0 on 4.64 cr post-QIP shares; reported ₹125.43.',
  'sales@Q4FY26': '+47%: first full quarter of the Antolin companies.',
  'sales@Q1FY27': '+53%: ~16% without Antolin; standalone +12.7%.',
  'opm@Q1FY27': '17.5%: ₹30 cr commodity hit and interiors mix.',
  'pat@Q1FY27': '+8%: finance cost ₹34 cr vs ₹9 cr.',
  'sales@FY27E': 'GAM: +{{F.salesGrowth.0|pct0}}: a full year of interiors (~₹1,500 cr) and legacy +11%.',
  'ebitdaMargin@FY27E': 'GAM: Q1 commodity hit recovered; interiors ~12.5%.',
  'interest@FY27E': 'GAM: NCD interest for the full year; first ₹500 cr due 18 months after the Jan-2026 issue.',
  'otherIncome@FY27E': 'GAM: recurring ₹135 cr less minorities ₹15 cr ÷ (1 − 25%).',
  'capex@FY27E': 'GAM: ₹300 cr incl. the acquired businesses (guided ~₹200 cr+ for the group).',
};

module.exports = { risks, glossary, statementNotes };
