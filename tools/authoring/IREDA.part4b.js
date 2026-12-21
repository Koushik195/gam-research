// IREDA report, part 4b: government ownership and policy (DIPAM, dividends, subsidiaries), competitive advantage,
// Q1FY27 and the outlook, earnings quality.
const X = require('./IREDA.ctx');
const { C, F, F26, Q1, CAP, n0, n1, n2, ke } = X;
const SUB = C.subsidiaries;

const government = {
  id: 'government', nav: 'The government as owner', kicker: 'Owner & policy', title: 'The government as owner: cheap funding and a mandate, in return for dividends on demand and slow appointments',
  blocks: [
    { p: `The Government of India owns ${CAP.goiStakePct}% through MNRE. That is worth a lot: it is why IREDA is rated AAA on a 3.5% Stage 3 book, why its bonds qualify for 54EC tax relief, why multilateral lenders lend to it, and why it implements schemes such as PM-KUSUM. The costs are less visible. **Dividends** are set by the Department of Investment and Public Asset Management (DIPAM): IREDA paid none for FY20-FY25 while it grew, but for FY26 DIPAM declined a full exemption and set 20% of profit (₹1.35 a share, ₹379 cr); the norm for government-owned NBFCs is 30%. **Appointments** are slow: the chairman's term ended on 30-Jun-2026 and the CFO holds the post as additional charge; the annual report records that the board lacked the required number of independent directors, which only the government can appoint. **Mandate**: the company's objects were widened in FY26 to carbon capture, nuclear, green buildings and data centres, which adds options and risks.` },
    { exhibit: { type: 'table', title: 'Subsidiaries and new businesses', head: ['Entity', 'Status at 30-Sep-2026', 'What it adds'], wide: [1, 2], rows: [
      ['IREDA Global Green Energy Finance IFSC Ltd (GIFT City)', 'Registered Feb-2025; ₹26 cr invested; FY26 PAT ₹0.67 cr, net worth ₹30 cr; USD 30 mn borrowed; first loan USD 22.5 mn to a 100 MWac solar plant in Zambia', 'Dollar lending at home and abroad; small for years'],
      ['Retail lending subsidiary (rooftop solar, consumers)', 'DIPAM and MNRE approved (Oct-2024); RBI no-objection awaited', 'Option on PM Surya Ghar rooftop demand'],
      ['5% stakes in GMR Upper Karnali Hydro and Karnali Transmission (Nepal)', 'RBI approved May-2025; CEA cleared Sep-2025', 'Strategic, cross-border; small'],
    ], source: 'AR FY26' } },
    { callout: '**So what:** government ownership lowers IREDA\'s cost of funds and keeps its franchise; it also means minority shareholders do not set dividends, board composition or the mandate. A higher payout (30% instead of 20%) would cut book growth by ~1.5pp a year; a further government stake sale (it has room for 3.76pp more dilution in the QIP, and could sell down to 51%) is a supply overhang.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: funding and specialism are real; pricing power and underwriting are not',
  blocks: [
    { p: `A lender's moat shows up as returns above its cost of capital through a cycle. IREDA's ROE was 8-13% in FY19-FY21 (the bad-loan years) and 15-18% in FY22-FY26, against our ${n1(ke)}% cost of equity: below it in the last cycle, a little above it since. We test where an edge might come from.` },
    { verdicts: [
      ['Funding (AAA, government, multilaterals, 54EC)', 'Advantage', 'Cost of borrowings ~7.1%; five AAA ratings; JICA and EIB lines; 54EC status.', 'Durable while the government owns it.'],
      ['Sector specialism', 'Advantage', '39 years of renewable lending; technical appraisal; first lender to new categories (storage, green hydrogen, cells).', 'Gets it into new segments early, before the banks; that is also where the risk is.'],
      ['Low costs', 'Advantage', 'Operating costs ~0.37% of loans, ~10% of income.', 'Structural: few, large loans.'],
      ['Pricing power', 'Disadvantage', 'Spread ~2.3-2.5%; banks refinance operating projects cheaper; PFC and REC compete for big loans.', 'IREDA cannot widen its margin; competition is on price.'],
      ['Underwriting', 'Mixed', 'Stage 3 ~10% (FY20), 2.4% (FY24), 3.8% (Jun-26); two frauds in FY26; strong recoveries record.', 'Losses are lumpy; the FY26 frauds point to gaps in monitoring, now being fixed.'],
      ['Scale and diversification', 'Disadvantage', 'Top 20 borrowers 43% of loans; one sector.', 'One or two defaults move a year\'s profit.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Company presentations and annual reports; GAM Research' },
    { callout: '**Honest verdict:** IREDA has a narrow moat in funding and specialism, which lets it earn a mid-teens ROE in good years with a thin spread. It has no pricing power and its loss record is lumpy. That is a business worth around book value plus a premium for growth, not the 4-6x book the market paid in 2024.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: profit +37% on a weak base, but sanctions −71% and ₹418 cr of provisions',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Q4FY26', 'Comment'], wide: [5], rows: [
      ['Loans outstanding', n0(Q1.loanBook), '79,941', '+18.8%', '93,069', '+2.0% QoQ; state-utility loans repaid'],
      ['Sanctions', n0(Q1.sanctions), n0(Q1.sanctionsQ1fy26), '−71%', '', 'Deliberate caution in over-supplied segments'],
      ['Disbursements', n0(Q1.disbursements), n0(Q1.disbursementsQ1fy26), '−6%', '', ''],
      ['Net interest income', n1(Q1.nii), '690.5', '+24%', '897.5', 'Lower funding cost; QIP equity'],
      ['Provisions', n1(Q1.provisions), '362.6', '+15%', '215.3', 'Cover on Stage 3 raised to 68.2%'],
      ['Net profit', n1(Q1.pat), '246.6', '+37%', '492.8', 'Q1FY26 was hit by the AP-group NPA'],
      ['Gross / net NPA', `${Q1.gnpa}% / ${Q1.nnpa}%`, '4.13% / 2.06%', '', '3.49% / 1.29%', `₹${n0(Q1.slippageCr)} cr of new NPAs, ₹${n0(Q1.recoveriesCr)} cr recovered`],
      ['CRAR', `${Q1.crar}%`, '19.58%', '', '20.59%', ''],
    ], source: 'Q1FY27 presentation (3-Aug-2026); ICICI Securities result update (4-Aug-2026) for the P&L lines' } },
    { p: 'IREDA gives no numeric guidance for loan growth, credit cost or margins in the documents we hold, and we found no transcript of the Q4FY26 or Q1FY27 calls (gap). What management said publicly: at the AGM (29-Sep-2026) it cited a 29% loan CAGR since FY22 and ~31% profit growth, and named battery and pumped storage, green hydrogen, smart meters and lending abroad through GIFT City as priorities. Its FY26 performance agreement with MNRE set a revenue target of ₹8,200 cr, which it beat (₹8,309 cr). The FY27 agreement had not been published by 30-Sep.' },
    { callout: `**Our read:** the quarter says the company is choosing balance-sheet repair over growth for now: provisions up, cover up, sanctions down. That is sensible but it caps FY27. We assume growth picks up from H2FY27 and model FY27E profit of ₹{{F.pat.0|num}} cr (+{{F.patGrowth.0|pct}}), which needs ~₹555 cr a quarter in Q2-Q4 against ₹338 cr in Q1 and ₹493 cr in Q4FY26.` },
  ],
};

const earningsQuality = {
  id: 'earningsQuality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audits and conservative cover now, but court-stay classification and recovery income flatter some years',
  blocks: [
    { verdicts: [
      ['Court-stay accounts kept in Stage 2', 'Watch', `Accounts >90 days overdue but protected by court stays were held in Stage 2 (₹${n0(C.stressed.courtStay.FY25[1])} cr in FY25, ₹${n0(C.stressed.courtStay.FY26[1])} cr in FY26) with income on a cash basis and ECL of 53-60%.`, 'Reported NPA was understated by up to ~1.6pp of loans in FY25; the FY26 move to NPA was a reclassification, not new stress.'],
      ['Recovery income in interest income', 'Watch', `FY26 included ~₹184 cr of interest recovered on bad loans (₹141 cr of recoveries + ₹43 cr from the AP-group OTS).`, 'About 0.2pp of yield; not repeatable at that level. We exclude it from FY27E.'],
      ['Provision cover', 'Good', 'Stage 3 cover 45% (Mar-25) → 64% (Mar-26) → 68% (Jun-26); impairment reserve of ₹300 cr held for the gap to RBI norms.', 'Conservative now; leaves room for write-backs on resolution.'],
      ['Foreign-exchange and derivative items', 'Neutral', `FX translation loss ₹${n0(F26.fxLoss)} cr (in costs); fair-value gain on derivatives ₹${n0(F26.fvGainsDerivatives)} cr (in income) in FY26.`, 'Roughly offset; small.'],
      ['Tax', 'Good', 'Effective ~20% via the special-reserve deduction (₹466 cr transferred in FY26); deferred-tax credit on provisions.', 'Sustainable while the deduction stays.'],
      ['Frauds and controls', 'Watch', 'Gensol and Hetero frauds; a forged bank guarantee; new Entity Appraisal and Stressed Asset Management divisions set up.', 'Controls are being tightened after the fact.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Earnings-quality checklist', source: 'AR FY25-FY26 (notes to accounts, directors\' report)' },
  ],
};

module.exports = { government, moat, guidance, earningsQuality };
