// Nuvama Wealth report, part 3: segment chapters (wealth: Nuvama Wealth + Nuvama Private; asset services and capital markets;
// asset management) and the deck-to-accounts bridge.
const X = require('./NUVAMA.ctx');
const { C, F, A, b, n0, Q1, FY26, SA, YRS, bridge, BR } = X;
const P = C.profile, s5 = SA.at(-1), s4 = SA.at(-2);
const g = (a, z) => `${a >= z ? '+' : '−'}${Math.abs(Math.round((a / z - 1) * 100))}%`;

const wealth = {
  id: 'wealth', nav: 'Wealth management', kicker: 'Segment 1', title: `Wealth management: ${Math.round(s5.wm / s5.rev * 100)}% of revenue, growing ~20% a year; the fee rate slips as clients move to advice`,
  blocks: [
    { p: `**Nuvama Wealth** (affluent and HNI) made ₹${n0(s5.nw)} cr of revenue in FY26 (${g(s5.nw, s4.nw)}) and ₹${Q1.nw} cr in Q1FY27 (${g(Q1.nw, Q1.nwPrev)}), with profit before tax of ₹${s5.nwPbt} cr and ₹${Q1.nwPbt} cr (${g(Q1.nwPbt, Q1.nwPbtPrev)}). Its managed products (MPIS) reached ₹${n0(P.mpisAssetsCr)} cr with net flows of ₹${n0(Q1.mpisNnm)} cr in the quarter (₹${n0(FY26.mpisNnm)} cr in FY26) at a yield of ${Q1.nwYield}% (${Q1.nwYieldPrev}% a year earlier). It also lends against securities and for margin trading: the book was ₹${n0(P.nwLoanBookCr)} cr at Jun-2026. **Nuvama Private** (ultra-rich families) made ₹${n0(s5.np)} cr in FY26 (${g(s5.np, s4.np)}) and ₹${Q1.np} cr in Q1FY27 (${g(Q1.np, Q1.npPrev)}); profit before tax ₹${s5.npPbt} cr and ₹${Q1.npPbt} cr. ARR assets were ₹${n0(P.npArrAssetsCr)} cr with net flows of ₹${n0(Q1.npArrNnm)} cr in Q1FY27 (₹${n0(Q1.npArrNnmUnderlying)} cr before one large outflow, per the call) and ₹${n0(FY26.npArrNnm)} cr in FY26, at a yield of ${Q1.npArrYield}% (${Q1.npArrYieldPrev}%).` },
    { pair: [
      { type: 'column', title: 'Wealth revenue: 3.5x since FY21', unit: 'Revenue, company basis (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Nuvama Wealth', values: SA.map(a => a.nw), fmt: 'num' }, { name: 'Nuvama Private', values: SA.map(a => a.np), fmt: 'num' }], labels: 'none', source: 'Company decks FY21-FY26' },
      { type: 'line', title: 'Cost-to-income: down from 85-90% to ~66%', unit: 'Costs ÷ revenue by arm (%)', x: SA.map(a => a.fy), series: [{ name: 'Nuvama Wealth', values: SA.map(a => a.nwCi), fmt: 'pct' }, { name: 'Nuvama Private', values: SA.map(a => a.npCi), fmt: 'pct' }], labels: 'last', min: 50, max: 95, source: 'Company decks FY21-FY26' },
    ] },
    { callout: `**What we forecast and watch.** Nuvama Wealth ₹${BR.nw.map(n0).join(' / ')} cr and Nuvama Private ₹${BR.np.map(n0).join(' / ')} cr (FY27-29E), against guidance of ARR flows of 20-22% of opening ARR assets and Private transactional revenue of ₹350-360 cr in FY27. Private's cost-to-income (66% in FY26) is guided to 60-62% over three years; relationship-manager pay is the risk, as banks and new firms hire bankers with their books. The yield drift (0.87% to 0.83% on Private ARR) is the mix moving to advisory.` },
  ],
};

const services = {
  id: 'services', nav: 'Asset services & capital markets', kicker: 'Segments 2 and 3', title: 'Asset services and capital markets: 43% of revenue and ~60% of profit, at the mercy of markets and a few large clients',
  blocks: [
    { p: `**Asset services** clears, holds and administers assets for foreign portfolio investors, AIFs and trading firms. Revenue was ₹${n0(s5.as)} cr in FY26 (${g(s5.as, s4.as)}; ₹${n0(SA[3].as)} cr in FY24) and ₹${Q1.as} cr in Q1FY27 (${g(Q1.as, Q1.asPrev)}). A very large client left in Q2FY26 (the company has not named it); average client assets were back to the Q1FY26 level by Q1FY27 (call). Part of the revenue is interest on clients' cash collateral, which is why management expects growth to moderate as clients move collateral into government securities; it still guides FY27 growth of "more than 20-25%". **Capital markets** (institutional equities, investment banking, fixed income) made ₹${n0(s5.cm)} cr in FY26 (${g(s5.cm, s4.cm)}) and ₹${Q1.cm} cr in Q1FY27; management expects ~₹180 cr a quarter for the rest of FY27 and says ₹15-20 cr of Q1 fixed-income income may not repeat. Together they earned ₹${n0(s5.ascmPbt)} cr of profit before tax in FY26 and ₹${Q1.ascmPbt} cr in Q1FY27 (${g(Q1.ascmPbt, Q1.ascmPbtPrev)}).` },
    { pair: [
      { type: 'column', title: 'Asset services: 4.6x since FY21, a pause in FY26', unit: 'Revenue, company basis (₹ crore); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Asset services', values: [...SA.map(a => a.as), ...BR.as], fmt: 'num' }], labels: 'all', source: 'Company decks FY21-FY26; GAM estimates' },
      { type: 'column', title: 'Capital markets: the most cyclical line', unit: 'Revenue, company basis (₹ crore); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Capital markets', values: [...SA.map(a => a.cm), ...BR.cm], fmt: 'num' }], labels: 'all', source: 'Company decks FY21-FY26 (FY21-22 read off a chart); GAM estimates' },
    ] },
    { callout: `**The concentration risk.** One client's exit cut asset-services revenue from ₹198 cr (Q4FY25) to ~₹160 cr (Q2FY26), and the press has linked Nuvama to Jane Street as its local trading partner (Bloomberg, Sep-2025, reported; governance chapter). We model asset services at ₹${BR.as.map(n0).join(' / ')} cr and capital markets at ₹${BR.cm.map(n0).join(' / ')} cr (FY27-29E); a market fall or tighter derivatives rules would hit both at once (bear case).` },
  ],
};

