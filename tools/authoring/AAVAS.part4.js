// Aavas Financiers report, part 4: funding and liquidity, capital and leverage, the ROA → ROE tree. Leadership change, NHB
// review, moat, Q1FY27 and guidance, earnings quality are in part4b.
const X = require('./AAVAS.ctx');
const { C, F, fin, fi, n0, n1, n2, Q1 } = X;
const FU = C.funding;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: AA-rated, long-dated and diversified; the rating watch is the thing to watch',
  blocks: [
    { p: `In Jun-2026 Aavas's ₹${n0(Q1.borrowings)} cr of on-book borrowings came from 35+ lenders. Including loans sold off the books, CareEdge puts the funding mix at ~54% banks and institutions, 10% NHB refinance, 9% bonds (NCDs), ~28% direct assignment and co-lending, and no commercial paper. Average borrowing tenure (~7 years) matches the behavioural life of its loans, so the asset-liability profile is positive in every bucket. It raised ₹${n0(Q1.incrementalBorrowing)} cr in Q1FY27 at ${Q1.incrementalCost}%; cost of borrowing was ${Q1.costOfBorrowing}%. Liquidity was ₹1,782 cr of cash plus ₹586 cr of undrawn lines (CARE). In FY26 it also signed ~₹980 cr from the Asian Development Bank and ~₹500 cr through AAA-rated pass-through certificates.` },
    { pair: [
      { type: 'hbar', title: 'Funding mix incl. loans sold: banks first, assignment second', unit: 'Share of funding, Jun-2026 (%)', x: ['Banks and FIs', 'Direct assignment and co-lending', 'NHB refinance', 'Bonds (NCDs)'], series: [{ name: 'Share', values: [54, 28, 10, 9], fmt: 'pct0' }], labels: 'all', source: 'CareEdge press release (28-Sep-2026)' },
      { type: 'line', title: 'Cost of funds on our basis fell to ~7.4%', unit: 'Interest expense ÷ average borrowings (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 5, max: 9, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Why it matters:** HFCs fail on funding, not credit. Aavas's funding is sound, but its ratings (ICRA AA, CARE AA) have been on "watch with developing implications" since 30-Jun / 1-Jul-2026 because of the leadership changes and the NHB audit; the outlook had been upgraded to Positive only months earlier. NHB refinance (~10% of funding) is the cheapest money Aavas has, and the regulator that audited it is the one that provides it. A downgrade would raise funding costs; the watch being lifted would remove an overhang.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: 44.7% CRAR, three times the minimum; idle capital is why ROE is only 14%',
  blocks: [
    { p: `Capital adequacy was ${Q1.crar}% in Jun-2026 against a 15% minimum; AUM was 4.7x net worth (CARE expects it to stay below 5.5x). Aavas has never paid a dividend and never raised equity since its IPO; equity grows only from retained profit. The result is the highest capital ratio among listed HFCs and an ROE well below what a 3.2% ROA could support: at the 6-7x leverage of a typical HFC, the same ROA would give an ROE above 20%.` },
    { exhibit: { type: 'table', title: 'Capital path in our model (no new equity, no dividend)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Net worth (₹ cr)', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}', '{{F.netWorth.2|num}}'],
      ['Total assets ÷ equity (x)', '{{fin.assetsToEquity.10|n2}}', '{{fin.assetsToEquity.11|n2}}', '{{F.assetsToEquity.0|n2}}', '{{F.assetsToEquity.1|n2}}', '{{F.assetsToEquity.2|n2}}'],
      ['AUM ÷ net worth (x)', '{{fin.leverage.10|n2}}', '{{fin.leverage.11|n2}}', '{{F.leverage.0|n2}}', '{{F.leverage.1|n2}}', '{{F.leverage.2|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}', '{{F.equityToAum.1|pct}}', '{{F.equityToAum.2|pct}}'],
      ['ROE (%)', '{{fin.roe.10|pct}}', '{{fin.roe.11|pct}}', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}'],
    ], source: 'Company; GAM estimates. CRAR: 44.6% (Mar-25), 44.56% (Mar-26), 44.66% (Jun-26), company.' } },
    { pair: [
      { type: 'line', title: 'Leverage edges up from a very low base', unit: 'Total assets ÷ net worth (x)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n2' }], labels: 'all', min: 3, max: 6, source: 'Company, Screener.in; GAM estimates' },
      { type: 'line', title: 'Equity is ~21-22% of AUM', unit: 'Net worth ÷ AUM (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Equity ÷ AUM', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: 'Company, Screener.in; GAM estimates' },
    ] },
    { callout: '**Our view:** capital is the reason Aavas is safe and the reason its ROE is mid-table. A new owner (CVC) could change that with a dividend or buyback, which would lift ROE without changing the business; nothing has been announced, so our model keeps all profit in the company.' },
  ],
};

const cols = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const tax = i => (fin.ppopPct[i] - fin.creditCost[i]) * fin.taxRate[i] / 100;
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ~3% on AUM, levered only ~4.7x, gives ~14%',
  blocks: [
    { p: 'A lender\'s return on equity is its return on assets times leverage. Aavas\'s ROA is high because its spread is wide and its losses are tiny; its operating costs are the heaviest line. The tree (on average AUM, which includes loans sold) shows where FY27E gains (costs) and loses (yield).' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average AUM', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest income (yield)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expense', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= Net interest margin', i => fin.nim[i], true),
      lineOf('+ Fees, other income and assignment gains', i => fin.feePct[i]),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', i => fin.ppopPct[i], true),
      lineOf('− Credit cost', i => fin.creditCost[i]),
      lineOf('− Tax (approx.)', tax),
      lineOf('= ROA on AUM', i => fin.roaAum[i], true),
      lineOf('× Average AUM ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Company, Screener.in; GAM estimates. ROA on AUM is below the company\'s ROA on average total assets (3.29% FY26) because AUM includes loans sold.' } },
    { callout: '**What changes:** in FY27E lower opex ({{F.opexPct.0|pct}} of AUM vs {{fin.opexPct.11|pct}}) offsets a lower yield and higher credit cost, so ROA on AUM holds near {{F.roaAum.0|pct}}; by FY29E it slips to {{F.roaAum.2|pct}} and ROE is {{F.roe.2|pct}} only because leverage rises. To reach the "high teens" ROE management talks about, Aavas needs opex near 2.75% of AUM and leverage above 6x, or a payout of its surplus capital.' },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./AAVAS.part4b') };
