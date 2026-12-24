// SBI Funds Management report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, related parties, pay or the auditor is in company.json governanceClaims with its source wording.
const X = require('./SBIFUNDS.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SQ, P } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'sebi', 'gst', 'royalty', 'ceo', 'related', 'ofs', 'claims'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const SH = C.shareholding;
const S10 = require('../../data/raw/NAM-INDIA/research/company.json').shares10;
const sbi = S10.rows.find(r => r[0] === 'SBI');
const oiShare = Math.round(FY26.otherIncome / FY26.pbt * 100);

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'The widest reach in Indian mutual funds, the lowest cost per rupee, but no pricing power and slipping share',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Brand and parentage', '5', `State Bank of India (${SH.postIpo.sbi}%) and Amundi (${SH.postIpo.amundi}%) as promoters; the SBI name licensed for ₹${n1(FY26.royaltyCr)} cr a year`],
      ['Distribution reach', '5', `${n0(P.sbiBranches)} SBI branches, ${n0(P.distributors)} distributors, ${P.offices} offices; SBI brings ~${P.chSbiAll}% of MF AUM and ~${P.chSbiEquity}% of active equity; direct ${P.chDirectAll}%; B-30 cities ${P.b30Share}% of AUM`],
      ['Scale and cost', '5', `Largest AMC (${P.qaaumShare}% of industry QAAUM); opex ~${n1(X.SA.at(-1).opexBps)} bps of AUM; operating margin ~${P.opMarginBps} bps`],
      ['Active equity and investment performance', '3', `Share ${sbi[1]}% → ${sbi[3]}% in three years overall; active share ${P.activeShare}%; we have not scored fund-by-fund performance (gap)`],
      ['Pricing power', '2', 'Expense ratios are capped by SEBI and fall as schemes grow; the 2026 cut was passed to distributors (bargaining power over distributors, not over investors)'],
      ['Returns on capital', '5', `ROE ${n1(A.roe[b])}% in FY26 (after a ₹${n0(FY26.dividendCr)} cr payout incl. a special dividend); ₹${n0(P.investmentsCr)} cr of investments at Jun-2026`],
    ], source: 'Q1FY27 deck and call; RHP; Nippon analyst-day deck (AMFI shares); GAM Research' } },
    { callout: '**Verdict: a wide franchise, but not the best one.** SBI has reach no rival can copy (the bank\'s branches), the largest AUM and the lowest cost per rupee of AUM. But its fee yield is low (36 bps), its share has fallen for three years as passives and debt moved to others, and SBI the distributor brings a fifth of its AUM, which is both the moat and a dependence (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${n1(Q1.revenueGrowth)}%, operating profit +${Math.round((Q1.opProfit / Q1.opProfitPrev - 1) * 100)}%, profit +${Math.round((Q1.pat / Q1.patPrev - 1) * 100)}% as treasury income fell`,
  blocks: [
    { p: `Results on 3-Aug-2026, the first after listing (standalone, deck pp.22-25): revenue from operations ₹${n1(Q1.revenue)} cr (+${Q1.revenueGrowth}%; QAAUM +${P.qaaumGrowth}%), employee cost ₹${n1(Q1.employee)} cr (₹${n1(Q1.employeePrev)} cr a year earlier), other expenses ₹${n1(Q1.otherExp)} cr; operating profit ₹${n1(Q1.opProfit)} cr (+${Math.round((Q1.opProfit / Q1.opProfitPrev - 1) * 100)}%), margin ${Q1.ebitdaMargin}%. Other income was ₹${n1(Q1.otherIncome)} cr against ₹${n1(Q1.otherIncomePrev)} cr a year earlier, so net profit rose only ${n1((Q1.pat / Q1.patPrev - 1) * 100)}% to ₹${n1(Q1.pat)} cr (₹${n1(Q1.patPrevQ)} cr in Q4FY26, when treasury income was negative). Consolidated: revenue ₹${n1(Q1.consRevenue)} cr, profit ₹${n0(Q1.consPat)} cr, EPS ₹${n2(Q1.eps)} (₹${n2(Q1.epsPrev)}).` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: `Quarterly revenue: +${n1(Q1.revenueGrowth)}% YoY in Q1`, unit: 'Revenue from operations, standalone (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck pp.22-25 (Q2-Q3FY26 not published)' },
      { type: 'column', title: 'Treasury income swings profit: −₹38 cr to ₹327 cr a quarter', unit: 'Other income, standalone (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Other income', values: SQ.map(q => q.otherIncome), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck; RHP' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: `Earnings quality: clean fee income; treasury income (${oiShare}% of FY26 PBT) and a three-year restated record are the noise`,
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', `Management fees accrue daily on scheme assets; ₹${n0(FY26.revenue)} cr of revenue from operations in FY26 (consolidated). Unmodified audit opinion`, 'GREEN'],
      ['Treasury income', `₹${n0(FY26.otherIncome)} cr in FY26, ${oiShare}% of PBT; quarterly from −₹37.6 cr (Q4FY26) to ₹327.4 cr (Q1FY26). We show core earnings and a core P/E row`, 'AMBER'],
      ['Restated record', 'The RHP gives restated consolidated accounts for FY24-26 only; earlier years are from Screener and the annual reports, and the quarterly record before listing is thin (Q2-Q3FY26 not published)', 'AMBER'],
      ['Cash conversion', `Cash from operations ₹${n0(A.cfo[b])} cr vs net profit ₹${n0(A.pat[b])} cr in FY26 (cash is invested, so part of it shows in investing flows)`, 'GREEN'],
      ['Screener presentation', `Screener's 'Sales' include other income (₹${n0(FY26.revenue + FY26.otherIncome)} cr for FY26); we restore the reported split from the RHP and MOSL. FY26 payout shows as ${n1(A.payout[b])}% because of the special dividend`, 'GREEN'],
      ['Tax dispute', CL('gst').claim, 'AMBER'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
    ], source: 'RHP (PDF pp.36, 326, 333, 434); AR FY26 (PDF pp.19, 25); Q1FY27 deck; GAM Research' } },
    { callout: `**EPS: one number.** We use consolidated EPS on ${FY26.shares} cr shares: ₹${n2(A.eps[b])} for FY26 (the RHP's ₹${FY26.eps}). Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E. Screener's peer table shows ${n1(X.PR.SBIFUNDS.pe)}x on its own TTM profit.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Before the IPO SBI held ${SH.preIpo.sbi}% and Amundi ${SH.preIpo.amundi}% (abridged prospectus p.6). ${CL('ofs').claim}. After listing, MOSL puts Indian institutions at ${SH.postIpo.dii}%, foreign investors at ${SH.postIpo.fii}% and others at ${SH.postIpo.others}%; the first exchange shareholding filing (Sep-2026) came after our as-of date, so we show no quarterly series.` },
  { callout: `**Overhang: the 25% float rule.** Public holders own ~${n1(100 - SH.postIpo.promoter)}% after the IPO. A newly listed large company must reach 25% public holding over time (the timetable depends on its size; we have not read a filing that sets SBI Funds\' dates: gap), so about ${n0(25 - (100 - SH.postIpo.promoter))}% more must be sold by SBI or Amundi over the coming years, ~₹${n0(Math.round((25 - (100 - SH.postIpo.promoter)) / 100 * X.mcap / 1000) * 1000)} cr at the 30-Sep price. SBI\'s chairman said in July it has no plan to sell more; Amundi has not said. The supply is known and slow, but large against a ~12% float (our view).` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A half-independent board and a clean audit, but SEBI inspection findings, a GST dispute and a parent that is also the largest distributor',
  blocks: [
    { exhibit: { type: 'table', title: 'Key managers and chairman', head: ['Name', 'Role', 'FY26 pay'], wide: [1], rows: C.management.map(m => [m.name, m.role + (m.note ? `; ${m.note}` : ''), m.pay ? `₹${m.pay} cr${m.payNote ? `; ${m.payNote}` : ''}` : '–']), source: 'RHP PDF pp.301-302; AR FY26 PDF p.8; Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board independence', 'GREEN', CL('board').claim],
      ['Audit', 'GREEN', CL('auditor').claim],
      ['Regulatory record', 'AMBER', CL('sebi').claim],
      ['Tax dispute', 'AMBER', CL('gst').claim],
      ['Brand royalty', 'AMBER', CL('royalty').claim],
      ['CEO and pay', 'AMBER', CL('ceo').claim],
      ['Related parties', 'AMBER', CL('related').claim],
      ['Promoter sales', 'AMBER', CL('ofs').claim],
      ['Disputes', 'GREEN', CL('claims').claim],
    ], source: 'RHP (8-Jul-2026) PDF pp.36, 47, 286, 301-302, 434-436; AR FY26 PDF pp.8, 19, 25; Business Today 21-Jul-2026' } },
    { callout: `**Overall: AMBER.** Half the board is independent and the auditor's opinion is unmodified. The AMBER lines: (1) SEBI's inspection findings are administrative warnings and deficiencies, not penalties, but there are several; (2) the GST demand (₹${n1(65.97)} cr plus an equal penalty, alleged by the tax office and disputed) is small against ₹${n0(FY26.pat)} cr of profit; (3) the CEO is an SBI officer on deputation, the third in two years, so strategy can change with SBI postings; (4) SBI is promoter, brand owner and the largest distributor, and the royalty licence can end if SBI's group falls below 26%; (5) ~13% more stock must reach the public over time. None is a red flag (our view).` },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
