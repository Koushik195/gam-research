// Azad Engineering report, part 4: earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./AZAD.ctx');
const { C, D, F, A, b, n0, n1, pc, rup, isec, idirect, choice, epsCagr, FY26, Q1 } = X;
const gap = (a, s) => (s ? pc((a / s - 1) * 100) : 'n.a.');
const G = C.governance;

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but profit has not turned into cash and FY26 leaned on other income',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checklist', head: ['Test', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow −₹119 cr in FY26 against ₹${n0(A.pat[b])} cr of profit; cumulative FY24-26 CFO −₹72 cr vs profit ₹279 cr`, 'RED'],
      ['Inventory and receivables', `Inventories ₹${n0(FY26.inventories)} cr (+74%), receivables ₹${n0(FY26.receivables)} cr (+40%) on revenue +32%; CARE: inventory holding 262 days (209 in FY25), working-capital cycle 344 days`, 'AMBER'],
      ['Other income', `₹${n1(A.otherIncome[b])} cr in FY26 (~24% of PBT): forex gains (₹${n1(Q1.forexOtherIncomeQ4)} cr in Q4FY26 alone, standalone) and interest on QIP deposits; Q1FY27 ₹${n1(Q1.otherIncome)} cr`, 'AMBER'],
      ['Tax rate', `FY26 28.7%; Q1FY27 ${n1(Q1.taxRatePct)}% with no explanation in the call or presentation`, 'AMBER'],
      ['"Adjusted" EBITDA', 'The company also shows adjusted EBITDA (adds back ECL provisions: ₹1.8 cr in FY26). The gap to reported EBITDA is small; we use reported', 'GREEN'],
      ['Auditor', `${G.auditor}; ${G.opinion.split(' (')[0].toLowerCase()} opinion`, 'GREEN'],
      ['Related parties', 'Transactions are mainly with the two 50.99% subsidiaries (special processes); no promoter-entity supply chain disclosed as material', 'GREEN'],
      ['Disclosure', 'Quarterly calls and presentations; order book and vertical revenue disclosed; contract values partly undisclosed', 'GREEN'],
    ], source: 'AR FY26 (Board\'s report, notes); Q4FY26/Q1FY27 presentations; CARE (22-Jun-2026); Screener.in' } },
    { callout: '**What this means:** nothing in the accounts looks wrong, and disclosure is better than most mid-caps. The issue is economic, not accounting: the business needs more working capital than it earns in profit while it ramps, and FY26 profit was helped by ~₹46 cr of other income that is now mostly gone. We flag accounting AMBER.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group held ${D.ownership.promoter}%, foreign investors ${D.ownership.fii}%, domestic institutions ${D.ownership.dii}% and the public ${D.ownership.public}% (${n0(D.ownership.shareholders)} shareholders). ${rup(D.ownership.trend)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Top ten shareholders (31-Mar-2026)', head: ['Holder', '% of shares'], rows: D.ownership.named.map(([h, p]) => [h, `${p}%`]), source: 'AR FY26 (Corporate governance report: top ten shareholders); Jun-2026 categories from the BSE pattern' } },
  { callout: '**The promoter sale:** Rakesh Chopdar disposed of 31,67,702 shares (4.90%) in the market on 6-Jun-2025, eighteen months after listing (SAST disclosure filed 17-Jun-2025); a 48-lakh-share block worth ~₹780 cr traded that day at ~₹1,640. A founder selling some of a large stake is not unusual, but it is a fact to weigh: the promoter has been a seller, not a buyer, since the IPO. No pledge is reported.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management: a founder-led company that has added professional managers; pay is moderate',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(m => [m.name, m.role, rup(m.note)]), source: rup(C.managementSrc) } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Comment'], wide: [2], rows: [
      ['Track record', 'GREEN', 'Revenue 5x and margin +14 points in five years; four dedicated OEM plants opened between Mar-2025 and Apr-2026; CARE A (Stable)'],
      ['Board and family', 'AMBER', 'Founder is Chairman and CEO; his wife, Jyoti Chopdar, is a whole-time director (AR FY26); four independent directors'],
      ['Pay', 'GREEN', 'Chairman ₹4.80 cr in FY26 (unchanged), ~3.6% of profit; no increase for any director'],
      ['Promoter dealing', 'AMBER', '4.90% sold in Jun-2025 (disclosed); stake 55.8%'],
      ['Disclosure', 'GREEN', 'Regular calls, presentations, order book and vertical revenue'],
      ['Capital allocation', 'AMBER', 'Capacity built ahead of revenue with QIP money (sensible for the model), but ROE ~9% and working capital rising'],
      ['Dividends', 'n.a.', 'None since listing'],
    ], source: 'AR FY26; CARE (22-Jun-2026); SAST disclosure; GAM Research' } },
  ],
};

const intRow = [...A.interest.slice(3), ...F.interest];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue ${F.salesGrowth.map(g => pc(g)).join(' / ')}, EPS ~${Math.round(epsCagr)}% a year to FY29E, below every broker`,
  blocks: [
    { p: 'We forecast revenue by vertical (Energy & Oil & Gas, Aerospace & Defence, others and subsidiaries); the sum drives a single-segment model. The EBITDA margin eases from 37% to 36% as new plants carry ramp and qualification costs. Depreciation is 7.5% of gross block (it rose 80% in FY26 and Q1FY27 ran at ~₹75 cr a year), other income ₹18 cr then ₹12 cr (QIP deposits spent, no forex gains forecast), finance cost ₹45-56 cr (term loans plus bill discounting), tax 25% in FY27E (low Q1) and 28.5% after, and no dividend. The Excel model\'s Assumptions sheet holds every input with our reasoning.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Depreciation', ref: 'fin.dep' }, { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', values: intRow },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts show net cash (negative = net debt), which the engine overstates because it holds working capital at FY26\'s ~130% of revenue.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'Date', 'Revenue FY27E', 'Revenue FY28E', 'EBITDA margin FY28E', 'EPS FY27E', 'EPS FY28E', 'GAM vs broker, FY28E EPS'], rows: [
      ['ICICI Direct', '10-Aug-26', n0(idirect.revenue.FY27E), n0(idirect.revenue.FY28E), `${idirect.ebitdaMargin.FY28E}%`, n1(idirect.eps.FY27E), n1(idirect.eps.FY28E), gap(F.eps[1], idirect.eps.FY28E)],
      ['Choice Institutional', '9-Aug-26', n0(choice.revenue.FY27E), n0(choice.revenue.FY28E), `${choice.ebitdaMargin.FY28E}%`, n1(choice.eps.FY27E), n1(choice.eps.FY28E), gap(F.eps[1], choice.eps.FY28E)],
      ['ICICI Securities (FY29E EPS ₹58.3)', '29-Sep-26', n0(isec.revenue.FY27E), n0(isec.revenue.FY28E), '37-38%', '–', '–', `FY29E: ${gap(F.eps[2], isec.eps.FY29E)}`],
      { hl: true, cells: ['**GAM Research**', '**30-Sep-26**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.ebitdaMargin.1|pct}}**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '–'] },
    ], source: 'ICICI Direct result update (10-Aug-2026); Choice Institutional Equities (9-Aug-2026); ICICI Securities company update via DSIJ (29-Sep-2026). Goldman Sachs\' estimates are not public.' } },
    { callout: `Our revenue is close to the street's (ICICI Direct ₹${n0(idirect.revenue.FY28E)} cr for FY28E, ours ₹{{F.sales.1|num}} cr); our EPS is not. Three reasons. (1) Other income: ICICI Direct has ₹52-59 cr a year in FY27-28E; we have ₹12-18 cr, because the QIP deposits are being spent and we do not forecast forex gains (Q1FY27: ₹3.5 cr). (2) Depreciation: the engine depreciates the new plants at FY26's rate on a gross block that grows with capex; we have ₹{{F.dep.1|num}} cr in FY28E against ICICI Direct's ₹81 cr. (3) Finance cost: we keep bill-discounting charges in interest (₹{{F.interest.1|num}} cr in FY28E vs ICICI Direct's ₹43 cr). Choice is higher on revenue too (₹${n0(choice.revenue.FY28E)} cr). On ICICI Securities' FY29E EPS of ₹${n1(isec.eps.FY29E)} our multiple would justify far more; on our EPS the street's own multiples give ₹${n0(X.altTp.choice)}-${n0(X.altTp.idirect)} (see Valuation).` },
  ],
};

module.exports = { quality, ownership, governance, forecasts };
