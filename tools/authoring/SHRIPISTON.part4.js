// SPR Auto Technologies report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./SHRIPISTON.ctx');
const { C, D, F, A, AS, n0, n1, pc, pc1, b, mosl, epsCagrFwd, epsPre, SH_PRE, SH_POST } = X;
const Q = X.Q1, Q0 = Q.q1fy26, G = C.guidance, ST = C.standalone;
const yoy = (a, p) => pc1((a / p - 1) * 100);
const rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +53% (~16% without Antolin), margin 17.5%, owners\' profit +8%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue from operations', n1(Q0.sales), n1(Q.sales), yoy(Q.sales, Q0.sales)],
      ['of which standalone (legacy)', n1(ST.q1fy26.sales), n1(ST.q1fy27.sales), yoy(ST.q1fy27.sales, ST.q1fy26.sales)],
      ['of which subsidiaries (incl. ~₹357 cr interiors, derived)', n1(Q0.sales - ST.q1fy26.sales), n1(Q.sales - ST.q1fy27.sales), ''],
      ['EBITDA', n1(Q0.ebitda), n1(Q.ebitda), yoy(Q.ebitda, Q0.ebitda)],
      ['EBITDA margin', `${n1(Q0.ebitda / Q0.sales * 100)}%`, `${Q.marginPct}%`, `${Math.round((Q.marginPct - Q0.ebitda / Q0.sales * 100) * 100)}bp`],
      ['Other income', n1(Q0.otherIncome), n1(Q.otherIncome), yoy(Q.otherIncome, Q0.otherIncome)],
      ['Depreciation', n1(Q0.dep), n1(Q.dep), yoy(Q.dep, Q0.dep)],
      ['Finance cost', n1(Q0.interest), n1(Q.interest), yoy(Q.interest, Q0.interest)],
      ['Profit before tax', n1(Q0.pbt), n1(Q.pbt), yoy(Q.pbt, Q0.pbt)],
      ['Net profit (incl. minorities)', n1(Q0.pat), n1(Q.pat), yoy(Q.pat, Q0.pat)],
      { hl: true, cells: ['**Net profit to owners**', '**134**', `**${n1(Q.patOwners)}**`, `**${yoy(Q.patOwners, 134)}**`] },
    ], source: 'Q1FY27 presentation p5-7 (4-Aug-2026) and call (5-Aug-2026); Screener.in (owners\' profit Q1FY26)' } },
    { bullets: [
      `**Revenue:** standalone ${yoy(ST.q1fy27.sales, ST.q1fy26.sales)}; consolidated ex-Antolin "over 16%" (CEO). The Antolin companies added ~₹${Q.interiorsDerived} cr; moulding, EMFi and Karna ~₹${Q.othersDerived} cr.`,
      '**Margin:** a ₹30 cr commodity and supply-chain hit (aluminium, steel), recovered with a one-quarter lag under back-to-back contracts, and the mix shift to interiors took the margin from 20.3% to 17.5%. Interiors margin "crossed double digits" and is "early teens" (CEO).',
      `**Below EBITDA:** depreciation up ${yoy(Q.dep, Q0.dep)} (acquired assets and purchase-price amortisation) and finance cost up ₹${n0(Q.interest - Q0.interest)} cr (₹25 cr of it the acquisition debt), so PBT grew only ${yoy(Q.pbt, Q0.pbt)}.`,
      `**Balance sheet:** net debt ~₹${Q.netDebtJun26} cr at Jun-2026, before the ₹1,000 cr QIP in August.`,
    ] },
    { exhibit: { type: 'table', title: 'What management guided (May-2026 to Aug-2026)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Legacy growth', rup(G.legacy)], ['Margins', rup(G.margins)], ['Capex', rup(G.capex)], ['Commodities', rup(G.commodities)], ['EVs', rup(G.evView)], ['Balance sheet and QIP', rup(G.balanceSheet)], ['Business mix', rup(G.agnosticShare)],
    ], source: 'Q4FY26 call (12-May-2026); Q1FY27 call (5-Aug-2026)' } },
    { callout: '**Why it matters:** the quarter showed the shape of the new SPR: revenue growth from acquisitions, a lower margin from the mix, and interest and depreciation that absorb most of the extra EBITDA. Our FY27E margin of {{F.ebitdaMargin.0|pct}} assumes the commodity hit is recovered from Q2 and interiors margins hold in the early teens.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: strong cash conversion, clean audit; acquisition accounting and thin disclosure are the watch points',
  blocks: [
    { bullets: [
      `**Cash conversion is strong.** Cash from operations was ₹${n0(A.cfo[b])} cr in FY26, ${Math.round(A.cfo[b] / A.pat[b] * 100)}% of owners' profit and ${Math.round(A.cfoToEbitda[b])}% of EBITDA; it has exceeded capex every year for more than a decade.`,
      '**Acquisition accounting is now material.** Goodwill was ₹1,323 cr at Mar-2026 (~46% of reported net worth); the auditor lists the Antolin purchase-price allocation and the goodwill impairment test as key audit matters. Amortisation of acquired intangibles is inside depreciation and not shown separately.',
      '**Disclosure is thin.** One reported segment; no profit by business line; subsidiary margins come only from management comments. Our interiors and other-subsidiary split for Q1FY27 is derived.',
      `**Other income matters.** ₹113 cr in FY26 (~${Math.round(113 / (751 + 27) * 100)}% of PBT before exceptional items), mostly treasury income; FY26 also had a ₹27 cr exceptional charge. The QIP cash will lift treasury income until it is spent.`,
      '**Minorities are small** (₹9 cr in FY26: 38% of Takahata, ~27% of EMFi); all acquired Antolin companies are 100% owned.',
      '**Audit.** Walker Chandiok & Co (Grant Thornton network), unmodified opinion for FY26.',
    ] },
    { callout: '**Accounting flag: AMBER.** Cash conversion and the audit are clean. The amber is for ₹1,323 cr of goodwill and purchase-price accounting that now shape reported profit, a single-segment disclosure that hides how the acquired businesses are doing, and the reliance on other income.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group (a branch of the Shriram family; whole-time director Luv Deepak Shriram and non-executive director Meenakshi Dass sit on the board) held ${OH.categories.promoters}% at Jun-2026. ${OH.promoterHistory} ${OH.afterQip} Foreign investors held ${OH.categories.fii}% (1.1% in Dec-2023) and Indian institutions ${OH.categories.dii}%; the public ${OH.categories.public}% across ${n0(OH.categories.shareholders)} shareholders (3,043 in Mar-2023). ${OH.pledge}.` },
  ...base.blocks,
  { callout: '**Our read:** a promoter group with a minority-like 41.5% stake after the QIP and a professional management team, and an institutional base that has grown quickly from almost nothing. That broadening of ownership coincides with the re-rating of the stock (chapter "Valuation"). Control is not contested, but the promoter stake has fallen twice in two years (Sep-2024, and the QIP) and further equity issues for acquisitions would dilute it again.' },
] });

