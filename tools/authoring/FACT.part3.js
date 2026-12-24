// FACT report, part B-3: industry, tailwind test, fertiliser segment, projects, land, moat, earnings quality.
const X = require('./FACT.ctx');
const { C, D, SA, SG, A, A26, A25, A24, A23, A22, BS, n0, n1, n2, b, ix, price, mcap, sharesActual, acres, landAvg, landTop, landValAvg, landValTop, landPs, AS, F } = X;
const r = v => Math.round(v);
const mg = (e, rv) => Math.round(e / rv * 1000) / 10;
const FYS = SA.map(a => a.fy);
const SRC = 'FACT annual reports (segment notes), GAM Research';

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Complex fertilisers: a subsidy-set price and an import-set cost',
  blocks: [
    { p: D.industry.text },
    { exhibit: { type: 'table', title: 'The levers that move a complex-fertiliser maker\'s profit', head: ['Lever', 'Who sets it', 'What it did to FACT recently'], wide: [2], rows: [
      ['Nutrient Based Subsidy (₹ per kg of N, P, K, S)', 'Government, each season', 'Revenue rose with subsidy in FY22-23 and FY26; it does not move with input costs inside a season'],
      ['Farm-gate price (MRP)', 'Company in name; "advised" by the Government', 'Held down; FACT cannot pass on a sulphur or acid spike'],
      ['Phosphoric acid, sulphur, ammonia, rock phosphate', 'World markets; long-term contracts (CIL, BPCL, MRPL, SNPT Togo)', 'FY26: "sharp escalation in sulphur and sulphuric acid prices"; Q1FY27: plants shut for want of raw materials'],
      ['RLNG for ammonia', 'IOCL contract; Petronet Kochi terminal', 'FY26: "constraints in the availability of RLNG"'],
      ['Subsidy timing (DBT)', 'Government; paid on farmer sale at a PoS device', 'Dealer-stock subsidy booked but unclaimed rose to ₹452 cr (₹246 cr)'],
    ], source: 'Annual Report FY26 (Board\'s report, MD&A, Notes 11 and 27); Q1FY27 results' } },
    { callout: '**So what:** the industry structure caps FACT\'s margin from above (subsidy and price guidance) and leaves it exposed from below (imported inputs). Bigger, integrated players (Coromandel, Paradeep) own more of their phosphoric acid and spread fixed costs over several times FACT\'s volume. FACT\'s regional brand helps it sell, not price.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach FACT? Volumes yes, profit no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches FACT?', 'Evidence'], wide: [2], rows: [
      ['Rising complex-fertiliser demand and Government push for balanced nutrition', 'Volumes: yes', `Sales of all products ${n1(C.fy26.salesVolumes.allProducts / 1e5)} lakh t in FY26 vs ${n1(C.fy26.salesVolumes.py.allProducts / 1e5)} lakh t (+14%); new markets in Chhattisgarh and Uttar Pradesh`],
      ['Self-sufficiency in fertilisers (Atmanirbhar)', 'Partly, in future', 'The 1,650 t/day NP plant (due 2026) adds over 5 lakh t a year; the ₹6,350 cr CAPEX 2.0 is not yet approved'],
      ['Higher subsidy budgets', 'Revenue only', `Revenue +41% in FY26, fertiliser margin ${n1(mg(A26.fertEbit, A26.fertRev))}% (${n1(mg(A25.fertEbit, A25.fertRev))}% in FY25)`],
      ['PSU re-rating in Indian markets', 'Share price: yes', `Stock from ₹112 (Apr-2021) to ₹${n0(price)}; earnings went the other way`],
    ], source: 'Annual Report FY26; Screener.in' } },
    { callout: '**Verdict:** the tailwind reaches FACT\'s tonnes and its share price, not its profit. More volume at a near-zero margin, on bought-in acid, does not cover a ₹250 cr interest bill.' },
  ],
};

