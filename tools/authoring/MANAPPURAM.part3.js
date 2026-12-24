// Manappuram Finance report, part 3: the gold book (LTV, margin of safety, gold-price test), the non-gold books and
// Asirvad, spread and NIM, asset quality.
const X = require('./MANAPPURAM.ctx');
const { C, SG, Q1, F26, AV, n0, n1, pc } = X;
const ltvJun = Q1.ltvJun26, fallTo75 = (1 - ltvJun / 75) * 100, fallTo100 = (1 - ltvJun / 100) * 100;
const goldValue = Q1.goldAumSa / (ltvJun / 100), gold30 = 13773, moveSinceJun = (gold30 / Q1.goldRateJun26PerGram - 1) * 100;

const goldBook = {
  id: 'gold', nav: 'The gold book', kicker: 'Gold loans', title: 'The gold book: 82% of AUM, ~66% loan-to-value, priced at ~18%',
  blocks: [
    { p: `Standalone gold loans were ₹${n0(Q1.goldAumSa)} cr in Jun-2026 (+12% in the quarter, +97% in a year); with Asirvad's ₹${n0(Q1.asirvadGoldAum)} cr the group had ₹${n0(Q1.goldAumConsol)} cr against ${Q1.tonnes} tonnes of gold. Management guides 25-30% gold growth in FY27 and ~500 new branches now that gold lenders no longer need RBI approval to open them. Half the book (49%) is in loans above ₹3 lakh, up sharply as business borrowers use gold for working capital; the RBI's new "income-generating" gold loans (EMI or quarterly, priced at 14-16%, LTV up to 85% on cash-flow assessment) are a new, lower-yield product.` },
    { p: `**The margin of safety.** The average standalone LTV was ${F26.ltvMar26}% in March and ${ltvJun}% at end-June, almost entirely because the gold rate Manappuram lends against fell from ₹${n0(F26.goldRateMar26PerGram)} to ₹${n0(Q1.goldRateJun26PerGram)} a gram (CFO: "more of a denominator effect"); management calls 64-67% the normal range. At ${ltvJun}% the gold behind the standalone book was worth ~₹${n0(goldValue)} cr. Gold would have to fall ~${n0(fallTo75)}% for the average loan to reach a 75% LTV, and ~${n0(fallTo100)}% for it to exceed the value of the gold. 22-carat gold was ~${n0(moveSinceJun)}% above the end-June rate on 30-Sep-2026, so the cushion was wider at the as-of date.` },
    { exhibit: { type: 'table', title: 'Gold book: key numbers', head: ['', 'Mar-24', 'Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], rows: [
      ['Consolidated gold AUM (₹ cr)', '21,600', '25,586', '28,802', '50,953', n0(Q1.goldAumConsol)],
      ['Gold pledged (tonnes)', '59', '56.4', '57', '63.0', String(Q1.tonnes)],
      ['Gold share of group AUM', '51%', '59%', '65%', '80%', `${Q1.goldShare}%`],
      ['Standalone gold yield', '22.5%', 'n.a.', 'n.a.', '17.3% (Q4)', '~17.9% (Q1, +59bp)'],
      ['Standalone average LTV', '58%', 'n.a.', 'n.a.', `${F26.ltvMar26}%`, `${ltvJun}%`],
    ], source: 'Q4FY24, Q4FY26 and Q1FY27 presentations and calls; n.a. = not in the sources we read' } },
    { callout: '**So what:** a ~66% LTV leaves room for a normal gold correction, so a gold fall is an earnings and growth problem for Manappuram before it is a credit problem. The bigger issue is price: the yield fell five points in two years, and the new products are cheaper still.' },
  ],
};

