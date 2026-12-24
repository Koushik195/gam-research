// Bank of India report, part 4: capital, ROA → ROE tree, moat scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./BANKINDIA.ctx');
const { F, V, AS, fin, fi, n0, n1, n2, pc, Q1, K, AK, G27, ctiCo } = X;
const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const pctAvg = (k, l) => { const i = fi(l); return fin[k][i] / fin.avgAum[i] * 100; };

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CET1 16% and no equity needed; growth is funded by retained profit and bonds',
  blocks: [
    { p: `CRAR was ${Q1.crar}% at Jun-2026 (CET1 ${Q1.cet1Sa}%, Tier 1 16.27%, standalone; consolidated CRAR ${Q1.crarConsol}%, CET1 ${Q1.cet1Consol}%), up from 17.39% a year earlier, on risk-weighted assets of ₹${n0(Q1.rwa)} cr (62% of gross advances). Retained profit now adds ~1.5 points of CET1 a year, more than 15-16% loan growth consumes. The board approved ₹2,500 cr of AT1 and ₹5,000 cr of Tier II bonds for FY27, and no equity issue. The government's 73.38% already meets the 25% public-shareholding rule, so no QIP is forced either. In our model the share count stays at 455 cr; equity ÷ advances drifts from ~11.8% to ~{{F.equityToAum.2|pct}}.` },
    { pair: [
      { type: 'column', title: 'CET1 up 1.45 points in a year', unit: 'CET1 and CRAR, standalone (%), Jun-2025 vs Jun-2026', x: ['Jun-2025', 'Jun-2026'], series: [{ name: 'CET1', values: [14.52, Q1.cet1Sa], fmt: 'pct' }, { name: 'CRAR', values: [17.39, Q1.crar], fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Q1FY27 presentation p.29' },
      { type: 'line', title: 'Leverage drifts up from 13x to ~14.5x', unit: 'Total assets ÷ net worth (x), consolidated', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 8, max: 16, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Engine limit:** the lender engine proxies capital by equity ÷ advances; it has no risk-weighted assets, CET1 or CRAR forecast. The bank reports them quarterly; we cite them rather than forecast them.' },
  ],
};

const tree = yrs.map(l => [l, pctAvg('nii', l), pctAvg('otherIncome', l), -pctAvg('opex', l), -pctAvg('provisions', l), fin.taxRate[fi(l)], fin.patAttrib[fi(l)] / fin.avgAum[fi(l)] * 100, fin.roa[fi(l)], fin.assetsToEquity[fi(l)], fin.roe[fi(l)]]);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA → ROE: a ~0.9% ROA on ~13x leverage gives ~12-13% ROE; better needs margin, not lower provisions',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree, consolidated (% of average advances unless stated)', head: ['Year', 'NII', 'Other income', 'Opex', 'Provisions', 'Tax rate', 'Profit ÷ advances', 'ROA (assets)', 'Assets ÷ equity (x)', 'ROE'], rows: tree.map(r => [r[0], n2(r[1]), n2(r[2]), n2(r[3]), n2(r[4]), n1(r[5]), n2(r[6]), n2(r[7]), n1(r[8]), n1(r[9])]), source: 'Screener.in (consolidated), company presentations; GAM estimates FY27-29E' } },
    { p: `Between FY23 and FY26 provisions fell from 1.6% to 0.44% of average advances and ROE nearly doubled to {{fin.roe.11|pct}} (consolidated book incl. revaluation reserves; the company's own ROE, on a narrower book, was 14.9%). NII on advances fell from ~4.5% (FY23) to 3.6% at the same time. With provisions already near a floor, further ROE gains must come from margin or costs. In our forecast ROA stays near {{F.roa.0|pct}}-{{F.roa.2|pct}} and ROE ~12-13%, about a point below our 13.7% cost of equity.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: reach and a government backstop, but no pricing power',
  blocks: [
    { verdicts: [
      ['Deposit franchise and reach', 'Advantage', '5,534 branches (5,510 domestic) and 38,365 customer touchpoints at Jun-2026; government ownership reassures depositors.', 'Durable, but the CASA ratio has fallen from 43.2% (Mar-2024) to 36.7% (Jun-2026).'],
      ['Government ownership', 'Mixed', 'Implicit sovereign support and a 2021 government capital injection (₹3,000 cr); but directed lending (priority-sector loans 47% of adjusted net bank credit vs a 40% target) and government-set pay and appointments.', 'Permanent: protects depositors more than shareholders.'],
      ['Underwriting', 'Parity', 'GNPA 1.81%, SMA 0.52% today; but FY16-FY20 losses came from its own corporate lending.', 'Untested through a full cycle since the clean-up.'],
      ['Cost efficiency', 'Parity', 'Cost-to-income 46-51% (guided 48-49%); staff costs 60% of opex.', 'Wage settlements are set industry-wide.'],
      ['Loan pricing / yield', 'Disadvantage', '66% repo-linked domestic loans; NIM 2.52%, low-margin overseas trade finance.', 'Structural for a large PSU bank.'],
      ['Overseas network', 'Parity', '46 foreign offices; overseas net profit ₹1,845 cr in FY26 on ₹1.17 lakh cr of overseas advances (Mar-2026).', 'Diversifies, but at thin margins.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Q1FY27 and Q4FY26 presentations; Q1FY27 call; GAM Research' },
    { callout: '**Verdict:** no moat in the sense that matters for shareholders. Bank of India has scale, reach and a government backstop, which make it safe for depositors; but it cannot price above peers, its margin is below the system\'s, and its ROE has only just reached its cost of equity after a decade below it. That is why it trades below book.' },
  ],
};

const k0 = K[0], k1 = K[1], k2 = K[2];
const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +36%, cost-to-income 46%, NIM 2.52%; FY27 guidance',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 (standalone, global, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Net interest income', n0(k0.nii), n0(k1.nii), n0(k2.nii), pc((k2.nii / k0.nii - 1) * 100)],
      ['Other income', n0(k0.otherIncome), n0(k1.otherIncome), n0(k2.otherIncome), pc((k2.otherIncome / k0.otherIncome - 1) * 100)],
      ['Operating expenses', n0(k0.opex), n0(k1.opex), n0(k2.opex), pc((k2.opex / k0.opex - 1) * 100)],
      ['Operating profit', n0(k0.opProfit), n0(k1.opProfit), n0(k2.opProfit), pc((k2.opProfit / k0.opProfit - 1) * 100)],
      ['Provisions (excl. tax)', n0(k0.provisions), n0(k1.provisions), n0(k2.provisions), pc((k2.provisions / k0.provisions - 1) * 100)],
      ['Net profit', n0(k0.pat), n0(k1.pat), n0(k2.pat), pc((k2.pat / k0.pat - 1) * 100)],
      ['NIM / ROA / ROE (%)', `${k0.nim} / ${k0.roa} / ${k0.roe}`, `${k1.nim} / ${k1.roa} / ${k1.roe}`, `${k2.nim} / ${k2.roa} / ${k2.roe}`, ''],
    ], source: 'Q1FY27 presentation p.16-20 (24-Jul-2026)' } },
    { p: 'Two things flattered the quarter: recoveries from written-off loans (₹609 cr, +89% YoY) and other non-interest income (+87%); treasury gains halved (₹414 cr vs ₹820 cr). Opex grew only 3% YoY, a pace management does not expect to last: it guides cost-to-income of 48-49% for the year.' },
    { exhibit: { type: 'table', title: 'What management guided (known by 30-Sep-2026)', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['Advances growth', G27.advances, 'Net advances +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}'],
      ['Deposits growth', G27.deposits, 'Funding is the balancing item'],
      ['NIM', G27.nim, 'NII ÷ average advances held near {{F.nim.0|pct}} (our basis, not comparable to the company NIM)'],
      ['Cost-to-income', G27.costToIncome, `${n1(ctiCo(fi('FY27E')))}% / ${n1(ctiCo(fi('FY28E')))}% / ${n1(ctiCo(fi('FY29E')))}% (consolidated, company-style)`],
      ['ROA', G27.roa, '{{F.roa.0|pct}} / {{F.roa.1|pct}} / {{F.roa.2|pct}} (on our consolidated total assets)'],
      ['Gross NPA', G27.gnpa, 'Not modelled (credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}})'],
    ], source: 'Q1FY27 call (24-Jul-2026); Annual Report FY26 MD&A' } },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but a quarter of other income is recoveries that will fade',
  blocks: [
    { p: 'The auditors\' limited review of the Q1FY27 results was unmodified. The quality question is the mix of other income: of ₹9,874 cr in FY26 (standalone), ₹2,674 cr (27%) was recovery of loans written off in earlier years and ₹1,674 cr treasury gains; only ₹2,177 cr was commission and cross-selling fees. Recoveries are real cash, but the pool of written-off loans shrinks every year. Provisions are also near a floor: credit cost of 0.44% of advances in FY26 is the lowest in our data, helped by write-backs on standard assets. Consolidated FY26 profit includes a ₹281 cr exceptional loss (Q1FY26, Screener). Tax is at the normal ~25%.' },
    { pair: [
      { type: 'hbar', title: 'FY26 other income: recoveries and treasury are ~44%', unit: 'Standalone other income, FY26 (₹ crore)', x: X.SG.otherIncomeFY26.rows.map(r => r[0]), series: [{ name: 'FY26', values: X.SG.otherIncomeFY26.rows.map(r => r[2]), fmt: 'num' }], labels: 'all', source: X.SG.otherIncomeFY26.src },
      { type: 'column', title: 'Tax rate normal at ~25% since FY25', unit: 'Tax ÷ PBT, consolidated (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Tax rate', ref: 'fin.taxRate', fmt: 'pct' }], labels: 'all', min: 0, max: 45, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
