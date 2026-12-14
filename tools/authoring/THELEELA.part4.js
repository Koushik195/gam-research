// Leela Palaces report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership and the pledge, governance.
// Every claim about the promoters, related parties, courts or the auditor is in company.json governanceClaims with its source wording.
const X = require('./THELEELA.ctx');
const { C, D, F, n0, n1, pc, Q1, FY26, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['pledge', 'encumbrance', 'enduse', 'lenders', 'lockin', 'sale', 'far', 'farstay', 'gst', 'legacy', 'rpt', 'rofo', 'audit', 'argon'].some(id => !CL(id))) throw new Error('governance claim without a source record');

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real but narrow moat: five rare hotels and a brand that earns 1.5x the luxury average',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Rare assets', '4', 'Palace hotels in Delhi\'s diplomatic quarter, Bengaluru, Chennai, Udaipur and Jaipur: hard to copy. But only five, and three make ~70%+ of revenue'],
      ['Brand and pricing power', '4', `RevPAR ${FY26.revparPremiumX}x the Indian luxury average in FY26; the index against luxury hotels rose from 139 to 150 in a year; Leela owns the trademark`],
      ['Food, events and weddings', '3', `₹${n0(FY26.streams.fnb)} cr, ${Math.round(FY26.streams.fnb / FY26.revenue * 100)}% of revenue; growing as fast as rooms`],
      ['Scale and distribution', '2', `${n0(C.portfolio.jun26.operatingKeys)} open keys: far smaller than IHCL or ITC Hotels; no mid-market brands to feed the loyalty programme`],
      ['Fee engine', '2', `₹${n0(FY26.streams.fees)} cr in FY26; seven managed hotels and one franchise today`],
      ['Returns on capital', '2', 'ROCE ~9% and ROE ~8% in FY26 (Screener): the hotels were bought at Brookfield\'s 2019-23 prices and stand at high book values'],
    ], source: 'RHP; Q4FY26 and Q1FY27 decks; CoStar via the company; Screener.in; GAM Research' } },
    { callout: '**Verdict: a narrow moat.** Guests pay far more for a Leela room than for the average luxury room, and the gap is widening. But most of that advantage was paid for in the purchase price of the hotels: the company earns ~9% on its capital. New owned hotels must earn the ~15% management expects at Coorg for returns to improve.' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Q1.revenueGrowthPct}%, EBITDA +${Q1.ebitdaGrowthPct}%, margin +${Q1.marginChangeBps} bps in the weakest season`,
  blocks: [
    { p: `Results on 31-Jul-2026 (consolidated): revenue ₹${n0(Q1.revenue)} cr (+${Q1.revenueGrowthPct}%, helped by Coorg); operating EBITDA ₹${n1(Q1.ebitda)} cr (+${Q1.ebitdaGrowthPct}%); margin ${n1(Q1.marginPct)}%; finance cost ₹${n1(Q1.financeCost)} cr; share of venture losses ₹${n1(-Q1.jvShare)} cr; net profit ₹${n1(Q1.pat)} cr against ₹${n1(Q1.patYear)} cr a year earlier, when old debt still cost a lot. (Screener shows EBITDA of ₹128 cr because it deducts the venture losses.) RevPAR rose ${Q1.revparGrowthPct}% to ₹${n0(Q1.revpar)} even though Middle East airspace problems cut foreign arrivals: domestic room revenue grew 25% and filled the gap. The stock rose ~11% in two days to a record ₹518.` },
    { p: `**Guidance.** ${C.guidance.fy27}. For FY30 the company talks of ~₹2,000 cr of EBITDA: ~₹1,200 cr from the existing owned hotels, ~₹250 cr from upgrades and signed hotels, ~₹300 cr from Dubai and BKC, and ~₹200 cr from deals it has not signed yet. We model ₹${n0(F.ebitda[2])} cr for FY29E and give no credit for unsigned deals.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue and EBITDA: October to March is the season', unit: '₹ crore, company definition', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.hotelRev), fmt: 'num' }, { name: 'EBITDA', values: SQ.map(q => q.hotelEbitda), fmt: 'num' }], labels: 'none', source: 'Company decks (FY25 quarters on the adjusted basis)' },
      { type: 'hbar', title: 'Q1FY27 growth by source of revenue', unit: 'Year on year (%)', x: ['Rooms', 'Food & beverage', 'Fees', 'Others', 'Total'], series: [{ name: 'Growth', values: [Q1.streamGrowthPct.room, Q1.streamGrowthPct.fnb, Q1.streamGrowthPct.fees, Q1.streamGrowthPct.others, Q1.revenueGrowthPct], fmt: 'pct' }], labels: 'all', highlight: 'Total', source: 'Q1FY27 deck' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: good cash, but FY26 profit had help that will not repeat',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Cash from operations ₹${n0(FY26.cfo)} cr, ${Math.round(FY26.cfo / FY26.ebitda * 100)}% of EBITDA in FY26`, 'GREEN'],
      ['Tax', `17.5% of profit before tax in FY26: old losses not recognised before, plus a one-off ₹19.8 cr benefit. Only ₹33.8 cr of unrecognised benefit is left. We use 24.5% / 26% / 26%`, 'AMBER'],
      ['Other income', `₹${n1(FY26.otherIncome)} cr in FY26, mostly interest on IPO money that has since been spent; ₹${n1(Q1.otherIncome)} cr in Q1FY27`, 'AMBER'],
      ['Joint ventures', 'Dubai, BKC and Srinagar are outside revenue, EBITDA and net debt. The Dubai company has ₹3,425 cr of current financial liabilities; a quarter is ~₹856 cr. The notes show no guarantee by Leela', 'AMBER'],
      ['Changing definitions', 'The company moved retail rent into revenue in FY26 (FY25: ₹1,300.6 cr reported, ₹1,331.8 cr adjusted) and quotes margins including other income (~50%). We use operating EBITDA without it (48.6%)', 'AMBER'],
      ['Auditor', `${C.management.auditor}. Two smaller remarks: the edit log was not switched on at database level for purchasing software in four subsidiaries until 25-Jun-2025; title deeds of one hectare of windmill land and the Agra land are still in former names`, 'AMBER'],
    ], source: 'AR FY26 (audit reports pp.294, 383, 418; notes 32, 43); Q1FY27 deck; GAM Research' } },
    { callout: '**EPS: two numbers.** FY26 EPS is ₹12.43 on the average share count (annual report) and ₹12.07 on year-end shares (Screener). We use ₹12.07, because our forecasts are on the same 33.4 crore shares.' },
  ],
};

