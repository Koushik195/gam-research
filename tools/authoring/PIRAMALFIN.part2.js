// Piramal Finance report, part 2: what the company does, history and corporate actions (regime breaks and their
// effect on the share count), industry, and the tailwind test.
const X = require('./PIRAMALFIN.ctx');
const { SG, F, A, fin, n0, n1, n2, pc, P, PEERS, shortName, Q1, F26, AK, ASOF_TXT, mcap, RAISE } = X;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27');
const LEND = [...PEERS.filter(p => p.roe != null && p.symbol !== 'PIRAMALFIN'), { symbol: 'PIRAMALFIN', roe: fin.roe[1], roa: fin.roa[1] }];

const business = {
  id: 'business', nav: 'What Piramal Finance does', kicker: 'Company', title: 'A retail lender with ₹1.07 lakh crore of loans, a small real-estate book in run-off and a few investments on top',
  blocks: [
    { p: `Piramal Finance is a non-deposit-taking NBFC (a lender regulated by the RBI that cannot take public deposits). It earns the gap between what it charges borrowers and what it pays its lenders: in FY26 interest income was ${n1(fin.yieldOnAum[1])}% of average AUM, its cost of borrowing ${n1(fin.costOfFunds[1])}%, operating costs ${n1(fin.opexPct[1])}% and loan losses ${n1(fin.creditCost[1])}% (our basis; the company reports a 6.5% NIM incl. fees for Q4FY26). It has three books. **Retail** (₹${n0(QN.retail)} cr, ${n1(QN.retail / QN.total * 100)}% of AUM in Jun-2026): housing loans and loans against property (~two-thirds of retail), used-car loans, business and salaried personal loans, digital loans, microfinance and, since 2025, gold loans, sold through ${Q1.branches} branches to ~${Q1.customersM} million customers. **Wholesale 2.0** (₹${n0(QN.w2)} cr, ${n1(QN.w2 / QN.total * 100)}%): new real-estate construction finance and mid-market corporate loans written since 2022 under tighter rules. **Legacy wholesale** (₹${n0(QN.legacy)} cr, ${n1(QN.legacy / QN.total * 100)}%): the pre-2022 real-estate book, being run down. Retail plus Wholesale 2.0 is what the company calls the **growth business**.` },
    { p: `On top of the loans it owns investments that earn little in the P&L but carry value: a stake in Shriram General Insurance, a 50% life-insurance joint venture with Prudential (Pramerica Life) and an alternatives (fund management) business. Their profits show up as "share of associates" (₹${Q1.associates} cr in Q1FY27). The ₹${n0(F26.exceptionalQ4)} cr of Q4FY26 exceptional gains came from selling or settling two such assets (the Piramal Imaging deferred consideration and the Shriram Life stake).` },
    { pair: [
      { type: 'stacked', title: 'Jun-2026 AUM: 85% retail, 12% Wholesale 2.0, 2% legacy', unit: 'AUM by book (₹ \'000 crore)', x: ['Mar-26', 'Jun-26'], series: [{ name: 'Retail', values: SG.quarterly.map(q => Math.round(q.retail / 100) / 10), fmt: 'n1' }, { name: 'Wholesale 2.0', values: SG.quarterly.map(q => Math.round(q.w2 / 100) / 10), fmt: 'n1' }, { name: 'Legacy wholesale', values: SG.quarterly.map(q => Math.round(q.legacy / 100) / 10), fmt: 'n1' }], minLabel: 2, source: 'Arihant (30-Apr and 17-Jul-2026); Emkay (17-Jul-2026)' },
      { type: 'column', title: 'Branches: 701 in Mar-26, 780 in Jun-26', unit: 'Branches at period end', x: ['Mar-26', 'Jun-26'], series: [{ name: 'Branches', values: [AK.FY26.branches, Q1.branches], fmt: 'num' }], labels: 'all', source: 'Arihant (30-Apr and 17-Jul-2026); most new branches are gold-loan branches' },
    ] },
    { callout: '**Why this matters:** most of what made Piramal hard to own (a concentrated real-estate book, AIF exposures, one-off gains and losses, a pharma business attached) is gone or nearly gone. What is left is a mid-sized retail lender of the Cholamandalam / L&T Finance type, with an unusually large equity base and a tax shield. The question for the valuation is how quickly that equity earns a normal return.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Four regime breaks in five years: DHFL, the pharma demerger, the buyback and the merger into its own subsidiary',
  blocks: [
    { p: 'The listed company of today is the old Piramal Enterprises (PEL) under a new name and symbol. Each step below changed what one share represents, so data from before each break is not comparable with data after it. We treat each as a regime break and use only the merged-company numbers (FY25 onward) in the model.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers and the share count', head: ['When', 'Event', 'Impact on the numbers', 'Share count'], wide: [1, 2], rows: [
      ['Sep-2021', 'DHFL bought out of insolvency for ₹34,250 cr (~₹14,700 cr cash, ~₹19,550 cr 10-year bonds) and merged into the lending subsidiary, Piramal Capital & Housing Finance (PCHFL)', `Retail AUM ₹${n0(AK.FY21.retailAum)} cr (FY21) → ₹${n0(AK.FY22.retailAum)} cr (FY22); a wholesale lender becomes a diversified one`, 'No new PEL shares'],
      ['Aug-Sep 2022', 'Pharma demerged into Piramal Pharma: 4 PPL shares for every PEL share (record date 1-Sep-2022)', 'PEL becomes a pure financial-services company; FY23 profit is dominated by the ₹8,066 cr demerger gain', 'PEL count unchanged; price before 30-Aug-2022 includes pharma'],
      ['FY23-FY24', 'Legacy real-estate book provided for and sold down; RBI\'s Dec-2023 AIF circular forces provisions on AIF investments', `Provisions ₹${n0(AK.FY23.provisions)} cr (FY23) and ₹${n0(AK.FY24.provisions)} cr (FY24); FY24 is a loss year`, '–'],
      ['Aug-2023', 'Buyback of 1.4 cr shares at ₹1,250 (₹1,750 cr) by tender', 'Equity returned while the book shrank', '−1.4 cr shares (about 6%)'],
      ['16-Sep-2025', 'PEL merged into Piramal Finance (formerly PCHFL, converted to an NBFC) to meet the RBI rule that upper-layer NBFCs must be listed; 1 new share per PEL share (record date 23-Sep-2025; PEL last traded ₹1,124.60 on 22-Sep)', 'The listed entity becomes the lender itself; PCHFL\'s inter-company holdings cancel out', `1:1, so ~22.6 cr shares carry over; ${n1(A.shares?.[1] ?? 22.67)} cr at Mar-2026`],
      ['7-Nov-2025', 'Piramal Finance lists on NSE (PIRAMALFIN) and BSE (544597), ~12% above PEL\'s last price', 'Price history restarts', '–'],
      ['Q4FY26', `₹${n0(F26.exceptionalQ4)} cr exceptional gains used to provide down the legacy book (₹${n0(F26.legacyProvisionsQ4)} cr) and write off ₹${n0(F26.investmentPropertyWriteOffCr)} cr of investment property; AA+ rating`, 'FY26 PAT ₹1,506 cr is almost all one-off', '–'],
      ['16-Jul to 19-Sep-2026', `Board approves raising up to ₹4,000 cr (16-Jul); QIP of ₹${n0(X.CAP.qipCr)} cr at ₹${n0(X.CAP.qipPrice)} allotted 31-Aug; ₹${n0(X.CAP.warrantsCr)} cr of warrants at ₹${n0(X.CAP.warrantPrice)} for promoter-group Nithyam Realty approved by shareholders 19-Sep`, 'Equity +₹3,850 cr in all; promoter stake diluted by the QIP, rebuilt by the warrants', `+${n2(X.CAP.qipShares)} cr shares (QIP); +${n2(X.CAP.warrants)} cr on conversion (in our FY28E)`],
    ], source: 'Business Standard (Oct-2021, Nov-2025), Zee Business (Aug-2022), Goodreturns (Aug-2023), Angel One and Tribune (Sep-2025); Motilal Oswal (27-Apr-2026); Arihant' } },
    { p: '**Why our history starts in FY25.** Screener\'s record for this listed entity comes from the legal entity that survived the merger: FY15-FY21 are DHFL\'s accounts, FY22-FY24 the unlisted subsidiary\'s (with ~2.1-2.3 cr shares, so its per-share figures are meaningless to PEL holders), and the price chart before Nov-2025 is DHFL\'s old listing (delisted 2021). Only FY25 and FY26 are on the merged basis. We drop the rest (PIRAMALFIN.patch.js) and quote earlier PEL figures from Motilal Oswal\'s history table, which reproduces company presentations. FY25 EPS is restated on the merged share count (₹21.5).' },
    { callout: '**The lesson from history:** shareholders have been paid mainly through corporate actions (the pharma shares, the buyback), not through lending profits, which were wiped out in FY23-FY24 by the real-estate book. The merged company has 18 months of clean retail history. That is enough to show the engine works, not enough to show what it earns through a credit cycle.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry: crowded and regulated', kicker: 'Industry', title: 'Among listed lenders Piramal has the most equity per rupee of loans and the lowest return on it',
  blocks: [
    { p: `Piramal competes in every product with banks, which fund themselves more cheaply with deposits, and with larger NBFCs. In mortgages Motilal Oswal (17-Jul-2026) describes competition as stable, with aggressive pricing by some players in small-ticket housing; in unsecured and microfinance loans 2026 has been the recovery year after the 2024-25 stress. Piramal's growth book grew ${Q1.growthAumYoY}% in the year to Jun-2026 (retail disbursements +${Q1.retailDisbursementsYoY}%), well ahead of the system: share-taking through a branch network that grew to 780.` },
    { p: `Among listed lenders Piramal is mid-sized (market value ₹${n0(mcap)} cr on ${ASOF_TXT}) and the least profitable: an FY26 ROE of ${n1(fin.roe[1])}% (almost all of it one-off gains) against ${n0(Math.min(...LEND.filter(p => p.symbol !== 'PIRAMALFIN').map(p => p.roe)))}-${n0(Math.max(...LEND.filter(p => p.symbol !== 'PIRAMALFIN').map(p => p.roe)))}% for the others. Its cost of borrowing (${Q1.cob}% in Q1FY27) is about a point above AAA-rated Poonawalla Fincorp's 7.72% in the same quarter: the price of an AA+ rating.` },
    { pair: [
      { type: 'hbar', title: 'ROE, FY26: Piramal at the bottom of listed lenders', unit: 'Net profit ÷ average net worth, FY26 (%)', x: LEND.map(p => shortName(p.symbol)), series: [{ name: 'ROE', values: LEND.map(p => Math.round(p.roe * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Piramal Finance', source: 'Screener.in (consolidated; SBI Cards, Bajaj Housing Finance, Aditya Birla Capital, HDB Financial standalone); GAM Research' },
      { type: 'hbar', title: 'ROA, FY26: the same picture on assets', unit: 'Net profit ÷ average total assets, FY26 (%)', x: LEND.map(p => shortName(p.symbol)), series: [{ name: 'ROA', values: LEND.map(p => Math.round(p.roa * 100) / 100), fmt: 'n2' }], labels: 'all', highlight: 'Piramal Finance', source: 'Screener.in, GAM Research' },
    ] },
    { h: 'Regulation: what touches Piramal' },
    { exhibit: { type: 'table', title: 'Rules that matter for Piramal\'s business', head: ['When', 'Rule', 'Effect on Piramal'], wide: [1, 2], rows: [
      ['2021-2025', 'Scale-based regulation: upper-layer NBFCs must list', 'Drove the 2025 merger of PEL into its lending subsidiary'],
      ['Dec-2023', 'RBI circular on lenders\' investments in AIFs that have lent to the lender\'s borrowers', 'Large FY24 provisions on AIF units; one reason FY24 was a loss'],
      ['Ongoing', 'Capital adequacy minimum 15% (Tier 1 10%); investments in insurance and other financial companies deducted from capital', `Tier 1 ${Q1.tier1}% in Jun-2026, well below the ~${n0(100 / Q1.leverage)}% that equity ÷ AUM suggests`],
      ['Sep-2026 (consultation)', 'IRDAI: caps on commissions for loan-linked insurance sold by lenders', 'Part of fee income; split not disclosed'],
    ], source: 'RBI and IRDAI releases as reported in the press; Arihant and Emkay (17-Jul-2026); Tribune (Sep-2025)' } },
    { callout: '**Our view:** demand is not the constraint; Piramal is taking share. The constraints are **funding cost** (AA+ against AAA peers), **capital that counts** (Tier 1 well below book) and **seasoning**: most of the retail book was written after 2022.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Piramal?', title: 'Tailwind test: the profit growth is self-help (operating leverage, run-off, funding), not the market',
  blocks: [
    { p: 'An industry trend only matters to a shareholder if the company turns it into profit. We score each one.' },
    { verdicts: [
      ['Retail credit growth', 'Partly', `Growth book +${Q1.growthAumYoY}% YoY vs a mid-teens system; retail disbursements +${Q1.retailDisbursementsYoY}%.`, 'Growth is share-taking; we fade AUM growth from 25% to 20% by FY29E.'],
      ['Unsecured and microfinance cycle turning', 'Yes', 'Unsecured risk "at its best levels in over two years" (Arihant); microfinance quality improving.', 'Helps growth-business credit cost stay ~1.5-1.6%.'],
      ['Rating upgrades (AA+)', 'Yes', `Cost of borrowing ${F26.cob4Q}% (Q4FY26) → ${Q1.cob}% (Q1FY27); management guides 50-80bp lower over 2-3 years.`, 'We take 50bp off cost of funds by FY29E.'],
      ['Operating leverage on a built-out branch network', 'Yes', `Retail opex/AUM ${F26.retailOpexAum4Q}% → ${Q1.retailOpexAum}%; AUM +25% YoY with opex +~10% (Motilal Oswal).`, 'The largest driver of our ROE path.'],
      ['Gold-price boom', 'Partly', 'Gold loans a priority; ~200 gold branches targeted by Mar-2027.', 'Small today; adds yield and low-risk growth.'],
      ['Mortgage demand from salaried borrowers', 'Partly', 'Early-stage bounces among IT-sector salaried borrowers in the south (~13% of the salaried base; Arihant).', 'A watchpoint; not yet in NPAs.'],
      ['Tighter regulation', 'No', 'Capital deductions; IRDAI commission caps.', 'Higher capital needs, hence the ₹3,850 cr of new equity.'],
    ], head: ['Trend', 'Helps?', 'Evidence', 'So what'], title: 'Tailwind scorecard: ratings, run-off and operating leverage help most', source: 'Arihant, Motilal Oswal and Emkay (Apr-Jul 2026); GAM Research' },
    { callout: `**Our view:** almost all of the FY27-29E profit growth we forecast is in Piramal's own hands: the legacy book is nearly gone, branches are built and funding gets cheaper with the rating. That makes earnings momentum good. It also means the market sees it coming: the ramp from ROE ${n1(fin.roe[1])}% to {{F.roe.2|pct}} by FY29E is in every broker's model.` },
  ],
};

module.exports = { business, history, industry, tailwind };
