// INDGN report, part 3: latest quarter and guidance (with an EBITDA bridge to FY28E) and earnings quality (reported vs adjusted
// profit, FX, acquisitions and earn-outs, legal items, cash conversion). As of 30-Sep-2026.
const X = require('./INDGN.ctx');
const { C, Q1, Y26, A, F, Q, SG, b, n0, n1, n2, BUILD, QB, UB } = X;
const SQ = SG.quarterly, e26 = A.ebitda[b], m26 = A.ebitdaMargin[b] / 100;
const BR = [e26, (F.sales[1] - A.sales[b]) * m26, F.sales[1] * (F.ebitdaMargin[1] / 100 - m26), F.ebitda[1]].map(Math.round);
const qi = l => Q.labels.indexOf(l), qv = (k, l) => Q[k][qi(l)];

const guidance = {
  id: 'quarter', nav: 'Latest quarter & guidance', kicker: 'Q1FY27 and guidance', title: `Q1FY27: revenue +${n1(Q1.inrYoYPct)}% (+${n1(Q1.usdYoYPct)}% in US$), margin still ~16-17%; management promises 19-20% by Q4`,
  blocks: [
    { p: `**The quarter (Apr-Jun 2026).** Revenue US$${Q1.usdRevenueM} m, +${n1(Q1.usdYoYPct)}% YoY and +${n1(Q1.usdQoQPct)}% QoQ (+${Q1.ccQoQPct}-2.7% in constant currency); ₹${n0(Q1.revenueCr)} cr, +${n1(Q1.inrYoYPct)}%. BioPharm and Cake were not in the year-ago quarter, so organic growth was roughly half the headline. Company EBITDA ₹${n1(Q1.ebitdaCr)} cr (${n1(Q1.ebitdaPct)}%; ₹${Q1.screenerEbitdaCr} cr and 16.4% on Screener's basis, which leaves out ₹${Q1.ebitdaOtherIncomeCr} cr of other income), held down by the go-to-market investment and by the costs of the outcome-based deal whose revenue starts in Q3. D&A doubled YoY to ₹${n1(Q1.daCr)} cr (acquired intangibles); interest income ₹${n1(Q1.interestIncomeCr)} cr. Net profit ₹${n1(Q1.patCr)} cr, flat YoY. Cash and investments ₹${n0(Q1.grossCashCr)} cr (₹${n0(X.BM26.grossCashCr)} cr at Mar-26); DSO ${Q1.dsoDays} days.` },
    { exhibit: { type: 'table', title: 'Quarterly snapshot (₹ crore unless stated)', head: ['', 'Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue (US$ m)', ...SQ.usdRevenueM.map(n1), `+${n1((SQ.usdRevenueM[4] / SQ.usdRevenueM[0] - 1) * 100)}%`],
      ['Revenue', ...SQ.q.map(l => n0(qv('sales', l))), `+${n1((qv('sales', 'Q1FY27') / qv('sales', 'Q1FY26') - 1) * 100)}%`],
      ['EBITDA (Screener)', ...SQ.q.map(l => n0(qv('ebitda', l))), `+${n1((qv('ebitda', 'Q1FY27') / qv('ebitda', 'Q1FY26') - 1) * 100)}%`],
      ['EBITDA margin (Screener)', ...SQ.q.map(l => `${qv('opm', l)}%`), '–'],
      ['Net profit', ...SQ.q.map(l => n0(qv('pat', l))), `${n1((qv('pat', 'Q1FY27') / qv('pat', 'Q1FY26') - 1) * 100)}%`],
      ['Clients above US$1 m', ...SQ.clientsAbove1m, `+${SQ.clientsAbove1m[4] - SQ.clientsAbove1m[0]}`],
      ['Employees', ...SQ.employees.map(n0), `+${n1((SQ.employees[4] / SQ.employees[0] - 1) * 100)}%`],
      ['DSO (days)', ...SQ.dsoDays, '–'],
    ], source: 'Screener.in (₹ lines); Indegene fact sheets (US$, clients, people, DSO). Q4FY26 net profit is after the ₹20 cr TCPA provision.' } },
    { exhibit: { type: 'table', title: 'What management has said (to 30-Sep-2026)', head: ['Date', 'Statement', 'Our read'], wide: [1, 2], rows: [
      ['31-Jul-2026 (Q1 call)', 'FY27 organic growth better than FY26 (~12% constant currency), with acceleration in H2; no numeric guidance', `We have US$ +${n1(BUILD[0].usdGrowth)}% (organic ~12%), Q2-Q4 +${UB.qoqPct.join('% / +')}% QoQ`],
      ['31-Jul-2026', 'Q2 margins stable despite wage hikes', `Q2FY27E ${UB.marginQ2Q4Pct[0]}% (Screener basis)`],
      ['31-Jul-2026', 'EBITDA margin back to 19-20% in H2 / Q4FY27; investments of Oct-2025 normalise over ~six quarters', `Q3 ${UB.marginQ2Q4Pct[1]}%, Q4 ${UB.marginQ2Q4Pct[2]}%; FY28E ${n1(F.ebitdaMargin[1])}%`],
      ['31-Jul-2026', '>US$10 m-ACV outcome-based omnichannel deal: revenue from Q3FY27, costs already in the P&L', 'Behind our Q3 +4% QoQ'],
      ['30-Apr-2026 (Q4 call)', 'Amortisation of acquired intangibles to stabilise and come off in the latter half of FY27', `D&A ₹${F.dep.join(' / ')} cr`],
      ['31-Jul-2026', 'Hedge accounting from Jan-2026; undesignated contracts swing other income until Dec-2026', 'No FX in our forecasts'],
    ], source: 'Q4FY26 call (30-Apr-2026); Q1FY27 call (31-Jul-2026, transcript filed 6-Aug-2026)' } },
    { pair: [
      { type: 'waterfall', title: `EBITDA FY26 ₹${n0(BR[0])} cr → FY28E ₹${n0(BR[3])} cr: four-fifths from growth`, unit: '₹ crore', x: ['FY26', 'Revenue growth at FY26 margin', `Margin ${n1(m26 * 100)}% → ${n1(F.ebitdaMargin[1])}%`, 'FY28E'], series: [{ name: '₹ cr', values: BR, fmt: 'num' }], fmt: 'num', totalFmt: 'num', source: 'Screener.in (FY26); GAM' },
      { type: 'column', title: 'FY27E quarter by quarter: revenue (₹ cr)', unit: '₹ crore', x: QB.map(r => r[0]), series: [{ name: 'Revenue', values: QB.map(r => Math.round(r[2])), fmt: 'num' }, { name: 'EBITDA', values: QB.map(r => Math.round(r[3])), fmt: 'num' }], labels: 'all', source: 'Q1FY27 actual (Screener basis); GAM estimates Q2-Q4' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Clean audit and strong cash conversion; the noise is FX, acquisitions and a US class action',
  blocks: [
    { p: `**Two profit numbers.** For FY26 Indegene reported net profit of ₹${n1(Y26.patCr)} cr and an "adjusted" ₹${n1(Y26.adjPatCr)} cr, adding back ${Y26.adjItems}. On the adjusted basis FY26 EPS would be ~₹${n2(Y26.adjPatCr / X.shares)} instead of ₹${n2(A.eps[b])}. We value on reported EPS, as the brokers do, but our forecasts carry none of these items (no FX, no exceptionals), so FY27E onwards is effectively "clean".` },
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Item', 'What we found', 'Score'], wide: [1], rows: [
      ['Audit opinion', `${C.governance.auditor}`, 'GREEN'],
      ['FX and hedges', 'FY26: ₹39.8 cr mark-to-market loss on undesignated forwards in other income; hedge accounting from Jan-2026, so this fades after Dec-2026', 'AMBER'],
      ['Acquisitions and earn-outs', `Goodwill ₹${n0(X.BM26.goodwillCr)} cr, intangibles ₹${n0(X.BM26.intangiblesCr)} cr at Mar-26; earn-outs ₹${n1(X.BM26.contingentConsiderationCr)} cr payable at fair value (changes go through the P&L); ₹14.8 cr of one-time deal and restructuring costs in FY26`, 'AMBER'],
      ['Exceptional / legal', 'TCPA class action (US, filed 2020): ₹20.3 cr provided in FY26 against a claims-made settlement framework of up to US$4.72 m (court approval pending)', 'AMBER'],
      ['Tax', 'ETR 23.6% (FY26), 23.9% (Q1FY27). Draft transfer-pricing order for AY2023-24 proposes a ₹111.4 cr income adjustment (MAP filed); a separate ₹43.7 cr demand incl. interest for the same year. the transfer-pricing matter is disclosed, not provided (management, with external tax advice, expects to defend it)', 'AMBER'],
      ['Cash conversion', `Operating cash ${n0(A.cfo[b] / A.ebitda[b] * 100)}% of EBITDA in FY26 and free cash ${n0(A.fcf[b] / A.pat[b] * 100)}% of net profit (Screener); DSO ${SQ.dsoDays.join(' / ')} days`, 'GREEN'],
      ['Segment disclosure', 'Three segments with revenue and result in the AR; quarterly mix and client tiers in fact sheets', 'GREEN'],
    ], source: 'AR FY26 (audit report, notes on business combinations, contingent liabilities and litigation); Q4FY26 presentation (adjusted PAT bridge); Screener.in' } },
    { callout: '**Overall: AMBER.** The accounts are audited by Deloitte with an unmodified opinion and cash conversion is excellent (operating cash above EBITDA in FY26). The amber is for noise, not doubt: four acquisitions in a year with fair-valued earn-outs, FX marks on hedges until Dec-2026, a class-action provision and two open tax matters for AY2023-24. Each is disclosed; together they make reported profit lumpier than the business.' },
  ],
};

module.exports = { guidance, quality };
