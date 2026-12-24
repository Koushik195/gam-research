// CAMS report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CAMS.ctx');
const { C, A, b, n0, n1, Q1, FY26, SA, SQ } = X;
const P = C.profile, R = C.regulation, kf = C.rivals.kfin, f26 = SA.find(a => a.fy === 'FY26');
const mix = f26.nonMfMix, pct = v => Math.round(v / f26.rev * 1000) / 10;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'The back office of two-thirds of India\'s mutual-fund money, paid a sliver of every rupee it services',
  blocks: [
    { p: `CAMS is a registrar and transfer agent (RTA): fund houses outsource to it the record of who owns which units, the processing of every purchase, redemption and SIP instalment, investor statements, KYC checks, distributor commission payments and compliance reporting. It serviced **${P.mktSharePct}% of the industry's average AUM** in Q1FY27 (₹${P.qaaumTn} trillion of ₹${P.industryQaaumTn} trillion) for ${P.clients} fund houses, including ${P.top15}, through ${P.serviceCentres} service centres and ~${n0(P.headcountJun26)} people; it handled ${n1(P.txnMnQ1)} mn transactions in the quarter (deck). The only other RTA of scale is KFin Technologies, which services most of the rest.` },
    { p: `**How it is paid.** Three streams (FY26): **asset-based fees** ${pct(f26.assetRev)}% of revenue, a fee on the AUM each fund house has with CAMS that falls in slabs as the fund house grows ("telescopic" pricing); about ${f26.assetYieldBps.toFixed(2)} bps (0.02%) a year in FY26; **non-asset MF fees** ${pct(f26.nonAssetRev)}%, per-transaction charges for new fund offers, paper processing and the like; and **non-MF businesses** ${pct(f26.nonMfRev)}%: KYC registration (CAMSKRA), payments (CAMSPay), alternative-fund services, the insurance repository, analytics (Think360.ai) and smaller ventures (account aggregator, pension record-keeping, GIFT City). Non-MF revenue grew 17% in FY26 and ${Q1.nonMfGrowth}% in Q1FY27, but at a 13-17% EBITDA margin (call) against ~52% for the MF business in Q1FY27 (our arithmetic: company EBITDA less non-MF at 13%).` },
    { pair: [
      { type: 'hbar', title: 'Revenue by stream, FY26', unit: '% of revenue from operations (₹1,516 cr)', x: ['MF asset-based', 'MF non-asset (transactions)', 'Payments (CAMSPay)', 'Alternatives (AIF/PMS)', 'KYC registration (KRA)', 'Insurance repository', 'Think360.ai analytics', 'Other non-MF'], series: [{ name: 'Share', values: [pct(f26.assetRev), pct(f26.nonAssetRev), mix.CAMSPay, mix.AIF, mix.KRA, mix.CAMSRep, mix.Think360, mix.Others], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 deck p.21; Emkay (5-Aug-2026) exhibit 1' },
      { type: 'column', title: 'Serviced AUM: ₹56 tn, two-thirds of the industry', unit: 'CAMS-serviced quarterly average AUM (₹ trillion)', x: SQ.map(q => q.q), series: [{ name: 'QAAUM', values: SQ.map(q => q.qaaumTn), fmt: 'n1' }], labels: 'all', source: 'MOSL (4-Aug-2026); Q1FY27 deck' },
    ] },
    { callout: `**Why the model works, and its limit.** Switching registrar means migrating decades of investor records, so fund houses rarely move: CAMS's share has stayed near 67-68% ("68%, I\'ve said this many times in the past", Q4FY26 call). But the fund houses know this, they are few (${P.clients} clients), and they negotiate hard at renewal: in FY25-26 the large ones reset prices, and the asset-based yield fell ~10% in a year. CAMS's revenue therefore tracks AUM, less a steady leak in price.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Chennai data-processing firm to a widely held listed company with no promoter',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'AR FY26; Q1FY27 deck; Q4FY26 and Q1FY27 calls; Screener shareholding' } },
    { p: `**Effect on the numbers.** The 1:5 split effective 5-Dec-2025 multiplied the share count by five (to ${n1(FY26.sharesMar26)} cr at Mar-2026); every per-share figure in this report, including the price history, is on the post-split basis. FY26 EPS ₹${X.n2(A.eps[b])} (profit to owners), dividend ₹${FY26.dps}. Small minority interests (Think360.ai, Fintuple) make total profit slightly different from profit to owners (FY26: ₹${n1(FY26.patTotal)} cr vs ₹${n1(FY26.pat)} cr); we use profit to owners throughout. The KRA acquisition from NSE (₹7 cr) is small.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `A ₹${P.industryQaaumTn} trillion mutual-fund industry growing ~15% a year, served by two registrars`,
  blocks: [
    { p: `Industry quarterly average AUM was ₹${P.industryQaaumTn} trillion in Q1FY27, up ${P.industryGrowth}% in a year; equity AUM ₹${P.industryEqTn} trillion, +${P.industryEqGrowth}% (CAMS deck, AMFI data). SIP collections on CAMS's platform grew ${P.sipGrowth}% against ${P.industrySipGrowth}% for the industry, and unique investors ${P.uniqueGrowth}% against ${P.industryUniqueGrowth}%. The RTA market is a duopoly: CAMS and KFin. Fund houses can and do move between them, mostly when a new AMC chooses its first registrar or at contract renewal; CAMS says it is selective with new fund houses ('our endeavor is to go after logos that we believe are great fits into the scale play', Q4FY26 call); six new AMCs went live with it in FY26 and four more (ASK, Carnelian, Oaklane, Neo) are due before December 2026 (Q1FY27 call). Outside mutual funds it claims ~40% of the insurance repository market, ~50% of outsourced AIF administration and second place among KYC registration agencies (Q4FY26 call). Regulation reaches CAMS through its clients: when SEBI cuts what funds may charge investors, fund houses press their suppliers.` },
    { exhibit: { type: 'table', title: 'Rule and price changes that matter for CAMS', head: ['Date', 'What changed', 'Source wording'], wide: [1, 2], rows: R.map(r => [X.shortDate(r.date), r.what, r.wording]), source: 'Business Today (17-Dec-2025); Business Standard (16-Jan-2026); Q1FY27 call (4-Aug-2026); AR FY26' } },
    { callout: `**The rival.** ${kf.note}. On 30-Sep-2026 KFin closed at ₹${n0(kf.close30Sep)} (${n1(X.PR.KFINTECH.pe)}x trailing earnings against CAMS's ${n1(X.PR.CAMS.pe)}x): the market pays more for the smaller registrar than for CAMS's share of the larger pool.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the savings boom reach CAMS? Yes in volumes; price takes part of it back',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwind vs what CAMS captured (year to Jun-2026)', head: ['Measure', 'Industry', 'CAMS', 'Verdict'], rows: [
      ['Average AUM', `+${P.industryGrowth}%`, `+${P.qaaumGrowth}% (share ${P.mktSharePct}%)`, 'In line; share edged down from ~68%'],
      ['Equity AUM (the higher-fee part)', `+${P.industryEqGrowth}%`, `+${P.eqGrowth}%`, 'Ahead'],
      ['SIP collections', `+${P.industrySipGrowth}%`, `+${P.sipGrowth}% (₹${n0(P.sipCollectionsCr)} cr in the quarter)`, 'Ahead'],
      ['Unique investors', `+${P.industryUniqueGrowth}%`, `+${P.uniqueGrowth}% (${P.uniqueInvestorsMn} mn)`, 'Ahead'],
      ['MF asset-based revenue', '–', `+${Q1.assetRevGrowth}%`, 'Behind AUM: fee per rupee −3%'],
      ['Total revenue', '–', `+${Q1.revenueGrowth}%`, 'Transaction fees fell; non-MF +28%'],
    ], source: 'Q1FY27 deck pp.6-12 (AMFI-based); Emkay (5-Aug-2026) exhibit 1' } },
    { callout: '**Verdict: the tailwind reaches CAMS in full on volume** (its client base is weighted to the large retail-equity fund houses that are growing fastest), **but only about three-quarters of it reaches revenue**, because the fee per rupee keeps falling as clients grow into cheaper slabs. Revenue grows ~2-3 points slower than serviced AUM in a normal year (our view).' },
  ],
};

module.exports = { business, history, industry, tailwind };
