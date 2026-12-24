// PNB report, part 4: capital, ROA → ROE tree, moat scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./PNB.ctx');
const { F, AS, fin, fi, n0, n1, n2, pc, Q1, K, AK, G27, ctiCo, kq } = X;
const yrs = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const pctAvg = (k, l) => { const i = fi(l); return fin[k][i] / fin.avgAum[i] * 100; };
const q0 = kq('Q1FY26'), q4 = kq('Q4FY26'), q1 = kq('Q1FY27');
const yoy = k => pc((q1[k] / q0[k] - 1) * 100);

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CRAR 18.1%, CET1 14.5%; growth is funded from profit without new equity',
  blocks: [
    { p: `CRAR was ${q1.crar}% at Jun-2026 (CET1 ${q1.cet1}%, Tier 1 ${Q1.tier1}%; standalone), up from ${q0.crar}% (CET1 ${q0.cet1}%) a year earlier as retained profit outpaced risk-weighted assets of ₹${n0(Q1.rwa)} cr. The Sep-2024 QIP (₹5,000 cr) was the last equity raise; none was made in FY26 (AR FY26 p.95). With ~13% ROE and a ~19-20% payout the bank generates ~10% book growth a year, roughly its loan growth, so CET1 should stay near 14% without new shares. The ECL transition (₹9,500-10,000 cr gross) would cost about 1.1 points of CET1 gross, or ~0.5 point net of floating provisions and tax (~₹4,600 cr on ₹9.2 lakh crore of risk-weighted assets; our arithmetic), if taken at once.` },
    { pair: [
      { type: 'column', title: 'CRAR and CET1 over the last year', unit: 'Standalone (%)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'CRAR', values: [q0.crar, q4.crar, q1.crar], fmt: 'n2' }, { name: 'CET1', values: [q0.cet1, q4.cet1, q1.cet1], fmt: 'n2' }], labels: 'all', min: 0, max: 20, source: 'Quarterly presentations' },
      { type: 'line', title: 'Leverage steady at ~14x assets to equity', unit: 'Total assets ÷ net worth (x), consolidated', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 8, max: 16, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Engine limit:** the lender engine proxies capital by equity ÷ advances; it has no risk-weighted assets, CET1 or CRAR forecast. We assume no new shares to FY29E; the government (70.08%) has not announced a stake sale, and public holding (29.92%) is already above the 25% minimum.' },
  ],
};

const tree = yrs.map(l => [l, pctAvg('nii', l), pctAvg('otherIncome', l), -pctAvg('opex', l), -pctAvg('provisions', l), fin.taxRate[fi(l)], fin.patAttrib[fi(l)] / fin.avgAum[fi(l)] * 100, fin.roa[fi(l)], fin.assetsToEquity[fi(l)], fin.roe[fi(l)]]);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA → ROE: a ~0.9-1.0% ROA on ~14x leverage gives 12-13% ROE, about the cost of equity',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree, consolidated (% of average advances unless stated)', head: ['Year', 'NII', 'Other income', 'Opex', 'Provisions', 'Tax rate', 'Profit ÷ advances', 'ROA (assets)', 'Assets ÷ equity (x)', 'ROE'], rows: tree.map(r => [r[0], n2(r[1]), n2(r[2]), n2(r[3]), n2(r[4]), n1(r[5]), n2(r[6]), n2(r[7]), n1(r[8]), n1(r[9])]), source: 'Screener.in (consolidated); GAM estimates FY27-29E' } },
    { p: `The FY23→FY25 jump in ROE (${n1(fin.roe[fi('FY23')])}% → ${n1(fin.roe[fi('FY25')])}%) was almost all provisions: they fell from ${n2(pctAvg('provisions', 'FY23'))}% of advances to ${n2(pctAvg('provisions', 'FY25'))}%. NII on advances fell over the same years. In FY26 a one-time tax charge (tax rate ${n1(fin.taxRate[fi('FY26')])}%) cut ROE to ${n1(fin.roe[fi('FY26')])}%; FY27E gets that back, but lower other income (recoveries fading) and higher credit cost (ECL) hold ROE at {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. The bank's own standalone ROE (15.67% in FY26, 17.33% in Q1FY27) is higher because it is measured on a narrower equity base; we use consolidated profit ÷ average consolidated net worth throughout.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale and a sovereign owner fund it cheaply; it has no edge in lending or cost',
  blocks: [
    { verdicts: [
      ['Deposit franchise and sovereign ownership', 'Advantage', `₹${n0(Q1.deposits)} cr of deposits, CASA ${Q1.casaRatio}%; depositors treat a 70%-government bank as near-sovereign risk.`, 'Durable while the government stays the majority owner.'],
      ['Branch network', 'Advantage', `${n0(Q1.branches)} branches, strong in north India; reach into rural and semi-urban savers and farm lending.`, 'Durable, but expensive to run.'],
      ['Underwriting', 'Disadvantage, improving', 'Gross NPA 18.38% in FY18 and 14.12% in FY21; 2.78% now, with agriculture (9.07%) and MSME (7.21%) still high.', 'Untested through a downturn since the clean-up.'],
      ['Cost efficiency', 'Disadvantage', `Cost-to-income ${AK[3].costToIncome}% in FY26 (standalone), with wage settlements and pensions set industry-wide.`, 'Structural for a PSU bank.'],
      ['Loan pricing', 'Disadvantage', 'Yield on advances 7.80% in FY26; large repo-linked corporate book; state-directed lending.', 'Mix shift to MSME/vehicle helps slowly.'],
      ['Capital access', 'Advantage', 'Government owner; QIPs placed in 2021 and 2024.', 'Durable; but issues dilute public shareholders when priced below book.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'AR FY22, FY26; Q1FY27 presentation; GAM Research' },
    { callout: '**Verdict:** PNB\'s advantages are on the liability side (cheap, sticky deposits, an owner that will not let it fail). On the asset side it has repeatedly given value back through bad loans. A bank whose ROE has been at or below its cost of equity in most years since FY16 should not trade far above book.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit tripled on a normal tax charge; NII +2%, NIM 2.50%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 (standalone, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Net interest income', n0(q0.nii), n0(q4.nii), n0(q1.nii), yoy('nii')],
      ['Other income', n0(q0.otherIncome), n0(q4.otherIncome), n0(q1.otherIncome), yoy('otherIncome')],
      ['of which fees', n0(q0.fee), n0(q4.fee), n0(q1.fee), yoy('fee')],
      ['of which recovery in written-off accounts', n0(q0.recovery), n0(q4.recovery), n0(q1.recovery), yoy('recovery')],
      ['Operating expenses', n0(q0.opex), n0(q4.opex), n0(q1.opex), yoy('opex')],
      ['Operating profit', n0(q0.opProfit), n0(q4.opProfit), n0(q1.opProfit), yoy('opProfit')],
      ['Provisions', n0(q0.prov), n0(q4.prov), n0(q1.prov), yoy('prov')],
      ['Tax', n0(q0.tax), n0(q4.tax), n0(q1.tax), 'Q1FY26: one-time charge'],
      ['Net profit', n0(q0.pat), n0(q4.pat), n0(q1.pat), yoy('pat')],
      ['Global NIM / ROA (%)', `${q0.nimGlobal} / ${q0.roa}`, `${q4.nimGlobal} / ${q4.roa}`, `${q1.nimGlobal} / ${q1.roa}`, ''],
    ], source: 'Q1FY27 presentation (18-Jul-2026); Q4FY26 presentation (5-May-2026)' } },
    { exhibit: { type: 'table', title: 'What management guided for FY27 (known by 30-Sep-2026)', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['Credit growth', G27.credit, 'Advances +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}} (consolidated)'],
      ['NII growth / NIM', `${G27.niiGrowth} / ${G27.nim}`, 'NII +{{F.niiGrowth.0|pct0}} in FY27E'],
      ['Credit cost', G27.creditCost, '{{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}}'],
      ['Recovery (cash, incl. written-off)', G27.recovery, `Other income ₹${AS.otherIncome.map(n0).join(' / ')} cr`],
      ['ROA', G27.roa, '{{F.roa.0|pct}} (consolidated)'],
      ['Cost-to-income', 'Not guided', `${n1(ctiCo(fi('FY27E')))}% / ${n1(ctiCo(fi('FY28E')))}% / ${n1(ctiCo(fi('FY29E')))}% (consolidated)`],
      ['Gross / net NPA; slippage', `${G27.gnpa} / ${G27.nnpa}; ${G27.slippage}`, 'Not modelled (one provision line)'],
      ['FY26 track record', G27.fy26Delivery.split(': ')[1], 'We sit at or below guidance on growth and margin'],
    ], source: 'Q4FY26 presentation p.48; Q1FY27 presentation p.45' } },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but a third of operating profit came from items that do not recur',
  blocks: [
    { p: `Four joint auditors gave an unmodified opinion on the FY26 accounts (AR FY26). The quality issue is mix, not accounting: in FY26 recoveries in written-off accounts (₹${n0(AK[3].recoveryWo)} cr) and treasury income (₹${n0(AK[3].treasury)} cr) together were ${n0((AK[3].recoveryWo + AK[3].treasury) / AK[3].opProfit * 100)}% of standalone operating profit; fees (₹${n0(AK[3].feeSa)} cr) were only 40% of other income. The written-off pool that feeds recoveries is shrinking as old loans are resolved. Q1FY26's one-time tax charge (₹${n0(q0.tax)} cr) depressed FY26 and flatters FY27 growth. Management said it still holds about ₹1,000 cr of provisions against IL&FS Tamil Nadu Power (Q1 call); a write-back would be a one-off gain not in our numbers.` },
    { pair: [
      { type: 'stacked', title: 'Other income mix, FY26', unit: 'Standalone (₹ crore)', x: ['FY26'], series: [{ name: 'Fees', values: [AK[3].feeSa], fmt: 'num' }, { name: 'Recovery in written-off accounts', values: [AK[3].recoveryWo], fmt: 'num' }, { name: 'Treasury', values: [AK[3].treasury], fmt: 'num' }, { name: 'Other', values: [AK[3].otherIncomeSa - AK[3].feeSa - AK[3].recoveryWo - AK[3].treasury], fmt: 'num' }], minLabel: 200, source: 'AR FY26; Q4FY26 presentation' },
      { type: 'column', title: 'Tax rate: 35% in FY26 (one-off), 25% from FY27E', unit: 'Tax ÷ PBT, consolidated (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Tax rate', ref: 'fin.taxRate', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
