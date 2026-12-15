// Eris Lifesciences report, part 5: street view and critiques; risks & honest summary (valuation is in ERIS.part5b.js).
const X = require('./ERIS.val');
const { D, F, V, SC, AS, n0, n1, price, MULT, HB, ownersSep, ownersEps, epsCagr, peFy27, peFy28, peSep28, peTtm, peTtmBase, rating, ruleText, buyBelow, sellAbove, ST, plb, bob, mosl, medTp, atOurs, shortDate, SHARES, Q1, derate, CONS, SENS, val, SECTOR, sensRating, lineEbitda, build } = X;
const r10 = v => n0(Math.round(v / 10) * 10);
const ours = s => (s === mosl ? `${r10(atOurs.mosl)} (25x FY28E)` : s === plb ? `${r10(atOurs.pl)} (17x FY28E EBITDA)` : s === bob ? `${r10(atOurs.bob)} (28x Jun-28E)` : '–');
const consSep = (CONS.FY28E + CONS.FY28E * ownersEps[2] / ownersEps[1]) / 2;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: targets ₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))} set in July at 25-28x forward EPS; the stock has fallen 16% since`,
  blocks: [
    { p: `Three houses published after Q1FY27 (29-30 Jul-2026). PL (Buy, ₹${n0(plb.tp)}, cut from ₹${n0(plb.prevTp)}) uses 17x FY28E EV/EBITDA; BOBCAPS (Buy, ₹${n0(bob.tp)}) 28x Jun-28E EPS "due to high industry margins"; Motilal Oswal (Neutral, ₹${n0(mosl.tp)}) 25x 12-month-forward EPS. ${D.street.methodCount} When they wrote, the stock was ~₹1,425; by 30-Sep it was ₹${n0(price)}. We found no company announcement explaining the fall, so we treat the notes as still standing. Our FY27-28E EPS (₹${n1(ownersEps[0])} / ${n1(ownersEps[1])}) is within 1-2% of PL's and BOBCAPS's (₹43.8 / 57.4-57.7) and ~${Math.round((1 - ownersEps[1] / CONS.FY28E) * 100)}% below consensus FY28E (₹${CONS.FY28E}).` },
    { exhibit: { type: 'table', title: 'The street on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'FY27E / FY28E EPS (₹)', 'Its method on our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, shortDate(s.date), s.rating, n0(s.tp), `${s.method} ${s.multiple} ${s.on}`, s.eps ? `${n1(s.eps.FY27E)} / ${n1(s.eps.FY28E)}` : 'n.d.', ours(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-Sep-26', `**${rating}**`, '**{{dcf.tp|num}}**', `**P/E ${MULT.base}x Sep-28E EPS**`, `**${n1(ownersEps[0])} / ${n1(ownersEps[1])}**`, '**{{dcf.tp|num}}**', 'Deleveraging lifts EPS ~26% a year; the stock trades below its own history while pharma trades above'] },
    ], source: `PL: plindia.com (30-Jul-2026); BOBCAPS: barodaetrade.com (30-Jul-2026); Motilal Oswal: secondary summary (investmentguruindia.com, 30-Jul-2026; Trendlyne lists ₹1,435 on 29-Jul; the summary body says ₹1,450). Superseded: PL ₹1,750 (21-May-26), BOBCAPS ₹1,756 and MOSL ₹1,520 (Feb-26). n.d. = not disclosed in the public summary` } },
    { p: `**Why we are above the street.** Not the earnings: the gap is the multiple and the date it is applied to. We apply ${MULT.base}x (Eris's own ${n1(HB.med)}x median since Apr-2021, lifted ${SECTOR}% for the sector's re-rating) to Sep-28E EPS of ₹${n1(ownersSep)}, the earnings a buyer will look at a year from now. The brokers use 25-28x on EPS 6-9 months nearer. On our numbers, their methods give ₹${r10(atOurs.mosl)} (MOSL), ₹${r10(atOurs.pl)} (PL) and ₹${r10(atOurs.bob)} (BOBCAPS): ${Math.round((atOurs.mosl / price - 1) * 100)}-${Math.round((atOurs.bob / price - 1) * 100)}% above today's price, which is HOLD to BUY on our rule. Our multiple on consensus EPS would give ₹${r10(MULT.base * consSep)}.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Where we address it'], wide: [0], rows: D.critiques.map((c, i) => [c, ['DBF growth faded to 12-13.5% (Domestic brands)', 'ROE rises to ~18% by FY29E, not 23-25% ROCE (Capital allocation)', 'DBF margin modelled below guidance (Domestic brands)', 'International modelled below guidance (Swiss Parenterals)'][i] || '–']), source: 'Broker notes, earnings calls and filings to 30-Sep-2026; GAM' } },
  ],
};

