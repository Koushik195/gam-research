// Aegis Vopak Terminals report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./AEGISVOPAK.ctx');
const { C, D, SQ, yr, n0, n1, pc } = X;
const B = C.business, A26 = yr('FY26'), A25 = yr('FY25');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What AVTL does: rents port tanks for liquids and charges a toll on LPG imports',
  blocks: [
    { p: `Aegis Vopak Terminals (AVTL) is India's largest third-party owner and operator of port tank terminals. It owns 22 terminals at six ports (Kandla, Pipavav, JNPA, Mangalore, Kochi, Haldia): ${n0(A26.liqCap)}k cbm of liquid tanks and 225,800 tonnes of LPG storage, plus a new 36,000 t ammonia terminal. It is a joint venture of Aegis Logistics (44.71%) and Royal Vopak of the Netherlands (42.23%), the world's largest independent tank-storage company. It does not buy or sell the products; it charges fees. In FY26 the **liquid division** earned ₹${n0(A26.liqEbitda)} cr of EBITDA on ₹${n0(A26.liqRev)} cr of revenue and the **gas division** ₹${n0(A26.gasEbitda)} cr on ₹${n0(A26.gasRev)} cr, from ${n1(A26.throughput / 1000)} mn tonnes of LPG throughput.` },
    { exhibit: { type: 'table', title: 'The business in one table (FY26 unless stated)', head: ['Line', 'Scale', 'How it earns', 'FY26'], wide: [1, 2], rows: [
      ['Liquid terminals', `${n0(A26.liqCap)}k cbm at 6 ports (Kandla 952k); JNPA +318k cbm under way`, 'Tanks hired out per cbm a year whether used or not; ~₹3,000/cbm blended, ~₹6,000 at JNPA', `Revenue ₹${n0(A26.liqRev)} cr, EBITDA ₹${n0(A26.liqEbitda)} cr (${A26.liqMargin}%)`],
      ['LPG terminals', '225,800 t static; cryogenic tanks at Mangalore (82,000 t) and Pipavav (48,000 t) take whole VLGCs', 'Throughput fee ~₹1,175-1,200 a tonne, the same at every terminal; product stays 3-4 days', `Revenue ₹${n0(A26.gasRev)} cr, EBITDA ₹${n0(A26.gasEbitda)} cr (${A26.gasMargin}%)`],
      ['Ammonia (new)', '36,000 t at Pipavav, commissioned Aug-2026', 'Take-or-pay with Hindustan Zinc for ~a third; realisation 2.5-3x LPG per tonne', 'Not yet earning'],
      ['Group customers', 'Aegis Logistics, Aegis Gas (LPG), Sea Lord Containers', 'Throughput and storage at arm\'s length', '~₹146 cr, ~16% of revenue'],
    ], source: 'AR FY26 Notes 35-36 and MD&A; Q1FY27 presentation and call' } },
    { callout: '**The model in one line:** revenue ≈ tank capacity × rent per cbm + LPG tonnes × ~₹1,200. Both are fees, so margins are ~75% and do not move with commodity prices. Growth comes only from more tanks, better locations and more tonnes through the LPG terminals, which is why AVTL spends heavily and why the stock is a bet on a capex plan several times its current size.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a 2021 joint venture assembled from group assets, listed in Jun-2025',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and their impact on the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['Nov-2021', 'Aegis and Royal Vopak form the joint venture around Aegis terminals (462k cbm of liquids at formation)', 'FY23 is the first full year: revenue ₹353 cr, profit nil'],
      ['FY23-FY25', 'Liquid capacity bought and built: 462k cbm (Nov-21) to 1,498k cbm by Dec-24, mostly acquisitions at Kandla', 'Revenue ₹353 cr → ₹789 cr (restated); borrowings ₹4,018 cr by Mar-25'],
      ['2-Jun-2025', 'IPO: ₹2,800 cr fresh issue at ₹235 (2.37x subscribed); listing-day close ₹241.95', '₹2,016 cr of debt repaid: FY26 interest ₹110 cr vs ₹193 cr'],
      ['Jun-Jul 2025', 'Mangalore 82,000 t cryogenic LPG terminal bought from Sea Lord Containers (group) for ₹671 cr with IPO money; Pipavav 48,000 t tank added', 'LPG capacity 4.5x since the JV; depreciation +40% in FY26'],
      ['Nov-2025 / Jan-2026', '96% of Aegis Terminal Pipavav (ammonia) bought at par; 75% of Hindustan Aegis LPG (Haldia) for ₹1,031.77 cr from Aegis Gas and Vopak', 'FY25-26 restated (common control); minorities ₹31 cr in FY26'],
      ['Late Feb-2026', 'Middle East war; India\'s LPG imports fall ~50% in March', 'Throughput 1.0 mn t (Q4FY26) → 0.9 mn t (Q1FY27)'],
      ['FY26', '₹1,690 cr of listed NCDs; India Ratings outlook to Positive', 'Borrowings incl. leases ₹3,731 cr at Mar-26'],
      ['Q1FY27', 'Ammonia terminal commissioned; JNPA 52,000 t LPG tank and Kochi +49,577 cbm approved; Itochu holds 10% of the ammonia company', 'New product line; capex rises'],
    ], source: 'AR FY26; post-issue report; Q4FY26 and Q1FY27 presentations and calls' } },
    { p: 'Two things follow from this history. First, the reported growth since FY23 is mostly bought and built capacity, not higher prices. Second, much of it was bought from the promoter group: the Mangalore terminal, the Pipavav tank and HALPG came from Aegis companies at prices set inside the group, and the group will keep building and selling terminals to AVTL. Investors are relying on the audit committee and the independent directors to keep those prices fair.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: LPG imports and chemical trade need port tanks; pipelines decide who fills them',
  blocks: [
    { p: `${D.industry.lpg} ${D.industry.war}` },
    { p: `${D.industry.liquids} ${D.industry.evacuation}` },
    { pair: [
      { type: 'column', title: 'LPG throughput: back below 1 mn t a quarter in the war', unit: 'LPG throughput (000 t)', x: SQ.map(q => q.q), series: [{ name: 'Throughput', values: SQ.map(q => q.throughput), fmt: 'num' }], labels: 'all', source: 'Company presentations. Q1-Q3FY26 as first reported (excluding HALPG, ~0.25-0.3 mn t a quarter); Q4FY26 and Q1FY27 include it.' },
      { type: 'column', title: 'Liquid revenue up every quarter: +31% y/y in Q1FY27', unit: 'Liquid terminal revenue (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Liquids', values: SQ.map(q => q.liqRev), fmt: 'n1' }], labels: 'all', source: 'Company presentations (restated)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach AVTL? LPG imports and pipelines yes; the war, only as a delay',
  blocks: [
    { verdicts: [
      ['India\'s LPG imports (~4-5% a year)', 'Reaches it', 'New VLGC-capable cryogenic tanks take share from older, slower terminals; FY26 throughput 3.9 mn t (+18%)', 'AVTL can grow faster than the market, as long as imports flow.'],
      ['The 2026 war', 'Headwind, temporary', `Throughput ${n1(SQ[4].throughput / 1000)} mn t in Q1FY27 vs ${n1(SQ[3].throughput / 1000)} in Q4FY26; gas revenue ${pc((SQ[4].gasRev / X.C.q1fy27.gasRevPrev - 1) * 100)} y/y; no windfall (fees are fixed)`, 'Delays the volume ramp by a year; does not break it.'],
      ['Cross-country LPG pipelines', 'Reaches it', 'Jamnagar-Loni live; Kandla-Gorakhpur at Kandla and Pipavav and Haldia-Panagarh due in FY27; Mangalore-Hassan FY28', 'The main driver of FY28E throughput (+30%).'],
      ['Chemical and fuel trade', 'Reaches it', 'Liquids +28% in FY26, +31% in Q1FY27; JNPA earns twice the blended rate', 'Steady, capex-led growth at good rates.'],
      ['PNG push and fewer subsidised refills', 'Small headwind', 'Management: no visible effect; India is 60% rural', 'Matters for long-run LPG demand, not for FY27-29.'],
      ['Ammonia and energy transition', 'Too early', 'Terminal live; Hindustan Zinc take-or-pay; L&T MoU at Kandla', 'An option; ~₹100 cr of revenue by FY29E in our model.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company presentations and calls; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
