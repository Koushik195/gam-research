// LIC Housing Finance report, part 4: funding, capital and leverage, the ROA → ROE tree. Moat, Q1FY27/guidance and
// earnings quality are in part4b.
const X = require('./LICHSGFIN.ctx');
const { C, F, fin, fi, n0, n1, Q1, F26, kp } = X;
const CS = Q1.cofBySource;

const funding = {
  id: 'funding', nav: 'Funding', kicker: 'Funding', title: 'Funding: AAA bonds and bank loans at ~7.3%; good for an HFC, dearer than a bank',
  blocks: [
    { p: `In Jun-2026 LICHFL owed ₹${n0(Q1.borrowings)} cr: non-convertible debentures (bonds) 46%, bank loans 37%, National Housing Bank refinance 8%, public deposits and others 9%. The weighted cost was ${Q1.costOfFunds}% (7.27% in Mar-2026, 7.73% in Mar-2025); money raised in Q1 cost ${Q1.incrementalCof}% (6.94% across FY26). By source: bank and NHB ${CS.bankNhb}%, bonds ${CS.ncd}%, Tier II ${CS.tier2}%, commercial paper ${CS.cp}%, deposits ${CS.deposits}%, securitisation (PTC) ${CS.ptc}%. About ₹17,000 cr matures in FY27 at ~7.38%; the CFO expects the cumulative cost to rise "3-4 basis points maximum".` },
    { exhibit: { type: 'table', title: 'Cost of funds and spread, company basis (%)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Weighted cost of funds', '7.63', '7.76', '7.73', '7.27', '7.50', String(Q1.costOfFunds)],
      ['Portfolio yield', '–', '–', '9.79', '9.21', String(Q1.yieldPrior), String(Q1.yield)],
      ['Spread', '–', '–', '2.06', '1.94', '2.10', String(Q1.spread)],
      ['NIM', '–', '–', '2.73', '2.68', String(Q1.nimPrior), String(Q1.nim)],
    ], source: 'Q1FY27 investor update p16-19 (cost of funds FY23-Q1FY27); Q4FY26 investor update p18 (FY25-26 yield and spread, Q4 annualised)' } },
    { callout: `**Our view:** for a non-bank, LICHFL borrows well: AAA bonds, the LIC name and NHB refinance. Against a bank it is ~1-1.5 points dearer, which is the whole competitive problem in prime home loans. We hold the cost of funds at {{F.costOfFunds.0|pct}} → {{F.costOfFunds.2|pct}} on average borrowings; there is no lever (deposits, a cheaper parent, foreign money) that changes this in our horizon.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: 25% CRAR and falling leverage; LICHFL has more equity than its growth needs',
  blocks: [
    { p: `CRAR was ${F26.crar}% at Mar-2026 (Tier 1 24.20%, Tier 2 1.29%) against a 15% minimum, up from 23.20% a year earlier and 18.08% in FY22. Assets were ${n1(fin.assetsToEquity[fi('FY26')])}x equity (${n1(fin.assetsToEquity[fi('FY20')])}x in FY20). With ~90% of profit retained and the book growing 4-9%, equity outgrows loans: we forecast ${n1(fin.assetsToEquity[fi('FY29E')])}x by FY29E. The 2021 issue to LIC (₹2,336 cr) was the last equity raised; none is needed.` },
    { pair: [
      { type: 'line', title: 'Assets ÷ equity: 11.9x to 7.9x since FY20', unit: 'x, at March', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n2' }], labels: 'all', min: 0, max: 16, source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'column', title: 'CRAR: 18% to 25% in four years', unit: 'Capital adequacy ratio (%)', x: ['FY22', 'FY25', 'FY26'], series: [{ name: 'CRAR', values: [kp('FY22').crar, kp('FY25').crar, kp('FY26').crar], fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'AR FY2021-22, AR FY2025-26' },
    ] },
    { callout: '**Our view:** the capital is a cushion and a drag. It protects against a developer-book relapse, but at a ~10% payout it lowers ROE by about a point a year. A higher dividend (the board has discussed it) is the cheapest way to lift ROE; an acquisition or a big push into riskier lending would be the expensive way.' },
  ],
};

const cols = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null || !Number.isFinite(v) ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const oth = i => fin.otherIncome[i] / fin.avgAum[i] * 100;
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ~1.7% on loans, levered ~8x, gives ~13-14% falling to ~11%',
  blocks: [
    { p: 'A lender\'s return on equity is its return on loans times leverage. LICHFL earns a ~2.5% net interest margin, spends ~0.45% running the book and (now) ~0.1-0.2% on bad loans, pays ~21% tax and keeps ~1.7% of its loans as profit. Leverage of ~8x turns that into a 13-16% ROE. Both halves are now falling.' },
    { exhibit: { type: 'table', title: 'ROA tree, % of the average loan book', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest income (yield)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expense', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= Net interest margin', i => fin.nim[i], true),
      lineOf('+ Fees and other operating income', i => fin.feePct[i]),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', i => fin.ppopPct[i], true),
      lineOf('− Credit cost', i => fin.creditCost[i]),
      lineOf('+ Other income', oth),
      lineOf('− Tax', i => fin.ppopPct[i] - fin.creditCost[i] + oth(i) - fin.roaAum[i]),
      lineOf('= ROA on the loan book', i => fin.roaAum[i], true),
      lineOf('× Average loans ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Company, Screener.in (consolidated); GAM estimates. Company ROA on average assets: 1.78% FY26, 1.85% in Q1FY27.' } },
    { callout: '**What changes:** FY24-25 were the peak: NIM ~2.7-3.1% and leverage ~9x gave ROE of 16%. By FY28E our NIM is {{F.nim.1|pct}}, fees are lower (recoveries moved to provisions), credit cost normalises to {{F.creditCost.1|pct}}, and leverage is ~7x: ROE {{F.roe.1|pct}}, below our {{dcf.ke|pct}} cost of equity. A lender that earns less than its cost of equity should trade below book, and LICHFL does.' },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./LICHSGFIN.part4b') };
