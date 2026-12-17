// JSW Dulux report, part 3: competition, moat, Q1FY27 & guidance, earnings quality, ownership, governance, forecasts.
const fs = require('fs');
const path = require('path');
const X = require('./JSWDULUX.ctx');
const { C, D, F, A, AS, ROOT, n0, n1, pc1, rup, SA, Q1, FY, UE, b, BL, lines, l2lBase, l2lGrowth27, shortDate, shortName } = X;
const A25 = SA.find(a => a.fy === 'FY25'), A26 = SA.find(a => a.fy === 'FY26');

// Peer growth and margins from each company's Screener file (consolidated)
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables;
const yr = (sym, p) => { const T = scr(sym)['profit-loss'], i = T.periods.indexOf(p), j = T.periods.indexOf(`Mar ${+p.slice(-4) - 1}`); return { g: (T.rows.Sales[i] / T.rows.Sales[j] - 1) * 100, m: T.rows['Operating Profit'][i] / T.rows.Sales[i] * 100 }; };
const q1 = sym => { const T = scr(sym).quarters, i = T.periods.indexOf('Jun 2026'), j = T.periods.indexOf('Jun 2025'); return { g: (T.rows.Sales[i] / T.rows.Sales[j] - 1) * 100, m: T.rows['Operating Profit'][i] / T.rows.Sales[i] * 100 }; };
const row = (sym, k) => [sym === 'JSWDULUX' ? '**JSW Dulux (reported)**' : shortName(sym), ...['Mar 2024', 'Mar 2025', 'Mar 2026'].map(p => `${n1(yr(sym, p)[k])}%`), `${n1(q1(sym)[k])}%`];
const SET = ['JSWDULUX', 'ASIANPAINT', 'BERGEPAINT', 'KANSAINER', 'INDIGOPNTS'];

