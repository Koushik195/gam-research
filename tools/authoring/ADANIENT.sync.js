// Adani Enterprises: write the derived valuation inputs into assumptions.json, then rebuild with node src/model.js ADANIENT.
//  1) Elimination line held at its FY26 share of gross segment revenue (growth synced each year).
//  2) Segment multiples from ADANIENT.val.js; outside shareholders' share of the airports = −share x the same multiple.
//  3) Net debt at Sep-27E (company basis incl. shareholder loans) from our cash-flow bridge (half Mar-27E + half
//     Mar-28E). Why not the engine's own net cash: the engine starts from Screener borrowings (incl. ₹19,920 cr of leases)
//     and has no line for the QIP, the airport equity raise, the Jaiprakash payment or the OFAC penalty.
//  4) P/E cross-check multiple = AEL's own one-year-forward P/E median since Apr-2021 (forwardMedian), nearest half-turn.
// Run until 'unchanged'. Usage: node tools/authoring/ADANIENT.sync.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'ADANIENT', 'research', 'assumptions.json');
const MFILE = path.join(ROOT, 'data', 'models', 'ADANIENT.json');
// Company figures (Rs crore). Sources in company.json.
const K = {
  ND_MAR26: 64051, SH_LOAN_MAR26: 10842, // net external debt and shareholder loans, Mar-26 (Q4FY26 deck p.29)
  QIP: 15000, AAHL_RAISE: 9825, AAHL_STAKE: 0.0554, // Jul-2026 QIP; AAHL primary raise signed 9-Sep-2026 (3 tranches to Jul-2027)
  JAL_PAID: 6000, JAL_COST: 14535, JAL_DEFERRED: 6026 + 1500, OFAC: 2644, // Jaiprakash resolution plan; OFAC penalty (Q1FY27)
  LEASES: 18011.79 + 1907.79, DC_BOOK: 5964, CM_ASSETS: 39818.72, OTH_ASSETS: 32379.34, PVC_CAPEX_FY27: 9000,
  APT_OUT_MIAL: 0.26 * 0.60, APT_DEBT: 32843, WC: 0.10, CASH_TAX: 0.25,
};
K.APT_OUT = K.APT_OUT_MIAL + K.AAHL_STAKE * (1 - K.APT_OUT_MIAL); // AAI/CIDCO 26% of MIAL/NMIAL (~60% of airport EBITDA) + new AAHL investors

function bridge(M, as) { // company basis incl. shareholder loans: Mar-26 actual, Mar-27E, Mar-28E, Sep-27E
  const F = M.forecast.F, out = [K.ND_MAR26 + K.SH_LOAN_MAR26], s0 = M.annual.sales.at(-1);
  const eq = [K.QIP + K.AAHL_RAISE * 2 / 3 - K.JAL_PAID - K.OFAC, K.AAHL_RAISE / 3];
  for (let i = 0; i < 2; i++) {
    const coEbitda = F.ebitda[i] + as.unallocated[i], dWc = K.WC * (F.sales[i] - (i ? F.sales[i - 1] : s0));
    const fcf = coEbitda - K.CASH_TAX * Math.max(F.pbt[i], 0) - F.interest[i] - F.capex[i] - F.dividends[i] - dWc + eq[i];
    out.push(out[i] - fcf);
  }
  return { mar26: out[0], mar27: out[1], mar28: out[2], sep27: (out[1] + out[2]) / 2 };
}

