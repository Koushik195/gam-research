// UCO Bank report, part 4: capital and the minimum-float problem, ROA → ROE tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./UCOBANK.ctx');
const { F, fin, fi, n0, n1, n2, pc1, Q1, G27, QK, price, shares, govPct, govShares, ofsShares, ofsValue, qipShares, qipValue, qipPrice, bv27Dil, dilBook, tpDil, pbMult, bvSep28, ppopF, ciF, bankCI, pat27exDta, HS, V } = X;
const rwa = 174614, cet1 = 30068, tier1 = 30447;
const roe27ex = pat27exDta / ((fin.netWorth[fi('FY26')] + F.netWorth[0] + X.Q1.dtaCharge) / 2) * 100;

const capital = {
  id: 'capital', nav: 'Capital & minimum float', kicker: 'Capital', title: 'Plenty of capital (CET1 17.2%), but the government must sell or dilute ~16% of the bank to meet the 25% public-float rule',
  blocks: [
    { p: `Capital is not the constraint. At Jun-2026 the capital adequacy ratio was ${QK[2].crar}%, CET1 ${QK[2].cet1}% and Tier 1 ${n2(tier1 / rwa * 100)}% (₹${n0(cet1)} cr of CET1 on ₹${n0(rwa)} cr of risk-weighted assets; credit risk-weighted assets are only 54% of advances). In our model equity grows slower than loans (equity ÷ net advances {{fin.equityToAum.11|pct}} at Mar-26, {{F.equityToAum.2|pct}} by Mar-29E), but from 17% CET1 the bank can fund our growth without new equity (Q1FY27 presentation p38).` },
    { p: `**The float problem.** Listed companies must have at least 25% of shares in public hands. The government owns ${govPct}% of UCO (Jun-2026), so the public float is ${n2(100 - govPct)}%. The deadline for PSU banks, already extended to 1-Aug-2026, has passed; UCO, IOB, Central Bank and Punjab & Sind Bank sought another one-year extension in Jul-2025 (Business Standard, 29-Jul-2025), and we found no decision in our sources. On 25-Apr-2026 the board approved up to 270 cr new shares (₹2,700 cr face value) for FY27; no QIP or sale had been launched by ${X.ASOF_TXT}. The only step so far was the Mar-2025 QIP (₹2,001 cr at ₹34.27), which took the government from 95.39% to 90.95%.` },
    { exhibit: { type: 'table', title: 'Two ways to reach 25% public float, at the 30-Sep-2026 price', head: ['', 'Government sells (OFS)', 'Bank issues new shares (QIP)'], wide: [1], rows: [
      ['Shares to move (crore)', n0(ofsShares), n0(qipShares)],
      ['Value at ₹' + n2(price) + ' (₹ crore)', n0(ofsValue), n0(qipValue)],
      ['Times the current free float (shares)', `${n1(ofsShares / (shares - govShares))}x`, `${n1(qipShares / (shares - govShares))}x`],
      ['Effect on book per share, Mar-27E', 'None', `${pc1(dilBook)} (₹${n2(F.bvps[0])} → ₹${n2(bv27Dil)}, at ₹${n2(qipPrice)})`],
      ['Effect on our target', 'None (supply overhang only)', `₹${tpDil} instead of ₹${V.tp} (same ${pbMult}x)`],
      ['CET1 ratio effect', 'None', `about +${n1(qipValue / rwa * 100)}pp`],
    ], source: `GAM arithmetic on the Jun-2026 shareholding (${n1(govShares)} cr government shares of ${n0(shares)} cr) and the 30-Sep-2026 close. A QIP is usually priced up to ~5% below the floor price.` } },
    { callout: `**Our view:** some mix of OFS and QIP is coming; the board's 270 cr approval is almost exactly the QIP route. Because the stock trades below book, a QIP dilutes book per share (~${n1(Math.abs(dilBook))}%) and EPS (~${n0(qipShares / shares * 100)}% more shares), and either route puts ₹4,700-6,200 cr of stock, ${n1(ofsShares / (shares - govShares))}-${n1(qipShares / (shares - govShares))}x today's float, onto a market that has bought little of it. This overhang is the main reason we would underwrite less than the house rule gives (Valuation).` },
  ],
};

