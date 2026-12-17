// LATENTVIEW report, part 3b: ownership (extends the Part A base), governance scorecard, forecasts (US$ build, below-EBITDA
// build, EPS with and without treasury income, vs the street). As of 30-Sep-2026.
const X = require('./LATENTVIEW.ctx');
const { C, D, F, A, n0, n1, n2, BUILD, OI, OB, ASJ, UB, YRS, grossEnd, EPSX, DP, b } = X;
const SH = C.shareholdingJun26, MG = C.management, PRM = C.promoters;

const ownership = base => ({ ...base, blocks: [
  { p: `**Founder-controlled.** The two founders hold ${n1(PRM.totalPctMar26)}%: ${PRM.holders.map(h => `${h[0]} ${n1(h[1])}%`).join(' and ')} (Mar-26). Their share counts did not change in FY25 or FY26; the percentage slips a little each year only because employee options are exercised. No shares are pledged. At Jun-26 foreign institutions held ${SH.fiis}%, mutual funds ${SH.mutualFunds}%, other domestic institutions ${SH.otherDomesticInstitutions}% and the public ${SH.public}%, spread over ${n0(SH.shareholders)} shareholders. For a company of this market value, institutional ownership (under 6%) is very low: this is a stock owned by its founders and by retail investors, many of whom came in around the 2021 IPO.` },
  { exhibit: { type: 'table', title: 'Shareholding at 30-Jun-2026', head: ['Holder', '% of shares'], rows: [
    ...PRM.holders.map(h => [h[0], `${n1(h[1])}% (Mar-26)`]),
    ['Promoters in total', `${n1(SH.promoters)}%`], ['Foreign institutions', `${SH.fiis}%`], ['Mutual funds', `${SH.mutualFunds}%`], ['Other domestic institutions', `${SH.otherDomesticInstitutions}%`], ['Public and others', `${SH.public}%`],
  ], source: `${PRM.src}; ${SH.src}. Named public holders above 1% were not available to us in a readable form (see data gaps).` } },
  ...base.blocks,
  { callout: '**What it means:** control is not in question and there is no pledge risk. The low institutional holding cuts both ways: there is little forced selling left from funds, but also few natural buyers until growth is visible again, and the founders (one of them the executive Chairperson) decide alone what happens to ₹1,393 cr of treasury.' },
] });

const scoreRows = [
  ['Board', MG.board, 'AMBER'],
  ['Chair and CEO', `Roles are separate: the founder is executive Chairperson; ${MG.ceo}`, 'AMBER'],
  ['Ownership and pledges', `Promoters ${n1(PRM.totalPctMar26)}%, unchanged share counts, no pledge`, 'GREEN'],
  ['Pay', MG.pay, 'GREEN'],
  ['Related parties', 'We did not extract the related-party note of AR FY26 (a data gap); the secretarial and audit reports we read raise nothing on it', 'Not scored'],
  ['Auditor and disclosure', `${MG.auditor} Quarterly presentations give client bands, concentration and people metrics; vertical revenue is shown only as charts`, 'AMBER'],
  ['Acquisition dispute', `The sellers of Decision Point claim ₹${n1(DP.dispute.claimCr)} cr for the last 20% against ₹${n1(DP.dispute.recognisedCr)} cr provided; unresolved in our sources`, 'AMBER'],
  ['Capital allocation', 'IPO money used as stated. No dividend or buyback since listing; treasury ₹1,393 cr with no stated policy; first acquisition still being absorbed and a second being sought', 'AMBER'],
  ['Guidance record', 'FY26 guidance met (19-20% growth, 23-24% margin). Q1FY27: a 1.5-2% fall was flagged, the result was −3.5%; FY27 margin guidance was stated two ways on the same call', 'AMBER'],
];
const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Governance', title: 'Governance: clean ownership and audit; an open acquisition dispute, a thinner board and idle cash keep it at AMBER',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Assessment', 'Score'], wide: [1], rows: scoreRows, source: 'AR FY26 (Board\'s report, corporate governance report, auditor\'s report, notes 10 and 30); Q1FY27 presentation and call; press (CEO appointment)' } },
    { exhibit: { type: 'table', title: 'The Decision Point dispute, in the filing\'s words', head: ['Who', 'What the filing says', 'Source'], wide: [1], rows: [
      ['Company (note 30b)', `"${DP.dispute.wording}"`, `${DP.dispute.src} (published ${X.sd(DP.dispute.published)})`],
      ['Auditor', DP.dispute.auditor, `AR FY26, auditor's report, ${DP.dispute.page.split(',')[0]}`],
    ], source: 'AR FY26. The disagreement is over how the share purchase agreement sets the price; neither side\'s reading has been tested. We found no later update dated on or before 30-Sep-2026.' } },
    { callout: '**Verdict: AMBER (as on the cover).** The basics are sound: founders who have not sold a share since the IPO, no pledges, a Price Waterhouse audit with a clean opinion, modest promoter pay. Three things hold it back from green. The Decision Point sellers dispute the final price and the gap is ₹150 cr. Two independent directors left at the end of their first terms in mid-2026, leaving four independents beside two promoter-executives. And ₹1,393 cr sits in treasury with no payout policy, at the discretion of a 65% holder.' },
  ],
};

