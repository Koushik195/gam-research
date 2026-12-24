// NH (Narayana Hrudayalaya) Q2FY27 results update, dated 2-Nov-2026: results and investor presentation filed after
// market hours on 30-Oct-2026 (Friday, 18:21 IST); the earnings call was held on the afternoon of 2-Nov-2026, the next
// trading day. Writes data/raw/NH/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/NH.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js NH && node tools/authoring/NH.update-Q2FY27.js && node src/model.js NH
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`NH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'Narayana Hrudayalaya Q2FY27 earnings update (investor presentation), filed with BSE/NSE 30-Oct-2026 18:21 IST', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=68c208cc-c3ab-4cd7-b2f7-40a6a5d6efd1.pdf' },
  call: { t: 'Narayana Hrudayalaya Q2FY27 earnings call, 2-Nov-2026 (afternoon; transcript filed with BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5a666a48-8be2-458b-9de8-9fff7621cd28.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily NSE closes', url: 'https://www.screener.in/company/NH/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation gave
// annual numbers only and called out no seasonality beyond Q1 being Cayman's weak quarter). Segment lines the same
// way on the initiation's native-currency drivers (India hospitals on our PL-basis split; Cayman US$ net of
// eliminations; UK £; CIHL US$; clinics + India insurance EBITDA ₹ cr).
const q1 = { rev: 2684, ebitda: 468, pat: 207.3, eps: 10.14, oi: 35 };
const est = { rev: (init.estimates.sales[0] - q1.rev) / 3, ebitda: (init.estimates.ebitda[0] - q1.ebitda) / 3, pat: (init.estimates.pat[0] - q1.pat) / 3 };
est.eps = est.pat / sh;
const act = { rev: 2844, ebitda: 551, pat: 301.2, eps: 14.73, oi: 52 };
const yq = { rev: 1644, ebitda: 401, pat: 258.3, eps: 12.64, oi: 24 };
const mg = o => o.ebitda / o.rev * 100;
const segEst = { ind: (5327.2 - 1285.4) / 3, cayUsd: (185.9 - 42.8) / 3, ukGbp: (266 - 65) / 3, cihlUsd: (64 - 15.4) / 3, icEbitda: (-120 + 32.8) / 3 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 30, c: null, y: yq.oi, q: q1.oi, f: 'n0', note: 'GAM est. = FY27E ₹120 cr / 4' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
    { k: 'India hospitals revenue, our split (₹ cr)', a: 1401, e: segEst.ind, c: null, y: null, q: 1285.4, f: 'n0', note: 'Company basis ₹1,418 cr less ~₹16.5 cr eliminated on consolidation' },
    { k: 'Cayman hospitals revenue, net (US$ m)', a: 46.6, e: segEst.cayUsd, c: null, y: null, q: 42.8, f: 'n1', note: 'US$49.3 m less US$2.7 m inter-company' },
    { k: 'UK revenue (£ m)', a: 64.4, e: segEst.ukGbp, c: null, y: null, q: 65.0, f: 'n1' },
    { k: 'India clinics + insurance EBITDA (₹ cr)', a: -22.3, e: segEst.icEbitda, c: null, y: null, q: -32.8, f: 'n1' },
  ],
  note: 'GAM est. = the initiation\'s FY27E (revenue ₹11,175 cr, EBITDA ₹2,152 cr, PAT ₹1,059 cr) less Q1FY27 actual, spread evenly over Q2-Q4; segment lines the same way on the initiation drivers. EBITDA on Screener\'s basis (before other income); the company\'s own EBITDA (₹605 cr, 21.3%) includes ₹52 cr of other income. No pre-results consensus was found by the update date. Q2FY26 excludes the UK (consolidated from 6-Nov-2025), so YoY growth is not like-for-like.',
  src: [SRC.ppt, SRC.scr],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page labels these columns "QoQ CC / YoY CC" (IT template); for NH they are plain QoQ / YoY growth in %.
  verticals: [
    ['NH India operating revenue (₹1,440 cr)', pc(14402, 13247), pc(14402, 12347)],
    ['India hospitals, domestic (₹1,326 cr)', pc(13256, 12381), pc(13256, 11707)],
    ['India clinics, NHIC (₹18.6 cr)', pc(186, 171), pc(186, 156)],
    ['International patients (₹90 cr)', pc(901, 638), pc(901, 513)],
    ['Cayman hospitals, gross (US$49.3 m)', pc(49.3, 44.8), pc(49.3, 41.6)],
    ['Cayman insurance, CIHL (US$16.8 m)', pc(16.8, 15.4), pc(16.8, 9.3)],
    ['UK, Practice Plus Group (£64.4 m)', pc(64.4, 65.0), null],
  ],
  geos: [
    ['India ARPOB (₹19.5 m a year)', pc(19.5, 19.2), pc(19.5, 17.5)],
    ['India IP discharges', 6, 4],
    ['India OP footfalls', null, 12.5],
    ['India ALOS (4.3 days)', 0, null],
    ['Cayman discharges (823)', pc(823, 780), null],
    ['Cayman out-patients (12,979)', pc(12979, 13194), null],
  ],
  kpis: [
    ['India hospitals EBITDA margin, ex other income (%)', '23.6', '22.3', 'Q2FY26 22.2%; 26.8% incl. other income (company basis)'],
    ['NH India EBITDA (₹ cr)', '355', '290', '24.6% margin, +31% YoY (incl. clinics, insurer, other income)'],
    ['Cayman hospital + insurance EBITDA (US$ m)', '22.1', '15.1', 'CIHL US$-1.1 m (Q1 US$-3.7 m)'],
    ['UK EBITDA post-IFRS 16 (£ m)', '4.7', '5.7', 'Margin 7.2% (8.8%); pre-IFRS £1.9 m; new-centre loss £0.8 m'],
    ['India clinics + insurance loss (₹ cr)', '(22)', '(33)', 'Insurer ~₹14 cr (₹19 cr), clinics ~₹8 cr (₹14 cr)'],
    ['NHIL combined ratio (%)', '282', '–', 'Claims ratio 159%; GWP ₹7.8 cr; solvency 162%'],
    ['India operational beds', '5,624', '5,461', 'Banashankari hospital opened end-Sep (metrics from Q3)'],
    ['Net debt excl. leases (₹ cr)', '1,883', '–', 'Gross debt ₹4,965 cr; cash and investments ₹3,082 cr; UK ₹1,711 cr'],
    ['Capex, H1FY27 greenfield (₹ cr)', '96', '–', 'FY27 plan ₹460 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['R. Venkatesh, Group COO', 'Q2 is generally a strong quarter ... we\'ve seen good growth both from the volume and price mix. So on IP volumes, we\'ve seen 4% increase year-on-year. OP footfall, we\'ve seen around 12.5% growth.', 'call'],
  ['Viren Shetty, Vice Chairman', 'Margin expansion isn\'t the thing that we target. What we\'re looking for is accessing the largest pool of patients in all the cities that we operate in.', 'call'],
  ['Management, on margins', 'We do not guide on margins, but ... Q2 is a higher margin quarter. Q3 is slightly muted. So you should go with the trend you\'ve seen in health care rather than extrapolate the current quarter.', 'call'],
  ['R. Venkatesh, Group COO', 'Oncology is about 15% of India hospital revenue, and the drugs that have come under the cap are only a part of it. I think the caps will go live from 9th of November.', 'call'],
  ['Viren Shetty, Vice Chairman', 'The combined loss of the 2 businesses was around INR33 crores last quarter, and this quarter it is INR22 crores ... Even for Cayman ... the number is down from $3.7 million to $1.1 million.', 'call'],
  ['Dr Anesh Shetty, MD, International', 'There is some volatility and unexpected small dip that we are seeing ... [we] hope to get the revenue trajectory back to where it was just a few quarters ago.', 'call'],
  ['Dr Anesh Shetty, MD, International', 'The big reset will happen in July 2027. Hopefully, even before that, we\'ll see negligible losses, and from July onwards we will have exited almost all unprofitable books.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segM = k => F.seg[k].adjEbitda.map((e, i) => r1(e / F.seg[k].revenue[i] * 100));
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
    ['India hospitals revenue growth (%)', [14.1, 10.9, 12.0], A.segments.find(s => s.key === 'ind').growth.map(r1)],
    ['India ARPOB (₹ m a year)', [19.4, 20.6, 21.7], A.businessLines.india.arpobMn],
    ['UK revenue (£ m)', [266, 280, 294], A.businessLines.uk.gbpMn],
    ['UK EBITDA margin (%)', [9.5, 11, 12], segM('uk')],
    ['CIHL EBITDA (US$ m)', [-8, -2, 1.5], A.businessLines.cihl.ebitdaUsdMn],
    ['India clinics + insurance EBITDA (₹ cr)', [-120, -95, -70], A.businessLines.indiaCare.ebitdaCr],
    ['Finance cost (₹ cr)', [345, 365, 375], A.interest],
  ],
};

const P = V.sotp.parts, part = re => P.find(p => re.test(p.name));
const pind = part(/^India hospitals/), pcay = part(/^Cayman hospitals/), puk = part(/^UK/), pic = part(/India clinics/), pci = part(/Cayman insurance/), pnd = part(/net debt/);
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const out = {
  symbol: 'NH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'India carries the quarter; UK slips, insurance losses narrow. FY27E EPS +5%, SELL retained after the 7% rally',
  verdict: `In line on revenue and EBITDA, a beat on PAT (other income, 12% tax). India hospitals did better than our path, the UK worse. We raise FY27E EPS by ${epsChg[0]}%, leave FY28-29E broadly unchanged (${epsChg[1]}% / ${epsChg[2]}%) and lift the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after a 6.6% jump to ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above our value: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+73% YoY with the UK, +6% QoQ), 0.5% above our path; EBITDA ₹${n0(act.ebitda)} cr (19.4% margin), 2% below. PAT ₹${n0(act.pat)} cr (+17% YoY) beat our ₹${n0(est.pat)} cr on other income (₹52 cr) and a 12% tax rate, neither of which repeats in full.`,
    'India is the engine: NH India revenue +16.6% YoY, India hospitals +8.9% QoQ with ARPOB ₹19.5 m (+11% YoY), IP +4% and OP +12.5% YoY, and hospital margin ex other income 23.6% (+140 bp YoY), all on no new beds. Management warns Q3 is "slightly muted" and oncology drug price caps start 9-Nov.',
    'UK is the soft spot: revenue £64.4 m (-0.9% QoQ) and post-IFRS margin 7.2% (8.8% in Q1) on weaker NHS commissioning and separation costs. Cayman hospitals +18% YoY in US$; Cayman insurance loss down to US$1.1 m after repricing.',
    `What changed: FY27E India growth to +17% (was +14%), UK margin cut 100 bp a year, smaller losses in both insurers, higher finance cost. Same SOTP and multiples; target +${r1((V.tp / prev.tp - 1) * 100)}%. At ₹1,834 the market already pays for more than our base case.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation said India hospitals carry the value (about 70% of our SOTP) and that ARPOB, not beds, had done the work for two years. Q2 extends that: ARPOB +11% YoY and volumes positive with no new capacity, so India grows faster than we assumed in FY27. We raise FY27E India hospital revenue growth to 17% (was 14%) but keep the 23.5% margin, because Q2 is the seasonal peak, management will not target margin, oncology price caps are a fresh risk, and the South-West Bengaluru, HSR and Raipur beds bring start-up losses from H2FY27-FY28.',
    'The overseas businesses moved the other way. The UK lost revenue QoQ and its margin fell to 7.2%: we now model £262 m and 8.5% for FY27E (was £266 m, 9.5%), with 10% / 11% in FY28-29E (was 11% / 12%). The insurers improved faster than we expected: CIHL\'s loss fell to US$1.1 m and management expects "negligible losses" before the July-2027 reset, so CIHL breaks even in FY28E (was FY29E); India clinics + insurance lose ₹100 cr in FY27E (was ₹120 cr). Both cut the loss deductions in the SOTP.',
    `Net: FY27E EBITDA +${r1((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% and EPS +${epsChg[0]}% (higher other income, lower tax, offset by ₹35 cr more finance cost), FY28-29E EPS ${epsChg[1]}% / ${epsChg[2]}%. The thesis does not change: a good India hospital business valued richly, with a low-return UK acquisition and two insurers still to prove themselves.`,
  ],
  valuation: {
    rows: [
      ['India hospitals', `${pind.mult}x Sep-28E EBITDA ₹${n0(pind.metric)} cr`, Math.round(pind.perShare)],
      ['Cayman hospitals', `${pcay.mult}x Sep-28E EBITDA ₹${n0(pcay.metric)} cr`, Math.round(pcay.perShare)],
      ['UK (Practice Plus Group)', `${puk.mult}x Sep-28E EBITDA ₹${n0(puk.metric)} cr`, Math.round(puk.perShare)],
      ['Less: clinics + India insurance losses', `PV to breakeven FY32E, ₹${n0(-pic.value)} cr`, Math.round(pic.perShare)],
      ['Less: Cayman insurance losses', 'Breakeven FY28E: nil (was ₹9 cr)', Math.round(pci.perShare)],
      ['Less: net debt incl. leases, Sep-27E', `₹${n0(-pnd.value)} cr`, Math.round(pnd.perShare)],
      ['Sum of the parts (primary)', 'Target, rounded to ₹5', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiples set at initiation (India hospitals 17x, Cayman 10.5x, UK 7x Sep-28E EV/EBITDA, derived from NH's own forward-multiple history and the sector de-rating) and roll nothing forward: a month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 2-Nov-2026 close of ₹${n0(M.price.last)}: SELL retained. The stock rose 6.6% on the day (₹1,720 on 30-Oct). At ₹${n0(M.price.last)} it trades at ~${r1(M.price.last / (ne[1] / 2 + ne[2] / 2))}x Sep-28E EPS against our 26x; the price implies India hospitals at ~19x Sep-28E EBITDA (our 17x), all else equal.`,
    scen: [['Bear', SC.bear.tp, '15.5x India, 9x Cayman, 5x UK: ARPOB slows to price, new beds slip, UK ~8%'], ['Base', V.tp, '17x / 10.5x / 7x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '22x / 13.5x / 9x: ARPOB +9% a year, new beds fill early, UK 13-14%']],
  },
  risks: [
    'Upside risk to our SELL: India ARPOB and volumes keep compounding at Q2\'s pace and the market keeps paying ~19x+ for India hospitals (the street\'s multiples are 24-25x).',
    'Oncology drug price caps (from 9-Nov-2026; oncology ~15% of India hospital revenue) and state-scheme payment delays (Eastern cluster transition).',
    'UK: NHS commissioning and tariffs; separation costs; the private-pay shift is a 4-5 year journey. Net debt ₹1,711 cr sits in the UK.',
    'Insurance: NHIL combined ratio 282%; large claims in Cayman before the July-2027 reset.',
    'Execution of the ₹3,000 cr India bed programme (HSR, Raipur in FY28) and its start-up losses; currency (US$, £) translation.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and investor presentation, the 2-Nov-2026 earnings call (held that afternoon; the transcript was filed later), and the 2-Nov closing price of ₹1,834.2 (NSE, Screener.in daily series). Brokers\' post-results notes (dated 3-Nov-2026 onwards) are not used; no pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);
