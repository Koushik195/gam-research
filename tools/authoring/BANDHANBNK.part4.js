// Bandhan Bank report, part 4: funding and liquidity, capital, ROA → ROE tree. Moat, Q1FY27 and guidance, earnings
// quality are in part4b.
const X = require('./BANDHANBNK.ctx');
const { C, F, fin, fi, n0, n1, Q1, ciRep, ppopRep } = X;
const AK = C.annualKpis;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: deposits up ~5x since Mar-2018, but the cheap part has shrunk to 29%',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-2026 (+6.6% YoY; Mar-26 ₹1,66,344 cr), plus ₹${n0(Q1.borrowings)} cr of borrowings. Retail deposits (CASA plus retail term deposits) grew 16% to ₹${n0(Q1.retailDeposits)} cr (74% of deposits); the bank deliberately ran down costlier bulk deposits in Q1. CASA was ${Q1.casa}% (₹${n0(Q1.casaCr)} cr, +16% YoY), against 39.3% at Mar-23 and 37.1% at Mar-24. Net advances were ~92% of deposits.` },
    { exhibit: { type: 'table', title: 'Deposit franchise', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
      ['Deposits (₹ cr)', n0(AK[1].deposits), n0(AK[2].deposits), n0(AK[3].deposits), n0(AK[4].deposits), n0(Q1.deposits)],
      ['CASA ratio (%)', AK[1].casa, AK[2].casa, AK[3].casa, AK[4].casa, Q1.casa],
      ['Cost of funds, our basis (%)', '{{fin.costOfFunds.8|pct}}', '{{fin.costOfFunds.9|pct}}', '{{fin.costOfFunds.10|pct}}', '{{fin.costOfFunds.11|pct}}', '6.0 (annualised)'],
    ], source: 'Company presentations Q4FY23-Q1FY27; Screener.in; GAM. Cost of funds = interest expended ÷ average deposits + borrowings.' } },
    { callout: '**So what:** Bandhan has built a large deposit base fast, but a bank\'s deposit moat is CASA, and Bandhan\'s has gone the wrong way. The engine does not model CASA, CRR (cash reserve ratio) or SLR (statutory liquidity ratio) separately: we hold liquidity (investments + cash) at the FY26 share of advances and price all funding at one blended cost. That is fine for a three-year forecast but it hides the real lever: every point of CASA gained moves ~₹1,650 cr of deposits from term to savings rates.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital', kicker: 'Capital', title: 'Capital: ample, so growth needs no new shares; the constraint is returns, not capital',
  blocks: [
    { p: `CRAR (total capital ÷ risk-weighted assets) was 18.2% at Jun-2026 with CET1 (core equity) of 17.5%, including Q1 profit (Q1FY27 presentation), far above regulatory minimums. Net worth was ₹${n0(Q1.netWorth)} cr (₹${n1(Q1.bvps)} a share). Equity ÷ net advances falls in our model from {{fin.equityToAum.11|pct}} (Mar-26) to {{F.equityToAum.2|pct}} (Mar-29E) as advances grow ~15% and book ~10-12%: still comfortable. Dividends: ₹1.50 a share for FY24, FY25 and FY26; we model ₹{{F.dps.0|n2}} / ₹{{F.dps.1|n2}} / ₹{{F.dps.2|n2}}.` },
    { callout: '**Not modelled:** risk-weighted assets and CET1 are not engine outputs (no bank layout). We cite the bank\'s own ratios. The Q4FY25 presentation notes that CRAR before Mar-2025 is not comparable because risk weights on EEB loans were revised; a smaller unsecured share should, in our view, need less capital per rupee of loans.' },
  ],
};

const yrs = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const lineOf = (name, fn, hl) => { const cells = yrs.map(y => { const i = fi(y), v = fn(i); return v == null || !isFinite(v) ? '–' : v.toFixed(2); }); return hl ? { hl: true, cells: [`**${name}**`, ...cells.map(c => `**${c}**`)] } : [name, ...cells]; };
const avgAdv = i => fin.avgAum[i], oiPct = i => fin.otherIncome[i] / avgAdv(i) * 100;
const roaAdv = i => fin.pat[i] / avgAdv(i) * 100, lev = i => avgAdv(i) / ((fin.netWorth[i] + fin.netWorth[i - 1]) / 2);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ~1.6-2% on advances, ~6x leverage, ROE in the low teens at best',
  blocks: [
    { p: 'A bank\'s return on equity is its return on assets times leverage. We build the tree on average net advances (the engine\'s base), so the ratios read higher than the bank\'s own (on total assets, ~1.4x advances). Bandhan\'s problem is visible in the middle rows: operating expenses take ~5.5% of advances and provisions another 1.5-3%, leaving little of a ~7-8% net interest margin.' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average net advances', head: ['', ...yrs], rows: [
      lineOf('Interest earned (incl. investments)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expended', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= Net interest income', i => fin.nim[i], true),
      lineOf('+ Other income (fees, treasury, recoveries)', oiPct),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('− Provisions (credit cost)', i => fin.creditCost[i]),
      lineOf('− Tax', i => (fin.pbt[i] - fin.pat[i]) / avgAdv(i) * 100),
      lineOf('= Return on average advances', roaAdv, true),
      lineOf('× Average advances ÷ average equity (x)', lev),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Company, Screener.in; GAM estimates. FY25 other income includes ₹588 cr of one-off CGFMU and Assam government claims.' } },
    { callout: `**What it takes:** to reach a 15% ROE at ~6x leverage, Bandhan needs ~2.5% return on advances (≈1.8% ROA on assets): either opex back to ~4.5% of advances or credit cost below 1%. Neither is in management's guidance. We get to {{F.roe.2|pct}} by FY29E with reported cost-to-income falling from ${n1(ciRep[0])}% to ${n1(ciRep[2])}% (pre-provision profit ₹${n0(ppopRep[0])} cr → ₹${n0(ppopRep[2])} cr) and credit cost at {{F.creditCost.2|pct}}.` },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./BANDHANBNK.part4b') };
