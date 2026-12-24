// ICICIGI Q2FY27 results update (dated 15-Oct-2026, the trading day after the 14-Oct-2026 board meeting and earnings call).
// Writes data/raw/ICICIGI/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/ICICIGI.json; old estimates are the initiation's (history.json, and the frozen initiation model
// public/frozen/ICICIGI.json for the insurer lines: NEP, ratios, investment income).
// Usage: node src/model.js ICICIGI && node tools/authoring/ICICIGI.update-Q2FY27.js && node src/model.js ICICIGI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ICICIGI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ICICIGI.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ICICIGI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-15';
if (M.meta.asOf !== DATE) throw new Error(`ICICIGI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, OF = O.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 15-Oct-2026 close). The company's results (board meeting and call on 14-Oct-2026) are taken
// as reported on 14-15 Oct by the outlets below; the call transcript was filed with NSE only on 19-Oct, so call remarks
// are the call's own (14-Oct) as reported in same-day coverage. Short phrases only; no full transcript was read.
const SRC = {
  call: { t: 'ICICI Lombard Q2FY27 earnings call, 14-Oct-2026 (webcast; transcript later filed with NSE)', url: 'https://www.icicilombard.com/investor-relations' },
  pr: { t: 'ICICI Lombard Q2FY27 results and press release, 14-Oct-2026, as reported by Sahi (14-Oct-2026 19:48 IST: PAT, analyst estimate)', url: 'https://www.sahi.com/news/icici-lombard-reports-q2-standalone-net-profit-of-946-crore-versus-820-crore-yoy' },
  mosl: { t: 'Motilal Oswal, ICICI Lombard 2QFY27 result update, 15-Oct-2026 (GWP, NEP, ratios vs MOSL estimates, investment income; Neutral, TP ₹1,730)', url: 'https://investmentguruindia.com/newsdetail/neutral-icici-lombard-ltd-for-the-target-rs-1-730-by-motilal-oswal-financial-services-ltd614907' },
  bt: { t: 'Business Today, 15-Oct-2026 14:31 IST (GDPI growth vs industry, CoR ex-CAT, CAT losses, realised gains; Macquarie Outperform, TP ₹1,820)', url: 'https://www.businesstoday.in/markets/stocks/story/icici-lombard-shares-outperform-rating-maintained-after-q2-results-check-stock-reaction-561776-2026-10-15' },
  eq: { t: 'Equentis, 15-Oct-2026 (NEP, motor and retail health net premium growth; Jefferies Buy ₹2,050, HSBC Hold ₹1,820)', url: 'https://www.equentis.com/blog/icici-lombard-q2-results-fy27-key-financial-highlights/' },
  sov: { t: 'Sovrenn call notes, 15-Oct-2026 08:15 IST (guidance from the 14-Oct call)', url: 'https://www.sovrenn.com/knowledge/icici-lombard-concall-q2-fy27-results-27-8-pat-growth-retail-health-outperformance-outlook' },
  scr: { t: 'Screener.in quarterly results (standalone, IGAAP) and daily closing price', url: 'https://www.screener.in/company/ICICIGI/' },
};

// Q2FY27 actual (IGAAP, standalone). Q2FY26 comparatives backed out of the reported growth rates (GWP +9%, GDPI +3.0%,
// NEP +17.7%, investment income +28%), so they are approximate. Q1FY27 from the initiation (Q1 release, 15-Jul-2026).
const act = { gwp: 7700, gdpi: 6790, nep: 6652, claims: 72.7, exp: 20.4 + 13.9, cor: 107.0, inv: 1600, uw: -320, pat: 946, eps: 18.94, roe: 21.7, solv: 2.74 };
const y = { gwp: 7700 / 1.09, gdpi: 6790 / 1.03, nep: 6652 / 1.177, claims: 72.1, exp: 19.1 + 14.0, cor: 105.1, inv: 1600 / 1.28, uw: -180, pat: 820, eps: 16.47, roe: 21.4, solv: null };
const q1 = { gwp: null, gdpi: 8318, nep: null, claims: 76.4, exp: 30.8, cor: 107.2, inv: 1174, uw: null, pat: 403, eps: 8.08, roe: 9.6, solv: 2.71 };
// GAM Q2 estimate = the path stated at initiation (assumptions.json of 30-Sep-2026): GWP and NEP grow at the FY27E rates
// (GWP +11%; NEP +11.7% = FY27E 24,861 / FY26 22,264) on Q2FY26; claims ratio = Q2FY26 72.1% + 0.2 pt (FY27E underlying
// 71.3% vs FY26 71.1%); commission + opex = Q2FY26 33.1% − 0.3 pt (32.0% FY27E vs 32.3% FY26); investment income = Q2FY26
// x FY27E / FY26 investment income (4,995 / 4,824); PAT = FY27E PAT (₹2,610 cr) x Q2FY26's share of FY26 PAT (820 / 2,772).
const est = { gwp: y.gwp * 1.11, nep: y.nep * 24861 / 22264, claims: 72.1 + 0.2, exp: 33.1 - 0.3, inv: y.inv * 4995 / 4824, pat: init.estimates.pat[0] * 820 / 2772 };
est.cor = est.claims + est.exp; est.eps = est.pat / sh;
const um = o => (o.cor == null ? null : 100 - o.cor); // underwriting margin: higher is better, so the page's beat/miss tags read right
const cons = { claims: 72.3, exp: 19.0 + 13.5, cor: 104.8, pat: 770 }; // MOSL pre-results estimates (ratios), Sahi analyst estimate (PAT)
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Gross written premium (₹ cr)', a: act.gwp, e: est.gwp, c: null, y: y.gwp, q: q1.gwp, f: 'n0' },
    { k: 'GDPI (₹ cr)', a: act.gdpi, e: null, c: null, y: y.gdpi, q: q1.gdpi, f: 'n0' },
    { k: 'Net earned premium (₹ cr)', a: act.nep, e: est.nep, c: null, y: y.nep, q: q1.nep, f: 'n0' },
    { k: 'Claims ratio, 100 less (%)', a: 100 - act.claims, e: 100 - est.claims, c: 100 - cons.claims, y: 100 - y.claims, q: 100 - q1.claims, f: 'pct', bp: true, note: '' },
    { k: 'Commission + opex ratio, 100 less (%)', a: 100 - act.exp, e: 100 - est.exp, c: 100 - cons.exp, y: 100 - y.exp, q: 100 - q1.exp, f: 'pct', bp: true },
    { k: 'Underwriting margin, 100 − CoR (%)', a: um(act), e: um(est), c: um(cons), y: um(y), q: um(q1), f: 'pct', bp: true },
    { k: 'Investment income (₹ cr)', a: act.inv, e: est.inv, c: null, y: y.inv, q: q1.inv, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'ROE, annualised (%)', a: act.roe, e: null, c: null, y: y.roe, q: q1.roe, f: 'pct', bp: true },
  ],
  note: `Ratios are shown as 100 less the ratio so that a higher number is better and the beat/miss tags read correctly: claims ratio ${act.claims}% (GAM ${r1(est.claims)}%, MOSL ${cons.claims}%, Q2FY26 ${y.claims}%, Q1 ${q1.claims}%); commission + opex ${r1(act.exp)}% (20.4% + 13.9%; GAM ${r1(est.exp)}%); combined ratio ${act.cor}% (GAM ${r1(est.cor)}%, MOSL ${cons.cor}%, Q2FY26 ${y.cor}%; ex-CAT 105.3%; 1/n basis 104.5% vs 103.9%). GAM est. = the initiation's FY27E path applied to Q2FY26 (GWP +11%, NEP +11.7%, claims +0.2 pt, expenses −0.3 pt, PAT = FY27E x Q2FY26's share of FY26). Q2FY26 premium and investment income backed out of reported growth (approximate). Consensus = MOSL's pre-results estimates (ratios) and the analyst estimate quoted by Sahi (PAT). Underwriting loss ₹320 cr (Q2FY26 ₹180 cr).`,
  src: [SRC.pr, SRC.mosl, SRC.bt, SRC.scr],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "QoQ CC / YoY CC"):
