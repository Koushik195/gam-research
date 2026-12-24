// Jubilant Pharmova Q2FY27 (Jul-Sep 2026; March year-end) results update, dated 16-Nov-2026: the trading day after the
// results filed on Friday 13-Nov-2026. Writes data/raw/JUBLPHARMA/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/JUBLPHARMA.json; old estimates are the initiation's (history.json);
// the implied Q2 estimate is rebuilt from the initiation assumptions (versions/2026-09-30-initiation.json) and the frozen model.
// Usage: node src/model.js JUBLPHARMA && node tools/authoring/JUBLPHARMA.update-Q2FY27.js && node src/model.js JUBLPHARMA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JUBLPHARMA', 'research');
const rj = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const M = rj(path.join(ROOT, 'data', 'models', 'JUBLPHARMA.json'));
const H = rj(path.join(RD, 'history.json'));
const IA = rj(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const FZ = rj(path.join(ROOT, 'public', 'frozen', 'JUBLPHARMA.json')).forecast.F; // the initiation model, as published
const SG = rj(path.join(RD, 'segments.json')).quarterly;
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`JUBLPHARMA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// Close on 16-Nov-2026 (Screener.in daily series). The engine's price is the last weekly point (13-Nov, ₹964.10) because
// data/market/closes/2026-11-16.json has no JUBLPHARMA entry; the note and the rating use the actual close.
const CLOSE = 960.25, PREV_CLOSE = 964.1;
if (M.price.lastDate !== DATE || Math.abs(M.price.last - CLOSE) > 0.005) console.warn(`NOTE: model price ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the 16-Nov-2026 close). Results, press release, presentation and FAQs filed on 13-Nov-2026; the
// earnings webinar was held on the morning of 16-Nov-2026 (transcript filed later: we cite the call date).
const SRC = {
  ppt: { t: 'Jubilant Pharmova press release, earnings presentation and FAQs, Q2 & H1 FY27, filed with BSE/NSE 13-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e3eb0db1-b894-4e50-ab77-1505034cbf40.pdf' },
  call: { t: 'Jubilant Pharmova Q2 & H1 FY2027 earnings webinar, 16-Nov-2026 (morning; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d86d8a1e-2a3c-48b3-8d00-c84376ee3461.pdf' },
  news: { t: 'Indian Pharma Post, 16-Nov-2026: "Jubilant Pharmova Q2 revenue jumps 21% to Rs 2,370 crore; profit plunges 74%"', url: 'https://www.indianpharmapost.com/news/jubilant-pharmova-q2-revenue-jumps-21-to-rs-2370-crore-profit-plunges-74-22397' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, before other income) and daily closing prices (13-Nov and 16-Nov-2026)', url: 'https://www.screener.in/company/JUBLPHARMA/consolidated/' },
};

