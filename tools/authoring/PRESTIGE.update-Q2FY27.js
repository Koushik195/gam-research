// Prestige Estates Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results; the
// earnings call was held on 6-Nov-2026 afternoon). Writes data/raw/PRESTIGE/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/PRESTIGE.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js PRESTIGE && node tools/authoring/PRESTIGE.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PRESTIGE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PRESTIGE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`PRESTIGE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'Prestige Estates Q2FY27 investor presentation, 5-Nov-2026 (company website)', url: 'https://d1t2fddy6amcvs.cloudfront.net/investors/financial-performance/fy-2026-2027/Investor_presentation_-_Q2_FY27.pdf' },
  call: { t: 'Prestige Estates Q2FY27 earnings call hosted by Axis Capital, 6-Nov-2026 (transcript on the company website)', url: 'https://d1t2fddy6amcvs.cloudfront.net/investors/transcript-of-investor-calls/AxisCap-PrestigeEstates-Nov06-2026.pdf' },
  ians: { t: 'IANS, "Prestige Estates Q2 profit slumps 48 pc to Rs 224 crore", Mumbai, 5-Nov-2026', url: 'https://www.ap7am.com/en/139257/prestige-estates-q2-profit-slumps-48-pc-to-rs-224-crore-revenue-falls-15-pc' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/PRESTIGE/consolidated/' },
};

// Segment revenue, Rs cr. Q2 = H1 (presentation segment table) less Q1 (Q1FY27 presentation, segments.json).
// Model lines: dev = residential; rental = office + retail + "others" (sub-lease rent, Ind AS 116); services = hotels + services.
const q1 = { dev: 1678.9, office: 160.4, retail: 79.7, hotel: 300, svc: 284.9, devE: 361.8 };
q1.other = 2675 - (q1.dev + q1.office + q1.retail + q1.hotel + q1.svc);
const h1 = { dev: 2838.9, office: 322.8, retail: 158.6, hotel: 607.6, svc: 469.0, other: 338.4, devE: 697.7 };
const q2 = {}; for (const k of Object.keys(h1)) q2[k] = h1[k] - q1[k];
const line = o => ({ dev: o.dev, rental: o.office + o.retail + o.other, services: o.hotel + o.svc });
const A2 = line(q2), A1 = line(q1);

