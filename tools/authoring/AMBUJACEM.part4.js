// Ambuja report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./AMBUJACEM.ctx');
const { C, D, F, SG, n0, n1, bld, ebSep, MULT, A26 } = X;
const QC = C.q1fy27, CALL = QC.call;
const sq = q => SG.quarterly.find(r => r.q === q);
const QQ = ['Q1FY26', 'Q4FY26', 'Q1FY27'];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volume −7%, cost −₹206 a tonne QoQ, EBITDA ₹${n0(QC.ebitda)} cr (₹${n0(QC.ebitdaPerT)}/t)`,
  blocks: [
    { p: `In the Jun-2026 quarter Ambuja sold ${n1(sq('Q1FY27').salesMt)} MT (−7% YoY; trade −2%, non-trade −21%) as it walked away from low-margin bulk sales in the acquired plants and suspended some high-cost capacity for about six months. Revenue fell 8% to ₹${n0(QC.revenue)} cr; EBITDA was ₹${n0(QC.ebitda)} cr (−19% YoY, +8% QoQ), ₹${n0(QC.ebitdaPerT)} a tonne against ₹735 in Q4FY26 and ₹1,069 a year earlier. Total cost fell to ₹${n0(QC.costPerT)} a tonne (−₹206 QoQ) despite ~₹110/t of West Asia inflation and ₹50/t of planned kiln maintenance. Reported profit was ₹${n0(QC.pat)} cr (₹${n0(QC.patOwners)} cr to owners; EPS ₹${QC.eps}); normalised ₹${n0(QC.patNormalised)} cr.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', ...QQ], rows: [
      ['Sales volume (MT)', ...QQ.map(q => n1(sq(q).salesMt))],
      ['Revenue (₹ cr)', ...QQ.map(q => n0(sq(q).sales))],
      ['EBITDA (₹ cr)', ...QQ.map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA per tonne (₹)', ...QQ.map(q => n0(sq(q).ebitdaPerT))],
      ['Revenue per tonne (₹)', ...QQ.map(q => n0(sq(q).revPerT))],
      ['Net profit to owners (₹ cr)', ...QQ.map(q => n0(sq(q).patOwners))],
      ['Total cost per tonne (₹, company)', '4,324', '4,447', '4,241'],
      ['Trade share / clinker factor', '74% / 65.8%', '74% / 65.5%', '78% / 63.7%'],
    ], source: 'Screener.in (consolidated, Profit for EPS); Q1FY27 presentation (28-Jul-2026, pp.14-25)' } },
    { exhibit: { type: 'table', title: 'What management said on 28-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Demand and volume', CALL.demand], ['Prices', CALL.prices], ['Costs', CALL.costs], ['Capacity', CALL.capacity], ['Capex', CALL.capex], ['Balance sheet', CALL.balance], ['Other', CALL.other],
    ], source: 'Q1FY27 earnings call transcript (28-Jul-2026, filed 3-Aug-2026); Q1FY27 presentation' } },
    { callout: `**What happened after the call (to 30-Sep):** ${D.industry.afterQ1} We assume Q2FY27 is weak (fuel peak in the monsoon quarter) and H2 benefits from the cost programme: FY27E EBITDA ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT (₹${n0(bld[0].ept)}/t). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: reported profit is twice the normalised figure; strip out tax reversals, grants and interest',
  blocks: [
    { p: 'The accounts are audited by S R B C & Co LLP (EY network) without qualification for FY26. Six things to watch: (1) **tax reversals**: FY26 tax was a credit of ₹2,338 cr, mostly reversals of earlier provisions after the Sanghi and Penna mergers (₹1,365 cr in Q4FY26 alone); (2) **one-time grants**: FY25 EBITDA included ₹826 cr of excise refunds (Gagal, Darlaghat) and ₹138 cr of GST incentive; (3) **other income** was large while the warrant cash lasted (₹2,604 cr in FY25) and is now small; (4) **mergers restate history**: standalone figures were restated for Sanghi and Penna, and inter-company (MSA) sales of 6-8 MT a quarter are netted out of consolidated volume; (5) **minorities**: consolidated profit includes 100% of ACC and Orient, so we use profit to owners (₹4,728 cr in FY26 vs ₹5,637 cr reported); (6) **contingent claims** of ₹6,263 cr, incl. ₹4,910 cr for the CCI cartel penalties under appeal.' },
    { exhibit: { type: 'table', title: 'From reported to normalised (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Reported operating EBITDA (company)', '6,539', 'Q4FY26 presentation; Screener ₹6,577 cr'],
      ['Reported PAT (before minorities)', '5,637', 'Incl. a tax credit of ₹2,338 cr'],
      { hl: true, cells: ['**Normalised PAT (company)**', '**2,647**', 'Ex tax reversals, deferred-tax credits, tax-refund interest, one-offs'] },
      ['Profit to owners (Screener "Profit for EPS")', '4,728', 'Our EPS base: still includes the reversals'],
      ['Minorities\' share (ACC, Orient)', '909', 'AR FY26'],
      ['EPS reported / pro forma (₹)', '19.13 / 19.03', 'Pro forma on 248.48 cr shares after the Sanghi allotment'],
    ], source: 'Q4FY26 presentation (pp.22-23, 38); AR FY26; Screener.in schedules; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items, grants or tax reversals; the tax line (32-33%) includes ~9-10 points of minorities. Our EV/EBITDA history uses the company\'s normalised FY25 EBITDA (reported = sensitivity), and the P/E cross-check uses adjusted EPS. We do not deduct contingent liabilities; the CCI case (₹2,312 cr of penalties on Ambuja and ACC before interest) is a risk, ~₹9 a share.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Adani promoter group owned ${CT.promoters}% at Jun-2026 (${CT.promotersLY}% a year earlier), through Holderind Investments (47.95% at Mar-26) and Harmonia Trade (19.32%, from the 2024 warrant conversions). Indian institutions held ${CT.dii}% (LIC alone 7.31%) and foreign investors ${CT.fii}% (down from ${CT.fiiLY}%); retail and others ~${n1(CT.public + CT.government)}% across ${(CT.shareholders / 1e5).toFixed(1)} lakh shareholders. The free float is ~33%. After the mergers the promoter share will be lower (ACC's and Orient's public holders get ~${n1(X.MERGE.newShares)} cr new shares; the Adani family's 6.64% direct ACC stake also converts).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h + ' (Mar-26)', p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', n1(CT.public + CT.government) + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: professional management inside a group with large related-party flows and a chairman facing a US case',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Execution', 'Mixed', 'Capacity 68 → 109 MTPA in four years and mergers completed; but volume −7% in Q1FY27, EBITDA/t below the FY24 level; capacity goals moved from 140 MTPA (May-2024) to 155 MTPA (Dec-2025) to ~130 MTPA by FY28 (per Emkay, Jul-2026).', 'Builds fast; earns slowly.'],
      ['Capital allocation', 'Weak', `₹${n0(23745)} cr of capex and ₹12,873 cr of cash acquisitions since FY23; Orient bought at ₹395 a share and merged at ~₹${n0(0.33 * X.price)}; ROCE 6% (FY26).`, 'Scale bought with promoter money; returns not yet earned.'],
      ['Related parties', 'Watch', D.governance.relatedParty, 'Inter-company prices decide where profit lands.'],
      ['Group risk', 'Watch', D.governance.usCase, 'Headline and funding risk for the group; no charge against Ambuja.'],
      ['Promoter funding', 'Watch', 'The CEO declined to discuss ₹22,000-23,000 cr of promoter-level debt said by an analyst to mature in FY27 (Q1FY27 call); promoters converted ₹20,000 cr of warrants into equity in 2022-24.', 'Promoters have put money in; group leverage sits above Ambuja.'],
      ['Disclosure', 'Good', 'Quarterly presentations with volumes, cost per tonne by item, normalised profit reconciliations and the MSA volumes.', 'Enough to model per tonne.'],
      ['Dividends', 'Low', '₹2 a share a year (~₹500 cr; ~10-25% of profit).', 'Cash goes to capex and acquisitions.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (notes 58, 61, 68, 71; board\'s report); Q1FY27 call; Screener.in' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E (to owners, no one-offs)`,
  blocks: [
    { p: `We forecast one consolidated cement business: volume × revenue per tonne and volume × EBITDA per tonne (Screener basis). Capex ₹${X.AS.capex.map(n0).join(' / ')} cr (guided ~₹6,500 cr and ₹6,000-7,000 cr); depreciation at ${X.AS.depRateOnGrossBlock}% of gross block (~₹3,450-4,000 cr, the Q1FY27 run-rate plus new units); other income ₹${X.AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${X.AS.interest.map(n0).join(' / ')} cr; tax ${X.AS.taxRate.join(' / ')}% (incl. minorities); dividends ₹2 a share in FY27E (the FY26 dividend, paid Jul-2026), then 15% of profit. EPS falls in FY27E from the reported ₹19.03 (pro forma) because FY26 carried ~₹2,000 cr of tax credits and interest; on the company's normalised basis FY26 profit to owners was nearer ₹8 a share (MOFSL adjusted EPS ₹7.9). Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. FY23 = 15 months. Free cash flow in FY27-29E includes a working-capital release that is partly an engine artifact (minorities inside Screener\'s other liabilities); the valuation reverses it.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => r.map(c => (c === '@GAM_EB27' ? n0(bld[0].ebitda) : c === '@GAM_EB28' ? n0(bld[1].ebitda) : c === '@GAM_EPS27' ? n1(F.eps[0]) : c === '@GAM_EPS28' ? n1(F.eps[1]) : c === '@GAM_VOL28' ? n1(bld[1].vol) : c === '@GAM_EPT28' ? n0(bld[1].ept) : c === '@GAM_MULT' ? MULT.base + 'x Sep-28E' : c))), source: 'Broker notes as cited in the street table; GAM Research.' } },
    { callout: D.street.estCallout.replace('@EBSEP', n0(ebSep)).replace('@MULT', MULT.base) },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
