// K.P.R. Mill report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./KPRMILL.ctx2');
const { C, D, F, A, b, AS, AJ, SQ, n0, n1, n2, Q1, FY26, treas0, ST } = X;
const OH = D.ownership, G = C.guidance, MG = C.management, H = C.holders, OI = FY26.otherIncomeBreakup, L = Q1.lines;
const cur = ST.filter(s => s.current && s.eps);
const rng = (k2, y) => { const v = cur.map(s => s[k2]?.[y]).filter(x => x != null); return v.length ? `${n0(Math.min(...v))}-${n0(Math.max(...v))}` : 'n.d.'; };
const rng1 = (k2, y) => { const v = cur.map(s => s[k2]?.[y]).filter(x => x != null); return v.length ? `${n1(Math.min(...v))}-${n1(Math.max(...v))}` : 'n.d.'; };
const mrg = y => { const v = cur.filter(s => s.ebitda?.[y] && s.sales?.[y]).map(s => s.ebitda[y] / s.sales[y] * 100); return `${n1(Math.min(...v))}-${n1(Math.max(...v))}%`; };
const treasury26 = OI.interestOnDeposits + OI.otherInterest + OI.mutualFundGains, subsidies26 = OI.investmentPromotionSubsidy + OI.sugarSubsidy;
const promoterPay = 16.72 * 3;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: profit +22%, but from yarn prices and ethanol, not garments',
  blocks: [
    { p: `Revenue rose ${n1(Q1.revenueYoY)}% to ₹${n0(Q1.revenue)} cr. Textiles grew ${Q1.textileRevYoY}% and the sugar segment ${Q1.sugarRevYoY}%. By line: garments ₹${L.garments} cr (${n0((L.garments / L.garmentsLy - 1) * 100)}%), yarn and fabric ₹${L.yarnFabric} cr (+${n0((L.yarnFabric / L.yarnFabricLy - 1) * 100)}%), sugar ₹${L.sugar} cr (+${n0((L.sugar / L.sugarLy - 1) * 100)}%), ethanol ₹${L.ethanol} cr (+${n0((L.ethanol / L.ethanolLy - 1) * 100)}%). EBITDA before other income rose 21% to ₹${n0(Q1.ebitdaExOther)} cr, a ${Q1.ebitdaMargin}% margin against ${Q1.ebitdaMarginLy}%: gross margin was up ${Q1.grossMarginChgBp / 100} points to ${Q1.grossMargin}%, partly spent on staff cost (+${Q1.employeeCostYoY}%) and other expenses (+${Q1.otherExpensesYoY}%). Net profit rose ${n1(Q1.patYoY)}% to ₹${n0(Q1.pat)} cr, EPS ₹${n2(Q1.eps)}. Cash and equivalents reached ₹${n0(Q1.cash)} cr.` },
    { exhibit: { type: 'table', title: 'What management has said (it holds no results calls)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Disclosure', G.calls], ['Outlook', G.outlook], ['Capex', G.capex], ['Trade', G.tradeView],
    ], source: 'AR FY26 (chairman\'s letter, board\'s report); Q1FY27 investor presentation (13-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹1,766 cr in Q1FY26, ₹1,936 cr in Q1FY27', unit: 'Revenue (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in; company results' },
      { type: 'column', title: 'Quarterly EBITDA margin: 17.6% in Q1FY26, 19.4% in Q1FY27', unit: 'EBITDA margin before other income (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'all', source: 'Screener.in; company results' },
    ] },
    { callout: '**Our read:** a good quarter for the wrong reasons. The two lines that grew fastest, ethanol and yarn, are the ones whose prices the company does not set and whose gains have reversed before. Garments, which the valuation depends on, shrank. The share rose more than 6% the next day on the capex plan. We would wait for garment volumes to turn before paying for the plan.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Clean accounts; watch the other income, the subsidies and the company\'s own EBITDA definition',
  blocks: [
    { p: 'We found nothing that questions the accounts. B S R & Co. LLP gave an unqualified opinion on FY26, there are no minorities, no capitalised costs of note and no exceptional items. Cash conversion is good: operating cash flow was ₹1,401 cr in FY25 and ₹1,108 cr in FY26 against EBITDA of ₹1,246 cr and ₹1,267 cr. Five points still matter for how the profit is read.' },
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Item', 'Size', 'So what'], wide: [2], rows: [
      ['Other income nearly doubled', `₹${n1(FY26.otherIncome)} cr in FY26 (₹${n1(OI.fy25Total)} cr in FY25); ₹${n1(Q1.otherIncome)} cr in Q1FY27`, `${n0(FY26.otherIncome / FY26.pbt * 100)}% of FY26 profit before tax. Interest and mutual-fund gains were ₹${n1(treasury26)} cr (₹${n1(OI.fy25Treasury)} cr) as deposits rose from ₹202 cr to ₹1,303 cr. Without the ₹${n0(FY26.otherIncome - OI.fy25Total)} cr rise in other income, FY26 profit before tax would have grown 1%, not 6.7%.`],
      ['Subsidies inside other income', `₹${n1(subsidies26)} cr in FY26 (sugar subsidy ₹${n1(OI.sugarSubsidy)} cr, investment promotion subsidy ₹${n1(OI.investmentPromotionSubsidy)} cr)`, 'Recurring so far, but they depend on state policy. We assume ₹16 cr a year.'],
      ['Gain on sale of plant', `₹${n1(OI.gainOnSaleOfPlant)} cr in FY26 (₹1.1 cr in FY25)`, 'One-off; property, plant and equipment worth ₹47.5 cr was sold to a promoter-owned company in the year (see governance). We exclude the gain from forecasts.'],
      ['Company "EBITDA" includes other income', `₹${n0(FY26.ebitdaInclOther)} cr and 20.7% vs ₹${n0(FY26.ebitdaExOther)} cr and 19.1% without it`, 'The presentation margin rose in FY26 (20.4% to 20.7%); the operating margin fell (19.5% to 19.1%). We use the second.'],
      ['Export incentives inside revenue', `₹${n0(FY26.products.exportIncentives)} cr in FY26 (₹192 cr in FY25)`, '3.2% of revenue and about 17% of EBITDA: duty drawback and similar schemes. Policy-set; normal for the industry.'],
      ['Discounted invoices off balance sheet', '₹60 cr at Mar-2026 (₹116 cr a year earlier)', 'Small against ₹640 cr of receivables; disclosed as a contingent liability.'],
    ], source: 'AR FY26 notes 27, 28, 36, 40 and cash-flow statement; Q4FY26 presentation; Screener.in' } },
    { p: `**How we build other income.** Treasury income is a yield on opening net cash (₹${n0(treas0)} cr at Mar-2026 on the model's measure: deposits, cash and mutual funds less borrowings): ${AS.treasuryYield[0]}% in FY27E, ${AS.treasuryYield[1]}% in FY28E and ${AS.treasuryYield[2]}% in FY29E. To that we add ₹${AS.otherIncome[0]} cr a year: ${AJ._otherIncomeWhy.split(': ').slice(1).join(': ')}` },
    { callout: '**Accounting flag: GREEN.** A Big Four auditor, clean opinion, strong cash conversion and no minorities. The reading points above are about presentation, not about the numbers being wrong. The two sugar subsidiaries are audited by smaller firms (A. Vetrivel; VEKAM and Associates), which is worth knowing but is common for subsidiaries.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Promoters held ${OH.promoter}% at Jun-2026. The three brothers, ${H.promoters.map(p => `${p[0]} (${p[1]}%)`).join(', ')}, held equal stakes at Mar-2026, each down from 20.34% a year earlier (AR FY26 note 16.5). ${OH.trend} Two reported transactions account for the fall in the promoter holding: in September 2024 the press reported, from exchange bulk-deal data, that K.P. Ramasamy sold about 3.07% while SBI Mutual Fund bought 2.85% for about ₹900 cr (Business Standard, 25-Sep-2024); on 21-May-2025 PTI reported that the three promoters sold 3.16% for about ₹1,231 cr, and the share fell about 7% that day. We did not read the exchange filings themselves.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns KPR Mill (30-Jun-2026)', head: ['Holder', '% of shares'], rows: [['Promoters and promoter group', n2(OH.promoter)], ['Mutual funds', n2(OH.mutualFunds)], ['Other domestic institutions', n2(OH.dii - OH.mutualFunds)], ['Foreign institutions', n2(OH.fii)], ['Public and others', n2(OH.public + 0.01)]], source: 'BSE shareholding pattern (Jun-2026) via Screener.in; mutual-fund share from PL Capital (9-Sep-2026). Named institutional holders at June 2026 were not read.' } },
  { callout: `**So what:** this is a tightly held stock: only about a third is free float, and mutual funds own more than half of that (${n1(OH.mutualFunds)}% of the company). The founders have sold 6.2% of the company in two years, near ₹900-1,100 a share, without the company raising any money. Founders selling part of a 74% stake is not a warning by itself, but it took place at the multiple the stock still trades on.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Management', title: 'Founders who built it and still run it; good operators, thin disclosure, generous pay',
  blocks: [
    { p: `${MG.promoters} ${MG.others} The record as operators is strong: an EBITDA margin above 19% in each of the last five years, garment volume up about 14% a year since FY17 (PL Capital), and borrowings more than halved within three years of the last investment round. The record as communicators is weaker.` },
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Control and succession', 'Three founder brothers hold the chairman, managing director and chief executive posts and 57.9% of the shares between them. Six of twelve directors are executive. No succession plan is disclosed; two relatives are junior employees.', '**AMBER**'],
      ['Pay', MG.pay, '**AMBER**'],
      ['Related parties', MG.relatedParties, '**AMBER**'],
      ['Capital allocation', 'Debt cut from ₹1,348 cr to ₹596 cr in three years; ₹5 a share dividend (20% payout); buybacks until FY22; new capex funded from cash. Against that: the sugar business earns about 5% on its assets, and the Ethiopian garment unit was closed and its ₹19 cr investment written off.', '**GREEN**'],
      ['Disclosure', `${G.calls} No customer names or concentration, no FASO revenue, no garment order book. Product-line values and volumes are given every quarter, which helps.`, '**AMBER**'],
      ['Audit and accounts', `${MG.auditor} ${MG.contingent}`, '**GREEN**'],
      ['Pledges and promoter dealing', `No pledge (PL Capital, 9-Sep-2026). Promoter group holding 73.75% (Jun-2024) to 67.52% (Jun-2025) through two reported market sales.`, '**AMBER**'],
    ], source: 'AR FY26 (notes 16.5, 36, 40; board\'s report and annexures); Screener.in; Business Standard (25-Sep-2024); PTI (21-May-2025); PL Capital (9-Sep-2026)' } },
    { callout: `**Governance flag: AMBER.** Nothing we read suggests wrongdoing, and the board's report states there was no materially significant related-party transaction in conflict with the company's interests. The amber is for four things together: the three promoters' pay of ₹${n1(promoterPay)} cr (${n1(promoterPay / FY26.pbt * 100)}% of profit before tax, 1,039 times the median employee), a ₹47.5 cr asset sale to a promoter-owned company with no further detail in the accounts, promoter share sales in each of the last two years, and no results calls for over two years.` },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs street', kicker: 'Forecasts', title: 'Our forecasts: below the street on revenue and on FY28-29 profit',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts against the street as it stood on 30-Sep-2026', head: ['', 'FY26', 'FY27E (GAM)', 'FY27E (street)', 'FY28E (GAM)', 'FY28E (street)', 'FY29E (GAM)', 'FY29E (PL Capital)'], rows: [
      ['Revenue (₹ cr)', n0(A.sales[b]), '{{F.sales.0|num}}', rng('sales', 'FY27E'), '{{F.sales.1|num}}', rng('sales', 'FY28E'), '{{F.sales.2|num}}', '9,178'],
      ['EBITDA (₹ cr)', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', rng('ebitda', 'FY27E'), '{{F.ebitda.1|num}}', rng('ebitda', 'FY28E'), '{{F.ebitda.2|num}}', '1,908'],
      ['EBITDA margin', '19.1%', '{{F.ebitdaMargin.0|pct}}', mrg('FY27E'), '{{F.ebitdaMargin.1|pct}}', mrg('FY28E'), '{{F.ebitdaMargin.2|pct}}', '20.8%'],
      ['Other income (₹ cr)', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '113 (Motilal Oswal)', '{{F.otherIncome.1|num}}', 'n.d.', '{{F.otherIncome.2|num}}', 'n.d.'],
      ['Net profit (₹ cr)', n0(A.pat[b]), '{{F.pat.0|num}}', '977-1,066', '{{F.pat.1|num}}', '1,065-1,252', '{{F.pat.2|num}}', '1,258'],
      { hl: true, cells: ['**EPS (₹)**', n2(A.eps[b]), '**{{F.eps.0|n1}}**', rng1('eps', 'FY27E'), '**{{F.eps.1|n1}}**', rng1('eps', 'FY28E'), '**{{F.eps.2|n1}}**', '36.8'] },
    ], source: 'Street = PL Capital (9-Sep-2026), Motilal Oswal (10-Aug-2026) and ICICI Direct (27-May-2026), the three notes with full estimates. HDFC Sky\'s 31.5x on ₹1,174 implies FY29E EPS of about ₹37.3. n.d. = not disclosed.' } },
    { exhibit: { type: 'table', title: 'Drivers and why', head: ['Driver', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['Revenue growth', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}', AJ._revenueWhy],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}', 'See "Costs & margin".'],
      ['Capex (₹ cr)', AS.capex.join(' / '), AJ._capexWhy],
      ['Depreciation', `${AS.depRateOnGrossBlock}% of gross block`, AJ._depWhy],
      ['Interest (₹ cr)', AS.interest.join(' / '), AJ._interestWhy],
      ['Tax rate', AS.taxRate.map(t => t + '%').join(' / '), AJ._taxWhy],
      ['Payout', AS.payout.map(t => t + '%').join(' / '), AJ._payoutWhy],
    ], source: 'GAM Research' } },
    { callout: `**Where we differ.** Our FY27E EPS of ₹${n1(F.eps[0])} is at the low end of the street (PL Capital ₹28.6). Our FY28E EPS of ₹${n1(F.eps[1])} is just below PL Capital's ₹31.2 and 12-16% below ICICI Direct (₹35.1) and Motilal Oswal (₹36.6); our FY29E ₹${n1(F.eps[2])} is 8% below PL Capital's ₹36.8. The gap is garments (we assume no recovery in value per piece in FY27 and 13% growth a year after, against 13-17% a year from FY26) and the margin (20.3% in FY28E against 21.3-21.5% at the two higher brokers). Even so, our forecast is 10% EPS growth a year over FY26-FY29E, against 1% a year over FY22-FY26.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
