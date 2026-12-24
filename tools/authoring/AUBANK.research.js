// AU SFB report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in AUBANK.ctx.js. Forecast
// and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./AUBANK.ctx');
const { F, V, C, SG, n0, n1, pc, pc1, price, pbMult, bvSep28, MX, fwdChart, fwdPbNow, rating, ST, Q1, AK, mv, postMult, postTp, postUp, tpMed } = X;
const P2 = require('./AUBANK.part2'), P3 = require('./AUBANK.part3'), P4 = require('./AUBANK.part4'), P5 = require('./AUBANK.part5'), P6 = require('./AUBANK.part6');

const cover = {
  headline: 'A franchise worth a premium, priced below its own history; the house rule says much more upside than we would underwrite',
  lead: `AU Small Finance Bank, India's largest SFB and the first with in-principle approval to become a universal bank, grew loans 23% and deposits 24% in the year to Jun-2026 while microfinance losses faded: Q1FY27 profit rose 37% to ₹796 cr, ROA 1.7%, ROE 15.6%. Its weak side is funding (CASA 29%, cost of funds ~50bp above mid-size banks) and a cost base built for a bigger bank. The street values AU on **P/B (3.0-3.4x FY28E book)**. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E at 16-18% ROE. The house rule (own ${MX.house}x forward P/B median since 2021 × the bank set's ${pc1(MX.set21)} re-rating) gives **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. We flag that this rests on three old private banks' re-rating while AU de-rated: on the post-2024 window the rule gives ${postMult}x = ₹${n0(postTp)} (${pc(postUp)}), the value we would underwrite and still a BUY. Street median ₹${n0(tpMed)}. Intrinsic checks are lower (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth is real and secured', p: `Gross loans +${Q1.glpGrowth}% YoY to ₹${n0(Q1.glp)} cr in Q1FY27 (private banks ~17%); 89% of the book is secured retail or commercial lending; wheels +${Q1.wheelsGrowth}%, commercial banking +${Q1.commercialGrowth}%, gold +${Q1.goldGrowth}%. Guidance is 2-2.5x nominal GDP; we model {{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}} / {{F.aumGrowth.2|pct}}.` },
    { h: 'The credit cycle has turned', p: `Slippages −22% YoY, GNPA 2.10% (2.47% a year earlier), credit cost 0.8% of assets incl. CGFMU (1.4%). We model {{F.creditCost.0|pct}} of advances in FY27E (1.34% in FY26) and add ECL from FY28E. Specific PCR of 64% is the weak spot.` },
    { h: 'Funding is the swing factor', p: `Deposits +${Q1.depositGrowth}% but CASA is ${Q1.casa}% (38% in FY23) and a fifth of deposits come from government and banks. Cost of funds fell to 6.48% but "may have bottomed". A universal licence (applied Mar-2026) is the main upside; it is in our bull case only.` },
    { h: 'Valuation: cheap against its past, rich against peers and fundamentals', p: `₹${n0(price)} is ${n1(fwdPbNow)}x our FY28E book vs a ${MX.house}x median since 2021, but the highest P/B in the mid-size bank set and above our justified P/B. The rule-based {{dcf.tp|inr}} sits ~${Math.round((V.tp / 1275 - 1) * 100)}% above the highest broker; we would underwrite ₹${n0(postTp)}.` },
  ],
  keyRows: [['Net advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): slippages and NIM after Q1\'s seasonal dip; treasury income.',
    'RBI decision on the universal-bank licence (application filed Mar-2026; no date announced by 30-Sep-2026).',
    'ECL transition from 1-Apr-2027: AU has not yet quantified the impact.',
    'Deposit pricing in tight liquidity; RBI policy direction after the repo rate reached 5.25%.',
    'Gold-loan roll-out (1,300+ branches) and transaction-banking fees (+46% YoY).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QN = SG.quarterly.find(q => q.q === 'Q1FY27');
const keys = ['retailSecured', 'commercial', 'inclusive', 'digitalUnsecured', 'others'];
const names = { retailSecured: 'Retail secured', commercial: 'Commercial banking', inclusive: 'Inclusive (MFI)', digitalUnsecured: 'Digital unsecured', others: 'Others' };
const AKd = AK.filter(r => r.deposits);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Net advances: ₹0.35 to ₹1.34 lakh crore in five years', unit: 'Net advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Two-thirds retail secured, a fifth commercial', unit: 'Share of gross loan portfolio, Jun-2026 (%)', x: keys.map(k => names[k]), series: [{ name: 'Share', values: keys.map(k => Math.round(QN[k] / QN.glp * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p30' },
    ] },
    { pair: [
      { type: 'column', title: 'Deposits have grown faster than loans', unit: 'Deposits (₹ \'000 crore); Q1FY27 at June', x: [...AKd.map(r => r.fy), 'Q1FY27'], series: [{ name: 'Deposits', values: [...AKd.map(r => Math.round(r.deposits / 100) / 10), Math.round(Q1.deposits / 100) / 10], fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations' },
      { type: 'column', title: 'Loan losses: the FY25 spike is fading', unit: 'Provisions ÷ average net advances (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: 'Company, Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Cost of funds fell in FY26; loan yields eased less', unit: '% (our basis)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Yield on advances', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'ends', min: 4, max: 19, source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'ROE recovering to 16-18% in our forecasts', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 24, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n1(fwdPbNow)}x now vs a ${MX.house}x median since 2021`, unit: `Price ÷ next-but-one March book (x); orange = our ${pbMult}x, blue = post-2024 rule ${postMult}x`, x: fwdChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: MX.house, text: `Median since 2021: ${MX.house}x` }, { v: postMult, text: '', color: '#5b7fa6' }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Apr-Jul 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (post-2024 rule)', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), postTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press (28-Apr to 27-Jul 2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
