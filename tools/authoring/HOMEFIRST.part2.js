// Home First Finance report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./HOMEFIRST.ctx');
const { C, SG, Q1, QIP, n0, n1, n2, pc1, F, MU } = X;
const PF = C.portfolioJun26;

const business = {
  id: 'business', nav: 'What HomeFirst does', kicker: 'The business', title: 'A tech-led affordable-housing lender: ₹12 lakh loans to first-time buyers, underwritten centrally',
  blocks: [
    { p: `HomeFirst is a housing-finance company (HFC) regulated by the RBI and supervised by the National Housing Bank. It lends to families with monthly incomes below ₹50,000 who are buying or building their first home, mostly in tier-2 and tier-3 towns. At Jun-2026 its AUM was ₹${n0(Q1.aum)} cr: ${PF.housingLoansPct}% home loans, ${PF.lapPct}% loans against property (LAP) and ${PF.shopLoansPct}% shop loans. The average ticket is ₹${PF.avgTicketLakh} lakh; ${PF.salariedPct}% of the book is to salaried borrowers and ${100 - PF.salariedPct}% to the self-employed. The book is 100% floating-rate.` },
    { p: `The model is "hub and spoke": ${Q1.branches} branches and ${Q1.touchpoints} touchpoints source loans (through connectors, builders and walk-ins), while underwriting is centralised and data-driven (bureau data, account aggregator, bank-statement analysis), with loans approved within 48 hours. The company says it covers districts making up 80% of India's affordable-housing market. It had ${n0(Q1.employees)} employees (median age 26) at Jun-2026. Funding comes from 32 banks and institutions, the NHB (refinance) and, increasingly, from selling loans to banks (direct assignment) or lending jointly with them (co-lending).` },
    { exhibit: { type: 'tiles', title: 'HomeFirst at a glance (Jun-2026)', tiles: [
      { k: 'AUM', v: `₹${n0(Q1.aum)} cr`, d: `+${Q1.aumGrowthYoy}% yoy` },
      { k: 'Disbursements, Q1FY27', v: `₹${n0(Q1.disbursements)} cr`, d: `+${Q1.disbGrowthYoy}% yoy (record)` },
      { k: 'Spread (ex co-lending)', v: `${Q1.spreadExCl}%`, d: `yield ${Q1.portfolioYieldExCl}% − cost ${Q1.cob}%` },
      { k: 'Gross Stage 3', v: `${Q1.gs3}%`, d: `30+ DPD ${Q1.dpd30}%` },
      { k: 'ROA / ROE, Q1FY27', v: `${Q1.roa}% / ${Q1.roe}%`, d: `CRAR ${Q1.crar}%` },
    ], source: 'Q1FY27 presentation p3-5, p28-44; Q1 call' } },
    { callout: '**So what:** HomeFirst earns its high returns from the customer segment, not from leverage: borrowers with small, often partly informal incomes pay ~13% for a home loan, about 5 points more than a prime borrower at a bank, and the company keeps costs down with centralised, data-heavy underwriting. The risk is the mirror image: these borrowers are more exposed to job and income shocks, and the better ones are the first that banks try to refinance away.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Private-equity-built, listed in 2021, recapitalised in 2025; the founders\' backers are almost out',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['2010-11', 'Incorporated; lending starts in Gujarat', 'Gujarat is still 29% of AUM'],
      ['Pre-IPO', 'Backed by True North (majority holder) with Aether (a GIC affiliate); Warburg Pincus invested on 1-Oct-2020', 'Private-equity ownership; no family promoter'],
      ['Feb-2021', 'Listed on NSE and BSE', 'Own trading history starts; our window from 1-Apr-2021'],
      ['2022-23', 'PLR raised 25bp (Jul-22), 50bp (Dec-22), 50bp (Apr-23) as rates rose', 'Spread held above 5%; NII +45% in FY23'],
      ['11-Apr-2025', `QIP: ${n0(QIP.shares / 1e5)} lakh shares at ₹${QIP.price} (₹${n0(QIP.amountCr)} cr), 4.8% below the SEBI floor price; IFC took ~₹348 cr`, `Shares +${n1(X.dilutionPct)}%; equity +${n0(X.qipPctBook)}% of the Mar-25 net worth; book per share ₹280 → ₹373 (Jun-25); ROE 16.5% → 14.5%`],
      ['FY22-FY26', 'Private-equity holders reduce their stakes; promoter group 12.35% (Dec-25) → 6.98% (Mar-26)', 'Institutional register; True North 4.7%, Aether 2.3% left'],
      ['1-Jan-2026', 'PLR cut 10bp', 'Yield on AUM 11.0% (FY26) → 10.7% (Q1FY27 annualised)'],
      ['31-Aug-2026', 'CFO Nutan Patwari steps down after eight years', 'Successor not named by 30-Sep'],
    ], source: 'Q1FY27 presentation p6-8, p29; QIP allotment outcome (11-Apr-2025); Annual Report FY26; BSE shareholding pattern; Q1 call; Bar & Bench (IFC)' } },
    { p: `The QIP is the one corporate action that matters for valuation. It was priced at ${n2(X.qipPbAtIssue)}x the Mar-2025 book, so it raised book per share by a third and left HomeFirst with far more capital than it needed (CRAR 32.8% → 44.1%). That is good for safety and growth headroom, but it lowers ROE until the money is lent out, and it makes the stock's P/B history before and after Apr-2025 hard to compare. We handle this in the valuation chapter with a QIP-neutral P/B series.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Affordable housing finance: a large, under-served market where the best borrowers graduate to banks',
  blocks: [
    { p: 'Affordable housing finance serves families who need a home loan of roughly ₹5-25 lakh and often cannot show formal income documents. Banks find these loans costly to underwrite and collect, so specialist HFCs (Aavas, Aptus, Aadhar, HomeFirst, India Shelter and others) fill the gap at yields of ~13% (HomeFirst: 13.1% in Q1FY27), against 7.25-8% for a prime borrower today (HomeFirst CEO, Q4 call). The segment benefits from government support for housing and the priority-sector status of small home loans, which makes these loans attractive for banks to buy (direct assignment) or co-lend.' },
    { exhibit: { type: 'table', title: 'Listed housing-finance companies at the 30-Sep-2026 close', head: ['Company', 'Market cap (₹ cr)', 'P/B (x)', 'vs own 5-yr median', 'P/E (x)', 'ROE FY26'], rows: [...X.HFC_ALL, 'HOMEFIRST'].map(s => X.P[s]).map(r => [r.s === 'HOMEFIRST' ? '**Home First Finance**' : X.shortName(r.s), n0(r.mcapCr), n2(r.pb), X.MU.LISTED[r.s] ? `${pc1(r.move)} (since listing)` : pc1(r.move), r.pe ? n1(r.pe) : 'n.a.', `${n1(r.roe)}%`]), source: 'Screener.in (book value, P/E, balance sheet); NSE closes; GAM Research. Market cap = close × net worth ÷ book per share.' } },
    { callout: '**So what:** the specialist affordable lenders (Aavas, Aptus, HomeFirst) used to trade at 3.5-4x book; at 30-Sep-2026 they traded at 1.9-2.7x. The market has stopped paying for growth alone: it wants ROE, and these companies hold a lot of equity.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the housing tailwind reach HomeFirst? Yes, in volumes; less so in returns',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches HomeFirst?', 'Evidence'], wide: [2], rows: [
      ['Demand for first homes in smaller towns', 'Yes', `Disbursements +31% in Q1FY27 (record ₹${n0(Q1.disbursements)} cr); ~25% AUM growth guided for FY27`],
      ['Rising incomes and property prices', 'Yes, with a catch', 'Ticket sizes rising (avg ₹12.1 lakh); bigger loans bring borrowers closer to bank pricing'],
      ['Formalisation of credit (bureau, account aggregator)', 'Yes', '88% of borrowers have a credit history vs 74% three years ago (Q1 call); bureau score ~749'],
      ['Banks buying priority-sector loans', 'Yes', `Assignments of ₹285 cr in Q1 and ₹2,600 cr+ of AUM off-book; co-lending book ₹${n0(Q1.coLendingBook)} cr`],
      ['Falling interest rates', 'Neutral', `100% floating book: lower rates cut yields as well as funding costs (PLR −10bp from Jan-26); spread guided at 5.00-5.25%`],
      ['Sector valuation', 'No (headwind)', `Housing-finance P/B at a median ${pc1(X.factor)} to five-year medians at 30-Sep-2026`],
    ], source: 'Q1FY27 presentation and call; GAM Research' } },
    { callout: '**Verdict:** the volume tailwind is real and HomeFirst captures it. It does not lift returns: spreads are guided flat to slightly lower, opex is being reinvested in branches, and excess capital dilutes ROE. Growth turns into EPS of +{{F.epsGrowth.0|pct}} / +{{F.epsGrowth.1|pct}} / +{{F.epsGrowth.2|pct}} in our forecasts, roughly in line with AUM.' },
  ],
};

module.exports = { business, history, industry, tailwind };
