// Alembic Pharmaceuticals report, part 5: street view and critiques; risks & honest summary (valuation: part5b).
const X = require('./APLLTD.ctx');
const { D, F, V, AS, n0, n1, pc, price, mv, MULT, k, SECTOR, HB, epsSep, epsU, peFy27, peFy28, peSep28, peTtm, rating, ruleText, buyBelow, sellAbove, ST, mosl, bob, dc, withTp, medTp, atOurs, shortDate, SHARES, Q1, FY26, derate, CONS, SENS, val, jun28, BL, build } = X;
const consSep = (CONS.FY28E + CONS.FY28E * epsU[2] / epsU[1]) / 2, consVal = Math.round(MULT.base * consSep / 10) * 10;
const under = val(MULT.bear); // the multiple we would underwrite: 25th percentile x factor, on base EPS
const ours = s => (s === bob ? `${n0(atOurs.bob)} (21x Jun-28E)` : s === mosl ? `${n0(atOurs.mosl)} (17x Sep-28E)` : '–');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three notes after Q1, targets ₹${n0(Math.min(...withTp.map(s => s.tp)))}-${n0(Math.max(...withTp.map(s => s.tp)))}, median ₹${n0(medTp)}; both disclosed methods are P/E at 17-21x`,
  blocks: [
    { p: `Three houses published after Q1FY27 (4-5 Aug-2026) and are the notes standing on 30-Sep-2026: BOBCAPS (Buy, ₹${n0(bob.tp)}, 21x Jun-28E EPS of ₹51.4, "in line with the historic mean"), Motilal Oswal (Neutral, ₹${n0(mosl.tp)}, 17x 12-month-forward EPS: "limited upside") and Deven Choksey (Hold, ₹${n0(dc.tp)}; method not seen). The median target is ₹${n0(medTp)}, ${pc(medTp / price * 100 - 100)} from ₹${n0(price)}. Bloomberg consensus EPS (via BOBCAPS) is ₹${CONS.FY27E} for FY27E and ₹${CONS.FY28E} for FY28E. ICICI Securities' last note (Aug-2025, Buy ₹1,100) is more than a year old and not counted.` },
    { exhibit: { type: 'table', title: 'The street on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'FY27E / FY28E EPS (₹)', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, shortDate(s.date), s.rating, n0(s.tp), s.method ? `${s.method} ${s.multiple} ${s.on}` : 'n.d.', s.eps ? `${n1(s.eps.FY27E)} / ${n1(s.eps.FY28E)}` : '–', ours(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-Sep-26', `**${rating}**`, '**{{dcf.tp|num}}**', `**P/E ${MULT.base}x Sep-28E EPS**`, `**${n1(epsU[0])} / ${n1(epsU[1])}**`, '**{{dcf.tp|num}}**', 'A recovering generics exporter on its own historical multiple; EPS below the street'] },
    ], source: `${D.street.methodCount} Older notes: ${D.street.older.map(o => `${o[0]} ${o[1]} ${o[2]} ₹${n0(o[3])}`).join('; ')}. n.d. = not disclosed` } },
    { p: `**Why our target is above the street when our EPS is below it.** Our Sep-28E EPS (₹${n1(epsSep)}) is ~10-20% below what the brokers' FY28E numbers imply, but the house method applies Alembic's own one-year-forward P/E history (median ${n1(HB.med)}x since Apr-2021, lifted ${SECTOR}% for the pharma sector's re-rating = ${MULT.base}x). Both brokers use lower multiples (17x and 21x), and the market agrees with them today: the stock trades at ${n1(peFy28)}x our FY28E and ${n1(Math.abs(derate.APLLTD))}% below its own five-year median trailing P/E while pharma trades ${SECTOR}% above. On the brokers' multiples and our EPS, the value is ₹${n0(atOurs.mosl)}-${n0(atOurs.bob)}; on our multiple and consensus EPS, ~₹${n0(consVal)}.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Evidence', 'Where we address it'], wide: [1], rows: D.critiques, source: 'Broker notes, earnings calls and filings to 30-Sep-2026; GAM' } },
  ],
};

const mPp = (F.sales[1] + F.sales[2]) / 2 / 100 * (1 - AS.taxRate[1] / 100) / SHARES; // Sep-28E EPS per 1pp of margin
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: the rule says BUY; the value we would underwrite is lower, and still above the price',
  blocks: [
    { callout: `**What you are buying:** a ₹7,300 cr generics company with four engines (India brands, US, ex-US, API), US-facing plants that are finally filling, a US exclusivity that lifts FY27, a strong animal-health franchise and net debt of ~1x EBITDA. **What you are not buying:** a moat (ROCE ~13%), a fast-growing Indian human-health business, or a margin that has delivered on its promises; FY27's growth leans on an exclusivity that ends in Nov-2026.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS, ${n1(peFy27)}x our FY27E, ${n1(peFy28)}x FY28E and ${n1(peSep28)}x Sep-28E, against a ${n1(HB.med)}x median one-year-forward P/E since Apr-2021. The house method (${MULT.base}x Sep-28E EPS) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), above every broker. **The value we would underwrite is lower:** the history was set while EPS was depressed and the market was paying for a recovery; now that some of it has arrived, it pays less (17-21x at the brokers, ${n1(peFy28)}x our FY28E today). At ${MULT.bear}x (the 25th percentile of the stock's own history, lifted by the sector factor) our EPS gives ~₹${n0(under)} (${pc((under / price - 1) * 100)}); at the stock's own five-year move (${SENS.own}x), ₹${n0(val(SENS.own))}. The DCF (₹${n0(mv('dcf').value)}) is lower still. The upside depends on EPS delivery more than on the multiple.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['US holds the ex-Bosutinib run-rate (~US$75 mn a quarter) into FY28', 'Medium', 'Quarterly US sales; launch count; erosion commentary'],
      ['Pivya and the in-licensed products break even by Q4FY27', 'Medium', 'Margin trajectory; management metrics'],
      ['India human health back to 8%+ growth under the new sales head', 'Low-medium', 'Quarterly India growth ex animal health'],
      ['Margin toward 18-20% as plants fill', 'Low-medium', 'Screener EBITDA margin; gross margin back above 72%'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Bosutinib competition earlier or sharper; base price erosion', 'Medium', `US −5% instead of +${BL.growth.us[1]}% in FY28 ≈ −₹${n1(0.10 * build.us[0] * F.ebitdaMargin[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of FY28E EPS at our margin; bear case {{scen.bear.tp|inr}}`],
      ['Pivya fails to scale; milestones paid anyway', 'Medium', 'Margin drag persists; impairment risk on ₹237 cr of intangibles'],
      ['Margin stays at 15-16%', 'Medium', `Each 1pp of EBITDA margin ≈ ₹${n1(mPp)} of Sep-28E EPS (₹${n0(mPp * MULT.base)} a share)`],
      ['FDA observations at a US-facing plant', 'Low-medium', 'Approvals and launches delayed'],
      ['API price pressure from China', 'Medium', 'API 16% of sales'],
      ['Working capital and debt keep rising', 'Low-medium', 'Interest cost; lower payouts'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**BUY below ~₹${n0(buyBelow)}**; HOLD up to ~₹${n0(sellAbove)}; SELL above it, on today's numbers. The rating has a wide margin: even ${MULT.bear}x on our EPS (~₹${n0(under)}) is ${pc((under / price - 1) * 100)}, near the BUY line.`,
      `**Biggest swing factors:** the multiple and US delivery. Each 1x on the P/E is ~₹${n0(epsSep)} a share; each 1pp of FY28-29E margin ~₹${n1(mPp)} of EPS.`,
      `**Honest caveat:** we publish the house rule's ${MULT.base}x, but would underwrite ~₹${n0(under)}. If FY28 EPS looks like ours rather than the street's, the market is unlikely to pay ${MULT.base}x for it.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: '+26%', d: 'US +49%, API +33%' },
      { k: 'India growth, Q1FY27', v: '+7%', d: 'Human health ~+3%' },
      { k: 'EBITDA margin', v: `${Q1.ebitdaMarginPct}%`, d: `Q1FY27; FY26 ${n1(X.A.ebitdaMargin[X.b])}%` },
      { k: 'Forward P/E', v: `${n1(peFy28)}x`, d: `FY28E; median since Apr-2021 ${n1(HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { street, risks, under, consVal };
