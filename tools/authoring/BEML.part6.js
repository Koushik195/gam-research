// BEML report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./BEML.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, A, n0, n1, price, OWN, OWNB, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, mv, medTp, stEps28 } = X;
const peMult = MULT.base, obEnd = C.orderBook.history.at(-1)[1];
const epsPerPt = F.sales[1] * 0.01 * (1 - 0.26) / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a franchise worth owning at the right price, and this is roughly that price on our numbers',
  blocks: [
    { callout: `**What you are buying:** India's incumbent metro-car and high-mobility-vehicle maker and Coal India's main domestic dump-truck supplier; a record ₹${n0(obEnd)} cr order book (3.7x revenue, two-thirds rail); options on high-speed trains, AMCA and exports; a 30% PSU payout. Also a working-capital-heavy, fixed-price business whose best margin was 12.6%, with net debt that rises as it grows.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS. On the house method the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}. The street's median target ₹${n0(medTp)} needs FY28E EPS of ~₹${n0(stEps28)} (14-15% margins) and 27-40x on it.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `Share price (₹${n0(price)} on 30-Sep-2026; 52-week range ₹${n0(X.M.price.low52)}-${n0(X.M.price.high52)})`],
      ['EBITDA margin above 13% for a full year on Screener\'s basis', 'Medium', 'H1 and 9M FY27 margins; onerous-contract provisions'],
      ['Working capital falls 20% as guided', 'Low-Medium', 'Receivable and inventory days at Sep-2026 and Mar-2027'],
      ['Large metro / HSR awards (FY27 target ₹20,000 cr)', 'Medium', 'Six metro tenders, 16 HSR trainsets, export bids'],
      ['Strategic sale restarted', 'Low', 'DIPAM financial-bid stage'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another fixed-price contract turns onerous', 'Medium', 'FY26 cost ₹257 cr+ (~₹23 of EPS after tax)'],
      ['Mining orders stay weak (Coal India capex, monsoon)', 'Medium', 'Mining is ~41% of revenue and turns fastest to cash'],
      [`Margin stays near FY24's 11%`, 'Medium', `Every 1 point of FY28E margin is ~₹${n1(epsPerPt)} of EPS (~₹${n0(epsPerPt * peMult)} a share at ${peMult}x)`],
      ['Defence and rail PSU de-rating', 'Medium', `On the railway PSU move (${ALT.rail}x) our EPS gives ₹${n0(altTp.rail)}`],
      ['First-of-kind trainsets (HSR, Vande sleeper) slip or cost more', 'Medium', 'Delays, liquidated damages, provisions'],
      ['Working capital rises further', 'Medium', 'More debt; interest already in our model at ~₹{{F.interest.2|num}} cr by FY29E'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers. The post-2024 window gives ₹${n0(altTp.postBreak)} and EPS before the FY26 one-offs ₹${n0(altTp.adjEps)}: both HOLD.`,
      `**Biggest swing factor:** the margin. Our Sep-28E EPS of ₹${n1(epsSep.base)} assumes 12.5-13%; every point of margin is ~₹${n1(epsPerPt)} of EPS, so at the street's ~14.5% it would be ~₹${n1(epsSep.base + 1.75 * epsPerPt)} and the target ~₹${n0(Math.round((epsSep.base + 1.75 * epsPerPt) * peMult / 10) * 10)}. Watch the H1FY27 margin and any new onerous-contract provision.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Jul-2026', v: `₹${n0(obEnd)} cr`, d: '3.7x revenue; ~65% rail & metro' },
      { k: 'Best EBITDA margin since FY15', v: `${n1(A.ebitdaMargin[b - 1])}%`, d: `FY25; FY26 ${n1(A.ebitdaMargin[b])}% after one-offs` },
      { k: 'Receivables + inventory, Mar-2026', v: `₹${n0(A.receivables[b] + A.inventories[b])} cr`, d: `vs revenue ₹${n0(A.sales[b])} cr` },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `forward median (trough out): ${n1(OWN.med)}x; since 2024: ${n1(OWNB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PSU / CPSE / Schedule A', 'Public-sector (government-owned) company; Schedule A is the largest category of central PSUs.'],
      ['HEMM', 'Heavy earth-moving machinery: dump trucks, dozers, excavators, shovels used in mines.'],
      ['HMV, ARV, LAMV', 'High-mobility vehicle (carries missile and rocket systems); armoured recovery vehicle; light armoured multipurpose vehicle.'],
      ['QRSAM, LRSAM, AMCA, LCH', 'Quick-reaction and long-range surface-to-air missile systems; Advanced Medium Combat Aircraft; Light Combat Helicopter.'],
      ['Vande Bharat sleeper, LHB, EMU/MEMU, HSR', 'Overnight semi-high-speed train; Linke-Hofmann-Busch-design coaches; electric multiple units (MEMU: mainline); high-speed rail (280-350 km/h).'],
      ['Onerous contract', 'A contract whose unavoidable costs exceed the revenue; the expected loss is booked at once (Ind AS 37).'],
      ['Liquidated damages (LD)', 'Contractual penalties for late delivery, deducted by the customer.'],
      ['Order book / L1 / AoN / DAC', 'Signed orders not yet billed; lowest bidder; acceptance of necessity by the Defence Acquisition Council.'],
      ['Strategic sale / OFS', 'Sale of a controlling stake to a private buyer; offer for sale of shares through the exchanges.'],
      ['BLAL', 'BEML Land Assets Ltd: the separately listed company that received BEML\'s surplus land in the 2022 demerger.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Trough year', 'House rule: a year whose EPS is a loss or below half the highest of the previous three years (BEML: FY26); dates valued on it are left out of the median.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the 2023-24 re-rating); the house method keeps the full window and shows the post-break window separately.'],
      ['P/E, EV/EBITDA, DCF', `Share price ÷ EPS; enterprise value (market value plus net debt) ÷ EBITDA; discounted cash flow (here at a ${n1(V.ke)}% cost of equity).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY17': '−16%: mining and rail orders gap.',
  'ebitdaMargin@FY20': '2.8%: low revenue on a fixed cost base.',
  'cfo@FY21': '−₹301 cr: receivables up; borrowings ₹743 cr.',
  'sales@FY22': '+22%: metro cars and defence vehicles.',
  'pat@FY24': '+78%: margin 11%, best since at least FY15.',
  'ebitdaMargin@FY25': '12.6%: the peak; mining 54% of revenue.',
  'pat@FY26': '−52%: ₹257 cr+ one-time provisions (onerous metro contracts, LDs, gratuity).',
  'capex@FY26': '₹381 cr: Aditya HSR complex.',
  'opm@Q4FY26': '15%: after ~₹171 cr of one-time provisions.',
  'sales@Q1FY27': '+29%: Rail & Metro +178%.',
  'sales@FY27E': 'GAM: +22%, below "high 20s" guidance.',
  'ebitdaMargin@FY27E': 'GAM: 11.5% vs "at least 13%" guided.',
  'pat@FY29E': 'GAM: interest on working-capital debt rises.',
};

module.exports = { risks, glossary, statementNotes };
if (Math.abs(mv('pe').value - V.tp) > 20) console.warn('BEML pe value vs tp', mv('pe').value, V.tp);
