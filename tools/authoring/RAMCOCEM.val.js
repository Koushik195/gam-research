// Ramco Cements: write derived inputs into assumptions.json.
// (1) Drivers: segment growth and margin from the business-line build (cement volume × cement revenue per tonne +
//     construction-chemicals volume × revenue per tonne, × (1 + other operating revenue %); total volume × EBITDA per
//     tonne). If they change, the model must be rebuilt before the multiples step (RAMCOCEM.ctx.js checks the build).
// (2) Multiples: RAMCOCEM.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021,
//     trough years out under the §4 rule on EBITDA, × the cement EV/EBITDA move vs five-year medians, set fixed in
//     ULTRACEMCO.ctx.js, Ramco itself excluded and UltraTech included; bull = the larger of base and the own median;
//     bear = 25th percentile × move; nearest half-turn), the P/E cross-check multiple (EPS before exceptional items) and
//     the listed group stakes at market less 20%. These do not change EPS or EBITDA, so one pass converges.
// Usage: node tools/authoring/RAMCOCEM.val.js (also run by RAMCOCEM.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'RAMCOCEM', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;

function buildOf(cb) {
  return cb.cementVol.map((c, i) => {
    const cement = c * cb.cementNsr[i] / 10, cc = cb.ccVol[i] * cb.ccRpt[i] / 10, net = cement + cc, vol = c + cb.ccVol[i];
    return { cement, cc, net, rev: net * (1 + cb.otherPct[i] / 100), vol, ebitda: vol * cb.ebitdaPerTonne[i] / 10 };
  });
}

function syncDrivers() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const seg = as.segments[0], cb = as.cementBuild, before = JSON.stringify(seg);
  const b = buildOf(cb);
  seg.growth = b.map((r, i) => r4((r.rev / (i ? b[i - 1].rev : seg.base) - 1) * 100));
  seg.marginPct = b.map(r => r4(r.ebitda / r.rev * 100));
  cb.revenue = b.map(r => Math.round(r.rev)); cb.ebitda = b.map(r => Math.round(r.ebitda)); cb.volume = b.map(r => Math.round(r.vol * 1000) / 1000);
  const changed = JSON.stringify(seg) !== before;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`RAMCOCEM.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js RAMCOCEM, then this script again.'); return { changed: true }; }
  delete require.cache[require.resolve('./RAMCOCEM.ctx')];
  const X = require('./RAMCOCEM.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n0, n1, USED, shortName, evMove, peTroughFy, evTroughFy, pc1, STK } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : 'no trough year under the rule: FY23-FY25 EBITDA fell at most 24% below the prior peak';
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV = market value + borrowings incl. leases − cash − investments at book; forward consolidated EBITDA; ${tr}): median ${n1(OWN.med)}x, × the cement move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Ramco itself, Ambuja, ACC, Orient and India Cements excluded, UltraTech included) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const st = P.find(p => /Listed group stakes/.test(p.name));
  st.adj = { ...STK.adj };
  st.metricLabel = `Ramco Systems 59.86 lakh shares × ₹${STK.px.RAMCOSYS} + Ramco Industries 0.91 lakh × ₹${STK.px.RAMCOIND} + Rajapalayam Mills 0.42 lakh × ₹${STK.px.RAJPALAYAM} = ₹${n0(STK.mv)} cr at the 30-Sep-2026 close; less 20% (bull 0%, bear 30%), minus Mar-26 equity-accounted book ₹${n0(STK.book)} cr already inside net debt`;
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian cement (EV/EBITDA on FY28E). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E, plus the listed group stakes at market less 20% net of book. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on reported EPS (the house function's basis; ${peTroughFy.length ? peTroughFy.join(', ') + ' left out as trough years' : 'no trough year'}): median ${n1(PEOWN.med)}x, × the cement P/E move vs five-year medians (${pc1(SENSMV.pe)}; Nuvoco left out, losses in the window): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move. On EPS before exceptional items the rule as written gives ${n1(X.PEX.med)}x (FY26-FY27E EPS of ₹11-12 passes the trough test because the three years before were troughs too), which measures depressed EPS, not value: shown, not used.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`RAMCOCEM.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, stakes ${JSON.stringify(STK.adj)}. Re-run node src/model.js RAMCOCEM, then node tools/authoring/RAMCOCEM.js.`); }
  else console.log(`RAMCOCEM.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, stakes ${JSON.stringify(STK.adj)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers, buildOf };
if (require.main === module) syncVal();
