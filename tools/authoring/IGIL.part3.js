// IGIL report, part 3: latest quarter and guidance (with an EBITDA bridge to FY28E) and earnings quality (year-end change,
// common-control deal, ESOP dilution, leases, cash conversion). As of 30-Sep-2026.
const X = require('./IGIL.ctx');
const { C, Q1, Y26, A, F, Q, SQ, b, n0, n1, n2 } = X;
const e26 = A.ebitda[b], m26 = A.ebitdaMargin[b] / 100, G = C.guidanceFy27, FM = Y26.fifteenMonths;
const BR = [e26, (F.sales[1] - A.sales[b]) * m26, F.sales[1] * (F.ebitdaMargin[1] / 100 - m26), F.ebitda[1]].map(Math.round);
const last5 = Q.labels.slice(-5), qv = (k, l) => Q[k][Q.labels.indexOf(l)], sq = l => SQ.find(r => r.q === l);
const yoy = k => n1((qv(k, 'Q1FY27') / qv(k, 'Q1FY26') - 1) * 100);

const guidance = {
  id: 'quarter', nav: 'Latest quarter & guidance', kicker: 'Q1FY27 and guidance', title: `Q1FY27: revenue +${Q1.revenueYoY}%, profit +${Q1.patYoY}%; guidance of 15% revenue and 20% EBITDA growth looks safe`,
  blocks: [
    { p: `**The quarter (Apr-Jun 2026).** ${Q1.reportsM} m reports (+${Q1.reportsYoY}%) at ₹${n0(Q1.arpRs)} each (+${Q1.arpYoY}%) gave revenue of ₹${n0(Q1.revenueMn / 10)} cr (+${Q1.revenueYoY}%). AGL, bought in February, added ~3 points of the growth and ~3 points of the price rise. Lab-grown loose stones grew ${Q1.growth.LGD}%, lab-grown jewellery ${Q1.growth.LGDJewellery}%, natural stones ${Q1.growth.ND}% and natural jewellery ${Q1.growth.NDJewellery}%. EBITDA ₹${n0(Q1.ebitdaMn / 10)} cr (${Q1.ebitdaMarginPct}%, +270 bp YoY) despite IPL sponsorship and brand spend of just under ₹5 cr. Other income ₹${n1(Q1.otherIncomeMn / 10)} cr (interest on ~₹800 cr of deposits); net profit ₹${n0(Q1.patMn / 10)} cr (+${Q1.patYoY}%). India standalone: revenue ₹${n0(Q1.standalone.revenueMn / 10)} cr (+22%), margin ${Q1.standalone.ebitdaMarginPct}%, lower YoY because India now pays commission to overseas units that push IGI reports with retailers.` },
    { exhibit: { type: 'table', title: 'Quarterly snapshot (₹ crore unless stated)', head: ['', ...last5, 'YoY'], rows: [
      ['Reports (million)', ...last5.map(l => n2(sq(l).reports)), `+${n1((sq('Q1FY27').reports / sq('Q1FY26').reports - 1) * 100)}%`],
      ['Price per report (₹)', ...last5.map(l => n0(sq(l).arp)), `+${n1((sq('Q1FY27').arp / sq('Q1FY26').arp - 1) * 100)}%`],
      ['Revenue', ...last5.map(l => n0(qv('sales', l))), `+${yoy('sales')}%`],
      ['EBITDA', ...last5.map(l => n0(qv('ebitda', l))), `+${yoy('ebitda')}%`],
      ['EBITDA margin', ...last5.map(l => `${qv('opm', l)}%`), '–'],
      ['Other income', ...last5.map(l => n0(qv('otherIncome', l))), '–'],
      ['Net profit', ...last5.map(l => n0(qv('pat', l))), `+${yoy('pat')}%`],
    ], source: 'Screener.in (₹ lines, rounded); company presentations (reports, price per report). Quarters re-labelled to the new April-March year: Q1FY27 = Apr-Jun 2026.' } },
    { exhibit: { type: 'table', title: 'Guidance and what management has said (to 30-Sep-2026)', head: ['Date', 'Statement', 'Our forecast'], wide: [1, 2], rows: [
      ['Q4FY26 call (20-May-2026); repeated in Q1FY27 call', `FY27 revenue growth ~${G.revenueGrowthPct}% organic, ${G.agl}`, `FY27E +${n1(F.salesGrowth[0])}% (₹${n0(F.sales[0])} cr)`],
      ['same', `FY27 EBITDA growth ~${G.ebitdaGrowthPct}%`, `+${n1((F.ebitda[0] / e26 - 1) * 100)}% (₹${n0(F.ebitda[0])} cr)`],
      ['Q1FY27 call', G.marginComment, `${n1(F.ebitdaMargin[0])}% FY27E vs ${n1(A.ebitdaMargin[b])}% FY26`],
      ['Q1FY27 call', G.pricing, 'No list-price change in FY27-29E'],
      ['Q1FY27 call', 'Lab-grown growers talk of doubling their business over the next three years; capacity is being added', `Loose lab-grown revenue +${X.RB.growth.lgd.join('% / +')}%`],
      ['Q3 CY2025 call (27-Jan-2026)', 'Cash to be used for dividends and acquisitions; M&A options under evaluation', `Payout ${X.ASJ.payout[0]}% (FY26 level); no acquisitions modelled`],
    ], source: 'Earnings calls (27-Jan-2026, 20-May-2026, 23-Jul-2026); Investor Day (3-Aug-2026)' } },
    { pair: [
      { type: 'waterfall', title: `EBITDA FY26 ₹${n0(BR[0])} cr → FY28E ₹${n0(BR[3])} cr: almost all from volume`, unit: '₹ crore', x: ['FY26', 'Revenue growth at FY26 margin', `Margin ${n1(m26 * 100)}% → ${n1(F.ebitdaMargin[1])}%`, 'FY28E'], series: [{ name: '₹ cr', values: BR, fmt: 'num' }], fmt: 'num', totalFmt: 'num', source: 'Company (FY26, sum of four quarters); GAM' },
      { type: 'column', title: 'Seasonality: Jan-Mar is the strongest quarter', unit: '₹ crore', x: SQ.map(r => r.q), series: [{ name: 'Revenue', values: SQ.map(r => r.rev), fmt: 'num' }, { name: 'EBITDA', values: SQ.map(r => r.ebitda), fmt: 'num' }], labels: 'none', source: 'Company presentations' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Simple, cash-backed earnings; the complications are a 15-month year, a deal with the owner and option dilution',
  blocks: [
    { p: `**A 15-month year.** IGI moved its year-end from December to March, so its audited 2025-26 accounts cover 15 months (1-Jan-2025 to 31-Mar-2026: revenue ₹${n0(FM.revenue / 10)} cr, profit ₹${n0(FM.pat / 10)} cr, basic EPS ₹${n2(FM.epsBasic)}). To keep growth rates honest we replace that column with the sum of the four quarters April 2025 to March 2026 (revenue ₹${n0(A.sales[b])} cr, profit ₹${n0(A.pat[b])} cr, EPS ₹${n2(A.eps[b])}); the history before that is calendar years. Cash flow and the balance sheet are as reported (cash flow for 15 months).` },
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Item', 'What we found', 'Score'], wide: [1], rows: [
      ['Audit opinion', C.governance.auditor, 'GREEN'],
      ['Year-end change', '15-month 2025-26; growth must be read on matched 12-month periods (we use quarter sums)', 'AMBER'],
      ['Related-party deal', `${C.governance.relatedParty}`, 'AMBER'],
      ['Dilution', `${C.shares.note} We use basic shares (${n2(X.SHARES)} cr) as the company and Screener do; on diluted shares FY27E EPS would be ~3% lower.`, 'AMBER'],
      ['Leases', `Lease liabilities ₹${n0(C.balanceMar26.leaseLiabilitiesMn / 10)} cr (laboratories, offices): their cost sits in interest and depreciation, so EBITDA is before rent`, 'AMBER'],
      ['Cash conversion', `15 months to Mar-2026: operating cash ₹${n0(FM.cfo / 10)} cr = ${n0(FM.cfo / FM.ebitda * 100)}% of EBITDA and ${n0(FM.cfo / FM.pat * 100)}% of net profit; capex ₹${n0(FM.capex / 10)} cr`, 'GREEN'],
      ['Other income', `₹${n0(FM.otherIncome / 10)} cr in the 15 months, ₹${n0(FM.fdInterest / 10)} cr of it interest on fixed deposits: real, but it is ~${n0(Y26.otherIncome / (Y26.pat / 0.745) * 100)}% of pre-tax profit`, 'GREEN'],
    ], source: 'Annual Report 2025-26 (audit report, EPS note, lease and cash-flow notes); company presentations' } },
    { callout: '**Overall: AMBER.** The earnings are simple (fees in, salaries and rent out) and backed by cash, and the audit is clean. The amber is for things a reader has to adjust for: the 15-month year, the ₹1,300 cr purchase of the Belgium and Netherlands businesses from the promoter with IPO money, ~3.4% dilution from options, and lease costs below EBITDA.' },
  ],
};

module.exports = { guidance, quality };
