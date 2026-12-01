// Mahanagar Gas report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./MGL.ctx');
const { C, D, SG, n0, n1 } = X;
const N = C.business.network, V = C.volumes, A5 = SG.annual;
const cagr = Math.round((Math.pow(A5[4].mmscmd / A5[0].mmscmd, 1 / 4) - 1) * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What MGL does: sells ~1.7 bn scm of gas a year in Mumbai, Thane, Raigad and three smaller areas; three-quarters as CNG',
  blocks: [
    { p: `Mahanagar Gas (MGL) is the city gas distributor for Mumbai and its suburbs. It buys natural gas (domestic gas allocated by the Government, new-well and HPHT gas, imported LNG on Henry Hub- and Brent-linked contracts, and spot cargoes) and sells it in six licensed geographical areas (GAs): Mumbai (GA1), Thane and its neighbouring municipalities including Navi Mumbai (GA2), Raigad (GA3), and the three GAs that came with Unison Enviro (Ratnagiri; Latur and Dharashiv; Chitradurga and Davanagere in Karnataka). At Jun-2026 it had ${N.cngStations} CNG stations serving ${n0(N.cngVehicles)} CNG vehicles, ${n0(N.pngHouseholdsConnected)} homes connected to piped gas (about ${(N.dpngActive / 1e6).toFixed(2)} million actually using it), ${n0(N.icCustomers)} industrial and commercial customers and ${n0(N.totalKm)} km of pipe (${N.steelKm} km steel, ${n0(N.peKm)} km polyethylene). In FY26 it sold ${V.fy26.mmscmd} mmscmd (${n0(V.fy26.mmscm)} MMSCM): CNG ${V.fy26.cng}, domestic PNG ${V.fy26.dpng} and industrial and commercial (I&C) PNG ${V.fy26.ic} mmscmd.` },
    { exhibit: { type: 'table', title: 'The business in one table (FY26 unless stated)', head: ['Line', 'Scale', 'How it earns', 'Weight'], wide: [1, 2], rows: [
      ['CNG (vehicles)', `${V.fy26.cng} mmscmd (+${n1(V.fy26.cngGrowth)}%); ${N.cngStations} stations; 1.31 mn vehicles (Jun-26)`, 'Margin over gas cost; must stay ~40-45% cheaper than petrol and ~12% cheaper than diesel', '71% of volume (73% in Q1FY27)'],
      ['Domestic PNG (homes)', `${V.fy26.dpng} mmscmd (+${n1(V.fy26.dpngGrowth)}%); 3.24 mn homes connected, ~2.2 mn active`, '100% APM gas; priced against LPG cylinders; low use per home (~0.3 scm/day)', '13%'],
      ['Industrial & commercial PNG', `${V.fy26.ic} mmscmd (+${n1(V.fy26.icGrowth)}%); ${n0(N.icCustomers)} customers (Jun-26)`, 'Priced off alternative fuels (bulk LPG, fuel oil): a Brent-linked margin', '16%'],
      ['Ex-Unison GAs (in the above)', '0.26 mmscmd in FY26 (+44%); 0.32 in Q1FY27', 'Same model, early in the build-out; ~1.2 mmscmd potential (management)', '~6% of volume'],
      ['New businesses', 'LNG for trucks (2 stations), e-3W maker (3EV), battery cells (IBC), biogas', 'Small; none profitable yet', 'Negligible'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls' } },
    { callout: '**The model in one line:** EBITDA ≈ scm sold × (selling price − gas cost − operating cost per scm). FY26: ₹49.2 of net revenue per scm, ₹33.6 of gas cost, ₹6.7 of operating cost and ₹8.7 of EBITDA (company figures). Volume is the easy part; the margin depends on how much cheap Government-allocated gas MGL gets for CNG and homes, what LNG costs, and how far it can raise prices before drivers and factories switch.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: thirty years in Mumbai, a GAIL-led listed utility since 2016, three new GAs since 2023',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['May-1995', 'Incorporated to distribute gas in Mumbai', 'CNG and piped gas in Mumbai; Thane and Raigad (licensed 2015) added later'],
      ['Jul-2016', 'Listed on NSE and BSE', 'First weekly close ₹520 (Screener.in)'],
      ['FY19-FY20', 'Promoter holding falls from 65% (Mar-18) to 32.5% (Mar-20) as the co-promoter sells out; GAIL remains the only promoter', 'Free float ~58%; the Government of Maharashtra keeps 10%'],
      ['Feb-2023', 'Buys 100% of Unison Enviro (UEPL) for ₹531 cr', 'Three new GAs: Ratnagiri, Latur-Dharashiv, Chitradurga-Davanagere; 0.13 mmscmd then'],
      ['FY24', 'Gas costs fall after the 2022 spike', 'Record EBITDA ₹1,844 cr and EPS ₹130 (₹13.5 per scm)'],
      ['Oct-2024 onwards', 'APM gas for CNG cut repeatedly', 'EBITDA per scm ₹10.2 (FY25), ₹8.6 (FY26)'],
      ['Aug-2025', 'UEPL amalgamated into MGL (appointed date 1-Feb-2024)', 'Simpler structure; FY25 restated'],
      ['Mar-Jul 2026', 'West Asia crisis: Government pool gas, I&C supply cut to ~80%; pool withdrawn ~4-Jul-2026', 'Q4FY26 EBITDA per scm ₹6.1; Q1FY27 ₹7.9 after price hikes'],
      ['Mar / Apr-2026', 'New chairman (Deepak Gupta, 1-Mar) and MD (Praveer Kumar Srivastava, 30-Apr), both GAIL nominees', 'Leadership reset with the crisis under way'],
      ['31-Jul-2026', 'FY27 capex guidance raised to ₹1,500-1,800 cr', 'First borrowing in years likely'],
    ], source: 'AR FY23, FY25 and FY26; Q1FY27 call; company presentations; Screener.in prices' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'City gas: a licensed, growing market whose cheapest input is shrinking',
  blocks: [
    { p: D.industry.summary },
    { p: D.industry.gasPricing },
    { p: D.industry.mumbai },
    { callout: '**So what:** demand is not the problem. The Government wants homes off LPG cylinders and onto pipes, permissions for laying pipe have never been easier, and CNG still saves a car owner about half the fuel bill against petrol. The problem is supply cost: APM gas from old fields keeps falling, so every year more of the CNG and home gas must come from LNG and new fields at 1.5-2x the price. Distributors then choose between raising prices (and slowing the switch from petrol and diesel) and absorbing the cost.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the gas tailwind reach MGL? Volumes yes; profits only if gas costs ease',
  blocks: [
    { exhibit: { type: 'table', title: 'The tailwind test', head: ['Tailwind', 'Reaches MGL?', 'Evidence'], wide: [2], rows: [
      ['More CNG vehicles', 'Yes', 'CNG +7.2% in FY26 and +9.7% in Q1FY27; 1,18,590 vehicles added in FY26; fleet tie-ups (BEST, Cityflo, private buses)'],
      ['LPG-to-PNG push for homes (PNG Drive 2.0)', 'Yes', '3.42 lakh homes connected in FY26; a record 97,461 conversions in Q1FY27; ~1 mn connected homes not yet using gas'],
      ['Faster permissions, lower road-restoration charges', 'Yes', 'Gazette of 24-Mar-2026: deemed permissions; management says network cost per home has fallen'],
      ['Industrial demand for gas', 'Partly', 'I&C +15.9% in FY26, but −7.2% in Q1FY27 because supply was curtailed to ~80%'],
      ['Cheap domestic gas for CGD', 'No: a headwind', 'APM cuts since Oct-2024; EBITDA per scm ₹13.5 (FY24) → ₹7.9 (Q1FY27)'],
      ['High Brent', 'Mixed', 'Raises I&C prices (alternative-fuel linked) but also Brent-linked LNG and new-well gas costs'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls; GAM Research' } },
    { callout: `**Verdict:** the tailwind reaches MGL's volumes (FY22-26 growth ${cagr}% a year, including the Unison GAs) but not yet its profits: EPS fell from ₹130 (FY24) to ₹85 (FY26). The policy push for piped gas is the most valuable part, because homes get 100% APM gas; the CNG part depends on what happens to gas allocation and LNG prices.` },
  ],
};

module.exports = { business, history, industry, tailwind };
