// Lodha Developers report, part B-5: ownership, governance, forecasts against the street, street view.
const X = require('./LODHA.ctx');
const { C, D, AS, A, F, V, n0, n1, n2, pc1, fx, price, b, ST, LIVE, medTp, medAll, EMK, MOSL, shortDate, bvSep28, NAV, MULT, up } = X;
const O = D.ownership, RP = C.relatedParties, MG = C.management, CL = C.claims, G = C.guidance, S = D.street, f26 = C.fy26;
const seg = k => AS.segments.find(s => s.key === k), g3 = a => a.map(g => `${g > 0 ? '+' : ''}${g}%`).join(' / '), m3 = a => (Array.isArray(a) ? a.map(g => `${g}%`).join(' / ') : `${a}% each year`), c3 = a => a.map(v => `₹${n0(v)} cr`).join(' / ');
const Y = ['FY27E', 'FY28E', 'FY29E'], vs = (k, ek) => Y.map((y, i) => pc1((F[k][i] / EMK[ek][y] - 1) * 100));

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Lodha Developers', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.namedMar26.map(([n, p]) => [n, `${n2(p)}%`, 'At 31 March 2026']), { hl: true, cells: ['**Promoter and promoter group, June 2026**', `**${n2(O.jun26.promoters)}%**`, `${n2(O.mar26.promoters)}% at March 2026`] },
    ['Foreign institutions', `${n2(O.jun26.fii)}%`, `Largest at March 2026: ${O.institutionsMar26.slice(0, 4).map(([n, p]) => `${n} ${n1(p)}%`).join(', ')}`], ['Domestic institutions', `${n2(O.jun26.dii)}%`, `${O.institutionsMar26.filter(([n]) => /Mirae|LIC/.test(n)).map(([n, p]) => `${n} ${n1(p)}%`).join(', ')} at March 2026`], ['Public and others', `${n2(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders`],
  ], source: 'Annual report FY26 (promoter holdings p.254; institutional holders p.143); BSE shareholding pattern for June 2026 via Screener.in' } },
  { p: `**A family company with a thin float.** Promoters hold ${n1(O.jun26.promoters)}%. About 18% of the company is held by the Lodha Philanthropy Foundation, which is part of the promoter group. Foreign funds own ${n1(O.jun26.fii)}%, domestic funds only ${n1(O.jun26.dii)}%, and the public ${n1(O.jun26.public)}%. A stock owned this way moves with global fund flows more than with local sentiment.` },
  { p: `**The promoter holding fell from ${n2(O.mar26.promoters)}% to ${n2(O.jun26.promoters)}% in the June 2026 quarter.** We did not find the disclosure that explains the change, so we do not say how it happened. It was 74.92% in December 2023. We found no figure for pledged promoter shares in the sources we read.` },
  { callout: '**So what:** control is not in question and the owners\' wealth is tied to the share price. The other side of a 70% holding is that minority shareholders depend on the board, not on votes, to check the family. That is the subject of the next chapter.' },
] });

