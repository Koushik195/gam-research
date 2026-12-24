// Kirloskar Oil Engines Q2FY27: revise the forecast drivers in assumptions.json (dated 5-Nov-2026, the trading day after the
// 4-Nov-2026 results). Idempotent: rebuilds the revised drivers from the stated inputs each run. The initiation's file is kept
// in the scratch folder and in research/versions/2026-09-30-initiation.json.
// Usage: node tools/authoring/KIRLOSENG.update-Q2FY27.assump.js [--mult base,bull,bear]
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'KIRLOSENG', 'research', 'assumptions.json');
const A = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const FY26 = 5647; // Screener standalone revenue from operations FY26
const BL = A.businessLines;
BL.FY27E = { pg: 3059, ind: 1617, dist: 1184, intl: 710, ooi: 50 };
BL.FY28E = { pg: 3732, ind: 1876, dist: 1385, intl: 817, ooi: 55 };
BL.FY29E = { pg: 4404, ind: 2157, dist: 1607, intl: 939, ooi: 60 };
BL._q2Why = 'Q2FY27 (4-Nov-2026 results, Motilal Oswal 5-Nov-2026 segment table): H1FY27 Powergen Rs1,512 cr (Q1 720 + Q2 792, +17% YoY in Q2), Industrial Rs749 cr (368 + 381, Q2 +2% on execution delays), Distribution & aftermarket Rs561 cr (268 + 293, Q2 +29%), International Rs363 cr (106 + 257, Q2 +50%), other operating income Rs26 cr. H2 assumed vs H2FY26: Powergen +18% (the HyperNext data-centre order is delayed at the customer\'s end and is no longer in FY27E: its billing moves to FY28E, hence +22% in FY28E), Industrial +14% (price increases and execution normalise), Distribution +20%, International +15%. FY28-29E growth: Powergen +22% / +18%, Industrial +16% / +15%, Distribution +17% / +16%, International +15% / +15%.';
const sum = y => Object.entries(BL[y]).filter(([k]) => !k.startsWith('_')).reduce((s, [, v]) => s + v, 0);
const rev = ['FY27E', 'FY28E', 'FY29E'].map(sum);
A.revenueGrowth = rev.map((r, i) => Math.round(((r / (i ? rev[i - 1] : FY26)) - 1) * 100000) / 1000);
A._q2RevenueWhy = `Sum of the business lines: FY27E Rs${rev[0].toLocaleString('en-IN')} cr (was Rs6,732 cr), FY28E Rs${rev[1].toLocaleString('en-IN')} cr (was Rs7,943 cr), FY29E Rs${rev[2].toLocaleString('en-IN')} cr (was Rs9,263 cr). H1FY27 revenue from operations Rs3,210 cr (+18%). The HyperNext delay takes ~Rs190 cr out of FY27E; exports and aftermarket add back part of it.`;
A.ebitdaMargin = [11.9, 12.8, 13.3];
A._q2MarginWhy = 'H1FY27 EBITDA margin 11.1% (Q1 11.2%, Q2 11.0%; 13.8% in H1FY26): gross margin -150 bp YoY on crude, copper, aluminium and pig-iron inflation with price increases lagging on large OEM contracts, plus employee cost +28% and other expenses +27% (marketing, crude-linked indirects). Management sees Q2 as a possible bottom with operating leverage from H2FY27/FY28, but gave no number. We assume H2FY27 12.6% (FY27E 11.9%, was 12.6%) and cut FY28-29E by 50-60 bp to 12.8% / 13.3% (Motilal Oswal cut its margins by 100-130 bp on 5-Nov-2026 to 12.0% / 13.5% / 14.0%).';
A.capex = [650, 850, 400];
A._q2CapexWhy = 'Management reaffirmed FY27 capex of ~Rs600-700 cr (Q2FY27 call); the Rs2,100 cr programme is on track, first line in FY28 and the Rs1,400 cr HHP plant from FY28-29. Same Rs1,900 cr over FY27-29E, re-phased: Rs650 / 850 / 400 cr (was Rs800 / 750 / 350 cr).';
const K = A.sotpParts.kfd; K.revGrowth = [12, 10, 10];
K._q2Why = 'KFD Q2FY27 revenue ~Rs331 cr (+28%; domestic +24%, exports +32%), H1 ~Rs632 cr (~+15%): FY27E growth raised to 12% (was 8%); FY28-29E and margins unchanged.';
const R = A.sotpParts.arka; R.pat = [25, 60, 85];
R._q2Why = 'Arka H1FY27 PAT Rs11.5 cr (Q2 PBT Rs6.1 cr); management calls FY27 a "year of investment" running to Dec-2026 with better ROA from Q1FY28: FY27E PAT cut to Rs25 cr (was Rs35 cr); FY28-29E unchanged.';
const m = process.argv.indexOf('--mult');
if (m > 0) {
  const [base, bull, bear] = process.argv[m + 1].split(',').map(Number);
  const p = A.valuation.blend.methods.find(x => x.role === 'primary');
  p.multiple = { base, bull, bear };
  p._q2Why = 'Same SOTP and part multiples as the initiation (standalone 17.5x / bull 30.5x / bear 12x Sep-28E EPS; KFD 31x / 35x / 12x Sep-27E earnings; Arka 0.8x / 1.3x / 0.45x Sep-28E book), re-derived as an implied multiple of the revised standalone Sep-28E EPS with the revised KFD and Arka earnings (scratch computation; KIRLOSENG.ctx2.js formulas). Nothing in the quarter changes the evidence for the multiples.';
}
A.asOf = '2026-11-05';
fs.writeFileSync(FILE, JSON.stringify(A, null, 1));
console.log('revenue', rev, 'growth', A.revenueGrowth, 'mult', JSON.stringify(A.valuation.blend.methods[0].multiple));
