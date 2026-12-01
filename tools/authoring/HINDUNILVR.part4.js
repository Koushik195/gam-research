// HUL report, part 4: Q1FY27 & momentum, earnings quality, ownership, governance.
const X = require('./HINDUNILVR.ctx');
const { C, D, F, n0, n1, Q1, FY26, SQ, PATCH, debtLike, debtLikePs, mcap } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27');
const g = (a, c) => `${c >= a ? '+' : '−'}${Math.abs((c / a - 1) * 100).toFixed(1)}%`;
const mg = q => Math.round(q.ebitda / q.revenue * 1000) / 10;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: USG 10% (best in 13 quarters), volume 5%, margin 23.0% inside the band despite ~10% input inflation; FY27 "better than FY26"',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated, continuing operations)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue from operations', n0(q0.revenue), n0(q1.revenue), g(q0.revenue, q1.revenue)],
      ['Underlying sales growth / volume growth', 'n.d. (H1FY26: 3% / 2%)', `${Q1.usgPct}% / ${Q1.uvgPct}%`, 'Volume and price ~5 points each'],
      ['EBITDA (before other income)', n0(q0.ebitda), n0(q1.ebitda), g(q0.ebitda, q1.ebitda)],
      ['  margin on revenue (company, on turnover)', `${mg(q0)}% (23.4%)`, `${mg(q1)}% (${Q1.ebitdaMarginTurnoverPct}%)`, `${Q1.marginChangeBp}bp (company)`],
      ['Advertising & promotion (standalone, PL)', '1,498', '1,507', `+0.6% (−80bp of sales); consolidated Q1FY27 ₹${n0(Q1.aAndP)} cr, highest in 11 quarters`],
      { hl: true, cells: ['**PAT before exceptional items**', `**~${n0(q0.patBei)}**`, `**${n0(q1.patBei)}**`, `**+${Q1.patBeiGrowthPct}%**`] },
      ['Reported PAT (company)', '~2,735', n0(Q1.patReported), `${Q1.patReportedGrowthPct}%: Q1FY26 had a ~₹${Q1.baseTaxCredit} cr one-off tax credit`],
      ['EPS, reported (₹)', n1(q0.eps), n1(q1.eps), g(q0.eps, q1.eps)],
    ], source: 'Screener.in quarterly results (restated for the demerger); JQ\'26 deck and press release (28-Jul-2026); JM Financial (28-Jul-2026) for the margin bases' } },
    { bullets: [
      `**Segments.** Home Care USG ${Q1.segments.hc.usgPct}% (high-single-digit volume; EBIT margin ~${Q1.segments.hc.ebitPct}%, down ~2pp); Beauty & Wellbeing ${Q1.segments.bw.usgPct}% (hair care double digit; margin ~${Q1.segments.bw.ebitPct}%); Personal Care ${Q1.segments.pc.usgPct}% (soap volumes down low single digit; margin ~${Q1.segments.pc.ebitPct}%); Foods ${Q1.segments.fd.usgPct}% (coffee, nutrition double digit; margin ~${Q1.segments.fd.ebitPct}%).`,
      `**Costs.** Material inflation ~${Q1.rmInflationPct}% against ~${Q1.priceTakenPct}% price; gross margin −70 to −100bp (JM 49.1% consolidated; PL 48.4% standalone). EBITDA held by savings, lower non-working media and procurement.`,
      `**Channels and demand.** Quick commerce +${Q1.qcomGrowthPct}%; general trade back to growth; rural growth stepped up and is in line with urban; "no inflation-led impact" on FMCG demand so far.`,
      '**Market reaction.** Volumes missed consensus (JM had 6%); the stock fell ~7% to ~₹2,023 the next day, and kept falling to a 52-week low around the 4-Sep investor day.',
    ] },
    { exhibit: { type: 'table', title: 'What management says about the future', head: ['Statement', 'When'], wide: [0], rows: [
      ['"We remain confident that FY\'27 will be better than FY\'26" (growth); no quarterly or numeric guidance', 'Q4FY26 and Q1FY27 calls; investor day'],
      ['EBITDA margin "around the current guided range" (22.5-23.5% then); band reset to 22-24% at the investor day', 'Apr, Jul and Sep-2026'],
      ['"When we have passed even half the inflation, we are able to maintain the margins"; feasible with Brent between $75-80 and $100', 'Q1FY27 call (CFO)'],
      ['Capex for growth from ~2% to ~3% of turnover; ₹2,000 cr for premium liquids capacity; bolt-on acquisitions continue', 'Q4FY26 call; investor day'],
      ['Generate 500bp of savings ("fuel for growth") and redeploy 500bp into brands and capabilities', 'Investor day (4-Sep-2026)'],
      ['Growth algorithm: ~40% of the extra turnover from consumption and premiumisation, ~40% from market-making (new users), ~20% from new spaces', 'Investor day'],
    ], source: 'Q4FY26 (30-Apr-2026) and Q1FY27 (28-Jul-2026) call transcripts; Barclays deck (9-Sep-2026); Business Today (7-Sep-2026)' } },
    { callout: '**Why it matters:** three quarters of 4-6% volume growth is the best run since FY22 and it is broad-based (every segment except soaps, every channel, rural and urban). But it was bought partly with price cuts (FY25-26) and partly with a GST cut, and Q2FY27 laps a weak base (Q2FY26 was hit by GST destocking), which flatters it. The test is H2FY27, when the base normalises, crude-linked price increases bite and El Nino may hit rural incomes.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean, cash-backed operating profits; but one-offs moved reported EPS every year, and supplier finance has grown',
  blocks: [
    { bullets: [
      '**One-offs are large and frequent.** FY26 reported EPS (₹64.0) includes the ₹4,611 cr demerger gain (a non-cash gain under Ind AS on distributing the ice-cream business to shareholders at fair value ₹5,487 cr vs book ₹876 cr), a ₹502 cr fair-value charge on acquisition liabilities, a ₹273 cr MAP royalty refund and a ~₹330 cr tax reversal. FY25 included the ₹595 cr Pureit gain. We value and forecast on EPS before exceptional items (FY26 ₹43.9).',
      `**Other income is ${Math.round(C.fy26.otherIncome / C.fy26.pbtBeiContinuing * 100)}% of profit before tax** (₹${n0(C.fy26.otherIncome)} cr in FY26, of which ₹${n0(X.treas26)} cr from treasury and ₹${C.otherIncomeNote.fy26.otherInterest} cr mainly interest on tax refunds, which swings: ₹7 cr in FY24).`,
      `**Cash conversion is high.** Operating cash flow ₹${n0(FY26.cfo)} cr in FY26 (~105% of EBITDA before tax, Screener); capex only ₹${n0(FY26.capex)} cr.`,
      `**Supplier finance.** ₹${n0(FY26.supplierFinance)} cr of trade payables (₹154 cr a year earlier) were under arrangements where banks pay suppliers early (AR note 24); payment terms are 0-105 days either way. It flatters reported operating cash flow modestly; we watch whether it keeps rising.`,
      `**Tax and legal exposure.** Contingent tax claims not provided ₹${n0(FY26.contingentTax)} cr; provisions for indirect-tax and legal matters ₹1,331 cr; non-current tax liabilities ₹3,692 cr partly covered by a GSK indemnity (₹574 cr asset).`,
      '**Labour codes.** The new codes (notified 21-Nov-2025) raised gratuity and leave liabilities by ₹137 cr, charged in FY26.',
      '**Auditor:** Walker Chandiok & Co LLP, unmodified opinion; key audit matters include the demerger accounting.',
    ] },
    { callout: '**Accounting flag: GREEN.** The operating accounts are conventional and conservative, and HUL discloses PAT before exceptional items every quarter. The noise sits below the operating line (portfolio gains and losses, tax settlements) and in the balance sheet (brand intangibles, supplier finance). None of it changes our view of underlying earnings.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Unilever group owns ${OH.promoters.toFixed(2)}% through seven companies (Unilever PLC itself 47.4%). Indian institutions hold ${OH.diis}%, foreign portfolio investors ${OH.fiis}% (down from 10.8% in Sep-2025), the government ${OH.government}% and individuals and others ${OH.public}% (${n0(OH.shareholders)} shareholders, Jun-2026). There is no pledge. The free float (38.1%) is worth ~₹${n0(mcap * 0.381)} cr at the 30-Sep close.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns HUL (Jun-2026)', head: ['Holder', 'Stake', 'Comment'], wide: [2], rows: [
    ['Unilever PLC', '47.4%', 'Listed UK parent'], ['Unilever Group Ltd and five other Unilever companies', '14.5%', 'Overseas holding companies and Indian tea-estate companies'],
    { hl: true, cells: ['**Promoter group**', `**${OH.promoters.toFixed(2)}%**`, 'Unchanged for years'] },
    ['Domestic institutions (mutual funds, insurers)', `${OH.diis}%`, 'Up from 16.0% (Jun-2025)'], ['Foreign portfolio investors', `${OH.fiis}%`, 'Down from 10.2% (Jun-2025)'], ['Individuals and others', `${OH.public}%`, `${n0(OH.shareholders)} shareholders`],
  ], source: 'BSE shareholding pattern via Screener.in (Jun-2026); AR FY26 note 17' } },
  { callout: '**Liquidity: deep.** HUL is a Nifty-50 heavyweight trading ~₹425 cr a day on average (three-month average, Jul-2026, JM Financial/PL), so liquidity is not a constraint. Foreign selling through FY26-27 reflects the sector de-rating; domestic funds have been buyers.' },
] });

module.exports = { guidance, quality, ownership };
