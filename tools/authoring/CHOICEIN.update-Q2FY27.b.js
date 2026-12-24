// Part 2 of CHOICEIN.update-Q2FY27.js: quotes, estimates, headline, view, valuation, risks; writes updates/Q2FY27.json.
const fs = require('fs');
const path = require('path');
const { DATE, PRICE, SRC, est, act, yq, results, ops, M, F, V, SC, sh, init, prev, r1, n0, RD } = require('./CHOICEIN.update-Q2FY27.js');

// The earnings call (3-Nov-2026, 16:00 IST) came after the close, so the statements are the company's own, from the presentation.
const quotes = [
  ['Choice International, Q2FY27 presentation (p.10)', '₹900 crore received on 27th October 2026 ... Deployment of capital: expansion of MTF book and settlement funding portfolio; working capital & capital expenditure; strategic acquisitions.', 'deck'],
  ['Choice International, Q2FY27 presentation (p.38)', 'Growing participation in larger-ticket IPOs across Main Board and SME platforms ... Multiple ₹1,000 Mn+ IPO mandates in FY26 and FY27 YTD.', 'deck'],
  ['Choice International, Q2FY27 presentation (p.24)', 'MSME Finance: target to reach AUM of ₹25 Bn by 2030. Green Finance: target to reach AUM of ₹10 Bn by 2030.', 'deck'],
  ['Choice International, Q2FY27 presentation (p.18)', 'India Post Payments Bank pilot: 26,078 customers onboarded and ₹1.12 crore of AUM mobilised in a 38-day pilot to 29th October 2026.', 'deck'],
].map(([who, text]) => ({ who, text, src: 'Q2FY27 earnings presentation, filed with BSE/NSE 2-Nov-2026' }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count (pre-bonus).
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const minNew = F.pbt.map((p, i) => r1(F.tax[i] - 0.25 * p));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Advisory incl. investment banking (₹ cr)', [409, 511, 639], [448, 538, 646]],
    ['NBFC (₹ cr)', [200, 244, 298], [206, 251, 306]],
    ['Broking & distribution, organic (₹ cr)', [737, 862, 1009], [737, 862, 1009]],
    ['NH-funded MTF income (₹ cr)', [33, 130, 140], [33, 130, 140]],
    ['Finance cost (₹ cr)', [120, 140, 165], F.interest],
    ['Minorities (₹ cr)', [53.2, 118, 137.4], minNew],
  ],
};
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const up = r1((V.tp / PRICE - 1) * 100);
const pe = V.blend.methods.find(m => m.key === 'pe'), pb = V.blend.methods.find(m => m.key === 'pb'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'CHOICEIN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: PRICE, priceDate: DATE,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Revenue breaks out on IPOs and lending; broking only on track, margins flat YoY. FY27E EPS +${Math.round(epsChg[0])}%, SELL retained`,
  verdict: `A beat on revenue and profit, from the lumpiest lines. Revenue was ${r1((act.rev / est.rev - 1) * 100)}% above our path and profit to owners ${r1((act.pat / est.pat - 1) * 100)}% above, on five IPOs and a 12% jump in the NBFC book; broking was only on track and the margin below our path. We raise FY27E EPS ${r1(epsChg[0])}% (FY28E +${r1(epsChg[1])}%, FY29E ${r1(epsChg[2])}%) and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(PRICE)} the stock is ${Math.abs(Math.round(up))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${r1(act.rev)} cr (+36% YoY, +20% QoQ), ${Math.round((act.rev / est.rev - 1) * 100)}% above our ₹${n0(est.rev)} cr and the first quarter out of the ₹303-310 cr range. Broking & distribution rose only 3% QoQ to ₹178 cr; the other segments added ~₹57 cr (+42%): five IPOs with ~₹680 cr of issue size (one in Q1) and an NBFC book up 12% to ₹936 cr.`,
    `EBITDA ₹${r1(act.ebitda)} cr (+39% YoY), margin ${r1(act.ebitda / act.rev * 100)}%: ${Math.round((est.ebitda / est.rev - act.ebitda / act.rev) * 1e4)} bp below our even-quarter path but +${Math.round((act.ebitda / act.rev - yq.ebitda / yq.rev) * 1e4)} bp YoY, as employee cost (+19% QoQ) and other expenses (+23%) kept pace. Profit to owners ₹${r1(act.pat)} cr (+21% YoY and QoQ) beat our ₹${n0(est.pat)} cr, helped by minorities of only ₹2.5 cr (₹5.3 cr in Q1); EPS ₹${act.eps.toFixed(2)}.`,
    'Forward indicators are mixed: the advisory order book fell to ₹710 cr (₹777 cr in Q1), IPO mandates to 24 (30), NSE active clients were flat (+0.4% YoY) and retail ADTO fell 11% QoQ; demat accounts rose 6.6% QoQ, the MTF book to ₹463 cr (+42% YoY) and wealth AUM 22% QoQ. NH\'s ₹900 cr arrived on 27-Oct-2026, as we assumed.',
    `What changed: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}% (advisory +10%, NBFC +3%) and FY27E minorities lower on H1 actuals; EPS +${r1(epsChg[0])}% / +${r1(epsChg[1])}% / ${r1(epsChg[2])}% for FY27-29E. The 33x Sep-28E P/E is unchanged. The board also proposed a 1:1 bonus (needs shareholder approval): per-share figures here are before it.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case: a fast-growing group whose profit to shareholders grows more slowly than revenue for two years, because NH\'s ₹900 cr buys about a third of the broking arm, and a share price that already pays for much more. Q2 brought more growth than the "certain amount" management promised for the quarter (Q1 call), but from IPO fees and lending rather than broking, where the NH money goes. From Q3, NH\'s CCPS (about 39% of the broking arm as converted) take a larger share of that arm\'s profit, so FY28E EPS barely moves.',
    `Revenue: H1 ₹682.7 cr (+34%). We assume H2 before the NH income at ~₹364 cr a quarter, a little below Q2 (five IPOs are not a run-rate), giving FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr). Advisory incl. investment banking was ~32% of H1 revenue (company split), ~₹218 cr: FY27E ₹448 cr (was 409), then +20% a year (was +25%) as the ₹710 cr order book now covers only ~1.6 years of revenue. NBFC +3% on the faster book, net of lower NIM. Broking is unchanged: active clients flat, ADTO down; H2 growth there comes from the MTF book and NH money.`,
    `Margins: we keep the ex-NH EBITDA margin at 35.0% / 35.5% / 36.0%. Q2 (33.4%) was below that, but H1 (33.6%) matched H1FY26 (33.9%) and H2 is seasonally stronger (H2FY26 37.4%). Screener's annual figures also move ~₹18 cr a year of other income into revenue (FY26: revenue ₹1,137 cr vs ₹1,119 cr in the quarters), so annual margins read ~1 pt above quarterly ones. Finance cost ₹${n0(F.interest[0])} cr (was 120); minorities ₹${n0(minNew[0])} cr (was 53): H1 actual ₹7.8 cr plus our unchanged H2 path.`,
    `Why still SELL: at ₹${n0(PRICE)} the stock trades at ${Math.round(PRICE / ne[0])}x FY27E and ${Math.round(PRICE / pe.metric)}x Sep-28E EPS, against the 33x we derived from its own forward-P/E median since Apr-2021 and the broking/wealth set\'s move. The quarter lifted FY27E EPS ${r1(epsChg[0])}%; the price already pays a multiple about 50% above ours. Governance stays RED (directors\' 10% stakes in the broking and consulting arms before the NH deal).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['P/B (cross-check)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (33x P/E on Sep-28E EPS, set at initiation from Choice's own forward-P/E median since Apr-2021 adjusted for the broking/wealth set's five-year move) and roll nothing forward: five weeks on, only the earnings change (Sep-28E EPS ₹${r1(pe.metric)}, was ₹15.0). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 3-Nov-2026 close of ₹${PRICE.toFixed(2)} (NSE). The stock rose 4.1% on 2-Nov before the results (released after the market) and fell 0.8% on 3-Nov. The P/B cross-check (₹${n0(pb.value)}) agrees; the DCF (₹${n0(dcf.value)}) is far lower because the loan books absorb the cash.`,
    scen: [['Bear', SC.bear.tp, '20x: IPO and state-government work slows, advisory receivables stretch, NBFC credit costs rise'], ['Base', V.tp, '33x Sep-28E'], ['Bull', SC.bull.tp, '62.5x: ~30% growth delivered, NH money fully lent, IPPB and IPOs scale']],
  },
  risks: [
    'Upside risk to our SELL: the IPO market stays strong and the advisory book refills, so Q2\'s ₹373 cr becomes the base before NH\'s MTF income is added.',
    'Upside: the stock has traded far above our 33x for over a year; on the post-break forward-P/E window the initiation\'s sensitivity gave ₹905-1,010 (BUY).',
    'Downside: IPO fees are lumpy and the order book is shrinking; state-government clients pay slowly (140 debtor days in FY26).',
    'NBFC: the book grew 12% in a quarter while NIM fell 49 bp YoY; GNPA 3.22% in a small-ticket MSME book.',
    'Governance and minorities: subsidiary stakes sold to directors and to NH; more of the group\'s profit belongs to others.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results (board meeting 15:30-18:00 IST, after the market) and investor presentation, results-day reports, and the 3-Nov closing price (NSE bhavcopy). The earnings call (3-Nov-2026, 16:00 IST, after the close) is not used. No pre-results consensus or broker preview was found.',
  keyFinNote: 'PAT and EPS are profit to Choice\'s owners, per share on the 22.3 cr shares in issue before the 1:1 bonus proposed on 2-Nov-2026 (if approved, per-share figures halve).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CHOICEIN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(est.ebitda / est.rev * 100)}%) PBT ${r1(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${r1(act.ebitda)}/${act.pbt}/${act.pat}/${act.eps}; EPS chg ${epsChg.map(r1)}; min ${minNew}`);
