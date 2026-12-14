// Chalet report, part 4: Q1FY27 & outlook, earnings quality, ownership, governance, forecasts.
const X = require('./CHALET.ctx');
const { C, D, F, AS, SEG, SA, BL, exist, n0, n1, pc, Q1, FY26, A, b, sh, YRS } = X;
const GD = C.guidance, GV = C.governance, MN = C.management, OH = D.ownership, g = (a, c) => pc((a / c - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Momentum', title: 'Q1FY27: core revenue +9.5% and EBITDA +15%, carried by offices and resorts; management would not guide for the next quarter',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Hotel revenue', n0(Q1.hotelRevPy), n0(Q1.hotelRev), g(Q1.hotelRev, Q1.hotelRevPy)], ['Hotel EBITDA', n0(Q1.hotelEbitdaPy), n0(Q1.hotelEbitda), g(Q1.hotelEbitda, Q1.hotelEbitdaPy)],
      ['Office revenue', n0(Q1.rentalRevPy), n0(Q1.rentalRev), g(Q1.rentalRev, Q1.rentalRevPy)], ['Office EBITDA', n0(Q1.rentalEbitdaPy), n0(Q1.rentalEbitda), g(Q1.rentalEbitda, Q1.rentalEbitdaPy)],
      { hl: true, cells: ['**Core revenue incl. other income (company, without flats)**', '**469**', `**${n0(Q1.exResiRevenue)}**`, `**+${Q1.exResiGrowthPct}%**`] },
      ['Core EBITDA incl. other income (company)', '208', n0(Q1.exResiEbitda), `+${Q1.exResiEbitdaGrowthPct}%`],
      ['Flats: revenue / EBITDA', '439 / 163', '7 / 3', 'one flat against 95'], ['Reported net profit', '203', n0(Q1.pat), '−58%'],
      ['Room rate (₹) / occupancy', `${n0(Q1.adrPy)} / ${Q1.occPy}%`, `${n0(Q1.adr)} / ${Q1.occ}%`, `${g(Q1.adr, Q1.adrPy)} / −1 point`],
    ], source: 'Q1FY27 deck (29-Jul-2026); PL Capital (30-Jul-2026); Screener.in' } },
    { bullets: [
      '**What went right:** room rates +8.5%; resort revenue per room +19%; office margin 85%; core EBITDA margin up more than two points.',
      `**What went wrong:** occupancy fell again; Mumbai revenue per room grew only ${Q1.mmrRevparGr}%; a ₹${n1(Q1.vssExceptional)} cr charge for voluntary separations; tax back at 35%.`,
      `**Outlook:** ${GD.demand}.`] },
    { exhibit: { type: 'table', title: 'What management has said', head: ['Topic', 'What was said'], wide: [1], rows: [['Capex', GD.capex], ['Office rent', GD.rent], ['Margins', GD.margin], ['Flats', GD.resi]], source: 'Q4FY26 call (15-May-2026); Q1FY27 call (30-Jul-2026); ICRA (29-Sep-2026)' } },
    { callout: '**Why it matters:** Q1 is the weakest quarter for hotels. Our FY27E needs hotel revenue to grow about 9% and margins to improve half a point over the year, so October to March must be clearly better than last year, when March was spoiled by cancellations.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: the cash is real, but reported profit needs three repairs before you can use it',
  blocks: [
    { exhibit: { type: 'table', title: 'From reported to usable EPS (₹)', head: ['Year', 'Reported', 'Before one-offs', 'What we take out'], wide: [3], rows: [
      ['FY25', n1(A.eps[b - 1]), n1(C.epsAdj.FY25.v), '₹202 cr non-cash deferred-tax charge after indexation was withdrawn (Finance (No. 2) Act, 2024)'],
      ['FY26', n1(A.eps[b]), n1(C.epsAdj.FY26.v), 'Flats (₹273 cr of EBITDA) and the tax on them (PL Capital\'s figure)'],
      ['FY27E', n1(F.eps[0]), n1(X.coreEps27), 'Our forecast: 168 flats add about ₹' + n1(X.resiEps27) + ' a share; separation charge ₹' + n1(Q1.vssExceptional * (1 - AS.taxRate[0] / 100) / sh)],
      ['FY28E', n1(F.eps[1]), n1(F.eps[1]), 'No one-offs: this is the first clean year'],
    ], source: 'AR FY26 (PDF p327); PL Capital (30-Jul-2026); GAM Research' } },
    { bullets: [
      '**Tax.** The normal rate is 34.94%. FY26 paid 21% because ₹101 cr of minimum-tax credit was recognised; Q4FY26 was only 8% and Q1FY27 back at 35%. We use 32% / 28% / 27%.',
      `**Corporate costs.** The segment profits the company and brokers quote leave out about ₹${n0(X.ann('FY26').corp)} cr a year of head-office costs. We charge them.`,
      '**Cash.** Operating cash of ₹1,067 cr in FY26 was helped by flat buyers\' instalments. ICRA expects ₹700-750 cr a year from here.',
      '**Auditor.** B S R & Co LLP gave a clean opinion, with an emphasis of matter on the Vashi hotel (governance chapter).'] },
    { callout: '**Accounting flag: AMBER.** We see nothing improper. The flag is for the size of the one-offs, the swinging tax rate and the litigation note. Anyone using a screen that shows a trailing P/E of 34.6 is looking at flat profits.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The family of Chandru Raheja holds ${OH.categoriesPct.promoter}% through partnerships, companies and personal names; brothers Ravi and Neel sit on the board. Mutual funds own ${OH.categoriesPct.mf}%, led by HDFC; foreign investors ${OH.categoriesPct.fii}%; the public only ${OH.categoriesPct.public}%. **${n1(GV.pledge.pctOfPromoter)}% of the promoters' shares (${GV.pledge.pctOfCompany}% of the company) are pledged.**` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (30-Jun-2026)', head: ['Holder', 'Type', '% of shares'], rows: [...OH.promoters.map(h => [h[0], 'Promoter group', h[1].toFixed(2) + '%']), ...OH.institutions.map(h => [h[0], 'Mutual fund', h[1].toFixed(2) + '%'])], source: OH.src } },
  { callout: '**Our read:** a committed owner and informed funds, with very little trading in between. With few shares outside the family and the funds, a forced sale of pledged stock would move the price a long way.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a capable group and a clean audit opinion, but pledges, a land case and dealings with the promoters\' companies need watching',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], rows: [...MN.board, ...MN.kmp], source: 'AR FY26; company calls' } },
    { verdicts: [
      ['Share pledges', 'Amber', `${(GV.pledge.shares / 1e7).toFixed(2)} cr promoter shares pledged (Jun-2026). Filings describe them as security for bank facilities; in Aug-2025 21.2 lakh were pledged to Aditya Birla Capital for ₹450 cr of borrowing by Stargaze Properties and K Raheja Corp.`, 'The disclosures we read name group companies and lenders, not Chalet, as the users of the loans. The risk reaches minority holders through the share price.'],
      ['Vashi hotel land', 'Amber', 'Two public interest cases: in FY2014-15 the Bombay High Court ordered K Raheja Corp to demolish and return the land to CIDCO; the Supreme Court ordered status quo in 2015. In February 2026 CIDCO approved regularisation, subject to a premium, interest and taxes. Still pending; the auditor notes "uncertainty regarding the imposition of any penalty on the Company and its quantum, if any".', `152 rooms, carried at ₹${n0(GV.vashi.carrying)} cr. Small for Chalet, and moving the right way. Chalet bought it from the promoters' company in 2005.`],
      ['Related-party dealings', 'Amber', `₹${n1(GV.rpt.otherExpenses)} cr of costs paid to group companies in FY26 (₹${n1(GV.rpt.otherExpensesPy)} cr): Newfound Properties ₹27.0 cr, K. Raheja Corp Real Estate ₹13.2 cr, Sundew Properties ₹10.1 cr. Three hotels are or will be in Mindspace REIT buildings; asked for the new rents, management said they are at arm's length and gave no number.`, 'Growing, and not transparent enough. The rents should be disclosed.'],
      ['Promoter money', 'Good', 'The Rahejas funded the stalled Bengaluru project with zero-coupon preference shares and loans when it could not raise cash; ₹197 cr was repaid in FY26.', 'Real support at a difficult time, at no interest cost.'],
      ['Height dispute, Koramangala', 'Closed', 'HAL objected in FY2014; settled by court order of 26-Oct-2021; floors above the tenth demolished by April 2022; fresh permission received.', 'Cost about eight years; no longer a risk.'],
      ['Delhi airport partner', 'Watch', 'A minority stake in the hotel company is to be sold; the CEO said "it\'s not a capital decision". Investor, stake and price not public in the documents we found.', 'Why sell part of the best project? We want the terms.'],
      ['Board and succession', 'Good', 'Independent chair; planned handover from Sanjay Sethi to Shwetank Singh on 1-Feb-2026.', `Senior managers were paid ₹${n1(MN.pay.total)} cr in FY26 including share awards: normal for the size.`],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (PDF p268, p335, p349-350); pledge disclosures of 24-Mar-2025 and 29-Aug-2025 (the second read through a FilingReader summary); Trendlyne (Jun-2026); Q4FY26 and Q1FY27 calls; GAM Research' },
    { callout: '**Governance flag: AMBER.** Nothing here shows wrongdoing, and the promoters have supported the company. But the same family has pledged a third of its shares, sponsors the landlord of the new hotels and sold Chalet the disputed land, and minority holders see only part of the terms.' },
  ],
};

const f25 = X.ann('FY25'), f26 = X.ann('FY26'), EST = D.street.estimates, fp = D.street.fy28Parts, r0 = a => a.map(v => n0(v));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: core EBITDA +${Math.round(X.coreCagrFwd)}% a year as the Taj and the Powai offices open; EPS goes sideways in FY28 when the flats stop`,
  blocks: [
    { p: 'We forecast hotels, offices and flats separately, then take off corporate costs. Flats appear only in FY27E. South Goa, the Ritz-Carlton, the Hyatt and Udaipur add costs of building but no revenue. Our model starts depreciating capex as soon as it is spent, so we use a slightly low rate. Every assumption and its reason is in the Assumptions sheet of the Excel model.' },
    { exhibit: { type: 'table', title: 'Build-up (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Existing hotels: revenue', n0(f25.hotelRev), n0(f26.hotelRev), ...r0(exist)], ['Taj, Delhi airport: revenue', '–', '–', ...r0(BL.hotel.taj)],
      ['Hotel EBITDA / margin', `${n0(f25.hotelEbitda)} / 44.7%`, `${n0(f26.hotelEbitda)} / 43.9%`, ...YRS.map((_, i) => `${n0(SEG.hotel.adjEbitda[i])} / ${n1(AS.segments[0].marginPct[i])}%`)],
      ['Offices: revenue', n0(f25.rentRev), n0(f26.rentRev), ...r0(SEG.rent.revenue)], ['Office EBITDA / margin', `${n0(f25.rentEbitda)} / 78.2%`, `${n0(f26.rentEbitda)} / 83.1%`, ...YRS.map((_, i) => `${n0(SEG.rent.adjEbitda[i])} / ${n1(AS.segments[1].marginPct[i])}%`)],
      ['Corporate costs', `−${n0(f25.corp)}`, `−${n0(f26.corp)}`, ...AS.unallocated.map(v => `−${n0(v)}`)],
      { hl: true, cells: ['**Core EBITDA**', `**${n0(f25.coreEbitda)}**`, `**${n0(f26.coreEbitda)}**`, ...[2027, 2028, 2029].map(y => `**${n0(X.coreBy[y])}**`)] },
      ['Flats: EBITDA', `−${n0(-f25.resiEbitda)}`, n0(f26.resiEbitda), ...r0(SEG.resi.adjEbitda)], ['Consolidated operating EBITDA', n0(f25.consEbitda), n0(A.ebitda[11]), ...r0(F.ebitda)],
    ], source: 'Company; PL Capital; GAM estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'Operating EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Finance cost', values: [...A.interest.slice(8), ...AS.interest] }, { name: 'Depreciation', ref: 'fin.dep' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM estimates. Cash is gross in actual years; in forecasts it is net cash (negative = net debt)' } },
    { exhibit: { type: 'table', title: 'Our numbers against the street (₹ crore; before corporate costs for the segments)', head: ['', 'GAM', ...EST.map(e => e.broker)], rows: [
      ['FY27E consolidated EBITDA', n0(F.ebitda[0]) + ' (core ' + n0(X.coreBy[2027]) + ')', ...EST.map(e => n0(e.fy27.ebitda))], ['FY28E consolidated EBITDA', n0(F.ebitda[1]), ...EST.map(e => n0(e.fy28.ebitda))],
      ['FY28E hotel EBITDA', n0(SEG.hotel.adjEbitda[1]), ...EST.map(e => n0(fp.find(p => p[0] === e.broker)[1]))], ['FY28E office EBITDA', n0(SEG.rent.adjEbitda[1]), ...EST.map(e => n0(fp.find(p => p[0] === e.broker)[2]))],
      ['FY28E EPS (₹)', n1(F.eps[1]), '30.9', '29.1', '30.5'], ['Basis in FY27E', 'flats shown apart', ...EST.map(e => e.basis)],
    ], source: 'PL Capital and Choice (30-Jul-2026), ICICI Direct (31-Jul-2026); GAM' } },
    { callout: `Our FY28E EBITDA is the lowest of the four, close to ICICI Direct and about ${Math.round((1 - F.ebitda[1] / 1355) * 100)}% below PL. We are near the others on hotels and slightly lower on offices; on EPS we are lower because we expect more depreciation, interest and tax once the new assets open.` },
  ],
};
module.exports = { guidance, quality, ownership, governance, forecasts };
