// Cupid report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CUPID.ctx');
const { C, D, F, A, n0, n1, FY26, BS, INV, PR, GD, ix } = X;
const PM = C.productMix, CA = C.corporateActions, CAP = C.capacity;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Cupid does: a certified condom and test-kit factory selling to the world\'s public-health buyers, now adding Indian shelves',
  blocks: [
    { p: `Cupid Ltd (Nashik; incorporated ${PR.incorporated}, listed on BSE in ${PR.bseListed} and on NSE on ${PR.nseListed}) makes natural-rubber-latex male condoms, female condoms, water-based lubricant and rapid in-vitro diagnostic (IVD) kits (pregnancy, HIV 1&2, hepatitis B, syphilis, malaria, dengue) at its plant in Sinnar. It sells to institutional buyers (UN agencies such as UNFPA, the Global Fund, PFSCM, MSI, PSI, the IDA Foundation and national health departments) by tender and through long-term supply agreements, to brand owners as an OEM, and to Indian consumers under its own brands (Cupid, Cupid Angel, CupiKIT, CupiSURE, NiVi, LiVi Home). The accounts show one segment ("Personal care"). Exports were ₹${n0(FY26.exports)} cr, ${FY26.exportsPct}% of FY26 revenue, with Africa the largest region.` },
    { exhibit: { type: 'table', title: 'Indicative revenue mix (₹ crore)', head: ['Product line', 'FY25', 'FY26', 'Growth', 'Share FY26', 'Route to market'], rows: [
      ['Male condoms', n1(PM.FY25.male), n1(PM.FY26.male), `+${Math.round((PM.FY26.male / PM.FY25.male - 1) * 100)}%`, `${Math.round(PM.FY26.male / FY26.revenue * 100)}%`, 'Tenders and programmes, OEM / private label, own brands'],
      ['Female condoms', n1(PM.FY25.female), n1(PM.FY26.female), `+${Math.round((PM.FY26.female / PM.FY25.female - 1) * 100)}%`, `${Math.round(PM.FY26.female / FY26.revenue * 100)}%`, 'Institutional, 50+ countries; prequalified latex product'],
      ['IVD kits and lubricants', n1(PM.FY25.ivd), n1(PM.FY26.ivd), `+${Math.round((PM.FY26.ivd / PM.FY25.ivd - 1) * 100)}%`, `${Math.round(PM.FY26.ivd / FY26.revenue * 100)}%`, 'Tenders, exports (30+ countries), domestic; FY25 = kits only'],
      ['New FMCG products', n1(PM.FY25.fmcg), n1(PM.FY26.fmcg), `+${Math.round((PM.FY26.fmcg / PM.FY25.fmcg - 1) * 100)}%`, `${Math.round(PM.FY26.fmcg / FY26.revenue * 100)}%`, 'India retail: 1.5 lakh+ outlets, 2,934+ modern-trade stores, e-commerce'],
      ['Other operating revenue', '–', n1(FY26.revenue - 351.06), '', '', 'Export incentives, scrap, currency gains'],
      { hl: true, cells: ['**Revenue from operations**', `**${n1(C.fy25.revenue)}**`, `**${n1(FY26.revenue)}**`, `**+${Math.round((FY26.revenue / C.fy25.revenue - 1) * 100)}%**`, '**100%**', ''] },
    ], source: 'Q1FY26 presentation (8-Aug-2025) for FY25; Q4FY26 presentation (15-May-2026) for FY26; AR FY26 note 26. The company calls the split "indicative".' } },
    { callout: `**So what:** about three-quarters of revenue is sold to institutions that buy only from prequalified factories, at tender prices, in lumps. The fastest-growing quarter of the business (FMCG) is the opposite: branded, small-ticket, competitive and new. The investment case is a bet on the second without losing the economics of the first.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a founder-built exporter, sold in 2023; since then three share-count changes, an equity raise and a ₹332 cr retail bet',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['1993-1996', 'Incorporated in Nashik; BSE listing (1995); commercial production', '–'],
      ['2010-2012', 'Female condom launched; WHO/UNFPA prequalification for the female condom (2012)', 'Opened UN programme demand for female condoms'],
      ['2015', 'US$16.3 mn order from South Africa\'s National Department of Health', 'One order the size of a year\'s revenue: the tender pattern'],
      ['16-Sep-2016', 'Listed on NSE', '–'],
      ['Oct-2018', 'Bonus issue', 'Share count up; per-share history restated'],
      ['2023', 'Founders (Garg family) sell control: Aditya Kumar Halwasiya and Columbia Petro Chem acquire 41.84%', 'New strategy: FMCG, IVD, capacity, acquisitions'],
      ['FY24', 'Convertible warrants issued on a preferential basis (EOGM 21-Feb-2024); FMCG range launched', `Equity up ~₹${n0(A.reserves[ix('FY24')] - A.reserves[ix('FY23')])} cr in FY24 (reserves); cash raised`],
      ['18-Nov-2024', 'Cupid Invesco Limited (UAE) set up as a wholly owned subsidiary', 'Immaterial; standalone = consolidated'],
      ['FY25', '1:1 bonus', 'Equity capital ₹13.4 cr → ₹26.9 cr'],
      ['Mar-2026', 'Split to ₹1 face value and 4:1 bonus (record date 9-Mar-2026)', `Shares 134.47 cr; FY26 EPS ₹0.81`],
      ['Mar-Jul 2026', `₹${n1(INV.baazar.commitment)} cr commitment to Baazar Style Retail warrants (₹${n1(INV.baazar.deployedApr26 + INV.baazar.deployedMay26)} cr paid in Apr-May 2026); USD 5 mn more into the GII Healthcare Fund (29-Jul-2026)`, 'Cash moved into equity stakes; fair-value swings go through OCI'],
      ['Jul-Sep 2026', 'BSE Group A (11-Jul-2026); FY27 guidance raised (Aug-2026); Nifty Smallcap 250 inclusion reported (30-Sep-2026)', 'Index and retail flows'],
    ], source: 'Q1FY26 presentation (8-Aug-2025) timeline; AR FY26; Q4FY26 presentation; NSE circulars; Business Standard (15-Sep-2016); Sahi (26-Aug-2026); TradeBrains (30-Sep-2026)' } },
    { callout: '**Impact on the numbers:** every per-share figure in this report is on today\'s 134.47 cr shares (Screener restates history for bonuses and splits). The FY24 warrant issue raised equity above book; the FY26 bonus and split did not change value. Bonus- and split-adjusted, the share price was ~₹2 in April 2021.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a commodity product behind a certification gate; Cupid sells mostly on the gated side',
  blocks: [
    { p: `${D.industry.summary} ${D.industry.femaleCondomMarket}` },
    { bullets: [
      '**Who buys.** Public-health programmes (HIV prevention, family planning) buy condoms in very large lots and distribute them free or subsidised. They buy only from prequalified factories, so the field is short; price and delivery record then decide the tender.',
      `**Who competes.** ${D.industry.rivals}`,
      '**What drives demand.** Donor and government budgets for HIV and family planning, tender calendars, and in India rising retail use of condoms and personal-care products. Donor budgets are a risk as well as a driver: a cut by a large donor reaches suppliers within a tender cycle.',
      `**Capacity.** Cupid makes ~480 mn male condoms a year at Sinnar (Aug-2025 presentation); Palava is to take it to ~1.25 bn male and ~125 mn female condoms (${CAP.addition}).`,
    ] },
    { callout: '**So what:** prequalification protects the margin but not the volume: volume comes in tender-sized lumps, and the buyers are few, large and price-sensitive. The retail market is open to anyone and dominated by much larger brands.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Cupid? The certification tailwind, yes; the Indian consumption tailwind, not yet proven',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Cupid?', 'Evidence'], wide: [2], rows: [
      ['Global demand for prequalified female condoms and a second nitrile source', 'Yes, partly', `Female condoms +${Math.round((C.productMix.FY26.female / C.productMix.FY25.female - 1) * 100)}% in FY26; nitrile product in development, not yet prequalified`],
      ['Multi-year institutional programmes (PFSCM, national tenders)', 'Yes', 'Exports +122% in FY26; long-term supply contract with PFSCM (value not disclosed)'],
      ['Weak rupee', 'Yes, but it can reverse', '"Elevated USD/INR levels supporting export realisations" (Q4FY26 presentation)'],
      ['Indian personal-care consumption', 'Not yet', `FMCG ₹${n0(C.productMix.FY26.fmcg)} cr in FY26 (24% of revenue); FY27 growth rests on Baazar Style stores`],
      ['Diagnostics in public health', 'Small so far', `IVD and lubricants ₹${n0(C.productMix.FY26.ivd)} cr; CE-IVDR approvals in FY26`],
    ], source: 'Company presentations (Aug-2025, May-2026); AR FY26' } },
    { callout: '**Verdict:** the tailwinds that reach Cupid are the institutional ones, which are lumpy and partly currency-driven. The consumer tailwind that would justify a consumer-company multiple has yet to show up in Cupid\'s own numbers.' },
  ],
};

module.exports = { business, history, industry, tailwind };
