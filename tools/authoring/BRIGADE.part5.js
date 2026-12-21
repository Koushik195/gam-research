// Brigade Enterprises report, part B-5: ownership, governance, forecasts against the street, street view.
const X = require('./BRIGADE.ctx');
const { C, D, AS, A, F, n0, n1, n2, pc1, fx, price, b, ST, medTp, PL, BK, TXB, shortDate, bvSep28, NAV, MULT, up, NAVS, hotel15, sh, N } = X;
const O = D.ownership, MG = C.management, S = D.street, f26 = C.fy26, q1 = C.q1fy27, IC = BK('ICICI'), GJ = BK('Geojit');
const seg = k => AS.segments.find(s => s.key === k), g3 = a => a.map(g => `${g > 0 ? '+' : ''}${g}%`).join(' / '), m3 = a => a.map(g => `${g}%`).join(' / '), c3 = a => a.map(v => `₹${n0(v)} cr`).join(' / ');
const Y = ['FY27E', 'FY28E', 'FY29E'], Y2 = Y.slice(0, 2), vs = (k, e) => Y2.map((y, i) => pc1((F[k][i] / e[y] - 1) * 100)).join(' / ');
const payPct = MG.payTotalCr / f26.patOwners * 100;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Brigade Enterprises, June 2026', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.promotersJun26.slice(0, 5).map(([n, p]) => [n, `${n2(p)}%`, 'Promoter group']), { hl: true, cells: ['**Promoter and promoter group**', `**${n2(O.jun26.promoters)}%**`, `${n2(O.jun24.promoters)}% at June 2024, before the share sale to institutions`] },
    ['Domestic institutions', `${n2(O.jun26.dii)}%`, `Mutual funds ${n1(O.jun26.mutualFunds)}%. Largest: ${O.institutionsJun26.filter(([n]) => !/foreign/.test(n)).slice(0, 4).map(([n, p]) => `${n} ${n1(p)}%`).join(', ')}`],
    ['Foreign institutions', `${n2(O.jun26.fii)}%`, `${n2(O.mar26.fii)}% at March 2026`], ['Public', `${n2(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders`],
  ], source: 'BSE shareholding pattern for June 2026 via Screener.in; Trendlyne for named holders; Prabhudas Lilladher (17-Aug-2026) for the mutual-fund share' } },
  { p: `**Family control without a majority.** The founding family holds ${n1(O.jun26.promoters)}%. ${fx(O.promoterMove)} Domestic funds own ${n1(O.jun26.dii)}%, mostly small-cap and mid-cap schemes, and foreign funds ${n1(O.jun26.fii)}%, down about a point in the June quarter.` },
  { callout: '**So what:** with 59% of the shares outside the family, outside holders have real votes here, which is unusual for an Indian developer. The stock is held mainly by domestic small-cap funds, so flows in and out of those funds will move the price.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a family firm with a balanced board and three finance chiefs in two years',
  blocks: [
    { p: `${MG.chair.split(' (')[0]}, the founder, is executive chairman. ${MG.md.split(' (')[0]} is managing director and ${MG.jmd.split(' (')[0]} is joint managing director and also runs the listed hotel company; both are promoters. Three more executive directors and six independent directors complete a board of ${MG.boardSize}. The six executive directors were paid ₹${n1(MG.payTotalCr)} cr in FY26, ${n1(payPct)}% of profit for owners; the chairman received ₹${n1(MG.payLakh['M.R. Jaishankar'] / 100)} cr.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board', `${MG.independent.length} independent directors of ${MG.boardSize}; the chairman is the founder and an executive. Three of the six executives are from the promoter family`, 'AMBER'],
      ['Audit', `${f26.auditor}. Opinion not modified for FY26; two matters drawn to attention (₹8.6 cr of deposits under litigation; the hotel company's property tax dispute)`, 'GREEN'],
      ['Promoter shares', `${n1(O.jun26.promoters)}% held; no pledge (Prabhudas Lilladher shows nil). The stake fell only through new shares issued in 2024`, 'GREEN'],
      ['Finance leadership', 'Three chief financial officers in two years: one from April 2024 to October 2025, an executive director in the interim, and Yogesh Patel from February 2026', 'AMBER'],
      ['Pay', `Executive directors ₹${n1(MG.payTotalCr)} cr, ${n1(payPct)}% of profit for owners`, 'AMBER'],
      ['Treatment of outside shareholders', 'Shares sold to institutions in 2024 at ₹1,150 (before the bonus), about 7 times book: good for existing holders. Hotel business listed by issuing new shares, with no sale by Brigade. 1:3 bonus in June 2026', 'GREEN'],
      ['Regulatory matters', `Management says the environmental clearance for one Chennai project was revoked by the state authority and the matter is before the High Court; buyers were refunded. ${fx(C.claims[1].wording)}`, 'AMBER'],
      ['Disclosure and guidance', 'A cash-flow statement and project-by-project stock every quarter, better than most peers. But launch guidance has been missed two years running', 'AMBER'],
    ], source: 'Annual report FY26 (corporate governance report pp.245-250; note 38; auditor\'s report); Q1FY27 call; Prabhudas Lilladher (17-Aug-2026)' } },
    { callout: '**Verdict: AMBER.** We found nothing that suggests outside shareholders have been treated badly: no pledge, a clean audit, equity raised at high prices. The amber is for concentration of the top three jobs in one family, turnover in the finance chief\'s seat, and guidance that has not been kept. None of these changes our valuation.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: profit for owners of ₹{{F.pat.0|num}} cr, ₹{{F.pat.1|num}} cr and ₹{{F.pat.2|num}} cr in FY27-29E',
  blocks: [
    { p: `We forecast the three segments the company reports and deduct corporate costs. Profit feeds our target through book value: Sep-28E book of ₹${n0(bvSep28)} a share is March 2026 book of ₹${n0(A.bvps[b])} plus two and a half years of profit kept after a 10% payout.` },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Homes: revenue growth**', g3(seg('re').growth), fx(seg('re')._why)], ['**Homes: segment margin**', m3(seg('re').marginPct), fx(seg('re')._marginWhy)],
      ['**Leasing: revenue growth**', g3(seg('lease').growth), fx(seg('lease')._why)], ['**Leasing: segment margin**', m3(seg('lease').marginPct), fx(seg('lease')._marginWhy)],
      ['**Hotels: revenue growth**', g3(seg('hosp').growth), fx(seg('hosp')._why)], ['**Hotels: segment margin**', m3(seg('hosp').marginPct), fx(seg('hosp')._marginWhy)],
      ['**Corporate costs**', c3(AS.unallocated), fx(AS._unallocWhy)], ['**Other income**', c3(AS.otherIncome), fx(AS._otherIncomeWhy)], ['**Interest**', c3(AS.interest), fx(AS._interestWhy)], ['**Capital spending**', c3(AS.capex), fx(AS._capexWhy)], ['**Dividend payout**', `${AS.payout[0]}%`, fx(AS._payoutWhy)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', ...Y], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before other income', 'ebitda'], ['Other income', 'otherIncome'], ['Interest', 'interest'], ['Depreciation', 'dep'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][b]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Profit for owners**', `**${n0(A.pat[b])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[b]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹)', n0(A.bvps[b]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)], ['Return on equity', `${n1(A.roe[b])}%`, ...F.roe.map(v => `${n1(v)}%`)],
    ], source: 'Screener.in (consolidated, profit restated to owners\' share); GAM estimates' } },
    { h: 'From pre-tax profit to profit for owners' },
    { exhibit: { type: 'table', title: 'Tax and outside shareholders (₹ crore)', head: ['', ...Y], rows: [
      ['Profit before tax', ...TXB.map(t => n0(t.pbt))], ['Tax', ...TXB.map((t, i) => `${n0(t.tax)} (${X.TB.taxPct[i]}%)`)], ['Profit of outside shareholders (GIC in two office companies; 26% of the hotel company)', ...TXB.map(t => n0(t.mi))],
      { hl: true, cells: ['**Profit for owners**', ...TXB.map(t => `**${n0(t.owners)}**`)] }, ['Tax plus outside shareholders, % of pre-tax profit: the rate entered in the model', ...TXB.map(t => `${n1(t.rate)}%`)],
    ], source: 'GAM estimates. The model has no line for outside shareholders, so the two are entered as one rate' } },
    { exhibit: { type: 'table', title: 'Our numbers against three brokers (FY27E / FY28E)', head: ['', 'GAM', 'Prabhudas Lilladher', 'ICICI Direct', 'Geojit', 'GAM vs PL'], rows: [
      ['Revenue (₹ cr)', F.sales.slice(0, 2).map(n0).join(' / '), ...[PL, IC, GJ].map(k => Y2.map(y => n0(k.est.revenue[y])).join(' / ')), vs('sales', PL.est.revenue)],
      ['EBITDA (₹ cr)', F.ebitda.slice(0, 2).map(n0).join(' / '), ...[PL, IC, GJ].map(k => Y2.map(y => n0(k.est.ebitda[y])).join(' / ')), vs('ebitda', PL.est.ebitda)],
      { hl: true, cells: ['**Profit for owners (₹ cr)**', `**${F.pat.slice(0, 2).map(n0).join(' / ')}**`, ...[PL, IC, GJ].map(k => Y2.map(y => n0(k.est.pat[y])).join(' / ')), vs('pat', PL.est.pat)] },
      ['Book value per share (₹)', F.bvps.slice(0, 2).map(n0).join(' / '), Y2.map(y => n0(PL.est.bvps[y])).join(' / '), 'n.a.', 'n.a.', vs('bvps', PL.est.bvps)],
    ], source: `GAM estimates; Prabhudas Lilladher (${shortDate(PL.date)}, full note); ICICI Direct (${shortDate(IC.date)}) and Geojit (${shortDate(GJ.date)}) from published summaries. ${S.aggregator || 'We found no consensus table dated on or before 30-Sep-2026'}` } },
    { p: `**Where we differ.** Our FY27 and FY28 profit is within ${n0(Math.max(...Y2.map((y, i) => Math.abs(F.pat[i] / PL.est.pat[y] - 1) * 100)) + 0.5)}% of Prabhudas Lilladher (ICICI Direct is ${n0((F.pat[1] / IC.est.pat.FY28E - 1) * 100)}% below us for FY28), and our book value is within 1% of the one broker that publishes it. Geojit is well above everyone for FY28 (₹${n0(GJ.est.pat.FY28E)} cr) on a faster margin recovery. Our FY27 figure includes a one-time gain of ₹43 cr booked in the first quarter. The range between brokers on revenue is wide (₹${n0(PL.est.revenue.FY27E)}-${n0(GJ.est.revenue.FY27E)} cr for FY27) because revenue depends on which projects are handed over in the year.` },
    { callout: '**What our model cannot show.** The engine cannot forecast a developer\'s stock of homes, customer advances or project debt. We have switched its working-capital line off, so we publish no cash-flow, net-debt or DCF figure from it. It has no line for the profit of outside shareholders, which we enter with tax, and it depreciates new buildings from the year the money is spent.' },
  ],
};

