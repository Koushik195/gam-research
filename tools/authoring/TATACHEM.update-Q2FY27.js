// Tata Chemicals Q2FY27 (Jul-Sep 2026; March year-end, per its filings) results update, dated 9-Nov-2026: the first full
// trading session after the results, which were approved, filed (17:23 IST) and discussed on the call on Saturday 7-Nov-2026
// (Sunday 8-Nov was the one-hour Diwali Muhurat session). Writes data/raw/TATACHEM/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/TATACHEM.json; old estimates are the
// initiation's (history.json); the old unit path is the frozen initiation model (public/frozen/TATACHEM.json).
// Usage: node src/model.js TATACHEM && node tools/authoring/TATACHEM.update-Q2FY27.js && node src/model.js TATACHEM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATACHEM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATACHEM.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'TATACHEM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`TATACHEM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = O.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The 9-Nov-2026 close (Screener.in daily series). The engine's price files have no TATACHEM close for 9-Nov (it shows the
// 8-Nov Muhurat close of Rs608.25), so price and upside are set here from the actual close.
const PX = 604.75, PX6 = 607.45, PX8 = 608.25;
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the 9-Nov-2026 close; the call was held on 7-Nov).
const SRC = {
  pr: { t: 'Tata Chemicals press release on Q2FY27 results, 7-Nov-2026 (BSE/NSE filing, 17:23 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=6f9b74ff-5cc7-45b4-a3ea-d6813014dd16.pdf' },
  ppt: { t: 'Tata Chemicals investor presentation, quarter and half year ended 30-Sep-2026, 7-Nov-2026 (BSE filing): unit-wise P&L, volumes, balance sheet', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3e64b75d-ae8b-4e0e-abc9-b665402831ff.pdf' },
  call: { t: 'Tata Chemicals Q2 & H1 FY27 earnings call, 7-Nov-2026, evening (transcript filed later with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=fffa9a9a-6aca-4f65-b47f-60e61220731d.pdf' },
  ke1: { t: 'The Standard (Kenya), "Govt, Tata Chemicals strike deal to unlock Magadi mining standoff", 8-Sep-2026 (suspension of 28-Jul, documents filed 11-Aug, joint technical committee)', url: 'https://standardmedia.co.ke/business/amp/business/article/2001557373/govt-tata-chemicals-strike-deal-to-unlock-magadi-mining-standoff' },
  ke2: { t: 'Daba Finance via AllAfrica, "Kenya Orders Tata Chemicals Out of Magadi Soda Ash Operation", 7-Sep-2026', url: 'https://allafrica.com/stories/202609080012.html' },
  ke3: { t: 'Business Today, 24-Oct-2026: Kenyan High Court order of 23-Oct-2026 (no jurisdiction), from Tata Chemicals\' exchange filing', url: 'https://www.businesstoday.in/latest/corporate/story/tata-chemicals-gets-relief-in-kenya-dispute-as-high-court-rules-it-lacks-jurisdiction-563438-2026-10-24' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily prices: Tata Chemicals 6-Nov, 8-Nov (Muhurat) and 9-Nov-2026 closes; Rallis, Titan, Indian Hotels, Tata Steel and other holdings at 9-Nov-2026 closes', url: 'https://www.screener.in/company/TATACHEM/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the unit path stated in the initiation (assumptions _why / _marginWhy, frozen model).
// India: Q2FY26 revenue +6% ("~+6%" after Q1) at "~19% for Q2-Q4". US, UK, Kenya, Rallis: the rest of FY27E (FY27E less Q1
// actual) on FY26's Q2-Q4 pattern; US EBITDA "~Rs45 cr a quarter after Q1"; UK and Kenya at their rest-of-year margins;
// Rallis EBITDA grown with its rest-of-year EBITDA. Singapore and other adjustments: a third of the rest of FY27E. PAT: plus a
// third of the rest-of-year other income and JV share (FY27E gross ~Rs350 cr less Q1 Rs39 cr), interest (Rs600 cr less Q1
// Rs148 cr), D&A (FY27E less Q1 Rs336 cr), tax (~Rs122 cr less Q1 Rs50 cr) and minorities (~Rs217 cr less Q1 Rs77 cr).
const os = k => ({ rev: OF.seg[k].revenue[0], eb: OF.seg[k].adjEbitda[0] });
const q1 = { india: [1281, 364], us: [1397, 3], uk: [401, -5], ken: [144, 1], sg: [60, 5], ral: [1022, 185], oth: [-50, 0] };
const q26 = { india: [1204, 240], us: [1282, 77], uk: [396, 39], ken: [129, 18], ral: [860, 157] }; // Q2FY26
const r26 = { us: [1282 + 1262 + 1184], uk: [396 + 349 + 338], ken: [129 + 169 + 154], ral: [860 + 623 + 456, 157 + 59 - 1] }; // FY26 Q2-Q4
const rest = k => ({ rev: os(k).rev - q1[k][0], eb: os(k).eb - q1[k][1] });
const est = { seg: {} };
est.seg.india = { rev: q26.india[0] * 1.06 }; est.seg.india.eb = est.seg.india.rev * 0.19;
est.seg.us = { rev: q26.us[0] * rest('us').rev / r26.us[0], eb: 45 };
for (const k of ['uk', 'ken']) { const R = rest(k), rev = q26[k][0] * R.rev / r26[k][0]; est.seg[k] = { rev, eb: rev * R.eb / R.rev }; }
est.seg.ral = { rev: q26.ral[0] * rest('ral').rev / r26.ral[0], eb: q26.ral[1] * rest('ral').eb / r26.ral[1] };
est.seg.sg = { rev: rest('sg').rev / 3, eb: rest('sg').eb / 3 };
est.seg.oth = { rev: rest('oth').rev / 3, eb: 0 };
est.rev = Object.values(est.seg).reduce((s, x) => s + x.rev, 0);
est.ebitda = Object.values(est.seg).reduce((s, x) => s + x.eb, 0);
est.pbt = est.ebitda + (350 - 39) / 3 - (OF.interest[0] - 148) / 3 - (OF.dep[0] - 336) / 3;
est.patx = est.pbt - (122 - 50) / 3; // before minorities
est.pat = est.patx - (217 - 77) / 3; est.eps = est.pat / sh;
const act = { rev: 4177, ebitda: 381, patx: -50, pat: -122, eps: -4.79, india: 292, us: -23 };
const y26 = { rev: 3877, ebitda: 537, patx: 219, pat: 142, eps: 142 / sh, india: 240, us: 77 }; // PAT after minorities before the Rs65 cr Lostock charge
const q27 = { rev: 4255, ebitda: 555, patx: 60, pat: -17, eps: -0.67, india: 364, us: 3 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y26.rev, q: q27.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y26.ebitda, q: q27.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y26), q: mg(q27), f: 'pct', bp: true },
    { k: 'India (standalone) EBITDA (₹ cr)', a: act.india, e: est.seg.india.eb, c: null, y: y26.india, q: q27.india, f: 'n0' },
    { k: 'US (TCNA) EBITDA (₹ cr)', a: act.us, e: est.seg.us.eb, c: null, y: y26.us, q: q27.us, f: 'n0' },
    { k: 'PAT before minorities (₹ cr)', a: act.patx, e: est.patx, c: null, y: y26.patx, q: q27.patx, f: 'n0' },
    { k: 'PAT after minorities (₹ cr)', a: act.pat, e: est.pat, c: null, y: y26.pat, q: q27.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y26.eps, q: q27.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's unit path: India Q2FY26 +6% at ~19%; US, UK, Kenya and Rallis the rest of FY27E on FY26's Q2-Q4 pattern (US EBITDA ~₹45 cr); a third of the rest-of-year other income, interest, D&A, tax and minorities (EBITDA ₹${n0(est.ebitda)} cr, PAT ₹${n0(est.pat)} cr). EBITDA is the company's (before JV share: ₹20 cr in Q2). PAT before exceptional items: Q2FY26 PAT after minorities and EPS exclude the ₹65 cr Lostock closure charge (reported ₹77 cr, ₹3.02). No pre-results consensus was found.`,
  src: [SRC.pr, SRC.ppt, SRC.scr],
};

const g = (a, b) => (b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticalsHead: 'Revenue by unit', geosHead: 'Sales volumes', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['India (standalone)', g(1303, 1281), g(1303, 1204)], ['US (TCNA)', g(1492, 1397), g(1492, 1282)], ['UK (TCE)', g(386, 401), g(386, 396)], ['Kenya (Magadi)', g(71, 144), g(71, 129)], ['Singapore (Novabay)', g(57, 60), null], ['Rallis India (100%)', g(858, 1022), g(858, 860)], ['Consolidated', g(4177, 4255), g(4177, 3877)]],
  geos: [['Soda ash, total (851 kt)', g(851, 885), g(851, 850)], ['India soda ash (192 kt)', g(192, 195), g(192, 192)], ['US soda ash (625 kt)', g(625, 614), g(625, 599)], ['Kenya soda ash (34 kt)', g(34, 75), g(34, 58)], ['Salt and bicarb (569 kt)', g(569, 543), g(569, 506)], ['India salt (425 kt)', g(425, 402), g(425, 371)]],
  kpis: [
    ['EBITDA: India / US / UK (₹ cr)', '292 / (23) / 9', '364 / 3 / (5)', 'India margin 22.4% (Q2FY26 19.9%); US −1.5%, about −US$4 a tonne; UK 2.3% after the gas-price spike'],
    ['EBITDA: Kenya / Singapore / Rallis (₹ cr)', '(20) / (6) / 126', '1 / 5 / 185', 'Kenya suspended from 28-Jul; Rallis margin 14.7% (18.3% a year ago) on input costs'],
    ['Segment EBIT: Living / Industrial / Farm (₹ cr)', '85 / (120) / 94', '188 / (70) / 156', 'Industrial Essentials (soda ash) lost ₹120 cr (Q2FY26: +₹16 cr); Living Essentials hit by UK salt and bicarb'],
    ['Share of JV profit (₹ cr)', '20', '(17)', 'IMACID (Morocco) back in profit; ₹55 cr a year ago'],
    ['PAT before / after minorities (₹ cr)', '(50) / (122)', '60 / (17)', '₹72 cr of minorities (Rallis 44.96%, ALCAD partner 50%) on a group loss'],
    ['Net debt excl. leases (₹ cr)', '6,127', '5,692', 'Mar-26 ₹5,961 cr; after ₹796 cr from selling group shares in July; leases ₹840 cr'],
    ['Capex guidance (₹ cr)', '~1,000 (FY27)', '~1,200', 'CFO: ~₹1,000 cr this year including growth projects, about the same next year'],
    ['Kenya (Magadi)', 'Suspended', 'Operating', 'Mining and exports halted since 28-Jul-2026; court and technical-committee routes open; no restart date given'],
  ],
  src: [SRC.ppt, SRC.pr, SRC.call],
};

const quotes = [
  ['R. Mukundan, MD & CEO', 'Despite a resilient operating standalone performance, our consolidated results were sharply impacted by natural gas cost increases in U.K.', 'call'],
  ['R. Mukundan, MD & CEO', 'It is unfortunate that the operations were suspended post notice from the Ministry of Mining.', 'call'],
  ['R. Mukundan, MD & CEO (asked how long a restart in Kenya might take)', 'I would not like to comment.', 'call'],
  ['R. Mukundan, MD & CEO', 'In terms of exports to Southeast Asia, as I said, they are fairly unremunerative. We are in the last leg of servicing whatever was left over.', 'call'],
  ['Nandakumar Tirumalai, CFO (on the Searles Valley contracts)', 'Exact pricing we can\'t disclose, but I think it\'s substantially more than the export option which we currently have.', 'call'],
  ['R. Mukundan, MD & CEO', 'Near-term market conditions are expected to remain range-bound, especially due to the impact of capacity addition in China and sustained export activity.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count (after minorities).
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segM = (S, k) => S[k].adjEbitda.map((v, i) => r1(v / S[k].revenue[i] * 100));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT after minorities (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['India EBITDA margin (%)', segM(OF.seg, 'india'), segM(F.seg, 'india')],
    ['US EBITDA margin (%)', segM(OF.seg, 'us'), segM(F.seg, 'us')],
    ['UK EBITDA margin (%)', segM(OF.seg, 'uk'), segM(F.seg, 'uk')],
    ['Kenya EBITDA incl. idle costs (₹ cr)', OF.seg.ken.adjEbitda.map(Math.round), F.seg.ken.adjEbitda.map((v, i) => Math.round(v - (M.research.assumptions.unallocated[i] || 0)))],
    ['Rallis EBITDA margin (%)', segM(OF.seg, 'ral'), segM(F.seg, 'ral')],
    ['Capex (₹ cr)', OF.capex, F.capex],
  ],
};

// Valuation: SOTP parts grouped for the table; bridge from the initiation's parts (frozen model).
const blend = k => V.blend.methods.find(m => m.key === k);
const so = blend('sotp'), ev = blend('ev'), dcf = blend('dcf');
const P = V.sotp.parts, OP = O.forecast.dcf.sotp.parts;
const ps = (arr, re) => arr.filter(p => re.test(p.name)).reduce((s, p) => s + p.perShare, 0);
const units = ps(P, /^(India|US|UK|Kenya|Singapore)/), stakes = ps(P, /^(Rallis India|Quoted|Less: quoted)/), claims = so.value - units - stakes;
const d = re => ps(P, re) - ps(OP, re);
const br = { india: d(/^India/), us: d(/^US/), ken: d(/^Kenya/), small: d(/^(UK|Singapore|Rallis India)/), sale: d(/^Add: cash/), over: d(/^Less: H1FY27/), cash: d(/^Net cash/) };
const part = re => P.find(p => re.test(p.name));
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const rs = v => (v < 0 ? '−₹' : '₹') + Math.abs(v).toFixed(1);
const ebc = i => Math.round((F.ebitda[i] / old.ebitda[i] - 1) * 100);
const out = {
  symbol: 'TATACHEM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-07', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Magadi shut and every overseas unit loss-making: EBITDA ${Math.abs(Math.round((act.ebitda / est.ebitda - 1) * 100))}% below our path. FY27-29E EBITDA cut ${Math.abs(ebc(2))}-${Math.abs(ebc(0))}%, target ₹${n0(V.tp)}, SELL retained`,
  verdict: `A big miss: consolidated EBITDA ₹${n0(act.ebitda)} cr against our ₹${n0(est.ebitda)} cr, and a ₹${Math.abs(act.pat)} cr loss after minorities against our ₹${n0(est.pat)} cr profit. India beat; the US, UK, Kenya, Singapore and Rallis all missed. We cut FY27-29E EBITDA by ${Math.abs(ebc(2))}-${Math.abs(ebc(0))}% and value Kenya at nil; FY28E now shows a loss. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${PX.toFixed(2)} that is ${Math.abs(Math.round(upside))}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+8% YoY, −2% QoQ) was in line with our path, on US volumes (+4%), India salt (+15%) and Novabay. EBITDA ₹${n0(act.ebitda)} cr (−29% YoY; margin ${r1(mg(act))}%) was ${Math.abs(Math.round((act.ebitda / est.ebitda - 1) * 100))}% below our ₹${n0(est.ebitda)} cr. The loss after minorities was ₹${Math.abs(act.pat)} cr (EPS −₹${Math.abs(act.eps)}); H1 is −₹139 cr. No pre-results consensus was published.`,
    'India was the one bright spot: revenue +8% and EBITDA +22% to ₹292 cr (22.4% margin vs our ~19%) on salt, FOS and silica volumes and better prices. Everything else missed: US EBITDA −₹23 cr (our ~₹45 cr) on unremunerative exports and freight, UK ₹9 cr after a gas-price spike, Kenya −₹20 cr, Novabay −₹6 cr and Rallis ₹126 cr (−20% YoY).',
    'Kenya is our error. Kenya\'s Ministry of Mining suspended Magadi\'s mining and exports on 28-Jul-2026, two months before our initiation, and on 7-Sep the President said Tata Chemicals should leave; our report missed both and valued Magadi at ₹19 a share. Management gave no restart date. We now assume no Kenyan sales from Q3, ~₹100 cr a year of idle cost, and value Magadi at nil (₹19 a share in the bull case).',
    `What changed: FY27-29E EBITDA −${Math.abs(ebc(0))}% / −${Math.abs(ebc(1))}% / −${Math.abs(ebc(2))}% (India up; US, UK, Kenya, Novabay, Rallis down). Because India and Rallis pay tax and minorities while the overseas losses earn no credit, EPS falls further: ${ne.map(rs).join(' / ')} (was ${oe.map(rs).join(' / ')}). Multiples unchanged; Magadi now valued at nil.`,
  ],
  results, ops, quotes,
  keyFinNote: 'PAT is after minorities (FY26 after the ₹1,837 cr US goodwill write-down); FY27-29E tax and minorities are netted in other income (an engine workaround); FY25 and FY26 DPS were ₹11 each (the actual DPS cells above come from a payout row that Screener prints one year late).',
  view: [
    `The initiation's SELL rested on two points: Chinese oversupply would keep the overseas soda ash units near breakeven, and half the share price was Titan and other Tata shares, not chemicals. Q2 confirms the first and is worse than we modelled. Group EBITDA was ₹${n0(act.ebitda)} cr against our ₹${n0(est.ebitda)} cr: India beat by ₹${n0(act.india - est.seg.india.eb)} cr, but the US, UK, Kenya, Novabay and Rallis together missed by ~₹${n0(est.ebitda - est.seg.india.eb - (act.ebitda - act.india))} cr. Industrial Essentials (soda ash) lost ₹120 cr at the EBIT level. The MD expects soda ash prices to stay "range-bound"; we see no H2 recovery in the US or UK.`,
    `Kenya changes the shape of the group. Magadi (0.4 mt a year of natural soda ash capacity; ₹586 cr of revenue and ₹101 cr of EBITDA in FY26) has been shut since 28-Jul-2026 over Mining Act compliance. A joint technical committee was set up on 8-Sep; the High Court said on 23-Oct that it lacks jurisdiction, and an Environment and Land Court hears the matter in November. Tata Chemicals cites a lease to 2053 and the UK-Kenya investment treaty, but the President has said publicly he wants other operators. We assume Magadi stays shut through FY29E with ~₹25 cr a quarter of idle cost, and value it at nil.`,
    `Forecasts: India FY27E margin 22.5% (was 21.0%) and FY28-29E 20.0% / 20.5% (+50 bp). US FY27E EBITDA ~nil (was ₹${n0(OF.seg.us.adjEbitda[0])} cr) and FY28-29E margins 5.0% / 7.5% (was 7.0% / 9.0%): residual exports to South-East Asia end, Searles Valley volumes price better, freight stays costly. UK 2.2% / 6.0% / 7.5% (was 5% / 7% / 8%). Rallis 12.6% in FY27E. Capex falls to ~₹1,000 cr a year (CFO). Group EBITDA ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr (was ₹${n0(old.ebitda[0])} / ${n0(old.ebitda[1])} / ${n0(old.ebitda[2])} cr).`,
    `Below EBITDA the cut deepens. Depreciation rises (₹351 cr in Q2), other income and JV share fell to ₹154 cr in H1 (₹331 cr a year ago), and ₹350-470 cr a year of tax and minorities is paid on India, Rallis and the US ALCAD partnership whatever the group earns; all four overseas units lost money after tax in Q2. Net debt excluding leases rose to ₹6,127 cr even after ₹796 cr from selling group shares in July. FY27E loss after minorities ₹${n0(-F.pat[0])} cr; FY28E ₹${n0(-F.pat[1])} cr; FY29E profit ₹${n0(F.pat[2])} cr. We assume no dividend for FY27 or FY28 (₹11 was paid for FY26).`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', 'Units on Sep-28E EV/EBITDA; listed stakes at market less 20%; less net debt and claims', Math.round(so.value)],
      ['  Operating units', `India ${part(/^India/).mult}x, US ${part(/^US/).mult}x, UK ${part(/^UK/).mult}x, Singapore ${part(/^Singapore/).mult}x Sep-28E EBITDA; Kenya nil`, Math.round(units)],
      ['  Rallis and Tata-group shares', 'At 9-Nov-2026 closes less 20%, net of their book value inside net cash', Math.round(stakes)],
      ['  Net cash and claims', 'Sep-27E net cash, share-sale cash, H1 overrun, pensions, minorities, dividend', Math.round(claims)],
      ['Group EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, investments at book`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ~${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiples (the street's sum of the parts on Sep-28E EBITDA, 20% holding-company discount) and change one part: Magadi goes to nil. The listed stakes are re-marked to the 9-Nov close (Titan ₹5,005 vs ₹4,587 offsets the July sale; Rallis ₹188.46 vs ₹199.73), the sale cash is added and the H1 net-debt overrun (₹${n0(-part(/^Less: H1FY27/).value)} cr) deducted. Per share: India +₹${Math.round(br.india)}, US −₹${Math.abs(Math.round(br.us))}, Kenya −₹${Math.abs(Math.round(br.ken))}, UK, Novabay and Rallis −₹${Math.abs(Math.round(br.small))}, sale cash +₹${Math.round(br.sale)}, overrun −₹${Math.abs(Math.round(br.over))}, model net cash −₹${Math.abs(Math.round(br.cash))}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(upside))}% below the 9-Nov-2026 close of ₹${PX.toFixed(2)} (₹${PX6.toFixed(2)} on 6-Nov before the results; ₹${PX8.toFixed(2)} in the 8-Nov Muhurat session). The cross-checks stay higher because they carry the investments at book with no discount and, in the DCF, a fade to 16% margins.`,
    scen: [['Bear', SC.bear.tp, 'US EBITDA ~nil, Magadi never restarts, India 17-18%, 30% discount on stakes'], ['Base', V.tp, 'India 8x, US 6x, UK 5x Sep-28E EBITDA; Kenya nil'], ['Bull', SC.bull.tp, 'Chinese and US capacity cuts lift export prices (US US$30-40/t), Magadi restarts, Tata Sons lists']],
  },
  risks: [
    'Upside: Magadi restarts or is settled (worth ~₹19 a share at our initiation multiple), or compensation under the UK-Kenya investment treaty.',
    'Upside: India approves the DGTR-recommended quantitative restriction on soda ash imports; a US rival\'s 1.5 mt cut and Chinese closures lift export prices.',
    'Upside: a Tata Sons listing or sale of the 2.53% stake (not in our base case); Titan and the other Tata shares rise (each 10% ~₹26 a share).',
    'Downside: Magadi exit with closure costs; UK gas prices stay high; US losses continue after the residual Asian contracts end.',
    'Balance sheet: net debt rose in H1 despite share sales; more losses mean more asset sales or a dividend cut. Part of the H1 receivables build may reverse (upside).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 7-Nov-2026 results filing, press release and investor presentation, the 7-Nov-2026 earnings call (held that evening; transcript filed later), Kenyan and Indian reports on Magadi up to 24-Oct-2026, and 9-Nov closes for Tata Chemicals and its listed holdings (Screener.in daily series). No pre-results consensus was found; post-results broker notes are not used. Year-end is March (company filings).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TATACHEM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PATx ${Math.round(est.patx)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.patx}/${act.pat}; EPS new ${ne.map(v => v.toFixed(2))} old ${oe.map(v => v.toFixed(2))}; parts ${Math.round(units)}/${Math.round(stakes)}/${Math.round(claims)}; bridge ${JSON.stringify(Object.fromEntries(Object.entries(br).map(([k, v]) => [k, r1(v)])))}`);
