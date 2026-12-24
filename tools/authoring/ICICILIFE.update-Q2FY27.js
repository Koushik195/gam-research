// ICICILIFE Q2FY27 results update (dated 14-Oct-2026, the trading day after the 13-Oct-2026 results and 15:30 IST earnings call).
// Writes data/raw/ICICILIFE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/ICICILIFE.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js ICICILIFE && node tools/authoring/ICICILIFE.update-Q2FY27.js && node src/model.js ICICILIFE
// Do NOT run tools/authoring/ICICILIFE.js (or its parts) after this: no as-of guard, it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ICICILIFE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ICICILIFE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-14';
if (M.meta.asOf !== DATE) throw new Error(`ICICILIFE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 14-Oct-2026 close). The call was held on 13-Oct-2026 at 15:30 IST; its transcript was filed later,
// so quotes are cited to the call itself (as in the TCS pilot).
const SRC = {
  pr: { t: 'ICICI Life (formerly ICICI Prudential Life) H1FY27 investor presentation, filed with NSE/BSE 13-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/d76d5f58-1bcc-42aa-905c-0cea30b33896.pdf' },
  call: { t: 'ICICI Life H1FY27 earnings call, 13-Oct-2026 15:30 IST (transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/2a0a334f-56de-41da-a067-70d3cbc1d396.pdf' },
  q1: { t: 'ICICI Pru Life Q1FY27 earnings call, July 2026 (Q1 APE ₹2,136 cr, VNB ₹571 cr, solvency 225.4%; Q2 = H1 less Q1)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=32a72436-9811-4887-a947-60b4994b12e8.pdf' },
  emkay: { t: 'Emkay Global Q2FY27 result note via Investment Guru India, 14-Oct-2026 10:12 IST (ADD, TP ₹550; APE, VNB margin and EV estimates)', url: 'https://investmentguruindia.com/newsdetail/add-icici-pru-life-ltd-for-the-target-rs-550-by-emkay-global-financial-services-ltd385315' },
  pl: { t: 'PL Capital, ICICI Pru Life Q2FY27 result update, 14-Oct-2026 (BUY, TP ₹725 at 1.4x FY29E P/EV)', url: 'https://www.plindia.com/pl-research/icici-prudential-life-insurance-company-ipru-in-q2fy27-result-update-favourable-mix-lifts-margins-growth-outlook-cautious-buy/' },
  tb: { t: 'Trade Brains, 14-Oct-2026 12:43 IST (Jefferies BUY ₹670, Bernstein Market-Perform ₹680, Goldman Sachs Neutral ₹500)', url: 'https://tradebrains.in/indian-markets/icici-prudential-life-net-profit-rises-25-to-374-crore-in-q2-should-you-buy-sell-or-hold-12674623' },
  up: { t: 'Upstox, 14-Oct-2026 12:52 IST (Nomura: Q2 VNB margin 25.4% vs its 26.7%; JP Morgan VNB below estimates)', url: 'https://upstox.com/news/market-news/stocks/icici-life-insurance-shares-gain-3-as-q2-fy-27-vnb-soars-21-yo-y-here-s-what-analysts-said/article-201822/' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closing prices', url: 'https://www.screener.in/company/ICICIPRULI/' },
};

// Q2 = H1FY27 (deck) less Q1FY27 (Q1 call). Q2FY26 = H1FY26 less Q1FY26, with Q1FY26 backed out of the Q1FY27 growth rates
// (APE ₹2,136 cr / 1.146, VNB ₹571 cr / 1.249) and H1FY26 from the H1FY27 growth rates (APE ₹4,286 cr, VNB ₹1,283 cr / 1.223),
// so YoY is approximate (company: Q2 APE +15.6%; our derivation +15.6%). Revenue, operating profit and PAT: Screener (standalone).
const q1 = { ape: 2136, vnb: 571, rev: 28513, op: 293, pat: 386, ev: null, solv: 225.4 };
const act = { ape: 4935 - 2136, vnb: 1283 - 571, rev: 12031, op: 382, pat: 374, ev: 56669, solv: 229.9 };
const y = { ape: 4286 - 2136 / 1.146, vnb: 1283 / 1.223 - 571 / 1.249, rev: 11935, op: -6, pat: 299, ev: 50501, solv: null };
// GAM Q2 estimate = the path stated at initiation (ICICILIFE.ctx.js VNB cross-check: APE +10% a year at a 26% VNB margin;
// assumptions: revenue +11% at a 2.4% operating margin); PAT = FY27E PAT (₹1,558 cr) x Q2FY26's share of FY26 PAT (299 / 1,600);
// EV = Mar-26 EV (₹52,989 cr) grown 12.5% a year for half a year.
const est = { ape: y.ape * 1.10, rev: y.rev * 1.11, pat: init.estimates.pat[0] * 299 / 1600, ev: 52989 * Math.pow(1.125, 0.5) };
est.vnb = est.ape * 0.26; est.op = est.rev * 0.024;
// Consensus proxy = Emkay's pre-results estimates as stated in its 14-Oct note: APE ₹2,860 cr, VNB margin 25.5%, EV ₹55,800 cr;
// PAT "~4% above" its estimate (so ~₹360 cr).
const cons = { ape: 2860, vnb: 2860 * 0.255, pat: 360, ev: 55800 };
const mg = o => o.vnb / o.ape * 100, om = o => o.op / o.rev * 100, eps = o => o.pat / sh;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'APE (₹ cr)', a: act.ape, e: est.ape, c: cons.ape, y: y.ape, q: q1.ape, f: 'n0' },
    { k: 'VNB (₹ cr)', a: act.vnb, e: est.vnb, c: cons.vnb, y: y.vnb, q: q1.vnb, f: 'n0' },
    { k: 'VNB margin (%)', a: mg(act), e: mg(est), c: 25.5, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating margin (%)', a: om(act), e: om(est), c: null, y: om(y), q: om(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: eps(act), e: eps(est), c: null, y: eps(y), q: eps(q1), f: 'n2' },
    { k: 'Embedded value (₹ cr)', a: act.ev, e: est.ev, c: cons.ev, y: y.ev, q: null, f: 'n0' },
    { k: 'Solvency ratio (%)', a: act.solv, e: null, c: null, y: null, q: q1.solv, f: 'pct', bp: true },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: APE +10% YoY at a 26% VNB margin (the VNB cross-check in our valuation); revenue +11% YoY at a 2.4% operating margin; PAT = FY27E PAT times Q2FY26\'s share of FY26 PAT; EV = Mar-26 EV plus half a year at 12.5%. Q2 = H1 less Q1 (the company publishes APE and VNB for the half); Q2FY26 derived the same way, so YoY is approximate. Consensus = Emkay\'s pre-results estimates as stated in its 14-Oct note (no poll found); Nomura expected a 26.7% margin. Revenue includes investment income on unit-linked funds, which swings with markets. ICICI Life does not publish a June EV; EV and solvency for Q2FY26 / Q1FY27 where not disclosed are left blank.',
  src: [SRC.pr, SRC.q1, SRC.scr, SRC.emkay, SRC.up],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "CC"); here they carry
// Q2 APE growth by product (left) and by channel (right), QoQ and YoY. Q1 = H1 less Q2 from the H1FY27 deck (₹ bn).
const prod = [['Savings', 22.39, 37.79, 11.8], ['  Unit-linked', 12.66, 21.95, 6.7], ['  Non-linked savings', 5.32, 8.93, -0.6], ['  Annuity', 1.92, 3.24, 65.5], ['  Group funds', 2.50, 3.67, 51.5], ['Protection', 5.60, 11.55, 33.7], ['  Retail protection', 2.32, 4.55, 36.5]];
const chan = [['Agency', 6.38, 11.02, 4.1], ['Direct', 3.94, 6.79, 12.9], ['Bancassurance', 7.69, 13.54, 3.9], ['Partnership distribution', 4.20, 7.32, 37.7], ['Retail APE', 22.21, 38.67, 10.7], ['Group', 5.78, 10.68, 39.6]];
const qq = ([k, q2, h1, yoy]) => [`${k} (APE)`, pc(q2, h1 - q2), yoy];
const ops = {
  verticals: prod.map(qq),
  geos: chan.map(qq),
  kpis: [
    ['VNB margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), 'H1 26.0% vs FY26 24.7%; Q2 dilution from group funds (+52% YoY) and slower protection'],
    ['Protection share of APE (%)', r1(5.60 / 27.99 * 100).toFixed(1), r1((11.55 - 5.60) / 21.36 * 100).toFixed(1), 'H1 23.4% (H1FY26 19.3%); retail protection +36.5% YoY in Q2'],
    ['Embedded value (₹ cr)', n0(act.ev), '52,989 (Mar-26)', '+6.9% in H1, +12.2% YoY; VIF ₹42,389 cr (+12%)'],
    ['13th / 61st-month persistency (%)', '84.5 / 62.5', '84.0 / 61.9', '25th month slipped to 76.2% (Jun-26 77.0%, Mar-26 81.0%)'],
    ['Solvency ratio (%)', '229.9', '225.4', 'Sub-debt ₹2,600 cr, AAA reaffirmed by ICRA'],
    ['Cost / total premium, H1 (%)', '20.0 (18.3 ex-GST)', 'H1FY26 19.2 (18.6)', 'GST input-credit loss since Sep-25; savings ex-GST 11.6% (-90 bp)'],
    ['Non-linked mix, par : non-par', '60 : 40', 'FY26 par-heavy', 'Non-par rising; non-linked savings flat YoY in Q2 after -9.5% in Q1'],
    ['New business premium, H1 (₹ cr)', '11,821', 'H1FY26 9,457', '+25%; policies +10.6%; retail NOP +10.8%'],
    ['PAT, H1 (₹ cr)', '760', 'H1FY26 601', '+26.5%; Q2 tax rate 16%'],
    ['AUM (₹ cr)', '3,28,964', 'Mar-26 3,13,634', 'Zero NPA since inception'],
  ],
  src: [SRC.pr, SRC.call, SRC.q1],
};

const quotes = [
  ['Amish Banker, Chief Distribution Officer', 'Linked business grew by 6.6% year-on-year in H1-FY2027. This segment witnessed some softness, especially in the later half of Q2, as uncertain equity markets impacted investor sentiment.', 'call'],
  ['Dhiren Salian, CFO (on margins)', 'A large portion of this movement fundamentally is the product mix and that continues from quarter one all the way to quarter two as well.', 'call'],
  ['Dhiren Salian, CFO (on retail protection)', 'The expectation is that as you get into H2 of this year, those growth numbers should taper down from the 40%-50% that we\'ve been seeing to more moderate levels.', 'call'],
  ['Dhiren Salian, CFO', 'We have always been keen on VNB growth ... Margin is just an outcome. It is VNB divided by APE.', 'call'],
  ['Dhiren Salian, CFO (on IRDAI\'s distribution paper)', 'It\'s a consultation paper at this point. It\'s not a draft regulation ... A little too early to call.', 'call'],
  ['Sidharatha Mishra, incoming MD & CEO (from 14-Oct-2026)', 'Our strategy remains unchanged, delivering sustainable VNB growth while balancing business growth, profitability, and risk and prudence.', 'call'],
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
    ['Revenue growth (%)', [11, 11, 11], AS.segments[0].growth],
    ['Operating margin (%)', [2.4, 2.4, 2.4], AS.segments[0].marginPct],
    ['Other income (₹ cr)', [300, 330, 360], AS.otherIncome],
  ],
};

const EVS = act.ev, evMar27 = EVS * Math.pow(1 + AS.evGrowth / 100, 0.5), evPs = EVS / sh, pevNow = M.price.last / evPs, MULT = 1.3;
const out = {
  symbol: 'ICICILIFE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-13', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Protection carries VNB +20%; EV ahead of our path. Target ₹${n0(V.tp)}, BUY retained`,
  verdict: `A beat on volume, value and profit, a small miss on margin. Q2 APE beat our path by ${pc(act.ape, est.ape)}% and VNB by ${pc(act.vnb, est.vnb)}%, PAT by ${Math.round(pc(act.pat, est.pat))}%, and Sep-26 EV came in ${pc(act.ev, est.ev)}% above. We rebase on the Sep-26 EV, keep 1.30x and raise the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Growth held up: Q2 APE ₹${n0(act.ape)} cr, +15.6% YoY (Q1 +14.6%), against our +10% path. Protection (+34%), annuity (+66%) and group funds (+52%) did the work; unit-linked slowed to +6.7% as markets weakened late in the quarter, and agency (+4.1%) and banca (+3.9%) stayed slow. Partnership distribution +38%.`,
    `VNB ₹${n0(act.vnb)} cr (+${pc(act.vnb, y.vnb)}% YoY on our derivation) at a ${r1(mg(act))}% margin: ${Math.abs(Math.round((mg(act) - mg(est)) * 100))} bp below our 26% and Q1's 26.7% (group funds and less protection in the mix), ~10 bp below Emkay and well below Nomura's 26.7%. H1 margin 26.0% vs 24.7% in FY26.`,
    `Embedded value ₹${n0(act.ev)} cr at Sep-26, +6.9% in six months and +12.2% YoY, ${pc(act.ev, est.ev)}% above our path and ~1.6% above Emkay. PAT ₹${act.pat} cr (+25%), solvency 229.9%, 13th-month persistency 84.5%.`,
    `What changed: the EV base. Mar-27E EV rises to ₹${n0(evMar27)} cr (was ₹59,613 cr); the 1.30x multiple is unchanged. FY27E revenue is cut 2% (investment income), PAT raised ${r1((ne[0] / oe[0] - 1) * 100)}%. New MD & CEO Sidharatha Mishra (from 14-Oct) keeps the strategy; IRDAI's commission paper is the overhang.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that ICICI Pru Life (now ICICI Life) had fixed its value engine (VNB growing again, margin rebuilt on protection) but was priced at a deep discount to its own P/EV history, with the Prudential stake overhang and distribution regulation as the reasons. Q2 supports the first half of that: VNB grew ~20% for a second quarter and APE growth (+15.6%) ran well ahead of our +10% path. The margin dip to 25.4% is mix (group funds), not pricing; management says margin is "just an outcome" of VNB growth.',
    `What changed: (1) the EV base. We now start from the Sep-26 EV of ₹${n0(act.ev)} cr (₹${n0(evPs)} a share) and roll it at 12.5% a year for the half year to Mar-27E: ₹${n0(evMar27)} cr, 0.8% above the initiation's ₹59,613 cr. H1 EV growth was 6.9% (about 14% annualised) but no H1 EV walk was published, so we do not extrapolate it. (2) Statements: FY27E revenue growth falls to 9% (H1 +8.6% as investment income on unit-linked funds fell, though premium rose 15.3%); operating margin rises to 2.5% (Q2 3.2%) and other income to ₹400 cr (H1 ₹240 cr), so FY27E PAT rises ${r1((ne[0] / oe[0] - 1) * 100)}% to ₹${n0(F.pat[0])} cr. Profit does not drive the target; EV does.`,
    'What did not change: the method (P/EV on the EV the market will know at the 12-month horizon), 12.5% EV growth, and the 1.30x multiple derived at initiation from ICICI Pru\'s own P/EV history adjusted for the life set\'s de-rating. Two weeks on, nothing in the quarter moves that evidence. For H2 we expect slower APE growth (management: retail protection growth to "taper down" from 40-50% against a high H2FY26 base, ULIPs tied to markets) and a margin near 25-26%. The swing factor is IRDAI\'s consultation paper on commissions and expenses of management (the CFO concedes "a fairly significant cut" for credit life), due for feedback by end-October.',
  ],
  valuation: {
    rows: [
      ['Sep-26 embedded value', `₹${n0(act.ev)} cr; ₹${n0(evPs)} a share`, Math.round(evPs)],
      ['Mar-27E embedded value', `+${AS.evGrowth}% a year for 0.5 year: ₹${n0(evMar27)} cr`, Math.round(evMar27 / sh)],
      ['Target (P/EV, primary)', `${MULT.toFixed(2)}x Mar-27E EV; ${r1(sh)} cr shares`, V.tp],
    ],
    text: `Method and multiple unchanged (1.30x P/EV on Mar-27E embedded value); only the EV base moves. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 14-Oct-2026 close of ₹${n0(M.price.last)}, where the stock trades at ${pevNow.toFixed(2)}x Sep-26 EV. The stock fell 3.5% on results day (₹463.40 on 12-Oct to ₹447.00 on 13-Oct) and closed at ₹445.00 on 14-Oct (Screener). Post-results broker targets found by the update date run from ₹500 (Goldman Sachs, Neutral) to ₹725 (PL Capital, BUY, 1.4x FY29E P/EV); Emkay ADD ₹550 (~1.2x FY28E), Jefferies BUY ₹670, Bernstein Market-Perform ₹680. Our ₹${n0(V.tp)} sits near the low end because we value Mar-27E EV, the latest the market will know in twelve months, not FY28-29E.`,
    scen: [['Bear', SC.bear.tp, '1.10x (HDFC Life-style de-rating); EV +10% a year as commission or expense caps cut VNB and persistency weakens; Prudential sells stock'], ['Base', V.tp, `${MULT.toFixed(2)}x Mar-27E EV (+${AS.evGrowth}% a year from Sep-26)`], ['Bull', SC.bull.tp, '1.50x (SBI Life-style discount to own history); EV +14% a year as the protection-led margin holds']],
  },
  risks: [
    'IRDAI distribution and expense-of-management reforms: lower commissions (sharpest on credit life) could slow banca, partnership and group sales during the transition.',
    'Markets: unit-linked is 45% of APE, so weak equities slow sales (as in late Q2) and swing EV through economic variance.',
    'Protection growth normalises in H2 against a high base (management), which with more group funds could pull the VNB margin below 25%.',
    'Persistency: the 25th-month ratio fell to 76.2% from 81.0% at Mar-26; FY26 already carried a negative persistency variance.',
    'Ownership and leadership: Prudential plc\'s remaining stake (sale overhang); a new MD & CEO from 14-Oct-2026; a higher tax rate on life insurers.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 14-Oct-2026: the H1FY27 investor presentation and the earnings call of 13-Oct-2026, the Q1FY27 call (July 2026), broker notes and results-day news of 14-Oct-2026 (Emkay, PL Capital, Trade Brains, Upstox), and the 14-Oct closing price (Screener.in daily series). No pre-results consensus poll was found; Emkay\'s stated estimates stand in for it.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ICICILIFE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est APE ${Math.round(est.ape)} vs ${act.ape}, VNB ${Math.round(est.vnb)} vs ${act.vnb}, PAT ${Math.round(est.pat)} vs ${act.pat}, EV ${Math.round(est.ev)} vs ${act.ev}, rev ${Math.round(est.rev)} vs ${act.rev}`);
