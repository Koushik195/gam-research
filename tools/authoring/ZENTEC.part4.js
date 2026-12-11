// Zen Technologies report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts.
const X = require('./ZENTEC.ctx');
const { C, D, F, A, AS, n0, n1, pc, rup, SQ, b, BL, YRS, LINES, LNAME, blSum, sd, Q1, FY26, G, ST } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27');
const yo = key => pc((q1[key] / q0[key] - 1) * 100);
const ix = l => A.labels.indexOf(l);
const cfo3 = ['FY24', 'FY25', 'FY26'].reduce((s, l) => s + A.cfo[ix(l)], 0), pat3 = ['FY24', 'FY25', 'FY26'].reduce((s, l) => s + A.pat[ix(l)], 0);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue −10%, operational margin 27%; guidance for FY27-28 unchanged and, in our view, too high',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), yo('rev')],
      ['Gross margin (company)', '~73%', `${Q1.grossMarginPct}%`, 'Broadly flat'],
      ['EBITDA (Screener)', n0(q0.ebitda), n0(q1.ebitda), yo('ebitda')],
      ['Operational EBITDA margin (company)', `${Q1.opEbitdaMarginQ1fy26Pct}%`, `${Q1.opEbitdaMarginPct}%`, `${Math.round((Q1.opEbitdaMarginPct - Q1.opEbitdaMarginQ1fy26Pct) * 100)}bp`],
      ['Other income', n0(q0.otherIncome), n0(q1.otherIncome), yo('otherIncome')],
      { hl: true, cells: ['**Net profit (after minorities)**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${yo('pat')}**`] },
      ['New orders in the quarter', n0(q0.orders), n0(q1.orders), pc((q1.orders / q0.orders - 1) * 100)],
      ['Order book (period end)', n0(q0.orderBookEnd), n0(q1.orderBookEnd), pc((q1.orderBookEnd / q0.orderBookEnd - 1) * 100)],
    ], source: 'Screener.in (quarters); Q1FY27 investor presentation (26-Jul-2026) and call (27-Jul-2026)' } },
    { bullets: [
      `**Revenue timing.** Most of the book was won from Oct-2025 and executes over ~12 months, so FY27 revenue is "weighted towards Q2 and Q3" (CFO). Q1 revenue (₹${n0(Q1.revenue)} cr) was ${Math.round(Q1.revenue / F.sales[0] * 100)}% of our FY27E.`,
      `**Margin.** Fixed costs over a small quarter; Q1FY26 had ₹${Q1.provisionReleaseQ1fy26} cr of provision releases (~5pp of margin); Q1FY27 added ₹${Q1.warrantyUp} cr of warranty provisions and ₹${Q1.rdUp} cr more R&D. Gross margin held at ${Q1.grossMarginPct}%.`,
      `**One-off.** A ₹${Math.abs(Q1.exceptional)} cr exceptional loss from a fire at a subsidiary (insured inventory); adjusted PAT ~₹37 cr.`,
      `**Orders.** Only ₹${n0(Q1.orders)} cr in Q1; ₹${Q1.julyOrder} cr in July. Cash and bank ₹${n0(Q1.cashAndBank)} cr; working-capital days 257 (196 at Mar-26) as inventory and supplier advances were built for FY27 deliveries.`,
    ] },
    { exhibit: { type: 'table', title: 'Guidance (May and July 2026)', head: ['Item', 'Guidance', 'Our model'], wide: [1], rows: [
      ['Revenue', rup(G.revenue), `₹{{F.sales.0|num}} cr (FY27E) + ₹{{F.sales.1|num}} cr (FY28E) = ₹${n0(F.sales[0] + F.sales[1])} cr`],
      ['FY27 dispatches', rup(G.fy27Dispatch), 'Consistent with our FY27E'],
      ['EBITDA margin', `${rup(G.fy27Margin)}; ${rup(G.longTerm)}`, '{{F.ebitdaMargin.0|pct}} FY27E, {{F.ebitdaMargin.1|pct}} FY28-29E (Screener basis)'],
      ['Order book', rup(G.orderBookGoal), 'Not a model input; we assume less'],
      ['Subsidiaries', rup(G.subsidiaries), `~₹${BL.FY27E.subsidiaries} cr in FY27E`],
      ['Working capital', rup(G.wc), `Held at FY26's ${Math.round(F.owcPct)}% of revenue (engine; conservative)`],
    ], source: 'Q4FY26 call (4-May-2026); Q1FY27 call (27-Jul-2026)' } },
    { callout: '**Why we discount the guidance:** management has repeated the ₹4,000 cr FY27-28 target while FY26 revenue fell 29% and Q1FY27 fell 10%. It requires order wins of ₹3,000-4,000 cr within about a year. We model roughly half of it and would raise our numbers only on signed orders.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit, big other income, minorities, warranty provisions and lumpy cash',
  blocks: [
    { bullets: [
      `**Cash lagged profit in the boom.** Operating cash was ₹${n0(A.cfo[ix('FY24')])} cr in FY24 and ₹${n0(A.cfo[ix('FY25')])} cr in FY25 against ₹${n0(A.pat[ix('FY24')])} cr and ₹${n0(A.pat[ix('FY25')])} cr of profit, then ₹${n0(A.cfo[b])} cr in FY26 as receivables were collected: ₹${n0(cfo3)} cr over FY24-26 against ₹${n0(pat3)} cr of profit (${Math.round(cfo3 / pat3 * 100)}%).`,
      `**Other income is large.** ₹${n0(FY26.otherIncome)} cr in FY26 (interest ₹${n1(FY26.interestIncome)} cr on the QIP cash) was ${Math.round(FY26.otherIncome / A.pbt[b] * 100)}% of profit before tax. The company's headline "EBITDA" includes it (₹${n0(FY26.ebitdaInclOtherIncome)} cr, ${n1(FY26.ebitdaInclOtherIncome / FY26.revenue * 100)}% "margin"); its "operational EBITDA" (₹${n0(FY26.opEbitda)} cr) does not. We use the latter.`,
      `**Minorities.** Profit before minorities was ₹${n0(FY26.patTotal)} cr in FY26; Zen's owners got ₹${n0(FY26.patOwners)} cr. Screener's headline net profit is the larger number; our model uses the smaller (ZENTEC.patch.js).`,
      `**Provisions move margins.** FY25 provisions were released in Q1FY26 (₹${Q1.provisionReleaseQ1fy26} cr); warranty provisions on FY25 anti-drone supplies were raised in Q4FY26 (~₹3.1 cr) and Q1FY27 (₹${Q1.warrantyUp} cr).`,
      '**Customer concentration.** One customer was 61% of FY25 revenue; three were 57% of FY26 (AR FY26). Revenue is recognised on delivery (goods) or over time (AMC).',
      '**Impairments in small bets.** Zen Medical Technologies (₹0.75 cr) and Paladin AI, Canada (₹2.2 cr) fully impaired; an advance for shares (₹2.5 cr) provided for (AR FY26). Small, but a pattern to watch as acquisitions grow.',
    ] },
    { callout: '**Accounting flag: AMBER.** No audit qualifications we found and a net-cash balance sheet. AMBER because profit depends heavily on a few deliveries, other income is a third of PBT in a weak year, minorities and provisions move reported numbers, and the auditor is a mid-size Hyderabad firm (Ramasamy Koteswara Rao and Co) for a ₹14,000 cr+ company.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The founders Ashok Atluri and Kishore Dutt Atluri and family (promoters) held ${OH.categoriesPct.promoter}% at Jun-2026, down from 60.1% at Mar-2023 through the CCD conversion, the Aug-2024 QIP and other changes. Foreign investors held ${OH.categoriesPct.fii}% and domestic institutions ${OH.categoriesPct.dii}%; the public held ${OH.categoriesPct.public}% among ~${n1(OH.shareholders / 1e5)} lakh shareholders (3.1 lakh at Mar-26). ${rup(OH.history)} Pledge status was not stated in our sources.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding by category', head: ['Category', '31-Mar-2023', '31-Mar-2025', '30-Jun-2026'], rows: [
    ['Promoters (Atluri family)', '60.14%', '49.05%', `${OH.categoriesPct.promoter}%`],
    ['Foreign portfolio investors', '1.29%', '5.95%', `${OH.categoriesPct.fii}%`],
    ['Domestic institutions', '0.15%', '9.47%', `${OH.categoriesPct.dii}%`],
    ['Public and others', '38.43%', '35.54%', `${n1(OH.categoriesPct.public + OH.categoriesPct.others)}%`],
  ], source: rup(OH.src) } },
  { callout: '**Our read:** founder-led with a near-50% stake (aligned owners), institutions now ~17% after buying the QIP, and a large retail base that explains the stock\'s violent swings (−59% from Jan-2025 to Feb-2025 lows). Named holders at Jun-2026 were not available in our sources.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder-run, generous founder pay, CFO turnover, a small board',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], wide: [1], rows: C.management.map(r => r.map(rup)), source: 'AR FY26 (remuneration ratios); call transcripts' } },
    { verdicts: [
      ['Audit and accounts', 'Fair', rup(C.board), 'No qualifications found; a small auditor for the size.'],
      ['Promoter pay', 'Weak', 'CMD 142x and Joint MD 113x the median employee in FY26, even after cuts of 38-45% in a weak year (AR FY26).', 'High for a ₹688 cr revenue company.'],
      ['Board independence', 'Adequate', 'Six directors at Mar-26 (three executive, three independent); two independents added in Jul/Aug-2026.', 'Meets the rules; founder-dominated.'],
      ['Guidance and disclosure', 'Mixed', 'Quarterly order-book disclosure is good; revenue targets (₹4,000 cr FY27-28) and simulator-order timelines have repeatedly run ahead of delivery.', 'Treat targets as aspirations.'],
      ['Capital allocation', 'Mixed', 'QIP spent as stated (₹276 cr left at Mar-26); several small acquisitions, some loss-making; token dividend.', 'Watch the size and price of the next deal.'],
      ['Continuity', 'Watch', 'CFO changed in FY26 (Nov-2025 exit, Jan-2026 appointment); founders speak for the company on every call.', 'Key-person risk.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; company calls; GAM Research' },
  ],
};

