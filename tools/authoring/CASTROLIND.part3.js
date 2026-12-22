// Castrol India report, part 3: the bp-Stonepeak deal and the open offer (as of 30-Sep-2026), and competition.
const X = require('./CASTROLIND.ctx');
const { C, D, n0, n1, n2, price, OO, OM, offerAt, accept, tenderAll, V, ASOF_TXT } = X;
const OC = C.ownershipChange, o30 = offerAt('2026-09-30'), oDec = offerAt('2026-12-30'), oDecG = offerAt('2026-12-30', false), oMar = offerAt('2027-03-31');

const deal = {
  id: 'deal', nav: 'The bp-Stonepeak deal & open offer', kicker: 'Ownership change', title: `The bp-Stonepeak deal: a mandatory open offer for 26% at ₹194.04 plus 10% a year, worth ~₹${n0(o30)} at 30-Sep and ~₹${n0(oDec)} by year-end; a floor for half your shares, for a few months`,
  blocks: [
    { p: `**What happened.** ${OC.review}. ${OC.structure}` },
    { p: `**Why minorities get an offer.** The deal is an indirect acquisition of control of Castrol India under SEBI's takeover rules (Regulations 3(1), 4 and 5(1)). On 24-Dec-2025 Motion JVCo and its partners (Stonepeak funds and CPP Investments) announced an open offer for up to ${(OO.shares / 1e7).toFixed(2)} crore shares (${OO.pctEquity}% of the company) at **₹${n2(OO.initialPrice)}** a share, the price set by the regulations from Castrol India's own trading history, a ~2.3% premium to the previous close of ₹189.6. Because Castrol India is not a "predominant" part of the global deal, the detailed offer comes only after the global deal completes, and the price rises by **10% a year** from 23-Dec-2025 until then (Regulation 8(12)). There is no minimum acceptance, and if the global deal does not complete there is no offer. The acquirer could own up to 77% afterwards and would then have to bring public holding back to 25%.` },
    { exhibit: { type: 'table', title: `The offer arithmetic (GAM, on the PA formula; nothing beyond the PA was published by ${ASOF_TXT})`, head: ['If the detailed public statement is dated', 'Days since 23-Dec-2025', 'Price before dividends (₹)', 'Less dividends since the PA (₹11.50)', 'vs 30-Sep close'], rows: [
      ['30-Sep-2026 (illustration)', OM.days, n2(offerAt('2026-09-30', false)), n2(o30), `${((o30 / price - 1) * 100).toFixed(1)}%`],
      ['30-Dec-2026 (bp: completion by end-2026)', OM.valueIfDpsEndDec.days, n2(oDecG), n2(oDec), `${((oDec / price - 1) * 100).toFixed(1)}%`],
      ['31-Mar-2027 (if approvals slip)', 463, n2(offerAt('2027-03-31', false)), n2(oMar), `${((oMar / price - 1) * 100).toFixed(1)}%`],
    ], source: 'PA dated 24-Dec-2025 (UBS Securities India); dividends: final CY25 ₹5.25, interim CY26 ₹6.25. Whether dividends are deducted (SAST Reg. 8(9)) is settled only in the detailed statement; we show both.' } },
    { p: `**What it means for a minority holder at ₹${n0(price)}.** The stock already trades at the offer value (₹${n0(price)} vs ~₹${n0(o30)}-${n0(offerAt('2026-09-30', false))} at 30-Sep, depending on the dividend deduction), so the offer carries no premium. It is a floor, but only a partial and temporary one: 26% of the company is bought against 49% held by the public, so if everyone tenders only ~${Math.round(accept * 100)}% of each holding is accepted and the rest stays listed under the new owner. For a holder who tenders everything, the blended value is ~${Math.round(accept * 100)}% × ₹${n0(oDec)} + ${Math.round((1 - accept) * 100)}% × the post-offer price; on our 12-month target of ₹${n0(V.tp)} that is ~₹${n0(tenderAll(V.tp))}. After the tender closes (expected early 2027 if the deal completes at end-2026) the floor is gone. Our target is set on fundamentals at Sep-2027, after the offer.` },
    { exhibit: { type: 'table', title: 'What changes under Stonepeak, and what does not (our view)', head: ['Question', 'What we know at 30-Sep-2026', 'Our view'], wide: [1, 2], rows: [
      ['Control', 'Stonepeak 65% / bp 35% of Motion JVCo; Castrol Ltd (UK) remains the 51% promoter', 'An infrastructure investor with a 5-10 year horizon; bp can sell its 35% after two years'],
      ['Royalty (2.3% of revenue)', 'Paid to Castrol Ltd (UK); no change announced', 'A new owner funding a US$10 bn deal may look to raise brand and service fees; capped by SEBI\'s 5% related-party threshold without a minority vote'],
      ['Dividend', 'Company: ~5% yield, 80-90% payout; CY26 interim raised to ₹6.25', 'High payouts suit a leveraged parent; we keep 90%'],
      ['Management and strategy', 'Company: review "does not alter day-to-day operations"; Basuray MD from 1-Jun-2026', 'Three MDs in 20 months; strategy will be set by the new owner\'s nominees'],
      ['Delisting', 'The PA is an open offer, not a delisting offer', 'The offer cannot take the acquirer above 77%; delisting would need a separate offer'],
    ], source: 'PA; bp press release (24-Dec-2025); AR CY25 MD&A; Q2CY26 call (5-Aug-2026); GAM' } },
    { callout: `**Bottom line:** the open offer explains why the stock held ₹175-200 through a difficult 2026 and why it trades at today's price: it is the offer value accruing at 10% a year. It is not a reason to pay more. On ${ASOF_TXT} the deal had not completed: the PA conditions it on antitrust approvals in 23 jurisdictions (CCI, European Commission, UK CMA, US FTC/DoJ, China SAMR and others), and on 5-Aug-2026 the company gave no timeline.` },
  ],
};

