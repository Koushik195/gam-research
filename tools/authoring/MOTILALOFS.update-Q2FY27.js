// Motilal Oswal Financial Services Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results; the
// earnings call was held on 30-Oct-2026). Writes data/raw/MOTILALOFS/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/MOTILALOFS.json (drivers: MOTILALOFS.update-Q2FY27.val.js); old
// estimates are the initiation's (history.json). Usage: node src/model.js MOTILALOFS && node tools/authoring/MOTILALOFS.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MOTILALOFS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MOTILALOFS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AI = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'MOTILALOFS', 'research', 'versions', '2026-09-30-initiation.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`MOTILALOFS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const { build, MULT, HFC_PB, sep } = require('./MOTILALOFS.update-Q2FY27.val');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, AS = M.forecast.assumptions, B = build(AS);
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 30-Oct-2026 close).
const SRC = {
  pr: { t: 'MOFSL Q2FY27 press release and investor presentation, filed with BSE/NSE 29-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/39d9cbd5-ac45-42b9-949e-f148b475d938.pdf' },
  call: { t: 'MOFSL Q2FY27 earnings call, 30-Oct-2026 (transcript on the company site)', url: 'https://www.motilaloswal.com/content/dam/mofsl-website-adobe/investor-relations/26-27q2ct-q2fy27.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; net profit = profit for EPS) and the 30-Oct-2026 close', url: 'https://www.screener.in/company/MOTILALOFS/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E segment PAT less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation said "Q2-Q4
// ~Rs372 cr a quarter" for Asset & PWM); treasury = 8% a year after tax on the Jun-26 book (Rs10,482 cr) for one quarter. Net
// revenue and costs grossed up at the initiation's 24.2% operating tax and 48% cost/income. EPS on 60.17 cr shares.
const IB = AI.assumptions.build; // the initiation's operating build (versions snapshot)
const q1 = { apwm: 335, wm: 161, cm: 76, hfc: 32, op: 609, rev: 1538, cost: 746, pbt: 793, tr: 664, pat: 1273, eps: 21.14 };
const q2fy26 = { apwm: 290, wm: 170, cm: 89, hfc: 34, op: 554, rev: 1460, cost: 722, pbt: 739, tr: 362 - 554, pat: 362, eps: 6.04 };
const act = { apwm: 416, wm: 175, cm: 85, hfc: 36, op: 718, rev: 1757, cost: 823, pbt: 933, tr: 1081 - 718, pat: 1081, eps: 17.92 };
const est = {}; ['apwm', 'wm', 'cm', 'hfc'].forEach(k => (est[k] = (IB.segPat[k][0] - q1[k]) / 3));
const fy27Op = ['apwm', 'wm', 'cm', 'hfc', 'interco'].reduce((s, k) => s + IB.segPat[k][0], 0);
est.op = (fy27Op - q1.op) / 3; est.pbt = est.op / (1 - IB.opTaxPct / 100); est.rev = est.pbt / (1 - IB.costIncomePct[0] / 100); est.cost = est.rev - est.pbt;
est.tr = IB.treasury.bookJun26 * (Math.pow(1 + IB.treasury.postTaxReturnPct / 100, 0.25) - 1); est.pat = est.op + est.tr; est.eps = est.pat / sh;
const rw = (k, key, f = 'n0', note) => ({ k, a: act[key], e: est[key], c: null, y: q2fy26[key], q: q1[key], f, ...(note ? { note } : {}) });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    rw('Net operating revenue (₹ cr)', 'rev'), rw('Operating PBT (₹ cr)', 'pbt'),
    rw('Operating PAT (₹ cr)', 'op'), rw('– Asset & Private Wealth Mgmt', 'apwm'), rw('– Wealth Management', 'wm'), rw('– Capital Markets', 'cm'), rw('– Housing Finance', 'hfc'),
    { ...rw('Treasury PAT in P&L (₹ cr)', 'tr', 'n0', 'Reported PAT less operating PAT'), y: null }, rw('Reported PAT (₹ cr)', 'pat'), rw('EPS (₹)', 'eps', 'n2'),
  ],
  note: `GAM est. = the initiation's FY27E segment operating PAT less Q1FY27 actual, spread evenly over Q2-Q4 (Asset & PWM ~₹${n0(est.apwm)} cr a quarter), grossed up at 24.2% tax and 48% cost/income; treasury = 8% a year on the Jun-26 book of ₹10,482 cr for a quarter. Segment PAT before inter-company adjustments (+₹6 cr in Q2). Costs Q2 ₹823 cr vs our ₹${n0(est.cost)} cr (cost/income 46.8%). Treasury: Q2FY26 was −₹192 cr, so no YoY. Reported PAT = Screener profit for EPS (deck total PAT incl. OCI ₹1,070 cr). No consensus poll found for this quarter.`,
  src: [SRC.pr, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['Segment operating PAT: Asset & PWM', g(416, 335), g(416, 290)], ['Wealth Management', g(175, 161), g(175, 170)], ['Capital Markets', g(85, 76), g(85, 89)], ['Housing Finance', g(36, 32), g(36, 34)], ['Operating PAT', g(718, 609), g(718, 554)]],
  geos: [['Segment net revenue: Asset & PWM', g(854, 718), g(854, 649)], ['Wealth Management', g(590, 571), g(590, 560)], ['Capital Markets', g(209, 160), 0], ['Housing Finance', g(134, 129), g(134, 110)], ['Total net revenue', g(1757, 1538), g(1757, 1460)]],
  kpis: [
    ['Asset management AUM (₹ lakh cr)', '~2.23', '–', '+26% YoY; average AUM ₹2.01 lakh cr, 28% above the FY26 average'],
    ['MF net-flow market share (%)', '4.0', '–', '6.0% in September vs AUM share 2.7%; SIP flows ₹4,170 cr'],
    ['AMC variable additional return (₹ cr)', '106', '–', 'Lumpy carry income inside Asset & PWM PAT (CFO, call)'],
    ['Private wealth AUM (₹ lakh cr)', '2.96', '–', '+58% YoY; net flows +65% QoQ; 443 RMs (+15%)'],
    ['Retail ADTO market share (%)', '7.9', '7.6', 'F&O premium 8.8% (7.6%), cash 8.0% (6.8%)'],
    ['Group MTF book (₹ cr)', '9,600+', '–', '+56% YoY; WM loan book ₹10,197 cr (+42%)'],
    ['Housing finance AUM (₹ cr)', '6,476', '–', '+24% YoY; GNPA 1.5%, NNPA 0.9%'],
    ['Treasury book (₹ cr)', '11,346', '10,482', '+27% YoY; XIRR 17.1% since FY14'],
    ['Net worth (₹ cr)', '15,541', '–', 'Mar-26 ₹12,888 cr; borrowings ₹26,842 cr (₹21,255 cr)'],
    ['ARR share of net revenue (%)', '66', '–', 'FY26 60%, FY24 55%'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Motilal Oswal, MD & CEO', 'Q2FY27 reflects the deliberate shift in our earnings mix. Asset Management is now our largest profit pool, and two-thirds of our revenue is recurring.', 'pr'],
  ['Navin Agarwal, Group MD', 'In H2FY27, growth will be higher on the back of various trends in Asset and Wealth businesses.', 'call'],
  ['Prateek Agarwal, CEO Asset Management', 'In September month we had Net Active flows of ~₹2,100 crore. As we speak, in October month again we should do over ₹2,000 crore of Net Active flows.', 'call'],
  ['Navin Agarwal, Group MD', 'Headwinds for broking revenue, due to several regulatory changes and flat markets over last 8 quarters, are in the base and we expect growth to improve going forward.', 'call'],
  ['Navin Agarwal, Group MD (custodian licence)', 'It\'s not going to contribute materially even in the FY28.', 'call'],
  ['Shalibhadra Shah, CFO', 'Bulk of the growth has come from MTF book of the HNI and UHNI segment which is largely in line with how the MTF book growth has happened in the market.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, opOld = IB ? [0, 1, 2].map(i => ['apwm', 'wm', 'cm', 'hfc', 'interco'].reduce((s, k) => s + IB.segPat[k][i], 0)) : null;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue, Screener basis (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Reported PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: old.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['Operating PAT (₹ cr)', opOld, B.opPat.map(r1)],
    ['Asset & PWM PAT (₹ cr)', IB.segPat.apwm, AS.build.segPat.apwm],
    ['Treasury PAT (₹ cr)', [0, 1, 2].map(i => r1(old.pat[i] - opOld[i])), B.trPat.map(r1)],
  ],
};

const opNew = B.opPat, opChg = opNew.map((v, i) => (v / opOld[i] - 1) * 100), opSep = sep(B.opPatExHfc), opSepOld = 3056;
const parts = AS.valuation.parts, pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'MOTILALOFS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Asset management carries an 8% operating beat; operating PAT estimates up 7%, target to ₹900, upgrade to HOLD',
  verdict: `A clear beat on operating PAT (₹718 cr vs our ₹${n0(est.op)} cr), led by asset management. We raise FY27-29E operating PAT by ~${Math.round(opChg[1])}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${r1(M.price.last).toLocaleString('en-IN')} our target is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'below' : 'above'} the price: HOLD (was SELL), on the rule rather than a change of view on value.`,
  takeaways: [
    `Operating PAT ₹718 cr (+29% YoY, +18% QoQ), 8% above our path. Asset & PWM ₹416 cr (+43% YoY) was ₹${n0(416 - est.apwm)} cr above us: asset management PAT +69% YoY to ₹304 cr, helped by ₹106 cr of variable additional return (carry), and average AMC AUM 28% above the FY26 average.`,
    `Wealth Management ₹175 cr (in line; ADTO share up to 7.9%, MTF book +56%) and Capital Markets ₹85 cr (+12% QoQ, #1 in QIPs) held up; Housing Finance ₹36 cr was below our ₹${n0(est.hfc)} cr run-rate (Q4 is its seasonal high).`,
    `Reported PAT ₹1,081 cr (EPS ₹17.92) vs our ₹${n0(est.pat)} cr: treasury added ₹363 cr in the P&L against our ₹${n0(est.tr)} cr; the book is ₹11,346 cr (+27% YoY). Net revenue +20% YoY, cost/income 46.8% (our 48%).`,
    `What changed: we lift Asset & PWM FY27E PAT 9% (H2 at ~₹415 cr a quarter, management guiding H2 "much higher"), take H1's actual treasury gain into FY27E and roll the treasury part to the Sep-26 book. Multiples unchanged (12x Sep-28E operating PAT ex-housing). Target ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the mix shift the initiation described: asset and private wealth now earn 58% of operating PAT (49% in FY26), and recurring revenue is 66% of net revenue. Flows have turned back up after a lean summer (net active MF flows above ₹2,000 cr in September and October), so the 28% rise in average AUM over FY26 will carry into H2 fees. Part of the beat (₹106 cr of carry income) is lumpy and we do not extrapolate it at the Q2 rate.',
    `We raise FY27E operating PAT to ₹${n0(opNew[0])} cr (was ₹${n0(opOld[0])} cr) and FY28-29E to ₹${n0(opNew[1])} / ${n0(opNew[2])} cr (+${Math.round(opChg[1])}% / +${Math.round(opChg[2])}%), keeping growth rates after FY27 unchanged. Reported EPS rises more in FY27E (₹${r1(F.eps[0])} vs ₹${r1(old.eps[0])}) because H1's ₹1,027 cr treasury gain is now in the base; FY28-29E treasury returns stay at 8% a year.`,
    `The valuation case is unchanged: at the 30-Oct close the market pays ~${r1((M.price.last * sh - parts[1].adj.base - parts[2].adj.base) / opSep)}x Sep-28E operating PAT ex-housing after the treasury and housing finance, against our derived 12x (own five-year median x the broking-and-wealth sector move). The upgrade is mechanical: the stock fell 5% since the initiation while our target rose 7%, moving it into the HOLD band.`,
  ],
  valuation: {
    rows: [
      ['Operating businesses ex-HFC', parts[0].metricLabel.replace(/ \(bull.*$/, ''), Math.round(parts[0].adj.base / sh)],
      ['Housing finance', parts[1].metricLabel, Math.round(parts[1].adj.base / sh)],
      ['Treasury book', parts[2].metricLabel.replace(/ \(bear.*$/, ''), Math.round(parts[2].adj.base / sh)],
      ['P/E on reported EPS (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Same method and multiples as the initiation: sum of the parts with the operating businesses ex-housing finance at ${MULT.base}x Sep-28E operating PAT (now ₹${n0(opSep)} cr, was ₹${n0(opSepOld)} cr), housing finance at ${HFC_PB}x Sep-28E book, and the treasury at 1.0x its book rolled to Sep-2027 at 8% (now from the Sep-26 book of ₹11,346 cr). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'below' : 'above'} the 30-Oct-2026 close of ₹${r1(M.price.last).toLocaleString('en-IN')} (Screener); the stock closed at ₹925.8 on 23-Oct, before the results.`,
    scen: [['Bear', SC.bear.tp, `${MULT.bear}x on operating PAT 15% lower; treasury 15% below book`], ['Base', V.tp, `${MULT.base}x Sep-28E operating PAT ex-HFC + HFC + treasury`], ['Bull', SC.bull.tp, `${MULT.bull}x on operating PAT 10% higher; flows and broking recover`]],
  },
  risks: [
    'Market fall: AUM, flows, broking volumes and deal fees all fall together, and treasury marks turn negative (Q2FY26 treasury: −₹192 cr in the P&L).',
    'Carry (variable additional return, ₹106 cr in Q2) is lumpy; a quiet half would undo part of the beat.',
    'Regulation: further F&O, MTF or distribution-commission (insurance consultation paper) changes.',
    'Leverage: borrowings rose to ₹26,842 cr (Mar-26 ₹21,255 cr) to fund MTF and lending books.',
    'Upside risk to our view: AMC flow share at ~6% persists and private wealth operating leverage arrives faster.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results, press release and investor presentation, the 30-Oct-2026 earnings call, and the 30-Oct close (Screener.in weekly series). No post-results broker note dated by 30-Oct was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MOTILALOFS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est op PAT ${Math.round(est.op)} vs act ${act.op}; est PAT ${Math.round(est.pat)} vs ${act.pat}`);
