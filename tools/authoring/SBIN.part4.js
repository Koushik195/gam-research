// State Bank of India report, part 4: capital, ROA → ROE tree, subsidiaries, moat, Q1FY27 and guidance, earnings quality.
const X = require('./SBIN.ctx');
const { F, V, AS, fin, fi, n0, n1, n2, pc, Q1, K, AK, G27, ctiCo, SUB, SB, HOLD, subsNow, shares, price, mfClose, subTp, lifeSh, cardSh, mfSh, closes, otherStreetPs } = X;
const yrs = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const pctAvg = (k, l) => { const i = fi(l); return fin[k][i] / fin.avgAum[i] * 100; };
const q1 = K.find(k => k.q === 'Q1FY27'), q4 = K.find(k => k.q === 'Q4FY26');
const capYrs = AK.filter(a => a.crar);

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CET1 12.9% after the QIP and the SBI MF sale; growth is self-funded',
  blocks: [
    { p: `CET1 was ${AK[2].cet1}% in FY24 and ${AK[3].cet1}% in FY25, rose to ${AK[4].cet1}% in FY26 after the ₹25,000 cr QIP (Jul-2025, at ₹817, ~1.6x the then book per share), and reached ${q1.cet1}% at Jun-2026 (CRAR ${q1.crar}%, Tier 1 ${q1.tier1}%; MOSL, SBI press release). The SBI MF sale (₹7,356 cr of proceeds, Jul-2026) adds to capital in Q2FY27. With profit retention of ~80%, book grows ~12-14% a year in our model, enough to fund 13-15% loan growth: we assume no new equity.` },
    { pair: [
      { type: 'column', title: 'CRAR, FY22-FY26 and Q1FY27', unit: 'Capital adequacy ratio, standalone (%)', x: [...capYrs.map(a => a.fy), 'Q1FY27'], series: [{ name: 'CRAR', values: [...capYrs.map(a => a.crar), q1.crar], fmt: 'pct' }], labels: 'all', min: 10, max: 17, source: 'SBI results via BOBCAPS, JM Financial; SBI press release (7-Aug-2026)' },
      { type: 'line', title: 'Leverage drifts down from ~18x to ~14x assets to equity', unit: 'Total assets ÷ net worth (x), standalone', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 8, max: 20, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Engine limit:** the lender engine proxies capital by equity ÷ advances; it has no risk-weighted assets, CET1 or CRAR forecast. SBI reports them quarterly; we cite them rather than forecast them.' },
  ],
};

const tree = yrs.map(l => [l, pctAvg('nii', l), pctAvg('otherIncome', l), -pctAvg('opex', l), -pctAvg('provisions', l), fin.taxRate[fi(l)], fin.pat[fi(l)] / fin.avgAum[fi(l)] * 100, fin.roa[fi(l)], fin.assetsToEquity[fi(l)], fin.roe[fi(l)]]);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA → ROE: a ~1.1% ROA on ~14x leverage gives a mid-teens ROE',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree, standalone (% of average advances unless stated)', head: ['Year', 'NII', 'Other income', 'Opex', 'Provisions', 'Tax rate', 'Profit ÷ advances', 'ROA (assets)', 'Assets ÷ equity (x)', 'ROE'], rows: tree.map(r => [r[0], n2(r[1]), n2(r[2]), n2(r[3]), n2(r[4]), n1(r[5]), n2(r[6]), n2(r[7]), n1(r[8]), n1(r[9])]), source: 'Screener.in (standalone), SBI results; GAM estimates FY27-29E. FY24 opex includes the ₹7,100 cr pension charge.' } },
    { p: 'FY26\'s ROE of {{fin.roe.11|pct}} (our basis: profit ÷ average total equity; SBI reports 18.6% on its own definition) came from ~3.8% NII on advances plus ~1.6% other income, less 2.7% operating cost and 0.4% provisions. In our forecast margins slip and credit cost edges up, cost efficiency improves, and ROE settles around {{F.roe.2|pct}}. That is still above our {{dcf.ke|pct}} cost of equity: SBI earns its cost of capital, which is why the bank should trade above book.' },
  ],
};

