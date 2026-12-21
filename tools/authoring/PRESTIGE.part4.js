// PRESTIGE report, part B-4: land bank, competitive advantage, earnings quality.
const X = require('./PRESTIGE.ctx');
const { C, N, A, F, n0, n1, n2, fx, SH, b, price, mcap, MOSL_LAND, PL_LAND, SENS_NAV } = X;
const L = C.land, NB = N.now.by, LD = NB.land, f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, O = C.fy26ops, G = C.guidance, GV = C.governance, R = C.resi;
const impliedLand = mcap - N.exLand, perAcre = v => v / L.pgAcres, moslLand = MOSL_LAND * SH, plLand = PL_LAND * SH, claim = t => GV.claims.find(c => c.topic.startsWith(t));
const sMosl = SENS_NAV.find(s => s.name.includes('Motilal Oswal\'s value')), fast = N.navOf({ pace: 12 }).by.land;

const land = {
  id: 'land', nav: 'Land bank', kicker: 'The asset brokers and we value most differently', title: `The land bank: ${n0(L.acres)} acres with no project announced; we value it at ₹${n0(LD.v / SH)} a share, one broker at ₹${MOSL_LAND}`,
  blocks: [
    { p: `Beyond the projects it is building and those it plans to launch, Prestige holds ${n0(L.acres)} acres of land with no project announced, ${n0(L.pgAcres)} acres at its own share. Most of it is on the edges of Bengaluru. How much it is worth is the largest single difference between our asset value and the brokers', and between one broker and another.` },
    { exhibit: { type: 'table', title: 'The largest parcels', head: ['Location', 'Acres'], rows: [...L.top.map(r => [`**${r[0]}**`, n0(r[1])]), ['Other parcels', n0(L.acres - L.top.reduce((s, r) => s + r[1], 0))], { hl: true, cells: ['**Total**', `**${n0(L.acres)}** (${n0(L.pgAcres)} at Prestige's share)`] }], source: 'Q1FY27 presentation, p.33. The company gives no value, cost or launch date for this land' } },
    { h: 'How we value it, and why the answer is low' },
    { p: `We do not use a "market value" for the land. We ask what Prestige would earn by building on it. At ${N.BASE.fsi} sq ft of building for each sq ft of land (the ratio Motilal Oswal uses), ${n0(L.pgAcres)} acres carry ${n0(LD.msf)} million sq ft. We price that at ₹${n0(LD.px)} a sq ft, the average for the mid-priced and entry projects in Prestige's own launch table, because this is outer-city land. We apply the margin of the launch pipeline (${n0(N.mUp * 100)}% before overheads), take off ${N.BASE.ohNew}% of sale value for selling and overhead costs and tax at ${n2(N.TAX)}%, and assume it is built at ${N.BASE.pace} million sq ft a year once today's pipeline has been launched: cash from year ${LD.TL[0]} to year ${LD.TL[1]}. That cash adds up to ₹${n0(LD.net)} cr. Discounted at ${N.BASE.r}% it is worth **₹${n0(LD.v)} cr today: ₹${n0(LD.v / SH)} a share, or ₹${n1(LD.perAcre)} cr an acre.**` },
    { p: `**Time is what shrinks it.** One rupee received evenly over years ${LD.TL[0]} to ${LD.TL[1]} is worth ${n0(LD.f * 100)} paise today at ${N.BASE.r}%. Prestige already has ${n0(R.upcoming.developableMsf)} million sq ft waiting to be launched and adds new projects every quarter through joint development, so there is no reason to think this land will be built on sooner.` },
    { exhibit: { type: 'table', title: 'Four values for the same land', head: ['Whose value', '₹ crore', '₹ a share', '₹ cr an acre', 'How it is reached'], wide: [4], rows: [
      { hl: true, cells: ['**GAM Research**', `**${n0(LD.v)}**`, `**${n0(LD.v / SH)}**`, n1(LD.perAcre), `Built at ${N.BASE.pace} million sq ft a year from year ${LD.TL[0]}; profit after costs and tax, discounted at ${N.BASE.r}%`] },
      ['PL Capital (31-Jul-2026)', n0(plLand), n0(PL_LAND), n1(perAcre(plLand)), 'From its sum of the parts; it then adds 20% to the whole NAV'],
      ['Motilal Oswal (28-Sep-2026)', n0(moslLand), n0(MOSL_LAND), n1(perAcre(moslLand)), 'Land at 1.7 times floor-space index; a quarter of its gross asset value of ₹2,085 a share'],
      ['What the share price implies', n0(impliedLand), n0(impliedLand / SH), n1(perAcre(impliedLand)), `Market value of ₹${n0(mcap)} cr less our value of everything else (₹${n0(N.exLand)} cr)`],
    ], source: 'GAM Research; broker notes as dated. The brokers\' other parts differ from ours too, so the rows are not strictly like for like' } },
    { p: `**Two brokers, a tenfold difference.** PL Capital puts this land at ₹${PL_LAND} a share and Motilal Oswal at ₹${MOSL_LAND}. Both rate the stock a buy. That tells us the land figure is a judgement, not a measurement. If we put Motilal Oswal's land value into our own asset count and change nothing else, it rises to ₹${n0(sMosl.t)} a share, which would make the stock a ${sMosl.rating}. Building twice as fast (${12} million sq ft a year) lifts our own land value only to ₹${n0(fast.v)} cr (₹${n0(fast.v / SH)} a share).` },
    { callout: `**So what:** at ₹${n0(price)} the market pays about ₹${n0(impliedLand / SH)} a share for land with no project on it, ${n1(impliedLand / LD.v)} times our figure. We would change our mind on evidence that this land is being turned into cash: a land sale or a partner at a disclosed price, or a dated launch plan for Bidadi or Bannerghatta Road.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a trusted brand and the scale to win land, without the old cheap land of a DLF',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Brand and track record', `${C.scale.completed[0]} projects completed over 40 years. FY26 launches were ${O.launchSoldPct}% sold within the year. ICRA cites "strong project execution capabilities"`, 'GREEN'],
      ['Access to land', `Projects worth ₹${n0(O.bdGdvAdded)} cr added in FY26, many through joint development, where the landowner is paid in homes. Landowners choose developers who sell fast`, 'GREEN'],
      ['Spread across cities', `Q1FY27 sales: Hyderabad ${q1.geoPct.Hyderabad}%, Bengaluru ${q1.geoPct.Bengaluru}%, Mumbai ${q1.geoPct.Mumbai}%, NCR ${q1.geoPct.NCR}%. No single city decides the year, though a single project can`, 'GREEN'],
      ['Margin', `Homes segment operating margin ${G.marginNow}% now. Land is bought or shared at today's prices, so there is no old-cost land to lift it, and partners take ${n0(f26.minorities / f26.pat * 100)}% of profit`, 'AMBER'],
      ['Cost of money', `ICRA A+ (Stable); average borrowing cost ${n2(q1.costOfDebtPct)}%. ICRA says it "remains on the higher side"`, 'AMBER'],
      ['Rental franchise', `${n1(C.annuity.officeOperating.pgMsf + C.annuity.retailOperating.pgMsf)} million sq ft earning rent at Prestige's share; the larger part is still being built`, 'AMBER'],
      ['Approvals and delivery', `Management called approval delays a "major stress" in July 2026; handovers slipped about a month on labour shortages; two office completions moved a quarter`, 'AMBER'],
      ['Return on equity', `${n1(A.roe[b])}% in FY26; ${n1(F.roe[0])}%, ${n1(F.roe[1])}% and ${n1(F.roe[2])}% on our FY27-29E forecasts`, 'AMBER'],
    ], source: 'Company presentations and calls; ICRA rationale of 19-Aug-2026; GAM Research' } },
    { p: '**The advantage is in selling and sourcing, not in owning.** Prestige can launch a large project in a new city and sell most of it in a year; few Indian developers can. That lets it sign land on good terms. But it does not own a store of land bought decades ago, so its margin is an ordinary developer\'s margin, and it needs outside money to grow. Its book value is close to the real cost of its assets, which is why the market has paid three times book for it and not six.' },
    { callout: '**Verdict: a good franchise with average economics so far.** The brand supports our sales and revenue forecasts. The returns do not yet support a premium multiple; they would if the new offices fill and return on equity moves into the mid-teens, as our FY29E forecast has it.' },
  ],
};

