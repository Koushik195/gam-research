// NSDL (544467) report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./544467.ctx');
const { C, D, n0, n1, FY26, Q1, SA } = X;
const P = C.profile, DF = X.SG.depositoryRevenueFY.FY26, sh = v => Math.round(v / DF.total * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `India's first and largest depository: ${P.custodyShare}% of custody value, ${P.dematAccountsMn} mn accounts, ${n0(P.issuers)} issuers`,
  blocks: [
    { p: `A **depository** holds shares, bonds and fund units in electronic (demat) form and records every change of ownership. India has two: NSDL (set up in 1996 by IDBI, UTI and NSE) and CDSL (promoted by BSE). Investors do not deal with NSDL directly; they open accounts through **depository participants (DPs)**: banks, brokers and custodians (${P.dps} at Jun-2026). NSDL is where institutions, foreign investors, banks and most companies keep their securities, so it holds **${P.custodyShare}% of the value in custody (₹${P.custodyValueLakhCr} lakh crore)** even though it has only ~20% of accounts. CDSL is where most new retail investors land through discount brokers.` },
    { p: `**How it earns (depository, FY26 ₹${n0(DF.total)} cr):** *annual custody fees* from issuers on their securities and folios, and from DPs and funds (₹${n0(DF.custody)} cr, ${sh(DF.custody)}%: the annuity); *corporate-action and IPO fees* (₹${n0(DF.caIpo)} cr, ${sh(DF.caIpo)}%); *settlement fees* per debit (₹${n0(DF.settlement)} cr, ${sh(DF.settlement)}%); *pledge fees* (₹${n0(DF.pledge)} cr, ${sh(DF.pledge)}%, rising with margin-trading finance); *e-voting* (₹${n0(DF.evoting)} cr, ${sh(DF.evoting)}%); and *other transaction charges* (joining fees from newly admitted companies, CAS and data; ₹${n0(DF.otherTxn)} cr, ${sh(DF.otherTxn)}%). SEBI regulates the prices. **Two subsidiaries:** *NSDL Database Management (NDML)*, 100%: a KYC registration agency (${P.ndmlKycMn} mn records), the insurance repository (${P.ndmlPoliciesMn} mn policies), SEZ Online for the commerce ministry, the National Skills Registry and an RTA (₹${n0(SA[2].dmRev)} cr revenue in FY26). *NSDL Payments Bank (NPBL)*, 95.05% (Protean eGov 4.95%): micro-ATM and Aadhaar cash withdrawals through business correspondents, UPI acquiring, cash management, cards and savings accounts (₹${n0(SA[2].bsRev)} cr).` },
    { pair: [
      { type: 'donut', title: 'Depository revenue FY26: custody is half', unit: '₹ crore, standalone', x: ['Custody', 'Corporate actions / IPO', 'Settlement', 'Pledge', 'e-Voting', 'Other transaction'], series: [{ name: 'FY26', values: [DF.custody, DF.caIpo, DF.settlement, DF.pledge, DF.evoting, DF.otherTxn].map(Math.round), fmt: 'num' }], source: 'Q4FY26 deck p.17' },
      { type: 'donut', title: 'Group revenue FY26: the bank is half', unit: '₹ crore, segment revenue', x: ['Depository', 'NDML', 'Payments bank'], series: [{ name: 'FY26', values: [SA[2].dpRev, SA[2].dmRev, SA[2].bsRev].map(Math.round), fmt: 'num' }], source: 'AR FY26 p.262' },
    ] },
    { callout: `**Who runs it.** NSDL has **no promoter**. It is a SEBI-regulated market infrastructure institution: its chairman and four other directors are Public Interest Directors approved by SEBI, and the MD & CEO, Vijay Chandok (ex-MD & CEO of ICICI Securities), joined in Nov-2024. The largest holders are NSE and IDBI Bank (15% each).` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From dematerialisation in 1996 to an all-OFS IPO in 2025',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h.date, h.what, h.src]), source: 'Company decks, AR FY26, IPO summaries' } },
    { p: `**The IPO raised no money for NSDL.** It was an offer for sale of ${C.ipo.sharesCr} crore shares (₹${n0(C.ipo.sizeCr)} cr at ₹${C.ipo.price}) by ${C.ipo.sellers}; it was ${C.ipo.subscription}x subscribed and listed on BSE only on 6-Aug-2025 at ₹${C.ipo.listingPrice}. NSE went from ${C.ipo.nseFrom}% to ${C.ipo.nseTo}% and IDBI Bank from ${C.ipo.idbiFrom}% to ${C.ipo.idbiTo}%. The stock ran to ~₹1,425 within weeks and has since lost almost half: the 30-Sep-2026 close of ₹${X.price} is 5% below the IPO price.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `Indian capital markets: ${D.industry.dematIndustryCr} crore demat accounts (+${D.industry.dematGrowth}%), but a weak FY26 for trading and IPOs`,
  blocks: [
    { p: `A depository's revenue grows with three things: **the value it holds** (custody), **the number of issuers and accounts**, and **activity** (settlements, pledges, IPOs, corporate actions, AGMs). Accounts keep growing: the industry crossed ${D.industry.dematIndustryCr} crore demat accounts at Jun-2026 (+${D.industry.dematGrowth}% YoY), with ~${D.industry.dematAddedQ1Lakh} lakh added in Q1FY27 (Q1FY27 call). Activity was weak in FY26: the West Asia conflict, foreign selling for three quarters and few large IPOs; NSDL's settlement fees fell 17% and IPO/corporate-action fees 19% in FY26. Custody kept compounding (+36%) because unlisted companies are moving their shares into demat: NSDL onboarded ~33,000 in FY25 and ~30,000 in FY26 (Q1FY27 call) and has over 70% of unlisted equity issuers.` },
    { pair: [
      { type: 'column', title: 'Share of net new demat accounts is rising', unit: 'NSDL share of industry net additions in the quarter (%)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Share', values: [C.profile.netAddShareQ1FY26, C.profile.netAddShareQ4, C.profile.netAddShareQ1], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.10; Q1FY27 call' },
      { type: 'column', title: 'Activity fees follow the market', unit: 'Standalone, ₹ crore a quarter', x: X.SQ.filter(q => q.custody).map(q => q.q), series: [{ name: 'Corporate actions / IPO', values: X.SQ.filter(q => q.custody).map(q => q.caIpo), fmt: 'num' }, { name: 'Settlement', values: X.SQ.filter(q => q.custody).map(q => q.settlement), fmt: 'num' }, { name: 'e-Voting', values: X.SQ.filter(q => q.custody).map(q => q.evoting), fmt: 'num' }], labels: 'none', source: 'Quarterly decks' },
    ] },
    { callout: "**Competition.** It is a duopoly, and the two depositories compete for DPs and accounts rather than on price, since fees are regulated. CDSL has most of the accounts (about four in five) because discount brokers chose it; NSDL has most of the value. NSDL is trying to win new brokers with APIs, the Youth and Women plans (zero settlement charges for three years) and 21 new DPs in FY26, most of them exclusive to NSDL (Q1FY27 call). In KYC (NDML) it competes with the other registration agencies, including CDSL's, CAMS' and KFin's (MOSL initiation); in payments, with every bank and fintech." },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does India\'s investing boom reach NSDL? Mostly through custody, less through accounts',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches NSDL?', 'Evidence'], wide: [2], rows: [
      ['More investors (demat accounts)', 'Partly', `Industry +${D.industry.dematGrowth}%; NSDL takes ${C.profile.netAddShareQ1}% of net additions (rising), but CDSL takes the rest`],
      ['Higher market value and more issuers', 'Yes', `Custody fees +36% in FY26 and +${Q1.standalone.custodyGrowth}% in Q1FY27; ${n0(C.profile.issuers)} issuers, ${C.profile.unlistedShareEquity}% of unlisted equity issuers`],
      ['Margin trading and pledges', 'Yes', `Pledge fees +${Q1.standalone.pledgeGrowth}% in Q1FY27 as brokers' margin-trading books grew`],
      ['IPOs and corporate actions', 'Yes, but cyclical', 'CA/IPO fees −19% in FY26, +20% in Q1FY27; management expects a busier second half of CY26'],
      ['Digital payments', 'Revenue yes, profit barely', `Payments bank income +${Q1.npblGrowth}% in Q1FY27; segment margin ~4%`],
    ], source: 'Company decks and calls; GAM Research' } },
    { callout: '**Verdict:** the boom reaches NSDL through the value it holds (custody grew 36% in FY26 in a poor market) more than through new investors. For shareholders the test is EPS: +11% in FY26 (incl. a higher tax charge), and +{{F.epsGrowth.0|pct}} / +{{F.epsGrowth.1|pct}} / +{{F.epsGrowth.2|pct}} in FY27-29E on our numbers.' },
  ],
};

module.exports = { business, history, industry, tailwind };