const SE = ST.filter(s => s.eps);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EPS ~${Math.round(X.epsCagr)}% a year to FY29E, below the street`,
  blocks: [
    { p: 'We build revenue from three sources (Zen\'s own equipment deliveries, AMC and services, and the subsidiaries), then apply a company-level EBITDA margin (Zen reports one segment), depreciation on the gross block, treasury income at 5.8% on cash and deposits, a 27.5% line for tax plus minorities, and a 5% payout. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet, which recalculates this report\'s target price.' },
    { exhibit: { type: 'table', title: 'Revenue build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...LINES.map(k_ => [LNAME[k_], n0(BL.FY26[k_]), ...YRS.map(y => n0(BL[y][k_]))]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'AR FY26, Q4FY26 call (FY26 split, GAM approximation); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Net profit (after minorities)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net, incl. deposits)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is Screener\'s gross figure in actual years (excludes ~₹952 cr of bank deposits at Mar-26); forecasts are net and include them.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (FY28E EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'Implied EPS', 'Basis', 'GAM vs broker'], rows: [
      ['**GAM Research**', '{{F.eps.1|n1}} (FY28E)', 'Model', ''],
      ...SE.map(s => { const e = s.eps.FY28E || s.eps.Sep28E; return [`${s.broker} (${sd(s.date)})`, n1(e), `${s.multiple} ${s.on} (target ÷ multiple)`, pc(((s.eps.FY28E ? F.eps[1] : X.sep(F.eps)) / e - 1) * 100)]; }),
    ], source: 'Broker notes and press summaries (May-Jul 2026); EPS implied from target ÷ multiple' } },
    { callout: `Our FY27E EPS (₹{{F.eps.0|n1}}) is ${pc(F.epsGrowth[0])} on FY26 and FY28E (₹{{F.eps.1|n1}}) ${pc(F.epsGrowth[1])}. The street's implied FY28E EPS (~₹${n1(X.stEps28)}) is ~${Math.round((X.stEps28 / F.eps[1] - 1) * 100)}% higher: ICICI Direct has FY28E revenue of ₹1,708 cr and EBITDA of ₹608 cr against our ₹{{F.sales.1|num}} cr and ₹{{F.ebitda.1|num}} cr. The gap is revenue (orders), not margin.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
