/* ==================================================================================================================
   ICICI BANK METHOD NOTE (22-Dec-2026; as of 30-Sep-2026, Q1FY27 basis). Follows the large-four set note at the top of
   HDFCBANK.ctx.js (members, standalone basis, move per member, core-bank convention §5). Differences, and why:
   - BASIS SWITCH: data/raw/ICICIBANK/screener.json is now the STANDALONE fetch (22-Dec-2026); the consolidated copy is kept
     in data/raw/ICICIBANK/research/screener-consolidated.json. The lender engine must model the bank alone (subsidiaries at
     cost) for a sum of the parts, and Excel reads screener.json directly (a patch cannot switch basis). Effect on
     published peers: FEDERALBNK.bankset.js large-four row −20.17% → −20.10%; HDFCBANK.largeset.js already prefers
     standalone. ICICI's own move: −17.3% consolidated, −17.1% standalone.
   - CORE MEDIAN (HDFCBANK §5): forward core P/B (ICICIBANK.mult.js) = (price − listed insurers at market − other
     subsidiaries at their 30-Sep-2026 share of the price) ÷ (standalone book − investment in subsidiaries at cost).
     ICICI AMC (listed Dec-2025) and ICICI Securities (delisted Mar-2025) cannot be priced on every date, so their value
     (with the unlisted subsidiaries at the street's per-share values) is held at its as-of share of the price (15.6%).
   - SOTP: core bank × (Sep-28E standalone book − cost of subsidiaries); ICICI Pru Life ₹530, ICICI Lombard ₹2,000, ICICI
     AMC ₹3,080 (our published targets) × the bank's stakes; ICICI Securities, Home Finance, UK + Canada, PD, Venture at
     the median of PL's and JM's per-share values (19-Jul-2026); Pension Funds at cost; 15% holding discount on all
     subsidiaries (PL, the only broker that states one; JM 0% with the cost deducted, house §7c 20%: sensitivity rows).
     The engine has no SOTP method: value per share ÷ Sep-28E book is passed as the P/B multiple (ABCAPITAL precedent).
   ================================================================================================================== */