const fertiliser = {
  id: 'fertiliser', nav: 'Fertiliser segment', kicker: 'Segment', title: `Fertiliser: ₹${n0(A26.fertRev)} cr of revenue, ₹${n0(A26.fertEbit)} cr of result`,
  blocks: [
    { exhibit: { type: 'table', title: 'Fertiliser segment, FY22-26 (₹ crore)', head: ['', ...FYS], rows: [
      ['Revenue', ...SA.map(a => n0(a.fertRev))],
      ['Result before interest and tax', ...SA.map(a => n0(a.fertEbit))],
      { hl: true, cells: ['**Margin**', ...SA.map(a => `**${n1(mg(a.fertEbit, a.fertRev))}%**`)] },
      ['Petrochemical result', ...SA.map(a => n0(a.petroEbit))],
      ['Others / unallocated result', ...SA.map(a => n0(a.othEbit))],
      ['Company EBITDA (Screener)', ...FYS.map(l => n0(A.ebitda[ix(l)]))],
    ], source: `${SRC}. FY25 as restated in the FY26 annual report` } },
    { p: `The fertiliser segment's margin fell from ${n1(mg(A23.fertEbit, A23.fertRev))}% in FY23 to ${n1(mg(A26.fertEbit, A26.fertRev))}% in FY26. Two things did it. First, the high-subsidy years FY22-23 ended. Second, FY26 input costs: the Board's report blames "the sharp escalation in sulphur and sulphuric acid prices, adverse foreign exchange movements, and constraints in the availability of RLNG". FY26 also carries ₹21 cr from raising the assumed recoverability of dealer-stock subsidy from 95% to 99% (Note 54); without it the margin was ~5.5%. Q1FY27 lost ₹62 cr, and the results note says plants were then shut for want of raw materials.` },
    { callout: `**What we assume:** company EBITDA margin ${AS.ebitdaMargin.map(v => v + '%').join(' / ')} in FY27-29E (EBITDA ₹{{F.ebitda.0|num}} / ₹{{F.ebitda.1|num}} / ₹{{F.ebitda.2|num}} cr). FY28-29E are well above FY25-26 (2.3%, 1.2%) because we assume input prices normalise and the NP plant spreads fixed costs, but below FY24's 7.1%. Each percentage point of margin in FY28E is ~₹${n0(F.sales[1] * 0.01)} cr of EBITDA and ~₹${n2(F.sales[1] * 0.01 * 0.75 / F.shares)} of EPS.` },
  ],
};

const projects = {
  id: 'projects', nav: 'The NP plant & CAPEX 2.0', kicker: 'Growth', title: 'A new NP plant that adds tonnes, and a ₹6,350 cr plan that needs the Government',
  blocks: [
    { exhibit: { type: 'table', title: 'Projects', head: ['Project', 'Status (Annual Report FY26)', 'What it means'], wide: [1, 2], rows: [
      ['1,650 t/day NP plant, Cochin Division (LSTK)', '"Major equipments have arrived at the site. The project is expected to be commissioned in 2026."', 'Over 5 lakh t a year of extra capacity; FACT\'s fertiliser output "from 10 lakh MT to 15 lakh MT" with CAPEX. Needs phosphoric acid FACT does not make in enough quantity'],
      ['Two phosphoric acid tanks, Willingdon Island', 'Tanks built and hydro-tested; commissioning expected in 2026', 'Storage for imported acid'],
      ['CAPEX 2.0: 700 t/day phosphoric acid, 2,200 t/day sulphuric acid, 20,000 t ammonia tank, 1,500 t/day urea', 'Board in-principle approval; "under the consideration of Government of India"', '₹6,350 cr is 4.7x FACT\'s book equity; not in our numbers'],
      ['Financial restructuring of the Government loan', '"under the consideration of Department of Fertilisers"; first reported to Parliament in January 2019', 'Not in our base case; ~₹239 cr a year of interest if approved'],
    ], source: 'Annual Report FY26 (Board\'s report PDF p.36-37; MD&A PDF p.94-95); PSU Watch (4-Jan-2019)' } },
    { callout: `**Our view:** we model the NP plant at about half its capacity in FY28E (revenue +15%) and more in FY29E (+8%), at a 4-4.5% company margin. We leave out CAPEX 2.0: it is not approved, and FACT could not fund it from a balance sheet that owes the Government ₹${n0(BS.goiTotal)} cr.` },
  ],
};

