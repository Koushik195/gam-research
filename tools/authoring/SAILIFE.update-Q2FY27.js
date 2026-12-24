// Sai Life Sciences Q2FY27 results update (dated 6-Nov-2026, the trading day after the board approved results on
// 5-Nov-2026; the earnings call was held on 6-Nov-2026 at 11:00 IST). Writes data/raw/SAILIFE/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/SAILIFE.json; the old estimates
// are the initiation's, from history.json. Usage: node src/model.js SAILIFE && node tools/authoring/SAILIFE.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SAILIFE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SAILIFE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`SAILIFE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 6-Nov-2026). The deck was filed with the exchanges at 00:07 IST on 6-Nov; the call
// was held on 6-Nov at 11:00 IST (transcript filed 12-Nov-2026: cite the call date).
const SRC = {
  deck: { t: 'Sai Life Sciences Q2FY27 investor presentation (dated 5-Nov-2026, filed with NSE/BSE 6-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/15530947-ecd4-4f8d-99b5-3d59b47f1e78.pdf' },
  call: { t: 'Sai Life Sciences Q2FY27 earnings call, 6-Nov-2026 11:00 IST (transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/89557f77-2b3c-497b-99e7-f2bb3b3a05cf.pdf' },
  news: { t: 'Indian Pharma Post, results-day report (6-Nov-2026)', url: 'https://www.indianpharmapost.com/news/lite/sai-life-sciences-posts-23-revenue-growth-in-q2-fy27-as-ebitda-margin-holds-at-28-22350' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, forex in other income) and daily closing price', url: 'https://www.screener.in/company/SAILIFE/consolidated/' },
};

// GAM's implied Q2 estimate = the path stated in the initiation (assumptions._revenueWhy / _marginWhy, 30-Sep-2026):
// FY27E revenue Rs2,561 cr needs Q2-Q4 of ~Rs2,007 cr, +18.4% on Rs1,695 cr a year earlier; applied evenly to Q2FY26's
// Rs537 cr. EBITDA margin 28.0% (FY27E, Screener basis). Below EBITDA a quarter of FY27E other income (Rs11.7 cr),
// interest (Rs60.1 cr) and depreciation (Rs192 cr); tax 25.2%; 21.18 cr shares.
const est = { rev: 537 * 2007 / 1695 };
est.ebitda = est.rev * 0.28; est.pat = (est.ebitda + 11.69 / 4 - 60.08 / 4 - 192 / 4) * (1 - 0.252); est.eps = est.pat / 21.18;
const act = { rev: 659, ebitda: 186, pat: 98, eps: 4.63, oi: 4, int: 11, dep: 48, pbt: 131, cdmo: 20, cro: 28 };
const q1 = { rev: 554, ebitda: 148, pat: 73, eps: 3.45 };
const q2fy26 = { rev: 537, ebitda: 146, pat: 84, eps: 4.0 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (Q2-Q4 revenue +18.4% YoY to reach FY27E ₹2,561 cr; EBITDA margin 28.0%; a quarter of FY27E other income, interest and depreciation; tax 25.2%). EBITDA on Screener\'s basis (forex in other income): the company reports ₹187 cr (28.4%) including a ₹1 cr forex gain. No pre-results consensus was found on public sources.',
  src: [SRC.deck, SRC.scr],
};