// ICICI Bank initiation: shared context for Part B. Loads research JSONs and the built model; computes the multiple
// derivation, the sum of the parts (base/bull/bear) and the street table.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const LS = require('./HDFCBANK.largeset');
const BS = require('./FEDERALBNK.bankset');
const MU = require('./ICICIBANK.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ICICIBANK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ICICIBANK.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'ICICI Bank performance reviews and investor presentations (Q4FY22-Q1FY27), Screener.in (standalone), GAM Research';
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, K = C.quarterlyKpis, SUB = C.subsidiaries, ST0 = SUB.stakes;

const price = M.price.last, sh = F.shares, mcap = price * sh;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const bvps26 = A.bvps[b], eps26 = A.eps[b], costPs = SUB.costBn.total * 100 / sh;
const ctiCo = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100;

// Large-four set move (excluding ICICI) and sensitivities
const SET = LS.setMove('ICICIBANK'), SET5 = LS.setMove('ICICIBANK', { five: true }), own = LS.bank('ICICIBANK');
const MID = BS.setMove('ICICIBANK'); // mid-size set (all four usable mid-size banks), sensitivity
const shortName = s => ({ HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', KOTAKBANK: 'Kotak Mahindra', AXISBANK: 'Axis Bank', SBIN: 'State Bank of India', FEDERALBNK: 'Federal Bank', AUBANK: 'AU Small Finance', CUB: 'City Union', KARURVYSYA: 'Karur Vysya' }[s] || s);
const r05 = v => Math.round(v * 20) / 20;
const fac = 1 + SET.move / 100;
// bull = the large-four de-rating reverses (own core median, no factor); bear = own lower quartile × the same move
const coreMult = { base: r05(MU.CORE21.med * fac), bull: r05(MU.CORE21.med), bear: r05(MU.CORE21.p25 * fac) };

// Sum of the parts (₹ per share), per case, on that case's own Sep-28E book
const sep28 = a => (a[1] + a[2]) / 2;
const bvCase = k => (k === 'base' ? F.bvps : SC[k].bvps);
const DISC = 15;
const listed = [
  { key: 'life', name: 'ICICI Prudential Life', stake: ST0.life, tp: 530, shares: MU.LIFE.shares, mkt: 'ICICIPRULI' },
  { key: 'lombard', name: 'ICICI Lombard General', stake: ST0.lombard, tp: 2000, shares: MU.GI.shares, mkt: 'ICICIGI' },
  { key: 'amc', name: 'ICICI Prudential AMC', stake: ST0.amc, tp: 3080, shares: MU.AMC.shares, mkt: 'ICICIAMC' },
];
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
listed.forEach(p => { p.ps = p.tp * p.shares * p.stake / 100 / sh; p.mktPs = closes[p.mkt] * p.shares * p.stake / 100 / sh; p.close = closes[p.mkt]; });
const unl = MU.UNLISTED.map(u => ({ ...u })), pension = { key: 'pension', name: 'ICICI Pension Funds (100%, at cost)', ps: MU.pensionPs };
const subsGross = [...listed, ...unl, pension].reduce((s, p) => s + p.ps, 0);
function sotp(k, opts = {}) {
  const bv28 = sep28(bvCase(k)), core28 = bv28 - costPs, m = opts.mult ?? coreMult[k], disc = opts.disc ?? DISC;
  const bank = m * core28, subsNet = subsGross * (1 - disc / 100), perShare = bank + subsNet;
  return { k, bv28, core28, mult: m, bank, subsGross, disc, discPs: subsGross * disc / 100, subsNet, perShare, implied: perShare / bv28, tp: Math.round(perShare / 10) * 10 };
}
const SOTP = { base: sotp('base'), bull: sotp('bull'), bear: sotp('bear') }, SB = SOTP.base;
const chk = (a, x, t) => { if (Math.abs(a - x) > 5e-4) console.warn(`ICICIBANK: ${t} should be ${x.toFixed(4)} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple;
['base', 'bull', 'bear'].forEach(k => chk(pbM[k], SOTP[k].implied, `P/B ${k} (SOTP ÷ Sep-28E book)`));
const sensRows = [
  ['Rule as written on the as-traded P/B (no core adjustment), whole price', MU.PB21.med * fac * SB.bv28],
  ['Core history with only the insurers deducted (AMC, I-Sec etc. then counted twice)', sotp('base', { mult: MU.COREINS.med * fac }).perShare],
  ['Five-year window (since 30-Sep-2021)', sotp('base', { mult: MU.CORE5.med * (1 + SET5.move / 100) }).perShare],
  ['No sector factor (own core median 1:1)', sotp('base', { mult: MU.CORE21.med }).perShare],
  ['Mid-size bank set\'s move instead (FEDERALBNK.bankset.js)', sotp('base', { mult: MU.CORE21.med * (1 + MID.move / 100) }).perShare],
  ['Holding discount 0% (JM)', sotp('base', { disc: 0 }).perShare],
  ['Holding discount 20% (house rule for listed stakes)', sotp('base', { disc: 20 }).perShare],
  ['Subsidiaries at 30-Sep market (listed) instead of our targets', SB.perShare + listed.reduce((s, p) => s + (p.mktPs - p.ps), 0) * (1 - DISC / 100)],
];
const fmPb = forwardMedianPb('ICICIBANK', M);
const fwdPbNow = price / F.bvps[1], trailPbNow = price / bvps26, pe27 = price / F.eps[0], pe28 = price / F.eps[1];
const coreNow = MU.nowCore[1];

// Rating from the house rule (never typed); street on 30-Sep-2026
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const STR = D.street.brokers, tps = STR.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = BS.med(tps);
const underwrite = Math.round(sotp('base', { mult: r05(MU.CORE21.med) }).perShare / 10) * 10; // value we would underwrite: own core median, no factor

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, b, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, Q1, K, SUB, LS, BS, MU,
  price, sh, mcap, mv, bvps26, eps26, costPs, ctiCo, SET, SET5, own, MID, shortName, coreMult, listed, unl, pension, subsGross, DISC, sotp, SOTP, SB, sensRows,
  fmPb, fwdPbNow, trailPbNow, pe27, pe28, coreNow, rating, buyBelow, sellAbove, ruleText, STR, tps, tpHi, tpLo, tpMed, underwrite };

if (require.main === module) {
  console.log({ core21: MU.CORE21, set: SET.move, setSyms: SET.syms, basis: SET.basis, set5: SET5.move, mid: MID.move, coreMult, subsGross, listed: listed.map(p => [p.key, p.ps.toFixed(1), p.mktPs.toFixed(1)]),
    SOTP: Object.fromEntries(Object.entries(SOTP).map(([k, s]) => [k, { bv28: s.bv28.toFixed(1), core28: s.core28.toFixed(1), bank: s.bank.toFixed(1), subsNet: s.subsNet.toFixed(1), perShare: s.perShare.toFixed(1), implied: s.implied.toFixed(4), tp: s.tp }])),
    tp: V.tp, upside: V.upside, rating, tpMed, underwrite, coreNow, fmPb: fmPb.median, sens: sensRows.map(r => [r[0], Math.round(r[1])]) });
  console.log(`node mk-asm.js ${SOTP.base.implied.toFixed(4)} ${SOTP.bull.implied.toFixed(4)} ${SOTP.bear.implied.toFixed(4)}`);
}
