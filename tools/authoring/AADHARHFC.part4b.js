// Aadhar Housing Finance report, part 4b: the Blackstone ownership question (2025-26 inter-fund transfer, AXDI stake,
// supply overhang) and the competitive advantage scorecard. Q1FY27/guidance and earnings quality are in part4c.
const X = require('./AADHARHFC.ctx');
const { D, n0, n1, pc, price, shares, AXDI_SH, AXDI_PCT, PROMO_SH } = X;
const adtvCr = 30.9; // Emkay Q1FY27 note (1-Aug-2026): 3-month ADTV ₹308.9 mn
const axdiCr = AXDI_SH * price, promoCr = PROMO_SH * price;

const blackstone = {
  id: 'blackstone', nav: 'Blackstone and the float', kicker: 'The central question', title: 'Blackstone sold Aadhar to itself at ₹425; a 10% financial investor came in at the same price',
  blocks: [
    { p: `Private-equity owners sell eventually, and the market has priced Aadhar with that in mind since listing. What happened in 2025-26 was not the expected sell-down. On 25-Jul-2025 BCP Topco VII (owned by Blackstone Capital Partners VII and Blackstone\'s first Asia fund, whose terms the filing says expire in 2027 and 2028) agreed to sell up to 64.14% of Aadhar to BCP Asia II Holdco VII, owned by two younger Blackstone funds (BCP IX and BCP Asia II), at up to ₹425 a share. Because the buyer is a different fund, the deal triggered a mandatory open offer to public shareholders at ₹469.97 (₹472.68 with interest). The stock traded above the offer price for most of the time between the announcement and the tendering period (weekly closes ₹466-540), and only 7.37 lakh shares (0.17%) were tendered. Separately, AXDI LDII SPV 1, an Abu Dhabi Global Market vehicle described as a financial investor, agreed to buy 4.41 cr shares (~10%) from the old fund at ₹425. Both transfers completed on 26-Feb-2026.` },
    { exhibit: { type: 'table', title: 'Who holds what after the transfer', head: ['Holder', 'Shares (cr)', '% of shares (Jun-2026)', `Value at ₹${n0(price)} (₹ cr)`, 'Bought at'], rows: [
      ['BCP Asia II Holdco VII (Blackstone; promoter)', n1(PROMO_SH), `${D.ownership.promoter}%`, n0(promoCr), '₹425 (64.14%) and ₹472.68 (0.17%, open offer)'],
      ['AXDI LDII SPV 1 (Abu Dhabi; public category)', n1(AXDI_SH), `~${n1(AXDI_PCT)}%`, n0(axdiCr), '₹425'],
      ['Domestic institutions', '', `${D.ownership.dii}%`, '', 'Market'],
      ['Foreign institutions', '', `${D.ownership.fii}%`, '', 'Market'],
      ['Other public (retail etc.)', '', `${n1(D.ownership.public - AXDI_PCT)}%`, '', 'IPO at ₹315 and market'],
    ], source: 'SEBI open-offer public announcement (25-Jul-2025) and post-offer advertisement (Feb-2026); Whalesbook (27-Feb-2026); BSE shareholding pattern Jun-2026 (Screener); GAM Research. AXDI % on Jun-26 shares in issue, our calculation, assuming no sale since Feb-2026.' } },
    { p: `**What it means.** (1) The clock is reset: the controlling stake now sits in funds raised years after the 2019 purchase, so a forced exit by 2027-28 is off the table. (2) There is no minimum-public-shareholding problem: the promoter is at ${D.ownership.promoter}%, below the 75% ceiling, and the float rose from ~25% to ~35%. (3) Supply is still there, just later: AXDI\'s ~₹${n0(axdiCr)} cr stake is ~${Math.round(axdiCr / adtvCr)} days of average trading (3-month average ~₹${n1(adtvCr)} cr a day, Emkay), and it was bought as a financial investment. (4) Two well-informed buyers paid ₹425 in a negotiated deal agreed in Jul-2025, close to today\'s ₹${n0(price)}. That is a reference price, not a floor. We found no disclosure of any promoter or AXDI sale between the Feb-2026 completion and 30-Sep-2026; the dip in the promoter share from 64.90% (Mar-26) to 64.66% (Jun-26) matches the ESOP allotments that raised the share count from 43.57 cr to ${n1(shares)} cr (our reading of the filings, not a disclosed sale).` },
    { callout: `**Our view:** the overhang is smaller than it looked a year ago. In our reading, moving the stake into younger funds signals that Blackstone intends to hold for another fund cycle, and the extra 10% float may help index inclusion and liquidity. The risk is AXDI: a financial investor with no board seat that we know of and a ₹425 entry price could sell in blocks. We do not haircut the multiple for this; we flag it as a catalyst in both directions.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a process edge that earns above the cost of capital, but no lock-in',
  blocks: [
    { p: 'A lender\'s moat shows up as returns that stay above its cost of capital. Aadhar\'s ROE has been 15-18% since FY22 against our 13.1% cost of equity, on a capital base far above what it needs; its ROA (4%+) is well above prime mortgage lenders\'. So it has an edge. We test where it comes from and how durable it is.' },
    { verdicts: [
      ['Underwriting informal incomes', 'Advantage', 'Field assessment of cash incomes; gross NPA 1.0-1.4% and ~25bp losses on a book 63% EWS/LIG.', 'Durable as long as discipline holds; replicable by well-run peers.'],
      ['Branch network in small towns', 'Advantage', '628 branches in 555 districts; low-cost micro and deep-impact outlets break even in 9-15 months.', 'Scale lowers cost per loan; competitors are building the same.'],
      ['Funding', 'Neutral', 'AA+ (CARE), 43 lenders, cost of borrowing ~7.7%.', 'Adequate; no cost edge over AAA-rated or deposit-funded rivals.'],
      ['Pricing power', 'Disadvantage', 'Urban yields 11.5-12% vs 14-14.8% in emerging markets; PLR cut 15bp in Feb-26.', 'Spread held by mix, not by price-setting.'],
      ['Customer lock-in', 'Disadvantage', 'Balance-transfer outflow ~5-6% a year; customers refinance once they have a track record.', 'The best borrowers graduate to cheaper lenders.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Company presentations and calls (May-Jul 2026); ICICI Direct (6-May-2026); GAM Research' },
    { callout: '**Honest verdict:** a narrow, process-based moat. Aadhar earns above its cost of capital because it does slow, local underwriting well, and banks do not want to. That edge is real but not exclusive: four listed peers and several unlisted ones do the same work. It justifies a premium to book, not a premium that assumes returns will rise.' },
  ],
};

module.exports = { blackstone, moat, ...require('./AADHARHFC.part4c') };
