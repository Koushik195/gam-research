// CYIENT: the three builds behind the single-line engine inputs (segment revenue/EBITDA, other income, tax plus minorities).
// Pure functions of assumptions.json and the built model; CYIENT.val.js uses sync() to write otherIncome and taxRate,
// CYIENT.ctx.js uses the same builds for the report tables and throws if the model and the builds disagree.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'CYIENT', 'research', 'assumptions.json');
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;

function segments(as) {
  const B = as.segBuild;
  return as.years.map((y, i) => {
    const fx = B.fx[i], detOrgRev = B.detOrganicUsdM[i] * fx / 10, taoRev = B.taoUsdM[i] * fx / 10; // US$ mn x Rs/US$ / 10 = Rs cr
    const det = { usdM: B.detOrganicUsdM[i] + B.taoUsdM[i], rev: detOrgRev + taoRev, ebitda: detOrgRev * B.detOrganicMarginPct[i] / 100 + taoRev * B.taoMarginPct[i] / 100 + B.detOneOffs[i], taoRev };
    const dlm = { rev: B.dlmRev[i], ebitda: B.dlmRev[i] * B.dlmMarginPct[i] / 100 };
    const semis = { usdM: B.semisUsdM[i], rev: B.semisUsdM[i] * fx / 10, ebitda: B.semisEbitda[i] };
    const oth = { rev: B.othersRev[i], ebitda: B.othersEbitda[i] };
    const rev = det.rev + dlm.rev + semis.rev + oth.rev + B.elimRev[i];
    const ebitda = det.ebitda + dlm.ebitda + semis.ebitda + oth.ebitda + B.associates[i];
    return { y, fx, det, dlm, semis, oth, elim: B.elimRev[i], assoc: B.associates[i], rev, ebitda, margin: ebitda / rev * 100 };
  });
}

// Other income: engine yield on opening net treasury + the same yield on cash carried alongside gross debt + FY27 items
function otherIncome(as, F) {
  const O = as.oiBuild, yld = as.treasuryYield;
  return as.years.map((y, i) => {
    const netOpen = i === 0 ? F.treasuryOpen0 : F.treasury[i - 1];
    const engine = yld / 100 * Math.max(netOpen, 0);
    const grossCashOnDebt = O.grossDebtOpen[i] + Math.min(netOpen, 0);
    const parts = { onDebtCash: r1(yld / 100 * grossCashOnDebt), buybackForgone: O.buybackForgone[i], taoCash: O.taoCash[i], fxHedge: O.fxHedge[i], misc: O.misc[i] };
    const extra = r1(Object.values(parts).reduce((s, v) => s + v, 0));
    return { y, netOpen, engine, grossCash: Math.max(netOpen, 0) + grossCashOnDebt, parts, extra, total: engine + extra };
  });
}

// Tax plus minorities: DET PBT is the residual of model PBT after the other segments
function taxMi(as, F) {
  const T = as.taxBuild;
  return as.years.map((y, i) => {
    const pbt = F.pbt[i], det = pbt - T.semisPbt[i] - T.othersPbt[i] - T.assocPbt[i] - T.dlmPbt[i];
    const tax = det * T.detEtr / 100 + T.dlmPbt[i] * T.dlmEtr / 100;
    const dlmPat = T.dlmPbt[i] * (1 - T.dlmEtr / 100), mi = dlmPat * T.dlmMinorityPct / 100 - T.semisMi[i];
    return { y, pbt, det, tax, mi, dlmPat, dlmAttrib: dlmPat - dlmPat * T.dlmMinorityPct / 100, rate: (tax + mi) / pbt * 100 };
  });
}

function load() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CYIENT.json'), 'utf8'));
  const A = M.annual, b = A.labels.length - 1;
  const F = { ...M.forecast.F, treasuryOpen0: (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0) };
  return { as, M, F };
}

// Write otherIncome (extra parts) and taxRate when they differ from the builds; returns { changed }
function sync() {
  const { as, F } = load(), before = JSON.stringify(as);
  as.otherIncome = otherIncome(as, F).map(o => o.extra);
  as._otherIncomeWhy = `Non-treasury parts of other income (CYIENT.build.js; see oiBuild._why): ${otherIncome(as, F).map(o => `${o.y} ${o.extra >= 0 ? '+' : ''}${o.extra}`).join(', ')} Rs cr on top of the engine's 6.5% on opening net treasury.`;
  as.taxRate = taxMi(as, F).map(t => r2(t.rate));
  as._taxWhy = `Tax plus minorities (engine workaround: no minority line), from taxBuild: ${taxMi(as, F).map(t => `${t.y} ${r1(t.rate)}% (tax Rs${Math.round(t.tax)} cr + minorities Rs${Math.round(t.mi)} cr on PBT Rs${Math.round(t.pbt)} cr)`).join('; ')}.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  return { changed, otherIncome: as.otherIncome, taxRate: as.taxRate };
}

module.exports = { segments, otherIncome, taxMi, load, sync };
if (require.main === module) {
  const { as, F } = load();
  segments(as).forEach(s => console.log(s.y, 'rev', r1(s.rev), 'ebitda', r1(s.ebitda), 'm', r2(s.margin), 'DET', r1(s.det.rev), r1(s.det.ebitda), 'DLM', s.dlm.rev, r1(s.dlm.ebitda), 'semis', r1(s.semis.rev)));
  otherIncome(as, F).forEach(o => console.log(o.y, 'OI netOpen', r1(o.netOpen), 'engine', r1(o.engine), JSON.stringify(o.parts), 'extra', o.extra, 'total', r1(o.total), 'model', r1(F.otherIncome[as.years.indexOf(o.y)])));
  taxMi(as, F).forEach(t => console.log(t.y, 'PBT', r1(t.pbt), 'DET', r1(t.det), 'tax', r1(t.tax), 'MI', r1(t.mi), 'rate', r2(t.rate)));
  if (process.argv.includes('--sync')) console.log(JSON.stringify(sync()));
}
