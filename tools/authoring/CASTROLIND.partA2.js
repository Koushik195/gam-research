// Castrol India report, Part A continued: capital allocation, balance sheet, ownership base and annotated statements.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CASTROLIND', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CASTROLIND.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l), at = (k, l) => A[k][ix(l)];
const TR = C.treasury, SA = SG.annual, n = v => Math.round(v).toLocaleString('en-IN');
const Y3 = ['CY23', 'CY24', 'CY25'], sum = k => Y3.reduce((s, l) => s + at(k, l), 0);
const left = l => at('cfo', l) - at('capex', l) - at('dividendsPaid', l);
const netCash = l => at('cash', l) + at('investments', l) - at('borrowings', l);
const SRC = 'Castrol India annual reports; Screener.in (standalone); GAM Research';

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ~₹100 cr of capex, the rest paid out; CY25 paid more than it earned, and the parent took ₹656 cr of it',
  blocks: [
    { p: `Castrol needs little capital. Three blending plants (Patalganga, Silvassa, Paharpur) produced ~240 million litres in CY25 and were debottlenecked by 13 million litres a year; capex has been ₹93-110 cr a year for five years (~1.8% of revenue) against operating cash flow of ₹853-1,090 cr, and working capital is negative (payables of ~98 days fund inventory of ~68 days and receivables of ~30 days). So nearly everything is paid out: the dividend was ₹7.50 (CY23), ₹13.00 (CY24, incl. a ₹4.50 special for Castrol's 125th year) and ₹8.75 (CY25), and CY26's interim was raised to ₹6.25 (CY25: ₹3.50). Dividends paid in CY25 were ₹1,286 cr, more than the year's profit, because the CY24 final (₹9.50 incl. the special) was paid in May-2025; cash fell by ₹${n(at('cash', 'CY24') - at('cash', 'CY25'))} cr. The only investment outside the business is a ₹325 cr minority stake in Ki Mobility (2022), the TVS aftermarket platform, marked up to ₹488 cr by CY23 and back down to ₹${n(TR.kiMobility)} cr (Dec-25) and ₹${n(TR.kiMobilityJun26)} cr (Jun-26) through OCI.` },
    { pair: [
      { type: 'column', title: 'Dividend per share: ₹5.50 (CY19-21) to ₹8.75 (CY25); ₹13.00 in CY24 with the special', unit: '₹ per share, by year earned', x: SA.map(a => a.fy), series: [{ name: 'DPS', values: SA.map(a => a.dps), fmt: 'n1' }], labels: 'all', source: 'AR CY25 financial highlights' },
      { type: 'column', title: 'Operating cash flow vs capex vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'CY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: 'Screener.in cash flow (standalone)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'CY23', 'CY24', 'CY25', 'Three years'], rows: [
      ['Cash from operations', ...Y3.map(l => n(at('cfo', l))), n(sum('cfo'))],
      ['Capex (Screener)', ...Y3.map(l => n(at('capex', l))), n(sum('capex'))],
      ['Dividends paid', ...Y3.map(l => n(at('dividendsPaid', l))), n(sum('dividendsPaid'))],
      { hl: true, cells: ['**Left over**', ...Y3.map(l => `**${n(left(l))}**`), `**${n(Y3.reduce((s, l) => s + left(l), 0))}**`] },
      ['Memo: dividends to Castrol Ltd (UK), 51%', '–', '404', '656', 'Plus royalty ₹129-132 cr a year'],
    ], source: 'Screener.in cash flow (standalone); AR CY25 note 28 (related parties)' } },
    { callout: '**The capital question.** Castrol earns 45%+ on equity and ~60% on capital employed because it reinvests little and pays out ~90%; growth needs only working capital (negative) and ~₹100 cr a year of plant and market capex. The one non-core use of cash was the ₹325 cr Ki Mobility stake (2022): marked up to ₹488 cr by CY23, then down to ~₹377 cr by Jun-26 through OCI (−₹44.7 cr in CY25, −₹66 cr in Q2CY26), and it pays no income. We assume a 90% payout and ₹100-110 cr of capex a year; net cash rises slowly to ~₹{{F.treasury.2|num}} cr by CY28E.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ~₹1,120 cr of cash and deposits, no debt, a ₹443 cr stake that earns nothing, and suppliers who fund the stock`,
  blocks: [
    { p: `At Dec-25 Castrol held ₹${n(TR.cashDec25)} cr of cash and equivalents (deposits under three months ₹195 cr, overnight funds ₹${n(TR.overnightFunds)} cr) and ₹${n(TR.bankDec25)} cr of other bank balances (deposits under 12 months ₹${n(TR.deposits)} cr and ₹${n(TR.earmarked)} cr earmarked for unclaimed dividends), against ₹${n(TR.leasesDec25)} cr of lease liabilities and no borrowings. With the Ki Mobility / TVS Automobile Solutions stake (₹${n(TR.kiMobility)} cr at fair value) Screener's net cash is ₹${n(netCash('CY25'))} cr (CY24 ₹${n(netCash('CY24'))} cr). Cash fell to ₹${n(C.h1cy26.balanceJun26.cash)} cr at Jun-26 after the CY25 final dividend (₹519 cr) and a deliberate inventory build (₹${n(C.h1cy26.balanceJun26.inventories)} cr vs ₹546 cr at Dec-25) as Castrol secured base oil during the supply disruption; payables rose to ₹${n(C.h1cy26.balanceJun26.payables)} cr. Treasury income was ₹${n(TR.treasuryIncomeCY25)} cr in CY25 (₹${n(TR.treasuryIncomeCY24)} cr in CY24) as cash and rates fell.` },
    { pair: [
      { type: 'column', title: 'Net cash at December (cash + deposits + Ki stake − leases)', unit: '₹ crore (Screener)', x: ['CY21', 'CY22', 'CY23', 'CY24', 'CY25'], series: [{ name: 'Net cash', values: ['CY21', 'CY22', 'CY23', 'CY24', 'CY25'].map(netCash), fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheet; AR CY25 notes 4.4-4.6' },
      { type: 'line', title: 'Working capital: payables (~98 days) exceed inventory (~68 days)', unit: 'Days (Screener)', x: 'A.labels', from: 'CY17', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: '**Modelling note.** The engine starts from net treasury of ₹1,503 cr: cash and bank ₹1,141 cr + the ₹443 cr TVS Automobile Solutions stake − ₹17.86 cr of earmarked unclaimed-dividend balances (otherTreasury) − ₹63 cr of leases. Only ~₹1,123 cr of that earns interest, so we apply a blended 3.8-3.9% (≈5.25% on earning cash) and add ₹6 cr of recurring non-treasury income. The stake is carried at book in the DCF; it is ~₹3.8 a share at the Jun-26 mark.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Castrol Ltd (UK) holds 51% and is being sold to Stonepeak with the rest of Castrol; retail holders have replaced foreign funds',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down to 8.2%, DIIs 13.6%, retail up to 26.4% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter: 51.0%, unchanged, no pledge', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Standalone accounts (Castrol India has no subsidiaries, so standalone is the whole company). Calendar years: CY25 = Jan-Dec 2025. Screener\'s other income is net of exceptional items (CY25: ₹22.53 cr Labour Codes charge). Forecast years (CY26-28E) are GAM estimates; see Forecasts for the drivers. Quarters: Q2CY26 = Apr-Jun 2026; the Sep-2026 quarter was reported after our 30-Sep-2026 as-of date.' },
    { statement: { title: 'Profit & loss, CY14–CY28E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 10 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 15 } },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)', flag: { type: 'pct', th: 40 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 10 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 12 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements, _u: { SRC } };
