// LATENTVIEW report, part 3: the latest quarter and guidance (Q1FY27, the 12% target, the arithmetic it needs) and earnings
// quality (adjusted vs reported, other income, minorities, cash conversion, the accounting flag). As of 30-Sep-2026.
const X = require('./LATENTVIEW.ctx');
const { C, SG, Y26, Q1, DP, A, F, Q, QB, UB, n0, n1, n2, b, ai, guideUsd, cqgrNeeded, BUILD } = X;
const G = C.guidance, OIc = Y26.otherIncome, treas26 = OIc.interestCr + OIc.fundFairValueCr + OIc.gainOnSaleCr, treas25 = OIc.fy25.interestCr + OIc.fy25.fundFairValueCr + OIc.fy25.gainOnSaleCr;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], at = (k, y) => A[k][ai(y)];
const hit7 = SG.quarterly.usdQoQPct.slice(1, -1).filter(v => v >= 7).length;

const guidance = {
  id: 'guidance', nav: 'Latest quarter & guidance', kicker: 'Q1FY27 and guidance', title: `Q1FY27 missed the company's own warning; the 12% target now needs ~${n0(cqgrNeeded)}% growth every quarter`,
  blocks: [
    { p: `**The quarter.** Q1FY27 revenue was US$${Q1.usdRevenueM} m, down ${Math.abs(Q1.usdQoQPct)}% on Q4FY26 and up ${Q1.usdYoYPct}% on a year earlier; in rupees ₹${n1(Q1.revenueCr)} cr (${Q1.inrQoQPct}% QoQ, +${Q1.inrYoYPct}% YoY, the rupee doing much of the work). ${Q1.preAnnounced}. Three things went wrong, in the CFO's words: ${Q1.why.map((w, i) => `(${i + 1}) ${w.charAt(0).toLowerCase() + w.slice(1)}`).join('; ')}. Financial services grew 24% QoQ and technology 4%; retail and consumer goods fell 32%. ${Q1.marginBridge}. Net profit attributable to owners was ₹${n1(Q1.patOwnersCr)} cr, EPS ₹${Q1.basicEps} (₹${Q1.q1fy26.eps} a year earlier): profit fell year on year although rupee revenue rose 22%, because the margin was lower and the tax rate was ${Q1.etrPct}% against 17.8%.` },
    { exhibit: { type: 'table', title: 'Q1FY27 against the previous quarter and a year earlier', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'QoQ', 'YoY'], rows: [
      ['Revenue (US$ m)', Q1.q1fy26.usdRevenueM, Q1.q4fy26.usdRevenueM, Q1.usdRevenueM, `${Q1.usdQoQPct}%`, `+${Q1.usdYoYPct}%`],
      ['Revenue (₹ cr)', n1(Q1.q1fy26.revenueCr), n1(Q1.q4fy26.revenueCr), n1(Q1.revenueCr), `${Q1.inrQoQPct}%`, `+${Q1.inrYoYPct}%`],
      ['Adjusted EBITDA margin (company)', `${Q1.q1fy26.adjEbitdaPct}%`, `${Q1.q4fy26.adjEbitdaPct}%`, `${Q1.adjEbitdaPct}%`, '−3.7 pts', '−1.8 pts'],
      ['EBITDA margin (Screener basis, after transaction costs)', `${Q.opm.at(-5)}%`, `${Q.opm.at(-2)}%`, `${n1(Q1.ebitdaPct)}%`, '', ''],
      ['Other income (₹ cr)', n1(23.4), n1(16.2), n1(Q1.otherIncomeCr), '', ''],
      ['Profit after tax, before minorities (₹ cr)', n1(Q1.q1fy26.patCr), n1(Q1.q4fy26.patCr), n1(Q1.patCr), '−14.5%', '−6.9%'],
      { hl: true, cells: ['**EPS (₹)**', `**${Q1.q1fy26.eps}**`, `**${Q1.q4fy26.eps}**`, `**${Q1.basicEps}**`, '−8.8%', '−5.5%'] },
      ['Utilisation', '82%', `${Q1.kpis.utilisationQ4Pct}%`, `${Q1.kpis.utilisationPct}%`, '', ''],
    ], source: 'Latent View Q1FY27 presentation (p.14, p.26); Prabhudas Lilladher (utilisation). Screener rounds quarterly margins to whole numbers.' } },
    { p: `**The guidance.** ${G.fy27Growth} ${G.q2} ${G.fy27Margin} ${G.mediumTerm}` },
    { exhibit: { type: 'table', title: 'What the 12% target needs, and what we assume (US$ m)', head: ['', 'Q1FY27 (actual)', 'Q2FY27E', 'Q3FY27E', 'Q4FY27E', 'FY27E', 'Growth'], rows: [
      [`Company target: +12% (needs +${n1(cqgrNeeded)}% a quarter)`, n1(UB.q1Fy27UsdM), ...[1, 2, 3].map(k => n1(UB.q1Fy27UsdM * Math.pow(1 + cqgrNeeded / 100, k))), n1(guideUsd), '+12.0%'],
      { hl: true, cells: [`**GAM: +${UB.qoqPct.join('% / +')}% QoQ**`, ...QB.map(r => `**${n1(r[1])}**`), `**${n1(BUILD[0].usd)}**`, `**+${n1(BUILD[0].usdGrowth)}%**`] },
      ['GAM revenue (₹ cr)', ...QB.map(r => n0(r[2])), n0(BUILD[0].sales), `+${n1((BUILD[0].sales / A.sales[b] - 1) * 100)}%`],
      ['GAM EBITDA (₹ cr, Screener basis)', ...QB.map(r => n1(r[3])), n0(BUILD[0].ebitda), `${n1(BUILD[0].pct)}% margin`],
    ], source: `GAM; company guidance (Q1FY27 call). QoQ growth reached 7% in ${hit7} of the eight quarters before Q1FY27, one of them the first quarter of Decision Point. Prabhudas Lilladher assumes +10.3% for FY27E.` } },
    { callout: `**Our view:** we believe the Q2 bounce (confirmed consumer-goods work, a recovering technology account) but not the full-year target: the company has just missed a forecast it made days before the quarter ended, and its new CEO had been in the job for two weeks when the target was repeated. We take +${n1(BUILD[0].usdGrowth)}%. On margins we are at the middle of the 20-21% guidance on the company's adjusted basis (${n1(F.ebitdaMargin[0])}% on Screener's).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed profit, but read "adjusted EBITDA", "PAT" and other income with care (AMBER)',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Operating cash ₹${n0(yrs.reduce((s, y) => s + at('cfo', y), 0))} cr against net profit ₹${n0(yrs.reduce((s, y) => s + at('pat', y), 0))} cr over FY21-26 (${n0(yrs.reduce((s, y) => s + at('cfo', y), 0) / yrs.reduce((s, y) => s + at('pat', y), 0) * 100)}%). It looks low only because profit includes treasury income, which is not operating cash; against EBITDA, pre-tax operating cash was 86-107% each year (Screener).`, 'GREEN'],
      ['"Adjusted EBITDA"', `The company's headline margin adds back Decision Point transaction-related costs: ₹${n1(Y26.transactionCostCr)} cr in FY26 (23.0% adjusted against 22.3% reported). Small, and ended in Q1FY27. We use the reported basis.`, 'AMBER'],
      ['"Reported PAT"', `The company quotes profit before minorities (₹${n1(Y26.patCr)} cr in FY26); owners' profit, the basis of EPS, was ₹${n1(Y26.patOwnersCr)} cr. We use owners' profit throughout.`, 'AMBER'],
      ['Other income', `₹${n1(Y26.otherIncomeCr)} cr in FY26 = ${n0(Y26.otherIncomeCr / Y26.pbtCr * 100)}% of profit before tax: treasury income ₹${n1(treas26)} cr (₹${n1(treas25)} cr in FY25) plus a ₹${n1(OIc.forexGainCr)} cr forex gain (₹${n1(OIc.fy25.forexGainCr)} cr). Fair-value gains on mutual funds (₹${n1(OIc.fundFairValueCr)} cr) are unrealised.`, 'AMBER'],
      ['Tax', `Effective rate ${Y26.etrPct}% in FY26 (${Y26.etrFy25Pct}% in FY25) after a deferred-tax asset was created in Q4; ${Q1.etrPct}% in Q1FY27. We use 25-25.5%.`, 'AMBER'],
      ['Decision Point liability', `₹${n1(DP.dispute.recognisedCr)} cr provided for the last 20%; the sellers claim ₹${n1(DP.dispute.claimCr)} cr. Changes in the liability go through equity, not profit; ₹4.0 cr of interest on it went through finance cost in FY26. The auditors added an emphasis of matter.`, 'AMBER'],
      ['Goodwill and intangibles', `Goodwill ₹${n0(DP.goodwillCr)} cr, a key audit matter; Decision Point's Q1FY27 revenue drop is the kind of event an impairment test looks at. No impairment has been booked.`, 'AMBER'],
      ['Receivables', `Debtor days ${at('debtorDays', 'FY24')} (FY24) to ${at('debtorDays', 'FY26')} (FY25-26) on Screener, after Decision Point; contract assets ₹18.8 cr at Mar-26 (₹7.3 cr).`, 'AMBER'],
      ['Share-based pay', `ESOP cost close to nil (−₹0.1 cr in FY26, ₹0.9 cr in FY25); dilution 0.2% a year.`, 'GREEN'],
      ['Auditor', `${C.management.auditor}`, 'GREEN'],
    ], source: 'AR FY26 (consolidated accounts, notes 17, 18, 19, 30; auditor\'s report); Screener.in; GAM' } },
    { pair: [
      { type: 'stacked', title: `Other income: ₹${n1(OIc.fy25.totalCr)} cr (FY25), ₹${n1(Y26.otherIncomeCr)} cr (FY26)`, unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Interest', values: [OIc.fy25.interestCr, OIc.interestCr], fmt: 'n1' }, { name: 'Fund gains (fair value and sales)', values: [+(OIc.fy25.fundFairValueCr + OIc.fy25.gainOnSaleCr).toFixed(1), +(OIc.fundFairValueCr + OIc.gainOnSaleCr).toFixed(1)], fmt: 'n1' }, { name: 'Forex gain', values: [OIc.fy25.forexGainCr, OIc.forexGainCr], fmt: 'n1' }, { name: 'Other', values: [OIc.fy25.otherCr, OIc.otherCr], fmt: 'n1' }], labels: 'all', source: 'AR FY26 note 17' },
      { type: 'line', title: 'Operating cash before tax as % of EBITDA: 86-107%', unit: 'CFO before tax ÷ EBITDA (%)', x: yrs, series: [{ name: 'Cash conversion', values: yrs.map(y => { const i = X.A.labels.indexOf(y); return Math.round((X.A.cfo[i] + X.A.taxesPaid[i]) / X.A.ebitda[i] * 100); }), fmt: 'pct0' }], labels: 'all', min: 60, max: 120, source: 'Screener.in (consolidated cash flow: operating cash flow plus taxes paid, over EBITDA)' },
    ] },
    { callout: '**Verdict: AMBER (as on the cover).** Nothing here suggests the profit is not real: it converts to cash, the auditor is a Big Four firm and the adjustments are small. The amber is for presentation and for one open item: headline "adjusted EBITDA" and "PAT" both flatter slightly, a quarter of pre-tax profit is treasury and forex income, and the final Decision Point payment is disputed at three times the amount provided.' },
  ],
};

module.exports = { guidance, quality };
