// Oil India Q2FY27 results update (13-Nov-2026): revise the forecast drivers in assumptions.json (the initiation copy is
// kept in versions/ and the scratch folder). Run once, then: node src/model.js OIL && node tools/authoring/OIL.val.js (repeat until
// "unchanged") && node tools/authoring/OIL.update-Q2FY27.assump.js --ioc && node src/model.js OIL.
// --ioc re-marks the Indian Oil stake at the 13-Nov-2026 close (OIL.val.js writes it at the 30-Sep close) and pins the core
// multiples to the initiation's (OIL.val.js would re-derive them on the extended price series).
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), FILE = path.join(ROOT, 'data', 'raw', 'OIL', 'research', 'assumptions.json');
const A = JSON.parse(fs.readFileSync(FILE, 'utf8')), B = A.build, DATE = '2026-11-13', IOC_CLOSE = 144.04;
const n0 = v => Math.round(v).toLocaleString('en-IN');
if (process.argv.includes('--ioc')) {
  const P = A.valuation.parts, s = P.find(p => /^Indian Oil/.test(p.name)), d = P.find(p => /holding discount on Indian Oil/.test(p.name));
  const sharesCr = 72.84, mv = Math.round(sharesCr * IOC_CLOSE);
  s.adj = { base: mv, bull: mv, bear: mv }; s.metricLabel = `${sharesCr.toFixed(2)} cr shares × ₹${IOC_CLOSE.toFixed(2)} (close, 13-Nov-2026; was ₹134.93 at 30-Sep)`;
  d.adj = { base: -Math.round(mv * 0.2), bull: -Math.round(mv * 0.2), bear: -Math.round(mv * 0.25) };
  // Keep the initiation's multiples (6.5x / 10.5x / 4x): OIL.val.js re-derives them from a forward-P/E series that now runs to
  // 13-Nov and uses the revised FY27E EPS; the method and the evidence for the multiple have not changed.
  const X = require('./OIL.ctx'), PM = { base: 6.5, bull: 10.5, bear: 4 }, core = P.find(p => /standalone \(core\)/.test(p.name));
  const cs = c => X.coreSep(c);
  core.adj = { base: Math.round(PM.base * cs('base')), bull: Math.round(PM.bull * cs('bull')), bear: Math.round(PM.bear * cs('bear')) };
  core.metricLabel = `Sep-28E core profit (½ FY28E + ½ FY29E, before dividends from the holdings) ₹${n0(cs('base'))} cr × 6.5x (bull 10.5x on ₹${n0(cs('bull'))} cr, bear 4x on ₹${n0(cs('bear'))} cr)`;
  core.note = 'Multiples unchanged from the initiation: Oil India\'s own one-year-forward P/E on standalone EPS from Apr-2021 to 30-Sep-2026 (median 6.7x; bull 75th, bear 25th percentile) times the −2.1% oil-and-gas sector move at 30-Sep-2026.';
  const pe = A.valuation.blend.methods.find(m => m.key === 'pe'); pe.multiple = { ...PM };
  pe.why = 'Oil India\'s own one-year-forward P/E on reported standalone EPS, Apr-2021 to 30-Sep-2026: median 6.7x (no trough years), times the −2.1% sector move: 6.5x (unchanged from the initiation). It prices the holdings only through their dividends.';
  fs.writeFileSync(FILE, JSON.stringify(A, null, 1)); console.log('IOC stake re-marked:', mv, 'core', JSON.stringify(core.adj)); process.exit(0);
}
A.asOf = DATE;
B.crudeSoldMmt = [3.86, 4.0, 4.1];
B._q2VolWhy = 'Q2FY27: crude production 1.021 MMT (+20% YoY, +7.5% QoQ), H1 ~1.97 MMT, peak 11,300 t/day on 29-Sep-2026; management (13-Nov call) expects ~4.0 MMT in FY27 and +2-3% a year after (4.2-4.3 MMT). Production 4.0 / 4.15 / 4.25 MMT, sales at 96.5%: 3.86 / 4.0 / 4.1 MMT (was 3.78 / 3.91 / 4.0).';
B.realUsd = [90.0, 68.1, 68.6]; B.brent = [91.4, 69.5, 70];
B._q2PriceWhy = 'FY27E: H1 actual realisation US$98.73 (Q1) and US$92.24 (Q2, our path ~US$88.6); H2 unchanged at the initiation path (~US$84.5): US$90.0 (was 89.1). FY28-29E unchanged: we have not changed the oil deck (PL raised its Brent to US$93.3 / 78.8 for FY27-28E).';
B.gasSoldBcm = [2.6, 2.85, 3.4];
B._q2GasWhy = 'Gas production ~0.8 BCM a quarter (Q2 +3.8% QoQ, -2.2% YoY), sales ~0.66 BCM; management: FY27 at the current run rate, growth waits for evacuation (interconnection flowing from end-Jan 2027, full connectivity 18-20 months). FY28E production 3.4 BCM (was 3.8), FY29E 4.0 (was 4.6): sales 2.85 / 3.4 BCM (was 3.18 / 3.9). PL cut to 3.2 / 3.4 BCM.';
B.otherOpRev = [1950, 1950, 1980];
B._q2OtherWhy = 'Calibration: the FY26-based build understates H1FY27 revenue by ~Rs240 cr a quarter (Q1 build Rs7,721 cr vs Rs7,958 cr reported; Q2 Rs7,824 cr vs Rs8,071 cr), about the GST-on-royalty deduction that FY26 revenue carried, now settled. We add Rs950 cr a year to other operating revenue (was Rs1,000 / 1,000 / 1,030 cr).';
B.explorationWo = [3300, 2800, 2800];
B._q2ExplWhy = 'Q2 write-offs and provisions Rs1,480 cr (Vijayapuram-1/-2 in Andaman; Q1 Rs250 cr): H1 Rs1,730 cr. Management: run rate Rs700-800 cr a quarter; a third Andaman well (Rs850-900 cr) may also be written off depending on new 3D seismic. FY27E Rs3,300 cr (was 2,600).';
A.capex = [9000, 7500, 7500];
A._q2CapexWhy = 'FY27 upstream capex guidance raised to Rs13,500-14,000 cr (from Rs8,600 cr; H1 Rs6,000 cr): surveys ~Rs1,200 cr, drilling ~Rs4,000 cr, capital equipment ~Rs4,500 cr, JVs ~Rs300-350 cr (call via PL). Net of surveys and written-off wells (expensed in our build): Rs9,000 cr in FY27E (was 6,500); Rs7,500 cr after (was 7,000 / 7,500).';
A.otherIncome = [2350, 1850, 2000];
A._q2OiWhy = 'Q2 other income Rs845 cr (H1 Rs1,366 cr vs Rs1,007 cr): FY27E Rs2,350 cr (was 2,150); dividends unchanged at Rs1,400 cr.';
A.interest = [1150, 1100, 1100];
A._q2IntWhy = 'Q2 finance cost Rs298 cr (Q1 Rs247 cr; rupee on the Mozambique loan): FY27E Rs1,150 cr (was 1,000), Rs1,100 cr after (was 950).';
A.nrl.throughputMmt = [3.2, 4.4, 7.5];
A.nrl._q2Why = 'NRL Q2: throughput 803 TMT (107% utilisation), GRM US$20.7/bbl incl. US$5.8 inventory gain (Q1 US$36.0); H1 GRM US$28.24 (FY27E US$22 unchanged). Expansion: completion Mar-2027, the new 6 MMTPA to run at 50-60% from Q3FY28 and 100% during FY29; existing unit shut a month in Oct-2027. Throughput FY28E 4.4 MMT (was 5.0), FY29E 7.5 (was 7.2).';
fs.writeFileSync(FILE, JSON.stringify(A, null, 1)); console.log('assumptions revised, asOf', DATE);
