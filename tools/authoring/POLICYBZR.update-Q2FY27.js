// PB Fintech (POLICYBZR) Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and call,
// both after market hours). Writes data/raw/POLICYBZR/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/POLICYBZR.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js POLICYBZR && node tools/authoring/POLICYBZR.update-Q2FY27.js && node src/model.js POLICYBZR
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'POLICYBZR', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'POLICYBZR.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`POLICYBZR model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 2-Nov-2026). The company's own site refuses automated fetches (HTTP 403), so the
// press release and deck figures are taken as reported on results day; the call transcript was filed with BSE on 4-Nov
// but the call itself was public (held 30-Oct-2026): quotes are cited to the call.
const SRC = {
  call: { t: 'PB Fintech Q2FY27 earnings call, 30-Oct-2026 (evening; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5dcba7ff-7f7c-428e-8975-a5621e71d692.pdf' },
  inc42: { t: 'Inc42, 30-Oct-2026: PB Fintech Q2 results (revenue, PAT, adjusted EBITDA, premium, renewals, segments)', url: 'https://inc42.com/buzz/pb-fintech-q2-pat-jumps-42-to-%e2%82%b9192-cr-revenue-increases-35/' },
  isn: { t: 'Indian Startup News, 2-Nov-2026 12:20 IST: Q2FY27 results detail (expense lines, segments, PB Partners, disbursals)', url: 'https://indianstartupnews.com/news/policybazaar-parents-revenue-hits-rs-2178-crore-in-q2-fy27-ceo-reacts-to-recent-irda-blow-12771819' },
  bt: { t: 'Business Today, 2-Nov-2026 11:41 IST: broker reactions (Jefferies, MOFSL, JM Financial) and share-price fall', url: 'https://www.businesstoday.in/markets/stocks/story/pb-fintech-shares-hit-52-week-low-after-q2-results-why-is-the-stock-falling-565060-2026-11-02' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = revenue less operating expenses, after the ESOP charge) and daily price series', url: 'https://www.screener.in/company/POLICYBZR/consolidated/' },
};

