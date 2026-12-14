// BSOFT report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./BSOFT.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, eps, epsSep28, peMult, HB, HBRK, HPRE, F5, OWN, SENSV, rating, buyBelow, sellAbove, usdGrowth, EPS26ADJ, Q1, FY26, FY23, AS, medTp, streetMult, streetAtOurs, cashPerSh, cashPct, exCashPe, qq } = X;
const t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t, pmkt = price / epsSep28, brk = SENSV[3];
const sg = v => `${v >= 0 ? '+' : '−'}${n1(Math.abs(v))}%`;
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a cash-rich, shrinking business priced for no recovery; ${rating} on the house rule, but the regime-break row says HOLD`,
  blocks: [
    { callout: `**What you are buying:** a mid-sized IT-services firm with a ${Q1.ebitdaPct}% EBITDA margin (Q1FY27), cash conversion above 100%, no real debt and ₹${n0(Q1.cashCr)} cr of cash and investments (₹${n0(cashPerSh)} a share, ${Math.round(cashPct)}% of the price), owned 40% by a stable promoter. Revenue, however, is US$${Q1.usdRevM} m a quarter against US$163.9 m at the FY24 peak, two of four verticals are still shrinking, the top five clients are ${qq('Q1FY27').top5Pct}% of revenue, and management admits its earlier hires "have not delivered".` },
    { callout: `**What you are paying:** ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(pmkt)}x Sep-28E); ~${n1(exCashPe)}x FY28E operating profit once cash is taken out. Its trailing P/E is ${Math.abs(OWN.move).toFixed(1)}% below its own five-year median; the IT sector's is ${Math.abs(F5.pe).toFixed(1)}% below. The rule gives ${peMult}x, i.e. it assumes Birlasoft's extra de-rating is not permanent. EPS growth in our forecasts is only ~${n1(X.epsCagrFwd)}% a year from FY26's adjusted ₹${n1(EPS26ADJ)}.` },
    { callout: `**Where we differ from the street:** not on earnings (ours are within ~2-3% of the average) but on the multiple. The street applies a median ${streetMult}x (₹${n0(streetAtOurs)} on our Sep-28E EPS; median target ₹${n0(medTp)}). Our rule uses a five-year history whose first four years (${n1(HPRE.med)}x median) were a growth phase; on the post-break window alone (since Apr-2025, ${n1(HBRK.med)}x × its own factor) the target would be ₹${n0(brk.v)}, a ${X.ratingFor(brk.up)}. If you believe Birlasoft is now an ex-growth company, use that number.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Two more quarters of sequential US$ growth as the Q3FY26-Q1FY27 bookings convert', 'Medium', 'CC QoQ growth; revenue per US$ of TCV'],
      ['Margin holds at ~15% through the Jul-2026 wage hike and the sales hiring', 'Medium-high', 'Q2-Q3FY27 EBITDA margin'],
      ['Manufacturing stops shrinking; E&U recovers from Q3FY27 as guided', 'Medium', 'Vertical revenue in US$'],
      ['A buyback or special dividend from the ₹2,879 cr cash', 'Medium', 'Board announcements; the Board says it is "seized" of the issue'],
      ['New sales leaders deliver (30-40% more sellers by mid-FY27)', 'Low-medium', 'New-deal TCV and US$5 m+ client count'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A top-five client cuts spend or fails (as Invacare did in FY23)', 'Medium', `Top five = ${qq('Q1FY27').top5Pct}% of revenue; bear case {{scen.bear.tp|inr}} on the rule, ₹${n0(Math.round(pmkt * X.SC.bear.blend.methods.find(m => m.key === 'pe').metric / 10) * 10)} at today's multiple`],
      ['AI productivity give-backs are permanent, not 3-4 quarters', 'Medium-high', `Each 1 pt of EBITDA margin is ~₹${n1(ptPat / F.shares)} of FY28E EPS`],
      ['The multiple never recovers: the market keeps ~11-12x', 'Medium-high', `At the street's ${streetMult}x the stock is worth ~₹${n0(streetAtOurs)}; our target would be ${Math.round((1 - streetAtOurs / X.V.tp) * 100)}% too high`],
      ['Rupee strengthens from ~95 per US$', 'Low-medium', '~97% of revenue is billed abroad; each 1% on the rupee is ~25-30bp of margin'],
      ['Cash stays idle or is spent on an expensive acquisition', 'Medium', 'ROE stays ~14%; a poor acquisition would destroy part of the ₹103 a share of cash'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n0(price)} on 30-Sep-2026.`,
      `**Biggest swing factor: the multiple.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share. The rule's ${peMult}x comes from a ${n1(HB.med)}x five-year median; the post-break row (${brk.m}x, ₹${n0(brk.v)}) is the number we would hold the call to if the regime break is judged permanent.`,
      '**What would change our mind:** another quarter of falling US$ revenue, or a margin below 14% after the wage hike, would mean the earnings base itself is lower; we would cut forecasts before revisiting the multiple.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: `${Q1.ccYoyPct}% YoY CC`, d: `FY26 ${FY26.ccGrowthPct}% CC` },
      { k: 'EBITDA margin, Q1FY27', v: `${Q1.ebitdaPct}%`, d: '13.0% in FY25' },
      { k: 'Cash per share', v: `₹${n0(cashPerSh)}`, d: `${Math.round(cashPct)}% of the price` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(pmkt)}x`, d: `rule ${peMult}x; post-break ${brk.m}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['ERP (enterprise resource planning)', 'Software that runs a company\'s finance, supply chain and plants (Oracle, SAP, Infor, Microsoft Dynamics). Birlasoft implements, upgrades and supports it.'],
      ['JD Edwards (JDE)', 'An Oracle ERP product used by mid-sized manufacturers; Birlasoft\'s practice came from KPIT.'],
      ['Verticals', 'The industries Birlasoft sells to: Manufacturing; BFSI (banking, financial services, insurance); Energy & Utilities (E&U); Life Sciences & Services (LSS).'],
      ['TCV (total contract value)', 'The value of deals signed in a period over their whole life; "new" excludes renewals.'],
      ['Book-to-bill', 'Deals signed in a quarter ÷ revenue in that quarter.'],
      ['Constant currency (CC) growth', 'Revenue growth with exchange rates held at last year\'s levels.'],
      ['Utilisation', 'The share of staff time that is billed to clients.'],
      ['AI productivity give-back', 'A price cut clients demand up front because AI tools let the work be done with fewer hours.'],
      ['Invacare', 'A US medical-equipment client that filed for bankruptcy in Feb-2023; Birlasoft wrote off ₹151 cr (FY23).'],
      ['Labour Codes', 'India\'s new labour laws (effective FY26); companies booked a one-time catch-up on gratuity and leave.'],
      ['EBITDA / EBIT margin', 'Operating profit before / after depreciation, as % of revenue.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own five-year median to the as-of date; applied to the company\'s own median (PLAYBOOK 7c).'],
      ['Regime break', 'A lasting change in the multiple the market pays, so that an older history may not describe the future.'],
      ['DCF / cost of equity', `Discounted cash-flow valuation; the cost of equity (${n1(X.V.ke)}% here) is the return investors require.`],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'ebitdaMargin@FY16': 'Old KPIT Technologies (IT and engineering together); not comparable with today\'s Birlasoft.',
  'ebitdaMargin@FY17': 'Old KPIT Technologies; not comparable.',
  'pat@FY16': 'Old KPIT Technologies; not comparable.',
  'pat@FY17': 'Old KPIT Technologies; not comparable.',
  'ebitdaMargin@FY18': 'Restated FY18 line after the 2019 restructuring; not comparable with FY17.',
  'sales@FY19': 'First year reported after the Jan-2019 merger and demerger; not cleanly comparable with FY18.',
  'pat@FY19': 'First year after the restructuring; not cleanly comparable.',
  'pat@FY20': '−23%: depreciation up (leases on the balance sheet from FY20, Ind AS 116) and other income down (Rs43 cr vs Rs100 cr).',
  'pat@FY21': '+43%: EBITDA margin +3.0 pts to 14.9% on revenue +8%.',
  'sales@FY22': '+16%: post-COVID IT spending boom; US$555 m.',
  'sales@FY23': '+16% in rupees: US$595 m (+7.2%; CC +9.1%, +11.5% ex Invacare) and a weaker rupee.',
  'ebitdaMargin@FY24': '15.8%: FY23 base was after the Invacare provision; +1.8 pts on FY23\'s 14.0% before it.',
  'pat@FY25': '−17%: EBITDA margin −2.9 pts to 13.0%; tax rate 25.8%.',
  'sales@FY18': 'Screener shows the FY18 line restated after the 2019 restructuring; FY15-FY17 are old KPIT Technologies (IT and engineering together) and not comparable.',
  'sales@FY20': '+29%: first full year of the merged Birlasoft (merger effective Jan-2019).',
  'ebitdaMargin@FY21': '14.9% (+3.0 pts): COVID cost cuts, exit from low-margin accounts.',
  'pat@FY22': 'Revenue +16%, EBITDA margin 15.5%.',
  'ebitdaMargin@FY23': `10.9%: after the Rs${n0(FY23.invacareProvisionCr)} cr Invacare provision (Q3FY23); 14.0% before it.`,
  'pat@FY23': `Rs332 cr reported; Rs${n0(FY23.patPreProvCr)} cr before the Invacare provision.`,
  'pat@FY24': 'No Invacare provision; revenue +10%, EBITDA margin 15.8%; the peak year.',
  'ebitdaMargin@FY25': '13.0% (−2.9 pts): investments, low-margin infrastructure resale and furloughs; revenue flat in CC.',
  'sales@FY26': `−1.2% in rupees (CC ${FY26.ccGrowthPct}%): manufacturing and ERP shrink, a MedTech client stumbles, low-margin work dropped; rupee weaker.`,
  'ebitdaMargin@FY26': '16.3% (+3.3 pts): less resale, lower subcontracting and overheads, weaker rupee; Q4 also had ~170bp of one-offs.',
  'otherIncome@FY26': 'Rs24 cr = other income Rs64.8 cr less the Rs40.7 cr Labour Codes charge (Screener netting); FX losses of Rs64.7 cr on hedges.',
  'pat@FY26': `Rs518 cr reported (tax 34.4% incl. a one-time US provision); Rs${n0(FY26.adjPatCr)} cr adjusted.`,
  'otherIncome@Q3FY26': 'Includes the Rs40.7 cr Labour Codes charge (Screener netting).',
  'sales@Q1FY27': `US$${Q1.usdRevM} m, +${Q1.ccQoqPct}% QoQ CC (${Q1.ccYoyPct}% YoY); rupee 95.0 per US$.`,
  'sales@FY27E': `GAM: US$ ${sg(usdGrowth[0])} (Mfg −4.5%, BFSI +3.7%, E&U −0.9%, LSS −4.5%), rupee 95.5 vs 88.9.`,
  'ebitdaMargin@FY27E': 'GAM: Q1 16.1%; wage hike in Q2 and sales hiring, partly offset by the rupee.',
  'pat@FY27E': `GAM: ${sg((F.pat[0] / FY26.adjPatCr - 1) * 100)} on FY26 adjusted (taxed at 21.7%), ${sg((F.pat[0] / FY26.patCr - 1) * 100)} on reported; we tax at ${AS.taxRate[0]}%.`,
  'otherIncome@FY27E': `GAM: 5% on opening net cash + Rs10.5 cr other items − Rs20 cr FX losses.`,
};
module.exports = { risks, glossary, statementNotes };
