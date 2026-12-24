// J&K Bank report, part 4: capital and ECL, ROA → ROE tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./J&KBANK.ctx');
const { C, F, A, AS, fin, fi, n0, n1, n2, pc, Q1, G27, QK, price, bvps26, ppopF, ciF, bankCI, ecl, ISSUES } = X;
const q1o = QK.find(q => q.q === 'Q1FY26');

const capital = {
  id: 'capital', nav: 'Capital & ECL', kicker: 'Capital', title: 'Capital is adequate (CET1 13.9%), but ECL takes ~₹1,500 cr out of book in FY28 and a Tier-I raise is pending',
  blocks: [
    { p: `Capital adequacy was ${QK.at(-1).crar}% at Jun-2026 (CET1 ${QK.at(-1).cet1}%), up from 15.98% / 12.69% a year earlier because profits were retained: no dividend was declared for FY26 (₹2.15 a share for FY24 and FY25). The bank has raised equity five times since FY20 (table below). In March 2026 shareholders approved raising Tier-I capital (97.12% in favour): a ₹750 cr QIP and ₹500 cr of Tier-II bonds were planned, and on the Q1FY27 call management said it was "revising the quantum" upward. Nothing had been launched by 30-Sep-2026, so the raise is not in our model.` },
    { exhibit: { type: 'table', title: 'Share issues since the FY20 loss', head: ['Date', 'Issue', 'Shares (crore)', '₹ crore', 'Price ÷ book at issue'], rows: [
      ['FY20', 'Preferential to the Government of J&K at ₹31.93', '15.66', '500', 'below book'],
      ...ISSUES.map(i => [i.d.split('-').reverse().join('-'), i.what, n2(i.sh), n0(i.cr), i.cr / i.sh < 50 ? 'well below book' : 'near book']),
    ], source: 'Annual reports FY20, FY22-FY24 (allotment notes); stock-exchange filings. Book at the time ~₹90-110 per share (Screener).' } },
    { p: `**ECL.** The RBI's final Expected Credit Loss directions (27-Apr-2026) apply from 1-Apr-2027. Management put the transition impact at ₹1,600-1,700 cr and later said it would be "slightly lesser"; Anand Rathi says below that range. We charge ~₹${n0(ecl)} cr to reserves in FY28E (as a negative equity line, not through profit) and raise running credit cost to 0.45%. We take it in one year; spreading it would lift Mar-28E book per share but leave the total unchanged.` },
    { pair: [
      { type: 'column', title: 'Capital adequacy 16-17%; CET1 up to 13.9%', unit: 'CRAR and CET1 (%), quarter-end', x: QK.map(q => q.q), series: [{ name: 'CRAR', values: QK.map(q => q.crar), fmt: 'pct' }, { name: 'CET1', values: QK.map(q => q.cet1), fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Earnings Updates Jun-2025 to Jun-2026' },
      { type: 'line', title: 'Equity ÷ advances: ~13%, dipping in FY28E with ECL', unit: 'Net worth ÷ net advances (%), March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Equity ÷ advances', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 0, max: 16, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Our view:** at 17% loan growth, ~13% ROE and a 10-12% payout, equity grows slower than loans, and ECL takes ~8% of book in FY28E. CET1 stays above the minimum in our numbers, but the bank will want the Tier-I raise. At today's price (~${n2(price / bvps26)}x Mar-26 Screener book) a QIP would be roughly book-neutral; below book it would dilute.` },
  ],
};

const cols = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null || !isFinite(v) ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const avgA = i => fin.avgAum[i] ?? (fin.aum[i] + fin.aum[i - 1]) / 2;
const oiPct = i => fin.otherIncome[i] / avgA(i) * 100, ppopPct = i => fin.nim[i] + oiPct(i) - fin.opexPct[i];
const lev = i => fin.roe[i] / fin.roaAum[i];
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: provisions and margin take ROA down; ROE settles near 13%',
  blocks: [
    { p: 'A bank\'s ROE is its return on assets times leverage. J&K Bank\'s ROE rose to 15-16% (consolidated, Screener book) in FY24-FY26 because provisions fell to about zero while the margin held. In our forecast the margin falls and provisions return, so ROA on advances drops by ~0.3pp and ROE by ~2-3pp; leverage barely changes.' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average advances', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest earned (all assets)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expended', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= NII', i => fin.nim[i], true),
      lineOf('+ Other income (fees, recoveries, treasury)', oiPct),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', ppopPct, true),
      lineOf('− Provisions (credit cost)', i => fin.creditCost[i]),
      lineOf('− Tax', i => (ppopPct(i) - fin.creditCost[i]) * (1 - fin.pat[i] / fin.pbt[i])),
      lineOf('= ROA on advances', i => fin.roaAum[i], true),
      lineOf('× Average advances ÷ average equity (x)', lev),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Company, Screener.in; GAM estimates. ROA on total assets: {{fin.roa.11|pct}} FY26 (bank-reported 1.37%, standalone), {{F.roa.1|pct}} FY28E. ROE here is on Screener book incl. revaluation reserves; the bank reports 16.85% for FY26 on its own basis.' } },
    { callout: `**What changes:** pre-provision profit grows with the book, and bank-style cost-to-income stays ~${n1(ciF[0])}-${n1(ciF[2])}% (FY26 ${n1(bankCI(fi('FY26')))}%). But credit cost goes from ~0 to {{F.creditCost.1|pct}} and NII ÷ advances from {{fin.nim.11|pct}} to {{F.nim.1|pct}}. ROA on total assets is {{F.roa.1|pct}} in FY28E, against management's "1.25% plus"; ROE {{F.roe.1|pct}}, against the ~16% guided for FY27 and our 13.7% cost of equity.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a narrow moat at home, none outside',
  blocks: [
    { verdicts: [
      ['Home deposit franchise', 'Strong', '83% of deposits from J&K and Ladakh; CASA 48% there; government\'s banker; 872 branches.', 'Cheap, sticky funding no competitor can easily match locally.'],
      ['Home lending', 'Moderate', 'Retail 56% of J&K loans; MSME 25%, agri 15%.', 'High-yield and well-known, but grows ~10% a year.'],
      ['Rest-of-India lending', 'Weak', 'Corporate 73% of the book outside J&K; CASA 12% on those deposits as reported.', 'Price-taker on both sides of the balance sheet.'],
      ['Underwriting record', 'Mixed', 'Losses in FY17 and FY20; GNPA 8.7% in FY22 to 2.4% now; slippages ~0.4% annualised in Q1FY27.', 'The recent record is good; the full cycle is not.'],
      ['Cost efficiency', 'Moderate', `Cost-to-income ${n1(bankCI(fi('FY26')))}% FY26 (77% in FY22); 58.9% in Q1FY27 (company).`, 'Improved a lot; staff costs are ~65% of opex.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Earnings Update Jun-2026; IAR FY26; Q1FY27 call; GAM Research' },
    { callout: '**Verdict: a narrow regional moat.** In J&K and Ladakh the bank has the deposits and the government relationship; nobody else does. That moat funds the bank but cannot grow faster than the region. Outside it, J&K Bank is one more lender of corporate loans and buyer of term deposits; we would not pay a premium for that.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit −12.5% on a lower margin; loans +27%, mostly outside J&K',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (standalone, ₹ crore)', head: ['', 'Q1FY27', 'Comment'], wide: [2], rows: [
      ['Interest earned', n0(Q1.interestEarned), `Yield on advances ${QK.at(-1).yieldAdv}% (${q1o.yieldAdv}% a year earlier)`], ['Interest expended', n0(Q1.interestExpended), `Cost of deposits ${QK.at(-1).costDep}% (${q1o.costDep}%)`],
      ['Net interest income', n0(Q1.nii), `NIM ${QK.at(-1).nim}% (${q1o.nim}%)`], ['Other income', n0(Q1.otherIncome), `Commission ₹${n0(Q1.otherIncomeSplit.commission)} cr, insurance ₹${n0(Q1.otherIncomeSplit.insurance)} cr, treasury ₹${n0(Q1.otherIncomeSplit.treasury)} cr, other ₹${n0(Q1.otherIncomeSplit.misc)} cr`],
      ['Operating expenses', n0(Q1.opex), `Staff ₹${n0(Q1.staff)} cr; cost-to-income ${QK.at(-1).ci}%`], ['Operating profit', n0(Q1.ppop), ''], ['Provisions', n0(Q1.provisions), `Bad debts ₹${n0(Q1.provisionSplit.badDebts)} cr, standard assets ₹${n0(Q1.provisionSplit.standard)} cr`],
      ['Profit before tax', n0(Q1.pbt), `Tax ₹${n0(Q1.tax)} cr (${n1(Q1.tax / Q1.pbt * 100)}%)`], ['Net profit', n0(Q1.pat), `${pc((Q1.pat / q1o.pat - 1) * 100)} YoY; ROA ${QK.at(-1).roa}%, ROE ${QK.at(-1).roe}% (annualised)`],
      ['Advances (net)', n0(Q1.advances), `${pc((Q1.advances / q1o.advances - 1) * 100)} YoY`], ['Deposits', n0(Q1.deposits), `${pc((Q1.deposits / q1o.deposits - 1) * 100)} YoY; CASA ${QK.at(-1).casa}%`],
    ], source: 'Earnings Update Jun-2026 (published 29-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management guided for FY27 (29-Jul-2026)', head: ['Item', 'Guidance'], wide: [1], rows: [
      ['Credit growth', `${G27.credit}% (MD on the call: ${G27.mdCreditView})`], ['Deposit growth', `${G27.deposits}%`], ['CASA', `~${G27.casa}%`], ['NIM', `~${G27.nim}%`], ['ROA', `${G27.roa} (MD: "${G27.mdRoa}")`], ['ROE', `~${G27.roe}%`], ['Gross NPA', G27.gnpa], ['ECL impact', '₹1,600-1,700 cr, "slightly lesser"; from 1-Apr-2027'],
    ], source: 'Earnings Update Jun-2026 guidance slide; Q1FY27 earnings call (29-Jul-2026)' } },
    { callout: `**Our read:** a weak quarter: NIM −44bp YoY and profit −12.5% even with provisions of only ₹84 cr. Our FY27E profit of ₹{{F.pat.0|num}} cr (consolidated) needs ~₹${n0((F.pat[0] - 429) / 3)} cr a quarter for Q2-Q4 (Q1: ₹429 cr consolidated), which assumes some margin recovery and continued recoveries. Management's ~16% ROE would need ~₹2,800 cr on Screener book; Anand Rathi has ₹2,491 cr.` },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: recoveries flattered FY24-FY26; one qualified audit opinion (FY23)',
  blocks: [
    { bullets: [
      '**Provisions near zero for three years.** Provisions were −₹108 cr (FY24), −₹4 cr (FY25) and ₹29 cr (FY26, consolidated) as recoveries and upgrades offset new bad loans; recoveries from written-off accounts and upgrades totalled ~₹1,177 cr in FY26 (company). This is not repeatable at that scale, and ECL replaces incurred-loss provisioning from FY28.',
      '**Other income includes recoveries.** Screener\'s other income (₹951 cr FY26) includes fees, insurance commission, treasury gains and recoveries from written-off loans; "miscellaneous" was ₹126 cr of the ₹214 cr in Q1FY27. We forecast ₹1,050-1,250 cr a year.',
      '**Qualified audit opinion on ESPS 2023.** "For the FY 2022-23, the Statutory Central Auditors have issued a qualified opinion with respect to funds raised through ESPS" (AR FY23 p48): the auditors\' observations concerned loans to employees to buy shares and allotment before all funds were received; the bank replied that no loans were given for the purpose and sought RBI guidance. FY24 carried no qualification.',
      '**Book value bases differ.** Screener\'s book (₹149.8 a share at Mar-26) includes revaluation reserves; the bank\'s NAV (₹136.64) excludes them, and its adjusted book (₹129.51) also deducts net NPAs. We use Screener\'s book consistently for history and target.',
      '**Tax rate swings.** The effective rate moved between 20% and 33% in FY22-FY26 (deferred-tax and prior-year items); Q1FY27 was 31.5%. We use 26%.',
    ] },
    { callout: '**Accounting flag: AMBER.** We found no misstatement, but one qualified opinion (FY23, ESPS), three years of earnings helped by write-backs, and a book that includes revaluation reserves make the headline ROE less informative than it looks. ECL from FY28 will test the provisioning.' },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