// GAM's implied Q2 estimate. The initiation's FY27E (revenue ₹9,009 cr, EBITDA ₹901 cr) less Q1FY27's actual (₹1,888 cr,
// ₹137 cr) leaves Q2-Q4; we spread it at one YoY growth rate over Q2-Q4FY26 (₹1,614 / 1,771 / 2,061 cr) and one YoY
// margin gain over those quarters' margins. PAT adds Q1's other income (₹93 cr), less Q1 finance cost (₹11 cr) and
// depreciation (₹40 cr), taxed at the FY27E rate of 12%.
const q2fy26 = { rev: 1614, ins: 1428.2, oth: 185.4, ebitda: 98, adj: 216 / 1.39, oi: 87, pat: 135, eps: 2.94 };
const q1 = { rev: 1888.3, ins: 1728.4, oth: 1888.3 - 1728.4, ebitda: 137, adj: 186, oi: 93, pat: 163, eps: 3.52 };
const act = { rev: 2177.7, ins: 2015.2, oth: 162.5, ebitda: 161, adj: 216, oi: 99.9, pat: 192.4, eps: 4.16 };
const g = (init.estimates.sales[0] - q1.rev) / (1614 + 1771 + 2061);
const dm = (init.estimates.ebitda[0] - q1.ebitda) / (init.estimates.sales[0] - q1.rev) - (98 + 159 + 212) / (1614 + 1771 + 2061);
const est = { rev: q2fy26.rev * g };
est.ebitda = est.rev * (q2fy26.ebitda / q2fy26.rev + dm); est.oi = 93;
est.pat = (est.ebitda + 93 - 11 - 40) * 0.88; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Jefferies: revenue ahead of its estimate' },
    { k: '  Insurance broking (₹ cr)', a: act.ins, e: null, c: null, y: q2fy26.ins, q: q1.ins, f: 'n0' },
    { k: '  Other services, mainly credit (₹ cr)', a: act.oth, e: null, c: null, y: q2fy26.oth, q: q1.oth, f: 'n0' },
    { k: 'EBITDA, after ESOP (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Adjusted EBITDA, company (₹ cr)', a: act.adj, e: null, c: null, y: q2fy26.adj, q: q1.adj, f: 'n0', note: 'Jefferies: below its estimate on higher costs' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1's actual, spread over Q2-Q4 at one YoY growth rate (+${r1((g - 1) * 100)}%) and one YoY margin gain (+${Math.round(dm * 10000)} bp); PAT adds Q1's other income less Q1 finance cost and depreciation, taxed at 12%. No published numeric consensus found; broker comments shown instead. EBITDA on Screener's basis (₹161 cr); the company's adjusted EBITDA excludes the ESOP charge. Segment split: insurance broking vs other services (exchange filing, as reported).`,
  src: [SRC.inc42, SRC.isn, SRC.scr, SRC.bt],
};

// Operating metrics. The page's two small tables carry fixed headings ("Industry vertical", "Geography", "QoQ CC",
// "YoY CC"); for PB Fintech they show business lines and volumes, QoQ and YoY growth in % (reported, not constant currency).
const ops = {
  verticals: [
    ['Revenue: insurance broking', r1((act.ins / q1.ins - 1) * 100), r1((act.ins / q2fy26.ins - 1) * 100)],
    ['Revenue: other services (credit)', r1((act.oth / q1.oth - 1) * 100), r1((act.oth / q2fy26.oth - 1) * 100)],
    ['Core online: insurance (₹1,211 cr)', null, 42],
    ['Core online: credit (₹125 cr)', null, 19],
    ['New initiatives (₹842 cr)', null, 28],
    ['Insurance-led new initiatives (₹826 cr)', null, 40],
  ],
  geos: [
    ['Total premium (₹9,385 cr)', r1((9385 / 8372 - 1) * 100), 38],
    ['Core new health + term premium', null, 42],
    ['  of which new health', null, 46],
    ['PB Partners premium (₹1,989 cr)', r1((1989 / 1637 - 1) * 100), 36],
    ['UAE premium', null, 36],
    ['Core credit disbursals (₹2,791 cr)', null, 22],
    ['Total disbursals (₹4,739 cr)', r1((4739 / 4366 - 1) * 100), -45],
  ],
  kpis: [
    ['Core renewal/trail revenue, LTM (₹ cr)', '1,097', '1,003', '+42% YoY; quarterly annualised core insurance renewal ₹1,153 cr (+52%)'],
    ['Adjusted EBITDA margin (%)', '10', '10', `Core online adjusted EBITDA ₹259 cr (19% margin); new initiatives −₹42 cr`],
    ['PAT margin (%)', '9', '9', 'Q2FY26: 8%'],
    ['Advertising and promotion (₹ cr)', '447', 'n.d.', '+60% YoY (₹280 cr): "demand has been very tough"'],
    ['Employee cost (₹ cr)', '773', 'n.d.', '+29% YoY; October hiring "a very, very small fraction" of past levels'],
    ['PB Partners active advisors (lakh)', '1.31', 'n.d.', '+55% YoY; 5.7 lakh registered; 76% of premium from Tier 2-3'],
    ['Paisabazaar card issuance (\'000)', '99', 'n.d.', '+10% YoY; core disbursals up five quarters in a row'],
    ['H1FY27 revenue / PAT (₹ cr)', '4,066 / 355', '', '+37% / +62% YoY'],
  ],
  src: [SRC.inc42, SRC.isn, SRC.call],
};

const quotes = [
  ['Yashish Dahiya, Chairman & Group CEO', 'Lower distribution payouts will reduce our insurance distribution revenue, for sure.', 'call'],
  ['Management (Q&A, BofA question)', 'Actually, demand has been very tough, and I think we\'ve had to spend a lot more money.', 'call'],
  ['Yashish Dahiya, Chairman & Group CEO', 'That in my opinion, does not leave scope for POSP the way it is today.', 'call'],
  ['Yashish Dahiya, Chairman & Group CEO', 'If you\'re NPV becomes 0.5x, then your marginal level spend will be 0.5x.', 'call'],
  ['Yashish Dahiya, Chairman & Group CEO', 'My assessment is Q4 over Q4, for the industry, may not even be a growth quarter.', 'call'],
  ['Management (Q&A, Investec question)', 'Mentally, the intent is not a cash burn intent.', 'call'],
  ['Management (Q&A, Investec question)', 'The regulation has made an explicit mention of non-insurance services being allowed. We will explore those, in their entirety.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = { rev: [32.6, -13.1, 18.1], m: [10, 9.5, 11], tax: [12, 20, 25] };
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
    ['Revenue growth (%)', OA.rev, F.sales.map((s, i) => r1((s / (i ? F.sales[i - 1] : 6794) - 1) * 100))],
    ['EBITDA margin (%)', OA.m, F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Tax rate (%)', OA.tax, [9, 20, 25]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const cut = k => r1((F[k][1] / old[k][1] - 1) * 100);
const out = {
  symbol: 'POLICYBZR', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth holds at 35%, but demand now costs more: margin miss, estimates trimmed, BUY retained after a 51% fall since the draft',
  verdict: `Revenue beat our path by ${r1((act.rev / est.rev - 1) * 100)}%, EBITDA missed by ${Math.abs(r1((act.ebitda / est.ebitda - 1) * 100))}% and PAT was in line. We cut FY27E/FY28E EPS by ${Math.abs(r1((ne[0] / oe[0] - 1) * 100))}% / ${Math.abs(r1((ne[1] / oe[1] - 1) * 100))}% and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+35% YoY, +15% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our ₹${n0(est.rev)} cr path: insurance broking +41% (core insurance +42%, premium ₹9,385 cr, +38%), other services −12% (PB Connect wholesale exited; core credit +19%).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% vs our ${r1(mg(est))}%: advertising +60% YoY because "demand has been very tough". Adjusted EBITDA ₹216 cr (10%, flat YoY). PAT ₹${act.pat} cr (+43%) in line with our ₹${n0(est.pat)} cr on a 6% tax rate.`,
    'The IRDAI draft dominated the call: management expects lower payouts to cut distribution revenue "for sure", sees no scope for POSP "the way it is today", will cut marginal spend in line with lower NPVs, and will push non-insurance services if the final rules allow them. No numbers until the final regulation.',
    `What changed: FY27E revenue growth 32.6% → 29.5% (GST high base in H2), EBITDA margin 10% → 9% (FY28E 9.5% → 9%), tax 12% → 9%. FY28E EBITDA ${cut('ebitda')}%, PAT ${cut('pat')}%. Valuation method and 70x P/E on Sep-28E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'Volumes are not the problem. Core protection premium has grown above 34% for 14 quarters, renewal and trail revenue is ₹1,097 cr (LTM, +42%) and the insurance-led new initiatives are "close to break-even". The miss is cost: after a year in which the GST cut brought demand in cheaply, Policybazaar is now paying up for leads (advertising +60% YoY), and management expects the industry\'s Q4 to be flat or down YoY on the GST base.',
    `We lower FY27E revenue growth to 29.5% (H2 +24%, H2FY26 +37%) and the EBITDA margin to 9% (H1 7.3%, H2 ~10.5%). For FY28E we keep the initiation's base case: the draft takes effect on 1-Apr-2027 broadly as proposed, core revenue −3% and PB Partners −40%. We trim the FY28E margin to 9% (from 9.5%): management will align costs to lower NPVs (October hiring cut sharply, marginal marketing cut) but says it will "not step back" from growth. The tax rate is lower in FY27E (9%) as losses carried forward still shelter profit.`,
    'Nothing on the call moved the regulatory odds either way. Management has filed comments, is "in formal conversations" with IRDAI about other options (we read: some form of manufacturing or MGA role) and sees non-insurance services as an opening; none is in our numbers. The stock is down ~51% since the eve of the draft (₹1,886 on 23-Sep to ₹931; ₹1,064 at our initiation), more than our cut in earnings: at our FY28E EPS it trades at ~' + Math.round(M.price.last / ne[1]) + 'x.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%, 15 years`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (70x Sep-28E EPS: our own forward-P/E median since FY24 of 94x, less the peer set's 25% de-rating) and roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 6.9% on 2-Nov from ₹1,000 on 30-Oct. The DCF (₹${n0(dcf.value)}) remains well below the target, as at initiation: it treats the caps as permanent and fades margins only slowly to 18%, so we keep it as a cross-check, not the anchor.`,
    scen: [['Bear', SC.bear.tp, '65x on lower EPS: caps as written, applied to renewals; PB Partners wound down'], ['Base', V.tp, '70x Sep-28E; caps from Apr-27, partly offset by volume and cost'], ['Bull', SC.bull.tp, '94x: caps softened (higher IDE cap or MGA route), POSP survives smaller']],
  },
  risks: [
    'Final IRDAI rules are harsher than the draft (renewal commissions cut, no transition time for PB Partners) or arrive earlier than 1-Apr-2027.',
    'Customer-acquisition cost keeps rising while demand is soft after the GST boost fades; margin recovery slips.',
    'A ruling on "dark patterns" (lead capture, calls) cuts conversion; management would not size the impact.',
    'PB Partners wind-down: working-capital release is helpful, but the business makes losses until closed and may need restructuring costs.',
    'Upside risk: non-insurance services or a manufacturing/MGA licence open a new revenue line not in our numbers.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and earnings call (held after market hours), results-day news and broker comments, and the 2-Nov closing price (Screener.in daily series). FY28-29E keep the initiation\'s assumption that IRDAI\'s 23-Sep-2026 draft takes effect from 1-Apr-2027.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`POLICYBZR Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