const GV = D.governance;
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: adequate, with high executive pay and partner-directors who also earn royalties',
  blocks: [
    { p: `Board: ${rup(C.board)}. Management: ${C.management.map(m => `${m[0]} (${m[1]})`).join('; ')}. Auditor: ${GV.auditor}.` },
    { verdicts: [
      ['Audit and accounts', 'Moderate', GV.auditor, 'Clean opinion; goodwill and single-segment disclosure keep it from "strong".'],
      ['Board', 'Moderate', 'Non-executive chairman; independent directors alongside promoter-family members and nominees of the technology partners.', 'Meets the rules; partner nominees bring know-how but are also counterparties.'],
      ['Executive pay', 'Watch', rup(GV.pay), 'High for a company of this size: ~₹21.6 cr to two executives, ~4% of owners\' profit.'],
      ['Related parties', 'Watch', rup(GV.relatedParty), 'Normal for licensed technology, but not quantified by us (gap).'],
      ['Capital allocation', 'Watch', 'Antolin bought for ~13-14x EBITDA (₹1,708 cr) with debt; ₹1,000 cr QIP for further, unnamed acquisitions; payout ~9%.', 'The legacy cash is being redeployed at lower returns.'],
      ['Promoter holding', 'Moderate', 'Fell from 46.75% to 43.75% in Sep-2024 (no disclosure found by us; we do not call it a sale) and to ~41.5% after the QIP; no pledge seen in our sources.', 'Alignment is lower than at most family-run peers.'],
      ['Management depth', 'Strong', 'Professional MD & CEO since 2020; CFO and projects director on the board; the acquisitions are being integrated by the same team.', 'Execution has been good in the legacy business.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: AMBER)', source: 'AR FY26 (corporate governance report, remuneration annexure, note 48); shareholding pattern Jun-2026 (Screener.in); QIP filing' },
  ],
};

const MO = mosl.eps, gap = (a, s) => (a / s - 1) * 100;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} on post-QIP shares, 7-8% below Motilal Oswal for FY28-29E',
  blocks: [
    { p: `Revenue comes from the business-line build (chapter "The three businesses"); EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; capex ₹${AS.capex.join(' / ')} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block (FY27E ₹{{F.dep.0|num}} cr, including a full year of the acquired assets); finance cost ₹${AS.interest.join(' / ')} cr as the NCDs are repaid; tax ${AS.taxRate[0]}%; payout ${AS.payout[0]}%. Other income is built: recurring ₹${X.BL.recurringOI.join(' / ')} cr less minorities grossed up for tax. EPS is on ${n1(SH_POST)} cr shares (post-QIP); FY27E has no exceptional items. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (forecast: net of minorities, grossed up)', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹; FY26 onwards post-QIP shares)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street: EPS (₹, estimates standing on 30-Sep-2026)', head: ['', 'GAM (4.64 cr shares)', 'GAM on 4.40 cr shares', 'Motilal Oswal (24-Sep)', 'Emkay (13-May, implied)'], rows: [
      ['FY27E', '{{F.eps.0|n1}}', n1(epsPre[0]), n1(MO.FY27E), '–'],
      ['FY28E', '{{F.eps.1|n1}}', n1(epsPre[1]), n1(MO.FY28E), '194 (4.40 cr shares)'],
      ['FY29E', '{{F.eps.2|n1}}', n1(epsPre[2]), n1(MO.FY29E), '–'],
      { hl: true, cells: ['**GAM vs MOSL, FY28E**', `**${pc(gap(F.eps[1], MO.FY28E))}**`, '', '', ''] },
    ], source: 'Motilal Oswal initiation (24-Sep-2026; adj. PAT ₹651 / 878 / 1,023 cr, i.e. post-QIP shares); Emkay (13-May-2026; FY28E EPS implied by ₹4,850 ÷ 25x, before the QIP)' } },
    { callout: `Our FY27E EPS is in line with MOSL; FY28E is ${pc(gap(F.eps[1], MO.FY28E))} and FY29E ${pc(gap(F.eps[2], MO.FY29E))}. Revenue and margins are close (MOSL FY28E ₹${n0(mosl.sales.FY28E)} cr at ${mosl.ebitdaMarginPct.FY28E}% vs our ₹{{F.sales.1|num}} cr at {{F.ebitdaMargin.1|pct}}), so the gap is below EBITDA: we keep other income at ~₹105-115 cr (we assume the QIP cash is used, not left earning interest), charge depreciation on the full acquired asset base and deduct minorities. EPS compounds ~${Math.round(epsCagrFwd)}% a year over FY26-29E from the post-QIP FY26 base of ₹${n1(A.eps[b])}.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
