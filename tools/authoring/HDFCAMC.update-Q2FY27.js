// HDFC AMC Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026 results and call).
// Writes data/raw/HDFCAMC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/HDFCAMC.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js HDFCAMC && node tools/authoring/HDFCAMC.update-Q2FY27.js && node src/model.js HDFCAMC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HDFCAMC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HDFCAMC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`HDFCAMC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 16-Oct-2026).
const SRC = {
  pr: { t: 'HDFC AMC Q2FY27 investor presentation and press release, filed with NSE/BSE 15-Oct-2026 15:16 IST', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=eeddc2ea-4793-41df-88fc-b09e41cd0585.pdf' },
  call: { t: 'HDFC AMC Q2FY27 earnings call, 15-Oct-2026 (audio on hdfcfund.com; transcript later filed with NSE/BSE)', url: 'https://files.hdfcfund.com/s3fs-public/2026-10/Q2%20FY27%20Audio%20Recording%20of%20the%20Earnings%20Call.mp3' },
  pl: { t: 'PL Capital, HDFC AMC Q2FY27 result update, 16-Oct-2026 (BUY, TP ₹2,850)', url: 'https://www.plindia.com/pl-research/hdfc-asset-management-company-hdfcamc-in-q2fy27-result-update-favorable-asset-mix-supports-profitability-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and price series', url: 'https://www.screener.in/company/HDFCAMC/consolidated/' },
};

// Q2FY27 actual (consolidated, Screener basis = model basis; EBITDA = revenue less employee, fee and other
// expenses) vs GAM's implied Q2 estimate. GAM est. = the initiation's stated path (assumptions.revenueBuild._why,
// _marginWhy, _treasuryWhy): QAAUM +4% QoQ on Q1's Rs9,351 bn, yield 46.5 bps (FY27E 46.6 bps with Q1 at 47.0),
// opex ~Rs245 cr a quarter, treasury ~Rs135 cr plus ~Rs2 cr other, lease interest Rs4 cr, depreciation Rs21 cr, 24% tax.
const est = { aum: 9351 * 1.04 };
est.rev = est.aum * 46.5 / 400; est.opex = 245; est.ebitda = est.rev - est.opex; est.oi = 137;
est.pbt = est.ebitda + est.oi - 4 - 21; est.pat = est.pbt * 0.76; est.eps = est.pat / sh;
const act = { aum: 9691, rev: 1170, ebitda: 930, oi: 71, pbt: 977, pat: 749, eps: 17.45 };
const q1 = { aum: 9351, rev: 1100, ebitda: 850, oi: 263, pbt: 1089, pat: 837, eps: 19.53 };
const q2fy26 = { aum: 8814, rev: 1027, ebitda: 801, oi: 96, pbt: 876, pat: 718, eps: 16.79 };
const mg = o => o.ebitda / o.rev * 100, yld = o => o.rev * 400 / o.aum;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'MF QAAUM (₹ bn)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue yield on QAAUM (bps)', a: yld(act), e: yld(est), c: null, y: yld(q2fy26), q: yld(q1), f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: QAAUM +4% QoQ, 46.5 bps yield, opex ~₹245 cr, other income ~₹137 cr, 24% tax. No published consensus could be verified by the update date. Q2FY26 PAT included a ₹46.8 cr reversal of earlier tax provisions: before it, PAT was ₹671 cr and YoY growth ~12%. Yield = revenue from operations (incl. small PMS/AIF fees) ÷ MF QAAUM, annualised.',
  src: [SRC.pr, SRC.scr],
};

