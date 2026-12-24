// Piramal Finance report, part 4: funding and liquidity, capital and the equity raise, the ROA → ROE tree.
// Moat, Q1FY27 and guidance, earnings quality are in part4b.
const X = require('./PIRAMALFIN.ctx');
const { F, AS, fin, fi, n0, n1, n2, pc, Q1, AK, F26, G, pbMult, bvSep28, NORAISE, RAISE, raisePx, V, FN, cof10 } = X;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: `Funding: AA+ since 2026, cost of borrowing ${Q1.cob}%, liquidity of ₹${n0(Q1.liquidityCr)} cr`,
  blocks: [
    { p: `Piramal borrows from banks, the bond market (NCDs, incl. the 10-year bonds issued to DHFL's creditors in 2021), commercial paper and other wholesale sources; it takes no public deposits. Borrowings were ₹${n0(fin.borrowings[1])} cr at Mar-2026, ${n2(fin.debtEquity[1])}x equity, low for an NBFC because equity is large. Its cost of borrowing was ${F26.cob4Q}% in Q4FY26 and ${Q1.cob}% in Q1FY27, down 4bp on the quarter. In 2026 the domestic rating agencies raised Piramal to AA+, which management expects to cut its cost of borrowing by 50-80bp over 2-3 years as older, dearer borrowings run off. Liquidity was ₹${n0(Q1.liquidityCr)} cr in Jun-2026 (₹${n0(F26.cashCr)} cr at Mar-2026) and the liquidity coverage ratio ${Q1.lcr}%.` },
    { pair: [
      { type: 'line', title: `Cost of funds: ${n1(fin.costOfFunds[1])}% in FY26, ${n1(F.costOfFunds[2])}% by FY29E (our assumption)`, unit: 'Interest expense ÷ average borrowings (%)', x: 'fin.labels', from: 'FY26', to: 'FY29E', series: [{ name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 7, max: 9.5, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Borrowings grow faster than the book from FY27E', unit: 'Borrowings at March (₹ crore)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Why it matters:** NBFCs fail on liquidity before they fail on credit. Piramal is well placed: low debt to equity, high liquidity, a better rating. The cost is the issue: at ~8.8% it pays about a point more than AAA-rated NBFCs, and each 10bp is ~${n1(cof10)}% of our FY28E profit. Our funding-cost decline (${n0((fin.costOfFunds[1] - F.costOfFunds[2]) * 100)}bp by FY29E) is at the low end of management's 50-80bp.` },
  ],
};

const raiseRows = [
  ['Book value per share, Sep-28E (₹)', n1(NORAISE.bvSep28), n1(bvSep28), pc((bvSep28 / NORAISE.bvSep28 - 1) * 100)],
  ['ROE, FY28E / FY29E (%)', `${n1(NORAISE.roe28)} / ${n1(NORAISE.roe29)}`, `${n1(F.roe[1])} / ${n1(F.roe[2])}`, `${n1(F.roe[1] - NORAISE.roe28)}pp / ${n1(F.roe[2] - NORAISE.roe29)}pp`],
  ['EPS, FY28E (₹)', n2(NORAISE.eps28), n2(F.eps[1]), pc((F.eps[1] / NORAISE.eps28 - 1) * 100)],
  ['AUM ÷ net worth, FY29E (x)', n2(NORAISE.lev29), n2(F.leverage[2]), ''],
  [`Value at our ${pbMult}x Sep-28E book (₹)`, n0(NORAISE.tp), n0(V.tp), pc((V.tp / NORAISE.tp - 1) * 100)],
];
const capital = {
  id: 'capital', nav: 'Capital & the raise', kicker: 'Capital', title: `Capital: ₹28,000 cr of equity, but Tier 1 only ${Q1.tier1}%, hence ₹${n0(RAISE)} cr of new equity`,
  blocks: [
    { p: `Piramal's net worth was ₹${n0(fin.netWorth[1])} cr at Mar-2026 (₹${n0(Q1.netWorth)} cr in Jun-2026), against AUM of ₹${n0(AK.FY26.aum)} cr: AUM ÷ net worth of ${n1(fin.leverage[1])}x (Mar-2026; ${Q1.leverage}x in Jun-2026), about half of what larger NBFCs run. Yet capital adequacy was only ${AK.FY26.crar}% in Mar-2026 and ${Q1.crar}% in Jun-2026 (all Tier 1), falling ~50bp a quarter. The gap is about ₹${n0(Q1.regCapitalGapCr)} cr of net worth that regulators deduct: the insurance stakes and other investments, deferred tax assets and upfront income booked on loans sold or co-lent (Arihant, Emkay, 17-Jul-2026). Management is comfortable down to 17-18% and targets leverage of ${G.leverageTarget}.` },
    { p: `On 16-Jul-2026 the board approved raising up to ₹4,000 cr. By 30-Sep it had done most of it: a **QIP of ₹${n0(X.CAP.qipCr)} cr at ₹${n0(raisePx)}** (${n2(X.CAP.qipShares)} cr shares, opened 24-Aug, allotted 31-Aug; bids reported at ~₹21,000 cr), and **₹${n0(X.CAP.warrantsCr)} cr of warrants at ₹${n0(X.CAP.warrantPrice)}** for promoter-group Nithyam Realty (${n2(X.CAP.warrants)} cr shares on conversion; 25% payable upfront, conversion within 18 months; approved by shareholders on 19-Sep). We put the QIP in FY27E and the warrants in FY28E, assuming full conversion: ${n1((AS.newShares[0] + AS.newShares[1]) / X.shares * 100)}% more shares in all. Issued at ~1.6x book, the money adds to book per share and holds ROE down. The warrants also tell us the promoter is willing to buy at ₹2,110.` },
    { exhibit: { type: 'table', title: `What the ₹${n0(RAISE)} cr of new equity does (base case includes it)`, head: ['', 'Without QIP and warrants', 'Base case', 'Change'], rows: raiseRows, source: 'GAM Research (same engine, both issues removed)' } },
    { pair: [
      { type: 'column', title: `Capital adequacy: ${AK.FY26.crar}% to ${Q1.crar}% in a quarter`, unit: 'CRAR (%); all Tier 1', x: ['Mar-26', 'Jun-26'], series: [{ name: 'CRAR', values: [AK.FY26.crar, Q1.crar], fmt: 'n2' }], labels: 'all', min: 0, max: 25, lines: [{ v: 15, text: 'Regulatory minimum 15%', color: '#b4232a' }], source: 'Arihant (30-Apr and 17-Jul-2026)' },
      { type: 'line', title: 'Leverage rises toward the 4.5-5x target even with the new equity', unit: 'AUM ÷ net worth (x)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'AUM ÷ equity', ref: 'fin.leverage', fmt: 'n2' }], labels: 'all', min: 0, max: 6, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Our view:** without the new equity the ${pbMult}x multiple would give ₹${n0(NORAISE.tp)}, ₹${n0(V.tp - NORAISE.tp)} less than our target, and capital adequacy would fall toward management's 17-18% comfort level by FY28E at our growth. With it, capital is not a constraint for the forecast period. Monetising the Shriram General Insurance stake would free more of the deducted capital (Emkay); that is not in our numbers.` },
  ],
};

const cols = ['FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null || !isFinite(v) ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const pre = i => fin.ppopPct[i] - fin.creditCost[i];
const t = i => Math.max(0, fin.taxRate[i] ?? 0) / 100;
const i26 = fi('FY26'), i29 = fi('FY29E');
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: `From ROA to ROE: ~2.4% on AUM by FY29E, but at ~4x leverage only ${n0(F.roe[2])}-${n0(F.roe[2] + 1)}% ROE`,
  blocks: [
    { p: `A lender's return on equity is its return on assets times leverage. Piramal's problem is not the ROA, which reaches ${n1(F.roaAum[2])}% of AUM in our FY29E (management's 2.5% exit target for the growth business is in the same range). It is the leverage: with AUM only ~4x equity (Cholamandalam runs ~7x), a 2.4% ROA gives ~10-11% ROE. ROE rises only as leverage rises, and the raise holds it down.` },
    { exhibit: { type: 'table', title: 'ROA tree, % of average AUM', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest income (yield)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expense', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= Net interest margin', i => fin.nim[i], true),
      lineOf('+ Fees', i => fin.feePct[i]),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', i => fin.ppopPct[i], true),
      lineOf('− Credit cost', i => fin.creditCost[i]),
      lineOf('− Tax (none in FY27-29E: tax losses)', i => pre(i) * t(i)),
      lineOf('± Other income, associates and exceptional items', i => fin.roaAum[i] - pre(i) * (1 - t(i))),
      lineOf('= ROA on AUM', i => fin.roaAum[i], true),
      lineOf('× Average AUM ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Screener.in (merged basis); company AUM; GAM estimates. FY26: the Q4 exceptional gains sit in the "other" row and the legacy provisions in credit cost; the tax line is nil because FY26 had a tax credit. FY25 is not shown (no opening AUM on the merged basis).' } },
    { callout: `**What changes:** ROA on AUM rises from ${n2(fin.roaAum[i26])}% in FY26 to {{F.roaAum.2|pct}} in FY29E as credit cost falls from ${n1(fin.creditCost[i26])}% (legacy clean-up) to ~1.6% and opex falls ~${Math.round((fin.opexPct[i26] - fin.opexPct[i29]) * 100)}bp. Note that the ROA is untaxed: taxed at 25%, FY28E ROE would be ~${n1(X.taxedRoe28)}% rather than {{F.roe.1|pct}}. The tax shield is worth having, but it ends around 2032.` },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./PIRAMALFIN.part4b') };
