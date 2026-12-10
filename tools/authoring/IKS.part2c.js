// IKS report, part 2c: the TruBridge deal (what IKS bought, price, financing, the revenue reset, synergy path, our model of it)
// with the Aquity precedent (integration, earn-outs, debt, margins); people and moat. Shared inputs in IKS.ctx.js.
const X = require('./IKS.ctx');
const { C, TB, F, A, b, n0, n1, n2, ASJ, BUILD, INT, daTarget, grossDebt } = X;
const CY = TB.cy25, SA = ASJ.standalone.eps;
const tbD = [18.8 * 95.8 / 10, 26 * 96.9 / 10, 26.5 * 98.35 / 10], legInt = [10.1 + 0.75 * 10, 11, 11];
const tbRows = BUILD.map((r, i) => { const int = F.interest[i] - legInt[i], pbt = r.tbEb - tbD[i] - int, pat = pbt * (1 - ASJ.taxRate[i] / 100); return { y: r.y, rev: r.tbInr, eb: r.tbEb, d: tbD[i], int, pbt, pat, eps: pat / F.shares }; });

const deal = {
  id: 'trubridge', nav: 'TruBridge & Aquity', kicker: 'Acquisitions', title: `TruBridge: a cheap, slow, hospital-software business bought with debt, to be fixed the Aquity way`,
  blocks: [
    { p: `**What IKS bought.** TruBridge (formerly CPSI, Nasdaq: TBRG until 9-Jul-2026) sells electronic health records and revenue-cycle services to ~700 community and rural US hospitals. CY25 revenue was US$${CY.revenueUsdM} m: US$${CY.financialHealthUsdM} m (64%) from "Financial Health" (revenue-cycle outsourcing, IKS's home ground) and ~US$${CY.ehrUsdM} m from EHR software; 94% recurring. Adjusted EBITDA was US$${CY.adjEbitdaUsdM} m, but reported EBITDA only US$${CY.reportedEbitdaUsdM} m and GAAP net income US$${CY.netIncomeUsdM} m; it restated its 2023-24 accounts (revenue timing, contract costs, capitalised software). IKS paid US$${TB.pricePerShare} a share in cash: an enterprise value of ~US$${TB.evUsdM} m (~₹5,300 cr), about ${n1(TB.evUsdM / CY.adjEbitdaUsdM)}x adjusted EBITDA and ${n1(TB.evUsdM / CY.revenueUsdM)}x revenue — against ~${n0(X.OWN.evEbitda)}x trailing EBITDA for IKS's own shares. The deal closed on 10-Jul-2026, financed with "a little under US$600 m" of five-year term debt at SOFR + 275 bp (stepping down to + 175 bp), leaving leverage a little over 3x.` },
    { p: `**The reset.** On the Q1 call (6-Aug-2026), a month after closing, management said TruBridge's steady-state revenue is ~US$300 m a year (~US$75 m a quarter), not the ~US$340 m it was running at: it is recognising revenue more conservatively (US$2-3 m a quarter), exiting two loss-making lines (small IT management services and an "early-out" collections business, up to US$8 m a quarter) and giving some customers discounts (US$2-3 m a quarter). EBITDA stays at ~US$68 m (~₹650 cr), so the margin on the smaller base is ~22-23%. It is the right kind of reset — cutting unprofitable revenue — but it also shows how little of TruBridge's top line is growth.` },
    { p: `**The plan.** Repeat Aquity: cut G&A first, move work to IKS's India delivery and automation, then cross-sell IKS's coding and revenue-cycle services into TruBridge's hospitals (management sizes the revenue-cycle opportunity in its own base at ~US$660 m vs ~US$220 m today). Targets: combined margin back to the early-to-mid 30s "in the next couple of years", synergies fully in within 2.5-3 years, FY30 EBITDA of ₹3,000 cr+, net debt back to ~₹300 cr and no dilution beyond ESOPs. Management says the deal is "absolutely" EPS-accretive in FY27 (~US$5 m of PAT in year one before synergies).` },
    { exhibit: { type: 'table', title: 'What TruBridge adds in our model (₹ crore)', head: ['', ...BUILD.map(r => r.y)], rows: [
      ['TruBridge revenue (US$ m)', ...BUILD.map(r => n0(r.tbUsd))], ['TruBridge revenue', ...tbRows.map(r => n0(r.rev))], ['TruBridge EBITDA', ...tbRows.map(r => n0(r.eb))], ['EBITDA margin', ...ASJ.usdBuild.truBridgeMarginPct.map(v => `${n1(v)}%`)],
      ['TruBridge D&A incl. purchase-price amortisation (~US$26 m a year)', ...tbRows.map(r => n0(r.d))], ['Interest on the acquisition debt (incl. fees)', ...tbRows.map(r => n0(r.int))],
      ['Profit before tax', ...tbRows.map(r => n0(r.pbt))], { hl: true, cells: ['**EPS contribution (₹)**', ...tbRows.map(r => `**${n1(r.eps)}**`)] },
      ['Group EPS (₹): consolidated vs IKS standalone', `${n2(F.eps[0])} vs ${n1(SA.FY27E)}`, `${n2(F.eps[1])} vs ${n1(SA.FY28E)}`, `${n2(F.eps[2])}`],
      ['Gross borrowings at year-end (excl. leases)', ...grossDebt.map(n0)],
    ], source: 'GAM estimates. FY27E covers 10-Jul-2026 to Mar-2027; its group EPS includes ~₹2.8 of engine D&A timing (see forecasts) and ₹40 cr of acquisition costs; standalone EPS excludes TruBridge, its debt and the acquisition costs.' } },
    { exhibit: { type: 'table', title: 'Aquity (2023) vs TruBridge (2026)', head: ['', 'Aquity', 'TruBridge'], wide: [1, 2], rows: [
      ['Closed', C.aquity.closed, '10-Jul-2026'],
      ['Price', `₹${n0(A.acquisitions[X.ai('FY24')])} cr (FY24 cash flow), plus 7.6 lakh IKS shares to Aquity managers`, `EV ~US$${TB.evUsdM} m (~₹5,300 cr), all cash`],
      ['What it does', 'Clinical documentation and coding for US physician groups', 'EHR software and revenue-cycle services for rural and community hospitals'],
      ['Margin at close', `Combined IKS margin ~${C.aquity.proFormaMarginAtClose}% pro forma`, 'TruBridge ~22-23%; combined 26-27% pro forma'],
      ['Margin after', 'IKS back to the early-to-mid 30s within ~4-5 quarters', 'Target: early-to-mid 30s in "a couple of years"; GAM 31.0% FY28E, 32.7% FY29E'],
      ['Debt', `Borrowings rose to ₹${n0(A.borrowings[X.ai('FY24')])} cr (Mar-24, incl. leases); net debt ₹563 cr at Mar-25, ₹252 cr at Mar-26`, '~US$595 m at close; GAM ~₹2,860 cr gross at Mar-29E'],
      ['Earn-out', `Contingent consideration partly reversed: ₹${n1(C.aquity.dapReversalFy25Cr)} cr credit to other income in FY25`, 'None disclosed'],
      ['Amortisation', `Aquity customer relationships ₹${n0(C.fy26.aquityCustomerAmortisationCr)} cr a year (FY26)`, 'Purchase-price allocation not public by 30-Sep-2026'],
    ], source: 'AR FY26, deal call (24-Apr-2026), Q1FY27 call, ICICI Direct (Aquity close and margins), GAM' } },
    { callout: '**Our view:** the price is low and the logic is sound — IKS gets a captive base of hospitals to sell its services into, at a third of its own multiple. But this is a harder fix than Aquity: hospitals are a new market for IKS, TruBridge\'s customers are financially weak and Medicaid-exposed, its accounts needed restating, and its revenue has already been cut by ~12% before IKS has done anything. We give management the margin path (25% in FY28E, 28% in FY29E, short of "mid-30s") but no revenue growth until FY29E. Debt is the price of being wrong: at ~3x leverage there is little room for a second surprise.' },
  ],
};

