// PNB Housing Finance report, part 4: funding, capital, ROA tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./PNBHOUSING.ctx');
const { C, Q1, G27, F, V, A, b, n0, n1, n2, fin, fi } = X;
const wb26 = 386 * (1 - 0.229), roeWb = wb26 / ((A.netWorth[b] + A.netWorth[b - 1]) / 2) * 100; // FY26 write-back after tax, as ROE points

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Diversified funding with a rare deposit book; cost of borrowing 7.36%',
  blocks: [
    { p: `Borrowings were ₹${n0(Q1.borrowings)} cr at Jun-2026. The mix (chart read from the Q1FY27 presentation): bank term loans ~38%, public deposits ~25% (₹18,055 cr at Mar-26), NCDs ~16%, NHB refinance ~10%, external commercial borrowings ~7%, commercial paper ~4%. Deposits are sticky retail money and a real advantage: most HFCs gave up deposit-taking or never had it. Cost of borrowing was 7.36% (Q1FY27), down 40bp in a year; incremental funding cost 7.41%. Debt is rated AAA (Stable) by some agencies and AA+ (Stable) by others; the CFO said on 5-Aug-2026 the company is "yet to get 2 more upgrades from 2 rating agencies", which would cut funding cost further.` },
    { callout: '**So what:** funding is no longer the problem it was in 2018-20, when the IL&FS default froze wholesale markets and PNBHF had to shrink. The deposit book and AAA ratings make a repeat unlikely. But funding is not cheap enough to win prime borrowers from banks: a ~2.1% spread is the ceiling of what prime mortgages allow.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Over-capitalised: CRAR 28% against a 15% floor; leverage will rise, and so will ROE only slowly',
  blocks: [
    { p: `CRAR was ${Q1.crar}% (Tier 1 ${Q1.tier1}%) at Jun-2026, nearly double the 15% regulatory minimum. Borrowings were 3.7x equity at Mar-26 (5.4x in FY22, ~9.5x in FY19 before the crisis, Screener). The 2023 rights issue and three years of retained profit left more equity than an 18%-growth mortgage lender needs. The dividend resumed: ₹5 a share for FY25 and ₹8 for FY26 (~9% payout). We model payout rising to 15% and no equity raise; equity ÷ loans falls from {{fin.equityToAum.11|pct}} (FY26) to {{fin.equityToAum.14|pct}} (FY29E) and borrowings ÷ equity rises to {{fin.debtEquity.14|n2}}x.` },
    { callout: '**So what:** spare capital is a drag on ROE today and an option later. Each turn of extra leverage at a ~2% ROA would add ~2 points of ROE, but only if growth stays near 20% without credit costs rising. A higher payout or a buy-back would lift ROE faster; neither is on the table.' },
  ],
};

const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: `From ROA to ROE: ~2.2% ROA × ~5x leverage ≈ ${n1(F.roe[1])}% ROE, below a ${n1(V.ke)}% cost of equity`,
  blocks: [
    { exhibit: { type: 'table', title: 'ROA tree (% of average total assets): company Q1FY27 vs our model', head: ['', 'Q1FY26 (co.)', 'Q4FY26 (co.)', 'Q1FY27 (co.)', 'FY26 (model)', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['NIM / NII', '3.74', '3.69', '3.50', `{{fin.nim.${fi('FY26')}|n2}}`, '{{F.nim.0|n2}}', '{{F.nim.1|n2}}', '{{F.nim.2|n2}}'],
      ['Opex', '1.02', '1.08', '0.99', `{{fin.opexPct.${fi('FY26')}|n2}}`, '{{F.opexPct.0|n2}}', '{{F.opexPct.1|n2}}', '{{F.opexPct.2|n2}}'],
      ['Credit cost', '−0.27', '−0.78', '−0.12', `{{fin.creditCost.${fi('FY26')}|n2}}`, '{{F.creditCost.0|n2}}', '{{F.creditCost.1|n2}}', '{{F.creditCost.2|n2}}'],
      ['ROA', '2.57', '2.89', '2.37', `{{fin.roa.${fi('FY26')}|n2}}`, '{{F.roa.0|n2}}', '{{F.roa.1|n2}}', '{{F.roa.2|n2}}'],
      ['ROE', '12.39', '13.94', '11.44', `{{fin.roe.${fi('FY26')}|n2}}`, '{{F.roe.0|n2}}', '{{F.roe.1|n2}}', '{{F.roe.2|n2}}'],
    ], source: 'Q1FY27 presentation p6 (company basis: average total assets); GAM model (NII, opex and credit cost on average loan asset; ROA on average total assets)' } },
    { p: `FY26's 12.7% ROE included a provision write-back worth ~₹${n0(wb26)} cr after tax, about ${n1(roeWb)} points of ROE. Strip it out and FY26 ROE was ~11%. Management guides ROA of ~2.4% for FY27 and 2.3-2.35% in the long run; at ~5.5x average assets to equity that is a 12.5-13% ROE, our sustainable ROE. Our FY27-29E ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} is a little lower because we assume write-backs end and credit cost normalises to ~0.2%.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real in deposits and distribution, absent in prime pricing',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Score (0-5)', 'Evidence'], wide: [2], rows: [
      ['Funding cost', '2', 'AAA from some agencies, ₹18,055 cr deposits; still ~50-100bp dearer than large banks'],
      ['Distribution', '3', '404 branches, 232 in Affordable; 62% of sourcing via DSAs (rented, not owned)'],
      ['Underwriting / credit', '3', 'GNPA 0.95%; 0.03% 90+ on 12-month vintages; but the 2018-22 corporate losses show what lax lending cost'],
      ['Scale / cost', '3', 'Opex ~1% of assets: efficient, but no better than large peers'],
      ['Brand / parent', '2', 'PNB name helps in smaller towns; PNB holds 28% and does not fund it'],
      ['Switching costs', '1', 'Home loans are refinanced easily; run-off ~17% a year'],
    ], source: 'GAM Research' } },
    { callout: '**Verdict:** no durable moat. PNBHF is a well-run, clean, adequately funded mortgage lender in a market where banks set prime prices. Its edge, if any, is in tier-2/3 and affordable lending, which is replicable and young. Returns should converge to around the cost of equity.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +4%, NIM −19bp QoQ, guidance kept',
  blocks: [
    { p: `Q1FY27 (results 4-Aug-2026): NII ₹${Q1.nii} cr (+6% YoY), operating profit ₹${Q1.ppop} cr (+9%), credit cost −₹29 cr (write-back), PAT ₹${Q1.pat} cr (+4%), ROA ${Q1.roa}%, ROE ${Q1.roe}%. Loan book +15%, retail +16%. NIM fell 19bp QoQ (12bp underlying, 7bp a Q4 day-count effect). In July a fraud was reported in a legacy account fully written off in FY2022-23, with no financial impact (company).` },
    { exhibit: { type: 'table', title: 'FY27 guidance (as known on 30-Sep-2026) and our forecast', head: ['Item', 'Guidance', 'GAM FY27E'], wide: [1], rows: [
      ['Loan book growth', `${G27.retailGrowth}; ${G27.loanBook}`, '{{F.aumGrowth.0|pct}}; ₹{{F.aum.0|num}} cr'],
      ['NIM', G27.nim, '{{F.nim.0|pct}} (NII ÷ average loans; different basis)'],
      ['Credit cost', G27.creditCost, '{{F.creditCost.0|n2}}%'],
      ['ROA', G27.roa, '{{F.roa.0|pct}}'],
      ['Opex ÷ average total assets', G27.opexToAta, '{{F.opexPct.0|n2}}% of average loans'],
      ['Affordable growth', G27.affordableGrowth, 'inside the total'],
    ], source: 'Q4FY26 call (21-Apr-2026), Q1FY27 call (5-Aug-2026); GAM Research' } },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but two years of profit leaned on recoveries',
  blocks: [
    { bullets: [
      `**Write-backs:** FY26 provisions were −₹386 cr; Q1FY27 −₹29 cr. Recoveries from written-off loans are real cash, but they are not repeatable: ~₹825 cr of the pool was left at Mar-26. We flag Accounting AMBER for this reason, not for any irregularity.`,
      '**Disbursement recognition changed in Q1FY27** (cheque realisation instead of handover): it lowers reported disbursements once; loan-book figures are unaffected.',
      '**Stage 1 provision release:** ECL on Stage 1 loans fell from 0.59% to 0.34% in a year (₹441 cr → ₹292 cr) while the book grew 16%: part of the negative credit cost came from lower provisioning on performing loans, which cannot repeat.',
      '**Assignment income** is small (assigned pool ~₹3,350 cr, ~4% of AUM) and shrinking.',
      '**Legacy fraud (Jul-2026):** a written-off FY2022-23 account; no P&L impact (company).',
    ] },
  ],
};

module.exports = { funding, capital, roaTree, moat, guidance, earningsQuality };
