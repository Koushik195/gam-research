// Sterlite Technologies Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results; the board
// met 10:00-12:40 IST on 23-Oct, so the results reached the market during trading hours).
// Writes data/raw/STLTECH/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/STLTECH.json; old estimates are the initiation's (history.json). Usage:
//   node src/model.js STLTECH && node tools/authoring/STLTECH.update-Q2FY27.js && node src/model.js STLTECH
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'STLTECH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'STLTECH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`STLTECH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 26-Oct-2026). The results pack (outcome letter, press release, presentation, results) was filed
// with BSE on 23-Oct-2026; the call was held on 23-Oct-2026 (the transcript was filed with the exchanges a few days later).
const SRC = {
  pr: { t: 'STL Q2FY27 outcome of board meeting: press release, earnings presentation and consolidated results with segment note, 23-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/22dd005a-d464-49ac-a22a-db0a1eeeb0fa.pdf' },
  call: { t: 'STL Q2FY27 earnings call, 23-Oct-2026 (Ankit Agarwal, MD; Ajay Jhanjhari, CFO; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/cde0da46-b120-452c-aefd-38be56db37c6.pdf' },
  bt: { t: 'Business Today, 23-Oct-2026 13:23 IST (results-day trading: low ₹761, high ₹840)', url: 'https://www.businesstoday.in/markets/stocks/story/sterlite-tech-shares-multibagger-rebounds-10-from-days-low-after-record-q2-says-this-563246-2026-10-23' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit excl. other income) and daily closing prices', url: 'https://www.screener.in/company/STLTECH/consolidated/' },
};

// Q2FY27 actual vs our implied quarterly estimate. GAM's Q2 estimate is the path stated in the initiation (assumptions
// _why / _marginWhy, 30-Sep-2026): ONB revenue ~₹2,200 cr in Q2; Digital FY27E ₹301 cr less Q1 ₹72 cr spread evenly
// (~₹76 cr); eliminations FY27E -₹30 cr less Q1 -₹4 cr (~-₹9 cr). EBITDA (excl. other income): ONB margin 23.3% (the FY27E
// 23% after Q1's 21.8%), Digital 2%, less unallocated (₹60 cr less Q1 ₹18 cr)/3. PAT: plus other income (₹70 cr less Q1 ₹12 cr)/3,
// less finance cost (₹170 cr less Q1 ₹55 cr)/3 and depreciation (~₹368 cr FY27E less Q1 ₹85 cr)/3, tax 25%. EPS on 56.07 cr shares.
const est = { onb: 2200, dig: 76, elim: -9 };
est.rev = est.onb + est.dig + est.elim; est.ebitda = est.onb * 0.233 + est.dig * 0.02 - 14;
est.pat = (est.ebitda + 19.3 - 38.3 - 94.3) * 0.75; est.eps = est.pat / sh;
const REFUND = 161; // one-time net US (IEEPA) tariff refund in Q2 EBITDA (results note 11)
const act = { rev: 2529, onb: 2461, ebitda: 812, pat: 517 };
act.ebitdaU = act.ebitda - REFUND; act.patU = act.pat - REFUND * 0.75; act.eps = act.pat / sh; act.epsU = act.patU / sh;
const q1 = { rev: 1910, onb: 1842, ebitda: 385, pat: 197 }; q1.ebitdaU = q1.ebitda; q1.patU = q1.pat; q1.eps = q1.pat / sh;
const q2fy26 = { rev: 1034, onb: 980, ebitda: 129, pat: 4 }; q2fy26.ebitdaU = q2fy26.ebitda; q2fy26.patU = q2fy26.pat; q2fy26.eps = q2fy26.pat / sh;
const mg = o => o.ebitdaU / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Optical Networking revenue (₹ cr)', a: act.onb, e: est.onb, c: null, y: q2fy26.onb, q: q1.onb, f: 'n0' },
    { k: 'EBITDA, reported (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA ex tariff refund (₹ cr)', a: act.ebitdaU, e: est.ebitda, c: null, y: q2fy26.ebitdaU, q: q1.ebitdaU, f: 'n0' },
    { k: 'EBITDA margin ex refund (%)', a: mg(act), e: est.ebitda / est.rev * 100, c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT ex refund (₹ cr)', a: act.patU, e: est.pat, c: null, y: q2fy26.patU, q: q1.patU, f: 'n0', note: 'Refund taxed at 25%' },
    { k: 'EPS ex refund (₹, 56.07 cr shares)', a: act.epsU, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (ONB revenue ~₹2,200 cr, FY27E ONB margin 23% after Q1's 21.8%, i.e. 23.3% for the rest of the year; other income, finance cost and depreciation at the FY27E run-rate; tax 25%). EBITDA excludes other income (₹34 cr; company EBITDA ₹846 cr includes it). Reported Q2 includes a one-time net US tariff refund of ₹${REFUND} cr and a ₹22 cr impairment in depreciation (Speedon Networks). No pre-results consensus found in public sources by the update date. EPS on the 56.07 cr fully diluted shares used in the model (reported diluted EPS ₹9.36).`,
  src: [SRC.pr, SRC.scr],
};

