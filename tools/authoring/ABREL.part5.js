// ABREL report, part B-5: ownership, governance, forecasts, street view.
const X = require('./ABREL.ctx');
const { C, D, AS, ASJ, A, F, V, N, M, n0, n1, n2, fx, chg, price, SH, b, ST, medTp, avgTp, nBuy, nHold, nSell, BK, shortDate, TXB, OB, oi, bvSep28, LAND } = X;
const O = D.ownership, GV = C.governance, MG = C.management, f26 = C.fy26, R = M.shareholding.rows, yr = k => R[k][R[k].length - 5], CT = GV.contingent;
const free = Math.round((100 - O.promoters) * price * SH / 100 / 100) * 100;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns the company (30 June 2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.slice(0, 3).map(([n, p]) => [n, n === O.named[0][0] ? 'about 33%' : `${n2(p)}%`, 'At 31-Mar-2026 (annual report)']), { hl: true, cells: ['**Promoter and promoter group**', `**${n2(O.promoters)}%**`, 'Unchanged in every quarter since at least December 2023'] },
    ['Foreign institutions', `${n2(O.fii)}%`, `${n2(yr('FIIs'))}% a year earlier`], ['Domestic institutions', `${n2(O.dii)}%`, `${n2(yr('DIIs'))}% a year earlier`], ['Public and others', `${n2(O.public + O.others)}%`, `${n0(O.holders)} shareholders, down from ${n0(yr('No. of Shareholders'))} a year earlier. Includes the employee stock-option trust (about ${n0(O.named[3][1])}% at March 2026)`],
  ], source: 'BSE shareholding pattern via Screener.in; FY26 annual report. The annual report gives Pilani Investment\'s holding as 33.29% in one table and 33.11% in another' } },
  { p: `**Half the company trades.** Three Birla family holding companies own ${n2(O.promoters)}%; the largest, Pilani Investment, is itself listed. The shares in other hands are worth about ₹${n0(free)} cr. Institutional holdings have barely moved in a year: foreign funds ${n2(yr('FIIs'))}% to ${n2(O.fii)}%, Indian institutions ${n2(yr('DIIs'))}% to ${n2(O.dii)}%. The number of small shareholders has fallen by about ${n0((1 - O.holders / yr('No. of Shareholders')) * 100)}% while the share price fell.` },
  { p: '**What we could not check.** We did not read the exchange filing that shows whether any promoter shares are pledged at June 2026; the annual-report pages we read disclose none. We also did not read the names of public holders above 1%. Both are gaps in this report.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: professional managers inside the Aditya Birla group; little to fault in what we read',
  blocks: [
    { p: `${MG.chairman.replace(/ \(.*/, '')} is non-executive chairman. Mr R. K. Dalmia is managing director of the listed company. Mr K. T. Jithendran runs the property business as managing director and chief executive of Birla Estates, the wholly owned subsidiary that holds most projects; he was re-appointed for three years from 16 January 2026 and sits on the parent's board. ${MG.cfo} is chief financial officer. The board has ${MG.directorsListed} directors, four of them independent.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Capital allocation', `Sold textiles and then paper to put all capital into property; paper went to ITC for ₹${n0(C.paperSale.price)} cr against net assets of ₹${n0(C.paperSale.netAssetsMar26)} cr. The cost: net debt rose to ₹${n0(Math.max(...C.debt.net))} cr in December 2025 before the sale, and book value per share has fallen for two years`, 'GREEN'],
      ['Promoter alignment', `${n2(O.promoters)}% holding, unchanged. No pledge disclosed in the annual-report pages we read; the June 2026 exchange filing was not checked`, 'GREEN'],
      ['Board', `${MG.directorsListed} directors: four independent (Ms Preeti Vyas, Mr Sunirmal Talukdar, Mr Pramod Kabra, Ms Sukanya Kripalu), a non-executive promoter chairman, and two executives`, 'GREEN'],
      ['Pay', `The managing director was paid ₹${n2(6.73)} cr in FY26, 108 times the median employee's pay. Modest for a company of this value`, 'GREEN'],
      ['Dealings inside the group', `${fx(GV.relatedParty)}. Grasim has also placed a deposit of ₹${n0(C.debt.grasimDeposit)} cr, repayable in January 2033. The rayon rent of about ₹50 cr a year is mostly an upfront payment spread over 15 years, so it brings in little cash`, 'AMBER'],
      ['Tax and other disputes', `Contingent liabilities of ₹${n0(CT.incomeTax + CT.indirectTax + CT.other)} cr (income tax ₹${n0(CT.incomeTax)} cr), and provisions of ₹${n0(GV.disputedProvisions)} cr against disputed items. Small against equity of ₹${n0(f26.equity)} cr`, 'GREEN'],
      ['One-offs', fx(GV.exceptionalFy26) + '. Exceptional charges have appeared in each of the last two years (₹124 cr in FY25)', 'AMBER'],
      ['Audit', `${MG.auditor}. A text search of the FY26 audit reports found no qualified opinion and no emphasis-of-matter paragraph`, 'GREEN'],
      ['Disclosure', 'Quarterly presentations give bookings, collections, debt, a project-by-project table and the cash still to come from launched projects. Weak spots: no annual bookings guidance; the gain and tax on the paper sale were not published by 30 September; the "surplus" table does not say whether it includes partners\' shares', 'GREEN'],
    ], source: 'FY26 annual report (corporate governance report, notes 12, 29, 32, 35, 38, 40); company presentations and calls' } },
    { callout: '**Verdict: GREEN.** A half-independent board, managers who are not family members, moderate pay, an unqualified audit and detailed quarterly disclosure. The two amber items are the web of agreements with Grasim, a sister company, and the habit of exceptional charges as old businesses are closed. Neither is large. We record no regulatory action or investigation because we found none in the documents we read; that is not the same as a full search.' },
  ],
};

