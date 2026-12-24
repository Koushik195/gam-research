// Bajaj Auto Q2FY27 results update: revise the forecast drivers in assumptions.json (idempotent; sets absolute
// values). The initiation's file is kept in the update scratch folder and in versions/2026-09-30-initiation.json.
// Usage: node tools/authoring/BAJAJ-AUTO.update-Q2FY27.assump.js && node src/model.js BAJAJ-AUTO
//        && node tools/authoring/BAJAJ-AUTO.sotp.js && node src/model.js BAJAJ-AUTO
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'BAJAJ-AUTO', 'research', 'assumptions.json');
const A = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const seg = k => A.segments.find(s => s.key === k);
A.asOf = '2026-10-28';

const sa = seg('sa');
sa.growth = [28.29, 11.55, 9.38];
sa.marginPct = [20.7, 20.7, 20.7];
sa._q2Why = 'Q2FY27 (27-Oct-2026): standalone revenue Rs20,003 cr (+34% YoY), EBITDA margin 20.9%; H1 revenue Rs37,247 cr (+35%). FY27E revenue goes to Rs75,350 cr (+28.3%; was Rs72,781 cr, +23.9%), from the volume x realisation build in businessLines: H1 actual implies domestic revenue per unit ~12% above FY26 (EVs ~34% of domestic revenue, price rises, premium mix), so H2 needs only ~+16% revenue growth on H2FY26 (exports at the ~7.5 lakh-a-quarter run-rate management expects to sustain, domestic volumes ~+5% after +4% in Q2 as Bajaj priced 100cc ahead of rivals, a weaker export rupee). FY28-29E growth 11.55% / 9.38% (were 11.45% / 9.55%) from the same build. Margin FY27E 20.7% (was 20.6%): H1 20.8% despite ~8% of revenue in cumulative input inflation; H2 ~20.6% as October pricing recovers only about a third of the inflation and the rupee is less helpful (October realisation below Q2), while the 18% EV PLI rate supports. FY28-29E unchanged at 20.7%.';
const BL = A.businessLines;
BL.rsPerExportUsd = [95.0, 96.5, 98.0];
BL.expUsdRealGrowthPct = [2.2, 1.5, 1.5];
BL.domRealGrowthPct = [12.4, 3.5, 3];
BL.units = {"dom2w":[2475000,2648250,2807146],"dom3w":[568000,607760,644226],"exp2w":[2612550,2873805,3103709],"exp3w":[398151,437966,473003]};
BL.otherOpRevCr = [3500, 3700, 3500];
BL._q2Why = 'Q2FY27: realised USD/INR 95.5 (Q1 94.4) and October lower, so FY27E Rs95.0 per export dollar (was 97.2), FY28-29E 96.5 / 98.0 (were 98.2 / 99.2). Units: H1 actual (domestic 2W ~13.1 lakh, domestic 3W ~2.8 lakh, export 2W 13.13 lakh, export 3W 1.98 lakh) plus H2 exports at ~7.5 lakh a quarter and domestic +5% on H2FY26; FY28-29E keep the initiation growth rates. Export dollar realisation +2.2% (was +1%; Q2 ~US\ m on 7.8 lakh units); domestic realisation +12.4% (was +5%: H1 FY27 domestic revenue per unit ~Rs1.42 lakh vs Rs1.24 lakh in FY26, EV and premium mix plus price rises); other operating revenue Rs3,500 / 3,700 cr in FY27-28E (was 3,150 / 3,400): the EV PLI rate rose to 18% from 15% during H1 and is expected to stay there in H2; the scheme ends 31-Mar-2028.';

const bacl = seg('bacl');
bacl.growth = [50, 30, 24];
bacl._q2Why = 'Q2FY27: BACL total income ~Rs1,200 cr (Q1 Rs1,109 cr), PAT Rs243 cr (+85%), AUM ~Rs21,000 cr (Jun-26 ~Rs20,000 cr: +5% QoQ), CRAR ~19.5%, ROE 26%. Loan growth has slowed from the +70% YoY pace, so FY27E income +50% (was +55%); margins unchanged (Q2 PBT ~27% of income).';

const ktm = seg('ktm');
ktm.marginPct = [7, 9, 10.5];
ktm._q2Why = 'Q2FY27 consolidated (KTM\'s Apr-Jun 2026 quarter, one-quarter lag): consolidated profit for owners Rs3,436 cr vs standalone Rs3,354 cr, so with BACL at Rs243 cr KTM, other subsidiaries and eliminations lost ~Rs160 cr (Q1: +Rs16 cr). Bajaj Mobility H1 2026 revenue EUR701 m (+65%) and EBITDA EUR38 m (5.4%). Revenue path kept (calendar-2026 ~EUR1.35-1.40 bn); EBITDA margin cut to 7% / 9% / 10.5% (was 9% / 10% / 11%): the turnaround is real but slower than we modelled.';

fs.writeFileSync(FILE, JSON.stringify(A, null, 1));
console.log('BAJAJ-AUTO assumptions revised for Q2FY27 (asOf 2026-10-28)');
