// Aegis Logistics report, part 3: liquids, LPG terminals, LPG distribution (the war windfall), AVTL and minorities,
// ammonia and the capex pipeline, moat.
const X = require('./AEGISLOG.ctx');
const { C, D, F, AS, GB, SA, SQ, yr, n0, n1, pc, MI, patPreMi, AV, avPerSh, gasBld } = X;
const A26 = yr('FY26'), A25 = yr('FY25');
const pre = SQ.filter(q => ['Q1FY26', 'Q2FY26', 'Q3FY26'].includes(q.q)), preM = Math.round(pre.reduce((s, q) => s + q.gasEbitda - q.logistics / 10, 0) / pre.reduce((s, q) => s + q.distribution, 0) * 1e4);

const liquids = {
  id: 'liquids', nav: 'Liquid terminals', kicker: 'Segment', title: 'Liquid terminals: a 74%-margin storage business that grows with tanks',
  blocks: [
    { p: `Liquid revenue was ₹${n0(A25.liqRev)} cr in FY25 and ₹${n0(A26.liqRev)} cr in FY26 (FY25 had take-or-pay income; FY26 was "all normalised operations"); EBITDA fell 5% to ₹${A26.liqEbitda} cr. Q1FY27 revenue was ₹${SQ[8].liqRev} cr (+24%) and EBITDA ₹${SQ[8].liqEbitda} cr (+28%), the fifth quarter of growth, as the 75,000 KL added at Mangalore filled. Capacity additions under way: Mumbai 64,000 KL (H1FY27), JNPA ~100,000 KL (Q3FY27) of a 318,100 KL plan, Kandla CRL-4 94,148 KL and Kochi 49,577 KL (FY28), and land for more at Mangalore and Haldia. We forecast revenue of ₹{{F.seg.liq.revenue.0|num}} / ₹{{F.seg.liq.revenue.1|num}} / ₹{{F.seg.liq.revenue.2|num}} cr at a 74% margin.` },
    { pair: [
      { type: 'column', title: 'Liquid EBITDA by quarter: ₹136 cr in Q1FY27', unit: 'Liquid EBITDA (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA', values: SQ.map(q => q.liqEbitda), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q4FY25 includes take-or-pay income)' },
      { type: 'column', title: 'Liquid EBITDA: ₹396 cr (FY24) to ₹{{F.seg.liq.adjEbitda.2|num}} cr (FY29E)', unit: '₹ crore', x: [...SA.map(a => a.fy), ...F.years], series: [{ name: 'EBITDA', values: [...SA.map(a => a.liqEbitda), ...F.seg.liq.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates' },
    ] },
  ],
};

const lpg = {
  id: 'lpg', nav: 'LPG terminals & distribution', kicker: 'Segment', title: `LPG: terminals earn ~₹1,000 a tonne; distribution earned ~₹${n0(Math.round(preM / 100) * 100)} a tonne before the war and ~₹17,000 during it`,
  blocks: [
    { p: `Gas EBITDA rose from ₹${A25.gasEbitda} cr (FY25) to ₹${n0(A26.gasEbitda)} cr (FY26) and ₹${SQ[8].gasEbitda} cr in Q1FY27 alone. Management's own method splits it: throughput earns ~₹1,000 a tonne, sourcing very little, and the rest divided by distribution tonnes is the distribution margin. On that method the margin was ~₹${n0(Math.round(A25.distMargin / 100) * 100)}/t in FY25 and ~₹${n0(Math.round(preM / 100) * 100)}/t in Q1-Q3FY26, then ~₹${n0(Math.round(SQ[7].distMargin / 100) * 100)}/t in Q4FY26 and ~₹${n0(Math.round(SQ[8].distMargin / 100) * 100)}/t in Q1FY27, when the war cut India's LPG supply 15-20% and Aegis, with its own sourcing, tanks and network, could still deliver. Volumes rose too: distribution ${SQ[8].distribution}k t in Q1FY27 (+91%).` },
    { pair: [
      { type: 'column', title: 'Distribution margin per tonne: the war quarters stand out', unit: '₹ per tonne (management method)', x: SQ.map(q => q.q), series: [{ name: '₹/t', values: SQ.map(q => q.distMargin), fmt: 'num' }], labels: 'all', source: 'GAM calculation from company presentations: (gas EBITDA − throughput × ₹1,000) ÷ distribution tonnes' },
      { type: 'column', title: 'Gas EBITDA by quarter: ₹591 cr in Q1FY27', unit: 'Gas EBITDA (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA', values: SQ.map(q => q.gasEbitda), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { p: 'Management says the old ~₹4,000 margin "is history" and that ~₹7,000 a tonne is sustainable: when the crisis ends, freight savings from bringing cargoes on VLGCs (~US$15 vs ~US$50 a tonne on medium carriers) and procurement scale should add ~₹3,000 to the pre-war margin. That is plausible but not yet shown: before the war, with the same terminals, the margin was ₹2,300-4,700 a tonne a quarter (~₹3,600 on average in Q1-Q3FY26). MOSL uses ₹5,000 for FY28E.' },
    { exhibit: { type: 'table', title: 'Our gas build (₹ crore unless stated)', head: ['', 'FY26A', ...F.years], rows: [
      ['Throughput (000 t)', n0(A26.logistics), ...GB.logistics.map(n0)],
      ['× EBITDA per tonne (₹)', '~1,000', ...GB.logisticsMargin.map(n0)],
      ['Distribution (000 t)', n0(A26.distribution), ...GB.distribution.map(n0)],
      ['× distribution margin incl. sourcing (₹/t)', n0(A26.distMargin), ...GB.distMargin.map(n0)],
      ['Ammonia EBITDA', '–', ...GB.ammonia.map(n0)],
      { hl: true, cells: ['**Gas EBITDA**', `**${n0(A26.gasEbitda)}**`, ...gasBld.map(r => `**${n0(r.e)}**`)] },
    ], source: 'Company; GAM estimates (assumptions.json gasBuild, checked against the model in AEGISLOG.ctx.js)' } },
    { callout: `**Our call:** FY27E keeps the war margin for Q1 and part of Q2, then ₹4,500/t in H2: ₹${n0(GB.distMargin[0])}/t for the year. FY28-29E use ₹${n0(GB.distMargin[1])}/t, between the pre-war level and management's ₹7,000. Each ₹1,000/t on FY28E's ${n0(GB.distribution[1])}k t is ₹${n0(GB.distribution[1] / 10)} cr of EBITDA, about ₹${n1(GB.distribution[1] / 10 * 0.765 / X.shares)} of EPS. Gas EBITDA therefore falls in FY28E (₹${n0(gasBld[1].e)} cr vs ₹${n0(gasBld[0].e)} cr) before throughput growth takes over.` },
  ],
};

const avtl = {
  id: 'avtl', nav: 'AVTL & minorities', kicker: 'Structure', title: `Aegis Vopak Terminals: Aegis owns ${AV.aegisPct}%, so minorities take a rising share of profit`,
  blocks: [
    { p: `AVTL is the terminals JV with Royal Vopak, listed in Jun-2025 (Aegis ${AV.aegisPct}%, Vopak ${AV.vopakPct}%). It earned revenue of ₹${AV.fy26.revenue} cr, EBITDA ₹${AV.fy26.ebitda} cr and profit ₹${AV.fy26.pat} cr in FY26, and ₹${AV.q1fy27Pat} cr in Q1FY27 (down y/y as LPG throughput stalled). Since FY26 it also holds 75% of Hindustan Aegis LPG (Haldia) and 96% of Aegis Terminal Pipavav (ammonia). Group minorities were ₹124 cr in FY25, ₹208 cr in FY26 (AVTL group ₹125 cr, HALPG ₹70 cr, AGI ₹13 cr) and ₹${C.q1fy27.minorities} cr in Q1FY27. We forecast ₹${MI.join(' / ₹')} cr for FY27-29E: ${Math.round(MI[0] / patPreMi[0] * 100)}% of profit after tax in FY27E, ${Math.round(MI[2] / patPreMi[2] * 100)}% by FY29E, as terminal growth (mostly in AVTL) replaces the 100%-owned distribution windfall.` },
    { callout: `**Why it matters for valuation:** AVTL trades at ~${n0(X.P.AEGISVOPAK.pe)}x trailing earnings. Aegis's stake is worth ₹${n0(avPerSh)} per Aegis share at the 30-Sep close, against ~₹${n1(X.avEpsSep)} of Sep-28E EPS it contributes to Aegis. A sum of the parts that puts the stake at market (less 20%) and the rest of Aegis on our P/E gives ₹${n0(X.sotpView)}: higher than our P/E target, because the market prices AVTL at a far richer multiple than Aegis's own history. We show it as a sensitivity, not the base (the street values Aegis on P/E).` },
  ],
};

const growth = {
  id: 'growth', nav: 'Capex pipeline & ammonia', kicker: 'Growth', title: 'The pipeline: US$5 bn by 2030, ammonia as a new line, and an acquisition in the press',
  blocks: [
    { exhibit: { type: 'table', title: 'Projects announced by 30-Sep-2026', head: ['Port', 'Project', 'Timing'], wide: [1], rows: C.projects, source: 'Q4FY26 and Q1FY27 calls and presentations' } },
    { p: `${C.business.ammonia} We include ₹${GB.ammonia.join(' / ₹')} cr of ammonia EBITDA in FY27-29E, below what the guidance implies, because nothing has been reported yet and most of it sits in a company Aegis owns 38.45% of (Itochu plans to go to 25%).` },
    { callout: '**Capex discipline:** management guides cumulative capex of ~US$1.2 bn by Mar-2027, up to ₹5,000 cr more by Mar-2028 (including inorganic) and US$5 bn by 2030 at a gearing cap of ~0.6. We model ₹1,500 / 1,800 / 2,200 cr of organic capex; acquisitions (the press-reported Tristar talks) and Vadhavan (~₹20,000 cr MoU) are not in our numbers. ROCE has fallen from 20% (FY19) to 13% (FY26) during the build-out; the new projects need to earn more than the 12% cost of equity to add value.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real terminal moat; the distribution windfall is not a moat',
  blocks: [
    { verdicts: [
      ['Port terminals (location, permits, links)', 'Strong', D.moat.terminals, 'Hard to replicate; growth comes from capacity and evacuation.'],
      ['LPG distribution', 'Weak-Moderate', D.moat.distribution, 'Integration helped in a crisis; normal margins were ~₹4,000/t.'],
      ['Liquid storage', 'Moderate', D.moat.liquids, 'Stable returns, competitive pricing.'],
      ['Scale and partners', 'Moderate', 'Largest private LPG terminal operator; Vopak and Itochu as partners', 'Partners bring capital, but also take minority shares.'],
      ['Balance sheet', 'Strong', '~₹5,940 cr of liquidity at Mar-26; AA ratings', 'Funds the pipeline without strain.'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; GAM Research' },
    { callout: `**Honest verdict:** ${D.moat.verdict}` },
  ],
};

module.exports = { liquids, lpg, avtl, growth, moat };
