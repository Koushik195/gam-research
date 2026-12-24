// Reliance Power report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./RPOWER.ctx');
const { C, F, A26, n0, n1, n2, bld } = X;
const G = C.business.generationFY26, RM = C.business.revenueMixFY26, DB = C.debt.bySubsidiary;

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'Two coal plants pay for everything: Sasan (3,960 MW) and Rosa (1,200 MW); the rest is small, stranded or still on paper',
  blocks: [
    { p: `${C.business.what} In FY26 the group generated ~${n0(A26.totalMu)} MU: Sasan ${n0(G.sasanMu)} MU (~${G.sasanPlf}% PLF), Rosa ${n0(G.rosaMu)} MU, the PV plant ${n2(G.pvMu)} MU and the CSP plant ${n2(G.cspMu)} MU. Revenue was ₹${n0(RM.total)} cr: ₹${n0(RM.saleOfEnergy)} cr from selling power and ₹${n0(RM.financeLeaseIncome)} cr of finance-lease income on Rosa (its PPA is accounted for as a lease). Revenue per unit generated was ₹${n2(A26.revPerKwh)}/kWh and EBITDA per unit ₹${n2(A26.ebitdaPerKwh)}/kWh, low numbers that reflect Sasan's very cheap bid tariff and captive coal.` },
    { exhibit: { type: 'table', title: 'The assets (30-Sep-2026)', head: ['Asset (company)', 'Capacity', 'Fuel / buyer', 'Debt at Mar-26 (₹ cr)', 'Status'], wide: [2, 4], rows: [
      ['Sasan UMPP (Sasan Power)', '3,960 MW (6 × 660 MW)', 'Captive pit-head coal (Moher, Moher-Amlohri Extension); long-term PPAs with state discoms', n0(DB.sasan), `Operating; ${n0(G.sasanMu)} MU, ~${G.sasanPlf}% PLF in FY26; ${G.sasanCoalMt} MT coal mined`],
      ['Rosa (Rosa Power Supply)', '1,200 MW (4 × 300 MW)', 'Coal India FSA; long-term PPA with UP discoms (PPA signed 2006)', n0(DB.rosa), `Operating; ${n0(G.rosaMu)} MU in FY26 (${n0(C.business.generationFY25.rosaMu)} MU in FY25)`],
      ['Dhursar solar PV (DSPPL)', '40 MW', 'Sun; sells to Reliance Infrastructure (promoter) under a long-term EPA', n0(DB.dhursarDSPPL), `Operating; ${n2(G.pvMu)} MU; ₹273 cr owed by Reliance Infra`],
      ['Rajasthan CSP (RSTEPL)', '100 MW', 'Concentrated solar; technology under-performed', n0(DB.rstepl), `Operating, ${n2(G.cspMu)} MU; loans in default; ₹382 cr impaired in FY26`],
      ['Wind, Tamil Nadu', '5 MW', 'Wind', '–', 'Attached by the ED (Q3FY26)'],
      ['Samalkot (SMPL)', '(planned gas CCGT, 3 × 754 MW)', 'No domestic gas', n0(DB.samalkotSMPL), 'Never ran; equipment for two modules under offer to AM Green; US Exim loan in dispute'],
      ['Solar + BESS (Reliance NU Suntech / NU Energies)', '930 MW + 465 MW/1,860 MWh (SECI); ~1,500 MWp + 4,000 MWh (SJVN)', '25-year PPA with SECI; SJVN awards', '–', 'Under development; no funding or commissioning date announced by 30-Sep-2026'],
      ['Bangladesh / Bhutan', '718 MW Meghnaghat (RBLPL, JERA 49%); 500 MW solar JV in Bhutan', 'Gas / solar', '–', 'Meghnaghat in operation since Jul-2025; Bhutan solar 50:50 via associate'],
    ], source: 'AR FY26 (Directors\' report, MD&A, notes 3.13, 33-37, 39, 10(b)); AR FY25' } },
    { callout: `**So what:** Sasan is roughly three-quarters of capacity and generation and, with its own coal, almost certainly most of the EBITDA (plant-wise profit is not disclosed). Everything else either earns little (Rosa, solar), loses money (CSP, Samalkot) or has not been built. An investor in Reliance Power is buying Sasan's cash flow after the group's debt and legal claims.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From India\'s most hyped IPO to a two-plant company: 2008-2026',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['2006-2007', 'Rosa PPA signed with UPPCL (2006); Sasan UMPP won in a competitive bid (2007)', 'The two plants that make up the business today'],
      ['Feb-2008', 'IPO', 'Raised money for a large multi-project pipeline; most of the pipeline was never built (Samalkot stranded without gas; Chitrangi, Shahapur and Dadri are now discontinued operations)'],
      ['2013-2015', 'First Sasan unit (2013); CSP plant commissioned (2014); Sasan fully commissioned (2015)', 'Revenue rose to ~₹10,300 cr by FY16-FY17'],
      ['FY19-FY20', 'Large exceptional charges (Screener other income incl. exceptional: −₹2,823 cr in FY19, −₹3,384 cr in FY20)', 'Losses of ₹2,952 cr (FY19) and ₹4,271 cr (FY20); promoter stake fell from 75% (Mar-17) to 19.3% (Mar-20) (Screener shareholding)'],
      ['Jul-2021 to May-2025', 'Preferential issues and warrant conversions', `Shares 280.5 cr → 413.58 cr (+47%); promoter stake rebuilt to 24.98%; ₹151 cr of FY25 warrant money adjusted against debt`],
      ['17-Sep-2024', 'VIPL (600 MW Butibori) handed to its lenders (pledge enforced); guarantee settled; IBC case withdrawn', '₹3,230 cr exceptional gain (FY25); ₹2,794 cr of borrowings left the group'],
      ['Nov-2024', 'SECI debarment over a fake bank guarantee (stayed by Delhi HC except for Reliance NU BESS); company says it was defrauded', 'Bidding risk; ED case followed'],
      ['Dec-2024 / 2025', 'SECI Tranche XVII award (930 MW solar + 465 MW BESS) and two SJVN awards', 'Pipeline with no funding yet'],
      ['Oct-2025 to Sep-2026', 'CFO arrested by the ED (Oct-2025); ED attachments; SEBI forensic audit; US Exim IBC application; CBI chargesheet', 'Stock −58% over 12 months; see Governance'],
      ['FY26', 'CSP plant impaired (₹382 cr); 34.32 cr warrants lapse (money forfeited)', 'FY26 loss ₹337 cr'],
    ], source: 'AR FY25 corporate overview; AR FY26 notes 33, 39, 43; company.json press sources; Screener.in shareholding' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian power: thermal still runs the grid; new money goes to solar plus storage',
  blocks: [
    { p: `${X.D.industry.demand} ${X.D.industry.economics}` },
    { p: `${X.D.industry.risks} ${X.D.competition}` },
    { callout: '**For Reliance Power:** the industry backdrop matters less than for most generators. Sasan and Rosa are contracted, and Sasan is so cheap that demand swings barely move it. The industry question is the new one: can a group with defaulted subsidiaries and enforcement cases raise ~₹10,000 cr+ at a cost that makes a ₹3.53/kWh solar-plus-storage contract pay?' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach the company?', title: 'Tailwind test: rising power demand reaches Reliance Power only through new projects it has not yet funded',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwinds and whether they reach Reliance Power', head: ['Tailwind', 'Reaches RPOWER?', 'Why'], wide: [2], rows: [
      ['Power demand growth', 'Barely', `Sasan already runs at ~87%; Rosa sells under a fixed PPA. We hold generation at ~${n0(bld[0].mu)} MU`],
      ['New thermal PPAs (states)', 'No', 'No new thermal project; no announced bid'],
      ['Solar + storage tenders', 'Not yet', 'Three awards (~1.9 GW AC, ~5,900 MWh); funding and commissioning not announced; we value them at nil'],
      ['Falling interest rates', 'Partly', 'Most debt is floating at 11-15%; refinancing at lower rates needs a better credit profile'],
      ['Coal availability', 'Neutral', 'Sasan has its own mine; Rosa has a Coal India FSA'],
    ], source: 'AR FY26; GAM Research' } },
    { callout: `**Verdict:** the sector tailwind does not reach today's earnings. Our EBITDA is flat at ₹${n0(F.ebitda[0])}-${n0(F.ebitda[2])} cr in FY27-29E. The equity case rests on debt reduction and on the legal overhang lifting, not on demand.` },
  ],
};

module.exports = { business, history, industry, tailwind };
