// DLF report, part B-5: ownership, governance, forecasts, street view.
const X = require('./DLF.ctx');
const { C, D, AS, ASJ, A, F, V, N, n0, n1, n2, fx, chg, price, SH, b, ST, medTp, avgTp, nBuy, nHold, nSell, BK, shortDate, TXB, OB, jv, ownOi, bvSep28, ICICI_LAND, impliedLandPs } = X;
const O = D.ownership, GV = C.governance, PAY = GV.pay, RP = GV.relatedParty.contractLiabilityCr, claim = t => GV.claims.find(c => c.topic.startsWith(t));
const rpTotal = Object.values(RP).reduce((s, v) => s + v[0], 0), IC = BK('ICICI Direct'), f26 = C.fy26;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns DLF (30 June 2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p]) => [n, `${n2(p)}%`, 'At 31-Mar-2026 (annual report)']), { hl: true, cells: ['**Promoter and promoter group**', `**${n2(O.promoterPct)}%**`, 'Unchanged through the past year. The legal ceiling for promoters is 75%'] },
    ['Foreign institutions', `${n2(O.fiiPct)}%`, '15.98% a year earlier'], ['Domestic institutions', `${n2(O.diiPct)}%`, `5.01% a year earlier; mutual funds held ${n2(O.mar26.mutualFundsPct)}% at March 2026`], ['Public and others', `${n2(O.publicPct)}%`, `${n0(O.shareholders)} shareholders`],
  ], source: 'BSE shareholding pattern via Screener.in; FY26 annual report' } },
  { p: `**Only a quarter of the company trades.** The Singh family holds ${n2(O.promoterPct)}% through Rajdhani Investments and two smaller entities. The shares in other hands are worth about ₹${n0(Math.round((100 - O.promoterPct) * price * SH / 100 / 100) * 100)} cr. Over the year to June 2026 foreign funds cut their holding by ${n1(15.98 - O.fiiPct)} points and Indian institutions raised theirs by ${n1(O.diiPct - 5.01)}.` },
  { p: '**What we could not check.** We did not read the exchange filing that shows whether any promoter shares are pledged at June 2026, or the names of public holders above 1%. Both are gaps in this report.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a family company that has treated minority shareholders well lately, with old cases still open',
  blocks: [
    { p: `${C.profile.chairman} is executive chairman; ${C.profile.chairmanEmeritus} is chairman emeritus. ${C.profile.mds.join(' and ')} are managing directors, ${C.profile.cbo.replace(/ \(.*/, '')} is chief business officer and ${C.profile.rentalHead.replace(/ \(.*/, '')} runs the rental business. ${C.profile.cfo} is chief financial officer. Four members of the Singh family sit on the board.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Capital allocation', `Borrowings cut from ₹${n0(A.borrowings[b - 6])} cr (March 2020) to nil in the development business. Dividend raised from ₹${C.fy25.dps} to ₹${f26.dps} a share. Land buying kept small (₹${n0(C.cashFlow.land[1])} cr in FY26)`, 'GREEN'],
      ['Promoter alignment', `${n2(O.promoterPct)}% holding, so the family receives three-quarters of every dividend. Pledge status at June 2026 not checked`, 'GREEN'],
      ['Board', `Four family members on the board, including the executive chairman (${GV.board.familyOnBoard.map(s => s.replace(/ \(.*/, '')).join(', ')})`, 'AMBER'],
      ['Pay', `The chairman was paid ₹${n2(PAY.chairmanFy26Cr)} cr in FY26 (₹${n2(PAY.chairmanFy25Cr)} cr in FY25), ${n0(PAY.chairmanTimesMedian)} times the median employee's pay. Median employee pay rose ${PAY.medianIncreasePct}%`, 'AMBER'],
      ['Dealings with directors and family', `The standalone accounts show ₹${n0(rpTotal)} cr received from directors and family members against property not yet handed over (the chairman ₹${n0(RP.rajivSingh[0])} cr; Ms Pia Singh ₹${n0(RP.piaSingh[0])} cr; Mr Devinder Singh ₹${n0(RP.devinderSingh[0])} cr; Dr K.P. Singh ₹${n0(RP.kpSingh[0])} cr), and land bought from the chairman for ₹${n0(GV.relatedParty.landBoughtFromChairmanFy25Cr)} cr in FY25. The note does not state the terms; we draw no conclusion`, 'AMBER'],
      ['Competition case (open since 2011)', fx(claim('CCI').wording), 'AMBER'],
      ['SEBI and the 2007 share offer (open)', fx(claim('SEBI').wording), 'AMBER'],
      ['Tax and land disputes', `${fx(claim('Income').wording)} ${fx(claim('Noida').wording)}`, 'AMBER'],
      ['Audit', `${C.profile.auditor}. Opinion not modified; an emphasis-of-matter paragraph draws attention to the litigation note`, 'GREEN'],
      ['Disclosure', 'Quarterly presentations give project-level sales, margin still to book, cash and the rental portfolio with an outside valuation. Weak spots: no completion dates by project, and the FY27 rental target was stated differently on two calls', 'GREEN'],
    ], source: 'FY26 annual report (board report p.38; standalone related-party note pp.160-164; consolidated audit report p.173; litigation note pp.231-233 of the PDF); company presentations' } },
    { callout: '**Verdict: AMBER.** The record of the past six years is good: debt repaid, dividends raised, detailed disclosure. The score is held back by a family-heavy board, a chairman\'s pay of ₹44 cr, property dealings with directors that the accounts do not explain, and two regulatory cases from 2007 and 2011 that are still before the Supreme Court. None of these is new, and none is, on what we have read, a reason to avoid the stock.' },
  ],
};

