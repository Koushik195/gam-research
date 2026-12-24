// Bagmane Prime Office REIT report, part B: cover, story in charts, merger of part2-6. Shared inputs in BAGMANE.ctx.js.
// Forecast and valuation figures are live tokens or come from the ctx (which checks them against the model). As of 30-Sep-2026.
const X = require('./BAGMANE.ctx');
const { C, F, n0, n1, n2, pc1, pc2, price, dpu, sepDpu, base, tp, rating, yStat, yNow, MV, SENS, CROSS, PR, PK, Q1, own, PJ, shortDate, NAVU, pNav, peerPnav } = X;
const P2 = require('./BAGMANE.part2'), P3 = require('./BAGMANE.part3'), P4 = require('./BAGMANE.part4'), P5 = require('./BAGMANE.part5'), P6 = require('./BAGMANE.part6');
const s = k => SENS.find(r => r.name.startsWith(k));

const cover = {
  headline: 'Best-in-class Bengaluru parks at a fair price: the 5.8% forward yield already pays for the growth the manager projects',
  lead: `Bagmane REIT owns six business parks in Bengaluru's two best office districts (16.6 msf completed, ${PR.committedOccupancyJun26}% committed) let mostly to global technology companies' captive centres, plus solar plants and two hotels under construction. It listed on 14-May-2026 at ₹100. The manager projects distributions of ₹${n2(PJ.dpu[0])} a unit in FY27 rising to ₹${n2(PJ.dpu[2])} in FY29; we take ₹${n2(dpu[0])} / ${n2(dpu[1])} / ${n2(dpu[2])}, a little lower because the new Cosmos towers are not yet pre-let and the hotels now open after FY29. No broker target was public by 30-Sep-2026. The street values office REITs on forward distribution yield or NAV, so we use the **forward distribution yield**: Bagmane has traded at a median **${n2(yStat.med)}%** on FY28E DPU since mid-June (thin own history: 76 trading days), and the other four office REITs' yields were ${pc2(MV.med)} above their own medians of the same weeks. That gives **${n2(base.target)}% on Sep-28E DPU of ₹${n2(sepDpu)}: value {{dcf.tp|inr}} ({{dcf.upside|chg}}). We initiate with ${rating}.** Cross-checks agree: NAV at the peers' ${n2(peerPnav)}x gives ₹${n0(CROSS[1].value)}, a dividend discount ₹${n0(CROSS[2].value)}, the DCF ₹${n0(CROSS[3].value)}. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Assets that are hard to copy', p: `Campus parks on the Outer Ring Road and in SBD City, where vacancy is about 6% against 11.4% for Bengaluru (JLL, via the Q1 call). ${PR.gcvShares.gccPct}% of rent comes from global capability centres; ${PR.gcvShares.foreignMncPct}% from foreign multinationals; occupancy has stayed above 94% since March 2021.` },
    { h: 'Growth is contracted, but modest', p: `Leases step up 15% every three years and in-place rent is ${PR.mtmPotentialPct}% below market, so renewals lift rent (Q1FY27: +${Q1.mtmAchievedPct}% on 260 ksf). With Cosmos (1.0 msf) opening in H2FY27, our DPU grows ${n1((Math.pow(dpu[2] / dpu[0], 1 / 2) - 1) * 100)}% a year from FY27E to FY29E.` },
    { h: 'A clean balance sheet is the option', p: `Net debt is about 4% of the ₹40,263 cr valuation, against SEBI's 49% limit. The sponsor's 47 msf ROFO pipeline is to be offered over two to five years. Deals at yields above the 7.4% cost of debt would add to DPU; none is in our numbers.` },
    { h: 'The price already sits at NAV', p: `At ₹${n2(price)} the units trade at ${n2(pNav)}x the offer document's NAV of ₹${n2(NAVU)} (Dec-2025) while the other office REITs trade at a median ${n2(peerPnav)}x. The forward yield of ${n2(yNow)}% is below Bagmane's own median since June: the market has already priced in the first quarter's on-plan delivery.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Profit after tax (₹ cr)', 'pat', 'num'], ['Distribution per unit (₹)', 'dps', 'n2'], ['Profit per unit (₹)', 'eps', 'n2']],
  flags: [{ k: 'Governance', v: 'AMBER' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'GREEN' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Thin own history', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results and the first half-yearly accounts with a REIT balance sheet and NAV (due by mid-November 2026): the first full quarter of NDCF.',
    'Cosmos Ceres and Aurora (1.0 msf): leasing announcements; management promised an update with the second-quarter results.',
    'Quantification of the tax change management called beneficial (excluded from the projections and from our DPU).',
    'ROFO: the first offer from the sponsor (Bagmane Capital Tech Park, Solarium City) and whether it is funded with debt or new units.',
    'Index inclusion and the end of IPO lock-ins, which affect the 17% free float.',
  ],
};

