// Power Finance Corporation report, part 2: the business and group, history, and the power-sector backdrop.
const X = require('./PFC.ctx');
const { C, SG, S, n0, n1, n2, price, closes, SH, recMktPs } = X;
const G = C.group, L = SG.lps, R = SG.rdss;
const recMcap = G.rec.recSharesTotal * closes.RECLTD, recStakeMkt = S.rec.shares * closes.RECLTD;
const consLoans = C.consolidated.FY26.loanBook, recLoansDerived = consLoans - C.annualKpis[4].aum;

const business = {
  id: 'business', nav: 'What PFC does', kicker: 'The business', title: 'What PFC does: the Government\'s lender to the power sector, and REC\'s parent',
  blocks: [
    { p: `Power Finance Corporation was set up by the Government in 1986 to finance power projects. It is an RBI-regulated infrastructure finance company and a Maharatna public-sector company, 55.99% owned by the Government. It lends long-term money (typically 10-20 years) to state power utilities (generation, transmission and distribution companies), central-sector companies such as NTPC and NPCIL, joint ventures and private developers, and in recent years to infrastructure outside power (roads, irrigation, refineries, ports). It raises money mostly through bonds, bank loans and foreign-currency loans, and earns the spread. With 552 employees and a ₹5.80 lakh cr book, its costs are tiny; the business is about pricing, funding and credit.` },
    { p: `PFC also owns 52.63% of REC Ltd (bought from the Government in March 2019 for ₹14,500 cr), a listed lender of about the same size (consolidated PFC's loan book of ₹${n0(consLoans)} cr less PFC's own ₹5,80,115 cr implies ~₹${n2(recLoansDerived / 100000)} lakh cr at REC). At the 30-Sep-2026 close REC was worth ₹${n0(recMcap)} cr, so PFC's stake was ₹${n0(recStakeMkt)} cr: ${n0(recStakeMkt / (price * SH) * 100)}% of PFC's own market value. That is why the street values PFC as two pieces, and why the merger matters.` },
    { exhibit: { type: 'table', title: 'The group at 30-Sep-2026', head: ['Entity', 'PFC stake', 'What it does', 'Size', 'In our valuation'], wide: [2], rows: [
      ['PFC (standalone)', '–', 'Power and infrastructure lending', 'Loans ₹5.70 lakh cr (Jun-26); net worth ₹1,08,548 cr', 'Core: P/B on Sep-28E book less subsidiaries\' cost'],
      ['REC Ltd (listed)', '52.63%', 'Power and infrastructure lending (same customers)', `~₹5.8 lakh cr loans; market value ₹${n0(recMcap)} cr`, `30-Sep close ₹${closes.RECLTD} less 20% = ₹${n0(recMktPs)} a share`],
      ['PFC Consulting', '100%', 'Bid-process coordinator for transmission projects; advisory', `FY26 income ₹${n0(G.pfccl.incomeFy26)} cr, PAT ₹${n1(G.pfccl.patFy26)} cr, net worth ₹${n1(G.pfccl.netWorthFy26)} cr`, 'Book'],
      ['PFC Infra Finance IFSC (PIFIL)', '100%', 'Foreign-currency lending from GIFT City; started 27-Apr-2026', 'Equity ₹500 cr; assets ₹549 cr (Mar-26)', 'Cost'],
      ['Listed equity stakes', 'small', 'NHPC, Coal India, Suzlon, PTC India, PXIL (FVOCI)', 'Cost ~₹2,100 cr; at fair value inside standalone book', 'Inside core book'],
    ], source: 'Annual Report FY2025-26; Q1FY27 presentation; NSE closes 30-Sep-2026' } },
    { callout: '**Basis used in this report:** our model is **standalone PFC** (REC and the other subsidiaries at cost), because the street values it that way and because the engine cannot carry REC at market. REC enters only through our sum of the parts, at PFC\'s 52.63%; REC\'s outside shareholders (47.37%, shown as minority interest in the consolidated accounts) are therefore never counted, so they are deducted exactly once. Consolidated figures are quoted where useful and marked.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From a stressed-asset lender to a clean one in five years',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['1986', 'Incorporated by the Government to finance power projects', 'Quasi-sovereign status underpins AAA funding'],
      ['Feb-2007', 'IPO on NSE and BSE', 'Government still holds 55.99%'],
      ['2016-17', '1:1 bonus issue', 'Price and EPS history restated'],
      ['Mar-2019', 'Bought the Government\'s 52.63% of REC for ₹14,500 cr (funded by debt)', 'Created the holding-company structure the street discounts'],
      ['FY19-FY21', 'Private thermal projects fail; gross Stage 3 peaks at 5.7% (FY21)', 'The source of the write-backs since FY23'],
      ['Jun-2022', 'Late Payment Surcharge Rules: legacy DISCOM dues to generators frozen and paid in EMIs', '₹1.39 lakh cr of ₹1.40 lakh cr cleared by Jun-2026; current bills ~97% paid'],
      ['FY23-FY26', 'Loan book +56%; Stage 3 cut to 1.1%; write-backs on Sinnar, TRN and others', 'ROE 18-21%; the PSU-stock rally lifts the price from ~0.4x to as much as ~1.8x forward standalone book (mid-2024)'],
      ['Sep-2024', '1:4 bonus issue (264 → 330 cr shares)', 'All per-share data here are on 330.01 cr shares'],
      ['Feb-2026', 'Budget signals restructuring of PFC and REC; boards agree in principle to merge (6-Feb)', 'The holding-discount debate begins'],
      ['Jun-2026', 'Scheme approved: 88 PFC shares per 100 REC shares, appointed date 1-Apr-2027 (28-Jun)', 'Approvals pending on 30-Sep-2026'],
    ], source: 'Annual reports; company filings; press reports' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Power-sector backdrop', kicker: 'Industry', title: 'The power sector is healthier than at any time in a decade, which is good for credit and bad for margins',
  blocks: [
    { p: `PFC's credit quality depends on state distribution companies (DISCOMs), which buy power from generators and sell it to consumers at regulated tariffs. For two decades they lost money and paid generators late, which is how lenders ended up with stressed generation projects. Two reforms changed that. The **Late Payment Surcharge (LPS) Rules 2022** froze ₹${n0(L.legacyDues)} cr of overdue bills on 3-Jun-2022 and let states pay them in up to 48 monthly instalments; ${L.states} states had paid ₹${n0(L.paidToJun26)} cr (${n0(L.paidToJun26 / L.legacyDues * 100)}%) by June 2026 without a default, and ₹${n0(L.settled / 100000)} lakh cr of the ₹${n0(L.billed / 100000)} lakh cr billed since has been settled. The **Revamped Distribution Sector Scheme (RDSS)**, for which PFC and REC are nodal agencies, ties grants to loss reduction: AT&C losses fell from ${R.atcFy21}% (FY21) to ${R.atcFy25}% (FY25), the gap between cost and revenue per unit from ₹${n2(R.gapFy21)} to ₹${n2(R.gapFy25)}, and DISCOMs made an aggregate profit (~₹${n0(R.discomProfitFy25)} cr) for the first time in FY25.` },
    { exhibit: { type: 'tiles', title: 'The sector in five numbers', tiles: [
      { k: 'LPS legacy dues cleared', v: `${n0(L.paidToJun26 / L.legacyDues * 100)}%`, d: `₹${n0(L.paidToJun26)} cr of ₹${n0(L.legacyDues)} cr, to Jun-26` },
      { k: 'AT&C losses', v: `${R.atcFy25}%`, d: `from ${R.atcFy21}% in FY21` },
      { k: 'DISCOM profit FY25', v: `~₹${n0(R.discomProfitFy25)} cr`, d: 'first aggregate profit' },
      { k: 'PFC renewable book', v: '₹90,135 cr', d: '+11% in FY26; ~66 GW funded' },
      { k: 'Nuclear sanction', v: '₹26,000 cr', d: 'to NPCIL in FY26' },
    ], source: 'AR FY26 MD&A; Q4FY26 investor meet' } },
    { callout: '**The catch:** healthier utilities can borrow from banks, which now refinance commissioned projects and short-term DISCOM loans at lower rates. That is why PFC had ₹1.28 lakh cr of repayments in FY26 and why its yields are falling. The new areas (renewables, storage, nuclear, transmission, infrastructure outside power) are where growth must come from; renewables (16%), transmission (8%), infrastructure (9%) and others (3%) are already ~35% of the book and carry more project risk than lending to a state utility.' },
  ],
};

module.exports = { business, history, industry };