const blk = k => AS.segments.find(s => s.key === k), L = A.sales.length - 1, pc = a => a.map(g => (g > 0 ? '+' : '') + g + '%').join(' / ');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: a dip to ₹${n0(F.pat[0])} cr in FY27E, then ₹${n0(F.pat[1])} cr and ₹${n0(F.pat[2])} cr as The Arbour and Privana are handed over`,
  blocks: [
    { p: 'Our profit forecasts do not set the target directly; forecast book value does (see Valuation). They matter because they show what the reported numbers will look like, and because the profit retained each year builds the book value we apply the multiple to.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Homes revenue booked**', pc(blk('prop').growth), fx(blk('prop')._why)], ['**Gross margin on it**', blk('prop').marginPct.map(g => g + '%').join(' / '), fx(blk('prop')._marginWhy)], ['**Rent, hotels and services**', pc(blk('other').growth), fx(blk('other')._why)],
      ['**Employee and other expenses**', AS.unallocated.map(v => '₹' + n0(v) + ' cr').join(' / '), fx(ASJ._unallocWhy)], ['**DLF\'s own other income**', ownOi.map(v => '₹' + n0(v) + ' cr').join(' / '), 'Interest on about ₹15,500 cr of average cash at 6.5% in FY27E, rising as cash builds, plus ₹250-300 cr of other items. Q1FY27 was ₹325 cr. We do not forecast write-backs (₹314 cr in FY26)'],
      ['**Share of DCCDL and other JV profit**', jv.map(v => '₹' + n0(v) + ' cr').join(' / '), `DCCDL profit of ₹${OB.dccdlPat.map(n0).join(' cr, ₹')} cr (FY26: ₹${n0(C.dccdl.pat[3])} cr), of which DLF's share is 66.67%, plus Atrium Place and Westpark. Carried inside "other income" in our model`],
      ['**Tax**', TXB.map(t => t.rate + '%').join(' / '), `${n2(N.TAX)}% on profit excluding the JV share, which is already taxed. Shown as a share of profit including it, so the rate looks low`], ['**Dividend per share**', F.dps.map(v => '₹' + n0(v)).join(' / '), fx(ASJ._payoutWhy)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before other income', 'ebitda'], ['Other income incl. JV share', 'otherIncome'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹)', n0(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)], ['Return on equity (%)', n1(A.roe[L]), ...F.roe.map(n1)],
    ], source: 'Screener.in (with the JV share added to other income and profit before tax); GAM estimates' } },
    { exhibit: { type: 'table', title: 'Ours against the one set of broker estimates we could read', head: ['', 'GAM FY27E', 'ICICI Direct FY27E', 'GAM FY28E', 'ICICI Direct FY28E'], rows: [
      ['Revenue (₹ cr)', n0(F.sales[0]), n0(IC.revenue.FY27E), n0(F.sales[1]), n0(IC.revenue.FY28E)], ['Operating profit (₹ cr)', n0(F.ebitda[0]), n0(IC.ebitda.FY27E), n0(F.ebitda[1]), n0(IC.ebitda.FY28E)], ['Net profit (₹ cr)', n0(F.pat[0]), n0(IC.pat.FY27E), n0(F.pat[1]), n0(IC.pat.FY28E)],
      ['EPS (₹)', n1(F.eps[0]), n1(IC.eps.FY27E), n1(F.eps[1]), n1(IC.eps.FY28E)], { hl: true, cells: ['**Book value per share (₹)**', `**${n0(F.bvps[0])}**`, `**${n0(IC.bvps.FY27E)}**`, `**${n0(F.bvps[1])}**`, `**${n0(IC.bvps.FY28E)}**`] },
    ], source: 'ICICI Direct note of 5-Aug-2026; GAM estimates. We found no dated consensus for 30-Sep-2026' } },
    { p: `**Where we differ, and why it matters little.** We are well below ICICI Direct for FY27 because we see no large project completing this year; Q1FY27 revenue was ₹${n0(C.q1fy27.revenue)} cr and the balance revenue on projects that look due is about ₹3,900 cr. For FY28 we are above it on revenue and close on profit. The timing of completions moves profit between years but hardly moves book value: our FY28E book of ₹${n0(F.bvps[1])} a share is within 2% of ICICI Direct's ₹${n0(IC.bvps.FY28E)}. Our target rests on book value, so it is not sensitive to this difference.` },
    { callout: '**What our model cannot show.** The engine has no way to forecast a developer\'s inventory, customer advances or project cash, so we publish no cash-flow or net-cash forecast from it. It has no line for joint-venture profit, so DLF\'s share of DCCDL sits inside "other income" and the tax rate is set to match. DCCDL\'s own revenue, EBITDA and debt are outside the model altogether; we forecast them by hand (see Rental business).' },
  ],
};

