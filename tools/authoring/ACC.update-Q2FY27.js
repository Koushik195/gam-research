// ACC Q2FY27 results update (dated 30-Oct-2026: results released on 27-Oct-2026 after the market close; the earnings call,
// held jointly with Ambuja Cements, was on 29-Oct-2026; the note is dated the trading day after the call, as AMBUJACEM's).
// Writes data/raw/ACC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/ACC.json; old estimates are the initiation's (history.json and versions/2026-09-30-initiation.json).
// Team B drafted this on 22-Dec-2026; Team A re-checked and finished it on 23-Dec-2026.
// Usage: node src/model.js ACC && node tools/authoring/ACC.update-Q2FY27.js && node src/model.js ACC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ACC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ACC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`ACC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const sg = v => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1); // signed, one decimal, true minus

// Ambuja facts shared with our AMBUJACEM Q2FY27 update (30-Oct-2026): target, close, platform EBITDA per tonne.
const AMB = { tp: 400, px: 348.05, swap: 3.28, eptQ2: 770, eptQ1: 929 };
const ambU = path.join(ROOT, 'data', 'raw', 'AMBUJACEM', 'research', 'updates', 'Q2FY27.json');
if (fs.existsSync(ambU)) { const u = JSON.parse(fs.readFileSync(ambU, 'utf8')); if (u.tp !== AMB.tp || u.price !== AMB.px) console.warn(`WARNING: AMBUJACEM Q2FY27 now says TP ${u.tp}, price ${u.price}; update AMB here`); }

