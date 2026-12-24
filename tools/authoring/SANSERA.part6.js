// Sansera Engineering report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./SANSERA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, price, shares, MULT, FM, FMpost, SENS, rating, buyBelow, sellAbove, medTp, epsSep, k, sepNow, nd0, streetEps, medOf } = X;
const E = epsSep.base;
const marginRs = Math.round((F.sales[1] + F.sales[2]) / 2 * 0.01 * (1 - AS.taxRate[1] / 100) / shares * MULT.base / 10) * 10;
const stEps28 = medOf(streetEps.FY28E);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong precision-parts maker with a real aerospace and semiconductor opening, priced at ${Math.round(sepNow)}x Sep-28E EPS; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** a Bengaluru engineer that makes connecting rods, crankshafts, rocker arms and other machined parts for two-wheelers, cars and trucks in India, Europe and the US, and is building a second business in aerospace, defence and semiconductor-equipment parts (ADS). ADS revenue rose from ₹59 cr in FY21 to ₹336 cr in FY26 and ₹145 cr in Q1FY27 alone, with a backlog of ~₹5,750 cr after the Q2 wins. Revenue has grown ~18% a year since FY21, the Oct-2024 QIP left the balance sheet almost debt-free, and Q1FY27 beat on every line.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for a business with an 18-20% EBITDA margin, ROE of 12-14% in our forecasts and little free cash flow after capex. That is more than twice the stock's own ${n1(FM.median)}x forward-P/E median since listing, at a time when auto-component peers trade ~${Math.abs(X.sectorDr).toFixed(0)}% below theirs. On the street's method and the house multiple the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. Even our bull case ({{scen.bull.tp|inr}}) is {{scen.bull.upside|chg}} from the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(sellAbove)} (HOLD) or ~₹${n0(buyBelow)} (BUY) on our rule`, 'Low', `A fall of ~${Math.round((1 - sellAbove / price) * 100)}% / ~${Math.round((1 - buyBelow / price) * 100)}%`],
      ['ADS revenue at the top of the ₹550-600 cr FY27 guidance and doubling again by FY29, faster than our build', 'Medium', 'Quarterly ADS revenue; conversion of the ~₹5,750 cr backlog'],
      ['EBITDA margin held above 20% as ADS and exports grow (Q1FY27: 19.2%)', 'Medium', 'Mix, currency, the tariff provision reversing'],
      ['A sustained re-rating of the sector (peers back to their own medians)', 'Low-Medium', 'Our sector factor; each 1x on our multiple is ~₹' + n0(E) + ' a share'],
      ['Free cash flow after capex turning clearly positive', 'Medium', 'FY27 capex (~₹500 cr guided) and working capital'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Semiconductor-equipment downturn or a delay at the large customer behind the new order', 'Medium', 'ADS growth and margins; the backlog is a customer forecast, not firm deliveries'],
      ['Faster electrification of Indian two-wheelers', 'Medium (3-5 years)', 'Auto-ICE is ~70% of revenue; 2W ICE parts the most exposed'],
      ['US tariffs on Indian auto parts (₹12.6 cr provision in Q1FY27 for duty paid last year)', 'Medium', 'US is ~13% of Q1FY27 revenue'],
      ['Working capital keeps rising with ADS (inventory ₹501 cr → ₹671 cr in FY26)', 'Medium', 'Operating cash flow 61% of EBITDA in FY26'],
      ['Aluminium, steel and currency swings passed on late', 'Medium', `Each 1pp of FY28-29E EBITDA margin ≈ ₹${n0(marginRs)} a share at our multiple`],
      ['Control lapses (two frauds found in FY26, one at the Fitwel subsidiary over six years)', 'Low-Medium', 'Small amounts so far; reputational'],
      ['A fall from the current multiple without any earnings miss', 'Medium', `At ${MULT.base}x the stock would be worth ~₹${n0(Math.round(MULT.base * E / 10) * 10)}; at the post-break ${SENS.post}x ~₹${n0(Math.round(SENS.post * E / 10) * 10)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The gap is mostly the multiple, partly earnings.** The stock trades at ${n1(sepNow)}x our Sep-28E EPS against a house multiple of ${MULT.base}x (${n1(FM.median)}x median × ${k.toFixed(3)}). Our FY28E EPS of ₹{{F.eps.1|n1}} is ~${Math.round((1 - F.eps[1] / stEps28) * 100)}% below the street median of ₹${n1(stEps28)}; even the brokers' 37-42x on our EPS gives less than the share price. The post-Q1 street median target was ₹${n0(medTp)}.`,
      `**The rule is far below every broker, and we say so.** The forward-P/E history since Apr-2025 (median ${n1(FMpost.median)}x) shows a re-rated stock; we publish on the full window under the house rule and show the post-break ${SENS.post}x as a sensitivity. Reviewers who think the ADS business has changed the company for good should read that row.`,
      `**We would move to HOLD below ~₹${n0(sellAbove)}** and to BUY below ~₹${n0(buyBelow)} on today's numbers, or sooner if ADS lifts FY29 EPS well above our ₹{{F.eps.2|n0}}.`,
      `**Biggest swing factor:** the multiple. Each 1x is ~₹${n0(E)} a share; each 1pp of EBITDA margin in FY28-29E is ~₹${n0(marginRs)} at our multiple.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue CAGR, FY21-26', v: '18%', d: 'ADS 4% → 10% of revenue' },
      { k: 'ADS backlog', v: '~₹5,750 cr', d: 'after Q2FY27 wins; executable to FY31' },
      { k: 'ROE', v: '11.2%', d: 'FY26 (Screener); {{F.roe.2|pct}} FY29E' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `median since listing: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Connecting rod / crankshaft', 'The rod that links an engine\'s piston to its crankshaft, and the shaft that turns the pistons\' up-and-down movement into rotation; Sansera\'s two largest products.'],
      ['Forging and machining', 'Shaping hot metal under pressure into a rough part (forging), then cutting it to its final shape and size (machining).'],
      ['Auto-ICE', 'Parts used only in petrol and diesel (internal-combustion) engines, which electric vehicles do not need.'],
      ['Tech-agnostic & xEV', 'Parts used whatever the powertrain (suspension, steering, brakes, chassis) plus parts made only for electric and hybrid vehicles.'],
      ['ADS', 'Aerospace, defence and semiconductor: Sansera\'s non-auto growth business (aircraft structural and engine parts, defence parts, precision parts for chip-making equipment).'],
      ['Backlog / order book', 'Work customers have awarded but not yet delivered; for ADS, a value of expected orders over several years.'],
      ['Peak annual revenue', 'How Sansera reports new auto orders: the yearly revenue a programme is expected to reach at full volume.'],
      ['QIP', 'Qualified institutional placement: a share sale to institutions (₹1,200 cr in Oct-2024).'],
      ['OFS', 'Offer for sale: an IPO in which existing shareholders sell shares and the company raises no new money (Sansera, Sep-2021).'],
      ['Net debt / EBITDA', 'Borrowings less cash, divided by a year\'s EBITDA: how many years of operating profit would repay the debt.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value plus net debt) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector de-rating', 'How far comparable stocks trade below their own median P/E since Sep-2021 on the valuation date.'],
      ['Regime break', 'A lasting change in how the market values a stock; we show the post-break window as a sensitivity, not the base.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the required annual return used to discount future cash (here the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '−10%: Indian auto downturn in FY20 and the Covid lockdown from late Mar-2020.',
  'pat@FY20': '−17%: lower revenue; FY19 included a ₹14 cr exceptional charge.',
  'sales@FY21': '+6%: Covid year, recovery in H2.',
  'sales@FY22': '+28%: recovery in all end markets; IPO (offer for sale, no new money) in Sep-2021.',
  'ebitdaMargin@FY22': '−80bp, on a 28% rise in revenue.',
  'sales@FY23': '+18%: auto recovery; ADS +54% to ₹99 cr.',
  'sales@FY24': '+20%: auto-ICE +16%, tech-agnostic & xEV +42%; ADS ₹118 cr.',
  'sales@FY25': '+7%, the slowest year since FY21: auto-ICE +5%, tech-agnostic & xEV +29%, ADS +12%.',
  'otherIncome@FY25': 'Screener nets a −₹11 cr item into other income; the company reports no exceptional item in FY25.',
  'pat@FY25': '+16%: interest fell after the Oct-2024 QIP (₹1,200 cr); EPS barely moved (+1%) because of the new shares.',
  'sales@FY26': '+16%: ADS +153% to ₹336 cr (9.6% of revenue); auto-ICE +10%.',
  'ebitdaMargin@FY26': '18.4% (company 18.1%): ADS and exports carry 25-30% EBITDA margins (CEO).',
  'otherIncome@FY26': 'Screener ₹32 cr; company ₹59.5 cr (interest ₹23 cr, forex ₹31 cr). Screener nets −₹27 cr of items in; the company\'s own exceptional item was ₹16.2 cr (labour-code gratuity charge).',
  'pat@FY26': '+51% (owners ₹324 cr): ADS mix, interest down to ₹39 cr, QIP cash earning interest.',
  'cfo@FY26': '₹387 cr after ₹163 cr of working-capital build (inventory +₹170 cr).',
  'capex@FY26': '₹510 cr; FY25 ₹596 cr included land.',
  'sales@Q3FY26': '+25%: ADS ₹126 cr vs ₹29 cr (more than half the increase); auto-ICE +10%.',
  'sales@Q4FY26': '+28%: ADS ₹117 cr vs ₹46 cr, auto-ICE +21%; PAT +105% with ₹31 cr of other income (Screener).',
  'sales@Q1FY27': '+33%: ADS ₹145 cr vs ₹39 cr (semiconductor order); auto-ICE +21%; international +71%.',
  'otherIncome@Q1FY27': 'Screener nets the ₹16.9 cr US litigation settlement into other income (company other income ₹13.4 cr).',
  'pat@Q1FY27': '+39% to ₹87 cr after the ₹16.9 cr litigation settlement and a ₹12.6 cr US tariff provision; ~₹100 cr before them (company).',
  'sales@FY27E': 'GAM: end-use build (auto-ICE +12%, tech-agnostic & xEV +18%, ADS +71%, other non-auto +20%).',
  'ebitdaMargin@FY27E': 'GAM: ADS mix lifts the margin by ~1pp; part of the Q1 gain (currency, mix) treated as temporary.',
  'pat@FY27E': `GAM: on 6.23 cr shares; net debt ~₹${n0(nd0)} cr at Mar-26 (Screener basis, incl. leases); capex ~₹520 cr.`,
};

module.exports = { risks, glossary, statementNotes };
