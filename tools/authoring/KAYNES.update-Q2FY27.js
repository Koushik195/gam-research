// KAYNES Q2FY27 results update (dated 16-Nov-2026, the first trading day after the results approved by the board on Saturday
// 14-Nov-2026; presentation filed 15-Nov-2026; earnings call 16-Nov-2026 08:30 IST). Writes data/raw/KAYNES/research/updates/Q2FY27.json,
// read by public/update.html. New estimates/target/scenarios come from data/models/KAYNES.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js KAYNES && node tools/authoring/KAYNES.update-Q2FY27.js && node src/model.js KAYNES
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KAYNES', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KAYNES.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`KAYNES model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 16-Nov-2026 close). The board approved the results on Saturday 14-Nov-2026; the presentation was
// filed on 15-Nov-2026; the call was held at 08:30 IST on 16-Nov-2026 (transcript filed 20-Nov-2026: cited by the call date).
const SRC = {
  ppt: { t: 'Kaynes Technology Q2FY27 investor presentation, filed with BSE/NSE 15-Nov-2026 (P&L, balance sheet, cash flow; Q2/H1FY26 restated)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=32e938f1-a9e8-4747-b689-93dbd2177efb.pdf' },
  call: { t: 'Kaynes Technology Q2FY27 earnings call, 16-Nov-2026 08:30 IST (hosted by Emkay; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4ae9981d-2a6b-4fe2-a66c-a098af4d27e4.pdf' },
  tb: { t: 'Trade Brains, 16-Nov-2026 11:00 IST (stock -18% intraday; JPMorgan Neutral ₹3,150, CLSA Hold ₹3,580)', url: 'https://tradebrains.in/indian-markets/kaynes-technology-stock-crashes-18-in-todays-trading-session-heres-why-12812708' },
  bnt: { t: 'Business News Today, 16-Nov-2026 (results approved 14-Nov-2026; Vishay binding term sheet of 12-Nov-2026: US$56.4 m for 49% of Kaynes Semicon)', url: 'https://business-news-today.com/kaynes-technology-q2-profit-falls-66-as-56-4m-vishay-chip-venture-takes-shape/' },
  cai: { t: 'CompoundingAI Q2FY27 preview (13-Nov-2026; no consensus figures) and results analysis (14-Nov-2026; EPS ₹6.76 vs ₹17.64)', url: 'https://compoundingai.in/market-news/kaynes-q2-fy27-results-analysis' },
  scr: { t: 'Screener.in quarterly results (consolidated; restated Q2FY26 and Q1FY27; profit for EPS) and daily price (16-Nov-2026 close ₹2,980)', url: 'https://www.screener.in/company/KAYNES/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path applied to Q2FY26 (restated, as the company now compares): non-metering
// revenue (Q2FY26 ₹912.1 cr less metering ₹228 cr = ₹684.1 cr) x 1.35 (core EMS +35%), metering ₹228 cr x 0.88 (-12%),
// no OSAT/PCB revenue before Q3; EBITDA margin 14.6% (FY27E); other income ₹15 cr, finance cost ₹37.5 cr (a quarter of FY27E),
// D&A ₹37 cr (Q1 run-rate), tax 32%. Shares 6.70 cr.
const est = { nm: 684.1 * 1.35, met: 228 * 0.88 };
est.rev = est.nm + est.met; est.ebitda = est.rev * 0.146; est.pat = (est.ebitda + 15 - 37.5 - 37) * 0.68; est.eps = est.pat / sh;
// Actuals as filed on 14/15-Nov-2026 (Q2FY26 and Q1FY27 as restated in that filing). EPS as reported, on profit attributable
// to owners (Screener / CompoundingAI): Q2FY27 ₹6.76, Q2FY26 ₹17.64, Q1FY27 ₹7.62; total PAT is before minorities' share of losses.
const act = { rev: 952.5, met: 54, ebitda: 125.6, pat: 39.8, oi: 18.6, fin: 38.7, dep: 34.7, eps: 6.76 }; act.nm = act.rev - act.met;
const q1 = { rev: 946.2, met: 216, ebitda: 142.5, pat: 45.4, eps: 7.62 }; q1.nm = q1.rev - q1.met;
const ly = { rev: 912.1, met: 228, ebitda: 149.8, pat: 115.7, eps: 17.64 }; ly.nm = ly.rev - ly.met;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EMS and other, ex-metering (₹ cr)', a: act.nm, e: est.nm, c: null, y: ly.nm, q: q1.nm, f: 'n0' },
    { k: 'Smart metering (₹ cr)', a: act.met, e: est.met, c: null, y: ly.met, q: q1.met, f: 'n0', note: 'Q1FY27 = H1 ₹270 cr less Q2' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation, applied to restated Q2FY26: non-metering revenue +35% YoY, metering −12%, no OSAT/PCB before Q3, EBITDA margin 14.6%, other income ₹15 cr, finance cost ₹37.5 cr, D&A ₹37 cr, tax 32%. Q2FY26 and Q1FY27 are as restated in the Q2FY27 filing (new auditor, Walker Chandiok): Q1FY27 PAT ₹45 cr vs ₹56 cr first reported; Q1 metering ₹204 cr before the restatement. The restatement cut FY26 EBITDA margin from 15.8% to ~14.1%, so part of the margin gap vs our estimate is presentation. Reported EPS is on profit to owners (₹45 cr in Q2: minority partners absorbed ~₹5.5 cr of subsidiary losses); our estimate has no minorities. No pre-results consensus was public by 16-Nov.',
  src: [SRC.ppt, SRC.call, SRC.scr, SRC.cai],
};

const ops = {
  verticals: [['Core EMS (MD: ₹799 cr vs ₹595 cr)', null, 34], ['Smart metering (₹54 cr vs ₹228 cr)', -75, -76], ['Aerospace (MD: "more than 70%")', null, 70], ['Railways (MD: "more than 50%")', null, 50], ['Revenue (total)', 0.7, 4.4]],
  geos: [['Order book (₹10,564 cr)', 18.6, 30.4], ['EBITDA', -11.9, -16.2], ['PAT', -12.3, -65.6], ['Employee cost', null, 33.5], ['Finance cost', null, 191]],
  kpis: [
    ['Order book (₹ cr)', '10,564', '8,904', 'H1FY26 ₹8,099 cr'],
    ['Net working capital days (rolling 12m)', '169', '163', 'Inventory ~₹150-250 cr strategic build to be released from Dec-2026'],
    ['Smart-meter receivables (₹ cr)', '1,091', '1,402', 'Target < ₹750 cr before supplies resume; >₹400 cr collected in H1'],
    ['Gross borrowings (₹ cr)', '1,810', '', 'Bill discounting and supplier finance now in borrowings (restated); cash ₹107 cr'],
    ['Operating cash flow H1 (₹ cr)', '(278)', '', 'H1FY26: (404); Q2 capex ₹221 cr net of subsidy (Circuits ₹140 cr, Semicon ₹59 cr, EMS ₹21 cr)'],
    ['Effective tax rate H1 (%)', '40', '', 'Start-up losses at Semicon and Circuits not offset'],
    ['Box-build share of revenue H1 (%)', '60', '22 (FY26)', 'Metering no longer counted; rail and aerospace are box builds'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Ramesh Kunhikannan, Executive Vice Chairman', 'This quarter, we choose to put balance sheet strength and cash discipline ahead of short-term revenue, while continuing to invest ahead of time in the capabilities that will define Kaynes over the next decade.', 'call'],
  ['Dr Muthukumar N., MD', 'The core EMS business for the Q2 has grown at 34% in terms of revenue ... Whereas the metering business ... which was INR228 crores the earlier, it has come down to INR54 crores.', 'call'],
  ['Dr Muthukumar N., MD', 'We are confident of growing the electronic business itself with more than 30% for FY27 as a whole.', 'call'],
  ['Dr Muthukumar N., MD', 'We wanted to bring in the total receivables to less than INR750 crores. If it is going to come less than INR750 crores, then we will do additional sales.', 'call'],
  ['Dr Muthukumar N., MD', 'Vishay will take up about 75%-90% of the capacity, which gives us a direct access to the global market other than China. On PCB Unit 1, we will start generating revenue from Q3FY27 itself.', 'call'],
  ['Dr Muthukumar N., MD', 'It\'s not a denied, it\'s going to be delayed. Maybe couple of quarters we\'ll get delayed, but we are there on our target for Mission 30.', 'call'],
  ['Dr Muthukumar N., MD', 'For the next one year, I can assure you, we will not go [to the market for a QIP].', 'call'],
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
    ['Core EMS growth (%)', [35, 28, 25], [32, 28, 25]],
    ['Smart metering growth (%)', [-12, -10, 0], [-59, 0, 10]],
    ['OSAT + PCB revenue (₹ cr)', [200, 650, 1050], [120, 650, 1050]],
    ['Tax rate (%)', [32, 28, 26], [38, 30, 27]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'KAYNES', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-14', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Metering switched off to fix the balance sheet; core EMS +34%. EPS cut ${Math.abs(Math.round(ch(0)))}%/${Math.abs(Math.round(ch(1)))}%, ${rating} on the reset price`,
  verdict: `A big miss: revenue ${Math.round((1 - act.rev / est.rev) * 100)}% and PAT ${Math.round((1 - act.pat / est.pat) * 100)}% below our path, almost all of it smart metering. We cut FY27E/FY28E EPS by ${Math.abs(ch(0))}%/${Math.abs(ch(1))}% and the target by ${Math.abs(Math.round((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; after a 13% fall to ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: ${rating}, but only on our house multiple.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+4.4% YoY, our ₹${n0(est.rev)} cr): smart metering fell to ₹54 cr from ₹228 cr as Kaynes stopped supplying until discoms pay (receivables ₹1,091 cr, from ₹1,402 cr in Q1). Ex-metering revenue ₹${n0(act.nm)} cr was only 3% below our path; the MD puts core EMS at +34% YoY.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 13.2% (our 14.6%, Q2FY26 restated 16.4%): loss of high-margin meters, commodity and rupee costs, and OSAT/PCB start-up. Higher depreciation (+74%), finance cost (+191%) and a 38% tax rate cut PAT 66% to ₹${r1(act.pat)} cr.`,
    'Governance and accounts: a new auditor (Walker Chandiok) restated FY26 and Q1FY27 (Ind AS 8; emphasis of matter, review conclusion unmodified). FY26 EBITDA margin falls to ~14.1% from 15.8%, PAT rises to ₹392 cr; bill discounting and supplier finance now sit in borrowings (₹1,810 cr gross).',
    'What changed: metering is now a ~₹400 cr business in FY27E (was ~₹855 cr) and its installation/O&M is to be hived off; Vishay signed a binding term sheet (12-Nov) to pay US$56.4 m (~₹535 cr) for 49% of Kaynes Semicon and take 75-90% of its capacity. We keep the 57.5x Sep-28E P/E: the target falls 18%, broadly in step with the stock (-15% since our initiation).',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s worry (metering receivables and the new-business ramp) far faster than we assumed: metering revenue is now hostage to collections, and management chose cash over growth. The other half of the thesis held: non-metering revenue rose ~31% YoY and the order book rose 19% QoQ to ₹10,564 cr, with aerospace and railways growing 50-70%.',
    `We now model metering at ~₹400 cr in FY27E (H1 ₹270 cr), flat in FY28E and +10% in FY29E; core EMS +32% in FY27E (management "more than 30%"); OSAT/PCB external revenue ₹120 cr in FY27E (was ₹200 cr), FY28-29E unchanged as Vishay soaks up capacity. EBITDA margin is 60 bp lower each year on the restated base (14.0% / 14.6% / 15.2%), and tax is higher while the start-ups lose money. FY27E-29E EPS falls ${Math.abs(ch(0))}% / ${Math.abs(ch(1))}% / ${Math.abs(ch(2))}%.`,
    'Not yet in our numbers: the Vishay deal (~₹535 cr in, which values Semicon at ~₹1,090 cr, but a 49% minority once a definitive agreement is signed in 2-3 months), the metering hive-off (plan promised by the Q3 call) and the 90:10 Toyokawa display-module JV. The first two reduce debt; the Vishay minority would lower attributable OSAT profit from FY28E.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the 57.5x multiple (Kaynes' own one-year-forward P/E median since Dec-2022, adjusted for the EMS peer set's de-rating): the quarter changes the earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 16-Nov-2026 close of ₹${n0(M.price.last)}, which fell 13% from ₹3,430 on 13-Nov. Be clear what the BUY rests on: the street's 40-45x on our Sep-28E EPS gives ₹${n0(pe.metric * 40)}-${n0(pe.metric * 45)}, below the price, and results-day brokers sit at JPMorgan Neutral ₹3,150 and CLSA Hold ₹3,580.`,
    scen: [['Bear', SC.bear.tp, '45x: metering receivables need provisions, OSAT/PCB slip again, governance discount persists'], ['Base', V.tp, '57.5x Sep-28E'], ['Bull', SC.bull.tp, '64.5x: core EMS at 40%, OSAT ramps fast with Vishay, metering resumes after collections']],
  },
  risks: [
    'Smart-meter receivables (₹1,091 cr, ~22% of net worth) may need provisions if discom installations stay slow.',
    'Accounting and governance: the restatement of FY26 and Q1FY27 (Ind AS 8, emphasis of matter in both review reports) follows the Dec-2025 disclosure questions; the street will want clean quarters before paying up again.',
    'OSAT and PCB: customer validation takes 12-14 months; the Vishay definitive agreement and its terms are not yet signed.',
    'Leverage and working capital: 169 NWC days, negative H1 operating cash flow, ₹1,810 cr gross debt.',
    'Component inflation (MCU, memory, MLCC up 15-105%) and a weak rupee squeeze EMS margins.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the Q2FY27 results (approved by the board on Saturday 14-Nov-2026) and presentation (filed 15-Nov-2026), the 16-Nov-2026 earnings call, results-day news, and the 16-Nov closing price (Screener.in daily series). Later facts are kept out of this note.',
  keyFinNote: 'FY26 as first reported (restated in Nov-2026: revenue ₹3,681 cr, EBITDA margin 14.1%, PAT ₹392 cr); estimates grow from the reported base.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KAYNES Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.pat}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}%`);