const ops = {
  // The page labels these tables "Industry vertical" / "Geography" with "QoQ CC / YoY CC" columns (engine gap):
  // for HDFC AMC they hold QAAUM by asset class and HDFC vs industry, QoQ and YoY % growth.
  verticals: [['Total MF QAAUM', 3.6, 10.0], ['Active equity-oriented QAAUM', 6.0, 13.9], ['Debt QAAUM', -2.4, -12.9], ['Liquid QAAUM', 1.1, 10.0], ['QAAUM excl. ETFs', 3.8, 7.8]],
  geos: [['Industry QAAUM', 4.9, 13.1], ['Industry equity QAAUM', 6.8, 15.4], ['HDFC closing AUM (30-Sep)', -1.2, 5.5], ['HDFC active equity closing AUM', -0.8, 9.0], ['Industry closing AUM', 0.5, 9.3]],
  kpis: [
    ['QAAUM market share (%)', '11.1', '11.2', '11.4% a year ago; the industry grew faster (QAAUM +4.9% QoQ)'],
    ['Active equity QAAUM share (%)', '12.7', '12.8', '12.9% a year ago'],
    ['Equity-oriented share of QAAUM (%)', '67.1', '65.7', 'Industry 57.5%: supports yield'],
    ['Yield: active equity / all equity / debt / liquid (bps)', '61 / 58 / 28-29 / 13', '–', 'CFO on the call; rise "largely asset mix"'],
    ['Revenue yield on QAAUM (bps)', r1(yld(act)).toString(), r1(yld(q1)).toString(), 'Q2 has one more day than Q1 (~0.5 bp)'],
    ['Operating margin (bps of AAUM)', '36', '35', 'H1FY27 35 bps (FY26 35)'],
    ['Systematic transactions, Sep (₹ bn)', '48.0', '48.1', '18.9 mn transactions (Jun ~17 mn); STP paused, SIP share up'],
    ['Unique investors (mn)', '17.7', '17.1', '28% of the industry\'s 63.3 mn'],
    ['Live individual accounts (mn)', '32.2', '31.0', '+24% YoY'],
    ['Opex (₹ cr)', '240', '249', 'Q1 had CSR; ESOP charge ₹18.6 cr (Q1 ₹22.7 cr); FY27 ₹79-80 cr'],
    ['PMS AUM (₹ bn)', '6,869', '–', 'EPFO fixed-income mandate went live; two new AIFs launched'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Simal Kanuga, Chief IR Officer', 'Markets ended the quarter down around 5% ... September marked the 67th consecutive month of positive equity flows.', 'call'],
  ['Naozad Sirwalla, CFO', 'For active equity, our yield were 61 basis points. For overall equity fund, this was 58 basis points. Debt is around 28, 29 basis points. Liquid, 13 basis points ... Largely asset mix change.', 'call'],
  ['Navneet Munot, MD & CEO', 'If you strip out STP and look at only the SIP, our market share has actually gone up.', 'call'],
  ['Navneet Munot, MD & CEO', 'We are not compromising on cost discipline ... But at the same time, in a calibrated manner, we continue to invest in future.', 'call'],
  ['Navneet Munot, MD & CEO', 'AIF is a margin-accretive business. Fees here sit above what we earn on our mutual fund equity book in the range of 80 to 90 basis points.', 'call'],
  ['Naozad Sirwalla, CFO', 'The noncash expense for ESOP cost for the full year FY \'27 would be around INR79 crores, INR80 crores.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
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
    ['MF AAAUM growth (%)', [10.5, 14, 14], [7.5, 13, 14]],
    ['Revenue yield (bps)', [46.6, 45.9, 45.2], [47.6, 46.9, 46.2]],
    ['Treasury yield on opening book (%)', [7.0, 6.5, 6.5], [6.3, 6.5, 6.5]],
  ],
};

const pc = (a, b) => (a / b - 1) * 100;
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'HDFCAMC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Core beat on mix and cost; treasury and a weaker AUM exit trim FY27E. Target ₹' + n0(V.tp) + ', BUY retained',
  verdict: `Core earnings beat (EBITDA +${r1(pc(act.ebitda, est.ebitda))}% vs our path) but MTM treasury income halved, so PAT was in line. We cut FY27-29E EPS by ${r1(-pc(F.pat[2], old.pat[2]))}-${r1(-pc(F.pat[0], old.pat[0]))}% and the target to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+14% YoY, +6% QoQ), ${r1(pc(act.rev, est.rev))}% above our path: QAAUM ₹9,691 bn (+3.6% QoQ, a touch below our +4%) but yield rose to ${r1(yld(act))} bps (Q1 ${r1(yld(q1))}) as equity reached 67.1% of QAAUM.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%): opex fell 4% QoQ to ₹240 cr after Q1's CSR spend; operating margin 36 bps of AUM. Other income only ₹71 cr (our ~₹137 cr) as equity and arbitrage holdings lost value in a ~5% market fall: PAT ₹${n0(act.pat)} cr, ${r1(pc(act.pat, est.pat))}% vs our ₹${n0(est.pat)} cr; +4% YoY reported, ~+12% before the Q2FY26 tax write-back.`,
    'Share keeps slipping at the total level (QAAUM 11.1% vs 11.2% in Q1, 11.4% a year ago; active equity 12.7% vs 12.8%) while the industry grew faster. Management says SIP share is rising and the softness in systematic flows is STP.',
    'What changed: closing AUM fell 1% QoQ to ₹9,210 bn, so H2 starts lower. We cut FY27E AAAUM growth to 7.5% (was 10.5%) and FY28E to 13%, raise yields by 1 bp, keep opex and the 39.5x Sep-28E P/E: target ₹' + n0(V.tp) + ' (was ₹' + n0(prev.tp) + ').',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis on quality: a 67% equity mix, rising yields and a "tight leash on cost" delivered 16% core operating profit growth with QAAUM up only 10% YoY. Yield, which we expected to drift down 0.7 bps a year, rose instead; we now start that drift from 47.6 bps in FY27E.',
    'The miss is in what we cannot forecast well: markets. Other income is mostly mark-to-market and fell to ₹71 cr; and the September sell-off left closing AUM 5% below the quarter average, so the H2 run-rate is lower than our initiation path. We now assume Q3/Q4 QAAUM of ~₹9,450 / 9,700 bn and FY27E AAAUM of ₹9,574 bn.',
    'Market share is the debate. HDFC AMC lost ~30 bp of total QAAUM share in a year as new entrants and momentum-chasing (small-cap, thematic, silver) took flows. Management points to rising SIP share, an upgraded hybrid team, SIF launches "over the next couple of quarters" and alternatives (AIF fees 80-90 bps). We keep FY29E AUM growth at 14%, slightly below the industry\'s 15%.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (39.5x P/E on Sep-28E EPS: own five-year forward-P/E median x the listed-AMC re-rating) and roll nothing forward: sixteen days on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 16-Oct-2026 close of ₹${n0(M.price.last)}; the stock rose ~6% in the week of the results (₹2,262.5 on 9-Oct). We sit well above PL Capital (BUY, TP ₹2,850 on 33x Sep-28E core EPS, 16-Oct-2026): the gap is the multiple, not earnings.`,
    scen: [['Bear', SC.bear.tp, '31.5x: market fall, SEBI fee cut, passive share gains'], ['Base', V.tp, '39.5x Sep-28E'], ['Bull', SC.bull.tp, '44x: SIP compounding, share held, slower yield decline']],
  },
  risks: [
    'Markets: a further equity fall cuts AUM, revenue and mark-to-market treasury income at once (Q2 showed both).',
    'Market share: total and active-equity share keep slipping as new AMCs and momentum categories take flows.',
    'Regulation: SEBI expense-ratio (BER) changes or slab cuts compress yields faster than we model.',
    'Mix: a shift to passive, liquid or institutional mandates (EPFO-type pricing) dilutes yield.',
    'Costs: investment in alternatives, SIF, international and AI runs ahead of revenue; cyber-security (May-2026 incident).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results, investor presentation and press release, the earnings call held that evening, the PL Capital result note of 16-Oct-2026, and the 16-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HDFCAMC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est EBITDA ${Math.round(est.ebitda)} vs ${act.ebitda}`);