const land = {
  id: 'land', nav: 'The land bank', kicker: 'Assets', title: `1,500 acres of land: real, but worth ~₹${n0(landValAvg)}-${n0(landValTop)} cr at the only prices on record`,
  blocks: [
    { p: `FACT holds ${n2(acres)} acres around Kochi (Annual Report FY26). Much of it is under its plants and township; 408 acres are mortgaged to the Government for the 2016 loan, 80.50 acres are security for an arbitration award and 36.08 acres are charged to SBI. The auditor verified title deeds for only 301.72 acres and says FACT "has not reconciled the value of the land as per the financial statements with the cost of acquisition". The only arm's-length prices on record are the 2019 sale of 481.79 acres to the Government of Kerala: 331.79 acres at ₹2.4758 cr an acre and ~150 acres at ₹1 cr an acre, about ₹970 cr in all (₹${n2(landAvg)} cr an acre on average).` },
    { exhibit: { type: 'table', title: 'What the land could be worth (₹)', head: ['', 'Per acre (₹ cr)', 'All 1,500 acres (₹ cr)', 'After 25% tax, per share (₹)', 'vs share price'], rows: [
      ['2019 Kerala sale, average price', n2(landAvg), n0(landValAvg), n1(landPs(landValAvg)), `${n1(landPs(landValAvg) / price * 100)}%`],
      ['2019 Kerala sale, top rate', n2(landTop), n0(landValTop), n1(landPs(landValTop)), `${n1(landPs(landValTop) / price * 100)}%`],
      ['What the market value implies if it were all land', n2(mcap / acres), n0(mcap), n0(price), '100%'],
    ], source: 'PM India / Business Standard (24-Jul-2019), Annual Report FY26; GAM Research. Book value of land ~₹534 cr (Screener) ignored, which flatters the after-tax figure' } },
    { callout: `**So what:** even if every acre, including the land under working plants, were sold at the 2019 top rate, it would be worth ~₹${n0(landPs(landValTop))} a share after tax, ${n1(landPs(landValTop) / price * 100)}% of the price. To justify ₹${n0(price)} on land alone it would have to fetch ~₹${n0(mcap / acres)} cr an acre. Land sales also need Government approval (the 2019 sale took years) and the proceeds have gone to keep FACT running, not to shareholders.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive advantage scorecard: no moat',
  blocks: [
    { exhibit: { type: 'table', title: 'Scorecard', head: ['Source of advantage', 'Score', 'Evidence'], wide: [2], rows: D.moat.scores, source: 'Annual Report FY26 (MD&A SWOT), Screener.in, GAM Research' } },
    { callout: `**Verdict: ${D.moat.verdict}**` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: subsidy booked before it is claimable, and an estimate change that helped FY26',
  blocks: [
    { bullets: [
      `**Subsidy recognition (key audit matter).** Under DBT, subsidy is receivable only when a farmer buys at a PoS device; FACT books it when it sells to the dealer. Unclaimed subsidy on dealer stock was ₹${n0(BS.accruedSubsidyDealerStock)} cr at March 2026 (₹${n0(BS.accruedSubsidyDealerStockPY)} cr). Industry practice, but it moves profit between quarters.`,
      `**Estimate change.** Recoverability of that subsidy was raised from 95% to 99% in FY26, adding ₹20.94 cr to revenue (Note 54) against a reported loss of ₹${n0(-A.pat[b])} cr; it was taken to 100% at June 2026.`,
      `**Interest accrues but is not paid.** ~₹239 cr a year of finance cost is a growing liability, not cash; operating cash flow therefore looks better than profit, and the gap is owed to the Government.`,
      '**Restatement.** FY25 was restated for "errors or omission" (Note 54): accrued Government-loan interest moved from other liabilities into borrowings, and FY25 segment results changed slightly.',
      '**Land records.** The auditor could not verify the completeness of land records (title deeds seen for 301.72 of 1,499.73 acres).',
      '**Audit opinion.** Unmodified, with an emphasis of matter on the FRBL deconsolidation; the Q1FY27 review adds one on the plant shutdowns.',
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing suggests misstatement, and the audit is clean. But reported profit leans on subsidy estimates, FY26 needed a favourable estimate change, and the largest liability grows quietly every quarter.' },
  ],
};

module.exports = { industry, tailwind, fertiliser, projects, land, moat, quality };
