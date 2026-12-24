// Lodha Developers Q2FY27 results update (dated 2-Nov-2026: results Fri 30-Oct-2026 after market; call Mon 2-Nov-2026 13:00 IST).
// Writes data/raw/LODHA/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/LODHA.json; the old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js LODHA && node tools/authoring/LODHA.update-Q2FY27.js && node src/model.js LODHA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LODHA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LODHA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`LODHA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 2-Nov-2026).
const SRC = {
  call: { t: 'Lodha Q2FY27 earnings call, 2-Nov-2026 13:00 IST, as summarised by Sovrenn (2-Nov-2026) and Motilal Oswal (2-Nov-2026)', url: 'https://www.sovrenn.com/knowledge/lodha-developers-q2-fy27-concall-19-000-cr-launch-pipeline-outlook' },
  pr: { t: 'Lodha Q2FY27 results and press release (BSE/NSE filing, 30-Oct-2026), as reported by Investywise (30-Oct-2026)', url: 'https://www.investywise.com/lodha-reports-strong-q2-fy27-financial-results/' },
  mosl: { t: 'Motilal Oswal, Lodha Developers 2QFY27 results update, 2-Nov-2026 (Buy, TP ₹1,375; 2Q estimates used as the consensus proxy)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/cb24c258_LODHA-20261102-MOFSL-RU-PG012.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/LODHA/consolidated/' },
};

// GAM's implied Q2 estimate, from the initiation's FY27E drivers: property development FY27E ₹16,580 cr (FY26 ₹14,543 cr
// +14%) less Q1 (~₹3,750 cr), spread over Q2-Q4 in FY26's pattern (Q2 = 28.8% of Q2-Q4) = ₹3,696 cr at a 26.5% margin;
// no land sale in Q2 (half the year's land was booked in Q1, the rest timed for later); rent/other ₹200 cr at 38%;
// a quarter of FY27E other income (₹450 cr), interest (₹720 cr) and depreciation (₹346 cr); tax 23.5%.
const est = { dev: (16579.5 - 3750) * 3798 / 13184, other: 200 };
est.rev = est.dev + est.other; est.ebitda = est.dev * 0.265 + est.other * 0.38;
est.pat = (est.ebitda + 450 / 4 - 720 / 4 - 346 / 4) * (1 - 0.235); est.eps = est.pat / sh;
const act = { rev: 4467, ebitda: 1488, pat: 1014, eps: 10.14 };
const q1 = { rev: 4997, ebitda: 1922, pat: 1373, eps: 13.73 };
const ly = { rev: 3798, ebitda: 1108, pat: 790, eps: 7.90 };
const cons = { rev: 4143.5, ebitda: 1223.7, pat: 836.5 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(ly), q: mg(q1), f: 'pct', bp: true, note: 'Q1FY27 included ~₹1,050 cr of land sales; Q2 had none' },
    { k: 'Pre-sales (₹ cr)', a: 5037, e: 24000 * 0.21, c: null, y: 4579, q: 4563, f: 'n0', note: 'GAM est. = 21% of the ₹24,000 cr guidance (H1 guided at 40-42%)' },
    { k: 'Collections (₹ cr)', a: 3450, e: null, c: null, y: 3450, q: 4150, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0', note: 'Consensus = Motilal Oswal 2Q estimate' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarter implied by the initiation: property development ₹3,696 cr (FY27E ₹16,580 cr less Q1, phased as in FY26) at 26.5% EBITDA margin, no land sale, rent/other ₹200 cr at 38%; a quarter of FY27E other income, interest and depreciation; tax 23.5%. Consensus = Motilal Oswal\'s 2Q estimate (no poll found). Q1 pre-sales and collections are H1 less Q2.',
  src: [SRC.pr, SRC.scr, SRC.mosl],
};

