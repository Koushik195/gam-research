// Yes Bank report, part 4: capital and SMBC, ROA tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./YESBANK.ctx');
const { C, F, fin, fi, n0, n1, n2, pc, Q1, QK, SM, JM, IC, bankCI, ciF, ppopF, price } = X;
const G = C.fy27Guidance, GV = C.governance;

const capital = {
  id: 'capital', nav: 'Capital & SMBC', kicker: 'Capital', title: 'Capital and SMBC: CET1 of 14% is enough for a year; SMBC is an anchor at 24.9%, not a promoter',
  blocks: [
    { p: `CET1 was ${Q1.cet1}% and total capital adequacy ${Q1.crar}% at Jun-26, with risk-weighted assets at ${Q1.rwaToAssets}% of total assets. The CFO said 14% is "reasonable for the next 4 quarters of growth": ROE of 8-8.5% plus the use of the deferred tax asset lets the bank grow risk-weighted assets 12-13% a year without consuming capital, and a raise would come "in the 13% handle", earlier than the 11-11.5% at which it last raised. Shareholders were asked to refresh an enabling resolution for up to ₹7,500 cr of equity and ₹8,500 cr of debt (dilution capped at 10%; AGM notice of 24-Jul-2026); no issue had been launched by 30-Sep-2026, so none is in our base case. CARE notes that SMBC has "a pre-emptive right to participate in future capital raises".` },
    { exhibit: { type: 'table', title: 'The SMBC transaction (no new money for the bank)', head: ['Step', 'Date', 'What happened'], wide: [2], rows: [
      ['Agreement', '9-May-2025', `SMBC to buy 20% at ₹${SM.price}: ${SM.fromSbiPct}% from SBI and ${SM.fromOthersPct}% from seven private banks (~₹${n0(SM.initialCr)} cr)`],
      ['RBI approval', '22-Aug-2025', `Up to ${SM.rbiCap}% of paid-up capital and voting rights; SMBC not to be classified as promoter (as reported)`],
      ['CCI approval', '2-Sep-2025', 'Competition Commission approves the acquisition'],
      ['Completion', '17-Sep-2025', 'Initial 20% completed; two SMBC nominee directors join the board (18-Sep); SBI nominee steps down'],
      ['Carlyle tranche', '22-Sep-2025', `${SM.carlylePct}% bought from CA Basque (Carlyle) at the same price (~₹${n0(SM.carlyleCr)} cr); SMBC ${SM.stakeSep25}%`],
      ['Stake at Mar/Jun-2026', 'Mar-2026', `~${SM.stakeJun26}% (CARE); the source of the last ~0.7% was not verified`],
      ['Open offer', '–', 'None: SMBC stayed below the 25% trigger in SEBI\'s takeover code and said (17-Oct-2025) it would not go beyond 24.99%'],
    ], source: 'Business Standard (9-May-2025); Business Today (23-Aug-2025); CCI (2-Sep-2025); SMBC release (17-Sep-2025); Basis Point Insight (22-Sep-2025); Telangana Today (23-Sep-2025); Angel One (17-Oct-2025); CARE (30-Jun-2026)' } },
    { pair: [
      { type: 'column', title: 'CET1 13.5-14.0% for a year', unit: 'CET1 ratio (%), quarter-end', x: QK.map(q => q.q), series: [{ name: 'CET1', values: QK.map(q => q.cet1), fmt: 'pct' }], labels: 'all', min: 0, max: 16, source: 'Company presentations' },
      { type: 'line', title: 'Equity ÷ advances drifts down with no new equity', unit: 'Net worth ÷ net advances (%), March', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Equity ÷ advances', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Our view:** SMBC lowers the risk that Yes Bank fails again, which is why ratings rose, but it did not put money into the bank and, at 24.9%, it does not control it. Minority holders got no exit at ₹${SM.price} (no open offer); the deal mattered to them as a re-rating signal, and the stock now trades at ₹${n1(price)}, near the price SMBC paid. With no dividends and 16% loan growth, equity ÷ advances falls from {{fin.equityToAum.11|pct}} to {{F.equityToAum.2|pct}} by FY29E: a raise of the size approved (~10% dilution) is likely within our forecast period. It would be roughly neutral to book per share if priced near book.` },
  ],
};

const cols = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null || !isFinite(v) ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const avgA = i => fin.avgAum[i] ?? (fin.aum[i] + fin.aum[i - 1]) / 2;
const oiPct = i => fin.otherIncome[i] / avgA(i) * 100, ppopPct = i => fin.nim[i] + oiPct(i) - fin.opexPct[i];
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: pre-provision profit improves, provisions normalise, ROE reaches ~10% only by FY29E',
  blocks: [
    { p: 'A bank\'s ROE is its return on assets times leverage. Yes Bank\'s leverage is normal for a bank (~9x assets to equity); its problem is a thin pre-provision margin, because NII is low and costs are high. Low provisions (helped by write-backs) carried FY26. The tree below shows each line as a share of average advances (our engine\'s base; the bank\'s own ratios use total assets).' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average advances', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest earned (all assets)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expended', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= NII', i => fin.nim[i], true),
      lineOf('+ Other income (fees, treasury)', oiPct),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', ppopPct, true),
      lineOf('− Provisions (credit cost)', i => fin.creditCost[i]),
      lineOf('− Tax', i => (ppopPct(i) - fin.creditCost[i]) * (1 - fin.pat[i] / fin.pbt[i])),
      lineOf('= ROA on advances', i => fin.roaAum[i], true),
      lineOf('× Average advances ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Company, Screener.in; GAM estimates. ROA on total assets: {{fin.roa.11|pct}} FY26, {{F.roa.1|pct}} FY28E, {{F.roa.2|pct}} FY29E.' } },
    { callout: `**What changes:** pre-provision profit rises as costs grow slower than income (bank-style cost-to-income ${n1(bankCI(fi('FY26')))}% FY26 to ${n1(ciF[1])}% FY28E and ${n1(ciF[2])}% FY29E on our numbers); provisions rise as the security-receipt write-backs fade. ROA on total assets reaches {{F.roa.1|pct}} in FY28E (JM Financial 1.0%, ICICI Securities 1.0%), and ROE {{F.roe.2|pct}} by FY29E, still below our 13.4% cost of equity.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: no moat; the brand is repaired, the economics are not yet',
  blocks: [
    { verdicts: [
      ['Low-cost deposits', 'Weak', `CASA ${Q1.casaRatio}%, cost of deposits 5.4%; ~6% of assets in priority-sector shortfall deposits.`, 'The core disadvantage; it caps NIM at ~2.7% today.'],
      ['Corporate relationships', 'Moderate', 'Corporate & institutional loans +41% YoY; SMBC opens Japanese and global corporates.', 'A real door-opener, but corporate loans earn thin spreads.'],
      ['Retail franchise', 'Weak-Moderate', '1,335 branches; retail book flat for a year, now rebuilding; retail GNPA 2.2%.', 'Sub-scale against the large four; growth needs years.'],
      ['Underwriting', 'Improving', 'Slippages 1.4% of advances in Q1FY27 vs 2.4% a year earlier; corporate GNPA 0.5%.', 'Post-2020 book looks sound; unproven through a full cycle.'],
      ['Cost efficiency', 'Weak', `Cost-to-income ${Q1.costToIncome}% in Q1FY27 (company); 71.3% in FY25.`, 'Operating leverage is the main profit lever.'],
      ['Strategic shareholder', 'Strong', 'SMBC 24.9%, two board seats, rating upgrades.', 'Lowers funding cost and tail risk.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q1FY27 presentation and call; GAM Research' },
    { callout: '**Verdict: no moat.** Yes Bank competes on price for deposits and on relationships for corporate loans, and earns a below-average return doing so. SMBC is the one asset competitors cannot copy; it shows up in ratings and funding first, and in returns only slowly.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: profit +${Q1.patGrowth}% on margins and costs, despite lower write-backs`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (standalone, ₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Net interest income', n0(Q1.nii), `+${Q1.niiGrowth}%`, `NIM ${Q1.nim}% (+20bp YoY)`], ['Non-interest income', n0(Q1.otherIncome), '+2.6%', `Core fees ₹${n0(Q1.coreFee)} cr (+${Q1.coreFeeGrowth}%); incl. ₹119 cr one-off interest on tax refunds`],
      ['Operating expenses', n0(Q1.opex), `+${Q1.opexGrowth}%`, `Cost-to-income ${Q1.costToIncome}% (67.1% a year earlier)`], ['Operating profit', n0(Q1.ppop), `+${Q1.ppopGrowth}%`, ''],
      ['Provisions (non-tax)', n0(Q1.provisions), '+39%', `SR write-backs ₹${Q1.srGains} cr vs ₹338 cr a year earlier`], ['Net profit', n0(Q1.pat), `+${Q1.patGrowth}%`, `ROA ${Q1.roa}%, ROE ${Q1.roe}%; Screener consolidated ₹${n0(Q1.screenerConsolidatedPat)} cr`],
      ['Advances', n0(Q1.advances), `+${Q1.advGrowth}%`, '+4.3% QoQ'], ['Deposits', n0(Q1.deposits), `+${Q1.depGrowth}%`, '−1.1% QoQ'],
    ], source: 'Q1FY27 presentation PDF p3-p5, p13-p16; Q1FY27 call (18-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management guided (18-Jul-2026)', head: ['Item', 'Guidance'], wide: [1], rows: [
      ['Loan growth', G.loanGrowth], ['ROA', G.roa], ['NIM', G.nim], ['Security-receipt gains', G.srGains], ['Capital', G.capital], ['Priority-sector deposits', G.pslDeposits],
    ], source: 'Q1FY27 earnings call transcript; Q4FY26 presentation PDF p36' } },
    { callout: `**Our read:** a good quarter on the right lines (NII +17.5%, core fees +18.7%, opex +4.1%) with less help from write-backs. Our FY27E profit of ₹{{F.pat.0|num}} cr needs ~₹${n0((F.pat[0] - Q1.screenerConsolidatedPat) / 3)} cr a quarter for Q2-Q4 (Q1: ₹${n0(Q1.screenerConsolidatedPat)} cr consolidated), close to JM Financial's ₹${n0(JM.pat27)} cr and ICICI Securities' ₹${n0(IC.pat27)} cr (April).` },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: real improvement, with one-offs and a contingent liability to keep in view',
  blocks: [
    { bullets: [
      '**Security-receipt write-backs.** ₹1,737 cr in FY25 and ₹1,559 cr in FY26 were credited through provisions, about a third of FY26 pre-tax profit; guidance is ₹800-1,000 cr for FY27, then little. Core profit is lower than reported, and we model the fade.',
      '**Other income one-offs.** Q1FY27 included ₹119 cr of interest on income-tax refunds (₹130 cr in FY26) and treasury gains that swing with bond yields.',
      '**Deferred tax asset.** The bank books tax at ~25% but uses its DTA from the loss years, so cash tax is lower and CET1 accretes faster than profit; the engine does not model it.',
      `**AT1 case.** ${GV.at1}`,
      '**Consolidated vs standalone.** The model uses Screener\'s consolidated statements (FY26 PAT ₹3,512 cr vs ₹3,476 cr standalone); quarterly figures in the text are standalone, from the company.',
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing we read suggests misstatement (the Q1FY27 results carry the joint auditors\' limited review; the FY26 annual report was not read in full), but reported profit leans on write-backs that are running out, and the AT1 judgment is an unbooked contingent item.' },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
