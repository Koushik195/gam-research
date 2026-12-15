// INDGN report, part 3b: ownership (extends the Part A base), governance scorecard, forecasts (US$ build, below-EBITDA build, vs
// the street). As of 30-Sep-2026.
const X = require('./INDGN.ctx');
const { C, D, F, n0, n1, n2, BUILD, OI, OB, ASJ, UB, YRS, axis, grossEnd, epsCagrFwd } = X;
const SH = C.shareholdingJun26, G = C.governance, LG = C.legal;

const ownership = base => ({ ...base, blocks: [
  { p: `**No promoter.** Indegene is professionally run and widely held: at Mar-26 the largest holders were Nadathur Fareast (21.9%; Nadathur Investments first invested in the 2000s, per the AR's history), Manish Gupta (Chairman and CEO, 8.9%), Rajesh Nair (7.1%) and Dr Sanjay Parikh (executive director, 5.0%). Since listing two private-equity holders have left through block deals: Carlyle's CA Dawn (10.2% at Mar-25, nil by Mar-26) and, after our Mar-26 data, Brighton Park (8.73%, sold at ~₹525 on about 6-Aug-2026, per press). FIIs held ${SH.fiis}% and DIIs ${SH.diis}% at Jun-26; ${n0(SH.shareholders)} shareholders.` },
  { exhibit: { type: 'table', title: 'Largest holders at 31-Mar-2026', head: ['Holder', '% of shares'], rows: C.holdersMar26.map(([h, v]) => [h, v ? `${n1(v)}%` : 'nil (10.2% at Mar-25)']), source: C.holdersSrc } },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Large sales since listing (to 30-Sep-2026)', head: ['Date', 'Trade'], wide: [1], rows: [['13-May-24', `IPO (listing date): offer for sale of ₹${n0(C.ipo.ofsCr)} cr by existing shareholders at ₹${C.ipo.issuePrice}`], ...C.selldowns.map(x => [X.sd(x.date), x.what])], source: 'Exchange notices; press (block-deal reports); Screener.in shareholding' } },
  { callout: '**Supply:** with no promoter, every large holder is a potential seller. Two funds have exited since Dec-2024, each time through block deals that other funds absorbed. The remaining large stakes belong to a long-standing investor (Nadathur, ~22%) and the executives; we know of no plan by either to sell, but the free float is effectively the whole company.' },
] });

const scoreRows = [
  ['Board', G.board, 'GREEN'],
  ['Chair and CEO', 'Manish Gupta is both Chairman and CEO (and a ~9% holder); 7 of 11 directors independent', 'AMBER'],
  ['Ownership and pledges', 'No promoter group; no pledges disclosed; large holders are founders, a long-term investor and funds', 'GREEN'],
  ['Related parties', 'No material related-party dealings found in AR FY26 beyond subsidiaries and executive pay', 'GREEN'],
  ['Regulators and litigation', `${LG[0].status} ${LG[1].status} Income-tax demand ₹43.7 cr (AY2023-24). Self-reported RSU allotment deviation (1,966 shares allotted before the US$43 exercise money arrived) being compounded`, 'AMBER'],
  ['Auditor and disclosure', `${G.auditor}; quarterly fact sheets with client tiers, mix and people metrics`, 'GREEN'],
  ['Capital allocation', 'IPO money used as stated (subsidiary debt, acquisitions); four acquisitions in FY26 for ₹725 cr plus earn-outs; dividend ~13.5% of EPS', 'AMBER'],
];
const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Governance', title: 'Governance: a widely held, professionally run company with an independent-majority board',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Assessment', 'Score'], wide: [1], rows: scoreRows, source: 'AR FY26 (Board\'s report p62, secretarial audit p69-71, notes p204-206); Screener.in' } },
    { exhibit: { type: 'table', title: 'Legal and regulatory items, in the company\'s words', head: ['Item', 'What the filing says', 'Source'], wide: [1], rows: LG.map(l => [l.item, `"${l.wording}"`, `${l.src}, ${l.page} (published ${X.sd(l.published)})`]), source: 'AR FY26. The TCPA claims are allegations in a civil suit; no court has found a violation.' } },
    { callout: '**Verdict: GREEN (as on the cover).** No promoter, no pledges, a Deloitte audit, seven independent directors out of eleven and detailed quarterly disclosure. The ambers are minor: a combined chair and CEO, a procedural share-allotment lapse the company reported and is regularising itself, open tax matters common to Indian IT exporters, and an acquisition pace that has to prove itself.' },
  ],
};

