// Emami Q2FY27 (Jul-Sep 2026; FY = April-March, AR FY26) results update, dated 6-Nov-2026: the board met and the results,
// press release and investor deck were filed on Thursday 5-Nov-2026, with the earnings call the same afternoon; the note is
// dated the next trading day. Writes data/raw/EMAMILTD/research/updates/Q2FY27.json, read by public/update.html. New
// estimates, target and scenarios come from data/models/EMAMILTD.json; old estimates are the initiation's (history.json).
// Written by Team A on 23-Dec-2026. Usage: node src/model.js EMAMILTD && node tools/authoring/EMAMILTD.update-Q2FY27.js && node src/model.js EMAMILTD
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EMAMILTD', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EMAMILTD.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const F0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'EMAMILTD.json'), 'utf8')).forecast.F; // initiation build
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`EMAMILTD model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
// Shares: 43.65 cr at Mar-26 less the 73 lakh bought back (open market, approved 17-Sep-2026, completed in October 2026) =
// 42.92 cr (deck: "revised share capital ₹42.92 cr", ₹1 face value). The engine divides by the FY26 count (sh), so per-share
// values here are restated on 42.92 cr (R); assumptions.json restates the P/E multiple the same way (pe._q2Why).
const SH_POST = 42.92, R = sh / SH_POST;
// Close on 6-Nov-2026 (Screener.in daily series, NSE): ₹387.20 (5-Nov ₹388.05, 4-Nov ₹381.35). The engine has no close on
// file for 6-Nov (its weekly series gives ₹359.75 of 30-Oct), so the note uses the actual close.
const PRICE = 387.2, UP = (V.tp / PRICE - 1) * 100;
if (Math.abs(M.price.last - PRICE) > 0.01) console.warn(`NOTE: engine price ${M.price.last} (${M.price.lastDate}) is not the 6-Nov close ${PRICE}; add CLOSE EMAMILTD ${DATE} ${PRICE} before publishing`);

// Sources (all public by the 6-Nov-2026 close).
const SRC = {
  ppt: { t: 'Emami press release and Q2 & H1FY27 performance update (investor deck), filed with BSE/NSE on 5-Nov-2026 (consolidated P&L, categories, balance sheet, capital allocation)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3e334f7a-174b-4c8e-a0e5-83ebfd584840.pdf' },
  call: { t: 'Emami Q2FY27 earnings call, 5-Nov-2026, afternoon (hosted by IIFL Capital; transcript filed with BSE/NSE later)' },
  hsie: { t: 'HDFC Securities (HSIE) Q2FY27 results review, 6-Nov-2026, 07:51 IST (BUY, Sep-27 TP ₹500 on 24x; its Q2 estimates and Bloomberg consensus)', url: 'https://www.hdfcsec.com/hsl.docs//Emami - Q2FY27 - HSIE-202611060751590701283.pdf' },
  bb: { t: 'Business Today, 17-Sep-2026: board approves an open-market buyback of up to ₹282 cr at up to ₹475 a share', url: 'https://www.businesstoday.in/markets/stocks/story/emami-shares-rise-5-after-board-approves-rs-282-crore-buyback-556085-2026-09-17' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA less the share of associates; owners\' profit) and daily closing prices', url: 'https://www.screener.in/company/EMAMILTD/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the path stated at initiation (assumptions as of 30-Sep-2026). Strategic investments
// ~₹180 cr ("~₹170-190 cr a quarter after" Q1's ₹160 cr). Core domestic + international: FY27E (core +7%, international +3%)
// less Q1, spread over Q2-Q4 on FY26's shape (strategic sales taken out of the FY26 quarters with the deck's reported growth:
// Q2FY26 ₹239 cr / 3.9 = ₹61 cr, H1FY26 ₹398 cr / 3.8 = ₹105 cr). EBITDA: FY27E less Q1 over Q2-Q4, scaled to Q2's FY26
// margin relative to Q2-Q4FY26 (Screener basis). Below EBITDA: FY27E D&A, other income and interest less Q1, over three
// quarters; tax plus minorities 26.7%.
const L0 = A0.businessLines, s2y = 239 / 3.9, s1y = 398 / 3.8 - s2y;
const ci27 = L0.base.coreDom * (1 + L0.growth.coreDom[0] / 100) + L0.base.intl * (1 + L0.growth.intl[0] / 100);
const g = (ci27 - (1039.2 - 159)) / (L0.base.coreDom + L0.base.intl - (904.1 - s1y));
const e = { strat: 180, ci: (798.5 - s2y) * g };
e.rev = e.ci + e.strat;
e.mg = (init.estimates.ebitda[0] - 224.6) / (init.estimates.sales[0] - 1039.2) * ((177 / 799) / ((177 + 384 + 186) / (799 + 1152 + 925)));
e.ebitda = e.rev * e.mg;
e.pat = (e.ebitda - (F0.dep[0] - 42.7) / 3 + (F0.otherIncome[0] - 18.5) / 3 - (A0.interest[0] - 5.6) / 3) * (1 - A0.taxRate[0] / 100); e.eps = e.pat / sh;
// Actuals (deck; EBITDA on Screener's basis = company EBITDA ₹222.3 cr less the ₹0.3 cr share of associates' loss).
const act = { rev: 1087.7, strat: 239, ci: 1087.7 - 239, gm: 65.8, ebitda: 222.0, pat: 144.4, eps: 3.30 };
const q1 = { rev: 1039.2, strat: 159, ci: 1039.2 - 159, gm: (1039.2 - 355.2) / 1039.2 * 100, ebitda: 224.6, pat: 137.3, eps: 3.15 };
const yq = { rev: 798.5, strat: s2y, ci: 798.5 - s2y, gm: (798.5 - 231.4) / 798.5 * 100, ebitda: 176.7, pat: 148.3, eps: 3.40 };
const hs = { rev: 958.1, gm: (958.1 - 313.8) / 958.1 * 100, ebitda: 191.3, pat: 124.4, eps: 124.4 / 43.7 }; // HSIE Exhibit 1 (437 mn shares)
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'HSIE est.', 'Var. vs HSIE', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: e.rev, c: hs.rev, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: '  Strategic investments (₹ cr)', a: act.strat, e: e.strat, c: null, y: yq.strat, q: q1.strat, f: 'n0' },
    { k: '  Core brands + international (₹ cr)', a: act.ci, e: e.ci, c: null, y: yq.ci, q: q1.ci, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: hs.gm, y: yq.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: e.ebitda, c: hs.ebitda, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(e), c: mg(hs), y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: e.pat, c: hs.pat, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: e.eps, c: hs.eps, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path stated at initiation: strategic investments ~₹180 cr; core brands and international at FY27E (core +7%, international +3%) less Q1 over Q2-Q4 on FY26's shape (+${pc(g, 1)}% YoY); EBITDA margin ${r1(mg(e))}%; tax and minorities 26.7%. EBITDA on Screener's basis (company EBITDA ₹222.3 cr less ₹0.3 cr of associates' losses; HSIE's is the company figure). PAT and EPS to owners (PAT before minorities ₹145.5 cr). Q2FY26 strategic sales = ₹239 cr ÷ 3.9 (deck). HSIE est. = HDFC Securities' pre-results estimates as shown in its 6-Nov review; no poll was found.`,
  src: [SRC.ppt, SRC.scr, SRC.hsie],
};

