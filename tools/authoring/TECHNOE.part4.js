// TECHNOE report, part 4: Q1FY27 and outlook, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./TECHNOE.ctx');
const { C, D, F, A, AS, n0, n1, n2, pc, rup, b, ix, BL, YRS, LINES, blSum, sd, Q1, FY26, TR, ONE_OFF } = X;
const S1 = Q1.standalone, B = FY26.balance;
const NAME = { epc: 'EPC (transmission, substations, FGD, distribution, meter installation)', meterIncome: 'Smart-meter financing income', dc: 'Data centres', power: 'Sale of wind power' };

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Momentum', title: 'Q1FY27: revenue +20%, EPS −31%: the EPC business grew, the treasury shrank and depreciation arrived',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n1(Q1.revenuePrev), n1(Q1.revenue), pc((Q1.revenue / Q1.revenuePrev - 1) * 100)],
      ['EBITDA', n1(Q1.ebitdaPrev), n1(Q1.ebitda), pc((Q1.ebitda / Q1.ebitdaPrev - 1) * 100)],
      ['EBITDA margin', `${n1(Q1.ebitdaMarginPrev)}%`, `${n1(Q1.ebitdaMargin)}%`, `−${Math.round((Q1.ebitdaMarginPrev - Q1.ebitdaMargin) * 100)}bp`],
      ['Other income', n1(Q1.otherIncomePrev), n1(Q1.otherIncome), pc((Q1.otherIncome / Q1.otherIncomePrev - 1) * 100)],
      ['Depreciation', n1(Q1.depreciationPrev), n1(Q1.depreciation), pc((Q1.depreciation / Q1.depreciationPrev - 1) * 100)],
      ['Profit before tax', n1(Q1.pbtPrev), n1(Q1.pbt), pc((Q1.pbt / Q1.pbtPrev - 1) * 100)],
      { hl: true, cells: ['**Net profit, continuing operations**', `**${n1(Q1.patContinuingPrev)}**`, `**${n1(Q1.patContinuing)}**`, `**${pc((Q1.patContinuing / Q1.patContinuingPrev - 1) * 100)}**`] },
      ['EPS (₹, incl. discontinued in Q1FY26)', n2(Q1.epsPrev), n2(Q1.eps), pc((Q1.eps / Q1.epsPrev - 1) * 100)],
      ['Standalone EBITDA margin', '15.38%', `${S1.ebitdaMargin}%`, `−${Math.round((15.38 - S1.ebitdaMargin) * 100)}bp`],
      ['Order book (period end)', n0(Q1.orderBookMar26) + ' (Mar-26)', n0(Q1.orderBook), ''],
    ], source: 'Techno Q1FY27 presentation (12-Aug-2026); Screener.in' } },
    { bullets: [
      `**Revenue.** Standalone revenue +25% to ₹${n1(S1.revenue)} cr on transmission EPC and meter installation; consolidated +20%. Management says Q1 is usually about 15% of the year.`,
      `**Margin.** Standalone EBITDA margin ${S1.ebitdaMargin}% (15.38% a year earlier) on transformer and CRGO steel costs, inside the guided 13-14%. Consolidated ${n1(Q1.ebitdaMargin)}% is higher because the smart-meter companies book financing income at almost no cost.`,
      `**Below EBITDA.** Other income fell to ₹${n1(Q1.otherIncome)} cr as QIP money went into data centres, smart meters and transmission assets; depreciation tripled to ₹${n1(Q1.depreciation)} cr as Chennai and the edge sites went live; Q1FY26 also had about ₹2 a share from the discontinued wind business.`,
      `**Guidance.** ${rup(Q1.guidance)}.`,
      `**Monetisation.** ${rup(Q1.monetisation)}.`,
    ] },
    { exhibit: { type: 'table', title: 'What management says and what we assume', head: ['Item', 'Management', 'GAM FY27E', 'Why we differ'], wide: [3], rows: [
      ['Revenue', '₹4,000 cr or more (standalone basis)', '{{F.sales.0|num}} cr (consolidated)', 'We meet the guide; Q1 +20%'],
      ['EBITDA margin', '13-14% (standalone)', '{{F.ebitdaMargin.0|pct}} (consolidated)', 'Consolidated runs ~1-2pp above standalone on meter financing income'],
      ['Data-centre revenue', '₹40-50 cr', `₹${BL.FY27E.dc} cr`, 'Low end: Chennai has filled slowly'],
      ['EPS', 'Rs60 (May-2026, ICICI Direct); "growth no less than 25%" (Aug)', '₹{{F.eps.0|n1}}', 'Our other income falls with the treasury; the targets were given with standalone guidance'],
      ['Capex', '~₹1,000 cr data centres; no more for meters', '₹{{F.capex.0|num}} cr', 'Chennai phase 2 only part-spent in FY27'],
    ], source: 'Q1FY27 call (12-Aug-2026); ICICI Direct (29-May-2026); GAM Research' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts, but profit has leaned on treasury income and one-offs, and cash has lagged',
  blocks: [
    { bullets: [
      `**Treasury income is a quarter of profit.** Continuing other income was ₹${n1(FY26.otherIncome)} cr in FY26 (mutual-fund dividends ₹${FY26.otherIncomeSplit.mfDividends} cr, gains on investments ₹${FY26.otherIncomeSplit.gainsOnInvestments} cr, interest ₹${FY26.otherIncomeSplit.interest} cr): ${Math.round(FY26.otherIncome / FY26.pbtContinuing * 100)}% of continuing profit before tax. It is real but it is not EPC profit, and it shrinks as the cash is spent.`,
      `**One-offs in history.** The wind-farm sale gain (FY23, ₹${ONE_OFF[2023]} cr after tax, 29% of that year's profit) and late-payment surcharges (₹${ONE_OFF[2025]} cr in FY25, ₹${ONE_OFF[2026]} cr in FY26) are booked as discontinued operations, inside Screener's net profit and EPS. We strip them for the multiple.`,
      `**Cash conversion.** Cash from operations was ₹${n0(A.cfo[ix('FY24')])} cr, ₹${n0(A.cfo[ix('FY25')])} cr and ₹${n0(A.cfo[b])} cr in FY24-26 against net profit of ₹${n0(A.pat[ix('FY24')])} cr, ₹${n0(A.pat[ix('FY25')])} cr and ₹${n0(A.pat[b])} cr. FY26's outflow is mostly the smart-meter build (contract assets +₹${n0(B.contractAssets - B.contractAssetsPrev)} cr, receivables +₹${n0(B.tradeReceivables - B.tradeReceivablesPrev)} cr): revenue booked now, cash over ten years.`,
      `**Revenue on estimates.** EPC revenue is recognised over time on estimated cost to complete; the auditor (${rup(FY26.auditor)}) lists this as a key audit matter. Opinion unmodified, with an emphasis of matter on ₹89.6 cr of old receivables (Afghanistan, Bengal Energy).`,
      '**Standalone vs consolidated.** The company leads with standalone figures, which include interest and dividends from its own smart-meter subsidiaries (FY26 standalone PAT ₹516.8 cr vs consolidated ₹473.8 cr). We use consolidated throughout.',
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing suggests misstatement and the auditor\'s opinion is clean. The amber is for the mix: a quarter of profit from the treasury, recurring "one-off" gains, negative operating cash in two of the last three years, and headline figures presented on the more flattering standalone basis.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group (P.P. Gupta family companies) owns ${n1(OH.categoriesPct.promoter)}% (June 2026), with no pledge. Domestic institutions hold ${OH.categoriesPct.dii}%, foreign investors ${OH.categoriesPct.fii}% and the public ${OH.categoriesPct.public}%, across ${n1(OH.shareholders / 1e5)} lakh shareholders. ${rup(OH.trend)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Top ten holders (AR FY26)', head: ['Holder', 'Stake'], wide: [0], rows: OH.namedMar26.map(([n, p]) => [n, `${p.toFixed(2)}%`]), source: rup(OH.src) } },
  { exhibit: { type: 'table', title: 'The share price since the re-rating began', head: ['Date', 'Event and weekly close'], wide: [1], rows: D.stockEvents.map(r => r.map(rup)), source: 'Screener.in weekly closes; NSE close on 30-Sep-2026; company filings' } },
] });

