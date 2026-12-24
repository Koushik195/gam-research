// PHOENIXLTD Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and call).
// Writes data/raw/PHOENIXLTD/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/PHOENIXLTD.json; old estimates are the initiation's (history.json events[0]).
// Usage: node src/model.js PHOENIXLTD && node tools/authoring/PHOENIXLTD.update-Q2FY27.js && node src/model.js PHOENIXLTD
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PHOENIXLTD', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PHOENIXLTD.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`PHOENIXLTD model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v))}%`;

// Sources (all public by the 2-Nov-2026 close). The company website refuses automated fetches ("Request Rejected"),
// so the presentation and press-release figures are taken as reported on 30-31 Oct 2026; the call was held on
// 30-Oct-2026 (transcript filed later with the exchanges). Call remarks are short reported fragments, not a transcript.
const SRC = {
  bse: { t: 'Phoenix Mills unaudited consolidated results for the quarter to 30-Sep-2026, filed with BSE/NSE on 30-Oct-2026 (segment revenue as reported by CompoundingAI, 30-Oct-2026)', url: 'https://compoundingai.in/market-news/phoenixltd-q2-fy27-results-analysis' },
  call: { t: 'Phoenix Mills Q2FY27 earnings call, 30-Oct-2026, as summarised by Cofacto/CompoundingAI (31-Oct-2026)', url: 'https://compoundingai.in/market-news/phoenixltd-q2-fy27-earnings-call' },
  sov: { t: 'Sovrenn concall summary of the 30-Oct-2026 call (published 31-Oct-2026)', url: 'https://www.sovrenn.com/knowledge/the-phoenix-mills-q2-fy27-concall-15-rental-growth-1-3m-sq-ft-area-expansion-outlook-outlook' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/PHOENIXLTD/consolidated/' },
};

// Q2FY27 actual vs our implied Q2 estimate. GAM's Q2 estimate is the initiation's FY27E less Q1FY27 actual, spread
// over Q2-Q4 in FY26's seasonal pattern (Q2FY26 share of Q2-Q4FY26: revenue 1,115/3,469, EBITDA 667/2,073, owners'
// EPS 8.50/27.49). Retail rental: Q2FY26 Rs527 cr x 1.14 (initiation: existing malls +14%). Offices: Q1 Rs75 cr
// rising evenly to ~Rs105 cr in Q4 (initiation _why) = ~Rs85 cr. Owners' PAT = Screener EPS x 35.77 cr shares.
const ini = init.estimates;
const q1 = { rev: 1075, ebitda: 642, pat: 8.3 * sh, eps: 8.3, rent: 594, off: 75 };
const q2fy26 = { rev: 1115, ebitda: 667, pat: 8.5 * sh, eps: 8.5, rent: 527, off: 89 / 1.64 };
const act = { rev: 1153, ebitda: 710, pat: 326, eps: 9.11, rent: 605, off: 89 };
const est = {
  rev: (ini.sales[0] - q1.rev) * 1115 / 3469,
  ebitda: (ini.ebitda[0] - q1.ebitda) * 667 / 2073,
  pat: (ini.pat[0] - q1.pat) * 8.5 / 27.49,
  rent: 527 * 1.14, off: 85,
};
est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Miss is residential: annuity revenue ₹1,055 cr (+16% YoY)' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Retail rental income (₹ cr)', a: act.rent, e: est.rent, c: null, y: q2fy26.rent, q: q1.rent, f: 'n0' },
    { k: 'Office income (₹ cr)', a: act.off, e: est.off, c: null, y: q2fy26.off, q: q1.off, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Reported PAT ₹427 cr before minorities' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: FY27E less Q1FY27 actual, spread over Q2-Q4 in FY26\'s seasonal pattern; rental = existing malls +14% YoY; offices ~₹85 cr on the Q1-to-Q4 ramp. No pre-results consensus was found in public sources. Q2FY26 office income derived from the reported +64% YoY.',
  src: [SRC.bse, SRC.call, SRC.scr],
};

