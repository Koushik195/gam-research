// Hindalco Q2FY27 results update (dated 9-Nov-2026, the first full trading day after the 6-Nov-2026 results; markets
// held only the one-hour Diwali muhurat session on Sunday 8-Nov). Writes data/raw/HINDALCO/research/updates/Q2FY27.json,
// read by public/update.html. New estimates/target/scenarios come from data/models/HINDALCO.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js HINDALCO && node tools/authoring/HINDALCO.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HINDALCO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HINDALCO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`HINDALCO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, AS = M.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 9-Nov-2026). BSE filings are fetched from the AttachHis PDF links Screener lists.
const SRC = {
  pr: { t: 'Hindalco media release and Q2FY27 earnings presentation, filed with BSE/NSE 6-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/6ee098ea-7d29-4f3d-923c-e5eb56783823.pdf' },
  nov: { t: 'Novelis Q2FY27 news release and earnings presentation, 5-Nov-2026 (filed with BSE by Hindalco)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ece9a9d9-4c03-4a1c-a86e-1f63768d21b9.pdf' },
  call: { t: 'Hindalco Q2FY27 earnings call, 6-Nov-2026 (transcript filed with BSE 12-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/0aa25d27-af53-48a8-bef6-dbfe01cd85a1.pdf' },
  pl: { t: 'Prabhudas Lilladher, Hindalco Q2FY27 result update, 7-Nov-2026 (PL estimates used as the consensus proxy)', url: 'https://www.plindia.com/ResReport/HNDL-7-11-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, excludes other income); NSE closes', url: 'https://www.screener.in/company/HINDALCO/consolidated/' },
};