const street = {
  id: 'street', nav: 'What the street thinks', kicker: 'Street view', title: `What the street thinks: five notes, all on net asset value, median target ₹${n0(medTp)}`,
  blocks: [
    { p: fx(S.method) },
    { exhibit: { type: 'table', title: 'Broker targets after the June 2026 quarter', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Upside then', 'How the target is built'], wide: [5], rows: [
      ...ST.map(s => [s.broker, shortDate(s.date), s.rating, n0(s.tp), pc1((s.tp / s.cmp - 1) * 100), fx(s.multiple)]),
      { hl: true, cells: ['**Median**', '', '', `**${n0(medTp)}**`, `**${pc1(up(medTp))}** on the 30-Sep price`, 'GAM target: {{dcf.tp|inr}}'] },
    ], source: `Broker notes as listed in the sources (Prabhudas Lilladher read in full; the others from published summaries). ${fx(S.historyNote)}` } },
    { p: `**Where we agree and where we do not.** We agree with the street on the facts: steady rent, good prices, late launches. We differ on the last step of the valuation. Prabhudas Lilladher adds 20% to its NAV and Geojit takes 10% off; we did not find the reasoning for either figure in what we read. Our own NAV, with the hotels at market value less 20% and no premium, is ₹${n0(NAV.navPs)} a share, below every broker target. With a 20% premium it is ₹${n0(NAVS.prem20.navPs)}; with the hotels at 15 times EBITDA as Motilal Oswal has them, ₹${n0(NAVS.h15.navPs)}.` },
    { p: `**Why our target is above the median.** Our rule looks at what the market has actually paid for a rupee of Brigade's forward book since April 2021 (${n2(X.HPB.med)} times), and that history includes two years before the 2024 share sale made the book thicker. The brokers' NAVs do not have that problem. We show the effect of removing it in the valuation section: it takes our target to about ₹${n0(X.SENSV[0].t)}, below the street.` },
    { callout: `**So what:** the street says BUY with a median of ₹${n0(medTp)}, ${pc1(up(medTp))} above the 30 September price. All five targets were set when the stock was at ₹592-627; it closed at ₹${n2(price)} on 30 September.` },
  ],
};
module.exports = { ownership, governance, forecasts, street };
