// Jyothy Labs Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results and call).
// Writes data/raw/JYOTHYLAB/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/JYOTHYLAB.json; old estimates are the initiation's (history.json). STANDALONE (no subsidiaries).
// Usage: node src/model.js JYOTHYLAB && node tools/authoring/JYOTHYLAB.update-Q2FY27.js && node src/model.js JYOTHYLAB
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JYOTHYLAB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JYOTHYLAB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`JYOTHYLAB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 5-Nov-2026). The results, presentation and buyback were filed with BSE/NSE on 4-Nov-2026 and the
// call was held that afternoon (transcript filed 9-Nov-2026: cited for the call held on 4-Nov).
const SRC = {
  call: { t: 'Jyothy Labs Q2FY27 earnings call, 4-Nov-2026 (hosted by ICICI Securities; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0d0007c8-741f-4f42-b7b4-c6fcc2c178c9.pdf' },
  ppt: { t: 'Jyothy Labs Q2FY27 investor presentation, filed with BSE/NSE 4-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d20ee6c3-753d-412b-9767-e6a1ab0aaad9.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = revenue less operating costs)', url: 'https://www.screener.in/company/JYOTHYLAB/' },
  px: { t: 'Screener.in daily price series (close 5-Nov-2026 ₹199.22)', url: 'https://www.screener.in/company/JYOTHYLAB/' },
};

// Q2FY27 actual vs the path implied by the initiation (30-Sep-2026). Revenue: ex-Pril/Fa growth of 9.5% for FY27E
// (assumptions._revenueWhy) on the Q2FY26 base ex-Pril/Fa (₹760 cr / 1.124 = ₹676 cr, from the company's 12.4% underlying
// growth; Pril and Fa sold nothing after 31-May-2026). EBITDA margin 8.5% (initiation: H1 ~8.5%, management on 12-Aug:
// Q2 "not materially lower" than Q1's 8.4%). Other income ₹17.3 cr and depreciation ₹16.5 cr (a quarter of FY27E),
// finance cost ₹1.25 cr, tax 26%, 36.72 cr shares.
const base = 760 / 1.124;
const est = { rev: base * 1.095 };
est.ebitda = est.rev * 0.085; est.pat = (est.ebitda + 17.3 - 16.5 - 1.25) * 0.74; est.eps = est.pat / 36.72;
const act = { rev: 760, ebitda: 19.2, gm: 34.8, ap: 7.4, pat: 10.6, eps: 0.29 };
const q1 = { rev: 773, ebitda: 83.9 - 19.2, gm: 38.5, ap: 6.5, pat: 58.2 - 10.6, eps: 1.30 };
const q2fy26 = { rev: 736, ebitda: 118.3, gm: 48.1, ap: 8.4, pat: 87.8, eps: 2.39 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Underlying growth ex-Pril/Fa (%)', a: 12.4, e: 9.5, c: null, y: null, q: 8.1, f: 'pct', pp: true, note: 'Company figure' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (underlying growth 9.5%, EBITDA margin 8.5%, other income ₹17 cr, depreciation ₹17 cr, tax 26%). Q2FY26 included ~₹60 cr of Pril and Fa (licences ended 31-May-2026). No pre-results consensus was found; the column is left blank.',
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [
    ['Fabric Care (incl. laundry)', null, 10.4],
    ['Home Care ex-Pril (Exo +23%)', null, 15.3],
    ['Home Care incl. Pril', null, -7.1],
    ['Personal Care ex-Fa (Margo)', null, 11.2],
  ],
  geos: [
    ['Revenue, reported', -1.7, 3.3],
    ['Underlying value growth ex-Pril/Fa', null, 12.4],
    ['Underlying volume growth ex-Pril/Fa', null, 8.1],
    ['Price increase taken (approx.)', null, 4],
    ['Liquid detergents', null, 50],
  ],
  kpis: [
    ['Segment growth H1FY27 YoY (%)', 'Fabric 12.3 / Home ex-Pril 8.8', 'Q1: Fabric 14.1 / Home ex-Pril 2.4', 'Company has no QoQ or CC split: tables above show YoY; QoQ only for total revenue'],
    ['Gross margin (%)', '34.8', '38.5', '−1,330 bp YoY: RMPM inflation ~18 pts of sales, offset by ~4% price and mix (CFO)'],
    ['A&P (% of revenue)', '7.4', '6.5', '₹56.5 cr (Q2FY26: ₹61.5 cr, 8.4%); ~+100 bp QoQ for launches'],
    ['Employee cost (% of revenue)', '~12', '–', '+5.7% YoY'],
    ['Other expenses (% of revenue)', '~13', '–', '12.1% a year ago: freight, export shipping'],
    ['Net working capital (days)', '23', '15 (Mar-26)', 'Inventory at higher cost; volumes broadly unchanged; target 18-20 days'],
    ['Cash and investments (₹ cr)', '846', '997 (Mar-26)', 'Debt free; after the FY26 dividend'],
    ['Category mix Fabric / Home / Personal (%)', '51 / 37 / 12', '–', 'Q2FY27 share of revenue'],
    ['HI: coils share of portfolio (%)', '30-35', '43-45 (a year ago)', 'Shift to vaporisers, aerosols, Maxo agarbatti'],
    ['Buyback (approved 4-Nov-2026)', '₹147 cr at ₹215', '–', 'Tender offer, ~0.68 cr shares (~1.9%); promoters not tendering'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['M R Jyothy, CMD', 'Q2 was particularly challenging for profitability, although our underlying business continued to deliver healthy growth.', 'call'],
  ['M R Jyothy, CMD', 'Gross margins are likely to remain under pressure and a full recovery in H2 cannot be assumed unless the commodity prices moderate and remain stable.', 'call'],
  ['M R Jyothy, CMD', 'The renewed inflationary pressure seen in October has added to near-term uncertainty.', 'call'],
  ['Pawan Agarwal, CFO', 'Pricing alone cannot bridge the entire inflation gap of 13%, 14%. The margin recovery has to come from multiple levers, not just pricing alone.', 'call'],
  ['Pawan Agarwal, CFO', 'FY27 should be treated as an aberration year given the external environment, geopolitical situation and the input inflation.', 'call'],
  ['M R Jyothy, CMD', 'We believe the prevailing market valuation does not adequately reflect the underlying strength of our brands, growth potential and financial position.', 'call'],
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
    ['Revenue growth (%)', [1.5, 8.3, 8.6], F.salesGrowth.map(r1)],
    ['Fabric Care growth (%)', [12, 9, 8.5], [11, 10, 9]],
    ['Home Care ex-Pril growth (%)', [7, 10, 9], [11, 10, 9.5]],
    ['EBITDA margin (%)', [11.0, 14.5, 15.5], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Tax rate (%)', [26, 25.5, 25.5], [27, 25.5, 25.5]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ch = (n, o) => Math.round((n / o - 1) * 100);
const out = {
  symbol: 'JYOTHYLAB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin collapses to 2.5% as crude-linked costs bite; growth is fine, profit is not. Estimates cut sharply, to SELL',
  verdict: `A heavy miss on profit (PAT ₹${act.pat} cr vs our ₹${n0(est.pat)} cr) on a revenue beat. We cut FY27E EPS by ${-ch(ne[0], oe[0])}% and FY28E by ${-ch(ne[1], oe[1])}%, and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock rallied to ₹${n0(M.price.last)} on the ₹215 buyback; the target is ${-Math.round(V.upside)}% below the price and the rating moves to SELL.`,
  takeaways: [
    `Revenue ₹${act.rev} cr (+3.3% YoY), 2.6% above our path: excluding Pril and Fa, value +12.4% and volume +8.1%. Fabric Care +10.4% (liquids +50%), Home Care ex-Pril +15.3% (Exo +23%), Personal Care ~+11%.`,
    `Gross margin 34.8% (48.1% a year ago, 38.5% in Q1): RMPM inflation of ~18 pts of sales against ~4% price. Operating EBITDA ₹${act.ebitda} cr (2.5% margin) vs our ₹${n0(est.ebitda)} cr (8.5%); PAT ₹${act.pat} cr, −88% YoY.`,
    'Management no longer expects H2 to recover: inflation returned in October, "a full recovery in H2 cannot be assumed" and FY27 is "an aberration year". We cut FY27E EBITDA margin to 6.3% (from 11.0%) and FY28-29E to 12.5% / 14.5%.',
    'Board approved a ₹147 cr tender buyback at ₹215 (~1.9% of equity). It underpins the stock but does not change earnings; our target falls to ₹175 on the same 18.5x Sep-28E P/E.',
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that FY27 was a margin trough with relief from October and a "substantially better" H2. Q2 broke that: the gross margin fell another 370 bp QoQ to 34.8%, costlier inventory kept flowing through, and October brought renewed inflation in crude derivatives, LABSA, SLES, soap noodles, palm oil and HDPE/PP packaging (up 55-60% from before the West Asia conflict). Crude-linked inputs are 60-65% of the basket.',
    'Growth is better than we assumed. Underlying growth of 12.4% (8.1% volume) beat our 9.5% and Exo (+23%) is filling Pril\'s shelf faster than we modelled. We raise FY27E revenue by ~1% and Home Care ex-Pril growth to 11% (from 7%). Pricing is the problem: ~4% taken against a 13-14 pt gross-margin gap, and management chose not to price harder to protect volumes and share.',
    `Margins: FY27E 6.3% (H1 5.5%, H2 ~7%), FY28E 12.5% and FY29E 14.5%, still below the 15-17.5% of FY24-26. EPS falls to ₹${ne[0].toFixed(1)} / ₹${ne[1].toFixed(1)} / ₹${ne[2].toFixed(1)}. The ₹147 cr buyback at ₹215 is not modelled: the EPS gain (~1.9%) is offset by lost treasury income on the cash used.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (18.5x P/E on Sep-28E EPS: own forward-P/E median since Apr-2021 adjusted for the FMCG peers' de-rating) and roll nothing forward. The cut is all earnings: Sep-28E EPS falls ~${-ch(pe.metric, (oe[1] + oe[2]) / 2)}%. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${-Math.round(V.upside)}% below the 5-Nov-2026 close of ₹${n0(M.price.last)}: SELL by the house rule. The stock rose 5.9% on 5-Nov (from ₹188 on 4-Nov) on the buyback at ₹215, which caps the downside for tendering holders; the DCF (₹${Math.round(dcf.value)}) and EV/EBITDA (₹${Math.round(ev.value)}) are higher because they credit the net cash (₹846 cr at Sep-26) and a long-run margin recovery more fully.`,
    scen: [['Bear', SC.bear.tp, '15x: inputs stay high, margin stuck at 10-12%, Pril relaunch hurts Exo'], ['Base', V.tp, '18.5x Sep-28E'], ['Bull', SC.bull.tp, '26x: crude eases from early 2027, margin back to ~16% by FY29']],
  },
  risks: [
    'Upside risk: a fast fall in crude and packaging prices would lift gross margin quickly (each 100 bp ≈ ₹30 cr of EBITDA, ~10% of FY28E PAT).',
    'Upside risk: the ₹215 buyback and ₹846 cr of cash support the price; a larger buyback or an accretive acquisition.',
    'Further price increases hurting volumes in mass detergents and dishwash bars; liquid detergents earn lower margins.',
    'Henkel relaunching Pril, or a large rival entering dishwash.',
    'Working capital (23 days vs 15) and a weak monsoon on rural demand.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results, investor presentation, buyback approval and earnings call, and the 5-Nov closing price (Screener.in daily series). No pre-results consensus or post-results broker target was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JYOTHYLAB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev} / ${act.ebitda} / ${act.pat}`);
