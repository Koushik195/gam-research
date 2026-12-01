// Godfrey Phillips: write the derived inputs into assumptions.json, then rebuild until stable.
// (a) otherIncome add-back: engine other income = yield x max(net treasury, 0) + add-back; the add-back makes it equal yield x
//     gross earning treasury (MFs, bonds, cash) + ₹13.4 cr recurring receipts + the associates' share (Philip Morris India Trading).
// (b) taxRate: 25.168% (statutory) on profit before the associates' share, which is already post-tax, expressed on total PBT.
// (c) multiples: P/E = Godfrey's forward median since Apr-2021 on EPS from continuing operations x the FMCG factor 0.717
//     (−28.3%, PLAYBOOK §7c thin-peer-set rule: names outside the FMCG set), nearest half-turn; bull/bear = 75th/25th percentile x
//     the factor. EV/EBITDA cross-check = own trailing EV/EBITDA median since Apr-2021 x the EV analogue (−27.9%).
// The forward P/E history uses our FY27E-28E EPS, so this re-runs after any forecast change. Usage: node tools/authoring/GODFRYPHLP.mult.js
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'GODFRYPHLP', 'research', 'assumptions.json');

function loadCtx() {
  process.env.TP_NOCHECK = '1';
  for (const k of Object.keys(require.cache)) if (/GODFRYPHLP\.ctx/.test(k)) delete require.cache[k];
  const X = require('./GODFRYPHLP.ctx');
  delete process.env.TP_NOCHECK;
  return X;
}

function whys(X) {
  const { n0, n1, n2, pc1, pc2 } = X;
  const minTrough = Math.min(...X.troughCheck.map(t => t.ratio));
  const pe = `No broker note on Godfrey with a disclosed method was standing on 30-Sep-2026 (deep.json gaps). We use P/E, the method of the last institutional initiation we could read (HDFC Securities, 22-Feb-2021: 10.1x FY23E EPS) and the method the street uses for cigarettes inside ITC's SOTPs (PL 12x, ICICI Direct 16x, Emkay 9x P/E, Jul-Aug 2026). ${X.MULT.base}x = Godfrey's ${n1(X.HX.med)}x median one-year-forward P/E since Apr-2021 (every 5th week, ${X.HX.n} points) on EPS from continuing operations, i.e. before the losses of the 24Seven retail business it closed in FY25 (₹${n1(-X.RETAIL[2025] * -1)} of FY25 EPS, up to ${n1(X.retailMax)}% of a year's EPS; the reported-EPS house forwardMedian ${n1(X.HR.med)}x is a sensitivity row), times the FMCG sector factor of ${X.k.toFixed(3)} (PLAYBOOK §7c thin-peer-set rule: the cigarette set excluding Godfrey is only ITC and VST, so the factor for names outside the FMCG set applies, ${X.SET_FACTOR}%; our reproduction ${pc2(X.sectorCalc)}) = ${n1(X.derived)}x, rounded to the nearest half-turn. No trough years (forward EPS never below ${Math.round(minTrough * 100)}% of its prior three-year peak; FY27E is ${Math.round(X.troughCheck.find(t => t.fy === 'FY27').ratio * 100)}%). The turnaround rule does not apply: EPS rose ~3.5x in FY22-26 but from ₹${n1(X.epsCont[2022])}, not from a loss or near zero, so the base stays on the window as written (house rule for regime breaks); the post-break window since ${X.BREAK.slice(0, 7)} (${n1(X.HPB.med)}x x the FMCG same-window move ${pc1(X.pbFmcg)} = ${X.SENS.pb}x) is a sensitivity row. No blend with Godfrey's own move (${pc1(X.ownDr)} vs its five-year median) and no growth uplift. Bull ${X.MULT.bull}x (75th percentile ${n1(X.HX.p75)}x x factor); bear ${X.MULT.bear}x (25th percentile ${n1(X.HX.p25)}x x factor).`;
  const ev = `Counts net cash at book (incl. ₹759 cr of KKMIFS shares and the associates at carrying value, as in the history). Godfrey's own trailing EV/EBITDA since Apr-2021 (market value less net cash at the last March balance sheet, over trailing Screener EBITDA, each counted from its release) has a median of ${n1(X.HEV.med)}x (Screener's own series ${n1(X.HEVS.med)}x); times the EV/EBITDA analogue of the factor (${X.SET_FACTOR_EV}%; reproduction ${pc2(X.sectorEv)}) = ${n1(X.HEV.med * X.kev)}x, rounded to ${X.EVM.base}x and applied to trailing EBITDA at the target date (half FY27E + half FY28E) plus net cash at Sep-2027. Bull ${X.EVM.bull}x / bear ${X.EVM.bear}x (75th / 25th percentile x factor).`;
  const oi = `Built, not plugged (GODFRYPHLP.ctx.js). (1) Treasury income = yield x opening gross earning treasury (mutual funds ₹2,292 cr + bonds and deposits ₹75 cr + cash ₹33 cr = ₹${n0(X.gross26)} cr at Mar-26; CRISIL: ~₹2,383 cr of cash and liquid investments), then engine net cash + ₹${n0(-X.addBase)} cr: ₹${X.openGross.map(n0).join(' / ')} cr. (2) Recurring receipts ₹${X.RECUR} cr (rent ₹3.5 cr + miscellaneous ₹9.9 cr in FY26). (3) Share of Philip Morris India Trading (24.80%, post-tax): ₹${X.ASSOC.join(' / ')} cr (assumptions 'associates'). Because the engine applies the yield to net cash, which also holds ₹${n0(X.nonEarning)} cr of non-earning investments (KKMIFS ₹759 cr, associates ₹117 cr, equity ₹56 cr) less ₹${n0(X.debt26)} cr of debt and leases, the add-back = treasury income + ₹${X.RECUR} cr + associates − yield x max(engine net cash, 0) = ₹${X.oiAddBack.map(v => n1(v)).join(' / ')} cr. Total ₹${X.F.otherIncome.map(n0).join(' / ')} cr; excluding associates ₹${X.oiExAssoc.map(n0).join(' / ')} cr vs ₹205 cr in FY26 (incl. ₹23 cr FX gains we leave out) and ₹${n0(X.ttmOiExAssoc)} cr in the twelve months to Jun-26.`;
  const tax = `Tax falls on profit before the associates' share (which is booked after its own tax): 25.168% (the rate Godfrey uses in its tax reconciliation, AR FY26 note 11) x (PBT − associates) ÷ PBT = ${X.taxDerived.map(n2).join(' / ')}%. FY26 actual: ₹414.5 cr on PBT of ₹1,939.9 cr incl. associates = ${n2(X.tax26)}%; Q1FY27 ₹52.7 cr on ₹251.1 cr = 21.0%.`;
  return { pe, ev, oi, tax };
}

