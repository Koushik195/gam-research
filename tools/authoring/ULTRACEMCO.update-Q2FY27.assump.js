// UltraTech Q2FY27 results update: revises assumptions.json drivers (asOf 21-Oct-2026). Idempotent.
// Old file (the 30-Sep-2026 initiation's) is kept in the scratch folder. Run, then node src/model.js ULTRACEMCO.
// Payout: FY27E keeps the fixed Rs7,072.3 cr FY26 dividend paid in Aug-2026, re-expressed on the new FY27E PAT
// (pass --pat <FY27E PAT> after a first build to re-solve it).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ULTRACEMCO', 'research', 'assumptions.json');
const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const r4 = v => Math.round(v * 1e4) / 1e4;
as.asOf = '2026-10-21';
const cb = as.cementBuild, seg = as.segments[0];
cb.volume = [172.5, 188.0, 203.0];
cb.nsr = [6095, 6245, 6370];
cb.ebitdaPerTonne = [1150, 1250, 1300];
cb._q2Why = 'Q2FY27 update (21-Oct-2026). Volume: H1FY27 79.53 MT (Q1 41.31, Q2 38.22, +12.9% YoY; domestic grey +13.8%); 4.6 MTPA commissioned in Sep-2026 (204.7 MTPA India) and 242.9 MTPA by FY28 (Q2 presentation). H2 +11% on H2FY26 (83.6 MT) gives FY27E 172.5 MT (+11.8%, was 171.2); FY28E +9% and FY29E +8% unchanged in rate. Revenue per tonne: H1 Rs6,028 (Q2 Rs6,095 vs Rs5,792 a year ago: RMC revenue +29%, Ultravolt cables from Sep-2026, grey realisation +2%); spot prices ~5% above the Q2 average (CFO, 19-Oct-2026 call), so H2 Rs6,150 and FY27E Rs6,095 (was Rs5,880); FY28E/FY29E +2.5%/+2% (cables ramp to maturity in FY28). EBITDA per tonne: Q2 Rs973 on Screener basis (our path ~Rs1,080; fuel Rs1,030/t, +12% QoQ, packing +30% YoY); H1 Rs1,098. H2 Rs1,200 (H2FY26 Rs1,138): +5% price exit vs fuel at ~Rs2.2/\'000 kcal (from Rs2.09) and operating leverage; management intends YoY higher EBITDA/t in H2. FY27E stays Rs1,150; FY28-29E unchanged (Rs1,250/1,300).';
const rev = cb.volume.map((v, i) => v * cb.nsr[i] / 10), eb = cb.volume.map((v, i) => v * cb.ebitdaPerTonne[i] / 10);
seg.growth = rev.map((r, i) => r4((r / (i ? rev[i - 1] : seg.base) - 1) * 100));
seg.marginPct = eb.map((e, i) => r4(e / rev[i] * 100));
cb.revenue = rev.map(Math.round); cb.ebitda = eb.map(Math.round);
as.interest = [2100, 2000, 1850];
as._q2InterestWhy = 'Q2FY27 update: finance cost Rs552 cr in Q2 (+22% QoQ) after ~Rs5,000 cr of 7.25% NCDs (CFO, 19-Oct-2026 call); net debt Rs10,085 cr at Sep-26 (1.26x EBITDA, below 1x by Mar-27 per CFO). FY27E Rs2,100 cr (H1 Rs1,005 cr + ~Rs550 cr a quarter), FY28E Rs2,000 cr, FY29E Rs1,850 cr (was 1,950 / 1,900 / 1,750).';
as.otherIncome = [430, 450, 500];
as._q2OtherIncomeWhy = 'Q2FY27 update: other income Rs118 cr + Rs105 cr in H1 (Screener); FY27E Rs430 cr (was 450).';
const i = process.argv.indexOf('--pat');
if (i > 0) { const pat = +process.argv[i + 1]; as.payout[0] = Math.round(7072.3 / pat * 1e4) / 100; }
as._q2PayoutWhy = 'Q2FY27 update: FY27E payout re-solved so FY27E dividends stay the Rs7,072.3 cr FY26 dividend paid in Aug-2026 on the new FY27E PAT.';
fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
console.log(`ULTRACEMCO assumptions Q2FY27: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}, payout ${as.payout.join(' / ')}`);