const cols = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null || !isFinite(v) ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const avgA = i => fin.avgAum[i] ?? (fin.aum[i] + fin.aum[i - 1]) / 2;
const oiPct = i => fin.otherIncome[i] / avgA(i) * 100, ppopPct = i => fin.nim[i] + oiPct(i) - fin.opexPct[i];
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ~1.3% on advances × ~8.5x leverage gives ROE of ~11-12%, below the 13.4% cost of equity',
  blocks: [
    { p: `A bank's ROE is its return on assets times leverage. UCO's leverage is normal for a PSU bank; its weakness is ROA (${n2(X.PEERS.find(p => p.sym === 'UCOBANK').roa)}% in FY26 on Screener total assets, against ${n2(X.PEERS.find(p => p.sym === 'SBIN').roa)}% at SBI) because operating costs are high and recoveries from old written-off loans, not core fees, make up much of other income. The tree below is on average net advances, so the ROA line reads above the bank's ROA on total assets.` },
    { exhibit: { type: 'table', title: 'ROA tree, % of average net advances', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest earned (all assets)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expended', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= NII', i => fin.nim[i], true),
      lineOf('+ Other income (fees, recoveries, treasury)', oiPct),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', ppopPct, true),
      lineOf('− Provisions (credit cost)', i => fin.creditCost[i]),
      lineOf('− Tax', i => (ppopPct(i) - fin.creditCost[i]) * (1 - fin.pat[i] / fin.pbt[i])),
      lineOf('= ROA on advances', i => fin.roaAum[i], true),
      lineOf('× Average advances ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: `Bank presentations, Screener.in (standalone); GAM estimates. ROA on total assets: ${n2(fin.roa[fi('FY26')])}% FY26, ${n2(F.roa[1])}% FY28E. FY27E tax includes the one-time ₹${n0(Q1.dtaCharge)} cr DTA charge; without it FY27E ROE would be ~${n1(roe27ex)}%.` } },
    { callout: `**What changes:** pre-provision profit grows with the loan book (bank cost-to-income ${n1(bankCI(fi('FY26')))}% FY26, ${n1(ciF[1])}% FY28E on our numbers, as written-off recoveries fall back from FY25-FY26 levels), credit cost stays low and the tax rate drops to ~25% from FY28E. ROA on total assets reaches {{F.roa.1|pct}} in FY28E, close to management's "slightly near to 1%" by Mar-27, and ROE {{F.roe.1|pct}}, still below our ${n1(X.AS.valuation.rf + X.AS.valuation.beta * X.AS.valuation.erp)}% cost of equity.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: none beyond the state\'s backing and a regional deposit base',
  blocks: [
    { verdicts: [
      ['Low-cost deposits', 'Moderate', `Domestic CASA ${QK[2].casa}%, retail-heavy, 3,421 branches; but deposit growth half of loan growth.`, 'Sticky but not cheap enough to fund 20% growth.'],
      ['Sovereign ownership', 'Strong', `Government ${govPct}%; recapitalised the bank through the bad-loan cycle.`, 'Depositor trust and low funding risk; also state control of pricing and management.'],
      ['Regional franchise', 'Moderate', 'Only PSU bank headquartered in Kolkata; ~400 branches in West Bengal.', 'Home advantage in eastern India, which is a slower-growing region.'],
      ['Underwriting', 'Mixed', 'Net NPA 0.25% and slippage 0.63%; but five loss years to FY20 and 9% NPAs on farm loans.', 'Clean now; unproven through a cycle at today\'s growth.'],
      ['Cost efficiency', 'Weak', `Cost-to-income ${n1(bankCI(fi('FY26')))}% FY26 on our basis; staff costs ~69% of opex in Q1FY27.`, 'Sub-scale against SBI and large PSU peers.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q1FY27 presentation and call; Q4FY26 presentation; GAM Research' },
    { callout: '**Verdict: no moat.** UCO is a sub-scale lender in a commodity business; its advantages (state ownership, a loyal regional deposit base) are shared by every PSU bank. The cover flag for competitive position is RED.' },
  ],
};

const qRows = [
  ['Net interest income', n0(Q1.nii), `+${Q1.niiGrowth}%`, `Global NIM ${QK[2].nim}%`],
  ['Other income', n0(Q1.otherIncome), '+69%', `Written-off recoveries ₹${n0(Q1.twoRecovery)} cr (~₹800 cr one-off); fees ₹${Q1.feeIncome} cr (+35%)`],
  ['Operating expenses', n0(Q1.opex), '', `Staff ₹${n0(Q1.staff)} cr; cost-to-income ${Q1.costToIncome}%`],
  ['Operating profit', n0(Q1.ppop), `+${Q1.ppopGrowth}%`, ''],
  ['Provisions (excl. tax)', n0(Q1.npaProvision + Q1.npiProvision + Q1.standardProvision), '', 'Credit cost 0.39% annualised'],
  ['Tax', n0(Q1.tax), '', `Includes ₹${n0(Q1.dtaCharge)} cr one-time DTA charge`],
  ['Net profit', n0(Q1.pat), `+${Q1.patGrowth}%`, `~₹${n0(Q1.pat + Q1.dtaCharge)} cr without the DTA charge`],
];
const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: a strong quarter flattered by one-off recoveries and hit by a one-off tax charge',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (standalone, ₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: qRows, source: 'Q1FY27 presentation p21-p25; Q1FY27 call (23-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'FY27 guidance vs Q1FY27', head: ['Item', 'Guidance', 'Q1FY27'], wide: [1], rows: [
      ['Deposit growth', G27.depositGrowth, `${Q1.depositGrowth}%`], ['Credit growth', G27.creditGrowth, `${Q1.advancesGrowth}%`], ['CASA', G27.casa, `${QK[2].casa}%`], ['CD ratio', G27.cdRatio, `${Q1.cdRatio}%`],
      ['NIM', G27.nim, `${QK[2].nim}%`], ['Credit cost', G27.creditCost, `${QK[2].creditCost}%`], ['Slippage ratio', G27.slippage, `${QK[2].slippage}%`], ['Gross / net NPA', `${G27.gnpa} / ${G27.nnpa}`, `${QK[2].gnpa}% / ${QK[2].nnpa}%`],
      ['Recovery and upgrades', G27.recovery, '₹1,271 cr'], ['Cost-to-income', G27.costToIncome, `${Q1.costToIncome}%`],
    ], source: G27.src } },
    { callout: `**Our read:** strip out the DTA charge and ~₹800 cr of one-off recoveries and Q1 profit was ~₹${n0((Q1.pat + Q1.dtaCharge - 800 * 0.75))} cr, above the ~₹${n0(F.pat[1] / 4)} cr a quarter in our FY28E. Our FY27E profit of ₹{{F.pat.0|num}} cr (₹${n0(pat27exDta)} cr before the DTA charge) needs ~₹${n0((F.pat[0] - Q1.pat) / 3)} cr a quarter for Q2-Q4; HDFC Securities has ₹${n0(HS.pat27)} cr.` },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean books, but profit leans on recoveries of old written-off loans',
  blocks: [
    { bullets: [
      `**Written-off recoveries are lumpy.** Recoveries from written-off loans were ₹2,624 cr in FY25 (60% of other income), ₹1,327 cr in FY26 and ₹${n0(Q1.twoRecovery)} cr in Q1FY27, of which ~₹800 cr from a few accounts that "we don't expect to repeat" (call p6). We forecast other income of ₹{{F.otherIncome.0|num}} cr in FY27E and ₹{{F.otherIncome.1|num}} cr in FY28E.`,
      `**One-time tax charge.** Moving to the new ~25% tax regime cost ₹${n0(Q1.dtaCharge)} cr of deferred tax assets in Q1FY27; we model a FY27E tax rate of {{F.taxRate.0|pct}} and ~25% after.`,
      `**Coverage includes write-offs.** The ${QK[2].pcr}% provision coverage counts loans already written off; on the NPA stock alone it is ${QK[2].pcrExTwo}%. Both are high.`,
      '**ECL transition from 1-Apr-2027.** The bank says ~60% of the requirement is already provided and the rest will come over 4-5 quarters (call p15); the exact amount is not disclosed (gap).',
      '**Standalone basis.** Screener\'s consolidated UCO page stops at FY25, so this report uses standalone figures; consolidated FY26 and Q1FY27 figures were not used (data gap).',
    ] },
    { callout: '**Accounting flag: AMBER.** We found nothing suggesting misstatement, but a large share of recent profit growth came from recoveries and lower tax, not the core business, and the ECL transition amount is not disclosed.' },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