const AS = SG.asirvad;
const nonGold = {
  id: 'nongold', nav: 'Asirvad & non-gold books', kicker: 'Non-gold', title: 'The non-gold books: Asirvad is back in profit, vehicles are in run-off',
  blocks: [
    { p: `Asirvad Micro Finance was the group's diversification bet: ₹11,881 cr of AUM in FY24, 28% of the group. The 2024 microfinance downturn (borrowers with too many lenders) hit it just as the RBI stopped its disbursements from 22-Oct-2024 (see History). Asirvad lost ₹639 cr in FY25 and ₹579 cr in FY26, and its microfinance book fell to ₹${n0(Q1.asirvadMfi)} cr. It now lends gold too (₹${n0(Q1.asirvadGoldAum)} cr, a third of its book) and earned ₹13 cr in Q4FY26 and ₹${Q1.asirvadPat} cr in Q1FY27. The new microfinance book (₹3,274 cr) has almost no bad loans (Stage 3 ₹10 cr); the old book (₹1,293 cr) still carries ₹301 cr in Stage 3.` },
    { exhibit: { type: 'table', title: 'Asirvad Micro Finance', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['AUM (₹ cr)', '11,881', n0(AS[1].aum), n0(AS[2].aum), n0(AS[3].aum)],
      ['Provisions (₹ cr)', 'n.a.', n0(AS[1].provisions), n0(AS[2].provisions), n0(AS[3].provisions)],
      ['Net profit (₹ cr)', 'n.a.', n0(AS[1].pat), n0(AS[2].pat), String(AS[3].pat)],
      ['Stage 3 (% of book)', 'n.a.', 'n.a.', '4.9%', `${Q1.asirvadStage3Pct}%`],
      ['Capital adequacy', 'n.a.', 'n.a.', 'n.a.', `${Q1.asirvadCrar}%`],
    ], source: 'Q1FY27 presentation p23-26' } },
    { p: `The parent's other books are smaller and mixed. Vehicle and equipment loans fell from ₹4,773 cr (Mar-25) to ₹${n0(Q1.vefAum)} cr; gross NPAs were ${Q1.vefGnpa}% and management has stopped new vehicle loans for FY27. MSME loans (₹3,432 cr) have a 5.9% GNPA and are growing slowly; home loans (₹1,846 cr) are flat. Management wants microfinance at 8-10% of group AUM and gold at 75-80%.` },
    { callout: '**So what:** the non-gold books have stopped bleeding, but they are not yet a source of value. In our forecasts they grow ~8% a year from FY28E and carry most of the group\'s ~1% credit cost.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Spread', title: 'Spread and NIM: the yield fell with the mix and the price cut; funding costs held',
  blocks: [
    { exhibit: { type: 'table', title: 'Yield, cost of funds and NIM (consolidated, % of average AUM / borrowings)', x: 'fin.labels', from: 'FY20', to: 'FY29E', rowsRef: [
      { name: 'Revenue ÷ average AUM (yield, incl. fees)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Interest expense ÷ average borrowings', ref: 'fin.costOfFunds', fmt: 'pct' },
      { name: 'Spread', ref: 'fin.spread', fmt: 'pct' }, { name: 'NIM (NII ÷ average AUM)', ref: 'fin.nim', fmt: 'pct', hl: true },
    ], source: 'Screener.in, company; GAM estimates. FY26 cost of funds is flattered by borrowings rising late in the year (simple average of opening and closing).' } },
    { p: 'The group\'s yield fell from 23.5% in FY25 to 17.8% in FY26 for two reasons: high-yield microfinance shrank from 17% to 7% of AUM, and the gold yield was cut to win back volume (17.3% in Q4FY26). Q1FY27 annualised at ~18.2% after a 59bp gold price correction; management guides "around 18%", ±25bp. Funding costs moved little: the consolidated cost of borrowing was 9.1% in Jun-2026, with 21% in dollar bonds and ECBs. We forecast yields of 18.0% → 17.4% and NIM of {{F.nim.0|pct}} → {{F.nim.2|pct}}.' },
    { callout: '**So what:** NIM halved from ~16% (FY25) to ~10% because Manappuram became mostly a gold lender again. That is a lower-margin, lower-risk business; the return has to come from lower credit costs and operating leverage, not from yield.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: gold is clean, microfinance is healing, vehicles are not',
  blocks: [
    { p: `Standalone gross NPAs were ${Q1.saGnpa}% in Jun-2026 (${Q1.saGnpaQ4}% in March); consolidated GNPA was ${F26.gnpaConsol}% with a ${F26.pcrConsol}% provision cover in Mar-2026. Credit cost was 4.7% of average AUM in FY25 and 2.9% in FY26 (Asirvad), and 1.35% annualised in Q1FY27, which included a ₹125 cr one-off from a revised loss model at the parent and the home-finance arm (Motilal Oswal). Gold losses come mainly from auctions when gold falls; management put Q4FY26 auctions at only ₹15-29 cr (two figures given on the call).` },
    { pair: [
      { type: 'column', title: 'Provisions: ₹2,009 cr in FY25, ~₹800-950 cr a year forecast', unit: 'Impairment on financial instruments (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Provisions', ref: 'fin.provisions', fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates' },
      { type: 'column', title: 'Asirvad Stage 3 concentrated in the old book', unit: 'Asirvad microfinance Stage 3, Jun-2026 (₹ crore)', x: ['Old book', 'New book'], series: [{ name: 'Stage 3', values: [301, 10], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p25' },
    ] },
    { callout: '**Our view:** we forecast credit cost of {{F.creditCost.0|pct}} in FY27E and {{F.creditCost.1|pct}}-{{F.creditCost.2|pct}} after that, about a third of FY26. The risk to this is not gold; it is a second microfinance cycle or a slower clean-up of vehicle loans.' },
  ],
};

module.exports = { goldBook, nonGold, spread, quality };
