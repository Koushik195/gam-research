// MAZDOCK Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 board meeting that approved
// the results). Writes data/raw/MAZDOCK/research/updates/Q2FY27.json, read by public/update.html. New estimates/target/
// scenarios come from data/models/MAZDOCK.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js MAZDOCK && node tools/authoring/MAZDOCK.update-Q2FY27.js && node src/model.js MAZDOCK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MAZDOCK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MAZDOCK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`MAZDOCK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 28-Oct-2026 close). The BSE-hosted results and presentation PDFs refuse automated
// fetches, so figures are taken as reported on results day. No earnings call for Q2FY27 was found on file.
const SRC = {
  pres: { t: 'MDL Q2FY27 results and investor presentation (standalone and consolidated), 27-Oct-2026, as summarised by Investywise (27-Oct-2026)', url: 'https://www.investywise.com/mazagon-dock-shipbuilders-limited-investor-presentation-released/' },
  cai: { t: 'CompoundingAI, MAZDOCK Q2FY27 results analysis (27-Oct-2026): provision charge, ex-provision margin, Colombo Dockyard revenue, H1 cash flow', url: 'https://compoundingai.in/market-news/mazdock-q2-fy27-results-analysis' },
  mb: { t: 'Multibagg, "Mazagon Dock: Lower H1 Profit, Bigger Shipbuilding Ambitions" (27-Oct-2026): presentation highlights', url: 'https://www.multibagg.ai/market-pulse/articles/mazagon-dock-h1-80a1ade5-1134-40c3-a45e-ba4c2070c364' },
  idn: { t: 'Indian Defence News, 28-Oct-2026: board outcome (interim dividend, Rs1,250 cr SBI facility for Colombo Dockyard SBLC, authorised capital)', url: 'https://www.indiandefensenews.in/2026/10/mazagon-dock-q2-profit-slumps-71-as.html' },
  bt: { t: 'Business Today, 28-Oct-2026 15:08 IST: share reaction and post-results broker targets (Antique, Choice, Dolat, Centrum, Anand Rathi, Kotak, JP Morgan, HSBC)', url: 'https://www.businesstoday.in/markets/trending-stocks/story/mazagon-dock-shares-crash-13-after-q2-results-to-hit-52-week-low-check-fresh-price-targets-564288-2026-10-28' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily closing prices', url: 'https://www.screener.in/company/MAZDOCK/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's FY27E path (assumptions.businessLines): existing-book execution
// Rs10,650 cr less Q1's Rs2,771 cr over three quarters (Rs2,626 cr), Colombo Dockyard (Rs1,000 - 172) / 3 and new
// orders Rs350 / 3; EBITDA margin = what Q2-Q4 needed after Q1 to reach FY27E's Rs1,920 cr ((1,920 - 447) / (12,000
// - 2,943) = 16.3%); PAT adds Q1 other income (Rs293 cr) less Q1 depreciation (Rs29 cr) and interest (Rs24 cr), 25.5% tax.
const est = { rev: (10650 - 2771) / 3 + (1000 - 172) / 3 + 350 / 3, mg: (1920 - 447) / (12000 - 2943) * 100 };
est.ebitda = est.rev * est.mg / 100; est.pat = (est.ebitda + 293 - 29 - 24) * 0.745; est.eps = est.pat / sh;
const act = { rev: 2446, ebitda: 199, oi: 251, pbt: 399, pat: 346, eps: 8.53 };
const q1 = { rev: 2943, ebitda: 447, oi: 293, pbt: 686, pat: 550, eps: 13.62 };
const yy = { rev: 2929, ebitda: 695, oi: 271, pbt: 934, pat: 749, eps: 18.58 };
const mg = o => o.ebitda / o.rev * 100;
const PROV = 445.5;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yy.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.mg, c: null, y: mg(yy), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA before provision (₹ cr)', a: act.ebitda + PROV, e: null, c: null, y: null, q: null, f: 'n0', note: `Q2 provision charge ₹${PROV} cr (CompoundingAI); ex-provision margin 26.4%` },
    { k: 'Other income (₹ cr)', a: act.oi, e: 293, c: null, y: yy.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.ebitda + 293 - 29 - 24, c: null, y: yy.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yy.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yy.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (FY27E revenue ₹12,000 cr, EBITDA ₹1,920 cr, less Q1). Consolidated, Screener basis (EBITDA before other income; the company's EBITDA of ₹450 cr includes other income). No pre-results consensus was found. Standalone: revenue ₹2,228 cr, PAT ₹340 cr; Colombo Dockyard added ₹218 cr of revenue.`,
  src: [SRC.pres, SRC.scr, SRC.cai],
};

const ops = {
  verticals: [
    ['Q2 revenue', g(act.rev, q1.rev), g(act.rev, yy.rev)],
    ['Q2 standalone revenue', g(2228, 2771), g(2228, 2929)],
    ['Q2 EBITDA (reported)', g(act.ebitda, q1.ebitda), g(act.ebitda, yy.ebitda)],
    ['Q2 other income', g(act.oi, q1.oi), g(act.oi, yy.oi)],
    ['Q2 PAT', g(act.pat, q1.pat), g(act.pat, yy.pat)],
    ['Order book (30-Sep vs 30-Jun)', g(16443, 18218), null],
  ],
  geos: [
    ['H1 revenue (₹5,389 cr)', null, g(5389, 5555)],
    ['H1 standalone revenue (₹4,999 cr)', null, g(4999, 5555)],
    ['H1 EBITDA, Screener basis (₹646 cr)', null, g(447 + 199, 302 + 695)],
    ['H1 PAT (₹897 cr)', null, g(897, 1202)],
  ],
  kpis: [
    ['Standalone order book (₹ cr)', '16,443', '18,218', '1.3x FY26 revenue; no order above ₹1,000 cr in the quarter'],
    ['Provision charge (₹ cr)', '445.5', 'n.a.', 'Nature not disclosed in the results; a write-back a year ago'],
    ['EBITDA margin ex-provision (%)', '26.4', '22.9 (Q2FY26)', 'Reported 8.1%; H1 ex-provision 20.8%'],
    ['Colombo Dockyard revenue (₹ cr)', '218', '172', 'First full half: ~₹390 cr in H1'],
    ['H1 operating cash flow (₹ cr)', '(1,948)', '(2,988) H1FY26', 'Advances continue to unwind'],
    ['Net worth, consolidated (₹ cr)', '10,684', '10,504', 'Zero debt at standalone level'],
    ['Interim dividend (₹/share)', '5', '6 (Q2FY26)', 'Record date 3-Nov-2026; paid by 26-Nov-2026'],
    ['SBI facility for Colombo Dockyard (₹ cr)', '1,250', 'n.a.', 'SBLC backing CDPLC guarantees; MDL is back-to-back provider'],
  ],
  src: [SRC.pres, SRC.cai, SRC.mb, SRC.idn],
};

// No earnings call was found for Q2FY27 and the presentation PDF (BSE) refuses automated fetches: the quotes are the
// statements reported verbatim from the filings and the post-results broker reasoning, attributed as such.
const quotes = [
  ['MDL, Q2FY27 investor presentation', 'The order book as on 30th September 2026 is reported at ₹16,443 Cr.', 'pres'],
  ['MDL, board outcome (27-Oct-2026)', 'Interim dividend of ₹5 per equity share for FY27 ... additional credit facilities of ₹1,250 crore from State Bank of India, Mumbai, to support an SBLC in favour of SBI Sri Lanka for Colombo Dockyard PLC.', 'idn'],
  ['Antique Stock Broking (Buy, TP cut to ₹2,725 from ₹3,276)', 'Depleting order book, delayed P-75I conversion and high provisions; FY27/28/29E earnings cut by 15.5% / 13.4% / 12%.', 'bt'],
  ['Choice Institutional Equities (Buy, TP cut to ₹2,500 from ₹3,100)', 'Even after an award, P-75(I) would need a preparatory phase before contributing meaningfully to revenue; order timing is the main risk.', 'bt'],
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
    ['Existing-book execution (₹ cr)', [10650, 6500, 3000], [9600, 6000, 2800]],
    ['P-75(I) revenue (₹ cr)', [0, 1500, 4500], [0, 1000, 4000]],
    ['Colombo Dockyard revenue (₹ cr)', [1000, 1150, 1300], [850, 1050, 1200]],
    ['New orders, other (₹ cr)', [350, 2000, 3000], [250, 1800, 3000]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'MAZDOCK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'The run-down shows up: revenue -16%, a ₹446 cr provision and a shrinking book. Estimates cut 7-17%, SELL retained',
  verdict: `A clear miss: revenue 19% and PAT 37% below our path. We cut FY27-29E EPS by 7-17% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock still implies ${up}%: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (-16.5% YoY, -17% QoQ), 19% below our ₹${n0(est.rev)} cr: standalone revenue fell to ₹2,228 cr (-24% YoY) as P-15B, P-75 and P-17A work ends; Colombo Dockyard added ₹218 cr.`,
    `EBITDA ₹${act.ebitda} cr, an 8.1% margin, after a ₹445.5 cr provision charge (ex-provision 26.4%). PAT ₹${act.pat} cr (-54% YoY) was 37% below our ₹${n0(est.pat)} cr; other income fell to ₹${act.oi} cr as cash is drawn down.`,
    'The standalone order book fell another ₹1,775 cr to ₹16,443 cr (1.3x FY26 revenue); P-75(I) was still unsigned at 28-Oct-2026 and no order above ₹1,000 cr arrived. H1 operating cash flow was -₹1,948 cr.',
    `What changed: execution of the existing book is slower than we assumed and provisions are recurring, not one-off. We cut FY27E revenue by 11% and margin to 13.5%; the 20x Sep-28E P/E is unchanged. The street (₹1,490-2,725) is still well above us.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation argued that MDL is between harvests: the big programmes are delivered, the book has run down and the next ones are unsigned. Q2 is the first quarter where that shows clearly in revenue (standalone -24% YoY) and in the margin, as completion-stage releases dry up and provisions on legacy contracts (we had flagged Coast Guard and MPVs) bite.',
    'We cut existing-book execution to ~₹2,300 cr a quarter for H2 (FY27E ₹9,600 cr, was ₹10,650 cr), Colombo Dockyard to ₹850 cr and other new orders to ₹250 cr: FY27E revenue ₹10,700 cr (-11%). We keep P-75(I) signing by Mar-2027 but slow its start (₹1,000 / 4,000 cr in FY28-29E). FY27E EBITDA margin 13.5% (H1 12.0%, H2 ~15% with no further large provision); FY28-29E unchanged at 14% / 13%.',
    'The ex-provision margin of 26.4% is the bull argument; we do not extrapolate it, since margins have collapsed in three of the last seven quarters (3.8% in Q4FY25, 11% in Q1FY26, 8.1% now) and the company does not disclose the nature of the charges. Lower cash (H1 operating outflow) also trims other income.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (20x P/E on Sep-28E EPS: MDL's 17.6x forward-P/E median since 2021, raised for the defence sector) and roll nothing forward: four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 28-Oct-2026 close of ₹${n0(M.price.last)} (Screener daily). The stock fell 6.5% on 27-Oct to ₹1,754 and a further 1.2% on 28-Oct, a 52-week low.`,
    scen: [['Bear', SC.bear.tp, '5.5x: P-75(I) slips beyond FY28, P-17B goes elsewhere, provisions continue'], ['Base', V.tp, '20x Sep-28E'], ['Bull', SC.bull.tp, '50x: P-75(I) and extra Scorpenes signed in FY27 with advances, margin back to ~17%']],
  },
  risks: [
    'Upside: P-75(I) (~₹70,000 cr) and the three extra Scorpenes are signed soon, with large advances; the market pays for the pipeline, not the earnings.',
    'Upside: the Q2 provision reverses or proves one-off; ex-provision margins of 20-26% persist.',
    'Upside: MDL wins a share of P-17B or the next destroyer programme; greenfield yards (Dugarajapatnam, Dighi) add a growth story.',
    'Downside to estimates: further provisions on fixed-price Coast Guard/MPV contracts; Colombo Dockyard losses and the ₹1,250 cr SBLC exposure.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results and investor presentation, the board outcome, results-day news and post-results broker notes (Business Today, 28-Oct-2026), and the 28-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MAZDOCK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.pat}; EPS chg ${ne.map((v, i) => r1((v / oe[i] - 1) * 100)).join('/')}`);
