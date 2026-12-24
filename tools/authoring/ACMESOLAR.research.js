// ACME Solar report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// operations, growth, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in ACMESOLAR.ctx.js / ctx2.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json.
const X = require('./ACMESOLAR.ctx');
const { F, V, C, bld, n0, n1, price, mv, OWN, MULT, SENS, STREETX, rating, medTp, evNow, SP, evRows, ST, shares, ebSep, A, S, CC, Q1, QIPNET, ndSep } = X;
const P2 = require('./ACMESOLAR.part2'), P3 = require('./ACMESOLAR.part3'), P4 = require('./ACMESOLAR.part4'), P5 = require('./ACMESOLAR.part5'), P5b = require('./ACMESOLAR.part5b'), P6 = require('./ACMESOLAR.part6');
const ps = re => SP.find(p => re.test(p.name))?.perShare || 0;
const f28 = SENS[4], tmpl = SENS[7];
const nd = F.treasury.map(t => Math.round(-t - QIPNET)), ndA = ['FY25', 'FY26'].map(f => { const i = A.labels.indexOf(f); return A.borrowings[i] - A.cash[i] - A.investments[i] + CC[2000 + +f.slice(2)]; });
const px = S.charts.price.Price.filter(([d]) => d <= X.ASOF);
const CP = C.business.capacity, BP = X.SG.bessPlanMwh;
const breakEb = (price * shares + ndSep - QIPNET) / MULT.base;

