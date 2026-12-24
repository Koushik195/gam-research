// IEX report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, courts, holders or the auditor is in company.json governanceClaims / coupling with its source wording.
const X = require('./IEX.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26 } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['promoter', 'auditor', 'sebi', 'litigation', 'legal', 'treasury'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const SH = C.shareholding, Qs = X.M.quarterly;
const qi = Qs.labels.length - 1;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A liquidity moat that a regulation can switch off; no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Liquidity (network effect)', '5 today, 2 after coupling', 'Buyers and sellers go where the bids are: 80-85% of exchange volume (management); almost all of the Day-Ahead Market. Coupling pools the bids, which removes exactly this advantage'],
      ['Members and integration', '4', `${C.profile.participants} participants; API links into members' bidding and back-office systems built over two years (analyst meet); members must re-paper margins and connections to move`],
      ['Settlement and trust', '4', 'Pre-funded settlement with margins and a settlement-guarantee fund; 18 years without a failure we know of. Stays with each exchange after coupling'],
      ['Product breadth', '3', 'DAM, RTM, TAM, green and certificate markets, cross-border; new products need CERC approval (11-month TAM pending over two years)'],
      ['Pricing power', '1', 'Fee capped by CERC at 2 paise a side; revenue per unit is falling'],
      ['Returns on capital', '5', `ROE ${n1(A.roe[b])}% in FY26; ~₹97 cr of fixed assets for ₹520 cr of EBITDA`],
    ], source: 'Analyst meet (24-Jul-2026); AR FY26; GAM Research' } },
    { callout: '**Verdict: a wide moat that sits inside a rule.** Few businesses earn 84% margins on so little capital, and no rival has dented IEX in 18 years with the same licence. But the advantage is the deepest order book, and the regulator has proposed to share the order book. What survives coupling (members, integration, settlement, the real-time and green markets) is a good business with a normal moat, competing on service and, eventually, price (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: volume +${Q1.volumeGrowth}%, revenue +${Math.round((Q1.revenue / Q1.revenuePrev - 1) * 100)}%, profit +${Math.round((Q1.pat / Q1.patPrev - 1) * 100)}%`,
  blocks: [
    { p: `June-quarter results, discussed at the analyst meet of 24-Jul-2026 (consolidated, Screener): electricity volume ${Q1.volumeBu} BU (+${Q1.volumeGrowth}%; RTM ${Q1.rtmShare}% of it), but all volume including certificates only +${Q1.totalInclCertGrowth}% as RECs fell ${Q1.recFall}%; revenue ₹${Q1.revenue} cr (+${Math.round((Q1.revenue / Q1.revenuePrev - 1) * 100)}%), EBITDA ₹${Q1.ebitda} cr (margin ${Q1.ebitdaMargin}%), other income ₹${Q1.otherIncome} cr (₹${Q1.otherIncomePrev} cr a year earlier; ₹27 cr in Q4FY26), net profit ₹${Q1.pat} cr (+${Math.round((Q1.pat / Q1.patPrev - 1) * 100)}%), EPS ₹${n2(Q1.eps)}. PL called it a ~5% profit beat helped by treasury income. IGX earned ₹${Q1.igxPat} cr on 27.5 mn MMBtu (+12%). July-August volumes kept the pace: August was a record 13.94 BU (+20.2%; filing of 3-Sep-2026).` },
    { p: `**Guidance and statements known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: +11% YoY in Q1', unit: 'Revenue from operations (₹ crore)', x: Qs.labels, series: [{ name: 'Revenue', values: Qs.sales, fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Quarterly profit: steady +11-12%', unit: 'Net profit (₹ crore)', x: Qs.labels, series: [{ name: 'Net profit', values: Qs.pat, fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean fee income; watch what the treasury earns on clients\' money',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', 'Transaction fees when trades settle; subscriptions and admission fees spread over the membership period (₹11.8 cr unamortised, current portion, at Mar-26)', 'GREEN'],
      ['Treasury income', `₹${n1(FY26.treasuryCons)} cr in FY26 (consolidated), ~20% of PBT, earned on ~₹1,595 cr of average investments that include part of the clients' settlement float. ${CL('treasury').claim}. Quarterly other income swings (₹27-53 cr)`, 'AMBER'],
      ['Clients\' money on the balance sheet', `Net ₹${n0(FY26.clientMoney.net)} cr at Mar-26 (settlement payables, margins, guarantee deposits less receivables): we take it out of cash in the valuation`, 'GREEN'],
      ['Associate (IGX)', `Equity-accounted since 17-Jan-2022; share of profit ₹${n1(FY26.associateShare)} cr in FY26, inside other income on Screener`, 'GREEN'],
      ['Cash conversion', `Cash from operations ₹${n0(A.cfo[b])} cr vs net profit ₹${n0(A.pat[b])} cr in FY26; FY22 (₹762 cr) and FY23 (−₹23 cr) show how settlement balances move operating cash`, 'GREEN'],
      ['Costs', `${CL('legal').claim}`, 'AMBER'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
    ], source: 'AR FY26 MD&A pp.60-61 and consolidated notes 14, 23, 24, 54; Screener.in; GAM Research' } },
    { callout: `**EPS: one number.** We use Screener's consolidated EPS (₹${n2(A.eps[b])} for FY26; the annual report's basic consolidated EPS is ₹5.54, and management quotes the standalone ₹5.33). Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); our tables quote ${n1(X.peNow)}x on FY28E, the next full year, and ${n1(X.peSep)}x on Sep-28E. Screener's peer table shows ${n1(X.PR.IEX.pe)}x, the same trailing basis.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `IEX has no promoter. At Jun-2026 Indian institutions held ${SH.jun26.dii}% (mutual funds ${SH.jun26.mf}%), foreign investors ${SH.jun26.fii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders). Foreign holding fell from ${SH.jun25.fii}% in Jun-2025, the quarter before the CERC order, as retail holding rose from ${SH.jun25.public}%. ${CL('promoter').claim}. We did not read the Jun-2026 list of named holders.` },
  { callout: '**Overhang: none from a promoter, but no anchor either.** With no controlling shareholder there is no stake sale to fear, and no owner with the weight to argue with the regulator; the register is dominated by Indian mutual funds and retail, who sold and bought on regulatory headlines in 2025 (our reading of the quarterly pattern).' },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN for the company; the insider-trading case is about others trading its shares',
  blocks: [
    { exhibit: { type: 'table', title: 'Key managers', head: ['Name', 'Role'], wide: [1], rows: C.management.map(m => [m.name, m.role]), source: 'Analyst-meet transcript (24-Jul-2026); AR FY26' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings and reports say'], wide: [2], rows: [
      ['Ownership', 'GREEN', CL('promoter').claim],
      ['Audit', 'GREEN', CL('auditor').claim],
      ['Insider trading in IEX shares (SEBI, Oct-2025)', 'AMBER (external)', `${CL('sebi').claim}. These are allegations in an interim order, not findings`],
      ['Relations with the regulator', 'AMBER', CL('litigation').claim],
      ['Costs of the fight', 'GREEN', CL('legal').claim],
      ['Treasury policy', 'GREEN', CL('treasury').claim],
    ], source: 'AR FY26 (14-Aug-2026); analyst-meet deck p.24; Business Standard (16-Oct-2025); Sahi (3-Aug-2026); GAM Research' } },
    { callout: '**Overall: GREEN.** A professionally run, widely held company with a clean audit and a high payout. The two ambers are not about the company\'s own conduct: SEBI alleges that others traded IEX shares on leaked news of the regulator\'s order, and IEX is in court against that regulator. The second matters more for investors: a licensee in open dispute with the body that approves its products and sets its fee.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
