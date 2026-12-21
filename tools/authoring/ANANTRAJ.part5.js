// ANANTRAJ report, part B-5: ownership, governance, forecasts, street view.
const X = require('./ANANTRAJ.ctx');
const { C, D, AS, ASJ, A, F, V, N, n0, n1, n2, fx, chg, price, SH, b, mcap, ST, ALLST, medTp, medTpAll, nBuy, nHold, nSell, BK, shortDate, bvSep28, HPB, MOSL, MP } = X;
const O = D.ownership, GV = C.governance, RP = C.relatedParties, ED = C.ed, f26 = C.fy26, B26 = f26.bs, NB = N.now.by, ps = v => Math.round(v / SH), L = A.sales.length - 1, ME = MOSL.estimates;
const issues = C.shareIssues.reduce((s, x) => s + x.amount, 0);

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Anant Raj (30 June 2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p]) => [n, `${n2(p)}%`, 'Promoter group']), { hl: true, cells: ['**Promoter and promoter group**', `**${n2(O.promoterPct)}%**`, 'No shares pledged (annual report, 31-Mar-2026). 63.3% before the January 2024 share sale'] },
    ...O.public1pct.map(([n, p]) => [n, `${n2(p)}%`, 'Public holder above 1%']),
    ['Foreign institutions (all)', `${n2(O.fiiPct)}%`, '13.1% at June 2024'], ['Domestic institutions (all)', `${n2(O.diiPct)}%`, `Mutual funds ${n2(O.mfPct)}%. 6.7% in all at September 2024`], ['Public and others', `${n2(O.publicPct)}%`, `${n0(O.shareholders)} shareholders; 63,832 at March 2024`],
  ], source: 'Shareholding pattern for the June 2026 quarter as reproduced by Trendlyne and Screener.in (the exchange filing itself was not opened); FY26 annual report' } },
  { p: `**The family has not sold; institutions have been trimming; small investors have arrived.** The promoters' share fell from 63.3% to ${n2(O.promoterPct)}% only because new shares were sold to others: the annual report shows their own share count unchanged in FY26. Indian institutions hold just ${n2(O.diiPct)}%, down from 6.7% two years ago, and foreign funds ${n2(O.fiiPct)}%, down from 13.1%. Over the same period the number of shareholders rose from about 64,000 to ${n2(O.shareholders / 100000)} lakh. A stock that funds are leaving and small investors are buying, on a story about data centres, can fall hard if the story disappoints.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a family firm that has raised money well, with an open Enforcement Directorate search, many related entities and a small auditor',
  blocks: [
    { p: `The Sarin family runs the company. ${fx(GV.board).replace(/; Anish.*$/, '')}. The board had seven directors at 31 March 2026: three executive, all from the family, and four independent.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Promoter alignment', `${n2(O.promoterPct)}% holding, none pledged. A promoter entity put in ₹100 cr at ₹730 a share in March 2025, above today's price`, 'GREEN'],
      ['Capital allocation', `₹${n0(issues)} cr raised in four issues since January 2024, all at three to seven times book value. Borrowings cut from ₹${n0(A.borrowings[b - 5])} cr (FY21) to ₹${n0(B26.borrowings)} cr. Dividend ₹${f26.dividendPerShare} a share, ${n1(GV.dividendPayoutPct)}% of profit. The money is going into data centres, where returns are not yet proven`, 'AMBER'],
      ['Board', 'All three executive directors are family members; four of seven directors are independent', 'AMBER'],
      ['Enforcement Directorate search (open)', `${fx(ED.wordingCompany)} ${fx(ED.press)} ${fx(ED.outcome)}`, 'AMBER'],
      ['Credit-rating agencies', `${fx(ED.wordingInfomerics)} ${fx(ED.wordingCrisil)} Crisil's rating is BBB with a positive outlook. The company's August 2026 presentation still describes the Infomerics rating as upgraded to "A- Stable" and does not mention the watch`, 'AMBER'],
      ['Dealings with related parties', `The related-party note lists ${RP.relatedEntitiesCount} related entities. Borrowings of ₹${n0(B26.borrowingsRelatedParties)} cr are from related parties (₹${n0(RP.loansFromPartners)} cr from partners in group partnerships). Interest of ₹${n1(f26.oi.interestRelatedParties)} cr was earned from related parties. ₹${n1(RP.csrToKmpEntity)} cr of social-responsibility spending went to an entity linked to key managers, and ₹${n1(RP.investmentInKmpEntity)} cr is invested in one`, 'AMBER'],
      ['Pay', `Key managers were paid ₹${n1(GV.kmpPay)} cr in FY26 in all (related-party note): under 1% of profit`, 'GREEN'],
      ['Audit', `${fx(GV.auditor)}. Opinion not modified`, 'AMBER'],
      ['Disclosure', 'No quarterly bookings, collections, net cash or segment profit; no balance sheet with the June 2026 results; data-centre capital employed not given. Weak for a company of this size (see Earnings quality)', 'RED'],
      ['Demerger', 'Shareholders get shares in the data-centre company one for one, and the listed parent keeps 51%. Fair on its face; the scheme document was not read at source', 'AMBER'],
    ], source: 'FY26 annual report (notes 12, 28, 42; corporate governance report); company statement of 25-Apr-2026 as reported; Crisil and Infomerics releases of 5-May-2026; press reports of 24-Apr-2026; Q1FY27 presentation. The exchange filings of 25-Apr-2026 and 21-Jul-2026 could not be opened' } },
    { callout: '**Verdict: AMBER.** The family owns most of the company, has pledged nothing and has raised equity at high prices, which helped every shareholder. Against that stand an Enforcement Directorate search whose subject, in the company\'s words, was the past sale of investments in an associate company and whose outcome was not known at 30 September 2026; a web of related partnerships that lend to and borrow from the company; a small audit firm; and disclosure well short of its peers. No authority had made any finding against the company in the sources we read. We would move this flag to red on an adverse order, and to green only with fuller disclosure.' },
  ],
};

const blk = k => AS.segments.find(s => s.key === k), pc = a => a.map(g => (g > 0 ? '+' : '') + g + '%').join(' / '), cr = a => a.map(v => '₹' + n0(v) + ' cr').join(' / ');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: net profit of ₹${n0(F.pat[0])} cr, ₹${n0(F.pat[1])} cr and ₹${n0(F.pat[2])} cr for FY27-29E; nearly all the growth is data centres`,
  blocks: [
    { p: `Our profit forecasts do not set the target directly; forecast book value does (see Valuation). They matter because the profit kept each year builds that book value. Of the ₹${n0(F.ebitda[2] - A.ebitda[L])} cr rise in operating profit we forecast between FY26 and FY29E, ₹${n0(F.seg.dc.adjEbitda[2] - 128.8)} cr comes from data centres.` },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Real-estate revenue**', pc(blk('re').growth), fx(blk('re')._why)], ['**Operating margin on it**', blk('re').marginPct.map(g => g + '%').join(' / '), fx(blk('re')._marginWhy)], ['**Data-centre revenue**', cr(F.seg.dc.revenue), fx(blk('dc')._why)], ['**Operating margin on it**', blk('dc').marginPct.map(g => g + '%').join(' / '), fx(blk('dc')._marginWhy)],
      ['**Other income**', cr(AS.otherIncome), fx(ASJ._otherIncomeWhy)], ['**Interest**', cr(AS.interest), fx(ASJ._interestWhy)], ['**Depreciation**', cr(F.dep), fx(ASJ._depWhy)], ['**Tax**', AS.taxRate.map(t => t + '%').join(' / '), fx(ASJ._taxWhy)],
      ['**Capital spending**', cr(AS.capex), fx(ASJ._capexWhy)], ['**Dividend per share**', F.dps.map(v => '₹' + n1(v)).join(' / '), fx(ASJ._payoutWhy)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before other income', 'ebitda'], ['Other income', 'otherIncome'], ['Interest', 'interest'], ['Depreciation', 'dep'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit to shareholders**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹)', n0(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)], ['Return on equity (%)', n1(A.roe[L]), ...F.roe.map(n1)],
    ], source: 'Screener.in (consolidated); GAM estimates. The demerger of data centres is not in these numbers' } },
    { exhibit: { type: 'table', title: 'Ours against Motilal Oswal (11-Aug-2026)', head: ['', 'GAM FY27E', 'Motilal Oswal FY27E', 'GAM FY28E', 'Motilal Oswal FY28E'], rows: [
      ['Revenue (₹ cr)', n0(F.sales[0]), n0(ME.revenue[0]), n0(F.sales[1]), n0(ME.revenue[1])], ['Operating profit (₹ cr)', n0(F.ebitda[0]), n0(ME.ebitda[0]), n0(F.ebitda[1]), n0(ME.ebitda[1])], ['Net profit (₹ cr)', n0(F.pat[0]), n0(ME.pat[0]), n0(F.pat[1]), n0(ME.pat[1])],
      ['EPS (₹)', n1(F.eps[0]), n1(ME.eps[0]), n1(F.eps[1]), n1(ME.eps[1])], ['Book value per share (₹)', n1(F.bvps[0]), n1(ME.bvps[0]), n1(F.bvps[1]), n1(ME.bvps[1])],
    ], source: 'Motilal Oswal results update, 11-Aug-2026 (PDF read); GAM estimates. It is the only broker whose dated estimates we could read; we found no dated consensus for 30-Sep-2026. The broker\'s operating profit may include other income, as the company\'s own figure does; ours does not' } },
    { p: `**Where we stand.** We are ${n0((1 - F.pat[0] / ME.pat[0]) * 100)}% below Motilal Oswal on FY27E profit and ${n0((1 - F.pat[1] / ME.pat[1]) * 100)}% below on FY28E. Three things explain it: we have less data-centre revenue in FY28E (₹${n0(F.seg.dc.revenue[1])} cr against ₹${n0(ME.dcRevenueFy28)} cr), slightly less real-estate revenue, and a tax rate moving up towards the standard rate where the broker holds 20%. On book value, which is what we value, the gap is small: ₹${n1(F.bvps[1])} against ₹${n1(ME.bvps[1])} for March 2028. Using the broker's book in place of ours would add about ₹${n0((ME.bvps[1] / F.bvps[1] - 1) * V.tp)} to our target.` },
    { callout: '**What our model cannot show.** The engine has no way to forecast a developer\'s inventory, unbilled revenue or customer advances, so we publish no cash-flow or net-cash forecast from it. The company reports one segment, so the split of operating profit between real estate and data centres is our allocation from the margin management has stated.' },
  ],
};

