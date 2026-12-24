// TMPV (Tata Motors Passenger Vehicles) Q2FY27 results update (dated 16-Nov-2026, the trading day after the
// 13-Nov-2026 results and earnings call). Writes data/raw/TMPV/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/TMPV.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js TMPV && node tools/authoring/TMPV.update-Q2FY27.js && node src/model.js TMPV
// Do NOT run tools/authoring/TMPV.js after this: it has no as-of guard and would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TMPV', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TMPV.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`TMPV model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 16-Nov-2026). The company site and most auto portals refuse automated
// fetches (cars.tatamotors.com, Cartoq, AckoDrive, Finology: HTTP 403), so the press release and presentation
// figures are taken as reported on results day by outlets citing the BSE filing.
const SRC = {
  pr: { t: 'TMPV Q2FY27 results and press release (BSE filing, 13-Nov-2026), as reported by Autocar Pro, 13-Nov-2026', url: 'https://www.autocarpro.in/news/tata-motors-pv-posts-rs-5451-cr-q2-loss-as-restructuring-costs-impairments-mount-135904' },
  iw: { t: 'TMPV Q2FY27 investor presentation (BSE filing), as summarised by InvestyWise, 13-Nov-2026', url: 'https://www.investywise.com/tata-motors-passenger-vehicles-q2-fy27-results-growth-momentum/' },
  jlr: { t: 'JLR Q2FY27 presentation (wholesales, EBIT bridge, FCF, liquidity), as summarised by Multibagg, 13-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/jlr-margin-pressure-q2-fy27-ppt-cmwevvtnd002e2cqxb5ib2ro5' },
  call: { t: 'TMPV/JLR Q2FY27 earnings call, 13-Nov-2026 (summary by CompoundingAI; transcript filed later)', url: 'https://compoundingai.in/market-news/tmpv-q2-fy27-earnings-call' },
  vol: { t: 'Tata Motors PV Q2FY27 sales release (201,723 units), via Autocar Pro, 1-Oct-2026', url: 'https://www.autocarpro.in/news/tata-motors-passenger-vehicles-sales-rise-40-percent-to-201723-units-in-julyseptember-quarter-135008?amp=1' },
  bt: { t: 'Business Today, 16-Nov-2026 09:41 IST (post-results broker ratings and targets)', url: 'https://www.businesstoday.in/markets/stocks/story/tmpv-shares-drop-8-targets-post-q2-loss-jlr-guidance-cut-citi-ubs-say-sell-stock-567553-2026-11-16' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA excludes grant income, which Screener shows in other income) and daily prices', url: 'https://www.screener.in/company/TMPV/consolidated/' },
};

// GAM's implied Q2 estimate (the initiation's path, assumptions.json as of 30-Sep-2026):
//  JLR: GBP6.0bn revenue (Q1 GBP5.97bn; FY27E GBP25.5bn weighted to H2 when the EVs arrive) x INR/GBP 128.4;
//       EBIT 3.0% (Q1 2.8%, FY27E 3.5%) + D&A ~5.3% = EBITDA 8.3%.
//  India PV: 195k wholesales (production ramping to 65-70k a month) x Rs9.84 lakh (Q1 realisation); EBITDA 4.3%
//       incl. PLI (management guided Q2 flat on Q1).  Others: Rs1,200 cr at 13.5%.
//  Screener-basis EBITDA = company EBITDA less a quarter of FY27E grant income (Rs3,700 cr / 4).
//  PBT before exceptional items adds a quarter of FY27E other income (Rs5,150 cr / 4), less Q1 finance cost
//  (Rs835 cr) and depreciation of ~Rs4,950 cr.
const est = { gbp: 6000, jlrEbit: 3.0, pvVol: 195000, pvRev: 195000 * 9.84e5 / 1e7, pvM: 4.3 };
est.jlrRev = est.gbp * 128.42 / 10;
est.rev = est.jlrRev + est.pvRev + 1200;
est.coEbitda = est.jlrRev * 0.083 + est.pvRev * est.pvM / 100 + 1200 * 0.135;
est.scrEbitda = est.coEbitda - 3700 / 4;
est.pbt = est.scrEbitda + 5150 / 4 - 835 - 4950;

