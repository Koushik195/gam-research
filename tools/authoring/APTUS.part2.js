// Aptus report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./APTUS.ctx');
const { C, SG, F26, Q1, n0, n1, pc, P, HFC, shortName, price } = X;
const ST = SG.states, tot = k => ST.reduce((s, r) => s + r[k], 0);
const g = r => (r.FY26 / r.FY25 - 1) * 100;

const business = {
  id: 'business', nav: 'What Aptus does', kicker: 'The business', title: 'Small home and business loans to self-employed families in small-town South India',
  blocks: [
    { p: `Aptus Value Housing Finance lends to people banks find hard to underwrite: self-employed, low-income families in tier-2 to tier-4 towns, mostly first-time home buyers with real but undocumented income (80% of customers self-employed, 74% low-income). The average loan is ₹9-10 lakh, secured on the borrower's own home at a loan-to-value of about 40%, and repaid over 8-10 years. Founded in Chennai in 2009 by M. Anandan, it had ₹${n0(F26.aum)} cr of AUM, 1.88 lakh customers and 339 branches in six states and one union territory in Mar-2026 (372 branches by Jun-2026): Tamil Nadu, Andhra Pradesh, Telangana and Karnataka, plus Odisha and Maharashtra since FY24.` },
    { p: `It is "one company with two businesses" (MD, 1-Aug-2026 call). The listed housing-finance company (HFC) held ₹${n0(SG.annual[0].hfc)} cr of AUM in Mar-2026: about two-thirds home loans, the rest "quasi-home loans" (loans against the borrower's house used partly for business), top-ups and insurance loans. Its wholly owned NBFC, Aptus Finance India, held ₹${n0(SG.annual[0].nbfc)} cr of small-business loans (SBL), also secured on property. The split exists because an HFC must keep most of its assets in housing; the NBFC carries the higher-yield business loans. Origination, credit, legal and technical checks and collections are all done by its own ~3,800 staff, with no outsourced sales agents until a small connector channel started in FY26 (8% of Q1FY27 disbursements).` },
    { exhibit: { type: 'table', title: 'Two entities, one customer', head: ['', 'Housing finance company', 'NBFC (Aptus Finance India)'], rows: [
      ['AUM, Mar-2026', `₹${n0(SG.annual[0].hfc)} cr (71%)`, `₹${n0(SG.annual[0].nbfc)} cr (29%)`],
      ['Products', 'Home loans (~67%), quasi-home loans, top-ups, insurance loans', 'Small-business loans against property'],
      ['Growth', `+18% in FY26; +${Q1.hfcGrowth}% YoY in Q1FY27`, `+29% in FY26; +${Q1.nbfcGrowth}% YoY in Q1FY27`],
      ['Collection efficiency, Q1FY27', `${Q1.ceHfc}%`, `${Q1.ceNbfc}%`],
      ['Credit cost, Q1FY27 (annualised)', `${Q1.creditCostHfc}%`, `${Q1.creditCostNbfc}%`],
      ['Average ticket (₹ lakh)', 'Home loan 9.7, quasi-home loan 9.4', 'Small-business loan 8.9'],
    ], source: 'Q4FY26 presentation p13, p23; Q1FY27 call (1-Aug-2026) p4-5, p14' } },
    { callout: '**Why it earns so much:** Aptus charges ~17% (company portfolio yield) to borrowers who would otherwise pay 24%+ to informal lenders, funds itself at ~8% with an AA rating, spends ~2.7% of AUM on its own staff and branches and has lost ~0.3-0.5% a year. That leaves a pre-tax return on assets of ~10% (FY26: 10.1% on average AUM). Few Indian lenders come close.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From one Chennai branch to ₹13,000 crore: IPO in 2021, private-equity backer gone in 2025',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'Event', 'What it did to the numbers'], wide: [1, 2], rows: [
      ['2009-2014', 'Founded in Chennai by M. Anandan; profitable from FY12; private-equity money from FY12 (WestBridge became the largest investor)', 'Equity-funded growth; leverage kept low from the start'],
      ['FY20', 'AUM crosses ₹3,000 cr; equity raised pre-IPO', 'Net worth jumped from ₹699 cr to ₹1,709 cr (Screener)'],
      ['Aug-2021', 'IPO at ₹353 (₹2,780 cr, mostly an offer for sale; price band ₹346-353); listed 24-Aug-2021 at ₹333 on NSE, 5.7% below the issue price', 'Net worth ₹1,980 cr → ₹2,916 cr in FY22 (₹370 cr of profit; the rest is our inference of the net fresh issue); AUM ÷ equity fell to 1.8x'],
      ['FY23-FY24', 'First interim dividend (Nov-2022); first branches in Odisha and Maharashtra (₹20 cr AUM by Mar-2024)', 'Two interim dividends a year since; ₹225 cr paid in each of FY25 and FY26'],
      ['FY26', 'Credit rating upgraded to AA Stable by ICRA and CARE; ROE crossed 20%', 'Cost of borrowing 8.6% → 8.3% (FY25 → FY26)'],
      ['Jul-2025', 'Stopped sanctioning loans below ₹7 lakh to lift customer quality', 'Disbursement growth slowed (Q2FY26 +3%, Q3FY26 +11% YoY by Citi\'s count) before recovering to +17% in Q4FY26 and +36% in Q1FY27'],
      ['Jun-2025', 'WestBridge Crossover Fund (promoter group) sold ~12.4% for ~₹1,906 cr in the open market (PTI)', 'No effect on the company\'s capital; promoter holding 52.99% → 40.37% (Jun-2025)'],
      ['4-Sep-2025', 'WestBridge sold a further 12.2% (6.10 cr shares at ₹328.85, ₹2,006 cr) in block deals to 24 institutions incl. Goldman Sachs, Allianz Global, Kotak MF, ICICI Pru MF (PTI); then exited fully', 'Promoter group 23.87% (Sep-2025); WestBridge\'s two nominee directors resigned on 25-Sep-2025'],
      ['FY26', 'Direct assignment of loans to banks scaled up', 'Gain on derecognition ₹122 cr vs ₹16 cr in FY25: ~10% of FY26 profit before tax'],
    ], source: 'Company presentations; Annual Report FY2025-26 (directors\' report, note 19); Business Standard (24-Aug-2021); PTI via Outlook Business (5-Sep-2025); Screener.in' } },
    { p: `**What WestBridge's exit means.** WestBridge Capital backed Aptus from its early years and held 28.59% at Mar-2025 (annual report). It sold all of it between June and September 2025, the September block at ₹328.85 a share; the buyers were long-only funds and insurers, which is why foreign and domestic institutions now own ~60% of the company. The founder's own holding barely moved (19.24% → 19.20%); his wife Padma Anandan's holding fell from 3.20% to 2.69% in FY26 (annual report; we did not find the disclosure of how). The promoter group's 23.9% is now essentially the founder family. With no large holder left to sell, the overhang that hung over the stock in 2024-25 has gone; at ₹${n0(price)} on 30-Sep-2026 the stock was ~30% below the prices WestBridge sold at.` },
    { p: 'The promoter holding also fell in 2024, from 61.1% (Mar-2024) to 54.09% (Jun-2024) and 52.99% (Dec-2024). The annual report shows WestBridge\'s own count rising in FY25 (+5.88% "change"), which suggests holdings moved between WestBridge entities; we found no disclosure that explains the 2024 fall and do not say who sold.' },
  ],
};