const ops = {
  verticals: [
    ['Retail consumption (₹4,685 cr)', -1.0, 25], ['Retail rental income (₹605 cr)', 1.9, 15], ['Retail EBITDA (₹639 cr)', 2.2, 18],
    ['Office income (₹89 cr)', 18.7, 64], ['Hospitality segment revenue (₹175 cr)', null, 15.6], ['Residential segment revenue (₹61 cr)', null, -65.2],
  ],
  geos: [
    ['Annuity revenue (₹1,055 cr)', null, 16], ['Annuity EBITDA (₹669 cr)', 3.1, 21], ['Annuity PAT before minorities (₹391 cr)', null, 31],
    ['Phoenix Mall of Asia: consumption', null, 68], ['Phoenix Mall of Asia: rental', null, 44], ['Operating free cash flow (₹631 cr)', null, 22],
  ],
  kpis: [
    ['Growth columns', 'INR', '', 'The "CC" headers of this page template read as rupee growth for Phoenix; left table = retail and segments, right = annuity and assets'],
    ['Rent / consumption (%)', '13', '12 (Q4FY26)', 'Long-term average 13.5-14%: room to reprice at renewals'],
    ['Consumption ex jewellery & electronics, YoY (%)', '22', '24', 'Fashion +22%, F&B +21%, entertainment +16%'],
    ['Office portfolio leased (%)', '79', '72', 'Rent-paying 54%; guided 70% by Mar-2027, 80% by Jun-Jul 2027'],
    ['St. Regis Mumbai', 'Income +13%', '', 'ARR +20%; hospitality EBITDA margin 44%'],
    ['Net debt (₹ cr)', '3,479', '3,658', 'Gross ₹6,117 cr, liquidity ₹2,638 cr; net debt/EBITDA 1.2x'],
    ['Average cost of debt (%)', '7.66', '7.69', 'Rating upgrade flagged as possible'],
    ['Capex (₹ cr)', '389', '~1,050', 'H1 ~₹1,440 cr incl. ~₹700 cr Chandigarh land in Q1'],
    ['CPP buyout, tranche 2', '₹1,350 cr', '', 'Due Nov-2026; stake in ISML 58.33% to 68.1% (we assumed ₹1,370 cr)'],
    ['Residential: sold, not yet booked', '₹120 cr', '', 'To be recognised in H2FY27; H1 residential revenue ₹62 cr'],
  ],
  src: [SRC.call, SRC.sov, SRC.bse],
};