function syncOnce() {
  const X = loadCtx();
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const W = whys(X);
  const oi = X.oiAddBack.map(v => Math.round(v * 10) / 10), tx = X.taxDerived.map(v => Math.round(v * 100) / 100);
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const numbersChanged = !as.otherIncome.every((v, i) => Math.abs(v - oi[i]) < 0.15) || !as.taxRate.every((v, i) => Math.abs(v - tx[i]) < 0.015) || !same(pe.multiple, X.MULT) || !same(ev.multiple, X.EVM);
  const changed = numbersChanged || pe.why !== W.pe || ev.why !== W.ev || as._otherIncomeWhy !== W.oi || as._taxWhy !== W.tax;
  if (changed) {
    as.otherIncome = oi; as.taxRate = tx; as._otherIncomeWhy = W.oi; as._taxWhy = W.tax; pe.multiple = { ...X.MULT }; ev.multiple = { ...X.EVM }; pe.why = W.pe; ev.why = W.ev;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  }
  return { changed, numbersChanged, X };
}

function syncMult() {
  let any = false, r;
  for (let i = 0; i < 8; i++) {
    r = syncOnce();
    if (!r.changed) break;
    any = true;
    execSync('node src/model.js GODFRYPHLP', { cwd: ROOT, stdio: 'ignore' });
  }
  if (r.changed) throw new Error('GODFRYPHLP.mult: did not converge');
  console.log(`GODFRYPHLP.mult: ${any ? 'updated' : 'unchanged'}. otherIncome ${JSON.stringify(r.X.oiAddBack.map(v => Math.round(v * 10) / 10))}, tax ${JSON.stringify(r.X.taxDerived.map(v => Math.round(v * 100) / 100))}, P/E ${JSON.stringify(r.X.MULT)}, EV/EBITDA ${JSON.stringify(r.X.EVM)}`);
  return { changed: false }; // model already rebuilt inside the loop
}

module.exports = { syncMult };
if (require.main === module) syncMult();
