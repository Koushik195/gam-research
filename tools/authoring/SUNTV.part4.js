// Sun TV report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./SUNTV.ctx');
const { C, D, F, A, AS, M, n0, n1, pc, b, SQ, QL, Q1, F26, RP, GOV, ST, yr, price, trailPe, peNow, seg } = X;
const OI = C.otherIncomeFY26, BS = C.balanceMar26, MO = ST.find(s => s.broker === 'Motilal Oswal'), Y = yr('FY26');
const claim = id => GOV.claims.find(c => c.id === id);
const pct = (a, c) => pc((a / c - 1) * 100), QS = Q1.standalone, last = SQ.at(-1), first = SQ[0];
const sum5 = k => A[k].slice(-5).reduce((s, x) => s + (x || 0), 0);

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: profit +17%, almost all of it from cricket; television revenue grew about 1%',
  blocks: [
    { p: `Consolidated revenue was ₹${n0(Q1.revenue)} cr (${pct(Q1.revenue, Q1.revenuePrior)}) and net profit ₹${n0(Q1.pat)} cr (${pct(Q1.pat, Q1.patPrior)}). Cricket income rose from ₹${n0(first.cricketIncome)} cr to ₹${n0(last.cricketIncome)} cr and cricket profit from ₹${n0(first.cricketIncome - first.cricketCosts)} cr to ₹${n0(last.cricketIncome - last.cricketCosts)} cr. In the standalone accounts advertising fell 2.6% to ₹${n1(QS.advertising)} cr and domestic subscription rose 3.3% to ₹${n1(QS.domesticSubscription)} cr; Motilal Oswal put growth excluding the IPL at about 1%. Standalone EBITDA was ₹${n0(QS.ebitda)} cr (₹${n0(QS.ebitdaPrior)} cr). The board declared an interim dividend of ₹5 a share.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue follows the IPL (June quarter) and film releases (Sep-2025)', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }, { name: 'of which cricket', values: SQ.map(q => q.cricketIncome), fmt: 'num' }], labels: 'all', source: 'Screener.in; results filings and press reports of them' },
      { type: 'column', title: 'EBITDA and amortisation: the Sep-2025 quarter carried Coolie', unit: '₹ crore', x: QL, series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }, { name: 'Depreciation and amortisation', values: SQ.map(q => q.dep), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: `**What to expect.** The September 2026 quarter compares with one that had Coolie (revenue ₹${n0(SQ[1].rev)} cr), so reported revenue should fall sharply; that says nothing about the underlying business. ${C.movies.jailer2.split(';')[0]}, so the December quarter should show the reverse. The company gives no guidance and we found no earnings-call transcript. The number to watch each quarter is standalone advertising: it has been between ₹276 cr and ₹292 cr for five quarters.` },
    { p: `**Event at the as-of date.** ${claim('demergerRumour2026').wording} ${claim('demergerRumour2026').status} Our forecasts and target assume no demerger. The price we use (₹${n0(price)}) includes that jump; every broker target in this report was set before it.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed profit, but EBITDA flatters and a quarter of pre-tax profit is treasury income',
  blocks: [
    { p: `Cash from operations over FY22-26 was ₹${n0(sum5('cfo'))} cr against net profit of ₹${n0(sum5('pat'))} cr; the cash flow is before spending on films and programme rights, which sits in capex (₹${n0(sum5('capex'))} cr over the five years). The auditor (${C.profile.auditor}) gave an unmodified opinion on the FY26 consolidated accounts; its key audit matter is the allowance for credit losses on trade receivables. Four points matter when reading the numbers.` },
    { exhibit: { type: 'table', title: 'What to adjust for', head: ['Item', 'FY26 (₹ crore)', 'Why it matters'], wide: [2], rows: [
      ['Amortisation of films and programme rights', n0(F26.amortIntangibles), `A recurring cash cost that EBITDA leaves out (₹${n0(F26.amortIntangiblesFY25)} cr in FY25). Judge the business on profit after amortisation, or on P/E`],
      ['Fair-value gains on mutual funds inside other income', n0(OI.fvGainFvtpl), `${Math.round(OI.fvGainFvtpl / F26.otherIncome * 100)}% of other income is the rise in value of debt funds, not interest received. It moves with bond yields`],
      ['Treasury income in total', n0(OI.treasuryIncomeFY26), `${Math.round(OI.treasuryIncomeFY26 / F26.pbt * 100)}% of profit before tax. Our EPS includes it; our sum of the parts values the cash separately and the operating businesses on EBITDA, so it is not counted twice`],
      ['Exceptional items', n0(Math.abs(F26.exceptional)), 'Impairment of the radio joint venture (₹67.89 cr) and the labour-code charge (₹5.09 cr); ₹55.80 cr in FY25. Screener nets these in other income'],
      ['Directors\' remuneration', n0(F26.directorsPay), `Inside employee cost. ₹${n1(RP.promoterPay.kalanithi)} cr each to the Executive Chairman and his wife: ${RP.promoterPay.pctOfPbtFY26}% of profit before tax`],
      ['Trade receivables', n0(BS.receivables), `${n0(A.debtorDays[b])} days of revenue; ₹${n0(106.44 + 28.38)} cr due from two promoter-controlled distributors`],
    ], source: 'AR FY26 notes 22-28, 31-32 (published 27-Aug-2026); Screener.in' } },
    { p: `**Restatement.** FY25 revenue is ₹${n0(F26.revenueFY25)} cr in the FY26 annual report against ₹4,015 cr first reported, after a radio subsidiary was merged; the difference is small. **Cricket income** appears as ₹${n1(Y.cricketIncome)} cr in the results note and ₹${n1(Y.cricket)} cr in the revenue note; we use the second for revenue and the first, with its stated costs, for profit.` },
    { callout: '**Accounting flag: AMBER.** Nothing suggests the accounts are wrong, and profits turn into cash. But the headline margin is before a large recurring cost, about a sixth of pre-tax profit is fair-value gains that depend on bond markets, and more than half of subscription income now comes through promoter-group distributors without an explanation of what changed.' },
  ],
};

const ownership = base => ({
  ...base, title: 'Ownership: one man holds 75%; the foreign holding has fallen and the domestic holding has risen',
  blocks: [
    { p: `At June 2026 the promoter, Kalanithi Maran, held ${D.ownership.categoriesPct.promoter}.0%, domestic institutions ${D.ownership.categoriesPct.dii}%, foreign investors ${D.ownership.categoriesPct.fii}% and the public ${D.ownership.categoriesPct.pub}%, across ${n0(D.ownership.shareholders)} shareholders. No promoter shares are pledged. He is the only holder above 5%. The promoter cannot raise his stake (75% is the legal ceiling), so a buyback would need him to tender; the share count did not change in FY18-FY26.` },
    ...base.blocks,
    { p: `The shareholding patterns show the percentages only: we have no disclosure of who sold or bought, and we could not retrieve the named institutional holders at June 2026.` },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family-run company that pays its promoters 9% of profit and sells through their distributors',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter and board', GOV.board, 'Family control; three family members are executive directors'],
      ['Promoter pay', `₹${n1(RP.promoterPay.kalanithi)} cr each to Kalanithi Maran and Kavery Kalanithi in FY26 and FY25, mostly ex-gratia/bonus: ₹175 cr, ${RP.promoterPay.pctOfPbtFY26}% of FY26 profit before tax`, 'Negative: very large against profit, and the same in a year when profit fell 15%'],
      ['Related parties: distribution', `Subscription income from promoter-controlled or -influenced distributors ₹${n0(RP.subscriptionViaPromoterEntities.FY26)} cr (FY25 ₹${n0(RP.subscriptionViaPromoterEntities.FY25)} cr); pay-channel charges to them ₹${n0(RP.payChannelChargesToThem.FY26)} cr (₹${n0(RP.payChannelChargesToThem.FY25)} cr). ${RP.terms}`, 'Negative: large, rising and unexplained'],
      ['Related parties: films', RP.movieDistribution, 'Watch'],
      ['Capital allocation', `${GOV.payout} ₹1,185 cr spent on a UK cricket team in July 2025`, 'Mixed: no payout policy; cash keeps building'],
      ['Disclosure', 'One reported segment; cricket income and costs given in a results note; no earnings-call transcripts found; no guidance', 'Below average'],
      ['Politics', GOV.politics, 'A risk we cannot size'],
      ['Audit', `${C.profile.auditor}; unmodified opinion on FY26`, 'Neutral'],
    ], source: 'AR FY26 (pp1-2, 20, 44-46; standalone note 32, pp130-134); Election Commission of India results (4-May-2026)' } },
    { h: 'The 2025 family dispute over the 2003 share allotment' },
    { exhibit: { type: 'table', title: 'What was said, by whom, and when', head: ['Date', 'Source', 'What it says'], wide: [2], rows: [
      ['10-Jun-2025 (reported 20-Jun-2025)', 'Legal notice, as reported by Bar & Bench', claim('notice2025').wording + ' ' + claim('notice2025').status],
      ['20-Jun-2025', 'Company filing with the exchanges, as quoted by Free Press Journal', claim('clarification2025').wording],
      ['11-Aug-2025', 'Company filing, as reported by Bar & Bench and Deccan Herald', claim('withdrawal2025').wording + ' ' + claim('withdrawal2025').status],
      ['To 30-Sep-2026', 'Our search', claim('laterDevelopments').wording],
    ], source: 'Bar & Bench (20-Jun-2025, 12-Aug-2025); Free Press Journal (20-Jun-2025); Deccan Herald (11-Aug-2025); AR FY26' } },
    { p: `**How we treat it.** The notice made allegations; nothing we have read establishes them, and the notices were withdrawn. We do not adjust the share count or the valuation for it. What it does show is that the ownership of 75% of the company was open to challenge from inside the family, and that the settlement terms are not public. That is one reason for the flag below; the pay and the distribution arrangements, which are in the audited accounts, are the main ones.` },
    { exhibit: { type: 'table', title: 'GAM flags', head: ['Flag', 'Colour', 'Why'], wide: [2], rows: [
      ['Governance', '**RED**', 'Promoter pay of 9% of profit; over half of subscription income through promoter-group distributors; a family dispute settled on undisclosed terms; thin disclosure'],
      ['Accounting', '**AMBER**', 'Unmodified audit and good cash conversion, but EBITDA is before film and programme amortisation and other income leans on fair-value gains'],
      ['Predictability', '**AMBER**', 'Subscription is steady; films and cricket make quarters lumpy; the next IPL rights cycle starts in 2028'],
      ['Earnings momentum', '**AMBER**', 'Q1FY27 profit +17% on cricket; advertising −2.6%, television revenue about +1%'],
      ['Competitive position', '**AMBER**', 'Leader in Tamil television, in a shrinking market; a scarce IPL team'],
      ['Valuation', '**GREEN**', `${n1(trailPe)}x trailing earnings with a third of the market value in cash; our sum of the parts is {{dcf.upside|chg}} from the price, though it depends on the value of the IPL team`],
    ], source: 'GAM Research' } },
  ],
};

