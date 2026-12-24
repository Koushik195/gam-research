// Polycab India Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026 results and call).
// Writes data/raw/POLYCAB/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/POLYCAB.json; old estimates are the initiation's (history.json); the initiation's quarterly
// path uses the frozen initiation model (public/frozen/POLYCAB.json).
// Usage: node src/model.js POLYCAB && node tools/authoring/POLYCAB.update-Q2FY27.js && node src/model.js POLYCAB
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'POLYCAB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'POLYCAB.json'), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'POLYCAB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const SEG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`POLYCAB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 16-Oct-2026).
const SRC = {
  ppt: { t: 'Polycab Q2FY27 earnings presentation, 15-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a940f987-41db-4848-8f35-4b6c8a8f5b47.pdf' },
  call: { t: 'Polycab Q2FY27 earnings call, 15-Oct-2026 (transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=77b6d277-0ffc-440d-ba8a-2bd9bc3dc43e.pdf' },
  bt: { t: 'Business Today, 16-Oct-2026 10:45 IST (Motilal Oswal, JM Financial post-results views)', url: 'https://www.businesstoday.in/markets/stocks/story/polycab-q2-brokerages-share-price-targets-firm-says-negligible-impact-of-ultratechs-entry-into-sector-561971-2026-10-16' },
  tb: { t: 'Trade Brains, 16-Oct-2026 16:32 IST (Jefferies, HSBC, CLSA, Macquarie post-results views; 16-Oct close)', url: 'https://tradebrains.in/indian-markets/is-polycab-a-buy-after-q2-results-heres-what-jefferies-hsbc-and-other-brokerages-have-to-say-12682115' },
  scr: { t: 'Screener.in quarterly results and price (consolidated)', url: 'https://www.screener.in/company/POLYCAB/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E path. For each segment, FY27E revenue (FY26 x (1 + g)) less
// Q1FY27 actual leaves Q2-Q4; spread evenly in YoY terms over the FY26 Q2-Q4 base; the segment EBIT margin for the
// remaining nine months is what makes the full year hit the FY27E margin given Q1. EBITDA = segment EBIT + D&A - corp
// (FY27E D&A less Q1 Rs103 cr, /3; corp Rs30 cr / 4). PAT = EBITDA - D&A + other income (FY27E less Q1 Rs105 cr, /3)
// - finance cost (FY27E Rs330 cr less Q1 Rs80 cr, /3), tax 25%; EPS after ~1.3% minorities on 15.06 cr shares.
const Q = Object.fromEntries(SEG.quarterly.map(q => [q.q, q]));
const segPath = (key, base, g, m, revK, resK) => {
  const fy = base * (1 + g / 100), q1 = Q.Q1FY27[revK], rest = fy - q1;
  const b9 = ['Q2FY26', 'Q3FY26', 'Q4FY26'].reduce((s, q) => s + Q[q][revK], 0), yoy = rest / b9 - 1;
  const mRest = (fy * m / 100 - Q.Q1FY27[resK]) / rest;
  const rev = Q.Q2FY26[revK] * (1 + yoy);
  return { rev, yoy: yoy * 100, m: mRest * 100, ebit: rev * mRest };
};
const est = {
  wc: segPath('wc', 25178.9, 24, 13.2, 'wcRev', 'wcRes'),
  fm: segPath('fm', 2069.3, 40, 6.0, 'fmRev', 'fmRes'),
  epc: segPath('epc', 1666.5, 15, 9.0, 'epcRev', 'epcRes'),
};
const F0 = M0.forecast.F;
est.rev = est.wc.rev + est.fm.rev + est.epc.rev - 30.7 / 4;
est.dep = (F0.dep[0] - 103) / 3;
est.ebitda = est.wc.ebit + est.fm.ebit + est.epc.ebit + est.dep - 30 / 4;
est.pbt = est.ebitda - est.dep + (F0.otherIncome[0] - 105) / 3 - (F0.interest[0] - 80) / 3;
est.pat = est.pbt * 0.75; est.eps = est.pbt * 0.74 / sh;

// Actuals (Rs crore; company figures in Rs million / 10). W&C revenue is consolidated revenue less FMEG and EPC
// (the presentation's segment table is an image; small eliminations ignored), W&C EBIT = its stated 14.2% margin.
const act = { rev: 9898.9, ebitda: 1422.5, pat: 990.0, eps: 64.86, oi: 88.4, fin: 93.6, fmRev: 993.1, fmM: 10.1, epcRev: 617.1, epcRes: 44.4, wcM: 14.2 };
act.wcRev = act.rev - act.fmRev - act.epcRev; act.epcM = act.epcRes / act.epcRev * 100;
const q1 = { rev: 8209.7, ebitda: 1136.2, pat: 796.7, eps: 52.07, wcRev: Q.Q1FY27.wcRev, wcM: Q.Q1FY27.wcRes / Q.Q1FY27.wcRev * 100, fmRev: Q.Q1FY27.fmRev, fmM: Q.Q1FY27.fmRes / Q.Q1FY27.fmRev * 100, epcRev: Q.Q1FY27.epcRev };
const ly = { rev: 6477.2, ebitda: 1020.7, pat: 693.0, eps: 45.54, wcRev: Q.Q2FY26.wcRev, wcM: Q.Q2FY26.wcRes / Q.Q2FY26.wcRev * 100, fmRev: Q.Q2FY26.fmRev, fmM: Q.Q2FY26.fmRes / Q.Q2FY26.fmRev * 100, epcRev: Q.Q2FY26.epcRev };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'W&C revenue (₹ cr)', a: act.wcRev, e: est.wc.rev, c: null, y: ly.wcRev, q: q1.wcRev, f: 'n0' },
    { k: 'W&C EBIT margin (%)', a: act.wcM, e: est.wc.m, c: null, y: ly.wcM, q: q1.wcM, f: 'pct', bp: true },
    { k: 'FMEG revenue (₹ cr)', a: act.fmRev, e: est.fm.rev, c: null, y: ly.fmRev, q: q1.fmRev, f: 'n0' },
    { k: 'FMEG EBIT margin (%)', a: act.fmM, e: est.fm.m, c: null, y: ly.fmM, q: q1.fmM, f: 'pct', bp: true },
    { k: 'EPC revenue (₹ cr)', a: act.epcRev, e: est.epc.rev, c: null, y: ly.epcRev, q: q1.epcRev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.ebitda / act.rev * 100, e: est.ebitda / est.rev * 100, c: null, y: ly.ebitda / ly.rev * 100, q: q1.ebitda / q1.rev * 100, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: act.pat / 1.19, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E segment revenue less Q1 actual, spread over Q2-Q4 at a constant YoY rate (W&C +${r1(est.wc.yoy)}%, FMEG +${r1(est.fm.yoy)}%, EPC +${r1(est.epc.yoy)}%), at the nine-month segment margins that deliver the FY27E margins (W&C ${r1(est.wc.m)}%, FMEG ${r1(est.fm.m)}%); PAT at 25% tax. W&C revenue = consolidated revenue less FMEG and EPC. No line-item consensus found: the PAT "consensus" is HSBC's estimate implied by its "~19% above our estimate" comment. PAT is reported (before ~₹13 cr minorities); EPS attributable.`,
  src: [SRC.ppt, SRC.call, SRC.scr, SRC.tb],
};

