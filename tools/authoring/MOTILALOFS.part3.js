// MOFSL report, part 3: segment chapters (asset & private wealth; wealth management and capital markets; housing finance;
// treasury) and the bridge from the company's operating build to Screener's lines.
const X = require('./MOTILALOFS.ctx');
const { SG, SA, Q1, F, A, b, n0, n1, YRS, BU, AS } = X;
const SQ = SG.quarterly, B = AS.build, Bx = B.segPat;

const apwm = {
  id: 'apwm', nav: 'Asset & private wealth', kicker: 'Segment 1', title: 'Asset and private wealth management: PAT +46% in Q1FY27, now 55% of operating profit; young funds still to reach most distributors',
  blocks: [
    { p: `Asset management (mutual funds, PMS, AIFs and MO Alternates) earned PAT of ₹245 cr in Q1FY27 (+73% YoY) on AUM of ₹2.12 lakh crore (+31%); private wealth ₹90 cr (Q1FY27 deck). AMC AUM was ₹1.90 lakh crore (+26%); SIP inflows ₹${n0(Q1.sipInflows)} cr in the quarter (+16%), an annualised run-rate of ~₹16,000 cr. MO Alternates' AUM rose 99% and its first private credit fund raised ₹${n0(Q1.privateCreditRaise)} cr at a second close. Private wealth AUM rose 37% to ₹2.4 lakh crore with ${Q1.pwmRms} relationship managers (+26%), net flows ₹${n0(Q1.pwmNetFlows)} cr (+37%) and ARR revenue ₹${Q1.pwmArrRevenue} cr (+42%); its PAT rose only 2% on lower transaction-based revenue.` },
    { pair: [
      { type: 'column', title: 'Asset & PWM PAT by quarter: ₹227 cr to ₹335 cr in five quarters', unit: 'Segment PAT (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Asset & PWM', values: SQ.map(q => q.apwm), fmt: 'num' }], labels: 'all', source: 'FY26 and Q1FY27 decks (segment PAT)' },
      { type: 'column', title: 'Our forecast: +24%, +20%, +19%', unit: 'Asset & PWM PAT (₹ crore); FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Asset & PWM', values: [SA.at(-2).apwm, SA.at(-1).apwm, ...Bx.apwm], fmt: 'num' }], labels: 'all', source: 'Company decks; GAM estimates' },
    ] },
    { callout: '**The catch: track records.** Significant flows come only from funds with a three-year record, and many MOFSL funds are younger: only 6 funds are past three years (categories with 44% of industry AUM); 2 more cross by Mar-2027 (the small-cap and large-cap funds, Dec-26/Jan-27) and 8 more by Mar-2028, lifting that to 75% (Q1FY27 call). Performance is concentrated in growth and mid/small-cap styles (our reading), so a style reversal hits flows. Alternates net flows were negative in Q1: management said gross inflows were strong but redemptions on a ₹35,000 cr+ book outweighed them.' },
  ],
};

const wmcm = {
  id: 'wmcm', nav: 'Broking & capital markets', kicker: 'Segments 2-3', title: 'Wealth management and capital markets: the old core, now ~40% of operating PAT and shrinking in share',
  blocks: [
    { p: `**Wealth Management** (retail broking, distribution, margin funding and loans against shares) earned ₹${SQ.at(-1).wm} cr in Q1FY27 (−7% YoY; Q1FY26 had ₹72 cr of lumpy secondary-transaction revenue, without which PAT would have grown 35%, per the deck). ARR revenue rose 26% to ₹${Q1.wmArrRevenue} cr, the distribution book 29% to ₹${n0(Q1.distributionAum)} cr and the loan book 33% to ₹${n0(Q1.wmLoanBook)} cr; the group's MTF book grew 55% to ~₹${n0(Q1.mtfBook)} cr. Brokerage revenue rose 6%; ADTO market share (incl. commodity) was ${Q1.adtoShare}%. **Capital Markets** (institutional equities and investment banking) earned ₹${SQ.at(-1).cm} cr (−25% YoY) as fees moved with deal timing; fee income rose 48% QoQ and it ranked #2 on the QIP and IPO league tables in Q1FY27.` },
    { pair: [
      { type: 'column', title: 'Wealth management PAT: flat for five quarters', unit: 'Segment PAT (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Wealth management', values: SQ.map(q => q.wm), fmt: 'num' }, { name: 'Capital markets', values: SQ.map(q => q.cm), fmt: 'num' }], labels: 'all', source: 'FY26 and Q1FY27 decks (segment PAT)' },
      { type: 'column', title: 'Our forecast: a modest recovery', unit: 'Segment PAT (₹ crore); FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Wealth management', values: [SA.at(-2).wm, SA.at(-1).wm, ...Bx.wm], fmt: 'num' }, { name: 'Capital markets', values: [SA.at(-2).cmNew, SA.at(-1).cmNew, ...Bx.cm], fmt: 'num' }], labels: 'all', source: 'Company decks; GAM estimates' },
    ] },
    { callout: '**Our view.** Broking is cyclical and regulated: SEBI\'s F&O rules, true-to-label exchange charges and the STT increase cap revenue per trade, and discount brokers set prices. MOFSL\'s defence is advice-led broking for affluent clients, margin funding (a growing interest stream) and distribution. We forecast Wealth Management at ₹' + Bx.wm.join(' / ') + ' cr (FY27-29E) and Capital Markets at ₹' + Bx.cm.join(' / ') + ' cr: below FY26 in FY27E, then ~10-12% a year.' },
  ],
};

