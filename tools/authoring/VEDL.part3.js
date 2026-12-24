// VEDL report, part 3: Zinc India (HZL), Zinc International, copper and others, moat.
const X = require('./VEDL.ctx');
const { C, D, F, AS, SQ, QL, SA, n0, n1, pc, seg, HZ_PX, HZ_TP, HZV, HZ_SH, HZM, OPS, MULT, sep, shares } = X;
const B = AS.ziBuild, Z = AS.zincBuild, F26 = SA.at(-1);
const ziUsd = seg('zi').adjEbitda.map((e, i) => e * 1e4 / B.fx[i] / 1e3); // US$ m

const zincIndia = {
  id: 'hzl', nav: 'Hindustan Zinc', kicker: 'Zinc India', title: `Hindustan Zinc: the asset behind 96% of EBITDA; we value Vedanta's stake at market (₹${n0(HZV)} cr)`,
  blocks: [
    { p: `${C.operations.zincIndia} HZL is listed, and we published our initiation on it as of the same date: **HOLD, target ₹${HZ_TP}** against ₹${HZ_PX} on 30-Sep-2026 (EV/EBITDA ${X.HZA.base}x Sep-28E). We take its forecasts unchanged: EBITDA ₹${Z.hzlEbitda.map(n0).join(' / ')} cr and profit ₹${Z.hzlPat.map(n0).join(' / ')} cr for FY27-29E, at LME zinc US$3,725 / 3,300 / 3,150 and silver US$64 / 60 / 60. Vedanta's segment revenue is HZL's Screener revenue × ${Z.revRatio} (other operating income is outside the segment).` },
    { pair: [
      { type: 'column', title: 'Zinc India EBITDA by quarter: ₹3.8K cr to ₹8.1K cr', unit: '₹ crore', x: QL, series: [{ name: 'Zinc India EBITDA', values: SQ.map(q => q.zincEbitda), fmt: 'num' }], labels: 'all', source: 'Vedanta results and presentations (Q2FY26 derived)' },
      { type: 'column', title: 'HZL EBITDA in our HINDZINC model: peak in FY27E', unit: '₹ crore', x: ['FY26', ...F.years], series: [{ name: 'EBITDA', values: [F26.zincEbitda, ...Z.hzlEbitda], fmt: 'num' }], labels: 'all', source: 'Vedanta (FY26 segment); GAM Research HINDZINC model' },
    ] },
    { callout: `**Why market value, not our target:** the house rule for a holding company values listed stakes at their market price on the as-of date and derives one discount from the holding company's own trading. At our HZL target (₹${HZ_TP}) the stake would be worth ₹${n0(HZ_SH * HZ_TP)} cr, ₹${n0(HZV - HZ_SH * HZ_TP)} cr less; we show that as a sensitivity. HZL's own risks (silver at ~46% of profit, the ₹40-50K cr growth plan, royalty) are set out in our HZL report.` },
  ],
};

const zincInt = {
  id: 'zi', nav: 'Zinc International', kicker: 'Zinc International', title: 'Zinc International: Gamsberg Phase 2 is the only real growth outside HZL; we assume less than management',
  blocks: [
    { p: C.operations.zincInt },
    { exhibit: { type: 'table', title: 'Zinc International: our build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Mined metal (kt)', n0(F26.ziKt), ...B.kt.map(n0)],
      ['EBITDA per tonne (US$)', n0(B.base.usdT), ...B.usdT.map(n0)],
      ['LME zinc (US$/t)', n0(B.base.lme), ...B.lme.map(n0)],
      ['Revenue (₹ cr)', n0(F26.ziRev), ...seg('zi').revenue.map(n0)],
      { hl: true, cells: ['**EBITDA (₹ cr)**', `**${n0(F26.ziEbitda)}**`, ...seg('zi').adjEbitda.map(v => `**${n0(v)}**`)] },
      ['EBITDA (US$ m)', n0(F26.ziEbitda * 1e4 / B.base.fx / 1e3), ...ziUsd.map(n0)],
    ], source: 'Vedanta presentations and calls (29-Apr and 30-Jul-2026); GAM Research. INR/USD 94.5.' } },
    { callout: `**Our view:** we assume ${B.kt.join(' / ')} kt at US${B.usdT.join(' / ')} a tonne of EBITDA: US${ziUsd.map(n0).join(' / ')} m, below management's indicated ~US$300 m for FY27 rising to ~US$500 m (an analyst's paraphrase on the Q4FY26 call), because the ramp-up runs 12-18 months and Q1FY27 cost was US$1,898/t against the US$1,200/t target. We value Vedanta's 74% at ${MULT.zi.base}x Sep-28E EBITDA (₹${n0(OPS.base.zi)} cr, ₹${n0(OPS.base.zi / shares)} a share), the multiple we use for HZL.` },
  ],
};

const copperOthers = {
  id: 'copper', nav: 'Copper & others', kicker: 'Copper and others', title: 'Copper: ₹31K cr of revenue and no profit; the promised margin comes mostly from a lower brand fee',
  blocks: [
    { p: `${C.operations.copper} ${C.operations.facor} ${C.operations.others}` },
    { pair: [
      { type: 'column', title: 'Copper revenue by quarter', unit: '₹ crore', x: QL, series: [{ name: 'Copper revenue', values: SQ.map(q => q.cuRev), fmt: 'num' }], labels: 'all', source: 'Vedanta results and presentations' },
      { type: 'column', title: 'Copper EBITDA by quarter: around zero', unit: '₹ crore', x: QL, series: [{ name: 'Copper EBITDA', values: SQ.map(q => q.cuEbitda), fmt: 'num' }], labels: 'all', source: 'Vedanta results and presentations' },
    ] },
    { callout: `**Our view:** we model copper EBITDA of ₹${seg('cu').adjEbitda.map(n0).join(' / ')} cr (margin ${AS.segments.find(s => s.key === 'cu').marginPct.join('% / ')}%) and others ₹${seg('oth').adjEbitda.map(n0).join(' / ')} cr. If management's "at least 5%" copper margin arrived on ₹35K cr of revenue, that would add ~₹${n0((0.05 * 35000 - sep(seg('cu').adjEbitda)) * MULT.cu.base / shares)} a share before the discount at ${MULT.cu.base}x. Note where most of it would come from: a cut in the brand fee paid to the promoter, which can be raised again after Mar-2029.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: HZL\'s mines are world-class; the moat sits one step away from Vedanta\'s shareholders',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Strength', 'Evidence', 'Durability'], wide: [2, 3], rows: D.moat, source: 'GAM Research from company disclosures to 30-Sep-2026' } },
    { callout: '**Verdict:** GREEN on the assets. HZL is among the lowest-cost zinc producers in the world and a large silver producer (627 t in FY26). Vedanta reaches that moat through a 60.71% stake, so what matters for its shareholders is the dividend chain and how the parent uses it.' },
  ],
};

module.exports = { zincIndia, zincInt, copperOthers, moat };
