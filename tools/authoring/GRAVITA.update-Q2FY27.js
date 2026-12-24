// Gravita India Q2FY27 results update, dated 28-Oct-2026: the trading day after the 27-Oct-2026 results (board meeting
// 27-Oct; results declared after market hours, 20:48 IST; investor presentation filed the same day). Writes
// data/raw/GRAVITA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/GRAVITA.json; old estimates are the initiation's (history.json), old drivers the initiation snapshot's.
// Usage: node src/model.js GRAVITA && node tools/authoring/GRAVITA.update-Q2FY27.js && node src/model.js GRAVITA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GRAVITA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GRAVITA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const IV = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`GRAVITA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pch = (a, b) => (a != null && b ? r1((a / b - 1) * 100) : null);
// 28-Oct-2026 close: Screener.in daily series (NSE) ₹1,343.50 (27-Oct ₹1,341.10). The engine prices the model at this
// close only if it is in data/market/closes/2026-10-28.json; until then it uses Screener's weekly point (23-Oct).
const CLOSE = 1343.5;
const price = M.price.lastDate === DATE ? M.price.last : CLOSE;
const upside = (V.tp / price - 1) * 100, pxT = price.toLocaleString('en-IN', { minimumFractionDigits: 2 });

// Sources (all public by the 28-Oct-2026 close or held that day). The call was held on 28-Oct-2026 (afternoon; start time
// not confirmed); post-results broker notes (29-Oct onward) are not used. No pre-results consensus was found.
const SRC = {
  ppt: { t: 'Gravita India Q2FY27 investor presentation, filed with BSE/NSE 27-Oct-2026 (volumes, EBITDA per tonne, capacity, value-added share)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0c78ae39-4944-4714-a22a-a207f4bf8107.pdf' },
  call: { t: 'Gravita India Q2FY27 earnings call, 28-Oct-2026 (hosted by Antique Stock Broking; transcript filed with BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0e149077-ee33-4992-adf4-b983d6559276.pdf' },
  time: { t: 'Sovrenn results calendar (results declared 27-Oct-2026, 20:48 IST); Multibagg, 27-Oct-2026 (board meeting 27-Oct-2026)', url: 'https://www.sovrenn.com/financial-results/gravita-india' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit) and daily closes (NSE)', url: 'https://www.screener.in/company/GRAVITA/consolidated/' },
  lme: { t: 'LME lead: IMF global lead price, monthly averages Jul-Sep 2026 (FRED series PLEADUSDM); SMM lead morning report, 22-Oct-2026 (~US$1,900/t, near a three-week high)', url: 'https://fred.stlouisfed.org/series/PLEADUSDM' },
  q1: { t: 'Gravita India Q1FY27 investor presentation, filed with BSE/NSE 27-Jul-2026 (previous-quarter KPIs)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0d02bd8e-65cb-49fa-a5ce-56b2c50af40c.pdf' },
};