const competition = {
  id: 'competition', nav: 'Market share & competition', kicker: 'Competition', title: 'Competition: #1 in urban retail and cars, but the oil companies own the volume and Gulf Oil is growing 2-3x faster',
  blocks: [
    { p: `${D.competitionNote} The structure has three layers. The state oil companies (IOC's Servo, HPCL, BPCL's MAK) sell the most litres, mostly in bulk, industrial, OEM and commercial-vehicle oils, at lower prices, from their own base oil. The multinationals (Castrol, Shell, Mobil, Valvoline, Total) dominate the branded retail aftermarket for cars and bikes. Indian private brands (Gulf Oil, Veedol, Servo's rivals in rural markets) compete on price and two-wheeler oils. Castrol's edge is the mechanic: 700,000 in its loyalty programme, 50,000 workshops and 850 branded service outlets.` },
    { exhibit: { type: 'table', title: 'Who Castrol competes with', head: ['Competitor', 'Type', 'Position', 'vs Castrol'], wide: [2, 3], rows: D.competition.map(c => [c.name, c.type, c.position, c.vsCastrol]), source: 'Company calls and decks; Gulf Oil Lubricants Q1FY27 results (Aug-2026); GAM' } },
    { pair: [
      { type: 'hbar', title: 'Latest quarter revenue growth: Castrol +25% vs Gulf Oil +33%', unit: 'YoY revenue growth, Apr-Jun 2026 (%)', x: ['Castrol India (Q2CY26)', 'Gulf Oil Lubricants (Q1FY27)'], series: [{ name: 'Revenue growth', values: [25, 33], fmt: 'pct0' }], labels: 'all', source: 'Company results' },
      { type: 'hbar', title: 'EBITDA margin: Castrol 21-26% vs Gulf Oil 12-14%', unit: 'EBITDA margin, Apr-Jun 2026 (%)', x: ['Castrol India', 'Gulf Oil Lubricants'], series: [{ name: 'EBITDA margin', values: [26.4, 12.9], fmt: 'pct' }], labels: 'all', source: 'Company results (Gulf: ₹170 cr on ₹1,320 cr)' },
    ] },
    { callout: '**Our read:** Castrol\'s premium is the brand and the mechanic network, and it is gaining share where it matters most (cars, rural bikes). But it is not the price-setter for the whole market: the oil companies make their own base oil and price for volume, and Gulf has been growing volume at 2-3x the market with half Castrol\'s margin. Castrol\'s 1.5-2x-market guidance assumes it keeps its premium through a price-rise year; the risk is that volume growth slows below 5% as customers trade down.' },
  ],
};

module.exports = { deal, competition };
