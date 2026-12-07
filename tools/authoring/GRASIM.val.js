// Grasim Industries: valuation derivations (house rules, PLAYBOOK §4 and §7c) and the sync of the SOTP parts into
// assumptions.json. As of 30-Sep-2026.
// 1) Fibre / chemicals / textiles multiple (EV/EBITDA): Grasim's own share price cannot isolate these businesses (it is
//    ~90% listed stakes), so the level comes from the listed chlor-alkali and fibre set (RELIANCE.val.js method): each peer's
//    one-year-forward EV/EBITDA on weekly closes Apr-2021 to Mar-2025 (forward years FY22-FY26 all reported: no look-ahead),
//    trough years left out (forward EBITDA a loss or below half the best of the prior three years), median of the peers'
//    medians; sector move = median of the peers' trailing EV/EBITDA at the 30-Sep-2026 close vs their own five-year median
//    (Screener 'EV Multiple'), distorted peers excluded. Base = level x (1 + move), nearest half-turn; bull = level;
//    bear = median of the peers' 25th percentiles x (1 + move).
// 2) Listed stakes at the 30-Sep-2026 NSE close less 20% (PLAYBOOK §7c), net of their book value, which the engine already
//    counts inside treasury (investments at book).
// 3) New businesses: Birla Opus at invested capital (RELIANCE new-energy precedent; MOSL 2x in bull), Birla Pivot on EV/sales
//    (ETERNAL Hyperpure precedent 0.5x / 1x / 0.2x), plus the present value of losses still to come until break-even (§7c).
// Usage: node tools/authoring/GRASIM.val.js (also run by GRASIM.js)
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..'), ASOF = '2026-09-30';
const RD = path.join(ROOT, 'data', 'raw', 'GRASIM', 'research'), FILE = path.join(RD, 'assumptions.json');
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = a => { const s = a.filter(x => x != null && isFinite(x)).sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const half = x => Math.round(x * 2) / 2;
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lastFy = d => { const y = +d.slice(0, 4); return d >= `${y}-05-30` ? y : y - 1; };
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;

function fwdEv(sym, from = '2021-04-01', to = '2025-03-31') {
  const S = scr(sym), pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'];
  const by = (t, row) => Object.fromEntries(t.periods.map((p, i) => [p, t.rows[row]?.[i]]).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
  const sch = (sec, a, b) => Object.fromEntries(Object.entries(S.schedules?.[sec]?.[a]?.[b] || {}).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
  const E = by(pl, 'Operating Profit'), eps = by(pl, 'EPS in Rs'), np = by(pl, 'Net Profit'), pfe = sch('profit-loss', 'Net Profit', 'Profit for EPS');
  const bor = by(bs, 'Borrowings'), inv = by(bs, 'Investments'), cash = sch('balance-sheet', 'Other Assets', 'Cash Equivalents'), nci = sch('balance-sheet', 'Other Liabilities', 'Non controlling int');
  const trough = fy => { const pk = Math.max(...[1, 2, 3].map(j => E[fy - j]).filter(v => v != null)); return !(E[fy] > 0) || E[fy] < 0.5 * pk; };
  const ser = S.charts.price.Price.filter(([d]) => d >= from && d <= to).map(([d, px]) => {
    const fy = fyOf(d), L = lastFy(d), sh = (pfe[L] ?? np[L]) / eps[L], net = (cash[L] || 0) + (inv[L] || 0) - (bor[L] || 0) - (nci[L] || 0);
    return [d, fy, (px * sh - net) / E[fy]]; }).filter(([, fy, x]) => E[fy] > 0 && isFinite(x));
  const kept = ser.filter(([, fy]) => !trough(fy)), v = kept.map(x => x[2]);
  return { sym, med: v.length ? pct(v, 0.5) : null, p25: v.length ? pct(v, 0.25) : null, n: kept.length, troughs: [...new Set(ser.filter(([, fy]) => trough(fy)).map(([, fy]) => `FY${String(fy).slice(2)}`))] };
}
function move(sym, P) {
  const S = scr(sym), f = (c, k) => (S.charts?.[c]?.[k] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]);
  const ev5 = pct(f('evEbitda', 'EV Multiple'), 0.5), pe5 = pct(f('pe', 'Price to Earning'), 0.5);
  return { ev: P.evEbitda, ev5, evMove: (P.evEbitda / ev5 - 1) * 100, pe: P.pe, pe5, peMove: (P.pe / pe5 - 1) * 100 };
}
const SET = ['GUJALKALI', 'DCMSHRIRAM', 'EPIGRAL', 'DCW', 'TATACHEM', 'CENTENKA', 'CHEMPLASTS'];
const EXCL = { CHEMPLASTS: 'Chemplast Sanmar: EBITDA a loss or below half its peak in every forward year FY23-FY26 (PVC price collapse), so no usable history; its trailing EV/EBITDA (48.6x on depressed EBITDA, +71% vs median) is distorted.' };
const NAMES = { GUJALKALI: 'Gujarat Alkalies', DCMSHRIRAM: 'DCM Shriram', EPIGRAL: 'Epigral', DCW: 'DCW', TATACHEM: 'Tata Chemicals', CENTENKA: 'Century Enka', CHEMPLASTS: 'Chemplast Sanmar' };
const PEERS = peersAsOf(['GRASIM', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const rows = SET.map(sym => ({ sym, name: NAMES[sym], ...fwdEv(sym), ...move(sym, P[sym]), excluded: !!EXCL[sym] }));
const used = rows.filter(r => !r.excluded);
const LEVEL = medOf(used.map(r => r.med)), P25 = medOf(used.map(r => r.p25));
const MOVE = medOf(used.map(r => r.evMove)), MOVE_PE = medOf(used.map(r => r.peMove)), MOVE_ALL = medOf(rows.map(r => r.evMove));
const CHLOR = ['GUJALKALI', 'DCMSHRIRAM', 'EPIGRAL', 'DCW'], MOVE_CHLOR = medOf(used.filter(r => CHLOR.includes(r.sym)).map(r => r.evMove));
const MULT = { base: half(LEVEL * (1 + MOVE / 100)), bull: half(LEVEL), bear: half(P25 * (1 + MOVE / 100)) };

// 2) Listed stakes (company.json stakes; ABCL incl. the Jun-2026 allotment)
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')), ST = C.stakes, DISC = 0; // stakes at full market; one holding-company discount on the whole look-through value (PLAYBOOK §4, GODREJIND)
const abclNew = ST.ABCAPITAL.addedJun26Cr / ST.ABCAPITAL.addedPrice;
const LISTED = [
  { sym: 'ULTRACEMCO', name: 'UltraTech Cement', shares: ST.ULTRACEMCO.shares, book: ST.ULTRACEMCO.bookMar26, pct: '56.11%' },
  { sym: 'ABCAPITAL', name: 'Aditya Birla Capital', shares: ST.ABCAPITAL.sharesMar26 + abclNew, book: ST.ABCAPITAL.bookMar26 + ST.ABCAPITAL.addedJun26Cr, pct: '52.30% fully diluted' },
  { sym: 'HINDALCO', name: 'Hindalco', shares: ST.HINDALCO.shares, book: ST.HINDALCO.bookMar26, pct: '3.92%' },
  { sym: 'IDEA', name: 'Vodafone Idea', shares: ST.IDEA.shares, book: ST.IDEA.bookMar26, pct: '3.06%' },
  { sym: 'ABFRL', name: 'Aditya Birla Fashion & Retail', shares: ST.ABFRL.shares, book: ST.ABFRL.bookMar26, pct: '8.00%' },
  { sym: 'ABLBL', name: 'Aditya Birla Lifestyle Brands', shares: ST.ABLBL.shares, book: ST.ABLBL.bookMar26, pct: '8.00%' },
].map(s => ({ ...s, px: CL[s.sym], mv: s.shares * CL[s.sym] }));
LISTED.forEach(s => { s.net = s.mv * (1 - DISC); s.adj = s.net - s.book; s.adj20 = s.mv * 0.8 - s.book; });
const listedMv = LISTED.reduce((t, s) => t + s.mv, 0);

// 3) New businesses: build per scenario (same deltas the engine applies), PV of losses from 1-Oct-2026 to break-even
const AS = JSON.parse(fs.readFileSync(FILE, 'utf8')), NB = AS.nbBuild, nbSeg = AS.segments.find(s => s.key === 'nb');
const KE = AS.dcf.rf + AS.dcf.beta * AS.dcf.erp, H1LOSS = -450; // Q1FY27 -225 + Q2 assumed at the same level
const nbPath = k => { const d = AS.scenarios[k]?.segments?.nb || {}; let r = nbSeg.base; return AS.years.map((y, i) => { r *= 1 + (nbSeg.growth[i] + (d.growthDelta || 0)) / 100; return { y, rev: r, e: r * (nbSeg.marginPct[i] + (d.marginDelta || 0)) / 100 }; }); };
const pvLoss = k => { const p = nbPath(k); let pv = 0; p.forEach((r, i) => { const loss = Math.min(0, i === 0 ? r.e - H1LOSS : r.e), t = i === 0 ? 0.25 : i + 0.0; pv += loss / Math.pow(1 + KE / 100, t); }); return pv; };
const PV = { base: pvLoss('base'), bull: pvLoss('bull'), bear: pvLoss('bear') };
// Broker-anchored revenue multiples (SWIGGY/ETERNAL precedent): paints MOSL 3x, Choice 2.5x, ICICI Sec 5x FY28E sales -> median 3x
// (bull 5x, bear 1x = roughly the capital put in); B2B MOSL 1x, ICICI Sec 1.5x -> 1x (bull 1.5x, bear 0.5x = our Hyperpure multiple
// in ETERNAL). Revenue per scenario scales with the engine's new-business path.
const sepOf = k => { const p = nbPath(k); return (p[1].rev + p[2].rev) / 2; }, nbScale = k => sepOf(k) / sepOf('base');
const sepPaints = (NB.paints[1] + NB.paints[2]) / 2, sepB2b = (NB.b2b[1] + NB.b2b[2]) / 2;
const OPUS_X = { base: 3, bull: 5, bear: 1 }, PIVOT_X = { base: 1, bull: 1.5, bear: 0.5 }, OPUS_CAP = C.paintsInvestment.plannedCr;
const STREET_X = { paints: [['MOSL', 3], ['Choice', 2.5], ['ICICI Sec', 5]], b2b: [['MOSL', 1], ['ICICI Sec', 1.5]] };
// FY28E dividends from listed stakes: half sits inside Sep-27E net cash, but the 30-Sep-2026 prices already include them
const UTDPS27 = 117, HINDDPS = 5, divFy28 = (UTDPS27 * ST.ULTRACEMCO.shares + HINDDPS * ST.HINDALCO.shares) * (1 - AS.taxRate[1] / 100), DIVADJ = -0.5 * divFy28;

// 4) Holding-company discount at each quarter-end since Jun-2021 (house method, GODREJIND.ctx.js): Grasim's market value vs
// its look-through value on our SOTP conventions: listed stakes at market (no haircut), fibre + chemicals (+ textiles and
// insulators from FY26) at ${MULT.base}x the last reported year's segment EBITDA (results public by end-May), Birla Opus at
// invested cost before its revenue was reported and at our SOTP revenue multiples after (FY25 combined paints + B2B revenue
// x the FY26 blended multiple from Jun-2025; FY26 split at 3x / 1x from Jun-2026), less standalone net debt (company
// figures at March year-ends, straight line in between; Jun-26 actual).
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual, HH = C.holdcoHistory;
const segFy = fy => SG.find(a => a.fy === fy);
const lastFyRep = d => { const y = +d.slice(0, 4), md = d.slice(5); return 'FY' + String(md >= '05-31' ? y : y - 1).slice(2); };
const opsEb = fy => { const a = segFy(fy); return a.vsfEbitda + a.chemEbitda + (a.othEbitda || 0); };
const nbAt = fy => { if (fy === 'FY26') return OPUS_X.base * NB.paints0 + PIVOT_X.base * NB.b2b0; if (fy === 'FY25') return HH.nbRevFY25 * (OPUS_X.base * NB.paints0 + PIVOT_X.base * NB.b2b0) / (NB.paints0 + NB.b2b0); return null; };
const opusCost = d => { const t0 = Date.parse('2021-03-31'), t1 = Date.parse('2025-03-31'), t = Date.parse(d); return HH.opusCostEnd * Math.max(0, Math.min(1, (t - t0) / (t1 - t0))); };
const ndAt = d => { if (HH.netDebt[d] != null) return HH.netDebt[d]; const y = +d.slice(0, 4), m = +d.slice(5, 7); if (m === 3) return HH.netDebt[`${y}-03-31`]; const a = HH.netDebt[`${y}-03-31`] ?? HH.netDebt['2022-03-31'], b = HH.netDebt[`${y + 1}-03-31`] ?? a; return a + (b - a) * (m - 3) / 12; };
const atPx = (sym, d) => { const ser = scr(sym).charts.price.Price; let v = null; for (const [x, p] of ser) { if (x <= d) v = p; else break; } return v; };
const grSh = d => (d < '2024-01-31' ? HH.sharesPreRights : C.shares.total), abSh = d => (d < '2024-03-31' ? HH.abclSharesPre : d < '2026-06-23' ? ST.ABCAPITAL.sharesMar26 : LISTED[1].shares);
const stakesAt = d => ST.ULTRACEMCO.shares * atPx('ULTRACEMCO', d) + abSh(d) * atPx('ABCAPITAL', d) + ST.HINDALCO.shares * atPx('HINDALCO', d) + ST.IDEA.shares * atPx('IDEA', d) + ST.ABFRL.shares * atPx('ABFRL', d) + (d >= '2025-06-30' ? ST.ABLBL.shares * atPx('ABLBL', d) : 0);
const discRow = (d, gp, listed, nd) => { const fy = lastFyRep(d), ops = MULT.base * opsEb(fy), nb = nbAt(fy) ?? opusCost(d), mc = gp * grSh(d), ltv = listed + ops + nb - nd; return { d, gp, mc, listed, ops, nb, nd, ltv, disc: (1 - mc / ltv) * 100 }; };
const QE = []; for (let y = 2021; y <= 2026; y++) for (const m of ['03-31', '06-30', '09-30', '12-31']) { const d = `${y}-${m}`; if (d >= '2021-06-30' && d <= '2026-06-30') QE.push(d); }
const DH = QE.map(d => discRow(d, atPx('GRASIM', d), stakesAt(d), ndAt(d)));
const DNOW = discRow(ASOF, CL.GRASIM, listedMv, HH.netDebt['2026-06-30'] - HH.utDivAug26AfterTax);
const DMED = medOf(DH.map(r => r.disc)), DRECENT = DH.filter(r => r.d >= HH.regimeFrom), DMED_R = medOf(DRECENT.map(r => r.disc));
const HDISC = { base: Math.round(DMED_R), bull: Math.round(Math.min(DNOW.disc, DMED_R)), bear: Math.round(Math.max(DMED, DMED_R)) };

function syncVal() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), r0 = v => Math.round(v), n0 = v => Math.round(v).toLocaleString('en-IN');
  const MF = path.join(ROOT, 'data', 'models', 'GRASIM.json'), MM = fs.existsSync(MF) ? JSON.parse(fs.readFileSync(MF, 'utf8')) : null;
  const oldDisc = k => (as.valuation.parts.find(p => /holding-company discount/.test(p.name))?.adj?.[k]) || 0;
  const eqOf = k => { if (!MM) return 0; const sh = MM.forecast.F.shares; return k === 'base' ? MM.forecast.dcf.sotp.equity : MM.forecast.scenarios[k].blend.methods[0].value * sh; };
  const LTV = k => eqOf(k) - oldDisc(k);
  const of = f => ({ base: r0(f('base')), bull: r0(f('bull')), bear: r0(f('bear')) }), roll = ['FY28E', 'FY29E', 0.5];
  const segPart = (name, seg, note) => ({ name, seg, field: 'adjEbitda', year: 'Sep-28E', roll, metricLabel: 'Sep-28E EBITDA x EV/EBITDA', multiple: { ...MULT }, note });
  const mnote = `Chlor-alkali and fibre set (${used.map(r => r.name).join(', ')}): median one-year-forward EV/EBITDA ${LEVEL.toFixed(1)}x (Apr-2021 to Mar-2025, troughs left out) x the set's ${MOVE.toFixed(1)}% move at 30-Sep-2026.`;
  const next = [
    segPart('Cellulosic fibres (VSF + CFY)', 'vsf', mnote),
    segPart('Chemicals (chlor-alkali, derivatives, specialty)', 'chem', 'Same set and multiple as the fibre business.'),
    segPart('Textiles and insulators', 'oth', 'Same multiple; small (~Rs200 cr EBITDA).'),
    { name: 'Less: brand royalty to the promoter, capitalised', unalloc: true, year: 'Sep-28E', roll, metricLabel: '0.25% of revenue x the same multiple', multiple: { ...MULT }, note: 'Paid to Birla Group Holdings from Jun-2026.' },
    { name: 'Birla Opus (paints) on EV/sales', adj: of(k => OPUS_X[k] * sepPaints * nbScale(k)), metricLabel: `Sep-28E paints revenue Rs${n0(sepPaints)} cr x ${OPUS_X.base}x (bull ${OPUS_X.bull}x, bear ${OPUS_X.bear}x)`, note: 'Broker-anchored: median of disclosed paints multiples (MOSL 3x, Choice 2.5x, ICICI Sec 5x FY28E sales). Bear 1x is about the ~Rs10,000 cr put in.' },
    { name: 'Birla Pivot (B2B) on EV/sales', adj: of(k => PIVOT_X[k] * sepB2b * nbScale(k)), metricLabel: `Sep-28E B2B revenue Rs${n0(sepB2b)} cr x ${PIVOT_X.base}x (bull ${PIVOT_X.bull}x, bear ${PIVOT_X.bear}x)`, note: 'Broker-anchored (MOSL 1x, ICICI Sec 1.5x); bear 0.5x = our multiple for Hyperpure (ETERNAL).' },
    { name: 'Less: PV of new-business losses until break-even', adj: of(k => PV[k]), metricLabel: 'Paints + B2B EBITDA losses from Oct-2026 (our build), discounted at 12.5%', note: 'House rule for start-up losses (PLAYBOOK 7c).' },
    ...LISTED.map(s => ({ name: `${s.name} (${s.pct}) at market, net of book`, adj: of(() => s.adj), metricLabel: `${s.shares.toFixed(2)} cr shares x Rs${s.px} = Rs${n0(s.mv)} cr, less Rs${n0(s.book)} cr book already in net cash`, note: s.sym === 'ABCAPITAL' ? 'Book incl. the Rs2,880 cr paid in Jun-2026, which the Mar-26 balance sheet does not show.' : 'Book value at Mar-26 (AR FY26 notes 2.4-2.5).' })),
    { name: 'Net cash incl. investments at book, Sep-27E', netCash: true, year: 'Sep-27E', roll: ['FY27E', 'FY28E', 0.5], metricLabel: 'Half Mar-27E + half Mar-28E: cash + investments at book - borrowings', note: 'Includes the listed stakes at book (offset above), Aditya Birla Renewables at cost, JVs and liquid funds.' },
    { name: 'Less: FY28E dividends from listed stakes inside that net cash', adj: of(() => DIVADJ), metricLabel: 'Half of UltraTech (~Rs117/share) and Hindalco (Rs5) dividends after tax', note: 'Their 30-Sep-2026 prices already carry these dividends.' },
    { name: 'Less: holding-company discount', adj: of(k => -HDISC[k] / 100 * LTV(k)), metricLabel: `Discount x look-through value (base ${HDISC.base}%, bull ${HDISC.bull}%, bear ${HDISC.bear}%)`, note: `Derived from Grasim's own discount to its look-through value at ${DH.length} quarter-ends since Jun-2021 (see Valuation).` },
  ];
  const changed = JSON.stringify(as.valuation.parts) !== JSON.stringify(next);
  if (changed) { as.valuation.parts = next; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`GRASIM.val: ${changed ? 'updated' : 'unchanged'}. Multiple ${JSON.stringify(MULT)} (level ${LEVEL.toFixed(2)}, move ${MOVE.toFixed(1)}%), listed MV Rs${n0(listedMv)} cr, PV losses ${JSON.stringify(of(k => PV[k]))}`);
  return { changed };
}

module.exports = { DH, DNOW, DMED, DMED_R, DRECENT, HDISC, discRow, opsEb, lastFyRep, ASOF, SET, EXCL, NAMES, rows, used, LEVEL, P25, MOVE, MOVE_PE, MOVE_ALL, MOVE_CHLOR, CHLOR, MULT, LISTED, listedMv, DISC, PV, nbPath, sepB2b, sepPaints, nbScale, STREET_X, PIVOT_X, OPUS_X, OPUS_CAP, DIVADJ, divFy28, UTDPS27, KE, P, PEERS, CL, syncVal, medOf, pct, half };
if (require.main === module) {
  rows.forEach(r => console.log(r.sym, r.med?.toFixed(1), r.p25?.toFixed(1), r.n, r.troughs.join('/'), 'ev', r.ev, r.ev5?.toFixed(1), r.evMove.toFixed(1)));
  console.log('LEVEL', LEVEL.toFixed(2), 'P25', P25.toFixed(2), 'MOVE', MOVE.toFixed(2), 'PE move', MOVE_PE.toFixed(1), 'all', MOVE_ALL.toFixed(1), 'chlor', MOVE_CHLOR.toFixed(1), JSON.stringify(MULT));
  LISTED.forEach(s => console.log(s.sym, s.shares.toFixed(3), s.px, Math.round(s.mv), Math.round(s.adj)));
  console.log('PV', JSON.stringify(PV), 'divadj', Math.round(DIVADJ));
  DH.forEach(r => console.log(r.d, Math.round(r.mc), Math.round(r.listed), Math.round(r.ops), Math.round(r.nb), Math.round(r.nd), Math.round(r.ltv), r.disc.toFixed(1)));
  console.log('NOW', Math.round(DNOW.mc), Math.round(DNOW.listed), Math.round(DNOW.ops), Math.round(DNOW.nb), Math.round(DNOW.nd), Math.round(DNOW.ltv), DNOW.disc.toFixed(1), 'med', DMED.toFixed(1), 'recent', DMED_R.toFixed(1), JSON.stringify(HDISC));
  syncVal();
}
