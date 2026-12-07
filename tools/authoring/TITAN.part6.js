// Titan report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./TITAN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, AJ, n0, n1, pc, price, MULT, HA, rating, buyBelow, sellAbove, medTp, epsSep, sectorDr, seg, Q1, DM, D } = X;
const r10 = v => Math.round(v / 10) * 10;
const tax = 1 - AJ.taxRate[1] / 100;
const epsPerPp = seg('jwlIn').rev[1] * 0.01 * tax / F.shares; // 1 point of India jewellery EBIT margin, FY28E
const epsPerGrowth = seg('jwlIn').rev[1] / (1 + AJ.segments[0].growth[1] / 100) * 0.05 * AJ.segments[0].marginPct[1] / 100 * tax / F.shares; // 5 points of FY28E growth

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a very good business priced for a gold boom that has to continue; ${rating}`,
  blocks: [
    { p: `**What you buy:** India's leading organised jeweller, about 8.5% of a fragmented market, gaining share every year, run to Tata standards, with a watch business in good form. **What you pay:** ₹${n0(price)}, or ${n1(X.fwdNow)}x our FY28E EPS and ${n1(X.sepNow)}x Sep-28E EPS, after a year in which profit rose 52% largely because gold did. **What we think it is worth:** ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}}, {{dcf.upside|chg}} from the price. ${ruleText} That makes it a **${rating}**. We would turn to HOLD below about ₹${n0(sellAbove)} and to BUY below about ₹${n0(buyBelow)}.` },
    { p: `We know this is far from the street (median target ₹${n0(medTp)}). The gap is not about the business. It is the multiple: brokers apply 60-70x, roughly Titan's own long-run average, to FY28E earnings. Our rule starts from the same history (${n1(HA.med)}x) but then asks what the market is paying for comparable companies today, and listed jewellery and retail peers trade ${Math.abs(sectorDr).toFixed(1)}% below their five-year medians. Titan itself has de-rated only ${Math.abs(Math.round(X.derate.TITAN))}%. We apply the rule the same way to every stock and accept the result.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Buyer growth in double digits once gold is flat', 'Medium', 'Q3 and Q4FY27 jewellery growth against the +42% / +50% base; we assume about +5%'],
      ['Jewellery EBIT margin above 11.5% without one-offs', 'Low', `Studded share above 27%; each 1 point of India margin adds ₹${n1(epsPerPp)} to FY28E EPS (${pc(epsPerPp / F.eps[1] * 100)})`],
      ['Peers re-rate', 'Medium', 'Our multiple moves one-for-one with the sector factor: at no de-rating it is ' + MULT.bull + 'x'],
      ['Damas turns profitable quickly', 'Medium', 'End of the Gulf conflict; Damas EBIT (−₹67 cr in Q1FY27)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A fall in the gold price', 'Medium', 'Buyers wait (management saw this in late July); the customs-duty gain reverses if the duty is cut; ticket size falls year on year'],
      ['More government action on gold', 'Medium', 'Duty already 6% to 15%; two prime-ministerial appeals; import licence delays were flagged in May-2026'],
      ['Competition and discounting', 'High', `"Not easing"; 5 points less growth in FY28E costs ₹${n1(epsPerGrowth)} of EPS`],
      ['Lab-grown diamonds', 'Low-Medium', 'Would hit the studded category, where the margin is best; stable for now'],
      ['Damas and the ₹1,668 cr put', 'Medium', 'Losses continue; purchase accounting still provisional'],
      ['Our call is wrong on the multiple', 'Medium', `Three-quarters of the time since 2021 Titan has traded above ${n1(HA.p25)}x forward earnings; if the market keeps paying ~60x, the stock is worth our bull case`],
    ], source: 'GAM Research' } },
    { bullets: [
      `**How we would act.** For a holder with a long horizon this remains one of India's best consumer franchises, and nothing in this report says the business is in trouble. For new money at ₹${n0(price)}, the rule says wait: the sector has de-rated and Titan has not caught down.`,
      `**What would change the rating.** A price near ₹${n0(sellAbove)} (HOLD) or ₹${n0(buyBelow)} (BUY); or retail and jewellery peers re-rating towards their five-year medians; or clear evidence in Q3-Q4FY27 that growth holds in the mid-teens without help from gold.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Buyer growth, Q1FY27', v: `+${Q1.tmz.buyerGrowthPct}%`, d: `ticket size +${Q1.tmz.ticketGrowthPct}%; revenue +${Q1.tmz.growthPct}%` },
      { k: 'Jewellery EBIT margin', v: `${Q1.tmz.normalisedMarginPct}%`, d: 'Q1FY27 before one-time gains; 14.2% reported' },
      { k: 'Peers vs five-year P/E median', v: `${X.pc1(sectorDr)}`, d: `Titan ${pc(X.derate.TITAN)}` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `own median since 2021: ${n1(HA.med)}x; ours ${MULT.base}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Data gaps and conflicts in our research file', head: ['Gap or conflict'], wide: [0], rows: [...D.gaps, ...D.conflicts].map(g => [g]), source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Gold on loan (gold metal loan)', 'Gold borrowed from a bank and repaid in gold or at a price fixed later; cheap funding for stock that also hedges the gold price'],
      ['Bullion and digi-gold sales', 'Sale of gold bars (often surplus exchange gold) and digital gold at market price; no margin'],
      ['Studded jewellery', 'Jewellery set with diamonds; earns a higher margin than plain gold. From Q1FY27 Titan counts coloured stones with gold, not studded'],
      ['Exchange', 'A customer trades in old gold jewellery for new; Titan pays for the gold content less a deduction'],
      ['Buyer growth / ticket size', 'Growth in the number of customers billed / the average bill. Revenue growth is roughly the two together'],
      ['Same-store (like-for-like) growth', 'Sales growth in stores open for more than a year'],
      ['EBIT (company basis)', 'Profit before finance cost and tax, after depreciation and including other income; the measure Titan reports by segment'],
      ['EBITDA', 'Profit before interest, tax, depreciation and other income (Screener basis)'],
      ['Customs-duty inventory gain', 'When the import duty on gold rises, stock bought at the old duty is sold at the new, higher price: a one-time gain (and a loss when the duty is cut, as in Jul-2024)'],
      ['Mark-to-market (MTM)', 'Valuing stock or hedges at the current market price; gains and losses here reverse when the stock is sold'],
      ['Put option (Damas)', 'The seller\'s right to make Titan buy the remaining 33% on 31-Dec-2029; booked as a liability today'],
      ['Forward P/E', 'Share price divided by next full year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector de-rating', 'How far peers\' P/E multiples sit below their own five-year medians'],
      ['Adhik Maas', 'An extra month in the Hindu calendar, considered inauspicious for weddings and big purchases in parts of India'],
      ['TEAL', 'Titan Engineering & Automation Ltd, a wholly owned subsidiary'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': 'Covid lockdowns closed stores in Q1FY21.',
  'sales@FY22': 'Post-Covid recovery and wedding demand.',
  'sales@FY23': 'Strong jewellery growth and store additions.',
  'sales@FY26': 'Gold price surge lifted ticket sizes; bullion sales of ₹12,058 cr (₹3,603 cr in FY25); Damas from January 2026.',
  'sales@FY27E': 'Income excluding bullion +21%; bullion sales assumed to fall to ~₹3,500 cr, so reported revenue grows less.',
  'pat@FY21': 'Covid year.',
  'pat@FY22': 'Recovery from the Covid year.',
  'pat@FY23': 'Operating leverage on 41% revenue growth.',
  'pat@FY25': 'Customs duty on gold cut in Jul-2024 (inventory loss), higher finance cost.',
  'pat@FY26': 'Income +33% with costs growing slower; includes a ₹101 cr labour-code charge.',
  'ebitdaMargin@FY21': 'Covid year; fixed costs on lower sales.',
  'ebitdaMargin@FY22': 'Recovery.',
  'ebitdaMargin@FY27E': 'Includes the ₹407 cr customs-duty gain of Q1FY27; lower bullion sales also lift the ratio.',
  'interest@FY24': 'Borrowings rose from ₹9,367 cr to ₹15,528 cr in the year of the CaratLane minority buy-out.',
};

module.exports = { risks, glossary, statementNotes };
