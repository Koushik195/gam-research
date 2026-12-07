// Titan report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./TITAN.ctx');
const { C, D, SA, n0, n1, pc, Q1, FY26, DM, BS } = X;
const FB = C.fy26Business, NW = Q1.network;
const sh = (v, t) => `${Math.round(v / t * 100)}%`;

const business = {
  id: 'business', nav: 'What the company does', kicker: 'Business', title: 'A jeweller with a watch company attached: jewellery is 89% of income and of profit',
  blocks: [
    { p: `Titan Company is a joint venture of the Tata Group and TIDCO, an arm of the Tamil Nadu government, founded in 1984 to make watches. Today it is India's largest organised jeweller. In FY26 total income excluding bullion was ₹${n0(FY26.totalIncomeExBullion)} cr and EBIT ₹${n0(FY26.ebit)} cr. It sells through ${n0(C.profile.stores)} stores (${C.profile.retailAreaMnSqft} mn sq ft) in ${C.profile.towns}+ towns, most of them run by franchise partners, and has ${C.profile.encircleMembersMn} million members in its Encircle loyalty programme.` },
    { exhibit: { type: 'table', title: 'The businesses in FY26 (₹ crore, company basis: income excludes bullion; EBIT includes segment other income)', head: ['Business', 'Brands', 'Income', 'Growth', 'EBIT', 'Margin', 'Share of income'], wide: [1], rows: [
      ['Jewellery, India', 'Tanishq, Mia, Zoya, beYon (lab-grown, 2 stores)', n0(FB.tmz.rev), '+32%', n0(FB.tmz.ebit), `${FB.tmz.margin}%`, sh(FB.tmz.rev, FY26.totalIncomeExBullion)],
      ['CaratLane', 'Online-first, studded-led; 100% owned since FY24', n0(FB.caratlane.rev), pc((FB.caratlane.rev / FB.caratlane.revFY25 - 1) * 100), n0(FB.caratlane.ebit), `${FB.caratlane.margin}%`, sh(FB.caratlane.rev, FY26.totalIncomeExBullion)],
      ['International', 'Tanishq, Mia, CaratLane abroad; Damas from Jan-2026', n0(FB.international.rev), pc((FB.international.rev / FB.international.revFY25 - 1) * 100), n0(FB.international.ebit), `${n1(FB.international.ebit / FB.international.rev * 100)}%`, sh(FB.international.rev, FY26.totalIncomeExBullion)],
      ['Watches and wearables', 'Titan, Fastrack, Helios (multi-brand stores)', n0(FB.watchesDomestic.rev), pc((FB.watchesDomestic.rev / FB.watchesDomestic.revFY25 - 1) * 100), n0(FB.watchesDomestic.ebit), `${FB.watchesDomestic.margin}%`, sh(FB.watchesDomestic.rev, FY26.totalIncomeExBullion)],
      ['EyeCare', 'Titan Eye+, Runway', n0(FB.eyecareDomestic.rev), '+14%', n0(FB.eyecareDomestic.ebit), `${FB.eyecareDomestic.margin}%`, sh(FB.eyecareDomestic.rev, FY26.totalIncomeExBullion)],
      ['Emerging businesses', 'Taneira (sarees), SKINN and Fastrack fragrances, women\'s bags', n0(FB.emerging.rev), pc((FB.emerging.rev / FB.emerging.revFY25 - 1) * 100), n0(FB.emerging.ebit), 'loss', sh(FB.emerging.rev, FY26.totalIncomeExBullion)],
      ['TEAL', 'Titan Engineering & Automation: automation lines and aerospace parts', n0(FB.teal.rev), pc((FB.teal.rev / FB.teal.revFY25 - 1) * 100), n0(FB.teal.ebit), `${FB.teal.margin}%`, sh(FB.teal.rev, FY26.totalIncomeExBullion)],
      { hl: true, cells: ['**Titan (consolidated)**', 'after corporate cost and adjustments', `**${n0(FY26.totalIncomeExBullion)}**`, `+${FY26.growthPct}%`, `**${n0(FY26.ebit)}**`, `${n1(FY26.ebit / FY26.totalIncomeExBullion * 100)}%`, '100%'] },
    ], source: 'Q4FY26 presentation (business view; domestic figures for watches and eyecare)' } },
    { bullets: [
      `**How a Tanishq store earns money.** The customer pays the day's gold rate plus a making charge; studded pieces earn a much better margin (management calls the studded mix "a very important driver"). So the mix between coins (almost no margin), plain gold and studded jewellery (27% of domestic jewellery sales in Q1FY27) decides the margin.`,
      `**Network at June 2026:** Tanishq ${NW.tanishqIndia} stores in India and ${NW.tanishqIntl} abroad, Mia ${NW.miaIndia}, Zoya ${NW.zoya}, CaratLane ${NW.caratlaneIndia}, Damas ${NW.damas} in six Gulf countries.`,
      `**Bullion sales.** Titan takes in a lot of old gold through exchange and sells what it does not need: ₹${n0(FY26.bullion)} cr in FY26 (₹${n0(FY26.bullionFY25)} cr in FY25). It carries no margin; the company reports growth and margins without it, and so do we.`,
      `**Savings schemes.** Golden Harvest and Rivaah Golden Advantage let customers pay monthly towards a purchase; these advances sit in other liabilities and are low-cost funding.`,
    ] },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Forty years: watches first, then jewellery, then acquisitions',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [h.y, h.t]), source: 'Company presentations; Annual Report FY26; Screener.in' } },
    { exhibit: { type: 'table', title: 'The Damas acquisition in numbers (₹ crore)', head: ['Item', 'Value', 'Comment'], wide: [2], rows: [
      ['Stake bought', `${DM.stakePct}%`, `From ${DM.seller}; effective 4 January 2026, consolidated from 1 January 2026`],
      ['Cash paid', n0(DM.cash), 'Through Titan Holdings International (Dubai) and its subsidiary Signature Jewellery Holding'],
      ['Liability for the remaining 33%', n0(DM.putLiability), 'Titan has a call and the seller a put, exercisable on 31 December 2029 at an agreed EBITDA multiple. The accounts treat the 33% as already bought: no minority interest is deducted from profit'],
      { hl: true, cells: ['**Total consideration**', `**${n0(DM.totalConsideration)}**`, `Goodwill ₹${n0(DM.goodwill)} cr and brand ₹${n0(DM.brand)} cr (provisional)`] },
      ['Inventory / gold on loan acquired', `${n0(DM.inventoryAcquired)} / ${n0(DM.goldOnLoanAcquired)}`, `${DM.stores} stores in ${DM.countries} Gulf countries`],
      ['Q4FY26 contribution', `revenue ${n0(DM.q4fy26.revenue)}, pre-tax loss ${n0(-DM.q4fy26.pbtLoss)}`, `Had Titan owned it all year, FY26 revenue would have been ₹${n0(DM.proFormaFY26.extraRevenue)} cr higher and profit after tax ₹${n0(DM.proFormaFY26.patLower)} cr lower (annual report; no break-up given)`],
      ['Q1FY27', `revenue ${n0(DM.q1fy27.coreRev)}, EBIT loss ${n0(-DM.q1fy27.coreEbit)}`, 'Footfall and ticket sizes fell with the conflict in the Gulf; some Damas stores are being converted to Tanishq'],
    ], source: 'Annual Report FY26 note 40 and Board\'s report; Q1FY27 presentation and call' } },
    { callout: '**Our view on Damas:** the price was modest against Titan\'s size (under 1% of market value), and it gives Tanishq a store network and an Arab-customer brand in the Gulf. But the timing was unlucky, the pro-forma loss the annual report discloses is large and unexplained, and ₹1,668 cr more is committed. We assume international jewellery earns only 0.7% EBIT in FY27E and 3.5% by FY29E.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian jewellery in 2026: record gold prices, a higher duty and a government asking people to buy less',
  blocks: [
    { p: 'India\'s jewellery market is still fragmented: Titan, the largest organised jeweller, has about 8.5% of it. Organised chains (Titan, Kalyan Jewellers, Senco, Thangamayil and others) keep gaining share; management points to formalisation and to the advantage of stronger balance sheets as gold gets dearer. Three things made 2026 unusual.' },
    { exhibit: { type: 'table', title: 'What changed in 2026', head: ['Fact', 'Source'], wide: [0], rows: D.industry.points.map(p => [p.t, p.src]), source: 'As cited; all published on or before 30 September 2026' } },
    { bullets: [
      '**A dearer gold price lifts revenue first and hurts later.** Customers spend more rupees for fewer grams, so revenue and operating leverage jump (FY26). But buyer numbers stall, people shift to coins and lighter pieces, and once the price stops rising the revenue lift disappears.',
      '**The duty increase is a one-time gain and a lasting headwind.** Stock bought at 6% duty is sold at prices that reflect 15%: Titan booked ₹407 cr of this in Q1FY27. After that, gold is simply 8-9% dearer for the customer.',
      '**Policy risk is real.** The Prime Minister asked households on 10 May and again on 1 September 2026 to avoid buying gold unless necessary. Titan\'s answer is exchange (old gold for new), which needs no imports; it already exceeds half of Tanishq\'s sales.',
      '**Lab-grown diamonds** threatened the studded category, where Titan earns its best margins. Management says prices and the consumer narrative have stabilised, and studded growth recovered from Q4FY26; Titan is testing its own brand, beYon.',
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Titan? Yes for market share, less so for margin',
  blocks: [
    { verdicts: [
      ['Shift to organised jewellers', 'Yes', 'Share ~8.5% in FY26, target ~11% by FY30; 1,400+ jewellery stores planned', 'The main reason to own the stock; worth mid-teens growth without help from gold'],
      ['Higher gold price', 'Mixed', `FY26 jewellery income +34%; Q1FY27 ticket +${Q1.tmz.ticketGrowthPct}%, buyers +${Q1.tmz.buyerGrowthPct}%`, 'Already in the numbers; the base turns from Q3FY27'],
      ['Premiumisation (studded, watches)', 'Partly', 'Studded share flat at 27%; analog watches growing mid-twenties, EBIT margin 15.6%', 'Helps watches now; jewellery mix is still tilted to coins'],
      ['Operating leverage', 'Yes, once', `EBIT +47% on income +${FY26.growthPct}% in FY26`, 'Management now guides EBIT to grow slightly slower than revenue'],
      ['International', 'Not yet', `International EBIT ₹${n0(FB.international.ebit)} cr in FY26; Damas losing money`, 'An option, not a driver, until the Gulf settles'],
    ], head: ['Tailwind', 'Reaches Titan?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company presentations and calls; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