const ops = {
  verticals: [['Revenue (₹4,467 cr; GAM ₹' + n0(est.rev) + ' cr)', -10.6, 17.6], ['EBITDA (₹1,488 cr; GAM ₹' + n0(est.ebitda) + ' cr)', -22.6, 34.3], ['PAT (₹1,014 cr; GAM ₹' + n0(est.pat) + ' cr)', -26.1, 28.4], ['Pre-sales (₹5,037 cr)', 10.4, 10.0], ['Collections (₹3,450 cr)', -16.9, 0.0], ['Operating cash flow (₹880 cr)', -54.2, -39.0]],
  geos: [['Net debt (₹5,279 cr)', 7.1, null], ['H1 pre-sales (₹9,600 cr)', null, 7.0], ['H1 collections (₹7,600 cr)', null, 19.0], ['H1 PAT (₹2,386 cr)', null, 63.0], ['Realised price growth, YTD', null, 4.0]],
  kpis: [
    ['Tables above', 'P&L, cash', 'Balance sheet, H1', 'Growth in ₹ (not constant currency): left = Q2 lines with QoQ / YoY; right = H1 and balance-sheet lines'],
    ['Pre-sales mix', 'MMR ~49%, Bengaluru 37%', 'MMR-led', 'Bengaluru >₹1,800 cr in Q2: Beaumont Estate (~₹2,200 cr GDV) sold ~₹1,500 cr in three months; first Gurugram (NCR) project selling'],
    ['Launches (msf)', '3.1', 'n.a.', 'FY27 launch plan cut to ₹23,100 cr GDV (was ~₹25,000 cr); ₹19,100 cr planned for H2'],
    ['Business development', '1 project, 0.9 msf', 'n.a.', 'MMR, GDV ~₹4,800 cr; unsold GDV ~₹2 lakh cr; launched unsold stock ₹40,900 cr'],
    ['Net debt / equity (x)', '0.21', '0.20', 'Net debt +₹350 cr QoQ; exit cost of debt 7.8%; DevCo net-debt-free target in 2-3 years'],
    ['Adjusted EBITDA margin (%)', '36', 'n.a.', 'Before interest charged to project cost (Motilal Oswal); reported 33.3%, all development'],
    ['Data-centre park power (GW)', '5', '3', 'Approved input power, ~4 GW IT; next land deal ~₹1,500 cr in Q4FY27 at high-₹50s cr/acre (last ₹42 cr)'],
    ['FY27 guidance', 'Pre-sales ₹24,000 cr', 'Unchanged', 'H2 ₹6,000-7,000 cr a quarter plus the Q4 land deal; OCF ~₹8,500 cr (H1 ₹2,800 cr); PAT growth to "easily" beat 20%'],
  ],
  src: [SRC.call, SRC.pr, SRC.mosl],
};

