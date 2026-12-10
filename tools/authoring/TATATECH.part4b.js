// TATATECH report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./TATATECH.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, pc1, price, eps, epsSep28, peMult, HB, FW, OWN, SENSV, rating, buyBelow, sellAbove, usdGrowth, EPS26ADJ, Q1, FY26, RP, AS, PL, medTp, MULT } = X;
const t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t, plAt = Math.round(26 * eps[1] / 10) * 10;
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a recovering business at a price that assumes the recovery continues; ${rating} at ${n1(price / eps[1])}x FY28E`,
  blocks: [
    { callout: `**What you are buying:** the Tata group's engineering-services company: US$${n0(FY26.usdRevM)} m of revenue, ~${RP.fy26.sharePct}% of it from Tata Motors and JLR, net cash, a 70%+ payout and ~20% ROE in our forecasts. Growth has restarted (Q1FY27 +${Q1.ccYoyPct}% YoY CC, with ES-Tec and new OEM programs) and margins are recovering (${Q1.ebitdaPct}% vs 14.1% at the low).` },
    { callout: `**What you are paying:** ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(price / epsSep28)}x Sep-28E) for ~${n1(X.epsCagrFwd)}% a year EPS growth to FY29E, most of it in FY27E. Since mid-2024 the nine IT peers have de-rated ${Math.abs(FW.pe).toFixed(1)}% against their own medians; Tata Technologies' trailing multiple has not (${pc1(OWN.move)}). The rule gives ${peMult}x, about where its multiple would be had it de-rated with the sector.` },
    { callout: `**Where we differ from the street:** not much on direction. Most brokers rate it Sell with a median target of ₹${n0(medTp)}; PL's 26x FY28E on our EPS gives ₹${n0(plAt)}. Our target is close to PL's and above the other Sell targets because our FY29E EPS adds a year of growth. The Buy case (ICICI Securities, Axis Capital, unverified) rests on margin recovery to 18%+ and sustained ~15% growth; that is our bull case at {{scen.bull.tp|inr}}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA margin back to 18% by Q4FY27 as set in May, with services gross margin above 32%', 'Medium', 'Quarterly margin through the Q2 wage hike'],
      ['Non-anchor growth sustains: Tenneco, the Japanese OEM and aerospace together add US$40-50 m a year', 'Medium', 'Anchor share of Services falling below 45%'],
      ['BMW JV keeps doubling profit; more software-led programs', 'Medium', 'JV share of profit; embedded growth'],
      ['A large multi-year deal outside the Tata group (US$100 m+)', 'Low-medium', 'Deal announcements'],
      ['A price fall to below ~₹' + n0(buyBelow), '–', `BUY level on our target`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['JLR or Tata Motors cut engineering budgets (US tariffs, EV delays, a repeat cyber event)', 'Medium', 'Services flat; bear case {{scen.bear.tp|inr}}'],
      ['German restructuring hits ES-Tec harder than expected; goodwill at risk', 'Medium', 'Inorganic growth below ~US$40 m; impairment of ₹407 cr goodwill'],
      ['Margins stall at ~16%', 'Medium', `Each 1 pt of margin is ~₹${n1(ptPat / F.shares)} of FY28E EPS`],
      ['Rupee strengthens', 'Low', 'Revenue and margin down; FX gains reverse'],
      ['More related-party lending to the parent', 'Medium', 'Governance discount; cash not returned'],
      ['The IT sector de-rates further, or the stock catches up with the sector\'s de-rating faster', 'Medium', `At ${MULT.pe.bear}x Sep-28E the stock is worth ~₹${n0(Math.round(MULT.pe.bear * epsSep28 / 10) * 10)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a SELL above ~₹${n0(sellAbove)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a BUY below ~₹${n0(buyBelow)}; it closed at ₹${n0(price)} on 30-Sep-2026.`,
      `**Biggest swing factor: the multiple.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share. The rule's ${peMult}x assumes the stock should have de-rated with the IT sector; if the market keeps paying its own ~${n1(HB.med)}x, the target would be ~₹${n0(SENSV[7].v)}.`,
      '**What would change our mind:** two quarters of margin expansion through the wage hike with non-anchor growth above 30% YoY would make the earnings case strong enough to revisit; a cut in JLR\'s engineering budget or a larger parent ICD would harden the SELL.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'USD revenue, Q1FY27', v: `US$${Q1.usdRevM} m`, d: `+${Q1.ccYoyPct}% YoY CC; FY26 +${FY26.usdGrowthPct}%` },
      { k: 'EBITDA margin, Q1FY27', v: `${Q1.ebitdaPct}%`, d: '18.1% in FY25; 18% exit target not repeated' },
      { k: 'Tata group share of revenue', v: `~${RP.fy26.sharePct}%`, d: `JLR ₹${n0(RP.fy26.jlrCr)} cr in FY26` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(price / epsSep28)}x`, d: `rule ${peMult}x; own median ${n1(HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['ER&D (engineering research and development) services', 'Outsourced product engineering: design, embedded software, testing and validation, paid from clients\' R&D budgets.'],
      ['Services / Technology Solutions (TS)', 'Tata Technologies\' two segments: engineering services; and software resale plus education.'],
      ['Anchor clients', 'Tata Motors (passenger and commercial vehicles) and Jaguar Land Rover, the Tata group companies that account for about half of Services.'],
      ['Software-defined vehicle (SDV)', 'A vehicle whose features are mainly controlled and updated by software rather than fixed hardware.'],
      ['ES-Tec', 'German engineering firm (Wolfsburg) bought in Nov-2025; consolidated from Dec-2025.'],
      ['BMW TechWorks India', '50:50 joint venture with BMW for automotive software and business IT; Tata Technologies books its share of profit and an option deferral income.'],
      ['PLM', 'Product lifecycle management: software that manages a product\'s design data from concept to factory (Siemens Teamcenter, Dassault, PTC).'],
      ['ICD', 'Inter-corporate deposit: a short-term loan to another company; here mainly to the parent, Tata Motors Passenger Vehicles.'],
      ['Constant currency (CC) growth', 'Revenue growth with exchange rates held at last year\'s levels.'],
      ['Exceptional items', 'One-off charges shown separately: in FY26, the Labour Codes provision and ES-Tec acquisition costs.'],
      ['EBITDA / EBIT margin', 'Operating profit before / after depreciation and amortisation, as % of revenue (Screener basis excludes the JV share; the company\'s EBIT includes it).'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own median over the same window to the as-of date; applied to the company\'s own median (PLAYBOOK 7c).'],
      ['DCF / cost of equity', 'Discounted cash-flow valuation; the cost of equity (12.5% here) is the return investors require.'],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'sales@FY21': 'COVID year: auto programs paused; revenue -17%.',
  'sales@FY22': '+48%: rebound plus EV programs for Tata Motors and JLR; education and software resale recover.',
  'sales@FY23': '+25%: VinFast full-vehicle program at its peak.',
  'sales@FY24': '+16%: VinFast and anchor EV programs still running; education and software resale grew.',
  'sales@FY25': '+1%: VinFast program completed; anchor spending lower.',
  'ebitdaMargin@FY22': '18.3% (+209bp): operating leverage on the post-COVID rebound.',
  'pat@FY20': '-29%: lower margin, and depreciation and interest up with lease accounting (Ind AS 116) from FY20.',
  'pat@FY22': '+83%: revenue +48% on the rebound, EBITDA margin 18.3%.',
  'pat@FY23': '+43%: revenue +25% (VinFast at its peak) and higher other income.',
  'sales@Q4FY26': '+22% YoY: first full quarter of ES-Tec, JLR back to its pre-attack run-rate, rupee weaker; +12.4% QoQ CC as guided in January.',
  'sales@FY26': `+6.5%: USD +${FY26.usdGrowthPct}% (CC +${FY26.ccGrowthPct}%); ES-Tec from Dec-2025 (Rs112.5 cr); JLR cyber attack in Q3.`,
  'ebitdaMargin@FY26': '15.5% (18.1% FY25): lower services utilisation, JLR stoppage, own cyber-incident costs, ES-Tec.',
  'otherIncome@FY26': 'Rs91 cr = other income Rs174.6 cr + JV share Rs24.0 cr - exceptional items Rs107.7 cr (Screener netting).',
  'pat@FY26': 'Rs547 cr reported; Rs633 cr before the Labour Codes and ES-Tec charges.',
  'otherIncome@Q3FY26': 'Includes the Rs164 cr exceptional charge (Labour Codes Rs140 cr, ES-Tec costs Rs24 cr).',
  'otherIncome@Q4FY26': 'Includes the Rs56 cr reversal of part of the Labour Codes provision.',
  'sales@Q1FY27': `+34% YoY in rupees: ES-Tec, non-anchor auto +${Q1.autoNonAnchorYoyPct}%, rupee weaker; +${Q1.ccYoyPct}% CC.`,
  'sales@FY27E': `GAM: USD +${n1(usdGrowth[0])}% (Services +18% incl. ~5.5 pts ES-Tec, TS +12%), rupee +7.5% (95.45 vs 88.83).`,
  'ebitdaMargin@FY27E': 'GAM: Q2-Q4 at ~16.4%, 17.0%, 17.5%; no 18% exit assumed.',
  'pat@FY27E': `GAM: +${n1((F.pat[0] / FY26.patPreExcCr - 1) * 100)}% on FY26 before one-offs.`,
  'otherIncome@FY27E': 'GAM: treasury yield 4% on net cash, borrowing add-back, BMW JV share Rs42 cr, deferral Rs33 cr, FX Rs20 cr, other Rs12 cr.',
};
module.exports = { risks, glossary, statementNotes };