const und = { pbt: f26.pbt - f26.oiFvGain }, undTax = und.pbt * N.TAX / 100, undPat = und.pbt - undTax - f26.minorities;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: `Earnings quality: clean audit opinion; FY26 profit helped by a deferred-tax credit, a gain on REIT units and interest added to inventory`,
  blocks: [
    { p: `The accounts are audited by ${C.profile.auditor}. The opinion on the consolidated accounts is not qualified. It carries an "emphasis of matter" paragraph: ${fx(claim('Auditor').wording.replace(/^The auditor draws/, 'the auditor draws'))} The accounting policies are standard for an Indian developer. The difficulty is in reading the profit, not in trusting it.` },
    { exhibit: { type: 'table', title: 'FY26 net profit to shareholders, reported and on a normal basis (₹ crore)', head: ['', 'Reported', 'Normal basis', 'Why'], wide: [3], rows: [
      ['Profit before tax', n0(f26.pbt), n0(und.pbt), `Less a mark-to-market gain of ₹${n0(f26.oiFvGain)} cr on listed REIT units held as investments`],
      ['Tax', n0(-f26.tax), n0(-undTax), `Reported tax was ${n1(f26.tax / f26.pbt * 100)}% of profit: current tax of ₹${n0(f26.taxCurrent)} cr less a deferred-tax credit of ₹${n0(-f26.taxDeferred)} cr. We apply ${n2(N.TAX)}%`],
      ['Partners\' share', n0(-f26.minorities), n0(-f26.minorities), 'Unchanged'], { hl: true, cells: ['**Net profit to shareholders**', `**${n0(f26.patOwners)}**`, `**${n0(undPat)}**`, `EPS ₹${n2(f26.eps)} reported; about ₹${n1(undPat / SH)} on this basis`] },
    ], source: 'FY26 annual report (other income and tax notes); GAM Research arithmetic' } },
    { bullets: [
      `**Interest added to inventory lifts operating profit.** Of ₹${n0(f26.finance)} cr of finance costs in FY26, ₹${n0(f26.inventorisedToWip)} cr (₹${n0(f25.inventorisedToWip)} cr in FY25) was added to the cost of homes under construction. The accounts show the full interest on the interest line and the transfer inside operating costs, so operating profit of ₹${n0(A.ebitda[b])} cr is ₹${n0(f26.inventorisedToWip)} cr higher than it would be without it. The interest comes back as a cost when the homes are handed over. This is allowed and common, but it means operating margin is not comparable with a developer that has no debt, and profit before tax is the better line to watch.`,
      `**Cash paid in tax was more than twice the tax charged.** Current tax was ₹${n0(f26.taxCurrent)} cr; the charge was ₹${n0(f26.tax)} cr after deferred-tax credits (₹${n0(-f25.taxDeferred)} cr of credits in FY25 as well). Deferred-tax assets stood at ₹${n0(f26.deferredTaxAsset)} cr. Developers pay tax on a different timing from their accounts, so this is not unusual, but the low reported rate will not last; we forecast 25.5%.`,
      `**Cash runs ahead of profit, and is spent.** Collections were ₹${n0(O.collections)} cr against revenue from homes of ₹${n0(f26.revDev)} cr; customer advances rose from ₹${n0(f25.unearnedRevenue)} cr to ₹${n0(f26.unearnedRevenue)} cr. Profit will be booked later on cash that has already been received and used.`,
      `**Guarantees have grown.** The parent has guaranteed ₹${n0(GV.contingent.guaranteesSubsJvStandalone[0])} cr of borrowings of subsidiaries and joint ventures (₹${n0(GV.contingent.guaranteesSubsJvStandalone[1])} cr a year earlier); in the consolidated accounts, guarantees given for related parties are ₹${n0(GV.contingent.guaranteesRelatedConsol[0])} cr (₹${n0(GV.contingent.guaranteesRelatedConsol[1])} cr). Disputed tax claims not provided for are ₹${n0(GV.contingent.disputedTax[0])} cr.`,
      `**The income-tax search.** ${fx(claim('Income-tax').wording)} We have no basis to put a number on it.`,
      `**Loans to related parties.** ${n1(GV.rpt.loansToRelatedPctOfLoans[0])}% of loans and advances given are to related parties (the company's own disclosure). Interest of ₹${n0(f26.oiLoanInterest)} cr was earned on such loans in FY26.`,
      '**Data note.** Screener.in shows the tax rate and dividend payout one column late for Prestige, and its net-profit row is before partners\' share. We have corrected all three in our model.',
    ] },
    { callout: `**Verdict: AMBER.** Nothing we read suggests the accounts are wrong, and the auditor's opinion is clean. But reported FY26 EPS of ₹${n2(f26.eps)} is nearer ₹${n0(undPat / SH)} on a normal tax rate and without the REIT gain; operating profit includes interest moved to inventory; and an income-tax search from FY25 is still open. Assets and cash are better guides to this company than one year's earnings.` },
  ],
};
module.exports = { land, moat, quality };