const ops = {
  verticals: [['Wires & Cables (revenue)', r1((act.wcRev / q1.wcRev - 1) * 100), r1((act.wcRev / ly.wcRev - 1) * 100)], ['FMEG (revenue)', r1((act.fmRev / q1.fmRev - 1) * 100), r1((act.fmRev / ly.fmRev - 1) * 100)], ['EPC (revenue)', r1((act.epcRev / q1.epcRev - 1) * 100), r1((act.epcRev / ly.epcRev - 1) * 100)], ['Consolidated revenue', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / ly.rev - 1) * 100)]],
  geos: [['Domestic W&C', null, 50], ['Exports (₹493 cr)', r1((493.1 / 267.1 - 1) * 100), r1((493.1 / 420.2 - 1) * 100)], ['W&C volume', null, 7], ['Wires volume', null, 10], ['Cables volume', null, 5]],
  kpis: [
    ['W&C volume growth YoY', 'Mid-to-high single digit', 'Low-to-mid single digit', 'Base: +18% volume in Q2FY26; wires early double digit, cables mid single digit'],
    ['Exports (% of revenue)', '5.0', '3.3', '₹493 cr; +17% YoY, +85% QoQ; 94 countries'],
    ['FMEG premium mix', 'Fans ~33%, lights ~38%', '–', 'Seventh straight profitable quarter; solar the largest category'],
    ['EPC EBIT (₹ cr) / margin', '44 / 7.2%', '34 / 11.0%', 'Order book ~₹9,000-10,000 cr (BharatNet, RDSS)'],
    ['Net cash (₹ cr)', '4,520', '3,990', 'Sep-25: ₹2,942 cr'],
    ['Average net working capital (days)', '11', '15', 'LC-funded purchases; long-run range 45-50 days'],
    ['Finance cost (₹ cr)', '94', '80', 'Mostly interest on LCs and bill discounting'],
    ['Capex (₹ cr)', '292', '317', 'H1 ₹609 cr; EHV plant now FY28'],
    ['A&P spend (₹ cr)', '41', '33', ''],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Aditya Nathany, Head of IR', 'We delivered a volume growth of mid-to high single-digit range on top of a strong base from the corresponding quarter last year, demonstrating the underlying strength of demand. Within the portfolio, wires continued to outpace cables in terms of growth.', 'call'],
  ['Aditya Nathany, Head of IR', 'You would also note the fact that copper prices have also been very high of late in this quarter as well. So that\'s also kind of helping us on an absolute basis.', 'call'],
  ['Aditya Nathany, Head of IR', 'We would be happy to operate at a higher end of the guidance that we\'ve given. But ... there are different periods of years where fluctuations will happen, and that is the reason why we stick to our long-term guidance for FY30.', 'call'],
  ['Aditya Nathany, Head of IR (on a pricing response to UltraTech)', 'Nothing as of now. ... We are moving ahead with our plan.', 'call'],
  ['Aditya Nathany, Head of IR', 'Q3, definitely last year ... we had a very high base. Around 40%, 45% of growth that we registered in last year. So that base is going to be high in third quarter.', 'call'],
  ['Aditya Nathany, Head of IR', 'Over the longer term, I believe we would end up in that kind of a range of 8% to 10% of the EBITDA margin. Today, we are already at an EBIT margin of 10.1%, which is very high.', 'call'],
  ['Aditya Nathany, Head of IR', 'We are expecting the EHV plant to now commission somewhere in FY 2028.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')), sg = k => A.segments.find(s => s.key === k);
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
    ['W&C revenue growth (%)', [24, 16, 15], sg('wc').growth],
    ['W&C EBIT margin (%)', [13.2, 12.8, 12.6], sg('wc').marginPct],
    ['FMEG revenue growth (%)', [40, 22, 20], sg('fm').growth],
    ['FMEG EBIT margin (%)', [6.0, 6.5, 7.0], sg('fm').marginPct],
    ['Finance cost (₹ cr)', [330, 360, 390], A.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside), rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'POLYCAB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Copper and solar carry Q2 far past our path; EPS up 8-11%, target to ₹7,800, still SELL at 27.5x',
  verdict: `A large beat: revenue ${Math.round((act.rev / est.rev - 1) * 100)}% and EBITDA ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path. We raise FY27-29E EPS by ${Math.round((ne[0] / oe[0] - 1) * 100)}% / ${Math.round((ne[1] / oe[1] - 1) * 100)}% / ${Math.round((ne[2] / oe[2] - 1) * 100)}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} that is ${up}% downside, just inside SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+53% YoY, +21% QoQ) against our ₹${n0(est.rev)} cr. W&C +47% (domestic +50%) on mid-to-high single-digit volume: the rest is copper, up 40-45% on average in H1. FMEG +124% to ₹993 cr, solar again the driver; EPC +53%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 14.4% (+60 bp QoQ, -140 bp YoY on a Q2FY26 EPC one-off). W&C EBIT margin 14.2% (our path ${r1(est.wc.m)}%), FMEG a first double-digit 10.1% (our path ${r1(est.fm.m)}%). PAT ₹${n0(act.pat)} cr (+43% YoY), ${Math.round((act.pat / est.pat - 1) * 100)}% above our path and ~19% above HSBC.`,
    'Balance sheet stronger still: net cash ₹4,520 cr, average working capital 11 days (LC-funded copper buying; to normalise to 45-50 days). EHV plant slips to FY28.',
    `What changed: FY27E W&C growth to +31% (was +24%) and FMEG to +70% (was +40%), margins up 50 bp (W&C) and 250 bp (FMEG) for FY27E. The multiple stays 27.5x Sep-28E: the beat is mostly metal prices and a peak-margin quarter, and Q3 meets a +53% W&C base. TP ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): every broker we found is above ₹9,200.`,
  ],
  results, ops, quotes,
  view: [
    'We were wrong on the size of FY27: the initiation assumed metal prices would ease after the July price cut, and that FMEG margins of 8% in Q1 would fall back to ~5% for the rest of the year. Instead copper rose ~6% QoQ, Polycab passed it through within a fortnight (wires) to a month (cables), and FMEG reached 10.1%. Volume was healthy but not exceptional: mid-to-high single digit, wires ahead of cables, channel ahead of institutional.',
    'We now model FY27E revenue of ₹' + n0(F.sales[0]) + ' cr (+' + r1(F.salesGrowth[0]) + '%), with H2 W&C +22% and FMEG +50% on a much tougher base (Q3FY26 W&C +53%). We cut FY28E W&C growth to +14% (was +16%): copper is held flat, so the higher FY27 base costs growth, and EHV comes in FY28. Margins: W&C 13.7% / 13.2% / 12.9% and FMEG 8.5% / 8.0% / 8.5% for FY27-29E, above the initiation but below Q2: management itself keeps the 11-13% W&C and 8-10% FMEG EBITDA guidance for FY30, and UltraTech and Adani are entering house wires.',
    'The thesis is intact: an excellent operator priced for more than its earnings support. The beat lifts EPS, not our view of what a cable maker\'s earnings at peak metal prices and peak margins are worth. The street values Polycab at 35-40x forward EPS; we stay at 27.5x (own history, sector de-rating).',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged (27.5x P/E on Sep-28E EPS, derived at initiation from Polycab's own forward-P/E median since 2021 and the sector's move against its five-year median). Sep-28E EPS rises to ₹${r1(pe.metric)} from ₹262.7. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% against the 16-Oct-2026 close of ₹${n0(M.price.last)}: below the -5% line, so SELL is retained, but only just; a 2% fall in the share price would make it a HOLD. Post-results broker targets run from ₹9,200 (JM Financial, Add, cut from ₹9,550) to ₹11,040 (Jefferies, Buy), with Motilal Oswal at ₹10,600 (40x FY28E), HSBC ₹10,550, CLSA ₹10,240 and Macquarie ₹10,156; our target is below all of them.`,
    scen: [['Bear', SC.bear.tp, '21x: copper falls, house-wire price war, W&C margin ~11.5%'], ['Base', V.tp, '27.5x Sep-28E'], ['Bull', SC.bull.tp, '31x: cables 15-18% volume, exports recover, FMEG holds ~10%']],
  },
  risks: [
    'Upside risk to our SELL: copper stays high or rises further (revenue and absolute margins rise with it), and the market keeps paying 35-40x.',
    'Margins hold at Q2 levels (W&C 14%+, FMEG 10%) for longer than we model if wires and channel keep outgrowing cables and institutional.',
    'Solar (PM Surya Ghar) keeps doubling FMEG; EPC execution on BharatNet/RDSS is lumpy either way.',
    'Downside: a copper fall cuts revenue and invites inventory losses; UltraTech and Adani price aggressively in house wires; Q3 faces a +53% W&C base.',
    'Asier Metals insolvency appeal: NCLAT has stayed the admission and reserved its order (management expects no material impact).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results, earnings presentation and earnings call, results-day news and broker summaries of 16-Oct, and the 16-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`POLYCAB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; WC ${Math.round(act.wcRev)}`);
