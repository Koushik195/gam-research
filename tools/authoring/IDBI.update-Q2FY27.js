// IDBI Q2FY27 results update (dated 19-Oct-2026, the trading day after the Saturday 17-Oct-2026 results).
// Writes data/raw/IDBI/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/IDBI.json; old estimates are the initiation's (public/frozen/IDBI.json,
// the model as published on 30-Sep-2026). Consolidated, as in the initiation.
// Usage: node src/model.js IDBI && node tools/authoring/IDBI.update-Q2FY27.js && node src/model.js IDBI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IDBI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IDBI.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'IDBI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`IDBI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares || F.sharesOut[0];
const OF = O.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => r1((a / b - 1) * 100);
const sgn = v => (v >= 0 ? '+' : '−') + Math.abs(v);

// Sources (all public by the 19-Oct-2026 close). IDBI holds no earnings call; the bank's own press release PDF
// was not found for this quarter, so reported figures are as carried by results-day reports of the release.
const SRC = {
  eb: { t: 'IDBI Bank Q2FY27 results press release (17-Oct-2026), as reported by EquityBulls, 17-Oct-2026 15:57 IST', url: 'https://www.equitybulls.com/news/377170/idbi-bank-reports-q2-fy27-net-profit-of-2-205-crore-net-interest-income-jumps-29' },
  fpj: { t: 'Free Press Journal, "IDBI Bank Q2 FY27 net profit up 4% to ₹2,205 crore", 17-Oct-2026 14:59 IST', url: 'https://www.freepressjournal.in/business/idbi-bank-q2-fy27-net-profit-up-4-to-2205-crore-operating-profit-rises-33' },
  nt: { t: 'NiftyTrader, "IDBI Bank Q2 FY27 results", 17-Oct-2026 (NSDL one-off, NII QoQ, NNPA, cost of deposits)', url: 'https://www.niftytrader.in/markets/idbi-bank-q2-fy27-results/' },
  bt: { t: 'Business Today, "IDBI Bank shares in profit-booking mode after stake sale to Fairfax", 15-Oct-2026 (Q1 write-back, Q2 business update, board-meeting date)', url: 'https://www.businesstoday.in/markets/stocks/story/idbi-bank-shares-in-profitbooking-mode-after-stake-sale-to-fairfax-what-analysts-say-561705-2026-10-15' },
  pti: { t: 'PTI via HDFC Sky, "IDBI Bank shares tumble 7.5% after Fairfax ₹53k-cr deal", 15-Oct-2026 11:23 IST (CCEA approval, ₹81 a share, pending approvals)', url: 'https://hdfcsky.com/news/idbi-bank-shares-tumble-7-5-pc-after-fairfax-rs-53k-cr-deal' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price', url: 'https://www.screener.in/company/IDBI/consolidated/' },
};

// Q2FY27 actual (consolidated, Screener) vs our implied Q2 estimate. GAM's Q2 estimate = the initiation's FY27E
// less Q1FY27 actual, spread over Q2-Q4: NII grows at the constant QoQ rate q that makes Q2+Q3+Q4 equal FY27E NII
// less Q1; other income, opex and provisions are one-third of FY27E less Q1 each; tax 25%.
// Screener "Expenses" = opex + provisions (ex-tax). The split uses the standalone provision line (Q1 a ₹637 cr
// write-back, Q2 ₹9 cr), as the consolidated split is not published; subsidiaries are ~1% of profit.
const q1 = { nii: 7549 - 4053, oi: 1084, prov: -637, pbt: 2829, pat: 2131, eps: 1.98 };
q1.opex = 1751 - q1.prov; q1.ppop = q1.nii + q1.oi - q1.opex;
const rest = OF.nii[0] - q1.nii;
let q = 1.02; for (let i = 0; i < 60; i++) q = q - (q1.nii * (q + q * q + q * q * q) - rest) / (q1.nii * (1 + 2 * q + 3 * q * q));
const est = { nii: q1.nii * q, oi: (OF.otherIncome[0] - q1.oi) / 3, opex: (OF.opex[0] - q1.opex) / 3, prov: (OF.provisions[0] - q1.prov) / 3 };
est.ppop = est.nii + est.oi - est.opex; est.pbt = est.ppop - est.prov; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
const act = { nii: 8519 - 4282, oi: 1417, prov: 9, pbt: 2914, pat: 2226, eps: 2.06 };
act.opex = 2740 - act.prov; act.ppop = act.nii + act.oi - act.opex;
const y = { nii: 7109 - 3816, oi: 2155, pbt: 3797, pat: 3241, eps: 3.00, opex: null, prov: null, ppop: null }; // Q2FY26, incl. NSDL gain
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0', note: 'Standalone ₹4,228 cr (+29% YoY, +21% QoQ)' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: 'Q2FY26 incl. the NSDL stake-sale gain' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: y.opex, q: q1.opex, f: 'n0', note: 'Standalone ₹2,688 cr; cost-to-income 48.2%' },
    { k: 'PPOP (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: y.ppop, q: q1.ppop, f: 'n0', note: 'Standalone operating profit ₹2,893 cr (+33% QoQ)' },
    { k: 'Provisions excl. tax (₹ cr)', a: act.prov, e: est.prov, c: null, y: y.prov, q: q1.prov, f: 'n0', note: 'Standalone; Q1 a net write-back' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0', note: 'Standalone ₹2,205 cr; +14% YoY ex the ₹1,699 cr NSDL gain' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'NIM (%)', a: 4.11, e: 3.61, c: null, y: 3.71, q: 3.61, f: 'n2', bp: true, note: 'GAM est. = Q1 level held' },
    { k: 'Gross NPA (%)', a: 2.12, e: null, c: null, y: 2.65, q: 2.30, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: 0.17, e: null, c: null, y: 0.21, q: 0.16, f: 'n2', bp: true },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (consolidated): FY27E less Q1 actual over Q2-Q4 (NII +${r1((q - 1) * 100)}% QoQ; other income, opex and provisions one-third each), tax 25%. Opex and provisions are split from Screener's consolidated expenses using the standalone provision line; Q2FY26 split not available. Q2FY26 profit and other income include the one-time NSDL stake-sale gain (₹1,699 cr standalone), so YoY on those lines is not like-for-like. No consensus poll was found (IDBI has thin sell-side coverage). For opex, provisions and NPA a negative variance is good.`,
  src: [SRC.eb, SRC.fpj, SRC.nt, SRC.scr],
};

// Operating metrics. Left: loans (QoQ, YoY); right: deposits and business (QoQ, YoY).
const ops = {
  verticals: [
    ['Net advances (₹2,71,533 cr)', 5.0, 18.0],
    ['Total business (₹6,27,216 cr)', null, 18.0],
  ],
  geos: [
    ['Total deposits (₹3,55,684 cr)', 9.0, 17.0],
    ['CASA deposits (₹1,55,877 cr)', null, 12.0],
  ],
  kpis: [
    ['NIM (%)', '4.11', '3.61', '+40 bp YoY, +50 bp QoQ; one-offs not split out'],
    ['Cost of deposits / cost of funds (%)', '4.55 / 4.65', '–', 'Q2FY26 cost of deposits 4.69%'],
    ['Retail : corporate advances', '69 : 31', '–', 'Retail-led book'],
    ['Credit-deposit ratio (%)', '76.3', '–', 'Deposits grew faster than loans QoQ'],
    ['CASA ratio (%)', '43.82', '43.64', '+18 bp QoQ'],
    ['GNPA / NNPA (%)', '2.12 / 0.17', '2.30 / 0.16', 'GNPA −53 bp YoY'],
    ['PCR incl. technical write-offs (%)', '99.24', '–', ''],
    ['Cost-to-income (%)', '48.17', '52.02', '−385 bp QoQ'],
    ['RoA (%)', '1.83', '–', 'Quarter, annualised (standalone)'],
    ['CRAR / Tier 1 (%)', '27.10 / 26.55', '26.92 / –', 'Q2FY26 25.39 / 23.79'],
  ],
  src: [SRC.eb, SRC.fpj, SRC.nt],
};

const quotes = [
  ['Bank, results release (paraphrase)', 'Net profit was ₹2,205 cr, up 4% QoQ; excluding the one-time gain of ₹1,699 cr on the sale of the NSDL stake in Q2FY26, profit grew 14% YoY.', 'nt'],
  ['Bank, results release (paraphrase)', 'NIM rose to 4.11% (3.61% in Q1), cost of deposits eased to 4.55%, and the cost-to-income ratio fell 385 bp QoQ to 48.17%.', 'fpj'],
  ['Government, CCEA decision of 14-Oct (paraphrase, PTI)', 'Fairfax\'s subsidiary is the approved strategic buyer of 60.72% (government 30.48%, LIC 30.24%) at ₹81 a share, above the ₹75.99 benchmark fair value set by two independent valuers; RBI fit-and-proper, CCI and other approvals remain.', 'pti'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const oe = OF.eps, ne = F.eps;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: OF.nii, neu: F.nii, f: 'n0' },
    { k: 'PPOP (₹ cr)', old: OF.ppop.map((v, i) => v + OF.otherIncome[i]), neu: F.ppop.map((v, i) => v + F.otherIncome[i]), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: OF.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' }, // rows[4] = EPS: the page's sidebar reads it
    { k: 'BVPS (₹)', old: OF.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: OF.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Net advances growth (%)', OF.aumGrowth, F.aumGrowth],
    ['Other income (₹ cr)', OF.otherIncome, F.otherIncome],
    ['Interest earned / avg advances (bp)', OF.yieldOnAum.map(v => v * 100), F.yieldOnAum.map(v => v * 100)],
    ['Credit cost (bp)', OF.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['Opex / avg advances (bp)', OF.opexPct.map(v => v * 100), F.opexPct.map(v => v * 100)],
  ],
};

const m = k => V.blend.methods.find(x => x.key === k), pb = m('pb'), pe = m('pe'), jpb = m('jpb'), ri = m('ri');
const opb = O.forecast.dcf.blend.methods.find(x => x.key === 'pb');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const h2 = (F.pat[0] - q1.pat - act.pat) / 2;
const out = {
  symbol: 'IDBI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-17', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `NIM jumps to 4.11%, loans +18%, credit cost nil: FY27E EPS +${Math.round(chg(ne[0], oe[0]))}%, target ₹${n0(V.tp)}; ${rating === prev.rating ? rating + ' retained' : 'to ' + rating}`,
  verdict: `A beat on our path: consolidated PAT ₹${n0(act.pat)} cr, ${Math.round(chg(act.pat, est.pat))}% above us, on NII ${sgn(r1(chg(act.nii, est.nii)))}% (NIM 4.11%, +50 bp QoQ) and other income ${sgn(r1(chg(act.oi, est.oi)))}%, partly offset by higher opex. We raise FY27E EPS by ${r1(chg(ne[0], oe[0]))}% and FY28-29E by ${r1(chg(ne[1], oe[1]))}% / ${r1(chg(ne[2], oe[2]))}%; the Sep-28E book rises ${r1(chg(pb.metric, opb.metric))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The week's bigger news is the sale: the Cabinet approved Fairfax as buyer of 60.72% at ₹81 a share. At ₹${M.price.last} the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} our target: ${rating}${rating === prev.rating ? '' : ' (from ' + prev.rating + ')'}.`,
  takeaways: [
    `NII ₹${n0(act.nii)} cr (+${r1(chg(act.nii, y.nii))}% YoY, +${r1(chg(act.nii, q1.nii))}% QoQ), ${r1(chg(act.nii, est.nii))}% above our path: net advances +18% YoY (+5% QoQ), NIM 4.11% and cost of deposits down to 4.55%. A 50 bp QoQ jump in NIM is unusually large and the bank did not split out one-offs; we assume part of it fades.`,
    `PPOP ₹${n0(act.ppop)} cr (${sgn(r1(chg(act.ppop, est.ppop)))}% vs our path): other income ₹${n0(act.oi)} cr (+31% QoQ standalone) more than offset opex of ₹${n0(act.opex)} cr (${sgn(r1(chg(act.opex, est.opex)))}% vs us, employee costs up). Provisions were nil (₹9 cr standalone) after Q1's ₹637 cr write-back.`,
    'Asset quality and capital stay strong: GNPA 2.12% (−18 bp QoQ), NNPA 0.17%, PCR 99.2%; CRAR 27.1%, Tier 1 26.6%; CASA 43.8%, CD ratio 76%. Headline PAT fell 39% YoY only because Q2FY26 carried the ₹1,699 cr NSDL gain.',
    `Fairfax: on 14-Oct the CCEA approved the sale of 60.72% (government 30.48%, LIC 30.24%) to a Fairfax subsidiary at ₹81 a share (~₹52,878 cr), with RBI, CCI and other approvals pending; an open offer to public shareholders follows under SEBI rules. The stock fell ~7% on 15-Oct as the price came in below the market.`,
  ],
  results, ops, quotes,
  view: [
    'At initiation we called IDBI a well-capitalised, clean bank priced for its sale, whose reported profit leaned on write-backs, tax-refund interest and bond gains, with core ROE nearer 9-10%. Q2 improves the core: loans grew 18% with deposits growing faster (+9% QoQ), NIM rose to 4.11% and cost-to-income fell to 48%. The caveat is quality of the margin jump: interest on advances rose much faster than advances and the release gives no one-off split, so we extrapolate only part of it.',
    `We lift FY27E PAT to ₹${n0(F.pat[0])} cr (was ₹${n0(OF.pat[0])} cr) and FY28-29E to ₹${n0(F.pat[1])} / ${n0(F.pat[2])} cr (was ₹${n0(OF.pat[1])} / ${n0(OF.pat[2])} cr), on FY27E loan growth of ${F.aumGrowth[0]}% (was ${OF.aumGrowth[0]}%), a higher yield path, other income of ₹${n0(F.otherIncome[0])} cr and nil FY27E credit cost (H1 is a net write-back), partly offset by higher opex. H2FY27E PAT is ~₹${n0(h2)} cr a quarter, below Q2, as provisions normalise to ~₹300 cr a quarter and part of the NIM gain fades. ROE ${r1(F.roe[0])}% / ${r1(F.roe[1])}% / ${r1(F.roe[2])}% (was ${r1(OF.roe[0])}% / ${r1(OF.roe[1])}% / ${r1(OF.roe[2])}%).`,
    'The debate is now the deal rather than the quarter. The ₹81 negotiated price is below both the pre-approval market price (₹90) and our target, and SEBI rules set the open-offer price at no less than it; the final offer price and timetable are not yet filed. For minorities the open offer (up to 26%) is an exit near ₹81 for part of their holding; the rest rides on what a Fairfax-run IDBI earns. We do not value a control premium or synergies; the government and LIC keeping ~15% each (to be sold down over time) is a supply overhang.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `(ROE ${AS.valuation.sustainableRoe} − g ${AS.valuation.g}) ÷ (Ke ${r1(V.ke)} − g), Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
      ['Reference: Fairfax deal price', '60.72% stake, CCEA-approved 14-Oct-2026; ~1.4x Sep-26 book of ~₹57', 81],
    ],
    text: `Method and multiple unchanged: 1.2x Sep-28E book, IDBI's own forward P/B median since Apr-2021 adjusted for the PSU-bank set's move (derivation in the initiation). One quarter and a deal price do not change that evidence; the ₹81 price is about 1.4x the ₹61,164 cr Sep-26 net worth (~₹57 a share), a control price paid for 60.72%; we do not lift the minority multiple to it, and on rolled-forward book our 1.2x already lands above ₹81. Sep-28E BVPS rises to ₹${r1(pb.metric)} (was ₹${r1(opb.metric)}) on the higher profit path, taking the P/B value to ₹${r1(pb.value)} and the rounded target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At the 19-Oct-2026 close of ₹${M.price.last} the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} the target: ${rating}. The cross-checks stay well below (justified P/B and residual income ~₹${Math.round(jpb.value)}-${Math.round(ri.value)}, on a sustainable ROE of ${AS.valuation.sustainableRoe}%): the stock is priced on the sale, not on standalone returns. No post-results broker targets were found.`,
    scen: [['Bear', SC.bear.tp, '1.0x: NIM gain reverses, write-backs end and credit cost normalises; deal delayed or the open offer anchors the price near ₹81'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '1.4x: Fairfax closes, growth near 18% holds with NIM above 4%, ROE moves to 12%+']],
  },
  risks: [
    'Deal: the ₹81 price and open offer may anchor the stock below our target; RBI, CCI or shareholder approvals could delay or change terms; integration with Fairfax\'s Indian financial businesses is untested.',
    'Upside: a higher open-offer price (SEBI\'s reference-price rules) or a re-rating under private ownership toward private-bank multiples.',
    'Margin: the 4.11% NIM may include one-off interest (tax refunds, recoveries from NPA accounts); a 30-40 bp reversal would cut FY28E EPS by roughly a tenth.',
    'Credit cost: a ₹637 cr write-back in Q1 and nil provisions in Q2 cannot last; a return to 40-60 bp would take most of the FY28E increase.',
    'Supply: the government and LIC would keep ~15% each and must eventually sell down; the free float rises sharply after the deal.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 17-Oct-2026 results as carried by results-day reports (the bank holds no earnings call; the press-release PDF was not used), the 14-Oct CCEA approval of the Fairfax sale and 15-Oct market reports, and the 19-Oct NSE closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`IDBI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NII ${Math.round(est.nii)} vs ${act.nii}, OI ${Math.round(est.oi)} vs ${act.oi}, opex ${Math.round(est.opex)} vs ${act.opex}, PPOP ${Math.round(est.ppop)} vs ${act.ppop}, prov ${Math.round(est.prov)} vs ${act.prov}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${ne.map((v, i) => chg(v, oe[i])).join('/')}`);
