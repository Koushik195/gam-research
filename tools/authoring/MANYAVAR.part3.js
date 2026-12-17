// Vedant Fashions report, part 3: the store network and its productivity, the franchise model and cost structure (and what
// it does to the accounts), and the moat scorecard.
const X = require('./MANYAVAR.ctx');
const { C, D, F, BL, n0, n1, FY26, Q1, sa } = X;
const B = C.business, G = C.guidance, SH = B.storeHistory, CS = B.customerSales, NW = B.network;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const csPerSqft = SH.fy.map((y, i) => i ? CS.cr[i] * 1e7 / ((SH.areaMnSqft[i] + SH.areaMnSqft[i - 1]) / 2 * 1e6) : null); // our calculation

const network = {
  id: 'network', nav: 'Stores & productivity', kicker: 'Where growth comes from', title: 'More space, flat sales: store area grew 22% FY23-26, customer sales 8%',
  blocks: [
    { exhibit: { type: 'table', title: 'The network and its productivity', head: ['', ...SH.fy, 'Jun-26'], rows: [
      ['Stores (EBO + SIS + international)', ...SH.stores.map(String), String(NW['Jun-26'].total)],
      ['Retail area (mn sq ft)', ...SH.areaMnSqft.map(v => v.toFixed(2)), '1.77'],
      ['Customer sales (₹ cr, at retail prices)', ...CS.cr.map(n0), `${n0(Q1.customerSales)} (Q1)`],
      ['Revenue per sq ft (₹, MOSL)', ...SH.revPerSqft.map(n0), '–'],
      ['Customer sales per average sq ft (₹, our calculation)', ...csPerSqft.map(v => v ? n0(v) : '–'), '–'],
      ['Same-store sales growth', '–', '–', '–', '–', `${sa('FY26').sssgPct}%`, `${Q1.sssgPct}% (Q1)`],
    ], source: 'MOSL 1QFY27 update (27-Jul-2026, Exhibit 3, from company data); Q1FY27 and Q4FY26 presentations; GAM calculation (customer sales ÷ average of opening and closing area)' } },
    { p: rs(`**Network plans.** ${G.network} Vedant closed a net ${SH.stores[4] - NW['Jun-26'].total} stores and ~${Math.abs(Math.round(NW['Jun-26'].netRolloutSqftK))}k sq ft in Q1FY27 (MOSL: shifts to better locations, larger stores in nearby cities and poor early site choices; competition "not a prominent reason"). We model customer sales +${BL.customerSalesGrowth.join('% / +')}% in FY27-29E, i.e. SSSG of ~3-5% plus 2-3% net area growth from FY28.`) },
    { p: rs(`**Channels beyond the EBO.** ${G.channels} These are still small; we do not model them separately.`) },
    { callout: `**Our view:** customer sales per sq ft (~₹${n0(csPerSqft[4])} in FY26 on our calculation) are still above the ₹7,000-10,500 a franchisee needs to break even, but the cushion has narrowed since FY23 (~₹${n0(csPerSqft[1])}). In our reading, that is why management closed stores before opening new ones. Growth from here has to come from same-store sales first; space growth follows only if SSSG holds.` },
  ],
};

