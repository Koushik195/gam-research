// Indian Bank report, part 4: capital, ROA → ROE tree, moat scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./INDIANB.ctx');
const { C, F, V, A, AS, fin, fi, n0, n1, n2, pc, Q1, K, AK, G27, ctiCo } = X;
const yrs = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const pctAvg = (k, l) => { const i = fi(l); return fin[k][i] / fin.avgAum[i] * 100; };

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CET1 16.5%, no equity needed; the ECL transition costs ~1 point',
  blocks: [
    { p: `CRAR was ${Q1.crar ?? 17.58}% at Jun-2026 (CET1 ${K.at(-1).cet1}%, standalone), up from 15.71% at Mar-2021, entirely from retained profit since the Dec-2023 QIP. Risk-weighted assets were ₹${n0(Q1.rwa)} cr; credit risk density is only ${Q1.rwaDensityCredit}% of gross advances because agriculture carries ~24% risk weights and 83% of rated corporate exposure is BBB or better. Management puts the ECL transition at ₹3,000-3,500 cr; on Jun-2026 risk-weighted assets that is ~0.7-0.8 points of CET1 before tax effects (our arithmetic), and ₹1,000 cr of it was provided in Q1FY27. With a 20% payout, our model keeps consolidated equity ÷ advances at ~12% and assets ÷ equity at ~11-12x: no capital raise is needed, and none is assumed.` },
    { pair: [
      { type: 'column', title: 'CRAR and CET1 rose every year since the merger', unit: 'Capital ratios, standalone (%)', x: [...AK.map(a => a.fy), 'Q1FY27'], series: [{ name: 'CRAR', values: [...AK.map(a => a.crar), 17.58], fmt: 'n2' }, { name: 'CET1', values: [...AK.map(a => a.cet1), 16.51], fmt: 'n2' }], labels: 'all', min: 8, max: 19, source: 'AR FY22, FY24, FY26; Q1FY27 presentation p.25' },
      { type: 'line', title: 'Leverage stays ~11-12x assets to equity', unit: 'Total assets ÷ net worth (x), consolidated', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 6, max: 18, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Engine limit:** the lender engine proxies capital by equity ÷ advances; it has no risk-weighted assets, CET1 or CRAR forecast, and no CRR/SLR or deposit mix. We cite the bank\'s reported ratios instead of forecasting them.' },
  ],
};

const tree = yrs.map(l => [l, pctAvg('nii', l), pctAvg('otherIncome', l), -pctAvg('opex', l), -pctAvg('provisions', l), fin.taxRate[fi(l)], fin.patAttrib[fi(l)] / fin.avgAum[fi(l)] * 100, fin.roa[fi(l)], fin.assetsToEquity[fi(l)], fin.roe[fi(l)]]);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA → ROE: a ~1.2% ROA on ~12x leverage gives ~15% ROE; provisions did all the lifting',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree, consolidated (% of average advances unless stated)', head: ['Year', 'NII', 'Other income', 'Opex', 'Provisions', 'Tax rate', 'Profit ÷ advances', 'ROA (assets)', 'Assets ÷ equity (x)', 'ROE'], rows: tree.map(r => [r[0], n2(r[1]), n2(r[2]), n2(r[3]), n2(r[4]), n1(r[5]), n2(r[6]), n2(r[7]), n1(r[8]), n1(r[9])]), source: 'Screener.in (consolidated), annual reports; GAM estimates FY27-29E' } },
    { p: `Between FY23 and FY26, NII on advances fell (~4.8% to ~4.4%) and opex stayed ~2.9%, yet ROE rose from ~12% to ~15% because provisions dropped by ~1.6 points of advances. That move cannot repeat. In our forecast NII on advances is flat, opex edges down, other income grows slower than the book (recoveries fade) and provisions tick up for ECL: ROA drifts from {{F.roa.0|pct}} to {{F.roa.2|pct}} and ROE from {{F.roe.0|pct}} to {{F.roe.2|pct}}, still above our 13.1% cost of equity. The company's own ROE (19.5% in FY26) is higher only because its regulatory net worth (₹65,628 cr) excludes revaluation and other reserves that Screener's book includes.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: cheap sovereign-backed deposits and disciplined credit; no pricing power',
  blocks: [
    { verdicts: [
      ['Deposit franchise', 'Advantage', '~40% domestic CASA; cost of deposits 4.80%; 6,001 branches, a third rural; sovereign ownership reassures depositors.', 'Durable, but CASA share is drifting down and every bank chases the same savers.'],
      ['Underwriting and provisioning discipline', 'Advantage', 'GNPA 1.86%, NNPA 0.15%, PCR 98%; SMA book 0.26%; credit cost 0.23-0.47% a quarter.', 'Proven since the merger clean-up; untested in a downturn with today\'s faster retail and gold growth.'],
      ['Rural and priority-sector reach', 'Parity to advantage', 'Priority-sector lending 45% of ANBC vs a 40% requirement; PSLC commission ₹1,286 cr in FY26.', 'Real (it earns fees from surplus certificates), but tied to policy.'],
      ['Cost efficiency', 'Parity', 'Cost-to-income 44.8-46.9% (company basis); staff costs set industry-wide.', 'In line with large PSU banks; little room to cut.'],
      ['Loan pricing', 'Disadvantage', 'Competes on price for top-rated corporates and PSUs ("cut-throat", CEO); shed ₹6,000 cr of thin loans in Q1FY27.', 'A large PSU bank is a price-taker in wholesale lending.'],
      ['Strategic control', 'Disadvantage', 'Government appoints the board and can merge it with another bank; social-lending mandates.', 'Structural: the reason PSU banks trade below private peers.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Q1FY27 presentation and call; AR FY26; GAM Research' },
    { callout: '**Verdict:** Indian Bank has a cheap, stable deposit base and has shown real credit discipline; that earns it a ~15% ROE today. It has no pricing power and does not control its own strategy. A good bank, not a moat that justifies a premium to the returns it earns.' },
  ],
};

const kq = K[0], k4 = K[3], k1 = K[4];
const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +10%, operating profit +17%, NIM 3.29%; ₹1,000 cr set aside for ECL',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 and Q4FY26 (standalone, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Net interest income', n0(kq.nii), n0(k4.nii), n0(k1.nii), pc((k1.nii / kq.nii - 1) * 100)],
      ['Other income', n0(kq.otherIncome), n0(k4.otherIncome), n0(k1.otherIncome), pc((k1.otherIncome / kq.otherIncome - 1) * 100)],
      ['of which fees', n0(kq.fee), n0(k4.fee), n0(k1.fee), pc((k1.fee / kq.fee - 1) * 100)],
      ['Operating expenses', n0(kq.opex), n0(k4.opex), n0(k1.opex), pc((k1.opex / kq.opex - 1) * 100)],
      ['Operating profit', n0(kq.opProfit), n0(k4.opProfit), n0(k1.opProfit), pc((k1.opProfit / kq.opProfit - 1) * 100)],
      ['Provisions (excl. tax)', n0(kq.provExTax), n0(k4.provExTax), n0(k1.provExTax), pc((k1.provExTax / kq.provExTax - 1) * 100)],
      ['Net profit', n0(kq.pat), n0(k4.pat), n0(k1.pat), pc((k1.pat / kq.pat - 1) * 100)],
      ['NIM / ROA / ROE (%)', `${kq.nim} / ${kq.roa} / ${kq.roe}`, `${k4.nim} / ${k4.roa} / ${k4.roe}`, `${k1.nim} / ${k1.roa} / ${k1.roe}`, ''],
    ], source: 'Q1FY27 presentation p.4, 15-16, 20-21 (10-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management guided for FY27 (known by 30-Sep-2026)', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['Advances / deposits', `${G27.advances} / ${G27.deposits}`, 'Advances +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}'],
      ['NIM', G27.nim, 'NII ÷ advances {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}} (our basis)'],
      ['Credit cost / slippage', `${G27.creditCost} / ${G27.slippage}`, '{{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} (consolidated)'],
      ['Cost-to-income', G27.costToIncome, `${n1(ctiCo(fi('FY27E')))}% / ${n1(ctiCo(fi('FY28E')))}% / ${n1(ctiCo(fi('FY29E')))}% (consolidated, company-style)`],
      ['ROA', G27.roa, '{{F.roa.0|pct}} / {{F.roa.1|pct}} / {{F.roa.2|pct}} (consolidated, on total assets)'],
      ['GNPA / NNPA', `${G27.gnpa} / ${G27.nnpa}`, 'Not modelled (no NPA forecast in the engine)'],
      ['ECL', G27.ecl, 'In credit cost'],
    ], source: 'Q4FY26 presentation p.46 (29-Apr-2026); Aug-2026 investor presentation p.46; Q1FY27 call (10-Jul-2026)' } },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but ~20% of pre-tax profit is recoveries and treasury',
  blocks: [
    { p: 'The auditors gave an unmodified opinion on FY26, with one Emphasis of Matter: the ₹766.59 cr exceptional loss in the consolidated accounts when the bank\'s associate RRB (Saptagiri Grameena) was merged into another sponsor\'s RRB and the bank received only the ₹6.22 cr face value of its shares (AR FY26). It is a one-off and does not touch the standalone bank. Two items need watching: recoveries from written-off loans (₹2,335 cr in FY26, ₹763 cr in Q1FY27) and treasury gains (₹890 cr in FY26) are together ~20% of standalone profit before tax; both are real cash but will shrink as the written-off pool runs down and bond yields stop falling. Q1FY27 also included ₹72 cr of syndication fees and ₹47 cr of one-time incentives and reimbursements in fees (CEO). Against that, the ₹1,000 cr floating ECL provision in Q1FY27 understates underlying profit.' },
    { pair: [
      { type: 'column', title: 'Fee income compounding ~12-18%', unit: 'Fee income by quarter, standalone (₹ crore)', x: K.filter(k => k.fee).map(k => k.q), series: [{ name: 'Fees', values: K.filter(k => k.fee).map(k => k.fee), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.16-17' },
      { type: 'column', title: 'Effective tax ~24-26%; FY26 lifted by the one-off RRB loss', unit: '1 − net profit ÷ PBT, consolidated (%; includes associates)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Tax rate', ref: 'fin.taxRate', fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
