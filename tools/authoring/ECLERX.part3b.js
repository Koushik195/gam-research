// ECLERX report, part 3b: ownership (extends the Part A base), governance scorecard, forecasts (US$ build with the hedge
// book, below-EBITDA build, vs the street). As of 30-Sep-2026.
const X = require('./ECLERX.ctx');
const { C, D, F, A, n0, n1, n2, BUILD, QB, OI, OB, UB, YRS, grossEnd, EPSX, b, EM, fx28 } = X;
const SH = D.ownership.jun26, GF = C.governanceFacts;

const ownership = base => ({ ...base, blocks: [
  { p: `**Founder-controlled.** The promoter group held ${SH.promoters}% at Jun-2026; the two founders hold almost identical stakes (PD Mundhra 2,55,89,716 shares and Anjan Malik 2,55,79,106 shares, 27.2% each of the shares in issue; AR FY26). Their share rose from 53.6% (Dec-2023), in our reading because buybacks and the employee trust's purchases reduced the other holders' shares. At Jun-2026 foreign institutions held ${SH.fiis}%, domestic institutions (mostly mutual funds) ${SH.diis}% and the public ${SH.public}%, over ${n0(SH.shareholders)} shareholders. No pledge is reported.` },
  { exhibit: { type: 'table', title: 'Shareholding at 30-Jun-2026', head: ['Holder', '% of shares'], rows: [
    ['Promoters (PD Mundhra, Anjan Malik and group)', `${SH.promoters}%`], ['Foreign institutions', `${SH.fiis}%`], ['Domestic institutions', `${SH.diis}%`], ['Public', `${SH.public}%`], ['Others (incl. employee trust)', `${SH.others}%`], ['Government', `${SH.government}%`],
  ], source: `${D.ownership.src}; AR FY26 (founders' share counts). Named public holders above 1% not compiled (data gaps).` } },
  ...base.blocks,
  { callout: '**What it means:** control is not in question, and the founders have used buybacks rather than selling to return cash, so their stake has crept up. Domestic funds own almost a quarter of the company: their selling after the AI sell-off and the July 2026 rally are part of why the stock is volatile.' },
] });

const scoreRows = [
  ['Board', GF.board, 'GREEN'],
  ['Founders and management', 'Founders own 54.5%; PD Mundhra is an executive director, Anjan Malik non-executive; a professional MD & Group CEO (Kapil Jain) runs the business', 'GREEN'],
  ['Pay', GF.pay + ' The CEO\'s package is large relative to the company (~₹19 cr at FY26 exchange rates, our conversion) and paid through a subsidiary', 'AMBER'],
  ['Related parties', GF.relatedParties, 'GREEN'],
  ['Auditor and disclosure', `${GF.auditor} Quarterly disclosure is detailed (verticals, clients, hedges, headcount, ACV)`, 'GREEN'],
  ['Capital allocation', 'Free cash is returned through buybacks (₹300 cr in FY26 at ₹2,400 post-bonus, 32% above today\'s price); ₹1 dividend; the employee trust buys shares in the market', 'AMBER'],
  ['Disputes and contingencies', GF.contingent + ' ' + GF.whistleblower, 'GREEN'],
  ['Guidance record', 'FY26: top-quartile growth and margin inside 24-28% delivered; Q1FY27 margin below the street', 'GREEN'],
];
const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Governance', title: 'Governance: clean, founder-run, well disclosed; the CEO\'s UK pay and buybacks at high prices are the only marks against it',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Assessment', 'Score'], wide: [1], rows: scoreRows, source: 'AR FY26 (Board\'s report, corporate governance report, remuneration tables, notes 31c); Q1FY27 presentation' } },
    { callout: '**Verdict: GREEN (as on the cover).** An independent chair, six independent directors of nine, a Big Four-network auditor with a clean opinion, related-party dealings in the ordinary course, and unusually detailed quarterly disclosure. We would like a stated payout policy and a pay structure for the CEO that sits in the listed company\'s own accounts, but nothing we read raises a governance concern.' },
  ],
};

