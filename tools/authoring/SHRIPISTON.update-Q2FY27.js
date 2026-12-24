// SHRIPISTON (SPR Auto Technologies) Q2FY27 results update, dated 3-Nov-2026: results were filed on 30-Oct-2026 and the
// earnings call held on 2-Nov-2026 at 16:00 IST (after the close), so the note is dated the next trading day.
// Writes data/raw/SHRIPISTON/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SHRIPISTON.json; old estimates are the initiation's, from history.json.
// Usage: node src/model.js SHRIPISTON && node tools/authoring/SHRIPISTON.update-Q2FY27.js && node src/model.js SHRIPISTON
// (tools/authoring/SHRIPISTON.js now exits without writing once assumptions.asOf is past 2026-09-30.)
// Drafted by Team B (22-Dec-2026); reviewed, corrected and finished by Team A (23-Dec-2026): every figure re-checked
// against the Q2 deck, the 2-Nov call and the Autocar Professional results report.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SHRIPISTON', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SHRIPISTON.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`SHRIPISTON model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M.price.lastDate !== DATE) throw new Error(`price date ${M.price.lastDate}: the 3-Nov close is added by SHRIPISTON.patch.js`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'SPR Auto Technologies Q2 & H1 FY27 investor presentation (consolidated and standalone P&L, balance sheet), filed with BSE/NSE 31-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d710d78a-613c-4462-9c33-151ac927ff16.pdf' },
  call: { t: 'SPR Auto Technologies Q2 & H1 FY27 earnings call, 2-Nov-2026 16:00 IST (audio filed the same day; transcript later on the company site)', url: 'https://shrirampistons.com/wp-content/uploads/2026/11/SPR-Q2-H1FY27_Earnings-Call-Transcript.pdf' },
  acp: { t: 'Autocar Professional, 30-Oct-2026: "SPR Auto Q2 net profit reaches Rs 162 crore" (results filing: owners\' PAT, standalone, QIP use)', url: 'https://www.autocarpro.in/news/spr-auto-q2-net-profit-reaches-rs-162-crore-on-higher-consolidated-revenue-135589' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated; EBITDA = operating profit before other income; PAT = profit attributable to owners)', url: 'https://www.screener.in/company/SHRIPISTON/consolidated/' },
};

