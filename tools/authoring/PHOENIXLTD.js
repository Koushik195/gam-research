// Authoring source for The Phoenix Mills initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + PHOENIXLTD.partA2.js): chapters built on reported financials (Screener, consolidated, after
// PHOENIXLTD.patch.js: net profit = profit to owners; Tax % and payout realigned; shareholding cut at Jun-2026).
// Part B (PHOENIXLTD.research.js + part2-6, ctx / ctx2) adds the research. Usage: node tools/authoring/PHOENIXLTD.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PHOENIXLTD', 'research');
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'EBITDA has grown 2.7 times since FY20; since FY24 profit to shareholders has grown half as fast, because partners, interest and depreciation take more',
  blocks: [
    { p: 'Phoenix earned ₹1,936 cr of revenue and ₹973 cr of EBITDA (operating profit before depreciation) in FY20. Covid shut the malls for months: EBITDA fell to ₹501 cr in FY21 and ₹735 cr in FY22. Then four new malls opened between December 2022 and October 2023 (Indore, Ahmedabad, Pune, Bengaluru) and retailer sales in the older malls recovered. EBITDA was ₹1,519 cr in FY23, ₹2,182 cr in FY24 and **₹2,638 cr in FY26**. Revenue fell 4% in FY25 only because fewer flats were handed over; the rental businesses grew. The margin has risen from about 50% before Covid to 60%, because rent has grown faster than costs and low-margin flat sales are a smaller part of the total.' },
    { p: 'Profit to shareholders tells a quieter story: ₹1,335 cr in FY23 (helped by a ₹640 cr one-time gain that Screener shows inside other income), ₹1,099 cr in FY24, ₹984 cr in FY25 and **₹1,224 cr in FY26 (₹34.2 a share)**. Two things hold it back. Partners (CPP Investments, GIC and others) took ₹333 cr of FY26 profit, 21% of the total after tax. And each new mall adds depreciation and interest from the day it opens, while its rent builds up over a year or more.' },
    { pair: [
      { type: 'column', title: 'Revenue: new malls and recovering sales', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.co },
      { type: 'column', title: 'EBITDA: ₹973 cr before Covid, ₹2,638 cr now', unit: 'Operating EBITDA before other income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'Margin: from 50% to 60%', unit: 'Operating EBITDA margin, consolidated (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Profit to shareholders: below FY23 for three years', unit: 'Net profit after partners\' share (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Profit to owners', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY23 includes a ₹640 cr one-time gain' },
    ] },
    { exhibit: { type: 'table', title: 'From EBITDA to profit for shareholders (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Operating EBITDA', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}'], ['Other income (incl. one-time items)', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}'],
      ['Finance cost', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}'], ['Depreciation', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}'],
      ['Profit before tax', '{{A.pbt.9|num}}', '{{A.pbt.10|num}}', '{{A.pbt.11|num}}'], ['Profit after tax, before partners', '1,333', '1,307', '1,557'], ['Partners\' share', '234', '323', '333'],
      { hl: true, cells: ['**Profit to shareholders**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**'] }, ['EPS (₹)', '{{A.eps.9|n1}}', '{{A.eps.10|n1}}', '{{A.eps.11|n1}}'],
    ], source: 'Screener.in (profit after tax and profit for EPS); AR FY26 note 53 (partners\' share FY25-26); FY24 partners\' share by subtraction' } },
    { callout: '**Our view:** the operating record is excellent and it is real cash: rent from 12 malls that are 88-99% leased. But the investor owns the profit after partners, interest and depreciation. Since FY24, the first year with all four new malls, EBITDA has grown 21% and profit to shareholders 11%. The buyout of CPP\'s stake is meant to close it, at a price of ₹5,449 cr.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Operating cash of about ₹2,400 cr a year now has two calls on it: ₹1,500-2,300 cr of building and ₹4,193 cr still owed to CPP',
  blocks: [
    { p: 'A mall owner grows by building. Phoenix spent ₹1,826 cr, ₹1,674 cr, ₹2,617 cr and ₹1,397 cr on fixed assets in FY23 to FY26 (Screener basis). Cash from operations covered it in two of those four years. FY27 began with **₹1,085 cr of capex in one quarter**, of which ₹716 cr bought out the partner\'s land in Chandigarh. Ahead lie Kolkata and Surat (second half of FY28), two office towers at Lower Parel (2028), a Grand Hyatt in Bengaluru, and malls in Thane, Chandigarh and Coimbatore by 2030. We model ₹2,300 cr of capex in FY27E and ₹1,800 cr a year after.' },
    { p: 'The second call is the buyout. On 24-Jul-2025 Phoenix agreed to buy CPP Investments\' 49% of Island Star Mall Developers (four malls and their offices in Bengaluru, Indore and Pune) for **₹5,449 cr in four yearly tranches**. ₹1,257 cr was paid on 14-Nov-2025. The other ₹4,193 cr falls due in FY27, FY28 and FY29, and the annual report says it is not yet recorded as a liability. On the deck\'s own figures the price values the platform at about 19 times its FY25 EBITDA. We treat the unpaid amount as debt everywhere in this report.' },
    { pair: [
      { type: 'column', title: 'Operating cash against capex', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'The CPP buyout: one tranche paid, three to go', unit: '₹ crore; year of payment', x: ['FY26 (paid)', 'FY27', 'FY28', 'FY29'], series: [{ name: 'Tranche', values: [1257, 1370, 1358, 1465], fmt: 'num' }], labels: 'all', source: 'Buyout presentation (24-Jul-2025); AR FY26 note 58' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Cash from operations', '{{A.cfo.8|num}}', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}'], ['Capex (fixed assets)', '{{A.capex.8|num}}', '{{A.capex.9|num}}', '{{A.capex.10|num}}', '{{A.capex.11|num}}'],
      { hl: true, cells: ['**Free cash flow (operations less capex)**', '{{A.fcfCalc.8|num}}', '{{A.fcfCalc.9|num}}', '{{A.fcfCalc.10|num}}', '{{A.fcfCalc.11|num}}'] },
      ['Dividends paid', '{{A.dividendsPaid.8|num}}', '{{A.dividendsPaid.9|num}}', '{{A.dividendsPaid.10|num}}', '{{A.dividendsPaid.11|num}}'], ['Borrowings at year end', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Memo: paid to CPP (first tranche)', '–', '–', '–', '1,257'],
    ], source: 'Screener.in; AR FY26 note 58. Screener\'s capex differs from the company\'s own split (FY26: ₹1,035 cr of construction and ₹431 cr of land)' } },
    { callout: '**The capital question:** returns. Return on equity was 11% in FY26 and return on capital 12%, because malls are carried at cost and new ones take time to fill. Buying CPP out at 19 times EBITDA earns about 5% on the money at first, less than the 7.7% cost of debt; it pays only if rents keep growing in the mid-teens. That is a fair bet on these malls, but it is a bet, and it uses the balance sheet for three more years.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./PHOENIXLTD.partA2'));

if (require.main === module) {
  const P = module.exports, B = require('./PHOENIXLTD.research');
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = { symbol: 'PHOENIXLTD', listing: 'NSE: PHOENIXLTD · BSE: 503100', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Real estate', cover: B.cover, sections: B.sections(parts), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/\bRs ?(?=\d)/g, '₹')); // research JSONs use Rs; the report uses ₹
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