const eng = (k, i) => `{{F.${k}.${i}|${k === 'eps' ? 'n2' : /Growth|Margin/.test(k) ? 'pct' : 'num'}}}`;
const row = (t, k, lastV) => [t, lastV, eng(k, 0), eng(k, 1), eng(k, 2)];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Forecasts: flat television, a film in FY27E, cricket steady; our FY28E EPS is 6% below Motilal Oswal',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26', ...F.years], rows: [
      ['Broadcasting revenue', n0(Y.tvRev), ...seg('tv').revenue.map(n0)], ['Movies', n0(Y.movies), ...seg('movies').revenue.map(n0)], ['Cricket', n0(Y.cricket), ...seg('cricket').revenue.map(n0)],
      row('Revenue', 'sales', n0(A.sales[b])), row('growth', 'salesGrowth', `${n1(A.salesGrowth[b])}%`), row('EBITDA', 'ebitda', n0(A.ebitda[b])), row('EBITDA margin', 'ebitdaMargin', `${n1(A.ebitdaMargin[b])}%`),
      row('Depreciation and amortisation', 'dep', n0(A.dep[b])), row('Other income', 'otherIncome', `${n0(A.otherIncome[b])} (after ₹73 cr of exceptional charges)`), row('Net profit', 'pat', n0(A.pat[b])),
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, ...[0, 1, 2].map(i => `**${eng('eps', i)}**`)] },
      row('Net cash and investments', 'treasury', n0(X.nc[2026])),
    ], source: 'Screener.in; AR FY26; GAM estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs Motilal Oswal (12-Aug-2026)', head: ['', 'GAM FY27E', 'MOFSL FY27E', 'GAM FY28E', 'MOFSL FY28E', 'GAM FY29E', 'MOFSL FY29E'], rows: [
      ['EBITDA (₹ cr)', ...F.years.flatMap((y, i) => [n0(F.ebitda[i]), n0(MO.ebitda[y])])],
      ['EPS (₹)', ...F.years.flatMap((y, i) => [n1(F.eps[i]), n1(MO.eps[y])])],
      { hl: true, cells: ['**GAM EPS vs MOFSL**', ...F.years.flatMap((y, i) => [`**${pct(F.eps[i], MO.eps[y])}**`, ''])] },
    ], source: 'Motilal Oswal results update (12-Aug-2026), standalone estimates; GAM estimates, consolidated. The other brokers\' estimates were not available to us' } },
    { p: `**How we get there.** (1) Broadcasting revenue about flat (advertising ${pc(AS.businessLines.growth.ad[0])} then ${pc(AS.businessLines.growth.ad[1])} a year, subscription +3-3.5%), with the margin near FY26's ${n1(Y.tvEb / Y.tvRev * 100)}% (${AS.segments.find(s => s.key === 'tv').marginPct.join(' / ')}%). (2) Movies ₹${n0(seg('movies').revenue[0])} cr in FY27E with Jailer 2, then ₹${n0(seg('movies').revenue[1])} cr. (3) Cricket ₹${n0(seg('cricket').revenue[0])} cr in FY27E after the strong Q1, +4% in FY28E and flat in FY29E, the first year of the next IPL rights cycle. (4) Treasury yield ${AS.treasuryYield[0]}% falling to ${AS.treasuryYield[2]}%; tax ${AS.taxRate[0] || AS.taxRate}%; payout ${AS.payout[0]}%. FY27E EPS rises ${Math.round((F.eps[0] / A.eps[b] - 1) * 100)}% because FY26 carried ₹73 cr of exceptional charges and the heavy Coolie amortisation; after that EPS is flat. The shares trade at ${n1(price / F.eps[0])}x FY27E and ${n1(peNow)}x FY28E EPS.` },
    { callout: `**Limits of the model.** The engine uses one depreciation rate, so it spreads film amortisation evenly instead of loading it into release quarters; annual totals are reasonable, quarterly shape is not modelled. The joint venture's small result is left out of forecasts. The model's share count is ${X.n2(X.shares)} crore against 39.41 crore actual, a 0.1% difference.` },
  ],
};
module.exports = { q1, quality, ownership, governance, forecasts };
