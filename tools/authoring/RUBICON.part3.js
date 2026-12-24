// Rubicon Research report, part 3: US portfolio and specialty (concentration), the R&D engine, plants & compliance, Arinna/India.
const X = require('./RUBICON.ctx');
const { C, F, A, AS, n0, n1, BL, US, ROW, YRS, SA, SQ, FY26, Q1, RDP, rdMult28, rdMult29, ai } = X;
const RP = C.rdProductivity, AK = C.annualKpis;

const portfolio = {
  id: 'portfolio', nav: 'US portfolio & specialty', kicker: 'US business (99% of revenue)', title: 'The US portfolio: 76 products on the market, specialty now 36% of gross profit; spread across products, concentrated in buyers',
  blocks: [
    { p: `Rubicon's US revenue was ₹${n0(FY26.geography.usa)} cr in FY26 (~USD210 mn) and USD${Q1.usdRevenueMn} mn in Q1FY27 (+${Q1.usdGrowthPct}% YoY). The product list is broad and getting broader: the top five products brought 56% of revenue in FY23 and 34% in FY26 (39% in Q1FY27), the top ten 77% and 53%. What has changed is the mix. **Specialty** products (no more than one competitor for a year after launch) went from 3 products and 13% of gross profit in FY23 to 21 products and 27% in FY26, 32.8% in Q4FY26 and 36% in Q1FY27; after the Validus brand costs (₹${n0(FY26.specialty.validusOpex)} cr) they contributed ₹${n0(FY26.specialty.contribution)} cr in FY26. In the older generics Rubicon has won share as a late entrant: #1 by volume in six products launched in FY19-24 against 3-8 rivals each (IQVIA, via the company). The company declines to name its specialty products or split the pipeline.` },
    { pair: [
      { type: 'column', title: 'Product concentration falling: top five 56% (FY23) to 34-39%', unit: 'Share of revenue (%)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Top 5 products', values: [56, ...SA.map(s => s.top5Pct), Q1.top5Pct], fmt: 'pct' }, { name: 'Top 10 products', values: [77, ...SA.map(s => s.top10Pct), Q1.top10Pct], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck (approvals and concentration)' },
      { type: 'column', title: 'Approvals and launches: 12-14 a year; 76 products sold', unit: 'Number', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Approvals in the year', values: SA.map(s => s.approvals), fmt: 'num' }, { name: 'Products commercialised (cumulative)', values: SA.map(s => s.commercialised), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck' },
    ] },
    { h: 'Concentration: in buyers, not products' },
    { p: `Five customers took 72% of FY26 revenue (19%, 16%, 13%, 13% and 11%; the same 72% in FY25). They are not named, but in US generics they are the large wholesalers and pharmacy buying groups that buy for most of the market. This is normal for an Indian generics exporter of Rubicon's size, but it puts the bargaining power with the buyer: the gross-to-net deductions (chargebacks, rebates, returns) were ₹${n0(-FY26.grossToNet.chargebacksRebates - FY26.grossToNet.returns)} cr in FY26, ~54% of the contracted price. Losing one buyer's contract on a few products is a routine risk; losing a buyer outright is not, and is the core of our bear case.` },
    { callout: `**Our read:** the business is more diversified than a 72% customer figure suggests (the top five products together bring 39% of revenue) and less than a 76-product list suggests (one market, one channel). We model US revenue growth of +${BL.growth.us[0]}% in FY27 (Q1 run-rate plus launches), +${BL.growth.us[1]}% in FY28 and +${BL.growth.us[2]}% in FY29 as Pithampur and New Jersey add capacity, giving US revenue of ₹${US.map(n0).join(' / ')} cr.` },
  ],
};

const rnd = {
  id: 'rnd', nav: 'The R&D engine', kicker: 'R&D', title: 'The R&D engine: ~11% of revenue, fully expensed, and on the company\'s yardstick each rupee has brought 3-6 rupees of revenue three years later',
  blocks: [
    { p: `Rubicon spends ~11% of revenue on R&D (₹${n0(FY26.rd)} cr in FY26, ₹${n1(Q1.rd)} cr in Q1FY27) with 240+ people in Thane and Toronto, and expenses all of it; it guides ₹500 cr+ over the nine quarters FY26-Q1FY28 (₹251 cr spent in the first five). Management measures **R&D productivity** as the revenue added three years after a base year, divided by the R&D spent in the nine quarters before. The multiple has risen from 3.3x to 5.9x, and the CEO called "five and five plus" a fair assumption (2-Jun-2026). The measure flatters a little: it credits all revenue growth, including pricing, channel stocking and the Validus purchase, to past R&D.` },
    { exhibit: { type: 'table', title: "R&D productivity: the company's yardstick (₹ crore)", head: ['R&D spend period', 'Spend', 'Base year (revenue)', 'Year +3 (revenue)', 'Revenue added', 'Multiple'], rows: [
      ...RP.map(r => [r.spend, n0(r.spendCr), `${r.base} (${n0(r.baseCr)})`, `${r.target} (${n0(r.targetCr)})`, n0(r.targetCr - r.baseCr), `${r.multiple}x`]),
      { hl: true, cells: ['**FY24 + FY25 + Q1FY26 → FY28E (GAM)**', `**${RDP.spend28}**`, `FY25 (${n0(RDP.base25)})`, `FY28E (${n0(US[1] + ROW[1] - 108)} ex-India)`, n0(US[1] + ROW[1] - 108 - RDP.base25), `**${n1(rdMult28)}x**`] },
      { hl: true, cells: ['**FY25 + FY26 + Q1FY27 → FY29E (GAM)**', `**${RDP.spend29}**`, `FY26 (${n0(RDP.base26)})`, `FY29E (${n0(US[2] + ROW[2] - 128)} ex-India)`, n0(US[2] + ROW[2] - 128 - RDP.base26), `**${n1(rdMult29)}x**`] },
    ], source: 'Q1FY27 deck (R&D productivity slide; FY27 = Q1 annualised ex-Arinna); GAM estimates (our revenue less India)' } },
    { pair: [
      { type: 'column', title: 'R&D: ₹107 cr (FY24) to ₹194 cr (FY26), ~11% of revenue', unit: 'R&D (₹ crore)', x: SA.map(s => s.fy), series: [{ name: 'R&D', values: SA.map(s => s.rd), fmt: 'num' }], labels: 'all', source: 'Company decks' },
      { type: 'column', title: 'R&D productivity: 3.3x to 5.9x; our forecasts imply 5.1x and 4.2x', unit: 'Revenue added ÷ lagged R&D (x)', x: ['→FY24', '→FY25', '→FY26', '→FY27 (Q1 ann.)', '→FY28E', '→FY29E'], series: [{ name: 'Multiple', values: [...RP.map(r => r.multiple), Math.round(rdMult28 * 10) / 10, Math.round(rdMult29 * 10) / 10], fmt: 'x' }], labels: 'all', highlight: '→FY29E', source: 'Q1FY27 deck; GAM' },
    ] },
    { callout: `**What our forecasts assume:** a multiple of ${n1(rdMult28)}x for FY28 and ${n1(rdMult29)}x for FY29, against 5.5-5.9x for the last two windows and management's "five and five plus". We stay below management for FY29 to allow for slower launches from the new plants and of branded and nasal products, and because the measure itself has moved between 3.3x and 5.9x. At 5.5x FY29E revenue would be ~₹${n0((RDP.base26 + 5.5 * RDP.spend29 + 128) / 10) * 10} cr, ~${Math.round(((RDP.base26 + 5.5 * RDP.spend29 + 128) / F.sales[2] - 1) * 100)}% above ours: that is the bull case's growth.` },
  ],
};

const capY = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const plants = {
  id: 'plants', nav: 'Plants & compliance', kicker: 'Manufacturing', title: 'Plants and compliance: a clean US inspection record at Ambernath; two new plants (Pithampur, New Jersey) to cut reliance on outside manufacturers from CY2027',
  blocks: [
    { p: 'Rubicon makes most of its products at **Ambernath** (tablets and capsules, 6 bn+ units a year, and one of the world\'s largest single-site nasal-spray capacities, 50 mn+ vials) and **Satara** (oral liquids, bought from Cipla\'s Meditab in 2021). Demand outran capacity in FY26: more volume went to contract manufacturers, which pulled the gross margin from 69.0% (FY25) to 66.5%. Two plants are being added. **Pithampur** (oral solids, hormones, topicals; bought from Alkem for ₹149 cr in FY26) had an unannounced USFDA inspection in Jul-2026 that ended with a Form 483 of two procedural observations; the company has responded and expects commercial ramp-up from Q1CY27. **East Brunswick, New Jersey** (bought out of a US bankruptcy for USD2.9 mn in Jul-2026, next to its US warehouse) will make specialty and US-government products from CY2027.' },
    { exhibit: { type: 'table', title: 'Sites and inspection record', head: ['Site', 'What it makes', 'Status'], wide: [1, 2], rows: C.profile.sites.map(s => [s.site, s.what, s.status]), source: 'Q1FY27 deck (compliance slides); AR FY26; exchange filing of 3-Jul-2026' } },
    { pair: [
      { type: 'column', title: 'Capex: ₹44-71 cr a year to FY25, ₹229 cr in FY26 (Pithampur)', unit: '₹ crore', x: [...capY, ...YRS], series: [{ name: 'Operating cash flow', values: [...capY.map(y => A.cfo[ai(y)]), ...F.cfo.map(Math.round)], fmt: 'num' }, { name: 'Capex (FY27E incl. Arinna and NJ)', values: [...capY.map(y => A.capex[ai(y)]), ...F.capex], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'Gross margin: 69% (FY25) to 66.5% (FY26) on outsourcing, back to 66% in Q1', unit: 'Gross profit ÷ revenue (%)', x: SQ.map(q => q.q), series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMarginPct), fmt: 'pct' }], labels: 'all', min: 55, max: 75, source: 'Company decks (rupee gross profit ÷ revenue; the deck\'s own % excludes other operating revenue)' },
    ] },
    { callout: `**What it means:** the new plants should lift the gross margin once they are approved and full, but they cost money first: ₹${n0(Q1.balance.preRevenueCapital)} cr of capital was "pre-revenue" at Jun-2026 (Pithampur ₹150 cr, a new niche-dosage facility ₹28 cr, Arinna ₹176 cr). Management guides capex of "close to INR300 crores" over the next couple of years; we model ₹${F.capex.map(n0).join(' / ')} cr in FY27-29E (FY27E includes ₹176 cr for Arinna and ~₹25 cr for New Jersey, which the engine can only book as capex). A warning letter at Ambernath, which makes most of the revenue, is the single largest operational risk.` },
  ],
};

