// Anand Rathi Wealth report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ANANDRATHI.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SA } = X;
const P = C.profile;
const s25 = SA.at(-2), s26 = SA.at(-1), s21 = SA[0];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A relationship-manager-led wealth firm for HNI families, earning on mutual funds and on structured products it buys from its own group',
  blocks: [
    { p: `Anand Rathi Wealth advises ~${n0(P.families)} active client families through ${P.rms} relationship managers (RMs), mostly families with ₹5-50 cr of investable wealth. Total AUM was ₹${n0(P.aumCr)} cr at Jun-2026: mutual funds ₹${n0(P.mfAumCr)} cr, structured products ₹${n0(P.spAumCr)} cr and other assets ₹${n0(P.otherAumCr)} cr (Q1FY27 deck p.39). It does not manage money itself, lend, or sell stocks, PMS or long-only AIFs to its clients (Q1FY27 call). It earns in two ways:` },
    { bullets: [
      `**Mutual-fund distribution (${Math.round(FY26.mfRev / FY26.revOps * 100)}% of FY26 revenue):** trail commission paid by fund houses on clients' regular-plan holdings, ~1.0% a year of average MF AUM (${s26.mfYield}% in FY26; "~1.09% post GST" on equity funds per the Joint CEO). Recurring and tied to market levels.`,
      `**Other financial products (${Math.round(FY26.ofpRev / FY26.revOps * 100)}%):** mostly market-linked debentures (MLDs, "structured products") with defined payoffs linked to the Nifty, bought from issuers and sold to clients. The company books the margin up front when it sells (management: ~1.17-1.18% a year if accounted like a mutual fund). Primary issuance in Q1FY27 was ₹${n0(Q1.mldPrimary)} cr (₹${n0(Q1.mldPrimaryGroup)} cr through group companies, ₹${Q1.mldPrimaryThird} cr third-party) plus ₹${n0(Q1.mldSecondary)} cr of secondary sales.`,
      `**Small businesses:** Digital Wealth for mass-affluent clients (₹${n0(P.dwAumCr)} cr AUM, ${n0(P.dwClients)} clients) and the OFA software platform for independent advisers (${n0(P.ofaSubscribers)} subscribers), about ₹${FY26.itRev} cr of "IT-enabled services" revenue.`,
    ] },
    { pair: [
      { type: 'hbar', title: 'AUM by product, Jun-2026', unit: '₹ \'000 crore', x: ['Mutual funds', 'Structured products', 'Others'], series: [{ name: 'AUM', values: [P.mfAumCr, P.spAumCr, P.otherAumCr].map(v => Math.round(v / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 deck p.39' },
      { type: 'column', title: 'Revenue by product: structured products still the larger half', unit: '₹ crore, company deck', x: SA.map(a => a.fy), series: [{ name: 'Mutual funds', values: SA.map(a => a.mfRev), fmt: 'num' }, { name: 'Other financial products', values: SA.map(a => a.ofpRev), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.41' },
    ] },
    { callout: `**The model in one line:** RMs who stay for decades, a fixed asset-allocation recipe (equity mutual funds plus Nifty-linked structured products, no stock-picking, no gold) and very low client loss (${P.attritionPctAum}% of AUM lost in Q1FY27). ${n1(P.share50crPlus + P.share5to50cr)}% of AUM is with families holding ₹5 cr+ there (Jun-2026; ${n1(P.share50crPlus2021 + 48.9)}% in Jun-2021). AUM per RM rose to ₹${P.aumPerRmCr} cr from ₹${P.aumPerRmPrevCr} cr a year earlier.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a mutual-fund distributor (2002) to a ₹1 lakh crore wealth firm; four bonus issues, one buyback and no equity raised since listing',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'Company decks and AR FY26; NSE circular; as noted' } },
    { p: `**Effect on the numbers.** The bonus issues (1:2 in FY22, 1:1 in Mar-2025 and 1:1 with record date 3-Jun-2026) changed only the share count: 16,60,41,268 shares after the Jun-2026 bonus. Every per-share figure in this report is restated to that basis (Screener does the same). FY26 EPS ₹${n2(A.eps[b])} (AR basic ₹${FY26.epsBasicPreBonus} before the bonus = ₹${n2(FY26.epsBasicPreBonus / 2)} after); dividend ₹${FY26.dps} a share after the bonus. The 24.8 lakh ESOP 2025 options (after the bonus) would add 1.5% to the share count from 2027; they are not in our base count.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian household savings are moving into mutual funds; HNI wealth management is crowded but still under-penetrated',
  blocks: [
    { p: 'Indian households held ~₹508 lakh crore of financial assets at Mar-2026, of which direct equity was ~₹51 lakh crore (10%) and mutual funds ~₹27 lakh crore (5.3%), up from 6.1% and 2.5% in Mar-2015; deposits were still 34% (company estimates, Q1FY27 deck p.32). Mutual-fund industry assets were ₹83.5 lakh crore in May-2026, from ₹23.8 lakh crore in Mar-2019 (AMFI, deck p.30). Anand Rathi\'s share of equity mutual-fund net inflows rose from 0.18% in FY20 to 2.30% in FY26, and its share of equity MF assets from 1.01% (Mar-2019) to 1.48% (Mar-2026) (deck p.8).' },
    { exhibit: { type: 'table', title: 'Who competes for the same clients', head: ['Type', 'Examples', 'How they compete'], wide: [2], rows: [
      ['Listed wealth managers', '360 ONE WAM, Nuvama Wealth', 'Larger, more ultra-rich clients, own funds and lending; 360 ONE and Nuvama pay up for senior RMs'],
      ['Banks\' private banking units', 'HDFC Bank, ICICI, Kotak, Axis (Burgundy)', 'Balance-sheet relationships and in-house products; wealth is one line among many'],
      ['Broker-led wealth arms and platforms', 'Motilal Oswal, IIFL Capital, Angel One, Groww', 'Cheaper direct plans and digital access for the mass affluent'],
      ['New, venture-funded wealth firms', 'Not named by the company', 'Hire RMs at high pay with their books: three of Anand Rathi\'s RMs (₹758 cr of AUM) left in Q3FY26; it kept ~₹658 cr (MOSL 10-Jul-2026)'],
    ], source: 'Q1FY27 call; MOSL 10-Jul-2026; GAM Research' } },
    { callout: '**Regulation is the swing factor.** Distribution trail fees depend on SEBI\'s caps on mutual-fund expense ratios (cut again in 2026; the company says AMCs passed on only 1-3 bps of it). Structured products were hit once already: from 1-Apr-2023 gains on market-linked debentures are taxed as short-term gains at slab rates (Section 50AA), which removed their tax advantage over mutual funds. The company kept growing structured-product AUM after that (₹10,974 cr Mar-2023 to ₹26,472 cr Mar-2026), which says clients buy the payoff, not only the tax break. A further rule change on MLD sales to retail or HNI clients is the main regulatory risk (our view).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the savings shift reach Anand Rathi? Yes: its flows and AUM grew faster than the industry\'s; the fee rate is slipping',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwind vs what Anand Rathi captured', head: ['Measure', 'Industry', 'Anand Rathi', 'Verdict'], rows: [
      ['Mutual-fund assets', '₹23.8 lakh crore (Mar-2019) to ₹83.5 lakh crore (May-2026), ~19% a year', `MF AUM ₹${n0(s21.mfAum)} cr (FY21) to ₹${n0(s26.mfAum)} cr (FY26), ${Math.round((Math.pow(s26.mfAum / s21.mfAum, 1 / 5) - 1) * 100)}% a year`, 'Ahead'],
      ['Equity MF net inflows', `₹3,46,536 cr in FY26`, `₹${n0(FY26.eqMfFlows)} cr, share ${FY26.eqMfShareFlows}% (0.18% in FY20)`, 'Ahead: share up 13x'],
      ['Total AUM', '–', `₹${n0(s21.aum)} cr to ₹${n0(s26.aum)} cr (FY21-26), ${Math.round((Math.pow(s26.aum / s21.aum, 1 / 5) - 1) * 100)}% a year; net inflows ₹${n0(FY26.netFlows)} cr in FY26 (${Math.round(FY26.netFlows / s25.aum * 100)}% of opening AUM)`, 'Ahead'],
      ['Fee rate', 'SEBI expense-ratio cuts', `Revenue ÷ average AUM 1.53% (FY23) to 1.35% (FY26); structured-product yield ${SA[2].ofpYield}% to ${s26.ofpYield}%`, 'Behind: mix and pricing'],
      ['Client base', 'HNI population growing (company cites ~15.6% CAGR in HNIs, deck p.31)', `Families ${n0(FY26.familiesPrev)} to ${n0(FY26.families)} in FY26 (+${Math.round((FY26.families / FY26.familiesPrev - 1) * 100)}%); ${n0(P.families)} at Jun-2026`, 'In line'],
    ], source: 'Company decks FY21-Q1FY27 (AMFI data as quoted by the company); GAM arithmetic' } },
    { callout: '**Verdict: the tailwind reaches Anand Rathi in assets and flows**, faster than the industry, because its RMs keep their clients and grow wallet share. Revenue grows more slowly than AUM because the revenue yield is falling: structured products are a smaller share of new money and markets lift MF assets more than issuance. Our forecasts assume AUM +22-23% a year and ~3 bps a year less yield (our view).' },
  ],
};

module.exports = { business, history, industry, tailwind };