const mPp = (F.sales[1] + F.sales[2]) / 2 / 100 * (1 - AS.taxRate[1] / 100) / SHARES; // Sep-28E EPS per 1pp of margin
const intlLoss = (build.intl[1] - build.intl[0]) * X.LM.intl[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES; // FY28E International growth lost, per share after tax
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good franchise whose earnings are about to show the benefit of deleveraging, at a price that assumes they will not',
  blocks: [
    { callout: `**What you are buying:** an Indian specialist-prescription franchise with a 37% DBF margin, a growing biologics position (insulin share 16%, ~21% of semaglutide prescriptions), net debt falling from 2.0x EBITDA, and EPS that we expect to grow ${Math.round(epsCagr)}% a year to FY29E, a fifth of it from lower interest. Plus a troubled injectables arm (11% of revenue) that was expensive and partly bought from related parties.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtmBase)}x trailing EPS before one-offs (${n1(peTtm)}x reported), ${n1(peFy27)}x our FY27E, ${n1(peFy28)}x FY28E and ${n1(peSep28)}x Sep-28E, against a ${n1(HB.med)}x median forward P/E since Apr-2021. Eris's own trailing P/E is ${Math.abs(Math.round(derate.ERIS))}% below its five-year median while the nine pharma peers are ${SECTOR}% above theirs.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['DBF growth falls back to the market (~10-11%) as OAD and cardiac keep losing share', 'Medium', `Our bear case: revenue growth −2.5pp and margin −1.5pp a year; target {{scen.bear.tp|inr}}`],
      ['Gross margin stays at Q1FY27 levels (Bhopal ramp-up slips; biologics mix)', 'Medium', `Each 1pp of FY28-29E EBITDA margin ≈ ₹${n1(mPp)} of Sep-28E EPS (₹${n0(mPp * MULT.base)} a share)`],
      ['Swiss Parenterals fails EU re-inspection; goodwill (₹532 cr) impaired', 'Low-medium', `No EU recovery: International flat in FY28-29E ≈ −₹${n1(intlLoss)} of FY28E EPS; an impairment would be non-cash`],
      ['Semaglutide price war (management expects 5-6 players to take most of the market)', 'Medium-high', `Small today (₹${X.C.profile.sema.q1SalesCr} cr a quarter); limits upside rather than base`],
      ['A new acquisition once leverage falls', 'Medium', 'History suggests it; debt and amortisation would rise again'],
      ['NLEM price cuts or DPCO action', 'Low', `17% of revenue is NLEM; ₹${X.FY26.contingent.dpco} cr DPCO contingent`],
      ['Working capital stays high (receivables 79 days in FY26)', 'Medium', 'Slower deleveraging, higher interest'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**BUY below ~₹${n0(buyBelow)}** (upside to our target ≥15%); HOLD between that and ~₹${n0(sellAbove)}; SELL above it, on today's numbers.`,
      `**The rating holds under every alternative we tested** (next section): the lowest, Eris's own de-rating applied to its median (${SENS.own}x), gives ₹${n0(val(SENS.own))} (${sensRating(SENS.own)}); the MOSL method on our EPS gives ₹${r10(atOurs.mosl)} (${X.ratingFor((atOurs.mosl / price - 1) * 100)}).`,
      `**Biggest swing factor:** the multiple. Each 1x on the P/E is ~₹${n0(ownersSep)} a share. Even at the 25th-percentile multiple (bear case) the target is {{scen.bear.tp|inr}}.`,
      `**Honest caveat:** our target is ${Math.round((V.tp / Math.max(...ST.map(s => s.tp)) - 1) * 100)}% above the highest street target, and the stock fell 16% after the notes were written without an announcement we could find. Someone may know something we do not; we would revisit if a reason emerges. The base rests on the house rule (own median × sector factor), not on a view that the market is wrong about the business.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'DBF growth, Q1FY27', v: `+${Q1.dbfGrowthPct}%`, d: 'Covered market ~11%' },
      { k: 'Net debt / EBITDA', v: '2.0x', d: `Mar-26; GAM ${n1(X.lev[2])}x by Mar-28` },
      { k: 'EPS CAGR FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'To shareholders, before one-offs' },
      { k: 'Forward P/E', v: `${n1(peFy28)}x`, d: `FY28E; median since Apr-2021 ${n1(HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { street, risks };
