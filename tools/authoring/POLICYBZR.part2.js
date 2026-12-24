// PB Fintech report, part 2: what the company does, history and corporate actions, industry and regulation, tailwind test.
const X = require('./POLICYBZR.ctx');
const { C, D, F, A, n0, n1, sa, sq, Q1, FY26, BS, RG } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const f26 = sa('FY26'), f25 = sa('FY25');
const mix = { core: 53, pbp: 31, paisa: 7, uae: 5, other: 4 };
const cr = pct => n0(FY26.revenue * pct / 100);

const business = {
  id: 'business', nav: 'What PB Fintech does', kicker: 'The business', title: 'A marketplace, not an insurer: commissions from insurers and lenders, with health and term cover at the core',
  blocks: [
    { p: rs(C.business.what) },
    { p: rs(C.business.scale) },
    { exhibit: { type: 'table', title: 'Business lines, FY26', head: ['Business', 'What it is', 'Share of revenue', 'Revenue (₹ cr, approx.)', 'How it earns'], wide: [1, 4], rows: [
      ['Policybazaar core online', 'Consumers compare and buy insurance online or with a Policybazaar advisor on the phone', `${mix.core}%`, cr(mix.core), 'Commission and rewards from insurers on new policies and renewals; ~80% contribution on renewals'],
      ['PB Partners', 'Platform for point-of-sale agents (POSPs) in smaller towns, mostly motor and health', `${mix.pbp}%`, cr(mix.pbp), 'Commission from insurers, most of it passed on to the agents'],
      ['Paisabazaar core online', 'Credit marketplace: personal loans, credit cards, secured loans; free credit scores', `${mix.paisa}%`, cr(mix.paisa), 'Fees from banks and NBFCs per loan or card'],
      ['Policybazaar.ae (UAE)', 'Online insurance marketplace in the UAE, regulated by the central bank', `${mix.uae}%`, cr(mix.uae), 'Commission'],
      ['Others', 'Corporate broking, PB Connect and other lines', `${mix.other}%`, cr(mix.other), 'Commission and fees'],
      { hl: true, cells: ['**Total**', '', '**100%**', `**${n0(FY26.revenue)}**`, ''] },
    ], source: 'AR FY26 (revenue mix rounded to whole per cent, so line amounts are approximate); GAM Research' } },
    { pair: [
      { type: 'column', title: `Insurance broking revenue: ₹${n0(f25.insuranceRev)} cr → ₹${n0(f26.insuranceRev)} cr (+${Math.round((f26.insuranceRev / f25.insuranceRev - 1) * 100)}%)`, unit: 'Segment revenue (₹ crore)', x: ['FY25', 'FY26'], series: [{ name: 'Insurance broking', values: [f25.insuranceRev, f26.insuranceRev], fmt: 'num' }, { name: 'Other services (credit etc.)', values: [f25.otherRev, f26.otherRev], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated note 38 (segments)' },
      { type: 'column', title: `Insurance revenue by quarter: +${Math.round((Q1.insuranceRev / Q1.insuranceRevQ1FY26 - 1) * 100)}% in Q1FY27`, unit: 'Insurance revenue (₹ crore)', x: ['Q1FY26', 'Q1FY27'], series: [{ name: 'Insurance revenue', values: [Q1.insuranceRevQ1FY26, Q1.insuranceRev], fmt: 'num' }], labels: 'all', source: 'Upstox, 6-Aug-2026 (company figures)' },
    ] },
    { callout: rs(`**So what:** ${C.business.protection} Protection is where Policybazaar has built its brand, and it is also the product line (health) where the draft caps bite hardest. ${C.business.renewal}`) },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a 2008 comparison site to a listed broker: 13 years of losses, three years of profit, then a regulatory shock',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['2008', rs(C.history[0].event), 'Venture-funded losses for over a decade'],
      ['2014', rs(C.history[1].event), 'Second marketplace; credit revenue is ~7% of the group today'],
      ['15-Nov-2021', rs(C.history[2].event), `IPO cash funds the treasury book (other income ₹${n0(A.otherIncome[X.b - 4])} cr in FY22, ₹${n0(A.otherIncome[X.b])} cr in FY26)`],
      ['FY24', rs(C.history[3].event), `PAT ₹${n0(sa('FY24').pat)} cr; the composite broker licence adds reinsurance broking to direct broking`],
      ['Apr-2025', rs(C.history[5].event), 'Hospital losses move below the line (share of associate)'],
      ['4-Aug-2025', rs(C.history[4].event), '₹5 cr penalty; compliance directions'],
      ['11-May-2026', rs(C.history[6].event), 'FY27 profit goal of ₹1,000 cr set publicly'],
      ['23-Sep-2026', rs(C.history[7].event), 'HSBC cut its FY28 EPS by 56%; MOSL sees FY28 EPS 30-46% lower'],
    ], source: 'AR FY26; Analyst Day 2026; CNBC-TV18 25-Sep-2026; Screener.in' } },
    { p: rs(`**The draft paper.** ${RG.draft} ${RG.sbsr}`) },
  ],
};

