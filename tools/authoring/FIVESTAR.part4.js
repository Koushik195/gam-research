// Five-Star Business Finance report, part 4: funding and liquidity, capital and leverage, the ROA → ROE tree.
// Moat, Q1FY27/guidance and earnings quality are in part4b.
const X = require('./FIVESTAR.ctx');
const { F, V, n0, n1, n2, Q1 } = X;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: AA- rated, bank-heavy, cheaper every quarter for two years, and in surplus in every maturity bucket',
  blocks: [
    { p: `Five-Star borrowed ₹${n0(Q1.borrowings)} cr at Jun-2026, about 56% from banks (State Bank of India, Bank of Baroda, Union Bank, Indian Bank, ICICI Bank, Axis Bank, Kotak and others), ~20% through securitisation, ~15% from development lenders and other institutions (NABARD, SIDBI; IFC, ADB and Swedfund abroad), ~7% in NCDs and ~1% in external commercial borrowings. Ratings are AA- (ICRA Stable; CARE and India Ratings Positive). The book cost of funds fell from 10.51% in FY22 and 9.54% in Q1FY26 to ${Q1.cofCo}% in Q1FY27; new money cost ${Q1.incrementalCost}% in Q1FY27. The company held ₹${n0(Q1.liquidity)} cr of cash and liquid investments plus ₹450 cr of undrawn lines, and its ALM statement shows a positive cumulative gap in every bucket up to five years.` },
    { pair: [
      { type: 'line', title: 'Cost of funds on our basis: 9.4% (FY25) to ~8.7%', unit: 'Interest ÷ average borrowings (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'n2' }], labels: 'all', min: 6, max: 11, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Liquidity is ~18-20% of AUM: safe, but it costs ROE', unit: 'Cash and investments at March (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cash and investments', ref: 'fin.liquidity', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (held at the FY26 share of AUM)' },
    ] },
    { callout: '**So what:** funding is not a constraint. The risks are price, not access: management itself asks for 8.5% on new debt as it levers up, and a repo hike (widely expected at the end of September 2026) would reach bank loans first. We hold cost of funds at 8.70% (FY27-28E) and 8.75% (FY29E). We also keep cash at the FY26 share of AUM, which is conservative: running it down would add to ROE.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: 52% CRAR and 2.1x leverage; ROE can only rise if the company borrows more',
  blocks: [
    { p: `Five-Star's net worth was ₹${n0(Q1.netWorth)} cr in Jun-2026, ${n0(Q1.netWorth / Q1.aum * 100)}% of AUM; CRAR was 51.9% at Mar-2026 (minimum 15%). Debt was only ${Q1.debtEquity}x equity and assets ${Q1.assetsToEquity}x. That is a choice: pre-IPO private equity and ten years of 15%+ ROE with almost no dividend built more capital than the book needs. The first dividend (₹2 a share, ~5% payout) came only for FY25. Management says the current product alone will lift leverage and a new product would lift it more; at ~3x it expects an 18-20% ROE.` },
    { pair: [
      { type: 'line', title: 'Leverage: 2.1-2.3x assets to equity in our forecast', unit: 'Total assets ÷ net worth (x)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n2' }], labels: 'all', min: 0, max: 3.5, lines: [{ v: 3, text: 'Management\'s ~3x', color: '#cf8f1f' }], source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'Equity is still more than half of AUM', unit: 'Net worth ÷ AUM (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Equity ÷ AUM', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 0, max: 80, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Our view:** with ~5% payout and AUM growth of 18-19%, leverage creeps up only to {{fin.assetsToEquity.12|n2}}x by FY29E. That is why our ROE reaches only {{F.roe.2|pct}}. A buyback, a higher dividend or faster growth would lift ROE; none is guided, so none is in our numbers.` },
  ],
};

const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ~20% of AUM in net income becomes an ~8% ROA on AUM, levered only ~2x',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree (% of average AUM unless stated; our basis)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Yield on AUM', ...[7, 8, 9, 10, 11, 12].map(i => `{{fin.yieldOnAum.${i}|n2}}`)],
      ['+ Fees & other operating income', ...[7, 8, 9, 10, 11, 12].map(i => `{{fin.feePct.${i}|n2}}`)],
      ['= Net total income after interest (NII + fees)', ...[7, 8, 9, 10, 11, 12].map(i => `{{fin.ntiPct.${i}|n2}}`)],
      ['− Operating expenses', ...[7, 8, 9, 10, 11, 12].map(i => `{{fin.opexPct.${i}|n2}}`)],
      ['− Credit cost', ...[7, 8, 9, 10, 11, 12].map(i => `{{fin.creditCost.${i}|n2}}`)],
      ['= ROA on AUM (after tax)', ...[7, 8, 9, 10, 11, 12].map(i => `{{fin.roaAum.${i}|n2}}`)],
      ['× Assets ÷ equity (x)', ...[7, 8, 9, 10, 11, 12].map(i => `{{fin.assetsToEquity.${i}|n2}}`)],
      ['= ROE', ...[7, 8, 9, 10, 11, 12].map(i => `{{fin.roe.${i}|pct}}`)],
    ], source: 'Company, Screener.in; GAM estimates. ROA on AUM includes other income and tax; ROE uses average equity.' } },
    { callout: `**So what:** the business makes ~8% after tax on every rupee lent; a diversified retail NBFC such as Cholamandalam makes ~2-3% on assets. The ROE gap to its peers is a leverage choice, not a profitability gap. Our ROE of {{F.roe.0|pct}} → {{F.roe.2|pct}} against a ${n1(V.ke)}% cost of equity: the spread is positive but modest until leverage rises.` },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./FIVESTAR.part4b') };
