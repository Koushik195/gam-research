// PNB report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in PNB.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./PNB.ctx');
const { F, V, fin, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, PB21, SET, rating, ST, K, kq, AK, Q1, tpMed, tpLo, tpHi, trailPbNow, fwdPbNow, mv, own, eclPerShareAfterTax } = X;
const P2 = require('./PNB.part2'), P3 = require('./PNB.part3'), P4 = require('./PNB.part4'), P5 = require('./PNB.part5'), P6 = require('./PNB.part6');
const q1 = kq('Q1FY27'), q0 = kq('Q1FY26');

const cover = {
  headline: 'A large state bank, healed but not yet high-return, priced about right at 0.87x book',
  lead: `Punjab National Bank (Government of India 70.08%) has ₹12.7 lakh crore of advances, ₹17.2 lakh crore of deposits and 10,359 branches. The book that was weighed down by bad loans through FY23 (gross NPA 8.74% at Mar-2023) is now clean: gross NPA 2.78%, net NPA 0.28%, provision coverage 97% (Jun-2026). But margins are thin (global NIM 2.50% in Q1FY27, 2.57% in FY26 against guidance of 2.8-2.9%), net interest income fell in FY26, and much of the profit comes from recoveries of written-off loans and treasury gains that will fade. ROE is ~13% against our 13.1% cost of equity. The street values PNB on **P/ABV of FY28E book (0.75-0.9x)**, median target ₹${n1(tpMed)}. On our rule (its own forward P/B median since Apr-2021, ${n2(PB21.med)}x, lifted by the PSU-bank set's ${pc1(SET.move)} move) we apply **${pbMult}x to Sep-28E book of ₹${n0(bvSep28)}**: **{{dcf.tp|inr}} ({{dcf.upside|chg}}), we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The clean-up is real and finished', p: `Gross NPA fell from 3.78% to 2.78% in a year and net NPA to 0.28% (₹${n0(Q1.nnpaCr)} cr against ₹1.5 lakh crore of equity); provision coverage incl. written-off loans 97.2%; slippage ratio 0.68%. CRAR 18.13%, CET1 14.52%: no equity needed for growth.` },
    { h: 'But core earnings are not growing', p: `Standalone NII was ₹${n0(AK[3].nii)} cr in FY26, ${pc((AK[3].nii / AK[2].nii - 1) * 100)} on FY25, and +2.1% YoY in Q1FY27; the bank missed its own FY26 NIM (2.57% vs 2.8-2.9%) and ROA (0.89% vs >1%) guidance. Write-off recoveries and treasury gains were ₹11,106 cr in FY26, 38% of standalone operating profit; Q1FY27 brought ₹1,989 cr, an annual pace of about ₹8,000 cr.` },
    { h: 'FY27 profit growth is mostly tax; FY28 meets ECL', p: `Q1FY26 carried a one-time tax charge on the move to the new tax regime (tax ₹5,083 cr), so FY27E profit rises ~{{F.patGrowth.0|pct0}} on a normal 25% tax rate. From 1-Apr-2027 expected-credit-loss provisioning adds ~10-12bp of credit cost a year, and the one-time transition (₹9,500-10,000 cr gross; ~₹${n0(eclPerShareAfterTax)} a share after floating provisions and tax, our arithmetic) is not in our numbers or most brokers'.` },
    { h: 'Valuation: fair, with a narrow range of outcomes', p: `PNB trades at ${n2(trailPbNow)}x FY26 consolidated book and ${n2(fwdPbNow)}x our FY28E book; on the latest published book (${n2(own.pbNow)}x) it is ${pc1(own.moveTrail)} against its trailing median since Apr-2021; the PSU set moved ${pc1(SET.move)}. Our ${pbMult}x of consolidated book is roughly the street's 0.75-0.8x of standalone book (Motilal Oswal pays 0.9x); justified P/B (${n2(V.justifiedPb)}x on a 13% ROE) gives ₹${n0(mv('jpb').value)}. Street targets ₹${n0(tpLo)}-${n0(tpHi)}.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Other income (₹ cr)', 'otherIncome', 'num'], ['Credit cost', 'creditCost', 'pct'], ['Attributable PAT (₹ cr)', 'patAttrib', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether NIM keeps rising toward the 2.6-2.7% guidance as FCNR(B) deposits and the IBPC run-off cut funding cost.',
    'ECL transition on 1-Apr-2027: the final one-time number (management\'s rough estimate ₹9,500-10,000 cr) and whether it is taken at once or spread; floating provisions of ₹2,435 cr at Jun-2026, rising ~₹390 cr a quarter.',
    'Recoveries: guidance of over ₹13,000 cr for FY27 against ₹908 cr of recoveries in written-off accounts in Q1 (cash recovery is a wider measure); a shortfall shows up directly in other income.',
    'FCNR(B) mobilisation target of US$2.5 bn (US$425 m by 18-Jul-2026): lower cost of deposits, no CRR/SLR on that money.',
    'Government stake (70.08%) and capital: no QIP or OFS announced by 30-Sep-2026; public float (29.92%) already above the 25% minimum.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const withTp = ST.filter(s => s.tp);
const yrsQ = ['Mar-23', 'Mar-24', 'Mar-25', 'Jun-25', 'Sep-25', 'Dec-25', 'Mar-26', 'Jun-26'];
const gnpaQ = [...AK.slice(0, 3).map(a => a.gnpa), ...["Q1FY26", "Q2FY26", "Q3FY26", "Q4FY26", "Q1FY27"].map(q => kq(q).gnpa)];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances +82% since FY21; we model 12-12.5% a year', unit: 'Consolidated net advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates FY27-29E' },
      { type: 'line', title: 'Bad loans: gross NPA 8.74% → 2.78% in three years', unit: 'Gross NPA, standalone (% of gross advances); net NPA 0.28% at Jun-2026', x: yrsQ, series: [{ name: 'Gross NPA', values: gnpaQ, fmt: 'n2' }], labels: 'all', min: 0, max: 10, source: 'Annual reports FY23-FY25; quarterly presentations Q1FY26-Q1FY27' },
    ] },
    { pair: [
      { type: 'column', title: 'Global NIM: 3.09% (FY24) → 2.50%; guidance 2.6-2.7% for FY27', unit: 'Global net interest margin, standalone (%)', x: [...AK.map(a => a.fy), 'Q1FY27'], series: [{ name: 'NIM', values: [...AK.map(a => a.nim), q1.nimGlobal], fmt: 'n2' }], labels: 'all', min: 2, max: 3.3, source: 'AR FY26 p.34; Q1FY27 presentation p.24' },
      { type: 'stacked', title: 'Other income: recoveries plus treasury down a third YoY in Q1FY27', unit: 'Standalone other income by quarter (₹ crore)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Fees', values: [q0.fee, kq('Q4FY26').fee, q1.fee], fmt: 'num' }, { name: 'Recovery in written-off accounts', values: [q0.recovery, kq('Q4FY26').recovery, q1.recovery], fmt: 'num' }, { name: 'Treasury', values: [q0.treasury, kq('Q4FY26').treasury, q1.treasury], fmt: 'num' }], minLabel: 200, source: 'Q1FY27 presentation p.21' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE recovered to ~13%, about the cost of equity', unit: 'ROE and ROA (%), consolidated; FY27-29E GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 17, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'P/B vs own median since Apr-2021: PSU banks split', unit: 'Trailing P/B on 30-Sep-2026 vs own median (%)', x: [own, ...SET.rows].map(r => X.shortName(r.sym)), series: [{ name: 'Move', values: [own, ...SET.rows].map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'PNB', source: 'Screener.in book value and prices; NSE close 30-Sep-2026; SBIN.psuset.js' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: 0.3-0.6x in 2021-23, 0.6-1.1x since Apr-2024; now ${n2(fwdPbNow)}x`, unit: `Price ÷ book of the next-but-one March (x); orange = our ${pbMult}x`, x: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; consolidated book FY19-FY26, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Jul 2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...withTp.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.loans, P3.spread, P3.quality, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
