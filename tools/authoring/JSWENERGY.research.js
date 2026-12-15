// JSW Energy report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// operations, growth, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in JSWENERGY.ctx.js/ctx2.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json.
const X = require('./JSWENERGY.ctx');
const { F, V, SA, n0, n1, n2, price, OWN, OWNW, MULT, SENS, STREETX, sectorMv, rating, medTp, fwdEvNow, fwdEvSep, SP, evRows, ST, shares, ebSep, T, H, W, mv, ndA, ndF, at } = X;
const P2 = require('./JSWENERGY.part2'), P3 = require('./JSWENERGY.part3'), P4 = require('./JSWENERGY.part4'), P5 = require('./JSWENERGY.part5'), P5b = require('./JSWENERGY.part5b'), P6 = require('./JSWENERGY.part6');
const ps = re => SP.find(p => re.test(p.name))?.perShare || 0;
const yr = f => SA.find(a => a.fy === f), post = SENS[1];
const capX = ['Mar-25', 'Mar-26', 'Jul-26', 'FY27E', 'FY28E', 'FY29E'];
const thermalMw = [5658, 5658, 5658, 5658, 6558, 6558], hydroMw = [1391, 1631, 1781, 1781, 1781, 1781], wsMw = [5169, 6165, 7096, ...W.endMw];
const segY = ['FY23', 'FY24', 'FY25', 'FY26'];