const OW = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: OW.text },
  { exhibit: { type: 'table', title: `Shareholders (${OW.holdersAsOf})`, head: ['Holder', '% of shares', 'Note'], wide: [2], rows: OW.holders.map(h => [h[0], `${h[1]}%`, h[2]]), source: OW.src } },
  { callout: `**Why the pledge matters.** Leela does not owe this money. But the cover was 1.93x when the pledge was made in June, at a share price of ~₹489 for the pledged shares (₹9,126 cr ÷ 18.67 crore shares, our arithmetic). If the price fell a lot, lenders could ask for more or sell shares, and 56% of the company is pledged. The filings do not give the margin-call level. Two of the lenders' groups, Morgan Stanley and Nomura, also publish ratings on the stock.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A capable team and a clean audit, but the promoter has pledged most of its shares and is also the partner in the ventures',
  blocks: [
    { exhibit: { type: 'table', title: 'Board (AR FY26)', head: ['Director', 'Role'], wide: [1], rows: C.management.board, source: `${C.management.src}. CFO: ${C.management.cfo}. Pay: ${C.management.pay}` } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Comment'], wide: [2], rows: [
      ['Promoter pledge', 'RED', '55.91% of the company (73.7% of the promoter holding) pledged on 24-Jun-2026 for a promoters\' loan of up to US$500 million; proceeds are to pay the promoters\' investors and repay their shareholder loans (BSE filings, 26-Jun and 1-Jul-2026)'],
      ['Conflicts with Brookfield', 'AMBER', 'Brookfield owns 75% of the Dubai venture and 50% of the BKC hotel. It sits on both sides of these deals. A right of first offer on its hotel assets runs only to Sep-2027 (RHP p.293)'],
      ['Board independence', 'AMBER', 'Three of eight directors are independent, incl. the chairman (Deepak Parekh) and the Audit Committee chair; four are from Brookfield and one is the CEO'],
      ['Disputes', 'AMBER', 'New Delhi Municipal Council claims ₹313.5 cr of floor-area charges on the Delhi palace: in the Delhi High Court, no coercive steps allowed, not provided for. GST demands of ₹189.3 cr are stayed. Total contingent liabilities ₹553.7 cr, ~₹17 a share (AR FY26 pp.472-473; RHP p.491)'],
      ['The 2019 purchase', 'AMBER', 'Minority holders of the seller (HLV, earlier Hotel Leelaventure) still have cases pending about the sale of the hotels and brand. Leela is not a party (RHP p.62, May-2025); an adverse order is a low-probability, high-impact risk (our view)'],
      ['Disclosure', 'GREEN', 'Quarterly calls, clear operating data and a bridge to FY30; but no hotel-level figures since FY25'],
      ['Management depth', 'GREEN', 'CEO Anuraag Bhatnagar and CFO Ravi Shankar delivered 19% EBITDA growth in the first listed year; CRISIL AA/Stable (8-Apr-2026)'],
    ], source: 'AR FY26; RHP (20-May-2025); BSE disclosures; CRISIL; GAM Research' } },
    { callout: '**Overall: AMBER.** The company itself is run well and reports clearly. The flags are about its owner: the pledge, the partner role in the ventures, and a public float (24.09%) below the 25% minimum, so more shares have to come to the market at some point (our reading of the rule). We found no evidence of wrongdoing.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