const quotes = [
  ['Abhishek Lodha, MD & CEO (press release)', 'We are pleased to deliver continued strong operating and financial performance in Q2 FY27.', 'pr'],
  ['MD & CEO (call)', 'Tier 1 developers are seeing differentiated and resilient demand.', 'call'],
  ['Management (call)', 'Typically about one-third sales come from launches and balance two-thirds from sustenance.', 'call'],
  ['Management (call)', 'Almost no completed inventory actually stays.', 'call'],
  ['Management (call), on construction costs', 'Construction cost inflation is not expected to exceed normal levels due to good material availability.', 'call'],
  ['Management (call), on the data-centre park', 'The government recognizes how important this is for India\'s future strength.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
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
    ['Property development revenue growth (%)', [14, 15, 14], [18, 14, 14]],
    ['Property development EBITDA margin (%)', [26.5, 27, 27.5], [29, 29.5, 30]],
    ['Land sales (₹ hundred cr)', [22, 25, 27], [25.5, 28, 30]],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), nav = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe');
const up = Math.round(V.upside);
const out = {
  symbol: 'LODHA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margins step up without land; FY27E EPS raised 15%. BUY, target ₹' + n0(V.tp),
  verdict: `A clear beat: with no land sale, development alone earned a 33% EBITDA margin and PAT of ₹${n0(act.pat)} cr (our path ₹${n0(est.pat)} cr). We raise FY27-29E EPS by 12-15% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${up}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+17.6% YoY), EBITDA ₹${n0(act.ebitda)} cr (+34% YoY, margin 33.3%), PAT ₹${n0(act.pat)} cr (+28% YoY): ${Math.round((act.rev / est.rev - 1) * 100)}% / ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% / ${Math.round((act.pat / est.pat - 1) * 100)}% above our implied quarter and 8% / 22% / 21% above Motilal Oswal. QoQ declines reflect Q1's ~₹1,050 cr land sale.`,
    'Pre-sales ₹5,037 cr (+10% YoY), H1 ₹9,600 cr = 40% of the unchanged ₹24,000 cr guidance; Bengaluru 37% of the quarter. Collections were flat YoY at ₹3,450 cr and OCF fell to ₹880 cr; net debt rose to ₹5,279 cr (0.21x equity).',
    'Data-centre park: approved power raised to 5 GW (from 3 GW); next land deal ~₹1,500 cr in Q4FY27 at a high-₹50s cr an acre, then one every six months; first build-to-suit deal to be signed in FY27.',
    'What changed: development margins are structurally higher than we assumed (management: +100-200 bp a year from price growth over cost). We lift the development margin by 250 bp, FY27E development growth to 18% and land sales; P/B 4x Sep-28E book is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the main question we left open at initiation: how much of Q1\'s margin was land. Q2 had no land at all, yet reported EBITDA margin was 33.3% (36% before interest in cost of sales). On our split, development earned about 33%, against 25-26% in FY26 and 28-29% in Q1. Prices are rising ~4% YTD (5-7% a year guided) against ~4% cost inflation, so the gain should largely hold.',
    `We now model development margin at 29% / 29.5% / 30% for FY27-29E (was 26.5-27.5%), below H1's ~31% because H2 books more older projects. Development revenue grows 18% in FY27E (₹8,000 cr booked in H1 already) and 14% thereafter. Land: ₹2,550 cr in FY27E (Q1 plus the Q4 deal), ₹2,800 / 3,000 cr after. FY27E PAT rises to ₹${n0(F.pat[0])} cr (+${Math.round((F.pat[0] / 3400 - 1) * 100)}% on FY26's ~₹3,400 cr), consistent with "easily" beating 20% growth.`,
    'Two soft spots temper the beat: collections and cash. Collections were flat YoY and OCF was ₹880 cr, so H2 must deliver ~₹5,700 cr of OCF to reach the ₹8,500 cr target, and the launch plan was trimmed by ~₹1,900 cr. Pre-sales growth (H1 +7%) also needs a stronger H2 (₹6,000-7,000 cr a quarter). The 25 bp repo increase and Middle East NRI weakness (4-5% of sales) are the visible demand risks.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${n0(pb.metric)} a share`, Math.round(pb.value)],
      ['NAV (cross-check)', 'Book plus PV of unbooked profit, launched stock, pipeline and land (unchanged inputs)', Math.round(nav.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `We keep the method and multiple (4x P/B on Sep-28E book: Lodha's own median forward P/B since 2021, adjusted for the realty sector's move) and roll nothing forward: one month on, only the earnings and therefore the book change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}; the stock fell 3.3% on 2-Nov from ₹1,037. The NAV cross-check keeps its 30-Jun-2026 inputs (not refreshed for this update).`,
    scen: [['Bear', SC.bear.tp, '3x book: launches slip, NRI and mortgage demand weaken, land deals fall short'], ['Base', V.tp, '4x Sep-28E book'], ['Bull', SC.bull.tp, '5x book: Palava freeway lifts volumes, data-centre land sells faster at ₹60-65 cr an acre']],
  },
  risks: [
    'Cash conversion: collections flat YoY and H1 OCF of ₹2,800 cr leave ~₹5,700 cr for H2 against the ₹8,500 cr target.',
    'Launch slippage: FY27 plan already cut to ₹23,100 cr; H2 needs ₹19,100 cr of launches to hit ₹24,000 cr of pre-sales.',
    'Rates and geopolitics: the 25 bp repo increase affects the ₹1-5 cr ticket segment; Middle East NRIs are 4-5% of sales.',
    'Data-centre land timing and price: the Q4 deal (~₹1,500 cr) and one every six months are assumed in our land line.',
    'Margin: our 29-30% development margin is below H1 but above FY26; cost inflation (energy-intensive inputs) or price cuts would reverse it.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and press release, the 2-Nov-2026 earnings call (13:00 IST), results-day news and Motilal Oswal\'s 2-Nov-2026 note, and the 2-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LODHA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}`);
