// Aptus report, part 4: funding and liquidity, capital and leverage, ROA tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./APTUS.ctx');
const { C, F, A, b, Q1, G27, F26, n0, n1, n2, pc, V } = X;
const FU = C.funding.fy26Mix;
const pctAum = (arr, i) => arr[i] / F.avgAum[i] * 100;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: bank loans and securitisation, AA-rated, long-dated and well covered',
  blocks: [
    { p: `Aptus borrows mainly from banks. In Mar-2026 term loans were ${FU.termLoans}% of funding, securitisation and direct assignment ${FU.securitisationDa}% (pass-through certificates ${FU.ptc}%, assignment ${FU.da}%), NCDs ${FU.ncd}% and National Housing Bank refinance ${FU.nhb}%; by Jun-2026 banks were ${Q1.fundingMix.banks}% and NHB only ~${Q1.fundingMix.nhb}% (a ₹500 cr NHB application was pending). It has 25+ lenders, no commercial paper or short-term loans, and an average borrowing tenure of ~80 months. Both ICRA and CARE rate it AA (Stable). Liquidity was ₹${n0(Q1.liquidity)} cr in Jun-2026, including ₹${n0(Q1.unavailedSanctions)} cr of undrawn bank lines, about two to three months of disbursements and repayments. The asset-liability table shows inflows above outflows in every maturity bucket (Mar-2026).` },
    { exhibit: { type: 'table', title: 'Funding mix and cost', head: ['', 'Mar-2026', 'Jun-2026'], rows: [
      ['Banks (term loans)', `${FU.termLoans}%`, `${Q1.fundingMix.banks}%`],
      ['Securitisation / assignment', `${FU.securitisationDa}%`, `${Q1.fundingMix.securitisation}%`],
      ['NCDs', `${FU.ncd}%`, `${Q1.fundingMix.ncd}%`],
      ['NHB refinance', `${FU.nhb}%`, `~${Q1.fundingMix.nhb}% (balance)`],
      ['Cost of borrowing (company)', '8.1% (Q4FY26)', '8.0%'],
      ['Floating-rate share of borrowings', 'n.d.', `${Q1.floatingPct}% (repo-linked ${Q1.repoLinkedPct}%, MCLR ${Q1.mclrPct}%)`],
    ], source: 'Q4FY26 presentation p34; Q1FY27 call (1-Aug-2026) p4, p7, p14' } },
    { callout: '**So what:** funding is not a constraint. With borrowings only 1.6x equity, Aptus can negotiate on price ("we can wait and bring the lenders at our terms", CFO). The main funding risk is a rise in rates: most borrowings reprice with the repo rate or MCLR while most loans are effectively fixed for long periods.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: 71% CRAR and 1.6x debt to equity; the lazy balance sheet is a choice',
  blocks: [
    { p: `Capital adequacy (standalone HFC) was 71.0% in Mar-2026, against a regulatory minimum of 15%; it was 77.4%, 73.0% and 71.3% in the three years before. Total assets were only ${n2(A.totalAssets[b] / A.netWorth[b])}x net worth in FY26. Aptus has not needed equity since the 2021 IPO and pays out ~25% of profit. In our model leverage (assets ÷ equity) rises from {{fin.assetsToEquity.10|n2}}x to {{fin.assetsToEquity.13|n2}}x by FY29E, which is why ROE holds at ~20% even as ROA slips from {{fin.roa.10|pct}} to {{F.roa.2|pct}}.` },
    { pair: [
      { type: 'line', title: 'Leverage creeps up slowly from a very low base', unit: 'Total assets ÷ net worth (x)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n2' }], labels: 'all', min: 0, max: 4, source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'ROA falls a little, ROE holds at ~20%', unit: '% (ROA on total assets; ROE on average equity)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Our view:** the low leverage is both the safety net and the cap on returns. A buyback or a higher payout would lift ROE but management has given no sign of either; it prefers to fund 20%+ growth and new products in the NBFC. We assume a 25% payout and no capital action.' },
  ],
};

const tree = [0, 1, 2].map(i => ({ ii: pctAum(F.interestIncome, i), fee: pctAum(F.feeIncome, i), int: pctAum(F.interest, i), opex: pctAum(F.opex, i), prov: pctAum(F.provisions, i), oi: pctAum(F.otherIncome, i), pbt: pctAum(F.pbt, i), pat: pctAum(F.pat, i) }));
const roaTree = {
  id: 'roatree', nav: 'ROA tree', kicker: 'Returns', title: 'The ROA tree: ~10% pre-tax return on assets, ~20% ROE at 2.6x leverage',
  blocks: [
    { exhibit: { type: 'table', title: 'Return on average AUM (%)', head: ['', 'FY25 (co.)', 'FY26 (co.)', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Interest income', '17.8', '17.3', ...tree.map(t => n1(t.ii))],
      ['Assignment gain + fees and other income', '0.7', '1.4', ...tree.map(t => n1(t.fee + t.oi))],
      ['Interest expense', '(5.6)', '(5.4)', ...tree.map(t => `(${n1(t.int)})`)],
      ['**Net income margin**', '**13.0**', '**13.3**', ...tree.map(t => `**${n1(t.ii + t.fee + t.oi - t.int)}**`)],
      ['Operating expenses', '(2.6)', '(2.7)', ...tree.map(t => `(${n1(t.opex)})`)],
      ['Credit cost', '(0.3)', '(0.5)', ...tree.map(t => `(${n2(t.prov)})`)],
      ['**Profit before tax**', '**10.0**', '**10.1**', ...tree.map(t => `**${n1(t.pbt)}**`)],
      ['Profit after tax (ROA on AUM)', '7.7', '7.9', ...tree.map(t => n1(t.pat))],
      ['ROE', '18.8', '20.1', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}'],
    ], source: 'Q4FY26 presentation p33 (company, on average AUM; FY26 revenue from operations 17.3% incl. interest on deposits); GAM estimates FY27-29E (our split: interest income vs fees as in the model)' } },
    { p: 'The tree shows why Aptus is unusual. A prime HFC earns a 2-3% net margin on assets and makes up for it with 6-8x leverage; Aptus earns 13% and uses 2.6x. Its costs (2.7%) are higher than a prime lender\'s but small next to its margin. The weak points are the ones that can move: the assignment gain (1.0% of AUM in FY26, fading), the credit cost (0.3% → 0.5% → our ~0.55-0.6%) and the yield if competition forces more rate cuts.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real but narrow moat: underwriting know-how in four states, not a brand or a cost of funds',
  blocks: [
    { verdicts: [
      ['Underwriting of informal income', 'Strong', 'Credit losses of 0.2-0.8% of AUM a year since FY21 on a book of self-employed, low-income borrowers; fully in-house credit, legal and technical teams.', 'The core of the business; hard to copy quickly.'],
      ['Cost of funds', 'Weak', 'AA rating and an 8.0% cost of borrowing, vs 7.2% at AAA-rated Bajaj Housing Finance (Q1FY27) and cheaper deposits at banks.', 'No funding edge; the moat is on the asset side.'],
      ['Cost to serve', 'Moderate', 'Opex 2.7% of AUM with 3,800 staff and 372 branches; digital agreements (92%) and collections (94%).', 'Efficient for small tickets, not uniquely so.'],
      ['Distribution', 'Moderate', 'Dense branch network in AP, TN, Telangana, Karnataka; rivals poach field staff (attrition 40-45%).', 'Local density helps; people leave.'],
      ['Customer stickiness', 'Moderate', 'Long-tenure, small-ticket loans to borrowers with few alternatives; cross-sell to 2 lakh customers planned via the NBFC.', 'Low balance-transfer risk vs prime lenders.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Company presentations and calls; GAM Research' },
    { callout: '**Verdict: a narrow moat.** Aptus\'s edge is a decade of credit data and an in-house process for judging undocumented incomes in a few southern states. It shows in the returns. It does not protect growth outside those states, and it can be eroded by competitors hiring its people.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: AUM +${Q1.aumGrowth}%, profit +${Q1.patGrowth}%, guidance kept; the miss was in collections`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 against FY27 guidance', head: ['Metric', 'Q1FY27', 'FY27 guidance', 'Verdict'], rows: [
      ['AUM growth (YoY)', `+${Q1.aumGrowth}% (₹${n0(Q1.aum)} cr)`, G27.aumGrowth, 'Just below'],
      ['Disbursement growth', `+${Q1.disbGrowth}%; July +${Q1.julyDisbGrowth}%`, `Q2: ${G27.q2Disb}`, 'On track'],
      ['Spread', '9.0% (yield 17.1%, CoB 8.0%)', G27.spread, 'In line'],
      ['Opex ÷ AUM', '2.7%', G27.opexToAum, 'In line'],
      ['Credit cost', '~0.6% (HFC 0.24%, NBFC 1.4%)', G27.creditCost, 'Top of range'],
      ['ROE', `${Q1.roe}%`, G27.roe, 'In line'],
      ['Branches added', `${Q1.branchesAdded} (372 total)`, G27.branches, 'Ahead'],
      ['Gross NPA / 30+ DPD', `${Q1.gnpa}% / ${Q1.dpd30}%`, 'not guided', 'Worse (Mar-26: 1.52% / 6.21%)'],
    ], source: 'Q1FY27 call transcript (1-Aug-2026); Q4FY26 presentation p5; Emkay (2-Aug-2026)' } },
    { p: 'Two new items came up on the call. Management is evaluating new lending products in the NBFC (more detail promised with Q2) to sell to its ~2 lakh existing customers, and it will report HFC and NBFC data separately from the September 2026 quarter. Both are sensible; the first adds execution risk to a business whose strength has been focus.' },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, two items to watch (assignment gains and thin provisions)',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Item', 'What we found', 'Flag'], wide: [1], rows: [
      ['Assignment (derecognition) gains', `₹${F26.derecognitionGain} cr in FY26 vs ₹16 cr in FY25: ~10% of FY26 profit before tax. Booked up front under Ind AS; margin guided down from 23% to 12-15% of off-book AUM.`, 'AMBER'],
      ['Provision cover', `ECL ₹${n0(F26.ecl)} cr = 1.0% of loans; Stage 3 cover 25%; Stage 1 cover cut from 0.4% to 0.3% (model-driven). Losses are taken through write-offs past ~530 days.`, 'AMBER'],
      ['Tax rate', 'Fell to ~20-21% in Q4FY26-Q1FY27 from 23% on deductible write-offs (management says this continues).', 'GREEN'],
      ['Audit', 'Unmodified opinion for FY26 (Sundaram & Srinivasan); interim dividends compliant with Section 123.', 'GREEN'],
      ['Cash vs profit', 'Operating cash flow negative every year as loans grow; equity grows with retained profit; no capitalised costs of note.', 'GREEN'],
    ], source: 'Annual Report FY2025-26; Q4FY26 presentation p29, p31; Q1FY27 call' } },
    { callout: '**Accounting flag: AMBER.** Nothing looks wrong, but ~10% of pre-tax profit came from up-front assignment gains in FY26, and provisions are thin for a book whose bad loans are rising. Both make reported profit a little flattering at this point in the cycle.' },
  ],
};

module.exports = { funding, capital, roaTree, moat, guidance, earningsQuality };