// Q2FY27 actual vs our implied estimate (Rs crore). GAM's Q2 estimate is the initiation's business build applied to
// the quarter (assumptions at 30-Sep-2026, build._why and _revenueWhy): legacy (standalone) = Q2FY26 standalone Rs873 cr
// x 1.11; interiors = (FY27E Rs1,500 cr - Q1 ~Rs357 cr) / 3 = Rs381 cr; other subsidiaries = Q2FY26 (consolidated less
// standalone, Rs143 cr) x 1.30. EBITDA at the FY27E build margins (20.5% / 12.5% / 15%). PAT adds Q1 other income
// (Rs25 cr), less Q1 finance cost (Rs34 cr) and a quarter of FY27E D&A (~Rs54 cr), 25% tax, minorities Rs15 cr / 4.
const est = { leg: 873 * 1.11, int: (1500 - 357) / 3, oth: 143 * 1.30 };
est.rev = est.leg + est.int + est.oth;
est.ebitda = est.leg * 0.205 + est.int * 0.125 + est.oth * 0.15;
est.pat = (est.ebitda + 25 - 34 - 54) * 0.75 - 15 / 4; est.eps = est.pat / sh;
const act = { rev: 1648.2, ebitda: 274, oi: 26.4, int: 31.9, dep: 55.5, pbt: 212.9, pat: 158.5, eps: 34.17, sa: 1026.2, saE: 184.9 };
const q1 = { rev: 1474.4, ebitda: 257.9, pat: 144, eps: 32.78, sa: 941.6, saE: 180.8, int: 34.2, oi: 24.8, pbt: 195.2 }; // H1 deck less Q2; PAT to owners and EPS from Screener
const ly = { rev: 1016.5, ebitda: 207.4, pat: 139.9, eps: 31.76, sa: 873.0, saE: 183.1, int: 8.5, oi: 26.1, pbt: 192.4 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Standalone (legacy) revenue (₹ cr)', a: act.sa, e: est.leg, c: null, y: ly.sa, q: q1.sa, f: 'n0' },
    { k: 'Subsidiaries revenue (₹ cr)', a: act.rev - act.sa, e: est.int + est.oth, c: null, y: ly.rev - ly.sa, q: q1.rev - q1.sa, f: 'n0', note: 'Interiors, moulding, EMFi, Karna; consolidated less standalone' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Standalone EBITDA margin (%)', a: act.saE / act.sa * 100, e: 20.5, c: null, y: ly.saE / ly.sa * 100, q: q1.saE / q1.sa * 100, f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation's business build (legacy +11% YoY at 20.5%; interiors ~₹381 cr at 12.5%; other subsidiaries +30% at 15%; PAT after Q1 other income and finance cost, a quarter of FY27E D&A, 25% tax and minorities). EBITDA before other income (the company reports it after: ₹300 cr, 17.9%). Subsidiaries = consolidated less standalone; Q2FY26 had no interiors. PAT to owners (consolidated ₹162 cr incl. minorities). No published consensus found for the quarter. EPS as reported (Screener); GAM est. on the 4.64 cr post-QIP shares.`,
  src: [SRC.ppt, SRC.acp, SRC.scr],
};

const pcg = (a, b) => r1((a / b - 1) * 100);
const subEst = (est.int * 0.125 + est.oth * 0.15) / (est.int + est.oth) * 100; // our Q2 path's subsidiaries margin
const ops = {
  verticalsHead: 'Revenue by business (₹, % change)', geosHead: 'Profit lines (% change)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Standalone (pistons, rings, pins, valves)', pcg(act.sa, q1.sa), pcg(act.sa, ly.sa)],
    ['Subsidiaries (interiors, moulding, EMFi)', pcg(act.rev - act.sa, q1.rev - q1.sa), pcg(act.rev - act.sa, ly.rev - ly.sa)],
    ['Consolidated revenue', pcg(act.rev, q1.rev), pcg(act.rev, ly.rev)],
    ['Industry production (SIAM/TMA)', null, 19],
  ],
  geos: [
    ['EBITDA (before other income)', pcg(act.ebitda, q1.ebitda), pcg(act.ebitda, ly.ebitda)],
    ['Finance cost', pcg(act.int, q1.int), pcg(act.int, ly.int)],
    ['PBT', pcg(act.pbt, q1.pbt), pcg(act.pbt, ly.pbt)],
    ['PAT to owners', pcg(act.pat, q1.pat), pcg(act.pat, ly.pat)],
  ],
  kpis: [
    ['Standalone EBITDA margin, before OI (%)', r1(act.saE / act.sa * 100).toFixed(1), r1(q1.saE / q1.sa * 100).toFixed(1), 'Q2FY26 21.0%: lagged commodity pass-through, tools/oils, minimum wages, OEM-heavy mix'],
    ['Subsidiaries EBITDA margin (%)', r1((act.ebitda - act.saE) / (act.rev - act.sa) * 100).toFixed(1), r1((q1.ebitda - q1.saE) / (q1.rev - q1.sa) * 100).toFixed(1), `Derived: consolidated less standalone; our path ${r1(subEst)}%`],
    ['Material cost, consolidated (% of revenue)', '53', '51', 'Q2FY26 44% (no interiors then). Standalone gross margin ~55-56% vs ~60% historically (analyst on the call, not disputed)'],
    ['Powertrain-agnostic revenue share', '35%+', '', 'CEO: "nearly 60% of our business is relatively insulated" from powertrain shifts'],
    ['Long-term borrowings (₹ cr)', '574', '1,200 (Mar-26)', 'Mainly the acquisition NCDs; ₹626 cr repaid after the ₹1,000 cr QIP (20-Aug-2026)'],
    ['Cash, bank and liquid deposits (₹ cr)', '1,326', '1,036 (Mar-26)', 'Plus ₹162 cr current investments vs ₹1,242 cr borrowings and ₹96 cr leases: net cash ~₹150 cr'],
    ['Finance cost linked to the Antolin deal (₹ cr)', '23.4', '25.2', 'Deck: "expected to be normalised once the debt is repaid"'],
    ['New business wins (mature-year revenue)', '>₹1,000 cr', '', 'Over and above the ~₹6,000 cr base business (CEO)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Krishnakumar Srinivasan, MD & CEO', 'Margins were temporarily affected by factors that are largely external, including elevated commodity prices, elevated direct material costs like tools, oils, etcetera, a change in the sales mix and the revision in the minimum wages.', 'call'],
  ['Krishnakumar Srinivasan, MD & CEO', 'I expect that the next 2 years will get more or less toned down to the CAGR to achieve a total CAGR of around 7% to 8%. ... I don\'t expect the rate of around 17% to 20% to continue for the next 2 years.', 'call'],
  ['Krishnakumar Srinivasan, MD & CEO', 'Let\'s say that we are operating at a capacity utilization of 75% to 80% and suddenly market goes up to 30%, 35%, in the OE alone, then you tend to ensure that we should not lose any of the market share.', 'call'],
  ['Krishnakumar Srinivasan, MD & CEO', 'From a mature year win standpoint, it should be over INR 1,000 crores easily between all our businesses. This is over and above our existing regular standard businesses of around ... INR 6,000 crores.', 'call'],
  ['Krishnakumar Srinivasan, MD & CEO', 'So if you really see it is 19.9% in Q2, which is almost 20%, which from my standpoint is amongst the best in the industry.', 'call'],
  ['Krishnakumar Srinivasan, MD & CEO', 'Most of the debt that we had have been closed. And hopefully, the results from third quarter will show some improvement.', 'call'],
  ['Krishnakumar Srinivasan, MD & CEO', 'We are putting up a huge facility in Neemrana ... We already won the businesses from the customers ... We expect that the supplies will start by April.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ig = v => v.map((x, i) => r1((x / (i ? v[i - 1] : A.build.base.interiorsProForma) - 1) * 100));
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
    ['Legacy revenue growth (%)', [11, 10, 9], A.build.growth.legacy],
    ['Legacy EBITDA margin (%)', [20.5, 21, 21], A.build.margin.legacy],
    // Interiors as growth (base: FY26 pro forma ₹1,314 cr), because the page prints drivers to one decimal without separators.
    ['Interiors revenue growth (%; FY27E on FY26 pro forma)', ig([1500, 1710, 1930]), ig(A.build.interiors)],
    ['Other subsidiaries growth (%)', [30, 25, 22], A.build.growth.others],
    ['Finance cost (₹ cr)', [130, 85, 45], A.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const sg = v => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1);
const chgEps = i => r1((ne[i] / oe[i] - 1) * 100);
const eps26 = M.annual.eps[M.annual.labels.indexOf('FY26')]; // ₹119.0: FY26 pro forma on the post-QIP shares (SHRIPISTON.patch.js)
const epsCagr = (Math.pow(ne[2] / eps26, 1 / 3) - 1) * 100;
const out = {
  symbol: 'SHRIPISTON', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volume beat, margin miss: the 21% piston margin is not coming back soon; EPS barely moves. SELL retained',
  verdict: `Revenue ${r1((act.rev / est.rev - 1) * 100)}% above our path and owners' PAT ₹${n0(act.pat)} cr ${r1((act.pat / est.pat - 1) * 100)}% above it, but only on volume: EBITDA was in line at a margin ${Math.round((mg(est) - mg(act)) * 100)} bp below ours. We raise revenue ~4%, cut the legacy margin 100-150 bp and lower interest after the debt repayment: EPS moves ${sg(chgEps(0))}% / ${sg(chgEps(1))}% / ${sg(chgEps(2))}% (FY27-29E) and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} that is ${Math.abs(Math.round(V.upside))}% below the price: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${Math.round(pcg(act.rev, ly.rev))}% YoY, +${Math.round(pcg(act.rev, q1.rev))}% QoQ; our ₹${n0(est.rev)} cr). Standalone +${pcg(act.sa, ly.sa).toFixed(1)}% YoY with industry production up 17-19% after GST 2.0; subsidiaries ₹${n0(act.rev - act.sa)} cr (interiors, moulding, EMFi; no split given), ~${Math.round(((act.rev - act.sa) / (est.int + est.oth) - 1) * 100)}% above our path.`,
    `EBITDA ₹${n0(act.ebitda)} cr matched our ₹${n0(est.ebitda)} cr only because of the revenue beat: margin ${mg(act).toFixed(1)}% (our ${mg(est).toFixed(1)}%, Q2FY26 ${mg(ly).toFixed(1)}%). The standalone margin fell to ${(act.saE / act.sa * 100).toFixed(1)}% (Q1 ${(q1.saE / q1.sa * 100).toFixed(1)}%, Q2FY26 ${(ly.saE / ly.sa * 100).toFixed(1)}%): lagged commodity recovery, tools and oils, the minimum-wage revision and an OEM-heavy mix.`,
    `Owners' PAT ₹${n0(act.pat)} cr (+${Math.round(pcg(act.pat, ly.pat))}% YoY) vs our ₹${n0(est.pat)} cr; finance cost ₹32 cr (₹23 cr of it on the Antolin debt). Standalone PAT fell 11% YoY. ₹736 cr of the QIP went to debt repayment and corporate purposes: long-term borrowings fell from ₹1,200 cr to ₹574 cr, leaving ~₹150 cr of net cash.`,
    `What changed: the CEO expects growth to "tone down" towards the 7-8% market over the next two years. He calls the margin dip temporary, but only the commodity lag clearly is: mix eases as capacity arrives, wages stay. We keep 12x Sep-28E P/E; at ~${r1(M.price.last / pe.metric)}x Sep-28E EPS the stock trades far above its own 13.3x forward median for EPS growth of ~${Math.round(epsCagr)}% a year (FY26-29E).`,
  ],
  results, ops, quotes,
  view: [
    `The quarter confirms the two halves of our initiation thesis. Volume is not the problem: standalone growth of 17% beat our 11%, the subsidiaries ran ~10% above our path, lighting is the fastest-growing part of interiors (CEO), and the moulding business has won ABS-related orders that start in April 2027. Profitability is the problem: consolidated EBITDA margin fell ${Math.round((mg(ly) - mg(act)) * 100)} bp YoY to ${mg(act).toFixed(1)}%, and the legacy piston business, which we had at 20.5% for FY27E, ran at ${(act.saE / act.sa * 100).toFixed(1)}% in Q2.`,
    'We no longer assume the legacy margin returns to 21%. The CEO calls the dip temporary and largely external, and commodity costs are passed through with a one-quarter lag. But the 4-5 pt fall in gross margin (55-56% vs ~60%) also reflects an OEM-heavy mix that eases only as new capacity arrives, a minimum-wage, PF and gratuity revision that is now in the cost base, and tools and oils inflation that lasts as long as the wars. We model 19.0% / 20.0% / 20.0% for FY27-29E (was 20.5 / 21.0 / 21.0). Higher revenue offsets it at the EBITDA line: group EBITDA is within 1% of the initiation.',
    'Below EBITDA, the QIP money retired ₹626 cr of long-term borrowings (mainly the acquisition NCDs) by September, earlier than the on-schedule repayment we had assumed: we cut FY27-28E finance cost by ₹26 cr / ₹20 cr and other income by ₹23 cr / ₹18 cr (less cash on deposit). Net, EPS is within 1% of the initiation. We raise capex to ₹350 cr a year (new Neemrana plant, TGPEL, interiors) on the CEO\'s "very sizable" comment; it affects only the DCF cross-check.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 12x Sep-28E EPS, derived at initiation from SPR's own forward-P/E median since Apr-2021 (13.3x) less the auto-component sector's de-rating (−8.8%). The quarter does not change that evidence: margins fell and growth is set to slow. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 3-Nov-2026 close of ₹${n0(M.price.last)}; the stock fell from ₹4,480 on 29-Oct to ₹4,241 on 2-Nov after the results and recovered to ₹${n0(M.price.last)} after the call. The DCF (₹${n0(dcf.value)}) is the most generous yardstick and is still ~${Math.round((1 - dcf.value / M.price.last) * 100)}% below the price.`,
    scen: [['Bear', SC.bear.tp, '5.5x (own 25th percentile, de-rated) on bear EPS: volumes flatten on the GST base, interiors margins stall, faster EV shift'], ['Base', V.tp, '12x Sep-28E'], ['Bull', SC.bull.tp, '13.5x (own median, no sector de-rating) on bull EPS: growth +3 pts a year, margins +70 bp']],
  },
  risks: [
    'Upside risk to our SELL: the market keeps paying 25-30x for the diversification story; a large accretive acquisition from the cash pile.',
    'Margins recover faster than we assume if commodity costs fall (aluminium easing) and the OEM-heavy mix normalises as capacity comes on.',
    'Interiors and lighting win more content (acoustic headliners, consoles, ambient lighting) and reach mid-teens margins sooner.',
    'Downside: auto volumes fade against the post-GST base; EV adoption in 2-wheelers and cars accelerates; West Asia hurts exports and input costs.',
    'Capital allocation: management is looking at thermal management and mechatronics acquisitions; a high price would dilute returns.',
  ],
  estimates,
  keyFinNote: 'Net profit attributable to owners; FY26 EPS pro forma on the 4.64 cr shares after the Aug-2026 QIP (reported ₹125.4 on 4.40 cr).',
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 30-Oct-2026 results filing (as reported by Autocar Professional that day), the 31-Oct investor presentation, the 2-Nov-2026 earnings call (16:00 IST, after the market closed; audio filed the same day, quoted from the transcript posted later as the record of that call), and the 3-Nov closing price (Screener.in daily series). No pre-results consensus or post-results broker targets were found. Later facts: research/updates/later-facts.json.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SHRIPISTON Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} / EBITDA ${Math.round(est.ebitda)} / PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.ebitda} / ${act.pat}; EPS chg ${[0, 1, 2].map(chgEps)}`);
