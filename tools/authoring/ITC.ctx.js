// ITC initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the built model,
// checks the segment build (cigarette volume x realisation, segments sum to revenue, EBIT = segment EBIT - corporate costs),
// checks that assumptions.json carries the derived SOTP (ITC.sync.js / ITC.val.js / ITC.own.js), and computes report inputs.
// As of 30-Sep-2026 (Q1FY27).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ITC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ITC.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, ann = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(a => a.q === q);
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y), SEG = F.seg;
const KEYS = ['cig', 'fmcg', 'agri', 'paper', 'oth'];
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;

// 1. Cigarette build: net revenue growth = (1 + volume) x (1 + realisation) - 1
const BL = AS.businessLines.cig, segA = k => AS.segments.find(s => s.key === k);
YRS.forEach((y, i) => { const g = ((1 + BL.volumeGrowth[i] / 100) * (1 + BL.realisationGrowth[i] / 100) - 1) * 100; if (Math.abs(g - segA('cig').growth[i]) > 0.02) throw new Error(`ITC cigarette build ${y}: ${g.toFixed(3)} vs ${segA('cig').growth[i]}`); });
const volIdx = [100]; BL.volumeGrowth.forEach(g => volIdx.push(volIdx.at(-1) * (1 + g / 100)));
// 2. Segments sum to revenue; 3. EBIT = sum of segment EBIT - corporate costs (depreciation added back through 'unallocated')
YRS.forEach((y, i) => {
  const rev = Object.values(SEG).reduce((t, s) => t + s.revenue[i], 0), e = KEYS.reduce((t, k) => t + SEG[k].adjEbitda[i], 0);
  if (Math.abs(rev / F.sales[i] - 1) > 0.001) throw new Error(`ITC segments ${y} do not sum to revenue`);
  if (Math.abs(F.ebit[i] - (e - AS.corporateCosts[i])) > 2) throw new Error(`ITC ${y}: engine EBIT ${n0(F.ebit[i])} vs segment EBIT - corporate ${n0(e - AS.corporateCosts[i])}: reset 'unallocated' to corporate costs - depreciation`);
});
const segEbit = i => KEYS.reduce((t, k) => t + SEG[k].adjEbitda[i], 0);
const cigShare = i => SEG.cig.adjEbitda[i] / segEbit(i) * 100;
const segE28 = Object.fromEntries(KEYS.map(k => [k, sep(SEG[k].adjEbitda)]));

// 4. Valuation in assumptions.json must equal the derivation (ITC.sync.js)
const SY = require('./ITC.sync');
const R = SY.build(), VP = AS.valuation.parts;
if (process.env.ITC_NOCHECK !== '1') R.AS.valuation.parts.forEach((p, i) => {
  const q = VP[i]; if (!q || q.name !== p.name) throw new Error(`ITC SOTP part ${i} renamed/reordered: run ITC.sync.js`);
  ['base', 'bull', 'bear'].forEach(c => { if ((p.multiple && Math.abs(p.multiple[c] - q.multiple[c]) > 0.001) || (p.adj && Math.abs(p.adj[c] - q.adj[c]) > 1)) throw new Error(`ITC SOTP part '${p.name}' (${c}) out of sync: run ITC.sync.js then src/model.js`); });
});
const VAL = require('./ITC.val'), OWN = require('./ITC.own'), DV = VAL.D;

// Price and valuation outputs
const price = M.price.last, sh = F.shares, mcap = price * sh, CONV = SY.CONV, TAX = SY.TAX;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const P = V.sotp.parts, part = re => P[VP.findIndex(p => re.test(p.name))], vpart = re => VP.find(p => re.test(p.name));
const PE = Object.fromEntries(KEYS.map(k => [k, DV[k].mult]));
const segVal = k => part(new RegExp('^' + VP.find(p => p.seg === k).name.replace(/[()]/g, '.'))).value;
const opVal = KEYS.reduce((t, k) => t + segVal(k), 0), nonCig = V.sotp.equity - segVal('cig');
const impliedCigPe = (mcap - nonCig) / (segE28.cig * CONV);
const perTurnCig = segE28.cig * CONV / sh; // Rs/share for each 1x on the cigarette P/E
const tpAtCig = pe => Math.round((V.sotp.equity + (pe - PE.cig.base) * segE28.cig * CONV) / sh / 5) * 5;
const epsSep28 = sep(F.eps), fwdPe = price / F.eps[1], fwdPeSep = price / epsSep28;
const fy26bei = C.fy26.consolidated, epsBei26 = OWN.bei[2026];

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, shortDate, median, SA, SQ, ann, qq, b, YRS, yi, SEG, KEYS, sep,
  BL, volIdx, segEbit, cigShare, segE28, R, VP, VAL, OWN, DV, price, sh, mcap, CONV, TAX, BM, mv, P, part, vpart, PE, segVal, opVal, nonCig, impliedCigPe, perTurnCig, tpAtCig,
  epsSep28, fwdPe, fwdPeSep, fy26bei, epsBei26, SY };
Object.assign(module.exports, require('./ITC.ctx2')(module.exports));
