// CYIENT: the street's method (a SOTP: DET services on P/E + the listed Cyient DLM stake; 7 of the 8 brokers that disclose a
// method) on the house rule, carried into the engine as a P/E multiple of consolidated Sep-28E EPS (HEROMOTOCO / BAJAJ-AUTO
// pattern), per scenario. Also syncs the other-income parts and the tax-plus-minorities rate from CYIENT.build.js.
//   Services = consolidated EPS - Cyient's 52.12% share of Cyient DLM's profit - the attributable semiconductor result
//              (taxBuild), x own median forward P/E since Apr-2021 x the IT sector's five-year factor (-31.30%), half-turn.
//   Cyient DLM = 52.11% x 7.934 cr shares x Rs914.1 (30-Sep-2026 close) less 20% (PLAYBOOK §7c listed-stake rule).
//   Semiconductors = minus the present value of attributable losses from the target date to breakeven (§7c start-up
//              losses; no multiple on losses, no value for later profits). Funding-round marks are sensitivity rows.
// Usage: node tools/authoring/CYIENT.val.js   (also run by CYIENT.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CYIENT', 'research', 'assumptions.json');
const MFILE = path.join(__dirname, '..', '..', 'data', 'models', 'CYIENT.json');
const DLM = { stake: 0.5211, shares: 7.934, px: 914.1, haircut: 0.2 }, SH = 10.4726, KE = 12.5;

function sotpOf(X, as, M, kase = 'base', svcMult) {
  const T = as.taxBuild, F = M.forecast.F, sc = kase === 'base' ? F.eps : M.forecast.scenarios[kase].eps;
  const sep = a => (a[1] + a[2]) / 2;
  const dlmEps = [0, 1, 2].map(i => T.dlmPbt[i] * (1 - T.dlmEtr / 100) * (1 - T.dlmMinorityPct / 100) / SH);
  const semisEps = [0, 1, 2].map(i => (T.semisPbt[i] + T.semisMi[i]) / SH);
  const cons = sep(sc), svcEps = cons - sep(dlmEps) - sep(semisEps), mult = svcMult ?? X.MULT.svc[kase];
  const svc = mult * svcEps, dlmCr = DLM.stake * DLM.shares * DLM.px * (1 - DLM.haircut), dlm = dlmCr / SH;
  const semisPv = (0.5 * semisEps[1] * SH / Math.pow(1 + KE / 100, 0.33) + semisEps[2] * SH / Math.pow(1 + KE / 100, 1)) ;
  const semis = Math.min(semisPv, 0) / SH; // losses only; profits after breakeven are not valued
  const total = svc + dlm + semis;
  return { kase, cons, dlmEps, semisEps, svcEps, mult, svc, dlmCr, dlm, semisCr: Math.min(semisPv, 0), semis, total, composite: total / cons };
}

function syncMultiples() {
  const B = require('./CYIENT.build');
  const s = B.sync();
  for (const key of Object.keys(require.cache)) if (/CYIENT\.mult/.test(key)) delete require.cache[key];
  const X = require('./CYIENT.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MFILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`;
  const R = Object.fromEntries(['base', 'bull', 'bear'].map(c => [c, sotpOf(X, as, M, c)]));
  pe.multiple = Object.fromEntries(Object.entries(R).map(([c, r]) => [c, Math.round(r.composite * 100) / 100]));
  ev.multiple = { ...X.MULT.ev };
  const b = R.base, S = X.SENS;
  pe.why = `How the street values Cyient: a sum of the parts (7 of the 8 brokers that disclose a method, Jul-Aug 2026): DET services on 9-12x FY28E P/E (Choice 10x, Nuvama and Antique 11x, PL and Emkay 12x, MOSL 9x) plus the Cyient DLM stake at market value less 15-30%; only Choice, Arihant and Nuvama value the semiconductor unit. Ours, on the house rule (PLAYBOOK §4/§7c; Cyient is outside the IT set): (1) services: own median one-year-forward P/E since Apr-2021 ${f(X.HB.med)}x on EPS before exceptional items (${X.HB.n} points; ${f(X.HR.med)}x reported; no trough years) x the nine IT peers' five-year move (${X.REF.f5.pe.toFixed(2)}%) = ${f(X.HB.med * X.K5)}x, rounded to ${b.mult}x, on Sep-28E services EPS Rs${f(b.svcEps)} (consolidated Rs${f(b.cons)} less Rs${f((b.dlmEps[1] + b.dlmEps[2]) / 2)} of Cyient DLM profit and plus Rs${f(-(b.semisEps[1] + b.semisEps[2]) / 2)} of semiconductor losses) = Rs${Math.round(b.svc)}; (2) Cyient DLM: 52.11% x Rs914.1 x 7.934 cr shares less 20% = Rs${Math.round(b.dlmCr).toLocaleString('en-IN')} cr = Rs${Math.round(b.dlm)}/share; (3) semiconductors: minus the present value of losses to breakeven (Rs${Math.round(-b.semisCr)} cr) = Rs${f(b.semis)}/share. Total Rs${Math.round(b.total)} = ${b.composite.toFixed(2)}x consolidated Sep-28E EPS. Bull/bear: services at the 75th/25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the factor = ${R.bull.mult}x / ${R.bear.mult}x on scenario EPS, the same DLM and semiconductor values. FLAG (1-Dec decision): two regime breaks, shown as rows: ex-DLM services multiple since the Jul-2023 DLM listing ${f(X.HSVC.med)}x x its factor ${p(X.FDLM.pe)} = ${S[2].m}x; post-reset window from Feb-2025 ${f(X.HBRK.med)}x x ${p(X.FBRK.pe)} = ${S[3].m}x. Other rows: last six months ${S[4].m}x; ER&D factor (${p(X.FERD.pe)}) ${S[5].m}x. Set by CYIENT.val.js.`;
  ev.why = `Cross-check; counts net debt. ${X.MULT.ev.base}x = Cyient's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since Apr-2021 (EV at each house point on that year's shares and the latest March net debt incl. leases; next full year's EBITDA, 100% of DLM, no minority deduction, the same on both sides) x (1 - ${Math.abs(X.REF.f5.ev).toFixed(2)}%), the nine peers' five-year EV/EBITDA move, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); plus Sep-28E net treasury. Post-reset median ${f(X.HEVB.med)}x. Set by CYIENT.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`CYIENT.val: builds ${s.changed ? 'updated' : 'unchanged'}; multiples ${changed ? 'updated' : 'unchanged'}${s.changed || changed ? ' (re-run node src/model.js CYIENT, then node tools/authoring/CYIENT.js)' : ''}. SOTP base Rs${Math.round(b.total)} (${b.composite.toFixed(3)}x), bull Rs${Math.round(R.bull.total)}, bear Rs${Math.round(R.bear.total)}; EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed: changed || s.changed, R };
}

module.exports = { syncMultiples, sotpOf, DLM, SH, KE };
if (require.main === module) syncMultiples();
