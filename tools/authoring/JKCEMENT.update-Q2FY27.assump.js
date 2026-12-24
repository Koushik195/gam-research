// JK Cement Q2FY27 results update: revises assumptions.json drivers (asOf 28-Oct-2026). Idempotent.
// The initiation's file (30-Sep-2026) is kept in the scratch folder. Run, then node src/model.js JKCEMENT.
// Syncs the business-line build into the segment drivers the same way JKCEMENT.val.js does (that script is not run:
// it belongs to the initiation build).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JKCEMENT', 'research', 'assumptions.json');
const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const r4 = v => Math.round(v * 1e4) / 1e4;
as.asOf = '2026-10-28';
const cb = as.cementBuild, seg = as.segments[0];
cb.greyVol = [23.7, 26.2, 29.2];
cb.greyNsr = [5040, 5115, 5220];
cb.whiteVol = [2.51, 2.72, 2.94];
cb.whiteRpt = [15280, 15700, 16100];
cb.otherPct = [3.8, 3.8, 3.8];
cb.ebitdaPerTonne = [960, 1060, 1120];
cb._q2Why = 'Q2FY27 update (28-Oct-2026; results 24-Oct, call 27-Oct-2026). Grey volume: H1FY27 11.42 MT (Q1 6.00, Q2 5.42, +22% YoY; Q2 presentation); clinker utilisation 95% in Q2 caps H2. Guidance "23 million tons plus", "closer to 24" barring Diwali, Delhi construction bans and drought (DMD & CFO, 27-Oct call): H2 +6.8% on H2FY26 (11.52 MT) gives FY27E 23.7 MT (was 23.3); FY28E +2.5 MT and FY29E +3.0 MT unchanged in size (Jaisalmer and Bikaner in H1FY28, Bhatinda by Sep-2027). Grey realisation: Q2 Rs4,969/t, H1 Rs4,967 (initiation FY27E Rs4,960); prices up ~Rs20/bag from mid-September (call): H2 Rs5,120 keeps about half of it, FY27E Rs5,040; FY28E +1.5%, FY29E +2% as before. White: H1 1.17 MT (+5%; UAE exports outside the GCC blocked), H2 +4% -> FY27E 2.51 MT (was 2.58); revenue per tonne H1 Rs15,256 (Q2 Rs15,500 incl. paints Rs116 cr) vs Rs14,150 assumed; no further white price rise expected (call): FY27E Rs15,280, FY28E Rs15,700 (paints +Rs150 cr), FY29E Rs16,100. Other operating revenue (incentives ~Rs45-50 cr a quarter, scrap, services) 3.5% of net sales in Q1 and 4.8% in Q2 (H1 4.1%): 3.8% a year (was 2.4%). EBITDA per tonne (Screener basis): Q2 Rs848 (our path ~Rs830), H1 Rs917; fuel to rise Rs80-90/t in Q3 and again in Q4 (Rs1.71/000 kcal to ~Rs2), against the ~Rs20/bag price rise if it holds and H2 operating leverage: H2 ~Rs1,000, FY27E Rs960 (was 1,000). FY28E Rs1,060 (was 1,080) on the higher fuel base; FY29E Rs1,120 (was 1,130): the Mahan coal block now targets H1FY29 (was end-FY28).';
const b = cb.greyVol.map((g, i) => {
  const net = g * cb.greyNsr[i] / 10 + cb.whiteVol[i] * cb.whiteRpt[i] / 10, vol = g + cb.whiteVol[i];
  return { rev: net * (1 + cb.otherPct[i] / 100), vol, ebitda: vol * cb.ebitdaPerTonne[i] / 10 };
});
seg.growth = b.map((r, i) => r4((r.rev / (i ? b[i - 1].rev : seg.base) - 1) * 100));
seg.marginPct = b.map(r => r4(r.ebitda / r.rev * 100));
cb.revenue = b.map(r => Math.round(r.rev)); cb.ebitda = b.map(r => Math.round(r.ebitda)); cb.volume = b.map(r => Math.round(r.vol * 100) / 100);
as.interest = [490, 530, 510];
as._q2InterestWhy = 'Q2FY27 update: finance cost Rs120 cr in Q2 (Rs234 cr in H1); gross debt Rs6,255 cr at Sep-26 (Rs5,136 cr at Mar-26), net debt Rs4,571 cr (1.95x EBITDA), peaking near Rs6,000 cr and 2.25-2.35x at end-FY27 (DMD & CFO, 27-Oct call). FY27E Rs490 cr, FY28E Rs530 cr, FY29E Rs510 cr (was 470 / 500 / 490).';
as.otherIncome = [150, 150, 150];
as._q2OtherIncomeWhy = 'Q2FY27 update: other income Rs39 cr + Rs38 cr in H1 (Screener); FY27E Rs150 cr (was 160).';
as.capex = [3500, 2500, 2500];
as._q2CapexWhy = 'Q2FY27 update: FY27 Rs3,500 cr kept; "every year it will be in the vicinity of INR2,500 crores" for the brownfield leg to 50 MTPA (call), so FY29E Rs2,500 cr (was 3,000). Paints plant (Rs130 cr) inside the Rs600 cr paints limit.';
as.taxRate = [33, 32, 32];
as._q2TaxWhy = 'Q2FY27 update: tax 34% in Q2 and ~33% in H1 (Screener); FY27E 33% (was 32%).';
fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
console.log(`JKCEMENT assumptions Q2FY27: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}, volume ${cb.volume.join(' / ')}`);
