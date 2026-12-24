// Axis Bank report, part 4: capital, subsidiaries (the SOTP parts), ROA → ROE tree, moat, Q1FY27 and guidance,
// earnings quality.
const X = require('./AXISBANK.ctx');
const { C, D, F, AK, fin, fi, n0, n1, n2, Q1, QK, shares, SUBS, HOLD, subsGrossTgt, subsTgtPs, subsStreetPs, amcPe, ppopF, ciF, bankCI } = X;

const capital = {
  id: 'capital', nav: 'Capital', kicker: 'Capital', title: 'Capital: CET1 14.6%, no equity needed; dividends stay token',
  blocks: [
    { p: `At Jun-2026 Axis reported a CET1 ratio of ${Q1.cet1 || 14.64}% and total capital of 16.67% (Tier 1 15.35%), after adding 26bp of CET1 in the quarter from profit. Another ₹8,244 cr of provisions (₹7,013 cr of other provisions plus the ₹1,231 cr one-time standard-asset provision) are not counted in capital and add ~52bp. Shareholders' funds were ₹${n0(Q1.netWorth)} cr (book ₹${Q1.bvps} a share). The bank pays a ₹1 dividend (~1% of profit) and has raised no equity since FY21; the Citi purchase was paid from internal capital. Brokers expect CET1 to drift to ~13-14% as loans grow faster than profit (Motilal Oswal 13.3% FY27-28E).` },
    { pair: [
      { type: 'column', title: 'CET1 13.7-14.7% since FY23', unit: 'CET1 ratio (%), March and Jun-26', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'CET1', values: [AK.FY23.cet1, AK.FY24.cet1, AK.FY25.cet1, AK.FY26.cet1, 14.64], fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: 'Motilal Oswal (18-Jul-2026) p12; Q1FY27 press release' },
      { type: 'line', title: 'Equity ÷ advances stays ~16-17%', unit: 'Net worth ÷ net advances (%), March', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Equity ÷ advances', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Our view:** capital is not a constraint at 14-15% loan growth; the engine has no risk weights, so we watch equity ÷ advances ({{F.equityToAum.2|pct}} in FY29E). A higher Max Life stake would use some capital; its size is not known.' },
  ],
};

const subsidiaries = {
  id: 'subsidiaries', nav: 'Subsidiaries (SOTP parts)', kicker: 'Subsidiaries', title: `Subsidiaries: ~₹${n0(subsTgtPs)} a share after a ${HOLD}% holding discount, about 10% of our target`,
  blocks: [
    { p: `The street values Axis as the standalone bank plus its subsidiaries. Domestic subsidiaries earned ₹${Q1.subsPat} cr in Q1FY27 (+21%), a ~41% return on the bank's investment (company). Axis Finance (NBFC, AUM ₹${n0(Q1.axisFinanceAum)} cr, Q1 PAT ₹${Q1.axisFinancePat} cr) took its first outside money in Jul-2026: Kedaara Capital paid ₹750 cr for 5.08%. Axis AMC (75%; Schroders owns 25%) manages ₹${n0(Q1.axisAmcQaaum)} cr (Q1 PAT ₹${Q1.axisAmcPat} cr). Axis Securities (Q1 PAT ₹${Q1.axisSecPat} cr) and Axis Capital (₹${Q1.axisCapitalPat} cr) are wholly owned. The group owns 19.99% of Axis Max Life Insurance as co-promoter (cost ~₹2,729 cr); management said in July it would evaluate a higher stake now that RBI rules allow it.` },
    { exhibit: { type: 'table', title: 'Subsidiary values (₹ crore unless stated; at the 12-month target date)', head: ['Part', 'Basis', 'Value (₹ cr)', '₹ a share'], wide: [1], rows: [
      ...SUBS.map(s => [s.name, s.basis, n0(s.tgt), n0(s.tgt / shares)]),
      { hl: true, cells: ['**Total, gross**', '', `**${n0(subsGrossTgt)}**`, `**${n0(subsGrossTgt / shares)}**`] },
      [`Less ${HOLD}% holding discount`, 'Motilal Oswal applies 20%; PLAYBOOK §7c "less 20%"', `−${n0(subsGrossTgt * HOLD / 100)}`, `−${n0(subsGrossTgt * HOLD / 100 / shares)}`],
      { hl: true, cells: ['**Subsidiaries in our target**', '', `**${n0(subsGrossTgt * (1 - HOLD / 100))}**`, `**${n0(subsTgtPs)}**`] },
    ], source: `Kedaara deal (Sahi, 14-Jul-2026; Axis Bank press release); listed AMCs' P/E at the 30-Sep-2026 close (HDFCAMC, NAM-INDIA, UTIAMC, ABSLAMC, median ${n1(amcPe)}x); MFSL report (Axis Max Life EV ₹30,415 cr at Jun-26, peer P/EV 1.71x); broker SOTPs (MOSL 18-Jul, PL 19-Jul, JM 18-Jul-2026)` } },
    { exhibit: { type: 'table', title: 'The street\'s subsidiary values (₹ a share, gross)', head: ['', 'Axis Finance', 'Axis AMC', 'Max Life', 'Axis Securities', 'Axis Capital', 'Net in target'], rows: ['MOSL', 'PL', 'JM'].map(k => [k === 'PL' ? 'PL Capital' : k === 'JM' ? 'JM Financial' : 'Motilal Oswal', ...['axisFinance', 'axisAmc', 'maxLife', 'axisSecurities', 'axisCapital'].map(p => D.street.subsByBroker[p][k]), { MOSL: 145, PL: '~166', JM: 136 }[k]]), source: D.street.subsByBroker.src } },
    { callout: `**Our view:** our ₹${n0(subsTgtPs)} is close to the street's median of ₹${n0(subsStreetPs)} net. Two parts carry market evidence (the Kedaara price and listed AMC multiples); the Max Life value follows our published MFSL view. The discount reflects that the bank cannot easily sell or list these stakes and that the value reaches shareholders only through dividends or a listing.` },
  ],
};

const cols = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null || !isFinite(v) ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const avgA = i => fin.avgAum[i] ?? (fin.aum[i] + fin.aum[i - 1]) / 2;
const oiPct = i => fin.otherIncome[i] / avgA(i) * 100, ppopPct = i => fin.nim[i] + oiPct(i) - fin.opexPct[i];
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ROA ~1.4-1.5%, leverage ~9x, ROE ~13-14%',
  blocks: [
    { p: 'A bank\'s ROE is its return on assets times leverage. Axis\'s ROA on total assets fell from ~1.8% in FY24 to ~1.4% in FY26 as margins fell and provisions rose; leverage has been stable. Our forecast recovers ROA slowly, through lower credit costs and costs growing slower than income, not through margins.' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average advances', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest earned (all assets)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expended', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= NII', i => fin.nim[i], true),
      lineOf('+ Other income (fees, trading)', oiPct),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', ppopPct, true),
      lineOf('− Provisions (credit cost)', i => fin.creditCost[i]),
      lineOf('− Tax', i => (ppopPct(i) - fin.creditCost[i]) * (1 - fin.pat[i] / fin.pbt[i])),
      lineOf('= ROA on advances', i => fin.roaAum[i], true),
      lineOf('× Average advances ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Company, Screener.in (standalone); GAM estimates. ROA on total assets: {{fin.roa.11|pct}} FY26, {{F.roa.1|pct}} FY28E.' } },
    { callout: `**What changes:** bank-style cost-to-income (other income counted as income) goes from ${n1(bankCI(fi('FY26')))}% in FY26 to ${n1(ciF[1])}% in FY28E, and credit cost from 1.17% to ~0.75-0.8%. That lifts ROE to {{F.roe.1|pct}} in FY28E; the brokers have 14-15.3%. Getting back to 16-18% would need the NIM target as well.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a narrow moat in payments and deposits, but no edge on returns',
  blocks: [
    { verdicts: [
      ['Low-cost deposits', 'Moderate', 'CASA 37-38% (down from ~47% in FY23); 6,295 branches.', 'Still a cost advantage over mid-size banks, below HDFC Bank and ICICI Bank.'],
      ['Payments and cards', 'Strong', '~38% UPI payer share, ~13.4% of cards in force, 22% merchant terminals; Citi\'s premium cards.', 'Scale and data; fee income, but card credit costs rose in FY25-FY26.'],
      ['Underwriting', 'Moderate-Strong', 'GNPA 1.28%, ~91% of corporate book A− or better; credit cost peaked at ~3.6% in the last corporate cycle (company chart, FY12-Q1FY27) vs ~0.6-0.8% now.', 'Much better than the FY16-FY20 cycle; unproven through a full retail cycle.'],
      ['Wealth and subsidiaries', 'Moderate', 'Burgundy ₹7.5 lakh cr AUM; AMC, broker, investment bank, NBFC.', 'Cross-sell ("One Axis"); about 10% of value.'],
      ['Cost efficiency', 'Moderate', `Cost-to-assets 2.20%; bank-style cost-to-income ${n1(bankCI(fi('FY26')))}% FY26.`, 'Improving; technology ~11% of opex.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q1FY27 presentation and call; Motilal Oswal; GAM Research' },
    { callout: '**Verdict: narrow moat.** Axis has scale in deposits, payments and cards that mid-size banks lack, but it has not earned the ROE of HDFC Bank or ICICI Bank for long. We would pay a multiple close to its own history, not a premium to it.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +23% on lower costs and provisions; NIM down 16bp',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (standalone, ₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Net interest income', n0(Q1.nii), `+${Q1.niiYoY}%`, 'NIM 3.46%, −16bp QoQ, −34bp YoY'], ['Fee income', n0(Q1.fees), `+${Q1.feesYoY}%`, 'Retail 67% of fees; corporate and commercial +18%'],
      ['Trading and other', n0(Q1.trading + Q1.misc), '−61%', 'High Q1FY26 base'], ['Operating expenses', n0(Q1.opex), `+${Q1.opexYoY}%`, '−7% QoQ; ₹271 cr one-off staff items'],
      ['Operating profit', n0(Q1.ppop), '+1%', `Core (ex trading) ₹${n0(Q1.corePpop)} cr, +10%`], ['Provisions', n0(Q1.provisions), '−44%', 'Net credit cost 0.63%'],
      ['Net profit', n0(Q1.pat), `+${Q1.patYoY}%`, `ROA ${Q1.roa}%, ROE ${Q1.roe}%`], ['Advances', n0(Q1.advances), `+${Q1.advYoY}%`, '+2% QoQ'], ['Deposits', n0(Q1.deposits), `+${Q1.depYoY}%`, '+3% QoQ'],
    ], source: 'Q1FY27 press release p3-p8 (18-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management said (18-Jul-2026)', head: ['Item', 'Guidance'], wide: [1], rows: C.guidance.map(g => [g.what.split(' ')[0] === 'Structural' ? 'NIM' : g.what.startsWith('Loan') ? 'Loan growth' : g.what.startsWith('Axis Max') ? 'Max Life stake' : 'Provisions (ECL)', g.what]), source: 'Q1FY27 call transcript; PL Capital (19-Jul-2026)' } },
    { callout: `**Our read:** the profit beat came from costs and provisions, not revenue: NII missed most brokers (JM: −2%), fees grew 7%, and the stock fell 5.5% on the next trading day. Our FY27E profit of ₹{{F.pat.0|num}} cr needs ~₹${n0((F.pat[0] - Q1.pat) / 3)} cr a quarter for Q2-Q4 (Q1: ₹${n0(Q1.pat)} cr).` },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: conservative provisioning; one-offs to strip out',
  blocks: [
    { bullets: [
      '**Buffers rather than flattering.** The bank built ₹3,232 cr of one-time standard-asset provisions in FY26 and has not released the ₹2,001 cr "West Asia" buffer; its standard-asset coverage is 1.24% of loans. A release would flatter a future quarter: we assume none.',
      '**Citi one-off in FY23.** ₹12,350 cr charged in FY23 (Screener shows it in depreciation): FY23 profit and ROE are not comparable; we use EPS before it for the P/E history.',
      '**Tax.** FY26 effective tax ~17% (a Q4FY26 tax credit); we use 25%. FY26 profit would have been lower at a normal rate.',
      '**Trading income swings.** ₹537 cr in Q1FY27 vs ₹1,420 cr a year earlier; we forecast ~₹2,000 cr a year of trading and other non-fee income.',
      '**Technical NPAs.** Management says slippages from technical criteria (e.g. seasonal agri accounts) do not lead to economic loss; recoveries from written-off loans were ₹961 cr in Q1.',
    ] },
    { callout: '**Accounting flag: GREEN.** Nothing we read suggests aggressive accounting: coverage is 70% (92% with write-offs), buffers are above requirements, and one-offs are disclosed. Expected-credit-loss rules from FY28 are the next test; management expects a higher provision run-rate in the first year.' },
  ],
};

module.exports = { capital, subsidiaries, roaTree, moat, guidance, earningsQuality };
