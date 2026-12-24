// Union Bank report, part 4: capital, ROA tree, moat, guidance, earnings quality.
const X = require('./UNIONBANK.ctx');
const { F, V, fin, fi, n0, n1, n2, pc, Q1, FY26, G27, K, ctiCo, ppopCo } = X;
const i26 = fi('FY26'), i25 = fi('FY25');
const q = K.map(k => k.q);

const capital = {
  id: 'capital', nav: 'Capital', kicker: 'Capital', title: 'Capital: CET1 16.4%, the strongest in Union\'s modern history; no equity needed',
  blocks: [
    { p: `CRAR was ${Q1.crar}% and CET1 ${Q1.cet1}% at Jun-2026 on ₹${n0(Q1.rwaCr)} cr of risk-weighted assets (Tier 1 ₹${n0(Q1.tier1Cr)} cr), against 12.56% CRAR at Mar-2021. Retained profit did most of the work; the FY24 QIPs (₹8,000 cr) the rest. The board's FY27 plan allows ₹3,000 cr of equity and ₹5,000 cr of AT1 bonds, but with CET1 at 16.4% we assume no equity issue. The ECL transition (~₹6,000 cr more from 1-Apr-2027) would take CRAR from 18.10% to 17.54% if absorbed in one go, on management's numbers. The engine has no risk weights; it proxies capital by net worth ÷ advances ({{fin.equityToAum.11|pct}} FY26, {{F.equityToAum.2|pct}} FY29E).` },
    { pair: [
      { type: 'line', title: 'CRAR and CET1 by quarter', unit: '%', x: q, series: [{ name: 'CRAR', values: K.map(k => k.crar), fmt: 'n2' }, { name: 'CET1', values: K.map(k => k.cet1), fmt: 'n2' }], labels: 'all', min: 12, max: 20, source: 'Q4FY26 and Q1FY27 presentations p.18' },
      { type: 'column', title: 'Book value per share keeps compounding', unit: 'Book value per share, company basis (₹)', x: q, series: [{ name: 'BVPS', values: K.map(k => k.bvps), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p.3, 14' },
    ] },
  ],
};

const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA → ROE: a ~1.1% ROA on ~12x leverage gives ~13% ROE from FY27E',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree (consolidated, % of average advances unless stated)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Interest earned', ...[i25, i26].map(i => `{{fin.yieldOnAum.${i}|pct}}`), '{{F.yieldOnAum.0|pct}}', '{{F.yieldOnAum.1|pct}}', '{{F.yieldOnAum.2|pct}}'],
      ['NII ÷ advances', ...[i25, i26].map(i => `{{fin.nim.${i}|pct}}`), '{{F.nim.0|pct}}', '{{F.nim.1|pct}}', '{{F.nim.2|pct}}'],
      ['Operating expenses', ...[i25, i26].map(i => `{{fin.opexPct.${i}|pct}}`), '{{F.opexPct.0|pct}}', '{{F.opexPct.1|pct}}', '{{F.opexPct.2|pct}}'],
      ['Credit cost', ...[i25, i26].map(i => `{{fin.creditCost.${i}|pct}}`), '{{F.creditCost.0|pct}}', '{{F.creditCost.1|pct}}', '{{F.creditCost.2|pct}}'],
      ['Cost-to-income incl. other income (company style)', n1(ctiCo(i25)) + '%', n1(ctiCo(i26)) + '%', ...[0, 1, 2].map(j => n1(ctiCo(fi(`FY2${7 + j}E`))) + '%')],
      ['ROA (on total assets)', ...[i25, i26].map(i => `{{fin.roa.${i}|pct}}`), '{{F.roa.0|pct}}', '{{F.roa.1|pct}}', '{{F.roa.2|pct}}'],
      ['Assets ÷ equity (x)', ...[i25, i26].map(i => `{{fin.assetsToEquity.${i}|n1}}`), '{{F.assetsToEquity.0|n1}}', '{{F.assetsToEquity.1|n1}}', '{{F.assetsToEquity.2|n1}}'],
      ['ROE', ...[i25, i26].map(i => `{{fin.roe.${i}|pct}}`), '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}'],
    ], source: 'Screener.in (consolidated); GAM estimates. Interest earned includes investments, so it overstates the loan yield.' } },
    { callout: `**So what:** ROE fell from {{fin.roe.${i25}|pct}} (FY25) to {{fin.roe.${i26}|pct}} (FY26) as equity grew faster than profit, and we see it at ~13% in FY27-29E: lower recoveries and ECL provisions offset loan growth. That is about the ${n1(V.ke)}% cost of equity we use.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive advantage: scale and a sovereign deposit base, but no moat',
  blocks: [
    { verdicts: [
      ['Deposit franchise', 'Moderate', '₹12.8 lakh cr of deposits, 35% CASA, 8,700 branches; Government ownership makes deposits sticky.', 'Cheap, stable funding; but deposit growth (3.5%) is now the binding constraint.'],
      ['Lending edge', 'Weak', 'NIM 2.80% in Q1FY27, down from 3.10% in FY24 as loan yields fell with repo cuts; agri GNPA 7.5%.', 'No pricing power; competes on balance-sheet size.'],
      ['Cost', 'Moderate', 'Cost-to-income 45.3% in Q1FY27 (49% FY26).', 'Good for a PSU bank, with wage revisions a recurring risk.'],
      ['Capital', 'Strong', 'CET1 16.4%; AAA-rated Tier 2.', 'Can grow without dilution.'],
      ['Technology / digital', 'Moderate', 'Union Ease mobile app; digital journeys shown in the decks, but no disclosed share of loans sourced digitally that beats peers.', 'Catching up, not leading.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q1FY27 presentation and call; GAM Research' },
    { callout: '**Verdict:** there is no moat beyond scale and the sovereign label. Union earns roughly its cost of equity in a good year; returns depend on the credit cycle and on Government policy (farm waivers, credit schemes, capital decisions).' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance', kicker: 'Guidance', title: 'What management guided for FY27 (Q1FY27 call, 15-Jul-2026)',
  blocks: [
    { exhibit: { type: 'table', title: 'FY27 guidance and our assumptions', head: ['Item', 'Management', 'GAM base'], wide: [1], rows: [
      ['Loan growth', G27.loanGrowth, 'Advances +{{F.aumGrowth.0|pct0}} a year'],
      ['Deposit growth', G27.depositGrowth, 'Funding is the balancing item'],
      ['NIM', G27.nim, 'NII ÷ advances {{F.nim.0|pct}} FY27E (FY26 {{fin.nim.11|pct}})'],
      ['ECL', G27.ecl, '₹6,000 cr through FY27-28E provisions'],
      ['Bulk deposits', G27.bulkDeposits, '–'],
      ['Foreign funding', G27.fcnr, '–'],
      ['Capital plan FY27', 'Equity ₹3,000 cr, AT1 ₹5,000 cr (board-approved)', 'No equity issue'],
    ], source: 'Q1FY27 call transcript; Q1FY27 presentation p.18; PL (16-Jul-2026)' } },
  ],
};

const otherOne = FY26.recoveryTWO + FY26.itRefundInterest;
const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: `Earnings quality: ~₹${n0(otherOne)} cr of FY26 pre-tax income came from old write-offs and tax-refund interest`,
  blocks: [
    { p: `Union's FY26 other income of ₹${n0(FY26.otherIncome)} cr (standalone) included ₹${n0(FY26.recoveryTWO)} cr of recoveries from loans written off in earlier years, ₹${n0(FY26.itRefundInterest)} cr of interest on income-tax refunds and ₹${n0(FY26.treasury)} cr of treasury gains; fee income was ₹${n0(FY26.fee)} cr on the Q4FY26 deck's split. Recoveries and refund interest together were ~${pc(otherOne / FY26.pat * 100).replace('+', '')} of FY26 net profit before tax effects. They are real cash, but they shrink as the old bad-loan pool is worked out. FY26 provisions were also unusually low (credit cost 0.23%, company basis) and included a ₹700 cr one-time buffer. Write-offs are used to manage the gross NPA ratio and tax; reported GNPA is therefore lower than it would otherwise be (PCR incl. technical write-offs 95%).` },
    { callout: '**Our flag: AMBER.** Nothing we read suggests misreporting, but reported profit has leaned on non-recurring items (recoveries, tax refunds, treasury) and on low provisions; ECL will move provisions up. We forecast lower other-income growth and higher credit cost than FY26.' },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