const SER = own.filter((_, i) => i % 2 === 0 || i === own.length - 1);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'hbar', title: 'Six parks; two thirds of value on the Outer Ring Road', unit: 'Market value at 31-Dec-2025 (₹ crore)', x: PK.map(r => r.name.replace(/ \(.*$/, '').replace(/^Bagmane /, '').replace(' Business Park', '').replace(' @ Bagmane Capital Tech Park', '')), series: [{ name: 'Value', values: PK.map(r => Math.round(r.mv)), fmt: 'num' }], labels: 'all', source: 'FOD p.39 (valuer Kzen Valtech; total ₹40,263 cr)' },
      { type: 'stacked', title: 'Tenants: technology, e-commerce and chips', unit: 'Share of gross contracted rent, Dec-2025 (%)', x: ['Rent mix'], series: [{ name: 'Technology', values: [PR.gcvShares.technologyPct], fmt: 'pct' }, { name: 'Semiconductor', values: [PR.gcvShares.semiconductorPct], fmt: 'pct' }, { name: 'Electronics & e-commerce', values: [PR.gcvShares.electronicsEcommercePct], fmt: 'pct' }, { name: 'Others', values: [Math.round((100 - PR.gcvShares.technologyPct - PR.gcvShares.semiconductorPct - PR.gcvShares.electronicsEcommercePct) * 10) / 10], fmt: 'pct', color: '#9aa5b1' }], source: 'FOD pp.34-35' },
    ] },
    { pair: [
      { type: 'column', title: 'Distributions per unit: ₹6.16 projected for FY27', unit: '₹ per unit; projection vs GAM', x: ['FY27', 'FY28', 'FY29', 'FY30'], series: [{ name: 'Manager\'s projection', values: PJ.dpu, fmt: 'n2' }, { name: 'GAM', values: [...dpu.map(v => Math.round(v * 100) / 100), null], fmt: 'n2' }], labels: 'all', source: 'FOD p.398; GAM estimates' },
      { type: 'column', title: 'Q1FY27 on plan: revenue and NOI +16%', unit: 'Full-quarter revenue and NOI, management estimates (₹ crore)', x: ['Q1FY26', 'Q1FY27'], series: [{ name: 'Revenue', values: [630, 734], fmt: 'num' }, { name: 'NOI', values: [571, 661], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.7' },
    ] },
    { pair: [
      { type: 'line', title: `Forward yield: median ${n2(yStat.med)}% since mid-June, ${n2(yNow)}% on 30-Sep`, unit: 'FY28E DPU ÷ daily close (%)', x: SER.map(x => x.d), series: [{ name: 'Forward yield', values: SER.map(x => Math.round(x.y * 100) / 100), fmt: 'pct', thin: true }], labels: 'last', lines: [{ v: Math.round(yStat.med * 100) / 100, text: `Median ${n2(yStat.med)}%` }, { v: base.target, text: `Target ${n2(base.target)}%`, color: '#cf8f1f' }], source: 'Screener.in daily closes; GAM FY28E DPU' },
      { type: 'hbar', title: 'Office REITs: yields a little above their medians since June', unit: 'Price-based yield move, 30-Sep vs median 15-Jun to 30-Sep-2026 (%)', x: MV.rows.map(r => X.shortName(r.sym)), series: [{ name: 'Move', values: MV.rows.map(r => Math.round(r.move * 100) / 100), fmt: 'pct' }], labels: 'all', source: 'Screener.in daily closes; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} and the cross-checks', unit: `₹ per unit; price ₹${n2(price)}`, x: [...CROSS.map(c => c.name), 'GAM bull', 'GAM bear'], series: [{ name: 'Value', values: [...CROSS.map(c => c.value), X.SC.bull.tp, X.SC.bear.tp], fmt: 'inr' }], labels: 'all', highlight: CROSS[0].name, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
      { type: 'hbar', title: 'No sensitivity changes the rating except a peer\'s lower multiple', unit: '12-month value (₹ per unit)', x: SENS.map(r => r.name), series: [{ name: 'Value', values: SENS.map(r => r.tp), fmt: 'inr' }], labels: 'all', highlight: SENS[0].name, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.parks, P3.leasing, P3.growth, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
