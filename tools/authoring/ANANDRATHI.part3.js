// Anand Rathi Wealth report, part 3: segment chapters (mutual-fund distribution; structured products) and the reported-vs-adjusted
// reconciliation with our margin build.
const X = require('./ANANDRATHI.ctx');
const { C, F, A, b, n0, n1, Q1, FY26, SA, SQ, YRS, CB, core, esopAfterTax, patPreEsop, AS, ES } = X;
const P = C.profile;
const s26 = SA.at(-1);

const mf = {
  id: 'mf', nav: 'Mutual-fund distribution', kicker: 'Segment 1', title: 'Mutual-fund distribution: 43% of revenue, a recurring ~1% trail on ₹60,000 cr, and the company\'s share of equity flows up 13x since FY20',
  blocks: [
    { p: `Mutual-fund distribution revenue was ₹${FY26.mfRev} cr in FY26 (+${Math.round((FY26.mfRev / SA.at(-2).mfRev - 1) * 100)}%) and ₹${Q1.mfRev} cr in Q1FY27 (+${Math.round((Q1.mfRev / Q1.mfRevPrev - 1) * 100)}%). MF AUM (equity and debt) was ₹${n0(P.mfAumCr)} cr at Jun-2026 (+16% YoY). The fee is a trail paid by the fund house every year on regular-plan units: ${SA.slice(1).map(a => `${a.mfYield}%`).join(', ')} of average MF AUM in FY22-26 (GAM arithmetic). Equity MF net sales were ₹${n0(Q1.eqMfFlows)} cr in Q1FY27 (₹${n0(Q1.eqMfFlowsPrev)} cr a year earlier) and monthly SIPs ₹${Q1.sipMonthly} cr in Jun-2026 (₹${Q1.sipMonthlyPrev} cr).` },
    { pair: [
      { type: 'column', title: 'MF AUM: 3.5x since FY21', unit: 'Closing mutual-fund AUM (₹ \'000 crore)', x: [...SA.map(a => a.fy), 'Q1FY27'], series: [{ name: 'MF AUM', values: [...SA.map(a => Math.round(a.mfAum / 100) / 10), Math.round(P.mfAumCr / 100) / 10], fmt: 'n1' }], labels: 'all', source: 'Company decks FY21-Q1FY27' },
      { type: 'line', title: 'Yields: MF steady near 1%, structured products falling', unit: 'Revenue ÷ average AUM (%); GAM arithmetic', x: SA.slice(1).map(a => a.fy), series: [{ name: 'Mutual funds', values: SA.slice(1).map(a => a.mfYield), fmt: 'n2' }, { name: 'Other products (SP and others)', values: SA.slice(1).map(a => a.ofpYield), fmt: 'n2' }], labels: 'all', min: 0, max: 3, source: 'Company decks; GAM arithmetic' },
    ] },
    { callout: '**What we watch.** Pressure on fund expense ratios: asked whether AMCs pass cuts on to distributors, the Joint CEO said "1, 2, 3 bps of transmission might happen here or there" on a yield of about 1.09% after GST, because a distributor with 2.3% of the industry\'s FY26 net equity sales (0.18% in FY19-20) has bargaining power (Q1FY27 call). A shift of clients to direct plans or fee-only advice would hit this line.' },
  ],
};

const sp = {
  id: 'sp', nav: 'Structured products', kicker: 'Segment 2', title: 'Structured products: 56% of revenue, booked up front, and mostly bought from the group\'s own NBFC',
  blocks: [
    { p: `"Other financial products" revenue was ₹${FY26.ofpRev} cr in FY26 (+${Math.round((FY26.ofpRev / SA.at(-2).ofpRev - 1) * 100)}%) and ₹${Q1.ofpRev} cr in Q1FY27 (+${Math.round((Q1.ofpRev / Q1.ofpRevPrev - 1) * 100)}%). Most of it comes from market-linked debentures (MLDs): bonds whose payoff is tied to the Nifty, typically protecting capital in a fall and sharing part of the rise. Anand Rathi designs the payoff with the issuer, buys the paper and sells it to clients, booking its margin when it sells. Structured-product AUM was ₹${n0(P.spAumCr)} cr at Jun-2026 (27% of AUM). Primary issuance was ₹1,704 cr (Q1FY26), ₹1,815 cr (Q3FY26), ₹1,895 cr (Q4FY26) and ₹${n0(Q1.mldPrimary)} cr (Q1FY27, incl. ₹${Q1.mldPrimaryThird} cr from third-party issuers); secondary sales ₹755 cr, ₹716 cr, ₹1,101 cr and ₹${n0(Q1.mldSecondary)} cr (Q4FY26 and Q1FY27 calls).` },
    { exhibit: { type: 'table', title: 'Who issues what the company sells', head: ['Item', 'FY25', 'FY26', 'Note'], rows: [
      ['Structured products bought from related parties (₹ cr)', n0(FY26.rptPurchasesSpPrevCr), n0(FY26.rptPurchasesSpCr), 'AR FY26 standalone note 28: "other related parties", mainly ARGFL'],
      ['Other financial products revenue (₹ cr)', n0(SA.at(-2).ofpRev), n0(FY26.ofpRev), 'Company deck'],
      ['Revenue ÷ related-party purchases', `${(SA.at(-2).ofpRev / FY26.rptPurchasesSpPrevCr * 100).toFixed(1)}%`, `${(FY26.ofpRev / FY26.rptPurchasesSpCr * 100).toFixed(1)}%`, 'GAM arithmetic: a rough margin on what is bought (secondary trades and other products blur it)'],
      ['Q1FY27 primary issuance: group / third party (₹ cr)', '–', `${n0(Q1.mldPrimaryGroup)} / ${Q1.mldPrimaryThird}`, 'Q1FY27 call'],
    ], source: 'AR FY26 note 28; company decks; Q1FY27 call; GAM arithmetic' } },
    { callout: '**Why this is the crux of the stock.** Structured products earn more than mutual funds (other-products yield ~1.8% of average AUM vs ~1.0%), cushion clients in falls (the company says its highest-beta client portfolio is 0.6-0.65) and set the firm apart from fund-only distributors. But the revenue is front-loaded and depends on (1) one group NBFC, ARGFL, being able to issue and hedge the paper, (2) tax and SEBI rules on MLDs and (3) markets. Bernstein\'s 2025 initiation cited the reliance on MLDs. The Joint CEO\'s answer on the Q1FY27 call: structured products are "a market risk reduction mechanism", and buying mostly from the group is itself a "derisking" because two popular structured-product issuers in India "almost went belly up". We read the concentration as a risk to monitor (ARGFL\'s funding and hedging), not one to dismiss.' },
  ],
};

