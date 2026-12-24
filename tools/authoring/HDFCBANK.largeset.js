// Large-four bank set (HDFCBANK, ICICIBANK, KOTAKBANK, AXISBANK + SBIN): standalone P/B histories and each member's P/B
// move at 30-Sep-2026. Written by the HDFCBANK agent (22-Dec-2026, Q1FY27 basis); method note at the top of
// HDFCBANK.ctx.js. Read-only for other banks:
//   const LS = require('./HDFCBANK.largeset'); const set = LS.setMove('ICICIBANK');   // excludes the caller
// Construction follows FEDERALBNK.bankset.js: book per share = Screener charts.pb "Book value" (steps on results dates,
// split/bonus-adjusted like price, unrounded); trailing P/B = price ÷ last book published on or before the date.
// BASIS: standalone wherever a standalone Screener copy exists (data/raw/HDFCBANK/research/largeset/<SYM>/screener.json,
// or the member's own screener.json if its basis is standalone); otherwise the consolidated file, flagged in `basis`.
// HDFCBANK: merger with HDFC Ltd effective 1-Jul-2023 -> share-issue-neutral book for pre-merger balance sheets (MERGER).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const ASOF = '2026-09-30', FROM = '2021-04-01', FROM5 = '2021-09-30';
const MEMBERS = ['HDFCBANK', 'ICICIBANK', 'KOTAKBANK', 'AXISBANK', 'SBIN'];
const EXCLUDED = {}; // distortion screen (loss year / P/E > 100x since Apr-2021): none fails; evidence via bank(s).lossYears / peMax
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const med = a => { const s = a.filter(x => x != null && isFinite(x)).sort((x, y) => x - y), m = s.length / 2; return !s.length ? null : s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const rj = p => JSON.parse(fs.readFileSync(p, 'utf8'));
function load(sym) {
  const cand = [path.join(ROOT, 'data', 'raw', 'HDFCBANK', 'research', 'largeset', sym, 'screener.json'), path.join(ROOT, 'data', 'raw', sym, 'research', 'screener-standalone.json'), path.join(ROOT, 'data', 'raw', sym, 'screener.json')];
  for (const p of cand) if (fs.existsSync(p)) { const S = rj(p); if (S.basis === 'standalone') return { S, file: path.relative(ROOT, p) }; }
  const p = cand[2]; if (fs.existsSync(p)) return { S: rj(p), file: path.relative(ROOT, p) };
  return null;
}
// HDFC Bank + HDFC Ltd merger (effective 1-Jul-2023). Book steps published before POST_BOOK describe the pre-merger bank;
// the price after 1-Jul-2023 (and, at the swap ratio, before it) is per share of the merged bank. Pro-forma book per
// merged share at Jun-2023 = Sep-2023 book per share − Q2FY24 EPS (no interim dividend), so the neutral factor is
// k = (B_Sep23 − EPS_Q2FY24) ÷ B_Jun23, applied to every pre-merger book step (assumes HDFC Ltd's book per swapped share
// grew with HDFC Bank's before the merger; the factor is close to 1 because the swap was struck near book parity).
const MERGER = { sym: 'HDFCBANK', effective: '2023-07-01', postBook: '2023-10-01', q2: 'Sep 2023',
  src: 'Scheme of amalgamation of HDFC Ltd into HDFC Bank, effective 1-Jul-2023 (HDFC Bank disclosure); Screener book per share and Q2FY24 EPS' };
const cache = {};
function bank(sym, opts = {}) {
  const key = sym + (opts.raw ? ':raw' : '');
  if (cache[key]) return cache[key];
  const L = load(sym); if (!L) return (cache[key] = { sym, missing: true });
  const { S, file } = L;
  let bv = S.charts.pb['Book value'].filter(([d, v]) => d <= ASOF && v > 0);
  let k = 1;
  if (sym === MERGER.sym) {
    const pre = bv.filter(([d]) => d < MERGER.postBook).at(-1)[1], post = bv.find(([d]) => d >= MERGER.postBook)[1];
    const q = S.tables.quarters, eq2 = q.rows['EPS in Rs'][q.periods.indexOf(MERGER.q2)];
    k = (post - eq2) / pre;
    if (!opts.raw) bv = bv.map(([d, v]) => [d, d < MERGER.postBook ? v * k : v]);
  }
  const steps = []; bv.forEach(([d, v]) => { if (!steps.length || steps.at(-1)[1] !== v) steps.push([d, v]); });
  const bookAt = d => { let b = null; for (const [x, v] of steps) { if (x <= d) b = v; else break; } return b; };
  const marBook = fy => (steps.find(([x]) => x >= `${fy}-04-01` && x <= `${fy}-07-31`) || [])[1] ?? null;
  const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
  const trail = px.map(([d, p]) => { const b = bookAt(d); return b ? [d, p / b] : null; }).filter(Boolean);
  const fwd = px.map(([d, p]) => { const b = marBook(fyOf(d)); return b ? [d, p / b] : null; }).filter(Boolean);
  const close = closes[sym] ?? px.at(-1)[1], bookNow = bookAt(ASOF), pbNow = close / bookNow;
  const w21 = trail.filter(([d]) => d >= FROM), medTrail = med(w21.map(x => x[1])), medTrail5 = med(trail.filter(([d]) => d >= FROM5).map(x => x[1]));
  const fwdWin = fwd.filter(([d]) => d >= FROM), medFwd = med(fwdWin.map(x => x[1]));
  const pl = S.tables['profit-loss'], np = {}; pl.periods.forEach((p, i) => { if (/^Mar 20(2[1-6])$/.test(p)) np[`FY${p.slice(-2)}`] = pl.rows['Net Profit'][i]; });
  const pe = (S.charts.pe?.['Price to Earning'] || []).filter(([d, v]) => d >= FROM && d <= ASOF && v != null);
  return (cache[key] = { sym, name: S.name, basis: S.basis, file, close, bookNow, bookDate: steps.filter(([x]) => x <= ASOF).at(-1)[0], pbNow, k,
    medTrail, medTrail5, moveTrail: (pbNow / medTrail - 1) * 100, moveTrail5: (pbNow / medTrail5 - 1) * 100, nTrail: w21.length,
    medFwd, fwdTo: fwdWin.length ? fwdWin.at(-1)[0] : null, lossYears: Object.entries(np).filter(([, v]) => v < 0).map(([x]) => x), np,
    peMax: pe.length ? Math.max(...pe.map(x => x[1])) : null, trail, fwd, steps });
}
// The large-four set's move for a bank: median of the other members' trailing-P/B move vs own since-Apr-2021 median.
// opts.five = five-year window; opts.syms = another list (sensitivity); members without data are dropped and listed.
function setMove(self, opts = {}) {
  const all = (opts.syms || MEMBERS.filter(s => !EXCLUDED[s])).filter(s => s !== self);
  const rows = all.map(s => bank(s)).filter(r => !r.missing), missing = all.filter(s => bank(s).missing);
  const mv = rows.map(r => (opts.five ? r.moveTrail5 : r.moveTrail));
  return { self, syms: rows.map(r => r.sym), missing, rows, move: med(mv), basis: rows.map(r => `${r.sym}:${r.basis}`) };
}
module.exports = { ASOF, FROM, FROM5, MEMBERS, EXCLUDED, MERGER, bank, setMove, med };

if (require.main === module) {
  const f = v => (v == null ? '–' : v.toFixed(2)), p = v => (v == null ? '–' : `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`);
  for (const s of MEMBERS) { const r = bank(s); if (r.missing) { console.log(s, 'NO DATA'); continue; }
    console.log(`${s.padEnd(10)} ${r.basis.slice(0, 5)} close ${r.close} book ${r.bookNow.toFixed(2)} (${r.bookDate}) P/B ${f(r.pbNow)} med21 ${f(r.medTrail)} ${p(r.moveTrail)} | 5y ${f(r.medTrail5)} ${p(r.moveTrail5)} | fwdMed(to ${r.fwdTo}) ${f(r.medFwd)} | loss ${r.lossYears.join('/') || '-'} | PEmax ${r.peMax} | k ${r.k.toFixed(4)} | ${r.file}`); }
  const raw = bank('HDFCBANK', { raw: true }); console.log('HDFCBANK rule as written (no merger adj): med21', f(raw.medTrail), p(raw.moveTrail));
  for (const s of MEMBERS) { const m = setMove(s); console.log(`${s} set ${m.syms.join(',')}${m.missing.length ? ' (missing ' + m.missing.join(',') + ')' : ''} ${p(m.move)} | 5y ${p(setMove(s, { five: true }).move)}`); }
}
