// ACE report, part 3: cranes, material handling and construction equipment (CMCE); agri, defence, exports and the KATO JV; moat.
// Segment figures from AR FY26 note 40, the presentations and calls; forecasts from assumptions.json businessLines.
const X = require('./ACE.ctx');
const { C, D, BL, n0, n1, SA, SQ, FY26, Q1 } = X;
const YR = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const line = k => [SA.find(a => a.fy === 'FY25')[k], ...['FY26', 'FY27E', 'FY28E', 'FY29E'].map(y => BL[y][k])];
const gr = (k, y, p) => Math.round((BL[y][k] / BL[p][k] - 1) * 100);
const g3 = k => `+${gr(k, 'FY27E', 'FY26')}% / +${gr(k, 'FY28E', 'FY27E')}% / +${gr(k, 'FY29E', 'FY28E')}%`;
const SRC = 'AR FY26 note 40; Q1FY27 call; GAM estimates FY27-29E';
const KT = C.kato, VY = FY26.volumes.cmce;
const realis = (rev, vol) => rev * 1e7 / vol / 1e5; // ₹ lakh per unit

const cranes = {
  id: 'cranes', nav: 'Cranes & equipment', kicker: 'Segment 1', title: 'Cranes, material handling and construction equipment: volumes fell 19% in FY26, prices and mix held the margin',
  blocks: [
    { p: `CMCE revenue was ₹${n0(FY26.segRev.cmce)} cr in FY26 (−4.6%) on ${n0(VY.FY26)} units (−19%), so revenue per unit rose from ~₹${n1(realis(FY26.segRevFY25.cmce, VY.FY25))} lakh to ~₹${n1(realis(FY26.segRev.cmce, VY.FY26))} lakh (our division; it mixes cranes, forklifts and backhoes). FY25 had been inflated by buying ahead of the CEV-V emission norms, which raised hydra prices most (they jumped two emission stages) and made retail and rental buyers wary of the new electronic engines; management says that scepticism "has gone" and hydra volumes have been rising since spring 2026. Q1FY27 CMCE revenue was ₹${n1(Q1.cmceRev)} cr (+${Math.round((Q1.cmceRev / Q1.cmceRevPrior - 1) * 100)}%) on ${n0(Q1.volCmce)} units (+${Math.round((Q1.volCmce / Q1.volCmcePrior - 1) * 100)}%) with a segment result of ₹${n1(Q1.cmceResult)} cr (+${Math.round((Q1.cmceResult / Q1.cmceResultPrior - 1) * 100)}%). Prices went up ~10% in January-June 2026 to pass on 11-12% input inflation; capacity is ~1,000 tower cranes a year and blended utilisation ~60%.` },
    { pair: [
      { type: 'column', title: `CMCE revenue: ${g3('cmce')} on our numbers`, unit: 'Segment revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'CMCE', values: line('cmce'), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'Units: 11,643 (FY24) → 13,360 (FY25) → 10,853 (FY26)', unit: 'CMCE units sold', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Units', values: [VY.FY24, VY.FY25, VY.FY26], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation' },
    ] },
    { callout: `**Our view:** we assume ${g3('cmce')}: FY27E starts from Q1's +22% but assumes a softer H2 as price rises bite and the base normalises; ~10 points of FY27E growth is price. We do not assume share gains; the stated aim is to defend share by not pushing margins.` },
  ],
};

const others = {
  id: 'others', nav: 'Agri, defence, KATO', kicker: 'Segment 2 and new legs', title: 'Agri earns nothing; defence, exports and the KATO JV are small but growing',
  blocks: [
    { p: `**Agri equipment (₹${n0(FY26.segRev.agri)} cr in FY26, +9%).** Tractors and harvesters (~410 harvesters in 9MFY26) against Mahindra, TAFE, Sonalika and Escorts Kubota; the segment result was ₹${n1(FY26.segResult.agri)} cr (₹${n1(FY26.segResultFY25.agri)} cr in FY25). Q1FY27 revenue ₹${n1(Q1.agriRev)} cr, volumes ${Q1.volAgri} units against ${Q1.volAgriPrior}. We grow it ${g3('agri')}. **Others (₹${n0(FY26.segRev.others)} cr).** An EPC project that appeared in FY26 at a ₹${n0(FY26.segResult.others)} cr result; we hold a token ₹30 cr a year.` },
    { p: `**Defence.** ~3% of FY26 revenue, ~5% in Q1FY27; order book ~₹575 cr; execution of the large order from August 2026 and a >₹100 cr repeat order expected; rough-terrain forklifts in production; a ₹40-50 cr plant (plant 9, ~₹500 cr turnover capacity) due around end-Q3FY27. **Exports.** ~3% of Q1FY27 revenue (Saudi orders held by West Asia shipping) against a 6-7% FY27 aim. **KATO JV.** ${KT.what}. ${KT.money}. ${KT.timing}. ${KT.accounting}` },
    { exhibit: { type: 'table', title: 'Management\'s FY27 mix (Q1FY27 call)', head: ['End-market', 'Share of FY27 revenue'], rows: [['Manufacturing and logistics', '40-45%'], ['Infrastructure and construction (incl. real estate 10-12%)', '40-45%'], ['Exports', '6-7%'], ['Defence', '5-6%'], ['Agri', '6-7%']], source: 'Q1FY27 call (21-Jul-2026); shares overlap, as management noted' } },
    { callout: '**So what:** none of these is large enough to move FY27-28 earnings much. Defence is the most concrete (orders in hand, a plant being built); the KATO JV is strategic (a credible answer to Chinese heavy cranes) but its revenue will sit outside consolidated sales and its profit below EBITDA; agri is a low-return option kept for scale.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real moat in pick-and-carry and tower cranes; none elsewhere',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'Q1FY27 presentation and call; Q4FY26 call; Screener.in' } },
    { callout: '**Verdict: a narrow-to-moderate moat.** Share, cost and service in pick-and-carry and tower cranes are hard to copy, and ACE held a 15% margin through a 19% volume drop. But the moat covers one format in one country, demand is cyclical, the heavier crane market is contested by Chinese makers, and management itself caps the margin to protect share.' },
  ],
};

module.exports = { cranes, others, moat };
