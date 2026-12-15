// NTPC Green report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// operations, growth, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in NTPCGREEN.ctx.js / ctx2.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json.
const X = require('./NTPCGREEN.ctx');
const { F, V, C, SA, bld, CB, n0, n1, price, mv, OWN, OWNW, MULT, SENS, sectorMv, rating, medTp, fwdEvNow, fwdEvSep, SP, evRows, ST, shares, ebSep, A, S, CC } = X;
const P2 = require('./NTPCGREEN.part2'), P3 = require('./NTPCGREEN.part3'), P4 = require('./NTPCGREEN.part4'), P5 = require('./NTPCGREEN.part5'), P5b = require('./NTPCGREEN.part5b'), P6 = require('./NTPCGREEN.part6');
const ps = re => SP.find(p => re.test(p.name))?.perShare || 0;
const ltm = SENS[4], f28 = SENS[5];
const nd = F.treasury.map(t => Math.round(-t)), ndA = ['FY25', 'FY26'].map(f => { const i = A.labels.indexOf(f); return A.borrowings[i] - A.cash[i] - A.investments[i] + CC[2000 + +f.slice(2)]; });
const i26 = A.labels.indexOf('FY26'), use26 = Math.round((A.interest[i26] + A.dep[i26]) / A.ebitda[i26] * 100);
const px = S.charts.price.Price.filter(([d]) => d <= X.ASOF);

