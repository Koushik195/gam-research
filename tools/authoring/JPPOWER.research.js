// Jaiprakash Power Ventures report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in
// JPPOWER.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./JPPOWER.ctx');
const { F, V, SA, yr, QS, bld, n0, n1, n2, price, mv, OWN, MULT, FAC, rating, fwdEvNow, SP, evRows21, shares, ebSep, REC, SAND, APL_PX, SENS2, buyBelow } = X;
const P2 = require('./JPPOWER.part2'), P3 = require('./JPPOWER.part3'), P4 = require('./JPPOWER.part4'), P5 = require('./JPPOWER.part5'), P6 = require('./JPPOWER.part6');
const ps = re => SP.find(p => re.test(p.name))?.perShare || 0;
const fy = ['FY24', 'FY25', 'FY26'];

const cover = {
  headline: `A merchant power producer with a new owner and an old past: ${rating} on the rule, but the claims decide it`,
  lead: `Jaiprakash Power Ventures runs 2,220 MW of coal and hydro plants, sells about half its output at exchange prices and has almost no net debt after the 2019 restructuring. Adani Power bought the bankrupt promoter's 24% in May-2026 at ₹${n2(APL_PX)} a share. At ₹${n2(price)} the stock trades at ${n1(fwdEvNow)}x our FY28E EBITDA (CCCPs in EV); ${MULT.base}x Sep-28E EBITDA (own median since the FY24 turnaround × the power peers' ${n1(Math.abs(FAC.ev))}% de-rating), less the ₹3,806 cr convertible preference shares and the ₹511 cr NARCL settlement, gives {{dcf.tp|inr}} ({{dcf.upside|chg}}). No broker covers it. The audit is qualified, and the lenders' ₹${n0(REC)} cr recompense claim alone would take value to ~₹${n1(SENS2[0][2])}.`,
  arguments: [
    { h: 'Good plants, priced by the market', p: `Nigrie (1,320 MW, supercritical, pit-head) ran at 88.8% PLF in FY26; Bina at 75%; Vishnuprayag sells under a cost-plus PPA to ~2037. But about half the units are merchant: EBITDA per unit fell from ₹${n2(yr('FY24').ebitdaPerKwh)} (FY24) to ₹${n2(yr('FY26').ebitdaPerKwh)} (FY26) as exchange prices fell, then Q1FY27 jumped to ₹759 cr of EBITDA on a price spike. We forecast ₹${bld.map(b => n2(b.epk)).join(' / ')} per unit: EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr.` },
    { h: 'The balance sheet is clean; the claims are not', p: `Net debt was ₹899 cr at Mar-26 and should turn to net cash. Outside it: ₹3,806 cr of CCCPs that convert at market (a claim we deduct), the lenders' recompense claim of ₹${n0(REC)} cr (disputed, not provided, audit qualified), Andhra Pradesh sand-mining notices of up to ₹${n0(SAND)} cr (stayed, disputed), and the NARCL guarantee claim, settled for ₹511 cr on 19-Sep-2026.` },
    { h: 'A new owner, not yet a new company', p: `Adani Power, India's largest private thermal producer, owns 24% and put three nominees on the board in May-2026. The coal mine is being surrendered and Nigrie will need bought coal. The chairman from the old promoter group is in judicial custody (ED case on group companies). Disclosure is thin: no presentations, no calls.` },
    { h: `Valuation: ${rating} by a whisker on the rule`, p: `${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr gives {{dcf.tp|inr}} (unrounded ₹${n2(mv('sotp').value)}); BUY needs the price below ₹${n1(buyBelow)}. P/E cross-check ₹${n1(mv('pe').value)}, DCF ₹${n1(mv('dcf').value)}; bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}. Half the recompense claim gives ₹${n1(SENS2[1][2])} (SELL). We publish the rule's answer and would underwrite nearer the half-claim value until the claims are settled.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (qualified audit, unprovided claims)', v: 'RED' },
    { k: 'Governance (chairman in custody, qualified controls)', v: 'RED' },
    { k: 'Predictability (half merchant, no guidance)', v: 'RED' },
    { k: 'Earnings momentum (Q1 spike, FY28E lower)', v: 'AMBER' },
    { k: 'Competitive position (no moat)', v: 'RED' },
    { k: 'Valuation (below own median, before claims)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): merchant prices after the spike; the NARCL payment and withdrawal of the IBC application.',
    'Lenders\' recompense claim: any settlement, and whether the auditors drop the qualification.',
    'Coal for Nigrie after the Amelia (North) surrender, and any compensation for the mine.',
    'Adani Power\'s plans: board control, use of the Nigrie and Bina sites, any move on the minorities.',
    'AP High Court on the sand-mining demands (stayed).',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'EBITDA per unit: ₹1.65 (FY24) → ₹0.97 (FY26); our ₹1.17-1.25', unit: 'EBITDA per unit sold (₹/kWh)', x: [...fy, ...F.years], series: [{ name: '₹/kWh', values: [...fy.map(f => yr(f).ebitdaPerKwh), ...bld.map(b => b.epk)], fmt: 'n2' }], labels: 'all', source: 'AR FY24-FY26 (MU); Screener.in (EBITDA); GAM estimates' },
      { type: 'column', title: 'Units sold steady at 13-14 billion', unit: 'Saleable energy (MU)', x: [...fy, ...F.years], series: [{ name: 'MU', values: [...fy.map(f => yr(f).salesMu), ...bld.map(b => b.mu)], fmt: 'num' }], labels: 'all', source: 'AR FY24-FY26; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: Q1FY27 ₹759 cr after ₹121 cr in Q4FY26', unit: 'EBITDA (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in; Q1FY27 results' },
      { type: 'column', title: 'Net debt from ₹21,000 cr (Mar-19) to under ₹1,000 cr', unit: 'Borrowings less cash and investments (₹ crore)', x: ['FY19', 'FY21', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Net debt', values: [20983, 4818, 4390, 2764, 1727, 899], fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheets (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2024; our ${MULT.base}x`, unit: 'EV incl. CCCPs ÷ next year\'s EBITDA (x)', x: evRows21.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows21.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median from Apr-2024 ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our ${MULT.base}x`, color: '#b4232a' }], source: 'Screener.in prices and balance sheets; AR FY26; GAM FY27-28E' },
      { type: 'hbar', title: 'Claims outside the balance sheet vs the market value (₹ crore)', unit: '₹ crore', x: ['Market value (30-Sep-2026)', 'Sand notices (incl. show-cause)', 'Lenders\' recompense', 'CCCPs (in equity)', 'NARCL settlement'], series: [{ name: '₹ cr', values: [Math.round(X.mcap), Math.round(SAND), Math.round(REC), 3806, 511], fmt: 'num' }], labels: 'all', source: 'AR FY26; Q1FY27 results; press summary of 19-Sep-2026 disclosure' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Power operations', 'Net cash (Sep-27E)', 'CCCPs', 'NARCL settlement'], series: [{ name: '₹/share', values: [/^Power/, /net debt/, /CCCP/, /NARCL/].map(re => Math.round(ps(re) * 100) / 100), fmt: 'n2' }], labels: 'all', source: `GAM Research. Sep-28E EBITDA ₹${n0(ebSep)} cr × ${MULT.base}x; ${n2(shares)} cr shares.` },
      { type: 'hbar', title: 'The claims decide the value (₹ per share)', unit: '₹ per share', x: ['Base (no claims)', 'Half recompense', 'Full recompense', 'Share price', 'Adani Power paid'], series: [{ name: '₹', values: [mv('sotp').value, SENS2[1][2], SENS2[0][2], price, APL_PX].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'GAM Research; ianslive (21-May-2026)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.operations, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
