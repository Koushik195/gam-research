// SONATSOFTW (Sonata Software) Q2FY27 results update, dated 8-Nov-2026: the first trading session after the
// 6-Nov-2026 results (board meeting and call on Friday 6-Nov; 8-Nov was the Diwali muhurat session, the close on file).
// Writes data/raw/SONATSOFTW/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/SONATSOFTW.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js SONATSOFTW && node tools/authoring/SONATSOFTW.update-Q2FY27.js && node src/model.js SONATSOFTW
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SONATSOFTW', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SONATSOFTW.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-08';
if (M.meta.asOf !== DATE) throw new Error(`SONATSOFTW model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, AS = M.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 8-Nov-2026).
const SRC = {
  ppt: { t: 'Sonata Software Q2FY27 investor presentation and fact sheet, filed with NSE/BSE 6-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/5a2c72f8-0f68-4759-9b86-86edf8474dd0.pdf' },
  call: { t: 'Sonata Software Q2FY27 analyst and investor call, 6-Nov-2026 (transcript filed with NSE/BSE later)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/02abf419-04a7-469e-81a0-c96e4f0a2e0a.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/SONATSOFTW/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the quarterly path stated at initiation (assumptions.segBuild._why/_fxWhy/_marginWhy):
// international US$82.5m at Rs95.4/US$ and a 16.3% EBITDA margin; domestic billing +10% YoY and gross contribution
// +11% YoY on Q2FY26 (Rs1,391.3 cr / Rs68.7 cr), domestic EBITDA 70% of gross contribution; eliminations Rs19 cr / 4;
// D&A Rs113 cr / 4, interest Rs46 cr / 4, other income Rs23 cr / 4; tax 24.2%; 28.02 cr shares.
const est = { usd: 82.5, im: 16.3 };
est.intl = est.usd * 95.4 / 10; est.dom = 1391.3 * 1.10; est.gc = 68.7 * 1.11;
est.rev = est.intl + est.dom - 19 / 4; est.ebitda = est.intl * est.im / 100 + est.gc * 0.70;
est.pat = (est.ebitda - 113 / 4 - 46 / 4 + 23 / 4) * (1 - 0.242); est.eps = est.pat / sh; est.oi = 23 / 4;
const act = { rev: 2445.2, usd: 82.8, im: 15.5, gc: 82.0, ebitda: 179.5, oi: 22.3, pat: 116.4, eps: 4.15 };
const q1 = { rev: 3279.1, usd: 82.0, im: 15.4, gc: 78.5, ebitda: 179.0, oi: -1.5, pat: 108.1, eps: 3.86 };
const q2fy26 = { rev: 2119.3, usd: 82.0, im: 17.3, gc: 68.7, ebitda: 172.7, oi: 31.4, pat: 120.2, eps: 4.29 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Three-quarters is domestic licence billing passed through to OEMs' },
    { k: 'International revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: q2fy26.usd, q: q1.usd, f: 'n1' },
    { k: 'International EBITDA margin (%)', a: act.im, e: est.im, c: null, y: q2fy26.im, q: q1.im, f: 'pct', bp: true, note: 'Before forex and other income; ~150 bp of one-offs' },
    { k: 'Domestic gross contribution (₹ cr)', a: act.gc, e: est.gc, c: null, y: q2fy26.gc, q: q1.gc, f: 'n1' },
    { k: 'EBITDA before forex & OI (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'Other income incl. forex (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: null, f: 'n1', note: 'Q1FY27 −₹1.5 cr (forex loss)' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: international US$82.5m at ₹95.4/US$ and 16.3% margin; domestic billing +10% and gross contribution +11% YoY, EBITDA 70% of gross contribution; D&A, interest and other income at a quarter of FY27E; tax 24.2%. No pre-results consensus was found. Company EBITDA is before forex and other income (Screener operating profit ₹179 cr). Q2FY26 other income = EBITDA after fx & OI ₹204.1 cr less ₹172.7 cr.`,
  src: [SRC.ppt, SRC.call, SRC.scr],
};

