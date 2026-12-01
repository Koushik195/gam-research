// Patanjali Foods report, part 4b: management & governance scorecard; our forecasts vs the street.
const X = require('./PATANJALI.ctx2');
const { n0, n1, C, D, F, SC, AS, YRS, SEGF, epsBase, sys, jef, sysImp, sysAtOurs, CONS } = X;
const G = C.governance;

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: AMBER-RED. Professional managers run the business; the promoter controls the board, the brand and the deal flow',
  blocks: [
    { p: `The business is run by CEO Sanjeev Asthana and CFO Kumar Rajesh; Ram Bharat (MD, paid ₹1) represents the promoter, Acharya Balkrishna (MD of Patanjali Ayurved) chairs the board and Swami Ramdev is a non-executive director. Independent directors: ${G.independent}. ${G.auditor}. The record since 2019 is mixed. On the plus side, the company met its public-float deadline (FPO, then a promoter OFS), pays rising dividends, discloses segment and business-line numbers and holds regular calls. Against that: every acquisition has been from the promoter; the brand is licensed from the promoter; a subsidiary paid a ₹20 cr advance to Patanjali Ayurved on 14-Jan-2026 without audit-committee approval (returned on 10-Feb-2026; a settlement application is pending with SEBI); the ₹600 cr YEIDA advance went to the promoter before the regulatory approval; SFIO (since 2018) and the Enforcement Directorate have sought information on pre-2019 Ruchi Soya transactions (the company says the insolvency code shields it); and the Ashav Advisory award could, if satisfied with new shares, dilute minorities by ~5%.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Related-party dealings', '₹2,600 cr of businesses and plants bought or contracted from Patanjali Ayurved since 2021 (₹150 cr still due); ₹488 cr of purchases and ₹123 cr of royalties in FY26', 'Red'],
      ['Controls', '₹20 cr subsidiary advance to Patanjali Ayurved without audit-committee approval (Jan-2026, repaid Feb-2026); SEBI settlement application pending', 'Red'],
      ['Promoter encumbrance', '38.1% of promoter shares under non-disposal undertakings (Jun-2026); pledges negligible', 'Amber'],
      ['Legacy investigations', 'SFIO (since 2018) and ED information requests on pre-2019 Ruchi Soya transactions; company relies on IBC s.32A', 'Amber'],
      ['Litigation overhang', 'Ashav Advisory award for ~5.6 cr post-bonus shares (Oct-2024), challenged; dividends on those shares deposited with the Delhi High Court', 'Amber'],
      ['Board', 'Five independent directors incl. a former Supreme Court judge (Gyan Sudha Misra); promoter chairs the board', 'Amber'],
      ['Audit and disclosure', 'Walker Chandiok & Co (FY26); unmodified opinion; segment, category and plantation data disclosed; quarterly calls', 'Green'],
      ['Shareholder returns', 'Dividend ₹5.00 for FY26 (₹3.33 for FY25, post-bonus); 2:1 bonus in 2025', 'Green'],
      ['Management pay', 'MD takes ₹1; ESOP 2023 for employees (₹89 cr cost in FY26)', 'Green'],
    ], source: 'AR FY26 (board, corporate governance, notes 36, 42-44, secretarial audit report); SHP Jun-2026' } },
    { callout: '**Our read:** the professional team has integrated three acquisitions and kept the edible-oil franchise intact; the risk is not incompetence but the alignment of a 68%-promoter group that also owns the brand and sells the company its businesses. We would want to see the YEIDA deal priced and approved transparently, the SEBI matter settled and a fixed, disclosed licence framework before paying an FMCG-style multiple.' },
  ],
};

const fy28Sys = sysImp.FY28E_eps, revSys = sysImp.FY28E_revenue;
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts vs the street: EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}, ~${Math.round((1 - F.eps[1] / fy28Sys) * 100)}% below what Systematix's growth rates imply for FY28E`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26 (actual)', 'FY27E', 'FY28E', 'FY29E', 'Driver'], wide: [5], rows: [
      ['Revenue', '{{A.sales.11|num}}', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', 'Edible oils +14/5/6%; FMCG +12/11/11%'],
      ['  Edible oils', n0(SEGF.eo.revenue[0] / (1 + AS.segments[0].growth[0] / 100)), n0(SEGF.eo.revenue[0]), n0(SEGF.eo.revenue[1]), n0(SEGF.eo.revenue[2]), 'Gross of inter-segment sales'],
      ['  FMCG', n0(SEGF.fmcg.revenue[0] / (1 + AS.segments[1].growth[0] / 100)), n0(SEGF.fmcg.revenue[0]), n0(SEGF.fmcg.revenue[1]), n0(SEGF.fmcg.revenue[2]), 'Line build: foods, biscuits, Nutrela, HPC'],
      ['EBITDA', '{{A.ebitda.11|num}}', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}', `Edible oils ${AS.segments[0].marginPct.join(' / ')}%; FMCG ${AS.segments[1].marginPct.map(n1).join(' / ')}%; unallocated ₹${AS.unallocated.join(' / ')} cr`],
      ['EBITDA margin', '{{A.ebitdaMargin.11|pct}}', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', ''],
      ['Net profit', `{{A.pat.11|num}} (1,162 before one-offs)`, '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}', 'Tax 25.5%; no tax credits'],
      { hl: true, cells: ['**EPS (₹)**', `**16.68 (${n1(epsBase[2026])} before one-offs)**`, '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**', `~${Math.round(X.epsCagrFwd)}% a year from FY26 before one-offs`] },
      ['Dividend per share (₹)', '5.00', '{{F.dps.0|n1}}', '{{F.dps.1|n1}}', '{{F.dps.2|n1}}', '40% payout'],
      ['Net debt (−) / cash', '−1,853', '{{F.treasury.0|num}}', '{{F.treasury.1|num}}', '{{F.treasury.2|num}}', 'Working capital 20% of sales'],
      ['ROE', '{{A.roe.11|pct}}', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}', ''],
    ], source: 'GAM Research; AR FY26' } },
    { exhibit: { type: 'table', title: 'Against the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'Systematix (implied)', 'Gap', 'Comment'], wide: [4], rows: [
      ['FY28E revenue (₹ cr)', '{{F.sales.1|num}}', n0(revSys), `${n1((F.sales[1] / revSys - 1) * 100)}%`, 'Systematix: FY25-28E revenue CAGR 10% on ₹33,758 cr; our edible-oil prices are higher after the Q1 inflation'],
      ['FY28E EPS (₹)', '{{F.eps.1|n1}}', n1(fy28Sys), `${n1((F.eps[1] / fy28Sys - 1) * 100)}%`, 'Systematix: FY25-28E EPS CAGR 17% on ₹11.97 and +170bp operating margin over FY26-28E; we see 4.8% in FY28E'],
      ['Dec-27E EPS (₹)', n1(F.eps[0] * 0.25 + F.eps[1] * 0.75), n1(sysImp.dec27Eps), `${n1(((F.eps[0] * 0.25 + F.eps[1] * 0.75) / sysImp.dec27Eps - 1) * 100)}%`, `Its ₹${sys.tp} target ÷ 36x; at 36x our Dec-27E EPS gives ~₹${n0(sysAtOurs)}`],
      ['Jefferies (₹560, Jun-2026)', '–', '–', '–', 'Forecasts not disclosed in the summaries we could read'],
    ], source: `Systematix initiation (18-Mar-2026, via Whalesbook / Business Standard summary): growth rates applied to FY25 actuals by us; ${CONS.note}` } },
    { callout: `**Why we are below the street:** Systematix wrote before the Q1FY27 FMCG margin collapse (6.5%) and the duty cut; it assumes ~170bp of margin expansion, which needs edible oils at the top of their band and foods back to ~10%. We assume FMCG recovers only to ~11% by FY29E and edible oils stay at 3.3-3.5%. Our bull case (EPS ₹${n1(SC.bull.eps[1])} in FY28E) is close to the street.` },
  ],
};

module.exports = { governance, forecasts };
