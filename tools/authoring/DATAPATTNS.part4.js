// Data Patterns report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts.
const X = require('./DATAPATTNS.ctx');
const { C, D, F, A, AS, n0, n1, pc, rup, SQ, b, BL, YRS, LINES, LNAME, blSum, lineShare, lineGr, shortDate } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), Q1 = C.q1fy27, G = C.guidance, F26 = C.fy26;
const yo = k => pc((q1[k] / q0[k] - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +17%, profit −14%, margin 27%; guidance kept, margin range widened down',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), yo('rev')],
      ['Gross margin (company)', '79.8%', `${Q1.grossMarginPct}%`, '−90bp'],
      ['EBITDA', n0(q0.ebitda), n0(q1.ebitda), yo('ebitda')],
      ['EBITDA margin (Screener)', `${n1(q0.opm)}%`, `${n1(q1.opm)}%`, `${Math.round((q1.opm - q0.opm) * 100)}bp`],
      ['Other income', n0(q0.otherIncome), n0(q1.otherIncome), yo('otherIncome')],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${yo('pat')}**`] },
      ['Orders won in the quarter', n0(Q1.ordersQ1fy26), n0(Q1.orders), pc((Q1.orders / Q1.ordersQ1fy26 - 1) * 100)],
      ['Order book (period end)', '814', n0(Q1.orderBookEnd), pc((Q1.orderBookEnd / 814 - 1) * 100)],
    ], source: 'Screener.in (quarters); Q1FY27 investor presentation (30-Jul-2026)' } },
    { bullets: [
      `**Revenue held back by customers.** "Products are ready, but inspection team doesn't come" (CMD): Q1 revenue (₹${n0(q1.rev)} cr) was 13% of our FY27E. Management: "we are not a quarter-to-quarter business… we are a yearly business."`,
      `**Costs ran ahead.** Employee cost ₹${Q1.employeeCost} cr (+17%) as 82 engineers joined in the quarter; other expenses +64% (repairs during a facility revamp and a ~₹2 cr provision on long-standing receivables). Gross margin stayed at ${Q1.grossMarginPct}%, so the margin fall is about fixed costs over a small quarter.`,
      `**Orders.** ₹${n0(Q1.orders)} cr in Q1 (development 63%), ~₹109 cr more in July (₹226 cr+ from April to the end of July); ₹${n0(Q1.negotiated)} cr negotiated but unsigned.`,
    ] },
    { exhibit: { type: 'table', title: 'FY27 guidance (May-2026, repeated 31-Jul-2026)', head: ['Item', 'Guidance', 'Our model'], wide: [1], rows: [
      ['Revenue growth', rup(G.fy27Revenue), `+${n1(F.salesGrowth[0])}% (₹{{F.sales.0|num}} cr)`],
      ['EBITDA margin', `${rup(G.fy27MarginJul)}; ${rup(G.fy27MarginMay)}`, '{{F.ebitdaMargin.0|pct}} (Screener basis)'],
      ['Order inflow', rup(G.orders), 'Not a model input; drives FY28-29E revenue'],
      ['Capex', rup(G.capex), `₹${n0(AS.capex[0])} cr / ₹${n0(AS.capex[1])} cr in FY27-28E`],
      ['Order book goal', rup(G.orderBookGoal), 'Firm book ~1x revenue today'],
    ], source: 'Q4FY26 call (15-May-2026); Q1FY27 call (31-Jul-2026) and presentation' } },
    { callout: '**Why it matters:** management beat its revenue guidance in FY26 (+31% vs 20-25% guided), helped by large Q2 and Q4 deliveries. But the margin guide was lowered within ten weeks and the first quarter of the year missed brokers\' estimates by half (Motilal Oswal expected ₹260 cr of revenue). We use the bottom of the revenue range and a margin a little below its middle.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit, but capitalised development and weak cash conversion',
  blocks: [
    { bullets: [
      `**Cash lags profit.** Operating cash flow was ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over FY22-26 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit (${Math.round(A.cfo.slice(-5).reduce((s, x) => s + x, 0) / A.pat.slice(-5).reduce((s, x) => s + x, 0) * 100)}%); negative in FY23 and FY25. Receivables rose from ₹${n0(A.receivables[b - 4])} cr to ₹${n0(A.receivables[b])} cr in four years; all are "considered good and recoverable" (AR), and the first provision appeared in Q1FY27 (~₹2 cr).`,
      `**Development cost is capitalised.** ₹${F26.capitalisedDevelopmentFy25} cr was capitalised in FY25 and is being amortised; intangible assets under development rose from ₹${n1(F26.intangiblesUnderDevMar25)} cr to ₹${n1(F26.intangiblesUnderDevMar26)} cr in FY26 (AR). Capitalising ~₹25 cr a year adds ~2.5pp to the reported EBITDA margin compared with expensing it. It is allowed under Ind AS 38 if the products are likely to earn revenue, but the payoff (jammer pods, radars) is not yet contracted.`,
      `**Revenue recognition on development contracts** follows milestones and customer acceptance, which explains the quarterly swings (Q2FY26 ₹307 cr at a 22% margin on a strategic radar contract "taken at a lower margin"; Q4FY26 ₹345 cr at 56%).`,
      `**Other income is treasury income**: ₹28 cr in FY26 (interest ₹9.7 cr, mutual-fund gains ₹22.2 cr, fair-value loss ₹7.0 cr), down from ₹46 cr as the IPO/QIP cash was used. Exceptional items are tiny (a ₹3 cr additional employee-benefit provision in Q3FY26).`,
      '**Disclosure is decent for its size:** quarterly presentations with order-book, product and contract-type splits; but no R&D expense line, no customer split in numbers for full years, and no order-by-order margin.',
    ] },
    { callout: '**Accounting flag: AMBER.** A Big-4 auditor (Deloitte Haskins & Sells), no qualifications in the FY26 report, a net-cash balance sheet and no related-party concerns that we found. AMBER because profit has not turned into cash for five years and because capitalised development flatters EBITDA while the products it funds are still in trials.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The founder S. Rangarajan and family (promoters) own ${OH.categoriesPct.promoter}% (Jun-2026), unchanged since the Mar-2023 QIP diluted them from 45.6%. Foreign investors held ${OH.categoriesPct.fii}% and domestic institutions ${OH.categoriesPct.dii}% at Jun-2026 (mutual funds ${OH.categoriesMar26.mutualFunds}% and insurers ${OH.categoriesMar26.insurance}% at Mar-2026); individuals and others ~${n1(OH.categoriesPct.public)}%, among ~${n1(OH.shareholders / 1e5)} lakh shareholders. Directors and key managers other than the promoters hold ~${n1(OH.categoriesMar26.directors + OH.categoriesMar26.kmp)}% (AR).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding by category', head: ['Category', '31-Mar-2026', '30-Jun-2026'], rows: [
    ['Promoters (founder family)', '42.41%', `${OH.categoriesPct.promoter}%`],
    ['Foreign portfolio investors', `${OH.categoriesMar26.fpi}%`, `${OH.categoriesPct.fii}%`],
    ['Mutual funds and insurers', `${n1(OH.categoriesMar26.mutualFunds + OH.categoriesMar26.insurance)}%`, `${OH.categoriesPct.dii}% (all DIIs)`],
    ['Directors and KMP (non-promoter)', `${n1(OH.categoriesMar26.directors + OH.categoriesMar26.kmp)}%`, 'n.a.'],
    ['Resident individuals and others', `${n1(OH.categoriesMar26.residentIndividuals + OH.categoriesMar26.others)}%`, `${OH.categoriesPct.public}% (public)`],
  ], source: rup(OH.src) } },
  { callout: '**Our read:** a founder-led company with aligned owners (no sales by promoters since listing that we found) and a large retail base (a third of the shares), which helps explain how far the price moves on each quarter. Named institutional holders at Jun-2026 were not available in our sources.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder-led and transparent on orders, but key-person risk and a small independent board',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], wide: [1], rows: C.management.map(r => r.map(rup)), source: 'AR FY26 (remuneration ratios); call transcripts' } },
    { verdicts: [
      ['Audit and accounts', 'Good', rup(C.board), 'No red flags; watch capitalised development.'],
      ['Promoter pay', 'Fair', 'CMD 19.75x and two other executive directors ~16x the median employee (AR FY26); increases 6.6-7.5% in FY26.', 'Not excessive for the size.'],
      ['Board independence', 'Adequate', 'Four of eight directors independent; three executives, two of them promoters.', 'Meets the rules; a founder-dominated board.'],
      ['Guidance and disclosure', 'Mixed', 'Quarterly presentations with order data; revenue guidance met in FY25-26; timelines for big orders repeatedly slipped; margin guide cut in July.', 'Treat order timelines as optimistic.'],
      ['Capital allocation', 'Fair', 'IPO and QIP money spent largely as stated (₹37.65 cr of QIP left at Mar-26); one small, adjacent acquisition (STAC, ₹10 cr); ~20% payout.', 'No empire-building; but cash consumption is high.'],
      ['Key-person risk', 'Watch', 'The founder-CMD sets technology direction and speaks for the company on every call.', 'Succession is not discussed in our sources.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; company calls; GAM Research' },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue ~21% a year, EPS ~${Math.round(X.epsCagr)}% a year, below the street`,
  blocks: [
    { p: 'We forecast revenue by product line, then a company-level EBITDA margin (Data Patterns reports one segment), depreciation on the gross block, treasury income at 5.5% on net cash, investments and margin money, tax at 25.5% and a 21% payout. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet, which recalculates this report\'s target price.' },
    { exhibit: { type: 'table', title: 'Revenue build by product line (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'FY26-29E a year'], rows: [
      ...LINES.map(k => [LNAME[k], n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k])), `${Math.round((Math.pow(BL.FY29E[k] / BL.FY26[k], 1 / 3) - 1) * 100)}%`]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${Math.round((Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100)}%**`] },
      ['Radar share', `${Math.round(lineShare('FY26', 'radar'))}%`, ...YRS.map(y => `${Math.round(lineShare(y, 'radar'))}%`), ''],
    ], source: 'Q1FY27 presentation (FY26 split); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net, incl. margin money)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years (Screener basis, excl. margin money); forecasts are net of leases and include ₹93 cr of margin money.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'GAM FY28E vs broker'], rows: [
      ['**GAM Research**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', ''],
      ...SE.map(s => [`${s.broker} (${shortDate(s.date)})${s.epsDerived ? ' (from PAT)' : ''}`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: 'ICICI Direct (2-Aug-2026); Motilal Oswal via DSIJ (31-Jul-2026; EPS = PAT ÷ 5.60 cr shares); JM Financial via Whalesbook (20-May-2026)' } },
    { callout: `Our FY27E EPS (₹{{F.eps.0|n1}}) grows only ${Math.round(F.epsGrowth[0])}% because we take the margin from ${n1(A.ebitdaMargin[b])}% to {{F.ebitdaMargin.0|pct}} and other income stays near ₹30 cr; FY28-29E EPS grows ~${Math.round((F.eps[2] / F.eps[0]) ** 0.5 * 100 - 100)}% a year with revenue. The street (ICICI Direct, Motilal Oswal) has ~25% revenue growth and ~40% margins: the gap is mostly margin (~3pp) and FY28 revenue (~6%).` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
