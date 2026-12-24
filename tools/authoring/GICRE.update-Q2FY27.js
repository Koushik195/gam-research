// GICRE (GIC Re) Q2FY27 results update, dated 9-Nov-2026: the trading day after the 6-Nov-2026 earnings call (results approved
// by the board on 30-Oct-2026; investor deck filed 5-Nov-2026). Writes data/raw/GICRE/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/GICRE.json; old estimates from the frozen
// initiation model (public/frozen/GICRE.json) and history.json. Standalone, Indian GAAP, Rs crore.
// Usage: node src/model.js GICRE && node tools/authoring/GICRE.update-Q2FY27.js && node src/model.js GICRE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GICRE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GICRE.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'GICRE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`GICRE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 9-Nov-2026).
const SRC = {
  call: { t: 'GIC Re Q2FY27 earnings call, 6-Nov-2026 11:00 IST (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=855fe13f-b9cd-4680-bcde-b97fd986bcd9.pdf' },
  deck: { t: 'GIC Re investor presentation (October 2026), filed with BSE 5-Nov-2026: standalone H1FY27 annexure p.29, net worth p.20, investments p.16', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9d88c66d-a30b-4e50-9611-0feee456214c.pdf' },
  q1deck: { t: 'GIC Re Q1FY27 investor presentation (August 2026), standalone annexure (Q1 figures; Q2 = H1 less Q1)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=81cde83d-b472-414d-a985-d3078c520ed8.pdf' },
  res: { t: 'Board meeting outcome and standalone results for the quarter ended 30-Sep-2026 (board meeting 30-Oct-2026), as reported by Investywise', url: 'https://www.investywise.com/general-insurance-corporation-of-india-board-meeting-outcome-financial-results/' },
  angel: { t: 'Business Today, 1-Sep-2026: Angel One initiates at BUY, target Rs441 (7.8x FY28E EPS)', url: 'https://www.businesstoday.in/markets/stocks/story/gic-re-shares-why-angel-one-sees-25-upside-on-this-psu-reinsurer-552583-2026-09-01' },
  scr: { t: 'Screener.in daily price series (9-Nov-2026 close Rs334.65)', url: 'https://www.screener.in/company/GICRE/' },
};

// Q2FY27 actual = H1FY27 (Q2 deck annexure) less Q1FY27 (Q1 deck annexure); call figures where given (GWP, investment income,
// ICR, combined ratio, PBT, PAT). Q2FY26 from the call (GWP, investment income, ICR, CR, PBT, PAT).
const h1 = { gwp: 24704, nwp: 23226, nep: 21641, clm: 18652, com: 4689, eom: 236, inv: 7504, pbt: 5592, pat: 4378 };
const q1 = { gwp: 13475, nwp: 12664, nep: 11081, clm: 9424, com: 2387, eom: 125, inv: 3266, pbt: 2490, pat: 1922, icr: 85.04, cr: 104.88 };
const act = { gwp: 11228, nwp: h1.nwp - q1.nwp, nep: h1.nep - q1.nep, clm: h1.clm - q1.clm, com: h1.com - q1.com, eom: h1.eom - q1.eom, inv: 4238, pbt: 3102, pat: 2456, icr: 87.39, cr: 110.23 };
act.eps = act.pat / sh; q1.eps = q1.pat / sh; act.uw = -1709 - -724; q1.uw = -724; // deck: H1 -1,709 less Q1 -724 (includes exchange gains)
const yq = { gwp: 9602, inv: 3792, pbt: 3473, pat: 2867, icr: 81.5, cr: 109.15 }; yq.eps = yq.pat / sh;
// GAM Q2 estimate: the initiation's FY27E less Q1FY27 actual, times Q2's share of Q2-Q4 in FY26 (standalone): GWP 30.4%
// (9,602 / 31,619), investment income 38.8% (3,792 / 9,776), PBT 40.6% (3,473 / 8,550), PAT 43.2% (2,867 / 6,640).
// Ratios: initiation FY27E plus FY26's Q2-vs-year gap (ICR 81.5 vs 85.4; combined 109.15 vs 106.0).
const est = { gwp: (OF.gwp[0] - q1.gwp) * 9602 / 31619, inv: (OF.investmentIncome[0] - q1.inv) * 3792 / 9776, pbt: (OF.pbt[0] - q1.pbt) * 3473 / 8550, pat: (OF.pat[0] - q1.pat) * 2867 / 6640 };
est.eps = est.pat / sh; est.icr = OF.lossRatio[0] + (81.5 - 85.4); est.cr = OF.combinedRatio[0] - 0.5 + (109.15 - 106.0); // initiation CR 105.5% (engine rounds to 106)
const nseGain = 1082, coreInv = act.inv - nseGain, corePbt = act.pbt - nseGain;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Gross written premium (₹ cr)', a: act.gwp, e: est.gwp, c: null, y: yq.gwp, q: q1.gwp, f: 'n0' },
    { k: 'Net earned premium (₹ cr)', a: act.nep, e: null, c: null, y: null, q: q1.nep, f: 'n0' },
    { k: 'Incurred claims ratio (%)', a: act.icr, e: null, c: null, y: yq.icr, q: q1.icr, f: 'pct', bp: true },
    { k: 'Combined ratio (%)', a: act.cr, e: null, c: null, y: yq.cr, q: q1.cr, f: 'pct', bp: true },
    { k: 'Underwriting margin, 100 − CR (%)', a: 100 - act.cr, e: 100 - est.cr, c: null, y: 100 - yq.cr, q: 100 - q1.cr, f: 'pct', bp: true },
    { k: 'Underwriting result (₹ cr)', a: act.uw, e: null, c: null, y: null, q: q1.uw, f: 'n0' },
    { k: 'Investment income (₹ cr)', a: act.inv, e: est.inv, c: null, y: yq.inv, q: q1.inv, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PBT ex NSE OFS gain (₹ cr)', a: corePbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Standalone. GAM est. = the initiation's FY27E less Q1FY27 actual, times Q2's share of Q2-Q4 in FY26 (GWP 30.4%, investment income 38.8%, PBT 40.6%, PAT 43.2%); ratios = FY27E plus FY26's Q2 seasonality (claims ratio 81.1%, combined ratio 108.7%, i.e. underwriting margin −8.7%); the margin row carries the tag so that a miss means a worse combined ratio. YoY/QoQ for ratios in bp (higher = worse). Q2 = H1 less Q1 for NEP and underwriting result. Investment income includes a ₹${n0(nseGain)} cr gain on the NSE offer for sale (call). No consensus poll found.`,
  src: [SRC.deck, SRC.q1deck, SRC.call, SRC.res],
};

const ops = {
  verticals: [
    ['Total GWP (₹11,228 cr)', r1((act.gwp / q1.gwp - 1) * 100), r1((act.gwp / yq.gwp - 1) * 100)],
    ['Domestic GWP, Q2', null, 21],
    ['International GWP, Q2', null, 6],
    ['Domestic GWP, H1 (₹19,794 cr; 80%)', null, 15.9],
    ['International GWP, H1 (₹4,909 cr; 20%)', null, 0],
    ['Total GWP, H1 (₹24,704 cr)', null, r1((24704 / 21990 - 1) * 100)],
  ],
  geos: [
    ['Investment income', r1((act.inv / q1.inv - 1) * 100), r1((act.inv / yq.inv - 1) * 100)],
    ['Investment income ex NSE gain', r1((coreInv / q1.inv - 1) * 100), r1((coreInv / yq.inv - 1) * 100)],
    ['PBT', r1((act.pbt / q1.pbt - 1) * 100), r1((act.pbt / yq.pbt - 1) * 100)],
    ['PAT', r1((act.pat / q1.pat - 1) * 100), r1((act.pat / yq.pat - 1) * 100)],
    ['Net worth incl. FVC (₹93,139 cr)', r1((93139 / 90790 - 1) * 100), r1((93139 / 88709 - 1) * 100)],
    ['Net worth excl. FVC (₹53,402 cr)', r1((53402 / 53125 - 1) * 100), r1((53402 / 46669 - 1) * 100)],
  ],
  kpis: [
    ['Combined ratio (%)', '110.2', '104.9', 'H1 107.4% (H1FY26 107.4%); adjusted for policyholders\' investment income 85.9% (83.7%)'],
    ['Incurred claims ratio (%)', '87.4', '85.0', 'Includes ₹440-500 cr for the Gujarat floods; crop IBNR for drought'],
    ['Net commission / NWP (%)', r1(act.com / act.nwp * 100).toFixed(1), r1(q1.com / q1.nwp * 100).toFixed(1), 'Health and life quota shares carry higher commission'],
    ['Retention, NWP / GWP (%)', r1(act.nwp / act.gwp * 100).toFixed(1), r1(q1.nwp / q1.gwp * 100).toFixed(1), 'FY26 92.2%'],
    ['International combined ratio, H1 (%)', '108.2', '119.9', 'Previous = H1FY26; Q1FY27 loss ratio 66%, H1 80%'],
    ['Solvency ratio (x)', '4.18', '4.21', 'Previous = Mar-26; Sep-25 3.85x'],
    ['IBNR reserves (₹ cr)', '~5,100', '~4,000', 'Analyst figure on the call (a year ago); management did not dispute it'],
    ['Investment book, market value (₹ cr)', '1,62,019', '–', 'Equity 37.5%, fixed income 55.0% at market (deck p.16)'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Hitesh Joshi, CMD', 'Combined ratio of 105 is achievable, we would like to believe that it is achievable, but then we have still two full quarters to run, and also the Q3, which remains exposed to catastrophe activity globally.', 'call'],
  ['Hitesh Joshi, CMD', 'We have provided INR450 crores-INR500 crores for Gujarat floods. It is not that the market losses are totally ignored. At the same time, market losses are not fully factored in.', 'call'],
  ['Sanjay Mokashi, CUO', 'These are contracts which we have already written. The same, they will get booked in Q3, Q4, and you will see the same kind of growth.', 'call'],
  ['Sanjay Mokashi, CUO', 'There is abundant capital in the foreign market ... The competitive pressures are expected to remain for another year.', 'call'],
  ['Sanjay Mokashi, CUO', 'Insurance companies have realized that there has been a slide in domestic property premiums, which is not sustainable ... the rates are holding up from September onward till date.', 'call'],
  ['Hitesh Joshi, CMD', 'There is overall more reserve strengthening than reserve releases for the previous period. Despite that, the result is fairly stable.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (frozen model; PAT/EPS also in history.json), new = this build.
const cr = A => A.lossRatio.map((l, i) => l + A.expenseRatio[i]);
const OA = FZ.forecast.assumptions || {}, NA = M.forecast.assumptions || {};
const oldCr = OA.lossRatio ? cr(OA) : OF.combinedRatio, newCr = NA.lossRatio ? cr(NA) : F.combinedRatio;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Gross written premium (₹ cr)', old: OF.gwp, neu: F.gwp, f: 'n0' },
    { k: 'Net earned premium (₹ cr)', old: OF.nep, neu: F.nep, f: 'n0' },
    { k: 'Combined ratio (%)', old: oldCr, neu: newCr, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: OF.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['GWP growth (%)', OF.gwpGrowth, F.gwpGrowth],
    ['Investment income (₹ 000 cr)', OF.investmentIncome.map(v => v / 1000), F.investmentIncome.map(v => v / 1000)],
    ['Book value incl. FVC per share (₹)', OF.bvps, F.bvps],
    ['ROE on book incl. FVC (%)', OF.roe, F.roe],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), ri = V.blend.methods.find(m => m.key === 'ri'), pe = V.blend.methods.find(m => m.key === 'pe');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((F.pat[i] / OF.pat[i] - 1) * 100);
const out = {
  symbol: 'GICRE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `An NSE gain papers over a 110% combined ratio; premium growth is the bright spot. Target ₹${n0(V.tp)}, SELL retained`,
  verdict: `Headline PAT ₹${n0(act.pat)} cr was 4% below our path and fell 14% YoY; without the ₹${n0(nseGain)} cr NSE gain PBT was a third lower. We raise FY27E EPS ${ch(0)}% (premium, NSE gain) but cut FY28-29E by ${Math.abs(ch(1))}-${Math.abs(ch(2))}% (higher combined ratio). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on a larger book; at ₹${n0(M.price.last)} that is ${Math.abs(Math.round(up))}% downside: SELL.`,
  takeaways: [
    `Underwriting worse than we expected: combined ratio ${act.cr}% (our ~108.7%, Q2FY26 ${yq.cr}%), claims ratio ${act.icr}% with ₹440-500 cr for the Gujarat floods, crop IBNR for drought, health reserve strengthening and run-off reserves in foreign motor/cargo. Underwriting loss ~₹${n0(-act.uw)} cr in the quarter; H1 combined 107.4%, flat YoY.`,
    `Profit held up only through investments: investment income ₹${n0(act.inv)} cr (+${r1((act.inv / yq.inv - 1) * 100)}% YoY) includes ₹${n0(nseGain)} cr realised on the NSE offer for sale. Ex that gain, investment income fell ${Math.abs(r1((coreInv / yq.inv - 1) * 100))}% YoY and PBT (₹${n0(corePbt)} cr) was ${Math.abs(r1((corePbt / yq.pbt - 1) * 100))}% lower.`,
    `Premium beat: GWP ₹${n0(act.gwp)} cr (+${r1((act.gwp / yq.gwp - 1) * 100)}% YoY, ~11% above our path); domestic +21% on big-ticket health quota shares and Life Re, foreign +6% after a flat H1. Retention 94%, so the growth is on our book, at a higher commission ratio (21.8% of NWP).`,
    `Book is the offset: net worth including FVC ₹93,139 cr at Sep-26 (Mar-26 ₹84,030 cr), helped by marking the remaining NSE stake to market. With the multiple unchanged at 0.45x, the higher book lifts our target 4% even as FY28-29E earnings come down.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation thesis that GIC Re earns its profit on the investment book, not in underwriting: H1 underwriting loss ₹1,709 cr (H1FY26 ₹1,235 cr), and the combined ratio has not improved YoY despite a benign global cat season. Management\'s own reading is "more reserve strengthening than reserve releases"; the CMD would only "like to believe" that 105% is achievable for FY27, with Q3 exposed to the eastern-India cyclones (GIC Re takes ~25-30% of industry losses) and some Gujarat flood losses still to arrive.',
    'We lift the combined ratio by 1.1-1.3 points to 106.8% / 106.0% / 105.4% (FY27-29E): loss ratio 86 / 85.3 / 84.8% and expense ratio 20.8 / 20.7 / 20.6% (health and life quota shares carry higher commission). Growth is better than we had: FY27E GWP +9% (was 6%) on contracts already written; FY28-29E unchanged at 8% as foreign growth hinges on the 1-Jan renewals in a soft, well-capitalised market and new reinsurers enter India.',
    `Investment yield for FY27E goes to 8.1% (was 7.6%) for the one-off NSE gain; FY28-29E are unchanged. Net, FY27E PAT rises 3% and FY28-29E fall ~2%. Book rises more: we now carry the Sep-26 fair value change accounts (₹39,736 cr, was June's ₹37,665 cr), which lifts Sep-28E book per share to ₹${n0(pb.metric)} (was ₹${n0(FZ.forecast.dcf.blend.methods.find(m => m.key === 'pb').metric)}).`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book incl. FVC ₹${n0(pb.metric)}/share`, Math.round(pb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke ?? 11.9)}%, sustainable ROE 10%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `We keep the method and multiple: 0.45x one-year-forward book including unrealised gains (own median since Apr-2021 adjusted for the insurance set's de-rating), with residual income and P/E as cross-checks. The quarter changes earnings and book, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 9-Nov-2026 close of ₹${n0(M.price.last)}. The stock had fallen 3.6% to ₹310.85 on results day (30-Oct) and recovered to ₹342.30 by 6-Nov.`,
    scen: [['Bear', SC.bear.tp, '0.30x book: heavy Q3 cat losses, softer pricing, obligatory cession cut; combined ratio 2 points worse'], ['Base', V.tp, '0.45x Sep-28E book incl. FVC'], ['Bull', SC.bull.tp, '0.55x: domestic fire rates firm, foreign book stays profitable; combined ratio 1.5 points better']],
  },
  risks: [
    'Upside: domestic fire pricing firms (rates "holding up from September"), the 1-Jan renewals go well after the A.M. Best rating, and equity markets lift the FVCA and realised gains further.',
    'Upside: an NSE-style monetisation of other unlisted holdings, or a re-rating towards brokers\' 0.8x book.',
    'Downside: Q3 catastrophe losses (eastern-India cyclones, Gujarat flood lag) and further reserve strengthening in health, crop and foreign run-off.',
    'Downside: competition from new domestic reinsurers and abundant global capacity; a cut in the 4% obligatory cession.',
    'Ind AS transition: discounting of reserves and mark-to-market will change reported profit and the combined ratio.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the standalone results approved on 30-Oct-2026, the investor presentation filed on 5-Nov-2026, the 6-Nov-2026 earnings call, and the 9-Nov closing price (Screener.in daily series). No broker note dated after the results was found; Angel One\'s BUY/₹441 (1-Sep-2026) predates them.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GICRE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est GWP ${Math.round(est.gwp)} PAT ${Math.round(est.pat)} PBT ${Math.round(est.pbt)} vs act ${act.gwp}/${act.pat}/${act.pbt}; uw ${act.uw}; cr old ${oldCr} new ${newCr}`);
