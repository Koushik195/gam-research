// IRB report, part B-5: ownership, governance, forecasts, street view.
const X = require('./IRB.ctx');
const { C, D, AS, ASJ, A, F, V, N, n0, n1, n2, fx, chg, price, mcap, SH, b, ST, medTp, avgTp, nBuy, BK, shortDate, bvSep28, pbMult, HPB, cashPbt26 } = X;
const O = D.ownership, GV = C.governance, f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, B = C.balance26, PR = C.profile, claim = t => GV.claims.find(c => c.topic.startsWith(t));
const big3 = O.named.reduce((s, r) => s + r[1], 0), MO = BK('Motilal Oswal');

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns IRB (30 June 2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p]) => [n, `${n2(p)}%`, 'At 31-Mar-2026 (annual report, holders above 5%)']),
    { hl: true, cells: ['**Promoter and promoter group**', `**${n2(O.promoterPct)}%**`, `${n2(O.trend.promoterJun25)}% a year earlier; ${n2(O.trend.promoterMar21)}% in March 2021, before the share issue to Cintra and GIC`] },
    ['Foreign institutions (includes Cintra and Bricklayers)', `${n2(O.fiiPct)}%`, `${n2(O.trend.fiiJun25)}% a year earlier. Without the two partners, other foreign funds hold about ${n1(O.fiiPct - O.named[1][1] - O.named[2][1])}%`],
    ['Domestic institutions', `${n2(O.diiPct)}%`, `${n2(O.trend.diiJun25)}% a year earlier`], ['Public and others', `${n2(O.publicPct)}%`, `${n0(O.shareholders)} shareholders, about 1,47,000 fewer than a year earlier`],
  ], source: 'BSE shareholding pattern via Screener.in; FY26 annual report note 15' } },
  { p: `**Three holders own ${n0(big3)}% of the company.** The Mhaiskar family's holding company has ${n2(O.named[0][1])}%, Cintra (the highways arm of Spain's Ferrovial) ${n2(O.named[1][1])}% and Bricklayers Investment (an affiliate of Singapore's GIC) ${n2(O.named[2][1])}%. The same two foreign partners co-own the Private InvIT with IRB. The shares in all other hands are worth about ₹${n0(Math.round((100 - big3) * mcap / 100 / 100) * 100)} cr.` },
  { p: `**What the charts show and do not show.** The promoter holding fell from 34.39% to 30.42% in the June 2024 quarter and has been steady since; the small rise to ${n2(O.promoterPct)}% came in the past two quarters. We have not traced the June 2024 change to a filing and draw no conclusion from it. We also did not check whether any promoter shares are pledged at June 2026, or the names of public holders above 1%. These are gaps in this report.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: strong partners on the board, but most business is done with related trusts',
  blocks: [
    { p: `${PR.cmd.replace(/ \(.*/, '')} is chairman and managing director and leads the promoter family; ${PR.wtd.replace(/ \(.*/, '')} is a whole-time director. ${PR.ceo.split(';')[0].replace(/ \(.*/, '')} is chief executive and ${PR.cfo} chief financial officer. The board has eight directors: two from the promoter family, two nominated by Cintra and four independent; GIC may appoint an observer.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Partners and board', 'Cintra (Ferrovial) has two board seats and GIC an observer. Both invested ₹5,347 cr in 2021 and co-own the Private InvIT. Two sophisticated outside owners watch the same transactions minority shareholders care about', 'GREEN'],
      ['Promoter alignment', `Family holds ${n2(O.promoterPct)}% through IRB Holding. Pledge status at June 2026 not checked. Private InvIT units and Mumbai-Pune shares are pledged by the company to its own lenders`, 'AMBER'],
      ['Related-party business', `IRB builds and maintains every road in both trusts on fixed-price contracts, so most contract revenue (₹${n0(f26.contractRevenue)} cr in FY26) is with related parties; ₹${n0(B.receivableFromTrust)} cr is due from the Private InvIT. The trusts have their own unit holders and valuers, which is a check, but terms are not public in detail`, 'AMBER'],
      ['Valuation-based profit', `₹${n0(f26.fvGain)} cr of FY26 revenue is an independent valuer's estimate. Auditors list the fair valuation of the trust investments as a key audit matter`, 'AMBER'],
      ['Receivable resting on claims', fx(claim('Receivable').wording), 'AMBER'],
      ['Ahmedabad-Vadodara arbitration', fx(claim('Ahmedabad').wording), 'AMBER'],
      ['Pay', `Key management pay was ₹${n1(f26.kmpPay)} cr in FY26 (₹${n1(f25.kmpPay)} cr in FY25), ${n1(f26.kmpPay / f26.pat * 100)}% of net profit. The board's report gives the chairman's pay as 20.70 times the median employee's. We did not extract his pay in rupees`, 'AMBER'],
      ['Audit', fx(claim('Audit').wording), 'GREEN'],
      ['Disclosure', 'Monthly toll collections for every road, quarterly presentations with segment EBITDA, trust NAV and distributions. Weak spots: no reconciliation of company net debt to the balance sheet, and no road-level profit for the two wholly owned roads', 'GREEN'],
      ['Dividends and dilution', `Dividend of ${n0(f26.dividendCr / f26.pat * 100)}% of profit in FY26; no equity raised since 2021. Bonus shares in April 2026`, 'GREEN'],
    ], source: 'FY26 annual report (notes 8, 17, 38, 44, 50; auditors\' report, PDF pp.143-144; board\'s report); Q1FY27 investor presentation p.28' } },
    { callout: '**Verdict: AMBER.** We found no allegation by a regulator against the company or its promoters in what we read, and the presence of Ferrovial and GIC is a real comfort. The score is held back by structure, not conduct: IRB earns most of its contract revenue from trusts it sponsors, books valuation gains on a stake it cannot freely sell, and carries a large receivable from the same trust. An investor has to rely on valuers, auditors and partners more than in a plain toll-road company.' },
  ],
};

