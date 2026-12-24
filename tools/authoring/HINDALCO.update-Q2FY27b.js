// Hindalco Q2FY27 update, part 2: headline, view, valuation, risks; writes updates/Q2FY27.json.
// Run via node tools/authoring/HINDALCO.update-Q2FY27.js (this file reads its exports).
const fs = require('fs');
const path = require('path');
const { SRC, est, act, results, ops, quotes, estimates, M, V, SC, F, prev, DATE, r1, n0, RD } = require('./HINDALCO.update-Q2FY27.js');
const S = V.sotp, part = re => S.parts.find(p => re.test(p.name));
const pc = (a, b) => r1((a / b - 1) * 100);
const ch = i => pc(F.pat[i], prev && estimates.rows[3].old[i]);
const ps = p => Math.round(p.perShare);

const out = {
  symbol: 'HINDALCO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A record quarter on copper one-offs and export premiums; H2 resets lower. Estimates broadly unchanged, SELL retained',
  verdict: `A beat (EBITDA +${pc(act.ebitda, est.ebitda)}% vs our path, +6% vs PL), but the drivers do not carry into H2: ₹350-400 cr of copper one-offs, export premiums already fading, costs up another ~5%. FY27E EPS ${String(ch(0)).replace("-", "−")}%, FY28E ${String(ch(1)).replace("-", "−")}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} our target implies ${Math.abs(Math.round(V.upside))}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+39% YoY, +8% QoQ), Screener EBITDA ₹${n0(act.ebitda)} cr (+43% YoY, −8% QoQ) and reported PAT ₹${n0(act.pat)} cr (+59% YoY, a record) all beat our path (revenue +${pc(act.rev, est.rev)}%, PAT +${pc(act.pat, est.pat)}%). PAT includes a ₹284 cr exceptional gain and a 28.9% tax rate.`,
    'The beat is India: copper EBITDA ₹1,673 cr against our ~₹900 cr (₹350-400 cr not repeatable; acid at ₹14-15K/t), upstream US$2,125/t against our US$2,000 (export premiums and value-added products offset a 10% LME fall and +5% cost), downstream US$289/t (our US$250).',
    'Novelis was in line: 919 kt at US$553/t (US$508 m) incl. US$39 m of Oswego insurance and a ~US$20 m Yeongju strike hit; ex-insurance ~US$510/t. Bay Minette rolled its first cold coil; commercial shipments from Q1FY28.',
    'What changed: copper and downstream run-rates are structurally higher (we raise FY28E copper to US$880/t from US$680), but FY28E upstream falls to US$1,750/t as management quotes a US$2,600-2,800 LME consensus for next year, and we correct the EBITDA bridge for other income. Net: FY27E EPS flat, FY28E −3.4%, FY29E −1.8%.',
  ],
  results, ops, quotes,
  view: [
    'Q2 confirms what the initiation called the peak: India EBITDA ₹9,011 cr (+66% YoY) was earned at LME US$3,227 with export premiums that management already says "may not be" sustainable, and copper is riding sulphuric acid and by-products that it now calls a ₹1,200-1,300 cr run-rate rather than ₹1,673 cr. Q3 starts with LME at US$3,071, MJP down >US$100 and costs up ~5% again: we model upstream at ~US$1,800/t in H2 against US$2,125 in Q2.',
    'Where we were too low: copper (FY27E segment EBITDA ₹4,990 cr from ₹3,320 cr; FY28E US$880/t from US$680) and downstream (Aditya FRP "should cross $300"/t). Novelis is unchanged in dollars (FY27E US$549/t on 3,725 kt; FY28E US$560/t with Bay Minette at start-up margins). The rupee is weaker: we move INR/USD to 95.3-95.5 (Q2 segment rate 95.6).',
    'Where we were too high: FY28E upstream (US$1,750/t from US$1,800 at LME ~US$2,950; captive Chakla/Bandha coal only from mid-2027) and the EBITDA bridge. Company EBITDA includes other income that Screener\'s operating profit (our EBITDA basis) excludes; the initiation\'s unallocated line of nil/₹600/₹700 cr counted it twice. Q2 shows the gap at ₹1,055 cr; we now carry ₹1,700/2,400/2,500 cr, which lowers Screener-basis EBITDA by ~₹1.7-1.8K cr a year in FY28-29E and the SOTP by ~₹29/share. Depreciation rises ~₹130 cr a quarter (pot relining capitalised; EBITDA gains the same).',
  ],
  valuation: {
    rows: [
      ['Novelis', `${part(/Novelis/).mult}x Sep-28E adj. EBITDA ₹${n0(part(/Novelis/).metric)} cr`, ps(part(/Novelis/))],
      ['India: upstream, downstream, copper', `${part(/Upstream/).mult}x Sep-28E EBITDA ₹${n0(part(/Upstream/).metric + part(/Downstream/).metric + part(/Copper/).metric)} cr`, ps(part(/Upstream/)) + ps(part(/Downstream/)) + ps(part(/Copper/))],
      ['Less: unallocated / other-income bridge', `${part(/eliminations/).mult}x Sep-28E ₹${n0(-part(/eliminations/).metric)} cr`, ps(part(/eliminations/))],
      ['Listed stakes less 20%, net debt Sep-27E', `Stakes at 30-Sep-2026 marks; net debt ₹${n0(-part(/net debt/).metric)} cr`, ps(part(/Listed/)) + ps(part(/net debt/))],
      ['SOTP target (primary)', 'Sum of the parts, rounded to ₹5', V.tp],
      ['EV/EBITDA (cross-check)', `${V.blend.methods.find(m => m.key === 'ev').mult}x Sep-28E consolidated EBITDA`, Math.round(V.blend.methods.find(m => m.key === 'ev').value)],
    ],
    text: `We keep the method and the multiples (Novelis 5.5x, India 3.5x Sep-28E EV/EBITDA, derived at initiation from Hindalco's and NALCO's own forward multiples and the non-ferrous de-rating); six weeks on, nothing rolls forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): higher copper and downstream value (+₹18/share) and a weaker rupee offset the bridge correction (−₹29) and lower FY28E upstream. At the 9-Nov-2026 close of ₹${n0(M.price.last)} (₹958.40 on results day, 6-Nov) our target implies ${Math.abs(Math.round(V.upside))}% downside. The street is far more constructive: PL raised its target to ₹1,141 (7x India / 6.5x Novelis on Mar-28E at LME US$3,050). Our gap is the multiple, not the quarter: we value India at a NALCO-anchored 3.5x a peak-cycle EBITDA.`,
    scen: [['Bear', SC.bear.tp, 'LME to US$2,600 (management\'s LME Week low end), Novelis stuck near US$500/t: 3x India, 4.5x Novelis'], ['Base', V.tp, 'SOTP, 5.5x Novelis / 3.5x India Sep-28E'], ['Bull', SC.bull.tp, 'LME holds ~US$3,300, Novelis US$600+/t a year early: 4x India, 6x Novelis']],
  },
  risks: [
    'Upside: LME stays above US$3,000 if Middle East smelters restart slowly or Indonesian supply slips (management: deficit ~0.8 mt in CY26).',
    'Upside: copper by-products (sulphuric acid at ₹14-15K/t) and precious metals hold, keeping copper above ₹1,200 cr a quarter.',
    'Upside: Novelis tariffs fade faster and Bay Minette ramps above start-up margins; a faster path to US$600+/t.',
    'Upside: the multiple. The street pays 6.5-7.5x; PL\'s 7x India / 6.5x Novelis on our Sep-28E EBITDA would add ~₹550/share.',
    'Balance sheet: H1 capex ₹20,719 cr; Novelis net debt/EBITDA ~4x at FY27 exit; India capex "substantially higher" in FY28.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 5-Nov Novelis and 6-Nov-2026 Hindalco results, media release and presentation, the 6-Nov earnings call (transcript filed 12-Nov; quotes as spoken on the call), the 7-Nov PL result note, and the 9-Nov NSE close (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HINDALCO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
