// ICICI Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in ICICIBANK.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ICICIBANK.ctx');
const { F, V, fin, n0, n1, n2, pc, pc1, price, SB, SOTP, SET, MU, coreMult, rating, STR, K, Q1, tpMed, tpLo, tpHi, trailPbNow, fwdPbNow, coreNow, own, underwrite, listed } = X;
const P2 = require('./ICICIBANK.part2'), P3 = require('./ICICIBANK.part3'), P4 = require('./ICICIBANK.part4'), P5 = require('./ICICIBANK.part5'), P6 = require('./ICICIBANK.part6');

const cover = {
  headline: 'The best large bank in India, in a sector the market has de-rated: our rule gives ₹1,250, below every broker',
  lead: `ICICI Bank is India's second-largest private bank: ₹16.3 lakh crore of advances, ₹18.3 lakh crore of deposits, ROA 2.49% and ROE 17.1% in Q1FY27, net NPA 0.35%, CET1 16.2%, and controlling stakes in a life insurer, a general insurer and the largest active fund manager. The street values it as a **sum of the parts: the standalone bank at 2.2-2.7x FY28E adjusted book plus ₹225-354 a share of subsidiaries** (median target ₹${n0(tpMed)}). We do the same on our rule: the core bank (price less subsidiaries, over book less their cost) has traded at a median ${n2(MU.CORE21.med)}x one-year-forward book since Apr-2021; the large-four set trades ${pc1(SET.move)} below its own history, so we apply **${coreMult.base}x to Sep-28E core book of ₹${n0(SB.core28)} (₹${n0(SB.bank)}) and add ₹${n0(SB.subsNet)} for the subsidiaries at our published targets less a 15% holding discount: {{dcf.tp|inr}} ({{dcf.upside|chg}}), we initiate with ${rating}.** It is a marginal SELL, driven by the sector factor, not by ICICI: without it the same rule gives ~₹${n0(underwrite)} (HOLD), the value we would underwrite. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The franchise is the best of the large banks', p: `ROA ${K[3].roa}% and ROE ${K[3].roe}% in Q1FY27, cost-to-income ${K[3].costToIncome}%, NIM ${K[3].nim}% held through the 2025 rate cuts, average CASA ${K[3].casaAvg}%. Advances grew 19.6% YoY (business banking +28%, rural +35%) while net NPA stayed at ${K[3].nnpa}% and ₹13,100 cr of contingency provisions sit unused.` },
    { h: 'Profit keeps compounding, at a slower pace', p: 'We forecast profit +{{F.patGrowth.0|pct0}} in FY27E and ROE ~{{F.roe.1|pct0}}: loan growth 15-17% and operating leverage, offset by normal credit costs (50bp from FY28E, when expected-credit-loss provisioning starts) and flat margins. Our FY28E profit is ~8% below PL\'s.' },
    { h: 'The subsidiaries are worth ~₹280 a share after a discount', p: `ICICI Pru Life ₹${n0(listed[0].ps)}, ICICI Lombard ₹${n0(listed[1].ps)}, ICICI AMC ₹${n0(listed[2].ps)} (our ₹530 / ₹2,000 / ₹3,080 targets × the bank's stakes), ICICI Securities and the rest ₹${n0(X.unl.reduce((s, u) => s + u.ps, 0))}: ₹${n0(SB.subsGross)} gross, ₹${n0(SB.subsNet)} after 15%, ~22% of our value.` },
    { h: 'Valuation: cheaper than its history, but the whole group de-rated', p: `The core bank trades at ${n2(coreNow)}x our FY28E core book, below its ${n2(MU.CORE21.med)}x median; HDFC Bank, Kotak, Axis and SBI trade a median ${pc1(SET.move)} below theirs (ICICI as traded: ${pc1(own.moveTrail)}). On the rule the sector move sets the multiple (${coreMult.base}x). Street targets ₹${n0(tpLo)}-${n0(tpHi)} need 2.2-2.7x on core book, a re-rating we cannot derive.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Other income (₹ cr)', 'otherIncome', 'num'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether loan growth stays near 18-20% without a rise in business-banking and rural slippages.',
    'Expected-credit-loss (ECL) transition from FY28: management expects no net-worth impact ("well absorbed by our provisioning buffers") but higher Stage-2 provisions after.',
    'FCNR deposit mobilisation with leverage: management flags "some impact on the NIM".',
    'Subsidiary events: ICICI Prudential AMC\'s first year as a listed company; capital needs at ICICI Lombard after a 107.2% combined ratio in Q1FY27.',
    'A re-rating of the large banks back toward their own medians would lift our target toward ~₹' + n0(underwrite) + ' (the bull case is ' + '{{scen.bull.tp|inr}}' + ').',
  ],
};

// ---------------------------------------------------------------- Story in charts
const q = K.map(k => k.q);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances more than doubled in five years; we model 15-17% a year', unit: 'Standalone net advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Performance reviews; GAM estimates FY27-29E' },
      { type: 'line', title: 'ROE and ROA: best-in-class, easing from the FY24 peak', unit: 'ROE and ROA (%), standalone; FY27-29E GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 22, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Net NPA stays at ~0.3-0.4%', unit: 'Gross and net NPA, standalone (% of customer assets)', x: q, series: [{ name: 'Gross NPA', values: K.map(k => k.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: K.map(k => k.nnpa), fmt: 'n2' }], labels: 'all', source: 'Q1FY27 investor presentation p.17; Q4FY26 performance review' },
      { type: 'column', title: 'NIM held at 4.3-4.4% through the rate cuts', unit: 'Net interest margin, company basis (%)', x: q, series: [{ name: 'NIM', values: K.map(k => k.nim), fmt: 'n2' }], labels: 'all', min: 3.5, max: 4.6, source: 'Q1FY27 investor presentation p.9' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Every large bank trades below its own P/B history', unit: 'Trailing P/B on 30-Sep-2026 vs own median since Apr-2021 (%), standalone', x: [own, ...SET.rows].map(r => X.shortName(r.sym)), series: [{ name: 'Move', values: [own, ...SET.rows].map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'ICICI Bank', source: 'Screener.in book value and prices; NSE close 30-Sep-2026; HDFCBANK.largeset.js' },
      { type: 'stacked', title: `Our ₹${n0(SB.perShare)}: ~78% bank, ~22% subsidiaries`, unit: '₹ per share (base case)', x: ['Value'], series: [{ name: 'Core bank', values: [Math.round(SB.bank)], fmt: 'num' }, { name: 'Insurers + AMC (net)', values: [Math.round(listed.reduce((s, p) => s + p.ps, 0) * 0.85)], fmt: 'num' }, { name: 'Other subsidiaries (net)', values: [Math.round((SB.subsGross - listed.reduce((s, p) => s + p.ps, 0)) * 0.85)], fmt: 'num' }], source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Core-bank forward P/B: median ${n2(MU.CORE21.med)}x; ${n2(coreNow)}x now; our ${coreMult.base}x`, unit: 'Core price ÷ core book of the next-but-one March (x)', x: MU.fwdCore.map(x => x[0]), series: [{ name: 'Core forward P/B', values: MU.fwdCore.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: coreMult.base, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book FY23-FY26, GAM FY27-28E; ICICIBANK.mult.js' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Apr-Sep 2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...STR.map(s => s.broker.replace(/ \(.*\)/, '')), 'GAM (base)'], series: [{ name: 'Target', values: [...STR.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.loans, P3.spread, P3.quality, P4.capital, P4.subsidiaries, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
