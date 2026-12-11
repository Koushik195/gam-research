// Graphite India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./GRAPHITE.ctx');
const { C, D, n0, n1, A26, yr, price, ebSep } = X;
const B = C.business, H = C.history, I = D.industry, IN = C.industry, Y25 = yr('FY25');
const pctOf = (v, t) => n1(v / t * 100) + '%';

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Graphite electrodes for electric-arc steel: ~90% of revenue and all of the swing in profit',
  blocks: [
    { p: `Graphite India (GIL), part of the Kolkata-based K K Bangur group, turns needle coke and pitch into graphite electrodes: rods up to tree-trunk thickness that carry the current which melts scrap in an electric-arc furnace (EAF). The rod is eaten away as it works (roughly 1.5-2 kg per tonne of steel), so demand follows how much EAF steel is made. GIL has ${n0(B.capacityT)} tonnes a year of electrode capacity at Durgapur and Nashik and focuses on large-diameter ultra-high-power (UHP) grades. It reports three segments. **Graphite and Carbon** (₹${n0(A26.geRev)} cr in FY26, ${pctOf(A26.geRev, A26.consRev)} of revenue; PBIT ₹${n0(A26.geEbit)} cr): electrodes, calcined petroleum coke (mostly for its own use), carbon paste and impervious graphite equipment for chemical plants. **Steel** (₹${n0(A26.steelRev)} cr; PBIT ₹${n0(A26.steelEbit)} cr): Powmex high-speed and alloy steel. **Others** (₹${n0(A26.othRev)} cr in FY26, ₹${n0(Y25.othRev)} cr in FY25): power sales and the German speciality and coating units, which are being closed. Standalone exports were ₹1,139 cr in FY26 (₹791 cr in FY25); management says about a third of electrode output is exported, mostly priced delivered.` },
    { exhibit: { type: 'table', title: 'FY26 by segment (consolidated, ₹ crore)', head: ['Segment', 'FY25 revenue', 'FY26 revenue', 'FY25 PBIT', 'FY26 PBIT', 'What is in it'], wide: [5], rows: [
      ['Graphite and Carbon', n0(Y25.geRev), n0(A26.geRev), n0(Y25.geEbit), n0(A26.geEbit), 'Electrodes, CPC, carbon paste, graphite equipment'],
      ['Steel', n0(Y25.steelRev), n0(A26.steelRev), n0(Y25.steelEbit), n0(A26.steelEbit), 'Powmex high-speed and alloy steel (3,193 t)'],
      ['Others', n0(Y25.othRev), n0(A26.othRev), n0(Y25.othEbit), n0(A26.othEbit), 'Power; German speciality/coating (closing); General Graphene'],
      { hl: true, cells: ['**Total (after inter-segment)**', `**${n0(Y25.consRev)}**`, `**${n0(A26.consRev)}**`, '**240**', '**182**', 'Before unallocated treasury income and finance cost'] },
    ], source: 'Q4FY26 earnings presentation (28-May-2026) p.15. Segment results are after depreciation, so we model the group as one line.' } },
    { exhibit: { type: 'table', title: 'Other assets that matter to the value', head: ['Holding', 'Stake', 'Book (₹ cr, Mar-26)', 'What it is'], wide: [3], rows: [
      ['GrafTech International (NYSE)', '9.79%', n0(C.investments.graftech.bookMar26), 'The largest Western electrode maker, a competitor; bought in FY26, ₹242 cr fair-value loss in Q4FY26'],
      ['National Stock Exchange of India (unlisted)', '15 lakh shares', '290', 'Fair-valued yearly'],
      ['Godi India (lithium-ion cells)', '45.76%', '30', 'Associate; a GIL director sits on its board'],
      ['General Graphene Corporation (US)', '60.25%', 'Consolidated', '~USD27 mn invested; little revenue (Emkay)'],
      ['Treasury portfolio (mutual funds, bonds, VC funds, listed equities)', '–', '~3,550', 'Mostly fair value through profit'],
    ], source: 'AR FY26 consolidated note 7; Emkay notes (4-Aug and 15-Sep-2026)' } },
    { callout: `**So what:** this is one product (electrodes) with one swing factor (the spread over needle coke and power) attached to a large investment portfolio. Of our ₹${n0(ebSep)} cr of Sep-28E EBITDA almost all is electrodes; the rest of the value is the ₹3,939 cr of net cash.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A 2018 windfall, seven lean years, a land sale and a stake in a rival',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1974', H.founding, 'Scale and a debt-free culture'],
      ['FY18-FY19', H.supercycle, 'The treasury was built from these two years; the market still remembers the peak'],
      ['FY20-FY21', 'Electrode prices fell back after the shortage', 'Operating EBITDA −₹86 cr (FY20) and −₹215 cr (FY21) on Screener; profit carried by other income'],
      ['FY23-FY24', H.germany, 'German electrode output gone; Others segment shrinks'],
      ['Aug-2023', H.landSale, 'One-off; stripped from our EPS history'],
      ['FY24-FY26', 'Inventory written down to net realisable value: ₹37 cr (Mar-23) → ₹328 cr (Mar-24) → ₹113 cr (Mar-25) → ₹47 cr (Mar-26) → ₹24 cr (Jun-26)', 'FY24 EBITDA hit by ₹292 cr; FY25 and FY26 lifted by ₹215 cr and ₹66 cr of releases'],
      ['FY26', H.graftech, 'Treasury income volatility; a strategic angle on a weakened rival'],
      ['FY26-FY27', `${C.business.expansion}`, 'First volume growth beyond 80,000 t since the boom'],
      ['2026', H.sgam, 'Could transform the balance sheet; not in our forecasts'],
    ], source: 'Company presentations (Q2FY24, Q4FY26, Q1FY27); AR FY24-FY26; Screener.in; Emkay NDR note (15-Sep-2026)' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A concentrated industry with China as the swing supplier; supply is tightening in 2026',
  blocks: [
    { p: `${I.product} ${I.cycle}` },
    { p: `${I.now} ${IN.trade}` },
    { p: D.competition },
    { exhibit: { type: 'table', title: 'Steel output, Jan-Jun 2026 (million tonnes)', head: ['Region', 'H1 2026', 'H1 2025', 'Change'], rows: [
      ['World (69 countries)', '931.7', '934.3', '−0.3%'], ['China', '500.0', '514.8', '−2.9%'], ['India', '87.0', '80.9', '+7.5%'], ['North America', '56.5', '53.2', '+6.2%'], ['European Union', '65.4', '65.4', '0.0%'],
    ], source: 'World Steel Association, as shown in the Q1FY27 presentation (4-Aug-2026) p.5' } },
    { callout: '**So what:** demand is steady rather than strong; what has changed is supply. GrafTech\'s Mexico exit, US duties on Chinese electrodes and the closure of high-cost capacity are the ingredients of a price recovery. A 2018-style shortage needs Chinese supply to disappear too, and nothing in 2026 suggests that.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the steel-decarbonisation tailwind reach Graphite India? Slowly, through volume',
  blocks: [
    { verdicts: [
      ['EAF share of steel rising (decarbonisation)', 'Reaches it, slowly', 'Indian integrated mills adding EAFs alongside DRI and scrap (chairman, Q1FY27); US EAF use rising (Emkay).', 'Supports utilisation of the new 25,000 t; does not by itself lift prices.'],
      ['India steel growth (+7.5% in H1 2026)', 'Reaches it', 'Home market ~two-thirds of electrode volume; utilisation 97-104% in Q4FY26-Q1FY27.', 'Volume yes; price is set globally.'],
      ['Western capacity closures (GrafTech Mexico)', 'Reaches it', '51 kt removed; GrafTech announced 30%+ increases.', 'The main reason for our margin recovery; not yet in realised prices.'],
      ['Trade protection (US CVD on China)', 'Mixed', 'Helps against China; but the US is also investigating Indian electrodes (management expects 0-5% duty).', 'A risk to the US export book.'],
      ['EV batteries (anode material)', 'Not yet', 'Pilot plant pending; China ~97% of supply.', 'Optionality, with large capital at risk.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Q1FY27 presentation; AR FY26; Emkay notes (4-Aug and 15-Sep-2026); GAM' },
    { callout: `**Verdict:** the tailwind is real but slow; the near-term driver is the supply side. At ₹${n0(price)} the market already prices a recovery in margins to about our numbers.` },
  ],
};

module.exports = { business, history, industry, tailwind };
