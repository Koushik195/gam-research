// CreditAccess Grameen report, part 3: franchise and AUM mix, spread and NIM, asset quality and credit cost.
const X = require('./CREDITACC.ctx');
const { C, SG, F, A, AS, fin, fi, n0, n1, n2, pc, Q1, QK, AK } = X;

const T = SG.ticket, VG = SG.vintage, BR = SG.creditCostBridge, STG = SG.stages;
const franchise = {
  id: 'franchise', nav: 'Franchise & AUM mix', kicker: 'Franchise', title: 'The franchise: 44.5 lakh borrowers, weekly contact, and a cost base few in microfinance match',
  blocks: [
    { p: `CreditAccess's edge is distribution. ${n0(Q1.branches)} branches, each serving villages within a short ride, hold weekly or fortnightly centre meetings where loans are sold, used and collected. That contact is why group loans work without collateral, and why the company can now sell individual loans to the same households with its own staff (no agents). It had ${Q1.borrowersLakh} lakh active borrowers in Jun-2026, down 2.4% in a year after writing off 4.0 lakh, and added ${Q1.newBorrowersLakh} lakh in Q1FY27. Its customer app (Grameen Mahi) had ${Q1.mahiUsersLakh} lakh active users and digital modes were ${Q1.digitalCollections}% of collections.` },
    { pair: [
      { type: 'stacked', title: 'Older customers are a growing share of the book', unit: 'AUM by borrower vintage with the company (%)', x: VG.head, series: [{ name: 'Under 3 years', values: VG.lt3, fmt: 'pct0' }, { name: '3-6 years', values: VG.y3to6, fmt: 'pct0' }, { name: 'Over 6 years', values: VG.gt6, fmt: 'pct0' }], minLabel: 5, source: 'Q1FY27 presentation p10' },
      { type: 'line', title: 'Average loan per borrower up 19% in a year', unit: 'Average outstanding per borrower (₹ \'000)', x: T.head, series: [{ name: 'Group loans', values: T.gl, fmt: 'n1' }, { name: 'All loans', values: T.total, fmt: 'n1' }], labels: 'last', source: 'Q1FY27 presentation p41' },
    ] },
    { p: `**Operating cost is the moat.** Opex was ${AK.FY24.opexAumCo}-${AK.FY26.opexAumCo}% of AUM in FY24-FY26 (company basis) on a ~₹60,000 average group loan, a level that requires high loan-officer productivity and low attrition (${Q1.attrition}% annualised in Q1FY27, from 25.8% a year earlier). It is the main reason CreditAccess stayed profitable in FY21, FY22, FY25 and FY26; ICICI Securities calls it "one of the few MFI lenders" that did so through the last cycle (25-Jul-2026).` },
    { callout: '**Why it matters:** the same branch network now sells retail finance at much lower cost per rupee (tickets are four to eight times larger). If the graduation model works, opex/AUM falls and the book gets more stable; if it does not, the company will have taken more risk per borrower in exactly the households it knows best.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread and NIM: at a record 14.4% now, to be handed partly back to borrowers',
  blocks: [
    { p: `CreditAccess charges group borrowers ~20-22% (portfolio yield ${Q1.yieldCo}% in Q1FY27) and borrows at ${Q1.cobCo}%, a spread of ${n1(Q1.yieldCo - Q1.cobCo)}pp. NIM on its own definition was ${Q1.nimCo}% in Q1FY27, a record, because interest it had stopped recognising on bad loans fell (₹${Q1.interestDerecognised} cr vs ₹88 cr a year earlier) and funding got cheaper. Management has told the market it will not keep this: if credit cost stays low it plans to cut lending rates ~50bp in Q3FY27 and another ~50bp in Q4FY27, aiming for a ~4.5% ROA and 18-20% ROE through the cycle, not the 5.9% and 24.4% of Q1.` },
    { pair: [
      { type: 'line', title: 'Yield and cost of borrowing (company basis)', unit: '% a year', x: C.annualKpis.map(k => k.fy), series: [{ name: 'Portfolio yield', values: C.annualKpis.map(k => k.yieldCo), fmt: 'pct' }, { name: 'Cost of borrowings', values: C.annualKpis.map(k => k.cobCo), fmt: 'pct' }], labels: 'last', min: 0, max: 24, source: 'Q4FY26 presentation p17' },
      { type: 'line', title: 'Our NIM path: down from the peak as prices are cut', unit: 'NII ÷ average AUM (%), engine basis', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 8, max: 16, source: 'Screener.in, company; GAM estimates' },
    ] },
    { p: `Our forecast takes the yield on average AUM from ${n1(fin.yieldOnAum[fi('FY26')])}% (FY26) to {{F.yieldOnAum.0|pct}} in FY27E (Q1 level fading), {{F.yieldOnAum.1|pct}} in FY28E (full-year effect of the cuts and more retail finance) and {{F.yieldOnAum.2|pct}} in FY29E; cost of funds {{F.costOfFunds.0|pct}}-{{F.costOfFunds.2|pct}} on our basis. NIM (on AUM) goes {{F.nim.0|pct}} → {{F.nim.2|pct}}, still above the FY22-FY23 levels when rates were low and the company was rebuilding after Covid.` },
    { callout: '**So what:** high margins are the shock absorber that lets microfinance survive 5-7% credit-cost years. The planned cuts are prudent (and politically wise) but they mean the next ROA step-up has to come from lower credit cost and opex, not from pricing.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: back to normal on the flow measures, after ₹1,968 cr of write-offs in FY26 alone',
  blocks: [
    { p: `Two things matter in microfinance asset quality: how many new loans fall overdue (the flow), and how much has already been written off (the stock). On the flow, Q1FY27 looks normal: PAR 15+ accretion ~${Q1.par15AccretionBps}bp a month, PAR 0+ ${Q1.par0}% (3.0% in Mar-2026), X-bucket collection efficiency ${Q1.xBucketCe}%. GNPA was ${Q1.gnpa}% and NNPA ${Q1.nnpa}% (group loans at 60+ days, a stricter line than the 90 days most lenders use). On the stock: ₹1,968 cr was written off in FY26 and ₹${n0(Q1.writeOffTtm)} cr over the 12 months to Jun-2026 (${Q1.writeOffTtmPct}% of AUM), so the low GNPA partly reflects loans already removed.` },
    { exhibit: { type: 'table', title: 'Where credit cost came from (₹ crore)', head: ['', ...BR.head], rows: [
      ['New provisions on loans newly overdue', ...BR.newPar.map(n1)],
      ['Higher provision rates (ECL model changes)', ...BR.eclRate.map(n1)],
      ['Write-offs net of provisions released', ...BR.writeOffImpact.map(n1)],
      { hl: true, cells: ['**Credit cost**', ...BR.total.map(v => `**${n1(v)}**`)] },
      ['Gross write-offs', ...BR.writeOff.map(n1)],
      ['ECL provisions, % of loans (quarter-end)', ...BR.eclPct.map(v => `${n2(v)}%`)],
    ], source: `Q1FY27 presentation p9. Q1FY27 includes a ₹${Q1.overlay} cr overlay for the West Asia crisis (₹39 cr added in Q4FY26).` } },
    { pair: [
      { type: 'hbar', title: 'Karnataka still carries the most late loans', unit: 'PAR 90+ by state, Jun-2026 vs Mar-2026 (%)', x: SG.states.rows.map(r => r[0]), series: [{ name: 'Mar-26', values: SG.states.rows.map(r => r[4]), fmt: 'n1' }, { name: 'Jun-26', values: SG.states.rows.map(r => r[3]), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p6' },
      { type: 'column', title: 'Provision cover: falling as bad loans are written off', unit: 'ECL provisions, % of loans', x: QK.map(q => q.q), series: [{ name: 'ECL %', values: QK.map(q => q.ecl), fmt: 'n2' }], labels: 'all', min: 0, source: 'Company presentations' },
    ] },
    { p: `Provisioning is conservative by sector standards: Stage 1 loans carry ${STG.s1.ecl}% (1% a year earlier), Stage 2 ${STG.s2.ecl}% and Stage 3 ${STG.s3.ecl}%, and loans move to Stage 2 after 15 days overdue and Stage 3 after 60 days (group loans). A new ECL model introduced in Q4FY26 draws on a long loss history, several business scenarios and forward-looking macro variables (Q4FY26 call), which raised FY26 credit cost by 0.64pp. ₹200 cr of restructured loans carry 40% provisions.` },
    { callout: `**Our view:** the cycle has turned and Q1FY27 credit cost (${Q1.creditCostPctNonAnn}% for the quarter, ~2.8% annualised) is near the low end of what this business has earned in normal years. Guidance of 3-4% for FY27 leaves room; we use {{F.creditCost.0|pct}} for FY27E and {{F.creditCost.1|pct}} thereafter, which builds in some cost for the next shock (FY17-FY26 averaged ~3.8% on the company basis, including three shock years). Each 10bp of credit cost is ~${n1(X.cc10)}% of FY28E profit.` },
  ],
};

module.exports = { franchise, spread, quality };
