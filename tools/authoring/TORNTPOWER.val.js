// Torrent Power: write the derived valuation inputs into assumptions.json. TORNTPOWER.mult.js derives the EV/EBITDA
// multiple (own one-year-forward EV/EBITDA median since 1-Apr-2021, every weekly close, × the nine other Power names'
// five-year EV/EBITDA move, 0.00%; bull/bear = 75th/25th percentile × move; nearest half-turn) and the P/E cross-check
// multiple. Every operating part of the SOTP gets the same multiple: none of Torrent's businesses has a listed history
// of its own, so each uses the company's own median on the SOTP's metric (PLAYBOOK §7c, brief). Raigad pumped storage
// and Anuppur are added at cumulative cost to Sep-27E (they earn nothing inside the Sep-28E EBITDA). Multiples and
// adjustments do not change EBITDA or EPS, so one pass converges; the next `node src/model.js TORNTPOWER` carries them in.
// Usage: node tools/authoring/TORNTPOWER.val.js (also run by TORNTPOWER.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TORNTPOWER', 'research', 'assumptions.json');

const cwipAt = (cb) => { // cumulative spend on Raigad PSP and Anuppur at Sep-27E = Mar-26 + FY27E + ½ FY28E
  const psp = cb.pspCumMar26 + cb.psp[0] + cb.psp[1] / 2, anu = cb.anuppurCumMar26 + cb.anuppur[0] + cb.anuppur[1] / 2;
  return { psp, anu, total: Math.round(psp + anu) };
};

function syncVal() {
  delete require.cache[require.resolve('./TORNTPOWER.mult')];
  const X = require('./TORNTPOWER.mult');
  const { MULT, OWN, FAC, PEMULT, PEOWN, MV5, evRows } = X;
  const n1 = v => (Math.round(v * 10) / 10).toFixed(1), n0 = v => Math.round(v).toLocaleString('en-IN');
  const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const peers = MV5.map(r => `${r.s} ${pc1(r.mvEv)}`).join(', ');
  const why = `Own one-year-forward EV/EBITDA since 1-Apr-2021 (no trough or turnaround inside the window; EV = market value + borrowings + minorities − cash − investments at the latest published March balance sheet; forward operating EBITDA before other income, Nabha excluded until it sits in a published balance sheet): median ${n1(OWN.med)}x on ${OWN.n} weekly closes (25th ${n1(OWN.p25)}x, 75th ${n1(OWN.p75)}x), × the nine other Power names' five-year EV/EBITDA move (${peers}; median ${pc1(FAC.ev)}) = ${n1(OWN.med * (1 + FAC.ev / 100))}x → ${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x).`;
  for (const p of P.filter(q => q.seg || q.unalloc)) { p.multiple = { ...MULT }; p.note = p.unalloc ? 'Same multiple as the segments: this line turns segment PBDIT (which includes other income) into operating EBITDA before other income, the basis of the multiple.' : `No listed history of its own: Torrent's own forward EV/EBITDA × the sector factor (house rule). ${why}`; }
  const cw = cwipAt(as.capexBuild);
  const cp = P.find(p => /pumped storage/.test(p.name));
  cp.adj = { base: cw.total, bull: cw.total, bear: cw.total };
  cp.metricLabel = `Cumulative spend at Sep-27E (Mar-26 + FY27E + ½ FY28E): Raigad ₹${n0(cw.psp)} cr, Anuppur ₹${n0(cw.anu)} cr (capexBuild)`;
  cp.note = 'Both are funded inside our net debt but earn nothing in the Sep-28E EBITDA (Raigad SCOD Oct-2028, brokers assume FY30; Anuppur units at 66-72 months from the PPA). We add the money spent at cost (zero net present value), not the option value the street adds (Elara ₹78/share for PSP; Geojit a ₹21,837 cr DCF for Anuppur).';
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Torrent Power (sum of the parts at Motilal Oswal, Elara, Geojit and JM; Jefferies uses one 15x EV/EBITDA). Each reported segment's Sep-28E PBDIT × ${MULT.base}x, less the unallocated line, less net debt at Sep-27E and minorities, plus Raigad and Anuppur at cost. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since 1-Apr-2021 on EPS to owners before the one-time ₹637 cr FY25 deferred-tax reversal: median ${n1(PEOWN.med)}x, × the nine peers' five-year P/E move (${pc1(FAC.pe)}): ${PEMULT.base}x Sep-28E EPS (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x).`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`TORNTPOWER.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, PSP+Anuppur ₹${cw.total} cr. Re-run node src/model.js TORNTPOWER, then node tools/authoring/TORNTPOWER.js.`); }
  else console.log(`TORNTPOWER.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)} (${evRows.length} closes)`);
  return { changed };
}

module.exports = { syncVal, cwipAt };
if (require.main === module) syncVal();
