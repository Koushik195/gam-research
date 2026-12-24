// GUJENERGY Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 board meeting; the call was
// held on 6-Nov-2026 after the presentation was filed). Writes data/raw/GUJENERGY/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/GUJENERGY.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js GUJENERGY && node tools/authoring/GUJENERGY.update-Q2FY27.js && node src/model.js GUJENERGY
// Standalone basis throughout (as in the initiation): Screener's standalone quarterly table, EBITDA before other income.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GUJENERGY', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GUJENERGY.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const OLD = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'GUJENERGY.json'), 'utf8')); // the 30-Sep initiation model
const AI = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`GUJENERGY model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const OF = OLD.forecast.F, OV = OLD.forecast.dcf;
if (OLD.research.assumptions.asOf !== '2026-09-30' || OV.tp !== 280) throw new Error('public/frozen/GUJENERGY.json is not the 30-Sep initiation');
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 6-Nov-2026).
const SRC = {
  ppt: { t: 'Gujarat Energy Q2 & H1FY27 investor presentation, filed with BSE/NSE 6-Nov-2026 (GEL/SEC/2026/1638)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/e848b36f-8366-4545-a730-7f3ab5f14b86.pdf' },
  call: { t: 'Gujarat Energy Q2FY27 earnings call, 6-Nov-2026 (transcript posted later on the company website)', url: 'https://www.gujarat-energy.com/pdf/transcript-gel-q2-fy-26-27-earnings-conference-call-06-11-2026.pdf' },
  scr: { t: 'Screener.in standalone quarterly results (EBITDA = operating profit before other income) and daily closes', url: 'https://www.screener.in/company/GUJENERGY/' },
};

// GAM's Q2 estimate = the initiation's FY27E less the reported Q1, spread over the remaining 274 days by day count
// (Q2 = 92 days): sales (29,800 - 9,444) x 92/274; EBITDA (3,097 - 1,295) x 92/274; other income (680 - 187) x 92/274;
// finance cost (60 - 9) x 92/274; depreciation (582 - 142) x 92/274; tax 25.2%. City gas: FY27E 10.06 mmscmd with Q1 at
// 12.34 leaves 9.30 for Q2-Q4; EBITDA/scm (1,909 - 582) / 9.30 mmscmd / 274 days = Rs5.21. Trading (1,300 - 731) / 3 = Rs190 cr.
const d = 92 / 274, oi = (680 - 187) * d, int = (60 - 9) * d, dep = (582.4 - 142) * d;
const est = { sales: (29800.4 - 9444) * d, ebitda: (3097.4 - 1295) * d, oi, vol: 9.30, perScm: (1909.4 - 582) * 10 / (9.30 * 274), trd: (1300 - 731) / 3 };
est.pat = (est.ebitda + oi - int - dep) * (1 - 0.252); est.eps = est.pat / sh;
const act = { sales: 9590, ebitda: 797, oi: 222, pat: 639, eps: 639 / sh, vol: 10.71, perScm: 4.70, trd: 330 };
const q1 = { sales: 9444, ebitda: 1295, oi: 187, pat: 998, eps: 998 / sh, vol: 12.34, perScm: 5.18, trd: 731 };
const q2fy26 = { sales: 5966, ebitda: 643, oi: 210, pat: 525, eps: 525 / sh, vol: 8.65, perScm: 5.95, trd: 174 };
const mg = o => o.ebitda / o.sales * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.sales, e: est.sales, c: null, y: q2fy26.sales, q: q1.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'City gas volume (mmscmd)', a: act.vol, e: est.vol, c: null, y: q2fy26.vol, q: q1.vol, f: 'n2' },
    { k: 'City gas EBITDA (₹/scm)', a: act.perScm, e: est.perScm, c: null, y: q2fy26.perScm, q: q1.perScm, f: 'n2' },
    { k: 'Gas trading EBITDA (₹ cr)', a: act.trd, e: est.trd, c: null, y: q2fy26.trd, q: q1.trd, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Standalone. GAM est. = the initiation's FY27E less the reported Q1, spread by day count (Q2 = 92 of the remaining 274 days); city gas 9.30 mmscmd at ₹5.21/scm, trading ₹190 cr, tax 25.2%. Revenue is net of excise (company: ₹9,826 cr gross); the company's "EBITDA" of ₹1,019 cr includes other income. EPS on 93.82 crore shares for all periods (Screener shows Q2FY26 EPS ₹7.62 on the pre-merger share count). No pre-results consensus or broker preview for the quarter was found in public sources.`,
  src: [SRC.ppt, SRC.scr],
};

