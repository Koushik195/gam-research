// Castrol India Q3CY26 (Jul-Sep 2026) results update, dated 26-Oct-2026: the trading day after the results (board meeting
// Saturday 24-Oct-2026). The earnings call was held on 26-Oct, 12:30-13:15 IST, before the close. Writes
// data/raw/CASTROLIND/research/updates/Q3CY26.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/CASTROLIND.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js CASTROLIND && node tools/authoring/CASTROLIND.update-Q3CY26.js && node src/model.js CASTROLIND
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CASTROLIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CASTROLIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`CASTROLIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M.price.lastDate !== DATE) throw new Error(`CASTROLIND price is for ${M.price.lastDate}, not ${DATE}: add the close to data/market/closes/${DATE}.json`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = v => `${v < 0 ? '−' : '+'}${Math.abs(r1(v)).toFixed(1)}%`;

// Sources (all public by the 26-Oct-2026 close). BSE/NSE pages refuse automated reads; the results PDF and the press release
// are the company's own copies. The call transcript was filed later; it is cited only as the record of the 26-Oct call.
const SRC = {
  res: { t: 'Castrol India, unaudited results for the quarter and nine months ended 30-Sep-2026 (board meeting 24-Oct-2026; filed with BSE/NSE)', url: 'https://www.castrol.com/content/dam/castrol/country-sites-new/en_in/india/home/documents/investors/financial-result-third-quarter.pdf' },
  pr: { t: 'Castrol India press release "Castrol India Limited maintains 9-month growth momentum in 2026", 24-Oct-2026', url: 'https://www.castrol.com/en_in/india/home/about-castrol/newsroom/cil-3q-and-9m-2026-results.html' },
  call: { t: 'Castrol India 3Q & 9M 2026 earnings call, 26-Oct-2026, 12:30-13:15 IST (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/cf4f9d4f-4420-4973-bb45-d48a7429526c.pdf' },
  acp: { t: 'Autocar Professional, 24-Oct-2026 (results-day report: raw and packing material ₹1,085.86 cr, +70.8% YoY)', url: 'https://www.autocarpro.in/news/castrol-india-q32026-net-profit-drops-23-percent-to-rs-176-crore-as-input-costs-surge-135445' },
  mosl: { t: 'Motilal Oswal, Castrol 2QCY26 result update, 5-Aug-2026 (3QCY26E in its quarterly table)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/e53057d0_CSTRL-20260805-MOFSL-RU-PG010.pdf' },
  idbi: { t: 'IDBI Capital, Castrol India result review, 5-Aug-2026 (Q2CY26 realisation +16-17% YoY)', url: 'https://idbidirect.in/IDBIAdmin/Pdf/CSTRL_RR_05082026-05-August-2026-1309280900.pdf' },
  pa: { t: 'Open offer public announcement for Castrol India (Motion JVCo, via UBS Securities India), 24-Dec-2025; bp press release, 24-Dec-2025 (completion expected by end-2026)', url: 'https://nsearchives.nseindia.com/corporate/team_bbodade_24122025172950_CASTROLIND.pdf' },
  appr: { t: 'Deal approvals as reported by 26-Oct-2026: Lubes\'n\'Greases, 24-Jun-2026 (European Commission 15-Jun-2026; China SAMR); ProPakistani, 30-Jul-2026 (Pakistan CCP)', url: 'https://www.lubesngreases.com/?p=215590' },
  scr: { t: 'Screener.in quarterly results (standalone = the whole company) and daily price (26-Oct-2026 close)', url: 'https://www.screener.in/company/CASTROLIND/' },
};

// GAM's implied Q3CY26 estimate: the initiation's H2CY26E (CY26E less H1CY26 actuals: revenue ₹6,609 - 3,416.71 cr, EBITDA
// ₹1,487 - 823 cr, PAT ₹1,062 - 589.88 cr) split on last year's H2 seasonality (Q3CY25 revenue ₹1,362.75 cr of H2CY25
// ₹2,802.67 cr = 48.6%). The initiation's stated path: H2 revenue +14% YoY (volume +4%, realisation +10%), H2 margin ~20.8%.
const q3w = 1362.75 / (1362.75 + 1439.92);
const est = { rev: (init.estimates.sales[0] - 3416.71) * q3w, ebitda: (init.estimates.ebitda[0] - 823) * q3w, pat: (init.estimates.pat[0] - 589.88) * q3w };
est.eps = est.pat / sh;
const act = { rev: 1734.72, ebitda: 262, pat: 176.37, rm: 1085.86 };
const q3cy25 = { rev: 1362.75, ebitda: 323, pat: 227.80, rm: 635.79 };
const q2cy26 = { rev: 1871.47, ebitda: 494, pat: 347.70, rm: 939.54 };
const mosl = { rev: 1473.8, ebitda: 282.9, pat: 198.6 }; // Motilal Oswal 3QCY26E, 5-Aug-2026 (₹14,738 m / 2,829 m / 1,986 m)
[act, q3cy25, q2cy26, mosl].forEach(o => { o.eps = o.pat / sh; });
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q3CY26A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q3CY25', 'YoY', 'Q2CY26', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: mosl.rev, y: q3cy25.rev, q: q2cy26.rev, f: 'n0' },
    { k: 'Raw & packing material used (₹ cr)', a: act.rm, e: null, c: null, y: q3cy25.rm, q: q2cy26.rm, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: mosl.ebitda, y: q3cy25.ebitda, q: q2cy26.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(mosl), y: mg(q3cy25), q: mg(q2cy26), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: mosl.pat, y: q3cy25.pat, q: q2cy26.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: mosl.eps, y: q3cy25.eps, q: q2cy26.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's H2CY26E (CY26E less H1 actuals) on last year's Q3 share of H2 (${r1(q3w * 100)}%): revenue ₹${n0(est.rev)} cr (+${r1((est.rev / q3cy25.rev - 1) * 100)}% YoY), EBITDA margin ${r1(mg(est))}%. Consensus = Motilal Oswal's 3QCY26E from its 5-Aug-2026 note, the only pre-results quarterly estimate we found (no poll). EBITDA = revenue less operating costs (press release: ₹262 cr). EPS on 98.91 crore shares.`,
  src: [SRC.res, SRC.pr, SRC.acp, SRC.mosl, SRC.scr],
};

