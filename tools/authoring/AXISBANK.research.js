// Axis Bank report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, loan book, NIM, asset quality, funding, capital, subsidiaries, ROA tree, moat, Q1FY27, earnings quality,
// ownership, governance, forecasts, street, valuation, verdict, glossary, statement notes).
// Shared inputs in AXISBANK.ctx.js. Forecast and valuation figures are live tokens that follow assumptions.json.
const X = require('./AXISBANK.ctx');
const { F, V, n0, n1, x2, pc, pc1, price, bvSep28, CORE21, PB21, fwdPb, fwdCore, fwdPbNow, corePbNow, rating, ST, Q1, mv, core, SET, tpMed, tpLo, tpHi, subsTgtPs, r } = X;
const P2 = require('./AXISBANK.part2'), P3 = require('./AXISBANK.part3'), P4 = require('./AXISBANK.part4'), P5 = require('./AXISBANK.part5'), P6 = require('./AXISBANK.part6');

const cover = {
  headline: 'A good bank priced for a re-rating its big peers have not had: the large-bank de-rating caps us at HOLD, ~17% below the street',
  lead: `Axis Bank is India's third-largest private bank: ₹12.6 lakh cr of loans (54% retail, 12% SME, 34% corporate), ₹13.7 lakh cr of deposits, 6,295 branches, and four subsidiaries the street values separately (Axis Finance, Axis AMC, Axis Securities, Axis Capital) plus 19.99% of Axis Max Life. Four of the five brokers that disclose a method use a **sum of the parts: ~1.7x FY28E core adjusted book for the bank plus ₹130-196 a share for the subsidiaries** (targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}). We forecast standalone EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E and ROE of ~13-14%. Our house rule puts the bank at **${x2(core.base)}x Sep-28E book** (its own ${x2(CORE21.med)}x core forward median since Apr-2021 × the large banks' ${pc1(SET.move)} de-rating) = ₹${n0(core.base * bvSep28)}, plus **₹${n0(subsTgtPs)} a share for the subsidiaries** after a 20% holding discount: **{{dcf.tp|inr}} ({{dcf.upside|chg}}); we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Margins are the problem, and the fix is slow', p: `NIM fell from 3.80% in Q1FY26 to 3.46% in Q1FY27: 19bp from the repo cuts and 16bp from a mix shift (corporate loans +38% YoY, retail +8%). Management keeps a 3.8% "structural" target; that needs retail to outgrow corporate again, and brokers already cut FY27 NII after Q1. We build only a small recovery (interest earned ÷ advances ${n1(F.yieldOnAum[0])}% → ${n1(F.yieldOnAum[2])}%).` },
    { h: 'Asset quality is clean, and costs are falling', p: `GNPA 1.28% / NNPA 0.39% (₹${n0(Q1.nnpaCr || 5193)} cr) with 70% coverage, ₹8,244 cr of provisions not counted in capital and CET1 at 14.64%. Cost-to-assets fell to 2.20% (−21bp YoY). The Q1 profit beat came from opex and provisions, not from revenue: a quality bank, not yet a growing-returns story.` },
    { h: 'Subsidiaries add ~10% of the value', p: `Axis Finance (Kedaara paid ₹750 cr for 5.08% in Jul-2026: ~₹14,800 cr for the whole company), Axis AMC (₹3.69 lakh cr AUM), Axis Securities, Axis Capital and the Max Life stake (cost ~₹2,700 cr; ~₹12,200 cr at MFSL's mark) are worth ~₹${n0(subsTgtPs)} a share after a 20% holding discount, in line with the street (₹130-166 net). Management wants a bigger Max Life stake now that RBI rules allow it.` },
    { h: 'Why only HOLD when the street says Buy', p: `At ₹${n0(price)} the stock trades at ${n1(fwdPbNow)}x our FY28E book (${n1(corePbNow)}x for the bank alone), against ${x2(CORE21.med)}x core since 2021. The brokers' 1.7x core multiple is close to that history; our rule also applies the large banks' de-rating (HDFC Bank −38%, Kotak −23%, ICICI −17%, SBI −4% vs their own medians), which takes the bank to ${x2(core.base)}x. Without the sector factor the target is ~₹${n0(X.sensRows.find(s => s.k === 'No sector factor').tp)} (BUY): the rating rests on whether the big-bank de-rating is permanent.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether NIM turns up from 3.46% as management says.',
    'Axis Max Life: a decision to raise the stake beyond 19.99% (internal evaluation, then RBI and IRDAI approvals).',
    'Expected-credit-loss (ECL) provisioning for banks from FY28: management expects a higher provision run-rate in the first year.',
    'Retail loan growth (8% YoY in Q1FY27) vs corporate (38%): the mix decides the margin.',
    'Any reversal of the ₹2,001 cr "West Asia" standard-asset provision, or its use.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances: +18.5% in FY26, ~14-15% a year in our model', unit: 'Standalone net advances at March (₹ lakh crore); FY27-29E GAM', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.00001, fmt: 'n1' }], labels: 'all', source: 'Motilal Oswal standalone tables (18-Jul-2026); GAM estimates' },
      { type: 'stacked', title: 'Corporate is the growth engine: +38% in a year', unit: 'Net advances by book (₹ lakh crore), June', x: X.SG.quarterly.map(q => q.q), series: [
        { name: 'Retail', values: X.SG.quarterly.map(q => Math.round(q.retail / 1000) / 100), fmt: 'n2' },
        { name: 'SME', values: X.SG.quarterly.map(q => Math.round(q.sme / 1000) / 100), fmt: 'n2' },
        { name: 'Corporate', values: X.SG.quarterly.map(q => Math.round(q.corporate / 1000) / 100), fmt: 'n2' },
      ], minLabel: 1, source: 'Q1FY27 press release p8' },
    ] },
    { pair: [
      { type: 'column', title: 'The bank\'s NIM has fallen five quarters running', unit: 'Reported NIM (%), quarterly', x: X.QK.map(q => q.q), series: [{ name: 'NIM', values: X.QK.map(q => q.nim), fmt: 'pct' }], labels: 'all', min: 3, max: 4, source: 'Q1FY27 presentation p9' },
      { type: 'column', title: 'Credit cost: one-offs lifted FY26; ~0.75-0.8% ahead', unit: 'Provisions ÷ average advances (%); FY27-29E GAM', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 1.4, source: 'Company, Motilal Oswal; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Book per share compounds ~14% a year', unit: 'Standalone book value per share at March (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'ROE: back to ~14%, not to the FY24 peak', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 20, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n1(fwdPbNow)}x now (${n1(corePbNow)}x for the bank alone)`, unit: `Price ÷ next-but-one March book (x); core = less subsidiaries (${x2(r)}x of book); orange = our ${x2(core.base)}x core`, x: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => x[0]), series: [{ name: 'Forward P/B (as traded)', values: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }, { name: 'Core bank', values: fwdCore.filter(x => x[0] >= '2018-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true, color: '#9aa5b1' }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(CORE21.med * 100) / 100, text: `Core median since Apr-2021: ${x2(CORE21.med)}x` }, { v: core.base, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; standalone book per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and Business Today (18-20 Jul 2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P3.funding, P4.capital, P4.subsidiaries, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
