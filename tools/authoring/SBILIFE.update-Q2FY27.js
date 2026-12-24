// SBILIFE Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 board meeting and earnings call).
// Writes data/raw/SBILIFE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/SBILIFE.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js SBILIFE && node tools/authoring/SBILIFE.update-Q2FY27.js && node src/model.js SBILIFE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SBILIFE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SBILIFE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`SBILIFE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 28-Oct-2026 close). The call was held on 27-Oct-2026 at 19:00 IST; no transcript had been
// filed by the update date, so call remarks are taken from third-party call summaries (wording as they report it).
const SRC = {
  pr: { t: 'SBI Life press release, "New Business Premium of ₹20,259 crores for the period ended on 30th September 2026" (PRNewswire via UNI India, 28-Oct-2026)', url: 'https://www.uniindia.com/prnewswire/sbi-life-insurance-registers-new-business-premium-of-20259-crores-for-the-period-ended-on-30th-septe/228108' },
  call: { t: 'SBI Life H1FY27 earnings call, 27-Oct-2026 19:00 IST, as summarised by Cofacto/CompoundingAI and Sovrenn (no transcript filed by 28-Oct)', url: 'https://compoundingai.in/market-news/sbilife-q2-fy27-earnings-call' },
  sov: { t: 'Sovrenn call summary, SBI Life Q2FY27 concall (27-Oct-2026 call)', url: 'https://www.sovrenn.com/knowledge/sbi-life-insurance-company-q2-fy27-concall-rs-202-6-billion-new-business-premium-outlook' },
  mb: { t: 'Multibagg call summary (H1 channel and product APE, persistency, cost ratios from the 27-Oct-2026 deck and call)', url: 'https://www.multibagg.ai/market-pulse/articles/sbi-life-maintains-fy27-growth-concall-cmw2d328p00742mtk5dj0fvsz' },
  tb: { t: 'Trade Brains, 28-Oct-2026 15:44 IST (Q2 standalone net premium income, PAT, solvency, persistency)', url: 'https://tradebrains.in/indian-markets/sbi-life-insurance-q2-fy27-net-profit-up-109-yoy-to-549-cr-as-net-premium-income-rises-to-26877-cr-12760514' },
  pl: { t: 'PL Capital, SBI Life Q2FY27 result update, 28-Oct-2026 (BUY, TP ₹2,200; Q2 APE ₹63.9 bn, VNB margin 29.1%)', url: 'https://www.plindia.com/pl-research/sbi-life-insurance-company-sbilife-in-q2fy27-result-update-growth-outlook-intact-margin-remain-resilient-buy/' },
  q1: { t: 'SBI Life Q1FY27 investor presentation, 24-Jul-2026 (Q1 APE, VNB, EV used to derive Q2 = H1 less Q1)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c128bd55-9605-400c-9e9f-8ce9f5be5ebc.pdf' },
  h1fy26: { t: 'H1FY26 comparatives (APE ₹9,920 cr, VNB ₹2,750 cr, margin 27.8%; EV Sep-25 ₹76,000 cr): Business Standard, 24-Oct-2025, and the H1FY26 release', url: 'https://www.business-standard.com/markets/capital-market-news/sbi-life-q2-pat-drops-6-yoy-to-rs-494-cr-125102400863_1.html' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closing price', url: 'https://www.screener.in/company/SBILIFE/' },
};

// Q2 = H1FY27 (press release) less Q1FY27 (Q1 deck); Q2FY26 = H1FY26 less Q1FY26 the same way. Q1FY26 APE = Q1FY27 ₹5,380 cr / 1.36
// (≈ ₹3,960 cr), Q1FY26 VNB = ₹1,410 cr / 1.29 (≈ ₹1,090 cr). PL computes Q2 APE at ₹6,390 cr (+8%); our H1-less-Q1 figure is ₹6,366 cr.
const act = { ape: 11746 - 5380, ind: 9770 - 3990, vnb: 3274 - 1410, rev: 24620, op: 562, pat: 549, nprem: 26877, ev: 87349, solv: 197 };
const q1 = { ape: 5380, ind: 3990, vnb: 1410, rev: 46337, op: 757, pat: 725, nprem: null, ev: 85290, solv: 196 };
const y = { ape: 9920 - 3960, ind: null, vnb: 2750 - 1090, rev: 23115, op: 516, pat: 495, nprem: 24848, ev: 76000, solv: null };
// GAM Q2 estimate = the path stated at initiation (SBILIFE.ctx.js apeG / vM; assumptions _why): APE +14% YoY at a 27% VNB margin;
// revenue +18% YoY at a 1.0% operating margin; PAT = FY27E PAT (₹2,929 cr) x Q2FY26's share of FY26 PAT (495 / 2,471); EV = Jun-26 EV
// grown at 17% a year for a quarter.
const est = { ape: y.ape * 1.14, rev: y.rev * 1.18, pat: init.estimates.pat[0] * 495 / 2471, ev: 85290 * Math.pow(1.17, 0.25) };
est.vnb = est.ape * 0.27; est.op = est.rev * 0.01;
const mg = o => o.vnb / o.ape * 100, om = o => o.op / o.rev * 100, eps = o => o.pat / sh;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'APE, total (₹ cr)', a: act.ape, e: est.ape, c: null, y: y.ape, q: q1.ape, f: 'n0' },
    { k: '  Individual APE (₹ cr)', a: act.ind, e: null, c: null, y: y.ind, q: q1.ind, f: 'n0' },
    { k: 'VNB (₹ cr)', a: act.vnb, e: est.vnb, c: null, y: y.vnb, q: q1.vnb, f: 'n0' },
    { k: 'VNB margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Net premium income (₹ cr)', a: act.nprem, e: null, c: null, y: y.nprem, q: q1.nprem, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating margin (%)', a: om(act), e: om(est), c: null, y: om(y), q: om(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: eps(act), e: eps(est), c: null, y: eps(y), q: eps(q1), f: 'n2' },
    { k: 'Embedded value (₹ cr)', a: act.ev, e: est.ev, c: null, y: y.ev, q: q1.ev, f: 'n0' },
    { k: 'Solvency ratio (%)', a: act.solv, e: null, c: null, y: y.solv, q: q1.solv, f: 'pct', bp: true },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: APE +14% YoY at a 27% VNB margin; revenue +18% YoY at a 1.0% operating margin; PAT = FY27E PAT times Q2FY26\'s share of FY26 PAT; EV = Jun-26 EV plus a quarter of 17% a year. Q2 = H1 less Q1 (SBI Life publishes APE and VNB for the half); Q2FY26 the same way from H1FY26 (Q1FY26 backed out of the Q1FY27 growth rates, so YoY is approximate). PL computes Q2 APE ₹6,390 cr (+8%) and margin 29.1%. H1 PAT ₹1,274 cr (+17%) after a GST cost of ₹530 cr (company: ₹1,690 cr before it, +39%). No pre-results consensus poll was found.',
  src: [SRC.pr, SRC.q1, SRC.h1fy26, SRC.tb, SRC.pl, SRC.scr],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "CC"); here they carry
