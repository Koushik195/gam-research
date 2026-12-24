// Craftsman Automation Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results and call).
// Writes data/raw/CRAFTSMAN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/CRAFTSMAN.json; old estimates from history.json (initiation event); the initiation's quarterly
// path from public/frozen/CRAFTSMAN.json (the 30-Sep model). Usage: node src/model.js CRAFTSMAN && node tools/authoring/CRAFTSMAN.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CRAFTSMAN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CRAFTSMAN.json'), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CRAFTSMAN.json'), 'utf8')); // initiation model
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`CRAFTSMAN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, BN = M.forecast.assumptions.build;
const F0 = M0.forecast.F, B0 = M0.forecast.assumptions.build;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 30-Oct-2026). The call was held on 29-Oct-2026 at 16:00 IST; the transcript was filed on 2-Nov-2026
// and is cited for the call held on 29-Oct. No post-results consensus or broker notes were collected (web search unavailable).
const SRC = {
  call: { t: 'Craftsman Automation Q2FY27 earnings call, 29-Oct-2026 16:00 IST (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9c470058-9159-4dbd-a1d8-7a930d7d7680.pdf' },
  ppt: { t: 'Craftsman Automation Q2FY27 investor presentation, filed with BSE/NSE 29-Oct-2026 (consolidated segment revenue and EBIT)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1276b0fe-717b-4f99-91ef-7015355bcb35.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, excludes other income) and daily price series', url: 'https://www.screener.in/company/CRAFTSMAN/consolidated/' },
};

// GAM Q2 estimate = the initiation's FY27E path spread evenly over Q2-Q4 after the reported Q1: revenue (FY27E Rs10,012 cr
// less Q1 Rs2,432 cr) / 3; segment revenue likewise from the segment build (PT +15%, Al +28%, I&E +25% on FY26); 9-month EBITDA
// margin = (FY27E EBITDA less Q1's Rs384 cr) / 9-month revenue; segment EBIT at the FY27E margins (PT 17.5%, Al 10.6%, I&E 8.0%);
// depreciation (FY27E less Q1's Rs120 cr) / 3; interest ~Rs72 cr a quarter from Q2 (initiation); other income (FY27E Rs75 cr
// less Q1 Rs24 cr) / 3; tax 26.5%; EPS on the post-QIP 2.6154 cr shares.
const Q1 = { rev: 2432, ebitda: 384, dep: 120, oi: 24, pat: 151, eps: 57.56, pt: 623, al: 1479, ie: 330, ptE: 114, alE: 150, ieE: 30 };
const s0 = { pt: B0.base.pt * (1 + B0.ptGrowth[0] / 100), al: B0.base.al * (1 + B0.alGrowth[0] / 100), ie: B0.base.ie * (1 + B0.ieGrowth[0] / 100) };
const est = { rev: (F0.sales[0] - Q1.rev) / 3, pt: (s0.pt - Q1.pt) / 3, al: (s0.al - Q1.al) / 3, ie: (s0.ie - Q1.ie) / 3 };
est.ebitda = est.rev * (F0.ebitda[0] - Q1.ebitda) / (F0.sales[0] - Q1.rev);
est.dep = (F0.dep[0] - Q1.dep) / 3; est.oi = (F0.otherIncome[0] - Q1.oi) / 3; est.int = 72;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - 0.265); est.eps = est.pat / F0.shares;
est.alM = B0.alMargin[0]; est.ptM = B0.ptMargin[0];
const act = { rev: 2945, ebitda: 392, oi: 20, int: 80, dep: 126, pbt: 205, pat: 153, eps: 58.57, pt: 746, al: 1819, ie: 380, ptE: 135, alE: 136, ieE: 29 };
const yq = { rev: 2002, ebitda: 302, pbt: 125, pat: 91, eps: 38.09, pt: 538, al: 1204, ie: 260, ptE: 79, alE: 141, ieE: 4 };
const q1 = { ...Q1, pbt: 201 };
const mg = o => o.ebitda / o.rev * 100, alm = o => o.alE / o.al * 100, ptm = o => o.ptE / o.pt * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Powertrain revenue (₹ cr)', a: act.pt, e: est.pt, c: null, y: yq.pt, q: q1.pt, f: 'n0' },
    { k: 'Aluminium revenue (₹ cr)', a: act.al, e: est.al, c: null, y: yq.al, q: q1.al, f: 'n0' },
    { k: 'Industrial & Eng. revenue (₹ cr)', a: act.ie, e: est.ie, c: null, y: yq.ie, q: q1.ie, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Powertrain EBIT margin (%)', a: ptm(act), e: est.ptM, c: null, y: ptm(yq), q: ptm(q1), f: 'pct', bp: true },
    { k: 'Aluminium EBIT margin (%)', a: alm(act), e: est.alM, c: null, y: alm(yq), q: alm(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E spread evenly over Q2-Q4 after the reported Q1 (revenue ₹${n0(est.rev)} cr, EBITDA margin ${r1(mg(est))}%, depreciation ₹${n0(est.dep)} cr, interest ₹72 cr, other income ₹${n0(est.oi)} cr, tax 26.5%; segment margins at the FY27E build). Consensus: no pre-results poll collected. Q2FY26 EPS on pre-QIP shares (QIP of ₹2,000 cr in Jun-2026). EBITDA excludes other income (company-reported EBITDA ₹412 cr includes it).`,
  src: [SRC.ppt, SRC.scr],
};

