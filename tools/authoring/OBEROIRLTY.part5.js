// Oberoi Realty report, part B-5: ownership, governance, forecasts against the street, street view.
const X = require('./OBEROIRLTY.ctx');
const { C, D, AS, A, F, V, n0, n1, n2, pc1, fx, price, b, sh, ST, medTp, MOSL, MOSL_SEP, PL, ICICI, shortDate, bvSep28, NAV, MULT, up, HPB, pbNowFwd, impliedPrem } = X;
const O = D.ownership, MG = C.management, G = C.guidance, S = D.street, f26 = C.fy26, q1 = C.q1fy27, NC = C.ncr, PR = C.promoters;
const seg = k => AS.segments.find(s => s.key === k), g3 = a => a.map(g => `${g > 0 ? '+' : ''}${g}%`).join(' / '), m3 = a => a.map(g => `${g}%`).join(' / '), c3 = a => a.map(v => `₹${n0(v)} cr`).join(' / ');
const Y2 = ['FY27E', 'FY28E'], BR = [['Motilal Oswal (20-Jul)', MOSL], ['Prabhudas Lilladher (21-Jul)', PL], ['ICICI Direct (21-Jul)', ICICI]];
const cmp = (label, k, ek, f = n0) => [label, ...[0, 1].map(i => f(F[k][i])), ...BR.flatMap(([, s]) => Y2.map(y => (s[ek] ? f(s[ek][y]) : 'n.a.')))];
const avg = (ek, y) => { const v = BR.map(([, s]) => s[ek]?.[y]).filter(Boolean); return v.reduce((a, c) => a + c, 0) / v.length; };

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Oberoi Realty', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.namedMar26.map(([n, p]) => [n, `${n2(p)}%`, 'At 31 March 2026; unchanged in the year']), { hl: true, cells: ['**Promoter and promoter group, June 2026**', `**${n2(O.jun26.promoters)}%**`, 'Unchanged since March 2019; no shares pledged (Prabhudas Lilladher)'] },
    ['Foreign institutions', `${n2(O.jun26.fii)}%`, `${n2(O.jun25.fii)}% a year earlier`], ['Domestic institutions', `${n2(O.jun26.dii)}%`, `${n2(O.jun25.dii)}% a year earlier; mutual funds hold ${n2(O.mutualFundsJun26)}%`], ['Public and others', `${n2(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders`],
  ], source: 'Annual report FY26 (note 19, p.156); BSE shareholding pattern for June 2026 via Screener.in; Prabhudas Lilladher (21-Jul-2026) for the mutual-fund share and pledge' } },
  { p: `**One owner, a thin float.** Vikas Oberoi personally holds ${n2(PR.list[0][1])}% and a promoter company another ${n2(PR.list[1][1])}%. Of the 32% that trades, foreign funds hold ${n1(O.jun26.fii)}% of the company and domestic funds ${n1(O.jun26.dii)}%; the public holds ${n1(O.jun26.public)}%. Over the year to June 2026 the foreign share fell by ${n1(O.jun25.fii - O.jun26.fii)} points and the domestic share rose by ${n1(O.jun26.dii - O.jun25.dii)}. We did not collect the names of the institutional holders.` },
  { callout: '**So what:** control is not in question and the owner\'s wealth moves with the share price; he takes no salary and is paid through the same dividend as everyone else. The other side is that minority shareholders depend on four independent directors, not on votes, to check him.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: an owner-run company with clean accounts and sparse disclosure',
  blocks: [
    { p: `Vikas Oberoi is both Chairman and Managing Director. ${MG.cfo.split(' (')[0]}, with the group since 2002, is Director - Finance and chief financial officer. At 31 March 2026 the board had seven members: these two executives, Bindu Oberoi (a promoter-group non-executive director) and four independent directors. The auditor is ${MG.auditor.split(',')[0]}. Mr Oberoi's pay ratio to the median employee is shown as 0.00:1: he draws no salary. The finance director is paid 88.5 times the median, up 29% in FY26 against an 11% rise in median pay.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board', 'Four independent directors of seven, which meets the rule. But the chairman is the managing director and the 58.55% owner, so there is no independent chair', 'AMBER'],
      ['Audit', 'No qualification found in the FY26 report of S R B C & Co LLP', 'GREEN'],
      ['Pay', 'The Chairman and Managing Director takes no salary. His income from the company is the dividend: about ₹170 cr in FY26 on 21.29 cr shares', 'GREEN'],
      ['Promoter holding', `${n2(O.jun26.promoters)}%, unchanged since March 2019; no pledge reported`, 'GREEN'],
      ['Dealings with the promoters', 'The annual report lists entities controlled by the promoter family, including R S Estate Developers and an aviation company, as related parties. We could not extract the amounts (the table is printed sideways) and have not scored this item green for that reason', 'AMBER'],
      ['Land and legal', `The Gurugram land was bought from a group that, the press says, faced enforcement proceedings; a rival's challenge led to a High Court order on allotments in July 2026, which press and broker reports say lapsed after the planning authority ruled for Oberoi in August. A tax settlement order of 2023 is under challenge by the tax department (annual report). Neither is an allegation of wrongdoing by Oberoi`, 'AMBER'],
      ['Capital allocation', `Dividend held at ₹${f26.dividendPerShare} a share (12% of profit). An outside investor paid ₹1,250 cr for 21.74% of a joint-venture company in 2025. Little debt. Capital commitments up from ₹${n0(f26.capitalCommitmentsFy25)} cr to ₹${n0(f26.capitalCommitments)} cr`, 'GREEN'],
      ['Disclosure', 'Project-by-project figures every quarter are better than most peers give. But results calls last 30 minutes, there is no guidance, the sales value of unlaunched projects is not published and the jump in commitments is not explained', 'AMBER'],
    ], source: 'Annual report FY26 (corporate governance report; pay annexure p.21; notes 19, 40, 43, 54); Q1FY27 call; Business Today (9-Jul-2026); ICICI Direct (24-Aug-2026)' } },
    { callout: '**Verdict: GREEN, narrowly.** We found no sign of the owner taking value at minority shareholders\' expense: no salary, no pledge, a clean audit and a steady holding. The ambers are about structure and openness, which matter more now that the company is spending heavily on projects it tells investors little about.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: net profit of ₹{{F.pat.0|num}} cr, ₹{{F.pat.1|num}} cr and ₹{{F.pat.2|num}} cr in FY27-29E',
  blocks: [
    { p: `We forecast the four revenue lines the company reports in its presentations, each with its own margin before overheads, and deduct overheads as one line. The forecast feeds the target through book value: Sep-28E book of ₹${n0(bvSep28)} a share is March 2026 book of ₹${n0(A.bvps[b])} plus two and a half years of retained profit. The company gives no numeric guidance.` },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Homes: revenue growth**', g3(seg('res').growth), fx(seg('res')._why)], ['**Homes: margin before overheads**', m3(seg('res').marginPct), fx(seg('res')._marginWhy)],
      ['**Rental: revenue growth**', g3(seg('rent').growth), fx(seg('rent')._why)], ['**Hotels: revenue growth**', g3(seg('hotel').growth), fx(seg('hotel')._why)], ['**Hotels: margin**', m3(seg('hotel').marginPct), fx(seg('hotel')._marginWhy)],
      ['**Overheads**', c3(AS.unallocated), fx(AS._unallocWhy)], ['**Other income**', c3(AS.otherIncome), fx(AS._otherIncomeWhy)], ['**Interest charged to profit**', c3(AS.interest), fx(AS._interestWhy)], ['**Tax rate**', `${AS.taxRate[0]}%`, fx(AS._taxWhy)], ['**Dividend payout**', `${AS.payout[0]}%`, fx(AS._payoutWhy)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before other income', 'ebitda'], ['Other income', 'otherIncome'], ['Interest', 'interest'], ['Depreciation', 'dep'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][b]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[b])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[b]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹)', n0(A.bvps[b]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)], ['Return on equity', `${n1(A.pat[b] / ((A.netWorth[b] + A.netWorth[b - 1]) / 2) * 100)}%`, ...F.roe.map(v => `${n1(v)}%`)],
    ], source: 'Screener.in (consolidated); GAM estimates' } },
    { exhibit: { type: 'table', title: 'Our numbers against three brokers (₹ crore)', head: ['', 'GAM FY27E', 'GAM FY28E', ...BR.flatMap(([n]) => Y2.map(y => `${n.split(' (')[0]} ${y}`))], rows: [
      cmp('Revenue', 'sales', 'revenue'), cmp('EBITDA', 'ebitda', 'ebitda'), { hl: true, cells: cmp('**Net profit**', 'pat', 'pat') }, cmp('EPS (₹)', 'eps', 'eps', n1), cmp('Book value per share (₹)', 'bvps', 'bvps'),
    ], source: 'GAM estimates; Motilal Oswal (20-Jul-2026), Prabhudas Lilladher and ICICI Direct (21-Jul-2026) result updates. None gives FY29E. We found no consensus table dated on or before 30-Sep-2026' } },
    { p: `**Where we differ.** Our FY27E net profit of ₹${n0(F.pat[0])} cr is ${n0(Math.abs((F.pat[0] / avg('pat', 'FY27E') - 1) * 100))}% below the average of the three (₹${n0(avg('pat', 'FY27E'))} cr) and our FY28E ₹${n0(F.pat[1])} cr is ${n0(Math.abs((F.pat[1] / avg('pat', 'FY28E') - 1) * 100))}% below (₹${n0(avg('pat', 'FY28E'))} cr). The brokers disagree widely with each other on FY27 (₹2,625 cr to ₹3,197 cr), which is what percentage-of-completion accounting does: nobody outside the company knows in which quarter a tower crosses its threshold. The first quarter delivered ₹${n0(q1.pat)} cr; our year needs ₹${n0((F.pat[0] - q1.pat) / 3)} cr a quarter from here, against ₹${n0((A.pat[b] - q1.patQ1fy26) / 3)} cr in the last three quarters of FY26. On book value, which is what our target uses, we are within 1% of Prabhudas Lilladher for FY28E and 3% below Motilal Oswal.` },
    { callout: '**What our model cannot show.** The engine cannot forecast a developer\'s inventory, customer advances or project spending. We have switched its working-capital line off, so we publish no cash-flow, net-debt or DCF figure from it. It has no line for associates\' profit (inside other income, about ₹15 cr a year). Rental and hotel capital spending is a rough estimate and affects only depreciation.' },
  ],
};

