// Kotak Mahindra Bank report, part 4: capital and ROE, the subsidiaries, moat, Q1FY27 and guidance, earnings quality.
const X = require('./KOTAKBANK.ctx');
const { C, D, K, Q1, AK, n0, n1, pc, SUBS, SUBS_LO, SUBS_HI, KSUB, subsBookNow, INV } = X;
const SK = C.subsKpis, PL = D.street.plSotp, SV = D.street.subsValues;
const k0 = K[0], k3 = K[3], g = (a, b) => pc((b / a - 1) * 100);
const rwa = Q1.nwSa / (Q1.cet1Sa / 100), excess = rwa * (Q1.cet1Sa - 16) / 100;

const capital = {
  id: 'capital', nav: 'Capital and returns', kicker: 'Capital', title: 'Capital: CET1 of 22%, far more than the bank needs, and the main reason ROE is ~11%',
  blocks: [
    { p: `At Jun-2026 the bank's capital adequacy ratio was ${Q1.carSa}% and its CET1 ratio ${Q1.cet1Sa}% (group: ${Q1.carCons}% / ${Q1.cet1Cons}%). The RBI floor for CET1 including the conservation buffer is 8%. Its capital adequacy ratio has been above 20% at every March since FY22; it has paid out little (FY26 dividend ₹0.65 a share, ~₹650 cr, under 5% of bank profit) and grown loans at ~15%, so capital keeps building. Average liquidity coverage was ${Q1.lcrAvg}% in Q1FY27.` },
    { p: `**Our rough arithmetic on the cost of that capital:** if bank net worth (₹${n0(Q1.nwSa)} cr) is close to CET1 capital, risk-weighted assets are ~₹${n1(rwa / 1e5)} lakh crore, and capital above a still-conservative 16% CET1 is ~₹${n0(Math.round(excess / 1000) * 1000)} cr, about ${Math.round(excess / Q1.nwSa * 100)}% of the bank's equity. Earning only treasury yields, that surplus lowers bank ROE by roughly 2 points. Deutsche Bank India and ECL will use some of it; a higher payout would use more.` },
    { pair: [
      { type: 'column', title: 'Bank capital ratios at March', unit: 'Capital adequacy ratio, standalone (%)', x: AK.map(k => k.fy), series: [{ name: 'CRAR', values: AK.map(k => k.crar), fmt: 'n1' }], labels: 'all', min: 0, max: 25, source: 'AR FY25-FY26; Q4FY26 presentation' },
      { type: 'line', title: 'Bank ROE by quarter: ~11-12%', unit: 'Return on average equity, standalone, annualised (%)', x: K.map(k => k.q), series: [{ name: 'ROE', values: K.map(k => k.roe), fmt: 'n1' }], labels: 'all', min: 0, max: 15, source: 'Q1FY27 presentation; Q4FY26 presentation' },
    ] },
    { callout: '**So what:** Kotak\'s bank earns a ~2% ROA (1.97% in FY26, 2.14% in Q1FY27) but turns it into only ~11-12% ROE because its assets are just ~6x equity (₹7.83 lakh crore of assets on ₹1.35 lakh crore of net worth at Mar-2026). Until capital is used or returned, the stock deserves a lower P/B than its ROA alone would suggest; that is why we, like the street, value the bank on a modest ~1.9x core book.' },
  ],
};

