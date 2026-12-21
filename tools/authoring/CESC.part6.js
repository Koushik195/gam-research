// CESC report, part 6: honest summary and risks, glossary, statement notes.
const X = require('./CESC.ctx');
const { F, n0, n1, n2, price, rating, MULT, HPB, medTp, fwdPb, trailPb, fwdPe, SENS, nd, ndEb, reSep, coreSep, shares, buyBelow, RS } = X;
const sr = re => SENS.find(s => re.test(s[0]))?.[2] || 0;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a safe licence, a big renewables bet, and a price that already pays for the bet: ${rating}`,
  blocks: [
    { callout: `**What you are buying:** the Kolkata licence (sole supplier in 567 sq km to Sep-2038, losses ~2 points below the regulator's norm, a regulated return on equity), Haldia's regulated PPA, Dhariwal's better contracts, Noida and Chandigarh, and a renewables arm that is supposed to grow from 435 MWp to 4.8 GWp contracted. It is a well-run utility with a steady dividend record and a 52% promoter with no pledged shares.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n2(fwdPb)}x FY28E book and ${n2(trailPb)}x Mar-26 book (own median since Apr-2021: ${n2(HPB.med)}x), and ${n1(fwdPe)}x FY28E EPS. The regulated businesses earn on book, but over FY27-29E CESC will spend ~₹${n0(RS.capex.reduce((s, x) => s + x, 0) + 4859)} cr on renewables (incl. ReNew's ₹4,859 cr), mostly borrowed, much of which earns only from FY28-FY30. At our multiples the licensed and thermal businesses are worth ~₹${n0(MULT.pb.base * coreSep / shares)} a share and the renewables, after their debt, ~₹${n0((X.reEq) / shares)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Renewables delivered on time and on budget', 'Medium', `The Kolkata hybrid in FY27, the Noida hybrid in FY28, REMCL and SECI wind in FY29; each turn of EV/EBITDA on our Sep-28E renewables EBITDA is ~₹${n0(reSep / shares)} a share`],
      ['Regulatory assets turned into cash', 'Medium', 'WBERC true-ups (the last, in Jun-2026, covered FY22) and the Supreme Court\'s three-year clearance; cash in would cut debt, not add to book'],
      ['The post-re-rating P/B holds', '–', `${n2(X.HPB_RR.med)}x since Jan-2024 × the peers' same-window move gives ₹${n0(sr(/after the re-rating/))}: still below the price. The rule as written uses five years; we flag the break (1-Dec decision)`],
      ['The street\'s renewables multiples', 'Low-medium', `At HDFC Securities' 13x our target would be ₹${n0(sr(/HDFC/))}; at PL's 10x ₹${n0(sr(/Prabhudas/))}`],
      ['An external investor in Purvah at a premium to book', 'Medium', 'CARE expects a fresh equity raise at Purvah by FY28-end; a price above book would show the renewables are worth more than we assume'],
      ['A lower entry price', '–', `BUY below ₹${n0(buyBelow)} on our current target`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Construction delays or overruns', 'Medium', 'The SECI 300 MW solar + storage already slipped from FY29 to FY30 between the Aug and Sep decks; each year of delay keeps the debt and moves the EBITDA out'],
      ['Leverage', 'Medium', `Net debt ₹${nd.map(n0).join(' / ')} cr at Mar-27E/28E/29E (${ndEb.map(n1).join('x / ')}x Screener EBITDA) on our numbers vs ₹15,945 cr at Mar-26; CARE's AA/Stable relies on the regulated cash flows`],
      ['Regulation', 'Medium', 'WBERC\'s FY21 performance review "deviated from past practices" (under appeal); the tariff order for the subsidiary that sells power to CESC (Haldia, we infer) for FY19-FY26 is at APTEL; slower true-ups or lower allowed returns hit Kolkata directly'],
      ['Regulatory income falls faster', 'Medium', 'Standalone regulatory income ₹1,496 / 1,135 / 535 cr in FY24-26 and ₹22 cr in Q1FY27; we assume ₹200 / 180 / 160 cr'],
      ['Dhariwal re-pricing', 'Medium', 'The sources disagree on when the better tariff started; if it ends in Mar-2027, each ₹1/unit on 225 MW is ~₹160 cr of EBITDA a year'],
      ['Licences and franchises', 'Low-medium', 'Noida\'s licence runs to Jun-2029; Malegaon still loses ~₹100 cr a year at 36% losses'],
      ['Group transactions', 'Low-medium', 'Loans to Purvah approved up to ₹900 cr "in which one or more director(s) … may be interested"; a group company (RPSG Solvanta) makes modules; Purvah\'s 3.86% outside holder is not named'],
    ], source: 'GAM Research; AR FY26; CARE (12-Aug-2026); Q1FY27 and Sep-2026 presentations' } },
    { callout: `**Bottom line:** we like the licence more than the stock. Our ${rating} is a call on price: at the multiples CESC has earned since 2021, after charging the renewables for their debt, the shares are worth ~₹${n0(X.V.tp)}. The street (median ₹${n0(medTp)}) pays 1.5-2.7x for regulated equity and 8.5-13x for renewables EBITDA that is still being built. The stock fell ~20% between mid-August and 30-Sep-2026 without a company announcement we could find to explain it; we do not read the fall as a reason to buy.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Licensed distribution', 'The legal right to supply power in an area; the regulator sets tariffs to recover costs plus a return on equity'],
      ['Distribution franchise', 'A contract to run a state utility\'s area: the franchisee buys power at an agreed input rate and keeps what it collects above that'],
      ['T&D / AT&C loss', 'Power lost in the network (technical and theft) / aggregate technical and commercial loss, which also counts unpaid bills'],
      ['WBERC / APR / true-up', 'West Bengal Electricity Regulatory Commission / annual performance review / the later order that settles a year\'s actual costs against the tariff'],
      ['Regulatory assets (deferral balances)', 'Costs the regulator has allowed but not yet put into tariffs, booked as an asset and recovered later; CESC carries them at present value'],
      ['Regulatory income', 'The year\'s change in regulatory assets, shown in the P&L; Screener puts it in other income'],
      ['FPPAS', 'Fuel and power purchase adjustment surcharge: a monthly charge that passes fuel and power-cost changes to consumers'],
      ['PLF / CUF', 'Plant load factor (thermal) / capacity utilisation factor (renewables): output as a share of the maximum'],
      ['RTC / hybrid / BESS', 'Round-the-clock renewable supply / solar + wind at one connection point / battery energy storage system'],
      ['MWp / MW', 'Solar panel (DC) capacity / contracted grid (AC) capacity; a 300 MW contract can need 435-685 MWp of panels'],
      ['SOTP', 'Sum of the parts: each business valued separately, less the debt that belongs to it'],
      ['Sep-28E', '½ FY28E + ½ FY29E: the year ending 30-Sep-2028, the basis for a 12-month target set on 30-Sep-2026'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY16': 'Before our detailed FY19-FY26 review. FY16 is the first full year of Haldia and Dhariwal (600 MW each, commissioned in 2014-15).',
  'ebitdaMargin@FY16': 'See EBITDA FY16.',
  'pat@FY16': 'From a low FY15 (₹199 cr) as Haldia and Dhariwal ran a full year; not analysed in detail.',
  'sales@FY17': 'Revenue −31%: most likely the separation of the non-power businesses (retail, BPO and other ventures) that CESC later demerged into separately listed companies; we have not checked the FY17 accounts, so FY16 and FY17 are not like-for-like.',
  'ebitdaMargin@FY17': 'See revenue FY17: lower-margin non-power revenue left the consolidated accounts.',
  'sales@FY18': 'Revenue +23%: not like-for-like with FY17 (see FY17); not analysed.',
  'ebitdaMargin@FY18': 'Margin −4 points; not analysed.',
  'ebitdaMargin@FY22': 'Fuel and power-purchase costs rose faster than tariffs; the shortfall is booked as regulatory income, which Screener shows in other income (₹665 cr → ₹1,013 cr).',
  'ebitda@FY23': 'Same mechanism at FY23\'s coal and power prices: EBITDA before regulatory income −25%, other income ₹1,584 cr. On the company\'s basis (incl. regulatory income) EBITDA was ₹3,734 cr.',
  'ebitdaMargin@FY23': 'See EBITDA FY23.',
  'dep@FY24': 'Standalone depreciation rose from ₹480 cr to ₹720 cr (Q4FY24 presentation) with capex of only ₹771 cr: a change in rates, not new assets; the presentation does not explain it.',
  'ebitda@FY25': 'Costs eased (margin 15% → 17%) and regulatory income fell (other income ₹2,000 cr → ₹1,619 cr); on the company\'s basis EBITDA rose 4% (₹4,134 → 4,312 cr). Chandigarh from 1-Feb-2025.',
  'ebitda@FY26': 'Dhariwal\'s new contracts (₹597 → 797 cr), Chandigarh\'s first full year and the FPPAS surcharge recovering costs in the tariff instead of via regulatory income (other income ₹1,619 → 1,255 cr); on the company\'s basis EBITDA +9% (₹4,312 → 4,707 cr).',
  'pat@FY26': '+13% (₹1,370 → 1,542 cr) despite a ₹576 cr discounting charge on regulatory assets inside regulatory income (₹62 cr in FY25).',
  'capex@FY26': 'Purvah invested ₹2,774 cr (AR note 41): the renewables build begins.',
  'ebitda@FY28E': `Renewables EBITDA rises from ₹${n0(RS.rows[0].eb)} cr to ₹${n0(RS.rows[1].eb)} cr in our build: the Kolkata hybrid and the ReNew SPVs for a full year, the Noida hybrid from Oct-2027.`,
  'ebitdaMargin@FY28E': 'See EBITDA FY28E: renewables earn ~88% EBITDA margins.',
};

module.exports = { risks, glossary, statementNotes };