const amc = {
  id: 'amc', nav: 'Asset management', kicker: 'Segment 4', title: `Asset management: ₹${n0(P.amAumCr)} cr of AUM, a mutual-fund licence and losses until FY28`,
  blocks: [
    { p: `Nuvama Asset Management runs private-market funds (the PRIME commercial-real-estate fund, which closed at ~₹4,000 cr in Q1FY27, and private credit) and listed-equity PMS and AIF strategies; AUM was ₹${n0(P.amAumCr)} cr at Jun-2026 (₹${n0(SA[1].amAum)} cr in FY22). Revenue was ₹${s5.am} cr in FY26 in the segment table (management fees ₹${FY26.amMgmtFee} cr) and ₹${Q1.am} cr in Q1FY27, with an operating loss of ~₹${Math.abs(Q1.amLoss).toFixed(1)} cr in the quarter (MOSL). SEBI gave final approval for a mutual fund in Q1FY27. Management guides costs peaking at ₹35-36 cr a quarter, a loss of ~₹35-40 cr for FY27 and then a path to breakeven. We model revenue of ₹${BR.am.join(' / ')} cr (FY27-29E).` },
  ],
};

const bridgeCh = {
  id: 'bridge', nav: 'Two sets of numbers', kicker: 'Reconciliation', title: 'How the company\'s net revenue becomes Screener\'s gross revenue, and how we forecast both',
  blocks: [
    { p: 'We forecast on the company\'s basis (segment revenue − costs at a cost-to-income ratio + the share of associates and the joint venture = profit before tax) and convert to the gross basis the model uses: EBITDA = profit before tax + finance cost + depreciation − Screener\'s other income; revenue = EBITDA + (company costs − depreciation) + the variable expenses the deck nets against revenue (fees and commissions paid, impairment and other variable costs: ₹561 cr or 18% of company revenue in FY26). The model\'s profit before tax is checked against the company-basis build every time the report is built (within ₹2 cr).' },
    { exhibit: { type: 'table', title: 'Company basis to gross basis (₹ crore)', head: ['', 'FY26', ...YRS], rows: [
      ['Wealth (Nuvama Wealth + Nuvama Private)', n0(FY26.wm), ...bridge.wm.map(n0)],
      ['Asset services', n0(FY26.as), ...BR.as.map(n0)], ['Capital markets', n0(FY26.cm), ...BR.cm.map(n0)], ['Asset management', n0(FY26.am), ...BR.am.map(n0)],
      ['= revenue (net, company)', n0(FY26.rev), ...bridge.rev.map(n0)],
      ['− costs (cost-to-income)', `${n0(FY26.costs)} (${FY26.costIncome}%)`, ...bridge.costs.map((v, i) => `${n0(v)} (${BR.costIncomePct[i]}%)`)],
      ['+ associates and JV', n0(FY26.associates), ...BR.associates.map(n0)],
      { hl: true, cells: ['**= profit before tax**', `**${n0(A.pbt[b])}**`, ...F.pbt.map(v => `**${n0(v)}**`)] },
      ['Finance cost', n0(A.interest[b]), ...F.interest.map(n0)],
      ['EBITDA, gross basis (model)', n0(A.ebitda[b]), ...F.ebitda.map(n0)],
      ['Revenue, gross basis (model)', n0(A.sales[b]), ...F.sales.map(n0)],
    ], source: 'Company FY26 deck; AR FY26 P&L; Screener.in; GAM estimates (assumptions.json bridge). FY26 profit before tax also carries a ~₹8 cr exceptional charge (new labour codes)' } },
    { callout: `**Why the gross margin moves.** The gross EBITDA margin ({{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}) is not a forecast of pricing: it moves with finance cost (which sits inside EBITDA on the gross basis) and with cost-to-income. Read the company-basis cost-to-income (${BR.costIncomePct.join('% / ')}%) as the operating forecast. Finance cost grows ~${Math.round((F.interest[0] / A.interest[b] - 1) * 100)}% in FY27E (Q1FY27 ₹295 cr as the loan book grew), then ~15% a year.` },
  ],
};

module.exports = { wealth, services, amc, bridge: bridgeCh };
