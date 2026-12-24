// PNB Housing Finance report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in
// PNBHOUSING.ctx.js (and PNBHOUSING.mult.js). Forecast and valuation figures are live tokens ({{...}}) that follow
// assumptions.json. As of 30-Sep-2026.
const X = require('./PNBHOUSING.ctx');
const { F, V, C, SG, MU, n0, n1, pc, price, pbMult, bvSep28, fwdPbNow, trailPb, rating, ST, Q1, mv, P, PEER_SYMS, shortName, tpMed, tpLo, tpHi, underwrite, uwRating, own5, last12, noFactor } = X;
const P2 = require('./PNBHOUSING.part2'), P3 = require('./PNBHOUSING.part3'), P4 = require('./PNBHOUSING.part4'), P5 = require('./PNBHOUSING.part5'), P6 = require('./PNBHOUSING.part6');
const ke = V.ke, f5 = MU.PB5.f;

const cover = {
  headline: `A clean-up that worked, priced as if write-backs last for ever. The house rule gives ${rating} at {{dcf.tp|inr}}; we would underwrite ~₹${n0(underwrite)}, still a ${uwRating}`,
  lead: `PNB Housing Finance is, by its own account, the third-largest housing-finance company in India (Q4FY26 call): a ₹${n0(Q1.loanAsset)} cr loan book (Jun-26), 99% retail, 59% prime home loans and 41% in its faster-growing Emerging Markets and Affordable ("Roshni") segments, with ₹18,055 cr of public deposits and gross bad loans under 1%. Between FY22 and FY26 it ran down a toxic corporate book, raised ₹2,494 cr in a 2023 rights issue after SEBI litigation killed a ₹4,000 cr Carlyle-led deal in 2021, and saw Carlyle exit in 2024-25 and its CEO resign in Jul-2025. Profit nearly tripled, helped by write-backs. The street values it on **P/B (Motilal Oswal 1.5x FY28E book); six targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}**. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} (FY27-29E) and ROE of {{F.roe.0|pct}}-{{F.roe.2|pct}} as recoveries fade, below our ${n1(ke)}% cost of equity. The house rule (its own forward P/B median since 2021, ${n1(MU.HPB.med)}x, share-issue-neutral, × the housing-finance set's ${pc(f5)} move) gives **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** We flag it: the set's de-rating is mostly affordable lenders falling from 2021-22 peaks, while PNB re-rated ${pc(own5)} for its own reasons. Without the sector factor ₹${n0(noFactor.tp)}; justified P/B ₹${n0(mv('jpb').value)}; residual income ₹${n0(mv('ri').value)}: we would underwrite ~₹${n0(underwrite)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The clean-up is real and finished', p: 'Gross NPA fell from 8.1% (FY22) to 0.95% (Jun-26); the corporate book from 22% of loans (Mar-20) to 0.5%; Stage 2 loans are 1.8%. Retail loans booked in the last 12 months show 0.03% 90+ overdue. CRAR is 28%, borrowings 3.7x equity, and its debt is now rated AAA by some agencies (two more upgrades awaited). This is no longer a turnaround story.' },
    { h: 'But FY26 profit was flattered by write-backs that are running out', p: `Provisions were a net write-back of ₹386 cr in FY26 (−0.47% of loans) as ₹332 cr came back from the written-off pool; about 1.6 points of the 12.7% ROE. Only ~₹825 cr of that pool was left at Mar-26 and Q1FY27 recoveries were ₹67 cr. Management guides ROA of ~2.4% this year and 2.3-2.35% long term; we model {{F.roa.0|pct}} → {{F.roa.2|pct}} as credit cost turns positive.` },
    { h: 'Margins are squeezed in prime; growth is in the riskier segments', p: 'Prime home loans (59% of retail) compete with banks after 125bp of repo cuts: NIM fell from 3.74% (Q1FY26) to 3.50% (Q1FY27) and yield from 9.99% to 9.48%. Growth (guided 18-20%) and yield come from Affordable (+49% YoY, 11.9% incremental yield) and Emerging Markets, whose books are young and have not been through a credit cycle; Affordable delinquencies were a problem in FY25-26.' },
    { h: `Valuation: ${n1(trailPb)}x book prices a ~{{dcf.impliedRoe|pct0}} ROE`, p: `At ₹${n0(price)} the stock trades at ${n1(trailPb)}x Mar-26 book and ${n1(fwdPbNow)}x our FY28E book, against a forward median of ${n1(MU.HPB.med)}x since 2021 (${n1(MU.HPB_RR.med)}x since the rights issue). It has re-rated while every other listed HFC de-rated. On a ${n1(ke)}% cost of equity and a 13% long-run ROE, the justified P/B is ~${n1(V.justifiedPb)}x. The last-12-month version of the rule (BAJAJHFL method) gives ₹${n0(last12.tp)}.` },
  ],
  keyRows: [['Loan asset (₹ cr)', 'aum', 'num'], ['Loan growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg loans', 'nim', 'pct'], ['Credit cost (% of loans)', 'creditCost', 'n2'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Asset quality', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether loan growth catches up to the 18-20% guidance after the Q1 accounting change, and whether NIM really bottomed at 3.50%.',
    'Recoveries from the written-off pool (₹67 cr in Q1FY27, ₹167 cr in Q4FY26): the swing factor for FY27 profit.',
    'The two remaining rating upgrades to AAA that management is waiting for (lower funding cost).',
    'Affordable (Roshni) asset quality as the book grows 50-60% a year; micro-housing launch expected in Q2FY27.',
    'Any change in PNB\'s 28% stake or in board leadership; new MD & CEO\'s first full year (since Dec-2025).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QJ = SG.quarterly.find(q => q.q === 'Q1FY27'), QK = C.quarterlyKpis;
const pbRank = [...PEER_SYMS, 'PNBHOUSING'].map(s => P[s]).sort((a, c) => c.pb - a.pb);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Loan book: shrank to FY22, now growing 15-18% a year', unit: 'Loan asset at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Loan asset', ref: 'fin.aum', scale: 0.001, fmt: 'n1' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Prime is 59%; Affordable and Emerging are the growth engine', unit: 'Share of loan asset, Jun-2026 (%)', x: SG.lines.map(l => l.name), series: [{ name: 'Share', values: SG.lines.map(l => Math.round(QJ[l.key] / QJ.total * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p12' },
    ] },
    { pair: [
      { type: 'line', title: 'Yield fell 51bp in a year; funding cost only 40bp', unit: 'Company yield and cost of borrowing (%), quarter', x: QK.filter(q => q.yield).map(q => q.q), series: [{ name: 'Yield', values: QK.filter(q => q.yield).map(q => q.yield), fmt: 'n2' }, { name: 'Cost of borrowing', values: QK.filter(q => q.yield).map(q => q.cob), fmt: 'n2' }], labels: 'all', min: 6, max: 11, source: 'Q1FY27 presentation p6' },
      { type: 'column', title: 'Credit cost: from 1.9% to write-backs; we assume it turns positive', unit: 'Provisions ÷ average loan asset (%); FY27-29E GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'n2' }], labels: 'all', source: 'Company, Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `ROE below a ${n1(ke)}% cost of equity once write-backs stop`, unit: 'Return on average equity (%); red line = our cost of equity', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 16, lines: [{ v: ke, text: `Cost of equity ${n1(ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'On book, PNB sits mid-pack among housing-finance lenders', unit: 'Trailing P/B at the 30-Sep-2026 close (x); ROE FY26 in brackets', x: pbRank.map(p => `${shortName(p.symbol)} (${n1(p.roe)}%)`), series: [{ name: 'P/B', values: pbRank.map(p => Math.round(p.pb * 100) / 100), fmt: 'x' }], labels: 'all', highlight: `PNB Housing Finance (${n1(P.PNBHOUSING.roe)}%)`, source: 'Screener.in exact book; NSE close' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: 0.5x in 2022, ${n1(fwdPbNow)}x now (issue-neutral)`, unit: `Price ÷ next-but-one March book (x); orange line = our ${pbMult}x`, x: MU.sPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: MU.sPb.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: Math.round(MU.HPB.med * 100) / 100, text: `Median since Apr-2021: ${n1(MU.HPB.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; company book; GAM estimates FY27-28E; rights issue neutralised' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Aug-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM: would underwrite', 'GAM (house rule)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), underwrite, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (house rule)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Business Today and Trendlyne (5-Aug-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
