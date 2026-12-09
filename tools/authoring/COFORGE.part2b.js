// COFORGE report, part 2b: the deals (Cigniti and Encora, with the evidence for the valuation window), people, moat.
const X = require('./COFORGE.ctx2');
const { C, D, Q1, FY26, ENCO, CIGN, n0, n1, rup, eps, usd, EPS27SA, F, A, b } = X;
const encShareRev = usd[0].enc / usd[0].tot * 100, encAnnRev = 157 * 4 / (usd[0].org / 4 * 4 + 157 * 4) * 100;
const sharesPre = 33.58 + 1.27, encShares = ENCO.sharesIssued / 1e7;

const deals = {
  id: 'deals', nav: 'Cigniti & Encora', kicker: 'Acquisitions', title: 'Two deals in two years: Cigniti was a bolt-on; Encora is a quarter of the company, paid in shares and debt',
  blocks: [
    { p: `**Cigniti (2024-26).** Coforge bought 54% of Cigniti Technologies (software testing, ~US$${CIGN.revenueUsdM} m revenue) in May-2024 through a share purchase and open offer (₹1,042 cr paid in FY25), consolidated it from the Sep-2024 quarter, and merged it in under a 1:1 share swap (NCLT order 29-Apr-2026, appointed date 1-Apr-2025, ~1.27 cr shares). The merger removed the minority interest (₹${FY26.minorityCr} cr in FY26) and released a ₹${FY26.dtlReleaseCr} cr deferred-tax liability in Q4FY26, which flattered FY26 tax.` },
    { p: `**Encora (2025-26).** Agreed on 26-Dec-2025 at an enterprise value of US$${ENCO.evUsdBn} bn: ${n0(ENCO.sharesIssued)} Coforge shares at ₹${ENCO.issuePrice} (8.5% above the ₹${n0(ENCO.priceAtSigning)} price at signing) to Advent-linked holders, plus refinancing of Encora's debt. Coforge dropped the planned US$550 m QIP and borrowed US$${ENCO.loanUsdM} m for three years at ${ENCO.loanRatePct}% fixed. The deal closed on 23-Apr-2026; at the ₹${ENCO.fairValueAtClose} closing-date price the consideration was US$${n0(ENCO.considerationUsdM)} m, with US$${ENCO.customerRelUsdM} m of customer relationships (amortised over ${ENCO.amortYears} years, ~₹380 cr a year) and US$${n0(ENCO.goodwillUsdM)} m of goodwill. Encora brings ~US$${ENCO.fy26RevenueUsdM} m of revenue at a ~${ENCO.fy26EbitdaPct}% EBITDA margin, ~${n0(ENCO.staff)} engineers (a third in Latin America) and hi-tech and healthcare clients.` },
    { exhibit: { type: 'table', title: 'How big were the deals? (evidence for the valuation window)', head: ['Test', 'Cigniti', 'Encora', 'Read-across'], wide: [1, 2, 3], rows: [
      ['Share of revenue', `~US$219 m vs Coforge FY25 US$1,445 m: ~12% of FY26 revenue (full year)`, `${n1(encShareRev)}% of our FY27E revenue (11 months); ~${Math.round(encAnnRev)}% annualised; management pro forma US$690 m of US$2,826 m (24%)`, 'Encora is the bigger change'],
      ['Share of profit', 'Minorities ₹189 cr in FY26 (11% of profit before minorities), mostly Cigniti\'s 46%', 'Management pro forma FY27: US$79 m of US$283 m PAT (28%)', 'Both add profit roughly in line with their revenue'],
      ['Shares issued', `~1.27 cr (+3.8% on 33.58 cr), in exchange for removing minorities`, `${n1(encShares)} cr (+${n1(encShares / sharesPre * 100)}% on ~34.9 cr; ~21% of the post-deal count)`, 'Dilution is real but paid for with earnings'],
      ['EPS effect', 'Roughly neutral: minority profit replaced by new shares', `Accretive per management (FY27). On its pro forma, Coforge alone would earn ~₹${n1(EPS27SA)} in FY27 vs our ₹${n1(eps[0])} with Encora`, 'Per-share earnings base not broken'],
      ['Balance sheet', 'Open offer ₹1,042 cr, funded by a QIP (Oct-2024)', `US$550 m debt; goodwill ₹12,089 cr vs pre-deal net worth ₹${n0(A.netWorth[b])} cr`, 'Encora turns Coforge from net cash to net debt'],
      ['Minorities left', 'None after the merger (NCI ₹143 cr at Mar-26)', '100% acquired; none', 'No minority distortion in the EPS history'],
    ], source: 'Coforge fact sheets, Encora presentation (Dec-2025), AR FY26; GAM Research' } },
    { callout: `**What this means for the valuation:** does Cigniti break the P/E history? No: it was ~12% of revenue, cost 3.8% more shares and removed a minority that took a similar slice of profit. Encora is the deal that changes the company (a quarter of revenue, a fifth of the shares, the first net debt in years), but on management's own numbers it adds to EPS rather than resetting it. We therefore keep the house five-year window and show since-Cigniti and since-Encora windows, each with the peers' move over the same window, as sensitivity rows (valuation chapter). Both give a lower multiple than the base.` },
  ],
};

const people = {
  id: 'people', nav: 'People & pay', kicker: 'Management', title: 'Sudhir Singh has run Coforge since 2017; his pay rose 54% to ₹56 cr in FY26, ~279x the median employee',
  blocks: [
    { exhibit: { type: 'table', title: 'Who runs Coforge (Sep-2026)', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(m => [m.name, m.role, rup(m.note)]), source: 'AR FY26; company announcements (Sep-2026)' } },
    { p: 'Sudhir Singh took over as CEO in 2017 under Baring and has delivered a 9-year revenue CAGR of ~22% and EBIT CAGR of ~25% (callQ1FY27). He is the reason the stock carries a premium; he is also the single point of dependence. His FY26 remuneration of ₹55.8 cr (+54.5%, much of it stock-linked) is high for a ~US$2 bn company, and the Sep-2026 board dispute was about the process the NRC used to evaluate the board, including the chairman himself (governance chapter).' },
    { callout: '**Our read:** execution has been first-rate; the risk is key-person and board stability, not competence. With no promoter, the board is the only check on management, and two of its senior independents left in a week.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'A real edge in domains and deal-winning; weaker on scale, cost and, since September, governance',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (Coforge filings and calls; Screener peer data, Sep-2026)' },
    { callout: '**Honest verdict:** Coforge wins because it is focused and hungry: deep travel, insurance and banking domain teams, a willingness to take on large fixed-price modernisation programmes and a deal engine that has produced 20+ large deals a year. That is a good business, not a moat that protects margins if AI shrinks the work. Encora adds hi-tech clients and Latin American delivery but also integration risk and a large shareholder with board seats.' },
  ],
};

module.exports = { deals, people, moat };
