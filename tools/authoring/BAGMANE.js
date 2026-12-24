// Authoring source for the Bagmane Prime Office REIT initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + BAGMANE.partA2.js): chapters built on reported financials (the portfolio's combined accounts FY23-FY25 and
// a GAM pro-forma FY26, via BAGMANE.patch.js). Part B (BAGMANE.research.js + part2-6, shared BAGMANE.ctx.js) adds the research.
// Build order: node src/model.js BAGMANE -> node tools/authoring/BAGMANE.val.js -> node src/model.js BAGMANE ->
//              node tools/authoring/BAGMANE.js -> node src/model.js BAGMANE.   Usage: node tools/authoring/BAGMANE.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BAGMANE', 'research');
// As-of guard (Q2FY27 update, 3-Nov-2026): once the model moves past the initiation date the 30-Sep text stays frozen.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('BAGMANE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Final Offer Document (combined financial statements FY23-FY25, nine months to Dec-2025); FY26 = GAM pro-forma (nine months × 4/3); GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 9-11% a year with an 80%+ EBITDA margin; the profit line is not what unitholders are paid on',
  blocks: [
    { p: 'Bagmane REIT has no history of its own: the trust bought its six parks and four solar plants on 8-May-2026 and listed six days later. The history here is the **combined accounts of the same portfolio** as the sponsor ran it, audited for the offer document: revenue of ₹1,979 cr in FY23, ₹2,205 cr in FY24 and **₹2,371 cr in FY25**, and ₹1,943 cr in the nine months to December 2025. The full year to March 2026 was never published, so **FY26 in our tables is a pro-forma**: nine months × 4/3 (₹{{A.sales.3|num}} cr). Treat it as a run-rate, not an audited year.' },
    { p: 'Growth came from three places: rent escalations (15% every three years on most leases), re-leasing at higher rents (re-leasing spread about 15% since FY23), and new buildings filling up (Cosmos, Luxor, Rio). The EBITDA margin was 77-80% in FY23-FY25 and about 83% in the nine months to Dec-2025. The manager projects **₹3,008 cr of revenue and ₹2,545 cr of EBITDA in FY27**, and the first quarter ran at the projection: management estimates full-quarter revenue of ₹734 cr and NOI of ₹661 cr (+16% year on year).' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,979 cr to a ₹3,008 cr projection', unit: 'Revenue from operations (₹ crore); FY26 pro-forma; FY27E-29E GAM', x: 'fin.labels', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin above 80%', unit: 'EBITDA ÷ revenue (%)', x: 'fin.labels', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: SRC.co },
    ] },
    { p: 'Two things break the line from the old accounts to the REIT. **Finance cost falls**: the combined portfolio carried ₹3,764 cr of debt at Mar-2025 (₹3,017 cr at Dec-2025) and paid ₹394 cr of interest in FY25; the REIT used IPO money to cut debt to ₹2,300 cr at a 7.4% average cost, so interest drops to about ₹{{F.interest.0|num}} cr in FY27E. **Depreciation jumps**: the REIT carries the parks near their IPO value (about ₹36,000 cr), so the statutory charge was ₹187 cr in the first 54 days, about ₹1,260 cr a year against ₹169 cr in FY25. Accounting profit therefore falls to about ₹{{F.pat.0|num}} cr in FY27E, while cash available to unitholders rises.' },
    { exhibit: { type: 'table', title: 'From the old accounts to the REIT (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26 pro-forma', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', '{{A.sales.1|num}}', '{{A.sales.2|num}}', '{{A.sales.3|num}}', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA', '{{A.ebitda.1|num}}', '{{A.ebitda.2|num}}', '{{A.ebitda.3|num}}', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['Finance cost', '{{A.interest.1|num}}', '{{A.interest.2|num}}', '{{A.interest.3|num}}', '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'],
      ['Depreciation', '{{A.dep.1|num}}', '{{A.dep.2|num}}', '{{A.dep.3|num}}', '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Profit after tax', '{{A.pat.1|num}}', '{{A.pat.2|num}}', '{{A.pat.3|num}}', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**Distribution per unit (₹)**', '–', '–', '–', '**{{F.dps.0|n2}}**', '**{{F.dps.1|n2}}**', '**{{F.dps.2|n2}}**'] },
    ], source: 'FOD pp.313-316; GAM estimates. Per-unit history would be meaningless: the units did not exist before May-2026' } },
    { callout: '**Our view:** the parks are a steady, high-margin rent business; EBITDA grew 10% a year in FY23-FY25. For a REIT, look past accounting profit (cut by a large non-cash depreciation charge) to distributable cash, which is EBITDA less interest, tax and the small capex not funded by debt. That is what we forecast and value.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Distributions', kicker: 'Cash to unitholders', title: 'Distributions: ₹1.50 for the first quarter, ₹6.16 projected for FY27, rising about 5% a year; all new building is funded with debt',
  blocks: [
    { p: 'A REIT must pay out at least 90% of its **net distributable cash flow (NDCF)**: cash from operations less interest, tax and debt repayments not refinanced. The manager\'s projections, examined by the auditor, assume 100%. In FY27 projected cash from operations of ₹2,248 cr becomes NDCF of **₹2,096 cr, or ₹6.16 a unit** on 340 crore units, after ₹160 cr of interest and small items. Construction capex (₹1,330 cr in FY27, ₹1,161 cr in FY28, ₹831 cr in FY29) is funded with new debt, so it does not cut distributions; it raises interest later.' },
    { p: 'The first distribution was **₹1.50 a unit (₹510 cr)** for the June quarter, declared on 11-Aug-2026, although the REIT owned the assets only from 8-May. 92% of it is dividend, which is tax-free in unitholders\' hands under the current rules; 8% is interest. Annualised, ₹6.00 is a 5.5% yield on the ₹{{P.last|n2}} close of 30-Sep-2026. Management says it will deliver the FY27 projection and that a recent tax change would come on top (not yet quantified).' },
    { exhibit: { type: 'table', title: 'From cash from operations to distribution (manager\'s projection and GAM, ₹ crore)', head: ['', 'FY27', 'FY28', 'FY29', 'FY30'], rows: [
      ['Cash from operating activities (projection)', '2,248', '2,404', '2,670', '2,923'],
      ['Construction capex', '(1,330)', '(1,161)', '(831)', '(271)'], ['Funded by new debt', '1,330', '1,161', '831', '271'],
      ['Interest (REIT and SPV debt)', '(160)', '(227)', '(332)', '(400)'], ['Interest income, minorities (Rio 7%)', '8', '9', '10', '11'],
      { hl: true, cells: ['**NDCF, projection**', '**2,096**', '**2,186**', '**2,348**', '**2,534**'] },
      ['DPU, projection (₹)', '6.16', '6.43', '6.91', '7.45'],
      ['GAM changes: Cosmos six months later; no hotel cash in FY29', '–', '(28)', '(36)', '–'],
      { hl: true, cells: ['**DPU, GAM (₹)**', '**{{F.dps.0|n2}}**', '**{{F.dps.1|n2}}**', '**{{F.dps.2|n2}}**', '–'] },
    ], source: 'FOD p.398 (projections adopted 22-Apr-2026); GAM estimates. Totals may not add because of rounding' } },
    { callout: '**The capital question.** The REIT starts with almost no debt: net debt of about ₹1,600 cr is 4% of the ₹40,263 cr valuation. That headroom (management speaks of ₹18,000 cr) is the growth option: the sponsor\'s 47 msf ROFO pipeline is to be offered over two to five years. Buying assets at cap rates above the cost of debt adds to DPU; issuing new units below NAV would not. Until a deal is announced, DPU growth is escalations, re-leasing and Cosmos.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./BAGMANE.partA2'));

if (require.main === module) {
  const P = module.exports, B = require('./BAGMANE.research');
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = { symbol: 'BAGMANE', listing: 'NSE: BAGMANE · BSE: 544758', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Real estate (REITs)', cover: B.cover, sections: B.sections(parts), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/\bRs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
