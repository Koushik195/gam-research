// Tata Capital report, part 2: what the company does, history and corporate actions (TMFL merger, rights issues,
// IPO, Yogloans), industry, tailwind test.
const X = require('./TATACAP.ctx');
const { C, SG, F, n0, n1, Q1 } = X;
const CA = C.corporateActions, SC = C.shareCount, MF = C.motorFinance, TH = C.tchfl, YG = C.yogloans;
const segRows = Object.keys(SG.aum).map(k => [k, n0(SG.aum[k][4]), n0(SG.aum[k][5]), `${((SG.aum[k][5] / SG.aum[k][1] - 1) * 100).toFixed(0)}%`, `${(SG.aum[k][5] / SG.total[5] * 100).toFixed(1)}%`]);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A diversified, mostly prime lender: homes, small businesses, companies and consumers',
  blocks: [
    { p: `Tata Capital is the Tata group's lending arm and India's third-largest diversified NBFC (non-bank lender), with ₹2,90,502 cr of AUM in Jun-2026, 8.8 mn customers, 1,491 branches in 27 states and union territories, and 30,170 employees. It lends to almost everyone: salaried and self-employed home buyers (through its housing subsidiary, TCHFL), property owners borrowing against their homes or shops, small and mid-sized businesses (working capital, equipment, supply-chain finance), larger companies and infrastructure and clean-energy projects, and consumers (personal loans, two-wheelers, cars, consumer durables, microfinance, education loans, loans against shares). Since May-2025 it also owns the vehicle-finance book of Tata Motors Finance. It earns small amounts from distributing insurance, wealth management and managing private-equity funds.` },
    { exhibit: { type: 'table', title: 'Net AUM by segment (₹ crore)', head: ['Segment', 'Mar-26', 'Jun-26', 'YoY growth', 'Share of AUM'], rows: [...segRows, { hl: true, cells: ['**Total**', n0(SG.total[4]), n0(SG.total[5]), `${((SG.total[5] / SG.total[1] - 1) * 100).toFixed(0)}%`, '100%'] }], source: 'Q1FY27 presentation p19. Other retail = education, microfinance, loans against securities, car loans.' } },
    { p: `**How it makes money.** It borrows at ~7.3% (AAA rating, Tata name), lends at an average ~11.2% on AUM, and keeps ~5% as a net interest margin after funding costs on a slightly smaller borrowing base. Fees, investment and other income add ~1.2%. Costs take ~2.3% and loan losses ~1%. After 25% tax that leaves ~2% of assets as profit. The model is "prime and broad": 86% of loans to retail and SME customers, ~80% backed by collateral (Motilal Oswal, Jun-2026), unsecured retail ${Q1.unsecuredRetailPct}% of AUM. The trade-off: margins half those of high-yield lenders like Shriram or Bajaj Finance's consumer book.` },
    { callout: `**Why it matters:** a prime, diversified book should lose less money in a downturn than a specialist's, but it will never earn a high-yield lender's ROA. Returns rise only through scale (costs falling as a share of loans), a richer mix (more personal, business and microfinance loans, which grew disbursements 38% in Q1FY27) and leverage. That is the whole earnings case.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a Tata Sons subsidiary turned listed lender, with three equity events in five months',
  blocks: [
    { p: `Tata Capital started lending in 2007. In 2024 it merged its lending subsidiaries (Tata Capital Financial Services and Tata Cleantech Capital) into the parent. The RBI classed it as an "upper-layer" NBFC under its scale-based rules, which require such lenders to list; that forced the IPO. Three equity events in FY26 changed the share count from 376 cr to 422 cr (consolidated, net of ESOP-trust shares) and must be kept in mind when reading per-share history:` },
    { exhibit: { type: 'table', title: 'Corporate actions that changed the numbers', head: ['When', 'What', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['8-May-2025 (from 1-Apr-2024)', 'Tata Motors Finance (TMFL) amalgamated; 18,38,67,495 shares to its shareholder (TMF Holdings, a Tata Motors company), shown as "shares pending issue" at Mar-2025', `FY25 restated with TMFL: AUM +₹${n0(MF.aumMar25)} cr (vehicle loans), credit cost 1.4% vs 0.9% ex-TMFL; FY24 → FY25 growth not like-for-like`],
      ['18-Jul-2025', 'Rights issue: 5.1 cr shares at ₹343 (₹1,752 cr)', 'Book up ~₹1,750 cr at a price above book'],
      ['9-Oct-2025 (listed 13-Oct)', 'IPO: 21 cr new shares at ₹326 (₹6,846 cr) plus an offer for sale by existing holders', 'Book up ~₹6,800 cr; borrowings ÷ equity down to 5.2x by Mar-2026'],
      ['FY23-FY25', 'Earlier rights issues (₹594 cr, ₹1,976 cr, ₹1,489 cr raised)', 'Kept leverage near 7x while AUM grew ~30% a year'],
      ['28-Jul-2026', `Yogloans: ${YG.stakePct}% stake (pre-money value up to ₹${YG.preMoneyEquityValueCr} cr plus ₹${YG.primaryInfusionCr} cr of new capital), a gold-loan NBFC with ₹${YG.aumMar26Cr} cr AUM and ${YG.branches} branches`, 'Pending approvals on 30-Sep-2026; ~0.2% of AUM, not in our forecast'],
    ], source: 'Annual Report FY2025-26 (directors\' report, note 22); Q1FY27 presentation p13, p34; Q1FY27 call; Screener.in cash flow' } },
    { p: `**The TMFL merger in plain words.** Tata Motors' captive vehicle lender had a weak book. Tata Capital took it over, closed over 90 of its branches (${MF.branches} left), its staff from ${n0(MF.employeesMar25)} to ${n0(MF.employeesJun26)}, repriced its borrowings and started lending for other carmakers' vehicles (${MF.nonTataOemSharePct}% of new-vehicle disbursements in Q1FY27). The book has been allowed to shrink (net run-off ₹${n0(MF.runoffQ1FY26)} cr in Q1FY26, ₹${n0(MF.runoffQ1FY27)} cr in Q1FY27); it returned to profit in Q4FY26 (Motilal Oswal) and management targets a ~2% ROA by FY28. It cost Tata Capital ~0.3pp of ROA in FY25 (2.1% excluding TMFL vs 1.8% with it) and ~0.2pp in FY26 (2.3% vs 2.1%; company, two-point average assets).` },
    { callout: `**So what:** per-share history before FY26 mixes very different share counts, and FY25 includes a loss-making vehicle book. For valuation we only use the stock's own trading history (since Oct-2025), which is on today's share count (${n1(SC.consolidatedNetOfTrustCr)} cr; ${n1(SC.issuedMar26Cr)} cr issued including ESOP-trust shares).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: NBFC credit growing ~14%, banks growing faster, and funding costs turning up',
  blocks: [
    { p: 'NBFCs (non-bank lenders) grow fastest where banks find lending fiddly: small businesses, used vehicles, self-employed borrowers, small towns. In the quarter to Jun-2026 management described the backdrop as supportive: bank credit growth touched 18.6% in June (a two-year high), NBFC credit grew 14.2% YoY in May (11.4% a year earlier), and the RBI held the repo rate in June with a neutral stance. Part of the bank-credit growth was companies and NBFCs moving from bonds to bank loans as bond yields rose, which also means funding costs for lenders have stopped falling. CPI inflation was 4.38% in June, pushed up by crude prices.' },
    { p: 'Regulation shapes the large NBFCs more than it used to. Under the RBI\'s scale-based regulation the "upper layer" (Tata Capital, Bajaj Finance, Shriram Finance and a few others) faces bank-like rules on capital, governance and disclosure and must list. Two live items on 30-Sep-2026: IRDAI\'s draft caps on the commission lenders earn for selling insurance with loans, and the RBI\'s revolving-credit framework; Citi called both unquantified overhangs on 28-Sep-2026.' },
    { callout: '**Who wins:** in a market where banks are growing fast and funding is getting dearer, the advantage goes to NBFCs with the cheapest money and the broadest product shelf. Tata Capital has both; what it lacks is the high-yield niche that gives Bajaj Finance, Cholamandalam or Shriram a 3%+ ROA.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the credit tailwind reach Tata Capital? Yes, and faster than the industry',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Sector tailwind', 'Does it reach Tata Capital?', 'Evidence'], wide: [2], rows: [
      ['NBFC credit growth ~14%', 'Yes, and more', 'AUM +22% YoY in Q1FY27 (+28% without Motor Finance); guidance 23-25%'],
      ['Small-business credit gap', 'Yes', 'SME AUM +34% YoY (₹80,567 cr); 28% of AUM'],
      ['Housing and affordable housing', 'Yes', `TCHFL AUM +${TH.aumGrowthYoY}% (₹${n0(TH.aumJun26)} cr), ROE ${TH.roeQ1}%, net NPA ${TH.nnpa}%`],
      ['Unsecured consumer credit recovering after 2024-25 stress', 'Partly', 'High-margin disbursements +38% but AUM +10%; personal loans +11% YoY'],
      ['Commercial vehicles', 'No (yet)', 'Motor Finance AUM −20% YoY; CV loans −18.5% YoY'],
      ['Falling funding costs (2025 rate cuts)', 'Fading', 'Cost of borrowings 7.1% in Q4FY26, 7.3% in Q1FY27'],
    ], source: 'Q1FY27 presentation p19-22, p29, p36; Q1FY27 call' } },
    { callout: `**Verdict:** the tailwind reaches Tata Capital, and its growth runs ahead of the sector because it is taking share in SME, LAP and housing. The cost is lower margins: much of the growth is in prime, secured, lower-yield loans, so NIM does not rise with growth. Our forecast has AUM growing ${F.aumGrowth.map(v => n0(v)).join(' / ')}% in FY27-29E.` },
  ],
};

module.exports = { business, history, industry, tailwind };
