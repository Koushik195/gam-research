// Choice International report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CHOICEIN.ctx');
const { C, n0, n1, P, SA, NH, FY26 } = X;
const s = FY26.seg, tot = SA[1].total;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Three businesses under one listed parent: broking, government consulting and a small NBFC',
  blocks: [
    { p: `Choice International is the listed holding company of the Choice group, incorporated in Mumbai in 1993 and controlled by the Patodia and Poddar families (promoter group 53.7% at Jun-2026). It earns its money in three segments (FY26, AR note 44): **Broking & distribution** (₹${n0(s.broking.rev)} cr of revenue, ${n0(s.broking.rev / tot * 100)}%): Choice Equity Broking runs the FinX trading app and web platform, lends to clients through margin trading funding, and distributes mutual funds, bonds, PMS/AIF products and insurance; ~70% of broking revenue comes from trades placed online, and ~70,000 "Choice Business Associates" bring in clients in smaller towns. **Advisory** (₹${n0(s.advisory.rev)} cr, ${n0(s.advisory.rev / tot * 100)}%): Choice Consultancy Services and Ayoleeza prepare project reports, manage programmes and run e-governance work for state governments (24+ states and union territories, 48 project offices, 2,600+ staff on the rolls); Choice Capital Advisors does investment banking, mostly small IPOs. **NBFC** (₹${n0(s.nbfc.rev)} cr, ${n0(s.nbfc.rev / tot * 100)}%): Choice Finserv lends to small businesses against property, micro-LAP and rooftop solar, all secured. Smaller arms: an AMC (passive funds so far), Fintoo (digital advice, 51%), insurance broking.` },
    { exhibit: { type: 'table', title: 'Segments, FY25 and FY26 (₹ crore)', head: ['Segment', 'Revenue FY25', 'Revenue FY26', 'Growth', 'PBT FY25', 'PBT FY26', 'PBT margin FY26', 'Choice\'s stake'], rows: [
      ['Broking & distribution', n0(SA[0].broking), n0(SA[1].broking), `${n0((SA[1].broking / SA[0].broking - 1) * 100)}%`, n0(SA[0].brokingPbt), n0(SA[1].brokingPbt), `${n1(SA[1].brokingPbt / SA[1].broking * 100)}%`, '90% (61% once NH converts)'],
      ['Advisory', n0(SA[0].advisory), n0(SA[1].advisory), `${n0((SA[1].advisory / SA[0].advisory - 1) * 100)}%`, n0(SA[0].advisoryPbt), n0(SA[1].advisoryPbt), `${n1(SA[1].advisoryPbt / SA[1].advisory * 100)}%`, '90% (consultancy)'],
      ['NBFC', n0(SA[0].nbfc), n0(SA[1].nbfc), `${n0((SA[1].nbfc / SA[0].nbfc - 1) * 100)}%`, n0(SA[0].nbfcPbt), n0(SA[1].nbfcPbt), `${n1(SA[1].nbfcPbt / SA[1].nbfc * 100)}%`, '100%'],
      ['Other', n0(SA[0].other), n0(SA[1].other), '–', n0(SA[0].otherPbt), n0(SA[1].otherPbt), '–', 'various'],
      { hl: true, cells: ['**Total income**', `**${n0(SA[0].total)}**`, `**${n0(SA[1].total)}**`, `**${n0((SA[1].total / SA[0].total - 1) * 100)}%**`, `**${n0(SA[0].pbt)}**`, `**${n0(SA[1].pbt)}**`, `**${n1(SA[1].pbt / SA[1].total * 100)}%**`, ''] },
    ], source: 'AR FY26 note 44 (external revenue; segment results sum to profit before tax) and note 45 (holdings); NH stake is GAM arithmetic' } },
    { callout: '**The so-what.** Broking earns most of the profit and is the business an outside buyer has just priced; advisory is the highest-margin and fastest-growing part but depends on state-government budgets and payments; the NBFC is small and earned ~3% on its equity in FY26 (our estimate from segment PBT and net assets). Management wants advisory to reach ~40% of revenue.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a BSE small-cap to ₹16,000 cr: warrants, bonus issues and subsidiary stakes along the way',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'AR FY26; Screener.in; press reports dated as shown' } },
    { p: `**What it did to per-share numbers.** Share capital went from ₹29 cr (Mar-2021) to ₹223 cr (Mar-2026) through warrants, allotments and bonus issues; Screener restates EPS and prices for the bonus issues, and all per-share figures in this report are on the ~22.3 cr shares in issue on 30-Sep-2026 (FY26 EPS ₹${n1(X.A.eps[X.b])}). **What it did to minorities.** Until FY25 Choice owned all its main subsidiaries. In FY26 10% of Choice Equity Broking and 10% of Choice Consultancy went to their directors, and Choice bought 51% of Fintoo: minority interest in the balance sheet rose from ₹78 cr to ₹152 cr and minorities' share of profit from ₹6 cr to ₹20 cr. NH's ${n0(NH.ccps / 1e5)} lakh CCPS at ₹${n0(NH.pricePerShare)} (agreed 9-Jul-2026; "convertible into equity after three years") take Choice to ~${n0(NH.choiceHoldingAsConverted)}% of broking on our arithmetic.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Choice is a small player in three large markets: retail broking, government consulting and MSME credit',
  blocks: [
    { p: `**Retail broking.** India had about 225 mn demat accounts at FY26 (CRISIL, cited in the Q1FY27 deck) against 55 mn at FY20; the large discount brokers (Groww, Zerodha, Angel One) dominate new accounts (our view). Choice's ${n1(P.dematLakhQ1)} lakh accounts are ~0.6% of the total; its share of retail turnover was ${P.retailAdtoShareFY26}% in FY26 (${P.retailAdtoShareFY25}% in FY25). It focuses on cash delivery rather than options, which SEBI's F&O rules (Nov-2024 onward) hit less. **Government consulting.** The company puts the annual consulting opportunity across government, infrastructure and digital sectors at over ₹90,000 cr (Q1FY27 deck p.32); competitors are the Big Four, Accenture and IBM in e-governance and engineering consultants in infrastructure. **MSME lending.** Hundreds of NBFCs and banks compete; Choice's ₹${n0(P.nbfcBookCrQ1)} cr book is a rounding error.` },
    { callout: '**So what:** Choice\'s growth comes from winning share in markets far bigger than itself, not from the markets growing; that makes execution, not the cycle, the main driver, but it also means Choice has no pricing power anywhere (our view).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Choice? Yes in broking AUM and consulting orders; less so in profit to owners',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach Choice?', 'Evidence'], wide: [2], rows: [
      ['More Indians investing in shares', 'Partly', `Demat accounts ${n1(P.dematLakhQ1)} lakh (+13% YoY) and broking AUM ₹${n0(P.brokingAumCrQ1)} cr (+30%), but active clients only ${n1(P.activeClientsLakhFY26)} lakh (+5% in FY26)`],
      ['Government spending on infrastructure and digital', 'Yes', `Order book ₹${n0(P.orderBookCr.Q1FY27)} cr (+33% YoY); ₹${n0(P.newMandatesQ1Cr)} cr of new mandates in Q1FY27; Maharashtra ${P.orderBookMaharashtraPct}% of the book`],
      ['SME and mid-size IPOs', 'Yes, cyclical', `${P.ipoMandates} IPO mandates with ~₹${n0(P.ipoPipelineCr)} cr to raise; one IPO completed in Q1FY27`],
      ['Formal credit to small businesses', 'Slowly', `Loan book ₹${n0(P.nbfcBookCrQ1)} cr (+4.5% in Q1FY27); NIM ${P.nbfcNimQ1}%; GNPA ${P.nbfcGnpaQ1}%`],
      ['Margin trading growth', 'Yes, with NH money', `MTF book ₹${n0(P.mtfBookCrMar26)} cr at Mar-2026 (+37%); NH's ₹900 cr is earmarked for it`],
    ], source: 'Q1FY27 deck and call; AR FY26 MD&A; GAM Research' } },
  ],
};

module.exports = { business, history, industry, tailwind };