// Q2 growth by line, QoQ and YoY (left), and H1FY27 YoY APE growth by product and channel (right, first column blank).
const ulipPrev = 9770 / 1.11 * 0.65;
const ops = {
  verticals: [
    ['Total APE (Q2)', pc(act.ape, q1.ape), pc(act.ape, y.ape)],
    ['Individual APE (Q2)', pc(act.ind, q1.ind), null],
    ['Group and other APE (Q2)', pc(act.ape - act.ind, q1.ape - q1.ind), null],
    ['VNB (Q2)', pc(act.vnb, q1.vnb), pc(act.vnb, y.vnb)],
    ['Revenue (Q2)', pc(act.rev, q1.rev), pc(act.rev, y.rev)],
    ['PAT (Q2)', pc(act.pat, q1.pat), pc(act.pat, y.pat)],
  ],
  geos: [
    ['ULIP APE (H1)', null, pc(6020, ulipPrev)],
    ['Non-par savings APE (H1)', null, 27],
    ['Individual protection APE (H1)', null, 16],
    ['Group protection APE (H1)', null, 134],
    ['Banca individual APE (H1)', null, 10],
    ['Agency individual APE (H1)', null, 12],
    ['Total APE (H1)', null, pc(11746, 9920)],
  ],
  kpis: [
    ['VNB margin, H1 (%)', '27.9', '26.2 (Q1)', 'Q2 alone 29.3%; H1FY26 27.8%. Guidance 26-28% kept'],
    ['Embedded value (₹ cr)', n0(act.ev), n0(q1.ev) + ' (Jun-26)', '+2.4% QoQ, +14.9% YoY; H1 operating RoEV 18.8% (annualised)'],
    ['Individual rated premium, H1 (₹ cr)', '9,720', '3,970 (Q1)', '+12% (Q1 +14%); private-sector share 22.6%'],
    ['ULIP share of individual APE, H1 (%)', '62', '45 of total APE (Q1)', 'H1FY26: 65%'],
    ['Banca share of total APE, H1 (%)', '53', '47 (Q1)', 'Other channels +67% (19% of APE)'],
    ['Solvency ratio (%)', '197', '196', 'Regulatory minimum 150%'],
    ['AUM (₹ cr)', '5,27,120', '5,24,850', '+9% YoY; debt:equity 60:40, 94% of debt AAA/sovereign'],
    ['Opex / total cost ratio, H1 (%)', '6.9 / 11.7', '7.7 / 12.0 (Q1)', 'H1FY26 6.2 / 10.9; opex ratio before GST 5.8%, flat YoY'],
    ['13th / 25th / 49th-month persistency, H1 (%)', '87.6 / 78.4 / 69.3', '87.7 (13th, Q1)', '+44 / +110 / +40 bp YoY'],
    ['PAT before GST, H1 (₹ cr)', '1,690', 'n.a.', 'GST cost ₹530 cr in H1; reported ₹1,274 cr, +17%'],
  ],
  src: [SRC.pr, SRC.mb, SRC.tb, SRC.q1],
};

