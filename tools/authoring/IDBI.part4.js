// IDBI Bank report, part 4: capital and the sale arithmetic, ROA → ROE tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./IDBI.ctx');
const { C, F, AS, fin, fi, n0, n1, n2, pc, x2, Q1, QK, SALE, price, deal, bvps26, bvSep28, ciF, bankCI, ppopF } = X;
const G = C.guidance, FY = C.fy26;

const capital = {
  id: 'capital', nav: 'Capital & the sale', kicker: 'Capital', title: 'Twice the capital it needs, and a sale that would change the owner, not the share count',
  blocks: [
    { p: `Capital adequacy was 26.92% at Jun-2026 (Tier 1 26.38%, CET1 the same: no AT1 bonds), on risk-weighted assets of ₹2,30,728 cr; management's own floor is 18% (presentation p42). The leverage ratio is 11.6%. IDBI has not raised equity since FY21 and pays modest dividends (₹2.10 a share for FY25; none declared for FY26). Equity therefore piles up: on our numbers equity ÷ advances stays ~{{F.equityToAum.1|pct}} in FY28E.` },
    { p: `**The sale does not add capital.** The government (30.48%) and LIC (30.24%) are selling existing shares; the share count stays ${n1(Q1.sharesCr)} cr. At the reported ₹${deal.bid} a share the 60.72% block is worth ~₹${n0(deal.valueCr)} cr (the press said ~₹53,000 cr). The buyer would then have to make an open offer to the other shareholders under SEBI's takeover rules; with LIC and the government keeping ~34%, the free float that could tender is only the 5.28% held by the public today. SEBI said in Jan-2023 that the buyer must bring public shareholding to 25% within one year, helped by reclassifying the government's residual ~15% (voting capped at 15%) as public.` },
    { exhibit: { type: 'table', title: 'What the reported ₹81 bid implies (our arithmetic)', head: ['Measure', 'Value', 'Note'], wide: [2], rows: [
      ['Value of the 60.72% stake', `₹${n0(deal.valueCr)} cr`, `${n1(Q1.sharesCr)} cr shares × 60.72% × ₹${deal.bid}`],
      ['Implied market value of the bank', `₹${n0(deal.impliedMcap)} cr`, `vs ₹${n0(X.mcap)} cr at the ${X.ASOF_TXT} close`],
      ['vs the 30-Sep-2026 close', pc(deal.vsPrice), `close ₹${n1(price)}`],
      ['P/B, Mar-26 book (Screener, incl. revaluation reserve)', `${x2(deal.pbScreener)}x`, `book ₹${n1(bvps26)}; the press called ₹77 "~1.2x trailing book"`],
      ['P/B, Jun-26 book (bank, excl. revaluation reserve)', `${x2(deal.pbBank)}x`, `book ₹${n1(Q1.bvps)}`],
      ['P/B, our Sep-28E book', `${x2(deal.pbSep28)}x`, `book ₹${n1(bvSep28)}`],
      ['P/E, our FY27E EPS', `${n1(deal.pe27)}x`, `EPS ₹${n2(F.eps[0])}`],
    ], source: 'Business Today (15-Jul-2026, citing The Economic Times); Q1FY27 presentation p32; GAM estimates' } },
    { callout: '**Our view:** for the buyer, ₹81 is ~1.1x the book we expect two years out, for a clean bank with surplus capital that it can lever up: a fair-to-cheap price for control. For a minority holder the deal is a reference, not a floor: the price is unconfirmed, the first round failed on price, and approvals are pending.' },
  ],
};

