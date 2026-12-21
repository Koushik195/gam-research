// The Phoenix Mills: cross-checks (NAV on cap rates at 1.0x; P/B) and the sync of derived numbers into assumptions.json.
//   node tools/authoring/PHOENIXLTD.ctx2.js          prints the derivation and says if assumptions.json has drifted
//   node tools/authoring/PHOENIXLTD.ctx2.js --sync   writes the multiple, the CPP line and the tax-plus-minorities rate
// Cross-checks are shown in their own tables and are never weighted into the target.
const X = require('./PHOENIXLTD.ctx');
const { fs, path, RD, C, D, F, V, AS, price, shares, n0, n1, n2, pc1, half, medOf, pct, sep, OWN, MULT, sectorMv, SENSMV, CPP, CPP_ADJ, cppKept, ebSep, ndSep, NCI, evRows, opBy, k, tpAt, up, ratingFor, rental, bsBy, fyOf, S, CL, ASOF, FROM, taxWant, shortName, evStat, CORE } = X;

// ---- A) NAV on capitalisation rates, at 1.0x (our arithmetic; yardsticks from Motilal Oswal 29-Jul-2026: malls 6.5-7.5%,
//      offices 7-8%, hotels 15-18x EV/EBITDA; flats from ICICI Direct 3-Aug-2026). Phoenix's share of each asset.
const malls = C.malls.rows, isCpp = r => /CPP/.test(r.partner);
const mallShare = malls.reduce((s, r) => s + r.ebitdaFY26 * (isCpp(r) ? 100 : r.own) / 100, 0) / malls.reduce((s, r) => s + r.ebitdaFY26, 0); // ISMDPL malls at 100%: the unpaid price is deducted below
const existShare = (rental[1].existing + rental[2].existing) / (rental[1].total + rental[2].total); // rent from malls open today, Sep-28E
const eb = key => sep(F.seg[key].adjEbitda);
const NAVP = { mallCap: 7, officeCap: 7.5, hotelX: 16.5, officeShare: 0.9, hotelShare: 0.75, resi: 2085, cwip: 3879, capexToSep: AS.capex[0] + AS.capex[1] + AS.capex[2] / 2, projNci: 680.3 + 278.4 + 37.5 };
const navOf = (mallCap = NAVP.mallCap, officeCap = NAVP.officeCap, hotelX = NAVP.hotelX) => {
  const rows = [
   ['Malls open today', `Sep-28E EBITDA ₹${n0(eb('retail') * existShare)} cr at a ${mallCap}% cap rate × ${n1(mallShare * 100)}% (Phoenix's share, CPP's stake counted as bought)`, eb('retail') * existShare / (mallCap / 100) * mallShare],
   ['Offices', `Sep-28E EBITDA ₹${n0(eb('office'))} cr at a ${officeCap}% cap rate × ~90% share (our estimate)`, eb('office') / (officeCap / 100) * NAVP.officeShare],
   ['Hotels', `Sep-28E EBITDA ₹${n0(eb('hotel'))} cr × ${hotelX}x × ~75% share (The St. Regis is 73% owned)`, eb('hotel') * hotelX * NAVP.hotelShare],
   ['Flats', 'ICICI Direct\'s value of the residential business, Phoenix\'s share (3-Aug-2026)', NAVP.resi],
   ['Projects not yet open, at cost', `Work in progress ₹${n0(NAVP.cwip)} cr at Mar-2026 + capex to Sep-28E ₹${n0(NAVP.capexToSep)} cr, less partners' book of ₹${n0(NAVP.projNci)} cr in the project companies`, NAVP.cwip + NAVP.capexToSep - NAVP.projNci],
   ['Less: net debt at Sep-28E', 'Model forecast, before minorities (all of it charged to Phoenix)', -(ndSep - NCI)],
   ['Less: price still owed to CPP', `₹${n0(CPP.unpaid)} cr less CPP's profit share kept to Sep-28E (₹${n0(cppKept)} cr)`, -(CPP.unpaid - cppKept)],
  ];
  const total = rows.reduce((s, r) => s + r[2], 0); return { rows, total, perShare: total / shares };
};
const NAV = navOf(), NAV_HI = navOf(6.5, 7, 18), NAV_LO = navOf(7.5, 8, 15);
const ICICI_NAV = 1287 + 8, ICICI_PREM = 70, navPremNow = (price / NAV.perShare - 1) * 100;

// ---- B) P/B cross-check: price / next March book on every weekly close since 1-Apr-2021 × the realty P/B move, on
//      Sep-28E book. Forecast book is cut by the part of the CPP price above CPP's book as each tranche is paid (Ind AS
//      charges that excess to equity); FY26 book already carries tranche 1.
const excess = CPP.unpaid - CPP.nci26 - cppKept, tr = C.ismdpl.tranches.slice(1).map(t => t[1]), cumPaid = [tr[0], tr[0] + tr[1], tr[0] + tr[1] + tr[2]];
const bookAdj = cumPaid.map(c => -excess * c / CPP.unpaid);
const bv = {}; Object.entries(bsBy).forEach(([y, q]) => { bv[y] = q.nw / shares; }); F.years.forEach((y, i) => { bv[2000 + +y.slice(2, 4)] = (F.netWorth[i] + bookAdj[i]) / shares; });
const pbSer = S.charts.price.Price.filter(([d, v]) => d >= FROM && d < ASOF && v != null).concat([[ASOF, CL.PHOENIXLTD]]).map(([d, v]) => [d, +v / bv[fyOf(d)]]);
const pbV = pbSer.map(x => x[1]), kPb = 1 + SENSMV.pb / 100, bvSep = (bv[2028] + bv[2029]) / 2;
const r05 = x => Math.round(x * 20) / 20;
const PB = { med: pct(pbV, 0.5), p25: pct(pbV, 0.25), p75: pct(pbV, 0.75), now: pbV[pbV.length - 1], bvSep, mult: r05(pct(pbV, 0.5) * kPb), bookAdjSep: (bookAdj[1] + bookAdj[2]) / 2 };
PB.value = Math.round(PB.mult * bvSep / 5) * 5; PB.bull = Math.round(r05(PB.p75 * kPb) * bvSep / 5) * 5; PB.bear = Math.round(r05(PB.p25 * kPb) * bvSep / 5) * 5;

