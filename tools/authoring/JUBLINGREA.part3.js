// Jubilant Ingrevia report, part 3: segments (forecast build), CDMO pipeline and capex, competitive advantage.
const X = require('./JUBLINGREA.ctx');
const { C, D, F, AS, SA, SQ, QL, SEG, KEYS, segM, n0, n1 } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const G = C.guidance;
const segA = kk => AS.segments.find(s => s.key === kk);
const g = kk => segA(kk).growth.map(v => `${v >= 0 ? '+' : ''}${v}%`).join(' / ');
const NM = { sc: 'Specialty Chemicals', nhs: 'Nutrition & Health', ci: 'Chemical Intermediates' };
const HK = { sc: ['scRev', 'scOp'], nhs: ['nhsRev', 'nhsOp'], ci: ['ciRev', 'ciOp'] };
const hist = SA.filter(a => ['FY24', 'FY25', 'FY26'].includes(a.fy));

const segments = {
  id: 'segments', nav: 'Segments', kicker: 'Segments', title: 'Specialty Chemicals carries the group; Nutrition and acetyls add the swings',
  blocks: [
    { p: `**Specialty Chemicals** (44% of FY26 revenue, 75% of segment EBITDA). Revenue ₹1,586 cr (FY24), ₹1,818 cr (FY25), ₹1,937 cr (FY26), ₹533 cr in Q1FY27 (+11%). Margin rose from 15.6% to 26.3% in two years as CDMO and derivatives grew and base pyridine shrank in the mix. The agro-CDMO plant began supplying in Mar-2026, but the customer asked for a pause in part of Q1 when raw-material prices jumped. We forecast ${g('sc')} for FY27-29E and margins of ${segA('sc').marginPct.join('% / ')}%: below management's ambition, because pyridine prices are weak and the MPP will carry start-up costs.` },
    { p: `**Nutrition & Health** (18%). Revenue ₹680 cr (FY24) to ₹790 cr (FY26) and ₹243 cr in Q1FY27 (+36%) on higher B3 and choline prices and the new cosmetic-grade plant. Management expects B3 prices to ease from end-Q2FY27. We forecast ${g('nhs')} and margins of ${segA('nhs').marginPct.join('% / ')}%. **Chemical Intermediates** (38%) is a spread business on acetic acid: Q1FY27 EBITDA ₹57 cr vs ₹17 cr a year earlier because of the Gulf shock. Management guides ~₹100 cr for FY27; we forecast ${g('ci')} and a flat ${segA('ci').marginPct[0]}% margin (~₹${n0(SEG.ci.adjEbitda[0])} cr in FY27E).` },
    { pair: [
      { type: 'stacked', title: 'Segment EBITDA: Specialty from 48% of the total (FY24) to 75% (FY26)', unit: 'Segment EBITDA (₹ crore)', x: [...SA.map(a => a.fy), ...F.years], series: KEYS.map(kk => ({ name: NM[kk], values: [...SA.map(a => a[HK[kk][1]]), ...SEG[kk].adjEbitda.map(Math.round)], fmt: 'num' })), minLabel: 40, source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'line', title: 'Quarterly segment margins: Specialty ~26%, Intermediates 2-11%', unit: 'Segment EBITDA margin (%)', x: QL, series: KEYS.map(kk => ({ name: NM[kk], values: SQ.map(q => Math.round(q[HK[kk][1]] / q[HK[kk][0]] * 1000) / 10), fmt: 'pct' })), labels: 'last', source: 'Company presentations Q1FY26-Q1FY27' },
    ] },
    { exhibit: { type: 'table', title: 'Segment build (₹ crore; segment EBITDA as reported, before unallocated)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...KEYS.flatMap(kk => [[`${NM[kk]}: revenue`, ...hist.map(a => n0(a[HK[kk][0]])), ...SEG[kk].revenue.map(n0)], ['  segment EBITDA margin', ...hist.map(a => n1(a[HK[kk][1]] / a[HK[kk][0]] * 100) + '%'), ...segM(kk).map(v => n1(v) + '%')]]),
      ['Unallocated (segment sum less operating EBITDA)', ...hist.map(a => '−' + n0(a.unalloc)), ...AS.unallocated.map(v => '−' + n0(v))],
      { hl: true, cells: ['**Revenue**', ...hist.map(a => n0(a.rev)), ...F.sales.map(n0)] },
      { hl: true, cells: ['**Operating EBITDA margin (excl. other income)**', ...hist.map(a => n1(a.ebitdaOp / a.rev * 100) + '%'), ...F.ebitdaMargin.map(v => n1(v) + '%')] },
    ], source: 'Q4FY24 and Q4FY26 presentations; Screener.in; GAM estimates' } },
  ],
};

const cdmo = {
  id: 'cdmo', nav: 'CDMO, pipeline & capex', kicker: 'Growth engine', title: 'The CDMO bet: one US$300 mn contract, a self-reported ₹3,500 cr funnel and a new multi-purpose plant',
  blocks: [
    { exhibit: { type: 'table', title: 'What management has disclosed (dated)', head: ['Item', 'What we know'], wide: [1], rows: [
      ['Agro-CDMO contract', rup(G.cdmo)], ['Pipeline', rup(G.pipeline)], ['Capex', rup(G.capex)], ['Nutrition plant', rup(G.nutrition)], ['FY30 ambition', rup(G.fy30)],
    ], source: 'Q4FY26 call (29-May-2026); Q1FY27 presentation and call (22/23-Jul-2026); Q4FY24 presentation (14-May-2024); Investor Day (6-Mar-2025); exchange filing reported 4-Oct-2024' } },
    { callout: '**So what:** the CDMO story is credible in its first step (a plant built and shipping within 18 months of the contract) but hard to check: the company does not disclose CDMO revenue, contract volumes or the protection terms, and the pipeline values are its own. Management\'s FY30 ambition (~₹2,000 cr of EBITDA, from ₹607 cr in FY26 on its own definition) needs ~35% a year; our FY29E operating EBITDA of ₹{{F.ebitda.2|num}} cr is roughly half of that path. We would need to see confirmed molecules turn into disclosed revenue before paying for the ambition.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: narrow and patchy; strong in pyridine scale, not yet visible in returns',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: [
      ['Scale and integration in pyridine/picolines', 'Moderate', 'World\'s largest seller (~50,000 t at 90-95%+); beta-picoline feeds its own B3; ~60 derivatives. But China (~2.5-3 lakh t) sets base prices'],
      ['Customer relationships and qualification (CDMO)', 'Emerging', 'US$300 mn agro contract; USFDA plant with zero observations; 20+ customer audits a quarter; 25+ confirmed molecules (management)'],
      ['Domestic leadership in acetic anhydride', 'Weak moat', '75%+ of India\'s merchant market, but a commodity spread: segment margin 15% (FY22) to 4.4% (FY26)'],
      ['Vitamin B3 position', 'Moderate', 'Global top-2, integrated from pyridine; but prices collapsed in FY23 (avian flu) and are volatile'],
      ['Chemistry breadth and R&D', 'Moderate', '35+ commercial chemistries, 150 scientists, 3 R&D centres; WEF Lighthouse (Bharuch)'],
      ['Returns on capital', 'Not evident', 'ROCE 10-11% in FY24-26 (Screener) vs a ~12.5% cost of equity'],
    ], source: 'Company presentations and calls (management claims as such); Screener.in; GAM Research' } },
    { callout: `**Verdict:** ${rup(D.moat.verdict)}` },
  ],
};

module.exports = { segments, cdmo, moat };