const cover = {
  headline: `A good operator with India's biggest battery fleet, priced for the street's multiple: {{dcf.tp|inr}} (${rating})`,
  lead: `ACME Solar runs ${n0(Q1.mw)} MW of mostly Rajasthan solar on 25-year contracts with central agencies, is building 5,080 MW more (59% FDRE and hybrid at ~₹4.4/kWh) and has become India's largest battery operator, selling stored power at the evening peak. We model EBITDA of ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr in FY27-29E (₹1,785 cr in FY26), with battery spreads narrowing and transmission still slipping. The share price has doubled since the June QIP at ₹279.50: at ₹${n0(price)} it trades at ${n1(evNow.m)}x our FY28E EBITDA. ACME's own forward multiple since Jan-2025 (median ${n1(OWN.med)}x) less the power sector's de-rating gives ${MULT.base}x Sep-28E EBITDA and a target of {{dcf.tp|inr}} ({{dcf.upside|chg}}): **${rating}**.`,
  arguments: [
    { h: 'The contracted book is good quality', p: `${n0(Q1.mw)} MW operating, ~75% in Rajasthan (32.5% CUF in Q1FY27), two-thirds sold to central agencies that pay in 6-7 days; billed DSO fell from 181 days (FY23) to 14 (FY26). ACME delivered its FY25 and FY26 capacity guidance and builds and maintains its own plants. 6,870 MW of the 8,070 MW portfolio has signed PPAs.` },
    { h: 'Batteries: the best returns in Indian power, for now', p: `${n0(Q1.bessMwh)} MWh earned ₹${Q1.bessRev} cr of revenue at ~${Math.round(Q1.bessEbitda / Q1.bessRev * 100)}% EBITDA margin in Q1FY27, a 20%+ annual EBITDA yield on capex, by selling at ₹8-10/kWh in the evening. ₹1,400 cr+ is locked for FY27 and ~11 GWh will run by Mar-27. Every FDRE winner is now building storage; we take BESS revenue of ₹${bld.map(b => n0(b.bRev)).join(' / ')} cr with margins falling from 80% to 76%.` },
    { h: 'Growth is debt-funded and the grid sets the pace', p: `FY27 additions were guided at 1.89 GW (May-2025), then 1.5 GW (May-2026); in July, 870 MW got grid-connection dates in mid/late 2027. We model ${bld.map(b => n0(b.addMw)).join(' / ')} MW. Capex of ₹${F.capex.map(n0).join(' / ')} cr takes net debt to ~₹${n0(Math.round(nd[2] / 1000) * 1000)} cr by FY29E (~${n1(nd[2] / F.ebitda[2])}x EBITDA) after the QIP; another equity issue is likely.` },
    { h: 'Valuation: the street\'s multiple is already in the price', p: `${MULT.base}x Sep-28E EBITDA less net debt plus the QIP cash gives {{dcf.tp|inr}}: ${rating}. Own P/E × the sector's P/E move gives ₹${n0(mv('pe').value)}; the DCF ₹${n0(mv('dcf').value)} rests on the terminal value. The street's 9-11.7x FY28E on our EBITDA gives ₹${n0(STREETX[0].tp)}-${n0(STREETX[3].tp)}; FY28-forward months only, ${f28.mult}x → ₹${n0(f28.tp)}. To be worth ₹${n0(price)} at ${MULT.base}x, Sep-28E EBITDA would need to be ₹${n0(breakEb)} cr (ours ₹${n0(ebSep)} cr).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (FY26 other income 71% of PBT, incl. ₹130 cr hedging gains)', v: 'AMBER' },
    { k: 'Governance (founder-run; no pledge; good disclosure)', v: 'GREEN' },
    { k: 'Earnings momentum (Q1FY27 PAT +80%)', v: 'GREEN' },
    { k: 'Balance sheet (net debt to ~6x EBITDA by FY29E; equity likely)', v: 'RED' },
    { k: `Valuation (${n1(evNow.m)}x FY28E EBITDA vs ${MULT.base}x on the house rule)`, v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): battery revenue in the monsoon quarter and the prices contracted for H2FY27.',
    'Commissioning of Sigma (300 MW, phased from August 2026), Urja One (190 MW) and Platinum (150 MW, Feb/Mar-2027) against the 1.5 GW FY27 target.',
    'Transmission: grid-connection dates for SJVN 570 MW (Jun-2027) and NTPC 300 MW (Sep-2027); CERC relief on deadlines.',
    'Batteries: the build to ~11 GWh by Mar-2027 and the first contracts for FY28 short-term sales.',
    'Funding and wins: debt for the LoA projects, any further equity, PPAs for the 1,200 MW of LoAs and the 300 MW FDRE-IX award.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const capX = ['Mar-24', 'Mar-25', 'Mar-26', 'Jun-26', ...F.years];
const mw = [CP['Mar-24'], CP['Mar-25'], CP['Mar-26'], CP['Jun-26'], ...bld.map(r => r.endMw)];
const mwh = [0, 0, BP['Mar-26'], BP['Jun-26'], ...bld.map(r => r.mwh)];
const revX = ['FY26', ...F.years];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Operating capacity: ${n0(CP['Mar-26'])} MW (Mar-26) → ${n0(bld[2].endMw)} MW (FY29E); batteries 1.3 → ${n1(bld[2].mwh / 1000)} GWh`, unit: 'MW and MWh, period end', x: capX, series: [{ name: 'Generation capacity (MW)', values: mw, fmt: 'num' }, { name: 'Batteries (MWh)', values: mwh, fmt: 'num' }], labels: 'none', source: 'AR FY25-26; Q1FY27 presentation; GAM estimates (additions 640 / 1,800 / 1,800 MW)' },
      { type: 'column', title: `Operating EBITDA: ₹1,785 cr (FY26) → ₹${n0(F.ebitda[2])} cr (FY29E)`, unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'stacked', title: `Batteries: ~${Math.round(bld[0].bShare)}% of FY27E revenue, ${Math.round(bld[2].bShare)}% by FY29E`, unit: 'Revenue (₹ crore)', x: revX, series: [{ name: 'Contracted generation', values: [2023, ...bld.map(r => Math.round(r.reRev))], fmt: 'num' }, { name: 'Battery (BESS) sales', values: [0, ...bld.map(r => r.bRev)], fmt: 'num' }], labels: 'none', source: 'Screener.in; GAM capacity build (FY26 BESS revenue not disclosed; batteries ran only from March 2026, so it is shown as nil)' },
      { type: 'column', title: `Net debt incl. capital creditors: ~₹${n0(Math.round(nd[2] / 1000) * 1000)} cr by FY29E, after the QIP`, unit: 'Net debt (₹ crore)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Net debt', values: [...ndA.map(Math.round), ...nd], fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings incl. leases less cash and investments) plus capital creditors (AR); GAM model, ₹2,772 cr QIP, no further equity' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Jan-2025, ${n1(evNow.m)}x now`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our ${MULT.base}x (median ${n1(OWN.med)}x × sector move)`, color: '#b4232a' }], source: 'Screener.in prices and balance sheets; net debt at the start of each forward year (Mar-27E from our model); GAM FY27-28E EBITDA' },
      { type: 'line', title: `Share price: ₹${n0(price)} at 30-Sep-2026 vs the ₹289 IPO and ₹279.50 QIP`, unit: '₹ (weekly close)', x: px.map(p => p[0]), series: [{ name: 'ACME Solar', values: px.map(p => p[1]), fmt: 'inr', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: V.tp, text: `GAM target ₹${n0(V.tp)} (IPO ₹289)`, color: '#b4232a' }], source: 'Screener.in weekly closes to 30-Sep-2026' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Operations (EV)', 'Net debt (Sep-27E)', 'QIP cash (Jun-2026)'], series: [{ name: '₹/share', values: [/^Renewable/, /net debt/i, /QIP/].map(re => Math.round(ps(re) * 10) / 10), fmt: 'n1' }], labels: 'all', source: `GAM Research. Sep-28E EBITDA ₹${n0(ebSep)} cr × ${MULT.base}x; ${n1(shares)} cr shares.` },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM template dating', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), Math.round(tmpl.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press coverage as cited in the Street chapter (latest note per broker to 30-Sep-2026; median ₹${n0(medTp)}); GAM` },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.blocks] };

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.operations, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