// GAM's implied Q2 estimate, segment by segment, from the initiation: FY27E (FY26 base x growth, at the FY27E margin) less
// Q1FY27 actual, spread over Q2-Q4 in FY26's Q2:Q3:Q4 revenue pattern, at the remaining nine months' average margin.
// Corporate cost and novel-drug losses: (FY27E - Q1) / 3. Below EBITDA: (FY27E - Q1) / 3 for depreciation and finance
// cost; tax 35%. Company EBITDA includes other income (₹20 cr Q1); Screener EBITDA = company EBITDA less (₹70 cr - 20) / 3.
const Q = k => SG.find(x => x.q === k), q1s = Q('Q1FY27'), qs = ['Q2FY26', 'Q3FY26', 'Q4FY26'].map(Q);
const SEGK = ['rpharm', 'rphcy', 'allergy', 'cdmo', 'dds', 'api', 'gen'];
const est = { seg: {} };
for (const k of SEGK) {
  const s = IA.segments.find(x => x.key === k), fy = s.base * (1 + s.growth[0] / 100), fe = fy * s.marginPct[0] / 100;
  const share = qs[0][k + 'Rev'] / qs.reduce((t, q) => t + q[k + 'Rev'], 0), m = (fe - q1s[k + 'Ebitda']) / (fy - q1s[k + 'Rev']);
  const rev = (fy - q1s[k + 'Rev']) * share;
  est.seg[k] = { rev, e: rev * m, m: m * 100 };
}
const ci = IA.segments.find(x => x.key === 'corpinc'), corpRev = (ci.base * (1 + ci.growth[0] / 100) - q1s.corpRev) * 16 / 46;
const cc = IA.segments.find(x => x.key === 'corp'), pd = IA.segments.find(x => x.key === 'pnd');
const corpE = (cc.base * (1 + cc.growth[0] / 100) - 25) / 3, pndE = (pd.base * (1 + pd.growth[0] / 100) - 8) / 3;
est.rev = SEGK.reduce((t, k) => t + est.seg[k].rev, 0) + corpRev;
est.ebitdaCo = SEGK.reduce((t, k) => t + est.seg[k].e, 0) - corpE - pndE;
est.ebitda = est.ebitdaCo - (IA.unallocated[0] - 20) / 3;
est.dep = (FZ.dep[0] - 127) / 3; est.int = (IA.interest[0] - 54) / 3;
est.pbt = est.ebitdaCo - est.dep - est.int; est.pat = est.pbt * (1 - IA.taxRate[0] / 100); est.eps = est.pat / sh;
// Actuals: company presentation (segments, company EBITDA incl. other income, PAT) and Screener (operating profit, EPS).
const act = { rev: 2370, ebitdaCo: 255, ebitda: 240, dep: 135, int: 58, pbt: 62, pat: 31, eps: 1.96 };
const q1 = { rev: 2229, ebitdaCo: 268, ebitda: 248, dep: 127, int: 54, pbt: 86, pat: 56, eps: 3.55 };
const ly = { rev: 1966, ebitdaCo: 351, ebitda: 341, dep: 105, int: 50, pbt: 190, pat: 120, eps: 7.55 };
const mg = (o, k = 'ebitda') => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, company basis (₹ cr)', a: act.ebitdaCo, e: est.ebitdaCo, c: null, y: ly.ebitdaCo, q: q1.ebitdaCo, f: 'n0' },
    { k: 'EBITDA (Screener, ex other income; ₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin, Screener basis (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: ly.int, q: q1.int, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1FY27 actual, segment by segment, spread over Q2-Q4 in FY26's pattern at the nine-month average margin: revenue ₹${n0(est.rev)} cr, company EBITDA ₹${n0(est.ebitdaCo)} cr (${r1(mg(est, 'ebitdaCo'))}% of revenue; Radiopharmaceuticals ${r1(est.seg.rpharm.m)}%, CDMO ${r1(est.seg.cdmo.m)}%), tax ${IA.taxRate[0]}%. Company EBITDA includes other income (₹14 cr in Q2); the company states its margin on total income (10.7%). Q2FY26 PBT and PAT after a ₹6 cr exceptional charge (normalised PAT ₹124 cr). Q2FY27 tax was 50% of PBT. No pre-results consensus was found for the quarter.`,
  src: [SRC.ppt, SRC.scr, SRC.news],
};

// Segments (company presentation): revenue Q2FY27 / Q1FY27 / Q2FY26, EBITDA Q2FY27 / Q1FY27 / Q2FY26 (₹ cr).
const SEG = [['Radiopharmaceuticals', 342, 322, 291, 110, 110, 127], ['Radiopharmacies (US)', 667, 700, 607, 5, 12, 8], ['Allergy Immunotherapy', 230, 214, 194, 69, 66, 76],
  ['CDMO Sterile Injectables', 522, 496, 393, 37, 45, 94], ['  of which Spokane', 521, 494, 384, 121, 117, 124], ['Drug Discovery Services', 180, 174, 162, 36, 45, 33],
  ['CDMO - API', 140, 135, 137, 14, 19, 21], ['Generics', 274, 173, 167, 20, 4, 14]];
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'Segment revenue', geosHead: 'Segment EBITDA (margin)',
  verticals: SEG.map(s => [`${s[0]} (₹${n0(s[1])} cr)`, g(s[1], s[2]), g(s[1], s[3])]),
  geos: SEG.map(s => [`${s[0]} (₹${s[4]} cr, ${Math.round(s[4] / s[1] * 100)}%)`, s[5] < 10 ? null : g(s[4], s[5]), g(s[4], s[6])]),
  kpis: [
    ['Radiopharmaceuticals EBITDA margin (%)', '32', '34', `Our implied Q2 ${r1(est.seg.rpharm.m)}%; SPECT kits still short (~US$6 m of revenue lost; Q1 ~US$7 m)`],
    ['Ruby-Fill install base growth (annualised, %)', '37', '', 'Capacity to double: CAD 94.5 m capex (CAD 23.8 m Canadian support), online H2FY29'],
    ['Spokane revenue / EBITDA margin', '₹521 cr / 23%', '₹494 cr / 24%', 'Line 3 ~US$20 m of tech-transfer revenue (13+ products); first Line 3 product approved; VAI status'],
    ['Montreal (CMO) EBITDA (₹ cr)', '(84)', '(72)', 'H1 loss ₹157 cr (CFO); warning-letter remediation, no third-party revenue; H2 loss guided below H1'],
    ['Allergy EBITDA margin (%)', '30', '31', 'Lower production; full-year margin guided back to the normalised range'],
    ['Generics EBITDA margin (%)', '7', '2', 'Two launches in H1, 6-8 guided for FY27; TTM ~9%; FY30 target 15-17%'],
    ['Net debt, company basis (₹ cr)', '2,637', '2,338', '2.2x TTM EBITDA (Mar-26: ₹1,952 cr, 1.5x); ₹800 cr NCDs raised; CFO: "closer to ₹4,000 cr" at Mar-27'],
    ['Tax (% of PBT)', '50', '35', 'Montreal losses carry no tax shield; H1 41%'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Ashish Mukkirwar, CFO', 'So, for this quarter, we lost around more than Rs. 80 Crores in Montreal. That is a mix of both remediation costs as well as opex.', 'call'],
  ['Ashish Mukkirwar, CFO', 'But in H2, given that we are expecting SPECT should come back on track, particularly in Q4, that will help us improve in margins of radiopharma business. And we should be inching towards that 40% margin as the SPECT product supply is normalized.', 'call'],
  ['Ashish Mukkirwar, CFO', 'We expect margins to improve on a quarter-on-quarter basis with H2 average margins to be in mid-teen.', 'call'],
  ['Ashish Mukkirwar, CFO', 'So, end of this year we are looking at a net debt of closer to Rs. 4,000 Crores ... if things go as plan we do not expect net debt to go up from that number.', 'call'],
  ['Chris Preti, CEO, CDMO Sterile Injectables', 'Yes, we do see a short-term pressure on margins until the costs are fully absorbed on Line 3.', 'call'],
  ['Ashish Mukkirwar, CFO', 'FY2028 will be a mix of tech transfer plus commercial revenues. So, margins will improve gradually. But as commercial production happens significantly in FY2029, that is when you can expect a significant improvement in margins.', 'call'],
  ['Harsher Singh, CEO, Jubilant Radiopharma', 'We expect the first of the sites to come online in Q3 FY2028.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const A = rj(path.join(RD, 'assumptions.json')), IS = k => IA.segments.find(s => s.key === k), NS = k => A.segments.find(s => s.key === k);
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), ch = i => r1((ne[i] / oe[i] - 1) * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA, Screener basis (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Radiopharmaceuticals margin (%)', IS('rpharm').marginPct, NS('rpharm').marginPct],
    ['CDMO sterile injectables margin (%)', IS('cdmo').marginPct, NS('cdmo').marginPct],
    ['Montreal EBITDA (₹ cr)', [-220, -130, -90], [-280, -160, -100]],
    ['Capex (₹ cr)', IA.capex, A.capex],
    ['Interest (₹ cr)', IA.interest, A.interest],
    ['Tax rate (%)', IA.taxRate, A.taxRate],
  ],
};

const bm = k => V.blend.methods.find(m => m.key === k), PT = V.sotp.parts, P = re => PT.find(p => re.test(p.name)), ps = re => Math.round(P(re).perShare);
const gap = -P(/above our model/).adj, coE27 = F.ebitda[0] - F.unalloc[0], pxPe = r1(price / bm('pe').metric);
const out = {
  symbol: 'JUBLPHARMA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Revenue +21%, but Montreal and missing SPECT kits cut the margin to 10.7%; net debt heads to ~₹4,000 cr. Target ₹${n0(V.tp)}; ${rating} retained`,
  verdict: `A clear profit miss: company EBITDA ₹${act.ebitdaCo} cr vs our ₹${n0(est.ebitdaCo)} cr and PAT ₹${act.pat} cr vs ₹${n0(est.pat)} cr, although revenue beat by ${Math.round((act.rev / est.rev - 1) * 100)}%. We cut FY27-29E EPS by ${Math.round(-ch(0))}% / ${Math.round(-ch(1))}% / ${Math.round(-ch(2))}% and deduct the CFO's higher net-debt guidance; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${CLOSE} the stock offers ${Math.round(upside)}% upside: ${rating}, but the recovery now rests on Q4.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+21% YoY, +6% QoQ), ${Math.round((act.rev / est.rev - 1) * 100)}% above our implied ₹${n0(est.rev)} cr: CDMO +33% (Spokane +36% on ~US$20 m of Line 3 tech-transfer revenue), Generics +64% (new launches), Allergy and Radiopharmaceuticals +18% each (Ruby-Fill installs +37%).`,
    `Profit missed: company EBITDA ₹${act.ebitdaCo} cr (−27% YoY; 10.7% of total income vs 17.8%), ${Math.round((1 - act.ebitdaCo / est.ebitdaCo) * 100)}% below our ₹${n0(est.ebitdaCo)} cr. Montreal lost ~₹84 cr (₹157 cr in H1) with no third-party revenue and remediation costs; SPECT kits were short again (Radiopharmaceuticals margin 32%, our ${Math.round(est.seg.rpharm.m)}%). PAT ₹${act.pat} cr (−74%) after higher depreciation, interest and a 50% tax rate.`,
    'Guidance slipped: SPECT supply now returns "particularly in Q4" (Q1: all products by H2); H2 margins "mid-teen"; Montreal losses lower in H2; Line 3 margins improve only with commercial batches (from H2FY28, "significant" in FY29). The six new PET sites start from Q3FY28.',
    `What changed: we cut FY27E EBITDA ${Math.abs(r1((F.ebitda[0] / old.ebitda[0] - 1) * 100))}% and EPS ${-ch(0)}%, and FY28E EPS ${-ch(1)}% (CDMO, Radiopharmaceuticals margins, interest, tax). The CFO guides net debt "closer to ₹4,000 cr" at Mar-27, ₹${n0(gap)} cr above our model: we deduct it (₹${Math.round(gap / sh)}/share). Target −${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was that FY27 would be a second soft year (Montreal remediation, SPECT kits missing in H1, Line 3 depreciation) before earnings step up in FY28-29. Q2 was softer than that: of the ₹${n0(est.ebitdaCo - act.ebitdaCo)} cr EBITDA shortfall against our path, ₹${n0(est.seg.cdmo.e - 37)} cr is CDMO (Montreal ~₹84 cr loss, Spokane 23% during tech transfers) and ₹${n0(est.seg.rpharm.e - 110)} cr Radiopharmaceuticals (SPECT); the rest is small misses across the other businesses. Revenue is not the problem; cost absorption at Montreal and the timing of SPECT supply are.`,
    `Estimates: FY27E company EBITDA falls to ₹${n0(coE27)} cr (H1 ₹523 cr, so H2 ~₹${n0(coE27 - 523)} cr, ~13.8% of revenue: below management's "mid-teen" H2, because H1 already missed its guide). FY28E EPS falls ${-ch(1)}% to ₹${r1(ne[1])}: Spokane margin 26% (was 28%), Montreal −₹160 cr (was −₹130 cr), Radiopharmaceuticals 42% (was 44%), interest ₹310 cr and tax 34%. FY29E EPS is ${-ch(2)}% lower at ₹${ne[2].toFixed(1)}: the recovery is delayed, not cancelled. Revenue estimates rise ~2% a year (Generics, Allergy, Radiopharmaceuticals).`,
    `Balance sheet: the CFO's ~₹4,000 cr net debt at Mar-27 (₹2,637 cr at Sep-26) implies ~${r1(4000 / coE27)}x FY27E company EBITDA; most of the gap to our model is the ₹711 cr of capex creditors being paid as capex slows, the downside we flagged at initiation. Zero net debt by FY30 (management's Vision 2030) now needs ~₹4,000 cr of free cash in FY28-30; we model ₹${n0(F.fcf[1] + F.fcf[2])} cr in FY28-29E.`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', 'Sep-28E segment multiples, less net debt', V.tp],
      ['Radiopharmaceuticals', `16x Sep-28E EBITDA ₹${n0(P(/^Radiopharmaceuticals/).metric)} cr`, ps(/^Radiopharmaceuticals/)],
      ['CDMO Sterile Injectables', `13x Sep-28E EBITDA ₹${n0(P(/^CDMO Sterile/).metric)} cr`, ps(/^CDMO Sterile/)],
      ['Radiopharmacies (US)', `1.1x Sep-28E revenue ₹${n0(P(/^Radiopharmacies/).metric)} cr`, ps(/^Radiopharmacies/)],
      ['Drug Discovery Services', `15x Sep-28E EBITDA ₹${n0(P(/^Drug Discovery/).metric)} cr`, ps(/^Drug Discovery/)],
      ['Allergy Immunotherapy', `8.5x Sep-28E EBITDA ₹${n0(P(/^Allergy/).metric)} cr`, ps(/^Allergy/)],
      ['Generics; CDMO - API', `1.1x sales ₹${n0(P(/^Generics/).metric)} cr; 5.5x ₹${n0(P(/^CDMO - API/).metric)} cr`, ps(/^Generics/) + ps(/^CDMO - API/)],
      ['Less: corporate, novel drugs', '14x costs; PV of drug losses', ps(/corporate costs/) + ps(/other income inside/) + ps(/Novel Drugs/)],
      ['Less: net debt (our model)', 'Sep-27E (½ Mar-27E + ½ Mar-28E)', ps(/net debt at Sep-27E/)],
      ['Less: net debt above our model', `CFO: ~₹4,000 cr at Mar-27 (₹${n0(gap)} cr)`, ps(/above our model/)],
      ['P/E (cross-check)', `29.5x Sep-28E EPS ₹${r1(bm('pe').metric)}`, Math.round(bm('pe').value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc || V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(bm('dcf').value)],
    ],
    text: `We keep the method and every multiple: segment multiples are ICICI Direct's (Feb-2026) times the pharma sector's +7.5% EV/EBITDA move, set at initiation seven weeks ago, and the blended 14x for corporate costs still holds (14.0x on the new numbers). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): lower CDMO EBITDA (−₹${Math.round(0.5 * (FZ.seg.cdmo.adjEbitda[1] + FZ.seg.cdmo.adjEbitda[2]) - P(/^CDMO Sterile/).metric)} cr on Sep-28E) and the guided net debt outweigh higher Allergy and Generics. At the 16-Nov-2026 close of ₹${CLOSE} (₹${PREV_CLOSE.toFixed(2)} on 13-Nov; ${Math.abs(r1((price / prev.price - 1) * 100))}% ${price < prev.price ? 'below' : 'above'} the initiation price) the stock trades at ${pxPe}x Sep-28E EPS. At initiation our target was above every broker's (street median ₹1,310); it still is above that median.`,
    scen: [['Bear', SC.bear.tp, 'Warning letter drags on: SPECT patchy, launches slip, Montreal losses near ₹300 cr; Radiopharma 11x, CDMO 9x'], ['Base', V.tp, 'Multiples unchanged; Sep-28E metrics; guided net debt'], ['Bull', SC.bull.tp, 'SPECT back in full from Q4, Line 3 commercial on time, Line 4 fills fast; Radiopharma 19x, CDMO 15.5x']],
  },
  risks: [
    'Montreal is the swing factor: SPECT supply has slipped from "H2" (Q1 call) to "particularly Q4". If the warning letter drags into FY28, Radiopharmaceuticals margins stay in the low 30s and Montreal keeps losing ₹250-300 cr a year (our bear case).',
    `Balance sheet: net debt to ~₹4,000 cr (~${r1(4000 / coE27)}x FY27E EBITDA) before it falls; a slower recovery pushes zero net debt beyond FY30 and keeps interest above ₹300 cr a year.`,
    'CDMO: Line 3 commercial batches (from H2FY28) depend on customers\' filings and FDA approvals; Line 4 has 23 live proposals and starts tech transfers only by Q4FY27; tech-transfer revenue carries lower margins.',
    'Radiopharmacies: SPECT price competition; the six PET sites come on stream only from Q3FY28, site by site.',
    'Upside: the MIBG NDA filing (guided for Q4FY27), two radiopharma launches in H2FY28, JBI-802 data or out-licensing, and a faster fall in Montreal remediation costs.',
  ],
  estimates,
  keyFinNote: 'EBITDA on Screener basis: excludes the ₹65-80 cr a year of other income inside the company\'s segment EBITDA. P/E at the 16-Nov-2026 close.',
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results, press release, presentation and FAQs, the 16-Nov-2026 earnings webinar, results-day news, and the 16-Nov close (Screener.in daily series). No pre-results consensus was found; post-results broker notes are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JUBLPHARMA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA(co) ${Math.round(est.ebitdaCo)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitdaCo}/${act.pat}; EPS chg ${ch(0)} / ${ch(1)} / ${ch(2)}%`);
