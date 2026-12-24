// Happy Forgings Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results; investor presentation
// filed 17:02 IST on 5-Nov, earnings call on the morning of Friday 6-Nov). Writes data/raw/HAPPYFORGE/research/updates/Q2FY27.json,
// read by public/update.html. New estimates/target come from data/models/HAPPYFORGE.json; old estimates from history.json
// (initiation). Usage: node src/model.js HAPPYFORGE && node tools/authoring/HAPPYFORGE.update-Q2FY27.js && node src/model.js HAPPYFORGE
// Does NOT touch initiation.json (tools/authoring/HAPPYFORGE.js is guarded once the as-of moves).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HAPPYFORGE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HAPPYFORGE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const A1 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`HAPPYFORGE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 6-Nov-2026 close).
const SRC = {
  ppt: { t: 'Happy Forgings Q2 & H1FY27 investor presentation, filed with NSE/BSE 5-Nov-2026 17:02 IST (P&L, volume, realisation, mix, capacity, balance sheet, cash flow)', url: 'https://www.bseindia.com/stock-share-price/happy-forgings-ltd/happyforge/544057/corp-announcements/' },
  call: { t: 'Happy Forgings Q2FY27 earnings call, 6-Nov-2026 (morning; audio on the exchanges the same day; transcript later filed with NSE/BSE)', url: 'https://nsearchives.nseindia.com/corporate/9876964720_13112026122617_TranscriptEarningscall13112026.pdf' },
  news: { t: 'Sahi.com, 5-Nov-2026 23:58 IST (consolidated PAT ₹97.5 cr vs ₹73.44 cr)', url: 'https://www.sahi.com/news/happy-forgings-reports-q2-net-profit-of-97-5-crore-versus-73-44-crore-yoy' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/HAPPYFORGE/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E (revenue ₹1,878 cr, EBITDA ₹582 cr, PAT ₹369 cr) less Q1FY27 actual
// (₹449.4 / 140.9 / 91.5 cr) leaves 9M revenue growth of 19.8% on 9MFY26 (₹377.2 + 391 + 424 cr). Q2 est = Q2FY26 revenue x that growth;
// EBITDA at the 9M margin implied (30.9%); PAT = the 9M PAT left, pro rata to revenue; EPS on the model's 9.45 cr shares.
// Margins to two decimals so the YoY/QoQ bp changes match the deck (gross +52 / +15 bp, EBITDA (11) / (76) bp); EBITDA = revenue x margin
// (growth +32.2% YoY, +8.7% QoQ, as reported).
const q2fy26 = { rev: 377.2, vol: 15028, real: 251, gm: 60.30, ebitda: 115.8, m: 30.69, pat: 73.44, eps: 7.78 };
const q1 = { rev: 449.4, vol: 17793, real: 253, gm: 60.67, ebitda: 140.8, m: 31.34, pat: 91.5, eps: 9.68 };
const act = { rev: 500.6, vol: 18754, real: 267, gm: 60.82, ebitda: 153.1, m: 30.58, pat: 97.5, eps: 10.32 };
const o = init.estimates, g9 = (o.sales[0] - q1.rev) / (q2fy26.rev + 391 + 424);
const est = { rev: q2fy26.rev * g9, m: (o.ebitda[0] - q1.ebitda) / (o.sales[0] - q1.rev) * 100 };
est.ebitda = est.rev * est.m / 100; est.pat = (o.pat[0] - q1.pat) * est.rev / (o.sales[0] - q1.rev); est.eps = est.pat / sh;
const vr = k => r1((act[k] / est[k] - 1) * 100);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Finished-goods volume (tonnes)', a: act.vol, e: null, c: null, y: q2fy26.vol, q: q1.vol, f: 'n0' },
    { k: 'Realisation (₹/kg)', a: act.real, e: null, c: null, y: q2fy26.real, q: q1.real, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.m, e: est.m, c: null, y: q2fy26.m, q: q1.m, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, diluted (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation: FY27E less Q1 actual leaves 9M revenue growth of ${r1((g9 - 1) * 100)}% at a ${r1(est.m)}% EBITDA margin; Q2 est. = Q2FY26 revenue x ${g9.toFixed(3)}, PAT pro rata. The deck rounds to ₹1 cr: revenue, EBITDA, margins (two decimals, so the bp changes match the deck's) and Q1 PAT are derived from its reported growth rates, margins and EPS; Q2 PAT from the filing (results-day news). No pre-results consensus was found on public sources by the update date.`,
  src: [SRC.ppt, SRC.news, SRC.scr],
};

const ops = {
  verticalsHead: 'End market (% of revenue)', geosHead: 'Geography and product (% of revenue)', cols: ['H1FY27', 'H1FY26'],
  verticals: [['Commercial vehicles (high-teen growth)', 33, 37], ['Farm equipment (20%+)', 30, 34], ['Industrials (50%+)', 16, 13], ['Off-highway (50%+)', 12, 10], ['Passenger vehicles (almost 2x)', 9, 5]],
  geos: [['Domestic (+30% in H1)', 72, 73], ['Deemed and indirect exports', 12, 11], ['Direct exports', 16, 16], ['Forged and machined', 90, 88], ['Forged only', 10, 12]],
  kpis: [
    ['Finished-goods volume (tonnes)', '18,754', '17,793', '+24.8% YoY; H1 36,547 t (+24.0%), above the high-teen volume guidance'],
    ['Realisation / EBITDA per kg (₹)', '267 / 82', '253 / 79', 'Q2FY26: ₹251 / ₹77; steel pass-through, conversion-cost price increases and mix'],
    ['Capacity, forging / machining (tonnes a year)', '1,58,000 / 82,000', '1,52,000 / 75,200', 'A press added in Q1, a hammer in Q2; +59,000 t / +34,000 t planned by FY29'],
    ['Utilisation, forging / machining (%)', '60 / 77 (H1)', '59 / 78', 'Machining "already peaked out at 80%", close to 90% expected by Q4 (MD)'],
    ['Borrowings incl. leases / liquid assets (₹ cr)', '543 / 347', '330 / 431 (Mar-26)', 'Net debt to equity 0.08x; H1 operating cash flow ₹124 cr vs capex ~₹378 cr'],
    ['Data-centre engine orders, heavy line (₹ cr a year)', '300', '–', 'Signed to 2033, revenue from Q3-Q4FY28; ~₹500 cr more targeted by Mar-27, ~₹1,000 cr in talks'],
    ['New capex approved (₹ cr)', '~500', '–', 'FY28-29, 70% machining; up to ₹300 cr of bank debt; heavy line ₹650 cr (₹300 cr spent)'],
    ['Domestic tractor share (%)', '~46', '42 (FY26)','A large OEM\'s program ramping up over the last 2-3 months; November-December demand "looked little weak"'],
    ['Working capital (₹ cr)', '647', '568 (Mar-26)', 'Receivables ₹488 cr (₹395 cr) on growth; ₹35 cr of advances to steel suppliers'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Ashish Garg, Managing Director', 'Full-year profitability margin metrics may remain at levels roughly similar to FY2026.', 'call'],
  ['Ashish Garg, Managing Director', 'As most of the sales are on DAP basis, a large part of this sales in this quarter has gone into sale in transit, which will start recognizing from third quarter.', 'call'],
  ['Ashish Garg, Managing Director', 'So, our selling costs in the case of exports have nearly doubled in the last quarter.', 'call'],
  ['Ashish Garg, Managing Director', 'We have already secured orders of roughly Rs.300 crores, which is for the large data center application, for which customer has already invested, and there is a clear visibility up to 2033.', 'call'],
  ['Ashish Garg, Managing Director', 'On the domestic farm equipment sector, we have gained a substantial market share this year, from 42% to almost 46%.', 'call'],
  ['Pankaj Kumar Goyal, CFO', 'We propose there is a Rs.300 crores of the debt, which we will be raising from the banks against this Rs.500 crores expansion.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json, assumptions in versions/), new = this build. EPS on the model share count.
const oe = o.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const G0 = A0.build.growth, G1 = A1.build.growth, ni = (a, i) => Math.round(a.otherIncome[i] - a.interest[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: o.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: o.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: A0.ebitdaMargin, neu: F.ebitdaMargin, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: o.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', A0.revenueGrowth.map(r1), F.salesGrowth.map(r1)],
    ['CV growth (%)', G0.cv, G1.cv],
    ['Industrials growth (%)', G0.industrial, G1.industrial],
    ['Off-highway growth (%)', G0.offHighway, G1.offHighway],
    ['PV growth (%)', G0.pv, G1.pv],
    ['Capex (₹ cr)', A0.capex, F.capex.map(Math.round)],
    ['Other income less interest (₹ cr)', [0, 1, 2].map(i => ni(A0, i)), [0, 1, 2].map(i => ni(A1, i))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const px = M.price.last, upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const sepEps = pe.metric, pxPe = r1(px / sepEps), ch = (a, b) => r1((a / b - 1) * 100);
const out = {
  symbol: 'HAPPYFORGE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth speeds up to 33% and a second ₹500 cr capex round follows; margin holds at 30.6%. EPS up ~5%, SELL retained',
  verdict: `A clear beat: revenue ${vr('rev')}% and PAT ${vr('pat')}% above our path; margin ${Math.abs(Math.round((act.m - est.m) * 100))} bp short. We raise FY27-29E revenue by ${ch(F.sales[0], o.sales[0])}-${ch(F.sales[2], o.sales[2])}% but EPS by only ${ch(ne[2], oe[2])}-${ch(ne[0], oe[0])}%, as the bigger capex plan lifts depreciation and interest and draws down treasury income. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(px)} (${pxPe}x Sep-28E EPS) the target implies ${Math.abs(Math.round(upside))}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+32.7% YoY, +11.4% QoQ), ${vr('rev')}% above our path (₹${n0(est.rev)} cr): finished-goods volume +24.8% to 18,754 t and realisation up from ₹251 to ₹267/kg (steel pass-through, conversion-cost price increases, mix). H1 revenue ₹950 cr (+29.9%): domestic +30%, exports +36%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+32.2% YoY), margin 30.6%: flat YoY, 76 bp lower QoQ and ${Math.abs(Math.round((act.m - est.m) * 100))} bp below our path as export selling costs (ocean freight) nearly doubled; gross margin (60.8%) and EBITDA per kg (₹82 vs ₹79 in Q1) still rose. PAT ₹${act.pat} cr (+32.8%), ${vr('pat')}% above our path; EPS ₹${act.eps}.`,
    'The mix keeps moving away from trucks and tractors: in H1, industrials (16% of revenue) and off-highway (12%) grew more than 50%, PV (9%) almost doubled, CV (33%) grew in the high teens and farm (30%) above 20%. The heavy line has ₹300 cr a year of signed data-centre engine orders to 2033 (revenue from Q3-Q4FY28), and ~₹500 cr more is targeted by Mar-27.',
    `What changed: a second capex round (~₹500 cr over FY28-29, 70% machining, up to ₹300 cr of bank debt) on top of the ₹650 cr heavy line, and FY27 margin guidance of "roughly similar to FY2026". The stock fell 10% on 6-Nov but still trades at ${pxPe}x our Sep-28E EPS against the 26.5x we pay: SELL retained.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter strengthens the growth half of our initiation case and weakens the capital half. Growth: volumes +25%, forging utilisation 60% in H1 (57-59% in FY24-26) and machining 77%, which management expects near 90% by Q4. Capital: H1 capex was ~₹378 cr against operating cash flow of ₹124 cr (working capital +₹79 cr on the balance sheet, receivables up ₹93 cr); borrowings and leases rose to ₹543 cr (₹330 cr at Mar-26) and cash and liquid investments fell to ₹347 cr (₹431 cr). With the new programme we now model FY27-29E capex of ₹${n0(F.capex.reduce((s, x) => s + x, 0))} cr, 1.6x the ₹936 cr of FY24-26.`,
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was +${r1(A0.revenueGrowth[0])}%): CV +${G1.cv[0]}% (was +${G0.cv[0]}%), industrials +${G1.industrial[0]}% (+${G0.industrial[0]}%), off-highway +${G1.offHighway[0]}% (+${G0.offHighway[0]}%) and PV +${G1.pv[0]}% (+${G0.pv[0]}%) as the North American PV line (₹80-100 cr a year, shipped in Q2 and billed on delivery) starts counting from Q3; farm stays at +${G1.farm[0]}% after the share gain, given softer November-December tractor demand. That needs H2 growth of ~${r1((F.sales[0] - 950) / (1546 - 731) * 100 - 100)}%, a touch below H1's 29.9%. FY28E industrials +${G1.industrial[1]}% (was +${G0.industrial[1]}%) for the data-centre orders; other FY28-29E rates are unchanged, so revenue rises ${ch(F.sales[1], o.sales[1])}% / ${ch(F.sales[2], o.sales[2])}% on the higher base.`,
    `Margins and below: FY27E EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was ${(o.ebitda[0] / o.sales[0] * 100).toFixed(1)}%), H2 about level with Q2's 30.6%, in line with the "roughly similar to FY2026" guidance (FY26 30.4%, H1 30.9%); FY28-29E stay at 32.0% / 32.5% with the captive solar plant (~₹30 cr a year, ~1.5 pp, from Q1FY28). Below EBITDA the capex shows: depreciation ₹${F.dep.map(n0).join(' / ')} cr (was ~112 / 139 / 159), interest ₹${F.interest.join(' / ')} cr (was ${A0.interest.join(' / ')}) and other income ₹${F.otherIncome.join(' / ')} cr (was ${A0.otherIncome.join(' / ')}), so EPS rises ${ch(ne[2], oe[2])}-${ch(ne[0], oe[0])}% against ${ch(F.sales[0], o.sales[0])}-${ch(F.sales[2], o.sales[2])}% for revenue.`,
    `Why still SELL: the business is executing well; the price is the problem. At ₹${n0(px)} the stock trades on ${pxPe}x our Sep-28E EPS of ₹${r1(sepEps)}, against the 26.5x derived at initiation. Our bull case (₹${n0(SC.bull.tp)}, 30.5x and a faster heavy-line ramp) is only ${Math.round((SC.bull.tp / px - 1) * 100)}% above the price. Returns are the other test: ROE was 17.1% in H1 and we model ~17% for FY27-29E, as ~₹850 cr of further spend on the heavy line and the new programme comes before its revenue.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 26.5x P/E on Sep-28E EPS, from Happy Forgings' own forward-P/E median since 1-Jul-2024 and the auto-component peers' move over the same window. The quarter changes earnings, not the evidence behind the multiple: growth is faster, but so is capital spending. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, +${ch(V.tp, prev.tp)}%), ${Math.abs(Math.round(upside))}% below the 6-Nov-2026 close of ₹${n0(px)}. The stock fell 10% on 6-Nov from ₹1,882.70 on 5-Nov (Screener.in daily series) and is 18% below its 30-Sep price. Brokers value it on 37-38x forward P/E (Motilal Oswal, MNCL; Sep-2026 notes cited at initiation).`,
    scen: [['Bear', SC.bear.tp, '22x: CV and tractor cycles turn, exports stay weak, the heavy line ramps slowly; growth ~7 pp a year lower, margin 2.5 pp lower'], ['Base', V.tp, '26.5x Sep-28E'], ['Bull', SC.bull.tp, '30.5x: heavy line fills with data-centre and energy parts, exports recover; growth ~5 pp a year higher, margin 33%+']],
  },
  risks: [
    'Upside risk to our SELL: the heavy-line orders (~₹500 cr targeted by Mar-27, ~₹1,000 cr in discussion) close sooner or larger, or the market keeps paying the street\'s 35-40x.',
    'Farm cycle: tractors are 30% of revenue and November-December demand looked weak; the share gain (42% to ~46%) cushions only so much.',
    'Capital: ~₹850 cr of heavy-line and new-programme spend before revenue; up to ₹300 cr of debt; working capital rose ₹79 cr in H1.',
    'Exports: freight costs and transit times, US demand and tariffs; the North American PV program bills on delivery terms.',
    'Steel prices (passed through with a lag) and labour costs; a promoter stake sale to meet the minimum public shareholding rule is pending (raised on the call).',
  ],
  estimates,
  keyFinNote: 'EPS on 9.45 cr diluted shares. Actual DPS as derived from Screener\'s payout row (the company declared ₹4 a share for FY26).',
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and investor presentation, results-day news, the 6-Nov-2026 earnings call (morning; audio on the exchanges the same day) and the 6-Nov closing price (Screener.in daily series). Quotes are from the call (the transcript was filed with the exchanges later). No pre-results consensus and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HAPPYFORGE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(est.m)}%) PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}/${act.eps}`);
