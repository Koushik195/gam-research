// Federal Bank report, part 4: capital, ROA → ROE tree, moat scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./FEDERALBNK.ctx');
const { C, F, V, A, AS, fin, fi, n0, n1, n2, pc, Q1, K, AK, W, G27, ctiCo, warrantDil, shares26 } = X;
const i26 = fi('FY26'), yrs = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const pctAvg = (k, l) => { const i = fi(l); return fin[k][i] / fin.avgAum[i] * 100; };
const avgTa = l => { const i = fi(l); return (fin.totalAssets[i] + fin.totalAssets[i - 1]) / 2; };
const ofTa = (k, l, sign = 1) => sign * fin[k][fi(l)] / avgTa(l) * 100;

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CRAR 17% before Blackstone\'s ₹4,647 cr; growth is fully funded to FY29E',
  blocks: [
    { p: `CRAR was 16.97% at Jun-2026 (Tier 1 15.89%, standalone), up from 16.03% a year earlier as profit retention outpaced 4.5% QoQ growth in risk-weighted assets. The warrants add ₹${n0(W.dueCr)} cr on conversion (about 1.9 points of CRAR, our arithmetic) and ${n1(warrantDil.newShares)} cr shares (${n1(warrantDil.stakePct)}% of the enlarged equity). The issue price (₹${W.price}) was ~1.5x the Sep-2025 book per share (₹141.58), so it adds to book per share. In our model the money arrives in FY28E; consolidated equity ÷ advances stays at ~14-15% and assets ÷ equity ~10x.` },
    { pair: [
      { type: 'column', title: 'CRAR, FY22-FY26 and Q1FY27', unit: 'Capital adequacy ratio, standalone (%)', x: [...AK.map(a => a.fy), 'Q1FY27'], series: [{ name: 'CRAR', values: [...AK.map(a => a.crar), Q1.crar ?? 16.97], fmt: 'pct' }], labels: 'all', min: 10, max: 19, source: 'AR FY26 p.58-59; Q1FY27 presentation p.21' },
      { type: 'line', title: 'Leverage stays near 10x assets to equity', unit: 'Total assets ÷ net worth (x), consolidated', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 6, max: 13, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Engine limit:** the lender engine proxies capital by equity ÷ advances; it has no risk-weighted assets, CET1 or CRAR forecast. Federal reports CRAR and Tier 1 quarterly; we cite them rather than forecast them.' },
  ],
};

const tree = yrs.map(l => [l, pctAvg('nii', l), pctAvg('otherIncome', l), -pctAvg('opex', l), -pctAvg('provisions', l), fin.taxRate[fi(l)], fin.patAttrib[fi(l)] / fin.avgAum[fi(l)] * 100, fin.roa[fi(l)], fin.assetsToEquity[fi(l)], fin.roe[fi(l)]]);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA → ROE: a 1.2% ROA on ~10x leverage gives ~12% ROE; getting to 14-15% needs a ~1.4% ROA',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree, consolidated (% of average advances unless stated)', head: ['Year', 'NII', 'Other income', 'Opex', 'Provisions', 'Tax rate', 'Profit ÷ advances', 'ROA (assets)', 'Assets ÷ equity (x)', 'ROE'], rows: tree.map(r => [r[0], n2(r[1]), n2(r[2]), n2(r[3]), n2(r[4]), n1(r[5]), n2(r[6]), n2(r[7]), n1(r[8]), n1(r[9])]), source: 'Screener.in (consolidated), annual reports; GAM estimates FY27-29E' } },
    { p: `FY26's ROE of {{fin.roe.11|pct}} came from ~4.6% NII on advances plus ~1.8% other income, less 3.3% operating cost and 0.75% provisions (incl. the ₹456 cr floating buffer). In our forecast, better costs offset lower yields and ROA settles near {{F.roa.0|pct}}; ROE stays at ~12% because the warrant money (FY28E) adds equity faster than profit. A 14% ROE (our long-run assumption, and FY23-FY24's level) needs ROA of ~1.4% at ~10x leverage: roughly 20bp more margin or 20bp less cost than we model.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a genuine liability moat in NRI deposits; no advantage in lending',
  blocks: [
    { verdicts: [
      ['NRI deposits and remittances', 'Advantage', 'NR deposits > ₹1 lakh crore (~30% of deposits per ICICI Direct); remittance share 20.3%; Gulf and Kerala diaspora relationships built over decades.', 'Durable: trust and distribution are hard to copy; exposed to Gulf economies.'],
      ['Granular retail deposits', 'Advantage', '85% of deposits are CASA or retail < ₹3 cr; borrowings only 4.6% of assets.', 'Durable; but CASA ratio (32%) is below the industry (36%).'],
      ['Underwriting', 'Parity to advantage', 'GNPA 1.52%, NNPA 0.18%; avoided the unsecured and MFI excesses (unsecured < 5%, MFI ~1%).', 'Proven over FY22-FY26; untested in the higher-yield segments it is now growing.'],
      ['Cost efficiency', 'Disadvantage', 'Cost-to-income 52-55% (management guides a 53-55% range); every point matters at a 1.2% ROA.', 'Improving slowly; branch expansion (~100 in FY27) works against it.'],
      ['Loan pricing / yield', 'Disadvantage', 'Half the book is low-yield corporate and housing; yield on advances 8.73%.', 'The mix shift is the plan; it takes years.'],
      ['Technology and partnerships', 'Parity', 'Fintech partnerships (Scapia, OneCard) in cards; digital lending journeys.', 'Table stakes; partners can switch banks.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Q1FY27 and Sep-2026 presentations; AR FY26; ICICI Direct (19-Jul-2026); GAM Research' },
    { callout: '**Verdict:** Federal has a liability-side moat (NRI money, granular retail deposits) that most mid-size peers lack, and it has not wasted it on bad lending. But it does not earn excess returns on it: ROE has been 11-15% for a decade. A moat that does not produce returns above the cost of equity does not justify a large premium to book.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +37%, NIM 3.33%, cost-to-income 52.5%; guidance unchanged',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 (standalone, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Net interest income', n0(K[0].nii), n0(K[3].nii), n0(K[4].nii), pc((K[4].nii / K[0].nii - 1) * 100)],
      ['Other income', n0(K[0].otherIncome), n0(K[3].otherIncome), n0(K[4].otherIncome), pc((K[4].otherIncome / K[0].otherIncome - 1) * 100)],
      ['of which fees', n0(K[0].fee), n0(K[3].fee), n0(K[4].fee), pc((K[4].fee / K[0].fee - 1) * 100)],
      ['Operating expenses', n0(K[0].opex), n0(K[3].opex), n0(K[4].opex), pc((K[4].opex / K[0].opex - 1) * 100)],
      ['Operating profit', n0(K[0].opProfit), n0(K[3].opProfit), n0(K[4].opProfit), pc((K[4].opProfit / K[0].opProfit - 1) * 100)],
      ['Net profit', n0(K[0].pat), n0(K[3].pat), n0(K[4].pat), pc((K[4].pat / K[0].pat - 1) * 100)],
      ['NIM / ROA / ROE (%)', `${K[0].nim} / ${K[0].roa} / ${K[0].roe}`, `– / ${K[3].roa} / ${K[3].roe}`, `${K[4].nim} / ${K[4].roa} / ${K[4].roe}`, ''],
    ], source: 'Q1FY27 presentation p.31-32 (17-Jul-2026); Q4FY26 includes ₹456 cr IT-refund interest' } },
    { exhibit: { type: 'table', title: 'What management guided (known by 30-Sep-2026)', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['Loan growth', G27.loanGrowth, 'Advances +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}'],
      ['Credit cost', G27.creditCostBps + ' bp', '{{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} (consolidated)'],
      ['Cost-to-income', G27.costToIncome, `${n1(ctiCo(fi('FY27E')))}% / ${n1(ctiCo(fi('FY28E')))}% / ${n1(ctiCo(fi('FY29E')))}% (consolidated, company-style)`],
      ['CASA ratio', G27.casaTarget, 'Not modelled (one funding line)'],
      ['Branches', G27.branches, 'In opex'],
    ], source: 'Q4FY26 call (29-Apr-2026); Sep-2026 investor presentation; ICICI Direct (19-Jul-2026)' } },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean, with one round-trip one-off in Q4FY26',
  blocks: [
    { p: 'The auditors gave an unmodified opinion on the FY26 accounts (AR FY26 corporate-governance report); NPA identification and provisioning is a key audit matter, as at every bank. FY26 contained one large round trip: ₹456 cr of interest on an income-tax refund (in NII) matched by a ₹456 cr floating NPA provision, plus a ₹115 cr tax reversal; underlying FY26 profit was therefore ~₹115 cr lower than reported. Treasury gains are the swing item: non-fee other income fell from ₹326 cr in Q1FY26 to ₹91 cr in Q1FY27, so "core" profit grew faster than reported other income suggests. Provision coverage of 87% and the floating buffer mean reported credit costs are, if anything, conservative.' },
    { pair: [
      { type: 'column', title: 'Fee income compounding at ~20%', unit: 'Fee income by quarter, standalone (₹ crore)', x: K.map(k => k.q), series: [{ name: 'Fees', values: K.map(k => k.fee), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.7' },
      { type: 'column', title: 'Tax rate normal at ~25%', unit: 'Tax ÷ PBT, consolidated (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Tax rate', ref: 'fin.taxRate', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
