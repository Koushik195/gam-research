// Force Motors report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./FORCEMOT.ctx');
const { C, D, F, EX, Q1, n0, n1, medTp, epsSep } = X;
const r1 = v => (Math.round(v * 10) / 10).toFixed(1);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: 'Q1FY27: revenue +6%, margin 13.4%; then July-August volumes +47%',
  blocks: [
    { p: `In the Jun-2026 quarter revenue was ₹${n0(Q1.revenue)} cr (+${Q1.revenueYoY}%) on ${n0(Q1.units)} vehicles (+${Q1.unitsYoY}%): April and May fell on supply-chain and labour problems before June recovered. EBITDA was ₹${Q1.ebitda} cr, a ${Q1.ebitdaMargin}% margin (14.1% a year earlier, 16.2% in Q4FY26) as employee and other costs rose. Net profit was ₹${n1(Q1.pat)} cr (EPS ₹${n1(Q1.eps)}), +23% YoY only because Q1FY26 was taxed at the old ~35% rate (26% now). There was no exceptional item. Force holds no earnings call and gives no guidance; the presentation carries only the financial summary.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Vehicles sold', '9,232', '11,853', n0(Q1.units), '+1%'],
      ['Revenue', '2,297', '2,550', n0(Q1.revenue), `+${Q1.revenueYoY}%`],
      ['EBITDA', '323', '414', String(Q1.ebitda), '+2%'],
      ['EBITDA margin', '14.1%', '16.2%', `${Q1.ebitdaMargin}%`, '−60bp'],
      ['Other income', '25', '39', String(Q1.otherIncome), ''],
      ['Net profit', '176', '279', n1(Q1.pat), '+23%'],
    ], source: 'Screener.in (consolidated); monthly business updates; Q1FY27 investor presentation (7-Aug-2026)' } },
    { p: 'What happened next (known by 30-Sep-2026): July 3,770 vehicles (+37%) and August 3,802 (+58%), so Apr-Aug was 16,867 (+17%). Our FY27E of {{F.volume.0|num}} vehicles needs Sep-Mar to grow ~12% on a base that the GST change had already lifted from October 2025.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but a quarter of FY26 profit was one-off',
  blocks: [
    { p: 'The accounts are simple and unqualified (Kirtane & Pandit LLP). The issue is what sits in reported profit. Madhya Pradesh pays Force investment-promotion assistance for its Pithampur investment under a 2010 state scheme. The state sanctions it a year or more late, and Force books it as an exceptional item when sanctioned: ₹140 cr for FY23 and ₹254 cr for FY24 (both booked in FY25) and ₹289 cr for FY25 (booked in Q3FY26). FY26 also carried a ₹77 cr past-service charge for the new Labour Codes and an ₹85 cr tax credit from moving to the 25.17% regime. Screener adds the exceptional items to "other income", which is why its other income is ₹446 cr (FY25) and ₹321 cr (FY26) against ₹57 cr and ₹110 cr in the accounts.' },
    { exhibit: { type: 'table', title: 'Reported vs recurring profit (₹ crore)', head: ['', 'FY23', 'FY25', 'FY26'], rows: [
      ['Reported net profit', n0(EX.FY23.pat), n0(EX.FY25.pat), n0(EX.FY26.pat)],
      ['Exceptional items (pre-tax)', n0(EX.FY23.exc), n0(EX.FY25.exc), n0(EX.FY26.exc)],
      ['Tax on them (statutory rate of the year)', `−${n0(EX.FY23.exc * EX.FY23.t)}`, `−${n0(EX.FY25.exc * EX.FY25.t)}`, `−${n0(EX.FY26.exc * EX.FY26.t)}`],
      ['One-off tax credit (new regime)', '–', '–', n0(EX.FY26.taxOneOff)],
      { hl: true, cells: ['**Recurring net profit**', `**${n0(EX.FY23.exPat)}**`, `**${n0(EX.FY25.exPat)}**`, `**${n0(EX.FY26.exPat)}**`] },
      ['EPS reported / recurring (₹)', `101.4 / ${r1(EX.FY23.exEps)}`, `607.7 / ${r1(EX.FY25.exEps)}`, `919.6 / ${r1(EX.FY26.exEps)}`],
    ], source: 'AR FY25 note 28 and five-year summary; AR FY26 notes 29 and tax note; GAM Research. FY24 had no exceptional items. FY23 item not verified by nature (gap).' } },
    { callout: `**Our approach:** forecasts carry no incentives or other exceptional items, and we value the stock on recurring EPS, consistent with the house practice for material exceptional items. The incentive is not a pure one-off: it has been sanctioned for three years running, and FY26's entitlement could be sanctioned in FY27. If the scheme pays ~₹250-300 cr a year for several more years, that is worth ~₹${n0(Math.round(275 * 0.748 / X.shares / 10) * 10)} a share a year before discounting (~17% of our FY28E EPS); but the scheme's remaining life and caps are not disclosed, so we do not count it. Other flags: capitalised R&D (₹192 cr in FY26, ~36% of capex), which lifts EBITDA; related-party purchases (see governance).` },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Firodia family controls ${CT.promoters}% (Jun-2026), almost all through Jaya Hind Industries (57.4%); no pledge is reported. Foreign portfolio investors hold ${CT.fii}% (up from 2.6% in Mar-2022, but down from 10.9% in Mar-2026); Indian funds hold only ${CT.dii}%; ${n0(OH.shareholders)} retail and other holders own ${CT.public}%. With a small float (~${n0(OH.totalShares * (1 - CT.promoters / 100) / 1e5)} lakh shares) and little institutional ownership, the stock is thinly held and volatile.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p + '%']), ['Foreign portfolio investors', CT.fii + '%'], ['Domestic institutions', CT.dii + '%'], ['Retail and others', CT.public + '%']], source: 'BSE shareholding pattern via Screener.in (Jun-2026); Jaya Hind stake from AR FY26. Named non-promoter holders above 1% not retrieved (gap).' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family company that has executed well, with related-party ties and thin disclosure',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Audit and accounts', 'Strong', D.governance.auditor + ' Single segment; simple balance sheet.', 'No accounting red flags; one-offs are disclosed.'],
      ['Board', 'Moderate', 'Chairman and MD from the promoter family; six independent directors (three appointed during FY26).', 'Family-run, as most Indian auto groups are.'],
      ['Related parties', 'Watch', D.governance.relatedParty, 'Material in size; needs monitoring.'],
      ['Pay', 'Watch', `KMP pay ₹${C.relatedParties.kmpPay.FY26} cr in FY26 (₹${C.relatedParties.kmpPay.FY25} cr in FY25), incl. KMP of the holding company; commission to non-executive directors ₹1.2 cr.`, 'Rising faster than profit; high for a company of this size.'],
      ['Disclosure', 'Weak', D.governance.disclosure, 'Investors model a ₹22,000 cr company almost blind.'],
      ['Capital allocation', 'Moderate', 'Repaid all debt; payout ~6%; ₹162 cr spent on Veera Tanneries without stated purpose; ₹20 cr loan approved to a vendor.', 'Prudent, but cash is piling up with little return to minorities.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (Board\'s Report, notes 31, 36, 39); Q1FY27 presentation' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n0(F.eps[0])} in FY27E, ₹${n0(F.eps[2])} by FY29E (recurring EPS +12% a year)`,
  blocks: [
    { p: 'We forecast vehicles × revenue per vehicle (built from three lines: vehicles at a realisation per unit, engines, and parts and other), an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, capex of ₹650 / 700 / 650 cr with depreciation at 6% of gross block, other income of 6.5% on opening net cash plus ~₹32-36 cr of rent and other items, tax of 25.8% and a 6% payout. No exceptional items. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Vehicles sold', ref: 'kpi.units' }, { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (actuals incl. exceptional)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. FY27E EPS growth is against reported FY26 EPS, which includes one-offs.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'Street', 'Comment'], wide: [3], rows: [
      ['FY27E / FY28E EPS (₹)', '{{F.eps.0|n1}} / {{F.eps.1|n1}}', 'not published', 'No broker EPS for Force could be found in public sources dated Jul-Sep 2026'],
      ['Targets', '{{dcf.tp|inr}}', `JM Financial ₹22,360 (Buy); Kotak Securities ₹20,580 (Neutral); median ₹${n0(medTp)}`, 'As listed on 19-Jun-2026; methods not disclosed'],
      ['What the street median implies', '–', `${n1(medTp / epsSep.base)}x our Sep-28E EPS`, 'A re-rated multiple, not a different earnings view, on our numbers'],
    ], source: 'Univest (19-Jun-2026); Trendlyne; GAM Research' } },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
