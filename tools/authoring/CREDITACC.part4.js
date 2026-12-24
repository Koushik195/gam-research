// CreditAccess Grameen report, part 4: funding and liquidity, capital and leverage, the ROA → ROE tree.
const X = require('./CREDITACC.ctx');
const { C, F, AS, fin, fi, n0, n1, n2, Q1, QK, AK } = X;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: bank-heavy, one-quarter foreign, and getting cheaper',
  blocks: [
    { p: `CreditAccess has no deposits; it borrows. In Jun-2026, ${'60.8'}% of borrowings were bank term loans and cash credit and ${Q1.foreignBorrowingPct}% came from foreign lenders (mostly ECBs), with NCDs ~12% and the rest from financial institutions, NBFCs and securitisation. It had 76 lenders at FY26-end (54 in FY17); the Jun-2026 presentation lists 45 commercial banks, 3 financial institutions, 24 foreign lenders and 6 NBFCs, plus a wealth manager and an insurer. CRISIL, ICRA and India Ratings rate it AA-/Stable (A1+ for commercial paper). The weighted cost of borrowing fell from 9.7% in Q1FY26 to ${Q1.cobCo}% in Q1FY27; the CFO expects a 9.3-9.4% average for FY27 (24-Jul-2026). Debt was ${Q1.debtEquity}x equity.` },
    { pair: [
      { type: 'hbar', title: 'Liability mix, Jun-2026: banks first, foreign second', unit: '% of borrowings', x: ['Banks: term loans and cash credit', 'Foreign: ECB', 'Private NCD', 'Public NCD', 'Foreign NCD', 'FIs, NBFCs, securitisation'], series: [{ name: 'Share', values: [60.8, 21.7, 6.1, 3.9, 2.2, 5.3], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p42. Foreign total 23.9%. The last bar groups three small lines (2.2%, 1.4%, 1.7%) whose labels the presentation layout does not tie to one value each.' },
      { type: 'column', title: 'Cost of borrowing down 50bp in a year', unit: 'Weighted average cost of borrowing (%)', x: ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Weighted COB', values: [9.7, 9.6, 9.4, 9.4, Q1.cobCo], fmt: 'pct' }], labels: 'all', min: 8, max: 10, highlight: 'Q1FY27', source: 'Q1FY27 presentation p42 (company basis; marginal cost 8.8-9.2% over the same quarters)' },
    ] },
    { exhibit: { type: 'table', title: 'Static liquidity, as published in Jul-2026: cash grows even with no new borrowing (₹ crore)', head: ['', 'Jul-26', 'Aug-26', 'Sep-26', 'FY27 (rest)', 'FY28'], rows: [
      ['Opening cash and equivalents', '3,648', '4,014', '4,626', '3,468', '4,722'],
      ['+ Loan repayments due to us (principal)', '1,630', '1,483', '1,563', '8,760', '12,673'],
      ['− Borrowings we must repay (principal)', '1,084', '871', '1,170', '7,506', '7,463'],
      { hl: true, cells: ['**Closing cash, before new loans or new borrowing**', '**4,014**', '**4,626**', '**5,019**', '**4,722**', '**9,933**'] },
    ], source: `Q1FY27 presentation p43 (a forward schedule prepared in Jul-2026, not actual Jul-Sep figures). Liquidity ₹${n0(Q1.liquidity)} cr (${Q1.liquidityPctAssets}% of assets) in Jun-2026; undrawn sanctions ₹${n0(Q1.undrawn)} cr; ₹${n0(Q1.pipeline)} cr in sanctions in the pipeline. Long-term (≥2 years) money was 73.1% of borrowings, short-term (≤1 year) 6.5%.` } },
    { callout: '**Why it matters:** microfinance loans are short (about two years) and repay weekly, so the book throws off cash quickly: if lenders stopped lending tomorrow, collections would still cover repayments. That self-liquidating profile is the main protection against a funding squeeze. The limit is the rating: at AA- CreditAccess pays more than higher-rated NBFCs such as Bajaj Finance (AAA), which is one reason its spread depends on high lending rates.' },
  ],
};

const eq = i => fin.netWorth[i], i26 = fi('FY26'), i29 = fi('FY29E');
const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: 25% CRAR and no need to raise money',
  blocks: [
    { p: `CRAR was ${Q1.crar}% in Jun-2026 (Tier 1 ${Q1.tier1}%) against a 15% minimum, and has not been below ${n1(Math.min(...C.annualKpis.map(k => k.crar)))}% in any March since FY21. Microfinance loans carry a 100% risk weight, so equity ÷ AUM (${n1(Q1.equity / Q1.aum * 100)}% in Jun-2026) is close to the ratio itself. Since FY22 equity has grown only from retained profit: share capital moved from ₹156 cr to ₹160 cr (stock options and the Madura swap) and no new equity was raised.` },
    { p: `The plan does not need new capital: the MD said on 24-Jul-2026 the company can reach ₹50,000 cr of AUM by calendar 2028 and "we don't need capital". Our model agrees. With ~18-19% ROE and a 10% payout from FY28E, equity grows ~17% a year against 20-21% AUM growth, so AUM ÷ equity rises only from ${n2(fin.leverage[i26])}x (FY26) to ${n2(fin.leverage[i29])}x (FY29E) and net worth ÷ AUM stays above ${n0(Math.floor(Math.min(...F.equityToAum)))}%. Net worth reaches ₹${n0(eq(i29))} cr by FY29E (₹${n0(eq(i26))} cr in FY26).` },
    { pair: [
      { type: 'column', title: 'Capital adequacy has stayed in a 23-27% band', unit: 'CRAR (%), March; Jun-26', x: [...C.annualKpis.map(k => `Mar-${k.fy.slice(2)}`), 'Jun-26'], series: [{ name: 'CRAR', values: [...C.annualKpis.map(k => k.crar), Q1.crar], fmt: 'pct' }], labels: 'all', min: 0, max: 30, highlight: 'Jun-26', source: 'Company presentations' },
      { type: 'line', title: 'Leverage drifts up only slowly', unit: 'AUM ÷ net worth (x)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'AUM ÷ equity', ref: 'fin.leverage', fmt: 'n2' }], labels: 'all', min: 0, max: 5, source: 'Company, Screener.in; GAM estimates' },
    ] },
    { callout: '**Our view:** capital is not a constraint and will not be one before FY29E on our numbers. The flip side is that with ~3.8-4x leverage, ROE is capped by ROA: an 18% ROE needs a ~4.5-5% ROA on AUM, which only microfinance pricing delivers. That is why the shift to retail finance (lower yield, larger loans) has to be offset by lower credit cost and opex, not by more leverage.' },
  ],
};

// ROA tree on average AUM, built from the model
const cols = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const t = i => (fin.taxRate[i] ?? 25) / 100;
const pre = i => fin.ppopPct[i] - fin.creditCost[i];
const i27 = fi('FY27E');
const bp = v => Math.round(Math.abs(v) * 100);
const roaAt = cc => (F.ntiPct[2] - F.opexPct[2] - cc) * (1 - AS.taxRate[2] / 100); // FY29E ROA on AUM at another credit cost
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: a ~5% return on AUM at under 4x leverage',
  blocks: [
    { p: 'A lender\'s return on equity is its return on assets times leverage. CreditAccess runs the opposite model to most NBFCs: very high margins (NIM ~13-14% of AUM), high opex (~4.5-5%) and modest leverage (~3.8x AUM ÷ equity). In a normal year, ~5-6% of AUM reaches pre-tax profit before credit cost; in a bad year credit cost takes 6-7% and ROE falls to single digits but stays positive. The whole investment case is about how often bad years come.' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average AUM', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest income (yield)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expense', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= Net interest margin', i => fin.nim[i], true),
      lineOf('+ Fees and other income', i => fin.feePct[i]),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', i => fin.ppopPct[i], true),
      lineOf('− Credit cost', i => fin.creditCost[i]),
      lineOf('− Tax on the above (approx.)', i => pre(i) * t(i)),
      lineOf('± Other income, after tax', i => fin.roaAum[i] - pre(i) * (1 - t(i))),
      lineOf('= ROA on AUM', i => fin.roaAum[i], true),
      lineOf('× Average AUM ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Annual Reports, Screener.in; GAM estimates. Engine basis (average of March AUM; yield includes all interest income), so the figures differ from the company\'s own ratios (e.g. FY26 company NIM 13.4%, ROA 2.7% on total assets, ROE 10.7%).' } },
    { callout: `**What changes:** ROA on AUM rises from ${n2(fin.roaAum[i26])}% in FY26 to {{F.roaAum.0|pct}} in FY27E as credit cost falls ~${bp(fin.creditCost[i26] - fin.creditCost[i27])}bp, then eases to {{F.roaAum.2|pct}} by FY29E as the planned price cuts and the retail-finance mix lower the margin. At FY29E margins, every 1pp of credit cost moves ROA ~${n2(roaAt(3) - roaAt(4))}pp: credit cost of 2% would give ~${n1(roaAt(2))}% and 6% (a FY25-type year) ~${n1(roaAt(6))}%.` },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./CREDITACC.part4b') };
