// CESC report, part B: cover, the story in charts, and the merger of the part files (business, history, industry,
// Kolkata, thermal, distribution, renewables, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, risks, glossary, statement notes). Shared inputs in CESC.ctx.js; forecast and valuation figures
// are live tokens ({{...}}) or computed from the model, so they follow assumptions.json.
const X = require('./CESC.ctx');
const { F, V, SA, A26, QS, n0, n1, n2, price, MULT, HPB, FAC, rating, medTp, SP, ST, RS, CB, PL, IS, shares, nd, ndEb, reSep, coreSep, reBook, fwdPb, X: MX } = X;
const P2 = require('./CESC.part2'), P2B = require('./CESC.part2b'), P3 = require('./CESC.part3'), P4 = require('./CESC.part4'), P4B = require('./CESC.part4b'), P5B = require('./CESC.part5b'), P5 = require('./CESC.part5'), P6 = require('./CESC.part6');
const fy = SA.map(s => s.fy), ps = re => SP.find(p => re.test(p.name))?.perShare || 0;
const sr = re => X.SENS.find(s => re.test(s[0]))?.[2] || 0;
const segV = (k, kk) => [...SA.map(s => s[kk]), ...F.seg[k].adjEbitda.map(Math.round)];
const q1 = QS[1], q0 = QS[0];
const ebGap = Math.max(...[PL, IS].flatMap(b => [0, 1].map(i => Math.abs(X.streetEb[i] / b.ebitda[i] - 1) * 100)));

