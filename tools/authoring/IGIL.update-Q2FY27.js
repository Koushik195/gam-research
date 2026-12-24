// International Gemological Institute (IGI) Q2FY27 (Jul-Sep 2026) results update, dated 22-Oct-2026: the trading day after the
// 21-Oct-2026 results (filed after the market close; earnings call the same evening). Year-end: April-March since the 15-month
// FY26 (Jan-2025 to Mar-2026; AR 2025-26), so the Jul-Sep quarter is Q2FY27 ("quarter and half year ended September 30, 2026").
// Writes data/raw/IGIL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/IGIL.json; old estimates are the initiation's (history.json events[0]); the implied quarterly estimate uses the
// frozen initiation model (public/frozen/IGIL.json). Usage: node src/model.js IGIL && node tools/authoring/IGIL.update-Q2FY27.js && node src/model.js IGIL
const fs = require('fs');
const path = require('path');
const { buyBelow, sellAbove } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IGIL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IGIL.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'IGIL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-22';
if (M.meta.asOf !== DATE) throw new Error(`IGIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F, A0 = FZ.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10, p1 = v => r1(v).toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const inr2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}%`;
const pct = (a, b) => (a - b) / Math.abs(b) * 100;
// Closes (Screener.in daily series, NSE): 22-Oct (update date; 10% upper circuit) and 21-Oct (results came after the close).
const CLOSE = 353.2, PREV_CLOSE = 321.1;
if (M.price.lastDate !== DATE || Math.abs(M.price.last - CLOSE) > 0.005) console.warn(`WARNING: model price ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the end of 22-Oct-2026).
const SRC = {
  ppt: { t: 'IGI investor presentation, Q2 & H1 FY27 (BSE/NSE, 21-Oct-2026): consolidated and India standalone P&L by certification category, reports, ARP, balance sheet, H1 cash flow', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1b597ebf-3677-44ad-be54-9ff3812d31e2.pdf' },
  call: { t: 'IGI Q2 & H1 FY27 earnings call, 21-Oct-2026, evening (hosted by MUFG Intime; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7a71af2e-a92d-4323-8ea1-89a4f1110e29.pdf' },
  tb: { t: 'Trade Brains, 22-Oct-2026 10:48 IST (10% upper circuit; QoQ and YoY summary)', url: 'https://tradebrains.in/indian-markets/smallcap-stock-hits-10-upper-circuit-after-reporting-43-yoy-profit-growth-in-q2-fy27-12716429' },
  scr: { t: 'Screener.in quarterly results (consolidated; EPS) and daily closes (22-Oct-2026: ₹353.20)', url: 'https://www.screener.in/company/IGIL/consolidated/' },
};

// Consolidated quarters (₹ cr; presentation, INR mn / 10). EBITDA excludes other income (company and Screener basis).
// Categories: nd = natural loose, lgd = lab-grown loose, ndj / lgdj = natural / lab-grown jewellery, gem = gemstones & other (AGL), ooi = other operating income.
const Qs = {
  act: { rep: 4.35, arp: 891, nd: 52.9, lgd: 211.1, ndj: 63.5, lgdj: 35.6, gem: 24.4, ooi: 10.5, rev: 398.0, ebitda: 244.5, oi: 18.8, fin: 2.1, dep: 15.6, pbt: 245.6, pat: 185.8, eps: 4.30 },
  q1: { rep: 3.56, arp: 1010, nd: 50.4, lgd: 209.5, ndj: 51.4, lgdj: 28.1, gem: 20.4, ooi: 11.0, rev: 370.8, ebitda: 223.8, oi: 15.8, fin: 2.9, dep: 13.9, pbt: 222.8, pat: 165.7, eps: 3.84 },
  ly: { rep: 3.45, arp: 854, nd: 49.0, lgd: 153.8, ndj: 61.5, lgdj: 24.3, gem: 5.7, ooi: 9.6, rev: 303.7, ebitda: 176.3, oi: 12.5, fin: 2.1, dep: 11.1, pbt: 175.5, pat: 129.8, eps: 3.00 },
};
const { act, q1, ly } = Qs;
const h1 = { rev: act.rev + q1.rev, ebitda: act.ebitda + q1.ebitda, pat: act.pat + q1.pat }, h1ly = { rev: 604.6, ebitda: 349.7, pat: 256.3 };
const SA = { rev: [305.6, 286.2, 240.8], ebitda: [212.3, 197.0, 175.4], rep: [3.68, 3.21, 3.08] }; // India standalone: Q2FY27, Q1FY27, Q2FY26

// GAM's Q2 estimate = the initiation's FY27E path on the year-ago quarter: each category x its FY27E growth (lab-grown loose +21%,
// natural loose +7%, natural jewellery +3%, lab-grown jewellery +30%, other operating income +10%); gemstones (AGL, consolidated from
// Feb-2026) = a third of FY27E gemstone revenue after Q1. EBITDA margin = Q2FY26 margin + (FY27E 61.0% - FY26 60.1%). Other income,
// depreciation and finance cost = FY27E less Q1 actual, spread over three quarters; 25.5% tax; engine shares.
const G0 = A0.revenueBuild.growth, B0 = A0.revenueBuild.base;
const est = { nd: ly.nd * (1 + G0.nd[0] / 100), lgd: ly.lgd * (1 + G0.lgd[0] / 100), ndj: ly.ndj * (1 + G0.ndj[0] / 100), lgdj: ly.lgdj * (1 + G0.lgdj[0] / 100), ooi: ly.ooi * (1 + G0.ooi[0] / 100), gem: (B0.gem * (1 + G0.gem[0] / 100) - q1.gem) / 3 };
est.rev = est.nd + est.lgd + est.ndj + est.lgdj + est.ooi + est.gem;
est.m = ly.ebitda / ly.rev * 100 + (F0.ebitdaMargin[0] - FZ.annual.ebitdaMargin.at(-1));
est.ebitda = est.rev * est.m / 100; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.pbt = est.ebitda + est.oi - (F0.dep[0] - q1.dep) / 3 - (F0.interest[0] - q1.fin) / 3;
est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Reports issued (m)', a: act.rep, e: null, c: null, y: ly.rep, q: q1.rep, f: 'n2' },
    { k: 'Avg. realised price (₹/report)', a: act.arp, e: null, c: null, y: ly.arp, q: q1.arp, f: 'n0' },
    { k: 'Lab-grown loose revenue (₹ cr)', a: act.lgd, e: est.lgd, c: null, y: ly.lgd, q: q1.lgd, f: 'n1' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.m, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n1' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. EBITDA excludes other income (company and Screener basis). GAM est. = the initiation's FY27E path on the year-ago quarter: category revenue at the FY27E category growth (lab-grown loose +${G0.lgd[0]}%, lab-grown jewellery +${G0.lgdj[0]}%, natural loose +${G0.nd[0]}%, natural jewellery +${G0.ndj[0]}%) and gemstones (AGL) at a third of FY27E after Q1; margin ${p1(est.m)}% (Q2FY26 plus the FY27E step-up); other income, depreciation and finance cost at the FY27E run-rate after Q1; 25.5% tax. No pre-results consensus was found in public sources. EPS: Screener.in (basic).`,
  src: [SRC.ppt, SRC.scr],
};

// Operating metrics (presentation; call for subsidiaries and AGL).
const qq = k => [r1(pct(act[k], q1[k])), r1(pct(act[k], ly[k]))];
const sq = k => [r1(pct(SA[k][0], SA[k][1])), r1(pct(SA[k][0], SA[k][2]))];
const cert = o => o.nd + o.lgd + o.ndj + o.lgdj + o.gem, lgShare = o => (o.lgd + o.lgdj) / cert(o) * 100;
const ops = {
  verticalsHead: 'Certification revenue by category (₹ cr)', geosHead: 'Volumes, price and India standalone', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Lab-grown loose (${p1(act.lgd)})`, ...qq('lgd')],
    [`Natural loose (${p1(act.nd)})`, ...qq('nd')],
    [`Natural-diamond jewellery (${p1(act.ndj)})`, ...qq('ndj')],
    [`Lab-grown jewellery (${p1(act.lgdj)})`, ...qq('lgdj')],
    [`Gemstones and other, incl. AGL (${p1(act.gem)})`, ...qq('gem')],
    [`Other operating income (${p1(act.ooi)})`, ...qq('ooi')],
  ],
  geos: [
    [`Reports issued, group (${act.rep.toFixed(2)} m)`, ...qq('rep')],
    [`Avg. realised price, group (₹${act.arp})`, ...qq('arp')],
    [`India standalone revenue (₹${p1(SA.rev[0])} cr)`, ...sq('rev')],
    [`India standalone reports (${SA.rep[0].toFixed(2)} m)`, ...sq('rep')],
    [`India standalone EBITDA (₹${p1(SA.ebitda[0])} cr)`, ...sq('ebitda')],
  ],
  kpis: [
    ['EBITDA margin, group (%)', p1(mg(act)), p1(mg(q1)), `Q2FY26 ${p1(mg(ly))}%; H1 ${p1(h1.ebitda / h1.rev * 100)}% (+${Math.round((h1.ebitda / h1.rev - h1ly.ebitda / h1ly.rev) * 1e4)} bp)`],
    ['EBITDA margin, India standalone (%)', p1(SA.ebitda[0] / SA.rev[0] * 100), p1(SA.ebitda[1] / SA.rev[1] * 100), `Q2FY26 ${p1(SA.ebitda[2] / SA.rev[2] * 100)}%: senior hires, marketing and commissions`],
    ['Subsidiaries\' revenue growth, YoY (%)', '49', '–', '31% without AGL (CFO); AGL added ~3 points to group revenue growth'],
    ['Lab-grown share of certification revenue (%)', p1(lgShare(act)), p1(lgShare(q1)), `Loose + jewellery; Q2FY26 ${p1(lgShare(ly))}%`],
    ['ARP growth without AGL, YoY (%)', '2', '–', 'Group ARP +4%: 2 points AGL, 2 points a higher lab-grown loose mix (54% vs 52%)'],
    ['Cash and bank balances (₹ cr)', '1,074.9', '800.5 (Mar-26)', 'No borrowings; lease liabilities ₹150 cr'],
    ['H1 operating cash flow (₹ cr)', '415.7', '–', '89% of H1 EBITDA; receivables ₹240 cr (₹289 cr at Mar-26)'],
    ['Interim dividend (₹/share)', '2.55', '–', 'First interim for FY27, declared in August, paid in September'],
    ['Promoter (Blackstone) holding (%)', '76.55', '–', 'At 30-Sep-2026; must fall to 75% (minimum public shareholding)'],
  ],
  src: [SRC.ppt, SRC.call],
};
const quotes = [
  ['Tehmasp Printer, MD & CEO', 'This has been the best quarter in IGI\'s history. Our volumes, our revenue, our EBITDA, and our profits were all the highest we have ever reported.'],
  ['Tehmasp Printer, MD & CEO', 'On supply, large Indian growers are adding reactors and are doubling their capacity in 3 years. Supply is at its base and not at its peak.'],
  ['Tehmasp Printer, MD & CEO', 'Gold prices have been high and volatile. The buyers of the natural diamond jewelry are taking a little longer to decide.'],
  ['Eashwar Iyer, CFO', 'We are revising our 15% and 20% upwards given the fact that H1 delivery has beaten our initial estimates for the full year.'],
  ['Eashwar Iyer, CFO', 'We don\'t anticipate any slowdown as far as lab-grown business is concerned for the coming quarters as well.'],
  ['Eashwar Iyer, CFO (on the India standalone margin)', 'This has been driven by certain investments that we made from an employee leadership standpoint plus additional marketing plus commission expenses.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), dE = ne.map((v, i) => pct(v, oe[i]));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', old: F0.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', A0.revenueGrowth, A.revenueGrowth],
    ['Lab-grown loose growth (%)', A0.revenueBuild.growth.lgd, A.revenueBuild.growth.lgd],
    ['Lab-grown jewellery growth (%)', A0.revenueBuild.growth.lgdj, A.revenueBuild.growth.lgdj],
    ['Gemstones incl. AGL growth (%)', A0.revenueBuild.growth.gem, A.revenueBuild.growth.gem],
    ['Natural jewellery growth (%)', A0.revenueBuild.growth.ndj, A.revenueBuild.growth.ndj],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k), pe = mth('pe'), ev = mth('ev'), dcf = mth('dcf');
const pe0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const r5 = v => Math.round(v / 5) * 5, dTp = pct(V.tp, prev.tp), sinceInit = pct(CLOSE, prev.price), dayMove = pct(CLOSE, PREV_CLOSE);
const h2 = F.sales[0] - h1.rev, h2ly = FZ.annual.sales.at(-1) - h1ly.rev, h2m = (F.ebitda[0] - h1.ebitda) / h2 * 100, h2mly = (FZ.annual.ebitda.at(-1) - h1ly.ebitda) / h2ly * 100;
const saDrop = Math.round((SA.ebitda[2] / SA.rev[2] - SA.ebitda[0] / SA.rev[0]) * 1e4);
const beat = { rev: pct(act.rev, est.rev), ebitda: pct(act.ebitda, est.ebitda), pat: pct(act.pat, est.pat) };
const out = {
  symbol: 'IGIL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-21', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Best quarter yet: lab-grown volumes and AGL lift revenue 31%, guidance raised. EPS up ~9%, target ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `A clear beat: revenue ${sg(beat.rev)}, EBITDA ${sg(beat.ebitda)} and PAT ${sg(beat.pat)} against our path. We raise FY27-29E EPS by ${p1(dE[0])}% / ${p1(dE[1])}% / ${p1(dE[2])}% and the target by ${Math.round(dTp)}% to ₹${n0(V.tp)}; after a ${Math.round(dayMove)}% jump on results day, ₹${inr2(CLOSE)} leaves ${Math.round(upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${p1(act.rev)} cr (${sg(pct(act.rev, ly.rev))} YoY, ${sg(pct(act.rev, q1.rev))} QoQ), ${p1(beat.rev)}% above our path: reports ${sg(pct(act.rep, ly.rep))} to ${act.rep} m; lab-grown loose ${sg(pct(act.lgd, ly.lgd))} (flat on Q1, off a weak Q2FY26), lab-grown jewellery ${sg(pct(act.lgdj, ly.lgdj))}, natural loose ${sg(pct(act.nd, ly.nd))} in a flat market and ₹${p1(act.gem)} cr of gemstones with AGL. ARP ₹${act.arp} (+4% YoY: 2 points AGL, 2 points lab-grown mix).`,
    `EBITDA ₹${p1(act.ebitda)} cr (${sg(pct(act.ebitda, ly.ebitda))} YoY), margin ${p1(mg(act))}% (+${Math.round((mg(act) - mg(ly)) * 100)} bp; our ${p1(est.m)}%): subsidiaries' revenue +49% on largely fixed labs, while the India standalone margin fell to ${p1(SA.ebitda[0] / SA.rev[0] * 100)}% (−${saDrop} bp) on hires, marketing and commissions. PAT ₹${p1(act.pat)} cr (${sg(pct(act.pat, ly.pat))} YoY).`,
    `Guidance raised: the CFO now expects FY27 growth "similar to" H1 (revenue ${sg(pct(h1.rev, h1ly.rev))}, EBITDA ${sg(pct(h1.ebitda, h1ly.ebitda))}) against 15% / 20% given in May, with October "rock solid"; Diwali on 8-Nov moves festive stocking into Q3. H1 operating cash flow ₹416 cr; cash ₹1,075 cr and no debt.`,
    `What changed: FY27E revenue ${sg(pct(F.sales[0], old.sales[0]))} (growth ${p1(F.salesGrowth[0])}%, ~2 points below the H1 pace), EBITDA margin +150 bp a year, other income higher on the larger cash pile; EPS ${sg(dE[0])} / ${sg(dE[1])} / ${sg(dE[2])}. Same ${pe.mult}x Sep-28E P/E: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    `The initiation called IGI a high-quality franchise at a fair price: ~60% margins and leadership in lab-grown certification, against a business that rides one young category, a concentrated grower base and a large private-equity holder that must sell. Q2 supports the quality case. Volumes rose 26%, every category grew, AGL is adding revenue and price, and growers are adding capacity. It also deepens the concentration: lab-grown loose and jewellery were ${p1(lgShare(act))}% of certification revenue (${p1(lgShare(ly))}% a year ago).`,
    `Revenue: the CFO's "similar to H1" implies ~27% for FY27, i.e. H2 growth of ~${Math.round(pct(FZ.annual.sales.at(-1) * 1.27 - h1.rev, h2ly))}% on H2FY26's ₹${n0(h2ly)} cr. We model FY27E ₹${n0(F.sales[0])} cr (+${p1(F.salesGrowth[0])}%), H2 ${sg(pct(h2, h2ly))}: lab-grown loose +28% for the year (H1 +31%), lab-grown jewellery +40%, AGL gemstones ~₹25 cr a quarter, natural loose +7% and natural jewellery +5%. We stay a little below the guidance for two reasons: lab-grown loose revenue was flat from Q1 to Q2 (the YoY jump is partly a weak Q2FY26 base), and Q4 laps FY26's strongest quarter (lab-grown loose +36% QoQ). FY28-29E category growth is unchanged; the larger base and mix give ${p1(F.salesGrowth[1])}% / ${p1(F.salesGrowth[2])}%.`,
    `Margin: H1 was ${p1(h1.ebitda / h1.rev * 100)}% (+${Math.round((h1.ebitda / h1.rev - h1ly.ebitda / h1ly.rev) * 1e4)} bp). Our FY27E ${p1(F.ebitdaMargin[0])}% (was ${p1(A0.ebitdaMargin[0])}%) needs ~${p1(h2m)}% in H2 against ${p1(h2mly)}% in H2FY26, a smaller gain than H1's because India keeps spending on people, brand and commissions (its margin fell ${saDrop} bp in Q2). We keep +0.5 point a year after that. FY27E EBITDA growth is ~${Math.round(F.ebitdaGrowth[0])}%, below the ~34% management implied. Other income rises to ₹${n0(F.otherIncome[0])} cr on ₹1,075 cr of cash; management ranks uses as growth capex, then acquisitions, then dividends.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${p1(pe.metric)} (was ₹${p1(pe0.metric)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (${pe.mult}x P/E on Sep-28E EPS: IGI's own 19.9x median one-year-forward P/E since Jun-2025 times the consumer/jewellery set's −14.4% move, derived at initiation) and roll nothing forward: three weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${p1(upside)}% above the 22-Oct-2026 close of ₹${inr2(CLOSE)}: ${rating}. The stock closed at ₹${inr2(PREV_CLOSE)} before the results (after the market on 21-Oct), hit the 10% upper circuit on 22-Oct and is ${p1(sinceInit)}% above our initiation price; it trades at ${p1(CLOSE / pe.metric)}x Sep-28E EPS. We would turn buyers below ~₹${n0(r5(buyBelow(V.tp)))} and sellers above ~₹${n0(r5(sellAbove(V.tp)))}. EV/EBITDA (₹${n0(ev.value)}) and DCF (₹${n0(dcf.value)}) sit above the target, as at initiation.`,
    scen: [['Bear', SC.bear.tp, '16x: a lab-grown fee cut or a rival lab in Surat, natural stays weak, margin slips toward 59%'], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, '18.5x: growers double capacity, H2 matches H1, AGL goes global, margin toward 64-65%']],
  },
  risks: [
    `Lab-grown concentration: ${p1(lgShare(act))}% of certification revenue; a repeat of the ~25% fee cut of Apr-May 2024, or a rival lab winning large Surat growers, would hit revenue and margin together.`,
    'Grading consistency was questioned on the call (trade checks; GIA has dropped the 4Cs for lab-grown); for a certification brand, trust is the asset.',
    'Natural diamonds: high and volatile gold prices delay jewellery buyers (natural jewellery +3%); natural loose share gains may not offset a weak market.',
    `India margin: standalone EBITDA margin down ${saDrop} bp on hires, marketing and commissions; if the brand spend does not lift volumes, group margin gains stall.`,
    'Supply overhang: Blackstone held 76.55% at 30-Sep-2026 and must sell to 75%; further sales can cap the stock. Festive timing (Diwali on 8-Nov) shifts demand between Q2 and Q3.',
  ],
  estimates,
  keyFinNote: `EPS on ${p1(sh)} cr basic shares; the 1.47 cr ESOP shares (3.4%) are not modelled. CY2023-24 are calendar years; FY26 = Apr-2025 to Mar-2026, built from the four quarters (the audited year ran 15 months). CY2024 ROE is not meaningful: equity was negative at Dec-2023 (capital reserve on the common-control purchase of the overseas labs) before the Dec-2024 IPO.`,
  asOfNote: 'Written with information public by the end of 22-Oct-2026: the 21-Oct-2026 results and investor presentation (filed after the market close), the earnings call held on the evening of 21-Oct-2026, results-day news, and the 22-Oct closing price (Screener.in daily series). No pre-results consensus and no post-results broker notes were found or used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`IGIL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} m ${r1(est.m)} EBITDA ${r1(est.ebitda)} OI ${r1(est.oi)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.oi}/${act.pat}/${act.eps}; beat ${Object.values(beat).map(r1).join('/')}; EPS chg ${dE.map(r1).join('/')}; H2 growth ${r1(pct(h2, h2ly))}% margin ${r1(h2m)}% (H2FY26 ${r1(h2mly)}%)`);
