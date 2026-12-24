// Cholamandalam Financial Holdings report, part B-4: competitive advantage and earnings quality.
const X = require('./CHOLAHLDNG.ctx');
const { C, n0, n2 } = X;
const F6 = C.fy26;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: CIFCL has one; CFHL itself has none',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'CIFCL and Chola MS (the holdings)', 'CFHL itself'], wide: [1, 2], rows: [
      ['Scale and distribution', 'CIFCL: 1,820 branches, mostly semi-urban and rural; ₹2.54 lakh cr of loans. Chola MS: mid-sized, bank and dealer channels', 'Not relevant: a holding company with a handful of staff'],
      ['Underwriting know-how', 'CIFCL: four decades of vehicle finance; ROE near 20%. Chola MS: combined ratio above 110% for two years', 'None of its own'],
      ['Cost of funds', 'CIFCL rated AA+; funded by banks and bonds, no deposits', 'No debt'],
      ['Returns', 'CIFCL ROE about 20%; Chola MS 10% in FY26', 'Standalone ROE 5.0% in FY26 on stakes at cost; about 0.1% on their market value'],
      ['**Verdict**', '**CIFCL: a real advantage. Chola MS: none visible today**', '**No moat.** It owns a controlling block of a strong lender; that is an asset, not an advantage'],
    ], source: 'Our published CHOLAFIN report; Q1FY27 presentation; FY26 annual report' } },
    { callout: '**Honest verdict:** CFHL has no competitive advantage of its own. It is the vehicle through which the Murugappa family controls CIFCL and the insurer. That is worth a lot to the family; to a minority shareholder it is worth the holdings less a discount.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean, simple accounts; consolidated profit is not cash at the holdco',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Consolidated vs standalone', `Consolidated profit for owners ₹${n0(F6.consolidated.attributable)} cr in FY26; the holdco itself earned ₹${n2(F6.standalone.pat)} cr. Only CIFCL\'s dividend (₹${n2(F6.standalone.dividend)} cr) arrived as cash.`, 'Watch'],
      ['Control without a majority', 'CIFCL is consolidated as a subsidiary at 43.7% (de facto control under Ind AS); the Companies Act treats it as an associate. Disclosed.', 'GREEN'],
      ['Insurer\'s two sets of numbers', 'Chola MS reports IGAAP to the regulator (FY26 profit ₹331 cr) and Ind AS for CFHL\'s consolidation (₹253 cr). We use IGAAP for its value, as brokers do for insurers.', 'Watch'],
      ['One-offs', 'None material at the holdco in FY25-Q1FY27. Q1FY27 standalone shows a ₹0.87 cr tax credit.', 'GREEN'],
      ['Related parties', '₹10 cr a year of service income (FY25 and FY26); standalone costs ₹3.89 cr. Small and disclosed.', 'GREEN'],
      ['Auditor', 'R.G.N. Price & Co.; unmodified opinion on the FY26 accounts (Board\'s report).', 'GREEN'],
    ], source: 'FY26 annual report (standalone and consolidated statements, notes 5 and 14); Q1FY27 presentation p6-7' } },
    { callout: '**Overall: GREEN.** The holdco\'s accounts are a few lines long and we found nothing wrong. The trap is reading consolidated profit as cash: CFHL receives about 3% of its share of the group\'s profit as dividends.' },
  ],
};
module.exports = { moat, quality };
