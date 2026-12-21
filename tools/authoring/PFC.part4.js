// Power Finance Corporation report, part 4: asset quality (stages, legacy resolutions, credit cost), funding
// (borrowing mix, FX and hedging, 54EC bonds) and capital (CRAR, leverage, dividends, the ROA-to-ROE tree).
const X = require('./PFC.ctx');
const { C, SG, F, fin, fi, n0, n1, n2, AK, Q1 } = X;
const ST = SG.stages, BR = SG.borrowings, RS = SG.resolutions;
const cols = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const pctOf = (k, i) => fin[k][i] / fin.avgAum[i] * 100;
const treeRow = (name, f, fmt = n2) => [name, ...cols.map(i => fmt(f(i)))];
const lev = i => fin.avgAum[i] / ((fin.netWorth[i] + fin.netWorth[i - 1]) / 2);

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: legacy stress almost gone; 86% covered',
  blocks: [
    { exhibit: { type: 'table', title: 'Loans by stage (₹ crore)', head: ['', ...ST.head], rows: [
      ['Stage 1 + 2', ...ST.stage12.map(n0)],
      ['of which Stage 2', ...ST.stage2.map(v => (v == null ? 'n.d.' : n0(v)))],
      ['Stage 3', ...ST.stage3.map(n0)],
      ['Stage 3 provision cover', ...ST.stage3Cover.map(v => `${n0(v)}%`)],
      ['Total ECL ÷ loans', ...ST.eclPctTotal.map(v => `${n2(v)}%`)],
      ['Gross / net Stage 3 (% of loans)', '1.94% / 0.39%', '1.09% / 0.15%', `${n2(Q1.gnpa)}% / ${n2(Q1.nnpa)}%`],
    ], source: 'AR FY26 (ECL note); Q1FY27 presentation. Stage 2 for Jun-26 and FY22-FY24 not disclosed in the documents we read.' } },
    { p: `Stage 3 fell from ₹16,073 cr (3.34%) at Mar-24 to ₹${n0(ST.stage3[2])} cr (${n2(Q1.gnpa)}%) at Jun-26. What is left is 19 projects: 10 under the insolvency court (NCLT) worth ₹5,461 cr and 91% provided (6 of them, ₹2,603 cr, in liquidation), and 9 outside it worth ₹854 cr and 54% provided; 16 projects worth ₹4,680 cr are fully provided. Management says ~80% of the peak bad-loan book has been resolved. Stage 2 also fell, from ₹31,108 cr to ₹27,459 cr in FY26. Under the RBI's income-recognition rules, which count some Stage 1/2 loans too, NPAs were ₹10,517 cr at Mar-26 (₹13,455 cr a year earlier).` },
    { exhibit: { type: 'table', title: 'Recent resolutions of legacy private power projects', head: ['Project', 'Route', 'PFC exposure (₹ cr)', 'Recovery', 'Write-back', 'When'], rows: RS.map(r => [r.name, r.route, r.exposure ? n0(r.exposure) : 'n.d.', r.recovery, r.writeBack, r.when]), source: 'Q4FY26 investor meet; AR FY26; Q1FY27 presentation. n.d. = not disclosed' } },
    { pair: [
      { type: 'column', title: 'Credit cost: four years of releases; we assume small charges ahead', unit: 'Impairment ÷ average loans (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'n2' }], labels: 'all', source: 'Annual reports; GAM estimates' },
      { type: 'column', title: 'Stage 3 down 61% in two years', unit: 'Stage 3 loans (₹ \'000 crore)', x: ['Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Stage 3', values: [16.1, 10.5, 6.3, 6.3], fmt: 'n1' }], labels: 'all', source: 'AR FY25, AR FY26, Q1FY27 presentation' },
    ] },
    { callout: `**Our view:** the legacy book can still give back money (Shiga Energy ₹522 cr; the 14% of Stage 3 not yet provided is ₹874 cr), but not ~₹1,800 cr a year again. The real credit risk is concentration: ${n0(SG.loanMix.byOwner.government[1] / SG.loanMix.total[1] * 100)}% of loans are to government-owned borrowers, mostly state utilities. They have paid on time since the LPS Rules, and loans to state utilities are often backed by state guarantees or escrow of revenues, but a state in fiscal trouble can still delay. We model credit cost of {{F.creditCost.0|n2}}% in FY27E, rising to {{F.creditCost.2|n2}}% by FY29E (ECL on new loans plus a little slippage).` },
  ],
};

