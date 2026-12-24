// Alembic Pharmaceuticals report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./APLLTD.ctx');
const { C, D, n0, n1, SA, SQ, QL, Q1, FY26, BL } = X;
const IND = D.industry;
const g = (a, z) => `${z >= a ? '+' : '−'}${Math.abs(Math.round((z / a - 1) * 100))}%`;

const business = {
  id: 'business', nav: 'What Alembic does', kicker: 'The business', title: 'Four businesses on one balance sheet: India brands, US generics, ex-US generics and API; the US is now the largest',
  blocks: [
    { p: `Alembic Pharmaceuticals, controlled by Vadodara's Amin family, makes and sells medicines in four quite different businesses. **India branded formulations** (₹${n0(FY26.india)} cr in FY26, 33% of sales) sells prescription brands through ~${n0(Q1.mrsIndia)} medical representatives: acute brands (antibiotics such as Azithral and Althrocin, cough and cold), specialty therapies (gynaecology, gastro, ophthalmology, cardiology, diabetes) and a fast-growing animal-health division (~22% of India sales). **US generics** (₹${n0(FY26.us)} cr, 30%) sells unbranded copies of off-patent medicines to US wholesalers: ${Q1.anda.filed} ANDAs filed, ${Q1.anda.approved} approved (incl. ${Q1.anda.tentative} tentative) and ${Q1.anda.launched} products launched by Jun-2026; since Feb-2026 it also has a small US branded business (Pivya). **Ex-US generics** (₹${n0(FY26.exUs)} cr, 20%) supplies partners in Europe, Canada, Australia, Brazil, Chile and South Africa, mostly business-to-business. **API** (₹${n0(FY26.api)} cr, 16%) sells active ingredients to other drug makers in 60+ countries (152 US DMFs) and feeds Alembic's own formulations. Everything is made in Gujarat (and Indore for India): five formulation plants and three API plants with US FDA clearance.` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by business: four similar-sized engines', unit: 'FY26 revenue (₹ crore)', x: ['India branded', 'US generics', 'Ex-US generics', 'API'], series: [{ name: 'FY26', values: [FY26.india, FY26.us, FY26.exUs, FY26.api].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'India branded', source: 'Q4FY26 presentation p.4' },
      { type: 'stacked', title: 'Mix over time: ex-US doubled, India lost share', unit: 'Revenue by business (₹ crore)', x: SA.map(s => s.fy), series: [{ name: 'India', values: SA.map(s => s.india), fmt: 'num' }, { name: 'US', values: SA.map(s => s.us), fmt: 'num' }, { name: 'Ex-US', values: SA.map(s => s.exUs), fmt: 'num' }, { name: 'API', values: SA.map(s => s.api), fmt: 'num' }], labels: 'none', source: 'Q1FY27 presentation (five-year charts); Q4FY26 presentation' },
    ] },
    { exhibit: { type: 'table', title: 'The four businesses', head: ['Business', 'What it sells', 'FY26 sales', 'Recent growth', 'Position'], wide: [1, 4], rows: [
      ['India branded', 'Acute 21%, specialty 57%, animal health 22% of India sales (Q1FY27); 13% under price control', `₹${n0(FY26.india)} cr (33%)`, `FY26 +${FY26.growth.india}%; Q1FY27 ${g(Q1.indiaPrev, Q1.india)}`, `#${Q1.ipmRank} in the IPM (${Q1.ipmSharePct}% share), #${Q1.rxRank} by prescriptions; five brands above ₹100 cr`],
      ['US generics', 'Oral solids, oncology, injectables, ophthalmics, derma; Bosutinib 180-day exclusivity from Jun-2026; Pivya (branded) from Feb-2026', `₹${n0(FY26.us)} cr (30%)`, `FY26 +${FY26.growth.us}%; Q1FY27 ${g(Q1.usPrev, Q1.us)}`, 'Price-taker; launches 15-20 products a year'],
      ['Ex-US generics', 'Partner-led supply in Europe, Canada, Australia, LatAm, South Africa; new subsidiaries and JVs (Canada, Saudi Arabia, Thailand, Philippines, Germany)', `₹${n0(FY26.exUs)} cr (20%)`, `FY26 +${FY26.growth.exUs}%; Q1FY27 ${g(Q1.exUsPrev, Q1.exUs)}`, 'Fastest-growing; ~US$40 mn a quarter (BOBCAPS)'],
      ['API', 'Bulk actives sold to regulated-market customers at premium prices (management)', `₹${n0(FY26.api)} cr (16%)`, `FY26 +${FY26.growth.api}%; Q1FY27 ${g(Q1.apiPrev, Q1.api)}`, '152 US DMFs; Chinese price competition'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls; BOBCAPS (4-Aug-2026)' } },
    { callout: '**So what:** Alembic is not a branded-generics compounder with a US side line; it is closer to a US generics and API exporter with a mid-sized Indian franchise. Two-thirds of revenue is priced in export markets, which brings volume, currency gains and price erosion. Profit swings with the US launch calendar, as FY21 (sartans) and FY27 (Bosutinib) show.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a 1907 chemical works to a 2011 demerger, a costly plant build-out, and now a pivot into US brands',
  blocks: [
    { p: 'Alembic traces its roots to 1907 in Vadodara. The pharmaceutical business was demerged from Alembic Ltd and listed in Sep-2011. The 2010s were a US decade: a US front end, direct marketing, steady ANDA filings, and from about 2015 a large investment in new FDA plants (oncology, injectables, ophthalmics, dermatology through the Aleor JV, a new oral-solids plant). COVID demand made FY21 the peak year; then US price erosion and under-used plants cut the margin by more than half. Aleor was merged into Alembic and its assets written down in FY23. The current chapter started in Jul-2025 with the purchase of Utility Therapeutics and Pivya, a branded US antibiotic for urinary infections, launched in Feb-2026.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.date, h.event, h.impact || '–']), source: 'Q1FY27 presentation (journey), AR FY26, Q4FY26 call, Screener.in; GAM' } },
    { callout: '**Our read:** management has made two big capital bets in a decade. The first (plants for US generics) arrived as the US market turned against it and still earns about the cost of capital. The second (US brands) is smaller and capex-light, but has the same feature: costs now, benefits promised later.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: India grows 8-10%, US generics trade volume for price, API faces China; exclusivities are where the money is',
  blocks: [
    { p: `${IND.ipm} ${IND.us} ${IND.api}` },
    { exhibit: { type: 'table', title: 'Industry themes and what they mean for Alembic', head: ['Theme', 'For Alembic', 'Evidence'], wide: [2], rows: [
      ['India: chronic and specialty outgrow acute', 'Its acute portfolio (21% of India) shrank 2% in Q1FY27; specialty +5%', 'BOBCAPS fig 1 (company data)'],
      ['India: animal health', 'A rare growth engine: +24% in Q1FY27, ~22% of India sales', 'Q1FY27 presentation'],
      ['US: 180-day exclusivities and limited-competition launches', 'Bosutinib exclusivity to Nov-2026; ~15 launches a year', 'Q1FY27 call'],
      ['US: price erosion on the base', 'Management expects erosion to resume; "let\'s see how much price erosion we see"', 'Q1FY27 call'],
      ['API: Chinese price pressure', 'Alembic says it does not compete at the bottom; Q1 volume-led +33%', 'Q4FY26 and Q1FY27 calls'],
      ['Peptides / GLP-1', 'Five or six peptide products in development, two filed', 'Q4FY26 call'],
    ], source: IND.src } },
    { callout: '**So what:** none of Alembic\'s markets gives it a structural tailwind it can rely on. India is growing, but its human-health portfolio is not keeping up; the US rewards the first few entrants and punishes everyone else; API is a cost game. Alembic\'s results depend on execution (launch timing, plant utilisation, field-force productivity) more than on market growth.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the market\'s growth reach Alembic? Ex-US and animal health, yes; India human health, no; the US, only through exclusivities',
  blocks: [
    { p: `India branded sales grew ${FY26.growth.india}% in FY26 and ${Math.round((Q1.india / Q1.indiaPrev - 1) * 100)}% in Q1FY27, against an Indian market growing ~8-10%; excluding animal health (+24%), human health grew only ~3% in Q1. Ex-US generics grew ${FY26.growth.exUs}% in FY26 and ${Math.round((Q1.exUs / Q1.exUsPrev - 1) * 100)}% in Q1 as Alembic added partners and markets. The US grew ${FY26.growth.us}% in FY26 and ${Math.round((Q1.us / Q1.usPrev - 1) * 100)}% in Q1, but ~10 points of Q1 was the rupee and much of the rest one exclusive launch.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue by business', unit: '₹ crore', x: QL, series: [{ name: 'India', values: SQ.map(q => q.india), fmt: 'num' }, { name: 'US', values: SQ.map(q => q.us), fmt: 'num' }, { name: 'Ex-US', values: SQ.map(q => q.exUs), fmt: 'num' }, { name: 'API', values: SQ.map(q => q.api), fmt: 'num' }], labels: 'none', source: 'Company presentations' },
      { type: 'hbar', title: 'India Q1FY27: animal health carries it', unit: 'YoY growth (%), Q1FY27', x: ['Animal health', 'Specialty', 'Acute', 'India total'], series: [{ name: 'Growth', values: [Q1.indiaMix.animal / Q1.indiaMix.animalPrev, Q1.indiaMix.specialty / Q1.indiaMix.specialtyPrev, Q1.indiaMix.acute / Q1.indiaMix.acutePrev, Q1.india / Q1.indiaPrev].map(v => Math.round((v - 1) * 1000) / 10), fmt: 'pct' }], labels: 'all', highlight: 'India total', source: 'BOBCAPS (4-Aug-2026) fig 1, company data' },
    ] },
    { exhibit: { type: 'table', title: 'Tailwind scorecard', head: ['Tailwind', 'Reaches Alembic?', 'Evidence'], wide: [2], rows: [
      ['India market growth (~8-10%)', '**No (human health)**', `India +${FY26.growth.india}% FY26, +7% Q1FY27; human health ~+3%`],
      ['Animal health', '**Yes**', '+24% in Q1FY27; ~20% a year'],
      ['US generics volume', '**Partly**', 'Volume-led growth, offset by erosion; launches decide'],
      ['US limited-competition launches', '**Yes, for now**', 'Bosutinib exclusivity to Nov-2026'],
      ['Ex-US generics demand', '**Yes**', `+${FY26.growth.exUs}% FY26, +17% Q1FY27`],
      ['Weaker rupee', '**Yes**', '~10pp of Q1 US growth; FX gains in other income'],
    ], source: 'Q1FY27 presentation and call; BOBCAPS' } },
    { callout: `**Verdict:** the tailwinds that reach Alembic are export ones (ex-US demand, a weak rupee, US exclusivities); the domestic one does not, yet. We model India ${BL.growth.india.join(' / ')}%, US ${BL.growth.us.join(' / ')}%, ex-US ${BL.growth.exUs.join(' / ')}% and API ${BL.growth.api.join(' / ')}% for FY27-29E.` },
  ],
};

module.exports = { business, history, industry, tailwind };
