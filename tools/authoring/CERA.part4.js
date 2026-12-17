// Cera Sanitaryware report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./CERA.ctx2');
const { C, D, F, A, b, AS, SQ, n0, n1, n2, pc, Q1, FY26, OI, RC, treas0, ST } = X;
const OH = D.ownership, G = C.guidance, MG = C.management, EXC = C.exceptional, H = C.holders;
const cur = ST.filter(s => s.current && s.eps);
const rng = (k, y) => { const v = cur.map(s => s[k]?.[y]).filter(x => x != null); return `${n0(Math.min(...v))}-${n0(Math.max(...v))}`; };
const rng1 = (k, y) => { const v = cur.map(s => s[k]?.[y]).filter(x => x != null); return `${n1(Math.min(...v))}-${n1(Math.max(...v))}`; };
const treasShare = OI.treasury / FY26.pbtBeforeExceptional * 100;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +19.5%, EBITDA −7%; volume came, margin did not',
  blocks: [
    { p: `Revenue rose ${n1(Q1.revenueYoY)}% to ₹${n0(Q1.revenue)} cr (like for like, on the new presentation). ${Q1.split} Tiles rose ${Q1.growth.tiles}% and wellness fell ${-Q1.growth.wellness}%. Projects were ${Q1.projectShare}% of revenue, up from 39% in Q4FY26, because Cera hurried to deliver old orders before input costs rose further. EBITDA fell from ₹${n1(Q1.ebitdaLy)} cr to ₹${n1(Q1.ebitda)} cr and the margin from ${n1(Q1.ebitdaMarginLy)}% to ${n1(Q1.ebitdaMargin)}%. Net profit was ₹${n1(Q1.pat)} cr against ₹${n1(Q1.patLy)} cr: it fell only 3% because other income, mostly gains on debt funds, was ₹${n1(Q1.otherIncome)} cr. Working capital improved sharply: ${Q1.wcDays} days against ${Q1.wcDaysLy} a year earlier, and cash rose to ₹${n0(Q1.cash)} cr.` },
    { exhibit: { type: 'table', title: 'What management said (Q4FY26 call, 9-May-2026; Q1FY27 call, 8-Aug-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Revenue', G.revenue], ['Margin', G.margin], ['Q2FY27', G.q2], ['Pricing', Q1.priceRises], ['Capex', G.capex], ['New plant', G.greenfield], ['Brand spend', G.brand], ['Wages', G.wages], ['Use of cash', G.cashUse],
    ], source: 'Q4FY26 and Q1FY27 call transcripts; PL Capital (8-Aug-2026); Motilal Oswal (8-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue as reported: ₹419 cr (Q1FY26), ₹486 cr (Q1FY27)', unit: 'Revenue (₹ crore); Q1FY27 on the new presentation (Q1FY26 restated: ₹407 cr)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Company earnings calls' },
      { type: 'column', title: 'Cash and equivalents: ₹736 cr (Sep-2025) to ₹943 cr (Jun-2026)', unit: '₹ crore, company measure', x: ['Jun-25', 'Sep-25', 'Dec-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Cash and equivalents', values: SQ.map(q => q.cash), fmt: 'num' }], labels: 'all', source: 'Company earnings calls' },
    ] },
    { callout: '**Our read:** the demand recovery is real (three quarters of accelerating growth, retail joining projects) and helped by rivals\' supply problems. The margin guidance has less behind it. It was 14-15% in May and 13.5-14% in August; management could not foresee the Q1 shortfall one quarter ahead, by its own account, and says Q2 is still affected. We forecast 13.0% for FY27, below guidance.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Clean accounts, but a sixth of profit is treasury gains and FY25 had help from write-backs',
  blocks: [
    { p: `We found nothing that questions the accounts: the auditor's report is unqualified, there are no subsidiaries left, no capitalised costs of note and little debt. Four things still matter for how much of the profit is repeatable.` },
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Item', 'Size', 'So what'], wide: [2], rows: [
      ['Treasury gains in other income', `₹${n1(OI.treasury)} cr in FY26 (₹${n1(OI.fy25Treasury)} cr in FY25); ₹${n1(Q1.otherIncome)} cr of other income in Q1FY27`, `${n0(treasShare)}% of FY26 profit before tax and exceptional items. Almost all is mark-to-market gain on debt mutual funds (₹${n1(OI.fairValueGains)} cr), which moves with bond yields. A P/E on EPS values it like operating profit; our EV/EBITDA cross-check does not.`],
      ['Credit balances written back (inside revenue from operations)', '₹13.5 cr in FY26, ₹34.1 cr in FY25', 'Old liabilities released to income, shown as other operating revenue (AR FY26 note 29). They were 12% of FY25 EBITDA and 5% of FY26 EBITDA. Without them the FY25 margin was about 13.8% and FY26 about 12.6%: the underlying fall was smaller than reported, from a lower level.'],
      ['Turnover discounts moved from expenses to revenue (Q1FY27)', '~3% of revenue', 'No effect on profit. The company says the dealer schemes changed. It makes growth against FY26 look lower and margins ~0.4 points higher; our forecasts are on the new basis.'],
      ['Labour-code provision', `−₹${n1(-EXC.q3fy26)} cr in Q3FY26, +₹${n1(EXC.q4fy26)} cr in Q4FY26`, 'Provided, then more than half written back a quarter later as the rules became clearer. Net ₹7.8 cr, shown as exceptional. Small, but it shows estimates can move.'],
      ['One-time gain on selling two LLP subsidiaries', `₹${n1(OI.subsidiarySaleGain)} cr in FY26 other income`, 'Will not recur; we exclude it and the LLPs\' profit share from FY27E other income.'],
      ['Cash conversion', 'CFO ₹212 cr on EBITDA of ₹269 cr in FY26; ₹116 cr on ₹293 cr in FY25', 'FY25 was weak because inventories and project receivables rose; FY26 recovered as working capital fell from 78 to 64 days. Over FY21-FY26 operating cash was about 70% of EBITDA.'],
    ], source: 'AR FY26 notes 29, 30, 55 and cash-flow statement; Q4FY26 and Q1FY27 calls; Screener.in' } },
    { p: `**How we build other income.** Treasury income is a yield on opening net cash (₹${n0(treas0)} cr at Mar-2026 on the model's measure: investments plus cash less leases and borrowings): ${AS.treasuryYield[0]}% in FY27E and ${AS.treasuryYield[1]}% after, plus ₹${AS.otherIncome[0]} cr of other items. That gives ₹{{F.otherIncome.0|num}} cr in FY27E against ₹${n1(OI.total)} cr in FY26 (which included ₹${n1(OI.subsidiarySaleGain + OI.llpProfitShare)} cr from the LLPs) and ₹${n1(OI.ttmScreenerNormal)} cr in the four quarters to Jun-2026. ${X.AJ._treasuryWhy}` },
    { callout: '**Accounting flag: AMBER.** Not because anything looks wrong, but because EPS leans on treasury gains and, in FY25, on write-backs; and because the revenue line changed definition in the quarter the margin missed.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Promoters held ${OH.promoter}% at Jun-2026, unchanged since the 2024 buyback; none of it is pledged (PL Capital, 8-Aug-2026). The largest promoter holders at Mar-2026 were ${H.promoters.map(p => `${p[0]} (${p[1]}%)`).join(' and ')}. ${OH.trend}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest institutional holders (31-Mar-2026)', head: ['Holder', '% of shares'], rows: H.institutions.map(h => [h[0], n1(h[1])]), source: 'Q4FY26 investor presentation (May-2026). The June-2026 named list was not read; category totals for June are in the charts above.' } },
  { callout: `**So what:** one long-term foreign fund, Nalanda, owns 9.6% and the free float outside promoters and Nalanda is about 36%. Foreign holders cut their stake by more than a third between Sep-2024 and Mar-2026 as earnings stalled; domestic mutual funds took the other side (${OH.mutualFunds}% at Jun-2026).` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Management', title: 'A founder-run company handing over to the next generation',
  blocks: [
    { p: `${MG.cmd}. ${MG.jmd}. The operating team is professional: ${MG.ed}; ${MG.cfo}; ${MG.sales}. ${MG.departure}` },
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Control and succession', 'Founder is Chairman and Managing Director; his daughter is Vice Chairman and Joint Managing Director. The roles of chairman and chief executive are not separated. Succession is within the family and already in progress.', '**AMBER**'],
      ['Pay', MG.kmpPay, '**AMBER**'],
      ['Related parties', MG.relatedParties + ' The two supplier LLPs were sold in Sep-2025, which removes the largest related-party flow.', '**GREEN**'],
      ['Capital allocation', 'No debt; dividend raised every year (₹35 to ₹75 a share over FY22-FY26); one buyback (₹130 cr, 2024). But ₹943 cr sits in debt funds, the greenfield plant has been deferred, and the only past diversification (26% of Milo Tile, ₹8 cr) was written off.', '**AMBER**'],
      ['Disclosure', 'Quarterly calls with detailed numbers (mix, utilisation, gas, brass, one-offs). But no segment profit, margin guidance cut within one quarter, and quarterly numbers for the new brands no longer given.', '**AMBER**'],
      ['Audit and accounts', `${MG.auditor}. Unqualified.`, '**GREEN**'],
      ['Pledges and promoter dealing', 'No pledge. Promoter holding steady at 54.4% (54.48% before the buyback).', '**GREEN**'],
    ], source: 'AR FY26 (note 40, corporate governance report); Q4FY26 presentation; Q1FY27 call; PL Capital (8-Aug-2026)' } },
    { callout: '**Governance flag: AMBER.** A family-controlled company with combined chairman and chief-executive roles, key-management pay at about 10% of profit and a large idle cash balance. Nothing we read suggests money leaking to the promoters; the weakness is capital allocation, not conduct.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs street', kicker: 'Forecasts', title: 'Our forecasts: in line with the street on FY28, below it and below guidance on the FY27 margin',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts against the street as it stood on 30-Sep-2026', head: ['', 'FY26', 'FY27E (GAM)', 'FY27E (street)', 'FY28E (GAM)', 'FY28E (street)', 'FY29E (GAM)'], rows: [
      ['Revenue (₹ cr)', `${n0(A.sales[b])} (comparable ~${n0(RC.fy26ComparableEst)})`, '{{F.sales.0|num}}', rng('sales', 'FY27E'), '{{F.sales.1|num}}', rng('sales', 'FY28E'), '{{F.sales.2|num}}'],
      ['EBITDA (₹ cr)', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', rng('ebitda', 'FY27E'), '{{F.ebitda.1|num}}', rng('ebitda', 'FY28E'), '{{F.ebitda.2|num}}'],
      ['EBITDA margin', '13.1%', '{{F.ebitdaMargin.0|pct}}', '12.0-14.0%', '{{F.ebitdaMargin.1|pct}}', '14.0-14.6%', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income (₹ cr)', n0(A.otherIncome[b]) + ' (after −₹8 cr exceptional)', '{{F.otherIncome.0|num}}', 'n.d.', '{{F.otherIncome.1|num}}', 'n.d.', '{{F.otherIncome.2|num}}'],
      ['Net profit (₹ cr)', n0(A.pat[b]), '{{F.pat.0|num}}', '222-264', '{{F.pat.1|num}}', '284-320', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', n2(A.eps[b]), '**{{F.eps.0|n1}}**', rng1('eps', 'FY27E'), '**{{F.eps.1|n1}}**', rng1('eps', 'FY28E'), '**{{F.eps.2|n1}}**'] },
    ], source: 'Street = PL Capital, Motilal Oswal (8-Aug-2026) and BOB Capital (10-Aug-2026). Bloomberg consensus EPS quoted by BOB Capital: FY27E ₹201.3, FY28E ₹235.4. n.d. = not disclosed in the summary tables.' } },
    { exhibit: { type: 'table', title: 'Drivers and why', head: ['Driver', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['Revenue growth', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}', X.AJ._revenueWhy],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}', 'See "Costs & margin". Below guidance in FY27; inside management\'s 14-15% long-term range after.'],
      ['Capex (₹ cr)', AS.capex.join(' / '), X.AJ._capexWhy],
      ['Tax rate', AS.taxRate.map(t => t + '%').join(' / '), X.AJ._taxWhy],
      ['Payout', AS.payout.map(t => t + '%').join(' / '), X.AJ._payoutWhy],
    ], source: 'GAM Research' } },
    { callout: `**Where we differ.** Our FY27E EPS of ₹${n1(F.eps[0])} sits between BOB Capital (₹172) and PL Capital and Motilal Oswal (₹204): we take a lower margin than guidance but more other income, after ₹21 cr in Q1 alone. Our FY28E EPS of ₹${n1(F.eps[1])} is inside the street's ₹220-246. So this report does not disagree with the street on earnings. It disagrees on the multiple: 30x on the street, ${X.MULT.base}x on the house rule.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
