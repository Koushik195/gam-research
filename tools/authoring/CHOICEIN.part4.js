// Choice International report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about promoters, directors or related parties is in company.json governanceClaims (index order: CEB warrants to
// directors, CCSPL shares to directors and the Section 62 observation, Patodia Properties pledge, promoter-group warrants).
const X = require('./CHOICEIN.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, P, NH, SQ } = X;
const GC = C.governanceClaims;
const [ceb, ccs, pledge, warr] = [0, 1, 2, 3].map(i => GC[i]);
if (!/8,90,200/.test(ceb.claim) || !/Section 62/.test(ccs.claim) || !/Patodia/.test(pledge.claim) || !/Soansrishti/.test(warr.claim)) throw new Error('governance claims out of order or reworded');
const SH = C.shareholding.jun26;
const pctYoY = (a, z) => Math.round((a / z - 1) * 100);
const cfo3 = A.cfo.slice(-3).map(n0).join(' / '), pat3 = A.pat.slice(-3).map(n0).join(' / ');

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A small player in each of its markets; the advisory relationships with state governments are the hardest part to copy',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Scale in broking', '2', `${n1(P.dematLakhQ1)} lakh demat accounts and ${P.retailAdtoShareFY26}% of retail turnover (FY26): a fraction of the large discount brokers, so it cannot match their cost per client`],
      ['Reach outside the big cities', '3', `About 210-220 branches and ~${n0(P.cbas / 1000)}k business associates; target ${P.branchTargetMar27} branches by Mar-2027. A physical network the app-only brokers do not have`],
      ['Government advisory relationships', '3', `Order book ₹${n0(P.orderBookCr.Q1FY27)} cr (${P.orderBookMaharashtraPct}% Maharashtra); project-management and e-governance work won by tender. Track record matters in bids, but the work is concentrated in one state`],
      ['Product breadth', '3', 'Broking, MTF, insurance, wealth, investment banking, MSME loans and a new AMC under one group; cross-sell is early'],
      ['Pricing power', '1', 'Broking fees are set by the discount brokers; government contracts are won on price in open tenders'],
      ['Funding advantage', '2', `NBFC borrows at bank rates; NH\'s ₹${n0(NH.amountCr)} cr gives the broking arm cheap equity for the MTF book once received`],
    ], source: 'Q1FY27 deck and call; Q4FY26 call; AR FY26 MD&A; GAM Research' } },
    { callout: '**Verdict: no durable moat yet.** Choice grows by adding branches and associates in smaller towns and by winning state-government mandates. Both are real but neither stops a larger rival from competing, and the advisory book depends heavily on one state (our view). That is why we rate Competitive position AMBER.' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${pctYoY(Q1.revenue, Q1.revenuePrev)}% YoY but flat on Q4; profit to owners +${pctYoY(Q1.patAttrib, Q1.patAttribPrev)}% YoY, below Q4`,
  blocks: [
    { p: `Results on 10-Aug-2026 (consolidated): revenue from operations ₹${n1(Q1.revenue)} cr (+${pctYoY(Q1.revenue, Q1.revenuePrev)}% YoY, +${pctYoY(Q1.revenue, Q1.revenueQ4)}% QoQ), EBITDA ₹${n1(Q1.ebitda)} cr (margin ${n1(Q1.ebitdaMargin)}%, against ${n1(Q1.ebitdaQ4 / Q1.revenueQ4 * 100)}% in Q4FY26), profit before tax ₹${n1(Q1.pbt)} cr, profit to owners ₹${n0(Q1.patAttrib)} cr (₹${n2(Q1.eps)} a share, against ₹${n2(Q1.epsPrev)} in Q1FY26 and ₹${n2(Q1.epsQ4)} in Q4FY26). Broking revenue rose to ₹${Q1.seg.brokingRev} cr from ₹${Q1.segQ4.brokingRev} cr in Q4 but its profit fell to ₹${Q1.seg.brokingPbt} cr from ₹${Q1.segQ4.brokingPbt} cr; advisory revenue was flat at ₹${Q1.seg.advisoryRev} cr. Demat accounts ${n1(P.dematLakhQ1)} lakh (+${pctYoY(SQ.at(-1).demat, SQ[0].demat)}% YoY); NBFC book ₹${n0(P.nbfcBookCrQ1)} cr; GNPA ${P.nbfcGnpaQ1}%, NNPA ${P.nbfcNnpaQ1}% (${P.nbfcNnpaQ4}% in Q4).` },
    { exhibit: { type: 'table', title: 'What management said (Q4FY26 and Q1FY27 calls)', head: ['Topic', 'What was said', 'Source'], wide: [1], rows: C.guidance.map(g => [g[0], g[1], g[2]]), source: 'Q4FY26 call (24-Apr-2026); Q1FY27 call (11-Aug-2026)' } },
    { callout: `**How our forecast compares.** Management guides company-level PAT (before minorities) of ~₹${n0(X.mgmtEps.p27)} cr in FY27 and ~₹${n0(X.mgmtEps.p28)} cr in FY28 ("another 50% growth"). We model ₹${n0(X.patPre[0])} cr and ₹${n0(X.patPre[1])} cr: we do not assume the 50% jump, because revenue has been flat for three quarters and NH's money had not arrived by our as-of date. Profit to owners is lower again, because NH's CCPS and the directors' 10% stakes take a growing share (₹{{F.pat.0|num}} cr in FY27E).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: profits are real, but cash is tied up in loans, client funding and government receivables',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', 'Broking fees accrue per order and interest on the MTF and NBFC books; advisory fees are recognised as project milestones are met, which needs judgement', 'AMBER'],
      ['Receivables', `Trade receivables ₹437 cr at Mar-2026 (₹275 cr a year earlier), mostly state-government advisory clients; debtor days ${n0(A.debtorDays[b])} against ${n0(A.debtorDays[b - 1])}. The advisory segment booked ₹14 cr of credit-loss allowance in FY26 (AR note 44)`, 'AMBER'],
      ['Cash flow', `Cash from operations ₹${cfo3} cr in FY24-26 against net profit ₹${pat3} cr: the MTF and NBFC books and the receivables run through operating cash flow. Growth has been funded by ₹694 cr of warrant money and borrowings (₹${n0(FY26.borrowings)} cr at Mar-2026)`, 'AMBER'],
      ['Minorities', `Profit to owners ₹${n0(FY26.patAttrib)} cr against ₹${n1(FY26.patCo)} cr for the group in FY26: directors own 10% of the broking and consulting arms; NH's CCPS will add ~32% of broking. We use profit to owners throughout`, 'AMBER'],
      ['NBFC provisions', `GNPA ${P.nbfcGnpaQ1}% and NNPA ${P.nbfcNnpaQ1}% at Jun-2026, up from Q4; FY26 NBFC profit ₹${n0(FY26.seg.nbfc.pbt)} cr on ₹${n0(FY26.seg.nbfc.rev)} cr of revenue`, 'AMBER'],
      ['Exceptional items', 'Rs0.48 cr in FY26; none material in FY22-26 (Screener)', 'GREEN'],
    ], source: 'AR FY26 (notes 44-45); Screener.in; Q1FY27 deck; GAM Research' } },
    { callout: `**EPS: one number.** All per-share figures use the ${n2(X.sh)} cr shares in issue on 30-Sep-2026 and profit to owners (Screener "Profit for EPS"); earlier years are restated for past bonus issues. FY26 EPS ₹${n2(A.eps[b])}. Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26). Forward P/E uses our EPS.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group held ${SH.promoter}%, foreign investors ${SH.fii}%, Indian institutions ${SH.dii}% and the public ${SH.public}% (${n0(SH.holders)} shareholders). Investor Madhusudan Kela held ${SH.kela}% according to a Trade Brains report of 9-Jul-2026. In FY26 the company raised ₹694 cr by converting warrants at ₹300 a share: 2.00 cr shares to Plutus Wealth Management LLP and 0.31 cr to the promoter entity Soansrishti Properties (AR FY26). **${pledge.claim}** (${pledge.src}, ${pledge.published}); we have not read the underlying SAST filing.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: RED. Directors took 10% of two subsidiaries at prices far below what NH later paid',
  blocks: [
    { exhibit: { type: 'table', title: 'Key managers', head: ['Name', 'Role'], wide: [1], rows: C.management.map(m => [m[0], m[1]]), source: 'Q1FY27 deck and call; AR FY26' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Subsidiary shares to directors (broking)', 'RED', `${ceb.claim} (AR FY26, ${ceb.page})`],
      ['Subsidiary shares to directors (consulting)', 'RED', `${ccs.claim} (AR FY26, ${ccs.page})`],
      ['Promoter pledge', 'AMBER', `${pledge.claim}`],
      ['Promoter-group warrants', 'AMBER', `${warr.claim} (AR FY26)`],
      ['Board and management', 'AMBER', 'Promoter family members hold the chair, MD, joint MD and group CEO roles; one executive director and the CFO are from outside the family'],
      ['Disclosure', 'GREEN', 'Quarterly decks with segment detail and call transcripts; the annual report discloses the subsidiary allotments and the auditor\'s observation'],
    ], source: 'AR FY26 (filed 4-Sep-2026); pledge report (7-Apr-2026); Q1FY27 deck and call; GAM Research' } },
    { callout: `**Overall: RED.** The broking arm's directors paid ₹200 a share for 10% of it in 2023-25; about a year after the conversion NH agreed to pay ₹2,130 a share. The consulting arm also issued 10% to its directors, and its own auditor noted a procedural deviation under Section 62 on that allotment. Both issues are disclosed and were approved, and we do not suggest wrongdoing; but they move value from Choice's shareholders to insiders, and they reduce the share of profit that reaches owners (our view). The promoters' pledge, for the company's own borrowing, is small.` },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
