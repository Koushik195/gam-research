// Sundaram Finance report, part 2: what the company does, history, industry, tailwind test.
const X = require('./SUNDARMFIN.ctx');
const { C, Q1, F26, SUB, n0, n1, pc } = X;
const g = (a, b0) => pc(a / b0 * 100 - 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Sundaram Finance does: secured vehicle loans to small operators, plus three financial-services subsidiaries',
  blocks: [
    { p: `Sundaram Finance is a deposit-taking NBFC set up in Chennai in 1954 to finance commercial vehicles. Seventy years later the standalone company still lends almost only against vehicles and equipment: at Jun-2026 commercial vehicles were ${Q1.mix.cv}% of its ₹${n0(Q1.aum)} cr AUM, cars ${Q1.mix.car}%, construction equipment ${Q1.mix.ce}% and tractors ${Q1.mix.tractor}%; the rest is commercial lending to businesses, used vehicles and other loans (PL, 4-Aug-2026). Its customers are mostly small fleet owners and first-time buyers in South India and smaller towns; the loans are secured by the vehicle. It disbursed ₹${n0(F26.disbursements)} cr in FY26 and ₹${n0(Q1.disbursements)} cr in Q1FY27.` },
    { p: `The group has three other businesses, all run separately: **Sundaram Home Finance** (100%; AUM ~₹${n0(Q1.shfAum)} cr, FY26 profit ₹${F26.shfPat} cr), **Sundaram Asset Management** (100%; mutual-fund AUM ₹${n0(Q1.amcAum)} cr at Jun-2026, ~${Q1.amcEquityShare}% equity; asset-management profit ₹${F26.amcProfit} cr in FY26) and **Royal Sundaram General Insurance** (50%, with Belgium's Ageas holding 40%; gross written premium ₹${n0(F26.rsgiGwp)} cr in FY26). Group profit in FY26 was ₹${n0(F26.consolPat)} cr against ₹${n0(F26.pat)} cr for the standalone lender.` },
    { exhibit: { type: 'table', title: 'The group at a glance (FY26 unless stated)', head: ['Business', 'Stake', 'Size', 'Profit', 'How we value it'], wide: [4], rows: [
      ['Sundaram Finance (standalone lender)', '—', `AUM ₹${n0(F26.aum)} cr (Jun-26 ₹${n0(Q1.aum)} cr)`, `₹${n0(F26.pat)} cr (Q1FY27 ₹${Q1.pat} cr)`, 'House P/B rule on the core lender'],
      ['Sundaram Home Finance', `${SUB.shf.stake}%`, `AUM ~₹${n0(Q1.shfAum)} cr (Jun-26, +${Q1.shfAumGrowth}%)`, `₹${F26.shfPat} cr (Q1 ₹${Q1.shfPat} cr)`, `Street: ${SUB.shf.basis} (₹${SUB.shf.ps}/sh)`],
      ['Sundaram Asset Management', `${SUB.amc.stake}%`, `MF AUM ₹${n0(F26.amcAum)} cr (Jun-26 ₹${n0(Q1.amcAum)} cr)`, `AMC businesses ₹${F26.amcProfit} cr (Q1 ₹${Q1.amcPat} cr)`, `Street: ${SUB.amc.basis} (₹${SUB.amc.ps}/sh)`],
      ['Royal Sundaram General Insurance', `${SUB.rsgi.stake}%`, `GWP ₹${n0(F26.rsgiGwp)} cr (+${Math.round(F26.rsgiGwp / F26.rsgiGwpPrev * 100 - 100)}%)`, `₹${F26.rsgiPat} cr (Q1 ₹${Q1.rsgiPat} cr)`, `Street: ${SUB.rsgi.basis} (₹${SUB.rsgi.ps}/sh)`],
    ], source: 'Company results releases (25-May-2026, 3-Aug-2026); Prabhudas Lilladher (4-Aug-2026) for Home Finance AUM and the street values; GAM Research' } },
    { callout: '**So what:** the share price buys two things: a conservative vehicle lender that earns ~16% on equity, and a basket of financial-services stakes that the market and brokers value at roughly a fifth of the price. Our forecasts model the lender; the stakes enter only through the sum of the parts and the dividends they pay up to the parent.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'History: seventy years of the same business, and a stake sale that shows up once in the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and their effect on the numbers', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['1954', 'Incorporated in Chennai to finance commercial vehicles on hire purchase', 'The CV franchise is still 43% of AUM'],
      ['Nov-2018 to Feb-2019', 'Ageas bought 40% of Royal Sundaram for ₹1,520 cr; Sundaram Finance sold 25.9% and kept 50%', 'FY19 standalone other income ₹611 cr; profit ₹1,126 cr (ROE 24.5%), then back to ₹724 cr in FY20'],
      ['FY24', 'Exceptional gain: profit ₹1,454 cr reported, ₹1,334 cr before it', 'FY24 ROE of 16.9% is flattered by ~1.4 points'],
      ['Sep-2025', 'GST rates on vehicles cut', 'Record vehicle sales in Q1FY27; disbursements +22%'],
      ['FY26', '₹75 cr exceptional charge for the new Labour Codes', 'FY26 ROE 17.5% before it, 17.0% after (company); our FY27E has no such charge'],
      ['Share capital', '11.11 crore shares of ₹10 since at least FY15; no issues, buybacks or splits', 'Per-share history is clean: no adjustment needed'],
    ], source: 'Screener.in; Business Standard (14-Nov-2018, 22-Feb-2019); FY24 performance highlights; company results releases (25-May-2026, 3-Aug-2026)' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: vehicle finance is a cyclical market where banks win on price and NBFCs on reach',
  blocks: [
    { p: 'Vehicle loans in India are made by banks, captive finance arms of manufacturers and NBFCs. Banks and captives have the cheapest money and dominate new cars and prime fleet operators. NBFCs such as Shriram Finance, Cholamandalam, M&M Financial and Sundaram Finance lend to smaller operators, first-time buyers and used vehicles, where knowing the borrower matters more than price. Demand follows freight volumes, infrastructure spending and the farm economy, so it is cyclical.' },
    { p: `In Q1FY27 the cycle was helping. PL describes the quarter as the strongest first quarter on record for vehicle sales after the GST cut of September 2025, "in sharp contrast to the flat to declining sector environment in Q1FY26". The risks named by management and brokers in August were a weak monsoon and the West Asia conflict (diesel prices), which hit truck operators' cash flows first.` },
    { callout: '**So what:** the industry is not growing faster than nominal GDP over a cycle; lenders win by gaining share or by taking more risk. Sundaram\'s choice for seventy years has been to take less risk and accept slower growth.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the GST boost reached the book, but less of it reached the CV franchise',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the vehicle up-cycle reach Sundaram Finance?', head: ['Test', 'Evidence (Q1FY27)', 'Verdict'], wide: [1], rows: [
      ['Disbursements', `₹${n0(Q1.disbursements)} cr, ${g(Q1.disbursements, Q1.disbPrev)} YoY`, 'Yes'],
      ['AUM', `₹${n0(Q1.aum)} cr, ${g(Q1.aum, Q1.aumPrev)} YoY; cars +${Q1.growthBySegment.car}%, tractors +${Q1.growthBySegment.tractor}%, CE +${Q1.growthBySegment.ce}%`, 'Yes'],
      ['Commercial vehicles', `CV disbursements +${Q1.cvDisbGrowth}% while industry CV volumes were robust (HSIE); MHCV AUM +${Q1.growthBySegment.mhcv}%, retail CV +${Q1.growthBySegment.retailCv}%`, 'Partly: share loss'],
      ['Mix shift', `Commercial lending and others: +${Q1.growthBySegment.commercialLendingOthers}% AUM, ${Q1.commercialLendingDisbShare}% of disbursements`, 'Growth comes from newer products'],
      ['Asset quality', `GS3 ${Q1.gs3}% vs ${C.quarterlyKpis[0].gs3}% a year earlier; collection efficiency ${Q1.currentCollections}%`, 'Yes, but Q1 rose from 1.44% in March'],
    ], source: 'Company release (3-Aug-2026); PL p1-2 and HSIE p5 (4-Aug-2026); GAM Research' } },
    { callout: '**Verdict: partly.** The book is growing at the fastest rate in two years and losses are low, so the tailwind is real. But it is reaching Sundaram through cars, equipment and business loans more than through trucks, where the company is choosing not to chase. That keeps risk low and growth at mid-teens.' },
  ],
};

module.exports = { business, history, industry, tailwind };
