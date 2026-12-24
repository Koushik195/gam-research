// Bank of Maharashtra report, part 4: capital, ROA → ROE tree, moat scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./MAHABANK.ctx');
const { C, F, V, A, AS, fin, fi, n0, n1, n2, pc, Q1, K, AK, G27, EQ, ctiCo, raise, shares26 } = X;
const yrs = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const pctAvg = (k, l) => { const i = fi(l); return fin[k][i] / fin.avgAum[i] * 100; };

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CRAR 18.6% today, but 16-18% growth at full tax needs the planned ₹5,000 cr',
  blocks: [
    { p: `CRAR was ${Q1.crar}% at Jun-2026 (CET1 ${Q1.cet1}%, Tier 1 16.35%), after 18.36% / 14.59% at Mar-2026 and 20.53% / 15.83% at Mar-2025, the year of the ₹3,500 cr QIP (AR FY26 p.122). Risk-weighted assets grew 25% in FY26 to ₹2.10 lakh crore while CET1 capital grew 15%. With ROE of ~18-21% and a ~22% payout, retained profit grows equity ~15-16% a year: enough for ~15% asset growth, not 18-20%. The board has approved a ₹${n0(EQ.planFy27.amountCr)} cr equity raise for FY27 (RBI and shareholder approvals in place; government approval pending at 30-Sep-2026). It is not in our base: issued near the 30-Sep price it would add ~${n0(raise.sh)} cr shares (${n1(raise.pctSh)}%) and ~₹${n1(raise.bvAdd)} to FY28E book per share, and lower ROE by roughly 1.5-2 points.` },
    { pair: [
      { type: 'column', title: 'CRAR, FY22-FY26 and Q1FY27', unit: 'Capital adequacy ratio (%)', x: [...AK.map(a => a.fy), 'Q1FY27'], series: [{ name: 'CRAR', values: [...AK.map(a => a.crar), Q1.crar], fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: 'AR FY26 p.28, p.122; Q1FY27 results' },
      { type: 'line', title: 'Leverage: ~13x assets to equity', unit: 'Total assets ÷ net worth (x)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 8, max: 20, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Engine limit:** the lender engine proxies capital by equity ÷ advances; it has no risk-weighted assets, CET1 or CRAR forecast. We cite the reported ratios rather than forecast them.' },
  ],
};

const tree = yrs.map(l => [l, pctAvg('nii', l), pctAvg('otherIncome', l), -pctAvg('opex', l), -pctAvg('provisions', l), fin.taxRate[fi(l)], fin.pat[fi(l)] / fin.avgAum[fi(l)] * 100, fin.roa[fi(l)], fin.assetsToEquity[fi(l)], fin.roe[fi(l)]]);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA → ROE: a ~1.8% ROA on 13x leverage gave 23%; full tax takes ROA to ~1.4% and ROE to ~18%',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree (% of average advances unless stated)', head: ['Year', 'NII', 'Other income', 'Opex', 'Provisions', 'Tax rate', 'Profit ÷ advances', 'ROA (assets)', 'Assets ÷ equity (x)', 'ROE'], rows: tree.map(r => [r[0], n2(r[1]), n2(r[2]), n2(r[3]), n2(r[4]), n1(r[5]), n2(r[6]), n2(r[7]), n1(r[8]), n1(r[9])]), source: 'Screener.in (consolidated), Q4FY24 presentation, AR FY26; GAM estimates FY27-29E' } },
    { p: 'FY26\'s ROE of {{fin.roe.11|pct}} came from ~5.2% NII on advances plus ~1.3% other income, less 2.4% operating cost and 1.1% provisions, taxed at only 10.7%. In our forecast the pre-tax return on advances slips only a little (margin down ~25bp, costs down ~10bp), but the tax rate rises to 25%, so ROA falls toward {{F.roa.2|pct}} and ROE to {{F.roe.2|pct}} by FY29E. That is still among the best returns of any Indian bank, and well above our 13.1% cost of equity.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real funding moat in Maharashtra\'s public accounts; lending is good but not unique',
  blocks: [
    { verdicts: [
      ['Low-cost deposits', 'Advantage', `CASA ${AK[4].casa}% (FY26), above 50% every year since FY20; current accounts ~16.5% of deposits (HSIE); cost of deposits ${Q1.costOfDeposits}%.`, 'Durable while it keeps state and public-sector mandates; concentrated in one state.'],
      ['Cost efficiency', 'Advantage', `Cost-to-income ${AK[4].costToIncome}% (FY26), down from ${AK[0].costToIncome}% (FY22); business per employee ₹41 cr (AR FY26).`, 'Branch expansion (~200 a year) and PSU wage settlements work against it.'],
      ['Underwriting', 'Parity to advantage', `GNPA ${Q1.gnpa}%, NNPA ${Q1.nnpa}%, PCR ${Q1.pcr}%; but agri NPA ~8% (Mar-2024) and slippages ~1.2% of advances.`, 'Untested at 20%+ growth through a downturn.'],
      ['Scale and distribution', 'Disadvantage', `${n0(Q1.branches)} branches; a fraction of SBI, Bank of Baroda or Canara Bank; little presence outside Maharashtra.`, 'Growth outside the home state costs more.'],
      ['Ownership and capital access', 'Mixed', 'Government ownership gives deposit trust and public mandates, but every equity raise needs government approval; capital is the binding constraint.', 'Structural.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'AR FY26; Q1FY27 results; HSIE (21-Apr-2026); Q4FY24 presentation; GAM Research' },
    { callout: '**Verdict:** Bank of Maharashtra has a funding moat (cheap public and savings money in its home state) that most PSU peers lack, and it has used it well: the best ROA and cost ratio in the group. It is not a moat that compounds faster than deposits grow, and it sits inside a government-owned structure that sets pay, board appointments and capital.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +27%, NIM 3.79%, GNPA 1.45%; FY27 guidance kept',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 (standalone, ₹ crore unless stated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Operating profit', n0(Q1.opProfit / (1 + Q1.opProfitYoY / 100)), n0(K[3].opProfit), n0(Q1.opProfit), pc(Q1.opProfitYoY)],
      ['Other income', '825', '938', n0(Q1.otherIncome), pc(Q1.otherIncomeYoY)],
      ['Provisions incl. tax', '–', '–', n0(Q1.provInclTax), '+12%'],
      ['Net profit', n0(Q1.patPrev), n0(K[3].pat), n0(Q1.pat), pc(Q1.patYoY)],
      ['NIM / ROA / ROE (%)', `${Q1.nimPrev} / – / –`, `${K[3].nim} / ${K[3].roa} / –`, `${Q1.nim} / ${Q1.roa} / ${Q1.roe}`, ''],
      ['GNPA / NNPA (%)', `${K[0].gnpa} / ${K[0].nnpa}`, `${K[3].gnpa} / ${K[3].nnpa}`, `${Q1.gnpa} / ${Q1.nnpa}`, ''],
    ], source: 'Q1FY27 results (PSU Connect, Multibagg, 10-Jul-2026); Q4FY26 (Free Press Journal, 20-Apr-2026). Q1FY26 operating profit = Q1FY27 ÷ (1 + 21.3%); other income Q1FY26 and Q4FY26 from Screener quarterly (consolidated).' } },
    { exhibit: { type: 'table', title: 'What management guided for FY27 (known by 30-Sep-2026)', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['Advances growth', G27.advances, 'Net advances +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}'],
      ['Deposit growth', G27.deposits, 'Not modelled separately (one funding line)'],
      ['NIM', G27.nim, 'NII ÷ avg advances {{F.nim.0|pct}} (our basis; ~3.7% on the company\'s)'],
      ['Credit cost', G27.creditCost, '{{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}}'],
      ['Cost-to-income', G27.costToIncome, `${n1(ctiCo(fi('FY27E')))}% / ${n1(ctiCo(fi('FY28E')))}% / ${n1(ctiCo(fi('FY29E')))}% (company-style)`],
      ['ROA / ROE', `${G27.roa} / ${G27.roe}`, '{{F.roa.0|pct}} / {{F.roe.0|pct}} (FY27E, at a 15% tax rate)'],
      ['GNPA / NNPA', `${G27.gnpa} / ${G27.nnpa}`, 'Not modelled'],
    ], source: 'FY27 guidance (Q4FY26 call, reaffirmed after Q1FY27; Multibagg 10-Jul-2026)' } },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, flattered by a low tax rate and buffer releases',
  blocks: [
    { p: 'The auditors gave an unmodified opinion on the FY26 accounts, with an emphasis of matter on the ₹1,010 cr additional COVID-19 contingency provision (AR FY26). Two items make recent profit look better than its run-rate: (1) tax: the bank paid no current tax in FY25 and its effective rate was 3.5% (FY25) and 10.7% (FY26) because losses from FY17-FY19 were being set off; no deferred-tax asset on accumulated losses remains (AR FY26 p.171), so the rate should normalise toward 25%; (2) provisions: FY26 provisions fell 17% while advances grew 22%, helped by lower standard-asset provisions (₹417 cr vs ₹1,105 cr) and buffer releases (₹250 cr more in Q1FY27). Recoveries from written-off accounts (₹986 cr in FY24) are a recurring but lumpy part of other income. None of this is aggressive; it is the tail of a clean-up.' },
    { pair: [
      { type: 'column', title: 'Provisions excl. tax: down in FY26', unit: '₹ crore', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Provisions', ref: 'fin.provisions', fmt: 'num' }], labels: 'all', source: 'Q4FY24 presentation; AR FY26 p.162; GAM estimates' },
      { type: 'column', title: 'Profit before and after tax: the gap widens', unit: '₹ crore', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'PBT', ref: 'fin.pbt', fmt: 'num' }, { name: 'PAT', ref: 'fin.pat', fmt: 'num' }], labels: 'none', source: 'Screener.in (FY24 tax moved out of expenses); GAM estimates' },
    ] },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