const stRows = ST.slice().sort((a, c) => c.tp - a.tp).map(s => [s.broker, shortDate(s.date), s.rating, `₹${n0(s.tp)}`, chg((s.tp / price - 1) * 100), s.method ? `${s.method}${s.multiple ? ': ' + s.multiple : ''}` : 'Not disclosed in what we read', s.verified ? 'Yes' : 'No']);
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: ${nBuy} of ${ST.length} brokers say buy, median target ₹${n1(medTp)}; we are ${n0((1 - V.tp / medTp) * 100)}% below it`,
  blocks: [
    { p: `${fx(D.street.methodFinding)} We found ${ST.length} targets dated between 10 June and 6 August 2026: ${nBuy} Buy, ${nHold} Hold, ${nSell} Sell. The median is ₹${n1(medTp)} and the average ₹${n0(avgTp)}, against a share price of ₹${n0(price)}.` },
    { exhibit: { type: 'table', title: 'Broker targets standing on 30 September 2026', head: ['Broker', 'Date', 'Rating', 'Target', 'vs price', 'Method', 'Note read at source?'], wide: [5], rows: [...stRows, { hl: true, cells: ['**Median**', '', '', `**₹${n1(medTp)}**`, `**${chg((medTp / price - 1) * 100)}**`, '', ''] }, { hl: true, cells: ['**GAM Research**', '30-Sep-26', `**${X.rating}**`, `**₹${n0(V.tp)}**`, `**${chg(V.upside)}**`, 'P/B on Sep-28E book from the stock\'s own history and peers; NAV as cross-check', ''] }], source: 'ICICI Direct (note read in full); Motilal Oswal (report summary); others from Business Standard (5-Aug-2026), Business Today (10-Jun and 18-Jun-2026) and aggregator tables. Morgan Stanley is shown as Hold per an aggregator; one press summary lists it as Buy. Targets dated after 30-Sep-2026 are left out' } },
    { h: 'Why we are lower' },
    { bullets: [
      `**The land.** ICICI Direct's ₹810 is ₹106 for homes, ₹114 for DLF's own rental assets, ₹186 for DCCDL and **₹${ICICI_LAND} for the balance land "at market value"**. Our figures for the first three are close to theirs (₹${n0(N.exLand / SH)} a share against ₹406). Almost the whole difference is the land: ₹${ICICI_LAND} against our ₹${n0(N.now.by.land.v / SH)} (see Land bank).`,
      `**No premium, but a generous base.** Motilal Oswal and ICICI Direct both say they apply no premium to NAV. That sounds cautious. But a NAV that counts land at market value already assumes the land can be turned into cash at today's prices.`,
      `**What the market has actually paid.** Since April 2021 the stock has traded on a median of ${n2(X.HPB.med)} times forward book. To reach the street median of ₹${n1(medTp)} on Sep-28E book the market would have to pay ${n2(medTp / bvSep28)} times: far above that median and close to the ${n2(X.HPB_RR.med)} times of the boom years since April 2023, at a time when peers have been marked down.`,
      '**Where the street may be right.** Brokers talk to the company and may know of launches, land deals or a faster pace that we cannot see from filings. All fourteen targets are above the price of 30 September, including the one Sell. We take that seriously: it is the main reason to read our sensitivity table before acting on our rating.',
    ] },
    { h: 'What the bears and bulls argue' },
    { bullets: [
      '**Bull (Antique, Nuvama, JM Financial):** net cash, a launch pipeline above ₹60,000 cr, ₹11,800 cr of net receivables and ₹16,700 cr of surplus in unsold stock; brand and execution carry DLF through a slower Gurugram market.',
      '**Bull (Nomura):** a strong revenue-recognition cycle from Q2FY28 will lift reported earnings.', '**Bull (Elara):** the stock was at about a 40% discount to its March 2027 NAV in June 2026 (at ₹573).',
      '**Bear (BofA downgraded to Sell on 6-Aug-2026, target ₹695; note not read):** we cannot state its reasons.', '**Bear (Nuvama\'s own caution):** Gurugram is "battling a slowdown amid falling volumes". **Elara:** DLF\'s share of the Gurugram market has fallen.',
      `**Bear (ours):** bookings have not grown for three years, FY27 profit falls, and the price already includes ₹${n0(impliedLandPs)} a share for land with no launch date.`,
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