const blk = k => AS.segments.find(s => s.key === k), L = A.sales.length - 1, pc = a => a.map(g => (g > 0 ? '+' : '') + n0(g) + '%').join(' / ');
const ES = ['Motilal Oswal', 'Axis Capital', 'Emkay', 'Systematix PCG', 'Choice Institutional Equities', 'Nomura'].map(BK), e = (s, k, i) => (s.estimates[k] ? n0(s.estimates[k][i]) : '–');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: ₹${n0(F.pat[0])} cr in FY27E because of the paper gain, then ₹${n0(F.pat[1])} cr and ₹${n0(F.pat[2])} cr as Niyaara is handed over`,
  blocks: [
    { p: 'Our profit forecasts do not set the target directly; forecast book value does (see Valuation). They matter because they show what the reported numbers will look like, and because the profit kept each year builds the book value we apply the multiple to. Revenue is a schedule of project completions, so the growth rates below are large and mean little.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Homes revenue booked**', pc(blk('dev').growth), fx(blk('dev')._why)], ['**Gross margin on it**', blk('dev').marginPct.map(g => g + '%').join(' / '), fx(blk('dev')._marginWhy)], ['**Rent**', pc(blk('lease').growth), fx(blk('lease')._why)],
      ['**Staff, marketing and other overheads**', AS.unallocated.map(v => '₹' + n0(v) + ' cr').join(' / '), fx(ASJ._unallocWhy)], ['**Other income**', oi.map(v => '₹' + n0(v) + ' cr').join(' / '), fx(ASJ._otherIncomeWhy)],
      ['**Interest charged to profit**', AS.interest.map(v => '₹' + n0(v) + ' cr').join(' / '), fx(ASJ._interestWhy)], ['**Tax**', TXB.map(t => t.rate + '%').join(' / '), fx(ASJ._taxWhy).replace(' Written by ABREL.ctx.js --sync.', '')], ['**Dividend per share**', F.dps.map(v => '₹' + n1(v)).join(' / '), fx(ASJ._payoutWhy).replace('We assume', 'We assume about')],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before other income', 'ebitda'], ['Other income incl. one-offs and discontinued operations', 'otherIncome'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['  of which paper gain and Q1 paper profit, after tax', '–', n0(OB.paperGain[0] * (1 - OB.gainTaxRate / 100) + OB.paperProfitQ1[0]), '–', '–'], ['EPS (₹)', n1(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹)', n0(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)], ['Return on equity (%)', n1(A.roe[L]), ...F.roe.map(n1)],
    ], source: 'Screener.in (FY26; its other income includes discontinued operations and exceptional items); GAM estimates' } },
    { exhibit: { type: 'table', title: 'Ours against six brokers (₹ crore; book value in ₹ a share)', head: ['', 'Revenue FY27E', 'Revenue FY28E', 'Net profit FY27E', 'Net profit FY28E', 'Book/share FY27E', 'Book/share FY28E'], rows: [
      { hl: true, cells: ['**GAM Research**', ...[F.sales[0], F.sales[1], F.pat[0], F.pat[1], F.bvps[0], F.bvps[1]].map(v => `**${n0(v)}**`)] },
      ...ES.map(s => [`${s.broker} (${shortDate(s.date)})`, e(s, 'revenue', 0), e(s, 'revenue', 1), e(s, 'pat', 0), e(s, 'pat', 1), e(s, 'bvps', 0), e(s, 'bvps', 1)]),
    ], source: 'Broker notes read at source (dates shown); GAM estimates. "–": not given in the note. We found no dated consensus for 30-Sep-2026' } },
    { p: `**Brokers disagree with each other more than with us.** FY28E revenue runs from ₹${n0(BK('Nomura').estimates.revenue[1])} cr (Nomura, which books no Niyaara revenue before FY29) to ₹${n0(BK('Motilal Oswal').estimates.revenue[1])} cr (Motilal Oswal, which books nearly all of phase 1). We book 35% of phase 1 in FY28E and are in the middle. On FY27E, four of the six leave out the paper gain or wrote before the sale closed; Choice and, it appears, Systematix include it, as we do. Our Sep-28E book of ₹${n0(bvSep28)} a share averages FY28E and FY29E, which halves the timing risk; Motilal Oswal's FY28E book is ₹${n0(BK('Motilal Oswal').estimates.bvps[1])}, ours ₹${n0(F.bvps[1])}.` },
    { callout: '**What our model cannot show.** The engine has no way to forecast a developer\'s inventory, customer advances or project cash, so we publish no cash-flow or net-cash forecast from it. It has no line for a one-off gain or for discontinued operations, so the paper gain and the paper profit of Q1 sit inside FY27E "other income" and the tax rate is set to match. It has no line for partners\' share of profit either; history uses profit after that share, and the forecast ignores it (it was a ₹12 cr loss share in FY26).' },
  ],
};

