// Godrej Industries (GIL) Q2FY27 results update, dated 16-Nov-2026 (the trading day after the 13-Nov-2026 board meeting;
// results filed 16:08 IST, after the close). Writes data/raw/GODREJIND/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/GODREJIND.json; old estimates from history.json (initiation).
// Usage: node src/model.js GODREJIND && node tools/authoring/GODREJIND.update-Q2FY27.js && node src/model.js GODREJIND
// Do NOT run tools/authoring/GODREJIND.js after this: it would rewrite the 30-Sep-2026 initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GODREJIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GODREJIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`GODREJIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources, all public by the 16-Nov-2026 close. GIL holds no earnings call; commentary is from the performance
// update (deck) and the Temasek release. The deck is mostly images: its chemicals outlook is taken as summarised by Multibagg.
const SRC = {
  res: { t: 'GIL unaudited results, Q2/H1FY27, consolidated incl. segment information and notes (BSE, 13-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/a2b74599-6ab6-4e43-828b-fcfbe7f3f2ad.pdf' },
  deck: { t: 'GIL performance update (investor presentation), Q2/H1FY27 (BSE, 13-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ff20b19e-bc98-41ff-aef1-30dc1ecf7096.pdf' },
  tem: { t: 'GIL announcement: primary infusion of capital in Godrej Capital by Temasek (BSE, 12-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ec4d713d-06ad-4d92-9f5f-0faab37c2c99.pdf' },
  mb1: { t: 'Multibagg, "Godrej Chemicals says Q2 tailwinds will fade later in FY27" (deck summary, 13-Nov-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/godrej-chemicals-q2-tailwinds-ppt-cmwew6fna003c2cqxctt1vtyb' },
  mb2: { t: 'Multibagg, "Godrej Industries Q2 income rises 33%, finance drives PBIT" (13-Nov-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/godrej-industries-q2-profit-mix-ppt-cmwew6kbv003e2cqxt8dnad59' },
  scr: { t: 'Screener.in: GODREJIND, GODREJAGRO, GODREJPROP consolidated quarterly results; daily closes (GODREJIND, GODREJCP, GODREJPROP, GODREJAGRO)', url: 'https://www.screener.in/company/GODREJIND/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path applied to Q2FY26 by block: chemicals at the growth FY27E implied for
// Q2-Q4 (FY27E Rs4,752 cr less Q1 Rs1,161 cr = Rs3,591 cr vs Rs3,253 cr in Q2-Q4FY26: +10.4%), GAVL +9%, GPL +25%,
// residual (mostly Godrej Capital) +40%; EBITDA at the FY27E block margins (11.5%, 8.3%, -6%, 52%); other income,
// interest and depreciation at a quarter of FY27E (Rs1,000 / 788 / 140 cr); tax + minorities 61% of PBT.
const blk = { chem: 1059 * 1.104, gavl: 2567 * 1.09, gpl: 740 * 1.25, fin: 666 * 1.40 };
const est = { rev: blk.chem + blk.gavl + blk.gpl + blk.fin, chem: blk.chem };
est.ebitda = blk.chem * 0.115 + blk.gavl * 0.083 + blk.gpl * -0.06 + blk.fin * 0.52;
est.oi = 1000; est.pbt = est.ebitda + est.oi - 787.5 - 140; est.pat = est.pbt * 0.39; est.eps = est.pat / sh;
est.chemPbit = blk.chem * 0.115 - 13.5;
// Actuals (results filing; other income includes the share of associates, as Screener shows it).
const act = { rev: 7302.98, ebitda: 428.5, oi: 1083.83 + 140.02, pbt: 695.7, pat: 559.58, eps: 16.61, chem: 1334.81, chemPbit: 113.53, gavl: 2995, gpl: 1935 };
const q1 = { rev: 5448.09, ebitda: 575, oi: 1036, pbt: 732.2, pat: 284.36, eps: 8.44, chem: 1160.63, chemPbit: 159.22, gavl: 2855, gpl: 506 };
const yq = { rev: 5032.14, ebitda: 134, oi: 1294, pbt: 723.19, pat: 242.47, eps: 7.2, chem: 1058.97, chemPbit: 96.79, gavl: 2567, gpl: 740 };
const gain = 374.77, patX = act.pat - gain;
const mg = (a, b) => a / b * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Chemicals revenue (₹ cr)', a: act.chem, e: est.chem, c: null, y: yq.chem, q: q1.chem, f: 'n0' },
    { k: 'Chemicals PBIT margin (%)', a: mg(act.chemPbit, act.chem), e: mg(est.chemPbit, est.chem), c: null, y: mg(yq.chemPbit, yq.chem), q: mg(q1.chemPbit, q1.chem), f: 'pct', bp: true },
    { k: 'GAVL revenue (₹ cr)', a: act.gavl, e: blk.gavl, c: null, y: yq.gavl, q: q1.gavl, f: 'n0' },
    { k: 'GPL revenue (₹ cr)', a: act.gpl, e: blk.gpl, c: null, y: yq.gpl, q: q1.gpl, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0', note: 'GPL EBITDA −₹469 cr' },
    { k: 'Other income incl. associates (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n0', note: 'Includes ₹375 cr GCPL stake-sale gain' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to GIL shareholders (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT excl. GCPL stake-sale gain (₹ cr)', a: patX, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0', note: 'Gain taken at its pre-tax ₹375 cr (little tax booked in Q2)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation\'s FY27E path by block applied to Q2FY26 (chemicals +10.4%, GAVL +9%, GPL +25%, Godrej Capital and others +40%; FY27E block margins; a quarter of FY27E other income, interest and depreciation; tax + minorities 61%). GPL\'s quarterly EBITDA is lumpy, so the GAM EBITDA line is indicative. No published consensus found for GIL (one recurring broker).',
  src: [SRC.res, SRC.scr],
};

// Operating metrics. The page labels these tables "Industry vertical" / "Geography" with "QoQ CC / YoY CC" headers (TCS
// layout): here they are GIL's segment revenue and segment PBIT growth in rupees (consolidated segment information).
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Rev: Chemicals (₹1,335 cr)', g(1334.81, 1160.63), g(1334.81, 1058.97)],
    ['Rev: Animal Nutrition (₹1,387 cr)', g(1386.83, 1302.09), g(1386.83, 1217.06)],
    ['Rev: Veg Oils (₹913 cr)', g(912.58, 769.66), g(912.58, 776.40)],
    ['Rev: Dairy (₹415 cr)', g(415.38, 464.63), g(415.38, 393.19)],
    ['Rev: Crop Care (₹272 cr)', g(272.11, 349.02), g(272.11, 212.77)],
    ['Rev: Estate & Property (₹2,562 cr)', g(2562.37, 1334.86), g(2562.37, 1949.69)],
    ['Rev: Finance & Investments (₹1,779 cr)', g(1779.27, 965.63), g(1779.27, 839.88)],
  ],
  geos: [
    ['PBIT: Chemicals (₹114 cr)', g(113.53, 159.22), g(113.53, 96.79)],
    ['PBIT: Animal Nutrition (₹94 cr)', g(93.54, 84.69), null],
    ['PBIT: Veg Oils (₹165 cr)', g(164.76, 88.96), null],
    ['PBIT: Estate & Property (₹122 cr)', g(122.47, 501.82), null],
    ['PBIT: Finance & Inv. (₹485 cr, incl. ₹375 cr gain)', g(484.81, 100.41), null],
    ['PBIT: Dairy (−₹4 cr) / Crop Care (−₹6 cr)', null, null],
  ],
  kpis: [
    ['Chemicals volume growth YoY (%)', '13', '9', 'H1 +11%; exports +10% YoY, 27% of segment revenue'],
    ['Chemicals PBIT margin (%)', '8.5', '13.7', 'Q2FY26 9.1%; H1 10.9% (PBIT +49%)'],
    ['GAVL EBITDA margin (%)', '6.7', '8.4', 'Q2FY26 8.3%; crop protection and dairy loss-making'],
    ['GPL revenue / EBITDA (₹ cr)', '1,935 / (469)', '506 / (294)', 'Deliveries-led revenue; profit mostly in other income (₹640 cr)'],
    ['Godrej Capital AUM (₹ cr)', '35,000', '27,867 (Mar-26)', 'At 31-Oct-2026; target ₹1 lakh cr by 2031'],
    ['GCPL stake (%)', '23.23', '23.73', 'Sold 0.50% on 24-Sep-2026 for ₹449 cr; ₹375 cr consolidated gain'],
    ['Consolidated finance cost (₹ cr)', '807', '745', 'Mostly Godrej Capital cost of funds'],
    ['Tax + minorities / PBT (%)', '20', '61', 'Deferred-tax credit ₹37 cr; minorities ₹112 cr'],
  ],
  src: [SRC.res, SRC.deck, SRC.mb1, SRC.mb2, SRC.tem],
};

const quotes = [
  ['GIL performance update (paraphrase)', 'Chemicals: management expects the tailwinds of Q2 (the response to the West Asia war, a demand-supply mismatch and inflation) to normalise during the rest of FY27.', 'mb1'],
  ['Pirojsha Godrej, Chairperson, Godrej Industries Group', 'Financial services represents a major long-term growth area of focus for our Group, and our ambition is to build Godrej Capital into a 1 lakh crore AUM franchise by 2031.', 'tem'],
  ['Pirojsha Godrej, Chairperson, Godrej Industries Group', 'This investment is a testament to the exceptional business Manish and his team have built in a remarkably short period, and reflects confidence in the significant opportunity ahead.', 'tem'],
  ['Manish Shah, MD & CEO, Godrej Capital', 'Today, with 35,000 crore in AUM, we have demonstrated the strength of our strategy and execution. This investment will help us accelerate growth, expand our reach across India.', 'tem'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A0 = { chemG: [15, 10, 10], chemM: [11.5, 11.5, 12], gavlM: [8.3, 8.6, 8.8], finG: [40, 32, 28], tax: [61, 60, 60] };
const seg = k => M.forecast.assumptions.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to GIL shareholders (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Chemicals revenue growth (%)', A0.chemG, seg('chem').growth],
    ['Chemicals EBITDA margin (%)', A0.chemM, seg('chem').marginPct],
    ['GAVL EBITDA margin (%)', A0.gavlM, seg('gavl').marginPct],
    ['Godrej Capital & others revenue growth (%)', A0.finG, seg('fin').growth],
    ['Tax + minorities, % of PBT', A0.tax, M.forecast.assumptions.taxRate],
  ],
};

const P = V.parts, pv = n => P.find(p => p.name.startsWith(n));
const out = {
  symbol: 'GODREJIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Temasek puts a price on Godrej Capital; the quarter itself was soft. Target to ₹1,200, upgrade to HOLD',
  verdict: `Headline PAT ₹560 cr beat our ₹${n0(est.pat)} cr only because of a ₹375 cr GCPL stake-sale gain; excluding it PAT was ~₹185 cr, a miss. The target rises 32% to ₹${n0(V.tp)} because the Temasek deal values Godrej Capital at up to ₹28,000 cr (we had ₹8,660 cr for GIL\'s share at 2x book); at ₹${n0(M.price.last)} that leaves ${Math.round(V.upside)}% upside: HOLD (was SELL).`,
  takeaways: [
    'Godrej Capital re-rated by a third party: Temasek will invest ₹2,500 cr at a valuation of up to ₹28,000 cr (12-Nov-2026), ~5x pre-money book against 2.4-3.1x for listed affordable-housing lenders. GIL\'s ~83% is worth ₹23,240 cr at that price, against ₹8,660 cr in our initiation. After the 44% holding-company discount that is ~₹240 a share, most of the ₹290 rise in the target.',
    `Chemicals: revenue ₹1,335 cr (+26% YoY, volume +13%), 14% above our path, but PBIT ₹114 cr at 8.5% (Q1 13.7%) as feedstock-led pricing passed through. Management expects the West Asia, supply-mismatch and inflation tailwinds to fade in H2. We raise FY27E revenue growth to 19% and cut the margin by 50 bp.`,
    'Consolidated revenue ₹7,303 cr (+45% YoY) on GPL deliveries (₹1,935 cr) and GAVL (+17%); EBITDA ₹429 cr (our ₹796 cr) with GPL at −₹469 cr and GAVL\'s margin at 6.7%. Godrej Capital AUM ₹35,000 cr at Oct-26, +26% since March: residual revenue +56% YoY.',
    `Estimates: FY27E EPS ${ne[0] > oe[0] ? '+' : ''}${Math.round((ne[0] / oe[0] - 1) * 100)}% (stake-sale gain, faster Godrej Capital, lower tax + minorities), FY28E +${Math.round((ne[1] / oe[1] - 1) * 100)}%, FY29E +${Math.round((ne[2] / oe[2] - 1) * 100)}% (faster Godrej Capital growth and higher chemicals revenue outweigh higher interest and lower chemicals and GAVL margins). Method, chemicals multiple (8x) and the 44% holding-company discount are unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation\'s SELL rested on two points: the market was paying for Godrej Capital at well above what its 6% ROE justified, and the holding-company discount had narrowed to its tightest in five years. The first point no longer holds. A long-term investor has agreed to pay up to ₹28,000 cr post-money, and that is better evidence than our 2x book. We now value GIL\'s share at the deal price in the base case. In the bear case we keep 2x book, in case approvals or the "up to" earn-out cut the price.',
    'The operating quarter did not change the case. Chemicals volumes were strong (+13%) but the margin halved from Q1, and management is not counting on the tailwinds lasting. GAVL\'s crop protection and dairy lost money. GPL\'s profit again came through other income. Excluding the GCPL sale, PAT to shareholders fell ~24% YoY. GIL also sold 0.5% of GCPL in September (₹449 cr), a reminder that GIL\'s ₹11,484 cr of standalone debt (Sep-26) is still growing.',
    `Of the ₹${n0(V.tp - prev.tp)} rise in the target, Godrej Capital contributes ~₹240 a share after the discount. Higher GPL (+13%) and GCPL (+5%) prices, net of the GCPL stake sale, a lower GAVL price, a slightly lower chemicals value and higher debt, add the other ~₹50. The stock rose ~15% from ₹969 (11-Nov) to ₹1,117 (13-Nov) on the Temasek news, so it already prices most of this.`,
  ],
  valuation: {
    rows: [
      ['Chemicals (EV/EBITDA)', `8x Sep-28E EBITDA ₹${n0(pv('Chemicals').metric)} cr`, Math.round(pv('Chemicals').perShare)],
      ['GCPL 23.23% at market', '₹892.70 (16-Nov close)', Math.round(pv('Godrej Consumer').perShare)],
      ['GPL 44.77% at market', '₹1,841.70', Math.round(pv('Godrej Properties').perShare)],
      ['GAVL 65.1% at market', '₹586.35', Math.round(pv('Godrej Agrovet').perShare)],
      ['Godrej Capital ~83%', 'Temasek deal value up to ₹28,000 cr', Math.round(pv('Godrej Capital').perShare)],
      ['Other investments (book)', 'Investment property and others', Math.round(pv('Investment property').perShare)],
      ['Less holdco net debt', 'Sep-26 borrowings ₹11,484 cr less liquid funds', Math.round(pv('Less: holding-company net debt').perShare)],
      ['Less holdco discount', '44% of look-through value', Math.round(pv('Less: holding-company discount').perShare)],
    ],
    text: `Method unchanged: sum of the parts with listed stakes at market, chemicals at 8x Sep-28E EV/EBITDA and a 44% holding-company discount (GIL's own median since 2021). Two inputs change on new evidence: Godrej Capital at the Temasek price instead of 2x book, and the GCPL stake cut to 23.23% after the September sale. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 16-Nov-2026 close of ₹${n0(M.price.last)}. The P/E cross-check gives ₹${n0(V.blend.methods.find(m => m.key === 'pe').value)} on ${V.blend.methods.find(m => m.key === 'pe').mult}x Sep-28E EPS. The discount is the main swing: each 5 pt is ~₹${n0(0.05 * 71930 / sh)} a share.`,
    scen: [['Bear', SC.bear.tp, 'Deal value not realised (Godrej Capital at 2x book), chemicals margin ~9%, discount back to 61%'], ['Base', V.tp, 'Godrej Capital at the deal price, 44% discount'], ['Bull', SC.bull.tp, 'Godrej Capital at 1.25x the deal price on its way to ₹1 lakh cr AUM, chemicals margin 12.5-13%, discount 32%']],
  },
  risks: [
    'The Temasek deal needs regulatory approvals and is priced at "up to" ₹28,000 cr. A lower final price or a delay takes back up to ~₹240 a share (bear case).',
    'Holding-company discount: it widens if GIL keeps borrowing or selling GCPL shares to fund Godrej Capital, or if no listing route appears.',
    'Chemicals: the Q2 tailwinds reverse faster than we assume; palm and kernel-oil feedstock is volatile (PBIT margin 4-17% over FY20-27).',
    'Listed stakes (GCPL, GPL, GAVL) are ~65% of gross value, so the target moves with their prices.',
    'Upside risk: a Godrej Capital IPO or a further stake sale at the deal price, or a narrower discount.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results, segment information and performance update, the 12-Nov-2026 Temasek announcement, results-day coverage, and the 16-Nov-2026 closes (Screener.in daily series). GIL holds no earnings call.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GODREJIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat} (ex-gain ${Math.round(patX)}); est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)}; EPS old ${oe.map(r1)} new ${ne.map(r1)}`);