const blk = k => AS.segments.find(s => s.key === k), L = A.sales.length - 1, pc = a => a.map(g => (g > 0 ? '+' : '') + g + '%').join(' / '), cr = a => a.map(v => '₹' + n0(v) + ' cr').join(' / ');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: net profit of ₹${n0(F.pat[0])} cr in FY27E and ₹${n0(F.pat[1])} cr in FY28E, with lower interest doing as much work as revenue`,
  blocks: [
    { p: 'Our profit forecasts do not set the target directly; forecast book value does (see Valuation). They matter because the profit retained each year builds the book value we apply the multiple to, and because they show how much of that profit is cash.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Toll revenue, own roads**', pc(blk('bot').growth), fx(blk('bot')._why)], ['**Its EBITDA margin**', blk('bot').marginPct.map(g => g + '%').join(' / '), fx(blk('bot')._marginWhy)],
      ['**InvITs & related assets (mostly fair-value gains)**', pc(blk('invit').growth), fx(blk('invit')._why)], ['**Construction and O&M revenue**', pc(blk('cons').growth), fx(blk('cons')._why)], ['**Its EBITDA margin**', blk('cons').marginPct.map(g => g + '%').join(' / '), fx(blk('cons')._marginWhy)],
      ['**Corporate costs**', cr(AS.unallocated), fx(ASJ._unallocWhy)], ['**Interest**', cr(AS.interest), fx(ASJ._interestWhy)], ['**Depreciation**', cr(F.dep), fx(ASJ._depWhy)],
      ['**Tax rate**', `${AS.taxRate}%`, fx(ASJ._taxWhy)], ['**Dividend per share**', F.dps.map(v => '₹' + n2(v)).join(' / '), fx(ASJ._payoutWhy)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before other income', 'ebitda'], ['Other income', 'otherIncome'], ['Interest', 'interest'], ['Depreciation', 'dep'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['  of which InvIT segment EBITDA (mostly unrealised)', n0(X.SG.annual[3].invitEbitda), ...F.seg.invit.adjEbitda.map(n0)],
      ['EPS (₹)', n2(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n2}}`)], ['Book value per share (₹)', n1(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|n1}}`)], ['Return on equity (%)', n1(A.roe[L]), ...F.roe.map(n1)],
    ], source: 'Screener.in; GAM estimates. FY26 profit before tax is after a ₹43 cr exceptional charge' } },
    { exhibit: { type: 'table', title: 'Ours against the one set of broker estimates we found', head: ['Net profit (₹ cr)', 'GAM', 'Motilal Oswal', 'Difference'], rows: [
      ['FY27E', n0(F.pat[0]), n0(MO.pat.FY27E), chg((F.pat[0] / MO.pat.FY27E - 1) * 100)], ['FY28E', n0(F.pat[1]), n0(MO.pat.FY28E), chg((F.pat[1] / MO.pat.FY28E - 1) * 100)],
    ], source: 'Motilal Oswal note of 30-Jul-2026 (report summary; "adjusted profit"); GAM estimates. We found no dated consensus for 30-Sep-2026' } },
    { p: `**Where we differ.** We are ${n0((1 - F.pat[0] / MO.pat.FY27E) * 100)}% below Motilal Oswal for FY27 and ${n0((1 - F.pat[1] / MO.pat.FY28E) * 100)}% below for FY28. The summary we read says it expects revenue to grow 19% a year over FY26-28; we have ${n0((Math.sqrt(F.sales[1] / A.sales[L]) - 1) * 100)}%, because we assume no new construction win and hold fair-value gains near the current run-rate. If new TOT wins arrive, construction and O&M revenue and the trust's value would both be higher than we assume. The effect on our target is small: an extra ₹500 cr of FY28E profit adds about ₹${n1(500 * 0.78 / SH * pbMult)} to it.` },
    { callout: '**What our model cannot show.** The engine has no separate line for unrealised gains, so they sit inside segment revenue and EBITDA as the company reports them. It applies one depreciation rate to all assets, so the charge is flat when IRB\'s actual charge rises with traffic. And it cannot forecast distributions, claims or asset sales, so we publish no cash-flow or net-debt forecast from it. None of these changes book value by much over the period we use.' },
  ],
};

