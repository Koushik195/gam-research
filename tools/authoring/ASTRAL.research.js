// Astral report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in ASTRAL.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ASTRAL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, SA, SQ, QL, LINES, n0, n1, n2, pc1, price, mv, FM, sector, MULT, ALT, epsSep, tpAt, rating, latest, medTp, Q1, POST, own5 } = X;
const P2 = require('./ASTRAL.part2'), P3 = require('./ASTRAL.part3'), P4 = require('./ASTRAL.part4'), P5 = require('./ASTRAL.part5'), P6 = require('./ASTRAL.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'The plumbers\' brand, de-rated by half: the earnings recovery is starting',
  lead: `Astral makes CPVC and PVC plumbing systems (71% of revenue; 263,030 tonnes in FY26 at a 19.6% segment margin) and adhesives and paints (29%). It has net cash, a founder-family owner (54%) and the brand plumbers ask for. But profit has been flat for three years (₹546 cr in FY24, ₹537 cr in FY26) as PVC prices fell and ₹1,500 cr of new plants filled slowly, and the stock's forward P/E has halved, from a 75-98x median for forward years FY23-FY26 to ${n1(POST.min)}-${n1(POST.max)}x in the last 12 months. Q1FY27 (profit +52%, plumbing margin ${n1(Q1.plMargin)}%) and July (volume +40%) suggest the recovery has begun; the CPVC resin plant (Q4FY27) is the next margin lever. The stock (₹${n0(price)} on 30-Sep-2026) trades at ${n1(X.fwdNow)}x our FY28E EPS of ₹${n2(F.eps[1])}. The street values Astral on **P/E of consolidated EPS** (48-55x FY28E/Jun-28E). The house rule (own forward median ${n1(FM.median)}x since 2021, moved by the building-materials peers' ${pc1(sector)}) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} **Flag:** the target is far above every broker (street median ₹${n0(medTp)}); on the last 12 months' multiple the value is ₹${n0(tpAt(ALT.post12))}, and the DCF ₹${n0(mv('dcf').value)}.`,
  arguments: [
    { h: 'A real moat in plumbing', p: 'India\'s first CPVC plumbing maker (1998-99); 8,103 SKUs; plumbing EBITDA ~₹35 a kg and a 19.6% segment margin in FY26 through a bad resin cycle; flat volume in Q1FY27 while the industry fell 9-10%. Own CPVC compound since 2016 and own CPVC resin from Q4FY27 (40,000 t, 50-60% of need).' },
    { h: 'Three flat years are ending', p: `Profit was ₹520-550 cr in FY24-FY26 while capacity rose 44% (290,180 t to 417,640 t). Now: capex falls to ₹300-350 cr, the Kanpur plant is largely sold out, Hyderabad is ~50% used, paints reached break-even and adhesives grow 25%. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} (FY27-29E), in the middle of the street.` },
    { h: 'The risks are price, resin and execution', p: 'Revenue per kg fell from ₹225 (FY22) to ₹178 (FY26); the PVC price floor (MIP) lapses in January 2027 unless extended; the resin plant is Astral\'s first chemical process; paints and the UK still earn little. The board approved and then withdrew a chemicals demerger within five weeks (Jun-Jul 2026).' },
    { h: `Valuation: ${rating} on the rule, flagged`, p: `${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Astral's own trailing P/E is ${pc1(own5)} below its five-year median against the peers' ${pc1(sector)}, so the rule reads its de-rating as upside. The street's 48-55x on our EPS gives ₹${n0(tpAt(48))}-${n0(tpAt(55))}; the 12-month window ₹${n0(tpAt(ALT.post12))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (founder-run)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): plumbing volume after July\'s +40%, and whether management raises the 10-15% volume and 16-18% margin guidance as it said it might.',
    'PVC prices when the six-month minimum import price runs out (January 2027), and any anti-dumping or value-added duty on Chinese PVC.',
    'CPVC resin plant: construction by December 2026, trials and stabilisation in Q4FY27.',
    'Adhesives India margin back to ~15% from 12.2% in Q1FY27 as price rises land; UK at 8-10%.',
    'Paints growth of 20-25% at break-even or better; any new acquisition or revival of the demerger idea.',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const volX = [...SA.map(r => r.fy), ...F.years], volV = [...SA.map(r => Math.round(r.plVol / 1000)), ...LINES.map(r => Math.round(r.plVol / 1000))];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Plumbing volume: 137k tonnes in FY21, 263k in FY26; we assume ~366k in FY29E', unit: 'Plumbing sales volume (thousand tonnes)', x: volX, series: [{ name: 'Volume', values: volV, fmt: 'num' }], labels: 'all', source: 'Investor Presentation (20-May-2026); GAM estimates FY27-29E' },
      { type: 'line', title: 'Revenue per kg fell from ₹225 (FY22) to ₹178 (FY26)', unit: 'Plumbing revenue ÷ tonnes (₹/kg)', x: SA.map(r => r.fy), series: [{ name: '₹/kg', values: SA.map(r => Math.round(r.plRev / r.plVol * 1e4)), fmt: 'num' }], labels: 'all', min: 0, source: 'Investor Presentation (20-May-2026); GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹20.33 in FY24, ₹19.97 in FY26; ₹{{F.eps.2|n1}} in FY29E`, unit: 'EPS (₹, consolidated, bonus-adjusted)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly plumbing margin: 16.4% (Q1FY26) to 18.9% (Q1FY27)', unit: 'Plumbing segment EBITDA margin (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => Math.round(q.plEbitda / q.plRev * 1000) / 10), fmt: 'n1' }], labels: 'all', source: 'JM Financial (12-Aug-2026), company data' },
    ] },
    { pair: [
      { type: 'column', title: 'Plumbing capacity 290k t (FY23) to 418k t (FY26): built ahead of demand', unit: 'Thousand tonnes', x: SA.map(r => r.fy), series: [{ name: 'Capacity', values: SA.map(r => Math.round(r.plCap / 1000)), fmt: 'num' }, { name: 'Sales', values: SA.map(r => Math.round(r.plVol / 1000)), fmt: 'num' }], labels: 'none', source: 'Investor Presentation (20-May-2026)' },
      { type: 'line', title: 'Paints & adhesives margin: 18.5% in FY21, 10.2% in FY26', unit: 'Segment EBITDA margin (%)', x: SA.map(r => r.fy), series: [{ name: 'Margin', values: SA.map(r => Math.round(r.paEbitda / r.paRev * 1000) / 10), fmt: 'n1' }], labels: 'all', min: 0, source: 'Investor Presentation (20-May-2026)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(FM.median)}x median since 2021, ${n1(X.house.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker.replace(/ \(.*\)/, '')} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, Jun-Aug 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.plumbing, P3.others, P3.resin, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
