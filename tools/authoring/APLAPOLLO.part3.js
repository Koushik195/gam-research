// APL Apollo report, part 3: the business lines (volume and spread by category, capacity roadmap, competition and pricing)
// and the competitive-advantage scorecard.
const X = require('./APLAPOLLO.ctx');
const { C, D, SA, SQ, QL, VB, F, AS, ebitdaT, n0, n1 } = X;
const O = C.categoriesOld, FYS = O.years;
const lineRow = l => [l.name, n0(l.fy26), ...l.values.map(n0), `${n1((Math.pow(l.values[2] / l.fy26, 1 / 3) - 1) * 100)}%`];
const catRow = (name, k) => [name, ...FYS.map((_, i) => (O[k].kt[i] ? n0(O[k].kt[i]) : '–')), ...FYS.slice(-3).map((_, j) => { const v = O[k].ebitdaT[FYS.length - 3 + j]; return v ? n0(v) : '–'; })];

const segments = {
  id: 'segments', nav: 'Volumes, spreads, capacity', kicker: 'Business lines', title: 'Value-added tubes earn ₹6,000-9,000 a tonne, general tubes ~₹3,000; the mix and the general-range price explain the profit',
  blocks: [
    { h: 'Volume and spread by product category' },
    { p: 'Until Q4FY26 the company reported tonnes and EBITDA per tonne for six categories. Heavy structural tubes earned ₹8,733/t in FY26, rust-proof (pre-galvanised) ₹6,320/t, coated ₹6,951/t, light structural ₹5,890/t and galvanised agri/industrial ₹5,500/t; the general range (which included SG Premium) earned ₹3,206/t on 42% of volume. The value-added share (everything except general) has been stuck at 56-58% since FY23. The FY26 jump in profit came mostly from the general range, where EBITDA per tonne almost doubled (₹1,705 to ₹3,206) after the January-2025 price increase, and from heavy tubes (₹7,865 to ₹8,733).' },
    { exhibit: { type: 'table', title: 'Volume (kt) FY21-FY26 and EBITDA per tonne (₹) FY24-FY26 by category', head: ['Category', ...FYS, 'EBITDA/t FY24', 'FY25', 'FY26'], rows: [
      catRow('Apollo Structural: heavy', 'heavy'), catRow('Apollo Structural: light', 'light'), catRow('Apollo Structural: general (incl. SG Premium)', 'general'),
      catRow('Apollo Z: rust-proof', 'rustProof'), catRow('Apollo Z: coated', 'coated'), catRow('Apollo Galv: agri/industrial', 'galv'),
      { hl: true, cells: ['**Total**', ...FYS.map((_, i) => `**${n0(O.total.kt[i])}**`), ...[3, 4, 5].map(i => `**${n0(O.total.ebitdaT[i])}**`)] },
    ], source: 'Q4FY25 presentation (7-May-2025) for FY21; Q4FY26 presentation (2-May-2026) for FY22-FY26' } },
    { pair: [
      { type: 'column', title: 'Quarterly volume: 925 kt in Q4FY26, 745 kt in Q1FY27', unit: 'Thousand tonnes (new reporting basis)', x: QL.slice(-5), series: [{ name: 'APL Apollo brand', values: SQ.slice(-5).map(q => q.apolloKt), fmt: 'num' }, { name: 'SG Premium', values: SQ.slice(-5).map(q => q.sgKt), fmt: 'num' }, { name: 'UAE', values: SQ.slice(-5).map(q => q.uaeKt), fmt: 'num' }, { name: 'Roofing', values: SQ.slice(-5).map(q => q.roofingKt), fmt: 'num', color: '#6b4fa0' }], stacked: true, labels: 'none', source: 'Q1FY27 presentation' },
      { type: 'line', title: 'EBITDA per tonne by quarter: ₹1,821 (Q2FY25) to ₹5,522 (Q1FY27)', unit: '₹ per tonne', x: QL, series: [{ name: 'EBITDA/t', values: SQ.map(q => q.ebitdaT), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { h: 'Our volume build' },
    { exhibit: { type: 'table', title: 'Sales volume by brand family (kt) and EBITDA per tonne, FY26-FY29E', head: ['Line', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'CAGR FY26-29E'], rows: [
      ...VB.map(lineRow),
      { hl: true, cells: ['**Total volume (model)**', '**3,491**', ...F.volume.map(v => `**${n0(v / 1000)}**`), `**${n1((Math.pow(F.volume[2] / 3491243, 1 / 3) - 1) * 100)}%**`] },
      ['EBITDA per tonne (₹)', '5,161', ...ebitdaT.map(n0), ''],
      ['Revenue per tonne (₹)', '66,110', ...F.revPerUnit.map(n0), ''],
    ], source: 'FY26: Q1FY27 presentation. FY27-29E: GAM Research (assumptions.json explains each line); APLAPOLLO.ctx.js checks the lines add to model volume and that model EBITDA per tonne equals our assumption.' } },
    { p: `Our FY27E volume of ${n0(F.volume[0] / 1000)} kt (+${n1(AS.volume.growth[0])}%) is below management's 15-20% guidance. Q1 fell 6%, so reaching 4 Mn t needs ~21% growth in Q2-Q4; the CMD himself said he could promise 15% "confidently" but not 20% (3-Aug-2026), and FY26 delivered 11% against similar guidance. We assume FY28E +${n1(AS.volume.growth[1])}% and FY29E +${n1(AS.volume.growth[2])}% as Gorakhpur, Siliguri, New Malur and the Pune-corridor plant come in. EBITDA per tonne of ₹${n0(AS.ebitdaPerT[0])} / ₹${n0(AS.ebitdaPerT[1])} / ₹${n0(AS.ebitdaPerT[2])} start inside the ₹5,000-5,500 FY27 guide and rise ₹150 a year (management: +₹100-200 a year); management's ₹6,000 target at 8 Mn t is the bull case.` },
    { h: 'Capacity roadmap, as dated by the company' },
    { exhibit: { type: 'table', title: 'How the capacity plan has moved', head: ['Date', 'What the company said', 'Source'], wide: [1], rows: C.capacity.map(r => [r[0], r[1].replace(/Rs ?/g, '₹'), r[2]]), source: 'Company presentations and call transcripts as dated' } },
    { callout: '**So what:** the plan grew from 6.8 Mn t by FY28 (May-2025) to 8 Mn t by FY28 and 10 Mn t by FY30 (Jan-2026), while Bhuj was dropped for a Pune-corridor plant and New Malur grew from 0.36 to ~1 Mn t, due by end-2027. Capex is modest (₹1,300-1,500 cr), so the risk is not the balance sheet; it is filling 8 Mn t when FY26 volume was 3.5 Mn t and Q1FY27 ran at an annualised 3.0 Mn t.' },
    ...JSON.parse(JSON.stringify(D.competition?.blocks || []).replace(/Rs ?(?=[0-9])/g, '₹')),
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real moat in brand, distribution and scale, weaker in the general range',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat.map(r => [r[0], r[1], r[2]]), source: 'Company presentations and calls; AR FY26; GAM Research' } },
    { callout: '**Verdict:** APL Apollo has a moat in its value-added ranges (heavy, rust-proof, coated, roofing: ~58% of volume and most of the profit), built on product invention, a 3-tier distribution network and the scale to sit near every market. It has no moat against steel prices or against secondary-steel tubes in the general range, where the January-2025 price increase is what lifted profit and where it cut prices again in July 2026. If integrated mills push into structural tubes, the general range is where they will compete first.' },
  ],
};

module.exports = { segments, moat };
