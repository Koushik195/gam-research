// Bombay Burmah report, part B-3: the holding chain, industry, tailwind test, the Britannia stake, own businesses, Go Airlines.
const X = require('./BBTC.ctx');
const { C, D, SG, n0, n1, ps, sh, price, pBrit, pOps, ltv, derived, now, tpAt, up, chg, V, H, ratingFor } = X;
const BS = D.street.britanniaStreet, per10 = pBrit.value * 0.1 * (1 - derived.base / 100) / sh, G = C.goAir, ST = C.standalone, O = C.own;
const own = tpAt({ br: BS.our }), st = tpAt({ br: BS.median }), AF = SG.annualSegmentsFiled, f = (y, k, i) => AF[y][k][i];
const neg = v => (v < 0 ? '−' : '') + n1(Math.abs(v));

const structure = {
  id: 'structure', nav: 'The holding chain', kicker: 'Structure', title: 'Four layers sit between Britannia\'s cash and a Bombay Burmah shareholder',
  blocks: [
    { exhibit: { type: 'table', title: 'From Britannia to you', head: ['Layer', 'Who', 'What happens to the money'], wide: [1, 2], rows: [
      ['1', 'Britannia Industries (India; listed)', 'Earned ₹2,537 cr in FY26 and declared ₹2,180 cr of dividends, about 86% of profit'],
      ['2', 'Associated Biscuits International (UK) and five Singapore companies', `Hold the 12.17 crore Britannia shares (50.54%). Received about ₹${n0(90.5 * H.britanniaShares)} cr in August 2026`],
      ['3', 'ABI Holdings (UK), Leila Lands (Mauritius) and its Malaysian parent, Naira Holdings', 'Keep most of it as bonds, funds, gold and deposits.'],
      ['4', 'Bombay Burmah Trading Corporation (India; listed)', `Received ₹${n0(ST.FY26.dividendFromSubsidiaries)} cr from its subsidiaries in FY26 and paid ₹${n0(C.dividends.fy26Outflow)} cr to shareholders`],
      ['5', 'You', '₹17 a share: a yield of 1.3% on the share price, and 0.2% on the assets behind it'],
    ], source: 'Annual reports FY26 of Britannia (16-Jul-2026) and Bombay Burmah (17-Jul-2026); India Ratings (14-Nov-2025)' } },
    { p: 'Every company in the chain is 100% owned, so no outside shareholder takes a cut on the way. The leak is tax (about 11% of Britannia\'s dividend in FY26, on our reading of the accounts) and, more importantly, choice. The family controls each board. It decides how much moves up and what the rest is used for.' },
    { p: `The promoters own 74.04% of Bombay Burmah, so they receive three-quarters of any dividend it pays. They also control the cash that is not paid. An outside shareholder gets the dividend only. That difference is the root of the ${derived.base}% discount.` },
    { callout: '**So what:** the discount would narrow if the chain were shortened (for example by merging the overseas companies into the parent) or if a payout policy were stated. Neither has been announced. We give no value to either.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Biscuits and packaged food', kicker: 'Industry', title: 'One industry matters: Indian biscuits and packaged food',
  blocks: [
    { p: 'Biscuits are one of the biggest and most widely bought packaged foods in India. Britannia, Parle and ITC lead; Mondelez is strong in cream biscuits; regional makers and unbranded sellers fill the rest. Most volume is sold in ₹5 and ₹10 packs, so companies raise prices by making the pack lighter. Crisil says Britannia has over a third of the market by value.' },
    { exhibit: { type: 'table', title: 'What moves the industry', head: ['Factor', 'What is happening', 'Effect on Britannia'], wide: [1, 2], rows: [
      ['Demand', 'Packaged-food demand recovered slowly in FY26 after two weak years', 'Volumes +9% in Q1FY27 against +2% a year earlier'],
      ['Tax', 'GST on biscuits and cakes fell from 18% to 5% on 22-Sep-2025', 'More weight per pack; branded makers gain on unbranded ones, slowly'],
      ['Input costs', 'Wheat flour, palm oil, sugar, milk and baking fuel are 57-62% of revenue', 'Palm oil rose over 20% and fuel prices jumped after the West Asia war; margin fell to 16.8% in Q1FY27'],
      ['Channels', 'Modern trade and quick commerce grow much faster than small shops', 'E-commerce is 6% of Britannia\'s domestic sales, up from 2% in FY22'],
      ['Competition', 'Recipes are easy to copy and shoppers switch freely', 'Parle and ITC fight hard at ₹5 and ₹10; regional makers win on price'],
    ], source: 'Britannia annual report FY26 and Q1FY27 results call; Crisil (Oct-2025); our published Britannia report' } },
    { callout: '**So what:** it is a steady, slow-growing industry with a strong leader. For Bombay Burmah it matters only through Britannia\'s share price and dividend. The tea, auto-parts and dental industries are too small here to change the answer.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach shareholders?', title: 'Tailwind test: real at Britannia, mostly stopped on the way up',
  blocks: [
    { exhibit: { type: 'table', title: 'From industry growth to your pocket', head: ['Tailwind', 'Evidence', 'Does it reach Bombay Burmah\'s shareholders?'], wide: [1, 2], rows: [
      ['Britannia\'s volume recovery', 'Q1FY27 volumes +9%, revenue +9.5%, profit +13.6%', 'Only through the share price. Britannia\'s own price is what counts, and the discount has not narrowed'],
      ['Higher Britannia dividends', '₹73.50, ₹75 and ₹90.50 a share for FY24, FY25 and FY26', `Mostly no. The group received about ₹${n0(90.5 * H.britanniaShares)} cr in August 2026; shareholders here were paid ₹${n0(C.dividends.fy26Outflow)} cr in FY26`],
      ['Cash building up overseas', `Net financial assets outside Britannia: ₹144 cr (Mar-24) to about ₹${n0(C.sep26Roll.nfa)} cr (Sep-26E)`, 'On paper. It is in our value, but the market applies the same discount to it'],
      ['Bombay Burmah\'s own dividend', '₹1.20 a share until FY24; ₹17 in FY25 and FY26', 'Yes, in cash. This is the one tailwind that arrives'],
      ['Sale of tea land', 'Gains of ₹88 cr in Q4FY26 and ₹15 cr in Q1FY27 on the Dunsandle estate', 'Partly: it cut the parent\'s debt from ₹312 cr to ₹198 cr'],
    ], source: 'Britannia Q1FY27 results; annual reports FY24-FY26 of both companies; Q1FY27 results (13-Aug-2026)' } },
    { callout: '**Verdict:** the tailwind is real but only a small part gets through. Shareholders gain when Britannia\'s share price rises, when the dividend is raised, or when the discount narrows. In five years the first two have happened and the third has not.' },
  ],
};

const britannia = {
  id: 'britannia', nav: 'The Britannia stake', kicker: 'What drives the value', title: `Britannia is ${Math.round(pBrit.value / ltv * 100)}% of the value. We rate it HOLD`,
  blocks: [
    { p: `The group owns 12.17 crore Britannia shares, worth ₹${n0(pBrit.value)} cr at ₹4,830. Each Bombay Burmah share carries 1.74 Britannia shares, or ₹${n0(ps(pBrit.value))} of Britannia. Every 10% move in Britannia changes our target by about ₹${n0(per10)}. The view on Britannia is the second most important input after the discount.` },
    { exhibit: { type: 'table', title: 'Britannia at a glance', head: ['Measure', 'Latest', 'Comment'], wide: [2], rows: [
      ['Revenue and profit, FY26', '₹19,152 cr (+6.7%); ₹2,537 cr (+16%)', 'EBITDA margin 18.3%'],
      ['Q1FY27', 'Revenue +9.5%, volumes +9%, profit ₹591 cr (+13.6%)', 'Margin 16.8%: only about half the cost rise was passed on'],
      ['Mix', 'Biscuits about 75% of revenue; cakes, rusk, bread, dairy the rest', 'Over 60% of biscuits sell in ₹5 and ₹10 packs'],
      ['Dividend', '₹90.50 a share for FY26, about 86% of profit', 'The source of all the group\'s cash'],
      ['Paid to the Wadia family company', '₹64.56 cr in FY26 for the brand name and shared services', 'To Nowrosjee Wadia and Sons, which also owns 41.95% of Bombay Burmah. It does not pass through Bombay Burmah'],
      [`Street target (${BS.n} brokers)`, `Median ₹${n0(BS.median)}; range ₹${n0(BS.low)}-${n0(BS.high)}`, `At the street's median, Bombay Burmah would be worth ₹${n0(st)}`],
      ['**GAM target**', `**₹${n0(BS.our)}, ${BS.ourRating}**`, '35x Sep-28E EPS. Our forecasts: EPS ₹109 / ₹125 / ₹141 for FY27-29E'],
    ], source: 'Britannia annual report FY26 and Q1FY27 results; broker notes of August 2026; our published Britannia report' } },
    { callout: `**A small conflict you should know about.** House rules value a listed stake at its market price, so the base case uses ₹4,830. Our own Britannia target is ₹${n0(BS.our)}, 3.5% lower. At that price Bombay Burmah is worth ₹${n0(own)} (${chg(up(own))}), still a ${ratingFor(up(own))}. We use ₹${n0(BS.our)} in the bear case. The street is far more hopeful on Britannia than we are.` },
  ],
};

const ownbiz = {
  id: 'ownbiz', nav: 'Own businesses', kicker: 'The rest', title: 'The four businesses it runs itself: 2% of revenue, no profit after costs',
  blocks: [
    { exhibit: { type: 'table', title: 'Segments other than food (₹ crore)', head: ['Segment', 'Revenue FY25', 'Revenue FY26', 'Result FY25', 'Result FY26', 'Comment'], wide: [5], rows: [
      ...[['Tea', 'tea', `Sold ${O.tea.salesLakhKg[1]} lakh kg at ₹${O.tea.pricePerKg[1]} a kg. Singampatti estates closed in June 2024; Dunsandle estate sold in 2026`], ['Auto electric parts (Electromags)', 'aec', 'Solenoids, switches and valves for vehicle makers'], ['Dental products', 'health', 'Dental Products of India'], ['Horticulture', 'horticulture', 'Plant nurseries and landscaping, run from Singapore'], ['Investments', 'investments', 'Income on the overseas bonds, funds and deposits, less costs']].map(([nm, k, c]) => [nm, n1(f('FY25', k, 0)), n1(f('FY26', k, 0)), neg(f('FY25', k, 1)), neg(f('FY26', k, 1)), c]),
      ['Head-office costs not allocated', '', '', neg(f('FY25', 'unallocated', 1)), neg(f('FY26', 'unallocated', 1)), ''],
    ], source: 'FY26 annual report, consolidated segment note (p. 279). Result is before interest, associates and one-off items' } },
    { p: `Tea, auto parts, dental products and horticulture earned ₹${n1(['tea', 'aec', 'health', 'horticulture'].reduce((s, k) => s + f('FY26', k, 1), 0))} cr between them in FY26, before ₹25 cr of head-office costs. We value them at the capital employed in them, ₹${n0(pOps.value)} cr. That is generous for businesses that earn nothing, but it is 0.5% of the total and the tea land may be worth more than its book value.` },
    { p: `One loose end. ${O.tea.singampatti.replace(/Rs(?=[0-9])/g, '₹')} We include no liability for it.` },
  ],
};

const goair = {
  id: 'goair', nav: 'Go Airlines', kicker: 'The reason for caution', title: 'Go Airlines: about ₹3,400 cr of group money, all lost',
  blocks: [
    { p: `Go Airlines (flying as Go First) was the Wadia family's airline. In March 2021 the Bombay Burmah group owned ${G.stakeMar21}% of it. During FY22 the stake rose to ${G.stakeMar22}% and later to ${G.stakePct}%. The group also lent it money and pledged bank deposits for its loans. The airline filed for insolvency on 2-May-2023 and was ordered into liquidation on 20-Jan-2025.` },
    { exhibit: { type: 'table', title: 'What it cost the Bombay Burmah group (₹ crore)', head: ['Item', 'Amount', 'Status at March 2026'], wide: [2], rows: [
      ['Equity shares, at cost', n0(G.equityCost), 'Carried at nil'],
      ['Loans, interest, bank deposits and other receivables', n0(G.impaired), 'Fully impaired by March 2024'],
      { hl: true, cells: ['**Total**', `**${n0(G.equityCost + G.impaired)}**`, `About ₹${n0((G.equityCost + G.impaired) / sh)} a share, or ${n1((G.equityCost + G.impaired) / (price * sh) * 100)}% of today's market value`] },
      ['Claim as a financial creditor', n0(G.claimAccepted), 'Accepted by the liquidator. We assume nothing is recovered'],
    ], source: 'FY26 annual report, consolidated notes 39 and 60 (pp. 249-250, 287); FY24 annual report; India Ratings (14-Nov-2025)' } },
    { p: 'The parent itself lent the airline ₹85 cr. The rest went in through wholly owned subsidiaries, on our reading of the accounts: the FY24 report shows the shares as held "through wholly owned subsidiary". India Ratings says the write-off covered loans to the airline and "the encashment of pledged fixed deposits and stand by letter of credit invocation". The FY24 auditors gave a qualified opinion because the airline\'s own figures were not available to them.' },
    { p: 'We found no filing or order that says any of this broke a rule. It was a business decision by a board, and it was disclosed. But the board that made it is controlled by the family that owned the airline, and outside shareholders bore 26% of the loss without a say.' },
    { callout: `**Why this matters now.** The overseas cash pile has been rebuilt to about ₹${n0(C.sep26Roll.nfa)} cr. The same people decide what happens to it. This single episode is the best explanation we have for a discount of ${derived.base}% when other Indian holding companies trade at 50-70%. That comparison is our judgment from our own reports on TVS Holdings and JSW Holdings, not a survey.` },
  ],
};
module.exports = { structure, industry, tailwind, britannia, ownbiz, goair };
