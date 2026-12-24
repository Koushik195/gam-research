// Lemon Tree Hotels Q2FY27 results update (dated 12-Nov-2026, the trading day after the 11-Nov-2026 results and call).
// Writes data/raw/LEMONTREE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/LEMONTREE.json; old estimates are the initiation's (history.json). The initiation authoring script
// (LEMONTREE.js) is not re-run. Usage: node src/model.js LEMONTREE && node tools/authoring/LEMONTREE.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LEMONTREE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LEMONTREE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-12';
if (M.meta.asOf !== DATE) throw new Error(`LEMONTREE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => (a / b - 1) * 100;

// Sources (all public by the 12-Nov-2026 close).
const SRC = {
  call: { t: 'Lemon Tree Hotels Q2 & H1 FY27 earnings call, 11-Nov-2026 16:00 IST (audio filed 11-Nov; transcript filed with NSE/BSE 17-Nov records the same call)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ddf89695-108a-4366-9b1f-5d3efa46773d.pdf' },
  ppt: { t: 'Lemon Tree Hotels Q2FY27 earnings presentation, 11-Nov-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1ac80a6c-afd8-4045-851e-e859aac57105.pdf' },
  pl: { t: 'Prabhudas Lilladher, Q2FY27 result update, 12-Nov-2026 (BUY, TP ₹160 from ₹155; margin estimate 42.8%)', url: 'https://www.plindia.com/pl-research/lemon-tree-hotels-lemontre-in-q2fy27-result-update-margin-recovery-expected-in-2hfy27e-buy/' },
  idbi: { t: 'IDBI Capital Q2FY27 result review via Trendlyne, 12-Nov-2026 (BUY, TP ₹158; revenue and EBITDA in line)', url: 'https://trendlyne.com/posts/5946444/lemon-tree-hotels-q2fy27-result-review' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/LEMONTREE/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path applied to Q2FY26: revenue +9.1% (owned +8%, fees +30%), operating
// EBITDA margin flat YoY (FY27E margin 47.8% = FY26), quarterly quarter-share of other income (₹5 cr), finance cost
// (₹37.5 cr) and depreciation (₹37 cr), and 41% tax plus minorities for attributable profit (PBT × 0.59).
const yy = { rev: 306.3, opex: 175.6, pbt: 55.8, pat: 41.9, eps: 0.44 };
const q1 = { rev: 344.6, opex: 194.9, pbt: 79.1, pat: 57.3, eps: 0.58 };
const act = { rev: 361.4, opex: 201.7, pbt: 88.8, pat: 79.8, eps: 0.72, exc: 22.1 };
[yy, q1, act].forEach(o => { o.ebitda = o.rev - o.opex; o.m = o.ebitda / o.rev * 100; o.attr = o.pbt * 0.59; });
const est = { rev: yy.rev * 1.091255 };
est.m = yy.m; est.ebitda = est.rev * est.m / 100; est.pbt = est.ebitda + 5 - 37.5 - 37; est.attr = est.pbt * 0.59; est.pat = est.pbt * 0.745;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: yy.rev, q: q1.rev, f: 'n1' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yy.ebitda, q: q1.ebitda, f: 'n1', note: 'Excludes other income (company "net EBITDA" ₹162.2 cr includes ₹2.4 cr)' },
    { k: 'Operating EBITDA margin (%)', a: act.m, e: est.m, c: 42.8, y: yy.m, q: q1.m, f: 'pct', bp: true, note: 'Consensus = PL estimate' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yy.pbt, q: q1.pbt, f: 'n1' },
    { k: 'PBT × 0.59 (GAM attributable basis, ₹ cr)', a: act.attr, e: est.attr, c: null, y: yy.attr, q: q1.attr, f: 'n1', note: '41% tax + minorities, as in our model' },
    { k: 'Reported PAT incl. minorities (₹ cr)', a: act.pat, e: est.pat, c: null, y: yy.pat, q: q1.pat, f: 'n1', note: 'Q2FY27 includes a net exceptional gain of ₹22.1 cr' },
    { k: 'Reported EPS (₹)', a: act.eps, e: null, c: null, y: yy.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E path applied to Q2FY26: revenue +9.1%, operating EBITDA margin flat YoY at ${r1(yy.m)}%, other income ₹5 cr, finance cost ₹37.5 cr, depreciation ₹37 cr; PAT incl. minorities at 25.5% tax. No exceptional items assumed. IDBI Capital called revenue and EBITDA in line with its estimates; we found no published poll.`,
  src: [SRC.ppt, SRC.scr, SRC.pl, SRC.idbi],
};

