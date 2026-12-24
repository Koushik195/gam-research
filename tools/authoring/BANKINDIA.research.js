// Bank of India report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in BANKINDIA.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./BANKINDIA.ctx');
const { F, V, fin, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, PB21, SET, rating, ST, K, Q1, tpMed, tpLo, tpHi, trailPbNow, fwdPbNow, mv, own, pe27 } = X;
const P2 = require('./BANKINDIA.part2'), P3 = require('./BANKINDIA.part3'), P4 = require('./BANKINDIA.part4'), P5 = require('./BANKINDIA.part5'), P6 = require('./BANKINDIA.part6');

const cover = {
  headline: 'A cleaned-up government bank, fairly priced on its own history: ROE ~12-13%, 0.66x book',
  lead: `Bank of India (73.38% owned by the Government of India) has ₹${n0(Q1.grossAdvances)} cr of gross advances and ₹${n0(Q1.deposits)} cr of deposits, 5,510 branches in India and a sizeable overseas book (15% of advances). After five loss years to FY20 it has rebuilt: gross NPA 1.81%, net NPA 0.51%, provision coverage 93.8%, CET1 16.0%, and record profit (₹3,068 cr standalone in Q1FY27, +36%). But margins are thin (NIM 2.52%) and falling with repo-rate cuts, and the profit jump came mostly from lower provisions and recoveries of old written-off loans. The stock trades at ${n2(trailPbNow)}x consolidated book and ${n1(pe27)}x FY27E EPS. The street values PSU banks on **P/ABV of FY27E/FY28E book**; brokers we found target ₹${n0(tpLo)}-${n0(tpHi)}. On our rule (its own forward P/B median since 2021, ${n2(PB21.med)}x, lifted by the PSU set's ${pc1(SET.move)} move) we apply **${pbMult}x to Sep-28E book of ₹${n0(bvSep28)}**: **{{dcf.tp|inr}} ({{dcf.upside|chg}}), we initiate with ${rating}.** Intrinsic cross-checks are higher (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}): the stock is cheap on returns but has never traded above ~0.85x forward book. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The clean-up is done', p: `Gross NPA fell from 13.77% (FY21) to 1.81% (Jun-2026) and net NPA from ₹12,262 cr to ₹4,019 cr (0.51%); provision coverage 93.8%; SMA (early-stress) loans only 0.52% of standard advances; restructured book 0.47%. Fresh slippages were ₹${n0(Q1.slippagesCr)} cr in Q1 (0.24%). The legacy problem is no longer the story.` },
    { h: 'But the margin is the weak spot', p: `Global NIM was 2.52% in Q1FY27 (2.82% in FY25); ~60-66% of loans are linked to the repo rate and re-priced down after the 2025 cuts, while the domestic CASA ratio slipped from 39.9% to 36.7% in a year. Management guides only 2.55-2.60% for FY27. A third of the overseas book is low-margin trade finance.` },
    { h: 'Profit growth slows from here', p: `Provisions fell from ₹7,636 cr (FY21) to ₹3,103 cr (FY26) and recoveries from written-off loans added ₹2,674 cr in FY26: both are near their limits. We forecast profit +{{F.patGrowth.0|pct0}} in FY27E, then +{{F.patGrowth.1|pct0}} and +{{F.patGrowth.2|pct0}}, and ROE ~12-13% against a 13.7% cost of equity.` },
    { h: 'Valuation: fair on the rule, cheap on returns', p: `Forward P/B has ranged ${n2(PB21.min)}-${n2(PB21.max)}x since Apr-2021 (median ${n2(PB21.med)}x); the stock is at ${n2(fwdPbNow)}x our FY28E book, in line with its history (trailing P/B ${pc1(own.moveTrail)} vs own median) and with the PSU set. Our {{dcf.tp|inr}} sits below every broker (₹${n0(tpLo)}-${n0(tpHi)}), whose multiples are on a narrower book.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Other income (₹ cr)', 'otherIncome', 'num'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether NIM moves toward the guided 2.55-2.60% and cost-to-income stays below 49%.',
    'MSME stress from the West Asia disruption: ₹6,000 cr sanctioned under the government\'s ECLGS-5 guarantee scheme by Q1 (~₹8,000 cr expected); watch SMA and agriculture/MSME slippages.',
    'AT1 (₹2,500 cr) and Tier II (₹5,000 cr) bond issues approved for FY27: debt capital, no equity dilution.',
    'Any government stake sale (offer for sale) to deepen the free float: the stake (73.38%) already meets the 25% public-shareholding rule, so a sale is optional, not forced.',
    'Further RBI rate cuts would hit the repo-linked book first; a rate rise would help (management, Q1 call).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const q = K.map(k => k.q);
const withTp = ST.filter(s => s.tp);
const AKr = X.AK;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Gross NPA: 13.8% to 2.0% in five years', unit: 'Gross and net NPA, standalone (% of advances; net NPA from FY23)', x: AKr.map(a => a.fy), series: [{ name: 'Gross NPA', values: AKr.map(a => a.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: AKr.map(a => a.nnpa ?? null), fmt: 'n2' }], labels: 'all', source: 'Q4 results presentations FY21-FY26' },
      { type: 'column', title: 'NIM fell from 3.0% to 2.5% as rates were cut', unit: 'Global NIM, company basis (%)', x: AKr.filter(a => a.nim).map(a => a.fy), series: [{ name: 'NIM', values: AKr.filter(a => a.nim).map(a => a.nim), fmt: 'n2' }], labels: 'all', min: 2, max: 3.2, source: 'Q4 results presentations FY22-FY26' },
    ] },
    { pair: [
      { type: 'column', title: 'Domestic CASA ratio down 3.2 points in a year', unit: 'CASA ÷ domestic deposits (%)', x: q, series: [{ name: 'CASA ratio', values: K.map(k => k.casa), fmt: 'pct' }], labels: 'all', min: 30, max: 42, source: 'Q1FY27 presentation p.5' },
      { type: 'column', title: 'Provisions down 60% since FY21: the profit engine', unit: 'P&L provisions excl. tax, standalone (₹ crore)', x: AKr.map(a => a.fy), series: [{ name: 'Provisions', values: AKr.map(a => a.provisions), fmt: 'num' }], labels: 'all', source: 'Q4 results presentations FY21-FY26' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE recovered to ~12%, still below the cost of equity', unit: 'ROE and ROA (%), consolidated; FY27-29E GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 16, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'P/B vs own median since Apr-2021: PSU banks mostly near their medians', unit: 'Trailing P/B on 30-Sep-2026 vs own median (%)', x: [own, ...SET.rows].map(r => X.shortName(r.sym)), series: [{ name: 'Move', values: [own, ...SET.rows].map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Bank of India', source: 'Screener.in book value and prices; NSE close 30-Sep-2026; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: 0.3-0.85x since 2021; ${n2(fwdPbNow)}x now`, unit: `Price ÷ book of the next-but-one March (x, share-issue-neutral); orange = our ${pbMult}x`, x: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book FY19-FY26, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jan-Jul 2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...withTp.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.loans, P3.spread, P3.quality, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
