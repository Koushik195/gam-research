// Emami report, Part A continued: capital allocation, balance sheet, ownership base and annotated statements.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'EMAMILTD', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const T6 = C.treasury.mar26, T5 = C.treasury.mar25, DV = C.dividends.rows, AQ = C.acquisitions, AM = C.amortisation, TX = C.tax, PR = C.promoters;
const n = v => Math.round(v).toLocaleString('en-IN');
const SRC = 'Emami annual reports; Screener.in (consolidated); GAM Research';

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: generous dividends and buybacks so far; from 2026 the cash is going into start-ups instead',
  blocks: [
    { p: `Emami needs almost no capital: capex was ₹41-45 cr a year in FY24-26 (about 1% of revenue) against operating cash flow of ₹779-896 cr. Over FY21-25 it paid ₹2,024 cr of dividends, bought back ₹663 cr of shares (including 0.76% in 2022 and 1.05% in 2023, at ~₹480-490 a share including tax) and spent ~₹985 cr on acquisitions and strategic stakes (Dermicool ₹432 cr; The Man Company, Brillare, Axiom and others). In FY26 it declared ₹10 a share (₹436.5 cr, 56% of EPS). The balance has now tipped: in the first quarter of FY27 it committed ₹521 cr, about two-thirds of a year's free cash flow and almost half of its earning treasury, to Axiom (the remaining 73.5%, up to ₹200 cr) and IncNut (60%, up to ₹321 cr), and management says it is looking "very aggressively" at two or three more. No buyback has been announced since 2023, although the stock is 54% below its peak.` },
    { pair: [
      { type: 'column', title: 'Dividend per share: ₹8 (FY21-24), ₹10 (FY25-26)', unit: '₹ per share, by year declared', x: DV.map(d => d.fy), series: [{ name: 'DPS', values: DV.map(d => d.dps), fmt: 'n1' }], labels: 'all', source: 'AR FY26 note 3.51 and ten-year summary' },
      { type: 'column', title: 'Operating cash flow vs capex and acquisitions vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex incl. brands bought', ref: 'A.capex', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC + ' (FY22 capex includes Dermicool)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Three years'], rows: [
      ['Cash from operations', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}', n(779 + 896 + 801)],
      ['Capex (Screener)', '{{A.capex.9|num}}', '{{A.capex.10|num}}', '{{A.capex.11|num}}', n(41 + 45 + 43)],
      ['Dividends paid', '{{A.dividendsPaid.9|num}}', '{{A.dividendsPaid.10|num}}', '{{A.dividendsPaid.11|num}}', n(349 + 349 + 524)],
      { hl: true, cells: ['**Left over (before buybacks, stakes and treasury)**', `**${n(779 - 41 - 349)}**`, `**${n(896 - 45 - 349)}**`, `**${n(801 - 43 - 524)}**`, `**${n(2476 - 129 - 1222)}**`] },
      ['Memo: earning treasury at year-end', '–', n(T5.earningTotal), n(T6.earningTotal), 'Mutual funds, deposits, commercial paper, NCDs, AIFs'],
      ['Memo: borrowings and leases', '–', n(T5.borrowings + T5.leases), n(T6.borrowings + T6.leases), 'Working-capital loans doubled in FY26'],
      ['Memo: paid for Axiom and IncNut in FY27', '–', '–', '–', '₹521 cr (up to)'],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 notes 3.5-3.16, 3.26, 3.64, 3.65. FY24 also had a buyback (Apr-Jul 2023)' } },
    { callout: `**The capital question.** The old brands earn a ~28% EBITDA margin on almost no capital; the start-ups bought with that cash earn nothing yet. The record so far is mixed: The Man Company and Brillare lost ₹69 cr between them in FY26 after years of ownership; Emami wrote ₹23.65 cr off its Axiom stake in FY26 and bought the rest weeks later; IncNut's sales had been flat for about three years. Axiom is the exception: it is profitable (₹40-45 cr of EBITDA) and cost ₹200 cr for 73.5%. We assume a 62-64% payout and no further deals, so net treasury rebuilds to ~₹{{F.treasury.2|num}} cr by FY29E (engine basis, with the MAT credit at present value). In practice we expect more of that cash to be spent on acquisitions, which would lower other income and add revenue at low margins.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n(T6.net)} cr of net treasury before the 2026 deals, a ₹618 cr tax credit, and little else`,
  blocks: [
    { p: `At Mar-26 Emami held ₹${n(T6.earningTotal)} cr of earning treasury: mutual funds ₹${n(T6.mutualFunds)} cr, cash and bank deposits ₹${n(T6.cash + T6.bankBalances + T6.depositsOtherFinAssets - T6.unpaidDividend - T6.escrow)} cr, non-convertible debentures ₹${n(T6.ncds)} cr, alternative investment funds ₹${n(T6.aifs)} cr and commercial paper ₹${n(T6.commercialPaper)} cr. Borrowings were ₹${n(T6.borrowings)} cr (working-capital loans, up from ₹${n(T5.borrowings)} cr) plus ₹${n(T6.leases)} cr of leases: net treasury ₹${n(T6.net)} cr, ~₹21 a share. The ₹521 cr for Axiom and IncNut leaves roughly ₹400 cr, before FY27's cash generation. Fixed assets are small: plant ₹529 cr, acquired brands ₹${n(AM.brandsNetMar26)} cr (almost all Dermicool, written off by Mar-2029) and goodwill ₹${n(AM.goodwill)} cr; the acquisitions will add goodwill and brands in FY27. The largest single asset after treasury is not a business asset at all: a MAT credit of ₹${n(T6.matCredit)} cr (₹14 a share).` },
    { pair: [
      { type: 'column', title: 'Earning treasury vs debt, Mar-25 and Mar-26 (before ₹521 cr of deals)', unit: '₹ crore', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Earning treasury', values: [T5.earningTotal, T6.earningTotal], fmt: 'num' }, { name: 'Borrowings + leases', values: [T5.borrowings + T5.leases, T6.borrowings + T6.leases], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated notes 3.5, 3.11, 3.13-3.16, 3.21, 3.26, 3.27' },
      { type: 'line', title: 'Working capital: receivables cut to 33 days in FY26, inventory up', unit: 'Days (Screener)', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in (days of cost of goods for inventory and payables)' },
    ] },
    { h: 'The MAT credit: ₹618 cr of tax already paid' },
    { p: `${TX.history} ${TX.change} ${TX.matCredit}` },
    { callout: `**Modelling note.** Screener's cash and investments (₹1,244 cr) include ₹175 cr that is not treasury (the Axiom and TruNative stakes, Emami Paper Mills shares, Cannis Lupus instruments, gold and silver ETFs held as hedges); EMAMILTD.patch.js moves them to a flat line. The MAT credit sits in Screener's other assets; we count it in net treasury at its present value (₹404 cr of the ₹618 cr) and let it earn nothing until it is used. The engine therefore starts FY27 with net treasury of ₹1,333 cr = earning treasury ₹1,091 cr + MAT credit ₹404 cr − debt and leases ₹162 cr, and pays the ₹521 cr for the acquisitions through FY27E capex (it has no acquisition line). Working capital is ~8% of sales on this basis; receivables fell by over ₹100 cr in FY26 as the company cleaned up distributor credit.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: `Ownership: two founding families hold ${PR.total}%, with ${PR.pledgePctOfPromoter}% of that pledged; foreign funds have halved their stake`,
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down from 14.4% to 7.9%, DIIs up from 21.5% to 27.0% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter pledge: 8% of their holding (Sep-24) to 16% (Jun-26)', unit: 'Pledged shares, % of promoter holding', x: PR.pledgeHistory.map(p => p[0]), series: [{ name: 'Pledged', values: PR.pledgeHistory.map(p => p[1]), fmt: 'pct' }], labels: 'all', highlight: 'Jun-26', source: 'BSE shareholding patterns via Trendlyne' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts; net profit is the owners\' share (Screener "Profit for EPS"; EMAMILTD.patch.js). EBITDA is Screener\'s (company EBITDA less the share of associates\' losses) and Screener\'s other income is net of exceptional items. FY16 onwards include Kesh King, FY23 onwards Dermicool. Tax was ~6-10% of profit in FY23-26 (MAT with credit) and −22% in FY22 (₹230 cr of earlier years\' MAT credit booked). Forecast years (FY27-29E) are GAM estimates at a ~26% tax rate; FY27E capex includes ₹521 cr for Axiom and IncNut.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 10 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 20 } },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)', flag: { type: 'pct', th: 30 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 10 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (FY27E incl. acquisitions)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (owners)', hl: true, yoy: true, flag: { type: 'pct', th: 15 } },
    ] } },
  ],
  _aq: AQ,
};

module.exports = { capital, balance, ownershipBase, statements };