const ops = {
  verticals: [['CDMO (development + manufacturing)', act.cdmo, null], ['CRO (discovery)', act.cro, null], ['Total revenue', 23, 17]],
  geos: [],
  kpis: [
    ['CDMO / CRO revenue mix (%)', '64 / 36', '62 / 38 (H1)', 'Q2 CDMO ~₹422 cr, CRO ~₹237 cr (mix x revenue)'],
    ['Material margin (%)', '73.4', '73.8', 'Q2FY26: 73.9%; Middle East-driven solvent costs being passed through'],
    ['Employee cost (% of revenue)', '30.0', '32.5', '₹198 cr; headcount 4,400+'],
    ['Capacity utilisation (%)', '67', '65', 'Plant "full" at 70-75% (CFO)'],
    ['Capex (₹ cr)', '358', '263', 'H1 ₹621 cr; FY27 guide ₹1,100-1,300 cr reiterated'],
    ['Gross borrowings (₹ cr)', '448', '96 (Mar-26)', 'Capex now debt-funded; cash and investments ₹107 cr'],
    ['Late-phase / commercial molecules', '14 / 34', '14 / 33', 'One added to late phase, one moved to commercial'],
    ['Strategic integrated large-pharma engagements', '2', '1', 'First fully functional in Q3; talks with a few more'],
  ],
  src: [SRC.deck, SRC.call],
};
ops.note = 'Segment growth is YoY (Q2 and H1); Sai does not disclose quarterly segment revenue in rupees, so the Q2 split is the deck mix applied to revenue. Previous column = Q1FY27 unless stated.';

const quotes = [
  ['Siva Chittor, Whole-time Director & CFO', 'For Q2 FY27, our revenues grew by 23% year-on-year, with the CDMO business growing by 20% and the CRO business growing by 28%.', 'call'],
  ['Siva Chittor, Whole-time Director & CFO', 'The expanded small molecule manufacturing capacity at Bidar, of around 220 KL, is now ready ... expected to be revenue accretive in the current year.', 'call'],
  ['Siva Chittor, Whole-time Director & CFO', 'The commissioning of the additional capacity of 225 KL is now expected to be available by early Q3 of fiscal \'28 ... we do not expect this change in timelines to affect our ability to meet our revenue commitments in fiscal \'28.', 'call'],
  ['Siva Chittor, Whole-time Director & CFO', 'We have seen a modest increase in raw material costs, particularly certain solvents and chemicals, arising from the ongoing Middle East situation ... We are also working with customers to recover these incremental costs.', 'call'],
  ['Krishna Kanumuri, MD & CEO', 'Building on this success this quarter, we have converted another large pharma relationship into a similar strategic engagement.', 'call'],
  ['Siva Chittor, Whole-time Director & CFO', 'Without getting into the number, I would say that the visibility is good, and we expect to have a stronger quarter.', 'call'],
  ['Siva Chittor, Whole-time Director & CFO', 'The only commitment we\'ve given to the market is we will not starve the business of capex, and if we need to come back to the market or take debt, we will do both of it.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ig = A.businessLines.growth;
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
    ['CDMO revenue growth (%)', [14, 19, 18], ig.cdmo],
    ['CRO revenue growth (%)', [22, 19, 17], ig.cro],
    ['Capex (₹ cr)', [1200, 900, 700], A.capex],
  ],
};