const g = (a, b) => (a / b - 1) * 100;
const ops = {
  // Page labels these tables "Industry vertical" / "Geography" with QoQ / YoY columns (pilot layout): here segment revenue and segment EBIT growth.
  verticals: [['Powertrain revenue', g(act.pt, q1.pt), g(act.pt, yq.pt)], ['Aluminium Products revenue', g(act.al, q1.al), g(act.al, yq.al)], ['Industrial & Engineering revenue', g(act.ie, q1.ie), g(act.ie, yq.ie)], ['Total revenue', g(act.rev, q1.rev), g(act.rev, yq.rev)]],
  geos: [['Powertrain EBIT', g(act.ptE, q1.ptE), g(act.ptE, yq.ptE)], ['Aluminium Products EBIT', g(act.alE, q1.alE), g(act.alE, yq.alE)], ['Industrial & Engineering EBIT', g(act.ieE, q1.ieE), g(act.ieE, yq.ieE)], ['EBITDA (Screener basis)', g(act.ebitda, q1.ebitda), g(act.ebitda, yq.ebitda)]],
  kpis: [
    ['Powertrain EBIT margin (%)', r1(ptm(act)).toFixed(1), r1(ptm(q1)).toFixed(1), 'Operating leverage; tractors to contract in H2 (CMD)'],
    ['Aluminium EBIT margin (%)', r1(alm(act)).toFixed(1), r1(alm(q1)).toFixed(1), 'High-cost metal inventory as prices fell, gas costs, new-plant start-up'],
    ['Industrial & Eng. EBIT margin (%)', r1(act.ieE / act.ie * 100).toFixed(1), r1(q1.ieE / q1.ie * 100).toFixed(1), 'Storage and contract manufacturing; Q2FY26 was 1.5%'],
    ['H1FY27 revenue / EBITDA / PAT (₹ cr)', '5,377 / 776 / 304', '3,786 / 567 / 161', 'H1FY26 in the previous-quarter column; +42% / +37% / +89% YoY (Screener basis)'],
    ['Gross debt, consolidated (₹ cr)', '3,618', '3,340 (Mar-26)', 'Rises despite QIP-funded repayment: capex and working capital; net debt ~₹3,000 cr (CMD)'],
    ['Capex (₹ cr)', '~1,100 (H1)', '–', 'Q3 ₹500-600 cr, little in Q4 (CMD): FY27E ~₹1,800 cr'],
    ['Alloy-wheel utilisation (%)', '~70', '–', 'Past couple of months (CMD)'],
    ['Large-engine (data-centre gensets) castings', '–', '–', 'US$100 mn run-rate by FY30; 30% in FY28, 50% in FY29 (CMD)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Srinivasan Ravi, CMD', 'Yes, we have seen some corrections of the margins in Aluminum that is not a correction, it is a temporary correction. We had increased our inventory because of the shortage of raw material and also the prices which were increasing dropped suddenly so we had an impact of that.', 'call'],
  ['Srinivasan Ravi, CMD', 'There is a one-time impact, but it does not go into impact on the longer term. Yes, on Q2 especially, yes. And in Q3, there will be very marginal and Q4, there will be nothing there.', 'call'],
  ['Srinivasan Ravi, CMD', 'Commodity price is a subject where we cannot get the increased Aluminum price, we cannot get a margin for that Aluminum also. So, we have to look at it that way. Some moderation will be there.', 'call'],
  ['Srinivasan Ravi, CMD', 'Overall I think we will be at 1.7-1.8 net debt to EBITDA on a consolidated basis for the year. And I mentioned that the inflection point for us is around Rs. 1,850 crores sort of EBITDA which we will reach next year.', 'call'],
  ['Srinivasan Ravi, CMD', 'Q3 on a console level will be between Rs. 500 crores-Rs. 600 crore on the CAPEX ... Q4 we might not do much CAPEX.', 'call'],
  ['Srinivasan Ravi, CMD', 'Between Q1 and Q2, there is nothing significant on the commodity. It will be very marginal. Actually, all other things between Q1 and Q2, we have to take it as real growth mostly.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segRev = (B, k) => { let v = B.base[k]; return B[k + 'Growth'].map(x => (v *= 1 + x / 100)); };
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
    ['Powertrain revenue growth (%)', B0.ptGrowth, BN.ptGrowth],
    ['Aluminium revenue growth (%)', B0.alGrowth, BN.alGrowth],
    ['I&E revenue growth (%)', B0.ieGrowth, BN.ieGrowth],
    ['Powertrain EBIT margin (%)', B0.ptMargin, BN.ptMargin],
    ['Aluminium EBIT margin (%)', B0.alMargin, BN.alMargin],
  ],
};
const alNew = segRev(BN, 'al'), alOld = segRev(B0, 'al');

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = i => Math.round((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'CRAFTSMAN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volume beat, aluminium margin miss: EPS up ${Math.min(epsChg(0), epsChg(1), epsChg(2))}-${Math.max(epsChg(0), epsChg(1), epsChg(2))}%, target ₹${n0(V.tp)}, still ${rating}`,
  verdict: `Revenue beat our path by ${Math.round(g(act.rev, est.rev))}% but EBITDA was only in line as the margin fell to ${r1(mg(act))}% (our ${r1(mg(est))}%); PAT ₹${act.pat} cr was ${Math.abs(Math.round(g(act.pat, est.pat)))}% ${act.pat < est.pat ? 'below' : 'above'} our path. We raise FY27-29E EPS by ${epsChg(0)}%/${epsChg(1)}%/${epsChg(2)}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} that is ${Math.round(V.upside)}%: ${rating} ${rating === prev.rating ? 'maintained' : ''}.`.replace(/ \.$/, '.'),
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +${Math.round(g(act.rev, yq.rev))}% YoY and +${Math.round(g(act.rev, q1.rev))}% QoQ, ${Math.round(g(act.rev, est.rev))}% above our ₹${n0(est.rev)} cr path. All three segments grew: powertrain +${Math.round(g(act.pt, yq.pt))}% YoY, aluminium +${Math.round(g(act.al, yq.al))}%, industrial & engineering +${Math.round(g(act.ie, yq.ie))}%. The CMD says Q2's QoQ growth was "mostly" real, not aluminium prices.`,
    `EBITDA ₹${act.ebitda} cr was in line with our ₹${n0(est.ebitda)} cr only because of the volume: margin ${r1(mg(act))}% (Q1 ${r1(mg(q1))}%, our ${r1(mg(est))}%). Aluminium EBIT margin fell to ${r1(alm(act))}% (Q1 ${r1(alm(q1))}%) on high-cost metal bought during the spike, gas costs and new-plant start-up. Powertrain stayed strong at ${r1(ptm(act))}%.`,
    `Below EBITDA: depreciation ₹${act.dep} cr and interest ₹${act.int} cr; PAT ₹${act.pat} cr (+${Math.round(g(act.pat, yq.pat))}% YoY, flat QoQ). Gross debt rose to ₹3,618 cr despite the QIP: H1 capex ~₹1,100 cr and working capital. Guidance: Q3 capex ₹500-600 cr, net debt / EBITDA 1.7-1.8x at FY27 end.`,
    `What changed: a higher revenue base (FY27E +${Math.round((F.sales[0] / M.annual.sales[M.annual.sales.length - 1] - 1) * 100)}%, was +24%) but lower aluminium margins (FY28E ${BN.alMargin[1]}%, was ${B0.alMargin[1]}%). EPS rises ${Math.min(epsChg(0), epsChg(1), epsChg(2))}-${Math.max(epsChg(0), epsChg(1), epsChg(2))}%; on the unchanged 25.5x Sep-28E P/E the target rises to ₹${n0(V.tp)}. The stock fell 5% on 30-Oct but still trades above our bull-case multiple: ${rating}.`,
  ],
  results, ops, quotes,
  view: [
    `Growth is running well ahead of our initiation. H1 revenue of ₹5,377 cr (+42% YoY) is 54% of our old FY27E; the capacity built over FY24-27 (Hosur, DR Axion's second plant, the Bhiwadi and Kothavadi lines) is filling faster than we assumed, and powertrain has recovered from FY26's weak base. We now model FY27E revenue of ₹${n0(F.sales[0])} cr (H2 near the Q2 run-rate: tractors soften, Sunbeam exits low-margin customers, aluminium prices ease) and trim FY28E growth to ${r1((F.sales[1] / F.sales[0] - 1) * 100)}% off the higher base. Aluminium revenue FY28E ₹${n0(alNew[1])} cr (was ₹${n0(alOld[1])} cr).`,
    `Margins are the problem we flagged. The initiation assumed aluminium EBIT would climb from 10% to 11-12% with Sunbeam's turnaround; instead it fell to ${r1(alm(act))}%. Management calls it temporary (inventory loss "very marginal" in Q3, nil in Q4) and is negotiating price resets of 6-20% on value-add for legacy parts, but also warns of "some moderation" as metal inflation carries no margin. We take the middle road: aluminium EBIT ${BN.alMargin[0]}% in FY27E (H2 ~10%), ${BN.alMargin[1]}% / ${BN.alMargin[2]}% in FY28-29E (were ${B0.alMargin[1]}% / ${B0.alMargin[2]}%). Group EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% / ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}%; FY28E EBITDA ₹${n0(F.ebitda[1])} cr is close to the CMD's ~₹1,850 cr "inflection point".`,
    `Balance sheet: capex is higher (FY27E ₹1,800 cr, was ₹1,500 cr) and working capital has absorbed cash, so interest is ₹20 cr higher in FY27E. Tax is lower (25% in H1). Net, EPS rises ${epsChg(0)}% / ${epsChg(1)}% / ${epsChg(2)}% for FY27-29E. The data-centre genset castings (US$100 mn peak run-rate by FY30) are unchanged in our numbers.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (25.5x P/E on Sep-28E EPS, derived at initiation from Craftsman's own forward-P/E median and the auto-component de-rating); one month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% from the 30-Oct-2026 close of ₹${n0(M.price.last)} (₹10,833 on 29-Oct, down 5.2% on the results). At that price the stock trades at ${r1(M.price.last / pe.metric)}x Sep-28E EPS, ${M.price.last / pe.metric > 28 ? 'above' : 'below'} our 28x bull-case multiple.`,
    scen: [['Bear', SC.bear.tp, '17.5x: CV/tractor downturn, aluminium resets fail, new plants half empty'], ['Base', V.tp, '25.5x Sep-28E EPS'], ['Bull', SC.bull.tp, '28x: price resets land, aluminium back to 12%+, large-engine ramp early']],
  },
  risks: [
    'Upside: aluminium price resets and past-cost compensation land in full in Q3-Q4, taking segment EBIT back to 12-13% (the CMD\'s "normal").',
    'Upside: faster ramp of the US$100 mn data-centre engine castings order or a second phase, and PV export programmes from India.',
    'Downside: customers refuse pass-through; aluminium and gas prices swing again; new plants stay sub-scale longer.',
    'Tractor and CV demand soften in H2 (CMD expects tractors to contract for two quarters).',
    'Balance sheet: gross debt ₹3,618 cr and rising working capital; capex overruns would push net debt / EBITDA above the 1.7-1.8x guided.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results, investor presentation and earnings call held on 29-Oct (transcript later filed with BSE/NSE), Screener.in quarterly data and the 30-Oct closing price (Screener.in daily series). No consensus figure or post-results broker targets were collected.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CRAFTSMAN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