// P&L lines (QoQ, YoY %) and the nine-month / two-quarter view management asks for (Q2 and Q3 read together).
const ops = {
  verticals: [
    ['Revenue', r1((act.rev / q2cy26.rev - 1) * 100), r1((act.rev / q3cy25.rev - 1) * 100)],
    ['Raw and packing material used', r1((act.rm / q2cy26.rm - 1) * 100), r1((act.rm / q3cy25.rm - 1) * 100)],
    ['EBITDA', r1((act.ebitda / q2cy26.ebitda - 1) * 100), r1((act.ebitda / q3cy25.ebitda - 1) * 100)],
    ['PAT', r1((act.pat / q2cy26.pat - 1) * 100), r1((act.pat / q3cy25.pat - 1) * 100)],
  ],
  geos: [
    ['Revenue, 9M (₹5,151 cr)', null, r1((5151.43 / 4281.58 - 1) * 100)],
    ['EBITDA, 9M (₹1,086 cr)', null, 11.0],
    ['PAT, 9M (₹766 cr)', null, r1((766.25 / 705.26 - 1) * 100)],
    ['Revenue, Q2+Q3 together', null, r1(((1871.47 + 1734.72) / (1497 + 1362.75) - 1) * 100)],
    ['EBITDA, Q2+Q3 together', null, r1(((494 + 262) / (350 + 323) - 1) * 100)],
  ],
  kpis: [
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q2cy26)).toFixed(1), `Q3CY25 ${r1(mg(q3cy25))}%; 9M 21.1%; company band 21-24%; our H2 path ${r1(mg(est))}%`],
    ['Material cost (% of revenue)', '63', '49', 'Q3CY25 50%: gross margin ~37% vs ~50% a year ago (Screener)'],
    ['Other expenses (% of revenue)', '16', '19', 'Q3CY25 20%: about flat in rupees'],
    ['Volume', 'not disclosed', '', 'Industrial (~15% of volume, MOSL) grew double digits; 9M "ahead of the market" (3-4%)'],
    ['Other income (₹ cr)', '13.4', '14.0', 'Q3CY25 ₹12.3 cr'],
    ['Effective tax rate (%)', r1(67.01 / 243.38 * 100).toFixed(1), r1(128.33 / 476.03 * 100).toFixed(1), '9M 26.5% (₹276 cr on PBT ₹1,043 cr)'],
    ['Outlets', '~167,000', '', '46,000 rural; Rural Service Express at 1,000+ locations'],
    ['Data-centre cooling', 'pilots', '', 'Two products NVIDIA-certified; "not a substantial part" of revenue (CFO)'],
  ],
  src: [SRC.res, SRC.pr, SRC.call, SRC.scr],
};

