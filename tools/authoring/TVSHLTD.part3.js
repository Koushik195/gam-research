// TVS Holdings report, part B-3: industry, tailwind test, the TVS Motor stake, Home Credit India, the 2026 schemes.
const X = require('./TVSHLTD.ctx');
const { C, D, n0, n1, ps, sh, pTvs, pHc, derived, tpAt, V, TS } = X;
const TM = D.tvsMotor, I = TM.industry2W, HC = C.homeCredit, per10 = pTvs.value * 0.1 * (1 - derived.base / 100) / sh;

const industry = {
  id: 'industry', nav: 'Two-wheelers and lending', kicker: 'Industry', title: 'Two industries matter: Indian two-wheelers and consumer lending',
  blocks: [
    { pair: [
      { type: 'column', title: 'Indian two-wheeler sales passed the 2019 peak in FY26', unit: 'Domestic sales (million)', x: Object.keys(I), series: [{ name: 'Two-wheelers', values: Object.values(I), fmt: 'n1' }], labels: 'all', source: TM.industrySrc + '. FY19 peak: 21.2 million' },
      { type: 'column', title: 'TVS Motor\'s share of that market keeps rising', unit: 'TVS Motor share of domestic two-wheelers (%)', x: Object.keys(TM.shareDom2W), series: [{ name: 'Share', values: Object.values(TM.shareDom2W), fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: 'FY24: PwC for ACMA (SIAM data); FY25-26: TVS Motor releases ÷ industry sales' },
    ] },
    { p: 'Two-wheelers are a big, mature market that grows with rural income and swings with the cycle. Sales fell by more than a third from FY19 to FY22 and took until FY26 to recover. Scooters, premium bikes and electric models are growing fastest. Four companies hold over 80% of the market: Hero, Honda, TVS and Bajaj.' },
    { p: 'Consumer lending is more crowded. Home Credit India lends for phones and appliances at the shop counter, and gives cash loans to the same customers. It competes with Bajaj Finance, HDB Financial, IDFC First and TVS Credit itself. The loans are small, unsecured and short. Growth comes easily; losses arrive quickly when the cycle turns.' },
    { callout: '**So what:** the first industry decides 96% of this company\'s value and the second decides most of what its management does with spare cash.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach shareholders?', title: 'Tailwind test: strong at TVS Motor, weak by the time it gets here',
  blocks: [
    { exhibit: { type: 'table', title: 'From industry growth to your pocket', head: ['Tailwind', 'Evidence', 'Does it reach TVS Holdings\' shareholders?'], wide: [1, 2], rows: [
      ['Two-wheeler recovery after the September 2025 GST cut', 'TVS Motor Q1FY27: volumes +28%, revenue +38%, profit +51%', 'Partly. The stake gains value, but the discount took back all of the gain in the September 2026 quarter'],
      ['Share gains and electric scooters', 'Share of domestic two-wheelers 17.6% (FY24) to 19.6% (FY26); 24% of electric two-wheelers', 'Same as above'],
      ['Higher TVS Motor dividends', `₹239 cr (FY25) to ₹287 cr (FY26)`, 'Yes, in cash. But it is a yield of about 0.3% on the stake'],
      ['Brand royalty and fees', '₹176 cr (FY25) to ₹222 cr (FY26), Q1FY27 ₹87 cr', 'Yes: the clearest benefit. It grows with TVS Motor\'s sales'],
      ['Consumer credit growth', 'Home Credit India: ₹530 cr loss in FY25, ₹132 cr profit in FY26', 'Not yet in cash: it needs new capital every few months'],
    ], source: 'Company filings; TVS Motor Q1FY27 results; FY26 annual report' } },
    { callout: '**Verdict:** the tailwind is real, but it passes through a holding company that keeps most of it. Shareholders see it only when the discount narrows or when value is paid out, as with the ₹460 of preference shares.' },
  ],
};

const tvsm = {
  id: 'tvsmotor', nav: 'The TVS Motor stake', kicker: 'What drives the value', title: 'TVS Motor: an excellent company at a price we think is too high',
  blocks: [
    { p: `TVS Holdings owns 23.88 crore TVS Motor shares, worth ₹${n0(pTvs.value)} cr at ₹4,106. Every 10% move in TVS Motor changes our target by about ₹${n0(per10)}. So the view on TVS Motor matters more than anything else in this report.` },
    { exhibit: { type: 'table', title: 'TVS Motor at a glance', head: ['Measure', 'Latest', 'Comment'], wide: [2], rows: [
      ['Vehicles sold, FY26', '5.89 million (+24%)', '1.58 million exported'], ['Q1FY27 revenue and profit', '₹13,896 cr (+38%), ₹1,174 cr (+51%)', 'Standalone. EBITDA margin 12.8%'], ['Share of domestic two-wheelers, FY26', '19.6%', 'Up two points in two years'],
      ['Losses outside the core', 'Norton −₹723 cr, Swiss e-bike unit −₹417 cr in FY26', 'More money is going in'], ['TVS Credit (~85% owned)', '₹32,053 cr of loans in Q1FY27, +19%', 'Valued at ~₹16,200 cr in a July 2026 purchase'],
      ['Street target (11 brokers)', 'Median ₹4,265; range ₹3,930-5,300', 'None of the 11 says Sell'], ['**GAM target**', '**₹3,330, SELL**', '25.5x Sep-28E EPS plus TVS Credit at 2x book'],
    ], source: 'TVS Motor filings (21-Jul-2026), FY26 annual report; Autocar Professional (27-Jul-2026); our published TVS Motor report' } },
    { callout: `**The conflict you should know about.** We rate TVS Motor SELL with a ₹3,330 target, 19% below its price. House rules value a listed stake at its market price, so the base case here uses ₹4,106. If TVS Motor falls to our target and the discount returns to 68%, TVS Holdings is worth ₹${n0(tpAt({ tv: 3330 }))}. That is ${X.chg(X.up(tpAt({ tv: 3330 })))} and a **HOLD**, not a BUY.` },
  ],
};

const DT = { '2025-02-03': '3-Feb-2025', '2025-03': 'Mar-2025', '2025-06-27': '27-Jun-2025', '2026-03-28': '28-Mar-2026', '2026-07-02': '2-Jul-2026' };
const T = HC.tranches, hcr = t => [DT[t[0]] || t[0], t[1] ? n1(t[1] / 1e7) : '–', n0(t[2]), t[3].toFixed(2), t[4] + '%'];
const bookShare = HC.netWorthJun26 * HC.stakeJul26 / 100;
const homecredit = {
  id: 'homecredit', nav: 'Home Credit India', kicker: 'The second asset', title: 'Home Credit India: a cheap purchase that keeps asking for money',
  blocks: [
    { p: `TVS Holdings bought 80.74% of Home Credit India from the Home Credit group in February 2025 for ₹554 cr. The lender lost ₹530 cr in that financial year. In FY26 it made ₹132 cr on ₹2,116 cr of revenue, with ₹6,483 cr of loans. TVS Holdings has added ₹958 cr since, so its total cost is ₹${n0(HC.costNowCr)} cr.` },
    { exhibit: { type: 'table', title: 'Every purchase by TVS Holdings', head: ['Date', 'Shares (cr)', 'Amount (₹ cr)', 'Price (₹)', 'Stake after'], rows: [...T.map(hcr), { hl: true, cells: ['**Total**', '**136.5**', `**${n0(HC.costNowCr)}**`, '**11.08 average**', '74.45% per CARE, 8-Sep-2026 (unconfirmed)'] }], source: 'Company filings (3-Feb-2025, 27-Jun-2025, 28-Mar-2026, July 2026); FY26 annual report; CARE (8-Sep-2026). The undated FY26 row is the year\'s total less the dated purchases' } },
    { exhibit: { type: 'table', title: 'What is the stake worth?', head: ['Basis', 'Value (₹ cr)', 'Target (₹)', 'Comment'], wide: [3], rows: [
      ['Our share of book value, June 2026', n0(bookShare), n0(tpAt({ hc: bookShare })), '80.17% of ₹2,958 cr. Used in the bear case'],
      { hl: true, cells: ['**Last price TVS Holdings paid (base)**', `**${n0(pHc.value)}**`, `**${n0(V.tp)}**`, `136.5 crore shares x ₹26.78; ${n1(pHc.value / bookShare)}x book`] },
      ['Price later investors appear to have paid', n0(X.adjOf(/^Home Credit/).bull), n0(tpAt({ hc: X.adjOf(/^Home Credit/).bull })), 'About ₹31.3 a share. Our inference from CARE\'s figures, not a filed price. Used in the bull case'],
    ], source: 'Company letter of 5-Aug-2026 (net worth at 30-Jun-2026); CARE (8-Sep-2026); GAM Research' } },
    { p: 'The last price is the best evidence we have, but it is not a true market test. TVS Holdings was buying new shares in its own subsidiary at a price set by a registered valuer. A promoter-group company, STPL Trading and Services, held 8.10% of Home Credit India at the March 2026 purchase.' },
    { p: '**A doubt about the latest stake.** CARE puts the stake at 74.45% on 8-Sep-2026, down from the 80.17% the company filed in July. CARE also says Home Credit India raised ₹630 cr this year, more than TVS Holdings put in, so a smaller stake is possible. But 74.45% is also exactly what the promoters own of TVS Holdings, so it may be a misprint. No company filing confirms it. Our base case is not affected, because it uses the number of shares held. Only the ₹31.3 price in the bull case depends on it.' },
    { p: 'Home Credit India has also agreed to buy Varthana Finance, an education lender, for ₹967 cr in cash (15-Jul-2026). The deal needs RBI approval and is not in our numbers. It equals about a third of Home Credit India\'s net worth, so we think another share issue is likely.' },
    { callout: `**So what:** the stake is worth about 2.4 times its cost on paper, yet it is only ₹${n0(ps(pHc.value) * (1 - derived.base / 100))} of our ₹${n0(V.tp)} target. Its real importance is as the reason the holding company borrows.` },
  ],
};

const scheme = {
  id: 'schemes', nav: 'The 2026 schemes', kicker: 'Corporate actions', title: 'August and September 2026: no change to your share count, but a new liability',
  blocks: [
    { exhibit: { type: 'table', title: 'What the two sets of papers change', head: ['', 'Merger of the lenders (5-Aug-2026)', 'Preference-share bonus (9-Sep-2026)'], wide: [1, 2], rows: [
      ['What happens', 'STPL Trading merges into Home Credit India. Home Credit India then merges into TVS Credit', 'Each TVS Holdings share receives 46 preference shares of ₹10 with a 6% coupon'],
      ['Terms', '9.94 TVS Credit shares for 180 Home Credit shares; 155.79 Home Credit shares for 200 STPL shares', '93.07 crore preference shares, ₹930.68 cr. Redeemable by 9-Dec-2027, or after 12 months'],
      ['TVS Holdings\' equity shares', 'No change; it is not a party to the scheme', 'No change: still 2,02,32,104'],
      ['What changes for value', 'After the merger TVS Holdings will hold a minority of TVS Credit directly and more through TVS Motor', 'A debt of ₹931 cr (₹460 a share) that did not exist before'],
      ['Status on 30-Sep-2026', 'Needs RBI, competition, exchange and court approval. CRISIL expects it by May 2027', 'Done. Record date 8-Sep-2026, allotted 9-Sep-2026'],
      ['In our target', 'No value added or taken off. The ratio uses estimated March 2027 values and will be reset', 'Full face value deducted'],
    ], source: 'Company letters to the exchanges of 5-Aug-2026 and 9-Sep-2026; CRISIL (14-Aug-2026)' } },
    { p: 'The preference shares were free to shareholders, so the share price should have dropped by roughly their value. It closed at ₹13,748 on 7-Sep-2026 and ₹13,377 on the record date, a fall of ₹371. Anyone buying at ₹12,107 does not get them, which is why we deduct them.' },
    { p: 'TVS Motor had done the same a year earlier. TVS Holdings received ₹955 cr of those preference shares, and they were redeemed in September 2026. CARE puts the proceeds at ₹1,012 cr with the coupon. That money covers what TVS Holdings now owes its own holders (₹987 cr with coupon). In effect, TVS Motor\'s cash is being passed up to the family and other shareholders in two steps.' },
    { callout: '**Read it as a good sign with a delay.** ₹460 a share is five times the normal dividend of ₹86. There was a bigger issue in March 2023 (₹1,160 a share), but that was part of the restructuring. Two in three and a half years is not yet a policy. If it becomes one, the discount should narrow.' },
  ],
};
module.exports = { industry, tailwind, tvsm, homecredit, scheme };
