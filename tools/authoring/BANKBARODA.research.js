// Bank of Baroda report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in BANKBARODA.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./BANKBARODA.ctx');
const { F, V, fin, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, PB21, SET, rating, ST, K, Q1, tpMed, tpLo, tpHi, trailPbNow, fwdPbNow, mv, own } = X;
const P2 = require('./BANKBARODA.part2'), P3 = require('./BANKBARODA.part3'), P4 = require('./BANKBARODA.part4'), P5 = require('./BANKBARODA.part5'), P6 = require('./BANKBARODA.part6');
const q1 = K[2];

const cover = {
  headline: 'A large state bank at 0.7x book after a one-off legal bill: the core still earns ~1.1% on assets',
  lead: `Bank of Baroda is one of India's largest public-sector banks: ₹14.2 lakh crore of global advances, ₹16.3 lakh crore of deposits, 64% owned by the Government of India. Q1FY27 profit fell 72% to ₹1,278 cr only because the bank paid USD 600 mn (₹5,680 cr) to settle the NMC litigation; without it profit was ₹5,528 cr, ROA 1.10%, and advances grew 17.4%. Margins are the worry (NIM 2.77%, the bottom of the 2.75-2.95% guidance) and the move to expected-credit-loss provisioning will cost ~₹9,500-10,000 cr of capital. At ₹${n1(price)} the stock trades at ${n2(trailPbNow)}x FY26 consolidated book and ${n2(fwdPbNow)}x our FY28E book. The street values it on **P/ABV of FY28E book (0.9x)**, median target ₹${n0(tpMed)}. On our rule (own forward P/B median since Apr-2021, ${n2(PB21.med)}x, × the PSU-bank set's ${pc1(SET.move)} move) we apply **${pbMult}x to Sep-28E book of ₹${n0(bvSep28)}**: **{{dcf.tp|inr}} ({{dcf.upside|chg}}), we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The core franchise is intact', p: `Q1FY27 ex-settlement: NII +9.5%, operating profit ₹${n0(q1.opProfit)} cr, ROA ${q1.roaExItem}%, ROE ${q1.roeExItem}%. Global advances +${Q1.standalone.advYoY}% and deposits +${Q1.standalone.depYoY}% YoY; retail +${Q1.standalone.retailYoY}%. Gross NPA ${q1.gnpa}%, net NPA ${q1.nnpa}%, provision coverage ${q1.pcr}% incl. write-offs; slippage ${q1.slippage}%.` },
    { h: 'The NMC bill is paid and closed', p: 'USD 600 mn was paid on 1-Jul-2026 and fully expensed in Q1; "the settlement resolves all the claims between the parties without any admission of liability". The ₹2,500 cr floating provision was not touched. FY27E profit carries the hit; FY28E does not.' },
    { h: 'But margins and capital are real constraints', p: `NIM fell from 2.91% to 2.77% in a year; fees fell 20% as the bank waived charges to win large loans; CASA ratio slipped to ${q1.casa}%. ECL will cost ~110bp of CRAR (~₹12,000 cr gross) and 15-20bp a year of credit cost; a ₹8,500 cr equity raise is planned by Mar-2028. We forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}, below our {{dcf.ke|pct}} cost of equity.` },
    { h: 'Valuation: cheap against its own history and the PSU set', p: `Trailing P/B ${n2(own.pbNow)}x vs a ${n2(own.medTrail)}x median since Apr-2021 (${pc(own.moveTrail)}), while the PSU set (excl. BoB) trades ${pc1(SET.move)} vs its medians. Our ${pbMult}x Sep-28E book is close to the stock's own history; street targets range ₹${n0(tpLo)}-${n0(tpHi)} (median ₹${n0(tpMed)}) and ours (₹${n0(V.tp)}) is ${V.tp < tpMed ? "in the lower half" : V.tp > tpMed ? "in the upper half" : "at the median"}.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Other income (₹ cr)', 'otherIncome', 'num'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter without the settlement; management expects ROA above 1% in each of Q2-Q4 and will give a full-year ROA guide.',
    'NIM: whether it holds inside 2.75-2.95% as term deposits reprice and the bank exits low-yield corporate loans.',
    'ECL transition: final capital and credit-cost impact (~110bp of CRAR, ₹2,500 cr floating provision earmarked).',
    'Equity raise of up to ₹8,500 cr by Mar-2028: timing and price (dilutive below book).',
    'Fee income: recovery from the 20% fall in Q1FY27, or further give-ups to win large loans.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const q = K.map(k => k.q);
const withTp = ST.filter(s => s.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances doubled since FY21; we model 13-14% a year', unit: 'Consolidated net advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Analyst presentations (consolidated); GAM estimates FY27-29E' },
      { type: 'line', title: 'ROE: from 2% to 16% in three years, then down', unit: 'ROE and ROA (%), consolidated; FY27-29E GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 18, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Margins squeezed: NIM 2.91% → 2.77% in a year', unit: 'Global NIM, standalone (%)', x: q, series: [{ name: 'NIM', values: K.map(k => k.nim), fmt: 'n2' }], labels: 'all', min: 2.5, max: 3, source: 'Q1FY27 presentation p.6' },
      { type: 'column', title: 'Q1FY27 profit: the settlement, not the business', unit: 'Net profit, standalone (₹ crore)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27 reported', 'Q1FY27 ex-NMC'], series: [{ name: 'Net profit', values: [K[0].pat, K[1].pat, q1.pat, q1.patExItem], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.3, 10' },
    ] },
    { pair: [
      { type: 'column', title: 'Gross and net NPA: 2.28% → 1.99% and 0.60% → 0.50%', unit: '% of advances, standalone', x: q, series: [{ name: 'Gross NPA', values: K.map(k => k.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: K.map(k => k.nnpa), fmt: 'n2' }], labels: 'all', source: 'Q1FY27 presentation p.21' },
      { type: 'hbar', title: 'P/B vs own median since Apr-2021: BoB de-rated', unit: 'Trailing P/B on 30-Sep-2026 vs own median (%)', x: [own, ...SET.rows].map(r => X.shortName(r.sym)), series: [{ name: 'Move', values: [own, ...SET.rows].map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Bank of Baroda', source: 'Screener.in book value and prices; NSE close 30-Sep-2026; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n2(fwdPbNow)}x now vs a ${n2(PB21.med)}x median`, unit: `Price ÷ book of the next-but-one March (x); orange = our ${pbMult}x`, x: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book FY19-FY26, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (25-28 Jul-2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...withTp.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.loans, P3.spread, P3.quality, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
