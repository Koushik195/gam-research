// VEDL report, part 5: the street and the valuation (holding-company sum of the parts; cross-checks in part 5b).
const X = require('./VEDL.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, shares, mcap, SP, HZ_SH, HZ_PX, HZV, LT, OPS, NDX, NDX_MAR, MULT, DISC, DS, now, hist, rating, ST, medTp, minTp, maxTp, medPostQ1, buys, sells, ASOF_TXT, EXDATE, Q1DATE, preQ1, postQ1, preList, postList, seg, sep, OWN_ZI, impliedDisc, hzShare } = X;
const val = re => SP.find(p => re.test(p.name)).value;
const sd = d => `${+d.slice(8)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+d.slice(5, 7) - 1]}`;
const ourAtDisc = d => n0(X.tpAtDisc(d));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${buys} of ${ST.length} positive, median target ₹${n0(medTp)}, sum of the parts with HZL less a discount`,
  blocks: [
    { p: `${ST.length} houses had a published target standing on ${ASOF_TXT} (JPMorgan was positive without one): ${buys} BUY or OUTPERFORM, one NEUTRAL (Motilal Oswal, ₹290), one SELL (Citi, ₹235) and two without a reported rating. Targets run from ₹${n0(minTp)} to ₹${n0(maxTp)}; the median is ₹${n0(medTp)} (₹${n0(medPostQ1)} for the eight notes after the Q1FY27 results), ${pc((medTp / price - 1) * 100)} from the ${ASOF_TXT} close of ₹${n1(price)}. The houses that disclose a method use a sum of the parts with HZL as the dominant part: Nuvama takes a 30% holding-company discount on the HZL stake; Motilal Oswal's implies 7.6x FY28E EV/EBITDA; before the demerger ICICI Direct used HZL at 8x FY27E EBITDA × 61% less 20%. Nuvama's line sums it up: "stock movement is likely to mirror HZ's share price movement".` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes and the Q1FY27 call to 30-Sep-2026; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: HZL at market plus the rest, less a ${DISC.base}% holding-company discount derived from Vedanta's own trading, gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'How the street values Vedanta' },
    { p: 'We use the street\'s method so our target is comparable: a sum of the parts with the HZL stake at market, the unlisted businesses at EV/EBITDA, less the debt outside HZL and less a holding-company discount. The "At our numbers" column applies each broker\'s discount, where disclosed, to our look-through value.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple / discount', 'At our numbers (₹)', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', /30%/.test(s.multiple || '') ? ourAtDisc(30) : '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**Holding-company SOTP**', `**${DISC.base}% discount**`, '**{{dcf.tp|num}}**', 'Discount derived from Vedanta\'s own discount to look-through value since the demerger'] },
    ], source: 'Business Today (31-Jul-2026), Goodreturns (31-Jul-2026), Trendlyne (dated list; Motilal Oswal 30-Jul, BP Wealth 16-May-2026)' } },
    { h: `Our sum of the parts: ₹${n0(LT.base)} cr look-through, less ${DISC.base}%` },
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ crore unless stated)', head: ['Part', 'Metric', 'Multiple (bull / bear)', 'Value', '₹ / share', 'Basis'], wide: [5], rows: [
      ['**Hindustan Zinc: 60.71% at market**', `${n2(HZ_SH)} cr shares × ₹${HZ_PX}`, 'Market', n0(val(/^Hindustan Zinc/)), n0(val(/^Hindustan Zinc/) / shares), '30-Sep-2026 close'],
      ['**Zinc International (74%)**', `Sep-28E EBITDA ${n0(sep(seg('zi').adjEbitda))} × 74%`, `${MULT.zi.base}x (${MULT.zi.bull}x / ${MULT.zi.bear}x)`, n0(val(/^Zinc International/)), n0(val(/^Zinc International/) / shares), 'HINDZINC house multiple'],
      ['Copper', `Sep-28E EBITDA ${n0(sep(seg('cu').adjEbitda))}`, `${MULT.cu.base}x (${MULT.cu.bull}x / ${MULT.cu.bear}x)`, n0(val(/^Copper/)), n0(val(/^Copper/) / shares), 'HINDALCO copper multiple'],
      ['Others (FACOR, port, glass, nickel, cables)', `Sep-28E EBITDA ${n0(sep(seg('oth').adjEbitda))}`, `${MULT.oth.base}x (${MULT.oth.bull}x / ${MULT.oth.bear}x)`, n0(val(/^Others/)), n0(val(/^Others/) / shares), 'Same'],
      ['Less: segment vs Screener EBITDA gap', `Sep-28E ${n0(sep(F.unalloc))}`, `${MULT.oth.base}x`, `(${n0(-val(/Unallocated/))})`, `(${n0(-val(/Unallocated/) / shares)})`, 'Keeps the model on Screener\'s EBITDA'],
      ['Less: net debt outside HZL (Jun-26)', '₹8,299 cr group + ₹5,572 cr HZL net cash', '', `(${n0(NDX)})`, `(${n0(NDX / shares)})`, 'HZL\'s cash is inside its market value'],
      { hl: true, cells: ['**Look-through value**', `HZL ${n1(hzShare * 100)}%`, '', `**${n0(LT.base)}**`, `**${n0(LT.base / shares)}**`, ''] },
      ['Less: holding-company discount', `${DISC.base}% (bull ${DISC.bull}%, bear ${DISC.bear}%)`, '', `(${n0(-val(/discount/))})`, `(${n0(-val(/discount/) / shares)})`, 'Derived below'],
      { hl: true, cells: ['**Equity value / target**', '', '', `**${n0(V.sotp.equity)}**`, '**{{dcf.tp|inr}}**', 'vs CMP ₹{{P.last|n1}}: {{dcf.upside|chg}}'] },
      ['Bull / bear', '', `${DISC.bull}% / ${DISC.bear}% discount`, '', '{{scen.bull.tp|inr}} / {{scen.bear.tp|inr}}', 'Scenario earnings, multiples and discounts'],
    ], source: 'GAM Research (assumptions.json valuation.parts; written by VEDL.val.js from VEDL.ctx.js)' } },
    { exhibit: { type: 'table', title: 'Deriving the discount (holding-company rule: GODREJIND, JSWHL, TVSHLTD, BAJAJHLDNG, JIOFIN)', head: ['Step', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Vedanta\'s own discount to look-through value', `Every weekly close from ${sd(EXDATE)}-2026 (the ex-date; earlier prices are back-adjusted for the demerger) to ${ASOF_TXT}, ${DS.n} points: discount = 1 − (price × 391.04 cr shares) ÷ (HZL stake at that week's HZL close + unlisted businesses at our base value ₹${n0(OPS.base.ev)} cr − net debt outside HZL as published by then: ₹${n0(NDX_MAR)} cr (Mar-26) until ${sd(Q1DATE)}, then ₹${n0(NDX)} cr)`, `Median ${n1(DS.med)}%`],
      ['2. How it moved', `${n1(DS.min)}% at the narrowest (late May), ${n1(DS.max)}% at the widest (mid-Sep); before the Q1 results median ${n1(preQ1.med)}%, after ${n1(postQ1.med)}%; before the demerged companies listed (15-Jun) ${n1(preList.med)}%, after ${n1(postList.med)}%; ${n1(now.disc)}% on ${ASOF_TXT}`, 'A widening trend, not noise'],
      ['3. Result (nearest whole per cent)', `Base = median ${n1(DS.med)}% → ${DISC.base}%. Bull = 25th percentile ${n1(DS.p25)}% → ${DISC.bull}%. Bear = the 30-Sep level ${n1(now.disc)}% → ${DISC.bear}% (wider than the median)`, `**${DISC.base}%** (${DISC.bull}% / ${DISC.bear}%)`],
      ['4. Against the street', 'Nuvama 30% on the HZL stake; ICICI Direct 20% before the demerger; Vedanta has never traded at less than a 17% discount since the ex-date', 'Ours sits inside the range'],
      ['5. No sector move', 'A holding-company discount is the stock\'s own; there is no peer series of discounts to the same assets. The unlisted parts use multiples already published for the same businesses (HINDZINC, HINDALCO), which carry their own sector moves', '–'],
    ], source: `NSE prices (Screener.in weekly closes; 30-Sep NSE close); Vedanta Q4FY26 and Q1FY27 presentations (net debt); GAM Research` } },
    { pair: [
      { type: 'line', title: `Vedanta's discount to look-through value: ${n1(now.disc)}% on 30-Sep, ${n1(DS.med)}% median`, unit: 'Discount (%)', x: hist.map(h => h.d), series: [{ name: 'Discount', values: hist.map(h => Math.round(h.disc * 10) / 10), fmt: 'pct' }], labels: 'last', lines: [{ v: DISC.base, text: `Our base: ${DISC.base}%`, color: '#cf8f1f' }], source: 'NSE prices (Screener.in); company net debt; GAM Research' },
      { type: 'line', title: 'Vedanta and HZL since the ex-date (indexed)', unit: 'Index (8-May-2026 = 100)', x: hist.map(h => h.d), series: [{ name: 'Vedanta', values: hist.map(h => Math.round(h.p / hist[0].p * 1000) / 10), fmt: 'n1' }, { name: 'Hindustan Zinc', values: hist.map(h => Math.round(h.hz / hist[0].hz * 1000) / 10), fmt: 'n1' }], labels: 'last', source: 'NSE prices (Screener.in weekly closes; 30-Sep NSE close)' },
    ] },
    { callout: `**What the market pays today:** at ₹${n1(price)} Vedanta's market value (₹${n0(mcap)} cr) is a ${n1(impliedDisc)}% discount to our look-through value and ₹${n0(HZV - mcap)} cr below the HZL stake alone. Our ${DISC.base}% assumes the discount reverts to its median since the demerger; it does not assume it closes.` },
    ...require('./VEDL.part5b')(X),
  ],
};

module.exports = { street, valuation };