// Actuals. Q2FY27: Screener (consolidated) and the press release; company EBITDA = 6.2% margin x revenue.
const act = { rev: 96920, gbp: 5894, jlrEbit: 1.1, pvRev: 20423, pvM: 4.0, pvVol: 201723, coEbitda: 96920 * 0.062, scrEbitda: 4866, pbt: 403, pat: -5531, eps: -15.02 };
const q1 = { rev: 95799, gbp: 5973, jlrEbit: 2.8, pvRev: 17938, pvM: 4.3, pvVol: 182300, coEbitda: 6176 + 764, scrEbitda: 6176, pbt: 1574, pat: 775, eps: 2.10 };
const yq = { rev: 72349, gbp: 4900, jlrEbit: -8.6, pvRev: 20423 / 1.509, pvM: 5.8, pvVol: 201723 / 1.40, coEbitda: 72349 * -0.001, scrEbitda: -1404, pbt: null, pat: null, eps: null };
const pm = (o, k) => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'JLR revenue (£ m)', a: act.gbp, e: est.gbp, c: null, y: yq.gbp, q: q1.gbp, f: 'n0' },
    { k: 'JLR EBIT margin (%)', a: act.jlrEbit, e: est.jlrEbit, c: null, y: yq.jlrEbit, q: q1.jlrEbit, f: 'pct', bp: true },
    { k: 'India PV wholesales (units)', a: act.pvVol, e: est.pvVol, c: null, y: yq.pvVol, q: q1.pvVol, f: 'n0' },
    { k: 'India PV revenue (₹ cr)', a: act.pvRev, e: est.pvRev, c: null, y: yq.pvRev, q: q1.pvRev, f: 'n0' },
    { k: 'India PV EBITDA margin (%)', a: act.pvM, e: est.pvM, c: null, y: yq.pvM, q: q1.pvM, f: 'pct', bp: true },
    { k: 'EBITDA, company basis (₹ cr)', a: act.coEbitda, e: est.coEbitda, c: null, y: null, q: q1.coEbitda, f: 'n0' },
    { k: 'EBITDA margin, company (%)', a: pm(act, 'coEbitda'), e: pm(est, 'coEbitda'), c: null, y: pm(yq, 'coEbitda'), q: pm(q1, 'coEbitda'), f: 'pct', bp: true },
    { k: 'EBITDA ex grants, Screener (₹ cr)', a: act.scrEbitda, e: est.scrEbitda, c: null, y: null, q: q1.scrEbitda, f: 'n0' },
    { k: 'PBT before exceptionals (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Reported PAT to owners (₹ cr)', a: act.pat, e: null, c: null, y: null, q: null, f: 'n0' },
    { k: 'Reported EPS (₹)', a: act.eps, e: null, c: null, y: null, q: null, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: JLR £6.0bn at ₹128.4/£ with 3.0% EBIT (8.3% EBITDA); India PV 195k units x ₹9.84 lakh at 4.3% EBITDA incl. PLI; Others ₹1,200 cr; Screener-basis EBITDA less a quarter of FY27E grants (₹925 cr); PBT adds a quarter of FY27E other income less Q1 finance cost and ~₹4,950 cr depreciation. Reported PAT includes ₹6,738 cr of exceptional items (employee separation ₹3,776 cr, impairment ₹2,856 cr, restructuring ₹161 cr, less a ₹55 cr credit) and an ₹884 cr tax credit; we forecast before exceptionals, so no PAT estimate is shown. Q2FY26 EBITDA was ₹(72) cr company basis and ₹(1,404) cr ex grants (YoY n.m.); Q1FY27 PAT to owners ₹775 cr, EPS ₹2.10. Q2FY26 profit included the ₹82,616 cr demerger gain and the JLR cyber shutdown (n.m.). No pre-results consensus was collected.`,
  src: [SRC.pr, SRC.iw, SRC.jlr, SRC.scr],
};

const ops = {
  // Shared page labels these tables "Industry vertical" and "Geography" with "QoQ CC / YoY CC" columns (TCS):
  // here they are the business lines (reported growth, %) and JLR wholesales by region (QoQ, % ; YoY not disclosed).
  verticals: [['JLR revenue (£)', r1((5894 / 5973 - 1) * 100), 20.3], ['JLR wholesales', r1((82.5 / 79.3 - 1) * 100), r1((82.5 / 66.2 - 1) * 100)], ['JLR retail', null, -7.5],
    ['India PV wholesales', r1((201723 / 182300 - 1) * 100), 40.0], ['India EV volumes', null, 90.0], ['India PV revenue', r1((20423 / 17938 - 1) * 100), 50.9], ['Consolidated revenue', r1((96920 / 95799 - 1) * 100), 34.0]],
  geos: [['JLR: North America', r1((27.1 / 27.2 - 1) * 100), null], ['JLR: UK', r1((21.0 / 16.3 - 1) * 100), null], ['JLR: Europe', r1((13.2 / 12.5 - 1) * 100), null],
    ['JLR: Overseas', r1((11.3 / 9.5 - 1) * 100), null], ['JLR: China', r1((6.1 / 8.7 - 1) * 100), null], ['JLR: Middle East & N. Africa', r1((3.7 / 5.1 - 1) * 100), null]],
  kpis: [
    ['JLR wholesales (000 units)', '82.5', '79.3', 'Range Rover 45.1k, Defender 30.0k, Discovery 6.7k, Jaguar 0.8k'],
    ['JLR EBITDA / EBIT margin (%)', '6.6 / 1.1', '8.1 / 2.8', 'Volume and mix, VME 8.2% (7.6%), FX hedges; warranty credit helped'],
    ['JLR free cash flow (£ m)', '(540)', '(998)', 'H1 £(1,538) m incl. £724 m working capital; FY27 guide c.£(1,250) m'],
    ['JLR liquidity (£ bn)', '6.0', '', 'Cash £1.8bn plus undrawn facilities; new £1bn term loan (29-Sep-2026)'],
    ['India EV volumes / EV mix', '47,150 / 23%', '19% mix', 'EV production 16k -> ~20k a month; 25%+ mix targeted in FY28'],
    ['India PV EBIT margin (%)', '(0.3)', '', 'PBT before exceptionals at breakeven; PLI accrual ~₹550 cr'],
    ['India PV free cash flow (₹ cr)', '825', '', 'Domestic business remains net cash'],
    ['Consolidated FCF (₹ cr)', '(6,300)', '', ''],
    ['Consolidated net debt (₹ cr)', '50,800', '', 'Management: ~₹47,000 cr at Mar-27'],
  ],
  src: [SRC.jlr, SRC.iw, SRC.vol, SRC.call],
};

const quotes = [
  ['PB Balaji, CEO, JLR', 'JLR delivered positive operating profits in the second quarter and first half of the financial year', 'pr'],
  ['Shailesh Chandra, MD & CEO, Tata Motors PV', 'Q2 FY27 was another quarter of strong execution for Tata Motors PV', 'iw'],
  ['Shailesh Chandra, MD & CEO, Tata Motors PV', 'While steep commodity cost pressures remained a headwind, we responded through calibrated pricing and focused cost actions.', 'pr'],
  ['Dhiman Gupta, CFO, Tata Motors PV', '... adverse mix and persistent commodity pressures weighed on margins.', 'pr'],
  ['JLR management, on VME (variable marketing spend)', 'a little bit more to come in the balance of the year', 'call'],
  ['PB Balaji, on whether China\'s decline is cyclical or structural', 'which the company is still reading', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA ex grants (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT before exceptionals (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['JLR revenue (£ bn)', [25.5, 27.3, 28.8], [25.0, 26.6, 28.1]],
    ['JLR EBITDA margin (%)', [8.8, 11.0, 11.8], [7.8, 10.5, 11.5]],
    ['India PV realisation growth (%)', [6, 3, 3], [9, 3, 3]],
    ['India PV EBITDA margin (%)', [5.8, 7.0, 6.0], [4.8, 6.5, 5.8]],
  ],
};

const S = V.sotp, ps = n => S.parts.find(p => p.name.startsWith(n));
const ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const nd = ps('Less: net debt'), drain = ps('Less: FY27 cash');
const pctTp = (V.tp / prev.tp - 1) * 100;
const out = {
  symbol: 'TMPV', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'JLR misses and cuts guidance again; India grows but does not earn. Target cut 18%, BUY on a lower price',
  verdict: `A clear miss: JLR EBIT 1.1% against our 3.0%, India PV margin 4.0% and PBT before exceptionals ₹${n0(act.pbt)} cr against our ~₹${n0(Math.round(est.pbt / 100) * 100)} cr. We cut FY27-29E EPS by ${Math.round(-(ne[0] / oe[0] - 1) * 100)}% / ${Math.round(-(ne[1] / oe[1] - 1) * 100)}% / ${Math.round(-(ne[2] / oe[2] - 1) * 100)}%, deduct ₹15K cr of cash burn the model missed, and lower the target ${Math.round(-pctTp)}% to ₹${n0(V.tp)}. After an 8.7% fall to ₹${n0(M.price.last)}, upside is ${Math.round(V.upside)}%: BUY, at the low end of the band.`,
  takeaways: [
    `JLR: revenue £5.89bn (+20% YoY off the cyber-hit base, −1% QoQ) against our £6.0bn; EBIT margin 1.1% (Q1 2.8%, our 3.0%) on adverse mix, China wholesales −30% QoQ and VME up to 8.2%. FY27 EBIT guidance cut from c.4% to 2-3% and FCF from breakeven to c.−£1.25bn.`,
    `India PV: volumes 201,723 (+40% YoY; EVs +90%, 23% of mix) and record revenue ₹20,423 cr, but EBITDA 4.0% incl. PLI (Q1 4.3%, our 4.3%) and EBIT (0.3)%: commodities stay high into Q3 and price rises have recovered only ~40% of the cost.`,
    `Group: revenue ₹96,920 cr in line (−0.5% vs our path) but company EBITDA ₹${n0(act.coEbitda)} cr (6.2%) was ${Math.round(-(act.coEbitda / est.coEbitda - 1) * 100)}% below us; ₹6,738 cr of exceptionals (JLR redundancies for ~4,000 roles, impairments) left a reported loss of ₹5,531 cr. Net debt ₹50,800 cr, guided to ~₹47,000 cr by March.`,
    `What changed: JLR EBITDA margin −100 bp in FY27E and −50 bp in FY28E, India PV −100 bp / −50 bp; FY27E EPS ₹${r1(ne[0])} (was ₹${r1(oe[0])}). Multiples unchanged (JLR 2x, India 12x Sep-28E EV/EBITDA). The street's post-results targets run from ₹235 (Citi) to ₹380 (Investec); ours (₹${n0(V.tp)}) sits inside.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case rested on JLR getting back to a 4-6% EBIT margin as the new EVs arrive, and India compounding volumes with margins edging up. Q2 dented both legs. JLR slid from 2.8% to 1.1% EBIT and cut its FY27 guidance for the second year running; China (wholesales −30% QoQ, "still reading" whether it is structural) is now the swing factor, and the three luxury EVs only deliver from early 2027. India grew 40% but margins went the wrong way.',
    'Estimates: JLR FY27E revenue £25.0bn (was £25.5bn) at 7.8% EBITDA (~2.5% EBIT, mid-guidance; H1 2.0%), FY28E £26.6bn at 10.5% (management: double-digit EBITDA in FY28, helped by ~£400m a year of redundancy savings), FY29E 11.5%. India PV: volumes kept at +20% for FY27E, realisation raised to +9% (EV mix and Sierra; H1 ~₹10.0 lakh a unit), EBITDA margin cut to 4.8% / 6.5% / 5.8%. FY27E capex trimmed ₹3,000 cr as JLR cuts investment to ~£3.4bn. Forecasts are before exceptionals.',
    `Cash is the new problem. H1 consolidated FCF was about −₹19K cr; our engine holds working capital at −21.5% of sales and so would have released ~₹14K cr in FY27 as revenue grows. Rather than change that structural ratio, we deduct ₹15K cr in the SOTP, which brings our FY27-end net debt in line with management's ~₹47K cr guide. That line alone costs ₹${Math.round(-drain.perShare)} a share.`,
  ],
  valuation: {
    rows: [
      ['JLR', `${ps('Jaguar').mult}x Sep-28E EBITDA ₹${n0(ps('Jaguar').metric)} cr`, Math.round(ps('Jaguar').perShare)],
      ['India PV', `${ps('Tata Passenger').mult}x Sep-28E EBITDA ₹${n0(ps('Tata Passenger').metric)} cr`, Math.round(ps('Tata Passenger').perShare)],
      ['Tata Technologies', '53.35% at ₹664.6 (16-Nov close)', Math.round(ps('Tata Technologies').perShare)],
      ['Less: minorities', 'TPEML investors, CCPS, other NCI at book', Math.round(ps('Less: minority').perShare)],
      ['Less: net debt Sep-27E', 'Model path, Screener basis', Math.round(nd.perShare)],
      ['Less: FY27 cash drain', 'Gap to the ~₹47K cr Mar-27 guide', Math.round(drain.perShare)],
      ['SOTP target (primary)', 'Rounded to ₹5', V.tp],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E consolidated; before the drain line`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, g ${V.terminalGrowth}%; before the drain line`, Math.round(dcf.value)],
    ],
    text: `Method and multiples are unchanged: the quarter cut earnings and cash, not the evidence behind JLR's 2x (TMPV's own implied JLR multiple, de-rated) or India's 12x (Maruti's forward history, de-rated). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): ₹${Math.round(-drain.perShare)} from the cash line, ~₹3 from marking Tata Technologies to ₹664.6 (₹707.5 at initiation) and the rest (~₹${Math.round(prev.tp - V.tp - Math.round(-drain.perShare) - 3)}) from lower JLR and India EBITDA, net of model net debt. ${Math.round(V.upside)}% above the 16-Nov-2026 close of ₹${M.price.last.toFixed(2)} (₹287.40 on 13-Nov). Both cross-checks exclude the ₹15K cr drain (about ₹41 a share).`,
    scen: [['Bear', SC.bear.tp, 'JLR EBIT stays ~1-2% (China, VME, EV launches slip), India margin 4%: 1.5x JLR, 11x India'], ['Base', V.tp, 'JLR 2x, India 12x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, 'JLR back to ~6% EBIT in FY28 on the EVs and £400m savings; India 8% margin: 13x India']],
  },
  risks: [
    'JLR: China keeps falling (wholesales −30% QoQ), VME rises further, or the three luxury EVs slip past early 2027 or cannibalise Range Rover.',
    'Cash: JLR FCF worse than c.−£1.25bn, more restructuring cash, or net debt above ~₹47K cr at March; JLR liquidity is £6.0bn.',
    'India PV: commodity inflation outlasts Q3; EV competition (Mahindra, MG, Maruti) caps pricing; PLI ends after FY28.',
    'US tariffs and GBP/INR: each 1% move in the pound is ~0.8% of group revenue.',
    'Upside risk to bears: the stock trades near the street median target (₹273) after the fall; a JLR beat or China stabilising would re-rate it quickly.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results, press release and presentations (BSE), the 13-Nov earnings call, results-day and 16-Nov morning news, and the 16-Nov closing price (Screener.in daily series). Estimates and target are before exceptional items. The company site and several portals refuse automated access; figures are as reported by the outlets cited.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TMPV Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} coEBITDA ${Math.round(est.coEbitda)} scrEBITDA ${Math.round(est.scrEbitda)} PBT ${Math.round(est.pbt)} vs act ${act.pbt}`);
