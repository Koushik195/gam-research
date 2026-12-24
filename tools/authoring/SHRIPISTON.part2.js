// SPR Auto Technologies report, part 2: what the company does, history and corporate actions, industry and the
// tailwind test.
const X = require('./SHRIPISTON.ctx');
const { C, D, SA, n0, pc } = X;
const I = D.industry, PF = C.profile, Q = X.Q1, ST = C.standalone;
const rup = s => String(s).replace(/Rs ?/g, '₹');

const business = {
  id: 'business', nav: 'What SPR does', kicker: 'The business', title: 'Pistons, rings and valves for every kind of engine, plus bought-in interiors, moulding and EV motors',
  blocks: [
    { p: `SPR Auto Technologies was Shriram Pistons & Rings until 2026; it is controlled by a branch of the Shriram family (43.75% at Jun-2026, ~41.5% after the QIP) and run by a professional CEO, Krishnakumar Srinivasan, since 2020. ${rup(PF.what)} The legacy business sells to two-wheeler, car, truck, tractor and genset makers, to the replacement market and abroad (exports ₹${PF.exportsFY26} cr in FY26, 14% of standalone revenue; ${rup(PF.exportMixFY26)}). Its technology comes from long-standing partners: ${PF.partners}. It reports one segment; the only split it gives is standalone (legacy) versus subsidiaries.` },
    { exhibit: { type: 'table', title: 'The three business lines, FY26 (₹ crore)', head: ['Line', 'Revenue FY26', 'Share', 'Margin (indicative)', 'What it sells'], wide: [4], rows: [
      ['**Legacy engine parts (standalone)**', n0(X.BL.base.legacy), Math.round(X.BL.base.legacy / 4459 * 100) + '%', '~21% EBITDA (excl. other income)', 'Pistons, piston rings, pins, engine valves, cylinder liners: OEM, aftermarket, exports'],
      ['**Interiors & lighting (ex-Antolin)**', `${n0(X.BL.base.interiors)} (from 8-Jan); ${n0(C.antolin.fy26ProForma.total)} pro forma`, Math.round(X.BL.base.interiors / 4459 * 100) + '%', '9-10% before the deal; "early teens" in Q1FY27 (CEO)', 'Headliners, door panels, consoles, pillar trims, sun visors, ambient lighting for Indian car makers'],
      ['**Moulding, EV motors & others**', n0(X.BL.base.others), Math.round(X.BL.base.others / 4459 * 100) + '%', 'Takahata and TGPEL profitable; EMFi loss-making', 'Precision injection-moulded parts (Takahata 62%, TGPEL 100%), EV motors and controllers (EMFi 72.58%), Karna Intertech'],
      { hl: true, cells: ['**Total (consolidated)**', '**4,459**', '100%', '19.6% EBITDA', 'Revenue from operations'] },
    ], source: 'Q4FY26 presentation p7-9; AR FY26 note 48 and AOC-1; Q4FY26 and Q1FY27 calls. No profit by line is disclosed; margins are management\'s ranges.' } },
    { exhibit: { type: 'table', title: 'Subsidiaries, FY26 (AOC-1, full-year figures whether or not owned all year)', head: ['Company', 'SPR stake', 'Total income (₹ cr)', 'Profit after tax (₹ cr)'], rows: C.subsidiaries.filter(s => s[2] !== '').map(([n, s, ti, pat]) => [n, s, n0(ti), (pat < 0 ? '−' : '') + Math.abs(pat).toFixed(1)]), source: 'AR FY26, Form AOC-1. The Antolin companies were consolidated only from 8-Jan-2026 (₹346 cr of revenue in FY26).' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Sixty years of pistons, then four acquisitions in three years and a new name',
  blocks: [
    { p: 'For most of its life the company was a quiet, closely held engine-parts maker in the Shriram group with Japanese and German technology partners. Shareholders on record were only 3,043 in Mar-2023; a year later there were 36,292, and 54,998 by Jun-2026. In the same period management began buying businesses outside combustion engines, culminating in the ~₹1,708 cr Antolin purchase (Jan-2026), the change of name to SPR Auto Technologies and a ₹1,000 cr QIP (Aug-2026). Each step changed both the business and how the market values it, which is central to our valuation (chapter "Valuation").' },
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What'], wide: [1], rows: C.history.map(r => r.map(rup)), source: C.historySrc } },
    { exhibit: { type: 'table', title: 'Recent actions and what they did to the numbers', head: ['When', 'Action', 'Impact'], wide: [1, 2], rows: [
      ['FY24-FY25', 'Takahata (62%), EMFi, TGPEL bought', 'Subsidiary revenue ₹370 cr in FY25; minorities small (Takahata 38%, EMFi 27%)'],
      ['Jan-2026', 'Three Antolin India companies, ₹1,708 cr, funded by ₹1,000 cr NCDs and cash', 'Revenue +₹346 cr in FY26 (~₹1,300-1,500 cr a year); finance cost ₹34 cr → ₹62 cr (FY26), ₹34 cr in Q1FY27 alone; goodwill ₹1,186 cr added'],
      ['Aug-2026', 'QIP: 23.36 lakh shares at ₹4,280 (₹1,000 cr) to 45 institutions', '5.3% dilution: we use 4.64 cr shares from FY26 and add the money to Mar-26 cash and equity (pro forma)'],
    ], source: 'AR FY26 notes 48-49 and AOC-1; Q4FY26 and Q1FY27 presentations and calls; QIP filing (20-Aug-2026)' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `Record production in Q1FY27 (+${I.production.q1fy27GrowthPct}%) after the GST cuts; electric vehicles are the long-term threat`,
  blocks: [
    { p: `Vehicle production in India was ${I.production.q1fy27Mn} mn units in Q1FY27 (+${I.production.q1fy27GrowthPct}%, SIAM and TMA as quoted by SPR), helped by the Sep-2025 GST rate cuts. On the CEO's figures, manufacturing growth in SPR's segments was two-wheelers +${I.q1Mfg.twGrowthPct}%, cars +${I.q1Mfg.pvGrowthPct}%, trucks and tractors +${I.q1Mfg.cvTractorGrowthPct}% and others +${I.q1Mfg.otherGrowthPct}%. In FY26 the weighted growth of its end markets was ${I.fy26.marketGrowthPct.split(' ')[0]}% against SPR's legacy +${I.fy26.sprLegacyGrowthPct}%. The structural question is electrification: a battery-electric vehicle has no pistons, rings or valves. Management expects EV penetration of ${I.ev.penetration2030.split(' (')[0]} by 2030, with total volumes growing ~6% a year, so that more combustion and hybrid engines are built in 2030-31 than today.` },
    { exhibit: { type: 'table', title: 'What drives SPR\'s legacy growth beyond volumes', head: ['Driver', 'Evidence (to Sep-2026)', 'Relevance for SPR'], wide: [1, 2], rows: [
      ['Hybrids, CNG and flex-fuel', 'E20 to E85 fuels and CNG need new piston and ring coatings; hybrids keep an engine', 'Higher price per part; supports content per engine'],
      ['Emission and fuel-economy rules (CAFE)', 'Lower friction and emissions require better rings and coatings', 'Mix and price gains'],
      ['Global supplier exits', 'Western ICE suppliers closing or selling plants (e.g. Eaton\'s US engine-valve plant)', 'Export share, if export markets recover'],
      ['Exports', `₹${C.profile.exportsFY23} cr (FY23) → ₹${C.profile.exportsFY26} cr (FY26): flat for three years`, 'Weak Europe, US and Middle East demand; ~46% to Europe'],
      ['Electrification', 'EV 15-17% by 2030 (management); faster in two-wheelers and buses', 'Long-term volume risk for ~60% of revenue; EMFi (motors) is the small hedge'],
      ['Commodities and labour', 'Aluminium and steel spikes; labour codes and minimum wages', 'Passed through with a one-quarter lag: ₹30 cr hit in Q1FY27'],
    ], source: 'Q4FY26 call (12-May-2026); Q1FY27 presentation and call (4/5-Aug-2026); Motilal Oswal (24-Sep-2026)' } },
    { callout: '**Our read:** the next five years look better for engine parts than the EV headlines suggest: volumes are growing, hybrids and multi-fuel engines raise content, and weaker global rivals are leaving. The longer-term decline is real, which is why management is buying non-engine businesses, and why the market should not pay a growth-stock multiple for the legacy cash flows.' },
  ],
};

const lg = (ST.q1fy27.sales / ST.q1fy26.sales - 1) * 100;
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach the company?', title: 'Tailwind test: the legacy business beats its markets by ~4-5 points; exports drag',
  blocks: [
    { exhibit: { type: 'table', title: 'SPR legacy growth vs its end markets', head: ['Period', 'End-market growth', 'SPR legacy (standalone) growth', 'Outperformance'], rows: [
      ['FY26', '~6-7% (weighted, CEO)', `+${n0((ST.fy26.sales / ST.fy25.sales - 1) * 100)}%`, '~+4-5 points'],
      ['Q1FY27', `${I.q1Mfg.twGrowthPct}% 2W, ${I.q1Mfg.pvGrowthPct}% PV, ${I.q1Mfg.cvTractorGrowthPct}% CV/tractor (manufacturing); 12-14% weighted (CEO)`, `${pc(lg)} (ex-Antolin consolidated ~+${Q.exAntolinGrowthPct}%)`, '~0 to +3 points'],
      ['FY22-26 (a year)', 'Recovery after Covid', `Domestic +${n0((Math.pow(SA[4].domestic / SA[0].domestic, 1 / 4) - 1) * 100)}% a year; exports +${n0((Math.pow(SA[4].exports / SA[0].exports, 1 / 4) - 1) * 100)}%`, 'Domestic share gains'],
    ], source: 'Q4FY26 and Q1FY27 calls; Q1FY27 presentation p7 and p23' } },
    { bullets: [
      '**The tailwind reaches it.** Legacy revenue grew faster than the engines it supplies in FY26, on share gains, aftermarket and higher-value parts.',
      `**But Q1FY27 was ordinary.** Standalone revenue grew ${pc(lg)} while standalone EBITDA including other income was flat (₹${ST.q1fy27.ebitdaInclOI} cr vs ₹${ST.q1fy26.ebitdaInclOI} cr) because of a ₹30 cr commodity and supply-chain hit; management expects recovery from Q2.`,
      '**Exports are the weak spot.** ₹484-518 cr a year since FY23; the global-exit opportunity has not shown up in revenue yet.',
    ] },
  ],
};

module.exports = { business, history, industry, tailwind };