// Vertical and geography growth in US$ (share of international revenue x US$ revenue): Q2FY26 / Q1FY27 / Q2FY27 shares.
const usd = [82.0, 82.0, 82.8];
const g = (s) => { const v = s.map((x, i) => x * usd[i] / 100); return [r1((v[2] / v[1] - 1) * 100), r1((v[2] / v[0] - 1) * 100)]; };
const ops = {
  verticals: [['Healthcare & Life Sciences', ...g([14, 15, 16])], ['BFSI', ...g([19, 16, 17])], ['Technology, Media & Telecom', ...g([31, 34, 32])], ['Retail, Manufacturing & Distribution', ...g([33, 32, 31])], ['Others', ...g([3, 3, 4])]],
  geos: [['USA', ...g([69, 71, 74])], ['Europe', ...g([18, 23, 19])], ['Rest of world', ...g([13, 6, 7])]],
  kpis: [
    ['International revenue, CC QoQ (%)', '1.2', '0.1', 'First quarter above 0.5% in five; YoY CC +1.3%'],
    ['Order book (US$ m)', '98.5', '97.4', 'Book-to-bill 1.18x (1.18x)'],
    ['AI-led order book (US$ m)', '24.2', '21.3', '+13.5% QoQ; ~25% of the order book'],
    ['AI-led pipeline (US$ m)', '358', '340', '+5% QoQ; one large deal and two key deals won'],
    ['Utilisation (%)', '90.5', '88.5', 'Large-deal ramp-up completed'],
    ['LTM attrition (%)', '10.0', '13.0', ''],
    ['Headcount, international', '5,680', '5,795', 'Total incl. domestic 6,214 (6,293)'],
    ['Top-10 client share (%)', '51', '51', 'Top-20 66% (70%): the largest account fell'],
    ['Clients > US$5 m run-rate', '11', '12', 'US$3-5 m: 12 (9); new clients 4 (7)'],
    ['International DSO (days)', '52', '60', 'Advance collections; guided back to ~60'],
    ['Domestic gross contribution (₹ cr)', '82.0', '78.5', '+19.3% YoY; domestic PAT ₹47.3 cr (+12.2% YoY)'],
    ['Gross cash (₹ cr)', '426.3', '567.0', 'Term-loan repayments continue; interim dividend ₹1.25 (125%)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Rajsekhar Datta Roy, CEO International Services', 'You would have noticed that we have grown in revenues despite a drop in one of our top accounts, so that shows the resilience that we have built.', 'call'],
  ['Rajsekhar Datta Roy, CEO International Services', 'In the next quarter, you might see a slight ramp down in that account in TMT vertical. In spite of that, we think we will be able to grow and we will see top 10 accounts accretion.', 'call'],
  ['Jagannathan C. N., CFO', 'There are one time which is the severance cost which contributed around 50 basis point ... and also there is one time proof of concept investment is around 100 basis point.', 'call'],
  ['Jagannathan C. N., CFO', 'We may have some portions of this continuing in Q3 ... You cannot extrapolate it for the future.', 'call'],
  ['Jagannathan C. N., CFO', 'Our aspiration is to maintain the margin between 18% to 20% ... definitely there will be a positive momentum in the margins in the coming quarter.', 'call'],
  ['Sujit Mohanty, CEO Domestic Business', 'Our anticipated headwinds resulting from changes in the go-to-market models of several large OEM partners are already now behind us.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const SB = AS.segBuild || {};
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
    ['International revenue (US$ m)', [332.5, 349.1, 370.1], SB.usdM || [331.4, 348.0, 368.9]],
    ['INR/US$', [95.4, 96.85, 98.3], SB.inrPerUsd || [95.9, 97.35, 98.8]],
    ['International EBITDA margin (%)', [16.6, 17.6, 18.0], SB.intlMarginPct || [16.0, 17.4, 18.0]],
    ['Domestic gross contribution growth (%)', [11, 9, 8], SB.domGcGrowthPct || [13, 9, 8]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const chg = i => r1((ne[i] / oe[i] - 1) * 100);
const sg = v => (v > 0 ? `+${v.toFixed(1)}` : v < 0 ? `−${Math.abs(v).toFixed(1)}` : '0.0');
const out = {
  symbol: 'SONATSOFTW', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth returns to the services book; margin held back by one-offs, domestic carries the quarter. BUY, target unchanged',
  verdict: `PAT ₹${act.pat} cr beat our ₹${r1(est.pat)} cr on domestic gross contribution and forex gains; the international margin missed by 80 bp on one-offs. We trim FY27E EPS by ${Math.abs(chg(0))}% and leave FY28-29E broadly unchanged; target ₹${n0(V.tp)} (unchanged) is ${Math.round(up)}% above ₹${r1(M.price.last)}: BUY.`,
  takeaways: [
    `International revenue US$82.8m, +1.0% QoQ (+1.2% CC), slightly ahead of our US$82.5m, despite a fall in the largest account: the first quarter above 0.5% growth in five. HLS and BFSI grew; TMT fell ~5% QoQ. Book-to-bill held at 1.18x; AI-led order book +13.5% QoQ to US$24.2m.`,
    `International EBITDA margin 15.5% (our 16.3%; Q1 15.4%) absorbed the wage increase plus ~150 bp of one-offs (severance ~50 bp, AI proof-of-concept spend ~100 bp). Utilisation rose to 90.5%. The CFO expects margins to rise from here but would not give a level.`,
    `Domestic was the surprise: gross contribution ₹82.0 cr (+19.3% YoY, +4.5% QoQ) vs our ~₹76 cr, with management saying the OEM go-to-market headwinds are "behind us". Other income incl. forex ₹22.3 cr (our ~₹6 cr) lifted PAT to ₹${act.pat} cr (+7.7% QoQ, −3.2% YoY).`,
    `What changed: lower international margin and a flat Q3 (a second TMT account ramps down, BFSI headwinds) are offset by a stronger domestic business. EPS FY27E ${sg(chg(0))}%, FY28E ${sg(chg(1))}%, FY29E ${sg(chg(2))}%; the 14.5x Sep-28E P/E and ₹${n0(V.tp)} target stand.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is a modest confirmation of the initiation thesis that the international book has stabilised: CC growth turned positive (+1.2% QoQ) even as the largest account shrank, with growth from mid-sized accounts, HLS and BFSI. The risk we flagged, concentration, is still live: management expects a second TMT account to ramp down in Q3 and BFSI headwinds, so we model a flat Q3 (US$82.8m) and US$83.8m in Q4, FY27E US$331.4m (was US$332.5m).',
    'Margin recovery is slower than we assumed. We had 16.3% for Q2; the reported 15.5% would have been ~17% without the one-offs, but proof-of-concept spend "may" continue into Q3. We now model 16.0% for FY27E (was 16.6%) and 17.4% for FY28E (was 17.6%), keeping 18.0% for FY29E, the bottom of management\'s 18-20% aspiration.',
    'Domestic is better than we thought: H1 gross contribution is up ~17% YoY on a weak base, and the AWS and Google partnerships add options from FY28 (AWS execution starts Q1FY28). We raise FY27E domestic gross contribution growth to 13% (was 11%) and billing to 12% (was 10%). Forex gains from the weaker rupee (₹96.4/US$ in Q2) add to FY27E other income, but we carry no forex beyond FY27.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 14.5x Sep-28E EPS, derived at initiation from Sonata's own forward-P/E history and the IT sector's de-rating; the quarter does not change that evidence and five weeks is too soon to roll forward. Sep-28E EPS is essentially unchanged (₹${r1(pe.metric)}), so the target stays ₹${n0(V.tp)}, ${Math.round(up)}% above the 8-Nov-2026 close of ₹${r1(M.price.last)}. The stock rose from ₹227 on 4-Nov to ₹243.6 by the muhurat session; the rating stays BUY.`,
    scen: [['Bear', SC.bear.tp, '11.5x: further large-account ramp-downs, margin stuck near 15-16%, domestic gross contribution stalls'], ['Base', V.tp, '14.5x Sep-28E'], ['Bull', SC.bull.tp, '22.5x: top accounts grow again, margin back to 19-20%, domestic compounds 12%+']],
  },
  risks: [
    'Client concentration: a second TMT account ramps down in Q3 and BFSI faces headwinds; top-20 share fell to 66%.',
    'Margin: proof-of-concept spend continues or one-offs recur; the 18-20% aspiration slips further.',
    'Domestic: Microsoft and other OEMs take more large customers direct; licence billing is lumpy quarter to quarter.',
    'Rupee appreciation would reverse FY27\'s forex gains and lower international revenue in rupees.',
    'Quant acquisition: management may merge it into Sonata; no impairment so far, but tested annually.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 8-Nov-2026 (the Diwali muhurat session, the first trading session after the 6-Nov results): the 6-Nov-2026 results, investor presentation and fact sheet, the 6-Nov earnings call, and the 8-Nov closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SONATSOFTW Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${r1(est.pat)} vs act ${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}%`);