const ops = {
  verticals: [['Optical Networking (revenue)', r1((2461 / 1842 - 1) * 100), r1((2461 / 980 - 1) * 100)], ['Digital & Technology (revenue)', r1((86 / 72 - 1) * 100), r1((86 / 65 - 1) * 100)], ['Group revenue', r1((2529 / 1910 - 1) * 100), r1((2529 / 1034 - 1) * 100)]],
  geos: [['ONB segment EBITDA ex refund', r1((690 / 401 - 1) * 100), r1((690 / 136 - 1) * 100)], ['Open order book', r1((35274 / 18618 - 1) * 100), null], ['Net cash', r1((703 / 483 - 1) * 100), null]],
  kpis: [
    ['Open order book (₹ cr)', '35,274', '18,618', '4.6x the ₹7,687 cr at Mar-26; ₹32,000 cr of H1 order intake (~4x FY26)'],
    ['Scheduled for next quarter (₹ cr)', '3,021', '2,228', 'Q3FY27 slice of the order book; spot business now negligible'],
    ['ONB segment EBITDA margin ex refund (%)', '28.0', '21.8', '₹690 cr; reported ₹851 cr (33.0%) incl. the ₹161 cr refund'],
    ['Company operational EBITDA margin (%)', '27.1', '20.8', 'Company basis incl. other income, ex refund: ₹685 cr'],
    ['Optical connectivity attach rate (%)', '24 (H1)', '20 (H1FY26)', 'Connectivity revenue / OFC revenue; target 25%+ for FY27'],
    ['Ex-China OFC market share (%)', '9 (H1)', '7 (H1FY26)', 'Company estimate'],
    ['Data centre & cloud share of revenue (%)', '33 (H1)', '25 (H1FY26)', 'Management aims for ~50% this year'],
    ['North America share of revenue (%)', '61 (H1)', '', 'Europe 21%, rest of world 18%'],
    ['Net cash (₹ cr)', '703', '483', 'Incl. ~₹396 cr restricted (US legal matter); CRISIL upgraded to AA/Stable'],
    ['Finance cost (₹ cr)', '63', '55', 'Includes prepayment penalties on early repayment of loans'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Ajay Jhanjhari, CFO', 'Excluding this one-off item, our 27% operational margin reflects strong underlying fundamentals driven by higher capacity utilization, a richer product and customer mix and an increasing share of high-value optical connectivity.', 'call'],
  ['Ajay Jhanjhari, CFO', 'Historically, a meaningful share of each quarter\'s revenue came from spot orders won and delivered within the same quarter. As our multiyear agreements with hyperscalers and telecom operators scale up, more of our revenue now comes from the scheduled backlog and spot business makes up a negligible share.', 'call'],
  ['Ajay Jhanjhari, CFO', 'We are upgrading our FY \'29 EBITDA margin target to about 30%, up from 27% earlier, while maintaining our FY \'29 revenue target at INR20,000 crores.', 'call'],
  ['Ankit Agarwal, MD', 'So we would definitely like to perform or better what we have reported in Q2 of this financial year.', 'call'],
  ['Ankit Agarwal, MD', 'Broadly, we have got refund of almost everything. There is a Phase 3, which is going on currently, and there\'s a small amount, which we have already applied for.', 'call'],
  ['Ankit Agarwal, MD', 'We don\'t comment on prices specifically. Broadly from our side, our focus has been more and more of the very high-end cables, very high-end design.', 'call'],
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
    ['ONB revenue growth (%)', [100, 28, 22], [134, 25, 18]],
    ['ONB segment EBITDA margin (%)', [23, 24.5, 24], [28, 27, 26.5]],
    ['Finance cost (₹ cr)', [170, 130, 120], [190, 130, 120]],
  ],
};

const meth = k => V.blend.methods.find(m => m.key === k);
const ev = meth('sotp'), pe = meth('pe'), dcf = meth('dcf');
const ebS = (F.ebitda[1] + F.ebitda[2]) / 2;
const chgTp = Math.round((V.tp / prev.tp - 1) * 100);
const out = {
  symbol: 'STLTECH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A blow-out quarter on mix and margin; EPS up 26-53%, target raised to ₹800, but the price already discounts it: SELL',
  verdict: `A large beat: revenue 12% and underlying EBITDA 30% above our path. We raise FY27-29E EPS by ${Math.round((ne[0] / oe[0] - 1) * 100)}% / ${Math.round((ne[1] / oe[1] - 1) * 100)}% / ${Math.round((ne[2] / oe[2] - 1) * 100)}% and the target by ${chgTp}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} that is ${Math.abs(Math.round(V.upside))}% downside: SELL retained.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+145% YoY, +32% QoQ) against our ₹${n0(est.rev)} cr: Optical Networking ₹2,461 cr, up 34% QoQ as debottlenecking and better germanium/helium supply lifted output. Data centre and cloud reached 33% of H1 revenue; North America 61%.`,
    `Underlying EBITDA (excl. other income and the ₹${REFUND} cr one-time US tariff refund) ₹${n0(act.ebitdaU)} cr, a ${r1(mg(act))}% margin vs our ${r1(est.ebitda / est.rev * 100)}% and Q1's ${r1(mg(q1))}%; ONB segment margin 28.0%. Reported PAT ₹517 cr; ~₹${n0(act.patU)} cr before the refund, vs our ₹${n0(est.pat)} cr.`,
    'Open order book ₹35,274 cr (Q1: ₹18,618 cr) after a new US$1.2 bn five-year hyperscaler agreement and telecom LTSAs; ₹3,021 cr is scheduled for Q3. Net cash ₹703 cr; CRISIL upgraded to AA.',
    'What changed: margins reset about 5 pp higher and management raised the FY29 Lakshya margin to ~30% (from 27%). We lift ONB margins to 28% / 27% / 26.5% and FY27E ONB growth to 134%. The 11.5x EV/EBITDA multiple is unchanged; the stock already trades above the higher target.',
  ],
  results, ops, quotes,
  view: [
    'We were wrong on the size and speed of the margin step-up. At initiation we took 23-24.5% ONB margins on the view that optical fibre is a cyclical commodity and the FY17-20 peak was ~21-23%. Q2 delivered 28% before the tariff refund, on mix (data centre, connectivity attach rate 24%) and utilisation, and management says it will hold or better that from Q3. The order book (₹35,274 cr, mostly multi-year hyperscaler and telco contracts with a negligible spot share) makes FY27-28 revenue far more visible than in past cycles.',
    `We now model FY27E revenue ₹${n0(F.sales[0])} cr (ONB ~₹10,500 cr: H1 ₹4,302 cr, then ~₹3,000 cr and ~₹3,200 cr, in line with the ₹3,021 cr scheduled for Q3) and ONB margins of 28% (incl. the refund), 27% and 26.5% in FY27-29E. Growth slows to 25% / 18% in FY28-29E because capacity grows ~50% by end-FY29. Group FY29E revenue ₹${n0(F.sales[2])} cr and EBITDA margin ${r1(F.ebitda[2] / F.sales[2] * 100)}% remain below the Lakshya ₹20,000 cr / ~30%: we do not underwrite peak margins through a capacity build that rivals are also making.`,
    'Where we still disagree with the market: the stock at ₹868 trades at ~13x Sep-28E EBITDA on our upgraded numbers, a peak-cycle multiple on what may be peak-cycle margins. Prices were not discussed on the call ("we don\'t comment on prices"), and part of Q2 profit was one-off (refund ₹161 cr). The rating stays SELL, now with a narrower gap: the target moves up 23% to ₹800.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `11.5x Sep-28E EBITDA ₹${n0(ebS)} cr less unallocated, plus net cash and the ₹1,874 cr QIP/warrant cash`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1((ne[1] + ne[2]) / 2)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; misses ~₹35/share of new cash`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple: 11.5x Sep-28E EV/EBITDA, STL's own forward median since 1-Apr-2026 adjusted for the peer move, derived at initiation. The quarter changes the earnings, not the evidence on the multiple, which was set in the window after the AI data-centre re-rating began. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 26-Oct-2026 close of ₹${n0(M.price.last)}. The stock swung from ₹761 to ₹840 intraday on results day and closed at ₹826.65, then rose 5% on 26-Oct.`,
    scen: [['Bear', SC.bear.tp, 'Fibre prices reset as capacity arrives; ONB growth 12 pp slower, margin 5 pp lower (~22%)'], ['Base', V.tp, '11.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, 'Capacity filled early by hyperscaler demand; ONB growth 8 pp faster, margin +2.5 pp (~29%, close to Lakshya)']],
  },
  risks: [
    'Upside risk to our SELL: margins hold at or above 28% and Lakshya (₹20,000 cr, ~30%) is delivered; further multi-year hyperscaler wins.',
    'Faster capacity additions (debottlenecking, the ₹1,000 cr a year capex) lift FY28-29E revenue above our 25% / 18% growth.',
    'Downside: fibre and cable prices fall as global capacity is added; hyperscaler capex slows or projects slip (land, power, rates).',
    'Customer concentration in a few US hyperscalers; US tariff and trade policy (North America 61% of revenue).',
    'Raw material (germanium, helium) supply and cost; working capital stretched by supplier terms.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results, press release, presentation and earnings call, results-day news, and the 26-Oct closing price (Screener.in daily series). No pre-results consensus was found in public sources.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`STLTECH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.ebitdaU} / ${Math.round(act.patU)}`);