// ---- C) One more sensitivity: own median measured only since 1-Apr-2023 (after the Covid rebound years)
const post = evRows.filter(r => r.d >= '2023-04-01').map(r => r.m), OWN23 = medOf(post);
const SENS = [...X.SENS, X.sensRow('Own median since 1-Apr-2023 only, × the base move', sectorMv, OWN23)];
const anyFlip = SENS.some(r => r.rating !== SENS[0].rating);
const dcfM = X.mv('dcf'), dcfLessCpp = dcfM ? Math.round((dcfM.value + CPP_ADJ / shares) / 5) * 5 : null;

module.exports = { ...X, NAVP, navOf, NAV, NAV_HI, NAV_LO, mallShare, existShare, ICICI_NAV, ICICI_PREM, navPremNow, excess, bookAdj, bv, pbSer, PB, kPb, OWN23, SENS, anyFlip, dcfM, dcfLessCpp };

// ---- D) Sync into assumptions.json
const mvTxt = CORE.map(s => `${shortName(s)} ${pc1(evStat[s].move)}`).join(', ');
const deriv = `Own one-year-forward EV/EBITDA since 1-Apr-2021 (EV = market value + borrowings − cash − investments + minorities at book, + the price owed to CPP less its book from 24-Jul-2025; forward consolidated EBITDA; ${OWN.n} weekly closes; no trough year under the rule): median ${n1(OWN.med)}x, × the realty EV/EBITDA move vs five-year medians (${mvTxt}; median ${pc1(sectorMv)}; DLF, Godrej Properties and Sobha not usable on this metric) = ${n1(OWN.med * k)}x → ${MULT.base}x (bull ${MULT.bull}x = 75th percentile ${n1(OWN.p75)}x × move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
const AF = path.join(RD, 'assumptions.json'), a0 = JSON.parse(fs.readFileSync(AF, 'utf8')), parts = a0.valuation.parts;
const adjWant = { base: CPP_ADJ, bull: CPP_ADJ, bear: CPP_ADJ };
const drift = parts.slice(0, 4).some(p => ['base', 'bull', 'bear'].some(c => p.multiple[c] !== MULT[c])) || parts[5].adj.base !== CPP_ADJ || a0.taxRate.some((t, i) => Math.abs(t - taxWant[i]) > 0.005) || parts[0].note !== deriv;
if (process.argv.includes('--sync')) {
  parts.slice(0, 4).forEach((p, i) => { p.multiple = { ...MULT }; p.note = i ? 'Same multiple as the malls: Phoenix\'s own history is measured on consolidated EBITDA.' : deriv; });
  parts[5].adj = adjWant; parts[5].metricLabel = `Price still owed to CPP ₹${n0(CPP.unpaid)} cr, less CPP's minority at book ₹${n0(CPP.nci26)} cr (already in the line above), less CPP's profit share kept to Sep-28E ₹${n0(cppKept)} cr`;
  parts[5].note = 'AR FY26 note 58: three tranches (FY27, FY28, FY29) not recognised as a liability at 31-Mar-2026. The price is fixed, so the profit our model gives CPP until then stays with Phoenix (our estimate of the stake path).';
  a0.valuation.blend.methods[0].why = `Brokers value Phoenix as a sum of the parts on cap rates; Emkay states its sum as 25x Jun-28E EV/EBITDA. A broker NAV cannot be rebuilt for past dates, so we use EV/EBITDA: Sep-28E consolidated EBITDA × ${MULT.base}x, less net debt, minorities at book and the price still owed to CPP. ${deriv}`;
  a0.taxRate = taxWant; fs.writeFileSync(AF, JSON.stringify(a0, null, 1)); console.log('assumptions.json synced: multiple', MULT, 'CPP line', CPP_ADJ, 'tax + minorities', taxWant);
} else if (require.main === module) {
  NAV.rows.forEach(r => console.log(' ', r[0].padEnd(32), n0(r[2]).padStart(8), '|', r[1]));
  console.log('NAV', n0(NAV.total), 'per share', n0(NAV.perShare), 'hi', n0(NAV_HI.perShare), 'lo', n0(NAV_LO.perShare), 'price premium', n1(navPremNow), 'mall share', n1(mallShare * 100), 'existing share', n1(existShare * 100));
  console.log('P/B own med', n2(PB.med), 'p25', n2(PB.p25), 'p75', n2(PB.p75), 'now', n2(PB.now), 'move', n1(SENSMV.pb), 'mult', PB.mult, 'bvSep', n0(bvSep), 'value', PB.value, PB.bull, PB.bear, 'bookAdj', bookAdj.map(n0));
  SENS.forEach(r => console.log(' ', r.name.padEnd(52), n1(r.mv), r.m, r.tp, n1(r.up), r.rating));
  console.log('own since Apr-23', n2(OWN23), 'any rating flip', anyFlip, 'DCF', dcfM && n0(dcfM.value), 'less CPP', dcfLessCpp, '| drift', drift, '| TP', V.tp, n1(V.upside));
}
