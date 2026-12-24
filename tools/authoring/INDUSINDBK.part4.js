// IndusInd Bank report, part 4: funding and liquidity, capital, ROA → ROE tree. Moat, Q1FY27 and guidance, earnings
// quality are in part4b.
const X = require('./INDUSINDBK.ctx');
const { C, F, fin, fi, n0, n1, Q1, AK, K, ciRep, ppopRep, eclHit } = X;
const ak = fy => AK.find(r => r.fy === fy);

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: deposits held up through the scare, but CASA has fallen to 29% and deposits still cost ~150bp more than the closest peer',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-2026 (+4.4% YoY, +3.7% QoQ), after a 2.7% fall in FY26 (₹4.11 lakh cr at Mar-25 to ₹4.00 lakh cr at Mar-26). Borrowings were ₹${n0(Q1.borrowings)} cr. CASA (current and savings accounts) was 29.4% at Jun-26 against ~38% at Mar-24: current accounts were ₹${n0(Q1.ca)} cr and savings ₹${n0(Q1.sa)} cr (savings −4% YoY). Retail deposits on the RBI liquidity definition rose to 49.5% of deposits from 47.9% a quarter earlier; the liquidity coverage ratio was ${K.find(r => r.q === 'Q1FY27').lcr}%. Management says the gap in cost of deposits to "our closest peer" is about 150bp and that it will use bid-out bulk deposits only tactically.` },
    { exhibit: { type: 'table', title: 'Deposit franchise', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
      ['Deposits (₹ cr)', n0(ak('FY22').deposits), n0(ak('FY24').deposits), n0(ak('FY25').deposits), n0(ak('FY26').deposits), n0(Q1.deposits)],
      ['CASA ratio (%)', '–', ak('FY24').casa, ak('FY25').casa, ak('FY26').casa, K.find(r => r.q === 'Q1FY27').casa],
      ['Cost of funds, our basis (%)', '{{fin.costOfFunds.7|pct}}', '{{fin.costOfFunds.9|pct}}', '{{fin.costOfFunds.10|pct}}', '{{fin.costOfFunds.11|pct}}', '5.9 (annualised)'],
    ], source: 'Company presentations Q4FY22-Q1FY27 (CASA Mar-24/Mar-25 rounded on the cover pages); Screener.in; GAM. Cost of funds = interest expended ÷ average deposits + borrowings' } },
    { callout: '**So what:** the deposit run that some feared in March 2025 did not happen on a large scale: deposits fell 2.7% in FY26 and are growing again. But the franchise is expensive: CASA under 30% and a 150bp cost gap. The engine does not model CASA, CRR (cash reserve ratio) or SLR (statutory liquidity ratio) separately: we hold liquidity (investments + cash) at the FY26 share of advances and price all funding at one blended cost, falling from {{F.costOfFunds.0|pct}} to {{F.costOfFunds.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital', kicker: 'Capital', title: 'Capital: the scandal cost profits, not solvency; CET1 16.1%, but ECL will take 1-1.5% of loans',
  blocks: [
    { p: `CRAR (total capital ÷ risk-weighted assets) was ${K.find(r => r.q === 'Q1FY27').crar}% at Jun-2026 with CET1 ${K.find(r => r.q === 'Q1FY27').cet1}% (Q1FY26: 16.63% / 15.48%). Net worth was ₹${n0(Q1.netWorth)} cr. Dividends: none for FY25, ₹1.50 a share for FY26 (₹16.50 for FY24); we model ₹{{F.dps.0|n2}} / ₹{{F.dps.1|n2}} / ₹{{F.dps.2|n2}}. Equity ÷ net advances falls in our model from {{fin.equityToAum.11|pct}} (Mar-26) to {{F.equityToAum.2|pct}} (Mar-29E).` },
    { p: `**Two capital events to watch.** (1) The ECL transition on 1-Apr-2027: management's 1-1.5% of loans is ₹${n0(F.aum[0] * 0.01)}-${n0(F.aum[0] * 0.015)} cr on our Mar-27E advances, ~₹${n0(eclHit[0])}-${n0(eclHit[1])} a share after tax, 4-6% of book. (2) The AGM notice (27-Aug-2026 meeting) sought an enabling special resolution to raise capital (QIP, ADR/GDR); management called it "just an enabling resolution". We model neither a raise nor the ECL hit.` },
    { callout: '**Not modelled:** risk-weighted assets and CET1 are not engine outputs (no bank layout). We cite the bank\'s ratios. Jefferies (29-Sep-2026) estimates ECL could cut Tier 1 by ~100bp; at 16% CET1 that still leaves room, so a raise would be a choice to grow faster, not a necessity.' },
  ],
};

const yrs = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const lineOf = (name, fn, hl) => { const cells = yrs.map(y => { const i = fi(y), v = fn(i); return v == null || !isFinite(v) ? '–' : v.toFixed(2); }); return hl ? { hl: true, cells: [`**${name}**`, ...cells.map(c => `**${c}**`)] } : [name, ...cells]; };
const avgAdv = i => fin.avgAum[i], oiPct = i => fin.otherIncome[i] / avgAdv(i) * 100;
const roaAdv = i => fin.pat[i] / avgAdv(i) * 100, lev = i => avgAdv(i) / ((fin.netWorth[i] + fin.netWorth[i - 1]) / 2);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: the FY24 bank made ~2.8% on advances; we get back to ~1.6% by FY29E',
  blocks: [
    { p: 'A bank\'s return on equity is its return on assets times leverage. We build the tree on average net advances (the engine\'s base), so the ratios read higher than the bank\'s own (on total assets, ~1.7x advances). The rows show where FY24\'s 15% ROE went: lower other income (the derivative charge, then lower treasury and fees), higher opex on a shrinking book, and double the provisions.' },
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
    ], source: 'Company, Screener.in; GAM estimates. FY25 other income is after the ₹1,960 cr derivative charge.' } },
    { callout: `**What it takes:** the 1% ROA (on assets) management targets for Q4FY27 is ~1.7% on advances, an ROE of ~9-10%. We get to {{F.roe.2|pct}} by FY29E with reported cost-to-income (opex ÷ NII + other income) falling from ${n1(ciRep[0])}% to ${n1(ciRep[2])}% (pre-provision profit ₹${n0(ppopRep[0])} cr → ₹${n0(ppopRep[2])} cr) and credit cost at {{F.creditCost.2|pct}}. Getting back to FY24's 15% would need both the old margins and the old credit cost, and management is deliberately giving up some of the margin.` },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./INDUSINDBK.part4b') };
