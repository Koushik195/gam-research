// Sundram Fasteners report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./SUNDRMFAST.ctx');
const { C, D, F, A, AS, n0, n1, pc, pc1, b, oiCheck, netDebt26, epsSep, MULT, ST, postQ1 } = X;
const Q = C.q1fy27, QC = Q.consolidated, QS = Q.standalone, rup = s => String(s).replace(/Rs ?/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const QX = X.M.quarterly, qi = QX.labels.indexOf('Q1FY27'), qj = QX.labels.indexOf('Q1FY26');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +20%, profit +14%; input costs took 0.6 pt off the margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Consolidated revenue', n1(QC.q1fy26.revenue), n1(QC.revenue), yoy(QC.revenue, QC.q1fy26.revenue)],
      ['Standalone domestic sales', n1(QS.domesticQ1fy26), n1(QS.domestic), yoy(QS.domestic, QS.domesticQ1fy26)],
      ['Standalone exports', n1(QS.exportsQ1fy26), n1(QS.exports), yoy(QS.exports, QS.exportsQ1fy26)],
      ['Subsidiaries (net, consolidated less standalone)', '183.2', '231.3', yoy(231.31, 183.22)],
      ['EBITDA (Screener, consolidated)', n0(QX.ebitda[qj]), n0(QX.ebitda[qi]), yoy(QX.ebitda[qi], QX.ebitda[qj])],
      ['EBITDA margin (Screener)', `${n1(QX.ebitda[qj] / QX.sales[qj] * 100)}%`, `${n1(QX.ebitda[qi] / QX.sales[qi] * 100)}%`, `${Math.round((QX.ebitda[qi] / QX.sales[qi] - QX.ebitda[qj] / QX.sales[qj]) * 1e4)}bp`],
      { hl: true, cells: ['**Net profit (consolidated)**', `**${n1(QC.q1fy26.pat)}**`, `**${n1(QC.pat)}**`, `**${yoy(QC.pat, QC.q1fy26.pat)}**`] },
      ['EPS (₹, consolidated)', '7.06', n2s(QC.eps), yoy(QC.eps, 7.06)],
    ], source: 'Q1FY27 results and presentation (4-Aug-2026); Screener.in. Standalone EBITDA margin 16.1% (company basis).' } },
    { bullets: [
      '**Volume, not just price:** tonnage +13%; raw-material inflation added only ₹20-25 cr to revenue (CFO).',
      '**Margin:** indirect materials (LPG, energy-linked items) and nickel/aluminium rose after the West Asia conflict; steel is passed through by contract, indirect costs are being negotiated. Management: "from here onwards I expect it only to go up. Maybe we will finish closer to 16.5" (standalone).',
      '**Exports:** ICE programmes are back in North American cars; Class 8 orders 20-25% above last year; high-horsepower engines for data-centre power; Q2 and Q3 "quite strong".',
      '**New business:** GM/Stellantis ₹200-250 cr this year; Hyundai/Kia fasteners; Garrett Motion turbo parts; ₹1,000 cr+ pipeline of new projects with as much again under discussion.',
      '**Run-rate:** "with the festivals around and the indicative schedules of various customers, I think the run rate should be at this level" (~20%).',
    ] },
    { exhibit: { type: 'table', title: 'What management said (May-2026 to Aug-2026)', head: ['Topic', 'What was said'], wide: [1], rows: ['Revenue run-rate', 'Margin', 'Exports', 'Segment growth FY27', 'Capex', 'Payout', 'Medium term'].map((t, i) => [t, rup(C.guidance[i])]), source: 'Q4FY26 call (5-May-2026); Q1FY27 call (6-Aug-2026); Q1FY27 deck' } },
    { callout: '**Why it matters:** management gives directional guidance, not numbers, and it has been too optimistic on exports before (EV programme timing in FY25-26). We use its FY27 run-rate for the first half and slow growth in the second half against a higher base.' },
  ],
};
function n2s(v) { return (Math.round(v * 100) / 100).toFixed(2); }

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts and few one-offs; cash conversion swings with working capital',
  blocks: [
    { bullets: [
      `**Cash conversion is uneven.** Cash from operations was ₹${n0(A.cfo[b - 1])} cr in FY25 (${Math.round(A.cfoToPat[b - 1])}% of net profit) and ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfoToPat[b])}%), as inventories and receivables rose in FY25 and eased in FY26 (Screener).`,
      '**Few one-offs.** FY26 carried a ₹13 cr pre-tax labour-code gratuity charge (consolidated, Q3FY26) and, in the standalone accounts only, a ₹28.8 cr reversal of an old impairment on the UK investment. Exceptional items were small in every year since FY17. We use reported EPS; the median on EPS before exceptional items would be the same to one decimal.',
      `**Other income** was ₹${n0(oiCheck.ttmNormal)} cr in the four quarters to Jun-26 before the exceptional (FY26 ₹79 cr), helped by forex gains as the rupee fell. We forecast ₹{{F.otherIncome.0|num}} cr: no forex gains and almost no treasury income while SFL carries net debt (₹${n0(netDebt26)} cr at Mar-26).`,
      '**Minorities** are small (₹2-6 cr a year: TVS Next, Sundram Non-Conventional Energy); we use attributable profit (21.01 cr shares).',
      '**Fair-value changes** on strategic equity investments go through other comprehensive income (−₹24 cr in the Q1FY27 standalone accounts), not profit.',
      '**Disclosure:** no product or end-market revenue each quarter; the investor decks are short. Standalone domestic and export sales are disclosed every quarter.',
    ] },
    { callout: '**Accounting flag: GREEN.** B S R & Co. (KPMG network) audit and review without qualification, few exceptional items, no material related-party transactions (board report FY26), and profits that turn into cash over a cycle. The weak spot is working capital, a business issue, not an accounting one.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: rup(`The promoter is TVS Sundram Fasteners Pvt Ltd (${OH.named[0][1]}% of the company; promoter group ${OH.categories.promoters}%, Jun-2026), owned by the Suresh Krishna family. Nothing is pledged. Indian institutions own ${OH.categories.dii}% (SBI Automotive Opportunities Fund 9.24%, Nippon India Small Cap 4.92%), foreign portfolio investors ${OH.categories.fii}% and retail and others ${OH.categories.public}%. ${OH.note}`) },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.named.map(([h, p]) => [h, p + '%']), source: 'Shareholding pattern for the quarter ended 30-Jun-2026 (filed with the exchanges); two names are not legible in the filed scan.' } },
  { callout: '**Our read:** a stable family promoter with a 47% stake and two large Indian funds. The free float is ~53%, of which ~22% sits with Indian institutions; liquidity is adequate for a ₹24,000 cr company. The unexplained 1.6-point fall in the promoter group in Sep-2024 is a disclosure gap, not evidence of selling.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: conservative and clean, but family-run with pay rising faster than profit',
  blocks: [
    { p: rup(`${C.governance.family} ${C.governance.auditor} ${C.governance.rating}.`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', 'B S R & Co. LLP, unmodified FY26 opinion and Q1FY27 review; few exceptional items', 'No accounting red flags'],
      ['Board', 'Moderate', 'Family chairman, MD, Joint MD and one more family director; four independent directors', 'Family control; independent oversight adequate but not majority-led'],
      ['Related parties', 'Strong', 'No material related-party transactions in FY26 (board report)', 'Clean for a group company'],
      ['Capital allocation', 'Strong', 'Organic capex ₹300-400 cr a year from internal cash; 30% payout; no expensive acquisitions; debt/equity 0.11', 'Conservative; returns diluted by working capital'],
      ['Pay', 'Watch', 'MD 129.5x and Joint MD 120.8x the median employee; managerial pay +15.9% in FY26 vs +10.3% for other staff and PAT +12%', 'High relative to the company\'s size'],
      ['Disclosure', 'Moderate', 'Short decks, no product revenue; a promoter-group change in Sep-2024 not explained in what we read', 'Investors must rely on calls for the detail'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (board report, Annexure V remuneration); Q1FY27 results; shareholding patterns; CRISIL letters (Jul and Sep-2026)' },
    { callout: '**Governance flag: AMBER.** Nothing in the accounts or related-party disclosures worries us; the amber is for a family-controlled board, managerial pay growing faster than profit, and thin disclosure.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, +15% a year, below the street',
  blocks: [
    { p: `Revenue comes from the four-channel build (domestic, exports, other operating revenue, subsidiaries; see the channels chapter): +{{F.salesGrowth.0|n1}}% / +{{F.salesGrowth.1|n1}}% / +{{F.salesGrowth.2|n1}}%. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (Screener basis). Capex ₹${AS.capex.join(' / ')} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block; other income ₹${AS.otherIncome[0]} cr a year and no treasury yield (SFL has net debt); interest ₹${AS.interest.join(' / ')} cr; tax ${AS.taxRate[0]}%; payout ${AS.payout[0]}%. Working capital stays at {{F.owcPct|n1}}% of revenue (the FY26 level).` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (actuals incl. exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit (attributable)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue (₹ cr): GAM', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['Revenue: Monarch Networth (7-Aug-26)', '7,288', '8,226', '9,282'],
      ['Revenue: Way2Wealth (11-May-26, pre-Q1)', '6,850', '7,587', '–'],
      ['EBITDA margin: GAM', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['EBITDA margin: Monarch / Way2Wealth', '16.1% / 16.8%', '16.7% / 17.2%', '17.0% / –'],
      { hl: true, cells: ['**EPS (₹): GAM**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**'] },
      ['EPS: Monarch Networth', '33.2', '40.3', '48.3'],
      ['EPS: Way2Wealth', '33', '38', '–'],
    ], source: 'Monarch Networth Q1FY27 update (7-Aug-2026); Way2Wealth (11-May-2026); GAM Research' } },
    { callout: `Our FY28E EPS (₹${n1(F.eps[1])}) is ~${Math.round((1 - F.eps[1] / 40.3) * 100)}% below Monarch's ₹40.3 and close to Way2Wealth's ₹38: we assume a smaller margin recovery (16.2% vs 16.7% in FY28E) and slower growth in FY28-29E. Our EPS compounds ~${Math.round(X.epsCagrFwd)}% a year over FY26-29E, four times SFL's FY19-26 pace (${n1(X.epsCagrHist)}%): a big step-up already, which is why we do not go higher.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