// Q1 category sales = H1 less Q2 (deck): hair and scalp ₹271 cr, skin ₹246 cr, healthcare ₹232 cr, strategic ₹159 cr,
// international ₹122 cr; Q1 costs likewise (A&P ₹203.4 cr, staff ₹135.8 cr, admin ₹118.7 cr, materials ₹355.2 cr).
const ops = {
  verticalsHead: 'Sales by category (Q2FY27)', geosHead: 'Growth and costs (Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Hair and scalp care (₹194 cr)', pc(194, 271), 30],
    ['Skin care (₹191 cr; talc 2x+)', pc(191, 246), 31],
    ['Health care (₹284 cr)', pc(284, 232), 11],
    ['Old categories (₹669 cr)', pc(669, 749), 21],
    ['Strategic investments (₹239 cr; like-for-like +73%)', pc(239, 159), 290],
    ['International (₹171 cr; +6% ex Nepal and Iraq)', pc(171, 122), -2],
  ],
  geos: [
    ['Domestic (volume +43%)', null, 49],
    ['Domestic, like-for-like (volume +26%)', null, 32],
    ['Consolidated, like-for-like', null, 24],
    ['Gross profit (₹716 cr)', pc(716, 684), 26],
    ['A&P (₹216 cr)', pc(215.7, 203.4), 37.9],
    ['Staff cost (₹140 cr)', pc(140.1, 135.8), 15.6],
    ['Admin and other expenses (₹138 cr)', pc(137.8, 118.7), 24.1],
  ],
  kpis: [
    ['Gross margin (%)', '65.8', r1(q1.gm).toFixed(1), '−520 bp YoY: ~400 bp input costs, the rest mix (management); prices +5.5% for the year'],
    ['A&P (% of revenue)', '19.8', '19.6', 'Guided at 18-19% "max" for FY27 (H1 19.7%)'],
    ['EBITDA margin, company basis (%)', '20.4', '21.8', '−200 bp YoY: COGS −520 bp; staff +230 bp and admin +120 bp of operating leverage'],
    ['Strategic investments (% of domestic)', '26', '~18', 'Axiom and Brillare 2x+, IncNut +50%+, The Man Company +30%+; FY27 guide ₹800-850 cr'],
    ['Organised channels (% of domestic)', '37', '', 'Quick commerce ~15% of digital sales'],
    ['Tax + minorities (% of PBT)', '25.4', '29.5', 'MAT credit used ₹11.8 cr; deck: effective rate normalising to ~25%'],
    ['Share buyback (₹ cr)', '281', '', '73 lakh shares (1.67%) in the open market at ~₹385; completed in October; 42.92 cr shares left'],
    ['Interim dividend (₹/share)', '5.0', '', '₹214.6 cr; first interim for FY26 was ₹4'],
    ['Borrowings, Sep-26 (₹ cr)', '175', '122', 'Mar-26 in the second column; intangibles ₹263 cr (₹68 cr) after Axiom and IncNut purchase accounting'],
  ],
  src: [SRC.ppt, SRC.call, SRC.hsie],
};