const cover = {
  headline: `A bigger, greener JSW Energy, bought with debt; at ₹${n0(price)} the stock already prices our forecasts: ${rating}, target {{dcf.tp|inr}}`,
  lead: `JSW Energy has tripled its capacity since 2021 to 14.5 GW (61% renewables and hydro, 96% under long-term contracts) by building and, mostly, by buying: Mytrah, KSK Mahanadi, O2 Power. EBITDA rose from ₹2,913 cr (FY21) to ₹10,068 cr (FY26), but interest and depreciation took ~90% of it and profit to owners has barely moved. With ~13.6 GW under construction and ₹20,000 cr of capex a year, we model EBITDA of ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr in FY27-29E and net debt of ~₹1.05 lakh cr by FY29E. On EV/EBITDA, the street's method, the stock's own forward median since 2021 (${n1(OWN.med)}x) with no change in the sector's multiple gives ${MULT.base}x Sep-28E EBITDA and {{dcf.tp|inr}} ({{dcf.upside|chg}}). The street (median ₹${n0(medTp)}) pays 12-15x for the 30 GW plan; we pay for what is under construction.`,
  arguments: [
    { h: 'Growth is real, and mostly contracted', p: `Renewable additions of ~3 GW a year (1.1 GW already by 8-Jul-2026), Mahanadi unit 4 (600 MW) in FY28 and the 300 MW Maruti plant take EBITDA up ~17% a year to FY29E in our model. Nearly all new capacity has signed PPAs; storage (29.6 GWh locked in, pumped hydro from FY30) is the next leg.` },
    { h: 'But the plan has slipped before', p: `The 2021 plan promised net debt/EBITDA below 4.5x by FY25; it was ~6x at Mar-26 (company). FY26 organic renewable additions were ~1.25 GW. We assume 2.85-3.5 GW of wind/solar a year (${n0(W.endMw[2] + 1781 + 6558)} MW in total by FY29E against the 30 GW-by-2030 target), not the plan.` },
    { h: 'Thin profit under a heavy balance sheet', p: `FY26 profit to owners (₹2,239 cr) included ₹1,016 cr of deferred-tax credits; underlying it was ~₹1,200 cr. We forecast EPS of ₹${F.eps.map(n2).join(' / ')} for FY27-29E (street ₹9-11 for FY27E), as finance cost rises to ₹${n0(F.interest[2])} cr by FY29E and the lenders still own 26% of Mahanadi.` },
    { h: 'Valuation: fair on the house rule', p: `${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr, less ₹${n0(X.ndSep)} cr of net debt at Sep-27E, minorities and the warrants, plus the May-2026 QIP cash, gives {{dcf.tp|inr}}: ${rating}. The post-break window (since Apr-2025) gives ₹${n0(post.tp)}; the street's segment multiples on our EBITDA give ₹${n0(STREETX[1].tp)} (MOFSL) to ₹${n0(STREETX[3].tp)} (Jefferies). Own P/E gives ₹${n0(mv('pe').value)}; the DCF at a 10% WACC is negative. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (deferred-tax credits, minorities)', v: 'AMBER' },
    { k: 'Governance (group links; promoters adding equity)', v: 'GREEN' },
    { k: 'Earnings momentum (Q1FY27 PAT −37%)', v: 'AMBER' },
    { k: 'Balance sheet (net debt ~6x EBITDA, rising)', v: 'RED' },
    { k: 'Valuation (near our target)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): renewable additions against the 3 GW FY27 plan, hydro after the weak Q1, Mahanadi back to normal.',
    'Completion of the purchase of the lenders\' 26% of JSW Mahanadi, and its price.',
    'Conversion of the promoter warrants (₹1,875 cr due by Jul-2027) and further JSW Steel share sales.',
    'Maruti Clean Coal (300 MW) and GE boiler acquisitions closing; Mahanadi unit 4 commissioning (FY28).',
    'Pumped storage: Bhavali (MSEDCL) construction progress; new BESS and PSP awards.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: `Capacity: 12.2 GW (Mar-25) → 14.5 GW (Jul-26) → ${n1((W.endMw[2] + 1781 + 6558) / 1000)} GW (FY29E)`, unit: 'MW, period end', x: capX, series: [{ name: 'Thermal', values: thermalMw, fmt: 'num' }, { name: 'Hydro', values: hydroMw, fmt: 'num' }, { name: 'Wind, solar, hybrid', values: wsMw, fmt: 'num' }], labels: 'none', source: 'Company presentations (Mar-25 incl. O2 Power); GAM estimates (incl. Mahanadi unit 4 and Maruti in FY28E)' },
      { type: 'stacked', title: 'EBITDA by segment: renewables overtake thermal from FY27E', unit: 'EBITDA before other income (₹ crore)', x: [...segY, ...F.years], series: [{ name: 'Thermal', values: [...segY.map(f => yr(f).thermalEbitda), ...F.seg.thermal.adjEbitda.map(Math.round)], fmt: 'num' }, { name: 'Renewables incl. hydro', values: [...segY.map(f => yr(f).reEbitda), ...F.seg.re.adjEbitda.map(Math.round)], fmt: 'num' }, { name: 'Storage and others', values: [...segY.map(f => yr(f).othEbitda), ...F.seg.oth.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'none', source: 'Company segment data (others = Screener total less segments); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA per kWh: renewables ₹2.0-2.9, thermal ₹1.1-1.7', unit: '₹ per kWh of net generation', x: [...segY, ...F.years], series: [{ name: 'Thermal', values: [...segY.map(f => yr(f).thermalEbitdaPerKwh), ...T.ebitdaPerKwh], fmt: 'n2' }, { name: 'Renewables incl. hydro', values: [...segY.map(f => yr(f).reEbitdaPerKwh), ...F.years.map((y, i) => Math.round(F.seg.re.adjEbitda[i] / (H.mu[i] + W.mu[i]) * 10000) / 1000)], fmt: 'n2' }], labels: 'all', source: 'Company segment data; GAM estimates' },
      { type: 'column', title: `Net debt: ₹${n0(ndA[0])} cr (FY22) → ₹${n0(ndA[4])} cr (FY26) → ~₹1.05 lakh cr (FY29E)`, unit: 'Net debt (₹ crore, Screener basis)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Net debt', values: [...ndA, ...ndF], fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings less cash and investments); GAM model incl. the May-2026 QIP' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since 2021, ${n1(OWNW.post.med)}x since Apr-2025`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Median since 2021 ${n1(OWN.med)}x; our ${MULT.base}x`, color: '#b4232a' }], source: 'Screener.in prices and balance sheets; GAM FY27-28E. EV incl. minorities and warrants; new equity counted with its cash.' },
      { type: 'column', title: 'Since FY22 EBITDA is up 2.8x; profit to owners before FY26\'s tax credit is below FY22\'s ₹1,729 cr', unit: '₹ crore', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EBITDA', values: [...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => at('ebitda', f)), ...F.ebitda.map(Math.round)], fmt: 'num' }, { name: 'Profit to owners', values: [...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => at('pat', f)), ...F.pat.map(Math.round)], fmt: 'num' }], labels: 'none', source: 'Screener.in (owners\' profit; FY26 incl. ₹1,016 cr deferred-tax credits); GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Thermal', 'Renewables', 'Storage and others', 'Net debt (Sep-27E)', 'QIP cash (May-2026)', 'Minorities', 'Warrants'], series: [{ name: '₹/share', values: [/^Thermal/, /^Renewables/, /^Storage/, /net debt/, /QIP/, /minorities/, /warrants/].map(re => Math.round(ps(re) * 10) / 10), fmt: 'n1' }], labels: 'all', source: `GAM Research. Sep-28E EBITDA ₹${n0(ebSep)} cr × ${MULT.base}x; ${n2(shares)} cr shares.` },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM post-break window', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), Math.round(post.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press coverage as cited in the Street chapter (latest note per broker to 30-Sep-2026); GAM' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.blocks] };

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.operations, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