const quotes = [
  ['CFO (reported)', 'Rental income growth of 14-15% for FY27 and FY28.', 'sov'],
  ['Management (reported paraphrase)', 'FY27 rental growth should naturally run 1-2 points above the original guidance; we are optimistic about crossing 15%.', 'call'],
  ['CFO (reported paraphrase)', 'October 2026 consumption growth is at least 20% on a normalised basis; Diwali timing means a clearer read only by late November.', 'sov'],
  ['MD & CEO (reported)', 'The core portfolio has 5% of area under active management and optimization.', 'sov'],
  ['Management (reported paraphrase)', 'It is too early to guide rental growth for FY29 and FY30; project targets keep elbow room for approvals.', 'call'],
  ['Management (reported paraphrase)', 'Kolkata is about 90% pre-leased with fit-outs from around Q2 CY2027; Surat is 50% pre-leased and opens in CY2028.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = ini, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const seg = k => F.seg[k].revenue;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  // Old segment revenue = initiation assumptions (base x growth): malls 3,410 / 3,911 / 4,654; offices 365 / 490 / 570; residential 455 / 405 / 215.
  drivers: [
    ['Existing-mall rental growth (%)', [14, 10, 9], [16, 10, 9]],
    ['Malls & annuity revenue (₹ cr)', [3410, 3911, 4654], seg('retail').map(r1)],
    ['Office revenue (₹ cr)', [365, 490, 570], seg('office').map(r1)],
    ['Office EBITDA margin (%)', [60, 68, 70], [62, 68, 70]],
    ['Residential & others revenue (₹ cr)', [455, 405, 215], seg('resi').map(r1)],
  ],
};

const P = V.sotp.parts, pv = n => P.find(p => p.name.startsWith(n));
const ev = ['Malls', 'Offices', 'Hotels', 'Residential'].reduce((s, n) => s + pv(n).perShare, 0);
const dcf = V.blend.methods.find(m => m.key === 'dcf');
const ups = Math.round(V.upside);
const out = {
  symbol: 'PHOENIXLTD', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Rent compounds on cue, flats lag; a 2% higher target cannot catch the rally. SELL retained',
  verdict: `Annuity in line to slightly ahead, residential behind: EBITDA ₹${n0(act.ebitda)} cr matched our path (${pc1((act.ebitda / est.ebitda - 1) * 100)}), revenue missed (${pc1((act.rev / est.rev - 1) * 100)}) on fewer flat hand-overs. We raise FY27-29E EPS by ${pc1((ne[0] / oe[0] - 1) * 100)} / ${pc1((ne[1] / oe[1] - 1) * 100)} / ${pc1((ne[2] / oe[2] - 1) * 100)} and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the downside is ${Math.abs(ups)}%: SELL.`,
  takeaways: [
    `Consumption ₹4,685 cr (+25% YoY, +22% ex jewellery and electronics) with no new mall area; retail rent ₹605 cr (+15%, our path ₹${n0(est.rent)} cr) and retail EBITDA ₹639 cr (+18%). Rent is 13% of tenant sales against a 13.5-14% long-run average: renewals have room.`,
    `Offices are filling faster than we modelled: income ₹89 cr (+64%; our ~₹85 cr), 79% leased (72% in June) but only 54% paying rent. Hospitality revenue +16% (St. Regis ARR +20%).`,
    `Consolidated revenue ₹${n0(act.rev)} cr (+3% YoY) was ${pc1((act.rev / est.rev - 1) * 100)} vs our path because residential booked only ₹61 cr (−65%); EBITDA margin ${r1(mg(act))}% (our ${r1(mg(est))}%). PAT to owners ₹${act.pat} cr (+7%), ${pc1((act.pat / est.pat - 1) * 100)} vs our path.`,
    `What changed: FY27E existing-mall rent growth to 16% (management: 1-2 points above the 14-15% guide), offices +₹10 cr with a 62% margin, residential cut ₹95 cr to ₹360 cr. Net EBITDA +1% / +1% / +1%; the 17x Sep-28E EV/EBITDA multiple is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the part of the thesis we never doubted: the malls compound. Consumption grew 25% on a flat area, rent 15%, and management now leans to the top of its 14-15% guide. Phoenix Mall of Asia (consumption +68%, rent +44%, 96% trading occupancy) shows how much a young mall can add as it matures; the older assets get their lift from renewals as rent-to-sales sits below the long-run average.',
    `Our estimates move little. FY27E EBITDA rises to ₹${n0(F.ebitda[0])} cr (was ₹${n0(old.ebitda[0])} cr): higher rent and office margin, less residential income, which is low-margin and was always a fading line. FY28-29E carry the higher FY27 rent base; we keep FY28-29E growth rates because the new malls (Kolkata, Surat, Palladium) do not open until late CY2027-CY2028 and management called FY29-30 guidance "too early".`,
    `The disagreement is the price, not the operations. At ₹${n0(M.price.last)} (+4% since our initiation, +3% on 2-Nov), Phoenix trades at about ${r1((M.meta.marketCap - 0) / F.ebitda[1])}x FY28E EBITDA on market value alone, before ₹3,479 cr of net debt, minorities and ₹4,193 cr still owed to CPP in three tranches. Our 17x Sep-28E multiple is Phoenix's own five-year median adjusted for the sector's de-rating; nothing in the quarter changes that evidence.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `17x Sep-28E EBITDA ₹${n0(P.slice(0, 4).reduce((s, p) => s + p.metric, 0))} cr (malls ₹${n0(pv('Malls').metric)} cr, offices ₹${n0(pv('Offices').metric)} cr, hotels ₹${n0(pv('Hotels').metric)} cr)`, Math.round(ev)],
      ['Less: net debt, minorities, CPP owed', 'Sep-28E net debt and minorities at book; CPP tranches net of book', Math.round(V.tp - ev)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged (17x Sep-28E EV/EBITDA: Phoenix's own one-year-forward median of 20.9x since 2021 times the realty sector's 18.7% de-rating), no roll-forward a month on. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(ups)}% below the 2-Nov-2026 close of ₹${n0(M.price.last)}. The stock closed at ₹1,957 on results day and rose 3.0% on 2-Nov. Even the bull case (19x, faster fill) is below the price.`,
    scen: [['Bear', SC.bear.tp, '11x: consumption slows to high single digits, new malls slip, offices fill slowly'], ['Base', V.tp, '17x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '19x: renewals reprice faster, new malls open on time and fill quickly, offices 90% let']],
  },
  risks: [
    'Upside risk to our SELL: the market keeps paying a scarcity premium for Grade-A malls; consumption growth stays above 20% and rent-to-sales converges to 14% faster.',
    'Upside: new malls (Kolkata 90% pre-leased, Palladium, Bengaluru expansion) open early and fill faster than our FY28-29E path.',
    'Downside: consumption slows (jewellery and electronics are a growing share at low rent-to-sales); new-mall delays (approvals "elbow room").',
    'Balance sheet: CPP tranches (₹1,350 cr in Nov-2026, two more to FY29) and ~₹1,800-2,300 cr a year of capex raise debt; rates.',
    'Residential: launches in Bengaluru and Kolkata (around Q1FY28) are lumpy and book revenue only on completion.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and investor presentation, the 30-Oct-2026 earnings call (as summarised on 30-31 Oct; the transcript was filed later), and the 2-Nov-2026 closing price (Screener.in daily series). The company website refused automated access, so presentation figures are as reported. No pre-results consensus was found. Key financials are consolidated, profit to owners. Page-template note: the "TCS IN" ticker, the "P/E, Sep-28E" method label and the FY26 one-off footnote are TCS-specific and do not apply; Phoenix (PHNX IN) is valued on 17x Sep-28E EV/EBITDA and had no such one-offs.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PHOENIXLTD Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%, bull ${out.bull} bear ${out.bear}; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EV part ${Math.round(ev)}`);
