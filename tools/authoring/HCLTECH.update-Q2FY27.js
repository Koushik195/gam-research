// HCLTECH Q2FY27 results update (dated 13-Oct-2026, the trading day after the 12-Oct-2026 results and call).
// Writes data/raw/HCLTECH/research/updates/Q2FY27.json, read by public/update.html. Model numbers (new estimates,
// target, scenarios) come from data/models/HCLTECH.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js HCLTECH && node tools/authoring/HCLTECH.update-Q2FY27.js && node src/model.js HCLTECH
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HCLTECH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HCLTECH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-13';
if (M.meta.asOf !== DATE) throw new Error(`HCLTECH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 13-Oct-2026). NSE's archive refused our automated fetch of the investor
// release, so company figures are taken from the earnings call (12-Oct-2026; transcript later filed with BSE)
// and Screener's quarterly table; broker reactions from Business Today (13-Oct-2026, 09:10 IST).
const SRC = {
  call: { t: 'HCLTech Q2FY27 earnings call, 12-Oct-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ccce0001-ff5d-4875-b1e5-5c558669f49c.pdf' },
  ir: { t: 'HCLTech Q2FY27 investor release, filed with NSE 12-Oct-2026 (not fetched: NSE refused automated access)', url: 'https://nsearchives.nseindia.com/corporate/HCLTECH_12102026170757_InvestorRelease_5.pdf' },
  bt: { t: 'Business Today, 13-Oct-2026 09:10 IST: Nomura, MOFSL, Nirmal Bang, Nuvama reactions; 26 Bloomberg targets', url: 'https://www.businesstoday.in/markets/stocks/story/hcl-tech-share-price-targets-suggest-limited-upside-what-jpmorgan-jefferies-citi-say-561157-2026-10-13' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBIT = operating profit less depreciation) and daily closes', url: 'https://www.screener.in/company/HCLTECH/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation: FY27E US$ revenue US$15,092 m (+2.9%: segment build in
// assumptions usdBuild, HPE Telco excluded) less Q1's US$3,650 m needs ~2.2% QoQ growth in each of Q2-Q4; Rs95.81/US$
// (30-Sep spot, held); EBIT margin 17.9% (FY27E EBIT Rs25,457 cr less Q1's Rs5,831 cr, over the remaining revenue);
// other income Rs360 cr and finance cost Rs180 cr (a quarter of FY27E), tax 24.8%; EPS on 271.35 cr shares.
const est = { usd: 3650 * 1.022 };
est.rev = est.usd * 95.81 / 10; est.ebit = est.rev * 0.179; est.pat = (est.ebit + 360 - 180) * (1 - 0.248); est.eps = est.pat / 271.35;
const act = { rev: 35620, usd: 3724, ebit: 7439 - 1012, pat: 5132, eps: 18.91 };
const q1 = { rev: 34579, usd: 3650, ebit: 6870 - 1039, pat: 4624, eps: 17.04 };
const q2fy26 = { rev: 31942, usd: null, ebit: 6545 - 1043, pat: 4235, eps: 15.61 };
const mg = o => o.ebit / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: null, q: q1.usd, f: 'n0' },
    { k: 'CC growth QoQ (%)', a: 2.3, e: 2.2, c: 2.7, y: null, q: null, f: 'pct', pp: true, note: 'Consensus as cited by Nomura; actual includes 97 bp inorganic' },
    { k: 'EBIT (₹ cr)', a: act.ebit, e: est.ebit, c: null, y: q2fy26.ebit, q: q1.ebit, f: 'n0' },
    { k: 'EBIT margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true, note: 'Screener basis; company-reported 18.2% vs consensus 17.6% (Nomura)' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Attributable to owners' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (US$ +2.2% QoQ, ₹95.81/US$, EBIT margin 17.9%, tax 24.8%). EBIT here is Screener operating profit less depreciation (18.0%); the company reports 18.2% (19.0% before 84 bp of restructuring), up 131 bp QoQ and 71 bp YoY. PAT beat is helped by a 21% tax rate; other income fell to ₹234 cr (Q1 ₹361 cr).',
  src: [SRC.call, SRC.scr, SRC.bt],
};

const ops = {
  verticals: [['IT & Business Services', 2.7, 4.4], ['Engineering & R&D Services', 4.1, 2.1], ['Services (total)', 3.0, 4.0], ['HCLSoftware', -5.8, -11.2], ['Retail & CPG', null, 14.0], ['Financial Services', null, 7.1]],
  geos: [['USA', null, 3.5], ['Europe', null, -0.3], ['Rest of World', null, 11.4], ['India', null, 21.8]],
  kpis: [
    ['New deal bookings (US$ bn)', '3.3', '2.4', '+27% YoY, +35% QoQ; second-highest quarter, record H1'],
    ['Advanced AI revenue (US$ m)', '219', '171', '+28.4% QoQ, +78% YoY; 5.9% of revenue; run-rate US$876 m'],
    ['HCLSoftware ARR (US$ m)', '1,134', '1,063', '+7.8% YoY (+2.6% excluding Jaspersoft)'],
    ['Inorganic revenue (US$ m)', '35.6', '', 'HPE Telco ~21 (two months), Jaspersoft ~15; +97 bp to QoQ growth'],
    ['Headcount', '230,339', '223,889', 'Net +6,450'],
    ['LTM attrition (%)', '12.8', '', ''],
    ['DSO incl. unbilled (days)', '84', '86', ''],
    ['Net cash (US$ bn)', '2.56', '', 'Gross cash US$2.66 bn; LTM FCF/NI 87%'],
    ['Interim dividend (₹/share)', '12', '12', 'Record date 16-Oct-2026; LTM payout 88.6%'],
  ],
  src: [SRC.call],
};

const quotes = [
  ['C Vijayakumar, CEO & MD', 'Our FY27 growth guidance is now 2.5% to 4%, and our EBIT margin guidance remains at 17.5% to 18.5%. Services revenue growth guidance is 3% to 4%.', 'call'],
  ['C Vijayakumar, CEO & MD', 'We are in a volatile world, and we don\'t want to increase our guidance ... For Services, we feel confident to be slightly above the midpoint.', 'call'],
  ['C Vijayakumar, CEO & MD', 'As we called out when we announced the mega deal, it\'s not going to contribute to any revenue in Q3 or Q4. It is going to come in Q1 of next year.', 'call'],
  ['C Vijayakumar, CEO & MD', '18% to 19% is our desired band, but ... we would always want to invest to gain more capability and differentiation, rather than optimize margins in this phase of the industry.', 'call'],
  ['Shiv Walia, CFO', 'This year, and particularly in Q2, we had lesser multiyear licenses that were due for renewal compared to last year ... The reported revenue decline does not accurately reflect the underlying health of the software business.', 'call'],
  ['Shiv Walia, CFO', 'Total inorganic contribution in the quarter stands at $35.6 million, which aided sequential revenue growth by 97 basis points.', 'call'],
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
    ['US$ revenue growth (%)', [2.9, 3.9, 3.7], [3.3, 4.3, 3.8]],
    ['INR/US$', [95.53, 95.81, 95.81], [95.50, 95.81, 95.81]],
    ['EBIT margin (%)', [17.7, 18.0, 18.0], F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Tax rate (%)', [24.8, 24.8, 24.8], [24.0, 24.8, 24.8]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside;
const out = {
  symbol: 'HCLTECH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-12', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Services and margins beat, Software slumps; EPS up ~2%, but the 8% rally leaves HCLTech further above value: SELL',
  verdict: `In line with us on revenue and EBIT, ahead of the street on margin, and a PAT beat helped by tax. We raise FY27-29E EPS by 1.7-2.0% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after an 8.4% jump to ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(up))}% above it: SELL.`,
  takeaways: [
    `Revenue US$${n0(act.usd)} m, +2.3% QoQ CC (+2.6% YoY), in line with our ~2.2% path but below the street's 2.7% (Nomura); 97 bp was inorganic (HPE Telco, Jaspersoft). Services grew 3.0% QoQ CC (ITBS +2.7%, ERS +4.1%); HCLSoftware fell 5.8% QoQ and 11.2% YoY on fewer multi-year licence renewals.`,
    `EBIT margin 18.2% as reported (+131 bp QoQ; 19.0% before restructuring) vs the street's 17.6%: AI-led efficiencies, higher-margin Advanced AI work and SG&A leverage. PAT ₹${n0(act.pat)} cr (+21% YoY) was ${r1((act.pat / est.pat - 1) * 100)}% above our path, also helped by a 21% tax rate.`,
    'Bookings US$3.3 bn (+27% YoY, record H1); Advanced AI revenue US$219 m (+78% YoY, 5.9% of revenue); headcount +6,450. FY27 guidance moved to 2.5-4% CC (from 1-4%) only because of 87 bp of acquisitions: organic midpoint unchanged; margin band 17.5-18.5% kept.',
    'What changed: we add HPE Telco, lift ITBS margins by 30 bp and cut organic Software growth to -6% for FY27. EPS rises ~2%; the 13x Sep-28E P/E is unchanged, so the target moves only ₹20 while the stock rose ₹103 on results day.',
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the question the initiation left open (have the telecom and manufacturing ramp-downs bottomed?) with a yes: management says the assumptions "played out", Services grew 3% QoQ and growth was broad across verticals and geographies. Advanced AI is now a visible, margin-accretive line (7-10 pp above traditional services, per management).',
    'But it does not change the earnings power by much. Organic growth guidance is unchanged at the midpoint, the mega deal adds nothing until Q1FY28, and HCLSoftware (~8% of Q2 revenue) is shrinking in reported terms even as ARR grows. Management will reinvest efficiency gains rather than move above the 17.5-18.5% band. Our FY27E EBIT margin rises to 17.8% (was 17.7%), FY28-29E to ~18.2%: upper half of the band, not above it.',
    `Revenue: H1 US$7,374 m; we model FY27E US$ growth of 3.3% (was 2.9%) including ~US$83 m from HPE Telco, which the initiation left out, and FY28E 4.3% with the mega-deal ramp. Rupee path unchanged (₹95.81 spot for H2). Net: EPS ₹${r1(ne[0])} / ₹${r1(ne[1])} / ₹${r1(ne[2])} for FY27-29E, up ~2%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 13x Sep-28E EPS, HCLTech's 19.8x median one-year-forward P/E since Apr-2021 cut by the 34.5% median de-rating of eight Indian IT peers (initiation, 30-Sep-2026). One quarter of better margins does not change that evidence: organic growth guidance is unchanged and the sector de-rating has not reversed. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 13-Oct-2026 close of ₹${n0(M.price.last)} (12-Oct: ₹1,223). The street is split: 26 Bloomberg targets run from ₹1,050 (Citi) to ₹1,530 (Axis Capital), mean ₹1,278; Nirmal Bang SELL ₹1,014 (13x), Nuvama HOLD ₹1,250 (16x), Nomura ₹1,330 (16x FY28), MOFSL BUY ₹1,450 (18x FY28). Our target sits at the bottom of that range because our multiple is the lowest; the DCF (₹${n0(dcf.value)}) is the one method near the price.`,
    scen: [['Bear', SC.bear.tp, '11x: AI deflation outruns new work, margin ~16.5%, Software keeps shrinking'], ['Base', V.tp, '13x Sep-28E'], ['Bull', SC.bull.tp, '16x: half the sector de-rating reverses, Services 6-7% CC, margin top of band']],
  },
  risks: [
    'Upside risk to our SELL: Advanced AI keeps compounding at 70%+ and lifts margins into the 18-19% "desired band"; the sector re-rates (the stock is already pricing ~17x Sep-28E EPS).',
    'Mega deal (US$1.14 bn) ramps faster or earlier than Q1FY28; more large deals convert from the record H1 bookings.',
    'HCLSoftware: Q3 seasonal licence step-up larger than we model; ARR growth (+7.8%) feeds through to revenue.',
    'Downside: two telecom clients and one manufacturing client cut further; AI deflation in renewals; rupee appreciation (each 1% ≈ 2% of EPS).',
    'Acquisitions (HPE Telco, Jaspersoft) and the AI data-centre build dilute margins or returns more than guided.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Oct-2026: the 12-Oct-2026 results and earnings call, results-day broker reactions (Business Today, 13-Oct), and the 13-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HCLTECH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)} margin ${r1(mg(est))}`);
