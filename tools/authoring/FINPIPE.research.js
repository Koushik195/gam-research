// Finolex Industries report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in FINPIPE.ctx.js
// (+ ctx2); forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./FINPIPE.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, SA, SQ, QL, n0, n1, n2, pc1, price, mcap, mv, CO, sector, MULT, SOTP, rating, latest, medTp, Q1, stakeMkt, stakePs, epsAdj, altTp, P } = X;
const P2 = require('./FINPIPE.part2'), P3 = require('./FINPIPE.part3'), P4 = require('./FINPIPE.part4'), P5 = require('./FINPIPE.part5'), P6 = require('./FINPIPE.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const cashNet = Q1.netFreeCash, opVal = mcap - stakeMkt - cashNet;

const cover = {
  headline: 'Finolex Industries: a pipe maker priced for its problems, with cash and a Finolex Cables stake on top',
  lead: `Finolex makes PVC pipes and fittings (332,736 tonnes, ₹4,113 cr of revenue in FY26), mostly from PVC resin made in its own Ratnagiri plant, sells two-thirds of them to farmers, and owns 14.51% of Finolex Cables. Profit follows the PVC-EDC spread more than volume: EPS before one-offs ₹11.9 (FY22), ₹4.0 (FY23), ₹9.65 (FY26). Volume has fallen for four quarters while peers grew (Q1FY27 ${n1(Q1.volumeYoY)}%). At ₹${n0(price)} on 30-Sep-2026 the market value (₹${n0(mcap)} cr) is covered ${n0((stakeMkt + cashNet) / mcap * 100)}% by the Finolex Cables stake at market (₹${n0(stakeMkt)} cr) and net free cash (₹${n0(cashNet)} cr). The street values Finolex on **P/E of FY28E EPS** (18-20x; PL adds the Finolex Cables stake). We do the same in sum-of-the-parts form: core EPS (EPS less the Finolex Cables dividend) × **${MULT.base}x** (own core forward median ${n1(CO.med)}x since 2021, moved by the building-materials peers' ${pc1(sector)} de-rating) plus the stake at market less 20% (₹${n1(stakePs)} a share) gives ₹${n1(SOTP.base.perShare)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The street median target is ₹${n0(medTp)}.`,
  arguments: [
    { h: 'A brand and a resin plant, but losing share', p: `About 22% of the volume of the top listed pipe makers (MD), the only big one with its own PVC (272,000 t of resin) and a captive jetty. But agri is 63-69% of volume, and volume fell 4% in FY26 and ${n1(-Q1.volumeYoY)}% in Q1FY27 while Astral, Supreme and Prince grew. Management still guides high-single to low-double-digit growth for FY27; we assume flat.` },
    { h: 'Profit is a spread, not a franchise', p: 'EBITDA per kg ₹46.7 (FY21), ₹9.7 (FY23), ₹20.4 (FY26) as the PVC-EDC spread moved. The minimum import price on PVC (from mid-July 2026) gives a floor for six months. We assume a 13-13.5% margin, below FY26\'s 16.5% (which had a ₹35-40 cr Q4 inventory gain) and inside the "sub-15%" guidance.' },
    { h: 'Cash and a stake the owners will not release', p: `Net free cash ₹${n0(cashNet)} cr (Jun-2026) and the Finolex Cables stake (₹${n0(stakeMkt)} cr at market) are ${n0((stakeMkt + cashNet) / mcap * 100)}% of the market value; the operating business is priced at ~₹${n0(opVal)} cr, ${n1(opVal / 679)}x FY26 EBITDA. The cash has sat for years ("the Board has to take a call") and the stake is part of the Chhabria family dispute: we value the stake at market less 20%, not at market.` },
    { h: `Valuation: ${rating} on the rule`, p: `SOTP ₹${n1(SOTP.base.perShare)} → {{dcf.tp|inr}}; EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)} (stake at book). Plain P/E on reported EPS (the house forward median, troughs out) gives ₹${altTp.plainRep}; PL's method on our EPS ₹${altTp.pl18}. Trailing P/E ${n1(P.FINPIPE.pe)}x; ~9x without the cash, the stake and their income (our calculation).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (family dispute, cross-holding)', v: 'RED' },
    { k: 'Predictability (PVC-EDC spread)', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether volume is back to flat after Q1\'s −26.5% and July\'s "best month".',
    'PVC and the PVC-EDC spread when the six-month minimum import price (from mid-July 2026) runs out; any anti-dumping duty decision.',
    'A decision on the ₹2,636 cr of net free cash (special dividend or buyback): management says the Board "has to take a call".',
    'Any ruling or settlement in the FIL-FCL cross-holding litigation, which could free or tie up the Finolex Cables stake.',
    'Rabi-season agri demand and progress on the non-agri (plumbing, CPVC, fittings) push.',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const volX = [...SA.map(r => r.fy), ...F.years], volV = [...SA.map(r => Math.round(r.vol / 1000)), ...F.volume.map(v => Math.round(v / 1000))];
const epsX = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], epsV = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => Math.round(epsAdj[y] * 100) / 100);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Volume: 255k tonnes in FY20, 333k in FY26; we assume ~392k in FY29E', unit: 'Pipes & fittings sold (thousand tonnes)', x: volX, series: [{ name: 'Volume', values: volV, fmt: 'num' }], labels: 'all', source: 'Annual reports FY21-FY26; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA per kg: ₹47 (FY21), ₹10 (FY23), ₹20 (FY26)', unit: 'EBITDA ÷ pipe tonnes sold (₹/kg)', x: SA.map(r => r.fy), series: [{ name: 'EBITDA/kg', values: SA.map(r => r.ebitdaPerKg), fmt: 'n1' }], labels: 'all', min: 0, source: 'Screener.in; company volumes; GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS before land gains: ₹11.9 (FY22), ₹4.0 (FY23), ₹9.65 (FY26)', unit: 'EPS (₹), consolidated, before the FY22 and FY25 land gains', x: epsX, series: [{ name: 'EPS', values: epsV, fmt: 'n2' }], labels: 'all', source: 'Screener.in; AR FY23 and FY26 note 33; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA margin: 1.3% (Q2FY25) to 25.3% (Q4FY26)', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'all', source: 'Screener.in; investor presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly volume: 67,699 t in Q1FY27, −26.5% on the year', unit: 'Pipes & fittings sold (thousand tonnes)', x: QL, series: [{ name: 'Volume', values: SQ.map(q => Math.round(q.vol / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Investor presentations' },
      { type: 'hbar', title: `What ₹${n0(mcap)} cr buys`, unit: '₹ crore at the 30-Sep-2026 close', x: ['Finolex Cables stake (market)', 'Net free cash (Jun-2026)', 'Operating business (residual)', 'Market value'], series: [{ name: '₹ crore', values: [Math.round(stakeMkt), cashNet, Math.round(opVal), Math.round(mcap)], fmt: 'num' }], labels: 'all', highlight: 'Operating business (residual)', source: 'NSE closes; company (net free cash); GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Core forward P/E: ${n1(CO.med)}x median since 2021 (trough year out)`, unit: '(Price − FCL stake) ÷ next-year EPS less FCL dividend (x)', x: X.core.map(x => x[0]), series: [{ name: 'Core forward P/E', values: X.core.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: CO.med, text: `Median: ${n1(CO.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; NSE (FCL); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker.replace(/ \(.*\)/, '')} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, May-Aug 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.pipes, P3.resin, P3.stake, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
