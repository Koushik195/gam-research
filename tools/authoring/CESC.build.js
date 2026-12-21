// CESC: turn the bottom-up builds in assumptions.json (clusterBuild, reBuild, capexBuild, oiBuild, finBuild) into the
// engine's segment growth / margin / external-share inputs, the unallocated bridge, other income, capex, depreciation rate,
// interest and payout. Idempotent; run before `node src/model.js CESC` (CESC.val.js runs it). Interest and payout read
// the last model build (net debt, EPS), so run build → model until it prints "unchanged".
// Basis. Cluster EBITDA is the company's (includes other income and regulatory income, after interest on consumer
// deposits). Screener's operating profit (the engine's EBITDA, and the basis of our own EV/EBITDA history) excludes other
// income and regulatory income and adds back deposit interest (which its annual table carries in interest). So:
//   engine EBITDA = Σ clusters − unallocated, unallocated = eliminations + other income + regulatory income − deposit interest;
//   engine other income = other income + regulatory income; engine interest = finance cost + deposit interest.
// FY26 check: clusters ₹5,015 cr − (₹308 + ₹357 + ₹903 − ₹172 cr) = ₹3,627 cr vs Screener ₹3,624 cr.
// Usage: node tools/authoring/CESC.build.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'CESC', 'research', 'assumptions.json');
const MFILE = path.join(ROOT, 'data', 'models', 'CESC.json');
const r2 = v => Math.round(v * 100) / 100, r4 = v => Math.round(v * 10000) / 10000;
const add = (...a) => a[0].map((_, i) => a.reduce((s, x) => s + x[i], 0));
const Y = [0, 1, 2];

// Renewables: revenue, EBITDA, depreciation, capacity, spend, work in progress, project debt and the renewables' share of
// consolidated book ("RE book" = money the group has put in + profits kept) by year (FY27E-FY29E). Spend per project =
// cost × spend profile (by Mar-26, FY27, FY28, FY29); a project is in work in progress until its first year in service.
// Project net debt: + 80% of spend + ReNew's debt − cash earned after interest (no cash tax: tax depreciation). RE book:
// + 20% of spend + ReNew's equity + RE profit after interest, depreciation and 25% (deferred) tax.
function reSchedule(as) {
  const R = as.reBuild, m = R.margin / 100, rv = p => p.mw * 8.76 * p.cuf / 100 * p.tariff / 10, rn = R.renew, dp = R.debtPct / 100;
  const cum = (p, j) => p.cost * p.spend.slice(0, j + 1).reduce((s, x) => s + x, 0); // spent by the end of year j (0 = Mar-26)
  const spent26 = R.projects.reduce((s, p) => s + cum(p, 0), 0);
  const capex = Y.map(i => R.projects.reduce((s, p) => s + p.cost * p.spend[i + 1], 0));
  const cwipAt = j => R.projects.filter(p => j === 0 ? !/Operating/.test(p.cod) : p.share[j - 1] === 0).reduce((s, p) => s + cum(p, j), 0);
  let ext = R.mar26.extNetDebt, grp = R.mar26.groupMoney;
  const bs = [{ y: 'Mar-26', cwip: cwipAt(0), ext, grp }], rows = [];
  Y.forEach(i => {
    const org = R.projects.reduce((s, p) => s + rv(p) * p.share[i], 0), intra = R.projects.filter(p => p.intra).reduce((s, p) => s + rv(p) * p.share[i], 0);
    const rev = org + rn.rev * rn.share[i], eb = org * m + rn.eb * rn.share[i];
    const inSvc = R.projects.reduce((s, p) => s + p.cost * p.share[i], 0) + rn.ev * rn.share[i];
    const mwpEnd = R.projects.filter(p => p.share[i] > 0).reduce((s, p) => s + p.mwp, 0) + (rn.share[i] > 0 ? rn.mwp : 0);
    const buy = rn.share[i] > 0 && (i === 0 || rn.share[i - 1] === 0), dep = inSvc * R.depPct / 100;
    const cwip = cwipAt(i + 1), cwAvg = (bs[i].cwip + cwip) / 2;
    // interest on debt funding work in progress is capitalised (inside the guided project cost, so inside spend)
    const add0 = capex[i] * dp + (buy ? rn.debt : 0);
    const intr = R.debtRate / 100 * Math.max(0, ext + add0 / 2 - dp * cwAvg);
    const pat = (eb - intr - dep) * (1 - R.taxPct / 100);
    ext += add0 - (eb - intr); grp += capex[i] * (1 - dp) + (buy ? rn.equity : 0) + pat;
    rows.push({ org, intra, rev, ext: rev - intra, eb, dep, mwpEnd, capex: capex[i], cwip, extNetDebt: ext, groupMoney: grp, reInterest: intr, pat });
    bs.push({ y: `Mar-${27 + i}E`, cwip, ext, grp });
  });
  // Sep-27E (the house net-debt date): projects that earn nothing in Sep-28E (½ FY28E + ½ FY29E) are added at cost
  const idle = R.projects.filter(p => p.share[1] + p.share[2] === 0);
  const idleSep27 = idle.reduce((s, p) => s + (cum(p, 1) + cum(p, 2)) / 2, 0);
  const cwSep27 = (bs[1].cwip + bs[2].cwip) / 2;
  return { rows, bs, capex, spent26, idle: idle.map(p => p.name), idleSep27, cwSep27,
    sep27: { ext: (bs[1].ext + bs[2].ext) / 2, grp: (bs[1].grp + bs[2].grp) / 2 }, sep28: { ext: (bs[2].ext + bs[3].ext) / 2, grp: (bs[2].grp + bs[3].grp) / 2 } };
}

