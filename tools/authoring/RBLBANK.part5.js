// RBL Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./RBLBANK.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, tpMed, tpAvg, tpHi, tpLo, HS, Q1, roeTw27, ciF, ppopF } = X;
const OW = D.ownership;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `Until March 2026 RBL had no promoter: domestic institutions held ${OW.prior.dii}%, foreign investors ${OW.prior.fii}% and the public ${OW.prior.public}%. In the June 2026 pattern Emirates NBD Bank (P.J.S.C) held ${OW.promoter}% as promoter; foreign portfolio investors ${OW.fii}%, domestic institutions ${OW.dii}% and the public ${OW.public}%. The fall in institutional percentages is mostly dilution by the 92.9 cr new shares (existing holders' ~62 cr shares became 40% of the bank); whether any of them also sold is not visible in the category data and we do not infer it. Total foreign holding is 70.5% (company).` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding by category (%)', head: ['Category', 'Mar-2026', 'Jun-2026'], rows: [['Promoter (Emirates NBD)', '0.0', n1(OW.promoter)], ['Foreign portfolio investors', n1(OW.prior.fii), n1(OW.fii)], ['Domestic institutions', n1(OW.prior.dii), n1(OW.dii)], ['Public and others', n1(OW.prior.public), n1(OW.public + OW.government)]], source: 'BSE shareholding patterns via Screener.in; Q1FY27 presentation p14. Named holders above 1% other than ENBD not captured (gap).' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a steadier bank since 2022, now run under a foreign parent',
  blocks: [
    { p: 'In December 2021 the RBI appointed its chief general manager Yogesh K Dayal as an additional director on RBL\'s board for two years; the RBI said it makes such appointments when it feels a board needs closer support on regulatory or supervisory matters (as reported by Business Today, 25-Dec-2021). The same weekend the then MD & CEO Vishwavir Ahuja went on leave (Rajeev Ahuja was named interim CEO). R. Subramaniakumar, former MD of Indian Overseas Bank, took over in June 2022 and was re-appointed for 2025-2028 (RBI approval). Since June 2026 ENBD has five non-executive nominee directors; a new CFO (Bhavin Lakhpatwala), Chief Risk Officer designate and Head of Internal Audit joined in 2026.' },
    { verdicts: [
      ['Owner', 'Moderate-Strong', 'ENBD 60%, AAA-rated parent; RBL is now a subsidiary of a foreign bank.', 'Strong support; minority holders depend on the parent\'s priorities (branch merger terms, dividends, related-party business).'],
      ['Regulatory history', 'Weak', 'RBI-appointed director Dec-2021 to Dec-2023; CEO exit the same weekend.', 'Past, but recent; the stock traded below book for most of FY22-FY25.'],
      ['Management', 'Moderate', 'Stable CEO since 2022; repeated optimism on card normalisation; three senior hires in 2026.', 'Credible on balance sheet repair, less so on card credit-cost timing.'],
      ['Disclosure', 'Moderate-Strong', 'NPA movement by book, card and JLG pages, deposit granularity, ratings.', 'Missing: card book size and yields by product (we infer).'],
      ['Related parties', 'Watch', 'Branch amalgamation with ENBD at ₹280 a share; GIFT City and trade-corridor business with the parent.', 'Terms should be checked when announced.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: AMBER)', source: 'Business Today (25-Dec-2021); Business Standard (11-Jun-2022); NSE filing (16-Dec-2024); Q1FY27 presentation p4 and call' },
    { callout: '**Our view: AMBER.** The RBI episode is in the past and the bank has been run conservatively since 2022, and a well-capitalised foreign parent lowers tail risk. But RBL\'s minority shareholders now sit under a controlling owner whose interests (a platform for its India business) may not always match theirs; the terms of the branch amalgamation will be the first test.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit more than triples by FY29E, but EPS only recovers and ROE stays ~6-7%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ average advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Company, Screener.in; GAM estimates. Pre-provision profit (NII + other income − opex): ₹${n0(ppopF[0])} / ${n0(ppopF[1])} / ${n0(ppopF[2])} cr FY27-29E; cost-to-income ${n1(ciF[0])}% / ${n1(ciF[1])}% / ${n1(ciF[2])}%. FY27E EPS on year-end shares (154.9 cr); FY27E ROE ~${n1(roeTw27)}% on time-weighted equity. FY24 credit cost not available.` } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'HSIE (17-Jul-2026)', 'Comment'], wide: [3], rows: [
      ['FY27E NII (₹ cr)', '{{F.nii.0|num}}', n0(HS.fy27.nii), 'HSIE credits the equity from June; the engine averages it over the year'],
      ['FY27E net profit (₹ cr)', '{{F.pat.0|num}}', n0(HS.fy27.pat), 'Our lower opex and credit cost offset lower NII'],
      ['FY28E net profit (₹ cr)', '{{F.pat.1|num}}', n0(HS.fy28.pat), 'We assume card losses normalise; HSIE is more cautious'],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', n2(HS.fy28.eps), 'HSIE EPS is lower on a different share basis'],
      ['FY28E ROA / ROE (%)', '{{F.roa.1|pct}} / {{F.roe.1|pct}}', `${HS.fy28.roaa}% / ${HS.fy28.roae}%`, 'Motilal Oswal: ROA ~1.5% by FY28E'],
      ['FY28E (adjusted) book per share (₹)', '{{F.bvps.1|n1}}', n1(HS.fy28.abvps), 'HSIE figure is adjusted book (less net NPA)'],
    ], source: 'HSIE Results Daily (18-Jul-2026) p5; Motilal Oswal (17/18-Jul-2026). Full forecast tables of other brokers were not available to us; no dated consensus (gap).' } },
    { callout: '**Where we differ:** our profit is a little above HSIE and below the ROA Motilal Oswal expects; the bigger difference with the Buy-rated brokers is the multiple (1.4x book) rather than earnings. Our book per share is close to theirs because the issue was at about book value.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: split between Buy and Reduce, targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `After Q1FY27 (17-Jul-2026) Motilal Oswal reiterated Buy at ₹425 (1.4x Mar-28E adjusted book) and ICICI Securities raised its target to ₹430 (~1.4x FY28E adjusted book, from 1.3x), both citing the equity's lift to margins and the card normalisation from H2FY27. HSIE kept Reduce at ₹290 (residual income, 0.9x Mar-28E adjusted book), arguing that a sub-par deposit franchise, no asset-side moat and high costs will keep ROE low. Elara's Accumulate at ₹345 (1.1x FY28E book, 27-Apr-2026) predates the quarter. The four targets average ₹${n0(tpAvg)} (median ₹${n0(tpMed)}), ${pc((tpMed / price - 1) * 100)} vs the 30-Sep close of ₹${n0(price)}: the stock has run past most of them.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ...D.critiques.map(([a, w]) => [a, w, a.startsWith('Sub-par') ? 'Agree: ROE stays below the cost of equity in our model to FY29E.' : a.startsWith('Card') ? 'Agree it is the swing factor; we assume normalisation but less than guided.' : a.startsWith('Margins') ? 'Agree: our NII ÷ advances falls again after FY28E.' : 'Agree; ENBD and AAA ratings help, but slowly.']),
      ['ENBD transforms the bank; it deserves a premium multiple', 'Motilal Oswal, ICICI Securities', 'The transformation is in funding and safety; we pay for it through the bank set\'s re-rating, not a separate premium.'],
    ], source: 'Broker notes (27-Apr to 20-Jul 2026); Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