function syncAll() {
  delete require.cache[require.resolve('./ADANIENT.val')];
  const VAL = require('./ADANIENT.val');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), before = JSON.stringify(as);
  // 1) eliminations
  const S = k => as.segments.find(s => s.key === k), gross = as.segments.filter(s => s.key !== 'elim').map(s => s.key);
  const r = -S('elim').base / gross.reduce((t, k) => t + S(k).base, 0);
  const tot = [0, 1, 2].map(i => gross.reduce((t, k) => { const s = S(k); return t + s.base * s.growth.slice(0, i + 1).reduce((p, g) => p * (1 + g / 100), 1); }, 0));
  const el = tot.map(x => -r * x);
  S('elim').growth = el.map((x, i) => Math.round(((x / (i ? el[i - 1] : S('elim').base)) - 1) * 10000) / 100);
  // 2) parts
  const M = fs.existsSync(MFILE) ? JSON.parse(fs.readFileSync(MFILE, 'utf8')) : null;
  const B = M ? bridge(M, as) : { sep27: K.ND_MAR26 + K.SH_LOAN_MAR26 }, nd = -Math.round(B.sep27 / 10) * 10;
  const MU = VAL.MULT, D = VAL.D, n0 = v => Math.round(v).toLocaleString('en-IN'), f = v => ({ base: v, bull: v, bear: v });
  const neg = (m, s) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, -Math.round(v * s * 10000) / 10000]));
  const seg = (name, key, m, note) => ({ name, seg: key, field: 'adjEbitda', year: 'Sep-28E', roll: ['FY28E', 'FY29E', 0.5], metricLabel: 'Sep-28E EBITDA x EV/EBITDA', multiple: m, note });
  const aptAdj = Math.round(K.APT_OUT * K.APT_DEBT), othBook = K.CM_ASSETS + K.OTH_ASSETS;
  as.valuation.parts = [
    seg('Airports (AAHL, 100%)', 'apt', MU.apt, `Transport-infrastructure set (GMR Airports, Adani Ports, JSW Infrastructure, IRB): median forward EV/EBITDA since Apr-2021 ${D.tr.level.toFixed(1)}x, x the set's EV/EBITDA move at 30-Sep-2026 (${D.tr.move.toFixed(1)}%).`),
    { ...seg('Less: outside shareholders\' share of the airports', 'apt', neg(MU.apt, K.APT_OUT), ''), metricLabel: `−${(K.APT_OUT * 100).toFixed(1)}% x (airports EV less airport debt ₹32,843 cr)`, adj: f(aptAdj), note: 'AAI and CIDCO own 26% of Mumbai (MIAL) and, through it, of Navi Mumbai (~60% of airport EBITDA by passengers); Alpha Wave, Premji Invest, Temasek and BlackRock funds take 5.54% of AAHL for ₹9,825 cr (signed 9-Sep-2026).' },
    seg('New energy ecosystem (ANIL)', 'anil', MU.anil, `Solar and wind equipment set (Suzlon, Inox Wind, Waaree, Premier): median forward EV/EBITDA ${D.anil.level.toFixed(1)}x, x the set's move (${D.anil.move.toFixed(1)}%).`),
    seg('Mining services (MDO)', 'ms', MU.ms, 'Broker-anchored: no listed MDO operator. Motilal Oswal (the only house that discloses) uses 12x for IRM and mining.'),
    seg('Integrated resources management (coal trading)', 'irm', MU.irm, `Broker-anchored (Motilal Oswal 12x). Bear: the coal-mining set (Coal India, NMDC) at ${MU.irm.bear}x.`),
    seg('Copper (Kutch Copper)', 'cu', MU.cu, `Non-ferrous set (Hindalco, Hindustan Zinc, NALCO, Hindustan Copper): median forward EV/EBITDA ${D.nf.level.toFixed(1)}x, x the set's move (${D.nf.move.toFixed(1)}%).`),
    seg('Roads (ARTL)', 'road', MU.road, 'Transport-infrastructure set, as for airports (IRB alone would give 7x: sensitivity).'),
    { name: 'Data centres: 50% of AdaniConneX at invested value', adj: f(K.DC_BOOK), metricLabel: 'AEL\'s share of AdaniConneX net assets, Mar-26 (AR FY26)', note: 'Joint venture with EdgeConneX, equity-accounted: 65.4 MW live, 960+ MW contracted. Valued at what AEL has put in; Motilal Oswal uses 30x attributable EBITDA.' },
    { name: 'Commercial mining, PVC, defence, water and other businesses at book', adj: { base: othBook, bull: othBook, bear: Math.round(othBook / 2) }, metricLabel: `Segment assets, Mar-26: commercial mining ₹${n0(K.CM_ASSETS)} cr + others ₹${n0(K.OTH_ASSETS)} cr (bear 0.5x)`, note: 'Carmichael (Australia), Indian commercial coal blocks, the 2 MTPA PVC project, defence, water, media: little or negative EBITDA, so at capital employed (debt deducted below). The street gives them nothing.' },
    { name: 'Add: PVC capex in FY27E at cost', adj: f(K.PVC_CAPEX_FY27), metricLabel: 'FY27 guidance (Q4FY26 call)', note: 'Inside our Sep-27E net debt but not yet in the book value above.' },
    { name: 'Jaiprakash Associates at cost', adj: f(K.JAL_COST), metricLabel: 'Resolution plan ₹14,535 cr (NCLT 17-Mar-2026)', note: 'Cement, real estate, hotels; ₹6,000 cr paid May-2026 (inside net debt), the rest deducted below.' },
    { name: 'Less: net debt at Sep-27E (company basis incl. shareholder loans)', adj: f(nd), metricLabel: 'Half Mar-27E + half Mar-28E from our cash-flow bridge (ADANIENT.sync.js)', note: `Mar-26: net external debt ₹64,051 cr + shareholder loans ₹10,842 cr; Jun-26 ₹73,998 cr + ₹13,640 cr. Bridge adds the QIP (₹15,000 cr), the airport raise, the Jaiprakash payment and the OFAC penalty.` },
    { name: 'Less: lease liabilities', adj: f(-Math.round(K.LEASES)), metricLabel: 'Mar-26 (EBITDA is before rent)', note: 'Ind AS 116 leases, mostly airport concession and land leases.' },
    { name: 'Less: Jaiprakash deferred consideration and NCDs', adj: f(-K.JAL_DEFERRED), metricLabel: '₹6,026 cr due Mar-2028 + ₹1,500 cr NCDs', note: 'Debt-like; not in the company\'s net debt at Jun-26.' },
  ];
  // 3) P/E cross-check
  if (M) {
    const { forwardMedian } = require('./valuation-blend');
    const fm = forwardMedian('ADANIENT', M), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
    pe.multiple = f(VAL.half(fm.median));
    pe.why = `AEL's own one-year-forward P/E median since Apr-2021 on reported EPS (${fm.median.toFixed(1)}x, no trough years), nearest half-turn. Rough: reported EPS carries large one-off gains (AWL, cement units) and airport start-up depreciation.`;
  }
  as.valuation.blend.methods = as.valuation.blend.methods.filter(m => m.key !== 'dcf');
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`ADANIENT.sync: ${changed ? 'updated - rebuild: node src/model.js ADANIENT' : 'unchanged'}. ${Object.entries(MU).map(([k, v]) => `${k} ${v.base}x`).join(', ')}; elim growth ${S('elim').growth}; net debt Sep-27E ${-nd}; bridge ${JSON.stringify(Object.fromEntries(Object.entries(B).map(([k, v]) => [k, Math.round(v)])))}`);
  return { changed, B };
}

module.exports = { syncAll, bridge, K };
if (require.main === module) syncAll();