const competition = {
  id: 'competition', nav: 'The new competition', kicker: 'The central question', title: 'Can a No.4 with a premium brand buy share in a price war, and at what margin?',
  blocks: [
    { p: 'JSW Dulux enters the fight from the smallest base of the four incumbents. On a like-for-like basis its revenue fell 5.5% in FY26 while the ownership changed hands; then, under JSW, volume rose 23% in Q4FY26 and 25% in Q1FY27. The cost shows in the margin: like-for-like EBITDA margin was 15.1% in FY25, 13.9% in FY26 and 11.9% in Q1FY27, the lowest of the listed paint companies in the table below. The JMD says the industry will stay "very competitive for the next 1-2 years", with "a lot of discounting" by the new entrants.' },
    { exhibit: { type: 'table', title: 'Revenue growth (consolidated, year on year)', head: ['Company', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [...SET.map(s => row(s, 'g')), ['  JSW Dulux like-for-like (company)', '–', '–', pc1((A26.l2lRev / A25.l2lRev - 1) * 100), pc1(Q1.revenueL2LGrowthPct)]], source: 'Screener.in (consolidated); JSW Dulux like-for-like from Q4FY26 and Q1FY27 decks (excludes the business sold to AkzoNobel). Birla Opus is inside Grasim' } },
    { exhibit: { type: 'table', title: 'EBITDA margin (consolidated)', head: ['Company', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [...SET.map(s => row(s, 'm')), ['  JSW Dulux like-for-like (company)', '–', `${n1(A25.l2lEbitdaMarginPct)}%`, `${n1(A26.l2lEbitdaMarginPct)}%`, `${n1(Q1.ebitdaMarginPct)}%`]], source: 'Screener.in (consolidated); company presentations' } },
    { bullets: [
      '**What JSW brings:** money (net cash, and the "exceptional flexibility" ICRA says comes from being part of the JSW Group), a second paint brand (JSW Paints) for the mass market, plants to share, steel and infrastructure customers for industrial coatings, and a stated ambition: top two in decorative and leadership in marine & protective coatings by 2031 (Q1FY27 deck).',
      '**What it is up against:** Asian Paints (~9.5x JSW Dulux\'s quarterly revenue), Berger (~3.3x), Birla Opus (1.7x after two years) and Kansai, all of which have raised dealer schemes and painter incentives.',
      '**What the company says it gains:** share in premium; volume growth ahead of the industry (8-9% for Asian Paints and Berger in Q1FY27 decorative, per an analyst on its call); faster growth in industrial.',
    ] },
    { callout: '**Verdict:** the volume response is real, but much of it is a rebound from a weak FY26 and it was bought with margin. We assume like-for-like revenue growth of ~13.6% in FY27E and 9.5% after, with margin recovering only to {{F.ebitdaMargin.1|pct}}-{{F.ebitdaMargin.2|pct}} in FY28-29E, below the 15-16% the company earned under AkzoNobel.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a premium brand and borrowed technology, not a moat',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (company filings and calls, ICRA, to Sep-2026)' },
    { callout: '**Honest verdict:** Dulux is a good premium brand, now owned outright, and the industrial business has AkzoNobel\'s technology. Neither is a wide moat at ~5-7% share. The real asset is the owner\'s balance sheet: JSW can fund years of share-building. That makes JSW Dulux a credible challenger, but challengers in a price war rarely earn high returns while they are building.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: volume +25%, margin 11.9%, and profit flattered by one-offs',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore; Q1FY26 like-for-like, as presented by the company)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', '812.0', n1(Q1.revenue), pc1(Q1.revenueL2LGrowthPct)],
      ['Volume growth', '', `${Q1.volumeGrowthPct}%`, 'double-digit in both businesses'],
      ['Gross margin', `${Q1.grossMarginL2LPct}%`, `${Q1.grossMarginPct}%`, `${Math.round((Q1.grossMarginPct - Q1.grossMarginL2LPct) * 100)}bp`],
      ['EBITDA', '100.4', n1(Q1.ebitda), pc1(Q1.ebitdaL2LGrowthPct)],
      ['EBITDA margin', '12.4%', `${Q1.ebitdaMarginPct}%`, '−50bp'],
      ['Net profit, standalone (incl. ₹55.9 cr dividend from a subsidiary)', '67.2', n1(Q1.patStandalone), '+102%'],
      { hl: true, cells: ['**Net profit, consolidated**', '**91** (reported, incl. business sold)', `**${n1(Q1.patCons)}**`, ''] },
    ], source: 'Q1FY27 deck p14-17 (standalone and like-for-like); Screener.in (consolidated); call (18-Aug-2026)' } },
    { bullets: [
      `**Why the gross margin fell ~6pp:** ~2pp from high-cost raw materials bought in March (decorative stock is only ~60 days, so price rises lagged) and ~2.5pp from moving painter promotions out of costs into revenue deductions; underlying ~39.5-40% (company).`,
      `**One-offs in profit:** ₹21.5 cr of interest on an income-tax refund (₹108 cr refund for AY2013-14) is in other income; excluding it after tax (GAM, at 25%), consolidated profit was ~₹${n0(Q1.patCons - 21.5 * 0.75)} cr. The ₹55.9 cr dividend from the ICI India R&T subsidiary (from its property sale) lifts standalone profit only.`,
      '**Costs:** ~160 people hired since March (R&D and field sales); Project Akshaya (synergies with JSW Paints) saved ₹2.4 cr in the quarter.',
      '**Industrial:** verticals grew "upwards of 25%"; orders in infrastructure, power, coil and automotive OEMs; lower B2B margin on mix.',
    ] },
    { exhibit: { type: 'table', title: 'What management (and ICRA) said', head: ['When', 'Who', 'What was said'], wide: [2], rows: C.guidance.map(g => [shortDate(g.published), g.who, rup(g.what)]), source: 'Q2FY26, Q4FY26 and Q1FY27 calls; ICRA rationale (4-Sep-2026)' } },
    { callout: '**Why it matters:** the margin guidance has moved down (14-16% before the deal, 13-15% for FY27) while the volume ambition has moved up. Q1FY27 at 11.9% is below the new range. We model {{F.ebitdaMargin.0|pct}} for FY27E, the bottom of it, which needs ~13.3% for the rest of the year.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts, but FY26 is full of one-offs and like-for-like numbers are estimates',
  blocks: [
    { bullets: [
      `**FY26 reported profit (₹${n0(FY.reported.pat)} cr, EPS ₹${n1(FY.reported.eps)}) is mostly one-offs.** Exceptional items were ₹${n1(FY.reported.exceptional)} cr: the ₹${n1(FY.exceptionalDetail.slumpSaleGain)} cr slump-sale gain less retention pay (₹14.1 cr), impairment (₹7.9 cr) and the Labour Code charge (₹31.7 cr), plus a ₹7.1 cr reimbursement. A further ₹${n1(FY.propertyGainCr)} cr gain on selling property sits above the exceptional line. The company's profit excluding exceptional items was ₹382.3 cr; we also exclude the property gain (₹68.4 cr after tax) and get ₹314 cr, or ₹${n1(UE.FY26)} a share. That is the base we grow from and use for the P/E history.`,
      '**Cash backs profit over time.** Over FY16-25 operating cash flow was ₹2,790 cr against ₹2,905 cr of profit before exceptional items (96%). FY26 was weak (₹93 cr) because trade payables fell ₹182 cr and other assets rose ₹106 cr.',
      '**Like-for-like figures are management estimates.** The company restated FY25 and Q1FY26 to exclude the business sold (unaudited); full like-for-like P&Ls below EBITDA are not published.',
      '**Revenue is net of schemes, and the line moved.** From Q1FY27 some painter promotions are deducted from revenue instead of being shown as costs, which lowers both revenue and gross margin (~2.5pp) without changing EBITDA.',
      '**The brand is not amortised.** The ₹1,152 cr trademarks are an indefinite-life intangible tested for impairment; a write-down would hit profit if the brand under-performs.',
      '**Auditor:** Price Waterhouse Chartered Accountants LLP; FY26 key audit matter on discounts and schemes to customers.',
    ] },
    { callout: '**Accounting flag: GREEN.** A Big-Four auditor, one-offs disclosed in detail, no debt and no unusual items in working capital beyond the deal. The amber points are comparability (the carve-out and the revenue reclassification) and the dependence on management\'s like-for-like estimates.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `JSW Paints owns ${OH.categoriesPct.promoter}% (${OH.asOfPeriod}), with no pledge. ${rup(OH.history)} Mutual funds now own ${OH.categoriesPct.mutualFunds}%, foreign investors ${OH.categoriesPct.fii}%, insurers ${OH.categoriesPct.insurance}% and individuals ${OH.categoriesPct.retailSmall}%; there were ${n0(OH.counts.shareholdersJun26)} shareholders.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: `Largest holders (30-${OH.asOfPeriod})`, head: ['Holder', 'Stake', 'Note'], wide: [2], rows: [
    ...OH.named.map(h => [h.name, h.pct + '%', h.note ? rup(h.note) : /Assurance/.test(h.name) ? 'Insurer' : /Goldman/.test(h.name) ? 'Foreign fund' : 'Mutual fund']),
    ['Mutual funds (all)', OH.categoriesPct.mutualFunds + '%', ''],
    ['Foreign portfolio investors (all)', OH.categoriesPct.fii + '%', ''],
  ], source: rup(OH.src) } },
  { callout: '**Our read:** a strong owner with a clear plan, and Indian funds that bought AkzoNobel\'s 13.56% after the deal. HDFC Children\'s Fund alone holds 7.2%; the free float outside JSW and the seven named funds is ~20%, so liquidity is thin.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a new owner who also runs a competing paint company',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: [
      ['Parth Jindal', 'Non-Executive Chairman (from 9-Jan-2026)', 'MD of JSW Paints and JSW Cement'],
      ['Rajiv Rajgopal', 'Joint MD & CEO', 'On the board since Nov-2018 (MD under AkzoNobel); pay 76x the median employee in FY26'],
      ['Krishna Rallapalli', 'Whole-time Director & CFO', 'CFO since Dec-2021; with the company since 2006'],
      ['Rohit Totla', 'Whole-time Director', 'Chief Business Officer, decorative paints'],
      ['Board', '10 directors', 'Five independent (incl. Shantanu Khosla, Sutapa Banerjee, Namrata Kaul); one JSW non-executive nominee'],
    ], source: 'AR FY26 (Board of Directors, Board\'s report)' } },
    { verdicts: [
      ['Audit and accounts', 'Strong', 'Price Waterhouse Chartered Accountants LLP; one-offs disclosed in detail.', 'No accounting red flags.'],
      ['Promoter', 'Moderate', 'JSW Paints 61.2% since Dec-2025, no pledge; it also owns a competing paint brand.', 'Aligned on value, but two brands under one owner.'],
      ['Related parties', 'Watch', `Cross-manufacturing has started: ${rup(C.governanceClaims[0].wording)} (JMD, Aug-2026). Management says the integration runs on a Big Four framework so there are "no related party transaction concerns"; the FY26 report says there were no material related-party transactions.`, 'Terms of supply between the two not disclosed (our inference: the main governance risk).'],
      ['Management', 'Moderate', 'Continuity from the AkzoNobel era (JMD & CEO, CFO), new Chairman from the owner; head office moved to Mumbai.', 'Strategy now set by JSW.'],
      ['Capital allocation', 'Moderate', '₹1,152 cr for the brand (saves ₹60-65 cr a year of royalty), a ₹710 cr special dividend from the sale, no debt; capex plan not quantified.', 'Sensible so far; returns on the growth spend are the test.'],
      ['Minority shareholders', 'Moderate', 'Open offer at ₹3,417.77 against ₹2,762.05 a share agreed with AkzoNobel (dividends declared before the offer are deducted from the offer price); AkzoNobel\'s last 13.56% sold in the market.', 'Fair treatment in the deal; a future merger with JSW Paints is the open question.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard: AMBER', source: 'AR FY26; Q1FY27 call; SEBI open-offer announcement' },
    { callout: '**Governance flag: AMBER.** Nothing wrong has been found, but the structure needs watching: the Chairman runs JSW Paints, the 61.2% owner, which sells a competing paint brand; the two businesses now share plants, R&D and projects, and the terms are not published. We would move to GREEN on a disclosed transfer-pricing framework approved by the independent directors, or to RED if value moved between the two on unclear terms.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: double-digit growth in FY27, margin at the bottom of guidance, EPS ~₹70-95',
  blocks: [
    { p: `JSW Dulux reports one segment, so our model runs on consolidated revenue growth and EBITDA margin, cross-checked against a build of decorative (~60%) and industrial (~40%) on the like-for-like FY26 base of ₹${n0(l2lBase)} cr. FY27E revenue growth is ${n1(F.salesGrowth[0])}% on the reported FY26 figure (which includes ₹181 cr from the business sold in Q1FY26), or ${n1(l2lGrowth27)}% like-for-like. Depreciation is ${AS.depRateOnGrossBlock}% of gross block (which now includes the ₹1,152 cr non-amortised brand), giving {{F.dep.0|num}} / {{F.dep.1|num}} / {{F.dep.2|num}} cr; other income is ${AS.treasuryYield}% on opening cash plus ₹${AS.otherIncome} cr of recurring items; tax ${AS.taxRate[0]}%; payout ${AS.payout}%.` },
    { exhibit: { type: 'table', title: 'Business-line build (₹ crore; checked to sum to model revenue)', head: ['', 'FY26 (L2L)', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Decorative', n0(BL.base.decorative), ...lines.deco.map(n0)], ['  growth', '', ...BL.decorativeGrowth.map(g => `+${g}%`)],
      ['Industrial', n0(BL.base.industrial), ...lines.ind.map(n0)], ['  growth', '', ...BL.industrialGrowth.map(g => `+${g}%`)],
      { hl: true, cells: ['**Revenue (model)**', `**${n0(l2lBase)}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'Q1FY27 call (decorative ~60%); GAM split and estimates' } },
    { exhibit: { type: 'rows', title: 'Group P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Net profit (FY26 reported, incl. one-offs)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex (FY26 incl. brand)', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts net of leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. FY26 EPS before one-offs: ₹68.9 (GAM).' } },
    { callout: `**GAM vs the street:** we found no broker EPS estimates standing on 30-Sep-2026 (the last dated notes, from Jan-2025 and Nov-2023, pre-date the deal). Our EPS grows from ₹${n1(UE.FY26)} (FY26, before one-offs) to ₹${n1(F.eps[2])} in FY29E, ~${Math.round(X.epsCagrFwd)}% a year, but FY29E is only back to FY25's ₹94.3: the business sold, the reinvested royalty and a lower margin take three years to make up.` },
  ],
};

module.exports = { competition, moat, guidance, quality, ownership, governance, forecasts };