function build() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const keys = ['segments', 'unallocated', 'otherIncome', 'capex', 'depRateOnGrossBlock', 'interest', 'payout'];
  const before = JSON.stringify(keys.map(k => as[k]));
  const K = as.clusterBuild, RE = reSchedule(as), C = as.capexBuild, O = as.oiBuild, FB = as.finBuild;
  const seg = k => as.segments.find(s => s.key === k);
  const kolEb = add(K.kolExReg, K.kolReg), genEb = add(K.haldia, K.dhariwal, K.crescent), distEb = add(K.noida, K.cpdl, K.raj, K.malegaon);
  const path0 = { kol: {}, gen: {}, dist: {}, re: {} };
  { let r = seg('kol').base; path0.kol.rev = K.kolRevGrowth.map(g => (r *= 1 + g / 100)); }
  path0.gen.rev = K.genRev;
  { let r = seg('dist').base; path0.dist.rev = K.distRevGrowth.map(g => (r *= 1 + g / 100)); }
  path0.re.rev = RE.rows.map(r => r.rev);
  Object.assign(path0.kol, { eb: kolEb, ext: Y.map(() => K.kolRevPct) });
  Object.assign(path0.gen, { eb: genEb, ext: Y.map(() => K.genRevPct) });
  Object.assign(path0.dist, { eb: distEb, ext: Y.map(() => K.distRevPct) });
  Object.assign(path0.re, { eb: RE.rows.map(r => r.eb), ext: RE.rows.map(r => r.ext / r.rev * 100) });
  for (const sg of as.segments) {
    const p = path0[sg.key];
    sg.growth = p.rev.map((v, i) => r4((v / (i ? p.rev[i - 1] : sg.base) - 1) * 100));
    sg.revPct = p.ext.map(r4);
    sg.marginPct = p.eb.map((e, i) => r4(e / p.rev[i] * 100));
  }
  const oi = add(O.cashInterest, O.fundGains, O.otherNonOp), reg = O.regulatory;
  as.otherIncome = add(oi, reg);
  as.unallocated = Y.map(i => K.elim[i] + oi[i] + reg[i] - K.depInt[i]);
  C.reOrganic = RE.capex.map(Math.round); // derived from the project spend profiles
  as.capex = add(C.reOrganic, C.renew, C.cellPlant, C.other);
  // Depreciation: one rate on average gross block that matches our build (existing ~₹1,193 cr + ~₹40 cr a year;
  // renewables at 4% of cost in service; the cell plant left out with its EBITDA)
  const depBuild = Y.map(i => 1193 + 40 * (i + 1) + RE.rows[i].dep);
  let M = null; try { M = JSON.parse(fs.readFileSync(MFILE, 'utf8')); } catch (e) { /* first run */ }
  const gb0 = M ? M.annual.grossBlock.at(-1) : 35394;
  let g = gb0; const avgG = as.capex.map(c => { const o = g; g += c; return (o + g) / 2; });
  as.depRateOnGrossBlock = r4(depBuild.reduce((s, x) => s + x, 0) / avgG.reduce((s, x) => s + x, 0) * 100);
  // Interest from the last model build's net debt path
  const nd = M ? M.forecast.F.treasury.map(t => -t) : [26000, 32000, 34000];
  const ndAvg = Y.map(i => ((i ? nd[i - 1] : FB.nd26) + nd[i]) / 2);
  const cwAvg = Y.map(i => (RE.bs[i].cwip + RE.bs[i + 1].cwip) / 2);
  let cell = 0; const cellAvg = C.cellPlant.map(c => { const o = cell; cell += c; return (o + cell) / 2; });
  const fin = Y.map(i => FB.rate[i] / 100 * (ndAvg[i] + FB.cashKept - cwAvg[i] - cellAvg[i]));
  as.interest = Y.map(i => Math.round(fin[i] + K.depInt[i]));
  const eps = M ? M.forecast.F.eps : [12, 12, 12];
  as.payout = eps.map(e => r2(6 / e * 100));
  const changed = JSON.stringify(keys.map(k => as[k])) !== before;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  const tot = Y.map(i => kolEb[i] + genEb[i] + distEb[i] + RE.rows[i].eb);
  console.log(`CESC.build: ${changed ? 'updated' : 'unchanged'}. Clusters ${tot.map(Math.round).join('/')} − bridge ${as.unallocated.map(Math.round).join('/')} = EBITDA ${tot.map((t, i) => Math.round(t - as.unallocated[i])).join('/')}; RE EBITDA ${RE.rows.map(r => Math.round(r.eb)).join('/')}; capex ${as.capex.join('/')}; dep rate ${as.depRateOnGrossBlock}% (build ${depBuild.map(Math.round).join('/')}); interest ${as.interest.join('/')}; payout ${as.payout.join('/')}`);
  return { changed, RE, depBuild, fin, ndAvg, cwAvg, cellAvg, kolEb, genEb, distEb };
}

module.exports = { build, reSchedule };
if (require.main === module) build();
