// Mangalore Refinery & Petrochemicals report, part B: cover, the story in charts, and the merger of part2-6 (business,
// history, industry, tailwind test, refining economics, retail/petchem/projects, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in MRPL.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./MRPL.ctx');
const { F, V, A, SG, EPT, FYH, bld, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, ebSep, ndSep, fwdEvNow, SP, evRows, ST, shares, eptAvg } = X;
const P2 = require('./MRPL.part2'), P3 = require('./MRPL.part3'), P4 = require('./MRPL.part4'), P5 = require('./MRPL.part5'), P6 = require('./MRPL.part6');
const mon = d => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+d.slice(5, 7) - 1];

const cover = {
  headline: `A good refinery, a heavy balance sheet, a full price: ${rating}`,
  lead: `Mangalore Refinery & Petrochemicals runs one complex 15 MMTPA refinery on the Karnataka coast, 89% owned by ONGC and HPCL. It is almost a pure refiner, so its profit is the refining margin: EBITDA ₹7,857 cr in FY24, ₹2,306 cr in FY25, ₹6,330 cr in FY26, ₹1,318 cr in Q1FY27 as the export duty capped the war-time cracks. Its own one-year-forward EV/EBITDA has a median of ${n1(OWN.med)}x since Apr-2021 (FY25 trough left out), and refiners trade ${Math.abs(sectorMv).toFixed(1)}% below their five-year medians. On ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr, less ~₹${n0(ndSep)} cr of net debt, we get **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}) uses 5-6.7x and adds chemicals and retail options. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Earnings are the refining margin, and the state taxes the peaks', p: `EBITDA per tonne of crude was ₹1,270 in FY25 and ₹4,730 in FY24; the FY22-26 average is ₹${n0(eptAvg)}. In Q1FY27 diesel and petrol cracks were at decade highs, yet MRPL's implied GRM was only US$8.3/bbl (PL) because the special export duty and dearer crude took the gain. We forecast ₹3,300-3,400 a tonne, the five-year average, not the war-time peak.` },
    { h: 'A good refinery, but no moat', p: 'Nelson complexity ~11.7, a port next door, 116+ crude grades, 105-120% utilisation and a diesel- and jet-rich slate earn a better margin than simple refineries. But prices are set in Singapore and by Delhi\'s duties, the company is a single site, and retail (252 outlets), chemicals and SAF are years from mattering.' },
    { h: 'Debt turns a mid-cycle multiple into a low equity value', p: `Borrowings incl. leases were ₹15,341 cr at Mar-26 (debt/equity ~1x) after the crude spike doubled inventories; net debt is about half the market value. At ${MULT.base}x, each 0.5x of multiple is ~₹${n0(0.5 * ebSep / shares)} a share and each US$1/bbl of GRM ~₹${n0(1050 * MULT.base / shares)}: the equity is a thin, volatile slice of the enterprise.` },
    { h: 'Valuation: the street\'s method, a derived multiple', p: `The street values MRPL on 5.0-6.7x FY28E EV/EBITDA less net debt. MRPL's own history since 2021 is ${n1(OWN.med)}x, and the sector has de-rated. At ₹${n0(price)} the stock prices ~${n1(fwdEvNow)}x FY28E core EBITDA, above every year of its history except the FY25 trough. Cross-checks: DCF ₹${n0(mv('dcf').value)}, P/E ₹${n0(mv('pe').value)} (P/E ignores the debt). Even with FY25 kept or on normalised EBITDA, value stays well below the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (tax reset, forex in EBITDA, Q1 exceptional gain)', v: 'AMBER' },
    { k: 'Governance (no independent directors; GRM disclosure stopped)', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Balance sheet (debt ~1x equity)', v: 'RED' },
    { k: 'Valuation (vs own history)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): implied GRM after SAED, throughput, inventory effects, and debt at Sep-26 in the half-yearly balance sheet.',
    'Government decisions on the special additional excise duty (export windfall levy).',
    'Crude and product cracks after the West Asia war: Singapore diesel and petrol cracks; crude price (working capital).',
    'Independent director appointments; any return of GRM disclosure.',
    'Phase IV (crude to chemicals) decision; retail roll-out toward 500 outlets; bio-ATF unit (Jan-2027).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const qs = X.M.quarterly, ql = qs.labels;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'GRM: −US$0.2 to 10.4/bbl over ten years', unit: 'Reported GRM (US$/bbl)', x: SG.grmLong.labels, series: [{ name: 'GRM', values: SG.grmLong.values, fmt: 'n1' }], labels: 'all', source: 'AR FY26, ten-year performance table' },
      { type: 'column', title: 'EBITDA per tonne: ₹1,270 in a bad year, ₹4,730 in a good one', unit: 'EBITDA per tonne of crude throughput (₹)', x: [...FYH, ...F.years], series: [{ name: '₹ per tonne', values: [...FYH.map(f => EPT[f]), ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; company releases via PL (throughput); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹2,785 cr in Q3FY26, ₹1,318 cr in Q1FY27', unit: 'EBITDA (₹ crore)', x: ql, series: [{ name: 'EBITDA', values: qs.ebitda, fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net profit: ₹56 cr in FY25, ₹1,925 cr in FY26 (after a tax one-off)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Net debt: ~₹14,700 cr at Mar-26; falls only if crude does', unit: 'Net debt (₹ crore)', x: ['Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...A.netDebt.slice(-5), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (borrowings incl. leases less cash and investments)' },
      { type: 'line', title: `Forward core EV/EBITDA: ${n1(OWN.med)}x median, our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(Math.min(r.m, 16) * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA (capped at 16x in the FY25-forward weeks)' },
    ] },
    { pair: [
      { type: 'hbar', title: `From EBITDA to our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['EBITDA × multiple', 'Less: net debt (Sep-27E)', 'Equity value'], series: [{ name: '₹/share', values: [...SP.map(p => Math.round(p.perShare)), Math.round(SP.reduce((s, p) => s + p.perShare, 0))], fmt: 'inr' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker} (${mon(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.refining, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