const stRows = ST.slice().sort((a, c) => c.tp - a.tp).map(s => [s.broker, shortDate(s.date), s.rating, `₹${n0(s.tp)}`, chg((s.tp / price - 1) * 100), /n\.d\./.test(s.multiple) ? s.method + ' (details not read)' : `${s.method}: ${fx(s.multiple)}`, /^PDF read/.test(s.verified) ? 'Yes' : 'No']);
const MO = BK('Motilal Oswal'), NO = BK('Nomura'), AX = BK('Axis Capital'), EM = BK('Emkay');
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: all ${ST.length} brokers say buy, median target ₹${n0(medTp)}; we are ${n0((1 - V.tp / medTp) * 100)}% below it`,
  blocks: [
    { p: `${fx(D.street.methodFinding)} We found ${ST.length} targets standing on 30 September 2026: ${nBuy} Buy, ${nHold} Hold, ${nSell} Sell. Six are dated 14 to 17 August, after the Q1FY27 results; Nomura's is from 7 May. The median is ₹${n0(medTp)} and the average ₹${n0(avgTp)}, against a share price of ₹${n0(price)}. HDFC Securities started coverage on 10 March 2026; we could not open its report and it is not in the median.` },
    { exhibit: { type: 'table', title: 'Broker targets standing on 30 September 2026', head: ['Broker', 'Date', 'Rating', 'Target', 'vs price', 'Method', 'Note read at source?'], wide: [5], rows: [...stRows, { hl: true, cells: ['**Median**', '', '', `**₹${n0(medTp)}**`, `**${chg((medTp / price - 1) * 100)}**`, '', ''] }, { hl: true, cells: ['**GAM Research**', '30-Sep-26', `**${X.rating}**`, `**₹${n0(V.tp)}**`, `**${chg(V.upside)}**`, 'P/B on Sep-28E book from the stock\'s own history since April 2025 and peers; NAV as cross-check', ''] }], source: 'Broker notes (PDFs read where marked); ICICI Direct from an aggregator summary. Targets dated after 30-Sep-2026 are left out' } },
    { h: 'Where we agree and where we do not' },
    { bullets: [
      `**Same direction, different road.** Brokers add up the parts; we apply a price-to-book multiple and use the parts as a check. Our target of ₹${n0(V.tp)} is close to the street. Our own sum of the parts is ₹${n0(N.now.navPs)}, far below the brokers' ₹1,750-1,960. This gap is the important one.`,
      `**Why our NAV is lower: the homes.** Motilal Oswal values the homes business at ₹${n0(MO.parts.residentialNav)} cr; Axis Capital at about ₹${n0((AX.parts.ongoing + AX.parts.upcoming + AX.parts.terminal) * SH)} cr, of which ₹${n0(AX.parts.terminal * SH)} cr is a "terminal value" for projects not yet found. We value launched projects, the Worli land and the other pipeline at ₹${n0(N.now.by.launched.v + N.now.by.worli.v + N.now.by.other.v)} cr. We charge overheads and tax, discount at ${N.BASE.r}% and give nothing for projects not yet signed. Brokers discount at about 10.7% (Axis) and several add value for future growth: Nomura a 20% premium, Emkay 23%.`,
      `**Other land.** Systematix adds ₹${LAND.systematix} a share and Nomura ₹${LAND.nomura} for land outside the project pipeline. We add none; our sensitivity table shows the effect of Nomura's figure.`,
      `**The planned office tower.** Nomura gives ₹${NO.parts.worliCommercial} a share and Axis Capital ₹${AX.parts.officesUpcoming} for Worli offices that are not yet approved. We give ₹${n0(N.now.by.office.v / SH)}, discounted for four years of building. Here we are in line.`,
      `**Where the street may be right.** Brokers talk to the company and may know of land deals close to signing. Emkay expects more than ₹15,000 cr of new projects in the rest of FY27. If that happens, a NAV with nothing for future projects, like ours, is too low, and the market's multiple of book is the better guide.`,
    ] },
    { h: 'What the bulls and bears argue' },
    { bullets: [
      `**Bull (Motilal Oswal, 14-Aug):** ${MO.thesis.charAt(0).toLowerCase() + MO.thesis.slice(1)}.`, `**Bull (Emkay, 16-Aug):** ${EM.thesis.charAt(0).toLowerCase() + EM.thesis.slice(1)}.`, `**Bull (Systematix, 14-Aug):** zero net debt after the sale and strong demand for premium homes.`,
      `**Caution (Axis Capital, 14-Aug):** "a slow start to FY27; all eyes on new projects"; it expects flat pre-sales in FY27.`, `**Caution (Nomura, 7-May):** cut its target from ₹2,000 and its premium to NAV from 30% to 20% because few new projects were signed in FY26.`,
      `**Bear (ours; no broker has a Sell):** bookings did not grow in FY26 and fell in Q1FY27; the market has cut the multiple it pays from ${n1(X.byFy.find(r => r[0] === 'FY26')[1])} times forward book in FY26 to ${n1(X.nowFwd)} times now; and our own count of the assets is ₹${n0(N.now.navPs)} a share, only ${n0((N.now.navPs / price - 1) * 100)}% above the price.`,
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
