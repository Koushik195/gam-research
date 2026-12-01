// VBL report, part 7: risks & honest summary, glossary, statement notes (keys use the engine's labels: Dec19 = CY19,
// Q1FY27 = Apr-Jun 2026 = VBL's Q2CY26).
const X = require('./VBL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, n0, n1, n2, price, mv, X: MX, epsSep28, peMult, rating, buyBelow, sellAbove, medTp, Y25, Q2, fwdNow } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: own the franchise at a lower price, not at 40x CY27E',
  blocks: [
    { callout: `**What you are buying:** PepsiCo's dominant bottler in India (90%+ of its volume, licence to 2049) with a growing African business, 53 plants, ~4 mn outlets, net debt near zero and an AAA rating; a management team that has compounded volumes ~23% a year for five years.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our CY26E and ${n1(fwdNow)}x CY27E EPS, for EPS growth of ~${Math.round(X.epsCagrFwd)}% a year (CY25-28E), falling Indian realisation, ROCE down to ~20% and a capital budget moving to Africa. On the street's method and the house derivation the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): **${rating}**. The street (median ₹${n0(medTp)}) uses 40-45x; the FMCG sector itself trades 28% below its five-year medians.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule); HOLD between ₹${n0(buyBelow)} and ₹${n0(sellAbove)}`, 'Medium', 'Share price into the Q3 and Q4 results'],
      ['India realisation stops falling as Campa moves up the price ladder', 'Medium', 'Revenue per case each quarter; ₹10 pack sizes'],
      ['Twizza and Africa margins move towards India\'s (~26%)', 'Medium', 'International EBITDA margin (consolidated less standalone)'],
      ['FMCG sector re-rates towards its five-year medians', 'Low-Medium', 'Peer P/E vs medians (our multiple moves with it)'],
      ['Currency gains and incentives persist (upside to our EPS)', 'Medium', 'Other income note; grants in revenue'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another wet summer (three of the last four peak seasons were disrupted, per Emkay)', 'Medium', 'India volume growth in low single digits; EPS 10-15% below ours'],
      ['Price war with Campa and Coca-Cola\'s bottlers in the ₹10-20 bands', 'Medium', 'Realisation −3-5% a year; margins towards the 21% "guide"'],
      ['PET, sugar and freight inflation if crude stays high', 'Medium', 'Q3-Q4CY26 margins; Kotak flags Q4'],
      ['Africa: currencies, sugar taxes, integration of BevCo + Twizza', 'Medium', 'Translation losses instead of gains; lower International margins'],
      ['State incentives (₹776 cr in CY25 revenue) expire or are cut', 'Low-Medium', 'Up to ~15% of EBITDA over time'],
      ['Diversification: alcobev, non-Pepsi brands, more promoter-group deals', 'Medium', 'Lower returns on capital; governance discount'],
      ['De-rating of consumer stocks continues', 'Medium', `At ${MX.MULT.pe.bear}x Sep-28E (bear multiple) on our EPS the stock is worth ~₹${n0(MX.MULT.pe.bear * epsSep28)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn neutral below ~₹${n0(sellAbove)} and buyers below ~₹${n0(buyBelow)}** on today's numbers, or sooner if Indian realisation turns positive with volumes still double-digit.`,
      `**Biggest swing factors:** the summer (each 5 pp of India volume is ~₹${n2(F.sales[1] * 0.62 * 0.05 * 0.30 * 0.76 / F.shares)} of CY27E EPS at a ~30% incremental margin) and the multiple (each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'H1CY26 volume growth', v: '+18%', d: 'India +14.4%, International +30%' },
      { k: 'India realisation, Q2CY26', v: `${Q2.indiaRealisationGrowth}%`, d: 'beverages, per case; −4% in Q4CY25' },
      { k: 'CY25 forex gain', v: `₹${n0(Y25.otherIncomeNote.forexGain)} cr`, d: '65% of other income' },
      { k: 'ROCE', v: '29% → 20%', d: 'CY23 → CY25' },
      { k: 'Our multiple', v: `${peMult}x`, d: `vs 40-45x street; ${n1(MX.HPE.med)}x own median` },
    ] } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['Bottler / franchisee', 'A company licensed by a brand owner (PepsiCo) to make, bottle and sell its drinks in a territory; it buys concentrate from the brand owner'],
      ['Unit case', '24 bottles of 8 oz = 5.678 litres; how VBL reports volume. Bigger packs raise "volume" even at the same number of bottles'],
      ['Realisation per case', 'Net revenue (after excise and GST) divided by unit cases'],
      ['CSD / NCB', 'Carbonated soft drinks / non-carbonated beverages (juices, dairy, sports and energy drinks other than carbonated)'],
      ['VAD', 'Value-added dairy (flavoured milk, lassi-type drinks)'],
      ['EBA', 'Exclusive bottling appointment and trademark licence agreement with PepsiCo (India: to 30-Apr-2049)'],
      ['CY / Q2CY26', 'Calendar year (VBL\'s financial year, January-December) / the April-June 2026 quarter (engine label Q1FY27)'],
      ['Sep-28E EPS', 'Earnings for the 12 months Oct-2027 to Sep-2028 = ¼ CY27E + ¾ CY28E; what the market will look at on our 12-month target date'],
      ['Forward P/E', 'Price ÷ next full calendar year\'s EPS'],
      ['Sector move', 'How far a sector\'s P/E (or EV/EBITDA) at 30-Sep-2026 sits from its own five-year median; FMCG set: −28.3%'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (operating profit before other income)'],
      ['FCFF / DCF', 'Free cash flow to the firm / discounted cash flow valuation'],
      ['Common-control acquisition', 'Buying a business from a company with the same controlling shareholder; accounted by pooling, which restates past periods'],
      ['QIP', 'Qualified institutional placement: a share sale to institutions (VBL raised ₹7,500 cr in Nov-2024)'],
      ['ROCE / ROE', 'Return on capital employed / return on equity'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@Dec15': 'CY15 +36% on a small, pre-IPO base (₹2,502 cr in CY14); expansion years before the Nov-2016 listing (not reviewed in detail for this report).',
  'sales@Dec18': 'CY18 +28%: strong volume year before the 2019 South/West territory deal (not reviewed in detail).',
  'ebitdaMargin@Dec15': 'CY15-16 margin up from 15.5% to 21% as volumes filled the plants (pre-IPO history).',
  'ebitdaMargin@Dec16': 'CY15-16 margin up from 15.5% to 21% as volumes filled the plants (pre-IPO history).',
  'ebitdaMargin@Dec20': 'CY20 margin −167 bp: Covid lockdowns hit the April-June peak season (revenue −10%).',
  'pat@Dec15': 'CY15-19: profit was small against finance costs of ₹170-435 cr a year, so percentage swings are large; it turned meaningful only after deleveraging.',
  'pat@Dec16': 'CY16 −63%: finance cost of ₹435 cr (pre-IPO debt and its repayment) against PBT of ₹79 cr.',
  'pat@Dec17': 'CY17 +400% off the depressed CY16 base as finance cost halved after the IPO.',
  'pat@Dec18': 'CY18 +40%: volume growth and operating leverage.',
  'pat@Dec19': 'CY19 +60%: the new South/West territories.',
  'sales@Q2FY25': 'Jul-Sep 2024 (Q3CY24) +24%: first quarters with BevCo (South Africa) in the numbers.',
  'sales@Dec19':'CY19 +40%: PepsiCo\'s South and West India territories added during 2019, plus a strong summer.',
  'sales@Dec21': 'CY21 +37%: recovery from Covid (CY20 −10%) and territory gains.',
  'sales@Dec22': 'CY22 +49%: first normal summer after Covid; India volume +44% (454 to 653 mn cases).',
  'sales@Dec23': 'CY23 +22%: volume +14%, realisation up; two greenfield plants.',
  'sales@Dec24': 'CY24 +25%: BevCo (South Africa) consolidated from mid-2024; International volume 176 to 303 mn cases.',
  'ebitdaMargin@Dec22': 'CY22 margin +250 bp to ~21.7%: scale, backward integration and price increases.',
  'pat@Dec21': 'CY21 profit doubled on volume recovery and lower interest.',
  'pat@Dec22': 'CY22 profit more than doubled (+116%) on 49% revenue growth and operating leverage.',
  'pat@Dec23': 'CY23 +37%: volume and margins; interest rose with greenfield capex.',
  'otherIncome@Dec25': 'CY25 other income ₹352 cr incl. a ₹228 cr foreign-exchange gain (AR note 29); we forecast none.',
  'capex@CY26E': 'Includes ₹1,131 cr for Twizza (routed through capex: the engine has no acquisition line).',
  'sales@Q1FY25': 'Apr-Jun 2024 (Q2CY24) +28%: strong summer and new capacity.',
  'sales@Q3FY25': 'Oct-Dec 2024 (Q4CY24) +38%: BevCo (South Africa) consolidated.',
  'sales@Q4FY25': 'Jan-Mar 2025 (Q1CY25) +29%: South Africa plus India volume +15-16%.',
  'sales@Q1FY27': 'Apr-Jun 2026 (Q2CY26) +20.4%: volume +19.8% (India +14.4%, International +38.4% incl. 11.8 mn cases from Twizza); as first reported.',
};

module.exports = { risks, glossary, statementNotes };
