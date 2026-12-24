// HDFC Bank report, part 4: capital, ROA → ROE tree, moat scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./HDFCBANK.ctx');
const { C, F, V, A, AS, fin, fi, n0, n1, n2, pc, Q1, K, AK, ctiCo } = X;
const yrs = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const pctAvg = (k, l) => { const i = fi(l); return fin[k][i] / fin.avgAum[i] * 100; };

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CRAR 19.6%, CET1 17.4% — more than enough for 14% growth without new equity',
  blocks: [
    { p: `CRAR was ${K[2].crar}% at Jun-2026 with CET1 ${K[2].cet1}% (Q1FY27 deck p.3),. Tier 1 was 17.7% at both Mar-2025 and Mar-2026 (AR FY26 ten-year highlights). At ~14% loan growth and a ~26% payout, retained profit roughly keeps pace with risk-weighted assets, so we model no equity raise. Equity ÷ advances stays at ~18-19% and assets ÷ equity ~7.5-8x.` },
    { pair: [
      { type: 'column', title: 'CRAR and Tier 1, FY21-FY26', unit: 'Standalone (%)', x: AK.map(a => a.fy), series: [{ name: 'CRAR', values: AK.map(a => a.crar), fmt: 'pct' }, { name: 'Tier 1', values: AK.map(a => a.tier1), fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: 'AR FY26 p.238-239' },
      { type: 'line', title: 'Leverage: assets ÷ equity ~8x', unit: 'Total assets ÷ net worth (x), standalone', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 4, max: 11, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Engine limit:** the lender engine proxies capital by equity ÷ advances; it has no risk-weighted assets, CET1 or CRAR forecast. We cite the reported ratios.' },
  ],
};

const tree = yrs.map(l => [l, pctAvg('nii', l), pctAvg('otherIncome', l), -pctAvg('opex', l), -pctAvg('provisions', l), fin.taxRate[fi(l)], fin.pat[fi(l)] / fin.avgAum[fi(l)] * 100, fin.roa[fi(l)], fin.assetsToEquity[fi(l)], fin.roe[fi(l)]]);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA → ROE: ~1.9% ROA on ~7.5x leverage gives ~14% ROE; before the merger it was ~2% on ~8x',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree, standalone (% of average advances unless stated)', head: ['Year', 'NII', 'Other income', 'Opex', 'Provisions', 'Tax rate', 'Profit ÷ advances', 'ROA (assets)', 'Assets ÷ equity (x)', 'ROE'], rows: tree.map(r => [r[0], n2(r[1]), n2(r[2]), n2(r[3]), n2(r[4]), n1(r[5]), n2(r[6]), n2(r[7]), n1(r[8]), n1(r[9])]), source: 'Screener.in (standalone), AR FY26; GAM estimates FY27-29E. FY24 ratios use averages across the merger and are distorted.' } },
    { p: 'The merger lowered both legs of the ROE: HDFC Ltd\'s mortgages earn a thinner spread than the bank\'s own loans, and the merged bank had to carry more equity relative to assets. Our forecast keeps ROA near {{F.roa.0|pct}}-{{F.roa.2|pct}}: lower loan yields are offset by cheaper funding and operating leverage. ROE rises from {{F.roe.0|pct}} to {{F.roe.2|pct}} by FY29E. Getting back to ~16-17% would need ROA of ~2.1% at today\'s leverage, i.e. the retail mix back near 60% and CASA near 38%: management\'s stated direction, not in our base case.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale, low-cost distribution and underwriting; the deposit edge is narrower than before the merger',
  blocks: [
    { verdicts: [
      ['Deposit franchise and distribution', 'Advantage', 'India\'s largest private deposit base (₹31.7 lakh cr); deposits growing faster than the system; ~40% of branches under five years old and still maturing (MOSL call summary).', 'Durable; CASA ratio (32%) below its own history.'],
      ['Underwriting', 'Advantage', 'GNPA ~1.1-1.4% through FY22-FY27 including the post-Covid years; specific PCR 66-70%; large floating buffer.', 'Proven over cycles.'],
      ['Cost efficiency at scale', 'Advantage', 'Core cost-to-income 39.2%, cost-to-assets 1.8% (Q1FY27).', 'Scale and technology; branch build-out costs are behind it.'],
      ['Cross-sell across the group', 'Advantage', 'Bancassurance for HDFC Life and ERGO, mutual funds through HDFC AMC, mortgages to bank customers (savings accounts for >95% of new home-loan customers, AR FY26).', 'Hard for stand-alone banks to copy.'],
      ['Funding cost vs peers', 'Parity, improving', 'Borrowings 11% of liabilities vs a 5-6% norm; ₹40-50k cr of >7% money to roll off.', 'A merger legacy that fades by FY28.'],
      ['Loan yield / mix', 'Disadvantage today', 'Retail 52% of AUM; corporate and SME growing faster; yields falling faster than funding costs.', 'The retail push is the plan.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Q1FY27 presentation and call; AR FY26; broker notes (19-Jul-2026); GAM Research' },
    { callout: '**Verdict:** the franchise advantages that made HDFC Bank the market\'s favourite bank are intact (distribution, underwriting, cost). What the merger added is a mortgage book with thinner spreads and a funding gap that takes years to close; that lowers returns, it does not remove the moat. A bank earning ~14% on equity with these advantages deserves a premium to book, if not the 3x of the pre-merger years.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +5% (+10% adjusted), NIM 3.26%, asset quality steady',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 and Q4FY26 (standalone, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Net interest income', n0(K[0].nii), n0(K[1].nii), n0(K[2].nii), pc((K[2].nii / K[0].nii - 1) * 100)],
      ['Other income', n0(K[0].otherIncome), n0(K[1].otherIncome), n0(K[2].otherIncome), pc((K[2].otherIncome / K[0].otherIncome - 1) * 100)],
      ['Operating expenses', n0(K[0].opex), n0(K[1].opex), n0(K[2].opex), pc((K[2].opex / K[0].opex - 1) * 100)],
      ['Provisions', n0(K[0].provisions), n0(K[1].provisions), n0(K[2].provisions), pc((K[2].provisions / K[0].provisions - 1) * 100)],
      ['Net profit', n0(K[0].pat), n0(K[1].pat), n0(K[2].pat), pc((K[2].pat / K[0].pat - 1) * 100)],
      ['GNPA / NNPA (%)', `${K[0].gnpa} / ${K[0].nnpa}`, `${K[1].gnpa} / ${K[1].nnpa}`, `${K[2].gnpa} / ${K[2].nnpa}`, ''],
    ], source: 'Q1FY27 results p.1 (18-Jul-2026). Q1FY26 includes the ₹9,128 cr HDB IPO gain and ₹10,700 cr of floating and contingent provisions; adjusted PAT growth +9.8% (company)' } },
    { exhibit: { type: 'table', title: 'What management said (known by 30-Sep-2026)', head: ['Item', 'Guidance / wording', 'Our model'], wide: [1, 2], rows: [
      ['Loan growth', '"we\'ll want to grow higher than the system" (Q1 call)', 'Advances +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}'],
      ['Margins', 'Declined to call a bottom; borrowings to fall towards the 5-6% norm (call summary)', 'NIM (our basis) {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}'],
      ['Retail mix', '~60% long-term aspiration (52% today)', 'Not modelled (one loan line)'],
      ['ECL (from 1-Apr-2027)', 'No material P&L impact expected', 'Credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}}'],
      ['Cost-to-income', 'Operating leverage from branches and technology over 2-3 years', `${n1(ctiCo(fi('FY27E')))}% / ${n1(ctiCo(fi('FY28E')))}% / ${n1(ctiCo(fi('FY29E')))}% (company-style)`],
    ], source: 'Q1FY27 call (18-Jul-2026); Q4FY26 call (24-Apr-2026); ICICI Direct and Motilal Oswal call summaries (19-Jul-2026)' } },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: conservative provisioning; FY26 is muddied by one-offs that net out',
  blocks: [
    { p: 'The joint statutory auditors (Batliboi & Purohit and B S R & Co., which replaced Price Waterhouse for FY27 reviews) reviewed the Q1FY27 results; NPA provisioning is a key audit matter at every bank. FY26 contained large one-offs that broadly offset each other: a ₹9,179 cr gain on the HDB IPO in other income, ₹9,000 cr of floating and ₹1,700 cr of contingent provisions, and a ₹1,144 cr tax write-back. The bank reports an adjusted Q1FY26 profit of ₹17,370 cr against ₹18,155 cr reported (deck p.4). Treasury gains are small in FY27 so far (₹4 bn in Q1 vs ₹101 bn a year earlier including the IPO gain, MOSL). We treat the floating provision as a buffer, not income in waiting: we do not assume any write-back.' },
    { pair: [
      { type: 'column', title: 'Other income: the FY26 spike is the HDB IPO gain', unit: 'Other income, standalone (₹ crore)', x: AK.map(a => a.fy), series: [{ name: 'Other income', values: AK.map(a => a.otherIncomeCo), fmt: 'num' }], labels: 'all', source: 'AR FY26 p.238-239' },
      { type: 'column', title: 'Tax rate: FY25 and FY26 had write-backs', unit: 'Tax ÷ PBT, standalone (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Tax rate', ref: 'fin.taxRate', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