// Sources (all public by the close on 30-Oct-2026).
const SRC = {
  pr: { t: 'ACC Q2FY27 media release, 27-Oct-2026 (after the market close), as carried by News24 (27-Oct-2026, 16:25 IST)', url: 'https://news24online.com/business/acc-builds-momentum-with-improved-trade-mix-capacity-expansion-and-progress-on-one-cement-platform/947539/' },
  res: { t: 'ACC unaudited results for the quarter ended 30-Sep-2026 (BSE/NSE, 27-Oct-2026), via Screener.in quarterly table (consolidated)', url: 'https://www.screener.in/company/ACC/consolidated/' },
  call: { t: 'Ambuja Cements/ACC Q2FY27 earnings call, 29-Oct-2026 (live call; transcript later filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=03fe3ccd-7fde-4279-8fb0-5c28c1832d6c.pdf' },
  ppt: { t: 'Q2FY27 investor presentation (Ambuja platform), filed by ACC with BSE on 29-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3024c06a-5756-464e-b2c2-d2b3962efc86.pdf' },
  elara: { t: 'Elara Capital, ACC Q2FY27 note, 30-Oct-2026 (Accumulate, TP ₹1,347 from ₹1,397; consensus standalone EBITDA), via InvestmentGuruIndia', url: 'https://investmentguruindia.com/newsdetail/accumulate-acc-ltd-for-target-rs-1-347-by-elara-capital434454' },
  px: { t: 'Screener.in daily price series (NSE closes)', url: 'https://www.screener.in/company/ACC/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation path (assumptions as of 30-Sep-2026): FY27E 42.4 MT less Q1's 10.0 MT
// leaves 32.4 MT for Q2-Q4, -2.4% on the same quarters of FY26 (10.0 + 11.3 + 11.9 = 33.2 MT), so Q2 = 10.0 x 0.976 = 9.76 MT;
// revenue per tonne = the Q2-Q4 average implied by FY27E revenue ((24,889 - 5,808) / 32.4 = Rs5,889); EBITDA per tonne held
// at Q1's ~Rs460 (the initiation: "Q2 carries the West Asia fuel peak in the monsoon quarter"), leaving ~Rs610 for H2 to reach
// FY27E Rs540; a quarter of FY27E other income (Rs220 cr) and finance cost (Rs110 cr), Q1-rate depreciation, tax 25.5%.
const est = { vol: 10.0 * (1 - 0.024) };
est.nsr = (24889 - 5808) / 32.4 * 10; est.rev = est.vol * est.nsr / 10; est.ept = 460; est.ebitda = est.vol * est.ept / 10;
est.pbt = est.ebitda + 55 - 27 - 265; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
// Actual (consolidated, Screener basis; company release for volume). Profit before exceptional items Rs195 cr = EBITDA 401 +
// other income 108 - interest 40 - depreciation 274; Screener's other income (Rs37 cr) is net of the Rs71 cr VSS charge.
// Adjusted PAT = PBT before exceptional items x (1 - the quarter's tax rate). Q2FY26 PBT excludes Rs205 cr of interest on an
// income-tax refund, and its PAT the Rs659 cr tax-provision reversal (company footnote), taxed at 25.5%.
const act = { vol: 9.72, rev: 5689, ebitda: 401, pbtx: 195, pat: 93 };
const q1 = { vol: 10.02, rev: 5808, ebitda: 457, pbtx: 224, pat: 147 };
const y = { vol: 10.0, rev: 6005, ebitda: 846, pbtx: 763 - 205, pat: 1119 };
act.adj = act.pbtx * (93 / 124); q1.adj = q1.pbtx * (147 / 200); y.adj = y.pbtx * 0.745;
for (const o of [act, q1, y]) { o.nsr = o.rev / o.vol * 10; o.ept = o.ebitda / o.vol * 10; o.eps = o.adj / sh; }
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Cement sales volume (MT)', a: act.vol, e: est.vol, c: null, y: y.vol, q: q1.vol, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue per tonne (₹)', a: act.nsr, e: est.nsr, c: null, y: y.nsr, q: q1.nsr, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA, standalone (₹ cr, Elara)', a: 370, e: null, c: 340, y: null, q: null, f: 'n0' },
    { k: 'EBITDA per tonne (₹)', a: act.ept, e: est.ept, c: null, y: y.ept, q: q1.ept, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT before exceptional (₹ cr)', a: act.pbtx, e: est.pbt, c: null, y: y.pbtx, q: q1.pbtx, f: 'n0' },
    { k: 'Adjusted PAT (₹ cr)', a: act.adj, e: est.pat, c: null, y: y.adj, q: q1.adj, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: null, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'Adjusted EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E 42.4 MT less Q1's 10.0 MT spread at −2.4% YoY (Q2 ${est.vol.toFixed(2)} MT), revenue per tonne ₹${n0(est.nsr)} (the Q2-Q4 average in FY27E revenue), EBITDA per tonne held at Q1's ~₹460 (we flagged Q2 as the fuel-cost trough), a quarter of FY27E other income and interest, Q1-rate depreciation, 25.5% tax. Consensus: no poll found for the consolidated figures; Elara Capital (30-Oct) puts standalone EBITDA at ~₹370 cr against a consensus of ~₹340 cr. Per-tonne figures on consolidated revenue (incl. RMX) over cement volume (company: ₹414/t). Adjusted PAT excludes the VSS charges (Q2 ₹71 cr, Q1 ₹24 cr) at each quarter's tax rate; Q2FY26 excludes ₹205 cr of interest on a tax refund and a ₹659 cr tax-provision reversal.`,
  src: [SRC.res, SRC.pr, SRC.elara],
};

// Ops: ACC's own lines (QoQ / YoY %) and the platform's regional trade-volume growth (YoY %, call).
const ops = {
  verticalsHead: 'ACC operating line', geosHead: 'Platform trade volume (region)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Cement volume (9.72 MT)', pct(act.vol, q1.vol), pct(act.vol, y.vol)],
    ['Revenue per tonne', pct(act.nsr, q1.nsr), pct(act.nsr, y.nsr)],
    ['EBITDA per tonne', pct(act.ept, q1.ept), pct(act.ept, y.ept)],
    ['RMX volume (1.07 m m³)', pct(1.07, 2.04 - 1.07), 19],
    ['Platform volume (Ambuja consol., 16.5 MT)', pct(16.5, 17.1), pct(16.5, 16.6)],
    ['Platform trade volume', null, 8.6],
  ],
  geos: [['West', null, 14], ['North', null, 13], ['South', null, 13], ['Central', null, 9], ['East', null, 0]],
  kpis: [
    ['Trade share of ACC sales (%)', '78', '81', '+7 pp YoY as non-trade sales are cut'],
    ['Premium share of trade (%)', '47', '44', 'Q2FY26: 47%'],
    ['Blended cement share (%)', '85', '–', 'Q2FY26: 78%'],
    ['Kiln fuel, ACC (₹ per 000 kcal)', '1.81', '1.67', 'Q2FY26: 1.57; platform 1.87 in Q2'],
    ['Power cost, ACC (₹/kWh)', '5.84', '5.60', 'Green power 34.4% (Q1 31.0%); Q2FY26 ₹5.95'],
    ['Primary lead, ACC (km)', '266', '254', 'Q2FY26: 269 km'],
    ['Capacity commissioned (MTPA)', '3.4', '–', 'Salai Banwa 2.4 (UP) and Kalamboli +1.0 (Maharashtra), commercial production in Q2'],
    ['Platform EBITDA per tonne (₹)', '770', '929', `Ambuja consolidated (incl. ACC); ACC kept ₹414, ${Math.round(414 / 770 * 100)}% of it (Q1 ${Math.round(458 / 929 * 100)}%)`],
    ['Platform cement cost (₹/t)', '4,410', '4,241', '₹4,182 excl. ~₹228/t of conflict-driven fuel and diesel; target ₹4,250 (FY27), ₹4,000 (FY28)'],
    ['Platform price (₹/bag)', '255', '257', '~₹10/bag more realised in October (call)'],
  ],
  src: [SRC.pr, SRC.ppt, SRC.call],
};

const quotes = [
  ['Vinod Bahety, Whole-time Director & CEO', 'We delivered a resilient performance in Q2 and H1 FY\'27, supported by an improving sales mix and higher premium volumes.', 'pr'],
  ['Vinod Bahety, Whole-time Director & CEO', 'Price has sustained at INR255 per bag in otherwise a leaner monsoon quarter. Meanwhile, we have seen a good traction this month where we already have realized INR10 per bag.', 'call'],
  ['Vinod Bahety, Whole-time Director & CEO', 'The total cost stood at INR4,410 per metric ton. However, if I exclude the impact of geopolitical conflict, it comes to around INR4,182 per ton on a normalized basis.', 'call'],
  ['Vinod Bahety, Whole-time Director & CEO', 'Now in Q3 and Q4, both of them will start becoming positive and therefore, the overall volume growth will be positive.', 'call'],
  ['Vinod Bahety, Whole-time Director & CEO', 'Subject to the requisite regulatory, statutory and NCLT approvals, we expect completion of the mergers within this financial year.', 'call'],
  ['Management (call)', 'You point would have been about the ICD of ACC that is anyways now with the merger and all, and that is also carrying at 8% interest rate.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), cb = A.cementBuild, cb0 = A0.cementBuild;
const chg = (a, b) => Math.round((a / b - 1) * 100);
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
    ['Cement volume (MT)', cb0.volume, cb.volume],
    ['Revenue per tonne (₹)', cb0.nsr, cb.nsr],
    ['EBITDA per tonne (₹)', cb0.ebitdaPerTonne, cb.ebitdaPerTonne],
  ],
};
const P = V.sotp.parts, ops0 = P[0], nd = P[1], pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const swapV = AMB.swap * AMB.tp, gap = pct(M.price.last, AMB.swap * AMB.px);
const eq = P.reduce((s, p) => s + p.value, 0), per100 = 100 * (cb.volume[1] + cb.volume[2]) / 2 / 10 * ops0.mult / sh;
const ec = i => chg(F.ebitda[i], old.ebitda[i]), pc = i => Math.abs(chg(ne[i], oe[i])), px = M.price.last;
const out = {
  symbol: 'ACC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Fuel and the MSA squeeze ACC to ₹414 a tonne; new capacity is live. EPS cut, TP ₹${n0(V.tp)}, BUY retained`,
  verdict: `A miss: EBITDA ₹401 cr, ${Math.round(-pct(act.ebitda, est.ebitda))}% below our implied ₹${n0(est.ebitda)} cr, at ₹414/t (our ~₹460), though standalone EBITDA beat the street. We cut FY27-29E EPS by ${pc(0)}% / ${pc(1)}% / ${pc(2)}% and the target by ${Math.round(-pct(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${n0(px)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Volume ${act.vol} MT (${sg(pct(act.vol, y.vol))}% YoY, ${sg(pct(act.vol, q1.vol))}% QoQ), in line with our ${est.vol.toFixed(2)} MT and close to the platform (−1% YoY); revenue ₹${n0(act.rev)} cr (${sg(pct(act.rev, y.rev))}% YoY) at ₹${n0(act.nsr)} a tonne (${sg(pct(act.nsr, y.nsr))}% YoY, ${sg(pct(act.nsr, q1.nsr))}% QoQ). Trade share rose 7 pp YoY to 78%; blended cement 85%.`,
    `EBITDA ₹401 cr (${sg(pct(act.ebitda, y.ebitda))}% YoY), margin ${mg(act).toFixed(1)}% (−${Math.round((mg(y) - mg(act)) * 100)} bp YoY): kiln fuel ₹1.81 per 000 kcal (₹1.57 a year ago), diesel up 25-30% in six months and more cement bought from Ambuja under the MSA. ACC kept ₹414/t, ${Math.round(414 / AMB.eptQ2 * 100)}% of the platform's ₹770. Standalone EBITDA (~₹370 cr) beat the street's ~₹340 cr (Elara).`,
    `Adjusted PAT ₹${n0(act.adj)} cr vs our ₹${n0(est.pat)} cr (${sg(pct(act.adj, est.pat))}%); reported ₹93 cr after a ₹71 cr voluntary-separation charge. Other income (₹108 cr before the charge; ~₹55 cr in Q1) was the bright spot: interest on the 8% ICDs to Ambuja. Finance cost rose to ₹40 cr.`,
    `What changed: volume up (FY27E ${cb.volume[0]} MT from ${cb0.volume[0]}) on the new units and H1's small lag to the platform; EBITDA per tonne cut to ₹${cb.ebitdaPerTonne.join(' / ')} (was ${cb0.ebitdaPerTonne.join(' / ')}), tied to our Ambuja update and ACC's lower share of it. 10x Sep-28E EV/EBITDA unchanged; the merger (3.28 Ambuja shares per ACC share) is now guided for Jan-27.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation thesis was that Q2 would be the trough (the fuel peak in the monsoon quarter) and H2 would recover with the group's cost programme. The trough came in deeper: ₹413/t against our ~₹460 and Q1's ₹456, while the platform as a whole earned ₹770/t. That gap is the point: under the MSA, ACC resells cement bought from Ambuja at transfer prices that leave it a thin margin, so the group's savings reach ACC only in part. ACC's share of the platform's EBITDA per tonne was 78% in H2FY26, 49% in Q1 and 54% in Q2.`,
    `Volume is better than we feared. ACC fell 4.3% in H1 (19.72 MT), about as much as the platform (−4%), not the far larger lag we had assumed; plant shutdowns are complete, and 3.4 MTPA of new ACC capacity is in commercial production, Kalamboli a year earlier than we had. We model H2 at +3% YoY (24.0 MT; group guidance "higher single digit", our Ambuja update +7%): FY27E ${cb.volume[0]} MT, FY28-29E ${cb.volume[1]} / ${cb.volume[2]} MT. Revenue per tonne stays at ₹5,870 for FY27E (H2 ~₹5,900, +1.2% on H1) after the ~₹10/bag October increase.`,
    `Margin is the cut. We link ACC to our Ambuja estimates (H2 ~₹820/t; FY28E ₹960, FY29E ₹1,030) and assume ACC's share recovers to 60% in H2 (own grinding units replace some purchased cement), 65% in FY28E and ~66.5% in FY29E, below the ~68% implied at initiation: ₹${cb.ebitdaPerTonne.join(' / ')} a tonne for FY27-29E. EBITDA falls ${-ec(0)}% / ${-ec(1)}% / ${-ec(2)}%. Other income rises to ₹${A.otherIncome[0]} cr in FY27E (was ₹${A0.otherIncome[0]} cr) on ICD interest. EPS ₹${ne.map(v => r1(v)).join(' / ')} (−${pc(0)}% / −${pc(1)}% / −${pc(2)}%), before the H1 VSS charges (₹95 cr).`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ops0.mult}x Sep-28E EBITDA ₹${n0(ops0.metric)} cr = ₹${n0(ops0.value)} cr`, Math.round(ops0.perShare)],
      ['Plus: net cash, Sep-27E', `₹${n0(nd.value)} cr (cash and investments less borrowings incl. leases); less minorities ₹4 cr`, Math.round(nd.perShare + P[2].perShare)],
      ['Target (EV/EBITDA)', `₹${n0(eq)} cr equity / ${sh.toFixed(2)} cr shares = ₹${n0(eq / sh)}, rounded`, V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Swap value (cross-check)', `${AMB.swap} × our Ambuja target ₹${AMB.tp} (Q2FY27 update, 30-Oct-2026)`, Math.round(swapV)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiples (10x Sep-28E EV/EBITDA: ACC's own forward median of 13.4x times the cement sector's de-rating; 21.5x P/E as a cross-check): a month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 30-Oct close of ₹${n0(px)}: BUY. The swap is the reality check: ${AMB.swap} × our new Ambuja target is ₹${n0(swapV)} (+${Math.round(pct(swapV, px))}%, also BUY), and ACC closed ${Math.abs(gap).toFixed(1)}% below 3.28 Ambuja shares (₹${AMB.px}) on 30-Oct. With completion guided for Jan-27, the swap will likely set ACC's price before our multiple can; our target needs Ambuja at ~₹${n0(V.tp / AMB.swap)}. The stock fell 0.6% on 28-Oct (₹1,140 from ₹1,148), 6% below our initiation price. Elara cut to Accumulate, ₹1,347 (its Ambuja target × the swap ratio).`,
    scen: [['Bear', SC.bear.tp, `${A.valuation.parts[0].multiple.bear}x; MSA keeps ACC near ₹450-620/t, old units stay shut`], ['Base', V.tp, `${ops0.mult}x Sep-28E EV/EBITDA`], ['Bull', SC.bull.tp, `${A.valuation.parts[0].multiple.bull}x; cost programme reaches ACC (₹850-900/t by FY29E)`]],
  },
  risks: [
    'MSA transfer pricing: ACC\'s share of the platform\'s EBITDA per tonne may stay near H1\'s ~50% rather than recover to the 60-66% we assume.',
    'Energy: kiln fuel and diesel stay high if the West Asia disruption persists; spot imported fuel is ₹2.80-2.85 per 000 kcal (call) and domestic coal is tight.',
    'Demand and price: the October hike may not hold; industry capacity additions outrun 6-7% demand growth.',
    `Merger: at completion (guided for Jan-27) each ACC share becomes 3.28 Ambuja shares, so ACC's value becomes Ambuja's (₹${n0(swapV)} on our Ambuja target); delays or a changed ratio cut both ways.`,
    `Upside: faster cost savings or a better MSA split would lift EBITDA per tonne quickly (each ₹100/t ≈ ₹${Math.round(per100 / 5) * 5} a share at 10x).`,
  ],
  estimates,
  keyFinNote: 'FY26 PAT includes a ₹594 cr tax write-back for earlier years and interest on tax refunds; FY27E excludes the H1 voluntary-separation charges (₹95 cr pre-tax).',
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 27-Oct-2026 results and media release, the 29-Oct-2026 investor presentation and earnings call, Elara Capital\'s 30-Oct-2026 note, our AMBUJACEM Q2FY27 update of the same date, and the 30-Oct close (Screener.in daily series). Estimates before exceptional items (the H1 VSS charges).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ACC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est adj PAT ${Math.round(est.pat)} vs act ${Math.round(act.adj)}; swap ₹${Math.round(swapV)}, gap ${r1(gap)}%`);