const gap = (a, s) => { const v = Math.round((a / s - 1) * 100); return v === 0 ? '0%' : `${v > 0 ? '+' : '−'}${Math.abs(v)}%`; };
const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} (FY27-29E), in line with Emkay`,
  blocks: [
    { p: `**How we build it.** Revenue in dollars: Q1FY27 US$${UB.q1Fy27UsdM} m, then +${UB.qoqPct.join('% / +')}% QoQ for Q2-Q4 = US$${n1(BUILD[0].usd)} m in FY27E (+${n1(BUILD[0].usdGrowth)}%), then +${UB.usdGrowthPct[1]}% and +${UB.usdGrowthPct[2]}%. **Rupee:** eClerx books its hedge results in revenue, so we convert at a realised rate = spot (our house path ₹${UB.spotInrPerUsd.q2q4Fy27} / ${UB.spotInrPerUsd.fy28} / ${UB.spotInrPerUsd.fy29}) less the hedged share times the gap to the hedge rate (hedge book at 30-Jun-2026). That gives ₹${n2(BUILD[0].fx)} for FY27E (Q1 actual ₹${QB[0][2]}), ₹${n2(fx28)} for FY28E and ₹${n2(BUILD[2].fx)} for FY29E: rupee revenue grows ${n1(F.salesGrowth[0])}% in FY27E although dollar revenue grows ${n1(BUILD[0].usdGrowth)}%. **Margin** (operating EBITDA) ${UB.marginQ2Q4Pct.join('% / ')}% in Q2-Q4 FY27 = ${n1(F.ebitdaMargin[0])}% for the year, then ${F.ebitdaMargin.slice(1).map(n1).join('% / ')}%. D&A ₹${F.dep.map(n0).join(' / ')} cr; other income 5% on average treasury, no forex gains; lease interest ₹${F.interest.join(' / ')} cr; tax 25%; ₹1 dividend; no buyback, no acquisition.` },
    { exhibit: { type: 'table', title: 'FY27E quarter by quarter (US$ m, ₹ per US$, ₹ cr)', head: ['', 'US$ revenue', 'Realised ₹/US$', 'Revenue (₹ cr)', 'Operating EBITDA (₹ cr)', 'Margin'], rows: QB.map(([q, u, fx, r, e]) => [q, n1(u), n2(fx), n0(r), n0(e), `${n1(e / r * 100)}%`]), source: 'Q1FY27 actual; GAM. Hedges maturing: Q2 US$56.0 m at ₹89.92, Q3 US$57.6 m at ₹91.66, Q4 US$42.6 m at ₹92.11 (Q1FY27 presentation).' } },
    { exhibit: { type: 'table', title: 'Revenue, EBITDA and EPS build', head: ['', 'FY26', ...YRS], rows: [
      ['US$ revenue (m)', n0(X.UB.fy26UsdM), ...BUILD.map(r => n1(r.usd))], ['US$ growth', `+${C.fy26.usdGrowthPct}%`, ...BUILD.map(r => `+${n1(r.usdGrowth)}%`)], ['Realised ₹ per US$', n2(C.fy26.realisedInrPerUsd), ...BUILD.map(r => n2(r.fx))],
      ['Revenue (₹ cr)', n0(A.sales[b]), ...BUILD.map(r => n0(r.sales))], ['Operating EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, ...BUILD.map(r => `${n1(r.pct)}%`)],
      { hl: true, cells: ['**Operating EBITDA (₹ cr)**', `**${n0(A.ebitda[b])}**`, ...BUILD.map(r => `**${n0(r.ebitda)}**`)] },
      [`Treasury at year-end (engine net cash + ₹${OB.leasesCr} cr leases)`, n0(OB.openingGrossCr), ...grossEnd.map(n0)],
      ['Other income (₹ cr; FY27E = Q1 actual + 5% for nine months)', n0(A.otherIncome[b]), ...F.otherIncome.map(n1)],
      ['Net profit (₹ cr)', n0(A.pat[b]), ...F.pat.map(n0)],
      { hl: true, cells: ['**EPS (₹)**', `**${n2(A.eps[b])}**`, ...F.eps.map(v => `**${n2(v)}**`)] },
      ['of which treasury income after tax (₹ per share)', '', ...EPSX.map(e => n2(e.oi))],
    ], source: 'GAM estimates; FY26 and Q1FY27 actuals. ECLERX.ctx.js checks that this build equals the model.' } },
    { exhibit: { type: 'table', title: 'GAM vs Emkay (7-Aug-2026; ₹ crore)', head: ['', 'GAM FY27E', 'Emkay FY27E', 'GAM FY28E', 'Emkay FY28E', 'GAM FY29E', 'Emkay FY29E'], rows: [
      ['US$ revenue (m)', n1(BUILD[0].usd), EM.usdM.FY27E, n1(BUILD[1].usd), EM.usdM.FY28E, n1(BUILD[2].usd), EM.usdM.FY29E],
      ['Revenue', n0(F.sales[0]), n0(EM.salesCr.FY27E), n0(F.sales[1]), n0(EM.salesCr.FY28E), n0(F.sales[2]), n0(EM.salesCr.FY29E)],
      ['EBITDA', n0(F.ebitda[0]), n0(EM.ebitdaCr.FY27E), n0(F.ebitda[1]), n0(EM.ebitdaCr.FY28E), n0(F.ebitda[2]), n0(EM.ebitdaCr.FY29E)],
      ['Net profit', n0(F.pat[0]), n0(EM.patCr.FY27E), n0(F.pat[1]), n0(EM.patCr.FY28E), n0(F.pat[2]), n0(EM.patCr.FY29E)],
      { hl: true, cells: ['**EPS (₹)**', `**${n2(F.eps[0])}**`, n1(EM.eps.FY27E), `**${n2(F.eps[1])}**`, n1(EM.eps.FY28E), `**${n2(F.eps[2])}**`, n1(EM.eps.FY29E)] },
      ['GAM vs Emkay, net profit', gap(F.pat[0], EM.patCr.FY27E), '', gap(F.pat[1], EM.patCr.FY28E), '', gap(F.pat[2], EM.patCr.FY29E), ''],
    ], source: 'Emkay Global Q1FY27 result update (7-Aug-2026). Emkay\'s EPS uses ~97 mn diluted shares; ours uses 94.0 mn (Screener basis), so compare net profit.' } },
    { p: `**Where we differ.** Our dollar growth is lower than Emkay's (${n1(BUILD[1].usdGrowth)}% vs 14% in FY28E) and our margin lower, but our realised rupee rate is higher once old hedges run off and we assume Emkay's buybacks do not happen, which leaves more cash earning interest. Net profit lands within a few percent of Emkay's. The gap between our target and the street is the multiple, not earnings (valuation chapter).` },
  ],
};

module.exports = { ownership, governance, forecasts };
