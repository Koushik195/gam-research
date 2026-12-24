// NSE (544937) report, part 3: the options franchise and BSE's challenge; the steadier non-transaction businesses.
const X = require('./544937.ctx');
const { C, F, AS, n0, n1, n2, FY26, Q1, SA, SQ, YRS, RB, optRev, cashRev, futRev, fy26Rates, q1Rates } = X;
const lakh = v => n1(v * 1e5); // fee per Rs1 of turnover (Rs crore / Rs crore) -> Rs per Rs1 lakh

const options = {
  id: 'options', nav: 'Options and BSE', kicker: 'The main earner', title: `Equity options: ${Math.round(FY26.opt / FY26.revenue * 100)}% of revenue, and a share that fell from 97% to ${Math.round(Q1.share.optPremium)}% in two years`,
  blocks: [
    { p: `NSE charges members a fee on the **premium** traded in options (not the notional value): about ₹${lakh(fy26Rates.opt)} per ₹1 lakh of premium in FY26 and ₹${lakh(q1Rates.opt)} in Q1FY27 on our arithmetic (both sides of the trade; transaction charges ÷ premium turnover). Index options with weekly expiries were the engine of FY22-25. **Three regulatory changes reset it.** From 20-Nov-2024 SEBI allowed each exchange weekly expiries on only one benchmark index; from 1-Sep-2025 NSE's weekly contracts expire on Tuesdays and BSE's on Thursdays; from Apr-2026 STT on option selling rose from 0.10% to 0.15% of premium (and on futures from 0.02% to 0.05%). BSE's relaunched index derivatives took share at each step (Emkay lists BSE's share gains as a risk, 24-Sep-2026). NSE's share of equity-options premium: **${SA.map(a => `${a.optShare}% (${a.fy})`).join(', ')}, ${Q1.share.optPremium}% (Q1FY27)**.` },
    { pair: [
      { type: 'column', title: 'Options charges: ₹9,550 cr → ₹10,194 cr → ₹9,998 cr', unit: 'Transaction charges on equity options (₹ crore); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Options', values: [...SA.map(a => Math.round(a.opt)), ...optRev.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Abridged prospectus p.10; GAM estimates' },
      { type: 'column', title: 'Our volume path: premium ADTV +10% a year after FY27E', unit: 'NSE options premium ADTV (₹ crore a day)', x: [...SA.map(a => a.fy), 'Q1FY27', ...YRS], series: [{ name: 'Premium ADTV', values: [...SA.map(a => Math.round(a.premAdtv)), Math.round(SQ[1].premAdtv), ...RB.premAdtv], fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Abridged prospectus p.10; GAM estimates' },
    ] },
    { p: `**Our assumption.** Q1FY27 premium ADTV was ₹${n0(Q1.adtv.premium)} cr (+${Math.round((Q1.adtv.premium / Q1.adtvPrev.premium - 1) * 100)}% YoY): the industry grew fast enough to offset the lost share. PL Capital put NSE's share at ~65% for FY27 to date (24-Sep-2026). We model FY27E at ₹${n0(RB.premAdtv[0])} cr a day (below Q1, for the lower share and the STT rise), then +10% a year: industry premium growing in the low teens and NSE's share drifting down a little more. That gives options revenue of ₹${optRev.map(n0).join(' / ')} cr in FY27-29E. **Each 10% of FY28-29E options volume is worth ~₹${n2(X.optCut)} of Sep-28E EPS** (~₹${n0(X.optCut * X.pem.base)} a share at our multiple).` },
    { callout: '**So what:** NSE still owns liquidity in Nifty, stock options and futures (~99.7% of futures), but in weekly index options it now has a real competitor and a regulator that wants less speculation. The question is no longer whether NSE dominates, but how much of the options market it keeps.' },
  ],
};

const other = {
  id: 'other', nav: 'Cash, data and colocation', kicker: 'The steadier part', title: `Cash equities, data, colocation and indices: ~${Math.round((FY26.revenue - FY26.opt - FY26.fut) / FY26.revenue * 100)}% of revenue, growing 10-40%`,
  blocks: [
    { p: `**Cash equities** (₹${n0(FY26.cash)} cr in FY26) are a near-monopoly (${FY26.share.cash}% of turnover): ADTV ₹${n0(Q1.adtv.cash)} cr in Q1FY27, +${Math.round((Q1.adtv.cash / Q1.adtvPrev.cash - 1) * 100)}%, at ~₹${lakh(q1Rates.cash)} per ₹1 lakh. **Futures** (₹${n0(FY26.fut)} cr) are ~99.7% NSE but shrank after the STT rise. **Non-transaction revenue** was ₹${n0(RB.fy26.nonTxn)} cr in FY26 and ₹${n0(RB.q1fy27.nonTxn)} cr in Q1FY27 (₹${n0(RB.q1fy27.nonTxn * 4)} cr annualised): connectivity ₹${n0(FY26.connectivity)} cr (cut in Q1FY27 as recovery charges were revised), colocation racks ₹${n0(FY26.racks)} cr (+${Math.round((Q1.racks / 45.82 - 1) * 100)}% in Q1), data feed and terminals ₹${n0(FY26.dataFeed)} cr (+${Math.round((Q1.dataFeed / 106.38 - 1) * 100)}%), index licensing ₹${n0(FY26.licensing)} cr, clearing for other exchanges ₹${n0(FY26.clearing)} cr, listing ₹${n0(FY26.listing)} cr and income on operating investments ₹${n0(FY26.incomeOnInvestments)} cr.` },
    { pair: [
      { type: 'column', title: 'Cash-market charges: up 37% in FY25, −8% in FY26', unit: 'Transaction charges, cash market (₹ crore); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Cash market', values: [...SA.map(a => Math.round(a.cash)), ...cashRev.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Abridged prospectus p.10; GAM estimates' },
      { type: 'column', title: 'Non-transaction revenue: ~₹3,500 cr, +10% a year in our model', unit: '₹ crore; FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Non-transaction', values: [...SA.map(a => Math.round(a.listing + a.racks + a.connectivity + a.dataFeed + a.licensing + a.clearing + a.incInv + a.othersOp)), ...RB.nonTxn], fmt: 'num' }], labels: 'all', source: 'Abridged prospectus pp.10-11; GAM estimates' },
    ] },
    { callout: `**So what:** these lines make NSE more than an options casino, but they are ~${Math.round(RB.fy26.nonTxn / FY26.revenue * 100)}% of revenue. We grow them 10% a year (₹${RB.nonTxn.map(n0).join(' / ')} cr), and futures +6% and cash +10% a year (₹${futRev.map(n0).join(' / ')} cr and ₹${cashRev.map(n0).join(' / ')} cr).` },
  ],
};

module.exports = { options, other };
