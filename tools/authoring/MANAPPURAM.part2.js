// Manappuram Finance report, part 2: what the company does, history and corporate actions (Bain Capital, Asirvad),
// the industry and the tailwind test.
const X = require('./MANAPPURAM.ctx');
const { C, D, SG, Q1, BN, AV, n0, n1, pc } = X;
const q1 = SG.quarterly.find(q => q.q === 'Q1FY27'), q1ly = SG.quarterly.find(q => q.q === 'Q1FY26');
const BK = SG.books.filter(k => k.key !== 'intra');
const share = k => (q1[k] / q1.total * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A gold lender with a microfinance arm, a run-off vehicle book and a small home-loan company',
  blocks: [
    { p: `Manappuram Finance lends cash against household gold jewellery. A customer brings ornaments to one of ~4,050 gold-loan branches (3,524 in the parent, ~525 in Asirvad), the branch tests and weighs them, lends up to the RBI's loan-to-value (LTV) cap, and keeps the gold in its vault until the loan is repaid; unpaid loans are auctioned. Loans are small (half the book is in tickets above ₹3 lakh, ${Q1.ticketMix.split(',')[0]}), short (bullet loans are now capped at 12 months) and priced at ~18% a year. About ${Q1.oglShare}% of the gold book is "online gold loans": once the gold is in the vault, customers top up and repay from their phones. In Jun-2026 the group served ${Q1.goldCustomersLakh} lakh gold-loan customers.` },
    { p: `Around the gold core the company built four other books: microfinance (group loans to low-income women) through Asirvad Micro Finance, bought in 2015 and now 98.97% owned; vehicle and equipment loans; MSME loans and loans against property from ~160 gold branches; and affordable home loans through Manappuram Home Finance (89 branches). In FY24 these were 49% of the group's AUM. After the microfinance crisis of 2024-25 they are ${n0(100 - (q1.gold + q1.asGold) / q1.total * 100)}%.` },
    { exhibit: { type: 'table', title: 'Loan book by business, Jun-2026 vs Jun-2025 (₹ crore)', head: ['Book', 'Jun-26', 'Share', 'Jun-25', 'Change'], rows: BK.map(k => [k.name, n0(q1[k.key]), `${n1(share(k.key))}%`, n0(q1ly[k.key]), q1ly[k.key] ? pc((q1[k.key] / q1ly[k.key] - 1) * 100) : 'n.m.']).concat([['Intra-group elimination', n0(q1.intra), '', n0(q1ly.intra), ''], ['**Consolidated AUM**', `**${n0(q1.total)}**`, '100%', n0(q1ly.total), pc((q1.total / q1ly.total - 1) * 100)]]), source: 'Q1FY27 presentation p9 (home finance incl. ₹7 cr of gold loans)' } },
    { callout: '**So what:** the gold book (82% of AUM) now decides the group\'s profit. The other books matter for what they can lose: microfinance and vehicle loans together cost the group more than ₹1,200 cr of profit in FY25-26. Management\'s plan (microfinance capped at 8-10%, no vehicle loans in FY27, gold at 75-80% of AUM) narrows the company to what it does well.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Valapad pawnbroker to a Bain-controlled NBFC: the events that changed the numbers',
  blocks: [
    { p: 'The family business was started by V.C. Padmanabhan; his son V.P. Nandakumar left Nedungadi Bank in 1986 to run it on his father\'s death, and incorporated Manappuram Finance on 15-Jul-1992 (Annual Report FY26). He has been managing director ever since and chairman since Aug-2025. Two events of the last two years reshaped the company: the RBI action against Asirvad and the arrival of Bain Capital.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['Date', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['2015', 'Acquires Asirvad Micro Finance', 'Microfinance grew to ₹11,881 cr of AUM by FY24, 28% of the group'],
      ['22-Oct-2024', `RBI directs Asirvad to stop disbursing loans. Company's wording: RBI pointed out "deficiencies in pricing policy, assessment of income and debt of microfinance borrowers, the purity differences at the time of disbursement and auction, etc."`, 'Asirvad cut its rates and filed a compliance plan on 29-Oct-2024; its book shrank and losses followed (FY25 −₹639 cr)'],
      ['Early 2025', 'Company\'s wording (13-Feb-2025): "RBI lifting the supervisory restrictions on our major subsidiary ... The remedial actions undertaken by Asirvad have satisfied the RBI"', 'Lending resumed under tighter rules (≤3 lenders per borrower, ₹2 lakh indebtedness cap); FY26 loss −₹579 cr as the old book ran off'],
      ['20-Mar-2025', 'Bain Capital (BC Asia Investments XXV and XIV) signs to subscribe for shares and warrants at ₹236 and to take joint control with the Nandakumar family; mandatory open offer for 26%', 'Re-rating: the stock rose from ~₹208 in early March to ~₹234 on 21-Mar-2025'],
      ['Mar-2025', 'Agreement for the company to buy 99.917% of Manappuram Asset Finance, an NBFC controlled by Mr Nandakumar and other promoters, "on an arm\'s length basis", after the Bain deal completes', 'Related-party acquisition; price and completion not disclosed by 30-Sep-2026'],
      ['27-Mar-2026', 'After RBI approval, 9,29,01,373 shares (₹2,192 cr) and 9,29,01,373 warrants (25% paid, ₹548 cr) allotted at ₹236', 'Shares 84.64 → 93.93 cr; book +₹2,741 cr; BVPS ₹170.9 at Mar-26'],
      ['6-20 Apr-2026', 'Open offer at ₹236 plus ₹12.29 interest: nil shares tendered (market price was above the offer)', 'Bain becomes a promoter from 21-Apr; promoter group 41.66% in Jun-2026'],
      ['Aug-2026', 'Ashish Singh appointed MD & CEO from Jan-2027; Deepak Reddy, appointed CEO in May-2025, never joined (illness)', 'Leadership gap at the top for 18 months'],
    ], source: 'Annual Report FY26; Q2FY25 and Q3FY25 calls; letter of offer and pre-offer advertisement (SEBI); NSE filing 21-Apr-2026; Q4FY26 and Q1FY27 calls' } },
    { callout: `**The share count, made like for like:** the Bain issue added 9.29 cr shares at ₹236, well above the ₹147 book per share of Mar-2025, so it lifted book per share by ~₹${n0(170.9 - (16051 - 2740.58) / 84.64)}. Valuation history that divides a pre-issue price by a post-issue book understates the multiple; we add the issue proceeds to market value for those dates (share-issue-neutral series, see Valuation). The warrants (9.29 cr more shares, ₹1,644 cr more equity) are in our FY28E forecasts: fully diluted shares ${n1(X.sharesFd)} cr.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Gold loans: a booming, organising market with new entrants and new rules',
  blocks: [
    { p: `India's organised gold-loan market (banks and NBFCs) was projected at ~₹16 lakh cr in FY26, up a third in a year (CRISIL, Jan-2026). Banks hold most of it (much of it agricultural gold loans at lower rates); gold NBFCs such as Muthoot and Manappuram serve customers who value speed and convenience and pay ~18-24%. Competition is rising: Jefferies (10-Sep-2026) counts new entrants' gold loans at ₹61,900 cr in Jun-2026, 2.5x a year earlier, and ~3,700 new gold-loan branches planned in FY27.` },
    { p: `${D.industry.regulation}` },
    { exhibit: { type: 'table', title: 'Manappuram vs Muthoot, the benchmark (Jun-2026 / FY26)', head: ['', 'Manappuram', 'Muthoot'], rows: [
      ['Consolidated AUM (₹ cr)', n0(Q1.aum), '1,91,532'],
      ['Gold share of AUM', `${Q1.goldShare}%`, '~85% (standalone gold ÷ group AUM, FY26)'],
      ['Gold branches', '~4,050', '7,654 (group)'],
      ['FY26 consolidated ROE', '7.7% (company)', '31%'],
      ['Credit rating (long term)', 'AA (CRISIL)', 'AA+ (CRISIL, ICRA)'],
      ['Trailing P/B, 30-Sep-2026', `${n1(X.P.MANAPPURAM.pb)}x`, `${n1(X.P.MUTHOOTFIN.pb)}x`],
    ], source: 'Q1FY27 presentations of both companies; Screener.in; GAM Research (Muthoot figures from the published GAM Muthoot report)' } },
    { callout: '**So what:** the market is growing fast enough for both leaders, but the price of growth is the yield. Manappuram cut its gold yield by ~5 points in two years and says its pricing is "at the lowest range in the NBFC industry". It is the smaller, lower-rated, lower-return of the two and has to compete on price.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the gold boom reach Manappuram? Yes, in AUM; not yet in returns',
  blocks: [
    { p: `The gold price is the tailwind. In the year to Jun-2026 Manappuram's consolidated gold book rose ${n0((Q1.goldAumConsol / 28802 - 1) * 100)}% (₹28,802 cr → ₹${n0(Q1.goldAumConsol)} cr) while the tonnes pledged rose only 18% (57 → 67 tonnes): about three-quarters of the growth (in log terms) came from a higher value per gram. Unlike FY23-FY25, when its tonnes pledged slipped from 60 to 56 while it held gold yields above 22%, the company also cut prices to grow: customers rose 10.5% and the average standalone ticket doubled to ~₹1.3 lakh.` },
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Does sector growth reach the company?', 'Gold AUM +98% YoY (Jun-26), tonnes +18%; gold branches flat at ~4,050 until FY27', 'Yes, mostly through the price'],
      ['Does it reach profit?', 'Standalone PAT fell 14.5% in FY26 despite gold AUM +98% (yield cut, more opex); Q1FY27 standalone PAT +41%', 'Only from Q4FY26, after the yield cut was digested'],
      ['Does it reach returns?', 'Consolidated ROE 7.7% (FY26), 14.3% (Q1FY27); target 15-18%', 'Partly'],
      ['Is it durable?', 'Depends on the gold price; new RBI rules allow 85% LTV on small loans and remove branch approvals, which helps growth but also rivals', 'Cyclical, not structural'],
    ], source: 'Company presentations and calls; GAM Research' } },
    { callout: '**Verdict:** the tailwind reaches Manappuram\'s balance sheet in full and its profit only partly, because it had to give back yield to keep up. A flat gold price from here halves its growth; a falling one reverses it.' },
  ],
};

module.exports = { business, history, industry, tailwind };
