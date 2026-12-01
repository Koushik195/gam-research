// Adani Total Gas report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ATGL.ctx');
const { C, D, SG, n0, n1, pc } = X;
const N = C.network, J = C.ioagpl, V = C.volumes;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What ATGL does: sells ~1.1 bn scm of gas a year as CNG and piped gas in 34 areas, plus 19 through a JV',
  blocks: [
    { p: `Adani Total Gas (ATGL) is a city gas distributor. It buys natural gas (domestic gas allocated by the Government, new-well and HPHT gas, imported LNG) and sells it inside 34 licensed geographical areas (GAs): as CNG at ${N.jun26.cngStations} filling stations (Jun-2026; ${N.mar26.codoDodo} of them company- or dealer-owned branded sites) and as piped natural gas (PNG) to ${n0(N.jun26.pngHomes)} homes, ${n0(N.jun26.commercial)} commercial and ${n0(N.jun26.industrial)} industrial customers through ${n0(N.jun26.steelInchKm)} inch-km of steel pipeline plus ~8,300 km of polyethylene pipe. In FY26 it sold ${n0(V.fy26Total)} MMSCM (3.1 MMSCM a day): CNG ${V.rows[4][1]} MMSCM (69%) and PNG ${n1(V.rows[4][2])} MMSCM, of which industrial ${V.fy26PngSplit.industrial}, domestic ${V.fy26PngSplit.domestic} and commercial ${V.fy26PngSplit.commercial} MMSCM. A 50:50 JV with Indian Oil (IOAGPL) runs 19 more GAs (${J.volumeFy26} MMSCM in FY26, +${Math.round(J.volumeGrowthFy26)}%), accounted for as a share of profit (₹${J.jvShareFy26} cr in FY26). Together the 53 GAs cover ~14% of India's population.` },
    { exhibit: { type: 'table', title: 'The business in one table (FY26 unless stated)', head: ['Line', 'Scale', 'How it earns', 'Weight'], wide: [1, 2], rows: [
      ['CNG (vehicles)', `${V.rows[4][1]} MMSCM; ${N.mar26.cngStations} stations (Mar-26), +18% volume`, 'Margin over gas cost; competes with petrol/diesel (and now EVs) on price', '69% of volume'],
      ['Industrial PNG', `${V.fy26PngSplit.industrial} MMSCM; ~3,100 customers`, 'Competes with LPG, propane, fuel oil and coal: price-sensitive', '~21% of volume'],
      ['Domestic PNG (homes)', `${V.fy26PngSplit.domestic} MMSCM; ${N.mar26.pngHomesLakh} lakh homes`, 'Priority APM gas allocation; regulated by tariff norms; low volume per home (~0.4 scm/day)', '~7%'],
      ['Commercial PNG', `${V.fy26PngSplit.commercial} MMSCM; ~7,300 customers`, 'Hotels, hospitals, canteens', '~2%'],
      ['IOAGPL (50% JV)', `${J.gas} GAs; ${J.volumeFy26} MMSCM; ${J.cngStations} CNG stations`, 'Equity-accounted; ATGL backs ₹689 cr of its CCD repayments', `₹${J.jvShareFy26} cr profit share`],
      ['EV charging (ATEL)', `${N.mar26.evPoints.toLocaleString('en-IN')} charge points, ${N.mar26.evMw} MW (Mar-26)`, 'Fee per kWh; No. 1 operator at airports (22 airports)', 'Small; profitability not disclosed'],
      ['Compressed biogas (ATBL)', '1,654 t CBG sold; Barsana plant 7.5 TPD', 'CBG blended into CNG; organic manure', 'Small'],
    ], source: 'AR FY26 business review (p.118-135); Q1FY27 media release (21-Jul-2026)' } },
    { callout: '**The model in one line:** EBITDA ≈ scm sold × (selling price − gas cost − operating cost per scm). Volume is the easy part; the margin per scm depends on how much cheap Government-allocated gas ATGL gets for CNG and homes, and on how far it can raise prices before customers switch. FY26: ₹52 of net revenue per scm, ~₹35.5 of gas cost and ₹10.5 of EBITDA.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a TotalEnergies partnership, a 500x valuation, then an 88% fall',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['Nov-2018', 'Adani Gas listed on NSE and BSE', 'First weekly close ₹79.95'],
      ['Oct-2019 / Feb-2020', 'Total (now TotalEnergies) buys 37.4% for ~₹5,152 cr (part via open offer); company renamed Adani Total Gas', 'Two promoters at 37.4% each; free float ~25%'],
      ['Rounds 9-11', 'Wins GAs in PNGRB bidding rounds 9-11 (alone and through IOAGPL)', 'From a few Gujarat/Haryana cities to 53 GAs; capex steps up to ~₹1,000 cr a year'],
      ['Apr-2023', 'PNGRB rejects the Noida application and splits Faridabad (F1 to another entity); appeal pending at APTEL', 'Lost growth in two NCR markets'],
      ['Jan-Feb 2023', 'Hindenburg report on the Adani group (24-Jan-2023)', 'Stock −81% in five weeks (₹3,919 → ₹752); no change to operations'],
      ['Oct-2024 to Apr-2025', 'APM gas allocation for CNG cut repeatedly', 'EBITDA per scm ₹12.8 (FY24) → ₹10.5 (FY26)'],
      ['Nov-2024', 'US indictment of the chairman (ATGL not named); TotalEnergies pauses new funding of Adani group companies', 'Stock to ~₹610; resolved Aug-2026 (see governance)'],
      ['FY26', 'Backstop for ₹689 cr of IOAGPL CCDs (four tranches FY27-30)', '₹580 cr deemed investment and matching liability; we count it as debt'],
      ['Mar-2026', 'West Asia crisis: Government gas pool for CNG and homes (9-Mar-2026)', 'Volumes protected; pool withdrawn by Jul-2026; Q1FY27 EBITDA per scm ₹8.9'],
      ['May / Sep-2026', 'New CEO Sanjay Pandita (22-May-2026); Preyash Jhaveri confirmed CFO (3-Sep-2026)', 'Leadership reset after a nine-month interim CFO period'],
    ], source: 'Business Standard 29-Feb-2020; AR FY26 notes 54-55; company announcements; Screener.in prices' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'City gas: a licensed, growing market whose cheapest input is shrinking',
  blocks: [
    { p: D.industry.summary },
    { p: D.industry.gasPricing },
    { exhibit: { type: 'table', title: 'India city gas: the numbers that matter', head: ['', 'FY25', 'FY26', 'What it means'], wide: [3], rows: [
      ['PNG home connections (crore)', '1.47', '1.69', '+15%: Government push to move homes from LPG to piped gas'],
      ['CNG stations', '7,720', '8,916', '+15%; ATGL owns ~8% (705)'],
      ['CNG vehicle sales (lakh)', '12.92', '15.14', 'CNG cars 17% of 4-wheeler+ sales; CNG 3-wheelers falling as e-3Ws rise'],
      ['EV sales (lakh)', '19.7', '24.5', 'The long-run threat to CNG in 2-, 3-wheelers and taxis'],
      ['India gas consumption (MMSCM)', '71,314', '68,542', '−4%: LNG imports fell in Feb-Mar 2026 (West Asia crisis)'],
      ['CGD share of gas consumption', '', '~24% (16,516 MMSCM)', 'CGD is the fastest-growing user and a priority for APM gas'],
    ], source: 'AR FY26 MD&A, citing PPAC, PNGRB and Vahan data' } },
    { callout: '**So what:** demand is not the problem: India is adding ~2 million PNG homes and ~1,200 CNG stations a year, and policy wants gas to be 15% of the energy mix by 2030 (6-6.5% now). The problem is supply cost. APM gas from old ONGC/OIL fields is falling, and the Government has repeatedly cut the share of CNG demand it covers. Every cut forces distributors onto new-well gas, HPHT gas or LNG costing 1.5-2x as much, and they then choose between raising prices (and slowing the switch from petrol and diesel) or absorbing the cost.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the gas tailwind reach ATGL? Volumes yes, profits no (so far)',
  blocks: [
    { exhibit: { type: 'table', title: 'The tailwind test', head: ['Tailwind', 'Reaches ATGL?', 'Evidence'], wide: [2], rows: [
      ['More CNG vehicles', 'Yes', 'CNG volume +18% in FY26 and Q1FY27; 54 new stations in FY26'],
      ['LPG-to-PNG push for homes', 'Yes, slowly', '1.37 lakh homes added in FY26 (record ~50,000 in Q4); but homes are only ~7% of volume'],
      ['Faster permissions (deemed approvals, uniform right-of-way rules)', 'Yes', 'Management: 90-99% of district authorities cooperating; pipeline laying ~3 km a day'],
      ['Gas at 15% of the energy mix by 2030', 'Partly', 'Needs affordable gas; industrial PNG grew only 6% in FY26'],
      ['Cheap domestic gas for CGD', 'No: a headwind', 'APM cuts from Oct-2024; EBITDA per scm ₹12.8 → ₹8.9 (FY24 → Q1FY27)'],
      ['Two-zone pipeline tariff and CST relief', 'Yes, small', 'Lowers delivered gas cost outside Gujarat'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls; GAM Research' } },
    { callout: `**Verdict:** the sector tailwind reaches ATGL's volumes (FY22-26 CAGR ${Math.round((Math.pow(SG.annual[4].volume / SG.annual[0].volume, 1 / 4) - 1) * 100)}%) but not yet its profits: EPS was ₹6.07 in FY24 and ₹5.96 in FY26. Until gas costs stop rising faster than prices, more volume mostly means more capex and depreciation.` },
  ],
};

module.exports = { business, history, industry, tailwind };
