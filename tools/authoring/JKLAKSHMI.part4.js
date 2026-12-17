// JK Lakshmi Cement report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./JKLAKSHMI.ctx');
const { C, D, F, SG, n0, n1, bld, ebSep, MULT, medOf } = X;
const QC = C.q1fy27, CALL = QC.call, FY = C.fy26, G = D.governance, E = D.street.estimates;
const sq = q => SG.quarterly.find(r => r.q === q);
const q3 = ['Q1FY26', 'Q4FY26', 'Q1FY27'];
const rng = o => { const v = Object.values(o).filter(x => typeof x === 'number'); return `${n0(Math.min(...v))}-${n0(Math.max(...v))}`; };
const rng1 = o => { const v = Object.values(o).filter(x => typeof x === 'number'); return `${n1(Math.min(...v))}-${n1(Math.max(...v))}`; };
const med = o => medOf(Object.values(o).filter(x => typeof x === 'number'));

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volume +8%, EBITDA ₹${n0(QC.ebitda)} cr (−17%), EBITDA per tonne down 23% on costs`,
  blocks: [
    { p: `In the Jun-2026 quarter JK Lakshmi sold ${n1(sq('Q1FY27').salesMt)} MT (+8% YoY; cement ${QC.cementMt} MT, clinker ${QC.clinkerMt} MT) at ${QC.utilisation}% cement utilisation and ${QC.clinkerUtilisation}% clinker utilisation. Revenue rose 9% to ₹${n0(QC.revenue)} cr; EBITDA fell 17% to ₹${n0(QC.ebitda)} cr, ₹${n0(sq('Q1FY27').ebitdaPerT)} a tonne on our basis against ₹${n0(sq('Q1FY26').ebitdaPerT)} a year earlier, as fuel, fly ash, gypsum and packing costs rose faster than prices. Net profit fell 28% to ₹${n0(QC.pat)} cr. Net debt rose from ₹1,225 cr to ₹${n0(QC.netDebt)} cr (company basis) after ₹300 cr of capex.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', ...q3], rows: [
      ['Sales volume, cement + clinker (MT)', ...q3.map(q => sq(q).salesMt.toFixed(2))],
      ['Cement realisation (₹/t, company basis)', ...q3.map(q => n0(sq(q).cementNsr))],
      ['Revenue (₹ cr)', ...q3.map(q => n0(sq(q).sales))],
      ['EBITDA, Screener basis (₹ cr)', ...q3.map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA per tonne, Screener basis (₹)', ...q3.map(q => n0(sq(q).ebitdaPerT))],
      ['EBITDA per tonne, company (₹)', ...q3.map(q => n0(sq(q).repEbitdaPerT))],
      ['Net profit to owners (₹ cr)', ...q3.map(q => n0(sq(q).patOwners))],
    ], source: 'Screener.in (consolidated, Profit for EPS); volumes, realisation and company EBITDA per tonne from the Q1FY27 presentation' } },
    { exhibit: { type: 'table', title: 'What management said on 6-Aug-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Demand and volume', CALL.demand], ['Prices', CALL.prices], ['Costs', CALL.costs], ['Capex', CALL.capex], ['Leverage', CALL.leverage], ['Governance', CALL.governance],
    ], source: 'Q1FY27 earnings call transcript (6-Aug-2026, filed 7-Aug-2026); Q1FY27 presentation' } },
    { callout: `**What happened after the call (to 30-Sep):** ${D.industry.afterQ1} The share price fell from ₹571 (6-Aug) to ₹${n0(X.price)}. We assume Q2FY27 EBITDA per tonne falls sharply on the cost increase and the monsoon, and H2 recovers as costs are passed on: FY27E EBITDA ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT (₹${n0(bld[0].ept)}/t). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: a clean audit and conservative incentive accounting; one ₹130 cr asset to watch',
  blocks: [
    { p: `The accounts are audited by Lodha & Co LLP with an unqualified opinion for FY26. Five things to know. (1) **The Assam claim.** ₹130 cr paid to the sellers of Agrani Cement is carried as a claim recoverable after the Assam authority cancelled the mining contract; the notes say management, on legal opinion, is "confident of recovering" it and has gone to arbitration. If it is not recovered, the hit is ~₹${n0(130 / X.shares)} a share before tax. The related entries (₹325 cr of mining rights removed, ₹195 cr of unpaid liability written back, ₹130 cr claim) net to nil in the FY26 income statement. (2) **Exceptional items** are small: a ₹19.1 cr Labour Code charge in FY26 and ₹35.4 cr of merger costs in FY25; Screener nets them from other income. (3) **Incentives** are booked only when received, not accrued (Q4FY26 call), which is conservative and one reason reported EBITDA per tonne looks low. (4) **Other income** of ₹112 cr in FY26 included ₹42 cr of mutual-fund gains and ₹15.5 cr of profit on asset sales that we do not repeat. (5) **Tax** was 26% in FY26, mostly deferred; current tax was only ₹58 cr.` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (excluding other income)', n0(FY.ebitdaCompany), 'May-2026 presentation; ₹758 a tonne'],
      { hl: true, cells: ['**EBITDA, Screener basis (consolidated)**', `**${n0(X.A26.screenerEbitda)}**`, 'Our EBITDA line; ₹749 a tonne'] },
      ['Other income (AR) / after the exceptional charge (Screener)', '112 / 93', 'Screener nets the ₹19.1 cr Labour Code charge'],
      ['Share of associate\'s loss', '−10.6', 'Dwarkesh Energy; investment now nil'],
      ['Profit before tax', n0(FY.pbt), 'Tax ₹146 cr (26.1%)'],
      ['Profit: total / to owners', '412.6 / 412.1', 'No material minorities after the merger'],
      ['EPS (₹)', '33.19', '12.41 cr shares'],
    ], source: 'AR FY26 (consolidated statements, notes 34, 63); May-2026 presentation; Screener.in schedules; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items, no asset-sale gains and no recovery or write-off of the ₹130 cr claim. Our multiple history uses reported EBITDA and reported EPS to owners; the exceptional items (−₹35 cr in FY25, −₹19 cr in FY26) are under 10% of profit, so no adjusted series is needed. **Accounting flag: AMBER**, for the claim alone.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group owned ${CT.promoters}% at Jun-2026. Indian institutions held ${CT.dii}% and foreign investors ${CT.fii}%; retail and others ${CT.public}% across about ${(CT.shareholders / 1e5).toFixed(2)} lakh shareholders. ${OH.note}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.slice(0, 2).map(([h, p]) => [h + ' (Mar-26)', p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['of which mutual funds (Jun-26, per PL)', OH.named[2][1].toFixed(2) + '%'], ['Public and others (Jun-26)', CT.public + '%']], source: OH.src + '. Named public holders above 1% were not extracted (see data gaps).' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: family-run and long-tenured; pay is high for the profit, and proxy advisers objected in 2026',
  blocks: [
    { p: `${G.board} ${G.pay}` },
    { p: `${G.proxy} We have not read which resolutions were opposed or the vote counts; we record the CFO's account and treat it as a sign that some institutional investors are uneasy, not as evidence of wrongdoing.` },
    { verdicts: [
      ['Execution', 'Mixed', 'Surat line 2 and the Sirohi debottlenecking on time; Durg line 2 under way; the Assam mining deal failed.', 'Reliable in its home regions; less so outside.'],
      ['Balance sheet discipline', 'Watch', 'Net debt 1.1-1.5x EBITDA in FY25-26 (company basis); a stated ceiling of 2.5-2.75x that the plan will test in FY28-30.', 'The ceiling is the thing to hold management to.'],
      ['Promoter pay', 'Weak', `Key managers ₹${n1(FY.kmpPay)} cr in FY26; the Chairperson & MD ₹${n1(FY.cmdPay)} cr including commission, 265 times the median employee.`, '~10% of pre-tax profit goes to key managers.'],
      ['Control and succession', 'Moderate', 'Promoter group 45.1%; a family member became Deputy MD in Aug-2025; a professional President runs operations.', 'Succession inside the family.'],
      ['Board and audit', 'Moderate', 'Four independent directors of eight; unqualified audit (Lodha & Co LLP).', 'Standard for a family mid-cap.'],
      ['Related parties', 'Moderate', G.relatedParty, 'Small against revenue; the ₹80 cr advance needs watching.'],
      ['Group simplification', 'Good', 'UCWL merged in Jul-2025 at 4 shares per 100; one listed entity, no minorities.', 'Removes a layer and a conflict.'],
      ['Dividends', 'Moderate', '₹6.50 a share for FY26 (~20% of profit); ten-year average 16%.', 'Cash goes to capex first.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: G.src },
    { callout: '**Governance flag: AMBER.** Nothing in the filings we read establishes wrongdoing. The concerns are ordinary ones for a family company, but real: pay that takes a tenth of pre-tax profit, an advance to an associate, a failed acquisition with money still to be recovered, and a management that publicly blamed proxy advisers when investors voted against it.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E; flat, because debt costs eat the growth`,
  blocks: [
    { p: `We build revenue from volume × cement realisation plus non-cement sales, and EBITDA from volume × EBITDA per tonne (Screener basis). Capex ₹${X.AS.capex.map(n0).join(' / ')} cr (management guidance); depreciation at 4.0% of gross block; finance cost ₹${X.AS.interest.map(n0).join(' / ')} cr as debt builds and Durg's interest stops being capitalised; other income ₹${X.AS.otherIncome.map(n0).join(' / ')} cr as treasury is spent; tax 26%; payout 20%. EBITDA grows ${n0((F.ebitda[2] / X.A26.screenerEbitda - 1) * 100)}% over three years but profit only ${n0((F.pat[2] / X.A.pat[X.A.labels.indexOf('FY26')] - 1) * 100)}%, because depreciation and interest rise first.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Finance cost and net debt (₹ crore)', head: ['', 'FY26', ...F.years], rows: [
      ['Finance cost', n0(X.A.interest ? X.A.interest[X.A.labels.indexOf('FY26')] : 211), ...X.AS.interest.map(n0)],
      ['Net debt at year-end (Screener basis)', n0(X.ND.FY26), ...F.treasury.map(t => n0(-t))],
      ['Net debt ÷ EBITDA (x)', n1(X.ND.FY26 / X.A26.screenerEbitda), ...F.years.map((y, i) => n1(-F.treasury[i] / F.ebitda[i]))],
    ], source: 'Screener.in (FY26); GAM estimates. Finance cost is our input (see the Assumptions sheet), built from borrowings and the timing of the Durg loans.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'Street range', 'Street median', 'Who'], rows: [
      ['FY27E EBITDA (₹ cr)', n0(bld[0].ebitda), rng(E.ebitdaFy27), n0(med(E.ebitdaFy27)), 'ICICI Securities, PL, SBI Securities, BOBCAPS'],
      ['FY28E EBITDA (₹ cr)', n0(bld[1].ebitda), rng(E.ebitdaFy28), n0(med(E.ebitdaFy28)), 'same four'],
      ['FY28E EBITDA per tonne (₹)', n0(bld[1].ept), rng(E.eptFy28), n0(med(E.eptFy28)), 'MOFSL, PL, ICICI Securities'],
      ['FY27E EPS (₹)', n1(F.eps[0]), rng1(E.epsFy27), n1(med(E.epsFy27)), 'four brokers; Bloomberg consensus 34.0 (per BOBCAPS)'],
      ['FY28E EPS (₹)', n1(F.eps[1]), rng1(E.epsFy28), n1(med(E.epsFy28)), 'four brokers; Bloomberg consensus 41.4 (per BOBCAPS)'],
    ], source: 'Broker notes of 6-7 Aug-2026 as cited in the street table; GAM Research' } },
    { callout: `**Where we differ:** hardly at all on EBITDA (FY28E ₹${n0(bld[1].ebitda)} cr against a street median of ₹${n0(med(E.ebitdaFy28))} cr). Our FY28E EPS is lower than three of the four brokers' because we charge more interest and depreciation on the build-out. The difference with the street is the price: the brokers wrote at ₹566-573 and the stock is now ₹${n0(X.price)}. Sep-28E EBITDA on our numbers is ₹${n0(ebSep)} cr; at ${MULT.base}x that is {{dcf.tp|inr}}.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