const recon = {
  id: 'recon', nav: 'Two sets of profit', kicker: 'Reconciliation', title: 'Reported vs "adjusted" profit: the fair-value gain and the ESOP charge, and how we forecast both',
  blocks: [
    { p: `Since Q4FY26 the company has put an "adjusted" profit first, excluding fair-value gains on investments (the ARGFL stake), ESOP expenses and their tax effect. FY26: reported profit to owners ₹${FY26.patOwners} cr includes a ₹${FY26.fvGain} cr fair-value gain and a ₹${FY26.esop} cr ESOP charge; adjusted ₹${FY26.patAdj} cr. Q1FY27: reported ₹${Q1.pat} cr includes ~₹${Q1.fvGain} cr of fair-value gain and ~₹${Q1.esop} cr of ESOP cost (GAM arithmetic from the deck); adjusted ₹${Q1.patAdj} cr. FY27 guidance (₹460 cr PAT) is adjusted. We treat the two items differently: the **ESOP charge is a real cost** of paying the CEO and Joint CEO (₹${ES.totalCr} cr of fair value over four years), so it stays in our EBITDA; the **fair-value gains** are unrealised revaluations of a related-party stake by an outside valuer every six months, so we forecast none (one-off rule).` },
    { exhibit: { type: 'table', title: 'Our margin build (₹ crore)', head: ['', 'FY26', ...YRS], rows: [
      ['Revenue from operations', n0(A.sales[b]), ...F.sales.map(n0)],
      ['Core EBITDA margin (before ESOP)', `${n1((A.ebitda[b] + FY26.esop) / A.sales[b] * 100)}%`, ...CB.coreMarginPct.map(v => `${v}%`)],
      ['Core EBITDA', n0(A.ebitda[b] + FY26.esop), ...core.ebitdaCore.map(n0)],
      ['− ESOP 2025 charge (graded vesting)', n0(FY26.esop), ...CB.esopCharge.map(v => n0(v))],
      { hl: true, cells: ['**= EBITDA (model)**', `**${n0(A.ebitda[b])}**`, ...F.ebitda.map(v => `**${n0(v)}**`)] },
      ['Other income (FY26 incl. ₹54.6 cr fair-value gain)', n0(A.otherIncome[b]), ...F.otherIncome.map(n0)],
      ['Net profit, reported basis', n0(A.pat[b]), ...F.pat.map(n0)],
      ['Net profit before ESOP, no fair-value gains (≈ company "adjusted")', n0(FY26.patAdj), ...patPreEsop.map(n0)],
    ], source: 'AR FY26; company decks; GAM estimates; ESOP schedule from AR FY26 (Board\x27s report and standalone note 30), GAM arithmetic' } },
    { callout: `**How to read it.** Our FY27E profit before ESOP (₹${n0(patPreEsop[0])} cr) is ${patPreEsop[0] >= 460 ? 'slightly above' : 'below'} the ₹460 cr guidance; the company beat its FY26 guidance (₹386 cr vs ₹375 cr). Reported FY27 profit will also carry the Q1 fair-value gain (~₹${Q1.fvGain} cr before tax), which we leave out. The ESOP charge falls from ~₹${CB.esopCharge[0]} cr to ~₹${CB.esopCharge[2]} cr by FY29E and ₹${ES.chargeCr[4]} cr in FY30E, which is why reported EPS growth is lumpy: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E against ~${Math.round(X.patPreCagr)}% a year before ESOP.` },
  ],
};

module.exports = { mf, sp, recon };