const quotes = [
  ['Saugata Basuray, Managing Director', 'the operating environment has been unprecedented with a 60-plus percent increase in raw material bill in the quarter that went by.', 'call'],
  ['Mrinalini Srinivasan, CFO', 'in the medium term, I do expect the profile to be out of the range as well -- it will be out of the 21%, 24% range.', 'call'],
  ['Mrinalini Srinivasan, CFO', 'Overall volumes may remain soft in the short to medium term. However, our growth engines, rural and industrial continue to grow', 'call'],
  ['Mrinalini Srinivasan, CFO', 'for us, margin per liter is a true measure. And on that basis, we have fully absorbed cost inflation.', 'call'],
  ['Mrinalini Srinivasan, CFO, on the Stonepeak deal', 'That work stream is progressing well. Beyond that, I think the moment we find the completion of licenses is done, I think the announcement is due to SEBI, and we will follow that.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const vol = g => g.reduce((a, x) => (a.push((a.length ? a[a.length - 1] : 251.7) * (1 + x / 100)), a), []); // million litres
const vOld = vol([4.5, 5, 5]), vNew = vol(A.volumeBuild.volume);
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
    ['Volume growth (%)', [4.5, 5, 5], A.volumeBuild.volume],
    ['Realisation per litre growth (%)', [10.5, 1, 2], A.volumeBuild.realisation],
    ['EBITDA per litre (₹)', old.ebitda.map((e, i) => e * 10 / vOld[i]), F.ebitda.map((e, i) => e * 10 / vNew[i])],
  ],
};