const MG = C.management;
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an unpaid founder-chairman and clean related-party dealings; guidance and disclosure are the weak points',
  blocks: [
    { verdicts: [
      ['Board and control', 'Adequate', rup(`${MG.chairman}. ${MG.board}.`), 'Three independent directors left in FY26; reasons are not given in the report, and we draw no inference'],
      ['Management', 'Adequate', rup(`${MG.ceo}. CFO: ${MG.cfo}.`), 'Family-run with a long record; key-person dependence'],
      ['Audit and accounts', 'Good', rup(FY26.auditor), 'Unmodified opinion; emphasis of matter on old receivables'],
      ['Related parties', 'Good', 'Dealings with promoter companies are small (other expenses ₹0.50 cr in FY26, dividends aside); large flows are with own subsidiaries and eliminate on consolidation', 'No sign of value leaving the company'],
      ['Capital allocation', 'Mixed', 'Buybacks in FY22-23 near ₹290; QIP at ₹1,440 in 2024; cash now going into data centres earning little so far', 'Raised equity near the top; the data-centre bet is unproven'],
      ['Guidance record', 'Weak', 'FY26 revenue target ₹3,500 cr (Nov-2025, JM) vs ₹3,252 cr delivered; EPS targets of ₹50 (FY26) and ₹60 / 75 (FY27-28) set and later not repeated; margin guide cut from 15-16% to 13-14%', 'We forecast below management and treat targets as aspirations'],
      ['Disclosure', 'Thin', 'No Q4FY26 call transcript; data-centre revenue and margin not disclosed; standalone figures emphasised', 'The new business cannot be tracked from the accounts'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (related-party note, secretarial audit, auditor\'s report); JM Financial (16-Nov-2025); ICICI Direct (29-May-2026); Q1FY27 call; GAM Research' },
    { p: rup(C.governance) },
    { callout: '**Governance flag: AMBER.** No regulatory action, qualification or pledge, and the founder takes no salary. The amber is for a guidance record that has slipped, thin disclosure on data centres and board turnover in FY26.' },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +23% / 18% / 14%; EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}, below the street`,
  blocks: [
    { p: `We build revenue by business, then apply one consolidated EBITDA margin, depreciation at ${AS.depRateOnGrossBlock}% of gross block, other income at ${AS.treasuryYield[0]}% on opening net treasury (which falls as capex is spent), finance costs of ₹${AS.interest.join(' / ')} cr (mostly bank-guarantee commission), tax at ${AS.taxRate[0]}-${AS.taxRate[2]}% and a ${AS.payout[0]}% payout. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'table', title: 'Revenue build by business (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...LINES.map(k => [NAME[k], n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k]))]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'AR FY26 revenue note (FY26); GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Other income: built from the treasury (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Opening net treasury', n0(A.cashAndInvestments[b - 1] - A.borrowings[b - 1]), ...TR.slice(0, 3).map(n0)],
      ['Yield', `${n1(FY26.otherIncome / (A.cashAndInvestments[b - 1] - A.borrowings[b - 1]) * 100)}%`, ...AS.treasuryYield.map(y => `${y}%`)],
      { hl: true, cells: ['**Other income (continuing)**', `**${n1(FY26.otherIncome)}**`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
    ], source: 'AR FY26 note 25; Q1FY27 run-rate ₹29 cr; GAM Research' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'GAM vs broker'], rows: [
      { hl: true, cells: ['**GAM Research**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', ''] },
      ...SE.map(s => [`${s.broker} (${sd(s.date)})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', s.eps.FY28E ? n1(s.eps.FY28E) : '–', s.eps.FY28E ? `FY28E ${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}` : `FY27E ${pc((F.eps[0] / s.eps.FY27E - 1) * 100)}`]),
    ], source: 'ICICI Direct (29-May-2026), Ajcon Global (17-Aug-2026)' } },
    { callout: `**Why we are below ICICI Direct.** Its FY28E EPS is ₹58.2; ours ₹${n1(F.eps[1])}. Revenue is close (₹4,812 cr vs our ₹${n0(F.sales[1])} cr) and so is margin (15.1% vs {{F.ebitdaMargin.1|pct}}). The gap is below EBITDA: ICICI Direct has other income rising to ₹165 cr while its own cash-flow forecast sells ₹1,050 cr of investments to fund ₹1,400 cr of capex; we let other income fall to ₹{{F.otherIncome.1|num}} cr as the treasury is spent. Ajcon's FY27E (₹41.17) is close to ours. Management's EPS targets (₹60 / 75) were given alongside standalone revenue guidance (ICICI Direct; Nuvama called the guidance standalone in May-2025), and standalone profit includes interest from the company's own subsidiaries.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
