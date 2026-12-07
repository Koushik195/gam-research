// CG Power report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./CGPOWER.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, n0, n1, price, OWN, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, coreFY26, medTp } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a rescue that worked, at a price that assumes the boom margins last',
  blocks: [
    { callout: `**What you are buying:** a debt-free Murugappa-run maker of transformers, switchgear and motors with ~₹4,300 cr of net treasury, a ₹18,965 cr order book (+45%), Power Systems earning 22-23% EBIT in a global equipment shortage, and an option on Indian chip assembly that costs money today.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year from FY26's ₹${n1(coreFY26)} (before one-offs). That needs Power margins to stay near the peak while every rival adds transformer capacity, Industrial margins to recover and the OSAT to fill. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Power EBIT holds above 23% through FY28 as Sehore fills', 'Medium', 'Quarterly Power margin; order pricing commentary; export share of orders'],
      ['Kavach and motors lift Industrial EBIT back above 11%', 'Medium', 'RDSO approval for G.G. Tronics; motor price increases sticking'],
      ['OSAT qualifies customers beyond Renesas and reaches EBITDA breakeven in FY28', 'Low-medium', 'G2 commissioning; disclosed volumes; segment loss trend'],
      ['A de-rating that brings the price near our base', 'n.a.', `We would turn positive below ₹${n0(buyBelow)} (BUY threshold on our target)`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Transformer pricing cracks as Indian, Chinese and global rivals add capacity', 'Medium', 'Each point of Power margin ≈ 3.5% of FY28E EPS; multiple would also fall'],
      ['T&D ordering pause after the FY24-26 boom', 'Low-medium', 'Revenue growth halves; the bear case ({{scen.bear.tp|inr}})'],
      ['OSAT losses persist beyond FY28; more semiconductor M&A', 'Medium', 'Capital tied up at low returns; EPS drag'],
      ['Working capital: receivables keep outgrowing revenue', 'Medium', 'Cash conversion below 60% of profit; less treasury income'],
      ['Commodity spikes (copper, CRGO steel) in fixed-price motor and distribution orders', 'Medium', 'Industrial margin'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** HOLD. The business has earned a premium: the turnaround was genuine and Power Systems is executing very well. But at ₹${n0(price)} the stock prices more than our forecasts deliver: even our post-2024-window sensitivity (${ALT.postRerating}x, ₹${n0(altTp.postRerating)}) is only modestly above the price, and the plain since-2021 rule gives ₹${n0(altTp.since21core)}. The street's ₹${n0(medTp)} median needs both its higher EPS and a ~70-80x multiple on FY28E. We would sell above ₹${n0(sellAbove)} and buy below ₹${n0(buyBelow)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['T&D', 'Transmission and distribution: the grid that carries power from plants to users.'],
      ['GVA / MVA', 'Giga- / mega-volt-amperes: the rating of a transformer; plant capacity is the total rating it can build in a year.'],
      ['kV, EHV', 'Kilovolts; extra-high voltage (above ~220 kV), where transmission transformers and breakers are hardest to make.'],
      ['Switchgear, GIS, circuit breaker', 'Equipment that switches and protects grid circuits; gas-insulated switchgear (GIS) is a compact, sealed version.'],
      ['OSAT', 'Outsourced semiconductor assembly and test: packaging and testing chips made elsewhere.'],
      ['RF', 'Radio-frequency chips (wireless, satellite communication), Axiro\'s business.'],
      ['Kavach, RDSO', 'Indian Railways\' automatic train protection system; Research Designs and Standards Organisation, which approves suppliers.'],
      ['QIP', 'Qualified institutions placement: a share sale to institutional investors.'],
      ['TII', 'Tube Investments of India, the Murugappa-group company that owns 56% of CG Power.'],
      ['Core EPS / EPS before one-offs', 'Earnings per share excluding exceptional items and discontinued operations.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['Segment result / EBIT', 'Segment profit before interest and tax, as CG Power reports it.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the window.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '-36%: lenders froze credit after the old promoters\' dealings came to light; European subsidiaries deconsolidated (Jan-2020).',
  'pat@FY20': 'Loss ₹1,324 cr (owners): ₹909 cr of exceptional charges (provisions, write-offs).',
  'sales@FY21': '-42%: the trough; TII took control on 26-Nov-2020.',
  'pat@FY21': '₹1,295 cr profit is all exceptional: ₹1,427 cr debt-settlement gain; PBT before exceptional items was a ₹117 cr loss.',
  'ebitdaMargin@FY22': 'Jumped to 12% as volumes returned and the cost base had been cut.',
  'otherIncome@FY22': 'Includes ₹508 cr of exceptional gains (debt write-back ₹308 cr, land sale ₹124 cr, provision reversal ₹157 cr).',
  'pat@FY24': 'Includes a ₹556 cr discontinued-operations gain; continuing profit ₹871 cr.',
  'pat@FY25': '-32% reported, +14% before one-offs: FY24 had the ₹556 cr discontinued-operations gain.',
  'sales@FY26': '+25%: Power Systems +46%, Industrial +6%, semiconductors ₹503 cr (Axiro from Apr-2025).',
  'cfo@FY26': '₹702 cr, 58% of profit: receivables +₹915 cr on Power growth.',
  'capex@FY26': '₹778 cr net of OSAT grants: transformers, switchgear, CG Semi.',
  'sales@Q1FY27': '+14%: a ₹150 cr transformer shipment slipped into Q2 (Emkay).',
  'opm@Q1FY27': '12.1%: semiconductor loss ₹50 cr and a ₹20 cr railway provision.',
  'otherIncome@Q1FY27': '₹84 cr: interest on the ₹3,000 cr QIP money (FDs and liquid funds).',
};

module.exports = { risks, glossary, statementNotes };
