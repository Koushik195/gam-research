// Adani Ports report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, domestic ports, international/logistics/marine, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in ADANIPORTS.ctx.js (+ ctx2.js); forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./ADANIPORTS.ctx');
const { F, V, A, SA, QS, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, nd27, ebSep, pc2, C, SEGK, AS } = X;
const P2 = require('./ADANIPORTS.part2'), P3 = require('./ADANIPORTS.part3'), P4 = require('./ADANIPORTS.part4'), P5 = require('./ADANIPORTS.part5'), P6 = require('./ADANIPORTS.part6');
const Q = C.q1fy27, yr = f => SA.find(a => a.fy === f);
const segName = { dom: 'Domestic ports', intl: 'International ports', log: 'Logistics', mar: 'Marine', sez: 'SEZ and others' };
const hk = { dom: 'domEbitda', intl: 'intlEbitda', log: 'logEbitda', mar: 'marEbitda', sez: 'sezEbitda' };

const cover = {
  headline: `India's best port franchise, but the price already pays for the growth: ${rating}`,
  lead: `APSEZ handles 27% of India's port cargo and 45% of its containers, earns 73% EBITDA margins at its domestic ports and is adding overseas ports (NQXT, Colombo), logistics and marine services. Q1FY27 EBITDA rose ${n0((Q.ebitda / Q.ebitdaPrev - 1) * 100)}% to ₹${n0(Q.ebitda)} cr, but domestic volume grew only ${n1((Q.domVol / Q.domVolPrev - 1) * 100)}%; much of the growth was NQXT, bought from the promoter group for new shares. We forecast EBITDA of ₹${F.ebitda.map(n0).join(' / ')} cr for FY27-29E, close to the street. The street values APSEZ on EV/EBITDA; the stock's own forward median since Apr-2021 is ${n1(OWN.med)}x and the infrastructure-asset set trades ${pc2(sectorMv)} against its five-year medians, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt of ₹${n0(nd27)} cr and minorities: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}) uses 16-17x. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A wide moat at home', p: `Mundra and 14 other ports and terminals on India's three coasts, ${n0(C.business.capacity.total)} MMT of capacity, 27% of national cargo and 45% of containers; domestic ports earned ₹${n0(yr('FY26').domEbitda)} cr of EBITDA in FY26 at a 73% margin and 23% ROCE (company). Pricing did the work in Q1FY27: revenue +12% on volume +2%.` },
    { h: 'Growth now comes from lower-return businesses', p: `International ports, logistics and marine were ${n0((yr('FY26').intlRev + yr('FY26').logRev + yr('FY26').marRev) / yr('FY26').sales * 100)}% of FY26 revenue but earn 8-13% ROCE (company). Ambition 2031 plans ₹90,000-1,00,000 cr of capex over five years; management is open to large overseas deals (talk of Associated British Ports) with leverage up to 2.5x EBITDA.` },
    { h: 'Governance: the past is closed; the structure remains', p: 'The 2023 short-seller allegations, the 2024 US case (against a director, not the company) and the 2026 SEBI matters are closed or settled without admission. What remains is a controlling family that sells APSEZ assets (NQXT) and owns large customers: AMBER, not RED.' },
    { h: 'Valuation: full on the house rule', p: `At ₹${n0(price)} the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS, above its own forward median of ${n1(OWN.med)}x. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. At the street's 16.5x the value would be ~₹${X.atMult(16.5)}: the gap to the street is the multiple, not the earnings.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (JV contra lines, acquisitions, small one-offs)', v: 'AMBER' },
    { k: 'Governance (promoter related-party deals; closed allegations)', v: 'AMBER' },
    { k: 'Predictability (domestic volume, geopolitics)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation (above own history; street higher)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether FY27 EBITDA guidance (₹25,000-26,000 cr) is raised after the first half.',
    'Monthly cargo updates: domestic growth excluding NQXT; Krishnapatnam recovery; rail container volumes.',
    'Vizhinjam: Kerala approval for the 49% sale to MSC (US$1.397 bn).',
    'Any large overseas acquisition (press talk of Associated British Ports in Jul-2026; no bid announced by 30-Sep-2026).',
    'Gujarat concession renewals (from 2028; Mundra in 2031).',
    'West Asia: Gulf shipping, Haifa volumes, offshore marine work.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const segE = k => [...['FY25', 'FY26'].map(f => yr(f)[hk[k]]), ...F.seg[k].adjEbitda.map(Math.round)];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Cargo: 339 MMT (FY23) to 501 MMT (FY26), incl. overseas ports', unit: 'Cargo handled (MMT)', x: SA.map(a => a.fy), series: [{ name: 'MMT', values: SA.map(a => a.cargo), fmt: 'n1' }], labels: 'all', source: 'Company results releases' },
      { type: 'stacked', title: 'EBITDA by business: domestic ports carry the group', unit: 'EBITDA (₹ crore, company basis)', x: ['FY25', 'FY26', ...F.years], series: SEGK.map((k, i) => ({ name: segName[k], values: segE(k), fmt: 'num', ...(i === 4 ? { color: '#8c6d31' } : {}) })), labels: 'none', source: 'Company segment disclosure; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA (company): ₹4,800 cr to ₹6,500 cr in seven quarters', unit: 'EBITDA (₹ crore, company basis)', x: QS.slice(1).map(q => q.q), series: [{ name: 'EBITDA', values: QS.slice(1).map(q => q.coEbitda), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Net debt: falls on our numbers if there are no new acquisitions', unit: 'Net debt (₹ crore; FY27-29E incl. deposits over 12 months)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', ...F.years], series: [{ name: 'Net debt', values: [...[4, 3, 2, 1].map(j => A.netDebt[A.labels.length - j]), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Infrastructure-asset peers' EV/EBITDA vs their five-year medians: median ${pc2(sectorMv)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: X.USED.map(X.shortName), series: [{ name: 'Move', values: X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM (Adani Ports, JSW Infrastructure and GMR Airports excluded)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: X.SP.map(p => p.name.replace(/ \(.*\)/, '')), series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.ports, P3.beyond, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
