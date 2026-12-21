// HUDCO report, part 4: funding (mix, cost, FX, EBR, perpetuals), capital and leverage, the ROA → ROE tree.
// Moat, Q1FY27/guidance and earnings quality are in part4b.
const X = require('./HUDCO.ctx');
const { C, F, fin, fi, n0, n1 } = X;
const FU = C.funding, q = FU.q1fy27, f26 = FU.fy26, f25 = FU.fy25;
const pct = (v, t) => `${(v / t * 100).toFixed(1)}%`;
const mixRow = (name, a, b, c) => [name, `${n0(a)} (${pct(a, f25.total)})`, `${n0(b)} (${pct(b, f26.total)})`, `${n0(c)} (${pct(c, q.total)})`];

const funding = {
  id: 'funding', nav: 'Funding', kicker: 'Funding', title: 'Funding: AAA at home, cheaper foreign money ahead, and an FX lesson learned in FY26',
  blocks: [
    { p: `HUDCO borrows as a AAA-rated, government-owned company (BBB−/Baa3 abroad, the sovereign rating). In Jun-2026 it owed ₹${n0(q.total)} cr: bank term loans ${q.mixBankPct}%, bonds ${q.mixBondPct}% (incl. the ₹20,000 cr GoI-serviced bonds and ₹10,685 cr of old tax-free bonds), foreign loans (ECB and official development assistance, e.g. JICA, KfW) ${q.mixEcbPct}% and refinance from NHB and others ${q.mixRefinancePct}%. It raised ₹67,503 cr in FY26 at an average 6.56% and ₹18,990 cr in Q1FY27 at 6.85%. Bank loans are floating, so the cost of funds follows the RBI's rate; bonds are fixed.` },
    { exhibit: { type: 'table', title: 'Borrowings by source (₹ crore, principal; share of total)', head: ['Source', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
      mixRow('GoI fully serviced bonds (EBR, for PMAY-U)', f25.ebr, f26.ebr, q.ebr),
      mixRow('Tax-free bonds', f25.taxFree, f26.taxFree, q.taxFree),
      mixRow('Taxable bonds (incl. 54EC)', f25.taxable, f26.taxable, q.taxable),
      mixRow('Bank loans, short term', f25.bankShortTerm, f26.bankShortTerm, q.bankShortTerm),
      mixRow('Bank loans, medium term (incl. FCNR(B))', f25.bankMidTerm, f26.bankMidTerm, q.bankMidTerm),
      mixRow('Foreign: ECB and ODA', f25.ecbOda, f26.ecbOda, q.ecbOda),
      mixRow('Refinance (NHB etc.)', f25.refinance, f26.refinance, q.refinance),
      ['**Total**', `**${n0(f25.total)}**`, `**${n0(f26.total)}**`, `**${n0(q.total)}**`],
    ], source: 'Q1FY27 presentation p19-20. Excludes the ₹1,442 cr perpetual bonds (equity under Ind AS; debt in our model).' } },
    { p: `**The FX loss.** In FY24-26 HUDCO borrowed short-term dollars from banks (FCNR(B) loans; ₹13,895 cr outstanding in Jun-2025) because they were cheap after hedging. The rupee fell, the hedges did not fully cover it, and FY26 carried a ₹955 cr realised loss on derivatives (AR note 27), first booked in finance cost and later restated into other costs. All FCNR loans except $200m (due 2028, "adequately secured") were repaid by Jun-2026; the remaining foreign debt is long-term ECB, 99.7% hedged at Mar-26, and new money under the RBI's concessional swap window comes with the RBI providing the hedge. We treat the FY26 loss as a one-off but note that foreign borrowing is set to double as a share of the total.` },
    { p: '**Two instruments that matter for valuation.** (1) The ₹20,000 cr of GoI fully serviced bonds (8.37-8.60%) redeem between 12-Nov-2028 and 25-Mar-2029, and the matching BMTPC loan is repaid: the book shrinks by ₹20,000 cr and the reported margins improve. (2) The ₹1,442 cr perpetual bonds (7.87%, allotted 13-Feb-2026, callable after 10 years with a 50bp step-up) count as equity and as Tier 1 capital, but their ₹113 cr a year of coupons come before shareholders. We treat them as debt, which is why our FY26 book is ₹102.6 a share, not the ₹109.8 HUDCO reports.' },
    { callout: `**Our view:** funding is HUDCO's real advantage over private lenders and its real limit against banks and NaBFID, which fund more cheaply. The RBI swap window (5.5-6.5% all-in, $2bn "minimum") is the one lever that could lift the spread; we include some of it in a cost of funds of {{F.costOfFunds.0|pct}} (FY27E) falling to {{F.costOfFunds.2|pct}} (FY29E).` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: a 40% capital ratio, because state-guaranteed loans need little of it; leverage is the number to watch',
  blocks: [
    { p: `HUDCO's capital ratio (CRAR) was 39.93% at Mar-26 (Tier 1 39.87%), down from 46.60% a year earlier; the minimum for an NBFC-IFC is 15%. The ratio is high because most loans to state agencies backed by a state guarantee carry a 20% risk weight: ₹1.61 lakh cr of loans produced only ₹52,900 cr of risk-weighted assets. By a simple leverage measure the picture is different: borrowings were 7.0x common equity at Mar-26 (4.1x at Mar-23), and we forecast ~{{F.debtEquity.1|n1}}x in FY28E before the EBR repayment brings it down. If the book's risk weights stay at FY26 levels, our forecasts take CRAR to ~35% by FY29E, still far above the minimum.` },
    { pair: [
      { type: 'line', title: 'Borrowings ÷ equity: 4x to 8x', unit: 'x, at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Borrowings ÷ equity', ref: 'fin.debtEquity', fmt: 'n2' }], labels: 'all', min: 0, max: 10, source: 'Screener.in (perpetuals as debt from FY26); GAM estimates' },
      { type: 'line', title: 'Equity ÷ loan book: 19% to 11%', unit: '%, at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Equity ÷ loans', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Our view:** HUDCO does not need equity, and none is planned; any further government sale (it holds 75%, the most the 25% public-float rule allows, and could go down to 51%) would sell existing shares, not dilute. Growth will be funded by retained profit (70% at the DIPAM-mandated 30% payout) and debt. That is fine while borrowers are states; it means every rupee of loss falls on a thinner equity base than before. The dividend is unlikely to rise above 30% of profit while the book grows 18-26%.' },
  ],
};

// ROA tree on the average loan book, built from the model
const cols = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null || !Number.isFinite(v) ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const oth = i => fin.otherIncome[i] / fin.avgAum[i] * 100;
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ~2% on loans, levered 8-9x, gives a 16-17% ROE',
  blocks: [
    { p: 'A lender\'s return on equity is its return on assets times leverage. HUDCO earns little per rupee of loans (a 2-3% margin) but spends almost nothing to run the book and, on government loans, loses almost nothing. It reaches a mid-teens ROE by running at ~8-9x assets to equity, which a 20% risk weight on state loans allows.' },
    { exhibit: { type: 'table', title: 'ROA tree, % of the average loan book', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest income (yield)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expense', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= Net interest margin', i => fin.nim[i], true),
      lineOf('+ Fees and other operating income', i => fin.feePct[i]),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', i => fin.ppopPct[i], true),
      lineOf('− Credit cost (negative = write-back)', i => fin.creditCost[i]),
      lineOf('+ Other income (FY26: net of the FX loss)', oth),
      lineOf('− Tax (FY26: net of the DTL write-back)', i => fin.ppopPct[i] - fin.creditCost[i] + oth(i) - fin.roaAum[i]),
      lineOf('= ROA on the loan book', i => fin.roaAum[i], true),
      lineOf('× Average loans ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Company, Screener.in (patched); GAM estimates. Company ROA on average total assets: 2.44% FY25, 2.73% FY26 (1.97% annualised in Q1FY27).' } },
    { callout: `**What changes:** FY26's 21% ROE was flattered by the tax write-back; before the two one-offs it was ~16.6%. From here the margin is lower (NIM {{F.nim.0|pct}}) and write-backs stop, so ROA on loans falls to {{F.roaAum.0|pct}} in FY27E; leverage rises, so ROE holds at {{F.roe.0|pct}}-{{F.roe.2|pct}}. That is ~3-4 points above our 13.1% cost of equity: a decent, not exceptional, return, and one that depends on leverage staying high.` },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./HUDCO.part4b') };