const hfcRows = HFC.map(s => P[s]).filter(p => p.pb != null).sort((a, c) => c.roe - a.roe);
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Affordable housing finance: a large, under-served market where returns beat prime lenders',
  blocks: [
    { p: 'India\'s affordable-housing lenders (loans of roughly ₹5-25 lakh to lower-income, often self-employed families) sit between banks, which serve salaried prime borrowers with documented incomes, and informal moneylenders. The listed ones (Aavas, Home First, Aadhar, Aptus, India Shelter, plus Can Fin Homes at the salaried end) charge more and earn higher returns on assets than prime lenders such as LIC Housing, PNB Housing and Bajaj Housing; Aptus is at the extreme, with a 17% portfolio yield and a 7.9% ROA in FY26. Systematix, initiating on the sector on 31-Aug-2026, argued that mortgage penetration is low, the lower-ticket market is large, competition concerns have eased, and most stocks trade at or below one standard deviation under their historical valuations.' },
    { exhibit: { type: 'table', title: 'Listed housing-finance companies at the 30-Sep-2026 close', head: ['Company', 'Segment', 'P/B (x)', 'P/E (x)', 'ROE FY26'], rows: [...hfcRows, P.APTUS].map(p => [p.symbol === 'APTUS' ? '**Aptus Value Housing**' : shortName(p.symbol), { LICHSGFIN: 'Prime (PSU)', PNBHOUSING: 'Prime + affordable', CANFINHOME: 'Salaried, smaller tickets', AAVAS: 'Affordable, North/West', HOMEFIRST: 'Affordable, salaried-led', AADHARHFC: 'Affordable, pan-India', BAJAJHFL: 'Prime', APTUS: 'Affordable, self-employed, South' }[p.symbol], n1(p.pb), p.pe != null ? n1(p.pe) : 'n.a.', `${n1(p.roe)}%`]), source: 'Screener.in (trailing multiples scaled to the NSE close on 30-Sep-2026; ROE = FY26 profit ÷ average net worth), GAM Research' } },
    { callout: '**Where Aptus sits:** the highest ROE in the group on the lowest leverage, and at the 30-Sep close a P/E below every affordable peer. The market is not paying for the returns, because growth has slowed from 25-30% to ~21% and bad loans have edged up.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the affordable-housing tailwind reach Aptus? Yes, but mostly in its own four states',
  blocks: [
    { exhibit: { type: 'table', title: 'AUM by state (₹ crore)', head: ['State', 'FY23', 'FY24', 'FY25', 'FY26', 'FY26 growth', 'Share FY26'], rows: [
      ...ST.map(r => [r.state, n0(r.FY23), n0(r.FY24), n0(r.FY25), n0(r.FY26), pc(g(r)), `${n1(r.FY26 / tot('FY26') * 100)}%`]),
      ['**Total**', n0(tot('FY23')), n0(tot('FY24')), n0(tot('FY25')), n0(tot('FY26')), pc((tot('FY26') / tot('FY25') - 1) * 100), '100%'],
    ], source: 'Q4FY26 presentation p14 (Odisha & Maharashtra FY23 shown as nil)' } },
    { p: `Demand is not the constraint: disbursements rose 36% YoY in Q1FY27 and 25% in July, and the customer base grows ~20% a year (chairman). The constraints are people and geography. Andhra Pradesh and Tamil Nadu are ${n1((ST[0].FY26 + ST[1].FY26) / tot('FY26') * 100)}% of AUM; Tamil Nadu, the home state, grew only ${pc(g(ST[1]))} in FY26 because rivals poach field staff (field attrition 40-45%). The new states, Maharashtra and Odisha, are ₹${Q1.newStatesBook} cr (${Q1.newStatesPct}%) after three years. So the industry tailwind reaches Aptus, but its growth depends on opening 60-70 branches a year in contiguous districts and keeping staff, not on the market.` },
    { callout: '**Verdict:** a real tailwind, captured through branch expansion in a few states. The 22-24% FY27 guidance needs the new branches to ramp up quickly; Q1 (21% AUM growth) ran just below it.' },
  ],
};

module.exports = { business, history, industry, tailwind };