// GAM Q2 estimate = the initiation's FY27E less Q1 actual, spread evenly over Q2-Q4 (the initiation gave no
// quarterly phasing), each line at its FY27E operating margin; other income, interest and depreciation the same way;
// profit to owners after the 33% tax-plus-minorities rate.
const S0 = { dev: [10297.1, 21.5], rental: [1794.9, 84], services: [2397.2, 24] };
const est = { seg: {} }; let eb = 0;
for (const [k, [fy, m]] of Object.entries(S0)) { est.seg[k] = (fy - A1[k]) / 3; eb += est.seg[k] * m / 100; }
est.rev = est.seg.dev + est.seg.rental + est.seg.services; est.ebitda = eb;
est.pbt = eb + (420 - 160) / 3 - (1720 - 418) / 3 - (941.9 - 226) / 3; est.pat = est.pbt * 0.67; est.eps = est.pat / sh;
const act = { rev: 2060, ebitda: 926, oi: 164, int: 482, dep: 243, pbt: 364, patRep: 256, eps: 5.20 }; act.pat = act.eps * sh;
const q1a = { rev: 2675, ebitda: 849, eps: 5.48 }; q1a.pat = q1a.eps * sh;
const yA = { rev: 2432, ebitda: 910, eps: 9.99 }; yA.pat = yA.eps * sh;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yA.rev, q: q1a.rev, f: 'n0' },
    { k: '  Residential (on handover)', a: A2.dev, e: est.seg.dev, c: null, y: null, q: A1.dev, f: 'n0' },
    { k: '  Rent: offices, malls, sub-lease', a: A2.rental, e: est.seg.rental, c: null, y: null, q: A1.rental, f: 'n0' },
    { k: '  Hotels and services', a: A2.services, e: est.seg.services, c: null, y: null, q: A1.services, f: 'n0' },
    { k: 'EBITDA excl. other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yA.ebitda, q: q1a.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.ebitda / act.rev * 100, e: est.ebitda / est.rev * 100, c: null, y: yA.ebitda / yA.rev * 100, q: q1a.ebitda / q1a.rev * 100, f: 'pct', bp: true },
    { k: 'Residential EBITDA margin (%)', a: q2.devE / q2.dev * 100, e: 21.5, c: null, y: null, q: q1.devE / q1.dev * 100, f: 'pct', bp: true },
    { k: 'Profit to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yA.pat, q: q1a.pat, f: 'n0', note: 'Reported PAT ₹256 cr before minorities' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yA.eps, q: q1a.eps, f: 'n2' },
    { k: 'Pre-sales (₹ cr)', a: 7225, e: null, c: null, y: 6017.3, q: 6579.3, f: 'n0' },
    { k: 'Collections (₹ cr)', a: 5294, e: null, c: null, y: 4212.8, q: 4802.2, f: 'n0' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1 actual, spread evenly over Q2-Q4, at FY27E margins (residential 21.5%, rent 84%, hotels and services 24%), tax plus minorities 33%. Segment split = H1 segment table less Q1 (residential ₹2,839 cr H1, ₹1,679 cr Q1). No pre-results consensus found on file. Profit to owners = EPS x ${r1(sh)} cr shares.`,
  src: [SRC.ppt, SRC.scr, SRC.ians],
};

const pct = (a, b) => (a / b - 1) * 100;
const ops = {
  verticals: [['Residential revenue', pct(q2.dev, q1.dev), null], ['Office revenue', pct(q2.office, q1.office), null], ['Retail revenue', pct(q2.retail, q1.retail), null], ['Hotel revenue', pct(q2.hotel, q1.hotel), null], ['Services revenue', pct(q2.svc, q1.svc), null], ['Sub-lease and other rent', pct(q2.other, q1.other), null]],
  geos: [['Pre-sales (value)', pct(7225, 6579.3), 20], ['Pre-sales, Prestige share', null, 31], ['Area sold (msf)', pct(5.84, 6.04), 32], ['Collections', pct(5294, 4802.2), 26], ['Apartment realisation (₹/sft)', null, -16], ['Mall gross turnover', null, 10]],
  kpis: [
    ['Pre-sales (₹ cr)', '7,225', '6,579', 'H1 ₹13,804 cr (-24% YoY); 3,910 units, 5.84 msf; FY27 guidance ₹36,000 cr kept'],
    ['Pre-sales by city (₹ cr)', 'Blr 3,927', '', 'Hyderabad 1,107, Mumbai 848, Chennai 824, NCR 441'],
    ['Collections (₹ cr)', '5,294', '4,802', 'FY27 guidance ₹24,000-25,000 cr; operating cash flow ₹2,680 cr in Q2'],
    ['Sold, not yet booked as revenue (₹ cr)', '75,585', '70,280', 'Revenue on handover; +₹5,305 cr in the quarter'],
    ['Residential completions (msf)', '4.27', '0.7', 'H1 5.0 msf: the handovers that drive H2 revenue'],
    ['Net debt (₹ cr)', '12,122', '11,915', 'Debt/equity 0.70; average cost 9.09%; JV debt ₹2,400 cr (Prestige share)'],
    ['Exit rent, offices / retail (₹ cr)', '884 / 278', '', 'Malls 99% occupied; FY28 exit-rent plan cut to ₹2,794 cr (₹2,956 cr in Q1)'],
    ['Hotels: occupancy / ARR', '70% / ₹15,143', '', 'H1; Delhi Aerocity Marriott Marquis keys to Marriott on 28-Nov-2026'],
    ['CPP Investments in hotel arm (₹ cr)', '1,500', '', 'First tranche received Oct-2026 (₹950 cr secondary, ₹550 cr primary); 2 x ₹750 cr to follow'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Irfan Razack, Chairman & MD', 'We will stick to the INR36,000 crores. We do not want to overpromise, underdeliver.', 'call'],
  ['Irfan Razack, Chairman & MD', 'If RERA comes for all these five projects, I think all these five can be launched in this quarter. If there is a slip on the RERA, then it is a different story.', 'call'],
  ['Amit Mor, CFO', 'Overall, for the entire year, we expect our total gross collections to be in the range of INR24,000 crores, INR25,000 crores. Operating cash flows will be in the range of INR9,000 crores.', 'call'],
  ['Amit Mor, CFO', 'In some of the cases, the approvals are slightly delayed, because of which we have just revised the completion timelines. If you see the ongoing portfolio, there is no delay in construction.', 'call'],
  ['Amit Mor, CFO', 'Right now, it is close to 16%, and once both the tranches are received, we move to 27%.', 'call'],
  ['Irfan Razack, Chairman & MD', 'Hyderabad is still a very strong market, good market, but because of this free FSI policy, there will be a lot of inventory that keeps coming. We need to be careful.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oseg = { dev: [10297.1, 12994.9, 15489.9], rental: [1794.9, 2299.3, 3299.5] };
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
    ['Residential revenue growth (%)', [14.1, 26.2, 19.2], [-5.8, 58.8, 14.8]],
    ['Residential margin (%)', [21.5, 22.5, 23.5], [24, 24, 24.5]],
    ['Rent revenue growth (%)', [16.6, 28.1, 43.5], [10.4, 32.4, 37.8]],
    ['Tax + minorities (% of PBT)', [33, 32, 32], [36, 34, 33]],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), nav = V.blend.methods.find(m => m.key === 'sotp');
const up = V.upside;
const out = {
  symbol: 'PRESTIGE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Strong selling, slow handovers: FY27E profit cut 17%; the stock has run 10% further ahead of book. SELL',
  verdict: `A clear miss on booked revenue and profit, a beat on pre-sales, collections and residential margin. We cut FY27E EPS by ${Math.abs(Math.round((ne[0] / oe[0] - 1) * 100))}% (handovers move into FY28) and trim the target to ₹${n0(V.tp)} (₹${n0(prev.tp)}); at ₹${n0(M.price.last)} that is ${Math.abs(Math.round(up))}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (-15% YoY, -23% QoQ), about half our ₹${n0(est.rev)} cr path: residential handovers were only ~₹${n0(A2.dev)} cr. Profit to owners ₹${n0(act.pat)} cr (-48% YoY) vs our ₹${n0(est.pat)} cr. Revenue is booked on handover, so this is timing, but H1 is just 28% of our old FY27E residential revenue.`,
    `Under the surface the quarter was good: pre-sales ₹7,225 cr (+20% YoY), collections ₹5,294 cr (+26%), operating cash flow ₹2,680 cr, and residential EBITDA margin ~29% (H1 24.6% vs our 21.5%). Unbooked sold revenue rose to ₹75,585 cr.`,
    'Hotel arm: CPP Investments paid the first ₹1,500 cr in October (₹950 cr to Prestige for shares, ₹550 cr into the hotel company), now ~16%, ~27% after two more ₹750 cr tranches. Net debt ₹12,122 cr (+₹207 cr QoQ).',
    'What changed: FY27E residential revenue cut to ₹8,500 cr (₹10,300 cr), FY28E raised to ₹13,500 cr; residential margin up 150-250 bp; FY28-29 exit-rent plan lowered ~5%; more profit to minorities. The 2.5x P/B multiple is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms both halves of our initiation case. The business is selling well (H2 launches of ₹46,000 cr, at least ₹20,000 cr in Q3 if RERA approvals come) and collecting cash; but booked profit, which is what the book value and our P/B target rest on, lags pre-sales by two to four years and keeps slipping: H1 residential revenue of ₹2,839 cr compares with management\'s July range of ₹11,000-12,000 cr for the year.',
    `Estimates: FY27E revenue ₹${n0(F.sales[0])} cr (${r1((F.sales[0] / old.sales[0] - 1) * 100)}%), EPS ₹${r1(ne[0])} (₹${r1(oe[0])}). Q2 completions of 4.27 msf of homes support an H2 twice H1, and the deferred revenue lands in FY28E (EPS ₹${r1(ne[1])}, ${r1((ne[1] / oe[1] - 1) * 100)}%). Higher residential margins (overheads spread over larger handovers in FY28) offset a lower rent path and a larger minority share of hotel profit.`,
    `The stock rose from ₹1,482 at initiation to ₹${n0(M.price.last)} (it ran from ₹1,392 on 28-Oct to ₹1,643 on 5-Nov, before results), driven by the pre-sales recovery. It now trades at ${r1(M.price.last / F.bvps[1])}x FY28E book. Our P/B target already pays 2.5x, the stock's own median forward multiple; the market is paying for the ₹36,000 cr pre-sales guidance and the NAV, which our NAV cross-check (₹${n0(nav.value)}) does not support at today\'s price.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${n0(pb.metric)}/share`, Math.round(pb.value)],
      ['NAV at 1.0x (cross-check)', 'Projects, land, rent assets at cap rates, hotels at Prestige\'s 84%, less net debt net of CPP cash', Math.round(nav.value)],
    ],
    text: `Method and multiple unchanged (2.5x P/B on Sep-28E book; NAV cross-check). Book moves little because the profit cut is in FY27E and part comes back in FY28E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 6-Nov-2026 close of ₹${n0(M.price.last)}. Not in our book: the equity gain on CPP's ₹950 cr secondary purchase (roughly ₹40-50 a share of target at 2.5x), which would not change the rating.`,
    scen: [['Bear', SC.bear.tp, '1.4x book: approvals and labour push handovers out, margin 3 pts lower'], ['Base', V.tp, '2.5x Sep-28E book'], ['Bull', SC.bull.tp, '3.35x book: handovers 8% faster, margin +2 pts, rent builds faster']],
  },
  risks: [
    'Upside risk to our SELL: H2 launches (Thane, Noida, Bengaluru, Goa, Chambers 51) sell out and the market keeps valuing Prestige on pre-sales and NAV with a premium rather than on book.',
    'Handovers: approvals, labour and RERA timing move revenue between years; a large H2 catch-up would lift FY27E.',
    'Hyderabad oversupply (free-FSI policy) could slow sales and prices in Prestige\'s second-largest market.',
    'Office lease-up: BKC and Chambers 51 leasing paused for top-tier tenants; upcoming-project approvals already pushed the rent schedule.',
    'Leverage: net debt ₹12,122 cr plus ₹2,400 cr in JVs while ₹4,000-5,000 cr of land and ₹5,000 cr of hotel capex are planned.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and investor presentation, the 6-Nov-2026 earnings call, results-day news, and the 6-Nov closing price (Screener.in daily series). Broker reports after the results were not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PRESTIGE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${Math.round(act.pat)}; q2 split ${JSON.stringify(A2)}`);
