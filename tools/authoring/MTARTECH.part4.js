// MTAR Technologies report, part 4: earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./MTARTECH.ctx');
const { C, D, F, A, b, n0, n1, pc, epsCagr, mosl, arihant, FY26, Q1 } = X;
const gap = (a, s) => (s ? pc((a / s - 1) * 100) : 'n.a.');
const G = C.governance, MG = C.management, OI = C.fy26OtherIncomeStandalone;

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, cash now ahead of profit, but helped by customer advances',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checklist', head: ['Test', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b - 2])} / ₹${n0(A.cfo[b - 1])} / ₹${n0(A.cfo[b])} cr in FY24-26 against profit of ₹${n0(A.pat[b - 2])} / ₹${n0(A.pat[b - 1])} / ₹${n0(A.pat[b])} cr; but FY22-23 CFO was −₹30 cr and ₹7 cr against ₹164 cr of profit`, 'AMBER'],
      ['Working capital', `NWC ${FY26.nwcDays} days at Mar-2026 (278 at Dec-2025) and ${Q1.nwcDays} days at Jun-2026 on new payment terms and capital advances; other current liabilities rose from ₹45 cr to ₹255 cr in FY26`, 'AMBER'],
      ['Other income', `₹${n1(FY26.otherIncome)} cr in FY26 (18% of PBT), of which a ₹${n1(OI.forexGain)} cr foreign-exchange gain; interest income only ~₹2 cr (AR FY26 note 21)`, 'AMBER'],
      ['Exceptional items', `₹${n1(-FY26.exceptional)} cr labour-code charge in FY26; none in Q1FY27`, 'GREEN'],
      ['Tax rate', 'FY26 25.5%, Q1FY27 25.5%: in line with the statutory rate', 'GREEN'],
      ['Auditor', `${G.auditor}`, 'GREEN'],
      ['Controls', `${G.backup}`, 'AMBER'],
      ['Customer concentration in the numbers', 'One customer was 73% of FY26 revenue: receivables, advances and revenue recognition (export incoterms, the key audit matter) all hinge on it', 'AMBER'],
    ], source: 'AR FY26 (notes 21, 40, 42; auditor\'s report); Q1FY27 presentation and call; Screener.in' } },
    { callout: '**What this means:** there is nothing wrong with the accounts, and FY26 profit converted to cash better than in any year since listing. But that conversion owes a lot to advances from the big customer, and about a sixth of FY26 pre-tax profit was a currency gain. We flag accounting AMBER, not because of an error but because the quality of the cash flow depends on the same customer as the revenue.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoters held ${D.ownership.promoter}%, foreign investors ${D.ownership.fii}%, domestic institutions ${D.ownership.dii}% and the public ${D.ownership.public}% (${n0(D.ownership.shareholders)} shareholders). ${D.ownership.trend} The largest institutional holders named in the Q1FY27 presentation are ${D.ownership.named.map(x => x[0]).join(', ')}.` },
  ...base.blocks,
  { callout: `**The promoter stake:** promoters held ~50% after the 2021 IPO and 29% at Jun-2026. We have not traced the individual filings behind each fall, so we say the holding fell, not that promoters sold. Either way, the founders now own less than foreign funds and domestic funds combined own about half the company: the stock is an institutional momentum holding, which helps explain both the 2026 rally and how fast it fell from June to July.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: open with investors, an EY-network auditor, and some loose ends in compliance',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name / role', 'Note'], wide: [1], rows: [
      ['Parvat Srinivas Reddy, Managing Director (promoter)', MG.md.replace(/^Parvat Srinivas Reddy \(Managing Director, promoter\); /, '')],
      ['Executive directors', MG.eds],
      ['Gunneswara Rao, Chief Financial Officer', 'Leads the working-capital programme (172 → 59 days)'],
      ['Company secretary', MG.cs],
    ], source: 'AR FY26 (Board\'s report, remuneration ratios); Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Comment'], wide: [2], rows: [
      ['Disclosure', 'GREEN', 'Quarterly calls with transcripts, numerical guidance, sector revenue and order book by sector'],
      ['Audit', 'GREEN', 'S.R. Batliboi & Associates; unqualified opinion; one key audit matter (revenue recognition)'],
      ['Compliance', 'AMBER', 'Secretarial audit FY26: two insider-trading code breaches by designated persons (profits disgorged, penalty ₹30,836), a one-day late XBRL filing (NSE fine ₹5,000); books not backed up daily in India for five months'],
      ['Pay', 'GREEN', 'MD ₹3.10 cr (94x the median employee), ~3% of FY26 profit'],
      ['Promoter alignment', 'AMBER', 'Promoter holding fell from ~50% to 29% since listing'],
      ['Capital allocation', 'AMBER', 'Capex ahead of orders has paid off in FY26-27; ROE below the cost of equity in FY24-26; no dividend since FY22'],
      ['Customer dependence', 'AMBER', 'One customer at 73% of revenue; contract terms under NDA'],
    ], source: 'AR FY26 (Board\'s report pp. 96-97, secretarial audit report p. 103, note 42); GAM Research' } },
    { callout: '**Our overall governance flag is AMBER.** Nothing we found is serious on its own, and MTAR is more open with investors than most small-caps. But the compliance lapses sit in the same year as a large rise in the share price, and a shrinking promoter stake with no dividend means minority shareholders rely on the market, not on cash returns.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue ${F.salesGrowth.map(g => pc(g)).join(' / ')}, EPS ~${Math.round(epsCagr)}% a year to FY29E, between the two brokers we can see`,
  blocks: [
    { p: 'We forecast revenue by sector (clean energy, products, aerospace and defence, nuclear) and model the margin at group level, because MTAR discloses no sector profits. FY27E follows the guidance (+80%, 24% EBITDA margin); FY28E reflects the orders already booked for FY28 and Phase 3 capacity; FY29E slows to +35%. Depreciation is 6% of gross block, other income ₹10-20 cr (no currency gains assumed), finance cost from the actual run-rate (₹{{F.interest.0|num}} cr in FY27E, falling), tax 25.5% and no dividend.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts show net cash (negative = net debt), with working capital held at FY26\'s ~47% of revenue by the engine.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'Date', 'Revenue FY27E', 'Revenue FY28E', 'EBITDA margin FY28E', 'EPS FY27E', 'EPS FY28E', 'GAM vs broker, FY28E EPS'], rows: [
      ['Motilal Oswal', '30-Jul-26', n0(mosl.revenue.FY27E), n0(mosl.revenue.FY28E), `${mosl.ebitdaMargin.FY28E}%`, n1(mosl.eps.FY27E), n1(mosl.eps.FY28E), gap(F.eps[1], mosl.eps.FY28E)],
      ['Arihant Capital', '31-Jul-26', n0(arihant.revenue.FY27E), n0(arihant.revenue.FY28E), `${arihant.ebitdaMargin.FY28E}%`, n1(arihant.eps.FY27E), n1(arihant.eps.FY28E), gap(F.eps[1], arihant.eps.FY28E)],
      ['JM Financial (implied FY29E EPS ~₹223)', '8-Sep-26', '–', '–', '–', '–', '–', '–'],
      { hl: true, cells: ['**GAM Research**', '**30-Sep-26**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.ebitdaMargin.1|pct}}**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '–'] },
    ], source: 'Motilal Oswal and Arihant Capital result updates (PDFs); JM Financial via Business Today (8-Sep-2026; EPS implied from ₹9,375 / 42x).' } },
    { callout: `Our FY28E EPS of ₹{{F.eps.1|num}} sits between Arihant's ₹${n1(arihant.eps.FY28E)} and Motilal Oswal's ₹${n1(mosl.eps.FY28E)}. The difference with MOSL is revenue: it has ₹${n0(mosl.revenue.FY28E)} cr in FY28E (+71%), we have ₹{{F.sales.1|num}} cr (+55%), because we do not assume Phase 3 capacity runs full in its first year. Our FY29E EPS of ₹{{F.eps.2|num}} is a little below Arihant's ₹${n1(arihant.eps.FY29E)} and well below JM's implied ~₹223. Where we differ most is not earnings but the multiple: the brokers apply 42-50x; the stock's own history says 61x.` },
  ],
};

module.exports = { quality, ownership, governance, forecasts };
