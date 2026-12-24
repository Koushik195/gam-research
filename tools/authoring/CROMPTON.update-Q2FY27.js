// Crompton Greaves Consumer Electricals Q2FY27 results update, dated 19-Oct-2026: the trading day after the 16-Oct-2026
// results (board meeting and filing during market hours on Friday 16-Oct; earnings call the same evening).
// Writes data/raw/CROMPTON/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/CROMPTON.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js CROMPTON && node tools/authoring/CROMPTON.update-Q2FY27.js && node src/model.js CROMPTON
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CROMPTON', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CROMPTON.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`CROMPTON model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// Close on 19-Oct-2026 (Screener daily series). The engine's series is weekly and has no close on file for this date, so it
// reads Rs215.50 (16-Oct); the note uses the actual close. Upside and rating are computed on it.
const PX = 208.45, PXDATE = '2026-10-19', PX16 = 215.5;
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 19-Oct-2026). The call transcript was filed later; the call itself was public when held.
const SRC = {
  fpj: { t: 'Free Press Journal, 16-Oct-2026 15:37 IST (exchange filing: consolidated results and segment revenue)', url: 'https://www.freepressjournal.in/business/crompton-greaves-q2-fy27-net-profit-rises-65-to-12439-crore-revenue-grows-18' },
  deck: { t: 'Crompton Q2FY27 investor presentation, 16-Oct-2026 (filed with BSE/NSE): consolidated P&L, segment revenue and EBIT', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c6ffb472-44fd-4b5d-8c97-9878af66fd5d.pdf' },
  call: { t: 'Crompton Q2FY27 earnings call, 16-Oct-2026 evening (hosted by Ambit Capital; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=b6ca15fa-ca99-4b81-89d7-ed91ffbd96e0.pdf' },
  pl: { t: 'PL Capital Q2FY27 result update (BUY, TP Rs294 on 25x Sep-28E EPS; actual vs PL estimates), 16-Oct-2026, via DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/crompton-greaves-consumer-electricals-ltd/45715' },
  sahi: { t: 'Sahi, 16-Oct-2026 14:43 IST (PAT consensus Rs116 cr; source of the consensus not named)', url: 'https://www.sahi.com/news/crompton-q2-net-profit-rises-to-120-crore-as-revenue-reaches-2-260-crore' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price series (19-Oct-2026 close)', url: 'https://www.screener.in/company/CROMPTON/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E less the reported Q1FY27 (revenue Rs2,235 cr, EBITDA Rs224 cr), phased by
// FY26's quarterly pattern (Q2FY26 = 31.4% of Q2-Q4FY26 revenue, 25.3% of Q2-Q4 EBITDA; Screener). PBT = EBITDA less a quarter of
// FY27E D&A (Rs189 cr) and interest (Rs40 cr) plus a quarter of FY27E other income (Rs63 cr); PAT to owners at the initiation's
// 26.9% for tax and Butterfly minorities; EPS on 64.36 cr shares.
const est = { rev: (init.estimates.sales[0] - 2235) * 1916 / (1916 + 1898 + 2283), ebitda: (init.estimates.ebitda[0] - 224) * 158 / (158 + 195 + 271) };
est.pbt = est.ebitda - 189 / 4 - 40 / 4 + 63.14 / 4; est.pat = est.pbt * (1 - 0.269); est.eps = est.pat / sh;
// Actuals: revenue, PBT (FPJ / filing); EBITDA Rs204.6 cr (PL; deck Rs205 cr); PAT to owners Rs119.3 cr (PL; EPS Rs1.85).
// Q2FY26 before the Rs20.4 cr Baroda restructuring charge: PAT Rs91 cr (deck) less ~Rs4 cr minorities = ~Rs87 cr to owners.
const act = { rev: 2263.29, ebitda: 204.6, pbt: 166.93, pat: 119.3, eps: 1.85 };
const ly = { rev: 1915.57, ebitda: 165, pbt: 122.56, pat: 87.0, eps: 87.0 / 64.3 };
const q1 = { rev: 2235.02, ebitda: 224, pbt: 191.31, pat: 140.3, eps: 2.18 };
const cons = { rev: 2081.5, ebitda: 2046 / 1.057 / 10, pat: 116 };
const mg = o => o.ebitda / o.rev * 100;
const seg = { ecd: [1634.49, 189, 1369.29, 145, 1754, 237], lit: [298.29, 38.5, 261.06, 40.5, 269, 32], bfly: [330.51, 24.5, 285.22, 22, 214, 9] };
const segTot = i => seg.ecd[i] + seg.lit[i] + seg.bfly[i];
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0', note: 'Consensus = PL Capital estimate' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Consensus = PL Capital estimate' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Segment EBIT, three segments (₹ cr)', a: segTot(1), e: null, c: null, y: segTot(3), q: segTot(5), f: 'n0' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners, before exceptional (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0', note: 'Consensus as reported by Sahi' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E (revenue ₹9,157 cr, EBITDA ₹984 cr) less the reported Q1, phased by FY26's quarterly pattern; PAT after a quarter of FY27E D&A, interest and other income at 26.9% for tax and minorities. Consensus: PL Capital's pre-results estimates (revenue, EBITDA); PAT ₹116 cr as reported by Sahi (source not named). Q2FY26 EBITDA is the company's figure (Screener ₹158 cr); Q2FY26 PBT, PAT and EPS are before the ₹20.4 cr Baroda restructuring charge (reported PAT to owners ~₹71 cr, EPS ₹1.11). PAT and EPS are owners' share (Butterfly minorities ~₹5 cr in Q2).`,
  src: [SRC.fpj, SRC.deck, SRC.pl, SRC.sahi, SRC.scr],
};

// Operating metrics. Two small tables [name, QoQ %, YoY %]: segment revenue growth and profit growth. Segment revenue is external
// (filing); Q1FY27 segment revenue is the gross figure from the Q1 presentation (inter-segment sales ~Rs2 cr). Segment EBIT from the
// deck (Lighting and Butterfly from the stated margins: 12.9% of Rs298.3 cr, 7.4% of Rs330.5 cr).
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'Segment revenue', geosHead: 'Segment EBIT and profit', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Electric Consumer Durables', g(seg.ecd[0], seg.ecd[4]), g(seg.ecd[0], seg.ecd[2])], ['Lighting', g(seg.lit[0], seg.lit[4]), g(seg.lit[0], seg.lit[2])],
    ['Butterfly (Onam season in Q2)', g(seg.bfly[0], seg.bfly[4]), g(seg.bfly[0], seg.bfly[2])], ['Total revenue', g(act.rev, q1.rev), g(act.rev, ly.rev)]],
  geos: [['EBIT: ECD', g(seg.ecd[1], seg.ecd[5]), 30.7], ['EBIT: Lighting', g(seg.lit[1], seg.lit[5]), g(seg.lit[1], seg.lit[3])], ['EBIT: Butterfly', g(seg.bfly[1], seg.bfly[5]), 11.4],
    ['Segment EBIT, total', g(segTot(1), segTot(5)), g(segTot(1), segTot(3))], ['EBITDA', g(act.ebitda, q1.ebitda), g(act.ebitda, ly.ebitda)], ['PAT to owners, before exceptional', g(act.pat, q1.pat), g(act.pat, ly.pat)]],
  kpis: [
    ['Segment revenue: ECD / Lighting / Butterfly (₹ cr)', '1,634 / 298 / 331', '1,754 / 269 / 214', 'Q2FY26: 1,369 / 261 / 285; all three up double digits'],
    ['Segment EBIT margin: ECD / Lighting / Butterfly (%)', '11.6 / 12.9 / 7.4', '13.5 / 11.9 / 4.2', 'Q2FY26: 10.6 / 15.5 / 7.7; Lighting hit by B2B orders priced before the metal rise'],
    ['Material margin, consolidated (%)', '29.8', '31.2', 'Q2FY26 31.6%: commodity inflation (~80% passed on) and rooftop mix'],
    ['A&P (₹ cr, consolidated)', '68', '76', 'Q2FY26 ₹82 cr (−17% YoY); H1 ₹144 cr vs ₹175 cr. CFO: full-year spend similar to last year'],
    ['Employee and other expenses (₹ cr)', '401', '397', '+12% YoY against revenue +18%: operating leverage and Unnati savings'],
    ['Price increases', '11-15% (6 m)', '–', 'Fans ~17-18% over nine months, mostly taken Feb-Jun 2026 (CFO)'],
    ['BLDC fans growth (%)', '~40', '44-45', 'Fans grew double digits for the first time in nine quarters'],
    ['AP solar rooftop order (units installed)', '~20,000 of 38,000', '–', 'Rest due in Q3 with some spill-over; B2C and C&I launched in 6-7 states'],
    ['Exports growth (%)', '>70', '–', 'Highest-ever quarterly exports (fans-led; Africa, Middle East, South Asia)'],
    ['Corporate cost before D&A (₹ cr, GAM est.)', '~65', '~71', 'Segment EBIT ₹252 cr + segment D&A ~₹18 cr − EBITDA ₹205 cr; FY27E ₹270 cr unchanged'],
  ],
  src: [SRC.deck, SRC.fpj, SRC.call, SRC.pl],
};

const quotes = [
  ['Promeet Ghosh, MD & CEO', 'The supply chain disruptions which impacted us in Q1FY27 are behind us now. We have appropriately stepped-up inventory levels.', 'call'],
  ['Promeet Ghosh, MD & CEO', 'About 80% of the cost increases have been passed on. Part of this has to be dealt with the cost optimization, which, as I have noted earlier, we have a very rigorous program called Unnati.', 'call'],
  ['Kaleeswaran Arunachalam, CFO', 'Our spend rate has historically been around Rs. 250-260 Crores. Right now, in H1, if you look at it has been around Rs. 100 Crores. Depending upon how situation pans out, we will try to keep absolute similar to last year.', 'call'],
  ['Promeet Ghosh, MD & CEO', 'I would expect that it [the AP rooftop order] will get completely done in the coming quarter, pretty much with some spillover in the quarter thereafter.', 'call'],
  ['Promeet Ghosh, MD & CEO', 'Solar pumps witnessed a slowdown as order inflow from Kusum 1.1, which is nearing completion, tapered.', 'call'],
  ['Kaleeswaran Arunachalam, CFO', 'Compared to last year, a large part of the growth has been price-led at this point of time.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const S = k => AS.segments.find(s => s.key === k);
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
    ['ECD revenue growth (%)', [13, 11, 11], S('ecd').growth],
    ['ECD EBIT margin (%)', [14, 14.5, 14.5], S('ecd').marginPct],
    ['Lighting EBIT margin (%)', [12.5, 13, 13], S('lit').marginPct],
    ['Butterfly EBIT margin (%)', [6, 6.5, 7], S('bfly').marginPct],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(upside), rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chE = i => Math.round((ne[i] / oe[i] - 1) * 100), at = x => n0(pe.metric * x);
const h1Eps = 2.18 + act.eps, h2Eps = ne[0] - h1Eps;
const out = {
  symbol: 'CROMPTON', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-16', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  keyFinNote: 'FY26 PAT and EPS are after ₹756 cr of exceptional items (mostly the ₹716 cr write-down of Butterfly goodwill and brands); before them FY26 EPS was ₹7.70. DPS for past years is derived from reported EPS and the Screener payout ratio; the dividend paid was ₹3.0 a share for both FY25 and FY26.',
  title: 'Double-digit growth in all three segments; lower A&P held the margin. FY27E trimmed, FY28-29E up 1-2%; BUY retained',
  verdict: `A beat: revenue +18% and EBITDA +24% YoY, 4-6% above our path; PAT to owners ₹${n0(act.pat)} cr, 8% above our path and 3% above consensus. The margin held only because A&P fell; with A&P back in H2, we cut FY27E EPS by ${Math.abs(chE(0))}% but raise FY28-29E by ${chE(1)}-${chE(2)}% on higher ECD revenue. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${PX.toFixed(2)} the stock offers ${Math.round(upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+18.2% YoY, +1.3% QoQ) against our ₹${n0(est.rev)} cr and PL Capital's ₹${n0(cons.rev)} cr. ECD +19.4% (fans up double digits for the first time in nine quarters, BLDC ~+40%, ~20,000 AP rooftop units installed so far), Lighting +14.3%, Butterfly +15.9%; exports +70%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+24%), margin ${mg(act).toFixed(1)}% (+40 bp YoY; our path ${mg(est).toFixed(1)}%). Underneath, material margin fell 180 bp to 29.8% (commodities; ~80% of cost inflation passed on) while A&P fell 17% and staff and other costs rose 12%. PAT to owners ₹${n0(act.pat)} cr, +37% on last year's ₹87 cr before the restructuring charge.`,
    'Segments: ECD EBIT margin 11.6% (+100 bp YoY), Lighting 12.9% (−260 bp, B2B orders priced before the metal rise), Butterfly 7.4% (−30 bp, more brand spend). The Q1 supply problems are over; inventory days are back to last year\'s level.',
    `What changed: ECD FY27E growth 13% → 15%; FY27E ECD margin 14.0% → 13.5% and Lighting 12.5% → 11.5% (A&P rises in H2; B2B orders). EPS ${chE(0)}% / +${chE(1)}% / +${chE(2)}% for FY27-29E; the 34x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation asked two things of Q2: would the rooftop order book convert, and would price rises hold the margin. The first is on track (more than half of the AP order installed, the rest due in Q3). The second is only half answered: EBITDA margin rose 40 bp, but material margin fell 180 bp and the gap was closed by 17% lower A&P and operating leverage. Growth is now double digit for three quarters running and in every segment, and H1 EPS (₹4.03) is up ~24% on H1FY26 before exceptional items.',
    `Revenue: we raise ECD FY27E growth to 15% (H1 +14.6%): price rises of 11-15% taken in Feb-Jun 2026 face pre-increase prices in H2, volumes are positive in every category and the rest of the rooftop order lands in Q3; solar pumps slow as Kusum 1.1 ends. FY27E revenue ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr). FY28-29E growth is unchanged at 11%: the rooftop order is a one-off in the FY27 base.`,
    `Margins: the CFO expects full-year A&P similar to last year (~₹250-260 cr against ~₹100 cr in H1), so H2 spend rises by roughly what H1 saved. We therefore keep H2 margins flat YoY: FY27E EBITDA margin ${r1(F.ebitdaMargin[0])}% (was ${r1(old.ebitda[0] / old.sales[0] * 100)}%), with ECD at 13.5% and Lighting at 11.5% as B2B orders priced before the metal rise run off. FY28-29E margins are almost unchanged (${r1(F.ebitdaMargin[1])}% / ${r1(F.ebitdaMargin[2])}%); the higher ECD revenue base lifts EPS 1-2%. Implied H2FY27 EPS is ₹${h2Eps.toFixed(2)}, +${Math.round((h2Eps / 4.45 - 1) * 100)}% on H2FY26 before exceptional items, below H1's pace.`,
    `Why still BUY: at ₹${PX.toFixed(2)} the stock trades at ${r1(PX / ne[1])}x FY28E EPS, close to its five-year low, while earnings are now growing. Most of our upside is still re-rating (34x is the house multiple, above the street's 25-32x), but even PL Capital's 25x gives ₹${at(25)} and the post-de-rating window (22.5x) ₹${at(22.5)}, both above the price.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 34x Sep-28E EPS, derived at initiation from Crompton's own one-year-forward P/E median since Apr-2021 (45.1x on EPS before exceptional items) moved by the appliance and electrical peers' −24.3% de-rating; three weeks on, only the earnings change. Sep-28E EPS rises to ₹${r1(pe.metric)} (was ₹12.2). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 19-Oct-2026 close of ₹${PX.toFixed(2)}; the stock fell ${r1((1 - PX / PX16) * 100)}% on the day from ₹${PX16.toFixed(2)} on 16-Oct. The street is lower: PL Capital kept BUY with ₹294 on 25x Sep-28E EPS. EV/EBITDA (₹${Math.round(ev.value)}) and the DCF (₹${Math.round(dcf.value)}) sit below the target but well above the price, as at initiation.`,
    scen: [['Bear', SC.bear.tp, '25x: another cool summer, input costs not passed on, rooftop slips, Lighting price erosion returns'], ['Base', V.tp, '34x Sep-28E'], ['Bull', SC.bull.tp, '45x: hot summer, BLDC and premium fans gain share, ECD margin back to 15%, Butterfly 8%']],
  },
  risks: [
    `Multiple: our 34x is above the street (PL Capital 25x); at 25x the target would be ~₹${at(25)}, still above the price.`,
    'Commodities: copper, aluminium and steel rise further and competitors do not follow price increases; only ~80% of cost inflation is covered so far.',
    'Brand and A&P spend return in H2 (CFO) and the refreshed brand needs more support: margins stay flat rather than rise.',
    'Solar: Kusum 1.1 is ending and Kusum 2.0 orders may come late; the AP rooftop order is one-off; government receivables.',
    'Weather: Q4 and Q1 are the peak quarters; a cool or early-monsoon summer would hit fans, coolers and pumps (as in FY26).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 16-Oct-2026 results (exchange filing as reported on results day), investor presentation and earnings call (16-Oct evening), results-day news, PL Capital\'s 16-Oct result note, and the 19-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CROMPTON Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n0(est.rev)} EBITDA ${n0(est.ebitda)} PBT ${n0(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev} / ${act.ebitda} / ${act.pbt} / ${act.pat}; EPS old ${oe.map(v => v.toFixed(2))} new ${ne.map(v => v.toFixed(2))}; H2 EPS ${h2Eps.toFixed(2)}`);