const pct = (a, b) => (a / b - 1) * 100;
const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'SAILIFE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A clean beat on growth, margin as modelled; the stock has run far ahead of earnings. Estimates up ~2-3%, SELL retained',
  verdict: `Beat: revenue +23% YoY was ${r1(pct(act.rev, est.rev))}% above our path, margin in line, PAT ${r1(pct(act.pat, est.pat))}% above. We raise FY27-29E EPS by ${r1(pct(ne[2], oe[2]))}-${r1(pct(ne[0], oe[0]))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after a ${Math.round(pct(M.price.last, prev.price))}% rise since initiation the stock at ₹${n0(M.price.last)} is ${Math.abs(up)}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+23% YoY, +19% QoQ) vs our ₹${n0(est.rev)} cr: CRO +28% (two large-pharma integrated discovery programmes, biotech enquiries reviving), CDMO +20% after Q1's +6%. H1 revenue ₹1,213 cr, +17%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Screener basis; company 28% incl. forex): in line with our 28.0%; up ~${Math.round((mg(act) - mg(q2fy26)) * 10) * 10} bp YoY and ~${Math.round((mg(act) - mg(q1)) * 10) * 10} bp QoQ on operating leverage despite a lower material margin (73.4% vs 73.9%; Middle East solvent costs). The company-basis margin fell from 29% as forex gains dropped from ₹10 cr to ₹1 cr. PAT ₹${act.pat} cr (+17% YoY), ${r1(pct(act.pat, est.pat))}% above our path on lower interest.`,
    'Capacity: the first new ~220-225 KL Bidar block is ready (final quality trials; revenue accretive in FY27); the second slips to early Q3FY28. Capex ₹621 cr in H1, borrowings up to ~₹448 cr from ₹96 cr at Mar-26.',
    `What changed: we lift FY27E CRO growth to 25% (22%) and CDMO to 15% (14%), trim FY28E CDMO to 18% (19%) for the later second block. Margin, capex and the 29x Sep-28E EV/EBITDA multiple unchanged; target +${r1(pct(V.tp, prev.tp))}% to ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the one doubt of our initiation, the weak Q1 CDMO print (+6%): CDMO grew 20% and both businesses are now running at or above the 15-20% guidance, with H2 guided stronger again. The integrated large-pharma model is gaining traction (a second strategic engagement, two integrated discovery programmes), which supports durability of growth more than its size in FY27.',
    `Earnings move only modestly. We raise FY27E revenue by ${r1(pct(F.sales[0], old.sales[0]))}% to ₹${n0(F.sales[0])} cr (H2 +20% YoY, in line with management's "stronger second half") and FY28-29E by ${r1(pct(F.sales[1], old.sales[1]))}% / ${r1(pct(F.sales[2], old.sales[2]))}%; the second Bidar block's delay caps FY28 CDMO at 18%. The margin stays at 28.0% / 28.5% / 29.0%: Q2's 28.2% is what we had, raw-material inflation offsets operating leverage near term, and new blocks carry start-up costs.`,
    `The valuation case is unchanged and stronger: the stock rose ~12% on results day (₹1,594.5 to ₹${n0(M.price.last)}) and ${Math.round(pct(M.price.last, prev.price))}% since our 30-Sep initiation, against a ~${r1(pct(ne[1], oe[1]))}% rise in FY28E EPS. At ₹${n0(M.price.last)} Sai trades at ~${r1((M.price.last * sh + (ev.mult * ev.metric - ev.value * sh)) / ev.metric)}x Sep-28E EV/EBITDA, above even our 32.5x bull multiple. Debt-funded capex (₹1,100-1,300 cr in FY27) also lifts interest and depreciation ahead of the revenue it supports.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (29x Sep-28E EV/EBITDA: Sai's median one-year-forward EV/EBITDA since Jul-2025 adjusted for the pharma peer re-rating, derived at initiation) and roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 6-Nov-2026 close of ₹${n0(M.price.last)}. The house rule (SELL below -5%) gives SELL; even the bull case (₹${n0(SC.bull.tp)}) is below the price.`,
    scen: [['Bear', SC.bear.tp, '27.5x: a large customer destocks (FY25 repeat), growth -6 pts, margin back to ~25-26%'], ['Base', V.tp, '29x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '32.5x: late-phase conversions and integrated deals, growth +4 pts, margin to 30%']],
  },
  risks: [
    'Upside risk to our SELL: integrated large-pharma engagements scale faster than modelled, or the market keeps paying a scarcity premium for Indian CRDMOs (China-related US legislation).',
    'Upside risk: new modalities (peptides, ADCs) and the Choutuppal greenfield add a second growth leg earlier than FY29.',
    'Downside: customer concentration (largest ~12%), a destocking cycle as in FY25, or a late-phase molecule failing.',
    'Downside: new capacity ramps slowly while people and depreciation costs are already incurred; raw-material inflation not recovered.',
    'Downside: balance sheet: capex is now debt-funded (borrowings ₹448 cr at Sep-26) and an equity raise is not ruled out.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the results approved on 5-Nov-2026, the investor presentation, the 6-Nov-2026 earnings call, results-day news, and the 6-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SAILIFE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
