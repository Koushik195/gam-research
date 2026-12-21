// IRFC report, part 3: IRFC 2.0 (lending outside the Ministry of Railways), spread and NIM, asset quality.
const X = require('./IRFC.ctx');
const { C, F, A, F26, GD, SG, n0, n1, n2, pc, bp10, bridge, SRC } = X;
const NM = SG.kpiBlocks.find(k => /outside the MoR/.test(k.title)), MIX = SG.kpiBlocks.find(k => /AUM by type/.test(k.title));
const v = (blk, i, y) => blk.rows[i].values[y];
const nonMor29 = 36094 + bridge.reduce((s, r) => s + r.dis - r.rep, 0), nonMorShare29 = nonMor29 / F.aum[2] * 100;

const diversification = {
  id: 'diversification', nav: 'IRFC 2.0: new borrowers', kicker: 'Diversification', title: 'IRFC 2.0: ₹72,949 cr signed and ₹35,067 cr lent outside the Railways in its first year, at three times the old margin',
  blocks: [
    { p: `Since 1-Apr-2025 IRFC may lend to any project with a "backward or forward linkage" to the railways: power stations that receive coal by rail, fertiliser plants, freight corridors, metro and rapid-rail systems, ports and logistics parks. In FY26 it signed 12 agreements for ₹72,949 cr (guidance ₹60,000 cr) and disbursed ₹35,067 cr (guidance ₹30,000 cr). More than 75% of the agreements were won in competitive bids. Loans to companies rose from 1.1% of AUM (Mar-2025) to ${v(MIX, 3, 'FY26')}% (Mar-2026); the MoR's share fell to 92.4% by Jun-2026.` },
    { pair: [
      { type: 'hbar', title: 'FY26 agreements by sector: power dominates', unit: '₹ crore signed', x: ['Power', 'Fertilisers', 'Railways'], series: [{ name: 'Signed', values: [v(NM, 1, 'FY26'), v(NM, 2, 'FY26'), v(NM, 0, 'FY26')], fmt: 'num' }], labels: 'all', source: 'AR FY2025-26 MD&A' },
      { type: 'hbar', title: 'FY26 disbursements: fertilisers and railways lead (two big refinancings)', unit: '₹ crore disbursed', x: ['Fertilisers', 'Railways', 'Power'], series: [{ name: 'Disbursed', values: [v(NM, 5, 'FY26'), v(NM, 3, 'FY26'), v(NM, 4, 'FY26')], fmt: 'num' }], labels: 'all', source: 'AR FY2025-26 MD&A; Q4FY26 call' },
    ] },
    { exhibit: { type: 'table', title: 'Who IRFC lends to now, and on what terms', head: ['Item', 'Detail', 'Source'], wide: [1, 2], rows: [
      ['Borrowers named', 'NTPC and subsidiaries, GAIL, Coal India, IOCL, DFCCIL (World Bank loan refinance, ~₹10,000 cr), Hindustan Urvarak & Rasayan (HURL; refinance, >₹12,000 cr), Talcher Fertilizers (under construction), CONCOR/RVNL project companies, MAHAGENCO and other state generators (Chhattisgarh, Haryana), Hyderabad Metro Phase 1 refinance', 'Q4FY26 and Q1FY27 calls; AR FY2025-26'],
      ['Avoided', 'Power distribution companies (DISCOMs)', 'Q4FY26 call'],
      ['Pricing', 'Around 8%, margins of 100-120bp over IRFC\'s cost (vs 35-40bp on MoR leases); IRFC says it wins >60% of the bids it enters', 'CMD, Q4FY26 and Q1FY27 calls'],
      ['Limits', 'Single-borrower exposure ~₹16,000-17,000 cr; RBI let IRFC lend up to 100% of owned funds to other CPSEs', 'Q4FY26 call; AR FY2025-26'],
      ['Target', 'MoR : non-MoR = 60 : 40 in three to five years; FY27 sanctions >₹75,000 cr, disbursements above FY26', GD.src],
      ['Cumulative', '₹92,799 cr of agreements and ~₹37,000 cr disbursed by Jun-2026; Q1FY27 disbursements only ~₹2,000 cr', 'Q1FY27 call (31-Jul-2026)'],
    ], source: 'Company calls and annual report' } },
    { p: `**How much of FY26's lending is new business?** Almost two-thirds of the ₹35,067 cr disbursed refinanced existing loans: ~₹10,000 cr of DFCCIL's World Bank debt and >₹12,000 cr of HURL's loans. Refinancing is legitimate business, but it is won on price alone: IRFC's AAA, quasi-sovereign cost of funds lets it undercut banks. It also means IRFC's growth depends on bidding against banks and other state financiers (PFC, REC) whose own margins are under pressure. In our model the non-MoR book grows from ₹36,094 cr to ~₹${n1(nonMor29 / 100000)} lakh cr by FY29E (${n0(nonMorShare29)}% of AUM), below the 40% target.` },
    { callout: '**Our view:** the diversification is real and the early numbers beat guidance. But it changes what IRFC is: from a pass-through funding arm with no credit risk to a corporate lender with thin margins and concentrated exposures to state-owned borrowers. The higher margin is the reward for that risk, not a free lunch.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread and NIM', kicker: 'Spread and NIM', title: 'NIM: 1.5% today, 1.6-1.7% in our forecast; management says 2% by 2030',
  blocks: [
    { p: `IRFC's net interest margin is the thinnest of any listed Indian lender: 1.50% in FY26 (company basis; ${n2(X.fin.nim[X.fi('FY26')])}% on our NII ÷ average AUM) and 1.48% in Q1FY27. Two things set it. First, the spread on the MoR book (35-40bp, fixed when each tranche was lent). Second, the equity-funded part of the book: about 12% of AUM is funded by equity that costs IRFC no interest, so it earns the full lease rate. The FY25 → FY26 rise (1.42% → 1.50%) came from both: new loans at ~100bp and the prepayment of ₹19,092 cr of high-cost term loans.` },
    { pair: [
      { type: 'line', title: 'NIM on average AUM: 1.4% to 1.7%', unit: 'Net interest income ÷ average AUM (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 1, max: 2, source: 'Screener.in, company; GAM estimates' },
      { type: 'line', title: 'Reported yield and cost both jump in FY27E: an accounting effect', unit: '% of average AUM / average borrowings', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Income ÷ avg AUM', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Interest ÷ avg borrowings', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'last', source: 'Screener.in; GAM estimates' },
    ] },
    { p: `**Why the reported yield and cost both jump.** While a project is in its moratorium, IRFC capitalises the interest it pays (₹${n0(F26.interestCapitalised)} cr in FY26, at a ${F26.capitalisationRatePct}% rate) and books matching "pre-commencement lease interest" (₹${n0(F26.preCommencementLeaseInterest)} cr). When ₹1.65 lakh cr of projects moved to lease on 24-Mar-2026, less interest was capitalised and more lease income booked: Q1FY27 finance cost was ₹6,421 cr vs ₹5,524 cr in Q4FY26, and revenue ₹8,261 cr vs ₹7,336 cr. Both lines rise; the margin between them barely moves. We model the reported cost of funds at ${F.costOfFunds.map(n2).join(' / ')}% (gross cost 6.55% in FY26) and income at ${F.yieldOnAum.map(n2).join(' / ')}% of AUM.` },
    { p: `**Our NIM path: ${F.nim.map(n2).join('% / ')}% for FY27-29E.** Each year about ₹25,000-29,000 cr of 35-40bp MoR leases repay and ₹38,000-46,000 cr of 100-120bp loans are added; retained profit (~₹4,500 cr a year) adds equity-funded assets. That lifts NIM 3-8bp a year, slower than management's "10bp a year on average" because the new loans compete for refinancing and Q1FY27 started at 1.48%. Each 10bp of NIM is ~${n1(bp10)}% of FY28E profit.` },
    { callout: '**What could go wrong:** the MoR leases carry fixed spreads, but the new loans do not. If banks and PFC/REC match IRFC\'s ~8% bids, new-business margins fall below 100bp and the NIM story stalls (our bear case: −5bp). Interest rates matter less than they seem: the cost-plus true-up passes changes in the MoR book\'s funding cost back to the MoR, so only the non-MoR book carries rate risk.' },
  ],
};

module.exports = { diversification, spread, ...require('./IRFC.part3b') };
