// BANKBARODA Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results, media meet
// and analyst meet). Writes data/raw/BANKBARODA/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/BANKBARODA.json; old estimates are the initiation's
// (public/frozen/BANKBARODA.json, the model as published on 30-Sep-2026). Consolidated, as in the initiation.
// Usage: node src/model.js BANKBARODA && node tools/authoring/BANKBARODA.update-Q2FY27.js && node src/model.js BANKBARODA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BANKBARODA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BANKBARODA.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'BANKBARODA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`BANKBARODA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (O.meta.asOf !== '2026-09-30') throw new Error('public/frozen/BANKBARODA.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios;
const OF = O.forecast.F, OV = O.forecast.dcf;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 2-Nov-2026 close). The media-meet and analyst-meet transcript was filed on 4-Nov-2026;
// the meets were held (and webcast) on 30-Oct-2026, so remarks are cited to the meet date.
const SRC = {
  ppt: { t: 'Bank of Baroda Q2FY27 investor presentation (BSE/NSE filing, 30-Oct-2026): standalone and consolidated P&L, deposits, advances, asset quality, capital', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/2f0cf06a-4ebf-433e-a2bc-f47e7695519b.pdf' },
  meet: { t: 'Bank of Baroda Q2FY27 media meet and analyst meet, 30-Oct-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/85870c15-2f92-4e79-9006-9b0332a36de5.pdf' },
  bt: { t: 'Business Today, 2-Nov-2026 14:00 IST (Axis Securities, JM Financial post-results views; share price move)', url: 'https://www.businesstoday.in/markets/stocks/story/bank-of-baroda-shares-rise-over-5-jm-financial-upgrades-to-buy-565123-2026-11-02' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price', url: 'https://www.screener.in/company/BANKBARODA/consolidated/' },
};

// Q2FY27 actual (consolidated, Screener basis: other income before associates; PAT before minorities, after the
// share of associates) vs our implied Q2 estimate. GAM's Q2 estimate = the initiation's FY27E less Q1FY27 actual,
// spread over Q2-Q4: NII grows at the constant QoQ rate q that makes Q2+Q3+Q4 equal FY27E NII less Q1 (₹13,814 cr);
// other income ex-associates (FY27E ₹18,950 cr less ~₹1,050 cr associates), opex and provisions are one-third each
// of FY27E less Q1; tax 25.2%; associates one-third of the FY27E remainder, added after tax. No consensus was found.
const q1 = { nii: 13814, oi: 522, opex: 9433, prov: 2697, pat: 1839, eps: 3.45, assoc: 267 };
const rest = OF.nii[0] - q1.nii;
let q = 1.03; for (let i = 0; i < 60; i++) q = q - (q1.nii * (q + q * q + q * q * q) - rest) / (q1.nii * (1 + 2 * q + 3 * q * q));
const est = { nii: q1.nii * q, oi: (OF.otherIncome[0] - 1050 - q1.oi) / 3, opex: (OF.opex[0] - q1.opex) / 3, prov: (OF.provisions[0] - q1.prov) / 3, assoc: (1050 - q1.assoc) / 3 };
est.ppop = est.nii + est.oi - est.opex; est.pat = (est.ppop - est.prov) * (1 - 0.252) + est.assoc; est.eps = est.pat * 0.992 / OF.shares;
const act = { nii: 37021 - 22660, oi: 8763, opex: 10450, prov: 3407, pat: 6792, eps: 13.03, nse: 3681 };
act.ppop = act.nii + act.oi - act.opex;
const y = { nii: 33318 - 20191, oi: 5116, opex: 9750, prov: 1798, pat: 5181, eps: 9.93 }; // Q2FY26
y.ppop = y.nii + y.oi - y.opex; q1.ppop = q1.nii + q1.oi - q1.opex;
const avgAdv = (1440458 + 1524547) / 2;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: 'Q2 incl. ~₹3,680 cr NSE stake gain; Q1 net of the ₹5,680 cr NMC settlement' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'PPOP (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: y.ppop, q: q1.ppop, f: 'n0' },
    { k: 'PPOP ex-NSE gain (₹ cr)', a: act.ppop - act.nse, e: est.ppop, c: null, y: y.ppop, q: q1.ppop + 5680, f: 'n0', note: 'Q1 before the NMC charge' },
    { k: 'Provisions (₹ cr)', a: act.prov, e: est.prov, c: null, y: y.prov, q: q1.prov, f: 'n0', note: 'Incl. ~₹1,600 cr prudential/contingency' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Global NIM, standalone (%)', a: 2.74, e: 2.77, c: null, y: 2.96, q: 2.77, f: 'n2', bp: true, note: 'GAM est. = Q1 level' },
    { k: 'Gross NPA, standalone (%)', a: 1.78, e: null, c: null, y: 2.16, q: 1.99, f: 'n2', bp: true },
    { k: 'Credit cost, annualised (%)', a: act.prov * 4 / avgAdv * 100, e: est.prov * 4 / avgAdv * 100, c: null, y: y.prov * 4 / 1270000 * 100, q: q1.prov * 4 / 1434000 * 100, f: 'n2', bp: true, note: 'Consolidated provisions ÷ avg advances' },
  ],
  note: `Consolidated (Screener basis): other income excludes the share of associates; PAT is before minorities and after associates (₹153 cr in Q2); EPS as reported. GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual over Q2-Q4 (NII +${r1((q - 1) * 100)}% QoQ; other income, opex and provisions one-third each), tax 25.2%. The ~₹3,680 cr NSE gain (₹1,349 cr realised plus revaluation; standalone operating profit ₹11,430 cr, ₹7,749 cr without it) was not in our path. No pre-results consensus was found. For opex, provisions, GNPA and credit cost a negative variance is good.`,
  src: [SRC.ppt, SRC.scr, SRC.meet],
};

// Operating metrics. The page's two small tables are labelled for IT services; here they carry standalone
// advances by segment (left: QoQ, YoY) and deposits (right).
const ops = {
  verticals: [
    ['Retail advances (organic)', 4.6, 18.6],
    ['  of which home / auto loans', 3.9, 14.6],
    ['Agriculture', 5.2, 19.0],
    ['MSME', 7.3, 21.3],
    ['Corporate', -0.3, 6.3],
    ['Domestic gross advances', 3.2, 13.5],
    ['International gross advances', 22.0, 39.7],
    ['Global gross advances', 6.7, 18.3],
  ],
  geos: [
    ['Domestic CASA', 3.5, 10.4],
    ['Domestic term deposits', 9.7, 20.5],
    ['  of which retail term deposits', 3.0, 7.6],
    ['Bulk deposits (incl. CDs)', -1.8, 14.5],
    ['Global deposits', 6.8, 16.4],
  ],
  kpis: [
    ['Global NIM (%)', '2.74', '2.77', 'H1 2.76%; guidance 2.75-2.95%, "upward bias" in H2'],
    ['Yield on advances / cost of deposits, global (%)', '7.41 / 4.91', '7.37 / 4.87', 'Repo hike on 5-Oct resets 38% of the book'],
    ['Domestic CASA ratio (%)', '36.37', '37.72', '−205 bp YoY'],
    ['BOB Legend FCNR(B) deposits', '₹77,270 cr', '–', 'US$8.08 bn mobilised; ₹60,527 cr self-leveraged loans'],
    ['Slippage ratio / credit cost, standalone (%)', '0.69 / 0.55', '0.91 / 0.29', 'Credit cost 0.18% before prudential provisions'],
    ['GNPA / NNPA (%)', '1.78 / 0.37', '1.99 / 0.50', 'GNPA ₹26,897 cr; write-offs ₹1,840 cr'],
    ['PCR incl. / excl. TWO (%)', '94.65 / 79.48', '93.28 / 75.07', ''],
    ['CRAR / CET1, standalone (%)', '16.61 / 14.20', '–', 'Consolidated CET1 capital ₹1,55,744 cr'],
    ['Cost-to-income, standalone (%)', '42.6', '49.2', 'NSE-inflated; management norm below 50%'],
    ['RoA, standalone (%)', '1.26', '0.25', 'Q1 hit by the NMC settlement'],
  ],
  src: [SRC.ppt, SRC.meet],
};

const quotes = [
  ['Dr Debadatta Chand, MD & CEO', 'If you exclude the entire impact of the NSE on the profitability, still the operating profit is strong at INR 7,749 crores.', 'meet'],
  ['Dr Debadatta Chand, MD & CEO', 'We have almost made INR 1300 crore of prudential provisioning on the NPA and bad debt, need-based prudential provisioning, considering our roadmap for ECL migration.', 'meet'],
  ['Dr Debadatta Chand, MD & CEO', 'As far as credit growth is concerned, we had given a full year guidance of 12 to 14% last time. We are upsizing that guidance from 12-14% to 13-15%.', 'meet'],
  ['Dr Debadatta Chand, MD & CEO', 'The repo has been increased from 5th October and my 38% of the book, which is linked to the repo, has been reset at a higher ... rate of interest of quarter percent.', 'meet'],
  ['Dr Debadatta Chand, MD & CEO', 'For Q3, Q4, we will continue to have a ROA above 1% ... On a full year basis, we will try to be near to 1%.', 'meet'],
  ['Dr Debadatta Chand, MD & CEO', 'Gross we expect the credit cost can go up to the extent of 30-35 bps and net we can expect between 20-25 bps.', 'meet'],
  ['JM Financial (upgrade to Buy, via Business Today)', 'Since our downgrade to ADD in January 2026, the stock has corrected 20%, making valuations attractive.', 'bt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation model (public/frozen/BANKBARODA.json), new = this build.
const oe = OF.eps, ne = F.eps;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: OF.nii, neu: F.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', old: OF.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PPOP (₹ cr)', old: OF.ppop.map((v, i) => v + OF.otherIncome[i]), neu: F.ppop.map((v, i) => v + F.otherIncome[i]), f: 'n0' },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'BVPS (₹)', old: OF.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: OF.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Net advances growth (%)', OF.aumGrowth, F.aumGrowth],
    ['Interest earned / avg advances (bp)', OF.yieldOnAum.map(v => v * 100), F.yieldOnAum.map(v => v * 100)],
    ['Cost of funds (bp)', OF.costOfFunds.map(v => v * 100), F.costOfFunds.map(v => v * 100)],
    ['Credit cost (bp)', OF.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
  ],
};

const m = k => V.blend.methods.find(x => x.key === k), pb = m('pb'), jpb = m('jpb'), ri = m('ri'), pe = m('pe');
const opb = OV.blend.methods.find(x => x.key === 'pb');
const up = r1(V.upside);
const out = {
  symbol: 'BANKBARODA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'NSE gain pays for an ECL buffer; core a touch light, growth guidance raised. Target ₹280 kept, HOLD on the rally',
  verdict: `A clean beat on the headline (PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr), but most of it is the ~₹3,680 cr NSE gain, almost half of which went into prudential provisions; PPOP without it was ${Math.abs(chg(act.ppop - act.nse, est.ppop))}% short of our path. We raise FY27E EPS by ${chg(ne[0], oe[0])}% and leave FY28-29E unchanged; target ₹${n0(V.tp)} (unchanged). The stock has risen ${Math.round((M.price.last / prev.price - 1) * 100)}% since our initiation, so at ₹${M.price.last} the upside is ${up}%: HOLD (was BUY).`,
  takeaways: [
    `NII ₹${n0(act.nii)} cr (+${chg(act.nii, y.nii)}% YoY, +${chg(act.nii, q1.nii)}% QoQ), ${chg(act.nii, est.nii)}% vs our path. Global NIM slipped 3 bp QoQ to 2.74% (below the 2.75-2.95% guidance) as deposits (+16.4% YoY, helped by US$8.1 bn of BOB Legend FCNR(B) money) outran loans; the 5-Oct repo hike reprices 38% of the book upward from Q3.`,
    `Other income ₹${n0(act.oi)} cr includes ~₹3,680 cr from the NSE stake (₹1,349 cr realised, the rest revaluation). Without it PPOP was ₹${n0(act.ppop - act.nse)} cr, ${chg(act.ppop - act.nse, est.ppop)}% vs our path; opex +${chg(act.opex, y.opex)}% YoY. Management used the gain to make ~₹1,600 cr of prudential and contingency provisions ahead of ECL.`,
    'Asset quality is clean: slippage 0.69% (guidance 1-1.25%), credit cost 0.18% before the prudential provisions, GNPA 1.78% / NNPA 0.37%, PCR 94.7% incl. write-offs, SMA-1/2 0.06%. CRAR 16.61%.',
    `What changed: loan growth guidance raised to 13-15% (deposits 11-13%), RoA "above 1%" in H2. We raise FY27E loan growth to 15%, yields by 10 bp, cost of funds by 5-8 bp and other income by ₹${n0(F.otherIncome[0] - OF.otherIncome[0])} cr (NSE), and cut FY27E credit cost to ${F.creditCost[0]}%. FY28-29E EPS ${chg(ne[1], oe[1])}% / ${chg(ne[2], oe[2])}%: ECL still lifts credit cost from FY28E. P/B method and 0.7x multiple unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was a cheap, well-capitalised PSU bank whose FY27 was dented by the NMC settlement and whose FY28 would carry ECL. Q2 supports it: core earnings power (₹7,700-8,100 cr of standalone operating profit a quarter) is intact, asset quality is the best in a decade, and growth is above guidance. The bank chose to bank the NSE windfall as an ECL buffer rather than profit, which we read as prudent and as de-risking the FY28E transition we already model.',
    `Margins are the soft spot. NIM fell to 2.74% while the bank raised costly term and FCNR(B) deposits faster than loans (domestic CASA ratio down 205 bp YoY). The repo hike and corporate re-pricing should lift H2 margins, but deposit costs will follow; we add 10 bp to yields and 5-8 bp to funding costs, a small net gain. FY27E PAT rises to ₹${n0(F.pat[0])} cr (was ₹${n0(OF.pat[0])} cr) on the NSE gain, faster growth and lower H1 provisions; FY28E ₹${n0(F.pat[1])} cr is unchanged (was ₹${n0(OF.pat[1])} cr) as the higher ECL-era credit cost (0.88%) stays.`,
    `Our FY27E ROE is now ${r1(F.roe[0])}% (was ${r1(OF.roe[0])}%) and FY28-29E ${r1(F.roe[1])}% / ${r1(F.roe[2])}% on consolidated book: below management's 15-16% (standalone, lower book). We do not capitalise the 0.2% core credit cost of H1. The rating moves to HOLD only because the stock rose: our value is unchanged.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E consolidated BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `(ROE ${AS.valuation.sustainableRoe} − g ${AS.valuation.g}) ÷ (Ke ${r1(V.ke)} − g), Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 0.7x one-year-forward P/B (own median since Apr-2021 × the PSU-bank set's move) on Sep-28E consolidated book, which rises ~1% to ₹${r1(pb.metric)}. One quarter of evidence does not move the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 2-Nov-2026 close of ₹${M.price.last} (+2.7% on the day from ₹238.60 on 30-Oct; +${Math.round((M.price.last / prev.price - 1) * 100)}% since our 30-Sep initiation at ₹${prev.price}). Post-results targets we saw by 2-Nov: JM Financial ₹280 (upgraded to Buy), Axis Securities ₹290 (Buy); ours sits at the low end because the street values the standalone adjusted book at ~0.9x, we value consolidated book on the stock's own forward P/B history.`,
    scen: [['Bear', SC.bear.tp, '10-11% loan growth, funding costs +10 bp, ECL and a corporate cycle lift credit cost ~30 bp; ROE 11%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, 'Loan growth 17%, H2 NIM to the top of 2.75-2.95%, ECL absorbed by the buffers; 0.8x, ROE 14.5%']],
  },
  risks: [
    'Upside: H2 NIM moves to the top of the guided range on the repo reset, and the ECL buffer keeps FY28E credit cost near 0.6%.',
    'Deposits: FCNR(B) and bulk money fund growth while CASA share falls; funding costs could rise faster than loan yields in a hiking cycle.',
    'ECL transition (~₹12,500 cr one-time on management\'s thumb rule, ~₹2,500 cr floating held): a harsher final rule or P&L route lowers FY28E.',
    'Treasury: the Q2 revaluation gain reverses if bond and equity markets fall (management made a ₹300 cr contingency provision for this).',
    'PSU-bank risks: wage revision, directed lending, an ₹8,500 cr equity raise by Mar-2028 (not modelled).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and investor presentation, the media and analyst meets held that day, post-results broker views reported on 2-Nov, and the 2-Nov NSE closing price (Screener.in daily series). No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BANKBARODA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NII ${Math.round(est.nii)} vs ${act.nii}, PPOP ${Math.round(est.ppop)} vs ${act.ppop} (ex-NSE ${act.ppop - act.nse}), prov ${Math.round(est.prov)} vs ${act.prov}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${ne.map((v, i) => chg(v, oe[i])).join('/')}`);
