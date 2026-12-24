// Part 2 of ANGELONE.update-Q2FY27.js: headline, view, valuation, risks; writes updates/Q2FY27.json.
const fs = require('fs');
const path = require('path');
const { DATE, SRC, est, act, results, ops, quotes, estimates, M, F, V, SC, prev, r1, n0, RD } = require('./ANGELONE.update-Q2FY27.js');
const pe = V.blend.methods.find(m => m.key === 'pe'), pb = V.blend.methods.find(m => m.key === 'pb'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pc = (a, b) => r1((a / b - 1) * 100);
const patChg = estimates.rows[3].neu.map((v, i) => (v / estimates.rows[3].old[i] - 1) * 100);
const out = {
  symbol: 'ANGELONE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Orders fell 10%, profit rose 45%: the funding book and cost control carry a weak-volume quarter. EPS up ~9%, BUY retained',
  verdict: `A clear beat: PAT ₹${n0(act.pat)} cr was ${pc(act.pat, est.pat)}% above our path: revenue was ${pc(act.rev, est.rev)}% above (broking held up better than feared; distribution and IPOs were strong) and employee cost and fees came in lower. We raise FY27-29E EPS by ${r1(Math.min(...patChg))}-${r1(Math.max(...patChg))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+18.7% YoY, flat QoQ), ${pc(act.rev, est.rev)}% above our ₹${n0(est.rev)} cr. Orders fell 9.8% QoQ to 366 mn (5.63 mn a day vs our 5.5 mn) and broking fell 9% to ₹780 cr, but interest income rose 9% to ₹510 cr on a record ₹7,450 cr average funding book (+40% YoY) and other revenue (credit distribution, IPOs, wealth) rose 35%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(act.ebitda / act.rev * 100)}% (our ${r1(est.ebitda / est.rev * 100)}%; Q1 33.9% with IPL). Employee cost incl. ESOP fell to ₹256 cr (attrition after the return to office), fees paid dropped to 13.4% of revenue. PAT ₹${n0(act.pat)} cr, +58% YoY and +45% QoQ; EPS ₹${act.eps}.`,
    'Exit was better than the quarter: September orders averaged 5.8 mn a day (+12% on August), industry options turnover in October to the 14th was ~39% above September (CEO), and SEBI\'s 15-Oct circular on the closing auction session, which hit Q2 volumes, "provides clarity" (CEO: "more tailwinds").',
    'What changed: we lift FY27E revenue 3.6% (broking +3%, other revenue +21%, interest +1%) and EBITDA margin by ~140 bp on lower fees and the cost run-rate; management now guides ~45% standalone operating margin a year including IPL (it had guided 40-45%). The 21.5x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter tests, and supports, the initiation thesis: a regulation-sensitive volume business with a growing interest-income cushion. With orders down 10% and broking down 9%, revenue held flat because the funding book (+21% QoQ on average) and distribution filled the gap; broking is now ~55% of gross revenue (~60% a year ago).',
    'The surprise was cost. Our path assumed employee cost catching up to the ₹1,100 cr guide and fees at 14.2% of revenue; Q2 ran below both, and other expenses rose only to ₹344 cr despite 1.5 mn new clients. The CFO kept the ₹1,100 cr guide, so we leave employee cost unchanged (H2 implies ~₹288 cr a quarter against ₹256 cr in Q2, a cushion) and do not extrapolate the Q2 margin: FY27E EBITDA margin 41.4% (was 40.0%), H2 at ~₹660 cr a quarter, close to Q2.',
    'Revenue: we now assume H2 orders of ~6.1 mn a day at ₹21.3 (September 5.8 mn and an October rebound), FY27E broking ₹3,250 cr (was 3,150); interest ₹2,115 cr as the closing book (₹8,212 cr) is 10% above the Q2 average; other revenue ₹532 cr (was 440) on credit distribution (₹33 bn annual run-rate in September). Finance cost rises to ₹600 cr with the book. FY28-29E growth rates are unchanged, so the upgrade carries through: EPS +9% in each year.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['P/B (cross-check)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (21.5x P/E on Sep-28E EPS, set at initiation from Angel One's own forward-P/E median since Apr-2021 adjusted for the five-year peer move) and roll nothing forward: two weeks on, only the earnings change (Sep-28E EPS ₹${r1(pe.metric)}, was ₹16.1). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 16-Oct-2026 close of ₹${n0(M.price.last)} (Screener.in). The stock closed at ₹313 on results day and fell ~4% on 16-Oct. The P/B and DCF cross-checks (₹${n0(pb.value)} and ₹${n0(dcf.value)}) bracket the target.`,
    scen: [['Bear', SC.bear.tp, '13.5x: SEBI tightens options again, orders stay near 5 mn a day, funding book shrinks in a market fall'], ['Base', V.tp, '21.5x Sep-28E'], ['Bull', SC.bull.tp, '26x: orders back to Q1 levels and growing, book compounds 25%+, wealth/credit scale']],
  },
  risks: [
    'Regulation: further SEBI changes to index options (expiries, lot sizes, closing auction) can cut orders quickly, as in Q2.',
    'Market fall: lower activity and a shrinking client funding book (interest is now ~36% of revenue); margin-call losses.',
    'Cost: client-acquisition and brand spend (IPL from Q4) rise faster than revenue; hiring resumes after the Q2 attrition (our ₹1,100 cr employee cost already assumes a ~13% step-up in H2).',
    'Competition: zero-brokerage rivals and bank brokers; overall retail turnover share fell 51 bp QoQ to 19.7%.',
    'Funding cost: rising rates on the ₹7,555 cr of borrowings that fund the book, if not passed through.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results and investor presentation, the 16-Oct-2026 earnings call, and the 15-Oct and 16-Oct closing prices (Screener.in daily series). No pre-results consensus or broker preview with Q2 numbers was found in public sources.',
  keyFinNote: 'Per-share data adjusted for the 1:10 split of Feb-2026. EBITDA on the Screener basis: before finance cost on the borrowings that fund the client book (₹600 cr in FY27E).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ANGELONE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)}; PAT chg ${patChg.map(r1)}`);
