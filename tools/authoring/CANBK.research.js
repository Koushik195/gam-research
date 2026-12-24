// Canara Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in CANBK.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CANBK.ctx');
const { F, V, SG, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, PB21, PBpost, setMove, movePost, fwdPbChart, fwdPbNow, trailPbNow, rating, ST, Q1, mv, tpMed, sens, sotpAdd, coBv } = X;
const P2 = require('./CANBK.part2'), P3 = require('./CANBK.part3'), P4 = require('./CANBK.part4'), P5 = require('./CANBK.part5'), P6 = require('./CANBK.part6');
const post = sens.find(s => /Since Apr-2024/.test(s.k)), last12 = sens.find(s => /Last 12/.test(s.k));
const underwrite = post.tp;

const cover = {
  headline: `The house rule says ${rating} at {{dcf.tp|inr}}; we would underwrite ~₹${n0(underwrite)}. Canara's clean-up is done, its margins are the thinnest of the big PSU banks, and the next leg needs a re-rating the rule does not grant`,
  lead: `Canara Bank is one of India's largest state-owned banks: ₹12.9 lakh cr of gross advances (59% retail, agriculture and MSME), ₹16.1 lakh cr of deposits, 10,131 branches, 62.93% owned by the government. Five years of bad-loan clean-up took gross NPA from 7.5% to 1.57% and profit from ₹2,558 cr (FY21) to ₹19,187 cr (FY26), but its NIM (2.52%) is the lowest among large PSU banks and CASA is 29.7%. Expected-credit-loss rules from Apr-2027 will cost ~₹12,000 cr (~10% of equity). The street values the standalone bank on **P/ABV, 1.0-1.1x Mar-28E adjusted book (Motilal Oswal adds ₹13 for subsidiaries); five targets ₹103-160, median ₹${n0(tpMed)}**. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} (FY27-29E), flat on FY26's ₹21.15. The house rule (its own forward P/B median since 2021, ${n2(PB21.med)}x, × the PSU-bank set's ${pc1(setMove)} move) gives **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating} by the rule.** We flag it: PSU banks re-rated in 2023-24, and the window since then (${n2(PBpost.med)}x × ${pc1(movePost)}) gives ₹${n0(underwrite)}, which we would underwrite; justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The clean-up is done', p: `Gross NPA fell from 7.51% (Mar-22) to 1.57% (Jun-26), net NPA from 2.65% to 0.36%, with 94.8% provision coverage; slippages ran at 0.60% of advances (annualised) in Q1FY27 and the special-mention book is 0.58%. Credit cost fell from 1.8% of advances (FY22-FY23) to 0.7% (FY26): that is where most of the profit growth came from, and it cannot fall much further.` },
    { h: 'Margins are the weak spot', p: `NIM fell from 3.05% (FY24) to 2.51% (FY26) as the 2025-26 repo cuts hit the 53% of loans linked to the repo rate at once while deposits repriced slowly; Q1FY27 2.52% (guidance 2.50-2.60%). CASA is ${Q1.casa}% against 30-32% guided, and the CD ratio is already 80%, so growth needs costlier money. We forecast NII ÷ average advances of {{F.nim.0|pct}} → {{F.nim.2|pct}} and flat profit.` },
    { h: 'ECL and capital', p: 'From 1-Apr-2027 provisions move to expected credit loss. Management puts the one-time cost at ~₹12,000 cr including mark-to-market and wants to absorb it within two years (RBI allows five), a 1.2-1.25 point dent to CRAR. CET1 is 12.91%: adequate, but with ROE easing toward the low teens, a share issue (management: "if need required") is possible. We take the charge through reserves in FY28E-FY29E (our assumption).' },
    { h: 'Cheap on book, but no cheaper than its own recent past', p: `At ₹${n1(price)} the stock trades at ${n2(price / coBv)}x the bank's Jun-26 book (₹${n1(coBv)}), ${n2(trailPbNow)}x Mar-26 net worth per share and ${n2(fwdPbNow)}x our FY28E book. The rule's ${n2(PB21.med)}x median includes 2021-23, when PSU banks traded at 0.3-0.6x forward book; since Apr-2024 the median is ${n2(PBpost.med)}x. Listed stakes (Canara Robeco 38%, Canara HSBC Life 36.5%, Can Fin Homes 30%) add ~₹${n0(sotpAdd)} a share at market less 20%, already inside the price history the rule uses.` },
  ],
  keyRows: [['Net advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost (on advances)', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Asset quality', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): NIM against the 2.50-2.60% guide, treasury income after the rise in bond yields, and whether slippages stay near 0.6%.',
    'ECL: the RBI\'s final transition mechanics and Canara\'s board-approved plan for the ~₹12,000 cr charge (two years vs the five allowed).',
    'Capital: any board approval for a QIP (management in May-2026: "if need required"); the government holds 62.93%, so an issue would also dilute the government.',
    'Deposit costs: bulk-deposit run-off, CASA against the 30-32% guide, FCNR/ECB funding (USD 775 mn of USD 2.3-2.5 bn raised by July).',
    'Listed associates: Canara Robeco AMC and Canara HSBC Life share prices (the bank holds 38% and 36.5%).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), keys = SG.lines.map(l => l.key);
const nm = Object.fromEntries(SG.lines.map(l => [l.key, l.name.replace(/ \(.*\)$/, '')]));
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances grow ~13-16% a year', unit: 'Net advances at March (₹ lakh crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Net advances', ref: 'fin.aum', scale: 0.00001, fmt: 'n1' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Retail, agriculture and MSME are 59% of the book', unit: 'Share of global gross advances, Jun-2026 (%)', x: keys.map(k => nm[k]), series: [{ name: 'Share', values: keys.map(k => Math.round(QN[k] / QN.total * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p6, p8' },
    ] },
    { pair: [
      { type: 'column', title: 'Credit cost: from 1.8% (FY23) to 0.7%, ECL adds ~10bp', unit: 'Provisions ÷ average net advances (%); FY27-29E GAM', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, source: 'Company, Screener.in; GAM estimates' },
      { type: 'line', title: 'Yield fell faster than funding cost after the rate cuts', unit: '% of average net advances (interest earned, NII) or of average deposits + borrowings (cost)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Interest earned ÷ advances', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 0, max: 14, source: 'Company, Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Book per share grows ~7-13% a year (after the ECL charge)', unit: 'Net worth per share at March (₹)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'ROE: 18% in FY24-26, low teens by FY29E', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: -10, max: 25, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: from ~0.4x in 2021-22 to ${n2(fwdPbNow)}x`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult}x (house rule)`, x: fwdPbChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPbChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: PBpost.med, text: `Since Apr-2024: ${n2(PBpost.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (house rule)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (house rule)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (May-Jul 2026) via PL Capital, Motilal Oswal summary, Trendlyne, multibagg.ai; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover, underwrite,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.subsidiaries, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