const meth = s => (s.method && !/^Not stated/.test(s.method) ? `${s.method}${s.multiple && s.multiple !== '–' ? ': ' + s.multiple : ''}` : 'Not disclosed in what we read');
const stRows = ALLST.slice().sort((a, c) => (c.date > a.date ? 1 : -1)).map(s => [s.broker + (s.inMedian ? '' : ' (not in the median)'), shortDate(s.date), s.rating, `₹${n0(s.tp)}`, chg((s.tp / price - 1) * 100), fx(meth(s)), /^PDF read/.test(s.verified) ? 'Yes' : 'No']);
const cmp = [['Homes and land', MP.residential, ps(NB.owed.v + NB.gh1.v + NB.pipe.v + NB.land.v)], ['Rented buildings', MP.commercial, ps(NB.rentOp.v + NB.rentNew.v)], ['Data centres and cloud', MP.dataCentres, ps(NB.dc.v)], ['Net cash', MP.netCash, ps(NB.cash.v)]];
const moHist = D.street.history.filter(h => h[0] === 'Motilal Oswal');
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: the brokers we found all say buy, median target ₹${n0(medTp)}; we are ${n0((1 - V.tp / medTp) * 100)}% below it`,
  blocks: [
    { p: `${fx(D.street.methodFinding)}` },
    { p: `Coverage is thin. We found only ${ST.length} targets dated in the six months to 30 September 2026: ${nBuy} Buy, ${nHold} Hold, ${nSell} Sell, with a median of ₹${n0(medTp)} against a share price of ₹${n0(price)}. Two older notes, nearly a year old, carried higher targets set when the share price was higher; we show them but leave them out of the median.` },
    { exhibit: { type: 'table', title: 'Broker targets standing on 30 September 2026', head: ['Broker', 'Date', 'Rating', 'Target', 'vs price', 'Method', 'Note read at source?'], wide: [5], rows: [...stRows, { hl: true, cells: [`**Median of the ${ST.length} recent notes**`, '', '', `**₹${n0(medTp)}**`, `**${chg((medTp / price - 1) * 100)}**`, `With the two older notes: ₹${n0(medTpAll)}`, ''] }, { hl: true, cells: ['**GAM Research**', '30-Sep-26', `**${X.rating}**`, `**₹${n0(V.tp)}**`, `**${chg(V.upside)}**`, 'P/B on Sep-28E book from the stock\'s own history and peers; asset value at no premium as cross-check', ''] }], source: 'Broker notes and press reports of them, as dated. Targets dated after 30-Sep-2026 are left out. Nomura\'s note was read only through a press report' } },
    { p: `**Targets have followed the price down.** Motilal Oswal's target was ₹${n0(moHist[0][2])} in December 2024, ₹${n0(moHist[1][2])} in July 2025, ₹${n0(moHist[3][2])} in January 2026 and ₹${n0(moHist[4][2])} from July 2026. The method did not change; the inputs did.` },
    { h: 'Why we are lower' },
    { exhibit: { type: 'table', title: 'Value by part: Motilal Oswal and us (₹ a share)', head: ['Part', 'Motilal Oswal (11-Aug-2026)', 'GAM', 'Difference'], rows: [...cmp.map(r => [r[0], n0(r[1]), n0(r[2]), n0(r[2] - r[1])]), { hl: true, cells: ['**Total**', `**${n0(cmp.reduce((s, r) => s + r[1], 0))}** (target ₹${MOSL.tp} after the broker's rounding)`, `**${n0(X.navPs)}**`, `**${n0(X.navPs - cmp.reduce((s, r) => s + r[1], 0))}**`] }, { hl: true, cells: ['**Target**', `**₹${MOSL.tp}**`, `**₹${n0(V.tp)}** (set on P/B, not on this table)`, ''] }], source: 'Motilal Oswal results update, 11-Aug-2026; GAM Research. The broker\'s homes figure includes a 25% premium' } },
    { bullets: [
      `**Data centres are two-thirds of the gap.** The broker counts ₹${MP.dataCentres} a share; our discounted cash flow of the funded 117 MW gives ₹${n0(cmp[2][2])}. We use less revenue in FY28E, a lower margin and no value for capacity beyond 117 MW (see Data centres).`,
      `**The homes premium is most of the rest.** Before its 25% premium the broker's homes value is about ₹${n0(MP.residential / 1.25)} a share against our ₹${n0(cmp[0][2])}. We add no premium: the land the company owns is already counted, and it has no record of buying new land and earning a return on it.`,
      `**What the market has actually paid.** To reach the street median of ₹${n0(medTp)} on September 2028 book the market would have to pay ${n2(medTp / bvSep28)} times, against a median of ${n2(HPB.med)} times since April 2023 and at a time when realty peers have been marked down by a sixth.`,
      '**Where the street may be right.** Motilal Oswal speaks to management and has estimates for bookings and collections that we cannot check. If data-centre capacity is handed over as fast as it is built from here, its revenue numbers are within reach. And a separately listed data-centre company could be valued by the market well above any cash-flow figure for a time. Our own sensitivity table shows a HOLD on several reasonable alternatives; read it before acting on our rating.',
    ] },
    { h: 'What the bulls and bears argue' },
    { bullets: [
      `**Bull (Motilal Oswal, 11-Aug-2026):** ${fx(MOSL.thesis)}.`, `**Bull (Nomura, as reported 29-Jun-2026):** ${fx(BK('Nomura').thesis)}.`, `**Bull (Emkay, November 2025; JM Financial, October 2025):** ${fx(BK('Emkay').thesis)}; ${fx(BK('JM').thesis).replace(/^S/, 's')}.`,
      `**Bear (ours):** profit has not turned into cash, the company does not publish what it sells or collects, real-estate revenue fell in the June 2026 quarter, and half of what the brokers pay for is a data-centre business earning ₹${n0(C.q1fy27.dcRevenue)} cr a quarter. At ₹${n0(price)} the market pays ${n2(price / bvSep28)} times September 2028 book for a company that earns ${n0(A.roe[b])}% on its equity.`,
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