const hfc = {
  id: 'hfc', nav: 'Housing finance', kicker: 'Segment 4', title: 'Housing finance: a ₹6,200 cr affordable lender with clean books and an 8% ROE; valued on book, as the street does',
  blocks: [
    { p: `Motilal Oswal Home Finance (MOHFL) lends to low- and middle-income home buyers. AUM rose 23% to ₹${n0(Q1.hfcAum)} cr at Jun-2026 and disbursements 64% to ₹${Q1.hfcDisb} cr in Q1FY27. Gross NPA ${Q1.hfcGnpa}%, net ${Q1.hfcNnpa}%; capital adequacy ${Q1.hfcCrar}%. Q1FY27 ROA 2.0% and ROE ${Q1.hfcRoe}% (6.6% a year earlier): NII ${Q1.hfcNim}%, opex 4.5% and credit cost 1.0% of average assets, leverage 3.9x (deck ROE tree). PAT was ₹32 cr in Q1FY27 (+36%) and ₹159 cr in FY26 (₹93 cr in FY22). Management expects strong growth over the next two to three years without new capital, and the CRISIL upgrade (group to AA+) to cut borrowing costs by 15-20 bps.` },
    { exhibit: { type: 'table', title: 'Housing finance in numbers', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['PAT (₹ cr)', ...SA.slice(2).map(a => n0(a.hfcPat)), '32'],
      ['Allocated net worth (₹ cr)', ...SA.slice(2).map(a => n0(a.hfcNw) + (a.fy === 'FY23' ? '*' : '')), n0(Q1.segNw.hfc)],
      ['ROE on average allocated net worth (ours)', ...SA.slice(2).map((a, i) => n1(a.hfcPat / ((a.hfcNw + SA[i + 1].hfcNw) / 2) * 100) + '%'), `${Q1.hfcRoe}% (co.)`],
    ], source: 'Company decks (FY24, FY25, FY26, Q1FY27). * = our roll-back (FY24 net worth less FY24 PAT); ROE is our arithmetic except Q1FY27 (company, annualised)' } },
    { callout: `**How we value it.** The street values the lending arm on book (ICICI Securities 1.2x); we use the same ${X.HFC_PB}x on Sep-28E book of ₹${n0(X.hfcBookSep)} cr (₹${n0(X.hfcVal)} cr, ~₹${n0(X.hfcVal / X.sh)} a share, ~${Math.round(X.hfcVal / X.SOTP.parts.reduce((t, p) => t + p.adj.base, 0) * 100)}% of our sum of the parts). With an 8-10% ROE against a ~13-14% cost of equity, a justified P/B is well below 1x (sensitivity row at 0.6x: −₹${n0(0.6 * X.hfcBookSep / X.sh)} a share).` },
  ],
};

