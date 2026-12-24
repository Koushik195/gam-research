// Cemindia Projects (CEMPRO) Q2FY27 results update, dated 6-Nov-2026: the trading day after the 5-Nov-2026 results (investor
// presentation filed 14:50 IST). Writes data/raw/CEMPRO/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/CEMPRO.json; old estimates are the initiation's (history.json); the initiation's quarterly
// path comes from its frozen model (public/frozen/CEMPRO.json).
// Usage: node src/model.js CEMPRO && node tools/authoring/CEMPRO.update-Q2FY27.js && node src/model.js CEMPRO
// Share count: 1,26,35,379 QIP shares were allotted on 19-Oct-2026, between the initiation and this update. The engine runs on the
// post-QIP 18.44 cr shares (CEMPRO.patch.js item 5); the QIP cash is in the finance-cost and other-income drivers (assumptions.json).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CEMPRO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CEMPRO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CEMPRO.json'), 'utf8')); // initiation model (30-Sep-2026)
const DATE = '2026-11-06', RESULT = '2026-11-05';
// 6-Nov-2026 close from Screener's daily price series. Screener's stored series is weekly (30-Oct Rs1,265, then 8-Nov), so until the
// close is on file the engine's price is the 30-Oct point; the update uses the actual close either way.
const PRICE = 1323.3, PREV_CLOSE = 1287.4;
if (M.meta.asOf !== DATE) throw new Error(`CEMPRO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
if (Math.abs(sh - 18.44) > 0.01) throw new Error(`CEMPRO model shares ${sh}: expected the post-QIP 18.44 cr (CEMPRO.patch.js item 5)`);
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}`;
const SH_PRE = 17.1787584, QIP = 1400, QIP_PS = QIP / sh, peOld = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe').metric;

// Sources (all public by the 6-Nov-2026 close).
const SRC = {
  ppt: { t: 'Cemindia Projects Q2FY27 investor presentation, filed with BSE/NSE on 5-Nov-2026 (14:50 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=312d8489-862d-450c-84e5-00e186e00f1d.pdf' },
  call: { t: 'Cemindia Projects Q2FY27 earnings call, 6-Nov-2026 11:00 IST (audio filed the same day; transcript filed later with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=fe7c0953-bfd0-4a35-b58c-0b16a90591b0.pdf' },
  qip: { t: 'QIP allotment, exchange filing of 19-Oct-2026 (1,26,35,379 shares at ₹1,108; ₹1,400 cr)', url: 'https://nsearchives.nseindia.com/corporate/ITD_19102026235546_Stock_exchange.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily price series (6-Nov-2026 close)', url: 'https://www.screener.in/company/CEMPRO/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path stated in the initiation: revenue about Rs2,500 cr (assumptions._revenueWhy: "Q2 of about
// Rs2,500 cr"), EBITDA margin 10.0% (FY27E), other income ~Rs17 cr a quarter (_otherIncomeWhy), finance costs and depreciation = FY27E
// less Q1 actual spread over three quarters, tax 26.5%, EPS on the 17.18 cr shares outstanding in the quarter.
const est = { rev: 2500, oi: 17, int: (F0.interest[0] - 50) / 3, dep: (F0.dep[0] - 43) / 3 };
est.ebitda = est.rev * F0.ebitdaMargin[0] / 100; est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - 0.265); est.eps = est.pat / SH_PRE;
const act = { rev: 2749, ebitda: 267, oi: 12, int: 58, pbt: 180, pat: 131, eps: 7.6 };
const q1 = { rev: 2721, ebitda: 275, oi: 10, int: 50, pbt: 192, pat: 141, eps: 8.2 };
const yq = { rev: 2195, ebitda: 202, oi: 41, int: 53, pbt: 146, pat: 108, eps: 6.27 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance costs (₹ cr)', a: act.int, e: est.int, c: null, y: yq.int, q: q1.int, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path stated in the initiation: revenue about ₹2,500 cr, EBITDA margin 10.0%, other income ~₹17 cr, finance costs and depreciation = FY27E less Q1 spread over three quarters, tax 26.5%. EBITDA is before other income (Screener basis); the company's EBITDA, which includes it, was ₹280 cr (10.2%; Q2FY26 ₹243 cr, 11.1%). Q2 EPS is on the 17.18 cr shares before the October QIP. No pre-results consensus or broker preview with figures was found.`,
  src: [SRC.ppt, SRC.scr],
};

// Operating metrics: order book by sector and by client, Sep-2026 vs Jun-2026 (share of the book, %).
const OB = { sep: 32715, jun: 31307 };
const sector = [['Maritime structures', 7529, 7258], ['Urban infra, metros, airports', 6432, 6494], ['Industrial structures, buildings', 6160, 5314], ['Data centres', 4905, 4154], ['Water and wastewater', 3375, 3414], ['Highways, bridges, flyovers', 2577, 2617], ['Foundation, specialist engineering', 1257, 1296], ['Hydro, dams, tunnels, irrigation', 480, 760]];
if (Math.abs(sector.reduce((s, x) => s + x[1], 0) - OB.sep) > 1 || Math.abs(sector.reduce((s, x) => s + x[2], 0) - OB.jun) > 1) throw new Error('order book by sector does not sum');
const ops = {
  verticalsHead: 'Order book by sector (% of book)', geosHead: 'Order book by client (% of book)', cols: ['Sep-26', 'Jun-26'],
  verticals: sector.map(([k, s, j]) => [k, s / OB.sep * 100, j / OB.jun * 100]),
  geos: [['Private clients', 64, 63], ['PSUs', 25, 27], ['Government', 11, 10], ['of which Adani group entities', 53.5, 53], ['Overseas', 1, 2]],
  kpis: [
    ['Order book (₹ cr)', n0(OB.sep), n0(OB.jun), `Record; +${r1(pct(OB.sep, OB.jun))}% QoQ, 3.3x FY26 revenue`],
    ['Order inflow (₹ cr)', '3,487', '8,519', 'Data centre (AP) ~₹1,000 cr, Dhamra ~₹800 cr, Navy outer harbour ~₹700 cr; ₹2,481 cr more in October'],
    ['Company EBITDA incl. other income (₹ cr)', '280 (10.2%)', '285 (10.5%)', 'Guidance "10% plus" on this definition'],
    ['Revenue from Adani group (% of H1)', '35-36', '', 'Group is 53-54% of the book and >70% of recent inflows'],
    ['Net debt (₹ cr)', '773', '700', 'Before the ₹1,400 cr QIP of 19-Oct-2026'],
    ['Net worth (₹ cr)', n0(2619), n0(2492), 'Before the QIP; ROE 27%, ROCE 33% (company)'],
    ['Capex (₹ cr)', '150 (H1)', '81', 'H2 ₹150-200 cr; ₹1,000-1,500 cr more only if a large tunnel job is won'],
    ['Working capital (days)', '96', '', 'Inventory 28 days (MD)'],
    ['Ratings: ICRA / CRISIL / CARE', 'AA / AA / AA−', 'A+ / – / A+', 'Upgrades; CRISIL rated the company for the first time'],
  ],
  src: [SRC.ppt, SRC.call],
};
const CALL = 'Q2FY27 earnings call, 6-Nov-2026';
const quotes = [
  ['Jayanta Basu, Managing Director', 'As we have maintained our guidance, we will be able to do 10% plus. Margin is always challenge, you know, because sometimes certification gets delayed, sometime you cannot start the execution because of various reason.'],
  ['Jayanta Basu, Managing Director', 'There are few jobs which have not achieved the threshold limit to declare the margin. One of them is Vadhavan Port.'],
  ['Jayanta Basu, Managing Director', 'By mid of January next year, we will see large chunk of revenue will come from data centers.'],
  ['Jayanta Basu, Managing Director', 'Data center being a job which is not the specialized job, I should say that. You don\'t expect the margin more than 10%.'],
  ['Nitesh Sharma, CFO', 'For future, we say that at least for next three years\' time, we definitely look forward for keeping a CAGR of 25% on the top line.'],
].map(([who, text]) => ({ who, text, src: CALL }));

// Change in estimates: old = initiation (history.json; EPS on 17.18 cr shares), new = this build (EPS on the post-QIP 18.44 cr).
const old = init.estimates, ne = F.pat.map(p => p / sh), chg = i => r1(pct(ne[i], old.eps[i]));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: old.eps, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', F0.salesGrowth, F.salesGrowth],
    ['Other income (₹ cr)', F0.otherIncome, F.otherIncome],
    ['Finance costs (₹ cr)', F0.interest, F.interest],
    ['Shares (cr)', F0.years.map(() => F0.shares), F.years.map(() => sh)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(pct(V.tp, PRICE)), rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const patChg = i => Math.round(pct(F.pat[i], old.pat[i])), sepNow = PRICE / pe.metric, ctrl = Math.round(19 * pe.metric / 5) * 5;
const out = {
  symbol: 'CEMPRO', quarter: 'Q2FY27', date: DATE, resultDate: RESULT, price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Revenue beats, margin slips to 9.7%; QIP cash offsets the new shares. Target ₹${n0(V.tp)}, SELL retained`,
  verdict: `A beat on revenue (${Math.round(pct(act.rev, est.rev))}% above our path) and PAT (+${Math.round(pct(act.pat, est.pat))}%), a ${Math.round((mg(est) - mg(act)) * 100)} bp miss on margin. Profit estimates rise ${Math.min(...[0, 1, 2].map(patChg))}-${Math.max(...[0, 1, 2].map(patChg))}% on the QIP cash, but 7.4% more shares leave EPS ${[0, 1, 2].map(i => sg(chg(i))).join('% / ')}% for FY27-29E; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(PRICE)} (${r1(sepNow)}x Sep-28E EPS) the stock is ${Math.abs(Math.round(up))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${Math.round(pct(act.rev, yq.rev))}% YoY, +${Math.round(pct(act.rev, q1.rev))}% QoQ), ${Math.round(pct(act.rev, est.rev))}% above our ~₹2,500 cr: a monsoon quarter with less road work in the mix. EBITDA before other income ₹${act.ebitda} cr, margin ${r1(mg(act))}% (Q1 ${mg(q1).toFixed(1)}%, our ${mg(est).toFixed(1)}%); the company's EBITDA incl. other income was ₹280 cr (10.2%). PAT ₹${act.pat} cr (+${Math.round(pct(act.pat, yq.pat))}% YoY) beat our ₹${Math.round(est.pat)} cr on scale. No consensus was published.`,
    'Order book a record ₹32,715 cr (+4.5% QoQ, 3.3x FY26 revenue) after ₹3,487 cr of Q2 orders (a group data centre, Dhamra port, a Navy outer harbour) and ₹2,481 cr more in October; ₹12,005 cr in H1 against a ₹25,000 cr FY27 target. The group is 53-54% of the book. Data-centre fit-out revenue starts in mid-January.',
    `QIP: ₹1,400 cr raised at ₹1,108 on 19-Oct-2026, 1.26 cr new shares (+7.4%). It turns Sep-2026 net debt of ₹773 cr into net cash of about ₹630 cr; we put every estimate on 18.44 cr shares and take the cash through lower finance costs and higher other income.`,
    `What changed: FY27E revenue +2% (the Q2 beat kept, H2 unchanged), EBITDA margins −20 bp a year (data centres at ≤10%, new jobs below the margin threshold), finance costs down and other income up on the QIP cash. The 10.5x Sep-28E P/E is unchanged; Sep-28E EPS moves ${sg(pct(pe.metric, peOld))}% (₹${r1(peOld)} to ₹${r1(pe.metric)}), so the target moves only ₹${V.tp - prev.tp}.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was that the growth is real but FY26 is a flattering base, and that the price already pays for management's guidance and more. Q2 fits it: revenue growth sped up to 25% (Q1: 6%), helped by less monsoon-bound road work, but the margin before other income fell to ${r1(mg(act))}% (H1 9.9%) and the beat came from volume. H1 revenue is ₹5,470 cr (+15%); the 20-25% guidance management repeated on the call needs +25% to +34% in H2. We keep H2 at about ₹6,750 cr (+28%), giving FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%), and keep +25% / +20% for FY28-29E on the higher base.`,
    `Margins: management's "10% plus" includes other income (H1 10.3% on that definition, 9.9% on ours). New jobs (Vadhvan, Morsagar, Munger, the Delhi and Pune metros) have not yet reached the stage at which margin is booked, and data centres, 15% of the book and mostly electromechanical work, will not earn more than 10% (MD). We cut EBITDA margins to ${F.ebitdaMargin.map(v => v.toFixed(1)).join('% / ')}% for FY27-29E (was 10.0% / 10.2% / 10.3%).`,
    `The QIP changes the balance sheet more than the earnings. Finance costs fall to ₹${F.interest[0]} / ${F.interest[1]} / ${F.interest[2]} cr (was ₹220 / 235 / 235 cr) as the cash replaces debt, and the surplus earns 6.5%; PAT rises ${patChg(0)}% / ${patChg(1)}% / ${patChg(2)}%, but the 1.26 cr new shares take most of it back. Management raised the money for tunnel-boring machines (₹1,000-1,500 cr from FY28) if a large tunnel job is won; we model neither the job nor the spend, and management expects ROE to dip for about two years if it comes.`,
    `Why still SELL: at ₹${n0(PRICE)} the stock trades at ${r1(PRICE / ne[1])}x FY28E and ${r1(sepNow)}x Sep-28E EPS. The QIP itself was priced at ${r1(1108 / ne[1])}x FY28E. Our 10.5x is what the stock earned over five years, adjusted for the sector; the since-control window (19x) gives about ₹${n0(ctrl)}, still ${Math.round(-pct(ctrl, PRICE))}% below the price. Earnings are broadly where we had them; the gap is the multiple.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)} (post-QIP shares)`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus QIP cash ₹${Math.round(QIP_PS)}/share`, Math.round(ev.value + QIP_PS)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%, plus QIP cash`, Math.round(dcf.value + QIP_PS)],
    ],
    text: `We keep the method and the multiple (10.5x P/E on Sep-28E EPS: the stock's 12.45x median one-year-forward P/E since Apr-2021, less 13.7% for how construction peers trade against their own history) and roll nothing forward: five weeks on, only the earnings and the share count change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 6-Nov-2026 close of ₹${PRICE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}. The stock rose ${r1(pct(PRICE, PREV_CLOSE))}% on 6-Nov from ₹${PREV_CLOSE.toLocaleString('en-IN', { minimumFractionDigits: 2 })} and is ${Math.round(pct(PRICE, prev.price))}% above the initiation-day close. The engine holds the QIP cash outside its balance sheet, so the EV/EBITDA and DCF values add it (₹1,400 cr ÷ ${r1(sh)} cr shares).`,
    scen: [['Bear', SC.bear.tp, '9.5x (own 25th percentile): mobilisation slips, group orders slow, margin back to ~9%'], ['Base', V.tp, '10.5x Sep-28E'], ['Bull', SC.bull.tp, '19x (since-control window): orders start on time, revenue +25-30% a year, margin ~10.5%']],
  },
  risks: [
    'Upside risk to our SELL: group work (data centres, pumped storage, ports; ~₹50,000 cr addressable a year, MD) and a large tunnel job keep growth above 25% for longer, and the market keeps paying 20x+ for it.',
    'Margin: data centres (≤10%) and road and water work dilute the mix; new jobs take longer to reach the margin threshold; labour and commodity costs on the ~10% of the book without escalation clauses.',
    'Related-party concentration: 53-54% of the book and over 70% of recent orders come from Adani group entities; pricing, scope and payment terms depend on the group.',
    'Capital: a large-diameter tunnel order brings ₹1,000-1,500 cr of machines and lower ROE for about two years; a further equity raise under the ₹5,000 cr enabling approval would dilute again.',
    'Execution: Vadhvan restarted after a year and a half; new metro and port jobs are mobilising; working capital is 96 days.',
  ],
  estimates,
  keyFinNote: 'FY26 EPS, DPS and EPS growth are pro forma on the 18.44 cr shares after the Oct-2026 QIP (as reported on 17.18 cr shares: EPS ₹34.79, +60%; DPS ₹3); EBITDA before other income.',
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and investor presentation, the 6-Nov-2026 earnings call (held at 11:00 IST), the 19-Oct-2026 QIP allotment filing, and the 6-Nov closing price (Screener.in daily series). No consensus figure and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
const data = JSON.stringify(out, null, 1), file = path.join(RD, 'updates', 'Q2FY27.json');
for (let i = 0; ; i++) { try { fs.writeFileSync(file, data); break; } catch (e) { if (i > 19) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500); } } // Windows file locks
console.log(`CEMPRO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${PRICE} on ${DATE}, upside ${up}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS new ${ne.map(r1).join('/')} old ${old.eps.join('/')}`);
