// Canara Bank report, part 4: funding and liquidity, capital, ROA → ROE tree. Moat, Q1FY27 and guidance, earnings
// quality are in part4b.
const X = require('./CANBK.ctx');
const { C, F, fin, fi, n0, n1, Q1, ciRep, ppopRep, AS } = X;
const AK = C.annualKpis;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: ₹16 lakh crore of deposits, but the cheap share has fallen from 36% to 30%',
  blocks: [
    { p: `Global deposits were ₹${n0(Q1.deposits)} cr at Jun-2026 (+11.6% YoY), of which domestic ₹14,73,447 cr and overseas ₹1,38,238 cr (+31.6%). Domestic CASA was ₹${n0(Q1.casaCr)} cr (${Q1.casa}%): savings ₹3,77,245 cr (+10.4%) and current ₹60,401 cr. Retail term deposits were ₹5,97,921 cr; the rest of the term book is bulk deposits, which management is replacing with retail money. The CD ratio (advances ÷ deposits) rose to 80.3% from 75.9% a year earlier. The bank plans USD 2.3-2.5 bn of FCNR(B) deposits, ECBs and overseas borrowing in FY27 at ~6.5%, which carry CRR/SLR relief (USD 775 mn raised by July).` },
    { exhibit: { type: 'table', title: 'Deposit franchise', head: ['', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
      ['Global deposits (₹ cr)', ...AK.map(r => n0(r.deposits)), n0(Q1.deposits)],
      ['CASA ratio (domestic, %)', ...AK.map(r => r.casa), Q1.casa],
      ['Cost of funds, our basis (%)', '{{fin.costOfFunds.7|pct}}', '{{fin.costOfFunds.8|pct}}', '{{fin.costOfFunds.9|pct}}', '{{fin.costOfFunds.10|pct}}', '{{fin.costOfFunds.11|pct}}', '5.2 (annualised)'],
    ], source: 'Company presentations Q4FY22-Q1FY27 (Mar-25 deposits as reclassified in the Q4FY26 presentation); Screener.in; GAM. Cost of funds = interest expended ÷ average deposits + borrowings.' } },
    { callout: '**So what:** a bank\'s deposit moat is CASA, and Canara\'s has gone the wrong way for four years. The engine does not model CASA, CRR (cash reserve ratio) or SLR (statutory liquidity ratio) separately: we hold investments and cash at the FY26 share of advances and price all funding at one blended cost. That is acceptable for three years, but it hides the real lever: every point of CASA gained moves ~₹14,700 cr of domestic deposits from term to savings rates.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital', kicker: 'Capital', title: 'Capital: adequate today; ECL plus 13% loan growth make a share issue likely by FY29',
  blocks: [
    { p: `CRAR (total capital ÷ risk-weighted assets) was 17.17% at Jun-2026, Tier 1 15.00% and CET1 (core equity) 12.91%, on risk-weighted assets of ₹${n0(Q1.rwa)} cr (66% of gross advances). The regulatory CET1 need management cites is 11.5% including buffers. ECL will take ~1.2-1.25 points off CRAR if absorbed in one year (Q1FY27 call). Our rough arithmetic (not an engine output): retained profit of ~₹14,000 cr a year adds ~1.5 points of CET1, while 13% loan growth uses ~1.7 points, so CET1 drifts down ~0.2 points a year before ECL; taking ECL over FY28-FY29 would leave it near 11% by Mar-29E, around the 11.5% management cites, unless risk weights fall, growth slows or the RBI's transition add-back applies. Net worth was ₹1,13,382 cr at Mar-26; we model {{F.netWorth.0|num}} / {{F.netWorth.1|num}} / {{F.netWorth.2|num}} cr for Mar-27E-29E after taking ₹${n0(-AS.capitalRaise[1])} cr a year of the ECL charge through reserves in FY28E-FY29E. Dividends: ₹4.20 a share for FY26; we model ₹{{F.dps.0|n2}} / ₹{{F.dps.1|n2}} / ₹{{F.dps.2|n2}}.` },
    { callout: '**Not modelled:** risk-weighted assets and CET1 are not engine outputs (no bank layout); we cite the bank\'s ratios. The ECL charge enters the model as a negative "equity raised" line (no new shares), so book falls by it without touching profit; if the bank takes it through the profit and loss account instead, FY28E-FY29E EPS would be ~₹5 a share lower each year and book the same. We model no QIP; an issue near today\'s 1.0x company book would dilute EPS but not book per share.' },
  ],
};

const yrs = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const lineOf = (name, fn, hl) => { const cells = yrs.map(y => { const i = fi(y), v = fn(i); return v == null || !isFinite(v) ? '–' : v.toFixed(2); }); return hl ? { hl: true, cells: [`**${name}**`, ...cells.map(c => `**${c}**`)] } : [name, ...cells]; };
const avgAdv = i => fin.avgAum[i], oiPct = i => fin.otherIncome[i] / avgAdv(i) * 100;
const roaAdv = i => fin.pat[i] / avgAdv(i) * 100, lev = i => avgAdv(i) / ((fin.netWorth[i] + fin.netWorth[i - 1]) / 2);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ~1.5% on advances, ~11x leverage, ROE in the low-to-mid teens',
  blocks: [
    { p: 'A bank\'s return on equity is its return on assets times leverage. We build the tree on average net advances (the engine\'s base), so the ratios read higher than the bank\'s own (on total assets, ~1.55x advances). Canara\'s shape is typical of a large PSU bank: a thin net interest margin (~3.3% of advances), a large other-income line (~2% of advances: fees, treasury, recoveries, PSLC fees), opex of ~2.6% and provisions now below 1%. Leverage is high (~11x advances ÷ equity), which turns a ~1.5% return on advances into an 18% ROE in FY26.' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average net advances', head: ['', ...yrs], rows: [
      lineOf('Interest earned (incl. investments)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expended', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= Net interest income', i => fin.nim[i], true),
      lineOf('+ Other income (fees, treasury, recoveries, PSLC)', oiPct),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('− Provisions (credit cost)', i => fin.creditCost[i]),
      lineOf('− Tax', i => (fin.pbt[i] - fin.pat[i]) / avgAdv(i) * 100),
      lineOf('= Return on average advances', roaAdv, true),
      lineOf('× Average advances ÷ average equity (x)', lev),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Company, Screener.in (standalone); GAM estimates. FY26 other income includes the ₹1,930 cr IPO gain (~0.17% of advances).' } },
    { callout: `**What it takes:** to hold an 18% ROE at ~11x leverage Canara needs ~1.6% return on advances; we forecast it falling to ~1.2% by FY29E because other income does not keep pace with the loan book (no repeat of the IPO gain, lower treasury and recoveries) and ECL adds ~10bp of credit cost. Reported cost-to-income moves from ${n1(ciRep[0])}% to ${n1(ciRep[2])}% (pre-provision profit ₹${n0(ppopRep[0])} cr → ₹${n0(ppopRep[2])} cr). ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} stays at or just below the ${n1(X.V.ke)}% cost of equity.` },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./CANBK.part4b') };
