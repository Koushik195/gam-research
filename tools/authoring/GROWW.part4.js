// Groww report, part 4: moat, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators or share sales is in company.json governanceClaims (order: SEBI settlement 1, SEBI settlement 2, bulk deals, lien, DTA).
const X = require('./GROWW.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SQ, P, PR } = X;
const GC = C.governanceClaims;
const [s1, s2, blk, lien, dta] = GC;
if (!/glitch/.test(s1.claim) || !/inspection/.test(s2.claim) || !/bulk deals/.test(blk.claim) || !/lien/.test(lien.claim) || !/deferred tax/.test(dta.claim)) throw new Error('governance claims out of order or reworded');
const SH = C.shareholding.jun26, SM = C.shareholding.mar26;
const yoy = (a, z) => Math.round((a / z - 1) * 100);
const lakh = v => `₹${n1(v * 100)} lakh`;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Scale, brand and low-cost client acquisition; no lock-in, but share keeps rising',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Scale and cost per client', '4', `${P.nseShareJun26}% of NSE active clients; Q1FY27 platform EBITDA margin ${P.platformMarginQ1}% (company basis, ${P.platformMarginQ1Prev}% a year earlier)`],
      ['Brand and organic acquisition', '4', `Customer acquisition cost ~₹${n0(P.cacQ4)} in Q4FY26 (~₹${n0(P.cacQ1)} in Q1 with IPL); marketing ₹${n0(P.marketingFy26Cr)} cr in FY26, ~10% of revenue`],
      ['Product breadth', '3', 'Funds, stocks, F&O, commodities, MTF, loans, an AMC and wealth on one app; US stocks and bonds in testing'],
      ['Pricing power', '2', 'Flat per-order fees that rivals match; MTF at a fixed 14.95%'],
      ['Switching costs', '2', 'Holdings move between brokers easily; SIPs and the MTF book add some stickiness'],
      ['Regulatory barrier', '2', 'Broking licences are not scarce; SEBI compliance cost favours the large'],
    ], source: 'Q1FY27 letter and call; Q4FY26 letter; NSE data via Entrackr; GAM Research' } },
    { callout: '**Verdict: a narrow but widening moat.** Groww is the largest broker by active clients and still gaining share in a shrinking market while spending under ₹500 cr a year on marketing; that is why we rate Competitive position GREEN. Its clients can still leave in a day, and its revenue depends on how much they trade, which it does not control (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${yoy(Q1.revenue, Q1.revenuePrev)}% YoY, profit +${yoy(Q1.pat, Q1.patPrev)}% as costs grew only ${yoy(Q1.costs, Q1.costsPrev)}%`,
  blocks: [
    { p: `Results on 15-Jul-2026 (consolidated, Screener basis): revenue from operations ₹${n0(Q1.revenue)} cr (+${yoy(Q1.revenue, Q1.revenuePrev)}% YoY, flat on Q4's ₹${n0(Q1.revenueQ4)} cr), EBITDA ₹${n0(Q1.ebitda)} cr (${n1(Q1.ebitdaMargin)}% margin), net profit ₹${n0(Q1.pat)} cr (₹${n2(Q1.eps)} a share, against ₹${n2(Q1.epsPrev)} in Q1FY26 and ₹${n2(Q1.epsQ4)} in Q4FY26). The company splits its costs into "cost to serve" ₹${P.costToServeQ1Cr} cr, "cost to grow" ₹${P.costToGrowQ1Cr} cr and "cost to operate" ₹${P.costToOperateQ1Cr} cr (excluding the AMC and Fisdom). MOSL called it a "12% PAT beat" (15-Jul-2026).` },
    { exhibit: { type: 'table', title: 'What management said (Q4FY26 and Q1FY27 calls and letters)', head: ['Topic', 'What was said', 'Source'], wide: [1], rows: C.guidance.map(gd => [gd[0], gd[1], C.sources[gd[2]].what]), source: 'Shareholders\' letters and call transcripts (Apr and Jul 2026)' } },
    { callout: '**After the quarter.** The CFO said Q1 benefited from war-driven volatility and MOSL noted lower F&O premium turnover in July and ~9% fewer stocks orders QoQ. Our FY27E assumes Q2-Q4 broking a little below Q1\'s pace; brokers writing in July (MOSL FY27E EPS ₹5.0) assume more. We do not use any Q2 data (published after 30-Sep-2026).' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean fee and interest income; one EPS basis question and an unrecognised tax asset',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', 'Broking fees accrue per executed order; interest accrues on the MTF and loan books; no long-term contracts', 'GREEN'],
      ['Cash flow', `Cash from operations ₹${A.cfo.slice(-3).map(n0).join(' / ')} cr in FY24-26 against profit ₹${A.pat.slice(-3).map(n0).join(' / ')} cr: the MTF and loan books run through operating cash flow. Lending, not weak earnings`, 'AMBER'],
      ['Client money', `₹${n0(P.clientPayablesMar26Cr)} cr owed to clients at Mar-2026; netted out of treasury in our model`, 'GREEN'],
      ['ESOP cost', `₹${n1(FY26.esop)} cr in FY26 (${n0(FY26.esop / FY26.pat * 100)}% of profit), expensed; ~10% of employee cost (CFO). FY25 profit includes a ₹${n0(FY26.ltiReversalFy25)} cr incentive reversal`, 'GREEN'],
      ['Goodwill', `₹${n0(P.goodwillMar26Cr)} cr, of which ₹${n0(P.fisdomGoodwillCr)} cr for Fisdom, a loss-making business; impairment would hit reported profit`, 'AMBER'],
      ['Tax', `${dta.claim} (AR ${dta.page}). FY24 carried a ₹1,340 cr exceptional charge on the move from the US`, 'GREEN'],
    ], source: 'AR FY26; Screener.in; Q1FY27 call; GAM Research' } },
    { callout: `**EPS: one number, one basis.** We use Screener's basis: profit over all ${n2(P.sharesMar26Cr)} cr shares in issue, including ${n1(P.trustSharesCr)} cr held by the employee trust. FY26 EPS ₹${n2(A.eps[b])} (the AR's basic EPS ₹${n2(FY26.epsBasic)} uses fewer weighted shares). The trust shares cover the ${n1(P.optionsOutCr)} cr options outstanding, so we do not add dilution. Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); the peer table shows ${n1(PR.GROWW.pe)}x, Screener's own trailing figure on its market value. Forward P/E uses our EPS.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the four founders (the promoter group) held ${SH.promoter}%, foreign portfolio investors ${SH.fii}%, Indian institutions ${SH.dii}% and the public ${SH.public}%. "Public" includes the venture funds, which held ~${n0(SM.foreignCos)}% as foreign companies at Mar-2026 (Peak XV ${SM.peakXV}%, Ribbit ${SM.ribbit}%, Y Combinator ${SM.yc}%). **${blk.claim}** (${C.sources[blk.src].what}, ${blk.published}). Foreign and Indian institutions' shares rose between Mar and Jun-2026 (FIIs ${C.shareholding.mar26.fpi}% → ${SH.fii}%), consistent with them taking part of that stock; we have not read the Jun-2026 holder list. The one-year lock-in on promoter and other pre-IPO shares ends in November 2026.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Four founders run it; two SEBI settlements in 2025 and heavy VC selling',
  blocks: [
    { exhibit: { type: 'table', title: 'Key managers and board', head: ['Name', 'Role'], wide: [1], rows: C.management.map(m => [m[0], m[1]]), source: 'AR FY26' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Regulator: settlement 1', 'AMBER', `${s1.claim} (${C.sources[s1.src].what}, ${s1.published})`],
      ['Regulator: settlement 2', 'AMBER', `${s2.claim}; the breaches were alleged, not adjudicated (${C.sources[s2.src].what}, ${s2.published})`],
      ['Shareholder supply', 'AMBER', `${blk.claim}`],
      ['Bank balances under lien', 'AMBER', `${lien.claim} (AR ${lien.page}); the AR does not name the authorities in the section we read`],
      ['Management and pay', 'GREEN', `Four co-founders are executive directors (CEO, COO, CFO, CTO); each paid 25x the median employee, +66.7% in FY26 (AR p.98)`],
      ['Disclosure', 'GREEN', 'Detailed shareholders\' letters, call transcripts and cost breakdowns from the first quarter after listing'],
    ], source: 'Press reports of SEBI settlement orders (May-2025); NSE bulk deals via Inc42; AR FY26; GAM Research' } },
    { callout: '**Overall: AMBER.** Disclosure is good and the founders run the company, but its broking subsidiary settled two SEBI proceedings in 2025 (on a 2024 technical glitch and on inspection findings) without admitting or denying them, ₹12.65 cr of bank balances are under lien "pursuant to orders issued by the relevant authorities", and the venture funds that owned most of the company have begun selling. None of it is proven wrongdoing; together it is enough for AMBER.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