// The open offer on what was public at 26-Oct-2026: PA price ₹194.04 (24-Dec-2025), +10% a year from the 23-Dec-2025 SPA to the
// date of the detailed public statement (DPS), less ₹11.50 of dividends paid since the PA (final CY25 ₹5.25, interim CY26 ₹6.25;
// the deduction is settled only in the DPS). Acceptance if every public holder tenders: 25.72 crore / 49% of 98.91 crore shares.
const OP = 194.04, DIV = 11.5, offerOn = d => OP * (1 + 0.10 * (Date.parse(d) - Date.parse('2025-12-23')) / 864e5 / 365);
const offNow = offerOn(DATE) - DIV, offDec = offerOn('2026-12-30') - DIV, offDecGross = offerOn('2026-12-30');
const acc = 25.717182 / (98.9122384 * 0.49), px = M.price.last;
const blend = acc * offDec + (1 - acc) * V.tp, stub = (px - acc * offDec) / (1 - acc);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100), sep28Old = 0.25 * oe[1] + 0.75 * oe[2];
const out = {
  symbol: 'CASTROLIND', quarter: 'Q3CY26', date: DATE, resultDate: '2026-10-24', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Price carried revenue, base oil took the margin: EBITDA margin 15% vs our 21%. EPS cut 2-7%, target ₹${n0(V.tp)}, ${rating} ${rating === prev.rating ? 'retained' : ''}`.trim(),
  verdict: `A revenue beat on price and a heavy margin miss (${r1(mg(act))}% vs our ${r1(mg(est))}%). We cut CY26-27E EPS by ~7% and CY28E by ${Math.abs(r1(epsChg[2]))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(V.upside))}% below the ₹${px} close: ${rating}, just past the HOLD line. The open offer (~₹${Math.round(offDec)} for about half of a tendered holding) is a reason to tender, not to buy.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (${pc((act.rev / q3cy25.rev - 1) * 100)} YoY, ${pc((act.rev / q2cy26.rev - 1) * 100)} QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path: the two H1 price rises held instead of easing. Volume is not disclosed; with Q2 realisation +16-17% YoY, Q3 volume probably grew mid-to-high single digits (industrial double digit).`,
    `EBITDA ₹${act.ebitda} cr (${pc((act.ebitda / q3cy25.ebitda - 1) * 100)} YoY), margin ${r1(mg(act))}% vs ${r1(mg(q3cy25))}% a year ago, our ${r1(mg(est))}% and Motilal Oswal's ${r1(mg(mosl))}%: material cost rose to 63% of revenue (50%) as Q2's cheap inventory ran out and base oil and the rupee hit. PAT ₹${n0(act.pat)} cr (${pc((act.pat / q3cy25.pat - 1) * 100)}), ${Math.abs(Math.round((act.pat / est.pat - 1) * 100))}% below our path.`,
    'Management gave no near-term guidance: the margin stays outside the 21-24% band "in the medium term", volumes "may remain soft", and crude is back at ~US$114-115. On Q2 and Q3 together EBITDA rose 12% on revenue +26%.',
    `What changed: CY26E margin ${F.ebitdaMargin[0].toFixed(1)}% (was 22.5%), CY27E ${F.ebitdaMargin[1].toFixed(1)}% (22.5%), CY28E ${F.ebitdaMargin[2].toFixed(1)}% (23.0%) on higher revenue. Sep-28E EPS ₹${pe.metric.toFixed(2)} (was ₹${sep28Old.toFixed(2)}) at an unchanged 15.5x gives ₹${n0(V.tp)}. The open offer had not reached its detailed statement on 26-Oct: worth ₹${offNow.toFixed(1)} today on the PA formula, ₹${offDec.toFixed(1)} at an end-2026 statement.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was that H1CY26 margins were flattered by cheap inventory and that costs would show in Q3. Q3 confirmed the direction and was far worse in size: material cost 63% of revenue against 50% a year ago, EBITDA margin ${r1(mg(act))}% against our ~${r1(mg(est))}%. Revenue beat by ${Math.round((act.rev / est.rev - 1) * 100)}% because prices held, so the extra revenue came with no extra profit. The CFO's "margin per litre" claim holds for Q2 and Q3 together (EBITDA +12% on revenue +26%), not for Q3 alone: with volume up, Q3 EBITDA per litre fell by roughly a quarter.`,
    `New estimates: CY26E revenue ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was +15.5%) with Q4 +21% on price; margin ${F.ebitdaMargin[0].toFixed(1)}% (Q4 18%, with the usual Q4 base-oil rebates). CY27E volume +3% (was +5%) and realisation +4% (prices hold at the H2CY26 level); margin ${F.ebitdaMargin[1].toFixed(1)}%, below the band as management says. CY28E ${F.ebitdaMargin[2].toFixed(1)}%, the low end of the band: on the higher price base that keeps EBITDA per litre at the initiation's ~₹60, so CY28E EBITDA is only ${Math.abs(r1((F.ebitda[2] / old.ebitda[2] - 1) * 100))}% lower. EPS ${epsChg.map(v => r1(v) + '%').join(' / ')} for CY26-28E.`,
    `The open offer on 26-Oct: the bp-Stonepeak deal had not completed. EU, China and Pakistan approvals were in; the CFO said licence transfers in 50+ countries were "progressing well" and the detailed statement would follow completion; bp guided to completion by end-2026. On the PA formula the offer is worth ₹${offNow.toFixed(1)} now and ₹${offDec.toFixed(1)} if the statement is dated 30-Dec-2026 (₹1.6 more a month after that; ₹${offDecGross.toFixed(1)} if the ₹11.50 of dividends is not deducted). Only ~${Math.round(acc * 100)}% of a fully tendered holding is accepted, so at ₹${px} the market prices the rest at ~₹${Math.round(stub)}, close to our ₹${n0(V.tp)}. The floor lasts until payment (about three months after completion), so it does not change the 12-month target or the rating.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric).toFixed(1)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E trailing EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['Open offer (not a method)', `PA formula, statement dated 30-Dec-2026, after ₹11.50 of dividends; ~${Math.round(acc * 100)}% of a tendered holding`, Math.round(offDec)],
      ['Tender everything (not a method)', `~${Math.round(acc * 100)}% at ₹${Math.round(offDec)}, ~${100 - Math.round(acc * 100)}% at our target`, Math.round(blend)],
    ],
    text: `We keep the method and the multiple (15.5x Sep-28E EPS: Castrol's own forward-P/E median since Apr-2021 x the oil & gas sector factor) and roll nothing forward: four weeks on, only the earnings change. ₹${r1(pe.value)} rounds to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(V.upside))}% below the 26-Oct-2026 close of ₹${px}: ${rating}. Unrounded, the downside is ${Math.abs(r1((pe.value / px - 1) * 100))}%, inside HOLD; we apply the rule to the published target. The stock fell 2.0% on 26-Oct (₹194.80 on 23-Oct) and is ${Math.abs(r1((px / prev.price - 1) * 100))}% below the initiation price. Holders: tender (~₹${Math.round(blend)} blended). New money: wait.`,
    scen: [['Bear', SC.bear.tp, `13.5x: base oil and the rupee stay adverse; margin ${SC.bear.ebitdaMargin[1]}-${SC.bear.ebitdaMargin[2]}% in CY27-28E`], ['Base', V.tp, '15.5x Sep-28E'], ['Bull', SC.bull.tp, `18x: prices held as base oil eases; margin ${SC.bull.ebitdaMargin[2]}% in CY28E`]],
  },
  risks: [
    'Upside risk to SELL: base oil and the rupee ease while Castrol holds prices (as in 2023), taking the margin back to 22-24% in CY27E.',
    'Costs: crude is back at ~US$114-115 (MD, 26-Oct); a further price rise protects margin but costs volume, and rivals (Gulf, Shell, the oil companies) may not follow.',
    'Open offer: completion may slip (offer value +₹1.6 a month) or fail (no offer; the price likely falls towards our target); the dividend deduction and the acceptance ratio are set only in the detailed statement.',
    'New owner: Stonepeak may change the 2.3% royalty, the ~90% payout or strategy; three MDs in 20 months.',
    'Disclosure: no volume or segment data, so per-litre claims cannot be checked; EV adoption in two-wheelers.',
  ],
  estimates,
  keyFinNote: 'CY25 EPS after a ₹22.53 cr exceptional charge for the new Labour Codes (₹9.77 before it).',
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 24-Oct-2026 results (exchange filing and press release), the earnings call held on 26-Oct (12:30-13:15 IST, before the close; transcript filed later, cited for wording), results-day news, the 24-Dec-2025 open-offer announcement and deal approvals reported by then, Motilal Oswal\'s and IDBI Capital\'s 5-Aug-2026 notes, and the 26-Oct closing price (Screener.in daily series). Nothing published after 26-Oct-2026 is used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q3CY26.json'), JSON.stringify(out, null, 1));
console.log(`CASTROLIND Q3CY26 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.map(v => v.toFixed(1)).join('/')}; offer now ${offNow.toFixed(2)} Dec ${offDec.toFixed(2)} acc ${(acc * 100).toFixed(1)}% blend ${blend.toFixed(1)} stub ${stub.toFixed(1)}`);