const cover = {
  headline: `A 60 GW plan on a 3% ROE: on the house rule {{dcf.tp|inr}} (${rating}), but only if the market pays its own first-year multiple again`,
  lead: `NTPC Green runs 10.7 GW of solar and wind (7.4 GW consolidated, the rest in its 50% Ayana JV) under 25-year fixed tariffs and has 16 GW under construction. Operationally it is sound and AAA-rated; financially it is a construction company: interest and depreciation took ${use26}% of FY26 EBITDA, ROE was 2.8% and debt rises by ~₹25,000 cr a year. We model slower growth than management and every broker: 4.0 / 5.0 / 5.5 GW of consolidated additions and EBITDA of ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr in FY27-29E. At ₹${n0(price)} the stock trades at ${n1(fwdEvNow)}x our FY28E EBITDA. The house rule (own forward median since Jan-2025, ${n1(OWN.med)}x, × the power sector's ${n1(Math.abs(sectorMv))}% de-rating over the same window) gives ${MULT.base}x Sep-28E EBITDA and {{dcf.tp|inr}} ({{dcf.upside|chg}}), near the street (median ₹${n0(medTp)}). But the multiple has fallen every quarter since listing: on the last 12 months it gives ₹${n0(ltm.tp)}, on the FY28-forward months ₹${n0(f28.tp)}. We publish on the rule and flag it.`,
  arguments: [
    { h: 'The parent makes it work', p: 'AAA credit one notch above standalone, unsecured rupee loans at 6.2-8.3%, land and transmission applications filed early, and NTPC as an intermediary buyer. All capacity is under 25-year PPAs with central agencies and state discoms; 100% of FY26 dues were collected. No other Indian renewable developer borrows as cheaply.' },
    { h: 'Delivery lags the plan, every year', p: `FY26 was guided at 6 GW at listing, then ~5 GW; the group delivered 4.2 GW, 2.8 GW of it in the last week of March. FY27's 7-8 GW had 0.6 GW done by late July; firm connectivity covers 57% of FY27 capacity and only 66% of FY29 capacity has PPAs. We take ${bld.map(b => n1(b.add / 1000)).join(' / ')} GW consolidated (group ~27 GW by FY29E vs 60 GW by FY32).` },
    { h: 'Growth does not reach the shareholder yet', p: `A new MW costs ~₹4.5 cr and earns ~₹0.45 cr of EBITDA; at 80% debt, depreciation and interest absorb almost all of it for years. Profit to owners goes from ₹523 cr (FY26) to ₹${n0(F.pat[2])} cr in FY29E (ROE ${n1(F.roe[2])}%) while net debt reaches ~₹${n0(Math.round(nd[2] / 1000) * 1000)} cr (no new equity assumed: NTPC may inject up to ₹20,000 cr). The DCF at an 8.5% WACC is negative.` },
    { h: 'Valuation: the window decides the rating', p: `${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}: ${rating}. Own P/E history × the sector move gives ₹${n0(mv('pe').value)}. Since Oct-2025 the own median is ${n1(OWNW.ltm.med)}x, ${ltm.mult}x after the peer move (₹${n0(ltm.tp)}, ${X.ratingFor((ltm.tp / X.price - 1) * 100)}); since the forward year moved to FY28 ${n1(OWNW.f28.med)}x, ${f28.mult}x (₹${n0(f28.tp)}, ${X.ratingFor((f28.tp / X.price - 1) * 100)}). The street's multiples (HDFC 14.5x, ICICI 16x) on our lower EBITDA give ₹${n0(X.STREETX[0].tp)}-${n0(X.STREETX[1].tp)}. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (48% of interest capitalised; all tax deferred)', v: 'AMBER' },
    { k: 'Governance (PSU; NTPC as parent, lender of credibility and counterparty)', v: 'GREEN' },
    { k: 'Earnings momentum (Q1FY27 PAT +38%)', v: 'GREEN' },
    { k: 'Balance sheet (debt rising ~₹25,000 cr a year; equity needed)', v: 'RED' },
    { k: 'Valuation (rating depends on the window)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): capacity added against the 7-8 GW FY27 plan and the wind CUF in the monsoon quarter.',
    'Q4FY27 commissioning: whether FY27 again ends with a last-week rush, and how much of the 13.6 GW consolidated pipeline reaches COD.',
    'NTPC equity: the terms of the up-to-₹20,000 cr infusion the government allowed, and any NTPC sell-down or QIP towards the 25% public float.',
    'PPA signings for FY28-29 capacity (71% / 66% tied at May-2026) and transmission (GNA) for Khavda and Rajasthan.',
    'Storage: the ~1 GW co-located BESS tender and the first FDRE / peak-power projects (NREL won 500 MW at ₹6/kWh).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const capX = ['Mar-25', 'Mar-26', 'Jun-26', ...F.years];
const cons = [null, C.business.capacity['Mar-26'].consolidated, C.business.capacity['Jun-26'].consolidated, ...bld.map(r => r.end)];
const grp = [C.business.capacity['Mar-25'].group, C.business.capacity['Mar-26'].group, C.business.capacity['Jun-26'].group, ...bld.map(r => r.grp)];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Operating capacity: 10.1 GW (Mar-26) → ~${n1(bld[2].grp / 1000)} GW (FY29E) incl. JVs; the plan is 60 GW by FY32`, unit: 'MW, period end', x: capX, series: [{ name: 'Group incl. 50% JVs at 100%', values: grp, fmt: 'num' }, { name: 'Consolidated', values: cons, fmt: 'num' }], labels: 'none', source: 'AR FY26; Q1FY27 results; GAM estimates (consolidated additions 4.0 / 5.0 / 5.5 GW)' },
      { type: 'column', title: 'Operating EBITDA: ₹2,461 cr (FY26) → ₹8,591 cr (FY29E)', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'ROE: 2.8% (FY26) → ~5% (FY29E): growth is debt-funded', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Net debt incl. capital creditors: ~₹1.05 lakh cr by FY29E', unit: 'Net debt (₹ crore)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Net debt', values: [...ndA, ...nd], fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings less cash and JV equity) plus capital creditors (AR); GAM model, no new equity' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Jan-2025, ${n1(OWNW.f28.med)}x since Jun-2026`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our ${MULT.base}x (median ${n1(OWN.med)}x × sector move)`, color: '#b4232a' }, { v: OWNW.f28.med, text: `FY28 forward ${n1(OWNW.f28.med)}x`, color: '#6b7280' }], source: 'Screener.in prices and balance sheets; GAM FY27-28E. EV incl. minorities and capital creditors, less cash and JV equity.' },
      { type: 'line', title: 'Share price: ₹93 at 30-Sep-2026 vs the ₹108 IPO price', unit: '₹ (weekly close)', x: px.map(p => p[0]), series: [{ name: 'NTPC Green', values: px.map(p => p[1]), fmt: 'inr', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: 108, text: 'IPO price ₹108', color: '#6b7280' }], source: 'Screener.in weekly closes to 30-Sep-2026' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Operations (EV)', 'Net debt (Sep-27E)', 'Minorities'], series: [{ name: '₹/share', values: [/^Renewable/, /net debt/i, /minorities/].map(re => Math.round(ps(re) * 10) / 10), fmt: 'n1' }], labels: 'all', source: `GAM Research. Sep-28E EBITDA ₹${n0(ebSep)} cr × ${MULT.base}x; ${n1(shares)} cr shares.` },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM last-12-month window', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), Math.round(ltm.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press coverage as cited in the Street chapter (latest note per broker to 30-Sep-2026); GAM' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.blocks] };

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.operations, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
