// Hitachi Energy India report, part 4: Q1FY27 momentum, earnings quality & the parent, ownership, governance, forecasts vs street.
const X = require('./POWERINDIA.ctx');
const { C, D, F, A, AS, n0, n1, pc, rup, SQ, b, BL, YRS, blSum, sd, Q1, FY26 } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), RP = C.relatedParty;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Momentum', title: 'Q1FY27: revenue +69%, PAT +124%, base orders +26%; gross margin was the soft spot',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), pc((q1.rev / q0.rev - 1) * 100)],
      ['Operational EBITDA (company)', n1(q0.opEbitda), n1(q1.opEbitda), pc((q1.opEbitda / q0.opEbitda - 1) * 100)],
      ['Operational EBITDA margin', '11.5%', `${n1(Q1.opEbitdaMargin)}%`, '+450bp'],
      ['EBITDA, Screener basis (incl. FX)', n0(q0.ebitda), n0(q1.ebitda), pc((q1.ebitda / q0.ebitda - 1) * 100)],
      ['Material cost (% of revenue)', `${Q1.materialPctQ1FY26}%`, `${Q1.materialPct}%`, '+380bp (mix)'],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${pc((q1.pat / q0.pat - 1) * 100)}**`] },
      ['Orders (incl. HVDC)', n0(q0.orders), n0(Q1.orders), `${pc((Q1.orders / q0.orders - 1) * 100)}; ex-HVDC +26%`],
      ['Order backlog (30-Jun)', n0(q0.orderBookEnd), n0(Q1.orderBook), pc((Q1.orderBook / q0.orderBookEnd - 1) * 100)],
    ], source: 'Q1FY27 presentation and call (7-Aug-2026); Screener.in' } },
    { bullets: [
      `**Execution drove it.** Revenue ₹${n0(Q1.revenue)} cr (+${Q1.revenueYoY}%) from the backlog, with "some contribution" from HVDC; employee cost fell to ${Q1.employeePct}% of revenue (9.8% a year earlier). An unrealised FX loss of ₹36 cr sat in the Screener-basis EBITDA (${n1(q1.opm)}% margin).`,
      '**Gross margin fell** ~380bp YoY (material 59.4% vs 55.6%) on product mix; the CFO says it improved QoQ and is "consistent" with the March year-end. Q4FY26 was 63.1%.',
      `**Orders**: ₹${n0(Q1.orders)} cr, of which ~₹1,700 cr European offshore HVDC work; first BESS project, a 100 GW solar-park GIS/GIB package, multiple hyperscaler data-centre orders; transmission and rail weak on timing. Exports ~25% of revenue and backlog.`,
      '**No numeric guidance.** Management repeats "double-digit EBITDA margin" and multi-year growth; a greenfield HVDC award is expected within ~6 months; 60-65% of orders carry commodity pass-through.',
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality & the parent', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts, but a large flow of money to and from the parent',
  blocks: [
    { exhibit: { type: 'table', title: 'Dealings with the Hitachi group (₹ crore)', head: ['', 'FY25', 'FY26', '% of FY26 revenue'], rows: [
      ['Sales to group companies', n0(RP.fy25.salesToGroup), n0(RP.fy26.salesToGroup), `${n1(RP.fy26.salesToGroup / FY26.revenue * 100)}%`],
      ['Purchases from group companies', n0(RP.fy25.purchasesFromGroup), n0(RP.fy26.purchasesFromGroup), `${n1(RP.fy26.purchasesFromGroup / FY26.revenue * 100)}%`],
      ['Royalty and technology fees (to Hitachi Energy Ltd)', n0(RP.fy25.royaltyTechFee), n0(RP.fy26.royaltyTechFee), `${n1(RP.fy26.royaltyTechFee / FY26.revenue * 100)}%`],
      ['IT, engineering, management and other services', n0(RP.fy25.itMgmtServices), n0(RP.fy26.itMgmtServices), `${n1(RP.fy26.itMgmtServices / FY26.revenue * 100)}%`],
      ['Dividend paid to the parent', '12.7', n1(RP.fy26.dividendToParent), ''],
    ], source: 'AR FY26 note 39 (related party disclosures)' } },
    { bullets: [
      `**The parent's take.** Royalty, technology, IT and management fees were ₹${n0(RP.fy26.royaltyTechFee + RP.fy26.itMgmtServices)} cr in FY26, ~${n1((RP.fy26.royaltyTechFee + RP.fy26.itMgmtServices) / FY26.revenue * 100)}% of revenue and ~${Math.round((RP.fy26.royaltyTechFee + RP.fy26.itMgmtServices) / (FY26.pbtBeforeExceptional) * 100)}% of profit before tax, against a ₹19 cr dividend to the parent. On MOSL's narrower definition (royalty, technology, trade-mark, IT and management fees) the share of revenue fell from 7.8% in FY25 to 6.5% in FY26, which helped the margin; management says royalty must continue because new technologies (data centres, BESS) come from the parent.`,
      `**Group trade is big but explained.** ₹${n0(RP.fy26.salesToGroup)} cr of sales (${Math.round(RP.fy26.salesToGroup / FY26.revenue * 100)}% of revenue) went to Hitachi companies (USA ₹582 cr, Sweden ₹277 cr): global feeder factories and allocated export markets. Purchases from Sweden (₹600 cr), Czech Republic (₹259 cr) and Vietnam (₹197 cr) are raw materials, components and project items bought from group factories (AR note 39). Material RPTs with Hitachi Energy Sweden AB (up to ₹2,000 cr for FY26) needed a shareholder vote (6th AGM, 20-Aug-2025).`,
      '**Other income is plain interest** (₹238 cr on bank deposits in FY26) on QIP and operating cash; ₹2,007 cr of QIP money was still unspent at Mar-2026 and the auditor notes "certain delays" in using it. FX swings sit inside operating costs (₹60 cr loss in Q1FY27, a ₹39 cr gain in FY25).',
      `**Exceptional items are small**: ₹${n0(-FY26.exceptional)} cr for the new labour codes in Q3FY26 (₹41 cr after tax). Revenue on projects is recognised over time (contract assets ₹${n0(FY26.contractAssets)} cr); warranty provisions rose to ₹223 cr; loss-order provisions ₹14 cr.`,
    ] },
    { callout: '**Accounting flag: AMBER.** S.R. Batliboi audits clean accounts with little judgement risk beyond percentage-of-completion revenue, and the profit recovery is operational. The amber is for the parent: nearly a quarter of revenue and over a quarter of costs are with group companies, royalty and service fees take ~7% of revenue, export allocation is decided in Zurich, and HVDC order values are not disclosed. Minority shareholders depend on the arm\'s-length test of the audit committee.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Hitachi Energy Ltd (Zurich) owns ${OH.categoriesPct.promoter}% (3,17,86,256 shares, no pledge), down from 75% only because of the Mar-2025 QIP. At Jun-2026 foreign investors held ${OH.categoriesPct.fii}%, domestic institutions ${OH.categoriesPct.dii}% (mutual funds 3.51%) and individuals and others ${OH.categoriesPct.public}%, across ~${n0(OH.shareholders)} shareholders. ${rup(OH.trend)}: foreign funds have been the buyers.` },
  ...base.blocks,
  { callout: '**Free float:** only ~28.7% of the shares are not held by the parent, and at the 30-Sep price that float is worth ~₹39,000 cr. Minimum public shareholding rules cap the parent at 75%, so it could add ~3.7 points; it has given no sign of buying or selling. The low float is one reason the stock trades at a premium and moves sharply on flows (it fell 20% from its May-2026 high to 30-Sep).' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professionally run subsidiary with clean audits; the parent sets the terms',
  blocks: [
    { verdicts: [
      ['Board and audit', 'Adequate', 'Three independent directors (Akila Krishnakumar, Mukesh Butani, Meena Ganesh), two promoter nominees, the MD; S.R. Batliboi in its second five-year term; CRISIL AAA.', 'Standard MNC-subsidiary governance.'],
      ['Related parties', 'Watch', 'Royalty ₹242 cr, services ₹361 cr, group sales ₹1,928 cr, purchases ₹1,350 cr (FY26); material RPTs put to shareholders.', 'Value transfer risk is structural; disclosure is complete but terms are not.'],
      ['Execution record', 'Good, recent', 'Mumbai VSC HVDC commissioned on time; margin 5.7% → 15.4% in three years; receivable days 125 → 86.', 'FY27-29 (two 6 GW links at once) is the test.'],
      ['Capital allocation', 'Mixed', 'QIP at ₹11,507 raised ₹2,521 cr; 81% unspent after a year; ₹4,000 cr capex plan; token dividend (~4% payout).', 'Capex is sensible; idle cash and a tiny payout dilute ROE.'],
      ['Disclosure', 'Weak', 'No HVDC order values, no backlog split, no guidance ("you should please respect that"); good call transcripts.', 'Hard to model HVDC margins and timing.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; CRISIL (19-Jun-2026); GAM Research' },
    { p: `Management: ${C.management.map(([nm, r]) => `${nm} (${r})`).join(', ')}. Key managerial pay ₹${n1(C.kmpPay)} cr in FY26 (short-term benefits). The board approved the ₹2,000 cr Karjan factory in May-2026 and shareholders approved participation in the global Hitachi employee share plans at the Aug-2026 AGM.` },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue ~31% a year, EPS ~${Math.round(X.epsCagr)}% a year to FY29E, below the street`,
  blocks: [
    { p: `We forecast revenue in two lines (base business and HVDC), then a company-level EBITDA margin (Screener basis, which includes FX), depreciation at ${AS.depRateOnGrossBlock}% of gross block, interest income at ${AS.treasuryYield[0]}% on net cash, interest cost of ₹${AS.interest[0]}-${AS.interest[2]} cr (leases), tax at ${AS.taxRate[0]}% and a ${AS.payout[0]}% payout. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet, which recalculates this report's target.` },
    { exhibit: { type: 'table', title: 'Revenue build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Base business', n0(BL.FY26.base), ...YRS.map(y => n0(BL[y].base))], ['HVDC', n0(BL.FY26.hvdc), ...YRS.map(y => n0(BL[y].hvdc))],
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'Q4FY26 call (FY26 HVDC); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: net of leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts are net of lease liabilities.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs broker'], rows: [
      ['**GAM Research**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}', ''],
      ...SE.map(s => [`${s.broker} (${sd(s.date)})${s.epsDerived ? '*' : ''}`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: 'MOSL (7-Aug-2026), PL (8-Aug-2026), Emkay (9-Aug-2026), IDBI Capital (Business Today, 14-Aug-2026). *Derived: Emkay from its PAT ÷ 4.457 cr shares (its printed EPS row uses a wrong share count); IDBI from target ÷ 75x.' } },
    { callout: '**Why we are below the street:** our revenue is close to MOSL and Emkay (FY28E ₹{{F.sales.1|num}} cr vs ₹14,741 cr and ₹14,722 cr; PL ₹17,099 cr), but our margin is lower ({{F.ebitdaMargin.1|pct}} in FY28E, Screener basis incl. FX, vs 19.0% for MOSL before FX and 19.8% for Emkay). We do not assume the FY26 repricing keeps going: Q1FY27 gross margin fell 380bp, HVDC and BESS are early-stage revenue, and new Chinese and domestic capacity arrives from FY27-28. Each 1pp of FY28E margin is worth ~₹25 of EPS.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
