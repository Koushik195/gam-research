// Hindustan Unilever Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results).
// Writes data/raw/HINDUNILVR/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the
// model (new estimates, target, scenarios) are read from data/models/HINDUNILVR.json; the old estimates are the
// initiation's, from history.json. Usage: node src/model.js HINDUNILVR && node tools/authoring/HINDUNILVR.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HINDUNILVR', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HINDUNILVR.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`HINDUNILVR model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 29-Oct-2026 close). The call was held on 28-Oct-2026 after the results; its transcript
// was filed with BSE/NSE later (cited by call date, as for TCS).
const SRC = {
  pr: { t: 'HUL press release and SQ\'26 results presentation, 28-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=aecfd799-4d6c-49d4-9d7b-221d87d1352d.pdf' },
  call: { t: 'HUL September-quarter 2026 earnings call, 28-Oct-2026 (webcast; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=6d90194e-b9dc-48b0-b48e-3de0d0ef5f6d.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit on revenue from operations) and daily closes', url: 'https://www.screener.in/company/HINDUNILVR/consolidated/' },
  cons: { t: 'Bloomberg consensus for Q2FY27 as reported by Multibagg results preview (28-Oct-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/hul-q2-fy27-results-preview-cmvrlknye00362lpudtzlvuxk' },
  hsie: { t: 'HDFC Securities, Q2FY27 results review (29-Oct-2026): gross margin, A&P, REDUCE TP ₹1,925', url: 'https://www.hdfcsec.com/hsl.docs//Hindustan%20Unilever%20-%20Q2FY27%20-%20HSIE-202610290811440204332.pdf' },
  pl: { t: 'Prabhudas Lilladher, Q2FY27 result update (28-Oct-2026): upgrade to BUY, TP ₹2,268 (40x Sep-28E)', url: 'https://www.plindia.com/pl-research/hindustan-unilever-huvr-in-q2fy27-result-update-demand-resilient-valuations-factor-in-headwinds-upgrade-to-buy/' },
};

