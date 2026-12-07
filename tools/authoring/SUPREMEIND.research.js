// Supreme Industries report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in SUPREMEIND.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./SUPREMEIND.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, LINES, n0, n1, n2, pc1, price, mv, FM, sector, MULT, ALT, epsSep, tpAt, rating, latest, medTp, medTpQ1, Q1, AC, sotp, splStake } = X;
const P2 = require('./SUPREMEIND.part2'), P3 = require('./SUPREMEIND.part3'), P4 = require('./SUPREMEIND.part4'), P5 = require('./SUPREMEIND.part5'), P6 = require('./SUPREMEIND.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const assocPct = Math.round(X.ASSOC[0] / F.pat[0] * 100);

const cover = {
  headline: 'India\'s biggest plastic-pipe maker: volume doubles, profit does not',
  lead: `Supreme sells plastic pipes (69% of revenue), packaging films, industrial mouldings and furniture: 753,907 tonnes and ₹11,218 cr of revenue in FY26, no debt, and a 30.78% stake in the listed Supreme Petrochem (SPL). Volume has nearly doubled since FY21, but EPS has not grown (₹77.0 in FY21, ₹75.1 in FY26): PVC price swings cause inventory losses and gains, and profit per kg has fallen. Q1FY27 showed both sides: volume −14% as PVC fell 30% in April, yet profit +39% on mix and a ₹73 cr SPL share. The stock (₹${n0(price)} on 30-Sep-2026) trades at ${n1(X.fwdNow)}x our FY28E EPS of ₹${n2(F.eps[1])}. The street values Supreme on **P/E of consolidated EPS** (35-40x FY28E; HSIE alone uses a sum of the parts). The house rule (own forward median ${n1(FM.median)}x since 2021, moved by the building-materials peers' ${pc1(sector)} de-rating) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The street median target is ₹${n0(medTp)}; on the last 12 months' multiple the value is ₹${n0(tpAt(ALT.post12))}.`,
  arguments: [
    { h: 'The volume leader in plastic pipes', p: 'Largest Indian pipe maker by tonnes (607,487 t in FY26, 12-13% share), ~1 mn tonnes of piping capacity after buying Wavin\'s three Indian plants (Aug-2025), 15,600+ SKUs, 7,000+ distributors, and a 25% ROCE hurdle for new money. Debt-free for six years.' },
    { h: 'But earnings ride the polymer cycle', p: `Inventory loss ≥₹150 cr in FY25, ₹100-120 cr in 9MFY26, a ₹70-80 cr gain in Q4FY26. EBITDA per kg fell from ~₹31 (FY21-22) to ~₹21 (FY25-26). Q1FY27: volume ${n1(Q1.volumeYoY)}%, EBITDA margin ${n1(Q1.ebitdaMargin)}% (management: fewer low-margin pipes). Guidance (piping +15-17% in FY27) needs ~28% growth in Q2-Q4.` },
    { h: 'A petrochemical stake inside the EPS', p: `SPL's share is ~${assocPct}% of our FY27E profit (₹${n0(X.ASSOC[0])} cr) and swings with styrene: SPL earned ₹663 cr in FY22, ₹327 cr in FY26, ₹236 cr in Q1FY27 alone. The stake is worth ₹${n0(splStake)} cr at market (₹${n0(splStake / X.shares)} a share), ₹734 cr in the books.` },
    { h: `Valuation: ${rating} on the rule`, p: `${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)} (SPL at book), SOTP (HSIE's method, SPL at market less 20%) ₹${n0(sotp.value)}. The street's 35-40x on our EPS gives ₹${n0(tpAt(35))}-${n0(tpAt(40))}. The sector move is the swing factor: Supreme sits only ${pc1(X.own5)} below its five-year median, the peers ${pc1(sector)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (family-run)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether piping volume rebounds enough to keep the 15-17% FY27 guidance alive.',
    'PVC prices after the six-month minimum import price (from mid-July 2026) runs out, and any anti-dumping duty decision.',
    'Supreme Petrochem\'s quarterly profit: Q1FY27 ₹236 cr was a spike; a return to ₹80-100 cr a quarter (its FY24-26 run-rate) would leave our FY27E EPS ~₹3-5 too high.',
    'Wavin plants reaching ~70% utilisation (48,000-50,000 t in FY27); gas piping (~₹600 cr guided) and uPVC windows ramp-up.',
    'Commissioning of the Bihar and Jammu plants (~50,000 t over two years) and the ~₹1,000 cr FY27 capex.',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const volX = [...SA.map(r => r.fy), ...F.years], volV = [...SA.map(r => Math.round(r.vol / 1000)), ...LINES.map(r => Math.round(r.vol / 1000))];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Volume: 409k tonnes in FY21, 754k in FY26; we assume ~977k in FY29E', unit: 'Sales volume (thousand tonnes)', x: volX, series: [{ name: 'Volume', values: volV, fmt: 'num' }], labels: 'all', source: 'AR FY26; Motilal Oswal (FY21-24, rounded); GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA per kg: ~₹31 in FY21-22, ~₹21 in FY25-26', unit: 'EBITDA ÷ tonnes sold (₹/kg)', x: SA.map(r => r.fy), series: [{ name: 'EBITDA/kg', values: SA.map(r => r.ebitdaPerKg), fmt: 'n1' }], labels: 'all', min: 0, source: 'Screener.in; company volumes; GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹77 in FY21, ₹75 in FY26; ₹{{F.eps.2|n1}} in FY29E`, unit: 'EPS (₹, consolidated)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA margin: 11.7% (Q3FY26) to 17.7% (Q4FY26) on PVC swings', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Piping volume by quarter: −15% in Q1FY27 after PVC fell 30% in April', unit: 'Piping volume (thousand tonnes)', x: QL, series: [{ name: 'Piping', values: SQ.map(q => Math.round(q.pipingVol / 1000)), fmt: 'num' }], labels: 'all', source: 'Motilal Oswal (Apr and Jul 2026)' },
      { type: 'column', title: 'Supreme Petrochem share of profit: ₹9 cr (Q3FY26) to ₹73 cr (Q1FY27)', unit: 'Associate share (₹ crore)', x: SQ.filter(q => q.associate != null).map(q => q.q), series: [{ name: 'SPL share', values: SQ.filter(q => q.associate != null).map(q => q.associate), fmt: 'n1' }], labels: 'all', source: 'PL Capital (29-Jul-2026)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(FM.median)}x median since 2021, ${n1(X.house.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker.replace(/ \(.*\)/, '')} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, Apr-Sep 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.piping, P3.others, P3.pvc, P3.associate, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