// here the left table carries Q2 GDPI growth by line (YoY, right column) and the right table H1FY27 growth against the industry.
const ops = {
  verticals: [
    ['GDPI, total', pc(act.gdpi, q1.gdpi), 3.0],
    ['GDPI excl. crop and mass health', null, 13.9],
    ['Health, travel and PA', null, 26.8],
    ['  Retail health', null, 64.0],
    ['  Group health', null, 13.9],
    ['Motor', null, 12.0],
    ['Commercial lines (fire: −21.2%)', null, 1.7],
    ['Commercial lines excl. fire', null, 20.0],
  ],
  geos: [
    ['ICICI Lombard GDPI, H1', null, 5.4],
    ['Industry GDPI, H1', null, 8.9],
    ['ICICI Lombard health, H1', null, 26.8],
    ['Industry health, H1', null, 21.0],
    ['ICICI Lombard retail health, H1', null, 66.4],
    ['Industry retail health, H1', null, 32.0],
    ['ICICI Lombard motor, H1', null, 13.0],
    ['Industry motor, H1', null, 13.1],
  ],
  kpis: [
    ['Combined ratio (%)', '107.0', '107.2', 'Q2FY26 105.1%; ex-CAT 105.3% (+150 bp YoY); 1/n basis 104.5%'],
    ['CAT losses (₹ cr)', '118', '63 (fire)', 'Q2FY26 ~₹73 cr; floods lifted the motor OD loss ratio to 72.2%'],
    ['Claims ratio (%)', '72.7', '76.4', 'Q1 had the ₹165 cr motor TP reserve after the Supreme Court ruling'],
    ['Motor loss ratio (%)', '61.7', 'n.a.', 'Q2FY26 65.4%; TP 51.3% (60.6%); H1 65.4%, inside the 65-67% range'],
    ['Health loss ratio (%)', '85.3', 'n.a.', 'Q2FY26 77.3%; group health 97.9% (93.7%); retail indemnity 64.6%'],
    ['Commission / opex ratio (%)', '20.4 / 13.9', 'n.a.', 'Commission +140 bp YoY on the retail mix; opex −10 bp'],
    ['Investment income / realised gains (₹ cr)', '~1,600 / 453', '1,174 / 183', 'Gains helped by the NSE stake dilution (Q2FY26 ₹236 cr)'],
    ['Investment book (₹ cr)', '64,332', '~60,600', 'Sep-2026'],
    ['Solvency ratio (x)', '2.74', '2.71', 'Regulatory minimum 1.50x'],
    ['Retail health market share (%)', '5.0 (Sep)', '4.5', 'Record exit share; H1 4.7% (3.7% a year earlier)'],
    ['Interim dividend (₹/share)', '7.00', 'n.a.', 'H1FY26 ₹6.50'],
  ],
  src: [SRC.mosl, SRC.bt, SRC.eq, SRC.call],
};