// GAM's Q2 estimate = the initiation's FY27E path with Q1 actuals taken out: remaining-year revenue (FY27E ₹70,292 cr
// less Q1 ₹17,341 cr) spread over Q2-Q4 in FY26's quarterly pattern (+8.7% YoY each quarter); EBITDA at the
// remaining-year margin (22.8%); depreciation, other income and finance cost = FY27E less Q1, split evenly; tax 26.2%.
const ini = { sales: 70292, ebitda: 16018, dep: 1429, oi: 542, int: 320 };
const q1 = { rev: 17341, ebitda: 3947, oi: 113, pat: 2680, patBei: 2731, eps: 11.38, dep: 353, int: 75 };
const fy26 = [15757, 15919, 16441, 16351];
const g = (ini.sales - q1.rev) / (fy26[1] + fy26[2] + fy26[3]);
const est = { rev: fy26[1] * g };
est.ebitda = est.rev * (ini.ebitda - q1.ebitda) / (ini.sales - q1.rev);
est.oi = (ini.oi - q1.oi) / 3;
est.pat = (est.ebitda - (ini.dep - q1.dep) / 3 + est.oi - (ini.int - q1.int) / 3) * (1 - 0.262);
est.eps = est.pat / sh;
const act = { rev: 18226, ebitda: 4089, oi: 162, pat: 2796, patBei: 2795, eps: 11.87 };
const q2fy26 = { rev: 15919, ebitda: 3782, oi: 269, pat: 2694, patBei: Math.round(2795 / 1.09), eps: 11.43 };
const cons = { rev: 17582, ebitda: 4018, pat: 2784 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Underlying sales growth (%)', a: 15, e: 9, c: null, y: 2, q: 10, f: 'pct', pp: true, note: 'GAM = FY27E +9%' },
    { k: 'Underlying volume growth (%)', a: 7, e: 5, c: null, y: null, q: 5, f: 'pct', pp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT before exceptional items (₹ cr)', a: act.patBei, e: est.pat, c: null, y: q2fy26.patBei, q: q1.patBei, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation's FY27E (Q1 actuals removed; remaining revenue spread in FY26's quarterly pattern, +${r1((g - 1) * 100)}% YoY; EBITDA margin ${r1(mg(est))}%; tax 26.2%); GAM USG/UVG = FY27E growth and its volume component. Consensus = Bloomberg (revenue, EBITDA, PAT). EBITDA on Screener's basis (company basis 22.6% on turnover). Q2FY26 PAT before exceptional items backed out from the company's +9%; Q2FY26 reported PAT included ₹273 cr of one-off tax gains.`,
  src: [SRC.pr, SRC.scr, SRC.cons],
};

// Segments: QoQ = change in segment revenue vs Q1FY27; YoY = underlying sales growth (the company does not give
// segment revenue growth in the deck). The page labels these columns "QoQ CC / YoY CC" (TCS layout).
const seg = { hc: [6878, 6554, 22, 16, 17], bw: [4319, 4083, 16, 29, 28], pc: [2617, 2624, 9, 17, 20], fd: [3849, 3480, 9, 22, 20] };
const qoq = k => r1((seg[k][0] / seg[k][1] - 1) * 100);
const ops = {
  verticals: [['Home Care (revenue QoQ; USG YoY)', qoq('hc'), 22], ['Beauty & Wellbeing', qoq('bw'), 16], ['Personal Care', qoq('pc'), 9], ['Foods', qoq('fd'), 9]],
  geos: [['India (HUL is almost all domestic): USG', null, 15], ['India: underlying volume growth', null, 7], ['India: implied price/mix', null, 8], ['First half FY27: USG', null, 12], ['First half FY27: UVG', null, 6]],
  kpis: [
    ['Segment revenue HC / B&W / PC / Foods (₹ cr)', '6,878 / 4,319 / 2,617 / 3,849', '6,554 / 4,083 / 2,624 / 3,480', 'Segment revenue = segment turnover + other operating revenue'],
    ['Segment EBIT margin HC / B&W / PC / Foods (%)', '16 / 29 / 17 / 22', '17 / 28 / 20 / 20', 'Home Care and Personal Care absorb the cost lag; B&W and Foods up'],
    ['Gross margin (%)', '47.6', '49.6', '−400 bp YoY, −200 bp QoQ: back to FY23 levels (HSIE)'],
    ['A&P (% of revenue)', '8.2', '9.6', 'Absolute A&P −9% YoY; Home Care cut by ~₹250 cr, other segments up (call)'],
    ['EBITDA margin, company basis (%)', '22.6', '23.0', '−140 bp YoY; within the 22-24% range'],
    ['Pricing taken in Q2 (approx., %)', '~8', '~5', '"Covered" absolute cost (CFO); calibrated increases to continue'],
    ['Turnover (₹ cr)', '18,071', '17,184', 'H1 ₹35,255 cr; USG highest in 14 quarters'],
    ['Interim dividend (₹/share)', '19', '–', 'FY26 interim also ₹19'],
  ],
  src: [SRC.pr, SRC.call, SRC.hsie],
};

const quotes = [
  ['Priya Nair, CEO & MD', 'In September quarter, we delivered 15% Underlying Sales Growth, our highest in the last 14 quarters ... Underlying Volume Growth was strong at 7%.', 'pr'],
  ['Niranjan Gupta, CFO', 'We took calibrated price increases only to cover the absolute impact of the higher cost. This helped us to protect our consumer franchise, sustain healthy volumes and strengthen market position.', 'call'],
  ['Niranjan Gupta, CFO', 'The June quarter and September quarter, those 2 quarters have borne the brunt of the inflation ... unlikely that you will have that kind of inflation moving forward. But we will continue to take calibrated price increases in measured steps.', 'call'],
  ['Niranjan Gupta, CFO', 'The Gross Margin, which is 400 basis points year-on-year drop, while our EBITDA Margin has dropped 140 basis points. So, there is a 260-basis point that has been made up, and it\'s not A&P cut actually.', 'call'],
  ['Niranjan Gupta, CFO', 'In Home Care, we cut our A&P this quarter by Rs. 250 crores almost. While in all the other categories, we have increased the absolute spend.', 'call'],
  ['Niranjan Gupta, CFO', 'We see both urban and rural growing at this moment ... some part of the rebalancing [between price and volume] may happen.', 'call'],
  ['Priya Nair, CEO & MD', 'It\'s not a structural change in our margin structure. It is really the cyclicity of inflation.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segNew = Object.fromEntries(A.segments.map(s => [s.key, s]));
const oldG = k => (segNew[k]._q2Old ? segNew[k]._q2Old.growth : segNew[k].growth), oldM = k => (segNew[k]._q2Old ? segNew[k]._q2Old.marginPct : segNew[k].marginPct);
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
    ['Home Care revenue growth (%)', oldG('hc'), segNew.hc.growth],
    ['Home Care EBITDA margin (%)', oldM('hc'), segNew.hc.marginPct],
    ['Beauty & Wellbeing growth (%)', oldG('bw'), segNew.bw.growth],
    ['Beauty & Wellbeing EBITDA margin (%)', oldM('bw'), segNew.bw.marginPct],
    ['Personal Care growth (%)', oldG('pc'), segNew.pc.growth],
    ['Personal Care EBITDA margin (%)', oldM('pc'), segNew.pc.marginPct],
    ['Foods growth (%)', oldG('fd'), segNew.fd.growth],
    ['Foods EBITDA margin (%)', oldM('fd'), segNew.fd.marginPct],
  ],
};

const chgE = i => r1((ne[i] / oe[i] - 1) * 100);
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'HINDUNILVR', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Fastest growth in 14 quarters, paid for with margin. Estimates up ${chgE(0)}-${chgE(2)}%; upgrade to ${rating}`,
  verdict: `A clear beat on revenue (+${r1((act.rev / est.rev - 1) * 100)}% vs our path, +${r1((act.rev / cons.rev - 1) * 100)}% vs consensus) and EBITDA, ${Math.round((mg(est) - mg(act)) * 100)} bp light on margin; PAT in line with the street. We raise FY27-29E EPS by ${chgE(0)}-${chgE(2)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${r1(V.upside)}% upside: ${rating}${rating !== prev.rating ? ` (was ${prev.rating})` : ''}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +${r1((act.rev / q2fy26.rev - 1) * 100)}% YoY: USG 15% (Q1 10%) with UVG 7% and ~8% pricing. Every segment accelerated: Home Care 22%, Beauty & Wellbeing 16%, Personal Care and Foods 9% each. We had a ~9% quarter in our path.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+8% YoY), margin ${r1(mg(act))}% (−${Math.round((mg(q2fy26) - mg(act)) * 100)} bp YoY, our ${r1(mg(est))}%): gross margin fell ~400 bp as crude, palm-oil and tea costs ran ahead of price; HUL recovered ~260 bp through overheads and A&P, cutting Home Care A&P by ~₹250 cr. PAT before exceptional items ₹${n0(act.patBei)} cr (+9%), in line with consensus (₹${n0(cons.pat)} cr), ${r1((act.patBei / est.pat - 1) * 100)}% above our path.`,
    'Management: pricing now covers absolute cost, the worst of the inflation (June and September quarters) is likely past, rural is improving and margins stay within 22-24%; some rebalancing from price to volume is likely in H2 against a tougher base.',
    `What changed: FY27E revenue growth goes from 9.0% to ${r1((F.sales[0] / 64468 - 1) * 100)}% (more price), the FY27E EBITDA margin from 22.8% to ${r1(F.ebitda[0] / F.sales[0] * 100)}% (Home Care and Personal Care lower; Beauty & Wellbeing and Foods higher). EPS rises ${chgE(0)}% / ${chgE(1)}% / ${chgE(2)}%; the 39x Sep-28E P/E is unchanged. The upgrade is the rule at work: +${r1(V.upside)}% upside, just over the 15% BUY line.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was a volume-led recovery held back by commodity inflation; Q2 delivered more of both than we modelled. Volumes (UVG 7%) accelerated despite ~8% pricing, rural improved and growth was broad across all four segments: the best evidence yet that HUL\'s brands carry price without losing users. The cost is margin: HUL priced to cover absolute cost, not to hold percentage margin, so gross margin fell to ~47.6% and Home Care and Personal Care EBIT margins to 16-17%.',
    'Our revenue path rises: H1 revenue is up 12.3%; we assume H2 grows ~11% as price holds but volumes moderate against Q3-Q4 bases that grew 6-8% (management expects "some rebalancing"). FY27E revenue +11.5% (was +9.0%); FY28-29E growth rates are unchanged, so the higher base carries through.',
    'Margins: we cut Home Care (FY27E EBITDA margin 17.8%, was 19.0%) and Personal Care (23.0%, was 23.5%), where price lags cost and the Home Care A&P cut will have to be reversed, and raise Beauty & Wellbeing (30.0%, was 29.3%) and Foods (22.5%, was 22.0%), which held or expanded margin through the inflation. Group EBITDA margin 22.5% in FY27E (H1 actual 22.6%), rising to 23.0% / 23.3% in FY28-29E, still mid-range of the 22-24% guidance. The higher revenue more than offsets the lower margin: EBITDA +1-2%.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (39x Sep-28E EPS: HUL's own forward-P/E median since 2021 times the FMCG sector de-rating factor, set at initiation) and roll nothing forward: one month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 29-Oct-2026 close of ₹${n0(M.price.last)}; the stock rose 2.3% on 29-Oct from ₹1,815.8. Post-results street targets run from ₹1,925 (HDFC Securities, REDUCE, 36x Sep-27E) to ₹2,268 (Prabhudas Lilladher, BUY, 40x Sep-28E); ours sits inside. The DCF (₹${n0(dcf.value)}) remains well below the price: the market pays for HUL's long-run franchise, which a 15-year DCF at an 11.3% Ke does not capture.`,
    scen: [['Bear', SC.bear.tp, '35.5x: inflation persists, volumes rebalance sharply, margin at the bottom of 22-24%'], ['Base', V.tp, '39x Sep-28E'], ['Bull', SC.bull.tp, '40.5x: volume revival broadens, costs ease and price sticks, margin toward 24%']],
  },
  risks: [
    'Price-volume rebalancing: H2 volumes slow more than we assume as ~8% pricing meets a poor monsoon and a tougher base.',
    'Commodity inflation (crude-linked inputs, palm oil, tea) persists: Home Care and Personal Care margins stay near 16-17% EBIT.',
    'A&P: the Home Care cut (~₹250 cr in Q2) has to be restored to defend share against value players in liquids.',
    'Competition from D2C and regional brands in skin care, liquids and foods; quick commerce reshaping channel economics.',
    'Upside risks to a BUY: faster input-cost deflation (price sticks, margin recovers) or bolt-on acquisitions at sensible prices.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results, press release, presentation and earnings call, results-day broker notes and consensus, and the 29-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HINDUNILVR Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.patBei}; EPS chg ${chgE(0)}/${chgE(1)}/${chgE(2)}%`);
