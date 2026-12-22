// Schaeffler India report, part 2: what the company does, history and corporate actions, industry.
const X = require('./SCHAEFFLER.ctx');
const { C, D, A, SA, n0, n1, b, CY, RP } = X;
const DV = CY.divisions, D24 = CY.divisionsCY24 || {}, S25 = SA.find(a => a.fy === 'CY25'), S24 = SA.find(a => a.fy === 'CY24');
const sh = v => Math.round(v / CY.revenueSA * 100), g = k => `${S25[k] >= S24[k] ? '+' : ''}${n1((S25[k] / S24[k] - 1) * 100)}%`;
const HSRC = C.src;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Bearings, clutches and engine parts for Indian vehicles and factories, plus exports to the Schaeffler group',
  blocks: [
    { p: `Schaeffler India is the listed Indian arm of Germany's Schaeffler group (74.13%), which owns the INA, FAG and LuK brands. It makes ball and roller bearings at Maneja and Savli (Vadodara), clutch systems, dual-mass flywheels and now e-axles at Talegaon (Pune), engine and chassis parts at Hosur and, since Aug-2025, more at Shoolagiri (Tamil Nadu). It also resells group products made abroad (₹${n0(RP.purchasesFG)} cr of finished goods bought from the group in CY25). Customers are vehicle makers (cars, two-wheelers, tractors, trucks), the vehicle aftermarket, industrial machinery makers (steel, cement, mining, power transmission, wind, rail) and other Schaeffler companies abroad. India was ${Math.round(CY.india / CY.revenueSA * 100)}% of CY25 revenue; outside India ${Math.round(CY.outsideIndia / CY.revenueSA * 100)}% (₹${n0(CY.outsideIndia)} cr, +${Math.round((CY.outsideIndia / CY.outsideIndiaCY24 - 1) * 100)}%).` },
    { exhibit: { type: 'table', title: 'Revenue by division, CY25 (₹ crore, standalone)', head: ['Division', 'What it sells', 'CY25', 'Share', 'CY24', 'Growth'], wide: [1], rows: [
      ['Automotive Technologies (AT)', 'Clutches, dual-mass flywheels, double clutches for tractors, engine and chassis parts, wheel bearings; e-axles and EV parts (E-mobility)', n0(DV.at), sh(DV.at) + '%', n0(S24.at), g('at')],
      ['Vehicle Lifetime Solutions (VLS)', 'Aftermarket repair kits and parts under LuK, INA and FAG brands, through distributors and garages', n0(DV.vls), sh(DV.vls) + '%', n0(S24.vls), g('vls')],
      ['Bearings & Industrial Solutions (BIS)', 'Bearings for vehicle makers and for industrial machinery (steel, cement, mining, wind, rail, power transmission); industrial distribution', n0(DV.bis), sh(DV.bis) + '%', n0(S24.bis), g('bis')],
      ['Intercompany exports & others (ICX)', 'Bearings and parts made in India for Schaeffler plants and customers abroad (Europe, Americas, China, APAC)', n0(DV.icx), sh(DV.icx) + '%', n0(S24.icx), g('icx')],
      { hl: true, cells: ['**Standalone revenue**', '', `**${n0(CY.revenueSA)}**`, '100%', n0(CY.revenueSACY24), `+${n1((CY.revenueSA / CY.revenueSACY24 - 1) * 100)}%`] },
      ['Koovers and consolidation', 'B2B aftermarket parts e-commerce (100% subsidiary since 2023)', n0(A.sales[b] - CY.revenueSA), '', n0(A.sales[b - 1] - CY.revenueSACY24), ''],
      { hl: true, cells: ['**Consolidated revenue**', '', `**${n0(A.sales[b])}**`, '', n0(A.sales[b - 1]), `+${n1((A.sales[b] / A.sales[b - 1] - 1) * 100)}%`] },
    ], source: 'AR 2025 note 44 (divisions; CY24 restated for a reclassification within the mobility divisions); Screener.in (consolidated)' } },
    { callout: `**So what:** about half of revenue is automotive in the narrow sense (AT ${sh(DV.at)}% plus the automotive bearings inside BIS), an eighth is the aftermarket, two-fifths industrial and automotive bearings, and a sixth exports to the parent. The Ind AS 108 split says the same: "mobility components" ₹${n0(CY.indAs108.mobilityRev)} cr at a ${n1(CY.indAs108.mobilityResult / CY.indAs108.mobilityRev * 100)}% segment margin, "others" (industrial) ₹${n0(CY.indAs108.othersRev)} cr at ${n1(CY.indAs108.othersResult / CY.indAs108.othersRev * 100)}%. Industrial is the more profitable half and the slower-growing one.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From FAG Bearings to Schaeffler India: two mergers, one split, one acquisition',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, t, HSRC[s]?.what || HSRC[s]?.title || 'AR 2025']), source: 'Company filings as cited' } },
    { p: `**Impact on the numbers.** (1) The 2017 merger of INA Bearings India and LuK India more than doubled revenue (CY17 ₹${n0(A.sales[3])} cr vs ₹${n0(A.sales[2])} cr) and the share count; CY17 EPS (₹${n1(A.eps[3])}) uses a weighted share count and is not comparable. (2) The 2020 split (₹10 to ₹2) left 15.63 cr shares; Screener's EPS history is split-adjusted. (3) Koovers (bought 2023 for ₹142.4 cr, goodwill ₹82.2 cr) brought consolidated accounts: Screener shows consolidated figures from CY22 (the CY23 accounts' comparatives) and standalone "(S)" figures before. The difference is small: Koovers adds ~₹${n0(A.sales[b] - CY.revenueSA)} cr of revenue and loses money (consolidated CY25 EPS ₹${n1(A.eps[b])} vs standalone ₹${n1(CY.epsSA)}). (4) The Schaeffler-Vitesco merger (01-Oct-2024) happened at group level only. ${C.profile.vitesco.split('. ').slice(1, 2).join('')}.` },
    { callout: '**Why it matters for valuation:** every forward P/E point in our window (since Apr-2021) divides by CY22 or later EPS, which Screener reports consolidated; the standalone "(S)" years (CY14-CY21) feed only earlier points. There are no one-offs to strip out.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Two markets: vehicles and factories; EVs change the parts mix, not the need for bearings',
  blocks: [
    { p: D.industry.market },
    { p: D.industry.drivers },
    { p: D.industry.ev },
    { exhibit: { type: 'table', title: 'Who Schaeffler competes with', head: ['Product area', 'Main competitors'], wide: [1], rows: [
      ['Automotive and industrial bearings', 'SKF India (automotive after the 2025 split) and SKF India Industrial, Timken India (tapered, rail), NRB Bearings, NBC (CK Birla), imports from China and Japan'],
      ['Clutches, flywheels, transmission parts', 'Valeo, ZF, Exedy, Setco Automotive; OEM in-house'],
      ['Aftermarket parts', 'Bosch, Valeo, Uno Minda, Gabriel and many local brands; online platforms (Boodmo) against Koovers'],
      ['E-axles and EV parts', 'Sona BLW, Bosch, ZF, Vitesco (a Schaeffler sister company in India), Chinese suppliers'],
    ], source: 'Company filings; GAM Research' } },
    { p: `**Risks the industry carries:** ${D.industry.risks}` },
  ],
};

module.exports = { business, history, industry };
