// Adani Power report, part 2: what it does, history and corporate actions, the industry, and the demand test.
const X = require('./ADANIPOWER.ctx');
const { C, D, SA, n0, n1, EV_EVENTS } = X;
const PL = C.business.plants, org = PL.filter(p => p[3] === 'organic'), acq = PL.filter(p => p[3] === 'acquired');
const mw = l => l.reduce((s, p) => s + p[1], 0);
const yr = f => SA.find(a => a.fy === f);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest private coal-power fleet: 18.3 GW in 13 plants, ~95% sold under long-term contracts',
  blocks: [
    { p: `Adani Power generates electricity from coal and sells it mostly to state electricity distribution companies (discoms) under 25-year power purchase agreements (PPAs). It owns ${n0(mw(PL))} MW of coal plants plus a 40 MWp solar plant: ${n0(mw(org))} MW it built (Mundra, Tiroda, Kawai, Godda) and ${n0(mw(acq))} MW it bought out of insolvency or distress since 2019. About 95% of capacity is contracted; the rest sells on the power exchanges at merchant prices. In FY26 it sold ${n0(yr('FY26').salesMu / 1000)} BU at ${yr('FY26').plf}% PLF (plant load factor: output as a share of the maximum).` },
    { exhibit: { type: 'table', title: 'The fleet (operating, Jun-2026)', head: ['Plant', 'MW', 'Units, buyers and fuel'], wide: [2], rows: [
      ...PL.map(p => [p[0] + (p[3] === 'acquired' ? ' *' : ''), n0(p[1]), p[2]]),
      { hl: true, cells: ['**Total coal**', `**${n0(mw(PL))}**`, '7,400 MW subcritical, 9,290 MW supercritical, 1,600 MW ultra-supercritical; plus 40 MWp solar (Bitta)'] },
    ], source: 'Investor presentation (Aug-2026); AR FY26; Q1FY27 call. * acquired.' } },
    { h: 'How a coal plant earns money under a PPA' },
    { p: 'A PPA tariff has two parts. The **capacity charge** is fixed: it is paid if the plant is available to run (typically 85% of the time), whether or not the buyer takes power, and it covers debt, depreciation, fixed costs and the return on equity. The **energy charge** passes the fuel cost through at an agreed efficiency. So on contracted volumes the buyer carries the coal-price risk and Adani Power earns a utility-like return, as long as the plant is available and the buyer pays. On merchant volumes (~4 BU of 29 BU in Q1FY27) the company keeps the price risk and the upside: merchant realisation was ₹7.04/kWh in Q1FY27 against ₹5.93/kWh on PPAs.' },
    { pair: [
      { type: 'column', title: 'PPA vs merchant realisation (₹/kWh)', unit: '₹ per kWh', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'PPA', values: [4.75, 6.46, 6.00, 5.60, 5.53, 5.93], fmt: 'n2' }, { name: 'Merchant', values: [3.83, 6.98, 6.92, 5.93, 5.30, 7.04], fmt: 'n2' }], labels: 'none', source: 'Investor presentation (Aug-2026)' },
      { type: 'line', title: 'Availability ~90%; PLF set by demand', unit: '%', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Availability', values: [95, 94, 92, 91, 89], fmt: 'pct0' }, { name: 'PLF', values: [52, 48, 65, 71, 67], fmt: 'pct0' }], labels: 'all', min: 0, max: 100, source: 'Investor presentation (Aug-2026)' },
    ] },
    { p: `**Fuel.** Domestic-coal plants (Tiroda, Kawai, the Chhattisgarh and MP plants) buy from Coal India subsidiaries under fuel supply agreements, which cover 87% of domestic-coal capacity. Mundra, Udupi and Godda burn imported coal; for Mundra, years of disputes over Indonesian coal prices ended in compensatory tariffs and change-in-law awards, the source of much of the FY20-FY26 one-time income. Coal moves through group logistics (Adani Ports; ~74 MTPA handled). **Godda** (1,600 MW) sells all its output to Bangladesh's BPDB under a 25-year PPA backed by a Bangladesh sovereign guarantee; Q1FY27 revenue ₹2,473 cr. Payments have lagged: ~US$400 mn was overdue at end-June 2026, with collections of ~US$100 mn a month, and disputed items go to an expert appointed through the Singapore International Arbitration Centre.` },
    { callout: '**So what:** most of the fleet earns a regulated-style return on contracts, which makes earnings steadier than a pure merchant generator, but the profit pool depends on three things the company does not fully control: state demand (PLF), merchant prices, and whether discoms and Bangladesh pay on time.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Built at Mundra, rescued by regulatory awards, grown by buying distressed plants',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['2009-2014', 'Mundra (4,620 MW), Tiroda (3,300 MW) and Kawai (1,320 MW) built', 'Large debt on imported-coal plants whose PPA tariffs did not cover coal costs: losses for years (FY20 net loss ₹2,275 cr)'],
      ['Jul/Aug-2019', 'Raigarh (600 MW) and Raipur (1,370 MW) bought for ₹1,204 cr and ₹3,530 cr', 'EBITDA ₹(97) cr and ₹210 cr in the first year; ₹1,114 cr and ₹2,351 cr in FY26'],
      ['FY20-FY26', 'Regulators and courts settle change-in-law and compensatory-tariff claims (Mundra, Rajasthan, Maharashtra, Haryana and others)', '₹30,500 cr of one-time income incl. carrying cost; net debt ₹53,000 cr (FY20) → ₹26,545 cr (FY24)'],
      ['Mar-2022', 'Mahan Energen (1,200 MW) bought for ~₹2,500 cr', 'EBITDA ₹549 cr (FY22) → ₹1,599 cr (FY26)'],
      ['2022', 'Plant subsidiaries (Tiroda, Udupi, Raipur, Raigarh among them) amalgamated into APL', 'Simpler structure; one balance sheet. Land titles still being transferred (AR FY26)'],
      ['Apr/Jun-2023', 'Godda (1,600 MW) starts supplying Bangladesh', 'Step change in continuing EBITDA: ₹8,540 cr (FY23) → ₹18,789 cr (FY24)'],
      ['Jan-2023', 'Short-seller report on the Adani group', `Stock ₹${n1(EV_EVENTS.hb0)} (20-Jan-2023) → ₹${n1(EV_EVENTS.hbLow)} (24-Feb-2023), −${Math.round((1 - EV_EVENTS.hbLow / EV_EVENTS.hb0) * 100)}% (split-adjusted weekly closes)`],
      ['Sep-2024 to Jul-2025', 'Korba (600 MW + 1,320 MW under construction), Tuticorin (1,200 MW, 49%) and Butibori (600 MW) acquired', 'Capacity 15,250 → 18,150 MW; acquisitions ₹9,546 cr (FY25-FY26)'],
      ['Nov-2024', 'US DOJ indictment and SEC complaint name an APL non-executive director; APL not named', `Stock ₹${n1(EV_EVENTS.doj0)} → ₹${n1(EV_EVENTS.doj1)} in a week, back to ₹${n1(EV_EVENTS.doj2)} the week after`],
      ['FY25-FY26', 'Promoter-held perpetual securities redeemed', '₹7,315 cr repaid; ₹2,225 cr of distributions'],
      ['Sep-2025', '1:5 share split (record date 22-Sep-2025)', '1,928.5 cr shares of ₹2'],
      ['2024-2026', 'New 25-year PPAs won: Maharashtra, UP, MP, Bihar, Assam', '12.6 GW of the 19.3 GW awarded by states; 23.7 GW pipeline'],
      ['May/Jun-2026', 'Jaiprakash Associates\' power assets bought for ₹4,194 cr', '24% of JPVL (2,220 MW), Churk 180 MW, 11.49% of Prayagraj Power'],
    ], source: 'AR FY26; investor presentation (Aug-2026); Q4FY26 and Q1FY27 presentations; Screener.in price history' } },
    { callout: '**Read-across:** net debt fell by ~₹26,500 cr from FY20 to FY24, about the same as the one-time regulatory income booked in those years (₹25,924 cr before tax): the repair came from winning old disputes as much as from operations. That source has largely run dry (₹1,386 cr in Q1FY27, mostly a revision of old energy charges). The next decade has to be paid for by plants that do not exist yet.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'India is building coal plants again: ~97 GW needed by the government\'s own estimates, 19.3 GW awarded in two years',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.economics}` },
    { exhibit: { type: 'table', title: 'What drives thermal power economics (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for Adani Power'], wide: [1], rows: [
      ['Peak demand', 'Projected 388 GW; renewables alone cannot meet evening peaks', 'Positive: states are signing 25-year thermal PPAs again'],
      ['New PPA tariffs', 'Capacity charges ₹3.6-4.3/kWh in FY25-FY26 awards (₹2.89 in 2021)', 'Positive: higher fixed returns on new units'],
      ['Merchant prices', 'Q1FY27 ₹7.04/kWh after the Middle East disruption; FY26 ₹5.30', 'Volatile: ~14% of Q1 volume'],
      ['Imported coal', 'Prices up after the Middle East disruption (Q1FY27 fuel cost +30%)', 'Mostly passed through on PPAs; squeezes merchant margins'],
      ['Discom payments', 'Receivables 85% from discoms and BPDB; LC cover ₹3,037 cr', 'Improving, but late-payment interest is part of income'],
      ['Climate policy and finance', 'Environmental rules tightening; group-level scrutiny noted as a threat (AR FY26 SWOT)', 'Negative over the long run; raises funding cost risk'],
    ], source: 'AR FY26 MD&A; investor presentation (Aug-2026); Q1FY27 call and presentation' } },
    { p: D.competition },
    { callout: '**So what:** the demand case for new thermal capacity is the strongest in a decade and Adani Power is winning most of it. The catch is that these are competitive auctions: the winner earns a contracted return on a ~₹10 cr/MW plant, not a windfall.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Demand test', kicker: 'Tailwind test', title: 'Does India\'s power shortage reach Adani Power\'s shareholders? Volume yes; returns only at regulated levels',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Adani Power', 'Verdict'], wide: [1], rows: [
      ['Demand growth', `Units sold ${n0(yr('FY23').salesMu)} MU (FY23) → ${n0(yr('FY26').salesMu)} MU (FY26); Q1FY27 +17% with PLF 78%`, 'Reaches: volumes up'],
      ['New thermal contracts', '12.6 GW of 19.3 GW won; 13,320 MW tied in the pipeline', 'Reaches: growth secured'],
      ['Higher tariffs on new PPAs', '₹3.6-4.3/kWh capacity charges, but each MW costs ~₹10 cr to build', 'Partly: return set by the bid, not by scarcity'],
      ['Merchant price spikes', 'Q1FY27 merchant ₹7.04/kWh; FY26 ₹5.30', 'Temporary: ~5% of capacity is open'],
      ['Cheap acquisitions', 'Raipur, Raigarh, Mahan, Korba at ~₹3.5 cr/MW turned around', 'Reached: but the supply of distressed plants is thin now'],
    ], source: 'Company presentations; Q1FY27 call; MOFSL (3-Sep-2026)' } },
    { callout: '**Verdict:** the shortage turns into volume and a long, contracted growth runway. It does not turn into unusual returns: new capacity is won in auctions at capacity charges that pay back ~₹10 cr/MW over 25 years. That is good business at the right price; the question in the valuation chapter is whether ₹204 is that price.' },
  ],
};

module.exports = { business, history, industry, tailwind };
