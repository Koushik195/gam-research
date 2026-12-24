// UCO Bank report, part 2: what the bank does, history and corporate actions, the industry, the tailwind test.
const X = require('./UCOBANK.ctx');
const { C, F, SG, n0, n1, x2, pc1, Q1, PEERS, fin, fi } = X;
const AR22 = 'FY22 annual report (BSE)';
const P = Object.fromEntries(PEERS.map(p => [p.sym, p]));
const usable = PEERS.filter(p => p.usable);
const roes = usable.map(p => p.roe).filter(v => v != null).sort((a, c) => a - c);

const business = {
  id: 'business', nav: 'What UCO does', kicker: 'The business', title: 'A plain-vanilla government bank: deposits from savers in the east and north, loans to farmers, small firms, home buyers and large companies',
  blocks: [
    { p: `UCO Bank is a nationalised bank headquartered in Kolkata, now the only public sector bank with its head office in Kolkata (acting MD & CEO, Q1FY27 call). It had 3,421 branches at Jun-2026 (about 400 in West Bengal), overseas branches in Singapore and Hong Kong, 2,680 ATMs and 11,146 business correspondents (Q1FY27 presentation p40; ${AR22}). Total business was ₹6,05,083 cr at Jun-2026: deposits of ₹3,32,315 cr and gross advances of ₹2,72,768 cr. It earns money the old way: the gap between what it charges on loans and bonds (yield on advances 7.79%, on investments 6.66% in Q1FY27) and what it pays depositors (cost of deposits 4.70%), plus fees and recoveries from loans written off years ago.` },
    { exhibit: { type: 'table', title: 'Gross advances by book, Jun-2026', head: ['Book', '₹ crore', 'Share', 'YoY growth'], rows: [
      ['Retail (home ₹34,596 cr, vehicle ₹8,739 cr, gold, other)', n0(SG.quarterly[2].retail), `${n1(SG.quarterly[2].retail / SG.quarterly[2].total * 100)}%`, `+${Q1.retailGrowth}%`],
      ['Agriculture', n0(SG.quarterly[2].agri), `${n1(SG.quarterly[2].agri / SG.quarterly[2].total * 100)}%`, `+${Q1.agriGrowth}%`],
      ['MSME (micro, small and medium firms)', n0(SG.quarterly[2].msme), `${n1(SG.quarterly[2].msme / SG.quarterly[2].total * 100)}%`, `+${Q1.msmeGrowth}%`],
      ['Corporate and others (domestic; NBFC loans ₹29,231 cr)', n0(SG.quarterly[2].corporate), `${n1(SG.quarterly[2].corporate / SG.quarterly[2].total * 100)}%`, `+${n1((SG.quarterly[2].corporate / SG.quarterly[0].corporate - 1) * 100)}%`],
      ['Overseas branches', n0(SG.quarterly[2].overseas), `${n1(SG.quarterly[2].overseas / SG.quarterly[2].total * 100)}%`, `+${n1((SG.quarterly[2].overseas / SG.quarterly[0].overseas - 1) * 100)}%`],
      { hl: true, cells: ['**Total gross advances**', `**${n0(SG.quarterly[2].total)}**`, '100%', `**+${Q1.advancesGrowth}%**`] },
    ], source: 'Q1FY27 presentation p4, p7, p9; NBFC loans p16; yields and cost of deposits p25' } },
    { p: 'On the liability side 37% of domestic deposits are current and savings accounts (CASA ₹1,16,136 cr), the cheapest and stickiest money; the rest are term deposits. The bank describes itself as retail-funded, and broker research notes that over 70% of domestic deposits come from retail savers (HDFC Securities, 26-Jul-2026). Domestic investments are mostly government bonds that the RBI requires banks to hold (SLR securities 74% of domestic investments at Jun-26, Q1FY27 presentation p19).' },
    { callout: '**So what:** UCO is a price-taker in a commodity business. It wins loans on the government\'s priority-sector agenda (agriculture, MSME, PM schemes) and on PSU-bank pricing, and funds them with a branch network in the east and north. Its earnings depend on three things the bank only partly controls: the rate cycle, credit costs, and how fast it can raise deposits.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Five loss years, years under RBI\'s Prompt Corrective Action, ₹6,900 cr of government capital, then a QIP',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['FY16-FY20', 'Losses every year (₹15,844 cr in total) as large corporate loans were recognised as bad', 'Book value per share fell from ₹117 (FY15) to ₹19 (FY20) as losses ate equity and the government recapitalised at low prices'],
      ['Before FY22', 'Government capital infusions by preferential allotment: ₹2,130 cr at ₹16.89 and ₹2,142 cr at ₹16.54', `${AR22} (corporate governance report)`],
      ['28-May-2021', 'Allotment of 203.8 cr shares to the government at ₹12.76 for ₹2,600 cr', `Below book: diluted book per share (₹23.0 at Mar-21 to ₹19.8 at Mar-22); ${AR22} p133`],
      ['FY22', 'Out of the RBI\'s Prompt Corrective Action framework "during the year"', `Restrictions on lending growth and branches lifted; loans grew again from FY23 (${AR22} p24)`],
      ['FY21-FY23', 'Return to profit: ₹167 cr (FY21), ₹930 cr (FY22), ₹1,862 cr (FY23)', 'EPS ₹0.17 → ₹0.78 → ₹1.56: the turnaround that sets our valuation window (from 1-Apr-2022)'],
      ['Mar-2025', 'QIP: 58.4 cr shares at ₹34.27 (₹2,001 cr); government stake 95.39% → 90.95%', 'Above book (₹22.8 per share at Mar-24): adds a little to book per share; first step toward 25% public float'],
      ['25-Apr-2026', 'Board approves up to 270 cr new shares and ₹5,000 cr of bonds for FY27', 'Not used by 30-Sep-2026; the 1-Aug-2026 minimum-float deadline passed'],
      ['31-May / 19-Jun-2026', 'MD & CEO Ashwani Kumar completes his term; ED R. K. Saboo given additional charge', 'No regular CEO at the as-of date'],
      ['Q1FY27', 'Move to the new tax regime: ₹1,237 cr one-time DTA charge', `Q1 profit ₹656 cr instead of ~₹1,890 cr; FY27E PAT ₹{{F.pat.0|num}} cr`],
    ], source: `${AR22}; Business Standard (1-Apr-2025); Q4FY26 presentation p38; PSU Connect (24-Aug-2026); Q1FY27 call; Screener.in (standalone)` } },
    { callout: '**Why it matters for valuation:** the share count went from 108 cr (FY16) to 1,254 cr, mostly through government recapitalisation below book. Book per share and EPS before FY22 are not comparable with today, which is why we start the own-multiple window at 1-Apr-2022 and adjust for the 2025 QIP.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `PSU banks: profitable and well capitalised again, mostly priced below book; UCO earns the lowest ROE of the thirteen`,
  blocks: [
    { p: `The thirteen listed public sector banks have repaired their balance sheets since the 2015-2020 bad-loan cycle and earned FY26 ROE of ${n1(roes[0])}-${n1(roes.at(-1))}% (the eleven usable names in the PSU set; Screener, profit on average equity). UCO's ${n1(P.UCOBANK.roe)}% is the lowest of the thirteen. At the ${X.ASOF_TXT} close most traded below or near book (Bank of Baroda ${x2(P.BANKBARODA.pb)}x, PNB ${x2(P.PNB.pb)}x, Canara ${x2(P.CANBK.pb)}x, SBI ${x2(P.SBIN.pb)}x on Screener book). The macro backdrop in the bank's own presentation: GDP growth of 7.7% in FY26 and 6.6% forecast for FY27 by the RBI (June 2026 policy), CPI inflation forecast at 5.1% for FY27 (Q1FY27 presentation p5), i.e. little room for further rate cuts.` },
    { p: 'Three forces shape the sector: (1) loan growth has picked up (UCO\'s management: "in the industry also, we are seeing very good credit growth"); (2) deposits are the constraint, with banks competing for savings as households move money to markets; (3) regulation is tightening provisioning: expected-credit-loss (ECL) rules apply from 1-Apr-2027 (Q1FY27 call p15). For the small PSU banks a fourth matters most: the government must sell down to 75% (minimum public shareholding), so supply of stock is coming.' },
    { callout: `**So what:** UCO is a small, low-return member of a sector that the market prices on book value and ROE. The bank with the lowest ROE and the most stock still to sell should trade at the low end of the group, and it does (${x2(P.UCOBANK.pb)}x trailing book).` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the credit upcycle reach UCO? Yes for loans, not yet for deposits or returns',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches UCO?', 'Evidence'], wide: [2], rows: [
      ['Credit growth', 'Yes', `Gross advances +${Q1.advancesGrowth}% YoY at Jun-26; retail, agri and MSME (RAM) +25%, corporate +17% (Q1FY27 presentation p9)`],
      ['Clean asset-quality cycle', 'Yes', 'Slippage ratio 0.63% annualised; stressed (SMA) loans above ₹1 cr ₹1,009 cr, 0.36% of advances (call p14)'],
      ['Deposit growth', 'Partly', `Deposits +${Q1.depositGrowth}%: half the loan growth; domestic CASA ratio slipped to 36.9% from 38.7% at Mar-26`],
      ['Lower tax rate', 'Yes, from FY28E', 'New regime (~25%) after a one-time ₹1,237 cr DTA charge in Q1FY27'],
      ['West Bengal investment push', 'Possible', 'Management sees "good opportunity" in its home state after the change of government; not in our numbers'],
      ['Rate cycle', 'Neutral', 'Deposits have repriced; MCLR raised 5bp to 8.80% in Jul-2026 (call p15-16); NIM 3.05% vs guidance 2.8-2.9%'],
    ], source: 'Q1FY27 presentation and call (22/23-Jul-2026)' } },
    { callout: `**Verdict:** the loan tailwind is reaching UCO in full; the earnings tailwind only partly, because growth is being funded by dearer money (CD ratio 82%) and recoveries from old written-off loans are fading. We forecast ROE of {{F.roe.1|pct}} in FY28E: better, not transformed.` },
  ],
};

module.exports = { business, history, industry, tailwind };
