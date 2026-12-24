// UCO Bank report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, loan book, spread and NIM, asset quality, deposits and funding, capital and the float problem, ROA tree, moat,
// Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in UCOBANK.ctx.js. Forecast and valuation figures are live tokens.
const fs = require('fs');
const path = require('path');
const X = require('./UCOBANK.ctx');
const { F, V, SG, n0, n1, x2, pc, pc1, price, pbMult, bvSep28, PB, fwdPb, now, rating, ST, Q1, mv, mv22, tpMed, HS, ofsValue, qipShares, qipValue, pbUnder, tpUnder, PBpost, govPct, pat27exDta, shares } = X;
const P2 = require('./UCOBANK.part2'), P3 = require('./UCOBANK.part3'), P4 = require('./UCOBANK.part4'), P5 = require('./UCOBANK.part5'), P6 = require('./UCOBANK.part6');

const cover = {
  headline: 'A cleaned-up PSU bank at 0.74x forward book: cheap against its own history, fair on returns, and waiting for the government to sell ~16% of it',
  lead: `UCO Bank is a Kolkata-based government bank with ₹2.73 lakh crore of loans (65% retail, agriculture and small business) and ₹3.32 lakh crore of deposits, back in profit since FY21 after five loss years, and out of the RBI's Prompt Corrective Action since FY22. Gross NPAs are 2.08% and net NPAs 0.25%; loans grew 21% in the year to June 2026. The government owns ${n1(govPct)}%, so about 16% of the bank (~₹${n0(ofsValue)} cr of stock by government sale, or ${n0(qipShares)} cr new shares, ~₹${n0(qipValue)} cr, by QIP) must reach the public; the 1-Aug-2026 deadline passed with nothing done. The one broker we could find values it on **price to adjusted book (HDFC Securities: 0.98x FY28E ABV, ₹${n0(HS.tp)})**. We forecast EPS of ₹${x2(F.eps[0])} / ₹${x2(F.eps[1])} / ₹${x2(F.eps[2])} for FY27-29E (FY27E after a one-time ₹1,237 cr tax charge) and ROE of ~11-12% from FY28E. Applying **${pbMult}x to Sep-28E book of ₹${n1(bvSep28)}** (its own ${x2(PB.med)}x median forward P/B since Apr-2022 × the PSU set's ${pc1(mv22.move)} move) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The value we would underwrite is lower, **~₹${tpUnder}** (${pbUnder}x, the post-QIP window), and the returns-based checks sit near the price (justified P/B ₹${n1(mv('jpb').value)}, residual income ₹${n1(mv('ri').value)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The clean-up is done', p: `Gross NPAs fell from 4.78% (Mar-23) to 2.08% (Jun-26), net NPAs from 1.29% to 0.25%, with 97.9% provision coverage including written-off loans (88% without). Slippages were 0.63% annualised in Q1FY27 and the SMA book above ₹1 cr is 0.36% of loans. Every account referred to the insolvency courts (₹16,555 cr) is fully provided. What is left of the old problem is an agricultural NPA ratio of 9.0% (Jun-26) and a shrinking stream of recoveries from loans already written off.` },
    { h: 'Growth is real, but it is outrunning deposits', p: `Loans grew 21% in the year to June 2026 against guidance of 12-14%, led by retail (+27%), agriculture (+30%) and MSME (+19%); deposits grew 11%. The credit-deposit ratio went from 75% to 82% in a year, the top of guidance. NIM was 3.05% in Q1FY27 as deposits repriced after the 2025 rate cuts, but from here every extra rupee of loans needs dearer term money. We model 16% / 14% / 13% loan growth.` },
    { h: 'ROE ~11-12%: close to, not above, the cost of equity', p: `Without the one-time tax charge FY27E profit would be ~₹${n0(pat27exDta)} cr. From FY28E the new ~25% tax rate lifts ROE to {{F.roe.1|pct}} / {{F.roe.2|pct}} on our numbers, against a 13.4% cost of equity; ROA ~0.9%. Written-off recoveries (₹1,018 cr in Q1FY27, ~₹800 cr of it non-recurring) and the coming expected-credit-loss rules (1-Apr-2027; ~40% of the need still to be provided) cap the upside.` },
    { h: 'The float is the stock\'s problem and its catalyst', p: `At ₹${x2(price)} the stock trades at ${x2(now.fwdPb)}x our FY28E book, against ${x2(PB.med)}x since Apr-2022 (issue-neutral), a median of 0.57x in FY23, 1.5-1.8x in the FY24-FY25 rally of PSU bank stocks (peak 2.40x, Feb-2024) and 1.00x since the Apr-2025 QIP. It de-rated ~32% against its own median while the PSU set moved ${pc1(mv22.move)}: IOB and Central Bank, also stuck with large government stakes, de-rated by 25-31%. Up to ~₹${n0(qipValue)} cr of new stock is the overhang; a well-priced QIP or OFS would remove it.` },
  ],
  keyRows: [['Net advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): management will review the 12-14% loan-growth guidance after the quarter (call, 23-Jul-2026).',
    'Launch and pricing of the QIP (board approval for up to 270 cr shares) and/or a government offer for sale to reach 25% public shareholding; any extension of the missed 1-Aug-2026 deadline.',
    'Appointment of a regular MD & CEO (Executive Director R. K. Saboo has held additional charge since 19-Jun-2026).',
    'Expected-credit-loss provisioning from 1-Apr-2027: the bank holds ~60% of its transition need and plans the rest over 4-5 quarters.',
    'Recoveries from written-off accounts (guidance ₹2,000-2,500 cr of recovery and upgrades for FY27; ₹1,271 cr done in Q1).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QQ = SG.quarterly;
const S = JSON.parse(fs.readFileSync(path.join(X.ROOT, 'data', 'raw', 'UCOBANK', 'screener.json'), 'utf8'));
const qt = S.tables.quarters, qi = qt.periods.map((p, i) => [p, i]).filter(([p]) => !/Sep 2026|Dec 2026/.test(p));
const qLab = p => { const [m, y] = p.split(' '); const fy = m === 'Mar' ? +y : +y + 1; return `${{ Jun: 'Q1', Sep: 'Q2', Dec: 'Q3', Mar: 'Q4' }[m]}FY${String(fy).slice(2)}`; };
const fp = fwdPb.filter(x => x[0] >= '2018-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Net advances doubled from FY22 to FY26', unit: 'Net advances at March (₹ \'000 crore); FY27-29E GAM', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'FY22 annual report; presentations FY24-FY26; GAM estimates' },
      { type: 'stacked', title: 'Retail, agriculture and MSME now 65% of domestic loans', unit: 'Gross advances by book (₹ \'000 crore), quarter-end', x: QQ.map(q => q.q), series: [
        { name: 'Retail', values: QQ.map(q => Math.round(q.retail / 100) / 10), fmt: 'n1' },
        { name: 'Agriculture', values: QQ.map(q => Math.round(q.agri / 100) / 10), fmt: 'n1' },
        { name: 'MSME', values: QQ.map(q => Math.round(q.msme / 100) / 10), fmt: 'n1' },
        { name: 'Corporate', values: QQ.map(q => Math.round(q.corporate / 100) / 10), fmt: 'n1' },
        { name: 'Overseas', values: QQ.map(q => Math.round(q.overseas / 100) / 10), fmt: 'n1', color: '#7a5195' },
      ], minLabel: 15, source: 'Q1FY27 presentation p7, p9' },
    ] },
    { pair: [
      { type: 'line', title: 'Bad loans: gross NPA 4.1% → 2.1%, net 1.1% → 0.25% in three years', unit: 'Gross and net NPA (% of advances), quarter-end', x: qi.map(([p]) => qLab(p)), series: [{ name: 'Gross NPA', values: qi.map(([, i]) => qt.rows['Gross NPA %'][i]), fmt: 'pct' }, { name: 'Net NPA', values: qi.map(([, i]) => qt.rows['Net NPA %'][i]), fmt: 'pct' }], labels: 'ends', min: 0, source: 'Screener.in (company results)' },
      { type: 'column', title: 'Credit cost below 1% since FY23; ECL build keeps it ~0.65-0.7%', unit: 'Provisions excl. tax ÷ average advances (%); FY27-29E GAM', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, source: 'Presentations FY23-FY26; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Spread: yields fall with rate cuts, cost of funds follows', unit: 'Interest earned ÷ avg advances, interest expended ÷ avg funding, NII ÷ avg advances (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Yield (all interest ÷ advances)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 0, max: 13, source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'ROE climbs to ~11-12%; ROA ~0.9%', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 14, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: 0.5x in 2022, 2.4x in 2024, ${x2(now.fwdPb)}x now`, unit: `Price ÷ next-but-one March book (x), neutral to the Mar-2025 QIP; orange line = our ${pbMult}x`, x: fp.map(x => x[0]), series: [{ name: 'Forward P/B', values: fp.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PB.med * 100) / 100, text: `Median since Apr-2022: ${x2(PB.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the value we would underwrite', unit: `₹ per share; CMP ₹${x2(price)}`, x: [...ST.map(s => s.broker.replace(/ \(.*\)$/, '')), 'GAM: underwrite (post-QIP window)', 'GAM (base, rule)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), tpUnder, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base, rule)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'HDFC Securities (26-Jul-2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P3.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