const capsRows = [
  ['Individual health: first year', `${RG.caps.healthFirstIDE}%`, `${RG.caps.healthFirstAgent}%`],
  ['Individual health: renewal', `${RG.caps.healthRenewalIDE}%`, `${RG.caps.healthRenewalAgent}%`],
  ['Motor third-party (older vehicles)', `${RG.caps.motorTpOldIDE}%`, '–'],
  ['Motor own-damage (older vehicles)', `${RG.caps.motorOdOldIDE}%`, '–'],
  ['Term life, multi-year premium: first year / renewal', `${RG.caps.termMultiFirstIDE}% / ${RG.caps.termMultiRenewalIDE}%`, '–'],
  ['Life, premium-paying term 10+ years: first year / renewal', `${RG.caps.lifePpt10FirstIDE}% / ${RG.caps.lifePpt10RenewalIDE}%`, '–'],
];
const industry = {
  id: 'industry', nav: 'Industry & regulation', kicker: 'Industry', title: 'Insurance distribution: a growing pool that the regulator now wants to shrink',
  blocks: [
    { p: rs(D.industry.structure) },
    { p: rs(`**How commissions are set.** ${D.industry.commissions}`) },
    { exhibit: { type: 'table', title: 'Proposed commission caps (% of premium), IRDAI consultation paper of 23-Sep-2026', head: ['Product', 'Distribution entity (brokers, aggregators etc.)', "Insurer's own agents"], wide: [0], rows: capsRows, source: `${RG.src}. A draft for comment, not final; the full grid has more product lines.` } },
    { bullets: [
      '**Who pays:** insurers pay commission out of the premium; the customer pays the same price whichever channel sells the policy, so caps move money from distributors to insurers (and, IRDAI hopes, to lower prices or better claims).',
      '**Why IRDAI acted:** its own data, as summarised by Khaitan, show distributor pay growing 4-5x faster than premium, and group-health commission reaching 93% in some cases.',
      '**What PB says:** life-insurance value per policy is "similar" under the draft, general-insurance value falls to "one-third to 40%" of today before any response (24-Sep call).',
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the insurance tailwind reach shareholders? Demand and share yes; the regulator now decides the price',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Is demand growing?', `Total premium +42% in FY26 and +${Q1.premiumGrowth}% in Q1FY27; new health premium +${Q1.newHealthGrowth}%, new protection +${Q1.newProtectionGrowth}%`, '**Yes**'],
      ['Is PB gaining share?', 'About a quarter of India\'s new term insurance (AR FY26)', '**Yes**'],
      ['Does it reach revenue?', `Revenue +${Math.round((f26.revenue / f25.revenue - 1) * 100)}% in FY26 and +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}% in Q1FY27`, '**Yes**'],
      ['Does it reach margins?', `EBITDA margin ${n1(f25.marginPct)}% (FY25) → ${n1(f26.marginPct)}% (FY26); renewals at ~80% contribution`, '**Yes, until FY27**'],
      ['Will it reach shareholders from FY28?', 'Draft caps cut the commission per policy; management sees core revenue ~30% lower before offsets', '**At risk**'],
    ], source: 'AR FY26; Q1FY27 call; 24-Sep-2026 call; GAM Research' } },
    { callout: '**Verdict:** demand, share and margins have all been moving PB\'s way, and nothing in the draft changes customers\' need for health and term cover. What changes is how much of the premium the distributor keeps. Until IRDAI finalises the rules, the price of PB\'s product is set in a consultation, not in the market.' },
  ],
};

module.exports = { business, history, industry, tailwind };
