// Brookfield India REIT report, part B: cover, risks, glossary, statement notes and chapter order. As of 30-Sep-2026.
// Chapters live in BIRET.part2-6.js; shared inputs and the valuation derivation in BIRET.ctx.js / BIRET.mult.js.
const X = require('./BIRET.ctx');
const { C, D, R, n0, n1, n2, price, DPU, sep28, mult, pnavMed, navVal, DDM, stMed, fwdYield, rating, buyBelow, sellAbove } = X;
const P2 = require('./BIRET.part2'), P3 = require('./BIRET.part3'), P4 = require('./BIRET.part4'), P5 = require('./BIRET.part5'), P6 = require('./BIRET.part6');
const Q1 = C.q1fy27, own = R.own;

const cover = {
  headline: 'A fair price for a recovering office landlord: the 7% yield is the return, and DPU growth is only now resuming',
  lead: `Brookfield India REIT owns ${C.profile.operatingMsf} million sq ft of offices in Mumbai, Bengaluru, Delhi-NCR and Kolkata, ${Q1.occupancy}% let to technology, banking and consulting tenants. Acquisitions tripled its area in five years, but new units issued to pay for them meant DPU fell from ₹22.10 (FY22) to ₹17.75 (FY24); it was ₹21.40 in FY26 and ₹${n2(Q1.dpu)} in Q1FY27 (+6.7%). We forecast ₹${n2(DPU[0])} / ${n2(DPU[1])} / ${n2(DPU[2])} for FY27-29E. REITs are priced on what they pay, so our engine is used with a custom method: **Sep-28E DPU of ₹${n2(sep28)} × ${n1(mult.base)}x**, which is BIRET's own forward P/DPU median since 2021 (${n2(own.median)}x) adjusted for the listed REITs' move (${R.move >= 0 ? '+' : ''}${n1(R.move)}%). **Value {{dcf.tp|inr}} ({{dcf.upside|chg}} on the BSE close of ₹${n2(price)}): we initiate with ${rating}.** Cross-checks: P/NAV at its own median ${n2(pnavMed)}x ₹${n0(navVal)}, a dividend discount ₹${n0(DDM.value)}. Street median ₹${n0(stMed)} (two brokers). Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Lease-up is doing the work', p: `Committed occupancy rose from 82% (FY24) to ${Q1.occupancy}% (Jun-26), and re-leasing spreads were ${Q1.releasingSpread}% in Q1FY27. Leases expiring by FY30 (a third of rent) pay 9-18% below the valuer's market rent. Management expects about 96% occupancy by Mar-27.` },
    { h: 'Growth has been bought with units', p: `Each purchase (Downtown Powai, G1, the North Commercial Portfolio, Ecoworld) was part-funded with new units; the April-2026 QIP added 10.7% more at ₹${C.units.qipPrice}. DPU has hardly grown since FY22. The sponsor's pipeline (Waterstones, Bluegrass) and the BKC floors could repeat the pattern; none is in our numbers.` },
    { h: 'A strong balance sheet', p: `LTV ${C.debt.ltvExShareholderInstr}%, AAA from CRISIL and ICRA, average debt cost ${C.debt.avgRate}% (mostly floating, linked to the repo rate), little due before FY31. The QIP money funds the next deals without strain. A proposed tax change for REIT SPVs (passed by the Lok Sabha on 6-Aug-2026) would add to DPU if enacted; we leave it out.` },
    { h: 'The price is fair, not cheap', p: `At ₹${n2(price)} the units trade at ${n2(own.current)}x forward DPU (a ${n2(fwdYield)}% yield), almost exactly their own median, and at ${n2(X.pnavNow)}x the Mar-26 NAV of ₹${C.nav.mar26Rounded}. BIRET already has the highest yield of the office REITs, reflecting its SEZ- and NCR-heavy portfolio. The return is the yield plus modest DPU growth.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Operating margin', 'ebitdaMargin', 'pct'], ['Profit to unitholders (₹ cr)', 'pat', 'num'], ['Distribution per unit, DPU (₹)', 'dps', 'n2'], ['Profit per unit (₹)', 'eps', 'n2']],
  flags: [{ k: 'Governance', v: 'AMBER' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'GREEN' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results and the half-yearly NAV (due by mid-November 2026): DPU against the ₹5.60 of Q1 and progress at G1, G2 and Campus 3.',
    'Enactment of the tax bill passed by the Lok Sabha on 6-Aug-2026, and management\'s promised quantification of its effect on SPV tax and dividends.',
    'Unitholder vote and closing of the Godrej BKC purchase (₹850 cr for BIRET\'s 50%); how it is funded.',
    'Any offer of the sponsor\'s Waterstones (Mumbai) or Bluegrass (Pune) assets, and whether new units are issued.',
    'Leasing of the remaining 20% of Airtel Center and of Ecoworld Campus 3 after refurbishment.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & summary', kicker: 'Risks', title: 'Risks and the honest summary',
  blocks: [
    { exhibit: { type: 'table', title: 'What could go wrong (and right)', head: ['Risk', 'What it would do', 'Likelihood'], wide: [1], rows: [
      ['Further unit issues for acquisitions', 'DPU growth diluted again, as in FY23-24; a deal at a yield below the cost of capital would cut value', 'Medium'],
      ['Slow lease-up at G1, G2, Campus 3 and the SEZ floors', 'DPU near our bear case (5% below base)', 'Medium'],
      ['Technology-services tenants shrink on renewal (AI efficiency)', 'Lower occupancy; tech services are 19% of rent and 63% of Q1 renewals', 'Low-medium'],
      ['Higher interest rates', 'REIT yields move up with bond yields; the multiple falls toward the bear 13.0x', 'Medium'],
      ['Tax change not enacted, or enacted with conditions', 'No upside from lower SPV tax (none in our numbers)', '–'],
      ['360 ONE exit for BIRET units (2028-31)', 'More units issued at a NAV-linked price', 'Low in our horizon'],
      ['Upside: BKC deal and the tax change both land', 'DPU near the street (our bull case)', 'Medium'],
    ], source: 'GAM Research' } },
    { bullets: [
      `**What you buy:** ${C.profile.operatingMsf} million sq ft of let offices, a ${n2(fwdYield)}% forward yield, DPU growth of about 7-8% a year as vacancy fills, and a sponsor that can grow the portfolio.`,
      `**What you pay:** ${n2(own.current)}x forward DPU, the same as the median since 2021, and ${n2(X.pnavNow)}x NAV.`,
      `**What would change our mind:** BUY below ₹${n0(buyBelow)}, or if DPU tracks the street with no new dilution; SELL above ₹${n0(sellAbove)}, or if a sponsor deal is priced at a yield below BIRET's cost of capital.`,
      '**How we would act:** hold for the yield; add on weakness toward the bear value; watch the Q2 DPU and the funding of the BKC deal.',
    ] },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary, gaps and conflicts',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['REIT', 'Real estate investment trust: a listed trust that owns rent-earning property through companies (SPVs) and must distribute at least 90% of its net distributable cash flow.'],
      ['SPV', 'Special purpose vehicle: the company that owns one asset; the REIT owns it fully or with a partner.'],
      ['DPU', 'Distribution per unit: interest, dividend, loan repayment and other income paid to unitholders.'],
      ['NDCF', 'Net distributable cash flow: cash available for distribution after interest, tax, working capital and capex.'],
      ['NOI', 'Net operating income: rent and maintenance income less the direct cost of running the buildings.'],
      ['P/DPU; distribution yield', 'Price ÷ DPU, and its inverse DPU ÷ price. Forward = on the next full fiscal year\'s DPU. Sep-28E = half FY28E + half FY29E.'],
      ['Sector (REIT-set) move', 'How far the other listed REITs\' trailing P/DPU on 30-Sep-2026 was from their own medians since 30-Sep-2021 (Nexus from 15-Nov-2024).'],
      ['NAV', 'Net asset value per unit, using the independent valuer\'s fair value of the buildings (half-yearly).'],
      ['LTV', 'Loan to value: net debt ÷ gross asset value. SEBI caps it at 49%.'],
      ['Committed occupancy', 'Share of operating area let, including signed leases that have not started.'],
      ['WALE', 'Weighted average lease expiry, assuming tenants use their renewal options.'],
      ['Re-leasing spread; MTM', 'Rent on a new or renewed lease against the old rent; mark-to-market headroom is the gap between in-place and market rent.'],
      ['SEZ; processing / non-processing area', 'Special economic zone. Processing areas may be let only to export units; converted (non-processing) floors can be let to anyone.'],
      ['GCC', 'Global capability centre: a multinational\'s own technology, finance or research centre in India.'],
      ['MAT', 'Minimum alternate tax: a minimum tax on book profit; credits can be used against later regular tax.'],
      ['QIP', 'Qualified institutional placement: an issue of new units to institutions.'],
      ['Partners\' share (NCI)', 'Non-controlling interest: the part of SPV profit that belongs to co-owners (GIC, 360 ONE).'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: D.gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY24': 'Candor G1 and Downtown Powai (IT/Commercial), bought 50:50 with GIC in FY24, consolidated.',
  'sales@FY26': 'Ecoworld consolidated from 24-Dec-2025 (about three months).',
  'sales@FY27E': 'Ecoworld for a full year; Q1FY27 revenue ₹974 cr.',
  'pat@FY24': 'Profit to unitholders fell to ₹12 cr on higher interest and depreciation from the acquisitions.',
  'pat@FY26': 'After a ₹189 cr deferred-tax charge (₹141 cr in Q4) and ₹55.5 cr partners\' share.',
  'eps@FY26': 'Restated on the 82.99 cr units after the April-2026 QIP; reported ₹7.29 on weighted units.',
  'dps@FY22': 'Full DPU (interest, dividend, repayment, other), not only the dividend part; FY22 includes a few weeks from listing.',
  'dps@FY24': 'Units issued for the G1 / Downtown Powai purchase; DPU at its low.',
  'otherIncome@FY27E': 'Treasury income on the QIP cash and the North Commercial Portfolio share, less the partners\' share of profit (the engine has no NCI line).',
  'treasury@FY27E': 'Forecast net cash (net of debt); falls because we pay the full DPU out of profit plus depreciation (engine limitation, see the balance-sheet chapter).',
};

module.exports = {
  rating, cover, statementNotes,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.portfolio, P3.moat, p.financials, p.distributions, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
};
