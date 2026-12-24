// TECHM Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026 results and call).
// Writes data/raw/TECHM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios are read from data/models/TECHM.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js TECHM && node tools/authoring/TECHM.update-Q2FY27.js && node src/model.js TECHM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TECHM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TECHM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`TECHM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 16-Oct-2026 close). The call was held on 15-Oct-2026; the transcript file was posted later.
const SRC = {
  call: { t: 'Tech Mahindra Q2FY27 earnings call, 15-Oct-2026 (transcript on the company investor site)', url: 'https://insights.techmahindra.com/investors/tml-q2-fy-27-earnings-transcript.pdf' },
  pr: { t: 'Tech Mahindra Q2FY27 results and fact sheet, 15-Oct-2026, as reported by Business News Today (16-Oct-2026)', url: 'https://business-news-today.com/tech-mahindra-q2-fy27-results-profit-jumps-33-as-1bn-deal-wins-support-turnaround/' },
  bt: { t: 'Business Today, 16-Oct-2026 10:51 IST (consensus EBIT margin and PAT variance, Nirmal Bang, Systematix, Choice)', url: 'https://www.businesstoday.in/markets/stocks/story/tech-mahindra-shares-surge-as-q2-margins-beat-estimates-check-brokerage-targets-561969-2026-10-16' },
  scr: { t: 'Screener.in quarterly results (consolidated) and price series', url: 'https://www.screener.in/company/TECHM/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation path (assumptions.usdBuild._why / _marginWhy / _otherIncomeWhy):
// US$ revenue +1% QoQ on Q1's US$1,660 m, INR/USD 95.5 (FY27E), EBIT margin ~14.3%; other income = treasury
// ~Rs63 cr + misc ~Rs47 cr less ~Rs80 cr FX; finance cost Rs105 cr (Rs420 cr / 4); tax + minorities 28.2%; 88.6 cr shares.
const est = { usd: 1660 * 1.01 };
est.rev = est.usd * 95.5 / 10; est.ebit = est.rev * 0.143; est.pat = (est.ebit + 63 + 47 - 80 - 105) * (1 - 0.282); est.eps = est.pat / sh;
const act = { rev: 16180, usd: 1693, ebit: 2387, pat: 1586, eps: 17.88 };
const q1 = { rev: 15712, usd: 1660, ebit: 2738 - 479, pat: 1465, eps: 16.53 };
const q2fy26 = { rev: 13995, usd: 1693 / 1.068, ebit: 2165 - 469, pat: 1194, eps: 13.48 };
const mg = o => o.ebit / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Beat the LSEG mean (Reuters; figure not given)' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: q2fy26.usd, q: q1.usd, f: 'n0' },
    { k: 'CC growth QoQ (%)', a: 2.4, e: 1.0, c: null, y: null, q: null, f: 'pct', pp: true },
    { k: 'EBIT (₹ cr)', a: act.ebit, e: est.ebit, c: null, y: q2fy26.ebit, q: q1.ebit, f: 'n0' },
    { k: 'EBIT margin (%)', a: mg(act), e: mg(est), c: 14.56, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true, note: 'Consensus implied by Business Today (beat by 24 bp)' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 1649, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Consensus implied by Business Today (adj. PAT ₹1,610 cr was 2.4% below)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (US$ +1% QoQ, ₹95.5/US$, EBIT margin ~14.3%, FX loss ~₹80 cr, tax + minorities 28.2%). PAT is attributable; Q2 tax of 29.9% includes a one-time prior-period charge (26.6% without it, worth ~₹75 cr). EBIT on the company definition (EBITDA less depreciation). EPS basic, on ~88.6 cr shares outside the TML Benefit Trust, before the proposed 1:1 bonus.',
  src: [SRC.pr, SRC.call, SRC.bt, SRC.scr],
};

// Vertical and geography growth: TECHM discloses reported US$ growth by segment, not CC (BFSI CC +1.0% QoQ).
const ops = {
  verticals: [['Communications', 6.0, 9.5], ['Manufacturing', -3.9, 7.0], ['BFSI', 0.4, 4.6], ['Retail, transport & logistics', 9.6, 9.2], ['Technology, media & ent.', 2.8, 6.7], ['Healthcare & life sciences', 1.4, null], ['Others', -15.0, -14.1]],
  geos: [['Americas', 1.9, 4.1], ['Europe', 2.5, 16.2], ['Rest of world', null, 2.5], ['Total (CC)', 2.4, 7.2]],
  kpis: [
    ['New deal wins (US$ m)', '1,023', '1,078', 'LTM US$4,270 m, +34.8% YoY; fourth straight US$1 bn+ quarter'],
    ['Headcount', '152,206', '146,760', 'Net +5,446 (IT +1,928, BPS +3,440)'],
    ['IT utilisation (%)', '88.9', '87.0', 'Q2FY26: 84.4%'],
    ['LTM IT attrition (%)', '11.7', '11.8', ''],
    ['Free cash flow (US$ m)', '135', '167', '81% of PAT (Q1 108%): rebadged-deal ramp-up'],
    ['DSO (days)', '88', '84', ''],
    ['Cash & investments (US$ m)', '765', '1,026', 'Borrowings ex leases ~US$6 m'],
    ['Clients > US$50 m', '33', 'n.a.', 'Q2FY26: 26; >US$10 m: 118 (106)'],
    ['Interim dividend (₹/share)', '15', '-', '1:1 bonus proposed (completion expected Dec-2026)'],
  ],
  src: [{ t: 'Note: vertical and geography growth is reported US$ growth (Tech Mahindra gives no segment CC; BFSI CC +1.0% QoQ); only the Total row is CC' }, SRC.pr, SRC.call],
};

const quotes = [
  ['Mohit Joshi, CEO & MD', 'Positive momentum across our verticals and the ramp-up of large deals supported this performance, and we are now winning share based on our talent investment and their focus.', 'call'],
  ['Mohit Joshi, CEO & MD', 'We reiterate that we remain on track to achieve our full-year FY27 EBIT margin target of 15%.', 'call'],
  ['Mohit Joshi, CEO & MD', 'We expect normal seasonality. We continue to see some weaknesses in our European auto manufacturing business, but those are all manageable within the existing portfolio that we have.', 'call'],
  ['Mohit Joshi, CEO & MD', 'This whole deflation debate is completely warped, in the sense that the opportunity for us is not really to deliver only existing work more efficiently.', 'call'],
  ['Rohit Anand, CFO', 'A sequential revenue headwind associated with the program is expected in Q3 as well, though to a much smaller extent.', 'call'],
  ['Rohit Anand, CFO', 'The margin improvement was driven by strong volume growth and Project Fortius savings, partially offset by the wage hikes.', 'call'],
  ['Mohit Joshi, CEO & MD', 'We have grown at about 5.4% CC in the current quarter, but the past 2 quarters prior to this, right, we grew at upwards of 8%. And we fully expect to get back to that or higher levels of growth.', 'call'],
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
    ['US$ revenue growth (%)', [6.1, 5.0, 5.0], [6.6, 5.5, 5.0]],
    ['INR/US$', [95.5, 97.0, 98.5], [95.5, 97.0, 98.5]],
    ['EBIT margin (%)', [14.8, 15.3, 15.6], F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Tax + minorities (%)', [28.2, 28.2, 28.2], [28.8, 28.2, 28.2]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const out = {
  symbol: 'TECHM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Strong quarter, now fully in the price: growth and margin beat, but the stock ran 17% ahead of earnings. SELL retained',
  verdict: `A clear beat on revenue (+2.4% QoQ CC vs our ~1%) and margin (14.8% vs ~14.3%); PAT in line with our path after a one-off tax charge. We raise FY28-29E EPS by ~${Math.round(epsChg[1])}% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+15.6% YoY, +3.0% QoQ); US$${n0(act.usd)} m, +2.4% QoQ CC and +7.2% YoY CC, double the large-cap peers. Communications +6.0% QoQ on the Orange ramp and retail/logistics +9.6% more than offset manufacturing −3.9% (European auto programme pulled into Q1) and a soft BFSI (+0.4%).`,
    `EBIT margin 14.8% (+40 bp QoQ, +260 bp YoY; our ~14.3%, consensus ~14.6%) despite wage hikes: volume, Project Fortius savings, utilisation 88.9%. PAT ₹${n0(act.pat)} cr (+32.7% YoY) was in line with our ₹${n0(est.pat)} cr but ~2-4% below the street: FX losses kept other income at −₹7 cr and tax was 29.9% with a one-off.`,
    'Deal wins US$1,023 m (LTM US$4.27 bn, +34.8%); headcount +5,446. Weaker spots: FCF 81% of PAT (rebadged deals), DSO up to 88 days, cash down to US$765 m. Interim dividend ₹15; a 1:1 bonus is proposed.',
    `What changed: FY27E US$ growth 6.6% (was 6.1%), FY28E 5.5% (was 5.0%), EBIT margin +10 bp a year to 14.9% / 15.4% / 15.7%; FY27E EPS ${epsChg[0] < 0 ? 'slightly lower' : 'little changed'} (other income, tax). Valuation unchanged at 16x Sep-28E EPS. The stock rose from ₹1,524 at initiation to ₹${n0(M.price.last)}, ~20x our Sep-28E EPS.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the operating half of our initiation: Tech Mahindra is growing at about double the large-cap rate, the large deals are ramping (Orange), and the margin turnaround is on schedule, with management "on track" for 15% in FY27 and a twelfth straight quarter of expansion. We had already modelled the 15% target; the beat is that Q2 got to 14.8% through a wage-hike quarter.',
    'What it does not change is the valuation half. Our SELL rested on the multiple: 16x forward EPS after the sector\'s ~31% de-rating, against a stock pricing in a premium. After a 17% move since 30-Sep (8.6% on results day alone, from ₹1,649 on 15-Oct), the stock trades at ~20x Sep-28E EPS: above its own bull-case multiple (18x). A 1.6% upgrade to FY28-29E EPS cannot close that gap.',
    'Revenue: H1 US$3,353 m; we assume +1.2% / +1.5% QoQ in Q3/Q4 (a smaller auto headwind in Q3, normal furloughs) for FY27E US$6,806 m (+6.6%), and lift FY28E to +5.5% on the deal-win run-rate. Watch-points that cap our enthusiasm: BFSI slowed to +4.6% YoY, manufacturing has a second down quarter coming, cash conversion fell to 81% as rebadged deals ramp, and H-1B costs start in Q3. FY27E PAT is little changed because H1 other income (−₹113 cr) and Q2\'s one-off tax take back most of the operating beat.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (16x P/E on Sep-28E EPS: the stock's 23.3x median forward P/E since 2021 less the IT peer set's 31% de-rating; derived at initiation) and roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 16-Oct-2026 close of ₹${n0(M.price.last)}. Post-results targets range from ₹1,222 (Nirmal Bang, Sell) to ₹2,050 (ICICI Direct, Buy); most brokers use 18-20x. Per-share values are before the proposed 1:1 bonus (they halve once it is done).`,
    scen: [['Bear', SC.bear.tp, '13x: AI deflation reaches run contracts and telecom clients, margin stalls below 15%'], ['Base', V.tp, '16x Sep-28E'], ['Bull', SC.bull.tp, '18x: ~7% US$ growth persists, margin ~16.5% by FY29, partial sector re-rating']],
  },
  risks: [
    'Upside risk to our SELL: sustained double-the-peers growth and continued margin gains could justify the street\'s 18-20x; the sector could re-rate.',
    'Large-deal concentration: the communications ramp (Orange) and rebadged deals carry onsite-heavy, lower-margin work and weaker cash conversion.',
    'Manufacturing (European auto) and BFSI slowdowns; a second down quarter in manufacturing is already guided.',
    'FX: hedge MTM losses have kept other income negative; rupee appreciation would cut revenue and margin.',
    'US visa (H-1B) costs from Q3FY27; AI-led pricing pass-backs in renewals.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results, fact sheet and earnings call, results-day news and broker notes, and the 16-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TECHM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)}, EPS chg ${epsChg}`);
