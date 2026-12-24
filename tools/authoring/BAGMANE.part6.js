// Bagmane Prime Office REIT report, part 6: glossary and statement notes.
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
    ['REIT', 'Real estate investment trust: a listed trust that owns rent-earning property and must pay out at least 90% of its distributable cash.'],
    ['Unit; DPU', 'A REIT\'s share is a unit. DPU = distribution per unit, the cash paid to unitholders (dividend, interest or capital repayment).'],
    ['NDCF', 'Net distributable cash flow: cash from operations less interest, tax and debt repayments not refinanced, defined by SEBI and the distribution policy.'],
    ['Forward distribution yield', 'Next full year\'s DPU ÷ the unit price. The inverse is the price-to-DPU multiple (P/DPU).'],
    ['NOI', 'Net operating income: revenue from operations less direct operating costs, property tax and insurance.'],
    ['NAV; GAV', 'Net asset value: the valuer\'s market value of the assets (gross asset value, GAV) less net debt and other liabilities, per unit.'],
    ['P/NAV', 'Unit price ÷ NAV per unit.'],
    ['LTV', 'Loan to value: net debt ÷ gross asset value.'],
    ['WALE', 'Weighted average lease expiry, in years, assuming tenants exercise their renewal options.'],
    ['Committed occupancy', 'Let or pre-let area (signed leases or letters of intent) ÷ completed area.'],
    ['MTM (mark to market)', 'How far market rent is above the rent tenants pay today (in-place rent); captured when leases renew.'],
    ['Re-leasing spread', 'Change in rent between a new or renewed lease and the lease it replaces.'],
    ['GCC', 'Global capability centre: a foreign company\'s own engineering, research or operations centre in India.'],
    ['ORR; SBD City', 'Outer Ring Road (east Bengaluru technology corridor); Secondary Business District near the old airport road.'],
    ['SEZ', 'Special economic zone: tax-advantaged area for export-oriented tenants; floors can now be converted to non-processing (ordinary) use.'],
    ['ROFO', 'Right of first offer: the sponsor must offer the listed assets to the REIT before selling them to others.'],
    ['Sponsor; manager; trustee', 'Sponsor: the Bagmane group entity that set up the REIT. Manager: runs the REIT for a fee. Trustee: holds the assets for unitholders.'],
    ['SPV; HoldCo', 'Special purpose vehicle: a company that owns a park; HoldCo: the holding company (BDPL) between the REIT and the SPVs.'],
    ['LRD', 'Lease rental discounting: a loan secured on future rent.'],
    ['FOD', 'Final Offer Document of 11-May-2026: the REIT\'s prospectus.'],
    ['Pro-forma', 'Figures prepared as if the REIT had existed: FY26 = nine months to Dec-2025 × 4/3; Mar-2026 balance sheet built from the FOD and the Q1 deck.'],
    ['Sep-28E', 'Half of FY28E plus half of FY29E: the year the market will look at in September 2027.'],
    ['REIT-set move', 'How far the other listed office REITs\' yields at 30-Sep-2026 sit from their own medians over the same window as Bagmane\'s.'],
    ['DCF; dividend discount', 'Discounted cash flow of free cash flow to the firm; dividend discount = present value of future DPU.'],
  ], source: 'GAM Research; SEBI and company definitions' } }],
};

const pf = 'FY26 is a GAM pro-forma: the audited nine months to Dec-2025 × 4/3; the combined accounts for the full year were never published.';
const statementNotes = {
  'sales@FY23': 'Combined accounts of the portfolio under the sponsor (FOD p.314). Luxor at 83.39% until Dec-2025.',
  'sales@FY24': 'Revenue +11%: escalations, re-leasing and new space at Cosmos and Luxor.',
  'sales@FY25': 'Revenue +7.5%; offices ₹2,296 cr, solar ₹75 cr (FOD p.39).',
  'sales@FY26': pf,
  'ebitdaMargin@FY26': 'Nine-month margin 83% against 79.6% in FY25: other expenses fell to 17% of revenue from 20%. ' + pf,
  'interest@FY26': 'Sponsor-era debt of about ₹3,000 cr; the REIT cut debt to ₹2,300 cr at a 7.4% cost after the IPO.',
  'pat@FY26': pf,
  'sales@FY27E': 'The manager\'s projection (FOD p.387): Cosmos towers open in Q3-Q4 FY27; Q1FY27 revenue ₹734 cr (management estimate).',
  'dep@FY27E': 'The REIT carries the parks near their IPO value: ₹187 cr in the first 54 days, about ₹1,260 cr a year.',
  'interest@FY27E': 'Projection: ₹145 cr at the trust plus ₹15 cr in the SPVs; debt rises with capex.',
  'pat@FY27E': 'Profit falls on the higher depreciation; distributions (₹6.16 a unit) are about 2.5 times profit per unit.',
  'sales@FY28E': 'Projection less ₹45 cr: Cosmos lease-up six months later than the manager assumes.',
  'sales@FY29E': 'Projection less ₹30 cr (Cosmos) and less the ₹163 cr of hotel revenue the manager projects; we expect the hotels in FY30.',
  'capex@FY27E': 'Projection: Cosmos, hotels, solar and upgrades, all debt-funded.',
  'sales@Q1FY27': 'Statutory: 8-May to 30-Jun-2026 only. Full quarter (management estimate): revenue ₹734 cr, NOI ₹661 cr.',
  'dep@Q1FY27': 'Depreciation on the REIT\'s stepped-up asset values, 54 days.',
  'pat@Q1FY27': 'Tax 62% of profit before tax in a part period; not a guide to the run-rate.',
};

module.exports = { glossary, statementNotes };
