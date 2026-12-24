// BLS International Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 earnings call; the
// results and investor presentation were filed on 3-Nov-2026). Writes data/raw/BLS/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/BLS.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js BLS && node tools/authoring/BLS.update-Q2FY27.js && node src/model.js BLS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BLS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BLS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`BLS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 5-Nov-2026 close). The call transcript was filed on 10-Nov-2026; the call itself was held
// (and the audio posted) on 4-Nov-2026, so we cite the call date (TCS pilot precedent).
const SRC = {
  ppt: { t: 'BLS International Q2 & H1 FY27 investor presentation, filed with NSE/BSE 3-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=cb18f0e0-30e8-468b-8284-e1f66b6cfcdd.pdf' },
  call: { t: 'BLS International Q2 & H1 FY27 earnings call, 4-Nov-2026 (audio filed 4-Nov; transcript filed with BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e6b4fc23-3c2d-4add-972c-fdccbd9ab4df.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; profit attributable to owners from the "Profit for EPS" schedule) and daily closes (3-Nov ₹215.63, 4-Nov ₹216.73, 5-Nov ₹226.87)', url: 'https://www.screener.in/company/BLS/consolidated/' },
};

// Q2FY27 actual vs the quarter implied by the initiation (30-Sep-2026), built line by line from Q2FY26:
// visa core (ex Aadhaar) +13% YoY at a 40.5% margin, Aadhaar ~Rs30 cr at 12.5% (initiation path Q1 17.5, Q2 ~30);
// organic digital +20% YoY at 7.8%, Atyati a quarter of its FY27E nine-month Rs206 cr at 7.5%; D&A ~Rs35 cr ("a little higher"
// than Q1's Rs31.7 cr), finance cost ~Rs8 cr, other income ~Rs22.8 cr (FY27E Rs91 cr / 4), tax + minorities 17.5%.
const est = { visa: 458.6 * 1.13 + 30, dig: 278.0 * 1.2 + 206 / 3 };
est.visaE = 458.6 * 1.13 * 0.405 + 30 * 0.125; est.digE = 278.0 * 1.2 * 0.078 + 206 / 3 * 0.075;
est.rev = est.visa + est.dig; est.ebitda = est.visaE + est.digE; est.dep = 35; est.oi = 22.8;
est.pbt = est.ebitda - est.dep - 8 + est.oi; est.pat = est.pbt * (1 - 0.175); est.eps = est.pat / sh;
// Actuals: deck P&L and segment pages (Q1 = H1 less Q2); PAT to owners = EPS x shares (Screener "Profit for EPS"; NSE filing ₹186.3 cr).
const act = { visa: 509.9, dig: 462.8, visaE: 213.7, digE: 34.4, rev: 972.7, ebitda: 248.1, dep: 40.5, oi: 22.9, pbt: 222.8, pat: 186.3, eps: 4.52 };
const q1 = { visa: 560.1, dig: 330.4, visaE: 225.8, digE: 26.6, rev: 890.5, ebitda: 252.4, dep: 31.7, oi: 22.7, pbt: 235.7, pat: 190.3, eps: 4.62 };
const ly = { visa: 458.6, dig: 278.0, visaE: 192.2, digE: 20.6, rev: 736.6, ebitda: 212.8, dep: 22.5, oi: 18.7, pbt: 202.8, pat: 175.2, eps: 4.26 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Visa & Consular revenue (₹ cr)', a: act.visa, e: est.visa, c: null, y: ly.visa, q: q1.visa, f: 'n0' },
    { k: 'Digital Services revenue (₹ cr)', a: act.dig, e: est.dig, c: null, y: ly.dig, q: q1.dig, f: 'n0', note: 'Includes Atyati from 2-Jul-2026' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Visa & Consular EBITDA (₹ cr)', a: act.visaE, e: est.visaE, c: null, y: ly.visaE, q: q1.visaE, f: 'n0' },
    { k: 'Digital Services EBITDA (₹ cr)', a: act.digE, e: est.digE, c: null, y: ly.digE, q: q1.digE, f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Company basis (bank charges inside costs)' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Depreciation and amortisation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n1', note: 'Atyati intangibles amortised' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'After minorities (₹15.4 cr; Q1 ₹12 cr); reported PAT ₹201.7 cr' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarter implied by the initiation\'s FY27E business lines applied to Q2FY26: visa core +13% YoY at 40.5% margin plus ~₹30 cr of Aadhaar at 12.5%; organic digital +20% at 7.8% plus a quarter of Atyati (₹69 cr at 7.5%); D&A ~₹35 cr, finance cost ~₹8 cr, other income ~₹23 cr, tax plus minorities 17.5%. No pre-results consensus was found on public sources.',
  src: [SRC.ppt, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'Revenue and volumes', geosHead: 'EBITDA and profit', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Visa & Consular revenue (₹)', g(509.9, 560.1), g(509.9, 458.6)],
    ['Visa net revenue, ex CI & hotels (₹)', g(387.9, 786.2 - 387.9), 6.5],
    ['Visa applications (lakh)', g(10.9, 11.3), g(10.9, 11.3)],
    ['Net revenue per application (₹)', g(3553, 3521), 10.2],
    ['Digital Services revenue (₹)', g(462.8, 330.4), g(462.8, 278.0)],
    ['Digital ex Atyati, GAM est. (₹)', g(462.8 - 69, 330.4), g(462.8 - 69, 278.0)],
  ],
  geos: [
    ['EBITDA, Visa & Consular (₹)', g(213.7, 225.9), g(213.7, 192.2)],
    ['EBITDA, Digital Services (₹)', g(34.4, 26.5), g(34.4, 20.6)],
    ['EBITDA, consolidated (₹)', g(248.1, 252.4), g(248.1, 212.8)],
    ['PAT to owners (₹)', g(186.3, 190), g(186.3, 175.2)],
  ],
  kpis: [
    ['Visa applications (lakh)', '10.9', '11.3', '−3% YoY: West Asia war; Q2-Q3 seasonally softer (call). H1 22.2 lakh'],
    ['Net revenue per application (₹)', '3,553', '3,521', '+10.2% YoY: pricing on new contracts, value-added services; CFO expects +5-6% a year'],
    ['Visa & Consular EBITDA margin (%)', '41.9', '40.3', 'H1 41.1%; CFO: visa margin "stabilised at around 38% to 40%"'],
    ['Digital EBITDA margin (%)', '7.4', '8.0', 'H1 7.7% (H1FY26 7.4%); first full quarter of Atyati'],
    ['BC gross transaction value (₹ cr)', '41,400', '~29,500', 'H1 >₹70,900 cr; loan disbursements >₹9,500 cr in Q2'],
    ['Digital touch points', '>188,200', '', 'At 30-Sep-2026'],
    ['Revenue mix, Visa / Digital (%)', '52 / 48', '63 / 37', 'Q2FY26 62 / 38; EBITDA mix 86 / 14'],
    ['Net cash (₹ cr)', '1,556', '1,617', 'CFO on the call, 30-Sep-2026 (the deck shows ₹1,665 cr); company definition, before leases and minorities'],
    ['Tax + minorities (% of PBT)', '16.4', '19.3', 'Tax ₹21.1 cr (9.5%), minorities ₹15.4 cr (Q1 ₹11.4 cr)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Shikhar Aggarwal, Joint MD', 'The movement in the consolidated margin is mainly because Digital business now makes up a large share of our revenue following the consolidation of Atyati.', 'call'],
  ['Amit Sudhakar, CFO', 'With better pricing on new contracts and the addition of new services, we expect net revenue per application to grow by around 5% to 6% annually.', 'call'],
  ['Amit Sudhakar, CFO', 'We believe the EBITDA margin in the Visa business has stabilised at around 38% to 40%. There is scope to improve margins in the Digital business going forward.', 'call'],
  ['Amit Sudhakar, CFO', 'The year-on-year decline in application volumes was mainly due to the geopolitical situation in the Middle East ... We generally see a seasonal moderation in Q2 and Q3, followed by an improvement thereafter.', 'call'],
  ['Shikhar Aggarwal, Joint MD', 'Our target is to sustain growth of at least 15%. This growth is expected to be driven by the expansion of the travel industry, higher contribution from value-added services and other revenue streams, as well as revenue from new contracts.', 'call'],
  ['Amit Sudhakar, CFO', 'The buyback proposal remains under consideration, and we are discussing it with the Board. We will communicate the final decision once it has been taken.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA, before bank charges (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Visa core growth, ex Aadhaar (%)', [13, 11, 10], [9, 11, 10]],
    ['Visa core EBITDA margin (%)', [40.5, 40.5, 40.5], [41.5, 40.5, 40.5]],
    ['Digital organic growth, ex Atyati (%)', [20, 17, 15], [30, 17, 15]],
    ['Digital organic EBITDA margin (%)', [7.8, 8.1, 8.4], [7.6, 7.9, 8.2]],
    ['D&A (₹ cr)', [143, 156, 169], F.dep.map(Math.round)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
// Actual NSE close on 5-Nov-2026 (Screener daily series); the engine's price for the date is the same.
const PRICE = 226.87;
if (M.price.lastDate !== DATE || Math.abs(M.price.last - PRICE) > 0.005) console.warn(`engine price ${M.price.last} on ${M.price.lastDate} differs from the ${DATE} close ${PRICE}`);
const UP = (V.tp / PRICE - 1) * 100;
const rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL';
const chg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'BLS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', callDate: '2026-11-04', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Profit in line, but the mix is the wrong way round: visa slows, digital races. Estimates trimmed 2-4%, HOLD retained',
  verdict: '',
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+32% YoY) was 2% above our path, but for the wrong reason: Visa & Consular ₹509.9 cr (+11% YoY; ~+5% ex Aadhaar on our ~₹30 cr estimate) was 7% below us as applications fell 3% to 10.9 lakh (West Asia war), while Digital ₹462.8 cr (+66%; ~+42% ex Atyati) was 15% above.`,
    `EBITDA ₹248 cr (+17% YoY) was in line: a 41.9% visa margin (our path ~39% with Aadhaar) on pricing and value-added services (net revenue per application +10%) offset the lower volume, and digital EBITDA was 10% above us. Consolidated margin 25.5% (28.9% a year ago) on mix.`,
    `PAT to owners ₹${n0(act.pat)} cr (+6% YoY) matched our ₹${n0(est.pat)} cr: D&A ₹40.5 cr (Atyati intangibles) was ~₹5 cr above us, offset by lower tax (9.5%). Minorities rose to ₹15.4 cr as the digital arm grows.`,
    `What changed: visa core growth cut to 9% for FY27E (was 13%), visa margin raised to 41.5% for FY27E; digital organic growth raised to 30% (was 20%) at a slightly lower margin; D&A higher. Net: FY27-29E EPS ${Math.round(-Math.max(...chg))}-${Math.round(-Math.min(...chg))}% lower and the target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on an unchanged 11x Sep-28E P/E. A buyback is "under consideration" (not in our numbers).`,
  ],
  results, ops, quotes,
  view: [
    'The initiation\'s HOLD rested on a slowing, maturing visa engine (12-15% guided growth, flat volumes) being diluted by a fast-growing, low-margin digital arm in which BLS owns only ~53%. Q2 sharpens both halves: visa revenue growth ex Aadhaar slowed to ~5% on our estimate (Aadhaar is not disclosed; net revenue ex Citizenship Invest and hotels +6.5%), and the visa business now makes up only 52% of revenue against 62% a year ago, while still earning 86% of EBITDA.',
    'Pricing is doing the work in visa. Net revenue per application rose 11% YoY in Q1 and 10% in Q2, but the CFO now guides 5-6% a year; with volumes down 3% and Q2-Q3 seasonally softer, we cut FY27E visa core growth to 9% (H1 ~+11%, H2 ~+7%). Management\'s "at least 15%" target needs new contracts (European tenders, more of the 46 governments) that are not yet announced; we keep 11% / 10% for FY28-29E. Visa margins are higher than we thought (H1 core ~42%), so FY27E goes to 41.5%, but we keep 40.5% from FY28E in line with the CFO\'s 38-40%.',
    `Digital is the upside surprise: BC GTV ₹41,400 cr in the quarter, loan distribution >₹9,500 cr, organic growth ~42%. It lifts group revenue (FY27E ₹${n0(F.sales[0])} cr, was ₹${n0(old.sales[0])} cr) but little profit at ~7.5% margins, and ~47% of it belongs to BLS E-Services' minority holders. Aadhaar revenue was not disclosed; we keep ~₹180 cr in FY27E and ₹400 cr in FY28E.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (11x P/E on Sep-28E EPS, derived at initiation from BLS's own forward-P/E history and the travel/internet sector de-rating): the quarter changes earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(UP)}% above the 5-Nov-2026 close of ₹${PRICE}. The cross-checks stay above the P/E value, as at initiation (the DCF counts minorities only at book). The results came after the close on 3-Nov; the stock rose 0.5% on 4-Nov and 4.7% on 5-Nov, the day after the call; it was ₹${prev.price} at our initiation. Under the house rule (BUY ≥ +15%, SELL < −5%): ${rating}.`,
    scen: [['Bear', SC.bear.tp, '7.5x: a large European contract lost or re-priced, volumes flat, Aadhaar at the bottom of its margin range'], ['Base', V.tp, '11x Sep-28E'], ['Bull', SC.bull.tp, '18.5x: visa volumes recover, new tenders ramp, Aadhaar at the top of its range, a buyback']],
  },
  risks: [
    'Visa volumes: the West Asia war and travel restrictions keep applications below last year; e-visa adoption by client governments.',
    'Contract and regulatory risk: re-tenders of large European contracts at lower prices; press allegations (Spain, Slovakia, Vietnam: denied by management) or a fresh MEA notice.',
    'Mix: Digital (7-8% margin, ~47% minorities) grows faster than visa, diluting margins and the share of profit that reaches BLS shareholders.',
    'Capital allocation: ₹1,556 cr of net cash may go to low-return acquisitions (the UK hotels) rather than a buyback.',
    'Upside risks to HOLD: new country contracts, a buyback, or Aadhaar ramping faster at the top of its 10-20% margin range.',
  ],
  estimates,
  keyFinNote: 'PAT and EPS attributable to owners (after minorities); EBITDA before bank charges (Screener basis; ~1% of revenue above the company\'s EBITDA).',
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the results and investor presentation filed on the evening of 3-Nov-2026, the 4-Nov-2026 earnings call (quoted from the call) and the 5-Nov closing price (Screener.in daily series). Aadhaar and Atyati revenue were not disclosed separately (GAM estimates); no pre-results consensus or post-results broker target was found on public sources.',
  sources: Object.values(SRC),
};
out.verdict = `In line on profit (PAT to owners ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr), but visa growth slowed to ~5% ex Aadhaar while digital ran ~15% ahead of us. We cut FY27-29E EPS by ${Math.round(-Math.max(...chg))}-${Math.round(-Math.min(...chg))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${PRICE} that is ${r1(UP)}% upside: ${rating}.`;
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BLS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)}; EPS chg ${chg.map(r1)}`);
