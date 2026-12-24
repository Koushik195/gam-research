// AFFLE Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results, filed 19:00 IST).
// Writes data/raw/AFFLE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/AFFLE.json; old estimates are the initiation's, from history.json.
// Usage: node src/model.js AFFLE && node tools/authoring/AFFLE.update-Q2FY27.js && node src/model.js AFFLE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AFFLE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AFFLE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`AFFLE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public on or before 2-Nov-2026). No separate Q2FY27 results call is listed; results commentary is from the
// press release (30-Oct) and shareholders' letter (31-Oct). The Perion deal: Affle's release (1-Nov-2026, 18:47 IST),
// Perion's 6-K filings (2-Nov-2026) and Affle's investors' day on the deal (2-Nov-2026; no exchange-filed transcript
// seen, so its figures are quoted from a third-party transcript and labelled as management claims).
const SRC = {
  pr: { t: 'Affle Q2 & H1 FY2027 earnings press release, 30-Oct-2026', url: 'https://affle.com/hubfs/affle-investor-relation/financial-details/fy2027/q2/Earnings-Press-Release-Q2-H1-FY2027.pdf' },
  ppt: { t: 'Affle Q2 & H1 FY2027 earnings presentation, filed with BSE/NSE 30-Oct-2026 19:00 IST', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/38ee3c60-0033-4d7e-a170-dadc12c34e39.pdf' },
  sl: { t: 'Affle shareholders\' letter Q2 & H1 FY2027, 31-Oct-2026', url: 'https://affle.com/hubfs/affle-investor-relation/financial-details/fy2027/q2/shareholders-letter.pdf' },
  rel: { t: 'Affle release "Affle to acquire Perion", PR Newswire, Gurugram, 1-Nov-2026 18:47 IST (funding, net-debt, Perion cash, go-shop)', url: 'https://www.prnewswire.com/il/news-releases/affle-to-acquire-perion-to-scale-its-cpcu-business-across-developed-markets-302925764.html' },
  perion: { t: 'Agreement and Plan of Merger, Affle 3IL Ltd / Perion Network Ltd, dated 1-Nov-2026 (Perion Form 6-K, SEC, 2-Nov-2026)', url: 'https://www.sec.gov/Archives/edgar/data/1338940/000117891326004939/exhibit_99-1.htm' },
  perionPr: { t: 'Perion press release on the Affle offer, Form 6-K, SEC, 2-Nov-2026 (premium, guidance withdrawn)', url: 'https://www.sec.gov/Archives/edgar/data/1338940/000117891326004966/exhibit_99-1.htm' },
  iday: { t: 'Affle investors\' day on the Perion acquisition, 2-Nov-2026 (third-party transcript, Multibagg concall monitor; management claims, not filed)', url: 'https://www.multibagg.ai/deep-dive/concall-monitor/affle-3-i-ltd-MBEQU5624/q2-fy27' },
  nse: { t: 'NSE filings, 16/19-Oct-2026: 12,77,155 shares allotted to Affle Holdings on conversion of warrants', url: 'https://nsearchives.nseindia.com/corporate/AFFLE_19102026125518_Allotment_intimation_warrants_conversion_sigend.pdf' },
  scr: { t: 'Screener.in quarterly results and daily price series (consolidated; operating profit = company EBITDA)', url: 'https://www.screener.in/company/AFFLE/consolidated/' },
};

// Q2FY27 actual vs the quarterly path implied by the initiation (assumptions._revenueWhy / _marginWhy):
// revenue = Q1FY27 Rs747.2 cr x 1.04 (FY26 Q2 seasonality, +4% QoQ); conversions = Q2FY26 109.0 m x 1.16; CPCU = Q2FY26
// Rs58.0 x 1.034; EBITDA margin 22.6% (FY27E); D&A = FY27E Rs148 cr / 4; other income = FY27E Rs95.4 cr / 4;
// finance cost Rs0.75 cr; tax 19%. EPS on the model share count (14.08 cr).
const est = { rev: 747.2 * 1.04, conv: 109.0 * 1.16, cpcu: 58.0 * 1.034 };
est.ebitda = est.rev * 0.226; est.pat = (est.ebitda - 148 / 4 + 95.42 / 4 - 0.75) * 0.81; est.eps = est.pat / sh;
const act = { rev: 783.6, ebitda: 181.4, dep: 41.2, oi: 20.0, pat: 129.8, eps: 9.21, conv: 128.93, cpcu: 60.6, inv: 489.6 };
const q1 = { rev: 747.2, ebitda: 167.6, dep: 34.2, oi: 25.0, pat: 128.4, eps: 9.12, conv: 123.9, cpcu: 60.2, inv: 472.2 };
const q2fy26 = { rev: 646.7, ebitda: 146.1, dep: 31.9, oi: 22.3, pat: 110.5, eps: 7.86, conv: 109.0, cpcu: 58.0, inv: 396.1 };
const mg = o => o.ebitda / o.rev * 100, gm = o => (1 - o.inv / o.rev) * 100;
// Reported EBITDA margins on the presentation's ₹ mn figures: Q2FY26 1,461 / 6,467 = 22.59%; the company states Q2FY27 at
// +56 bp YoY (23.2%) and +72 bp QoQ (Q1 22.4%). ₹ cr-rounded figures would show Q2 at 23.1%, so the row uses these.
const mY = 1461 / 6467 * 100, mA = mY + 0.56, mQ = mA - 0.72;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Conversions (m)', a: act.conv, e: est.conv, c: null, y: q2fy26.conv, q: q1.conv, f: 'n1' },
    { k: 'Average CPCU (₹)', a: act.cpcu, e: est.cpcu, c: null, y: q2fy26.cpcu, q: q1.cpcu, f: 'n1' },
    { k: 'Gross margin (%)', a: gm(act), e: 37.0, c: null, y: gm(q2fy26), q: gm(q1), f: 'pct', bp: true, note: 'Revenue less inventory and data costs' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mA, e: mg(est), c: null, y: mY, q: mQ, f: 'pct', bp: true },
    { k: 'D&A (₹ cr)', lowerBetter: true, a: act.dep, e: 148 / 4, c: null, y: q2fy26.dep, q: q1.dep, f: 'n1' },
    { k: 'Other income (₹ cr)', a: act.oi, e: 95.42 / 4, c: null, y: q2fy26.oi, q: q1.oi, f: 'n1' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: Q1 revenue +4% QoQ (FY26 seasonality), conversions +16% and CPCU +3.4% YoY, EBITDA margin 22.6%, a quarter of FY27E D&A (₹148 cr) and other income (₹95 cr), tax 19% = PAT ₹${n0(est.pat)} cr; gross margin ~37% (initiation). Consensus: none published before the results (a pre-results preview says no verified estimate was available). Gross margin = revenue less inventory and data costs (presentation).`,
  src: [SRC.pr, SRC.ppt, SRC.scr],
};

// Affle does not report verticals; the first table carries the CPCU drivers and cost lines (QoQ / YoY, reported ₹).
// Geography: Q1 split derived from H1 and Q2 shares (73.0/27.0 H1; 73.7/26.3 Q2), so QoQ is +/-0.6 pp.
const pct = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'Revenue drivers and cost lines', geosHead: 'Markets (share of Q2 revenue)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Conversions', pct(128.93, 123.9), pct(128.93, 109.0)],
    ['Average CPCU rate', pct(60.6, 60.2), pct(60.6, 58.0)],
    ['CPCU revenue', pct(781.9, 1527.4 - 781.9), pct(781.9, 631.9)],
    ['Inventory and data costs', 3.7, 23.6],
    ['Employee costs', 1.0, 4.9],
    ['Other expenses', 11.0, 11.8],
  ],
  geos: [
    ['India & Emerging Markets (73.7%)', pct(577.5, 1117.5 - 577.5), 20.8],
    ['Developed Markets (26.3%)', pct(206.1, 413.3 - 206.1), 22.3],
    ['India, adjusted', null, 18.1],
    ['Total', 4.9, 21.2],
  ],
  kpis: [
    ['Conversions (m)', '128.9', '123.9', '+18.2% YoY; ~1,000 conversions a minute; record quarter'],
    ['Average CPCU (₹)', '60.6', '60.2', 'Higher-LTV conversions, richer verticals and Developed Markets'],
    ['CPCU share of revenue (%)', '99.8', '99.8', 'CPCU revenue ₹781.9 cr, +23.7% YoY'],
    ['Gross margin (%)', r1(gm(act)).toFixed(1), r1(gm(q1)).toFixed(1), `Q2FY26 ${r1(gm(q2fy26)).toFixed(1)}%: AI optimisation, cloud scale`],
    ['EBITDA margin (%)', '23.2', '22.4', '+56 bp YoY, +72 bp QoQ; H1 22.8%'],
    ['Shares in issue (cr)', '14.09', '14.08', '14.22 on 2-Nov: 12,77,155 warrant shares allotted to the promoter on 16/19-Oct (₹142 cr received); 60.9 lakh warrants left'],
    ['OCF / PAT (%)', '75.6', '~54', 'H1 64.9%; aim ~80% for FY27'],
    ['Cash and liquid investments (₹ cr, Sep-26)', '2,117', '–', 'Borrowings ₹2.2 cr; before Perion (net outlay ~US$190 m)'],
    ['Direct customers, share of revenue (%)', '75 (H1)', '74 (FY26)', ''],
  ],
  src: [SRC.ppt, SRC.sl, SRC.pr, SRC.nse],
};

const quotes = [
  ['Anuj Khanna Sohum, Chairperson, MD & CEO', 'We achieved our 15th consecutive quarter of sequential topline growth, while registering our highest-ever quarterly revenue run-rate, EBITDA, PAT and consumer conversions.', 'pr'],
  ['Shareholders\' letter', 'This improvement was largely driven by favourable movement in inventory and data costs, supported by better AI-powered optimisation and the scalability of our cloud platform.', 'sl'],
  ['Shareholders\' letter', 'These benefits were partially offset by an 11.0% sequential increase in other expenses, largely on account of higher business promotion activities.', 'sl'],
  ['Shareholders\' letter', 'Within India, adjusted revenue growth stood at approximately 18.1%. This was partly influenced by a stronger comparative base, as Diwali fell in early October last year.', 'sl'],
  ['Shareholders\' letter', 'Other income was impacted by foreign exchange volatility, which also influenced the overall profit after tax performance.', 'sl'],
  ['Shareholders\' letter', 'We maintain our 20%+ medium-term growth guidance.', 'sl'],
  ['Anuj Khanna Sohum, Chairperson, MD & CEO (investors\' day)', 'We would be net debt free as a company, so financially we can absolutely afford this transaction.', 'iday'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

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
    ['Conversions growth (%)', [16, 15, 14], [17, 15.5, 14]],
    ['CPCU rate growth (%)', [3.4, 2.6, 2.6], [3.0, 2.6, 2.6]],
    ['D&A (₹ cr)', [148, 167, 188], F.dep],
    ['Other income (₹ cr)', [95, 115, 136], F.otherIncome],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, chgTp = (V.tp / prev.tp - 1) * 100;
// 30-Oct close (Screener) and shares in issue on 2-Nov (14.0914 cr + 12,77,155 warrant shares, NSE 16/19-Oct-2026).
const PX30 = 1341.8, SH_NOV = 14.0914 + 0.1277155, mvAdd = (M.price.last - PX30) * SH_NOV;
const out = {
  symbol: 'AFFLE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'EBITDA beat, PAT in line; the US$420 m Perion deal is the new story. Estimates nudged up, HOLD retained',
  verdict: `In line on revenue, ahead on EBITDA (+${r1((act.ebitda / est.ebitda - 1) * 100)}% vs our path), in line on PAT as FX hit other income and D&A stepped up. FY28-29E EPS up ~1%, target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after a 12% jump on the Perion deal the stock offers ${Math.round(up)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+21.2% YoY, +4.9% QoQ), 0.8% above our path: conversions 128.9 m (+18.2% YoY vs our +16%) at CPCU ₹60.6 (+4.5%). Developed Markets +22.3% YoY (flat QoQ), India & EM +20.8% (India +18.1% adjusted for the Diwali shift).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 23.2% (+56 bp YoY, +72 bp QoQ) vs our 22.6%. Gross margin rose to ${r1(gm(act))}% from Q1's ${r1(gm(q1))}% but is still below Q2FY26's ${r1(gm(q2fy26))}%; the YoY gain came from employee costs (+4.9% YoY). PAT ₹${n0(act.pat)} cr (+17.4%) was ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% ${act.pat < est.pat ? 'below' : 'above'} our path: other income fell to ₹20 cr on FX and D&A jumped to ₹41 cr.`,
    `Perion: on 1-Nov-2026 Affle agreed to buy Nasdaq-listed Perion Network for US$11.70 a share in cash (~US$420 m equity, a 34.5% premium; close early 2027), funded by committed bank loans and cash. Perion holds ~US$228 m of cash and no debt, so the net outlay is ~US$190 m (~₹1,800 cr) and Affle says it stays net-debt-free. Not in our numbers until it closes.`,
    `What changed: we raise FY27-29E EBITDA margin by 20-40 bp and FY27-28E revenue by ~0.5-1%, offset by higher D&A and lower FY27E other income: EPS ${[0, 1, 2].map(i => { const c = (ne[i] / oe[i] - 1) * 100; return Math.abs(c) < 0.05 ? 'unchanged' : (c > 0 ? '+' : '−') + Math.abs(c).toFixed(1) + '%'; }).join(' / ')} (FY27-29E). The 32.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter eases, but does not settle, the initiation's main worry: gross margin. Inventory and data costs grew slower than revenue for once (+3.7% QoQ vs +4.9%; the company credits AI optimisation), lifting gross margin to ${r1(gm(act))}% from Q1's ${r1(gm(q1))}%, but it is still ~${Math.round((gm(q2fy26) - gm(act)) * 100)} bp below a year ago and below FY26's 38.0%. Against a year ago the margin gain is operating leverage on people, not cheaper inventory. One quarter is not a trend, so we lift FY27E EBITDA margin only to 23.0% (H1 22.8%) and FY28-29E to 23.3% / 23.5%, the bottom half of management's 23-25%, with no gross-margin recovery assumed.`,
    'Growth is holding at ~21% despite the RMG ban and fintech regulation; Developed Markets grew faster than the group YoY (+22.3%) but were flat QoQ, so the mix shift is not yet steady. We move FY27E revenue growth to 20.5% (conversions +17%, CPCU +3%) and FY28E to 18.5%; FY29E stays at 17%, below the "20%+" guidance, because growth slowed from 28.5% (FY24) to 19.5% (FY26) and the base keeps getting larger.',
    'Below EBITDA the quarter was weaker than it looks: D&A stepped up 20% QoQ as capitalised technology went into use (we now model ₹158 cr in FY27E vs ₹148 cr) and other income fell on FX. The net effect is almost nil for FY27E EPS.',
    `Perion is the bigger change and we do not model it yet. Affle pays ~₹4,000 cr (~US$420 m at ~₹95/US$) for a business whose legacy revenue has shrunk sharply and which withdrew its own guidance on signing; net of Perion's cash the outlay is ~₹1,800 cr. At the investors' day management claimed ~US$40 m of synergy-adjusted EBITDA (CY26) and 30% EPS accretion by the end of the first year. We give that no credit until Perion's Q3 numbers (16-Nov) and the deal accounting are public. The market did: the 2-Nov jump added ~₹${n0(Math.round(mvAdd / 10) * 10)} cr to Affle's value, more than the net outlay. A 40-day go-shop leaves room for a rival bid.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (32.5x Sep-28E EPS: Affle's own forward-P/E median since Apr-2021 times the IT peers' de-rating, set at initiation) and roll nothing forward: one month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${chgTp >= 0 ? '+' : ''}${r1(chgTp)}%), ${Math.round(up)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}. The stock had fallen to ₹${n0(PX30)} on 30-Oct (from ₹1,511 at initiation) and rose ${r1((M.price.last / PX30 - 1) * 100)}% on 2-Nov, the first session after the results and the Perion deal. Perion is excluded from earnings and net cash until it closes; on management's own claims it is upside to our numbers, on its record it is a turnaround risk.`,
    scen: [['Bear', SC.bear.tp, '27.5x: platform/privacy changes squeeze ad-tech, growth 12-14%, EBITDA ~21-22%'], ['Base', V.tp, '32.5x Sep-28E'], ['Bull', SC.bull.tp, '35.5x: conversions +18-20%, gross margin recovers, EBITDA ~25%']],
  },
  risks: [
    'Perion: a cross-border turnaround of a shrinking business (moving ~75% to CPCU in year one, per management), acquisition amortisation, and a rival bid during the 40-day go-shop.',
    'Google/Meta, app-store and privacy changes, and AI-driven ad buying, squeeze independent ad-tech.',
    'More verticals regulated after real-money gaming (fintech is already a headwind).',
    'Gross margin: the Q2 recovery in inventory and data costs reverses.',
    'Rupee moves (FX hit other income this quarter); cash conversion (H1 OCF/PAT 64.9%).',
  ],
  estimates,
  keyFinNote: 'EPS on 14.08 cr shares (FY26 weighted), as at initiation: the 12.8 lakh warrant shares issued in Oct-2026 and the 60.9 lakh warrants left are not counted (full conversion, net of the cash received, would cut the target ~1%); Perion is not in the estimates.',
  asOfNote: 'Written with information public on or before 2-Nov-2026: the 30-Oct-2026 results, press release and earnings presentation, the 31-Oct shareholders\' letter, the October warrant-conversion filings, Affle\'s 1-Nov release on Perion, Perion\'s 2-Nov SEC filings, Affle\'s 2-Nov investors\' day on the deal (third-party transcript) and the 2-Nov closing price (Screener.in). No separate Q2FY27 results call is listed, and no pre-results consensus was published.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AFFLE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${r1(est.pat)} vs act ${act.pat}; est EBITDA ${r1(est.ebitda)}; est rev ${r1(est.rev)}`);
