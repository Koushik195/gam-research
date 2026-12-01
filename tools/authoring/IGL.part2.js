// Indraprastha Gas report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./IGL.ctx');
const { C, D, SG, n0, n1, real26, eps26 } = X;
const V = C.volumes, F26 = C.fy26, A5 = SG.annual;
const gasCost26 = F26.gasCost * 10 / A5[4].volume, opex26 = real26 - gasCost26 - eps26;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What IGL does: sells 9.4 million scm of gas a day in 12 areas centred on Delhi-NCR, three-quarters of it as CNG',
  blocks: [
    { p: `Indraprastha Gas (IGL) was set up in 1998 by GAIL and BPCL to bring city gas to Delhi. It buys natural gas (domestic gas allocated by the Government, new-well and HPHT gas, imported LNG) and sells it inside 12 licensed geographical areas (GAs) covering 32 districts in four states: as CNG at 1,024 filling stations (Mar-2026) and as piped natural gas (PNG) to 34.4 lakh homes and 13,000+ commercial and industrial customers. In FY26 it sold ${n0(A5[4].volume)} MMSCM (${A5[4].mmscmd} MMSCM a day): CNG ${n0(V.fy26.cng)} MMSCM (${Math.round(V.fy26.cng / V.fy26.total * 100)}%) and PNG ${n0(V.fy26.png)} MMSCM. Delhi gives ~56% of volume, Noida/Ghaziabad ~23% and the newer GAs ~13-14% but half of the growth. IGL also owns 50% of Maharashtra Natural Gas (MNGL, Pune) and 50% of Central U.P. Gas (CUGL, Kanpur), equity-accounted: ₹301 cr of profit share in FY26, 19% of consolidated profit.` },
    { exhibit: { type: 'table', title: 'The business in one table (FY26 unless stated)', head: ['Line', 'Scale', 'How it earns', 'Weight'], wide: [1, 2], rows: [
      ['CNG (vehicles)', `${n0(V.fy26.cng)} MMSCM; 1,024 stations; 50 lakh kg a day; ~23 lakh CNG vehicles`, 'Margin over gas cost; must stay cheaper than petrol and diesel (Delhi: 41% and 9% cheaper in Sep-2026)', `${Math.round(V.fy26.cng / V.fy26.total * 100)}% of volume`],
      ['  of which private cars', '~48-50% of CNG', 'Growing: CNG ~42% of new passenger-vehicle registrations in Delhi (management)', ''],
      ['  buses, taxis, 3Ws, goods vehicles', 'Buses 12%, commercial 19%, taxis 14%, 3Ws 7-8%', 'Fleets: the first to go electric (DTC buses already have)', ''],
      ['Industrial & commercial PNG', '1.1 mmscmd (Q1FY27); ~13,600 customers', 'Competes with LPG, propane and fuel oil on price', '~11%'],
      ['Domestic PNG (homes)', '0.8 mmscmd; 35 lakh homes (Jun-26)', 'Priority APM gas; low volume per home; Government push from LPG', '~8%'],
      ['Natural gas to other entities', '~0.5 mmscmd', 'Bulk sales at a small margin', '~5%'],
      ['MNGL and CUGL (50% each)', 'MNGL 2.19, CUGL 0.36 mmscmd (Q1FY27)', 'Equity-accounted; dividends ₹107 cr in FY26', `₹${C.fy26.associatesShare.toFixed(0)} cr profit share`],
    ], source: 'AR FY26; Q1FY27 call (14-Aug-2026); Q3FY26 call (13-Feb-2026); Nomura via Moneycontrol (Q1FY27 segment volumes); Motilal Oswal 10-Sep-2026' } },
    { callout: `**The model in one line:** EBITDA ≈ scm sold × (selling price − gas cost − operating cost per scm). FY26: ₹${n1(real26)} of net revenue per scm, ~₹${n1(gasCost26)} of gas cost, ~₹${n1(opex26)} of operating cost and ₹${n1(eps26)} of EBITDA. A ₹1 move in gas cost per scm is ~₹340 cr of EBITDA, ~18% of FY26. Volume is steady; the cost of gas decides the year.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: Delhi\'s gas utility for 28 years; the last two have been about the cost of gas',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1998', 'Incorporated as a GAIL-BPCL joint venture to take over Delhi\'s CGD project', 'GAIL and BPCL 22.5% each; Government of NCT of Delhi 5%'],
      ['Earlier years', 'Buys 50% of MNGL (Pune) and 50% of CUGL (Kanpur, Bareilly)', 'Associates: ₹361 cr profit share in FY25, ₹301 cr in FY26'],
      ['PNGRB bidding rounds', 'Wins GAs beyond Delhi-NCR: Karnal, Rewari, Kaithal, Ajmer-Pali-Rajsamand, Kanpur, Banda-Chitrakoot-Mahoba, Hamirpur-Fatehpur, Muzaffarnagar-Shamli, Meerut', 'New GAs grow 20%+ a year; ~13-14% of volume'],
      ['Oct-2024 to Apr-2025', 'APM gas allocation for CNG cut repeatedly', 'EBITDA per scm ₹7.7 (FY24) → ₹4.3 (Q3FY25); stock ₹275 → ₹207 in Oct-2024'],
      ['Feb-2025', '1:1 bonus issue', 'Shares 70 → 140 crore; EPS history restated'],
      ['Q4FY25', 'One-time ₹114 cr from a settlement with oil marketing companies', 'Lifted Q4FY25 EBITDA'],
      ['FY26', 'DTC moves its bus fleet to electric', 'DTC CNG volume ~1.5 lakh kg/day → ~zero by Q1FY27; headline CNG growth only 3-4%'],
      ['FY26', 'Joint venture agreement with RVUNL for a 500 MWp solar plant (~₹450 cr equity); CBG plants', 'Diversification away from CGD'],
      ['Mar-2026', 'West Asia crisis: LNG force majeure; Government gas pool for priority CGD users', 'Q4FY26 EBITDA per scm ₹4.8; Q1FY27 ₹3.3'],
      ['Jun-2026', 'Kumar Shanker (ex-MD of MNGL, GAIL nominee) becomes MD; new CFO by Aug-2026', 'New team owns the margin recovery'],
      ['Jul/Aug-2026', 'Delhi EV Policy 2.0; CAQM order on goods vehicles across NCR', 'No new CNG 3Ws or light goods vehicles in Delhi from 1-Jan-2027'],
    ], source: 'AR FY26 (incl. note 16 on the bonus); Q1FY26, Q3FY26 and Q1FY27 calls; Motilal Oswal 10-Sep-2026; Screener.in prices' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'City gas: growing, policy-backed, but short of cheap gas and facing EV mandates in its biggest city',
  blocks: [
    { p: D.industry.summary },
    { p: D.industry.gasPricing },
    { exhibit: { type: 'table', title: 'India city gas: the numbers that matter', head: ['', 'FY25', 'FY26', 'What it means'], wide: [3], rows: [
      ['CGD gas use (MMSCM)', '15,051', '16,516', '+10%: CGD is the fastest-growing gas user'],
      ['PNG home connections (crore)', '1.47', '1.69', '+15%: the push to move homes from LPG to piped gas'],
      ['CNG stations', '7,720', '8,916', '+15%; IGL has 1,024 (~11%)'],
      ['CNG vehicle sales (lakh)', '12.92', '15.14', 'CNG cars ~17% of 4-wheeler+ sales; CNG 3Ws losing to e-3Ws'],
      ['EV sales (lakh)', '19.7', '24.5', 'The long-run threat to CNG in buses, 3Ws, taxis and light trucks'],
      ['India gas consumption (MMSCM)', '71,314', '68,542', '−4%: LNG imports fell in Feb-Mar 2026 (West Asia crisis)'],
    ], source: 'AR FY26 MD&A (CGD volumes); Adani Total Gas AR FY26 MD&A citing PPAC, PNGRB and Vahan data (other rows)' } },
    { p: D.industry.ev },
    { callout: '**So what:** demand is not the problem nationally, and in Delhi private CNG cars are still growing. The problems are the cost of gas (APM keeps shrinking, LNG is volatile) and policy in IGL\'s home market, which is turning EV-first for fleets. A national CGD tailwind does not automatically reach a Delhi-heavy distributor.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the gas tailwind reach IGL? Volumes partly, margins no',
  blocks: [
    { exhibit: { type: 'table', title: 'The tailwind test', head: ['Tailwind', 'Reaches IGL?', 'Evidence'], wide: [2], rows: [
      ['More CNG cars (GST cut to 18% in 2025)', 'Yes', 'Vehicle additions/conversions ~27,300 a month in the last six months vs ~18,000 a year earlier; CNG ex-DTC +11% in Q1FY27'],
      ['LPG-to-PNG push for homes', 'Yes, small', '3.7 lakh homes added in FY26, ~1 lakh in Q1FY27; homes are ~8% of volume'],
      ['New GAs (rounds 9-11)', 'Yes', '+27% in Q1FY27; half of incremental volume, but lower EBITDA per scm until they mature'],
      ['Gas at 15% of the energy mix by 2030', 'Partly', 'Industrial PNG is price-sensitive; demand "subdued" in Q3FY26'],
      ['Cheap domestic gas for CGD', 'No: a headwind', 'APM ~3.4 mmscmd (Q3FY26) → ~2.6 (Q1FY27); EBITDA per scm ₹7.7 (FY24) → ₹3.3 (Q1FY27)'],
      ['Clean-air policy in Delhi-NCR', 'No: now a headwind', 'Policy has moved from CNG-first to EV-first for buses, 3Ws and goods vehicles'],
    ], source: 'Q1FY27 and Q3FY26 calls; AR FY26; Motilal Oswal 10-Sep-2026; GAM Research' } },
    { callout: `**Verdict:** the sector tailwind reaches IGL's volumes at a modest rate (FY22-26 CAGR ${Math.round((Math.pow(A5[4].volume / A5[0].volume, 1 / 4) - 1) * 100)}%, lower once the 2022 Covid rebound is excluded) but not its profits: EPS was ₹14.2 in FY24 and ₹11.1 in FY26. The two forces that matter most to IGL, gas allocation and Delhi's transport policy, are both moving against it.` },
  ],
};

module.exports = { business, history, industry, tailwind };
