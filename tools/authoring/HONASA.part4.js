// Honasa report, part 4: moat, Q1FY27 & momentum, earnings quality, ownership, governance.
const X = require('./HONASA.ctx');
const { C, D, F, A, n0, n1, pc, Q1, FY26, FY25, G, b, rup, ix, price, OIN } = X;
const ch = (a, c) => pc((c / a - 1) * 100), SCORE = ['', 'Weak', 'Below average', 'Average', 'Strong', 'Very strong'], O = D.ownership, E = C.esop;
const cfo3 = ['FY24', 'FY25', 'FY26'].reduce((t, y) => t + A.cfo[ix(y)], 0), ebitda3 = ['FY24', 'FY25', 'FY26'].reduce((t, y) => t + A.ebitda[ix(y)], 0);
const vcPct = 14.8 + 3.44 + 3.29 + 2.12;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a strong digital brand-building machine and two proven brands, but low entry barriers, a young distribution system and no cost edge; a narrow moat at best',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard (1 = weak, 5 = very strong)', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat.map(m => [m.k, `${m.score} (${SCORE[m.score]})`, rup(m.v)]), source: 'GAM Research from company presentations, calls, AR FY26, Investor Day and broker notes' } },
    { callout: '**Verdict: a capability, not yet a moat.** Honasa has shown twice that it can build a ₹1,000 cr brand from nothing in under a decade, and that is rare in Indian FMCG. But the capability is learnable and is being learned: HUL bought Minimalist, Marico and others run digital brands, and new D2C names launch every month. Its products are made by contract manufacturers anyone can hire, it spends three times what incumbents spend on advertising to hold share, and its offline network is two years old. The returns (ROE ~15% in FY26, ~23% by FY29E on our numbers, both held down by cash) are good, not franchise-grade. If there is a moat, it is The Derma Co\'s scientific positioning and the data engine behind the brands; neither is proven through a downturn.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: `Q1FY27: the best quarter yet (revenue +27%, +32% like-for-like; EBITDA ₹${Q1.ebitda} cr), helped by summer and a one-off ESOP reversal; management keeps its five-year plan and calls FY27 a year "better than" the high-teens CAGR`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue (reported)', n0(Q1.revenueLy), n0(Q1.revenue), `${ch(Q1.revenueLy, Q1.revenue)}; like-for-like ₹${Q1.revenueLfl} cr (+${Q1.lflGrowth}%); volume +${Q1.uvg}%`],
      ['Gross margin', `${Q1.grossMarginLy}%`, `${Q1.grossMargin}%`, '−150bp: packaging inflation; price increases taken late in Q1'],
      ['Advertising (% of revenue)', `${Q1.adSpendLy} (${Q1.adPctLy}%)`, `${Q1.adSpend} (${Q1.adPct}%)`, `${ch(Q1.adSpendLy, Q1.adSpend)} in rupees, −280bp as a share`],
      ['Staff cost', n0(Q1.employeeLy), n0(Q1.employee), `${ch(Q1.employeeLy, Q1.employee)}; includes a one-off ESOP reversal`],
      ['Other expenses', `${Q1.otherExpensesLy} (${Q1.otherPctLy}%)`, `${Q1.otherExpenses} (${Q1.otherPct}%)`, 'Settlement netting and scale'],
      { hl: true, cells: ['**EBITDA (margin)**', `**${Q1.ebitdaLy} (${Q1.ebitdaMarginLy}%)**`, `**${Q1.ebitda} (${Q1.ebitdaMargin}%)**`, `**+141%; ~12.5% normalised (one-off ${Q1.oneOffBp}bp, seasonality ~50bp)**`] },
      ['Other income / depreciation / finance cost', `${Q1.otherIncomeLy} / 11 / 3`, `${Q1.otherIncome} / ${Q1.dep} / ${Q1.finance}`, ''],
      ['Profit after tax', n0(Q1.patLy), n0(Q1.pat), `${ch(Q1.patLy, Q1.pat)}; tax rate 24%; cash generated ₹${Q1.cashGenerated} cr`],
      ['Brands', '', '', `Mamaearth ${Q1.mamaearth}; younger brands ${Q1.younger}; The Derma Co ₹${Q1.tdcArr} cr ARR; Reginald Men ₹${Q1.btmArr} cr+ ARR`],
      ['Channels', '', '', `E-commerce ${Q1.ecom}; GT secondary ${Q1.gtSecondary}; MT offtake ${Q1.mtOfftake}; focus categories ${Q1.focusShare}% of sales`],
    ], source: 'Q1FY27 presentation and call (13-Aug-2026); Screener.in' } },
    { exhibit: { type: 'table', title: 'What management said (to 30-Sep-2026)', head: ['Topic', 'Statement', 'When'], wide: [1], rows: C.guidance.items.map(g => [g.k, rup(g.v), g.when]), source: 'Q4FY26 call (21-May-2026), Investor Day (10-Jun-2026), Q1FY27 call (13-Aug-2026); AR FY26' } },
    { callout: `**Why it matters.** Q1 answered the two questions the market asked after 2024: can Mamaearth grow again (high-teens), and can brands beyond it scale (The Derma Co at ₹1,000 cr). It did not answer the margin question: strip out the ESOP reversal and seasonality and Q1 was ~12.5%, and Kotak's analyst asked on the call why full-year guidance looked conservative; the CFO's answer was that growth comes first and Q2 is seasonally weaker. Our FY27E margin of {{F.ebitdaMargin.0|pct}} needs ~11.7% for the remaining nine months. The stock rose to ₹503 after the results (14-Aug), then fell to ₹${n0(price)} by 30 September as venture investors sold ~1.4 crore shares in a block deal on 29 September.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: profit turns into cash (₹${n0(cfo3)} cr of operating cash flow vs ₹${n0(ebitda3)} cr of EBITDA over FY24-26), but a third of FY26 profit before tax was treasury income, ESOP charges swing, and reported revenue changed definition mid-year`,
  blocks: [
    { exhibit: { type: 'table', title: 'What is in reported profit (₹ crore, consolidated)', head: ['Item', 'FY25', 'FY26', 'Treatment'], wide: [3], rows: [
      ['Treasury income (interest, fund gains)', n1(OIN.fy25.investments + OIN.fy25.deposits + OIN.fy25.fvGain + OIN.fy25.saleGain), n1(X.treasuryInc26), `Real and recurring while the cash is there (${n1(X.yield26)}% on ~₹1,058 cr average); forecast at 7.0% / 6.75% on the model's cash, not held flat`],
      ['Share-based pay (non-cash, in staff cost)', n1(E.chargeFy25), n1(E.chargeFy26), 'Recurring (milestone ESOPs at ₹10 exercise price); Q1FY27 had a one-off reversal. Kept in our EPS and in the valuation history; a "before ESOP" view is a sensitivity'],
      ['Exceptional items', '–', `−${n1(FY26.exceptional)}`, 'Labour-code past-service cost (FY26): immaterial; excluded from nothing'],
      ['Settlement netting (revenue only)', '–', `−${FY26.settlementImpact}`, 'Logistics cost netted off revenue from Q2FY26; profit unchanged; like-for-like growth shown alongside'],
      ['Deferred-tax credit', '−10.8', '−3.0', 'FY25 tax rate 19%, FY26 22%; we use 25%'],
      ['Receivable provisions (net charge)', '12.4', '1.8', `₹22.6 cr of credit-impaired receivables fully provided at Mar-26 (₹24.1 cr a year earlier)`],
    ], source: 'AR FY26 consolidated notes 12, 22, 24, 27, 30, 37, 46; Q4FY26 presentation' } },
    { pair: [
      { type: 'column', title: `Cash from operations vs EBITDA: ₹${n0(cfo3)} cr vs ₹${n0(ebitda3)} cr over FY24-FY26`, unit: '₹ crore (Screener; operating cash flow excludes interest received)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'EBITDA', values: ['FY24', 'FY25', 'FY26'].map(y => A.ebitda[ix(y)]), fmt: 'num' }, { name: 'Cash from operations', values: ['FY24', 'FY25', 'FY26'].map(y => A.cfo[ix(y)]), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: `Share-based pay: ₹${n1(E.chargeFy25)} cr (FY25) to ₹${n1(E.chargeFy26)} cr (FY26), ${n1(E.chargeFy26 / FY26.pbt * 100)}% of FY26 profit before tax`, unit: '₹ crore (AR FY26 note 27)', x: ['FY25', 'FY26'], series: [{ name: 'Share-based pay', values: [E.chargeFy25, E.chargeFy26], fmt: 'n1' }], labels: 'all', source: 'AR FY26' },
    ] },
    { callout: `**Accounting flag: AMBER.** The audit opinion (S.R. Batliboi, EY network) is unmodified and cash conversion is good. Three things deserve attention. (1) ${Math.round(FY26.otherIncome / FY26.pbt * 100)}% of FY26 profit before tax was other income, mostly treasury: operating profit is smaller than the headline. (2) The ESOP charge quadrupled in FY26 and then partly reversed in Q1FY27, so quarterly margins move for reasons unrelated to trading. (3) Reported revenue changed definition from Q2FY26 (Flipkart netting); the company publishes like-for-like figures, but growth rates in FY26-Q1FY27 need care. The auditor also noted that the edit log was not enabled throughout the year in four applications (price master, distribution management, point of sale). None of this suggests profit is overstated; it says the margin to watch is EBITDA before treasury income, on a consistent revenue base.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `**The founders control the company.** At June 2026 promoters held ${n1(O.promoters)}% (Varun Alagh ${O.named[0].pct}% and Ghazal Alagh ${O.named[1].pct}% at March 2026; Varun added 18.5 lakh shares in FY26). Foreign institutions owned ${n1(O.fii)}%, Indian institutions ${n1(O.dii)}% and others ${n1(O.public)}% across ${n0(O.shareholders)} holders. **The venture investors are leaving in stages.** Named holders at March 2026 included Peak XV Partners (14.83%; 14.8% at June, with a nominee director), ICICI Prudential Life (8.44%), Sequoia Capital Global Growth Fund III (3.45%), Sofina (3.29%), Stellaris (2.12%), Franklin Templeton (1.90%), Iroha/Arohi (3.62%) and HDFC Life (1.29%). The four venture funds alone held ~${n1(vcPct)}% on the latest figures (Peak XV and Sequoia at June, Sofina and Stellaris at March 2026). They sold 10.9% in one block in September 2024 (₹1,763 cr at ₹500) and again on 29 September 2026, when ~1.4 crore shares (~4.4%, ₹643 cr) changed hands; Peak XV, Sequoia and Redwood Trust were named as likely sellers, and the stock closed the month at ₹${n0(price)} against ₹466.50 on 28 September.` },
  ...base.blocks,
  { callout: '**What it means:** the founders\' ~35% is stable and aligned (they run the company and draw modest pay). The supply overhang is not: ~20% of the company sits with funds whose job is to sell, and each sale so far has come at a discount and knocked the price for weeks. Domestic institutions (insurers, mutual funds) have been the buyers. We do not adjust value for it, but it caps the stock near-term.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: founder-led, transparent about mistakes and modestly paid; a small board, a deep-discount ESOP scheme, one write-off and one abandoned deal in five years',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Grade', 'Evidence'], wide: [2], rows: [
      ['Management', 'GREEN', 'Founders Varun Alagh (Chairman and CEO) and Ghazal Alagh (Chief Innovation Officer) since 2016; CFO Raman Preet Sohi. Candid about the 2024 mistakes on the Q2FY25 call; recent hires for new businesses (cosmetics, nutraceuticals)'],
      ['Board', 'AMBER', rup(G.board) + '. Three independents out of six; the founder is both chairman and CEO'],
      ['Pay', 'GREEN', `Key managers ₹${n1(G.pay.kmpTotal)} cr in FY26 (₹${n1(G.pay.kmpTotalFy25)} cr in FY25): Varun Alagh ₹${n1(G.pay.varun)} cr (${G.pay.varunRatio}x the median employee, +${G.pay.varunRaise}%), Ghazal Alagh ₹${n1(G.pay.ghazal)} cr (+${G.pay.ghazalRaise}%), CFO ₹${n1(G.pay.cfo)} cr; ~7% of profit`],
      ['ESOPs and dilution', 'AMBER', `${n0(E.grantedFy26 / 1e5)} lakh options granted in FY26 at a ₹${E.grantPrice} exercise price (50% time, 50% performance vesting); ${n1(E.outstandingMar26 / 1e5)} lakh outstanding in that plan at Mar-26; ₹${n1(E.chargeFy26)} cr charge. Dilution is small (diluted EPS ₹${E.dilutedEps} vs ₹${E.basicEps}) but options are near-free shares`],
      ['Related parties', 'GREEN', rup(G.rpt)],
      ['Capital allocation', 'AMBER', 'Momspresso written off (₹155 cr, FY23); Fluence abandoned at closing (Aug-2026); Reginald Men working; first dividend and a 25-75% payout policy; ₹1,040 cr of cash with no stated limit on acquisitions'],
      ['Disclosure and audit', 'AMBER', `${rup(G.auditor)}. No revenue by brand or channel; growth words ("double-digit", "40%+") instead of numbers`],
      ['Litigation', 'GREEN', rup(G.rsm)],
    ], source: 'AR FY26 (board report, corporate governance report, notes 15, 33, 36, 37, 49); call transcripts; ESOP filings' } },
    { callout: '**Bottom line: acceptable, with two things to watch.** Nothing here resembles the governance problems we flag elsewhere: no promoter loans, no family businesses on the other side of contracts, an EY-network auditor and unusually candid management commentary. What a minority holder should watch is capital allocation (a large cash pile and an appetite for acquisitions, with one costly miss) and disclosure (the company that tracks every distributor\'s stock does not tell shareholders how big each brand is). We grade governance AMBER and do not adjust the multiple for it.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