const ops = {
  verticals: [
    ['Aurika: RevPAR ₹7,300 (808 rooms)', null, 17], ['Lemon Tree Premier: RevPAR ₹6,716', null, 18], ['Lemon Tree Hotels: RevPAR ₹4,611', null, 15],
    ['Red Fox: RevPAR ₹2,945', null, 21], ['Keys: RevPAR ₹3,109', null, 29], ['Owned/leased hotels: revenue ₹337 cr', null, 15],
  ],
  geos: [
    ['Delhi: RevPAR ₹6,541', null, 25], ['Bengaluru: RevPAR ₹4,362', null, 23], ['Rest of India: RevPAR ₹3,591', null, 23],
    ['Hyderabad: RevPAR ₹6,288', null, 16], ['Gurugram: RevPAR ₹4,301', null, 14], ['Pune: RevPAR ₹4,980', null, 13], ['Mumbai: RevPAR ₹7,270', null, 11],
  ],
  kpis: [
    ['Occupancy, owned/leased (%)', '76.1', '75.7', '+633 bp YoY (Q2FY26 69.8%)'],
    ['Gross ARR (₹)', '6,751', '6,361', '+8% YoY, +6% QoQ; Aurika +9%'],
    ['RevPAR (₹)', '5,137', '4,814', '+18% YoY (Q2FY26 ₹4,358)'],
    ['Like-for-like EBITDA margin (%)', '47.7', '46.9', 'Before GST impact and SAR provision (3.2% of revenue)'],
    ['Fees from third-party hotels (₹ cr)', '18.7', '22.8', '+30% YoY; H1 ₹41.5 cr, +36%'],
    ['Management fees from Fleur (₹ cr)', '22.1', '22.6', '+11% YoY (renovation and GST weigh on Fleur GOP-linked fees)'],
    ['Managed/franchised: opened / signed', '8 / 11 hotels', '', '523 rooms opened, 825 signed; ~250 managed rooms de-flagged'],
    ['Operational rooms / total incl. pipeline', '12,131 / 24,061', '11,930', '130 operating hotels; 285 incl. pipeline'],
    ['Gross debt (₹ cr) / cost of debt', '1,429 / 7.44%', '1,475 / 7.48%', '₹1,610 cr a year ago'],
    ['Cash profit (₹ cr)', '97.2', '96.0', '+28% YoY; excludes the non-cash exceptional gain'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Neelendra Singh, MD', 'Q2 FY27 was our best-ever second quarter, with the highest Q2 ARR, revenue, EBITDA, PBT, PAT and cash profit.', 'call'],
  ['Patanjali Keswani, Executive Chairman', 'The corporate demand is still muted and within corporate demand, one of the main segments we depend on in certain cities like Gurgaon is new hirings ... from the IT sector that has not, frankly, yet picked up.', 'call'],
  ['Neelendra Singh, MD', 'We believe purely from a delivery perspective, we will still be in the 55/45 share between H2 and H1, like we have broadly been on that frame every year.', 'call'],
  ['Patanjali Keswani, Executive Chairman', 'Renovation will drop to, you know, 1.2% of revenue next year and that will itself improve the margins by about 1.5%.', 'call'],
  ['Patanjali Keswani, Executive Chairman', 'Our investment, which will fructify three years later, will be at roughly Rs. 2 crore a key ... we will achieve 12%-13% ROCE immediately in this hotel. (on Bandra East)', 'call'],
  ['Kapil Sharma, CFO', 'We expect, as we discussed earlier, that within next calendar year, which is CY27, we list Fleur Hotels on the stock exchanges.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const gr = a => a.map((v, i) => i ? g(v, a[i - 1]) : g(v, 1444.5)).map(r1);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', gr(old.sales), gr(F.sales)],
    ['Owned/leased revenue growth (%)', [8, 10, 9], [10.5, 10, 9]],
    ['Third-party fee growth (%)', [30, 28, 30], [32, 28, 30]],
    ['Capex (₹ cr)', [100, 100, 100], F.capex.map(r1)],
  ],
};

const sotp = V.sotp.parts, pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf'), sm = V.blend.methods.find(m => m.key === 'sotp');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'LEMONTREE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-11', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'RevPAR +18% on renovated hotels: a clean beat on revenue and margin. Estimates up 3%, TP ₹145, BUY retained',
  verdict: `A beat: revenue 8% and operating EBITDA 12% above our path as occupancy jumped 633 bp and ARR rose 8%. We raise FY27E EBITDA 3.3% and EPS 3.5%, and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} (up 16% since initiation) the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${r1(act.rev)} cr (+18% YoY, +5% QoQ) against our ₹${n0(est.rev)} cr: RevPAR +18% (occupancy 76.1%, ARR ₹6,751, +8%), double-digit in every brand and city; Keys +29% and Delhi +25% show renovation re-pricing working.`,
    `Operating EBITDA ₹${r1(act.ebitda)} cr (+22%), margin ${r1(act.m)}% vs our ${r1(est.m)}% and PL's 42.8%, after GST and SAR costs of 3.2% of revenue (like-for-like 47.7%). Reported PAT ₹79.8 cr (+90%) includes a ₹22 cr net non-cash exceptional gain (Gurgaon lease ended); before it, attributable profit is ~20% above our path.`,
    'Fees from third-party hotels +30% (H1 +36%); 8 hotels opened and 11 signed, but ~250 managed rooms were de-flagged on compliance. Corporate travel (IT hiring in Gurugram) is still weak; management holds the 55/45 H2/H1 revenue split.',
    'What changed: FY27E revenue +2.3%, margin +50 bp (48.3%), FY28E margin 49.8%; FY27E capex +₹160 cr for Bandra land and projects. Method and 16x Sep-28E EV/EBITDA unchanged. Street targets after the results (₹158-160) sit above ours.',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that renovation spending would start to pay back as re-priced rooms filled up. Q2 is the first quarter that shows this clearly: RevPAR growth was balanced between occupancy (+633 bp) and rate (+8%), Aurika took the highest ARR growth (+9%) in many quarters, and Keys (80% renovated) lifted hotel EBITDAR margin by 748 bp to 50%. Margins on a like-for-like basis rose 474 bp YoY.',
    'We raise owned-hotel revenue growth to 10.5% in FY27E (was 8%): H1 owned revenue rose ~13%, and we assume ~10% in H2, below Q2\'s pace because corporate travel is still tepid, the 80-room Gurgaon lease ended in August and Q2FY26 was a soft base. Third-party fees +32% (was 30%). Operating EBITDA margin 48.3% in FY27E (+50 bp) and 49.8% in FY28E (+30 bp) as renovation falls to ~1.2% of revenue; FY29E unchanged. The ₹22 cr exceptional gain is not in our numbers.',
    'Capital allocation moved: Lemon Tree bought land in Bandra East for ~₹130 cr for an owned ~172-room Lemon Tree Premier (opening FY30, ~₹2 cr a key all-in). We add ₹160 cr to FY27E capex (management: ~₹200 cr spent so far this year) but no Bandra EBITDA before FY30. The Fleur scheme is at the NCLT; listing is targeted in CY27. We still model the group as it stands; the scheme remains a sensitivity.',
  ],
  valuation: {
    rows: [
      ['SOTP: hotels (primary)', `${sotp[0].mult}x Sep-28E EBITDA ₹${n0(sotp[0].metric)} cr`, Math.round(sotp[0].perShare)],
      ['Less: minorities (Fleur, 41.09%)', `21% of hotel EV less net debt: ₹${n0(-sotp[1].value)} cr`, Math.round(sotp[1].perShare)],
      ['Less: net debt Sep-28E', `₹${n0(-sotp[2].value)} cr incl. leases`, Math.round(sotp[2].perShare)],
      ['SOTP equity value', '', Math.round(sm.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the sum-of-the-parts method and the 16x Sep-28E EV/EBITDA (derived at initiation from Lemon Tree's own post-Covid multiple adjusted for the sector de-rating): the quarter raised earnings, not the evidence behind the multiple. Higher EBITDA lifts the value; the extra capex and a larger minority deduction offset part of it. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 12-Nov-2026 close of ₹${n0(M.price.last)}; the stock rose 4.6% on 12-Nov from ₹115.1 on results day. Post-results targets we found are higher (IDBI Capital ₹158, PL ₹160, both BUY): they use 20-22x EBITDA multiples; we stay at 16x.`,
    scen: [['Bear', SC.bear.tp, '12.5x: corporate demand stays soft, ARR stalls, GST/renovation costs fall slowly, openings slip'], ['Base', V.tp, `${sotp[0].mult}x Sep-28E EV/EBITDA, less minorities and net debt`], ['Bull', SC.bull.tp, '18x: corporate travel recovers, ARR +8-10% a year, margins pass 50% in FY28']],
  },
  risks: [
    'Corporate and IT-sector travel stay weak (Gurugram, Bengaluru, Hyderabad); oil prices and inflation hit discretionary travel.',
    'GST on rooms below ₹7,500 keeps costing ~2.4% of revenue if re-pricing above the threshold is slow.',
    'De-flagging of managed hotels on compliance (~250 rooms in Q2) recurs and slows net openings.',
    'Capital allocation: Bandra East and Fleur acquisitions (Warburg-funded, ~2,500 rooms targeted) add debt before EBITDA; the Maldives deal is on hold.',
    'Fleur scheme: NCLT and shareholder approvals, and the terms at listing, change Lemon Tree\'s share of Fleur.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 12-Nov-2026: the 11-Nov-2026 results, earnings presentation and call (we quote the transcript filed 17-Nov, which records the same call), broker notes of 12-Nov, and the 12-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LEMONTREE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(est.m)}%) attr ${r1(est.attr)} vs act ${act.rev} / ${r1(act.ebitda)} (${r1(act.m)}%) / ${r1(act.attr)}; EPS old ${oe.map(r1)} new ${ne.map(r1)}`);