const quotes = [
  ['Amit Jhingran, MD & CEO (on the 14-15% growth guidance)', 'very sure', 'call'],
  ['Amit Jhingran, MD & CEO', 'stick to our guidance of 26-28%', 'call'],
  ['Amit Jhingran, MD & CEO (on IRDAI\'s distribution reforms)', 'conceptually and directionally, very good step', 'call'],
  ['Amit Jhingran, MD & CEO (on SBI Life under the new distribution norms)', 'best placed', 'call'],
  ['Management (on repricing)', 'We continue to refine repricing strategy even going forward to Q3 and Q4 to optimize value', 'sov'],
  ['Management (on the VNB walk)', 'Positive movement driven by entire product mix including annuity and non-par; Q1 negative due to higher GTI share.', 'sov'],
  ['Management (on channel pricing)', 'products are uniformly priced across channels with no differentiation, ensuring a consistent margin profile', 'sov'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Operating profit (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'Operating margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [18, 14, 14], AS.segments[0].growth],
    ['Operating margin (%)', [1, 1, 1], AS.segments[0].marginPct],
    ['EV growth a year to Jun-27E (%)', [17, null, null], [AS.evGrowth, null, null]],
  ],
};

const P = V.parts || V.sotp?.parts || [], evJun27 = act.ev * Math.pow(1 + AS.evGrowth / 100, 0.75), pevNow = M.price.last / (act.ev / 100.32);
const part = i => Math.round(AS.valuation.parts[i].adj.base / sh);
const out = {
  symbol: 'SBILIFE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin beats, volumes and EV lag: a 29% VNB margin on APE up only ~7%. SELL retained, target ₹1,520',
  verdict: `Mixed against our path: VNB margin ${r1(mg(act))}% beat our 27%, but APE (−${Math.round((1 - act.ape / est.ape) * 100)}%), PAT (−${Math.round((1 - act.pat / est.pat) * 100)}%) and EV (−${r1((1 - act.ev / est.ev) * 100)}%) missed. We rebase on the Sep-26 EV and cut the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Volumes slowed: Q2 APE ₹${n0(act.ape)} cr, +${pc(act.ape, y.ape)}% YoY (H1 +${pc(11746, 9920)}%), ${Math.round((1 - act.ape / est.ape) * 100)}% below our +14% path. Individual rated premium +12% in H1 after +14% in Q1, against FY27 guidance of 14-15% that management says it is "very sure" of; agency growth slowed sharply in Q2.`,
    `Margin was the bright spot: Q2 VNB margin ${r1(mg(act))}% (Q1 26.2%, Q2FY26 ~${r1(mg(y))}%), H1 27.9%, on non-par savings (+27%), protection and annuity, with ULIPs down to 62% of individual APE. Q2 VNB ₹${n0(act.vnb)} cr, +${pc(act.vnb, y.vnb)}% YoY, +${pc(act.vnb, est.vnb)}% vs our path.`,
    `Embedded value ₹${n0(act.ev)} cr at Sep-26: +2.4% in the quarter and +14.9% YoY, about ₹${n0(Math.round((est.ev - act.ev) / 10) * 10)} cr below our path. H1 operating RoEV was 18.8%; markets took the rest. Solvency 197%.`,
    `PAT ₹${act.pat} cr (+${pc(act.pat, y.pat)}% YoY) was ${Math.round((1 - act.pat / est.pat) * 100)}% below our path; H1 ₹1,274 cr carried ₹530 cr of GST cost. We cut FY27E revenue growth to 15% (EPS −${r1((1 - ne[0] / oe[0]) * 100)}%); profit does not drive the target, EV does.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that SBI Life is the best-run private life insurer (lowest costs, SBI\'s branches, operating RoEV near 20%) but already priced as such: at 1.99x Jun-26 EV it traded at the top of the listed private set, and our derived multiple was 1.55x. Q2 does not change that. The franchise delivered on value (VNB +12% YoY in Q2, margin back to 29%), but less on growth, and EV compounding was dented by markets.',
    `What changed: (1) the EV base. We now start from the Sep-26 EV of ₹${n0(act.ev)} cr and roll it at 17% a year for nine months to Jun-27E: ₹${n0(evJun27)} cr (was ₹99,789 cr), 1.5% lower. (2) FY27E revenue growth falls to 15% (was 18%): Q2 net premium income grew 8.2% and H1 revenue 14%. (3) Margin risk has receded: Q1 now looks like the low, as management said in July, and repricing continues into H2; we would raise our VNB view if H2 margins hold above 28%.`,
    'What did not change: the method (P/EV on the EV the market will know at the 12-month horizon) and the multiple (1.55x, derived at initiation from SBI Life\'s own P/EV history since 2021 and HDFC Life and ICICI Pru Life\'s de-rating). Nothing in a quarter moves that evidence; the IRDAI distribution reforms that management welcomes are, if anything, a reason the sector has de-rated.',
  ],
  valuation: {
    rows: [
      ['Sep-26 embedded value', `₹${n0(act.ev)} cr × 1.55x`, part(0)],
      ['EV growth to Jun-27E', `17% a year for 0.75 year × 1.55x`, part(1)],
      ['Target (P/EV, primary)', `1.55x Jun-27E EV ₹${n0(evJun27)} cr; ${r1(sh)} cr shares`, V.tp],
    ],
    text: `Method and multiple unchanged (1.55x P/EV on Jun-27E embedded value); only the EV base and path move. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 28-Oct-2026 close of ₹${n0(M.price.last)}. At that price the stock trades at ${pevNow.toFixed(2)}x Sep-26 EV. It rose 2.1% on 28-Oct from ₹1,633 on 27-Oct (Screener). The only post-results broker target found, PL Capital (28-Oct), is BUY ₹2,200 at 1.7x FY29E P/EV (cut from 2.0x).`,
    scen: [['Bear', SC.bear.tp, '1.5x (SBI Life de-rates as far as HDFC Life has); EV +12% a year as expense caps or bank-selling curbs squeeze VNB'], ['Base', V.tp, `1.55x Jun-27E EV (+${AS.evGrowth}% a year from Sep-26)`], ['Bull', SC.bull.tp, '2.0x (today\'s P/EV holds); EV +19% a year (FY26 operating RoEV)']],
  },
  risks: [
    'Upside: the market keeps paying ~1.9-2.0x EV for SBI Life\'s cost and distribution lead; the stock already trades there.',
    'Upside: H2 growth recovers to the 14-15% guidance on a seasonally strong Q3 and the new deferred-annuity product, with margins above 28%.',
    'IRDAI distribution / expense-of-management reforms: a curb on bank-led selling would hit SBI Life (53% banca) hardest.',
    'Markets: equity and bond moves swing EV (Q2 +2.4% against ~4% operating); ULIPs (62% of individual APE) slow if equities stay weak.',
    'GST and labour-code costs (₹530 cr of GST in H1 PAT); 61st-month persistency about 58% at Sep-26 (Q1 deck 58.4%).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the H1FY27 results and press release, the 27-Oct-2026 earnings call (as summarised by third parties; transcript not yet filed), results-day news, the PL Capital note of 28-Oct-2026, the Q1FY27 presentation, and the 28-Oct closing price (Screener.in daily series). No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SBILIFE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est APE ${Math.round(est.ape)} vs ${act.ape}, VNB ${Math.round(est.vnb)} vs ${act.vnb}, PAT ${Math.round(est.pat)} vs ${act.pat}, EV ${Math.round(est.ev)} vs ${act.ev}; parts ${part(0)} + ${part(1)}`);