const cols = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null || !isFinite(v) ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const avgA = i => fin.avgAum[i] ?? (fin.aum[i] + fin.aum[i - 1]) / 2;
const oiPct = i => fin.otherIncome[i] / avgA(i) * 100, ppopPct = i => fin.nim[i] + oiPct(i) - fin.opexPct[i];
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: write-backs made FY25-FY26 ROA ~2%; core ROA is ~1.2-1.3%',
  blocks: [
    { p: 'ROE is return on assets times leverage. IDBI\'s leverage is low (equity ~15% of assets), so it needs a high ROA to earn its cost of equity. FY25-FY26 ROA was high because provisions were negative and other income included bond gains and recoveries; once those normalise, ROA on total assets falls to ~1.2-1.3% and ROE to ~9%.' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average advances', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest earned (all assets)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expended', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= NII', i => fin.nim[i], true),
      lineOf('+ Other income (fees, treasury, recoveries)', oiPct),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', ppopPct, true),
      lineOf('− Provisions (credit cost)', i => fin.creditCost[i]),
      lineOf('− Tax', i => (ppopPct(i) - fin.creditCost[i]) * (1 - fin.pat[i] / fin.pbt[i])),
      lineOf('= ROA on advances', i => fin.roaAum[i], true),
      lineOf('× Average advances ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Company, Screener.in (FY25-FY26 tax restated, IDBI.patch.js); GAM estimates. ROA on total assets: {{fin.roa.11|pct}} FY26, {{F.roa.1|pct}} FY28E.' } },
    { callout: `**What changes:** NII per rupee of advances falls (rate cuts, no tax-refund interest), other income drops by a third (no repeat of FY26's bond gains), and provisions turn positive. Bank-style cost-to-income rises from ${n1(bankCI(fi('FY26')))}% (FY26) to ${n1(ciF[0])}% in FY27E. Management targets ROA above 1.5% and ROE above 15%; on core earnings and today's capital we do not see either before FY29E.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: no moat; a sticky deposit base and a clean balance sheet',
  blocks: [
    { verdicts: [
      ['Low-cost deposits', 'Moderate', 'CASA 43.6% (Jun-26), cost of deposits 4.59%; down from 56.8% CASA in FY22.', 'Better than most private mid-size banks, eroding.'],
      ['Underwriting', 'Improved, untested', 'Slippage ratio 0.60%; SMA 1.74%; the bad corporate book of 2015-2019 is written off.', 'A retail book built mostly after 2019; no full cycle yet.'],
      ['Distribution', 'Moderate', 'LIC as promoter (business synergies since 2019, AR FY26 pdf p95); branch count not captured (gap).', 'Would change under a new owner.'],
      ['Cost efficiency', 'Weak-Moderate', `Cost-to-income ${n1(bankCI(fi('FY26')))}% FY26 on our basis; 52% in Q1FY27 (company); PSU wage structure.`, 'Not a source of advantage.'],
      ['Capital', 'Strong (excess)', 'CRAR 26.9% vs an 18% floor.', 'Safety, but a drag on ROE.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q1FY27 presentation; AR FY26; GAM Research' },
    { callout: '**Verdict: no moat.** IDBI is a clean, over-capitalised, ordinary bank. Its value to a buyer is the licence, the deposit base and the surplus capital, not a franchise competitors cannot copy.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +5% only because of write-backs; operating profit fell 8%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (standalone, ₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Net interest income', n0(Q1.nii), `+${Q1.niiGrowth}%`, 'NIM 3.61% (core 3.34%), −54bp QoQ'], ['Other income', n0(Q1.otherIncome), `${Q1.otherIncomeGrowth}%`, `Fees ₹${n0(Q1.fees)} cr (+19%); treasury ₹${n0(Q1.treasury - 47)} cr vs ₹603 cr`],
      ['Operating expenses', n0(Q1.opex), '+4%', 'Cost-to-income 52.0%'], ['Operating profit', n0(Q1.ppop), `${Q1.ppopGrowth}%`, ''], ['Provisions (excl. tax)', n0(Q1.provisions), '–', 'Write-back: ₹703 cr from investment depreciation'],
      ['Profit before tax', n0(Q1.pbt), '+11%', ''], ['Net profit', n0(Q1.pat), `+${Q1.patGrowth}%`, 'ROA 1.89%, ROE 14.8%; consolidated ₹2,131 cr'], ['Advances', n0(Q1.advances), `+${Q1.advGrowth}%`, '+2% QoQ'], ['Deposits', n0(Q1.deposits), `+${Q1.depGrowth}%`, '−6% QoQ'],
    ], source: 'Q1FY27 presentation p5-p12 (18-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management guides (Q1FY27 presentation, "Looking ahead")', head: ['Item', 'Guidance'], wide: [1], rows: [
      ['ROA / ROE', G.roa], ['NIM', G.nim], ['CASA', G.casa], ['Capital', G.crar], ['Cost-to-income', G.costToIncome], ['Credit cost', G.creditCost], ['NPAs', G.npa], ['Growth', G.growth],
    ], source: 'Q1FY27 presentation p42. No earnings-call transcript was found in our sources (gap).' } },
    { callout: `**Our read:** the guidance describes a steady, ordinary bank (NIM above 3.25%, growth 12-13%, credit cost below 0.40%), not one earning a 15% ROE without help. Our FY27E profit of ₹{{F.pat.0|num}} cr implies ~₹${n0((F.pat[0] - 2131) / 3)} cr a quarter for Q2-Q4 (Q1: ₹2,131 cr consolidated with a ₹637 cr write-back).` },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean books, low-quality profit growth',
  blocks: [
    { bullets: [
      `**Write-backs.** FY26 provisions were −₹1,088 cr and Q1FY27 −₹637 cr; FY26 ROA of ~2% would have been ~1.8% with a 0.25% credit cost (our arithmetic).`,
      `**Treasury.** Gains on sale and revaluation of investments were ₹${n0(FY.treasuryGains)} cr in FY26 (41% of other income) and ₹168 cr in Q1FY27; a ₹703 cr write-back of investment depreciation sat in Q1 provisions.`,
      `**Tax-refund interest.** ₹${FY.itRefundInterest} cr in FY26 (₹316 cr in Q4), ₹9 cr in Q1FY27: it moved the reported NIM by ~35bp in Q4FY26.`,
      '**Recoveries.** ₹880 cr from written-off accounts in FY26: real cash, but from a finite pool (₹55,555 cr written off, of which ₹15,752 cr is kept only to pursue guarantors).',
      '**Tax.** Effective tax 20% in FY26 vs 29% in FY25; a deferred tax asset remains (book ₹51.85 excluding it vs ₹55.41).',
      '**Screener data.** Screener put FY25-FY26 tax inside expenses; we restated it from the annual report (IDBI.patch.js).',
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing we read suggests misstatement (the FY26 auditors\' report was not read in full: gap), but a large share of FY24-FY26 profit came from items that cannot recur at that size. Reported ROE overstates the bank\'s earning power.' },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality, ppopF };
