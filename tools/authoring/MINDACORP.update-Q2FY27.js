// Minda Corporation Q2FY27 (Jul-Sep 2026; March year-end, the company's FY2027) results update, dated 4-Nov-2026: the
// trading day after the 3-Nov-2026 results (board meeting 3-Nov; press release on the wires at 15:47 IST, after the close;
// earnings call the same afternoon). Writes data/raw/MINDACORP/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/MINDACORP.json; old estimates are the initiation's
// (history.json); old drivers from public/frozen/MINDACORP.json.
// Usage: node src/model.js MINDACORP && node tools/authoring/MINDACORP.update-Q2FY27.js && node src/model.js MINDACORP
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MINDACORP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MINDACORP.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'MINDACORP.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`MINDACORP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OA = FZ.research.assumptions, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
// The engine's price series stops at 30-Oct-2026 (Rs632.45); the 4-Nov close is Screener's daily point (NSE).
const PX = 678.55, PXDATE = '2026-11-04';
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 4-Nov-2026). BSE's announcement search refuses automated requests; the filings
// below were reached through their direct BSE links. The call transcript was filed later: it is used only for the wording
// of what was said on the 3-Nov call (the audio was filed with the exchanges on 3-Nov).
const SRC = {
  res: { t: 'Minda Corporation unaudited consolidated and standalone results, quarter and half year ended 30-Sep-2026 (approved by the board 3-Nov-2026; filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=526917ff-c262-4834-91ba-af26b76868fc.pdf' },
  ppt: { t: 'Minda Corporation Q2 and H1 FY2027 investor presentation, 3-Nov-2026 (filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1fe9f37c-2ee7-4b2b-8885-b5b58a17f18d.pdf' },
  call: { t: 'Minda Corporation Q2FY27 earnings call, 3-Nov-2026 (hosted by Emkay Global; audio filed 3-Nov-2026, transcript later filed with BSE/NSE)', url: 'https://sparkminda.com/Uploads/prospectus/2149pdctfile_10048524.mp3' },
  pr: { t: 'Minda Corporation press release on the Q2 and H1 FY2027 results, as carried by EquityBulls, 3-Nov-2026 15:47 IST', url: 'https://www.equitybulls.com/news/378410' },
  bt: { t: 'Business Today, "Minda Corporation shares fall 6%; Choice, Monarch retain Buy calls", 4-Nov-2026 14:55 IST', url: 'https://www.businesstoday.in/markets/stocks/story/minda-corporation-shares-fall-choice-monarch-retain-buy-calls-565638-2026-11-04' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price series (4-Nov-2026 close ₹678.55)', url: 'https://www.screener.in/company/MINDACORP/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E less Q1 actuals (revenue ₹7,721 - 1,846 cr; EBITDA ₹896 - 212 cr,
// i.e. 11.6% over Q2-Q4), revenue split on FY26's Q2-Q4 (Q2 ₹1,535 of ₹4,799 cr: Q2-Q4 +22.4% YoY with Minda Vast).
// Below EBITDA, a third of the FY27E remainder after Q1: D&A (278 - 68.8), finance cost (118 - 31.5), recurring other
// income (12 - 1.6), associates and JVs after tax (77 - 17.9), minorities (6 - 0.2); tax 27% before associates.
const Q2W = 1535 / (1535 + 1560 + 1704);
const est = { rev: (init.estimates.sales[0] - 1846.3) * Q2W };
est.margin = (init.estimates.ebitda[0] - 212) / (init.estimates.sales[0] - 1846.3) * 100;
est.ebitda = est.rev * est.margin / 100;
est.assoc = (77 - 17.87) / 3;
est.pat = (est.ebitda - (OF.dep[0] - 68.81) / 3 - (OA.interest[0] - 31.46) / 3 + (12 - 1.62) / 3) * 0.73 + est.assoc - (6 - 0.22) / 3;
est.eps = est.pat / sh;
// Actuals (consolidated statement, ₹ cr; EBITDA = revenue less materials (incl. purchases and stock change), employee and other
// expenses). PAT = profit attributable to owners (minorities -₹0.1 cr). Q1FY27 PAT before the ₹106 cr gain on Minda Vast.
const act = { rev: 2189.3, ebitda: 257.39, assoc: 25.62, pat: 143.09, patTot: 142.97 };
const q1 = { rev: 1846.3, ebitda: 212.03, assoc: 17.87, pat: 206.03 - 106.26 };
const ly = { rev: 1535.4, ebitda: 178, assoc: 17.13, pat: 84.64 };
[act, q1, ly].forEach(o => { o.eps = o.pat / sh; });
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.margin, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Share of associates and JVs (₹ cr)', a: act.assoc, e: est.assoc, c: null, y: ly.assoc, q: q1.assoc, f: 'n0' },
    { k: 'PAT, owners, before exceptional (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, fully diluted (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1 actuals, split on FY26's Q2-Q4 pattern (Q2 ${r1(Q2W * 100)}%): revenue ₹${n0(est.rev)} cr at an ${r1(est.margin)}% EBITDA margin, PAT ₹${n0(est.pat)} cr. No pre-results poll or broker preview was found; management said the quarter beat consensus. PAT is attributable to owners (total ₹${r1(act.patTot)} cr); Q1FY27 excludes the ₹106 cr after-tax gain on consolidating Minda Vast (reported ₹206 cr). EPS on ${r1(sh)} cr fully diluted shares (warrants treated as converted); reported diluted EPS ₹5.99 (Q1 ₹8.62, Q2FY26 ₹3.54).`,
  src: [SRC.res, SRC.ppt, SRC.scr],
};
// Operating metrics: business verticals (deck, ₹ cr: Q2FY27, Q1FY27, Q2FY26), Flash (deck), industry production (call/deck).
const vert = [['Mechatronics, Aftermarket & Others, incl. Minda Vast', 984, 863, 712], ['Information & Connected Systems', 1205, 983, 823], ['Revenue, consolidated', 2189.3, 1846.3, 1535.4]];
const ops = {
  verticalsHead: 'Business verticals and Flash, Q2FY27 (₹ cr)', geosHead: 'Industry production, Q2FY27 (SIAM, per the company)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [...vert.map(s => [`${s[0]} (₹${n0(s[1])} cr)`, r1(pct(s[1], s[2])), r1(pct(s[1], s[3]))]),
    ['EV products (~10% of revenue)', null, 113],
    ['Flash Electronics revenue, 49% associate (₹650 cr)', r1(pct(650, 533)), 46],
    ['Flash Electronics PAT (₹54 cr)', r1(pct(54, 35)), 77]],
  geos: [['Auto industry, total', null, 18.2], ['Two-wheelers', null, 16.5], ['Passenger vehicles', null, 24.9], ['Three-wheelers', null, 24.2], ['Commercial vehicles', null, 33.9]],
  kpis: [
    ['EBITDA margin (%)', '11.8', '11.5', 'Q2FY26 11.6%; commodity, minimum-wage and freight costs absorbed, to be recovered with a one-quarter lag'],
    ['Raw material (% of revenue)', r1(1430 / act.rev * 100).toFixed(1), r1(1180 / q1.rev * 100).toFixed(1), `Q2FY26 ${r1(956 / ly.rev * 100)}%: copper (~4-5% of harness prices, indexed) and mix`],
    ['Employee cost (% of revenue)', r1(300 / act.rev * 100).toFixed(1), r1(279 / q1.rev * 100).toFixed(1), '₹300 cr, +28% YoY on +43% revenue: operating leverage despite wage revisions'],
    ['Revenue mix: harness / access / die casting / clusters / others (%)', '31 / 24 / 15 / 15 / 15', '–', 'India 89%, Europe and North America 6%, South-East Asia 5%'],
    ['EV products (% of revenue)', '10', '–', '+113% YoY; ~15% at group level incl. Flash; ~35% of Q2 order wins'],
    ['Flash Electronics EBITDA margin (%)', '16.4', '15.4', 'EV ~32% of Flash revenue; PAT margin 8.3% (6.6%)'],
    ['Share of associates and JVs (₹ cr)', r1(act.assoc).toFixed(1), r1(q1.assoc).toFixed(1), 'Flash, less start-up losses at HCMF (sunroof, SOP in Q2), Turntide and Infac'],
    ['Net debt (₹ cr)', '1,314', '1,065 (Mar)', 'Gross debt ₹1,432 cr; 1.2x EBITDA incl. 49% of Flash; rating upgraded to AA'],
    ['New orders (lifetime value)', 'TFT >₹1,000 cr', '–', 'TFT clusters 5-12 inch, SOP FY28; 3.5 kW 3W charger >₹400 cr, SOP Q1FY28'],
    ['Plant fire, 30-May-2026 (₹ cr)', '105', '–', 'Loss booked as exceptional and offset by an insurance claim (₹60 cr received): no P&L effect'],
  ],
  src: [SRC.ppt, SRC.res, SRC.call],
};

const quotes = [
  ['Aakash Minda, Executive Director', 'Margins were affected by 3 key factors: elevated commodity pricing, increased input costs, although these increases are largely pass-through in nature with recovery from customers expected over the coming quarter.', 'call'],
  ['Aakash Minda, Executive Director', 'The copper price increase, in fact, is somewhere about 4% to 5% in our overall wiring harness domain ... this is all back-to-back indexed with our customers. So of course, there is a lag of one quarter.', 'call'],
  ['Aakash Minda, Executive Director', 'We plan to see the investments to the tune of about INR 200 crores in phases, and the SOP is expected to begin in about 18 months from now.', 'call'],
  ['Aakash Minda, Executive Director', 'Currently, our displays, particularly the TFTs are completely imported and going forward, we plan to localize this or backward integrate this to the tune of about 70% to 80%.', 'call'],
  ['Aakash Minda, Executive Director', 'Passenger vehicle is expected to move about 25% plus in the next couple of years.', 'call'],
  ['Ajay Agarwal, Group CFO', 'Revenue grew by about 43% year-on-year, significantly ahead of approximately 18% industry growth with an EBITDA margin of 11.8%.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model's fully diluted share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ch = i => r1(pct(ne[i], oe[i]));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS, fully diluted (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', OA.revenueGrowth.map(r1), AS.revenueGrowth.map(r1)],
    ['ICS growth (%)', OA.build.growth.ics, AS.build.growth.ics],
    ['Mechatronics growth, organic (%)', OA.build.growth.mechatronics, AS.build.growth.mechatronics],
    ['EBITDA margin (%)', OA.ebitdaMargin, AS.ebitdaMargin],
    ['Associates and JVs, after tax (₹ cr)', OA.build.associates, AS.build.associates],
    ['Finance cost (₹ cr)', OA.interest, AS.interest],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(upside), rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const beat = Math.round(pct(act.pat, est.pat)), tpChg = r1(pct(V.tp, prev.tp)), peNow = r1(PX / pe.metric);
const out = {
  symbol: 'MINDACORP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record quarter: revenue +43%, profit ${beat}% above our path. EPS up ${Math.round(ch(2))}-${Math.round(ch(0))}%, target to ₹${n0(V.tp)}: upgraded to HOLD`,
  verdict: `A clear beat on every line. We raise FY27-29E EPS by ${ch(0)}% / ${ch(1)}% / ${ch(2)}% and the target by ${tpChg}% to ₹${n0(V.tp)}, keeping the 26x Sep-28E P/E. At ₹${PX.toFixed(2)} the upside is ${up}%: we move from SELL to HOLD. The business is better than we modelled; the stock already pays for most of it.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+42.6% YoY, +18.6% QoQ), ${r1(pct(act.rev, est.rev))}% above our ₹${n0(est.rev)} cr, against industry production +18%. ICS +46% (harness share gains, TFT clusters, copper pass-through) and Mechatronics +38% (incl. Minda Vast, consolidated from April). EV products +113%, now 10% of revenue.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 11.8% (our ${r1(est.margin)}%; Q1 11.5%): operating leverage (staff cost 13.7% of revenue from 15.1% in Q1) covered higher copper, minimum-wage and freight costs. Associates ₹${r1(act.assoc)} cr (Flash PAT +77%).`,
    `PAT (owners) ₹${n0(act.pat)} cr, +69% YoY and ${beat}% above our ₹${n0(est.pat)} cr. Net debt rose to ₹1,314 cr (₹1,065 cr in March) with Vast's consolidation, capex and ₹80 cr put into group companies.`,
    `What changed: FY27E revenue +${r1(pct(F.sales[0], old.sales[0]))}% to ₹${n0(F.sales[0])} cr (growth ${r1(AS.revenueGrowth[0])}%, was ${r1(OA.revenueGrowth[0])}%), associates up ₹15 cr a year, finance cost up ₹15 cr a year. Target +${tpChg}%. The stock fell 6% intraday on 4-Nov and closed at ₹${PX.toFixed(2)}, 2% below our initiation price.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that Minda Corp\'s core business grows well (harnesses, TFT clusters, EV parts) but that the price, ~28x Sep-28E EPS, already paid for it, with Flash (49%) the expensive EV story. Q2 strengthens the first half by more than we expected: H1 revenue rose 38% (our FY27E had 25%), ICS 40% and Mechatronics 36% with Vast, in a market that grew 18% on GST 2.0 and festive demand. Part of it is not volume: copper adds ~4-5% to harness prices, and Minda Vast (FY26 revenue ~₹500 cr) is consolidated from April.',
    `Revenue: H1 is ₹4,036 cr. We assume H2 +32% YoY (Q3 ~₹2,045 cr, a little below Q2 as the GST-boosted Q3FY26 base arrives; Q4 ~₹2,260 cr), giving FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%). FY28-29E growth ${r1(F.salesGrowth[1])}% / ${r1(F.salesGrowth[2])}% (was 14.2% / 14.1%): the new TFT, charger and switch programmes start in FY28, but off a base inflated by copper and a strong FY27 industry year.`,
    `Profit: EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% for FY27E (was 11.6%), 11.8% / 12.0% for FY28-29E (unchanged). Associates rise to ₹92 / 115 / 140 cr (Flash grew PAT 71% in H1), minorities fall to ~nil in FY27E (Toyodenso start-up losses offset Vast's 50%), and finance cost rises to ₹134 / 115 / 100 cr as net debt grows with capex (₹500 cr in FY28E for the TFT display plant). Owners' PAT ₹${n0(F.pat[0])} / ${n0(F.pat[1])} / ${n0(F.pat[2])} cr.`,
    `Why HOLD and not BUY: the target rises ${tpChg}% to ₹${n0(V.tp)}, and the price is 2% lower than at initiation, so the upside is now ${up}%, inside the HOLD band. At ₹${PX.toFixed(2)} the stock trades at ${peNow}x Sep-28E EPS against our 26x (its own forward median since 2021 of 28.4x, less the 8.8% de-rating of auto-component peers). The street is far more bullish (Choice ₹860 and Monarch ₹985 after the results; before them brokers used 32-34x one-year-forward P/E); the DCF (₹${n0(dcf.value)}) is well below the price.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, Flash at book`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 26x P/E on Sep-28E EPS (½ FY28E + ½ FY29E), derived at initiation from Minda Corp's own one-year-forward P/E median since Apr-2021 (28.4x) and the auto-component peers' de-rating, in line with how the street values the stock. Five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 4-Nov-2026 close of ₹${PX.toFixed(2)}: HOLD. The stock rose 8% in the two sessions before the results (₹632.45 on 30-Oct to ₹684.60 on 3-Nov), fell as much as 6% on 4-Nov and closed 0.9% lower.`,
    scen: [['Bear', SC.bear.tp, '19.5x: volumes flatten against the GST base, costs recovered late, margin back to ~11%'], ['Base', V.tp, '26x Sep-28E'], ['Bull', SC.bull.tp, '28.5x: TFT, EV and switch programmes ramp on time, margin towards the 12.5% Vision 2030 target']],
  },
  risks: [
    'Volumes: FY27 growth is lifted by GST 2.0 and festive demand; from Q3 the base includes the GST step, and industry growth may halve.',
    'Commodities: copper and aluminium are passed through with a one-quarter lag; a spike hurts margin, a fall cuts reported revenue.',
    'Execution: 6-7 plants under construction plus the ₹200 cr display-module plant; start-up losses at the sunroof, Turntide and Toyodenso JVs; net debt is rising.',
    'Flash (49%): electric two-wheeler makers in-sourcing electronics, or a lower margin, would cut the associate line, nearly a fifth of our FY27E profit.',
    'Upside risk: orders (TFT >₹1,000 cr, EV ~35% of wins) convert faster, margin reaches 12.5% early, and the market keeps paying the street\'s 32-34x.',
  ],
  estimates,
  keyFinNote: 'EPS on 24.67 cr fully diluted shares (promoter warrants treated as converted; FY26 pro forma, reported ₹15.07).',
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results (consolidated statement and notes), the Q2 and H1 FY2027 investor presentation and press release, the 3-Nov-2026 earnings call, results-day news (Business Today, 4-Nov-2026), and the 4-Nov closing price (Screener.in daily series). The call transcript was filed later and is used only for the wording of what was said on 3-Nov.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MINDACORP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${PX} on ${PXDATE}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}%; PE now ${peNow}x`);