const cover = {
  headline: 'A safe licence carrying a renewables bet the price already pays for: SELL',
  lead: `CESC has supplied Kolkata since 1899 and is the only licensee in 567 sq km until 2038, earning a regulated return with losses ~2 points below the regulator's norm. Around that core sit Haldia (a regulated PPA), Dhariwal (better contracts since FY26), Noida, Chandigarh and four franchise towns, and Purvah, a renewables arm that has contracted 4.8 GWp and is buying ReNew's 1.4 GWp. On the street's method (book for the regulated businesses, EV/EBITDA for renewables) at the multiples CESC has earned since 2021, the shares are worth {{dcf.tp|inr}}: {{dcf.upside|chg}} from ₹${n2(price)}.`,
  arguments: [
    { h: 'The licence is excellent, and capped', p: `Kolkata's losses fell from ${SA[0].kolLoss}% (FY23) to ${A26.kolLoss}% (FY26) against WBERC norms of 9-8%: the gap is profit. But the return is set by the regulator, and the regulatory income that propped up reported profit is fading: standalone ₹1,496 / 1,135 / 535 cr in FY24-26 and ₹${q1.kolReg} cr in Q1FY27 (₹${q0.kolReg} cr). We model Kolkata's EBITDA at ₹${F.seg.kol.adjEbitda.map(n0).join(' / ')} cr in FY27-29E vs ₹${n0(A26.kolEb)} cr in FY26.` },
    { h: 'Renewables: real, large, and back-ended', p: `Purvah has eight contracted projects (Bhadla operating; the Kolkata hybrid in FY27; Noida's in FY28; REMCL and SECI wind in FY29; three more in FY30) plus ReNew's 1.4 GWp. We model ~₹${n0(RS.capex.reduce((s, x) => s + x, 0))} cr of organic spend over FY27-29E plus ReNew's ₹4,859 cr EV, and renewables EBITDA of ₹${RS.rows.map(r => n0(r.eb)).join(' / ')} cr. Most of the money goes in before the EBITDA comes out: net debt rises from ₹15,945 cr (Mar-26) to ₹${n0(nd[2])} cr (Mar-29E), ${n1(ndEb[2])}x Screener EBITDA.` },
    { h: 'Our numbers are below the street', p: `EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} vs PL ₹${PL.eps.map(n1).join(' / ')} (before minorities) and I-Sec ₹${IS.eps.map(n1).join(' / ')}: faster-falling regulatory income and the full interest and depreciation on the renewables build. EBITDA on the brokers' basis (incl. regulatory income) is within ${Math.ceil(ebGap)}% of PL's and I-Sec's.` },
    { h: 'Valuation: the street pays for the plan in advance', p: `Kolkata, thermal and distribution at ${MULT.pb.base}x book (own forward median ${n2(HPB.med)}x since Apr-2021 × the nine Power peers' ${n2(FAC.pb)}% move) on Sep-28E book excluding the renewables' share = ₹${n0(ps(/^Kolkata/))}; renewables at ${MULT.ev.base}x Sep-28E EBITDA less their debt, plus FY30 projects at cost = ₹${n0(ps(/^Renew/) + ps(/project net debt/) + ps(/earn nothing/) + ps(/minorities/))}. Target {{dcf.tp|inr}}; P/E ₹${n0(X.mv('pe').value)} and DCF ₹${n0(X.mv('dcf').value)} as cross-checks. Forward P/B re-rated from ~0.9x to ~1.6-1.8x from 2024; on the post-break window (flagged, 1-Dec rule) the value is ₹${n0(sr(/after the re-rating/))}: still a SELL. The street's six BUYs (median ₹${n0(medTp)}) pay 1.5-2.7x book and 8.5-13x renewables EBITDA.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (regulatory income, discounting charge)', v: 'AMBER' },
    { k: 'Governance (group-run, no pledges; group loans)', v: 'GREEN' },
    { k: 'Earnings momentum (Q1FY27 EBITDA −3%, owners\' profit +4%)', v: 'AMBER' },
    { k: 'Balance sheet (net debt/EBITDA to ~6x)', v: 'RED' },
    { k: 'Valuation (vs own history, after renewables debt)', v: 'RED' },
  ],
  catalysts: [
    'ReNew SPV purchase: completion guided before 31-Oct-2026 (1.4 GWp, EV ₹4,859 cr).',
    'Q2FY27 results (due by mid-November 2026): regulatory income, Dhariwal tariffs, the Kolkata hybrid\'s progress.',
    'WBERC true-ups for FY23 onwards and the Supreme Court\'s three-year clearance of regulatory assets.',
    'Funding: CARE expects a fresh equity raise at Purvah by FY28-end; any external investor\'s price vs book.',
    'Noida Power\'s licence (to Jun-2029) and the UP distribution privatisation (not in our numbers).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const ndHist = [11598, 11776, 13877, 15945]; // Screener: borrowings incl. leases less cash and investments, FY23-FY26
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'hbar', title: 'Distribution losses FY26: Kolkata well inside its norm; Malegaon is the problem', unit: 'T&D loss (%)', x: ['Kolkata (norm 8%)', 'Greater Noida', 'Chandigarh', 'Malegaon (franchise)'], series: [{ name: 'Loss %', values: [A26.kolLoss, A26.noidaLoss, A26.cpdlLoss, A26.malegaonLoss], fmt: 'n1' }], labels: 'all', source: 'AR FY26; Q4FY26 presentation; WBERC norm per CARE / company' },
      { type: 'stacked', title: 'EBITDA by business (company basis): renewables carry the growth', unit: 'EBITDA incl. other and regulatory income (₹ crore)', x: [...fy, ...F.years], series: [{ name: 'Kolkata', values: segV('kol', 'kolEb'), fmt: 'num' }, { name: 'Thermal subsidiaries', values: segV('gen', 'genEb'), fmt: 'num' }, { name: 'Other distribution', values: segV('dist', 'distEb'), fmt: 'num' }, { name: 'Renewables', values: segV('re', 'reEb'), fmt: 'num' }], labels: 'none', source: 'Presentations FY23-FY26 (cluster PBDIT); GAM estimates FY27-29E (before inter-company eliminations)' },
    ] },
    { pair: [
      { type: 'column', title: 'Regulatory income: the support that is fading', unit: 'Net regulatory income, consolidated (₹ crore)', x: [...fy, ...F.years], series: [{ name: 'Regulatory income', values: [...SA.map(s => s.reg), ...X.OB.regulatory], fmt: 'num' }], labels: 'all', source: 'AR / presentations FY23-FY26; GAM estimates (oiBuild). Q1FY27: ₹180 cr (₹233 cr)' },
      { type: 'column', title: `Renewables in service: 435 MWp → ~${n1(RS.rows[2].mwpEnd / 1000)} GWp (Mar-29E)`, unit: 'MWp at year-end', x: ['Q1FY27', ...F.years], series: [{ name: 'GAM', values: [435, ...RS.rows.map(r => Math.round(r.mwpEnd))], fmt: 'num' }], labels: 'all', source: 'Q1FY27 and Sep-2026 presentations; GAM (reBuild, incl. ReNew\'s 1,411 MWp from Nov-2026)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Capex: ₹3,916 cr in FY26 → ₹6,000-12,000 cr a year', unit: 'Capex (₹ crore)', x: ['FY26', ...F.years], series: [{ name: 'Renewables (organic)', values: [2774, ...CB.reOrganic], fmt: 'num' }, { name: 'ReNew SPVs (EV)', values: [0, ...CB.renew], fmt: 'num' }, { name: 'Cell plant', values: [0, ...CB.cellPlant], fmt: 'num' }, { name: 'Distribution & other', values: [1142, ...CB.other], fmt: 'num' }], labels: 'none', source: 'AR FY26 (Purvah ₹2,774 cr, note 41); GAM estimates' },
      { type: 'column', title: `Net debt: ₹15,945 cr (FY26) → ₹${n0(nd[2])} cr (FY29E)`, unit: 'Net debt (₹ crore)', x: [...fy, ...F.years], series: [{ name: 'Net debt', values: [...ndHist, ...nd.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings incl. leases less cash and investments); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B since Apr-2021: median ${n2(HPB.med)}x; our ${MULT.pb.base}x`, unit: 'Price ÷ next year\'s book per share (x)', x: MX.sPb.map(r => r[0]), series: [{ name: 'Forward P/B', values: MX.sPb.map(r => Math.round(r[1] * 100) / 100), fmt: 'x' }], labels: 'last', yearTicks: true, source: 'Screener.in prices and book values; GAM (house points, CESC.mult.js). The re-rating from 2024 is flagged; see Valuation' },
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} (₹ per share)`, unit: '₹ per share', x: ['Kolkata, thermal, distribution (P/B)', 'Renewables EV', 'Renewables debt (Sep-27E)', 'FY30 projects at cost', 'Purvah minorities'], series: [{ name: '₹/share', values: [/^Kolkata/, /^Renew/, /project net debt/, /earn nothing/, /minorities/].map(re => Math.round(ps(re) * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'GAM Research (sum of the parts)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2B.kolkata, P2B.thermal, P2B.distribution, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4B.forecasts, P5.street, P5B.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
