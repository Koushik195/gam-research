// Power Finance Corporation initiation: shared context, part 1 (data, built model, sum of the parts, multiple
// derivation and sensitivities). Part 2 (PFC.ctx2.js) adds peers, the sector factor and the street.
// The lender engine models STANDALONE PFC (REC, PFC Consulting, PFC Infra Finance IFSC at cost); the SOTP is here.
// As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { ratingFor, buyBelow: buyAt, sellAbove: sellAt, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PFC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PFC.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const x2 = v => `${n2(v)}x`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const price = M.price.last, SH = F.sharesOut[0], mcap = price * SH;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const S = AS.sotp, fi = l => fin.labels.indexOf(l);
const r05 = v => Math.round(v / 0.05) * 0.05;
const { MULT } = require('./PFC.mult');
const { factor, peerTable } = require('./PFC.ctx2');

// ---- Core multiple: own ex-REC forward P/B × ten-lender factor (median, 75th, 25th percentile) ---------------------
const fac = factor.ten.pb; // % move, e.g. −4.46
const derive = (m, f = fac) => r05(m * (1 + f / 100));
const want = { base: derive(MULT.exRec.med), bull: derive(MULT.exRec.p75), bear: derive(MULT.exRec.p25) };
const multOk = ['base', 'bull', 'bear'].every(k => Math.abs(want[k] - S.core.multiple[k]) < 1e-9);
if (!multOk) console.warn(`PFC.ctx: core multiples in assumptions.json ${JSON.stringify(S.core.multiple)} differ from the derivation ${JSON.stringify(want)}`);

// ---- Sum of the parts ---------------------------------------------------------------------------------------
const recValue = (disc = S.rec.discount, px = S.rec.price) => S.rec.shares * px * (1 - disc / 100);
const subsValue = S.subs.pfccl + S.subs.pifil;
const nwCase = k => (k === 'base' ? F.netWorth : SC[k].bvps.map((x, i) => x * F.sharesOut[i]));
function sotp(k, o = {}) {
  const nw = nwCase(k), book28 = (nw[1] + nw[2]) / 2, core = book28 - S.investCost;
  const mult = o.mult ?? S.core.multiple[k], rec = recValue(o.disc ?? S.rec.discount);
  const parts = [
    { key: 'core', name: 'Core PFC (standalone lending, ex-subsidiaries)', method: `P/B on Sep-28E book less cost of subsidiaries`, metric: core, mult, value: core * mult },
    { key: 'rec', name: 'REC Ltd: 52.63% (138.60 cr shares)', method: `30-Sep close ₹${S.rec.price} less ${o.disc ?? S.rec.discount}%`, metric: S.rec.shares * S.rec.price, mult: 1 - (o.disc ?? S.rec.discount) / 100, value: rec },
    { key: 'subs', name: 'PFC Consulting + PFC Infra Finance IFSC', method: 'Book (cost for PIFIL)', metric: subsValue, mult: 1, value: subsValue },
  ];
  parts.forEach(p => (p.perShare = p.value / SH));
  const equity = parts.reduce((s, p) => s + p.value, 0), perShare = equity / SH, bv28 = book28 / SH;
  return { k, parts, book28, core, equity, perShare, bv28, implied: perShare / bv28 };
}
const SOTP = { base: sotp('base'), bull: sotp('bull'), bear: sotp('bear') };
const SB = SOTP.base, tpRaw = SB.perShare;

// ---- Merger case: REC absorbed at 88 PFC shares per 100 REC shares (appointed date 1-Apr-2027) --------------------
const recShTotal = C.group.rec.recSharesTotal, newSh = 0.88 * (recShTotal - S.rec.shares), shMerged = SH + newSh;
const mergedValue = SB.parts[0].value + subsValue + recShTotal * S.rec.price; // REC at 100% market value, no holding discount
const MERGER = { newSh, shMerged, perShare: mergedValue / shMerged, goiPct: 0.5599 * SH / shMerged * 100, swapMkt: closes.RECLTD / closes.PFC };

