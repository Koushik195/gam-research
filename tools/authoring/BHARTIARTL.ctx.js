// ===================== TELECOM PEER SET (B48, set by BHARTIARTL on 03-Dec-2026; IDEA, INDUSTOWER, BHARTIHEXA, TATACOMM match it) =====================
// Street: EV/EBITDA on FY28E for telecom (SOTP for Bharti). Sector move = median of the usable peers' trailing EV/EBITDA at the
// 30-Sep-2026 close vs their own five-year median (Screener 'EV Multiple', 30-Sep-2021 to 30-Sep-2026), excluding the company itself
// (tools/authoring/sector-factor.js --metric ev). P/E analogue shown as a sensitivity only.
//   Natural set: BHARTIARTL, IDEA, INDUSTOWER, TATACOMM, BHARTIHEXA.
//   Excluded as distorted: IDEA - losses in every quarter except Q4FY26, when a Rs57,595 cr other-income write-back on the AGR /
//     government-dues relief turned a loss into a Rs51,970 cr profit; its EV moves with government dues being written back or
//     converted to equity (Apr-2025), not with the market's view, so neither its P/E (no positive history) nor its EV/EBITDA
//     move (-4.9%) measures a sector re-rating.
//   Sensitivity only: BHARTIHEXA (listed 12-Apr-2024, no five-year history; since-Oct-2024 window -25.8%).
//   Thin-peer widening (PLAYBOOK §7c / brief): with IDEA out, only INDUSTOWER and TATACOMM remain for a non-Bharti name, so the
//     set is widened to the next-closest group the market uses: the exchange industry 'Telecom - Services' (Screener sector path,
//     BSE/NSE classification), which adds RAILTEL (Telecom - Services > Other Telecom Services). HFCL/Tejas/STL are telecom
//     EQUIPMENT makers (different industry, not in our data) and are not used.
//   FINAL SET used for the five-year move: BHARTIARTL, INDUSTOWER, TATACOMM, RAILTEL (exclude yourself; IDEA excluded; BHARTIHEXA
//     sensitivity only). Moves at 30-Sep-2026 (EV/EBITDA, five-year): BHARTIARTL -7.6% (9.7x vs 10.5x), INDUSTOWER +4.9%
//     (6.4x vs 6.1x), TATACOMM -8.2% (11.2x vs 12.2x), RAILTEL -7.8% (20.1x vs 21.8x); IDEA -4.9% (excluded).
//     Factors: BHARTIARTL (ex-self: INDUSTOWER, TATACOMM, RAILTEL) -7.8%; INDUSTOWER (ex-self) -7.8%; TATACOMM (ex-self) -7.6%;
//     RAILTEL/IDEA/BHARTIHEXA/others outside or excluded: all four names -7.7%.
//   Sensitivity sub-sets for BHARTIARTL: INDUSTOWER+TATACOMM only -1.65%; incl. IDEA -6.35%; P/E analogue (INDUSTOWER +7.0%,
//     TATACOMM +29.0%, RAILTEL -7.5%) +7.0%.
//   Since-Oct-2024 window (for BHARTIHEXA's own report, IPO months skipped): INDUSTOWER +3.2%, TATACOMM -11.5%, RAILTEL -21.9%,
//     BHARTIARTL (run it), IDEA -8.0% (excluded) - run sector-factor.js --from <your window start> on the final set.
const { TELECOM_SET } = require('./BHARTIARTL.peers'); // the same object, kept in a small file to avoid a circular require
// ===================== end of telecom peer set =====================

// Bharti Airtel initiation: shared context for the Part B files. Loads the research JSONs, the built model and the valuation
// derivations (BHARTIARTL.val.js), checks the segment bridge, and computes sensitivities, cross-checks and our own DCF once.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const VAL = require('./BHARTIARTL.val');
const SY = require('./BHARTIARTL.sync');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BHARTIARTL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BHARTIARTL.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const lk = v => `₹${(v / 1e5).toFixed(2)} lakh cr`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const { medOf, half, MULT, STAKES, ND, MOVE, CORE } = VAL;
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const A26 = yr('FY26'), Q1 = SQ.at(-1), Q1Y = SQ.find(q => q.q === 'Q1FY26');
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E
const seg = k => F.seg[k];
const KEYS = ['mob', 'home', 'dth', 'ab', 'pas', 'afr', 'elim'];
const SEGNAME = { mob: 'India mobile', home: 'Homes', dth: 'Digital TV', ab: 'Airtel Business', pas: 'Indus Towers', afr: 'Africa', elim: 'Eliminations' };

