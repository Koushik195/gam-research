// Britannia report, part 6: glossary and statement notes (keys = statement row @ year; quarterly keys use Screener labels).
const X = require('./BRITANNIA.ctx');
const { SET_FACTOR } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Net sales / revenue from operations', 'Net sales = sale of goods after discounts and returns (₹18,858 cr in FY26); revenue from operations adds other operating revenue such as state incentives and scrap (₹19,152 cr)'],
      ['Volume (tonnage) growth', 'Growth in kilograms sold; it differs from growth in packs when grammage per pack changes'],
      ['Price point / LUP', 'Fixed consumer prices such as ₹5 and ₹10 (low-unit packs); companies change grams per pack instead of the price'],
      ['Shrinkflation / grammage', 'Cutting grams in a pack at the same price, i.e. a hidden price rise; the reverse after the GST cut'],
      ['Dual pricing', 'During the GST transition the government let old packs carry old and new MRPs; some rivals sold at ₹4.50 / ₹9'],
      ['GST 2.0', 'The Sep-2025 GST overhaul: biscuits, cakes and bakery products moved from 18% to 5% from 22-Sep-2025'],
      ['General trade (GT) / modern trade (MT)', 'Kirana shops and wholesalers / supermarket chains'],
      ['Quick commerce (QC)', 'Apps that deliver groceries in minutes from dark stores (e.g. Blinkit, Zepto, Instamart)'],
      ['Direct reach', 'Outlets served directly by the company\'s distributors (~28.7 lakh at Mar-2025, CRISIL)'],
      ['Adjacencies', 'Non-biscuit bakery and snack categories: cake, rusk, bread, wafers, croissant'],
      ['Bel JV', 'Britannia Bel Foods, the cheese joint venture (Britannia 51%, Bel SA 49%), accounted for by the equity method'],
      ['Promoter', 'The controlling shareholder: Wadia group companies under Bombay Burmah Trading Corporation (50.55%)'],
      ['Bonus debentures', 'Debt securities given free to shareholders out of reserves (2019, 2021): a way of paying out cash over time'],
      ['Phantom options', 'Cash-settled share-price awards to executives; the cost rises and falls with the share price'],
      ['PLI', 'Production-Linked Incentive scheme for food processing; Britannia booked none in FY26-Q1FY27'],
      ['ICD', 'Inter-corporate deposit: a short-term loan to another company'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income; Screener\'s figure also deducts the share of the Bel JV\'s loss'],
      ['Earning treasury', 'Cash, bank deposits, debt funds, bonds, commercial paper and ICDs that earn a return (₹3,559 cr at Mar-26)'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E EPS = half FY28E + half FY29E, the forward EPS one year from now'],
      ['Sector factor', `How far the other ten FMCG-set companies' P/E at the 30-Sep-2026 close sits below their five-year medians (${SET_FACTOR}%)`],
      ['EV / EBITDA', 'Enterprise value (market value less net treasury) ÷ EBITDA'],
      ['DCF / cost of equity', 'Discounted cash flow value; the cost of equity (11.3%) is the return shareholders require, used as the discount rate'],
      ['ROE / ROCE', 'Return on equity (profit ÷ shareholders\' funds) / return on capital employed'],
      ['Gordon P/E', 'The P/E implied by return on equity, growth and the cost of equity: (1 − g/ROE) ÷ (Ke − g)'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '+5%: the slowest growth of the decade until FY24.',
  'interest@FY20': '₹77 cr vs ₹9 cr: bonus debentures (₹30 a share, 8%) issued in Aug-2019.',
  'sales@FY21': '+13% in the Covid year.',
  'ebitdaMargin@FY21': '19.1%, the decade high: cheap inputs and operating leverage.',
  'pat@FY21': '+33%: margin peak and higher other income.',
  'ebitdaMargin@FY22': '15.6%: material cost rose from 58% to 62% of revenue (Screener).',
  'pat@FY22': '−18%: input-cost squeeze; second bonus-debenture issue (₹29 a share) raised interest.',
  'otherIncome@FY23': '₹597 cr includes the ₹376 cr exceptional gain when Bel SA bought 49% of the dairy business.',
  'pat@FY23': '+52% reported; +33% before the ₹287 cr after-tax exceptional gain.',
  'sales@FY23': '+15%, the fastest of the decade; material cost fell back to 59% of revenue.',
  'sales@FY24': '+3%: a "subdued demand environment" in FY24-25 (AR FY26 MD&A).',
  'ebitdaMargin@FY24': '18.9%: input costs eased.',
  'pat@FY24': '−8% reported; +5% before FY23\'s exceptional gain.',
  'dep@FY24': '₹300 cr vs ₹226 cr: new plants (UP, Bihar, Odisha, Tamil Nadu) in service.',
  'ebitdaMargin@FY25': '17.7%: palm oil +54%, cocoa +83%, milk +21% (CRISIL); advertising cut to ₹560 cr.',
  'pat@FY25': '+2%: after a ₹25 cr VRS charge (exceptional).',
  'sales@FY26': '+7%: GST cut from Sep-2025; dual pricing hurt Q3-Q4; international flat.',
  'pat@FY26': '+16%: margin recovery and a Q4 tax write-back (FY26 tax rate 22.9%).',
  'interest@FY26': '₹113 cr vs ₹139 cr: ₹691 cr of bonus debentures redeemed in FY25.',
  'sales@FY27E': 'GAM: ~8% volume plus 2-3% price; other operating revenue keeps falling.',
  'ebitdaMargin@FY27E': 'GAM: input inflation and higher advertising; recovers to the FY26 level in FY28E.',
  'pat@FY27E': 'GAM: +3% headline, ~+7% excluding FY26\'s tax write-back.',
};

module.exports = { glossary, statementNotes };
