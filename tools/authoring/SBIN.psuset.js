// PSU-bank set: P/B histories and the set's P/B move at 30-Sep-2026. Written by the SBIN agent (22-Dec-2026, Q1FY27
// basis); the method note is at the top of SBIN.ctx.js. Read-only for the other PSU banks:
//   const PS = require('./SBIN.psuset'); const set = PS.setMove('PNB');   // excludes the caller
// Same construction as FEDERALBNK.bankset.js (reused, not copied by hand): book per share = Screener charts.pb
// "Book value" (steps on each results date, split/bonus-adjusted like price, unrounded); trailing P/B = price ÷ the last
// book published on or before the date (no look-ahead). Peers have no forecasts of ours, so the move is measured on
// trailing P/B against the same bank's trailing median since Apr-2021 (the ratio is what is used).
// Distortion screen (PLAYBOOK §7c power/pharma rule, as FEDERALBNK applied it): a loss year FY21-FY26 (FY21's loss
// sits inside the window: trailing EPS negative into mid-2021) or a trailing P/E above 100x since Apr-2021 → excluded
// from the set's move. Computed from each screener.json, not typed; reasons are generated below.
// AUTHORITATIVE RESULT (as of 30-Sep-2026 data, checked 22-Dec-2026): USABLE (11) = SBIN, BANKBARODA, PNB, CANBK, UNIONBANK,
// INDIANB, BANKINDIA, IOB, MAHABANK, IDBI, J&KBANK; EXCLUDED (2) = CENTRALBK (FY21 loss ₹−995 cr) and UCOBANK (trailing P/E up
// to 114x since Apr-2021). IOB PASSES: no loss year in FY21-FY26 on Screener (its FY20 loss is outside the window) and its
// P/E series (from Jun-2022) peaks at ~54x; it stays in with its −29.9% move. Each bank excludes itself, so a member's set
// has ten names (IOB's report used these ten); CENTRALBK and UCOBANK use all eleven. SBIN's own move: +3.8% (ten names).
const fs = require('fs');
const path = require('path');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const { ASOF, FROM, FROM5, med } = BS;
const MEMBERS = ['SBIN', 'BANKBARODA', 'PNB', 'CANBK', 'UNIONBANK', 'INDIANB', 'BANKINDIA', 'CENTRALBK', 'IOB', 'UCOBANK',
  'MAHABANK', 'IDBI', 'J&KBANK'];
const LARGE = BS.LARGE; // HDFCBANK, ICICIBANK, AXISBANK, KOTAKBANK: thin-peer widening / sensitivity
const have = s => fs.existsSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'));
const bank = s => BS.bank(s);
const PE_CAP = 100;
function screen(sym) {
  const r = bank(sym), why = [];
  if (r.lossYears.length) why.push(`loss year${r.lossYears.length > 1 ? 's' : ''} ${r.lossYears.join(', ')} (net profit ${r.lossYears.map(y => `₹${Math.round(r.np[y]).toLocaleString('en-IN')} cr`).join(', ')})`);
  if (r.peMax != null && r.peMax > PE_CAP) why.push(`trailing P/E up to ${Math.round(r.peMax)}x since Apr-2021`);
  return why.length ? why.join('; ') : null;
}
const EXCLUDED = {};
for (const s of MEMBERS) if (have(s)) { const w = screen(s); if (w) EXCLUDED[s] = w; }
const USABLE = MEMBERS.filter(s => have(s) && !EXCLUDED[s]);
// The set's move for a given PSU bank: median of the usable members' trailing-P/B move vs their own since-Apr-2021
// median, excluding the bank itself. opts.five = five-year window; opts.syms = another list (sensitivity rows).
// opts.from = 'YYYY-MM-DD': members' move vs their own trailing median since that date (turnaround-window pairing).
const moveFrom = (r, from) => (r.pbNow / med(r.trail.filter(([d]) => d >= from).map(x => x[1])) - 1) * 100;
function setMove(self, opts = {}) {
  const syms = (opts.syms || USABLE).filter(s => s !== self && have(s));
  const rows = syms.map(bank), mv = rows.map(r => (opts.from ? moveFrom(r, opts.from) : opts.five ? r.moveTrail5 : r.moveTrail));
  return { self, syms, rows, move: med(mv), thin: syms.length < 3 };
}
module.exports = { ASOF, FROM, FROM5, MEMBERS, LARGE, EXCLUDED, USABLE, PE_CAP, bank, setMove, med, have };

if (require.main === module) {
  const f = v => (v == null ? '–' : v.toFixed(2)), p = v => (v == null ? '–' : `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`);
  for (const s of [...MEMBERS, ...LARGE]) { if (!have(s)) { console.log(s, 'NO screener.json'); continue; } const r = bank(s);
    console.log(`${s.padEnd(11)} ${r.basis.slice(0, 4)} close ${r.close} book ${r.bookNow} (${r.bookDate}) P/B ${f(r.pbNow)} med21 ${f(r.medTrail)} ${p(r.moveTrail)} | 5y ${f(r.medTrail5)} ${p(r.moveTrail5)} | fwdMed(to ${r.fwdTo}) ${f(r.medFwd)} | loss ${r.lossYears.join('/') || '-'} q ${r.lossQuarters.join('/') || '-'} | PEmax ${r.peMax}${EXCLUDED[s] ? ' | EXCLUDED: ' + EXCLUDED[s] : ''}`); }
  console.log('usable', USABLE.join(','));
  for (const s of MEMBERS.filter(have)) { const m = setMove(s); console.log(s.padEnd(11), 'set move', p(m.move), `(${m.syms.length})`, '5y', p(setMove(s, { five: true }).move), m.thin ? 'THIN' : ''); }
  console.log('large four', p(setMove('X', { syms: LARGE }).move), '| all members excl SBIN', p(setMove('SBIN', { syms: MEMBERS }).move));
}
