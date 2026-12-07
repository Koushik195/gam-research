// Havells India report, part 3: segment chapters (cables; switchgear and lighting; ECD, renewables and others; Lloyd), moat.
const X = require('./HAVELLS.ctx');
const { D, SA, SQ, QL, F, AS, n0, n1, segM } = X;
const AL = SA.map(r => r.fy), m = (r, k) => r[k + 'Res'] / r[k + 'Rev'] * 100;
const sgA = k => SA.map(r => Math.round(m(r, k) * 10) / 10);
const sgQ = k => SQ.map(r => (r[k + 'Rev'] ? Math.round(m(r, k) * 10) / 10 : null));
const fc = k => AS.segments.find(s => s.key === k);
const fr = k => `₹${n0(F.seg[k].revenue[0])} / ${n0(F.seg[k].revenue[1])} / ${n0(F.seg[k].revenue[2])} cr; EBIT margin ${segM(k).map(n1).join(' / ')}%`;
const SRC = 'AR segment notes (consolidated, annual); company information updates (standalone, quarterly)';

const cables = {
  id: 'seg-cables', nav: 'Cables & Wires', kicker: 'Segment', title: 'Cables & Wires: the growth engine, priced off copper',
  blocks: [
    { p: `Cables & Wires grew from ₹${n0(SA[0].cabRev)} cr in FY21 to ₹${n0(SA.at(-1).cabRev)} cr in FY26 and is now 39% of revenue. Much of the growth is price: copper and aluminium are most of the cost and are passed through. In Q1FY27 revenue rose 27% with volumes "largely flat". The EBIT margin has ranged from 9.5% (FY23) to 13.1% (FY26); FY26 was helped by inventory gains as metal prices rose (Q4FY26 call), and Q1FY27 fell to 10.4% as advertising doubled. Havells is putting ~₹800 cr of the FY27 capex into cables, mainly larger power cables. A large cement company is entering house wires. We forecast ${fr('cab')}.` },
    { pair: [
      { type: 'column', title: 'Cables revenue: ₹3,180 cr in FY21, ₹8,677 cr in FY26', unit: 'Revenue (₹ crore)', x: AL, series: [{ name: 'Cables & Wires', values: SA.map(r => Math.round(r.cabRev)), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: 'Cables EBIT margin: 9.5% to 13.1%, back to 10.4% in Q1FY27', unit: 'Segment EBIT margin (%), quarterly', x: QL, series: [{ name: 'Cables & Wires', values: sgQ('cab'), fmt: 'pct' }], labels: 'all', source: SRC },
    ] },
    { callout: `**Why it matters:** cables made ₹${n0(SA.at(-1).cabRes)} cr of segment profit in FY26, more than half the total. Our ${fc('cab').marginPct[1]}% margin is close to the six-year average (11.5%); if copper falls, the FY26 inventory gain reverses.` },
  ],
};

const switchgear = {
  id: 'seg-switchgear', nav: 'Switchgear & lighting', kicker: 'Segment', title: 'Switchgear and lighting: the high-margin core, margins drifting down',
  blocks: [
    { p: `Switchgear is Havells' original and most profitable business: ₹${n0(SA.at(-1).swRev)} cr of revenue in FY26 at a ${n1(m(SA.at(-1), 'sw'))}% EBIT margin. The margin was 26-28% in FY21-FY24 and has been 22-23% since FY25; Q1FY27 was 20.8% as exports (about 15% of the segment, mostly to West Asia) stopped when shipping was disrupted and revenue fell 3.5%. Lighting (₹${n0(SA.at(-1).litRev)} cr) has grown ~1.5% a year since FY23 as LED prices fell; its margin slipped from 19% to 14%. Management says lighting prices have stabilised and may rise. We forecast switchgear ${fr('sw')}; lighting ${fr('lit')}.` },
    { pair: [
      { type: 'line', title: 'EBIT margins: switchgear 28% to 23%, lighting 19% to 14%', unit: 'Segment EBIT margin (%), annual', x: AL, series: [{ name: 'Switchgears', values: sgA('sw'), fmt: 'pct' }, { name: 'Lighting & Fixtures', values: sgA('lit'), fmt: 'pct' }], labels: 'last', source: SRC },
      { type: 'column', title: 'Switchgear revenue: +12% a year FY21-26, -3.5% in Q1FY27', unit: 'Revenue (₹ crore, standalone)', x: QL, series: [{ name: 'Switchgears', values: SQ.map(q => q.swRev), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
  ],
};

const consumer = {
  id: 'seg-ecd', nav: 'ECD, renewables, others', kicker: 'Segment', title: 'ECD and Renewables: growth at thin margins',
  blocks: [
    { p: `ECD (fans, water heaters, coolers, kitchen appliances; from Q1FY27 also water purifiers and grooming) made ₹${n0(SA.at(-1).ecdRev)} cr in FY26 at an ${n1(m(SA.at(-1), 'ecd'))}% EBIT margin. On the old basis the margin fell every year from 17.0% in FY21 to 8.8% in FY26 as Havells spent on advertising and new categories and summers were mixed. Q1FY27 revenue rose 12% but the margin was 5.2% with advertising doubled. Renewables (solar panels and inverters, pumps, EV chargers) is the new growth story: ₹651 cr in FY26 and ₹314 cr in Q1FY27 alone, helped by the government's rooftop programme and panel supply through the 8.74% Goldi Solar stake; its EBIT margin is 3-7%. We forecast ECD ${fr('ecd')}; Renewables ${fr('ren')}; Others ${fr('oth')}.` },
    { pair: [
      { type: 'line', title: 'ECD EBIT margin: 17.0% in FY21, 8.8% in FY26 (old basis)', unit: 'Segment EBIT margin (%)', x: AL, series: [{ name: 'ECD (old basis)', values: SA.map(r => Math.round(r.ecdOldRes / r.ecdOldRev * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'AR segment notes (consolidated)' },
      { type: 'column', title: 'Renewables revenue: ₹94 cr to ₹314 cr a quarter in a year', unit: 'Revenue (₹ crore, standalone)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Renewables', values: ['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => SQ.find(r => r.q === q).renRev), fmt: 'num' }], labels: 'all', source: 'Company information update Q1FY27 (realigned)' },
    ] },
  ],
};

const lloyd = {
  id: 'seg-lloyd', nav: 'Lloyd', kicker: 'Segment', title: 'Lloyd: ₹3,974 cr of revenue, a loss in four of five years',
  blocks: [
    { p: `Lloyd sells room air conditioners (most of its revenue), refrigerators, washing machines and TVs. Revenue grew from ₹${n0(SA[0].lloydRev)} cr in FY21 to ₹${n0(SA[4].lloydRev)} cr in FY25 (a heatwave year) and fell 23% to ₹${n0(SA.at(-1).lloydRev)} cr in FY26. The segment lost ₹73 cr (FY22), ₹225 cr (FY23), ₹167 cr (FY24) and ₹214 cr (FY26) and made ₹118 cr only in FY25. Its contribution margin was 8.4% in FY26 against 13.5% in FY25 (Q4FY26 update). Havells keeps investing: a refrigerator plant at Ghiloth (Rajasthan) opened in March 2026 and a front-load washing-machine line is due by December 2026 (AR MD&A). Management expects double-digit contribution margins "sooner than later" in full seasons; the annual impairment test assumes 14-15%. Q1FY27, normally Lloyd's best quarter, was a loss of ₹51 cr on 16% growth. We forecast ${fr('lloyd')}.` },
    { pair: [
      { type: 'column', title: 'Lloyd segment result: profit only in FY21 and FY25', unit: 'Segment EBIT (₹ crore)', x: AL, series: [{ name: 'Lloyd', values: SA.map(r => Math.round(r.lloydRes)), fmt: 'num' }], labels: 'all', source: 'AR segment notes (consolidated)' },
      { type: 'line', title: 'Quarterly EBIT margin: losses outside the summer, even Q1FY27', unit: 'Lloyd EBIT margin (%), standalone', x: QL, series: [{ name: 'Lloyd', values: sgQ('lloyd'), fmt: 'pct' }], labels: 'all', source: 'Company information updates' },
    ] },
    { callout: `**The Lloyd question decides the earnings path.** Each point of Lloyd EBIT margin in FY28E is ~₹${n0(F.seg.lloyd.revenue[1] / 100)} cr, or ~₹${X.n2(F.seg.lloyd.revenue[1] / 100 * 0.745 / F.shares)} of EPS. Lloyd's assets were ₹4,488 cr at Mar-2026 (AR note 5), 43% of the group's ₹10,433 cr of segment assets, earning a loss.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a strong electrical brand; no moat in white goods',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, r.evidence, `**${r.verdict}**`]), source: 'AR FY26; company calls; GAM Research' } },
    { callout: '**Honest verdict:** Havells has a real moat in switchgear, switches and wires (brand, electrician loyalty, distribution) and it still earns 20%+ margins there. The moat is weaker than it was: margins in switchgear, lighting and ECD are all below FY21-FY22. In Lloyd there is no moat: it competes with global brands and has rarely made money.' },
  ],
};

module.exports = { cables, switchgear, consumer, lloyd, moat };
