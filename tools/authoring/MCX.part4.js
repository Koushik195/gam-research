// MCX report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, related parties, courts or the auditor is in company.json governanceClaims with its source wording.
const X = require('./MCX.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'sebiOrder', 'glitch', 'auditor', 'kotak', 'contingent', 'pay'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding, R = C.regulation;
const hc = R.find(r => /High Court/.test(r.what));

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A liquidity moat: traders go where the other traders are',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Liquidity (network effect)', '5', 'Over 99% of futures turnover in bullion, base metals and energy; NSE and BSE list rival contracts but have not drawn the liquidity (Q1FY27 deck p.5)'],
      ['Reference prices and delivery', '4', `MCX prices are benchmarks for the physical trade; ~5.8 lakh tonnes of metal delivered through its warehouses since compulsory delivery began (deck p.10)`],
      ['Clearing and risk management', '4', `Own clearing corporation with a Core SGF of ₹${n0(P.coreSgfJun26)} cr (Jun-2026); MCX says it handles over 3 bn transactions a day`],
      ['Technology', '3', 'New TCS-built platform since Oct-2023; the 28-Oct-2025 outage shows the risk'],
      ['Pricing power', '3', 'Fees are set by the exchange but watched by SEBI; MCX has not needed to cut them, and a monopoly fee rise would invite scrutiny'],
      ['Regulatory barrier', '4', 'New exchanges need SEBI recognition; but SEBI can also change product rules overnight'],
    ], source: 'Q1FY27 deck and call; AR FY26; GAM Research' } },
    { callout: '**Verdict: wide moat on market share, narrow on volumes.** Nobody is likely to take MCX\'s share soon, but MCX cannot make people trade. Its revenue rises and falls with commodity prices, volatility and retail appetite for options, none of which it controls (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: profit +${Math.round((Q1.pat / Q1.patPrev - 1) * 100)}% YoY but −${Math.round((1 - Q1.pat / Q1.patQ4) * 100)}% from the record Q4FY26 as futures volumes normalised`,
  blocks: [
    { p: `Results on 5-Aug-2026 (consolidated): revenue from operations ₹${n1(Q1.revenue)} cr (+${Math.round((Q1.revenue / Q1.revenuePrev - 1) * 100)}% YoY, −${Math.round((1 - Q1.revenue / Q1.revenueQ4) * 100)}% QoQ), other income ₹${n1(Q1.otherIncome)} cr, net profit ₹${n1(Q1.pat)} cr (₹${n1(Q1.patPrev)} cr a year earlier, ₹${n1(Q1.patQ4)} cr in Q4FY26), EPS ₹${n2(Q1.eps)}. Futures ADT fell to ₹${n0(Q1.futAdt)} cr from ₹90,200 cr in Q4FY26; options premium ADT held up at ₹${n0(Q1.optPremiumAdt)} cr (₹10,628 cr in Q4). MOSL (NEUTRAL) found revenue in line and profit 4% below its estimate on higher operating costs ("Higher expenses lead to EBITDA miss", 5-Aug-2026); HSIE (BUY) saw July premium ADT only 4% below the Q1 average.` },
    { p: `**What management said, as known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue', unit: 'Revenue from operations (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Quarterly results (consolidated)' },
      { type: 'column', title: 'Quarterly net profit', unit: 'Net profit (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Quarterly results (consolidated)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean fee income; read the cash flow and balance sheet net of members\' money',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', 'Transaction fees accrue on each trade; no estimates or long-term contracts', 'GREEN'],
      ['Interest on members\' margins', `₹${n1(FY26.marginMoneyIncome)} cr in FY26 inside revenue from operations; it depends on how much margin members park and on interest rates, not on fees`, 'AMBER'],
      ['Cash flow', `Cash from operations ₹${n0(A.cfo[b])} cr vs net profit ₹${n0(A.pat[b])} cr in FY26: the gap is the rise in members' margins and statutory remittances, which are owed back. We value only MCX's own cash`, 'AMBER'],
      ['Contingent liabilities', CL('contingent').claim, 'AMBER'],
      ['Exceptional items', 'None in FY21-26 (Screener); the FY24 vendor costs went through operating expenses', 'GREEN'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
    ], source: 'AR FY26 (PDF pp.50, 133, 150, 164-165); Screener.in; GAM Research' } },
    { callout: `**EPS: one number.** All per-share figures are on ${n2(X.sh)} cr shares after the 1:5 split (record date 2-Jan-2026); earlier years are restated. FY26 EPS ₹${n2(A.eps[b])}. Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E. Screener shows ${n1(X.PR.MCX.pe)}x, the same trailing basis rounded.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `MCX has no promoter. At Jun-2026 foreign investors held ${SH.jun26.fii}%, Indian institutions ${SH.jun26.dii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders, up from ${n0(SH.mar26.holders)} in March). By category: mutual funds ${SH.jun26.mf}%, foreign portfolio investors ${SH.jun26.fpi}%, banks ${SH.jun26.banks}% and individuals ${SH.jun26.individuals}%. Named holders above 1%: ${SH.named.map(h => `${h[0]} ${h[1]}%`).join(', ')} (${SH.namedSrc}).` },
  { callout: `**Overhang: Kotak Mahindra Bank.** ${CL('kotak').claim}. A sale of the block would be a large supply of stock (₹${n0(0.1499 * X.mcap)} cr at the 30-Sep price); we know of no plan to sell.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A SEBI-structured board and a clean audit; a 2025 SEBI penalty, the Oct-2025 outage and rising legal claims',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers', head: ['Name', 'Role', 'FY26 pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay ? `₹${m.pay} cr` : '–']), source: 'Q1FY27 deck p.15; AR FY26 p.60; Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board', 'GREEN', CL('board').claim],
      ['Audit', 'GREEN', CL('auditor').claim],
      ['Regulator: disclosure order', 'AMBER', CL('sebiOrder').claim],
      ['Operations: Oct-2025 outage', 'AMBER', CL('glitch').claim],
      ['Largest holder', 'GREEN', CL('kotak').claim],
      ['Disputes', 'AMBER', `${CL('contingent').claim}. ${hc ? `${hc.what} (${hc.src}).` : ''}`],
      ['Pay', 'GREEN', CL('pay').claim],
    ], source: 'AR FY26 (26-Aug-2026) PDF pp.27, 50, 60, 63, 87-88, 129, 133, 136; Q1FY27 deck pp.15, 21; GAM Research' } },
    { callout: '**Overall: AMBER.** The board follows SEBI\'s rules for exchanges (a public-interest-director majority), the audit is clean and pay is moderate. But in the past 18 months SEBI penalised MCX ₹25 lakh for late disclosure on the vendor contract (the order dropped the allegations against the individuals), the 28-Oct-2025 outage led to ₹1.5 cr of financial disincentives and SEBI warning letters, and "legal & regulatory" contingent liabilities rose from ₹0.1 cr to ₹45.8 cr without a breakdown in the notes we read. None of these is large against profit; together they say an exchange\'s main risk is operational and regulatory.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
