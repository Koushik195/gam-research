// DELHIVERY Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and call).
// Writes data/raw/DELHIVERY/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/DELHIVERY.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js DELHIVERY && node tools/authoring/DELHIVERY.update-Q2FY27.js && node src/model.js DELHIVERY
// The 2-Nov close (Rs408.75) enters the model through tools/authoring/DELHIVERY.patch.js (Screener's daily series).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DELHIVERY', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DELHIVERY.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`DELHIVERY model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 2-Nov-2026). The call was held 30-Oct-2026 18:00 IST; its transcript was filed later,
// 5-Nov-2026, so we cite the call itself.
const SRC = {
  ppt: { t: 'Delhivery Q2FY27 earnings presentation, filed with BSE/NSE 30-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/e99853f0-a901-4757-89ae-bb4f42518eaa.pdf' },
  call: { t: 'Delhivery Q2FY27 earnings call, 30-Oct-2026 18:00 IST (hosted by Ambit; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ca9be293-ac21-468f-a42a-dd51404ed20a.pdf' },
  pl: { t: 'PL Capital, Delhivery Q2FY27 result update (BUY, TP ₹541), 31-Oct-2026', url: 'https://www.plindia.com/pl-research/delhivery-delhiver-in-q2fy27-result-update-margin-trajectory-to-improve-from-2hfy27e-buy/' },
  inc42: { t: 'Inc42, "Delhivery shares jump nearly 10% after Q2 swing to ₹41 cr profit", 2-Nov-2026 (Equirus upgrade, TP ₹505)', url: 'https://inc42.com/buzz/delhivery-shares-jump-nearly-10-after-q2-swing-to-₹41-cr-profit/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, after Ind AS 116) and daily price series (2-Nov-2026 close ₹408.75)', url: 'https://www.screener.in/company/DELHIVERY/consolidated/' },
};

// GAM's implied Q2FY27 = the initiation's FY27E (revenue ₹12,626 cr, EBITDA ₹871 cr) less Q1FY27 actual (₹2,931 cr /
// ₹139 cr), the remaining ₹9,695 cr spread over Q2-Q4 in the FY26 quarterly pattern (2,559 : 2,805 : 2,850), so Q2 =
// ₹3,020 cr (+18% YoY, the "~18-20% from Q2" in the initiation). Margin path: Q2 6.5% (fuel pass-through from Q2, as
// the initiation stated), the rest of the year ~8.0% (express back in its 16-18% band in H2). PAT = EBITDA + other income
// ₹80 cr (₹320 cr / 4) - interest ₹35 cr - depreciation ₹196 cr (₹782 cr / 4), no tax. Adjusted EBITDA (company basis)
// = EBITDA + ESOP charge ₹35 cr - cash rent ~₹112 cr + Ecom integration cost ~₹11 cr (₹50 cr for FY27 less Q1's ₹17 cr).
const rest = 12626 - 2931, est = { rev: rest * 2559 / (2559 + 2805 + 2850) };
est.ebitda = est.rev * 0.065; est.pat = est.ebitda + 80 - 35 - 782 / 4; est.eps = est.pat / sh; est.adj = est.ebitda + 35 - 112 + 11;
const act = { rev: 3066, ebitda: 204, pat: 41, eps: 0.54, adj: 123, oi: 67 };
const q1 = { rev: 2931, ebitda: 139, pat: 32, eps: 0.43, adj: 76 };
const yo = { rev: 2559, ebitda: 68, pat: -50, eps: -0.67, adj: 83 };
const mg = (o, k = 'ebitda') => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from services (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, reported (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yo.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yo), q: mg(q1), f: 'pct', bp: true },
    { k: 'Adjusted EBITDA (₹ cr)', a: act.adj, e: est.adj, c: null, y: yo.adj, q: q1.adj, f: 'n0', note: 'Company basis: after cash rent, before ESOP charge and Ecom integration cost' },
    { k: 'Adjusted EBITDA margin (%)', a: mg(act, 'adj'), e: mg(est, 'adj'), c: 3.6, y: mg(yo, 'adj'), q: mg(q1, 'adj'), f: 'pct', bp: true, note: 'Consensus = PL Capital estimate (31-Oct-2026)' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: null, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: null, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual, spread over Q2-Q4 in FY26's pattern (revenue ₹${n0(est.rev)} cr, +18% YoY), EBITDA margin 6.5% (fuel pass-through from Q2), other income ₹80 cr, no tax. Q2FY26 included ₹90 cr and Q1FY27 ₹17 cr of Ecom integration cost (none in Q2FY27). Q2FY26 and Q1FY27 PAT before the Ecom impact were ₹59 cr and ₹62 cr. Q2FY26 PAT was a loss of ₹50 cr (EPS ₹-0.67), so YoY is not shown.`,
  src: [SRC.ppt, SRC.scr, SRC.pl],
};

