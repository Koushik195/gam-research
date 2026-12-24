// Bank of Maharashtra report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in
// MAHABANK.ctx.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MAHABANK.ctx');
const { F, V, fin, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, PB21, SET, rating, ST, K, AK, Q1, tpMed, tpLo, tpHi, trailPbNow, fwdPbNow, mv, own, underwrite, PBPOST } = X;
const P2 = require('./MAHABANK.part2'), P3 = require('./MAHABANK.part3'), P4 = require('./MAHABANK.part4'), P5 = require('./MAHABANK.part5'), P6 = require('./MAHABANK.part6');

const cover = {
  headline: 'The best-run PSU bank, and the market already knows it: 23% ROE, 1.8x book; our rule says SELL',
  lead: `Bank of Maharashtra is a mid-sized public-sector bank that has become the most profitable of the group (FY26 ROE 22.7% on Screener figures vs 8.6-18.0% for the other twelve listed PSU banks): ₹2.88 lakh crore of advances growing 20%+ a year, CASA above 50% of deposits, net NPA 0.13%, ROA 1.86% and ROE 23.2% (FY26, company basis). The government owns 73.6% after three QIPs and a Dec-2025 OFS met the minimum-public-shareholding rule. The street values it on **P/ABV of FY28E book (1.5x)**, targets ₹${n0(tpLo)}-${n0(tpHi)}. Our house rule takes its own forward P/B median since Apr-2021 (${n2(PB21.med)}x, share-issue-neutral) and the PSU set's ${pc1(SET.move)} move: **${pbMult}x Sep-28E book of ₹${n1(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}), SELL.** We flag it: the rule anchors on 2021-22, when ROE was 5-9%; on the post-break window (since Apr-2023) we would underwrite ~₹${n0(underwrite)}, still below the price. The intrinsic cross-checks (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}) are far higher. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A genuinely superior PSU franchise', p: `CASA ${AK[4].casa}% of deposits (FY26), cost of deposits 4.38%, NIM ${Q1.nim}% (Q1FY27), cost-to-income ${AK[4].costToIncome}%, net NPA ${Q1.nnpa}% with ${Q1.pcr}% coverage: the best set of ratios among state-owned banks. Gross advances +${Q1.advYoY}% YoY at Jun-2026.` },
    { h: 'But peak returns are behind it', p: `FY26 ROE of {{fin.roe.11|pct}} was earned at a 10.7% tax rate, with COVID-buffer releases. Tax losses are used up (current tax first charged in FY26): at 25% tax we forecast ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} and EPS growth of only {{F.epsGrowth.0|pct}} / {{F.epsGrowth.1|pct}} in FY27-28E.` },
    { h: 'Growth is outrunning deposits and capital', p: `Deposits grew ${Q1.depYoY}% YoY in Q1FY27 against 20%+ loan growth; the CD ratio is ${Q1.cdRatio}% and borrowings rose more than fourfold in two years. CET1 fell from 15.8% to 14.6% in FY26; the board wants a further ₹5,000 cr of equity (government approval pending at 30-Sep).` },
    { h: 'Valuation: re-rated beyond its own history', p: `Trailing P/B ${n2(own.pbNow)}x (Screener book series; ${n2(trailPbNow)}x on FY26 book) vs a ${n2(own.medTrail)}x median since Apr-2021 (${pc(own.moveTrail)}), against ${pc1(SET.move)} for the other PSU banks; ${n2(fwdPbNow)}x our FY28E book vs a ${n2(PB21.med)}x forward median (${n2(PBPOST.med)}x since Apr-2023). The street pays up for the ROE; our rule does not.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Other income (₹ cr)', 'otherIncome', 'num'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): NIM against the 3.75% guidance floor, deposit growth vs loan growth, tax rate.',
    '₹5,000 cr equity raise (board-approved; government approval pending at 30-Sep-2026): adds capital and ~8% more shares if priced near the market.',
    'Tax normalisation: the pace at which the effective rate moves from ~11% toward 25% sets FY27-28E EPS growth.',
    'Agri and MSME asset quality (farm-loan waivers, HSIE): the ₹760 cr COVID buffer left at Jun-2026 is the cushion.',
    'Further government stake sales: 73.6% meets the 75% ceiling, but each QIP or OFS adds supply to a thin float.',
  ],
};

const q = K.map(k => k.q), fy = AK.map(a => a.fy);
const withTp = ST.filter(s => s.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances almost tripled in five years; we model 15-18% a year', unit: 'Net advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Q4FY24 presentation, results; GAM estimates FY27-29E' },
      { type: 'line', title: 'CASA above 50%: the cheapest deposits among large PSU banks', unit: 'CASA ÷ total deposits (%)', x: fy, series: [{ name: 'CASA ratio', values: AK.map(a => a.casa), fmt: 'pct' }], labels: 'all', min: 45, max: 60, source: 'AR FY26 p.28' },
    ] },
    { pair: [
      { type: 'column', title: 'Cost-to-income: 44% to 37% in four years', unit: 'Operating cost ÷ net total income (%)', x: fy, series: [{ name: 'Cost-to-income', values: AK.map(a => a.costToIncome), fmt: 'pct' }], labels: 'all', min: 30, max: 48, source: 'AR FY26 p.28' },
      { type: 'column', title: 'Net NPA 0.13%: almost nothing left unprovided', unit: 'Gross and net NPA (% of advances)', x: q, series: [{ name: 'Gross NPA', values: K.map(k => k.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: K.map(k => k.nnpa), fmt: 'n2' }], labels: 'all', source: 'Quarterly results (Screener.in), Q1FY27 results' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE far above the cost of equity, but past its peak', unit: 'ROE and ROA (%), consolidated; FY27-29E GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'P/B vs own median since Apr-2021: MahaBank re-rated more than most PSU banks', unit: 'Trailing P/B on 30-Sep-2026 vs own median (%)', x: [own, ...SET.rows].map(r => X.shortName(r.sym)), series: [{ name: 'Move', values: [own, ...SET.rows].map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Bank of Maharashtra', source: 'Screener.in book value and prices; NSE close 30-Sep-2026; SBIN.psuset.js' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: from ~0.7x (2022) to ${n2(fwdPbNow)}x`, unit: `Price ÷ book of the next-but-one March (x, share-issue-neutral); orange = our ${pbMult}x`, x: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book FY19-FY26, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Apr-Jul 2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...withTp.map(s => s.broker), 'GAM (base)', 'GAM (post-break)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp, Math.round(underwrite)], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.loans, P3.spread, P3.quality, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