const MO = D.street.estimates['Motilal Oswal'], AX = D.street.estimates['Axis Securities'];
const gap = (a, s) => { const v = Math.round((a / s - 1) * 100); return v === 0 ? '0%' : `${v > 0 ? '+' : '−'}${Math.abs(v)}%`; };
const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} (FY27-29E), in line with or above the street`,
  blocks: [
    { p: `**How we build it.** Revenue in dollars: Q1FY27 US$${UB.q1Fy27UsdM} m, then +${UB.qoqPct.join('% / +')}% QoQ for Q2-Q4 (Q3 lifted by the outcome deal) = US$${n0(BUILD[0].usd)} m in FY27E (+${n1(BUILD[0].usdGrowth)}%, ~12% organic), then +${UB.usdGrowthPct[1]}% and +${UB.usdGrowthPct[2]}%. Rupee ₹${UB.inrPerUsd.q2q4Fy27} for Q2-Q4 FY27, then ₹${UB.inrPerUsd.fy28} and ₹${UB.inrPerUsd.fy29}. EBITDA margin (Screener basis) ${UB.marginQ2Q4Pct.join('% / ')}% in Q2-Q4 FY27 = ${n1(F.ebitdaMargin[0])}% for the year, then ${F.ebitdaMargin.slice(1).map(n1).join('% / ')}%. D&A ₹${F.dep.join(' / ')} cr, other income built on 5% of average gross cash, finance cost ₹${F.interest.join(' / ')} cr (leases and earn-out unwinding), tax ${ASJ.taxRate[0]}%. EPS grows ${n0(epsCagrFwd)}% a year FY26-29E.` },
    { exhibit: { type: 'table', title: 'Revenue and EBITDA build', head: ['', ...YRS], rows: [
      ['US$ revenue (m)', ...BUILD.map(r => n1(r.usd))], ['US$ growth', ...BUILD.map(r => `+${n1(r.usdGrowth)}%`)], ['Rupee per US$ (effective)', ...BUILD.map(r => n2(r.fx))],
      ['Revenue (₹ cr)', ...BUILD.map(r => n0(r.sales))], ['EBITDA margin (Screener basis)', ...BUILD.map(r => `${n1(r.pct)}%`)],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...BUILD.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'GAM estimates; Q1FY27 actuals. INDGN.ctx.js checks that this build equals the model.' } },
    { exhibit: { type: 'table', title: 'Below EBITDA: other income from parts (₹ crore)', head: ['', ...YRS], rows: [
      ['Gross cash at year-end (engine net cash + ₹144 cr leases + earn-outs not yet paid)', ...grossEnd.map(n0)],
      ['Average gross cash (FY27E: Jun-26 ₹1,460 cr to Mar-27E)', ...OI.map(o => n0(o.avg))],
      [`Treasury income (FY27E: Q1 ₹${OB.q1Fy27Interest} cr + 5% for nine months; then 5%)`, ...OI.map(o => n1(o.treas))],
      ['Other small items', ...OI.map(o => n1(o.misc))],
      { hl: true, cells: ['**Other income**', ...F.otherIncome.map(v => `**${n1(v)}**`)] },
      ['Finance cost', ...F.interest.map(v => n1(v))],
    ], source: 'AR FY26 (FY26 treasury income ₹66.3 cr on ~₹1,440 cr of average gross cash, 4.6%); Q1FY27; GAM. Checked against the model in INDGN.ctx.js.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore)', head: ['', ...YRS.map(y => `GAM ${y}`), 'Motilal FY27E', 'Motilal FY28E', ...YRS.map(y => `Axis ${y}`)], rows: [
      ['Revenue', ...F.sales.map(n0), n0(MO.salesCr.FY27E), n0(MO.salesCr.FY28E), ...YRS.map(y => n0(AX.salesCr[y]))],
      ['EBITDA', ...F.ebitda.map(n0), n0(MO.ebitdaCr.FY27E), n0(MO.ebitdaCr.FY28E), '–', '–', '–'],
      ['Net profit', ...F.pat.map(n0), n0(MO.patCr.FY27E), n0(MO.patCr.FY28E), ...YRS.map(y => n0(AX.patCr[y]))],
      { hl: true, cells: ['**EPS (₹)**', ...F.eps.map(v => `**${n2(v)}**`), '–', '–', ...YRS.map(y => n2(axis.eps[y]))] },
      ['GAM vs broker, net profit', '', '', '', gap(F.pat[0], MO.patCr.FY27E), gap(F.pat[1], MO.patCr.FY28E), ...YRS.map((y, i) => gap(F.pat[i], AX.patCr[y]))],
    ], source: 'Motilal Oswal (24-Sep-2026, via press); Axis Securities initiation (23-Sep-2026). Axis gives EBIT, not EBITDA (₹613 / 793 / 987 cr).' } },
    { p: `**Where we differ.** Our revenue sits between Motilal Oswal's (lower) and Axis's (higher, it assumes faster organic growth). Our profit is above both from FY28E because we restore the margin to 19% (Axis keeps EBIT margin near 14%) and earn ~5% on a cash pile that reaches ~₹${n0(grossEnd[2])} cr by Mar-29E. In short, our earnings are not cautious; the gap with the street's targets is entirely the multiple.` },
  ],
};

module.exports = { ownership, governance, forecasts };