// GAM Q2 estimate = the path stated in the initiation's assumptions (novBuild/indiaBuild _why and _unallocWhy):
// Novelis FY27E 3,780 kt at US$540/t less Q1 (916 kt at US$563) spread over three quarters; upstream Q2 'US$2,000/t' on
// (1,350 - 335)/3 kt; downstream US$250/t on (480 - 104)/3 kt; copper Q2 ~Rs900 cr; unallocated ~Rs150 cr a quarter;
// all at INR/USD 94.5. Revenue on the same build's rupee realisations; other income, finance cost and depreciation are
// FY27E less Q1, spread evenly; tax 26%.
const q3 = (fy, q1) => (fy - q1) / 3;
const est = {};
est.novKt = q3(3780, 916); est.novT = (540 * 3780 - 563 * 916) / (3780 - 916);
est.nov = est.novKt * est.novT * 94.5 / 1e4; est.novRev = est.novKt * ((6050 * 3780 - 6220 * 916) / (3780 - 916)) * 94.5 / 1e4;
est.upKt = q3(1350, 335); est.up = est.upKt * 2000 * 94.5 / 1e4; est.upRev = est.upKt * ((386 * 1350 - 400 * 335) / 1015) / 10;
est.dnKt = q3(480, 104); est.dn = est.dnKt * 250 * 94.5 / 1e4; est.dnRev = est.dnKt * ((450 * 480 - 470 * 104) / 376) / 10;
est.cuKt = q3(470, 105); est.cu = 900; est.cuRev = est.cuKt * ((1700 * 470 - 1641 * 105) / 365) / 10;
est.rev = est.novRev + est.upRev * (1 - 11950 / 41447) + est.dnRev + est.cuRev;
est.ebitda = est.nov + est.up + est.dn + est.cu - 150;
est.pbt = est.ebitda + (3000 - 1063) / 3 - (4000 - 966) / 3 - (9587 - 2337) / 3;
est.pat = est.pbt * 0.74; est.eps = est.pat / sh;
const act = { rev: 91708, ebitda: 12814, pbt: 10310, pat: 7533, eps: 33.93, nov: 4858, up: 7009, dn: 329, cu: 1673, novT: 553, upT: 2125 };
const q1 = { rev: 84825, ebitda: 13932, pbt: 11692, pat: 7013, eps: 31.58, nov: 4874, up: 7390, dn: 298, cu: 918, novT: 563, upT: 2331 };
const q2fy26 = { rev: 66058, ebitda: 8966, pbt: 6722, pat: 4741, eps: 21.35, nov: 3685, up: 4524, dn: 261, cu: 634, novT: 448, upT: 1521 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'PL est.', 'Var. vs PL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 86520, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, Screener basis (₹ cr)', a: act.ebitda, e: est.ebitda, c: 12050, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0', note: 'PL est. ₹120.5 bn (EBITDA 6% above PLe)' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.ebitda / est.rev * 100, c: 12050 / 86520 * 100, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Novelis adj. EBITDA (₹ cr)', a: act.nov, e: est.nov, c: null, y: q2fy26.nov, q: q1.nov, f: 'n0' },
    { k: 'Novelis EBITDA/t (US$)', a: act.novT, e: est.novT, c: null, y: q2fy26.novT, q: q1.novT, f: 'n0' },
    { k: 'Aluminium upstream EBITDA (₹ cr)', a: act.up, e: est.up, c: null, y: q2fy26.up, q: q1.up, f: 'n0' },
    { k: 'Upstream EBITDA/t (US$)', a: act.upT, e: 2000, c: null, y: q2fy26.upT, q: q1.upT, f: 'n0' },
    { k: 'Aluminium downstream EBITDA (₹ cr)', a: act.dn, e: est.dn, c: null, y: q2fy26.dn, q: q1.dn, f: 'n0' },
    { k: 'Copper EBITDA (₹ cr)', a: act.cu, e: est.cu, c: null, y: q2fy26.cu, q: q1.cu, f: 'n0' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: 7133, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'PL Q2 adj. PAT ₹71.3 bn' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (Novelis ${n0(est.novKt)} kt at US$${n0(est.novT)}/t; upstream US$2,000/t; downstream US$250/t; copper ~₹900 cr; INR/USD 94.5; unallocated ₹150 cr; tax 26%). Screener EBITDA excludes other income (company-reported EBITDA ₹13,757 cr includes ₹953 cr). Q2 PAT includes a ₹284 cr exceptional gain (Q1: ₹2,299 cr loss). PL est. = Prabhudas Lilladher (7-Nov-2026); its PAT is adjusted PAT.`,
  src: [SRC.pr, SRC.nov, SRC.scr, SRC.pl],
};

const ops = {
  // The page's first two tables are headed "Industry vertical / Geography" and "QoQ CC / YoY CC" (TCS layout): here they
  // carry segment EBITDA growth (₹, QoQ / YoY) and shipment growth (QoQ / YoY).
  verticals: [['Novelis adj. EBITDA (₹4,858 cr)', 'nov'], ['Aluminium upstream (₹7,009 cr)', 'up'], ['Aluminium downstream (₹329 cr)', 'dn'], ['Copper (₹1,673 cr)', 'cu']].map(([k, s]) => [k, r1((act[s] / q1[s] - 1) * 100), r1((act[s] / q2fy26[s] - 1) * 100)]),
  geos: [['Novelis FRP shipments (919 kt)', 919, 916, 941], ['Upstream aluminium (345 kt)', 345, 335, 341], ['Downstream aluminium (119 kt)', 119, 104, 113], ['Copper metal (116 kt)', 116, 105, 113], ['Copper CC rod (96 kt)', 96, 96, 97]].map(([k, a, q, y]) => [k, r1((a / q - 1) * 100), r1((a / y - 1) * 100)]),
  kpis: [
    ['LME aluminium (US$/t, avg)', '3,227', '3,576', 'Q3-to-date US$3,071; MJP down >US$100 in Q3'],
    ['Upstream cost of production (US$/t)', '~1,927', '~1,890', '~+5% QoQ (spot coal in the north, CP coke); another ~5% in Q3'],
    ['Downstream EBITDA/t (US$)', '289', '303', 'Aditya FRP at 50% loading; "should cross $300"'],
    ['Copper EBITDA/t (US$)', '1,510', '926', 'Incl. ₹350-400 cr not repeatable; run-rate ₹1,200-1,300 cr a quarter'],
    ['Non-LME-linked EBITDA (₹ cr)', '6,860', '6,091', 'Novelis + downstream + copper, +50% YoY'],
    ['Novelis insurance recoveries (cumulative, US$ m)', '519', '', 'Q2 EBITDA incl. US$39 m; ~US$47 m more by FY27 end'],
    ['Consolidated net debt (₹ cr) / net debt to EBITDA', '80,435 / 1.80x', '1.83x (Jun-26)', 'H1 capex ₹20,719 cr; India net cash (-0.35x)'],
    ['Hedging, H2FY27 / FY28', '29% at US$3,000', '26% at US$3,168', 'Currency: 21% of H2 at ₹93/US$'],
    ['Consolidated ETR (%)', '28.9', '25.3', 'India 25% under the new regime'],
  ],
  src: [SRC.pr, SRC.nov, SRC.call, SRC.pl],
};

const quotes = [
  ['Satish Pai, MD', 'Q2 costs were up roughly 5% above Q1 ... We expect Q2 to Q3 to also be around that 5% ... start to see the price go down as the coal prices and coal availability improve in Q4.', 'call'],
  ['Satish Pai, MD', 'We realized a higher net premium ... because of the exports that we were doing, which went to high-premium countries ... the premium may not be [sustainable] because MJP has already come down in Q3.', 'call'],
  ['Satish Pai, MD', 'It is fair to say that we have given you that the underlying run rate on a going basis is around INR 1,200-1,300 crores.', 'call'],
  ['Satish Pai, MD', 'The LME Week, the consensus was, in some ways, the LME next year could be between $2,600 and $2,800.', 'call'],
  ['Dev Ahuja, Novelis', 'By fourth quarter, tariffs would come down to a fairly marginal level ... the shipments momentum based on the underlying markets should pick up pretty well starting from Q4 of this fiscal.', 'call'],
  ['Satish Pai, MD', 'Let\'s just stick with our commitment that we will keep the consol at around 2x. Novelis in Q4, we have said, will reach about 4x.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Novelis EBITDA (US$/t)', [540, 560, 590], AS.novBuild.ebitdaUsdT],
    ['Novelis shipments (kt)', [3780, 4000, 4250], AS.novBuild.kt],
    ['Upstream EBITDA (US$/t)', [2050, 1800, 1800], AS.indiaBuild.upUsdT],
    ['Downstream EBITDA (US$/t)', [263, 275, 300], AS.indiaBuild.dnUsdT],
    ['Copper EBITDA (US$/t)', [747, 680, 680], AS.indiaBuild.cuUsdT],
    ['INR/US$', [94.5, 94.5, 94.5], AS.indiaBuild.fx],
  ],
};
module.exports = { SRC, est, act, q1, q2fy26, results, ops, quotes, estimates, M, V, SC, F, prev, init, DATE, r1, n0, RD };
if (require.main === module) require('./HINDALCO.update-Q2FY27b.js');
