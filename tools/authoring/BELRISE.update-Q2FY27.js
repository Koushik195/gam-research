// Belrise Industries Q2FY27 results update (dated 16-Nov-2026, the trading day after the 13-Nov-2026 results; the
// earnings call was held on the morning of 16-Nov-2026). Writes data/raw/BELRISE/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/BELRISE.json; old estimates from
// history.json (initiation); the initiation's FY27 depreciation, interest and other income from public/frozen/BELRISE.json.
// Usage: node src/model.js BELRISE && node tools/authoring/BELRISE.update-Q2FY27.js && node src/model.js BELRISE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BELRISE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BELRISE.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'BELRISE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const OLD = FZ.forecast.assumptions;
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`BELRISE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 16-Nov-2026 close).
const SRC = {
  ppt: { t: 'Belrise Q2 & H1 FY27 investor presentation, filed with BSE/NSE 13-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3f5282dd-2738-4a97-87ba-bca204752968.pdf' },
  call: { t: 'Belrise Q2 & H1 FY27 earnings call, 16-Nov-2026 (morning; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=40191d94-0f17-4ad0-8ea1-fc00de408b88.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/BELRISE/consolidated/' },
};

// Q2FY27 GAM estimate = the rest-of-year path implied by the initiation's FY27 forecasts after the known Q1:
// manufacturing FY27E Rs9,127 cr (+18%) less Q1 Rs2,198 cr leaves +17.4% YoY for Q2-Q4 (on Q2-Q4FY26 Rs5,902 cr), applied
// to Q2FY26 Rs1,860 cr; trading FY27E Rs1,721 cr (-3%) less Q1 Rs349 cr leaves +2.1% for Q2-Q4, applied to Q2FY26 Rs494 cr.
// Margins: what Q2-Q4 needed to reach the FY27E 13.2% manufacturing / 4.5% trading margins after Q1's 12.7% / 4.0%.
// Depreciation, interest and other income: (initiation FY27E - Q1 actual) / 3; tax 25.5%.
const L0 = OLD.lineBuild, fy26 = L0.fy26;
const q1 = { mfg: 2197.9, trd: 348.6, rev: 2546.5, ebitda: 293.3, mfgE: 279.3, dep: 99, int: 46, oi: 18, pat: 121.7, eps: 1.37 };
const q2fy26 = { mfg: 1860.1, trd: 493.5, rev: 2353.5, ebitda: 296.2, mfgE: 266.3, pat: 133.0, eps: 1.49 };
const q1fy26 = { mfg: 1832.3, trd: 429.9 };
const mfg27 = fy26.manufacturing * (1 + L0.mfgGrowth[0] / 100), trd27 = fy26.trading * (1 + L0.tradingGrowth[0] / 100);
const gM = (mfg27 - q1.mfg) / (fy26.manufacturing - q1fy26.mfg), gT = (trd27 - q1.trd) / (fy26.trading - q1fy26.trd);
const mM = (mfg27 * L0.mfgMargin[0] - q1.mfg * 12.7) / (mfg27 - q1.mfg), mT = (trd27 * L0.tradingMargin[0] - q1.trd * 4.0) / (trd27 - q1.trd);
const est = { mfg: q2fy26.mfg * gM, trd: q2fy26.trd * gT };
est.rev = est.mfg + est.trd; est.mfgE = est.mfg * mM / 100; est.ebitda = est.mfgE + est.trd * mT / 100;
est.pbt = est.ebitda - (F0.dep[0] - q1.dep) / 3 - (F0.interest[0] - q1.int) / 3 + (F0.otherIncome[0] - q1.oi) / 3;
est.pat = est.pbt * (1 - OLD.taxRate[0] / 100); est.eps = est.pat / sh;
// Q2FY27 actual (presentation; Rs crore): adjusted PAT excludes a Rs0.3 cr exceptional gain. EPS as reported (weighted shares).
const act = { mfg: 2344.1, trd: 402.2, rev: 2746.4, ebitda: 330.6, mfgE: 317.0, pbt: 220.75, pat: 166.3, eps: 1.72, oi: 36.3 };
const mg = (e, r) => e / r * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Manufacturing revenue (₹ cr)', a: act.mfg, e: est.mfg, c: null, y: q2fy26.mfg, q: q1.mfg, f: 'n0' },
    { k: 'Trading revenue (₹ cr)', a: act.trd, e: est.trd, c: null, y: q2fy26.trd, q: q1.trd, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act.ebitda, act.rev), e: mg(est.ebitda, est.rev), c: null, y: mg(q2fy26.ebitda, q2fy26.rev), q: mg(q1.ebitda, q1.rev), f: 'pct', bp: true },
    { k: 'Manufacturing EBITDA margin (%)', a: mg(act.mfgE, act.mfg), e: mM, c: null, y: mg(q2fy26.mfgE, q2fy26.mfg), q: mg(q1.mfgE, q1.mfg), f: 'pct', bp: true },
    { k: 'Adj. PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the Q2-Q4 path implied by the initiation's FY27E after the known Q1: manufacturing +${r1((gM - 1) * 100)}% YoY at ${r1(mM)}% margin, trading +${r1((gT - 1) * 100)}% at ${r1(mT)}%, depreciation, interest and other income at (FY27E - Q1) / 3, tax 25.5%. Consensus: no pre-results poll found (not shown). Reported EPS is on weighted shares (QIP of Jul-2026); our estimate is on the post-QIP 96.7 cr shares.`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  // The page labels these columns "QoQ CC / YoY CC" (TCS template); for Belrise they are plain QoQ / YoY growth in rupees.
  verticals: [['2W + 3W (80% of mfg.)', 4.4, 23.8], ['Passenger vehicles (5%)', 25.9, 40.6], ['Commercial vehicles (10%)', 20.3, 46.6], ['Others incl. aerospace (5%)', 2.6, 15.2], ['ICE-specific parts (24%)', 7.9, 16.6], ['Powertrain-agnostic (71%)', 6.6, 22.1]],
  geos: [['Manufacturing revenue', 6.7, 26.0], ['Trading of goods', 15.4, -18.5], ['Revenue from operations', 7.9, 16.7], ['Manufacturing EBITDA', 13.5, 19.0], ['EBITDA', 12.7, 11.6], ['Adj. PAT', 36.7, 25.0]],
  kpis: [
    ['Manufacturing EBITDA margin (%)', '13.5', '12.7', '+80 bp QoQ; "return to stable margins" after Q1 cost pressure'],
    ['Trading EBITDA margin (%)', '3.4', '4.0', 'Still under pressure; management expects normalcy "over the next few quarters"'],
    ['Gross margin (%)', '20.3', '20.0', '+100 bp YoY (mix: trading share down to 15% of revenue)'],
    ['Exports (% of manufacturing revenue)', '4.8', '4.5', '₹112 cr'],
    ['Aerospace & defence (% of mfg. revenue)', '2.5-3.5', '–', 'Management estimate; target >10% in 12-18 months (organic + acquisitions)'],
    ['ROACE (%)', '15.3 (H1)', '14.7 (FY26)', 'Excludes ~₹1,200 cr of unused QIP cash; ambition: high teens'],
    ['Adj. PAT margin (%)', '6.1', '4.8', 'Other income ₹36 cr (QIP cash), finance cost ₹44 cr'],
    ['New programmes (peak revenue)', '₹250-320 cr', '–', 'Dharwad CV chassis ₹150-200 cr, Sambhajinagar 3W body ₹100-120 cr; both SOP Q1FY28'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Shrikant Badve, Managing Director', 'Last quarter, we had indicated that the worst of the cost pressures were behind us, and we are pleased to report a return to stable margins this quarter.', 'call'],
  ['Swastid Badve, GM (Finance & EV)', 'As of now, no revision in guidance. We continue to maintain our guidance of mid-teens revenue growth with stable EBITDA margins.', 'call'],
  ['Swastid Badve, GM (Finance & EV)', 'At peak capacity, we expect this facility to generate annual revenues of INR 1,500-2,000 million.', 'call'],
  ['Swastid Badve, GM (Finance & EV)', 'Trading business margins are seeing a bit of pressure ... we expect some return to normalcy over the next few quarters.', 'call'],
  ['Swastid Badve, GM (Finance & EV)', '[On the shrinking trading share] That is definitely intentional. I think our focus definitely remains on the manufacturing business.', 'call'],
  ['Swastid Badve, GM (Finance & EV)', '[On the promoter-company merger] ... we expect it to happen maybe at the fag end of Q4 FY27 or at Q1 FY28.', 'call'],
  ['Sumedh Badve, President (Strategy)', 'While our first order is relatively small, we are already in discussion for additional categories, including MLB ... and FATP ... fixtures.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), L = A.lineBuild;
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
    ['Manufacturing growth (%)', L0.mfgGrowth, L.mfgGrowth],
    ['Trading growth (%)', L0.tradingGrowth, L.tradingGrowth],
    ['Manufacturing EBITDA margin (%)', L0.mfgMargin, L.mfgMargin],
    ['Trading EBITDA margin (%)', L0.tradingMargin, L.tradingMargin],
  ],
};
const chgPat = F.pat.map((p, i) => (p / old.pat[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'BELRISE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Manufacturing +26% at a 13.5% margin; trading keeps shrinking. Estimates up ~2-3%, target ₹230, HOLD',
  verdict: `A clear beat: EBITDA ${r1((act.ebitda / est.ebitda - 1) * 100)}% and adj. PAT ${r1((act.pat / est.pat - 1) * 100)}% above our path. We raise FY27-29E EPS by ${r1(Math.min(...chgPat))}-${r1(Math.max(...chgPat))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after a 9% jump on 16-Nov the stock at ₹${n0(M.price.last)} is ${r1(Math.abs(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} target: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+16.7% YoY, +7.9% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path. Manufacturing ₹${n0(act.mfg)} cr (+26% YoY; H1 +23%) against our ~${r1((gM - 1) * 100)}%: 2W/3W +24%, CV +47%, PV +41%. Trading ₹${n0(act.trd)} cr (-18.5%), which management now calls an intentional shrink.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 12.0% (Q1 11.5%; our ${r1(mg(est.ebitda, est.rev))}%): manufacturing margin back to 13.5% (Q1 12.7%, our ${r1(mM)}%), trading 3.4%. Adj. PAT ₹${n0(act.pat)} cr (+25% YoY) vs our ₹${n0(est.pat)} cr; other income ₹36 cr from the QIP cash.`,
    'Order wins add ₹250-320 cr of peak revenue from Q1FY28 (Dharwad CV chassis, Sambhajinagar 3W body/chassis), plus a 6th suspension OEM (Q3FY27), first Japanese and European PV sheet-metal orders and a maiden CNC-fixture order from a US smartphone maker\'s ecosystem. Guidance unchanged: mid-teens revenue growth, stable margins.',
    `What changed: manufacturing growth FY27E 18% -> 21%, trading -3% -> -14%; manufacturing margin 13.3% (was 13.2%), trading margin cut. Revenue barely moves (+0.3%) but mix lifts EBITDA ~1.5% and EPS 2-3%. Same 26.5x Sep-28E P/E; the rating moves to HOLD on the house rule, not on a change of view.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the main question from our initiation, whether the Q1 margin dip (12.7% in manufacturing) was cost lag or competition: it was cost lag. Manufacturing margin recovered 80 bp QoQ to 13.5% on 26% growth, the fastest since listing, and growth was broad (CV and PV faster than 2W). The base business is doing better than we modelled.',
    'Trading is going the other way and faster than we assumed (-19% in H1 against our -3% for the year, margin 3.4%). Management is explicit that this is a deliberate shift to manufacturing. That is good for quality (mix lifted gross margin 100 bp YoY), but it means group revenue grows only mid-teens even as manufacturing grows in the 20s, which is why our revenue barely changes while EBITDA and EPS rise ~2-3%.',
    'We still see the stock as fully valued. At ₹235 it trades at ~36x FY27E and ~29.5x FY28E EPS on our new estimates, above the 26.5x we pay, already pricing much of the new-vertical optionality (aerospace 2.5-3.5% of manufacturing revenue, consumer-electronics fixtures still small). The order wins mostly start in Q1FY28 and are within our FY28E +16% manufacturing growth. Acquisitions from the ~₹1,200 cr of unused QIP cash and the BAPL/EITSPL merger (expected end-Q4FY27/Q1FY28) remain outside our numbers.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (26.5x P/E on Sep-28E EPS, derived at initiation from Belrise's own forward-P/E median since listing and the auto-component sector move; the street also uses P/E) and roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% vs the 16-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 9.2% on 16-Nov from ₹215.20 on 13-Nov.`,
    scen: [['Bear', SC.bear.tp, '24.5x: 2W demand fades, trading stays weak, aerospace losses persist; margin ~1 pt lower'], ['Base', V.tp, '26.5x Sep-28E'], ['Bull', SC.bull.tp, '28x: new programmes and non-auto lines ramp, manufacturing margin ~14%, accretive QIP-funded acquisitions']],
  },
  risks: [
    'Upside: QIP cash (~₹1,200 cr unused) buys earnings-accretive businesses; the electronics and aerospace lines scale faster than modelled.',
    'Upside: the BAPL/EITSPL merger, done near book value, adds profit not in our base once NCLT approves.',
    'Downside: two-wheeler demand slows after the GST-cut boost; customer concentration (2W/3W 80% of manufacturing).',
    'Downside: steel and wage costs recovered late again; trading margin stays at 3-4%.',
    'Execution of four new plants and acquired overseas units (SDM, Chester Hall).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results and investor presentation, the 16-Nov-2026 earnings call (held in the morning), and the 16-Nov closing price (Screener.in daily series). Later filings are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BELRISE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chgPat.map(r1)}`);
