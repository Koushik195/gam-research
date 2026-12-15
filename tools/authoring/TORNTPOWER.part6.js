// Torrent Power report, part 6: honest summary and risks, glossary, statement notes.
const X = require('./TORNTPOWER.ctx');
const { F, n0, n1, price, rating, OWN, MULT, medTp, fwdPe, SENS, nd, ndEb, gen, X: MX } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a very good utility whose next three years are a construction bill; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** India\'s best private distribution business (losses 0.5-3.4% in rich industrial cities, regulated returns up to 15.5%, franchises that turned state utilities\' worst areas round), a captive buyer for its own plants, Nabha\'s contracted ~₹1,000 cr of EBITDA, and a contracted pipeline of renewables, pumped storage and coal that can roughly double EBITDA by the early 2030s.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(MX.fwdEvNow)}x our FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS, at the stock's own forward EV/EBITDA median since 2021 (${n1(OWN.med)}x). That would be fair if the business stood still; it does not. Net debt goes to ₹${n0(nd[2])} cr (${n1(ndEb[2])}x EBITDA) by FY29E and EPS stays near ₹${n1(F.eps[1])} until Raigad and Anuppur earn. The street (median ₹${n0(medTp)}) pays for the plan today. Our ${MULT.base}x gives {{dcf.tp|inr}}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Renewables delivered on guidance', 'Medium', '~800 MW in H2FY27, 1.4-1.6 GW in FY28; each extra 1 GWp in service adds ~₹460 cr of EBITDA'],
      ['Bhiwandi renewed on similar terms', 'Medium-high', 'MSEDCL decision before Jan-2027'],
      ['Cheap LNG returns', 'Medium', 'Spot LNG back to US$6-8; JERA/BP cargoes from 2027; gas PLF above 30%'],
      ['Equity raised at or above the price', 'Medium', 'A QIP would cut leverage without hurting per-share value at today\'s price'],
      ['The post-re-rating multiple holds', '–', `${SENS[2].mult}x (median since Apr-2024 × peers' move) would give ₹${n0(SENS[2].tp)}; we follow the five-year rule`],
      ['A lower entry price', '–', `BUY below ₹${n0(X.buyBelow)} on our current target`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Bhiwandi not renewed', 'Low-medium', '~3,740 MU and, we estimate, ₹600-800 cr of EBITDA (not disclosed) from FY28: our bear case'],
      ['Construction delays or overruns', 'Medium', 'Raigad (SCOD Oct-2028) and Anuppur (₹23,000 cr) are the largest projects Torrent has built; delays add interest and push EBITDA out'],
      ['Leverage and funding cost', 'Medium', `Net debt ${ndEb.map(n1).join('x / ')}x EBITDA on our numbers; AA+ ratings depend on the regulated cash flows`],
      ['Expensive LNG for longer', 'Medium', `Existing-fleet PBDIT at Q1FY27 levels (~₹1,000 cr a year vs our ₹${gen.map(g => n0(g.exEb)).join(' / ')} cr)`],
      ['Regulatory', 'Low-medium', 'Lower allowed returns, slower true-ups (₹2,348 cr regulatory gap), Dholera/MBSIR licence appeals, open access and rooftop solar taking large customers'],
      ['Counterparties', 'Low-medium', 'PSPCL (Nabha) and MSEDCL (Raigad, Bhiwandi) are state utilities with mixed payment records'],
    ], source: 'GAM Research; AR FY26; Q1FY27 presentation' } },
    { callout: `**Bottom line:** we like the business more than the stock. Our ${rating} is a call on price and timing, not on the company: at the multiple the stock has earned over five years, after deducting the debt that pays for projects which earn from FY30, the shares are worth {{dcf.tp|inr}}. The biggest swing in our own numbers is the multiple window (${MULT.base}x vs ${SENS[2].mult}x after the re-rating); the biggest business swing is Bhiwandi.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Licensed distribution', 'A regulated monopoly-like right to supply power in an area; the regulator sets tariffs to recover costs plus a return on equity'],
      ['Distribution franchise', 'A contract to run a state utility\'s area: the franchisee buys power at an agreed input rate and keeps what it collects above that'],
      ['T&D / AT&C loss', 'Power lost in the network (technical and theft) / aggregate technical and commercial loss, which also counts unpaid bills'],
      ['GERC / MYT', 'Gujarat Electricity Regulatory Commission / multi-year tariff regulations (control period FY26-FY30)'],
      ['Regulatory gap / deferral', 'Costs the regulator has allowed but not yet put into tariffs; booked as an asset and recovered later with carrying cost'],
      ['PLF / PAF', 'Plant load factor (output vs capacity) / plant availability factor (hours the plant could run)'],
      ['RLNG', 'Regasified liquefied natural gas; Torrent resells LNG cargoes when burning them does not pay'],
      ['PSP / ESFA', 'Pumped storage project / energy storage facility agreement (Raigad: 2,000 MW/16,000 MWh with MSEDCL for 40 years)'],
      ['FDRE', 'Firm and dispatchable renewable energy: solar/wind with storage to supply at fixed hours'],
      ['PBDIT / EBITDA', 'Profit before depreciation, interest and tax (segment results include other income) / the same before other income'],
      ['SOTP', 'Sum of the parts: each business valued separately, less net debt'],
      ['Sep-28E', '½ FY28E + ½ FY29E: the year ending 30-Sep-2028, the basis for a 12-month target set on 30-Sep-2026'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY16': 'Revenue +13%, margin 20% → 26%; before our detailed FY19-FY26 review, cause not analysed.',
  'ebitdaMargin@FY16': 'See EBITDA FY16.',
  'pat@FY16': 'From a low FY15 (₹360 cr) as EBITDA rose ~₹900 cr; tax 51% of PBT.',
  'pat@FY17': 'Revenue −15%, EBITDA −18%, other income roughly halved.',
  'ebitda@FY18': 'Revenue +16%; margin 25% → 27%.',
  'pat@FY18': 'EBITDA +₹676 cr and finance cost −₹210 cr.',
  'ebitdaMargin@FY22': 'Costs rose faster than revenue (revenue +17%, EBITDA +4%).',
  'ebitda@FY23': 'DNH&DD from Apr-2022 and LNG resold at FY23\'s high prices.',
  'ebitdaMargin@FY23': 'Diluted by low-margin DNH&DD and RLNG revenue.',
  'pat@FY23': 'FY22 carried the ₹928 cr DGEN impairment; FY23 added DNH&DD and RLNG.',
  'otherIncome@FY20': 'Net of the first DGEN impairment.',
  'pat@FY22': 'DGEN impairment ₹928 cr after tax; ₹1,382 cr before it.',
  'otherIncome@FY22': 'Net of the DGEN impairment (Screener nets it into other income).',
  'sales@FY23': 'DNH&DD from Apr-2022; RLNG sales ₹3,069 cr.',
  'pat@FY25': 'Includes the one-time ₹637 cr deferred-tax reversal; ₹2,351 cr before it.',
  'capex@FY26': 'RE ₹6,010 cr of ₹8,681 cr (segment note).',
  'sales@FY27E': 'GAM: Nabha from 25-Jun-2026 (₹3,682 cr); gas weak in H1.',
  'capex@FY27E': 'GAM: ₹12,500 cr + Nabha EV ₹6,889 cr.',
  'ebitda@FY29E': 'GAM: ~3.8 GWp RE commissioned FY27-29E; no Raigad or Anuppur.',
};

module.exports = { risks, glossary, statementNotes };
