// KPITTECH report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./KPITTECH.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, pc1, price, eps, epsSep28, peMult, HB, F5, OWN, SENSV, rating, buyBelow, sellAbove, usdGrowth, EPS26ADJ, Q1, FY26, FY25, AS, medTp, streetMult, streetAtOurs } = X;
const t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t, pmkt = price / epsSep28;
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a specialist caught in Europe's car crisis, priced for a slow recovery; ${rating} on the house rule, with the flag that the rule's history was written in a boom`,
  blocks: [
    { callout: `**What you are buying:** the largest listed pure-play automotive software house in India (US$${n1(FY26.usdM)} m revenue in FY26), with long OEM relationships (Honda "2030 and beyond", per management; BMW ~12% of revenue, per JPMorgan), 31-33% ROE in FY24-25, and ₹${n0(FY26.cfoCr)} cr of operating cash in FY26. What went wrong is mostly outside its control (European and Japanese carmakers cutting R&D, Honda cancelling its EV platforms) but its concentration (two clients 31.7% of revenue) made it hurt more.` },
    { callout: `**What you are paying:** ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(pmkt)}x Sep-28E). Our FY28E EPS (₹${n1(eps[1])}) only gets back to the FY25 level before one-offs (₹${n1(FY25.epsPreExc)}). The stock is ~73% below its Jul-2024 high and back where it traded in mid-2022.` },
    { callout: `**Where we differ from the street:** our earnings are ~10% below the street's for FY28E; our multiple is higher. The street applies ${streetMult}x FY28E (₹${n0(streetAtOurs)} on our EPS, median target ₹${n0(medTp)}); the rule applies ${peMult}x Sep-28E because KPIT has de-rated ${n1(Math.abs(OWN.move))}% against its own five-year median while the IT sector is ${n1(Math.abs(F5.pe))}% below. If the market's view that KPIT is now an ordinary ~20x ER&D firm is right, the fair value is ~₹${n0(SENSV[4].v)}-${n0(SENSV[3].v)}, still above the price.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Q2FY27 at the bottom: revenue flat QoQ and margin up from 17.2%', 'Medium', 'Q2 results in October; Europe and JKC revenue'],
      ['Q4FY27 returns to QoQ growth of ~3% as promised', 'Medium', 'TCV conversion; new PV OEMs (Korea, Europe, US, Japan) ramping'],
      ['Qorix wins production programmes and its losses stop', 'Low-medium', 'Share of JV loss (₹14 cr in Q1FY27)'],
      ['Trucks and off-highway keep growing double digit (Caresoft, seven new off-highway OEMs)', 'Medium-high', 'CV revenue (19% of Q1FY27)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A third leg down at the top two clients (BMW profit warning in Jun-2026; Japanese programme cancelled)', 'Medium', `Two clients are 31.7% of revenue; bear case {{scen.bear.tp|inr}}`],
      ['European OEMs push through 30-40% price cuts, or AI shrinks billable hours', 'Medium-high', `Each 1 pt of EBITDA margin is ~₹${n1(ptPat / F.shares)} of FY28E EPS (~₹${n0(ptPat / F.shares * peMult)} a share at ${peMult}x)`],
      ['The multiple never recovers: the market keeps ~20x', 'Medium-high', `At ${streetMult}x FY28E the stock is worth ~₹${n0(streetAtOurs)}`],
      ['Rupee strengthens or the euro weakens (EUR 38% of billing)', 'Low-medium', 'Revenue and the FX loss line (₹88 cr in FY26)'],
      ['More acquisitions with earn-outs and losses (~US$400 m of strategic investments so far, per management)', 'Medium', 'Goodwill already ₹2,800 cr; FY26 amortisation ₹132 cr'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factor: the multiple.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share. The rule's ${peMult}x comes from a ${n1(HB.med)}x five-year median that includes the FY24-26 boom (41-65x); the flagged post-break row (${SENSV[3].m}x) gives ₹${n0(SENSV[3].v)}.`,
      '**What would change our mind:** Q2 and Q3FY27 with no margin recovery, or a new programme cut at a top-two client, would push FY28E EPS toward the bear case and the stock would no longer be cheap at 20x.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: `${pc1(Q1.ccQoQPct)} QoQ CC`, d: `USD ${pc1(Q1.usdYoYPct)} YoY` },
      { k: 'EBITDA margin, Q1FY27', v: `${Q1.ebitdaCoPct}%`, d: 'FY27 guide was 20.5-21.2%' },
      { k: 'Two largest clients', v: `${FY26.twoClientsPct}%`, d: 'of FY26 revenue' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(pmkt)}x`, d: `rule ${peMult}x; post-break ${SENSV[3].m}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['ER&D (engineering research and development) services', 'Outsourced product engineering: design, embedded software, testing and validation, paid from clients\' R&D budgets.'],
      ['Software-defined vehicle (SDV)', 'A vehicle whose features are mainly controlled and updated by software running on a few central computers.'],
      ['Middleware / AUTOSAR', 'The software layer between a car\'s hardware and its applications; AUTOSAR is the industry standard for it. Qorix is KPIT\'s middleware company with ZF.'],
      ['OEM / Tier-1', 'Original equipment manufacturer (the carmaker or truck maker) / a direct supplier of systems to OEMs.'],
      ['PV / CV', 'Passenger vehicles (cars) / commercial vehicles (trucks, buses, off-highway machines such as tractors and construction equipment).'],
      ['T-21 / strategic clients', 'KPIT\'s 21 largest, deepest client relationships; ~87% of revenue.'],
      ['TCV', 'Total contract value of deals signed in a period.'],
      ['JKC / SIMA', 'Japan, Korea, China / South-East Asia, India, Middle East, Africa (KPIT\'s regions from Q1FY27).'],
      ['Constant currency (CC) growth', 'Revenue growth with exchange rates held at last year\'s levels.'],
      ['Equity-accounted JV loss', 'KPIT\'s share of Qorix\'s loss; Screener deducts it inside operating profit, the company shows it below EBITDA.'],
      ['Exceptional item / one-offs', 'The ₹59.7 cr Labour Codes charge (Q3FY26); we also strip acquisition-accounting gains (FY26) and the FY25 insurance and Qorix gains from EPS for the valuation history.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward year at the target date.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own five-year median to the as-of date; applied to the company\'s own median.'],
      ['Regime break', 'A lasting change in the multiple the market pays, so that an older history may not describe the future; flagged here as a sensitivity.'],
      ['DCF / cost of equity', 'Discounted cash-flow valuation; the cost of equity (12.5% here) is the return investors require.'],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'sales@FY20': 'First full year after the Jan-2019 demerger from Birlasoft (FY19 shows only the post-demerger months).',
  'sales@FY21': '−5.6%: Covid; carmakers froze programmes in H1.',
  'sales@FY22': '+19.5%: electric and software-defined vehicle programmes restart; PathPartner acquired.',
  'sales@FY23': '+38%: Technica (Germany) acquired; SDV middleware and powertrain programmes ramp.',
  'sales@FY24': '+45%: the boom year: the large Honda programme and European SDV work ramp.',
  'pat@FY24': '+55%: revenue +45% at a 20% EBITDA margin.',
  'sales@FY25': '+20% (CC +18.7%): growth slows through the year as European OEMs cut.',
  'otherIncome@FY25': 'Rs170 cr: includes one-offs: Rs47.1 cr gain when Qorix became a JV, Rs45 cr insurance claim, Rs20.7 cr asset-sale gain.',
  'pat@FY25': 'Rs840 cr; ~Rs772 cr before the insurance and Qorix gains.',
  'sales@FY26': '+10.5% in rupees, ~3% CC; Caresoft (from 15-Aug-2025) added Rs237 cr; organic growth near zero.',
  'ebitdaMargin@FY26': '18.9% (Screener): company EBITDA 20.8% less FX loss Rs87.8 cr (1.4 pts) and Qorix JV loss Rs37.6 cr.',
  'otherIncome@FY26': 'Rs26 cr = other income Rs85.7 cr (incl. Rs30.1 cr N-Dream remeasurement and Rs16.5 cr earn-out gains) less the Rs59.7 cr Labour Codes charge.',
  'dep@FY26': '+34%: amortisation of acquired intangibles (Caresoft, N-Dream; intangibles Rs132 cr in FY26) and right-of-use depreciation (Rs107 cr).',
  'ebitdaMargin@FY21': '+1.6 pts with revenue −5.6%: non-staff costs fell from ~20.5% to ~18.9% of revenue in the Covid year (Screener basis); staff costs ~66%.',
  'ebitdaMargin@FY22': '+3.0 pts: revenue +19% with non-staff costs down to ~16% of revenue (Screener basis); staff costs ~66%.',
  'ebitdaMargin@FY24': '+1.5 pts: scale on +45% revenue; staff costs down to ~64% of revenue.',
  'pat@FY20': 'FY19 covers only Jan-Mar 2019 (after the demerger), so +169% compares a full year with a part year.',
  'pat@FY22': '+88%: revenue +19% and EBITDA margin +3 pts.',
  'pat@FY23': '+40%: revenue +38% (Technica from FY23) at a slightly higher margin.',
  'sales@Q2FY25': '+23% YoY (USD +19%): the last strong quarters of the boom (CC +4.7% QoQ).',
  'sales@Q3FY25': '+18% YoY (USD +18%); CC growth slows to +2.0% QoQ.',
  'sales@Q4FY25': '+16% YoY (USD +11.5%); a weaker rupee adds to rupee growth.',
  'sales@Q1FY26': '+13% YoY (USD +7.8%) even as CC fell 3.2% QoQ; the weaker rupee adds the rest.',
  'sales@Q4FY26': '+12% YoY (USD +4.3%): Caresoft (from Aug-2025) and a weaker rupee; organic growth near zero.',
  'pat@FY26': `Rs637 cr reported; ~Rs650 cr before the Labour Codes charge and the acquisition gains (EPS Rs${n1(EPS26ADJ)}).`,
  'otherIncome@Q3FY26': 'Includes the Rs59.7 cr Labour Codes charge (exceptional) and the Rs30.1 cr N-Dream remeasurement gain.',
  'sales@Q1FY27': `−2.1% QoQ (−3.6% CC): a European programme slipped and a Japanese one was cancelled; CV −12% on a Q4 licence deal.`,
  'opm@Q1FY27': 'Screener 15%: company EBITDA 17.2% less FX loss Rs16.3 cr and Qorix loss Rs14.0 cr; wage hikes deferred.',
  'pat@Q1FY27': 'Rs117 cr attributable (Rs116 cr before minorities), −32% YoY.',
  'sales@FY27E': `GAM: USD ${pc1(usdGrowth[0])} (PV −4.7%, CV +9.1%), rupee +7.1% (95.4 vs 89.06).`,
  'ebitdaMargin@FY27E': 'GAM: company basis ~18% (Q1 17.2%, ~19.3% by Q4) less ~1.2 pts FX and Qorix.',
  'pat@FY27E': `GAM: ${pc1((F.pat[0] / 650.16 - 1) * 100)} on FY26 before one-offs.`,
  'otherIncome@FY27E': 'GAM: no treasury yield (opening net treasury −Rs181 cr after acquisition payables) + cash interest Rs16 cr + misc Rs14 cr.',
  'pat@FY28E': `GAM: ${pc1((F.pat[1] / F.pat[0] - 1) * 100)}: revenue +9%, margin +2 pts, lower interest.`,
};
module.exports = { risks, glossary, statementNotes };
