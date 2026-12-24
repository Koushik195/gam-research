// Shree Cement Q2FY27 update: revise forecast drivers in assumptions.json (asOf 26-Oct-2026) and add the 26-Oct-2026
// daily close (Screener daily series) to the weekly price series in screener.json so the model prices on the update date.
// The initiation's assumptions are kept in the scratch copy and in research/versions/2026-09-30-initiation.json.
// Usage: node tools/authoring/SHREECEM.update-Q2FY27.assump.js && node src/model.js SHREECEM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'SHREECEM', 'research', 'assumptions.json');
const SCR = path.join(ROOT, 'data', 'raw', 'SHREECEM', 'screener.json');
const DATE = '2026-10-26', CLOSE = 23540;

const s = JSON.parse(fs.readFileSync(SCR, 'utf8'));
const P = s.charts.price.Price;
if (!P.some(([d]) => d === DATE)) { P.push([DATE, CLOSE]); P.sort((a, b) => a[0].localeCompare(b[0])); fs.writeFileSync(SCR, JSON.stringify(s)); }

const A = JSON.parse(fs.readFileSync(FILE, 'utf8'));
A.asOf = DATE;
const cb = A.cementBuild;
cb.volume = [45.5, 49.8, 53.4];
cb._q2Why = 'Q2FY27 update (26-Oct-2026). Volume: H1FY27 consolidated 21.97 MT (Q1 11.45, Q2 10.52, +14% YoY); India 19.80 MT. Management guides India 40-41 MT for FY27 (Q2 call, 23-Oct-2026) and UAE ~2.1 MT in H1 with a similar H2 plus ~30% utilisation of the new 3 MTPA mill ("4 to 5 million tons"). FY27E 45.5 MT (was 45.8): India 41.0 MT (top of guidance), UAE 4.5 MT (was 4.8). FY28E 49.8 MT (was 50.3): India +8%, UAE 5.5 MT. FY29E 53.4 MT (was 53.9): India +7%, UAE 6.0 MT.';
cb.nsr = [4970, 5070, 5170];
cb._nsrQ2Why = 'Revenue per tonne is running well above our path: H1FY27 consolidated revenue Rs12,130 cr on 21.97 MT is Rs5,521/t all-in (+5.5% on H1FY26\'s Rs5,233), though India realisation was only +1% YoY at Rs4,870 (Q2): RMC revenue +182% YoY and other operating revenue add to the reported line. H2 is seasonally lower per tonne (H2FY26 Rs4,701); we take H2FY27 +3% on H2FY26 (October prices above September, premium share 29%), giving FY27E revenue ~Rs23,500 cr and a cement revenue per tonne of Rs4,970 (was 4,800) with power sales held at Rs900 cr (no longer disclosed); +2% a year thereafter.';
cb.ebitdaPerTonne = [1040, 1120, 1160];
cb._eptQ2Why = 'Consolidated EBITDA per tonne Rs966 in Q2FY27 (Q1 Rs1,111; Q2FY26 Rs1,055) on fuel at Rs2.09 per 000 kcal (Q1 1.95, Q2FY26 1.66); management guides Rs2.15-2.20 for Q3 and says Q3 cost "should not be very different" from Q2, with better prices. H1 Rs1,041/t; H2 ~Rs1,040/t (H2FY26 Rs1,005) gives FY27E Rs1,040 (was 1,060). FY28E Rs1,120 (was 1,150) and FY29E Rs1,160 (was 1,175): fuel stays above our initiation path (petcoke share cut to 11%, imported coal 75%) and trade share is 61%, offset in part by premium (29%, target 40%), AFR (5%) and lower freight. MOFSL now has Rs1,018 / 1,074 (FY27/28E, standalone).';
A._capexQ2Why = 'Capex Rs895 cr in H1FY27 and Rs700-800 cr guided for H2 (Q2 call): FY27E Rs1,650 cr (was 1,800). FY28-29E unchanged (Meghalaya, growth towards 80 MTPA "in the short term").';
A.capex = [1650, 3000, 3500];
A.taxRate = [31.5, 30, 30];
A._taxQ2Why = 'Tax 32% in Q2FY27 and 31% in H1; management guides 31-32% for FY27 and says the company stays in the old tax regime ("around 30%"). 31.5% / 30% / 30% (was 29 / 28 / 28).';
A._q2Note = 'Valuation method and multiple unchanged (15x Sep-28E EV/EBITDA, bull 20x, bear 13x; P/E and DCF cross-checks): the quarter changes the earnings path, not the evidence for the multiple. Treasury yield, other income, depreciation, interest and payout unchanged (net cash Rs8,168 cr at Sep-26 per management vs Rs8,891 cr at Mar-26 on our basis).';
fs.writeFileSync(FILE, JSON.stringify(A, null, 1));
require('./SHREECEM.val').syncDrivers();