// ---- Sensitivity rows (₹ per share); none of these is the base ---------------------------------------------------
const ps = (mult, disc) => sotp('base', { mult, disc }).perShare;
const SENS = [
  { name: 'Base: ex-REC median since Apr-2021 × ten-lender factor', mult: S.core.multiple.base, v: tpRaw, base: true },
  { name: `Post-break window (since Apr-2023: ${n2(MULT.exRecPost.med)}x) × ten lenders' same-window move (${pc1(factor.tenPost.pb)})`, mult: derive(MULT.exRecPost.med, factor.tenPost.pb), flag: true },
  { name: `Government-financier factor (REC, IRFC, HUDCO: ${pc1(factor.gov.pb)} vs five-year medians)`, mult: derive(MULT.exRec.med, factor.gov.pb) },
  { name: `Government financiers, post-break window (${pc1(factor.govPost.pb)})`, mult: derive(MULT.exRecPost.med, factor.govPost.pb) },
  { name: `Ten-lender factor on exact book instead of Screener's rounded P/B (${pc1(factor.tenExact.pb)})`, mult: derive(MULT.exRec.med, factor.tenExact.pb) },
  { name: 'Last two years only (since Oct-2024)', mult: derive(MULT.exRec2y.med) },
].map(r => ({ ...r, v: r.v ?? ps(r.mult) }));
const DISC_ROWS = [0, 10, 20, 30].map(d => ({ disc: d, v: ps(S.core.multiple.base, d) }));
const plainMult = derive(MULT.plain.med), plainValue = plainMult * SB.bv28; // plain P/B on full book: REC only via history
const streetStyle = r05(1.0) * SB.bv28 + recValue() / SH; // a plain ~1x multiple on book that already holds REC at cost, plus REC again
const GRID = { mults: [-0.2, -0.1, 0, 0.1, 0.2].map(d => r05(S.core.multiple.base + d)), discs: [0, 10, 20, 30, 40] };
GRID.rows = GRID.mults.map(m => GRID.discs.map(dc => ps(m, dc)));

// ---- Cross-checks: the engine values the standalone book with REC at cost -------------------------------------------
const recCostPs = 14500.5 / SH, recMktPs = recValue() / SH;
const CROSS = [
  { name: 'Justified P/B (engine, REC at cost)', basis: 'Sep-27E standalone book', mult: x2(mv('jpb').mult), value: mv('jpb').value },
  { name: 'Justified P/B, REC at market less 20%', basis: 'swap REC cost for market', mult: x2(mv('jpb').mult), value: mv('jpb').value - mv('jpb').mult * recCostPs + recMktPs },
  { name: 'Residual income (engine, REC at cost)', basis: 'standalone book + excess profit', mult: '–', value: mv('ri').value },
  { name: 'Plain standalone forward P/B (REC only via history)', basis: 'Sep-28E book', mult: x2(plainMult), value: plainValue },
  { name: 'Merger completed (no holding discount)', basis: `${n1(shMerged)} cr shares`, mult: '–', value: MERGER.perShare },
].map(c => ({ ...c, vsTarget: (c.value / tpRaw - 1) * 100 }));

const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers.filter(s => s.tp != null), tps = ST.map(s => s.tp);
const AK = C.annualKpis, Q1 = C.q1fy27, recNowPct = recMktPs / price * 100;

module.exports = { fs, path, ROOT, RD, C, D, SG, AS, M, F, V, A, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, x2, shortDate, closes, price, SH, mcap, BM, mv, S,
  MULT, factor, peerTable, want, multOk, SOTP, SB, tpRaw, MERGER, SENS, DISC_ROWS, plainMult, plainValue, streetStyle, GRID, CROSS, recCostPs, recMktPs, recNowPct, rating, buyBelow, sellAbove, ruleText, ST, tps, AK, Q1 };

if (require.main === module) {
  console.log('factor ten', factor.ten.pb.toFixed(2), 'tenPost', factor.tenPost.pb.toFixed(2), 'gov', factor.gov.pb.toFixed(2), 'govPost', factor.govPost.pb.toFixed(2), 'tenExact', factor.tenExact.pb.toFixed(2), '| want', JSON.stringify(want), 'ok', multOk);
  for (const k of ['base', 'bull', 'bear']) console.log(k, 'book28', n0(SOTP[k].book28), 'core', n0(SOTP[k].core), SOTP[k].parts.map(p => `${p.key} ${n0(p.value)} (₹${n1(p.perShare)})`).join(' | '), '→ ₹', n1(SOTP[k].perShare), 'implied', SOTP[k].implied.toFixed(4));
  console.log('engine tp', V.tp, 'upside', V.upside.toFixed(1), rating, '| merger', JSON.stringify(MERGER));
  SENS.forEach(r => console.log('sens', r.mult, n0(r.v), r.name));
  DISC_ROWS.forEach(r => console.log('disc', r.disc, n0(r.v)));
  CROSS.forEach(c => console.log('cross', c.name, n0(c.value), pc(c.vsTarget)));
  console.log('plain', plainMult, n0(plainValue), 'streetStyle', n0(streetStyle), 'recNowPct', n1(recNowPct));
}
