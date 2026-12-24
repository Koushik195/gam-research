// Adani Energy Solutions Q2FY27 results update (dated 23-Oct-2026, the trading day after the 22-Oct-2026 board meeting).
// Writes data/raw/ADANIENSOL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/ADANIENSOL.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node tools/authoring/ADANIENSOL.build.js && node src/model.js ADANIENSOL && node tools/authoring/ADANIENSOL.update-Q2FY27.js && node src/model.js ADANIENSOL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ADANIENSOL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ADANIENSOL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const OLDA = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ADANIENSOL.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`ADANIENSOL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, A = M.assumptions || JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 23-Oct-2026 close). The call was held on the morning of 23-Oct-2026; its transcript was
// filed with BSE/NSE on 30-Oct-2026, so it is cited by the call date.
const SRC = {
  ppt: { t: 'AESL Q2 & 1H FY27 results presentation, filed with BSE/NSE 23-Oct-2026 (board meeting 22-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4777b812-e7d5-4515-94bd-7bc000078791.pdf' },
  call: { t: 'AESL Q2FY27 earnings call, 23-Oct-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=21625c56-5a6a-44ee-8008-adc9444ca4a6.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and share price', url: 'https://www.screener.in/company/ADANIENSOL/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E less Q1FY27 actual, spread evenly over the remaining three quarters
// (the initiation gave no quarterly phasing). EBITDA on the company's basis before other income (total EBITDA ₹3,548 cr
// less other income ₹164 cr; Screener books ₹283 cr more in other income, so its operating profit is ₹3,101 cr).
// PAT and EPS to owners: EPS × shares (Q1 120.13 cr before the Jul-2026 QIP, Q2 122.30 cr).
const oldF = OLDA.forecast.F, OB = OLDA.assumptions ? OLDA.assumptions.segBuild : null;
const q1 = { rev: 9711, ebitda: 3036, pat: 9.57 * 120.13, eps: 9.57, tr: 1685, di: 583, sm: 150, esp: 591 };
const q2y = { rev: 6596, ebitda: 1955, pat: 4.44 * 120.13, eps: 4.44, tr: 1322, di: 492, sm: 116, esp: 11 };
const act = { rev: 10075, ebitda: 3548 - 164, pat: 10.82 * 122.30, eps: 10.82, tr: 1689, di: 602, sm: 249, esp: 802 };
const fy = { rev: init.estimates.sales[0], ebitda: init.estimates.ebitda[0], pat: init.estimates.pat[0], tr: 7100 * 0.915 + 7200 * 0.08 - 40, di: 2300, sm: 840 * 0.8 + 3700 * 0.045, esp: 1550 };
const est = {};
for (const k of ['rev', 'ebitda', 'pat', 'tr', 'di', 'sm', 'esp']) est[k] = (fy[k] - q1[k]) / 3;
est.eps = est.pat / 122.30;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2y), q: mg(q1), f: 'pct', bp: true },
    { k: '  Transmission EBITDA', a: act.tr, e: est.tr, c: null, y: q2y.tr, q: q1.tr, f: 'n0' },
    { k: '  Distribution EBITDA', a: act.di, e: est.di, c: null, y: q2y.di, q: q1.di, f: 'n0' },
    { k: '  Smart metering EBITDA', a: act.sm, e: est.sm, c: null, y: q2y.sm, q: q1.sm, f: 'n0' },
    { k: '  Energy Solutions EBITDA', a: act.esp, e: est.esp, c: null, y: null, q: q1.esp, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2y.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = initiation FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation gave no quarterly path). EBITDA = company total EBITDA (₹3,548 cr) less other income (₹164 cr); segment EBITDA after SCA margin and CSR. PAT to owners = EPS × shares (reported PAT incl. QIA\'s AEML minority: ₹1,364 cr). Q2FY26 Energy Solutions restated by the company. No pre-results consensus found on file.',
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  // The page labels these columns "QoQ CC / YoY CC" (TCS template); here they are QoQ / YoY change in segment EBITDA and revenue.
  verticals: [['Transmission EBITDA', r1((act.tr / q1.tr - 1) * 100), r1((act.tr / q2y.tr - 1) * 100)], ['Distribution EBITDA', r1((act.di / q1.di - 1) * 100), r1((act.di / q2y.di - 1) * 100)], ['Smart metering EBITDA', r1((act.sm / q1.sm - 1) * 100), r1((act.sm / q2y.sm - 1) * 100)], ['Energy Solutions EBITDA', r1((802 / 591 - 1) * 100), null]],
  geos: [['Transmission tariff revenue', r1((1521 / 1596 - 1) * 100), r1((1521 / 1305 - 1) * 100)], ['Transmission SCA revenue', r1((2077 / 1740 - 1) * 100), r1((2077 / 1067 - 1) * 100)], ['Distribution revenue', r1((3181 / 3521 - 1) * 100), r1((3181 / 3118 - 1) * 100)], ['Smart-meter operating revenue', r1((267 / 161 - 1) * 100), r1((267 / 117 - 1) * 100)], ['Energy Solutions revenue', r1((2197 / 1906 - 1) * 100), null]],
  kpis: [
    ['Transmission network (ckm)', '29,802', '26,705 (Q2FY26)', '9,779 ckm under construction; Vizag and Satara won in Q2'],
    ['Transmission order book (₹ cr)', '87,222', '71,779 (Q1)', 'Incl. Vizag (Pendurthi) and Satara'],
    ['Transmission availability (%)', '99.75', '99.63 (Q2FY26)', 'Revenue-weighted, provisional'],
    ['Mumbai units sold (MU)', '2,930', '2,650 (Q2FY26)', '+11% YoY; weak monsoon'],
    ['AEML regulated asset base (₹ cr)', '10,456', '10,353 (Mar-26)', '+11% YoY'],
    ['Smart meters installed (mn, cumulative)', '14.8', '13.5', '1.3 mn in Q2; order book 24.6 mn (60% done)'],
    ['Energy Solutions volume (MU)', '14,583', '13,957', '~3,500 MU own positions at ₹1.7-2.0/unit; ~9,500 MU trading at ₹0.02-0.03'],
    ['Capex (₹ cr)', '4,353', '3,497', 'H1 ₹7,850 cr (1.3x YoY)'],
    ['Net debt (₹ cr)', '41,067', '42,585 (Mar-26)', 'Gross debt ~₹51,000 cr; 75-80% fixed-rate'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Kandarp Patel, CEO', 'During this quarter, the platform delivered revenue of over INR2,000 crores and EBITDA of over INR800 crores.', 'call'],
  ['Raj Kumar Jain, Business Head, ESP', 'We are transitioning more and more merchant volumes, which are currently available with us, to long-term PPAs.', 'call'],
  ['Kandarp Patel, CEO', 'We will tie up on a long-term basis where those margins will be in the order of INR0.80 to INR1 on a consistent basis.', 'call'],
  ['Kandarp Patel, CEO', 'So the capitalization also would be of the order of INR8,000 crores to INR9,000 crore.', 'call'],
  ['Kandarp Patel, CEO', 'Halvad is stacked up because of the ROW problem. And we expect resolution very soon.', 'call'],
  ['Kandarp Patel, CEO', 'So we plan for about 80 to 90 lakh meters this year.', 'call'],
  ['Kandarp Patel, CEO', 'Intellismart, the approval from CCI is pending ... we expect that will happen in next one month time.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OS = { trOp: [7100, 8800, 10100], esp: [1550, 1300, 1350], smSca: [3700, 1500, 500] };
const NB = A.segBuild;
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
    ['Transmission tariff revenue (₹ bn)', OS.trOp.map(v => v / 100), NB.trans.opRev.map(v => v / 100)],
    ['Energy Solutions EBITDA (₹ bn)', OS.esp.map(v => v / 100), NB.esp.ebitda.map(v => v / 100)],
    ['Smart-meter construction revenue (₹ bn)', OS.smSca.map(v => v / 100), NB.sm.scaRev.map(v => v / 100)],
    ['Transmission SCA margin (%)', [8, 8, 8], [NB.trans.scaMarginPct, NB.trans.scaMarginPct, NB.trans.scaMarginPct]],
  ],
};

const P = V.sotp.parts, pp = n => P.find(p => p.name.startsWith(n));
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const core = ['Transmission', 'Distribution', 'Smart metering', 'Others'].map(pp);
const coreEb = core.reduce((s, p) => s + p.metric, 0), coreVal = core.reduce((s, p) => s + p.perShare, 0);
const nd = pp('Less: net debt'), espP = pp('Energy Solutions');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'ADANIENSOL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Trading windfall carries the quarter; transmission commissioning slips. Target trimmed to ₹${n0(V.tp)}, upgraded to ${rating} on price`,
  verdict: `A clear beat (EBITDA +15%, PAT +42% vs our path), but from the lowest-quality line: merchant power trading. Transmission, the core of the value, is running a year late on capitalisation. We raise FY27E EPS ${Math.round((ne[0] / oe[0] - 1) * 100)}% and cut FY28E / FY29E by ${Math.round(-(ne[1] / oe[1] - 1) * 100)}% / ${Math.round(-(ne[2] / oe[2] - 1) * 100)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock fell to ₹${n0(M.price.last)}, so upside is ${Math.round(upside)}%: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+53% YoY, +4% QoQ), in line with our path; EBITDA before other income ₹${n0(act.ebitda)} cr (+73% YoY) beat it by 15%. PAT ₹1,364 cr (+145% YoY; ₹${n0(act.pat)} cr to owners), 42% above our path.`,
    'The beat is the Energy Solutions Platform: EBITDA ₹802 cr in one quarter (H1 ₹1,393 cr vs our full-year ₹1,550 cr), from ~3,500 MU sold on own positions at ₹1.7-2.0/unit. Management says this is a market windfall: long-term PPAs (2.5 GW MSEDCL from end-Feb-2027, 750 MW AEML) will earn ₹0.8-1.0/unit.',
    'Transmission tariff revenue fell QoQ (₹1,521 cr vs ₹1,596 cr): nothing material was commissioned in H1 (right-of-way at Halvad, Khavda). FY27 capitalisation is now ₹8,000-9,000 cr and FY28 ~₹10,000 cr, well below the ~₹15,000 cr a year we had. Order book ₹87,222 cr after Vizag and Satara.',
    `Smart meters slowed (1.3 mn installed in Q2; FY27 now 8-9 mn vs ~10 mn). What changed: FY27E EBITDA +${r1((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% (trading), FY28-29E EBITDA cut ${r1(-(F.ebitda[1] / old.ebitda[1] - 1) * 100)}% / ${r1(-(F.ebitda[2] / old.ebitda[2] - 1) * 100)}% (later tariffs). Multiples unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that AESL is a regulated-return compounder whose value sits in transmission tariffs, with the trading platform a volatile, low-multiple add-on. Q2 tested the second half of that view in AESL\'s favour and the first half against it. Trading earned more in six months than we expected for the year, but we value it at 5.5x, so ₹700 cr of extra FY27E EBITDA adds little to value; the tariff stream, valued at 18.5x, is being pushed out.',
    `Transmission: we cut tariff revenue by 8% / 10% / 8% for FY27-29E (₹6,500 / 7,900 / 9,300 cr) to match management's ₹8,000-9,000 cr FY27 and ~₹10,000 cr FY28 capitalisation; the HVDC links still drive FY29-30. We raise the SCA construction margin to 10% (H1 13.6%). Sep-28E transmission EBITDA falls ${r1(-(pp('Transmission').metric / OLDA.forecast.dcf.sotp.parts[0].metric - 1) * 100)}% and is the main reason the target falls.`,
    'Energy Solutions: FY27E EBITDA ₹2,250 cr (was ₹1,550 cr): Q3 softer as merchant prices cool, Q4 as MSEDCL starts. FY28-29E ₹1,500 / 1,550 cr (was ₹1,300 / 1,350 cr): ~13-14 BU a year at the ₹0.8-1.0 PPA spread management guides to. Smart-meter construction revenue of ₹800 cr moves from FY27E to FY28E; distribution is a touch better (Mumbai volumes +11%). We lower FY27E spend to ₹19,500 cr (was ₹22,000 cr; transmission ~₹14,000 cr per the CEO), which lowers net debt.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA SOTP (primary)', `Core 18.5x Sep-28E EBITDA ₹${n0(coreEb)} cr; ESP 5.5x ₹${n0(espP.metric)} cr; less net debt ₹${n0(-nd.value)} cr, minorities; plus QIP cash`, Math.round(V.tp)],
      ['  of which transmission, distribution, meters', '18.5x Sep-28E EBITDA', Math.round(coreVal)],
      ['  of which Energy Solutions', '5.5x Sep-28E EBITDA', Math.round(espP.perShare)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check, floor)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiples unchanged (18.5x Sep-28E EV/EBITDA for the regulated and contracted businesses, from AESL's own post-2023 history; 5.5x for the trading platform, from PTC India). Lower Sep-28E transmission EBITDA outweighs higher trading EBITDA and lower net debt: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock fell from ₹1,366 (16-Oct) to ₹${n0(M.price.last)} at the 23-Oct close, leaving ${Math.round(upside)}% upside: ${rating} under the house rule. The DCF stays a floor-type check (negative: a 15-year straight-line fade cannot show the HVDC step-up).`,
    scen: [['Bear', SC.bear.tp, '15x: right-of-way and HVDC delays push capitalisation another year; ESP spread ~₹0.5/unit'], ['Base', V.tp, '18.5x Sep-28E core, 5.5x ESP'], ['Bull', SC.bull.tp, '44x (pre-2023 multiples return): commissioning catches up, new wins, IntelliSmart']],
  },
  risks: [
    'Commissioning: right-of-way at Halvad and Khavda, and the HVDC links, slip again (each year\'s delay defers ~₹1,000-1,500 cr of tariff).',
    'Energy Solutions: merchant spreads normalise faster than PPAs scale; related-party sourcing from Adani Green on terms set by the group.',
    'Smart meters: consumer resistance and discom-specific rollouts keep installations below 8-9 mn a year; IntelliSmart (CCI pending) adds execution load.',
    'Balance sheet: net debt rising toward ~₹90,000 cr; group-level governance and funding events move the multiple (30-80x before Jan-2023, 13-22x since).',
    'Regulatory: AEML tariff resets and the Mumbai HVDC tariff approval.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results and the presentation filed that night, the 23-Oct-2026 earnings call and the 23-Oct close (Screener.in). Broker notes published after 23-Oct are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ADANIENSOL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${Math.round(act.pat)}`);