const india = {
  id: 'india', nav: 'Arinna & India', kicker: 'India (new)', title: 'Arinna: a ₹176 cr entry into Indian CNS brands; small, unprofitable at first, and a test of capital allocation',
  blocks: [
    { p: `On 30-Apr-2026 Rubicon bought 85% of Arinna Lifesciences for ₹${n0(C.arinna.considerationCr)} cr (enterprise value ~₹200 cr for 100%): an Indian branded-formulations company with 60 brands in CNS, ~160 medical reps and ~4,000 active prescribers; its founder stays as MD with 15%. Arinna added ₹${n1(C.arinna.q1Revenue)} cr of revenue in May-Jun 2026 and no material EBITDA. Management's plan is to fix its growth levers in FY27, grow faster than the Indian market in FY28 and turn to profitability after. The pre-acquisition revenue and profit were not disclosed. We model India and other markets at ₹${ROW.map(n0).join(' / ')} cr in FY27-29E (₹${n0(FY26.geography.india + FY26.geography.others)} cr in FY26), assuming ~₹6 cr a month from Arinna growing ~15-20% a year.` },
    { callout: '**Our view:** Arinna is too small to move the numbers (~3-4% of FY27E revenue) and Rubicon has no record in Indian branded marketing. It fits the CNS focus, but it was bought at ~₹200 cr for a business that does not yet make money. We treat it as a cost line in FY27 and an option thereafter.' },
  ],
};

module.exports = { portfolio, rnd, plants, india };