// GAM's implied Q2FY27 estimate = the initiation build (FY27E) less Q1FY27 actuals. Lead volume held at Q1's 43,897 t (the
// initiation: "Management expects Q2 to be affected too"); aluminium, plastics and copper volumes = FY27E less Q1, spread over
// Q2-Q4. Revenue per kg and EBITDA per tonne = the FY27E figure less Q1's, over the remaining volume (lead Rs213/kg and
// Rs22,018/t, copper Rs924/kg and Rs56,256/t, aluminium Rs17,077/t, plastics Rs10,609/t; aluminium Rs280/kg and plastics
// Rs70/kg as in the build; other revenue Rs25 cr / 4). Screener-basis EBITDA = adjusted less hedging gains in other income
// ((50 - 34.5) / 3). PAT adds other income (91 - 48) / 3, less finance cost (50 - 11) / 3 and depreciation (57.2 - 14) / 3,
// tax 18.5%; EPS on 7.366 cr shares.
const B0 = IV.assumptions.build;
const q1 = { leadT: 43897, alT: 3799, plT: 3703, cuT: 4055, leadEpt: 24181, alEpt: 25175, plEpt: 10197, cuEpt: 55151, leadRev: 950, cuRev: 376 };
const left = k => B0[k + 'T'][0] - q1[k + 'T'];
const eptLeft = k => (B0[k + 'T'][0] * B0[k + 'Ept'][0] - q1[k + 'T'] * q1[k + 'Ept']) / left(k);
const ev = { leadT: q1.leadT, alT: left('al') / 3, plT: left('pl') / 3, cuT: left('cu') / 3 };
const rpk = { lead: (B0.leadT[0] * B0.leadRpk[0] / 1e4 - q1.leadRev) / left('lead') * 1e4, cu: (B0.cuT[0] * B0.cuRpk[0] / 1e4 - q1.cuRev) / left('cu') * 1e4 };
const est = {
  vol: ev.leadT + ev.alT + ev.plT + ev.cuT,
  rev: (ev.leadT * rpk.lead + ev.alT * B0.alRpk[0] + ev.plT * B0.plRpk[0] + ev.cuT * rpk.cu) / 1e4 + B0.othRev[0] / 4,
  adj: (ev.leadT * eptLeft('lead') + ev.alT * eptLeft('al') + ev.plT * eptLeft('pl') + ev.cuT * eptLeft('cu')) / 1e7,
};
est.ebitda = est.adj - (B0.hedgeInOI[0] - 34.5) / 3;
est.pat = (est.ebitda + (91 - 48) / 3 - (50 - 11) / 3 - (57.17 - 14) / 3) * (1 - 0.185); est.eps = est.pat / sh;
const act = { leadT: 39203, alT: 4771, plT: 3990, cuT: 4236, rev: 1427.35, ebitda: 133.98, adj: 143.37, pat: 102.03, eps: 13.82 };
act.vol = act.leadT + act.alT + act.plT + act.cuT;
const q1a = { vol: 55454, leadT: 43897, rev: 1475, ebitda: 110, adj: 144.54, pat: 106.39, eps: 14.41 };
const q2l = { vol: 44187 + 4458 + 2040, leadT: 44187, rev: 1036, ebitda: 102, adj: 111.81, pat: 95.99, eps: 13.01 };
const mg = (o, k = 'ebitda') => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Volume, all metals (t)', a: act.vol, e: est.vol, c: null, y: q2l.vol, q: q1a.vol, f: 'n0' },
    { k: 'Lead volume (t)', a: act.leadT, e: ev.leadT, c: null, y: q2l.leadT, q: q1a.leadT, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2l.rev, q: q1a.rev, f: 'n0' },
    { k: 'EBITDA, Screener basis (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2l.ebitda, q: q1a.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2l), q: mg(q1a), f: 'pct', bp: true },
    { k: 'Adjusted EBITDA, company (₹ cr)', a: act.adj, e: est.adj, c: null, y: q2l.adj, q: q1a.adj, f: 'n0', note: 'Incl. hedging gains booked in other income' },
    { k: 'Adjusted EBITDA margin (%)', a: mg(act, 'adj'), e: mg(est, 'adj'), c: null, y: mg(q2l, 'adj'), q: mg(q1a, 'adj'), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2l.pat, q: q1a.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2l.eps, q: q1a.eps, f: 'n2' },
  ],
  note: `Consolidated. GAM est. = the initiation's FY27E build less Q1FY27 actuals: lead volume held at Q1's 43,897 t (the initiation expected Q2 to be hit too), other metals' FY27E less Q1 spread over Q2-Q4, and the FY27E revenue per kg and EBITDA per tonne left after Q1 (lead ₹${n0(rpk.lead)}/kg and ₹${n0(eptLeft('lead'))}/t, copper ₹${n0(eptLeft('cu'))}/t); PAT after other income ₹14 cr, finance cost ₹13 cr, depreciation ₹14 cr, tax 18.5%. EBITDA (Screener) = adjusted EBITDA less hedging gains in other income (Q2 ₹9.39 cr; Q1 ₹34.5 cr). Actual EPS as reported (Screener); GAM EPS on 7.37 cr shares. No pre-results consensus was found (marked n/a).`,
  src: [SRC.ppt, SRC.scr, SRC.call, SRC.time],
};
// Operating metrics. The page's two small tables carry volumes by metal and EBITDA per tonne (QoQ, YoY %).
const ept = { q2: { lead: 22620, al: 26664, pl: 10334, cu: 84671 }, q1: { lead: 24181, al: 25175, pl: 10197, cu: 55151 }, ly: { lead: 23196, al: 14786, pl: 10122 } };
const LME = { q2: (1842.52 + 1855.73 + 1871.24) / 3, q1: (1928.25 + 1989.61 + 1946.37) / 3, ly: (1993.17 + 1947.37 + 1954.59) / 3 };
const ops = {
  verticals: [
    [`Volume: lead (${n0(act.leadT)} t)`, pch(act.leadT, 43897), pch(act.leadT, 44187)],
    [`Volume: aluminium (${n0(act.alT)} t)`, pch(act.alT, 3799), pch(act.alT, 4458)],
    [`Volume: plastics (${n0(act.plT)} t)`, pch(act.plT, 3703), pch(act.plT, 2040)],
    [`Volume: copper, RMIL (${n0(act.cuT)} t)`, pch(act.cuT, 4055), null],
    [`Volume: all metals (${n0(act.vol)} t)`, pch(act.vol, q1a.vol), pch(act.vol, q2l.vol)],
  ],
  geos: [
    [`EBITDA/t: lead (₹${n0(ept.q2.lead)})`, pch(ept.q2.lead, ept.q1.lead), pch(ept.q2.lead, ept.ly.lead)],
    [`EBITDA/t: aluminium (₹${n0(ept.q2.al)})`, pch(ept.q2.al, ept.q1.al), pch(ept.q2.al, ept.ly.al)],
    [`EBITDA/t: plastics (₹${n0(ept.q2.pl)})`, pch(ept.q2.pl, ept.q1.pl), pch(ept.q2.pl, ept.ly.pl)],
    [`EBITDA/t: copper (₹${n0(ept.q2.cu)})`, pch(ept.q2.cu, ept.q1.cu), null],
    [`LME lead, quarter average (US$${n0(LME.q2)}/t)`, pch(LME.q2, LME.q1), pch(LME.q2, LME.ly)],
  ],
  kpis: [
    ['Value-added products (% of revenue)', '64', '63', 'Vision 2030 target raised to ~60%+ (Q1 deck: ~45-50%); non-lead share target ~50%+ (was ~35-40%)'],
    ['Capacity (lakh t) / utilisation (%)', '4.76 / 47', '4.76 / 50', 'No new capacity in the quarter; lower lead throughput. Plan unchanged: ~8 lakh t by FY29 (FY27E 5.36, FY28E 7.36)'],
    ['Copper (RMIL): revenue / EBITDA margin', '₹420 cr / 8.5%', '₹376 cr / ~5.9%', `~₹${n0(420e7 / (act.cuT * 1e3))}/kg (Q1 ~₹927); utilisation ~54% of 31,200 t, guided to 65-70% in 2-3 quarters`],
    ['Lead scrap sourcing: domestic / imported (%)', '26 / 74', '', 'As stated on the call; target 40-50% domestic as reverse charge on battery scrap pulls in formal supply'],
    ['Other income: operational (hedging) / other (₹ cr)', '9.4 / 8.6', '34.5 / 13', 'Hedging gains sit in adjusted EBITDA; Screener-basis EBITDA excludes them'],
    ['Finance cost (₹ cr)', '14', '11', 'Copper working capital rising with imported US scrap'],
    ['Capex plan, FY27-29 (₹ cr)', '1,680', '1,680', '~₹600 cr spent so far (call); ₹815 cr for existing verticals, the rest for copper and lithium-ion'],
    ['New copper capacity announced', '59,200 t', '', 'Mundra recycling, ~₹64 cr, in phases by Mar-2029; Mandvi 29,400 t (₹160 cr) on track within 12 months'],
    ['Order book (t)', '60,000+', '60,000+', 'Unchanged'],
  ],
  src: [SRC.ppt, SRC.call, SRC.q1, SRC.lme],
};