const PL = D.street.estimates['Prabhudas Lilladher'], ID = D.street.estimates['ICICI Direct'];
const gap = (a, s) => { const v = Math.round((a / s - 1) * 100); return v === 0 ? '0%' : `${v > 0 ? '+' : '−'}${Math.abs(v)}%`; };
const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} (FY27-29E), below the street for FY27-28E`,
  blocks: [
    { p: `**How we build it.** Revenue in dollars: Q1FY27 US$${UB.q1Fy27UsdM} m, then +${UB.qoqPct.join('% / +')}% QoQ for Q2-Q4 = US$${n1(BUILD[0].usd)} m in FY27E (+${n1(BUILD[0].usdGrowth)}%, against the company's 12% target), then +${UB.usdGrowthPct[1]}% and +${UB.usdGrowthPct[2]}%. Rupee ₹${UB.inrPerUsd.q2q4Fy27} for Q2-Q4 FY27, then ₹${UB.inrPerUsd.fy28} and ₹${UB.inrPerUsd.fy29} (the path used in all our IT reports). EBITDA margin (Screener basis) ${UB.marginQ2Q4Pct.join('% / ')}% in Q2-Q4 FY27 = ${n1(F.ebitdaMargin[0])}% for the year, then ${F.ebitdaMargin.slice(1).map(n1).join('% / ')}%. D&A ₹${F.dep.map(n0).join(' / ')} cr; other income is 5% on average treasury with no forex gains; finance cost ₹${F.interest.join(' / ')} cr; tax ${ASJ.taxRate.join('% / ')}%; no dividend. We assume the last 20% of Decision Point is bought in FY27 for the ₹${n1(DP.dispute.recognisedCr)} cr provided, so forecasts carry no minority, and no new acquisition.` },
    { exhibit: { type: 'table', title: 'Revenue and EBITDA build', head: ['', 'FY26', ...YRS], rows: [
      ['US$ revenue (m)', n1(UB.fy26UsdM), ...BUILD.map(r => n1(r.usd))], ['US$ growth', `+${C.fy26.usdGrowthPct}%`, ...BUILD.map(r => `+${n1(r.usdGrowth)}%`)], ['Rupee per US$ (effective)', n2(A.sales[b] * 10 / UB.fy26UsdM), ...BUILD.map(r => n2(r.fx))],
      ['Revenue (₹ cr)', n0(A.sales[b]), ...BUILD.map(r => n0(r.sales))], ['EBITDA margin (Screener basis)', `${n1(A.ebitdaMargin[b])}%`, ...BUILD.map(r => `${n1(r.pct)}%`)],
      { hl: true, cells: ['**EBITDA (₹ cr)**', `**${n0(A.ebitda[b])}**`, ...BUILD.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'GAM estimates; FY26 and Q1FY27 actuals. LATENTVIEW.ctx.js checks that this build equals the model.' } },
    { exhibit: { type: 'table', title: 'Below EBITDA: other income from parts, and EPS with and without it', head: ['', ...YRS], rows: [
      ['Treasury at year-end (engine net cash + ₹33 cr leases), ₹ cr', ...grossEnd.map(n0)],
      [`Average treasury (FY27E: from ₹${n0(OB.openingGrossCr)} cr after the Healtheon payment), ₹ cr`, ...OI.map(o => n0(o.avg))],
      { hl: true, cells: [`**Other income, ₹ cr** (FY27E: Q1 ₹${OB.q1Fy27Cr} cr + 5% for nine months; then 5%)`, ...F.otherIncome.map(v => `**${n1(v)}**`)] },
      ['Finance cost, ₹ cr', ...F.interest.map(v => n1(v))],
      ['Net profit (owners), ₹ cr', ...F.pat.map(n0)],
      { hl: true, cells: ['**EPS (₹)**', ...F.eps.map(v => `**${n2(v)}**`)] },
      ['of which other income after tax (₹ per share)', ...EPSX.map(e => n2(e.oi))],
      ['EPS from the business alone (₹)', ...EPSX.map(e => n2(e.ex))],
      ['Other income as % of EPS', ...EPSX.map(e => `${n0(e.share)}%`)],
    ], source: `AR FY26 note 17 (FY26 treasury income ₹65.2 cr on ~₹1,272 cr of average treasury, 5.1%; plus ₹10.1 cr forex gain); Q1FY27; GAM. Checked against the model in LATENTVIEW.ctx.js. FY26 for comparison: EPS ₹${n2(A.eps[b])}, of which other income after tax ₹${n2(X.oi26)}.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore)', head: ['', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E', 'PL FY27E', 'PL FY28E', 'ICICI Direct FY27E', 'ICICI Direct FY28E'], rows: [
      ['Revenue', ...F.sales.map(n0), n0(PL.salesCr.FY27E), n0(PL.salesCr.FY28E), n0(ID.salesCr.FY27E), n0(ID.salesCr.FY28E)],
      ['EBITDA', ...F.ebitda.map(n0), n0(PL.ebitdaCr.FY27E), n0(PL.ebitdaCr.FY28E), n0(ID.ebitdaCr.FY27E), n0(ID.ebitdaCr.FY28E)],
      ['Net profit', ...F.pat.map(n0), n0(PL.patCr.FY27E), n0(PL.patCr.FY28E), n0(ID.patCr.FY27E), n0(ID.patCr.FY28E)],
      { hl: true, cells: ['**EPS (₹)**', ...F.eps.map(v => `**${n2(v)}**`), n1(PL.eps.FY27E), n1(PL.eps.FY28E), n1(ID.eps.FY27E), n1(ID.eps.FY28E)] },
      ['GAM vs broker, EPS', '', '', '', gap(F.eps[0], PL.eps.FY27E), gap(F.eps[1], PL.eps.FY28E), gap(F.eps[0], ID.eps.FY27E), gap(F.eps[1], ID.eps.FY28E)],
    ], source: 'Prabhudas Lilladher (PL) and ICICI Direct, both 3-Aug-2026. PL\'s EBITDA and profit are on its adjusted basis; ICICI Direct\'s EPS divides profit before minorities by its own share count.' } },
    { p: `**Where we differ.** Our FY27E revenue is close to PL's and above ICICI Direct's only because our rupee path (₹${UB.inrPerUsd.q2q4Fy27} for the rest of FY27) is weaker than their numbers imply (our inference from their revenue and growth figures); in dollars we are the lowest (+${n1(BUILD[0].usdGrowth)}% against PL's +${PL.usdGrowthPct.FY27E}%). Our FY28E EPS is ${gap(F.eps[1], PL.eps.FY28E)} against PL and ${gap(F.eps[1], ID.eps.FY28E)} against ICICI Direct: lower US$ growth (+${UB.usdGrowthPct[1]}% against PL's +${PL.usdGrowthPct.FY28E}%), a margin at the bottom of the 21-22% range, and no forex gains in other income. So our earnings are not the generous part of this report; the multiple is where our rule and the street part ways (next chapters).` },
  ],
};

module.exports = { ownership, governance, forecasts };