const stRows = ST.slice().sort((a, c) => c.tp - a.tp).map(s => [s.broker, shortDate(s.date), s.rating, `₹${n0(s.tp)}`, chg((s.tp / price - 1) * 100), `${s.method}: ${s.multiple}`, s.verified ? 'Report summary' : 'Press report only']);
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: all ${ST.length} targets we found say buy, median ₹${n0(medTp)}; we are ${n0((1 - V.tp / medTp) * 100)}% below it`,
  blocks: [
    { p: `${fx(D.street.methodFinding)} ${fx(D.street.consensusNote)}` },
    { exhibit: { type: 'table', title: 'Broker targets standing on 30 September 2026', head: ['Broker', 'Date', 'Rating', 'Target', 'vs price', 'Method', 'What we read'], wide: [5], rows: [...stRows, { hl: true, cells: ['**Median**', '', '', `**₹${n0(medTp)}**`, `**${chg((medTp / price - 1) * 100)}**`, '', ''] }, { hl: true, cells: ['**GAM Research**', '30-Sep-26', `**${X.rating}**`, `**₹${n1(V.tp)}**`, `**${chg(V.upside)}**`, 'P/B on Sep-28E book from the stock\'s own history and peers; adjusted book (sum of the parts) as cross-check', ''] }], source: 'Motilal Oswal (report summary, 30-Jul-2026); Anand Rathi and HDFC Securities from press reports of 3 and 4-Aug-2026. No note was read in full. Targets dated after 30-Sep-2026 are left out' } },
    { h: 'Why we are lower' },
    { bullets: [
      `**Brokers discount cash flows; we take the price the market has paid.** A sum of the parts built on discounted cash flows gives the full estimated value of each road. Since April 2021 the market has paid a median of ${n2(HPB.med)} times forward book for IRB, and peers have been marked down since. To reach ₹${n0(medTp)} on September 2028 book the market would have to pay ${n2(medTp / bvSep28)} times, above the upper quartile of that history (${n2(HPB.p75)} times) and a level it held for long only in FY25.`,
      `**Our own count of the parts is also lower: ₹${n1(N.now.navPs)} a share.** We leave Mumbai-Pune and Ahmedabad-Vadodara at book because we could not build their cash flows, take 20% off the Public InvIT's market price under our rule for listed stakes, and give no value to new wins. Anand Rathi's ₹29 values the two roads and the Private InvIT by its own cash-flow estimates.`,
      '**Where the street may be right.** Brokers have the valuer\'s reports and road-level models we lack. If distributions from the Private InvIT keep rising at the present rate, the market may stop discounting its NAV. All three targets are above ours; an investor should read the sensitivity table in Valuation before acting on our number.',
    ] },
    { h: 'What the bulls and bears argue' },
    { bullets: [
      '**Bull:** toll and InvIT income are now more than half of revenue and rising; refinancing has cut interest; every road in both trusts is operating; TOT awards of ₹40,000-50,000 cr a year give years of growth; net debt goes to nil by FY30.',
      '**Bear:** profit is mostly valuation gains; Mumbai-Pune ends in 2030; construction is shrinking; the receivable from the trust depends on claims; new bids have been postponed and returns in auctions are thin. Motilal Oswal\'s own listed risks are muted construction orders, construction margins and modest tariff growth.',
    ] },
    { callout: `**Our critique of our own view:** our rating rests on a multiple, and the multiple rests on which peers set the sector adjustment. On the construction peers alone the target is ₹17.5 and the rating HOLD. We explain the choice in Valuation and flag it for the reader.` },
  ],
};
module.exports = { ownership, governance, forecasts, street };
