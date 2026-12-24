// Siemens Energy India report, part 4: Q3FY26 and what management said, earnings quality, ownership, governance, forecasts vs street.
const X = require('./ENRIN.ctx');
const { C, D, F, A, n0, n1, b, SQ, QL, Q3, FY25, withEps, rup } = X;
const N = Q3.nineMonth, RP = C.relatedParty, G = C.governance;

const q3 = {
  id: 'q3', nav: 'Q3FY26 & outlook', kicker: 'Latest quarter', title: 'Q3FY26 (Apr-Jun 2026): revenue +39%, profit +68%; orders not disclosed',
  blocks: [
    { p: `Revenue ₹${n0(Q3.revenue)} cr (+${Q3.revenueYoY}%), profit from operations ₹${n0(Q3.pfo)} cr (${Q3.pfoMarginPct}% margin, +${Q3.pfoMarginChgBp} bp), EBITDA ₹${n0(Q3.ebitdaCo)} cr, other income ₹${n1(Q3.otherIncome)} cr, profit ₹${n0(Q3.pat)} cr (+${Q3.patYoY}%), EPS ₹${Q3.eps}. Transmission margin ${Q3.ptMarginPct}%, generation ${Q3.pgMarginPct}%. Backlog ₹${n0(Q3.backlog)} cr (+${Q3.backlogYoY}%). Nine months: revenue ₹${n0(N.revenue)} cr (+${N.revenueYoY}%), profit ₹${n0(N.pat)} cr (after a ₹${n1(-N.exceptional)} cr labour-code charge in Q1), EPS ₹${N.eps}; management's underlying margin ${N.underlyingMarginPct}% vs ${N.underlyingPrevPct}% (excluding FX/commodity gains and one-offs). No call was held for Q3 (or Q1); the stock rose 14.8% the next day.` },
    { exhibit: { type: 'table', title: 'What management said (Dec-2025 to Sep-2026)', head: ['Topic', 'Comment', 'Source'], wide: [1], rows: C.guidance.map(r => r.map(rup)), source: 'FY25 analyst meet (10-Dec-2025, transcript 16-Dec), H1FY26 call (15-May-2026, transcript 21-May), Q3FY26 presentation (6-Aug-2026), J.P. Morgan conference deck (22-Sep-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly profit: ₹232 cr to ₹441 cr', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Net profit', values: X.M.quarterly.pat, fmt: 'num' }], labels: 'all', source: 'Screener.in (Q1FY26 after the ₹52 cr labour-code charge)' },
      { type: 'column', title: 'Q4 is the big quarter (Sep): Q4FY25 was 34% of FY25 revenue', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Company results' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but a restated first year, FX gains and parent charges need watching',
  blocks: [
    { p: `The audit is clean (Price Waterhouse; unmodified opinion), but four things deserve attention. (1) **Restated history**: FY25 is a pooled common-control year; the only comparative (Feb-Sep 2024) is unaudited, and FY25 carries ₹${n1(C.demerger.stampDutyCr)} cr of demerger stamp duty and ₹146 cr of current tax for Oct-2024 to Feb-2025 whose liability stayed with Siemens Ltd. (2) **One-offs in margins**: ~₹110 cr of FX and commodity gains in H1FY26 (~2.6 points of H1 margin) and ~1.9 points of accrual releases in H1FY25; management's own underlying margin is ${N.underlyingMarginPct}% for 9M FY26. (3) **Cash flow**: FY25 operating cash flow of ₹${n0(FY25.cfo)} cr includes ₹${n0(FY25.cashFromSiemens)} cr transferred from Siemens Ltd; underlying ~₹${n0(FY25.cfoUnderlying)} cr (${Math.round(FY25.cfoUnderlying / FY25.pat * 100)}% of profit) and only ₹34 cr in H1FY26 as working capital rebuilt. (4) **Provisions and percentage-of-completion revenue** (the auditor's key audit matter): warranty provisions ₹${n0(FY25.warrantyProvision)} cr and loss-order provisions ₹${n1(FY25.lossOrderProvision)} cr at Sep-2025; 58% of FY25 revenue was recognised over time.` },
    { exhibit: { type: 'table', title: 'Related-party and other items (₹ crore)', head: ['Item', 'Feb-Sep 2024', 'FY25', 'Note'], rows: [
      ['Licence fees in the P&L (all)', n1(RP.licenceFeb24Sep24), n1(RP.licenceFeesFY25), `${RP.licencePctFY25}% of FY25 revenue; rate not disclosed`],
      ['  of which to Siemens Energy Global', '47.2', n1(RP.toSEGGFY25), `FY26 cap ₹${RP.segFY26Cap} cr, stated to stay below 5% of turnover`],
      ['Sales to / purchases from Siemens Energy Global', '–', `${n0(RP.segTransactionsFY25.sales)} / ${n0(RP.segTransactionsFY25.purchases)}`, `FY26 approved limit ₹${n0(RP.segLimitFY26)} cr (all transactions)`],
      ['FX gain in other expenses', '–', n1(FY25.fxGain), 'H1FY26 FX/commodity gains ~₹110 cr'],
      ['Stamp duty and transfer charges (demerger)', '–', n1(C.demerger.stampDutyCr), 'One-off'],
    ], source: 'AR FY25 (other expenses note, related-party disclosures, AGM notice); Information Memorandum (Feb-Sep 2024 licence fees); H1FY26 call' } },
    { callout: '**Accounting flag: AMBER.** Nothing suggests aggressive accounting. The flag reflects a restated first year with an unaudited comparative, margin help from FX and commodity gains that management itself strips out, and fees, exports and purchases that are set inside the group (an external consultant confirmed arm\'s length). The first fully comparable year will be FY26.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the promoter group held ${D.ownership.categoriesPct.promoter}% (Siemens AG group 69%, Siemens Energy group 6%), foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders; no shares are pledged. Since the first pattern after listing (Jun-2025) foreign investors rose from ${D.ownership.jun25.fii}% and domestic institutions fell from ${D.ownership.jun25.dii}% (our reading: not all of Siemens Ltd's domestic holders kept the shares they received, while inclusion in the Nifty Next 50 (Sep-2025) and the MSCI India index (Nov-2025) brought foreign buyers). At Sep-2025 mutual funds held ~6% and insurers ~2% (AR FY25).` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an experienced Siemens board, but two parents, group-set fees and title deeds still in transfer',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', '75%: Siemens AG group 69% (ultimate parent), Siemens Energy group 6%; no pledges; CFO declined to comment on any transfer between the parents (May-2026)', 'Watch: two parents with different interests'],
      ['Management', `MD & CEO ${G.md}; ${G.cfo}`, 'Positive on execution so far'],
      ['Board', `${rup(G.board)}; chairman ${G.chair}`, 'Parent nominees are the majority of non-executives'],
      ['Related parties', `Licence fees ~1.2% of revenue (rate undisclosed); Siemens Energy transactions ₹1,176 cr in FY25, limit ₹1,750 cr for FY26`, 'Watch'],
      ['Capital allocation', '13% payout in FY25; ~₹3,300 cr of cash; ₹2,800 cr of capacity capex committed', 'Mixed: low payout'],
      ['Disclosure', 'No guidance; no calls for Q1 or Q3 FY26; Q3 orders not disclosed; segment results and backlog by segment given', 'Below average'],
      ['Audit and legal', `${rup(G.auditor)}. ${rup(G.caro)}. ${rup(G.litigation)}`, 'Positive, with housekeeping items'],
    ], source: 'AR FY25; H1FY26 call; Q3FY26 filing' } },
    { callout: '**Governance flag: AMBER.** Management and audit are of good quality, but minority holders sit under two foreign parents with different interests, the technology owner holds only 6%, fees and export allocation are set inside the group, and disclosure is thinner than at listed peers (no guidance, two quarters without a call, orders withheld in Q3FY26).' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our EPS is close to PL and ICICI Direct; we are more cautious on revenue and keep margins flat',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (September years)', head: ['₹ crore', 'FY25', 'FY26E', 'FY27E', 'FY28E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', '–', '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income (FY26E after the ₹52 cr labour-code charge)', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates (FY26E includes the nine months reported to Jun-2026)' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹; their FY = our September year)', head: ['Source (date)', 'FY26E', 'FY27E', 'FY28E', 'GAM FY28E vs'], rows: [
      ...withEps.map(s => [`${s.broker} (${X.sd(s.date)})`, s.eps.FY26E ? n1(s.eps.FY26E) : '–', s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), `${Math.round((F.eps[2] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'PL Capital (8-Sep-2026), ICICI Direct (7-Aug-2026)' } },
    { p: `Why we differ: (1) revenue growth of {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} in FY27-28E against the street's ~24-27% revenue CAGR (FY25-28E), because orders have been flat for a year and the generation backlog is shrinking; (2) the EBITDA margin held near 22% (no further expansion) because management's own underlying margin is ~2 points below the reported one; (3) other income grows with cash (₹{{F.otherIncome.1|num}} cr in FY27E on ~6.25% deposit yields). EPS grows ~${Math.round(X.epsCagr)}% a year from FY25's ₹${n1(A.eps[b])} to FY28E, helped by FY26's +${Math.round((F.eps[0] / A.eps[b] - 1) * 100)}%.` },
  ],
};

module.exports = { q3, quality, ownership, governance, forecasts };
