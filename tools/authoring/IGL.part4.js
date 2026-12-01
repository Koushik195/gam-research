// Indraprastha Gas report, part 4: Q1FY27 and momentum, earnings quality, ownership, governance, forecasts.
const X = require('./IGL.ctx');
const { C, D, F, A, AS, M, n0, n1, pc, pc1, b, ttmOI, liquid26, OIB, OI, bld, price, shares } = X;
const QQ = M.quarterly, qi = l => QQ.labels.indexOf(l), q0 = qi('Q1FY26'), q1 = qi('Q1FY27');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const SGq = X.SG.quarterly, v0 = SGq.find(q => q.q === 'Q1FY26'), v1 = SGq.find(q => q.q === 'Q1FY27');
const saEps = F.years.map((y, i) => F.eps[i] - OIB.assoc[i] / shares + OIB.assocDiv[i] * (1 - OIB.statutory / 100) / shares); // standalone-equivalent

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: volume +6%, EBITDA −42%, profit −44%: the worst quarter in our data',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Gas volume (MMSCM)', n0(v0.volume), n0(v1.volume), yoy(v1.volume, v0.volume)],
      ['  per day (mmscmd)', '9.13', '9.66', ''],
      ['  CNG (MMSCM)', n0(v0.cng), n0(v1.cng), yoy(v1.cng, v0.cng)],
      ['  PNG incl. natural gas to others (MMSCM)', n0(v0.png), n0(v1.png), yoy(v1.png, v0.png)],
      ['Revenue, net of excise (₹ cr)', n0(QQ.sales[q0]), n0(QQ.sales[q1]), yoy(QQ.sales[q1], QQ.sales[q0])],
      ['EBITDA excl. other income (₹ cr)', n0(QQ.ebitda[q0]), n0(QQ.ebitda[q1]), yoy(QQ.ebitda[q1], QQ.ebitda[q0])],
      ['EBITDA per scm (₹)', n1(QQ.ebitda[q0] * 10 / v0.volume), n1(QQ.ebitda[q1] * 10 / v1.volume), yoy(QQ.ebitda[q1] / v1.volume, QQ.ebitda[q0] / v0.volume)],
      ['Other income incl. associates (₹ cr)', n0(QQ.otherIncome[q0]), n0(QQ.otherIncome[q1]), yoy(QQ.otherIncome[q1], QQ.otherIncome[q0])],
      ['Depreciation (₹ cr)', n0(QQ.dep[q0]), n0(QQ.dep[q1]), yoy(QQ.dep[q1], QQ.dep[q0])],
      { hl: true, cells: ['**Net profit to owners (₹ cr)**', `**${n0(QQ.pat[q0])}**`, `**${n0(QQ.pat[q1])}**`, `**${yoy(QQ.pat[q1], QQ.pat[q0])}**`] },
      ['EPS (₹)', n1(QQ.eps[q0]), n1(QQ.eps[q1]), yoy(QQ.eps[q1], QQ.eps[q0])],
    ], source: 'Screener.in (consolidated); Q1FY27 and Q1FY26 calls; BOB Capital Markets Q1FY27 review (CNG/PNG split)' } },
    { bullets: [
      '**Gas cost did it.** Gas cost rose to ~₹43/scm (+23% y/y) as LNG force majeure in the West Asia crisis pushed IGL onto pool and spot gas and the rupee weakened; realisation rose only 11% despite price hikes. Standalone EBITDA ₹296 cr, PAT ₹186 cr.',
      '**Volume held up.** CNG +6% (ex-DTC +11%), new GAs +27%; ~1 lakh homes and 530 industrial/commercial customers added; capex ₹327 cr.',
      '**Associates weaker too:** consolidated profit ₹240 cr vs standalone ₹186 cr, so the associates added ~₹52 cr, against ~₹72 cr a year earlier.',
      '**Since the quarter:** further CNG price hikes (₹3.9/kg by September, per Motilal Oswal), but management said gas costs rose again from July.',
    ] },
    { exhibit: { type: 'table', title: 'What management has said, and how it turned out', head: ['When', 'What was said', 'What happened'], wide: [1, 2], rows: [
      ['31-Jul-2025 (Q1FY26 call)', 'Long-term EBITDA ₹7-8/scm; volume growth 6-8%', 'FY26 ₹5.5/scm; volume +4.5%'],
      ['13-Feb-2026 (Q3FY26 call)', 'Exit FY26 at ~10 mmscmd; add ~1 mmscmd a year; core capex ~₹1,250 cr in FY27', 'Q4FY26 9.69 mmscmd; Q1FY27 9.66'],
      ['May-2026 (Q4FY26, per Systematix)', 'FY27 exit 10.6 mmscmd; EBITDA ₹7-8/scm', 'Q1FY27 ₹3.4/scm (company basis)'],
      ['14-Aug-2026 (Q1FY27 call)', 'Long-term ₹7/scm kept, but "difficult" to call the next quarters; capex ₹1,800-2,000 cr incl. diversification; EV policy <1% of volume in 2027', 'Q2FY27 results due by mid-November 2026'],
    ], source: 'Call transcripts (31-Jul-2025, 13-Feb-2026, 14-Aug-2026); Business Today 20-May-2026' } },
    { callout: `**Why it matters:** management's unit-margin guidance has been ₹1.5-4/scm too high for two years. We do not use it. Our FY27E EBITDA of ₹{{F.ebitda.0|num}} cr (₹${AS.build.ebitdaPerScm[0]}/scm) needs ~₹${n0((F.ebitda[0] - QQ.ebitda[q1]) / 3)} cr a quarter for Q2-Q4, against ₹${QQ.ebitda[q1]} cr in Q1 and ₹${QQ.ebitda[qi('Q4FY26')]} cr in Q4FY26.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean and cash-backed, but a third of profit is treasury and associates',
  blocks: [
    { bullets: [
      `**Cash conversion is strong.** Cash from operations was ${Math.round(A.cfoToPat[b])}% of net profit in FY26 (₹${n0(A.cfo[b])} cr); receivables ~21 days; customer deposits fund the network.`,
      `**Other income is large but real.** FY26: bank interest ₹196 cr + debt-fund gains ₹87 cr on ~₹4,000-4,300 cr of liquid funds, associates ₹301 cr, other non-operating ₹61 cr, write-backs ₹27 cr (₹661 cr on Screener's basis; ₹${n0(ttmOI)} cr in the year to Jun-26). It was a third of pre-tax profit. We build FY27E as treasury ₹${n0(OI[0].treasury)} cr (6.25% on liquid funds) + associates ₹${OIB.assoc[0]} cr + other ₹${OIB.other[0]} cr = ₹{{F.otherIncome.0|num}} cr.`,
      '**One-offs are small but frequent:** Q4FY25 +₹114 cr (settlement with oil marketing companies), Q3FY26 −₹28 cr (labour-code provision); Screener tags ~₹42-59 cr a year of after-tax items as exceptional (write-backs and similar, ~3% of profit). We do not adjust the history for them.',
      '**Contingent liabilities:** a DDA claim of ₹331 cr (excl. interest) for higher licence fees on CNG station sites since 2007 (moved to the AMRCD dispute mechanism in Mar-2026), PNGRB work-programme penalties up to ₹25 cr, and ~₹33 cr of tax demands; none provided. The DDA claim is ~₹2.4 a share.',
      '**Related parties:** IGL buys much of its gas from its promoter GAIL and runs CNG dispensers at BPCL outlets; these material related-party transactions are approved by shareholders and are the industry norm.',
    ] },
    { callout: '**Accounting flag: GREEN.** Unqualified audit by CAG-appointed auditors; a simple P&L (gas bought and sold, net of excise); no debt; working capital funded by customers. The things to watch are the size of treasury and associate income in profit, and the DDA claim.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `GAIL and BPCL own ${OH.named[1][1]}% each and the Government of NCT of Delhi 5% (Jun-2026). Institutions own almost all of the rest: mutual funds ${OH.categories.mutualFunds}% (Parag Parikh Flexi Cap ${OH.named[3][1]}%, HDFC MF ${OH.named[5][1]}%), insurers ${OH.categories.insurers}% (LIC ${OH.named[2][1]}%) and foreign investors ${OH.categories.fii}%. ${OH.shift} About ${(OH.shareholders / 1e5).toFixed(1)} lakh shareholders; no pledges.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.named.map(([h, p]) => [h, p + '%']), source: OH.src } },
  { callout: '**Our read:** foreign investors halved their stake in one quarter as the margin story broke; value-oriented domestic funds bought. With 50% held by the Government and two state-owned promoters, IGL behaves like a PSU: steady dividends, consumer-friendly pricing in a crisis, and capital allocation that can follow policy (solar, biogas) rather than returns.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: sound and transparent, but run by rotating promoter nominees',
  blocks: [
    { p: `Management (Sep-2026): ${C.management.map(m => `${m.name}, ${m.role}`).join('; ')}. The MD is a GAIL nominee whose tenure runs until Jun-2029 "or until further orders from GAIL"; his pay is set by GAIL and reimbursed by IGL.` },
    { verdicts: [
      ['Promoters', 'Strong', 'GAIL (gas supplier and pipeline owner) and BPCL (fuel retailer) since 1998; no pledges', 'Sourcing support and station sites; also a pull towards national policy goals.'],
      ['Management continuity', 'Watch', 'New MD from 5-Jun-2026 (predecessor repatriated to GAIL); new CFO by Aug-2026', 'A new team inherits a margin crisis; PSU nominees rotate every few years.'],
      ['Capital allocation', 'Mixed', 'Payout 43-57% (FY25-26) and no debt; but ₹500-600 cr a year of "diversification" capex and a ₹450 cr solar JV', 'Cash may go into low-return projects instead of back to shareholders.'],
      ['Pricing behaviour', 'Watch', 'Passed on ~₹6 of a ~₹9/scm cost rise; Government owners and Delhi\'s 5% stake favour consumers', 'Margins recover slower than at a purely commercial operator.'],
      ['Disclosure', 'Good', 'Transcripts with volumes by segment, sourcing mix and associates; but no Q4FY26 transcript and no per-scm margin table', 'Enough to model the business from outside.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; call transcripts; GKToday / The Pioneer (Jun-2026) on the MD appointment' },
  ],
};

const ST = D.street.estimates;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; below the street on unit margins',
  blocks: [
    { p: `Revenue comes from the volume build (MMSCM +${AS.build.volumeGrowth.join('% / +')}%; realisation ${AS.build.realisationGrowth.map(pc).join(' / ')}), EBITDA from EBITDA per scm (₹${AS.build.ebitdaPerScm.join(' / ₹')}), capex ₹${AS.capex.join(' / ₹')} cr, depreciation at ${AS.depRateOnGrossBlock}% of gross block, treasury income at ~6.25% on liquid funds, associates ₹${OIB.assoc.join(' / ₹')} cr, tax ${AS.taxRate.join(' / ')}% (25.17% on profit before associates plus tax on their dividends) and a 45% payout. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (treasury + associates)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'FY27E', 'FY28E'], rows: [
      ['GAM EBITDA (₹ cr)', n0(F.ebitda[0]), n0(F.ebitda[1])],
      ['GAM EBITDA per scm (₹)', n1(AS.build.ebitdaPerScm[0]), n1(AS.build.ebitdaPerScm[1])],
      ['GAM EPS, consolidated (₹)', n1(F.eps[0]), n1(F.eps[1])],
      { hl: true, cells: ['**GAM EPS, standalone-equivalent (₹)**', `**${n1(saEps[0])}**`, `**${n1(saEps[1])}**`] },
    ], source: 'GAM Research. Standalone-equivalent = consolidated EPS less the associates\' share plus their dividends after tax, to compare with brokers\' standalone EPS.' } },
    { exhibit: { type: 'table', title: 'Street estimates we can read (standalone basis)', head: ['Broker (date)', 'Estimates'], wide: [1], rows: ST, source: 'Motilal Oswal (10-Sep-2026), PL Capital (15-Aug-2026), BOB Capital Markets (14-Aug-2026)' } },
    { callout: `Our FY27E EBITDA is 7-16% below the three brokers we can read and our standalone-equivalent EPS ₹${n1(saEps[0])} / ₹${n1(saEps[1])} is ~7-23% below theirs, because we assume a slower margin recovery. EPS falls ~${Math.round((1 - F.eps[0] / 11.07) * 100)}% in FY27E and then recovers to ₹{{F.eps.2|n1}} in FY29E, still below FY24's ₹14.2. ROE stays ~11-14%, about our 11.9% cost of equity.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
