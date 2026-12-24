// Aadhar Housing Finance report, part 4: funding and liquidity, capital and leverage, the ROA → ROE tree.
// Blackstone ownership and moat are in part4b; Q1FY27/guidance and earnings quality in part4c.
const X = require('./AADHARHFC.ctx');
const { C, F, n0, n1, Q1 } = X;
const AK = C.annualKpis;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: AA+ and diversified, with a positive maturity gap; dearer than a bank, cheaper than before',
  blocks: [
    { p: `Borrowings were ₹${n0(Q1.borrowings)} cr in Jun-2026 from 43 lenders. The mix has broadened since the DHFL years: bank loans fell from ~60% of borrowings in Mar-2022 to ~49% in Jun-2026, while bonds (NCDs, ~24%), refinance from the National Housing Bank (~17%) and external commercial borrowings (~7%) grew. CARE upgraded the long-term rating to AA+/Stable; ICRA and India Ratings rate it AA with a positive outlook; short-term paper is A1+. The cost of borrowing was 7.7% at Jun-2026. Liquidity was ₹${n0(Q1.liquidity)} cr plus ₹${n0(Q1.undrawnSanctions)} cr of undrawn bank lines, and the behavioural asset-liability profile shows a surplus in every bucket up to five years.` },
    { pair: [
      { type: 'hbar', title: 'Borrowing mix, Jun-2026: banks below half', unit: 'Share of borrowings (%)', x: ['Bank loans', 'Bonds (NCDs)', 'NHB refinance', 'External commercial borrowing', 'Others'], series: [{ name: 'Share', values: [49, 24, 17, 7, 3], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p23 (chart, rounded)' },
      { type: 'line', title: 'Cost of funds on our basis: ~7.8% for three years', unit: 'Interest expense ÷ average borrowings (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 5, max: 9.5, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Why it matters:** housing-finance companies fail on funding, not on credit (DHFL, 2019). Aadhar\'s funding is diversified, long-dated and rated AA+, two notches below the AAA prime lenders, so it pays ~0.5pp more than Bajaj Housing (7.2%). That gap is affordable on a 13.5% yield. 78% of borrowings float: rising rates reach the cost of funds within quarters, and Aadhar passes them on through its prime lending rate after a lag.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CRAR 43%, three times the minimum; more than the business needs',
  blocks: [
    { p: `Capital adequacy was ${Q1.crar}% in Jun-2026 (Tier 1 ${Q1.tier1}%) against a 15% minimum. Assets were only ~3.6x equity. The IPO\'s ₹1,000 cr of fresh equity (May-2024) is still largely unused. The CFO said in Jul-2026 that there is "no current plan" to return capital because it will be needed for growth. With all profit retained, equity grows ~17% a year against AUM growth of ~20%, so leverage barely moves in our forecast and ROE stays around {{F.roe.1|pct}}.` },
    { exhibit: { type: 'table', title: 'Capital path in our model (no dividend, no new equity)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Net worth (₹ cr)', '{{fin.netWorth.6|num}}', '{{fin.netWorth.7|num}}', '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}', '{{F.netWorth.2|num}}'],
      ['Total assets ÷ equity (x)', '{{fin.assetsToEquity.6|n2}}', '{{fin.assetsToEquity.7|n2}}', '{{F.assetsToEquity.0|n2}}', '{{F.assetsToEquity.1|n2}}', '{{F.assetsToEquity.2|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.6|pct}}', '{{fin.equityToAum.7|pct}}', '{{F.equityToAum.0|pct}}', '{{F.equityToAum.1|pct}}', '{{F.equityToAum.2|pct}}'],
      ['CRAR, reported (%)', `${AK.find(k => k.fy === 'FY25').crar}`, `${AK.find(k => k.fy === 'FY26').crar}`, 'n.f.', 'n.f.', 'n.f.'],
      ['ROE (%)', '{{fin.roe.6|pct}}', '{{fin.roe.7|pct}}', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}'],
    ], source: 'Company; GAM estimates. n.f. = not forecast: the engine has no risk-weighted assets; equity ÷ AUM is the proxy.' } },
    { pair: [
      { type: 'line', title: 'Leverage fell with the IPO and stays low', unit: 'Total assets ÷ net worth (x)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n2' }], labels: 'all', min: 2, max: 6, source: 'Company, Screener.in; GAM estimates' },
      { type: 'line', title: 'Equity funds a quarter of AUM', unit: 'Net worth ÷ AUM (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Equity ÷ AUM', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Company; GAM estimates' },
    ] },
    { callout: '**Our view:** capital is safety bought at the cost of ROE. At ~4x assets to equity Aadhar could double its book without new equity, which is a real protection for a lender to low-income borrowers. But management\'s ~17% ROE target needs leverage to rise or capital to be returned; on present policy we expect ~16%.' },
  ],
};

const cols = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const tok = (k, fmt) => cols.map((c, i) => (i < 3 ? `{{fin.${k}.${5 + i}|${fmt}}}` : `{{F.${k}.${i - 3}|${fmt}}}`));
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'ROA → ROE: ~3.9% on AUM times ~4x leverage gives ~16%',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree on average AUM (%)', head: ['', ...cols], rows: [
      ['Net total income (NII + fees)', ...tok('ntiPct', 'pct')],
      ['− Operating expenses', ...tok('opexPct', 'pct')],
      ['= Pre-provision profit', ...tok('ppopPct', 'pct')],
      ['− Credit cost', ...tok('creditCost', 'n2')],
      ['= ROA on AUM (after tax)', ...tok('roaAum', 'pct')],
      ['× AUM ÷ equity (x)', ...tok('leverage', 'n2')],
      [{ b: true, t: '= ROE' }, ...tok('roe', 'pct')],
    ].map(r => (typeof r[0] === 'object' ? { hl: true, cells: [`**${r[0].t}**`, ...r.slice(1)] } : r)), source: 'Company, Screener.in; GAM estimates. ROA on AUM is lower than the company\'s 4.0-4.4% ROA on its own loan assets.' } },
    { p: `The tree shows why ROE is steady rather than rising: pre-provision profit is a stable ~5.2-5.3% of AUM (margins held, costs falling slowly), credit cost is ~0.25%, and leverage stays near ${n1(F.leverage[0])}x AUM to equity. Every 0.1x of extra leverage adds ~0.4pp of ROE; every 10bp of margin about 0.3pp after tax.` },
    { callout: '**So what:** Aadhar\'s profitability is excellent per rupee lent and ordinary per rupee of equity. The ROE lever is capital, which Blackstone and the board control, not operations.' },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./AADHARHFC.part4b') };