// 1) bridge: company-basis segment EBITDA - unallocated = model (Screener-basis) EBITDA
const coEbitda = F.years.map((_, i) => KEYS.reduce((s, k) => s + seg(k).adjEbitda[i], 0));
F.years.forEach((y, i) => { if (Math.abs(coEbitda[i] - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`BHARTIARTL EBITDA bridge ${y}`); });

// 2) SOTP pieces and sensitivities
const SP = V.sotp.parts, part = re => SP.find(p => re.test(p.name)), val = re => part(re).value;
const E = Object.fromEntries(['mob', 'home', 'dth', 'ab', 'pas', 'afr'].map(k => [k, sep(seg(k).adjEbitda)]));
const EI = E.mob * (1 - VAL.HEXA_SHARE) + E.home + E.dth + E.ab; // India ex Indus, ex Hexacom, Sep-28E
const NDS = -val(/^Less: India net debt/), NXT = -val(/Carlyle/);
const STK = STAKES.afr.value + STAKES.indus.value + STAKES.hexa.value;
const sotpAt = ({ m = MULT.base, disc = VAL.DISC, nd = 0 } = {}) => Math.round((EI * m + STK * (1 - disc) - NXT - NDS - nd) / shares);
const B = SY.bridge(M, AS, VAL);
const ndCons = NDS + ND.africaJun26 + ND.indusMar26 + ND.hexaMar26; // consolidated net debt incl. leases, Sep-27E (subsidiaries held at latest)

// 3) own consolidated forward EV/EBITDA (group cross-check, house-style median x the same sector move)
const OWN = VAL.ownFwdEv(M), GM = half(OWN.med * (1 + MOVE / 100));
const groupEv = Math.round((GM * sep(F.ebitda) - ndCons - ND.nciJun26) / shares);
const groupEvAt = m => Math.round((m * sep(F.ebitda) - ndCons - ND.nciJun26) / shares);
const fwdNow = OWN.last[2]; // forward EV/EBITDA at the last weekly close before the as-of date
const sotpIndiaAtGroupMedian = sotpAt({ m: half(OWN.med * (1 + MOVE / 100)) });

// 4) own DCF: engine FCFF rows without its working-capital release ('other liabilities' include minorities and AGR provisions)
const ke = V.ke, w = V.wacc / 100, g = V.terminalGrowth / 100;
const dcfRows = V.rows.map((r, k) => { const dWc = F.owcPct / 100 * r.sales * (r.growth / (100 + r.growth)); return { ...r, dWc, fcffOwn: r.fcff + dWc }; });
const dcfClaims = -ndCons;
const dcfAt = (ww, gg) => { const pv = dcfRows.reduce((s, r, k) => s + r.fcffOwn / Math.pow(1 + ww, k + 0.5), 0); const tv = dcfRows.at(-1).fcffOwn * (1 + gg) / (ww - gg) / Math.pow(1 + ww, dcfRows.length); return { pv, tv, ev: pv + tv, eq: pv + tv + dcfClaims, ps: (pv + tv + dcfClaims) / shares * Math.pow(1 + ke / 100, 0.5) }; };
const DCF = dcfAt(w, g), dcfTp = Math.round(DCF.ps / 10) * 10;
const dcfSens = { ws: [-1, -0.5, 0, 0.5, 1].map(x => V.wacc + x), gs: [-1, -0.5, 0, 0.5, 1].map(x => V.terminalGrowth + x) };
dcfSens.grid = dcfSens.ws.map(ww => dcfSens.gs.map(gg => Math.round(dcfAt(ww / 100, gg / 100).ps / 10) * 10));

// 5) rating, implied multiples
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const impliedIndia = (price * shares - STK * (1 - VAL.DISC) + NXT + NDS) / EI; // India multiple the share price implies
const impliedPe = V.tp / sep(F.eps), impliedEvGroup = (V.tp * shares + ndCons + ND.nciJun26) / sep(F.ebitda);

// 6) street as it stood on 30-Sep-2026
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), medNamed = medOf(ST.filter(s => s.conf !== 'press-summary').map(s => s.tp));
const streetAt = { 'Motilal Oswal': sotpAt({ m: 12, disc: 0.25 }), 'PL Capital': sotpAt({ m: 12.2, disc: 0.25 }), 'Emkay Global': sotpAt({ m: 12, disc: 0.10 }), 'Axis Securities': sotpAt({ m: 9.86, disc: 0 }) };
const streetMult = sotpAt({ m: VAL.STREET_MED, disc: 0.25 });
const brokerAnchored = sotpAt({ m: VAL.STREET_MULT.base }); // brokers' 12x less the sector move (the previous base), sensitivity

module.exports = { TELECOM_SET, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, lk, shortDate, medOf, half, SA, SQ, QL, yr, A26, Q1, Q1Y,
  price, shares, mcap, sep, seg, KEYS, SEGNAME, coEbitda, SP, part, val, E, EI, NDS, NXT, STK, sotpAt, B, ndCons, VAL, SY, MULT, STAKES, ND, MOVE,
  OWN, GM, groupEv, groupEvAt, fwdNow, sotpIndiaAtGroupMedian, dcfRows, dcfClaims, DCF, dcfTp, dcfSens, ke, rating, buyBelow, sellAbove, impliedIndia, impliedPe, impliedEvGroup,
  ST, medTp, medNamed, streetAt, streetMult, brokerAnchored, CORE };

if (require.main === module) {
  console.log('tp', V.tp, rating, 'upside', n1(V.upside), 'bull/bear', SC.bull.tp, SC.bear.tp, 'EI', Math.round(EI), 'E', JSON.stringify(Object.fromEntries(Object.entries(E).map(([k, v]) => [k, Math.round(v)]))));
  console.log('check sotpAt', sotpAt(), 'vs', Math.round(V.sotp.equity / shares), 'streetMult', streetMult, 'streetAt', JSON.stringify(streetAt), 'impliedIndia', n1(impliedIndia));
  console.log('OWN', n1(OWN.med), 'GM', GM, 'groupEv', groupEv, 'fwdNow', n1(fwdNow), 'sotp@groupMedian', sotpIndiaAtGroupMedian, 'DCF', dcfTp, 'pv', n0(DCF.pv), 'tv', n0(DCF.tv), 'claims', n0(dcfClaims));
  console.log('medTp', medTp, 'medNamed', medNamed, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'impliedPe', n1(impliedPe), 'impliedEvGroup', n1(impliedEvGroup), 'ndCons', n0(ndCons));
}