const people = {
  id: 'people', nav: 'People & moat', kicker: 'People and moat', title: 'A founder-led company with a clinical workforce; the moat is relationships and workflow depth, not technology alone',
  blocks: [
    { exhibit: { type: 'table', title: 'Leadership and people', head: ['', ''], wide: [1], rows: [
      ['Sachin K. Gupta, Founder and Global CEO', '26 years in the business; computer engineer (Pune University). Stepped off the listed company\'s board as Whole-time Director on 31-Jul-2025 and is a non-executive director; employed and paid by the US subsidiary (₹13.0 cr in FY26). Owns 10.23%.'],
      ['Nithya Balasubramanian, Whole-time Director and Group CFO', 'BITS Pilani, IIM Bangalore; previously McKinsey, Cipla and AllianceBernstein. The only executive on the board.'],
      ['Headcount', `${n0(C.profile.employees.jun26)} at Jun-26 (${n0(C.profile.employees.mar26)} at Mar-26; ${n0(C.profile.employees.jun25)} a year earlier);; TruBridge's staff come on top (combined headcount not disclosed by 30-Sep-2026)`],
      ['Mix (Jun-26)', `${n0(C.profile.employees.clinicalJun26)} clinically trained, ${C.profile.employees.techJun26} technology, ${C.profile.employees.salesJun26} sales and marketing; 43% women`],
      ['Attrition', 'Not disclosed (gap)'],
    ], source: 'AR FY26, Q1FY27 presentation' } },
    { p: '**What protects the business.** (1) Depth inside the client: IKS staff work inside each client\'s EHR and workflows across many tasks, so replacing IKS means replacing a dozen processes, not one vendor. The top ten clients have been with it ~5.8 years on average and the top five ~7.4 years. (2) Clinical skill: nurses, pharmacists and certified coders are harder to hire than generic BPM staff, in India and the US. (3) Its own platform and data, now aimed at AI. (4) Results: IKS cites recognition from KLAS and the American Medical Group Association and measurable outcomes (coding accuracy, denials, cash collected). What does not protect it: the individual tasks are done by many competitors, and AI lowers the cost of entry. The moat is real for IKS\'s large enterprise clients and thin for the long tail, which is consistent with the client count falling while the top ten grow.' },
  ],
};

module.exports = { deal, people, tbRows };
