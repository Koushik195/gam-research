// Authoring source for the Leela Palaces Hotels & Resorts initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + THELEELA.partA2.js): chapters built on reported financials (Screener, consolidated; THELEELA.patch.js drops
// the FY20-22 standalone one-hotel columns). Part B (THELEELA.research.js + part2-6, shared THELEELA.ctx.js / ctx2.js) adds the
// research chapters. Usage: node tools/authoring/THELEELA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'THELEELA', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/THELEELA.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('THELEELA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings (AR FY26, quarterly decks), Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From a ₹62 cr loss in FY23 to a ₹403 cr profit in FY26: better hotels first, then the IPO money that repaid the debt',
  blocks: [
    { p: 'Two things changed at Leela. **The hotels earn more:** revenue rose from ₹860 cr (FY23) to ₹1,527 cr (FY26) and EBITDA (operating profit before other income) from ₹381 cr to ₹743 cr. **The debt is mostly gone:** the June-2025 IPO raised ₹2,500 cr of new money, ~₹2,300 cr of loans were repaid, and finance costs fell from ₹458 cr (FY25) to ₹203 cr (FY26). In FY26 EBITDA rose ₹117 cr and finance costs fell ₹255 cr, so the larger part of the jump in profit (₹48 cr to ₹403 cr) was the IPO, which cannot repeat. Two other helps also fade: the tax rate was only 17.5% because old losses were used, and ₹53 cr of interest was earned on IPO cash that has since been spent. The near-zero years (FY24: a ₹2 cr loss; FY25: EPS of ₹1.73) are the old debt, not weak hotels, so we do not use them to judge the multiple.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹860 cr (FY23) to ₹1,527 cr (FY26)', unit: 'Revenue from operations, consolidated, as reported (₹ crore)', x: 'fin.labels', from: 'FY23', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Finance costs fell by more than half after the IPO', unit: 'Interest on loans, bonds and leases (₹ crore)', x: 'A.labels', from: 'FY23', series: [{ name: 'Finance costs', ref: 'A.interest', fmt: 'num' }], labels: 'all', highlight: 'FY26', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 47.0% to 48.6% in FY26, and rising each first quarter', unit: 'Operating EBITDA margin, company definition (%)', x: ['FY25', 'FY26', 'Q1FY25', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Margin', values: [47.0, 48.6, 31.0, 36.9, 40.7], fmt: 'pct' }], labels: 'all', min: 20, max: 60, source: 'Q4FY26, Q1FY26 and Q1FY27 decks (FY25 on the adjusted basis)' },
      { type: 'hbar', title: 'Where FY26\'s extra profit came from', unit: 'Change FY26 vs FY25 (₹ crore)', x: ['EBITDA', 'Lower finance costs', 'Lower depreciation', 'Other income, ventures, one-offs', 'Higher tax'], series: [{ name: 'Change', values: [117, 255, 27, -13, -31], fmt: 'num' }], labels: 'all', highlight: 'Lower finance costs', source: 'Q4FY26 deck p.44; AR FY26 p.390 (EBITDA and other income on the company\'s adjusted FY25 split; rounded)' },
    ] },
    { callout: '**Our view:** the hotel engine is very good (about 49% margins, RevPAR up 14% in FY26), but FY26 profit growth says little about the future. With tax, other income and joint-venture losses back to normal, we expect FY27 profit to be about flat (₹{{F.pat.0|num}} cr) even though EBITDA grows ~16%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'FY26: ₹777 cr of operating cash, ~₹1,690 cr invested; returns are still low and the building has only begun',
  blocks: [
    { p: 'In FY26 the hotels produced ₹777 cr of operating cash. Leela spent ₹516 cr on its own properties and intangibles, ₹562 cr on the Coorg resort and ₹615 cr on its joint ventures (Dubai, Mumbai BKC, Srinagar): ~₹1,690 cr in one year, paid for by cash flow and by what was left of the IPO money. CRISIL puts the plan at ~₹700-800 cr a year over FY27-29. We model ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr on the company\'s own hotels, plus ~₹180-190 cr a year into the joint ventures. No dividend was declared for FY26 and we assume none to FY29.' },
    { pair: [
      { type: 'column', title: 'Operating cash and capex on own hotels', unit: '₹ crore (Screener; excludes the ₹562 cr Coorg purchase and joint ventures)', x: 'A.labels', from: 'FY23', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'hbar', title: 'What management expects new projects to earn', unit: 'Stabilised EBITDA or fees as % of cost (company targets)', x: ['Tadoba (30 keys)', 'Mumbai BKC incl. fees', 'Dubai incl. fees', 'Upgrades at existing hotels'], series: [{ name: 'Yield on cost', values: [16, 16, 17, 25], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 call (15-17%), Q2FY26 call, Q4FY26 call; targets, not results' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Cash from operations', '553', '777'],
      ['Own hotels: property and intangibles', '−208', '−516'],
      ['Coorg resort (asset purchase)', '–', '−562'],
      ['Joint ventures and associate (incl. loans)', '−14', '−615'],
      ['Finance costs paid incl. leases', '−431', '−191'],
      ['New shares (IPO, net of costs)', '–', '+2,384'],
      ['Loans repaid, net of new loans', '−183', '−2,359'],
    ], source: 'AR FY26 consolidated cash flow statement (pp.391-392); FY25 also had the group restructuring paid with shares, not shown' } },
    { callout: '**The capital question:** FY26 return on equity was ~8% and pre-tax return on capital ~9% (Screener), below the ~12% cost of equity. New projects are meant to earn 15-17% of cost before tax once stable, but most open in CY27-30 and take years to ramp up (Coorg\'s target year is the fourth). Until then the balance sheet grows faster than profit.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./THELEELA.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'THELEELA.research.js')) ? require('./THELEELA.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'THELEELA', listing: 'NSE: THELEELA', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