// The page's operating tables are headed "Industry vertical" / "Geography" with "CC" columns (TCS layout, engine gap):
// here the left table is revenue by service line and the right one volumes, yields and EBITDA, both in rupee terms.
const ops = {
  verticals: [
    ['Revenue: Express parcel', pc(1961, 1869), pc(1961, 1611)],
    ['Revenue: Part truckload (PTL)', pc(672, 633), pc(672, 546)],
    ['Revenue: Supply chain services', pc(191, 199), pc(191, 170)],
    ['Revenue: Others (FTL, cross-border)', pc(193, 197), pc(193, 209)],
    ['Revenue: New initiatives', pc(49, 32), pc(49, 10)],
    ['Revenue: total', pc(3066, 2931), pc(3066, 2559)],
  ],
  geos: [
    ['Volume: Express shipments', 0.8, 32.1],
    ['Volume: PTL tonnage', 0.7, 14.2],
    ['Yield: Express (₹/parcel)', pc(1961 / 325, 1869 / 322), pc(1961 / 325, 1611 / 246)],
    ['Yield: PTL (₹/kg)', pc(672 / 545, 633 / 542), pc(672 / 545, 546 / 477)],
    ['Adj. EBITDA: Transport', pc(166, 128), pc(166, 87)],
    ['Adj. EBITDA: company', pc(123, 76), pc(123, 83)],
  ],
  kpis: [
    ['Express service EBITDA margin (%)', '16.2', '15.6', 'Back inside the 16-18% band; CEO sees ~17% for FY27'],
    ['PTL service EBITDA margin (%)', '12.9', '11.2', 'Revenue +23% on tonnage +14%: price and contract revisions'],
    ['Transport adj. EBITDA margin (%)', '6.3', '5.1', 'Q2FY26 4.1% (before Ecom impact)'],
    ['Corporate overheads (% of revenue)', '9.1', '9.4', '₹276 cr'],
    ['Ecom integration cost (₹ cr)', 'nil', '17', 'Integration complete (FY26: ₹148 cr)'],
    ['Active customers', '59,704', '54,096', 'Q2FY26: 48,442'],
    ['Gateways / freight service centres', '144 / 161', '136 / 141', 'Network still expanding ahead of PTL growth'],
    ['Cash and equivalents (₹ cr)', '4,676', '4,555 (Mar-26)', 'Lease liabilities ₹1,465 cr; no other debt'],
    ['ESOP charge FY27E / FY28E / FY29E (₹ cr)', '141 / 109 / 52', '139 / 94 / 42 (our init.)', 'Non-cash; ESOP pool ~6.7% fully diluted'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Sahil Barua, MD & CEO', 'Quarter one was a slightly challenging quarter with the volatile macro environment. But quarter two has gone more or less to plan.', 'call'],
  ['Sahil Barua, MD & CEO', 'We are at the moment, beyond the upper end of the 20-30% that we had guided at the start of the year ... The worst case should be that we would be at the upper end of that.', 'call'],
  ['Sahil Barua, MD & CEO', 'Our estimation is that overall aggregated transportation margins should expand by 130-150 basis points even conservatively between FY26 and FY27.', 'call'],
  ['Sahil Barua, MD & CEO', 'Yields have already expanded Q1 to Q2, which also, is interesting because it\'s a historical anomaly a little bit.', 'call'],
  ['Sahil Barua, MD & CEO', 'There\'s no reason to believe that year-on-year volume growth will not return to the 20% plus [in PTL].', 'call'],
  ['Sahil Barua, MD & CEO', 'I don\'t see any particular reason for our guidance on e-commerce in general growing volume terms somewhere between 15-20% being, very, very off.', 'call'],
  ['Vivek Pabari, CFO', 'Express, it should be at least equal to FY26 levels ... the third quarter is the key quarter for Express.', 'call'],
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
    ['Express revenue growth (%)', [22, 16, 14], [22.6, 16, 14]],
    ['PTL revenue growth (%)', [21, 18, 16], [22.9, 18, 16]],
    ['New initiatives revenue growth (%)', [140, 60, 40], [325, 60, 40]],
    ['EBITDA margin, reported (%)', [6.9, 9.0, 10.6], F.ebitda.map((v, i) => r1(v / F.sales[i] * 100))],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));
const out = {
  symbol: 'DELHIVERY', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Pricing comes through: margins recover on schedule, volumes run ahead. FY27E EPS up 13%, BUY retained',
  verdict: `In line: revenue 1.5% and reported EBITDA 4% above our implied quarter, PAT ₹${act.pat} cr a little light on lower other income. We raise FY27E EPS by ${epsChg[0]}% and FY28-29E by ${epsChg[1] === epsChg[2] ? epsChg[1] : epsChg[1] + '-' + epsChg[2]}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+19.8% YoY, +4.6% QoQ), the first quarter above ₹3,000 cr. Express shipments 325 mn (+32% YoY) but flat QoQ; express revenue +21.7% YoY as yield rose ~4% QoQ to ~₹60/parcel. PTL revenue +23% on tonnage +14%: price and contract revisions.`,
    `Margins recovered as the initiation expected: reported EBITDA ₹${act.ebitda} cr (6.7%, Q1 4.8%); adjusted EBITDA ₹123 cr (4.0%, Q1 2.6%), ahead of PL's 3.6%. Express service margin 16.2% (Q1 15.6%), PTL 12.9% (11.2%); no Ecom integration cost.`,
    `PAT ₹${act.pat} cr (Q2FY26: loss of ₹51 cr) is 11% below our path only because other income fell to ₹67 cr (Q1 ₹114 cr with mark-to-market gains). Cash ₹4,676 cr.`,
    `What changed: volumes are "beyond the upper end" of the 20-30% FY27 guide and management expects transport margins up 130-150 bp in FY27. We raise FY27E revenue 1% and EBITDA margin 20 bp to ${r1(F.ebitda[0] / F.sales[0] * 100)}%; FY28-29E margins unchanged. The 23x Sep-28E EV/EBITDA is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Q1 (4.8% EBITDA margin) was a cost shock, not a broken model: fuel and wages would be passed through from Q2 and express would return to its 16-18% service margin in H2. Q2 delivered the first half: express 16.2%, PTL 12.9%, transport adjusted margin 6.3% vs 5.1%. Pricing did the work; yields rose in a quarter where they normally do not.',
    'The trade-off is volume: express shipments were flat QoQ and PTL tonnage grew only 14% as Delhivery shaped demand (rejecting low-quality returns, dialling down new PTL business while it repriced). Management calls this a choice, not a loss of share, and says October ran ahead of plan. We take the CEO\'s "worst case upper end" at face value for FY27 but leave FY28-29E growth unchanged (management\'s e-commerce volume guide is 15-20%).',
    `Numbers: H1 revenue ₹5,997 cr; we assume H2 +19-20% YoY (express +19%, PTL +22%), taking FY27E to ₹${n0(F.sales[0])} cr (+21.5%). FY27E EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% (H1 5.7%, H2 ~8.3%). FY28-29E move up only with the higher revenue base: the heavier ESOP schedule (₹109 cr in FY28 vs our ₹94 cr) offsets stickier PTL pricing. New initiatives (Local ARR >₹200 cr, contribution break-even possibly by Q4) are now material but still loss-making.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash after leases`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (23x Sep-28E EV/EBITDA, derived at initiation from Delhivery's own forward multiple since Apr-2025 adjusted for the logistics peers' moves); one quarter that matches our path does not change that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 5.9% on 2-Nov from ₹386 (high ₹423). Post-results targets we found: PL Capital ₹541 (BUY, 31-Oct), Equirus ₹505 (upgraded to Long, 2-Nov). The DCF remains far below the target, as at initiation: it assumes no tax shield beyond FY29E and a 13.5% long-run margin.`,
    scen: [['Bear', SC.bear.tp, '19.5x: platforms insource, price competition returns, margins stall near FY26'], ['Base', V.tp, '23x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '28x: volumes 30%+, pricing holds, express/PTL margin targets by FY28']],
  },
  risks: [
    'Volume: demand shaping and repricing cost more share than management expects; large marketplaces insource (Valmo, Ekart).',
    'Q3 is the key express quarter: a weak festive season or a yield reversal would hit the FY27 margin path.',
    'Cost shocks: another fuel or minimum-wage round; management says the pass-through lag is now shorter, not gone.',
    'Labour availability and the new labour codes; automation pay-back is still to be proven at scale.',
    'New initiatives (Local, Direct, financial services) keep losing money longer than planned.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, presentation and earnings call (the transcript was filed later; we cite the call), results-day broker notes and news, and the 2-Nov closing price (Screener.in daily series). Later events are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DELHIVERY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}; est EBITDA ${Math.round(est.ebitda)} vs ${act.ebitda}; est PAT ${Math.round(est.pat)} vs ${act.pat}; est adj ${Math.round(est.adj)} vs ${act.adj}`);