const cl = t => CL.find(c => c.topic === t);
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: an independent chairman, and a test of the board in 2025',
  blocks: [
    { p: `Abhishek Lodha is managing director. The chairman, ${MG.chair.split(' (')[0]}, is independent, as are ${MG.independent.length - 1} other directors; one of them, Akhil Gupta, joined in April 2026. ${MG.wtd.join(' and ')} are whole-time directors and ${MG.cfo} is chief financial officer. Abhishek Lodha was paid ₹${n1(RP.mdPay[0])} cr in FY26, about 50 times the median employee and unchanged on the year; the two other whole-time directors were paid more (₹${n1(RP.groupFinanceDirectorPay[0])} cr and ₹${n1(RP.wtdDhariaPay[0])} cr including share-option cost).` },
    { h: 'The Rajendra Lodha matter' },
    { p: `In August 2025 Rajendra Lodha, then a whole-time director and promoter, left the company. The annual report says he "was found guilty of misconduct under the Company's Ethics Policy" and resigned "at the request of the Company" with effect from 17 August 2025; he was reclassified from promoter group to public on 24 October 2025. Press reports say Mumbai Police arrested him on 17 September 2025 over an alleged fraud of about ₹85 crore, on a complaint by the company, and that he denied the allegations in court (IANS, 17-Sep-2025). A further press report says the Enforcement Directorate froze assets of about ₹59 crore in March 2026 in a probe of alleged diversion of funds and alleged under-valued sales of company land and development rights by him (Whalesbook, 10-Apr-2026; we have not seen an official release). These are allegations; no court has ruled on them.` },
    { p: '**How we read it.** Two things are true together. The alleged conduct happened inside the company, by a director and promoter, and is said to have reached about ₹85 crore: if true, that is a failure of control. And the company found it, removed him, went to the police itself and reported the matter in its annual report: that is the board working. The sum is small against equity of ₹24,830 cr. We score the episode amber, not red, and would change that view if further findings touched current management.' },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board', `Independent chairman; ${MG.independent.length} independent directors against three executive directors and one non-executive`, 'GREEN'],
      ['Audit', 'Unqualified opinion for FY26 from MSKA & Associates LLP', 'GREEN'],
      ['Conduct of a former director', 'Annual report: a whole-time director and promoter "was found guilty of misconduct under the Company\'s Ethics Policy" and resigned at the company\'s request (August 2025). Press: alleged fraud of about ₹85 crore; arrested on the company\'s complaint; he denies it', 'AMBER'],
      ['Dealings with the promoters', `FY26: building materials bought from the holding company for ₹${n1(RP.purchasesFromHoldingCo[0])} cr (₹${n1(RP.purchasesFromHoldingCo[1])} cr in FY25); ₹${n1(RP.donationLodhaCharitableTrust[0])} cr donated to Lodha Charitable Trust as social-responsibility spending; guarantees and commitments of ₹${n1(RP.guaranteesFromPersonHavingControl[0])} cr taken from the controlling shareholder (₹${n0(RP.guaranteesFromPersonHavingControl[1])} cr a year earlier). Small against revenue of ₹${n0(f26.revenue)} cr`, 'GREEN'],
      ['Pay', `Managing director ₹${n1(RP.mdPay[0])} cr with no rise in FY26; other executive directors ₹9-11 cr including share options`, 'GREEN'],
      ['Promoter holding', `${n1(O.jun26.promoters)}%, down from ${n2(O.mar26.promoters)}% in one quarter with no explanation found by us; pledge data not found`, 'AMBER'],
      ['Capital allocation', `Dividend of ₹${f26.dividendPerShare} a share (12% of profit) against a stated 15-20%. New projects signed at ${f26.businessDev.vsGuidance} the guided amount in FY26, with net debt rising. A plan to spend ₹12,000-13,000 cr on rental assets`, 'AMBER'],
      ['Disclosure', 'Detailed quarterly presentations and calls; cash flow shown on a consistent format. But the headline measures are management\'s own, and the land held for the long term has no stated value or cost', 'AMBER'],
    ], source: 'Annual report FY26 (board\'s report p.67; related-party note pp.331-332; pay annexure); IANS (17-Sep-2025); Whalesbook (10-Apr-2026); Q1FY27 presentation' } },
    { callout: '**Verdict: AMBER.** The structures are good: an independent chairman, a clean audit, modest pay and small dealings with the family. The 2025 episode shows controls failed for a time and then worked. Until the investigations close, and until we see how a promoter stake fell two points in a quarter, we would not score this green.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: net profit of ₹{{F.pat.0|num}} cr, ₹{{F.pat.1|num}} cr and ₹{{F.pat.2|num}} cr in FY27-29E',
  blocks: [
    { p: `The company reports one segment. We forecast three revenue lines from the annual report's revenue note and put our own margin on each, because the company does not disclose profit by line. Our profit forecast feeds the target through book value: Sep-28E book of ₹${n0(bvSep28)} a share is March 2026 book plus two and a half years of retained profit.` },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Homes: revenue growth**', g3(seg('dev').growth), fx(seg('dev')._why)], ['**Homes: operating margin**', m3(seg('dev').marginPct), fx(seg('dev')._marginWhy)],
      ['**Land sales: revenue growth**', g3(seg('land').growth), fx(seg('land')._why)], ['**Land sales: operating margin**', m3(seg('land').marginPct), fx(seg('land')._marginWhy)],
      ['**Rent, materials and other: growth**', g3(seg('other').growth), fx(seg('other')._why)], ['**Other income**', c3(AS.otherIncome), fx(AS._otherIncomeWhy)], ['**Interest charged to profit**', c3(AS.interest), fx(AS._interestWhy)], ['**Tax rate**', `${AS.taxRate}%`, fx(AS._taxWhy)], ['**Dividend payout**', `${AS.payout}%`, fx(AS._payoutWhy)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', ...Y], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before other income', 'ebitda'], ['Other income', 'otherIncome'], ['Interest', 'interest'], ['Depreciation', 'dep'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][b]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[b])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[b]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹)', n0(A.bvps[b]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)], ['Return on equity', `${n1(A.pat[b] / ((A.netWorth[b] + A.netWorth[b - 1]) / 2) * 100)}%`, ...F.roe.map(v => `${n1(v)}%`)],
    ], source: 'Screener.in (consolidated); GAM estimates' } },
    { exhibit: { type: 'table', title: 'Our numbers against the one broker whose estimates we could read', head: ['', ...Y.map(y => `GAM ${y}`), ...Y.map(y => `Emkay ${y}`), 'GAM vs Emkay'], rows: [
      ['Revenue (₹ cr)', ...F.sales.map(n0), ...Y.map(y => n0(EMK.revenue[y])), vs('sales', 'revenue').join(' / ')], ['EBITDA (₹ cr)', ...F.ebitda.map(n0), ...Y.map(y => n0(EMK.ebitda[y])), vs('ebitda', 'ebitda').join(' / ')],
      { hl: true, cells: ['**Net profit (₹ cr)**', ...F.pat.map(v => `**${n0(v)}**`), ...Y.map(y => n0(EMK.pat[y])), vs('pat', 'pat').join(' / ')] }, ['Book value per share (₹)', ...F.bvps.map(n0), ...Y.map(y => n0(EMK.bvps[y])), vs('bvps', 'bvps').join(' / ')],
    ], source: 'GAM estimates; Emkay Global result update, 28-Jul-2026. We found no consensus table dated on or before 30-Sep-2026' } },
    { p: `**Where we differ.** For FY27 we are ${n0(Math.abs((F.pat[0] / EMK.pat.FY27E - 1) * 100))}% below Emkay and a little above management's guide of about ₹4,100 cr (FY26 profit plus 20%): the first quarter alone delivered a third of that. For FY28-29 we are ${n0((F.pat[1] / EMK.pat.FY28E - 1) * 100)}% and ${n0((F.pat[2] / EMK.pat.FY29E - 1) * 100)}% above Emkay, mainly because we carry land sales at ₹2,500-2,700 cr a year, inside management's ₹2,000-3,000 cr range, at a margin of about two-thirds. Our book value is lower than Emkay's in every year; we have not found the reason and it makes our target lower than it would be on its book.` },
    { callout: '**What our model cannot show.** The engine cannot forecast a developer\'s inventory, customer advances or project debt. We have switched its working-capital line off, so we publish no cash-flow, net-debt or DCF figure from it. It also has no line for joint-venture profit or for interest added to project cost; both are inside our margins. Rental capital spending is a rough estimate.' },
  ],
};