const quotes = [
  ['Yogesh Malhotra, Whole-time Director & CEO', 'The major issue for the last quarter was raw material availability.', 'call'],
  ['Yogesh Malhotra, Whole-time Director & CEO', 'What I can say is that the worst is over. Now there will be some improvement in the overall volumes from lead also going forward.', 'call'],
  ['Yogesh Malhotra, Whole-time Director & CEO', 'We believe that going forward, the lead would grow at around 18% to 20% for the next three years in volume terms.', 'call'],
  ['Yogesh Malhotra, Whole-time Director & CEO', 'In copper, we expect that for the next few quarters, you will have a sustainable number of around INR65 to INR70 per kg.', 'call'],
  ['Yogesh Malhotra, Whole-time Director & CEO', 'It will take maybe 2 to 3 quarters to improve it to around 65% to 70%.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const NB = A.build, k1 = a => a.map(v => v / 1000);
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
    ['Lead volume (kt)', k1(B0.leadT), k1(NB.leadT)],
    ['Lead revenue (₹/kg)', B0.leadRpk, NB.leadRpk],
    ['Lead EBITDA (₹000/t)', k1(B0.leadEpt), k1(NB.leadEpt)],
    ['Copper EBITDA (₹000/t)', k1(B0.cuEpt), k1(NB.cuEpt)],
    ['Aluminium + plastics volume (kt)', B0.alT.map((v, i) => (v + B0.plT[i]) / 1000), NB.alT.map((v, i) => (v + NB.plT[i]) / 1000)],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), evm = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const sepEps = pe.metric, peNow = price / sepEps, holdBelow = Math.floor(V.tp / 0.95);
const cut = epsChg.map(v => Math.abs(v)), lo = Math.round(Math.min(...cut)), hi = Math.round(Math.max(...cut));
const vsE = (a, e) => Math.round((a / e - 1) * 100);
const out = {
  symbol: 'GRAVITA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Copper offsets an 11% fall in lead volumes; estimates cut ${lo}-${hi}%, SELL retained`,
  verdict: `Revenue missed our path by ${Math.abs(vsE(act.rev, est.rev))}% as lead volumes fell 11%, but copper lifted EBITDA ${vsE(act.ebitda, est.ebitda)}% and PAT ${vsE(act.pat, est.pat)}% above it. We cut FY27-29E EPS by ${lo}-${hi}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${pxT} the stock is ${Math.abs(Math.round(upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+38% YoY, −3% QoQ), ${Math.abs(vsE(act.rev, est.rev))}% below our path. Lead volume ${n0(act.leadT)} t (−11% YoY and QoQ), the lowest in several quarters, as Gulf scrap stayed scarce; we had assumed Q2 flat on Q1. Copper (RMIL, ₹420 cr) and plastics (+96% YoY) carried growth; total volume +3% YoY.`,
    `EBITDA ₹${n0(act.ebitda)} cr on Screener's basis (${r1(mg(act))}% margin) and ₹${r1(act.adj)} cr as the company adjusts it (${r1(mg(act, 'adj'))}%), +28% YoY: copper earned ₹84,671/t (our path ₹${n0(eptLeft('cu'))}) on one-off high-value orders and more imported scrap; lead ₹22,620/t (−6% QoQ). PAT ₹${n0(act.pat)} cr (+6% YoY), ${vsE(act.pat, est.pat)}% above our estimate.`,
    `Mix keeps improving: value-added products 64% of revenue (Q1 63%) and the Vision 2030 targets were raised (value-added ~60%+, non-lead ~50%+). Capacity unchanged at 4.76 lakh t, utilisation 47% (Q1 50%); a 59,200 t copper recycling plan at Mundra (₹64 cr) was added; the ₹1,680 cr capex plan to FY29 stands.`,
    `What changed: management cut its lead volume guide to ~18-20% a year (was 20-25%) and calls the quarter a one-off; LME lead averaged ~US$${n0(LME.q2)}/t (−5% QoQ). We lower FY27E lead volume to 177 kt (was 197 kt) and lead revenue to ₹210/kg, lift copper EBITDA to ₹68-75k/t, and keep the 19.5x Sep-28E P/E.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case for SELL was that the price assumed management's 20-25% lead volume growth while the business had delivered +7% and −5% over the previous 15 months. Q2 adds another fall (−11%) and management has trimmed its own lead guide to 18-20%. The surprise is copper: RMIL earned ₹84,671/t against ~₹55,000 in Q1, so EBITDA beat our path even as revenue missed. Management says ₹65-70/kg is sustainable for the next few quarters (the Q2 figure included one-off orders) and ₹80-90/kg only once the Mandvi recycling plant runs.`,
    `Lead: H1 volume is 83,100 t. New sourcing geographies booked in Q2 arrive from Q3 (80-90 day cycle) and the reverse charge on battery scrap is drawing domestic supply, so we assume ~44 kt in Q3 and ~50 kt in Q4: FY27E 177 kt (−4.6% YoY; was 197 kt), then +17.8% / +15.1% as before (208.5 / 240 kt). Lead EBITDA ₹22,700/t in FY27E (H1 ₹23,445) and ₹22,000 after; revenue ₹210/kg (was ₹214) on LME lead ~US$1,860-1,900/t.`,
    `Copper: volumes unchanged (17.5 / 22 / 28 kt), EBITDA ₹68,500 / 68,000 / 75,000 per t (was 56,000 / 62,000 / 66,000), below management's ₹80-90/kg until Mandvi proves it; revenue ₹960/kg (H1 average). Aluminium FY27E 17.5 kt at ₹21,500/t (H1 price gains; H2 at ~₹18,000); plastics 15 / 17.5 kt. Finance cost FY27E ₹55 cr (was ₹50 cr). Net: FY27E revenue ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr), EBITDA ₹${n0(F.ebitda[0])} cr (was ₹${n0(old.ebitda[0])} cr); EPS ${epsChg.map(v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v))}%`).join(' / ')} for FY27-29E.`,
    `Why still SELL: at ₹${pxT} the stock trades at ${r1(peNow)}x our Sep-28E EPS (₹${r1(sepEps)}) against the 19.5x we derive from its own forward-P/E history and the metals-and-battery sector move; the street's post-Q1 targets (₹2,020-2,400, all Buy) rest on ~27x and on lead volumes we do not see yet. The call is close to the line: below ~₹${n0(holdBelow)} the rule gives HOLD.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${evm.mult}x Sep-28E EBITDA, less net debt`, Math.round(evm.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (19.5x P/E on Sep-28E EPS, derived at initiation from Gravita's own forward-P/E median since Apr-2021 and the widened non-ferrous and battery-maker sector move) and roll nothing forward: four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(upside))}% below the 28-Oct-2026 close of ₹${pxT} (+0.2% on the day; the results came after the 27-Oct close). The stock is down ${Math.abs(r1((price / prev.price - 1) * 100))}% since initiation.`,
    scen: [['Bear', SC.bear.tp, `${A.valuation.blend.methods[0].multiple.bear}x: Gulf disruption lasts, lead spread back to ₹18-19/kg, copper ~₹55/kg at half use`], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, `${A.valuation.blend.methods[0].multiple.bull}x: scrap normalises, lead capacity fills, copper at ₹70/kg+ early`]],
  },
  risks: [
    'Upside risk to our SELL: lead sourcing recovers faster (reverse-charge notification, new geographies) and volumes return to 50 kt+ a quarter in H2, putting management\'s 18-20% growth within reach.',
    'Copper: if high-value orders recur and EBITDA stays near ₹80,000/t, or Mandvi starts early, copper profit is well above our ₹68-75k/t.',
    'Valuation: the street values Gravita at ~27x FY28E; if that multiple holds, the share price need not move toward our target.',
    'Downside: Gulf scrap stays restricted, the lead spread narrows as the arbitrage closes, and copper working capital (imported US scrap) lifts debt and interest.',
    'Policy and prices: EU limits on scrap exports (aluminium), LME lead and rupee moves (hedged, but revenue passes through).',
  ],
  estimates,
  asOfNote: 'Written with information public on 28-Oct-2026: the Q2FY27 results declared after market hours on 27-Oct-2026 and the investor presentation filed that day, the earnings call held on 28-Oct-2026, LME lead monthly averages to September 2026 and a 22-Oct-2026 market report, and the 28-Oct close (Screener.in daily series). No pre-results consensus was found; post-results broker notes are not used. Aluminium EBITDA per tonne is the presentation\'s ₹26,664 (₹22,664 as read on the call).',
  keyFinNote: `EBITDA on Screener's basis; the company's adjusted EBITDA adds hedging gains booked in other income (FY27E ₹${n0(A.build.hedgeInOI[0])} cr). FY27E includes RMIL (copper) for the full year (FY26: ~20 days).`,
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GRAVITA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate} (model ${M.price.last} on ${M.price.lastDate}), upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} adj ${Math.round(est.adj)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.adj}/${act.pat}; EPS chg ${epsChg.map(r1)}`);