const quotes = [
  ['Mohan Goenka, Vice Chairman and Whole-Time Director', 'We are seeing the momentum continuing, and we expect this business to grow anywhere between 18%-20% for the second half.', 'call'],
  ['Mohan Goenka, Vice Chairman and Whole-Time Director', 'Almost out of 520 basis points, 400 basis point was purely RM cost, and balance was the mix.', 'call'],
  ['Mohan Goenka, Vice Chairman and Whole-Time Director', 'I think you should take in the range of 18%-19% max on A&P spends. For the whole year.', 'call'],
  ['Dhruv Aggarwal, Chief Growth Officer, and Mohan Goenka', 'We will do INR 800 plus crores this year, for sure. ... Should keep it at INR 800 crores - INR 850 crores.', 'call'],
  ['Mohan Goenka, Vice Chairman and Whole-Time Director', 'Particularly in south and west, where we have seen significantly less rainfall and drought-like situations, there the rural markets have not performed so well.', 'call'],
  ['Vivek Dhir, CEO International Business', 'I think worst is behind us in international.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; other income from the initiation build), new = this build. EPS:
// old on the FY26 share count, new on 42.92 cr shares after the buyback.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / SH_POST), epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const strat = (L, n) => [0, 1, 2].reduce((a, i) => [...a, (i ? a[i - 1] : L.base.strategic) * (1 + L.growth.strategic[i] / 100)], []).slice(0, n);
const sg = v => (v < 0 ? '−' : v > 0 ? '+' : '') + Math.abs(v);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: '  of which strategic investments (₹ cr)', old: strat(L0, 3), neu: strat(AS.businessLines, 3), f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', old: F0.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹; new on 42.92 cr shares)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Core domestic growth (%)', L0.growth.coreDom, AS.businessLines.growth.coreDom],
    ['International growth (%)', L0.growth.intl, AS.businessLines.growth.intl],
    ['Core brands EBITDA margin (%)', L0.margin.core, AS.businessLines.margin.core],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const eps28 = (F.pat[1] + F.pat[2]) / 2 / SH_POST, rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL', tpChg = r1((V.tp / prev.tp - 1) * 100);
const patChg = i => r1((F.pat[i] / old.pat[i] - 1) * 100), mgChg = i => Math.round((F.ebitda[i] / F.sales[i] - old.ebitda[i] / old.sales[i]) * 1e4);
const out = {
  symbol: 'EMAMILTD', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A low base and the start-ups lift revenue 36%; mix and input costs hold the margin at 20%. The buyback offsets lost treasury income: TP ₹${n0(V.tp)}, HOLD retained`,
  verdict: `Revenue ${pc(act.rev, e.rev)}% and PAT ${pc(act.pat, e.pat)}% above our path (and HSIE's), with the EBITDA margin in line at 20.4%. We raise FY27E revenue ${pc(F.sales[0], old.sales[0])}% but lower margins ${Math.abs(mgChg(0))} bp on mix; higher D&A and interest and the buyback's lost treasury income take FY28-29E PAT down ${Math.abs(patChg(1))}% / ${Math.abs(patChg(2))}%, while fewer shares hold EPS per share within ±2%. Target ₹${n0(V.tp)} ${tpChg ? `(${sg(tpChg)}%)` : 'unchanged'}; at ₹${PRICE.toFixed(2)} the upside is ${r1(UP)}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, yq.rev)}% YoY; +24% like-for-like), ${pc(act.rev, e.rev)}% above our path and ${pc(act.rev, hs.rev)}% above HSIE. Domestic +49% (volume +43%): the old categories +21% on a GST-hit base (hair and scalp +30%, skin +31% with talc more than doubling, healthcare +11%) and strategic investments ₹239 cr (3.9x reported, +73% like-for-like, 26% of domestic). International −2% (Nepal floods, no sales to Iraq; +6% without them).`,
    `Gross margin 65.8% (−520 bp YoY: ~400 bp input costs, the rest mix), but operating leverage on staff and admin held the EBITDA margin at ${r1(mg(act))}% (−${Math.round((mg(yq) - mg(act)) * 100)} bp YoY; our path ${r1(mg(e))}%, HSIE ${mg(hs).toFixed(1)}%). EBITDA ₹${n0(act.ebitda)} cr (+${pc(act.ebitda, yq.ebitda)}%). PAT to owners ₹${r1(act.pat)} cr (${pc(act.pat, yq.pat)}% YoY, as tax went from ~1% to ~25% of profit), ${pc(act.pat, e.pat)}% above our path.`,
    'Guidance: H2 revenue +18-20%; strategic investments ₹800-850 cr in FY27 (was ₹750-800 cr); A&P 18-19% of sales; prices +5.5% for the year; international positive since August ("worst is behind us") but rural weak in the south and west. ₹281 cr spent on the buyback (73 lakh shares, completed in October) and a ₹5 interim dividend declared.',
    `What changed: FY27E revenue +${pc(F.sales[0], old.sales[0])}% (core +8%, strategic ₹825 cr, international +2%); EBITDA margin −${Math.abs(mgChg(0))} / −${Math.abs(mgChg(1))} / −${Math.abs(mgChg(2))} bp on mix (business-line margins unchanged); more D&A and interest, less treasury income. PAT ${[0, 1, 2].map(i => sg(patChg(i))).join('% / ')}%; EPS per share ${[0, 1, 2].map(i => sg(epsChg(i))).join('% / ')}%. The 22.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was that Emami's old brands grow slowly (core domestic ~4-5% a year over FY21-26), that the start-ups bring growth but no margin, and that EPS stalls in FY27 as tax normalises. Q2 does not overturn it. The old categories grew 21%, but domestic revenue had fallen 15% a year earlier (GST de-stocking), so their two-year growth is in low single digits. H2 laps a hard base (Q3FY26 domestic +11%) with weak rural demand in the south and west: we model the core at ~+5% in H2 and +8% for FY27E (was +7%). The start-ups are ahead of plan (₹398 cr in H1; we now model ₹825 cr for FY27E, was ₹700 cr) and about break-even.`,
    `Margins: input costs took ~400 bp off gross margin and management expects relief only next year, as current stock was bought at these prices. H1 core-brand margin (~26%, with the start-ups at about break-even) is where we expected, so we keep the business-line margins (core 28.1% / 28.6% / 28.9%, start-ups 0% / 3% / 6%). The bigger, margin-less start-up book lowers the blend to ${F.ebitdaMargin.map(v => r1(v)).join('% / ')}% (was ${old.ebitda.map((v, i) => r1(v / old.sales[i] * 100)).join('% / ')}%); FY27E implies an H2 margin of ~24.7%, −270 bp YoY against −200 bp in H1. EBITDA is ${pc(F.ebitda[0], old.ebitda[0])}% / ${pc(F.ebitda[1], old.ebitda[1])}% / ${pc(F.ebitda[2], old.ebitda[2])}% higher.`,
    `Below EBITDA, and a miss of ours: the board approved an open-market buyback of up to ₹282 cr on 17-Sep-2026, which our 30-Sep initiation did not model. It is done: ₹281 cr for 73 lakh shares (1.67%) at ~₹385, close to our initiation price. We take the cash out of treasury (~₹21 cr a year of income at 7.5%) and the shares out of the count (42.92 cr). D&A is higher (₹${F.dep.map(n0).join(' / ')} cr: Axiom and IncNut brands, intangibles ₹263 cr from ₹68 cr) and so is finance cost (₹${F.interest.join(' / ')} cr). FY27E PAT is unchanged at ₹${n0(F.pat[0])} cr because H1 other income held up (₹41.5 cr); FY28-29E PAT falls ${Math.abs(patChg(1))}% / ${Math.abs(patChg(2))}%, and per share the buyback offsets most of it: EPS ₹${ne.map(v => v.toFixed(1)).join(' / ₹')} (was ₹${oe.map(v => v.toFixed(1)).join(' / ₹')}).`,
    `Why still HOLD: at ₹${PRICE.toFixed(2)} the stock trades at ${r1(PRICE / ne[1])}x our FY28E EPS and ${r1(PRICE / eps28)}x Sep-28E, against our 22.5x. HSIE (BUY, ₹500) uses 24x on EPS with brand amortisation added back and higher FY27E revenue (₹4,616 cr). What would move us: core growth staying near double digits once the GST base is gone, or the start-ups showing a margin at ₹1,000 cr of sales.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `22.5x Sep-28E EPS ₹${r1(eps28)} (42.92 cr shares)`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA + net treasury`, Math.round(ev.value * R)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value * R)],
    ],
    text: `Method and multiple unchanged: 22.5x Sep-28E EPS (Emami's 31.1x median one-year-forward P/E since Apr-2021 times the FMCG sector factor of −28%, set at initiation and not re-derived), now on EPS per post-buyback share; the cross-checks are per post-buyback share too. Five weeks on, only the earnings and the share count change, by offsetting amounts: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(UP)}% above the 6-Nov-2026 close of ₹${PRICE.toFixed(2)}. The stock rose 1.8% on results day (₹388.05 on 5-Nov from ₹381.35) and was flat on 6-Nov.`,
    scen: [['Bear', SC.bear.tp, '18x: a weak winter and costly inputs; price rises cost volume; start-ups keep losing money; Gulf disrupted'], ['Base', V.tp, '22.5x Sep-28E'], ['Bull', SC.bull.tp, '26x: core stays near double digits, start-ups reach ₹1,000 cr+ and a margin early, input costs ease in FY28']],
  },
  risks: [
    'Upside risk to our HOLD: the core keeps growing near double digits through the winter (BoroPlus, Navratna, Kesh King, 7 Oils in One) and the start-ups beat ₹850 cr with a positive margin.',
    'Input costs: crude-linked and other materials stay high into FY28; the 5.5% price increases cost volume in weak rural markets.',
    'Start-ups: growth slows from 70%+ as the base grows (management: "probably not" again); more spend or more acquisitions use treasury.',
    'International: Gulf routes and the blocked OTC exports (~2% of international), Nepal, currencies.',
    'Promoter pledge (8.3% of the equity at Sep-26 per HSIE; 8.9% at Jun-26) and a seasonal portfolio exposed to a weak summer or winter.',
  ],
  estimates,
  keyFinNote: `Net profit attributable to owners. Estimate EPS in this table is on the FY26 share count (${sh.toFixed(2)} cr); on the 42.92 cr shares left after the October 2026 buyback it is ${r1((R - 1) * 100)}% higher (FY27E ₹${ne[0].toFixed(1)}, FY28E ₹${ne[1].toFixed(1)}). FY25-26 DPS is the engine's (Screener payout ratio x EPS); Emami declared ₹10 a share in both years.`,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results, press release and investor deck, the 5-Nov earnings call (quotes from the call as held; the transcript was filed later), HDFC Securities\' 6-Nov review, the 17-Sep-2026 buyback approval, and the 6-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`EMAMILTD Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(e.rev)} EBITDA ${Math.round(e.ebitda)} (${r1(mg(e))}%) PAT ${r1(e.pat)} EPS ${e.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; PAT chg ${[0, 1, 2].map(patChg)}; EPS new ${ne.map(r1)} old ${oe.map(r1)} chg ${[0, 1, 2].map(epsChg)}; bull ${out.bull} bear ${out.bear}`);