const funding = {
  id: 'funding', nav: 'Funding', kicker: 'Funding', title: 'Funding: AAA bonds, bank loans and hedged foreign currency',
  blocks: [
    { exhibit: { type: 'table', title: 'Borrowings by source (₹ crore, principal)', head: ['Source', ...BR.head, 'Share (Mar-26)'], rows: BR.rows.map(r => [r.name, ...r.v.map(v => (v == null ? 'n.d.' : n0(v))), `${n1(r.v[0] / 488500 * 100)}%`]), source: 'AR FY26; Q1FY27 presentation (total ₹4,88,500 cr at Mar-26 per the Q4FY26 meet)' } },
    { pair: [
      { type: 'stacked', title: 'Foreign-currency borrowing nearly doubled from ₹49,836 cr (FY21) to ~20% of the total', unit: 'Borrowings at March (₹ \'000 crore)', x: AK.map(a => a.fy), series: [{ name: 'Domestic', values: AK.map(a => Math.round(a.borrowDomestic / 1000)), fmt: 'num' }, { name: 'Foreign currency', values: AK.map(a => Math.round(a.borrowForeign / 1000)), fmt: 'num' }], minLabel: 20, source: 'AR FY25 (performance at a glance); AR FY26' },
      { type: 'column', title: 'Net FX translation loss: a hedging cost, not a one-off', unit: 'Net translation/transaction exchange loss (₹ crore; negative = gain)', x: AK.map(a => a.fy), series: [{ name: 'FX loss', values: AK.map(a => Math.round(a.fxLoss)), fmt: 'num' }], labels: 'all', source: 'Annual reports (standalone P&L)' },
    ] },
    { p: `${BR.fx} ${BR.profile}. Capital-gains bonds under Section 54EC (now Section 85 of the new Income-tax Act), which individuals buy to defer tax on property gains, are a small (2%) but cheap source; PFC is one of a handful of issuers allowed to sell them. Bank term loans (19%) are floating and reset quickly; bonds (56%) are fixed. Foreign borrowing (20%) is cheaper before hedging, and the hedging cost shows up as the FX translation loss (₹906 cr to ₹1,975 cr a year in FY22-FY26 except FY24's ₹213 cr gain), which we forecast at ₹1,000 cr a year inside operating costs. The FY26 cost-of-hedging reserve in equity was ~₹3,400 cr (₹100 cr in FY25), per the Q4FY26 meet.` },
    { callout: '**What really matters for funding:** PFC borrows at sovereign-like spreads because the Government owns 56% of it. Anything that weakens that link (the merged company\'s Government stake falling below 51%, or a change in legal status) would raise its cost of funds, and a 10bp rise on ₹5 lakh cr of borrowings is ~₹500 cr a year. That is why the merger\'s ownership mechanics matter more than its synergies.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & returns', kicker: 'Capital & ROE', title: 'Capital and returns: plenty of capital, ROE ~16% without write-backs',
  blocks: [
    { pair: [
      { type: 'column', title: 'CRAR 23.4%, Tier 1 22.0%: far above the 15% / 10% minimums', unit: 'Capital adequacy (%)', x: ['FY24', 'FY25', 'FY26', 'Jun-26'], series: [{ name: 'CRAR', values: [25.41, 22.08, 23.44, 23.35], fmt: 'n2' }], labels: 'all', source: 'AR FY25, AR FY26, Q1FY27 presentation' },
      { type: 'line', title: 'Loans ÷ equity falling to ~5x', unit: 'Gross loans ÷ net worth (x)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Loans ÷ equity', ref: 'fin.leverage', fmt: 'n2' }], labels: 'all', min: 4, max: 7, source: 'Annual reports; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'From ROA to ROE (% of average loans unless stated)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      treeRow('Interest income', i => pctOf('interestIncome', i)),
      treeRow('− Interest expense', i => pctOf('interest', i)),
      treeRow('= Net interest income (NIM)', i => fin.nim[i]),
      treeRow('+ Fees & dividends (REC etc.)', i => pctOf('feeIncome', i)),
      treeRow('− Operating costs incl. FX loss', i => pctOf('opex', i)),
      treeRow('− Credit cost', i => pctOf('provisions', i)),
      treeRow('− Tax', i => pctOf('tax', i)),
      treeRow('= ROA on loans', i => fin.pat[i] / fin.avgAum[i] * 100),
      treeRow('× Loans ÷ equity (x)', lev),
      treeRow('= ROE', i => fin.roe[i], n1),
    ], source: 'Screener.in (standalone), annual reports; GAM estimates' } },
    { p: `FY26's 20.7% ROE had three props: a 3.9% NIM on our basis, dividends from REC worth ~0.5% of loans, and a 0.32% net release of provisions. Take out the release and FY26 ROE was ~19%. In our forecast the NIM slips ~20bp, provisions turn small but positive and leverage keeps falling as PFC retains 70% of profit, so ROE settles at {{F.roe.2|pct}}-{{F.roe.1|pct}}. Dividends: DIPAM's rule (at least 30% of profit or 4% of net worth) gives ₹{{F.dps.0|n2}} / ₹{{F.dps.1|n2}} a share in FY27E / FY28E, a ~5% yield at ₹325.5.` },
  ],
};

module.exports = { quality, funding, capital };
