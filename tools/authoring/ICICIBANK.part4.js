// ICICI Bank report, part 4: capital, subsidiaries, ROA → ROE tree, moat scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./ICICIBANK.ctx');
const { C, fin, fi, n0, n1, n2, Q1, K, SUB, listed, unl, pension, SB, DISC } = X;
const yrs = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const pctAvg = (k, l) => { const i = fi(l); return fin[k][i] / fin.avgAum[i] * 100; };

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CET1 16.2%, double the minimum; growth needs no new equity',
  blocks: [
    { p: `CET1 was ${K[3].cet1}% and total capital ${K[3].crar}% at Jun-2026 (standalone, including Q1 profit), against regulatory minimums of 8.20% and 11.70%. Risk-weighted assets were ₹${n2(Q1.rwa / 1e5)} lakh crore; loans grew ${Q1.advancesQoQ.toFixed(1)}% in the quarter, so CET1 slipped 16 basis points from March despite retained profit. At ~16% ROE and a ~17% payout, book grows ~13-14% a year; if risk-weighted assets grow with loans at 15-17%, CET1 drifts down by a few tenths of a point a year (our arithmetic), from a level that leaves ample room.` },
    { pair: [
      { type: 'column', title: 'CET1 and total capital', unit: '% of risk-weighted assets, standalone', x: ['Mar-24', 'Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'CET1', values: [15.60, K[0].cet1, K[2].cet1, K[3].cet1], fmt: 'pct' }, { name: 'Total capital', values: [16.33, K[0].crar, K[2].crar, K[3].crar], fmt: 'pct' }], labels: 'all', min: 10, max: 19, source: 'ICICI Bank performance reviews Q4FY24, Q1FY26, Q4FY26, Q1FY27' },
      { type: 'line', title: 'Leverage stays near 7x assets to equity', unit: 'Total assets ÷ net worth (x), standalone', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 4, max: 10, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Engine limit:** the lender engine proxies capital by equity ÷ advances; it has no risk-weighted assets, CET1 or CRAR forecast. We cite the reported ratios instead.' },
  ],
};

const P = SUB.patBn.FY26;
const patOf = { isec: n2(P.isec), hfc: n2(P.homeFin), pd: n2(P.pd), venture: n2(P.venture), intl: `UK $${P.ukUsdMn} mn; Canada C$${P.canadaCadMn} mn` };
const subsidiaries = {
  id: 'subsidiaries', nav: 'Subsidiaries', kicker: 'Group', title: `The subsidiaries: worth ~₹${n0(SB.subsGross)} a share at our targets, ~₹${n0(SB.subsNet)} after a ${DISC}% holding discount`,
  blocks: [
    { p: `The three listed subsidiaries are covered by our own published reports: ICICI Prudential Life (target ₹530), ICICI Lombard (₹2,000) and ICICI Prudential AMC (₹3,080). On 30-Sep-2026 they closed at ₹${n1(listed[0].close)}, ₹${n0(listed[1].close)} and ₹${n1(listed[2].close)}. In Q1FY27 the AMC earned ₹965 cr (Ind AS) and ICICI Life ₹386 cr (VNB margin 26.7%), while ICICI Lombard's profit fell to ₹403 cr from ₹747 cr (combined ratio 107.2%, including higher claim reserves after recent judicial pronouncements, per the bank). ICICI Securities (₹419 cr, Ind AS) has been wholly owned and unlisted since its delisting in March 2025, as are Home Finance (₹200 cr), the UK and Canada banks, the primary dealership and ICICI Venture. In Q1FY27 the bank bought 100% of ICICI Pension Funds from ICICI Life for ₹204 cr.` },
    { exhibit: { type: 'table', title: 'Subsidiaries in our sum of the parts (₹ per ICICI Bank share)', head: ['Subsidiary', 'Stake', 'Basis', 'FY26 PAT (₹ bn, 100%)', 'Value per share (₹)'], wide: [2], rows: [
      [listed[0].name, `${listed[0].stake}%`, 'Our target ₹530', n2(P.life), n1(listed[0].ps)],
      [listed[1].name, `${listed[1].stake}%`, 'Our target ₹2,000', n2(P.lombard), n1(listed[1].ps)],
      [listed[2].name, `${listed[2].stake}%`, 'Our target ₹3,080', n2(P.amc), n1(listed[2].ps)],
      ...unl.map(u => [u.name.replace(/ \(100%\)/, ''), '100%', u.pl == null ? `JM's per-share value (₹${u.jm}); PL gives none` : `Median of PL (₹${u.pl}) and JM (₹${u.jm}) per share`, patOf[u.key], n1(u.ps)]),
      [pension.name.replace(/ \(100%, at cost\)/, ''), '100%', 'At cost (₹204 cr, Q1FY27)', '–', n1(pension.ps)],
      { hl: true, cells: ['**Gross**', '', '', '', `**${n1(SB.subsGross)}**`] },
      [`Less: holding discount ${DISC}% (PL)`, '', 'Value reached through a bank: dividends only, shared with partners', '', `−${n1(SB.discPs)}`],
      { hl: true, cells: ['**Net**', '', '', '', `**${n1(SB.subsNet)}**`] },
    ], source: 'Our published ICICIPRULI, ICICIGI and ICICIAMC targets; stakes: Jun-2026 shareholding patterns; PL and JM SOTPs (19-Jul-2026); PAT: Q1FY27 investor presentation (Ind AS for Lombard, AMC, I-Sec, PD, Home Finance)' } },
    { callout: `**So what:** the subsidiaries are about a fifth of our value (₹${n0(SB.subsNet)} of ₹${n0(SB.perShare)}). The three listed stakes were worth ₹${n0(listed.reduce((s, p) => s + p.mktPs, 0))} a share at 30-Sep market prices vs ₹${n0(listed.reduce((s, p) => s + p.ps, 0))} at our targets.` },
  ],
};

const tree = yrs.map(l => [l, pctAvg('nii', l), pctAvg('otherIncome', l), -pctAvg('opex', l), -pctAvg('provisions', l), fin.taxRate[fi(l)], fin.patAttrib[fi(l)] / fin.avgAum[fi(l)] * 100, fin.roa[fi(l)], fin.assetsToEquity[fi(l)], fin.roe[fi(l)]]);
const tr = l => tree.find(r => r[0] === l);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: `ROA → ROE: ROE fell from ${n1(tr('FY24')[9])}% (FY24) to ${n1(tr('FY26')[9])}% (FY26); we hold it near 16%`,
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree, standalone (% of average advances unless stated)', head: ['Year', 'NII', 'Other income', 'Opex', 'Provisions', 'Tax rate', 'Profit ÷ advances', 'ROA (assets)', 'Assets ÷ equity (x)', 'ROE'], rows: tree.map(r => [r[0], n2(r[1]), n2(r[2]), n2(r[3]), n2(r[4]), n1(r[5]), n2(r[6]), n2(r[7]), n1(r[8]), n1(r[9])]), source: 'Screener.in (standalone), ICICI Bank performance reviews; GAM estimates FY27-29E' } },
    { p: `FY24 was the peak: NII was ${n2(tr('FY24')[1])}% of average advances and provisions only ${n2(-tr('FY24')[4])}%. By FY26 NII had fallen to ${n2(tr('FY26')[1])}% of advances as loan yields fell faster than funding costs, and leverage dropped from ${n1(tr('FY24')[8])}x to ${n1(tr('FY26')[8])}x as capital built up. In our forecast, operating leverage (opex falling to ${n2(-tr('FY29E')[3])}% of advances) offsets lower NII and credit cost normalising to 0.50%, and ROE stays at ${n1(tr('FY27E')[9])}-${n1(tr('FY29E')[9])}%.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale in deposits, risk control and cost, plus a cross-sell group',
  blocks: [
    { verdicts: [
      ['Deposit franchise', 'Advantage', `₹${n2(K[3].deposits / 1e5)} lakh crore of deposits, average CASA ${K[3].casaAvg}%, cost of deposits ${K[3].costOfDeposits}% (Q1FY27); top-20 depositors 3.6% of deposits.`, 'Durable; HDFC Bank and SBI compete for the same savers.'],
      ['Underwriting and risk control', 'Advantage', 'Net NPA between 0.33% and 0.41% in every quarter we checked since Mar-2025; BB-and-below book about 0.2% of advances; ₹22,963 cr of provisions beyond specific NPA provisions (1.4% of loans).', 'The newer growth books (business banking, rural) are the test.'],
      ['Cost efficiency', 'Advantage', `Cost-to-income ${K[3].costToIncome}% (Q1FY27); opex +${Q1.opexYoY}% vs loans +${Q1.advancesYoY}%.`, 'Scale; technology was about 11.4% of opex in Q1FY27.'],
      ['Group cross-sell', 'Advantage', `Life, general insurance, AMC, broking and home finance under one brand; fees +${Q1.feeYoY}% in Q1FY27.`, 'Real, but partners (Prudential plc in Life and the AMC) share the value.'],
      ['Pricing power in lending', 'Parity', 'About 57% of domestic loans are linked to the repo rate and other external benchmarks, so loan yields move with policy rates.', 'Industry-wide; returns come from funding and cost.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Q1FY27 investor presentation, performance review and call; GAM Research' },
    { callout: '**Verdict:** a wide moat by Indian banking standards, resting on deposits, risk control and cost. A moat does not make the stock cheap: the valuation chapter shows how much of it the price already pays for.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: profit +${Q1.patYoY}%, loans +${Q1.advancesYoY}%, credit cost ${Math.round(K[3].creditCost * 100)}bp; management's guidance`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 standalone results (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Net interest income', '21,635', '22,979', '24,384', `+${Q1.niiYoY}%`], ['Fee income', '5,900', '6,779', '7,286', `+${Q1.feeYoY}%`], ['Dividends from subsidiaries', '1,336', '631', '1,110', '−16.9%'],
      ['Operating expenses', '11,394', '12,089', '12,574', `+${Q1.opexYoY}%`], ['Core operating profit', '17,505', '18,305', '20,235', `+${Q1.coreOpYoY}%`], ['Provisions', '1,815', '96', '1,260', '−30.6%'],
      ['Treasury income', '1,241', '−106', '151', '–'], ['Profit before tax', '16,931', '18,103', '19,126', '+13.0%'], ['Profit after tax', '12,768', '13,702', '14,805', `+${Q1.patYoY}%`],
    ], source: 'Q1FY27 performance review (18-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management said (18-Jul-2026)', head: ['Topic', 'What was said'], wide: [1], rows: C.guidance.map(g => [g.topic, g.text]), source: 'Q1FY27 earnings call transcript; FY26 performance review' } },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: conservative provisioning; Q1FY27 had three helpers worth noting',
  blocks: [
    { bullets: [
      `**Contingency buffer:** ₹${n0(Q1.contingency)} cr held and not released; total provisions beyond specific NPA provisions ₹${n0(Q1.otherProvisions)} cr (1.4% of loans). Conservative.`,
      '**Q1FY27 helpers:** an NCLT recovery on an asset previously sold to NARCL (credit cost 32bp, below the normalised level management described), 8bp of NIM from interest on income-tax refunds, and a ₹446 cr write-back of tax provision "pursuant to favourable tax orders" (call). Without the tax write-back, profit growth would have been about 12.5% (our arithmetic).',
      '**Dividends from subsidiaries** (₹3,458 cr in FY26, 7% of profit) sit in core operating profit; we value the subsidiaries separately, so these dividends are counted in both the bank\'s book growth and the sum of the parts (small: about ₹5 a share a year).',
      '**Treasury** swung from ₹1,241 cr (Q1FY26) to ₹151 cr (Q1FY27); it is a small, volatile line.',
      '**Audit and supervision:** unmodified limited-review report on Q1FY27. Following its annual supervisory review, RBI directed the bank to make a ₹1,283 cr standard-asset provision on a portfolio of agricultural priority-sector loans (made in Q3FY26 and still held), as the bank disclosed.',
    ] },
  ],
};

module.exports = { capital, subsidiaries, roaTree, moat, guidance, earningsQuality };
