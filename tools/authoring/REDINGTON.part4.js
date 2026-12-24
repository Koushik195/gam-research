// Redington report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./REDINGTON.ctx');
const { C, D, F, A, AS, n0, n1, n2, pc1, b, OI, FY26, FY25, Q1, BS, CF, G, MN, IC, sa, sq, rs } = X;
const GV = C.governance;
const yoy = (a, p) => pc1((a / p - 1) * 100);
const [q1a, q1] = [sq('Q1FY26'), sq('Q1FY27')];
const QM = X.M.quarterly, qi = QM.labels.indexOf('Q1FY27'), qa = QM.labels.indexOf('Q1FY26');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27, the best quarter ever: revenue +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%, attributable profit +${Math.round((Q1.pat / Q1.patQ1FY26 - 1) * 100)}%, but much of it is price`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue from operations', n0(Q1.revenueQ1FY26), n0(Q1.revenue), yoy(Q1.revenue, Q1.revenueQ1FY26)],
      ['Gross margin (company)', `${n0(Q1.grossMarginQ1FY26)} (${n2(Q1.grossMarginQ1FY26 / Q1.coRevenueQ1FY26 * 100)}%)`, `${n0(Q1.grossMargin)} (${n2(Q1.grossMargin / Q1.coRevenue * 100)}%)`, yoy(Q1.grossMargin, Q1.grossMarginQ1FY26)],
      ['EBITDA (company)', `${n0(Q1.coEbitdaQ1FY26)} (${n2(Q1.coEbitdaQ1FY26 / Q1.coRevenueQ1FY26 * 100)}%)`, `${n0(Q1.coEbitda)} (${n2(Q1.coEbitda / Q1.coRevenue * 100)}%)`, yoy(Q1.coEbitda, Q1.coEbitdaQ1FY26)],
      ['EBITDA (Screener basis, used in the model)', n0(QM.ebitda[qa]), n0(QM.ebitda[qi]), yoy(QM.ebitda[qi], QM.ebitda[qa])],
      ['Finance cost', n0(QM.interest[qa]), n0(QM.interest[qi]), yoy(QM.interest[qi], QM.interest[qa])],
      ['Profit (reported, before minorities)', n0(Q1.patReportedQ1FY26), n0(Q1.patReported), yoy(Q1.patReported, Q1.patReportedQ1FY26)],
      { hl: true, cells: ['**Profit attributable to shareholders**', `**${n0(Q1.patQ1FY26)}**`, `**${n0(Q1.pat)}**`, `**${yoy(Q1.pat, Q1.patQ1FY26)}**`] },
      ['Working-capital days', String(Q1.wcDaysQ1FY26), String(Q1.wcDays), ''],
    ], source: 'Q1FY27 presentation (29-Jul-2026) and call (30-Jul-2026); Screener.in quarterly results' } },
    { bullets: [
      `**Growth:** India (SISA) +63%, Middle East and Africa excluding Arena +16%, Arena −43%. MSG +21%, ESG +35%, TSG +50% (~₹1,000 cr of large deals), SSG +52% (cloud +67%, MNCL). Excluding Arena, attributable PAT was ₹${Q1.exArenaPat} cr.`,
      rs(`**Price vs volume:** ${G.pcPrices} ${G.mobility}`),
      rs(`**Margins:** EBITDA margin rose to ${n2(Q1.coEbitda / Q1.coRevenue * 100)}% (company) on lower provisions and Middle East freight and operating leverage. ${G.margin}`),
      rs(`**Middle East:** ${G.middleEast}`),
      rs(`**Interest and working capital:** ${G.interest} Factoring cost fell to ₹${Q1.factoringCr} cr (₹${Q1.factoringQ1FY26Cr} cr in Q1FY26); a ₹${Q1.taxRefundCr} cr tax refund (with interest in other income) helped cash flow.`),
      rs(`**Medium term:** ${G.ssg} ${G.dataCentres}`),
    ] },
    { callout: '**Why it matters:** the quarter was genuinely strong, and the profit growth came from India, data centres and cloud, not only from price. But the same call warned that PC units are flat, the channel holds 2-3 months of stock, premium-phone demand may slow and Arena keeps losing money. We read Q1FY27 as close to a peak in growth rates, not a new base for them.' },
  ],
};

const recDays = BS.receivables / FY26.revenue * 365;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: clean audit, but rebates, credit provisions and off-balance-sheet factoring all need judgement`,
  blocks: [
    { bullets: [
      `**Supplier rebates (back-end income)** are estimated from each brand programme's targets and reduce the cost of goods; the auditor (${GV.auditor.split(';')[0]}) made them its key audit matter because the amounts are 'significant in relation to the profits' and partly calculated by hand. A misjudged rebate moves profit directly.`,
      `**Credit risk:** receivables of ₹${n0(BS.receivables)} cr (${Math.round(recDays)} days of revenue; ₹${n0(BS.receivablesMar25)} cr at Mar-25). Provisions jumped to ₹${n0(FY26.receivableProvisions)} cr in FY26 from ₹${n0(FY25.receivableProvisions)} cr (cautionary provisions in Saudi Arabia and on Indian government receivables, Q4FY26 call).`,
      `**Factoring:** Redington sells receivables to banks; the cost (₹${n0(FY26.factoring)} cr in FY26, ₹${n0(FY25.factoring)} cr in FY25) sits in other expenses, not interest, and the factored amounts are off the balance sheet. Reported working-capital days and net debt are better than they would be without it.`,
      `**Exceptional items** were large in both FY25 (+₹${n1(FY25.exceptional)} cr Paynet gain) and FY26 (−₹${n1(-FY26.exceptional)} cr Arena impairment); we strip them out for history and forecast none.`,
      `**Other income** (FY26 ₹${n1(OI.total)} cr) is interest on deposits (₹${n1(OI.interestDeposits)} cr), late-payment interest from dealers (₹${n1(OI.dealerInterest)} cr), interest on tax refunds (₹${n1(OI.taxRefundInterest)} cr) and other items (₹${n1(OI.otherNonOperating)} cr). It is part of the business (float cash), so we keep it at ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr.`,
      `**Minorities:** reported profit (₹${n0(FY26.profit)} cr in FY26) is after 100% of Arena's loss; attributable profit (₹${n0(FY26.attributable)} cr) adds back the 50.6% outside share (₹${n0(-FY26.nci)} cr). EPS and our valuation use attributable profit.`,
      `**Cash conversion** is weak in growth: operating cash flow ₹${n0(CF.FY26.cfo)} cr in FY26 vs attributable profit ₹${n0(FY26.attributable)} cr; FY21 (₹3,497 cr) shows the reverse when revenue slows and working capital releases.`,
    ] },
    { callout: `**Accounting flag: AMBER.** Unmodified audit by a Big-4 firm and no promoter-related dealings. AMBER because profit depends on estimated supplier rebates and credit provisions, receivables are factored off balance sheet, and the Turkish subsidiary needs hyperinflation accounting and has already produced one impairment.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Redington has no promoter. At Jun-2026 foreign investors held ${OH.categories.fii}%, domestic institutions ${OH.categories.dii}% and the public ${OH.categories.public}% (BSE pattern). The largest holder is Synnex Technology International of Taiwan (${OH.named['Synnex Technology International Corporation (Taiwan)']}% at Mar-2026, unchanged on the year), a technology distributor that nominates two directors; HDFC Mutual Fund held ${OH.named['HDFC Mutual Fund']}%. ${OH.trend}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders', head: ['Holder', 'Stake', 'As of'], wide: [0], rows: [
    ['Synnex Technology International Corporation (Taiwan)', OH.named['Synnex Technology International Corporation (Taiwan)'] + '%', 'Mar-2026'],
    ['HDFC Mutual Fund', OH.named['HDFC Mutual Fund'] + '%', 'Mar-2026'],
    ['Foreign portfolio investors (all, incl. Synnex)', OH.categories.fii + '%', 'Jun-2026'],
    ['Domestic institutions (all)', OH.categories.dii + '%', 'Jun-2026'],
    ['Public and others', OH.categories.public + '%', 'Jun-2026'],
  ], source: OH.src } },
  { callout: '**Our read:** with no promoter, the board and institutions set the direction; Synnex is a strategic holder, not a controller. A sale of its block would be a large overhang (~₹7,700 cr at the as-of price); none has been announced.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN. Professional management, a majority-independent board and a Big-4 auditor',
  blocks: [
    { p: rs(`${C.management.map(x => `${x.name}: ${x.role}`).join('; ')}. ${GV.board} Auditor: ${GV.auditor}. ${C.profile.noPromoter}`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', GV.auditor + '.', 'Rebate estimates are the judgement area.'],
      ['Board', 'Strong', 'Non-executive chairman, separate MD & Group CEO; four independent directors of nine; two Synnex nominees.', 'Board-governed, as SEBI\'s "no promoter" classification requires.'],
      ['Related parties', 'Good', 'No promoter group; Synnex (24%) is disclosed as an entity with significant influence. We did not find material related-party sales in what we read.', 'Low risk; we have not quantified Synnex transactions (gap).'],
      ['Pay', 'Good', GV.pay, 'Modest for the size of the business.'],
      ['Capital allocation', 'Moderate', `Payout ${Object.entries(GV.dividendHistoryPayoutPct).map(([k, v]) => `${k} ${v}%`).join(', ')}; the Arena acquisition (2012) has cost money; the Paynet sale recovered some.`, 'Dividends continue even when free cash flow is negative.'],
      ['Disclosure', 'Good', 'Quarterly presentations by market, business group and vendor; Arena shown separately; an investor day on SSG (Jun-2026).', 'Better than most Indian mid-caps.'],
      ['Legal matters', 'Watch', rs(`${C.claims[0].what}: the notice/claim alleges data deletion and seeks ~₹150 cr; the company has an interim stay and says the allegations are without merit (AR FY26). ${C.claims[1].what}: ₹64.11 cr provided.`), 'No admission or adverse order as of 30-Sep-2026.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (board profiles, auditor\'s report, remuneration annexure, contingent liabilities); company calls' },
    { callout: '**Governance flag: GREEN** (matches the cover). Professionally managed, no promoter, majority of non-executive directors, Big-4 auditor. The open questions are commercial (Arena, credit), not governance.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, below MNCL and ICICI Direct from FY28E',
  blocks: [
    { p: `Revenue from the market build: {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin (Screener basis) {{F.ebitdaMargin.0|n2}}% / {{F.ebitdaMargin.1|n2}}% / {{F.ebitdaMargin.2|n2}}%. Depreciation ₹{{F.dep.0|num}} cr in FY27E; finance cost ₹${AS.interest.join(' / ')} cr (Q1FY27 run-rate ₹89 cr a quarter, rising with working capital); other income ₹${AS.otherIncome.join(' / ')} cr; tax plus minorities ${AS.taxRate.join(' / ')}% of PBT; payout ${AS.payout[0]}%. The engine holds working capital at FY26's ~9% of revenue, so net debt rises with sales; interest is set by us, not computed from that debt. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'table', title: 'P&L and cash flow summary (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', ...F.years], rows: [
      { hl: true, cells: ['**Revenue**', ...[9, 10, 11].map(i => n0(A.sales[i])), ...F.sales.map(n0)] },
      ['growth', ...[9, 10, 11].map(i => pc1(A.salesGrowth[i])), ...F.salesGrowth.map(pc1)],
      ['EBITDA', ...[9, 10, 11].map(i => n0(A.ebitda[i])), ...F.ebitda.map(n0)],
      ['EBITDA margin', ...[9, 10, 11].map(i => n2(A.ebitdaMargin[i]) + '%'), ...F.ebitdaMargin.map(v => n2(v) + '%')],
      ['Depreciation', ...[9, 10, 11].map(i => n0(A.dep[i])), ...F.dep.map(n0)],
      ['Other income (history incl. exceptional items)', ...[9, 10, 11].map(i => n0(A.otherIncome[i])), ...F.otherIncome.map(n0)],
      ['Finance cost (Screener in history)', ...[9, 10, 11].map(i => n0(A.interest[i])), ...F.interest.map(n0)],
      { hl: true, cells: ['**Net profit (attributable)**', ...[9, 10, 11].map(i => n0(A.pat[i])), ...F.pat.map(n0)] },
      ['EPS (₹)', ...[9, 10, 11].map(i => n2(A.eps[i])), ...F.eps.map(n2)],
      ['Dividend per share (₹)', ...[9, 10, 11].map(i => A.dps[i] != null ? n1(A.dps[i]) : '–'), ...F.dps.map(n1)],
      ['ROE', ...[9, 10, 11].map(i => n1(A.roe[i]) + '%'), ...F.roe.map(v => n1(v) + '%')],
    ], source: 'Screener.in (consolidated; attributable profit); GAM Research estimates. Screener\'s FY26 finance cost (₹477 cr) is higher than the AR\'s ₹358.7 cr; its quarters (₹359 cr summed) match the company.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'MNCL FY27E', 'ICICI Direct FY27E', 'GAM FY28E', 'MNCL FY28E', 'ICICI Direct FY28E'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(MN.revenue.FY27E), n0(IC.revenue.FY27E), '{{F.sales.1|num}}', n0(MN.revenue.FY28E), n0(IC.revenue.FY28E)],
      ['EBITDA margin', '{{F.ebitdaMargin.0|n2}}%', MN.ebitdaMarginPct.FY27E + '%', IC.ebitdaMarginPct.FY27E + '%', '{{F.ebitdaMargin.1|n2}}%', MN.ebitdaMarginPct.FY28E + '%', IC.ebitdaMarginPct.FY28E + '%'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${n1(MN.eps.FY27E)}**`, `**${n1(IC.eps.FY27E)}**`, '**{{F.eps.1|n1}}**', `**${n1(MN.eps.FY28E)}**`, `**${n1(IC.eps.FY28E)}**`] },
    ], source: 'MNCL (31-Jul-2026); ICICI Direct (Sep-2026). Broker margins are on company EBITDA, slightly above Screener\'s.' } },
    { callout: `Our FY27E EPS is ~${Math.round((1 - F.eps[0] / MN.eps.FY27E) * 100)}% below MNCL's; by FY28E the gap is ~${Math.round((1 - F.eps[1] / MN.eps.FY28E) * 100)}% because we assume revenue growth halves to ~14% once component prices stop rising (MNCL +17%, ICICI Direct +19%) and we carry higher interest. EPS still compounds ~${Math.round(X.epsCagr)}% a year over FY26-29E from ₹${n2(X.ADJ[2026])} (before exceptional items).` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
