// Piramal Finance report, part 3: franchise and AUM mix, spread and NIM, asset quality.
const X = require('./PIRAMALFIN.ctx');
const { SG, F, fin, n0, n1, pc, Q1, F26, AK, QK, G, cc10, cof10 } = X;
const yrs = SG.annual;
const gr = (a, b) => (b / a - 1) * 100;

const franchise = {
  id: 'franchise', nav: 'Franchise & AUM mix', kicker: 'Franchise', title: `Retail AUM grew ${n0((Math.pow(AK.FY26.retailAum / AK.FY22.retailAum, 1 / 4) - 1) * 100)}% a year from FY22 to FY26 while the legacy book shrank by 93%`,
  blocks: [
    { p: `Total AUM barely moved between FY22 (₹${n0(AK.FY22.aum)} cr) and FY24 (₹${n0(AK.FY24.aum)} cr) because the retail book was growing only as fast as the legacy wholesale book was being sold, repaid or written off. From FY25 the run-off was small enough for the total to grow: +${n0(gr(AK.FY24.aum, AK.FY25.aum))}% in FY25, +${n1(gr(AK.FY25.aum, AK.FY26.aum))}% in FY26 and +${Q1.aumYoY}% in the year to Jun-2026. The growth business (retail plus Wholesale 2.0) grew ${Q1.growthAumYoY}% and is now ${n0((Q1.aum - Q1.legacyAum) / Q1.aum * 100)}% of AUM. Mortgages (housing and loans against property) are about two-thirds of retail and grew 32% in FY26 (Motilal Oswal); unsecured loans were ₹${n0(Q1.unsecuredAum)} cr (${n0(Q1.unsecuredAum / Q1.aum * 100)}% of AUM), up ${Q1.unsecuredYoY}%.` },
    { exhibit: { type: 'table', title: 'AUM by book (₹ crore, March; Q1FY27 = June 2026)', head: ['', ...yrs.map(a => a.fy), 'Q1FY27'], rows: [
      ['Retail', ...yrs.map(a => n0(a.retail)), n0(SG.quarterly.at(-1).retail)],
      ['Wholesale 2.0', ...yrs.map(a => (a.w2 ? n0(a.w2) : 'in legacy')), n0(SG.quarterly.at(-1).w2)],
      ['Legacy wholesale', ...yrs.map(a => n0(a.legacy)), n0(SG.quarterly.at(-1).legacy)],
      ['Other (pre-FY24 classification)', ...yrs.map(a => (a.other ? n0(a.other) : '–')), '–'],
      { hl: true, cells: ['**Total AUM**', ...yrs.map(a => `**${n0(a.total)}**`), `**${n0(SG.quarterly.at(-1).total)}**`] },
      ['Retail share', ...yrs.map(a => `${n0(a.retail / a.total * 100)}%`), `${n0(SG.quarterly.at(-1).retail / SG.quarterly.at(-1).total * 100)}%`],
    ], source: 'Motilal Oswal history table (27-Apr-2026, p10); Arihant (30-Apr and 17-Jul-2026); Emkay (17-Jul-2026). Wholesale 2.0 (~₹9,100 cr in FY25) is inside wholesale before FY26' } },
    { pair: [
      { type: 'column', title: `AUM growth: ${n1(fin.aumGrowth[1])}% in FY26; we model 25% / 21% / 20%`, unit: 'AUM growth (%)', x: 'fin.labels', from: 'FY26', to: 'FY29E', series: [{ name: 'AUM growth', ref: 'fin.aumGrowth', fmt: 'pct0' }], labels: 'all', source: 'Company (via broker notes); GAM estimates' },
      { type: 'column', title: `AUM: ₹1.01 lakh cr to ~₹${n1(F.aum[2] / 1e5)} lakh cr by FY29E`, unit: 'AUM at March (₹ crore); management targets ₹1.5 lakh cr by FY28', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', fmt: 'num' }], labels: 'all', lines: [{ v: G.aumFy28Cr, text: 'FY28 target ₹1.5 lakh cr' }], source: 'Company; GAM estimates' },
    ] },
    { callout: `**Our view:** this is a genuine franchise, not just a book bought with DHFL: ${n0(Q1.branches)} branches, ~${Q1.customersM} million customers and retail disbursements of ₹${n0(Q1.retailDisbursements)} cr in Q1FY27 (+${Q1.retailDisbursementsYoY}%). We are a little below management's ₹1.5 lakh cr FY28 target (our FY28E ₹{{F.aum.1|num}} cr), because growth this fast in mortgages and unsecured loans usually meets either pricing or credit limits.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: a 12% yield and an 8.8% cost of borrowing; the rating upgrade is the lever',
  blocks: [
    { p: `On our basis (interest income ÷ average AUM, excluding fees) Piramal earned ${n1(fin.yieldOnAum[1])}% in FY26 and paid ${n1(fin.costOfFunds[1])}% on borrowings, a spread of ${n1(fin.spread[1])} points and an NIM of ${n1(fin.nim[1])}%. The company's own figure is higher (6.5% NIM in Q4FY26 and Q1FY27) because it includes fees and is calculated on the growth book. The two numbers measure different things; we use ours throughout so forecasts and history match. Q1FY27 interest income was ₹${n0(Q1.interestIncome)} cr against interest expense of ₹${n0(Q1.interestExpense)} cr: net interest income ₹${n0(Q1.nii)} cr, +${n0(Q1.niiYoY)}% YoY.` },
    { p: `Two forces push the margin up. First, mix: the legacy real-estate book is almost gone, and gold and unsecured loans earn more than mortgages. Second, funding: after the AA+ upgrades by CRISIL, ICRA and CARE, management expects a 50-80bp lower cost of borrowing over 2-3 years as older borrowings are refinanced. We assume ${n0((fin.costOfFunds[1] - F.costOfFunds[2]) * 100)}bp by FY29E and a broadly flat yield, so NIM moves from ${n1(fin.nim[1])}% to {{F.nim.2|pct}}. Each 10bp on the cost of funds is ~${n1(cof10)}% of our FY28E profit.` },
    { pair: [
      { type: 'line', title: 'Yield and cost of funds: the spread widens by ~0.6 points', unit: 'Interest income ÷ avg AUM; interest expense ÷ avg borrowings (%)', x: 'fin.labels', from: 'FY26', to: 'FY29E', series: [{ name: 'Yield on AUM', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 6, max: 14, source: 'Screener.in, company AUM; GAM estimates' },
      { type: 'line', title: 'NIM (our basis, excl. fees) and opex/AUM', unit: '% of average AUM', x: 'fin.labels', from: 'FY26', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'pct' }, { name: 'Opex', ref: 'fin.opexPct', fmt: 'pct' }], labels: 'all', min: 0, max: 7, source: 'GAM estimates' },
    ] },
    { callout: '**Read this right:** the company\'s 6.5% NIM and our ~5.2% are not in conflict: theirs includes fee income and excludes the legacy book. Fees were unusually high in FY25 (₹1,466 cr) and lower in FY26 (₹782 cr); we model 1% of AUM, close to the FY26 run-rate.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: `Asset quality: GNPA ${Q1.gnpa}%, growth-business credit cost ${Q1.growthCreditCost}%; the legacy book was the problem`,
  blocks: [
    { p: `Gross Stage 3 loans (90+ days overdue) were ${Q1.gnpa}% of AUM in Jun-2026 and net Stage 3 ${Q1.nnpa}%, with provision cover of ${Q1.pcr}%: low cover, partly because most retail loans are mortgages with property behind them. The retail book's 90+ days overdue ratio was ${Q1.retail90dpd}%. Company credit cost was ${Q1.companyCreditCost}% of AUM in Q1FY27 (growth business ${Q1.growthCreditCost}%); the gap is the legacy book. In FY26 provisions were ₹${n0(AK.FY26.provisions)} cr (${n1(fin.creditCost[1])}% of average AUM), including ~₹${n0(F26.legacyProvisionsQ4)} cr on the legacy book in Q4, paid for by that quarter's exceptional gains.` },
    { pair: [
      { type: 'line', title: 'Stage 3 stable at 2.3-2.4% gross, 1.6% net', unit: 'Gross / net Stage 3 (% of AUM)', x: QK.map(k => k.q), series: [{ name: 'Gross', values: QK.map(k => k.gnpa), fmt: 'n1' }, { name: 'Net', values: QK.map(k => k.nnpa), fmt: 'n1' }], labels: 'ends', min: 0, max: 3.5, source: 'Arihant; Motilal Oswal (company figures)' },
      { type: 'column', title: `Credit cost: ${n1(fin.creditCost[1])}% in FY26 (legacy clean-up), ~1.6% from FY27E`, unit: 'Provisions ÷ average AUM (%)', x: 'fin.labels', from: 'FY26', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, source: 'Company; GAM estimates' },
    ] },
    { p: `**Watchpoints.** On the Q1FY27 call management flagged early-stage bounces (missed EMIs that were later paid) among salaried IT-sector borrowers in southern India, about 13% of the salaried mortgage base (Arihant), and a marginal rise in LAP delinquency. Neither has reached Stage 3. Unsecured books are performing at their best in two years. We model credit cost of {{F.creditCost.0|pct}} in FY27E (above the ${Q1.growthCreditCost}% growth-business run-rate, to cover the rest of the legacy book) falling to {{F.creditCost.2|pct}} by FY29E. Each 10bp is ~${n1(cc10)}% of FY28E profit.` },
    { callout: '**Our view:** credit quality in the growth business is good and stable, but the book is young: most retail loans were written after the DHFL deal and have not yet been through a downturn. With cover of only ~31%, a rise in mortgage delinquency would flow quickly into provisions. We would not pay for a credit cost below 1.5%.' },
  ],
};

module.exports = { franchise, spread, quality };
