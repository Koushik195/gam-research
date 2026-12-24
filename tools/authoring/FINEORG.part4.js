// Fine Organic report, part 4: earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./FINEORG.ctx');
const { C, D, F, A, b, FY26, n0, n1, n2, pc, ttmOI, withEps, epsCagr } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const OI = FY26.otherIncomeSplit;

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: GREEN. Simple accounts, cash-backed profits, a growing reliance on interest income',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', 'CNK & Associates LLP (statutory auditor), unmodified opinion for FY26; key audit matter: IT systems and controls', 'Green'],
      ['Cash conversion', 'Operating cash ₹1,821 cr over FY22-26 vs net profit ₹2,117 cr (86%); FY25 was weak (₹204 cr) as inventory rose, FY26 recovered (₹430 cr)', 'Green'],
      ['Other income', `FY26 ₹${n1(FY26.otherIncome)} cr (company): interest ₹${OI.interest} cr, exchange gains ₹${OI.fxGain} cr, write-backs ₹${OI.writeBacks} cr, service charges ₹${OI.corporateService} cr (AR FY26 note 33); ~21% of pre-tax profit. TTM to Jun-2026 ₹${n0(ttmOI)} cr; FY27E ₹{{F.otherIncome.0|num}} cr`, 'Amber'],
      ['Exceptional items', '₹7.0 cr insurance receipt (Q1FY26, Badlapur fire); nothing else material in FY22-26', 'Green'],
      ['Minorities and JVs', 'No minorities (subsidiaries wholly owned); JV losses ₹3.1 cr in FY26', 'Green'],
      ['Working capital', 'Inventory days 72 (FY22) to 104 (FY26): safety stocks of oils and finished goods for export', 'Amber'],
      ['Contingent liabilities', '₹8.9 cr of tax matters in appeal (standalone, AR FY26 note 41); bank guarantees ₹7.9 cr', 'Green'],
    ], source: 'AR FY26 (auditor\'s report; notes 33, 41); Q1FY27 deck; Screener.in' } },
    { callout: '**Accounting flag: GREEN.** One business, no minorities, small exceptional items, an unmodified audit and profits that turn into cash over time. Two things to watch: other income (mostly interest on ~₹1,500 cr of cash plus volatile exchange gains) is about a fifth of pre-tax profit and will shrink as the SEZ is paid for; and inventory has been rising faster than sales.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoters (the Shah and Kamat founding families and their companies) held ${n2(OH.promoter)}%, domestic institutions ${n2(OH.dii)}% (mutual funds ${n2(OH.mf)}%), foreign institutions ${n2(OH.fii)}% and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(2)} lakh holders. ${rup(OH.trend)} At Mar-2026 the annual report shows promoters 63.63% plus promoter group 11.37%; no promoter shares were pledged (PL, 10-Aug-2026).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Jun-2025', 'Sep-2025', 'Dec-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '75.00', '75.00', '75.00', '75.00', '75.00'], ['Foreign institutions', '4.80', '4.57', '4.43', '4.40', '4.27'], ['Domestic institutions', '11.94', '12.02', '11.80', '11.65', '11.72'], ['Public and others', '8.26', '8.41', '8.78', '8.96', '9.01'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Founders who run a clean, conservative company; high family pay and a related-party acquisition',
  blocks: [
    { p: `${rup(C.management.board)}. Auditor: CNK & Associates LLP. ${rup(C.management.pay.v)} (AR FY26 note 42). The annual report puts each of the four at 68.9x the median employee's pay (₹8.5 lakh) and their rise at 18.4% in FY26, when standalone profit fell 11%.` },
    { verdicts: [
      ['Execution', 'Good', 'Kept a 19-27% EBITDA margin through two raw-material shocks; designs and builds its own plants', 'A proven operator in India; untested abroad.'],
      ['Candour', 'Good', 'Warned in advance of two flat years; calls FY23 "not a benchmark"; 18-20% EBITDA "sustainable"', 'Guidance is cautious and has been honest.'],
      ['Disclosure', 'Weak', 'No product or market revenue split, no capacities ("not in the interest of the company"), one call a year', 'Hard for outsiders to check the growth story.'],
      ['Related parties', 'Watch', 'Half of the 80% Oleofine stake (Malaysia, ~₹83 cr) to be bought from Smoothex Chemicals, a promoter group entity, "on an arm\'s length basis" (Q4FY26 call); Oleofine was already a related-party customer (₹10.3 cr of sales in FY26)', 'Small in money, but a promoter-to-company sale; we could not see a valuation report by 30-Sep-2026.'],
      ['Pay', 'Watch', 'Four promoter executives ₹6.77 cr each (68.9x median), +18.4% in FY26; ~₹30 cr for five executive directors, ~8.6% of standalone PAT', 'High for the company\'s size and growth.'],
      ['Board and audit', 'Adequate', 'Five executive (family) directors and six independents; a new independent director (former IDBI Bank ED) from May-2026; unmodified audit', 'Reasonable oversight; family-dominated board.'],
      ['Promoter holding', 'Good', '75.0% since listing, no pledge', 'Aligned, but leaves a thin free float.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (board\'s report, note 42); Q4FY26 call; Q1FY27 deck; PL (10-Aug-2026)' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(8, 10)}-Aug)`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n0}} / ₹{{F.eps.1|n0}} / ₹{{F.eps.2|n0}}; below all three brokers for FY28E',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (6.5% on opening net cash plus ₹12-14 cr of exchange and other items); tax {{as.taxRate.0|pct}}. Shares 3.07 cr. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n2(A.eps[b])}, with FY28E flat because volumes are capped and the margin normalises.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['Revenue FY27E / FY28E (₹ cr)', '{{F.sales.0|num}} / {{F.sales.1|num}}', ...withEps.map(s => `${n0(s.revenue.FY27E)} / ${n0(s.revenue.FY28E)}`)],
      ['EPS FY27E (₹)', '{{F.eps.0|n0}}', ...withEps.map(s => n1(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n0}}', ...withEps.map(s => n1(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'PL (10-Aug-2026); Motilal Oswal (10-Aug-2026); Anand Rathi (11-Aug-2026, via DSIJ)' } },
    { callout: '**Where we differ.** For FY27E we are in line with the street (₹149-154). For FY28E we are below everyone (₹151-182) because we take management at its word: volumes flat until the SEZ starts late in FY28, a margin back inside the 18-20% "sustainable" range plus a little, and higher staff costs ahead of the new plants. PL (24% FY28E margin, +15% revenue) and Anand Rathi (+18% revenue) assume either an earlier SEZ start or that Q1FY27\'s realisations stick.' },
  ],
};

module.exports = { quality, ownership, governance, forecasts };
