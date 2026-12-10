// Kirloskar Oil Engines report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./KIRLOSENG.ctx');
const { C, D, A, n0, n1, b, SA } = X;
const L = C.fy26.lines, Q = C.q1fy27.lines, S26 = C.fy26.standalone, SG26 = C.fy26.segments, f26 = SA.at(-1);
const sh = v => Math.round(v / S26.netSales * 100), gr = (a, z) => `${z >= a ? '+' : '−'}${Math.abs(Math.round((z / a - 1) * 100))}%`;
const HSRC = C.src;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `Engines and gensets (standalone): Powergen ${sh(L.pg)}%, Industrial ${sh(L.ind)}%, Distribution ${sh(L.dist)}%, International ${sh(L.intl)}%; plus a pumps company and an NBFC`,
  blocks: [
    { p: `KOEL designs and makes diesel and gas engines, mostly sold as **gensets** (engine plus alternator and controls) for backup and prime power, from 5 kVA to megawatt-class units for data centres and nuclear plants. Its **Industrial** engines go into construction equipment, compressors, railways, marine, mining, defence and oil and gas. **Distribution & aftermarket** sells spares, service contracts, repowering and whole goods across the installed base (44 aftermarket dealers, ~500 touchpoints, 3,300+ service engineers; MOSL 07-Aug-2026). **International** sells B2B engines and gensets abroad, mainly to the Middle East, its largest export market, and to the US through Kirloskar Americas and Wildcat Power Gen. The main engine plant is at Kagal (Kolhapur); existing capacity is ~135,000 engines a year (Q4FY26 call). It has ${n0(C.profile.employees)} permanent employees (AR FY26).` },
    { p: `Two subsidiaries matter for value. **KOEL Fluid Dynamics** (KFD, formerly La-Gajjar Machineries, 100%) holds the B2C pumps business (engine and electric pump sets for farms and homes; FY26 revenue ₹${n0(SG26.b2cRev)} cr, PBIT ₹${n0(SG26.b2cRes)} cr). **Arka Fincap** (through Arka Financial Holdings, 100%) is an NBFC lending to SMEs, corporates and real estate and pivoting to secured retail (AUM ₹${n0(C.arka.fy26.aum)} cr, net worth ₹${n0(C.arka.fy26.netWorth)} cr). Consolidated revenue was ₹${n0(C.fy26.consolidated.revOps)} cr in FY26, of which Arka ₹${n0(SG26.fsRev)} cr.` },
    { exhibit: { type: 'table', title: 'Standalone sales by business, FY26 and Q1FY27 (₹ crore)', head: ['Business', 'FY25', 'FY26', 'Share', 'Growth FY26', 'Q1FY27', 'Growth Q1'], rows: [
      ['Powergen', n0(L.fy25.pg), n0(L.pg), sh(L.pg) + '%', gr(L.fy25.pg, L.pg), n0(Q.pg), gr(Q.q1fy26.pg, Q.pg)],
      ['Industrial', n0(L.fy25.ind), n0(L.ind), sh(L.ind) + '%', gr(L.fy25.ind, L.ind), n0(Q.ind), gr(Q.q1fy26.ind, Q.ind)],
      ['Distribution & aftermarket', n0(L.fy25.dist), n0(L.dist), sh(L.dist) + '%', gr(L.fy25.dist, L.dist), n0(Q.dist), gr(Q.q1fy26.dist, Q.dist)],
      ['International (B2B)', n0(L.fy25.intl), n0(L.intl), sh(L.intl) + '%', gr(L.fy25.intl, L.intl), n0(Q.intl), gr(Q.q1fy26.intl, Q.intl)],
      { hl: true, cells: ['**Net sales (standalone)**', `**${n0(L.fy25.pg + L.fy25.ind + L.fy25.dist + L.fy25.intl)}**`, `**${n0(S26.netSales)}**`, '100%', '+25%', `**${n0(C.q1fy27.standalone.netSales)}**`, '+16%'] },
    ], source: 'Q4FY26 presentation p.7 (14-May-2026); Q1FY27 presentation p.6 (06-Aug-2026). FY25 regrouped for the FMS reorganisation and excludes B2C.' } },
    { exhibit: { type: 'table', title: 'Consolidated segments, FY26 (₹ crore)', head: ['Segment', 'Revenue', 'Growth', 'Result', 'Margin', 'How we value it'], rows: [
      ['B2B (engines and gensets)', n0(SG26.b2bRev), gr(SG26.fy25.b2bRev, SG26.b2bRev), n0(SG26.b2bRes), n1(SG26.b2bRes / SG26.b2bRev * 100) + '%', 'Standalone P/E (the engine model)'],
      ['B2C (KOEL Fluid Dynamics)', n0(SG26.b2cRev), gr(SG26.fy25.b2cRev, SG26.b2cRev), n0(SG26.b2cRes), n1(SG26.b2cRes / SG26.b2cRev * 100) + '%', 'P/E of listed pump makers'],
      ['Financial services (Arka)', n0(SG26.fsRev), gr(SG26.fy25.fsRev, SG26.fsRev), n0(SG26.fsRes), n1(SG26.fsRes / SG26.fsRev * 100) + '%', 'P/B (residual income)'],
    ], source: 'Q4FY26 presentation p.17. B2B and B2C results = PBIT; Financial services = PBT after Arka\'s own interest (incl. a ₹53 cr one-off gain).' } },
    { callout: `**So what:** KOEL is a mass-market genset maker growing into higher-value products, with two unrelated businesses attached. Almost all of the profit (₹${n0(SG26.b2bRes)} cr of ₹${n0(SG26.b2bRes + SG26.b2cRes + SG26.fsRes)} cr of segment results) comes from B2B; Arka has the largest balance sheet and the smallest return.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From the 2009 family split to a three-part group: engines, pumps and an NBFC',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, t, `${HSRC[s]?.what || s}`]), source: 'Company filings, presentations and press reports as cited' } },
    { p: `**Impact on the numbers.** The share count has been ~14.5 cr shares of ₹2 since listing (small ESOP allotments only). The October 2025 transfer of B2C to KFD breaks the standalone series: FY24 and earlier include pumps, FY25-26 do not (Screener shows ₹${n0(A.sales[A.labels.indexOf('FY24')])} cr for FY24 with pumps and ₹${n0(A.sales[A.labels.indexOf('FY25')])} cr for FY25 without). Exceptional items are small (FY25 +₹21 cr, FY26 −₹30 cr standalone, 4-6% of profit before tax), so reported EPS is a fair guide. Arka has absorbed ₹1,053 cr of KOEL equity since 2018.` },
    { callout: '**Why it matters for valuation:** KOEL\'s multiple history has two regimes. Until FY24 the market paid ~10-18x forward earnings for a low-margin engine maker with an NBFC attached; after the margin step-up, CPCB IV+ and the data-centre story it paid 25-46x. Our house rule uses the whole window since Apr-2021; the post-Apr-2024 window is shown as a sensitivity (GAM Research\'s rule on regime breaks).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Gensets for a power-hungry economy; a crowded mid-market and a data-centre niche led by Cummins India',
  blocks: [
    { p: D.industry.gensets },
    { p: D.industry.dataCentres },
    { p: `${D.industry.industrial} ${D.industry.exports}` },
    { p: `${D.industry.pumps} ${D.industry.nbfc}` },
    { p: D.industry.costs },
    { callout: '**Our read:** KOEL leads the volume market below 750 kVA, where price competition is fierce and margins are thin. The richer niche (high horsepower, data centres) is where Cummins India earns 20%+ margins; KOEL is a credible challenger there but has one hyperscale order so far.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach KOEL?', title: 'Yes for gensets and aftermarket; starting in data centres; not for exports, pumps or Arka today',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches KOEL', 'Verdict'], wide: [1], rows: [
      ['Power-backup demand (factories, buildings, infrastructure)', 'KOEL genset volumes +41% in FY26 in a market up 18%; share gains below 750 kVA in Q1FY27', '**Strong**'],
      ['Emission norms (CPCB IV+, CEV BS-V)', 'Higher prices; construction engines +44% in Q4FY26 after the BS-V change', '**Strong**, largely in the base'],
      ['Data centres', 'First hyperscale order (192 MW, HyperNext) for FY27 delivery; HHP share approaching double digits from negligible', '**Starting**: one order'],
      ['Railways, marine, defence, oil and gas', 'Railways +62% and marine +125% in Q1FY27; ONGC gas gensets; NPCIL order (milestone-based)', '**Partial**, lumpy'],
      ['Exports', 'International −11% in Q1FY27 on West Asia shipping', '**Not now**'],
      ['Farm and household pumps (KFD)', 'B2C revenue +3% in Q1FY27; exports down', '**Weak**'],
      ['Credit growth (Arka)', 'AUM +10% in FY26 but −4% in Q1FY27 (₹7,947 cr to ₹7,651 cr); Q1 PAT ₹6.9 cr', '**Not reaching profit**'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls; MOSL (07-Aug-2026)' } },
  ],
};

module.exports = { business, history, industry, tailwind };