// Call remarks: short phrases as reported from the 14-Oct call (no transcript read; see header note).
const quotes = [
  ['Management (on the industry\'s motor combined ratio of 131%)', 'unsustainable and not workable', 'call'],
  ['Management (on the Q2 catastrophe losses)', 'business as usual', 'call'],
  ['Management (on the Supreme Court motor TP provision)', 'No further reserve is anticipated: the 65-67% motor loss-ratio range fully reflects the judgment (paraphrase)', 'sov'],
  ['Management (on IRDAI\'s draft distribution reforms)', 'landmark change', 'call'],
  ['Management (on growth)', 'Expects to keep growing faster than the industry (13.2% excluding crop and mass health) in Q3 and Q4 (paraphrase)', 'sov'],
  ['Management (on expenses of management)', 'Stays within the 30% cap; peers above it will need to come below 25% under the proposed norms (paraphrase)', 'sov'],
  ['Gopal Balachandran, CFO', 'Cautioned against comparing IFRS and IGAAP numbers across insurers (paraphrase)', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = the frozen initiation model; new = this build. Ratios in bp (row label contains "ratio";
// the page shows bp for rows flagged bp). The fifth row must be EPS (the page's side panel reads rows[4]).
const cor = (L, E) => L.map((v, i) => v + E[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net earned premium (₹ cr)', old: OF.nep, neu: F.nep, f: 'n0' },
    { k: 'Combined ratio (%)', old: cor(OF.lossRatio, OF.expenseRatio), neu: cor(F.lossRatio, F.expenseRatio), f: 'pct', bp: true },
    { k: 'Investment income (₹ cr)', old: OF.investmentIncome, neu: F.investmentIncome, f: 'n0' },
    { k: 'PAT (₹ cr)', old: init.estimates.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: init.estimates.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['GWP growth (%)', [11, 12.5, 12.5], AS.gwpGrowth],
    ['Claims ratio (margin, %)', [72.2, 71.3, 70.8], AS.lossRatio],
    ['Commission + opex / NWP (margin, %)', [32, 31.8, 31.6], AS.expenseRatio],
    ['Investment yield (%)', [8.2, 8.3, 8.3], AS.investmentYield],
    ['ROE (%)', OF.roe.map(r1), F.roe.map(r1)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ri = V.blend.methods.find(m => m.key === 'ri');
const ch = i => r1((F.pat[i] / init.estimates.pat[i] - 1) * 100);
const out = {
  symbol: 'ICICIGI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-14', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Float rescues a weak underwriting quarter: CoR 107%, PAT +15% on capital gains. BUY retained, target ₹${n0(V.tp)}`,
  verdict: `PAT ₹${act.pat} cr beat our path (₹${n0(est.pat)} cr) and the street (~₹770 cr) by ~23%, but all of the beat is investment income; underwriting missed (combined ratio ${act.cor}% vs our ${r1(est.cor)}%). We raise FY27E EPS ${ch(0)}% and trim FY28-29E by ${Math.abs(ch(1))}-${Math.abs(ch(2))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above ₹${n0(M.price.last)}: BUY.`,
  takeaways: [
    `Profit was investment-led: investment income ~₹1,600 cr (+28% YoY), with realised gains of ₹453 cr (Q2FY26 ₹236 cr) helped by the NSE stake dilution. PAT ₹${act.pat} cr (+${pc(act.pat, y.pat)}% YoY; H1 ₹${n0(act.pat + q1.pat)} cr, −${Math.abs(pc(act.pat + q1.pat, 747 + 820))}%).`,
    `Underwriting got worse, not better: combined ratio 107.0% (Q2FY26 105.1%; our path ${r1(est.cor)}%), 105.3% before ₹118 cr of CAT losses. Claims 72.7% (group health 97.9%, floods in motor OD) and commission +140 bp on a richer retail mix; underwriting loss ₹320 cr (₹180 cr).`,
    'Mix is moving the right way: GDPI +3.0% headline (crop and mass health dropped) but +13.9% excluding them vs industry 13.2%; retail health +64% to a record 5.0% exit share, motor +12% with a 61.7% loss ratio, fire −21% as the company keeps walking away from price-led business.',
    `What changed: FY27E investment yield to 8.7% (8.2%) and NEP up, against a combined ratio ~0.6 pt higher; FY28-29E claims unchanged but expenses +20 bp. The 28.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that ICICI Lombard is the best-run general insurer at a de-rated multiple, with Q1 partly one-off and profit resting on the float. Q2 fits both halves: the Q1 one-offs did not recur (no further motor TP reserve; motor loss ratio 61.7%), but underwriting did not recover either (CoR 107.0% vs 105.1%), and the float carried the quarter. That is the risk we flagged: each point of combined ratio is ~7% of FY28E profit, and this quarter the yield (2.47% for the quarter, ~9.9% annualised) did the work.',
    `What changed in numbers: (1) investment income. H1 is ₹2,774 cr; at ~8.3% on the larger book for H2, FY27E rises to ₹${n0(F.investmentIncome[0])} cr (yield 8.7%, was 8.2%); we do not carry the gains forward. (2) NEP. Earned premium grew 17.7% against GWP +9% (1/n unwind, lower cession), so FY27E NEP/NWP goes to 96%. (3) Ratios. FY27E claims ratio 72.5% (72.2%) for CAT and group health; commission + opex 32.3% (32.0%), with 20 bp more in FY28-29E as the retail mix carries higher commission. Net: FY27E PAT ₹${n0(F.pat[0])} cr (+${ch(0)}%), FY28E ₹${n0(F.pat[1])} cr (${ch(1)}%).`,
    'What did not change: the method (P/E on Sep-28E EPS, the street\'s method) and the 28.5x multiple, derived at initiation from ICICI Lombard\'s own forward P/E since 2021 and the insurer set\'s de-rating. Nothing in the quarter moves that evidence. Upside catalysts remain a motor TP tariff hike and fire repricing; IRDAI\'s draft distribution reforms (an EOM cap of 25% for peers above 30%) would help a disciplined insurer most.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, sustainable ROE ${AS.valuation.sustainableRoe}%, g ${V.terminalGrowth}%`, Math.round(ri.value)],
    ],
    text: `We keep the method and multiple (28.5x Sep-28E EPS; own forward-P/E median 32.9x since Apr-2021 x the insurer set's −13%) and roll nothing forward: two weeks after initiation only the earnings change. Sep-28E EPS ₹${r1(pe.metric)} (was ₹70.2): target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 15-Oct-2026 close of ₹${n0(M.price.last)}. Post-results street: Motilal Oswal Neutral ₹1,730 (25x FY28E), Macquarie Outperform ₹1,820, HSBC Hold ₹1,820, Emkay Add ₹2,000, Jefferies Buy ₹2,050; our target is inside the range. The stock rose ~8% from ₹1,590 at initiation to ₹1,713 on results day, and closed at ₹${n0(M.price.last)} on 15-Oct.`,
    scen: [['Bear', SC.bear.tp, '25.5x: no TP tariff hike, CoR stuck at 104-105%, health claims inflation'], ['Base', V.tp, '28.5x Sep-28E'], ['Bull', SC.bull.tp, '32.5x: TP tariff hike, fire repricing, CoR ~101-102%']],
  },
  risks: [
    'Underwriting: group health loss ratio near 98% and a combined ratio that rose YoY in both Q1 and Q2; each point of CoR is ~7% of FY28E profit.',
    'Investment income normalises faster: Q2 relied on ₹453 cr of realised gains (NSE stake dilution); half a point of yield is ~8% of FY28E profit.',
    'Court-driven motor TP inflation (the Supreme Court ruling) without a tariff hike; TP pricing flat for three years.',
    'Catastrophe losses (floods, cyclones) and commercial-line price competition in fire.',
    'Regulation: IRDAI distribution and expense-of-management reforms could compress commissions industry-wide but also disrupt channels.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 15-Oct-2026: the 14-Oct-2026 results and earnings call, results-day news and broker notes dated 15-Oct, and the 15-Oct closing price (Screener.in daily series). Figures are IGAAP standalone.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ICICIGI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est CoR ${r1(est.cor)} vs ${act.cor}; est NEP ${Math.round(est.nep)} vs ${act.nep}`);
