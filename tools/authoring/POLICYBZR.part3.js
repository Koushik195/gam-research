// PB Fintech report, part 3: business lines and what the draft does to each, unit economics, moat scorecard.
const X = require('./POLICYBZR.ctx');
const { C, D, F, AJ, n0, n1, sa, sq, SQ, Q1, FY26, G, BL, LINES, build } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const f26 = sa('FY26'), f25 = sa('FY25');
const NM = BL.names;
const gr = k => BL.growth[k].map(v => (v >= 0 ? '+' : '−') + Math.abs(v) + '%').join(' / ');

const segments = {
  id: 'segments', nav: 'Business lines & the draft', kicker: 'Business lines', title: 'Core online insurance earns the profit; PB Partners is the line the draft could close',
  blocks: [
    { h: 'Policybazaar core online: protection-led, with a fast-growing renewal book' },
    { p: rs(`Core online insurance revenue grew ${Q1.coreInsuranceRevGrowth}% in Q1FY27. New protection premium (health and term) grew ${Q1.newProtectionGrowth}%, new health ${Q1.newHealthGrowth}%, and core new premium excluding savings plans ${Q1.coreNewExSavingsGrowth}%. ${C.business.renewal} Management says part of the late-FY26 surge came from the GST cut on individual health and life policies and has started to fade.`) },
    { h: 'PB Partners: agents in smaller towns' },
    { p: `PB Partners sold ₹${n0(Q1.pbPartnersPremium)} cr of premium in Q1FY27 and earned ₹${n0(Q1.pbPartnersRev)} cr of revenue (+${Q1.pbPartnersGrowth}%). Most of that revenue is passed on to the point-of-sale agents, so its margin is thin. Under the draft, agents' pay would come out of the distribution entity's own capped commission; management called the business "challenged" as written. We cut its revenue by 40% in FY28E.` },
    { h: 'Paisabazaar, UAE and PB Health' },
    { p: rs(`${C.business.credit} UAE premium grew ${Q1.uaePremiumGrowth}% in Q1FY27 and is outside IRDAI's reach. ${G.pbHealth}`) },
    { exhibit: { type: 'table', title: 'Our revenue build by business line (₹ crore)', head: ['Business line', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Growth FY27-29E'], wide: [0], rows: [
      ...LINES.map(k => [NM[k], n0(BL.base[k]), ...build.map(r => n0(r[k])), gr(k)]),
      { hl: true, cells: ['**Total revenue**', `**${n0(FY26.revenue)}**`, ...build.map(r => `**${n0(r.rev)}**`), '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'AR FY26 revenue mix and note 38; GAM estimates. The FY26 split uses whole-per-cent mix shares (±₹34 cr a line).' } },
    { p: rs(`**Why these numbers.** ${AJ.build._growthWhy}`) },
  ],
};

const economics = {
  id: 'economics', nav: 'Unit economics', kicker: 'Unit economics', title: 'Three profit measures: adjusted EBITDA ₹725 cr, reported EBITDA ₹508 cr, and a pre-tax profit carried by interest',
  blocks: [
    { p: `The company's adjusted EBITDA (₹${n0(FY26.adjEbitda)} cr in FY26, ${n1(FY26.adjEbitda / FY26.revenue * 100)}% of revenue) leaves out the non-cash ESOP charge (₹${n0(FY26.esop)} cr) and other income. Screener's EBITDA, which we use, keeps the ESOP charge: ₹${n0(f26.ebitda)} cr (${n1(f26.marginPct)}%). Below EBITDA, other income (₹${n0(FY26.otherIncomeAR)} cr, mostly interest) more than covers depreciation and lease interest. That is why net profit (₹${n0(FY26.pat)} cr) is larger than reported EBITDA.` },
    { exhibit: { type: 'table', title: 'From adjusted EBITDA to net profit (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Adjusted EBITDA (company)', n0(f25.adjEbitda), n0(f26.adjEbitda), n0(sq('Q1FY26').adjEbitda), n0(sq('Q1FY27').adjEbitda)],
      ['Reported EBITDA (Screener, after ESOP charge)', n0(f25.ebitda), n0(f26.ebitda), n0(sq('Q1FY26').ebitda), n0(sq('Q1FY27').ebitda)],
      ['Difference (mostly the ESOP charge)', n0(f25.adjEbitda - f25.ebitda), n0(f26.adjEbitda - f26.ebitda), n0(sq('Q1FY26').adjEbitda - sq('Q1FY26').ebitda), n0(sq('Q1FY27').adjEbitda - sq('Q1FY27').ebitda)],
      ['Other income', n0(f25.otherIncome), n0(f26.otherIncome), n0(sq('Q1FY26').otherIncome), n0(sq('Q1FY27').otherIncome)],
      { hl: true, cells: ['**Net profit**', `**${n0(f25.pat)}**`, `**${n0(f26.pat)}**`, `**${n0(sq('Q1FY26').pat)}**`, `**${n0(sq('Q1FY27').pat)}**`] },
    ], source: `AR FY26 (ESOP charge ₹${n0(f25.esop)} cr FY25, ₹${n0(f26.esop)} cr FY26); Upstox 6-Aug-2026 (quarterly adjusted EBITDA); Screener.in` } },
    { bullets: [
      `**Cost base:** employee cost ₹${n0(FY26.employeeCost)} cr (${Math.round(FY26.employeeCost / FY26.revenue * 100)}% of revenue, including ~20,000 advisors and the ESOP charge) and advertising ₹${n0(FY26.adSpend)} cr (${Math.round(FY26.adSpend / FY26.revenue * 100)}%) in FY26 (AR). These are the levers management can pull if commissions fall; it mentioned savings of perhaps 10-15% of revenue.`,
      `**Renewals are the profit engine:** ~80% contribution margin on renewal revenue (AR FY26), against new business that carries the marketing and advisor cost. A 5% renewal cap in health would take most of that away.`,
      `**Profit per premium:** management put profit at ~2% of premium now, with 3% "broadly indicated"; that includes interest income, without which Q1 was below 1% (Q1 call). On FY26 premium of ₹${n0(FY26.premium)} cr, each 0.5 point is ~₹${n0(FY26.premium * 0.005)} cr.`,
    ] },
  ],
};

const moatRows = [
  ['Brand and direct traffic', 'Demand is inbound: direct traffic, brand and word of mouth (company\'s description); ~25% of India\'s new term insurance; 7.5 mn transacting insurance customers', 'Strong'],
  ['Data and underwriting help', '18 years of policy, claims and persistency data; health insurers pay on a combined-operating-ratio model linked to loss ratios', 'Moderate-strong'],
  ['Claims and service', '245,000+ health claims supported in FY26; on-ground claims help in 250+ cities; health persistency 85-90%', 'Moderate-strong'],
  ['Pricing power', 'The commission rate is set by insurers within IRDAI\'s rules; the draft caps it by product', 'Weak'],
  ['Customer lock-in', 'Renewals stay with the original broker unless the customer switches; persistency 85% at first renewal', 'Moderate'],
  ['Balance sheet', `₹${n0(X.BS.treasuryTotal)} cr of cash and investments; can fund losses or new lines through a downturn`, 'Strong'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: strong position with customers and insurers; no power over the price it is paid',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: moatRows.map(r => [r[0], r[1], `**${r[2]}**`]), source: 'AR FY26; Analyst Day 2026; Q1FY27 call; GAM Research' } },
    { p: rs(D.moat) },
    { h: 'What the bears say' },
    { bullets: D.critiques.map(rs) },
    { callout: '**Verdict:** PB has the strongest consumer franchise in Indian insurance distribution, and a cap applied to every channel does not take that away; if anything, scale matters more when margins are thin. But a moat protects share, not the size of the pool, and the draft shrinks the pool.' },
  ],
};

module.exports = { segments, economics, moat };