const bRow = s => [`**${s.broker}**`, shortDate(s.date), s.rating, `₹${n0(s.tp)}`, pc1(up(s.tp)), fx(s.multiple || 'Not disclosed in the report we read'), s.verified ? (/Full note/.test(s.note) ? 'Full note read' : 'Summary read') : 'Press report'];
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: five targets of ₹${n0(X.tps[0])}-${n0(X.tps[X.tps.length - 1])}, all BUY or Accumulate, all NAV plus a premium`,
  blocks: [
    { p: fx(S.method) },
    { exhibit: { type: 'table', title: 'Broker targets dated on or before 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target', 'vs ₹{{P.last|num}}', 'Method', 'What we read'], wide: [5], rows: [...ST.map(bRow), { hl: true, cells: [`**Median of ${ST.length}**`, '', '', `**₹${n0(medTp)}**`, `**${pc1(up(medTp))}**`, '', ''] }], source: 'Motilal Oswal via Investment Guru India (16-Sep-2026); ICICI Direct (24-Aug-2026); Prabhudas Lilladher (21-Jul-2026); Trade Brains (21-Jul-2026) for HSBC and Nomura. ' + fx(S.aggregator) } },
    { exhibit: { type: 'table', title: 'How the targets we could date have moved', head: ['Broker', 'Date', 'Target (₹)', 'Price then (₹)'], rows: S.history.map(([br, d, t, p]) => [br, shortDate(d), n0(t), p == null ? 'n.a.' : n0(p)]), source: fx(S.historyNote) } },
    { p: `**What the street's ₹${n0(medTp)} implies.** On our Sep-28E book it is ${n2(medTp / bvSep28)} times, against the ${n2(MULT.pb.base)} times we derive and the ${n2(pbNowFwd)} times the stock trades at. Prabhudas Lilladher's own NAV is ₹${n0(PL.nav.perShareGross)} a share and Motilal Oswal's July sum, before its premium, is about ₹${n0((MOSL.sotp.equity - MOSL.sotp.navPremium) / sh)}; both then add ₹${n0(MOSL.sotp.navPremium / sh)}-${n0(PL.nav.premium / sh)} a share of premium to reach their targets. Our NAV, built more conservatively, is ₹${n0(NAV.navPs)}.` },
    { h: 'Our critique of the street' },
    { bullets: [
      `**The premium is the target.** Without it the two notes we read in full value the stock at about ₹1,600-1,640, below the price. The 30-40% on top is described as payment for future project additions. Motilal Oswal wrote in July that 50% could be justified and in September that 60% could. A number that moves that freely is a view, not a valuation.`,
      '**The pipeline is counted twice in spirit.** NAV already includes projects not yet launched at the broker\'s own estimate of sales value. The premium then pays again for the company\'s ability to add projects.',
      '**The upgrade followed the fall.** Motilal Oswal was Neutral at ₹1,883 in July with a ₹2,000 target and moved to BUY in September at ₹1,764 with ₹2,130. The facts changed little in between: the Gurugram bookings were known in July.',
      `**Where the street may be right.** If Oberoi repeats Gurugram once a year, bookings of ₹10,000 cr or more become normal and today's book value understates the business badly. The market paid ${n2(X.byFy.find(r => r[0] === 'FY25')[1])} times forward book in FY25 on less evidence than it has now.`,
    ] },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** bookings in existing projects fell ${n0(-q1.bookingsYoYPct)}% in the June quarter and ₹${n0(X.unsoldVal)} cr of launched stock is unsold. Strip out one launch and sales are not growing.`,
      `**Bear:** the price is ${n2(X.NAV.pnav)} times a NAV that already values rent at a ${X.BASE.cap}% cap rate and counts ₹${n0(X.BASE.pipe)} cr of projects not yet launched.`,
      '**Bear:** listed developers as a group trade below their five-year median multiples of book. Oberoi does not.',
      `**Bull:** ₹${n0(f26.rpo + NC.bookingsCr)} cr already sold and not yet in revenue; rent of ₹${n0(X.rentEbitdaNow)} cr a year; almost no debt.`,
      '**Bull:** operating margins above 50% for four years and a first launch outside Mumbai that booked ₹${n0(NC.bookingsCr)} cr.',
      '**Bull:** more launches are planned in new markets and in Mumbai, and each one adds to sales that today\'s book value does not show.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
