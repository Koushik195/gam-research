// NMDC report, part 4: Q1FY27 and momentum, earnings quality, ownership, governance, forecasts vs street.
const X = require('./NMDC.ctx');
const { C, D, F, A, AS, b, n0, n1, pc, pc1, ttmOI, oiRows, ST, owcAdd } = X;
const Q = C.q1fy27, G = C.guidance, Y = C.fy26.standalone, R = C.receivables, K = C.contingentJun26;
const yoy = (a, p) => pc1((a / p - 1) * 100);
const MO = ST.find(s => s.broker === 'Motilal Oswal'), IC = ST.find(s => s.broker.startsWith('ICICI')), JM = ST.find(s => s.broker === 'JM Financial');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: record output, flat sales and EBITDA; prices cut in Jul-Aug',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Production (MT)', n1(Q.productionPrevMt), n1(Q.productionMt), yoy(Q.productionMt, Q.productionPrevMt)],
      ['Sales (MT)', n1(Q.salesPrevMt), n1(Q.salesMt), yoy(Q.salesMt, Q.salesPrevMt)],
      ['Realisation (₹/t)', n0(Q.realisationPrev), n0(Q.realisation), yoy(Q.realisation, Q.realisationPrev)],
      ['Revenue from operations (₹ cr)', n0(Q.revenuePrev), n0(Q.revenue), yoy(Q.revenue, Q.revenuePrev)],
      ['Royalty, additional amount and levies (₹ cr)', n0(Q.leviesPrev), n0(Q.royaltyAndLevies + Q.additionalAmount), yoy(Q.royaltyAndLevies + Q.additionalAmount, Q.leviesPrev)],
      ['EBITDA, before other income (₹ cr, consolidated)', n0(Q.ebitdaScreenerPrev), n0(Q.ebitdaScreener), yoy(Q.ebitdaScreener, Q.ebitdaScreenerPrev)],
      ['EBITDA per tonne sold (₹)', '2,152', '2,104', '−2%'],
      { hl: true, cells: ['**Net profit (₹ cr)**', `**${n0(Q.patPrev)}**`, `**${n0(Q.pat)}**`, `**${yoy(Q.pat, Q.patPrev)}**`] },
    ], source: 'Q1FY27 deck (14-Aug-2026); Q1FY27 filing via Indian Masterminds; Screener.in (consolidated EBITDA)' } },
    { bullets: [
      '**Mined a lot, sold a little more.** Production +26% (all four complexes up; Kirandul +48%), sales +2%: Kumaraswamy sold 0.8 MT against 1.76 MT a year earlier. Unsold ore went to stock (₹1,094 cr inventory credit), and royalty, paid on dispatch from the mine, rose 30%.',
      '**Price helped, levies took it back.** Realisation +4% to ₹5,548, but royalty and the additional amount rose ₹652 a tonne (Nuvama), so EBITDA per tonne fell slightly to ~₹2,100. Nuvama saw a miss against its estimate (₹2,470 cr vs ₹2,620 cr); JM and MOSL called it in line.',
      '**Since then:** list prices cut in July and August (lump ₹5,700 → ₹5,250), lump raised to ₹5,400 in September; August production +21% (4.07 MT), sales +6% (3.58 MT); Apr-Aug sales +2%. The slurry pipeline and Nagarnar pellet plant were commissioned in late September. Receivables from NSL and RINL were broadly flat in the quarter at ~₹11,160 cr.',
    ] },
    { exhibit: { type: 'table', title: 'What management said on 1-Jun-2026 (Q4FY26 call)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['FY27 volume', `${G.productionFY27Mt} MT production (${G.productionFY27NmdcMt} MT NMDC + ${G.nclFY27Mt} MT NCL); 100 MT by FY30`],
      ['Prices and margin', `Prices ${G.pricing}; EBITDA margin ${G.ebitdaMarginCompany}`],
      ['Capex', `FY27 ${G.capexFY27}; ${G.capexLater}; overseas acquisitions ${G.acquisitionsFY27}`],
      ['Evacuation', G.railDoubling],
      ['Coal', G.coal],
      ['Wages and cost', `${G.wages}. ${G.cost}`],
      ['Balance sheet', G.leverage],
    ], source: 'Q4FY26 earnings call transcript (call 1-Jun-2026, filed 3-Jun-2026). No Q1FY27 call transcript was filed in our sources.' } },
    { callout: `**Why it matters:** NMDC gives volume and capex guidance, not earnings guidance, and its 42-43% "EBITDA margin" includes other income. Our FY27E EBITDA of ₹{{F.ebitda.0|num}} cr assumes ${AS.build.qty[0]} MT at ~₹${n0(AS.build.ebitdaPerT[0])} a tonne: below the 60 MT production guide (sales lag production, NCL is outside our numbers) and below Q1's ₹2,104 a tonne because prices fell after Q1.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean cash business, but related-party dues and trading noise',
  blocks: [
    { bullets: [
      `**Receivables from two state steelmakers.** NSL owed ₹${n0(R.nslJun26)} cr and RINL ₹${n0(R.rinlJun26)} cr at Jun-2026 (₹${n0(R.totalJun26)} cr, ~₹13 a share), against ECL provisions of ₹${n0(R.nslEcl)} cr and ₹${n0(R.rinlEcl)} cr. Revenue is booked on supply; the cash comes later (NSL ~₹100 cr a month; RINL on discounted bills that NMDC is liable for). Operating cash flow was only ${Math.round(A.cfoToPat[b - 1])}% of profit in FY25 and ${Math.round(A.cfoToPat[b])}% in FY26 (Screener).`,
      `**FY26 revenue was inflated by trading.** ₹${n0(Y.hrCoilTrading)} cr of HR-coil sales bought from NMDC Steel for ₹${n0(Y.purchaseHrCoil)} cr: 13% of revenue, ~0.2% of profit. It made FY26 revenue growth (+34%) and margin (28.9%) look worse and better than they were; we model none of it.`,
      `**Other income is mostly interest.** ₹${n0(Y.otherIncome)} cr (standalone) in FY26: ₹${n0(Y.interestOnDeposits)} cr on bank deposits, ₹${n0(Y.interestOtherFinAssets)} cr on other financial assets, ₹${n0(Y.otherNonOperatingIncome)} cr of other non-operating income. We forecast ₹${oiRows.map(r => n0(r.total)).join(' / ₹')} cr for FY27-29E against ₹${n0(A.otherIncome[b])} cr in FY26 and ₹${n0(ttmOI)} cr in the year to Jun-26, falling as cash goes into capex.`,
      '**One-offs in history.** FY23 profit includes a ₹1,242 cr exceptional gain (₹928 cr after tax) and FY24 a ₹284 cr exceptional charge (Screener). Our P/E history is shown on both reported and pre-exceptional EPS.',
      `**Contingent liabilities ₹${n0(K.total)} cr (Jun-2026)**, of which the Karnataka tax ₹${n0(K.karnatakaTax)} cr (now largely neutralised by the MMDR Amendment Act 2026), NSL and RINL dues, a ₹${n0(K.commonCause)} cr Common Cause demand (sub judice) and a ₹${n0(K.rtpPenalty)} cr penalty on dispatches in 2024. The Legacy Iron Ore investment (₹443 cr) is carried above its ₹295 cr market value.`,
    ] },
    { callout: '**Accounting flag: AMBER.** Unqualified audits (C&AG-appointed auditors) and simple accounts, but ~₹11,000 cr of related-party (same-owner) receivables with thin provisions, a recourse bill-discounting arrangement and large contingencies. Profit is real; the cash conversion depends on two state steel companies.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India (Government) owns ${OH.categories.promoters}% (Jun-2026), unchanged for years. Foreign portfolio investors own ${OH.categories.fii}% (9.9% in Dec-2023), domestic institutions ${OH.categories.dii}% (LIC alone ${OH.named[1][1]}%) and individuals and others ${OH.categories.public}% across ${n0(OH.shareholders)} shareholders. Nothing is pledged.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), source: OH.src } },
  { callout: '**Our read:** the Government is owner, regulator (leases, export duty, levies) and the owner of NMDC\'s two problem debtors (NSL, RINL). It has kept a 41-46% payout and has not sold NMDC stock recently, but it also steers NMDC into policy projects (critical minerals abroad, coal, a branded-ore yard) and into supporting sister companies. An OFS is always possible (the Government sold Coal India stock in May-2026).' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: clean books, a board short of independents, sister-company exposure',
  blocks: [
    { p: `Management: ${C.management.map(m => `${m.name}, ${m.role}`).join('; ')}. Directors are appointed by the Ministry of Steel.` },
    { verdicts: [
      ['Audit and accounts', 'Moderate', D.governance.audit, 'No red flags; contingencies need watching.'],
      ['Board independence', 'Weak', D.governance.board, 'Minority shareholders have little voice.'],
      ['Related parties', 'Watch', D.governance.relatedParty, 'NMDC\'s cash is used to support sister PSUs.'],
      ['Capital allocation', 'Watch', 'Payout 41% in FY26; capex to jump to ₹6,000-10,000 cr a year; ₹2,000-3,000 cr of overseas acquisitions; gold venture only broke even', 'Core expansion sensible; diversification unproven.'],
      ['Disclosure', 'Moderate', 'Quarterly decks with production, sales and prices by mine; monthly volumes; no Q1FY27 call transcript filed; segment EBITDA not given', 'Adequate for a miner.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, auditor report); company decks; Q1FY27 filing' },
  ],
};

const gap = (g, s) => Math.round((g / s - 1) * 100);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, in line with the street on EBITDA',
  blocks: [
    { p: `Revenue comes from the business-line build (ore sold ${AS.build.qty.join(' / ')} MT at ₹${AS.build.realisation.map(n0).join(' / ₹')} a tonne; pellets ${AS.build.pelletMt.join(' / ')} MT; coal ${AS.build.coalMt.join(' / ')} MT), EBITDA from EBITDA per tonne by line, capex of ₹${AS.capex.map(n0).join(' / ₹')} cr, depreciation at ${AS.depRateOnGrossBlock}% of gross block, other income from 6.5% on cash plus built non-treasury items, tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%. One engine limit matters here: the model grows working capital with revenue (47% of FY26 revenue, mostly the NSL and RINL dues), adding ₹${n0(owcAdd)} cr over FY27-29E. We expect those dues to fall, so our net cash is conservative; the valuation chapter shows the effect.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates. FY26 revenue includes ₹3,961 cr of HR-coil trading.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'MOSL', 'ICICI Direct', 'JM', 'GAM FY28E', 'MOSL', 'ICICI Direct', 'JM'], rows: [
      ['Ore sold (MT)', n1(AS.build.qty[0]), n1(MO.volumeMt.FY27E), n1(IC.volumeMt.FY27E), n1(JM.volumeMt.FY27E), n1(AS.build.qty[1]), n1(MO.volumeMt.FY28E), n1(IC.volumeMt.FY28E), n1(JM.volumeMt.FY28E)],
      { hl: true, cells: ['**EBITDA (₹ cr)**', '**{{F.ebitda.0|num}}**', n0(MO.ebitda.FY27E), n0(IC.ebitda.FY27E), n0(JM.ebitda.FY27E), '**{{F.ebitda.1|num}}**', n0(MO.ebitda.FY28E), n0(IC.ebitda.FY28E), n0(JM.ebitda.FY28E)] },
      ['GAM EBITDA vs broker', '', pc(gap(F.ebitda[0], MO.ebitda.FY27E)), pc(gap(F.ebitda[0], IC.ebitda.FY27E)), pc(gap(F.ebitda[0], JM.ebitda.FY27E)), '', pc(gap(F.ebitda[1], MO.ebitda.FY28E)), pc(gap(F.ebitda[1], IC.ebitda.FY28E)), pc(gap(F.ebitda[1], JM.ebitda.FY28E))],
      ['Net profit (₹ cr)', '{{F.pat.0|num}}', n0(MO.pat.FY27E), n0(IC.pat.FY27E), '–', '{{F.pat.1|num}}', n0(MO.pat.FY28E), n0(IC.pat.FY28E), '–'],
    ], source: 'MOSL 1QFY27 note (14-Aug-2026, via DSIJ); ICICI Direct company update (17-Aug-2026, via DSIJ); JM Financial (1-Jun-2026, pre-Q1). PL\'s FY28E EBITDA is ₹13,685 cr on 62.9 MT (2-Jun-2026).' } },
    { callout: `Our EBITDA sits inside the street's range: a little more volume than ICICI Direct and less than MOSL and PL, at a similar EBITDA per tonne. Profit grows ~${Math.round((Math.pow(F.pat[2] / A.pat[b], 1 / 3) - 1) * 100)}% a year over FY26-29E, slower than EBITDA, because depreciation rises with the capex and other income falls as cash is spent.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