const pct = v => n1(v / FY26.revenue * 100) + '%';
const model = {
  id: 'model', nav: 'Franchise model & costs', kicker: 'Cost structure', title: `How Vedant makes a ${n1(sa('FY26').marginPct)}% EBITDA margin: franchisees carry the stores; Vedant carries the brand and the stock risk`,
  blocks: [
    { p: rs(`${B.franchiseEconomics} Franchisees can return unsold goods, so Vedant books revenue on delivery, net of GST, the franchisee's commission (~29.5% of sales where the franchisee owns the store, ~18% where Vedant holds the lease) and expected returns. Unsold stock comes back; Vedant re-routes it to other stores (auto-replenishment) and reports ~95% full-price sell-through and ~3% dead stock (MOSL, citing management). It never runs end-of-season sales.`) },
    { exhibit: { type: 'table', title: 'FY26 cost structure (₹ crore; % of revenue)', head: ['Cost', 'FY26', '% of revenue', 'Note'], wide: [3], rows: [
      ['Revenue', n1(FY26.revenue), '100%', `${n1(FY26.revenue / C.business.customerSales.cr[4] * 100)}% of customer sales of ₹${n0(C.business.customerSales.cr[4])} cr`],
      ['Materials (cost of goods)', n0(FY26.cogs), pct(FY26.cogs), `Gross margin ${FY26.grossMarginPct}% (FY25 ${C.fy25.grossMarginPct}%); Q1FY27 ${Q1.grossMarginPct}%`],
      ['Employee cost', n1(FY26.employee), pct(FY26.employee), `FY25 ₹${n1(C.fy25.employee)} cr; design, sourcing and head office`],
      ['Advertising', n1(FY26.advertising), pct(FY26.advertising), `FY25 ₹${n1(FY26.advertisingFY25)} cr; "Made for Each Other" campaign`],
      ['Commission, freight, CSR', n1(FY26.commission + FY26.freight + FY26.csr), pct(FY26.commission + FY26.freight + FY26.csr), 'Commission ₹14.7 cr, freight ₹14.3 cr, CSR ₹10.5 cr (AR FY26 note 38)'],
      ['Other expenses (rest)', n1(FY26.otherExpenses - FY26.advertising - FY26.commission - FY26.freight - FY26.csr), pct(FY26.otherExpenses - FY26.advertising - FY26.commission - FY26.freight - FY26.csr), 'Job-work, short-term rent, power, IT, travel and other'],
      { hl: true, cells: ['**EBITDA (Screener basis, used in the model)**', `**${n0(FY26.ebitdaScreener)}**`, `**${pct(FY26.ebitdaScreener)}**`, `Company EBITDA ₹${n1(FY26.ebitdaCo)} cr (${FY26.ebitdaCoMarginPct}%) adds back non-treasury other income`] },
      ['Depreciation (mostly leased stores)', n1(FY26.dep), pct(FY26.dep), 'Right-of-use assets ₹422 cr at Mar-26'],
      ['Finance cost', n1(FY26.financeCost), pct(FY26.financeCost), `Lease interest ₹${n1(FY26.leaseInterest)} cr + notional interest on franchisee deposits ₹${n1(FY26.depositInterest)} cr; no bank debt`],
      ['Other income', n1(FY26.otherIncome), pct(FY26.otherIncome), `Treasury ₹${n1(C.otherIncomeFY26.treasury)} cr; deposit unwinding ₹${n1(C.otherIncomeFY26.unwinding)} cr`],
      { hl: true, cells: ['**Profit before tax**', `**${n1(FY26.pbt)}**`, `**${pct(FY26.pbt)}**`, `PAT ₹${n1(FY26.pat)} cr; EPS ₹${FY26.eps}`] },
    ], source: 'AR FY26 standalone P&L and notes 30-38; Screener.in; Q4FY26 presentation' } },
    { callout: `**So what:** the franchise model explains both the margin and the risks. Vedant spends almost nothing on stores (capex ₹${n1(C.cashflow.FY26.capex)} cr in FY26), but it carries the stock until the customer buys, so receivables from franchisees (₹${n0(C.balanceMar26.receivables)} cr, ~${Math.round(C.balanceMar26.receivables / FY26.revenue * 365)} days of revenue) and the refund liability for expected returns (₹${n1(C.balanceMar26.refundLiabilities)} cr) are the numbers to watch. Gross margin is set by pricing and GST; EBITDA margin then moves mainly with advertising and operating leverage on a largely fixed cost base.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: a strong brand and an exceptional model, but pricing power and share are slipping',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, rs(r.evidence), `**${r.verdict}**`]), source: 'AR FY26; company presentations and calls; MOSL (27-Jul-2026, 16-Apr-2026); CRISIL (as quoted in the IPO prospectus); GAM Research' } },
    { callout: '**Verdict: narrowing.** Manyavar\'s brand and the franchise model give it returns no listed apparel company matches, and the business is still highly cash-generative. But three years of flat sales per store, a GST rise it could not pass on and the store closures of Q1FY27 say the moat protects margins better than it protects growth. A return to mid-single-digit SSSG through FY27 would be the first sign that share is no longer leaking.' },
  ],
};

module.exports = { network, model, moat };
