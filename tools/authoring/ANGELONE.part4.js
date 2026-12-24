// Angel One report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators or promoters' holdings is in company.json governanceClaims (index order: SEBI adjudication, SEBI settlement, promoter holding, company secretary).
const X = require('./ANGELONE.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SQ, P, PR } = X;
const GC = C.governanceClaims;
const [ao, settle, promo] = [0, 1, 2].map(i => GC[i]);
if (!/15HB/.test(ao.claim) || !/without admission/.test(settle.claim) || !/inference/.test(promo.claim)) throw new Error('governance claims out of order or reworded');
const SH = C.shareholding.jun26;
const pctYoY = (a, z) => Math.round((a / z - 1) * 100);

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Scale and distribution, but no lock-in: clients can switch brokers in a day',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Scale and cost per client', '4', `${P.clientsMn} mn clients and ${P.ordersQ1Mn} mn orders a quarter spread technology and support costs; normalised EBDAT margin ${Q1.ebdatNormMarginCo}% in Q1FY27 (company basis)`],
      ['Reach outside the big cities', '3', `${P.dematShare}% of India\'s demat accounts; ~${n0(P.aps)} authorised persons still bring in clients`],
      ['Product breadth', '3', 'Broking, MTF, mutual funds, loans, wealth and an AMC on one app; cross-sell is early (MF ever-users 3.6 mn of 38.6 mn clients)'],
      ['Pricing power', '2', 'Flat per-order fees that rivals match; brokers lost exchange rebates under SEBI\'s "true to label" rule'],
      ['Switching costs', '2', 'Holdings move between brokers easily; the MTF book and SIPs add some stickiness'],
      ['Regulatory barrier', '2', 'Broking licences are not scarce; SEBI rules raise compliance cost for everyone, which favours the large'],
    ], source: 'Q1FY27 deck and call; Q4FY26 deck; GAM Research' } },
    { callout: '**Verdict: a narrow moat.** Angel One is among the largest retail brokers and spreads its costs over a large base, but its customers are price-sensitive and can leave, and its revenue depends on how much they trade, which it does not control (our view). That is why we rate Competitive position AMBER.' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: profit +${pctYoY(Q1.pat, Q1.patPrev)}% YoY on cost control, −${Math.round((1 - Q1.pat / Q1.patQ4) * 100)}% QoQ on IPL spend; orders then fell`,
  blocks: [
    { p: `Results on 15-Jul-2026 (consolidated): revenue from operations ₹${n1(Q1.revenue)} cr (+${pctYoY(Q1.revenue, Q1.revenuePrev)}% YoY, −${Math.round((1 - Q1.revenue / Q1.revenueQ4) * 100)}% QoQ), net profit ₹${n1(Q1.pat)} cr (₹${n2(Q1.eps)} a share, against ₹${n2(Q1.epsPrev)} in Q1FY26 and ₹${n2(Q1.epsQ4)} in Q4FY26). Other expenses included ₹${n1(Q1.iplCost)} cr of IPL sponsorship; without it the company puts its EBDAT margin at ${Q1.ebdatNormMarginCo}% (Q4FY26 ${Q1.ebdatNormMarginQ4}%). Interest income ₹${n1(Q1.interestIncome)} cr (+${pctYoY(Q1.interestIncome, SQ[0].interest)}% YoY), F&O broking ₹${n1(Q1.fnoBroking)} cr (+${pctYoY(Q1.fnoBroking, SQ[0].fnoBroking)}% YoY). MOSL called it an "18% PAT beat" (16-Jul-2026). Interim dividend ₹${Q1.interimDps} a share.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 16-Jul-2026)', head: ['Topic', 'What was said', 'Source'], wide: [1], rows: C.guidance.map(g => [g[0], g[1], g[2]]), source: 'Q1FY27 call transcript (filed 21-Jul-2026)' } },
    { callout: `**After the quarter.** The July and August business updates showed average daily orders of ~5.85 mn and ${P.adoAug26Mn} mn, against ${P.adoQ1Mn} mn in Q1, while the average funding book rose to ₹${n0(P.fundBookAvgJul26)} cr and ₹${n0(P.fundBookAvgAug26)} cr. Broker estimates written in July do not include this; ours does, which is why our FY27E EPS (₹{{F.eps.0|n2}}) is below MOSL's ₹14.9.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean fee and interest income; operating cash flow is negative because the loan book is in it',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', 'Broking fees accrue on each executed order; interest accrues on the funding book; no long-term contracts or estimates', 'GREEN'],
      ['Cash flow', `Cash from operations ₹${A.cfo.slice(-3).map(n0).join(' / ')} cr in FY24-26 against net profit ₹${A.pat.slice(-3).map(n0).join(' / ')} cr: the growth of the client funding book and of deposits placed with exchanges runs through operating cash flow. That is lending, not weak earnings, but it means growth needs borrowings and equity`, 'AMBER'],
      ['Client money', `₹${n0(FY26.tradePayables)} cr of trade payables (mostly client money) and ₹${n0(FY26.cashAndBank)} cr of cash and bank balances at Mar-2026; we treat client money as not the company's (it is netted out of treasury in our model)`, 'GREEN'],
      ['IPL and marketing', `₹${n1(Q1.iplCost)} cr of IPL spend expensed in Q1FY27, not capitalised`, 'GREEN'],
      ['ESOP cost', `₹${n1(FY26.esop)} cr in FY26 (${n0(FY26.esop / FY26.pat * 100)}% of net profit), expensed and in our employee cost`, 'AMBER'],
      ['Exceptional items', 'None in FY22-26 (Screener)', 'GREEN'],
    ], source: 'Screener.in; Q1FY27 and Q4FY26 decks; GAM Research' } },
    { callout: `**EPS: one number.** All per-share figures are on ${n2(X.sh)} cr shares after the 1:10 split (record date 26-Feb-2026); earlier years are restated. FY26 EPS ₹${n2(A.eps[b])}. Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); the peer table shows ${n1(PR.ANGELONE.pe)}x, Screener's own trailing figure on its market value of ₹${n0(PR.ANGELONE.mcapCr)} cr (a slightly different share count). The company's TTM EPS of ₹${P.ttmEpsCo} rounds the same profit. Forward P/E uses our EPS.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group held ${SH.promoter}% (founder and chairman Dinesh Thakkar ${SH.dinesh}%), foreign investors ${SH.fii}%, Indian institutions ${SH.dii}% (mutual funds ${SH.mf}%) and the public ${SH.public}%. The promoter group's share fell from 35.55% at Mar-2025 to 28.97% at Jun-2025. **${promo.claim}** (${promo.src}, ${promo.published}).` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A founder-led board and a professional CEO; two SEBI actions on sub-broker supervision',
  blocks: [
    { exhibit: { type: 'table', title: 'Key managers', head: ['Name', 'Role'], wide: [1], rows: C.management.map(m => [m[0], m[1]]), source: 'Q1FY27 deck and call' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Regulator: adjudication order', 'AMBER', `${ao.claim} (SEBI, published ${ao.published}, ${ao.page})`],
      ['Regulator: settlement', 'AMBER', `${settle.claim} (SEBI, ${settle.published}, ${settle.page})`],
      ['Promoter holding', 'AMBER', `${promo.claim}`],
      ['Management', 'GREEN', 'Founder chairs the board; group CEO (Ambarish Kenghe) and CFO are professionals; a wealth co-founder runs Ionic'],
      ['Capital allocation', 'GREEN', 'FY25 QIP of ₹1,500 cr, raised as the funding book grew; payout 35% of profit in FY26 (MOSL)'],
      ['Disclosure', 'GREEN', 'Monthly business updates, detailed quarterly decks and call transcripts'],
    ], source: 'SEBI orders (12-Nov-2025, 15-Jun-2026); shareholding pattern Jun-2026; Q1FY27 deck and call; GAM Research' } },
    { callout: '**Overall: AMBER.** The disclosure is good and management is professional, but SEBI has twice acted on how Angel One supervised its authorised persons: a ₹3 lakh penalty in Nov-2025 and a ₹4.28 cr settlement in Jun-2026 "without admission of liability or guilt". The allegations were not proven. The fall in the promoter group\'s share in 2025 looks to us like a reclassification, not a sale, but we have not read a filing that says so.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