const lifeV = SUB.life.stake / 100 * lifeSh, cardV = SUB.card.stake / 100 * cardSh, mfV = SUB.mf.stake / 100 * mfSh;
const subsidiaries = {
  id: 'subsidiaries', nav: 'Subsidiaries', kicker: 'Group', title: `The subsidiaries: ₹${n0(subsNow.total / shares)} a share at market, ₹${n0(SB.subsNetPs)} in our SOTP after a ${HOLD}% holding discount`,
  blocks: [
    { p: `Three of SBI's subsidiaries are listed: SBI Life (${SUB.life.stake}%), SBI Card (${SUB.card.stake}%) and, since 21-Jul-2026, SBI Funds Management (${SUB.mf.stake}%). At the 30-Sep-2026 closes SBI's shares in them were worth ₹${n0(subsNow.total)} cr, ₹${n0(subsNow.total / shares)} per SBI share, ${Math.round(subsNow.total / shares / price * 100)}% of SBI's price. Unlisted SBI General (${SUB.general.stake}%) and SBI Caps (100%), plus SBI's ${SUB.yes.stake}% of Yes Bank and ${SUB.uti.stake}% of UTI AMC, are worth roughly ₹${n0(otherStreetPs)} a share at brokers' values and market prices: we leave them inside the bank multiple, as they were throughout its history (see valuation).` },
    { exhibit: { type: 'table', title: 'Listed subsidiaries in our sum of the parts', head: ['Company', 'SBI stake', '30-Sep close (₹)', 'Value we use (₹/share)', 'SBI\'s share (₹ cr)', 'Per SBI share (₹)'], rows: [
      [SUB.life.name, `${SUB.life.stake}%`, n1(closes.SBILIFE), `${n0(subTp.life.base)} (GAM target)`, n0(lifeV * subTp.life.base), n1(lifeV * subTp.life.base / shares)],
      [SUB.card.name, `${SUB.card.stake}%`, n1(closes.SBICARD), `${n0(subTp.card.base)} (GAM target)`, n0(cardV * subTp.card.base), n1(cardV * subTp.card.base / shares)],
      [SUB.mf.name, `${SUB.mf.stake}%`, n1(mfClose), `${n1(mfClose)} (market; not covered)`, n0(mfV * mfClose), n1(mfV * mfClose / shares)],
      { hl: true, cells: ['**Gross**', '', '', '', `**${n0(SB.subsG)}**`, `**${n1(SB.subsGPs)}**`] },
      [`Less ${HOLD}% holding discount`, '', '', '', `−${n0(SB.disc)}`, `−${n1(SB.discPs)}`],
      { hl: true, cells: ['**Net, in our target**', '', '', '', `**${n0(SB.subsG - SB.disc)}**`, `**${n1(SB.subsNetPs)}**`] },
    ], source: 'NSE closes 30-Sep-2026; GAM published targets (SBI Life ₹1,540; SBI Card ₹810); shares from our models; SBI MF shares from the IPO (Chittorgarh); GAM Research' } },
    { callout: `**So what:** the subsidiaries are worth ~₹${n0(SB.subsNetPs)} a share after discount, ~${Math.round(SB.subsNetPs / V.tp * 100)}% of our target. They are good businesses, but much of their value is already visible in market prices; SBI General's listing is the next step and has no date.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a scale and trust moat on deposits; no pricing power in lending',
  blocks: [
    { verdicts: [
      ['Deposit franchise', 'Advantage', `₹60 lakh crore of deposits, ~25% of the system; domestic CASA ${AK[4].casa}%; sovereign backing.`, 'Durable: trust and reach are hard to copy; CASA share eroding slowly.'],
      ['Scale and cost', 'Advantage', `Cost-to-income ${q1.costToIncome}% in Q1FY27 (PL) despite a large legacy workforce; cost ÷ assets ~1.6% in FY26 (MOSL).`, 'Improving as wage and pension one-offs pass.'],
      ['Underwriting', 'Parity', 'GNPA 1.47%, slippage 0.57%; the FY16-FY18 corporate cycle shows the risk when growth is pushed.', 'Proven in a benign cycle; untested in the next one.'],
      ['Loan pricing', 'Disadvantage', 'Large corporate and government-linked book at thin spreads; ROA ~1.1% vs ~1.3% for the system.', 'Structural for a state-owned lender.'],
      ['Group cross-sell', 'Advantage', 'Bancassurance (SBI Life), mutual funds (SBI MF), cards (SBI Card) sold through the branch network.', 'Durable; value sits partly outside the bank.'],
      ['Government ownership', 'Two-edged', 'Cheap trusted deposits and capital support; policy-directed lending and dividend decisions.', 'The reason for the persistent discount to private peers.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'SBI results; MOSL, PL (Aug-2026); GAM Research' },
    { callout: '**Verdict:** SBI has a real, wide moat on the funding side and in distribution. It earns ROE above its cost of equity because of leverage and cheap deposits, not because it can price loans richly. That justifies a premium to book, but the market has consistently capped it near 1x core book because of state ownership.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +10%, NII +15%, domestic NIM 3.0%; loan guidance raised',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q4FY26 (standalone, ₹ crore)', head: ['', 'Q4FY26', 'Q1FY27', 'Q1 YoY'], rows: [
      ['Net interest income', n0(q4.nii), n0(q1.nii), `+${Q1.niiYoY}%`],
      ['Other income', n0(q4.otherIncome), n0(q1.otherIncome), '−8%'],
      ['Operating expenses', '–', n0(q1.opex), '+5.4%'],
      ['Operating profit', '–', n0(q1.opProfit), '+9.8%'],
      ['Provisions (excl. tax)', n0(q4.provisions), n0(q1.provisions), '+6%'],
      ['Net profit', '19,684', n0(q1.pat), `+${Q1.patYoY}%`],
      ['Domestic NIM / whole-bank NIM (%)', `${q4.nim} / ${q4.nimBank}`, `${q1.nim} / ${q1.nimBank}`, ''],
      ['GNPA / NNPA (%)', `${q4.gnpa} / ${q4.nnpa}`, `${q1.gnpa} / ${q1.nnpa}`, ''],
    ], source: 'PL Capital, ICICI Direct, Ventura, Business Today (7-12 Aug-2026); Screener (Q4FY26 profit)' } },
    { exhibit: { type: 'table', title: 'What management guided (known by 30-Sep-2026)', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['Loan growth', G27.creditGrowth, 'Advances +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}'],
      ['Deposit growth', G27.depositGrowth, 'Funding is the balancing item'],
      ['NIM', G27.nim, 'Engine NIM (on advances) {{F.nim.0|pct}} → {{F.nim.2|pct}}'],
      ['Credit cost', G27.creditCost, '{{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}}'],
      ['Cost-to-income', 'Not guided', `${n1(ctiCo(fi('FY27E')))}% / ${n1(ctiCo(fi('FY28E')))}% / ${n1(ctiCo(fi('FY29E')))}% (company-style)`],
    ], source: 'Q1FY27 call (7-Aug-2026) via MOSL, ICICI Direct, PL, Ventura' } },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean, but other income carries one-offs both ways',
  blocks: [
    { p: 'We could not fetch SBI\'s FY26 annual report to quote the auditors\' opinion (gap); we know of no qualification in the sources we read. The swing items are in other income and opex: FY24 carried a ₹7,100 cr pension/wage charge; Q2FY26 a gain on the Yes Bank sale; Q4FY26 ~₹1,000 cr of interest on an income-tax refund (MOSL); and Q2FY27 will carry the SBI MF sale gain. Treasury income fell 32% YoY in Q1FY27 to ₹4,319 cr as bond yields stopped falling. We include the SBI MF gain in FY27E (~₹7,000 cr pre-tax, our estimate) and flag it wherever we show growth.' },
    { pair: [
      { type: 'column', title: 'Other income: fees steady, treasury lumpy', unit: 'Other income, standalone (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (FY27E incl. the SBI MF gain)' },
      { type: 'column', title: 'Tax rate normal at ~25%', unit: 'Tax ÷ PBT, standalone (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Tax rate', ref: 'fin.taxRate', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

module.exports = { capital, roaTree, subsidiaries, moat, guidance, earningsQuality };