const subsidiaries = {
  id: 'subsidiaries', nav: 'The subsidiaries', kicker: 'Sum of the parts', title: `The subsidiaries: worth ~₹${n0(SUBS)} a share on the street's numbers, about a third of the price`,
  blocks: [
    { p: `None of Kotak's subsidiaries is listed, so their value has to be estimated. Brokers value each on the yardstick its listed peers trade on: broking on P/E, the AMC on a percentage of assets under management, life insurance on embedded value, car loans on book. Prabhudas Lilladher's breakdown (19-Jul-2026) is below. Four notes disclose a total; net of the holding-company discount they range ₹${n0(SUBS_LO)}-${n0(SUBS_HI)} a share, median ₹${n0(SUBS)}.` },
    { pair: [
      { type: 'table', title: 'Prabhudas Lilladher\'s sum of the parts (₹ a share)', head: ['Part', '₹/share', 'Basis'], rows: PL.rows.map(r => [r[0], n0(r[1]), r[2]]), source: 'Prabhudas Lilladher, 19-Jul-2026' },
      { type: 'table', title: 'Subsidiary value net of holding discount (₹ a share)', head: ['Broker (19-Jul-2026)', '₹/share'], rows: [...Object.entries(SV).filter(([k, v]) => k !== '_note' && k !== 'median').map(([k, v]) => [k, n0(v)]), ['**Median (used by GAM)**', `**${n0(SUBS)}**`]], source: 'Broker notes as cited in the street table' },
    ] },
    { exhibit: { type: 'table', title: 'The main subsidiaries in numbers', head: ['Business', 'Key metric', 'FY26 PAT (₹ cr)'], rows: [
      ['Kotak Securities', `Overall market share ${SK.securitiesMktShare}% (Q1FY27)`, n0(SK.securitiesFY26Pat)],
      ['Kotak AMC', `Average AUM ₹${n0(SK.amcQ1Aaum)} cr; equity share ${SK.amcEquityShare}%; SIP ₹${n0(SK.amcSipJun26)} cr a month`, '1,082 (incl. trustee)'],
      ['Kotak Life', `Embedded value ₹${n0(SK.lifeIEVMar26)} cr (Mar-26); VNB ₹${n0(SK.lifeVNBFY26)} cr, margin ${SK.lifeVNBMargin}%; solvency ${SK.lifeSolvency}x`, '628'],
      ['Kotak Prime', `Customer assets ₹${n0(SK.primeCustomerAssets)} cr; ROA ${SK.primeRoa}%`, '1,008'],
    ], source: 'Q1FY27 presentation p.13-16; Q4FY26 presentation p.4, 16-18' } },
    { callout: `**How we use it:** ₹${n0(SUBS)} a share is ${n1(KSUB)}x the subsidiaries' book value (₹${n1(subsBookNow)} a share at Jun-2026: group net worth less bank net worth). The bank's core book deducts the ₹${n1(INV)} a share the bank paid for its subsidiaries, so they are not counted twice. We keep the street's value rather than build our own: it is the market's convention for an unlisted group, and our own check (PL's multiples) is within the range.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: a strong brand across banking, broking and funds; deposits no longer a clear edge',
  blocks: [
    { exhibit: { type: 'table', title: 'Where Kotak is strong, and where it is not', head: ['Source of advantage', 'Strength', 'Evidence'], wide: [2], rows: [
      ['Integrated group: bank + broking + AMC + insurance + investment banking', 'Strong', 'Subsidiaries earned ~27% of FY26 group profit; Kotak Securities 13.8% market share'],
      ['Affluent and HNI franchise', 'Strong', 'Private Banking and Solitaire; Deutsche Bank India adds ~1.5 lakh affluent and SME customers'],
      ['Underwriting and asset quality', 'Strong', 'GNPA 1.18%, NNPA 0.27%; credit cost 46bp in Q1FY27'],
      ['Capital', 'Very strong', `CET1 ${Q1.cet1Sa}%: can grow or acquire without raising equity`],
      ['Low-cost deposits', 'Medium (was strong)', `CASA ratio ${Q1.casaRatio}% vs 60.7% in FY22`],
      ['Scale', 'Medium', 'Smaller than HDFC Bank, ICICI Bank and Axis Bank among private banks'],
      ['Technology and digital', 'Medium', 'The 2024 RBI order restricted digital onboarding and new cards until Feb-2025; the bank says its three pillars, incl. technology, are "now fully aligned" (AR FY26)'],
    ], source: 'Company presentations, AR FY26, Screener.in; GAM Research' } },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: 'Q1FY27: bank profit +26% on lower credit cost; management will not guide on NIM',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26, standalone bank (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'YoY'], rows: [
      ['Net interest income', n0(k0.nii), n0(k3.nii), g(k0.nii, k3.nii)], ['Other income', n0(k0.otherIncome), n0(k3.otherIncome), g(k0.otherIncome, k3.otherIncome)],
      ['Operating expenses', n0(k0.opex), n0(k3.opex), g(k0.opex, k3.opex)], ['Operating profit', n0(k0.opProfit), n0(k3.opProfit), g(k0.opProfit, k3.opProfit)],
      ['Provisions', n0(k0.prov), n0(k3.prov), g(k0.prov, k3.prov)], { hl: true, cells: ['**Profit after tax**', n0(k0.pat), n0(k3.pat), g(k0.pat, k3.pat)] },
      ['Consolidated profit after tax', n0(k0.patCons), n0(k3.patCons), g(k0.patCons, k3.patCons)], ['NIM', `${k0.nim}%`, `${k3.nim}%`, '–'], ['Cost-to-income', `${k0.costToIncome}%`, `${k3.costToIncome}%`, '–'],
    ], source: 'Q1FY27 presentation; Q1FY27 call (18-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 18-Jul-2026)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Growth', '"Between organic and inorganic, we will comfortably drive over system level kind of growth"; no growth guidance, "we will maintain the market share" (institutional)'],
      ['NIM', '"We would not like to provide any specific guidance on the NIM going forward"'],
      ['Costs', 'Cost growth 8% YoY; cost to total assets 2.83% → 2.66%'],
      ['ECL', 'One-time impact "less than 2% of our net worth"; credit cost up "about 12 to 15 bps once implemented"'],
      ['Deutsche Bank India', '₹281 cr; "will be ROE accretive"; closes in September 2027; will consume some excess capital'],
      ['CEO succession', '"As per the RBI timeline and the regulatory timeline"; board and NRC committed'],
    ], source: 'Q1FY27 call transcript' } },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: two one-off gains to strip out; otherwise clean',
  blocks: [
    { exhibit: { type: 'table', title: 'One-offs and presentation issues', head: ['Item', 'Amount', 'Our treatment'], wide: [2], rows: [
      ['Gain on selling 70% of Kotak General (Q1FY25)', '₹3,013 cr post-tax consolidated (₹2,730 cr standalone)', 'Excluded from FY25 core profit (₹19,113 cr); in reported FY25 (₹22,126 cr) and therefore in the FY26 base effect'],
      ['Gain on the Infina stake sale (Q4FY26)', '₹185 cr consolidated (₹1,094 cr at KMCC)', 'Excluded from FY26 core profit (₹19,103 cr)'],
      ['Insurance in the consolidated P&L', 'Premiums in other income; benefits and reserve changes in expenses', 'Inflates both lines; we forecast them net (other income and opex move together)'],
      ['Auditors', 'Deloitte Haskins & Sells and M M Nissim & Co (joint), FY26', 'Opinion not modified'],
    ], source: 'AR FY26 p.49-50, 226; Q4FY26 presentation p.3' } },
    { callout: '**Our view (GREEN):** profit converts into book value almost one for one (payout <5%), provisions are conservative (PCR 78%), and the one-off gains are clearly disclosed. For a bank, cash flow from operations is not a test of earnings quality.' },
  ],
};

module.exports = { capital, subsidiaries, moat, guidance, earningsQuality };