const bRow = s => [`**${s.broker}**`, shortDate(s.date), s.rating, `₹${n0(s.tp)}`, pc1(up(s.tp)), fx(s.multiple || 'Not disclosed in the summary we read'), s.verified ? (/Full note/.test(s.note) ? 'Full note read' : 'Summaries read') : `Secondary report${s.stale ? '; may be stale' : ''}`];
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: three targets of ₹1,400-1,430 after the June quarter, all built on NAV`,
  blocks: [
    { p: fx(S.method) },
    { exhibit: { type: 'table', title: 'Broker targets dated on or before 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target', 'vs ₹{{P.last|num}}', 'Method', 'What we read'], wide: [5], rows: [...ST.map(bRow), { hl: true, cells: [`**Median of the ${LIVE.length} post-result targets**`, '', '', `**₹${n0(medTp)}**`, `**${pc1(up(medTp))}**`, `With the April target included the median is ₹${n0(medAll)}`, ''] }], source: 'Emkay Global note (28-Jul-2026); DSIJ and Investment Guru India summaries of Motilal Oswal (27-Jul-2026); press reports for Jefferies and HDFC Securities. ' + fx(S.aggregator) } },
    { exhibit: { type: 'table', title: 'How broker targets moved in seven months', head: ['Broker', 'Date', 'Target (₹)', 'Price then (₹)'], rows: S.history.map(([br, d, t, p]) => [br, shortDate(d), n0(t), p == null ? 'n.a.' : n0(p)]), source: fx(S.historyNote) } },
    { p: `**What the street's ₹${n0(medTp)} implies.** On our Sep-28E book it is ${n2(medTp / bvSep28)} times, against the ${n2(MULT.pb.base)} times we derive. On Emkay's own NAV of ₹${n0(EMK.nav.perShare)} it is a 21% premium; on our NAV of ₹${n0(NAV.navPs)} it is ${n0((medTp / NAV.navPs - 1) * 100)}%. The gap between the two NAVs is almost all land (see the land chapter).` },
    { h: 'Our critique of the street' },
    { bullets: [
      '**The targets follow the price.** Motilal Oswal\'s target went from ₹1,888 in December 2025 to ₹1,150 in April 2026 and ₹1,430 in July, while the company went on selling homes and adding projects. A NAV that moves 40% in four months is tracking sentiment.',
      '**Land does most of the work.** In Emkay\'s NAV, ₹707 of ₹1,159 a share is land bank and data-centre land. A handful of transactions set the price used for hundreds of acres.',
      '**A premium on top of NAV.** Both brokers whose method we know add about 20% to their own NAV. The premium is described as payment for growth; NAV already includes the pipeline.',
      '**Where the street may be right.** If data-centre land does sell at ₹60 cr an acre for 150 acres, that alone is about ₹9,000 cr before tax, 8% of the market value, from land the books carry at very little. Our NAV has it at ₹60 cr too; our caution is on the land after that.',
    ] },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** home sales grew ${C.q1fy27.preSalesYoYPct}% in the June quarter. Strip out land and the growth story is a builder with barely growing sales at ${n2(X.pbTrail)} times book.`,
      '**Bear:** the company bought 2.4 times the projects it planned in FY26 and now wants to spend ₹12,000-13,000 cr on rental buildings. Net debt has risen two years running after falling for three.',
      '**Bear:** profit in Q1FY27 came 44% from one land sale to one buyer.',
      '**Bull:** ₹2 lakh crore of projects in hand, an AA rating and money at 7.8%.',
      '**Bull:** three global data-centre operators have chosen Palava, and each sale has been at a higher price than the last.',
      `**Bull:** the stock is at ${n2(X.pbNowFwd)} times next year's book against a median of ${n2(X.HPB.med)} since 2021, with profit guided to grow 20% a year.`,
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