// Operating metrics. The page's two tables show QoQ and YoY change (%); here they carry segment EBITDA and volumes.
const ch = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['City gas EBITDA (₹463 cr)', ch(463, 582), ch(463, 474)], ['Gas trading EBITDA (₹330 cr)', ch(330, 731), ch(330, 174)], ['Oil & gas EBITDA (₹20 cr)', ch(20, 3), ch(20, 6)], ['Wind EBITDA (₹22 cr)', ch(22, 18), ch(22, 25)], ['Company EBITDA (₹797 cr)', ch(797, 1295), ch(797, 643)]],
  geos: [['City gas volume (10.71 mmscmd)', ch(10.71, 12.34), 23.7], ['Industrial PNG (6.05)', ch(6.05, 7.88), 39.2], ['of which Morbi (3.8)', ch(3.8, 5.67), null], ['CNG (3.67)', ch(3.67, 3.76), 10.6], ['Domestic PNG (0.80)', ch(0.80, 0.70), -3.9], ['External trading volume (4.67)', ch(4.67, 3.3), -9.0]],
  kpis: [
    ['City gas EBITDA (₹/scm)', '4.70', '5.18', 'Q2FY26 ₹5.95; guidance cut to ₹5-6 (was ₹5.5-6.5)'],
    ['Morbi volume (mmscmd)', '3.8', '5.7', 'Q1 peak >8 (May-Jun); ~1 at the 6-Nov call, below the 1.8-2.0 "floor" given in Aug; ~2.5 pre-crisis'],
    ['Trading EBITDA margin (% of gross trading revenue)', '4.3', '10.2', 'H1 ~7%; guidance 5-6% kept. Qatar force majeure, ~50% spot'],
    ['LNG cargoes imported', '14', '10', 'H1 24 (H1FY26 14); five cargoes in inventory at end-Sep'],
    ['Gas sourced by trading (mmscmd)', '12.31', '', '7.63 to own city gas, 4.67 external; APM/NWG 3.08 direct to city gas'],
    ['CNG stations', '857', '844', '+13 in Q2; 75+ targeted for FY27'],
    ['Capex (₹ cr)', '181', '127', 'H1 ₹308 cr; FY27 guidance ~₹1,000 cr reiterated'],
    ['Cash and deposits (₹ cr)', '7,000-7,500', '', 'Debt-free; ~₹3,300 cr with GSFS; ~₹900 cr tax refund expected by Mar-27'],
    ['Mundra LNG terminal utilisation (%)', '~24', '', 'GSPC LNG (36.8%) now at cash profit'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Avantika Singh Aulakh, MD', 'Morbi volumes moderating from approximately 8 MMSCMD in Q1 FY 27 to around 3 MMSCMD in Q2 FY 27 ... our strategy is increasingly focused on broadening the industrial demand beyond Morbi.', 'call'],
  ['Management (Q&A)', 'Before the war, it was like 2.5, and then we went up to 8.5. Now we are at one ... from 2028, we are confident of achieving good volumes in Morbi.', 'call'],
  ['Management (Q&A), on city gas EBITDA per scm', 'Now it will be around INR5 to INR6.', 'call'],
  ['Management (Q&A), on gas trading', 'In the first quarter, we had a higher margin, and in this quarter, we had around 4% ... I don\'t think so we are going back on the margin expectation from the gas trading business.', 'call'],
  ['Management (Q&A)', 'Some of the long-term contracts that we have are from Qatar, and those volumes have been disrupted because of force majeure conditions ... whatever we don\'t get, it has to be replaced through spot.', 'call'],
  ['Management (Q&A), on the ₹7,000 cr of net cash', 'By the earnings call of Q3, we will come up with certain investment plans.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segE = k => F.seg[k].adjEbitda;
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
    ['City gas volume (mmscmd)', AI.cgdBuild.vol, A.cgdBuild.vol],
    ['City gas EBITDA (₹/scm)', AI.cgdBuild.margin, A.cgdBuild.margin.map(v => Math.round(v * 100) / 100)],
    ['City gas EBITDA (₹ cr)', OF.seg.cgd.adjEbitda.map(Math.round), segE('cgd').map(Math.round)],
    ['Gas trading EBITDA (₹ cr)', OF.seg.trd.adjEbitda.map(Math.round), segE('trd').map(Math.round)],
    ['Other income (₹ cr)', OF.otherIncome, F.otherIncome],
  ],
};

const P = V.sotp.parts, pp = n => P.find(p => p.name === n);
const ps = n => Math.round(pp(n).perShare);
const opp = n => OV.sotp.parts.find(p => p.name === n), dps = n => pp(n).perShare - opp(n).perShare; // per-share change vs initiation
const cgd = F.seg.cgd.adjEbitda, ocgd = OF.seg.cgd.adjEbitda, chg = (a, b) => r1((a / b - 1) * 100);
const dcfV = Math.round(V.blend.methods.find(m => m.key === 'dcf').value), odcf = Math.round(OV.blend.methods.find(m => m.key === 'dcf').value);
const out = {
  symbol: 'GUJENERGY', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Trading carries the quarter as Morbi fades; city gas margin guidance cut. TP trimmed to ₹${n0(V.tp)}, BUY retained`,
  verdict: `A clear beat on our path (EBITDA ₹797 cr vs ~₹605 cr; PAT ₹639 cr vs ~₹453 cr), but the beat is in the volatile trading arm and the lasting news is worse: Morbi is down to ~1 mmscmd and city gas EBITDA guidance is now ₹5-6/scm. We raise FY27E EPS ${r1((ne[0] / oe[0] - 1) * 100)}% and cut FY28E ${r1(Math.abs(ne[1] / oe[1] - 1) * 100)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${r1(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Standalone revenue ₹${n0(act.sales)} cr (+61% YoY, +2% QoQ) on crisis-level gas prices; EBITDA ₹797 cr (+24% YoY, −38% QoQ), 32% above our implied ₹605 cr. PAT ₹639 cr (+22% YoY) vs our ~₹453 cr; other income ₹222 cr also ran ahead.`,
    'Gas trading made ₹330 cr (our path ₹190 cr; Q1 ₹731 cr): margin 4.3% of gross trading revenue as Qatar force majeure forced spot buying (~50% of LNG). Management sticks to its 5-6% guidance (H1 ~7%), citing geopolitical uncertainty.',
    `City gas: 10.71 mmscmd (our 9.30) but ₹4.70/scm (our ₹5.21; Q2FY26 ₹5.95), so city gas EBITDA ₹463 cr was only ${Math.round((463 / (est.vol * 92 * est.perScm / 10) - 1) * 100)}% above our path. Morbi fell to 3.8 mmscmd in Q2 and ~1 by the call, below the 1.8-2.0 "floor" management gave in August; CNG +11% YoY.`,
    `What changed: guidance for city gas EBITDA is now ₹5-6/scm (was ₹5.5-6.5) and the Morbi cure (0.8 MTPA of Henry Hub LNG at $7-9 DES) only starts in 2028. We cut FY28E city gas EBITDA ${Math.abs(Math.round(chg(cgd[1], ocgd[1])))}% and FY29E ${Math.abs(Math.round(chg(cgd[2], ocgd[2])))}%, lift trading, and keep the SOTP multiples.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s core worry and softens its secondary one. Morbi has gone back to propane faster than we assumed (~1 mmscmd at the call against our 1.8-2.0 floor), while the trading arm keeps earning well above its "conservative" ₹1,100-1,200 cr a year: H1 alone made ₹1,061 cr. The integrated model works as designed, cheap sourcing for city gas and spot trading profits in a crisis, but it makes the earnings mix lower quality.',
    `City gas: H2FY27E 8.39 mmscmd (Morbi ~1.2, CNG +11% YoY) at ₹5.0/scm, the bottom of the new range, so FY27E ${A.cgdBuild.vol[0]} mmscmd and ₹${n0(cgd[0])} cr of EBITDA (was ₹${n0(ocgd[0])} cr). FY28E Morbi 1.5 mmscmd (was 2.2), total 9.03 mmscmd (was 9.73) at ₹5.2/scm (was 5.6): near the low end of the range, as at initiation, because trading profit is earned on the same gas. City gas EBITDA ₹${n0(cgd[1])} cr (was ₹${n0(ocgd[1])} cr). FY29E volume unchanged at 10.46 as the 2028 LNG contracts start; ₹${n0(cgd[2])} cr (was ₹${n0(ocgd[2])} cr).`,
    `Trading: FY27E ₹${n0(F.seg.trd.adjEbitda[0])} cr (was ₹${n0(OF.seg.trd.adjEbitda[0])} cr) with ~₹260 cr a quarter in H2, below Q2; FY28-29E ₹1,200 / 1,250 cr (was 1,150 / 1,200). Other income ₹${F.otherIncome.map(n0).join(' / ')} cr (was ${OF.otherIncome.map(n0).join(' / ')}) on the ₹7,000-7,500 cr cash pile and the ~₹900 cr tax refund due by Mar-27. Net: FY27E EPS +${r1((ne[0] / oe[0] - 1) * 100)}%, FY28E ${r1((ne[1] / oe[1] - 1) * 100)}%, FY29E ${r1((ne[2] / oe[2] - 1) * 100)}%. The Q3 call is to bring an investment plan for the surplus cash: a re-rating trigger or a value trap, depending on what it buys.`,
  ],
  valuation: {
    rows: [
      ['City gas', `${pp('City gas').mult}x Sep-28E EBITDA ₹${n0(pp('City gas').metric)} cr`, ps('City gas')],
      ['Gas trading', `${pp('Gas trading').mult}x Sep-28E EBITDA ₹${n0(pp('Gas trading').metric)} cr`, ps('Gas trading')],
      ['Oil & gas, wind', `${pp('Oil & gas production').mult}x / ${pp('Wind power').mult}x Sep-28E EBITDA`, ps('Oil & gas production') + ps('Wind power')],
      ['Central costs', `${pp('Central costs').mult}x ₹${n0(-pp('Central costs').metric)} cr`, ps('Central costs')],
      ['Net cash and investments', `At book, Sep-27E, less 20% on unlisted investments`, ps('Net cash and investments at book') + ps('Unlisted investments cut to 0.8x book')],
      ['SOTP (primary)', 'Sum of the parts, rounded to ₹5', V.tp],
      ['P/E (cross-check)', `10.5x Sep-28E EPS`, Math.round(V.blend.methods.find(m => m.key === 'pe').value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, dcfV],
    ],
    text: `We keep the method and the multiples (city gas 6.0x, trading 4.5x Sep-28E EBITDA, cash and investments at book with unlisted holdings at 0.8x). One quarter of trading profit in a supply crisis is not evidence for a higher trading multiple, and the five weeks since the initiation give no new read on the city gas multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): lower city gas EBITDA (₹${Math.abs(dps('City gas')).toFixed(1)}/share less) is partly offset by trading (+₹${dps('Gas trading').toFixed(1)}), cash (+₹${dps('Net cash and investments at book').toFixed(1)}) and central costs (+₹${dps('Central costs').toFixed(1)}). ${Math.round(V.upside)}% above the 6-Nov-2026 close of ₹${r1(M.price.last)}; the stock fell 3.8% on 6-Nov from ₹224.64 on 5-Nov. The DCF cross-check rises to ₹${dcfV} (₹${odcf}) only mechanically: its fade starts from FY29E revenue growth, which is higher now that FY28E revenue is lower; we do not read it as more value.`,
    scen: [['Bear', SC.bear.tp, 'Morbi stays on propane, city gas ~₹4.5/scm, trading ~₹950 cr; low-end multiples, investments at 0.4x book'], ['Base', V.tp, 'SOTP: city gas 6.0x, trading 4.5x Sep-28E EBITDA'], ['Bull', SC.bull.tp, 'Morbi back to ~3 mmscmd on 2028 LNG, CNG +12-13%, ~₹5.7/scm; trading valued at 7x']],
  },
  risks: [
    'Morbi: propane stays cheaper than spot LNG into 2028 and the ceramic cluster shrinks (freight costs); new Henry Hub LNG may not close the gap.',
    'Trading: Qatar force majeure and ~50% spot sourcing make margins volatile; a fast fall in spot prices or a widening Brent-spot gap on fertiliser contracts.',
    'City gas pricing: CNG cuts if oil companies reverse petrol and diesel price hikes; ₹5/scm floor at risk.',
    'Capital allocation: the investment plan due with Q3 results could put the ₹7,000+ cr of cash into low-return projects (power, LNG terminal, propane) or group companies; GSFS deposits.',
    'Group losses: power subsidiaries and GSPC LNG debt (~₹3,100 cr, no GEL guarantee) weigh on consolidated profit (~₹150 cr below standalone in Q2).',
  ],
  estimates,
  keyFinNote: 'Standalone. FY25-26 are the merged company as restated (without the separated pipelines), EPS on 93.82 crore shares; FY25 PAT includes a ₹1,250 cr tax credit.',
  asOfNote: 'Written with information public on 6-Nov-2026: the 5-Nov-2026 standalone results (Screener.in), the investor presentation filed on 6-Nov-2026, the 6-Nov-2026 earnings call (the transcript was posted later), and the 6-Nov closing price (Screener.in daily series). No pre-results consensus or broker preview for the quarter was found in public sources; post-results broker notes are dated after 6-Nov and are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GUJENERGY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.ebitda} / ${act.pat}`);