const treasury = {
  id: 'treasury', nav: 'The treasury book', kicker: 'Engine 2', title: 'The treasury book: ₹10,482 cr at market, ~18% of the market value; it makes reported profit swing by ±₹1,000 cr a quarter',
  blocks: [
    { p: `The book holds the group's own investments, mostly in its mutual funds, AIFs, private-equity and real-estate funds (sponsor commitments above the regulatory minimum), plus some unlisted shares. At Jun-2026 it was ₹${n0(Q1.treasuryBook)} cr at market against a cost of ₹${n0(Q1.treasuryCost)} cr. The company allocates ₹${n0(Q1.capitalAllocatedToOps)} cr of it (net of taxes) as capital backing the operating businesses, leaving a treasury net worth of ₹${n0(Q1.treasuryNw)} cr (Q1FY27 deck); the book also serves as collateral for group borrowing. Its profit (incl. OCI) was ₹1,093 cr in FY24, ₹465 cr in FY25, −₹317 cr in FY26 (Q4FY26 −₹1,054 cr) and ₹904 cr in Q1FY27. The company reports a 41% CAGR in the book since inception, helped by reinvested operating profit.` },
    { pair: [
      { type: 'column', title: 'Treasury PAT (incl. OCI): ±₹1,000 cr swings', unit: '₹ crore, by quarter', x: SQ.filter(q => q.treasuryPat != null).map(q => q.q), series: [{ name: 'Treasury PAT', values: SQ.filter(q => q.treasuryPat != null).map(q => q.treasuryPat), fmt: 'num' }], labels: 'all', source: 'FY26 and Q1FY27 decks (Q2FY26 not collected)' },
      { type: 'line', title: 'The treasury book as a share of market value', unit: 'Treasury book ÷ market value (%), weekly', x: X.all.map(x => x.d), series: [{ name: 'Share', values: X.all.map(x => Math.round(x.trShare * 10) / 10), fmt: 'pct', thin: true }], labels: 'last', yearTicks: true, source: 'Company decks (March books, Jun-26 from 23-Jul-2026); Screener.in prices; GAM arithmetic' },
    ] },
    { callout: `**How we treat it.** Gains cannot be forecast, so after Q1FY27's actual ₹${n0(B.treasury.q1Pat)} cr (P&L) we assume ${B.treasury.postTaxReturnPct}% a year after tax and funding cost on the book, well below the 41% book CAGR the company reports since inception (which includes reinvested profit): ₹${BU.trPat.map(n0).join(' / ')} cr (FY27-29E). In the valuation we take the book at 1.0x (as ICICI Securities), grown to the 30-Sep-2027 target date at the same 8%: ₹${n0(X.trBookTarget)} cr, ~₹${n0(X.trBookTarget / X.sh)} a share. Taking it at the company's treasury net worth instead (₹${n0(Q1.treasuryNw)} cr) would cut the target by ~₹${n0((X.trBookTarget - Q1.treasuryNw) / X.sh)} a share; that is the main way to read the book more harshly.` },
  ],
};

const bridgeCh = {
  id: 'bridge', nav: 'Two profits', kicker: 'Reconciliation', title: 'From operating PAT to reported profit, and how we forecast both',
  blocks: [
    { p: `We forecast on the company's basis (segment operating PAT + treasury profit) and convert to Screener's lines: operating PBT = operating PAT ÷ (1 − ${B.opTaxPct}% tax); treasury PBT at ~${B.treasury.taxPct}% tax; EBITDA = total PBT + finance cost + depreciation − Screener other income; revenue = EBITDA + expenses (${B.expenseToNetRev} × net revenue, the Q1FY27 ratio of Screener expenses to deck net revenue). The model's profit is checked against this build every time the report is built (within ₹2 cr).` },
    { exhibit: { type: 'table', title: 'Operating build to reported profit (₹ crore)', head: ['', 'FY26', ...YRS], rows: [
      ['Asset & private wealth', n0(SA.at(-1).apwm), ...Bx.apwm.map(n0)], ['Wealth management', n0(SA.at(-1).wm), ...Bx.wm.map(n0)], ['Capital markets', n0(SA.at(-1).cmNew), ...Bx.cm.map(n0)],
      ['Housing finance', n0(SA.at(-1).hfcPat), ...Bx.hfc.map(n0)], ['Inter-company adjustments', '−29', ...Bx.interco.map(v => `−${-v}`)],
      { hl: true, cells: ['**= Operating PAT**', `**${n0(SA.at(-1).opPat)}**`, ...BU.opPat.map(v => `**${n0(v)}**`)] },
      ['+ treasury profit (P&L; FY26 excl. OCI)', n0(A.pat[b] - SA.at(-1).opPat), ...BU.trPat.map(n0)],
      { hl: true, cells: ['**= Reported net profit (model)**', `**${n0(A.pat[b])}**`, ...F.pat.map(v => `**${n0(v)}**`)] },
      ['Profit before tax (model)', n0(A.pbt[b]), ...F.pbt.map(n0)], ['Finance cost', n0(A.interest[b]), ...F.interest.map(n0)], ['Revenue, Screener basis (model)', n0(A.sales[b]), ...F.sales.map(n0)],
    ], source: 'Company decks; Screener.in; GAM estimates (assumptions.json build). FY26 treasury profit in the P&L = reported less operating PAT (the deck\'s −₹317 cr includes OCI)' } },
    { callout: `**Why Screener's revenue jumps in FY27E (+{{F.salesGrowth.0|pct}}).** FY26 revenue (₹${n0(A.sales[b])} cr) was held down by treasury marks, and Screener books large MTM losses in expenses; FY27E includes Q1's ₹1,105 cr of fair-value gains and our normal return after that. Read the segment PAT, not Screener's revenue or margin, as the operating forecast.` },
  ],
};

module.exports = { apwm, wmcm, hfc, treasury, bridge: bridgeCh };
