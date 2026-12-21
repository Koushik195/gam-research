// CESC: write the derived valuation inputs into assumptions.json. CESC.build.js first turns the cluster, renewables,
// capex, other-income and funding builds into engine inputs; CESC.mult.js derives the multiples:
//   P/B (Kolkata, thermal and distribution): own one-year-forward P/B since Apr-2021 (house points) × the nine other Power
//     names' five-year P/B move on exact book; bull/bear = 75th/25th percentile × move; nearest 0.05x.
//   EV/EBITDA (renewables): own one-year-forward EV/EBITDA since Apr-2021 (every weekly close) × the peers' EV/EBITDA
//     move (−1.50%); nearest half-turn. No part of CESC has a listed history of its own, so each part takes CESC's own
//     median on the metric the street uses for it (P/B / regulated equity for the licensed and thermal businesses at PL
//     and HDFC Securities; EV/EBITDA for renewables at all three brokers that disclose a method).
//   P/E cross-check: own forward P/E (reported EPS) × the peers' P/E move (−5.40%).
// SOTP mechanics (NLCINDIA pattern; minorities counted once): the core = consolidated Sep-28E owners' book (already net
//   of the Noida, Crescent and Purvah minorities) less the renewables' share of that book ("RE book": money the group has
//   put into Purvah and the ReNew SPVs plus their kept profits) × P/B. The RE book is taken at Sep-27E, the same date as
//   the renewables' project debt and work in progress, so spending after the target date (zero value today) moves
//   neither side (NLCINDIA takes it at Sep-28E: a sensitivity row). Renewables (100%) = Sep-28E EBITDA × EV/EBITDA, less
//   project net debt at Sep-27E, plus projects that earn nothing in Sep-28E at cost (TORNTPOWER precedent), less Purvah's
//   minorities at Mar-26 book. The cell plant is funded by group debt and earns nothing in our numbers: zero net in book.
//   Bull/bear apply their multiples to their own Sep-28E book (scenario EPS from the last model run; payout as base).
//   Run: build → model → this script → model, until it prints "unchanged".
// Usage: node tools/authoring/CESC.val.js (also run by CESC.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CESC', 'research', 'assumptions.json');
const MFILE = path.join(__dirname, '..', '..', 'data', 'models', 'CESC.json');
const n0 = v => Math.round(v).toLocaleString('en-IN'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const short = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', NAVA: 'Nava' }[s] || s);

// Sep-28E owners' book per scenario (₹ cr): base from the model; bull/bear = base + their extra profit kept
function bookSep28(M) {
  const F = M.forecast.F, sh = F.shares, pay = M.forecast.assumptions.payout || [0, 0, 0];
  const base = (F.netWorth[1] + F.netWorth[2]) / 2, out = { base };
  for (const k of ['bull', 'bear']) {
    const e = M.forecast.scenarios[k]?.eps; if (!e) { out[k] = base; continue; }
    let d = 0; const cum = F.eps.map((b, i) => (d += (e[i] - b) * sh * (1 - pay[i] / 100)));
    out[k] = base + (cum[1] + cum[2]) / 2;
  }
  return out;
}

function syncVal() {
  const b = require('./CESC.build').build();
  if (b.changed) console.log('CESC.val: build changed engine inputs: re-run node src/model.js CESC, then this script.');
  delete require.cache[require.resolve('./CESC.mult')];
  const X = require('./CESC.mult');
  const { MULT, HPB, OWN, HPE, FAC, PB5, MV5 } = X;
  const M = JSON.parse(fs.readFileSync(MFILE, 'utf8'));
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const RE = b.RE, ext27 = RE.sep27.ext, grp27 = RE.sep27.grp, idle = RE.idleSep27, BK = bookSep28(M);
  const [pCore, pRe, pNd, pIdle, pNci] = as.valuation.parts;
  const pbWhy = `Own one-year-forward P/B since 1-Apr-2021 (${HPB.n} house points; no trough test for book; regime break flagged): median ${n2(HPB.med)}x × the nine other Power names' five-year P/B move on exact book (${PB5.rows.map(r => `${short(r.s)} ${pc2(r.move)}`).join(', ')}; median ${pc2(FAC.pb)}) = ${n2(HPB.med * (1 + FAC.pb / 100))}x → ${MULT.pb.base}x (bull ${MULT.pb.bull}x = 75th percentile ${n2(HPB.p75)}x × move; bear ${MULT.pb.bear}x = 25th ${n2(HPB.p25)}x × move).`;
  const evWhy = `Own one-year-forward EV/EBITDA since 1-Apr-2021 (${OWN.n} weekly closes; EV incl. borrowings and minorities, less cash and investments, at the latest published March balance sheet; forward Screener operating EBITDA, ReNew excluded until it sits in a balance sheet; no trough): median ${n1(OWN.med)}x × the nine other Power names' five-year EV/EBITDA move (${MV5.map(r => `${short(r.s)} ${pc2(r.mvEv)}`).join(', ')}; median ${pc2(FAC.ev)}) = ${n1(OWN.med * (1 + FAC.ev / 100))}x → ${MULT.ev.base}x (bull ${MULT.ev.bull}x, bear ${MULT.ev.bear}x).`;
  const core = k => BK[k] - grp27;
  Object.assign(pCore, { adj: Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, Math.round(MULT.pb[k] * core(k))])),
    metricLabel: `Sep-28E owners' book ₹${n0(BK.base)} cr (½ FY28E + ½ FY29E) less the renewables' share of it at Sep-27E ₹${n0(grp27)} cr = ₹${n0(core('base'))} cr × ${MULT.pb.base}x (bull ${MULT.pb.bull}x on ₹${n0(core('bull'))} cr, bear ${MULT.pb.bear}x on ₹${n0(core('bear'))} cr)`, note: pbWhy });
  Object.assign(pRe, { multiple: { ...MULT.ev }, note: evWhy });
  Object.assign(pNd, { adj: { base: -Math.round(ext27), bull: -Math.round(ext27), bear: -Math.round(ext27) },
    metricLabel: `½ Mar-27E + ½ Mar-28E project debt in Purvah and the ReNew SPVs (reBuild: ~₹${n0(as.reBuild.mar26.extNetDebt)} cr at Mar-26 + ReNew's ₹${n0(as.reBuild.renew.debt)} cr + 80% of organic spend − cash the projects earn after interest)`, note: '' });
  Object.assign(pIdle, { adj: { base: Math.round(idle), bull: Math.round(idle), bear: Math.round(idle) },
    metricLabel: `Spend to Sep-27E on ${RE.idle.join(', ')} (COD FY30 in the Sep-2026 deck)`, note: 'Funded inside the project debt and the RE book but earn nothing in Sep-28E EBITDA: added at cost (zero net present value), as TORNTPOWER adds Raigad and Anuppur.' });
  pNci.adj = { base: -Math.round(as.reBuild.mar26.nci), bull: -Math.round(as.reBuild.mar26.nci), bear: -Math.round(as.reBuild.mar26.nci) };
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values CESC (Prabhudas Lilladher, ICICI Securities and HDFC Securities: sum of the parts; the licensed and thermal businesses on book or regulated equity (PL 1.5-2.0x, HDFC 1.5-2.5x; I-Sec's DCF = 2.7x regulated equity), renewables on EV/EBITDA (8.5x, 10x, 13x)). Kolkata, thermal and distribution: ${MULT.pb.base}x Sep-28E owners' book excluding the renewables' share. Renewables (100%): Sep-28E EBITDA × ${MULT.ev.base}x, less project net debt at Sep-27E, plus projects that earn nothing in Sep-28E at cost, less Purvah minorities. ${pbWhy} ${evWhy}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...MULT.pe };
  pe.why = `Own one-year-forward P/E since Apr-2021 on reported EPS (no material one-off can be cleanly separated; no trough year): median ${n1(HPE.med)}x × the nine other Power names' five-year P/E move (${pc2(FAC.pe)}) = ${MULT.pe.base}x Sep-28E EPS (bull ${MULT.pe.bull}x / bear ${MULT.pe.bear}x = 75th/25th percentile × move).`;
  const changed = JSON.stringify(as.valuation) !== before;
  const msg = `P/B ${JSON.stringify(MULT.pb)}, EV/EBITDA ${JSON.stringify(MULT.ev)}, P/E ${JSON.stringify(MULT.pe)}; book ${n0(BK.base)} (bull ${n0(BK.bull)}, bear ${n0(BK.bear)}), RE book ${n0(grp27)}, RE debt ${n0(ext27)}, idle ${n0(idle)}`;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`CESC.val: updated. ${msg}. Re-run node src/model.js CESC, then node tools/authoring/CESC.js.`); }
  else console.log(`CESC.val: unchanged. ${msg}`);
  return { changed: changed || b.changed };
}

module.exports = { syncVal, bookSep28 };
if (require.main === module) syncVal();
